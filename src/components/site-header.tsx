import Link from "next/link";
import { locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./landing/bits";

export function SiteHeader({
  lang,
  nav,
  path = "",
  available = locales,
}: {
  lang: Locale;
  nav: Dictionary["nav"];
  path?: string;
  available?: readonly Locale[];
}) {
  const home = `/${lang}`;
  const links = [
    ["how", nav.how],
    ["moments", nav.moments],
    ["pricing", nav.pricing],
    ["faq", nav.faq],
  ] as const;

  return (
    <header className="site-header">
      <div className="in">
        <Link className="brand" href={home}>
          <Logo id="hd" />
          Fortryn
        </Link>
        <nav className="site-nav">
          {links.map(([id, label]) => (
            <a key={id} href={`${home}#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="hright">
          <LanguageSwitcher current={lang} label={nav.language} path={path} available={available} />
          <a className="btn btn-p hcta" href={`${home}#join`}>
            <span className="hl">{nav.cta}</span>
            <span className="hs">{nav.ctaShort}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
