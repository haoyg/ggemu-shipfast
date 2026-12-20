import { TemporaryPageLoadError } from '#/components/game-detail-load-error'
import { createFileRoute, notFound } from '@tanstack/react-router'

import { PlatformGamesPage } from '#/components/platform-games-page'
import {
  buildPlatformCollectionHead,
  loadCollectionPage,
  getPlatformCollectionHeaders,
} from '#/lib/platform-collection-route'

export const Route = createFileRoute('/en/flash-games')({
  loader: async () => {
    const data = await loadCollectionPage({ locale: 'en', page: 1, platform: 'flash-games' })

    if (!data) throw notFound()

    return data
  },
  head: ({ loaderData }) =>
    loaderData ? buildPlatformCollectionHead(loaderData.collection, loaderData, 'en') : {},
  headers: ({ loaderData }) => getPlatformCollectionHeaders(loaderData),
  component: FlashGamesRoute,
})

function FlashGamesRoute() {
  const { collection, games, pagination, loadFailed } = Route.useLoaderData()

  if (loadFailed) return <TemporaryPageLoadError locale="en" title={collection.page.heroTitle} />

  return <PlatformGamesPage collection={collection} games={games} page={1} pages={pagination.pages} total={pagination.total} />
}
