import { TemporaryPageLoadError } from '#/components/game-detail-load-error'
import { createFileRoute, notFound } from '@tanstack/react-router'

import { Ps1GamesPage } from '#/components/ps1-games-page'
import {
  buildPlatformCollectionHead,
  loadCollectionPage,
  getPlatformCollectionHeaders,
} from '#/lib/platform-collection-route'

export const Route = createFileRoute('/en/ps1-games')({
  loader: async () => {
    const data = await loadCollectionPage({ locale: 'en', page: 1, platform: 'ps1-games' })

    if (!data) throw notFound()

    return data
  },
  head: ({ loaderData }) =>
    loaderData ? buildPlatformCollectionHead(loaderData.collection, loaderData, 'en') : {},
  headers: ({ loaderData }) => getPlatformCollectionHeaders(loaderData),
  component: Ps1GamesRoute,
})

function Ps1GamesRoute() {
  const { collection, games, pagination, loadFailed } = Route.useLoaderData()

  if (loadFailed) return <TemporaryPageLoadError locale="en" title={collection.page.heroTitle} />

  return <Ps1GamesPage collection={collection} games={games} page={1} pages={pagination.pages} total={pagination.total} />
}
