create table if not exists public.admins (user_id uuid primary key references auth.users (id) on delete cascade);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

insert into public.admins (user_id)
select id from auth.users where email = 'YOUR-EMAIL-HERE'
on conflict do nothing;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "owner reads" on public.events;
drop policy if exists "owner reads" on public.messages;
drop policy if exists "owner reads" on public.scans;
create policy "owner reads" on public.events for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "owner reads" on public.messages for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "owner reads" on public.scans for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "owner only" on public.otw;
create policy "owner only" on public.otw for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "owner reads scans" on storage.objects;
drop policy if exists "owner deletes scans" on storage.objects;
create policy "owner reads scans" on storage.objects for select to authenticated using (bucket_id = 'scans' and public.is_admin());
create policy "owner deletes scans" on storage.objects for delete to authenticated using (bucket_id = 'scans' and public.is_admin());

select count(*) as admins from public.admins;
