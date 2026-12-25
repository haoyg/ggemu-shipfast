import type { Locale } from '#/lib/ggemu'
import type { PlatformCollectionKey } from '#/lib/collections/types'

import { getCanonicalPlatformName } from '#/lib/platform-aliases'

const platformCollectionKeys: Record<string, PlatformCollectionKey> = {
  'flash-games': 'flash',
  'game-boy-games': 'gameBoy',
  'gba-games': 'gba',
  'html5-games': 'html5',
  'n64-games': 'n64',
  'nds-games': 'nds',
  'nes-games': 'nes',
  'sega-genesis-games': 'segaGenesis',
  'snes-games': 'snes',
}

export function getPlatformCollectionKey(slug: string) {
  return platformCollectionKeys[slug]
}

const localizedCollectionPaths = new Set([
  '/en/game-boy-games',
  '/en/gba-games',
  '/en/n64-games',
  '/en/nes-games',
  '/en/sega-genesis-games',
  '/en/snes-games',
  '/en/arcade-games',
  '/en/ps1-games',
  '/en/html5-games',
  '/en/flash-games',
  '/en/nds-games',
])

export function getPlatformCollectionPath(path: string, locale: Locale) {
  if (locale === 'en' || !localizedCollectionPaths.has(path)) {
    return path
  }

  return `/${locale}${path.replace(/^\/en/, '')}`
}

const gamePlatformCollectionPaths: Record<string, string> = {
  arcade: '/en/arcade-games',
  famicom: '/en/nes-games',
  flash: '/en/flash-games',
  gba: '/en/gba-games',
  genesis: '/en/sega-genesis-games',
  'game boy': '/en/game-boy-games',
  'game boy advance': '/en/gba-games',
  'game boy color': '/en/game-boy-games',
  html5: '/en/html5-games',
  'mega drive': '/en/sega-genesis-games',
  n64: '/en/n64-games',
  nds: '/en/nds-games',
  nes: '/en/nes-games',
  'nintendo 64': '/en/n64-games',
  'nintendo ds': '/en/nds-games',
  'nintendo entertainment system': '/en/nes-games',
  playstation: '/en/ps1-games',
  'playstation 1': '/en/ps1-games',
  ps1: '/en/ps1-games',
  'sega genesis': '/en/sega-genesis-games',
  snes: '/en/snes-games',
  'super famicom': '/en/snes-games',
  'super nintendo': '/en/snes-games',
}

export function getGamePlatformCollectionPath(
  platform: string | undefined,
  locale: Locale,
) {
  const name = platform?.trim() ?? ''
  const path = gamePlatformCollectionPaths[name.toLowerCase()]
    ?? gamePlatformCollectionPaths[getCanonicalPlatformName(name).toLowerCase()]

  return path ? getPlatformCollectionPath(path, locale) : undefined
}
