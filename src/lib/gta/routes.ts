import type { Locale } from '#/lib/ggemu'

// The GTA collection exists in the languages the series is searched in. The
// list lives in its own module so a page that only links the collection does
// not have to ship the copy of every language.
export const gtaHubPath = '/gta-games'
export const gtaHubLocales = ['en', 'zh-CN', 'zh-TW'] as const satisfies ReadonlyArray<Locale>

export type GtaHubLocale = (typeof gtaHubLocales)[number]

export function isGtaHubLocale(locale: Locale): locale is GtaHubLocale {
  return gtaHubLocales.includes(locale as GtaHubLocale)
}

export function getGtaHubPath(locale: Locale) {
  return `/${locale}${gtaHubPath}`
}

export function getGtaHubLabel(locale: Locale) {
  if (locale === 'zh-CN') return 'GTA 游戏合集'
  if (locale === 'zh-TW') return 'GTA 遊戲合集'

  return 'GTA Games'
}
