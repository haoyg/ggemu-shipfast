import { createServerFn } from '@tanstack/react-start'

export type FeaturedBrowserGameId = 'csSurf' | 'quakeOnline'

/**
 * The featured browser game pages carry their own copy. The server owns the
 * data so the browser bundle does not have to ship it for every page.
 */
export const getFeaturedBrowserGame = createServerFn({ method: 'GET' })
  .validator((payload: { id: FeaturedBrowserGameId }) => ({ id: payload.id }))
  .handler(async ({ data }) => {
    const { featuredBrowserGames } = await import('#/lib/featured-browser-games')

    return featuredBrowserGames[data.id]
  })
