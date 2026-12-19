// Upstream GGEMU only recognizes a fixed set of platform names, while the
// local catalog and the UI use several spellings for the same hardware.
// Every known alias is normalized to the upstream name so platform filters
// return real results instead of an empty list.
const canonicalPlatformNames: Record<string, string> = {
  'アーケード': 'Arcade',
  '아케이드': 'Arcade',
  'famicom / nes': 'Famicom',
  'game boy advance': 'Game Boy Advance',
  'mega drive': 'Genesis',
  'game-boy-advance': 'Game Boy Advance',
  'dos': 'DOS',
  'ms-dos': 'DOS',
  'nintendo 64': 'Nintendo 64',
  'nintendo ds': 'Nintendo DS',
  'nintendo entertainment system': 'Famicom',
  'playstation 1': 'PlayStation 1',
  'playstation-1': 'PlayStation 1',
  'sega genesis': 'Genesis',
  'super famicom': 'Super Famicom',
  'super nintendo': 'Super Famicom',
  'super nintendo entertainment system': 'Super Famicom',
  '街机': 'Arcade',
  '街機': 'Arcade',
  arcade: 'Arcade',
  famicom: 'Famicom',
  flash: 'FLASH',
  gba: 'Game Boy Advance',
  genesis: 'Genesis',
  html5: 'HTML5',
  n64: 'Nintendo 64',
  nds: 'Nintendo DS',
  nes: 'Famicom',
  playstation: 'PlayStation 1',
  ps1: 'PlayStation 1',
  snes: 'Super Famicom',
}

/**
 * Returns the platform name the upstream API understands, or the given value
 * when it is already a known upstream name.
 */
export function getCanonicalPlatformName(platform: string) {
  const value = platform.trim()

  if (!value) {
    return ''
  }

  return canonicalPlatformNames[value.toLowerCase()] ?? value
}

// Browser titles were made for the browser, so they have no console release
// to point at and no emulator that could be configured before a run.
const browserNativePlatformNames = new Set(['HTML5', 'FLASH'])

export function isBrowserNativePlatform(platform: string | undefined) {
  return browserNativePlatformNames.has(getCanonicalPlatformName(platform?.trim() ?? ''))
}
