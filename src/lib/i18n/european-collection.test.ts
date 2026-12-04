import { describe, expect, it } from 'vitest'

import { getEuropeanCollectionCopy } from './european-collection'

const platforms = [
  'Arcade',
  'Game Boy Advance',
  'Nintendo 64',
  'Famicom',
  'PS1',
  'Sega Genesis',
  'Super Famicom',
]

describe('European collection SEO descriptions', () => {
  it.each(['fr', 'de', 'it'] as const)(
    'keeps every %s platform description within snippet length',
    (locale) => {
      for (const platform of platforms) {
        const description = getEuropeanCollectionCopy(locale, platform).description

        expect(description.length, platform).toBeGreaterThanOrEqual(145)
        expect(description.length, platform).toBeLessThanOrEqual(175)
      }
    },
  )
})
