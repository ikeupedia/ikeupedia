create table if not exists public.ik_gifts (
  id bigint generated always as identity primary key,
  uid uuid not null references auth.users (id) on delete cascade,
  packs int not null default 2,
  msg text not null default '',
  seen boolean not null default false,
  at timestamptz not null default now()
);
alter table public.ik_gifts enable row level security;
revoke all on public.ik_gifts from anon, authenticated;

create or replace function public.ik_gift_mine() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'n', packs, 'm', msg) order by at), '[]'::jsonb) from public.ik_gifts where uid = auth.uid() and not seen;
$$;

create or replace function public.ik_gift_seen(k bigint) returns void language sql security definer set search_path = public as $$
  update public.ik_gifts set seen = true where id = k and uid = auth.uid();
$$;

revoke execute on function public.ik_gift_mine(), public.ik_gift_seen(bigint) from public, anon;
grant execute on function public.ik_gift_mine(), public.ik_gift_seen(bigint) to authenticated;
