import { siteConfig } from '#/lib/site-config'
import type { HomeFaqs, I18nMessages } from './types'

export const enMessages = {
  layout: {
    games: 'Home',
    live: 'Live',
    explore: 'Explore',
    playMyRom: 'Play My ROM',
    blog: 'Blog',
    guides: 'Guides',
    about: 'About Us',
    legal: 'Legal',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    copyrightRemoval: 'Copyright & Removal',
    theme: 'Theme',
    language: 'Language',
    skipToContent: 'Skip to content',
    tagline: 'Play Retro Games on POKOPIE',
    get copyright() {
      return `Copyright ${new Date().getUTCFullYear()} ${siteConfig.SITE_NAME}`
    },
    get disclaimer() {
      return `Game names, artwork, trademarks, and related materials belong to their respective owners. Rights holders can request review or removal through our copyright process or by emailing ${siteConfig.SITE_EMAIL}.`
    },
    footer:
      'Play classic retro games directly in your browser. No downloads required.',
  },
  home: {
    title: 'Play Free Retro Games Online with Controls and Compatibility Guides',
    subtitle:
      'Find free browser-playable NES, SNES, GBA, PS1, Arcade, Sega Genesis and N64 games — no download needed — then check controls, save guidance and device limitations before you start.',
    heroSearchHint: 'Find a game, platform guide, or browser-play answer.',
    browsePopular: 'Browse popular games',
    discovery: 'More to explore',
    searchPlaceholder: 'Search by game title, platform, or series...',
    search: 'Search',
    closeSearch: 'Close search',
    reset: 'Reset',
    allPlatforms: 'All platforms',
    allCategories: 'All categories',
    newest: 'Newest',
    popular: 'Popular',
    oldest: 'Oldest',
    nameAsc: 'Name A-Z',
    sortBy: 'Sort by',
    empty: 'No games found',
    previous: 'Previous',
    next: 'Next',
    page: 'Page {page} / {pages}',
    totalGames: '{total} games',
    views: 'Views',
    plays: 'Plays',
    details: 'Details',
    featured: 'Playable retro games',
    recentlyPlayed: 'Recently played',
    latestBlogPosts: 'Latest Blog Posts',
    latestBlogSubtitle:
      'Read the latest game guides, browser play tips, and retro gaming articles.',
    viewAllBlog: 'View all posts',
    blogPostFallback: 'Blog post',
    loadError: 'Games could not be loaded. Check your connection and try again.',
    loading: 'Loading games…',
    retry: 'Retry',
  },
  homeSeo: {
    title:
      'Play Free Retro Games Online — NES, SNES, GBA | POKOPIE',
    description:
      'Play free NES, SNES, GBA, PS1, N64 and arcade classics in your browser with no download needed. Check controls, compatibility and save guidance before you start.',
    keywords:
      'play retro games online, free retro games, play retro games online free, retro games no download, NES games, SNES games, GBA games, PS1 games, N64 games, arcade games',
  },
  homeContent: {
    whyTitle: 'Why Use POKOPIE Before You Play?',
    whyBody:
      'Play NES, SNES, GBA, PS1, N64 and arcade classics free in your browser, with no download or install required. POKOPIE helps you choose the right game page before opening a browser player. Selected guides explain the exact release, original platform, controls, save limitations, device restrictions, and common loading problems using cited references where available. Platform hubs make it easier to compare NES, SNES, Game Boy Advance, PlayStation, Arcade, Sega Genesis, and Nintendo 64 games without assuming that every title works the same way. The game player and live availability are provided by GGEMU, while POKOPIE focuses on discovery, editorial guidance, compatibility context, and related resources.',
    howTitle: 'How to Check a Game Before Playing',
    howSteps: [
      {
        title: 'Find the correct version',
        body: 'Search by title or use a platform hub to distinguish NES, SNES, GBA, PS1, Arcade, N64, and Sega Genesis releases.',
      },
      {
        title: 'Check controls and limitations',
        body: 'Read the game page for keyboard mapping, mobile restrictions, save guidance, source links, and known browser issues when available.',
      },
      {
        title: 'Start and test early',
        body: 'Open the player, confirm input and audio, then test saving before committing to a long session.',
      },
    ],
  },
  detail: {
    home: 'Games',
    play: 'Play Now',
    playPage: 'Play in new tab',
    playPageHint: 'Opens the game player in a new browser tab.',
    install: 'Install',
    installUnavailable:
      'Install is getting ready. Refresh this page and try again if the browser does not show the prompt.',
    installDismissed: 'Install was cancelled.',
    installGuideTitle: 'Add this game to your home screen',
    installGuideIntro:
      'Your browser did not show the install prompt. You can still add this game manually.',
    installGuideIos:
      'iPhone or iPad: open this page in Safari, tap Share, then choose Add to Home Screen.',
    installGuideAndroid:
      'Android: open this page in Chrome, tap the menu or Share button, then choose Install app or Add to Home screen.',
    installGuideDesktop:
      'Desktop Chrome or Edge: use the install icon in the address bar, or open the browser menu and choose Install app.',
    installGuideClose: 'Got it',
    share: 'Share',
    copyFailed: 'Copy failed. Please copy the page URL or select the embed code manually.',
    posterFailed: 'Could not generate the poster. Please try again.',
    generatePoster: 'Generate Poster',
    systemShare: 'System Share',
    copyEmbedCode: 'Copy Embed Code',
    embedCodeCopied: 'Embed code copied.',
    embedCardTitle: 'Embed This Game',
    embedCardDescription:
      'Let other websites place this playable game on their page with a backlink to POKOPIE.',
    embedCodeLabel: 'Iframe embed code',
    posterTitle: 'Share Poster',
    downloadPoster: 'Download Poster',
    posterScanCta: 'Scan to play instantly. No download needed.',
    shareUnavailableCopied: 'System share is unavailable, so the link was copied.',
    overview: 'Overview',
    keywords: 'Keywords',
    howToPlay: 'How to Play',
    details: 'Game Details',
    platform: 'Platform',
    developer: 'Developer',
    released: 'Released',
    players: 'Players',
    views: 'Views',
    plays: 'Plays',
    categories: 'Genres',
    languages: 'Languages',
    noData: 'Not available',
    browserReady: 'Playable in browser',
    noDownload: 'No download required',
    faq: 'FAQ',
    relatedGames: 'Related Games',
  },
  about: {
    title: 'About',
    get description() {
      return `About ${siteConfig.SITE_NAME}, a browser-based classic retro games website.`
    },
  },
  blog: {
    title: 'Retro Gaming Guides, Emulator Tips & Walkthroughs',
    description:
      'Read retro game walkthroughs, browser emulator tips, setup guides, and practical advice for playing classic games online. Check controls and compatibility.',
    subtitle:
      'Explore practical walkthroughs, browser play guides, emulator tips, and stories from classic gaming history.',
    eyebrow: 'Retro Gaming Guides',
    empty: 'No posts yet',
    total: '{total} posts',
    relatedPosts: 'Related Posts',
  },
  live: {
    title: 'Game Live',
    metaTitle: 'Watch Live Retro Game Streams',
    description: 'Browse live retro game streams and active rooms on POKOPIE. Open a room to watch the broadcast, see the game being played and explore more live sessions.',
    subtitle: 'See which classic games people are streaming and find your next game.',
    eyebrow: 'Live Now',
    empty: 'No games are live right now',
    total: '{total} live rooms',
    watchLive: 'Watch live',
    playGame: 'Play Game',
    closePlayer: 'Close live stream',
    previous: 'Previous',
    next: 'Next',
    page: 'Page {page} / {pages}',
    error: 'Live rooms could not be loaded. Please try again later.',
    retry: 'Try again',
  },
} satisfies I18nMessages

export const enBlogFaqs = {
  title: 'FAQ',
  subtitle:
    'Learn how to play retro games online, find game guides, and get tips on using our website.',
  items: [
    {
      question: 'How do I play retro games on this website?',
      answer:
        'Simply browse our game library, click on any game you want to play, and start playing directly in your browser. No downloads or emulator setup required.',
    },
    {
      question: 'Are the games free to play?',
      answer:
        'Yes, all games on our platform are free to play. They run directly in your browser using web-based emulation technology.',
    },
    {
      question: 'What types of retro games are available?',
      answer:
        'We offer a wide variety of classic games from platforms including Game Boy Advance, NES, SNES, PlayStation (PS1), Sega Genesis, Nintendo 64, Arcade, and many more.',
    },
    {
      question: 'Can I read game guides and articles?',
      answer:
        'Yes. Our blog section features game guides, browser play tips, and retro gaming articles to help you get the most out of your gaming experience.',
    },
    {
      question: 'Do I need to create an account to play games?',
      answer:
        'No account is required. Simply select a game and start playing immediately.',
    },
  ],
} satisfies HomeFaqs

export const enHomeFaqs = {
  title: 'FAQ',
  subtitle:
    'Learn how to play online, find games, filter by platform, and contact us about content issues.',
  items: [
    {
      question: 'Can I play these retro games online?',
      answer:
        'Yes. Open a game detail page and click play to start the game directly in your browser, with no emulator setup required.',
    },
    {
      question: 'Do I need to download an emulator or ROM files?',
      answer:
        'No. Open a game detail page and start playing directly in the browser without installing extra software.',
    },
    {
      question: 'Which platforms are supported?',
      answer:
        'The library supports Game Boy Advance (GBA), Game Boy, Game Boy Color (GBC), Nintendo DS (NDS), NES / Famicom, SNES / Super Famicom, Nintendo 64 (N64), PlayStation / PS1, Sega Genesis / Genesis, Master System, Sega CD, Neo Geo, Atari, Arcade, MS-DOS / DOS, HTML5, Flash, Java, and more. You can also filter by platform.',
    },
    {
      question: 'Which devices can I play on?',
      answer:
        'We provide broad device support for most mainstream smart devices, including iOS, Android, iPad, Mac, and Windows. Most modern browsers are supported, but we recommend Chrome for the most stable gameplay experience.',
    },
    {
      question: 'What if I cannot find a game?',
      answer:
        'Try searching with the English title, series name, platform name, or shorter keywords. Some games may use regional names.',
    },
    {
      question: 'How do copyright or removal requests work?',
      get answer() {
        return `Rights holders can request a review or removal through our copyright process or by contacting ${siteConfig.SITE_EMAIL}. We review sufficiently detailed notices and restrict disputed content when appropriate.`
      },
    },
  ],
} satisfies HomeFaqs
