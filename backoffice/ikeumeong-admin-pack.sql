with a as (select user_id as uid from public.admins limit 1), d as (select public.ik_draw() as j from generate_series(1, 5))
insert into public.ik_packs (uid, cards, dog, at)
select a.uid, array(select jsonb_array_elements_text(d.j -> 'cards')), (d.j ->> 'dog')::boolean, now() from d, a;

update public.ik_state set paw = paw - 'list' where coalesce((paw ->> 'used')::boolean, false) = false;

select p.username, k.cards, k.at from public.ik_packs k join public.profiles p on p.id = k.uid order by k.at desc limit 5;
