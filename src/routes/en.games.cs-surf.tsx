import { createFileRoute } from '@tanstack/react-router'

import { ExternalBrowserGamePage } from '#/components/external-browser-game-page'
import { buildExternalBrowserGameHead } from '#/lib/external-browser-game-seo'
import { getFeaturedBrowserGame } from '#/lib/featured-browser-games/server'
import { getSeoOrigin } from '#/lib/seo'

export const Route = createFileRoute('/en/games/cs-surf')({
  loader: async () => ({
    game: await getFeaturedBrowserGame({ data: { id: 'csSurf' } }),
    origin: await getSeoOrigin(),
  }),
  head: ({ loaderData }) =>
    loaderData?.game
      ? buildExternalBrowserGameHead(loaderData.game, loaderData.origin)
      : {},
  component: CsSurfPage,
})

function CsSurfPage() {
  const { game } = Route.useLoaderData()

  return <ExternalBrowserGamePage game={game} relatedGames={[
    { title: 'Freedoom Online', description: 'Play a complete free Doom-engine-compatible campaign inside POKOPIE.', href: '/en/games/freedoom-online' },
    { title: 'Quake Online', description: 'Launch a free Quake-engine campaign through the verified external player.', href: '/en/games/quake-online' },
    { title: 'Quake for Nintendo 64', description: 'Explore the separate console conversion already in the POKOPIE catalog.', href: '/en/games/quake-n64-1998' },
  ]} />
}
