import type { PublicGame } from './ggemu'

const classicPlatforms = new Set([
  'arcade', 'famicom', 'nes', 'nintendoentertainmentsystem',
  'snes', 'supernintendo', 'superfamicom', 'supernintendoentertainmentsystem',
  'gba', 'gameboyadvance', 'gameboy', 'gameboycolor',
  'ps1', 'playstation', 'playstation1', 'n64', 'nintendo64',
  'segagenesis', 'genesis', 'megadrive', 'segamegadrive',
])

export function isClassicRetroGame(game: PublicGame) {
  if (game.is_gcoin_game === 1) return false
  const year = Number(game.released_year)
  if (!Number.isInteger(year) || year < 1970 || year > 2005) return false
  return [game.platform, game.platform_slug, game.platformSlug].some((platform) =>
    classicPlatforms.has(platform?.toLowerCase().replace(/[^a-z0-9]/g, '') ?? ''),
  )
}

// The titles that visitors look for by name lead the discovery grid. Without
// this list the classics order would push a famous browser title out of the
// first screen.
const priorityGameSlugs = [
  'contra-nes-1988',
  'vice-city-html5-2002',
  'plants-vs-zombies-hybrid-html5-2024',
]

// Preserve upstream popularity/date order within each group and retain every game.
export function prioritizeClassicGames(games: PublicGame[]) {
  const priority: PublicGame[] = []
  const classics: PublicGame[] = []
  const others: PublicGame[] = []
  for (const game of games) {
    const slug = game.url_slug?.trim().toLowerCase() ?? ''

    if (priorityGameSlugs.includes(slug)) {
      priority.push(game)
    } else {
      (isClassicRetroGame(game) ? classics : others).push(game)
    }
  }
  return [
    ...priority.sort((left, right) => getPriorityRank(left) - getPriorityRank(right)),
    ...classics,
    ...others,
  ]
}

function getPriorityRank(game: PublicGame) {
  const slug = game.url_slug?.trim().toLowerCase() ?? ''

  return priorityGameSlugs.indexOf(slug)
}
