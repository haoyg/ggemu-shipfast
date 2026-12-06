import type { ReactNode } from 'react'
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  useRouterState,
} from '@tanstack/react-router'

import { getGoogleConsentInitScript } from '#/lib/analytics'
import { observeCoreWebVitals, trackPagePerformance } from '#/lib/analytics'
import { ThirdPartyScripts } from '#/components/third-party-scripts'
import { getDocumentHeaders } from '#/lib/document-headers'
import { getFontPreloadLinks } from '#/lib/font-preload'
import { buildBrandedTitle } from '#/lib/home-seo'
import { getI18n } from '#/lib/i18n'
import { getI18nPayloadScript } from '#/lib/i18n/registry'
import { getPageErrorMessages, getPageNotFoundMessages } from '#/lib/page-messages'
import { getDocumentLang, getSeoOrigin } from '#/lib/seo'
import { buildNotFoundMeta, buildSeoMeta } from '#/lib/seo-meta'
import { serializeSiteConfig, siteConfig } from '#/lib/site-config'
import { getSiteThemeInitScript } from '#/lib/site-themes'
import { useEffect } from 'react'
import appCss from '../styles.css?url'

const defaultSocialImagePath = '/og.png'

function getDefaultSocialImage(origin?: string) {
  return origin ? `${origin}${defaultSocialImagePath}` : defaultSocialImagePath
}

function getPwaInstallInitScript() {
  return `
    window.__POKOPIE_INSTALL_PROMPT__=null;
    window.addEventListener('beforeinstallprompt',function(event){
      event.preventDefault();
      window.__POKOPIE_INSTALL_PROMPT__=event;
      window.dispatchEvent(new Event('pokopie:installprompt'));
    });
    if('serviceWorker' in navigator){
      var isLocalHost=location.hostname==='localhost'||location.hostname==='127.0.0.1'||location.hostname==='::1';
      if(isLocalHost){
        navigator.serviceWorker.getRegistrations().then(function(registrations){
          registrations.forEach(function(registration){registration.unregister();});
        });
        if('caches' in window){
          caches.keys().then(function(cacheNames){
            cacheNames.filter(function(cacheName){return cacheName.indexOf('pokopie-static-')===0;}).forEach(function(cacheName){caches.delete(cacheName);});
          });
        }
      }else{
        window.addEventListener('load',function(){
          navigator.serviceWorker.register('/sw.js').catch(function(){});
        },{once:true});
      }
    }
  `
}

export const Route = createRootRoute({
  headers: ({ matches }) =>
    getDocumentHeaders(
      matches.some((match) => String(match.routeId).startsWith('/embed/')),
    ),
  loader: () => getSeoOrigin(),
  head: ({ loaderData, matches, match }) => {
    const defaultSocialImage = getDefaultSocialImage(loaderData)
    const locale = getDocumentLang(matches.at(-1)?.pathname ?? '/')
    // The root route owns the not-found boundary for pages that are not under
    // a locale, so a global not-found means the root owns the head meta.
    const isNotFound = match.globalNotFound === true
    const fallbackSeo = getI18n(locale).homeSeo

    return {
      meta: [
        {
          charSet: 'utf-8',
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, viewport-fit=cover',
        },
        ...(isNotFound
          ? buildNotFoundMeta(locale)
          : buildSeoMeta({
              title: buildBrandedTitle(fallbackSeo.title, siteConfig.SITE_NAME),
              description: fallbackSeo.description,
              locale,
            })),
        {
          property: 'og:site_name',
          content: siteConfig.SITE_NAME,
        },
        {
          property: 'og:image',
          content: defaultSocialImage,
        },
        {
          name: 'twitter:image',
          content: defaultSocialImage,
        },
      ],
      links: [
        {
          rel: 'stylesheet',
          href: appCss,
        },
        ...getFontPreloadLinks(locale),
        {
          rel: 'icon',
          href: '/icon-192.png',
          type: 'image/png',
        },
        {
          rel: 'apple-touch-icon',
          href: '/icon-512.png',
        },
        {
          rel: 'manifest',
          href: '/manifest.webmanifest',
        },
      ],
    }
  },
  component: RootComponent,
  errorComponent: PageErrorComponent,
  notFoundComponent: RootNotFound,
  shellComponent: RootDocument,
})

function RootComponent() {
  return <Outlet />
}

function PageErrorComponent() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const locale = getDocumentLang(pathname)
  const messages = getPageErrorMessages(locale)
  const tagline = getI18n(locale).layout.tagline

  return (
    <main className="min-h-screen bg-base-100 px-4 py-16 text-base-content sm:px-6 lg:px-8">
      <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center text-center">
        <img
          alt={siteConfig.SITE_NAME}
          className="h-20 w-20 rounded-2xl object-contain"
          height="128"
          src="/logo-128.png"
          width="128"
        />
        <h1 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
          {siteConfig.SITE_NAME}
        </h1>
        <p className="mt-2 max-w-full truncate text-base font-medium text-primary">
          {tagline}
        </p>
        <h2 className="mt-8 text-2xl font-semibold leading-tight sm:text-3xl">
          {messages.title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-base-content/70">
          {messages.description}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button className="btn btn-primary" onClick={() => window.location.reload()}>{messages.retry}</button>
          <a className="btn" href={`/${locale}`}>{messages.browse}</a>
        </div>
      </section>
    </main>
  )
}

function RootNotFound() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const locale = getDocumentLang(pathname)
  const messages = getPageNotFoundMessages(locale)

  return (
    <main className="min-h-screen bg-base-100 px-4 py-16 text-base-content sm:px-6 lg:px-8">
      <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center text-center">
        <img
          alt={siteConfig.SITE_NAME}
          className="h-20 w-20 rounded-2xl object-contain"
          height="128"
          src="/logo-128.png"
          width="128"
        />
        <h1 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
          {messages.title}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-base-content/70">
          {messages.description}
        </p>
        <Link className="btn btn-primary mt-8" params={{ locale }} to="/$locale">
          <i className="ri-home-5-line" />
          {messages.browse}
        </Link>
      </section>
    </main>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  useEffect(() => {
    const schedule = 'requestIdleCallback' in window
      ? (window as Window & { requestIdleCallback: (callback: () => void) => number }).requestIdleCallback
      : (callback: () => void) => window.setTimeout(callback, 0)
    const id = schedule(() => trackPagePerformance(pathname))
    return () => {
      const cancelIdleCallback = (window as Window & {
        cancelIdleCallback?: (handle: number) => void
      }).cancelIdleCallback
      if (cancelIdleCallback) {
        cancelIdleCallback(id)
      } else {
        window.clearTimeout(id)
      }
    }
  }, [])

  useEffect(() => observeCoreWebVitals(pathname), [pathname])

  return (
    <html lang={getDocumentLang(pathname)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: getGoogleConsentInitScript() }} />
        <script
          dangerouslySetInnerHTML={{
            __html: getSiteThemeInitScript(),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: getPwaInstallInitScript(),
          }}
        />
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.__SITE_CONFIG__=${serializeSiteConfig()}`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: getI18nPayloadScript(getDocumentLang(pathname)),
          }}
        />
        <ThirdPartyScripts pathname={pathname} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
