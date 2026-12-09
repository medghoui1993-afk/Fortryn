import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { CONTACT_EMAIL } from "@/i18n/legal";
import { Logo } from "./landing/bits";

export function SiteFooter({ lang, footer }: { lang: Locale; footer: Dictionary["footer"] }) {
  return (
    <footer className="site-footer">
      <div className="in">
        <Link className="brand" href={`/${lang}`}>
          <Logo id="ft" />
          Fortryn
        </Link>
        <div className="links">
          <Link href={`/${lang}/privacy`}>{footer.privacy}</Link>
          <Link href={`/${lang}/terms`}>{footer.terms}</Link>
          <a href={`mailto:${CONTACT_EMAIL}`}>{footer.contact}</a>
        </div>
        <p>{footer.affiliation}</p>
        <p>{footer.rights}</p>
      </div>
    </footer>
  );
}
