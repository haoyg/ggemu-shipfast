import type { Locale } from '#/lib/ggemu'

import { getPageNotFoundMessages } from '#/lib/page-messages'
import { siteConfig } from '#/lib/site-config'

export type SeoMetaDescriptor = {
  title?: string
  name?: string
  property?: string
  content?: string
}

export type SeoMetaOptions = {
  title: string
  description: string
  ogTitle?: string
  keywords?: string
  image?: string
  imageAlt?: string
  type?: 'website' | 'article'
  url?: string
  locale?: Locale
}

/**
 * Builds the standard head meta for a page: title, description and the
 * matching Open Graph / Twitter card tags. Every route that renders a page
 * should use this helper so social cards never fall back to another locale.
 */
export function buildSeoMeta({
  title,
  description,
  ogTitle,
  keywords,
  image,
  imageAlt,
  type = 'website',
  url,
  locale,
}: SeoMetaOptions): SeoMetaDescriptor[] {
  const alt = imageAlt ?? title
  const socialTitle = ogTitle ?? title

  return [
    { title },
    { name: 'description', content: description },
    ...(keywords ? [{ name: 'keywords', content: keywords }] : []),
    { property: 'og:title', content: socialTitle },
    { property: 'og:description', content: description },
    { property: 'og:type', content: type },
    ...(url ? [{ property: 'og:url', content: url }] : []),
    ...(locale ? [{ property: 'og:locale', content: toOpenGraphLocale(locale) }] : []),
    ...(image ? [{ property: 'og:image', content: image }] : []),
    { property: 'og:image:alt', content: alt },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: socialTitle },
    { name: 'twitter:description', content: description },
    ...(image ? [{ name: 'twitter:image', content: image }] : []),
    { name: 'twitter:image:alt', content: alt },
  ]
}

/**
 * Builds the head meta for a page that could not be resolved. Search engines
 * should not index these, so they never reuse the homepage title.
 */
export function buildNotFoundMeta(locale: Locale): SeoMetaDescriptor[] {
  const messages = getPageNotFoundMessages(locale)

  return [
    ...buildSeoMeta({
      title: `${messages.title} | ${siteConfig.SITE_NAME}`,
      description: messages.description,
      locale,
    }),
    { name: 'robots', content: 'noindex,nofollow' },
  ]
}

export function toOpenGraphLocale(locale: Locale) {
  if (locale === 'es') return 'es_ES'
  if (locale === 'pt') return 'pt_PT'
  if (locale === 'zh-TW') return 'zh_TW'
  if (locale === 'zh-CN') return 'zh_CN'

  return locale === 'fr'
    ? 'fr_FR'
    : locale === 'de'
      ? 'de_DE'
      : locale === 'it'
        ? 'it_IT'
        : locale === 'ko'
          ? 'ko_KR'
          : locale === 'ja'
            ? 'ja_JP'
            : 'en_US'
}
