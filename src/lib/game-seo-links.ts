import type { Locale, PublicGame } from '#/lib/ggemu'

export type GameSeoInternalLink = {
  label: string
  slug: string
  // A link that opens another page of the site instead of a game detail page.
  path?: '/$locale/gta-games'
}

const gameSeoLinkClusters: Array<Array<GameSeoInternalLink>> = [
  [
    { label: 'Play GTA: Vice City online', slug: 'vice-city-html5-2002' },
    { label: 'Play Grand Theft Auto online', slug: 'grand-theft-auto-ps1-1997' },
    { label: 'Play Grand Theft Auto 2 online', slug: 'grand-theft-auto-2-ps1-1999' },
    { label: 'Play Grand Theft Auto: London 1969 online', slug: 'grand-theft-auto-london-1969-ps1-1999' },
    { label: 'Play GTA: Chinatown Wars online', slug: 'grand-theft-auto-chinatown-wars-nds-2009' },
    { label: 'All GTA games', slug: 'gta-games', path: '/$locale/gta-games' },
  ],
  [
    { label: 'Play Crash Bandicoot 2 online', slug: 'crash-bandicoot-2-cortex-strikes-back-ps1-1997' },
    { label: 'Explore Hogwarts in Harry Potter', slug: 'harry-potter-and-the-philosopher-s-stone-ps1-2001' },
    { label: 'Play Tenchu 2 stealth missions', slug: 'tenchu-2-birth-of-the-stealth-assassins-ps1-2000' },
    { label: 'Plan pranks in Neighbours from Hell', slug: 'neighbours-from-hell-flash-2003' },
  ],
  [
    { label: 'Play Age of Empires II online', slug: 'age-of-empires-ii-dos-1999' },
    { label: 'Play Commandos: Behind Enemy Lines online', slug: 'commandos-dos-1998' },
    { label: 'Play Theme Hospital online', slug: 'theme-hospital-dos-1997' },
    { label: 'Play Romance of the Three Kingdoms IV online', slug: 'romance-of-the-three-kingdoms-iv-dos-1994' },
  ],
  [
    { label: 'Try Murdoku deduction puzzles', slug: 'murdoku-html5-2026' },
    { label: 'Try Onet Master tile matching', slug: 'onet-master-html5' },
  ],
  [
    {
      label: 'Play Plants vs. Zombies Hybrid Edition online',
      slug: 'plants-vs-zombies-hybrid-html5-2024',
    },
    {
      label: 'Play Plants vs. Zombies online',
      slug: 'plants-vs-zombies-html5-2009',
    },
    {
      label: 'Play Kingdom Rush tower defense online',
      slug: 'kingdom-rush-flash-2011',
    },
  ],
  [
    { label: 'Explore Three Wonders arcade games', slug: 'three-wonders-arcade-1991' },
    { label: 'Explore Pipi and Bibis arcade action', slug: 'pipi-and-bibis-other-1991' },
    { label: "Play The King of Fighters '97 online", slug: 'the-king-of-fighters-97-arcade-1997' },
    { label: 'Play Gals Panic online', slug: 'gals-panic-arcade' },
  ],
  [
    {
      label: 'Play Geometry Dash Advance online',
      slug: 'geometry-dash-advance-gba-2025',
    },
    {
      label: 'Play Space is Key online',
      slug: 'space-is-key-flash-2011',
    },
    {
      label: 'Play Rhythm Tengoku online',
      slug: 'rhythm-tengoku-japan-gba-2006',
    },
  ],
  [
    {
      label: 'Play Taiko Web online',
      slug: 'taiko-no-tatsujin-taiko-web-html5-2011',
    },
    {
      label: 'Play Taiko no Tatsujin DS online',
      slug: 'taiko-no-tatsujin-ds-touch-de-dokodon-nds-2005',
    },
    {
      label: 'Play Rhythm Heaven online',
      slug: 'rhythm-heaven-nds-2008',
    },
  ],
  [
    {
      label: 'Play BFCM 2026 Skate online',
      slug: 'bfcm-2026-skate-html5-2026',
    },
    {
      label: 'Play Spike GP online',
      slug: 'spike-gp-html5-2026',
    },
    {
      label: 'Play Hill Climb Racing online',
      slug: 'hill-climb-racing-html5-2012',
    },
    {
      label: 'Play Flowline online',
      slug: 'flowline-an-endless-mountain-html5',
    },
    {
      label: 'Play Winning Eleven 4 online',
      slug: 'winning-eleven-4-ps1-1999',
    },
  ],
  [
    {
      label: "Play Shonen Jump's One Piece online",
      slug: 'shonen-jump-s-one-piece-gba-2005',
    },
    {
      label: 'Play One Piece: Gigant Battle online',
      slug: 'one-piece-gigant-battle-nds-2011',
    },
    {
      label: 'Play One Piece Grand Battle online',
      slug: 'one-piece-grand-battle-swan-colosseum-wsc-2002',
    },
    {
      label: 'Play One Piece Swan Colosseum online',
      slug: 'from-tv-animation-one-piece-grand-battle-swan-colosseum-wsc-2002',
    },
    {
      label: "Play Disney's Lilo & Stitch online",
      slug: 'lilo-stitch-trouble-in-paradise-ps1-2002',
    },
    {
      label: 'Play Prince of Persia: The Sands of Time online',
      slug: 'prince-of-persia-the-sands-of-time-java-2003',
    },
  ],
  [
    {
      label: 'Play Warriors of Fate II online',
      slug: 'warriors-of-fate-ii-arcade-1992',
    },
    {
      label: 'Play the Sanjiansheng version of Warriors of Fate',
      slug: 'warriors-of-fate-ii-sanjiansheng-arcade-1993',
    },
    {
      label: 'Play Final Fight online',
      slug: 'final-fight-arcade-1989',
    },
    {
      label: 'Play Double Dragon online',
      slug: 'double-dragon-arcade',
    },
  ],
]

const chineseGameSeoLinkClusters: Array<Array<GameSeoInternalLink>> = [
  [
    { label: 'GTA 罪恶都市在线玩', slug: 'vice-city-html5-2002' },
    { label: '侠盗猎车手 PS1 游戏详情', slug: 'grand-theft-auto-ps1-1997' },
    { label: '侠盗猎车手 2 游戏详情', slug: 'grand-theft-auto-2-ps1-1999' },
    { label: '侠盗猎车手伦敦 1969 游戏详情', slug: 'grand-theft-auto-london-1969-ps1-1999' },
    { label: '侠盗猎车手唐人街战争 游戏详情', slug: 'grand-theft-auto-chinatown-wars-nds-2009' },
    { label: '全部 GTA 游戏合集', slug: 'gta-games', path: '/$locale/gta-games' },
  ],
  [
    { label: '太鼓 Web 网页版玩法', slug: 'taiko-no-tatsujin-taiko-web-html5-2011' },
    { label: '太鼓达人 DS 游戏详情', slug: 'taiko-no-tatsujin-ds-touch-de-dokodon-nds-2005' },
    { label: '节奏天国 DS 游戏详情', slug: 'rhythm-heaven-nds-2008' },
  ],
  [
    { label: '三国群英传 2 在线玩与存档说明', slug: 'san-guo-qun-ying-zhuan-2-html5-1998' },
    { label: '三国志 IV 游戏详情', slug: 'romance-of-the-three-kingdoms-iv-dos-1994' },
    { label: '三国杀网页版游戏详情', slug: 'sanguosha-html5-2011' },
    { label: '帝国时代2 在线玩与玩法说明', slug: 'age-of-empires-ii-dos-1999' },
    { label: '植物大战僵尸杂交版在线玩与玩法说明', slug: 'plants-vs-zombies-hybrid-html5-2024' },
    { label: '植物大战僵尸在线玩与玩法说明', slug: 'plants-vs-zombies-html5-2009' },
  ],
  [
    { label: '魂斗罗 NES 游戏详情', slug: 'contra-nes-1988' },
    { label: '双截龙 II NES 游戏详情', slug: 'double-dragon-ii-revenge-nes-1989' },
  ],
  [
    { label: '宝可梦绿宝石 GBA 游戏详情', slug: 'pokemon-emerald-gba-2004' },
    { label: '宝可梦红宝石 GBA 游戏详情', slug: 'pokemon-ruby-gba-2002' },
    { label: '宝可梦叶绿 GBA 游戏详情', slug: 'pokemon-leafgreen-game-boy-advance-2004' },
  ],
  [
    { label: '跑跑卡丁车在线玩与玩法说明', slug: 'kartrider-html5-2026' },
    { label: '头文字 D 游戏详情', slug: 'initial-d-ps1-1998' },
    { label: 'Roadster Rush 网页版游戏详情', slug: 'roadster-rush-html5-2020' },
  ],
  [
    { label: '新剑侠情缘在线玩与玩法说明', slug: 'xin-jian-xia-qing-yuan-html5-2001' },
    { label: '剑侠情缘 - 贰在线玩与玩法说明', slug: 'jianxia-qingyuan-2-html5-2000' },
    { label: '剑侠情缘外传：月影传说游戏详情', slug: 'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001' },
  ],
  [
    { label: '超级斗地主在线玩与玩法说明', slug: 'chao-ji-dou-di-zhu-arcade-2007' },
    { label: '电子基盘在线玩与玩法说明', slug: 'mahjong-denshi-kiban-html5-1981' },
    { label: '泰山闯天关2游戏详情', slug: 'tarzan-chuan-tian-guan-2-arcade-1998' },
    { label: '龙虎榜 2游戏详情', slug: 'long-hu-bang-2-arcade-1996' },
  ],
  [
    { label: '三国志2 吞食天地II 在线玩与玩法说明', slug: 'warriors-of-fate-ii-arcade-1992' },
    { label: '三国志2 三剑圣改版游戏详情', slug: 'warriors-of-fate-ii-sanjiansheng-arcade-1993' },
  ],
]

export function getGameSeoInternalLinks(game: PublicGame, locale: Locale) {
  if (locale !== 'en' && locale !== 'zh-CN') {
    return []
  }

  const currentSlug = game.url_slug?.trim().toLowerCase()
  const clusters = locale === 'zh-CN' ? chineseGameSeoLinkClusters : gameSeoLinkClusters
  const cluster = clusters.find((links) =>
    links.some((link) => link.slug === currentSlug),
  )

  return cluster?.filter((link) => link.slug !== currentSlug) ?? []
}
