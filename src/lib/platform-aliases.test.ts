import { describe, expect, it } from 'vitest'

import { getLocalGames } from './local-game-catalog'
import { getCanonicalPlatformName } from './platform-aliases'

// The platform names the upstream API accepts. A new local platform has to be
// added here and to the alias table, otherwise its games stay invisible in the
// platform filters.
const upstreamPlatformNames = new Set([
  'Arcade',
  'Atari Jaguar',
  'DOS',
  'FLASH',
  'Famicom',
  'Famicom Disk System',
  'Game Boy',
  'Game Boy Advance',
  'Game Boy Color',
  'Game Gear',
  'Genesis',
  'HTML5',
  'Java',
  'Master System',
  'Neo Geo Pocket Color',
  'Nintendo 64',
  'Nintendo DS',
  'Nintendo Switch',
  'PC Engine',
  'PlayStation 1',
  'PlayStation Portable',
  'SYMBIAN',
  'Sega 32X',
  'Sega CD',
  'Sega Saturn',
  'Super Famicom',
  'Virtual Boy',
  'WonderSwan',
  'WonderSwan Color',
])

describe('platform aliases', () => {
  it('maps local catalog names to the upstream platform names', () => {
    expect(getCanonicalPlatformName('Nintendo Entertainment System')).toBe('Famicom')
    expect(getCanonicalPlatformName('Super Nintendo Entertainment System')).toBe('Super Famicom')
    expect(getCanonicalPlatformName('PlayStation')).toBe('PlayStation 1')
    expect(getCanonicalPlatformName('Game Boy Advance')).toBe('Game Boy Advance')
    expect(getCanonicalPlatformName('Nintendo 64')).toBe('Nintendo 64')
    expect(getCanonicalPlatformName('Nintendo DS')).toBe('Nintendo DS')
    expect(getCanonicalPlatformName('Arcade')).toBe('Arcade')
    expect(getCanonicalPlatformName('DOS')).toBe('DOS')
    expect(getCanonicalPlatformName('HTML5')).toBe('HTML5')
    expect(getCanonicalPlatformName('Flash')).toBe('FLASH')
  })

  it('maps short aliases and slugs to the upstream platform names', () => {
    expect(getCanonicalPlatformName('nes')).toBe('Famicom')
    expect(getCanonicalPlatformName('NES')).toBe('Famicom')
    expect(getCanonicalPlatformName('snes')).toBe('Super Famicom')
    expect(getCanonicalPlatformName('SNES')).toBe('Super Famicom')
    expect(getCanonicalPlatformName('gba')).toBe('Game Boy Advance')
    expect(getCanonicalPlatformName('n64')).toBe('Nintendo 64')
    expect(getCanonicalPlatformName('nds')).toBe('Nintendo DS')
    expect(getCanonicalPlatformName('ps1')).toBe('PlayStation 1')
    expect(getCanonicalPlatformName('playstation-1')).toBe('PlayStation 1')
    expect(getCanonicalPlatformName('game-boy-advance')).toBe('Game Boy Advance')
    expect(getCanonicalPlatformName('famicom / nes')).toBe('Famicom')
    expect(getCanonicalPlatformName('sega genesis')).toBe('Genesis')
    expect(getCanonicalPlatformName('mega drive')).toBe('Genesis')
  })

  it('keeps upstream names untouched', () => {
    expect(getCanonicalPlatformName('Famicom')).toBe('Famicom')
    expect(getCanonicalPlatformName('Super Famicom')).toBe('Super Famicom')
    expect(getCanonicalPlatformName('PlayStation 1')).toBe('PlayStation 1')
    expect(getCanonicalPlatformName('Genesis')).toBe('Genesis')
    expect(getCanonicalPlatformName('Game Boy')).toBe('Game Boy')
  })

  it('keeps unknown names untouched so unknown filters still work', () => {
    expect(getCanonicalPlatformName('WonderSwan Color')).toBe('WonderSwan Color')
    expect(getCanonicalPlatformName('PC Engine')).toBe('PC Engine')
  })

  it('returns an empty string for an empty platform', () => {
    expect(getCanonicalPlatformName('')).toBe('')
    expect(getCanonicalPlatformName('   ')).toBe('')
  })

  it('maps every local catalog platform to an upstream platform', () => {
    for (const game of getLocalGames()) {
      const platform = game.platform ?? ''

      expect(upstreamPlatformNames.has(getCanonicalPlatformName(platform))).toBe(true)
    }
  })
})
