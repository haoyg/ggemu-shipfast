import { Link, Outlet, createFileRoute, useRouterState } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import { getI18n, normalizeLocale } from '#/lib/i18n'
import { getLocalizedSeoLinks, getSeoOrigin } from '#/lib/seo'
import { buildSeoMeta } from '#/lib/seo-meta'
import { buildBrandedTitle } from '#/lib/home-seo'
import { getGuideListData } from '#/lib/guides/server'
import { siteConfig } from '#/lib/site-config'

export const Route = createFileRoute('/$locale/guides')({
  loader: async ({ params }) => {
    const locale = normalizeLocale(params.locale)
    const { guides, ui } = await getGuideListData({ data: { locale } })

    return { guides, ui, locale, origin: await getSeoOrigin() }
  },
  head: ({ loaderData, matches }) => {
    if (matches.at(-1)?.routeId !== '/$locale/guides') return {}

    const locale = loaderData?.locale ?? 'en'
    const canonicalUrl = loaderData ? `${loaderData.origin}/${locale}/guides` : undefined

    return {
      meta: buildSeoMeta({
        title: buildBrandedTitle(
          loaderData?.ui.indexTitle ?? 'Retro Game Guides',
          siteConfig.SITE_NAME,
        ),
        description: loaderData?.ui.indexDescription ?? '',
        locale,
      }),
      links: loaderData
        ? getLocalizedSeoLinks({ locale, origin: loaderData.origin, path: '/guides' })
        : undefined,
      scripts: loaderData && canonicalUrl
        ? [
            {
              type: 'application/ld+json',
              children: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'CollectionPage',
                name: loaderData.ui.indexTitle,
                description: loaderData.ui.indexDescription,
                url: canonicalUrl,
                inLanguage: locale,
                mainEntity: {
                  '@type': 'ItemList',
                  numberOfItems: loaderData.guides.length,
                  itemListElement: loaderData.guides.map((guide, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    name: guide.title,
                    url: `${loaderData.origin}/${locale}/guides/${guide.id}`,
                  })),
                },
              }),
            },
          ]
        : undefined,
    }
  },
  component: GuidesIndexPage,
})

function GuidesIndexPage() {
  const { guides, locale, ui } = Route.useLoaderData()
  const isGuideDetail = useRouterState({
    select: (state) => state.matches.some((match) => match.routeId === '/$locale/guides/$guideId'),
  })
  const t = getI18n(locale).layout

  if (isGuideDetail) {
    return <Outlet />
  }

  return (
    <SiteLayout locale={locale}>
      <main className="min-h-[calc(100vh-8rem)] bg-neutral text-neutral-content">
        <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(236,72,153,0.18),transparent_28rem),radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_30rem)]">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{t.tagline}</p>
            <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">{ui.indexTitle}</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">{ui.indexIntro}</p>
          </div>
        </section>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          {locale === 'en' ? (
            <>
              <section className="mb-6 overflow-hidden rounded-xl border border-sky-400/35 bg-gradient-to-br from-sky-400/15 via-base-100 to-fuchsia-400/10 p-6 text-base-content">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-sky-400">New Brawl Stars references</p>
                <h2 className="mt-2 text-2xl font-black">Creator codes and Creator Coffins</h2>
                <p className="mt-3 max-w-3xl leading-7 text-base-content/75">Search source-labeled creator codes, copy one in a click, or follow the official October 2026 Creator Coffins event steps and rewards.</p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Link className="btn btn-primary" preload="intent" to="/guides/brawl-stars">Browse all Brawl Stars guides</Link>
                  <Link className="btn btn-outline" to="/guides/brawl-stars/creator-codes">Find creator codes</Link>
                </div>
              </section>
              <section className="mb-6 rounded-xl border border-primary/30 bg-base-100 p-6 text-base-content">
                <h2 className="text-xl font-bold">Card games that start with M</h2>
                <p className="mt-3 leading-7 text-base-content/75">Compare 40 names and variants by player count and cards needed. Play Memory in your browser, learn with an illustrated example, or follow sourced rules for other games.</p>
                <Link className="link link-primary mt-4 inline-block font-semibold" to="/en/card-games-that-start-with-m">Browse the M card game list</Link>
                <Link className="link link-primary mt-3 block font-semibold" hash="play-memory" to="/en/card-games-that-start-with-m">Play Memory and learn the rules</Link>
              </section>
              <section className="mb-6 rounded-xl border border-primary/30 bg-base-100 p-6 text-base-content">
                <h2 className="text-xl font-bold">The Pickwick Papers card game answer</h2>
                <p className="mt-3 leading-7 text-base-content/75">Find the five-letter crossword answer, verify it in Dickens’s text and learn why WHIST fits the clue.</p>
                <Link className="link link-primary mt-4 inline-block font-semibold" to="/en/pickwick-papers-card-game">See the answer and explanation</Link>
              </section>
              <section className="mb-6 rounded-xl border border-primary/30 bg-base-100 p-6 text-base-content">
                <h2 className="text-xl font-bold">PS5 games on Xbox Series X</h2>
                <p className="mt-3 leading-7 text-base-content/75">See what the experimental PS5X project can actually run on Xbox hardware, with reported FPS, download status and a source for every claim.</p>
                <Link className="link link-primary mt-4 inline-block font-semibold" to="/en/ps5-games-on-xbox-series-x">Check PS5 game compatibility</Link>
              </section>
            </>
          ) : null}
          <div className="grid gap-5 md:grid-cols-2">
            {guides.map((guide) => (
              <article className="rounded-xl border border-white/10 bg-white/[0.04] p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/60 hover:bg-white/[0.08] hover:shadow-lg" key={guide.id}>
                <h2 className="text-xl font-bold text-white">{guide.title}</h2>
                <p className="mt-3 leading-7 text-white/70">{guide.description}</p>
                <Link className="link link-primary mt-4 inline-block font-semibold" params={{ guideId: guide.id, locale }} to="/$locale/guides/$guideId">{ui.readGuide}</Link>
              </article>
            ))}
          </div>
        </div>
      </main>
    </SiteLayout>
  )
}
