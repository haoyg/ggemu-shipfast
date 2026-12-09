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
 * The list mirrors the upstream feed. An article that the upstream publishes
 * later joins the sitemap when its address is added here. The article that
 * shares its address with an editorial post stays out of this list, because
 * this site publishes its own version of that article in every language.
 */
export const upstreamBlogPostMeta: UpstreamBlogPostMeta[] = [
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
  {
    slug: 'why-windows-3d-pinball-space-cadet-removed',
    title: '为什么 Windows 里的《3D Pinball: Space Cadet》不见了？',
    locale: 'zh-CN',
    created_at: '2026-06-10T10:22:08.242Z',
    updated_at: '2026-07-03T04:01:34.676Z',
  },
  {
    slug: 'classic-arcade-games-recommendations',
    title: '经典街机游戏推荐：重回投币时代的热血与爽感',
    locale: 'zh-CN',
    created_at: '2026-05-15T16:36:05.304Z',
    updated_at: '2026-05-15T16:36:05.306Z',
  },
  {
    slug: 'free-online-nes-classic-games',
    title: '小霸王其乐无穷 🎮',
    locale: 'zh-CN',
    created_at: '2026-05-15T16:00:41.609Z',
    updated_at: '2026-05-15T16:00:41.612Z',
  },
  {
    slug: 'classic-football-games-world-cup-2026',
    title: '2026 美加墨世界杯前夜：这些经典足球游戏，才是真正的“电子足球青春”',
    locale: 'zh-CN',
    created_at: '2026-05-15T03:56:36.412Z',
    updated_at: '2026-05-15T03:56:36.416Z',
  },
  {
    slug: 'fc-era-friendship-ending-games',
    title: '小霸王时代的“双人成行”，“分手厨房”？你玩过吗？',
    locale: 'zh-CN',
    created_at: '2026-04-30T05:40:10.811Z',
    updated_at: '2026-04-30T05:52:27.612Z',
  },
  {
    slug: 'fc-hidden-gem-games-childhood-classics',
    title: 'FC冷门神作盘点！这些游戏才是真·童年天花板',
    locale: 'zh-CN',
    created_at: '2026-04-20T02:12:09.246Z',
    updated_at: '2026-04-20T02:12:09.251Z',
  },
  {
    slug: 'top-5-nes-games-that-maxed-out-the-hardware',
    title: '榨干机能FC红白机上五款最强游戏',
    locale: 'zh-CN',
    created_at: '2026-03-31T10:33:43.144Z',
    updated_at: '2026-03-31T10:33:43.153Z',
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
