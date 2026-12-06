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

  return result
    ? { collection, locale: request.locale, origin, ...result }
    : {
        collection,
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
