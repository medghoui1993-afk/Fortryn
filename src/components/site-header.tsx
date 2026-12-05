import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LanguageSwitcher } from "./language-switcher";
import { LogoMark } from "./icons";

export function SiteHeader({ lang, nav, path = "" }: { lang: Locale; nav: Dictionary["nav"]; path?: string }) {
  const links = [
    ["features", nav.features],
    ["how-it-works", nav.honesty],
    ["security", nav.security],
    ["plans", nav.plans],
    ["faq", nav.faq],
  ] as const;

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href={`/${lang}`} className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <LogoMark className="size-7" />
          Fortryn
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
          {links.map(([id, label]) => (
            <a key={id} href={`/${lang}#${id}`} className="transition-colors hover:text-foreground">
              {label}
            </a>
          ))}
        </nav>
        <LanguageSwitcher current={lang} label={nav.language} path={path} />
      </div>
    </header>
  );
}
