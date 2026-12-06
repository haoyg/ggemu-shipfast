import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@tanstack/react-start', () => ({
  createServerFn: () => ({
    handler: (handler: unknown) => handler,
    validator: () => ({ handler: (handler: unknown) => handler }),
  }),
}))
vi.mock('@tanstack/react-start/server', () => ({ getRequestUrl: () => new URL('https://pokopie.com/en') }))

const searchResponse = () => Response.json({
  success: true,
  data: [{ _id: 'upstream-id', url_slug: 'upstream-game', name: 'Upstream Game', platform: 'Famicom' }],
  pagination: { total: 1, page: 1, limit: 24, pages: 1 },
})

let fetchMock: ReturnType<typeof vi.fn>

beforeEach(() => {
  vi.resetModules()
  fetchMock = vi.fn().mockResolvedValue(searchResponse())
  vi.stubGlobal('fetch', fetchMock)
  vi.stubGlobal('caches', { default: { match: vi.fn(), put: vi.fn() } })
})

afterEach(() => {
  vi.unstubAllGlobals()
})

async function search(platform: string) {
  const { searchGames } = await import('./ggemu')

  return searchGames({
    data: { category: '', limit: 24, locale: 'en', page: 1, platform, query: '', sort: 'popular' },
  })
}

function requestedPlatform() {
  const url = String(fetchMock.mock.calls[0]?.[0] ?? '')
  return new URL(url).searchParams.get('platform')
}

describe('platform search', () => {
  it('sends the upstream platform name for a local catalog name', async () => {
    await search('Nintendo Entertainment System')

    expect(requestedPlatform()).toBe('Famicom')
  })

  it('sends the upstream platform name for a PlayStation alias', async () => {
    await search('PlayStation')

    expect(requestedPlatform()).toBe('PlayStation 1')
  })

  it('keeps an upstream platform name untouched', async () => {
    await search('Super Famicom')

    expect(requestedPlatform()).toBe('Super Famicom')
  })

  it('still finds the local catalog games for a canonical platform name', async () => {
    const result = await search('Nintendo Entertainment System')

    expect(result.games.map((game) => game.url_slug)).toContain('contra-nes-1988')
  })
})
