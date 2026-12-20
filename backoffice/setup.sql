-- IKEUpedia back office: paste all of this in Supabase → SQL Editor → New query → Run
-- Visitors can only ADD rows (visits, requests, feedback, scans). Only you, logged in, can read them.

create table if not exists public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('view', 'card', 'search')),
  path text check (char_length(path) <= 120),
  card text check (char_length(card) <= 80),
  q text check (char_length(q) <= 80),
  ref text check (char_length(ref) <= 120),
  src text check (char_length(src) <= 40),
  session text check (char_length(session) <= 40),
  visitor text check (char_length(visitor) <= 40),
  device text check (char_length(device) <= 10)
);
create index if not exists events_time on public.events (created_at);

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('request', 'feedback')),
  era text check (char_length(era) <= 120),
  source text check (char_length(source) <= 300),
  link text check (char_length(link) <= 500),
  body text check (char_length(body) <= 3000),
  who text check (char_length(who) <= 80),
  status text not null default 'new' check (status in ('new', 'done'))
);

create table if not exists public.scans (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  card text not null check (char_length(card) <= 80),
  file text not null check (char_length(file) <= 200),
  who text check (char_length(who) <= 80),
  note text check (char_length(note) <= 1000),
  status text not null default 'new' check (status in ('new', 'approved', 'rejected'))
);

alter table public.events enable row level security;
alter table public.messages enable row level security;
alter table public.scans enable row level security;

grant insert on public.events, public.messages, public.scans to anon, authenticated;
grant select, update, delete on public.events, public.messages, public.scans to authenticated;

drop policy if exists "visitors add" on public.events;
drop policy if exists "visitors add" on public.messages;
drop policy if exists "visitors add" on public.scans;
create policy "visitors add" on public.events for insert to anon, authenticated with check (true);
create policy "visitors add" on public.messages for insert to anon, authenticated with check (status = 'new');
create policy "visitors add" on public.scans for insert to anon, authenticated with check (status = 'new');

drop policy if exists "owner reads" on public.events;
drop policy if exists "owner reads" on public.messages;
drop policy if exists "owner reads" on public.scans;
create policy "owner reads" on public.events for all to authenticated using (true) with check (true);
create policy "owner reads" on public.messages for all to authenticated using (true) with check (true);
create policy "owner reads" on public.scans for all to authenticated using (true) with check (true);

-- Scan pictures: private folder, visitors can upload images (max 15 MB), only you can see them
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('scans', 'scans', false, 15728640, array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'])
on conflict (id) do nothing;
drop policy if exists "visitors upload scans" on storage.objects;
drop policy if exists "owner reads scans" on storage.objects;
drop policy if exists "owner deletes scans" on storage.objects;
create policy "visitors upload scans" on storage.objects for insert to anon, authenticated with check (bucket_id = 'scans');
create policy "owner reads scans" on storage.objects for select to authenticated using (bucket_id = 'scans');
create policy "owner deletes scans" on storage.objects for delete to authenticated using (bucket_id = 'scans');

-- Stats for the back office (only works when logged in)
create or replace function public.ikeu_stats(since timestamptz)
returns json language sql stable security invoker as $$
  with e as (select * from public.events where created_at >= since),
  s as (select session, min(ref) as ref, min(src) as src from e group by session)
  select json_build_object(
    'views', (select count(*) from e where kind = 'view'),
    'visits', (select count(*) from s),
    'visitors', (select count(distinct visitor) from e),
    'from_x', (select count(*) from s where src = 'x' or ref ~* '(^|\.)(t\.co|x\.com|twitter\.com)$'),
    'mobile', (select count(distinct session) from e where device = 'mobile'),
    'days', (select coalesce(json_agg(d order by d.day), '[]') from (select (created_at at time zone 'utc')::date as day, count(distinct session) as visits, count(*) filter (where kind = 'view') as views from e group by 1) d),
    'pages', (select coalesce(json_agg(p), '[]') from (select path, count(*) as n from e where kind = 'view' group by path order by n desc limit 20) p),
    'cards', (select coalesce(json_agg(c), '[]') from (select card, count(*) as n from e where kind = 'card' group by card order by n desc limit 30) c),
    'searches', (select coalesce(json_agg(q), '[]') from (select lower(q) as q, count(*) as n from e where kind = 'search' group by lower(q) order by n desc limit 20) q),
    'refs', (select coalesce(json_agg(r), '[]') from (select coalesce(nullif(src, ''), ref) as ref, count(*) as n from s where coalesce(nullif(src, ''), ref) is not null group by 1 order by n desc limit 15) r)
  );
$$;
revoke execute on function public.ikeu_stats(timestamptz) from public, anon;
grant execute on function public.ikeu_stats(timestamptz) to authenticated;
alter table public.messages add column if not exists file text check (char_length(file) <= 200);

-- OTW: photocards on the way (only you, logged in, can see or change them)
create table if not exists public.otw (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  card text check (char_length(card) <= 80),
  label text check (char_length(label) <= 200),
  note text check (char_length(note) <= 500)
);
alter table public.otw enable row level security;
revoke all on public.otw from anon;
grant select, insert, update, delete on public.otw to authenticated;
drop policy if exists "owner only" on public.otw;
create policy "owner only" on public.otw for all to authenticated using (true) with check (true);
