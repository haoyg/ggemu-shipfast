import { describe, expect, it } from 'vitest'

import {
  getBlogPostSourceLocale,
  getIndexableBlogPostLocales,
  isIndexableBlogPost,
} from './blog-index-policy'

const editorialSlug = 'how-to-play-roms-in-browser'

describe('blog index policy', () => {
  it('keeps the editorial posts in every language', () => {
    const post = { slug: editorialSlug, title: 'How to Play ROMs Online in Your Browser' }

    expect(getIndexableBlogPostLocales(post)).toEqual([
      'zh-CN',
      'zh-TW',
      'en',
      'ja',
      'ko',
      'es',
      'pt',
      'fr',
      'de',
      'it',
    ])
  })

  it('indexes an English upstream post in English only', () => {
    const post = {
      slug: 'play-minecraft-in-browser',
      title: 'How to Play Minecraft in Your Browser for Free',
      excerpt: 'You can play Minecraft online for free in your browser.',
    }

    expect(getBlogPostSourceLocale(post)).toBe('en')
    expect(getIndexableBlogPostLocales(post)).toEqual(['en'])
    expect(isIndexableBlogPost(post, 'en')).toBe(true)
    expect(isIndexableBlogPost(post, 'de')).toBe(false)
  })

  it('indexes a Chinese upstream post in Chinese only', () => {
    const post = {
      slug: 'classic-arcade-games-recommendations',
      title: '经典街机游戏推荐：重回投币时代的热血与爽感',
      excerpt: '那个红白机的年代，一根卡带就是一个世界。',
    }

    expect(getBlogPostSourceLocale(post)).toBe('zh-CN')
    expect(getIndexableBlogPostLocales(post)).toEqual(['zh-CN'])
    expect(isIndexableBlogPost(post, 'zh-CN')).toBe(true)
    expect(isIndexableBlogPost(post, 'zh-TW')).toBe(false)
    expect(isIndexableBlogPost(post, 'en')).toBe(false)
  })

  it('reads the language of a post that mixes English and Chinese words', () => {
    const post = {
      slug: 'why-windows-3d-pinball-space-cadet-removed',
      title: '为什么 Windows 里的《3D Pinball: Space Cadet》不见了？',
      excerpt: '如果你在 2000 年前后用过 Windows 电脑，大概率对一个声音还有印象。',
    }

    expect(getBlogPostSourceLocale(post)).toBe('zh-CN')
  })

  it('reads the language of a post from its summary when the title stays neutral', () => {
    const post = {
      slug: 'summary-only-post',
      title: 'Ten hidden arcade gems',
      excerpt: '这些冷门街机游戏，现在打开浏览器就能玩。',
    }

    expect(getBlogPostSourceLocale(post)).toBe('zh-CN')
  })

  it('treats an English summary with one Chinese word as English', () => {
    const post = {
      slug: 'english-summary-post',
      title: 'How to play the best retro games',
      excerpt: 'Play Contra and Bomberman online with a single 街机 cabinet.',
    }

    expect(getBlogPostSourceLocale(post)).toBe('en')
  })
})
