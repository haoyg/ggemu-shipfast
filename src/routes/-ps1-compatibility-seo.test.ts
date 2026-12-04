import { describe, expect, it } from 'vitest'

import { compatibilityCopy } from './en.ps1-compatibility'

describe('PS1 compatibility SEO descriptions', () => {
  it.each(['zh-CN', 'zh-TW', 'ja', 'ko', 'es', 'pt', 'fr', 'de'] as const)(
    'keeps the %s description within snippet length',
    (locale) => {
      const description = compatibilityCopy[locale].description

      expect(description.length).toBeGreaterThanOrEqual(145)
      expect(description.length).toBeLessThanOrEqual(175)
    },
  )
})
