alter table public.ik_cards add column if not exists ev int;
alter table public.ik_state add column if not exists ev jsonb not null default '{}';

create table if not exists public.ik_ev (
  id int generated always as identity primary key,
  name text not null default 'Exclusive pack',
  pack text not null default '',
  per_day int not null default 1 check (per_day between 1 and 5),
  starts date not null default public.ik_today(),
  ends date not null default public.ik_today() + 13,
  live boolean not null default false,
  at timestamptz not null default now()
);
alter table public.ik_ev enable row level security;
revoke all on public.ik_ev from anon, authenticated;

create table if not exists public.ik_ev_cards (
  id text primary key,
  ev int not null references public.ik_ev (id) on delete cascade,
  tier int not null check (tier between 0 and 4),
  img text not null,
  title text not null default '',
  ord int not null default 0
);
alter table public.ik_ev_cards enable row level security;
revoke all on public.ik_ev_cards from anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('ikev', 'ikev', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;
drop policy if exists "owner adds pack pictures" on storage.objects;
drop policy if exists "owner changes pack pictures" on storage.objects;
drop policy if exists "owner removes pack pictures" on storage.objects;
create policy "owner adds pack pictures" on storage.objects for insert to authenticated with check (bucket_id = 'ikev' and public.is_admin());
create policy "owner changes pack pictures" on storage.objects for update to authenticated using (bucket_id = 'ikev' and public.is_admin());
create policy "owner removes pack pictures" on storage.objects for delete to authenticated using (bucket_id = 'ikev' and public.is_admin());

create or replace function public.ik_pick(t int) returns text language sql volatile security definer set search_path = public as $$
  select id from public.ik_cards where ev is null and tier = (select max(tier) from public.ik_cards where ev is null and tier <= t and tier < 5) order by random() limit 1;
$$;

create or replace function public.ik_draw() returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare rates int[] := array[36, 28, 25, 9, 2]; out text[] := '{}'; dog boolean := random() * 100 < 1; r float; t int; i int; c text; lv text;
begin
  if not exists (select 1 from public.ik_cards where ev is null and tier < 5) then raise exception 'Packs are not ready yet'; end if;
  if dog and not exists (select 1 from public.ik_cards where ev is null and tier in (3, 4)) then dog := false; end if;
  for i in 1..5 loop
    if dog then
      t := case when not exists (select 1 from public.ik_cards where ev is null and tier = 4) or (exists (select 1 from public.ik_cards where ev is null and tier = 3) and random() < .6) then 3 else 4 end;
      select id into c from public.ik_cards where ev is null and tier = t order by random() limit 1;
    else
      r := random() * 100; t := 0;
      while t < 4 and r >= rates[t + 1] loop r := r - rates[t + 1]; t := t + 1; end loop;
      c := public.ik_pick(t);
    end if;
    out := out || c;
  end loop;
  select array_agg(x order by k.tier, x.o) into out from unnest(out) with ordinality as x(x, o) join public.ik_cards k on k.id = x.x;
  if random() < (case when dog then .05 else .01 end) then
    select id into lv from public.ik_cards where ev is null and tier = 5 order by random() limit 1;
    if lv is not null then out[5] := lv; end if;
  end if;
  return jsonb_build_object('cards', to_jsonb(out), 'dog', dog);
end $$;

create or replace function public.ik_sync(cards jsonb) returns int language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  delete from public.ik_cards where ev is null and id not in (select x ->> 0 from jsonb_array_elements(cards) x);
  insert into public.ik_cards (id, tier) select x ->> 0, (x ->> 1)::int from jsonb_array_elements(cards) x on conflict (id) do update set tier = excluded.tier;
  return (select count(*) from public.ik_cards);
end $$;

create or replace function public.ik_ev_cur() returns public.ik_ev language sql stable security definer set search_path = public as $$
  select * from public.ik_ev where (live or (auth.uid() is not null and public.is_admin())) and public.ik_today() between starts and ends order by live desc, id desc limit 1;
$$;
revoke execute on function public.ik_ev_cur() from public, anon, authenticated;

create or replace function public.ik_ev() returns jsonb language plpgsql stable security definer set search_path = public as $$
declare adm boolean := auth.uid() is not null and public.is_admin(); e public.ik_ev; st jsonb; n int := 0;
begin
  e := public.ik_ev_cur();
  if e.id is not null and auth.uid() is not null then
    select ev into st from public.ik_state where id = auth.uid();
    if st ->> 'd' = public.ik_today()::text and (st ->> 'e')::int = e.id then n := (st ->> 'n')::int; end if;
  end if;
  return jsonb_build_object(
    'now', case when e.id is null then null else jsonb_build_object('id', e.id, 'name', e.name, 'pack', e.pack, 'per', e.per_day, 'ends', e.ends, 'live', e.live, 'used', n) end,
    'sets', coalesce((select jsonb_agg(jsonb_build_object('id', v.id, 'name', v.name, 'pack', v.pack, 'live', v.live,
      'cards', coalesce((select jsonb_agg(jsonb_build_object('id', c.id, 't', c.tier, 'img', c.img, 'n', c.title) order by c.ord, c.id) from public.ik_ev_cards c where c.ev = v.id), '[]'::jsonb)) order by v.starts desc, v.id desc)
      from public.ik_ev v where adm or (v.live and v.starts <= public.ik_today())), '[]'::jsonb));
end $$;
revoke execute on function public.ik_ev() from public;
grant execute on function public.ik_ev() to anon, authenticated;

create or replace function public.ik_ev_open() returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); s public.ik_state; e public.ik_ev; st jsonb; n int; cs text[] := '{}'; base text[]; bn int[] := '{}'; c text; t int; r float; i int; nw int := 0;
  rates int[] := array[36, 28, 25, 9, 2]; bonebase int[] := array[1, 2, 4, 8, 15, 20];
begin
  if me is null then raise exception 'Log in first'; end if;
  e := public.ik_ev_cur();
  if e.id is null then raise exception 'This pack is not available'; end if;
  if not exists (select 1 from public.ik_ev_cards where ev = e.id) then raise exception 'This pack has no cards yet'; end if;
  s := public.ik_row(me);
  select ev into st from public.ik_state where id = me;
  n := case when st ->> 'd' = public.ik_today()::text and (st ->> 'e')::int = e.id then (st ->> 'n')::int else 0 end;
  if n >= e.per_day then raise exception 'You opened today''s exclusive pack. Come back tomorrow!'; end if;
  for i in 1..3 loop
    r := random() * 100; t := 0;
    while t < 4 and r >= rates[t + 1] loop r := r - rates[t + 1]; t := t + 1; end loop;
    c := null;
    select id into c from public.ik_ev_cards where ev = e.id and tier = (select max(tier) from public.ik_ev_cards where ev = e.id and tier <= t) order by random() limit 1;
    if c is null then select id into c from public.ik_ev_cards where ev = e.id order by tier, random() limit 1; end if;
    cs := cs || c;
  end loop;
  select array_agg(v) into base from jsonb_array_elements_text(public.ik_draw() -> 'cards') v;
  cs := cs || array(select x from unnest(base) x order by random() limit 2);
  foreach c in array cs loop
    select tier into t from public.ik_cards where id = c;
    if s.own ? c then bn := bn || bonebase[coalesce(t, 0) + 1]; s.bones := s.bones + bonebase[coalesce(t, 0) + 1];
    else bn := bn || 0; s.own := s.own || jsonb_build_object(c, 1); nw := nw + 1; end if;
  end loop;
  s.opened := s.opened + 1;
  perform public.ik_save(s);
  update public.ik_state set ev = jsonb_build_object('d', public.ik_today()::text, 'e', e.id, 'n', n + 1) where id = me;
  if exists (select 1 from public.ik_cards where id = any (cs) and tier = 5) then insert into public.ik_pulls (uid, kind, cards) values (me, 'live', cs); end if;
  return jsonb_build_object('cards', to_jsonb(cs), 'bn', to_jsonb(bn), 'dog', false, 'sk', 0, 'used', n + 1, 'state', public.ik_out(s));
end $$;
revoke execute on function public.ik_ev_open() from public, anon;
grant execute on function public.ik_ev_open() to authenticated;

create or replace function public.ik_ev_save(j jsonb) returns int language plpgsql security definer set search_path = public as $$
declare k int := nullif(j ->> 'id', '')::int;
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if k is null then
    insert into public.ik_ev (name, pack, per_day, starts, ends, live)
    values (coalesce(nullif(j ->> 'name', ''), 'Exclusive pack'), coalesce(j ->> 'pack', ''), coalesce((j ->> 'per')::int, 1),
      coalesce((j ->> 'starts')::date, public.ik_today()), coalesce((j ->> 'ends')::date, public.ik_today() + 13), coalesce((j ->> 'live')::boolean, false))
    returning id into k;
  else
    update public.ik_ev set name = coalesce(nullif(j ->> 'name', ''), name), pack = coalesce(j ->> 'pack', pack), per_day = coalesce((j ->> 'per')::int, per_day),
      starts = coalesce((j ->> 'starts')::date, starts), ends = coalesce((j ->> 'ends')::date, ends), live = coalesce((j ->> 'live')::boolean, live)
    where id = k;
  end if;
  return k;
end $$;

create or replace function public.ik_ev_del(k int) returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if exists (select 1 from public.ik_ev where id = k and live) then raise exception 'Turn the pack off before deleting it'; end if;
  delete from public.ik_cards where ev = k;
  delete from public.ik_ev where id = k;
end $$;

create or replace function public.ik_ev_card(j jsonb) returns text language plpgsql security definer set search_path = public as $$
declare k text := nullif(j ->> 'id', ''); e int := (j ->> 'ev')::int; t int := coalesce((j ->> 't')::int, 0);
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if not exists (select 1 from public.ik_ev where id = e) then raise exception 'Unknown pack'; end if;
  if t not between 0 and 4 then raise exception 'Pick a rarity'; end if;
  if k is null then
    k := 'x' || e || '-' || substr(md5(random()::text || clock_timestamp()::text), 1, 8);
    insert into public.ik_ev_cards (id, ev, tier, img, title, ord)
    values (k, e, t, j ->> 'img', coalesce(j ->> 'n', ''), coalesce((select max(ord) + 1 from public.ik_ev_cards where ev = e), 0));
  else
    update public.ik_ev_cards set tier = t, img = coalesce(nullif(j ->> 'img', ''), img), title = coalesce(j ->> 'n', title) where id = k and ev = e;
  end if;
  insert into public.ik_cards (id, tier, ev) values (k, t, e) on conflict (id) do update set tier = excluded.tier, ev = excluded.ev;
  return k;
end $$;

create or replace function public.ik_ev_card_del(k text) returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  delete from public.ik_ev_cards where id = k;
  delete from public.ik_cards where id = k and ev is not null;
end $$;

revoke execute on function public.ik_ev_save(jsonb) from public, anon;
revoke execute on function public.ik_ev_del(int) from public, anon;
revoke execute on function public.ik_ev_card(jsonb) from public, anon;
revoke execute on function public.ik_ev_card_del(text) from public, anon;
grant execute on function public.ik_ev_save(jsonb) to authenticated;
grant execute on function public.ik_ev_del(int) to authenticated;
grant execute on function public.ik_ev_card(jsonb) to authenticated;
grant execute on function public.ik_ev_card_del(text) to authenticated;

create or replace function public.ik_ev_list() returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', v.id, 'name', v.name, 'pack', v.pack, 'per', v.per_day, 'starts', v.starts, 'ends', v.ends, 'live', v.live, 'today', public.ik_today(),
    'cards', coalesce((select jsonb_agg(jsonb_build_object('id', c.id, 't', c.tier, 'img', c.img, 'n', c.title) order by c.ord, c.id) from public.ik_ev_cards c where c.ev = v.id), '[]'::jsonb),
    'opened', (select count(*) from public.ik_state st where st.ev ->> 'e' = v.id::text)) order by v.starts desc, v.id desc) from public.ik_ev v), '[]'::jsonb);
end $$;
revoke execute on function public.ik_ev_list() from public, anon;
grant execute on function public.ik_ev_list() to authenticated;
