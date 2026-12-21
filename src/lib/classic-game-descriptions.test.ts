import { describe, expect, it } from 'vitest'
import type { Locale } from '#/lib/ggemu'
import { getClassicGameDescription } from './classic-game-descriptions'
import { getClassicGameRouteIds } from './classic-game-index'
import { simplifiedCharacters } from './simplified-chinese-characters'

const classicGameLocales = [
  'ja',
  'ko',
  'es',
  'pt',
  'fr',
  'de',
  'it',
  'zh-CN',
  'zh-TW',
] as const satisfies ReadonlyArray<Locale>

const chineseGameLocales: ReadonlyArray<Locale> = ['zh-CN', 'zh-TW']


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
        if (chineseGameLocales.includes(locale)) {
          if (hasHangul || hasKana) wrong.push(`${locale}:${routeId}`)
          if (!hasHan) wrong.push(`${locale}:${routeId}`)
        }
        if (locale !== 'ja' && locale !== 'ko' && !chineseGameLocales.includes(locale) && hasHan) {
          wrong.push(`${locale}:${routeId}`)
        }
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

  it('keeps the Chinese copy in Chinese and says where the game is played', () => {
    const wrong: string[] = []

    for (const routeId of getClassicGameRouteIds()) {
      for (const locale of chineseGameLocales) {
        const description = getClassicGameDescription(routeId, locale) ?? ''
        const browser = locale === 'zh-CN' ? '浏览器' : '瀏覽器'

        if (!description.includes(browser)) wrong.push(`${locale}:${routeId}`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps the Traditional Chinese copy free of Simplified characters', () => {
    const wrong: string[] = []

    for (const routeId of getClassicGameRouteIds()) {
      const description = getClassicGameDescription(routeId, 'zh-TW') ?? ''
      const simplified = [...simplifiedCharacters].find((character) =>
        description.includes(character),
      )

      if (simplified) wrong.push(`${routeId}:${simplified}`)
    }

    expect(wrong).toEqual([])
  })

  it('returns nothing for a game outside the classic list', () => {
    expect(getClassicGameDescription('sonic-the-hedgehog-ps1-1991', 'ja')).toBeUndefined()
  })
})
