create or replace function public.ik_buy() returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.ik_state;
begin
  if auth.uid() is null then raise exception 'Log in first'; end if;
  s := public.ik_row(auth.uid());
  if coalesce((s.mis ->> 'buy')::int, 0) >= 1 then raise exception 'You already bought a pack today'; end if;
  if s.used < 2 or s.bonus > 0 then raise exception 'You still have packs to open'; end if;
  if s.bones < 10 then raise exception 'Not enough bones'; end if;
  s.bones := s.bones - 10;
  s.bonus := s.bonus + 1;
  s.mis := jsonb_set(s.mis, '{buy}', '1');
  perform public.ik_save(s);
  return public.ik_out(s);
end $$;
revoke execute on function public.ik_buy() from public, anon;
grant execute on function public.ik_buy() to authenticated;
