create table if not exists public.ik_cards (id text primary key, tier int not null check (tier between 0 and 5));
alter table public.ik_cards enable row level security;
revoke all on public.ik_cards from anon, authenticated;

create table if not exists public.ik_state (
  id uuid primary key references auth.users (id) on delete cascade,
  own jsonb not null default '{}',
  bones int not null default 0,
  opened int not null default 0,
  day date,
  used int not null default 0,
  bonus int not null default 0,
  streak_d date,
  streak_n int not null default 0,
  mis jsonb not null default '{}',
  paw jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
alter table public.ik_state enable row level security;
revoke all on public.ik_state from anon, authenticated;

create table if not exists public.ik_packs (
  id bigint generated always as identity primary key,
  uid uuid not null references auth.users (id) on delete cascade,
  cards text[] not null,
  dog boolean not null default false,
  at timestamptz not null default now()
);
create index if not exists ik_packs_at on public.ik_packs (at);
alter table public.ik_packs enable row level security;
revoke all on public.ik_packs from anon, authenticated;

create table if not exists public.ik_paws (
  uid uuid not null references auth.users (id) on delete cascade,
  pack bigint not null references public.ik_packs (id) on delete cascade,
  card text not null,
  at timestamptz not null default now(),
  primary key (uid, pack)
);
alter table public.ik_paws enable row level security;
revoke all on public.ik_paws from anon, authenticated;

create table if not exists public.ik_pulls (
  id bigint generated always as identity primary key,
  uid uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('live', 'dog')),
  cards text[] not null,
  at timestamptz not null default now()
);
alter table public.ik_pulls enable row level security;
revoke all on public.ik_pulls from anon, authenticated;

create or replace function public.ik_today() returns date language sql stable as $$ select (now() at time zone 'Asia/Seoul')::date $$;

create or replace function public.ik_row(me uuid) returns public.ik_state language plpgsql security definer set search_path = public as $$
declare s public.ik_state;
begin
  insert into public.ik_state (id) values (me) on conflict (id) do nothing;
  select * into s from public.ik_state where id = me for update;
  if s.day is distinct from public.ik_today() then s.day := public.ik_today(); s.used := 0; end if;
  if coalesce(s.mis ->> 'd', '') <> public.ik_today()::text then s.mis := jsonb_build_object('d', public.ik_today()::text, 'open', 0, 'rare', 0, 'new', 0, 'paw', 0, 'got', '[]'::jsonb); end if;
  if coalesce(s.paw ->> 'd', '') <> public.ik_today()::text then s.paw := jsonb_build_object('d', public.ik_today()::text, 'used', false); end if;
  return s;
end $$;

create or replace function public.ik_out(s public.ik_state) returns jsonb language sql stable as $$
  select jsonb_build_object('own', s.own, 'bones', s.bones, 'opened', s.opened, 'day', s.day::text, 'used', s.used, 'bonus', s.bonus,
    'streak', jsonb_build_object('d', s.streak_d::text, 'n', s.streak_n), 'mis', s.mis, 'paw', s.paw - 'list', 'today', public.ik_today()::text);
$$;

create or replace function public.ik_save(s public.ik_state) returns void language sql security definer set search_path = public as $$
  update public.ik_state set own = s.own, bones = s.bones, opened = s.opened, day = s.day, used = s.used, bonus = s.bonus, streak_d = s.streak_d, streak_n = s.streak_n, mis = s.mis, paw = s.paw, updated_at = now() where id = s.id;
  update public.profiles p set ik = c.n, gd = c.g, pr = c.p, lv = c.l from (
    select count(k.id) as n, count(k.id) filter (where k.tier = 3) as g, count(k.id) filter (where k.tier = 4) as p, count(k.id) filter (where k.tier = 5) as l
    from jsonb_object_keys(s.own) o join public.ik_cards k on k.id = o) c where p.id = s.id;
$$;

create or replace function public.ik_pick(t int) returns text language sql volatile security definer set search_path = public as $$
  select id from public.ik_cards where tier = (select max(tier) from public.ik_cards where tier <= t and tier < 5) order by random() limit 1;
$$;

create or replace function public.ik_draw() returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare rates int[] := array[36, 28, 25, 9, 2]; out text[] := '{}'; dog boolean := random() * 100 < 1; r float; t int; i int; c text; lv text;
begin
  if not exists (select 1 from public.ik_cards where tier < 5) then raise exception 'Packs are not ready yet'; end if;
  if dog and not exists (select 1 from public.ik_cards where tier in (3, 4)) then dog := false; end if;
  for i in 1..5 loop
    if dog then
      t := case when not exists (select 1 from public.ik_cards where tier = 4) or (exists (select 1 from public.ik_cards where tier = 3) and random() < .6) then 3 else 4 end;
      select id into c from public.ik_cards where tier = t order by random() limit 1;
    else
      r := random() * 100; t := 0;
      while t < 4 and r >= rates[t + 1] loop r := r - rates[t + 1]; t := t + 1; end loop;
      c := public.ik_pick(t);
    end if;
    out := out || c;
  end loop;
  select array_agg(x order by k.tier, x.o) into out from unnest(out) with ordinality as x(x, o) join public.ik_cards k on k.id = x.x;
  if random() < (case when dog then .05 else .01 end) then
    select id into lv from public.ik_cards where tier = 5 order by random() limit 1;
    if lv is not null then out[5] := lv; end if;
  end if;
  return jsonb_build_object('cards', to_jsonb(out), 'dog', dog);
end $$;

create or replace function public.ik_me() returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.ik_state;
begin
  if auth.uid() is null then raise exception 'Log in first'; end if;
  s := public.ik_row(auth.uid()); perform public.ik_save(s);
  return public.ik_out(s);
end $$;

create or replace function public.ik_open() returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); s public.ik_state; d jsonb; cs text[]; bn int[] := '{}'; c text; t int; nw int := 0; rare int := 0; sk int := 0; bonebase int[] := array[1, 2, 4, 8, 15, 20]; n int;
begin
  if me is null then raise exception 'Log in first'; end if;
  s := public.ik_row(me);
  if s.used < 2 then s.used := s.used + 1;
  elsif s.bonus > 0 then s.bonus := s.bonus - 1;
  else raise exception 'No packs left today'; end if;
  d := public.ik_draw();
  select array_agg(v) into cs from jsonb_array_elements_text(d -> 'cards') v;
  foreach c in array cs loop
    select tier into t from public.ik_cards where id = c;
    if t >= 2 then rare := 1; end if;
    if s.own ? c then bn := bn || bonebase[t + 1]; s.bones := s.bones + bonebase[t + 1];
    else bn := bn || 0; s.own := s.own || jsonb_build_object(c, 1); nw := nw + 1; end if;
  end loop;
  s.opened := s.opened + 1;
  if s.streak_d is distinct from public.ik_today() then
    n := case when s.streak_d = public.ik_today() - 1 then s.streak_n else 0 end + 1;
    s.streak_d := public.ik_today(); s.streak_n := n;
    if n % 7 = 0 then s.bonus := s.bonus + 1; sk := n; end if;
  end if;
  s.mis := jsonb_set(jsonb_set(jsonb_set(s.mis, '{open}', to_jsonb((s.mis ->> 'open')::int + 1)), '{rare}', to_jsonb(greatest((s.mis ->> 'rare')::int, rare))), '{new}', to_jsonb((s.mis ->> 'new')::int + nw));
  perform public.ik_save(s);
  insert into public.ik_packs (uid, cards, dog) values (me, cs, (d ->> 'dog')::boolean);
  if (d ->> 'dog')::boolean then insert into public.ik_pulls (uid, kind, cards) values (me, 'dog', cs); end if;
  if exists (select 1 from public.ik_cards where id = any (cs) and tier = 5) then insert into public.ik_pulls (uid, kind, cards) values (me, 'live', cs); end if;
  delete from public.ik_packs where at < now() - interval '3 days';
  return jsonb_build_object('cards', to_jsonb(cs), 'bn', to_jsonb(bn), 'dog', (d ->> 'dog')::boolean, 'sk', sk, 'state', public.ik_out(s));
end $$;

create or replace function public.ik_adopt(card text) returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.ik_state; t int; cost int[] := array[10, 20, 40, 80, 150, 300];
begin
  if auth.uid() is null then raise exception 'Log in first'; end if;
  select tier into t from public.ik_cards where id = card;
  if t is null then raise exception 'Unknown card'; end if;
  s := public.ik_row(auth.uid());
  if s.own ? card then raise exception 'You already have this card'; end if;
  if s.bones < cost[t + 1] then raise exception 'Not enough bones'; end if;
  s.bones := s.bones - cost[t + 1]; s.own := s.own || jsonb_build_object(card, 1);
  perform public.ik_save(s);
  return public.ik_out(s);
end $$;

create or replace function public.ik_claim(k text) returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.ik_state; goal int;
begin
  if auth.uid() is null then raise exception 'Log in first'; end if;
  goal := case k when 'open' then 2 when 'rare' then 1 when 'new' then 3 when 'paw' then 1 end;
  if goal is null then raise exception 'Unknown mission'; end if;
  s := public.ik_row(auth.uid());
  if (s.mis ->> k)::int < goal then raise exception 'Mission not done yet'; end if;
  if (s.mis -> 'got') ? k then raise exception 'Already claimed'; end if;
  s.mis := jsonb_set(s.mis, '{got}', (s.mis -> 'got') || to_jsonb(k));
  s.bones := s.bones + 2;
  perform public.ik_save(s);
  return public.ik_out(s);
end $$;

create or replace function public.ik_paw_packs() returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); s public.ik_state; ids bigint[];
begin
  if me is null then raise exception 'Log in first'; end if;
  s := public.ik_row(me);
  if s.paw ? 'list' and (coalesce((s.paw ->> 'used')::boolean, false) or jsonb_array_length(s.paw -> 'list') >= 3) then
    select array_agg(v::bigint) into ids from jsonb_array_elements_text(s.paw -> 'list') v;
  else
    insert into public.ik_packs (uid, cards, dog, at)
    select st.id, array(select jsonb_array_elements_text(x.j -> 'cards')), (x.j ->> 'dog')::boolean, now() - interval '1 hour'
    from public.ik_state st join public.profiles o on o.id = st.id and not o.hidden
    cross join lateral (select public.ik_draw() as j where st.id is not null) x
    where st.id <> me and st.day = public.ik_today() and st.used > 0
      and not exists (select 1 from public.ik_packs k where k.uid = st.id and k.at > now() - interval '24 hours');
    with c as (
      select p.id, p.uid, exists (select 1 from public.friends f where f.accepted and ((f.a = me and f.b = p.uid) or (f.b = me and f.a = p.uid))) as fr,
        md5(me::text || public.ik_today()::text || p.id::text) as h
      from public.ik_packs p join public.profiles o on o.id = p.uid and not o.hidden
      where p.uid <> me and p.at > now() - interval '24 hours' and (select count(*) from public.ik_paws w where w.pack = p.id) < 3
    ), one as (select distinct on (uid) id, uid, fr, h from c order by uid, h),
    f as (select id from one where fr order by h limit 1),
    pick as (select id, 0 as o from f union all select id, 1 from (select id, h from one where id not in (select id from f) order by h limit 3) z)
    select array_agg(id order by o) into ids from (select id, o from pick order by o limit 3) q;
    s.paw := s.paw || jsonb_build_object('list', coalesce(to_jsonb(ids), '[]'::jsonb));
    perform public.ik_save(s);
  end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'n', o.username, 'a', o.avatar, 'cs', to_jsonb(p.cards), 'h', greatest(1, floor(extract(epoch from now() - p.at) / 3600))::int) order by array_position(ids, p.id))
    from public.ik_packs p join public.profiles o on o.id = p.uid where p.id = any (ids)), '[]'::jsonb);
end $$;

create or replace function public.ik_paw(pack bigint) returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); s public.ik_state; cs text[]; c text; t int; had boolean; b int := 0; bonebase int[] := array[1, 2, 4, 8, 15, 20];
begin
  if me is null then raise exception 'Log in first'; end if;
  s := public.ik_row(me);
  if (s.paw ->> 'used')::boolean then raise exception 'You used today''s paw pick'; end if;
  if not coalesce((s.paw -> 'list') @> to_jsonb(pack), false) then raise exception 'This pack is not available'; end if;
  select cards into cs from public.ik_packs where id = pack;
  if cs is null then raise exception 'This pack is gone'; end if;
  c := cs[1 + floor(random() * array_length(cs, 1))::int];
  select tier into t from public.ik_cards where id = c;
  had := s.own ? c;
  if had then b := bonebase[coalesce(t, 0) + 1]; s.bones := s.bones + b; else s.own := s.own || jsonb_build_object(c, 1); end if;
  s.paw := s.paw || jsonb_build_object('used', true, 'k', pack);
  s.mis := jsonb_set(s.mis, '{paw}', '1');
  perform public.ik_save(s);
  insert into public.ik_paws (uid, pack, card) values (me, pack, c) on conflict do nothing;
  if t = 5 then insert into public.ik_pulls (uid, kind, cards) values (me, 'live', array[c]); end if;
  return jsonb_build_object('card', c, 'had', had, 'b', b, 'state', public.ik_out(s));
end $$;

create or replace function public.ik_sync(cards jsonb) returns int language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  delete from public.ik_cards where id not in (select x ->> 0 from jsonb_array_elements(cards) x);
  insert into public.ik_cards (id, tier) select x ->> 0, (x ->> 1)::int from jsonb_array_elements(cards) x on conflict (id) do update set tier = excluded.tier;
  return (select count(*) from public.ik_cards);
end $$;

create or replace function public.ik_rare_pulls() returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('n', o.username, 'kind', p.kind, 'cards', to_jsonb(p.cards), 'at', p.at) order by p.at desc)
    from (select * from public.ik_pulls order by at desc limit 200) p left join public.profiles o on o.id = p.uid), '[]'::jsonb);
end $$;

revoke execute on function public.ik_row(uuid), public.ik_save(public.ik_state), public.ik_draw(), public.ik_pick(int) from public, anon, authenticated;
revoke execute on function public.ik_me(), public.ik_open(), public.ik_adopt(text), public.ik_claim(text), public.ik_paw_packs(), public.ik_paw(bigint), public.ik_sync(jsonb), public.ik_rare_pulls() from public, anon;
grant execute on function public.ik_me(), public.ik_open(), public.ik_adopt(text), public.ik_claim(text), public.ik_paw_packs(), public.ik_paw(bigint), public.ik_sync(jsonb), public.ik_rare_pulls() to authenticated;

revoke update on public.profiles from authenticated;
grant update (username, bio, x, ig, hidden, avatar, cover, showcase, cards, ot) on public.profiles to authenticated;
revoke insert on public.profiles from authenticated;

insert into public.ik_state (id, own, bones, opened)
select d.id,
  case when jsonb_typeof((d.data ->> 'ikeumeong-owned')::jsonb) = 'object' then (d.data ->> 'ikeumeong-owned')::jsonb else '{}'::jsonb end,
  coalesce(nullif(d.data ->> 'ikeumeong-bones', ''), '0')::int,
  coalesce(nullif(d.data ->> 'ikeumeong-opened', ''), '0')::int
from public.user_data d where d.data ? 'ikeumeong-owned'
on conflict (id) do nothing;


select (select count(*) from public.ik_state) as players;
