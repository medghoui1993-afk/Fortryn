import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";
import type { PrivacyPolicy } from "./privacy/en";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  ar: () => import("./dictionaries/ar").then((m) => m.default),
  fr: () => import("./dictionaries/fr").then((m) => m.default),
  es: () => import("./dictionaries/es").then((m) => m.default),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();

const privacyPolicies: Record<Locale, () => Promise<PrivacyPolicy>> = {
  en: () => import("./privacy/en").then((m) => m.default),
  ar: () => import("./privacy/ar").then((m) => m.default),
  fr: () => import("./privacy/fr").then((m) => m.default),
  es: () => import("./privacy/es").then((m) => m.default),
};

export const getPrivacyPolicy = (locale: Locale) => privacyPolicies[locale]();
