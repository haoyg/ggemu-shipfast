import { GameCollectionPage } from '#/components/game-collection-page'
import type { Locale, PublicGame } from '#/lib/ggemu'
import type { CollectionRouteConfig } from '#/lib/collections/types'

export function PlatformGamesPage({
  collection,
  games,
  locale = 'en',
  page = 1,
  pages = 1,
  total,
}: {
  collection: CollectionRouteConfig
  games: Array<PublicGame>
  locale?: Locale
  page?: number
  pages?: number
  total: number
}) {
  const relatedGuide = locale === 'en' ? getRelatedGuide(collection.platform) : undefined
  const secondaryCta = locale === 'zh-CN' && collection.platform === 'Famicom' && page === 1
    ? { href: '/zh-CN/games/contra-nes-1988', label: '玩魂斗罗（NES 版）' }
    : collection.page.secondaryCta

  return (
    <GameCollectionPage
      config={{ ...collection.page, relatedGuide, secondaryCta }}
      games={games}
      locale={locale}
      page={page}
      pages={pages}
      total={total}
    />
  )
}

export function getRelatedGuide(platform: string) {
  if (platform === 'Game Boy,Game Boy Color') {
    return {
      href: '/en/guides/game-boy-browser-guide',
      label: 'Read: Game Boy Games in Your Browser',
      description: 'See what the two handhelds changed, how the controls map, and what to test before a long Game Boy adventure.',
    }
  }

  if (platform === 'Famicom' || platform === 'Super Famicom') {
    return {
      href: '/en/guides/nes-vs-snes-games',
      label: 'Read: NES vs SNES Games',
      description: 'Compare controller layouts, game design, and which library fits the kind of session you want.',
    }
  }

  if (platform === 'Game Boy Advance') {
    return {
      href: '/en/guides/retro-platform-comparison',
      label: 'Read: Retro Platform Comparison',
      description: 'See how GBA sessions and controls compare with home-console classics.',
    }
  }

  if (platform === 'Nintendo 64') {
    return {
      href: '/en/guides/retro-game-controller-guide',
      label: 'Read: Retro Game Controller Guide',
      description: 'Learn why a gamepad and analog controls matter for many Nintendo 64 titles.',
    }
  }

  if (platform === 'Genesis') {
    return {
      href: '/en/guides/browser-retro-gaming-guide',
      label: 'Read: Browser Retro Gaming Guide',
      description: 'Get practical browser, keyboard, and gamepad setup advice before starting a classic session.',
    }
  }

  return undefined
}
