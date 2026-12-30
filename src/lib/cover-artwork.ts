const CURATED_COVER_BASE_URL = 'https://pokopie.com/box-art/'

type CuratedCover = {
  /** The Libretro platform folder that holds the box art. */
  folder: string
  /** The file name of the box art inside the folder. */
  file: string
}

/**
 * Real box art for the games that carry most of the traffic.
 *
 * The upstream catalog serves AI drawn covers, and the artwork of a third of
 * the catalog garbles the logo of the game it is supposed to show. For the
 * games that visitors look for most, the card shows the scan of the printed
 * box that the Libretro thumbnail archive holds.
 *
 * The scans are copied into `public/box-art` as WebP files of at most 512
 * pixels wide. The archive serves a scan of 165 to 840 kilobytes, and a page
 * of games would have to download one of those per card. The folder and the
 * file name below record the scan that every cover comes from.
 */
export const CURATED_COVER_BY_SLUG = {
  'battle-city-nes-1985': {
    folder: 'Nintendo - Nintendo Entertainment System',
    file: 'Battle City (Japan).png',
  },
  'donkey-kong-nes-1983': {
    folder: 'Nintendo - Nintendo Entertainment System',
    file: 'Donkey Kong (Japan) (En).png',
  },
  'gals-panic-arcade': {
    folder: 'FBNeo - Arcade Games',
    file: 'Gals Panic (Unprotected).png',
  },
  'paperboy-n64-1999': {
    folder: 'Nintendo - Nintendo 64',
    file: 'Paperboy (USA).png',
  },
  'tekken-ps1-1995': {
    folder: 'Sony - PlayStation',
    file: 'Tekken (USA).png',
  },
  'the-king-of-fighters-97-arcade-1997': {
    folder: 'FBNeo - Arcade Games',
    file: 'The King of Fighters \'97 (Korean release).png',
  },
  'theme-hospital-dos-1997': {
    folder: 'DOS',
    file: 'Theme Hospital.png',
  },
  'three-wonders-arcade-1991': {
    folder: 'FBNeo - Arcade Games',
    file: 'Three Wonders (USA 910520).png',
  },
  'grand-theft-auto-2-ps1-1999': {
    folder: 'Sony - PlayStation',
    file: 'Grand Theft Auto 2 (USA).png',
  },
  'grand-theft-auto-ps1-1997': {
    folder: 'Sony - PlayStation',
    file: 'Grand Theft Auto (USA).png',
  },
  'initial-d-another-stage-gba-2003': {
    folder: 'Nintendo - Nintendo Game Boy Advance',
    file: 'Initial D - Another Stage (Japan).png',
  },
  'tekken-3-ps1-1997': {
    folder: 'Sony - PlayStation',
    file: 'Tekken 3 (USA).png',
  },
  'need-for-speed-most-wanted-nds-2005': {
    folder: 'Nintendo - Nintendo DS',
    file: 'Need for Speed - Most Wanted (USA).png',
  },
  'initial-d-ps1-1998': {
    folder: 'Sony - PlayStation',
    file: 'Initial D (Japan).png',
  },
  'grand-theft-auto-london-1969-ps1-1999': {
    folder: 'Sony - PlayStation',
    file: 'Grand Theft Auto - London 1969 (Europe) (En,Fr,De,It).png',
  },
  'pepsiman-ps1-1999': {
    folder: 'Sony - PlayStation',
    file: 'Pepsiman (Japan).png',
  },
  'crash-bandicoot-ps1-1996': {
    folder: 'Sony - PlayStation',
    file: 'Crash Bandicoot (USA).png',
  },
  'fifa-2000-major-league-soccer-ps1-1999': {
    folder: 'Sony - PlayStation',
    file: 'FIFA 2000 - Major League Soccer (USA) (En,De,Es,Nl,Sv).png',
  },
  'double-dragon-advance-gba-2003': {
    folder: 'Nintendo - Nintendo Game Boy Advance',
    file: 'Double Dragon Advance (USA).png',
  },
  'spider-man-ps1-2000': {
    folder: 'Sony - PlayStation',
    file: 'Spider-Man (USA).png',
  },
  'jojo-s-bizarre-adventure-ps1-1998': {
    folder: 'Sony - PlayStation',
    file: 'JoJo\'s Bizarre Adventure (USA).png',
  },
  'naruto-shippuden-ninja-council-4-nds-2009': {
    folder: 'Nintendo - Nintendo DS',
    file: 'Naruto Shippuden - Ninja Council 4 (USA) (En,Fr,Es).png',
  },
  'resident-evil-3-nemesis-ps1-1999': {
    folder: 'Sony - PlayStation',
    file: 'Resident Evil 3 - Nemesis (Europe).png',
  },
  'kirby-squeak-squad-nds-2006': {
    folder: 'Nintendo - Nintendo DS',
    file: 'Kirby - Squeak Squad (USA).png',
  },
  'international-superstar-soccer-snes-1995': {
    folder: 'Nintendo - Super Nintendo Entertainment System',
    file: 'International Superstar Soccer (USA).png',
  },
  'maplestory-ds-nds-2010': {
    folder: 'Nintendo - Nintendo DS',
    file: 'MapleStory DS (Japan).png',
  },
  'king-of-fighters-ex-2-the-howling-blood-gba-2003': {
    folder: 'Nintendo - Nintendo Game Boy Advance',
    file: 'King of Fighters EX 2, The - Howling Blood (USA).png',
  },
  'need-for-speed-underground-2-nds-2005': {
    folder: 'Nintendo - Nintendo DS',
    file: 'Need for Speed - Underground 2 (USA) (En,Fr,De,Es,It).png',
  },
  'max-payne-advance-gba-2003': {
    folder: 'Nintendo - Nintendo Game Boy Advance',
    file: 'Max Payne Advance (Europe) (En,Fr,De).png',
  },
  'streets-of-rage-genesis-1991': {
    folder: 'Sega - Mega Drive - Genesis',
    file: 'Streets of Rage (World) (En,Ja).png',
  },
  'metal-slug-7-nds-2008': {
    folder: 'Nintendo - Nintendo DS',
    file: 'Metal Slug 7 (USA).png',
  },
  'contra-iii-the-alien-wars-snes-1992': {
    folder: 'Nintendo - Super Nintendo Entertainment System',
    file: 'Contra III - The Alien Wars (USA).png',
  },
  'cooking-mama-nds-2006': {
    folder: 'Nintendo - Nintendo DS',
    file: 'Cooking Mama (USA).png',
  },
  'disney-s-tarzan-ps1-1999': {
    folder: 'Sony - PlayStation',
    file: 'Disney\'s Tarzan (USA).png',
  },
  'naruto-saikyou-ninja-daikesshuu-2-gba-2003': {
    folder: 'Nintendo - Nintendo Game Boy Advance',
    file: 'Naruto - Saikyou Ninja Daikesshuu 2 (Japan).png',
  },
  'final-fight-3-snes-1992': {
    folder: 'Nintendo - Super Nintendo Entertainment System',
    file: 'Final Fight 3 (USA).png',
  },
  'ghost-chaser-densei-snes-1994': {
    folder: 'Nintendo - Super Nintendo Entertainment System',
    file: 'Ghost Chaser Densei (Japan).png',
  },
  'need-for-speed-prostreet-nds-2007': {
    folder: 'Nintendo - Nintendo DS',
    file: 'Need for Speed - ProStreet (USA) (En,Fr,De,Es,It).png',
  },
  'dragon-ball-z-supersonic-warriors-gba-2004': {
    folder: 'Nintendo - Nintendo Game Boy Advance',
    file: 'Dragon Ball Z - Supersonic Warriors (USA).png',
  },
  'streets-of-rage-3-genesis-1994': {
    folder: 'Sega - Mega Drive - Genesis',
    file: 'Streets of Rage 3 (USA).png',
  },
  'contra-hard-corps-genesis-1994': {
    folder: 'Sega - Mega Drive - Genesis',
    file: 'Contra - Hard Corps (USA) (Mega Drive Mini, Genesis Mini).png',
  },
  'saiyuki-journey-west-ps1-1999': {
    folder: 'Sony - PlayStation',
    file: 'Saiyuki - Journey West (USA).png',
  },
  'bomberman-tournament-gba-2001': {
    folder: 'Nintendo - Nintendo Game Boy Advance',
    file: 'Bomberman Tournament (USA, Europe).png',
  },
  'urban-strike-genesis-1994': {
    folder: 'Sega - Mega Drive - Genesis',
    file: 'Urban Strike (USA, Europe).png',
  },
  'aladdin-snes-1993': {
    folder: 'Nintendo - Super Nintendo Entertainment System',
    file: 'Aladdin (USA).png',
  },
  'monopoly-genesis-1992': {
    folder: 'Sega - Mega Drive - Genesis',
    file: 'Monopoly (USA).png',
  },
  'tomb-raider-dos-1996': {
    folder: 'DOS',
    file: 'Tomb Raider.png',
  },
} as const satisfies Record<string, CuratedCover>

/**
 * Returns the cover of a curated game, or undefined for every other game.
 */
export function getCuratedCover(urlSlug: string | undefined) {
  const slug = urlSlug?.trim() as keyof typeof CURATED_COVER_BY_SLUG | undefined
  const cover = slug ? CURATED_COVER_BY_SLUG[slug] : undefined

  if (!cover) {
    return undefined
  }

  return `${CURATED_COVER_BASE_URL}${slug}.webp`
}
