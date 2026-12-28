do $$
declare d text; n text;
begin
  select pg_get_functiondef('public.notify_new'::regproc) into d;
  if position('Account issue' in d) > 0 then raise notice 'Already done'; return; end if;
  n := regexp_replace(d, E'(\\n\\s*)else(\\s+)subj := ''💌 New feedback',
    E'\\1elsif new.era = ''Account issue'' then'
    || E'\\2subj := ''🔑 Account issue on IKEUpedia'';'
    || E'\\2head := ''Hi Mae! 🔑'';'
    || E'\\2intro := ''Someone needs help with their account. Check it out!'';'
    || E'\\2box := ''<div><b>Username:</b> '' || notify_esc(coalesce(new.source, ''?'')) || ''</div>'' || coalesce(''<div style="margin-top:10px">'' || notify_esc(new.body) || ''</div>'', '''') || coalesce(''<div style="margin-top:10px"><b>Twitter:</b> '' || notify_esc(new.who) || ''</div>'', '''');'
    || E'\\2plain := ''Hi Mae! Someone needs help with their account.'' || E''\\\\n\\\\nUsername: '' || coalesce(new.source, ''?'') || coalesce(E''\\\\n\\\\n'' || new.body, '''') || coalesce(E''\\\\nTwitter: '' || new.who, '''');'
    || E'\\1else\\2subj := ''💌 New feedback');
  if n = d then raise exception 'Could not find the feedback part of the email'; end if;
  execute n;
  raise notice 'Done';
end $$;
