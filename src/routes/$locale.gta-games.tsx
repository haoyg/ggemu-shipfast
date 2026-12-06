import { createFileRoute, notFound } from '@tanstack/react-router'

import { GtaGamesPage } from '#/components/gta-games-page'
import { getGtaHubCopy, gtaHubFeaturedSlug, gtaHubGames } from '#/lib/gta/collection'
import { gtaHubLocales, type GtaHubLocale } from '#/lib/gta/routes'
import type { Locale } from '#/lib/ggemu'
import { getPlatformSchemaName } from '#/lib/platform-names'
import { getLocalizedSeoLinks, getSeoOrigin } from '#/lib/seo'
import { buildSeoMeta } from '#/lib/seo-meta'
import { getSocialImageUrl } from '#/lib/social-image'

const pagePath = '/gta-games'

export const Route = createFileRoute('/$locale/gta-games')({
  loader: async ({ params }) => {
    const locale = getGtaHubLocale(params.locale)
    if (!locale) throw notFound()

    return {
      copy: getGtaHubCopy(locale),
      locale,
      origin: await getSeoOrigin(),
    }
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}

    const { copy, locale, origin } = loaderData
    const canonicalUrl = `${origin}/${locale}${pagePath}`
    const featured = gtaHubGames.find((game) => game.slug === gtaHubFeaturedSlug) ?? gtaHubGames[0]!

    return {
      links: getLocalizedSeoLinks({ locale, origin, path: pagePath }),
      meta: buildSeoMeta({
        title: copy.title,
        description: copy.description,
        keywords: copy.keywords,
        image: getSocialImageUrl(featured.cover),
        url: canonicalUrl,
        locale,
      }),
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify(buildCollectionSchema({ canonicalUrl, copy, locale, origin })),
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify(buildBreadcrumbSchema({ canonicalUrl, copy, locale, origin })),
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify(buildFaqSchema({ copy })),
        },
      ],
    }
  },
  component: LocalizedGtaGamesPage,
})

function getGtaHubLocale(value: unknown): GtaHubLocale | undefined {
  return gtaHubLocales.includes(value as GtaHubLocale) ? (value as GtaHubLocale) : undefined
}

function LocalizedGtaGamesPage() {
  const { copy, locale } = Route.useLoaderData()

  return <GtaGamesPage copy={copy} locale={locale} />
}

// The page lists the games it shows, so the schema lists the same titles.
function buildCollectionSchema({
  canonicalUrl,
  copy,
  locale,
  origin,
}: {
  canonicalUrl: string
  copy: ReturnType<typeof getGtaHubCopy>
  locale: Locale
  origin: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: copy.heading,
    description: copy.description,
    url: canonicalUrl,
    inLanguage: locale,
    publisher: {
      '@id': `${origin}/#organization`,
      '@type': 'Organization',
      name: 'POKOPIE',
      url: origin,
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: gtaHubGames.length,
      itemListElement: gtaHubGames.map((game, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'VideoGame',
          name: copy.gameNames[game.slug],
          url: `${origin}/${locale}/games/${game.slug}`,
          image: getSocialImageUrl(game.cover),
          gamePlatform: getPlatformSchemaName(game.platform),
          datePublished: game.year,
          publisher: {
            '@type': 'Organization',
            name: game.developer,
          },
          inLanguage: locale,
        },
      })),
    },
  }
}

function buildBreadcrumbSchema({
  canonicalUrl,
  copy,
  locale,
  origin,
}: {
  canonicalUrl: string
  copy: ReturnType<typeof getGtaHubCopy>
  locale: Locale
  origin: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'POKOPIE',
        item: `${origin}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: copy.breadcrumb,
        item: canonicalUrl,
      },
    ],
  }
}

function buildFaqSchema({ copy }: { copy: ReturnType<typeof getGtaHubCopy> }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}
