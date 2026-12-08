import type { Locale } from '#/lib/ggemu'
import { getEditorialBlogPostMeta } from './meta'
import { getEditorialBlogCopy } from './locales'

/**
 * The editorial posts live on this site instead of the upstream feed, so the
 * server resolves them from the copy of the language the visitor asked for.
 */
export function getEditorialBlogPost(id: string, locale: Locale) {
  const meta = getEditorialBlogPostMeta(id)
  const copy = getEditorialBlogCopy(locale).posts[id]

  if (!meta || !copy) {
    return undefined
  }

  return {
    ...meta,
    ...copy,
  }
}
