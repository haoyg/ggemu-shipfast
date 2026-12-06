import { createFileRoute } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import { normalizeLocale } from '#/lib/i18n'
import { getAboutCopy } from '#/lib/legal/server'
import { buildAboutPageSchema } from '#/lib/page-schema'
import { getLocalizedSeoLinks, getSeoOrigin } from '#/lib/seo'
import { buildSeoMeta } from '#/lib/seo-meta'

export const Route = createFileRoute('/$locale/about')({
  loader: async ({ params }) => {
    const locale = normalizeLocale(params.locale)

    return {
      copy: await getAboutCopy({ data: { locale } }),
      origin: await getSeoOrigin(),
    }
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {}

    const locale = normalizeLocale(params.locale)
    const path = `/${locale}/about`

    return {
      links: getLocalizedSeoLinks({
        locale,
        origin: loaderData.origin,
        path: '/about',
      }),
      meta: buildSeoMeta({
        title: loaderData.copy.title,
        description: loaderData.copy.description,
        keywords: loaderData.copy.keywords,
        locale,
      }),
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify(
            buildAboutPageSchema({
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
  component: AboutPage,
})

function AboutPage() {
  const { copy } = Route.useLoaderData()
  const lang = normalizeLocale(Route.useParams().locale)
  const providerCopy = copy.provider

  return (
    <SiteLayout locale={lang}>
      <section className="min-h-[calc(100vh-8rem)] bg-neutral text-neutral-content">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            {copy.eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-5 text-base leading-7 text-white/70">
            {copy.intro}
          </p>

          <section className="mt-8 rounded-xl border border-cyan-300/25 bg-cyan-300/[0.07] p-6">
            <h2 className="text-xl font-bold text-white">{providerCopy.title}</h2>
            <p className="mt-3 leading-7 text-white/70">{providerCopy.body}</p>
            <a
              className="link link-primary mt-4 inline-block"
              href="https://ggemu.com"
              rel="noopener noreferrer nofollow"
              target="_blank"
            >
              GGEMU
            </a>
          </section>

          <section className="mt-10 rounded-xl border border-primary/25 bg-primary/10 p-6">
            <h2 className="text-2xl font-bold text-white">{copy.platformTitle}</h2>
            <p className="mt-3 leading-7 text-white/70">
              {copy.platformBody}
            </p>
          </section>

          <div className="mt-10 grid gap-5">
            {copy.sections.map((section) => (
              <article
                className="rounded-xl border border-white/10 bg-white/[0.04] p-5"
                key={section.title}
              >
                <h2 className="text-lg font-bold text-white">{section.title}</h2>
                <p className="mt-3 leading-7 text-white/70">
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
