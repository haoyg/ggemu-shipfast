import type { Locale } from './ggemu'
import { de } from './game-locale-body-descriptions/de'
import { en } from './game-locale-body-descriptions/en'
import { es } from './game-locale-body-descriptions/es'
import { fr } from './game-locale-body-descriptions/fr'
import { it } from './game-locale-body-descriptions/it'
import { ja } from './game-locale-body-descriptions/ja'
import { ko } from './game-locale-body-descriptions/ko'
import { pt } from './game-locale-body-descriptions/pt'
import { zhCN } from './game-locale-body-descriptions/zh-cn'
import { zhTW } from './game-locale-body-descriptions/zh-tw'

// The body copy of the pages in a local language. The upstream description of
// a Chinese page arrives in English and cannot be published as it is, so each
// page carries a paragraph written for it. Without this table the overview
// panel of a Chinese page falls back to the same template sentence on every
// page of the catalogue.
const bodyDescriptions: Partial<Record<Locale, Record<string, string>>> = {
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

export function getGameLocaleBodyDescription(routeId: string, locale: Locale) {
  return bodyDescriptions[locale]?.[routeId.trim().toLowerCase()]
}

// A meta description that a search result shows is shorter than the body
// paragraph, and cutting a sentence at an arbitrary character reads badly.
// The meta line therefore keeps the leading sentences of the body copy and
// stops at the end of one.
export function getGameLocaleBodyMetaDescription(routeId: string, locale: Locale) {
  const body = getGameLocaleBodyDescription(routeId, locale)
  if (!body) return undefined

  // A Chinese or a Japanese sentence ends with its own punctuation, an
  // English, a Spanish, a Portuguese, a French, a German, an Italian or a
  // Korean one with a full stop, so the split follows the punctuation of the
  // language.
  const sentences = locale === 'en' || locale === 'es' || locale === 'pt' || locale === 'fr' || locale === 'de' || locale === 'it' || locale === 'ko'
    ? body.split(/(?<=[.!?])\s+/).filter(Boolean)
    : body.split(/(?<=[。！？])/).filter(Boolean)
  let meta = ''

  for (const sentence of sentences) {
    if (meta && meta.length + sentence.length > 150) break
    meta += sentence
  }

  return meta || body.slice(0, 150)
}

export function getGameLocaleBodyDescriptionRouteIds(locale?: Locale) {
  const locales = locale
    ? [locale]
    : (Object.keys(bodyDescriptions) as Locale[])

  return [...new Set(locales.flatMap((entry) => Object.keys(bodyDescriptions[entry] ?? {})))].sort()
}
