import { describe, expect, it } from 'vitest'

import { getCollectionGuideSlug, getCollectionRelatedGuide, getGameGuideSlug } from '#/lib/guides/related-guide'
import { getLocalizedPlatformCollection } from '#/lib/collections/platform'
import { getLocalizedArcadeCollection, getLocalizedArcadePageConfig } from '#/lib/collections/arcade'
import { getLocalizedPs1Collection } from '#/lib/collections/ps1'
import { getCollectionCompatibilitySummary } from './game-collection-page'

describe('platform guide links', () => {
  it.each(['nes', 'snes'] as const)('localizes the complete Chinese %s editorial sections', (key) => {
    const page = getLocalizedPlatformCollection(key, 'zh-CN').page
    expect(page.articleTitle).toContain('在线玩')
    expect(page.genres.every((genre) => genre.matchTerms?.length)).toBe(true)
    expect(page.faqs.some((faq) => faq.question.includes('保存') || faq.question.includes('存档'))).toBe(true)
    expect(getLocalizedPlatformCollection(key, 'en').page.faqs).not.toEqual(page.faqs)
  })

  it('provides Chinese arcade coin, input and multiplayer guidance', () => {
    const page = getLocalizedArcadePageConfig('zh-CN')
    expect(page.articleTitle).toContain('投币')
    expect(page.faqs.some((faq) => faq.question.includes('在线联机'))).toBe(true)
    expect(page.genres.find((genre) => genre.name === '射击')?.matchTerms).toContain('Shoot')
  })

  it.each(['zh-CN', 'zh-TW'] as const)('uses an informative %s arcade meta description', locale => {
    expect(getLocalizedArcadeCollection(locale).description.length).toBeGreaterThanOrEqual(60)
  })

  it.each(['n64', 'nes', 'snes'] as const)('keeps the expanded Chinese %s collection description within snippet length', key => {
    const description = getLocalizedPlatformCollection(key, 'zh-CN').description
    expect(description.length).toBeGreaterThanOrEqual(145)
    expect(description.length).toBeLessThanOrEqual(170)
  })

  it('keeps the expanded Chinese arcade and Traditional Chinese PS1 descriptions within snippet length', () => {
    for (const description of [
      getLocalizedArcadeCollection('zh-CN').description,
      getLocalizedPs1Collection('zh-TW').description,
    ]) {
      expect(description.length).toBeGreaterThanOrEqual(145)
      expect(description.length).toBeLessThanOrEqual(170)
    }
  })

  it.each([
    ['zh-TW', getLocalizedArcadeCollection('zh-TW').description],
    ['ja', getLocalizedArcadeCollection('ja').description],
    ['ko', getLocalizedArcadeCollection('ko').description],
    ['ja-ps1', getLocalizedPs1Collection('ja').description],
    ['ko-ps1', getLocalizedPs1Collection('ko').description],
  ] as const)('keeps the expanded %s collection description within snippet length', (_label, description) => {
    expect(description.length).toBeGreaterThanOrEqual(145)
    expect(description.length).toBeLessThanOrEqual(170)
  })

  it.each([
    ['zh-TW-n64', getLocalizedPlatformCollection('n64', 'zh-TW').description],
    ['zh-TW-nes', getLocalizedPlatformCollection('nes', 'zh-TW').description],
    ['ja-gba', getLocalizedPlatformCollection('gba', 'ja').description],
    ['ja-n64', getLocalizedPlatformCollection('n64', 'ja').description],
    ['zh-CN-ps1', getLocalizedPs1Collection('zh-CN').description],
  ] as const)('keeps the second-batch %s description within snippet length', (_label, description) => {
    expect(description.length).toBeGreaterThanOrEqual(145)
    expect(description.length).toBeLessThanOrEqual(170)
  })

  it.each([
    ['zh-CN-gba', getLocalizedPlatformCollection('gba', 'zh-CN').description],
    ['zh-CN-sega', getLocalizedPlatformCollection('segaGenesis', 'zh-CN').description],
    ['zh-TW-gba', getLocalizedPlatformCollection('gba', 'zh-TW').description],
    ['zh-TW-sega', getLocalizedPlatformCollection('segaGenesis', 'zh-TW').description],
  ] as const)('keeps the remaining %s description within snippet length', (_label, description) => {
    expect(description.length).toBeGreaterThanOrEqual(145)
    expect(description.length).toBeLessThanOrEqual(170)
  })

  it('keeps the Portuguese PS1 description within snippet length', () => {
    const description = getLocalizedPs1Collection('pt').description

    expect(description.length).toBeGreaterThanOrEqual(145)
    expect(description.length).toBeLessThanOrEqual(180)
  })

  it('targets the Chinese NES name while preserving the English collection', () => {
    const chinese = getLocalizedPlatformCollection('nes', 'zh-CN')
    const english = getLocalizedPlatformCollection('nes', 'en')

    expect(chinese.title).toContain('红白机（NES）游戏在线玩')
    expect(chinese.description).toContain('魂斗罗')
    expect(english.title).toBe('Play NES Games Online Free | No Download | POKOPIE')
  })

  it('provides Chinese GBA editorial content while preserving the English collection', () => {
    const chinese = getLocalizedPlatformCollection('gba', 'zh-CN')
    const english = getLocalizedPlatformCollection('gba', 'en')
    expect(chinese.routePath).toBe('/zh-CN/gba-games')
    expect(chinese.page.routePath).toBe(chinese.routePath)
    expect(chinese.page.articleTitle).toContain('GBA 游戏在线玩')
    expect(chinese.page.faqs.some((faq) => faq.question.includes('保存进度'))).toBe(true)
    expect(chinese.page.genres.find((genre) => genre.name === '动作')?.matchTerms).toContain('Action')
    expect(english.page.articleTitle).not.toBe(chinese.page.articleTitle)
    expect(english.page.faqs[0].question).toContain('GBA')
  })

  it('connects each supported platform collection to a relevant guide', () => {
    expect(getCollectionGuideSlug('Game Boy Advance')).toBe('retro-platform-comparison')
    expect(getCollectionGuideSlug('Nintendo 64')).toBe('retro-game-controller-guide')
    expect(getCollectionGuideSlug('Famicom')).toBe('nes-vs-snes-games')
    expect(getCollectionGuideSlug('Super Famicom')).toBe('nes-vs-snes-games')
    expect(getCollectionGuideSlug('Genesis')).toBe('sega-genesis-games-guide')
    expect(getCollectionGuideSlug('Game Boy,Game Boy Color')).toBe('game-boy-browser-guide')
    expect(getCollectionGuideSlug('Nintendo DS')).toBe('nds-games-guide')
    expect(getCollectionGuideSlug('FLASH')).toBe('flash-games-guide')
    expect(getCollectionGuideSlug('Unknown Platform')).toBeUndefined()
  })

  it('reads the guide of a platform in the language of the page', async () => {
    const english = await getCollectionRelatedGuide('Nintendo DS', 'en')
    const chinese = await getCollectionRelatedGuide('Nintendo DS', 'zh-CN')

    expect(english?.href).toBe('/en/guides/nds-games-guide')
    expect(chinese?.href).toBe('/zh-CN/guides/nds-games-guide')
    expect(chinese?.label).not.toBe(english?.label)
    expect(chinese?.description).not.toBe(english?.description)
  })

  it('keeps the save guide on the Game Boy Advance game pages', () => {
    expect(getGameGuideSlug('Game Boy Advance')).toBe('how-browser-game-saves-work')
    expect(getGameGuideSlug('FLASH')).toBe('flash-games-guide')
    expect(getGameGuideSlug('Java')).toBe('browser-retro-gaming-guide')
  })

  it('reports only explicit desktop-only flags in collection compatibility data', () => {
    expect(getCollectionCompatibilitySummary([
      { url_slug: 'desktop-game', play_device: 1 },
      { url_slug: 'unspecified-game' },
      { url_slug: 'other-device-game', play_device: 2 },
    ])).toEqual({ desktopOnlyGames: 1, listedGames: 3 })
  })

  it.each(['es', 'pt'] as const)('uses a substantial %s platform meta description', locale => {
    const description = getLocalizedPlatformCollection('gba', locale).description
    expect(description.length).toBeGreaterThanOrEqual(120)
    expect(description.length).toBeLessThanOrEqual(170)
  })

  it.each(['gba', 'snes'] as const)('uses a substantial Korean %s platform meta description', key => {
    const description = getLocalizedPlatformCollection(key, 'ko').description
    expect(description.length).toBeGreaterThanOrEqual(145)
    expect(description.length).toBeLessThanOrEqual(170)
  })
})
