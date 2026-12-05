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
  fetchMock = vi.fn()
  vi.stubGlobal('fetch', fetchMock)
  vi.stubGlobal('caches', undefined)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

function liveRoomResponse(urlSlug: string) {
  return Response.json({
    items: [
        {
          roomId: 'room-1',
          game: {
            _id: 'live-id',
            slug: urlSlug,
            url_slug: urlSlug,
            name: 'Live Game',
            game_cover: 'https://cdn.example.com/cover.jpg',
            platform: 'NES',
          },
        },
    ],
    pagination: { total: 1, page: 1, limit: 12, pages: 1 },
  })
}

describe('live room game links', () => {
  it('marks a curated game so the live page can open its detail page', async () => {
    fetchMock.mockResolvedValueOnce(liveRoomResponse('tekken-ps1-1995'))
    const { searchLiveRooms } = await import('./ggemu')

    const result = await searchLiveRooms({ data: { limit: 12, locale: 'en', page: 1 } })

    expect(result.rooms[0].game.detail_page_indexable).toBe(true)
  })

  it('marks an unreviewed game so the live page opens the player instead', async () => {
    fetchMock.mockResolvedValueOnce(liveRoomResponse('unreviewed-live-game-nes-1994'))
    const { searchLiveRooms } = await import('./ggemu')

    const result = await searchLiveRooms({ data: { limit: 12, locale: 'en', page: 1 } })

    expect(result.rooms[0].game.detail_page_indexable).toBe(false)
  })
})
