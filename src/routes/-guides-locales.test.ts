import { describe, expect, it } from 'vitest'

import { getGuideCopy } from '#/lib/guides/locales'
import { seoLocales } from '#/lib/seo'

const english = getGuideCopy('en')

describe('localized editorial guides', () => {
  it('publishes the same guide set in every language', () => {
    for (const locale of seoLocales) {
      expect(Object.keys(getGuideCopy(locale).guides), locale).toEqual(
        Object.keys(english.guides),
      )
    }
  })

  it('keeps the structure of every guide in every language', () => {
    for (const locale of seoLocales) {
      const copy = getGuideCopy(locale)

      for (const [id, guide] of Object.entries(copy.guides)) {
        const source = english.guides[id]!
        const label = `${locale}/${id}`

        expect(guide.facts.length, label).toBe(source.facts.length)
        expect(guide.faqs.length, label).toBe(source.faqs.length)
        expect(guide.sections.length, label).toBe(source.sections.length)
        expect(
          guide.sections.map((section) => section.paragraphs.length),
          label,
        ).toEqual(source.sections.map((section) => section.paragraphs.length))
        expect(guide.links.map((link) => link.href), label).toEqual(
          source.links.map((link) => link.href),
        )
        expect(guide.sources?.map((item) => item.href), label).toEqual(
          source.sources?.map((item) => item.href),
        )
        expect(guide.comparison?.length, label).toBe(source.comparison?.length)
        expect(guide.publishedAt, label).toBe(source.publishedAt)
        expect(guide.updatedAt, label).toBe(source.updatedAt)
        expect(guide.heroImage?.src, label).toBe(source.heroImage?.src)
        expect(guide.externalLink?.href, label).toBe(source.externalLink?.href)
        expect(Boolean(guide.notice), label).toBe(Boolean(source.notice))
      }
    }
  })

  it('translates the text of every guide into its own language', () => {
    for (const locale of seoLocales) {
      if (locale === 'en') continue
      const copy = getGuideCopy(locale)

      for (const [id, guide] of Object.entries(copy.guides)) {
        const source = english.guides[id]!
        const label = `${locale}/${id}`

        expect(guide.title, label).not.toBe(source.title)
        expect(guide.description, label).not.toBe(source.description)
        expect(guide.facts.join(' '), label).not.toBe(source.facts.join(' '))
        expect(
          guide.faqs.map((faq) => faq.question).join(' '),
          label,
        ).not.toBe(source.faqs.map((faq) => faq.question).join(' '))
        expect(
          guide.sections.map((section) => section.heading).join(' '),
          label,
        ).not.toBe(
          source.sections.map((section) => section.heading).join(' '),
        )
      }

      expect(copy.ui.indexTitle, locale).not.toBe(english.ui.indexTitle)
      expect(copy.ui.faqTitle, locale).not.toBe(english.ui.faqTitle)
    }
  })

  it('keeps every description inside the snippet length', () => {
    for (const locale of seoLocales) {
      const copy = getGuideCopy(locale)

      expect(copy.ui.indexDescription.length, locale).toBeGreaterThanOrEqual(40)
      expect(copy.ui.indexDescription.length, locale).toBeLessThanOrEqual(200)

      for (const [id, guide] of Object.entries(copy.guides)) {
        expect(guide.description.length, `${locale}/${id}`).toBeGreaterThanOrEqual(30)
        expect(guide.description.length, `${locale}/${id}`).toBeLessThanOrEqual(200)
      }
    }
  })

  it('keeps the chrome of the guide pages complete in every language', () => {
    for (const locale of seoLocales) {
      const { ui } = getGuideCopy(locale)

      for (const [key, value] of Object.entries(ui)) {
        expect(value.trim(), `${locale}/${key}`).not.toBe('')
      }

      expect(ui.byline, locale).toContain('{date}')
      expect(ui.catalogNote, locale).toContain('{date}')
    }
  })
})
