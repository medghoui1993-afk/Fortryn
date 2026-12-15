/** One section of a guide. Steps render as a numbered list, bullets as a plain list. */
export type GuideSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  /** Paragraphs shown after the list. */
  after?: string[];
};

export type Guide = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  lede: string;
  /** ISO date of the last real edit. */
  updated: string;
  sections: GuideSection[];
  /** Slugs of guides to suggest at the end. */
  related: string[];
};

export type GuideChrome = {
  indexMetaTitle: string;
  indexMetaDescription: string;
  indexTitle: string;
  indexLede: string;
  updated: string;
  contents: string;
  related: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  safetyLink: string;
};

export type GuideBundle = { chrome: GuideChrome; guides: Guide[] };
