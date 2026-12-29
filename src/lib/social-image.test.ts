import { describe, expect, it } from 'vitest'

import { getSocialImageUrl } from '#/lib/social-image'

describe('social image urls', () => {
  it('replaces the local vector covers with their png raster', () => {
    expect(
      getSocialImageUrl('https://pokopie.com/game-covers/super-mario-bros.svg'),
    ).toBe('https://pokopie.com/game-covers/super-mario-bros.png')
    expect(
      getSocialImageUrl('https://pokopie.com/game-covers/contra-nes-1988.svg'),
    ).toBe('https://pokopie.com/game-covers/contra-nes-1988.png')
    expect(
      getSocialImageUrl('https://pokopie.com/game-covers/geometry-dash-advance-gba-2025.svg'),
    ).toBe('https://pokopie.com/game-covers/geometry-dash-advance-gba-2025.png')
    expect(
      getSocialImageUrl('https://pokopie.com/game-covers/commandos-dos-1998.svg'),
    ).toBe('https://pokopie.com/game-covers/commandos-dos-1998.png')
  })

  it('keeps every other cover untouched', () => {
    expect(
      getSocialImageUrl('https://storage.ggemu.com/games/abc/game_cover.jpg'),
    ).toBe('https://storage.ggemu.com/games/abc/game_cover.jpg')
    expect(
      getSocialImageUrl('https://emulatorgamer.com/covers/ps/tenchu-2.webp'),
    ).toBe('https://emulatorgamer.com/covers/ps/tenchu-2.webp')
  })

  it('returns nothing for a missing cover', () => {
    expect(getSocialImageUrl(undefined)).toBeUndefined()
    expect(getSocialImageUrl('  ')).toBeUndefined()
  })
})
