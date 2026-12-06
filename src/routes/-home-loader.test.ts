import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { HomeLoaderData } from '#/components/home/types'
import { Route } from './$locale'

const { searchGames } = vi.hoisted(() => ({ searchGames: vi.fn() }))
vi.mock('#/lib/ggemu', async (importOriginal) => ({
  ...await importOriginal<typeof import('#/lib/ggemu')>(),
  searchGames,
  getGameFilterOptions: vi.fn(async () => ({ platforms: [], categories: [] })),
  searchBlogPosts: vi.fn(async () => ({ blogPosts: [] })),
}))
vi.mock('#/lib/seo', async (importOriginal) => ({
  ...await importOriginal<typeof import('#/lib/seo')>(),
  getSeoOrigin: vi.fn(async () => 'https://pokopie.com'),
}))

const load = Route.options.loader as unknown as (options: {
  deps: object
  params: { locale: string }
  location: { pathname: string }
}) => Promise<HomeLoaderData>
const options = (pathname: string, deps: Record<string, unknown> = {}) => ({
  deps,
  params: { locale: 'en' },
  location: { pathname },
})

const head = Route.options.head as unknown as (context: {
  loaderData: HomeLoaderData
  params: { locale: string }
  match: { search: Record<string, unknown> }
  matches: Array<{ routeId: string }>
}) => {
  links?: Array<{ rel: string; href: string }>
  meta?: Array<{ name?: string; content?: string }>
  scripts?: Array<{ children?: string }>
}

beforeEach(() => {
  vi.clearAllMocks()
  searchGames.mockResolvedValue({ games: [], pagination: { page: 1, pages: 1, total: 0, limit: 24 } })
})

describe('home data loading', () => {
  it('skips home catalog requests on nested game pages', async () => {
    const data = await load(options('/en/games/contra/play'))
    expect(searchGames).not.toHaveBeenCalled()
    expect(data.games).toEqual([])
    expect(data.seoOrigin).toBe('https://pokopie.com')
  })

  it('loads the home catalog when returning from a game page', async () => {
    await load(options('/en/games/contra'))
    await load(options('/en'))
    expect(searchGames).toHaveBeenCalled()
    expect(Route.options.shouldReload).toBe(true)
  })
})

describe('home url filters', () => {
  it('asks the upstream api for the filtered games', async () => {
    await load(options('/en', { platform: 'NES', category: 'Action', sort: 'newest' }))

    expect(searchGames).toHaveBeenCalledWith({
      data: expect.objectContaining({
        category: 'Action',
        platform: 'NES',
        sort: 'newest',
      }),
    })
  })

  it('points the canonical url at the platform collection page', () => {
    const result = head({
      loaderData: { seoOrigin: 'https://pokopie.com' } as unknown as HomeLoaderData,
      params: { locale: 'en' },
      match: { search: { platform: 'NES' } },
      matches: [{ routeId: '/$locale' }],
    })

    expect(result.links?.[0]?.href).toBe('https://pokopie.com/en/nes-games')
    expect(result.scripts).toBeUndefined()
  })

  it('keeps a category filter out of the index', () => {
    const result = head({
      loaderData: { seoOrigin: 'https://pokopie.com' } as unknown as HomeLoaderData,
      params: { locale: 'en' },
      match: { search: { category: 'Action' } },
      matches: [{ routeId: '/$locale' }],
    })

    expect(result.links?.[0]?.href).toBe('https://pokopie.com/en')
    expect(result.meta?.some((meta) => meta.content?.includes('noindex'))).toBe(true)
  })
})
