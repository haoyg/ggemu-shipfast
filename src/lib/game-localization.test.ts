import { describe, expect, it } from 'vitest'

import { isTextSuitableForLocale, localizePublicGame } from './game-localization'
import { resolveChineseGameSearchQuery } from './game-name-aliases'

describe('localizePublicGame', () => {
  it('adds reviewed Chinese names without changing the English game name', () => {
    const game = { url_slug: 'contra-nes-1988', name: 'Contra' }

    expect(localizePublicGame(game, 'zh-CN').name).toBe('魂斗罗（Contra）')
    expect(localizePublicGame(game, 'zh-TW').name).toBe('魂斗羅（Contra）')
    expect(localizePublicGame(game, 'en').name).toBe('Contra')
  })

  it('localizes a reviewed game that only has an upstream database id', () => {
    const game = { _id: '69cc9932a1f847282b35b6a5', name: 'Super Mario 64' }

    expect(localizePublicGame(game, 'zh-CN').name).toBe('超级马里奥 64（Super Mario 64）')
    expect(localizePublicGame(game, 'en').name).toBe('Super Mario 64')
  })

  it('maps exact Chinese aliases to upstream English search terms', () => {
    expect(resolveChineseGameSearchQuery('魂斗罗', 'zh-CN')).toBe('Contra')
    expect(resolveChineseGameSearchQuery('口袋妖怪绿宝石', 'zh-CN')).toBe('Pokémon Emerald')
    expect(resolveChineseGameSearchQuery('Contra', 'en')).toBe('Contra')
    expect(resolveChineseGameSearchQuery('未知游戏', 'zh-CN')).toBe('未知游戏')
  })

  it('maps the Chinese search terms of a browser title that is not in the Chinese index yet', () => {
    expect(resolveChineseGameSearchQuery('BFCM 2026 滑板', 'zh-CN')).toBe('BFCM 2026 Skate')
    expect(resolveChineseGameSearchQuery('黑五滑板游戏', 'zh-CN')).toBe('BFCM 2026 Skate')
  })

  it('maps the Chinese search terms of a strategy title to the spelling the upstream catalog knows', () => {
    expect(resolveChineseGameSearchQuery('帝国时代2', 'zh-CN')).toBe('Age of Empires 2')
    expect(resolveChineseGameSearchQuery('帝國時代2', 'zh-TW')).toBe('Age of Empires 2')
    expect(resolveChineseGameSearchQuery('AOE2', 'zh-CN')).toBe('Age of Empires 2')
  })

  it('shows the retail name of the strategy title on the Chinese pages', () => {
    const game = { url_slug: 'age-of-empires-ii-dos-1999', name: 'Age of Empires 2' }

    expect(localizePublicGame(game, 'zh-CN').name).toBe('帝国时代2（Age of Empires II）')
    expect(localizePublicGame(game, 'zh-TW').name).toBe('帝國時代2（Age of Empires II）')
  })

  it('uses the retail name of a strategy title and normalizes its developer', () => {
    const game = localizePublicGame({
      url_slug: 'age-of-empires-ii-dos-1999',
      name: 'Age of Empires 2',
      developer: 'ENSEMBLE STUDIOS',
      released_year: '1999',
    }, 'en')

    expect(game.name).toBe('Age of Empires II')
    expect(game.developer).toBe('Ensemble Studios')
    expect(game.released_year).toBe('1999')
  })

  it('names the Plants vs. Zombies hybrid mod in every language', () => {
    const game = { url_slug: 'plants-vs-zombies-hybrid-html5-2024', name: '植物大战僵尸杂交版' }

    expect(localizePublicGame(game, 'zh-CN').name).toBe('植物大战僵尸杂交版（Plants vs. Zombies Hybrid Edition）')
    expect(localizePublicGame(game, 'zh-TW').name).toBe('植物大戰殭屍雜交版（Plants vs. Zombies Hybrid Edition）')
    expect(localizePublicGame(game, 'en').name).toBe('Plants vs. Zombies Hybrid Edition')
    expect(localizePublicGame(game, 'ja').name).toBe('Plants vs. Zombies Hybrid Edition')
  })

  it('maps the Chinese search terms of the hybrid mod to the spelling the upstream catalog knows', () => {
    expect(resolveChineseGameSearchQuery('杂交版', 'zh-CN')).toBe('Plants vs Zombies Hybrid')
    expect(resolveChineseGameSearchQuery('PVZ杂交版', 'zh-CN')).toBe('Plants vs Zombies Hybrid')
    expect(resolveChineseGameSearchQuery('瘋狂戴夫', 'zh-TW')).toBe('Plants vs Zombies Hybrid')
  })

  it('maps the Chinese search terms of the original Plants vs. Zombies page', () => {
    expect(resolveChineseGameSearchQuery('植物大战僵尸', 'zh-CN')).toBe('Plants VS Zombies')
    expect(resolveChineseGameSearchQuery('PvZ', 'zh-CN')).toBe('Plants VS Zombies')
    expect(localizePublicGame({ url_slug: 'plants-vs-zombies-html5-2009', name: 'Plants VS Zombies' }, 'zh-CN').name)
      .toBe('植物大战僵尸（Plants vs. Zombies）')
    expect(localizePublicGame({ url_slug: 'plants-vs-zombies-html5-2009', name: 'Plants VS Zombies' }, 'zh-TW').name)
      .toBe('植物大戰殭屍（Plants vs. Zombies）')
    expect(localizePublicGame({ url_slug: 'plants-vs-zombies-html5-2009', name: 'Plants VS Zombies' }, 'en').name)
      .toBe('Plants vs. Zombies')
  })
  it('uses a reviewed English title override across the game object', () => {
    const game = localizePublicGame({
      url_slug: 'pokemon-emerald-gba-2004',
      name: '宝可梦绿宝石',
      description: 'An enhanced version of Pokémon Ruby and Sapphire.',
      how_to_play: 'Explore Hoenn and collect eight Gym Badges.',
      keywords: '宝可梦, Pokémon Emerald',
    }, 'en')

    expect(game.name).toBe('Pokémon Emerald')
    expect(game.description).toContain('Pokémon Ruby')
    expect(game.how_to_play).toContain('Explore Hoenn')
    expect(game.keywords).toBe('宝可梦, Pokémon Emerald')
  })

  it.each([
    ['chinese-paladin-dos-1995', 'The Legend of Sword and Fairy'],
    ['san-guo-qun-ying-zhuan-2-html5-1998', 'Heroes of the Three Kingdoms 2'],
    ['sanguosha-html5-2011', 'Sanguosha'],
    ['romance-of-the-three-kingdoms-iv-dos-1994', 'Romance of the Three Kingdoms IV: Wall of Fire'],
    ['the-legend-of-sword-and-saber-arcade-2003', 'The Gladiator'],
    ['ra2web-html5-2026', 'RA2WEB'],
    ['rich-man-3-dos-1996', 'Richman 3'],
    ['richman-2-dos-1993', 'Richman 2'],
    ['mahjong-academy-arcade-1989', 'Mahjong Academy'],
    ['1942-cn-nes-1985', '1942 — Chinese Translation'],
    ['1943-the-battle-of-midway-cn-nes-1988', '1943: The Battle of Midway — Chinese Translation'],
    ['double-dragon-ii-revenge-nes-1989', 'Double Dragon II: The Revenge — Chinese Translation'],
    [
      'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988',
      'Saint Seiya: Ougon Densetsu Kanketsu Hen — Chinese Translation',
    ],
    ['satomi-hakkenden-cn-nes-1989', 'Satomi Hakkenden — Chinese Translation'],
    ['pokemon-ruby-gba-2002', 'Pokémon Ruby'],
    ['fire-emblem-the-blazing-blade-gba-2003', 'Fire Emblem: The Blazing Blade'],
    ['professor-layton-and-the-curious-village-nds-2007', 'Professor Layton and the Curious Village'],
    ['mario-and-luigi-superstar-saga-gba-2003', 'Mario & Luigi: Superstar Saga'],
    ['pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005', 'Pokémon Mystery Dungeon: Red Rescue Team'],
    ['pokemon-leafgreen-game-boy-advance-2004', 'Pokémon LeafGreen'],
    ['pokemon-firered-game-boy-advance-2004', 'Pokémon FireRed'],
    ['maplestory-ds-nds-2010', 'MapleStory DS'],
    ['naruto-shippuden-ultimate-impact-psp-2011', 'Naruto Shippuden: Ultimate Ninja Impact'],
    ['initial-d-another-stage-cn-gba-2002', 'Initial D: Another Stage — Chinese Translation'],
    ['theme-hospital-dos-1997', 'Theme Hospital'],
    ['dad-n-me-flash-2005', "Dad 'n Me"],
    ['ghost-chaser-densei-snes-1994', 'Ghost Chaser Densei'],
    ['chobits-atashi-dake-no-hito-game-boy-advance-2002', 'Chobits: Atashi Dake no Hito'],
    ['xuan-yuan-sword-dos-1990', 'Xuan-Yuan Sword'],
    ['xuan-yuan-sword-ii-dos-1994', 'Xuan-Yuan Sword II'],
    ['jin-yong-qun-xia-zhuan-dos-1996', 'Heroes of Jin Yong'],
    ['jin-yong-heroes-2-enhanced-flash-2006', 'Heroes of Jin Yong 2 — Enhanced Edition'],
    ['jin-yong-heroes-3-flash-2009', 'Heroes of Jin Yong 3'],
    ['flame-dragon-knights-seal-of-the-evil-god-dos-1994', 'Flame Dragon Knights: Seal of the Evil God'],
    ['flame-dragon-knight-2-dos-1995', 'Flame Dragon Knights II: Legend of the Golden Castle'],
    ['yan-loong-story-flash-2008', 'Yan Loong Legend'],
    ['yanlong-chuanshuo-2-shuang-long-flash-2009', 'Yan Loong Legend 2: The Double Dragon'],
    ['yanlong-chuanshuo-2-erdu-chongji-flash-2009', 'Yan Loong Legend 2: 2nd Impact'],
    ['yanlong-chuanshuo-3-shuang-yan-flash-2009', 'Yan Loong Legend 3: Double Swallow'],
    ['yanlong-chuanshuo-3-chifeng-flash-2010', 'Yan Loong Legend 3: Phenix'],
    ['xian-jian-qi-xia-zhuan-gba-2001', 'The Legend of Sword and Fairy — Unofficial GBA Port'],
    ['naruto-rpg-cn-gba-2003', 'Naruto RPG: Uketsugareshi Hi no Ishi — Chinese Translation V3'],
    ['chinese-mahjong-html5', 'Chinese Mahjong'],
    ['taiwan-mahjong-16-tile-html5', 'Taiwanese Mahjong — 16 Tiles'],
    ['hong-kong-mahjong-html5', 'Hong Kong Mahjong'],
    ['sichuan-mahjong-html5', 'Sichuan Mahjong: Xue Zhan Dao Di'],
    ['doudizhu-html5-2013', 'Dou Dizhu'],
    ['doudizhu-gcoin-html5-2013', 'Dou Dizhu — GCoin Edition'],
    ['1944-cn-nes-1988', '1944 — Unofficial 1943 ROM Hack'],
    ['labrador-and-his-friends-nintendo-ds-2009', 'Nintendogs: Labrador & Friends — Chinese Translation'],
    ['pokemon-team-rocket-game-boy-advance-2000', 'Pokémon Team Rocket — Unofficial ROM Hack'],
    ['metal-gear-2030-cn-gbc', 'Metal Gear 2030 — Unofficial Chinese Version'],
    ['mother-2-deluxe-snes-1994', 'Mother 2 Deluxe'],
    ['light-and-darkness-crystal-conflict-nes-2003', 'Final Fantasy IV: The Conflict of Light and Dark Crystals — Unlicensed Demake'],
    ['saiyuki-tang-sanzang-nes-1996', 'Zui You Ji: Tang Sanzang — Unlicensed'],
    ['xiangqi-traveler-html5-2026', 'XiangQi Traveler'],
  ])('uses the reviewed catalog title for %s', (url_slug, expectedName) => {
    expect(localizePublicGame({ url_slug, name: '原始名称' }, 'en').name).toBe(expectedName)
  })

  it('corrects reviewed catalog metadata and removes unsupported release years', () => {
    expect(localizePublicGame({
      url_slug: 'labrador-and-his-friends-nintendo-ds-2009',
      name: '拉布拉多犬和它的朋友们',
      developer: 'UBISOFT',
      released_year: '2009',
    }, 'en')).toMatchObject({
      developer: 'Nintendo',
      released_year: '2005',
    })

    expect(localizePublicGame({
      url_slug: 'pokemon-team-rocket-game-boy-advance-2000',
      name: '口袋妖怪火箭队',
      developer: 'GAME FREAK',
      released_year: '2000',
    }, 'en')).toMatchObject({
      developer: 'Unknown (unofficial ROM hack)',
      released_year: undefined,
    })

    expect(localizePublicGame({
      url_slug: 'light-and-darkness-crystal-conflict-nes-2003',
      name: '光与暗·水晶纷争',
      developer: 'WAIXING TECHNOLOGY',
      released_year: '2003',
    }, 'en')).toMatchObject({
      developer: 'Nanjing (unlicensed)',
      released_year: undefined,
    })

    expect(localizePublicGame({ url_slug: 'chinese-paladin-dos-1995' }, 'en')).toMatchObject({
      developer: 'Softstar Entertainment',
      released_year: '1995',
    })
    expect(localizePublicGame({ url_slug: 'xuan-yuan-sword-ii-dos-1994' }, 'en')).toMatchObject({
      developer: 'DOMO Studio / Softstar Entertainment',
      released_year: '1994',
    })
    expect(localizePublicGame({ url_slug: 'flame-dragon-knight-2-dos-1995' }, 'en')).toMatchObject({
      developer: 'Han Tang International Information',
      released_year: '1995',
    })
    expect(localizePublicGame({ url_slug: 'maplestory-ds-nds-2010' }, 'en')).toMatchObject({
      developer: 'Nexon / Nintendo',
      released_year: '2010',
    })
    expect(localizePublicGame({ url_slug: 'naruto-shippuden-ultimate-impact-psp-2011' }, 'en')).toMatchObject({
      developer: 'CyberConnect2',
      released_year: '2011',
    })
    expect(localizePublicGame({ url_slug: 'double-dragon-ii-revenge-nes-1989' }, 'en')).toMatchObject({
      developer: 'Technōs Japan',
      released_year: '1989',
    })
    expect(localizePublicGame({ url_slug: 'satomi-hakkenden-cn-nes-1989' }, 'en')).toMatchObject({
      developer: 'Alpha Denshi',
      released_year: '1989',
    })
    expect(localizePublicGame({ url_slug: 'richman-2-dos-1993' }, 'en')).toMatchObject({
      developer: 'Softstar Entertainment',
      released_year: '1993',
    })
    expect(localizePublicGame({ url_slug: 'san-guo-qun-ying-zhuan-2-html5-1998' }, 'en')).toMatchObject({
      developer: 'Odin Soft',
      released_year: '1999',
    })
    expect(localizePublicGame({ url_slug: 'xian-jian-qi-xia-zhuan-gba-2001', developer: 'Softstar', released_year: '2001' }, 'en')).toMatchObject({
      developer: 'Unknown (unofficial port)',
      released_year: undefined,
    })
    expect(localizePublicGame({ url_slug: 'naruto-rpg-cn-gba-2003' }, 'en')).toMatchObject({
      developer: 'TOSE',
      released_year: '2004',
    })
  })

  it('replaces the catalog text of the Mother 2 Deluxe entry', () => {
    const game = localizePublicGame({
      url_slug: 'mother-2-deluxe-snes-1994',
      name: 'Mother 2 Deluxe',
      description: 'Ninten uses PK Fire, the telephones and the trash cans to help the people of Nintenland.',
      how_to_play: 'Use PK Fire on the enemies, call home on the telephone and check the trash cans.',
      developer: 'Ape Inc., HAL Laboratory',
      released_year: '1994',
    }, 'en')

    expect(game.name).toBe('Mother 2 Deluxe')
    expect(game.description).toContain('EarthBound')
    expect(game.description).not.toContain('Ninten')
    expect(game.how_to_play).toContain('PSI')
    expect(game.developer).toBe('Messianic (unofficial ROM hack)')
    expect(game.released_year).toBeUndefined()
  })

  it('drops source copy that does not match the requested locale', () => {
    const source = {
      url_slug: 'example-game',
      name: 'Example Game',
      description: 'This description is written in English for the source catalog.',
      how_to_play: 'Use the arrow keys to move and press A to confirm your choice.',
    }

    expect(localizePublicGame(source, 'zh-CN')).toMatchObject({
      description: undefined,
      how_to_play: undefined,
    })
    expect(localizePublicGame(source, 'ja')).toMatchObject({
      description: undefined,
      how_to_play: undefined,
    })
  })

  it('keeps matching Chinese, Japanese, and English source copy', () => {
    expect(isTextSuitableForLocale('这是一段用于介绍经典游戏的中文内容。', 'zh-CN')).toBe(true)
    expect(isTextSuitableForLocale('このゲームはブラウザーで遊べます。', 'ja')).toBe(true)
    expect(isTextSuitableForLocale('Play this classic game directly in your browser.', 'en')).toBe(true)
  })

  it('allows an English sentence to mention a short native title', () => {
    expect(isTextSuitableForLocale('Taiko Web is based on the Japanese title 太鼓ウェブ and runs in a browser.', 'en')).toBe(true)
  })
})


describe('Latin-language upstream fallback', () => {
  it.each(['es', 'pt'] as const)('does not present English descriptions as %s translations', (locale) => {
    const game = localizePublicGame({ name: 'Contra', description: 'Run and jump through enemy territory.', how_to_play: 'Press Enter to start.', url_slug: 'contra-nes-1988' }, locale)
    expect(game.name).toBe('Contra')
    expect(game.description).toBeUndefined()
    expect(game.how_to_play).toBeUndefined()
  })
})

const chineseCatalogNames: ReadonlyArray<readonly [string, string]> = [
  ['1942-cn-nes-1985', '1942中文版'],
  ['1943-the-battle-of-midway-cn-nes-1988', '1943中文版'],
  ['1944-cn-nes-1988', '1944中文版'],
  ['chinese-mahjong-html5', '中国标准麻将'],
  ['chinese-paladin-dos-1995', '仙剑奇侠传'],
  ['chobits-atashi-dake-no-hito-game-boy-advance-2002', '人形电脑天使心 - 只属于我的人'],
  ['dad-n-me-flash-2005', '狂扁小朋友'],
  ['doudizhu-gcoin-html5-2013', '全民斗地主 GCoin'],
  ['doudizhu-html5-2013', '全民斗地主'],
  ['fire-emblem-the-blazing-blade-gba-2003', '火焰之纹章：烈火之剑'],
  ['flame-dragon-knight-2-dos-1995', '炎龙骑士团2'],
  ['flame-dragon-knights-seal-of-the-evil-god-dos-1994', '炎龙骑士团 邪神之封印'],
  ['ghost-chaser-densei-snes-1994', '电精'],
  ['hong-kong-mahjong-html5', '香港麻将'],
  ['jin-yong-heroes-2-enhanced-flash-2006', '金庸群侠传 2 加强版'],
  ['jin-yong-heroes-3-flash-2009', '金庸群侠传 3'],
  ['jin-yong-qun-xia-zhuan-dos-1996', '金庸群侠传'],
  ['labrador-and-his-friends-nintendo-ds-2009', '拉布拉多犬和它的朋友们'],
  ['light-and-darkness-crystal-conflict-nes-2003', '光与暗·水晶纷争'],
  ['magic-tower-flash-2000', '魔塔 1.1'],
  ['mahjong-academy-arcade-1989', '麻雀学院'],
  ['maplestory-ds-nds-2010', '冒险岛DS'],
  ['mario-and-luigi-superstar-saga-gba-2003', '马力欧与路易吉RPG'],
  ['metal-gear-2030-cn-gbc', '合金装备 2030年汉化版'],
  ['naruto-shippuden-ultimate-impact-psp-2011', '火影忍者疾风传：究极冲击'],
  ['pokemon-firered-game-boy-advance-2004', '口袋妖怪 - 火红'],
  ['pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005', '口袋妖怪不可思议迷宫赤之救助队'],
  ['professor-layton-and-the-curious-village-nds-2007', '雷顿教授与不可思议的小镇'],
  ['ra2web-html5-2026', '网页红警 ra2web'],
  ['rich-man-3-dos-1996', '大富翁 3'],
  ['richman-2-dos-1993', '大富翁 2'],
  ['saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988', 'Saint Seiya - Ougon Densetsu Kanketsu Hen 中文版'],
  ['saiyuki-tang-sanzang-nes-1996', '最游记之唐三藏'],
  ['san-guo-qun-ying-zhuan-2-html5-1998', '三国群英传2'],
  ['sanguosha-html5-2011', '三国杀'],
  ['satomi-hakkenden-cn-nes-1989', 'Satomi Hakkenden 中文版'],
  ['sichuan-mahjong-html5', '四川麻将 - 血战到底'],
  ['taiwan-mahjong-16-tile-html5', '台灣麻將 - 16張'],
  ['the-killing-blade-arcade-1998', '傲剑狂刀'],
  ['the-legend-of-sword-and-saber-arcade-2003', '神剑伏魔录'],
  ['xian-jian-qi-xia-zhuan-gba-2001', '仙剑奇侠传 GBA移植版'],
  ['xiangqi-traveler-html5-2026', '棋路旅人 XiangQi Traveler 试玩版'],
  ['xuan-yuan-sword-dos-1990', '轩辕剑'],
  ['xuan-yuan-sword-ii-dos-1994', '轩辕剑 贰'],
  ['yan-loong-story-flash-2008', '炎龙传说'],
  ['yanlong-chuanshuo-2-erdu-chongji-flash-2009', '炎龙传说 2 - 二度冲击'],
  ['yanlong-chuanshuo-2-shuang-long-flash-2009', '炎龙传说 2 - 双龙'],
  ['yanlong-chuanshuo-3-chifeng-flash-2010', '炎龙传说 3 - 炽凤'],
  ['yanlong-chuanshuo-3-shuang-yan-flash-2009', '炎龙传说 3 - 双燕'],
]

describe('translated game titles', () => {
  it.each(['ko', 'es', 'pt', 'fr', 'de', 'it'] as const)('keeps the Chinese catalog name out of the %s pages', (locale) => {
    const wrong: string[] = []

    for (const [url_slug, chineseName] of chineseCatalogNames) {
      const name = localizePublicGame({ url_slug, name: chineseName }, locale).name ?? ''

      if (name === chineseName || /\p{Script=Han}/u.test(name)) wrong.push(`${locale}:${url_slug}`)
    }

    expect(wrong).toEqual([])
  })

  it('replaces the Chinese catalog name on the Japanese pages', () => {
    const unchanged: string[] = []

    for (const [url_slug, chineseName] of chineseCatalogNames) {
      const name = localizePublicGame({ url_slug, name: chineseName }, 'ja').name ?? ''

      if (name === chineseName) unchanged.push(url_slug)
    }

    // A few Chinese board games are known in Japan under the same characters.
    expect(unchanged).toEqual([
      'mahjong-academy-arcade-1989',
      'rich-man-3-dos-1996',
      'richman-2-dos-1993',
    ])
  })

  it('keeps the retail title of the games that were released in Japan and Korea', () => {
    expect(localizePublicGame({ url_slug: 'mario-and-luigi-superstar-saga-gba-2003' }, 'ja').name).toBe('マリオ&ルイージ スーパースターサガ')
    expect(localizePublicGame({ url_slug: 'mario-and-luigi-superstar-saga-gba-2003' }, 'ko').name).toBe('마리오&루이지 슈퍼스타 사가')
    expect(localizePublicGame({ url_slug: 'sanguosha-html5-2011' }, 'ja').name).toBe('三国殺')
    expect(localizePublicGame({ url_slug: 'sanguosha-html5-2011' }, 'ko').name).toBe('삼국지살')
  })
})
