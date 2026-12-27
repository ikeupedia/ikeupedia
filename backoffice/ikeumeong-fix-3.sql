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

update public.ik_state set paw = paw - 'list' where coalesce((paw ->> 'used')::boolean, false) = false;

select p.username, s.used as packs_today from public.ik_state s join public.profiles p on p.id = s.id where s.day = public.ik_today() and s.used > 0 order by 1;
