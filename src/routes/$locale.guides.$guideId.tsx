import { createFileRoute, notFound } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import { getGuidePageData } from '#/lib/guides/server'
import { formatCopy, getI18n, normalizeLocale } from '#/lib/i18n'
import { getLocalizedSeoLinks, getSeoOrigin } from '#/lib/seo'
import { buildBrandedTitle } from '#/lib/home-seo'
import { buildSeoMeta } from '#/lib/seo-meta'
import { siteConfig } from '#/lib/site-config'
export const Route = createFileRoute('/$locale/guides/$guideId')({
  loader: async ({ params }) => {
    const locale = normalizeLocale(params.locale)
    const data = await getGuidePageData({ data: { guideId: params.guideId, locale } })
    if (!data) throw notFound()
    return { guide: data.guide, ui: data.ui, locale, seoOrigin: await getSeoOrigin() }
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {}
    const { guide, locale, seoOrigin, ui } = loaderData
    const guidePath = `/guides/${params.guideId}`
    const guideUrl = `${seoOrigin}/${locale}${guidePath}`

    return {
    meta: [
      ...buildSeoMeta({
        title: buildBrandedTitle(
          guide.seoTitle ?? guide.title,
          siteConfig.SITE_NAME,
        ),
        description: guide.description,
        ogTitle: guide.title,
        image: guide.heroImage && seoOrigin
          ? `${seoOrigin}${guide.heroImage.src}`
          : undefined,
        imageAlt: guide.heroImage?.alt,
        type: 'article',
        locale,
      }),
      { property: 'article:published_time', content: guide.publishedAt },
      { property: 'article:modified_time', content: guide.updatedAt },
    ],
    links: seoOrigin
      ? getLocalizedSeoLinks({ locale, origin: seoOrigin, path: guidePath })
      : undefined,
    scripts: seoOrigin ? [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Article',
          author: { '@type': 'Organization', name: 'POKOPIE Editorial Team', url: `${seoOrigin}/${locale}/about` },
          dateModified: guide.updatedAt,
          datePublished: guide.publishedAt,
          description: guide.description,
          headline: guide.title,
          ...(guide.heroImage ? { image: `${seoOrigin}${guide.heroImage.src}` } : {}),
          inLanguage: locale,
          isAccessibleForFree: true,
          mainEntityOfPage: guideUrl,
          publisher: {
            '@type': 'Organization', name: 'POKOPIE', url: seoOrigin,
            logo: { '@type': 'ImageObject', url: `${seoOrigin}/logo.png` },
          },
        }),
      },
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: guide.faqs.map((faq) => ({
            '@type': 'Question', name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }),
      },
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: ui.breadcrumbHome, item: `${seoOrigin}/${locale}` },
            { '@type': 'ListItem', position: 2, name: ui.breadcrumbGuides, item: `${seoOrigin}/${locale}/guides` },
            { '@type': 'ListItem', position: 3, name: guide.title, item: guideUrl },
          ],
        }),
      },
    ] : undefined,
    }
  },
  component: GuidePage,
})

function GuidePage() {
  const { guide, locale, ui } = Route.useLoaderData()
  const t = getI18n(locale).layout

  return (
    <SiteLayout locale={locale}>
      <main className="min-w-0 max-w-[100vw] bg-neutral text-neutral-content">
        <div className="mx-auto w-screen min-w-0 max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="breadcrumbs text-sm text-white/60">
          <ul>
            <li><a href={`/${locale}`}>{ui.breadcrumbHome}</a></li>
            <li><a href={`/${locale}/guides`}>{ui.breadcrumbGuides}</a></li>
            <li><span className="max-w-48 truncate">{guide.title}</span></li>
          </ul>
        </nav>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-primary">{t.tagline}</p>
        <h1 className="mt-3 break-words text-4xl font-black leading-tight text-white sm:text-5xl">{guide.title}</h1>
        <p className="mt-5 max-w-3xl break-words text-lg leading-8 text-white/70">{guide.description}</p>
        <p className="mt-4 text-sm text-white/60">{formatCopy(ui.byline, { date: guide.updatedAt })}</p>
        {guide.heroImage ? (
          <img alt={guide.heroImage.alt} className="mt-8 aspect-video w-full rounded-xl border border-white/10 object-cover shadow-2xl" decoding="async" fetchPriority="high" height="900" src={guide.heroImage.src} width="1600" />
        ) : null}
        {guide.notice ? <p className="mt-6 rounded-xl border border-warning/30 bg-warning/10 p-4 text-sm leading-6 text-white/80">{guide.notice}</p> : null}
        <ul className="mt-6 grid gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-5 text-sm leading-6 text-white/75 sm:grid-cols-3">
          {guide.facts.map((fact) => <li className="list-disc pl-2 marker:text-primary" key={fact}>{fact}</li>)}
        </ul>
        {guide.comparison?.length ? (
          <section className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] shadow-sm" aria-labelledby="guide-catalog-overview">
            <div className="border-b border-white/10 p-6"><h2 className="text-2xl font-bold text-white" id="guide-catalog-overview">{ui.catalogTitle}</h2><p className="mt-2 text-sm leading-6 text-white/65">{formatCopy(ui.catalogNote, { date: guide.updatedAt })}</p></div>
            <div className="overflow-x-auto">
              <table className="table">
                <thead><tr><th>{ui.columnCollection}</th><th>{ui.columnOfficial}</th><th>{ui.columnPractical}</th></tr></thead>
                <tbody>{guide.comparison.map((row) => <tr key={row.item}><th className="align-top text-white">{row.item}</th><td className="min-w-56 align-top text-white/75">{row.officialDescription}</td><td className="min-w-64 align-top text-white/65">{row.practicalNote}</td></tr>)}</tbody>
              </table>
            </div>
          </section>
        ) : null}
        <div className="mt-10 space-y-8">
          {guide.sections.map((section) => (
            <section className="rounded-xl border border-white/10 bg-white/[0.04] p-6 shadow-sm" key={section.heading}>
              <h2 className="text-2xl font-bold text-white">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p className="mt-4 leading-7 text-white/75" key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
        </div>
        {guide.externalLink ? <a className="btn btn-outline mt-8" href={guide.externalLink.href} rel="noopener noreferrer nofollow" target="_blank">{guide.externalLink.label}<i aria-hidden="true" className="ri-external-link-line" /></a> : null}
        <section className="mt-10 rounded-xl border border-white/10 bg-white/[0.04] p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-white">{ui.faqTitle}</h2>
          <div className="mt-4 divide-y divide-white/10">
            {guide.faqs.map((faq) => (
              <details className="py-4" key={faq.question}>
                <summary className="cursor-pointer font-semibold text-white">{faq.question}</summary>
                <p className="mt-3 leading-7 text-white/75">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
        <nav aria-label="Related guides" className="mt-10 rounded-xl border border-primary/25 bg-primary/10 p-6">
          <h2 className="text-lg font-bold text-white">{ui.relatedTitle}</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {guide.links.map((link) => <a className="link link-primary" href={link.href.replace('$locale', locale)} key={link.href}>{link.label}</a>)}
          </div>
        </nav>
        {guide.sources?.length ? (
          <section className="mt-8 text-sm leading-6 text-white/65">
            <h2 className="font-semibold text-white">{ui.sourcesTitle}</h2>
            <ul className="mt-2 list-disc pl-5">
              {guide.sources.map((source) => <li key={source.href}><a className="link" href={source.href} rel="noreferrer">{source.label}</a></li>)}
            </ul>
          </section>
        ) : null}
        <p className="mt-6 text-xs leading-5 text-white/55">{ui.disclaimer}</p>
        </div>
      </main>
    </SiteLayout>
  )
}
