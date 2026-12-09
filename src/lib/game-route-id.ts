import type { PublicGame } from '#/lib/ggemu'

const objectIdPattern = /^[0-9a-f]{24}$/i

/**
 * The upstream catalog holds a few games without an address of their own, and
 * it holds some of them twice. Every one of them gets the address that the
 * rest of the catalog uses, so the page of a game keeps the same address and
 * the search engines never see two pages for one game.
 */
const canonicalGameRouteOverrides: Readonly<Record<string, string>> = {
  '69cc9932a1f847282b35b6a5': 'super-mario-64-n64-1996',
  '69d19027eb21396d61959413': 'crash-bandicoot-ps1-1996',
  '69cda6d55d5e184df7111a2f': 'naruto-konoha-ninpouchou-wsc-2001',
  '69d19a43eb21396d6195a021': 'new-super-mario-bros-nds-2006',
  '69db25ef2a69d0f598a603a4': 'animal-crossing-wild-world-nds-2005',
  '69d19a48eb21396d6195a03c': 'animal-crossing-wild-world-nds-2005',
  '69d19a73eb21396d6195a11a': 'spider-man-2-nds-2004',
  '69d19a78eb21396d6195a12f': 'spider-man-2-nds-2004',
  '69d1907ceb21396d619595c0': 'tom-and-jerry-in-house-trap-ps1-2000',
  '69d1906ceb21396d61959572': 'tom-and-jerry-in-house-trap-ps1-2000',
  '69d18cdeeb21396d61959388': 'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003',
  '69cda7245d5e184df7111a7e': 'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003',
  '69d18aa1eb21396d61959324': 'double-dragon-v-the-shadow-falls-jaguar-1994',
  '69cda9525d5e184df7111ffb': 'double-dragon-v-the-shadow-falls-jaguar-1994',
  '69ce584082fc0d493a9f6754': 'from-tv-animation-slam-dunk-2-snes-1995',
  '69ce5a7382fc0d493a9f67a9': 'from-tv-animation-slam-dunk-2-snes-1995',
}

// The upstream feed keeps several records of one game, and the first record
// of a game serves the page of that game.
const upstreamGameRouteOverrides = Object.entries(canonicalGameRouteOverrides).reduce<Record<string, string>>(
  (overrides, [id, routeId]) => {
    if (!overrides[routeId]) {
      overrides[routeId] = id
    }

    return overrides
  },
  {},
)

export function getCanonicalGameRouteId(game: PublicGame) {
  const id = game._id?.trim() ?? ''

  return canonicalGameRouteOverrides[id]
    || game.url_slug?.trim()
    || id
}

/**
 * The upstream renamed a catalog entry, so the address that the site already
 * published has to lead to the new one. The old address answers with a
 * permanent redirect to the page that carries the reviewed copy.
 */
const renamedGameRouteIds: Readonly<Record<string, string>> = {
  'naruto-rpg-gba-2003': 'naruto-rpg-cn-gba-2003',
}

export function getUpstreamGameRouteId(routeId: string) {
  return upstreamGameRouteOverrides[routeId] || renamedGameRouteIds[routeId] || routeId
}

export function isSitemapGameRouteId(routeId: string) {
  return Boolean(routeId) && !objectIdPattern.test(routeId)
}
