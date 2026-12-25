import type { Locale } from '#/lib/ggemu'

/**
 * The guide that answers what a reader asks about a platform before the first
 * game of it. Every guide exists in every language, so a page can point at the
 * copy in the language of the page instead of at an English article.
 */
const collectionGuideSlugs: Record<string, string> = {
  'Famicom': 'nes-vs-snes-games',
  'Super Famicom': 'nes-vs-snes-games',
  'Game Boy': 'game-boy-browser-guide',
  'Game Boy Color': 'game-boy-browser-guide',
  'Game Boy,Game Boy Color': 'game-boy-browser-guide',
  'Game Boy Advance': 'retro-platform-comparison',
  'Nintendo DS': 'nds-games-guide',
  'Nintendo 64': 'retro-game-controller-guide',
  Genesis: 'sega-genesis-games-guide',
  FLASH: 'flash-games-guide',
  HTML5: 'browser-retro-gaming-guide',
  'PlayStation 1': 'retro-platform-comparison',
  Arcade: 'retro-game-controller-guide',
}

/**
 * A game page points at the guide that fits the title in front of the reader.
 * The Game Boy Advance keeps the save guide, because that is the question a
 * handheld session asks first.
 */
const gameGuideSlugs: Record<string, string> = {
  ...collectionGuideSlugs,
  'Game Boy Advance': 'how-browser-game-saves-work',
  Java: 'browser-retro-gaming-guide',
}

export type RelatedGuide = {
  description: string
  href: string
  label: string
}

export function getCollectionGuideSlug(platform: string) {
  return collectionGuideSlugs[platform]
}

export function getGameGuideSlug(platform: string) {
  return gameGuideSlugs[platform]
}

/**
 * Reads the title and the summary of a guide in one language. The guide copy
 * stays on the server, so only the two strings that a page shows travel to the
 * browser.
 */
export async function getRelatedGuideCopy(
  locale: Locale,
  slug: string,
): Promise<RelatedGuide | undefined> {
  const { getGuideCopy } = await import('#/lib/guides/locales')
  const guide = getGuideCopy(locale).guides[slug]

  if (!guide) return undefined

  return {
    description: guide.description,
    href: `/${locale}/guides/${slug}`,
    label: guide.title,
  }
}

export async function getCollectionRelatedGuide(platform: string, locale: Locale) {
  const slug = getCollectionGuideSlug(platform)

  return slug ? getRelatedGuideCopy(locale, slug) : undefined
}

export async function getGameRelatedGuide(platform: string, locale: Locale) {
  const slug = getGameGuideSlug(platform)

  return slug ? getRelatedGuideCopy(locale, slug) : undefined
}
