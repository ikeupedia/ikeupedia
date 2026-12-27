update public.ik_state s set paw = jsonb_build_object('d', public.ik_today()::text, 'used', false),
  mis = case when s.mis -> 'got' ? 'paw' then s.mis else jsonb_set(s.mis, '{paw}', '0') end
where s.paw ->> 'd' = public.ik_today()::text and coalesce((s.paw ->> 'used')::boolean, false)
  and not exists (select 1 from public.ik_paws w where w.uid = s.id and (w.at at time zone 'Asia/Seoul')::date = public.ik_today());

select p.username, s.paw ->> 'used' as paw_used, s.mis ->> 'paw' as paw_mission from public.ik_state s join public.profiles p on p.id = s.id order by 1;
