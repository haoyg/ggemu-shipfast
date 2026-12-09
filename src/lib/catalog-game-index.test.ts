import { describe, expect, it } from 'vitest'
import { getClassicGameRouteIds } from './classic-game-index'
import { getCatalogGameRouteIds, isCatalogGameRouteId, isCatalogIndexableGame } from './catalog-game-index'
import { getIndexableGameLocales, getIndexableGameRouteIds } from './game-index-policy'

describe('catalog game index', () => {
  it('holds a single readable route id per game', () => {
    const routeIds = getCatalogGameRouteIds()

    expect(routeIds.length).toBeGreaterThan(400)
    expect(new Set(routeIds).size).toBe(routeIds.length)
    for (const routeId of routeIds) {
      expect(routeId).toMatch(/^[a-z0-9][a-z0-9-]*$/)
      expect(routeId).not.toMatch(/^[0-9a-f]{24}$/)
    }
  })

  it('keeps the games that the reviewed copy already covers out of the batch', () => {
    const classicRouteIds = new Set<string>(getClassicGameRouteIds())

    for (const routeId of getCatalogGameRouteIds()) {
      expect(classicRouteIds.has(routeId)).toBe(false)
    }
  })

  it('puts the English page of a catalog game into the index', () => {
    const routeId = getCatalogGameRouteIds()[0]
    const game = { url_slug: routeId, name: 'A catalog game' }

    expect(isCatalogGameRouteId(routeId)).toBe(true)
    expect(isCatalogIndexableGame(game, 'en')).toBe(true)
    expect(isCatalogIndexableGame(game, 'zh-CN')).toBe(false)
    expect(getIndexableGameLocales(game)).toEqual(['en'])
  })

  it('keeps a game that is not in the list out of the index', () => {
    const game = { url_slug: 'a-game-that-is-not-in-the-list', name: 'Unknown game' }

    expect(isCatalogIndexableGame(game, 'en')).toBe(false)
    expect(getIndexableGameLocales(game)).toEqual([])
  })

  it('sends the catalog games to the sitemap', () => {
    const routeIds = new Set(getIndexableGameRouteIds())

    for (const routeId of getCatalogGameRouteIds()) {
      expect(routeIds.has(routeId)).toBe(true)
    }
  })

  it('keeps the debug records of the upstream out of the batch', () => {
    for (const routeId of getCatalogGameRouteIds()) {
      expect(routeId).not.toMatch(/\b(test|sdk|demo|beta|sample|trial)\b/)
    }
  })
})
