import { describe, expect, it } from 'vitest'

import {
  getPlatformDisplayName,
  getPlatformSchemaName,
} from './platform-names'

describe('platform names', () => {
  it('shows the familiar name for every known platform', () => {
    expect(getPlatformDisplayName('Famicom')).toBe('NES')
    expect(getPlatformDisplayName('Super Famicom')).toBe('SNES')
    expect(getPlatformDisplayName('PlayStation 1')).toBe('PS1')
    expect(getPlatformDisplayName('Game Boy Advance')).toBe('GBA')
    expect(getPlatformDisplayName('Nintendo 64')).toBe('N64')
    expect(getPlatformDisplayName('Genesis')).toBe('Sega Genesis')
    expect(getPlatformDisplayName('Nintendo Entertainment System')).toBe('NES')
  })

  it('keeps unknown platforms readable', () => {
    expect(getPlatformDisplayName('WonderSwan Color')).toBe('WonderSwan Color')
    expect(getPlatformDisplayName('Arcade')).toBe('Arcade')
    expect(getPlatformDisplayName('')).toBe('')
  })

  it('uses the general platform name in structured data', () => {
    expect(getPlatformSchemaName('Famicom')).toBe('Nintendo Entertainment System')
    expect(getPlatformSchemaName('Super Famicom')).toBe('Super Nintendo Entertainment System')
    expect(getPlatformSchemaName('PlayStation 1')).toBe('PlayStation')
    expect(getPlatformSchemaName('Genesis')).toBe('Sega Genesis')
    expect(getPlatformSchemaName('Game Boy Advance')).toBe('Game Boy Advance')
    expect(getPlatformSchemaName('Nintendo Entertainment System')).toBe('Nintendo Entertainment System')
  })
})
