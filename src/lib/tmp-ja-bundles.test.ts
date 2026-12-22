import { it, expect } from 'vitest'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import type { PublicGame } from './ggemu'
import { localizePublicGame } from './game-localization'
import { getGameMetaDescription } from './game-seo-targets'

const root = 'C:/Users/haoyg/AppData/Local/Temp/esbody/'

const upstream = JSON.parse(readFileSync(root + 'upstream-pt.json', 'utf8')) as Record<
  string,
  Record<string, unknown>
>

const targets = [
  ...readFileSync(root + 'targets-ja.txt', 'utf8')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean),
  'taiko-no-tatsujin-taiko-web-html5-2011',
]

it('build ja bundles', () => {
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
      developer: game.developer ?? '',
      year: game.released_year ?? '',
      platform: game.platform ?? '',
      categories: game.categories ?? [],
      players: game.players ?? 1,
      upstreamDescription: (up.description ?? '') as string,
      upstreamHowToPlay: (up.how_to_play ?? '') as string,
      existingJapaneseBody: getGameMetaDescription(game, locale) ?? '',
    }
  })

  mkdirSync(root + 'bundles-ja', { recursive: true })

  for (let index = 0; index < pages.length; index += 8) {
    const chunk = pages.slice(index, index + 8)
    const name = `ja-bundle-${String(index / 8).padStart(2, '0')}.json`
    writeFileSync(root + 'bundles-ja/' + name, JSON.stringify(chunk, null, 1))
  }

  writeFileSync(root + 'bundles-ja/all.json', JSON.stringify(pages, null, 1))
  console.log('pages', pages.length, 'with meta', pages.filter((p) => p.existingJapaneseBody).length)
  console.log(JSON.stringify(pages[0], null, 1).slice(0, 1200))
  expect(pages.length).toBe(163)
})
