import { describe, expect, it } from 'vitest'

import { getChinesePlatformPlayNote, getCollectionPriorityGames, seoPriorityGames } from './seo-priority-games'
import { isIndexableGameDetail } from './game-index-policy'

describe('SEO priority games', () => {
  it('keeps the current ranking opportunities on the English homepage', () => {
    expect(seoPriorityGames.map((game) => game.slug)).toEqual([
      'super-mario-bros-the-lost-levels-enhanced-snes-1993',
      'paperboy-n64-1999',
      'pok-mon-heartgold-version-nds-2009',
      'donkey-kong-nes-1983',
      'tekken-ps1-1995',
      'bfcm-2026-skate-html5-2026',
      'plants-vs-zombies-hybrid-html5-2024',
      'tetris-dx-gb-1998',
      'pokemon-gold-gbc-1999',
    ])
  })

  it('maps each supported collection to its relevant priority game', () => {
    expect(getCollectionPriorityGames('/en/n64-games').map((game) => game.slug)).toEqual([
      'paperboy-n64-1999',
    ])
    expect(getCollectionPriorityGames('/en/gba-games')).toEqual([])
    expect(getCollectionPriorityGames('/en/game-boy-games').map((game) => game.slug)).toEqual([
      'tetris-dx-gb-1998',
      'pokemon-gold-gbc-1999',
    ])
  })
})
it.each([
  ['/zh-CN/gba-games', 3],
  ['/zh-CN/ps1-games', 3],
  ['/zh-CN/nes-games', 3],
  ['/zh-CN/snes-games', 1],
  ['/zh-CN/n64-games', 2],
  ['/zh-CN/game-boy-games', 2],
])('links reviewed games with play notes from %s', (path, count) => {
  const picks = getCollectionPriorityGames(path)
  expect(picks).toHaveLength(count)
  for (const game of picks) {
    expect(game.description).toBeTruthy()
    expect(getChinesePlatformPlayNote(game.slug)).toBeTruthy()
  }
})

// The curated picks link straight to their detail pages, so those pages must stay in the index.
describe('curated pick indexability', () => {
  it('keeps the English homepage picks indexable in English', () => {
    for (const game of seoPriorityGames) {
      expect(isIndexableGameDetail({ url_slug: game.slug }, 'en')).toBe(true)
    }
  })

  it('keeps the Chinese collection picks indexable in Simplified Chinese', () => {
    const paths = ['/zh-CN/gba-games', '/zh-CN/ps1-games', '/zh-CN/nes-games', '/zh-CN/snes-games', '/zh-CN/n64-games']

    for (const path of paths) {
      for (const game of getCollectionPriorityGames(path)) {
        expect(isIndexableGameDetail({ url_slug: game.slug }, 'zh-CN')).toBe(true)
      }
    }
  })
})
