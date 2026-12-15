import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getGuides, guideLocales, hasGuides } from "@/i18n/guides";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { GuideCta } from "@/components/guide-page";

export async function generateMetadata({ params }: PageProps<"/[lang]/guides">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang) || !hasGuides(lang)) return {};
  const { chrome } = await getGuides(lang);
  return {
    title: chrome.indexMetaTitle,
    description: chrome.indexMetaDescription,
    alternates: {
      canonical: `/${lang}/guides`,
      languages: Object.fromEntries(guideLocales.map((l) => [l, `/${l}/guides`])),
    },
  };
}

export default async function GuidesIndex({ params }: PageProps<"/[lang]/guides">) {
  const { lang } = await params;
  if (!isLocale(lang) || !hasGuides(lang)) notFound();
  const [t, { chrome, guides }] = await Promise.all([getDictionary(lang), getGuides(lang)]);
  return (
    <>
      <div className="lp">
        <SiteHeader lang={lang} nav={t.nav} path="/guides" available={guideLocales} />
      </div>
      <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <h1 className="text-4xl leading-[1.25] font-semibold tracking-tight sm:text-5xl">{chrome.indexTitle}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{chrome.indexLede}</p>
        <ul className="mt-10 space-y-4">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={`/${lang}/guides/${g.slug}`} className="block rounded-2xl border border-border bg-surface p-6 hover:border-accent">
                <h2 className="text-xl font-semibold tracking-tight">{g.title}</h2>
                <p className="mt-2 leading-relaxed text-muted">{g.metaDescription}</p>
              </Link>
            </li>
          ))}
        </ul>
        <GuideCta lang={lang} chrome={chrome} />
      </main>
      <div className="lp">
        <SiteFooter lang={lang} footer={t.footer} />
      </div>
    </>
  );
}
