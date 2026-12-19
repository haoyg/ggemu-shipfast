import { describe, expect, it } from 'vitest'

import { getGameEditorial } from '#/lib/game-editorial'
import { getGameMetaDescription } from '#/lib/game-seo-targets'
import type { PublicGame } from '#/lib/ggemu'
import {
  buildGameDetailMetaSeo,
  buildGameStructuredData,
  getRelatedGuideForGame,
  pickGameMetaDescription,
} from './$locale.games.$gameId'

describe('buildGameDetailMetaSeo', () => {
  it('cuts a long reviewed description to the length a search result shows', () => {
    const reviewed = `SNES "Mother 2 Deluxe" can be played in the browser. This is the unofficial Mother 2 Deluxe expansion of EarthBound, a fan-made hack that adds new areas, bosses and difficulty options to the classic role-playing game instead of an official Nintendo release.`

    const seo = buildGameDetailMetaSeo(
      { description: 'Play it online.', keywords: 'Mother 2 Deluxe', title: 'Mother 2 Deluxe' },
      reviewed,
      undefined,
    )

    expect(seo.description.length).toBeLessThanOrEqual(155)
    expect(seo.description.startsWith('SNES "Mother 2 Deluxe" can be played in the browser.')).toBe(true)
    expect(seo.description.endsWith('...')).toBe(true)
    expect(seo.title).toBe('Mother 2 Deluxe')
  })

  it('keeps a short description and a reviewed title', () => {
    const seo = buildGameDetailMetaSeo(
      { description: 'Play it online.', keywords: 'Mother 2 Deluxe', title: 'Mother 2 Deluxe' },
      'Play Contra online in your browser.',
      'Contra Online | POKOPIE',
    )

    expect(seo.description).toBe('Play Contra online in your browser.')
    expect(seo.title).toBe('Contra Online | POKOPIE')
  })

  it('falls back to the generated description of the page', () => {
    const seo = buildGameDetailMetaSeo(
      { description: 'Play it online.', keywords: 'Mother 2 Deluxe', title: 'Mother 2 Deluxe' },
      undefined,
      undefined,
    )

    expect(seo.description).toBe('Play it online.')
  })
})

describe('pickGameMetaDescription', () => {
  it('shows the reviewed line of a page instead of the text the pages of one series share', () => {
    const routeIds = [
      'phoenix-wright-ace-attorney-gba-2001',
      'phoenix-wright-ace-attorney-justice-for-all-gba-2002',
      'phoenix-wright-ace-attorney-trials-and-tribulations-gba-2004',
      'phoenix-wright-ace-attorney-nds-2005',
    ]
    const descriptions = routeIds.map((routeId) => {
      const game = { url_slug: routeId } as PublicGame
      const editorial = getGameEditorial(game, 'en')

      return pickGameMetaDescription(getGameMetaDescription(game, 'en'), editorial?.summary)
    })

    // The four pages used to show one description of the upstream record.
    expect(new Set(descriptions).size).toBe(4)
    for (const description of descriptions) {
      expect(description).toBeTruthy()
    }
  })

  it('keeps a reviewed description of the search table', () => {
    expect(pickGameMetaDescription('Reviewed description.', 'The summary of the page.')).toBe(
      'Reviewed description.',
    )
  })
})

describe('game-related guides', () => {
  it('links verified card games to the directory even when the upstream genre is inaccurate', () => {
    for (const url_slug of ['doudizhu-html5-2013', 'spider-solitaire-gcoin-html5-2012', 'yu-gi-oh-duel-monsters-7-kettou-toshi-densetsu-gba-2001']) {
      expect(getRelatedGuideForGame({ url_slug, platform: 'Game Boy Advance' })?.href).toBe('/en/card-games-that-start-with-m')
    }
  })

  it('preserves platform guides and expands useful guide coverage', () => {
    expect(getRelatedGuideForGame({ url_slug: 'contra-nes-1988', platform: 'Famicom' })?.href).toBe('/en/blog/best-contra-games-to-play-online')
    expect(getRelatedGuideForGame({ url_slug: 'geometry-dash-advance-gba-2025', platform: 'Game Boy Advance' })?.href).toBe('/en/blog/geometry-dash-advance-controls-levels-practice-guide')
    expect(getRelatedGuideForGame({ url_slug: 'pokemon-emerald-gba-2004', platform: 'Game Boy Advance' })?.href).toBe('/en/guides/how-browser-game-saves-work')
    expect(getRelatedGuideForGame({ url_slug: 'dead-or-alive-ps1-1998', platform: 'PlayStation 1' })?.href).toBe('/en/guides/retro-platform-comparison')
    expect(getRelatedGuideForGame({ url_slug: 'kof-97', platform: 'Arcade' })?.href).toBe('/en/guides/retro-game-controller-guide')
    expect(getRelatedGuideForGame({ url_slug: 'streets-of-rage-3', platform: 'Genesis' })?.href).toBe('/en/guides/browser-retro-gaming-guide')
    expect(getRelatedGuideForGame({ url_slug: 'web-puzzle', platform: 'HTML5' })?.href).toBe('/en/guides/browser-retro-gaming-guide')
  })

  it('resolves guides for local catalog platform spellings', () => {
    expect(getRelatedGuideForGame({ url_slug: 'super-mario-bros-nes-1985', platform: 'Nintendo Entertainment System' })?.href).toBe('/en/guides/nes-vs-snes-games')
    expect(getRelatedGuideForGame({ url_slug: 'crash-bandicoot-2-cortex-strikes-back-ps1-1997', platform: 'PlayStation' })?.href).toBe('/en/guides/retro-platform-comparison')
  })

  it('links every GTA title to the browser play guide', () => {
    for (const url_slug of [
      'vice-city-html5-2002',
      'grand-theft-auto-ps1-1997',
      'grand-theft-auto-2-ps1-1999',
      'grand-theft-auto-london-1969-ps1-1999',
      'grand-theft-auto-chinatown-wars-nds-2009',
    ]) {
      expect(getRelatedGuideForGame({ url_slug, platform: 'PlayStation 1' })?.href, url_slug).toBe('/en/guides/gta-games-browser-guide')
    }
  })
})

describe('buildGameStructuredData', () => {
  it('adds the reviewed names of the page language to the schema', () => {
    const chineseSchema = buildGameStructuredData({
      canonicalUrl: 'https://pokopie.com/zh-CN/games/contra-nes-1988',
      faqItems: [],
      game: { name: '魂斗罗（Contra）', url_slug: 'contra-nes-1988' },
      locale: 'zh-CN',
      seo: { description: '魂斗罗游戏介绍。', keywords: '魂斗罗，Contra', title: '魂斗罗在线玩' },
    })
    const englishSchema = buildGameStructuredData({
      canonicalUrl: 'https://pokopie.com/en/games/contra-nes-1988',
      faqItems: [],
      game: { name: 'Contra', url_slug: 'contra-nes-1988' },
      locale: 'en',
      seo: { description: 'Play Contra online.', keywords: 'Contra', title: 'Play Contra Online' },
    })

    expect(chineseSchema[0]).toMatchObject({
      name: '魂斗罗（Contra）',
      alternateName: ['魂斗罗', 'Contra'],
    })
    expect(englishSchema[0]).toMatchObject({ name: 'Contra' })
    expect(englishSchema[0]).not.toHaveProperty('alternateName')
  })

  it.each([
    ['vice-city-html5-2002', 'GTA: Vice City', ['Grand Theft Auto Vice City', 'GTA VC', 'Vice City']],
    ['grand-theft-auto-ps1-1997', 'Grand Theft Auto', ['Grand Theft Auto 1', 'GTA 1', 'GTA1']],
    ['grand-theft-auto-2-ps1-1999', 'Grand Theft Auto 2', ['GTA 2', 'GTA2']],
  ])('lists the short English names of a GTA title in the schema', (url_slug, name, alternateName) => {
    const englishSchema = buildGameStructuredData({
      canonicalUrl: `https://pokopie.com/en/games/${url_slug}`,
      faqItems: [],
      game: { name, url_slug },
      locale: 'en',
      seo: {
        description: 'Play it online.',
        keywords: 'GTA',
        title: 'Play it online',
      },
    })

    expect(englishSchema[0]).toMatchObject({ alternateName })
  })

  it('uses the general platform name in the video game schema', () => {
    const structuredData = buildGameStructuredData({
      canonicalUrl: 'https://pokopie.com/en/games/contra-nes-1988',
      faqItems: [],
      game: {
        name: 'Contra',
        platform: 'Nintendo Entertainment System',
      },
      locale: 'en',
      seo: {
        description: 'Play Contra online.',
        keywords: 'Contra, NES',
        title: 'Play Contra Online',
      },
    })

    expect(structuredData[0]).toMatchObject({ gamePlatform: 'Nintendo Entertainment System' })
  })

  it('describes the canonical playable page as a free offer with an update date', () => {
    const canonicalUrl = 'https://pokopie.com/en/games/contra-nes-1988'
    const structuredData = buildGameStructuredData({
      canonicalUrl,
      faqItems: [],
      game: {
        name: 'Contra',
        created_at: '2026-03-24T02:36:45.874Z',
        updated_at: '2026-09-16T03:00:00.000Z',
      },
      locale: 'en',
      seo: {
        description: 'Play Contra online.',
        keywords: 'Contra, NES',
        title: 'Play Contra Online',
      },
    })

    expect(structuredData[0]).toMatchObject({
      '@type': 'VideoGame',
      url: canonicalUrl,
      dateModified: '2026-09-16T03:00:00.000Z',
      offers: {
        '@type': 'Offer',
        url: canonicalUrl,
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
    })
  })

  it('does not describe preview media as a watch-page video', () => {
    const structuredData = buildGameStructuredData({
      canonicalUrl: 'https://pokopie.com/en/games/contra-nes-1988',
      faqItems: [],
      game: {
        name: 'Contra',
        game_cover: 'https://storage.ggemu.com/games/contra/game_cover.jpg',
        game_video: 'https://storage.ggemu.com/games/contra/game_video.mp4',
        created_at: '2026-03-24T02:36:45.874Z',
      },
      locale: 'en',
      seo: {
        description: 'Play Contra online.',
        keywords: 'Contra, NES',
        title: 'Play Contra Online',
      },
    })

    const videoSchema = structuredData.find((schema) => {
      return (
        typeof schema === 'object' &&
        schema !== null &&
        '@type' in schema &&
        schema['@type'] === 'VideoObject'
      )
    })

    expect(videoSchema).toBeUndefined()
  })

  it('publishes a how-to schema only for reviewed steps', () => {
    const findHowTo = (structuredData: ReturnType<typeof buildGameStructuredData>) => {
      return structuredData.find((schema) => {
        return typeof schema === 'object' && schema !== null && '@type' in schema && schema['@type'] === 'HowTo'
      })
    }
    const seo = {
      description: 'Play Metal Slug online.',
      keywords: 'Metal Slug, Arcade',
      title: 'Metal Slug Online',
    }

    const withoutEditorial = buildGameStructuredData({
      canonicalUrl: 'https://pokopie.com/en/games/metal-slug-arcade-1996',
      faqItems: [],
      game: { name: 'Metal Slug' },
      locale: 'en',
      seo,
    })

    expect(findHowTo(withoutEditorial)).toBeUndefined()

    const withUpstreamGuide = buildGameStructuredData({
      canonicalUrl: 'https://pokopie.com/en/games/metal-slug-arcade-1996',
      faqItems: [],
      game: {
        name: 'Metal Slug',
        how_to_play: 'Run forward and shoot the tank. Rescue the prisoner and reach the end of the stage.',
      },
      locale: 'en',
      seo,
    })

    expect(findHowTo(withUpstreamGuide)).toMatchObject({
      '@type': 'HowTo',
      name: 'How to Play Metal Slug',
    })

    const withEditorial = buildGameStructuredData({
      canonicalUrl: 'https://pokopie.com/ja/games/metal-slug-arcade-1996',
      editorial: {
        reviewedAt: '2026-12-01',
        summary: 'Reviewed Metal Slug guide.',
        description: ['Reviewed description.'],
        howToPlay: ['スタートボタンでゲームを始める。'],
        tips: [],
        faq: [],
        sources: [],
      },
      faqItems: [],
      game: { name: 'Metal Slug' },
      locale: 'ja',
      seo,
    })

    expect(findHowTo(withEditorial)).toMatchObject({
      '@type': 'HowTo',
      name: '遊び方 Metal Slug',
    })
  })

  it('describes the language of the page the visitor reads', () => {
    const structuredData = buildGameStructuredData({
      canonicalUrl: 'https://pokopie.com/ja/games/metal-slug-arcade-1996',
      faqItems: [],
      game: { name: 'Metal Slug', languages: ['English'] },
      locale: 'ja',
      seo: {
        description: 'アーケード「メタルスラッグ」はブラウザーで遊べる。',
        keywords: 'メタルスラッグ',
        title: 'メタルスラッグをオンラインでプレイ',
      },
    })

    expect(structuredData[0]).toMatchObject({ inLanguage: ['ja'] })
  })

  it('lists the platform collection in the breadcrumb of the page', () => {
    const canonicalUrl = 'https://pokopie.com/en/games/contra-nes-1988'
    const structuredData = buildGameStructuredData({
      canonicalUrl,
      faqItems: [],
      game: { name: 'Contra', platform: 'Nintendo Entertainment System' },
      locale: 'en',
      platformCollection: { label: 'NES Games', path: '/en/nes-games' },
      seo: {
        description: 'Play Contra online.',
        keywords: 'Contra, NES',
        title: 'Play Contra Online',
      },
    })
    const breadcrumbSchema = structuredData.find((schema) => {
      return typeof schema === 'object' && schema !== null && '@type' in schema && schema['@type'] === 'BreadcrumbList'
    })

    expect(breadcrumbSchema).toMatchObject({
      itemListElement: [
        { position: 1, name: 'Games', item: 'https://pokopie.com/en' },
        { position: 2, name: 'NES Games', item: 'https://pokopie.com/en/nes-games' },
        { position: 3, name: 'Contra', item: canonicalUrl },
      ],
    })
  })

  it('keeps the short breadcrumb when the platform has no collection', () => {
    const structuredData = buildGameStructuredData({
      canonicalUrl: 'https://pokopie.com/en/games/contra-nes-1988',
      faqItems: [],
      game: { name: 'Contra', platform: 'Nintendo DS' },
      locale: 'en',
      seo: {
        description: 'Play Contra online.',
        keywords: 'Contra',
        title: 'Play Contra Online',
      },
    })
    const breadcrumbSchema = structuredData.find((schema) => {
      return typeof schema === 'object' && schema !== null && '@type' in schema && schema['@type'] === 'BreadcrumbList'
    })

    expect(breadcrumbSchema).toMatchObject({
      itemListElement: [
        { position: 1, name: 'Games', item: 'https://pokopie.com/en' },
        { position: 2, name: 'Contra', item: 'https://pokopie.com/en/games/contra-nes-1988' },
      ],
    })
  })

  it('adds source-backed article provenance only for reviewed guides', () => {
    const canonicalUrl = 'https://pokopie.com/en/games/contra-nes-1988'
    const structuredData = buildGameStructuredData({
      canonicalUrl,
      editorial: {
        reviewedAt: '2026-11-01',
        summary: 'Reviewed Contra guide.',
        description: ['Reviewed description.'],
        howToPlay: ['Check the controls.'],
        tips: ['Test saving early.'],
        faq: [],
        sources: [
          { label: 'Official manual', href: 'https://example.com/manual' },
          { label: 'POKOPIE save guide', href: '/en/guides/how-browser-game-saves-work' },
        ],
      },
      faqItems: [],
      game: { name: 'Contra' },
      locale: 'en',
      seo: {
        description: 'Reviewed Contra browser guide.',
        keywords: 'Contra, NES',
        title: 'Contra Online Guide',
      },
    })

    const articleSchema = structuredData.find((schema) => {
      return typeof schema === 'object' && schema !== null && '@type' in schema && schema['@type'] === 'Article'
    })

    expect(articleSchema).toMatchObject({
      '@id': `${canonicalUrl}#guide`,
      '@type': 'Article',
      about: { '@id': `${canonicalUrl}#game` },
      author: { '@type': 'Organization', name: 'POKOPIE' },
      dateModified: '2026-11-01',
      mainEntityOfPage: canonicalUrl,
    })
    expect(articleSchema).toHaveProperty('citation', [
      { '@type': 'CreativeWork', name: 'Official manual', url: 'https://example.com/manual' },
      { '@type': 'CreativeWork', name: 'POKOPIE save guide', url: 'https://pokopie.com/en/guides/how-browser-game-saves-work' },
    ])
  })
})
