export type Guide = {
  title: string
  seoTitle?: string
  description: string
  facts: Array<string>
  faqs: Array<{ question: string; answer: string }>
  sources?: Array<{ label: string; href: string }>
  heroImage?: { alt: string; src: string }
  notice?: string
  externalLink?: { href: string; label: string }
  comparison?: Array<{ item: string; officialDescription: string; practicalNote: string }>
  publishedAt: string
  updatedAt: string
  sections: Array<{ heading: string; paragraphs: Array<string> }>
  links: Array<{ label: string; href: string }>
}

/**
 * The chrome around the guide pages. Every language carries its own copy so
 * the page reads in one language instead of mixing translated text with an
 * English frame.
 */
export type GuidesUiCopy = {
  indexTitle: string
  indexDescription: string
  indexIntro: string
  readGuide: string
  breadcrumbHome: string
  breadcrumbGuides: string
  byline: string
  catalogTitle: string
  catalogNote: string
  columnCollection: string
  columnOfficial: string
  columnPractical: string
  faqTitle: string
  relatedTitle: string
  sourcesTitle: string
  disclaimer: string
}
