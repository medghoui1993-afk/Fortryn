import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";
import type { LegalDoc } from "./legal";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  ar: () => import("./dictionaries/ar").then((m) => m.default),
  fr: () => import("./dictionaries/fr").then((m) => m.default),
  es: () => import("./dictionaries/es").then((m) => m.default),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();

// French and Spanish show the English text until the new wording is approved and translated.
const privacyPolicies: Record<Locale, () => Promise<LegalDoc>> = {
  en: () => import("./privacy/en").then((m) => m.default),
  ar: () => import("./privacy/ar").then((m) => m.default),
  fr: () => import("./privacy/en").then((m) => m.default),
  es: () => import("./privacy/en").then((m) => m.default),
};

export const getPrivacyPolicy = (locale: Locale) => privacyPolicies[locale]();

const termsOfUse: Record<Locale, () => Promise<LegalDoc>> = {
  en: () => import("./terms/en").then((m) => m.default),
  ar: () => import("./terms/ar").then((m) => m.default),
  fr: () => import("./terms/en").then((m) => m.default),
  es: () => import("./terms/en").then((m) => m.default),
};

export const getTerms = (locale: Locale) => termsOfUse[locale]();
