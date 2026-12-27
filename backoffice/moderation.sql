alter table public.blocked_words add column if not exists bio boolean not null default true;
update public.blocked_words set bio = false where kind = 'name' or word like 'ikeu%' or word in ('admin', 'moderator', 'official', 'support', 'owner', 'staff', 'mod', 'mods', 'help', 'root', 'system', 'team', 'bite', 'con', 'peter', 'bitte', 'suck', 'sucks', 'snatch', 'mong', 'folle', 'gerbe', 'gerber', 'escort', 'scat', 'twinkie', 'meuf', 'www', 'http');

create or replace function public.bio_problem(b text)
returns text language sql stable security definer set search_path = public as $$
  select case when exists (
    select 1 from regexp_split_to_table(translate(lower(coalesce(b, '')), 'àâäáãéèêëíîïìóôöòõúùûüçñ', 'aaaaaeeeeiiiiooooouuuucn'), '[^a-z0-9@$]+') w
    cross join lateral (select translate(w, '0134578@$', 'oieastbas') as n) a
    cross join lateral (select regexp_replace(a.n, '(.)\1+', '\1', 'g') as n2) c
    join public.blocked_words k on k.bio and (
      (k.kind = 'exact' and (k.word = a.n or k.word = c.n2))
      or (k.kind = 'sub' and (position(k.word in a.n) > 0 or position(k.word in c.n2) > 0)))
    where w <> ''
  ) then 'Your bio has a word that isn''t allowed' end;
$$;
revoke execute on function public.bio_problem(text) from public;
create or replace function public.bio_check(b text)
returns text language sql stable security definer set search_path = public as $$ select public.bio_problem(b); $$;
grant execute on function public.bio_check(text) to anon, authenticated;

alter table public.profiles add column if not exists banned boolean not null default false;

create or replace function public.check_profile()
returns trigger language plpgsql security definer set search_path = public as $$
declare p text;
begin
  if tg_op = 'UPDATE' and new.id <> old.id then raise exception 'not allowed'; end if;
  if tg_op = 'INSERT' or new.username <> old.username then
    if tg_op = 'UPDATE' and old.username_at > now() - interval '30 days' and not exists (select 1 from public.admins where user_id = new.id) then raise exception 'You can change your username once every 30 days'; end if;
    p := public.username_problem(new.username, new.id);
    if p is not null then raise exception '%', p; end if;
    new.username_at := case when tg_op = 'INSERT' then 'epoch'::timestamptz else now() end;
  end if;
  if tg_op = 'INSERT' or new.bio <> old.bio then
    p := public.bio_problem(new.bio);
    if p is not null then raise exception '%', p; end if;
  end if;
  if tg_op = 'UPDATE' then new.created_at := old.created_at; end if;
  if new.banned then new.hidden := true; end if;
  if new.avatar <> '' and new.avatar !~ ('^https://peesmzkbluaxcllwdxgs\.supabase\.co/storage/v1/object/public/avatars/' || new.id::text || '/') then raise exception 'bad picture'; end if;
  if new.cover <> '' and new.cover !~ ('^https://peesmzkbluaxcllwdxgs\.supabase\.co/storage/v1/object/public/avatars/' || new.id::text || '/') then raise exception 'bad picture'; end if;
  return new;
end $$;

create or replace function public.admin_users()
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'n', p.username, 'bio', p.bio, 'av', p.avatar, 'cv', p.cover, 'x', p.x, 'ig', p.ig, 'cards', p.cards, 'ot', p.ot, 'ik', p.ik, 'hidden', p.hidden, 'banned', p.banned, 'at', u.created_at, 'ok', u.email_confirmed_at is not null) order by u.created_at desc)
    from public.profiles p join auth.users u on u.id = p.id where not exists (select 1 from public.admins m where m.user_id = p.id)), '[]'::jsonb);
end $$;

create or replace function public.admin_hide(who uuid, hide boolean, wipe boolean default false)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if exists (select 1 from public.admins where user_id = who) then raise exception 'not allowed'; end if;
  update public.profiles set banned = hide, hidden = hide,
    bio = case when wipe then '' else bio end, avatar = case when wipe then '' else avatar end, cover = case when wipe then '' else cover end,
    showcase = case when wipe then '[]'::jsonb else showcase end
  where id = who;
end $$;

revoke execute on function public.admin_users(), public.admin_hide(uuid, boolean, boolean) from public, anon;
grant execute on function public.admin_users(), public.admin_hide(uuid, boolean, boolean) to authenticated;

select (select count(*) from public.blocked_words where bio) as bio_words;
