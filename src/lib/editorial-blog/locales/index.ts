import type { Locale } from '#/lib/ggemu'
import type { EditorialPostCopy, EditorialUiCopy } from '../types'

import { deEditorialPosts, deEditorialUi } from './de'
import { enEditorialPosts, enEditorialUi } from './en'
import { esEditorialPosts, esEditorialUi } from './es'
import { frEditorialPosts, frEditorialUi } from './fr'
import { itEditorialPosts, itEditorialUi } from './it'
import { jaEditorialPosts, jaEditorialUi } from './ja'
import { koEditorialPosts, koEditorialUi } from './ko'
import { ptEditorialPosts, ptEditorialUi } from './pt'
import { zhCnEditorialPosts, zhCnEditorialUi } from './zh-CN'
import { zhTwEditorialPosts, zhTwEditorialUi } from './zh-TW'

export type EditorialBlogCopy = {
  posts: Record<string, EditorialPostCopy>
  ui: EditorialUiCopy
}

/**
 * Every editorial post exists in every language, so the copy of a page always
 * matches the language of the address the visitor opened.
 */
const editorialCopies: Record<Locale, EditorialBlogCopy> = {
  'zh-CN': { posts: zhCnEditorialPosts, ui: zhCnEditorialUi },
  'zh-TW': { posts: zhTwEditorialPosts, ui: zhTwEditorialUi },
  en: { posts: enEditorialPosts, ui: enEditorialUi },
  ja: { posts: jaEditorialPosts, ui: jaEditorialUi },
  ko: { posts: koEditorialPosts, ui: koEditorialUi },
  es: { posts: esEditorialPosts, ui: esEditorialUi },
  pt: { posts: ptEditorialPosts, ui: ptEditorialUi },
  fr: { posts: frEditorialPosts, ui: frEditorialUi },
  de: { posts: deEditorialPosts, ui: deEditorialUi },
  it: { posts: itEditorialPosts, ui: itEditorialUi },
}

export function getEditorialBlogCopy(locale: Locale): EditorialBlogCopy {
  return editorialCopies[locale]
}
