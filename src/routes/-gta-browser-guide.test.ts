import { describe, expect, it } from 'vitest'

import { getGtaHubCopy } from '#/lib/gta/collection'
import { gtaHubLocales } from '#/lib/gta/routes'
import { getGuideCopy } from '#/lib/guides/locales'

const guide = getGuideCopy('en').guides['gta-games-browser-guide']!

describe('GTA browser guide', () => {
  it('targets the browser play questions of the series', () => {
    expect(guide.title).toContain('GTA Games in the Browser')
    expect(guide.description.length).toBeLessThanOrEqual(180)
    expect(guide.sections.length).toBeGreaterThanOrEqual(5)
    expect(guide.faqs.length).toBeGreaterThanOrEqual(4)
  })

  it('keeps the guide independent and credits the rights holder', () => {
    expect(guide.notice).toContain('not affiliated')
    expect(guide.notice).toContain('Rockstar Games')
  })

  it('answers the control, save and performance questions', () => {
    const answers = guide.faqs.map((faq) => faq.answer.toLowerCase()).join(' ')
    const sections = guide.sections
      .map((section) => `${section.heading} ${section.paragraphs.join(' ')}`)
      .join(' ')
      .toLowerCase()

    expect(answers).toContain('save')
    expect(answers).toContain('slowdowns')
    expect(sections).toContain('arrow keys')
    expect(sections).toContain('handbrake')
    expect(sections).toContain('webassembly')
  })

  it('links the collection, the Vice City page and the related guides', () => {
    const hrefs = guide.links.map((link) => link.href)

    expect(hrefs).toContain('/$locale/gta-games')
    expect(hrefs).toContain('/$locale/games/vice-city-html5-2002')
    expect(hrefs).toContain('/$locale/guides/how-browser-game-saves-work')
    expect(hrefs).toContain('/$locale/guides/retro-game-controller-guide')
  })

  it('cites the official hub and the game pages of the series', () => {
    const sources = guide.sources?.map((source) => source.href) ?? []

    expect(sources).toContain('https://www.rockstargames.com/gta')
    expect(sources).toContain('https://en.wikipedia.org/wiki/Grand_Theft_Auto_(video_game)')
    expect(sources.some((href) => href.includes('Grand_Theft_Auto:_Vice_City'))).toBe(true)
    expect(sources.some((href) => href.includes('Chinatown_Wars'))).toBe(true)
  })
})

describe('GTA collection entry to the guide', () => {
  it('offers the guide in every language the collection exists in', () => {
    for (const locale of gtaHubLocales) {
      const copy = getGtaHubCopy(locale)

      expect(copy.guideLabel, locale).toBeTruthy()
      expect(copy.guideBody, locale).toBeTruthy()
    }
  })
})
