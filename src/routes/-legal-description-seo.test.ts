import { describe, expect, it } from 'vitest'

import {
  privacyCopies,
  removalCopies,
  termsCopies,
} from '#/lib/legal/copies'

const legalDescriptions = [
  ...Object.entries(privacyCopies).map(([locale, copy]) => [`privacy-${locale}`, copy.description] as const),
  ...Object.entries(termsCopies).map(([locale, copy]) => [`terms-${locale}`, copy.description] as const),
  ...Object.entries(removalCopies).map(([locale, copy]) => [`removal-${locale}`, copy.description] as const),
]

describe('legal page SEO descriptions', () => {
  it.each(legalDescriptions)('keeps %s within snippet length', (_label, description) => {
    expect(description.length).toBeGreaterThanOrEqual(145)
    expect(description.length).toBeLessThanOrEqual(180)
  })

  it('carries its own copy in every language', () => {
    for (const locale of ['de', 'fr', 'it'] as const) {
      expect(privacyCopies[locale].description, locale).not.toBe(privacyCopies.en.description)
      expect(termsCopies[locale].description, locale).not.toBe(termsCopies.en.description)
      expect(removalCopies[locale].description, locale).not.toBe(removalCopies.en.description)
      expect(privacyCopies[locale].sections.length, locale).toBeGreaterThanOrEqual(8)
      expect(termsCopies[locale].sections.length, locale).toBeGreaterThanOrEqual(6)
      expect(removalCopies[locale].requirements.length, locale).toBeGreaterThanOrEqual(5)
    }
  })
})
