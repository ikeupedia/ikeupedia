alter table public.profiles add column if not exists seen_at timestamptz not null default now();

create or replace function public.ik_seen() returns void language sql security definer set search_path = public as $$
  update public.profiles set seen_at = now() where id = auth.uid() and seen_at < now() - interval '1 hour';
$$;
revoke execute on function public.ik_seen() from public, anon;
grant execute on function public.ik_seen() to authenticated;

create or replace function public.admin_users()
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'n', p.username, 'bio', p.bio, 'av', p.avatar, 'cv', p.cover, 'x', p.x, 'ig', p.ig, 'cards', p.cards, 'ot', p.ot, 'ik', p.ik, 'hidden', p.hidden, 'banned', p.banned, 'at', u.created_at, 'ok', u.email_confirmed_at is not null, 'seen', p.seen_at) order by u.created_at desc)
    from public.profiles p join auth.users u on u.id = p.id where not exists (select 1 from public.admins m where m.user_id = p.id)), '[]'::jsonb);
end $$;
revoke execute on function public.admin_users() from public, anon;
grant execute on function public.admin_users() to authenticated;
