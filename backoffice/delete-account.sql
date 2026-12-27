create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not logged in'; end if;
  if exists (select 1 from public.admins where user_id = me) then raise exception 'The admin account can''t be deleted here'; end if;
  delete from public.friends where a = me or b = me;
  delete from public.user_data where id = me;
  delete from public.profiles where id = me;
  delete from auth.users where id = me;
end $$;
revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
