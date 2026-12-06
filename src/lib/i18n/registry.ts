import type { Locale } from '#/lib/ggemu'
import type { HomeFaqs, I18nMessages } from './types'

export type LocaleBundle = {
  messages: I18nMessages
  homeFaqs: HomeFaqs
  blogFaqs: HomeFaqs
}

declare global {
  interface Window {
    __POKOPIE_I18N__?: {
      bundle: LocaleBundle
      locale: Locale
    }
  }
}

const bundles = new Map<Locale, LocaleBundle>()

export function registerLocaleBundle(locale: Locale, bundle: LocaleBundle) {
  bundles.set(locale, bundle)
}

/**
 * Returns the copy of one locale. The server registers every locale when the
 * worker boots, and the browser reads the copy that the server injected into
 * the document, so the client bundle never ships the other locales.
 */
export function getLocaleBundle(locale: Locale): LocaleBundle | undefined {
  const registered = bundles.get(locale)

  if (registered) {
    return registered
  }

  if (typeof window === 'undefined') {
    return undefined
  }

  const injected = window.__POKOPIE_I18N__

  return injected?.locale === locale ? injected.bundle : undefined
}

/**
 * Builds the script that hands the copy of the current locale to the browser.
 * The server and the browser render the same string, so the payload stays
 * identical during hydration.
 */
export function getI18nPayloadScript(locale: Locale) {
  const bundle = getLocaleBundle(locale)
  const payload = bundle ? { bundle, locale } : undefined

  return `window.__POKOPIE_I18N__=${JSON.stringify(payload)}`
}
