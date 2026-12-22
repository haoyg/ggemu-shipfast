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

const targets = readFileSync(root + 'targets-ko.txt', 'utf8')
  .split(/\r?\n/)
  .map((s) => s.trim())
  .filter(Boolean)

it('build ko bundles', () => {
  const locale = 'ko' as const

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
      existingKoreanBody: getGameMetaDescription(game, locale) ?? '',
    }
  })

  mkdirSync(root + 'bundles-ko', { recursive: true })

  for (let index = 0; index < pages.length; index += 8) {
    const chunk = pages.slice(index, index + 8)
    const name = `ko-bundle-${String(index / 8).padStart(2, '0')}.json`
    writeFileSync(root + 'bundles-ko/' + name, JSON.stringify(chunk, null, 1))
  }

  writeFileSync(root + 'bundles-ko/all.json', JSON.stringify(pages, null, 1))
  expect(pages.length).toBe(163)
})
