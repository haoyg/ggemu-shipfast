import { createFileRoute } from '@tanstack/react-router'

import { Ps1CompatibilityPage } from '#/components/ps1-compatibility-page'
import { buildPs1CompatibilityHead } from '#/lib/compatibility/head'
import { getPs1CompatibilityCopy } from '#/lib/compatibility/server'
import { getSeoOrigin } from '#/lib/seo'

export const Route = createFileRoute('/en/ps1-compatibility')({
  loader: async () => {
    const locale = 'en' as const

    return {
      copy: await getPs1CompatibilityCopy({ data: { locale } }),
      origin: await getSeoOrigin(),
    }
  },
  head: ({ loaderData }) =>
    loaderData
      ? buildPs1CompatibilityHead(loaderData.origin, loaderData.copy, 'en')
      : {},
  component: EnglishPs1CompatibilityPage,
})

function EnglishPs1CompatibilityPage() {
  const { copy } = Route.useLoaderData()

  return <Ps1CompatibilityPage copy={copy} locale="en" />
}
