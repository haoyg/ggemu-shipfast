import { Link, useRouterState } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import type { Locale } from '#/lib/ggemu'
import { getI18n, getLocalizedPlatformLabel, normalizeLocale } from '#/lib/i18n'
import { getPlatformBrowseLabel, getPoweredByLabel } from '#/lib/locale-labels'
import { AnalyticsConsentControls } from '#/components/analytics-consent'
import { siteConfig } from '#/lib/site-config'
import { getSiteThemes, normalizeSiteTheme } from '#/lib/site-themes'
import { getPlatformCollectionPath } from '#/lib/platform-routes'
import { getGtaHubLabel, getGtaHubPath, isGtaHubLocale } from '#/lib/gta/routes'

const platformNavLinks = [
  { path: '/nes-games', label: 'NES' },
  { path: '/snes-games', label: 'SNES' },
  { path: '/gba-games', label: 'GBA' },
  { path: '/ps1-games', label: 'PS1' },
  { path: '/n64-games', label: 'N64' },
  { path: '/arcade-games', label: 'Arcade' },
  { path: '/sega-genesis-games', label: 'Sega Genesis' },
] as const

export function SiteLayout({
  children,
  headerActions,
  hideHeaderNav = false,
  locale,
  localePaths,
}: {
  children: ReactNode
  headerActions?: ReactNode
  hideHeaderNav?: boolean
  locale: Locale
  localePaths?: Partial<Record<Locale, string>>
}) {
  const t = getI18n(locale).layout
  const localizedPlatformNavLinks = platformNavLinks.map((link) => ({
    ...link,
    label: link.label === 'Arcade' ? getLocalizedPlatformLabel(link.label, locale) : link.label,
    href: getPlatformCollectionPath(`/en${link.path}`, locale),
  }))
  const location = useRouterState({ select: (state) => state.location })
  const siteThemes = getSiteThemes()
  const [theme, setTheme] = useState(() => normalizeSiteTheme(null))
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false)
  const [isLocaleMenuOpen, setIsLocaleMenuOpen] = useState(false)
  const themeMenuRef = useRef<HTMLDetailsElement>(null)
  const localeMenuRef = useRef<HTMLDetailsElement>(null)
  const canSwitchTheme = siteThemes.length > 1

  useEffect(() => {
    const storedTheme = normalizeSiteTheme(
      window.localStorage.getItem('retro-games-theme'),
    )
    setTheme(storedTheme)
    document.documentElement.dataset.theme = storedTheme
  }, [])

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      const target = event.target

      if (!(target instanceof Node)) {
        return
      }

      if (
        !themeMenuRef.current?.contains(target) &&
        !localeMenuRef.current?.contains(target)
      ) {
        setIsThemeMenuOpen(false)
        setIsLocaleMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [])

  function handleThemeChange(nextTheme: string) {
    setTheme(nextTheme)
    setIsThemeMenuOpen(false)
    document.documentElement.dataset.theme = nextTheme
    window.localStorage.setItem('retro-games-theme', nextTheme)
  }

  function handleLocaleChange(nextValue: string) {
    const nextLocale = normalizeLocale(nextValue)
    const nextPath = localePaths?.[nextLocale] ??
      location.pathname.replace(/^\/(zh-CN|zh-TW|en|ja|ko|es|pt|fr|de|it)(?=\/|$)/, `/${nextLocale}`)

    window.location.assign(nextPath)
  }

  return (
    <main className="site-shell min-h-screen overflow-x-hidden text-base-content">
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-content"
        href="#main-content"
      >
        {t.skipToContent}
      </a>
      <header className="site-header sticky top-0 z-40 border-b [padding-top:env(safe-area-inset-top)] backdrop-blur">
        <div className="navbar mx-auto max-w-[96rem] px-3 sm:px-6 lg:px-8">
          <div className="navbar-start min-w-[12rem] shrink-0 flex-none">
            <Link
              className="flex min-w-0 items-center gap-2 sm:gap-3"
              params={{ locale }}
              to="/$locale"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-lg bg-base-100 sm:h-10 sm:w-10">
                <img
                  alt={siteConfig.SITE_NAME}
                  className="h-full w-full object-contain"
                  height="128"
                  src="/logo-128.png"
                  width="128"
                />
              </span>
              <span className="min-w-0 leading-tight">
                <SiteBrandWordmark />
                <span className="hidden truncate text-xs text-base-content/55 sm:block">
                  {t.tagline}
                </span>
              </span>
            </Link>
          </div>

          {hideHeaderNav ? null : (
            <nav className="ml-6 hidden xl:flex">
              <ul className="menu menu-horizontal gap-1 px-1">
                <li>
                  <Link activeOptions={{ exact: true }} activeProps={{ className: 'active text-primary' }} params={{ locale }} to="/$locale">
                    <i className="ri-home-5-line" />
                    {t.games}
                  </Link>
                </li>
                {localizedPlatformNavLinks.map((link) => (
                  <li key={link.href}>
                    <a className={location.pathname === link.href ? 'active text-primary' : ''} href={link.href} title={getPlatformBrowseLabel(locale, link.label)}>
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    activeProps={{ className: 'active text-primary' }}
                    params={{ locale }}
                    reloadDocument
                    to="/$locale/play-my-rom"
                  >
                    <i className="ri-gamepad-line" />
                    {t.playMyRom}
                  </Link>
                </li>
                <li>
                  <Link activeProps={{ className: 'active text-primary' }} params={{ locale }} reloadDocument to="/$locale/live">
                    <i className="ri-live-line" />
                    {t.live}
                  </Link>
                </li>
                <li>
                  <Link activeProps={{ className: 'active text-primary' }} params={{ locale }} to="/$locale/blog">
                    <i className="ri-article-line" />
                    {t.blog}
                  </Link>
                </li>
                <li>
                  <Link activeProps={{ className: 'active text-primary' }} params={{ locale }} to="/$locale/guides">
                    <i className="ri-book-open-line" />
                    {locale === 'es' ? 'Guías (inglés)' : locale === 'pt' ? 'Guias (inglês)' : locale === 'ko' ? '가이드 (영어)' : locale === 'zh-TW' ? '指南（英文）' : 'Guides'}
                  </Link>
                </li>
                <li className="hidden 2xl:block">
                  <Link activeProps={{ className: 'active text-primary' }} params={{ locale }} reloadDocument to="/$locale/about">
                    <i className="ri-information-line" />
                    {t.about}
                  </Link>
                </li>
              </ul>
            </nav>
          )}

          <div className="navbar-end w-auto shrink-0 gap-1 sm:gap-2">
            {headerActions}

            {canSwitchTheme ? (
              <details
                className="dropdown dropdown-end"
                onToggle={(event) => setIsThemeMenuOpen(event.currentTarget.open)}
                open={isThemeMenuOpen}
                ref={themeMenuRef}
              >
                <summary
                  aria-label={t.theme}
                  className="btn btn-sm btn-ghost border border-base-300"
                  onClick={(event) => {
                    event.preventDefault()
                    setIsThemeMenuOpen((isOpen) => !isOpen)
                    setIsLocaleMenuOpen(false)
                  }}
                >
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {theme === 'light' ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></> : <path d="M20.5 13A9 9 0 0 1 11 3.5 9 9 0 1 0 20.5 13Z" />}
                  </svg>
                  <span className="hidden sm:inline">{t.theme}</span>
                </summary>
                <ul className="menu dropdown-content z-50 mt-3 max-h-96 w-56 overflow-y-auto rounded-box border border-base-300 bg-base-100 p-2 shadow-xl">
                  {siteThemes.map((nextTheme) => (
                    <li key={nextTheme}>
                      <button
                        className={theme === nextTheme ? 'active' : ''}
                        onClick={() => handleThemeChange(nextTheme)}
                        type="button"
                      >
                        <span
                          className="inline-block h-3 w-3 rounded-full bg-primary"
                          data-theme={nextTheme}
                        />
                        <span>{nextTheme === 'light' ? ({
  fr: "Clair", de: "Hell", it: "Chiaro",
  es: "Claro",
  pt: "Claro",
  'zh-TW': '淺色',
  ko: '밝게', en: 'Light', 'zh-CN': '浅色', ja: 'ライト' }[locale]) : ({
  fr: "Sombre", de: "Dunkel", it: "Scuro",
  es: "Oscuro",
  pt: "Escuro",
  'zh-TW': '深色',
  ko: '어둡게', en: 'Dark', 'zh-CN': '深色', ja: 'ダーク' }[locale])}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}

            <details
              className="dropdown dropdown-end"
              onToggle={(event) => setIsLocaleMenuOpen(event.currentTarget.open)}
              open={isLocaleMenuOpen}
              ref={localeMenuRef}
            >
              <summary
                aria-label={t.language}
                className="btn btn-sm btn-ghost border border-base-300"
                onClick={(event) => {
                  event.preventDefault()
                  setIsLocaleMenuOpen((isOpen) => !isOpen)
                  setIsThemeMenuOpen(false)
                }}
              >
                <i className="ri-global-line" />
                <span>{({
  fr: "FR", de: "DE", it: "IT",
  es: "ES",
  pt: "PT", 'zh-CN': '简中', 'zh-TW': '繁中', en: 'EN', ja: '日本語', ko: '한국어' })[locale]}</span>
              </summary>
              <ul className="menu dropdown-content z-50 mt-3 w-36 rounded-box border border-base-300 bg-base-100 p-2 shadow-xl">
                {(['en', 'zh-CN', 'zh-TW', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const).map((nextLocale) => (
                  <li key={nextLocale}>
                    <button className={locale === nextLocale ? 'active' : ''} onClick={() => handleLocaleChange(nextLocale)} type="button">
                      {({
  fr: "Français",
  de: "Deutsch",
  it: "Italiano",
  es: "Español",
  pt: "Português", en: 'English', 'zh-CN': '简体中文', 'zh-TW': '繁體中文', ja: '日本語', ko: '한국어' })[nextLocale]}
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>

        {hideHeaderNav ? null : (
          <nav
            aria-label={t.explore}
            className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-3 pb-2 [scrollbar-width:none] sm:px-6 xl:hidden [&::-webkit-scrollbar]:hidden"
          >
            <HeaderMobileLink
              icon="ri-home-5-line"
              label={t.games}
              locale={locale}
              to="/$locale"
            />
            {localizedPlatformNavLinks.slice(0, 5).map((link) => (
              <a
                className={`site-nav-link btn btn-ghost btn-sm min-h-11 shrink-0 gap-2 whitespace-nowrap ${
                  location.pathname === link.href ? 'btn-primary' : ''
                }`}
                href={link.href}
                key={link.href}
                title={getPlatformBrowseLabel(locale, link.label)}
              >
                {link.label}
              </a>
            ))}
            <HeaderMobileLink
              icon="ri-live-line"
              label={t.live}
              locale={locale}
              to="/$locale/live"
            />
            <HeaderMobileLink
              icon="ri-gamepad-line"
              label={t.playMyRom}
              locale={locale}
              to="/$locale/play-my-rom"
            />
            <HeaderMobileLink
              icon="ri-article-line"
              label={t.blog}
              locale={locale}
              to="/$locale/blog"
            />
            <HeaderMobileLink
              icon="ri-book-open-line"
              label={locale === 'es' ? 'Guías (inglés)' : locale === 'pt' ? 'Guias (inglês)' : locale === 'ko' ? '가이드 (영어)' : locale === 'zh-TW' ? '指南（英文）' : 'Guides'}
              locale={locale}
              to="/$locale/guides"
            />
            <HeaderMobileLink
              icon="ri-information-line"
              label={t.about}
              locale={locale}
              to="/$locale/about"
            />
          </nav>
        )}
      </header>

      <div id="main-content" tabIndex={-1}>
        {children}
      </div>

      <SiteFooter locale={locale} />
    </main>
  )
}

function HeaderMobileLink({
  icon,
  label,
  locale,
  to,
}: {
  icon: string
  label: string
  locale: Locale
  to:
    | '/$locale'
    | '/$locale/about'
    | '/$locale/blog'
    | '/$locale/guides'
    | '/$locale/live'
    | '/$locale/play-my-rom'
}) {
  return (
    <Link
      activeOptions={{ exact: to === '/$locale' }}
      activeProps={{ className: 'btn-primary' }}
      className="site-nav-link btn btn-ghost btn-sm min-h-11 shrink-0 gap-2 whitespace-nowrap"
      params={{ locale }}
      reloadDocument={to !== '/$locale' && to !== '/$locale/blog' && to !== '/$locale/guides'}
      to={to}
    >
      <i aria-hidden="true" className={icon} />
      {label}
    </Link>
  )
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getI18n(locale).layout

  return (
    <footer className="site-footer border-t text-neutral-content">
      <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-white/70 [padding-bottom:max(2rem,env(safe-area-inset-bottom))] sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto_auto] md:items-start">
          <section className="max-w-md">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-lg bg-white">
                <img
                  alt={siteConfig.SITE_NAME}
                  className="h-full w-full object-contain"
                  decoding="async"
                  height="128"
                  loading="lazy"
                  src="/logo-128.png"
                  width="128"
                />
              </span>
              <div>
                <SiteBrandWordmark />
              </div>
            </div>
            <p className="mt-4 leading-6">{t.footer}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                className="badge badge-sm badge-outline gap-2 border-white/20 p-3 text-white/80"
                href={`mailto:${siteConfig.SITE_EMAIL}`}
              >
                <i className="ri-mail-line" />
                {siteConfig.SITE_EMAIL}
              </a>
              <a
                className="badge badge-sm badge-outline gap-2 border-white/20 p-3 text-white/80"
                href="https://ggemu.com"
                rel="noopener noreferrer nofollow"
                target="_blank"
              >
                <i className="ri-flashlight-line" />
                {getPoweredByLabel(locale)}
              </a>
              <a
                className="inline-flex items-center"
                href="https://neeed.directory"
                rel="noopener noreferrer"
                target="_blank"
              >
                <img
                  alt="Featured on neeed.directory"
                  className="h-[40px] w-auto"
                  decoding="async"
                  height="40"
                  loading="lazy"
                  src="https://neeed.directory/badges/neeed-badge-light.svg"
                  width="139"
                />
              </a>
              <a
                className="inline-flex items-center"
                href="https://navfolders.com"
                rel="noopener noreferrer"
                target="_blank"
              >
                <img
                  alt="NavFolders"
                  className="h-[40px] w-auto"
                  decoding="async"
                  height="54"
                  loading="lazy"
                  src="https://navfolders.com/badge/nav_dark.svg"
                  width="200"
                />
              </a>
              <a
                className="inline-flex items-center"
                href="https://launchbuff.com/products/pokopie-uqly4x"
                rel="noopener noreferrer"
                target="_blank"
                title="Featured on LaunchBuff"
              >
                <img
                  alt="Featured on LaunchBuff"
                  className="h-[40px] w-auto"
                  decoding="async"
                  height="80"
                  loading="lazy"
                  src="https://launchbuff.com/badge-featured-light.svg"
                  width="256"
                />
              </a>
              <a
                className="inline-flex items-center"
                href="https://launchstag.com/p/pokopie"
                rel="noopener noreferrer"
                target="_blank"
              >
                <img
                  alt="Featured on Launchstag"
                  className="h-[40px] w-auto"
                  decoding="async"
                  height="62"
                  loading="lazy"
                  src="https://launchstag.com/badge-light.svg"
                  width="198"
                />
              </a>
              <a
                className="inline-flex items-center"
                href="https://www.producthunt.com/products/pokopie?utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-pokopie"
                rel="noopener noreferrer"
                target="_blank"
              >
                <img
                  alt="POKOPIE - Check if your browser is ready for web PS1 emulation | Product Hunt"
                  className="h-[40px] w-auto"
                  decoding="async"
                  height="54"
                  loading="lazy"
                  src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1242912&theme=light"
                  width="250"
                />
              </a>
            </div>
          </section>

          <nav className="md:min-w-32">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-white/45">
              {t.explore}
            </p>
            <div className="flex flex-col items-start gap-2">
              <Link className="link-hover link" params={{ locale }} to="/$locale">
                <i className="ri-home-5-line mr-1" />
                {t.games}
              </Link>
              {isGtaHubLocale(locale) ? (
                <a className="link-hover link" href={getGtaHubPath(locale)}>
                  <i aria-hidden="true" className="ri-car-line mr-1" />
                  {getGtaHubLabel(locale)}
                </a>
              ) : null}
              <Link
                className="link-hover link"
                params={{ locale }}
                reloadDocument
                to="/$locale/live"
              >
                <i className="ri-live-line mr-1" />
                {t.live}
              </Link>
              <Link
                className="link-hover link"
                params={{ locale }}
                reloadDocument
                to="/$locale/play-my-rom"
              >
                <i className="ri-gamepad-line mr-1" />
                {t.playMyRom}
              </Link>
              <Link className="link-hover link" params={{ locale }} to="/$locale/blog">
                <i className="ri-article-line mr-1" />
                {t.blog}
              </Link>
              <Link className="link-hover link" params={{ locale }} to="/$locale/guides">
                <i className="ri-book-open-line mr-1" />
                {locale === 'es' ? 'Guías (inglés)' : locale === 'pt' ? 'Guias (inglês)' : locale === 'ko' ? '가이드 (영어)' : locale === 'zh-TW' ? '指南（英文）' : 'Guides'}
              </Link>
              <a className="link-hover link" href={`/${locale}/ps1-compatibility`}>
                <i className="ri-pulse-line mr-1" />
                {locale === 'es' ? 'Compatibilidad PS1' : locale === 'pt' ? 'Compatibilidade PS1' : locale === 'ko' ? 'PS1 호환성 검사' : locale === 'zh-TW' ? 'PS1 相容性檢測' : locale === 'zh-CN' ? 'PS1 兼容性检测' : locale === 'ja' ? 'PS1 互換性チェック' : 'PS1 Compatibility'}
              </a>
              <Link
                className="link-hover link"
                params={{ locale }}
                reloadDocument
                to="/$locale/about"
              >
                <i className="ri-information-line mr-1" />
                {t.about}
              </Link>
            </div>
          </nav>

          <nav className="md:min-w-40">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-white/45">
              {t.legal}
            </p>
            <div className="flex flex-col items-start gap-2">
              <Link
                className="link-hover link"
                params={{ locale }}
                reloadDocument
                to="/$locale/privacy-policy"
              >
                {t.privacyPolicy}
              </Link>
              <Link
                className="link-hover link"
                params={{ locale }}
                reloadDocument
                to="/$locale/terms-of-service"
              >
                {t.termsOfService}
              </Link>
              <Link
                className="link-hover link"
                params={{ locale }}
                reloadDocument
                to="/$locale/copyright-removal"
              >
                {t.copyrightRemoval}
              </Link>
            </div>
          </nav>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5">
          <AnalyticsConsentControls locale={locale} />
          <p className="mt-4 font-medium text-white">{t.copyright}</p>
          <p className="mt-2 max-w-5xl leading-6 text-white/55">
            {t.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  )
}

function SiteBrandWordmark() {
  return (
    <span aria-label={siteConfig.SITE_NAME} className="site-brand-name text-base sm:text-lg">
      <span aria-hidden="true">P</span>
      <span aria-hidden="true" className="site-brand-o">O</span>
      <span aria-hidden="true">K</span>
      <span aria-hidden="true" className="site-brand-o">O</span>
      <span aria-hidden="true">P</span>
      <span aria-hidden="true" className="site-brand-i">I</span>
      <span aria-hidden="true">E</span>
    </span>
  )
}
