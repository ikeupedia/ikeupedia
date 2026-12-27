alter table public.events add column if not exists tz text check (char_length(tz) <= 40);

create or replace function public.ikeu_countries(since timestamptz)
returns json language sql stable security invoker as $$
  select coalesce(json_agg(t order by t.n desc), '[]') from (
    select tz, count(distinct session) as n from public.events
    where created_at >= since and tz is not null group by tz
  ) t;
$$;
revoke execute on function public.ikeu_countries(timestamptz) from public, anon;
grant execute on function public.ikeu_countries(timestamptz) to authenticated;
