import { describe, expect, it } from 'vitest'

import { getGtaHubCopy, gtaHubGames } from '#/lib/gta/collection'
import { getGtaHubLabel, getGtaPs1Label, gtaHubLocales } from '#/lib/gta/routes'
import { getGameSeoInternalLinks } from '#/lib/game-seo-links'
import { getIndexableGameLocales } from '#/lib/game-index-policy'
import { getAvailableSeoLocales } from '#/lib/seo'
import { Route as GtaGamesRoute } from './$locale.gta-games'

type HeadResult = {
  links?: Array<{ rel: string; href: string; hrefLang?: string }>
  meta?: Array<{ content?: string; name?: string }>
  scripts?: Array<{ children?: string }>
}

function buildHead(locale: (typeof gtaHubLocales)[number]) {
  const head = GtaGamesRoute.options.head as unknown as (context: {
    loaderData: { copy: ReturnType<typeof getGtaHubCopy>; locale: string; origin: string }
    params: { locale: string }
  }) => HeadResult

  return head({
    loaderData: { copy: getGtaHubCopy(locale), locale, origin: 'https://pokopie.com' },
    params: { locale },
  })
}

describe('GTA collection copy', () => {
  it('names and describes every game in every language', () => {
    for (const locale of gtaHubLocales) {
      const copy = getGtaHubCopy(locale)

      for (const game of gtaHubGames) {
        expect(copy.gameNames[game.slug], `${locale} ${game.slug}`).toBeTruthy()
        expect(copy.gameNotes[game.slug], `${locale} ${game.slug}`).toBeTruthy()
      }
    }
  })

  it('targets the GTA search terms in English', () => {
    const copy = getGtaHubCopy('en')

    expect(copy.title).toContain('GTA Games')
    expect(copy.description).toContain('GTA: Vice City')
    expect(copy.description.length).toBeLessThanOrEqual(180)
    expect(copy.keywords).toContain('GTA games')
  })

  it('translates the head term into the Chinese pages', () => {
    const copy = getGtaHubCopy('zh-CN')

    expect(copy.title).toContain('GTA 游戏')
    expect(copy.keywords).toContain('侠盗猎车手')
    expect(copy.gameNames['grand-theft-auto-ps1-1997']).toBe('侠盗猎车手')
  })

  it('names the collection in the language of every page', () => {
    for (const locale of gtaHubLocales) {
      const copy = getGtaHubCopy(locale)

      expect(getGtaHubLabel(locale), locale).toBeTruthy()
      expect(getGtaPs1Label(locale), locale).toBeTruthy()
      expect(copy.breadcrumb, locale).toBeTruthy()
      expect(copy.title, locale).toMatch(/[|｜]\s*POKOPIE$/)
      expect(copy.description.length, locale).toBeLessThanOrEqual(180)
      expect(copy.tips.length, locale).toBeGreaterThanOrEqual(4)
      expect(copy.faqs.length, locale).toBeGreaterThanOrEqual(4)

      if (locale !== 'en') {
        expect(copy.breadcrumb, locale).not.toBe('GTA games')
      }
    }
  })
})

describe('GTA collection SEO', () => {
  it('publishes the page in the languages the series is searched in', () => {
    expect(getAvailableSeoLocales('/gta-games')).toEqual([
      'en',
      'zh-CN',
      'zh-TW',
      'ja',
      'ko',
      'es',
      'pt',
      'fr',
      'de',
      'it',
    ])
  })

  it('links the canonical page and the language cluster', () => {
    const head = buildHead('en')
    const canonical = head.links?.find((link) => link.rel === 'canonical')
    const alternates = head.links?.filter((link) => link.rel === 'alternate') ?? []

    expect(canonical?.href).toBe('https://pokopie.com/en/gta-games')
    expect(alternates.map((link) => link.hrefLang)).toEqual([
      'en',
      'zh-CN',
      'zh-TW',
      'ja',
      'ko',
      'es',
      'pt',
      'fr',
      'de',
      'it',
      'x-default',
    ])
    expect(alternates.at(-1)?.href).toBe('https://pokopie.com/en/gta-games')
  })

  it('lists the games and the questions of the page', () => {
    const head = buildHead('en')
    const collection = JSON.parse(head.scripts?.[0]?.children ?? '{}')
    const breadcrumb = JSON.parse(head.scripts?.[1]?.children ?? '{}')
    const faq = JSON.parse(head.scripts?.[2]?.children ?? '{}')

    expect(collection['@type']).toBe('CollectionPage')
    expect(collection.url).toBe('https://pokopie.com/en/gta-games')
    expect(collection.mainEntity['@type']).toBe('ItemList')
    expect(collection.mainEntity.numberOfItems).toBe(gtaHubGames.length)
    expect(collection.mainEntity.itemListElement[0].item).toMatchObject({
      '@type': 'VideoGame',
      name: 'GTA: Vice City',
      url: 'https://pokopie.com/en/games/vice-city-html5-2002',
    })
    expect(breadcrumb['@type']).toBe('BreadcrumbList')
    expect(breadcrumb.itemListElement).toHaveLength(2)
    expect(faq['@type']).toBe('FAQPage')
    expect(faq.mainEntity.length).toBeGreaterThanOrEqual(4)
    expect(faq.mainEntity[0].name).toBeTruthy()
    expect(faq.mainEntity[0].acceptedAnswer.text).toBeTruthy()
  })
})

describe('GTA collection links', () => {
  it('links the collection from every GTA game page', () => {
    for (const game of gtaHubGames) {
      const links = getGameSeoInternalLinks({ url_slug: game.slug, name: game.slug }, 'en')

      expect(links.some((link) => link.path === '/$locale/gta-games'), game.slug).toBe(true)
    }
  })

  it('keeps the GTA games indexable in every language', () => {
    for (const slug of [
      'vice-city-html5-2002',
      'grand-theft-auto-ps1-1997',
      'grand-theft-auto-2-ps1-1999',
      'grand-theft-auto-london-1969-ps1-1999',
      'grand-theft-auto-chinatown-wars-nds-2009',
    ]) {
      const locales = getIndexableGameLocales({ url_slug: slug, name: slug })

      expect(locales.length, slug).toBe(10)
    }
  })
})
