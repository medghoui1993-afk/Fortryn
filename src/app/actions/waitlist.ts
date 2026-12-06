"use server";

import { isLocale } from "@/i18n/config";

export type WaitlistState = { status: "idle" | "success" | "invalid" | "error"; email?: string };

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function joinWaitlist(_prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  // Honeypot: real users never see or fill this field.
  if (formData.get("company")) return { status: "success" };

  const email = String(formData.get("email") ?? "").trim();
  const rawLocale = String(formData.get("locale") ?? "en");
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  // Which hero headline the visitor saw (A/B test). Sent only once the
  // migration in supabase/migrations/20261206_waitlist_hero.sql is applied
  // and WAITLIST_TRACK_HERO=1 is set.
  const rawHero = String(formData.get("hero") ?? "");
  const hero = rawHero === "1" || rawHero === "2" ? Number(rawHero) : null;
  const payload: Record<string, unknown> = { p_email: email, p_locale: locale };
  if (process.env.WAITLIST_TRACK_HERO === "1") payload.p_hero = hero;

  if (!email || email.length > 254 || !EMAIL_RE.test(email)) return { status: "invalid", email };

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    console.error("[waitlist] SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY is not set");
    return { status: "error", email };
  }

  try {
    const res = await fetch(`${url}/rest/v1/rpc/join_waitlist`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    if (res.status === 400) return { status: "invalid", email };
    if (!res.ok) {
      console.error("[waitlist] Supabase responded", res.status, await res.text());
      return { status: "error", email };
    }
    return { status: "success" };
  } catch (err) {
    console.error("[waitlist] request failed", err);
    return { status: "error", email };
  }
}
