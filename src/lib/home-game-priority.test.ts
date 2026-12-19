import { describe, expect, it } from 'vitest'
import { isClassicRetroGame, prioritizeClassicGames } from './home-game-priority'

describe('classic home recommendations', () => {
  it('recognizes platform aliases and excludes modern remakes, unknown years and GCoin titles', () => {
    expect(isClassicRetroGame({ platform: 'Famicom', released_year: '1988' })).toBe(true)
    expect(isClassicRetroGame({ platform_slug: 'super-famicom', released_year: '1994' })).toBe(true)
    expect(isClassicRetroGame({ platform: 'HTML5', released_year: '1995' })).toBe(false)
    expect(isClassicRetroGame({ platform: 'GBA', released_year: '2025' })).toBe(false)
    expect(isClassicRetroGame({ platform: 'Arcade', released_year: '1997', is_gcoin_game: 1 })).toBe(false)
    expect(isClassicRetroGame({ platform: 'NES' })).toBe(false)
  })

  it('keeps other games available and preserves ordering without mutating search results', () => {
    const web = { name: 'Web game', platform: 'HTML5', released_year: '2026' }
    const contra = { name: 'Contra', platform: 'Famicom', released_year: '1988' }
    const arcade = { name: 'Arcade game', platform: 'Arcade', released_year: '1997' }
    const games = [web, contra, arcade]
    expect(prioritizeClassicGames(games)).toEqual([contra, arcade, web])
    expect(games).toEqual([web, contra, arcade])
  })

  it('leads the grid with the titles visitors look for by name', () => {
    const gta = { name: 'GTA: Vice City', platform: 'HTML5', released_year: '2002', url_slug: 'vice-city-html5-2002' }
    const contra = { name: 'Contra', platform: 'Famicom', released_year: '1988', url_slug: 'contra-nes-1988' }
    const arcade = { name: 'Arcade game', platform: 'Arcade', released_year: '1997', url_slug: 'gals-panic-arcade' }

    expect(prioritizeClassicGames([arcade, gta, contra])).toEqual([contra, gta, arcade])
  })

  it('leads the grid with the Plants vs. Zombies hybrid mod', () => {
    const hybrid = { name: '植物大战僵尸杂交版', platform: 'HTML5', released_year: '2024', url_slug: 'plants-vs-zombies-hybrid-html5-2024' }
    const web = { name: 'Web game', platform: 'HTML5', released_year: '2026' }

    expect(prioritizeClassicGames([web, hybrid])).toEqual([hybrid, web])
  })
})
