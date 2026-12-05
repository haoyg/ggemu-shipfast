import type { PublicGame } from '#/lib/ggemu'

// Game detail pages that stay out of the index must not be linked from
// indexable surfaces, so those games open the browser player instead.
export function canOpenGameDetailPage(game: PublicGame) {
  return game.detail_page_indexable === true
}
