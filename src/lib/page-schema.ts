import type { Locale } from '#/lib/ggemu'
import { siteConfig } from '#/lib/site-config'

type PageSchemaInput = {
  description: string
  locale: Locale
  name: string
  origin: string
  path: string
}

// The organization node matches the one the home page publishes, so the
// schemas of the other pages join the same graph.
export function buildOrganizationSchema(origin: string) {
  return {
    '@id': `${origin}/#organization`,
    '@type': 'Organization',
    logo: {
      '@type': 'ImageObject',
      url: `${origin}/logo.png`,
    },
    name: siteConfig.SITE_NAME,
    url: origin,
  }
}

// The pages that have no richer schema of their own still tell search engines
// what they are, who publishes them and which language the visitor reads.
export function buildWebPageSchema({ description, locale, name, origin, path }: PageSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: toAbsoluteUrl(origin, path),
    inLanguage: locale,
    publisher: buildOrganizationSchema(origin),
  }
}

// The about page describes the site itself, so it points at the publisher.
export function buildAboutPageSchema({ description, locale, name, origin, path }: PageSchemaInput) {
  return {
    ...buildWebPageSchema({ description, locale, name, origin, path }),
    '@type': 'AboutPage',
    mainEntity: buildOrganizationSchema(origin),
  }
}

// The blog index lists the posts the visitor sees on the page.
export function buildBlogListSchema({
  description,
  locale,
  name,
  origin,
  path,
  posts,
}: PageSchemaInput & {
  posts: Array<{ title?: string; url: string }>
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: toAbsoluteUrl(origin, path),
    inLanguage: locale,
    publisher: buildOrganizationSchema(origin),
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: posts.length,
      itemListElement: posts.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: post.title,
        url: post.url,
      })),
    },
  }
}

function toAbsoluteUrl(origin: string, path: string) {
  return `${origin}${path.startsWith('/') ? path : `/${path}`}`
}
