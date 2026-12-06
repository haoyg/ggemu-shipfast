import { describe, expect, it } from 'vitest'

import { getI18n } from '#/lib/i18n'
import { getAboutCopies } from '#/lib/legal/copies'

describe('About and blog list SEO descriptions', () => {
  it.each(['zh-CN', 'zh-TW', 'ja', 'ko', 'es', 'pt'] as const)(
    'keeps the %s About description within snippet length',
    (locale) => {
      const description = getAboutCopies('POKOPIE')[locale].description

      expect(description.length).toBeGreaterThanOrEqual(145)
      expect(description.length).toBeLessThanOrEqual(180)
    },
  )

  it.each(['en', 'zh-CN', 'ja', 'ko', 'pt'] as const)(
    'keeps the %s blog description within snippet length',
    (locale) => {
      const description = getI18n(locale).blog.description

      expect(description.length).toBeGreaterThanOrEqual(145)
      expect(description.length).toBeLessThanOrEqual(180)
    },
  )
})
