import type { Locale, PublicGame } from '#/lib/ggemu'
import { getEditorialGameRouteIds, getGameEditorial } from '#/lib/game-editorial'
import { getBingReviewedGameRouteIds, getGameMetaDescription, getGameSearchSeo, getGameSeoRouteIds } from '#/lib/game-seo-targets'
import { getReviewedChineseGameRouteIds } from '#/lib/game-name-aliases'
import { getClassicGameRouteIds, isClassicIndexableGame } from '#/lib/classic-game-index'
import { getCatalogGameRouteIds, isCatalogIndexableGame } from '#/lib/catalog-game-index'

const gameLocales = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const satisfies ReadonlyArray<Locale>

export function isIndexableGameDetail(game: PublicGame, locale: Locale) {
  return Boolean(
    getGameEditorial(game, locale) ||
    getGameSearchSeo(game, locale) ||
    getGameMetaDescription(game, locale) ||
    isClassicIndexableGame(game, locale) ||
    isCatalogIndexableGame(game, locale),
  )
}

export function getIndexableGameLocales(game: PublicGame) {
  return gameLocales.filter((locale) => isIndexableGameDetail(game, locale))
}

export function getIndexableGameRouteIds() {
  return Array.from(new Set([
    ...getEditorialGameRouteIds(),
    ...getGameSeoRouteIds(),
    ...getReviewedChineseGameRouteIds(),
    ...getBingReviewedGameRouteIds(),
    ...getClassicGameRouteIds(),
    ...getCatalogGameRouteIds(),
  ])).sort()
}

// The index decision ships with the game data so client components never load the editorial tables.
export function markIndexableGames(games: Array<PublicGame>, locale: Locale) {
  return games.map((game) => ({
    ...game,
    detail_page_indexable: isIndexableGameDetail(game, locale),
  }))
}
