import { it, expect } from 'vitest'
import { readFileSync, writeFileSync } from 'node:fs'
import type { PublicGame } from './ggemu'
import { localizePublicGame } from './game-localization'
import {
  getBrowserPlayGuide,
  getGameDescriptionParagraphs,
  getGameFaqs,
  getGameHowToPlayParagraphs,
  getGameSidebarContent,
} from './game-detail-content'

const upstream = JSON.parse(
  readFileSync('C:/Users/haoyg/AppData/Local/Temp/esbody/upstream-pt.json', 'utf8'),
) as Record<string, Record<string, unknown>>

const targets = [
  ...readFileSync('C:/Users/haoyg/AppData/Local/Temp/esbody/targets-ja.txt', 'utf8')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean),
  'taiko-no-tatsujin-taiko-web-html5-2011',
]

it('render ja pages', () => {
  const locale = 'ja' as const

  const pages = targets.map((slug) => {
    const up = upstream[slug] ?? {}
    const game = localizePublicGame(
      {
        url_slug: slug,
        name: (up.name ?? slug) as string,
        description: '',
        how_to_play: '',
        platform: (up.platform ?? '') as string,
        released_year: (up.released_year ?? '') as string,
        developer: (up.developer ?? '') as string,
        categories: (up.categories ?? []) as Array<string>,
        players: (up.players ?? 1) as number,
      } as unknown as PublicGame,
      locale,
    )

    return {
      slug,
      name: game.name,
      descriptionParagraphs: getGameDescriptionParagraphs(game, locale),
      howToPlay: getGameHowToPlayParagraphs(game, locale),
      faqs: getGameFaqs(game, locale),
      sidebar: getGameSidebarContent(game, locale),
      guide: getBrowserPlayGuide(locale, game),
    }
  })

  writeFileSync(
    'C:/Users/haoyg/AppData/Local/Temp/esbody/render-ja.json',
    JSON.stringify(pages, null, 1),
  )
  console.log('pages', pages.length)
  console.log(JSON.stringify(pages[0], null, 1).slice(0, 1500))
  expect(pages.length).toBeGreaterThan(0)
})
