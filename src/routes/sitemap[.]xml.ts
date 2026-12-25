import { getCanonicalOrigin } from '#/lib/canonical-host'
import { editorialBlogPostMeta } from '#/lib/editorial-blog/meta'
import { createFileRoute } from '@tanstack/react-router'

import type { Locale, PublicGame } from '#/lib/ggemu'
import type { EditorialPostMeta } from '#/lib/editorial-blog/types'
import { defaultSeoLocale, getAvailableSeoLocales } from '#/lib/seo'
import {
  getCanonicalGameRouteId,
  isSitemapGameRouteId,
} from '#/lib/game-route-id'
import { getIndexableGameLocales, getIndexableGameRouteIds } from '#/lib/game-index-policy'
import { getGameEditorialLastModified } from '#/lib/game-editorial'
import type { UpstreamBlogPostMeta } from '#/lib/upstream-blog-posts'
import {
  classicGameDescriptionsLastModified,
  getClassicGameDescription,
} from '#/lib/classic-game-descriptions'

const locales = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const satisfies ReadonlyArray<Locale>
const englishCollectionPaths = [
  '/card-games-that-start-with-m',
  '/pickwick-papers-card-game',
  '/ps5-games-on-xbox-series-x',
  '/arcade-games',
  '/flash-games',
  '/game-boy-games',
  '/gba-games',
  '/gta-games',
  '/html5-games',
  '/n64-games',
  '/nds-games',
  '/nes-games',
  '/ps1-games',
  '/ps1-compatibility',
  '/sega-genesis-games',
  '/snes-games',
] as const
const localizedCollectionPaths = new Set([
  '/game-boy-games',
  '/gba-games',
  '/gta-games',
  '/n64-games',
  '/nes-games',
  '/sega-genesis-games',
  '/snes-games',
  '/arcade-games',
  '/ps1-games',
  '/ps1-compatibility',
  '/html5-games',
  '/flash-games',
  '/nds-games',
])
const guideSlugs = [
  'browser-retro-gaming-guide',
  'retro-game-controller-guide',
  'nes-vs-snes-games',
  'retro-platform-comparison',
  'game-boy-browser-guide',
  'flash-games-guide',
  'nds-games-guide',
  'sega-genesis-games-guide',
  'how-browser-game-saves-work',
  'wasm-arcade-review',
  'gta-games-browser-guide',
] as const
const guidesLastModified = '2026-09-06'
// A guide that was rewritten later than the batch it belongs to.
const guideLastModified: Record<string, string> = {
  'wasm-arcade-review': '2026-10-13',
  'gta-games-browser-guide': '2026-12-06',
  'game-boy-browser-guide': '2026-12-25',
  'flash-games-guide': '2026-12-25',
  'nds-games-guide': '2026-12-25',
  'sega-genesis-games-guide': '2026-12-25',
}

type SitemapEntry = {
  alternateLocales?: ReadonlyArray<Locale>
  locale: Locale
  loc: string
  path: string
  changefreq?: 'daily' | 'weekly' | 'monthly'
  lastmod?: string
  priority?: number
}

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: ({ request }) => getSitemapResponse(request),
    },
  },
})

export async function getSitemapResponse(request: Request) {
  const url = new URL(request.url)
  const origin = getCanonicalOrigin(url)
  const games = getIndexableGameRouteIds().map((url_slug) => ({ url_slug }))
  // The articles of the upstream feed are read live, so an article that the
  // upstream publishes later joins the sitemap without waiting for a deploy.
  const { getUpstreamBlogPostMetaList } = await import('#/lib/upstream-blog-feed')
  const upstreamBlogPosts = await getUpstreamBlogPostMetaList()
  const xml = buildSitemapXml(
    buildSitemapEntries(origin, games, editorialBlogPostMeta, upstreamBlogPosts),
  )

  return new Response(xml, {
    headers: {
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      // The edge keeps the sitemap for an hour and refreshes it in the
      // background, so the search engines read a sitemap that stays current.
      'Cloudflare-CDN-Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      'Content-Type': 'application/xml; charset=utf-8',
    },
  })
}

function getGameRouteId(game: PublicGame) {
  return getCanonicalGameRouteId(game)
}

function buildSitemapEntries(
  origin: string,
  games: Array<PublicGame>,
  blogPosts: Array<EditorialPostMeta>,
  upstreamBlogPosts: Array<UpstreamBlogPostMeta>,
) {
  const entries: Array<SitemapEntry> = []

  for (const path of englishCollectionPaths) {
    if (localizedCollectionPaths.has(path)) {
      for (const locale of locales) {
        entries.push({
          locale,
          loc: toAbsoluteLocalizedUrl(origin, locale, path),
          path,
          changefreq: 'weekly',
          priority: 0.9,
        })
      }
    } else {
      entries.push({
        alternateLocales: ['en'],
        locale: 'en',
        loc: toAbsoluteLocalizedUrl(origin, 'en', path),
        path,
        changefreq: 'weekly',
        priority: 0.9,
      })
    }
  }

  for (const path of [
    '/guides/brawl-stars',
    '/guides/brawl-stars/creator-codes',
    '/guides/brawl-stars/creator-coffins',
  ]) {
    entries.push({
      alternateLocales: ['en'],
      locale: 'en',
      loc: `${origin}${path}`,
      path,
      changefreq: 'weekly',
      lastmod: '2026-10-28',
      priority: 0.8,
    })
  }

  // The upstream articles carry one body in one language, so only the page in
  // the language of the article can enter the index.
  for (const blogPost of upstreamBlogPosts) {
    const path = `/blog/${encodeURIComponent(blogPost.slug)}`

    entries.push({
      alternateLocales: [blogPost.locale],
      locale: blogPost.locale,
      loc: toAbsoluteLocalizedUrl(origin, blogPost.locale, path),
      path,
      changefreq: 'weekly',
      lastmod: blogPost.updated_at || blogPost.created_at || undefined,
      priority: 0.6,
    })
  }

  for (const locale of locales) {
    entries.push({
      locale,
      loc: toAbsoluteLocalizedUrl(origin, locale, '/'),
      path: '/',
      changefreq: 'daily',
      priority: 1,
    })
    entries.push({
      locale,
      loc: toAbsoluteLocalizedUrl(origin, locale, '/about'),
      path: '/about',
      changefreq: 'weekly',
      priority: 0.4,
    })
    entries.push({
      locale,
      loc: toAbsoluteLocalizedUrl(origin, locale, '/privacy-policy'),
      path: '/privacy-policy',
      changefreq: 'weekly',
      priority: 0.3,
    })
    entries.push({
      locale,
      loc: toAbsoluteLocalizedUrl(origin, locale, '/terms-of-service'),
      path: '/terms-of-service',
      changefreq: 'weekly',
      priority: 0.3,
    })
    entries.push({
      locale,
      loc: toAbsoluteLocalizedUrl(origin, locale, '/copyright-removal'),
      path: '/copyright-removal',
      changefreq: 'weekly',
      priority: 0.3,
    })
    entries.push({
      locale,
      loc: toAbsoluteLocalizedUrl(origin, locale, '/blog'),
      path: '/blog',
      changefreq: 'weekly',
      priority: 0.7,
    })
    entries.push({
      locale,
      loc: toAbsoluteLocalizedUrl(origin, locale, '/live'),
      path: '/live',
      changefreq: 'daily',
      priority: 0.5,
    })
    entries.push({
      locale,
      loc: toAbsoluteLocalizedUrl(origin, locale, '/play-my-rom'),
      path: '/play-my-rom',
      changefreq: 'monthly',
      priority: 0.6,
    })
    if (locale === 'en') {
      entries.push({
        alternateLocales: ['en'],
        locale,
        loc: toAbsoluteLocalizedUrl(origin, locale, '/games/word-ladder'),
        path: '/games/word-ladder',
        changefreq: 'daily',
        priority: 0.8,
      })
      for (const path of ['/games/freedoom-online', '/games/quake-online', '/games/cs-surf']) {
        entries.push({
          alternateLocales: ['en'],
          locale,
          loc: toAbsoluteLocalizedUrl(origin, locale, path),
          path,
          changefreq: 'monthly',
          priority: 0.7,
        })
      }
    }

    // The guides exist in every language, so the index and every guide join
    // the sitemap in every language and share one hreflang cluster.
    entries.push({
      locale,
      loc: toAbsoluteLocalizedUrl(origin, locale, '/guides'),
      path: '/guides',
      changefreq: 'weekly',
      priority: 0.7,
    })

    for (const guideSlug of guideSlugs) {
      const path = `/guides/${guideSlug}`
      entries.push({
        locale,
        loc: toAbsoluteLocalizedUrl(origin, locale, path),
        path,
        changefreq: 'monthly',
        lastmod: guideLastModified[guideSlug] ?? guidesLastModified,
        priority: 0.7,
      })
    }

    for (const game of games) {
      const routeId = getGameRouteId(game)
      const indexableLocales = getIndexableGameLocales(game)

      if (!isSitemapGameRouteId(routeId) || !indexableLocales.includes(locale)) {
        continue
      }

      const gameId = encodeURIComponent(routeId)
      const path = `/games/${gameId}`

      entries.push({
        alternateLocales: indexableLocales,
        locale,
        loc: toAbsoluteLocalizedUrl(origin, locale, path),
        path,
        changefreq: 'weekly',
        lastmod: getGameEditorialLastModified(routeId)
          ?? (getClassicGameDescription(routeId, locale) ? classicGameDescriptionsLastModified : undefined),
        priority: 0.8,
      })
    }

    for (const blogPost of blogPosts) {
      const blogPostId = encodeURIComponent(blogPost.slug)
      const path = `/blog/${blogPostId}`

      entries.push({
        locale,
        loc: toAbsoluteLocalizedUrl(origin, locale, path),
        path,
        changefreq: 'weekly',
        lastmod: blogPost.updated_at || blogPost.created_at,
        priority: 0.6,
      })
    }
  }

  return entries.filter(entry => getAvailableSeoLocales(entry.path).includes(entry.locale))
}

function toAbsoluteLocalizedUrl(origin: string, locale: Locale, path: string) {
  return path === '/' ? `${origin}/${locale}` : `${origin}/${locale}${path}`
}

function buildSitemapXml(entries: Array<SitemapEntry>) {
  const urls = entries.map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>${formatSitemapAlternateLinks(entry)}${formatOptionalTag('lastmod', entry.lastmod)}${formatOptionalTag('changefreq', entry.changefreq)}${formatOptionalTag('priority', entry.priority)}
  </url>`,
  )

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
}

function formatSitemapAlternateLinks(entry: SitemapEntry) {
  if (entry.alternateLocales?.length === 0) return ''

  const alternateLocales = getAvailableSeoLocales(entry.path, entry.alternateLocales ?? locales)
  const xDefaultLocale = alternateLocales.includes(defaultSeoLocale) ? defaultSeoLocale : entry.locale
  const links = [
    ...alternateLocales.map((locale) => ({
      href: toAlternateUrl(entry.loc, locale),
      hrefLang: locale,
    })),
    {
      href: toAlternateUrl(entry.loc, xDefaultLocale),
      hrefLang: 'x-default',
    },
  ]

  return links
    .map(
      (link) => `
    <xhtml:link rel="alternate" hreflang="${escapeXml(link.hrefLang)}" href="${escapeXml(link.href)}" />`,
    )
    .join('')
}

// The alternate link swaps the locale segment of the entry. The English-only
// pages that live outside the locale folders keep their own address.
function toAlternateUrl(loc: string, locale: Locale) {
  const url = new URL(loc)
  const segments = url.pathname.split('/').filter(Boolean)
  const firstSegment = segments[0] as Locale | undefined

  if (!firstSegment || !locales.includes(firstSegment)) {
    return loc
  }

  url.pathname = segments.length > 1 ? `/${locale}/${segments.slice(1).join('/')}` : `/${locale}`

  return url.toString()
}

function formatOptionalTag(name: string, value: string | number | undefined) {
  if (value === undefined) {
    return ''
  }

  return `
    <${name}>${escapeXml(String(value))}</${name}>`
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}
