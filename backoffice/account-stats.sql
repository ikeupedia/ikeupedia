create or replace function public.account_stats(since timestamptz)
returns json language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return (with u as (select a.id, a.created_at, a.email_confirmed_at, a.last_sign_in_at, p.username, p.hidden, p.cards, p.ot, p.ik from auth.users a left join public.profiles p on p.id = a.id where not exists (select 1 from public.admins m where m.user_id = a.id))
  select json_build_object(
    'total', (select count(*) from u),
    'new', (select count(*) from u where created_at >= since),
    'confirmed', (select count(*) from u where email_confirmed_at is not null),
    'waiting', (select count(*) from u where email_confirmed_at is null),
    'active', (select count(*) from u where last_sign_in_at >= since or exists (select 1 from public.user_data d where d.id = u.id and d.updated_at >= since)),
    'hidden', (select count(*) from u where hidden),
    'players', (select count(*) from u where ik > 0),
    'collectors', (select count(*) from u where cards > 0),
    'friends', (select count(*) from public.friends where accepted),
    'pending', (select count(*) from public.friends where not accepted),
    'days', (select coalesce(json_agg(d order by d.day), '[]') from (select (created_at at time zone 'utc')::date as day, count(*) as n from u where created_at >= since group by 1) d),
    'latest', (select coalesce(json_agg(l), '[]') from (select username, created_at, email_confirmed_at is not null as ok, hidden, cards, ot, ik from u order by created_at desc limit 20) l)
  ));
end $$;
revoke execute on function public.account_stats(timestamptz) from public, anon;
grant execute on function public.account_stats(timestamptz) to authenticated;
