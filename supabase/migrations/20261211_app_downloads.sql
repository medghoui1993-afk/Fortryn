-- Count APK downloads from fortryn.com/download/fortryn.apk.
-- One row per day and version with a counter. No IP, no user agent, nothing about the person.

create table if not exists public.app_downloads (
  day date not null default current_date,
  version text not null,
  downloads integer not null default 0,
  primary key (day, version)
);

alter table public.app_downloads enable row level security;
-- No policies: the table is not readable or writable through the API, only through the function below.

create or replace function public.count_download(p_version text)
 returns void
 language plpgsql
 security definer
 set search_path to ''
as $function$
begin
  if p_version is null or p_version !~ '^[0-9]+\.[0-9]+\.[0-9]+$' then
    raise exception 'invalid_version' using errcode = '22023';
  end if;

  insert into public.app_downloads (day, version, downloads)
  values (current_date, p_version, 1)
  on conflict (day, version) do update set downloads = public.app_downloads.downloads + 1;
end;
$function$;

revoke all on function public.count_download(text) from public, anon, authenticated;
grant execute on function public.count_download(text) to anon, service_role;

-- Read the numbers in the Supabase SQL editor:
--   select version, sum(downloads) from public.app_downloads group by version;
--   select * from public.app_downloads order by day desc;
