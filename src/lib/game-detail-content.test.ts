import { describe, expect, it } from 'vitest'
import {
  getBrowserPlayGuide,
  getGameDescriptionParagraphs,
  getGameFaqs,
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

const browserGame = {
  name: 'BFCM 2026 Skate',
  description: 'A browser skateboarding game with a cel-shaded seaside course.',
  how_to_play: 'Move with WASD and jump with Space.',
  developer: 'Shopify',
  released_year: '2026',
  platform: 'HTML5',
  categories: ['Sports', 'Casual'],
  players: 1,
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
    // A German page publishes the steps that were written for it.
    expect(getGameHowToSchemaSteps(contra, 'de')).toEqual(
      getGameHowToPlayParagraphs(contra, 'de'),
    )
    expect(getGameHowToSchemaSteps(contra, 'de').length).toBeGreaterThan(0)
    // An Italian page publishes the steps that were written for it.
    expect(getGameHowToSchemaSteps(contra, 'it')).toEqual(
      getGameHowToPlayParagraphs(contra, 'it'),
    )
    expect(getGameHowToSchemaSteps(contra, 'it').length).toBeGreaterThan(0)
  })

  it('drops the upstream filler paragraph from the guide', () => {
    const padded = {
      ...contra,
      how_to_play:
        'Move through each stage and clear a safe path.Start each session by identifying what the game is really asking from you: survive, clear stages or build score efficiently. That mindset helps you avoid random mistakes.',
    }

    const paragraphs = getGameHowToPlayParagraphs(padded, 'en')

    expect(paragraphs.join(' ')).toContain('Move through each stage')
    expect(paragraphs.join(' ')).not.toContain('identifying what the game')
    expect(getGameHowToSchemaSteps(padded, 'en').join(' ')).not.toContain(
      'identifying what the game',
    )
  })

  it('keeps a guide that only carries the filler out of the steps', () => {
    const padded = {
      ...contra,
      how_to_play:
        'Start each session by identifying what the game is really asking from you: survive or build score efficiently.',
    }

    expect(getGameHowToSchemaSteps(padded, 'en')).toEqual([])
  })

  it('builds background and practical sidebar tips from known game facts', () => {
    const content = getGameSidebarContent(contra, 'en')

    expect(content.background).toContain('Contra')
    expect(content.tips).toHaveLength(3)
    expect(content.tips.join(' ')).toContain('multiplayer')
    expect(content.tips.join(' ')).toContain('original game data')
    expect(content.tips.join(' ')).toContain('save or export controls for Contra')
  })

  it.each(['en', 'zh-CN', 'ja'] as const)('provides localized browser guidance for %s', (locale) => {
    const guide = getBrowserPlayGuide(locale)
    expect(guide.title).toBeTruthy()
    expect(guide.paragraphs).toHaveLength(3)
    expect(guide.paragraphs.every((paragraph) => paragraph.length > 30)).toBe(true)
  })
})

describe('generated copy', () => {
  // The site publishes one page per game, so a sentence the site writes
  // itself has to name the game. Otherwise the same line appears on every
  // page of the catalogue and the whole index reads as scaled content.
  const locales = ['en', 'zh-CN', 'zh-TW', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const

  const blank = {
    name: 'Test Quest',
    description: '',
    how_to_play: '',
    developer: 'Test Studio',
    released_year: '1994',
    platform: 'NES',
    categories: ['Action', 'Puzzle'],
    players: 2,
  }

  function splitSentences(value: string) {
    return value
      .split(/(?<=[.!?])\s+|(?<=[。！？])/)
      .map((sentence) => sentence.trim())
      .filter(Boolean)
  }

  it.each(locales)('names the game in every generated sentence for %s', (locale) => {
    const sidebar = getGameSidebarContent(blank, locale)
    const texts = [
      ...getGameDescriptionParagraphs(blank, locale),
      ...getGameHowToPlayParagraphs(blank, locale),
      sidebar.background,
      ...sidebar.tips,
      ...getGameFaqs(blank, locale).flatMap((faq) => [faq.question, faq.answer]),
      ...getBrowserPlayGuide(locale, blank).paragraphs,
    ]

    for (const text of texts) {
      for (const sentence of splitSentences(text)) {
        expect(sentence, `${locale}: ${sentence}`).toContain('Test Quest')
      }
    }
  })
})

describe('browser titles', () => {
  it('describes a browser title without a console experience', () => {
    const content = getGameSidebarContent(browserGame, 'en')

    expect(content.background).toContain('plays in the browser')
    expect(content.background).not.toContain('console experience')
    expect(content.tips.join(' ')).toContain('controls inside the game')
    expect(content.tips.join(' ')).not.toContain('emulator')
  })

  it('keeps the console wording for a console title', () => {
    const content = getGameSidebarContent(contra, 'en')

    expect(content.background).toContain('original console experience')
    expect(content.tips.join(' ')).toContain('emulator controls')
  })

  it('uses the browser wording in the Chinese tips', () => {
    const content = getGameSidebarContent(browserGame, 'zh-CN')

    expect(content.tips.join(' ')).not.toContain('模拟器')
    expect(content.tips.join(' ')).toContain('游戏内的操作设置')
  })

  it('shows the reviewed Spanish copy instead of the shared template', () => {
    const game = { ...contra, url_slug: 'contra-nes-1988' }
    const sidebar = getGameSidebarContent(game, 'es')
    const paragraphs = getGameDescriptionParagraphs(game, 'es')
    const guide = getBrowserPlayGuide('es', game)

    // The background of the sidebar carries the facts of the game and the
    // tips carry the copy written for the page.
    expect(sidebar.background).toContain('Konami')
    expect(sidebar.background).toContain('1988')
    expect(sidebar.tips).toHaveLength(3)
    expect(sidebar.tips).not.toEqual(guide.paragraphs)
    // The overview panel shows the paragraph written for the page.
    expect(paragraphs[0]).toContain('Contra')
    expect(paragraphs.join(' ')).not.toContain('sin instalar un emulador')
  })

  it('shows the reviewed Portuguese copy instead of the shared template', () => {
    const game = { ...contra, url_slug: 'contra-nes-1988' }
    const sidebar = getGameSidebarContent(game, 'pt')
    const paragraphs = getGameDescriptionParagraphs(game, 'pt')
    const guide = getBrowserPlayGuide('pt', game)

    // The background of the sidebar carries the facts of the game and the
    // tips carry the copy written for the page.
    expect(sidebar.background).toContain('Konami')
    expect(sidebar.background).toContain('1988')
    expect(sidebar.tips).toHaveLength(3)
    expect(sidebar.tips).not.toEqual(guide.paragraphs)
    // The overview panel shows the paragraph written for the page.
    expect(paragraphs[0]).toContain('Contra')
    expect(paragraphs.join(' ')).not.toContain('sem instalar um emulador')
  })

  it('shows the reviewed French copy instead of the shared template', () => {
    const game = { ...contra, url_slug: 'contra-nes-1988' }
    const sidebar = getGameSidebarContent(game, 'fr')
    const paragraphs = getGameDescriptionParagraphs(game, 'fr')
    const guide = getBrowserPlayGuide('fr', game)

    // The background of the sidebar carries the facts of the game and the
    // tips carry the copy written for the page.
    expect(sidebar.background).toContain('Konami')
    expect(sidebar.background).toContain('1988')
    expect(sidebar.tips).toHaveLength(3)
    expect(sidebar.tips).not.toEqual(guide.paragraphs)
    // The overview panel shows the paragraph written for the page.
    expect(paragraphs[0]).toContain('Contra')
    expect(paragraphs.join(' ')).not.toContain('sans installer un émulateur')
  })

  it('shows the reviewed German copy instead of the shared template', () => {
    const game = { ...contra, url_slug: 'contra-nes-1988' }
    const sidebar = getGameSidebarContent(game, 'de')
    const paragraphs = getGameDescriptionParagraphs(game, 'de')
    const guide = getBrowserPlayGuide('de', game)

    // The background of the sidebar carries the facts of the game and the
    // tips carry the copy written for the page.
    expect(sidebar.background).toContain('Konami')
    expect(sidebar.background).toContain('1988')
    expect(sidebar.tips).toHaveLength(3)
    expect(sidebar.tips).not.toEqual(guide.paragraphs)
    // The overview panel shows the paragraph written for the page and not
    // the shared template of the other languages.
    expect(paragraphs[0]).toContain('Konami')
    expect(paragraphs.join(' ')).not.toContain('You can launch')
  })

  it('shows the reviewed Italian copy instead of the shared template', () => {
    const game = { ...contra, url_slug: 'contra-nes-1988' }
    const sidebar = getGameSidebarContent(game, 'it')
    const paragraphs = getGameDescriptionParagraphs(game, 'it')
    const guide = getBrowserPlayGuide('it', game)

    // The background of the sidebar carries the facts of the game and the
    // tips carry the copy written for the page.
    expect(sidebar.background).toContain('Konami')
    expect(sidebar.background).toContain('1988')
    expect(sidebar.tips).toHaveLength(3)
    expect(sidebar.tips).not.toEqual(guide.paragraphs)
    // The overview panel shows the paragraph written for the page and not
    // the shared template of the other languages.
    expect(paragraphs).toHaveLength(2)
    expect(paragraphs.join(' ')).not.toContain('You can launch')
  })
})
