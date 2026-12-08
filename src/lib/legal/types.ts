export type LegalCopy = {
  eyebrow: string
  title: string
  description: string
  intro: string
  sections: Array<{
    title: string
    body: string
    links?: Array<{ href: string; label: string }>
  }>
}

export type RemovalCopy = {
  eyebrow: string
  title: string
  description: string
  intro: string
  requirementsTitle: string
  requirements: string[]
  processTitle: string
  process: string
  contactLabel: string
}

export type AboutCopy = {
  eyebrow: string
  title: string
  description: string
  keywords: string
  intro: string
  platformTitle: string
  /** A `{platforms}` placeholder that is filled in with the supported platform names. */
  platformBody: string
  sections: Array<{ title: string; body: string }>
}

export type AboutPageCopy = AboutCopy & {
  provider: { body: string; title: string }
}

/** The legal copy of one locale: the three pages the site publishes. */
export type LegalLocaleCopy = {
  privacy: LegalCopy
  removal: RemovalCopy
  terms: LegalCopy
}
