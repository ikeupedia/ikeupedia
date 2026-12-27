create or replace function public.ik_paw_packs() returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); s public.ik_state; ids bigint[];
begin
  if me is null then raise exception 'Log in first'; end if;
  s := public.ik_row(me);
  if s.paw ? 'list' and (coalesce((s.paw ->> 'used')::boolean, false) or jsonb_array_length(s.paw -> 'list') >= 3) then
    select array_agg(v::bigint) into ids from jsonb_array_elements_text(s.paw -> 'list') v;
  else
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

with o as (
  select d.id,
    case when jsonb_typeof(nullif(d.data ->> 'ikeumeong-missions', '')::jsonb) = 'object' then nullif(d.data ->> 'ikeumeong-missions', '')::jsonb else '{}'::jsonb end as m,
    case when jsonb_typeof(nullif(d.data ->> 'ikeumeong-paw', '')::jsonb) = 'object' then nullif(d.data ->> 'ikeumeong-paw', '')::jsonb else '{}'::jsonb end as p
  from public.user_data d
), t as (
  select id, case when mis ->> 'd' = public.ik_today()::text then mis else '{}'::jsonb end as m, case when paw ->> 'd' = public.ik_today()::text then paw else jsonb_build_object('d', public.ik_today()::text, 'used', false) end as p from public.ik_state
)
update public.ik_state s set
  mis = case when o.m ->> 'd' = public.ik_today()::text then jsonb_build_object('d', public.ik_today()::text,
    'open', greatest(coalesce(t.m ->> 'open', '0')::int, coalesce(o.m ->> 'open', '0')::int),
    'rare', greatest(coalesce(t.m ->> 'rare', '0')::int, coalesce(o.m ->> 'rare', '0')::int),
    'new', greatest(coalesce(t.m ->> 'new', '0')::int, coalesce(o.m ->> 'new', '0')::int),
    'paw', greatest(coalesce(t.m ->> 'paw', '0')::int, coalesce(o.m ->> 'paw', '0')::int, case when o.p ->> 'd' = public.ik_today()::text and o.p -> 'used' is not null and o.p -> 'used' <> 'null'::jsonb then 1 else 0 end),
    'got', (select coalesce(jsonb_agg(distinct g), '[]'::jsonb) from (select jsonb_array_elements(coalesce(t.m -> 'got', '[]'::jsonb)) g union select jsonb_array_elements(case when jsonb_typeof(o.m -> 'got') = 'array' then o.m -> 'got' else '[]'::jsonb end)) z))
    else t.m end,
  paw = case when o.p ->> 'd' = public.ik_today()::text and o.p -> 'used' is not null and o.p -> 'used' <> 'null'::jsonb then coalesce(t.p, '{}'::jsonb) || jsonb_build_object('d', public.ik_today()::text, 'used', true) else t.p - 'list' end
from o, t where o.id = s.id and t.id = s.id;

select p.username, s.used, s.mis, s.paw ->> 'used' as paw_used from public.ik_state s join public.profiles p on p.id = s.id order by p.username;
