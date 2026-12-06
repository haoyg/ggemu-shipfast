import type { GameCollectionPageConfig } from '#/components/game-collection-page'

export type PlatformCollectionKey =
  | 'gba'
  | 'n64'
  | 'nes'
  | 'segaGenesis'
  | 'snes'

/**
 * The copy and the routing information of one game collection. The server
 * builds it for the current locale and sends it to the browser with the
 * loader data, so the client never ships the copy of the other locales.
 */
export type CollectionRouteConfig = {
  breadcrumbName: string
  description: string
  page: GameCollectionPageConfig
  platform: string
  routePath: string
  schemaName: string
  title: string
}
