import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getGuides, guideLocales, guideSlugs, hasGuides } from "@/i18n/guides";
import { GuidePage } from "@/components/guide-page";

export function generateStaticParams() {
  return guideLocales.flatMap((lang) => guideSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/guides/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !hasGuides(lang)) return {};
  const guide = (await getGuides(lang)).guides.find((g) => g.slug === slug);
  if (!guide) return {};
  const path = `/guides/${slug}`;
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: Object.fromEntries(guideLocales.map((l) => [l, `/${l}${path}`])),
    },
    openGraph: { title: guide.metaTitle, description: guide.metaDescription, url: `/${lang}${path}`, type: "article", siteName: "Fortryn", locale: lang },
  };
}

export default async function GuideRoute({ params }: PageProps<"/[lang]/guides/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !hasGuides(lang)) notFound();
  const [t, bundle] = await Promise.all([getDictionary(lang), getGuides(lang)]);
  const guide = bundle.guides.find((g) => g.slug === slug);
  if (!guide) notFound();
  const related = guide.related.map((s) => bundle.guides.find((g) => g.slug === s)).filter((g) => g !== undefined);
  return <GuidePage lang={lang} t={t} chrome={bundle.chrome} guide={guide} related={related} />;
}
