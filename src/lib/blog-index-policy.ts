import type { BlogPost, Locale } from '#/lib/ggemu'
import { isEditorialBlogPost } from '#/lib/editorial-blog/meta'

const blogLocales = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const satisfies ReadonlyArray<Locale>

const chineseCharacters = /[㐀-鿿]/g
const japaneseCharacters = /[぀-ヿ]/g
const koreanCharacters = /[가-힯]/g
const latinCharacters = /[A-Za-z]/g

/**
 * The editorial posts are written in every language of this site, so each
 * language keeps its own page and the pages point at each other.
 */
export function getIndexableBlogPostLocales(blogPost: BlogPost): Locale[] {
  if (isEditorialBlogPost(blogPost.slug ?? '')) {
    return [...blogLocales]
  }

  // The upstream feed publishes one body in one language and this site serves
  // that body in every language. Only the page in the language of the post
  // can be indexed, the other copies would repeat the same words.
  return [getBlogPostSourceLocale(blogPost)]
}

export function isIndexableBlogPost(blogPost: BlogPost, locale: Locale) {
  return getIndexableBlogPostLocales(blogPost).includes(locale)
}

/**
 * The link of a post points at the page that carries its own language, so the
 * index of a language never leads to a copy that stays out of the index.
 */
export function getBlogPostLinkLocale(blogPost: BlogPost, locale: Locale): Locale {
  if (isEditorialBlogPost(blogPost.slug ?? '')) {
    return locale
  }

  return getBlogPostSourceLocale(blogPost)
}

/**
 * Reads the language of an upstream post from its title and its summary.
 * The title carries the language of the article, the summary only helps when
 * the title stays neutral.
 */
export function getBlogPostSourceLocale(blogPost: BlogPost): Locale {
  const title = blogPost.title ?? ''

  if (countCharacters(title, japaneseCharacters) > 0) return 'ja'
  if (countCharacters(title, koreanCharacters) > 0) return 'ko'
  if (countCharacters(title, chineseCharacters) > 0) return 'zh-CN'

  const excerpt = blogPost.excerpt ?? ''
  const excerptChinese = countCharacters(excerpt, chineseCharacters)
  const excerptLatin = countCharacters(excerpt, latinCharacters)

  if (countCharacters(excerpt, japaneseCharacters) > 0) return 'ja'
  if (countCharacters(excerpt, koreanCharacters) > 0) return 'ko'
  if (excerptChinese > 0 && excerptChinese * 2 >= excerptLatin) return 'zh-CN'

  return 'en'
}

function countCharacters(value: string, pattern: RegExp) {
  return value.match(pattern)?.length ?? 0
}
