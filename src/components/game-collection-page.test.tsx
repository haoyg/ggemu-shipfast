import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { GameCollectionCard } from './game-collection-page'
import { canOpenGameDetailPage } from '#/lib/game-detail-link'
import { markIndexableGames } from '#/lib/game-index-policy'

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
})

describe('collection game cards', () => {
  it('links a reviewed game to its indexable detail page', () => {
    const [game] = markIndexableGames(
      [{ url_slug: 'super-mario-bros-nes-1985', name: 'Super Mario Bros.' }],
      'en',
    )

    const { container } = render(
      <GameCollectionCard coverAlt="Game cover" game={game} isPriority={false} locale="en" />,
    )

    const hrefs = Array.from(container.querySelectorAll('a')).map((link) => link.getAttribute('href'))

    expect(hrefs).toContain('/en/games/super-mario-bros-nes-1985')
    expect(hrefs).toContain('/en/games/super-mario-bros-nes-1985/play')
  })

  it('keeps excluded games out of the collection link graph', () => {
    const [game] = markIndexableGames(
      [{ url_slug: 'unreviewed-template-game', name: 'Unreviewed Template Game' }],
      'en',
    )

    const { container } = render(
      <GameCollectionCard coverAlt="Game cover" game={game} isPriority={false} locale="en" />,
    )

    const hrefs = Array.from(container.querySelectorAll('a')).map((link) => link.getAttribute('href'))

    expect(hrefs.length).toBeGreaterThan(0)
    expect(hrefs).not.toContain('/en/games/unreviewed-template-game')
    expect(hrefs.every((href) => href === '/en/games/unreviewed-template-game/play')).toBe(true)
  })

  it('only opens detail pages that stay in the index for the current locale', () => {
    const [englishGame] = markIndexableGames(
      [{ url_slug: 'crash-bandicoot-2-cortex-strikes-back-ps1-1997' }],
      'en',
    )
    const [traditionalChineseGame] = markIndexableGames(
      [{ url_slug: 'crash-bandicoot-2-cortex-strikes-back-ps1-1997' }],
      'zh-TW',
    )

    expect(canOpenGameDetailPage(englishGame)).toBe(true)
    expect(canOpenGameDetailPage(traditionalChineseGame)).toBe(false)
  })
})
