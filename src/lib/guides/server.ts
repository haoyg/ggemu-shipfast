import { createServerFn } from '@tanstack/react-start'

import type { Locale } from '#/lib/ggemu'

/**
 * The guide pages carry the full editorial text. The server owns the guides so
 * the browser bundle never ships the pages a visitor does not open.
 */
export const getGuidePageData = createServerFn({ method: 'GET' })
  .validator((payload: { guideId: string; locale: Locale }) => ({
    guideId: payload.guideId,
    locale: payload.locale,
  }))
  .handler(async ({ data }) => {
    const { getGuideCopy } = await import('#/lib/guides/locales')
    const copy = getGuideCopy(data.locale)
    const guide = copy.guides[data.guideId]

    return guide ? { guide, ui: copy.ui } : null
  })

export const getGuideListData = createServerFn({ method: 'GET' })
  .validator((payload: { locale: Locale }) => ({ locale: payload.locale }))
  .handler(async ({ data }) => {
    const { getGuideCopy } = await import('#/lib/guides/locales')
    const copy = getGuideCopy(data.locale)

    return {
      guides: Object.entries(copy.guides).map(([id, guide]) => ({
        description: guide.description,
        id,
        title: guide.title,
      })),
      ui: copy.ui,
    }
  })
