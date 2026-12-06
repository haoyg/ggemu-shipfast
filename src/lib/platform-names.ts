import { getCanonicalPlatformName } from './platform-aliases'

// A platform name exists in three shapes: the upstream API name used for
// requests, the name shown to visitors and the schema.org name used in
// structured data. The upstream name comes from the alias table, the other two
// are derived from it so a platform never shows up under two spellings.
const platformDisplayNames: Record<string, string> = {
  F: 'NES',
  f: 'NES',
  'Famicom': 'NES',
  'FLASH': 'Flash',
  'Game Boy Advance': 'GBA',
  'Genesis': 'Sega Genesis',
  'Nintendo 64': 'N64',
  'PlayStation 1': 'PS1',
  'Super Famicom': 'SNES',
}

const platformSchemaNames: Record<string, string> = {
  'DOS': 'MS-DOS',
  'Famicom': 'Nintendo Entertainment System',
  'FLASH': 'Flash',
  'Genesis': 'Sega Genesis',
  'PlayStation 1': 'PlayStation',
  'Super Famicom': 'Super Nintendo Entertainment System',
}

/**
 * Returns the platform name shown to visitors, for example NES for Famicom.
 */
export function getPlatformDisplayName(platform: string) {
  const canonical = getCanonicalPlatformName(platform)

  if (!canonical) {
    return ''
  }

  return platformDisplayNames[canonical] ?? canonical
}

/**
 * Returns the general platform name used in structured data, for example
 * Nintendo Entertainment System.
 */
export function getPlatformSchemaName(platform: string) {
  const canonical = getCanonicalPlatformName(platform)

  if (!canonical) {
    return ''
  }

  return platformSchemaNames[canonical] ?? canonical
}
