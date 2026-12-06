import { createServerFn } from '@tanstack/react-start'

import type { Locale } from '#/lib/ggemu'

/**
 * The legal pages carry the copy of every locale. The server owns the copy so
 * the browser bundle never ships the languages a visitor does not read.
 */
export const getPrivacyPolicyCopy = createServerFn({ method: 'GET' })
  .validator((payload: { locale: Locale }) => ({ locale: payload.locale }))
  .handler(async ({ data }) => {
    const { getPrivacyPolicyCopy } = await import('#/lib/legal/copies')

    return getPrivacyPolicyCopy(data.locale)
  })

export const getTermsCopy = createServerFn({ method: 'GET' })
  .validator((payload: { locale: Locale }) => ({ locale: payload.locale }))
  .handler(async ({ data }) => {
    const { getTermsCopy } = await import('#/lib/legal/copies')

    return getTermsCopy(data.locale)
  })

export const getRemovalCopy = createServerFn({ method: 'GET' })
  .validator((payload: { locale: Locale }) => ({ locale: payload.locale }))
  .handler(async ({ data }) => {
    const { getRemovalCopy } = await import('#/lib/legal/copies')

    return getRemovalCopy(data.locale)
  })

export const getAboutCopy = createServerFn({ method: 'GET' })
  .validator((payload: { locale: Locale }) => ({ locale: payload.locale }))
  .handler(async ({ data }) => {
    const { getAboutCopy } = await import('#/lib/legal/copies')

    return getAboutCopy(data.locale)
  })
