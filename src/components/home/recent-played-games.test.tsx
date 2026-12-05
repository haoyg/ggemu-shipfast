import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { RecentPlayedGamesSection, saveRecentPlayedGame } from './recent-played-games'

vi.mock('@tanstack/react-router', () => ({
  Link: ({
    children,
    params,
    search: _search,
    to,
    ...rest
  }: {
    children: React.ReactNode
    params?: { gameId: string; locale: string }
    search?: unknown
    to: string
  } & Record<string, unknown>) => (
    <a href={to.replace('$locale', params?.locale ?? 'en').replace('$gameId', params?.gameId ?? '')} {...rest}>
      {children}
    </a>
  ),
}))

afterEach(() => {
  cleanup()
  window.localStorage.clear()
})

describe('recently played games', () => {
  it('opens the detail page only in the locales where it stays in the index', () => {
    saveRecentPlayedGame({ name: 'Retro Game', url_slug: 'retro-game' }, 'retro-game', ['en'])

    const { container } = render(<RecentPlayedGamesSection lang="en" />)

    expect(container.querySelector('a')?.getAttribute('href')).toBe('/en/games/retro-game')
  })

  it('opens the player in locales without an indexable detail page', () => {
    saveRecentPlayedGame({ name: 'Retro Game', url_slug: 'retro-game' }, 'retro-game', ['en'])

    const { container } = render(<RecentPlayedGamesSection lang="zh-CN" />)

    expect(container.querySelector('a')?.getAttribute('href')).toBe('/zh-CN/games/retro-game/play')
  })
})
