import { getEuropeanCollectionCopy } from '#/lib/i18n/european-collection'
import { getRomanceCollectionCopy } from '#/lib/i18n/collection-copy'
import { chineseCollectionEditorials } from '#/lib/i18n/zh-CN-collection-editorial'
import {
  GameCollectionPage,
  type GameCollectionPageConfig,
} from '#/components/game-collection-page'
import type { Locale, PublicGame } from '#/lib/ggemu'

export type PlatformCollectionKey =
  | 'gba'
  | 'n64'
  | 'nes'
  | 'segaGenesis'
  | 'snes'

export type PlatformCollectionConfig = {
  breadcrumbName: string
  description: string
  page: GameCollectionPageConfig
  platform: string
  routePath: string
  schemaName: string
  title: string
}

const localizedPlatformSlugs: Record<PlatformCollectionKey, string> = {
  gba: 'gba-games',
  n64: 'n64-games',
  nes: 'nes-games',
  segaGenesis: 'sega-genesis-games',
  snes: 'snes-games',
}

const chineseGbaEditorial = {
  articleTitle: 'GBA 游戏在线玩：先选游戏，再确认操作与存档',
  articleParagraphs: [
    '本页集中展示 POKOPIE 目录中的 Game Boy Advance 游戏。可以从下方游戏库挑选作品，也可以按动作、角色扮演或赛车等类型继续查找。点击封面进入游戏详情页，查看游戏内语言、玩法和启动入口。',
    '支持的游戏通过浏览器播放器启动，无需单独安装 GBA 模拟器。桌面键盘、手机触控和手柄是否可用，取决于具体游戏、播放器与设备；先检查详情页的操作说明，再开始游玩。',
    '游戏内保存与播放器的即时存档可能是两种不同功能。开始长流程 RPG 前，查看保存和读取菜单，并确认能恢复进度。更换浏览器、清理站点数据或使用无痕窗口可能影响本地保存的数据。',
  ],
  benefits: [
    { icon: 'grid', title: '按平台找游戏', body: '集中浏览 GBA 作品，从游戏封面进入详情页。' },
    { icon: 'monitor', title: '浏览器启动', body: '支持的游戏无需单独安装模拟器，首次启动仍需加载资源。' },
    { icon: 'platform', title: '查看操作方式', body: '开始前确认键盘、触控或手柄是否适合当前游戏。' },
    { icon: 'puzzle', title: '先确认存档', body: '长时间游玩前测试保存和读取，避免丢失进度。' },
  ],
  genresTitle: '按类型查找 GBA 游戏',
  genres: [
    { name: '动作', description: '战斗与反应挑战', icon: 'swords', matchTerms: ['Action', '动作'] },
    { name: '角色扮演', description: '冒险、养成与剧情', icon: 'wand', matchTerms: ['RPG', 'Role', '角色扮演'] },
    { name: '赛车', description: '竞速与驾驶挑战', icon: 'flag', matchTerms: ['Racing', '赛车'] },
    { name: '平台', description: '跳跃与关卡探索', icon: 'platform', matchTerms: ['Platform', '平台'] },
    { name: '冒险', description: '探索经典掌机世界', icon: 'compass', matchTerms: ['Adventure', '冒险'] },
    { name: '益智', description: '解谜与短局挑战', icon: 'puzzle', matchTerms: ['Puzzle', '益智'] },
  ],
  faqs: [
    { question: 'GBA 游戏可以在线玩吗？', answer: '支持的 Game Boy Advance 游戏可以从详情页通过浏览器播放器启动。在本页选择游戏，再查看对应版本的玩法和设备支持。' },
    { question: 'GBA 在线玩需要下载模拟器吗？', answer: '支持的浏览器版本无需单独安装模拟器。首次启动需要加载游戏资源，加载时间会受网络、设备和具体游戏影响。' },
    { question: '手机可以玩 GBA 游戏吗？', answer: '部分播放器提供触控按键，但并非每个游戏和设备都已验证。先查看详情页，再确认方向键和动作键能正常响应。' },
    { question: 'GBA 网页版怎么保存进度？', answer: '先查看游戏内保存和播放器存档菜单，并测试能否读取进度。不同播放器的保存方式可能不同，清理浏览器数据前请先确认是否可以导出备份。' },
    { question: '中文网站上的 GBA 游戏都是中文版吗？', answer: '不是。网站界面语言与游戏内语言独立，请查看游戏详情页的语言信息。' },
  ],
} satisfies Pick<GameCollectionPageConfig, 'articleTitle' | 'articleParagraphs' | 'benefits' | 'genresTitle' | 'genres' | 'faqs'>

const spanishPlatformDescriptions = new Map([
  ['Game Boy Advance', 'Explora juegos de Game Boy Advance, desde aventuras de bolsillo hasta RPG y carreras. Revisa cómo guardar la partida antes de iniciar un juego en el navegador.'],
  ['Famicom', 'Descubre juegos de NES y Famicom como Contra y Super Mario Bros. Consulta la versión y los controles de salto y disparo antes de jugar en el navegador.'],
])

const koreanPlatformEditorial = new Map([
  ['gba', {
    description: 'POKOPIE에서 Game Boy Advance의 휴대용 RPG, 액션과 레이싱 게임을 찾아보세요. 작품마다 지원하는 조작과 저장 방식이 다를 수 있으니, 상세 페이지에서 버전과 기기 호환성을 확인하고 긴 모험을 시작하기 전에 저장과 불러오기를 시험해 보세요.',
    articleTitle: 'GBA 게임을 시작하기 전에 조작과 저장 확인하기',
    articleParagraphs: ['짧게 즐길 액션이나 레이싱 게임부터 진행을 이어 가는 RPG까지, 목록에서 원하는 게임을 골라 상세 페이지를 여세요.', '키보드나 게임패드에서 방향키와 L, R 버튼에 어떤 입력이 배정되는지 확인하세요. 긴 게임은 초반에 저장한 뒤 불러올 수 있는지 시험해 보는 편이 좋습니다.'],
  }],
  ['snes', {
    description: 'POKOPIE에서 슈퍼 패미컴(SNES)의 16비트 액션, 플랫폼 게임, RPG와 레이싱 작품을 둘러보세요. 게임의 버전과 언어를 확인하고, 버튼이 많은 작품은 방향키와 어깨 버튼 배치를 살펴본 뒤 지원되는 브라우저 플레이어를 시작하세요. 긴 게임은 저장과 불러오기도 먼저 시험해 보세요.',
    articleTitle: '슈퍼 패미컴 게임의 버전과 버튼 배치 살펴보기',
    articleParagraphs: ['슈퍼 패미컴 목록에서는 16비트 플랫폼 게임, 액션, 레이싱과 RPG를 찾아볼 수 있습니다. 이름이 같은 작품이라도 지역이나 버전에 따라 언어가 다를 수 있습니다.', '플레이하기 전에 방향키, 네 개의 앞면 버튼과 어깨 버튼이 키보드나 게임패드에 어떻게 연결되는지 확인하세요.'],
  }],
])

const localizedPlatformCopy = {
  es: Object.fromEntries(Object.entries({ gba: 'Game Boy Advance', n64: 'Nintendo 64', nes: 'Famicom', segaGenesis: 'Sega Genesis', snes: 'Super Famicom' }).map(([key, name]) => [key, getRomanceCollectionCopy('es', name)])) as Record<PlatformCollectionKey, ReturnType<typeof getRomanceCollectionCopy>>,
  pt: Object.fromEntries(Object.entries({ gba: 'Game Boy Advance', n64: 'Nintendo 64', nes: 'Famicom', segaGenesis: 'Sega Genesis', snes: 'Super Famicom' }).map(([key, name]) => [key, getRomanceCollectionCopy('pt', name)])) as Record<PlatformCollectionKey, ReturnType<typeof getRomanceCollectionCopy>>,
  ko: Object.fromEntries(Object.entries({ gba: 'Game Boy Advance', n64: 'Nintendo 64', nes: 'Famicom', segaGenesis: 'Sega Genesis', snes: 'Super Famicom' }).map(([key, value]) => [key, {
    title: `${value} 온라인 게임 | POKOPIE`, description: `POKOPIE에서 ${value} 게임 목록을 살펴보고 다음에 즐길 클래식 작품을 골라보세요. 게임 표지를 열면 작품 소개, 조작법과 기기 호환성을 확인할 수 있습니다. 관련 게임도 비교하고, 키보드나 게임패드 지원을 확인한 뒤 지원되는 작품을 브라우저 플레이어에서 시작하세요.`, schemaName: `${value} 게임`, breadcrumbName: `${value} 게임`,
    heroTitle: `${value} 온라인 게임`, heroDescription: '설치 없이 브라우저에서 클래식 게임을 찾아보세요.', ctaLabel: '게임 보기', libraryTitle: '게임 목록', libraryDescription: (total: number) => `게임 ${total}개`, unavailableMessage: '게임을 불러오지 못했습니다. 잠시 후 다시 시도하세요.', featuredLabel: '추천 게임', coverAlt: '게임 표지',
  }])) as Record<PlatformCollectionKey, { title: string; description: string; schemaName: string; breadcrumbName: string; heroTitle: string; heroDescription: string; ctaLabel: string; libraryTitle: string; libraryDescription: (total: number) => string; unavailableMessage: string; featuredLabel: string; coverAlt: string }>,
  'zh-TW': {
    gba: {
      title: '在線玩 GBA 遊戲 | 免下載 | POKOPIE',
      description: '在 POKOPIE 找尋 Game Boy Advance（GBA）的掌機冒險、角色扮演和賽車遊戲。選好作品後，先核對版本、遊戲語言和裝置相容性，再確認鍵盤或手把可否操作方向鍵與 L、R 鍵。若要玩較長的冒險，建議先測試播放器能否儲存並讀取進度；開始前亦可先測試主要動作鍵，確認輸入反應正常。',
      articleTitle: 'GBA 遊戲開始前，先確認按鍵和存檔',
      articleParagraphs: ['從清單挑選掌機作品並打開遊戲詳情。開玩前可測試方向鍵與 L、R 鍵，並確認遊戲內存檔或播放器的存檔能否讀取。'],
      schemaName: '在線玩 GBA 遊戲',
      breadcrumbName: 'GBA 遊戲',
      heroTitle: '在線玩 GBA 遊戲',
      heroDescription: '在瀏覽器中在線玩 GBA 遊戲，重溫 Game Boy Advance 上的動作、RPG、賽車、平臺和冒險經典。支持的遊戲無需單獨下載模擬器。',
      ctaLabel: '瀏覽 GBA 遊戲',
      libraryTitle: 'GBA 遊戲庫',
      libraryDescription: (total: number) => `瀏覽 POKOPIE 目錄中的 ${total} 款 Game Boy Advance 遊戲。`,
      unavailableMessage: 'GBA 遊戲暫時不可用，請稍後再試。',
      featuredLabel: '精選 GBA 遊戲',
      coverAlt: 'GBA 遊戲封面',
    },
    n64: {
      title: '在線玩 N64 遊戲 | 免下載 | POKOPIE',
      description: '在 POKOPIE 瀏覽 Nintendo 64（N64）的 3D 平台、賽車、體育、動作和冒險遊戲。打開詳情可查看版本、玩法和裝置相容性，再確認鍵盤或手把的類比搖桿、鏡頭與主要按鍵配置。啟動支援的瀏覽器播放器後，建議先在短關卡測試操作靈敏度；較長流程也應先確認存檔和讀取功能是否正常運作。',
      schemaName: '在線玩 N64 遊戲',
      breadcrumbName: 'N64 遊戲',
      heroTitle: '在線玩 N64 遊戲',
      heroDescription: '在線重溫 Nintendo 64 的 3D 平臺、賽車、體育、動作和冒險經典，從瀏覽器直接開始遊戲。',
      ctaLabel: '瀏覽 N64 遊戲',
      libraryTitle: 'N64 遊戲庫',
      libraryDescription: (total: number) => `瀏覽 POKOPIE 目錄中的 ${total} 款 Nintendo 64 遊戲。`,
      unavailableMessage: 'N64 遊戲暫時不可用，請稍後再試。',
      featuredLabel: '精選 N64 遊戲',
      coverAlt: 'N64 遊戲封面',
    },
    nes: {
      title: '在線玩 NES 遊戲 | 免下載 | POKOPIE',
      description: '在 POKOPIE 瀏覽紅白機（NES）的 8 位元動作、平台、射擊、益智和冒險遊戲。打開作品詳情可核對版本、遊戲語言、方向鍵與 A、B、Start、Select 按鍵，再確認目前裝置是否支援鍵盤或手把。啟動支援的瀏覽器版本前，可先測試主要動作鍵；雙人或長流程作品也應確認第二位玩家輸入與存檔功能。',
      schemaName: '在線玩 NES 遊戲',
      breadcrumbName: 'NES 遊戲',
      heroTitle: '在線玩 NES 遊戲',
      heroDescription: '在線重溫塑造動作、平臺、益智、體育和冒險遊戲的 8 位經典作品，支持的遊戲可以直接從詳情頁開始。',
      ctaLabel: '瀏覽 NES 遊戲',
      libraryTitle: 'NES 遊戲庫',
      libraryDescription: (total: number) => `瀏覽 POKOPIE 目錄中的 ${total} 款 NES 遊戲。`,
      unavailableMessage: 'NES 遊戲暫時不可用，請稍後再試。',
      featuredLabel: '精選 NES 遊戲',
      coverAlt: 'NES 遊戲封面',
    },
    segaGenesis: {
      title: '在線玩 Sega Genesis 遊戲 | POKOPIE',
      description: '在 POKOPIE 瀏覽 Sega Genesis（Mega Drive）的 16 位元經典遊戲，從橫向捲軸動作、平台跳躍、格鬥和賽車作品中挑選。進入詳情後先核對遊戲版本及裝置支援。部分遊戲的操作會用到額外按鍵，啟動瀏覽器播放器前可先查看手把或鍵盤的對應配置；較長流程也應先測試存檔與讀取。',
      articleTitle: 'Mega Drive 與 Genesis 的版本和按鍵',
      articleParagraphs: ['各地區的遊戲名稱與語言可能不同，請在詳情頁核對版本。開始格鬥或動作遊戲前，確認播放器如何對應三鍵或六鍵手把。'],
      schemaName: '在線玩 Sega Genesis 遊戲',
      breadcrumbName: 'Sega Genesis 遊戲',
      heroTitle: '在線玩 Sega Genesis 遊戲',
      heroDescription: '在線重溫 Sega Genesis 的動作、平臺、賽車、格鬥和體育經典，支持的遊戲可以直接從瀏覽器開始。',
      ctaLabel: '瀏覽 Sega Genesis 遊戲',
      libraryTitle: 'Sega Genesis 遊戲庫',
      libraryDescription: (total: number) => `瀏覽 POKOPIE 目錄中的 ${total} 款 Sega Genesis 遊戲。`,
      unavailableMessage: 'Sega Genesis 遊戲暫時不可用，請稍後再試。',
      featuredLabel: '精選 Sega Genesis 遊戲',
      coverAlt: 'Sega Genesis 遊戲封面',
    },
    snes: {
      title: '在線玩 SNES 遊戲 | 免下載 | POKOPIE',
      description: '在 POKOPIE 瀏覽超級任天堂 SNES 遊戲，從 Super Nintendo 的角色扮演、平台跳躍、賽車、動作與冒險作品中挑選想玩的經典。點選遊戲封面進入詳情，查閱玩法、版本和操作說明，再確認目前裝置與鍵盤或手把的支援情況。支援的作品可以透過瀏覽器播放器啟動，無需另外安裝模擬器，亦可從相關遊戲繼續探索。',
      schemaName: '在線玩 SNES 遊戲',
      breadcrumbName: 'SNES 遊戲',
      heroTitle: '在線玩 SNES 遊戲',
      heroDescription: '在線重溫 Super Nintendo 的 16 位 RPG、平臺、賽車、動作和冒險經典，支持的遊戲可以直接從瀏覽器開始。',
      ctaLabel: '瀏覽 SNES 遊戲',
      libraryTitle: 'SNES 遊戲庫',
      libraryDescription: (total: number) => `瀏覽 POKOPIE 目錄中的 ${total} 款 SNES 遊戲。`,
      unavailableMessage: 'SNES 遊戲暫時不可用，請稍後再試。',
      featuredLabel: '精選 SNES 遊戲',
      coverAlt: 'SNES 遊戲封面',
    },
  },
  'zh-CN': {
    gba: {
      ...chineseGbaEditorial,
      title: '在线玩 GBA 游戏 | 免下载 | POKOPIE',
      description: '在 POKOPIE 浏览 GBA（Game Boy Advance）游戏，按动作、角色扮演、赛车和冒险等类型挑选掌机作品。点开详情查看玩法、按键与设备支持，再在浏览器里启动支持的游戏，无需单独安装模拟器。准备玩长流程角色扮演游戏时，先测试方向键、L、R 键、存档和读取功能，确认当前设备能够正常保留进度。',
      schemaName: '在线玩 GBA 游戏',
      breadcrumbName: 'GBA 游戏',
      heroTitle: '在线玩 GBA 游戏',
      heroDescription: '在浏览器中在线玩 GBA 游戏，重温 Game Boy Advance 上的动作、RPG、赛车、平台和冒险经典。支持的游戏无需单独下载模拟器。',
      ctaLabel: '浏览 GBA 游戏',
      libraryTitle: 'GBA 游戏库',
      libraryDescription: (total: number) => `浏览 POKOPIE 目录中的 ${total} 款 Game Boy Advance 游戏。`,
      unavailableMessage: 'GBA 游戏暂时不可用，请稍后再试。',
      featuredLabel: '精选 GBA 游戏',
      coverAlt: 'GBA 游戏封面',
    },
    n64: {
      title: '在线玩 N64 游戏 | 免下载 | POKOPIE',
      description: '在 POKOPIE 查找 Nintendo 64 经典游戏，从 3D 平台跳跃、赛车和体育作品中选择想玩的版本。与早期主机的方向键不同，部分 N64 作品需要模拟摇杆或独立的镜头控制。进入详情页后，先核对键盘和手柄的按键映射，再启动支持的浏览器版本。若操作不顺，可先在短关卡测试摇杆灵敏度和镜头按键。',
      schemaName: '在线玩 N64 游戏',
      breadcrumbName: 'N64 游戏',
      heroTitle: '在线玩 N64 游戏',
      heroDescription: '在线重温 Nintendo 64 的 3D 平台、赛车、体育、动作和冒险经典，从浏览器直接开始游戏。',
      ctaLabel: '浏览 N64 游戏',
      libraryTitle: 'N64 游戏库',
      libraryDescription: (total: number) => `浏览 POKOPIE 目录中的 ${total} 款 Nintendo 64 游戏。`,
      unavailableMessage: 'N64 游戏暂时不可用，请稍后再试。',
      featuredLabel: '精选 N64 游戏',
      coverAlt: 'N64 游戏封面',
    },
    nes: {
      ...chineseCollectionEditorials.nes,
      title: '红白机（NES）游戏在线玩｜魂斗罗、超级马里奥等经典免下载',
      description: '在 POKOPIE 浏览红白机（NES）游戏，从《魂斗罗》《超级马里奥兄弟》《赤色要塞》和《沙罗曼蛇》等作品中挑选想玩的经典。目录覆盖横版动作、平台跳跃和射击游戏，详情页可查版本、方向键和动作键。准备双人玩时，先核对对应版本和第二位玩家的输入设置，再启动支持的浏览器版本；长流程作品也应先测试存档与读取。',
      schemaName: '红白机（NES）游戏在线玩',
      breadcrumbName: 'NES 游戏',
      heroTitle: '红白机（NES）游戏在线玩',
      heroDescription: '在线重温塑造动作、平台、益智、体育和冒险游戏的 8 位经典作品，支持的游戏可以直接从详情页开始。',
      ctaLabel: '浏览 NES 游戏',
      libraryTitle: 'NES 游戏库',
      libraryDescription: (total: number) => `浏览 POKOPIE 目录中的 ${total} 款 NES 游戏。`,
      unavailableMessage: 'NES 游戏暂时不可用，请稍后再试。',
      featuredLabel: '精选 NES 游戏',
      coverAlt: 'NES 游戏封面',
    },
    segaGenesis: {
      title: '在线玩 Sega Genesis 游戏 | POKOPIE',
      description: '在 POKOPIE 浏览世嘉 Mega Drive（Sega Genesis）游戏，从横版动作、平台跳跃、赛车、格斗和体育作品中挑选。先到详情页确认版本、按键和设备兼容性，再打开支持的浏览器版本，无需单独安装模拟器。格斗或动作游戏可能使用三键或六键布局，开始前应测试主要动作键；长流程作品也可先确认存档和读取功能。',
      schemaName: '在线玩 Sega Genesis 游戏',
      breadcrumbName: 'Sega Genesis 游戏',
      heroTitle: '在线玩 Sega Genesis 游戏',
      heroDescription: '在线重温 Sega Genesis 的动作、平台、赛车、格斗和体育经典，支持的游戏可以直接从浏览器开始。',
      ctaLabel: '浏览 Sega Genesis 游戏',
      libraryTitle: 'Sega Genesis 游戏库',
      libraryDescription: (total: number) => `浏览 POKOPIE 目录中的 ${total} 款 Sega Genesis 游戏。`,
      unavailableMessage: 'Sega Genesis 游戏暂时不可用，请稍后再试。',
      featuredLabel: '精选 Sega Genesis 游戏',
      coverAlt: 'Sega Genesis 游戏封面',
    },
    snes: {
      ...chineseCollectionEditorials.snes,
      title: '在线玩 SNES 游戏 | 免下载 | POKOPIE',
      description: '在 POKOPIE 浏览超级任天堂（SNES）的 16 位经典游戏，从平台跳跃、角色扮演、清版动作和赛车作品中挑选。可以从《超级马里奥兄弟：失落的关卡》等推荐作品进入详情，查看版本与按键说明。开始游戏前先确认当前设备支持，长流程作品则建议先测试存档能否读取；进入播放器后也可先检查主要动作键是否正常。',
      schemaName: '在线玩 SNES 游戏',
      breadcrumbName: 'SNES 游戏',
      heroTitle: '在线玩 SNES 游戏',
      heroDescription: '在线重温 Super Nintendo 的 16 位 RPG、平台、赛车、动作和冒险经典，支持的游戏可以直接从浏览器开始。',
      ctaLabel: '浏览 SNES 游戏',
      libraryTitle: 'SNES 游戏库',
      libraryDescription: (total: number) => `浏览 POKOPIE 目录中的 ${total} 款 SNES 游戏。`,
      unavailableMessage: 'SNES 游戏暂时不可用，请稍后再试。',
      featuredLabel: '精选 SNES 游戏',
      coverAlt: 'SNES 游戏封面',
    },
  },
  ja: {
    gba: {
      title: 'GBA ゲームをオンラインでプレイ | ダウンロード不要 | POKOPIE',
      description: 'POKOPIEで Game Boy Advance（GBA）のアクション、RPG、レース、パズルゲームを探せます。詳細ページでバージョン、ゲーム内言語、方向キー、L・R ボタン、端末の対応状況を確認してから、対応するブラウザープレイヤーを起動しましょう。長編 RPG では、序盤にセーブと読み込みを試して進行状況を保持できるか確認できます。',
      schemaName: 'GBA ゲームをオンラインでプレイ',
      breadcrumbName: 'GBA ゲーム',
      heroTitle: 'GBA ゲームをオンラインでプレイ',
      heroDescription: 'ブラウザーで Game Boy Advance のアクション、RPG、レース、アドベンチャーの名作を楽しめます。対応タイトルは専用エミュレーター不要です。',
      ctaLabel: 'GBA ゲームを見る',
      libraryTitle: 'GBA ゲームライブラリ',
      libraryDescription: (total: number) => `POKOPIE に掲載されている GBA ゲーム ${total} 件を閲覧できます。`,
      unavailableMessage: 'GBA ゲームは一時的に利用できません。後でもう一度お試しください。',
      featuredLabel: 'おすすめ GBA ゲーム',
      coverAlt: 'GBA ゲームのカバー',
    },
    n64: {
      title: 'N64 ゲームをオンラインでプレイ | POKOPIE',
      description: 'POKOPIE で Nintendo 64（N64）の 3D アクション、レース、スポーツ、アドベンチャーを探せます。詳細ページでバージョン、遊び方、アナログスティックやカメラ操作、端末の対応状況を確認してから、対応するブラウザープレイヤーを起動しましょう。最初の短い場面で入力感度を試し、長く遊ぶ場合はセーブと読み込みも確認できます。',
      schemaName: 'N64 ゲームをオンラインでプレイ',
      breadcrumbName: 'N64 ゲーム',
      heroTitle: 'N64 ゲームをオンラインでプレイ',
      heroDescription: 'Nintendo 64 の 3D プラットフォーム、レース、スポーツ、アクションの名作をブラウザーで楽しめます。',
      ctaLabel: 'N64 ゲームを見る',
      libraryTitle: 'N64 ゲームライブラリ',
      libraryDescription: (total: number) => `POKOPIE に掲載されている N64 ゲーム ${total} 件を閲覧できます。`,
      unavailableMessage: 'N64 ゲームは一時的に利用できません。後でもう一度お試しください。',
      featuredLabel: 'おすすめ N64 ゲーム',
      coverAlt: 'N64 ゲームのカバー',
    },
    nes: {
      title: 'NES ゲームをオンラインでプレイ | ダウンロード不要 | POKOPIE',
      description: 'POKOPIE でファミコン（NES）のアクション、パズル、スポーツやシューティングを探しましょう。ゲーム一覧から気になる作品の詳細ページを開き、遊び方、バージョン、キーボードやゲームパッドの操作方法、端末の対応状況を確認できます。対応タイトルは専用エミュレーターを別途インストールせずにブラウザーで起動できます。',
      schemaName: 'NES ゲームをオンラインでプレイ',
      breadcrumbName: 'NES ゲーム',
      heroTitle: 'NES ゲームをオンラインでプレイ',
      heroDescription: 'アクション、プラットフォーム、パズル、スポーツの 8 ビット名作をブラウザーで楽しめます。対応タイトルはゲームページから開始できます。',
      ctaLabel: 'NES ゲームを見る',
      libraryTitle: 'NES ゲームライブラリ',
      libraryDescription: (total: number) => `POKOPIE に掲載されている NES ゲーム ${total} 件を閲覧できます。`,
      unavailableMessage: 'NES ゲームは一時的に利用できません。後でもう一度お試しください。',
      featuredLabel: 'おすすめ NES ゲーム',
      coverAlt: 'NES ゲームのカバー',
    },
    segaGenesis: {
      title: 'Sega Genesis ゲームをオンラインでプレイ | POKOPIE',
      description: 'POKOPIE でメガドライブ（Sega Genesis）の横スクロールアクション、対戦格闘、レースやスポーツを探せます。遊びたい作品の詳細ページで地域版や端末の対応状況を確認しましょう。格闘ゲームなどを始める前に、3 ボタンや 6 ボタンの入力がブラウザー上でどう割り当てられるかも確認できます。',
      articleTitle: 'メガドライブのゲームを選び、ボタン配置を確認する',
      articleParagraphs: ['同じ作品でも地域版によってタイトルや言語が異なることがあります。プレイ前に詳細ページを開き、キーボードやゲームパッドの割り当てを確かめましょう。'],
      schemaName: 'Sega Genesis ゲームをオンラインでプレイ',
      breadcrumbName: 'Sega Genesis ゲーム',
      heroTitle: 'Sega Genesis ゲームをオンラインでプレイ',
      heroDescription: 'Sega Genesis のアクション、プラットフォーム、レース、格闘、スポーツの名作をブラウザーで楽しめます。',
      ctaLabel: 'Sega Genesis ゲームを見る',
      libraryTitle: 'Sega Genesis ゲームライブラリ',
      libraryDescription: (total: number) => `POKOPIE に掲載されている Sega Genesis ゲーム ${total} 件を閲覧できます。`,
      unavailableMessage: 'Sega Genesis ゲームは一時的に利用できません。後でもう一度お試しください。',
      featuredLabel: 'おすすめ Sega Genesis ゲーム',
      coverAlt: 'Sega Genesis ゲームのカバー',
    },
    snes: {
      title: 'SNES ゲームをオンラインでプレイ | ダウンロード不要 | POKOPIE',
      description: 'POKOPIE でスーパーファミコン（SNES）の 16 ビットアクション、RPG、レースやアドベンチャーを探せます。作品ごとの詳細ページで地域版や言語を確認し、方向キーやショルダーボタンの割り当てを確認してからプレイしましょう。長編 RPG を始める場合は、序盤でセーブと読み込みを試しておくと安心です。',
      articleTitle: 'スーパーファミコン作品の地域版と操作を確認する',
      articleParagraphs: ['一覧から気になる作品を選んだら、詳細ページでバージョンと対応環境を確認しましょう。長いゲームを遊ぶときは、操作に慣れた段階でセーブと読み込みを試してください。'],
      schemaName: 'SNES ゲームをオンラインでプレイ',
      breadcrumbName: 'SNES ゲーム',
      heroTitle: 'SNES ゲームをオンラインでプレイ',
      heroDescription: 'Super Nintendo の 16 ビット RPG、プラットフォーム、レース、アクションの名作をブラウザーで楽しめます。',
      ctaLabel: 'SNES ゲームを見る',
      libraryTitle: 'SNES ゲームライブラリ',
      libraryDescription: (total: number) => `POKOPIE に掲載されている SNES ゲーム ${total} 件を閲覧できます。`,
      unavailableMessage: 'SNES ゲームは一時的に利用できません。後でもう一度お試しください。',
      featuredLabel: 'おすすめ SNES ゲーム',
      coverAlt: 'SNES ゲームのカバー',
    },
  },
} as const

export const platformCollections = {
  gba: {
    routePath: '/en/gba-games',
    platform: 'Game Boy Advance',
    title: 'Play GBA Games Online Free | No Download | POKOPIE',
    description:
      'Play GBA games online in your browser. Browse Game Boy Advance action, RPG, racing, platform, and adventure games with no separate emulator download.',
    schemaName: 'Play GBA Games Online',
    breadcrumbName: 'GBA Games',
    page: {
      routePath: '/en/gba-games',
      heroTitle: 'Play GBA Games Online',
      heroDescription:
        'Play GBA games online in your browser and revisit Game Boy Advance favorites across action, RPG, racing, platform, and adventure genres. Supported titles start without a separate emulator download.',
      ctaLabel: 'Browse GBA Games',
      libraryTitle: 'GBA Game Library',
      libraryDescription: (total) =>
        `Browse ${total} Game Boy Advance games currently listed in the POKOPIE catalog.`,
      unavailableMessage: 'GBA games are temporarily unavailable. Please check back soon.',
      featuredLabel: 'Featured GBA games',
      coverAlt: 'GBA game cover',
      articleTitle: 'Game Boy Advance Classics, Ready in Your Browser',
      articleParagraphs: [
        'The Game Boy Advance library is known for fast action, colorful platformers, deep RPGs, and portable versions of console-style adventures. POKOPIE groups available GBA titles into one browser-friendly collection.',
        'Use this page as a starting point for discovery, then open any title to see its dedicated game page with cover art, platform details, controls guidance, and related games.',
        'For smoother play, use an up-to-date browser and close unnecessary tabs before launching larger games.',
      ],
      benefits: [
        { icon: 'bolt', title: 'No emulator setup', body: 'Open a supported GBA game page and start from the browser.' },
        { icon: 'gamepad', title: 'Portable classics', body: 'Browse handheld favorites with quick access to playable pages.' },
        { icon: 'grid', title: 'Focused platform library', body: 'Find Game Boy Advance games from one internal hub.' },
        { icon: 'monitor', title: 'Modern browser access', body: 'Play on current desktop or mobile browsers when supported.' },
      ],
      genresTitle: 'Popular GBA Genres',
      genres: [
        { name: 'Action', description: 'Fast-paced handheld games', icon: 'swords' },
        { name: 'RPG', description: 'Story and character progression', icon: 'wand' },
        { name: 'Platform', description: 'Jumping and side-scrolling challenges', icon: 'platform' },
        { name: 'Racing', description: 'Portable speed and competition', icon: 'flag' },
        { name: 'Adventure', description: 'Exploration-focused games', icon: 'compass' },
        { name: 'Puzzle', description: 'Quick-thinking challenges', icon: 'puzzle' },
      ],
      faqs: [
        {
          question: 'Can I play GBA games online without downloading an emulator?',
          answer:
            'Yes. Supported GBA games on POKOPIE open from their game page in a modern browser without a separate emulator installation.',
        },
        {
          question: 'Do GBA games work on mobile browsers?',
          answer:
            'Some games work on mobile browsers, while others are better with a keyboard or controller. Check the individual game page for the best experience.',
        },
        {
          question: 'Can I use a controller for GBA games?',
          answer:
            'Controller support depends on the browser player. Connect your controller before launching a game when gamepad input is supported.',
        },
      ],
    },
  },
  n64: {
    routePath: '/en/n64-games',
    platform: 'Nintendo 64',
    title: 'Play N64 Games Online Free | POKOPIE',
    description:
      'Play N64 games online in your browser. Browse Nintendo 64 platform, racing, sports, action, and adventure games from dedicated POKOPIE game pages.',
    schemaName: 'Play N64 Games Online',
    breadcrumbName: 'N64 Games',
    page: {
      routePath: '/en/n64-games',
      heroTitle: 'Play N64 Games Online',
      heroDescription:
        'Play N64 games online and revisit Nintendo 64 classics across platform, racing, sports, action, and adventure genres from browser-friendly game pages.',
      ctaLabel: 'Browse N64 Games',
      libraryTitle: 'N64 Game Library',
      libraryDescription: (total) =>
        `Browse ${total} Nintendo 64 games currently listed in the POKOPIE catalog.`,
      unavailableMessage: 'N64 games are temporarily unavailable. Please check back soon.',
      featuredLabel: 'Featured N64 games',
      coverAlt: 'N64 game cover',
      articleTitle: 'Nintendo 64 Games with Dedicated Browser Pages',
      articleParagraphs: [
        'Nintendo 64 games brought 3D platforming, racing, sports, and adventure games into a new era. POKOPIE gives available N64 titles a focused collection page for discovery.',
        'Each listed game links to its own page with cover art, platform details, controls guidance, related games, and the browser player when available.',
        'Use this hub to move from broad N64 browsing into individual games without relying on homepage search alone.',
      ],
      benefits: [
        { icon: 'compass', title: '3D-era discovery', body: 'Browse Nintendo 64 platformers, adventures, racers, and sports titles.' },
        { icon: 'gamepad', title: 'Game page first', body: 'Open each title through a dedicated page with context and controls.' },
        { icon: 'monitor', title: 'Modern browser access', body: 'Launch supported games from current desktop or mobile browsers.' },
        { icon: 'grid', title: 'Clear internal hub', body: 'Connect N64 searches to a crawlable platform collection.' },
      ],
      genresTitle: 'Popular N64 Genres',
      genres: [
        { name: 'Platform', description: '3D jumping and exploration', icon: 'platform' },
        { name: 'Racing', description: 'Fast multiplayer-style competition', icon: 'flag' },
        { name: 'Sports', description: 'Arcade and simulation sports', icon: 'ball' },
        { name: 'Action', description: 'Console action challenges', icon: 'swords' },
        { name: 'Adventure', description: 'Explore 3D worlds', icon: 'compass' },
        { name: 'Puzzle', description: 'Retro logic challenges', icon: 'puzzle' },
      ],
      faqs: [
        {
          question: 'Can I play N64 games online on POKOPIE?',
          answer:
            'Supported Nintendo 64 games listed on POKOPIE open from their game pages in a modern browser. Availability can vary by title and device.',
        },
        {
          question: 'Do N64 games need a separate emulator download?',
          answer:
            'No separate emulator download is required for supported titles. Open the game page and use the browser player when available.',
        },
        {
          question: 'Are N64 games better with a controller?',
          answer:
            'Many N64 games are easier with a connected controller, though keyboard support depends on the browser player.',
        },
      ],
    },
  },
  nes: {
    routePath: '/en/nes-games',
    platform: 'Famicom',
    title: 'Play NES Games Online Free | No Download | POKOPIE',
    description:
      'Play NES games online in your browser. Browse classic Nintendo action, platform, puzzle, sports, and adventure games with no separate emulator download.',
    schemaName: 'Play NES Games Online',
    breadcrumbName: 'NES Games',
    page: {
      routePath: '/en/nes-games',
      heroTitle: 'Play NES Games Online',
      heroDescription:
        'Play NES games online and revisit the 8-bit classics that shaped action, platform, puzzle, sports, and adventure games. Supported titles launch directly from their game page.',
      ctaLabel: 'Browse NES Games',
      libraryTitle: 'NES Game Library',
      libraryDescription: (total) =>
        `Browse ${total} NES games currently listed in the POKOPIE catalog.`,
      unavailableMessage: 'NES games are temporarily unavailable. Please check back soon.',
      featuredLabel: 'Featured NES games',
      coverAlt: 'NES game cover',
      articleTitle: '8-Bit NES Games Built for Quick Browser Play',
      articleParagraphs: [
        'NES games are compact, readable, and easy to start, which makes them a strong fit for browser play. POKOPIE organizes available NES titles into one collection page for discovery.',
        'Each game links to a dedicated page with the playable browser view, platform details, controls guidance, and related titles.',
        'Use the library grid to jump from famous classics to lesser-known games across action, platforming, puzzles, and sports.',
      ],
      benefits: [
        { icon: 'bolt', title: 'Quick starts', body: 'Open a supported NES title and start from the browser.' },
        { icon: 'platform', title: 'Classic platforming', body: 'Find side-scrollers and action games from the 8-bit era.' },
        { icon: 'puzzle', title: 'Simple replay value', body: 'Discover short-session puzzle and arcade-style titles.' },
        { icon: 'monitor', title: 'No desktop setup', body: 'Avoid manual emulator configuration for supported games.' },
      ],
      genresTitle: 'Popular NES Genres',
      genres: [
        { name: 'Platform', description: 'Jump, run, and clear stages', icon: 'platform' },
        { name: 'Action', description: 'Classic 8-bit challenges', icon: 'swords' },
        { name: 'Puzzle', description: 'Simple rules and replay value', icon: 'puzzle' },
        { name: 'Adventure', description: 'Explore classic quests', icon: 'compass' },
        { name: 'Sports', description: 'Fast retro competition', icon: 'ball' },
        { name: 'Racing', description: 'Old-school speed', icon: 'flag' },
      ],
      faqs: [
        {
          question: 'Can I play NES games online for free?',
          answer:
            'Supported NES games listed on POKOPIE can be opened from their game pages in a browser. Availability can vary by title.',
        },
        {
          question: 'Do I need to download anything for NES games?',
          answer:
            'No separate emulator download is required for supported titles. Open the game page and use the browser player.',
        },
        {
          question: 'What controls do NES games use?',
          answer:
            'Controls depend on the browser player. Most games support keyboard input, and some may support a connected controller.',
        },
      ],
    },
  },
  segaGenesis: {
    routePath: '/en/sega-genesis-games',
    platform: 'Genesis',
    title: 'Play Sega Genesis Games Online Free | POKOPIE',
    description:
      'Play Sega Genesis games online in your browser. Browse classic action, platform, racing, fighting, and sports games with no separate emulator download.',
    schemaName: 'Play Sega Genesis Games Online',
    breadcrumbName: 'Sega Genesis Games',
    page: {
      routePath: '/en/sega-genesis-games',
      heroTitle: 'Play Sega Genesis Games Online',
      heroDescription:
        'Play Sega Genesis games online and revisit fast action, platform, racing, fighting, and sports classics directly from your browser.',
      ctaLabel: 'Browse Sega Genesis Games',
      libraryTitle: 'Sega Genesis Game Library',
      libraryDescription: (total) =>
        `Browse ${total} Sega Genesis games currently listed in the POKOPIE catalog.`,
      unavailableMessage: 'Sega Genesis games are temporarily unavailable. Please check back soon.',
      featuredLabel: 'Featured Sega Genesis games',
      coverAlt: 'Sega Genesis game cover',
      articleTitle: '16-Bit Sega Genesis Games in One Browser Collection',
      articleParagraphs: [
        'Sega Genesis games are remembered for speed, arcade energy, sports competition, and strong action series. This collection gives those titles a dedicated internal hub on POKOPIE.',
        'Open a title to reach its game page, where the browser player, platform details, controls, and related games are grouped together.',
        'Use this page to move from broad platform discovery to specific games without relying on homepage filters alone.',
      ],
      benefits: [
        { icon: 'bolt', title: 'Fast browser access', body: 'Launch supported Genesis titles from dedicated game pages.' },
        { icon: 'swords', title: 'Action-heavy library', body: 'Find platformers, fighters, and arcade-style games.' },
        { icon: 'flag', title: 'Racing and sports', body: 'Explore competitive 16-bit classics.' },
        { icon: 'grid', title: 'Dedicated platform hub', body: 'Give Sega Genesis games a crawlable internal landing page.' },
      ],
      genresTitle: 'Popular Sega Genesis Genres',
      genres: [
        { name: 'Action', description: 'Fast 16-bit games', icon: 'swords' },
        { name: 'Platform', description: 'Run, jump, and collect', icon: 'platform' },
        { name: 'Racing', description: 'Speed-focused games', icon: 'flag' },
        { name: 'Fighting', description: 'Arcade-style battles', icon: 'boxing' },
        { name: 'Sports', description: 'Competitive retro sports', icon: 'ball' },
        { name: 'Adventure', description: 'Explore classic worlds', icon: 'compass' },
      ],
      faqs: [
        {
          question: 'Can I play Sega Genesis games online without setup?',
          answer:
            'Supported Sega Genesis games on POKOPIE open from their game pages in a modern browser without manual emulator setup.',
        },
        {
          question: 'Which Sega Genesis games are listed here?',
          answer:
            'This collection shows Sega Genesis titles currently available in the POKOPIE catalog. The list can change as the catalog updates.',
        },
        {
          question: 'Do Sega Genesis games support controllers?',
          answer:
            'Controller support depends on the browser player and device. Connect a gamepad before launching when supported.',
        },
      ],
    },
  },
  snes: {
    routePath: '/en/snes-games',
    platform: 'Super Famicom',
    title: 'Play SNES Games Online Free | No Download | POKOPIE',
    description:
      'Play SNES games online in your browser. Browse Super Nintendo RPG, platform, racing, action, and adventure classics with no separate emulator download.',
    schemaName: 'Play SNES Games Online',
    breadcrumbName: 'SNES Games',
    page: {
      routePath: '/en/snes-games',
      heroTitle: 'Play SNES Games Online',
      heroDescription:
        'Play SNES games online and revisit 16-bit Super Nintendo RPGs, platformers, racers, action games, and adventures directly from your browser.',
      ctaLabel: 'Browse SNES Games',
      libraryTitle: 'SNES Game Library',
      libraryDescription: (total) =>
        `Browse ${total} SNES games currently listed in the POKOPIE catalog.`,
      unavailableMessage: 'SNES games are temporarily unavailable. Please check back soon.',
      featuredLabel: 'Featured SNES games',
      coverAlt: 'SNES game cover',
      articleTitle: 'Super Nintendo Classics with Dedicated Game Pages',
      articleParagraphs: [
        'The SNES library is known for polished platformers, deep RPGs, memorable adventures, and strong arcade-style action. POKOPIE turns available SNES games into a crawlable platform hub.',
        'Instead of embedding games on the homepage, each title opens on its own page with context, controls, related titles, and share options.',
        'This structure helps players keep browsing while giving search engines clearer platform and game relationships.',
      ],
      benefits: [
        { icon: 'wand', title: 'RPG and adventure classics', body: 'Browse story-driven 16-bit games from one hub.' },
        { icon: 'platform', title: 'Platform game discovery', body: 'Find side-scrollers and action platformers quickly.' },
        { icon: 'monitor', title: 'Browser-first access', body: 'Use supported game pages without installing a separate emulator.' },
        { icon: 'grid', title: 'Better internal linking', body: 'Connect the homepage, platform page, and game detail pages.' },
      ],
      genresTitle: 'Popular SNES Genres',
      genres: [
        { name: 'RPG', description: 'Classic 16-bit role-playing games', icon: 'wand' },
        { name: 'Platform', description: 'Polished side-scrolling games', icon: 'platform' },
        { name: 'Action', description: 'Fast console action', icon: 'swords' },
        { name: 'Adventure', description: 'Explore memorable worlds', icon: 'compass' },
        { name: 'Racing', description: '16-bit competition', icon: 'flag' },
        { name: 'Puzzle', description: 'Smart retro challenges', icon: 'puzzle' },
      ],
      faqs: [
        {
          question: 'Can I play SNES games online without downloading anything?',
          answer:
            'Yes. Supported SNES games open from their POKOPIE game pages in a modern browser without a separate emulator download.',
        },
        {
          question: 'Are SNES games better on desktop or mobile?',
          answer:
            'Many games work best with a keyboard or controller on desktop, though some may also work on mobile browsers.',
        },
        {
          question: 'How do I find similar SNES games?',
          answer:
            'Open a game detail page and use the related games, platform, and genre information to continue browsing.',
        },
      ],
    },
  },
} satisfies Record<PlatformCollectionKey, PlatformCollectionConfig>

export function getLocalizedPlatformCollection(
  key: PlatformCollectionKey,
  locale: Locale,
): PlatformCollectionConfig {
  const collection = platformCollections[key]

  if (locale === 'en') {
    return collection
  }

  const copy = locale === 'fr' || locale === 'de' || locale === 'it' ? getEuropeanCollectionCopy(locale, collection.platform) : localizedPlatformCopy[locale][key]
  const editorial = locale === 'ko' ? koreanPlatformEditorial.get(key) : undefined
  const description = (locale === 'es' ? spanishPlatformDescriptions.get(collection.platform) : editorial?.description) ?? copy.description
  const routePath = `/${locale}/${localizedPlatformSlugs[key]}`

  return {
    ...collection,
    breadcrumbName: copy.breadcrumbName,
    description,
    routePath,
    schemaName: copy.schemaName,
    title: copy.title,
    page: {
      ...collection.page,
      ...copy,
      ...editorial,
      routePath,
    },
  }
}

export function PlatformGamesPage({
  collection,
  games,
  locale = 'en',
  page = 1,
  pages = 1,
  total,
}: {
  collection: PlatformCollectionConfig
  games: Array<PublicGame>
  locale?: Locale
  page?: number
  pages?: number
  total: number
}) {
  const relatedGuide = locale === 'en' ? getRelatedGuide(collection.platform) : undefined
  const secondaryCta = locale === 'zh-CN' && collection.platform === 'Famicom' && page === 1
    ? { href: '/zh-CN/games/contra-nes-1988', label: '玩魂斗罗（NES 版）' }
    : collection.page.secondaryCta

  return (
    <GameCollectionPage
      config={{ ...collection.page, relatedGuide, secondaryCta }}
      games={games}
      locale={locale}
      page={page}
      pages={pages}
      total={total}
    />
  )
}

export function getRelatedGuide(platform: string) {
  if (platform === 'Famicom' || platform === 'Super Famicom') {
    return {
      href: '/en/guides/nes-vs-snes-games',
      label: 'Read: NES vs SNES Games',
      description: 'Compare controller layouts, game design, and which library fits the kind of session you want.',
    }
  }

  if (platform === 'Game Boy Advance') {
    return {
      href: '/en/guides/retro-platform-comparison',
      label: 'Read: Retro Platform Comparison',
      description: 'See how GBA sessions and controls compare with home-console classics.',
    }
  }

  if (platform === 'Nintendo 64') {
    return {
      href: '/en/guides/retro-game-controller-guide',
      label: 'Read: Retro Game Controller Guide',
      description: 'Learn why a gamepad and analog controls matter for many Nintendo 64 titles.',
    }
  }

  if (platform === 'Genesis') {
    return {
      href: '/en/guides/browser-retro-gaming-guide',
      label: 'Read: Browser Retro Gaming Guide',
      description: 'Get practical browser, keyboard, and gamepad setup advice before starting a classic session.',
    }
  }

  return undefined
}
