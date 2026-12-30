import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

import { CURATED_COVER_BY_SLUG, getCuratedCover } from './cover-artwork'

describe('curated cover art', () => {
  it('covers the games that carry most of the traffic', () => {
    expect(Object.keys(CURATED_COVER_BY_SLUG).length).toBe(47)
  })

  it('serves the cover of a curated game from the site', () => {
    expect(getCuratedCover('paperboy-n64-1999')).toBe(
      'https://pokopie.com/box-art/paperboy-n64-1999.webp',
    )
  })

  it('ships a picture for every curated game', () => {
    for (const slug of Object.keys(CURATED_COVER_BY_SLUG)) {
      const cover = resolve('public/box-art', `${slug}.webp`)

      expect(existsSync(cover)).toBe(true)
    }
  })

  it('records the scan that every cover comes from', () => {
    for (const cover of Object.values(CURATED_COVER_BY_SLUG)) {
      expect(cover.folder.length).toBeGreaterThan(0)
      expect(cover.file.endsWith('.png')).toBe(true)
    }
  })

  it('does not replace the covers of other games', () => {
    expect(getCuratedCover('unknown-game')).toBeUndefined()
    expect(getCuratedCover(undefined)).toBeUndefined()
  })
})
