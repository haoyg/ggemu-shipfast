import type { Locale } from '#/lib/ggemu'

import { de } from '#/lib/game-locale-descriptions/de'
import { en } from '#/lib/game-locale-descriptions/en'
import { es } from '#/lib/game-locale-descriptions/es'
import { fr } from '#/lib/game-locale-descriptions/fr'
import { it } from '#/lib/game-locale-descriptions/it'
import { ja } from '#/lib/game-locale-descriptions/ja'
import { ko } from '#/lib/game-locale-descriptions/ko'
import { pt } from '#/lib/game-locale-descriptions/pt'
import { zhCN } from '#/lib/game-locale-descriptions/zh-CN'
import { zhTW } from '#/lib/game-locale-descriptions/zh-TW'

// A game page needs a description in the language of the visitor before it can
// enter the index. These games are playable and known, but they had no copy in
// the languages outside English and Chinese, so their pages stayed out of the
// index there. Every locale below carries a reviewed line for each of them.
const localeGameDescriptions: Partial<Record<Locale, Record<string, string>>> = {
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

export function getLocaleGameDescription(routeId: string, locale: Locale) {
  return localeGameDescriptions[locale]?.[routeId]
}

export function getLocaleGameDescriptionRouteIds(locale?: Locale) {
  if (locale) {
    return Object.keys(localeGameDescriptions[locale] ?? {}).sort()
  }

  return Array.from(new Set(
    Object.values(localeGameDescriptions).flatMap((descriptions) => Object.keys(descriptions)),
  )).sort()
}
