import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { guideLocales, guideSlugs } from "@/i18n/guides";

const BASE = "https://fortryn.com";
const PAGES = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
] as const;

const GUIDE_PAGES = ["/guides", ...guideSlugs.map((s) => `/guides/${s}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  const guides: MetadataRoute.Sitemap = GUIDE_PAGES.flatMap((path) =>
    guideLocales.map((lang) => ({
      url: `${BASE}/${lang}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "/guides" ? 0.6 : 0.8,
      alternates: {
        languages: Object.fromEntries(guideLocales.map((l) => [l, `${BASE}/${l}${path}`])),
      },
    })),
  );
  return [...pagesSitemap(), ...guides];
}

function pagesSitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, priority, changeFrequency }) =>
    locales.map((lang) => ({
      url: `${BASE}/${lang}${path}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${BASE}/${l}${path}`])),
      },
    })),
  );
}
