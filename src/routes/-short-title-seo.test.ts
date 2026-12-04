import { describe, expect, it } from 'vitest'

import { getLocalizedArcadeCollection } from '#/components/arcade-games-page'
import { getLocalizedPs1Collection } from '#/components/ps1-games-page'
import { getGameMetaTitle } from '#/lib/game-seo-targets'
import { getI18n } from '#/lib/i18n'
import { getAboutCopies } from './$locale.about'
import { removalCopies } from './$locale.copyright-removal'
import { privacyCopies } from './$locale.privacy-policy'
import { termsCopies } from './$locale.terms-of-service'

const aboutCopies = getAboutCopies('POKOPIE')
const reviewedTitles = [
  ...(['zh-CN', 'zh-TW', 'ja', 'ko', 'fr', 'it'] as const).map(locale => [`blog-${locale}`, getI18n(locale).blog.title] as const),
  ...(['ko', 'zh-CN', 'zh-TW', 'de', 'ja', 'en', 'pt', 'es', 'fr'] as const).map(locale => [`about-${locale}`, aboutCopies[locale].title] as const),
  ...(['ja', 'ko', 'zh-CN', 'zh-TW', 'pt', 'en', 'es'] as const).map(locale => [`terms-${locale}`, termsCopies[locale].title] as const),
  ...(['zh-CN', 'zh-TW', 'ko', 'ja', 'en'] as const).map(locale => [`privacy-${locale}`, privacyCopies[locale].title] as const),
  ...(['zh-CN', 'zh-TW', 'ja', 'ko'] as const).map(locale => [`removal-${locale}`, removalCopies[locale].title] as const),
  ['arcade-zh-CN', getLocalizedArcadeCollection('zh-CN').title] as const,
  ['arcade-zh-TW', getLocalizedArcadeCollection('zh-TW').title] as const,
  ['arcade-ko', getLocalizedArcadeCollection('ko').title] as const,
  ['ps1-ko', getLocalizedPs1Collection('ko').title] as const,
  ['contra-zh-CN', getGameMetaTitle({ url_slug: 'contra-nes-1988' }, 'zh-CN') ?? ''] as const,
  ['contra-zh-TW', getGameMetaTitle({ url_slug: 'contra-nes-1988' }, 'zh-TW') ?? ''] as const,
]

describe('Bing short title fixes', () => {
  it('covers the 37 titles identified by the production audit', () => {
    expect(reviewedTitles).toHaveLength(37)
  })

  it.each(reviewedTitles)('keeps %s descriptive without becoming too long', (_label, title) => {
    expect(title.length).toBeGreaterThan(21)
    expect(title.length).toBeLessThan(70)
  })
})
