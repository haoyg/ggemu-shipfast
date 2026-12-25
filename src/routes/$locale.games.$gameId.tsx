import { isPspGame } from '#/lib/game-embed'
import type { GameEditorial } from '#/lib/game-editorial'
import { GameDetailLoadError, getGameDetailLoadErrorCopy } from '#/components/game-detail-load-error'
import { GameCoverFallback } from '#/components/game-cover-fallback'
import { relatedGuideHeadings } from '#/components/game-collection-page'
import { temporaryGameDetailHeaders } from '#/lib/game-detail-request'
import { useState } from 'react'
import { trackEvent } from '#/lib/analytics'
import { getBrowserPlayGuide } from '#/lib/game-detail-content'
import { getBrowserPlayUnavailableMessage } from '#/components/game-player-frame'
import { getChinesePlatformPlayNote } from '#/lib/seo-priority-games'
import {
  Link,
  Outlet,
  createFileRoute,
  notFound,
  redirect,
  useRouterState,
} from '@tanstack/react-router'
import { GameInstallButton } from '#/components/game-install-button'
import { AdsterraNativeBanner } from '#/components/adsterra-native-banner'
import { GameEmbedCard, GameShareActions } from '#/components/game-share-actions'
import { EmbeddedGamePlayer } from '#/components/embedded-game-player'
import { SiteLayout } from '#/components/site-layout'
import {
  UnavailablePage,
  getUnavailableCopy,
} from '#/components/unavailable-page'
import { saveRecentPlayedGame } from '#/components/home/recent-played-games'
import {
  getGameDetailPageData,
  getRelatedGamePageData,
  type Locale,
  type PublicGame,
} from '#/lib/ggemu'
import { getKeywordItems } from '#/lib/game-share-text'
import { canOpenGameDetailPage } from '#/lib/game-detail-link'
import {
  buildGameDetailSeo,
  getGameDetailKeywordText,
  getGameDetailSummary,
  getI18n,
  getLocalizedCategoryLabels,
  getLocalizedPlatformLabel,
  normalizeLocale,
  truncateText,
} from '#/lib/i18n'
import {
  getGameSeoInternalLinks,
  type GameSeoInternalLink,
} from '#/lib/game-seo-links'
import {
  getGameDescriptionParagraphs,
  getGameFaqs,
  getGameHowToPlayParagraphs,
  getGameHowToSchemaSteps,
  getGameSidebarContent,
} from '#/lib/game-detail-content'
import { getAlternateLinksFromCanonical } from '#/lib/seo'
import { buildSeoMeta } from '#/lib/seo-meta'
import { buildBrandedTitle } from '#/lib/home-seo'
import { siteConfig } from '#/lib/site-config'
import { getSocialImageUrl } from '#/lib/social-image'
import { getCanonicalGameRouteId, getUpstreamGameRouteId } from '#/lib/game-route-id'
import { getGamePlatformCollectionPath } from '#/lib/platform-routes'
import { getCanonicalPlatformName } from '#/lib/platform-aliases'
import { getPlatformSchemaName } from '#/lib/platform-names'
import { getGameAlternateNames } from '#/lib/game-name-aliases'

export const Route = createFileRoute('/$locale/games/$gameId')({
  beforeLoad: ({ location, params }) => {
    if (isSimplifiedChineseLocaleAlias(params.locale)) {
      throw redirect({
        params: { gameId: params.gameId, locale: 'zh-CN' },
        replace: true,
        statusCode: 301,
        to: '/$locale/games/$gameId',
      })
    }

    if (location.pathname.endsWith('/play') || !location.searchStr) {
      return undefined as never
    }

    throw redirect({
      params,
      replace: true,
      statusCode: 301,
      to: '/$locale/games/$gameId',
    })
  },
  loader: async ({ params }) => {
    const locale = normalizeLocale(params.locale)
    const detail = await getGameDetailPageData({
      data: { id: getUpstreamGameRouteId(params.gameId), locale },
    }).catch(() => ({ kind: 'temporary-error' as const }))

    if (detail.kind === 'not-found') {
      throw notFound({
        data: { locale },
        headers: {
          'X-Robots-Tag': 'noindex, nofollow',
        },
      })
    }

    if (detail.kind === 'temporary-error') return detail

    const currentId = getCanonicalGameRouteId(detail.game) || params.gameId

    if (currentId !== params.gameId) {
      throw redirect({
        params: { gameId: currentId, locale },
        replace: true,
        statusCode: 301,
        to: '/$locale/games/$gameId',
      })
    }

    const [relatedGames, { getGameEditorial }, gameSeo, { getIndexableGameLocales }] = await Promise.all([
      getRelatedGamePageData({
        data: {
          category: detail.game.categories?.[0],
          currentId,
          developer: detail.game.developer,
          locale,
          name: detail.game.name,
        },
      }).catch(() => ({
        relatedByCategory: [],
        relatedByDeveloper: [],
        relatedByTitle: [],
      })),
      import('#/lib/game-editorial'),
      import('#/lib/game-seo-targets'),
      import('#/lib/game-index-policy'),
    ])

    const editorial = getGameEditorial(detail.game, locale)
    const indexableLocales = getIndexableGameLocales(detail.game)
    // The guide of the platform is written in every language, so a page in any
    // language can point at the copy of its own language.
    const { getGameRelatedGuide } = await import('#/lib/guides/related-guide')
    const relatedGuide = await getGameRelatedGuide(
      getCanonicalPlatformName(detail.game.platform ?? ''),
      locale,
    )

    return {
      ...detail,
      editorial,
      indexableLocales,
      kind: 'ready' as const,
      // A reviewed page describes itself better than the upstream record does,
      // and the upstream text is sometimes shared by the pages of one series.
      // The summary of the page is the line a search result shows.
      metaDescription: pickGameMetaDescription(
        gameSeo.getGameMetaDescription(detail.game, locale),
        editorial?.summary,
      ),
      metaTitle: gameSeo.getGameMetaTitle(detail.game, locale),
      relatedGames,
      relatedGuide,
      searchSeo: gameSeo.getGameSearchSeo(detail.game, locale),
      targetedSeo: gameSeo.getTargetedGameSeo(detail.game, locale),
    }
  },
  head: ({ loaderData, params }) => {
    if (loaderData?.kind === 'temporary-error') {
      const locale = normalizeLocale(params.locale)
      const copy = getGameDetailLoadErrorCopy(locale)

      return {
        meta: [
          ...buildSeoMeta({
            title: buildBrandedTitle(copy.title, siteConfig.SITE_NAME),
            description: copy.description,
            locale,
          }),
          { name: 'robots', content: 'noindex,nofollow' },
        ],
      }
    }
    if (!loaderData) {
      const locale = normalizeLocale(params.locale)
      const t = getUnavailableCopy(locale, 'game')

      return {
        meta: [
          ...buildSeoMeta({
            title: buildBrandedTitle(t.title, siteConfig.SITE_NAME),
            description: t.description,
            locale,
          }),
          { name: 'robots', content: 'noindex,nofollow' },
        ],
      }
    }

    const { canonicalUrl, editorial, game, indexableLocales, metaDescription, metaTitle, searchSeo } = loaderData
    const locale = normalizeLocale(params.locale)
    const baseSeo = searchSeo ?? buildGameDetailSeo(game, locale)
    const seo = buildGameDetailMetaSeo(baseSeo, metaDescription, metaTitle)
    const image = getSocialImageUrl(game.game_cover)
    const faqItems = getGameFaqs(game, locale, editorial)
    const platformLabel = getLocalizedPlatformLabel(game.platform, locale)
    const platformCollectionPath = getGamePlatformCollectionPath(game.platform, locale)
    const structuredData = buildGameStructuredData({
      canonicalUrl,
      editorial,
      faqItems,
      game,
      locale,
      platformCollection: platformCollectionPath && platformLabel
        ? { label: platformLabel, path: platformCollectionPath }
        : undefined,
      seo,
    })

    return {
      links: [
        { rel: 'canonical', href: canonicalUrl },
        {
          rel: 'manifest',
          href: buildGameManifestHref(locale),
        },
        // A page that stays out of the index must not join a hreflang cluster.
        ...(indexableLocales.includes(locale)
          ? getAlternateLinksFromCanonical(canonicalUrl, indexableLocales)
          : []),
      ],
      meta: [
        ...buildSeoMeta({
          title: seo.title,
          description: seo.description,
          keywords: seo.keywords,
          image,
          url: canonicalUrl,
          locale,
        }),
        ...(!indexableLocales.includes(locale)
          ? [{ name: 'robots', content: 'noindex,follow' }]
          : []),
      ],
      scripts: [
        {
          type: 'application/ld+json',
          children: serializeJsonLd(structuredData),
        },
      ],
    }
  },
  headers: ({ loaderData }) => loaderData?.kind === 'temporary-error' ? temporaryGameDetailHeaders : {},
  notFoundComponent: GameDetailNotFound,
  component: LocalizedGameDetailPage,
})

function isSimplifiedChineseLocaleAlias(value: string) {
  if (value === 'zh-CN') {
    return false
  }

  const normalized = value.toLowerCase()

  return normalized === 'zh-cn' || normalized === 'zh'
}

function GameDetailNotFound({ data }: { data?: unknown }) {
  return <UnavailablePage locale={getNotFoundLocale(data)} type="game" />
}

function getNotFoundLocale(data: unknown) {
  if (data && typeof data === 'object' && 'locale' in data) {
    return normalizeLocale((data as { locale?: unknown }).locale)
  }

  return normalizeLocale(undefined)
}

function getRelatedGames(
  relatedByTitle: Array<PublicGame>,
  relatedByDeveloper: Array<PublicGame>,
  relatedByCategory: Array<PublicGame>,
  currentGame: PublicGame,
) {
  const seen = new Set<string>()

  // The titles of the same series come first, then the games of the same
  // studio, and only then the popular titles of the category.
  return [...relatedByTitle, ...relatedByDeveloper, ...relatedByCategory]
    .filter((game) => {
      const id = getGameRouteId(game)

      if (!id || seen.has(id)) {
        return false
      }

      seen.add(id)
      return true
    })
    .sort((left, right) => getRelatedGameScore(right, currentGame) - getRelatedGameScore(left, currentGame))
    .slice(0, 6)
}

function getRelatedGameScore(candidate: PublicGame, currentGame: PublicGame) {
  const samePlatform = candidate.platform?.trim().toLowerCase() === currentGame.platform?.trim().toLowerCase()
  const currentCategories = new Set(currentGame.categories?.map((category) => category.trim().toLowerCase()))
  const sharedCategories = candidate.categories?.filter((category) => currentCategories.has(category.trim().toLowerCase())).length ?? 0
  const sameDeveloper = Boolean(candidate.developer?.trim()) && candidate.developer?.trim().toLowerCase() === currentGame.developer?.trim().toLowerCase()

  return (samePlatform ? 100 : 0) + sharedCategories * 20 + (sameDeveloper ? 10 : 0) + Math.log10((candidate.plays_count ?? 0) + 1)
}

function getGameRouteId(game: PublicGame) {
  return game.url_slug?.trim() || game._id?.trim() || ''
}

function buildGamePlayPath(locale: Locale, gameId: string) {
  return `/${locale}/games/${encodeURIComponent(gameId)}/play`
}

function buildGameEmbedUrl(canonicalUrl: string, locale: Locale, gameId: string) {
  const url = new URL(`/embed/${locale}/games/${encodeURIComponent(gameId)}`, canonicalUrl)

  url.searchParams.set('utm_source', 'embed')
  url.searchParams.set('utm_medium', 'iframe')
  return url.toString()
}

function buildGameManifestHref(locale: Locale) {
  const params = new URLSearchParams({
    locale,
  })

  return `/manifest.webmanifest?${params.toString()}`
}

function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

function formatEditorialReviewDate(reviewedAt: string) {
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
    year: 'numeric',
  }).format(new Date(`${reviewedAt}T00:00:00Z`))
}

/**
 * The search description of a page is the reviewed line of that page. The
 * upstream text is the fallback, and the pages of one series share it, so a
 * reviewed page never shows a description another page of its series shows.
 */
export function pickGameMetaDescription(
  reviewedDescription: string | undefined,
  editorialSummary: string | undefined,
) {
  return reviewedDescription ?? editorialSummary
}

/**
 * The reviewed line is the intro copy of the page and the meta description of
 * the search result, so the description is cut to the length a search result
 * can show.
 */
export function buildGameDetailMetaSeo(
  baseSeo: { description: string; keywords: string; title: string },
  metaDescription: string | undefined,
  metaTitle: string | undefined,
) {
  return {
    ...baseSeo,
    description: truncateText(metaDescription ?? baseSeo.description, 155),
    title: metaTitle ?? baseSeo.title,
  }
}

export function buildGameStructuredData({
  canonicalUrl,
  editorial,
  faqItems,
  game,
  locale,
  platformCollection,
  seo,
}: {
  canonicalUrl: string
  editorial?: GameEditorial
  faqItems: ReturnType<typeof getGameFaqs>
  game: PublicGame
  locale: Locale
  platformCollection?: { label: string; path: string }
  seo: ReturnType<typeof buildGameDetailSeo>
}) {
  const homeUrl = new URL(`/${locale}`, canonicalUrl).toString()
  const gameSchema = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    '@id': `${canonicalUrl}#game`,
    name: game.name,
    alternateName: getGameAlternateNames(game, locale),
    description: seo.description,
    url: canonicalUrl,
    image: getSocialImageUrl(game.game_cover),
    gamePlatform: getPlatformSchemaName(game.platform ?? ''),
    applicationCategory: 'Game',
    genre: game.categories,
    // The page copy follows the page language, so the schema describes the
    // page the visitor reads rather than the language of the game data.
    inLanguage: [locale],
    numberOfPlayers: game.players,
    dateModified: game.updated_at || game.created_at,
    offers: {
      '@type': 'Offer',
      url: canonicalUrl,
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    publisher: game.developer
      ? {
          '@type': 'Organization',
          name: game.developer,
        }
      : undefined,
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    // The breadcrumb of the page shows the platform collection, so the schema
    // lists the same steps.
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: getI18n(locale).detail.home,
        item: homeUrl,
      },
      ...(platformCollection
        ? [
            {
              '@type': 'ListItem',
              position: 2,
              name: platformCollection.label,
              item: new URL(platformCollection.path, canonicalUrl).toString(),
            },
          ]
        : []),
      {
        '@type': 'ListItem',
        position: platformCollection ? 3 : 2,
        name: game.name,
        item: canonicalUrl,
      },
    ],
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  const schemas: unknown[] = [removeEmptySchemaValues(gameSchema), breadcrumbSchema]

  if (faqItems.length > 0) {
    schemas.push(faqSchema)
  }

  if (editorial?.reviewedAt && editorial.sources.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${canonicalUrl}#guide`,
      headline: seo.title,
      description: seo.description,
      mainEntityOfPage: canonicalUrl,
      about: { '@id': `${canonicalUrl}#game` },
      dateModified: editorial.reviewedAt,
      inLanguage: locale,
      author: {
        '@type': 'Organization',
        name: 'POKOPIE',
        url: new URL('/', canonicalUrl).toString(),
      },
      publisher: {
        '@type': 'Organization',
        name: 'POKOPIE',
        url: new URL('/', canonicalUrl).toString(),
      },
      citation: editorial.sources.map((source) => ({
        '@type': 'CreativeWork',
        name: source.label,
        url: new URL(source.href, canonicalUrl).toString(),
      })),
    })
  }

  const howToSteps = getGameHowToSchemaSteps(game, locale, editorial)
  if (howToSteps.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: `${getI18n(locale).detail.howToPlay} ${game.name}`,
      description: seo.description,
      step: howToSteps.map((step, index) => ({
        '@type': 'HowToStep',
        name: String(index + 1),
        text: step,
      })),
    })
  }

  return schemas
}

function removeEmptySchemaValues<T extends Record<string, unknown>>(schema: T) {
  return Object.fromEntries(
    Object.entries(schema).filter(([, value]) => {
      if (Array.isArray(value)) {
        return value.length > 0
      }

      return value !== undefined && value !== ''
    }),
  )
}

function LocalizedGameDetailPage() {
  const data = Route.useLoaderData()!
  const { gameId, locale } = Route.useParams()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const [playerRequested, setPlayerRequested] = useState(false)
  const lang = normalizeLocale(locale)
  const t = getI18n(lang).detail
  const platformPlayNote = lang === 'zh-CN' ? getChinesePlatformPlayNote(gameId) : undefined

  if (data.kind === 'temporary-error') return <GameDetailLoadError locale={lang} />

  const {
    canonicalUrl,
    editorial,
    game,
    relatedGames,
    relatedGuide: localizedGuide,
    searchSeo,
    targetedSeo,
  } = data
  const categories = getLocalizedCategoryLabels(game.categories, lang)
  const languages = game.languages ?? []
  const platformLabel = getLocalizedPlatformLabel(game.platform, lang)
  const platformCollectionPath = getGamePlatformCollectionPath(game.platform, lang)
  const faqItems = getGameFaqs(game, lang, editorial)
  const isMurdoku = lang === 'en' && game.url_slug === 'murdoku-html5-2026'
  const summary = editorial?.summary ?? searchSeo?.description ?? data.metaDescription ?? getGameDetailSummary(game, lang)
  const keywordText = getGameDetailKeywordText(game, lang)
  const descriptionParagraphs = getGameDescriptionParagraphs(game, lang, editorial)
  const howToPlayParagraphs = getGameHowToPlayParagraphs(game, lang, editorial)
  const browserGuide = getBrowserPlayGuide(lang, game, editorial)
  const sidebarContent = getGameSidebarContent(game, lang, editorial)
  const playPath = buildGamePlayPath(lang, gameId)
  const embedUrl = buildGameEmbedUrl(canonicalUrl, lang, gameId)
  const manifestHref = buildGameManifestHref(lang)
  const useInlinePlayer = Boolean(targetedSeo) && !isPspGame(game)
  const seoInternalLinks = getGameSeoInternalLinks(game, lang)
  // The English page keeps its own wording for the guide, and every other
  // language uses the title and the summary of the guide in that language.
  const relatedGuide = lang === 'en' ? getRelatedGuideForGame(game) : localizedGuide

  if (pathname.endsWith('/play')) {
    return <Outlet />
  }

  return (
    <SiteLayout locale={lang}>
      <div className="bg-neutral text-neutral-content">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-4 sm:px-6 sm:py-8 lg:px-8">
          <section>
            <div className="breadcrumbs text-sm text-white/60">
              <ul className="min-w-0">
                <li>
                  <Link params={{ locale: lang }} search={{}} to="/$locale">
                    {t.home}
                  </Link>
                </li>
                {platformCollectionPath && platformLabel ? (
                  <li>
                    <a href={platformCollectionPath}>{platformLabel}</a>
                  </li>
                ) : null}
                <li className="min-w-0">
                  <span className="block max-w-[min(70vw,32rem)] truncate">{game.name}</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="grid gap-4 lg:grid-cols-[minmax(320px,440px)_1fr] lg:gap-8">
            <div className="flex min-w-0 flex-col gap-4">
              <div
                className="group relative aspect-[4/3] w-full self-start overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-xl"
              >
                <GameCoverFallback lang={lang} name={game.name} platform={platformLabel} />
                {game.game_cover ? (
                  <img
                    alt={game.name ?? 'Game cover'}
                    className="relative h-full w-full object-cover"
                    decoding="async"
                    fetchPriority="high"
                    height="660"
                    onError={(event) => { event.currentTarget.hidden = true }}
                    src={game.game_cover}
                    width="880"
                  />
                ) : null}
              </div>

              {!editorial ? <ArticlePanel paragraphs={descriptionParagraphs.filter((paragraph) => paragraph !== summary)} title={t.overview} /> : null}
            </div>

            <div className="order-first flex min-w-0 flex-col justify-center gap-3 sm:gap-6 lg:order-none lg:self-center">
              <div>
                <div className="mb-2 flex flex-wrap gap-2 sm:mb-3">
                  <span className="badge badge-sm badge-success badge-outline gap-1 sm:badge-md">
                    <i className="ri-global-line" />
                    {t.browserReady}
                  </span>
                  <span className="badge badge-sm badge-primary badge-outline gap-1 sm:badge-md">
                    <i className="ri-download-cloud-2-line" />
                    {t.noDownload}
                  </span>
                  {platformLabel ? (
                    <span className="badge badge-sm badge-primary max-w-full gap-1 sm:badge-md">
                      <i className="ri-gamepad-line" />
                      <span className="truncate">{platformLabel}</span>
                    </span>
                  ) : null}
                  {lang === 'en' && editorial?.reviewedAt ? (
                    <span className="badge badge-sm badge-success max-w-full gap-1 sm:badge-md">
                      <i aria-hidden="true" className="ri-verified-badge-line" />
                      POKOPIE reviewed · {formatEditorialReviewDate(editorial.reviewedAt)}
                    </span>
                  ) : null}
                </div>
                {languages.length > 0 ? (
                  <p className="mb-2 text-sm text-white/75">
                    <span className="font-semibold">{t.languages}：</span>{languages.join(' / ')}
                  </p>
                ) : null}
                <h1 className="max-w-4xl text-2xl font-black leading-tight text-white sm:text-4xl">
                  {searchSeo?.heading ?? game.name}
                </h1>
                <p className="mt-2 line-clamp-2 max-w-3xl text-sm leading-6 text-white/70 sm:mt-4 sm:line-clamp-none sm:text-lg sm:leading-7">
                  {summary}
                </p>
              </div>

              <div className="grid gap-3 sm:flex sm:flex-row">
                {game.play_online === 0 ? (
                  <p className="self-center text-sm text-white/75">{getBrowserPlayUnavailableMessage(lang)}</p>
                ) : (
                <div className="grid gap-1 sm:w-auto">
                  <a
                    className="btn btn-primary btn-lg w-full px-8 text-primary-content hover:text-primary-content sm:w-auto"
                    href={useInlinePlayer ? '#play-online' : playPath}
                    onClick={() => {
                      if (useInlinePlayer) setPlayerRequested(true)
                      saveRecentPlayedGame(game, gameId, data.indexableLocales ?? [])
                      trackEvent('game_play_click', { game_id: gameId, locale: lang, source: 'detail' })
                    }}
                    rel={useInlinePlayer ? undefined : 'noopener noreferrer'}
                    target={useInlinePlayer ? undefined : '_blank'}
                  >
                    <i aria-hidden="true" className="ri-play-fill text-xl" />
                    {t.play}
                  </a>
                  {!useInlinePlayer ? (
                    <p className="text-center text-xs text-white/65 sm:text-left">
                      {t.playPageHint}
                    </p>
                  ) : null}
                </div>
                )}
                <div className="grid grid-cols-2 gap-3 sm:contents">
                  <GameInstallButton labels={t} manifestHref={manifestHref} />
                  <GameShareActions
                    canonicalUrl={canonicalUrl}
                    embedUrl={embedUrl}
                    game={game}
                    labels={t}
                  />
                </div>
              </div>

              {platformPlayNote ? (
                <p className="max-w-3xl text-sm leading-6 text-white/75">{platformPlayNote}</p>
              ) : null}

              <div className="grid grid-cols-2 gap-4 text-left sm:max-w-md sm:gap-6">
                <Stat label={t.plays} value={game.plays_count ?? 0} />
                <Stat label={t.views} value={game.views_count ?? 0} />
              </div>
            </div>
          </section>

          {lang === 'zh-CN' && game.url_slug === 'murdoku-html5-2026' && game.play_device === 1 ? (
            <p className="rounded-lg border border-primary/25 bg-primary/10 p-3 text-sm leading-6 text-white/80" role="note">
              站内嵌入版本目前仅支持电脑。手机玩家可以前往{' '}
              <a className="link link-primary" href="https://murdoku.com/play/" onClick={() => trackEvent('game_play_click', { game_id: gameId, source: 'official_site' })} rel="noopener noreferrer" target="_blank">
                Murdoku 官方游玩页面
              </a>。
            </p>
          ) : null}

          {isMurdoku && editorial?.quickStart ? (
            <div className="flex flex-col gap-3">
              <a className="link link-primary w-fit text-sm font-semibold" href="#game-quick-start">
                New to Murdoku? Read the rules
              </a>
              <Link className="link link-primary w-fit text-sm" params={{ locale: 'en', blogId: 'murdoku-beginner-solving-guide' }} to="/$locale/blog/$blogId">
                Follow a worked Murdoku deduction example
              </Link>
              {game.play_device === 1 ? (
                <p className="rounded-lg border border-primary/25 bg-primary/10 p-3 text-sm leading-6 text-white/80" role="note">
                  The embedded version currently supports desktop computers only. On a phone, open{' '}
                  <a className="link link-primary" href="https://murdoku.com/play/" onClick={() => trackEvent('game_play_click', { game_id: gameId, source: 'official_site' })} rel="noopener noreferrer" target="_blank">
                    Murdoku on the official site
                  </a>.
                </p>
              ) : null}
            </div>
          ) : null}

          {targetedSeo && game.play_online !== 0 ? (
            <EmbeddedGamePlayer
              description={targetedSeo.description}
              game={game}
              gameId={gameId}
              heading={getEmbeddedPlayerHeading(game.name, lang)}
              loadImmediately={playerRequested}
              locale={lang}
              playPath={playPath}
            />
          ) : null}

          {editorial?.quickStart ? <QuickStartCard quickStart={editorial.quickStart} /> : null}

          <RelatedGameSection
            games={getRelatedGames(
              relatedGames.relatedByTitle ?? [],
              relatedGames.relatedByDeveloper,
              relatedGames.relatedByCategory,
              game,
            )}
            lang={lang}
            title={t.relatedGames}
          />

          <section className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <div className="flex flex-col gap-6">
              {editorial ? <ArticlePanel paragraphs={descriptionParagraphs.filter((paragraph) => paragraph !== summary)} title={t.overview} /> : null}
              <div className="hidden sm:block">
                <KeywordPanel title={t.keywords} value={editorial && targetedSeo ? targetedSeo.keywords : keywordText} />
              </div>
              <ArticlePanel paragraphs={howToPlayParagraphs} title={t.howToPlay} />
              <AdsterraNativeBanner locale={lang} />
              {editorial ? (
                <section className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                  <h2 className="text-lg font-bold text-white">{lang === 'zh-CN' ? '资料来源' : 'Game references'}</h2>
                  <ul className="mt-3 space-y-2">
                    {editorial.sources.map((source) => <li key={source.href}><a className="link link-primary text-sm" href={source.href} rel={source.href.startsWith('http') ? 'noopener noreferrer' : undefined} target={source.href.startsWith('http') ? '_blank' : undefined}>{source.label}</a></li>)}
                  </ul>
                </section>
              ) : null}
              {lang === 'en' && editorial?.reviewedAt ? (
                <section className="rounded-xl border border-emerald-300/20 bg-emerald-300/[0.06] p-5">
                  <h2 className="text-lg font-bold text-white">Editorial review status</h2>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    This game guide was editorially reviewed on{' '}
                    <time dateTime={editorial.reviewedAt}>{formatEditorialReviewDate(editorial.reviewedAt)}</time>. Browser player availability, exact controls, save support, and device compatibility can change after this content review.
                  </p>
                </section>
              ) : null}
              <ArticlePanel paragraphs={browserGuide.paragraphs} title={browserGuide.title} />
              {relatedGuide ? (
                <section className="rounded-xl border border-primary/25 bg-primary/10 p-5 shadow-sm">
                  <h2 className="text-lg font-bold text-white">{relatedGuideHeadings[lang]}</h2>
                  <p className="mt-2 text-sm leading-6 text-white/70">{relatedGuide.description}</p>
                  <a className="link link-primary mt-3 inline-block" href={relatedGuide.href} onClick={() => {
                    if (relatedGuide.href === '/en/card-games-that-start-with-m') trackEvent('guide_click', { source_game: gameId, guide_id: 'm_card_games' })
                  }}>{relatedGuide.label}</a>
                </section>
              ) : null}
              {lang === 'en' && game.platform !== 'HTML5' ? (
                <section className="rounded-xl border border-cyan-300/20 bg-cyan-300/[0.07] p-5 shadow-sm">
                  <h2 className="text-lg font-bold text-white">Playing ROMs in a browser</h2>
                  <p className="mt-2 text-sm leading-6 text-white/70">Review controls, save methods, browser storage and platform limitations before starting a long session.</p>
                  <Link className="link link-primary mt-3 inline-block" params={{ blogId: 'how-to-play-roms-in-browser', locale: 'en' }} to="/$locale/blog/$blogId">Read the browser ROM guide</Link>
                </section>
              ) : null}
              <SeoInternalLinkSection lang={lang} links={seoInternalLinks} />
              <FaqSection items={faqItems} title={t.faq} />
              <div className="hidden sm:block"><GameEmbedCard canonicalUrl={canonicalUrl} embedUrl={embedUrl} labels={t} title={game.name || 'POKOPIE'} /></div>
            </div>

            <aside className={`flex flex-col gap-4 lg:order-none lg:sticky lg:top-24 lg:self-start ${editorial ? '' : 'order-first'}`}>
              <section className="rounded-xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
                <h2 className="text-lg font-bold text-white">{t.details}</h2>
                <dl className="mt-4 grid gap-3 text-sm">
                  <Fact icon="ri-gamepad-line" label={t.platform} value={platformLabel} />
                  <Fact icon="ri-building-2-line" label={t.developer} value={game.developer} />
                  <Fact icon="ri-calendar-line" label={t.released} value={game.released_year} />
                  <Fact icon="ri-user-line" label={t.players} value={String(game.players ?? 1)} />
                </dl>
              </section>

              <div className={editorial ? 'contents' : 'hidden lg:contents'}>
                {!editorial ? <SidebarArticle icon="ri-book-open-line" text={sidebarContent.background} title={sidebarContent.backgroundTitle} /> : null}
                <SidebarTips items={sidebarContent.tips} title={sidebarContent.tipsTitle} />
              </div>

              <TagSection emptyText={t.noData} items={categories} title={t.categories} />
              <TagSection emptyText={t.noData} items={languages} title={t.languages} />
            </aside>
          </section>
        </div>
      </div>
    </SiteLayout>
  )
}

function getEmbeddedPlayerHeading(gameName: string | undefined, locale: Locale) {
  const name = gameName?.trim() || 'POKOPIE'

  if (locale === 'zh-TW') {
    return `在瀏覽器中開始遊玩 ${name}`
  }

  if (locale === 'zh-CN') {
    return `在浏览器中开始游玩 ${name}`
  }

  if (locale === 'ja') {
    return `${name}をブラウザーでプレイ`
  }

  return `Play ${name} in Your Browser`
}

const cardGuideGameSlugs = new Set([
  'doudizhu-html5-2013',
  'spider-solitaire-gcoin-html5-2012',
  'yu-gi-oh-duel-monsters-7-kettou-toshi-densetsu-gba-2001',
])

const gtaGameSlugs = new Set([
  'vice-city-html5-2002',
  'grand-theft-auto-ps1-1997',
  'grand-theft-auto-2-ps1-1999',
  'grand-theft-auto-london-1969-ps1-1999',
  'grand-theft-auto-chinatown-wars-nds-2009',
])

export function getRelatedGuideForGame(game: Pick<PublicGame, 'platform' | 'url_slug'>) {
  if (game.url_slug && gtaGameSlugs.has(game.url_slug)) {
    return {
      href: '/en/guides/gta-games-browser-guide',
      label: 'Read: How to Play GTA Games in the Browser',
      description: 'Set up the controls, save your progress, and know what to expect from the load times.',
    }
  }

  if (game.url_slug === 'contra-nes-1988') {
    return {
      href: '/en/blog/best-contra-games-to-play-online',
      label: 'Compare the best Contra games to play online',
      description: 'See how NES Contra, Super Contra, Contra III and Contra: Hard Corps differ before choosing a browser version.',
    }
  }

  if (game.url_slug === 'geometry-dash-advance-gba-2025') {
    return {
      href: '/en/blog/geometry-dash-advance-controls-levels-practice-guide',
      label: 'Read the Geometry Dash Advance controls and practice guide',
      description: 'Check the GBA button mapping, practice-mode sequence and version-dependent level features before starting a run.',
    }
  }

  if (game.url_slug && cardGuideGameSlugs.has(game.url_slug)) {
    return {
      href: '/en/card-games-that-start-with-m',
      label: 'Explore card games that start with M',
      description: 'Compare 40 card-game names and variants by player count and cards needed, follow sourced rules, or play a short Memory game here.',
    }
  }

  // Local games spell a platform the local way, so normalize before matching.
  const platform = getCanonicalPlatformName(game.platform ?? '')
  if (platform === 'Famicom' || platform === 'Super Famicom') {
    return {
      href: '/en/guides/nes-vs-snes-games',
      label: 'Read: NES vs SNES Games',
      description: 'Compare the two libraries, their controller layouts, and the kinds of sessions they suit.',
    }
  }

  if (platform === 'Nintendo 64') {
    return {
      href: '/en/guides/retro-game-controller-guide',
      label: 'Read: Retro Game Controller Guide',
      description: 'Learn why controller setup and analog input matter for many Nintendo 64 games.',
    }
  }

  if (platform === 'Game Boy Advance') {
    return {
      href: '/en/guides/how-browser-game-saves-work',
      label: 'Read: How Browser Game Saves Work',
      description: 'Understand the difference between in-game saves, save states, and browser storage.',
    }
  }

  if (platform === 'Game Boy' || platform === 'Game Boy Color') {
    return {
      href: '/en/guides/game-boy-browser-guide',
      label: 'Read: How Game Boy games run in the browser',
      description: 'See what the two handhelds changed, how the controls map, and what to test before a long adventure.',
    }
  }

  if (platform === 'Nintendo DS') {
    return {
      href: '/en/guides/nds-games-guide',
      label: 'Read: How Nintendo DS games run in the browser',
      description: 'See how the two screens are stacked, what the touch input needs, and what to test before a long adventure.',
    }
  }

  if (platform === 'FLASH') {
    return {
      href: '/en/guides/flash-games-guide',
      label: 'Read: How Flash games run in the browser',
      description: 'See what the Flash runtime does, why the picture looks soft, and which short classics suit your device.',
    }
  }

  if (platform === 'PlayStation 1') {
    return {
      href: '/en/guides/retro-platform-comparison',
      label: 'Read: Retro Platform Comparison',
      description: 'Compare PlayStation 1 with NES, GBA, and Nintendo 64 before choosing your next browser game.',
    }
  }

  if (platform === 'Arcade') {
    return {
      href: '/en/guides/retro-game-controller-guide',
      label: 'Read: Retro Game Controller Guide',
      description: 'Check keyboard and gamepad setup before starting an arcade action, fighting, or shooting game.',
    }
  }

  if (platform === 'Genesis') {
    return {
      href: '/en/guides/sega-genesis-games-guide',
      label: 'Read: How Sega Genesis games run in the browser',
      description: 'Compare the three-button and six-button pads, and learn why the picture keeps its 4:3 shape.',
    }
  }

  if (platform === 'HTML5' || platform === 'Java') {
    return {
      href: '/en/guides/browser-retro-gaming-guide',
      label: 'Read: Browser Retro Gaming Guide',
      description: 'Learn how browser controls, compatibility, and local saves can vary between web games.',
    }
  }

  return undefined
}

function Stat({
  label,
  value,
}: {
  label: string
  value: number
}) {
  return (
    <div>
      <div className="text-sm text-white/60">{label}</div>
      <div className="mt-1 text-2xl font-bold text-white">{value}</div>
    </div>
  )
}

function ArticlePanel({
  paragraphs,
  title,
}: {
  paragraphs: Array<string>
  title: string
}) {
  if (paragraphs.length === 0) {
    return null
  }

  return (
    <article className="rounded-xl border border-white/10 bg-white/[0.04] p-4 shadow-sm sm:p-6">
      <h2 className="flex items-center gap-2 text-xl font-bold text-white">
        <i className="ri-file-text-line text-primary" />
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-white/75">
        {paragraphs.map((paragraph, index) => (
          <p className="leading-7" key={`${index}-${paragraph.slice(0, 32)}`}>
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  )
}

function QuickStartCard({
  quickStart,
}: {
  quickStart: GameEditorial['quickStart']
}) {
  if (!quickStart) return null

  return (
    <section className="scroll-mt-24 rounded-xl border border-primary/25 bg-primary/10 p-4 shadow-sm sm:p-6" id="game-quick-start" tabIndex={-1}>
      <h2 className="flex items-center gap-2 text-xl font-bold text-white">
        <i aria-hidden="true" className="ri-gamepad-line text-primary" />
        {quickStart.title}
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-white/75">{quickStart.intro}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {quickStart.entries.map((entry, index) => (
          <article className="rounded-lg border border-white/10 bg-black/20 p-4" key={entry.label}>
            <div className="flex items-center gap-2 font-semibold text-white">
              <span className={`grid size-3 shrink-0 place-items-center rounded-full ${index < 2 ? index === 0 ? 'bg-error' : 'bg-info' : 'bg-primary'}`} />
              {entry.label}
            </div>
            <p className="mt-2 text-sm leading-6 text-white/70">{entry.detail}</p>
            {entry.keys ? <kbd className="mt-3 inline-block rounded border border-white/20 bg-black/30 px-2 py-1 text-xs text-white/85">{entry.keys}</kbd> : null}
          </article>
        ))}
      </div>
    </section>
  )
}

function SidebarArticle({
  icon,
  text,
  title,
}: {
  icon: string
  text: string
  title: string
}) {
  return (
    <section className="rounded-xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
      <h2 className="flex items-center gap-2 text-lg font-bold text-white">
        <i className={`${icon} text-primary`} />
        {title}
      </h2>
      <p className="mt-3 text-sm leading-6 text-white/70">{text}</p>
    </section>
  )
}

function SidebarTips({ items, title }: { items: Array<string>; title: string }) {
  return (
    <section className="rounded-xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
      <h2 className="flex items-center gap-2 text-lg font-bold text-white">
        <i className="ri-lightbulb-line text-primary" />
        {title}
      </h2>
      <ul className="mt-3 grid gap-3 text-sm leading-6 text-white/70">
        {items.map((item) => (
          <li className="flex gap-2" key={item}>
            <i className="ri-check-line mt-0.5 shrink-0 text-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function KeywordPanel({ title, value }: { title: string; value?: string }) {
  const keywords = getKeywordItems(value)

  if (keywords.length === 0) {
    return null
  }

  return (
    <section className="rounded-xl border border-white/10 bg-white/[0.04] p-4 shadow-sm sm:p-6">
      <h2 className="flex items-center gap-2 text-xl font-bold text-white">
        <i className="ri-price-tag-3-line text-primary" />
        {title}
      </h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {keywords.map((keyword) => (
            <span className="badge badge-outline border-white/20 text-white/75" key={keyword}>
            {keyword}
          </span>
        ))}
      </div>
    </section>
  )
}

function FaqSection({
  items,
  title,
}: {
  items: ReturnType<typeof getGameFaqs>
  title: string
}) {
  return (
    <section className="rounded-xl border border-white/10 bg-white/[0.04] p-4 shadow-sm sm:p-6">
      <h2 className="text-xl font-bold text-white">{title}</h2>
      <div className="mt-4 grid gap-4">
        {items.map((item) => (
          <article key={item.question}>
            <h3 className="text-base font-semibold text-white">{item.question}</h3>
            <p className="mt-2 leading-7 text-white/75">{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function RelatedGameSection({
  games,
  lang,
  title,
}: {
  games: Array<PublicGame>
  lang: Locale
  title: string
}) {
  if (games.length === 0) {
    return null
  }

  return (
    <section>
      <h2 className="text-xl font-bold text-white">{title}</h2>
      <div className="mt-4 grid snap-x snap-mandatory grid-flow-col auto-cols-[minmax(180px,75vw)] gap-4 overflow-x-auto pb-3 sm:auto-cols-[220px] lg:grid-flow-row lg:grid-cols-3 lg:overflow-visible lg:pb-0 xl:grid-cols-6">
        {games.map((game) => (
          <RelatedGameCard game={game} key={game.url_slug ?? game._id} lang={lang} />
        ))}
      </div>
    </section>
  )
}

function SeoInternalLinkSection({
  lang,
  links,
}: {
  lang: Locale
  links: Array<GameSeoInternalLink>
}) {
  if (links.length === 0) {
    return null
  }

  return (
    <section>
      <h2 className="text-xl font-bold text-white">{lang === 'zh-CN' ? '继续发现相关游戏' : 'Explore related online games'}</h2>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
        {links.map((link) => (
          <li key={link.slug}>
            {link.path ? (
              <Link
                className="inline-flex items-center gap-1 font-medium text-primary underline-offset-4 hover:underline"
                params={{ locale: lang }}
                to={link.path}
              >
                {link.label}
                <i aria-hidden="true" className="ri-arrow-right-up-line" />
              </Link>
            ) : (
              <Link
                className="inline-flex items-center gap-1 font-medium text-primary underline-offset-4 hover:underline"
                params={{ gameId: link.slug, locale: lang }}
                search={{}}
                to="/$locale/games/$gameId"
              >
                {link.label}
                <i aria-hidden="true" className="ri-arrow-right-up-line" />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

function RelatedGameCard({ game, lang }: { game: PublicGame; lang: Locale }) {
  const gameId = game.url_slug || game._id || ''

  if (!gameId) {
    return null
  }

  // Related titles that stay out of the index open the player instead of an excluded detail page.
  const canOpenDetailPage = canOpenGameDetailPage(game)

  return (
    <Link
      className="group snap-start overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-white/[0.08] hover:shadow-lg"
      params={{ gameId, locale: lang }}
      search={{}}
      to={canOpenDetailPage ? '/$locale/games/$gameId' : '/$locale/games/$gameId/play'}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
        <GameCoverFallback compact lang={lang} name={game.name} platform={getLocalizedPlatformLabel(game.platform, lang)} />
        {game.game_cover ? (
          <img
            alt={game.name ?? 'Game cover'}
            className="relative h-full w-full object-cover"
            decoding="async"
            height="660"
            loading="lazy"
            onError={(event) => { event.currentTarget.hidden = true }}
            src={game.game_cover}
            width="880"
          />
        ) : null}
      </div>
      <div className="p-3">
        <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-snug text-white">
          {game.name}
        </h3>
        {game.platform ? (
          <span className="badge badge-sm badge-outline mt-2 max-w-full truncate border-white/20 text-xs text-white/60">
            {getLocalizedPlatformLabel(game.platform, lang)}
          </span>
        ) : null}
      </div>
    </Link>
  )
}

function Fact({
  icon,
  label,
  value,
}: {
  icon: string
  label: string
  value?: string
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3 last:border-0 last:pb-0">
      <dt className="flex items-center gap-2 text-white/55">
        <i className={icon} />
        {label}
      </dt>
      <dd className="text-right font-medium text-white">{value || '-'}</dd>
    </div>
  )
}

function TagSection({
  emptyText,
  items,
  title,
}: {
  emptyText: string
  items: Array<string>
  title: string
}) {
  return (
    <section className="rounded-xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
      <h2 className="flex items-center gap-2 text-lg font-bold text-white">
        <i className="ri-price-tag-3-line text-primary" />
        {title}
      </h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.length > 0 ? (
          items.map((item) => (
            <span className="badge badge-outline border-white/20 text-white/75" key={item}>
              {item}
            </span>
          ))
        ) : (
          <span className="text-sm text-white/50">{emptyText}</span>
        )}
      </div>
    </section>
  )
}
