import { createServerFn } from '@tanstack/react-start'

/**
 * Builds the JSON-LD of the PS5X page on the server so the browser bundle does
 * not have to ship the game data to render the structured data.
 */
export const getPs5xStructuredData = createServerFn({ method: 'GET' })
  .validator(
    (payload: { description: string; origin: string; path: string; title: string }) => ({
      description: payload.description,
      origin: payload.origin,
      path: payload.path,
      title: payload.title,
    }),
  )
  .handler(async ({ data }) => {
    const { buildPs5xStructuredData } = await import('#/lib/ps5x/copy')

    return buildPs5xStructuredData(data)
  })
