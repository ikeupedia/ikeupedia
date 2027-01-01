create table if not exists public.ik_balls (
  uid uuid primary key references auth.users (id) on delete cascade,
  balls int not null default 0,
  won date,
  wn int not null default 0
);
alter table public.ik_balls add column if not exists wn int not null default 0;
alter table public.ik_balls add column if not exists sd date;
alter table public.ik_balls add column if not exists sn int not null default 0;
alter table public.ik_balls enable row level security;
revoke all on public.ik_balls from anon, authenticated;

create table if not exists public.ik_beta (uid uuid primary key references auth.users (id) on delete cascade);
alter table public.ik_beta enable row level security;
revoke all on public.ik_beta from anon, authenticated;
insert into public.ik_beta (uid) select id from public.profiles where username = 'ikeutest' on conflict do nothing;

create table if not exists public.ik_trades (
  id bigserial primary key,
  uid uuid not null references auth.users (id) on delete cascade,
  have text not null,
  want text,
  tier int not null,
  cost int not null,
  status text not null default 'open',
  taker uuid references auth.users (id) on delete set null,
  got text,
  seen boolean not null default false,
  at timestamptz not null default now(),
  done_at timestamptz
);
create index if not exists ik_trades_open on public.ik_trades (status, at desc);
create index if not exists ik_trades_uid on public.ik_trades (uid);
alter table public.ik_trades enable row level security;
revoke all on public.ik_trades from anon, authenticated;

create or replace function public.ik_trade_ok() returns boolean language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (now() >= timestamptz '2027-01-02 00:00:00+09' or public.is_admin() or exists (select 1 from public.ik_beta where uid = auth.uid()));
$$;

create or replace function public.ik_tcost(t int) returns int language sql immutable as $$
  select (array[1, 2, 3, 4, 5, 10])[t + 1];
$$;

create or replace function public.ik_ball_row(me uuid) returns public.ik_balls language plpgsql security definer set search_path = public as $$
declare b public.ik_balls;
begin
  insert into public.ik_balls (uid) values (me) on conflict (uid) do nothing;
  select * into b from public.ik_balls where uid = me for update;
  return b;
end $$;

create or replace function public.ik_trade_expire() returns void language plpgsql security definer set search_path = public as $$
declare r record;
begin
  for r in update public.ik_trades set status = 'expired', done_at = now() where status = 'open' and at < now() - interval '3 days' returning uid, cost loop
    insert into public.ik_balls (uid, balls) values (r.uid, r.cost) on conflict (uid) do update set balls = public.ik_balls.balls + excluded.balls;
  end loop;
end $$;

create or replace function public.ik_market() returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); b public.ik_balls;
begin
  if not public.ik_trade_ok() then return jsonb_build_object('ok', false); end if;
  perform public.ik_trade_expire();
  select * into b from public.ik_balls where uid = me;
  return jsonb_build_object(
    'ok', true,
    'balls', coalesce(b.balls, 0),
    'won', coalesce(b.won = public.ik_today() and b.wn >= 2, false),
    'fav', coalesce((select to_jsonb(coalesce(q.fav, '{}'::text[])) from public.ik_state q where q.id = me), '[]'::jsonb),
    'sk', case when b.sd >= public.ik_today() - 1 then b.sn else 0 end,
    'skt', coalesce(b.sd = public.ik_today(), false),
    'left', case when b.won = public.ik_today() then greatest(0, 2 - b.wn) else 2 end,
    'open', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'n', case when p.hidden and t.uid <> me then null else p.username end, 'a', case when p.hidden and t.uid <> me then null else p.avatar end, 'anon', coalesce(p.hidden, false) and t.uid <> me, 'have', t.have, 'want', t.want, 'tier', t.tier, 'cost', t.cost, 'mine', t.uid = me, 'at', t.at,
        'can', t.want is null and t.uid <> me and exists (select 1 from jsonb_object_keys(coalesce(my.own, '{}'::jsonb)) k join public.ik_cards c on c.id = k where c.tier = t.tier and not coalesce(ps.own ? k, false))) order by t.at desc)
      from (select * from public.ik_trades where status = 'open' order by at desc limit 300) t join public.profiles p on p.id = t.uid left join public.ik_state ps on ps.id = t.uid left join public.ik_state my on my.id = me), '[]'::jsonb),
    'hist', coalesce((select jsonb_agg(x.j order by x.d desc) from (
      select t.done_at as d, jsonb_build_object('id', t.id, 'n', case when t.uid = me then q.username else p.username end,
        'gave', case when t.uid = me then t.have else t.got end, 'got', case when t.uid = me then t.got else t.have end, 'at', t.done_at, 'mine', t.uid = me) as j
      from public.ik_trades t left join public.profiles p on p.id = t.uid left join public.profiles q on q.id = t.taker
      where t.status = 'done' and (t.uid = me or t.taker = me) order by t.done_at desc limit 50) x), '[]'::jsonb),
    'news', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'n', q.username, 'gave', t.have, 'got', t.got) order by t.done_at)
      from public.ik_trades t left join public.profiles q on q.id = t.taker where t.uid = me and t.status = 'done' and not t.seen), '[]'::jsonb),
    'expd', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'have', t.have, 'cost', t.cost, 'at', t.done_at) order by t.done_at desc)
      from public.ik_trades t where t.uid = me and t.status = 'expired' and t.done_at > now() - interval '3 days'), '[]'::jsonb));
end $$;

create or replace function public.ik_catch_win() returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); b public.ik_balls; d date := public.ik_today(); n int; x int := 0;
begin
  if not public.ik_trade_ok() then raise exception 'Trading isn''t open yet'; end if;
  b := public.ik_ball_row(me);
  if b.won = d and b.wn >= 2 then raise exception 'You already won twice today, come back tomorrow'; end if;
  n := case when b.sd = d then b.sn when b.sd = d - 1 then b.sn + 1 else 1 end;
  if b.sd is distinct from d and n % 7 = 0 then x := 1; end if;
  update public.ik_balls set balls = balls + 1 + x, wn = case when won = d then wn + 1 else 1 end, won = d, sd = d, sn = n where uid = me;
  return public.ik_market() || jsonb_build_object('bonus', x = 1);
end $$;

create or replace function public.ik_trade_post(have text, want text) returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); s public.ik_state; b public.ik_balls; t int; wt int; c int;
begin
  if not public.ik_trade_ok() then raise exception 'Trading isn''t open yet'; end if;
  want := nullif(want, '');
  select tier into t from public.ik_cards where id = have;
  if t is null then raise exception 'This card can''t be traded'; end if;
  s := public.ik_row(me);
  if not s.own ? have then raise exception 'You don''t have this card'; end if;
  if want is not null then
    select tier into wt from public.ik_cards where id = want;
    if wt is distinct from t then raise exception 'Both cards need the same rarity'; end if;
    if want = have then raise exception 'Pick a different card'; end if;
    if s.own ? want then raise exception 'You already have this card'; end if;
  end if;
  if exists (select 1 from public.ik_trades where uid = me and status = 'open' and ik_trades.have = ik_trade_post.have) then raise exception 'You already posted this card'; end if;
  if (select count(*) from public.ik_trades where uid = me and status = 'open') >= 3 then raise exception 'You can have 3 trades posted at a time'; end if;
  c := public.ik_tcost(t);
  b := public.ik_ball_row(me);
  if b.balls < c then raise exception 'Not enough tennis balls'; end if;
  update public.ik_balls set balls = balls - c where uid = me;
  insert into public.ik_trades (uid, have, want, tier, cost) values (me, have, want, t, c);
  return public.ik_market();
end $$;

create or replace function public.ik_trade_cancel(id bigint) returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r public.ik_trades;
begin
  if not public.ik_trade_ok() then raise exception 'Trading isn''t open yet'; end if;
  select * into r from public.ik_trades t where t.id = ik_trade_cancel.id and t.uid = me and t.status = 'open' for update;
  if r.id is null then raise exception 'This trade is already closed'; end if;
  perform public.ik_ball_row(me);
  update public.ik_trades set status = 'cancel' where ik_trades.id = r.id;
  update public.ik_balls set balls = balls + r.cost where uid = me;
  return public.ik_market();
end $$;

create or replace function public.ik_trade_drop(who uuid, card text) returns void language plpgsql security definer set search_path = public as $$
declare r record;
begin
  for r in select id, cost from public.ik_trades where uid = who and status = 'open' and (have = card or want = card) for update loop
    update public.ik_trades set status = 'cancel' where id = r.id;
    update public.ik_balls set balls = balls + r.cost where uid = who;
  end loop;
end $$;

create or replace function public.ik_trade_take(id bigint, give text) returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r public.ik_trades; a public.ik_state; s public.ik_state; b public.ik_balls; gt int;
begin
  if not public.ik_trade_ok() then raise exception 'Trading isn''t open yet'; end if;
  perform public.ik_trade_expire();
  select * into r from public.ik_trades t where t.id = ik_trade_take.id for update;
  if r.id is null or r.status <> 'open' then raise exception 'Someone already took this trade'; end if;
  if r.uid = me then raise exception 'This is your own trade'; end if;
  give := coalesce(r.want, give);
  select tier into gt from public.ik_cards where ik_cards.id = give;
  if gt is distinct from r.tier then raise exception 'Both cards need the same rarity'; end if;
  if me < r.uid then s := public.ik_row(me); a := public.ik_row(r.uid); else a := public.ik_row(r.uid); s := public.ik_row(me); end if;
  if not s.own ? give then raise exception 'You don''t have this card anymore'; end if;
  if s.own ? r.have then raise exception 'You already have this card'; end if;
  if not a.own ? r.have then raise exception 'This trade isn''t available anymore'; end if;
  if a.own ? give then raise exception 'They already have this card, pick another one'; end if;
  b := public.ik_ball_row(me);
  if b.balls < r.cost then raise exception 'Not enough tennis balls'; end if;
  update public.ik_balls set balls = balls - r.cost where uid = me;
  update public.ik_trades set status = 'done', taker = me, got = give, done_at = now() where ik_trades.id = r.id;
  a.own := (a.own - r.have) || jsonb_build_object(give, 1);
  s.own := (s.own - give) || jsonb_build_object(r.have, 1);
  perform public.ik_save(a);
  perform public.ik_save(s);
  update public.ik_state set fav = array_remove(fav, r.have) where ik_state.id = r.uid and r.have = any (fav);
  update public.ik_state set fav = array_remove(fav, give) where ik_state.id = me and give = any (fav);
  perform public.ik_trade_drop(me, give);
  perform public.ik_trade_drop(me, r.have);
  perform public.ik_trade_drop(r.uid, give);
  return jsonb_build_object('me', public.ik_out(s), 'market', public.ik_market(), 'got', r.have, 'gave', give);
end $$;

create or replace function public.ik_trade_seen() returns void language sql security definer set search_path = public as $$
  update public.ik_trades set seen = true where uid = auth.uid() and status = 'done' and not seen;
$$;

revoke execute on function public.ik_trade_ok(), public.ik_ball_row(uuid), public.ik_market(), public.ik_catch_win(), public.ik_trade_post(text, text), public.ik_trade_cancel(bigint), public.ik_trade_drop(uuid, text), public.ik_trade_take(bigint, text), public.ik_trade_seen() from public, anon;
revoke execute on function public.ik_trade_expire() from public, anon, authenticated;
revoke execute on function public.ik_ball_row(uuid), public.ik_trade_drop(uuid, text) from authenticated;
grant execute on function public.ik_trade_ok(), public.ik_market(), public.ik_catch_win(), public.ik_trade_post(text, text), public.ik_trade_cancel(bigint), public.ik_trade_take(bigint, text), public.ik_trade_seen() to authenticated;
create or replace function public.ik_trades_all() returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if not public.ik_trade_ok() then return '[]'::jsonb; end if;
  return coalesce((select jsonb_agg(x.j order by x.d desc) from (
    select t.done_at as d, jsonb_build_object('id', t.id,
      'a', case when p.hidden and t.uid <> me then null else p.username end,
      'b', case when q.hidden and t.taker <> me then null else q.username end,
      'ha', t.have, 'hb', t.got, 'at', t.done_at, 'mine', t.uid = me or t.taker = me) as j
    from public.ik_trades t left join public.profiles p on p.id = t.uid left join public.profiles q on q.id = t.taker
    where t.status = 'done' order by t.done_at desc limit 30) x), '[]'::jsonb);
end $$;
revoke all on function public.ik_trades_all() from public, anon;
grant execute on function public.ik_trades_all() to authenticated;
