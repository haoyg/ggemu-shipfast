import { createServerFn } from '@tanstack/react-start'

/**
 * The guide pages carry the full editorial text. The server owns the guides so
 * the browser bundle never ships the pages a visitor does not open.
 */
export const getGuidePageData = createServerFn({ method: 'GET' })
  .validator((payload: { guideId: string }) => ({ guideId: payload.guideId }))
  .handler(async ({ data }) => {
    const { getGuide } = await import('#/lib/guides/copy')

    return getGuide(data.guideId) ?? null
  })

export const getGuideListData = createServerFn({ method: 'GET' }).handler(async () => {
  const { getGuideList } = await import('#/lib/guides/copy')

  return getGuideList()
})
