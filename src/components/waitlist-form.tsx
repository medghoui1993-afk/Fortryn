"use client";

import { useActionState } from "react";
import { joinWaitlist, type WaitlistState } from "@/app/actions/waitlist";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { CheckIcon } from "./icons";

const initialState: WaitlistState = { status: "idle" };

export function WaitlistForm({ lang, t }: { lang: Locale; t: Dictionary["waitlist"] }) {
  const [state, formAction, pending] = useActionState(joinWaitlist, initialState);

  if (state.status === "success") {
    return (
      <p
        role="status"
        className="mx-auto flex max-w-md items-center justify-center gap-3 rounded-2xl bg-accent-soft px-5 py-4 font-medium text-accent-strong"
      >
        <CheckIcon className="size-5 shrink-0" />
        {t.success}
      </p>
    );
  }

  const message = state.status === "invalid" ? t.invalid : state.status === "error" ? t.error : null;

  return (
    <form action={formAction} className="mx-auto max-w-md" noValidate>
      <input type="hidden" name="locale" value={lang} />
      {/* Honeypot for bots; hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -start-[9999px] h-0 overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="waitlist-email" className="sr-only">
          {t.label}
        </label>
        <input
          id="waitlist-email"
          type="email"
          name="email"
          required
          maxLength={254}
          defaultValue={state.email}
          key={state.email ?? ""}
          autoComplete="email"
          dir="ltr"
          placeholder={t.placeholder}
          aria-invalid={state.status === "invalid" || undefined}
          aria-describedby={message ? "waitlist-message" : "waitlist-note"}
          className="min-w-0 flex-1 rounded-full border border-border bg-surface px-5 py-3 text-start text-foreground placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-accent px-6 py-3 font-medium text-white transition-colors hover:bg-accent-strong disabled:opacity-60 dark:text-background"
        >
          {pending ? t.sending : t.button}
        </button>
      </div>

      {message && (
        <p id="waitlist-message" role="alert" className="mt-3 text-sm text-warn">
          {message}
        </p>
      )}
      <p id="waitlist-note" className="mt-3 text-xs leading-relaxed text-muted">
        {t.note}
      </p>
    </form>
  );
}
