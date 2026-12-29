create or replace function public.user_cards(n text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare p public.profiles; d jsonb; raw text; j jsonb; o jsonb;
begin
  select * into p from public.profiles where username = lower(n);
  if p.id is null or (p.hidden and p.id is distinct from auth.uid()) then return null; end if;
  select data into d from public.user_data where id = p.id;
  raw := d ->> 'ikeu-profile-demo';
  begin j := coalesce(raw, '{}')::jsonb; exception when others then j := '{}'::jsonb; end;
  if jsonb_typeof(j) <> 'object' then j := '{}'::jsonb; end if;
  o := jsonb_build_object(
    'have', case when jsonb_typeof(j -> 'have') = 'array' then j -> 'have' else '[]'::jsonb end,
    'soon', case when jsonb_typeof(j -> 'soon') = 'array' then j -> 'soon' else '[]'::jsonb end);
  if coalesce(d ->> 'ikeu-wish-hide', '') <> '1' then
    o := o || jsonb_build_object('want', case when jsonb_typeof(j -> 'want') = 'array' then j -> 'want' else '[]'::jsonb end);
  end if;
  return o;
end $$;

revoke execute on function public.user_cards(text) from public;
grant execute on function public.user_cards(text) to anon, authenticated;
