import { createServerFn } from '@tanstack/react-start'

import type { Locale } from '#/lib/ggemu'
import { editorialBlogPostMeta } from './meta'

/**
 * The editorial posts carry the full text of every article. The server owns
 * the copy, so the browser bundle never ships the articles a visitor does not
 * open. The blog index only asks for the titles and the summaries it shows.
 */
export const getEditorialBlogPostSummaries = createServerFn({ method: 'GET' })
  .validator((payload: { locale: Locale }) => ({ locale: payload.locale }))
  .handler(async ({ data }) => {
    const { getEditorialBlogCopy } = await import('./locales')
    const copy = getEditorialBlogCopy(data.locale)

    return {
      posts: editorialBlogPostMeta.map(meta => {
        const post = copy.posts[meta.slug]

        return {
          ...meta,
          excerpt: post?.excerpt ?? '',
          title: post?.title ?? '',
        }
      }),
      ui: copy.ui,
    }
  })
