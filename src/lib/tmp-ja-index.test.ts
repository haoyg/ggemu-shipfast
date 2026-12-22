import { it, expect } from 'vitest'
import { writeFileSync, readFileSync } from 'node:fs'
import { getIndexableGameLocales, getIndexableGameRouteIds } from './game-index-policy'

const root = 'C:/Users/haoyg/AppData/Local/Temp/esbody/'

it('reports the indexable Japanese pages', () => {
  const games = getIndexableGameRouteIds().map((url_slug) => ({ url_slug }))

  const perLocale: Record<string, string[]> = {}
  for (const game of games) {
    for (const locale of getIndexableGameLocales(game)) {
      perLocale[locale] = perLocale[locale] ?? []
      perLocale[locale].push(game.url_slug)
    }
  }

  const counts = Object.fromEntries(
    Object.entries(perLocale).map(([locale, slugs]) => [locale, slugs.length]),
  )
  writeFileSync(root + 'ja-indexable.json', JSON.stringify({ counts, perLocale }, null, 1))
  expect(counts.ja).toBeGreaterThan(0)
})
