import { TemporaryPageLoadError } from '#/components/game-detail-load-error'
import { createFileRoute, notFound, redirect } from '@tanstack/react-router'

import { GameCollectionPage } from '#/components/game-collection-page'
import { isSupportedLocale } from '#/lib/i18n'
import { buildPlatformCollectionHead, getPlatformCollectionHeaders, validatePlatformCollectionPage, loadCollectionPage, parsePlatformCollectionPage } from '#/lib/platform-collection-route'
import { getPlatformCollectionKey } from '#/lib/platform-routes'

export const Route = createFileRoute('/$locale/$platform_/page/$page')({
  loader: async ({ params }) => {
    const locale = params.locale
    const page = parsePlatformCollectionPage(params.page)
    if (!isSupportedLocale(locale) || locale === 'en' || !page) {
      throw notFound()
    }
    if (!getPlatformCollectionKey(params.platform) && params.platform !== 'arcade-games') {
      throw notFound()
    }
    if (page === 1) {
      throw redirect({ href: `/${locale}/${params.platform}`, replace: true, statusCode: 301 })
    }
    const data = await loadCollectionPage({ locale, page, platform: params.platform })
    if (!data) throw notFound()
    validatePlatformCollectionPage(data, page)
    return data
  },
  head: ({ loaderData }) => {
    return loaderData
      ? buildPlatformCollectionHead(
          loaderData.collection,
          loaderData,
          loaderData.locale,
          loaderData.pagination.page,
        )
      : {}
  },
  headers: ({ loaderData }) => getPlatformCollectionHeaders(loaderData),
  component: LocalizedPaginatedPlatformGamesRoute,
})

function LocalizedPaginatedPlatformGamesRoute() {
  const { collection, games, locale, pagination, loadFailed } = Route.useLoaderData()
  if (loadFailed) return <TemporaryPageLoadError locale={locale} title={collection.page.heroTitle} />
  return (
    <GameCollectionPage
      config={collection.page}
      games={games}
      locale={locale}
      page={pagination.page}
      pages={pagination.pages}
      total={pagination.total}
    />
  )
}
