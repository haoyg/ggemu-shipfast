import { describe, expect, it } from 'vitest'

import { removalCopies } from './$locale.copyright-removal'
import { privacyCopies } from './$locale.privacy-policy'
import { termsCopies } from './$locale.terms-of-service'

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
})
