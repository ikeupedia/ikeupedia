with o as (
  select d.id,
    case when jsonb_typeof(nullif(d.data ->> 'ikeumeong-day', '')::jsonb) = 'object' then nullif(d.data ->> 'ikeumeong-day', '')::jsonb else '{}'::jsonb end as day,
    case when jsonb_typeof(nullif(d.data ->> 'ikeumeong-streak', '')::jsonb) = 'object' then nullif(d.data ->> 'ikeumeong-streak', '')::jsonb else '{}'::jsonb end as stk,
    coalesce(nullif(d.data ->> 'ikeumeong-bonus', ''), '0')::int as bonus
  from public.user_data d
)
update public.ik_state s set
  day = public.ik_today(),
  used = case when s.day = public.ik_today() then s.used else 0 end + case when o.day ->> 'd' = public.ik_today()::text then coalesce((o.day ->> 'n')::int, 0) else 0 end,
  bonus = greatest(s.bonus, o.bonus),
  streak_d = case when s.streak_d = public.ik_today() then s.streak_d when (o.stk ->> 'd')::date >= public.ik_today() - 1 then (o.stk ->> 'd')::date else s.streak_d end,
  streak_n = case
    when s.streak_d = public.ik_today() and o.stk ->> 'd' = public.ik_today()::text then greatest(s.streak_n, coalesce((o.stk ->> 'n')::int, 0))
    when s.streak_d = public.ik_today() and (o.stk ->> 'd')::date = public.ik_today() - 1 then coalesce((o.stk ->> 'n')::int, 0) + 1
    when s.streak_d is distinct from public.ik_today() and (o.stk ->> 'd')::date >= public.ik_today() - 1 then coalesce((o.stk ->> 'n')::int, 0)
    else s.streak_n end
from o where o.id = s.id;

select p.username, s.used, s.bonus, s.streak_n from public.ik_state s join public.profiles p on p.id = s.id order by p.username;
