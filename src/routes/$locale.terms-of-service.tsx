import { createFileRoute, redirect } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import { normalizeLocale } from '#/lib/i18n'
import type { LegalCopy } from '#/lib/legal/copies'
import { getTermsCopy } from '#/lib/legal/server'
import { buildWebPageSchema } from '#/lib/page-schema'
import { getLocalizedSeoLinks, getSeoOrigin } from '#/lib/seo'
import { buildSeoMeta } from '#/lib/seo-meta'

export const Route = createFileRoute('/$locale/terms-of-service')({
  beforeLoad: ({ params }) => {
    if (params.locale === 'fr' || params.locale === 'de' || params.locale === 'it') throw redirect({ href: '/en/terms-of-service', statusCode: 302 })
  },
  loader: async ({ params }) => {
    const locale = normalizeLocale(params.locale)

    return {
      copy: await getTermsCopy({ data: { locale } }),
      origin: await getSeoOrigin(),
    }
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {}

    const locale = normalizeLocale(params.locale)
    const path = `/${locale}/terms-of-service`

    return {
      links: getLocalizedSeoLinks({
        locale,
        origin: loaderData.origin,
        path: '/terms-of-service',
      }),
      meta: buildSeoMeta({
        title: loaderData.copy.title,
        description: loaderData.copy.description,
        locale,
      }),
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify(
            buildWebPageSchema({
              description: loaderData.copy.description,
              locale,
              name: loaderData.copy.title,
              origin: loaderData.origin,
              path,
            }),
          ),
        },
      ],
    }
  },
  component: TermsOfServicePage,
})

function TermsOfServicePage() {
  const { copy } = Route.useLoaderData()
  const locale = normalizeLocale(Route.useParams().locale)

  return (
    <SiteLayout locale={locale}>
      <LegalPage copy={copy} />
    </SiteLayout>
  )
}

function LegalPage({ copy }: { copy: LegalCopy }) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        {copy.eyebrow}
      </p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight">{copy.title}</h1>
      <p className="mt-5 text-base leading-7 text-base-content/70">{copy.intro}</p>

      <div className="mt-10 space-y-6">
        {copy.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-semibold">{section.title}</h2>
            <p className="mt-3 leading-7 text-base-content/70">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </article>
  )
}
