import { TemporaryPageLoadError } from '#/components/game-detail-load-error'
import { createFileRoute, notFound } from '@tanstack/react-router'

import { ArcadeGamesPage } from '#/components/arcade-games-page'
import { normalizeLocale } from '#/lib/i18n'
import { buildPlatformCollectionHead, loadCollectionPage, getPlatformCollectionHeaders } from '#/lib/platform-collection-route'

export const Route = createFileRoute('/$locale/arcade-games')({
  loader: async ({ params }) => {
    if (!['zh-CN', 'zh-TW', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'].includes(params.locale)) throw notFound()
    const locale = normalizeLocale(params.locale)
    const data = await loadCollectionPage({ locale, page: 1, platform: 'arcade-games' })
    if (!data) throw notFound()
    return data
  },
  head: ({ loaderData }) => loaderData ? buildPlatformCollectionHead(loaderData.collection, loaderData, loaderData.locale) : {},
  headers: ({ loaderData }) => getPlatformCollectionHeaders(loaderData),
  component: LocalizedArcadeGamesRoute,
})

function LocalizedArcadeGamesRoute() {
  const { collection, games, locale, pagination, loadFailed } = Route.useLoaderData()
  if (loadFailed) return <TemporaryPageLoadError locale={locale} title={collection.page.heroTitle} />
  return <ArcadeGamesPage collection={collection} games={games} locale={locale} page={pagination.page} pages={pagination.pages} total={pagination.total} />
}
