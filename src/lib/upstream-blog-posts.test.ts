import { describe, expect, it } from 'vitest'

import { editorialBlogPostMeta } from '#/lib/editorial-blog/meta'
import {
  getUpstreamBlogPostLocale,
  getUpstreamBlogPostMeta,
  upstreamBlogPostMeta,
} from '#/lib/upstream-blog-posts'

describe('upstream blog posts', () => {
  it('keeps the language of every article in the language of its title', () => {
    for (const post of upstreamBlogPostMeta) {
      expect(getUpstreamBlogPostLocale(post), post.slug).toBe(post.locale)
    }
  })

  it('never lists an article that this site publishes on its own twice', () => {
    const editorialSlugs = new Set(editorialBlogPostMeta.map(post => post.slug))

    for (const post of upstreamBlogPostMeta) {
      expect(editorialSlugs.has(post.slug), post.slug).toBe(false)
    }
  })

  it('keeps one address per article', () => {
    const slugs = upstreamBlogPostMeta.map(post => post.slug)

    expect(new Set(slugs).size).toBe(slugs.length)
    expect(getUpstreamBlogPostMeta('play-minecraft-in-browser')?.locale).toBe('en')
    expect(getUpstreamBlogPostMeta('unknown-article')).toBeUndefined()
  })
})
