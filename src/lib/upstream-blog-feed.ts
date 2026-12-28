import type { BlogPost } from '#/lib/ggemu'
import type { UpstreamBlogPostMeta } from '#/lib/upstream-blog-posts'
import { getBlogPostSourceLocale } from '#/lib/blog-index-policy'
import { isEditorialBlogPost } from '#/lib/editorial-blog/meta'
import { upstreamBlogPostMeta } from '#/lib/upstream-blog-posts'
import { TimedAsyncCache } from '#/lib/timed-async-cache'

const UPSTREAM_BLOG_LIST_URL = 'https://ggemu.com/api/blog-posts'
const UPSTREAM_PAGE_SIZE = 50
const MAX_UPSTREAM_PAGES = 5
const UPSTREAM_TIMEOUT_MS = 4_000
// The sitemap is the file the search engines read most, so it must not wait
// long on a third party. The local list keeps it complete while the upstream
// is slow, and the live list joins the next call through the cache.
const UPSTREAM_WAIT_MS = 3_000
const CACHE_TTL_MS = 1000 * 60 * 5
const STALE_TTL_MS = 1000 * 60 * 60 * 24
const CACHE_KEY = 'upstream-blog-posts'

type UpstreamBlogPostResponse = {
  blogPosts?: Array<BlogPost>
  pagination?: {
    pages?: number
  }
}

const blogPostCache = new TimedAsyncCache(1)

/**
 * The articles of the upstream feed, read live so the sitemap stays complete
 * when the upstream publishes a new article. The local list keeps the sitemap
 * complete while the upstream does not answer.
 */
export async function getUpstreamBlogPostMetaList(): Promise<Array<UpstreamBlogPostMeta>> {
  const posts = await waitForUpstreamBlogPosts()

  if (!posts || posts.length === 0) {
    return upstreamBlogPostMeta
  }

  return posts
}

/**
 * Reads the upstream feed without making the caller wait for it. When the
 * upstream is slow the local list answers at once, and the request that is
 * still running fills the cache for the next call.
 */
async function waitForUpstreamBlogPosts() {
  let timer: ReturnType<typeof setTimeout> | undefined

  const deadline = new Promise<null>((resolve) => {
    timer = setTimeout(() => resolve(null), UPSTREAM_WAIT_MS)
  })

  try {
    return await Promise.race([loadUpstreamBlogPosts().catch(() => null), deadline])
  } finally {
    clearTimeout(timer)
  }
}

async function loadUpstreamBlogPosts() {
  return blogPostCache.run(CACHE_KEY, async () => {
    const cached = blogPostCache.get<Array<UpstreamBlogPostMeta>>(CACHE_KEY)
    const now = Date.now()

    if (cached && cached.expiresAt > now) {
      return cached.value
    }

    try {
      const posts = await fetchUpstreamBlogPosts()

      blogPostCache.set(CACHE_KEY, {
        expiresAt: now + CACHE_TTL_MS,
        staleUntil: now + CACHE_TTL_MS + STALE_TTL_MS,
        value: posts,
      })

      return posts
    } catch (error) {
      if (cached && cached.staleUntil > now) {
        return cached.value
      }

      throw error
    }
  })
}

async function fetchUpstreamBlogPosts() {
  const posts: Array<BlogPost> = []
  let page = 1
  let pages = 1

  // The feed holds more articles than one page once it grows, so every page
  // joins the sitemap.
  while (page <= pages && page <= MAX_UPSTREAM_PAGES) {
    const payload = await fetchUpstreamPage(page)

    posts.push(...(Array.isArray(payload.blogPosts) ? payload.blogPosts : []))
    pages = payload.pagination?.pages ?? page
    page += 1
  }

  return posts
    .map(toUpstreamBlogPostMeta)
    .filter((post): post is UpstreamBlogPostMeta => post !== undefined)
}

async function fetchUpstreamPage(page: number) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => {
    controller.abort()
  }, UPSTREAM_TIMEOUT_MS)

  try {
    const response = await fetch(
      `${UPSTREAM_BLOG_LIST_URL}?${new URLSearchParams({
        page: String(page),
        limit: String(UPSTREAM_PAGE_SIZE),
      })}`,
      {
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      },
    )

    if (!response.ok) {
      throw new Error(`The upstream blog list answered with ${response.status}`)
    }

    return await response.json() as UpstreamBlogPostResponse
  } finally {
    clearTimeout(timeoutId)
  }
}

function toUpstreamBlogPostMeta(post: BlogPost): UpstreamBlogPostMeta | undefined {
  const slug = post.slug?.trim()
  const title = post.title?.trim()

  if (!slug || !title) {
    return undefined
  }

  // The article that shares its address with an editorial post stays out, this
  // site publishes its own version of that article in every language.
  if (isEditorialBlogPost(slug)) {
    return undefined
  }

  return {
    slug,
    title,
    locale: getBlogPostSourceLocale(post),
    created_at: post.created_at ?? '',
    updated_at: post.updated_at ?? post.created_at ?? '',
  }
}
