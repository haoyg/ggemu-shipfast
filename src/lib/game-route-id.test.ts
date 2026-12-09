import { describe, expect, it } from 'vitest'

import {
  getCanonicalGameRouteId,
  getUpstreamGameRouteId,
  isSitemapGameRouteId,
} from './game-route-id'

describe('game route ids', () => {
  it('uses a verified equivalent slug for known duplicate records', () => {
    expect(getCanonicalGameRouteId({
      _id: '69d19027eb21396d61959413',
      name: 'Crash Bandicoot',
    })).toBe('crash-bandicoot-ps1-1996')
  })

  it.each([
    ['69cc9932a1f847282b35b6a5', 'super-mario-64-n64-1996'],
    ['69cda6d55d5e184df7111a2f', 'naruto-konoha-ninpouchou-wsc-2001'],
    ['69d19a43eb21396d6195a021', 'new-super-mario-bros-nds-2006'],
  ])('replaces a known bare ObjectId with a readable route', (_id, expected) => {
    expect(getCanonicalGameRouteId({ _id })).toBe(expected)
    expect(getUpstreamGameRouteId(expected)).toBe(_id)
  })

  it.each([
    ['69db25ef2a69d0f598a603a4', 'animal-crossing-wild-world-nds-2005'],
    ['69d19a73eb21396d6195a11a', 'spider-man-2-nds-2004'],
    ['69d1907ceb21396d619595c0', 'tom-and-jerry-in-house-trap-ps1-2000'],
    ['69d18cdeeb21396d61959388', 'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003'],
    ['69d18aa1eb21396d61959324', 'double-dragon-v-the-shadow-falls-jaguar-1994'],
    ['69ce584082fc0d493a9f6754', 'from-tv-animation-slam-dunk-2-snes-1995'],
  ])('gives the games without an address a readable route', (_id, expected) => {
    expect(getCanonicalGameRouteId({ _id })).toBe(expected)
    expect(getUpstreamGameRouteId(expected)).toBe(_id)
  })

  it.each([
    ['69d19a48eb21396d6195a03c', 'animal-crossing-wild-world-nds-2005'],
    ['69d19a78eb21396d6195a12f', 'spider-man-2-nds-2004'],
    ['69d1906ceb21396d61959572', 'tom-and-jerry-in-house-trap-ps1-2000'],
    ['69cda7245d5e184df7111a7e', 'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003'],
    ['69cda9525d5e184df7111ffb', 'double-dragon-v-the-shadow-falls-jaguar-1994'],
    ['69ce5a7382fc0d493a9f67a9', 'from-tv-animation-slam-dunk-2-snes-1995'],
  ])('gives the second record of a game the same route', (_id, expected) => {
    expect(getCanonicalGameRouteId({ _id })).toBe(expected)
  })

  it('keeps upstream readable slugs as canonical ids', () => {
    expect(getCanonicalGameRouteId({
      _id: '69bc1506f8bfc155e8aec3ee',
      url_slug: 'kodingergoy-html5',
    })).toBe('kodingergoy-html5')
  })

  it('excludes bare ObjectIds from sitemap submission', () => {
    expect(isSitemapGameRouteId('69d19a43eb21396d6195a021')).toBe(false)
    expect(isSitemapGameRouteId('crash-bandicoot-ps1-1996')).toBe(true)
  })

  it('sends the old address of a renamed game to the new one', () => {
    expect(getUpstreamGameRouteId('naruto-rpg-gba-2003')).toBe('naruto-rpg-cn-gba-2003')
    expect(getUpstreamGameRouteId('naruto-rpg-cn-gba-2003')).toBe('naruto-rpg-cn-gba-2003')
  })
})
