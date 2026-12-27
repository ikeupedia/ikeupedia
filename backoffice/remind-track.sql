create or replace function public.admin_reminders()
returns json language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return coalesce((select json_agg(r order by r.sent desc) from (
    select p.username, a.created_at, a.confirmation_sent_at as sent, a.email_confirmed_at as conf
    from auth.users a left join public.profiles p on p.id = a.id
    where a.confirmation_sent_at > a.created_at + interval '10 minutes'
      and not exists (select 1 from public.admins m where m.user_id = a.id)
  ) r), '[]');
end $$;
revoke execute on function public.admin_reminders() from public, anon;
grant execute on function public.admin_reminders() to authenticated;
