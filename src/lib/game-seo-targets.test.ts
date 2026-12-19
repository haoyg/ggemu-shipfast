import { describe, expect, it } from 'vitest'

import {
  getGameMetaDescription,
  getGameMetaTitle,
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

  it('covers the short English names of the title', () => {
    const seo = getGameSearchSeo(game, 'en')

    expect(seo?.title).toContain('Grand Theft Auto Vice City')
    expect(seo?.keywords).toContain('GTA VC')
  })

  it('keeps the English description inside the length a search result shows', () => {
    const seo = getGameSearchSeo(game, 'en')

    expect(seo?.description.length).toBeLessThanOrEqual(155)
    expect(seo?.description.endsWith('...')).toBe(false)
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

describe('GTA family page copy', () => {
  it.each([
    ['grand-theft-auto-ps1-1997', 'Grand Theft Auto'],
    ['grand-theft-auto-2-ps1-1999', 'Grand Theft Auto 2'],
    ['grand-theft-auto-london-1969-ps1-1999', 'Grand Theft Auto: London 1969'],
    ['grand-theft-auto-chinatown-wars-nds-2009', 'Grand Theft Auto: Chinatown Wars'],
  ])('keeps the English description of %s inside the length a search result shows', (url_slug, name) => {
    const seo = getGameSearchSeo({ url_slug, name }, 'en')

    expect(seo?.description.length, url_slug).toBeLessThanOrEqual(155)
    expect(seo?.description.endsWith('...'), url_slug).toBe(false)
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

describe('BFCM 2026 Skate page copy', () => {
  const game = { url_slug: 'bfcm-2026-skate-html5-2026', name: 'BFCM 2026 Skate' }

  it('targets the search terms of the title', () => {
    const seo = getGameSearchSeo(game, 'en')

    expect(seo?.heading).toBe('Play BFCM 2026 Skate Online')
    expect(seo?.title).toContain('Black Friday')
    expect(seo?.title).toContain('Free')
    expect(seo?.keywords).toContain('BFCM 2026 Skate')
  })

  it('keeps the English description inside the length a search result shows', () => {
    const seo = getGameSearchSeo(game, 'en')

    expect(seo?.description).toContain('no download')
    expect(seo?.description).toContain('Black Friday')
    expect(seo?.description).toContain('Shopify')
    expect(seo?.description.length).toBeLessThanOrEqual(155)
    expect(seo?.description.endsWith('...')).toBe(false)
  })
})

describe('Age of Empires II page copy', () => {
  const game = { url_slug: 'age-of-empires-ii-dos-1999', name: 'Age of Empires II' }

  it('targets the search terms of the title', () => {
    const seo = getGameSearchSeo(game, 'en')

    expect(seo?.heading).toBe('Play Age of Empires II Online')
    expect(seo?.title).toContain('Real-Time Strategy')
    expect(seo?.keywords).toContain('AoE2 online')
    expect(seo?.keywords).toContain('Age of Empires 2')
  })

  it('keeps the English description inside the length a search result shows', () => {
    const seo = getGameSearchSeo(game, 'en')

    expect(seo?.description).toContain('no download')
    expect(seo?.description).toContain('Dark Age')
    expect(seo?.description.length).toBeLessThanOrEqual(155)
    expect(seo?.description.endsWith('...')).toBe(false)
  })

  it('uses the Chinese name and copy on the Chinese pages', () => {
    const simplified = getGameSearchSeo(game, 'zh-CN')
    const traditional = getGameSearchSeo(game, 'zh-TW')

    expect(simplified?.title).toContain('帝国时代2')
    expect(simplified?.title).toContain('Age of Empires II')
    expect(simplified?.keywords).toContain('帝国时代2')
    expect(simplified?.description).toContain('即时战略')
    expect(simplified?.description.length).toBeLessThanOrEqual(155)
    expect(traditional?.title).toContain('帝國時代2')
    expect(traditional?.description).toContain('即時戰略')
    expect(traditional?.description.length).toBeLessThanOrEqual(155)
    expect(getGameMetaTitle(game, 'zh-CN')).toContain('帝国时代2')
    expect(getGameMetaTitle(game, 'zh-TW')).toContain('帝國時代2')
  })
})

describe('Plants vs. Zombies Hybrid Edition page copy', () => {
  const game = { url_slug: 'plants-vs-zombies-hybrid-html5-2024', name: '植物大战僵尸杂交版' }

  it('targets the search terms of the mod in English', () => {
    const seo = getGameSearchSeo(game, 'en')

    expect(seo?.heading).toBe('Play Plants vs. Zombies Hybrid Edition Online')
    expect(seo?.title).toContain('PvZ Hybrid')
    expect(seo?.keywords).toContain('Plants vs. Zombies Hybrid')
    expect(seo?.keywords).toContain('PvZ Hybrid')
  })

  it('keeps the English description inside the length a search result shows', () => {
    const seo = getGameSearchSeo(game, 'en')

    expect(seo?.description).toContain('no download')
    expect(seo?.description.length).toBeLessThanOrEqual(155)
    expect(seo?.description.endsWith('...')).toBe(false)
  })

  it('uses the Chinese name and copy on the Chinese pages', () => {
    const simplified = getGameSearchSeo(game, 'zh-CN')
    const traditional = getGameSearchSeo(game, 'zh-TW')

    expect(simplified?.title).toContain('植物大战僵尸杂交版')
    expect(simplified?.keywords).toContain('杂交版')
    expect(simplified?.description.length).toBeLessThanOrEqual(155)
    expect(traditional?.title).toContain('植物大戰殭屍雜交版')
    expect(traditional?.description).toContain('塔防')
    expect(traditional?.description.length).toBeLessThanOrEqual(155)
    expect(getGameMetaTitle(game, 'zh-CN')).toContain('植物大战僵尸杂交版')
    expect(getGameMetaTitle(game, 'zh-TW')).toContain('植物大戰殭屍雜交版')
  })
})

describe('Mother 2 Deluxe page copy', () => {
  const game = { url_slug: 'mother-2-deluxe-snes-1994' }

  it('uses the reviewed Chinese name on the Chinese pages', () => {
    const simplified = getGameSearchSeo(game, 'zh-CN')
    const traditional = getGameSearchSeo(game, 'zh-TW')

    expect(simplified?.title).toContain('地球冒险2 豪华版')
    expect(simplified?.description).toContain('EarthBound')
    expect(traditional?.title).toContain('地球冒險2 豪華版')
    expect(traditional?.description).toContain('EarthBound')
  })

  it('keeps a reviewed description in every locale', () => {
    for (const locale of ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const) {
      const description = getGameMetaDescription(game, locale)

      expect(description, locale).toBeTruthy()
      expect(description?.length, locale).toBeGreaterThan(60)
    }
  })
})
