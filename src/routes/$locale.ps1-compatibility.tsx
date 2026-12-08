import { createFileRoute, notFound } from '@tanstack/react-router'

import { Ps1CompatibilityPage } from '#/components/ps1-compatibility-page'
import { buildPs1CompatibilityHead } from '#/lib/compatibility/head'
import { getPs1CompatibilityCopy } from '#/lib/compatibility/server'
import { normalizeLocale } from '#/lib/i18n'
import { getSeoOrigin } from '#/lib/seo'

export const Route = createFileRoute('/$locale/ps1-compatibility')({
  loader: async ({ params }) => {
    if (!['zh-CN', 'zh-TW', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'].includes(params.locale)) throw notFound()

    const locale = normalizeLocale(params.locale)

    return {
      copy: await getPs1CompatibilityCopy({ data: { locale } }),
      locale,
      origin: await getSeoOrigin(),
    }
  },
  head: ({ loaderData }) =>
    loaderData
      ? buildPs1CompatibilityHead(loaderData.origin, loaderData.copy, loaderData.locale)
      : {},
  component: LocalizedPs1CompatibilityPage,
})

function LocalizedPs1CompatibilityPage() {
  const { copy, locale } = Route.useLoaderData()

  return <Ps1CompatibilityPage copy={copy} locale={locale} />
}
