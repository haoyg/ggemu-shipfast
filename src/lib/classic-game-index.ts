import type { Locale, PublicGame } from '#/lib/ggemu'

// The upstream catalog holds well known classics whose detail page already
// shows the real description of the game. They are worth indexing, while the
// rest of the catalog stays out of the index because it has no reviewed copy.
const classicGameRouteIds = [
  // NES
  'super-mario-bros-nes-1985',
  'circus-charlie-nes-1984',
  'yie-ar-kung-fu-nes-1985',
  'bomberman-nes-1985',
  'championship-lode-runner-nes-1985',
  'nekketsu-kakutou-densetsu-nes-1992',
  'super-contra-nes-1988',
  'double-dragon-iii-the-sacred-stones-nes-1991',
  // SNES
  'super-mario-world-snes-1990',
  'super-mario-kart-snes-1992',
  'super-mario-all-stars-snes-1993',
  'super-luigi-land-snes',
  'megaman-x-snes-1993',
  'final-fight-3-snes-1992',
  'contra-iii-the-alien-wars-snes-1992',
  'international-superstar-soccer-snes-1995',
  // Game Boy Advance
  'initial-d-another-stage-gba-2003',
  'initial-d-another-stage-cn-gba-2002',
  'double-dragon-advance-gba-2003',
  'the-legend-of-zelda-the-minish-cap-gba-2004',
  'sims-2-gba-2005',
  // Nintendo 64
  'super-mario-64-n64-1996',
  'mario-kart-64-n64-1996',
  'the-legend-of-zelda-ocarina-of-time-n64-1998',
  'the-legend-of-zelda-majora-s-mask-n64-2000',
  'nba-jam-2000-n64-1999',
  'worms-armageddon-n64-1999',
  'resident-evil-2-n64-1985',
  // PlayStation
  'grand-theft-auto-ps1-1997',
  'grand-theft-auto-2-ps1-1999',
  'grand-theft-auto-london-1969-ps1-1999',
  'tekken-3-ps1-1997',
  'initial-d-ps1-1998',
  'winning-eleven-4-ps1-1999',
  'fifa-2000-major-league-soccer-ps1-1999',
  'resident-evil-3-nemesis-ps1-1999',
  'spider-man-ps1-2000',
  'jojo-s-bizarre-adventure-ps1-1998',
  // Nintendo DS
  'grand-theft-auto-chinatown-wars-nds-2009',
  // Arcade
  'the-king-of-fighters-97-arcade-1997',
  'the-king-of-fighters-98-arcade-1998',
  'the-king-of-fighters-2002-arcade-2002',
  'metal-slug-arcade-1996',
  'metal-slug-x-arcade-1999',
  'contra-1987-arcade-1987',
  'snow-bros-arcade-1990',
  'cadillacs-and-dinosaurs-arcade-1993',
  'knights-of-valour-plus-arcade-1999',
  // Sega Genesis
  'streets-of-rage-genesis-1991',
  'streets-of-rage-2-genesis-1992',
  'streets-of-rage-3-genesis-1994',
  'contra-hard-corps-genesis-1994',
  'golden-axe-ii-genesis-1991',
  'jurassic-park-genesis-1993',
] as const

// The English page carries the upstream description of the game. The Chinese
// pages keep their own copy, the other locales stay out of the index until
// they have a reviewed description of their own.
const classicGameLocales = ['en', 'zh-CN', 'zh-TW'] as const satisfies ReadonlyArray<Locale>

export function getClassicGameRouteIds() {
  return [...classicGameRouteIds]
}

export function isClassicGameRouteId(routeId: string) {
  return classicGameRouteIds.includes(routeId.trim().toLowerCase() as (typeof classicGameRouteIds)[number])
}

export function isClassicIndexableGame(game: PublicGame, locale: Locale) {
  if (!classicGameLocales.includes(locale as (typeof classicGameLocales)[number])) {
    return false
  }

  const routeId = game.url_slug?.trim().toLowerCase() ?? ''

  return isClassicGameRouteId(routeId) || isClassicGameRouteId(game._id?.trim().toLowerCase() ?? '')
}
