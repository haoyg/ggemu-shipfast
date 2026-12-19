import { describe, expect, it } from 'vitest'

import type { PublicGame } from './ggemu'
import {
  buildGameDetailSeo,
  getGameDetailHowToPlay,
  getGameDetailKeywordText,
  getGameDetailSummary,
  getGameDetailFaqs,
  getI18n,
  getLocalizedBlogPostExcerpt,
  getLocalizedCategoryLabels,
  isSupportedLocale,
  truncateText,
} from './i18n'

const mojibakePattern = /涓|鏃|漏|銈|鍏|鐜|瑾|俙|锛焋/

function collectStrings(value: unknown): Array<string> {
  if (typeof value === 'string') {
    return [value]
  }

  if (Array.isArray(value)) {
    return value.flatMap(collectStrings)
  }

  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectStrings)
  }

  return []
}

describe('i18n messages', () => {
  it('recognizes only supported route locales', () => {
    expect(isSupportedLocale('zh-CN')).toBe(true)
    expect(isSupportedLocale('en')).toBe(true)
    expect(isSupportedLocale('ja')).toBe(true)
    expect(isSupportedLocale('zh-TW')).toBe(true)
    expect(isSupportedLocale('ko')).toBe(true)
    expect(isSupportedLocale('es')).toBe(true)
    expect(isSupportedLocale('pt')).toBe(true)
    expect(isSupportedLocale('x')).toBe(false)
    expect(isSupportedLocale('fr')).toBe(true)
    expect(isSupportedLocale('de')).toBe(true)
  })

  it('does not include known mojibake markers in zh-CN or ja messages', () => {
    const localizedText = [
      ...collectStrings(getI18n('zh-CN')),
      ...collectStrings(getI18n('ja')),
    ].join('\n')

    expect(localizedText).not.toMatch(mojibakePattern)
  })

  it('localizes the site tagline used in the header', () => {
    expect(getI18n('zh-CN').layout.tagline).toBe('在 POKOPIE 玩复古游戏')
    expect(getI18n('en').layout.tagline).toBe('Play Retro Games on POKOPIE')
    expect(getI18n('ja').layout.tagline).toBe(
      'POKOPIEでレトロゲームをプレイ',
    )
  })

  it('uses the primary English search phrase in the homepage heading', () => {
    expect(getI18n('en').home.title).toBe(
      'Play Free Retro Games Online with Controls and Compatibility Guides',
    )
    expect(getI18n('en').homeSeo.title).toBe(
      'Play Free Retro Games Online — NES, SNES, GBA | POKOPIE',
    )
    expect(getI18n('en').homeSeo.description).toContain('free')
    expect(getI18n('en').homeSeo.description).toContain('no download')
    expect(getI18n('en').homeContent.whyTitle).toBe(
      'Why Use POKOPIE Before You Play?',
    )
  })

  it('keeps the Traditional Chinese homepage description informative', () => {
    const description = getI18n('zh-TW').homeSeo.description

    expect(description.length).toBeGreaterThanOrEqual(145)
    expect(description.length).toBeLessThanOrEqual(160)
  })

  it.each(['en', 'ja', 'es', 'pt', 'fr', 'de', 'it'] as const)(
    'keeps the %s homepage description within snippet length',
    (locale) => {
      const description = getI18n(locale).homeSeo.description

      expect(description.length).toBeGreaterThanOrEqual(145)
      expect(description.length).toBeLessThanOrEqual(175)
    },
  )

  it('builds localized game detail FAQ and SEO text', () => {
    const game = {
      categories: ['Action'],
      description:
        'A side-scrolling action game with high-speed motorcycle sequences.',
      how_to_play:
        'Use quick attacks and special moves to clear each side-scrolling stage.',
      keywords: 'action, movie game, motorcycle',
      developer: 'POKOPIE Studio',
      name: 'Pixel Quest',
      platform: 'GBA',
      released_year: '2001',
    } as PublicGame

    expect(getGameDetailFaqs(game, 'zh-CN')[0]?.question).toBe(
      'Pixel Quest 可以在线玩吗？',
    )
    expect(getGameDetailFaqs(game, 'ja')[0]?.question).toBe(
      'Pixel Quest はオンラインで遊べますか？',
    )
    expect(getGameDetailFaqs(game, 'zh-CN')[2]?.answer).toContain('动作')
    expect(getGameDetailFaqs(game, 'zh-CN')[2]?.answer).not.toContain('Action')
    expect(buildGameDetailSeo(game, 'zh-CN').title).toBe(
      'Pixel Quest 在线玩 | GBA | 2001 | 浏览器免下载',
    )
    expect(buildGameDetailSeo(game, 'ja').title).toBe(
      'Pixel Quest をオンラインでプレイ | GBA | 2001 | ダウンロード不要',
    )
    expect(buildGameDetailSeo(game, 'zh-CN').description).toContain(
      '在线游玩 Pixel Quest',
    )
    expect(buildGameDetailSeo(game, 'zh-CN').description).not.toContain(
      'side-scrolling',
    )
    expect(getGameDetailSummary(game, 'ja')).toContain(
      'Pixel Quest（GBA）のゲーム紹介と操作方法',
    )
    expect(getGameDetailHowToPlay(game, 'zh-CN')).toContain(
      '点击“开始游戏”即可在浏览器中启动 Pixel Quest',
    )
    expect(getGameDetailHowToPlay(game, 'zh-CN')).not.toContain('quick attacks')
    expect(getGameDetailKeywordText(game, 'ja')).toContain(
      'Pixel Quest オンライン',
    )
    expect(getGameDetailKeywordText(game, 'ja')).not.toContain('movie game')
    expect(buildGameDetailSeo(game, 'zh-CN').keywords).toContain('动作')
    expect(buildGameDetailSeo(game, 'zh-CN').keywords).not.toContain('Action')
    expect(getLocalizedCategoryLabels(game.categories, 'ja')).toEqual([
      'アクション',
    ])
  })

  it('adds useful page context when an English source description is too short', () => {
    const seo = buildGameDetailSeo({
      description: 'A fast arcade puzzle game.',
      name: 'Pixel Match',
      platform: 'Arcade',
    }, 'en')

    expect(seo.description.length).toBeGreaterThanOrEqual(120)
    expect(seo.description.length).toBeLessThanOrEqual(155)
    expect(seo.description).toContain('controls and compatibility')
  })

  it.each(['es', 'pt', 'fr', 'de', 'it'] as const)(
    'keeps %s game descriptions informative and within snippet length',
    (locale) => {
      const description = buildGameDetailSeo({
        categories: ['Action'],
        name: 'Pixel Quest',
        platform: 'GBA',
      }, locale).description

      expect(description.length).toBeGreaterThanOrEqual(120)
      expect(description.length).toBeLessThanOrEqual(155)
    },
  )

  it.each([
    ['es', '¿Puedo jugar a Pixel Quest online?', 'GBA', 'Acción'],
    ['pt', 'Posso jogar Pixel Quest online?', 'GBA', 'Ação'],
    ['fr', 'Peut-on jouer à Pixel Quest en ligne ?', 'GBA', 'Action'],
    ['de', 'Kann ich Pixel Quest online spielen?', 'GBA', 'Action'],
    ['it', 'Posso giocare a Pixel Quest online?', 'GBA', 'Azione'],
  ] as const)('builds game-specific FAQs for %s', (locale, question, platform, category) => {
    const faqs = getGameDetailFaqs({
      categories: ['Action'],
      name: 'Pixel Quest',
      platform: 'GBA',
    }, locale)

    expect(faqs[0]?.question).toBe(question)
    expect(faqs[2]?.answer).toContain(platform)
    expect(faqs[2]?.answer).toContain(category)
  })

  it.each(['en', 'zh-CN', 'zh-TW', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const)(
    'does not promise mobile support for desktop-only games in %s',
    (locale) => {
      const deviceFaq = getGameDetailFaqs({
        name: 'Desktop Puzzle',
        play_device: 1,
      }, locale).find((item) =>
        /mobile|móvil|celular|Mobilgerät|dispositivo mobile|端末|设备|設備|모바일|devices/i.test(item.question),
      )

      expect(deviceFaq?.answer).toBeTruthy()
      expect(deviceFaq?.answer).not.toMatch(/desktop, tablet, and mobile|桌面电脑、平板和手机|桌面電腦、平板和手機/)
    },
  )

  it('uses localized fallbacks for blog excerpts that do not match the page locale', () => {
    const blogPost = {
      excerpt: 'Play classic games directly in your browser with no download.',
      title: 'Browser Retro Games',
    }

    expect(getLocalizedBlogPostExcerpt(blogPost, 'zh-CN')).toContain(
      '阅读 POKOPIE',
    )
    expect(getLocalizedBlogPostExcerpt(blogPost, 'zh-CN')).not.toContain(
      'Play classic games',
    )
    expect(getLocalizedBlogPostExcerpt(blogPost, 'ja')).toContain('POKOPIEの')
    expect(getLocalizedBlogPostExcerpt(blogPost, 'en')).toBe(blogPost.excerpt)
  })

  it('cleans markdown and legacy branding from localized blog excerpts', () => {
    const blogPost = {
      excerpt:
        '经典游戏介绍。 ## 1. 推荐 ![Image](https://example.com/a.jpg) 在 GGEMU.com 免费畅玩 **动作游戏**。 ![Image](ht...',
      title: '经典游戏',
    }
    const excerpt = getLocalizedBlogPostExcerpt(blogPost, 'zh-CN')

    expect(excerpt).toContain('POKOPIE')
    expect(excerpt).not.toContain('GGEMU')
    expect(excerpt).not.toContain('![Image]')
    expect(excerpt).not.toContain('##')
    expect(excerpt).not.toContain('**')
  })
})


describe('Traditional Chinese and Korean interfaces', () => {
  it('provides translated navigation and homepage content', () => {
    expect(getI18n('zh-TW').layout.tagline).toContain('遊戲')
    expect(getI18n('ko').layout.tagline).toMatch(/[가-힣]/)
    expect(collectStrings(getI18n('ko').home).join(' ')).toMatch(/[가-힣]/)
    expect(getI18n('zh-TW').home.title).not.toBe(getI18n('zh-CN').home.title)
  })
})


it('uses available categories without inventing retro status or missing metadata', () => {
  const modern = { name: 'New Puzzle', platform: 'HTML5', released_year: '2026', categories: ['Puzzle'] }
  const summary = getGameDetailSummary(modern, 'zh-CN')
  expect(summary).toContain('益智')
  expect(summary).not.toContain('经典复古')
  expect(summary).not.toContain('undefined')
  expect(getGameDetailSummary({ name: 'Unknown Game' }, 'zh-CN')).not.toContain('游戏分类：')
})


it.each(['fr', 'de'] as const)('keeps complete message keys and interpolation tokens for %s', locale => {
  const english = getI18n('en')
  const translated = getI18n(locale)
  for (const key of Object.keys(english) as Array<keyof typeof english>) {
    expect(Object.keys(translated[key]).sort()).toEqual(Object.keys(english[key]).sort())
  }
  expect(translated.home.page).toContain('{page}')
  expect(translated.home.page).toContain('{pages}')
  expect(translated.home.totalGames).toContain('{total}')
  expect(buildGameDetailSeo({ name: 'Test', categories: ['Puzzle'] }, locale).description).not.toContain('undefined')
})

describe('truncateText', () => {
  it('cuts a long text at a word break', () => {
    const truncated = truncateText('Ride through a seaside skatepark, chain the tricks and finish every quest.', 60)

    expect(truncated.endsWith('...')).toBe(true)
    expect(truncated).not.toContain('a...')
    expect(truncated.length).toBeLessThanOrEqual(60)
    expect(truncated).toBe('Ride through a seaside skatepark, chain the tricks and...')
  })

  it('keeps a short text unchanged', () => {
    expect(truncateText('Short description', 155)).toBe('Short description')
  })

  it('keeps text without spaces inside the limit', () => {
    const truncated = truncateText('这是一段没有空格的中文简介文字内容', 10)

    expect(truncated.length).toBeLessThanOrEqual(10)
    expect(truncated.endsWith('...')).toBe(true)
  })
})
