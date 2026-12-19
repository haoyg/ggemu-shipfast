import { registerAllLocaleBundles } from '#/lib/i18n/server-bundles'

// The server registers the locale copy when the worker boots. The tests run
// without a worker, so they register the same bundles here.
registerAllLocaleBundles()

// Vitest copies the jsdom window onto the global object but leaves the web
// storage behind, so the tests find no window.localStorage. The jsdom window
// still holds the real storage, so put it back and keep the browser
// behaviour, including the quota errors and the shared Storage prototype.
const testGlobal = globalThis as typeof globalThis & {
  jsdom?: { window?: { localStorage?: Storage; sessionStorage?: Storage } }
}
const jsdomWindow = testGlobal.jsdom?.window
const testWindow = typeof window === 'undefined' ? undefined : window

if (jsdomWindow && testWindow) {
  for (const key of ['localStorage', 'sessionStorage'] as const) {
    const source = jsdomWindow[key]
    if (!source || testWindow[key]) continue

    Object.defineProperty(testWindow, key, {
      value: source,
      configurable: true,
      writable: true,
    })
  }
}
