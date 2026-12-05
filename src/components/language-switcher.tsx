import Link from "next/link";
import { localeNames, locales, type Locale } from "@/i18n/config";
import { ChevronIcon, GlobeIcon } from "./icons";

export function LanguageSwitcher({ current, label, path = "" }: { current: Locale; label: string; path?: string }) {
  return (
    <details className="group relative">
      <summary
        aria-label={label}
        className="flex cursor-pointer items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:text-foreground"
      >
        <GlobeIcon className="size-4" />
        <span>{localeNames[current]}</span>
        <ChevronIcon className="size-3.5 transition-transform group-open:rotate-180" />
      </summary>
      <ul className="absolute end-0 z-20 mt-2 w-40 overflow-hidden rounded-xl border border-border bg-surface py-1 shadow-lg">
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={`/${locale}${path}`}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === current ? "true" : undefined}
              className="block px-4 py-2 text-sm text-foreground hover:bg-surface-muted aria-[current]:font-semibold aria-[current]:text-accent"
            >
              {localeNames[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
