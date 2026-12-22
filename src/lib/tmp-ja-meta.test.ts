import { it, expect } from 'vitest'
import { readFileSync, writeFileSync } from 'node:fs'
import { getClassicGameDescription } from './classic-game-descriptions'
import { getLocaleGameDescription } from './game-locale-descriptions'

const root = 'C:/Users/haoyg/AppData/Local/Temp/esbody/'

const targets = [
  ...readFileSync(root + 'targets-ja.txt', 'utf8')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean),
  'taiko-no-tatsujin-taiko-web-html5-2011',
]

it('reports the ja meta source of every ja page', () => {
  const fromClassic: string[] = []
  const fromLocale: string[] = []
  const fromBody: string[] = []

  for (const slug of targets) {
    if (getClassicGameDescription(slug, 'ja')) fromClassic.push(slug)
    else if (getLocaleGameDescription(slug, 'ja')) fromLocale.push(slug)
    else fromBody.push(slug)
  }

  console.log('classic', fromClassic.length, 'locale', fromLocale.length, 'body', fromBody.length)
  console.log('needs body meta:', fromBody.join(', '))
  writeFileSync(
    root + 'ja-meta-sources.json',
    JSON.stringify({ fromClassic, fromLocale, fromBody }, null, 1),
  )
  expect(targets.length).toBe(163)
})
