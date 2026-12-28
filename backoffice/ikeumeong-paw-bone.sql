create or replace function public.ik_paw(pack bigint) returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); s public.ik_state; cs text[]; c text; t int; had boolean; b int := 0; n int; bonebase int[] := array[1, 2, 4, 8, 15, 20];
begin
  if me is null then raise exception 'Log in first'; end if;
  s := public.ik_row(me);
  if (s.paw ->> 'used')::boolean then raise exception 'You used today''s paw pick'; end if;
  if not coalesce((s.paw -> 'list') @> to_jsonb(pack), false) then raise exception 'This pack is not available'; end if;
  select cards into cs from public.ik_packs where id = pack;
  if cs is null then raise exception 'This pack is gone'; end if;
  c := cs[1 + floor(random() * array_length(cs, 1))::int];
  select tier into t from public.ik_cards where id = c;
  had := s.own ? c;
  if had then b := bonebase[coalesce(t, 0) + 1]; s.bones := s.bones + b; else s.own := s.own || jsonb_build_object(c, 1); end if;
  s.paw := s.paw || jsonb_build_object('used', true, 'k', pack);
  s.mis := jsonb_set(s.mis, '{paw}', '1');
  perform public.ik_save(s);
  insert into public.ik_paws (uid, pack, card) values (me, pack, c) on conflict do nothing;
  get diagnostics n = row_count;
  if n > 0 then update public.ik_state set bones = bones + 1 where id = (select uid from public.ik_packs where id = pack) and id <> me; end if;
  if t = 5 then insert into public.ik_pulls (uid, kind, cards) values (me, 'live', array[c]); end if;
  return jsonb_build_object('card', c, 'had', had, 'b', b, 'state', public.ik_out(s));
end $$;

create or replace function public.ik_pawed() returns jsonb language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then return '[]'::jsonb; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('n', o.username, 'a', o.avatar, 'c', w.card, 'at', w.at) order by w.at desc)
    from public.ik_paws w join public.ik_packs p on p.id = w.pack join public.profiles o on o.id = w.uid
    where p.uid = me and w.uid <> me and not o.hidden and w.at > now() - interval '7 days'), '[]'::jsonb);
end $$;

revoke execute on function public.ik_pawed() from public, anon;
grant execute on function public.ik_pawed() to authenticated;
