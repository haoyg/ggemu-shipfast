import { describe, expect, it } from 'vitest'

import { getLocalizedPlatformCollection } from '#/lib/collections/platform'
import {
  getWebPlatformDescription,
  isWebPlatformKey,
  webPlatformCollections,
  webPlatformDescriptions,
  webPlatformEditorial,
  webPlatformKeys,
} from '#/lib/collections/web-platforms'

const locales = ['en', 'zh-CN', 'zh-TW', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const
const translatedLocales = ['zh-CN', 'zh-TW', 'ja', 'ko'] as const
const sharedTextLocales = ['es', 'pt', 'fr', 'de', 'it'] as const

function sentences(text: string) {
  return text
    .split(/[.!?。！？]/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
}

describe('browser platform collections', () => {
  it('asks the upstream for the platform the browser runs', () => {
    expect(webPlatformCollections.html5.platform).toBe('HTML5')
    expect(webPlatformCollections.flash.platform).toBe('FLASH')
    expect(webPlatformCollections.nds.platform).toBe('Nintendo DS')
  })

  it('gives every collection its own address and English headline', () => {
    const paths = webPlatformKeys.map((key) => webPlatformCollections[key].routePath)

    expect(paths).toEqual(['/en/html5-games', '/en/flash-games', '/en/nds-games'])
    expect(new Set(webPlatformKeys.map((key) => webPlatformCollections[key].title)).size).toBe(3)
    expect(new Set(webPlatformKeys.map((key) => webPlatformCollections[key].schemaName)).size).toBe(3)
  })

  it('carries its own article, benefits, genres and questions in English', () => {
    for (const key of webPlatformKeys) {
      const page = webPlatformCollections[key].page

      expect(page.articleParagraphs?.length ?? 0).toBeGreaterThanOrEqual(2)
      expect(page.benefits.length).toBeGreaterThanOrEqual(3)
      expect(page.genres.length).toBeGreaterThanOrEqual(4)
      expect(page.faqs.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('keeps a description inside the snippet window of every language', () => {
    for (const locale of locales) {
      for (const key of webPlatformKeys) {
        const description = getLocalizedPlatformCollection(key, locale).description

        if (translatedLocales.includes(locale as (typeof translatedLocales)[number])) {
          expect(description.length).toBeGreaterThanOrEqual(145)
          expect(description.length).toBeLessThanOrEqual(170)
        } else {
          expect(description.length).toBeGreaterThanOrEqual(120)
          expect(description.length).toBeLessThanOrEqual(170)
        }
      }
    }
  })

  it('never lets two collections of one language read the same', () => {
    for (const locale of locales) {
      const collections = webPlatformKeys.map((key) =>
        getLocalizedPlatformCollection(key, locale),
      )

      expect(new Set(collections.map((collection) => collection.description)).size).toBe(3)
      expect(new Set(collections.map((collection) => collection.title)).size).toBe(3)
      expect(new Set(collections.map((collection) => collection.page.articleTitle)).size).toBe(3)
      expect(
        new Set(collections.map((collection) => collection.page.articleParagraphs?.join(' '))).size,
      ).toBe(3)
    }
  })

  it('shares no sentence between two collections of one language', () => {
    for (const locale of locales) {
      const collections = webPlatformKeys.map((key) =>
        getLocalizedPlatformCollection(key, locale),
      )

      for (const first of collections) {
        for (const second of collections) {
          if (first === second) continue

          const shared = sentences(first.description).filter((sentence) =>
            sentences(second.description).includes(sentence),
          )

          expect(shared).toEqual([])
        }
      }
    }
  })

  it('gives every collection of the translated languages its own body', () => {
    for (const locale of translatedLocales) {
      for (const key of webPlatformKeys) {
        const page = getLocalizedPlatformCollection(key, locale).page

        expect(page.articleParagraphs?.length ?? 0).toBeGreaterThanOrEqual(2)
        expect(page.articleParagraphs?.join(' ')).not.toBe(
          webPlatformCollections[key].page.articleParagraphs?.join(' '),
        )
      }
    }
  })

  it('gives every collection of the shared languages its own body too', () => {
    for (const locale of sharedTextLocales) {
      for (const key of webPlatformKeys) {
        const page = getLocalizedPlatformCollection(key, locale).page

        expect(page.articleTitle).toBe(webPlatformEditorial[locale][key].articleTitle)
        expect(page.articleParagraphs).toEqual(webPlatformEditorial[locale][key].articleParagraphs)
      }
    }
  })

  it('keeps the description of the shared languages on the platform', () => {
    for (const locale of sharedTextLocales) {
      for (const key of webPlatformKeys) {
        expect(getWebPlatformDescription(locale, key)).toBe(webPlatformDescriptions[locale][key])
        expect(getLocalizedPlatformCollection(key, locale).description).toBe(
          webPlatformDescriptions[locale][key],
        )
      }
    }
  })

  it('addresses every language on its own path', () => {
    expect(getLocalizedPlatformCollection('html5', 'zh-CN').routePath).toBe('/zh-CN/html5-games')
    expect(getLocalizedPlatformCollection('flash', 'ja').routePath).toBe('/ja/flash-games')
    expect(getLocalizedPlatformCollection('nds', 'de').routePath).toBe('/de/nds-games')
    expect(getLocalizedPlatformCollection('html5', 'en').routePath).toBe('/en/html5-games')
  })

  it('never shouts the platform name in a title or a heading', () => {
    for (const locale of sharedTextLocales) {
      const collection = getLocalizedPlatformCollection('flash', locale)

      expect(collection.title).not.toContain('FLASH')
      expect(collection.breadcrumbName).not.toContain('FLASH')
      expect(collection.page.heroTitle).not.toContain('FLASH')
    }
  })

  it('recognises only the browser platforms', () => {
    expect(isWebPlatformKey('html5')).toBe(true)
    expect(isWebPlatformKey('flash')).toBe(true)
    expect(isWebPlatformKey('nds')).toBe(true)
    expect(isWebPlatformKey('gba')).toBe(false)
  })
})
