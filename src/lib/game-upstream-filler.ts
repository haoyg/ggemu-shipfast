// The upstream closes many records with the same paragraph about identifying
// what the game asks of the player. It says nothing about the game, so it
// never reaches a page.
export const upstreamFillerMarker = 'Start each session by identifying what the game'

export function stripUpstreamFiller(value: string | undefined) {
  if (!value) return ''

  const marker = value.indexOf(upstreamFillerMarker)

  return marker < 0 ? value : value.slice(0, marker)
}
