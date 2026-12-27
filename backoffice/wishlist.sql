alter table public.profiles add column if not exists wish jsonb not null default '[]'::jsonb;
alter table public.profiles drop constraint if exists profiles_wish_check;
alter table public.profiles add constraint profiles_wish_check check (jsonb_typeof(wish) = 'array' and jsonb_array_length(wish) <= 3);

do $$
declare r record; j jsonb; t jsonb;
begin
  for r in select u.id, u.data from public.user_data u loop
    begin
      if coalesce(r.data ->> 'ikeu-wish-hide', '') = '1' then continue; end if;
      j := coalesce(r.data ->> 'ikeu-profile-demo', '{}')::jsonb;
      if jsonb_typeof(j -> 'top') <> 'array' then continue; end if;
      select coalesce(jsonb_agg(x), '[]'::jsonb) into t from (select x from jsonb_array_elements(j -> 'top') x where jsonb_typeof(x) = 'string' limit 3) s;
      update public.profiles set wish = t where id = r.id;
    exception when others then null;
    end;
  end loop;
end $$;
