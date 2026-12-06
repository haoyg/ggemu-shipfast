import { GameCollectionPage } from '#/components/game-collection-page'
import type { Locale, PublicGame } from '#/lib/ggemu'
import type { CollectionRouteConfig } from '#/lib/collections/types'

export function Ps1GamesPage({
  collection,
  games,
  total,
  locale = 'en',
  page = 1,
  pages = 1,
}: {
  collection: CollectionRouteConfig
  games: Array<PublicGame>
  total: number
  locale?: Locale
  page?: number
  pages?: number
}) {
  return (
    <GameCollectionPage
      config={collection.page}
      games={games}
      locale={locale}
      page={page}
      pages={pages}
      total={total}
    />
  )
}
