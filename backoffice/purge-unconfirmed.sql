create or replace function public.purge_unconfirmed()
returns integer language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  with gone as (
    delete from auth.users a
    where a.email_confirmed_at is null
      and a.created_at < now() - interval '7 days'
      and not exists (select 1 from public.admins m where m.user_id = a.id)
    returning a.id
  ) select count(*) into n from gone;
  return n;
end $$;
revoke execute on function public.purge_unconfirmed() from public, anon, authenticated;

create extension if not exists pg_cron with schema pg_catalog;
select cron.unschedule(jobid) from cron.job where jobname = 'ikeu-purge-unconfirmed';
select cron.schedule('ikeu-purge-unconfirmed', '17 3 * * *', $$select public.purge_unconfirmed()$$);
