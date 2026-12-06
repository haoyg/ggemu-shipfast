import { describe, expect, it } from 'vitest'

import { getFontPreloadLinks } from '#/lib/font-preload'

describe('font preload links', () => {
  it('preloads the fonts used on every page', () => {
    const links = getFontPreloadLinks('en')

    expect(links.map((link) => link.href)).toEqual([
      '/fonts/tektur-latin-variable.woff2',
      '/fonts/space-grotesk-latin-variable.woff2',
    ])
  })

  it('adds the pixel font of the locale that uses it', () => {
    expect(getFontPreloadLinks('zh-CN').at(-1)?.href).toBe(
      '/fonts/fusion-pixel-12px-zh-hans.subset.woff2',
    )
    expect(getFontPreloadLinks('ja').at(-1)?.href).toBe(
      '/fonts/fusion-pixel-12px-ja.jis-subset.woff2',
    )
    expect(getFontPreloadLinks('fr')).toHaveLength(2)
  })

  it('marks the fonts as cross origin so they can be reused', () => {
    for (const link of getFontPreloadLinks('en')) {
      expect(link).toMatchObject({
        as: 'font',
        crossOrigin: 'anonymous',
        rel: 'preload',
        type: 'font/woff2',
      })
    }
  })
})
