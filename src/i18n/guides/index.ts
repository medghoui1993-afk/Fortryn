import type { Locale } from "../config";
import type { GuideBundle } from "./types";

/** Guides exist in English and Arabic first. Other languages fall back to their home page. */
export const guideLocales = ["en", "ar"] as const satisfies readonly Locale[];
export type GuideLocale = (typeof guideLocales)[number];

export function hasGuides(lang: Locale): lang is GuideLocale {
  return (guideLocales as readonly string[]).includes(lang);
}

const bundles: Record<GuideLocale, () => Promise<GuideBundle>> = {
  en: () => import("./en").then((m) => m.default),
  ar: () => import("./ar").then((m) => m.default),
};

export const getGuides = (lang: GuideLocale) => bundles[lang]();

/** Slugs shared by every guide language, in display order. */
export const guideSlugs = [
  "block-internet-for-one-app-android",
  "turn-off-apps-at-night-android",
  "is-fortryn-safe",
] as const;
