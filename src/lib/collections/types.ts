import type { GameCollectionPageConfig } from '#/components/game-collection-page'

export type PlatformCollectionKey =
  | 'flash'
  | 'gameBoy'
  | 'gba'
  | 'html5'
  | 'n64'
  | 'nds'
  | 'nes'
  | 'segaGenesis'
  | 'snes'

/**
 * The copy of one collection in one language. The fields that a language does
 * not translate keep the English text of the collection.
 */
export type PlatformCollectionCopy = {
  articleParagraphs?: ReadonlyArray<string>
  articleTitle?: string
  breadcrumbName: string
  coverAlt: string
  ctaLabel: string
  description: string
  featuredLabel: string
  heroDescription: string
  heroTitle: string
  libraryDescription: string
  libraryTitle: string
  schemaName: string
  title: string
  unavailableMessage: string
}

/**
 * The copy of a collection in one language that writes every part of the page
 * for itself. A collection that shares the rest of the site text with the
 * other collections needs this, because the article, the benefits and the
 * questions have to be its own.
 */
export type PlatformCollectionPageCopy = PlatformCollectionCopy &
  Pick<GameCollectionPageConfig, 'benefits' | 'genresTitle' | 'genres' | 'faqs'>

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
