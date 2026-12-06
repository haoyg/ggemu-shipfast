import { getEuropeanCollectionCopy } from '#/lib/i18n/european-collection'
import { getRomanceCollectionCopy } from '#/lib/i18n/collection-copy'
import { chineseCollectionEditorials } from '#/lib/i18n/zh-CN-collection-editorial'
import {
  GameCollectionPage,
  type GameCollectionPageConfig,
} from '#/components/game-collection-page'
import type { Locale, PublicGame } from '#/lib/ggemu'

export const arcadeFaqs = [
  {
    question: 'Can I play classic arcade games online without downloading anything?',
    answer:
      'Yes. Supported arcade games on POKOPIE open from their game page in a modern browser, so you do not need to install a separate emulator.',
  },
  {
    question: 'Are these classic arcade games free to play?',
    answer:
      'Games listed in this collection can be opened online from POKOPIE. Availability and browser support can vary by title.',
  },
  {
    question: 'Can I play arcade games with a keyboard or controller?',
    answer:
      'Control support depends on the game player. Review the controls on each game page and connect a compatible controller before launching when gamepad input is supported.',
  },
  {
    question: 'Do classic arcade games work on mobile devices?',
    answer:
      'Some games work on current mobile browsers, while others are better suited to a desktop keyboard or controller. Support is shown on the individual game page.',
  },
]

export const arcadePageConfig: GameCollectionPageConfig = {
  routePath: '/en/arcade-games',
  heroTitle: 'Play Classic Arcade Games Online',
  heroDescription:
    'Play classic arcade games online in your browser, from fighting and shoot ’em up favorites to puzzle, racing, and platform games. Supported titles need no separate emulator download.',
  ctaLabel: 'Browse Arcade Games',
  libraryTitle: 'Classic Arcade Game Library',
  libraryDescription: (total) =>
    `Browse ${total} arcade games currently listed in the POKOPIE catalog.`,
  unavailableMessage: 'Arcade games are temporarily unavailable. Please check back soon.',
  featuredLabel: 'Featured classic arcade games',
  coverAlt: 'classic arcade game cover',
  articleTitle: 'Classic Arcade Games, Ready in Your Browser',
  articleParagraphs: [
    'Arcade games were designed around quick starts, clear goals, and one-more-run momentum. POKOPIE brings available classics into one browser collection, making it easier to find a game and reach its playable page.',
    'Explore head-to-head fighters, scrolling shooters, beat ’em ups, puzzle challenges, and score-driven racers. Each listing includes platform information, controls, and a browser player when that title is available online.',
    'For smoother play, use an up-to-date browser, close unnecessary tabs, and connect your controller before launching a game when you prefer gamepad controls.',
  ],
  benefits: [
    {
      icon: 'bolt',
      title: 'Quick browser access',
      body: 'Open a supported arcade game page without installing a separate emulator.',
    },
    {
      icon: 'gamepad',
      title: 'Keyboard and gamepad controls',
      body: 'Use the controls provided by each title and browser player.',
    },
    {
      icon: 'trophy',
      title: 'Score-driven classics',
      body: 'Discover games built for fast rounds, mastery, and replay value.',
    },
    {
      icon: 'monitor',
      title: 'Modern browser support',
      body: 'Play on a current desktop or mobile browser when the title supports it.',
    },
  ],
  genresTitle: 'Popular Arcade Game Types',
  genres: [
    {
      name: 'Fighting',
      description: 'One-on-one battles and martial arts',
      icon: 'boxing',
    },
    {
      name: 'Shoot ’em up',
      description: 'Fast scrolling arcade shooters',
      icon: 'rocket',
      matchTerms: ['Shoot', 'Shooter', 'Shmup'],
    },
    {
      name: 'Beat ’em up',
      description: 'Brawlers built around powerful combos',
      icon: 'dumbbell',
      matchTerms: ['Beat', 'Brawler', 'Action'],
    },
    {
      name: 'Puzzle',
      description: 'Quick-thinking classic challenges',
      icon: 'puzzle',
    },
    {
      name: 'Racing',
      description: 'High-speed arcade competition',
      icon: 'flag',
    },
    {
      name: 'Platform',
      description: 'Jump, run, and overcome obstacles',
      icon: 'platform',
    },
  ],
  faqs: arcadeFaqs,
}

const localizedArcadeCopy = {
  ko: { title: '무료 온라인 아케이드 게임 | 브라우저 플레이 | POKOPIE', description: '클래식 아케이드 격투, 슈팅, 퍼즐과 레이싱 게임을 둘러보세요. 상세 페이지에서 버전, 플레이 방법, 코인과 시작 버튼, 주요 조작키를 확인할 수 있습니다. 현재 기기에서 키보드나 게임패드를 지원하는지 살펴본 뒤 브라우저 플레이어를 실행하고, 긴 게임은 저장과 불러오기를 먼저 시험해 보세요.', heroTitle: '클래식 아케이드 게임', heroDescription: '격투, 슈팅, 퍼즐과 레이싱 게임을 찾아보세요.', ctaLabel: '아케이드 게임 보기', libraryTitle: '아케이드 게임 목록', libraryDescription: (total: number) => `게임 ${total}개`, unavailableMessage: '잠시 후 다시 시도하세요.', featuredLabel: '추천 아케이드 게임', coverAlt: '아케이드 게임 표지' },
  'zh-TW': {
    title: '在線玩經典街機遊戲 | 免下載瀏覽器遊玩 | POKOPIE', description: '在 POKOPIE 瀏覽格鬥、射擊、益智、賽車和平台類經典街機遊戲。打開遊戲詳情可查看版本、玩法、投幣、開始和主要操作按鍵，再確認目前裝置是否支援鍵盤或手把。啟動支援的瀏覽器播放器前，建議先測試主要動作鍵；較長流程也可先確認存檔和讀取功能是否正常。亦可從相關遊戲比較同類作品，選擇適合目前裝置與遊玩時間的內容。', heroTitle: '在線玩經典街機遊戲', heroDescription: '在瀏覽器中重溫經典街機遊戲，支持的遊戲無需單獨下載模擬器。', ctaLabel: '瀏覽街機遊戲', libraryTitle: '經典街機遊戲庫', libraryDescription: (total: number) => `瀏覽 POKOPIE 目錄中的 ${total} 款街機遊戲。`, unavailableMessage: '街機遊戲暫時不可用，請稍後再試。', featuredLabel: '精選經典街機遊戲', coverAlt: '經典街機遊戲封面',
  },
  'zh-CN': {
    ...chineseCollectionEditorials.arcade,
    title: '在线玩经典街机游戏 | 免下载浏览器游玩 | POKOPIE', description: '在 POKOPIE 的街机目录查找格斗、卷轴射击、清版动作、益智和赛车游戏。打开游戏封面查看版本和玩法，再确认浏览器播放器的投币、开始及动作按键。想用手机或手柄游玩，可先检查对应作品的设备支持。页面也说明本地双人选项和在线联机的区别，方便开玩前确认；长流程作品开始前，可先测试存档与读取是否可用。', heroTitle: '在线玩经典街机游戏', heroDescription: '在浏览器中重温经典街机游戏，支持的游戏无需单独下载模拟器。', ctaLabel: '浏览街机游戏', libraryTitle: '经典街机游戏库', libraryDescription: (total: number) => `浏览 POKOPIE 目录中的 ${total} 款街机游戏。`, unavailableMessage: '街机游戏暂时不可用，请稍后再试。', featuredLabel: '精选经典街机游戏', coverAlt: '经典街机游戏封面',
  },
  ja: {
    title: 'クラシックアーケードゲームをオンラインでプレイ | POKOPIE', description: 'POKOPIE で格闘、シューティング、パズル、レースなどのクラシックアーケードゲームを探せます。詳細ページでバージョン、遊び方、コイン投入、スタート、主要ボタンの割り当てを確認し、キーボードやゲームパッドが現在の端末で使えるか確かめてから対応プレイヤーを起動しましょう。長く遊ぶ場合はセーブと読み込みも先に試せます。', heroTitle: 'クラシックアーケードゲームをオンラインでプレイ', heroDescription: 'ブラウザーで名作アーケードゲームを楽しめます。対応タイトルは専用エミュレーター不要です。', ctaLabel: 'アーケードゲームを見る', libraryTitle: 'クラシックアーケードゲームライブラリ', libraryDescription: (total: number) => `POKOPIE に掲載されているアーケードゲーム ${total} 件を閲覧できます。`, unavailableMessage: 'アーケードゲームは一時的に利用できません。後でもう一度お試しください。', featuredLabel: 'おすすめアーケードゲーム', coverAlt: 'クラシックアーケードゲームのカバー',
  },
} as const

/**
 * The European and Romance copy is built on demand: it reads the copy of the
 * current locale, which the server hands to the browser with the document.
 */
function getArcadeCopy(locale: Locale) {
  if (locale === 'fr' || locale === 'de' || locale === 'it') {
    return getEuropeanCollectionCopy(locale, 'Arcade')
  }

  if (locale === 'es' || locale === 'pt') {
    return getRomanceCollectionCopy(locale, 'Arcade')
  }

  return localizedArcadeCopy[locale as keyof typeof localizedArcadeCopy]
}

export function getLocalizedArcadePageConfig(locale: Locale): GameCollectionPageConfig {
  if (locale === 'en') return arcadePageConfig
  return { ...arcadePageConfig, ...getArcadeCopy(locale), routePath: `/${locale}/arcade-games` }
}

export function getLocalizedArcadeCollection(locale: Locale) {
  const page = getLocalizedArcadePageConfig(locale)
  const copy = locale === 'en' ? null : getArcadeCopy(locale)
  return { breadcrumbName: locale === 'es' || locale === 'pt' ? copy?.heroTitle ?? '' : locale === 'ko' ? '아케이드 게임' : locale === 'zh-TW' ? '街機遊戲' : locale === 'ja' ? 'アーケードゲーム' : locale === 'en' ? 'Arcade Games' : '街机游戏', description: copy?.description ?? 'Play classic arcade games online in your browser. Browse fighting, shooting, puzzle, racing, and platform titles, then review controls and compatibility on each game page.', page, platform: 'Arcade', routePath: page.routePath, schemaName: page.heroTitle, title: copy?.title ?? 'Play Classic Arcade Games Online Free | POKOPIE' }
}

export function ArcadeGamesPage({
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
      config={getLocalizedArcadePageConfig(locale)}
      games={games}
      locale={locale}
      page={page}
      pages={pages}
      total={total}
    />
  )
}
