import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LogoMark } from "./icons";

export function SiteFooter({ lang, footer }: { lang: Locale; footer: Dictionary["footer"] }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-12 text-center sm:px-8">
        <Link href={`/${lang}`} className="flex items-center gap-2 font-semibold">
          <LogoMark className="size-6" />
          Fortryn
        </Link>
        <p className="text-muted">{footer.tagline}</p>
        <p className="text-sm text-muted">{footer.principles}</p>
        <nav className="text-sm">
          <Link href={`/${lang}/privacy`} className="text-muted underline-offset-4 hover:text-foreground hover:underline">
            {footer.privacy}
          </Link>
        </nav>
        <p className="text-xs text-muted">{footer.rights}</p>
      </div>
    </footer>
  );
}
