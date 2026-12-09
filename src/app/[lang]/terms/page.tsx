import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary, getTerms } from "@/i18n/get-dictionary";
import { LegalPage } from "@/components/legal-page";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const terms = await getTerms(lang);
  return {
    title: terms.metaTitle,
    description: terms.metaDescription,
    alternates: {
      canonical: `/${lang}/terms`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/terms`])),
    },
  };
}

export default async function TermsPage({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [t, terms] = await Promise.all([getDictionary(lang), getTerms(lang)]);
  return <LegalPage lang={lang} t={t} doc={terms} path="/terms" />;
}
