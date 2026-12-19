import { describe, expect, it } from 'vitest'

import { getIndexableGameLocales, isIndexableGameDetail } from './game-index-policy'

describe('game index policy', () => {
  it.each([
    'super-mario-bros-the-lost-levels-enhanced-snes-1993',
    'paperboy-n64-1999',
    'pok-mon-heartgold-version-nds-2009',
    'donkey-kong-nes-1983',
    'tekken-ps1-1995',
    'neighbours-from-hell-flash-2003',
    'crash-bandicoot-2-cortex-strikes-back-ps1-1997',
    'harry-potter-and-the-philosopher-s-stone-ps1-2001',
    'tenchu-2-birth-of-the-stealth-assassins-ps1-2000',
  ])('keeps the English SEO target %s indexable', (url_slug) => {
    const game = { url_slug }

    expect(isIndexableGameDetail(game, 'en')).toBe(true)
    expect(getIndexableGameLocales(game)).toContain('en')
  })

  it('keeps manually improved English game pages indexable', () => {
    const game = { url_slug: 'geometry-dash-advance-gba-2025' }

    expect(isIndexableGameDetail(game, 'en')).toBe(true)
    expect(getIndexableGameLocales(game)).toContain('en')
  })

  it.each([
    'commandos-dos-1998',
    'the-king-of-fighters-97-arcade-1997',
    'lilo-stitch-trouble-in-paradise-ps1-2002',
    'prince-of-persia-the-sands-of-time-java-2003',
  ])('keeps a historically valuable page indexable: %s', (url_slug) => {
    const game = { url_slug }

    expect(isIndexableGameDetail(game, 'en')).toBe(true)
    expect(getIndexableGameLocales(game)).toContain('en')
  })

  it('keeps generic and untranslated variants out of the index', () => {
    const genericGame = { url_slug: 'unreviewed-template-game' }

    expect(getIndexableGameLocales(genericGame)).toEqual([])
    const crash = { url_slug: 'crash-bandicoot-2-cortex-strikes-back-ps1-1997' }
    expect(isIndexableGameDetail(crash, 'zh-CN')).toBe(true)
    expect(isIndexableGameDetail(crash, 'zh-TW')).toBe(true)
    const englishOnly = { url_slug: 'naruto-rpg-cn-gba-2003' }
    expect(isIndexableGameDetail(englishOnly, 'zh-CN')).toBe(false)
    expect(isIndexableGameDetail(englishOnly, 'zh-TW')).toBe(false)
  })

  it('indexes a game in every locale that has a reviewed description', () => {
    const game = { url_slug: 'geometry-dash-advance-gba-2025' }

    expect(isIndexableGameDetail(game, 'it')).toBe(true)
    expect(getIndexableGameLocales(game)).toEqual([
      'zh-CN',
      'zh-TW',
      'en',
      'ja',
      'ko',
      'es',
      'pt',
      'fr',
      'de',
      'it',
    ])
  })

  it('allows localized pages only when they have localized editorial or search content', () => {
    const game = { url_slug: 'warriors-of-fate-ii-arcade-1992' }

    expect(isIndexableGameDetail(game, 'zh-CN')).toBe(true)
    expect(isIndexableGameDetail(game, 'it')).toBe(true)

    const englishOnly = { url_slug: 'naruto-rpg-cn-gba-2003' }

    expect(isIndexableGameDetail(englishOnly, 'ja')).toBe(false)
    expect(isIndexableGameDetail(englishOnly, 'it')).toBe(false)
  })

  it('indexes the Chinese catalog pages in Chinese once they carry reviewed copy', () => {
    const game = { url_slug: 'sanguosha-html5-2011' }

    expect(isIndexableGameDetail(game, 'zh-CN')).toBe(true)
    expect(isIndexableGameDetail(game, 'zh-TW')).toBe(true)
    expect(isIndexableGameDetail(game, 'en')).toBe(true)
  })

  it('indexes a reviewed Chinese alias together with the reviewed translations', () => {
    const game = { url_slug: 'contra-nes-1988', name: 'Contra' }

    expect(isIndexableGameDetail(game, 'zh-CN')).toBe(true)
    expect(isIndexableGameDetail(game, 'zh-TW')).toBe(true)
    expect(isIndexableGameDetail(game, 'it')).toBe(true)
  })

  it.each([
    'mahjong-chao-ji-man-guan-2-arcade-2002',
    'saiyuuki-world-nes-1991',
    'the-legend-of-the-condor-heroes-ps1-2000',
    'warriors-of-fate-ii-arcade-1992',
    'warriors-of-fate-ii-sanjiansheng-arcade-1993',
  ])('indexes the reviewed Chinese and English pages %s in every language', (url_slug) => {
    const game = { url_slug }

    expect(getIndexableGameLocales(game)).toEqual([
      'zh-CN',
      'zh-TW',
      'en',
      'ja',
      'ko',
      'es',
      'pt',
      'fr',
      'de',
      'it',
    ])
  })

  it('indexes the reviewed Mother 2 Deluxe page in every language', () => {
    const game = { url_slug: 'mother-2-deluxe-snes-1994' }

    expect(getIndexableGameLocales(game)).toEqual([
      'zh-CN',
      'zh-TW',
      'en',
      'ja',
      'ko',
      'es',
      'pt',
      'fr',
      'de',
      'it',
    ])
  })

  it('indexes Onet Master in every locale that has a reviewed line', () => {
    const game = { url_slug: 'onet-master-html5' }

    expect(getIndexableGameLocales(game)).toEqual([
      'zh-CN',
      'zh-TW',
      'en',
      'ja',
      'ko',
      'es',
      'pt',
      'fr',
      'de',
      'it',
    ])
  })

  it('indexes Taiko Web in every locale that has a reviewed line', () => {
    const game = { url_slug: 'taiko-no-tatsujin-taiko-web-html5-2011' }

    expect(getIndexableGameLocales(game)).toEqual([
      'zh-CN',
      'zh-TW',
      'en',
      'ja',
      'ko',
      'es',
      'pt',
      'fr',
      'de',
      'it',
    ])
  })

  it('keeps the GTA page indexable in every locale that has reviewed copy', () => {
    const game = { url_slug: 'vice-city-html5-2002', name: 'GTA: Vice City' }

    expect(getIndexableGameLocales(game)).toEqual([
      'zh-CN',
      'zh-TW',
      'en',
      'ja',
      'ko',
      'es',
      'pt',
      'fr',
      'de',
      'it',
    ])
  })

  it.each([
    ['grand-theft-auto-ps1-1997', 'Grand Theft Auto'],
    ['grand-theft-auto-2-ps1-1999', 'Grand Theft Auto 2'],
  ])('indexes the English page of the GTA title %s in every language', (url_slug, name) => {
    const game = { url_slug, name }

    expect(getIndexableGameLocales(game)).toEqual([
      'zh-CN',
      'zh-TW',
      'en',
      'ja',
      'ko',
      'es',
      'pt',
      'fr',
      'de',
      'it',
    ])
  })

  it('indexes the BFCM 2026 Skate page in English only until it carries Chinese copy', () => {
    const game = { url_slug: 'bfcm-2026-skate-html5-2026', name: 'BFCM 2026 Skate' }

    expect(getIndexableGameLocales(game)).toEqual(['en'])
  })

  it('indexes the Age of Empires II page in Chinese and English now that it carries reviewed copy', () => {
    const game = { url_slug: 'age-of-empires-ii-dos-1999', name: 'Age of Empires II' }

    expect(getIndexableGameLocales(game)).toEqual(['zh-CN', 'zh-TW', 'en'])
  })

  it('indexes the Plants vs. Zombies Hybrid Edition page in Chinese and English now that it carries reviewed copy', () => {
    const game = { url_slug: 'plants-vs-zombies-hybrid-html5-2024', name: '植物大战僵尸杂交版' }

    expect(getIndexableGameLocales(game)).toEqual(['zh-CN', 'zh-TW', 'en'])
  })

  it('indexes the original Plants vs. Zombies page in Chinese and English now that it carries reviewed copy', () => {
    const game = { url_slug: 'plants-vs-zombies-html5-2009', name: 'Plants VS Zombies' }

    expect(getIndexableGameLocales(game)).toEqual(['zh-CN', 'zh-TW', 'en'])
  })
})
