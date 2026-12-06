import { getEuropeanCollectionCopy } from '#/lib/i18n/european-collection'
import { getRomanceCollectionCopy } from '#/lib/i18n/collection-copy'
import {
  GameCollectionPage,
  type GameCollectionPageConfig,
} from '#/components/game-collection-page'
import type { Locale, PublicGame } from '#/lib/ggemu'

export const ps1Faqs = [
  {
    question: 'Can I play PS1 games online without downloading anything?',
    answer:
      'Yes. Supported PS1 games on POKOPIE launch directly from their game page in a modern browser, without requiring a separate emulator download.',
  },
  {
    question: 'Which browser works best for online PS1 games?',
    answer:
      'A current version of Chrome, Edge, Firefox, or Safari is recommended. Performance can vary by game, device, browser, and network connection.',
  },
  {
    question: 'Can I use a controller to play PS1 games online?',
    answer:
      'Controller support depends on the game player and browser. Connect your controller before launching a game and review the controls shown in the player.',
  },
  {
    question: 'Are all PlayStation 1 games available to play?',
    answer:
      'Availability changes over time. This page lists the PS1 titles currently available in the POKOPIE catalog.',
  },
]

export const ps1PageConfig: GameCollectionPageConfig = {
  routePath: '/en/ps1-games',
  heroTitle: 'Play PS1 Games Online',
  heroDescription:
    'Play PS1 games online in your browser and revisit classic PlayStation adventures, racers, RPGs, and fighting games. No separate emulator installation is required for supported titles.',
  ctaLabel: 'Browse PS1 Games',
  secondaryCta: {
    href: '/en/ps1-compatibility',
    label: 'Check browser compatibility',
  },
  libraryTitle: 'PS1 Game Library',
  libraryDescription: (total) =>
    `Browse ${total} PlayStation 1 games currently listed in the POKOPIE catalog.`,
  unavailableMessage: 'PS1 games are temporarily unavailable. Please check back soon.',
  featuredLabel: 'Featured PS1 games',
  coverAlt: 'PS1 game cover',
  articleTitle: 'The Best Way to Play PS1 Games in Your Browser',
  articleParagraphs: [
    'The original PlayStation built a library that crossed genres and generations. POKOPIE brings available PS1 titles into a focused browser collection, so you can move from discovery to a playable game page with fewer steps.',
    'Start with a familiar series or explore something new. Each game page includes the title, platform information, controls, and a browser player when that game is available online.',
    'For the most reliable experience, use an up-to-date browser, close unnecessary tabs, and connect a controller before launching the game if you prefer gamepad controls.',
  ],
  benefits: [
    {
      icon: 'bolt',
      title: 'Start in your browser',
      body: 'Open a supported game page and begin without installing a desktop emulator.',
    },
    {
      icon: 'gamepad',
      title: 'Keyboard and controller support',
      body: 'Use the controls provided by each game and browser player.',
    },
    {
      icon: 'grid',
      title: 'A focused PS1 library',
      body: 'Browse PlayStation classics in one dedicated collection.',
    },
    {
      icon: 'monitor',
      title: 'Built for modern browsers',
      body: 'Play on a current desktop or mobile browser when the game supports it.',
    },
  ],
  genresTitle: 'Popular PS1 Genres',
  genres: [
    { name: 'RPG', description: 'Explore a PS1 title', icon: 'wand' },
    { name: 'Racing', description: 'Explore a PS1 title', icon: 'steering' },
    { name: 'Action', description: 'Explore a PS1 title', icon: 'swords' },
    { name: 'Adventure', description: 'Explore a PS1 title', icon: 'compass' },
    { name: 'Fighting', description: 'Explore a PS1 title', icon: 'boxing' },
    { name: 'Sports', description: 'Explore a PS1 title', icon: 'ball' },
  ],
  faqs: ps1Faqs,
}

const localizedPs1Copy = {
  ko: { title: '무료 온라인 PS1 게임 | 브라우저 플레이 | POKOPIE', description: 'POKOPIE에서 초대 PlayStation의 RPG, 레이싱, 액션과 격투 게임을 둘러보세요. 상세 페이지에서 게임 버전, 플레이 방법, 키보드와 게임패드 조작, 현재 기기 호환성을 확인할 수 있습니다. 지원되는 브라우저 플레이어를 시작하기 전에 주요 버튼과 저장 기능도 먼저 시험해 보세요.', heroTitle: '온라인 PS1 게임', heroDescription: 'PlayStation의 RPG, 레이싱, 액션과 격투 게임을 찾아보세요.', ctaLabel: 'PS1 게임 보기', libraryTitle: 'PS1 게임 목록', libraryDescription: (total: number) => `PlayStation 게임 ${total}개`, unavailableMessage: '잠시 후 다시 시도하세요.', featuredLabel: '추천 PS1 게임', coverAlt: 'PS1 게임 표지' },
  'zh-TW': {
    title: '在線玩 PS1 遊戲 | 免下載 | POKOPIE', description: '在 POKOPIE 的初代 PlayStation（PS1）遊戲庫查找角色扮演、賽車、動作和格鬥作品，也可以從《古惑狼 2》等精選遊戲開始。打開詳情頁核對版本、玩法及鍵盤或手把操作。若不確定瀏覽器能否執行，可先使用 PS1 相容性檢測，再開啟支援的作品。開始較長流程前，可先測試播放器能否儲存並讀取進度。', heroTitle: '在線玩 PS1 遊戲', heroDescription: '在瀏覽器中重溫經典 PlayStation 冒險、賽車、RPG 和格鬥遊戲，支持的遊戲無需單獨安裝模擬器。', ctaLabel: '瀏覽 PS1 遊戲', libraryTitle: 'PS1 遊戲庫', libraryDescription: (total: number) => `瀏覽 POKOPIE 目錄中的 ${total} 款 PlayStation 1 遊戲。`, unavailableMessage: 'PS1 遊戲暫時不可用，請稍後再試。', featuredLabel: '精選 PS1 遊戲', coverAlt: 'PS1 遊戲封面',
  },
  'zh-CN': {
    title: '在线玩 PS1 游戏 | 免下载 | POKOPIE', description: '在 POKOPIE 浏览初代 PlayStation（PS1）的角色扮演、赛车、动作和格斗游戏。打开详情页查看版本、玩法、键盘或手柄操作和设备兼容性，再启动支持的浏览器版本，无需单独安装模拟器。准备玩长流程作品时，先测试主要按键、存档和读取功能，确认当前浏览器能够稳定可靠地保留进度后再继续。', heroTitle: '在线玩 PS1 游戏', heroDescription: '在浏览器中重温经典 PlayStation 冒险、赛车、RPG 和格斗游戏，支持的游戏无需单独安装模拟器。', ctaLabel: '浏览 PS1 游戏', libraryTitle: 'PS1 游戏库', libraryDescription: (total: number) => `浏览 POKOPIE 目录中的 ${total} 款 PlayStation 1 游戏。`, unavailableMessage: 'PS1 游戏暂时不可用，请稍后再试。', featuredLabel: '精选 PS1 游戏', coverAlt: 'PS1 游戏封面',
  },
  ja: {
    title: 'PS1 ゲームをオンラインでプレイ | ダウンロード不要 | POKOPIE', description: 'POKOPIE で初代 PlayStation の RPG、レース、アクション、格闘ゲームを探せます。詳細ページでバージョン、遊び方、キーボードやゲームパッドの操作、端末の対応状況を確認してから、対応するブラウザープレイヤーを起動しましょう。長編ゲームでは、序盤にセーブと読み込みを試し、進行状況を保持できるか確認することをおすすめします。', heroTitle: 'PS1 ゲームをオンラインでプレイ', heroDescription: 'ブラウザーで PlayStation の冒険、レース、RPG、格闘の名作を楽しめます。対応タイトルは専用エミュレーター不要です。', ctaLabel: 'PS1 ゲームを見る', libraryTitle: 'PS1 ゲームライブラリ', libraryDescription: (total: number) => `POKOPIE に掲載されている PlayStation 1 ゲーム ${total} 件を閲覧できます。`, unavailableMessage: 'PS1 ゲームは一時的に利用できません。後でもう一度お試しください。', featuredLabel: 'おすすめ PS1 ゲーム', coverAlt: 'PS1 ゲームのカバー',
  },
} as const

/**
 * The European and Romance copy is built on demand: it reads the copy of the
 * current locale, which the server hands to the browser with the document.
 */
function getPs1Copy(locale: Locale) {
  if (locale === 'fr' || locale === 'de' || locale === 'it') {
    return getEuropeanCollectionCopy(locale, 'PS1')
  }

  if (locale === 'es' || locale === 'pt') {
    return getRomanceCollectionCopy(locale, 'PS1')
  }

  return localizedPs1Copy[locale as keyof typeof localizedPs1Copy]
}

export function getLocalizedPs1PageConfig(locale: Locale): GameCollectionPageConfig {
  if (locale === 'en') return ps1PageConfig
  return { ...ps1PageConfig, ...getPs1Copy(locale), routePath: `/${locale}/ps1-games`, secondaryCta: undefined }
}

export function getLocalizedPs1Collection(locale: Locale) {
  const page = getLocalizedPs1PageConfig(locale)
  const copy = locale === 'en' ? null : getPs1Copy(locale)
  return { breadcrumbName: locale === 'es' || locale === 'pt' ? copy?.heroTitle ?? '' : locale === 'ko' ? 'PS1 게임' : locale === 'zh-TW' ? 'PS1 遊戲' : locale === 'ja' ? 'PS1 ゲーム' : locale === 'en' ? 'PS1 Games' : 'PS1 游戏', description: copy?.description ?? 'Explore PS1 RPGs, racing, action and fighting games on POKOPIE. Read browser controls, compatibility notes and game details before playing supported titles.', page, platform: 'PlayStation 1', routePath: page.routePath, schemaName: page.heroTitle, title: copy?.title ?? 'Play PS1 Games Online Free | No Download | POKOPIE' }
}

export function Ps1GamesPage({
  games,
  total,
  locale = 'en',
  page = 1,
  pages = 1,
}: {
  games: Array<PublicGame>
  total: number
  locale?: Locale
  page?: number
  pages?: number
}) {
  return (
    <GameCollectionPage
      config={getLocalizedPs1PageConfig(locale)}
      games={games}
      locale={locale}
      page={page}
      pages={pages}
      total={total}
    />
  )
}
