import { createServerFn } from '@tanstack/react-start'

/**
 * Builds the JSON-LD of the M card game directory on the server so the browser
 * bundle does not have to ship the game list to render the structured data.
 */
export const getMCardGamesStructuredData = createServerFn({ method: 'GET' })
  .validator(
    (payload: { description: string; origin: string; path: string; title: string }) => ({
      description: payload.description,
      origin: payload.origin,
      path: payload.path,
      title: payload.title,
    }),
  )
  .handler(async ({ data }) => {
    const { buildMCardGamesStructuredData } = await import('#/lib/m-card/copy')

    return buildMCardGamesStructuredData(data)
  })
