import { createFileRoute } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import type { Locale } from '#/lib/ggemu'
import { normalizeLocale } from '#/lib/i18n'
import { getLocalizedSeoLinks, getSeoOrigin } from '#/lib/seo'
import { buildSeoMeta } from '#/lib/seo-meta'
import { siteConfig } from '#/lib/site-config'

const supportedPlatforms = [
  'Arcade',
  'Atari Jaguar',
  'DOS',
  'FLASH',
  'Famicom',
  'Game Boy',
  'Game Boy Advance',
  'Game Boy Color',
  'Game Gear',
  'Genesis',
  'HTML5',
  'Java',
  'Master System',
  'Neo Geo Pocket Color',
  'Nintendo 64',
  'Nintendo DS',
  'Nintendo Switch',
  'PC Engine',
  'PlayStation 1',
  'PlayStation Portable',
  'Sega 32X',
  'Sega CD',
  'Sega Genesis',
  'Sega Saturn',
  'Super Famicom',
  'Virtual Boy',
  'WonderSwan',
  'WonderSwan Color',
]

type AboutCopy = {
  eyebrow: string
  title: string
  description: string
  keywords: string
  intro: string
  platformTitle: string
  platformBody: (platforms: string) => string
  sections: Array<{ title: string; body: string }>
}

export function getAboutCopies(siteName: string): Record<Locale, AboutCopy> {
  return {
  fr: { eyebrow: 'À propos', title: `À propos de ${siteName} | Jeux rétro dans le navigateur`, description: 'Découvrez le catalogue et les guides de POKOPIE. Consultez les commandes et les appareils compatibles avant de lancer un jeu avec le lecteur GGEMU.', keywords: 'jeux rétro, navigateur', intro: 'Découvrez les jeux classiques et les titres jouables dans votre navigateur.', platformTitle: 'Plateformes', platformBody: platforms => `Parcourez ces plateformes : ${platforms}. La compatibilité varie selon le jeu.`, sections: [{ title: 'Comment jouer', body: 'Ouvrez une fiche, consultez les commandes et lancez un titre compatible. La langue du jeu dépend de sa version.' }] },
  de: { eyebrow: 'Über uns', title: `Über ${siteName} | Retrospiele im Browser`, description: 'POKOPIE sammelt Retrospiele und Anleitungen für den Browser. Prüfe auf der Spielseite Version, Steuerung und Gerätekompatibilität. GGEMU stellt den Player bereit.', keywords: 'Retrospiele, Browser', intro: 'Entdecke klassische Spiele und Titel für deinen Browser.', platformTitle: 'Plattformen', platformBody: platforms => `Durchsuche diese Plattformen: ${platforms}. Die Kompatibilität variiert je nach Spiel.`, sections: [{ title: 'So spielst du', body: 'Öffne eine Spielseite, lies die Steuerung und starte einen unterstützten Titel. Die Spielsprache hängt von der Version ab.' }] },
  it: { eyebrow: 'Chi siamo', title: `Informazioni su ${siteName}`, description: 'Scopri il catalogo e le guide di POKOPIE. Prima di avviare un gioco con il lettore GGEMU, controlla la versione, i comandi e la compatibilità del dispositivo.', keywords: 'giochi retrò, giochi nel browser', intro: 'Scopri giochi classici e titoli disponibili direttamente nel browser.', platformTitle: 'Piattaforme', platformBody: platforms => `Esplora queste piattaforme: ${platforms}. La compatibilità varia in base al gioco.`, sections: [{ title: 'Come giocare', body: 'Apri la scheda di un gioco, controlla i comandi e avvia un titolo compatibile. La lingua del gioco dipende dalla versione disponibile.' }] },
  es: {
  "eyebrow": "Acerca de POKOPIE",
  "title": "Acerca de POKOPIE | Juegos retro en el navegador",
  "description": "Descubre POKOPIE: juegos clásicos de Arcade, NES, SNES, GBA, N64, PS1 y otras plataformas en el navegador. Revisa controles y compatibilidad antes de jugar.",
  "keywords": "juegos retro online, juegos clásicos, juegos en navegador",
  "intro": "POKOPIE facilita la búsqueda y el descubrimiento de juegos clásicos para jugar en el navegador cuando están disponibles.",
  "platformTitle": "Plataformas compatibles",
  "sections": [
    {
      "title": "Qué ofrece el sitio",
      "body": "Explora el catálogo, busca por título, plataforma, género o serie y abre la ficha para iniciar los juegos disponibles."
    },
    {
      "title": "Búsqueda de juegos",
      "body": "Encuentra clásicos de GBA, NES, SNES, PS1, N64, Sega Genesis y Arcade sin descargar una aplicación."
    },
    {
      "title": "Jugar en el navegador",
      "body": "La disponibilidad, el rendimiento y los controles dependen del juego, navegador, dispositivo y conexión."
    },
    {
      "title": "Contenido y disponibilidad",
      "body": "La información, las imágenes y la disponibilidad pueden cambiar. Contacta con el responsable del sitio para informar de errores o solicitar una revisión."
    }
  ],
platformBody: (platforms: string) => `El catálogo incluye plataformas como ${platforms}. La cobertura depende de los datos disponibles y de la compatibilidad del navegador.`
},
  pt: {
  "eyebrow": "Sobre o POKOPIE",
  "title": "Sobre o POKOPIE | Jogos retrô no navegador",
  "description": "Conheça o POKOPIE: jogos clássicos de Arcade, NES, SNES, GBA, N64, PS1 e outras plataformas no navegador. Confira controles e compatibilidade antes de jogar.",
  "keywords": "jogos retrô online, jogos clássicos, jogos no navegador",
  "intro": "O POKOPIE facilita a busca e a descoberta de jogos clássicos para jogar no navegador quando disponíveis.",
  "platformTitle": "Plataformas compatíveis",
  "sections": [
    {
      "title": "O que o site oferece",
      "body": "Explore o catálogo, procure por título, plataforma, gênero ou série e abra a página para iniciar os jogos disponíveis."
    },
    {
      "title": "Busca de jogos",
      "body": "Encontre clássicos de GBA, NES, SNES, PS1, N64, Sega Genesis e Arcade sem baixar um aplicativo."
    },
    {
      "title": "Jogar no navegador",
      "body": "A disponibilidade, o desempenho e os controles dependem do jogo, navegador, dispositivo e conexão."
    },
    {
      "title": "Conteúdo e disponibilidade",
      "body": "As informações, imagens e a disponibilidade podem mudar. Entre em contato com o responsável pelo site para informar erros ou solicitar uma revisão."
    }
  ],
platformBody: (platforms: string) => `O catálogo inclui plataformas como ${platforms}. A cobertura depende dos dados disponíveis e da compatibilidade do navegador.`
},
  'zh-TW': {
      eyebrow: '關於',
      title: `關於 ${siteName}｜瀏覽器復古遊戲網站與平台說明`,
      description: `瞭解 ${siteName}，一個支援 Arcade、Famicom、Game Boy、GBA、Nintendo DS、Nintendo 64、PlayStation 1、Sega Genesis 等平台的瀏覽器復古遊戲網站。頁面說明如何搜尋遊戲、查看按鍵與裝置相容性，並從詳情頁啟動支援的瀏覽器版本。`,
      keywords:
        '經典遊戲在線玩, 復古遊戲在線玩, 街機遊戲在線玩, GBA 在線遊戲, NES 在線遊戲, SNES 在線遊戲, PS1 在線遊戲, N64 在線遊戲, 瀏覽器遊戲, 免下載遊戲',
      intro: `${siteName} 面向想要快速瀏覽、搜索並在瀏覽器裡遊玩經典遊戲的玩家。網站重點是快速發現遊戲、清晰展示遊戲信息，並在可用時直接進入可遊玩版本。`,
      platformTitle: '支持的遊戲平臺',
      platformBody: (platforms) =>
        `遊戲庫面向正在搜索經典和復古遊戲的玩家，覆蓋 ${platforms} 等平臺。具體覆蓋範圍取決於可用遊戲數據和瀏覽器兼容性。`,
      sections: [
        {
          title: '網站提供什麼',
          body:
            '本網站提供一種基於瀏覽器的方式來發現並在線遊玩經典遊戲。訪客可以瀏覽遊戲庫，按標題、平臺、類型或系列搜索，打開遊戲詳情頁，並直接從瀏覽器啟動可玩的遊戲。',
        },
        {
          title: '遊戲搜索與發現',
          body:
            '目錄圍繞常見搜索需求組織，例如 GBA 在線遊戲、瀏覽器 NES 遊戲、SNES 經典作品、PS1 在線遊戲、N64 遊戲、Sega Genesis 遊戲、街機遊戲和免下載復古遊戲。',
        },
        {
          title: '瀏覽器遊玩',
          body:
            '支持的遊戲設計為從遊戲頁面直接啟動，不需要單獨安裝桌面應用。可用性、性能和控制體驗可能因遊戲、瀏覽器、設備和網絡情況而不同。',
        },
        {
          title: '內容與可用性',
          body:
            '遊戲信息、媒體和可玩狀態可能隨時間變化。如果內容不可用、不準確或需要審核，用戶可以通過公開聯繫方式聯繫網站運營者。',
        },
      ],
    },
  ko: {
      eyebrow: '소개', title: `${siteName} 소개 | 브라우저 레트로 게임 사이트`, description: `${siteName}은 Arcade, NES, SNES, GBA, N64, PS1 등 여러 플랫폼의 클래식 게임을 브라우저에서 찾을 수 있도록 구성된 사이트입니다. 게임 상세 페이지에서 버전, 플레이 방법, 키보드와 게임패드 조작, 기기 호환성을 확인하고 지원되는 플레이어를 시작할 수 있습니다.`, keywords: '레트로 게임, 온라인 클래식 게임, 브라우저 게임',
      intro: `${siteName}은 클래식 게임을 쉽게 탐색하고 검색해 브라우저에서 즐기려는 방문자를 위한 웹사이트입니다. 지원 플랫폼의 게임을 빠르게 찾고, 명확한 게임 정보를 확인하며, 이용 가능한 게임을 시작할 수 있도록 돕습니다.`,
      platformTitle: '지원 게임 플랫폼', platformBody: (platforms) => `${platforms} 등의 플랫폼을 탐색할 수 있습니다. 실제 제공 범위는 이용 가능한 게임 자료와 브라우저 호환성에 따라 다릅니다.`,
      sections: [
        { title: '제공 기능', body: '게임 목록을 탐색하고 이름, 플랫폼, 장르 또는 시리즈로 검색할 수 있습니다. 게임 상세 페이지를 열고 이용 가능한 게임을 브라우저에서 시작하세요.' },
        { title: '게임 검색과 탐색', body: 'GBA, NES, SNES, PS1, N64, Sega Genesis 및 아케이드 게임 등 클래식 게임을 찾는 다양한 검색 요구에 맞춰 목록을 구성합니다.' },
        { title: '브라우저 플레이', body: '지원되는 게임은 별도 PC 애플리케이션 없이 게임 페이지에서 실행하도록 설계되었습니다. 이용 가능 여부, 성능 및 조작은 게임, 브라우저, 기기와 네트워크에 따라 달라질 수 있습니다.' },
        { title: '콘텐츠와 이용 가능 여부', body: '게임 정보, 미디어와 플레이 가능 여부는 변경될 수 있습니다. 콘텐츠가 이용 불가하거나 부정확하거나 검토가 필요한 경우 제공된 연락처로 운영자에게 문의하세요.' },
      ],
    },
    'zh-CN': {
      eyebrow: '关于',
      title: `关于 ${siteName}｜浏览器复古游戏网站与平台说明`,
      description: `了解 ${siteName}，一个支持 Arcade、Famicom、Game Boy、GBA、Nintendo DS、Nintendo 64、PlayStation 1、Sega Genesis 等平台的浏览器复古游戏网站。页面说明如何搜索游戏、查看按键与设备兼容性，并从详情页启动支持的浏览器版本。`,
      keywords:
        '经典游戏在线玩, 复古游戏在线玩, 街机游戏在线玩, GBA 在线游戏, NES 在线游戏, SNES 在线游戏, PS1 在线游戏, N64 在线游戏, 浏览器游戏, 免下载游戏',
      intro: `${siteName} 面向想要快速浏览、搜索并在浏览器里游玩经典游戏的玩家。网站重点是快速发现游戏、清晰展示游戏信息，并在可用时直接进入可游玩版本。`,
      platformTitle: '支持的游戏平台',
      platformBody: (platforms) =>
        `游戏库面向正在搜索经典和复古游戏的玩家，覆盖 ${platforms} 等平台。具体覆盖范围取决于可用游戏数据和浏览器兼容性。`,
      sections: [
        {
          title: '网站提供什么',
          body:
            '本网站提供一种基于浏览器的方式来发现并在线游玩经典游戏。访客可以浏览游戏库，按标题、平台、类型或系列搜索，打开游戏详情页，并直接从浏览器启动可玩的游戏。',
        },
        {
          title: '游戏搜索与发现',
          body:
            '目录围绕常见搜索需求组织，例如 GBA 在线游戏、浏览器 NES 游戏、SNES 经典作品、PS1 在线游戏、N64 游戏、Sega Genesis 游戏、街机游戏和免下载复古游戏。',
        },
        {
          title: '浏览器游玩',
          body:
            '支持的游戏设计为从游戏页面直接启动，不需要单独安装桌面应用。可用性、性能和控制体验可能因游戏、浏览器、设备和网络情况而不同。',
        },
        {
          title: '内容与可用性',
          body:
            '游戏信息、媒体和可玩状态可能随时间变化。如果内容不可用、不准确或需要审核，用户可以通过公开联系方式联系网站运营者。',
        },
      ],
    },
    en: {
      eyebrow: 'About',
      title: `About ${siteName} | Browser Retro Games and Supported Platforms`,
      description: `Learn about ${siteName}, a browser-based classic games website for Arcade, Famicom, Game Boy, Game Boy Advance, Nintendo DS, Nintendo 64, PlayStation 1, Sega Genesis and other supported platforms online.`,
      keywords:
        'classic games online, retro games online, arcade games online, Famicom games online, Game Boy games online, Game Boy Advance games online, Nintendo DS games online, Nintendo 64 games online, PlayStation 1 games online, Sega Genesis games, browser games, no download games',
      intro: `${siteName} is built for visitors who want a simple way to browse, search, and play classic games in the browser. The focus is fast discovery across supported platforms, clear game information, and direct access to playable titles when available.`,
      platformTitle: 'Supported game platforms',
      platformBody: (platforms) =>
        `The catalog is designed for players searching for classic and retro games from platforms such as ${platforms}. Platform coverage depends on available game data and browser compatibility.`,
      sections: [
        {
          title: 'What this site offers',
          body:
            'This website provides a browser-based way to discover and play classic games online. Visitors can browse a game library, search by title, platform, genre, or series, open game detail pages, and start playable games directly from the browser.',
        },
        {
          title: 'Game search and discovery',
          body:
            'The catalog is organized for common search intent such as play GBA games online, NES games in browser, SNES classics, PS1 games online, N64 games, Sega Genesis titles, arcade games, and no-download retro games.',
        },
        {
          title: 'Browser play',
          body:
            'Supported games are designed to launch from the game page without requiring a separate desktop application. Availability, performance, and controls may vary by game, browser, device, and network conditions.',
        },
        {
          title: 'Content and availability',
          body:
            'Game information, media, and playable availability may change over time. If content is unavailable, inaccurate, or should be reviewed, users can contact the site operator through the published contact channel.',
        },
      ],
    },
    ja: {
      eyebrow: '概要',
      title: `${siteName} について｜ブラウザー対応レトロゲームと遊び方`,
      description: `${siteName} は Arcade、Famicom、Game Boy、GBA、Nintendo DS、Nintendo 64、PlayStation 1、Sega Genesis などに対応するブラウザーベースのレトロゲームサイトです。ゲーム検索、操作方法、端末の互換性、セーブ方法も確認できます。`,
      keywords:
        'クラシックゲーム オンライン, レトロゲーム オンライン, アーケードゲーム, GBA ゲーム, NES ゲーム, SNES ゲーム, PS1 ゲーム, N64 ゲーム, ブラウザーゲーム, ダウンロード不要',
      intro: `${siteName} は、クラシックゲームをブラウザーで簡単に探して遊びたい訪問者向けに作られています。対応プラットフォームをすばやく見つけられること、分かりやすいゲーム情報、利用可能なタイトルへの直接アクセスを重視しています。`,
      platformTitle: '対応ゲームプラットフォーム',
      platformBody: (platforms) =>
        `このカタログは、${platforms} などのクラシックゲームやレトロゲームを探すプレイヤー向けに構成されています。対応範囲は利用可能なゲームデータとブラウザー互換性によって異なります。`,
      sections: [
        {
          title: 'このサイトでできること',
          body:
            '本サイトでは、ブラウザー上でクラシックゲームを見つけてオンラインで遊べます。ゲームライブラリの閲覧、タイトル、プラットフォーム、ジャンル、シリーズによる検索、詳細ページからの直接プレイが可能です。',
        },
        {
          title: 'ゲーム検索と発見',
          body:
            'カタログは、GBA オンラインゲーム、ブラウザーで遊べる NES、SNES 名作、PS1 オンラインゲーム、N64、Sega Genesis、アーケードゲーム、ダウンロード不要のレトロゲームなどの検索意図に合わせて整理されています。',
        },
        {
          title: 'ブラウザーでプレイ',
          body:
            '対応ゲームは、別のデスクトップアプリを必要とせず、ゲームページから起動できるよう設計されています。利用可否、性能、操作性はゲーム、ブラウザー、端末、ネットワーク状況によって異なる場合があります。',
        },
        {
          title: 'コンテンツと提供状況',
          body:
            'ゲーム情報、メディア、プレイ可能状況は時間とともに変わる場合があります。コンテンツが利用できない、不正確、または確認が必要な場合は、公開されている連絡先から運営者へお問い合わせください。',
        },
      ],
    },
  }
}

function getProviderCopy(locale: Locale) {
  const copies: Record<Locale, { title: string; body: string }> = {
    en: {
      title: 'How POKOPIE and GGEMU work together',
      body: 'POKOPIE creates the discovery experience, editorial guides, compatibility notes, controls help, and curated links on this site. When a supported game starts, its browser player and game availability are provided by GGEMU. Player availability, controls, saves, and device support can change independently of POKOPIE content.',
    },
    'zh-CN': {
      title: 'POKOPIE 与 GGEMU 如何协作',
      body: 'POKOPIE 负责本站的游戏发现体验、编辑指南、兼容性说明、操作帮助和精选链接。支持的游戏启动后，浏览器播放器及游戏可用状态由 GGEMU 提供。播放器可用性、操作、存档和设备支持可能独立于 POKOPIE 内容发生变化。',
    },
    'zh-TW': {
      title: 'POKOPIE 與 GGEMU 如何協作',
      body: 'POKOPIE 負責本站的遊戲探索體驗、編輯指南、相容性說明、操作協助和精選連結。支援的遊戲啟動後，瀏覽器播放器及遊戲可用狀態由 GGEMU 提供。播放器可用性、操作、存檔和裝置支援可能獨立於 POKOPIE 內容發生變化。',
    },
    ja: {
      title: 'POKOPIE と GGEMU の役割',
      body: 'POKOPIE はゲームの発見、編集ガイド、互換性情報、操作案内、厳選リンクを提供します。対応ゲームのブラウザープレイヤーと提供状況は GGEMU が提供します。プレイヤーの提供状況、操作、セーブ、端末対応は POKOPIE のコンテンツとは別に変更される場合があります。',
    },
    ko: {
      title: 'POKOPIE와 GGEMU의 역할',
      body: 'POKOPIE는 게임 탐색, 편집 가이드, 호환성 정보, 조작 도움말과 선별 링크를 제공합니다. 지원 게임의 브라우저 플레이어와 이용 가능 여부는 GGEMU에서 제공합니다. 플레이어 이용 가능 여부, 조작, 저장 및 기기 지원은 POKOPIE 콘텐츠와 별도로 변경될 수 있습니다.',
    },
    es: {
      title: 'Cómo colaboran POKOPIE y GGEMU',
      body: 'POKOPIE crea la experiencia de descubrimiento, las guías editoriales, las notas de compatibilidad, la ayuda de controles y los enlaces seleccionados. GGEMU proporciona el reproductor del navegador y la disponibilidad de los juegos compatibles. Los controles, guardados y dispositivos admitidos pueden cambiar de forma independiente.',
    },
    pt: {
      title: 'Como POKOPIE e GGEMU trabalham juntos',
      body: 'O POKOPIE cria a experiência de descoberta, os guias editoriais, as notas de compatibilidade, a ajuda de controles e os links selecionados. O GGEMU fornece o jogador no navegador e a disponibilidade dos jogos compatíveis. Controles, salvamentos e suporte a dispositivos podem mudar de forma independente.',
    },
    fr: {
      title: 'Comment POKOPIE et GGEMU travaillent ensemble',
      body: 'POKOPIE crée l’expérience de découverte, les guides éditoriaux, les notes de compatibilité, l’aide sur les commandes et les liens sélectionnés. GGEMU fournit le lecteur dans le navigateur et la disponibilité des jeux compatibles. Les commandes, sauvegardes et appareils pris en charge peuvent évoluer indépendamment.',
    },
    de: {
      title: 'Wie POKOPIE und GGEMU zusammenarbeiten',
      body: 'POKOPIE erstellt die Spielsuche, redaktionelle Anleitungen, Kompatibilitätshinweise, Steuerungshilfen und kuratierte Links. GGEMU stellt den Browser-Spieler und die Verfügbarkeit unterstützter Spiele bereit. Steuerung, Spielstände und Geräteunterstützung können sich unabhängig ändern.',
    },
    it: {
      title: 'Come collaborano POKOPIE e GGEMU',
      body: 'POKOPIE crea l’esperienza di scoperta, le guide editoriali, le note di compatibilità, l’aiuto sui comandi e i link selezionati. GGEMU fornisce il player nel browser e la disponibilità dei giochi supportati. Comandi, salvataggi e dispositivi supportati possono cambiare indipendentemente.',
    },
  }

  return copies[locale]
}

const platformSearchTerms = supportedPlatforms.join(', ')

export const Route = createFileRoute('/$locale/about')({
  loader: () => getSeoOrigin(),
  head: ({ loaderData, params }) => {
    const locale = normalizeLocale(params.locale)
    const copy = getAboutCopies(siteConfig.SITE_NAME)[locale]

    return {
      links: loaderData
        ? getLocalizedSeoLinks({
            locale,
            origin: loaderData,
            path: '/about',
          })
        : undefined,
      meta: buildSeoMeta({
        title: copy.title,
        description: copy.description,
        keywords: copy.keywords,
        locale,
      }),
    }
  },
  component: AboutPage,
})

function AboutPage() {
  const { locale } = Route.useParams()
  const lang = normalizeLocale(locale)
  const copy = getAboutCopies(siteConfig.SITE_NAME)[lang]
  const providerCopy = getProviderCopy(lang)

  return (
    <SiteLayout locale={lang}>
      <section className="min-h-[calc(100vh-8rem)] bg-neutral text-neutral-content">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            {copy.eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-5 text-base leading-7 text-white/70">
            {copy.intro}
          </p>

          <section className="mt-8 rounded-xl border border-cyan-300/25 bg-cyan-300/[0.07] p-6">
            <h2 className="text-xl font-bold text-white">{providerCopy.title}</h2>
            <p className="mt-3 leading-7 text-white/70">{providerCopy.body}</p>
            <a
              className="link link-primary mt-4 inline-block"
              href="https://ggemu.com"
              rel="noopener noreferrer nofollow"
              target="_blank"
            >
              GGEMU
            </a>
          </section>

          <section className="mt-10 rounded-xl border border-primary/25 bg-primary/10 p-6">
            <h2 className="text-2xl font-bold text-white">{copy.platformTitle}</h2>
            <p className="mt-3 leading-7 text-white/70">
              {copy.platformBody(platformSearchTerms)}
            </p>
          </section>

          <div className="mt-10 grid gap-5">
            {copy.sections.map((section) => (
              <article
                className="rounded-xl border border-white/10 bg-white/[0.04] p-5"
                key={section.title}
              >
                <h2 className="text-lg font-bold text-white">{section.title}</h2>
                <p className="mt-3 leading-7 text-white/70">
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
