const localVectorCovers: Record<string, string> = {
  'https://pokopie.com/game-covers/commandos-dos-1998.svg':
    'https://pokopie.com/game-covers/commandos-dos-1998.png',
  'https://pokopie.com/game-covers/contra-nes-1988.svg':
    'https://pokopie.com/game-covers/contra-nes-1988.png',
  'https://pokopie.com/game-covers/geometry-dash-advance-gba-2025.svg':
    'https://pokopie.com/game-covers/geometry-dash-advance-gba-2025.png',
  'https://pokopie.com/game-covers/double-dragon-ii.svg':
    'https://pokopie.com/game-covers/double-dragon-ii.png',
  'https://pokopie.com/game-covers/lilo-stitch.svg':
    'https://pokopie.com/game-covers/lilo-stitch.png',
  'https://pokopie.com/game-covers/super-mario-bros.svg':
    'https://pokopie.com/game-covers/super-mario-bros.png',
  'https://pokopie.com/game-covers/taiko-web.svg':
    'https://pokopie.com/game-covers/taiko-web.png',
}

/**
 * Social platforms and search engines cannot render SVG images, so the local
 * vector covers are swapped for their PNG raster whenever a cover is used as
 * a social card image or as a schema.org image. Every other cover is kept.
 */
export function getSocialImageUrl(coverUrl?: string | null) {
  const url = coverUrl?.trim()

  if (!url) {
    return undefined
  }

  return localVectorCovers[url] ?? url
}
