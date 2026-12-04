import { notFound } from '@tanstack/react-router'
import { temporaryGameDetailHeaders } from '#/lib/game-detail-request'
import { searchGames } from '#/lib/ggemu'
import type { Locale, PublicGame } from '#/lib/ggemu'
import type { GameCollectionPageConfig } from '#/components/game-collection-page'
import { getSeoLinksFromCanonical, getSeoOrigin } from '#/lib/seo'
import { siteConfig } from '#/lib/site-config'
import { getPlatformCollectionKey } from '#/lib/platform-routes'

export const PLATFORM_COLLECTION_PAGE_SIZE = 48

export type PlatformCollectionLoaderData = {
  games: Array<PublicGame>
  loadFailed?: boolean
  origin: string
  pagination: {
    limit: number
    page: number
    pages: number
    total: number
  }
}

export type CollectionRouteConfig = {
  breadcrumbName: string
  description: string
  page: GameCollectionPageConfig
  platform: string
  routePath: string
  schemaName: string
  title: string
}

export async function loadPlatformCollection(
  collection: CollectionRouteConfig,
  locale: Locale = 'en',
  page = 1,
): Promise<PlatformCollectionLoaderData> {
  const [origin, result] = await Promise.all([
    getSeoOrigin(),
    searchGames({
      data: {
        limit: PLATFORM_COLLECTION_PAGE_SIZE,
        locale,
        page,
        platform: collection.platform,
        sort: 'popular',
      },
    }).catch(() => null),
  ])

  return result
    ? { origin, ...result }
    : {
        games: [],
        loadFailed: true,
        origin,
        pagination: {
          limit: PLATFORM_COLLECTION_PAGE_SIZE,
          page,
          pages: 0,
          total: 0,
        },
      }
}

export function validatePlatformCollectionPage(data: PlatformCollectionLoaderData, page: number) {
  if (!data.loadFailed && data.pagination.pages < page) throw notFound()
  return data
}

export function getPlatformCollectionHeaders(data: PlatformCollectionLoaderData | undefined) {
  return data?.loadFailed ? temporaryGameDetailHeaders : {}
}

export function buildPlatformCollectionHead(
  collection: CollectionRouteConfig,
  loaderData: PlatformCollectionLoaderData | undefined,
  locale: Locale = 'en',
  page = 1,
) {
  const pagePath = getPlatformCollectionPagePath(collection.routePath, page)
  const canonicalUrl = `${loaderData?.origin ?? ''}${pagePath}`
  const pageLabel = locale === 'fr' ? `Page ${page}` : locale === 'de' ? `Seite ${page}` : locale === 'zh-CN' ? `第 ${page} 页` : `${locale === 'es' || locale === 'pt' ? 'Página' : 'Page'} ${page}`
  const platformSlug = collection.routePath.split('/')[2]
  const hasPaginationRoute = locale === 'en' || platformSlug === 'arcade-games' || Boolean(getPlatformCollectionKey(platformSlug))
  const title = page > 1
    ? `${collection.page.heroTitle} – ${pageLabel} | POKOPIE`
    : collection.title
  const gameNames = page > 1 && (locale === 'zh-CN' || locale === 'en')
    ? loaderData?.games
        .map((game) => game.name?.trim())
        .filter((name): name is string => Boolean(name && name.length <= 40))
        .slice(0, 2)
    : undefined
  const joinedGameNames = gameNames?.join('、') ?? ''
  const chineseGameNames = joinedGameNames.length <= 45 ? joinedGameNames : gameNames?.[0]
  const chinesePageDetails = platformSlug === 'arcade-games'
    ? '浏览格斗、射击、益智、赛车和平台类街机游戏，打开详情查看玩法、投币、开始与操作按键，确认当前设备是否支持后再启动浏览器播放器。长时间游玩前建议测试存档、读取和主要动作键，避免因版本、设备或浏览器差异影响进度。'
    : '打开游戏详情查看玩法、版本和按键说明，确认键盘、手柄及设备支持，再从详情页启动支持的浏览器版本。长时间游玩前建议测试存档、读取和主要动作键，避免因版本、设备或浏览器差异影响进度。'
  const pageDescription = page > 1
    ? `${collection.description} ${locale === 'zh-CN' ? `第 ${page} / ${loaderData?.pagination.pages ?? page} 页。` : locale === 'es' || locale === 'pt' ? `Página ${page} de ${loaderData?.pagination.pages ?? page}.` : `Page ${page} of ${loaderData?.pagination.pages ?? page}.`}`
    : collection.description
  const initialDescription = gameNames?.length
    ? locale === 'zh-CN'
      ? `${collection.breadcrumbName}目录第 ${page} 页。本页收录 ${chineseGameNames} 等作品。${chinesePageDetails}`
      : `Browse page ${page} of ${collection.breadcrumbName} on POKOPIE, including ${gameNames.join(' and ')}. Check controls, device compatibility and browser play options on each game page.`
    : pageDescription
  const description = locale === 'zh-CN' && page > 1 && initialDescription.length < 145
    ? `${initialDescription}${initialDescription.length < 130
      ? '也可比较同平台作品，选择适合当前设备和游玩时长的游戏。'
      : '并继续比较同平台作品。'}`
    : initialDescription
  const links = loaderData?.origin
    ? [
        ...getSeoLinksFromCanonical(canonicalUrl, page > 1 ? [locale] : ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it']),
        ...(hasPaginationRoute && page > 1
          ? [{ rel: 'prev', href: `${loaderData.origin}${getPlatformCollectionPagePath(collection.routePath, page - 1)}` }]
          : []),
        ...(hasPaginationRoute && loaderData.pagination.pages > page
          ? [{ rel: 'next', href: `${loaderData.origin}${getPlatformCollectionPagePath(collection.routePath, page + 1)}` }]
          : []),
      ]
    : undefined

  return {
    links,
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: canonicalUrl },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
    ],
    scripts: loaderData?.origin && !loaderData.loadFailed
      ? buildStructuredDataScripts(collection, canonicalUrl, loaderData, locale, page)
      : undefined,
  }
}

export function getPlatformCollectionPagePath(routePath: string, page: number) {
  return page > 1 ? `${routePath}/page/${page}` : routePath
}

export function parsePlatformCollectionPage(value: string) {
  if (!/^[1-9]\d*$/.test(value)) {
    return null
  }

  const page = Number(value)
  return Number.isSafeInteger(page) ? page : null
}

function buildStructuredDataScripts(
  collection: CollectionRouteConfig,
  canonicalUrl: string,
  loaderData: PlatformCollectionLoaderData,
  locale: Locale,
  page: number,
) {
  const origin = new URL(canonicalUrl).origin
  const itemList = loaderData.games.map((game, index) => ({
    '@type': 'ListItem',
    position: (page - 1) * loaderData.pagination.limit + index + 1,
    url: `${origin}/${locale}/games/${encodeURIComponent(game.url_slug || game._id || '')}`,
    name: game.name,
  }))

  return [
    {
      type: 'application/ld+json',
      children: serializeJsonLd({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: page > 1 ? `${collection.schemaName} – Page ${page}` : collection.schemaName,
        description: page > 1 ? `${collection.description} Page ${page}.` : collection.description,
        url: canonicalUrl,
        isPartOf: {
          '@type': 'WebSite',
          name: siteConfig.SITE_NAME,
          url: origin,
        },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: itemList.length,
          itemListElement: itemList,
        },
      }),
    },
    {
      type: 'application/ld+json',
      children: serializeJsonLd({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${origin}/${locale}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: page > 1 ? `${collection.breadcrumbName} – Page ${page}` : collection.breadcrumbName,
            item: canonicalUrl,
          },
        ],
      }),
    },
    {
      type: 'application/ld+json',
      children: serializeJsonLd({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: collection.page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      }),
    },
  ]
}

function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
