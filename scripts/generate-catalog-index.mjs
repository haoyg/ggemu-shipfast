// Builds the static list of catalog games whose English detail page can enter
// the index.
//
// A game qualifies when it can be played in the browser, when the upstream
// record carries a real English description, when its route id is readable and
// when no other playable game shares its title. The list stays static so the
// sitemap never has to call the upstream API.
//
// Usage: npm run generate-catalog-index [-- --limit 500 --per-platform 36]

import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const UPSTREAM_SEARCH_URL = 'https://ggemu.com/api/games/search'
const TARGET_FILE = 'src/lib/catalog-game-index.ts'
const SOURCE_DIRECTORY = 'src'
const PAGE_SIZE = 100
const MIN_DESCRIPTION_LENGTH = 120
const DEFAULT_TOTAL_LIMIT = 500
const DEFAULT_PLATFORM_LIMIT = 36

const objectIdPattern = /^[0-9a-f]{24}$/
const routeIdPattern = /^[a-z0-9][a-z0-9-]*$/
// Latin script, digits and the punctuation the catalog uses.
// The catalog descriptions stay in Latin script, so the English page does not
// carry copy written in another language.
function hasNonLatinCharacter(text) {
  for (const character of text) {
    const code = character.codePointAt(0)
    const isLatin = code <= 0x17f
    const isPunctuation = code >= 0x2000 && code <= 0x206f
    const isArrows = code >= 0x2190 && code <= 0x21ff
    const isMath = code >= 0x2200 && code <= 0x22ff

    if (!isLatin && !isPunctuation && !isArrows && !isMath) return true
  }

  return false
}

const quotedSlugPattern = /'([a-z0-9][a-z0-9-]{2,60})'/g

function readOption(name, fallback) {
  const index = process.argv.indexOf(`--${name}`)

  return index === -1 ? fallback : Number(process.argv[index + 1])
}

async function fetchPlayableGames() {
  const games = []
  let page = 1
  let pages = 1

  while (page <= pages) {
    const url = `${UPSTREAM_SEARCH_URL}?page=${page}&limit=${PAGE_SIZE}&play_online=1&sort=popular`
    const response = await fetch(url)
    const payload = await response.json()
    const data = Array.isArray(payload?.data) ? payload.data : []

    pages = payload?.pagination?.pages ?? 1
    games.push(...data)
    page += 1
  }

  return games
}

async function collectSourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const path = join(directory, entry.name)

    if (entry.isDirectory()) {
      files.push(...(await collectSourceFiles(path)))
      continue
    }

    if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) {
      files.push(path)
    }
  }

  return files
}

// The games that the site already references stay out of the batch, so the
// list only holds games that are new to the index.
async function collectReferencedRouteIds(routeIds) {
  const referenced = new Set()

  for (const file of await collectSourceFiles(SOURCE_DIRECTORY)) {
    const source = await readFile(file, 'utf8')

    for (const match of source.matchAll(quotedSlugPattern)) {
      if (routeIds.has(match[1])) referenced.add(match[1])
    }
  }

  return referenced
}

function normalizeTitle(name) {
  return (name ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '')
}

function collectRouteIdGames(games) {
  const byRouteId = new Map()

  for (const game of games) {
    const routeId = (game.url_slug ?? '').trim()

    if (!routeId || objectIdPattern.test(routeId) || !routeIdPattern.test(routeId)) continue
    if (!byRouteId.has(routeId)) byRouteId.set(routeId, game)
  }

  return byRouteId
}

export function selectCatalogRouteIds(games, referencedRouteIds, { totalLimit, platformLimit }) {
  const byRouteId = collectRouteIdGames(games)
  const titleCounts = new Map()

  for (const game of byRouteId.values()) {
    const title = normalizeTitle(game.name)

    titleCounts.set(title, (titleCounts.get(title) ?? 0) + 1)
  }

  const candidates = []

  for (const [routeId, game] of byRouteId) {
    if (referencedRouteIds.has(routeId)) continue
    if (game.is_gcoin_game) continue

    const description = (game.description ?? '').trim()

    if (description.length < MIN_DESCRIPTION_LENGTH) continue
    if (hasNonLatinCharacter(description)) continue
    if (titleCounts.get(normalizeTitle(game.name)) > 1) continue

    candidates.push({ routeId, game })
  }

  candidates.sort((left, right) =>
    (right.game.plays_count ?? 0) - (left.game.plays_count ?? 0)
    || (right.game.views_count ?? 0) - (left.game.views_count ?? 0)
    || left.game.name.localeCompare(right.game.name))

  const platformCounts = new Map()
  const selected = []

  for (const candidate of candidates) {
    const platform = candidate.game.platform || 'Other'
    const used = platformCounts.get(platform) ?? 0

    if (used >= platformLimit) continue

    platformCounts.set(platform, used + 1)
    selected.push(candidate.routeId)

    if (selected.length >= totalLimit) break
  }

  return selected.sort()
}

function buildModule(routeIds) {
  const entries = routeIds.map((routeId) => `  '${routeId}',`).join('\n')

  return `import type { Locale, PublicGame } from '#/lib/ggemu'

// The upstream catalog holds many playable games whose detail page already
// shows a real English description, so those pages have enough content to
// enter the index. This batch adds them to the English cluster; the other
// languages stay out until they carry reviewed copy of their own.
//
// The list comes from \`npm run generate-catalog-index\` and stays static so
// the sitemap never has to call the upstream API.
const catalogGameRouteIds: ReadonlyArray<string> = [
${entries}
]

const catalogGameLocales = ['en'] as const satisfies ReadonlyArray<Locale>

export function getCatalogGameRouteIds() {
  return [...catalogGameRouteIds]
}

export function isCatalogGameRouteId(routeId: string) {
  return catalogGameRouteIds.includes(routeId.trim().toLowerCase())
}

export function isCatalogIndexableGame(game: PublicGame, locale: Locale) {
  if (!catalogGameLocales.includes(locale as (typeof catalogGameLocales)[number])) {
    return false
  }

  return isCatalogGameRouteId(game.url_slug?.trim().toLowerCase() ?? '')
}
`
}

async function main() {
  const totalLimit = readOption('limit', DEFAULT_TOTAL_LIMIT)
  const platformLimit = readOption('per-platform', DEFAULT_PLATFORM_LIMIT)
  const games = await fetchPlayableGames()
  const byRouteId = collectRouteIdGames(games)
  const referencedRouteIds = await collectReferencedRouteIds(new Set(byRouteId.keys()))
  const routeIds = selectCatalogRouteIds(games, referencedRouteIds, { totalLimit, platformLimit })

  await writeFile(TARGET_FILE, buildModule(routeIds), 'utf8')
  console.log(`Wrote ${routeIds.length} catalog route ids to ${TARGET_FILE}.`)
}

if (process.argv[1]?.endsWith('generate-catalog-index.mjs')) {
  await main()
}
