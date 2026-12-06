import type { PublicGame } from '#/lib/ggemu'

// The home page renders a cover, a title and a few facts per game, so the long
// upstream copy is dropped before the games are serialized into the page. The
// full copy stays available on the game detail page.
export function toGameListPayload(game: PublicGame): PublicGame {
  return {
    _id: game._id,
    categories: game.categories,
    detail_page_indexable: game.detail_page_indexable,
    game_cover: game.game_cover,
    game_video: game.game_video,
    is_gcoin_game: game.is_gcoin_game,
    name: game.name,
    platform: game.platform,
    platform_slug: game.platform_slug,
    released_year: game.released_year,
    url_slug: game.url_slug,
  }
}

export function toGameListPayloads(games: Array<PublicGame>) {
  return games.map(toGameListPayload)
}
