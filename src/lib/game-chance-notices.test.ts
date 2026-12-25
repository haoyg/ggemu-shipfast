import { describe, expect, it } from 'vitest'

import type { Locale, PublicGame } from '#/lib/ggemu'
import { getGameDescriptionParagraphs } from '#/lib/game-detail-content'
import { isIndexableGameDetail } from '#/lib/game-index-policy'
import {
  chanceGameRouteIds,
  getChanceGameNotice,
  getChanceGameNoticeRouteIds,
} from './game-chance-notices'

const locales: ReadonlyArray<Locale> = ['en', 'zh-CN', 'zh-TW', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it']

function splitSentences(value: string) {
  return value
    .split(/(?<=[.!?。！？])\s*/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
}

describe('game chance notices', () => {
  it('gives every money game that enters the index a notice in that language', () => {
    const missing: string[] = []

    for (const routeId of chanceGameRouteIds) {
      const game = { url_slug: routeId } as PublicGame

      for (const locale of locales) {
        if (!isIndexableGameDetail(game, locale)) continue
        if (!getChanceGameNotice(routeId, locale)) missing.push(`${locale}:${routeId}`)
      }
    }

    expect(missing).toEqual([])
  })

  it('puts the notice on the page of the game', () => {
    for (const routeId of chanceGameRouteIds) {
      const game = { url_slug: routeId } as PublicGame

      for (const locale of locales) {
        const notice = getChanceGameNotice(routeId, locale)
        if (!notice) continue

        expect(getGameDescriptionParagraphs(game, locale)).toContain(notice)
      }
    }
  })

  it('keeps the notice inside the scope of the money games', () => {
    for (const routeId of getChanceGameNoticeRouteIds()) {
      expect(chanceGameRouteIds as ReadonlyArray<string>).toContain(routeId)
    }
  })

  it('gives every notice its own sentences inside a language', () => {
    const repeated: string[] = []

    for (const locale of locales) {
      const seen = new Set<string>()

      for (const routeId of getChanceGameNoticeRouteIds(locale)) {
        for (const sentence of splitSentences(getChanceGameNotice(routeId, locale) ?? '')) {
          if (seen.has(sentence)) repeated.push(`${locale}:${sentence}`)
          seen.add(sentence)
        }
      }
    }

    expect(repeated).toEqual([])
  })

  it('writes every notice as a full statement', () => {
    for (const routeId of getChanceGameNoticeRouteIds()) {
      for (const locale of locales) {
        const notice = getChanceGameNotice(routeId, locale)
        if (!notice) continue

        expect(notice.length, `${locale}:${routeId}`).toBeGreaterThanOrEqual(40)
        expect(notice, `${locale}:${routeId}`).not.toMatch(/https?:\/\//)
      }
    }
  })
})
