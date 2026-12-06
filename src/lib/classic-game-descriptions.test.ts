import { describe, expect, it } from 'vitest'
import type { Locale } from '#/lib/ggemu'
import { getClassicGameDescription } from './classic-game-descriptions'
import { getClassicGameRouteIds } from './classic-game-index'

const classicGameLocales = ['ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const satisfies ReadonlyArray<Locale>

describe('classic game descriptions', () => {
  it('gives every classic game a description in every translated locale', () => {
    const missing: string[] = []

    for (const routeId of getClassicGameRouteIds()) {
      for (const locale of classicGameLocales) {
        if (!getClassicGameDescription(routeId, locale)) {
          missing.push(`${locale}:${routeId}`)
        }
      }
    }

    expect(missing).toEqual([])
  })

  it('keeps the copy in the script of its locale', () => {
    const wrong: string[] = []

    for (const routeId of getClassicGameRouteIds()) {
      for (const locale of classicGameLocales) {
        const description = getClassicGameDescription(routeId, locale) ?? ''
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

  it('keeps every description long enough to read as a page intro', () => {
    const tooShort: string[] = []

    for (const routeId of getClassicGameRouteIds()) {
      for (const locale of classicGameLocales) {
        const description = getClassicGameDescription(routeId, locale) ?? ''
        if (description.trim().length < 40) tooShort.push(`${locale}:${routeId}`)
      }
    }

    expect(tooShort).toEqual([])
  })

  it('returns nothing for a game outside the classic list', () => {
    expect(getClassicGameDescription('sonic-the-hedgehog-ps1-1991', 'ja')).toBeUndefined()
  })
})
