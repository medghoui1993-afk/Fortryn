"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { joinWaitlist, type WaitlistState } from "@/app/actions/waitlist";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";

const initialState: WaitlistState = { status: "idle" };

export function WaitlistForm({ lang, t }: { lang: Locale; t: Dictionary["waitlist"] }) {
  const [state, formAction, pending] = useActionState(joinWaitlist, initialState);
  const heroField = useRef<HTMLInputElement>(null);

  // Record which hero headline (A/B concept) this visitor saw.
  useEffect(() => {
    if (heroField.current) heroField.current.value = document.documentElement.dataset.hero ?? "";
  }, []);

  const message =
    state.status === "success" ? t.success : state.status === "invalid" ? t.invalid : state.status === "error" ? t.error : "";
  const isErr = state.status === "invalid" || state.status === "error";

  return (
    <form action={formAction} className="wl-form" noValidate>
      <input type="hidden" name="locale" value={lang} />
      <input type="hidden" name="hero" ref={heroField} />
      {/* Honeypot for bots; hidden from people and assistive tech. */}
      <div aria-hidden="true" className="hp">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label htmlFor="waitlist-email">{t.label}</label>
      <input
        id="waitlist-email"
        type="email"
        name="email"
        required
        maxLength={254}
        defaultValue={state.status === "success" ? "" : state.email}
        key={`${state.status}:${state.email ?? ""}`}
        autoComplete="email"
        placeholder={t.placeholder}
        aria-invalid={state.status === "invalid" || undefined}
        aria-describedby="waitlist-message waitlist-note"
      />
      <button className="btn btn-p" type="submit" disabled={pending}>
        {pending ? t.sending : t.button}
      </button>
      <p id="waitlist-message" className={`msg${isErr ? " err" : ""}`} role="status">
        {message}
      </p>
      <p id="waitlist-note" className="note">
        {t.note} <Link href={`/${lang}/privacy`}>{t.noteLink}</Link>
      </p>
    </form>
  );
}
