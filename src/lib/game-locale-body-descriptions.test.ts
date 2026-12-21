import { describe, expect, it } from 'vitest'
import type { Locale } from '#/lib/ggemu'
import { getClassicGameRouteIds } from './classic-game-index'
import {
  getGameLocaleBodyDescription,
  getGameLocaleBodyDescriptionRouteIds,
} from './game-locale-body-descriptions'
import { simplifiedCharacters } from './simplified-chinese-characters'

const chineseGameLocales: ReadonlyArray<Locale> = ['zh-CN', 'zh-TW']

function splitSentences(value: string) {
  return value
    .split(/(?<=[。！？])/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
}

describe('game locale body descriptions', () => {
  it('gives every classic game a body paragraph in both Chinese languages', () => {
    const missing: string[] = []

    for (const routeId of getClassicGameRouteIds()) {
      for (const locale of chineseGameLocales) {
        if (!getGameLocaleBodyDescription(routeId, locale)) {
          missing.push(`${locale}:${routeId}`)
        }
      }
    }

    expect(missing).toEqual([])
  })

  it('keeps the body copy in Chinese', () => {
    const wrong: string[] = []

    for (const locale of chineseGameLocales) {
      for (const routeId of getGameLocaleBodyDescriptionRouteIds(locale)) {
        const description = getGameLocaleBodyDescription(routeId, locale) ?? ''
        const hasHan = /[　-鿿]/.test(description)
        const hasKana = /[぀-ゟ゠-ヿ]/.test(description)
        const hasHangul = /[가-힯]/.test(description)

        if (!hasHan) wrong.push(`${locale}:${routeId}`)
        if (hasKana || hasHangul) wrong.push(`${locale}:${routeId}`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps the Traditional Chinese body copy free of Simplified characters', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('zh-TW')) {
      const description = getGameLocaleBodyDescription(routeId, 'zh-TW') ?? ''
      const simplified = [...simplifiedCharacters].find((character) =>
        description.includes(character),
      )

      if (simplified) wrong.push(`${routeId}:${simplified}`)
    }

    expect(wrong).toEqual([])
  })

  it('keeps every body paragraph long enough to read as a page body', () => {
    const wrong: string[] = []

    for (const locale of chineseGameLocales) {
      for (const routeId of getGameLocaleBodyDescriptionRouteIds(locale)) {
        const description = getGameLocaleBodyDescription(routeId, locale) ?? ''

        if (description.length < 60) wrong.push(`${locale}:${routeId}`)
        if (description.length > 220) wrong.push(`${locale}:${routeId}`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a paragraph or a sentence inside one language', () => {
    const repeated: string[] = []

    for (const locale of chineseGameLocales) {
      const paragraphs = new Map<string, string>()
      const sentences = new Map<string, string>()

      for (const routeId of getGameLocaleBodyDescriptionRouteIds(locale)) {
        const description = getGameLocaleBodyDescription(routeId, locale) ?? ''

        if (paragraphs.has(description)) repeated.push(`${locale}:${routeId}`)
        paragraphs.set(description, routeId)

        for (const sentence of splitSentences(description)) {
          const owner = sentences.get(sentence)
          if (owner) repeated.push(`${locale}:${owner}:${routeId}`)
          sentences.set(sentence, routeId)
        }
      }
    }

    expect(repeated).toEqual([])
  })

  it('returns nothing for a page without a body paragraph', () => {
    expect(getGameLocaleBodyDescription('sonic-the-hedgehog-ps1-1991', 'zh-CN')).toBeUndefined()
  })
})
