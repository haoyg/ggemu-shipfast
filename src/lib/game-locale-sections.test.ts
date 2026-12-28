import { describe, expect, it } from 'vitest'
import type { Locale, PublicGame } from '#/lib/ggemu'
import { getGameEditorial } from './game-editorial'
import { getIndexableGameRouteIds, isIndexableGameDetail } from './game-index-policy'
import {
  getGameLocaleSection,
  getGameLocaleSectionRouteIds,
} from './game-locale-sections'
import { getGameLocaleBodyDescriptionRouteIds } from './game-locale-body-descriptions'
import { simplifiedCharacters } from './simplified-chinese-characters'

const chineseGameLocales: ReadonlyArray<Locale> = ['zh-CN', 'zh-TW']
const spanishGameLocales: ReadonlyArray<Locale> = ['es']
const portugueseGameLocales: ReadonlyArray<Locale> = ['pt']
const japaneseGameLocales: ReadonlyArray<Locale> = ['ja']
const koreanGameLocales: ReadonlyArray<Locale> = ['ko']
const frenchGameLocales: ReadonlyArray<Locale> = ['fr']
const germanGameLocales: ReadonlyArray<Locale> = ['de']
const italianGameLocales: ReadonlyArray<Locale> = ['it']

// The Chinese words that Japanese does not write. A line that carries one of
// them was copied in the wrong language.
const chineseOnlyWords = ['玩家', '任务', '关卡', '等级', '敌人', '生命', '技能', '分数']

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

  it('gives every indexable Spanish page without editorial its own sections', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      for (const locale of spanishGameLocales) {
        if (!isIndexableGameDetail(game, locale)) continue
        if (getGameEditorial(game, locale)) continue
        if (!getGameLocaleSection(routeId, locale)) missing.push(`${locale}:${routeId}`)
      }
    }

    expect(missing).toEqual([])
  })

  it('keeps the sections in Spanish', () => {
    const wrong: string[] = []

    for (const locale of spanishGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        for (const text of getSectionTexts(section)) {
          if (/[　-鿿぀-ヿ가-힯Ѐ-ӿ]/.test(text)) wrong.push(`${locale}:${routeId}`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a step, a question, an answer or a tip inside the Spanish pages', () => {
    const repeated: string[] = []
    const texts = new Map<string, string>()

    for (const routeId of getGameLocaleSectionRouteIds('es')) {
      const section = getGameLocaleSection(routeId, 'es')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        const key = text.trim()
        const owner = texts.get(key)
        if (owner) repeated.push(`${owner}:${routeId}:${key}`)
        texts.set(key, routeId)
      }
    }

    expect(repeated).toEqual([])
  })

  it('keeps the upstream filler sentence off the Spanish pages', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleSectionRouteIds('es')) {
      const section = getGameLocaleSection(routeId, 'es')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        if (text.includes('Start each session by identifying what the game')) wrong.push(routeId)
      }
    }

    expect(wrong).toEqual([])
  })

  it('gives every indexable Portuguese page without editorial its own sections', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      for (const locale of portugueseGameLocales) {
        if (!isIndexableGameDetail(game, locale)) continue
        if (getGameEditorial(game, locale)) continue
        if (!getGameLocaleSection(routeId, locale)) missing.push(`${locale}:${routeId}`)
      }
    }

    expect(missing).toEqual([])
  })

  it('writes the steps, the questions and the tips of every Portuguese page', () => {
    const wrong: string[] = []

    for (const locale of portugueseGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        if (section.howToPlay.length < 3 || section.howToPlay.length > 4) wrong.push(`${locale}:${routeId}:steps`)
        if (section.faq.length < 2 || section.faq.length > 3) wrong.push(`${locale}:${routeId}:faq`)
        if (section.tips.length !== 3) wrong.push(`${locale}:${routeId}:tips`)

        for (const step of section.howToPlay) {
          if (step.length < 8 || step.length > 70) wrong.push(`${locale}:${routeId}:step-length`)
        }

        for (const item of section.faq) {
          if (!item.question.trim() || !item.answer.trim()) wrong.push(`${locale}:${routeId}:faq-empty`)
        }

        for (const tip of section.tips) {
          if (tip.length < 8 || tip.length > 90) wrong.push(`${locale}:${routeId}:tip-length`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps the sections in Portuguese', () => {
    const wrong: string[] = []

    for (const locale of portugueseGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        for (const text of getSectionTexts(section)) {
          if (/[　-鿿぀-ゟ゠-ヿ가-힯Ѐ-ӿ]/.test(text)) wrong.push(`${locale}:${routeId}`)
          if ((text.match(/[A-Za-zÀ-ÿ]/g) ?? []).length < 10) wrong.push(`${locale}:${routeId}:latin`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a sentence inside the Portuguese pages', () => {
    const repeated: string[] = []
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleSectionRouteIds('pt')) {
      const section = getGameLocaleSection(routeId, 'pt')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        // A short answer such as "Sim." repeats by nature, so only the
        // sentences that carry a topic of their own are compared.
        for (const sentence of text.split(/(?<=[.!?])\s+/).map((item) => item.trim())) {
          if (sentence.length < 25) continue
          const owner = sentences.get(sentence)
          if (owner) repeated.push(`${owner}:${routeId}:${sentence}`)
          sentences.set(sentence, routeId)
        }
      }
    }

    expect(repeated).toEqual([])
  })

  it('keeps the upstream filler sentence off the Portuguese pages', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleSectionRouteIds('pt')) {
      const section = getGameLocaleSection(routeId, 'pt')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        if (text.includes('Start each session by identifying what the game')) wrong.push(routeId)
      }
    }

    expect(wrong).toEqual([])
  })

  it('gives every indexable Japanese page without editorial its own sections', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      for (const locale of japaneseGameLocales) {
        if (!isIndexableGameDetail(game, locale)) continue
        if (getGameEditorial(game, locale)) continue
        if (!getGameLocaleSection(routeId, locale)) missing.push(`${locale}:${routeId}`)
      }
    }

    expect(missing).toEqual([])
  })

  it('writes the steps, the questions and the tips of every Japanese page', () => {
    const wrong: string[] = []

    for (const locale of japaneseGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        if (section.howToPlay.length < 3 || section.howToPlay.length > 4) wrong.push(`${locale}:${routeId}:steps`)
        if (section.faq.length < 2 || section.faq.length > 3) wrong.push(`${locale}:${routeId}:faq`)
        if (section.tips.length !== 3) wrong.push(`${locale}:${routeId}:tips`)

        for (const step of section.howToPlay) {
          if (step.length < 8 || step.length > 55) wrong.push(`${locale}:${routeId}:step-length`)
        }

        for (const item of section.faq) {
          if (!item.question.trim() || !item.answer.trim()) wrong.push(`${locale}:${routeId}:faq-empty`)
          if (item.answer.length < 15 || item.answer.length > 110) wrong.push(`${locale}:${routeId}:answer-length`)
        }

        for (const tip of section.tips) {
          if (tip.length < 8 || tip.length > 60) wrong.push(`${locale}:${routeId}:tip-length`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps the sections in Japanese', () => {
    const wrong: string[] = []

    for (const locale of japaneseGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        for (const text of getSectionTexts(section)) {
          if (!/[぀-ゟ゠-ヿ]/.test(text)) wrong.push(`${locale}:${routeId}:kana`)
          if (/[가-힯Ѐ-ӿ]/.test(text)) wrong.push(`${locale}:${routeId}:script`)
          if (chineseOnlyWords.some((word) => text.includes(word))) wrong.push(`${locale}:${routeId}:chinese`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a sentence inside the Japanese pages', () => {
    const repeated: string[] = []
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleSectionRouteIds('ja')) {
      const section = getGameLocaleSection(routeId, 'ja')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        // A short answer repeats by nature, so only the sentences that carry a
        // topic of their own are compared.
        for (const sentence of text.split(/(?<=[。！？])/).map((item) => item.trim())) {
          if (sentence.length < 15) continue
          const owner = sentences.get(sentence)
          if (owner) repeated.push(`${owner}:${routeId}:${sentence}`)
          sentences.set(sentence, routeId)
        }
      }
    }

    expect(repeated).toEqual([])
  })

  it('keeps the upstream filler sentence off the Japanese pages', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleSectionRouteIds('ja')) {
      const section = getGameLocaleSection(routeId, 'ja')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        if (text.includes('Start each session by identifying what the game')) wrong.push(routeId)
      }
    }

    expect(wrong).toEqual([])
  })

  it('gives every indexable Korean page without editorial its own sections', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      for (const locale of koreanGameLocales) {
        if (!isIndexableGameDetail(game, locale)) continue
        if (getGameEditorial(game, locale)) continue
        if (!getGameLocaleSection(routeId, locale)) missing.push(`${locale}:${routeId}`)
      }
    }

    expect(missing).toEqual([])
  })

  it('writes the steps, the questions and the tips of every Korean page', () => {
    const wrong: string[] = []

    for (const locale of koreanGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        if (section.howToPlay.length < 3 || section.howToPlay.length > 4) wrong.push(`${locale}:${routeId}:steps`)
        if (section.faq.length < 2 || section.faq.length > 3) wrong.push(`${locale}:${routeId}:faq`)
        if (section.tips.length !== 3) wrong.push(`${locale}:${routeId}:tips`)

        for (const step of section.howToPlay) {
          if (step.length < 8 || step.length > 55) wrong.push(`${locale}:${routeId}:step-length`)
        }

        for (const item of section.faq) {
          if (!item.question.trim() || !item.answer.trim()) wrong.push(`${locale}:${routeId}:faq-empty`)
          if (item.answer.length < 15 || item.answer.length > 110) wrong.push(`${locale}:${routeId}:answer-length`)
        }

        for (const tip of section.tips) {
          if (tip.length < 8 || tip.length > 60) wrong.push(`${locale}:${routeId}:tip-length`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps the sections in Korean', () => {
    const wrong: string[] = []

    for (const locale of koreanGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        for (const text of getSectionTexts(section)) {
          if (!/[가-힯]/.test(text)) wrong.push(`${locale}:${routeId}:hangul`)
          if (/[　-鿿぀-ゟ゠-ヿЀ-ӿ]/.test(text)) wrong.push(`${locale}:${routeId}:script`)
          if (chineseOnlyWords.some((word) => text.includes(word))) wrong.push(`${locale}:${routeId}:chinese`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a sentence inside the Korean pages', () => {
    const repeated: string[] = []
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleSectionRouteIds('ko')) {
      const section = getGameLocaleSection(routeId, 'ko')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        // A short answer repeats by nature, so only the sentences that carry a
        // topic of their own are compared.
        for (const sentence of text.split(/(?<=[.!?])\s+/).map((item) => item.trim())) {
          if (sentence.length < 15) continue
          const owner = sentences.get(sentence)
          if (owner) repeated.push(`${owner}:${routeId}:${sentence}`)
          sentences.set(sentence, routeId)
        }
      }
    }

    expect(repeated).toEqual([])
  })

  it('keeps the upstream filler sentence off the Korean pages', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleSectionRouteIds('ko')) {
      const section = getGameLocaleSection(routeId, 'ko')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        if (text.includes('Start each session by identifying what the game')) wrong.push(routeId)
      }
    }

    expect(wrong).toEqual([])
  })

  it('gives every indexable French page without editorial its own sections', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      for (const locale of frenchGameLocales) {
        if (!isIndexableGameDetail(game, locale)) continue
        if (getGameEditorial(game, locale)) continue
        if (!getGameLocaleSection(routeId, locale)) missing.push(`${locale}:${routeId}`)
      }
    }

    expect(missing).toEqual([])
  })

  it('writes the steps, the questions and the tips of every French page', () => {
    const wrong: string[] = []

    for (const locale of frenchGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        if (section.howToPlay.length < 3 || section.howToPlay.length > 4) wrong.push(`${locale}:${routeId}:steps`)
        if (section.faq.length < 2 || section.faq.length > 3) wrong.push(`${locale}:${routeId}:faq`)
        if (section.tips.length !== 3) wrong.push(`${locale}:${routeId}:tips`)

        for (const step of section.howToPlay) {
          if (step.length < 10 || step.length > 70) wrong.push(`${locale}:${routeId}:step-length`)
        }

        for (const item of section.faq) {
          if (!item.question.trim() || !item.answer.trim()) wrong.push(`${locale}:${routeId}:faq-empty`)
          if (item.answer.length < 20 || item.answer.length > 140) wrong.push(`${locale}:${routeId}:answer-length`)
          if (item.question.length < 10) wrong.push(`${locale}:${routeId}:question-length`)
        }

        for (const tip of section.tips) {
          if (tip.length < 10 || tip.length > 90) wrong.push(`${locale}:${routeId}:tip-length`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps the sections in French', () => {
    const wrong: string[] = []

    for (const locale of frenchGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        for (const text of getSectionTexts(section)) {
          if (/[　-鿿぀-ゟ゠-ヿ가-힯Ѐ-ӿ]/.test(text)) wrong.push(`${locale}:${routeId}`)
          if ((text.match(/[A-Za-zÀ-ÿ]/g) ?? []).length < 10) wrong.push(`${locale}:${routeId}:latin`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a sentence inside the French pages', () => {
    const repeated: string[] = []
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleSectionRouteIds('fr')) {
      const section = getGameLocaleSection(routeId, 'fr')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        // A short answer repeats by nature, so only the sentences that carry a
        // topic of their own are compared.
        for (const sentence of text.split(/(?<=[.!?])\s+/).map((item) => item.trim())) {
          if (sentence.length < 25) continue
          const owner = sentences.get(sentence)
          if (owner) repeated.push(`${owner}:${routeId}:${sentence}`)
          sentences.set(sentence, routeId)
        }
      }
    }

    expect(repeated).toEqual([])
  })

  it('keeps the upstream filler sentence off the French pages', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleSectionRouteIds('fr')) {
      const section = getGameLocaleSection(routeId, 'fr')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        if (text.includes('Start each session by identifying what the game')) wrong.push(routeId)
      }
    }

    expect(wrong).toEqual([])
  })

  it('gives every indexable German page without editorial its own sections', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      for (const locale of germanGameLocales) {
        if (!isIndexableGameDetail(game, locale)) continue
        if (getGameEditorial(game, locale)) continue
        if (!getGameLocaleSection(routeId, locale)) missing.push(`${locale}:${routeId}`)
      }
    }

    expect(missing).toEqual([])
  })

  it('writes the steps, the questions and the tips of every German page', () => {
    const wrong: string[] = []

    for (const locale of germanGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        if (section.howToPlay.length < 3 || section.howToPlay.length > 4) wrong.push(`${locale}:${routeId}:steps`)
        if (section.faq.length < 2 || section.faq.length > 3) wrong.push(`${locale}:${routeId}:faq`)
        if (section.tips.length !== 3) wrong.push(`${locale}:${routeId}:tips`)

        for (const step of section.howToPlay) {
          if (step.length < 10 || step.length > 70) wrong.push(`${locale}:${routeId}:step-length`)
        }

        for (const item of section.faq) {
          if (!item.question.trim() || !item.answer.trim()) wrong.push(`${locale}:${routeId}:faq-empty`)
          if (item.answer.length < 20 || item.answer.length > 140) wrong.push(`${locale}:${routeId}:answer-length`)
          if (item.question.length < 10) wrong.push(`${locale}:${routeId}:question-length`)
        }

        for (const tip of section.tips) {
          if (tip.length < 10 || tip.length > 90) wrong.push(`${locale}:${routeId}:tip-length`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps the sections in German', () => {
    const wrong: string[] = []

    for (const locale of germanGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        for (const text of getSectionTexts(section)) {
          if (/[　-鿿぀-ゟ゠-ヿ가-힯Ѐ-ӿ]/.test(text)) wrong.push(`${locale}:${routeId}`)
          if ((text.match(/[A-Za-zÄÖÜäöüß]/g) ?? []).length < 10) wrong.push(`${locale}:${routeId}:latin`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a sentence inside the German pages', () => {
    const repeated: string[] = []
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleSectionRouteIds('de')) {
      const section = getGameLocaleSection(routeId, 'de')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        // A short answer repeats by nature, so only the sentences that carry a
        // topic of their own are compared.
        for (const sentence of text.split(/(?<=[.!?])\s+/).map((item) => item.trim())) {
          if (sentence.length < 25) continue
          const owner = sentences.get(sentence)
          if (owner) repeated.push(`${owner}:${routeId}:${sentence}`)
          sentences.set(sentence, routeId)
        }
      }
    }

    expect(repeated).toEqual([])
  })

  it('keeps the upstream filler sentence off the German pages', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleSectionRouteIds('de')) {
      const section = getGameLocaleSection(routeId, 'de')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        if (text.includes('Start each session by identifying what the game')) wrong.push(routeId)
      }
    }

    expect(wrong).toEqual([])
  })

  it('gives every indexable Italian page without editorial its own sections', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      for (const locale of italianGameLocales) {
        if (!isIndexableGameDetail(game, locale)) continue
        if (getGameEditorial(game, locale)) continue
        if (!getGameLocaleSection(routeId, locale)) missing.push(`${locale}:${routeId}`)
      }
    }

    expect(missing).toEqual([])
  })

  it('writes the steps, the questions and the tips of every Italian page', () => {
    const wrong: string[] = []

    for (const locale of italianGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        if (section.howToPlay.length < 3 || section.howToPlay.length > 4) wrong.push(`${locale}:${routeId}:steps`)
        if (section.faq.length < 2 || section.faq.length > 3) wrong.push(`${locale}:${routeId}:faq`)
        if (section.tips.length !== 3) wrong.push(`${locale}:${routeId}:tips`)

        for (const step of section.howToPlay) {
          if (step.length < 10 || step.length > 70) wrong.push(`${locale}:${routeId}:step-length`)
        }

        for (const item of section.faq) {
          if (!item.question.trim() || !item.answer.trim()) wrong.push(`${locale}:${routeId}:faq-empty`)
          if (item.answer.length < 20 || item.answer.length > 140) wrong.push(`${locale}:${routeId}:answer-length`)
          if (item.question.length < 10) wrong.push(`${locale}:${routeId}:question-length`)
        }

        for (const tip of section.tips) {
          if (tip.length < 10 || tip.length > 90) wrong.push(`${locale}:${routeId}:tip-length`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps the sections in Italian', () => {
    const wrong: string[] = []

    for (const locale of italianGameLocales) {
      for (const routeId of getGameLocaleSectionRouteIds(locale)) {
        const section = getGameLocaleSection(routeId, locale)
        if (!section) continue

        for (const text of getSectionTexts(section)) {
          if (/[　-鿿぀-ゟ゠-ヿ가-힯Ѐ-ӿ]/.test(text)) wrong.push(`${locale}:${routeId}`)
          if ((text.match(/[A-Za-zÀ-ÿ]/g) ?? []).length < 10) wrong.push(`${locale}:${routeId}:latin`)
        }
      }
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a sentence inside the Italian pages', () => {
    const repeated: string[] = []
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleSectionRouteIds('it')) {
      const section = getGameLocaleSection(routeId, 'it')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        // A short answer repeats by nature, so only the sentences that carry a
        // topic of their own are compared.
        for (const sentence of text.split(/(?<=[.!?])\s+/).map((item) => item.trim())) {
          if (sentence.length < 25) continue
          const owner = sentences.get(sentence)
          if (owner) repeated.push(`${owner}:${routeId}:${sentence}`)
          sentences.set(sentence, routeId)
        }
      }
    }

    expect(repeated).toEqual([])
  })

  it('keeps the upstream filler sentence off the Italian pages', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleSectionRouteIds('it')) {
      const section = getGameLocaleSection(routeId, 'it')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        if (text.includes('Start each session by identifying what the game')) wrong.push(routeId)
      }
    }

    expect(wrong).toEqual([])
  })

  it('gives every English page with a body paragraph its own sections', () => {
    const missing: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('en')) {
      if (!getGameLocaleSection(routeId, 'en')) missing.push(routeId)
    }

    expect(missing).toEqual([])
  })

  it('writes the steps, the questions and the tips of every English page', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleSectionRouteIds('en')) {
      const section = getGameLocaleSection(routeId, 'en')
      if (!section) continue

      if (section.howToPlay.length < 3 || section.howToPlay.length > 4) wrong.push(`${routeId}:steps`)
      if (section.faq.length < 2 || section.faq.length > 3) wrong.push(`${routeId}:faq`)
      if (section.tips.length !== 3) wrong.push(`${routeId}:tips`)

      for (const step of section.howToPlay) {
        if (step.length < 40 || step.length > 110) wrong.push(`${routeId}:step-length`)
      }

      for (const item of section.faq) {
        if (!item.question.trim() || !item.answer.trim()) wrong.push(`${routeId}:faq-empty`)
        if (item.answer.length < 60 || item.answer.length > 200) wrong.push(`${routeId}:answer-length`)
      }

      for (const tip of section.tips) {
        if (tip.length < 40 || tip.length > 110) wrong.push(`${routeId}:tip-length`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps the sections in English', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleSectionRouteIds('en')) {
      const section = getGameLocaleSection(routeId, 'en')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        if (/[　-鿿぀-ゟ゠-ヿ가-힯Ѐ-ӿ]/.test(text)) wrong.push(routeId)
        if ((text.match(/[A-Za-z]/g) ?? []).length < 20) wrong.push(`${routeId}:latin`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a step, a question, an answer or a tip inside the English pages', () => {
    const repeated: string[] = []
    const texts = new Map<string, string>()

    for (const routeId of getGameLocaleSectionRouteIds('en')) {
      const section = getGameLocaleSection(routeId, 'en')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        const key = text.trim()
        const owner = texts.get(key)
        if (owner) repeated.push(`${owner}:${routeId}:${key}`)
        texts.set(key, routeId)
      }
    }

    expect(repeated).toEqual([])
  })

  it('never repeats a sentence inside the English pages', () => {
    const repeated: string[] = []
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleSectionRouteIds('en')) {
      const section = getGameLocaleSection(routeId, 'en')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        // A short answer repeats by nature, so only the sentences that carry a
        // topic of their own are compared.
        for (const sentence of text.split(/(?<=[.!?])\s+/).map((item) => item.trim())) {
          if (sentence.length < 25) continue
          const owner = sentences.get(sentence)
          if (owner) repeated.push(`${owner}:${routeId}:${sentence}`)
          sentences.set(sentence, routeId)
        }
      }
    }

    expect(repeated).toEqual([])
  })

  it('keeps the upstream filler sentence off the English pages', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleSectionRouteIds('en')) {
      const section = getGameLocaleSection(routeId, 'en')
      if (!section) continue

      for (const text of getSectionTexts(section)) {
        if (text.includes('Start each session by identifying what the game')) wrong.push(routeId)
      }
    }

    expect(wrong).toEqual([])
  })
})
