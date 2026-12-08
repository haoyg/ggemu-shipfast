import { Link } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import type { GtaHubCopy, GtaHubGame } from '#/lib/gta/collection'
import { gtaHubFeaturedSlug, gtaHubGames } from '#/lib/gta/collection'
import { getGtaPs1Label, gtaHubLocales, gtaHubPath } from '#/lib/gta/routes'
import type { Locale } from '#/lib/ggemu'
import { getPlatformCollectionPath } from '#/lib/platform-routes'

export function GtaGamesPage({
  copy,
  locale,
}: {
  copy: GtaHubCopy
  locale: Locale
}) {
  const featured = gtaHubGames.find((game) => game.slug === gtaHubFeaturedSlug) ?? gtaHubGames[0]!
  const ps1CollectionPath = getPlatformCollectionPath('/en/ps1-games', locale)
  const localePaths = Object.fromEntries(
    gtaHubLocales.map((hubLocale) => [hubLocale, `/${hubLocale}${gtaHubPath}`]),
  )

  return (
    <SiteLayout locale={locale} localePaths={localePaths}>
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(236,72,153,0.2),transparent_28rem),radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_30rem)] bg-neutral text-neutral-content">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-white/55">
            <Link className="link link-hover" params={{ locale }} to="/$locale">
              POKOPIE
            </Link>
            <span aria-hidden="true"> / </span>
            <span>{copy.breadcrumb}</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{copy.eyebrow}</p>
            <h1 className="mt-3 break-words text-4xl font-black leading-tight text-white [overflow-wrap:anywhere] sm:text-5xl">
              {copy.heading}
            </h1>
            <p className="mt-5 text-lg leading-8 text-white/70">{copy.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                className="btn btn-primary"
                params={{ gameId: featured.slug, locale }}
                search={{}}
                to="/$locale/games/$gameId"
              >
                {copy.featuredCta}
                <i aria-hidden="true" className="ri-arrow-right-line" />
              </Link>
              <a className="btn border-white/25 bg-white/5 text-white hover:border-white/45 hover:bg-white/10" href="#gta-games-list">
                {copy.listTitle}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-neutral text-neutral-content">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:items-center lg:px-8">
          <Link
            className="group block overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] shadow-xl transition duration-200 hover:-translate-y-0.5 hover:border-primary/60"
            params={{ gameId: featured.slug, locale }}
            search={{}}
            to="/$locale/games/$gameId"
          >
            <img
              alt={copy.gameNames[featured.slug]}
              className="aspect-[4/3] w-full object-cover"
              decoding="async"
              height="660"
              loading="eager"
              src={featured.cover}
              width="880"
            />
          </Link>
          <div>
            <h2 className="text-3xl font-black text-white">{copy.featuredTitle}</h2>
            <p className="mt-5 leading-8 text-white/70">{copy.featuredBody}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                className="btn btn-primary"
                params={{ gameId: featured.slug, locale }}
                search={{}}
                to="/$locale/games/$gameId"
              >
                {copy.featuredCta}
              </Link>
              <span className="badge badge-outline border-white/20 text-white/60">
                {featured.platformLabel} · {featured.year}
              </span>
              <span className="text-sm text-white/55">{featured.developer}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-black/20 text-neutral-content" id="gta-games-list">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-white">{copy.listTitle}</h2>
          <p className="mt-3 max-w-3xl leading-7 text-white/65">{copy.listIntro}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gtaHubGames.map((game) => (
              <GameCard copy={copy} game={game} key={game.slug} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-neutral text-neutral-content">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-white">{copy.tableTitle}</h2>
          <p className="mt-3 max-w-3xl leading-7 text-white/65">{copy.tableCaption}</p>
          <div className="mt-6 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.04]">
            <table className="table w-full min-w-[40rem]">
              <caption className="sr-only">{copy.tableCaption}</caption>
              <thead>
                <tr className="border-white/10 text-white/60">
                  <th scope="col">{copy.tableHeaders.game}</th>
                  <th scope="col">{copy.tableHeaders.platform}</th>
                  <th scope="col">{copy.tableHeaders.year}</th>
                  <th scope="col">{copy.tableHeaders.developer}</th>
                  <th scope="col">{copy.tableHeaders.play}</th>
                </tr>
              </thead>
              <tbody>
                {gtaHubGames.map((game) => (
                  <tr className="border-white/10" key={game.slug}>
                    <th scope="row" className="font-semibold text-white">
                      <Link
                        className="hover:underline"
                        params={{ gameId: game.slug, locale }}
                        search={{}}
                        to="/$locale/games/$gameId"
                      >
                        {copy.gameNames[game.slug]}
                      </Link>
                    </th>
                    <td className="text-white/75">{game.platformLabel}</td>
                    <td className="text-white/75">{game.year}</td>
                    <td className="text-white/75">{game.developer}</td>
                    <td>
                      <Link
                        className="link link-primary font-semibold"
                        params={{ gameId: game.slug, locale }}
                        search={{}}
                        to="/$locale/games/$gameId"
                      >
                        {copy.tableHeaders.play}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-black/20 text-neutral-content">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-white">{copy.tipsTitle}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {copy.tips.map((tip) => (
              <article className="rounded-xl border border-white/10 bg-white/[0.04] p-5" key={tip.title}>
                <h3 className="text-lg font-bold text-white">{tip.title}</h3>
                <p className="mt-3 leading-7 text-white/70">{tip.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-neutral text-neutral-content">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-white">{copy.faqTitle}</h2>
          <div className="mt-6 space-y-3">
            {copy.faqs.map((faq) => (
              <details className="rounded-xl border border-white/10 bg-white/[0.04] p-5" key={faq.question}>
                <summary className="cursor-pointer font-semibold text-white">{faq.question}</summary>
                <p className="mt-3 leading-7 text-white/70">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black/20 text-neutral-content">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-white">{copy.ctaTitle}</h2>
          <p className="mt-3 max-w-3xl leading-7 text-white/65">{copy.ctaBody}</p>
          <a className="link link-primary mt-4 inline-block font-semibold" href={ps1CollectionPath}>
            {getGtaPs1Label(locale)}
          </a>
          <aside className="mt-8 max-w-3xl rounded-xl border border-primary/25 bg-primary/10 p-5">
            <p className="text-sm leading-6 text-white/70">{copy.guideBody}</p>
            <a className="link link-primary mt-3 inline-block font-semibold" href={`/${locale}/guides/gta-games-browser-guide`}>
              {copy.guideLabel}
            </a>
          </aside>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-white/45">{copy.footerNote}</p>
        </div>
      </section>
    </SiteLayout>
  )
}

function GameCard({
  copy,
  game,
  locale,
}: {
  copy: GtaHubCopy
  game: GtaHubGame
  locale: Locale
}) {
  const name = copy.gameNames[game.slug] ?? game.slug

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary/60">
      <Link
        className="block aspect-[4/3] overflow-hidden bg-white/5"
        params={{ gameId: game.slug, locale }}
        search={{}}
        to="/$locale/games/$gameId"
      >
        <img
          alt={name}
          className="h-full w-full object-cover"
          decoding="async"
          height="660"
          loading="lazy"
          src={game.cover}
          width="880"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-bold text-white">{name}</h3>
        <p className="mt-1 text-xs text-white/50">
          {game.platformLabel} · {game.year} · {game.developer}
        </p>
        <p className="mt-3 flex-1 text-sm leading-6 text-white/70">{copy.gameNotes[game.slug]}</p>
        <Link
          className="link link-primary mt-4 inline-flex items-center gap-1 font-semibold"
          params={{ gameId: game.slug, locale }}
          search={{}}
          to="/$locale/games/$gameId"
        >
          {copy.tableHeaders.play}
          <i aria-hidden="true" className="ri-arrow-right-up-line" />
        </Link>
      </div>
    </article>
  )
}
