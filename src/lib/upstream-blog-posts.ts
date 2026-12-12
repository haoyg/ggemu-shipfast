import type { BlogPost, Locale } from '#/lib/ggemu'
import { getBlogPostSourceLocale } from '#/lib/blog-index-policy'

export type UpstreamBlogPostMeta = {
  slug: string
  title: string
  locale: Locale
  created_at: string
  updated_at: string
}

/**
 * The upstream feed publishes a short list of articles, each of them in one
 * language. This site serves every article in every language, but only the
 * copy in the language of the article can enter the index, so the sitemap
 * lists every article once, in its own language.
 *
 * The list mirrors the upstream feed and keeps the sitemap complete while the
 * upstream does not answer. The article that shares its address with an
 * editorial post stays out of this list, because this site publishes its own
 * version of that article in every language.
 */
export const upstreamBlogPostMeta: UpstreamBlogPostMeta[] = [
  {
    slug: 'ported2browser-games-play-classic-games-in-browser',
    title: 'Ported2Browser Games: Play Classic Games Ported to Your Browser, Free and With No Download',
    locale: 'en',
    created_at: '2026-12-10T04:06:57.595Z',
    updated_at: '2026-12-10T04:06:57.597Z',
  },
  {
    slug: 'play-cadillacs-and-dinosaurs-online-with-friends',
    title: 'Where Can I Play Cadillacs and Dinosaurs Online? With Friends or AI',
    locale: 'en',
    created_at: '2026-11-24T02:57:42.635Z',
    updated_at: '2026-11-24T02:57:42.637Z',
  },
  {
    slug: 'retro-horror-games-play-in-browser',
    title: '5 Retro Horror Games You Can Play in Your Browser',
    locale: 'en',
    created_at: '2026-10-20T11:42:12.175Z',
    updated_at: '2026-10-20T11:51:55.966Z',
  },
  {
    slug: 'play-minecraft-in-browser',
    title: 'How to Play Minecraft in Your Browser for Free',
    locale: 'en',
    created_at: '2026-06-11T00:37:48.691Z',
    updated_at: '2026-06-11T00:37:48.701Z',
  },
]

export function getUpstreamBlogPostMeta(slug: string) {
  return upstreamBlogPostMeta.find(post => post.slug === slug)
}

/**
 * The language of an article comes from its own title, so the address in the
 * sitemap always names the language that the article can be indexed in.
 */
export function getUpstreamBlogPostLocale(post: UpstreamBlogPostMeta) {
  return getBlogPostSourceLocale({
    title: post.title,
  } satisfies BlogPost)
}
