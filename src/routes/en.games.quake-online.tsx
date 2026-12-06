import { createFileRoute } from '@tanstack/react-router'

import { ExternalBrowserGamePage } from '#/components/external-browser-game-page'
import { buildExternalBrowserGameHead } from '#/lib/external-browser-game-seo'
import { getFeaturedBrowserGame } from '#/lib/featured-browser-games/server'
import { getSeoOrigin } from '#/lib/seo'

export const Route = createFileRoute('/en/games/quake-online')({
  loader: async () => ({
    game: await getFeaturedBrowserGame({ data: { id: 'quakeOnline' } }),
    origin: await getSeoOrigin(),
  }),
  head: ({ loaderData }) =>
    loaderData?.game
      ? buildExternalBrowserGameHead(loaderData.game, loaderData.origin)
      : {},
  component: QuakeOnlinePage,
})

function QuakeOnlinePage() {
  const { game } = Route.useLoaderData()

  return <ExternalBrowserGamePage game={game} relatedGames={[
    { title: 'Freedoom Online', description: 'Play a complete free Doom-engine-compatible campaign inside POKOPIE.', href: '/en/games/freedoom-online' },
    { title: 'Quake for Nintendo 64', description: 'See the distinct 1998 N64 conversion in the POKOPIE catalog.', href: '/en/games/quake-n64-1998' },
    { title: 'CS Surf Online', description: 'Practice Source-style surf movement in a creator-hosted browser beta.', href: '/en/games/cs-surf' },
  ]} />
}
