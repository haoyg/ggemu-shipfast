import { createFileRoute, redirect } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import { normalizeLocale } from '#/lib/i18n'
import { getRemovalCopy } from '#/lib/legal/server'
import { buildWebPageSchema } from '#/lib/page-schema'
import { getLocalizedSeoLinks, getSeoOrigin } from '#/lib/seo'
import { buildSeoMeta } from '#/lib/seo-meta'
import { siteConfig } from '#/lib/site-config'

export const Route = createFileRoute('/$locale/copyright-removal')({
  beforeLoad: ({ params }) => {
    if (params.locale === 'fr' || params.locale === 'de' || params.locale === 'it') throw redirect({ href: '/en/copyright-removal', statusCode: 302 })
  },
  loader: async ({ params }) => {
    const locale = normalizeLocale(params.locale)

    return {
      copy: await getRemovalCopy({ data: { locale } }),
      origin: await getSeoOrigin(),
    }
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {}

    const locale = normalizeLocale(params.locale)
    const path = `/${locale}/copyright-removal`

    return {
      links: getLocalizedSeoLinks({ locale, origin: loaderData.origin, path: '/copyright-removal' }),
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
  component: CopyrightRemovalPage,
})

function CopyrightRemovalPage() {
  const { copy } = Route.useLoaderData()
  const lang = normalizeLocale(Route.useParams().locale)
  const subject = encodeURIComponent('POKOPIE copyright review / removal notice')

  return (
    <SiteLayout locale={lang}>
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">{copy.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight">{copy.title}</h1>
        <p className="mt-5 text-base leading-7 text-base-content/70">{copy.intro}</p>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">{copy.requirementsTitle}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-base-content/70">
            {copy.requirements.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">{copy.processTitle}</h2>
          <p className="mt-3 leading-7 text-base-content/70">{copy.process}</p>
        </section>

        <a className="btn btn-primary mt-8" href={`mailto:${siteConfig.SITE_EMAIL}?subject=${subject}`}>
          {copy.contactLabel}
        </a>
      </article>
    </SiteLayout>
  )
}
