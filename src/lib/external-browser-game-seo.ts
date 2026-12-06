import type { FeaturedBrowserGame } from '#/lib/featured-browser-games'
import { buildSeoMeta } from '#/lib/seo-meta'
import { getSelfAlternateLinks } from '#/lib/seo'

export function buildExternalBrowserGameHead(game: FeaturedBrowserGame, origin?: string) {
  const canonicalUrl = `${origin ?? ''}${game.canonicalPath}`
  const imageUrl = `${origin ?? ''}${game.imageUrl}`
  const pageTitle = `${game.title} – Play in Your Browser | POKOPIE`
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: game.title,
      description: game.description,
      url: canonicalUrl,
      isPartOf: { '@type': 'WebSite', name: 'POKOPIE', url: origin ?? '' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: game.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ]

  return {
    links: [{ rel: 'canonical', href: canonicalUrl }, ...getSelfAlternateLinks(canonicalUrl)],
    meta: buildSeoMeta({
      title: pageTitle,
      description: game.description,
      image: imageUrl,
      imageAlt: game.imageAlt,
      url: canonicalUrl,
      locale: 'en',
    }),
    scripts: structuredData.map((data) => ({
      type: 'application/ld+json',
      children: JSON.stringify(data).replace(/</g, '\\u003c'),
    })),
  }
}
