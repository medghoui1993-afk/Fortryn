/** Shape shared by the privacy policy and the terms of use. */
export type LegalSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalDoc = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  updated: string;
  /** Optional notice shown under the date. */
  status?: string;
  summaryTitle: string;
  summary: string[];
  tocTitle: string;
  sections: LegalSection[];
};

export const CONTACT_EMAIL = "privacy@fortryn.com";
