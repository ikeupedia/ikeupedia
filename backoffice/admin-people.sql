create or replace function public.admin_confirm(who uuid) returns void language plpgsql security definer set search_path = public, auth as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  update auth.users set email_confirmed_at = now() where id = who and email_confirmed_at is null;
end $$;

create or replace function public.admin_gift(who uuid, packs int, msg text) returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if packs is null or packs not between 1 and 10 then raise exception 'Pick between 1 and 10 packs'; end if;
  insert into public.ik_state (id, bonus) values (who, packs) on conflict (id) do update set bonus = public.ik_state.bonus + excluded.bonus;
  insert into public.ik_gifts (uid, packs, msg) values (who, packs, coalesce(msg, ''));
end $$;

revoke execute on function public.admin_confirm(uuid), public.admin_gift(uuid, int, text) from public, anon;
grant execute on function public.admin_confirm(uuid), public.admin_gift(uuid, int, text) to authenticated;
