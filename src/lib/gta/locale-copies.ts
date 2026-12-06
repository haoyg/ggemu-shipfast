import type { GtaHubLocale } from '#/lib/gta/routes'
import type { GtaHubCopy } from '#/lib/gta/types'
import { de } from '#/lib/gta/locales/de'
import { es } from '#/lib/gta/locales/es'
import { fr } from '#/lib/gta/locales/fr'
import { it } from '#/lib/gta/locales/it'
import { ja } from '#/lib/gta/locales/ja'
import { ko } from '#/lib/gta/locales/ko'
import { pt } from '#/lib/gta/locales/pt'

// The collection is written in every language the series is searched in. The
// English and Chinese copies live with the game list, the remaining languages
// live in their own files so a single locale stays easy to review.
export const secondaryGtaHubCopies: Partial<Record<GtaHubLocale, GtaHubCopy>> = {
  de,
  es,
  fr,
  it,
  ja,
  ko,
  pt,
}
