// Platform artwork lives in `public/platform-icons`. Upstream and local catalogs
// use several names for the same hardware, so every known alias is normalized
// to one of the shipped icon files to avoid broken images.
const platformIconSlugs: Record<string, string> = {
  arcade: 'arcade',
  '街机': 'arcade',
  '街機': 'arcade',
  'アーケード': 'arcade',
  '아케이드': 'arcade',
  famicom: 'nes',
  'famicom / nes': 'nes',
  nes: 'nes',
  'nintendo entertainment system': 'nes',
  snes: 'snes',
  'super famicom': 'snes',
  'super nintendo': 'snes',
  'super nintendo entertainment system': 'snes',
  gba: 'gba',
  'game boy advance': 'gba',
  'game-boy-advance': 'gba',
  n64: 'n64',
  'nintendo 64': 'n64',
  ps1: 'ps1',
  playstation: 'ps1',
  'playstation 1': 'ps1',
  'playstation-1': 'ps1',
  genesis: 'genesis',
  'sega genesis': 'genesis',
}

export function getPlatformIconSlug(platform: string): string | undefined {
  return platformIconSlugs[platform.trim().toLowerCase()]
}

export function getPlatformArtwork(platform: string): string | undefined {
  const slug = getPlatformIconSlug(platform)

  return slug ? `/platform-icons/${slug}.webp` : undefined
}

// Arcade is spelled differently in every locale, so the shared list keeps the
// arcade tile styling in sync with the arcade artwork.
const arcadePlatformNames = new Set([
  'arcade',
  '街机',
  '街機',
  'アーケード',
  '아케이드',
])

export function isArcadePlatform(platform: string) {
  return arcadePlatformNames.has(platform.trim().toLowerCase())
}
