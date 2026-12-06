import { TemporaryPageLoadError } from '#/components/game-detail-load-error'
import { createFileRoute, notFound } from '@tanstack/react-router'

import { PlatformGamesPage } from '#/components/platform-games-page'
import {
  buildPlatformCollectionHead,
  loadCollectionPage,
  getPlatformCollectionHeaders,
} from '#/lib/platform-collection-route'
import { normalizeLocale } from '#/lib/i18n'
import { getPlatformCollectionKey } from '#/lib/platform-routes'

export const Route = createFileRoute('/$locale/$platform')({
  loader: async ({ params }) => {
    if (!['zh-CN', 'zh-TW', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'].includes(params.locale)) {
      throw notFound()
    }

    if (!getPlatformCollectionKey(params.platform)) {
      throw notFound()
    }

    const locale = normalizeLocale(params.locale)
    const data = await loadCollectionPage({ locale, page: 1, platform: params.platform })

    if (!data) throw notFound()

    return data
  },
  head: ({ loaderData }) =>
    loaderData
      ? buildPlatformCollectionHead(
          loaderData.collection,
          loaderData,
          loaderData.locale,
        )
      : {},
  headers: ({ loaderData }) => getPlatformCollectionHeaders(loaderData),
  component: LocalizedPlatformGamesRoute,
})

function LocalizedPlatformGamesRoute() {
  const { collection, games, locale, pagination, loadFailed } = Route.useLoaderData()
  if (loadFailed) return <TemporaryPageLoadError locale={locale} title={collection.page.heroTitle} />

  return (
    <PlatformGamesPage
      collection={collection}
      games={games}
      locale={locale}
      page={pagination.page}
      pages={pagination.pages}
      total={pagination.total}
    />
  )
}
