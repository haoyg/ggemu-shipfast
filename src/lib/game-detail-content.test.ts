import { describe, expect, it } from 'vitest'
import {
  getBrowserPlayGuide,
  getGameDescriptionParagraphs,
  getGameHowToPlayParagraphs,
  getGameHowToSchemaSteps,
  getGameSidebarContent,
} from '#/lib/game-detail-content'

const contra = {
  name: 'Contra',
  description:
    'A classic run-and-gun action game where players control commandos Bill Rizer and Lance Bean.',
  how_to_play:
    'Move through each stage and avoid enemy fire. Use your weapon to clear a safe path. Collect upgrades when they appear. Save progress from the emulator menu.',
  developer: 'Konami',
  released_year: '1988',
  platform: 'NES',
  categories: ['Action', 'Shooter'],
  players: 2,
}

describe('game detail visible content', () => {
  it('keeps the database description and adds useful context', () => {
    const paragraphs = getGameDescriptionParagraphs(contra, 'en')

    expect(paragraphs).toHaveLength(3)
    expect(paragraphs[0]).toBe(contra.description)
    expect(paragraphs.join(' ')).toContain('Konami')
    expect(paragraphs.join(' ')).toContain('1988')
  })

  it('keeps the complete database guide while splitting it into readable paragraphs', () => {
    const paragraphs = getGameHowToPlayParagraphs(contra, 'en')

    expect(paragraphs.length).toBeGreaterThan(1)
    expect(paragraphs.join(' ')).toContain('Move through each stage')
    expect(paragraphs.join(' ')).toContain('Save progress from the emulator menu')
  })

  it('publishes the upstream guide but not the generic play line as steps', () => {
    expect(getGameHowToSchemaSteps(contra, 'en')).toEqual(
      getGameHowToPlayParagraphs(contra, 'en'),
    )
    expect(getGameHowToSchemaSteps({ name: 'Contra' }, 'en')).toEqual([])
    expect(getGameHowToSchemaSteps(contra, 'de')).toEqual([])
  })

  it('builds background and practical sidebar tips from known game facts', () => {
    const content = getGameSidebarContent(contra, 'en')

    expect(content.background).toContain('Contra')
    expect(content.tips).toHaveLength(3)
    expect(content.tips.join(' ')).toContain('multiplayer')
    expect(content.tips.join(' ')).toContain('original game data')
    expect(content.tips.join(' ')).toContain('If the player offers')
  })

  it.each(['en', 'zh-CN', 'ja'] as const)('provides localized browser guidance for %s', (locale) => {
    const guide = getBrowserPlayGuide(locale)
    expect(guide.title).toBeTruthy()
    expect(guide.paragraphs).toHaveLength(3)
    expect(guide.paragraphs.every((paragraph) => paragraph.length > 30)).toBe(true)
  })
})
