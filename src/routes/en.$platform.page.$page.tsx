import { TemporaryPageLoadError } from '#/components/game-detail-load-error'
import { createFileRoute, notFound, redirect } from '@tanstack/react-router'

import { PlatformGamesPage } from '#/components/platform-games-page'
import {
  buildPlatformCollectionHead,
  getPlatformCollectionHeaders,
  validatePlatformCollectionPage,
  loadCollectionPage,
  parsePlatformCollectionPage,
} from '#/lib/platform-collection-route'
import { getPlatformCollectionKey } from '#/lib/platform-routes'

export const Route = createFileRoute('/en/$platform/page/$page')({
  loader: async ({ params }) => {
    const page = parsePlatformCollectionPage(params.page)

    if (!isEnglishCollection(params.platform) || !page) {
      throw notFound()
    }

    if (page === 1) {
      throw redirect({ href: `/en/${params.platform}`, replace: true, statusCode: 301 })
    }

    const data = await loadCollectionPage({ locale: 'en', page, platform: params.platform })

    if (!data) {
      throw notFound()
    }

    validatePlatformCollectionPage(data, page)

    return data
  },
  head: ({ loaderData }) => {
    return loaderData
      ? buildPlatformCollectionHead(
          loaderData.collection,
          loaderData,
          'en',
          loaderData.pagination.page,
        )
      : {}
  },
  headers: ({ loaderData }) => getPlatformCollectionHeaders(loaderData),
  component: PaginatedPlatformGamesRoute,
})

function PaginatedPlatformGamesRoute() {
  const { collection, games, pagination, loadFailed } = Route.useLoaderData()

  if (loadFailed) return <TemporaryPageLoadError locale="en" title={collection.page.heroTitle} />

  return (
    <PlatformGamesPage
      collection={collection}
      games={games}
      page={pagination.page}
      pages={pagination.pages}
      total={pagination.total}
    />
  )
}

function isEnglishCollection(platform: string) {
  return (
    Boolean(getPlatformCollectionKey(platform)) ||
    platform === 'arcade-games' ||
    platform === 'ps1-games'
  )
}
