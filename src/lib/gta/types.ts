export type GtaHubGame = {
  slug: string
  platform: string
  platformLabel: string
  year: string
  developer: string
  cover: string
}

export type GtaHubCopy = {
  title: string
  description: string
  keywords: string
  breadcrumb: string
  eyebrow: string
  heading: string
  lead: string
  featuredTitle: string
  featuredBody: string
  featuredCta: string
  listTitle: string
  listIntro: string
  tableTitle: string
  tableCaption: string
  tableHeaders: { game: string; platform: string; year: string; developer: string; play: string }
  tipsTitle: string
  tips: Array<{ title: string; body: string }>
  faqTitle: string
  faqs: Array<{ question: string; answer: string }>
  ctaTitle: string
  ctaBody: string
  guideLabel: string
  guideBody: string
  footerNote: string
  gameNames: Record<string, string>
  gameNotes: Record<string, string>
}
