-- Run this in the Supabase SQL editor after the migration and the seed. It stops with an error if anything is unsafe.
do $$
declare t record; bad int;
begin
  -- 1. Every table in public and private has row level security on.
  for t in select n.nspname, c.relname from pg_class c join pg_namespace n on n.oid = c.relnamespace
           where c.relkind = 'r' and n.nspname in ('public', 'private') loop
    if not (select relrowsecurity from pg_class where oid = format('%I.%I', t.nspname, t.relname)::regclass) then
      raise exception 'RLS is off on %.%', t.nspname, t.relname;
    end if;
  end loop;

  -- 2. anon cannot touch any table directly.
  for t in select n.nspname, c.relname from pg_class c join pg_namespace n on n.oid = c.relnamespace
           where c.relkind = 'r' and n.nspname in ('public', 'private') loop
    if has_table_privilege('anon', format('%I.%I', t.nspname, t.relname), 'select,insert,update,delete') then
      raise exception 'anon can reach table %.%', t.nspname, t.relname;
    end if;
  end loop;

  -- 3. Nobody on the Data API can read the private schema or the answer keys.
  if has_schema_privilege('anon', 'private', 'usage') or has_schema_privilege('authenticated', 'private', 'usage') then
    raise exception 'private schema is reachable';
  end if;
  if has_table_privilege('authenticated', 'private.drill_answer_keys', 'select') then
    raise exception 'authenticated can read answer keys';
  end if;

  -- 4. The public view works for anon.
  if not has_table_privilege('anon', 'public.published_drills', 'select') then
    raise exception 'anon cannot read published_drills';
  end if;

  -- 5. No answer or praise text in any public payload.
  select count(*) into bad from public.drill_sets
   where public_payload::text ~ '"(correctId|key|sequence|praise|clipText)"';
  if bad > 0 then raise exception '% drill(s) leak answer fields in public_payload', bad; end if;

  -- 6. Every published drill has an answer key.
  select count(*) into bad from public.drill_sets d
   where d.publish_status = 'published' and not exists (select 1 from private.drill_answer_keys k where k.drill_set_id = d.id);
  if bad > 0 then raise exception '% published drill(s) have no answer key', bad; end if;

  -- 7. No SECURITY DEFINER function is exposed in public.
  select count(*) into bad from pg_proc p join pg_namespace n on n.oid = p.pronamespace
   where n.nspname = 'public' and p.prosecdef and p.proname <> 'rls_auto_enable';
  if bad > 0 then raise exception '% security definer function(s) in public', bad; end if;

  raise notice 'All DuctWise security checks passed';
end $$;
