import { describe, expect, it } from 'vitest'

import { getPlatformArtwork, getPlatformIconSlug, isArcadePlatform } from './platform-icons'

const shippedIcons = [
  'arcade',
  'gba',
  'genesis',
  'n64',
  'nes',
  'ps1',
  'snes',
]

describe('platform icons', () => {
  it('maps every known platform name to a shipped icon', () => {
    const names = [
      'Arcade',
      'ARCADE',
      '街机',
      'アーケード',
      'Famicom',
      'Famicom / NES',
      'NES',
      'Nintendo Entertainment System',
      'SNES',
      'Super Famicom',
      'Super Nintendo',
      'Super Nintendo Entertainment System',
      'Game Boy Advance',
      'game-boy-advance',
      'GBA',
      'Nintendo 64',
      'N64',
      'PlayStation',
      'PlayStation 1',
      'PS1',
      'Genesis',
      'Sega Genesis',
    ]

    for (const name of names) {
      const slug = getPlatformIconSlug(name)

      expect(slug, name).toBeTruthy()
      expect(shippedIcons, name).toContain(slug)
      expect(getPlatformArtwork(name)).toBe(`/platform-icons/${slug}.webp`)
    }
  })

  it('returns no artwork for unknown platforms instead of a broken url', () => {
    expect(getPlatformIconSlug('WonderSwan Color')).toBeUndefined()
    expect(getPlatformArtwork('WonderSwan Color')).toBeUndefined()
  })

  it('detects the arcade platform in every locale spelling', () => {
    for (const name of ['Arcade', 'ARCADE', 'arcade', '街机', '街機', 'アーケード', '아케이드']) {
      expect(isArcadePlatform(name), name).toBe(true)
    }

    expect(isArcadePlatform('NES')).toBe(false)
    expect(isArcadePlatform('Genesis')).toBe(false)
  })
})
