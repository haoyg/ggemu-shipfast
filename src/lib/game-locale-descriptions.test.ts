import { describe, expect, it } from 'vitest'

import type { Locale } from '#/lib/ggemu'
import { getLocaleGameDescription, getLocaleGameDescriptionRouteIds } from './game-locale-descriptions'

const localeGameLocales = ['ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const satisfies ReadonlyArray<Locale>

const localizedGameRouteIds = [
  'battle-city-nes-1985',
  'contra-nes-1988',
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997',
  'crash-bandicoot-ps1-1996',
  'double-dragon-ii-revenge-nes-1989',
  'geometry-dash-advance-gba-2025',
  'harry-potter-and-the-philosopher-s-stone-ps1-2001',
  'paperboy-n64-1999',
  'pok-mon-heartgold-version-nds-2009',
  'pokemon-emerald-gba-2004',
  'pokemon-leafgreen-game-boy-advance-2004',
  'pokemon-ruby-gba-2002',
  'prince-of-persia-the-sands-of-time-java-2003',
  'rhythm-heaven-nds-2008',
  'super-mario-bros-nes-1985',
  'theme-hospital-dos-1997',
]

describe('localized game descriptions', () => {
  it('covers the same games in every translated locale', () => {
    for (const locale of localeGameLocales) {
      const routeIds = localizedGameRouteIds.filter((routeId) => getLocaleGameDescription(routeId, locale))

      expect(routeIds, locale).toEqual(localizedGameRouteIds)
    }
  })

  it('knows only the reviewed games', () => {
    expect(getLocaleGameDescriptionRouteIds().sort()).toEqual(localizedGameRouteIds)
  })

  it('keeps the copy in the script of its locale', () => {
    const wrong: string[] = []

    for (const routeId of localizedGameRouteIds) {
      for (const locale of localeGameLocales) {
        const description = getLocaleGameDescription(routeId, locale) ?? ''
        const hasHangul = /[가-힯]/.test(description)
        const hasKana = /[぀-ゟ゠-ヿ]/.test(description)
        const hasHan = /[　-鿿]/.test(description)

        if (locale === 'ja' && hasHangul) wrong.push(`${locale}:${routeId}`)
        if (locale === 'ko' && hasKana) wrong.push(`${locale}:${routeId}`)
        if (locale !== 'ja' && locale !== 'ko' && hasHan) wrong.push(`${locale}:${routeId}`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('says the game runs in the browser', () => {
    const missing: string[] = []

    for (const routeId of localizedGameRouteIds) {
      for (const locale of localeGameLocales) {
        const description = getLocaleGameDescription(routeId, locale) ?? ''

        if (!/browser|Browser|ブラウザー|ブラウザ|브라우저|navegador|navigateur/i.test(description)) {
          missing.push(`${locale}:${routeId}`)
        }
      }
    }

    expect(missing).toEqual([])
  })

  it('keeps every description long enough to read as a page intro', () => {
    const tooShort: string[] = []

    for (const routeId of localizedGameRouteIds) {
      for (const locale of localeGameLocales) {
        const description = getLocaleGameDescription(routeId, locale) ?? ''

        if (description.trim().length < 40) tooShort.push(`${locale}:${routeId}`)
      }
    }

    expect(tooShort).toEqual([])
  })

  it('returns nothing for a game outside the reviewed list', () => {
    expect(getLocaleGameDescription('sonic-the-hedgehog-ps1-1991', 'ja')).toBeUndefined()
  })
})
