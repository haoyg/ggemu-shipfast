import { describe, expect, it } from 'vitest'

import type { Locale } from '#/lib/ggemu'
import { getLocaleGameDescription, getLocaleGameDescriptionRouteIds } from './game-locale-descriptions'

const localeGameLocales = ['ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const satisfies ReadonlyArray<Locale>

const localizedGameRouteIds = [
  '1942-cn-nes-1985',
  '1943-the-battle-of-midway-cn-nes-1988',
  '1944-cn-nes-1988',
  'battle-city-nes-1985',
  'chinese-mahjong-html5',
  'chinese-paladin-dos-1995',
  'chobits-atashi-dake-no-hito-game-boy-advance-2002',
  'commandos-dos-1998',
  'contra-nes-1988',
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997',
  'crash-bandicoot-ps1-1996',
  'cs-surf',
  'dad-n-me-flash-2005',
  'donkey-kong-nes-1983',
  'double-dragon-ii-revenge-nes-1989',
  'doudizhu-gcoin-html5-2013',
  'doudizhu-html5-2013',
  'fire-emblem-the-blazing-blade-gba-2003',
  'flame-dragon-knight-2-dos-1995',
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994',
  'freedoom-online',
  'gals-panic-arcade',
  'geometry-dash-advance-gba-2025',
  'ghost-chaser-densei-snes-1994',
  'harry-potter-and-the-philosopher-s-stone-ps1-2001',
  'hong-kong-mahjong-html5',
  'jin-yong-heroes-2-enhanced-flash-2006',
  'jin-yong-heroes-3-flash-2009',
  'jin-yong-qun-xia-zhuan-dos-1996',
  'labrador-and-his-friends-nintendo-ds-2009',
  'light-and-darkness-crystal-conflict-nes-2003',
  'lilo-stitch-trouble-in-paradise-ps1-2002',
  'magic-tower-flash-2000',
  'mahjong-academy-arcade-1989',
  'maplestory-ds-nds-2010',
  'mario-and-luigi-superstar-saga-gba-2003',
  'metal-gear-2030-cn-gbc',
  'murdoku-html5-2026',
  'naruto-shippuden-ultimate-impact-psp-2011',
  'neighbours-from-hell-flash-2003',
  'paperboy-n64-1999',
  'pipi-and-bibis-other-1991',
  'pixeltris-html5-2026',
  'pok-mon-heartgold-version-nds-2009',
  'pokemon-emerald-gba-2004',
  'pokemon-firered-game-boy-advance-2004',
  'pokemon-leafgreen-game-boy-advance-2004',
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005',
  'pokemon-ruby-gba-2002',
  'pokemon-team-rocket-game-boy-advance-2000',
  'prince-of-persia-the-sands-of-time-java-2003',
  'professor-layton-and-the-curious-village-nds-2007',
  'quake-online',
  'ra2web-html5-2026',
  'rhythm-heaven-nds-2008',
  'rhythm-tengoku-japan-gba-2006',
  'rich-man-3-dos-1996',
  'richman-2-dos-1993',
  'romance-of-the-three-kingdoms-iv-dos-1994',
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988',
  'saiyuki-tang-sanzang-nes-1996',
  'san-guo-qun-ying-zhuan-2-html5-1998',
  'sanguosha-html5-2011',
  'satomi-hakkenden-cn-nes-1989',
  'shonen-jump-s-one-piece-gba-2005',
  'sichuan-mahjong-html5',
  'space-is-key-flash-2011',
  'super-mario-bros-nes-1985',
  'super-mario-bros-the-lost-levels-enhanced-snes-1993',
  'taiwan-mahjong-16-tile-html5',
  'tekken-ps1-1995',
  'tenchu-2-birth-of-the-stealth-assassins-ps1-2000',
  'the-killing-blade-arcade-1998',
  'the-legend-of-sword-and-saber-arcade-2003',
  'theme-hospital-dos-1997',
  'three-wonders-arcade-1991',
  'word-ladder',
  'xian-jian-qi-xia-zhuan-gba-2001',
  'xiangqi-traveler-html5-2026',
  'xuan-yuan-sword-dos-1990',
  'xuan-yuan-sword-ii-dos-1994',
  'yan-loong-story-flash-2008',
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009',
  'yanlong-chuanshuo-2-shuang-long-flash-2009',
  'yanlong-chuanshuo-3-chifeng-flash-2010',
  'yanlong-chuanshuo-3-shuang-yan-flash-2009',
]

describe('localized game descriptions', () => {
  it('covers the same games in every translated locale', () => {
    for (const locale of localeGameLocales) {
      const routeIds = localizedGameRouteIds.filter((routeId) => getLocaleGameDescription(routeId, locale))

      expect(routeIds, locale).toEqual(localizedGameRouteIds)
    }
  })

  it('knows only the reviewed games', () => {
    expect(getLocaleGameDescriptionRouteIds().sort()).toEqual(localizedGameRouteIds)
  })

  it('keeps the copy in the script of its locale', () => {
    const wrong: string[] = []

    for (const routeId of localizedGameRouteIds) {
      for (const locale of localeGameLocales) {
        const description = getLocaleGameDescription(routeId, locale) ?? ''
        const hasHangul = /[가-힯]/.test(description)
        const hasKana = /[぀-ゟ゠-ヿ]/.test(description)
        const hasHan = /[　-鿿]/.test(description)

        if (locale === 'ja' && hasHangul) wrong.push(`${locale}:${routeId}`)
        if (locale === 'ko' && hasKana) wrong.push(`${locale}:${routeId}`)
        if (locale !== 'ja' && locale !== 'ko' && hasHan) wrong.push(`${locale}:${routeId}`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('says the game runs in the browser', () => {
    const missing: string[] = []

    for (const routeId of localizedGameRouteIds) {
      for (const locale of localeGameLocales) {
        const description = getLocaleGameDescription(routeId, locale) ?? ''

        if (!/browser|Browser|ブラウザー|ブラウザ|브라우저|navegador|navigateur/i.test(description)) {
          missing.push(`${locale}:${routeId}`)
        }
      }
    }

    expect(missing).toEqual([])
  })

  it('keeps every description long enough to read as a page intro', () => {
    const tooShort: string[] = []

    for (const routeId of localizedGameRouteIds) {
      for (const locale of localeGameLocales) {
        const description = getLocaleGameDescription(routeId, locale) ?? ''

        if (description.trim().length < 40) tooShort.push(`${locale}:${routeId}`)
      }
    }

    expect(tooShort).toEqual([])
  })

  it('returns nothing for a game outside the reviewed list', () => {
    expect(getLocaleGameDescription('sonic-the-hedgehog-ps1-1991', 'ja')).toBeUndefined()
  })
})
