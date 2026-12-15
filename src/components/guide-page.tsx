import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { CONTACT_EMAIL } from "@/i18n/legal";
import { guideLocales } from "@/i18n/guides";
import type { Guide, GuideChrome } from "@/i18n/guides/types";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const BASE = "https://fortryn.com";

/** Dates in the page language, always with Western digits. */
export function formatDate(iso: string, lang: Locale) {
  return new Intl.DateTimeFormat(`${lang}-u-nu-latn`, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}

/** Renders text, turning the contact address into a mailto link. */
function WithEmail({ text }: { text: string }) {
  const parts = text.split(CONTACT_EMAIL);
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && (
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-accent underline underline-offset-4" dir="ltr">
          {CONTACT_EMAIL}
        </a>
      )}
    </span>
  ));
}

/** The early-access box that closes every guide. */
export function GuideCta({ lang, chrome }: { lang: Locale; chrome: GuideChrome }) {
  return (
    <aside className="mt-14 rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight">{chrome.ctaTitle}</h2>
      <p className="mt-3 leading-relaxed text-muted">{chrome.ctaText}</p>
      <a className="btn btn-p mt-5 inline-flex" href={`/${lang}#join`}>
        {chrome.ctaButton}
      </a>
    </aside>
  );
}

export function GuidePage({
  lang,
  t,
  chrome,
  guide,
  related,
}: {
  lang: Locale;
  t: Dictionary;
  chrome: GuideChrome;
  guide: Guide;
  related: Guide[];
}) {
  const path = `/guides/${guide.slug}`;
  const url = `${BASE}/${lang}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.metaDescription,
        inLanguage: lang,
        datePublished: guide.updated,
        dateModified: guide.updated,
        mainEntityOfPage: url,
        author: { "@type": "Organization", name: "Fortryn", url: BASE },
        publisher: { "@type": "Organization", name: "Fortryn", url: BASE },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Fortryn", item: `${BASE}/${lang}` },
          { "@type": "ListItem", position: 2, name: chrome.indexTitle, item: `${BASE}/${lang}/guides` },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="lp">
        <SiteHeader lang={lang} nav={t.nav} path={path} available={guideLocales} />
      </div>

      <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <nav className="text-sm text-muted">
          <Link href={`/${lang}/guides`} className="hover:text-accent">
            {chrome.indexTitle}
          </Link>
        </nav>
        <h1 className="mt-3 text-4xl leading-[1.25] font-semibold tracking-tight sm:text-5xl">{guide.title}</h1>
        <p className="mt-3 text-sm text-muted">
          {chrome.updated}: <time dateTime={guide.updated}>{formatDate(guide.updated, lang)}</time>
        </p>
        <p className="mt-8 text-lg leading-relaxed">{guide.lede}</p>

        <nav aria-labelledby="toc" className="mt-10">
          <h2 id="toc" className="text-sm font-semibold text-muted">
            {chrome.contents}
          </h2>
          <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
            {guide.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-muted hover:text-accent">
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 space-y-12">
          {guide.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-muted">
                  <WithEmail text={p} />
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 ps-5 leading-relaxed text-muted marker:text-accent">
                  {section.bullets.map((b) => (
                    <li key={b}>
                      <WithEmail text={b} />
                    </li>
                  ))}
                </ul>
              )}
              {section.steps && (
                <ol className="mt-4 list-decimal space-y-2 ps-5 leading-relaxed text-muted marker:font-semibold marker:text-accent">
                  {section.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              )}
              {section.after?.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-muted">
                  <WithEmail text={p} />
                </p>
              ))}
            </section>
          ))}
        </div>

        <GuideCta lang={lang} chrome={chrome} />

        {related.length > 0 && (
          <nav aria-labelledby="related" className="mt-14">
            <h2 id="related" className="text-lg font-semibold">
              {chrome.related}
            </h2>
            <ul className="mt-4 space-y-3">
              {related.map((g) => (
                <li key={g.slug}>
                  <Link href={`/${lang}/guides/${g.slug}`} className="font-medium text-accent underline underline-offset-4">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </main>

      <div className="lp">
        <SiteFooter lang={lang} footer={t.footer} />
      </div>
    </>
  );
}
