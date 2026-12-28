import { describe, expect, it } from 'vitest'

import type { Locale } from '#/lib/ggemu'
import { getLocaleGameDescription, getLocaleGameDescriptionRouteIds } from './game-locale-descriptions'
import { simplifiedCharacters } from './simplified-chinese-characters'

const translatedGameLocales = ['ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const satisfies ReadonlyArray<Locale>
const chineseGameLocales = ['zh-CN', 'zh-TW'] as const satisfies ReadonlyArray<Locale>

const localizedGameRouteIds = [
  '1942-cn-nes-1985',
  '1943-the-battle-of-midway-cn-nes-1988',
  '1944-cn-nes-1988',
  'animal-crossing-wild-world-nds-2005',
  'battle-city-nes-1985',
  'chinese-mahjong-html5',
  'chinese-paladin-dos-1995',
  'chobits-atashi-dake-no-hito-game-boy-advance-2002',
  'commandos-dos-1998',
  'contra-gender-swap-nes-1988',
  'contra-nes-1988',
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997',
  'crash-bandicoot-ps1-1996',
  'dad-n-me-flash-2005',
  'donkey-kong-nes-1983',
  'double-dragon-ii-revenge-nes-1989',
  'double-dragon-v-the-shadow-falls-jaguar-1994',
  'doudizhu-gcoin-html5-2013',
  'doudizhu-html5-2013',
  'fire-emblem-the-blazing-blade-gba-2003',
  'flame-dragon-knight-2-dos-1995',
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994',
  'from-tv-animation-slam-dunk-2-snes-1995',
  'gals-panic-arcade',
  'geometry-dash-advance-gba-2025',
  'ghost-chaser-densei-snes-1994',
  'harry-potter-and-the-philosopher-s-stone-ps1-2001',
  'hikaru-no-go-gba-2002',
  'hong-kong-mahjong-html5',
  'international-superstar-soccer-pro-ps1-1997',
  'jackal-nes-1988',
  'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001',
  'jin-yong-heroes-2-enhanced-flash-2006',
  'jin-yong-heroes-3-flash-2009',
  'jin-yong-qun-xia-zhuan-dos-1996',
  'king-of-gladiator-arcade-2002',
  'labrador-and-his-friends-nintendo-ds-2009',
  'life-force-nes-1988',
  'light-and-darkness-crystal-conflict-nes-2003',
  'lilo-stitch-trouble-in-paradise-ps1-2002',
  'magic-tower-flash-2000',
  'mahjong-academy-arcade-1989',
  'mahjong-chao-ji-man-guan-2-arcade-2002',
  'maplestory-ds-nds-2010',
  'mario-and-luigi-superstar-saga-gba-2003',
  'metal-gear-2030-cn-gbc',
  'mother-2-deluxe-snes-1994',
  'murdoku-html5-2026',
  'naruto-shippuden-ultimate-impact-psp-2011',
  'neighbours-from-hell-flash-2003',
  'new-super-mario-bros-nds-2006',
  'paperboy-n64-1999',
  'parasite-eve-ps1-1998',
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
  'ra2web-html5-2026',
  'rainbow-six-rogue-spear-gba-2002',
  'rhythm-heaven-nds-2008',
  'rhythm-tengoku-japan-gba-2006',
  'rich-man-3-dos-1996',
  'richman-2-dos-1993',
  'richman-4-java-2005',
  'roadster-rush-html5-2020',
  'romance-of-the-three-kingdoms-iv-dos-1994',
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003',
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988',
  'saiyuki-tang-sanzang-nes-1996',
  'saiyuuki-world-nes-1991',
  'san-guo-qun-ying-zhuan-2-html5-1998',
  'sanguosha-html5-2011',
  'satomi-hakkenden-cn-nes-1989',
  'shonen-jump-s-one-piece-gba-2005',
  'sichuan-mahjong-html5',
  'space-is-key-flash-2011',
  'spider-man-2-nds-2004',
  'spin-master-arcade-1993',
  'super-mario-bros-nes-1985',
  'super-mario-bros-the-lost-levels-enhanced-snes-1993',
  'taiwan-mahjong-16-tile-html5',
  'tekken-ps1-1995',
  'tenchu-2-birth-of-the-stealth-assassins-ps1-2000',
  'the-killing-blade-arcade-1998',
  'the-legend-of-sword-and-saber-arcade-2003',
  'the-legend-of-the-condor-heroes-ps1-2000',
  'theme-hospital-dos-1997',
  'three-wonders-arcade-1991',
  'tom-and-jerry-in-house-trap-ps1-2000',
  'warriors-of-fate-ii-arcade-1992',
  'warriors-of-fate-ii-sanjiansheng-arcade-1993',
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


// The two titles that only had copy in some of the translated locales.
const extraGameRouteIds = {
  ja: ['onet-master-html5'],
  ko: ['onet-master-html5', 'taiko-no-tatsujin-taiko-web-html5-2011'],
  es: ['onet-master-html5', 'taiko-no-tatsujin-taiko-web-html5-2011'],
  pt: ['onet-master-html5', 'taiko-no-tatsujin-taiko-web-html5-2011'],
  fr: ['taiko-no-tatsujin-taiko-web-html5-2011'],
  de: ['onet-master-html5', 'taiko-no-tatsujin-taiko-web-html5-2011'],
  it: ['onet-master-html5', 'taiko-no-tatsujin-taiko-web-html5-2011'],
} satisfies Record<(typeof translatedGameLocales)[number], string[]>

const englishGameRouteIds = [
  '24-jack-bauer-java-2006',
  '3d-pinball-space-cadet-html5-1995',
  '3d-tetris-vb-1996',
  'angry-birds-html5-2009',
  'animal-crossing-wild-world-nds-2005',
  'bad-piggies-hd-flash-2012',
  'bleach-vs-naruto-35b-flash-2015',
  'brotato-html5-2022',
  'cadillacs-and-dinosaurs-arcade-1993',
  'chaotix-knuckles-s-chaotix-32x-1995',
  'commandos-behind-enemy-lines-dos-1998',
  'contra-gender-swap-nes-1988',
  'contra-nes-1988',
  'counter-strike-1-6-html5-1999',
  'daytona-usa-saturn-1995',
  'detana-twinbee-pce-1992',
  'doom-jaguar-1994',
  'double-dragon-v-the-shadow-falls-jaguar-1994',
  'echochrome-psp-2008',
  'final-fantasy-iv-wsc-2002',
  'flowline-an-endless-mountain-html5',
  'from-tv-animation-slam-dunk-2-snes-1995',
  'governor-of-poker-flash-2005',
  'grand-theft-auto-2-ps1-1999',
  'grand-theft-auto-chinatown-wars-nds-2009',
  'grand-theft-auto-v-html5-2013',
  'hikaru-no-go-gba-2002',
  'international-superstar-soccer-pro-ps1-1997',
  'jackal-nes-1988',
  'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001',
  'king-of-gladiator-arcade-2002',
  'knights-of-valour-plus-arcade-1999',
  'life-force-nes-1988',
  'mahjong-chao-ji-man-guan-2-arcade-2002',
  'mario-teaches-typing-dos-1992',
  'metal-gear-solid-gbc-2000',
  'minecraft-26-html5-2026',
  'minecraft-offline-edition-html5-2011',
  'mother-2-deluxe-snes-1994',
  'new-super-mario-bros-nds-2006',
  'parasite-eve-ps1-1998',
  'rainbow-six-rogue-spear-gba-2002',
  'richman-4-java-2005',
  'roadster-rush-html5-2020',
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003',
  'saiyuuki-world-nes-1991',
  'san-andreas-html5-2004',
  'sonic-the-hedgehog-sms-1991',
  'sonic-the-hedgehog-triple-trouble-gg-1994',
  'spider-man-2-nds-2004',
  'spin-master-arcade-1993',
  'subway-surf-web-html5-2012',
  'the-king-of-fighters-97-plus-arcade-1997',
  'the-legend-of-the-condor-heroes-ps1-2000',
  'the-legend-of-zelda-breath-of-the-wild-switch-2017',
  'tom-and-jerry-in-house-trap-ps1-2000',
  'tower-bloxx-flash',
  'vice-city-html5-2002',
  'warriors-of-fate-ii-arcade-1992',
  'warriors-of-fate-ii-sanjiansheng-arcade-1993',
  'wow-new-fantasia-arcade-2002',
]

const chineseGameRouteIds = {
  'zh-CN': [
  '1942-cn-nes-1985',
  '1943-the-battle-of-midway-cn-nes-1988',
  '1944-cn-nes-1988',
  'animal-crossing-wild-world-nds-2005',
  'chinese-mahjong-html5',
  'chinese-paladin-dos-1995',
  'chobits-atashi-dake-no-hito-game-boy-advance-2002',
  'crash-bandicoot-ps1-1996',
  'dad-n-me-flash-2005',
  'double-dragon-v-the-shadow-falls-jaguar-1994',
  'doudizhu-gcoin-html5-2013',
  'doudizhu-html5-2013',
  'fire-emblem-the-blazing-blade-gba-2003',
  'flame-dragon-knight-2-dos-1995',
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994',
  'from-tv-animation-slam-dunk-2-snes-1995',
  'ghost-chaser-densei-snes-1994',
  'hong-kong-mahjong-html5',
  'jin-yong-heroes-2-enhanced-flash-2006',
  'jin-yong-heroes-3-flash-2009',
  'jin-yong-qun-xia-zhuan-dos-1996',
  'labrador-and-his-friends-nintendo-ds-2009',
  'light-and-darkness-crystal-conflict-nes-2003',
  'magic-tower-flash-2000',
  'mahjong-academy-arcade-1989',
  'maplestory-ds-nds-2010',
  'mario-and-luigi-superstar-saga-gba-2003',
  'metal-gear-2030-cn-gbc',
  'mother-2-deluxe-snes-1994',
  'naruto-shippuden-ultimate-impact-psp-2011',
  'neighbours-from-hell-flash-2003',
  'pixeltris-html5-2026',
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005',
  'pokemon-team-rocket-game-boy-advance-2000',
  'prince-of-persia-the-sands-of-time-java-2003',
  'professor-layton-and-the-curious-village-nds-2007',
  'ra2web-html5-2026',
  'rich-man-3-dos-1996',
  'richman-2-dos-1993',
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003',
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988',
  'saiyuki-tang-sanzang-nes-1996',
  'sanguosha-html5-2011',
  'satomi-hakkenden-cn-nes-1989',
  'shonen-jump-s-one-piece-gba-2005',
  'sichuan-mahjong-html5',
  'spider-man-2-nds-2004',
  'taiwan-mahjong-16-tile-html5',
  'the-legend-of-sword-and-saber-arcade-2003',
  'tom-and-jerry-in-house-trap-ps1-2000',
  'xian-jian-qi-xia-zhuan-gba-2001',
  'xiangqi-traveler-html5-2026',
  'xuan-yuan-sword-dos-1990',
  'xuan-yuan-sword-ii-dos-1994',
  'yan-loong-story-flash-2008',
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009',
  'yanlong-chuanshuo-2-shuang-long-flash-2009',
  'yanlong-chuanshuo-3-chifeng-flash-2010',
  'yanlong-chuanshuo-3-shuang-yan-flash-2009',
  ],
  'zh-TW': [
  '1942-cn-nes-1985',
  '1943-the-battle-of-midway-cn-nes-1988',
  '1944-cn-nes-1988',
  'animal-crossing-wild-world-nds-2005',
  'chinese-mahjong-html5',
  'chinese-paladin-dos-1995',
  'chobits-atashi-dake-no-hito-game-boy-advance-2002',
  'contra-gender-swap-nes-1988',
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997',
  'crash-bandicoot-ps1-1996',
  'dad-n-me-flash-2005',
  'double-dragon-v-the-shadow-falls-jaguar-1994',
  'doudizhu-gcoin-html5-2013',
  'doudizhu-html5-2013',
  'fire-emblem-the-blazing-blade-gba-2003',
  'flame-dragon-knight-2-dos-1995',
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994',
  'from-tv-animation-slam-dunk-2-snes-1995',
  'gals-panic-arcade',
  'geometry-dash-advance-gba-2025',
  'ghost-chaser-densei-snes-1994',
  'harry-potter-and-the-philosopher-s-stone-ps1-2001',
  'hikaru-no-go-gba-2002',
  'hong-kong-mahjong-html5',
  'international-superstar-soccer-pro-ps1-1997',
  'jackal-nes-1988',
  'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001',
  'jin-yong-heroes-2-enhanced-flash-2006',
  'jin-yong-heroes-3-flash-2009',
  'jin-yong-qun-xia-zhuan-dos-1996',
  'king-of-gladiator-arcade-2002',
  'labrador-and-his-friends-nintendo-ds-2009',
  'life-force-nes-1988',
  'light-and-darkness-crystal-conflict-nes-2003',
  'lilo-stitch-trouble-in-paradise-ps1-2002',
  'magic-tower-flash-2000',
  'mahjong-academy-arcade-1989',
  'mahjong-chao-ji-man-guan-2-arcade-2002',
  'maplestory-ds-nds-2010',
  'mario-and-luigi-superstar-saga-gba-2003',
  'metal-gear-2030-cn-gbc',
  'mother-2-deluxe-snes-1994',
  'murdoku-html5-2026',
  'naruto-shippuden-ultimate-impact-psp-2011',
  'neighbours-from-hell-flash-2003',
  'new-super-mario-bros-nds-2006',
  'onet-master-html5',
  'paperboy-n64-1999',
  'parasite-eve-ps1-1998',
  'pipi-and-bibis-other-1991',
  'pixeltris-html5-2026',
  'pok-mon-heartgold-version-nds-2009',
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005',
  'pokemon-team-rocket-game-boy-advance-2000',
  'prince-of-persia-the-sands-of-time-java-2003',
  'professor-layton-and-the-curious-village-nds-2007',
  'ra2web-html5-2026',
  'rainbow-six-rogue-spear-gba-2002',
  'rhythm-heaven-nds-2008',
  'rhythm-tengoku-japan-gba-2006',
  'rich-man-3-dos-1996',
  'richman-2-dos-1993',
  'richman-4-java-2005',
  'roadster-rush-html5-2020',
  'romance-of-the-three-kingdoms-iv-dos-1994',
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003',
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988',
  'saiyuki-tang-sanzang-nes-1996',
  'saiyuuki-world-nes-1991',
  'san-guo-qun-ying-zhuan-2-html5-1998',
  'sanguosha-html5-2011',
  'satomi-hakkenden-cn-nes-1989',
  'shonen-jump-s-one-piece-gba-2005',
  'sichuan-mahjong-html5',
  'space-is-key-flash-2011',
  'spider-man-2-nds-2004',
  'spin-master-arcade-1993',
  'taiko-no-tatsujin-taiko-web-html5-2011',
  'taiwan-mahjong-16-tile-html5',
  'tekken-ps1-1995',
  'tenchu-2-birth-of-the-stealth-assassins-ps1-2000',
  'the-killing-blade-arcade-1998',
  'the-legend-of-sword-and-saber-arcade-2003',
  'the-legend-of-the-condor-heroes-ps1-2000',
  'tom-and-jerry-in-house-trap-ps1-2000',
  'warriors-of-fate-ii-arcade-1992',
  'warriors-of-fate-ii-sanjiansheng-arcade-1993',
  'xian-jian-qi-xia-zhuan-gba-2001',
  'xiangqi-traveler-html5-2026',
  'xuan-yuan-sword-dos-1990',
  'xuan-yuan-sword-ii-dos-1994',
  'yan-loong-story-flash-2008',
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009',
  'yanlong-chuanshuo-2-shuang-long-flash-2009',
  'yanlong-chuanshuo-3-chifeng-flash-2010',
  'yanlong-chuanshuo-3-shuang-yan-flash-2009',
  ],
} satisfies Record<'zh-CN' | 'zh-TW', string[]>

const routeIdsFor = (locale: (typeof translatedGameLocales)[number]) => [
  ...localizedGameRouteIds,
  ...extraGameRouteIds[locale],
]

describe('localized game descriptions', () => {
  it('covers the reviewed games in every translated locale', () => {
    for (const locale of translatedGameLocales) {
      const expected = [...localizedGameRouteIds, ...extraGameRouteIds[locale]].sort()

      expect(getLocaleGameDescriptionRouteIds(locale), locale).toEqual(expected)
      expect(expected.filter((routeId) => getLocaleGameDescription(routeId, locale)), locale).toEqual(expected)
    }
  })

  it('knows only the reviewed games', () => {
    const reviewedRouteIds = Array.from(new Set([
      ...localizedGameRouteIds,
      ...englishGameRouteIds,
      ...Object.values(chineseGameRouteIds).flat(),
    ])).sort()

    expect(getLocaleGameDescriptionRouteIds().sort()).toEqual(reviewedRouteIds)
  })

  it('covers the reviewed games in English', () => {
    const routeIds = englishGameRouteIds.filter((routeId) => getLocaleGameDescription(routeId, 'en'))

    expect(routeIds).toEqual(englishGameRouteIds)
  })

  it('keeps the English copy in English', () => {
    const wrong: string[] = []

    for (const routeId of englishGameRouteIds) {
      const description = getLocaleGameDescription(routeId, 'en') ?? ''

      if (/[　-鿿]/.test(description)) wrong.push(routeId)
      if (/[가-힯]/.test(description)) wrong.push(routeId)
      if (/[぀-ゟ゠-ヿ]/.test(description)) wrong.push(routeId)
      if (description.trim().length < 40) wrong.push(routeId)
      if (!/browser/i.test(description)) wrong.push(routeId)
    }

    expect(wrong).toEqual([])
  })

  it('covers the reviewed games in every Chinese locale', () => {
    for (const locale of chineseGameLocales) {
      const routeIds = chineseGameRouteIds[locale].filter((routeId) => getLocaleGameDescription(routeId, locale))

      expect(routeIds, locale).toEqual(chineseGameRouteIds[locale])
    }
  })

  it('keeps the Chinese copy in Chinese', () => {
    const wrong: string[] = []

    for (const locale of chineseGameLocales) {
      for (const routeId of chineseGameRouteIds[locale]) {
        const description = getLocaleGameDescription(routeId, locale) ?? ''
        const hasHangul = /[가-힯]/.test(description)
        const hasKana = /[぀-ゟ゠-ヿ]/.test(description)
        const hasHan = /[　-鿿]/.test(description)

        if (!hasHan) wrong.push(`${locale}:${routeId}`)
        if (hasHangul) wrong.push(`${locale}:${routeId}`)
        if (hasKana) wrong.push(`${locale}:${routeId}`)
        if (description.trim().length < 40) wrong.push(`${locale}:${routeId}`)
        if (!/浏览器|瀏覽器/.test(description)) wrong.push(`${locale}:${routeId}`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps the Traditional Chinese copy free of Simplified characters', () => {
    const wrong: string[] = []

    for (const routeId of chineseGameRouteIds['zh-TW']) {
      const description = getLocaleGameDescription(routeId, 'zh-TW') ?? ''
      const simplified = [...new Set(description.split(''))].filter((character) => simplifiedCharacters.includes(character))

      if (simplified.length > 0) wrong.push(`${routeId}:${simplified.join('')}`)
    }

    expect(wrong).toEqual([])
  })

  it('keeps the copy in the script of its locale', () => {
    const wrong: string[] = []

    for (const locale of translatedGameLocales) {
      for (const routeId of routeIdsFor(locale)) {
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

    for (const locale of translatedGameLocales) {
      for (const routeId of routeIdsFor(locale)) {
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

    for (const locale of translatedGameLocales) {
      for (const routeId of routeIdsFor(locale)) {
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
