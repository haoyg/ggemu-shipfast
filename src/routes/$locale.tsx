import { prioritizeClassicGames } from '#/lib/home-game-priority'
import { toGameListPayloads } from '#/lib/game-list-payload'
import { trackEvent } from '#/lib/analytics'
import {
  Link,
  Outlet,
  createFileRoute,
  notFound,
  redirect,
  useNavigate,
  useRouterState,
} from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'
import type { ComponentType, FormEvent, ReactNode } from 'react'
import { Suspense, lazy, useEffect, useRef, useState } from 'react'

import type { DefaultHomeTemplate as DefaultHomeTemplateComponent } from '#/components/home/default-template'
import {
  FEATURE_NEW_ARRIVAL_LIMIT,
  FEATURE_PLATFORM_LIMIT,
  FEATURE_PLATFORMS,
  FEATURE_SECTION_LIMIT,
  getFeatureSections,
  POKI_REQUEST_SIZE,
  getPokiDailyLayoutSeed,
} from '#/components/home/template-config'
import { HOME_BLOG_POST_LIMIT } from '#/components/home/constants'
import type { Filters, HomeLoaderData } from '#/components/home/types'
import { SiteLayout } from '#/components/site-layout'
import {
  type GameSearchSort,
  type GameSearchResult,
  type Locale,
  type PublicGame,
  getGameFilterOptions,
  searchBlogPosts,
  searchGames,
} from '#/lib/ggemu'
import {
  getHomeFaqs,
  getI18n,
  isSupportedLocale,
  normalizeLocale,
} from '#/lib/i18n'
import { buildBrandedTitle, buildHomeStructuredData } from '#/lib/home-seo'
import { LatestRequestGuard } from '#/lib/latest-request-guard'
import { getPageNotFoundMessages } from '#/lib/page-messages'
import {
  type SiteTemplate,
  getSiteTemplate,
  normalizeSiteTemplate,
  siteConfig,
} from '#/lib/site-config'
import { getGamePlatformCollectionPath } from '#/lib/platform-routes'
import { getLocalizedSeoLinks, getSeoOrigin } from '#/lib/seo'
import { buildNotFoundMeta, buildSeoMeta } from '#/lib/seo-meta'

const DEFAULT_HOME_REQUEST_SIZE = 24
const DEFAULT_HOME_RECOMMENDATION_POOL_SIZE = 100
const DEFAULT_HOME_PLATFORM_GAME_LIMIT = 20
const DEFAULT_HOME_PLATFORMS = [
  { query: 'Famicom', title: 'Famicom' },
  { query: 'Super Famicom', title: 'Super Famicom' },
  { query: 'Game Boy Advance', title: 'Game Boy Advance' },
  { query: 'Nintendo 64', title: 'Nintendo 64' },
  { query: 'Genesis', title: 'Sega Genesis' },
  { query: 'PlayStation 1', title: 'PlayStation 1' },
] as const
const homeFallbackItems = Array.from({ length: 8 }, (_, index) => index)

const DefaultHomeTemplate = lazyHomeTemplate(
  () => import('#/components/home/default-template'),
  'DefaultHomeTemplate',
)
const FeaturesHomeTemplate = lazyHomeTemplate(
  () => import('#/components/home/features-template'),
  'FeaturesHomeTemplate',
)
const PokiLikeHomeTemplate = lazyHomeTemplate(
  () => import('#/components/home/poki-like-template'),
  'PokiLikeHomeTemplate',
)
const SidenavHomeTemplate = lazyHomeTemplate(
  () => import('#/components/home/sidenav-template'),
  'SidenavHomeTemplate',
)
const TwoColumnHomeTemplate = lazyHomeTemplate(
  () => import('#/components/home/two-column-template'),
  'TwoColumnHomeTemplate',
)

const homeSearchKeys = new Set(['template', 'platform', 'category', 'sort'])
const homeSearchSorts: ReadonlyArray<GameSearchSort> = ['newest', 'popular', 'oldest', 'name_asc', 'likes']

type HomeSearch = {
  template?: SiteTemplate
  platform?: string
  category?: string
  sort?: GameSearchSort
}

function lazyHomeTemplate<
  Key extends string,
  Module extends Record<Key, ComponentType<HomeLoaderTemplateProps>>,
>(loadModule: () => Promise<Module>, exportName: Key) {
  return lazy(async () => ({
    default: (await loadModule())[exportName],
  }))
}

type HomeLoaderTemplateProps = Parameters<typeof DefaultHomeTemplateComponent>[0]

function validateHomeSearch(search: Record<string, unknown>): HomeSearch {
  return {
    template: normalizeSiteTemplate(search.template),
    platform: readHomeSearchValue(search.platform),
    category: readHomeSearchValue(search.category),
    sort: readHomeSearchSort(search.sort),
  }
}

function readHomeSearchValue(value: unknown) {
  if (typeof value !== 'string') {
    return undefined
  }

  const trimmed = value.trim()

  return trimmed ? trimmed.slice(0, 60) : undefined
}

function readHomeSearchSort(value: unknown) {
  const sort = typeof value === 'string' ? value : ''

  return homeSearchSorts.includes(sort as GameSearchSort)
    ? (sort as GameSearchSort)
    : undefined
}

function getHomeSearchValue(search: unknown, key: 'platform' | 'category') {
  if (!search || typeof search !== 'object') {
    return undefined
  }

  return readHomeSearchValue((search as Record<string, unknown>)[key])
}

function getHomeSearchSort(search: unknown) {
  if (!search || typeof search !== 'object') {
    return undefined
  }

  return readHomeSearchSort((search as Record<string, unknown>).sort)
}

// The features layout has no filter UI, so a filtered URL falls back to the
// default layout where the filter can actually be applied.
function resolveHomeTemplate(template: SiteTemplate, hasUrlFilter: boolean) {
  return template === 'features' && hasUrlFilter ? 'default' : template
}

// The platform collection page owns the content of a platform filter, so the
// filtered home page points its canonical URL at that page.
function getPlatformFilterPath(platform: string) {
  const path = getGamePlatformCollectionPath(platform, 'en')

  if (!path) {
    return undefined
  }

  return path.replace(/^\/en/, '') || '/'
}

function getSearchTemplate(search: unknown) {
  if (!search || typeof search !== 'object') {
    return undefined
  }

  return normalizeSiteTemplate((search as Record<string, unknown>).template)
}

function parseHomeSearchStr(searchStr: string) {
  const searchParams = new URLSearchParams(searchStr)
  const template = normalizeSiteTemplate(searchParams.get('template'))
  const hasOnlyAllowedParams = Array.from(searchParams.keys()).every((key) => homeSearchKeys.has(key))

  return {
    hasTemplateOnly: Boolean(template) && Array.from(searchParams.keys()).length === 1,
    hasOnlyAllowedParams,
    template,
  }
}

function isSimplifiedChineseLocaleAlias(value: string) {
  if (value === 'zh-CN') {
    return false
  }

  const normalized = value.toLowerCase()

  return normalized === 'zh-cn' || normalized === 'zh'
}

function getCanonicalChineseAliasHref(href: string) {
  if (href.startsWith('http://') || href.startsWith('https://')) {
    const url = new URL(href)

    return `${url.pathname}${url.search}${url.hash}`.replace(
      /^\/zh(?:-cn)?(?=\/|$)/i,
      '/zh-CN',
    )
  }

  return href.replace(/^\/zh(?:-cn)?(?=\/|$)/i, '/zh-CN')
}

function isRoutePlaceholderLocale(value: string) {
  return value === '$locale' || value.toLowerCase() === '%24locale'
}

function getCanonicalRoutePlaceholderHref(href: string) {
  if (href.startsWith('http://') || href.startsWith('https://')) {
    const url = new URL(href)

    return `${url.pathname}${url.search}${url.hash}`.replace(
      /^\/(?:\$|%24)locale(?=\/|$)/i,
      '/en',
    )
  }

  return href.replace(/^\/(?:\$|%24)locale(?=\/|$)/i, '/en')
}

export const Route = createFileRoute('/$locale')({
  validateSearch: validateHomeSearch,
  headers: ({ match }) =>
    getSearchTemplate(match.search)
      ? {
          'X-Robots-Tag': 'noindex, nofollow',
        }
      : undefined,
  beforeLoad: ({ location, params }) => {
    if (isRoutePlaceholderLocale(params.locale)) {
      throw redirect({
        href: getCanonicalRoutePlaceholderHref(location.href),
        replace: true,
        statusCode: 301,
      })
    }

    if (isSimplifiedChineseLocaleAlias(params.locale)) {
      throw redirect({
        href: getCanonicalChineseAliasHref(location.href),
        replace: true,
        statusCode: 301,
      })
    }

    if (!isSupportedLocale(params.locale)) {
      throw notFound({
        data: { locale: 'zh-CN' },
        headers: {
          'X-Robots-Tag': 'noindex, nofollow',
        },
      })
    }

    if (!location.searchStr || location.pathname !== `/${params.locale}`) {
      return undefined as never
    }

    const { hasOnlyAllowedParams, template } = parseHomeSearchStr(location.searchStr)

    if (!hasOnlyAllowedParams) {
      throw redirect({
        params: { locale: params.locale },
        replace: true,
        search: {
          template,
          platform: getHomeSearchValue(location.search, 'platform'),
          category: getHomeSearchValue(location.search, 'category'),
          sort: getHomeSearchSort(location.search),
        },
        statusCode: 301,
        to: '/$locale',
      })
    }

    return undefined as never
  },
  loaderDeps: ({ search }): HomeSearch => ({
    template: getSearchTemplate(search),
    platform: getHomeSearchValue(search, 'platform'),
    category: getHomeSearchValue(search, 'category'),
    sort: getHomeSearchSort(search),
  }),
  // This parent route also matches game and content pages.
  shouldReload: true,
  loader: async ({ deps, params, location }: { deps: HomeSearch; params: { locale: string }; location: { pathname: string } }): Promise<HomeLoaderData> => {
    if (location.pathname !== `/${params.locale}`) {
      return {
        ...emptyGameSearchResult(1, DEFAULT_HOME_REQUEST_SIZE),
        filterOptions: { platforms: [], categories: [] },
        latestBlogPosts: [],
        latestGames: [],
        layoutSeed: getPokiDailyLayoutSeed(),
        seoOrigin: await getSeoOrigin(),
      }
    }
    const locale = normalizeLocale(params.locale)
    const hasUrlFilter = Boolean(deps.platform || deps.category)
    const template = resolveHomeTemplate(
      getSiteTemplate(getSearchTemplate(deps)),
      hasUrlFilter,
    )

    if (template === 'features') {
      const [
        seoOrigin,
        newArrival,
        platformResults,
        filterOptions,
        latestBlogPosts,
      ] = await Promise.all([
        getSeoOrigin(),
        loadFeatureGames(locale, 'newest', FEATURE_NEW_ARRIVAL_LIMIT),
        loadFeaturePlatformGames(locale),
        loadGameFilterOptions(),
        loadLatestBlogPosts(),
      ])

      return {
        ...newArrival,
        featureSections: getFeatureSections({
          newArrival: newArrival.games,
          platformGames: platformResults,
        }),
        filterOptions,
        layoutSeed: getPokiDailyLayoutSeed(),
        latestBlogPosts,
        latestGames: newArrival.games,
        seoOrigin,
      }
    }

    const listLimit = hasUrlFilter
      ? DEFAULT_HOME_REQUEST_SIZE
      : template === 'default' ? DEFAULT_HOME_RECOMMENDATION_POOL_SIZE : getHomeRequestLimit(template)

    const [
      seoOrigin,
      result,
      latestGamesResult,
      platformResults,
      filterOptions,
      latestBlogPosts,
    ] = await Promise.all([
      getSeoOrigin(),
      searchGames({
        data: {
          query: '',
          limit: listLimit,
          locale,
          page: 1,
          platform: deps.platform,
          category: deps.category,
          sort: deps.sort ?? getHomeSort(template),
        },
      }).catch(() => emptyGameSearchResult(1, listLimit)),
      searchGames({
        data: {
          query: '',
          limit: template === 'default' ? DEFAULT_HOME_RECOMMENDATION_POOL_SIZE : 8,
          locale,
          page: 1,
          sort: 'newest',
        },
      }).catch(() => emptyGameSearchResult(1, 8)),
      template === 'default'
        ? loadDefaultHomePlatformGames(locale)
        : Promise.resolve([]),
      loadGameFilterOptions(),
      loadLatestBlogPosts(),
    ])

    const games = template === 'default'
      ? prioritizeClassicGames(result.games)
      : result.games

    return {
      ...result,
      featureSections: template === 'default'
        ? getDefaultHomePlatformSections(
            platformResults,
            games,
            latestGamesResult.games,
          )
        : [],
      games: toGameListPayloads(games),
      filterOptions,
      layoutSeed: getPokiDailyLayoutSeed(),
      latestBlogPosts,
      latestGames: toGameListPayloads(latestGamesResult.games),
      seoOrigin,
    }
  },
  head: ({ loaderData, params, match, matches }) => {
    const data = loaderData as unknown as HomeLoaderData | undefined
    const isSupported = isSupportedLocale(params.locale)
    const locale: Locale = isSupportedLocale(params.locale)
      ? params.locale
      : 'en'
    const meta = getI18n(locale).homeSeo
    const title = buildBrandedTitle(meta.title, siteConfig.SITE_NAME)
    const isTemplatePreview = Boolean(getSearchTemplate(match.search))
    const shouldRenderHomeSeo = isExactHomeHeadMatch(matches) && isSupported
    const filterPlatform = getHomeSearchValue(match.search, 'platform')
    const filterCategory = getHomeSearchValue(match.search, 'category')
    const filterSort = getHomeSearchSort(match.search)
    const hasUrlFilter = Boolean(filterPlatform || filterCategory || filterSort)
    const platformFilterPath = filterPlatform
      ? getPlatformFilterPath(filterPlatform)
      : undefined
    const seoPath = platformFilterPath ?? '/'
    const canonicalUrl = data?.seoOrigin
      ? `${data.seoOrigin}/${locale}${seoPath === '/' ? '' : seoPath}`
      : undefined

    // A child route that threw notFound() bubbles up to this route, which owns
    // the not-found boundary, so this route owns the head meta for the 404.
    if (!isSupported || match.status === 'notFound') {
      return {
        meta: buildNotFoundMeta(locale),
      }
    }

    return {
      links: shouldRenderHomeSeo && data?.seoOrigin
        ? [
            { rel: 'canonical', href: `${data.seoOrigin}/${locale}${seoPath === '/' ? '' : seoPath}` },
            // A preview page stays out of the index, so it joins no hreflang cluster.
            ...(isTemplatePreview
              ? []
              : getLocalizedSeoLinks({
                  locale,
                  origin: data.seoOrigin,
                  path: seoPath,
                }).filter((link) => link.rel !== 'canonical')),
          ]
        : undefined,
      meta: shouldRenderHomeSeo
        ? [
            ...buildSeoMeta({
              title,
              description: meta.description,
              keywords: meta.keywords,
              url: canonicalUrl,
              locale,
            }),
            ...(isTemplatePreview
              ? [{ name: 'robots', content: 'noindex,nofollow' }]
              : []),
            // A filtered home page repeats the home page content, so it stays
            // out of the index unless a collection page owns the content.
            ...(hasUrlFilter && !platformFilterPath
              ? [{ name: 'robots', content: 'noindex,follow' }]
              : []),
          ]
        : undefined,
      scripts: shouldRenderHomeSeo
        && !isTemplatePreview
        && !hasUrlFilter
        && canonicalUrl
        && data?.seoOrigin
        ? [
            {
              type: 'application/ld+json',
              children: serializeJsonLd(
                buildHomeStructuredData({
                  canonicalUrl,
                  description: meta.description,
                  faq: getHomeFaqs(locale),
                  locale,
                  origin: data.seoOrigin,
                  siteEmail: siteConfig.SITE_EMAIL,
                  siteName: siteConfig.SITE_NAME,
                  title,
                }),
              ),
            },
          ]
        : undefined,
    }
  },
  notFoundComponent: InvalidLocaleNotFound,
  component: LocalizedHomePage,
})

function InvalidLocaleNotFound() {
  const { locale: routeLocale } = Route.useParams()
  const locale = isSupportedLocale(routeLocale) ? routeLocale : 'en'
  const messages = getPageNotFoundMessages(locale)

  return (
    <SiteLayout locale={locale}>
      <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <img
          alt="POKOPIE"
          className="h-16 w-16 rounded-2xl object-contain"
          height="128"
          src="/logo-128.png"
          width="128"
        />
        <h1 className="mt-6 text-3xl font-semibold leading-tight">
          {messages.title}
        </h1>
        <p className="mt-4 text-base leading-7 text-base-content/70">
          {messages.description}
        </p>
        <Link className="btn btn-primary mt-8" params={{ locale }} to="/$locale">
          <i className="ri-home-5-line" />
          {messages.browse}
        </Link>
      </section>
    </SiteLayout>
  )
}

function isExactHomeHeadMatch(matches: Array<{ routeId: string }>) {
  return matches.at(-1)?.routeId === '/$locale'
}

function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

function LocalizedHomePage() {
  const { locale } = Route.useParams()
  const search = Route.useSearch()
  const template = getSearchTemplate(search)
  const initialResult = Route.useLoaderData() as HomeLoaderData
  const runSearch = useServerFn(searchGames)
  const navigate = useNavigate()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const isRoutePending = useRouterState({ select: (state) => state.status === 'pending' })
  const lang = normalizeLocale(locale)
  const urlPlatform = getHomeSearchValue(search, 'platform') ?? ''
  const urlCategory = getHomeSearchValue(search, 'category') ?? ''
  const urlSortParam = getHomeSearchSort(search)
  const hasUrlFilter = Boolean(urlPlatform || urlCategory)
  const currentTemplate = resolveHomeTemplate(getSiteTemplate(template), hasUrlFilter)
  const t = getI18n(lang).home
  const [result, setResult] = useState<GameSearchResult>(initialResult)
  const [query, setQuery] = useState('')
  const filters: Filters = {
    query,
    platform: urlPlatform,
    category: urlCategory,
    sort: urlSortParam ?? getHomeSort(currentTemplate),
  }
  const [isLoading, setIsLoading] = useState(false)
  const [hasLoadError, setHasLoadError] = useState(false)
  const requestGuardRef = useRef<LatestRequestGuard | null>(null)
  const lastRequestRef = useRef({ filters, page: 1 })

  if (!requestGuardRef.current) {
    requestGuardRef.current = new LatestRequestGuard()
  }

  useEffect(() => {
    requestGuardRef.current?.invalidate()
    setResult(initialResult)
    setIsLoading(false)
    setHasLoadError(false)

    return () => requestGuardRef.current?.invalidate()
  }, [currentTemplate, lang, initialResult])

  useEffect(() => {
    setQuery('')
  }, [currentTemplate, lang])

  const { games, pagination } = result
  const page = pagination.page
  const pages = Math.max(pagination.pages, 1)
  const isPokiLike = currentTemplate === 'poki-like'
  const isFeatures = currentTemplate === 'features'
  const templateProps = {
    filters,
    featureSections: initialResult.featureSections,
    filterOptions: initialResult.filterOptions,
    games,
    isLoading: isLoading || isRoutePending,
    lang,
    layoutSeed: initialResult.layoutSeed,
    latestBlogPosts: initialResult.latestBlogPosts,
    latestGames: initialResult.latestGames,
    onFilterChange: updateFilter,
    onLoadPage: (nextPage: number) => loadGames(filters, nextPage),
    onQueryChange: (nextQuery: string) => {
      setQuery(nextQuery)
    },
    onReset: resetFilters,
    onSearch: handleSearch,
    page,
    pages,
    pagination,
    t,
  }

  if (pathname !== `/${locale}`) {
    return <Outlet />
  }

  async function loadGames(nextFilters: Filters, nextPage: number) {
    const requestGuard = requestGuardRef.current

    if (!requestGuard) {
      return
    }

    trackEvent('game_search', { source: 'home', has_query: Number(Boolean(nextFilters.query.trim())), page: nextPage })
    const requestSequence = requestGuard.begin()
    lastRequestRef.current = { filters: nextFilters, page: nextPage }
    setIsLoading(true)
    setHasLoadError(false)

    try {
      const nextResult = await runSearch({
        data: {
          query: nextFilters.query,
          limit: currentTemplate === 'default' && !nextFilters.query.trim() && !nextFilters.platform && !nextFilters.category
            ? DEFAULT_HOME_RECOMMENDATION_POOL_SIZE
            : getHomeRequestLimit(currentTemplate),
          locale: lang,
          page: nextPage,
          platform: nextFilters.platform,
          category: nextFilters.category,
          sort: nextFilters.sort,
        },
      })

      if (requestGuard.isLatest(requestSequence)) {
        setResult(nextResult)
        trackEvent('game_search_results', { source: 'home', result_count: nextResult.pagination.total })
        if (nextResult.pagination.total === 0) trackEvent('game_search_empty', { source: 'home' })
      }
    } catch {
      if (requestGuard.isLatest(requestSequence)) {
        setHasLoadError(true)
        trackEvent('game_search_error', { source: 'home' })
      }
    } finally {
      if (requestGuard.isLatest(requestSequence)) {
        setIsLoading(false)
      }
    }
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    loadGames(filters, 1)
  }

  // The platform, category and sort filters live in the URL, so the page can
  // be shared and the server renders the filtered list. The search term stays
  // in the client because it has no page of its own.
  function updateFilter(key: keyof Filters, value: string) {
    if (key === 'query') {
      setQuery(value)
      return
    }

    navigate({
      to: '/$locale',
      params: { locale },
      replace: true,
      search: {
        template: search.template,
        platform: key === 'platform' ? value || undefined : search.platform,
        category: key === 'category' ? value || undefined : search.category,
        sort: key === 'sort' ? (value as GameSearchSort) || undefined : search.sort,
      },
    })
  }

  function resetFilters() {
    setQuery('')

    navigate({
      to: '/$locale',
      params: { locale },
      replace: true,
      search: { template: search.template },
    })
  }

  let content: ReactNode

  if (isPokiLike) {
    content = (
      <Suspense fallback={<HomeTemplateFallback label={t.loading} />}>
        <PokiLikeHomeTemplate {...templateProps} />
      </Suspense>
    )
  } else if (isFeatures) {
    content = (
      <Suspense fallback={<HomeTemplateFallback label={t.loading} />}>
        <FeaturesHomeTemplate {...templateProps} />
      </Suspense>
    )
  } else if (currentTemplate === 'sidenav') {
    content = (
      <Suspense fallback={<HomeTemplateFallback label={t.loading} />}>
        <SidenavHomeTemplate {...templateProps} />
      </Suspense>
    )
  } else if (currentTemplate === 'two-column') {
    content = (
      <SiteLayout locale={lang}>
        <Suspense fallback={<HomeTemplateFallback embedded label={t.loading} />}>
          <TwoColumnHomeTemplate {...templateProps} />
        </Suspense>
      </SiteLayout>
    )
  } else {
    content = (
      <SiteLayout locale={lang}>
        <Suspense fallback={<HomeTemplateFallback embedded label={t.loading} />}>
          <DefaultHomeTemplate {...templateProps} />
        </Suspense>
      </SiteLayout>
    )
  }

  return (
    <>
      {content}
      {hasLoadError ? (
        <div className="toast toast-top toast-center z-50">
          <div
            className="alert alert-error w-[calc(100vw-1rem)] max-w-md shadow-lg"
            role="alert"
          >
            <i className="ri-error-warning-line text-xl" />
            <span>{t.loadError}</span>
            <button
              className="btn btn-sm"
              onClick={() => {
                const lastRequest = lastRequestRef.current
                loadGames(lastRequest.filters, lastRequest.page)
              }}
              type="button"
            >
              {t.retry}
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}

function HomeTemplateFallback({
  embedded = false,
  label,
}: {
  embedded?: boolean
  label: string
}) {
  const content = (
    <div
      aria-busy="true"
      aria-live="polite"
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      role="status"
    >
      <div className="flex items-center gap-3 text-sm font-medium text-base-content/65">
        <span className="loading loading-spinner loading-sm" />
        {label}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {homeFallbackItems.map((item) => (
          <div className="overflow-hidden rounded-box border border-base-300" key={item}>
            <div className="skeleton aspect-[4/3] w-full rounded-none" />
            <div className="space-y-2 p-3">
              <div className="skeleton h-4 w-4/5" />
              <div className="skeleton h-3 w-2/5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return embedded ? (
    <section className="min-h-[60vh] bg-base-100 text-base-content">{content}</section>
  ) : (
    <main className="min-h-screen bg-base-100 text-base-content">{content}</main>
  )
}

async function loadLatestBlogPosts() {
  const result = await searchBlogPosts({
    data: {
      limit: HOME_BLOG_POST_LIMIT,
      page: 1,
    },
  }).catch(() => null)

  return result?.blogPosts ?? []
}

async function loadGameFilterOptions() {
  const result = await getGameFilterOptions().catch(() => null)

  return result ?? { platforms: [], categories: [] }
}

function getHomeRequestLimit(template = siteConfig.SITE_TEMPLATE) {
  if (template === 'poki-like') {
    return POKI_REQUEST_SIZE
  }

  if (template === 'features') {
    return FEATURE_SECTION_LIMIT
  }

  return DEFAULT_HOME_REQUEST_SIZE
}

function getHomeSort(template: SiteTemplate): GameSearchSort {
  return template === 'features' ? 'newest' : 'popular'
}

async function loadFeatureGames(
  locale: Locale,
  sort: GameSearchSort,
  limit = FEATURE_SECTION_LIMIT,
  platform = '',
) {
  return searchGames({
    data: {
      limit,
      locale,
      page: 1,
      platform,
      sort,
    },
  }).catch(() => emptyGameSearchResult(1, limit))
}

async function loadFeaturePlatformGames(locale: Locale) {
  return Promise.all(
    FEATURE_PLATFORMS.map(async (platform) => {
      const result = await loadFeatureGames(
        locale,
        'popular',
        FEATURE_PLATFORM_LIMIT,
        platform,
      )

      return {
        title: platform,
        games: result.games,
      }
    }),
  )
}

async function loadDefaultHomePlatformGames(locale: Locale) {
  return Promise.all(
    DEFAULT_HOME_PLATFORMS.map(async ({ query, title }) => {
      const result = await loadFeatureGames(
        locale,
        'popular',
        DEFAULT_HOME_PLATFORM_GAME_LIMIT,
        query,
      )

      return {
        title,
        games: result.games,
      }
    }),
  )
}

function getDefaultHomePlatformSections(
  platformResults: Array<{ games: Array<PublicGame>; title: string }>,
  popularGames: Array<PublicGame>,
  latestGames: Array<PublicGame>,
) {
  const seen = new Set(
    popularGames.slice(0, 12).map(getGameRouteId).filter(Boolean),
  )

  let latestAdded = 0

  latestGames.forEach((game) => {
    if (latestAdded >= 4) return
    const id = getGameRouteId(game)
    if (!id || seen.has(id)) return
    seen.add(id)
    latestAdded += 1
  })

  return platformResults
    .map((platform) => {
      const games = platform.games.filter((game) => {
        const id = getGameRouteId(game)

        if (!id || seen.has(id)) {
          return false
        }

        seen.add(id)
        return true
      }).slice(0, 8)

      return {
        games: toGameListPayloads(games),
        hasHeroCard: false,
        isSingleRow: true,
        title: platform.title,
      }
    })
    .filter((section) => section.games.length > 0)
}

function getGameRouteId(game: PublicGame) {
  return game.url_slug?.trim() || game._id?.trim() || ''
}

function emptyGameSearchResult(page: number, limit: number) {
  return {
    games: [],
    pagination: {
      total: 0,
      page,
      limit,
      pages: 0,
    },
  } satisfies GameSearchResult
}
