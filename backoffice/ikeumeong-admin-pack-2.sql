update public.ik_packs set uid = (select id from public.profiles where username = 'mae') where at > now() - interval '3 hours' and uid not in (select id from public.profiles);

update public.ik_state set paw = paw - 'list' where coalesce((paw ->> 'used')::boolean, false) = false;

select coalesce(p.username, 'no profile') as who, count(*) as packs, max(k.at) as last from public.ik_packs k left join public.profiles p on p.id = k.uid where k.at > now() - interval '24 hours' group by 1 order by 3 desc;
