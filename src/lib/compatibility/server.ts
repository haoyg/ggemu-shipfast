import { createServerFn } from '@tanstack/react-start'

import type { Locale } from '#/lib/ggemu'

/**
 * The compatibility page carries the copy of every locale. The server owns the
 * copy so the browser bundle never ships the languages a visitor does not read.
 */
export const getPs1CompatibilityCopy = createServerFn({ method: 'GET' })
  .validator((payload: { locale: Locale }) => ({ locale: payload.locale }))
  .handler(async ({ data }) => {
    const { getPs1CompatibilityCopy } = await import('#/lib/compatibility/copy')

    return getPs1CompatibilityCopy(data.locale)
  })
