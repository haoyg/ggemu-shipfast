import { describe, expect, it, vi } from 'vitest'

import type { LocaleBundle } from './registry'

const frenchBundle: LocaleBundle = {
  messages: {
    layout: {
      games: 'Accueil',
      live: 'Direct',
      explore: 'Explorer',
      playMyRom: 'Jouer ma ROM',
      blog: 'Blog',
      guides: 'Guides',
      about: 'À propos',
      legal: 'Mentions légales',
      privacyPolicy: 'Confidentialité',
      termsOfService: 'Conditions',
      copyrightRemoval: 'Retrait de contenu',
      theme: 'Thème',
      language: 'Langue',
      skipToContent: 'Aller au contenu',
      tagline: 'Jouez à POKOPIE',
      copyright: 'Copyright',
      disclaimer: 'Avertissement',
      footer: 'Pied de page',
    },
    home: {} as never,
    homeSeo: {} as never,
    homeContent: {} as never,
    detail: {} as never,
    about: {} as never,
    blog: {} as never,
    live: {} as never,
  },
  homeFaqs: { title: 'Questions', subtitle: 'Infos', items: [] },
  blogFaqs: { title: 'Questions', subtitle: 'Infos', items: [] },
}

describe('locale bundle registry', () => {
  it('serves the copy of a registered locale', async () => {
    const { getLocaleBundle } = await import('./registry')

    expect(getLocaleBundle('en')?.messages.layout.tagline).toBe(
      'Play Retro Games on POKOPIE',
    )
  })

  it('serves the copy that the server injected into the document', async () => {
    vi.resetModules()
    window.__POKOPIE_I18N__ = { locale: 'fr', bundle: frenchBundle }

    const { getLocaleBundle } = await import('./registry')

    expect(getLocaleBundle('fr')?.messages.layout.tagline).toBe('Jouez à POKOPIE')
    expect(getLocaleBundle('en')).toBeUndefined()

    delete window.__POKOPIE_I18N__
  })

  it('builds a payload script that carries the copy of the locale', async () => {
    const { registerAllLocaleBundles } = await import('./server-bundles')
    registerAllLocaleBundles()

    const { getI18nPayloadScript } = await import('./registry')
    const script = getI18nPayloadScript('en')

    expect(script.startsWith('window.__POKOPIE_I18N__=')).toBe(true)
    expect(script).toContain('Play Retro Games on POKOPIE')
  })
})
