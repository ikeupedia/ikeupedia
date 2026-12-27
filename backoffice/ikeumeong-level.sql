alter table public.profiles add column if not exists op int not null default 0;

create or replace function public.ik_save(s public.ik_state) returns void language sql security definer set search_path = public as $$
  update public.ik_state set own = s.own, bones = s.bones, opened = s.opened, day = s.day, used = s.used, bonus = s.bonus, streak_d = s.streak_d, streak_n = s.streak_n, mis = s.mis, paw = s.paw, updated_at = now() where id = s.id;
  update public.profiles p set ik = c.n, gd = c.g, pr = c.p, lv = c.l, op = s.opened from (
    select count(k.id) as n, count(k.id) filter (where k.tier = 3) as g, count(k.id) filter (where k.tier = 4) as p, count(k.id) filter (where k.tier = 5) as l
    from jsonb_object_keys(s.own) o join public.ik_cards k on k.id = o) c where p.id = s.id;
$$;
revoke execute on function public.ik_save(public.ik_state) from public, anon, authenticated;

update public.profiles p set op = s.opened from public.ik_state s where s.id = p.id;
