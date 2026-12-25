import { describe, expect, it } from 'vitest'

import type { PlatformCollectionKey } from '#/lib/collections/types'

import {
  gameBoyCollection,
  getLocalizedGameBoyCollection,
} from '#/lib/collections/game-boy'
import {
  getLocalizedPlatformCollection,
  platformCollections,
} from '#/lib/collections/platform'
import { getLocalizedArcadeCollection } from '#/lib/collections/arcade'
import { getLocalizedPs1Collection } from '#/lib/collections/ps1'

const locales = ['en', 'zh-CN', 'zh-TW', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const

function sentences(text: string) {
  return text
    .split(/[.!?。！？]/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
}

function otherCollections(locale: (typeof locales)[number]) {
  return [
    ...Object.keys(platformCollections)
      .filter((key) => key !== 'gameBoy')
      .map((key) => getLocalizedPlatformCollection(key as PlatformCollectionKey, locale)),
    getLocalizedArcadeCollection(locale),
    getLocalizedPs1Collection(locale),
  ]
}

describe('game boy collection', () => {
  it('asks the upstream for the handheld and the color one', () => {
    expect(gameBoyCollection.platform).toBe('Game Boy,Game Boy Color')
    expect(gameBoyCollection.routePath).toBe('/en/game-boy-games')
  })

  it('gives every language its own address', () => {
    for (const locale of locales) {
      const collection = getLocalizedGameBoyCollection(locale)

      expect(collection.routePath).toBe(`/${locale}/game-boy-games`)
      expect(collection.page.routePath).toBe(collection.routePath)
    }
  })

  it('keeps a description inside the snippet window of every language', () => {
    for (const locale of locales) {
      const description = getLocalizedGameBoyCollection(locale).description

      expect(description.length).toBeGreaterThanOrEqual(145)
      expect(description.length).toBeLessThanOrEqual(170)
    }
  })

  it('gives every language its own body', () => {
    for (const locale of locales) {
      const page = getLocalizedGameBoyCollection(locale).page

      expect(page.articleParagraphs?.length ?? 0).toBeGreaterThanOrEqual(2)
      expect(page.benefits.length).toBeGreaterThanOrEqual(3)
      expect(page.genres.length).toBeGreaterThanOrEqual(4)
      expect(page.faqs.length).toBeGreaterThanOrEqual(3)
      expect(page.genres.every((genre) => genre.matchTerms?.length)).toBe(true)
    }
  })

  it('never lets the game boy page read like another collection of the same language', () => {
    for (const locale of locales) {
      const gameBoy = getLocalizedGameBoyCollection(locale)
      const ownSentences = [
        ...sentences(gameBoy.description),
        ...sentences(gameBoy.page.articleParagraphs.join(' ')),
      ]

      for (const other of otherCollections(locale)) {
        const otherSentences = [
          ...sentences(other.description),
          ...sentences(other.page.articleParagraphs.join(' ')),
        ]
        const shared = ownSentences.filter((sentence) => otherSentences.includes(sentence))

        expect(shared).toEqual([])
      }
    }
  })

  it('keeps the English page different from every other English collection', () => {
    const gameBoy = getLocalizedGameBoyCollection('en')

    expect(gameBoy.title).toContain('Game Boy')

    for (const other of otherCollections('en')) {
      expect(gameBoy.title).not.toBe(other.title)
      expect(gameBoy.description).not.toBe(other.description)
      expect(gameBoy.page.articleTitle).not.toBe(other.page.articleTitle)
    }
  })
})
