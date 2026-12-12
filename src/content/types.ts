// Shapes of the static marketing content (feature pages and resource guides).

export interface ContentSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ContentFaq {
  q: string;
  a: string;
}

export interface FeaturePage {
  slug: string;
  /** Short name for menus and cards. */
  label: string;
  /** Page title; the site template adds " – AuditInsight". Keep under about 45 characters. */
  metaTitle: string;
  /** Search result snippet; keep under about 155 characters. */
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: ContentSection[];
  faqs: ContentFaq[];
  /** Slugs of related resource guides. */
  relatedResources: string[];
}

export interface ResourceGuide {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  readingMinutes: number;
  /** ISO date the guide was published. */
  published: string;
  sections: ContentSection[];
  /** Slugs of related feature pages. */
  relatedFeatures: string[];
}
