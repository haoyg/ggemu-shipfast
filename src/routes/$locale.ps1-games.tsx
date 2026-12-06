import { TemporaryPageLoadError } from '#/components/game-detail-load-error'
import { createFileRoute, notFound } from '@tanstack/react-router'

import { Ps1GamesPage } from '#/components/ps1-games-page'
import { normalizeLocale } from '#/lib/i18n'
import { buildPlatformCollectionHead, loadCollectionPage, getPlatformCollectionHeaders } from '#/lib/platform-collection-route'

export const Route = createFileRoute('/$locale/ps1-games')({
  loader: async ({ params }) => {
    if (!['zh-CN', 'zh-TW', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'].includes(params.locale)) throw notFound()
    const locale = normalizeLocale(params.locale)
    const data = await loadCollectionPage({ locale, page: 1, platform: 'ps1-games' })
    if (!data) throw notFound()
    return data
  },
  head: ({ loaderData }) => loaderData ? buildPlatformCollectionHead(loaderData.collection, loaderData, loaderData.locale) : {},
  headers: ({ loaderData }) => getPlatformCollectionHeaders(loaderData),
  component: LocalizedPs1GamesRoute,
})

function LocalizedPs1GamesRoute() {
  const { collection, games, locale, pagination, loadFailed } = Route.useLoaderData()
  if (loadFailed) return <TemporaryPageLoadError locale={locale} title={collection.page.heroTitle} />
  return <Ps1GamesPage collection={collection} games={games} locale={locale} total={pagination.total} />
}
