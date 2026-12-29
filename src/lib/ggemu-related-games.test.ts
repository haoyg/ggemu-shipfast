import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@tanstack/react-start', () => ({
  createServerFn: () => ({
    handler: (handler: unknown) => handler,
    validator: () => ({ handler: (handler: unknown) => handler }),
  }),
}))
vi.mock('@tanstack/react-start/server', () => ({ getRequestUrl: () => new URL('https://pokopie.com/en') }))

let fetchMock: ReturnType<typeof vi.fn>

beforeEach(() => {
  vi.resetModules()
  // The server function loads the index policy lazily, so real time must keep running.
  vi.useFakeTimers({ shouldAdvanceTime: true })
  fetchMock = vi.fn()
  vi.stubGlobal('fetch', fetchMock)
  vi.stubGlobal('caches', undefined)
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('related game loading', () => {
  it('stops waiting for optional recommendations after two seconds', async () => {
    fetchMock.mockImplementation((_url: string, options: RequestInit) => new Promise((_resolve, reject) => {
      options.signal!.addEventListener('abort', () => reject(new DOMException('Timed out', 'AbortError')))
    }))
    const { getRelatedGamePageData } = await import('./ggemu')
    const pending = getRelatedGamePageData({
      data: {
        category: 'Action',
        currentId: 'upstream-game-nes-1990',
        developer: 'Konami',
        locale: 'en',
        name: 'Contra',
      },
    })

    await vi.advanceTimersByTimeAsync(2_000)

    await expect(pending).resolves.toEqual({
      relatedByCategory: [],
      relatedByDeveloper: [],
      relatedByTitle: [],
    })
    expect(fetchMock).toHaveBeenCalledTimes(3)
  })

  it('asks the upstream for the titles of the same series', async () => {
    fetchMock.mockImplementation(async (url: string) => {
      const query = new URL(url).searchParams.get('query')

      if (query === 'Metal Slug') {
        return new Response(JSON.stringify({
          success: true,
          data: [
            { _id: '1', url_slug: 'metal-slug-4-arcade-2002', name: 'Metal Slug 4', platform: 'Arcade', categories: ['Shooter'], developer: 'SNK' },
            { _id: '2', url_slug: 'metal-slug-3-arcade-2000', name: 'Metal Slug 3', platform: 'Arcade', categories: ['Shooter'], developer: 'SNK' },
          ],
          pagination: { total: 2, page: 1, limit: 8, pages: 1 },
        }))
      }

      return new Response(JSON.stringify({ success: true, data: [], pagination: { total: 0, page: 1, limit: 8, pages: 0 } }))
    })
    const { getRelatedGamePageData } = await import('./ggemu')
    const pending = getRelatedGamePageData({
      data: {
        category: 'Shooter',
        currentId: 'metal-slug-4-arcade-2002',
        developer: 'SNK',
        locale: 'en',
        name: 'Metal Slug 4',
      },
    })

    const result = await pending

    expect(result.relatedByTitle.map((game) => game.url_slug)).toEqual(['metal-slug-3-arcade-2000'])
  })

  it('keeps the answer of the upstream for the pages that ask the same question', async () => {
    fetchMock.mockImplementation(async () => new Response(JSON.stringify({
      success: true,
      data: [
        { _id: '1', url_slug: 'metal-slug-arcade-1996', name: 'Metal Slug', platform: 'Arcade', categories: ['Shooter'], developer: 'SNK' },
      ],
      pagination: { total: 1, page: 1, limit: 8, pages: 1 },
    })))
    const { getRelatedGamePageData } = await import('./ggemu')
    const first = await getRelatedGamePageData({
      data: {
        category: 'Shooter',
        currentId: 'metal-slug-4-arcade-2002',
        developer: 'SNK',
        locale: 'en',
        name: 'Metal Slug 4',
      },
    })

    expect(fetchMock).toHaveBeenCalledTimes(3)

    // The response of the upstream is kept for a few minutes, so the time
    // passes before the kept answers of the site are the only ones left.
    await vi.advanceTimersByTimeAsync(6 * 60 * 1000)

    // The second page of the series asks the upstream the same three
    // questions, so the kept answers answer them.
    const second = await getRelatedGamePageData({
      data: {
        category: 'Shooter',
        currentId: 'metal-slug-3-arcade-2000',
        developer: 'SNK',
        locale: 'en',
        name: 'Metal Slug 3',
      },
    })

    expect(fetchMock).toHaveBeenCalledTimes(3)
    expect(second.relatedByCategory.map((game) => game.url_slug)).toEqual(
      first.relatedByCategory.map((game) => game.url_slug),
    )
  })

  it('asks the upstream again when it did not answer', async () => {
    fetchMock.mockImplementation(async () => new Response(JSON.stringify({
      success: true,
      data: [],
      pagination: { total: 0, page: 1, limit: 8, pages: 0 },
    })))
    const { getRelatedGamePageData } = await import('./ggemu')
    await getRelatedGamePageData({
      data: {
        category: 'Shooter',
        currentId: 'metal-slug-4-arcade-2002',
        developer: 'SNK',
        locale: 'en',
        name: 'Metal Slug 4',
      },
    })

    await vi.advanceTimersByTimeAsync(6 * 60 * 1000)

    await getRelatedGamePageData({
      data: {
        category: 'Shooter',
        currentId: 'metal-slug-4-arcade-2002',
        developer: 'SNK',
        locale: 'en',
        name: 'Metal Slug 4',
      },
    })

    expect(fetchMock).toHaveBeenCalledTimes(6)
  })

  it('drops the filler paragraph that the upstream pads its guides with', async () => {
    fetchMock.mockImplementation(async () => new Response(JSON.stringify({
      success: true,
      data: [
        {
          _id: '1',
          url_slug: 'metal-slug-arcade-1996',
          name: 'Metal Slug',
          platform: 'Arcade',
          categories: ['Shooter'],
          developer: 'SNK',
          how_to_play: 'Run forward and shoot the tank. Start each session by identifying what the game is really asking from you.',
        },
      ],
      pagination: { total: 1, page: 1, limit: 8, pages: 1 },
    })))
    const { getRelatedGamePageData } = await import('./ggemu')
    const result = await getRelatedGamePageData({
      data: {
        category: 'Shooter',
        currentId: 'metal-slug-4-arcade-2002',
        developer: 'SNK',
        locale: 'en',
        name: 'Metal Slug 4',
      },
    })

    expect(result.relatedByCategory[0].how_to_play).toBe('Run forward and shoot the tank.')
  })
})
