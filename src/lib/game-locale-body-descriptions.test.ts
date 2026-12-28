import { describe, expect, it } from 'vitest'
import type { Locale, PublicGame } from '#/lib/ggemu'
import { getClassicGameRouteIds } from './classic-game-index'
import { getGameEditorial } from './game-editorial'
import { getIndexableGameRouteIds, isIndexableGameDetail } from './game-index-policy'
import {
  getGameLocaleBodyDescription,
  getGameLocaleBodyDescriptionRouteIds,
} from './game-locale-body-descriptions'
import { getGameLocaleSectionRouteIds } from './game-locale-sections'
import { simplifiedCharacters } from './simplified-chinese-characters'

const chineseGameLocales: ReadonlyArray<Locale> = ['zh-CN', 'zh-TW']

// The Chinese words that Japanese does not write. A line that carries one of
// them was copied in the wrong language.
const chineseOnlyWords = ['玩家', '任务', '关卡', '等级', '敌人', '生命', '技能', '分数']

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

  it('gives every indexable Spanish page without editorial its own body paragraph', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      if (!isIndexableGameDetail(game, 'es')) continue
      if (getGameEditorial(game, 'es')) continue
      if (!getGameLocaleBodyDescription(routeId, 'es')) missing.push(routeId)
    }

    expect(missing).toEqual([])
  })

  it('keeps the Spanish body copy in Spanish', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('es')) {
      const description = getGameLocaleBodyDescription(routeId, 'es') ?? ''

      if (/[　-鿿぀-ヿ가-힯Ѐ-ӿ]/.test(description)) wrong.push(routeId)
      if ((description.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g) ?? []).length < 20) {
        wrong.push(`${routeId}:latin`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps every Spanish body paragraph long enough to read as a page body', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('es')) {
      const description = getGameLocaleBodyDescription(routeId, 'es') ?? ''

      if (description.length < 120) wrong.push(`${routeId}:short`)
      if (description.length > 260) wrong.push(`${routeId}:long`)
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a paragraph or a sentence inside the Spanish pages', () => {
    const repeated: string[] = []
    const paragraphs = new Map<string, string>()
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('es')) {
      const description = getGameLocaleBodyDescription(routeId, 'es') ?? ''

      if (paragraphs.has(description)) repeated.push(routeId)
      paragraphs.set(description, routeId)

      // A short fragment only repeats when a name carries a full stop, so the
      // check looks at the sentences that carry meaning.
      for (const sentence of description.split(/(?<=[.!?])\s+/).map((item) => item.trim())) {
        if (sentence.length < 25) continue
        const owner = sentences.get(sentence)
        if (owner) repeated.push(`${owner}:${routeId}`)
        sentences.set(sentence, routeId)
      }
    }

    expect(repeated).toEqual([])
  })

  it('gives every indexable Portuguese page without editorial its own body paragraph', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      if (!isIndexableGameDetail(game, 'pt')) continue
      if (getGameEditorial(game, 'pt')) continue
      if (!getGameLocaleBodyDescription(routeId, 'pt')) missing.push(routeId)
    }

    expect(missing).toEqual([])
  })

  it('keeps the Portuguese body copy in Portuguese', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('pt')) {
      const description = getGameLocaleBodyDescription(routeId, 'pt') ?? ''

      if (/[　-鿿぀-ゟ゠-ヿ가-힯Ѐ-ӿ]/.test(description)) wrong.push(routeId)
      if ((description.match(/[A-Za-zÀ-ÿ]/g) ?? []).length < 20) {
        wrong.push(`${routeId}:latin`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps every Portuguese body paragraph long enough to read as a page body', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('pt')) {
      const description = getGameLocaleBodyDescription(routeId, 'pt') ?? ''

      if (description.length < 120) wrong.push(`${routeId}:short`)
      if (description.length > 280) wrong.push(`${routeId}:long`)
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a paragraph or a sentence inside the Portuguese pages', () => {
    const repeated: string[] = []
    const paragraphs = new Map<string, string>()
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('pt')) {
      const description = getGameLocaleBodyDescription(routeId, 'pt') ?? ''

      if (paragraphs.has(description)) repeated.push(routeId)
      paragraphs.set(description, routeId)

      for (const sentence of description.split(/(?<=[.!?])\s+/).map((item) => item.trim())) {
        if (sentence.length < 25) continue
        const owner = sentences.get(sentence)
        if (owner) repeated.push(`${owner}:${routeId}`)
        sentences.set(sentence, routeId)
      }
    }

    expect(repeated).toEqual([])
  })

  it('gives every indexable Japanese page without editorial its own body paragraph', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      if (!isIndexableGameDetail(game, 'ja')) continue
      if (getGameEditorial(game, 'ja')) continue
      if (!getGameLocaleBodyDescription(routeId, 'ja')) missing.push(routeId)
    }

    expect(missing).toEqual([])
  })

  it('keeps the Japanese body copy in Japanese', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('ja')) {
      const description = getGameLocaleBodyDescription(routeId, 'ja') ?? ''

      if (!/[぀-ゟ゠-ヿ]/.test(description)) wrong.push(`${routeId}:kana`)
      if (/[가-힯Ѐ-ӿ]/.test(description)) wrong.push(`${routeId}:script`)
      if (chineseOnlyWords.some((word) => description.includes(word))) wrong.push(`${routeId}:chinese`)
    }

    expect(wrong).toEqual([])
  })

  it('keeps every Japanese body paragraph long enough to read as a page body', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('ja')) {
      const description = getGameLocaleBodyDescription(routeId, 'ja') ?? ''

      if (description.length < 80) wrong.push(`${routeId}:short`)
      if (description.length > 190) wrong.push(`${routeId}:long`)
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a paragraph or a sentence inside the Japanese pages', () => {
    const repeated: string[] = []
    const paragraphs = new Map<string, string>()
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('ja')) {
      const description = getGameLocaleBodyDescription(routeId, 'ja') ?? ''

      if (paragraphs.has(description)) repeated.push(routeId)
      paragraphs.set(description, routeId)

      for (const sentence of description.split(/(?<=[。！？])/).map((item) => item.trim())) {
        if (sentence.length < 15) continue
        const owner = sentences.get(sentence)
        if (owner) repeated.push(`${owner}:${routeId}`)
        sentences.set(sentence, routeId)
      }
    }

    expect(repeated).toEqual([])
  })

  it('gives every indexable Korean page without editorial its own body paragraph', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      if (!isIndexableGameDetail(game, 'ko')) continue
      if (getGameEditorial(game, 'ko')) continue
      if (!getGameLocaleBodyDescription(routeId, 'ko')) missing.push(routeId)
    }

    expect(missing).toEqual([])
  })

  it('keeps the Korean body copy in Korean', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('ko')) {
      const description = getGameLocaleBodyDescription(routeId, 'ko') ?? ''

      if (!/[가-힯]/.test(description)) wrong.push(`${routeId}:hangul`)
      if (/[一-鿿぀-ゟ゠-ヿЀ-ӿ]/.test(description)) wrong.push(`${routeId}:script`)
      if (chineseOnlyWords.some((word) => description.includes(word))) wrong.push(`${routeId}:chinese`)
    }

    expect(wrong).toEqual([])
  })

  it('keeps every Korean body paragraph long enough to read as a page body', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('ko')) {
      const description = getGameLocaleBodyDescription(routeId, 'ko') ?? ''

      if (description.length < 80) wrong.push(`${routeId}:short`)
      if (description.length > 190) wrong.push(`${routeId}:long`)
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a paragraph or a sentence inside the Korean pages', () => {
    const repeated: string[] = []
    const paragraphs = new Map<string, string>()
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('ko')) {
      const description = getGameLocaleBodyDescription(routeId, 'ko') ?? ''

      if (paragraphs.has(description)) repeated.push(routeId)
      paragraphs.set(description, routeId)

      for (const sentence of description.split(/(?<=[.!?])\s+/).map((item) => item.trim())) {
        if (sentence.length < 15) continue
        const owner = sentences.get(sentence)
        if (owner) repeated.push(`${owner}:${routeId}`)
        sentences.set(sentence, routeId)
      }
    }

    expect(repeated).toEqual([])
  })

  it('gives every indexable French page without editorial its own body paragraph', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      if (!isIndexableGameDetail(game, 'fr')) continue
      if (getGameEditorial(game, 'fr')) continue
      if (!getGameLocaleBodyDescription(routeId, 'fr')) missing.push(routeId)
    }

    expect(missing).toEqual([])
  })

  it('keeps the French body copy in French', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('fr')) {
      const description = getGameLocaleBodyDescription(routeId, 'fr') ?? ''

      if (/[　-鿿぀-ゟ゠-ヿ가-힯Ѐ-ӿ]/.test(description)) wrong.push(routeId)
      if ((description.match(/[A-Za-zÀ-ÿ]/g) ?? []).length < 20) {
        wrong.push(`${routeId}:latin`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps every French body paragraph long enough to read as a page body', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('fr')) {
      const description = getGameLocaleBodyDescription(routeId, 'fr') ?? ''

      if (description.length < 120) wrong.push(`${routeId}:short`)
      if (description.length > 280) wrong.push(`${routeId}:long`)
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a paragraph or a sentence inside the French pages', () => {
    const repeated: string[] = []
    const paragraphs = new Map<string, string>()
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('fr')) {
      const description = getGameLocaleBodyDescription(routeId, 'fr') ?? ''

      if (paragraphs.has(description)) repeated.push(routeId)
      paragraphs.set(description, routeId)

      for (const sentence of description.split(/(?<=[.!?])\s+/).map((item) => item.trim())) {
        if (sentence.length < 25) continue
        const owner = sentences.get(sentence)
        if (owner) repeated.push(`${owner}:${routeId}`)
        sentences.set(sentence, routeId)
      }
    }

    expect(repeated).toEqual([])
  })

  it('gives every indexable German page without editorial its own body paragraph', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      if (!isIndexableGameDetail(game, 'de')) continue
      if (getGameEditorial(game, 'de')) continue
      if (!getGameLocaleBodyDescription(routeId, 'de')) missing.push(routeId)
    }

    expect(missing).toEqual([])
  })

  it('keeps the German body copy in German', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('de')) {
      const description = getGameLocaleBodyDescription(routeId, 'de') ?? ''

      if (/[　-鿿぀-ゟ゠-ヿ가-힯Ѐ-ӿ]/.test(description)) wrong.push(routeId)
      if ((description.match(/[A-Za-zÄÖÜäöüß]/g) ?? []).length < 20) {
        wrong.push(`${routeId}:latin`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps every German body paragraph long enough to read as a page body', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('de')) {
      const description = getGameLocaleBodyDescription(routeId, 'de') ?? ''

      if (description.length < 120) wrong.push(`${routeId}:short`)
      if (description.length > 280) wrong.push(`${routeId}:long`)
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a paragraph or a sentence inside the German pages', () => {
    const repeated: string[] = []
    const paragraphs = new Map<string, string>()
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('de')) {
      const description = getGameLocaleBodyDescription(routeId, 'de') ?? ''

      if (paragraphs.has(description)) repeated.push(routeId)
      paragraphs.set(description, routeId)

      for (const sentence of description.split(/(?<=[.!?])\s+/).map((item) => item.trim())) {
        if (sentence.length < 25) continue
        const owner = sentences.get(sentence)
        if (owner) repeated.push(`${owner}:${routeId}`)
        sentences.set(sentence, routeId)
      }
    }

    expect(repeated).toEqual([])
  })

  it('gives every indexable Italian page without editorial its own body paragraph', () => {
    const missing: string[] = []

    for (const routeId of getIndexableGameRouteIds()) {
      const game = { url_slug: routeId } as PublicGame

      if (!isIndexableGameDetail(game, 'it')) continue
      if (getGameEditorial(game, 'it')) continue
      if (!getGameLocaleBodyDescription(routeId, 'it')) missing.push(routeId)
    }

    expect(missing).toEqual([])
  })

  it('keeps the Italian body copy in Italian', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('it')) {
      const description = getGameLocaleBodyDescription(routeId, 'it') ?? ''

      if (/[　-鿿぀-ゟ゠-ヿ가-힯Ѐ-ӿ]/.test(description)) wrong.push(routeId)
      if ((description.match(/[A-Za-zÀ-ÿ]/g) ?? []).length < 20) {
        wrong.push(`${routeId}:latin`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps every Italian body paragraph long enough to read as a page body', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('it')) {
      const description = getGameLocaleBodyDescription(routeId, 'it') ?? ''

      if (description.length < 120) wrong.push(`${routeId}:short`)
      if (description.length > 280) wrong.push(`${routeId}:long`)
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a paragraph or a sentence inside the Italian pages', () => {
    const repeated: string[] = []
    const paragraphs = new Map<string, string>()
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('it')) {
      const description = getGameLocaleBodyDescription(routeId, 'it') ?? ''

      if (paragraphs.has(description)) repeated.push(routeId)
      paragraphs.set(description, routeId)

      for (const sentence of description.split(/(?<=[.!?])\s+/).map((item) => item.trim())) {
        if (sentence.length < 25) continue
        const owner = sentences.get(sentence)
        if (owner) repeated.push(`${owner}:${routeId}`)
        sentences.set(sentence, routeId)
      }
    }

    expect(repeated).toEqual([])
  })

  it('gives every English page with sections its own body paragraph', () => {
    const missing: string[] = []

    for (const routeId of getGameLocaleSectionRouteIds('en')) {
      if (!getGameLocaleBodyDescription(routeId, 'en')) missing.push(routeId)
    }

    expect(missing).toEqual([])
  })

  it('keeps the English body copy in English', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('en')) {
      const description = getGameLocaleBodyDescription(routeId, 'en') ?? ''

      if (/[　-鿿぀-ゟ゠-ヿ가-힯Ѐ-ӿ]/.test(description)) wrong.push(routeId)
      if ((description.match(/[A-Za-z]/g) ?? []).length < 100) wrong.push(`${routeId}:latin`)
    }

    expect(wrong).toEqual([])
  })

  it('keeps every English body paragraph long enough to read as a page body', () => {
    const wrong: string[] = []

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('en')) {
      const description = getGameLocaleBodyDescription(routeId, 'en') ?? ''
      const words = description.trim().split(/\s+/).length

      if (words < 90) wrong.push(`${routeId}:short`)
      if (words > 150) wrong.push(`${routeId}:long`)
    }

    expect(wrong).toEqual([])
  })

  it('never repeats a paragraph or a sentence inside the English pages', () => {
    const repeated: string[] = []
    const paragraphs = new Map<string, string>()
    const sentences = new Map<string, string>()

    for (const routeId of getGameLocaleBodyDescriptionRouteIds('en')) {
      const description = getGameLocaleBodyDescription(routeId, 'en') ?? ''

      if (paragraphs.has(description)) repeated.push(routeId)
      paragraphs.set(description, routeId)

      for (const sentence of description.split(/(?<=[.!?])\s+/).map((item) => item.trim())) {
        if (sentence.length < 25) continue
        const owner = sentences.get(sentence)
        if (owner) repeated.push(`${owner}:${routeId}`)
        sentences.set(sentence, routeId)
      }
    }

    expect(repeated).toEqual([])
  })
})
