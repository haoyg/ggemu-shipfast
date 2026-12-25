import { formatCopy, getI18n } from '#/lib/i18n'
import { trackEvent } from '#/lib/analytics'
import { Link } from '@tanstack/react-router'

import type { ReactNode } from 'react'

import {
  GameCardPreviewVideo,
  gameCardPreviewHandlers,
} from '#/components/game-card-preview'
import { SiteLayout } from '#/components/site-layout'
import type { Locale, PublicGame } from '#/lib/ggemu'
import { getPlatformCollectionPagePath } from '#/lib/platform-collection-route'
import { canOpenGameDetailPage } from '#/lib/game-detail-link'
import { getCollectionPriorityGames } from '#/lib/seo-priority-games'

export type GameCollectionFaq = {
  question: string
  answer: string
}

export type CollectionIconName = keyof typeof collectionIconPaths

export type GameCollectionGenre = {
  name: string
  description: string
  icon: CollectionIconName
  matchTerms?: Array<string>
}

export type GameCollectionPageConfig = {
  routePath: string
  heroTitle: string
  heroDescription: string
  ctaLabel: string
  secondaryCta?: { href: string; label: string }
  libraryTitle: string
  /** A `{total}` placeholder that is filled in with the number of listed games. */
  libraryDescription: string
  unavailableMessage: string
  featuredLabel: string
  coverAlt: string
  articleTitle: string
  articleParagraphs: ReadonlyArray<string>
  relatedGuide?: { href: string; label: string; description: string }
  benefits: Array<{ icon: CollectionIconName; title: string; body: string }>
  genresTitle: string
  genres: Array<GameCollectionGenre>
  faqs: Array<GameCollectionFaq>
}

export function GameCollectionPage({
  config,
  games,
  locale = 'en',
  page = 1,
  pages = 1,
  total,
}: {
  config: GameCollectionPageConfig
  games: Array<PublicGame>
  locale?: Locale
  page?: number
  pages?: number
  total: number
}) {
  const featuredGames = games.slice(0, 4)
  const libraryGames = games
  const priorityGames = page === 1 ? getCollectionPriorityGames(config.routePath) : []
  const compatibility = getCollectionCompatibilitySummary(games)

  return (
    <SiteLayout
      locale={locale}
      localePaths={Object.fromEntries(
        (['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const).map((nextLocale) => {
          const suffix = config.routePath.split('/').slice(2).join('/')
          const hasLocalizedRoute = /^(arcade|game-boy|gba|n64|nes|ps1|sega-genesis|snes)-games$/.test(suffix)
          return [nextLocale, hasLocalizedRoute || nextLocale === locale ? `/${nextLocale}/${suffix}` : `/${nextLocale}`]
        }),
      )}
    >
      <section className="arcade-section border-b text-neutral-content">
        <div className="arcade-hero mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:mx-6 sm:px-8 sm:py-14 lg:mx-auto lg:grid-cols-[minmax(0,0.9fr)_minmax(28rem,1.1fr)] lg:items-center lg:px-10 lg:py-18">
          <div className="max-w-2xl">
            <p className="arcade-kicker">POKOPIE</p>
            <h1 className="arcade-section-title mt-3 text-4xl font-black leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {config.heroTitle}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
              {config.heroDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-primary" href="#game-library">
                {config.ctaLabel}
                <i aria-hidden="true" className="ri-arrow-down-line" />
              </a>
              {config.secondaryCta ? (
                <a className="btn border-white/25 bg-white/5 text-white hover:border-white/45 hover:bg-white/10" href={locale === 'es' || locale === 'pt' ? config.secondaryCta.href.replace(/^\/en\//, `/${locale}/`) : config.secondaryCta.href}>
                  {locale === 'es' ? 'Comprobar compatibilidad' : locale === 'pt' ? 'Verificar compatibilidade' : config.secondaryCta.label}
                  <i aria-hidden="true" className="ri-pulse-line" />
                </a>
              ) : null}
            </div>
          </div>

          <HeroGameCovers games={featuredGames} label={config.featuredLabel} locale={locale} />
        </div>
      </section>

      {priorityGames.length > 0 ? (
        <section className="arcade-section border-b text-neutral-content" aria-labelledby="collection-editor-picks">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <h2 className="mt-1 text-2xl font-black text-white" id="collection-editor-picks">
              {locale === 'zh-CN' ? '选一款开始玩' : 'Featured game to play online'}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {priorityGames.map((game) => (
                <CollectionGameLink
                  className="arcade-card group flex min-h-20 items-center gap-4 border border-cyan-300/20 p-4 transition hover:-translate-y-0.5 hover:border-cyan-300/50"
                  game={{ detail_page_indexable: true, url_slug: game.slug }}
                  key={game.slug}
                  locale={locale}
                  onClick={locale === 'zh-CN' ? () => trackEvent('game_promotion_click', { game_id: game.slug, locale, source: config.routePath }) : undefined}
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan-300/10 text-cyan-300">
                    <i aria-hidden="true" className="ri-gamepad-line text-xl" />
                  </span>
                  <span className="min-w-0">
                    <strong className="block text-base text-white">{game.name}</strong>
                    <small className="mt-1 block text-xs text-white/60">{game.description ?? `Play the ${game.platform} game online`}</small>
                  </span>
                  <i aria-hidden="true" className="ri-arrow-right-line ml-auto text-cyan-300" />
                </CollectionGameLink>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {locale === 'en' ? (
        <section className="arcade-section border-b text-neutral-content" id="compatibility-check">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <p className="arcade-kicker text-emerald-300">Catalog compatibility</p>
            <h2 className="mt-2 text-3xl font-black text-white">Check the player before a long session</h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-white/65">
              These notes use the current catalog response for this page. They do not promise permanent player availability or hardware support.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <CompatibilityFact
                icon="ri-browser-line"
                title="Current page"
                value={`${compatibility.listedGames} playable catalog entries loaded`}
              />
              <CompatibilityFact
                icon="ri-computer-line"
                title="Desktop-only flags"
                value={compatibility.desktopOnlyGames > 0
                  ? `${compatibility.desktopOnlyGames} ${compatibility.desktopOnlyGames === 1 ? 'entry is' : 'entries are'} marked desktop only`
                  : 'No entry on this page is marked desktop only'}
              />
              <CompatibilityFact
                icon="ri-save-3-line"
                title="Save support"
                value="Not verified by the catalog; test save and reload first"
              />
              <CompatibilityFact
                icon="ri-gamepad-line"
                title="Controls"
                value="Keyboard, touch, and gamepad support depend on the loaded player"
              />
            </div>
          </div>
        </section>
      ) : null}

      <section className="arcade-section text-neutral-content" id="game-library">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="arcade-rule-title arcade-section-title text-3xl font-semibold text-white">{config.libraryTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/60">
            {formatCopy(config.libraryDescription, { total })}
            {pages > 1 ? locale === 'fr' ? ` Page ${page} sur ${pages}.` : locale === 'de' ? ` Seite ${page} von ${pages}.` : locale === 'zh-CN' ? ` 第 ${page} / ${pages} 页。` : locale === 'es' || locale === 'pt' ? ` Página ${page} de ${pages}.` : ` Page ${page} of ${pages}.` : ''}
          </p>

          {libraryGames.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {libraryGames.map((game, index) => (
                <GameCollectionCard
                  coverAlt={config.coverAlt}
                  game={game}
                  isPriority={index < 2}
                  key={getGameId(game)}
                  locale={locale}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-lg border border-white/10 bg-white/5 p-10 text-center text-white/65">
              {config.unavailableMessage}
            </div>
          )}

          {pages > 1 ? (
            <CollectionPagination
              currentPage={page}
              locale={locale}
              pages={pages}
              routePath={config.routePath}
            />
          ) : null}
        </div>
      </section>

      <section className="arcade-section arcade-editorial border-b text-neutral-content">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,0.9fr)] lg:px-8">
          <article>
            <h2 className="max-w-2xl text-3xl font-black leading-tight text-white sm:text-4xl">
              {config.articleTitle}
            </h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-white/70">
              {config.articleParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {config.relatedGuide ? (
              <aside className="mt-7 rounded-xl border border-primary/25 bg-primary/10 p-5">
                <h3 className="font-bold text-white">{locale === 'fr' ? 'Guide associé (anglais)' : locale === 'de' ? 'Weiterführende Anleitung (Englisch)' : locale === 'es' ? 'Guía relacionada (inglés)' : locale === 'pt' ? 'Guia relacionado (inglês)' : 'Related guide'}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">{locale === 'fr' ? 'Consultez le guide en anglais pour en savoir plus.' : locale === 'de' ? 'Lies die englische Anleitung für weitere Informationen.' : locale === 'es' ? 'Lee la guía para obtener más información sobre esta plataforma.' : locale === 'pt' ? 'Leia o guia para saber mais sobre esta plataforma.' : config.relatedGuide.description}</p>
                <a className="link link-primary mt-3 inline-block" href={config.relatedGuide.href}>{locale === 'fr' ? 'Lire le guide en anglais' : locale === 'de' ? 'Englische Anleitung lesen' : locale === 'es' ? 'Leer guía en inglés' : locale === 'pt' ? 'Ler guia em inglês' : config.relatedGuide.label}</a>
              </aside>
            ) : null}
            {locale === 'en' ? (
              <aside className="mt-4 rounded-xl border border-cyan-300/20 bg-cyan-300/[0.07] p-5">
                <h3 className="font-bold text-white">Playing ROMs in a browser</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">Check controls, save methods, browser storage and platform limitations before starting a long session.</p>
                <a className="link link-primary mt-3 inline-block" href="/en/blog/how-to-play-roms-in-browser">Read the browser ROM guide</a>
              </aside>
            ) : null}
          </article>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {config.benefits.map((benefit) => (
              <article className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-5" key={benefit.title}>
                <span className="grid h-11 w-11 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-xl text-primary">
                  <CollectionIcon name={benefit.icon} />
                </span>
                <div>
                  <h3 className="font-bold text-white">{benefit.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-white/65">{benefit.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="arcade-section border-b text-neutral-content">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="arcade-section-title text-center text-3xl font-black text-white">{config.genresTitle}</h2>
          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {config.genres.map((genre) => (
              <GenreLink
                game={findGenreGame(games, genre)}
                genre={genre}
                key={genre.name}
                locale={locale}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="arcade-section arcade-editorial border-t text-neutral-content">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="arcade-section-title text-center text-3xl font-black text-white">{locale === 'fr' || locale === 'de' || locale === 'it' ? getI18n(locale).detail.faq : locale === 'zh-CN' ? '常见问题' : locale === 'es' ? 'Preguntas frecuentes' : locale === 'pt' ? 'Perguntas frequentes' : 'Frequently Asked Questions'}</h2>
          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {config.faqs.map((faq) => (
              <details className="group py-1" key={faq.question}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold text-white">
                  {faq.question}
                  <i aria-hidden="true" className="ri-add-line text-xl transition group-open:rotate-45" />
                </summary>
                <p className="max-w-3xl pb-5 leading-7 text-white/70">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}

function CollectionPagination({
  currentPage,
  pages,
  routePath,
  locale,
}: {
  currentPage: number
  locale: Locale
  pages: number
  routePath: string
}) {
  const pageNumbers = getVisiblePageNumbers(currentPage, pages)

  return (
    <nav aria-label={locale === 'fr' || locale === 'de' || locale === 'it' ? getI18n(locale).home.page : locale === 'zh-CN' ? '游戏库分页' : locale === 'es' ? 'Paginación de juegos' : locale === 'pt' ? 'Paginação de jogos' : 'Game library pagination'} className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {currentPage > 1 ? (
        <a
          className="btn btn-sm border-white/15 bg-white/5 text-white hover:bg-white/10"
          href={getPlatformCollectionPagePath(routePath, currentPage - 1)}
          rel="prev"
        >
          <i aria-hidden="true" className="ri-arrow-left-line" />
          {locale === 'fr' || locale === 'de' || locale === 'it' ? getI18n(locale).home.previous : locale === 'zh-CN' ? '上一页' : locale === 'es' ? 'Anterior' : locale === 'pt' ? 'Anterior' : 'Previous'}
        </a>
      ) : null}

      {pageNumbers.map((pageNumber, index) => {
        const previousPage = pageNumbers[index - 1]

        return (
          <span className="contents" key={pageNumber}>
            {previousPage && pageNumber - previousPage > 1 ? (
              <span aria-hidden="true" className="px-1 text-white/45">…</span>
            ) : null}
            <a
              aria-current={pageNumber === currentPage ? 'page' : undefined}
              className={`btn btn-sm min-w-10 ${
                pageNumber === currentPage
                  ? 'btn-primary'
                  : 'border-white/15 bg-white/5 text-white hover:bg-white/10'
              }`}
              href={getPlatformCollectionPagePath(routePath, pageNumber)}
            >
              {pageNumber}
            </a>
          </span>
        )
      })}

      {currentPage < pages ? (
        <a
          className="btn btn-sm border-white/15 bg-white/5 text-white hover:bg-white/10"
          href={getPlatformCollectionPagePath(routePath, currentPage + 1)}
          rel="next"
        >
          {locale === 'fr' || locale === 'de' || locale === 'it' ? getI18n(locale).home.next : locale === 'zh-CN' ? '下一页' : locale === 'es' ? 'Siguiente' : locale === 'pt' ? 'Próxima' : 'Next'}
          <i aria-hidden="true" className="ri-arrow-right-line" />
        </a>
      ) : null}
    </nav>
  )
}

function getVisiblePageNumbers(currentPage: number, pages: number) {
  return Array.from(new Set([1, currentPage - 1, currentPage, currentPage + 1, pages]))
    .filter((page) => page >= 1 && page <= pages)
    .sort((left, right) => left - right)
}

function HeroGameCovers({
  games,
  label,
  locale,
}: {
  games: Array<PublicGame>
  label: string
  locale: Locale
}) {
  if (games.length === 0) {
    return (
      <div className="grid min-h-72 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/45">
        <i aria-hidden="true" className="ri-gamepad-line text-6xl" />
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2" aria-label={label}>
      {games.map((game, index) => (
        <CollectionGameLink
          className={`arcade-card group overflow-hidden transition hover:-translate-y-1 ${
            index % 2 === 0 ? 'lg:-translate-y-3' : 'lg:translate-y-3'
          }`}
          game={game}
          key={getGameId(game)}
          locale={locale}
        >
          <div className="aspect-[4/3] overflow-hidden bg-white/5">
            {game.game_cover ? (
              <img
                alt={game.name ?? label}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                decoding="async"
                fetchPriority={index === 0 ? 'high' : 'auto'}
                height="300"
                loading={index === 0 ? 'eager' : 'lazy'}
                src={game.game_cover}
                width="400"
              />
            ) : null}
          </div>
          <p className="line-clamp-1 px-3 py-2 text-sm font-semibold text-white">{game.name}</p>
        </CollectionGameLink>
      ))}
    </div>
  )
}

// Collection pages must not link to game detail pages that stay out of the index,
// so excluded titles open the browser player directly instead.
function CollectionGameLink({
  children,
  className,
  game,
  locale,
  onClick,
  withPreview = false,
}: {
  children: ReactNode
  className?: string
  game: PublicGame
  locale: Locale
  onClick?: () => void
  withPreview?: boolean
}) {
  const gameId = getGameId(game)

  if (canOpenGameDetailPage(game)) {
    return (
      <Link
        {...(withPreview ? gameCardPreviewHandlers : {})}
        className={className}
        onClick={onClick}
        params={{ gameId, locale }}
        search={{}}
        to="/$locale/games/$gameId"
      >
        {children}
      </Link>
    )
  }

  return (
    <Link
      className={className}
      onClick={onClick}
      params={{ gameId, locale }}
      search={{}}
      to="/$locale/games/$gameId/play"
    >
      {children}
    </Link>
  )
}

export function GameCollectionCard({
  coverAlt,
  game,
  isPriority,
  locale,
}: {
  coverAlt: string
  game: PublicGame
  isPriority: boolean
  locale: Locale
}) {
  const gameId = getGameId(game)

  return (
    <article className="arcade-card arcade-game-card group relative overflow-hidden transition hover:-translate-y-1">
      <CollectionGameLink className="block" game={game} locale={locale} withPreview>
        <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
          {game.game_cover ? (
            <img
              alt={`${game.name ?? 'Game'} ${coverAlt}`}
              className="h-full w-full object-cover"
              decoding="async"
              fetchPriority={isPriority ? 'high' : 'auto'}
              height="300"
              loading={isPriority ? 'eager' : 'lazy'}
              src={game.game_cover}
              width="400"
            />
          ) : null}
          <GameCardPreviewVideo src={game.game_video} />
          {locale === 'en' && game.play_device === 1 ? (
            <span className="absolute left-2 top-2 rounded-full border border-amber-300/30 bg-neutral/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-200">
              Desktop only
            </span>
          ) : null}
        </div>
        <h3 className="line-clamp-2 min-h-12 px-3 py-3 pr-12 text-sm font-semibold leading-snug text-white">
          {game.name}
        </h3>
      </CollectionGameLink>
      <Link
        aria-label={`${getI18n(locale).detail.play}: ${game.name ?? 'Game'}`}
        className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full bg-primary text-lg text-primary-content shadow-lg transition hover:scale-105 hover:brightness-110"
        params={{ gameId, locale }}
        to="/$locale/games/$gameId/play"
      >
        <i aria-hidden="true" className="ri-play-fill" />
      </Link>
    </article>
  )
}

function CompatibilityFact({
  icon,
  title,
  value,
}: {
  icon: string
  title: string
  value: string
}) {
  return (
    <article className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
      <i aria-hidden="true" className={`${icon} text-xl text-emerald-300`} />
      <h3 className="mt-3 font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-white/60">{value}</p>
    </article>
  )
}

export function getCollectionCompatibilitySummary(games: Array<PublicGame>) {
  return {
    desktopOnlyGames: games.filter((game) => game.play_device === 1).length,
    listedGames: games.length,
  }
}

function GenreLink({
  game,
  genre,
  locale,
}: {
  game?: PublicGame
  genre: GameCollectionGenre
  locale: Locale
}) {
  const content = (
    <>
      <CollectionIcon className="h-6 w-6 text-primary" name={genre.icon} />
      <span className="font-semibold">{genre.name}</span>
      <span className="text-xs leading-5 text-white/55">{genre.description}</span>
    </>
  )

  if (!game) {
    return <a className="grid gap-2 bg-white/[0.04] p-5 text-white transition hover:bg-white/10" href="#game-library">{content}</a>
  }

  return (
    <CollectionGameLink
      className="grid gap-2 bg-white/[0.04] p-5 text-white transition hover:bg-white/10"
      game={game}
      locale={locale}
    >
      {content}
    </CollectionGameLink>
  )
}

function findGenreGame(games: Array<PublicGame>, genre: GameCollectionGenre) {
  const matchTerms = genre.matchTerms ?? [genre.name]

  return games.find((game) =>
    game.categories?.some((category) =>
      matchTerms.some((term) => category.toLowerCase().includes(term.toLowerCase())),
    ),
  )
}

function getGameId(game: PublicGame) {
  return game.url_slug?.trim() || game._id?.trim() || ''
}

const collectionIconPaths = {
  ball: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-8 8.5h16M8 4.2c2.8 3.1 2.8 12.5 0 15.6m8-15.6c-2.8 3.1-2.8 12.5 0 15.6',
  bolt: 'M13 2 4.5 13H11l-1 9 9.5-13H13V2Z',
  boxing: 'M7 13V8.5a3.5 3.5 0 0 1 7 0V10h1a3 3 0 0 1 3 3v2a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-2h2Zm0 0h8',
  compass: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z',
  dumbbell: 'M4 9v6m3-8v10m10-10v10m3-8v6M7 12h10',
  flag: 'M6 21V4m0 1h10l-2 3 2 3H6',
  gamepad: 'M8 7h8a5 5 0 0 1 4.7 6.7l-1 3A2.5 2.5 0 0 1 15.5 18L14 16h-4l-1.5 2a2.5 2.5 0 0 1-4.2-1.3l-1-3A5 5 0 0 1 8 7Zm0 3v4m-2-2h4m6-1h.01m2 2h.01',
  grid: 'M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z',
  monitor: 'M3 5h18v12H3V5Zm6 16h6m-3-4v4',
  platform: 'M4 19h16M6 15h5v-4h4V7h3M8 6h.01',
  puzzle: 'M9 4h3a2 2 0 1 1 4 0h4v5a2 2 0 1 0 0 4v7h-7a2 2 0 1 0-4 0H4v-7a2 2 0 1 0 0-4V4h5Z',
  rocket: 'M14 4c2-1.4 4.4-1.8 6-1.8-.1 1.7-.6 4-2 6L13 13l-4-2-2-4 7-3Zm-5 7-3 1-3 3 5 1m5-3 1 5 3-3 1-3M7 18c-1 2-3 3-5 3 0-2 1-4 3-5',
  steering: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-7 8h14m-7 0v9m-5-9 2 4h6l2-4',
  swords: 'm5 4 15 15m-2-17-5 8 3 3 6-7V2h-4ZM4 16l4 4m-6 2 5-5',
  trophy: 'M8 4h8v4a4 4 0 0 1-8 0V4Zm0 2H4v1a4 4 0 0 0 4 4m8-5h4v1a4 4 0 0 1-4 4m-4 1v5m-4 4h8m-6-4h4',
  wand: 'm4 20 12-12m-9 0 1-3 1 3 3 1-3 1-1 3-1-3-3-1 3-1Zm10 8 .7-2 .8 2 2 .7-2 .8-.8 2-.7-2-2-.8 2-.7Z',
} as const

function CollectionIcon({ className = 'h-6 w-6', name }: { className?: string; name: CollectionIconName }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      <path d={collectionIconPaths[name]} />
    </svg>
  )
}
