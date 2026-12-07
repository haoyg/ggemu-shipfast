import { describe, expect, it } from 'vitest'

import {
  getGameMetaDescription,
  getGameSearchSeo,
} from './game-seo-targets'

const game = { url_slug: 'vice-city-html5-2002', name: 'GTA: Vice City' }

describe('GTA: Vice City page copy', () => {
  it('targets the English search terms of the title', () => {
    const seo = getGameSearchSeo(game, 'en')

    expect(seo?.title).toContain('GTA: Vice City')
    expect(seo?.description).toContain('GTA: Vice City')
    expect(seo?.keywords).toContain('GTA Vice City')
    expect(seo?.description.length).toBeLessThanOrEqual(180)
  })

  it('uses the Chinese name of the title on the Chinese pages', () => {
    const seo = getGameSearchSeo(game, 'zh-CN')

    expect(seo?.title).toContain('罪恶都市')
    expect(seo?.keywords).toContain('GTA 罪恶都市')
    expect(seo?.description).toContain('罪恶都市')
  })

  it('keeps a reviewed description in every other locale', () => {
    for (const locale of ['ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const) {
      const description = getGameMetaDescription(game, locale)

      expect(description, locale).toBeTruthy()
      expect(description?.length, locale).toBeGreaterThan(60)
    }
  })
})

describe('localized game page copy', () => {
  it('uses the reviewed line of the locale as the meta description', () => {
    const game = { url_slug: 'rhythm-heaven-nds-2008' }

    expect(getGameMetaDescription(game, 'ja')).toContain('ブラウザ')
    expect(getGameMetaDescription(game, 'de')).toContain('Browser')
    expect(getGameMetaDescription(game, 'en')).not.toContain('Browser')
  })
})
