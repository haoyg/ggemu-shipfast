import { getCanonicalOrigin } from '#/lib/canonical-host'
import { isEditorialBlogPost } from '#/lib/editorial-blog-index'
import { gtaHubLocales, gtaHubPath } from '#/lib/gta/routes'
import { createServerFn } from '@tanstack/react-start'
import { getRequestUrl } from '@tanstack/react-start/server'

import type { Locale } from '#/lib/ggemu'
import { isSupportedLocale, normalizeLocale } from '#/lib/i18n'

export const seoLocales = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const satisfies ReadonlyArray<Locale>
export const defaultSeoLocale = 'en' satisfies Locale

export function getAvailableSeoLocales(path: string, locales: ReadonlyArray<Locale> = seoLocales) {
  if (path.startsWith('/blog/') && isEditorialBlogPost(path.slice('/blog/'.length))) return ['en'] satisfies Locale[]
  if (path === '/ps1-compatibility') return locales.filter(locale => locale !== 'it')
  // The GTA collection is published in every language, and the list keeps the
  // English page first so the cluster reads from the default language.
  if (path === gtaHubPath) return [...gtaHubLocales]
  const englishFallback = ['/privacy-policy', '/terms-of-service', '/copyright-removal'].includes(path)
  return englishFallback ? locales.filter(locale => locale !== 'fr' && locale !== 'de' && locale !== 'it') : locales
}


export const getSeoOrigin = createServerFn({ method: 'GET' }).handler(() => {
  return getCanonicalOrigin(getRequestUrl({ xForwardedHost: false }))
})

export function getDocumentLang(pathname: string) {
  const [, locale] = pathname.split('/')

  // Routes without a locale prefix on this site are the English-only pages.
  return isSupportedLocale(locale) ? locale : defaultSeoLocale
}

export function getLocalizedSeoLinks({
  alternateLocales = seoLocales,
  locale,
  origin,
  path,
}: {
  alternateLocales?: ReadonlyArray<Locale>
  locale: Locale
  origin: string
  path: string
}) {
  const canonicalUrl = toAbsoluteLocalizedUrl(origin, locale, path)

  return getSeoLinksFromCanonical(canonicalUrl, alternateLocales)
}

export function getSeoLinksFromCanonical(
  canonicalUrl: string,
  alternateLocales: ReadonlyArray<Locale> = seoLocales,
) {
  return [
    { rel: 'canonical', href: canonicalUrl },
    ...getAlternateLinksFromCanonical(canonicalUrl, alternateLocales),
  ]
}

// A page that only exists in one language still declares that language, so
// search engines know which audience the page serves.
export function getSelfAlternateLinks(canonicalUrl: string, locale: Locale = defaultSeoLocale) {
  return [
    { rel: 'alternate', hrefLang: locale, href: canonicalUrl },
    { rel: 'alternate', hrefLang: 'x-default', href: canonicalUrl },
  ]
}

export function getAlternateLinksFromCanonical(
  canonicalUrl: string,
  alternateLocales: ReadonlyArray<Locale> = seoLocales,
) {
  const url = new URL(canonicalUrl)
  const [, localeSegment, ...pathParts] = url.pathname.split('/')
  const locale = normalizeLocale(localeSegment)

  return getLocalizedAlternateLinks(
    url.origin,
    `/${pathParts.join('/')}`,
    locale,
    alternateLocales,
  )
}

function getLocalizedAlternateLinks(
  origin: string,
  path: string,
  currentLocale: Locale,
  alternateLocales: ReadonlyArray<Locale>,
) {
  const availableLocales = Array.from(
    new Set(getAvailableSeoLocales(path, [...alternateLocales, currentLocale])),
  )
  const xDefaultLocale = availableLocales.includes(defaultSeoLocale)
    ? defaultSeoLocale
    : currentLocale

  return [
    ...availableLocales.map((locale) => ({
      rel: 'alternate',
      hrefLang: locale,
      href: toAbsoluteLocalizedUrl(origin, locale, path),
    })),
    {
      rel: 'alternate',
      hrefLang: 'x-default',
      href: toAbsoluteLocalizedUrl(origin, xDefaultLocale, path),
    },
  ]
}

function toAbsoluteLocalizedUrl(origin: string, locale: Locale, path: string) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const localizedPath = normalizedPath === '/' ? `/${locale}` : `/${locale}${normalizedPath}`

  return `${origin}${localizedPath}`
}
