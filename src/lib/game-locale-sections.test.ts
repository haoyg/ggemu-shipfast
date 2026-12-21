import { describe, expect, it } from 'vitest'
import type { Locale, PublicGame } from '#/lib/ggemu'
import { getGameEditorial } from './game-editorial'
import { getIndexableGameRouteIds, isIndexableGameDetail } from './game-index-policy'
import {
  getGameLocaleSection,
  getGameLocaleSectionRouteIds,
} from './game-locale-sections'
import { simplifiedCharacters } from './simplified-chinese-characters'

const chineseGameLocales: ReadonlyArray<Locale> = ['zh-CN', 'zh-TW']

function splitSentences(value: string) {
  return value
    .split(/(?<=[。！？；])/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
}

function getSectionTexts(section: NonNullable<ReturnType<typeof getGameLocaleSection>>) {
  return [
    ...section.howToPlay,
    ...section.faq.map((item) => item.answer),
    ...section.tips,
  ]
}

describe('game locale sections', () => {
  it('gives every indexable Chinese page without editorial its own sections', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      for (const locale of chineseGameLocales) {
        if (!isIndexableGameDetail(game, locale)) continue
        if (getGameEditorial(game, locale)) continue
        if (!getGameLocaleSection(routeId, locale)) missing.push(`${locale}:${routeId}`)
      }
    }

    expect(missing).toEqual([])
  })

  it('writes the steps, the questions and the tips of every page', () => {
    const wrong: string[] = []

    for (const locale of chineseGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        if (section.howToPlay.length < 3 || section.howToPlay.length > 4) wrong.push(`${locale}:${routeId}:steps`)
        if (section.faq.length < 2 || section.faq.length > 3) wrong.push(`${locale}:${routeId}:faq`)
        if (section.tips.length !== 3) wrong.push(`${locale}:${routeId}:tips`)

        for (const step of section.howToPlay) {
          if (step.length < 8 || step.length > 60) wrong.push(`${locale}:${routeId}:step-length`)
        }

        for (const item of section.faq) {
          if (!item.question.trim() || !item.answer.trim()) wrong.push(`${locale}:${routeId}:faq-empty`)
        }

        for (const tip of section.tips) {
          if (tip.length < 8 || tip.length > 80) wrong.push(`${locale}:${routeId}:tip-length`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps the sections in Chinese', () => {
    const wrong: string[] = []

    for (const locale of chineseGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        for (const text of getSectionTexts(section)) {
          const hasHan = /[　-鿿]/.test(text)
          const hasKana = /[぀-ゟ゠-ヿ]/.test(text)
          const hasHangul = /[가-힯]/.test(text)

          if (!hasHan) wrong.push(`${locale}:${routeId}`)
          if (hasKana || hasHangul) wrong.push(`${locale}:${routeId}`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps the Traditional Chinese sections free of Simplified characters', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleSectionRouteIds('zh-TW')) {
      const section = getGameLocaleSection(routeId, 'zh-TW')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        const simplified = [...simplifiedCharacters].find((character) => text.includes(character))
        if (simplified) wrong.push(`${routeId}:${simplified}`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a sentence inside one language', () => {
    const repeated: string[] = []

    for (const locale of chineseGameLocales) {
      const sentences = new Map<string, string>()

      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        for (const text of getSectionTexts(section)) {
          for (const sentence of splitSentences(text)) {
            const owner = sentences.get(sentence)
            if (owner) repeated.push(`${locale}:${owner}:${routeId}:${sentence}`)
            sentences.set(sentence, routeId)
          }
        }
      }
    }

    expect(repeated).toEqual([])
  })

  it('writes the Traditional Chinese sections instead of converting the Simplified ones', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleSectionRouteIds('zh-TW')) {
      const simplified = getGameLocaleSection(routeId, 'zh-CN')
      const traditional = getGameLocaleSection(routeId, 'zh-TW')
      if (!simplified || !traditional) continue

      const shared = getSectionTexts(traditional).filter((text) => getSectionTexts(simplified).includes(text))
      if (shared.length > 0) wrong.push(routeId)
    }

    expect(wrong).toEqual([])
  })

  it('returns nothing for a page without sections', () => {
    expect(getGameLocaleSection('sonic-the-hedgehog-ps1-1991', 'zh-CN')).toBeUndefined()
  })
})
