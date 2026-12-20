// Builds the static list of catalog games whose English detail page can enter
// the index.
//
// A game qualifies when it runs in the browser, when the upstream record
// carries a real English description and how-to-play text, when its title is
// not shared with another playable game, and when the site does not already
// cover it with reviewed copy. The list stays static so the sitemap never has
// to call the upstream API.
//
// Usage: npm run generate-catalog-index [-- --limit 1400 --per-platform 200]

import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const UPSTREAM_SEARCH_URL = 'https://ggemu.com/api/games/search'
const SOURCE_DIRECTORY = 'src'
// The file holds the reviewed English names and the metadata of the catalog
// games, not the copy that puts a page into the index. A game that only has a
// reviewed name there is still new to the index.
const OVERRIDE_FILE = 'src/lib/game-localization.ts'
// The tables hold a meta title on its own, and a title alone does not put a
// page into the index, so a game that is named there and nowhere else stays
// open for the batch.
const META_TITLE_TABLES = ['reviewedEnglishMetaTitles', 'reviewedSimplifiedChineseMetaTitles', 'reviewedTraditionalChineseMetaTitles']
// The list of this file is the result of the run, so a new run starts from the
// upstream catalog again instead of keeping the games of the last run.
const TARGET_FILE = 'src/lib/catalog-game-index.ts'
const PAGE_SIZE = 100
const MIN_DESCRIPTION_LENGTH = 120
const MIN_HOW_TO_PLAY_LENGTH = 80
const DEFAULT_TOTAL_LIMIT = 1400
// The quota per platform keeps the index from leaning on one platform. The
// three biggest platforms of the upstream catalog hold more eligible games
// than the quota, so the games that wait behind it are the colder titles of
// those platforms and not the ones a reader looks for.
const DEFAULT_PLATFORM_LIMIT = 200
// The upstream answers a page of the list with a retry when the request
// fails, so a dropped page never shortens the list of the batch.
const MAX_PAGE_ATTEMPTS = 4

const objectIdPattern = /^[0-9a-f]{24}$/
const routeIdPattern = /^[a-z0-9][a-z0-9-]*$/
const quotedSlugPattern = /'([a-z0-9][a-z0-9-]{2,60})'/g
const articleWords = new Set(['a', 'an', 'the'])
// The upstream keeps test builds and demos next to the real games.
const unwantedTitlePattern = /\b(test|sdk|demo|beta|sample|trial)\b/
// The upstream keeps one game twice under two names. The index holds the copy
// that the catalog lists first, so the other copy never enters the batch.
const excludedRouteIds = new Set(['goldeneye-007-n64-1997'])

function readOption(name, fallback) {
  const index = process.argv.indexOf(`--${name}`)

  return index === -1 ? fallback : Number(process.argv[index + 1])
}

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

async function fetchPlayableGames() {
  const games = []
  let page = 1
  let pages = 1

  while (page <= pages) {
    const url = `${UPSTREAM_SEARCH_URL}?page=${page}&limit=${PAGE_SIZE}&play_online=1&sort=popular`
    const { data, pagination } = await fetchPage(url)

    pages = pagination?.pages ?? 1
    games.push(...data)
    page += 1
  }

  return games
}

// The upstream drops a request now and then, and a page that is missing
// would take a game out of the batch, so the page is asked again. A page that
// the upstream answers with an empty list is a real answer, so the retry only
// covers a request that failed.
async function fetchPage(url) {
  let lastError = null

  for (let attempt = 1; attempt <= MAX_PAGE_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error(`The upstream answered ${response.status}`)
      }

      const payload = await response.json()
      const data = Array.isArray(payload?.data) ? payload.data : []

      return { data, pagination: payload?.pagination }
    } catch (error) {
      lastError = error
    }

    await new Promise((resolve) => setTimeout(resolve, 500 * attempt))
  }

  throw new Error(`The upstream page ${url} failed: ${lastError}`)
}

async function collectSourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    // The paths keep the separator of the platform out of the list, so the
    // files the run holds are the same on every machine.
    const path = join(directory, entry.name).split('\\').join('/')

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

// The games that the site already covers stay out of the batch, so the list
// only holds games that are new to the index.
//
// A test names a game as an example and a meta title gives a game its name in
// the search result, but neither of them writes the copy of the page, so a
// game that is named in a test or in a meta title table alone is still new to
// the index.
async function collectReferencedRouteIds(routeIds) {
  const referenced = new Set()

  for (const file of await collectSourceFiles(SOURCE_DIRECTORY)) {
    if (file === OVERRIDE_FILE || file === TARGET_FILE) continue
    if (file.endsWith('.test.ts') || file.endsWith('.test.tsx')) continue

    const source = await readFile(file, 'utf8')
    const slugs = file.endsWith('game-seo-targets.ts')
      ? collectRouteIdsOutsideMetaTitles(source)
      : new Set([...source.matchAll(quotedSlugPattern)].map((match) => match[1]))

    for (const slug of slugs) {
      if (routeIds.has(slug)) referenced.add(slug)
    }
  }

  return referenced
}

// The body of one table of the file, so a slug can be counted inside the meta
// title tables and outside them.
function readTableBody(source, tableName) {
  const start = source.indexOf(`const ${tableName}`)
  if (start === -1) return ''

  const open = source.indexOf('{', start)
  let depth = 0

  for (let index = open; index < source.length; index += 1) {
    if (source[index] === '{') depth += 1
    if (source[index] === '}') {
      depth -= 1
      if (depth === 0) return source.slice(open, index + 1)
    }
  }

  return ''
}

// The slugs that the file names outside the meta title tables. A slug that the
// file only names in a meta title table is a game without a page of its own.
function collectRouteIdsOutsideMetaTitles(source) {
  const counts = new Map()
  const titleCounts = new Map()

  for (const match of source.matchAll(quotedSlugPattern)) {
    counts.set(match[1], (counts.get(match[1]) ?? 0) + 1)
  }

  for (const table of META_TITLE_TABLES) {
    for (const match of readTableBody(source, table).matchAll(quotedSlugPattern)) {
      titleCounts.set(match[1], (titleCounts.get(match[1]) ?? 0) + 1)
    }
  }

  const slugs = new Set()

  for (const [slug, count] of counts) {
    if (count > (titleCounts.get(slug) ?? 0)) slugs.add(slug)
  }

  return slugs
}

// The reviewed English names of the catalog games live in the override file.
async function collectReviewedEnglishNames() {
  const source = await readFile(OVERRIDE_FILE, 'utf8')
  const names = new Map()

  for (const block of source.split(/\n  '/).slice(1)) {
    const routeId = block.slice(0, block.indexOf("'"))
    const match = block.match(/name:\s*\{[^}]*en:\s*(?:'([^']*)'|"([^"]*)")/)

    if (routeId && match) names.set(routeId, match[1] ?? match[2])
  }

  return names
}

// Two games share a title when they carry the same words, even when one of
// them adds an article or a region marker.
function getTitleKey(name) {
  const words = (name ?? '').toLowerCase().match(/[a-z0-9]+/g) ?? []

  return words.filter((word) => !articleWords.has(word)).sort().join(' ')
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

export function selectCatalogRouteIds(games, referencedRouteIds, reviewedEnglishNames, { totalLimit, platformLimit, publishedRouteIds = [] }) {
  const byRouteId = collectRouteIdGames(games)
  const published = new Set(publishedRouteIds)
  const candidates = []

  for (const [routeId, game] of byRouteId) {
    if (game.is_gcoin_game) continue
    if (excludedRouteIds.has(routeId)) continue

    const description = (game.description ?? '').trim()
    const howToPlay = (game.how_to_play ?? '').trim()
    const title = reviewedEnglishNames.get(routeId) ?? game.name

    // A game whose title is not in Latin script needs a reviewed English name.
    if (hasNonLatinCharacter(title)) continue
    // The upstream keeps test builds and demos next to the real games.
    if (unwantedTitlePattern.test(routeId) || unwantedTitlePattern.test(game.name ?? '')) continue
    if (description.length < MIN_DESCRIPTION_LENGTH || hasNonLatinCharacter(description)) continue
    if (howToPlay.length < MIN_HOW_TO_PLAY_LENGTH || hasNonLatinCharacter(howToPlay)) continue

    candidates.push({ routeId, game, titleKey: getTitleKey(title) })
  }

  candidates.sort((left, right) =>
    (right.game.plays_count ?? 0) - (left.game.plays_count ?? 0)
    || (right.game.views_count ?? 0) - (left.game.views_count ?? 0)
    || left.game.name.localeCompare(right.game.name))

  // The upstream keeps a few games twice, and only one of the copies can hold
  // the place of the game in the index. A game that shares its title with
  // another game on another platform is a different game, so it stays.
  const groups = new Map()

  for (const candidate of candidates) {
    const key = `${candidate.titleKey}|${candidate.game.platform || 'Other'}`

    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(candidate)
  }

  const representatives = []

  for (const members of groups.values()) {
    representatives.push(pickGroupRepresentative(members))
  }

  // A page that is already in the index keeps its place, so a new run only
  // adds games and never drops a page that the search engines know.
  const selected = []
  const platformCounts = new Map()
  const usedKeys = new Set()

  for (const candidate of representatives) {
    if (!published.has(candidate.routeId)) continue

    const key = `${candidate.titleKey}|${candidate.game.platform || 'Other'}`
    const platform = candidate.game.platform || 'Other'

    usedKeys.add(key)
    platformCounts.set(platform, (platformCounts.get(platform) ?? 0) + 1)
    selected.push(candidate.routeId)
  }

  for (const candidate of representatives) {
    const key = `${candidate.titleKey}|${candidate.game.platform || 'Other'}`

    if (usedKeys.has(key)) continue
    if (referencedRouteIds.has(candidate.routeId)) continue

    const platform = candidate.game.platform || 'Other'
    const used = platformCounts.get(platform) ?? 0

    if (used >= platformLimit) continue

    usedKeys.add(key)
    platformCounts.set(platform, used + 1)
    selected.push(candidate.routeId)

    if (selected.length >= totalLimit) break
  }

  // A page that is already published keeps its place, even when the upstream
  // record no longer passes the rules or another copy of the same title won
  // the group, so a new run never drops a page that the search engines know.
  for (const routeId of published) {
    if (selected.includes(routeId)) continue
    if (!byRouteId.has(routeId)) continue
    if (unwantedTitlePattern.test(routeId)) continue
    if (excludedRouteIds.has(routeId)) continue

    selected.push(routeId)
  }

  return selected.sort()
}

// Two records of one game differ in the way the upstream names them, so the
// record that already carries a Latin name holds the place of the game.
function pickGroupRepresentative(members) {
  return members.reduce((best, member) => {
    const bestHasLatinName = !hasNonLatinCharacter(best.game.name ?? '')
    const memberHasLatinName = !hasNonLatinCharacter(member.game.name ?? '')

    if (memberHasLatinName !== bestHasLatinName) return memberHasLatinName ? member : best

    return (member.game.plays_count ?? 0) > (best.game.plays_count ?? 0) ? member : best
  })
}

function buildModule(routeIds) {
  const entries = routeIds.map((routeId) => `  '${routeId}',`).join('\n')

  return `import type { Locale, PublicGame } from '#/lib/ggemu'

// The upstream catalog holds many playable games whose detail page already
// shows a real English description and how-to-play text, so those pages have
// enough content to enter the index. This batch adds them to the English
// cluster; the other languages stay out until they carry reviewed copy of
// their own.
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

// The list of the last run holds the pages that the site already publishes, so
// a new run keeps their place and only fills the open slots.
async function collectPublishedRouteIds() {
  let source = ''

  try {
    source = await readFile(TARGET_FILE, 'utf8')
  } catch {
    return []
  }

  return [...source.matchAll(/^  '([^']+)',/gm)].map((match) => match[1])
}

async function main() {
  const totalLimit = readOption('limit', DEFAULT_TOTAL_LIMIT)
  const platformLimit = readOption('per-platform', DEFAULT_PLATFORM_LIMIT)
  const games = await fetchPlayableGames()
  const byRouteId = collectRouteIdGames(games)
  const referencedRouteIds = await collectReferencedRouteIds(new Set(byRouteId.keys()))
  const reviewedEnglishNames = await collectReviewedEnglishNames()
  const publishedRouteIds = await collectPublishedRouteIds()
  const routeIds = selectCatalogRouteIds(games, referencedRouteIds, reviewedEnglishNames, {
    totalLimit,
    platformLimit,
    publishedRouteIds,
  })

  await writeFile(TARGET_FILE, buildModule(routeIds), 'utf8')
  console.log(`Wrote ${routeIds.length} catalog route ids to ${TARGET_FILE}.`)
}

if (process.argv[1]?.endsWith('generate-catalog-index.mjs')) {
  await main()
}
