import type { Locale } from '#/lib/ggemu'
import type { Guide, GuidesUiCopy } from '#/lib/guides/types'

import { deGuides, deUi } from './de'
import { enGuides, enUi } from './en'
import { esGuides, esUi } from './es'
import { frGuides, frUi } from './fr'
import { itGuides, itUi } from './it'
import { jaGuides, jaUi } from './ja'
import { koGuides, koUi } from './ko'
import { ptGuides, ptUi } from './pt'
import { zhCnGuides, zhCnUi } from './zh-CN'
import { zhTwGuides, zhTwUi } from './zh-TW'

export type GuideCopy = {
  guides: Record<string, Guide>
  ui: GuidesUiCopy
}

/**
 * Every guide exists in every language, so the copy of a page always matches
 * the language of the address the visitor opened.
 */
const guideCopies: Record<Locale, GuideCopy> = {
  'zh-CN': { guides: zhCnGuides, ui: zhCnUi },
  'zh-TW': { guides: zhTwGuides, ui: zhTwUi },
  en: { guides: enGuides, ui: enUi },
  ja: { guides: jaGuides, ui: jaUi },
  ko: { guides: koGuides, ui: koUi },
  es: { guides: esGuides, ui: esUi },
  pt: { guides: ptGuides, ui: ptUi },
  fr: { guides: frGuides, ui: frUi },
  de: { guides: deGuides, ui: deUi },
  it: { guides: itGuides, ui: itUi },
}

export function getGuideCopy(locale: Locale): GuideCopy {
  return guideCopies[locale]
}
