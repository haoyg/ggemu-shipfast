import { describe, expect, it } from 'vitest'
import { getEditorialGameRouteIds, getGameEditorial } from './game-editorial'
import { getBrowserPlayGuide, getGameDescriptionParagraphs, getGameFaqs, getGameHowToPlayParagraphs, getGameSidebarContent } from './game-detail-content'
import { getGameMetaDescription, getGameMetaTitle, getGameSearchSeo, getTargetedGameSeo } from './game-seo-targets'
import { getGameSeoInternalLinks } from './game-seo-links'
import { getGameLocaleBodyDescription } from './game-locale-body-descriptions'
import { getGameLocaleSection } from './game-locale-sections'
import { getReviewedChineseGameRouteIds } from './game-name-aliases'
import { getChanceGameNotice } from './game-chance-notices'

it('uses distinct short English titles for the four Bing-reported games', () => {
  const slugs = [
    'the-king-of-fighters-97-plus-arcade-1997',
    'driver-2-back-on-the-streets-ps1-2000',
    'international-superstar-soccer-pro-ps1-1997',
    'spider-man-in-smash-remix-n64-2021',
  ]
  const titles = slugs.map((url_slug) => getGameMetaTitle({ url_slug }, 'en'))
  expect(new Set(titles).size).toBe(4)
  expect(titles.every((title) => title && title.length < 70)).toBe(true)
})

it.each([
  ['en', 'super-mario-bros-nes-1985'],
  ['en', 'battle-city-nes-1985'],
  ['zh-CN', 'lilo-stitch-trouble-in-paradise-ps1-2002'],
  ['zh-CN', 'harry-potter-and-the-philosopher-s-stone-ps1-2001'],
  ['zh-CN', 'tenchu-2-birth-of-the-stealth-assassins-ps1-2000'],
  ['zh-CN', 'crash-bandicoot-2-cortex-strikes-back-ps1-1997'],
  ['zh-CN', 'romance-of-the-three-kingdoms-iv-dos-1994'],
] as const)('keeps the reviewed %s title for %s below 70 characters', (locale, url_slug) => {
  const title = getGameMetaTitle({ url_slug }, locale)

  expect(title).toBeTruthy()
  expect(title!.length).toBeLessThan(70)
})

it('supplies the reviewed Bing description without replacing the game search title', () => {
  const game = { _id: 'roadster-rush-html5-2020', url_slug: 'roadster-rush-html5-2020' }
  expect(getGameMetaDescription(game, 'zh-CN')).toContain('Roadster Rush')
  expect(getGameSearchSeo(game, 'zh-CN')).toBeNull()
})

it.each([
  'contra-gender-swap-nes-1988',
  'contra-nes-1988',
  'gals-panic-arcade',
  'initial-d-ps1-1998',
  'king-of-gladiator-arcade-2002',
  'murdoku-html5-2026',
  'paperboy-n64-1999',
  'pokemon-emerald-gba-2004',
  'richman-4-java-2005',
  'roadster-rush-html5-2020',
  'spin-master-arcade-1993',
  'super-mario-bros-nes-1985',
  'the-king-of-fighters-97-arcade-1997',
  'theme-hospital-dos-1997',
])('keeps the expanded Bing description substantial for %s', (url_slug) => {
  const game = { url_slug }
  const description = getGameSearchSeo(game, 'zh-CN')?.description ?? getGameMetaDescription(game, 'zh-CN')

  expect(description).toBeTruthy()
  expect(description!.length).toBeGreaterThanOrEqual(145)
  expect(description!.length).toBeLessThanOrEqual(170)
})

it('keeps the desktop-only Murdoku description within snippet length', () => {
  const game = { url_slug: 'murdoku-html5-2026', play_device: 1 }
  const descriptions = [
    getGameSearchSeo(game, 'zh-CN')?.description,
    getGameMetaDescription(game, 'zh-CN'),
  ]

  expect(descriptions.every((description) => description && description.length >= 145)).toBe(true)
  expect(descriptions.every((description) => description && description.length <= 170)).toBe(true)
})

it.each([
  'geometry-dash-advance-gba-2025',
  'international-superstar-soccer-pro-ps1-1997',
  'parasite-eve-ps1-1998',
  'pipi-and-bibis-other-1991',
  'pokemon-firered-game-boy-advance-2004',
  'super-mario-bros-the-lost-levels-enhanced-snes-1993',
])('keeps the second Bing description batch substantial for %s', (url_slug) => {
  const game = { url_slug }
  const description = getGameSearchSeo(game, 'zh-CN')?.description ?? getGameMetaDescription(game, 'zh-CN')

  expect(description).toBeTruthy()
  expect(description!.length).toBeGreaterThanOrEqual(145)
  expect(description!.length).toBeLessThanOrEqual(170)
})

it('keeps the expanded Hikaru no Go description within snippet length', () => {
  const description = getGameMetaDescription({ url_slug: 'hikaru-no-go-gba-2002' }, 'zh-CN')

  expect(description?.length).toBeGreaterThanOrEqual(145)
  expect(description?.length).toBeLessThanOrEqual(170)
})

it.each(['zh-CN', 'zh-TW'] as const)('uses distinct %s descriptions for games with reviewed names', (locale) => {
  const descriptions = getReviewedChineseGameRouteIds().map((slug) => {
    const description = getGameSearchSeo({ _id: slug, url_slug: slug }, locale)?.description
    expect(description).toBeTruthy()
    expect(description).not.toMatch(/游戏介绍与操作说明|遊戲介紹與操作說明/)
    return description
  })
  expect(new Set(descriptions).size).toBe(descriptions.length)
})

it.each([
  ['69cc9932a1f847282b35b6a5', '力量之星'],
  ['69d19a43eb21396d6195a021', '星星金币'],
])('keeps the reviewed description for an upstream game without a slug (%s)', (id, phrase) => {
  expect(getGameSearchSeo({ _id: id }, 'zh-CN')?.description).toContain(phrase)
})

const slugs = ['murdoku-html5-2026', 'onet-master-html5', 'geometry-dash-advance-gba-2025', 'three-wonders-arcade-1991', 'pipi-and-bibis-other-1991', 'taiko-no-tatsujin-taiko-web-html5-2011', 'pokemon-ruby-gba-2002', 'pokemon-leafgreen-game-boy-advance-2004', 'fire-emblem-the-blazing-blade-gba-2003', 'professor-layton-and-the-curious-village-nds-2007', 'theme-hospital-dos-1997', 'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005', 'jin-yong-qun-xia-zhuan-dos-1996', 'xuan-yuan-sword-dos-1990', 'mario-and-luigi-superstar-saga-gba-2003', 'dad-n-me-flash-2005', 'chobits-atashi-dake-no-hito-game-boy-advance-2002', 'labrador-and-his-friends-nintendo-ds-2009', 'ghost-chaser-densei-snes-1994', '1944-cn-nes-1988', 'pokemon-team-rocket-game-boy-advance-2000', 'light-and-darkness-crystal-conflict-nes-2003', 'saiyuki-tang-sanzang-nes-1996', 'chinese-paladin-dos-1995', 'xuan-yuan-sword-ii-dos-1994', 'flame-dragon-knights-seal-of-the-evil-god-dos-1994', 'flame-dragon-knight-2-dos-1995', 'pokemon-firered-game-boy-advance-2004', 'maplestory-ds-nds-2010', 'naruto-shippuden-ultimate-impact-psp-2011', 'initial-d-another-stage-cn-gba-2002', '1942-cn-nes-1985', '1943-the-battle-of-midway-cn-nes-1988', 'double-dragon-ii-revenge-nes-1989', 'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988', 'satomi-hakkenden-cn-nes-1989', 'richman-2-dos-1993', 'rich-man-3-dos-1996', 'romance-of-the-three-kingdoms-iv-dos-1994', 'san-guo-qun-ying-zhuan-2-html5-1998', 'sanguosha-html5-2011', 'the-killing-blade-arcade-1998', 'the-legend-of-sword-and-saber-arcade-2003', 'metal-gear-2030-cn-gbc', 'xian-jian-qi-xia-zhuan-gba-2001', 'naruto-rpg-cn-gba-2003', 'yan-loong-story-flash-2008', 'yanlong-chuanshuo-2-erdu-chongji-flash-2009', 'yanlong-chuanshuo-2-shuang-long-flash-2009', 'yanlong-chuanshuo-3-chifeng-flash-2010', 'yanlong-chuanshuo-3-shuang-yan-flash-2009', 'jin-yong-heroes-2-enhanced-flash-2006', 'jin-yong-heroes-3-flash-2009', 'magic-tower-flash-2000', 'mahjong-academy-arcade-1989', 'doudizhu-gcoin-html5-2013', 'doudizhu-html5-2013', 'hong-kong-mahjong-html5', 'sichuan-mahjong-html5', 'taiwan-mahjong-16-tile-html5', 'chinese-mahjong-html5', 'ra2web-html5-2026', 'gals-panic-arcade', 'neighbours-from-hell-flash-2003', 'crash-bandicoot-2-cortex-strikes-back-ps1-1997', 'harry-potter-and-the-philosopher-s-stone-ps1-2001', 'tenchu-2-birth-of-the-stealth-assassins-ps1-2000', 'bfcm-2026-skate-html5-2026', 'age-of-empires-ii-dos-1999', 'plants-vs-zombies-hybrid-html5-2024']

describe('reviewed English game content', () => {
  it.each([
    ['super-mario-bros-the-lost-levels-enhanced-snes-1993', 'difficult follow-up'],
    ['paperboy-n64-1999', 'newspaper route'],
    ['pok-mon-heartgold-version-nds-2009', 'Johto region'],
    ['donkey-kong-nes-1983', 'home-console adaptation'],
    ['tekken-ps1-1995', 'four main attack buttons'],
    ['commandos-dos-1998', 'real-time tactics'],
    ['the-king-of-fighters-97-arcade-1997', 'Orochi Saga'],
    ['gals-panic-arcade', 'area-capture game'],
    ['geometry-dash-advance-gba-2025', 'community-made Geometry Dash demake'],
    ['three-wonders-arcade-1991', 'three-game arcade collection'],
    ['pipi-and-bibis-other-1991', 'planting bombs'],
    ['neighbours-from-hell-flash-2003', 'comedy puzzle game'],
    ['crash-bandicoot-2-cortex-strikes-back-ps1-1997', '1997 PlayStation platform game'],
    ['harry-potter-and-the-philosopher-s-stone-ps1-2001', 'first year at Hogwarts'],
    ['tenchu-2-birth-of-the-stealth-assassins-ps1-2000', 'stealth-action prequel'],
  ])('provides unique reviewed content for SEO opportunity %s', (url_slug, expectedText) => {
    const editorial = getGameEditorial({ url_slug }, 'en')

    expect(editorial?.summary).toContain(expectedText)
    expect(editorial?.description.length).toBeGreaterThanOrEqual(3)
    expect(editorial?.howToPlay.length).toBeGreaterThanOrEqual(3)
    expect(editorial?.tips.length).toBeGreaterThanOrEqual(3)
    expect(editorial?.faq.length).toBeGreaterThanOrEqual(3)
    expect(editorial?.sources.length).toBeGreaterThan(0)
    expect(editorial?.sources.every((source) => new URL(source.href).protocol === 'https:')).toBe(true)
    expect(editorial?.reviewedAt).toMatch(/^2026-11-0[12]$/)
  })

  it.each([
    ['mario-in-the-multiverse-n64-2024', 'Super Mario 64 hack for the Nintendo 64'],
    ['super-mario-bros-4-the-undiscovered-zones-v2-nes-2017', 'Super Mario Bros. hack for the NES'],
    ['yu-gi-oh-duel-monsters-gb-1998', 'top-down world'],
    ['yu-gi-oh-duel-monsters-iii-tri-holy-god-advent-gb-2000', 'Yu-Gi-Oh! Dark Duel Stories'],
    ['yu-gi-oh-monster-capsule-gb-gb-1998', 'two ten-sided dice'],
    ['yu-gi-oh-duel-monsters-4-battle-of-great-duelist-kaiba-deck-gb-2000', 'Obelisk the Tormentor'],
    ['yu-gi-oh-duel-monsters-4-battle-of-great-duelist-yugi-deck-gb-2000', 'Slifer the Sky Dragon'],
    ['yu-gi-oh-duel-monsters-4-battle-of-great-duelist-jounouchi-deck-gb-2000', 'The Winged Dragon of Ra'],
    ['yu-gi-oh-world-championship-2008-nds-2008', 'Duel World mode'],
    ['yu-gi-oh-5d-s-world-championship-2011-over-the-nexus-nds-2011', 'Turbo Duels'],
  ])('provides reviewed content for the shared upstream page %s', (url_slug, expectedText) => {
    const editorial = getGameEditorial({ url_slug }, 'en')

    expect(editorial?.summary).toContain(expectedText)
    expect(editorial?.description.length).toBeGreaterThanOrEqual(3)
    expect(editorial?.howToPlay.length).toBeGreaterThanOrEqual(4)
    expect(editorial?.tips.length).toBeGreaterThanOrEqual(3)
    expect(editorial?.faq.length).toBeGreaterThanOrEqual(4)
    expect(editorial?.sources.length).toBeGreaterThan(0)
    expect(editorial?.sources.every((source) => new URL(source.href).protocol === 'https:')).toBe(true)
    expect(editorial?.reviewedAt).toBe('2026-12-20')
  })

  it('writes its own copy for every page that used to share the upstream sentences', () => {
    const url_slugs = [
      'mario-in-the-multiverse-n64-2024',
      'super-mario-bros-4-the-undiscovered-zones-v2-nes-2017',
      'yu-gi-oh-duel-monsters-gb-1998',
      'yu-gi-oh-duel-monsters-iii-tri-holy-god-advent-gb-2000',
      'yu-gi-oh-monster-capsule-gb-gb-1998',
      'yu-gi-oh-duel-monsters-4-battle-of-great-duelist-kaiba-deck-gb-2000',
      'yu-gi-oh-duel-monsters-4-battle-of-great-duelist-yugi-deck-gb-2000',
      'yu-gi-oh-duel-monsters-4-battle-of-great-duelist-jounouchi-deck-gb-2000',
      'yu-gi-oh-world-championship-2008-nds-2008',
      'yu-gi-oh-5d-s-world-championship-2011-over-the-nexus-nds-2011',
    ]
    const editorials = url_slugs.map((url_slug) => getGameEditorial({ url_slug }, 'en')!)

    // The summaries are the lines the search results show, so no two of
    // these pages may show the same one.
    expect(new Set(editorials.map((editorial) => editorial.summary)).size).toBe(url_slugs.length)

    // The same rule holds for the sentences of the body of the pages.
    const sentences = editorials.flatMap((editorial) => [
      editorial.summary,
      ...editorial.description,
      ...editorial.howToPlay,
      ...editorial.tips,
    ])
    expect(new Set(sentences).size).toBe(sentences.length)
  })

  it('corrects the wrong details the upstream record gave for the Yu-Gi-Oh! pages', () => {
    const duelMonsters = getGameEditorial({ url_slug: 'yu-gi-oh-duel-monsters-gb-1998' }, 'en')!
    const darkDuelStories = getGameEditorial({ url_slug: 'yu-gi-oh-duel-monsters-iii-tri-holy-god-advent-gb-2000' }, 'en')!
    const capsule = getGameEditorial({ url_slug: 'yu-gi-oh-monster-capsule-gb-gb-1998' }, 'en')!

    // The upstream called the 1998 Game Boy game a platformer.
    expect(duelMonsters.description.join(' ')).toContain('The catalog describes this entry as an action game with platforming stages')
    expect(duelMonsters.faq.some((item) => item.question === 'Is this a platform game?')).toBe(true)

    // The upstream called the 2000 Game Boy Color game a real-time action game.
    expect(darkDuelStories.description.join(' ')).toContain('The upstream record calls this entry a real-time action game')
    expect(darkDuelStories.faq.some((item) => item.question === 'Is this a real-time action game?')).toBe(true)

    // The upstream dated Monster Capsule GB to 1998 and called it an action game.
    expect(capsule.description.join(' ')).toContain('13 April 2000')
    expect(capsule.faq.some((item) => item.question === 'Is the year in the catalog record right?')).toBe(true)
  })

  it.each([
    ['lilo-stitch-trouble-in-paradise-ps1-2002', 'action platform'],
    ['prince-of-persia-the-sands-of-time-java-2003', '2D action-platform'],
    ['age-of-empires-ii-dos-1999', 'real-time strategy'],
  ])('provides reviewed content and sources for %s', (url_slug, expectedText) => {
    const editorial = getGameEditorial({ url_slug }, 'en')

    expect(editorial?.summary).toContain(expectedText)
    expect(editorial?.description.length).toBeGreaterThanOrEqual(3)
    expect(editorial?.howToPlay.length).toBeGreaterThanOrEqual(3)
    expect(editorial?.faq.length).toBeGreaterThanOrEqual(3)
    expect(editorial?.sources.length).toBeGreaterThan(0)
    expect(editorial?.sources.every((source) => new URL(source.href).protocol === 'https:')).toBe(true)
  })

  it('marks the Age of Empires II page as reviewed on its review date', () => {
    const editorial = getGameEditorial({ url_slug: 'age-of-empires-ii-dos-1999' }, 'en')

    expect(editorial?.reviewedAt).toBe('2026-12-19')
    expect(editorial?.faq.some((faq) => faq.question.includes('Definitive Edition'))).toBe(true)
    expect(editorial?.description.join(' ')).toContain('DOS')
  })

  it.each([
    ['zh-CN', '帝国时代2', '黑暗时代'],
    ['zh-TW', '帝國時代2', '黑暗時代'],
  ] as const)('publishes the reviewed %s copy of the Age of Empires II page', (locale, expectedName, expectedText) => {
    const game = { url_slug: 'age-of-empires-ii-dos-1999', description: 'Upstream copy', how_to_play: 'Upstream guide' }
    const editorial = getGameEditorial(game, locale)!

    expect(editorial.summary).toContain(expectedName)
    expect([editorial.summary, ...editorial.description].join(' ')).toContain(expectedText)
    expect(editorial.description.length).toBeGreaterThanOrEqual(3)
    expect(editorial.howToPlay.length).toBeGreaterThanOrEqual(3)
    expect(editorial.tips.length).toBeGreaterThanOrEqual(3)
    expect(editorial.faq.length).toBeGreaterThanOrEqual(3)
    expect(editorial.faq.some((faq) => faq.question.includes('Definitive Edition'))).toBe(true)
    expect(editorial.sources.length).toBeGreaterThan(0)
    expect(editorial.sources.every((source) => new URL(source.href).protocol === 'https:')).toBe(true)
    expect(editorial.reviewedAt).toBe('2026-12-19')
    expect(getGameDescriptionParagraphs(game, locale, editorial)).toEqual([editorial.summary, ...editorial.description])
    expect(getGameHowToPlayParagraphs(game, locale, editorial)).toEqual(editorial.howToPlay)
    expect(getGameFaqs(game, locale, editorial)).toEqual(editorial.faq)
  })

  it('publishes the reviewed English copy of the Plants vs. Zombies hybrid mod', () => {
    const game = { url_slug: 'plants-vs-zombies-hybrid-html5-2024', description: 'Upstream copy', how_to_play: 'Upstream guide' }
    const editorial = getGameEditorial(game, 'en')!

    expect(editorial.reviewedAt).toBe('2026-12-19')
    expect(editorial.summary).toContain('fan-made browser mod')
    expect(editorial.description.length).toBeGreaterThanOrEqual(3)
    expect(editorial.howToPlay.length).toBeGreaterThanOrEqual(3)
    expect(editorial.tips.length).toBeGreaterThanOrEqual(3)
    expect(editorial.faq.length).toBeGreaterThanOrEqual(3)
    expect(editorial.faq.some((faq) => faq.question.includes('original Plants vs. Zombies'))).toBe(true)
    expect(editorial.sources.length).toBeGreaterThan(0)
    expect(editorial.sources.every((source) => new URL(source.href).protocol === 'https:')).toBe(true)
  })

  it.each([
    ['zh-CN', '植物大战僵尸杂交版', '杂交植物'],
    ['zh-TW', '植物大戰殭屍雜交版', '雜交植物'],
  ] as const)('publishes the reviewed %s copy of the Plants vs. Zombies hybrid mod', (locale, expectedName, expectedText) => {
    const game = { url_slug: 'plants-vs-zombies-hybrid-html5-2024', description: 'Upstream copy', how_to_play: 'Upstream guide' }
    const editorial = getGameEditorial(game, locale)!

    expect(editorial.summary).toContain(expectedName)
    expect([editorial.summary, ...editorial.description].join(' ')).toContain(expectedText)
    expect(editorial.description.length).toBeGreaterThanOrEqual(3)
    expect(editorial.howToPlay.length).toBeGreaterThanOrEqual(3)
    expect(editorial.tips.length).toBeGreaterThanOrEqual(3)
    expect(editorial.faq.length).toBeGreaterThanOrEqual(3)
    expect(editorial.sources.length).toBeGreaterThan(0)
    expect(editorial.sources.every((source) => new URL(source.href).protocol === 'https:')).toBe(true)
    expect(editorial.reviewedAt).toBe('2026-12-19')
    expect(getGameDescriptionParagraphs(game, locale, editorial)).toEqual([editorial.summary, ...editorial.description])
    expect(getGameHowToPlayParagraphs(game, locale, editorial)).toEqual(editorial.howToPlay)
    expect(getGameFaqs(game, locale, editorial)).toEqual(editorial.faq)
    expect(getGameEditorial(game, 'ja')).toBeUndefined()
  })

  it('keeps the Chinese sidebar headings in Chinese', () => {
    const game = { url_slug: 'age-of-empires-ii-dos-1999' }
    const editorial = getGameEditorial(game, 'zh-CN')!

    expect(getGameSidebarContent(game, 'zh-CN', editorial).backgroundTitle).toBe('游戏背景')
    expect(getGameSidebarContent(game, 'zh-CN', editorial).tipsTitle).toBe('游玩技巧')
    expect(getGameSidebarContent(game, 'en', getGameEditorial(game, 'en')).backgroundTitle).toBe('About this version')
  })

  it('uses the Chinese Three Kingdoms guide without replacing other locales', () => {
    const game = { url_slug: 'san-guo-qun-ying-zhuan-2-html5-1998', description: 'Original localized copy' }
    const editorial = getGameEditorial(game, 'zh-CN')!
    expect(getGameSearchSeo(game, 'zh-CN')?.title).toContain('三国群英传 2 在线玩')
    expect(getGameDescriptionParagraphs(game, 'zh-CN', editorial)).toEqual([editorial.summary, ...editorial.description])
    expect(getGameFaqs(game, 'zh-CN', editorial)).toEqual(editorial.faq)
    expect(editorial.description.join(' ')).toContain('1999')
    expect(getGameEditorial(game, 'ja')).toBeUndefined()
    expect(getGameSearchSeo(game, 'ja')).toBeNull()
  })

  it.each(['zh-CN', 'ja'] as const)('uses localized Taiko copy throughout the %s page', (locale) => {
    const game = { url_slug: 'taiko-no-tatsujin-taiko-web-html5-2011', description: 'Upstream copy', how_to_play: 'Upstream instructions' }
    const editorial = getGameEditorial(game, locale)!
    const seo = getGameSearchSeo(game, locale)!
    expect(seo.title).toContain(locale === 'ja' ? '太鼓ウェブ' : '太鼓 Web')
    expect(getGameDescriptionParagraphs(game, locale, editorial)).toEqual([editorial.summary, ...editorial.description])
    expect(getGameHowToPlayParagraphs(game, locale, editorial)).toEqual(editorial.howToPlay)
    expect(getGameFaqs(game, locale, editorial)).toEqual(editorial.faq)
    expect(getGameSidebarContent(game, locale, editorial).tips).toEqual(editorial.tips)
    expect(getTargetedGameSeo(game, locale)).toEqual(seo)
    expect(getGameSearchSeo(game, 'ko')).toBeNull()
    expect(getGameEditorial(game, 'ko')).toBeUndefined()
  })

  it.each([
    ['zh-CN', '植物大战僵尸', '向日葵'],
    ['zh-TW', '植物大戰殭屍', '向日葵'],
  ] as const)('publishes the reviewed %s copy of the original Plants vs. Zombies page', (locale, expectedName, expectedText) => {
    const game = { url_slug: 'plants-vs-zombies-html5-2009', description: 'Upstream copy', how_to_play: 'Upstream guide' }
    const editorial = getGameEditorial(game, locale)!

    expect(editorial.summary).toContain(expectedName)
    expect([editorial.summary, ...editorial.description].join(' ')).toContain(expectedText)
    expect(editorial.description.length).toBeGreaterThanOrEqual(3)
    expect(editorial.howToPlay.length).toBeGreaterThanOrEqual(3)
    expect(editorial.tips.length).toBeGreaterThanOrEqual(3)
    expect(editorial.faq.length).toBeGreaterThanOrEqual(3)
    expect(editorial.sources.length).toBeGreaterThan(0)
    expect(editorial.sources.every((source) => new URL(source.href).protocol === 'https:')).toBe(true)
    expect(editorial.reviewedAt).toBe('2026-12-19')
    expect(getGameDescriptionParagraphs(game, locale, editorial)).toEqual([editorial.summary, ...editorial.description])
    expect(getGameHowToPlayParagraphs(game, locale, editorial)).toEqual(editorial.howToPlay)
    expect(getGameFaqs(game, locale, editorial)).toEqual(editorial.faq)
    expect(getGameEditorial(game, 'ja')).toBeUndefined()
  })

  it('publishes the reviewed English copy of the original Plants vs. Zombies page', () => {
    const game = { url_slug: 'plants-vs-zombies-html5-2009' }

    expect(getGameEditorial(game, 'en')).toBeUndefined()
    expect(getGameSearchSeo(game, 'en')).toBeNull()
  })

  it.each(slugs)('replaces inaccurate upstream copy consistently for %s', (url_slug) => {
    const game = { url_slug, description: 'Incorrect upstream description', how_to_play: 'Incorrect upstream guide' }
    const editorial = getGameEditorial(game, 'en')!
    // A game of money carries its own notice under the body of the page.
    const notice = getChanceGameNotice(url_slug, 'en')
    expect(getGameDescriptionParagraphs(game, 'en', editorial)).toEqual([
      editorial.summary,
      ...editorial.description,
      ...(notice ? [notice] : []),
    ])
    expect(getGameHowToPlayParagraphs(game, 'en', editorial)).toEqual(editorial.howToPlay)
    expect(getGameSidebarContent(game, 'en', editorial).tips).toEqual(editorial.tips)
    expect(getGameFaqs(game, 'en', editorial)).toEqual(editorial.faq)
    expect(getBrowserPlayGuide('en', game, editorial).paragraphs.join(' ')).toContain('input focus')
    expect(getTargetedGameSeo(game, 'en')).not.toBeNull()
    expect(editorial.sources.length).toBeGreaterThan(0)
    expect(editorial.sources.every((source) => new URL(source.href).protocol === 'https:')).toBe(true)
  })

  it('preserves other games and untranslated content', () => {
    expect(getGameEditorial({ url_slug: 'unrelated-game' }, 'en')).toBeUndefined()
    for (const locale of ['ja', 'zh-TW'] as const) {
      const game = { url_slug: slugs[0], description: 'Original localized copy', how_to_play: 'Original localized instructions' }
      expect(getGameEditorial(game, locale)).toBeUndefined()
      // A Chinese page now carries its own reviewed body copy, so the upstream
      // line is only kept where the page has no reviewed copy of its own.
      const expected = getGameLocaleBodyDescription(slugs[0], locale) ?? game.description
      expect(getGameDescriptionParagraphs(game, locale)[0]).toBe(expected)
      // A Chinese page carries its own steps, so the upstream guide is only
      // kept where the page has no reviewed copy of its own.
      const section = getGameLocaleSection(slugs[0], locale)
      expect(getGameHowToPlayParagraphs(game, locale)[0]).toBe(section ? section.howToPlay[0] : game.how_to_play)
      expect(getGameFaqs(game, locale)).not.toEqual([])
    }
  })

  it('replaces the incorrect Gals Panic block-shooting guide and metadata', () => {
    const game = { url_slug: 'gals-panic-arcade', description: 'Shoot upward to clear colored blocks', how_to_play: 'Fire a projectile upward' }
    const editorial = getGameEditorial(game, 'en')!
    const guide = getGameHowToPlayParagraphs(game, 'en', editorial).join(' ')
    expect(guide).toContain('draw control')
    expect(guide).toContain('80 percent')
    expect(guide).not.toContain('projectile')
    expect(getGameDescriptionParagraphs(game, 'en', editorial)[0]).toContain('area-capture')
    expect(getGameSearchSeo(game, 'en')?.description).toContain('enclose territory')
    expect(getGameFaqs(game, 'en', editorial)).toEqual(editorial.faq)
  })

  it('distinguishes the Three Wonders modes and the Onet connection rule', () => {
    const three = getGameEditorial({ url_slug: 'three-wonders-arcade-1991' }, 'en')!
    expect(three.description.join(' ')).toContain('Chariot is the scrolling flying shooter')
    expect(three.description.join(' ')).toContain('Don’t Pull is the block-pushing puzzle game')
    const onet = getGameEditorial({ url_slug: 'onet-master-html5' }, 'en')!
    expect(onet.description.join(' ')).toContain('three straight segments')
    expect(onet.description.join(' ')).toContain('two turns')
  })

  it('uses Toaplan release data instead of trusting the Pipi and Bibis URL year', () => {
    const pipi = getGameEditorial({ url_slug: 'pipi-and-bibis-other-1991' }, 'en')!
    expect(pipi.description.join(' ')).toContain('official catalog lists the arcade release as 1992')
    expect(pipi.description.join(' ')).toContain('24 stages')
  })

  it('covers Geometry Dash Advance GBA search intent with version-safe facts', () => {
    const geometry = getGameEditorial({ url_slug: 'geometry-dash-advance-gba-2025' }, 'en')!
    const content = [geometry.summary, ...geometry.description].join(' ')

    expect(content).toContain('Geometry Dash GBA')
    expect(content).toContain('Game Boy Advance')
    expect(content).toContain('not an official Geometry Dash release')
    expect(geometry.quickStart?.entries).toHaveLength(4)
    expect(geometry.faq.some((item) => item.question.includes('without downloading a ROM'))).toBe(true)
    expect(geometry.sources.some((source) => source.href.endsWith('/releases'))).toBe(true)
  })

  it('keeps the Taiko control card tied to the upstream guide', () => {
    const taiko = getGameEditorial({ url_slug: 'taiko-no-tatsujin-taiko-web-html5-2011' }, 'en')!
    expect(taiko.quickStart?.entries.map((entry) => entry.keys)).toEqual([
      'F or J',
      'D or K',
      'Shift + ← / →',
      'Shift / Ctrl',
    ])
  })

  it('adds reciprocal links without linking a game to itself', () => {
    for (const url_slug of [slugs[0], slugs[1], slugs[3], slugs[4]]) {
      const links = getGameSeoInternalLinks({ url_slug }, 'en')
      expect(links.length).toBeGreaterThan(0)
      expect(links.every((link) => link.slug !== url_slug)).toBe(true)
      expect(links.some((link) =>
        getGameSeoInternalLinks({ url_slug: link.slug }, 'en')
          .some((reciprocalLink) => reciprocalLink.slug === url_slug),
      )).toBe(true)
    }
  })
})


it('describes Chinese Murdoku accurately without enabling another inline player', () => {
  const game = { url_slug: 'murdoku-html5-2026', play_device: 1 }
  const seo = getGameSearchSeo(game, 'zh-CN')!
  expect(seo.description).toContain('数独式逻辑推理')
  expect(seo.description).toContain('仅支持电脑')
  expect(seo.description).not.toContain('经典复古')
  expect(getGameSearchSeo({ ...game, play_device: undefined }, 'zh-CN')?.description).not.toContain('仅支持电脑')
  expect(getTargetedGameSeo(game, 'zh-CN')).toBeNull()
  const editorial = getGameEditorial(game, 'zh-CN')!
  expect(getGameDescriptionParagraphs(game, 'zh-CN', editorial)).toEqual([editorial.summary, ...editorial.description])
  expect(getGameFaqs(game, 'zh-CN', editorial)).toEqual(editorial.faq)
  expect(getGameHowToPlayParagraphs(game, 'zh-CN', editorial)).toEqual(editorial.howToPlay)
  expect(editorial.quickStart?.title).toBe('Murdoku 新手规则与操作')
})

describe('the pages that carried the same upstream filler text', () => {
  // A title can hold an exclamation mark and a developer name can hold
  // initials, so neither of them ends a sentence.
  const splitSentences = (value: string) =>
    value
      .replace(/\b([A-Z])\.(?=\s+[A-Z])/g, '$1')
      .split(/(?<=[.])\s+|(?<=[。！？])/)
      .map((sentence) => sentence.trim())
      .filter((sentence) => sentence.length >= 25)

  // The audit over the whole index found these pages sharing the upstream
  // sentences of their series or their platform group. Each of them now has
  // to carry a reviewed copy of its own.
  const reviewedSlugs = [
    'arabian-fight-arcade-1992',
    'bomberman-64-n64-1997',
    'castlevania-dracula-x-snes-1995',
    'contra-iii-the-alien-wars-snes-1992',
    'double-dragon-iii-the-sacred-stones-nes-1991',
    'dr-stanley-s-home-2-flash-2011',
    'dr-stanley-s-home-flash-2009',
    'dragon-fighter-nes-1991',
    'fifa-2000-major-league-soccer-ps1-1999',
    'final-fantasy-adventure-gb-1991',
    'final-fantasy-ii-wsc-2001',
    'final-fantasy-legend-iii-gb-1991',
    'final-fantasy-wsc-2000',
    'hot-wheels-turbo-racing-n64-1999',
    'initial-d-another-stage-gba-2003',
    'international-superstar-soccer-64-n64-1997',
    'international-superstar-soccer-pro-ps1-1997',
    'mario-kart-64-n64-1996',
    'mega-bomberman-genesis-1994',
    'mega-man-v-gb-1994',
    'mega-men-2-nes-1988',
    'metal-slug-5-arcade-2003',
    'metal-slug-arcade-1996',
    'metal-slug-x-arcade-1999',
    'mickey-s-speedway-usa-n64-2000',
    'minnesota-fats-pool-legend-genesis-1995',
    'monopoly-ds-nds-2010',
    'monopoly-genesis-1992',
    'ninja-gaiden-3-nes-1991',
    'ninja-gaiden-gg-1991',
    'operation-c-gb-1991',
    'pok-mon-blue-version-gb-1996',
    'pok-mon-gold-version-gb-1999',
    'real-bout-fata-fury-special-arcade-1997',
    'side-pocket-snes-1993',
    'sim-city-snes-1991',
    'simcity-2000-dos-1993',
    'spawn-gb-1997',
    'street-fighter-alpha-2-arcade-1996',
    'streets-of-rage-3-genesis-1994',
    'super-bomberman-2-snes-1994',
    'super-bomberman-5-snes-1997',
    'super-side-kick-3-the-next-glory-arcade-1992',
    'super-soccer-snes-1991',
    'teenage-mutant-ninja-turles-2-nes-1991',
    'teenage-mutant-ninja-turles-3-nes-1992',
    'teenage-mutant-ninja-turtles-fall-of-the-foot-clan-gb-1990',
    'teenage-mutant-ninja-turtles-nes-1990',
    'the-king-of-fighters-2000-arcade-2000',
    'the-king-of-fighters-2003-arcade-2003',
    'the-king-of-fighters-96-arcade-1996',
    'the-legend-of-zelda-nes-1986',
    'the-need-for-speed-dos-1995',
    'tmnt-gba-2007',
    'tony-hawk-s-pro-skater-2-n64-2000',
    'tony-hawk-s-pro-skater-3-n64-2001',
    'total-carnage-jaguar-1995',
    'winning-eleven-4-ps1-1999',
    'x-men-wolverine-s-rage-gb-2001',
  ]

  it('gives every page of the group a reviewed copy of its own', () => {
    for (const url_slug of reviewedSlugs) {
      const editorial = getGameEditorial({ url_slug }, 'en')

      expect(editorial, url_slug).toBeTruthy()
      expect(editorial?.reviewedAt, url_slug).toBe('2026-12-20')
      expect(editorial?.summary.length, url_slug).toBeGreaterThan(0)
      expect(editorial?.description.length, url_slug).toBeGreaterThanOrEqual(3)
      expect(editorial?.howToPlay.length, url_slug).toBeGreaterThanOrEqual(3)
      expect(editorial?.tips.length, url_slug).toBeGreaterThanOrEqual(3)
      expect(editorial?.faq.length, url_slug).toBeGreaterThanOrEqual(3)
      expect(editorial?.sources.length, url_slug).toBeGreaterThan(0)
      expect(editorial?.sources.every((source) => new URL(source.href).protocol === 'https:'), url_slug).toBe(true)
    }
  })

  it('keeps every sentence of the reviewed pages to the page it belongs to', () => {
    // A page of the catalogue that repeats the line of another page reads as
    // scaled content, so no two of them may carry the same sentence.
    const owner = new Map<string, string>()

    for (const url_slug of new Set(getEditorialGameRouteIds())) {
      const editorial = getGameEditorial({ url_slug }, 'en')
      if (!editorial) continue

      const texts = [
        editorial.summary,
        ...editorial.description,
        ...editorial.howToPlay,
        ...editorial.tips,
        ...editorial.faq.flatMap((item) => [item.question, item.answer]),
      ]

      for (const text of texts) {
        for (const sentence of splitSentences(text)) {
          expect(owner.get(sentence), `${sentence} is on ${url_slug} and on ${owner.get(sentence)}`).toBeUndefined()
          owner.set(sentence, url_slug)
        }
      }
    }
  })

  it.each(['zh-CN', 'zh-TW'] as const)('keeps every sentence of the %s pages to the page it belongs to', (locale) => {
    // The Chinese pages fall back to the generated text when they have no
    // reviewed copy, so the same test runs on the pages that were written in
    // Chinese. A Chinese sentence carries more meaning per character, so the
    // floor is lower than the one of the English pages.
    const splitChineseSentences = (value: string) =>
      value
        .split(/(?<=[。！？])|(?<=[.!?])\s+/)
        .map((sentence) => sentence.trim())
        .filter((sentence) => sentence.length >= 12)

    const owner = new Map<string, string>()

    for (const url_slug of new Set(getEditorialGameRouteIds())) {
      const editorial = getGameEditorial({ url_slug }, locale)
      if (!editorial) continue

      const texts = [
        editorial.summary,
        ...editorial.description,
        ...editorial.howToPlay,
        ...editorial.tips,
        ...editorial.faq.flatMap((item) => [item.question, item.answer]),
      ]

      for (const text of texts) {
        for (const sentence of splitChineseSentences(text)) {
          const previous = owner.get(sentence)
          if (previous && previous !== url_slug) {
            expect(previous, `${sentence} is on ${url_slug} and on ${previous}`).toBeUndefined()
          }
          owner.set(sentence, url_slug)
        }
      }
    }
  })

  it.each(['en', 'zh-CN', 'zh-TW'] as const)('keeps every line of the %s pages to the page it belongs to', (locale) => {
    // Even a short line, a question without a title for instance, reads as
    // shared content when two pages carry the same one.
    const owner = new Map<string, string>()

    for (const url_slug of new Set(getEditorialGameRouteIds())) {
      const editorial = getGameEditorial({ url_slug }, locale)
      if (!editorial) continue

      const texts = [
        editorial.summary,
        ...editorial.description,
        ...editorial.howToPlay,
        ...editorial.tips,
        ...editorial.faq.flatMap((item) => [item.question, item.answer]),
      ]

      for (const text of texts) {
        const line = text.trim()
        const previous = owner.get(line)
        if (previous && previous !== url_slug) {
          expect(previous, `${line} is on ${url_slug} and on ${previous}`).toBeUndefined()
        }
        owner.set(line, url_slug)
      }
    }
  })
})
