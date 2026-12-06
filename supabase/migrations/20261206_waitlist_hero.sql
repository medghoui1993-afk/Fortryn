-- Record which hero headline (A/B concept 1 or 2) a waitlist signup saw.
-- Backwards compatible: p_hero has a default, so the current site keeps working.
-- After applying, set WAITLIST_TRACK_HERO=1 in Vercel so the site sends p_hero.

alter table public.waitlist add column if not exists hero smallint
  check (hero in (1, 2));

drop function if exists public.join_waitlist(text, text);

create or replace function public.join_waitlist(p_email text, p_locale text default 'en', p_hero smallint default null)
 returns void
 language plpgsql
 security definer
 set search_path to ''
as $function$
begin
  if p_email is null
     or length(trim(p_email)) > 254
     or trim(p_email) !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'invalid_email' using errcode = '22023';
  end if;

  insert into public.waitlist (email, locale, hero)
  values (
    lower(trim(p_email)),
    case when p_locale in ('en', 'ar', 'fr', 'es') then p_locale else 'en' end,
    case when p_hero in (1, 2) then p_hero else null end
  )
  on conflict (email) do nothing;
end;
$function$;

-- Same access as before (see waitlist_revoke_authenticated): only anonymous site visitors may call it.
-- Supabase grants new functions to anon/authenticated by default, so revoke explicitly.
revoke all on function public.join_waitlist(text, text, smallint) from public, anon, authenticated;
grant execute on function public.join_waitlist(text, text, smallint) to anon, service_role;
