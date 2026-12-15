import Link from "next/link";
import { localeNames, locales, type Locale } from "@/i18n/config";

export function LanguageSwitcher({
  current,
  label,
  path = "",
  available = locales,
}: {
  current: Locale;
  label: string;
  path?: string;
  /** Languages that have this page; the others link to their home page. */
  available?: readonly Locale[];
}) {
  return (
    <details className="lsw">
      <summary aria-label={label}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
        </svg>
        <span>{localeNames[current]}</span>
        <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <ul>
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={available.includes(locale) ? `/${locale}${path}` : `/${locale}`}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === current ? "true" : undefined}
            >
              {localeNames[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
