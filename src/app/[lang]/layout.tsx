import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { dirFor, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import "../globals.css";
import "../site.css";

// Self-hosted, subset to the scripts we use (OFL, see src/fonts/OFL-LICENSE.txt).
const readex = localFont({
  src: "../../fonts/readex-latin.woff2",
  weight: "160 700",
  variable: "--font-latin",
  display: "swap",
  // No Arial fallback face: it has no unicode-range and would catch Arabic before Alexandria.
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+2000-206F, U+20AC, U+2122, U+2212" }],
});
const alexandria = localFont({
  src: "../../fonts/alexandria-arabic.woff2",
  weight: "100 900",
  variable: "--font-arabic",
  display: "swap",
  // No Arial fallback face: it has no unicode-range and would catch Arabic before Alexandria.
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200E, U+FB50-FDFF, U+FE70-FEFC" }],
});

/*
 * Hero A/B test: pick concept 1 or 2 once per browser, before first paint.
 * ?hero=1 or ?hero=2 forces a concept (for review).
 */
const HERO_AB = `try{var d=document.documentElement,q=new URLSearchParams(location.search).get("hero"),c=q==="1"||q==="2"?+q:+localStorage.getItem("fortryn-hero");if(c!==1&&c!==2)c=Math.random()<.5?1:2;localStorage.setItem("fortryn-hero",c);d.dataset.hero=c}catch(e){}`;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#ffffff" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL("https://fortryn.com"),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${lang}`,
      siteName: "Fortryn",
      locale: lang,
      type: "website",
    },
    icons: { icon: "/favicon.ico" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      dir={dirFor(lang)}
      className={`${readex.variable} ${alexandria.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: HERO_AB }} />
      </head>
      <body className="min-h-full">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
