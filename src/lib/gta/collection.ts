import type { GtaHubLocale } from '#/lib/gta/routes'

export type GtaHubGame = {
  slug: string
  platform: string
  platformLabel: string
  year: string
  developer: string
  cover: string
}

// The Grand Theft Auto family on POKOPIE. The list is short on purpose: every
// entry is a title that runs in the browser, so the page can answer the
// "GTA games" search with playable games instead of a link list.
export const gtaHubGames: Array<GtaHubGame> = [
  {
    slug: 'vice-city-html5-2002',
    platform: 'HTML5',
    platformLabel: 'HTML5',
    year: '2002',
    developer: 'Rockstar North',
    cover: 'https://storage.ggemu.com/games/6a28fe61ec40576a7a47667d/game_cover.jpg',
  },
  {
    slug: 'grand-theft-auto-ps1-1997',
    platform: 'PlayStation 1',
    platformLabel: 'PS1',
    year: '1997',
    developer: 'DMA Design',
    cover: 'https://storage.ggemu.com/games/69d1903feb21396d6195948b/game_cover.webp',
  },
  {
    slug: 'grand-theft-auto-2-ps1-1999',
    platform: 'PlayStation 1',
    platformLabel: 'PS1',
    year: '1999',
    developer: 'Rockstar Games',
    cover: 'https://storage.ggemu.com/games/69d1902ceb21396d6195942e/game_cover.jpg',
  },
  {
    slug: 'grand-theft-auto-london-1969-ps1-1999',
    platform: 'PlayStation 1',
    platformLabel: 'PS1',
    year: '1999',
    developer: 'Rockstar Canada',
    cover: 'https://storage.ggemu.com/games/69d19055eb21396d61959501/game_cover.jpg',
  },
  {
    slug: 'grand-theft-auto-chinatown-wars-nds-2009',
    platform: 'Nintendo DS',
    platformLabel: 'NDS',
    year: '2009',
    developer: 'Rockstar Leeds, Rockstar North',
    cover: 'https://storage.ggemu.com/games/69d19a47eb21396d6195a036/game_cover.webp',
  },
]

export const gtaHubFeaturedSlug = 'vice-city-html5-2002'

export type GtaHubCopy = {
  title: string
  description: string
  keywords: string
  breadcrumb: string
  eyebrow: string
  heading: string
  lead: string
  featuredTitle: string
  featuredBody: string
  featuredCta: string
  listTitle: string
  listIntro: string
  tableTitle: string
  tableCaption: string
  tableHeaders: { game: string; platform: string; year: string; developer: string; play: string }
  tipsTitle: string
  tips: Array<{ title: string; body: string }>
  faqTitle: string
  faqs: Array<{ question: string; answer: string }>
  ctaTitle: string
  ctaBody: string
  guideLabel: string
  guideBody: string
  footerNote: string
  gameNames: Record<string, string>
  gameNotes: Record<string, string>
}

const englishCopy: GtaHubCopy = {
  title: 'GTA Games: Play Grand Theft Auto Online Free | POKOPIE',
  description:
    'Play the GTA games in your browser. GTA: Vice City runs free in HTML5 right now, next to Grand Theft Auto, GTA 2, London 1969 and Chinatown Wars.',
  keywords:
    'GTA games, play GTA online, GTA games online, free GTA games, GTA: Vice City online, Grand Theft Auto online, GTA 2, Grand Theft Auto: London 1969, GTA: Chinatown Wars',
  breadcrumb: 'GTA games',
  eyebrow: 'Grand Theft Auto collection',
  heading: 'GTA games you can play in the browser',
  lead:
    'The Grand Theft Auto series is the reason the open-world action genre exists. POKOPIE collects five of its titles, and every one of them runs in the browser: no console, no download, no disc to hunt down.',
  featuredTitle: 'Play GTA: Vice City right now',
  featuredBody:
    'The 2002 open-world classic runs as an HTML5 port, so it starts in a browser tab instead of an emulator window. Drive through the palm-lined streets of Vice City, take the missions and watch the wanted level climb.',
  featuredCta: 'Play GTA: Vice City online',
  listTitle: 'Every GTA title on POKOPIE',
  listIntro:
    'The list runs from the first open-world release to the handheld spin-off. Each card opens the game page with the version details, the controls and the browser player.',
  tableTitle: 'GTA games compared',
  tableCaption:
    'The five Grand Theft Auto titles on POKOPIE with their original platform, release year and developer.',
  tableHeaders: {
    game: 'Game',
    platform: 'Platform',
    year: 'Year',
    developer: 'Developer',
    play: 'Play',
  },
  tipsTitle: 'How to play GTA in the browser',
  tips: [
    {
      title: 'Check the controls first',
      body: 'Steering, accelerating and the handbrake are bound to the arrow keys and W, A, S and D on the keyboard. A controller works too, but the mapping differs per game.',
    },
    {
      title: 'Save before a long session',
      body: 'The Vice City port adds a save manager to the game menu. Test saving and loading once before a mission run, because clearing the browser data removes the local saves.',
    },
    {
      title: 'Watch the wanted level',
      body: 'Every Grand Theft Auto title turns crime into a chase. Keep the missions separate from the free-roaming driving, or the police will use the whole session.',
    },
    {
      title: 'Give the first load a moment',
      body: 'The browser versions load their resources before the first frame. A short pause on a slow connection is normal and does not mean the game failed.',
    },
  ],
  faqTitle: 'GTA games: frequently asked questions',
  faqs: [
    {
      question: 'Can I play GTA games in the browser?',
      answer:
        'Yes. GTA: Vice City runs as an HTML5 port in your browser, and the other Grand Theft Auto titles on this page open in the POKOPIE player. No console and no download are needed, although the first start loads the game resources.',
    },
    {
      question: 'Is GTA: Vice City free to play?',
      answer:
        'GTA: Vice City is free to play in the browser on POKOPIE. Its game page shows the controls, the version details and the save manager before you start driving.',
    },
    {
      question: 'Which GTA game should I play first?',
      answer:
        'Start with GTA: Vice City for the most modern open world of the group. Grand Theft Auto and GTA 2 show how the series started, with the missions and the wanted star system that every later game copied.',
    },
    {
      question: 'How do I save my progress?',
      answer:
        'The Vice City port keeps every mission of the 2002 release and adds a save manager in the game menu. Save and load once before a long session, and remember that clearing the browser data can remove the local progress.',
    },
    {
      question: 'Are these the original GTA games?',
      answer:
        'They are the original releases by DMA Design, Rockstar North, Rockstar Canada and Rockstar Leeds, running through browser ports and emulations. Each game page lists the original platform, the release year and the developer.',
    },
  ],
  ctaTitle: 'More open-world games',
  ctaBody:
    'The GTA family belongs to the PS1 era of open-world action. The PS1 collection lists the rest of that generation, from the driving games to the fighting games.',
  guideLabel: 'Read: How to Play GTA Games in the Browser',
  guideBody:
    'Controls, saves, load times and what the browser versions leave out, in one English guide.',
  footerNote:
    'POKOPIE hosts browser ports and emulations of the original releases. The Grand Theft Auto name and the games belong to Rockstar Games.',
  gameNames: {
    'vice-city-html5-2002': 'GTA: Vice City',
    'grand-theft-auto-ps1-1997': 'Grand Theft Auto',
    'grand-theft-auto-2-ps1-1999': 'Grand Theft Auto 2',
    'grand-theft-auto-london-1969-ps1-1999': 'Grand Theft Auto: London 1969',
    'grand-theft-auto-chinatown-wars-nds-2009': 'Grand Theft Auto: Chinatown Wars',
  },
  gameNotes: {
    'vice-city-html5-2002':
      'Runs in the browser with no download. Drive a convertible through the 1980s streets, take the missions and keep the wanted level down.',
    'grand-theft-auto-ps1-1997':
      'The original open-world release. Steal cars, take the jobs one by one and learn the wanted star system that defined the series.',
    'grand-theft-auto-2-ps1-1999':
      'The top-down follow-up set in Vice City. Build a crew, protect your gang and switch weapons as the city turns hostile.',
    'grand-theft-auto-london-1969-ps1-1999':
      'The first Grand Theft Auto, set in 1969 London. Play the London missions, then the long haul out to the countryside.',
    'grand-theft-auto-chinatown-wars-nds-2009':
      'The handheld entry set in Liberty City. Run errands for the gangs on a Nintendo DS release that runs in the browser.',
  },
}

const simplifiedChineseCopy: GtaHubCopy = {
  title: 'GTA 游戏在线玩：罪恶都市与历代作品｜POKOPIE',
  description:
    '在浏览器免费玩 GTA 游戏。GTA 罪恶都市可直接网页运行，还有侠盗猎车手、GTA 2、伦敦 1969 与唐人街战争。',
  keywords:
    'GTA 游戏，GTA游戏在线玩，GTA 罪恶都市在线玩，侠盗猎车手在线玩，侠盗猎车手 2，侠盗猎车手伦敦1969，侠盗猎车手唐人街战争，免费 GTA 游戏',
  breadcrumb: 'GTA 游戏',
  eyebrow: 'Grand Theft Auto 系列合集',
  heading: '可以在浏览器里玩的 GTA 游戏',
  lead:
    '《侠盗猎车手》系列是开放世界动作游戏的起点。POKOPIE 收录了其中五款作品，全部可以在浏览器中直接运行：不需要主机，不需要下载，也不用到处找光盘。',
  featuredTitle: '立即玩 GTA 罪恶都市',
  featuredBody:
    '2002 年的开放世界经典以 HTML5 移植版运行，打开浏览器标签页就能开玩。开着车穿过棕榈树环绕的罪恶都市街头，接委托、完成任务，同时留意不断上涨的通缉等级。',
  featuredCta: '在线玩 GTA 罪恶都市',
  listTitle: 'POKOPIE 上的全部 GTA 作品',
  listIntro:
    '这份列表从最早的开放世界作品排到掌机改编作。每张卡片都会进入游戏详情页，可以看到版本信息、操作按键和浏览器播放器。',
  tableTitle: 'GTA 游戏对照表',
  tableCaption: 'POKOPIE 上的五款《侠盗猎车手》作品，以及它们的原始平台、发行年份与开发厂商。',
  tableHeaders: {
    game: '游戏',
    platform: '平台',
    year: '年份',
    developer: '开发厂商',
    play: '游玩',
  },
  tipsTitle: '在浏览器里玩 GTA 的几个要点',
  tips: [
    {
      title: '先确认按键',
      body: '转向、加速与手刹默认绑定在方向键和 W、A、S、D 上。手柄也能操作，但每款游戏的映射方式不同。',
    },
    {
      title: '长时间游玩前先存档',
      body: '罪恶都市的移植版在游戏菜单里加入了存档管理器。正式跑任务前先测试一次存档与读取，因为清理浏览器数据会清掉本地进度。',
    },
    {
      title: '留意通缉等级',
      body: '每一代《侠盗猎车手》都把犯罪变成追捕。任务与自由驾驶最好分开进行，否则警察会占掉整段游戏时间。',
    },
    {
      title: '首次加载需要一点时间',
      body: '浏览器版本会先加载资源再进入画面。网络较慢时短暂停顿属于正常现象，并不代表游戏出错。',
    },
  ],
  faqTitle: 'GTA 游戏常见问题',
  faqs: [
    {
      question: 'GTA 游戏可以在浏览器里玩吗？',
      answer:
        '可以。GTA 罪恶都市以 HTML5 移植版在浏览器中运行，本页其他《侠盗猎车手》作品也会在 POKOPIE 播放器中打开。无需主机，也无需下载，只是首次启动需要加载游戏资源。',
    },
    {
      question: 'GTA 罪恶都市可以免费玩吗？',
      answer:
        '可以，GTA 罪恶都市在 POKOPIE 的浏览器中免费游玩。游戏详情页会先说明按键、版本信息与存档管理器，再让你开始驾驶。',
    },
    {
      question: '我应该先玩哪一款 GTA？',
      answer:
        '想体验组群里最现代的开放世界，就从 GTA 罪恶都市开始。侠盗猎车手与 GTA 2 则展示系列的开端：任务结构与后来被无数作品沿用的通缉星系统。',
    },
    {
      question: '游戏进度怎么保存？',
      answer:
        '罪恶都市的移植版保留了 2002 年原版的全部任务，并在游戏菜单中加入存档管理器。长时间游玩前先存一次档并确认能读取，同时注意清理浏览器数据可能删除本地进度。',
    },
    {
      question: '这些是原版 GTA 游戏吗？',
      answer:
        '是的，它们是 DMA Design、Rockstar North、Rockstar Canada 与 Rockstar Leeds 的原版作品，通过浏览器移植与模拟器运行。每个游戏详情页都标注了原始平台、发行年份与开发厂商。',
    },
  ],
  ctaTitle: '更多开放世界游戏',
  ctaBody:
    'GTA 系列属于 PS1 时代的开放世界动作游戏。PS1 合集里还有那一代的其他作品，从竞速游戏到格斗游戏都能找到。',
  guideLabel: '阅读英文指南：如何在浏览器里玩 GTA',
  guideBody: '一篇英文指南，讲清操作、存档、加载时间，以及浏览器版本和原版的差别。',
  footerNote:
    'POKOPIE 提供原版作品的浏览器移植与模拟运行。《侠盗猎车手》系列名称与相关游戏版权归 Rockstar Games 所有。',
  gameNames: {
    'vice-city-html5-2002': 'GTA 罪恶都市',
    'grand-theft-auto-ps1-1997': '侠盗猎车手',
    'grand-theft-auto-2-ps1-1999': '侠盗猎车手 2',
    'grand-theft-auto-london-1969-ps1-1999': '侠盗猎车手：伦敦 1969',
    'grand-theft-auto-chinatown-wars-nds-2009': '侠盗猎车手：唐人街战争',
  },
  gameNotes: {
    'vice-city-html5-2002':
      '浏览器直接运行，无需下载。开着敞篷车穿过 1980 年代的街道完成任务，注意控制通缉等级。',
    'grand-theft-auto-ps1-1997':
      '系列初代开放世界作品。偷车、逐个接取任务，先熟悉后来被无数玩家模仿的通缉星系统。',
    'grand-theft-auto-2-ps1-1999':
      '俯视角续作，舞台是 Vice City。组建队伍、保护帮派，随着城市升温随时更换武器。',
    'grand-theft-auto-london-1969-ps1-1999':
      '最早的《侠盗猎车手》，舞台是 1969 年的伦敦。先跑完伦敦的任务，再挑战前往郊外的长途运送。',
    'grand-theft-auto-chinatown-wars-nds-2009':
      '掌机作品，舞台是自由城。为各路帮派跑腿，NDS 原版同样能在浏览器里游玩。',
  },
}

const traditionalChineseCopy: GtaHubCopy = {
  title: 'GTA 遊戲線上玩：罪惡都市與歷代作品｜POKOPIE',
  description:
    '在瀏覽器免費玩 GTA 遊戲。GTA 罪惡都市可直接在網頁執行，還有俠盜獵車手、GTA 2、倫敦 1969 與唐人街戰爭。',
  keywords:
    'GTA 遊戲，GTA遊戲線上玩，GTA 罪惡都市線上玩，俠盜獵車手線上玩，俠盜獵車手 2，俠盜獵車手倫敦1969，俠盜獵車手唐人街戰爭，免費 GTA 遊戲',
  breadcrumb: 'GTA 遊戲',
  eyebrow: 'Grand Theft Auto 系列合集',
  heading: '可以在瀏覽器裡玩的 GTA 遊戲',
  lead:
    '《俠盜獵車手》系列是開放世界動作遊戲的起點。POKOPIE 收錄其中五款作品，全部可以在瀏覽器中直接執行：不需要主機，不需要下載，也不用到處找光碟。',
  featuredTitle: '立即玩 GTA 罪惡都市',
  featuredBody:
    '2002 年的開放世界經典以 HTML5 移植版執行，打開瀏覽器分頁就能開玩。開著車穿過棕櫚樹環繞的罪惡都市街道，接委託、完成任務，同時留意不斷上升的通緝等級。',
  featuredCta: '線上玩 GTA 罪惡都市',
  listTitle: 'POKOPIE 上的全部 GTA 作品',
  listIntro:
    '這份列表從最早的開放世界作品排到掌機改編作。每張卡片都會進入遊戲詳情頁，可以查看版本資訊、操作按鍵與瀏覽器播放器。',
  tableTitle: 'GTA 遊戲對照表',
  tableCaption: 'POKOPIE 上的五款《俠盜獵車手》作品，以及它們的原始平台、發行年份與開發廠商。',
  tableHeaders: {
    game: '遊戲',
    platform: '平台',
    year: '年份',
    developer: '開發廠商',
    play: '遊玩',
  },
  tipsTitle: '在瀏覽器裡玩 GTA 的幾個重點',
  tips: [
    {
      title: '先確認按鍵',
      body: '轉向、加速與手煞車預設綁定在方向鍵和 W、A、S、D 上。手柄也能操作，但每款遊戲的對應方式不同。',
    },
    {
      title: '長時間遊玩前先存檔',
      body: '罪惡都市的移植版在遊戲選單裡加入了存檔管理器。正式跑任務前先測試一次存檔與讀取，因為清理瀏覽器資料會清掉本機進度。',
    },
    {
      title: '留意通緝等級',
      body: '每一代《俠盜獵車手》都把犯罪變成追捕。任務與自由駕駛最好分開進行，否則警察會佔掉整段遊戲時間。',
    },
    {
      title: '首次載入需要一點時間',
      body: '瀏覽器版本會先載入資源再進入畫面。網路較慢時短暫停頓屬於正常現象，並不代表遊戲出錯。',
    },
  ],
  faqTitle: 'GTA 遊戲常見問題',
  faqs: [
    {
      question: 'GTA 遊戲可以在瀏覽器裡玩嗎？',
      answer:
        '可以。GTA 罪惡都市以 HTML5 移植版在瀏覽器中執行，本頁其他《俠盜獵車手》作品也會在 POKOPIE 播放器中開啟。無需主機，也無需下載，只是首次啟動需要載入遊戲資源。',
    },
    {
      question: 'GTA 罪惡都市可以免費玩嗎？',
      answer:
        '可以，GTA 罪惡都市在 POKOPIE 的瀏覽器中免費遊玩。遊戲詳情頁會先說明按鍵、版本資訊與存檔管理器，再讓你開始駕駛。',
    },
    {
      question: '我應該先玩哪一款 GTA？',
      answer:
        '想體驗群組裡最現代的開放世界，就從 GTA 罪惡都市開始。俠盜獵車手與 GTA 2 則展示系列的開端：任務結構與後來被無數作品沿用的通緝星系統。',
    },
    {
      question: '遊戲進度怎麼儲存？',
      answer:
        '罪惡都市的移植版保留了 2002 年原版的全部任務，並在遊戲選單中加入存檔管理器。長時間遊玩前先存一次檔並確認能讀取，同時注意清理瀏覽器資料可能刪除本機進度。',
    },
    {
      question: '這些是原版 GTA 遊戲嗎？',
      answer:
        '是的，它們是 DMA Design、Rockstar North、Rockstar Canada 與 Rockstar Leeds 的原版作品，透過瀏覽器移植與模擬器執行。每個遊戲詳情頁都標註了原始平台、發行年份與開發廠商。',
    },
  ],
  ctaTitle: '更多開放世界遊戲',
  ctaBody:
    'GTA 系列屬於 PS1 時代的開放世界動作遊戲。PS1 合集裡還有那一代的其他作品，從競速遊戲到格鬥遊戲都能找到。',
  guideLabel: '閱讀英文指南：如何在瀏覽器裡玩 GTA',
  guideBody: '一篇英文指南，講清操作、存檔、載入時間，以及瀏覽器版本和原版的差別。',
  footerNote:
    'POKOPIE 提供原版作品的瀏覽器移植與模擬執行。《俠盜獵車手》系列名稱與相關遊戲版權屬 Rockstar Games 所有。',
  gameNames: {
    'vice-city-html5-2002': 'GTA 罪惡都市',
    'grand-theft-auto-ps1-1997': '俠盜獵車手',
    'grand-theft-auto-2-ps1-1999': '俠盜獵車手 2',
    'grand-theft-auto-london-1969-ps1-1999': '俠盜獵車手：倫敦 1969',
    'grand-theft-auto-chinatown-wars-nds-2009': '俠盜獵車手：唐人街戰爭',
  },
  gameNotes: {
    'vice-city-html5-2002':
      '瀏覽器直接執行，無需下載。開著敞篷車穿過 1980 年代的街道完成任務，注意控制通緝等級。',
    'grand-theft-auto-ps1-1997':
      '系列初代開放世界作品。偷車、逐個接取任務，先熟悉後來被無數玩家模仿的通緝星系統。',
    'grand-theft-auto-2-ps1-1999':
      '俯視角續作，舞台是 Vice City。組建隊伍、保護幫派，隨著城市升溫隨時更換武器。',
    'grand-theft-auto-london-1969-ps1-1999':
      '最早的《俠盜獵車手》，舞台是 1969 年的倫敦。先跑完倫敦的任務，再挑戰前往郊外的長途運送。',
    'grand-theft-auto-chinatown-wars-nds-2009':
      '掌機作品，舞台是自由城。為各路幫派跑腿，NDS 原版同樣能在瀏覽器裡遊玩。',
  },
}

const gtaHubCopies: Record<GtaHubLocale, GtaHubCopy> = {
  en: englishCopy,
  'zh-CN': simplifiedChineseCopy,
  'zh-TW': traditionalChineseCopy,
}

export function getGtaHubCopy(locale: GtaHubLocale) {
  return gtaHubCopies[locale]
}

export function getGtaHubGame(slug: string) {
  return gtaHubGames.find((game) => game.slug === slug)
}
