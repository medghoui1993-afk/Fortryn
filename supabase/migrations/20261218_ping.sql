-- Keep-alive target for /api/keepalive (Vercel Cron, once a day).
-- Returns 1 and touches no table, so the public key can call it without seeing any data.
create or replace function public.ping()
returns integer
language sql
stable
set search_path = ''
as $$ select 1 $$;

revoke execute on function public.ping() from public, anon, authenticated;
grant execute on function public.ping() to anon, service_role;
