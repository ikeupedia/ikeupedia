alter table public.profiles add column if not exists x2 text not null default '' check (char_length(x2) <= 30);

create or replace function public.profiles_x2_guard()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if coalesce(new.x2, '') <> '' and not exists (select 1 from public.admins where user_id = new.id) then new.x2 := ''; end if;
  return new;
end $$;

drop trigger if exists profiles_x2_guard on public.profiles;
create trigger profiles_x2_guard before insert or update on public.profiles for each row execute function public.profiles_x2_guard();
