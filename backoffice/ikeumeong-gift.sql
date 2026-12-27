alter table public.ik_state add column if not exists gift text;

update public.ik_state set gift = 'launch' where gift is null and id in (select id from auth.users where created_at <= '2026-12-27 16:24:40+00');

insert into public.ik_state (id, bonus, gift)
select id, 2, 'launch' from auth.users where created_at > '2026-12-27 16:24:40+00'
on conflict (id) do update set bonus = public.ik_state.bonus + 2, gift = 'launch' where public.ik_state.gift is null;

create or replace function public.ik_row(me uuid) returns public.ik_state language plpgsql security definer set search_path = public as $$
declare s public.ik_state;
begin
  insert into public.ik_state (id) values (me) on conflict (id) do nothing;
  if public.ik_today() <= date '2026-12-29' then update public.ik_state set bonus = bonus + 2, gift = 'launch' where id = me and gift is null; end if;
  select * into s from public.ik_state where id = me for update;
  if s.day is distinct from public.ik_today() then s.day := public.ik_today(); s.used := 0; end if;
  if coalesce(s.mis ->> 'd', '') <> public.ik_today()::text then s.mis := jsonb_build_object('d', public.ik_today()::text, 'open', 0, 'rare', 0, 'new', 0, 'paw', 0, 'got', '[]'::jsonb); end if;
  if coalesce(s.paw ->> 'd', '') <> public.ik_today()::text then s.paw := jsonb_build_object('d', public.ik_today()::text, 'used', false); end if;
  return s;
end $$;

select count(*) filter (where gift = 'launch') as with_gift, count(*) as total from public.ik_state;
