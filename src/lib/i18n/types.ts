export type I18nMessages = {
  layout: {
    games: string
    live: string
    explore: string
    playMyRom: string
    blog: string
    guides: string
    about: string
    legal: string
    privacyPolicy: string
    termsOfService: string
    copyrightRemoval: string
    theme: string
    language: string
    skipToContent: string
    tagline: string
    copyright: string
    disclaimer: string
    footer: string
  }
  home: {
    title: string
    subtitle: string
    heroSearchHint: string
    browsePopular: string
    discovery: string
    searchPlaceholder: string
    search: string
    closeSearch: string
    reset: string
    allPlatforms: string
    allCategories: string
    newest: string
    popular: string
    oldest: string
    nameAsc: string
    sortBy: string
    empty: string
    previous: string
    next: string
    page: string
    totalGames: string
    views: string
    plays: string
    details: string
    featured: string
    recentlyPlayed: string
    latestBlogPosts: string
    latestBlogSubtitle: string
    viewAllBlog: string
    blogPostFallback: string
    loadError: string
    loading: string
    retry: string
  }
  homeSeo: {
    title: string
    description: string
    keywords: string
  }
  homeContent: {
    whyTitle: string
    whyBody: string
    howTitle: string
    howSteps: Array<{ title: string; body: string }>
  }
  detail: {
    home: string
    play: string
    playPage: string
    playPageHint: string
    install: string
    installUnavailable: string
    installDismissed: string
    installGuideTitle: string
    installGuideIntro: string
    installGuideIos: string
    installGuideAndroid: string
    installGuideDesktop: string
    installGuideClose: string
    share: string
    copyFailed: string
    posterFailed: string
    generatePoster: string
    systemShare: string
    copyEmbedCode: string
    embedCodeCopied: string
    embedCardTitle: string
    embedCardDescription: string
    embedCodeLabel: string
    posterTitle: string
    downloadPoster: string
    posterScanCta: string
    shareUnavailableCopied: string
    overview: string
    keywords: string
    howToPlay: string
    details: string
    platform: string
    developer: string
    released: string
    players: string
    views: string
    plays: string
    categories: string
    languages: string
    noData: string
    browserReady: string
    noDownload: string
    faq: string
    relatedGames: string
  }
  about: {
    title: string
    description: string
  }
  blog: {
    title: string
    description: string
    subtitle: string
    eyebrow: string
    empty: string
    total: string
    relatedPosts: string
  }
  live: {
    title: string
    metaTitle: string
    description: string
    subtitle: string
    eyebrow: string
    empty: string
    total: string
    watchLive: string
    playGame: string
    closePlayer: string
    previous: string
    next: string
    page: string
    error: string
    retry: string
  }
}

export type HomeFaqs = {
  title: string
  subtitle: string
  items: Array<{ question: string; answer: string }>
}
