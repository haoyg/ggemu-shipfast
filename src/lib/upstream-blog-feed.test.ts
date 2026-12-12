import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

let fetchMock: ReturnType<typeof vi.fn>

beforeEach(() => {
  vi.resetModules()
  fetchMock = vi.fn()
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

function mockUpstreamFeed(blogPosts: Array<Record<string, string>>) {
  fetchMock.mockResolvedValue({
    ok: true,
    json: async () => ({ success: true, blogPosts }),
  })
}

describe('upstream blog feed', () => {
  it('reads the articles of the upstream feed', async () => {
    mockUpstreamFeed([
      {
        slug: 'an-upstream-article',
        title: 'An Upstream Article',
        excerpt: 'A short summary in English.',
        created_at: '2026-12-11T04:06:57.595Z',
        updated_at: '2026-12-11T04:06:57.597Z',
      },
    ])

    const { getUpstreamBlogPostMetaList } = await import('#/lib/upstream-blog-feed')

    expect(await getUpstreamBlogPostMetaList()).toEqual([
      {
        slug: 'an-upstream-article',
        title: 'An Upstream Article',
        locale: 'en',
        created_at: '2026-12-11T04:06:57.595Z',
        updated_at: '2026-12-11T04:06:57.597Z',
      },
    ])
  })

  it('reads the language of an article from its own title', async () => {
    mockUpstreamFeed([
      {
        slug: '一篇新的文章',
        title: '一篇新的文章',
        excerpt: '一篇新的中文文章。',
        created_at: '2026-12-11T05:06:57.595Z',
        updated_at: '2026-12-11T05:06:57.597Z',
      },
    ])

    const { getUpstreamBlogPostMetaList } = await import('#/lib/upstream-blog-feed')
    const posts = await getUpstreamBlogPostMetaList()

    expect(posts[0]?.locale).toBe('zh-CN')
  })

  it('leaves the article that this site publishes on its own out', async () => {
    mockUpstreamFeed([
      {
        slug: 'how-to-play-roms-in-browser',
        title: 'How to Play ROMs Online in Your Browser',
        excerpt: 'The article that this site publishes on its own.',
        created_at: '2026-12-11T06:06:57.595Z',
        updated_at: '2026-12-11T06:06:57.597Z',
      },
    ])

    const { getUpstreamBlogPostMetaList } = await import('#/lib/upstream-blog-feed')
    const posts = await getUpstreamBlogPostMetaList()

    expect(posts.map(post => post.slug)).not.toContain('how-to-play-roms-in-browser')
  })

  it('keeps the local list while the upstream does not answer', async () => {
    fetchMock.mockRejectedValue(new Error('The upstream does not answer'))

    const { getUpstreamBlogPostMetaList } = await import('#/lib/upstream-blog-feed')
    const posts = await getUpstreamBlogPostMetaList()

    expect(posts.map(post => post.slug)).toContain(
      'ported2browser-games-play-classic-games-in-browser',
    )
  })

  it('asks the upstream once for the articles of the feed', async () => {
    mockUpstreamFeed([
      {
        slug: 'an-upstream-article',
        title: 'An Upstream Article',
        created_at: '2026-12-11T04:06:57.595Z',
        updated_at: '2026-12-11T04:06:57.597Z',
      },
    ])

    const { getUpstreamBlogPostMetaList } = await import('#/lib/upstream-blog-feed')

    await getUpstreamBlogPostMetaList()
    await getUpstreamBlogPostMetaList()

    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})
