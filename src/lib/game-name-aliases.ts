import type { Locale, PublicGame } from '#/lib/ggemu'

type ChineseGameName = {
  en: string
  'zh-CN': string
  'zh-TW': string
  searchAliases?: string[]
  // The upstream catalog can spell the title differently from the retail name.
  // The site search asks the upstream catalog, so it has to send the spelling
  // the upstream knows.
  searchName?: string
}

const chineseGameNames: Readonly<Record<string, ChineseGameName>> = {
  'contra-nes-1988': { en: 'Contra', 'zh-CN': '魂斗罗', 'zh-TW': '魂斗羅' },
  'double-dragon-ii-revenge-nes-1989': { en: 'Double Dragon II: The Revenge', 'zh-CN': '双截龙 II', 'zh-TW': '雙截龍 II', searchAliases: ['双截龙2', '雙截龍2'] },
  'donkey-kong-nes-1983': { en: 'Donkey Kong', 'zh-CN': '大金刚', 'zh-TW': '大金剛' },
  'jackal-nes-1988': { en: 'Jackal', 'zh-CN': '赤色要塞', 'zh-TW': '赤色要塞' },
  'life-force-nes-1988': { en: 'Life Force', 'zh-CN': '沙罗曼蛇', 'zh-TW': '沙羅曼蛇', searchAliases: ['Salamander'] },
  'battle-city-nes-1985': { en: 'Battle City', 'zh-CN': '坦克大战', 'zh-TW': '坦克大戰', searchAliases: ['坦克大战 1990', 'Tank 1990'] },
  'super-mario-bros-nes-1985': { en: 'Super Mario Bros.', 'zh-CN': '超级马里奥兄弟', 'zh-TW': '超級瑪利歐兄弟', searchAliases: ['超级玛丽', '超級瑪利歐'] },
  'super-mario-bros-the-lost-levels-enhanced-snes-1993': { en: 'Super Mario Bros.: The Lost Levels', 'zh-CN': '超级马里奥兄弟：失落的关卡', 'zh-TW': '超級瑪利歐兄弟：失落的關卡', searchAliases: ['超级玛丽', '超級瑪利歐'] },
  'super-mario-64-n64-1996': { en: 'Super Mario 64', 'zh-CN': '超级马里奥 64', 'zh-TW': '超級瑪利歐 64', searchAliases: ['超级玛丽64', '超級瑪利歐64'] },
  'new-super-mario-bros-nds-2006': { en: 'New Super Mario Bros.', 'zh-CN': '新超级马里奥兄弟', 'zh-TW': '新超級瑪利歐兄弟', searchAliases: ['新超级玛丽', '新超級瑪利歐'] },
  'the-king-of-fighters-97-arcade-1997': { en: "The King of Fighters '97", 'zh-CN': '拳皇 97', 'zh-TW': '拳皇 97', searchAliases: ['KOF 97', '拳皇97'] },
  'pokemon-emerald-gba-2004': { en: 'Pokémon Emerald', 'zh-CN': '宝可梦 绿宝石', 'zh-TW': '寶可夢 綠寶石', searchAliases: ['口袋妖怪绿宝石', '神奇宝贝绿宝石'] },
  'pokemon-ruby-gba-2002': { en: 'Pokémon Ruby', 'zh-CN': '宝可梦 红宝石', 'zh-TW': '寶可夢 紅寶石', searchAliases: ['口袋妖怪红宝石', '神奇宝贝红宝石'] },
  'pokemon-leafgreen-game-boy-advance-2004': { en: 'Pokémon LeafGreen', 'zh-CN': '宝可梦 叶绿', 'zh-TW': '寶可夢 葉綠', searchAliases: ['口袋妖怪叶绿', '神奇宝贝叶绿'] },
  'pokemon-firered-game-boy-advance-2004': { en: 'Pokémon FireRed', 'zh-CN': '宝可梦 火红', 'zh-TW': '寶可夢 火紅', searchAliases: ['口袋妖怪火红', '神奇宝贝火红'] },
  'theme-hospital-dos-1997': { en: 'Theme Hospital', 'zh-CN': '主题医院', 'zh-TW': '主題醫院' },
  'commandos-dos-1998': { en: 'Commandos: Behind Enemy Lines', 'zh-CN': '盟军敢死队：深入敌后', 'zh-TW': '盟軍敢死隊：深入敵後' },
  'three-wonders-arcade-1991': { en: 'Three Wonders', 'zh-CN': '三个奇迹', 'zh-TW': '三個奇蹟' },
  'vice-city-html5-2002': {
    en: 'GTA: Vice City',
    'zh-CN': 'GTA 罪恶都市',
    'zh-TW': 'GTA 罪惡都市',
    searchAliases: ['罪恶都市', '罪惡都市', 'GTA罪恶都市', 'GTA罪惡都市', 'GTA VC', 'Vice City'],
  },
  'grand-theft-auto-ps1-1997': {
    en: 'Grand Theft Auto',
    'zh-CN': '侠盗猎车手',
    'zh-TW': '俠盜獵車手',
    searchAliases: ['GTA', 'GTA 1', 'GTA1', '侠盗猎车手1', '俠盜獵車手1'],
  },
  'grand-theft-auto-2-ps1-1999': {
    en: 'Grand Theft Auto 2',
    'zh-CN': '侠盗猎车手 2',
    'zh-TW': '俠盜獵車手 2',
    searchAliases: ['GTA2', 'GTA 2', '侠盗猎车手2', '俠盜獵車手2'],
  },
  'grand-theft-auto-london-1969-ps1-1999': {
    en: 'Grand Theft Auto: London 1969',
    'zh-CN': '侠盗猎车手：伦敦 1969',
    'zh-TW': '俠盜獵車手：倫敦 1969',
    searchAliases: ['GTA伦敦1969', 'GTA 倫敦 1969', 'GTA London 1969', '侠盗猎车手伦敦1969', '俠盜獵車手倫敦1969'],
  },
  'grand-theft-auto-chinatown-wars-nds-2009': {
    en: 'Grand Theft Auto: Chinatown Wars',
    'zh-CN': '侠盗猎车手：唐人街战争',
    'zh-TW': '俠盜獵車手：唐人街戰爭',
    searchAliases: ['GTA唐人街战争', 'GTA 唐人街戰爭', 'GTA Chinatown Wars', '侠盗猎车手唐人街战争', '俠盜獵車手唐人街戰爭'],
  },
  'mother-2-deluxe-snes-1994': {
    en: 'Mother 2 Deluxe',
    'zh-CN': '地球冒险2 豪华版',
    'zh-TW': '地球冒險2 豪華版',
    searchAliases: [
      '地球冒险',
      '地球冒險',
      '地球冒险2',
      '地球冒險2',
      '地球冒险2豪华版',
      '地球冒險2豪華版',
      '妈妈2',
      '媽媽2',
    ],
  },
  'animal-crossing-wild-world-nds-2005': {
    en: 'Animal Crossing: Wild World',
    'zh-CN': '动物森友岛 欢迎光临',
    'zh-TW': '動物森友島 歡迎光臨',
    searchAliases: ['动物森友岛', '動物森友島', '动森', '動森'],
  },
  'double-dragon-v-the-shadow-falls-jaguar-1994': {
    en: 'Double Dragon V: The Shadow Falls',
    'zh-CN': '双截龙V 暗影之光',
    'zh-TW': '雙截龍V 暗影之光',
    searchAliases: ['双截龙5', '雙截龍5', '双截龙V', '雙截龍V'],
  },
  'from-tv-animation-slam-dunk-2-snes-1995': {
    en: 'From TV Animation Slam Dunk 2 - IH Yosen Kanzen Ban!!',
    'zh-CN': '从TV动画 灌篮高手2 - IH 预选完全版',
    'zh-TW': '從TV動畫 灌籃高手2 - IH 預選完全版',
    searchAliases: ['从TV动画灌篮高手2', '從TV動畫灌籃高手2', '灌篮高手2', '灌籃高手2'],
  },
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003': {
    en: 'Saint Seiya: Ougon Densetsu Hen - Perfect Edition',
    'zh-CN': '圣斗士星矢 黄金魂篇 究极版',
    'zh-TW': '聖鬥士星矢 黃金魂篇 究極版',
    searchAliases: ['圣斗士星矢究极版', '聖鬥士星矢究極版', '黄金魂篇', '黃金魂篇'],
  },
  'spider-man-2-nds-2004': {
    en: 'Spider-Man 2',
    'zh-CN': '漫威蜘蛛侠2',
    'zh-TW': '漫威蜘蛛俠2',
    searchAliases: ['蜘蛛侠2', '蜘蛛俠2', 'Marvel Spider-Man 2'],
  },
  'tom-and-jerry-in-house-trap-ps1-2000': {
    en: 'Tom and Jerry in House Trap',
    'zh-CN': '猫和老鼠 捕鼠陷阱',
    'zh-TW': '貓和老鼠 捕鼠陷阱',
    searchAliases: ['猫和老鼠', '貓和老鼠', 'Tom and Jerry'],
  },
  'age-of-empires-ii-dos-1999': {
    en: 'Age of Empires II',
    'zh-CN': '帝国时代2',
    'zh-TW': '帝國時代2',
    searchAliases: ['帝国时代', '帝國時代', '帝国时代II', '帝國時代II', 'AOE2', 'AOE 2'],
    searchName: 'Age of Empires 2',
  },
  'plants-vs-zombies-hybrid-html5-2024': {
    en: 'Plants vs. Zombies Hybrid Edition',
    'zh-CN': '植物大战僵尸杂交版',
    'zh-TW': '植物大戰殭屍雜交版',
    searchAliases: ['杂交版', '雜交版', 'PVZ杂交版', 'PVZ雜交版', '疯狂戴夫', '瘋狂戴夫'],
    // The upstream catalog matches Latin text only, so the Chinese pages ask
    // for the English spelling of the mod.
    searchName: 'Plants vs Zombies Hybrid',
  },
  'plants-vs-zombies-html5-2009': {
    en: 'Plants vs. Zombies',
    'zh-CN': '植物大战僵尸',
    'zh-TW': '植物大戰殭屍',
    searchAliases: ['植物大战僵尸1', '植物大戰殭屍1', 'PvZ'],
    // The upstream catalog writes the title without the dots, and the spelling
    // with the dots answers with a different game, so the search asks for the
    // spelling the upstream knows.
    searchName: 'Plants VS Zombies',
  },
  'kartrider-html5-2026': {
    en: 'KartRider',
    'zh-CN': '跑跑卡丁车',
    'zh-TW': '跑跑卡丁車',
    searchAliases: ['卡丁车', '卡丁車', '泡泡卡丁车', '泡泡卡丁車', 'Kart Rider', 'PopKart'],
    // The upstream catalog answers with the Latin spelling of this game and
    // with the Chinese one, but the Latin spelling points at a single record.
    searchName: 'KartRider',
  },
  'tarzan-chuan-tian-guan-2-arcade-1998': {
    en: 'Tarzan 2',
    'zh-CN': '泰山闯天关2',
    'zh-TW': '泰山闖天關2',
    searchAliases: ['泰山', '泰山闯天关', '泰山闖天關', '水果机', 'Tarzan'],
    // The Latin spelling of this title also answers with the games of the
    // series and with the Disney films, so the search asks for the Chinese
    // spelling the upstream knows.
    searchName: '泰山闯天关2',
  },
  'mahjong-denshi-kiban-html5-1981': {
    en: 'Mahjong Denshi Kiban',
    'zh-CN': '电子基盘',
    'zh-TW': '電子基盤',
    searchAliases: ['电子基盘', '電子基盤', '电子麻将', '電子麻將', 'Denshi Kiban'],
    searchName: 'Mahjong Denshi Kiban',
  },
  'xin-jian-xia-qing-yuan-html5-2001': {
    en: 'Xin Jian Xia Qing Yuan',
    'zh-CN': '新剑侠情缘',
    'zh-TW': '新劍俠情緣',
    searchAliases: ['剑侠情缘', '劍俠情緣', '剑侠1', '独孤剑', '獨孤劍', 'Swordsman Love'],
    // The Latin spelling without the first character answers with two games of
    // the series, so the search asks for the Chinese spelling.
    searchName: '新剑侠情缘',
  },
  'jianxia-qingyuan-2-html5-2000': {
    en: 'Jianxia Qingyuan 2',
    'zh-CN': '剑侠情缘 - 贰',
    'zh-TW': '劍俠情緣 - 貳',
    searchAliases: ['剑侠情缘2', '劍俠情緣2', '剑侠2', '南宫飞云', '南宮飛雲'],
    searchName: 'Jianxia Qingyuan',
  },
  'chao-ji-dou-di-zhu-arcade-2007': {
    en: 'Super Dou Dizhu',
    'zh-CN': '超级斗地主',
    'zh-TW': '超級斗地主',
    searchAliases: ['超級鬥地主', '斗地主', '斗地主2', 'DDZ', 'Doudizhu'],
    searchName: 'Dou Dizhu',
  },
  'long-hu-bang-2-arcade-1996': {
    en: 'Long Hu Bang 2',
    'zh-CN': '龙虎榜 2',
    'zh-TW': '龍虎榜 2',
    searchAliases: ['龙虎榜', '龍虎榜', '龙虎', '龍虎', '水果机', '水果機', 'Dragon Tiger Board 2'],
    searchName: 'Long Hu Bang',
  },
  // The arcade board was sold in China under a Chinese title, and the second
  // entry is the unlicensed Chinese modification of it that carries its own
  // name in the arcade halls.
  'warriors-of-fate-ii-arcade-1992': {
    en: 'Warriors of Fate II',
    'zh-CN': '吞食天地II 赤壁之战',
    'zh-TW': '吞食天地II 赤壁之戰',
    searchAliases: ['三国志2', '三國志2', '吞食天地2', 'Warriors of Fate', 'Tenchi wo Kurau 2', 'Sangokushi II'],
    searchName: 'Warriors of Fate II',
  },
  'warriors-of-fate-ii-sanjiansheng-arcade-1993': {
    en: 'Warriors of Fate II - Sanjiansheng',
    'zh-CN': '吞食天地II 三剑圣',
    'zh-TW': '吞食天地II 三劍聖',
    searchAliases: ['三剑圣', '三劍聖', '三国志2 三剑圣', '吞食天地2 三剑圣'],
    searchName: 'Warriors of Fate II - Sanjiansheng',
  },
  // The two handheld titles the Game Boy guide recommends. Their Chinese pages
  // carry their own reviewed copy, so the pages can enter the index.
  'tetris-dx-gb-1998': {
    en: 'Tetris DX',
    'zh-CN': '俄罗斯方块 DX',
    'zh-TW': '俄羅方塊 DX',
    searchAliases: ['俄罗斯方块DX', '俄羅方塊DX', '俄罗斯方块dx'],
  },
  'pokemon-gold-gbc-1999': {
    en: 'Pokémon Gold',
    'zh-CN': '宝可梦 金',
    'zh-TW': '寶可夢 金',
    searchAliases: ['宝可梦金', '寶可夢金', '口袋妖怪金', '口袋妖怪金版'],
    searchName: 'Pokemon Gold',
  },
}

// The English pages carry the same alias coverage as the Chinese ones, so a
// search for a short form such as "GTA VC" finds the same title.
const englishGameAliases: Readonly<Record<string, string[]>> = {
  'vice-city-html5-2002': ['Grand Theft Auto Vice City', 'GTA VC', 'Vice City'],
  'grand-theft-auto-ps1-1997': ['Grand Theft Auto 1', 'GTA 1', 'GTA1'],
  'grand-theft-auto-2-ps1-1999': ['GTA 2', 'GTA2'],
  'grand-theft-auto-london-1969-ps1-1999': ['GTA London 1969', 'Grand Theft Auto London 1969'],
  'grand-theft-auto-chinatown-wars-nds-2009': ['GTA Chinatown Wars', 'Grand Theft Auto Chinatown Wars'],
  'bfcm-2026-skate-html5-2026': ['BFCM Skate', 'Black Friday Skate', 'Shopify BFCM Skate'],
  'age-of-empires-ii-dos-1999': ['Age of Empires 2', 'AoE 2', 'AOE2'],
  'plants-vs-zombies-hybrid-html5-2024': ['Plants vs Zombies Hybrid', 'PvZ Hybrid', 'Plants vs. Zombies Hybrid Edition'],
  'plants-vs-zombies-html5-2009': ['Plants vs. Zombies', 'PvZ'],
  'warriors-of-fate-ii-arcade-1992': ['Warriors of Fate', 'Tenchi wo Kurau 2', 'Sangokushi II'],
  'warriors-of-fate-ii-sanjiansheng-arcade-1993': ['Sanjiansheng', 'Sangokushi II Sanjiansheng'],
}

// Chinese search terms for the games whose Chinese pages are still outside the
// index. They help the on-site search find the page without publishing a page
// that carries untranslated copy.
const chineseSearchOnlyAliases: Readonly<Record<string, { en: string; aliases: string[] }>> = {
  'bfcm-2026-skate-html5-2026': {
    en: 'BFCM 2026 Skate',
    aliases: ['BFCM 2026 滑板', 'BFCM滑板', '黑五滑板游戏', 'Shopify 滑板游戏'],
  },
}

export function getReviewedChineseGameRouteIds() {
  return Object.keys(chineseGameNames)
}

export function getReviewedChineseGameName(game: PublicGame, locale: Locale) {
  if (locale !== 'zh-CN' && locale !== 'zh-TW') return null
  const entry = chineseGameNames[getGameNameKey(game)]
  if (!entry) return null

  return {
    displayName: `${entry[locale]}（${entry.en}）`,
    englishName: entry.en,
    localizedName: entry[locale],
    searchAliases: entry.searchAliases ?? [],
  }
}

export function getGameAlternateNames(game: PublicGame, locale: Locale) {
  if (locale === 'en') {
    return englishGameAliases[getGameNameKey(game)] ?? []
  }

  const entry = getReviewedChineseGameName(game, locale)
  return entry ? [entry.localizedName, entry.englishName, ...entry.searchAliases] : []
}

export function resolveChineseGameSearchQuery(query: string, locale: Locale) {
  const normalized = normalizeSearch(query)
  if (!normalized || (locale !== 'zh-CN' && locale !== 'zh-TW')) return query

  for (const entry of Object.values(chineseGameNames)) {
    const aliases = [entry['zh-CN'], entry['zh-TW'], entry.en, ...(entry.searchAliases ?? [])]
    if (aliases.some((alias) => normalizeSearch(alias) === normalized)) {
      return entry.searchName ?? entry.en
    }
  }

  for (const entry of Object.values(chineseSearchOnlyAliases)) {
    if (entry.aliases.some((alias) => normalizeSearch(alias) === normalized)) return entry.en
  }

  return query
}

function normalizeSearch(value: string) {
  return value.trim().toLocaleLowerCase().replace(/[\s：:（）()·.'’_-]+/g, '')
}

function normalizeSlug(value: string | undefined) {
  return value?.trim().toLowerCase() ?? ''
}

function getGameNameKey(game: PublicGame) {
  if (game.url_slug?.trim()) return normalizeSlug(game.url_slug)
  if (game._id === '69cc9932a1f847282b35b6a5') return 'super-mario-64-n64-1996'
  if (game._id === '69d19a43eb21396d6195a021') return 'new-super-mario-bros-nds-2006'
  return ''
}
