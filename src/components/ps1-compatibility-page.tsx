import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

import { SiteLayout } from '#/components/site-layout'
import type { Ps1CompatibilityCopy } from '#/lib/compatibility/types'
import {
  evaluateBrowserReadiness,
  type BrowserCapabilityFlags,
} from '#/lib/browser-compatibility'
import type { Locale } from '#/lib/ggemu'

type CapabilityDisplay = Ps1CompatibilityCopy['capabilities'][number]

export function Ps1CompatibilityPage({
  copy,
  locale = 'en',
}: {
  copy: Ps1CompatibilityCopy
  locale?: Locale
}) {
  const [capabilities, setCapabilities] = useState<BrowserCapabilityFlags | null>(null)

  function runCheck() {
    setCapabilities(detectBrowserCapabilities())
  }

  useEffect(() => {
    runCheck()
  }, [])

  const readiness = capabilities
    ? evaluateBrowserReadiness(capabilities)
    : null

  return (
    <SiteLayout
      locale={locale}
      localePaths={{
        fr: '/fr/ps1-compatibility', de: '/de/ps1-compatibility',
        it: '/it/ps1-compatibility',
  es: '/es/ps1-compatibility',
  pt: '/pt/ps1-compatibility',
        'zh-TW': '/zh-TW/ps1-compatibility',
        ko: '/ko/ps1-compatibility',
        'zh-CN': '/zh-CN/ps1-compatibility',
        en: '/en/ps1-compatibility',
        ja: '/ja/ps1-compatibility',
      }}
    >
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(236,72,153,0.2),transparent_28rem),radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_30rem)] bg-neutral text-neutral-content">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:px-8 lg:py-20">
          <div className="min-w-0 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">POKOPIE Lab</p>
            <h1 className="mt-3 break-words text-4xl font-black leading-tight text-white [overflow-wrap:anywhere] sm:text-5xl">
              {copy.page.hero}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
              {copy.page.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="btn btn-primary" onClick={runCheck} type="button">
                <i aria-hidden="true" className="ri-pulse-line" />
                {copy.page.run}
              </button>
              <Link className="btn border-white/25 bg-white/5 text-white hover:border-white/45 hover:bg-white/10" to="/$locale/ps1-games" params={{ locale }}>
                {copy.page.browse}
                <i aria-hidden="true" className="ri-arrow-right-line" />
              </Link>
            </div>
          </div>

          <ReadinessSummary copy={copy} readiness={readiness} />
        </div>
      </section>

      <section className="border-b border-white/10 bg-neutral text-neutral-content">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-black text-white">{copy.page.results}</h2>
              <p className="mt-2 max-w-2xl leading-7 text-white/65">
                {copy.page.local}
              </p>
            </div>
            <p className="text-sm text-white/45">{copy.details.update}</p>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] shadow-xl">
            <div className="hidden grid-cols-[minmax(12rem,0.8fr)_7rem_minmax(18rem,1.4fr)_9rem] gap-4 border-b border-white/10 bg-white/[0.07] px-5 py-3.5 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-white/65 md:grid">
              <span>{copy.details.capability}</span>
              <span>{copy.details.priority}</span>
              <span>{copy.details.why}</span>
              <span>{copy.details.result}</span>
            </div>
            <div className="divide-y divide-white/10">
              {copy.capabilities.map((definition) => (
                <CapabilityRow
                  available={capabilities?.[definition.key]}
                  definition={definition}
                  key={definition.key}
                  priority={copy.details.priority}
                  status={copy.status}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-black/20 text-neutral-content">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
          <article>
            <h2 className="text-3xl font-semibold text-white">{copy.page.scoreTitle}</h2>
            <p className="mt-5 leading-8 text-white/70">
              {copy.details.score}
            </p>
          </article>
          <article>
            <h2 className="text-3xl font-semibold text-white">{copy.page.improveTitle}</h2>
            <ul className="mt-5 space-y-3 text-white/70">
              {copy.page.guide.map((item) => <GuideItem key={item}>{item}</GuideItem>)}
            </ul>
          </article>
        </div>
      </section>

      <section className="bg-neutral text-neutral-content">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:px-8">
          <article className="max-w-3xl">
            <h2 className="text-3xl font-black text-white">{copy.page.scopeTitle}</h2>
            <div className="mt-5 space-y-4 leading-8 text-white/70">
              <p>
                {copy.details.scope}
              </p>
              <p>
                {copy.details.variability}
              </p>
            </div>
          </article>

          <aside className="rounded-xl border border-white/10 border-l-4 border-l-primary bg-white/[0.05] p-5 shadow-lg">
            <h2 className="text-lg font-bold text-white">{copy.page.ownTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-white/65">
              {copy.page.ownDescription}
            </p>
            <Link
              className="btn btn-primary btn-sm mt-5"
              reloadDocument
              params={{ locale }}
              to="/$locale/play-my-rom"
            >
              {copy.page.openRom}
              <i aria-hidden="true" className="ri-arrow-right-line" />
            </Link>
          </aside>
        </div>
      </section>
    </SiteLayout>
  )
}

function ReadinessSummary({
  copy,
  readiness,
}: {
  copy: Ps1CompatibilityCopy
  readiness: ReturnType<typeof evaluateBrowserReadiness> | null
}) {
  const labels = copy.readiness
  const label = readiness?.label === 'Ready' ? labels.ready : readiness?.label === 'Not ready' ? labels.notReady : readiness?.label === 'Limited' ? labels.limited : labels.checking
  const tone =
    readiness?.label === 'Ready'
      ? 'text-success'
      : readiness?.label === 'Not ready'
        ? 'text-error'
        : 'text-warning'

  return (
    <aside aria-live="polite" className="rounded-xl border border-white/10 border-l-4 border-l-primary bg-black/20 p-6 shadow-xl backdrop-blur-sm">
      <p className="text-sm font-semibold text-white/55">{labels.browser}</p>
      <div className="mt-2 flex items-end justify-between gap-4">
        <strong className={`text-3xl ${tone}`}>{label}</strong>
        <span className="text-2xl font-bold text-white">{readiness?.score ?? '--'}/100</span>
      </div>
      <progress
        aria-label={labels.browser}
        className="progress progress-primary mt-5 w-full"
        max={100}
        value={readiness?.score ?? 0}
      />
      <p className="mt-3 text-xs leading-5 text-white/55">
        {labels.score}
      </p>
    </aside>
  )
}

function CapabilityRow({
  available,
  definition,
  priority,
  status,
}: {
  available: boolean | undefined
  definition: CapabilityDisplay
  priority: string
  status: Ps1CompatibilityCopy['status']
}) {
  return (
    <div className="grid gap-3 px-5 py-5 md:grid-cols-[minmax(12rem,0.8fr)_7rem_minmax(18rem,1.4fr)_9rem] md:items-center md:gap-4">
      <div className="flex items-center gap-3 text-[0.95rem] font-bold text-white">
        <i aria-hidden="true" className={`${definition.icon} text-[1.35rem] text-primary`} />
        {definition.label}
      </div>
      <div className="flex flex-wrap items-center gap-2 md:hidden">
        <span className="rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1 text-xs font-bold text-white/75">
          <span className="text-white/45">{priority} · </span>
          {definition.requirement}
        </span>
        <CapabilityStatus available={available} status={status} />
      </div>
      <span className="hidden w-fit rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1 text-xs font-bold text-white/75 md:inline-flex">
        <span className="sr-only">{priority}: </span>
        {definition.requirement}
      </span>
      <p className="text-sm leading-6 text-white/75">{definition.description}</p>
      <div className="hidden md:block">
        <CapabilityStatus available={available} status={status} />
      </div>
    </div>
  )
}

function CapabilityStatus({
  available,
  status,
}: {
  available: boolean | undefined
  status: Ps1CompatibilityCopy['status']
}) {
  return (
    <span
      className={`w-fit inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm font-bold ${
        available === undefined
          ? 'border-white/15 bg-white/[0.06] text-white/75'
          : available
            ? 'border-success/35 bg-success/15 text-success'
            : 'border-error/35 bg-error/15 text-error'
      }`}
    >
      <i
        aria-hidden="true"
        className={
          available === undefined
            ? 'ri-loader-4-line animate-spin'
            : available
              ? 'ri-checkbox-circle-fill'
              : 'ri-close-circle-fill'
        }
      />
      {available === undefined ? status.checking : available ? status.available : status.unavailable}
    </span>
  )
}

function GuideItem({ children }: { children: string }) {
  return (
    <li className="flex gap-3">
      <i aria-hidden="true" className="ri-check-line mt-1 text-primary" />
      <span>{children}</span>
    </li>
  )
}

function detectBrowserCapabilities(): BrowserCapabilityFlags {
  const canvas = document.createElement('canvas')
  const webgl2 = Boolean(canvas.getContext('webgl2'))

  return {
    wasm: typeof WebAssembly === 'object',
    webgl2,
    indexedDb: 'indexedDB' in window,
    gamepad: 'getGamepads' in navigator,
    fullscreen: Boolean(document.fullscreenEnabled),
    sharedArrayBuffer:
      window.crossOriginIsolated && typeof SharedArrayBuffer === 'function',
  }
}
