import { TemporaryPageLoadError } from '#/components/game-detail-load-error'
import { createFileRoute, notFound } from '@tanstack/react-router'

import { ArcadeGamesPage } from '#/components/arcade-games-page'
import {
  buildPlatformCollectionHead,
  loadCollectionPage,
  getPlatformCollectionHeaders,
} from '#/lib/platform-collection-route'

export const Route = createFileRoute('/en/arcade-games')({
  loader: async () => {
    const data = await loadCollectionPage({ locale: 'en', page: 1, platform: 'arcade-games' })

    if (!data) throw notFound()

    return data
  },
  head: ({ loaderData }) =>
    loaderData ? buildPlatformCollectionHead(loaderData.collection, loaderData, 'en') : {},
  headers: ({ loaderData }) => getPlatformCollectionHeaders(loaderData),
  component: ArcadeGamesRoute,
})

function ArcadeGamesRoute() {
  const { collection, games, pagination, loadFailed } = Route.useLoaderData()

  if (loadFailed) return <TemporaryPageLoadError locale="en" title={collection.page.heroTitle} />

  return <ArcadeGamesPage collection={collection} games={games} page={1} pages={pagination.pages} total={pagination.total} />
}
