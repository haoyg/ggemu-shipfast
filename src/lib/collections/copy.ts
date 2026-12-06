import type { Locale } from '#/lib/ggemu'
import type { CollectionRouteConfig } from '#/lib/collections/types'

import { getLocalizedArcadeCollection } from './arcade'
import { getLocalizedPlatformCollection } from './platform'
import { getLocalizedPs1Collection } from './ps1'
import { getPlatformCollectionKey } from '#/lib/platform-routes'

/**
 * Resolves the copy of one collection for one locale. The server owns this
 * module, so the browser never receives the copy of the other locales.
 */
export function getCollectionCopy(
  platform: string,
  locale: Locale,
): CollectionRouteConfig | undefined {
  if (platform === 'arcade-games') return getLocalizedArcadeCollection(locale)
  if (platform === 'ps1-games') return getLocalizedPs1Collection(locale)

  const key = getPlatformCollectionKey(platform)

  return key ? getLocalizedPlatformCollection(key, locale) : undefined
}
