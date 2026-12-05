import type { ComponentProps } from 'react'
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { DefaultHomeTemplate } from './default-template'
import type { HomeTemplateProps } from './types'
import { getI18n } from '#/lib/i18n'

const { runSearch, navigate } = vi.hoisted(() => ({ runSearch: vi.fn(), navigate: vi.fn() }))
vi.mock('@tanstack/react-start', () => ({ useServerFn: () => runSearch }))
vi.mock('#/lib/ggemu', () => ({ searchGames: vi.fn() }))
vi.mock('@tanstack/react-router', () => ({
  useNavigate: () => navigate,
  Link: ({ children, className, id, role, tabIndex, to, 'aria-label': label, 'aria-selected': selected }: ComponentProps<'a'> & { to?: string }) => <a aria-label={label} className={className} href={to ?? '#game'} id={id} role={role} tabIndex={tabIndex} aria-selected={selected}>{children}</a>,
}))
vi.mock('./recent-played-games', () => ({ useRecentPlayedGames: () => ({ games: [], clear: vi.fn() }) }))

const games = Array.from({ length: 60 }, (_, index) => ({ _id: `game-${index}`, name: `Game ${index}` }))
const props: HomeTemplateProps = {
  games, latestGames: [], latestBlogPosts: [], layoutSeed: 0,
  filterOptions: { platforms: [], categories: [] },
  filters: { query: '', platform: '', category: '', sort: 'popular' },
  isLoading: false, lang: 'en', page: 1, pages: 2,
  pagination: { total: 120, page: 1, pages: 2, limit: 60 },
  onFilterChange: vi.fn(), onQueryChange: vi.fn(), onSearch: vi.fn(), onReset: vi.fn(), onLoadPage: vi.fn(),
  t: getI18n('en').home,
}

beforeEach(() => vi.stubGlobal('matchMedia', vi.fn(() => ({
  addEventListener: vi.fn(),
  matches: true,
  removeEventListener: vi.fn(),
}))))
afterEach(() => { cleanup(); vi.clearAllMocks(); vi.unstubAllGlobals(); vi.useRealTimers() })

it('leads English visitors to controls and compatibility guidance', () => {
  render(<DefaultHomeTemplate {...props} />)

  expect(screen.getByRole('heading', { level: 1, name: /Controls and Compatibility Guides/ })).not.toBeNull()
  const guideSection = screen.getByRole('region', { name: 'Use POKOPIE before you press play' })
  expect(within(guideSection).getByRole('heading', { name: 'Browser play guide' })).not.toBeNull()
  expect(within(guideSection).getByRole('heading', { name: 'Controls guidance' })).not.toBeNull()
  expect(within(guideSection).getByRole('heading', { name: 'Compatibility notes' })).not.toBeNull()
})

it('autoplays the hero preview when motion is allowed', () => {
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false })))

  const { container } = render(
    <DefaultHomeTemplate
      {...props}
      games={[{ ...games[0], game_video: 'https://cdn.example.com/hero.mp4' }, ...games.slice(1)]}
    />,
  )

  expect(container.querySelector('video[src="https://cdn.example.com/hero.mp4"]')).not.toBeNull()
  expect(play).toHaveBeenCalledOnce()
})

it('reveals games in batches before offering the next page', () => {
  const { container } = render(<DefaultHomeTemplate {...props} />)
  const cards = () => container.querySelectorAll('#popular-games .arcade-game-card')
  expect(cards()).toHaveLength(12)
  expect(screen.queryByRole('button', { name: props.t.next })).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Load more games' }))
  expect(cards()).toHaveLength(24)
  fireEvent.click(screen.getByRole('button', { name: 'Load more games' }))
  expect(cards()).toHaveLength(36)
  fireEvent.click(screen.getByRole('button', { name: 'Load more games' }))
  fireEvent.click(screen.getByRole('button', { name: 'Load more games' }))
  expect(cards()).toHaveLength(60)
  expect(screen.queryByRole('button', { name: 'Load more games' })).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: props.t.next }))
  expect(props.onLoadPage).toHaveBeenCalledWith(2)
})

it('offers one-click play actions on discovery cards', () => {
  render(<DefaultHomeTemplate {...props} />)

  const quickPlayLinks = screen.getAllByRole('link', { name: 'Play Game 0 online' })

  expect(quickPlayLinks.some((link) => link.getAttribute('href') === '/$locale/games/$gameId/play')).toBe(true)
})

it('opens the player instead of detail pages that stay out of the index', () => {
  const { container } = render(
    <DefaultHomeTemplate
      {...props}
      games={[
        { _id: 'reviewed', name: 'Reviewed Game', detail_page_indexable: true },
        { _id: 'excluded', name: 'Excluded Game', detail_page_indexable: false },
      ]}
    />,
  )

  const hrefs = Array.from(container.querySelectorAll('#popular-games .arcade-game-card a:not([aria-label])')).map((link) => link.getAttribute('href'))

  expect(hrefs).toContain('/$locale/games/$gameId')
  expect(hrefs).toContain('/$locale/games/$gameId/play')
})

it('resets the visible batch when results change', () => {
  const { container, rerender } = render(<DefaultHomeTemplate {...props} />)
  fireEvent.click(screen.getByRole('button', { name: 'Load more games' }))
  rerender(<DefaultHomeTemplate {...props} games={games.slice(0, 30)} />)
  expect(container.querySelectorAll('#popular-games .arcade-game-card')).toHaveLength(12)
})


it('renders unique platform game links with a collection link', () => {
  const platformGames = Array.from({ length: 10 }, (_, index) => ({
    _id: `ps1-${index}`,
    name: `PS1 game ${index}`,
  }))
  render(<DefaultHomeTemplate {...props} featureSections={[
    { title: 'PlayStation 1', games: [games[0], ...platformGames], hasHeroCard: false },
  ]} />)

  const section = screen.getByRole('region', { name: 'PlayStation 1' })
  expect(within(section).queryByText('Game 0')).toBeNull()
  expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(8)
  expect(within(section).getByRole('link', { name: /View all PS1 games/ }).getAttribute('href')).toBe('/en/ps1-games')
})

it.each(['Famicom', 'Famicom / NES'])(
  'links the %s platform card to the NES collection',
  (platformName) => {
    render(
      <DefaultHomeTemplate
        {...props}
        filterOptions={{ categories: [], platforms: [{ name: platformName }] }}
      />,
    )

    expect(screen.getByTitle('Play NES games online').getAttribute('href')).toBe('/en/nes-games')
  },
)

it('hides platform discovery while filtering games', () => {
  render(<DefaultHomeTemplate {...props} filters={{ ...props.filters, query: 'Mario' }} featureSections={[
    { title: 'Arcade', games: [{ _id: 'other', name: 'Other platform game' }], hasHeroCard: false },
  ]} />)
  expect(screen.queryByText('Other platform game')).toBeNull()
})


it('offers a reset for empty search results and distinguishes loading', () => {
  const filteredProps = { ...props, games: [], filters: { ...props.filters, query: 'missing' } }
  const { rerender } = render(<DefaultHomeTemplate {...filteredProps} />)
  fireEvent.click(screen.getByRole('button', { name: props.t.reset }))
  expect(props.onReset).toHaveBeenCalledOnce()
  rerender(<DefaultHomeTemplate {...filteredProps} isLoading />)
  expect(screen.queryByText(props.t.empty)).toBeNull()
  expect(screen.getByRole('status').textContent).toBe(props.t.loading)
})

it('labels filtered results and hides unrelated newest games', () => {
  render(<DefaultHomeTemplate {...props} filters={{ ...props.filters, query: 'game' }} latestGames={[{ _id: 'unrelated', name: 'Unrelated new game' }]} />)
  expect(screen.getByRole('heading', { name: 'Search results' })).not.toBeNull()
  expect(screen.queryByRole('heading', { name: props.t.popular })).toBeNull()
  expect(screen.queryByText('Unrelated new game')).toBeNull()
})

it('preserves newest order and hides the section when every game was already shown', () => {
  const newest = [{ _id: 'new-html', name: 'Newest HTML5', platform: 'HTML5' }, { _id: 'older-nes', name: 'Older NES', platform: 'Famicom' }]
  const { rerender } = render(<DefaultHomeTemplate {...props} latestGames={newest} />)
  const section = screen.getByRole('region', { name: props.t.newest })
  expect(within(section).getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual(['Newest HTML5', 'Older NES'])
  rerender(<DefaultHomeTemplate {...props} latestGames={[games[0]]} />)
  expect(screen.queryByRole('region', { name: props.t.newest })).toBeNull()
})


it('returns focus to the result heading only after a page change succeeds', () => {
  const scrollIntoView = vi.fn()
  const { rerender } = render(<DefaultHomeTemplate {...props} />)
  const heading = screen.getByRole('heading', { name: props.t.popular })
  heading.scrollIntoView = scrollIntoView
  rerender(<DefaultHomeTemplate {...props} isLoading />)
  expect(scrollIntoView).not.toHaveBeenCalled()
  rerender(<DefaultHomeTemplate {...props} page={2} />)
  expect(document.activeElement).toBe(heading)
  expect(scrollIntoView).toHaveBeenCalledOnce()
  expect(screen.getByText('Page 2 / 2')).not.toBeNull()
})

it('does not navigate to stale suggestions while the query is changing', async () => {
  vi.useFakeTimers()
  runSearch.mockResolvedValue({ games: [{ _id: 'old-game', name: 'Old suggestion' }] })
  const { rerender } = render(<DefaultHomeTemplate {...props} filters={{ ...props.filters, query: 'old' }} />)
  const input = screen.getByRole('combobox')
  fireEvent.focus(input)
  await act(async () => { await vi.advanceTimersByTimeAsync(220) })
  fireEvent.keyDown(input, { key: 'ArrowDown' })
  const option = screen.getByRole('option')
  expect(input.getAttribute('aria-activedescendant')).toBe(option.id)
  expect(option.getAttribute('aria-selected')).toBe('true')
  rerender(<DefaultHomeTemplate {...props} filters={{ ...props.filters, query: 'new' }} />)
  fireEvent.keyDown(input, { key: 'Enter' })
  expect(navigate).not.toHaveBeenCalled()
  expect(screen.queryByRole('option')).toBeNull()
  expect(input.getAttribute('aria-activedescendant')).toBeNull()
})

it('switches the lobby to popular games from the selected platform', async () => {
  runSearch.mockResolvedValue({
    games: [
      { _id: 'nes-hero', name: 'NES Hero', platform: 'Famicom' },
      { _id: 'nes-trending', name: 'NES Trending', platform: 'Famicom' },
    ],
  })
  render(<DefaultHomeTemplate {...props} filterOptions={{ categories: [], platforms: [{ name: 'Famicom' }] }} />)

  fireEvent.click(screen.getByRole('button', { name: 'NES' }))

  expect(screen.getByRole('button', { name: 'NES' }).getAttribute('aria-pressed')).toBe('true')
  await waitFor(() => expect(screen.getByRole('heading', { name: 'NES Hero' })).not.toBeNull())
  expect(screen.getByText('NES Trending')).not.toBeNull()
  expect(runSearch).toHaveBeenCalledWith({
    data: { limit: 5, locale: 'en', page: 1, platform: 'Famicom', sort: 'popular' },
  })
})

it('moves between featured games with the hero controls', () => {
  render(<DefaultHomeTemplate {...props} filters={{ ...props.filters, query: 'game' }} />)

  expect(screen.getByRole('heading', { level: 2, name: 'Game 0' })).not.toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Next game' }))
  expect(screen.getByRole('heading', { level: 2, name: 'Game 1' })).not.toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Game 4: Game 3' }))
  expect(screen.getByRole('heading', { level: 2, name: 'Game 3' })).not.toBeNull()
})

it('automatically advances the hero on desktop', () => {
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', vi.fn(() => ({
    addEventListener: vi.fn(),
    matches: false,
    removeEventListener: vi.fn(),
  })))
  render(<DefaultHomeTemplate {...props} filters={{ ...props.filters, query: 'game' }} />)

  expect(screen.getByRole('heading', { level: 2, name: 'Game 0' })).not.toBeNull()
  act(() => { vi.advanceTimersByTime(6000) })
  expect(screen.getByRole('heading', { level: 2, name: 'Game 1' })).not.toBeNull()
})


it('scrolls keyboard-selected search suggestions into view', async () => {
  vi.useFakeTimers()
  runSearch.mockResolvedValue({ games: games.slice(0, 6) })
  render(<DefaultHomeTemplate {...props} filters={{ ...props.filters, query: 'game' }} />)
  const input = screen.getByRole('combobox')
  fireEvent.focus(input)
  await act(async () => { await vi.advanceTimersByTimeAsync(220) })
  const options = screen.getAllByRole('option')
  const scroll = vi.fn()
  options[5].scrollIntoView = scroll
  for (let index = 0; index < 6; index += 1) fireEvent.keyDown(input, { key: 'ArrowDown' })
  expect(options[5].getAttribute('aria-selected')).toBe('true')
  expect(scroll).toHaveBeenCalledWith({ block: 'nearest' })
})

it('keeps a featured game when the popular feed is empty but another feed has games', () => {
  render(<DefaultHomeTemplate {...props} games={[]} latestGames={[games[0]]} lang="ko" t={getI18n('ko').home} />)
  expect(screen.getByRole('link', { name: '지금 플레이' })).toBeTruthy()
})


it('reports a failed suggestion request instead of claiming there are no matches', async () => {
  vi.useFakeTimers()
  runSearch.mockRejectedValueOnce(new Error('Upstream unavailable'))
  render(<DefaultHomeTemplate {...props} lang="ko" t={getI18n('ko').home} filters={{ ...props.filters, query: 'contra' }} />)
  fireEvent.focus(screen.getByRole('combobox'))
  await act(async () => vi.advanceTimersByTime(250))
  expect(screen.getByRole('alert').textContent).toBe(getI18n('ko').home.loadError)
  expect(screen.queryByRole('option')).toBeNull()
})
