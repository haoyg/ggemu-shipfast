import { describe, expect, it } from 'vitest'

import { buildNotFoundMeta, buildSeoMeta } from '#/lib/seo-meta'
import { Route as RootRoute } from './__root'

describe('not found meta', () => {
  it('keeps the 404 title out of the homepage title', () => {
    const meta = buildNotFoundMeta('en')

    expect(meta).toContainEqual({ title: 'Page not found | POKOPIE' })
    expect(meta).toContainEqual({ name: 'robots', content: 'noindex,nofollow' })
    expect(meta).toContainEqual({ property: 'og:locale', content: 'en_US' })
  })

  it('uses the locale of the request', () => {
    const meta = buildNotFoundMeta('ja')

    expect(meta).toContainEqual({ property: 'og:locale', content: 'ja_JP' })
    expect(meta).toContainEqual({
      property: 'og:title',
      content: 'ページが見つかりません | POKOPIE',
    })
  })

  it('declares a root not-found boundary so root pages own their 404 meta', () => {
    expect(RootRoute.options.notFoundComponent).toBeTypeOf('function')
  })
})

describe('seo meta', () => {
  it('builds the same social tags for every page', () => {
    const meta = buildSeoMeta({
      title: 'Contra | POKOPIE',
      description: 'Play Contra online.',
      locale: 'en',
      url: 'https://pokopie.com/en/games/contra-nes-1988',
    })

    expect(meta).toContainEqual({ title: 'Contra | POKOPIE' })
    expect(meta).toContainEqual({
      name: 'description',
      content: 'Play Contra online.',
    })
    expect(meta).toContainEqual({
      property: 'og:url',
      content: 'https://pokopie.com/en/games/contra-nes-1988',
    })
    expect(meta).toContainEqual({ name: 'twitter:card', content: 'summary_large_image' })
  })

  it('does not repeat the same attribute key', () => {
    const meta = buildSeoMeta({
      title: 'Contra | POKOPIE',
      description: 'Play Contra online.',
      locale: 'en',
    })

    const keys = meta.map((entry) => entry.name ?? entry.property ?? 'title')

    expect(new Set(keys).size).toBe(keys.length)
  })
})
