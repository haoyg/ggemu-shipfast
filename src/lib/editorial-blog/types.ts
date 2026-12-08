export type EditorialPostCopy = {
  title: string
  excerpt: string
  content: string
}

export type EditorialPostMeta = {
  slug: string
  created_at: string
  updated_at: string
  cover_image_url?: string
  _id?: string
}

// The blog index shows the title and the summary of a post, never its text.
export type EditorialPostSummary = EditorialPostMeta & {
  title: string
  excerpt: string
}

export type EditorialUiCopy = {
  promoEyebrow: string
  promoTitle: string
  promoDescription: string
  promoCta: string
}
