import type { BlogPost } from '#/lib/ggemu'
import type { EditorialPostMeta, EditorialPostSummary } from './types'

const publishedAt = '2026-10-15T00:00:00Z'
const updatedAt = '2026-11-11T00:00:00Z'

/**
 * The editorial posts are original articles that live on this site instead of
 * the upstream feed. Every language publishes the same set, so the metadata
 * below is shared and only the words change.
 */
export const editorialBlogPostMeta: EditorialPostMeta[] = [
  {
    slug: 'how-to-play-roms-in-browser',
    created_at: publishedAt,
    updated_at: publishedAt,
  },
  {
    slug: 'murdoku-beginner-solving-guide',
    created_at: publishedAt,
    updated_at: publishedAt,
  },
  {
    slug: 'browser-game-black-screen-no-sound-controls-fix',
    created_at: publishedAt,
    updated_at: publishedAt,
  },
  {
    slug: 'two-player-browser-retro-games-guide',
    created_at: publishedAt,
    updated_at: publishedAt,
  },
  {
    slug: 'best-contra-games-to-play-online',
    created_at: updatedAt,
    updated_at: updatedAt,
    cover_image_url: 'https://pokopie.com/blog-art/contra-games-guide.jpg',
  },
  {
    slug: 'geometry-dash-advance-controls-levels-practice-guide',
    created_at: updatedAt,
    updated_at: updatedAt,
    cover_image_url: 'https://pokopie.com/blog-art/geometry-dash-advance-guide.jpg',
  },
]

export function isEditorialBlogPost(id: string) {
  return editorialBlogPostMeta.some(post => post.slug === id)
}

export function getEditorialBlogPostMeta(id: string) {
  return editorialBlogPostMeta.find(post => post.slug === id)
}

/**
 * The editorial posts lead the list in every language, and an upstream post
 * that repeats one of them never shows up twice.
 */
export function prependEditorialBlogPosts(
  posts: BlogPost[],
  summaries: EditorialPostSummary[],
) {
  const editorial = summaries.map(summary => ({
    cover_image_url: summary.cover_image_url,
    created_at: summary.created_at,
    excerpt: summary.excerpt,
    slug: summary.slug,
    title: summary.title,
    updated_at: summary.updated_at,
  }))

  return [
    ...editorial,
    ...posts.filter(post => !isEditorialBlogPost(post.slug ?? '')),
  ]
}
