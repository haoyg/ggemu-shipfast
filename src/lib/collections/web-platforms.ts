import type { Locale } from '#/lib/ggemu'
import type {
  CollectionRouteConfig,
  PlatformCollectionCopy,
} from '#/lib/collections/types'

/**
 * The collections of the platforms that the browser runs on its own. They are
 * kept apart from the console collections because their copy talks about the
 * browser player instead of an emulator.
 */
export type WebPlatformKey = 'flash' | 'html5' | 'nds'

export const webPlatformKeys: ReadonlyArray<WebPlatformKey> = ['html5', 'flash', 'nds']

export const webPlatformSlugs: Record<WebPlatformKey, string> = {
  flash: 'flash-games',
  html5: 'html5-games',
  nds: 'nds-games',
}

/**
 * The name the platform carries on the page. The upstream writes FLASH in
 * capital letters, which reads like a shout inside a title or a heading.
 */
export const webPlatformDisplayNames: Record<WebPlatformKey, string> = {
  flash: 'Flash',
  html5: 'HTML5',
  nds: 'Nintendo DS',
}

export function isWebPlatformKey(key: string): key is WebPlatformKey {
  return key === 'html5' || key === 'flash' || key === 'nds'
}

export const webPlatformCollections = {
  html5: {
    routePath: '/en/html5-games',
    platform: 'HTML5',
    title: 'Play HTML5 Games Online Free | No Download | POKOPIE',
    description:
      'Play HTML5 games online in your browser. Browse action, puzzle, racing, and casual titles that run straight in a modern browser, with no separate emulator download.',
    schemaName: 'Play HTML5 Games Online',
    breadcrumbName: 'HTML5 Games',
    page: {
      routePath: '/en/html5-games',
      heroTitle: 'Play HTML5 Games Online',
      heroDescription:
        'Play HTML5 games online and revisit browser-native favorites across action, puzzle, racing, and casual genres.',
      ctaLabel: 'Browse HTML5 Games',
      libraryTitle: 'HTML5 Game Library',
      libraryDescription: 'Browse {total} HTML5 games currently listed in the POKOPIE catalog.',
      unavailableMessage: 'HTML5 games are temporarily unavailable. Please check back soon.',
      featuredLabel: 'Featured HTML5 games',
      coverAlt: 'HTML5 game cover',
      articleTitle: 'HTML5 Games That Run Straight in the Browser',
      articleParagraphs: [
        'HTML5 games were written for the web, so they need no console, no emulator and no install step. POKOPIE gathers the playable HTML5 titles of its catalog into one collection, so you can browse them by genre instead of guessing from a search box.',
        'Every title in this list has its own game page with the cover, the in-game languages, the controls that work on your device, and the games that people tend to play next. Open a title, read the details, then press play.',
        'The quickest way in is a short session: pick a puzzle or a racing game, learn the controls in the first minute, and leave the long campaigns for a second visit.',
      ],
      benefits: [
        { icon: 'bolt', title: 'No install step', body: 'Open a supported HTML5 game page and start from the browser.' },
        { icon: 'grid', title: 'One browser hub', body: 'Browse every HTML5 title of the catalog from a single page.' },
        { icon: 'gamepad', title: 'Keyboard or touch', body: 'Many titles accept a keyboard, a gamepad or a touch screen.' },
        { icon: 'monitor', title: 'Modern browsers', body: 'Use a current desktop or mobile browser when the game supports it.' },
      ],
      genresTitle: 'Popular HTML5 Genres',
      genres: [
        { name: 'Action', description: 'Fast browser action challenges', icon: 'swords' },
        { name: 'Puzzle', description: 'Short logic and match rounds', icon: 'puzzle' },
        { name: 'Racing', description: 'Quick speed and overtaking runs', icon: 'flag' },
        { name: 'Casual', description: 'Relaxed games for short breaks', icon: 'compass' },
        { name: 'Adventure', description: 'Exploration and story in the browser', icon: 'wand' },
        { name: 'Shooting', description: 'Aim, dodge and survive the waves', icon: 'rocket' },
      ],
      faqs: [
        {
          question: 'Do HTML5 games need a download or an emulator?',
          answer:
            'No. HTML5 games are written for the browser, so POKOPIE opens them from the game page without a separate emulator or install step.',
        },
        {
          question: 'Which HTML5 games work on a phone?',
          answer:
            'Many HTML5 titles are built for touch, while others expect a keyboard or a gamepad. Each game page states what the device supports, so you can check before you start.',
        },
        {
          question: 'Can I keep my progress in an HTML5 game?',
          answer:
            'It depends on the title. Some HTML5 games store progress in the browser and keep it between visits, others only hold the current session, so read the save note on the game page.',
        },
      ],
    },
  },
  flash: {
    routePath: '/en/flash-games',
    platform: 'FLASH',
    title: 'Play Flash Games Online Free | POKOPIE',
    description:
      'Play Flash games online in your browser. Browse the classic Flash catalogue of action, platform, puzzle and shooter games that the browser player loads without a plugin.',
    schemaName: 'Play Flash Games Online',
    breadcrumbName: 'Flash Games',
    page: {
      routePath: '/en/flash-games',
      heroTitle: 'Play Flash Games Online',
      heroDescription:
        'Play Flash games online and bring back the browser era of platformers, shooters, puzzles and one-button games.',
      ctaLabel: 'Browse Flash Games',
      libraryTitle: 'Flash Game Library',
      libraryDescription: 'Browse {total} Flash games currently listed in the POKOPIE catalog.',
      unavailableMessage: 'Flash games are temporarily unavailable. Please check back soon.',
      featuredLabel: 'Featured Flash games',
      coverAlt: 'Flash game cover',
      articleTitle: 'The Flash Games That Are Worth Opening Again',
      articleParagraphs: [
        'The Flash era produced a lot of small games that were made to be played in one sitting: a platform run, a tower stack, a hand of cards. This collection gathers those titles so the browser games of the 2000s stay easy to find.',
        'Each title opens on its own page with the cover, the controls the player expects, and the games that people tend to play next. That keeps the hunt short, because one page tells you whether a game deserves your time before you press play.',
        'Flash games are short by design, so they suit a break better than a long evening. Pick two or three from the list and there is still time for something else afterwards.',
      ],
      benefits: [
        { icon: 'bolt', title: 'Instant start', body: 'Open a supported Flash title and play without installing a plugin.' },
        { icon: 'gamepad', title: 'Simple controls', body: 'Many Flash games answer to a single key or to the mouse.' },
        { icon: 'grid', title: 'One catalogue page', body: 'See every Flash title of POKOPIE in a single list.' },
        { icon: 'monitor', title: 'Modern browser', body: 'The games load in the browser player of the current POKOPIE pages.' },
      ],
      genresTitle: 'Popular Flash Genres',
      genres: [
        { name: 'Platform', description: 'Run, jump and clear stages', icon: 'platform' },
        { name: 'Shooting', description: 'Aim, dodge and hold the line', icon: 'rocket' },
        { name: 'Puzzle', description: 'Logic and match challenges', icon: 'puzzle' },
        { name: 'Action', description: 'Arcade fights and reflex tests', icon: 'swords' },
        { name: 'Card and Board', description: 'Solitaire, poker and board games', icon: 'grid' },
        { name: 'Casual', description: 'Relaxed games for short breaks', icon: 'compass' },
      ],
      faqs: [
        {
          question: 'Can I still play Flash games in a browser?',
          answer:
            'Yes. The Flash titles listed here are served through the browser player of POKOPIE, so they start from the game page without installing a plugin.',
        },
        {
          question: 'Why does some old launcher still ask for Flash Player?',
          answer:
            'Older browsers and some third-party launchers still ask for the plugin, and that version of Flash cannot run a game. Use a current browser and open the title from its POKOPIE game page.',
        },
        {
          question: 'Do Flash games save my progress?',
          answer:
            'Saving differs from title to title. Many older Flash games keep the progress in the storage of the browser, so clearing the site data removes that save.',
        },
      ],
    },
  },
  nds: {
    routePath: '/en/nds-games',
    platform: 'Nintendo DS',
    title: 'Play Nintendo DS Games Online Free | POKOPIE',
    description:
      'Play Nintendo DS games online in your browser. Browse DS action, puzzle, sports and adventure games, each with its own page for the controls and the device notes.',
    schemaName: 'Play Nintendo DS Games Online',
    breadcrumbName: 'Nintendo DS Games',
    page: {
      routePath: '/en/nds-games',
      heroTitle: 'Play Nintendo DS Games Online',
      heroDescription:
        'Play Nintendo DS games online and revisit two-screen classics, from puzzle adventures to sports and action games.',
      ctaLabel: 'Browse Nintendo DS Games',
      libraryTitle: 'Nintendo DS Game Library',
      libraryDescription: 'Browse {total} Nintendo DS games currently listed in the POKOPIE catalog.',
      unavailableMessage: 'Nintendo DS games are temporarily unavailable. Please check back soon.',
      featuredLabel: 'Featured Nintendo DS games',
      coverAlt: 'Nintendo DS game cover',
      articleTitle: 'Nintendo DS Games That Still Fit on a Browser Page',
      articleParagraphs: [
        'The Nintendo DS library mixes puzzle games with touch-driven adventures and sports titles, and it is one of the harder catalogues to browse by name. This collection puts every supported title on one page, sorted by popularity, so the game you half remember is a click away.',
        'A DS game usually uses the lower screen for touch input and the upper one for the map or the status bar. A browser player stacks the two screens, which works well on a phone and less well on a desktop without a touch screen, so read the device note on the game page first.',
        'Saving is the other thing worth checking. Some DS titles keep the progress of the session only, and a long adventure is a poor place to find that out, so test the save and load buttons before the first boss.',
      ],
      benefits: [
        { icon: 'bolt', title: 'No separate emulator', body: 'Supported DS titles start from the browser player of the game page.' },
        { icon: 'gamepad', title: 'Two screens, one page', body: 'The player stacks the screens of the handheld for you.' },
        { icon: 'grid', title: 'A single DS hub', body: 'Browse every supported Nintendo DS title in one list.' },
        { icon: 'monitor', title: 'Device notes', body: 'Each game page explains what the browser player supports.' },
      ],
      genresTitle: 'Popular Nintendo DS Genres',
      genres: [
        { name: 'Puzzle', description: 'Touch puzzles and match rounds', icon: 'puzzle' },
        { name: 'Adventure', description: 'Story-driven handheld journeys', icon: 'compass' },
        { name: 'Action', description: 'Fast handheld action', icon: 'swords' },
        { name: 'Sports', description: 'Portable competitions', icon: 'ball' },
        { name: 'Platform', description: 'Side-scrolling challenges', icon: 'platform' },
        { name: 'RPG', description: 'Character and story progression', icon: 'wand' },
      ],
      faqs: [
        {
          question: 'Can I play Nintendo DS games online?',
          answer:
            'Supported Nintendo DS games listed on POKOPIE open from their game pages in a modern browser. Availability can vary by title and by device.',
        },
        {
          question: 'Do Nintendo DS games need a separate emulator download?',
          answer:
            'No separate emulator download is required for the supported titles. Open the game page and use the browser player when it is available.',
        },
        {
          question: 'How do the two screens of a DS game work in the browser?',
          answer:
            'The player stacks the two screens of the handheld. Touch input needs a touchscreen device, and the game page lists what the browser player supports for each title.',
        },
      ],
    },
  },
} satisfies Record<WebPlatformKey, CollectionRouteConfig>

/**
 * The copy of the three collections in the languages that translate the whole
 * collection page. The other languages keep the shared text of the site and
 * only get their own description, which is the part the search results show.
 */
export const webPlatformCopy = {
  'zh-CN': {
    html5: {
      title: '在线玩 HTML5 游戏 | 免下载 | POKOPIE',
      description:
        '在 POKOPIE 浏览 HTML5 游戏，这些作品直接在浏览器里运行，不需要安装模拟器或插件。目录覆盖动作、益智、赛车、休闲与射击等类型，每个作品都有自己的详情页，写着游戏内语言、当前设备支持的操作方式和接下来常玩的作品。开始前先确认键盘或触控是否灵敏，长流程作品建议先测试存档与读取功能。',
      schemaName: '在线玩 HTML5 游戏',
      breadcrumbName: 'HTML5 游戏',
      heroTitle: '在线玩 HTML5 游戏',
      heroDescription: '在浏览器里直接玩 HTML5 游戏，重温动作、益智、赛车与休闲类作品。',
      ctaLabel: '浏览 HTML5 游戏',
      libraryTitle: 'HTML5 游戏库',
      libraryDescription: '浏览 POKOPIE 目录中的 {total} 款 HTML5 游戏。',
      unavailableMessage: 'HTML5 游戏暂时不可用，请稍后再试。',
      featuredLabel: '精选 HTML5 游戏',
      coverAlt: 'HTML5 游戏封面',
      articleTitle: 'HTML5 游戏直接在浏览器里运行',
      articleParagraphs: [
        'HTML5 游戏本来就是为网页写的，不需要主机、不需要模拟器，也不用安装任何插件。POKOPIE 把目录中可玩的 HTML5 作品集中到这一页，可以按类型挑选，而不是在搜索框里猜名字。',
        '列表中的每个作品都有自己的详情页，写着封面、游戏内语言、当前设备支持的操作方式，以及玩家接下来常玩的作品。打开详情读一遍，再决定要不要开始。',
        '想快点进入游戏，可以先挑一局短的：谜题或赛车一类的作品，一分钟就能摸清操作，把长流程留给下次。',
      ],
    },
    flash: {
      title: '在线玩 Flash 游戏 | 免插件 | POKOPIE',
      description:
        '在 POKOPIE 浏览 Flash 游戏，收录经典网页小游戏，覆盖动作、平台跳跃、益智、射击与卡牌等类型。页面内的浏览器播放器会直接加载作品，不需要另外安装插件。点击封面进入详情页，可以查看游戏内语言、操作说明与设备支持，也能比较同类型的其它作品，再决定先玩哪一款。短局作品很适合休息时玩上几分钟。',
      schemaName: '在线玩 Flash 游戏',
      breadcrumbName: 'Flash 游戏',
      heroTitle: '在线玩 Flash 游戏',
      heroDescription: '在浏览器里重温网页小游戏时代：平台跳跃、射击、益智与单键作品。',
      ctaLabel: '浏览 Flash 游戏',
      libraryTitle: 'Flash 游戏库',
      libraryDescription: '浏览 POKOPIE 目录中的 {total} 款 Flash 游戏。',
      unavailableMessage: 'Flash 游戏暂时不可用，请稍后再试。',
      featuredLabel: '精选 Flash 游戏',
      coverAlt: 'Flash 游戏封面',
      articleTitle: '值得再打开一次的网页小游戏',
      articleParagraphs: [
        'Flash 时代留下了不少一次就能玩完的小作品：跑一段平台、堆一次方块、打一手纸牌。这一页把它们收在一起，好让 2000 年代的网页游戏仍然容易找到。',
        '每个作品都有自己的详情页，写着封面、玩家熟悉的按键，以及常被一起游玩的其它作品。查找因此变短了：一页就能看出一个游戏值不值得花时间。',
        'Flash 游戏本来就是短局设计，适合休息时玩，而不是留一整晚。从列表里挑两三款，之后还有时间做别的事。',
      ],
    },
    nds: {
      title: '在线玩 Nintendo DS 游戏 | POKOPIE',
      description:
        '在 POKOPIE 浏览 Nintendo DS 游戏，收录双屏掌机的解谜、冒险、体育、动作与角色扮演作品。支持的标题通过浏览器播放器启动，不必单独安装模拟器，列表按热度排列，也标出了每个作品的类型与语言。开始前请在详情页确认双屏显示方式、触控与按键支持，长篇冒险还应先测试存档和读取功能。',
      schemaName: '在线玩 Nintendo DS 游戏',
      breadcrumbName: 'Nintendo DS 游戏',
      heroTitle: '在线玩 Nintendo DS 游戏',
      heroDescription: '在浏览器里重温双屏掌机经典：解谜冒险、体育与动作作品。',
      ctaLabel: '浏览 Nintendo DS 游戏',
      libraryTitle: 'Nintendo DS 游戏库',
      libraryDescription: '浏览 POKOPIE 目录中的 {total} 款 Nintendo DS 游戏。',
      unavailableMessage: 'Nintendo DS 游戏暂时不可用，请稍后再试。',
      featuredLabel: '精选 Nintendo DS 游戏',
      coverAlt: 'Nintendo DS 游戏封面',
      articleTitle: '装进浏览器页面里的掌机作品',
      articleParagraphs: [
        'Nintendo DS 的目录把解谜游戏、触控冒险和体育作品放在一起，也因此很难按名字找。这一页把支持的标题集中列出并按热度排序，你记得一半的那款点开就能看到。',
        'DS 游戏常用下方屏幕触控，上方屏幕显示地图或状态栏。浏览器播放器会把两块屏幕叠起来，手机上体验较好，桌面端没有触摸屏时则要留意。开始前请先读详情页里的设备说明。',
        '存档同样值得先确认。有些 DS 作品只保留当前进度，长篇冒险打到一半才发现会前功尽弃并不划算，先测试存档与读取再去挑战第一个 boss。',
      ],
    },
  },
  'zh-TW': {
    html5: {
      title: '在線玩 HTML5 遊戲 | 免下載 | POKOPIE',
      description:
        '在 POKOPIE 瀏覽 HTML5 遊戲，這些作品直接以瀏覽器執行，不需要安裝模擬器或外掛。目錄涵蓋動作、益智、賽車、休閒與射擊等類型，每個作品都有自己的詳情頁，寫著遊戲內語言、目前裝置支援的操作方式與接下來常玩的作品。開始前先確認鍵盤或觸控是否反應靈敏，長篇作品建議先測試存檔與讀取功能。',
      schemaName: '在線玩 HTML5 遊戲',
      breadcrumbName: 'HTML5 遊戲',
      heroTitle: '在線玩 HTML5 遊戲',
      heroDescription: '直接在瀏覽器裡玩 HTML5 遊戲，重溫動作、益智、賽車與休閒類作品。',
      ctaLabel: '瀏覽 HTML5 遊戲',
      libraryTitle: 'HTML5 遊戲庫',
      libraryDescription: '瀏覽 POKOPIE 目錄中的 {total} 款 HTML5 遊戲。',
      unavailableMessage: 'HTML5 遊戲暫時不可用，請稍後再試。',
      featuredLabel: '精選 HTML5 遊戲',
      coverAlt: 'HTML5 遊戲封面',
      articleTitle: '直接跑在瀏覽器裡的 HTML5 遊戲',
      articleParagraphs: [
        'HTML5 遊戲本來就是為網頁寫的，不需要主機、不需要模擬器，也不用安裝任何外掛。POKOPIE 把目錄中可玩的 HTML5 作品集中到這一頁，可以按類型挑選，而不是在搜尋欄猜名字。',
        '清單中的每個作品都有自己的詳情頁，寫著封面、遊戲內語言、目前裝置支援的操作方式，以及玩家接下來常玩的作品。打開詳情讀一遍，再決定要不要開始。',
        '想快點進入遊戲，可以先挑一局短的：謎題或賽車一類的作品，一分鐘就能摸清操作，把長流程留到下次。',
      ],
    },
    flash: {
      title: '在線玩 Flash 遊戲 | 免外掛 | POKOPIE',
      description:
        '在 POKOPIE 瀏覽 Flash 遊戲，收錄經典網頁小遊戲，涵蓋動作、平台跳躍、益智、射擊與卡牌等類型。頁面內的瀏覽器播放器會直接載入作品，不需另外安裝外掛。點選封面進入詳情頁，可以查看遊戲內語言、操作說明與裝置支援，也能比較同類的其它作品，再決定先玩哪一款。短局作品很適合休息時玩幾分鐘。',
      schemaName: '在線玩 Flash 遊戲',
      breadcrumbName: 'Flash 遊戲',
      heroTitle: '在線玩 Flash 遊戲',
      heroDescription: '在瀏覽器裡重溫網頁小遊戲時代：平台跳躍、射擊、益智與單鍵作品。',
      ctaLabel: '瀏覽 Flash 遊戲',
      libraryTitle: 'Flash 遊戲庫',
      libraryDescription: '瀏覽 POKOPIE 目錄中的 {total} 款 Flash 遊戲。',
      unavailableMessage: 'Flash 遊戲暫時不可用，請稍後再試。',
      featuredLabel: '精選 Flash 遊戲',
      coverAlt: 'Flash 遊戲封面',
      articleTitle: '值得再打開一次的網頁小遊戲',
      articleParagraphs: [
        'Flash 時代留下不少一次就能玩完的小作品：跑一段平台、堆一次方塊、打一手紙牌。這一頁把它們收在一起，讓 2000 年代的網頁遊戲仍然容易找到。',
        '每個作品都有自己的詳情頁，寫著封面、玩家熟悉的按鍵，以及常被一起遊玩的其它作品。查找因此變短了：一頁就能看出一個遊戲值不值得花時間。',
        'Flash 遊戲本來就是短局設計，適合休息時玩，而不是留一整晚。從清單裡挑兩三款，之後還有時間做別的事。',
      ],
    },
    nds: {
      title: '在線玩 Nintendo DS 遊戲 | POKOPIE',
      description:
        '在 POKOPIE 瀏覽 Nintendo DS 遊戲，收錄雙螢幕掌機的解謎、冒險、運動、動作與角色扮演作品。支援的標題可透過瀏覽器播放器啟動，不必另外安裝模擬器，清單也標出了每個作品的類型與遊戲內語言。出發前請在詳情頁確認雙螢幕顯示方式、觸控與按鍵支援，長篇冒險還應先測試存檔與讀取功能。',
      schemaName: '在線玩 Nintendo DS 遊戲',
      breadcrumbName: 'Nintendo DS 遊戲',
      heroTitle: '在線玩 Nintendo DS 遊戲',
      heroDescription: '在瀏覽器裡重溫雙螢幕掌機經典：解謎冒險、運動與動作作品。',
      ctaLabel: '瀏覽 Nintendo DS 遊戲',
      libraryTitle: 'Nintendo DS 遊戲庫',
      libraryDescription: '瀏覽 POKOPIE 目錄中的 {total} 款 Nintendo DS 遊戲。',
      unavailableMessage: 'Nintendo DS 遊戲暫時不可用，請稍後再試。',
      featuredLabel: '精選 Nintendo DS 遊戲',
      coverAlt: 'Nintendo DS 遊戲封面',
      articleTitle: '裝進瀏覽器頁面裡的掌機作品',
      articleParagraphs: [
        'Nintendo DS 的目錄把解謎遊戲、觸控冒險和運動作品放在一起，因此很難按名字找。這一頁把支援的標題集中列出並依熱度排序，你記得一半的那款點開就能看到。',
        'DS 遊戲常用下方螢幕觸控，上方螢幕顯示地圖或狀態列。瀏覽器播放器會把兩塊螢幕疊起來，手機上體驗較好，桌面端沒有觸控螢幕時則要留意。開始前請先讀詳情頁裡的裝置說明。',
        '存檔同樣值得先確認。有些 DS 作品只保留當前進度，長篇冒險打到一半才發現會前功盡棄並不划算，先測試存檔與讀取再去挑戰第一個 boss。',
      ],
    },
  },
  ja: {
    html5: {
      title: 'HTML5 ゲームをオンラインでプレイ | ダウンロード不要 | POKOPIE',
      description:
        'POKOPIE で HTML5 ゲームを探せます。エミュレーターやプラグインのインストールなしで、ブラウザーのまま遊べる作品集です。アクション、パズル、レース、カジュアル、シューティングなどのジャンルがあり、探しやすい構成です。詳細ページでゲーム内言語、操作方法、端末への対応を確認してから始めてください。',
      schemaName: 'HTML5 ゲームをオンラインでプレイ',
      breadcrumbName: 'HTML5 ゲーム',
      heroTitle: 'HTML5 ゲームをオンラインでプレイ',
      heroDescription: 'ブラウザーのまま HTML5 ゲームを遊べます。アクション、パズル、レース、カジュアルの定番をまとめて。',
      ctaLabel: 'HTML5 ゲームを見る',
      libraryTitle: 'HTML5 ゲームライブラリ',
      libraryDescription: 'POKOPIE に掲載されている HTML5 ゲーム {total} 件を閲覧できます。',
      unavailableMessage: 'HTML5 ゲームは一時的に利用できません。後でもう一度お試しください。',
      featuredLabel: 'おすすめ HTML5 ゲーム',
      coverAlt: 'HTML5 ゲームのカバー',
      articleTitle: 'ブラウザーのまま動く HTML5 ゲーム',
      articleParagraphs: [
        'HTML5 ゲームは最初からウェブのために書かれた作品で、ゲーム機もエミュレーターもインストールも要りません。POKOPIE は遊べる HTML5 タイトルをこのページにまとめているため、検索バーでタイトルを当てる必要がありません。',
        '一覧の各タイトルには専用のページがあり、カバー、ゲーム内言語、現在の端末で使える操作、そして次に遊びたい作品を書いてあります。詳細を読ってから始めてください。',
        'すぐ楽しみたい場合は短いセッションから。謎題やレースなら 1 分で操作を覚えられるので、長めのストーリーは次の訪問に残しましょう。',
      ],
    },
    flash: {
      title: 'Flash ゲームをオンラインでプレイ | POKOPIE',
      description:
        'POKOPIE で Flash ゲームを探せます。アクション、プラットフォーム、パズル、シューティングなど、2000 年代のブラウザー向け作品を集めました。ページ内のプレイヤーが作品を読み込むため、プラグインの追加インストールは不要です。詳細ページで操作方法と端末対応を確認して、短いひと休み向きのタイトルから始めてください。',
      schemaName: 'Flash ゲームをオンラインでプレイ',
      breadcrumbName: 'Flash ゲーム',
      heroTitle: 'Flash ゲームをオンラインでプレイ',
      heroDescription: 'アクション、シューティング、パズル、1 つのキーで遊べる 2000 年代のブラウザゲームを集めました。',
      ctaLabel: 'Flash ゲームを見る',
      libraryTitle: 'Flash ゲームライブラリ',
      libraryDescription: 'POKOPIE に掲載されている Flash ゲーム {total} 件を閲覧できます。',
      unavailableMessage: 'Flash ゲームは一時的に利用できません。後でもう一度お試しください。',
      featuredLabel: 'おすすめ Flash ゲーム',
      coverAlt: 'Flash ゲームのカバー',
      articleTitle: 'もう一度開きたいブラウザゲーム',
      articleParagraphs: [
        'Flash の時代には、短い時間で遊べる小さなゲームが生まれました。プラットフォームを走るもの、積み木を積むもの、カードを配るもの、そのどれにも共通するのはすぐ始められることです。ページ内のプレイヤーが作品を読み込むため、ブラウザーのまま遊べます。',
        '各タイトルには専用のページがあり、カバー、操作方法、続けて遊びたい作品を確認できます。1 回のプレイは数分で終わるものが多く、短い休憩にちょうどよいゲームです。',
      ],
    },
    nds: {
      title: 'Nintendo DS ゲームをオンラインでプレイ | POKOPIE',
      description:
        'POKOPIE で Nintendo DS ゲームを探せます。二画面を使ったパズル、アドベンチャー、スポーツ、アクション、RPG を集めた一覧です。対応タイトルはブラウザープレイヤーから起動でき、専用のエミュレーターは不要です。二画面の表示方法とタッチ操作への対応は詳細ページで確認し、長編はセーブと読み込みを先に試してください。',
      schemaName: 'Nintendo DS ゲームをオンラインでプレイ',
      breadcrumbName: 'Nintendo DS ゲーム',
      heroTitle: 'Nintendo DS ゲームをオンラインでプレイ',
      heroDescription: '二画面のパズルからアドベンチャー、スポーツまで、DS の定番をブラウザーで。',
      ctaLabel: 'Nintendo DS ゲームを見る',
      libraryTitle: 'Nintendo DS ゲームライブラリ',
      libraryDescription: 'POKOPIE に掲載されている Nintendo DS ゲーム {total} 件を閲覧できます。',
      unavailableMessage: 'Nintendo DS ゲームは一時的に利用できません。後でもう一度お試しください。',
      featuredLabel: 'おすすめ Nintendo DS ゲーム',
      coverAlt: 'Nintendo DS ゲームのカバー',
      articleTitle: 'ブラウザーのページで楽しむ DS ゲーム',
      articleParagraphs: [
        'DS の一覧にはパズルも、タッチで遊ぶアドベンチャーも、スポーツも並び、名前だけで探すのは難しいカタログです。このページでは対応タイトルを人気順にまとめてあるので、記憶の端に残っている作品もすぐ開けます。',
        'DS ゲームは下の画面でタッチし，上の画面に地図や状態を表示するものがあります。ブラウザープレイヤーは二つの画面を縦に重ねます。スマートフォンでは扱いやすく，タッチ画面のないパソコンでは少し違う点に注意してください。',
        'セーブも先に確かめておく価値があります。セッション中だけ保持する作品もあるため，長い冒険を始める前にセーブと読み込みを試しておきましょう。',
      ],
    },
  },
  ko: {
    html5: {
      title: 'HTML5 게임을 온라인으로 플레이 | 다운로드 불필요 | POKOPIE',
      description:
        'POKOPIE에서 HTML5 게임을 찾아보세요. 에뮬레이터나 플러그인 설치 없이 브라우저에서 바로 실행되는 게임 목록입니다. 액션, 퍼즐, 레이싱, 캐주얼, 슈팅 등 다양한 장르가 있으며, 상세 페이지에서 조작법과 기기 호환성을 확인한 뒤 시작할 수 있습니다.',
      schemaName: 'HTML5 게임을 온라인으로 플레이',
      breadcrumbName: 'HTML5 게임',
      heroTitle: 'HTML5 게임을 온라인으로 플레이',
      heroDescription: '브라우저에서 바로 실행되는 HTML5 게임을 액션, 퍼즐, 레이싱, 캐주얼 장르로 살펴보세요.',
      ctaLabel: 'HTML5 게임 보기',
      libraryTitle: 'HTML5 게임 라이브러리',
      libraryDescription: 'POKOPIE에 등록된 HTML5 게임 {total}개를 둘러볼 수 있습니다.',
      unavailableMessage: 'HTML5 게임은 일시적으로 이용할 수 없습니다. 잠시 후 다시 시도해 주세요.',
      featuredLabel: '추천 HTML5 게임',
      coverAlt: 'HTML5 게임 표지',
      articleTitle: '브라우저에서 바로 실행되는 HTML5 게임',
      articleParagraphs: [
        'HTML5 게임은 처음부터 웹을 위해 만들어졌기 때문에게임기도 에뮬레이터도 설치 과정도 필요하지 않습니다. POKOPIE는 플레이할 수 있는 HTML5 작품을 한곳에 모아 장르별로 찾을 수 있게 했습니다.',
        '목록의 모든 작품에는 전용 상세 페이지가 있고, 표지와 게임 내부 언어, 현재 기기에서 동작하는 조작법, 그다음에 즐기기 좋은 작품을 함께 적어 두었습니다. 상세를 읽고 시작해 보세요.',
        '빨리 들어가고 싶다면 짧은 판부터 시작해 보세요. 퍼즐이나 레이싱 작품은 1분이면 조작을 익힐 수 있고, 긴 이야기는 다음 방문으로 남기면 됩니다.',
      ],
    },
    flash: {
      title: 'Flash 게임을 온라인으로 플레이 | POKOPIE',
      description:
        'POKOPIE에서 Flash 게임 목록을 살펴보세요. 2000년대 대표작인 액션, 플랫포머, 퍼즐, 슈팅 작품을 모았습니다. 페이지의 플레이어가 작품을 직접 불러오므로 플러그인을 따로 설치할 필요가 없습니다. 상세 페이지에서 조작법과 기기 호환성을 확인하고 짧게 즐기기 좋은 작품부터 시작해 보세요.',
      schemaName: 'Flash 게임을 온라인으로 플레이',
      breadcrumbName: 'Flash 게임',
      heroTitle: 'Flash 게임을 온라인으로 플레이',
      heroDescription: '플랫포머, 슈팅, 퍼즐, 한 키로 즐기는 2000년대 브라우저 게임을 모았습니다.',
      ctaLabel: 'Flash 게임 보기',
      libraryTitle: 'Flash 게임 라이브러리',
      libraryDescription: 'POKOPIE에 등록된 Flash 게임 {total}개를 둘러볼 수 있습니다.',
      unavailableMessage: 'Flash 게임은 일시적으로 이용할 수 없습니다. 잠시 후 다시 시도해 주세요.',
      featuredLabel: '추천 Flash 게임',
      coverAlt: 'Flash 게임 표지',
      articleTitle: '한 번 더 열어 보고 싶은 브라우저 게임',
      articleParagraphs: [
        'Flash 시대에는 한 판으로 끝나는 작은 게임이 많이 나왔습니다. 플랫폼을 뛰고, 탑을 쌓고, 카드 한 판을 두는 식입니다. 이 목록은 그런 작품을 모아 2000년대 브라우저 게임을 다시 찾기 쉽게 합니다.',
        '각 작품에는 전용 상세 페이지가 있어 표지, 익숙한 조작법, 함께 즐기기 좋은 다른 작품을 함께 알려 줍니다. 게임을 누르기 전에 한 페이지에서 그 가치를 확인할 수 있어 찾는 시간이 짧아집니다.',
        'Flash 게임은 원래 짧은 플레이를 염두에 두고 만들어졌기 때문에 긴 저녁보다 쉬는 시간에 어울립니다. 목록에서 두세 개만 골라도 여유가 남습니다.',
      ],
    },
    nds: {
      title: 'Nintendo DS 게임을 온라인으로 플레이 | POKOPIE',
      description:
        'POKOPIE에서 Nintendo DS 게임을 찾아보세요. 두 화면을 쓴 퍼즐, 어드벤처, 스포츠 작품을 모은 목록입니다. 지원되는 타이틀은 브라우저 플레이어로 실행되므로 에뮬레이터가 필요 없습니다. 화면 표시 방식과 터치 조작은 상세 페이지에서 확인하세요. 긴 게임은 세이브와 불러오기를 시험해 보세요.',
      schemaName: 'Nintendo DS 게임을 온라인으로 플레이',
      breadcrumbName: 'Nintendo DS 게임',
      heroTitle: 'Nintendo DS 게임을 온라인으로 플레이',
      heroDescription: '퍼즐, 어드벤처, 스포츠, 액션까지. 두 화면을 쓰는 DS 작품을 살펴보세요.',
      ctaLabel: 'Nintendo DS 게임 보기',
      libraryTitle: 'Nintendo DS 게임 라이브러리',
      libraryDescription: 'POKOPIE에 등록된 Nintendo DS 게임 {total}개를 둘러볼 수 있습니다.',
      unavailableMessage: 'Nintendo DS 게임은 일시적으로 이용할 수 없습니다. 잠시 후 다시 시도해 주세요.',
      featuredLabel: '추천 Nintendo DS 게임',
      coverAlt: 'Nintendo DS 게임 표지',
      articleTitle: '브라우저 페이지에서 만나는 DS 게임',
      articleParagraphs: [
        'Nintendo DS 목록에는 퍼즐 게임과 터치로 즐기는 어드벤처, 스포츠 작품이 함께 들어 있어 이름만으로 찾기 어렵습니다. 이 페이지에서는 지원되는 타이틀을 인기순으로 모아 한 번에 볼 수 있습니다.',
        'DS 게임은 아래 화면으로 터치하고 위 화면에 지도나 상태를 보여 주는 방식이 많습니다. 브라우저 플레이어는 두 화면을 겹쳐 주며, 휴대폰에서는 편하고 터치 화면이 없는 데스크톱에서는 조금 다를 수 있습니다. 시작 전에 상세 페이지의 기기 안내를 확인하세요.',
        '세이브 방식도 미리 확인할 만합니다. 어떤 DS 게임은 현재 플레이만 유지하므로, 긴 어드벤처를 시작하기 전에 세이브와 불러오기를 시험해 두는 편이 좋습니다.',
      ],
    },
  },
} as const satisfies Record<'ko' | 'zh-CN' | 'zh-TW' | 'ja', Record<WebPlatformKey, PlatformCollectionCopy>>

export type WebPlatformEditorial = {
  articleParagraphs: ReadonlyArray<string>
  articleTitle: string
}

/**
 * The article of every collection in the languages that share the rest of the
 * collection text. The article is the body a reader actually reads, so each
 * platform gets its own words here as well.
 */
export const webPlatformEditorial = {
  es: {
    html5: {
      articleTitle: 'Juegos HTML5 que se ejecutan en el navegador',
      articleParagraphs: [
        'Los juegos HTML5 se escribieron para la web, así que no necesitan consola, emulador ni instalación. Esta colección reúne los títulos jugables del catálogo de POKOPIE y los ordena por popularidad, para elegir por género en lugar de adivinar un nombre en el buscador.',
        'Cada título tiene su propia ficha con la portada, los idiomas del juego, los controles que admite tu dispositivo y los juegos que sueles abrir después. Empieza por uno corto, comprueba que el teclado o la pantalla táctil responden bien y deja las partidas largas para la segunda visita.',
      ],
    },
    flash: {
      articleTitle: 'Juegos Flash que merece la pena volver a abrir',
      articleParagraphs: [
        'La época Flash produjo muchos juegos pequeños pensados para una sola partida: un recorrido de plataformas, una torre de bloques, una mano de cartas. Esta página los reúne para que los juegos de navegador de los años 2000 sigan siendo fáciles de encontrar.',
        'Cada título se abre en su ficha con la portada, los comandos que espera y los juegos que suelen jugarse junto a él. Son partidas cortas por diseño: elige dos o tres y todavía quedará tiempo para otra cosa.',
      ],
    },
    nds: {
      articleTitle: 'Juegos de Nintendo DS para jugar en una página web',
      articleParagraphs: [
        'El catálogo de Nintendo DS mezcla puzles, aventuras táctiles y deportes, y eso hace difícil buscar por nombre. Esta colección reúne los títulos soportados en una sola página, ordenados por popularidad, para que el juego que recuerdas a medias esté a un clic.',
        'Un juego DS usa la pantalla inferior para el toque y la superior para el mapa o el estado. El reproductor apila las dos pantallas: se maneja bien en el móvil y menos en un ordenador sin pantalla táctil. Lee la nota del dispositivo en la ficha y prueba a guardar antes de una aventura larga.',
      ],
    },
  },
  pt: {
    html5: {
      articleTitle: 'Jogos HTML5 que rodam no navegador',
      articleParagraphs: [
        'Os jogos HTML5 foram escritos para a web, por isso não precisam de console, emulador nem instalação. Esta coleção reúne os títulos jogáveis do catálogo da POKOPIE e os ordena por popularidade, para você escolher pelo género em vez de adivinhar um nome na barra de pesquisa.',
        'Cada título tem a sua própria página com a capa, os idiomas do jogo, os comandos que o seu dispositivo aceita e os jogos que costumam abrir a seguir. Comece por um jogo curto, confirme que o teclado ou o ecrã sensível ao toque responde, e deixe as partidas longas para a próxima visita.',
      ],
    },
    flash: {
      articleTitle: 'Jogos Flash que vale a pena reabrir',
      articleParagraphs: [
        'A era Flash produziu muitos jogos pequenos pensados para uma só sessão: uma passagem de plataformas, uma torre de blocos, uma mão de cartas. Esta página junta-os para que os jogos de navegador dos anos 2000 continuem fáceis de encontrar.',
        'Cada título abre numa página com a capa, os comandos que espera e os jogos que costumam ser jogados em conjunto. São partidas curtas por natureza: escolha dois ou três e ainda sobra tempo para outra coisa.',
      ],
    },
    nds: {
      articleTitle: 'Jogos de Nintendo DS para jogar numa página web',
      articleParagraphs: [
        'O catálogo de Nintendo DS mistura puzzles, aventuras táteis e jogos de desporto, o que torna difícil procurar por nome. Esta coleção coloca os títulos suportados numa única página, ordenados por popularidade, para o jogo de que se lembra a meio ficar a um clique.',
        'Um jogo DS usa muitas vezes o ecrã inferior para o toque e o superior para o mapa ou o estado. O player sobrepõe os dois ecrãs: funciona bem num telemóvel e menos num computador sem ecrã sensível ao toque. Leia a nota do dispositivo na página e teste a gravação antes de uma aventura longa.',
      ],
    },
  },
  fr: {
    html5: {
      articleTitle: 'Les jeux HTML5 qui se lancent dans le navigateur',
      articleParagraphs: [
        'Les jeux HTML5 ont été écrits pour le web : ni console, ni émulateur, ni installation. Cette collection rassemble les titres jouables du catalogue POKOPIE et les classe par popularité, pour choisir par genre au lieu de deviner un titre dans la barre de recherche.',
        'Chaque jeu a sa propre fiche avec la couverture, les langues du jeu, les commandes acceptées par votre appareil et les titres que les joueurs ouvrent ensuite. Commencez par un jeu court, vérifiez que le clavier ou l’écran tactile répond, et gardez les longues sessions pour une autre visite.',
      ],
    },
    flash: {
      articleTitle: 'Les jeux Flash qui méritent qu’on y revienne',
      articleParagraphs: [
        'L’époque Flash a produit beaucoup de petits jeux conçus pour une seule partie : un parcours de plateforme, une pile de blocs, une main de cartes. Cette page les rassemble pour que les jeux de navigateur des années 2000 restent faciles à trouver.',
        'Chacun s’ouvre sur une fiche qui indique la couverture, les commandes attendues et les jeux souvent joués en comparaison. Ces titres sont courts par nature : choisissez-en deux ou trois, et il restera de la place pour autre chose ensuite.',
      ],
    },
    nds: {
      articleTitle: 'Les jeux Nintendo DS à jouer sur une page web',
      articleParagraphs: [
        'Le catalogue Nintendo DS mêle puzzles, aventures au stylet et jeux de sport, ce qui rend la recherche par nom assez difficile. Cette collection pose les titres pris en charge sur une seule page, classés par popularité, pour retrouver le jeu dont vous vous souvenez à moitié.',
        'Un jeu DS utilise souvent l’écran inférieur pour le toucher et l’écran supérieur pour la carte ou la barre d’état. Le lecteur empile les deux écrans : le résultat est confortable sur un téléphone et moins précis sur un ordinateur sans écran tactile. Lisez la note d’appareil sur la fiche, et testez la sauvegarde avant la première longue aventure.',
      ],
    },
  },
  de: {
    html5: {
      articleTitle: 'HTML5-Spiele, die direkt im Browser laufen',
      articleParagraphs: [
        'HTML5-Spiele wurden für das Web geschrieben, sie brauchen also weder Konsole noch Emulator und keine Installation. Diese Sammlung stellt die spielbaren Titel aus dem POKOPIE-Katalog nach Beliebtheit sortiert zusammen, damit du nach Genre auswählst, statt im Suchfeld einen Namen zu erraten.',
        'Jeder Titel hat eine eigene Seite mit Cover, Spiel-Sprachen, den Tasten, die dein Gerät unterstützt, und den Spielen, die danach oft geöffnet werden. Beginne mit einem kurzen Titel, prüfe, ob Tastatur oder Touchscreen reagieren, und lass lange Durchläufe für den nächsten Besuch.',
      ],
    },
    flash: {
      articleTitle: 'Flash-Spiele, die sich wieder lohnen',
      articleParagraphs: [
        'Die Flash-Zeit brachte viele kleine Spiele hervor, die auf eine Sitzung ausgelegt waren: ein Platformer-Lauf, ein Turm aus Blöcken, eine Runde Karten. Diese Seite sammelt sie, damit die Browser-Spiele der 2000er-Jahre leicht zu finden bleiben.',
        'Jeder Titel öffnet eine eigene Seite mit Cover, den erwarteten Tasten und den Spielen, die oft zusammen gespielt werden. Die Spiele sind von Natur aus kurz: wähle zwei oder drei aus, und danach bleibt noch Zeit für etwas anderes.',
      ],
    },
    nds: {
      articleTitle: 'Nintendo-DS-Spiele für eine Webseite',
      articleParagraphs: [
        'Der Nintendo-DS-Katalog mischt Puzzle, Touch-Abenteuer und Sportspiele, was die Suche nach Namen schwierig macht. Diese Sammlung legt alle unterstützten Titel auf eine Seite, nach Beliebtheit sortiert, damit das halb erinnerte Spiel nur einen Klick entfernt liegt.',
        'Ein DS-Spiel nutzt oft den unteren Bildschirm zum Tippen und den oberen für Karte oder Statusleiste. Der Player stapelt beide Bildschirme: Auf dem Smartphone liegt das gut, am Rechner ohne Touchscreen weniger sauber. Lies den Gerätehinweis auf der Seite und teste vor dem ersten langen Abenteuer das Speichern.',
      ],
    },
  },
  it: {
    html5: {
      articleTitle: 'Giochi HTML5 che girano nel browser',
      articleParagraphs: [
        'I giochi HTML5 sono stati scritti per il web, quindi non servono console, emulatori o installazioni. Questa raccolta mette insieme i titoli giocabili del catalogo POKOPIE e li ordina per popolarità, così scegli per genere invece di indovinare un titolo nella barra di ricerca.',
        'Ogni gioco ha una scheda con la copertina, le lingue del gioco, i comandi che il tuo dispositivo accetta e i titoli che spesso si aprono dopo. Comincia da uno breve, verifica che tastiera o schermo touch rispondano, e lascia le partite lunghe alla prossima visita.',
      ],
    },
    flash: {
      articleTitle: 'Giochi Flash che meritano un’altra partita',
      articleParagraphs: [
        'L’epoca Flash ha prodotto molti giochi piccoli pensati per una seduta sola: un tratto di piattaforme, una pila di mattoncini, una mano di carte. Questa pagina li raccoglie perché i giochi da browser degli anni Duemila restino facili da trovare.',
        'Ogni titolo si apre su una scheda con la copertina, i comandi attesi e i giochi che si giocano spesso insieme. Sono partite brevi per progetto: scegline due o tre e resterà tempo per altro.',
      ],
    },
    nds: {
      articleTitle: 'Giochi Nintendo DS da giocare in una pagina web',
      articleParagraphs: [
        'Il catalogo Nintendo DS mescola puzzle, avventure con il touch e giochi sportivi, e per questo è difficile cercare un titolo per nome. La raccolta mette i titoli supportati in una sola pagina, ordinati per popolarità, così il gioco che ricordi a metà è a un clic.',
        'Un gioco DS usa spesso lo schermo inferiore per il tocco e quello superiore per la mappa o lo stato. Il player impila i due schermi: si usa bene su uno smartphone e peggio su un computer senza touchscreen. Leggi la nota del dispositivo sulla scheda e prova a salvare prima di una avventura lunga.',
      ],
    },
  },
} as const satisfies Record<'de' | 'es' | 'fr' | 'it' | 'pt', Record<WebPlatformKey, WebPlatformEditorial>>

/**
 * The description of every collection in the languages that share the rest of
 * the collection text. Each platform gets its own sentences, so two pages of
 * the same language never read the same.
 */
export const webPlatformDescriptions = {
  es: {
    html5: 'Juega a juegos HTML5 en el navegador sin instalar emuladores. Acción, puzzles, carreras y azar que arrancan al instante, con controles y compatibilidad en cada ficha.',
    flash: 'Vuelve a los juegos Flash de la web. Plataformas, disparos, puzles y juegos de un botón que el reproductor del navegador carga sin instalar ningún plugin.',
    nds: 'Juega a juegos de Nintendo DS en el navegador. Puzles, aventuras, deportes y acción de doble pantalla, con páginas que explican el táctil y el guardado.',
  },
  pt: {
    html5: 'Jogue jogos HTML5 no navegador sem instalar emuladores. Ação, puzzles, corridas e azar que começam na hora, com controles e compatibilidade em cada ficha.',
    flash: 'Reviva os jogos Flash da web. Plataformas, tiros, puzzles e jogos de um botão que o player do navegador carrega sem instalar plugin, e cada página explica os comandos.',
    nds: 'Jogue jogos de Nintendo DS no navegador. Puzzles, aventuras, esportes e ação de duas telas, com páginas que explicam os controles de toque e o salvamento.',
  },
  fr: {
    html5: 'Jouez à des jeux HTML5 dans le navigateur sans émulateur. Action, puzzles, courses et hasard qui démarrent aussitôt, commandes et compatibilité indiquées par jeu.',
    flash: 'Revivez les jeux Flash du web. Plateformes, tirs, puzles et jeux à un bouton que le lecteur du navigateur charge sans plugin, et chaque fiche donne les commandes.',
    nds: 'Jouez aux jeux Nintendo DS dans le navigateur. Puzles, aventures, sports et actions à deux écrans, avec les pages qui expliquent le tactile et la sauvegarde.',
  },
  de: {
    html5: 'Spiele HTML5-Spiele im Browser ohne Emulator. Action, Rätsel, Rennen und Glücksspiele starten sofort, Steuerung und Kompatibilität stehen auf jeder Seite.',
    flash: 'Die Flash-Spiele der Webära zurückholen. Jump and Run, Shooter, Rätsel und Ein-Tasten-Spiele lädt der Browser-Player ohne zusätzliches Plugin.',
    nds: 'Nintendo-DS-Spiele im Browser spielen. Rätsel, Abenteuer, Sport und Action mit zwei Bildschirmen, und jede Seite erklärt Touch-Steuerung und Speichern.',
  },
  it: {
    html5: 'Giochi HTML5 nel browser senza emulatore. Azione, puzzle, corse e giochi d’azzardo che partono subito, con comandi e compatibilità in ogni scheda.',
    flash: 'Rivivi i giochi Flash del web. Piattaforme, spara, puzzle e giochi a un pulsante che il player del browser carica senza plugin, con i comandi descritti in ogni scheda.',
    nds: 'Giochi Nintendo DS nel browser. Puzzle, avventure, sport e azione a due schermi, con pagine che spiegano il touch, il salvataggio e la compatibilità del dispositivo.',
  },
} as const satisfies Record<'de' | 'es' | 'fr' | 'it' | 'pt', Record<WebPlatformKey, string>>

/**
 * The description of a collection in one language, when the language shares
 * the rest of the collection text with the other collections.
 */
export function getWebPlatformDescription(
  locale: Locale,
  key: WebPlatformKey,
): string | undefined {
  const descriptions = webPlatformDescriptions[locale as keyof typeof webPlatformDescriptions]

  return descriptions?.[key]
}
