import type { Locale } from '#/lib/ggemu'

const latinFontPaths = [
  '/fonts/tektur-latin-variable.woff2',
  '/fonts/space-grotesk-latin-variable.woff2',
] as const

const localeFontPaths: Partial<Record<Locale, string>> = {
  'zh-CN': '/fonts/fusion-pixel-12px-zh-hans.subset.woff2',
  ja: '/fonts/fusion-pixel-12px-ja.jis-subset.woff2',
}

/**
 * The body and display fonts are used on every page, and the pixel font is
 * used for the headings of the locales that define it. Preloading them lets
 * the browser fetch them together with the document instead of after the
 * stylesheet is parsed.
 */
export function getFontPreloadLinks(locale: Locale) {
  const paths: string[] = [...latinFontPaths]
  const localeFontPath = localeFontPaths[locale]

  if (localeFontPath) {
    paths.push(localeFontPath)
  }

  return paths.map((href) => ({
    as: 'font' as const,
    crossOrigin: 'anonymous' as const,
    href,
    rel: 'preload' as const,
    type: 'font/woff2' as const,
  }))
}
