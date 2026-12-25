import type { Locale } from '#/lib/ggemu'
import type {
  CollectionRouteConfig,
  PlatformCollectionPageCopy,
} from '#/lib/collections/types'

import { de } from './copy/de'
import { es } from './copy/es'
import { fr } from './copy/fr'
import { it } from './copy/it'
import { ja } from './copy/ja'
import { ko } from './copy/ko'
import { pt } from './copy/pt'
import { zhCN } from './copy/zh-cn'
import { zhTW } from './copy/zh-tw'

/**
 * The Game Boy family. The upstream keeps the original handheld and the
 * color one in two platform fields, and a collection that lists both of them
 * has to ask for both in one request.
 */
export const GAME_BOY_COLLECTION_SLUG = 'game-boy-games'

export const GAME_BOY_UPSTREAM_PLATFORM = 'Game Boy,Game Boy Color'

export const gameBoyCollection: CollectionRouteConfig = {
  routePath: `/en/${GAME_BOY_COLLECTION_SLUG}`,
  platform: GAME_BOY_UPSTREAM_PLATFORM,
  title: 'Play Game Boy Games Online Free | No Download | POKOPIE',
  description:
    'Play Game Boy and Game Boy Color games online in your browser. Browse 8-bit action, RPG, puzzle, and adventure classics with no separate emulator download.',
  schemaName: 'Play Game Boy Games Online',
  breadcrumbName: 'Game Boy Games',
  page: {
    routePath: `/en/${GAME_BOY_COLLECTION_SLUG}`,
    heroTitle: 'Play Game Boy Games Online',
    heroDescription:
      'Play Game Boy and Game Boy Color games in the browser and go back to the 8-bit classics, from Pokémon and Kirby to Tetris DX and Mega Man.',
    ctaLabel: 'Browse Game Boy Games',
    libraryTitle: 'Game Boy Game Library',
    libraryDescription:
      'Browse {total} Game Boy and Game Boy Color games currently listed in the POKOPIE catalog.',
    unavailableMessage: 'Game Boy games are temporarily unavailable. Please check back soon.',
    featuredLabel: 'Featured Game Boy games',
    coverAlt: 'Game Boy game cover',
    articleTitle: 'The Handheld Games That Still Work in a Browser',
    articleParagraphs: [
      'The original Game Boy drew everything in four shades of grey, and the Game Boy Color later gave the same pocket-sized machine a palette of its own. Both libraries are still worth a visit: this catalog holds platformers that fit into a coffee break, role-playing games that run for weeks, and puzzle games that ask more of you than the hardware suggests.',
      'This page gathers the Game Boy and Game Boy Color titles of the POKOPIE catalog in one place. Every entry opens on a page of its own with the cover, the language of the game, the controls that your device understands, and the games that people tend to pick next.',
      'Two things are worth checking before a long session: whether the title keeps a save, and whether the buttons you expect are mapped the way the game needs them. A short puzzle round is the easy way into the list, while a role-playing game deserves a tested save first.',
    ],
    benefits: [
      { icon: 'bolt', title: 'No install step', body: 'Open a supported Game Boy title and start it in the browser.' },
      { icon: 'grid', title: 'One handheld hub', body: 'Browse the Game Boy and Game Boy Color lists from a single page.' },
      { icon: 'gamepad', title: 'Built for short sessions', body: 'Pick up a puzzle or a platformer in the time a commute takes.' },
      { icon: 'monitor', title: 'Keyboard or touch', body: 'Many titles accept a keyboard, a gamepad, or the screen of a phone.' },
    ],
    genresTitle: 'Popular Game Boy Genres',
    genres: [
      { name: 'Action', description: 'Run, jump, and fight through short stages', icon: 'swords', matchTerms: ['Action'] },
      { name: 'RPG', description: 'Monster battles and long journeys', icon: 'wand', matchTerms: ['RPG', 'Role'] },
      { name: 'Puzzle', description: 'Puzzles, cards, and board games', icon: 'puzzle', matchTerms: ['Puzzle', 'Card', 'Cards'] },
      { name: 'Platform', description: 'Side-scrolling jumps and dodges', icon: 'platform', matchTerms: ['Platform', 'Platformer'] },
      { name: 'Adventure', description: 'Quests with maps and secrets', icon: 'compass', matchTerms: ['Adventure'] },
      { name: 'Sports', description: 'Arcade-style matches and races', icon: 'ball', matchTerms: ['Sports', 'Sport'] },
    ],
    faqs: [
      {
        question: 'Can I play Game Boy games online without downloading an emulator?',
        answer:
          'Yes. The Game Boy and Game Boy Color titles listed on POKOPIE open from their own game pages in a modern browser, so there is no emulator to set up first.',
      },
      {
        question: 'What is the difference between the Game Boy and the Game Boy Color games?',
        answer:
          'The Game Boy Color titles add color and more memory to the same hardware, so they carry richer graphics and longer soundtracks. Both families are listed here, because they share the same eight buttons.',
      },
      {
        question: 'Do these games work on a phone?',
        answer:
          'Many of them do, since the small screen and the few buttons suit a touch player. Others expect a keyboard or a gamepad, so read the device note on the game page before you start.',
      },
      {
        question: 'Can I save my progress in a Game Boy game?',
        answer:
          'It depends on the title. Some games save on their own, some keep only the current session, and the browser player may offer a separate quick save. Test saving and loading before you start a long game.',
      },
    ],
  },
}

const gameBoyCopy: Partial<Record<Locale, PlatformCollectionPageCopy>> = {
  de,
  es,
  fr,
  it,
  ja,
  ko,
  pt,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
}

/**
 * Builds the Game Boy collection for one locale. Every locale carries its own
 * article, benefits, genres and questions, so no two pages of the site read
 * the same.
 */
export function getLocalizedGameBoyCollection(locale: Locale): CollectionRouteConfig {
  if (locale === 'en') {
    return gameBoyCollection
  }

  const copy = gameBoyCopy[locale]

  if (!copy) {
    return gameBoyCollection
  }

  const routePath = `/${locale}/${GAME_BOY_COLLECTION_SLUG}`

  return {
    ...gameBoyCollection,
    breadcrumbName: copy.breadcrumbName,
    description: copy.description,
    routePath,
    schemaName: copy.schemaName,
    title: copy.title,
    page: {
      ...gameBoyCollection.page,
      ...copy,
      routePath,
    },
  }
}
