alter table public.ik_state add column if not exists fav text[] not null default '{}';

create or replace function public.ik_profile(n text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare p public.profiles; s public.ik_state;
begin
  select * into p from public.profiles where username = lower(n);
  if p.id is null or (p.hidden and p.id is distinct from auth.uid()) then return null; end if;
  select * into s from public.ik_state where id = p.id;
  return jsonb_build_object(
    'n', p.username, 'a', p.avatar, 'bio', p.bio, 'since', p.created_at,
    'own', coalesce((select jsonb_agg(o) from jsonb_object_keys(coalesce(s.own, '{}'::jsonb)) o join public.ik_cards k on k.id = o), '[]'::jsonb),
    'opened', coalesce(s.opened, 0),
    'dog', (select count(*) from public.ik_pulls where uid = p.id and kind = 'dog'),
    'live', (select count(*) from public.ik_pulls where uid = p.id and kind = 'live'),
    'streak', case when s.streak_d >= public.ik_today() - 1 then s.streak_n else 0 end,
    'fav', to_jsonb(coalesce(s.fav, '{}'::text[])));
end $$;

create or replace function public.ik_fav(cards text[]) returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); s public.ik_state; c text; keep text[] := '{}';
begin
  if me is null then raise exception 'Log in first'; end if;
  select * into s from public.ik_state where id = me;
  if s.id is null then raise exception 'Open a pack first'; end if;
  foreach c in array coalesce(cards, '{}'::text[]) loop
    if s.own ? c and exists (select 1 from public.ik_cards where id = c) and not c = any (keep) and coalesce(array_length(keep, 1), 0) < 3 then keep := keep || c; end if;
  end loop;
  update public.ik_state set fav = keep where id = me;
  return to_jsonb(keep);
end $$;

revoke execute on function public.ik_profile(text), public.ik_fav(text[]) from public;
grant execute on function public.ik_profile(text) to anon, authenticated;
grant execute on function public.ik_fav(text[]) to authenticated;
