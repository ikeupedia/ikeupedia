create or replace function public.admin_unconfirmed()
returns text[] language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return coalesce((select array_agg(a.email order by a.created_at) from auth.users a where a.email_confirmed_at is null and a.email is not null and not exists (select 1 from public.admins m where m.user_id = a.id)), '{}');
end $$;
revoke execute on function public.admin_unconfirmed() from public, anon;
grant execute on function public.admin_unconfirmed() to authenticated;
