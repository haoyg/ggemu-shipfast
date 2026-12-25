import type { Locale, PublicGame } from './ggemu'
import { getReviewedChineseGameName } from './game-name-aliases'

type LocalizedGameOverride = {
  name?: Partial<Record<Locale, string>>
  description?: Partial<Record<Locale, string>>
  howToPlay?: Partial<Record<Locale, string>>
  developer?: string | null
  releasedYear?: string | null
}

const localizedGameOverrides: Record<string, LocalizedGameOverride> = {
  '1942-cn-nes-1985': {
    name: { en: '1942 — Chinese Translation', ja: '1942 中国語版', ko: '1942 중국어판' },
    developer: 'Capcom',
    releasedYear: '1985',
  },
  '1943-the-battle-of-midway-cn-nes-1988': {
    name: { en: '1943: The Battle of Midway — Chinese Translation', ja: '1943: The Battle of Midway 中国語版', ko: '1943: The Battle of Midway 중국어판' },
    developer: 'Capcom',
    releasedYear: '1988',
  },
  '1944-cn-nes-1988': {
    name: { en: '1944 — Unofficial 1943 ROM Hack', ja: '1944 中国語版', ko: '1944 중국어판' },
    developer: 'Unknown (unofficial ROM hack)',
    releasedYear: null,
  },
  'age-of-empires-ii-dos-1999': {
    name: { en: 'Age of Empires II' },
    developer: 'Ensemble Studios',
  },
  'chinese-paladin-dos-1995': {
    name: { en: 'The Legend of Sword and Fairy' },
    developer: 'Softstar Entertainment',
    releasedYear: '1995',
  },
  'plants-vs-zombies-hybrid-html5-2024': {
    name: {
      en: 'Plants vs. Zombies Hybrid Edition',
      ja: 'Plants vs. Zombies Hybrid Edition',
    },
  },
  'plants-vs-zombies-html5-2009': {
    name: { en: 'Plants vs. Zombies' },
    developer: 'PopCap Games',
  },
  'chobits-atashi-dake-no-hito-game-boy-advance-2002': {
    name: { en: 'Chobits: Atashi Dake no Hito', ja: 'チョビット', ko: '초비츠' },
  },
  'dad-n-me-flash-2005': {
    name: { en: "Dad 'n Me" },
  },
  'detective-conan-temple-murder-case-game-boy-color-1999': {
    name: { en: 'Detective Conan: The Temple Murder Case' },
  },
  'double-dragon-ii-revenge-nes-1989': {
    name: { en: 'Double Dragon II: The Revenge — Chinese Translation' },
    developer: 'Technōs Japan',
    releasedYear: '1989',
  },
  'doudizhu-gcoin-html5-2013': {
    name: { en: 'Dou Dizhu — GCoin Edition', ja: '闘地主 GCoin版', ko: '더우디즈후 GCoin판' },
    releasedYear: null,
  },
  'doudizhu-html5-2013': {
    name: { en: 'Dou Dizhu', ja: '闘地主', ko: '더우디즈후' },
    releasedYear: null,
  },
  'fire-emblem-the-blazing-blade-gba-2003': {
    name: { en: 'Fire Emblem: The Blazing Blade', ja: 'ファイアーエムブレム 烈火の剣', ko: '파이어 엠블렘' },
  },
  'ghost-chaser-densei-snes-1994': {
    name: { en: 'Ghost Chaser Densei', ja: 'ゴーストチェイサー', ko: '고스트 체이서' },
  },
  'flame-dragon-knight-2-dos-1995': {
    name: { en: 'Flame Dragon Knights II: Legend of the Golden Castle', ja: '炎龍騎士団2' },
    developer: 'Han Tang International Information',
    releasedYear: '1995',
  },
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994': {
    name: { en: 'Flame Dragon Knights: Seal of the Evil God', ja: '炎龍騎士団 邪神之封印' },
    developer: 'Han Tang International Information',
    releasedYear: '1994',
  },
  'hong-kong-mahjong-html5': {
    name: { en: 'Hong Kong Mahjong', ja: '香港麻雀', ko: '홍콩 마작' },
  },
  'initial-d-another-stage-cn-gba-2002': {
    name: { en: 'Initial D: Another Stage — Chinese Translation' },
    developer: 'Sammy',
    releasedYear: '2002',
  },
  'labrador-and-his-friends-nintendo-ds-2009': {
    name: { en: 'Nintendogs: Labrador & Friends — Chinese Translation' },
    developer: 'Nintendo',
    releasedYear: '2005',
  },
  'light-and-darkness-crystal-conflict-nes-2003': {
    name: { en: 'Final Fantasy IV: The Conflict of Light and Dark Crystals — Unlicensed Demake' },
    developer: 'Nanjing (unlicensed)',
    releasedYear: null,
  },
  'jin-yong-heroes-2-enhanced-flash-2006': {
    name: { en: 'Heroes of Jin Yong 2 — Enhanced Edition' },
    developer: 'Guo Lei (Half a Bottle of Vinegar)',
    releasedYear: '2008',
  },
  'jin-yong-heroes-3-flash-2009': {
    name: { en: 'Heroes of Jin Yong 3' },
    developer: 'Guo Lei (Half a Bottle of Vinegar)',
    releasedYear: '2009',
  },
  'jin-yong-qun-xia-zhuan-dos-1996': {
    name: { en: 'Heroes of Jin Yong' },
    developer: 'Heluo Studio',
  },
  'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001': {
    name: {
      en: 'Sword and Fairy: The Shadow of the Moon',
      ja: '剣侠情縁 外伝 - 月影伝説',
      ko: '검협연 외전 - 월영전설',
    },
  },
  'magic-tower-flash-2000': {
    name: { en: 'Magic Tower 1.1', ja: 'マジックタワー' },
    developer: 'Fat Mouse Studio',
    releasedYear: '2004',
  },
  'mahjong-chao-ji-man-guan-2-arcade-2002': {
    name: {
      en: 'Mahjong Chaoji Manguan 2',
      ja: 'スーパー大満貫 2',
      ko: '슈퍼 대만관 2',
    },
  },
  'mahjong-academy-arcade-1989': {
    name: { en: 'Mahjong Academy', ja: '麻雀学院', ko: '마작 학원' },
  },
  'mario-and-luigi-superstar-saga-gba-2003': {
    name: { en: 'Mario & Luigi: Superstar Saga', ja: 'マリオ&ルイージ スーパースターサガ', ko: '마리오&루이지 슈퍼스타 사가' },
  },
  'maplestory-ds-nds-2010': {
    name: { en: 'MapleStory DS', ja: 'メイプルストーリーDS', ko: '메이플스토리 DS' },
    developer: 'Nexon / Nintendo',
    releasedYear: '2010',
  },
  'metal-gear-2030-cn-gbc': {
    name: { en: 'Metal Gear 2030 — Unofficial Chinese Version', ja: 'メタルギア 2030 中国語版' },
  },
  'mother-2-deluxe-snes-1994': {
    name: { en: 'Mother 2 Deluxe', ja: 'マザー2 デラックス', ko: '마더 2 델럭스' },
    description: {
      en: 'Mother 2 Deluxe is an unofficial expansion of Mother 2 built on the North American EarthBound ROM. It adds new areas, bosses and difficulty options to the classic turn-based role-playing game instead of replacing it, so the towns, the PSI battles and the familiar music all stay in place.',
    },
    howToPlay: {
      en: 'Walk between the towns and dungeons, talk to the people you meet and check the drawers and shelves for items. Battles turn on PSI and items: open with a normal attack, spend PP on a spell, and use a healing item before a tough boss. The catalog entry still lists the Super Famicom details of the 1994 original, so confirm the version and the language on the title screen before you start.',
    },
    developer: 'Messianic (unofficial ROM hack)',
    releasedYear: null,
  },
  'naruto-shippuden-ultimate-impact-psp-2011': {
    name: { en: 'Naruto Shippuden: Ultimate Ninja Impact', ja: 'NARUTO ナルト 疾風伝', ko: '나루토 선풍전' },
    developer: 'CyberConnect2',
    releasedYear: '2011',
  },
  'pok-mon-heartgold-version-nds-2009': {
    name: { en: 'Pokémon HeartGold Version', ja: 'ポケットモンスター ハートゴールド', ko: '포켓몬 하트골드' },
  },
  'pokemon-emerald-gba-2004': {
    name: { en: 'Pokémon Emerald', ja: 'ポケットモンスター エメラルド', ko: '포켓몬 에메랄드' },
  },
  'pokemon-firered-game-boy-advance-2004': {
    name: { en: 'Pokémon FireRed', ja: 'ポケットモンスター ファイヤーレッド', ko: '포켓몬 파이어레드' },
    releasedYear: '2004',
  },
  'pokemon-leafgreen-game-boy-advance-2004': {
    name: { en: 'Pokémon LeafGreen', ja: 'ポケットモンスター リーフグリーン', ko: '포켓몬 리프그린' },
  },
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005': {
    name: { en: 'Pokémon Mystery Dungeon: Red Rescue Team', ja: 'ポケットモンスター ふしぎなぼうけん！レッドの救助隊', ko: '포켓몬 미스테리 던전 레드 구조대' },
  },
  'pokemon-ruby-gba-2002': {
    name: { en: 'Pokémon Ruby', ja: 'ポケットモンスター ルビー', ko: '포켓몬 루비' },
  },
  'pokemon-team-rocket-game-boy-advance-2000': {
    name: { en: 'Pokémon Team Rocket — Unofficial ROM Hack' },
    developer: 'Unknown (unofficial ROM hack)',
    releasedYear: null,
  },
  'professor-layton-and-the-curious-village-nds-2007': {
    name: { en: 'Professor Layton and the Curious Village', ja: 'レイトン教授とふしぎな村', ko: '레이트온 교수와 신기한 마을' },
  },
  'ra2web-html5-2026': {
    name: { en: 'RA2WEB' },
    developer: 'Unknown (unofficial browser project)',
    releasedYear: null,
  },
  'rich-man-3-dos-1996': {
    name: { en: 'Richman 3', ja: '大富翁 3' },
    developer: 'Softstar Entertainment',
    releasedYear: '1996',
  },
  'richman-2-dos-1993': {
    name: { en: 'Richman 2', ja: '大富翁 2' },
    developer: 'Softstar Entertainment',
    releasedYear: '1993',
  },
  'romance-of-the-three-kingdoms-iv-dos-1994': {
    name: { en: 'Romance of the Three Kingdoms IV: Wall of Fire' },
    developer: 'Koei',
    releasedYear: '1994',
  },
  'san-guo-qun-ying-zhuan-2-html5-1998': {
    name: { en: 'Heroes of the Three Kingdoms 2' },
    developer: 'Odin Soft',
    releasedYear: '1999',
  },
  'san-ri-si-gb-2002': {
    name: { en: 'San Ri Si: Three Days of Death' },
  },
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988': {
    name: { en: 'Saint Seiya: Ougon Densetsu Kanketsu Hen — Chinese Translation', ja: '聖闘士星矢 中国語版' },
    developer: 'TOSE',
    releasedYear: '1988',
  },
  'sanguosha-html5-2011': {
    name: { en: 'Sanguosha', ja: '三国殺', ko: '삼국지살' },
  },
  'satomi-hakkenden-cn-nes-1989': {
    name: { en: 'Satomi Hakkenden — Chinese Translation', ja: '里見八剣伝 中国語版' },
    developer: 'Alpha Denshi',
    releasedYear: '1989',
  },
  'saiyuki-tang-sanzang-nes-1996': {
    name: { en: 'Zui You Ji: Tang Sanzang — Unlicensed', ja: '西遊記', ko: '서유기' },
    developer: 'Nanjing (unlicensed)',
    releasedYear: null,
  },
  'sichuan-mahjong-html5': {
    name: { en: 'Sichuan Mahjong: Xue Zhan Dao Di', ja: '四川麻雀', ko: '사천 마작' },
  },
  'taiko-no-tatsujin-taiko-web-html5-2011': {
    name: { en: 'Taiko Web' },
  },
  'taiwan-mahjong-16-tile-html5': {
    name: { en: 'Taiwanese Mahjong — 16 Tiles', ja: '台湾麻雀', ko: '대만 마작' },
  },
  'the-killing-blade-arcade-1998': {
    name: { en: 'The Killing Blade' },
    developer: 'International Games System',
    releasedYear: '1998',
  },
  'the-legend-of-the-condor-heroes-ps1-2000': {
    name: {
      en: 'The Legend of the Condor Heroes',
      ja: '射雕英雄伝',
      ko: '사조영웅전',
    },
  },
  'the-legend-of-sword-and-saber-arcade-2003': {
    name: { en: 'The Gladiator', ja: '神剣伏魔録' },
    developer: 'International Games System',
    releasedYear: '2003',
  },
  'theme-hospital-dos-1997': {
    name: { en: 'Theme Hospital' },
  },
  'xian-jian-qi-xia-zhuan-gba-2001': {
    name: { en: 'The Legend of Sword and Fairy — Unofficial GBA Port' },
    developer: 'Unknown (unofficial port)',
    releasedYear: null,
  },
  'xuan-yuan-sword-dos-1990': {
    name: { en: 'Xuan-Yuan Sword' },
  },
  'xuan-yuan-sword-ii-dos-1994': {
    name: { en: 'Xuan-Yuan Sword II' },
    developer: 'DOMO Studio / Softstar Entertainment',
    releasedYear: '1994',
  },
  'yan-loong-story-flash-2008': {
    name: { en: 'Yan Loong Legend' },
    developer: 'Creetor',
    releasedYear: null,
  },
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009': {
    name: { en: 'Yan Loong Legend 2: 2nd Impact' },
    developer: 'Creetor',
    releasedYear: null,
  },
  'yanlong-chuanshuo-2-shuang-long-flash-2009': {
    name: { en: 'Yan Loong Legend 2: The Double Dragon' },
    developer: 'Creetor',
    releasedYear: null,
  },
  'yanlong-chuanshuo-3-chifeng-flash-2010': {
    name: { en: 'Yan Loong Legend 3: Phenix' },
    developer: 'Creetor',
    releasedYear: null,
  },
  'yanlong-chuanshuo-3-shuang-yan-flash-2009': {
    name: { en: 'Yan Loong Legend 3: Double Swallow' },
    developer: 'Creetor',
    releasedYear: null,
  },
  'chinese-mahjong-html5': {
    name: { en: 'Chinese Mahjong', ja: '中国標準麻雀', ko: '마작' },
  },
  'xiangqi-traveler-html5-2026': {
    name: { en: 'XiangQi Traveler' },
  },
  'naruto-rpg-cn-gba-2003': {
    name: { en: 'Naruto RPG: Uketsugareshi Hi no Ishi — Chinese Translation V3' },
    developer: 'TOSE',
    releasedYear: '2004',
  },
  'dr-stanley-s-home-flash-2009': {
    name: { en: "Dr. Stanley's Home" },
  },
  'dr-stanley-s-home-2-flash-2011': {
    name: { en: "Dr. Stanley's Home 2" },
  },
  'simcity-2000-dos-1993': {
    name: { en: 'SimCity 2000' },
  },
  'q-jiang-shui-hu-ta-fang-wu-shuang-hd-java-2012': {
    name: { en: 'Water Margin Tower Defense HD' },
  },
  'z-snes-1995': {
    name: { en: 'Dragon Ball Z: Super Goku Den - Totsugeki Hen' },
  },
  // The board is Capcom's game, but the release in the catalog is the
  // unlicensed Chinese modification of it, so the credit says so.
  'warriors-of-fate-ii-sanjiansheng-arcade-1993': {
    developer: 'Capcom (unofficial Chinese modification)',
  },
}

const latinLetterPattern = /\p{Script=Latin}/gu
const hanPattern = /\p{Script=Han}/gu
const kanaPattern = /[\p{Script=Hiragana}\p{Script=Katakana}]/gu
const hangulPattern = /\p{Script=Hangul}/gu

const translatedGameLocales: ReadonlyArray<Locale> = ['ja', 'ko', 'es', 'pt', 'fr', 'de', 'it']

export function localizePublicGame(game: PublicGame, locale: Locale): PublicGame {
  const override = localizedGameOverrides[normalizeSlug(game.url_slug)]
  const reviewedChineseName = getReviewedChineseGameName(game, locale)

  return {
    ...game,
    name: getLocalizedName(game, override, locale, reviewedChineseName?.displayName),
    description: getLocalizedText(game.description, override?.description?.[locale], locale),
    how_to_play: getLocalizedText(game.how_to_play, override?.howToPlay?.[locale], locale),
    developer: getMetadataOverride(game.developer, override?.developer),
    released_year: getMetadataOverride(game.released_year, override?.releasedYear),
  }
}

export function localizePublicGames(games: Array<PublicGame>, locale: Locale) {
  return games.map((game) => localizePublicGame(game, locale))
}

export function isTextSuitableForLocale(value: string | undefined, locale: Locale) {
  const text = value?.trim()

  if (!text) {
    return false
  }

  const latinCount = countMatches(text, latinLetterPattern)
  const hanCount = countMatches(text, hanPattern)
  const kanaCount = countMatches(text, kanaPattern)
  const hangulCount = countMatches(text, hangulPattern)

  // Upstream Latin text is usually English; use translated fallbacks until an explicit override is available.
  if (locale === 'es' || locale === 'pt' || locale === 'fr' || locale === 'de' || locale === 'it') return false
  if (locale === 'ko') return hangulCount >= 2

  if (locale === 'en') {
    return latinCount >= 10 && latinCount >= (hanCount + kanaCount + hangulCount) * 3
  }

  if (locale === 'ja') {
    return kanaCount >= 2
  }

  return hanCount >= 5 && kanaCount === 0
}

function getLocalizedName(
  game: PublicGame,
  override: LocalizedGameOverride | undefined,
  locale: Locale,
  reviewedChineseName: string | undefined,
) {
  if (reviewedChineseName) {
    return reviewedChineseName
  }

  const localizedName = override?.name?.[locale]?.trim()
  if (localizedName) {
    return localizedName
  }

  // Most of the Chinese catalog titles were never released under a translated
  // name, so the reviewed English title stands in for them.
  if (translatedGameLocales.includes(locale)) {
    return override?.name?.en?.trim() || game.name
  }

  return game.name
}

function getLocalizedText(
  source: string | undefined,
  localizedOverride: string | undefined,
  locale: Locale,
) {
  const override = localizedOverride?.trim()

  if (override) {
    return override
  }

  return isTextSuitableForLocale(source, locale) ? source?.trim() : undefined
}

function countMatches(value: string, pattern: RegExp) {
  pattern.lastIndex = 0
  return value.match(pattern)?.length ?? 0
}

function getMetadataOverride(source: string | undefined, override: string | null | undefined) {
  if (override === undefined) {
    return source
  }

  return override?.trim() || undefined
}

function normalizeSlug(value: string | undefined) {
  return value?.trim().toLowerCase() ?? ''
}
