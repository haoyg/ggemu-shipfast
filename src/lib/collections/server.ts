import { createServerFn } from '@tanstack/react-start'

import type { Locale } from '#/lib/ggemu'

import { searchGames } from '#/lib/ggemu'
import { getSeoOrigin } from '#/lib/seo'

export const PLATFORM_COLLECTION_PAGE_SIZE = 48

export type CollectionPageRequest = {
  locale: Locale
  page: number
  platform: string
}

/**
 * Loads one collection page. The copy of the collection is read on the server,
 * so the browser bundle stays free of the copy of every locale.
 */
export async function loadCollectionPageData(request: CollectionPageRequest) {
  const { getCollectionCopy } = await import('#/lib/collections/copy')
  const collection = getCollectionCopy(request.platform, request.locale)

  if (!collection) return null

  const [origin, result] = await Promise.all([
    getSeoOrigin(),
    searchGames({
      data: {
        limit: PLATFORM_COLLECTION_PAGE_SIZE,
        locale: request.locale,
        page: request.page,
        platform: collection.platform,
        sort: 'popular',
      },
    }).catch(() => null),
  ])

  // The guide of the platform is written in every language, so the page can
  // point at the copy of the language of the page.
  const { getCollectionRelatedGuide } = await import('#/lib/guides/related-guide')
  const relatedGuide = await getCollectionRelatedGuide(collection.platform, request.locale)
  const page = relatedGuide
    ? { ...collection.page, relatedGuide }
    : collection.page

  return result
    ? { collection: { ...collection, page }, locale: request.locale, origin, ...result }
    : {
        collection: { ...collection, page },
        locale: request.locale,
        games: [],
        loadFailed: true,
        origin,
        pagination: {
          limit: PLATFORM_COLLECTION_PAGE_SIZE,
          page: request.page,
          pages: 0,
          total: 0,
        },
      }
}

export const getCollectionPageData = createServerFn({ method: 'GET' })
  .validator((payload: CollectionPageRequest) => ({
    locale: payload.locale,
    page: payload.page,
    platform: payload.platform,
  }))
  .handler(async ({ data }) => loadCollectionPageData(data))
