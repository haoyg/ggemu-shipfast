import type { Locale } from './ggemu'
import { de } from './game-locale-sections/de'
import { en } from './game-locale-sections/en'
import { es } from './game-locale-sections/es'
import { fr } from './game-locale-sections/fr'
import { it } from './game-locale-sections/it'
import { ja } from './game-locale-sections/ja'
import { ko } from './game-locale-sections/ko'
import { pt } from './game-locale-sections/pt'
import { zhCN } from './game-locale-sections/zh-cn'
import { zhTW } from './game-locale-sections/zh-tw'

// The sections of a Chinese page that a reader reaches after the overview:
// the steps of the game, the questions about it and the tips for playing it.
// The upstream description of a Chinese page arrives in English and cannot be
// published as it is, so each of these pages carries its own steps, questions
// and tips. Without this table the page falls back to the same sentences on
// every page of the catalogue.
export type GameLocaleSection = {
  howToPlay: string[]
  faq: Array<{ question: string; answer: string }>
  tips: string[]
}

const sections: Partial<Record<Locale, Record<string, GameLocaleSection>>> = {
  de,
  en,
  es,
  fr,
  it,
  ja,
  ko,
  pt,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
}

export function getGameLocaleSection(routeId: string, locale: Locale) {
  return sections[locale]?.[routeId.trim().toLowerCase()]
}

export function getGameLocaleSectionRouteIds(locale?: Locale) {
  const locales = locale
    ? [locale]
    : (Object.keys(sections) as Locale[])

  return [...new Set(locales.flatMap((entry) => Object.keys(sections[entry] ?? {})))].sort()
}
