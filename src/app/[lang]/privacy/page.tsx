import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary, getPrivacyPolicy } from "@/i18n/get-dictionary";
import { LegalPage } from "@/components/legal-page";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const policy = await getPrivacyPolicy(lang);
  return {
    title: policy.metaTitle,
    description: policy.metaDescription,
    alternates: {
      canonical: `/${lang}/privacy`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/privacy`])),
    },
  };
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [t, policy] = await Promise.all([getDictionary(lang), getPrivacyPolicy(lang)]);
  return <LegalPage lang={lang} t={t} doc={policy} path="/privacy" />;
}
