import { GameCollectionPage } from '#/components/game-collection-page'
import type { Locale, PublicGame } from '#/lib/ggemu'
import type { CollectionRouteConfig } from '#/lib/collections/types'

export function PlatformGamesPage({
  collection,
  games,
  locale = 'en',
  page = 1,
  pages = 1,
  total,
}: {
  collection: CollectionRouteConfig
  games: Array<PublicGame>
  locale?: Locale
  page?: number
  pages?: number
  total: number
}) {
  const secondaryCta = locale === 'zh-CN' && collection.platform === 'Famicom' && page === 1
    ? { href: '/zh-CN/games/contra-nes-1988', label: '玩魂斗罗（NES 版）' }
    : collection.page.secondaryCta

  return (
    <GameCollectionPage
      config={{ ...collection.page, secondaryCta }}
      games={games}
      locale={locale}
      page={page}
      pages={pages}
      total={total}
    />
  )
}
