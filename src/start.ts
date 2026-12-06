import { createMiddleware, createStart } from '@tanstack/react-start'

import { getCanonicalHostRedirect } from '#/lib/canonical-host'
import { registerAllLocaleBundles } from '#/lib/i18n/server-bundles'
import { applyResponseCachePolicy } from '#/lib/response-cache'

// The locale copy is registered inside server middleware on purpose: the
// middleware never reaches the browser bundle, so the locale files stay out of
// the client build.
const localeBundlesMiddleware = createMiddleware().server(async ({ next }) => {
  registerAllLocaleBundles()

  return next()
})

const canonicalHostMiddleware = createMiddleware().server(
  async ({ next, request }) => {
    const redirectResponse = getCanonicalHostRedirect(request)

    return redirectResponse ?? next()
  },
)

const responseCacheMiddleware = createMiddleware().server(async ({
  handlerType,
  next,
}) => {
  const result = await next()

  return {
    ...result,
    response: applyResponseCachePolicy(result.response, {
      isServerFn: handlerType === 'serverFn',
    }),
  }
})

export const startInstance = createStart(() => ({
  requestMiddleware: [
    localeBundlesMiddleware,
    canonicalHostMiddleware,
    responseCacheMiddleware,
  ],
}))
