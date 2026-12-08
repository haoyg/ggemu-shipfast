import { describe, expect, it } from 'vitest'

import {
  editorialBlogPostMeta,
  isEditorialBlogPost,
  prependEditorialBlogPosts,
} from './editorial-blog/meta'
import { getEditorialBlogCopy } from './editorial-blog/locales'
import { getEditorialBlogPost } from './editorial-blog/posts'
import type { Locale } from './ggemu'
import { getAvailableSeoLocales, getSeoLinksFromCanonical, seoLocales } from './seo'

const english = getEditorialBlogCopy('en')

function getSummaries(locale: Locale) {
  const copy = getEditorialBlogCopy(locale)

  return editorialBlogPostMeta.map(meta => ({
    ...meta,
    ...copy.posts[meta.slug]!,
  }))
}

function countMatches(content: string, pattern: RegExp) {
  return content.match(pattern)?.length ?? 0
}

function countParagraphs(content: string) {
  return content.trim().split(/\n\s*\n/).length
}

// The links of an article point at the language of the page, so the check
// compares them without the locale segment.
function normalizeLinks(content: string) {
  return content.match(/https?:\/\/\S+/g)?.map(link =>
    link.replace(/https:\/\/pokopie\.com\/[^/]+\//, 'https://pokopie.com/{locale}/'),
  ) ?? []
}

describe('editorial blog posts', () => {
  it('keeps one copy of each local article while preserving upstream posts', () => {
    const upstream = { slug: 'existing-article', title: 'Existing article' }
    const merged = prependEditorialBlogPosts(
      [
        { slug: 'how-to-play-roms-in-browser', title: 'Duplicate' },
        upstream,
      ],
      getSummaries('en'),
    )

    expect(merged).toHaveLength(editorialBlogPostMeta.length + 1)
    expect(merged.at(-1)).toEqual(upstream)
  })

  it('publishes every article in every language', () => {
    for (const locale of seoLocales) {
      expect(Object.keys(getEditorialBlogCopy(locale).posts), locale).toEqual(
        Object.keys(english.posts),
      )
    }
  })

  it('keeps the structure of every article in every language', () => {
    for (const locale of seoLocales) {
      const copy = getEditorialBlogCopy(locale)

      for (const [slug, post] of Object.entries(copy.posts)) {
        const source = english.posts[slug]!
        const label = `${locale}/${slug}`

        expect(countMatches(post.content, /^## /gm), label).toBe(
          countMatches(source.content, /^## /gm),
        )
        expect(countParagraphs(post.content), label).toBe(
          countParagraphs(source.content),
        )
        expect(countMatches(post.content, /^\d+\. /gm), label).toBe(
          countMatches(source.content, /^\d+\. /gm),
        )
        expect(normalizeLinks(post.content), label).toEqual(
          normalizeLinks(source.content),
        )
      }
    }
  })

  it('translates the text of every article into its own language', () => {
    for (const locale of seoLocales) {
      if (locale === 'en') continue
      const copy = getEditorialBlogCopy(locale)

      for (const [slug, post] of Object.entries(copy.posts)) {
        const source = english.posts[slug]!
        const label = `${locale}/${slug}`

        expect(post.title, label).not.toBe(source.title)
        expect(post.excerpt, label).not.toBe(source.excerpt)
        expect(post.content, label).not.toBe(source.content)
      }
    }
  })

  it('keeps every summary inside the snippet length', () => {
    for (const locale of seoLocales) {
      const copy = getEditorialBlogCopy(locale)

      for (const [slug, post] of Object.entries(copy.posts)) {
        expect(post.excerpt.length, `${locale}/${slug}`).toBeGreaterThanOrEqual(20)
        expect(post.excerpt.length, `${locale}/${slug}`).toBeLessThanOrEqual(200)
      }
    }
  })

  it('keeps the chrome of the blog index complete in every language', () => {
    for (const locale of seoLocales) {
      const { ui } = getEditorialBlogCopy(locale)

      for (const [key, value] of Object.entries(ui)) {
        expect(value.trim(), `${locale}/${key}`).not.toBe('')
      }

      if (locale !== 'en') {
        expect(ui.promoTitle, locale).not.toBe(english.ui.promoTitle)
      }
    }
  })

  it('serves the article body of every language', () => {
    for (const locale of seoLocales) {
      const article = getEditorialBlogPost('how-to-play-roms-in-browser', locale)!

      expect(article.content).toContain('## ')
      expect(article.content).toContain('https://')
      expect(article.created_at).toBe('2026-10-15T00:00:00Z')
      expect(article.updated_at).toBe('2026-10-15T00:00:00Z')
    }
  })

  it('lets unknown article IDs fall through to the upstream loader', () => {
    expect(getEditorialBlogPost('not-a-local-article', 'en')).toBeUndefined()
  })

  it('publishes every article with the alternate links of every language', () => {
    for (const post of editorialBlogPostMeta) {
      const path = `/blog/${post.slug}`

      expect(getAvailableSeoLocales(path)).toEqual([...seoLocales])

      const links = getSeoLinksFromCanonical(`https://pokopie.com/en${path}`)

      expect(links.filter(link => 'hrefLang' in link).map(link => link.hrefLang)).toEqual([
        ...seoLocales,
        'x-default',
      ])
    }
  })

  it('recognizes its own articles', () => {
    expect(isEditorialBlogPost('how-to-play-roms-in-browser')).toBe(true)
    expect(isEditorialBlogPost('not-a-local-article')).toBe(false)
  })
})
