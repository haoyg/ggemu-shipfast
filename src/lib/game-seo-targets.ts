import type { Locale, PublicGame } from '#/lib/ggemu'
import { getClassicGameDescription } from '#/lib/classic-game-descriptions'
import { getLocaleGameDescription, getLocaleGameDescriptionRouteIds } from '#/lib/game-locale-descriptions'
import { getGameLocaleBodyMetaDescription } from '#/lib/game-locale-body-descriptions'
import { getReviewedChineseGameName } from '#/lib/game-name-aliases'
import { getCanonicalGameRouteId } from '#/lib/game-route-id'

const contraTargetSlug = 'contra-nes-1988'
const geometryDashAdvanceTargetSlug = 'geometry-dash-advance-gba-2025'
const murdokuTargetSlug = 'murdoku-html5-2026'
const onetMasterTargetSlug = 'onet-master-html5'
const pokemonEmeraldTargetSlug = 'pokemon-emerald-gba-2004'
const shonenJumpOnePieceTargetSlug = 'shonen-jump-s-one-piece-gba-2005'
const taikoWebTargetSlug = 'taiko-no-tatsujin-taiko-web-html5-2011'

const searchOnlyGameSeoBySlug = {
  'pixeltris-html5-2026': {
    heading: 'Play Pixeltris Online',
    title: 'Pixeltris Online - Play the HTML5 Puzzle Game | POKOPIE',
    description:
      'Play Pixeltris online in your browser. Stack pixel blocks, clear lines and learn the controls. Free to play with no download required.',
    keywords:
      'Pixeltris, Pixeltris online, Pixel Tris, play Pixeltris, HTML5 puzzle game',
  },
} as const

const targetedGameSeoBySlug = {
  'age-of-empires-ii-dos-1999': {
    heading: 'Play Age of Empires II Online',
    title: 'Play Age of Empires II Online | Real-Time Strategy | POKOPIE',
    description:
      'Play Age of Empires II online in your browser with no download. Lead an empire from the Dark Age to the Imperial Age, gather resources and outplay rivals.',
    keywords:
      'Age of Empires II online, AoE2 online, play Age of Empires 2, Age of Empires 2 browser game, real-time strategy game, DOS strategy game',
  },
  'vice-city-html5-2002': {
    heading: 'Play GTA: Vice City Online',
    title: 'GTA: Vice City Online Free | Grand Theft Auto Vice City | POKOPIE',
    description:
      'Play GTA: Vice City online free in your browser with no download. Drive the 1980s Miami city, take missions, dodge the police and switch between cars.',
    keywords:
      'GTA Vice City, GTA: Vice City online, play GTA Vice City, Vice City online, Grand Theft Auto Vice City, GTA VC, GTA Vice City browser game',
  },
  'plants-vs-zombies-hybrid-html5-2024': {
    heading: 'Play Plants vs. Zombies Hybrid Edition Online',
    title: 'Plants vs. Zombies Hybrid Edition Online | PvZ Hybrid | POKOPIE',
    description:
      'Play Plants vs. Zombies Hybrid Edition online in your browser with no download. Fuse two or more plants into hybrids, collect sun and hold the lawn.',
    keywords:
      'Plants vs. Zombies Hybrid, PvZ Hybrid, Plants vs Zombies Hybrid Edition, PvZ Hybrid Edition, play PvZ Hybrid, plant defence browser game',
  },
  'neighbours-from-hell-flash-2003': {
    heading: 'Play Neighbours from Hell Online',
    title: 'Play Neighbours from Hell Online | Puzzle Game | POKOPIE',
    description:
      'Play Neighbours from Hell online. Learn the 2003 prank puzzle game’s controls, watch the neighbour’s routine, set traps and avoid being caught.',
    keywords:
      'Neighbours from Hell online, play Neighbours from Hell, Neighbors from Hell game, prank puzzle game',
  },
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997': {
    heading: 'Play Crash Bandicoot 2: Cortex Strikes Back Online',
    title: 'Play Crash Bandicoot 2 Online | PS1 | POKOPIE',
    description:
      'Play Crash Bandicoot 2 online in your browser. Collect crystals, break crates, explore warp rooms and learn the controls for the original 1997 PS1 game.',
    keywords:
      'Crash Bandicoot 2 online, play Crash 2 online, Cortex Strikes Back online, Crash Bandicoot PS1 game',
  },
  'harry-potter-and-the-philosopher-s-stone-ps1-2001': {
    heading: 'Play Harry Potter and the Philosopher’s Stone Online',
    title: 'Harry Potter and the Philosopher’s Stone Online | PS1',
    description:
      'Play Harry Potter and the Philosopher’s Stone online. Explore Hogwarts, learn spells and check controls for the original 2001 PlayStation adventure.',
    keywords:
      'Harry Potter Philosopher’s Stone online, Sorcerer’s Stone PS1 online, play Harry Potter PS1, Hogwarts game',
  },
  'tenchu-2-birth-of-the-stealth-assassins-ps1-2000': {
    heading: 'Play Tenchu 2: Birth of the Stealth Assassins Online',
    title: 'Play Tenchu 2 Online | PS1 Stealth Game | POKOPIE',
    description:
      'Play Tenchu 2 online in your browser. Study guard routes, use stealth and items, and learn the controls for the 2000 PlayStation prequel.',
    keywords:
      'Tenchu 2 online, play Tenchu 2, Birth of the Stealth Assassins online, PS1 stealth game',
  },
  'super-mario-bros-the-lost-levels-enhanced-snes-1993': {
    heading: 'Play Super Mario Bros.: The Lost Levels Online',
    title: 'Play Super Mario Bros. The Lost Levels Online | POKOPIE',
    description:
      'Play Super Mario Bros.: The Lost Levels online in your browser. Learn the SNES controls, poison mushroom hazards, wind mechanics and beginner tips.',
    keywords:
      'Super Mario Bros The Lost Levels online, play Lost Levels online, Lost Levels online game, SNES Mario game',
  },
  'paperboy-n64-1999': {
    heading: 'Play Paperboy Online Free',
    title: 'Play Paperboy Online Free | Nintendo 64 | POKOPIE',
    description:
      'Play Paperboy online free in your browser. Deliver newspapers, avoid street hazards, learn the Nintendo 64 controls and improve your route score.',
    keywords:
      'Paperboy online, play Paperboy online, Paperboy online free, Paperboy game online free, Paperboy N64',
  },
  'pok-mon-heartgold-version-nds-2009': {
    heading: 'Play Pokémon HeartGold Online',
    title: 'Play Pokémon HeartGold Online | Nintendo DS | POKOPIE',
    description:
      'Play Pokémon HeartGold online in your browser. Explore Johto, choose a starter, learn the Nintendo DS controls and check browser save guidance before playing.',
    keywords:
      'Pokémon HeartGold online, Pokemon HeartGold game online, Pokemon Heart Gold online, play HeartGold online',
  },
  'donkey-kong-nes-1983': {
    heading: 'Play Donkey Kong Online',
    title: 'Play Donkey Kong Online | Classic NES Game | POKOPIE',
    description:
      'Play Donkey Kong online in your browser. Climb ladders, dodge barrels, use hammers and learn the controls for Nintendo’s classic NES arcade game.',
    keywords:
      'Donkey Kong play online, Donkey Kong online, play Donkey Kong NES, classic Donkey Kong game',
  },
  'tekken-ps1-1995': {
    heading: 'Play Tekken Online',
    title: 'Play Tekken Online | PlayStation Fighting Game | POKOPIE',
    description:
      'Play Tekken online in your browser. Choose a fighter, learn the PlayStation controls, practice basic attacks and start a match without a separate download.',
    keywords:
      'Tekken online, play Tekken online, unblocked Tekken, Tekken PS1, PlayStation fighting game',
  },
  'commandos-dos-1998': {
    heading: 'Play Commandos: Behind Enemy Lines Online',
    title: 'Play Commandos: Behind Enemy Lines Online | POKOPIE',
    description:
      'Play Commandos: Behind Enemy Lines online. Lead six specialists through stealth missions, study patrols and coordinate each move in this 1998 tactics game.',
    keywords:
      'play Commandos Behind Enemy Lines online, Commandos online, Commandos 1998, real-time tactics game, Pyro Studios',
  },
  'the-king-of-fighters-97-arcade-1997': {
    heading: "Play The King of Fighters '97 Online",
    title: "The King of Fighters '97 Online | Arcade Fighting Game",
    description:
      "Play The King of Fighters '97 online in your browser. Choose a three-fighter team, learn the Advanced and Extra systems, and check the arcade controls before starting.",
    keywords:
      "The King of Fighters 97 online, play KOF 97, KOF 97 arcade, SNK fighting game",
  },
  'lilo-stitch-trouble-in-paradise-ps1-2002': {
    heading: "Play Disney's Lilo & Stitch: Trouble in Paradise Online",
    title: "Lilo & Stitch: Trouble in Paradise Online | PS1 Game",
    description:
      "Play Disney's Lilo & Stitch: Trouble in Paradise online. Switch between Lilo and Stitch, explore island levels, and check the PlayStation controls before starting.",
    keywords:
      "Lilo and Stitch Trouble in Paradise online, play Lilo and Stitch PS1, Disney PlayStation game",
  },
  'prince-of-persia-the-sands-of-time-java-2003': {
    heading: 'Play Prince of Persia: The Sands of Time Online',
    title: 'Prince of Persia: The Sands of Time Online | Java Game',
    description:
      'Play Prince of Persia: The Sands of Time online. Explore the Java mobile adaptation, avoid traps, fight guards and check the keyboard controls before starting.',
    keywords:
      'Prince of Persia Sands of Time Java online, play Prince of Persia mobile game, Java platform game',
  },
  'gals-panic-arcade': {
    heading: 'Play Gals Panic Online',
    title: 'Gals Panic Online - Arcade Area-Capture Game | POKOPIE',
    description: 'Play Gals Panic online. Learn the arcade area-capture rules, draw lines to enclose territory, avoid enemies and check the browser player controls before starting.',
    keywords: 'Gals Panic, Gals Panic online, Kaneko arcade, area capture game',
  },
  'three-wonders-arcade-1991': {
    heading: 'Play Three Wonders Online',
    title: 'Three Wonders Online - Midnight Wanderers & More | POKOPIE',
    description: 'Explore Three Wonders in your browser: Midnight Wanderers, Chariot and Don’t Pull. Read the arcade controls and choose an action, shooter or puzzle game.',
    keywords: 'Three Wonders online, Midnight Wanderers online, Chariot arcade, Don’t Pull puzzle, Capcom arcade',
  },
  'pipi-and-bibis-other-1991': {
    heading: 'Play Pipi and Bibis Online',
    title: 'Pipi and Bibis Online - Whoopee!! Arcade Game | POKOPIE',
    description: 'Play Pipi and Bibis, also known as Whoopee!!, in your browser. Learn the bomb-planting objective, Shredder Beam controls and escape strategy.',
    keywords: 'Pipi and Bibis online, Pipi & Bibi’s, Whoopee arcade, Toaplan arcade game',
  },
  [contraTargetSlug]: {
    heading: 'Play Contra Game Online Free',
    title: 'Play Contra Game Online Free | NES Classic | POKOPIE',
    description:
      'Play Contra game online free in your browser. Start the classic NES run-and-gun game with keyboard or controller support and no separate emulator download.',
    keywords:
      'play contra game online free, Contra online, play Contra online, Contra NES game, free browser games',
  },
  [geometryDashAdvanceTargetSlug]: {
    heading: 'Play Geometry Dash Advance Online',
    title: 'Geometry Dash Advance Online | Play the GBA Demake',
    description:
      'Play Geometry Dash Advance online, the community GBA demake also known as Geometry Dash GBA. Check browser controls, practice mode, levels and version details.',
    keywords:
      'Geometry Dash Advance, Geometry Dash Advance online, Geometry Dash GBA, Geometry Dash Game Boy Advance, GD Advance, play Geometry Dash Advance, GBA demake',
  },
  [murdokuTargetSlug]: {
    heading: 'Play Murdoku Online Free',
    title: 'Play Murdoku Online Free — Murder Mystery Sudoku',
    description:
      'Play Murdoku online free in your browser. Place suspects at the crime scene, solve the Sudoku-style murder mystery, and reveal the killer. No download.',
    keywords:
      'murdoku online, play Murdoku online, Murdoku game, murder mystery Sudoku, free browser puzzle game',
  },
  [onetMasterTargetSlug]: {
    heading: 'Play Onet Master Online Free',
    title: 'Play Onet Master Online Free — Tile Matching Puzzle',
    description:
      'Play Onet Master online free in your browser. Match identical tiles, connect pairs with up to two turns, and clear the board. No download required.',
    keywords:
      'Onet Master, Onet Master online, play Onet Master, tile matching game, pair connect puzzle',
  },
  [pokemonEmeraldTargetSlug]: {
    heading: 'Play Pokémon Emerald Online – Game Boy Advance',
    title: 'Play Pokémon Emerald Online | GBA | POKOPIE',
    description:
      'Play Pokémon Emerald online in your browser. Explore Hoenn, challenge its Gym Leaders, encounter legendary Pokémon, and reach the Battle Frontier.',
    keywords:
      'Pokemon Emerald online, play Pokémon Emerald, Pokémon Emerald GBA, Hoenn game, Battle Frontier',
  },
  'pokemon-ruby-gba-2002': {
    heading: 'Play Pokémon Ruby Online',
    title: 'Play Pokémon Ruby Online | GBA Adventure | POKOPIE',
    description:
      'Play Pokémon Ruby online in your browser. Explore Hoenn, choose Treecko, Torchic or Mudkip, earn Gym Badges and challenge Team Magma.',
    keywords:
      'Pokémon Ruby online, play Pokémon Ruby, Pokémon Ruby GBA, Hoenn Pokémon game, Team Magma',
  },
  'pokemon-leafgreen-game-boy-advance-2004': {
    heading: 'Play Pokémon LeafGreen Online',
    title: 'Play Pokémon LeafGreen Online | GBA Kanto Adventure',
    description:
      'Play Pokémon LeafGreen online in your browser. Explore Kanto, collect Gym Badges, complete the Pokédex and confront Team Rocket.',
    keywords:
      'Pokémon LeafGreen online, play Pokémon LeafGreen, Pokémon LeafGreen GBA, Kanto Pokémon game',
  },
  'fire-emblem-the-blazing-blade-gba-2003': {
    heading: 'Play Fire Emblem: The Blazing Blade Online',
    title: 'Fire Emblem: The Blazing Blade Online | GBA | POKOPIE',
    description:
      'Play Fire Emblem: The Blazing Blade online. Lead Lyn, Eliwood and Hector through tactical GBA battles across the continent of Elibe.',
    keywords:
      'Fire Emblem The Blazing Blade online, play Fire Emblem GBA, Lyn Eliwood Hector, tactical RPG',
  },
  'professor-layton-and-the-curious-village-nds-2007': {
    heading: 'Play Professor Layton and the Curious Village Online',
    title: 'Professor Layton and the Curious Village Online | POKOPIE',
    description:
      'Play Professor Layton and the Curious Village online. Explore St. Mystere, solve logic puzzles and investigate the mystery of the Golden Apple.',
    keywords:
      'Professor Layton and the Curious Village online, play Professor Layton online, St Mystere puzzles, Golden Apple',
  },
  'theme-hospital-dos-1997': {
    heading: 'Play Theme Hospital Online',
    title: 'Play Theme Hospital Online | DOS Management Game',
    description:
      'Play Theme Hospital online in your browser. Build treatment rooms, hire staff, manage queues and run Bullfrog’s classic hospital simulation.',
    keywords:
      'Theme Hospital online, play Theme Hospital, Theme Hospital DOS, Bullfrog hospital game, management simulation',
  },
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005': {
    heading: 'Play Pokémon Mystery Dungeon: Red Rescue Team Online',
    title: 'Pokémon Mystery Dungeon: Red Rescue Team Online | GBA',
    description:
      'Play Pokémon Mystery Dungeon: Red Rescue Team online. Form a rescue team, accept jobs and explore turn-based dungeons on Game Boy Advance.',
    keywords:
      'Pokémon Mystery Dungeon Red Rescue Team online, play Red Rescue Team, Pokémon Mystery Dungeon GBA, rescue team game',
  },
  'jin-yong-qun-xia-zhuan-dos-1996': {
    heading: 'Play Heroes of Jin Yong Online',
    title: 'Play Heroes of Jin Yong Online | DOS Wuxia RPG',
    description:
      'Play Heroes of Jin Yong online in your browser. Explore its open-ended wuxia world, recruit companions and search for fourteen legendary books.',
    keywords:
      'Heroes of Jin Yong online, play Heroes of Jin Yong, Jin Yong DOS game, wuxia RPG, 金庸群侠传',
  },
  'xuan-yuan-sword-dos-1990': {
    heading: 'Play Xuan-Yuan Sword Online',
    title: 'Play Xuan-Yuan Sword Online | 1990 DOS RPG',
    description:
      'Play the original Xuan-Yuan Sword online. Explore Softstar and DOMO Studio’s 1990 DOS RPG inspired by Chinese mythology and fantasy.',
    keywords:
      'Xuan-Yuan Sword online, play Xuan-Yuan Sword, Xuan-Yuan Sword DOS, Softstar RPG, Chinese mythology game',
  },
  'mario-and-luigi-superstar-saga-gba-2003': {
    heading: 'Play Mario & Luigi: Superstar Saga Online',
    title: 'Mario & Luigi: Superstar Saga Online | GBA RPG',
    description:
      'Play Mario & Luigi: Superstar Saga online. Explore the Beanbean Kingdom, solve Bros. puzzles and use timed attacks in this Game Boy Advance RPG.',
    keywords:
      'Mario and Luigi Superstar Saga online, play Superstar Saga, Beanbean Kingdom, Mario GBA RPG',
  },
  'dad-n-me-flash-2005': {
    heading: 'Play Dad ’n Me Online',
    title: 'Play Dad ’n Me Online | Classic Newgrounds Brawler',
    description:
      'Play Dad ’n Me online in your browser. Use light and heavy attacks, learn combos and fight through Tom Fulp and Dan Paladin’s Flash brawler.',
    keywords:
      'Dad n Me online, play Dad n Me, Newgrounds brawler, Tom Fulp game, Dan Paladin game',
  },
  'chobits-atashi-dake-no-hito-game-boy-advance-2002': {
    heading: 'Play Chobits: Atashi Dake no Hito Online',
    title: 'Chobits: Atashi Dake no Hito Online | GBA Game',
    description:
      'Play Chobits: Atashi Dake no Hito online. Explore the Japan-only GBA story game built around conversations and Chi’s training activities.',
    keywords:
      'Chobits Atashi Dake no Hito online, Chobits GBA game, play Chobits online, Japanese GBA adventure',
  },
  'labrador-and-his-friends-nintendo-ds-2009': {
    heading: 'Play Nintendogs: Labrador & Friends Online',
    title: 'Nintendogs: Labrador & Friends Online | Nintendo DS',
    description:
      'Play Nintendogs: Labrador & Friends online. Care for a puppy, teach tricks and learn which Nintendo DS touch and microphone features may vary in a browser.',
    keywords:
      'Nintendogs Labrador and Friends online, play Nintendogs online, Nintendo DS dog game, Labrador and Friends',
  },
  'ghost-chaser-densei-snes-1994': {
    heading: 'Play Ghost Chaser Densei Online',
    title: 'Play Ghost Chaser Densei Online | Super Famicom',
    description:
      'Play Ghost Chaser Densei online. Choose a fighter, learn special moves and battle through Winkysoft and Banpresto’s 1994 beat ’em up.',
    keywords:
      'Ghost Chaser Densei online, play Ghost Chaser Densei, Denjin Makai SNES, Super Famicom beat em up',
  },
  '1944-cn-nes-1988': {
    heading: 'Play 1944 — Unofficial 1943 ROM Hack',
    title: 'Play 1944 Online | Unofficial 1943 NES ROM Hack',
    description:
      'Play the unofficial 1944 NES ROM hack online. Learn how this modified version relates to Capcom’s 1943: The Battle of Midway before starting.',
    keywords:
      '1944 NES hack, 1943 ROM hack, play 1944 online, unofficial NES shooter, 1943 Battle of Midway',
  },
  'pokemon-team-rocket-game-boy-advance-2000': {
    heading: 'Play Pokémon Team Rocket — Unofficial ROM Hack',
    title: 'Pokémon Team Rocket Online | Unofficial GBA ROM Hack',
    description:
      'Play this unofficial Pokémon Team Rocket ROM hack online. Learn why its exact creator, base game and release year must be verified from the loaded version.',
    keywords:
      'Pokémon Team Rocket ROM hack, play Pokémon Team Rocket online, unofficial Pokémon GBA game, Team Rocket hack',
  },
  'light-and-darkness-crystal-conflict-nes-2003': {
    heading: 'Play Final Fantasy IV — Unlicensed NES Demake',
    title: 'Final Fantasy IV Online | Unlicensed NES Demake',
    description:
      'Play the unlicensed Final Fantasy IV NES demake online. Read how this Nanjing-attributed 8-bit adaptation differs from the official Square RPG.',
    keywords:
      'Final Fantasy IV NES demake, Conflict of Light and Dark Crystals, unlicensed Famicom RPG, Nanjing game',
  },
  'saiyuki-tang-sanzang-nes-1996': {
    heading: 'Play Zui You Ji: Tang Sanzang Online',
    title: 'Zui You Ji: Tang Sanzang | Unlicensed NES RPG',
    description:
      'Play Zui You Ji: Tang Sanzang online. Learn about this unlicensed Chinese-language Famicom RPG without confusing it with licensed Saiyuki games.',
    keywords:
      'Zui You Ji Tang Sanzang online, 最游记之唐三藏, unlicensed Chinese NES RPG, Nanjing Famicom game',
  },
  'chinese-paladin-dos-1995': {
    heading: 'Play The Legend of Sword and Fairy Online',
    title: 'The Legend of Sword and Fairy Online | 1995 DOS RPG',
    description:
      'Play the original Legend of Sword and Fairy online. Follow Li Xiaoyao through Softstar’s 1995 Chinese fantasy RPG and check the DOS gameplay guide.',
    keywords:
      'Legend of Sword and Fairy online, Chinese Paladin DOS, play 仙劍奇俠傳, Li Xiaoyao game, Softstar RPG',
  },
  'xuan-yuan-sword-ii-dos-1994': {
    heading: 'Play Xuan-Yuan Sword II Online',
    title: 'Play Xuan-Yuan Sword II Online | 1994 DOS RPG',
    description:
      'Play Xuan-Yuan Sword II online. Explore Softstar’s 1994 DOS RPG, learn its elemental techniques and use the Lianyao Pot to capture and combine creatures.',
    keywords:
      'Xuan-Yuan Sword II online, play Xuan-Yuan Sword 2, Softstar DOS RPG, Lianyao Pot, 軒轅劍貳',
  },
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994': {
    heading: 'Play Flame Dragon Knights Online',
    title: 'Flame Dragon Knights Online | 1994 DOS Tactical RPG',
    description:
      'Play Flame Dragon Knights: Seal of the Evil God online. Plan movement, attack ranges and party development in Han Tang’s 1994 DOS tactical RPG.',
    keywords:
      'Flame Dragon Knights online, Seal of the Evil God, play 炎龍騎士團, DOS tactical RPG, Han Tang game',
  },
  'flame-dragon-knight-2-dos-1995': {
    heading: 'Play Flame Dragon Knights II Online',
    title: 'Flame Dragon Knights II Online | Golden Castle DOS RPG',
    description:
      'Play Flame Dragon Knights II: Legend of the Golden Castle online. Plan tactical battles and learn about its hidden items, shops and optional stages.',
    keywords:
      'Flame Dragon Knights II online, Legend of the Golden Castle, play 炎龍騎士團2, DOS tactical RPG',
  },
  'pokemon-firered-game-boy-advance-2004': {
    heading: 'Play Pokémon FireRed Online',
    title: 'Play Pokémon FireRed Online | GBA Kanto Adventure',
    description:
      'Play Pokémon FireRed online. Explore Kanto, choose a starter, collect eight Gym Badges and learn which original GBA link features may not work in a browser.',
    keywords:
      'Pokémon FireRed online, play Pokémon FireRed, Pokémon FireRed GBA, Kanto Pokémon game, FireRed browser game',
  },
  'maplestory-ds-nds-2010': {
    heading: 'Play MapleStory DS Online',
    title: 'Play MapleStory DS Online | Nintendo DS Action RPG',
    description:
      'Play MapleStory DS online. Follow four connected stories as a Warrior, Thief, Archer or Magician in Nexon and Nintendo’s standalone action RPG.',
    keywords:
      'MapleStory DS online, play MapleStory DS, Nintendo DS action RPG, MapleStory Warrior Thief Archer Magician',
  },
  'naruto-shippuden-ultimate-impact-psp-2011': {
    heading: 'Play Naruto Shippuden: Ultimate Ninja Impact Online',
    title: 'Naruto Shippuden: Ultimate Ninja Impact Online | PSP',
    description:
      'Play Naruto Shippuden: Ultimate Ninja Impact online. Fight large enemy groups, complete story missions and learn how the original PSP ad hoc co-op differs.',
    keywords:
      'Naruto Shippuden Ultimate Ninja Impact online, play Ultimate Ninja Impact, Naruto PSP game, CyberConnect2 Naruto',
  },
  'initial-d-another-stage-cn-gba-2002': {
    heading: 'Play Initial D: Another Stage — Chinese Translation',
    title: 'Initial D: Another Stage Online | Chinese GBA Translation',
    description:
      'Play the Chinese translation of Initial D: Another Stage online. Explore Sammy’s 2002 GBA racing RPG and its command-based mountain-pass battles.',
    keywords:
      'Initial D Another Stage online, Initial D GBA Chinese translation, play Initial D GBA, racing RPG',
  },
  '1942-cn-nes-1985': {
    heading: 'Play 1942 — Chinese NES Translation',
    title: 'Play 1942 Online | Chinese NES Translation',
    description: 'Play the Chinese translation of Capcom’s 1942 NES shooter online. Learn the controls, evasive loop and survival basics before starting.',
    keywords: '1942 NES online, 1942 Chinese translation, play 1942 online, Capcom vertical shooter',
  },
  '1943-the-battle-of-midway-cn-nes-1988': {
    heading: 'Play 1943: The Battle of Midway — Chinese Translation',
    title: '1943: The Battle of Midway Online | Chinese NES Translation',
    description: 'Play the Chinese translation of Capcom’s 1943 NES game online. Manage aircraft energy, collect upgrades and learn how it differs from the arcade version.',
    keywords: '1943 Battle of Midway online, 1943 NES Chinese translation, Capcom shooter, NES aircraft upgrades',
  },
  'double-dragon-ii-revenge-nes-1989': {
    heading: 'Play Double Dragon II — Chinese NES Translation',
    title: 'Double Dragon II Online | Chinese NES Translation',
    description: 'Play the Chinese translation of Double Dragon II: The Revenge online. Learn its direction-based attacks, movement and NES-specific stages.',
    keywords: 'Double Dragon II online, Double Dragon 2 Chinese translation, NES beat em up, Technos Japan',
  },
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988': {
    heading: 'Play Saint Seiya: Ougon Densetsu Kanketsu Hen',
    title: 'Saint Seiya Kanketsu Hen Online | Chinese NES Translation',
    description: 'Play the Chinese translation of Saint Seiya: Ougon Densetsu Kanketsu Hen. Battle through the Twelve Houses in TOSE and Bandai’s 1988 action RPG.',
    keywords: 'Saint Seiya Kanketsu Hen online, Saint Seiya NES Chinese translation, Ougon Densetsu, Twelve Houses game',
  },
  'satomi-hakkenden-cn-nes-1989': {
    heading: 'Play Satomi Hakkenden — Chinese NES Translation',
    title: 'Satomi Hakkenden Online | Chinese NES RPG Translation',
    description: 'Play the Chinese translation of Satomi Hakkenden online. Explore Alpha Denshi and SNK’s 1989 Famicom RPG based on the Japanese epic.',
    keywords: 'Satomi Hakkenden online, Chinese NES translation, Alpha Denshi RPG, SNK Famicom game',
  },
  'richman-2-dos-1993': {
    heading: 'Play Richman 2 Online',
    title: 'Play Richman 2 Online | 1993 DOS Board Game',
    description: 'Play Softstar’s Richman 2 in your browser. Roll the dice, buy properties and save cash for tolls and random events. Check the DOS controls before playing.',
    keywords: 'Richman 2 online, play Richman 2, 大富翁2, Softstar DOS board game, property game',
  },
  'rich-man-3-dos-1996': {
    heading: 'Play Richman 3 Online',
    title: 'Play Richman 3 Online | 1996 DOS Board Game',
    description: 'Play Softstar’s Richman 3 in your browser. Upgrade properties, time your card plays and keep cash for unexpected tolls. Check the DOS controls before you start.',
    keywords: 'Richman 3 online, play Richman 3, 大富翁3, Softstar DOS game, property board game',
  },
  'romance-of-the-three-kingdoms-iv-dos-1994': {
    heading: 'Play Romance of the Three Kingdoms IV Online',
    title: 'Romance of the Three Kingdoms IV Online | DOS Strategy',
    description: 'Play Romance of the Three Kingdoms IV: Wall of Fire online. Govern cities, manage officers, conduct diplomacy and command tactical battles.',
    keywords: 'Romance of the Three Kingdoms IV online, Wall of Fire DOS, play RTK 4, Koei strategy game',
  },
  'san-guo-qun-ying-zhuan-2-html5-1998': {
    heading: 'Play Heroes of the Three Kingdoms 2 Online',
    title: 'Heroes of the Three Kingdoms 2 Online | 1999 Strategy Game',
    description: 'Play Heroes of the Three Kingdoms 2 online. Manage cities and generals, build armies and command Odin Soft’s large real-time battles.',
    keywords: 'Heroes of the Three Kingdoms 2 online, 三國群英傳2, Odin Soft strategy game, Three Kingdoms browser game',
  },
  'sanguosha-html5-2011': {
    heading: 'Play Sanguosha Online in Your Browser',
    title: 'Play Sanguosha Online | Three Kingdoms Card Game',
    description: 'Play a browser version of Sanguosha. Learn the hidden roles, character abilities and card timing, and verify which rules this HTML5 build includes.',
    keywords: 'Sanguosha online, play Sanguosha, 三国杀 browser game, Three Kingdoms card game, hidden role game',
  },
  'the-killing-blade-arcade-1998': {
    heading: 'Play The Killing Blade Online',
    title: 'Play The Killing Blade Online | IGS Arcade Fighting Game',
    description: 'Play The Killing Blade online. Choose a fighter, learn spacing and special moves, and check the browser controls for IGS’s 1998 PGM arcade game.',
    keywords: 'The Killing Blade online, play Killing Blade, IGS fighting game, PGM arcade game',
  },
  'the-legend-of-sword-and-saber-arcade-2003': {
    heading: 'Play The Gladiator Online',
    title: 'Play The Gladiator Online | IGS PGM Arcade Beat ’Em Up',
    description: 'Play The Gladiator: Road of the Sword online. Choose a martial-arts fighter and battle through IGS’s 2003 PGM scrolling action game.',
    keywords: 'The Gladiator arcade online, Road of the Sword, IGS beat em up, PGM arcade game',
  },
  'metal-gear-2030-cn-gbc': {
    heading: 'Play Metal Gear 2030 — Unofficial Chinese GBC Version',
    title: 'Metal Gear 2030 Online | Unofficial Chinese GBC Game',
    description: 'Play the unofficial Chinese GBC game listed as Metal Gear 2030. Check its title screen and version before using a Metal Gear Solid or Ghost Babel guide.',
    keywords: 'Metal Gear 2030 online, Chinese Metal Gear GBC, unofficial Game Boy Color game, Ghost Babel translation',
  },
  'xian-jian-qi-xia-zhuan-gba-2001': {
    heading: 'Play The Legend of Sword and Fairy — Unofficial GBA Port',
    title: 'Legend of Sword and Fairy Online | Unofficial GBA Port',
    description: 'Play the unofficial GBA port of The Legend of Sword and Fairy. Learn how this fan adaptation differs from Softstar’s official DOS RPG.',
    keywords: 'Legend of Sword and Fairy GBA, unofficial 仙劍奇俠傳 port, Chinese GBA RPG, Li Xiaoyao game',
  },
  'naruto-rpg-cn-gba-2003': {
    heading: 'Play Naruto RPG: Uketsugareshi Hi no Ishi Online',
    title: 'Naruto RPG Online | Chinese GBA Translation V3',
    description: 'Play the Chinese V3 translation of Naruto RPG: Uketsugareshi Hi no Ishi, TOSE’s 2004 GBA role-playing game with turn-based ninja battles.',
    keywords: 'Naruto RPG GBA online, Uketsugareshi Hi no Ishi, Chinese Naruto translation, Naruto turn based RPG',
  },
  'yan-loong-story-flash-2008': {
    heading: 'Play Yan Loong Legend Online',
    title: 'Play Yan Loong Legend Online | Creetor Flash Game',
    description: 'Play Yan Loong Legend online. Fight through side-scrolling stages, build combos, gain experience and learn qigong skills in Creetor’s Flash action RPG.',
    keywords: 'Yan Loong Legend online, play Yan Loong Legend, Creetor Flash game, side scrolling action RPG',
  },
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009': {
    heading: 'Play Yan Loong Legend 2: 2nd Impact Online',
    title: 'Yan Loong Legend 2: 2nd Impact Online | Flash Game',
    description: 'Play Yan Loong Legend 2: 2nd Impact online. Build combos, level up and allocate ability points in Creetor’s side-scrolling Flash action game.',
    keywords: 'Yan Loong Legend 2 2nd Impact online, play Yan Loong Legend 2, Creetor Flash game, ability points',
  },
  'yanlong-chuanshuo-2-shuang-long-flash-2009': {
    heading: 'Play Yan Loong Legend 2: The Double Dragon Online',
    title: 'Yan Loong Legend 2: The Double Dragon Online | Co-op',
    description: 'Play Yan Loong Legend 2: The Double Dragon online. Use local two-player controls to fight through Creetor’s combo-driven Flash adventure together.',
    keywords: 'Yan Loong Legend 2 Double Dragon online, Yan Loong Legend co-op, two player Flash game, Creetor',
  },
  'yanlong-chuanshuo-3-chifeng-flash-2010': {
    heading: 'Play Yan Loong Legend 3: Phenix Online',
    title: 'Yan Loong Legend 3: Phenix Online | Flash Action Game',
    description: 'Play Yan Loong Legend 3: Phenix online. Try the Phenix character, power burst, vertical stages and expanded combat in Creetor’s Flash series.',
    keywords: 'Yan Loong Legend 3 Phenix online, play Yan Loong Legend 3, Creetor Flash game, Phenix character',
  },
  'yanlong-chuanshuo-3-shuang-yan-flash-2009': {
    heading: 'Play Yan Loong Legend 3: Double Swallow Online',
    title: 'Yan Loong Legend 3: Double Swallow Online | Flash Game',
    description: 'Play Yan Loong Legend 3: Double Swallow online. Use Pink Swallow, equipment and new super combos in this expanded Creetor Flash action game.',
    keywords: 'Yan Loong Legend 3 Double Swallow online, Pink Swallow, Creetor Flash game, Yan Loong Legend equipment',
  },
  'jin-yong-heroes-2-enhanced-flash-2006': {
    heading: 'Play Heroes of Jin Yong 2 — Enhanced Edition Online',
    title: 'Heroes of Jin Yong 2 Enhanced Edition Online | Flash RPG',
    description: 'Play Heroes of Jin Yong 2 Enhanced Edition online. Explore Guo Lei’s unofficial martial-arts Flash RPG, train skills and choose a faction route.',
    keywords: 'Heroes of Jin Yong 2 online, 金庸群侠传2加强版, Half a Bottle of Vinegar, Chinese Flash RPG',
  },
  'jin-yong-heroes-3-flash-2009': {
    heading: 'Play Heroes of Jin Yong 3 Online',
    title: 'Play Heroes of Jin Yong 3 Online | 2009 Flash RPG',
    description: 'Play Heroes of Jin Yong 3 online. Create a martial artist, join a school, train meridians and recruit companions in Guo Lei’s 2009 Flash RPG.',
    keywords: 'Heroes of Jin Yong 3 online, 金庸群侠传3, Chinese Flash RPG, Half a Bottle of Vinegar',
  },
  'magic-tower-flash-2000': {
    heading: 'Play Magic Tower 1.1 Online',
    title: 'Play Magic Tower 1.1 Online | 24-Floor Flash RPG',
    description: 'Play Magic Tower 1.1 online. Plan battles, preserve keys and manage fixed resources in Fat Mouse Studio’s expanded Chinese Flash strategy RPG.',
    keywords: 'Magic Tower 1.1 online, 24 floor Magic Tower, 胖老鼠魔塔, Chinese Flash strategy RPG',
  },
  'mahjong-academy-arcade-1989': {
    heading: 'Play Mahjong Academy Online',
    title: 'Play Mahjong Academy Online | Japanese Arcade Mahjong',
    description: 'Play Mahjong Academy online with arcade controls. Learn the basic riichi mahjong flow and check the title screen to identify the exact series entry.',
    keywords: 'Mahjong Academy online, Mahjong Gakuen arcade, Japanese riichi mahjong game, arcade mahjong',
  },
  'doudizhu-html5-2013': {
    heading: 'Play Dou Dizhu Online',
    title: 'Play Dou Dizhu Online | Fight the Landlord Card Game',
    description: 'Play Dou Dizhu online. Bid for the landlord role, combine cards and race to empty your hand in the classic three-player Chinese climbing game.',
    keywords: 'Dou Dizhu online, Fight the Landlord online, 斗地主 browser game, Chinese climbing card game',
  },
  'doudizhu-gcoin-html5-2013': {
    heading: 'Play Dou Dizhu — GCoin Edition Online',
    title: 'Dou Dizhu GCoin Edition Online | Fight the Landlord',
    description: 'Play the GCoin Edition of Dou Dizhu online. Bid, form legal card combinations and compete as the landlord or one of the two farmers.',
    keywords: 'Dou Dizhu GCoin online, Fight the Landlord browser game, 斗地主 GCoin, Chinese card game',
  },
  'hong-kong-mahjong-html5': {
    heading: 'Play Hong Kong Mahjong Online',
    title: 'Play Hong Kong Mahjong Online | Browser Tile Game',
    description: 'Play Hong Kong Mahjong online. Learn the draw-and-discard flow, build four groups and a pair, and check the browser game’s fan requirements.',
    keywords: 'Hong Kong Mahjong online, Cantonese mahjong game, play mahjong online, fan scoring',
  },
  'sichuan-mahjong-html5': {
    heading: 'Play Sichuan Mahjong: Xue Zhan Dao Di Online',
    title: 'Sichuan Mahjong Online | Xue Zhan Dao Di Rules',
    description: 'Play Sichuan Mahjong online. Clear a missing suit, learn the no-chow rule and continue after the first win in Xue Zhan Dao Di mode.',
    keywords: 'Sichuan Mahjong online, Xue Zhan Dao Di, blood battle mahjong, missing suit mahjong',
  },
  'taiwan-mahjong-16-tile-html5': {
    heading: 'Play Taiwanese Mahjong — 16 Tiles Online',
    title: 'Play Taiwanese Mahjong Online | 16-Tile Browser Game',
    description: 'Play Taiwanese 16-tile Mahjong online. Build five groups and a pair, learn the 17-tile winning structure and check the game’s tai scoring.',
    keywords: 'Taiwanese Mahjong online, 16 tile mahjong, Taiwan mahjong browser game, tai scoring',
  },
  'chinese-mahjong-html5': {
    heading: 'Play Chinese Mahjong Online',
    title: 'Play Chinese Mahjong Online | Browser Tile Game',
    description: 'Play Chinese Mahjong online. Learn the draw-and-discard flow, build four groups and a pair, and check which scoring rules the HTML5 game uses.',
    keywords: 'Chinese Mahjong online, play mahjong in browser, Chinese tile game, Mahjong Competition Rules',
  },
  'ra2web-html5-2026': {
    heading: 'Play RA2WEB in Your Browser',
    title: 'RA2WEB Online | Unofficial Browser Strategy Project',
    description: 'Open RA2WEB in your browser and check the setup requirements for this unofficial Red Alert 2-inspired project, including original game-file import.',
    keywords: 'RA2WEB online, Red Alert 2 browser project, unofficial RA2 web game, browser real time strategy',
  },
  'bfcm-2026-skate-html5-2026': {
    heading: 'Play BFCM 2026 Skate Online',
    title: 'BFCM 2026 Skate Online Free | Shopify Black Friday Game | POKOPIE',
    description:
      'Play BFCM 2026 Skate online free in your browser with no download. Shopify built this Black Friday game: skate the seaside park and land the tricks.',
    keywords:
      'BFCM 2026 Skate, BFCM Skate online, Shopify BFCM 2026, Black Friday skate game, play BFCM 2026 Skate online, bfcm shop skate game',
  },
  [shonenJumpOnePieceTargetSlug]: {
    heading: "Play Shonen Jump's One Piece Online",
    title: 'Play One Piece Online - Shonen Jump GBA Game | POKOPIE',
    description:
      "Play Shonen Jump's One Piece online in your browser. Guide Luffy through the 2005 GBA action game with keyboard or controller support and no download.",
    keywords:
      "play One Piece online, Shonen Jump's One Piece, One Piece GBA game, Luffy game online, anime action game",
  },
  [taikoWebTargetSlug]: {
    heading: 'Play Taiko Web Online',
    title: 'Taiko Web - Play Taiko no Tatsujin Online | POKOPIE',
    description:
      'Play Taiko Web online free in your browser. Hit red and blue drum notes to the beat, choose songs and difficulties, and check the keyboard controls before starting.',
    keywords:
      'Taiko Web, Taiko Web online, play Taiko Web, Taiko no Tatsujin online, browser rhythm game',
  },
  'grand-theft-auto-ps1-1997': {
    heading: 'Play Grand Theft Auto Online',
    title: 'Grand Theft Auto Online Free | Play GTA 1 Online | POKOPIE',
    description:
      'Play the original Grand Theft Auto online free in your browser. Steal cars in Liberty City, take missions and keep the wanted stars low. No download.',
    keywords:
      'Grand Theft Auto, Grand Theft Auto online, GTA 1, GTA 1 online, play GTA 1, Grand Theft Auto PS1 game',
  },
  'grand-theft-auto-2-ps1-1999': {
    heading: 'Play Grand Theft Auto 2 Online',
    title: 'Grand Theft Auto 2 Online Free | Play GTA 2 Online | POKOPIE',
    description:
      'Play Grand Theft Auto 2 online free in your browser. The top-down sequel set in Vice City, where you build a crew, protect your gang and switch weapons.',
    keywords:
      'Grand Theft Auto 2, GTA 2, GTA 2 online, play GTA 2, Grand Theft Auto 2 browser game, top-down GTA game',
  },
  'grand-theft-auto-london-1969-ps1-1999': {
    heading: 'Play Grand Theft Auto: London 1969 Online',
    title: 'GTA London 1969 Online Free | Play Grand Theft Auto | POKOPIE',
    description:
      'Play Grand Theft Auto: London 1969 online free in your browser. The first Grand Theft Auto of the series, set in 1969 London, with car theft missions.',
    keywords:
      'Grand Theft Auto London 1969, GTA London 1969 online, play GTA London, GTA 1 browser game, Grand Theft Auto 1969',
  },
  'grand-theft-auto-chinatown-wars-nds-2009': {
    heading: 'Play GTA: Chinatown Wars Online',
    title: 'GTA: Chinatown Wars Online Free | Nintendo DS | POKOPIE',
    description:
      'Play GTA: Chinatown Wars online free in your browser. The Nintendo DS entry of the series, set in Liberty City, with gang missions and open world errands.',
    keywords:
      'GTA Chinatown Wars, Grand Theft Auto Chinatown Wars online, play GTA Chinatown Wars, Chinatown Wars browser game',
  },
} as const

const localizedTaikoSeo = {
  'zh-CN': {
    heading: '太鼓 Web 在线玩',
    title: '太鼓 Web 在线玩｜太鼓达人网页版与按键说明｜POKOPIE',
    description: '在浏览器中游玩太鼓 Web（Taiko Web）。先选曲和难度，等音符到达判定线时，用 F/J 敲红色鼓面、D/K 敲蓝色鼓边。页面也说明如何切换曲目分类，以及无声、节拍不同步或按键没反应时该检查哪些设置。',
    keywords: '太鼓web，太鼓 Web 在线玩，太鼓达人网页版，Taiko Web，太鼓按键说明',
  },
  ja: {
    heading: '太鼓ウェブ（Taiko Web）をオンラインで遊ぶ',
    title: '太鼓ウェブ（Taiko Web）｜遊び方・操作方法｜POKOPIE',
    description: '太鼓ウェブ（Taiko Web）をブラウザーで遊ぼう。曲と難易度を選び、判定枠に合わせて赤い音符は F/J で面、青い音符は D/K で縁を打ちます。曲カテゴリの切り替え方や、音が出ないとき、音と譜面がずれるとき、キーが反応しないときの確認手順も紹介します。',
    keywords: '太鼓ウェブ, Taiko Web, 太鼓web, 太鼓ウェブ 遊び方, 太鼓ウェブ 操作方法',
  },
} as const

export function getGameSeoRouteIds() {
  return [
    ...Object.keys(searchOnlyGameSeoBySlug),
    ...Object.keys(targetedGameSeoBySlug),
    murdokuTargetSlug,
    'san-guo-qun-ying-zhuan-2-html5-1998',
    taikoWebTargetSlug,
  ]
}

export function getTargetedGameSeo(game: PublicGame, locale: Locale) {
  if (locale !== 'en') {
    if (locale === 'zh-CN' && normalizeGameSlug(game) === 'san-guo-qun-ying-zhuan-2-html5-1998') {
      return {
        heading: '三国群英传 2 在线玩',
        title: '三国群英传 2 在线玩｜网页版玩法与存档说明｜POKOPIE',
        description: '在浏览器中游玩《三国群英传 2》。先查看己方城池、武将和兵力，留足守军再安排部队出征；交战时观察兵种和阵形，选择使用武将技的时机。页面提供网页版入口、内政与行军说明，以及刷新页面前需要确认的存档事项。',
        keywords: '三国群英传2，三国群英传 2 在线玩，三国群英传2网页版，三國群英傳 II，三国策略游戏',
      }
    }
    if (normalizeGameSlug(game) === taikoWebTargetSlug && (locale === 'zh-CN' || locale === 'ja')) {
      return localizedTaikoSeo[locale]
    }
    return null
  }

  const slug = normalizeGameSlug(game)
  return targetedGameSeoBySlug[slug as keyof typeof targetedGameSeoBySlug] ?? null
}

const reviewedChineseMetaDescriptions: Partial<Record<string, string>> = {
  'double-dragon-ii-revenge-nes-1989': '在浏览器中游玩红白机《双截龙 II：复仇》。穿过横版关卡，练习左右攻击和跳跃招式，可先查看本页的按键、版本与设备说明。',
  'donkey-kong-nes-1983': '在浏览器中游玩红白机《大金刚》。操控马里奥攀爬梯子、跳过滚桶，向宝琳所在的平台前进。启动前可查看 NES 版本与街机原版的区别及按键说明。',
  'jackal-nes-1988': '红白机《赤色要塞》在线玩。驾驶吉普车深入敌方基地，用机枪和手榴弹开路，把救出的战俘送到撤离点。打开浏览器播放器前可先查看移动和攻击按键。',
  'life-force-nes-1988': '在浏览器中游玩红白机《沙罗曼蛇》（Life Force）。驾驶战机穿越横向和纵向卷轴关卡，拾取强化道具并挑战首领。页面提供版本介绍、操作说明与游玩入口。',
  'battle-city-nes-1985': '在浏览器中游玩红白机《坦克大战》（Battle City）。驾驶坦克穿过砖墙和障碍，拦截敌方坦克并保护基地。可先查看方向和射击按键，再进入游戏。',
  'super-mario-bros-nes-1985': '在浏览器中重温红白机《超级马里奥兄弟》。操控马里奥穿过水管、砖块和城堡，跳过敌人、收集金币和强化道具。从第一关开始练习跑动和起跳，遇到较宽的缺口时尝试助跑。页面提供 NES 版本介绍、方向、跳跃与加速按键、设备兼容说明和游玩入口；进入播放器后可先测试同时跑动和跳跃是否正常，再继续挑战后续世界。',
  'super-mario-64-n64-1996': '在浏览器中体验 N64《超级马里奥 64》。从城堡进入画中世界，探索 3D 关卡并收集力量之星。先查看模拟摇杆、镜头操作和设备兼容说明，再启动游戏。',
  'new-super-mario-bros-nds-2006': '在浏览器中游玩 NDS《新超级马里奥兄弟》。在横版关卡中踩踏敌人、寻找星星金币，使用巨大蘑菇等道具。启动前可查看按键和设备支持说明。',
  'pokemon-emerald-gba-2004': '在浏览器中体验 GBA《宝可梦 绿宝石》。从未白镇出发，捕捉并培养伙伴，挑战丰缘地区的道馆，处理固拉多与盖欧卡引发的事件，后期还可前往对战开拓区。详情页提供版本、游戏语言、方向与确认按键、设备兼容和存档说明；开始长篇冒险前，建议先测试播放器能否保存并读取进度，并确认清理浏览器数据是否会影响本地存档。',
  'pokemon-ruby-gba-2002': '在浏览器中体验 GBA《宝可梦 红宝石》。探索丰缘地区，捕捉并培养伙伴，挑战道馆并阻止熔岩队。进入游戏前可查看按键和存档提示。',
  'pokemon-leafgreen-game-boy-advance-2004': '在浏览器中体验 GBA《宝可梦 叶绿》。从真新镇出发，捕捉并培养伙伴、挑战关都道馆。页面介绍《叶绿》与《火红》的版本区别，以及浏览器操作和存档注意事项。',
  'theme-hospital-dos-1997': '在浏览器中体验 Bullfrog 的 DOS 经营游戏《主题医院》。规划诊室和走廊，雇用医生、护士及勤杂人员，治疗各种虚构怪病，同时维持声誉、现金流和设施运转。页面提供鼠标与键盘操作、版本信息、设备兼容提示和游玩入口；开始长期关卡前，建议先测试当前播放器的保存与读取功能，并从较小的诊疗区域逐步扩建。',
  'commandos-dos-1998': '在浏览器中体验 DOS《盟军敢死队：深入敌后》。利用小队成员各自的技能规划潜入路线，避开巡逻和视野范围。页面提供玩法、操作说明与游玩入口。',
  'three-wonders-arcade-1991': '在浏览器中游玩 Capcom 街机合集《三个奇迹》。从横版动作、飞行射击和推块解谜三种玩法中选一款，先看本页的选模式、投币和按键说明。',
  'the-king-of-fighters-97-arcade-1997': '《拳皇 97》街机版在线玩。挑选三名角色并安排出场顺序，在 Advanced 和 Extra 两种模式中选择适合自己的移动与能量机制，练习普通攻击、必杀技和队伍切换节奏。页面说明版本、投币、开始和对战按键，也可在进入播放器前核对键盘或手柄支持；首次对战时建议先测试各攻击键的布局，再开始完整比赛。',
  'contra-nes-1988': '在浏览器中游玩红白机《魂斗罗》。从丛林关卡出发，在横版战斗里边走边射击、拾取武器，再闯过视角不同的基地关卡。页面介绍 NES 版本、方向、跳跃和射击按键，也列出双人游玩前应确认的第二位玩家输入设置。打开播放器后可先在第一关测试斜向射击和跳跃响应，并确认当前键盘或手柄能够同时识别多个操作按键。',
  'pokemon-firered-game-boy-advance-2004': '在浏览器中体验 2004 年 GBA《宝可梦 火红》。从真新镇选择妙蛙种子、小火龙或杰尼龟，探索关都地区，培养队伍、挑战八座道馆并对抗火箭队，之后还可前往七之岛。详情页介绍版本特色、游戏语言、方向与确认按键、设备兼容和存档注意事项；开始长篇冒险前，建议先测试保存与读取功能，并确认浏览器数据清理是否影响本地进度。',
  'super-mario-bros-the-lost-levels-enhanced-snes-1993': '挑战《超级马里奥兄弟：失落的关卡》的 SNES 增强版。关卡包含毒蘑菇、隐藏砖块、强风、弹簧和要求精确起跳的地形，难度高于初代作品。页面说明增强版与日本原版的区别，并提供方向、跑动、跳跃等按键和设备兼容提示；打开浏览器播放器后，可先测试存档与读取，再逐段练习陌生路线，避免在隐藏障碍前高速起跳。',
  'vice-city-html5-2002': '在浏览器中游玩《GTA 罪恶都市》。驾驶汽车穿过 1980 年代风格的虚构城市，为各路势力完成任务、躲避警察追捕，并可切换汽车、船只和飞机继续行动。开始任务前可先查看方向、加速和手刹按键，并确认当前设备是否支持键盘或手柄操作。',
  'grand-theft-auto-ps1-1997': '在浏览器中游玩《侠盗猎车手》。这是系列初代作品：在自由城中偷车接活，逐个完成任务，同时留意通缉星带来的警察追捕。页面介绍 PS1 版本、操作按键与游玩入口。',
  'grand-theft-auto-2-ps1-1999': '在浏览器中游玩《侠盗猎车手 2》。俯视角续作，舞台是 Vice City：组建队伍、保护帮派，随着城市升温随时更换武器。页面介绍版本信息、按键说明与游玩入口。',
  'grand-theft-auto-london-1969-ps1-1999': '在浏览器中游玩《侠盗猎车手：伦敦 1969》。系列最早的开放世界作品，舞台是 1969 年的伦敦：偷车完成任务，先跑完伦敦的委托，再挑战前往郊外的长途运送。页面介绍版本、操作按键与游玩入口。',
  'grand-theft-auto-chinatown-wars-nds-2009': '在浏览器中游玩《侠盗猎车手：唐人街战争》。NDS 掌机作品，舞台是自由城：为各路帮派跑腿送信，在城市里自由驾驶。页面介绍版本信息、按键说明、设备兼容提示与游玩入口。',
  'mother-2-deluxe-snes-1994': '在浏览器中游玩 SNES《地球冒险2 豪华版》。这是一款以北美版 EarthBound 为基础制作的非官方扩展版，为经典回合制角色扮演游戏加入了新的场景、首领与难度选项，并不是任天堂的官方作品。目录中的平台与发行年份仍沿用 1994 年原版的信息，开始前请先核对标题画面确认版本与语言。',
  'animal-crossing-wild-world-nds-2005': '在浏览器中游玩 NDS《动物森友岛 欢迎光临》。在动物邻居的小村钓鱼、捉虫、采果，用赚到的铃铛还清房贷；村中按真实时间运行，鱼类和事件随季节变化。打开页面前可查看方向键、触控操作与设备兼容说明。',
  'double-dragon-v-the-shadow-falls-jaguar-1994': '在浏览器中游玩 Atari Jaguar《双截龙V 暗影之光》。这是一场一对一的擂台赛，练熟连招、格挡躲不开的攻击，再抓对手的破绽反击。启动前可查看攻击、跳跃与投币键的设置。',
  'from-tv-animation-slam-dunk-2-snes-1995': '在浏览器中游玩 SNES《从TV动画 灌篮高手2 - IH 预选完全版》。跟随动画设定，在高中篮球锦标赛中带队作战，十字键走位、传球投篮，并使用加速按钮跑短距离冲刺。开始前可查看按键与设备支持。',
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003': '在浏览器中游玩 WSC《圣斗士星矢 黄金魂篇 究极版》。改编自同名动画，青铜圣斗士在横版关卡挑战黄金圣斗士；角色各有体力与小宇宙槽，在杂兵身上蓄满再于首领战放出必杀技。开玩前可查看方向与攻击按键。',
  'spider-man-2-nds-2004': '在浏览器中游玩 NDS《漫威蜘蛛侠2》。在开放的马哈顿荡蛛丝穿行，处理主线任务之间的街头案件，用蛛网招式与闪避迎战恶人。启动前可查看触控与方向键的操作说明。',
  'tom-and-jerry-in-house-trap-ps1-2000': '在浏览器中游玩 PS1《猫和老鼠 捕鼠陷阱》。扮演小老鼠杰瑞在屋内奔跑，收集奶酪、爬上家具，并用陷阱拖住汤姆片刻。开始前可查看方向、跳跃与道具按键。',
  'age-of-empires-ii-dos-1999': '帝国时代2是 Ensemble Studios 于 1999 年推出的即时战略网页游戏。采集食物、木材、金币和石头，把文明从黑暗时代推进到帝王时代；早期侦察比早期军队更值钱，步兵、弓箭手、骑兵和攻城器械各有用武之地。页面提供浏览器免下载入口、玩法步骤、版本说明和常见问题。',
  'plants-vs-zombies-hybrid-html5-2024': '植物大战僵尸杂交版是 2024 年的浏览器改编塔防游戏。把两种以上原版植物合成杂交植物，收阳光、选卡片、点击草坪格子种下，抵挡新增的僵尸类型。页面提供免下载入口、玩法步骤、版本说明和常见问题。',
  'plants-vs-zombies-html5-2009': '植物大战僵尸是 PopCap Games 于 2009 年推出的塔防游戏。收集阳光换取植物，在草坪上种下向日葵、豌豆射手和坚果墙，挡住一波又一波走向房子的僵尸。页面提供免下载入口、玩法步骤、版本说明和常见问题。',
  'kartrider-html5-2026': '跑跑卡丁车是 2026 年的浏览器卡丁车竞速游戏。按住漂移键过弯、出弯松手加速，捡道具箱拿到导弹和护盾。目录标记该游戏仅支持电脑端，手机请前往官方页面。',
  'tarzan-chuan-tian-guan-2-arcade-1998': '泰山闯天关2是鈊象 1998 年的街机投注游戏，也就是水果机。选符号下注，开奖由随机数决定，命中组合才有倍率或奖励小游戏。页面提供玩法步骤、版本说明和常见问题。',
  'mahjong-denshi-kiban-html5-1981': '电子基盘是日商（Nichibutsu）的街机麻将游戏，也是最早把两人对局做成独立机台的作品之一。网页版沿用日本立直麻将规则：四组面子加一对雀牌和牌，可以吃、碰、杠和立直。',
  'xin-jian-xia-qing-yuan-html5-2001': '新剑侠情缘是西山居 2001 年的武侠动作角色扮演游戏，主角独孤剑在宋代闯荡。探索城镇与野外、和 NPC 对话接任务，在地图上实时挥剑战斗，管理血瓶与装备。',
  'jianxia-qingyuan-2-html5-2000': '剑侠情缘 - 贰是西山居 2000 年的武侠动作角色扮演游戏，主角南宫飞云。俯视角的江湖地图上实时挥剑，用内功心法压制对手，边打边采集药材维持血量和内力。',
  'chao-ji-dou-di-zhu-arcade-2007': '超级斗地主是 2007 年的三人斗地主网页游戏，一副 54 张牌，一名地主加两名农民。开局叫地主，地主拿三张底牌，用顺子、连对和炸弹抢先出完手牌。',
  'long-hu-bang-2-arcade-1996': '龙虎榜 2是鈊象 1996 年的中式街机投注游戏，走水果机加网格下注的路子。押龙、虎或各种图案，等灯号停下按赔率表结算。页面提供玩法步骤、版本说明和常见问题。',
  'warriors-of-fate-ii-arcade-1992': '在浏览器中游玩 Capcom 1992 年的街机清版动作游戏《吞食天地II 赤壁之战》。五名三国武将带着各自的兵器打穿九个关卡，从李典、夏侯惇一路打到吕布与曹操。页面提供版本说明，以及投币、开始、移动、攻击与跳跃的按键提示；打开播放器后可先核对标题画面与当前设备的输入支持。',
  'warriors-of-fate-ii-sanjiansheng-arcade-1993': '在浏览器中游玩《吞食天地II 三剑圣》。这是中国街机厅对 Capcom 1992 年原作的未授权改版：宝箱掉落带红光的圣剑与草薙剑，普通攻击附带剑气，难度大幅降低。开始前请核对标题画面与游戏内表记，确认自己打开的是改版而不是原作。',
  'tetris-dx-gb-1998': '在浏览器中游玩 GB《俄罗斯方块 DX》。旋转并左右移动落下的方块拼出整行，消行得分，速度会一轮比一轮快。开始前可先确认方向键与 A、B 键的设置。',
  'pokemon-gold-gbc-1999': '在浏览器中游玩 GBC《宝可梦 金》。在城都地区捕捉宝可梦、收集八枚道馆徽章后挑战四天王。队伍要搭配不同属性，道馆和宝可梦中心可以免费治疗。',
}

const reviewedTraditionalChineseMetaDescriptions: Partial<Record<string, string>> = {
  'contra-nes-1988': '在瀏覽器玩紅白機《魂斗羅》。一邊跳躍一邊射擊，穿越叢林與敵方基地，沿途撿拾武器道具。開玩前可查看移動、跳躍、射擊和雙人操作的按鍵說明。',
  'double-dragon-ii-revenge-nes-1989': '在瀏覽器玩紅白機《雙截龍 II：復仇》。闖過橫向捲軸關卡，熟悉向左、向右攻擊和跳躍招式。遊戲頁提供版本、按鍵和裝置相容資訊。',
  'donkey-kong-nes-1983': '在瀏覽器玩紅白機《大金剛》。操控瑪利歐爬梯子、跳過滾桶，往寶琳所在的平台前進。可先查看紅白機版與街機原版的關卡差異及操作方式。',
  'jackal-nes-1988': '紅白機《赤色要塞》線上玩。駕駛吉普車深入敵方基地，用機槍和手榴彈開路，救出戰俘後送往撤離點。進入遊戲前可先看移動和攻擊的按鍵。',
  'life-force-nes-1988': '在瀏覽器玩紅白機《沙羅曼蛇》（Life Force）。駕駛戰機穿越橫向與直向捲軸關卡，收集強化道具、挑戰頭目。頁面提供版本介紹、按鍵說明與遊玩入口。',
  'battle-city-nes-1985': '在瀏覽器玩紅白機《坦克大戰》（Battle City）。駕駛坦克穿過磚牆和障礙，攔截敵方坦克並守住基地。開玩前可先查看方向和射擊的按鍵。',
  'super-mario-bros-nes-1985': '在瀏覽器重溫紅白機《超級瑪利歐兄弟》。穿越水管、磚塊和城堡，跳過敵人並收集道具。先看跑步和跳躍的按鍵，再從遊戲頁啟動。',
  'super-mario-bros-the-lost-levels-enhanced-snes-1993': '挑戰《超級瑪利歐兄弟：失落的關卡》的超級任天堂強化版。留意毒蘑菇、隱藏磚塊和需要精準起跳的地形，開玩前可先查閱版本差異和操作說明。',
  'super-mario-64-n64-1996': '在瀏覽器體驗 N64《超級瑪利歐 64》。從城堡進入畫中世界，探索 3D 關卡並收集力量之星。啟動前可先查看類比搖桿、鏡頭控制和裝置相容性。',
  'new-super-mario-bros-nds-2006': '在瀏覽器玩 NDS《新超級瑪利歐兄弟》。在橫向捲軸關卡尋找星星金幣，使用巨大蘑菇等道具突破障礙。遊戲頁提供操作和裝置相容資訊。',
  'the-king-of-fighters-97-arcade-1997': '《拳皇 97》街機版線上玩。挑選三名角色組隊，安排出場順序並練習必殺技。遊戲頁提供瀏覽器入口、投幣及開始按鍵，以及裝置相容資訊。',
  'pokemon-emerald-gba-2004': '在瀏覽器體驗 GBA《寶可夢 綠寶石》。從未白鎮出發，探索豐緣地區、培育隊伍並挑戰道館。開玩前可查看按鍵和瀏覽器存檔注意事項。',
  'pokemon-ruby-gba-2002': '在瀏覽器體驗 GBA《寶可夢 紅寶石》。探索豐緣地區、捕捉並培育夥伴，挑戰道館並阻止熔岩隊。遊戲頁提供按鍵說明和存檔提醒。',
  'pokemon-leafgreen-game-boy-advance-2004': '在瀏覽器體驗 GBA《寶可夢 葉綠》。從真新鎮出發，組隊挑戰關都道館。頁面說明《葉綠》和《火紅》的版本差異，也提供操作和存檔提示。',
  'pokemon-firered-game-boy-advance-2004': '在瀏覽器體驗 GBA《寶可夢 火紅》。從真新鎮挑選初始夥伴，收集八枚道館徽章並對抗火箭隊。頁面提供瀏覽器遊玩入口、按鍵和存檔資訊。',
  'theme-hospital-dos-1997': '在瀏覽器體驗 Bullfrog 的 DOS 經營遊戲《主題醫院》。規劃診間、聘僱員工、治療虛構怪病並維持收支。開始前可先查看滑鼠操作及相容性提示。',
  'commandos-dos-1998': '在瀏覽器體驗 DOS《盟軍敢死隊：深入敵後》。運用隊員各自的技能規劃潛入路線，避開巡邏與敵人視線。遊戲頁提供玩法、操作說明和遊玩入口。',
  'three-wonders-arcade-1991': '在瀏覽器玩 Capcom 街機合集《三個奇蹟》。選擇橫向捲軸動作、飛行射擊或推方塊益智遊戲。開玩前可先查看模式選擇、投幣和操作按鍵。',
  'vice-city-html5-2002': '在瀏覽器玩《GTA 罪惡都市》。駕駛汽車穿過 1980 年代風格的虛構城市，為各路勢力完成任務、躲避警察追捕，也可切換汽車、船只與飛機繼續行動。開始任務前可先查看方向、加速與手煞車按鍵。',
  'grand-theft-auto-ps1-1997': '在瀏覽器玩《俠盜獵車手》。這是系列初代作品：在自由城偷車接活，逐個完成任務，同時留意通緝星帶來的警察追捕。頁面介紹 PS1 版本、操作按鍵與遊玩入口。',
  'grand-theft-auto-2-ps1-1999': '在瀏覽器玩《俠盜獵車手 2》。俯視角續作，舞台是 Vice City：組建隊伍、保護幫派，隨著城市升溫隨時更換武器。頁面介紹版本資訊、按鍵說明與遊玩入口。',
  'grand-theft-auto-london-1969-ps1-1999': '在瀏覽器玩《俠盜獵車手：倫敦 1969》。系列最早的開放世界作品，舞台是 1969 年的倫敦：偷車完成任務，先跑完倫敦的委託，再挑戰前往郊外的長途運送。頁面介紹版本、操作按鍵與遊玩入口。',
  'grand-theft-auto-chinatown-wars-nds-2009': '在瀏覽器玩《俠盜獵車手：唐人街戰爭》。NDS 掌機作品，舞台是自由城：為各路幫派跑腿送信，在城市裡自由駕駛。頁面介紹版本資訊、按鍵說明、裝置相容提示與遊玩入口。',
  'mother-2-deluxe-snes-1994': '在瀏覽器玩 SNES《地球冒險2 豪華版》。這是一款以北美版 EarthBound 為基礎製作的非官方擴充版，為經典回合制角色扮演遊戲加入了新的場景、首領與難度選項，並不是任天堂的官方作品。目錄中的平臺與發行年份仍沿用 1994 年原版的資訊，開始前請先核對標題畫面確認版本與語言。',
  'animal-crossing-wild-world-nds-2005': '在瀏覽器玩 NDS《動物森友島 歡迎光臨》。在動物邻居的小村釣魚、捉蟲、採果，用賺到的鈴鐺還清房貸；村中按真實時間運行，魚類與事件隨季節變化。開玩前可查看方向鍵、觸控操作與裝置相容資訊。',
  'double-dragon-v-the-shadow-falls-jaguar-1994': '在瀏覽器玩 Atari Jaguar《雙截龍V 暗影之光》。這是一場一對一的擂台賽，練熟連招、格擋躲不開的攻擊，再抓對手的破綻反擊。啟動前可查看攻擊、跳躍與投幣鍵的設定。',
  'from-tv-animation-slam-dunk-2-snes-1995': '在瀏覽器玩 SNES《從TV動畫 灌籃高手2 - IH 預選完全版》。跟隨動畫設定，在高中籃球錦標賽中帶隊作戰，十字鍵走位、傳球投籃，並用加速按鈕跑短距離衝刺。開始前可查看按鍵與裝置支援。',
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003': '在瀏覽器玩 WSC《聖鬥士星矢 黃金魂篇 究極版》。改編自同名動畫，青銅聖鬥士在橫向捲軸關卡挑戰黃金聖鬥士；角色各有體力與小宇宙槽，在雜兵身上蓄滿再於首領戰放出必殺技。開玩前可查看方向與攻擊按鍵。',
  'spider-man-2-nds-2004': '在瀏覽器玩 NDS《漫威蜘蛛俠2》。在開放的馬哈頓盪蛛絲穿行，處理主線任務之間的街頭案件，用蛛網招式與閃避迎戰惡人。啟動前可查看觸控與方向鍵的操作說明。',
  'tom-and-jerry-in-house-trap-ps1-2000': '在瀏覽器玩 PS1《貓和老鼠 捕鼠陷阱》。扮演小老鼠傑瑞在屋內奔跑，收集乳酪、爬上傢俱，並用陷阱拖住湯姆片刻。開始前可查看方向、跳躍與道具按鍵。',
  'age-of-empires-ii-dos-1999': '帝國時代2是 Ensemble Studios 於 1999 年推出的即時戰略網頁遊戲。採集食物、木材、金幣和石頭，把文明從黑暗時代推進到帝王時代；早期偵察比早期軍隊更值錢，步兵、弓箭手、騎兵和攻城器械各有用武之地。頁面提供瀏覽器免下載入口、玩法步驟、版本說明和常見問題。',
  'plants-vs-zombies-hybrid-html5-2024': '植物大戰殭屍雜交版是 2024 年的瀏覽器改編塔防遊戲。把兩種以上原版植物合成雜交植物，收陽光、選卡片、點擊草坪格子種下，抵擋新增的殭屍類型。頁面提供免下載入口、玩法步驟、版本說明和常見問題。',
  'plants-vs-zombies-html5-2009': '植物大戰殭屍是 PopCap Games 於 2009 年推出的塔防遊戲。收集陽光換取植物，在草坪上種下向日葵、豌豆射手和堅果牆，擋住一波又一波走向房子的殭屍。頁面提供免下載入口、玩法步驟、版本說明和常見問題。',
  'kartrider-html5-2026': '跑跑卡丁車是 2026 年的瀏覽器卡丁車競速遊戲。按住漂移鍵過彎、出彎鬆手加速，撿道具箱拿到飛彈和護盾。目錄標記該遊戲僅支援電腦端，手機請前往官方頁面。',
  'tarzan-chuan-tian-guan-2-arcade-1998': '泰山闖天關2是鈊象 1998 年的街機投注遊戲，也就是水果機。選符號下注，開獎由隨機數決定，命中組合才有倍率或獎勵小遊戲。頁面提供玩法步驟、版本說明和常見問題。',
  'mahjong-denshi-kiban-html5-1981': '電子基盤是日商（Nichibutsu）的街機麻將遊戲，也是最早把兩人對局做成獨立機台的作品之一。網頁版沿用日本立直麻將規則：四組面子加一對雀牌和牌，可以吃、碰、槓和立直。',
  'xin-jian-xia-qing-yuan-html5-2001': '新劍俠情緣是西山居 2001 年的武俠動作角色扮演遊戲，主角獨孤劍在宋代闖蕩。探索城鎮與野外、和 NPC 對話接任務，在地圖上實時揮劍戰鬥，管理血瓶與裝備。',
  'jianxia-qingyuan-2-html5-2000': '劍俠情緣 - 貳是西山居 2000 年的武俠動作角色扮演遊戲，主角南宮飛雲。俯視角的江湖地圖上實時揮劍，用內功心法壓制對手，邊打邊採集藥材維持血量和內力。',
  'chao-ji-dou-di-zhu-arcade-2007': '超級斗地主是 2007 年的三人斗地主網頁遊戲，一副 54 張牌，一名地主加兩名農民。開局叫地主，地主拿三張底牌，用順子、連對和炸彈搶先出完手牌。',
  'long-hu-bang-2-arcade-1996': '龍虎榜 2是鈊象 1996 年的中式街機投注遊戲，走水果機加網格下注的路子。押龍、虎或各種圖案，等燈號停下按賠率表結算。頁面提供玩法步驟、版本說明和常見問題。',
  'warriors-of-fate-ii-arcade-1992': '在瀏覽器玩 Capcom 1992 年的街機橫向卷軸清版格鬥《吞食天地II 赤壁之戰》。五名三國武將帶著各自的兵器打穿九個關卡，從李典、夏侯惇一路打到呂布與曹操。頁面提供版本說明，以及投幣、開始、移動、攻擊與跳躍的按鍵提示。',
  'warriors-of-fate-ii-sanjiansheng-arcade-1993': '在瀏覽器玩《吞食天地II 三劍聖》。這是中國街機廳對 Capcom 1992 年原作的未經授權改版：寶箱掉落帶紅光的聖劍與草薙劍，普通攻擊也帶劍氣，難度大幅降低。開始前請核對標題畫面與遊戲內表記，確認自己打開的是改版而不是原作。',
  'tetris-dx-gb-1998': '在瀏覽器玩 GB《俄羅方塊 DX》。旋轉並左右移動落下的方塊拼出整列，消列得分，速度會一輪比一輪快。開玩前可先確認方向鍵與 A、B 鍵的設定。',
  'pokemon-gold-gbc-1999': '在瀏覽器玩 GBC《寶可夢 金》。在城都地區捕捉寶可夢、收集八枚道館徽章後挑戰四天王。隊伍要搭配不同屬性，道館和寶可夢中心可以免費治療。',
}

const reviewedGameMetaDescriptions: Partial<Record<Locale, Partial<Record<string, string>>>> = {
  ja: {
    'vice-city-html5-2002': 'GTA: Vice City は、2002 年に登場したオープンワールド型のアクションゲームです。1980 年代のマイiami を思わせる街を走り、依頼をこなしながら警察の追尾をさけます。ブラウザーで始める前に、方向・アクセル・ハンドブレーキのキー割り当てと、キーボードやゲームパッドへの対応を確認しましょう。',
  },
  ko: {
    'vice-city-html5-2002': 'GTA: Vice City는 2002년 공개된 오픈 월드 액션 게임입니다. 1980년대 마이애미를 연상시키는 도시를 달리며 임무를 수행하고 경찰의 추격을 피합니다. 브라우저에서 시작하기 전에 방향, 가속, 핸드브레이크 키 배치를 확인하세요.',
  },
  es: {
    'vice-city-html5-2002': 'GTA: Vice City es el juego de mundo abierto de 2002. Conduce por una ciudad inspirada en el Miami de los años 80, completa misiones y evita a la policía. Antes de empezar, revisa las teclas de dirección, aceleración y freno de mano en el navegador.',
  },
  pt: {
    'vice-city-html5-2002': 'GTA: Vice City é o jogo de mundo aberto de 2002. Dirija por uma cidade inspirada no Miami dos anos 1980, cumpra missões e escape da polícia. Antes de começar, confira as teclas de direção, aceleração e freio de mão no navegador.',
  },
  fr: {
    'onet-master-html5': 'Reliez deux images identiques dans Onet Master. Le chemin doit rester libre et ne faire que deux virages au maximum. Libérez les cases pour ouvrir de nouvelles paires.',
    'vice-city-html5-2002': 'GTA: Vice City est le jeu en monde ouvert de 2002. Conduisez dans une ville inspirée du Miami des années 1980, accomplissez des missions et évitez la police. Vérifiez les touches de direction, d’accélération et de frein à main avant de commencer.',
  },
  de: {
    'vice-city-html5-2002': 'GTA: Vice City ist das Open-World-Spiel von 2002. Fahren Sie durch eine Stadt im Stil des Miami der 1980er-Jahre, erledigen Sie Aufträge und entkommen Sie der Polizei. Prüfen Sie vor dem Start die Tasten für Lenkung, Gas und Handbremse.',
  },
  it: {
    'vice-city-html5-2002': 'GTA: Vice City è il gioco open world del 2002. Guidate in una città ispirata al Miami degli anni Ottanta, completate missioni e sfuggite alla polizia. Controllate i tasti di sterzo, accelerazione e freno a mano prima di iniziare.',
  },
  en: {
    'crash-bandicoot-ps1-1996': 'Explore the original 1996 PlayStation Crash Bandicoot. Time your jumps, spin past enemies and collect Wumpa fruit as you work through the platforming stages.',
    'the-king-of-fighters-2002-arcade-2002': 'Explore the original arcade King of Fighters 2002. Build a three-fighter team, choose its order and learn how MAX mode uses a stock from your power gauge.',
    'super-mario-bros-nes-1985': 'Play the original NES Super Mario Bros. in your browser. Run and jump past enemies, collect power-ups and cross the gap to the flagpole. Check controls first.',
    'battle-city-nes-1985': 'Play Namco’s NES Battle City online. Drive through breakable brick walls, stop waves of enemy tanks and protect the eagle base. Check movement and fire controls.',
    'rhythm-tengoku-japan-gba-2006': 'Play the Japanese GBA release of Rhythm Tengoku in your browser. Practice each short rhythm game, listen for the beat and check the A and B button mappings.',
    'rhythm-heaven-nds-2008': 'Play Rhythm Heaven for Nintendo DS in your browser. Practice each music game, follow the audio cues and check how the player maps taps and flicks.',
    'space-is-key-flash-2011': 'Play Space Is Key, Chris Jeff’s one-button Flash platformer. Press Space to jump as the block moves automatically and time each jump to clear the obstacles.',
    'xiangqi-traveler-html5-2026': 'Try the browser demo of Xiangqi Traveler. Review how the Chinese chess pieces move, plan each turn around threats to your general, and check the controls before playing.',
  },
  'zh-CN': {
    'cadillacs-and-dinosaurs-arcade-1993': '《恐龙快打》（Cadillacs and Dinosaurs）是卡普空的横版清关街机游戏。选好角色后，在关卡中移动、跳跃和攻击，拾取道具应对不同敌人。启动浏览器播放器前，可核对投币、开始和动作按键。',
    'grand-theft-auto-2-ps1-1999': '了解 1999 年《侠盗猎车手 2》的初代 PlayStation 版本。在俯视视角下探索城市，通过完成任务改变帮派关系。进入浏览器播放器前，先核对步行、驾驶和上下车的按键，并查看设备支持。',
    'mahjong-chao-ji-man-guan-2-arcade-2002': '查看街机游戏 Mahjong Chao Ji Man Guan 2 的版本与浏览器游玩信息。由于目录名称使用罗马字拼写，开始前请通过标题画面确认实际版本，并核对投币、开始、麻将牌选择和确认按键，避免与系列中的其他麻将作品混淆。',
    'saiyuuki-world-nes-1991': '查看红白机 Saiyuuki World 的版本说明与浏览器操作。目录年份和译名可能因地区资料而不同，进入游戏后可先核对标题画面，再确认方向、攻击、跳跃、开始和选择键的映射，以及当前设备是否支持输入。',
    'the-legend-of-the-condor-heroes-ps1-2000': '了解 2000 年初代 PlayStation 上的武侠角色扮演游戏《射雕英雄传》。跟随郭靖闯荡江湖，在场景间探索、与人物交谈并推进剧情。打开浏览器播放器前，可先核对方向、菜单和确认按键。',
    'the-killing-blade-arcade-1998': '了解鈊象电子的 PGM 街机格斗游戏《傲剑狂刀》。选定角色后，先熟悉武器的攻击距离和招式收招时机，再尝试连招。打开播放器前可以核对浏览器里的投币、开始和攻击按键。',
    'warriors-of-fate-ii-arcade-1992': '在浏览器中游玩 Capcom 1992 年的街机清版动作游戏 Warriors of Fate II。五名三国武将带着各自的兵器打穿九个关卡，从李典、夏侯惇一路打到吕布与曹操。页面提供版本说明、浏览器操作提示与游玩入口，开始前请先核对投币、开始、移动、攻击与跳跃按键。',
    'warriors-of-fate-ii-sanjiansheng-arcade-1993': '在浏览器中游玩 Warriors of Fate II 三剑圣版本。这是中国街机厅对 Capcom 1992 年原作的未授权改版：宝箱掉落带红光的圣剑与草薙剑，普通攻击附带剑气，难度大幅降低。开始前请核对标题画面与游戏内表记，确认自己打开的是改版。',
    'initial-d-ps1-1998': '了解初代 PlayStation《头文字 D》的山路竞速玩法与版本信息。在 POKOPIE 查看 PS1 版的赛道、车辆和漂移节奏介绍，并核对转向、加速、制动与视角按键。页面同时标明设备兼容性和浏览器游玩状态，帮助你在开始前区分本作与街机及其他平台版本，减少进入后才发现操作不适配的情况。开始后可先熟悉转向响应。',
    'geometry-dash-advance-gba-2025': '在浏览器中体验社区制作的 GBA 版 Geometry Dash Advance，也常被称为 Geometry Dash GBA。跟随节奏跳过尖刺和障碍，先确认动作、Start 与 Select 按键，再试用当前版本支持的关卡和练习模式。页面说明该项目并非 RobTop 官方作品，并提供浏览器操作、版本核对、设备兼容与输入故障排查提示。',
    'gals-panic-arcade': '在浏览器中游玩街机 Gals Panic，移动角色并沿场地画线，闭合路径后逐步占领区域，同时避开敌人对角色和未完成线路的干扰。页面介绍区域占领规则、常见失败原因与基本策略，并列出方向、动作、投币和开始按键。确认当前设备与输入方式支持后，再打开浏览器播放器开始挑战；第一次游玩时可先从边缘画出较小区域，熟悉敌人的移动节奏。',
    'paperboy-n64-1999': '体验 Nintendo 64 版《送报童》，骑车沿街向订户投递报纸，在不断前进的路线上避开车辆、行人和道路障碍，同时争取准确命中信箱。页面介绍 N64 版本与其他平台同名作品的区别，并提供方向、加速、投报等按键和设备兼容说明。进入浏览器播放器后，可先完成短距离操作测试再正式挑战，也可从相关游戏寻找适合短局游玩的街机作品。',
    'tekken-ps1-1995': '在浏览器中游玩初代 PlayStation 版《铁拳》。选择角色进行一对一格斗，练习移动、防守和不同拳脚按键。详情页提供版本与设备兼容提示。',
    'pok-mon-heartgold-version-nds-2009': '在浏览器中体验 NDS《宝可梦 心金》。从城都启程，捕捉和培养伙伴、挑战道馆。打开播放器前可先核对按键、设备兼容性与存档方式。',
    'pipi-and-bibis-other-1991': '在浏览器中游玩 Toaplan 街机动作游戏 Pipi & Bibi’s，也称 Whoopee!!。在多层场景中寻找目标位置、安放炸弹并规划安全撤离路线，使用 Shredder Beam 应对巡逻敌人，同时避开攻击和爆炸范围。页面说明官方资料中的 1992 年发行信息、成人内容提示，并提供投币、开始、移动与动作按键和设备兼容说明。',
    'crash-bandicoot-2-cortex-strikes-back-ps1-1997': '在浏览器中游玩 PS1《古惑狼 2》。穿过传送房间通往各个关卡，用跳跃和旋转躲避敌人、收集水晶。开始前可查看按键和设备支持。',
    'harry-potter-and-the-philosopher-s-stone-ps1-2001': '在浏览器中体验 PS1《哈利·波特与魔法石》。探索霍格沃茨，学习咒语并完成挑战。详情页提供 PlayStation 版本信息、操作和游玩入口。',
    'tenchu-2-birth-of-the-stealth-assassins-ps1-2000': '在浏览器中体验 PS1《天诛 2》。观察敌人的巡逻与视线，利用屋顶和隐蔽路线完成潜行关卡。启动前可核对移动、道具和镜头操作。',
    'rhythm-tengoku-japan-gba-2006': '在浏览器中游玩日本发售的 GBA《节奏天国》。先完成每个音乐小游戏的练习，听清节拍再按键。页面提供日文版本信息与浏览器操作提示。',
    'rhythm-heaven-nds-2008': '在浏览器中游玩 NDS《节奏天国》。先练习触屏动作，再跟随音乐提示在正确时机点击或滑动。启动前可确认播放器如何映射触屏输入。',
    'onet-master-html5': '打开网页版 Onet Master 连连看。选中两块相同图案，最多转两次弯将它们连起来。优先清理边缘的对子，为中间的图块腾出连接路线。',
    'space-is-key-flash-2011': '在浏览器中游玩一键平台游戏 Space Is Key。方块会自动前进，用空格键把握起跳时机，逐段越过障碍。详情页提供 Flash 版本信息和操作提示。',
    'romance-of-the-three-kingdoms-iv-dos-1994': '在浏览器中体验光荣的 DOS 策略游戏《三国志 IV》。开局选择君主和势力，先查看城池、兵力与可用武将，再决定发展内政、开展外交还是组织出征。经营时可留意城池的收入和补给，安排合适的将领执行任务。页面提供 DOS 版本的游玩入口，开始一局长期战役前，可先核对操作，并测试当前播放器能否保存和读取进度。',
    'lilo-stitch-trouble-in-paradise-ps1-2002': '在浏览器中游玩 PS1《星际宝贝：天堂危机》。操控莉萝和史迪奇闯过夏威夷岛屿关卡，按角色能力应对不同障碍。先查看版本和操作提示再启动。',
    'murdoku-html5-2026': '在 Murdoku 中用数独式排除法调查凶案。阅读人物、地点和时间线索，把仍可能成立的组合记入候选，再逐项排除矛盾，找出与受害者单独相处的人。页面提供完整玩法、线索判断思路、电脑与手机支持说明和浏览器入口；遇到卡关时可重新检查已经确认的条件，避免只凭一次猜测提交答案。每局线索组合不同，适合用短局反复练习推理。',
    'roadster-rush-html5-2020': '在浏览器中打开 HTML5 赛车游戏 Roadster Rush。先查看方向、加速和制动等操作提示，确认键盘或触屏输入是否正常，再选择赛道开始比赛。页面说明当前版本、设备兼容性和启动方式；如果车辆没有响应，可返回详情页检查焦点、按键映射及浏览器设置，再重新进入游戏。熟悉转向后，可尝试保持速度并减少碰撞。',
    'king-of-gladiator-arcade-2002': '在浏览器中游玩街机动作游戏 King of Gladiator。选择角色进入关卡，利用移动、普通攻击、跳跃和组合招式应对成群敌人，并留意可拾取的武器与道具。详情页提供版本说明、游玩入口，以及投币、开始和动作按键提示；打开播放器前先确认键盘或手柄输入正常，并核对当前设备的兼容情况。首次进入时可先测试各动作键再推进关卡。',
    'spin-master-arcade-1993': '在浏览器中游玩 Data East 于 1993 年推出的街机动作游戏 Spin Master。操控 Johnny 或 Tom，用悠悠球攻击敌人、跳过机关并收集强化道具，推进横版冒险。页面介绍版本和基本玩法，并列出投币、开始、移动、攻击与跳跃按键；确认设备支持后，再启动浏览器播放器。遇到密集敌人时，可先熟悉攻击距离和跳跃节奏。',
    'rainbow-six-rogue-spear-gba-2002': '在浏览器中体验 GBA 版《彩虹六号：雷霆战警》（Rogue Spear）。这是掌机上的战术行动游戏。启动前可核对版本、浏览器操作和当前设备支持。',
    'contra-gender-swap-nes-1988': '在浏览器中游玩红白机《魂斗罗》的 Contra Gender Swap 改版。它沿用熟悉的横版射击关卡和武器系统，但角色外观经过修改，不能与原版目录混为一谈。详情页提供版本识别、移动、跳跃、射击和开始按键说明；打开播放器后可先核对标题画面与输入设置，再从第一关测试操作和设备兼容性。双人游玩前还应检查第二位玩家的按键。',
    'international-superstar-soccer-pro-ps1-1997': '在浏览器中体验 PS1 足球游戏 International Superstar Soccer Pro。选择球队和阵型，在比赛中练习传球、射门、抢断与防守站位，并根据场上局势调整进攻节奏。详情页提供初代 PlayStation 版本说明、方向与动作按键、键盘或手柄兼容信息和游玩入口；开赛前可先进行短局测试，确认所有操作都能正常响应。',
    'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001': '通过浏览器入口体验《剑侠情缘外传：月影传说》。跟随杨影枫展开武侠冒险，在探索、对话和战斗中推进剧情。页面提供版本、操作和设备支持提示。',
    'parasite-eve-ps1-1998': '在浏览器中了解 PS1《寄生前夜》的版本与玩法。跟随纽约警探 Aya Brea 调查剧院事件，在城市地点间探索，通过带有行动范围和时间节奏的战斗推进剧情。详情页提供初代 PlayStation 版本信息、方向、菜单与确认按键、设备兼容和网页游玩状态；开始较长流程前，建议先测试播放器能否保存并读取进度。',
    'hikaru-no-go-gba-2002': '在浏览器中体验以围棋为主题的 GBA《棋魂》。先在详情页查看 Game Boy Advance 版本介绍，核对游戏语言、方向选择与确认按键，再从游玩入口打开浏览器播放器。页面同时说明设备兼容、浏览器存档与读取注意事项；开始较长对局前，可先测试当前播放器能否保留进度，并通过相关作品继续寻找掌机游戏。',
    'richman-4-java-2005': '在浏览器中体验 Java 版《大富翁 4》。掷骰移动、购买地产并收取租金，根据局势安排现金、股票、卡片和道具的使用，尽量让对手陷入财务压力。页面说明该 Java 版本与常见电脑版的区别，并提供方向、确认等控制提示和设备支持信息；开始较长对局前，可先确认当前播放器能否保存进度，并用第一回合检查各项输入。',
  },
}

export function getGameMetaDescription(game: PublicGame, locale: Locale) {
  const routeId = getCanonicalGameRouteId(game).toLowerCase()
  const description =
    reviewedGameMetaDescriptions[locale]?.[routeId] ??
    getClassicGameDescription(routeId, locale) ??
    getLocaleGameDescription(routeId, locale) ??
    getGameLocaleBodyMetaDescription(routeId, locale)
  if (description && routeId === murdokuTargetSlug && game.play_device === 1) {
    return `${description}仅限电脑；手机请前往官方页。`
  }
  return description
}

const reviewedEnglishMetaTitles: Partial<Record<string, string>> = {
  'battle-city-nes-1985': 'Play Battle City Online | NES | 1985 | POKOPIE',
  'the-king-of-fighters-97-plus-arcade-1997': 'The King of Fighters ’97 Plus (Arcade) | POKOPIE',
  'driver-2-back-on-the-streets-ps1-2000': 'Driver 2: Back on the Streets (PS1) | POKOPIE',
  'international-superstar-soccer-pro-ps1-1997': 'International Superstar Soccer Pro (PS1) | POKOPIE',
  'spider-man-in-smash-remix-n64-2021': 'Spider-Man in Smash Remix (N64) | POKOPIE',
  'super-mario-bros-nes-1985': 'Play Super Mario Bros. Online | NES | 1985 | POKOPIE',
  'plants-vs-zombies-hybrid-html5-2024': 'Plants vs. Zombies Hybrid Edition Online | PvZ Hybrid | POKOPIE',
}

const reviewedSimplifiedChineseMetaTitles: Partial<Record<string, string>> = {
  'contra-nes-1988': '魂斗罗在线玩（Contra）｜红白机经典射击游戏｜POKOPIE',
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997': 'Crash Bandicoot 2: Cortex Strikes Back 在线玩 | PS1',
  'harry-potter-and-the-philosopher-s-stone-ps1-2001': 'Harry Potter and the Philosopher’s Stone 在线玩 | PS1',
  'lilo-stitch-trouble-in-paradise-ps1-2002': 'Lilo & Stitch: Trouble in Paradise 在线玩 | PS1 | POKOPIE',
  'romance-of-the-three-kingdoms-iv-dos-1994': 'Romance of the Three Kingdoms IV 在线玩 | DOS | POKOPIE',
  'tenchu-2-birth-of-the-stealth-assassins-ps1-2000': 'Tenchu 2: Birth of the Stealth Assassins 在线玩 | PS1',
  'age-of-empires-ii-dos-1999': '帝国时代2在线玩（Age of Empires II）｜即时战略网页版｜POKOPIE',
  'plants-vs-zombies-hybrid-html5-2024': '植物大战僵尸杂交版在线玩（PvZ Hybrid）｜浏览器免下载塔防游戏｜POKOPIE',
  'plants-vs-zombies-html5-2009': '植物大战僵尸在线玩（Plants vs. Zombies）｜浏览器免下载塔防游戏｜POKOPIE',
  'kartrider-html5-2026': '跑跑卡丁车在线玩（KartRider）｜浏览器免下载卡丁车竞速游戏｜POKOPIE',
  'tarzan-chuan-tian-guan-2-arcade-1998': '泰山闯天关2在线玩（Tarzan 2）｜浏览器街机投注游戏说明｜POKOPIE',
  'mahjong-denshi-kiban-html5-1981': '电子基盘在线玩（Mahjong Denshi Kiban）｜浏览器免下载街机麻将｜POKOPIE',
  'xin-jian-xia-qing-yuan-html5-2001': '新剑侠情缘在线玩（Xin Jian Xia Qing Yuan）｜浏览器免下载武侠动作扮演｜POKOPIE',
  'jianxia-qingyuan-2-html5-2000': '剑侠情缘 - 贰在线玩（Jianxia Qingyuan 2）｜浏览器免下载武侠动作扮演｜POKOPIE',
  'chao-ji-dou-di-zhu-arcade-2007': '超级斗地主在线玩（Super Dou Dizhu）｜浏览器免下载三人斗地主｜POKOPIE',
  'long-hu-bang-2-arcade-1996': '龙虎榜 2在线玩（Long Hu Bang 2）｜浏览器街机投注游戏说明｜POKOPIE',
}

const reviewedTraditionalChineseMetaTitles: Partial<Record<string, string>> = {
  'contra-nes-1988': '魂斗羅在線玩（Contra）｜紅白機經典射擊遊戲｜POKOPIE',
  'age-of-empires-ii-dos-1999': '帝國時代2在線玩（Age of Empires II）｜即時戰略網頁版｜POKOPIE',
  'plants-vs-zombies-hybrid-html5-2024': '植物大戰殭屍雜交版在線玩（PvZ Hybrid）｜瀏覽器免下載塔防遊戲｜POKOPIE',
  'plants-vs-zombies-html5-2009': '植物大戰殭屍在線玩（Plants vs. Zombies）｜瀏覽器免下載塔防遊戲｜POKOPIE',
  'kartrider-html5-2026': '跑跑卡丁車在線玩（KartRider）｜瀏覽器免下載卡丁車競速遊戲｜POKOPIE',
  'tarzan-chuan-tian-guan-2-arcade-1998': '泰山闖天關2在線玩（Tarzan 2）｜瀏覽器街機投注遊戲說明｜POKOPIE',
  'mahjong-denshi-kiban-html5-1981': '電子基盤在線玩（Mahjong Denshi Kiban）｜瀏覽器免下載街機麻將｜POKOPIE',
  'xin-jian-xia-qing-yuan-html5-2001': '新劍俠情緣在線玩（Xin Jian Xia Qing Yuan）｜瀏覽器免下載武俠動作扮演｜POKOPIE',
  'jianxia-qingyuan-2-html5-2000': '劍俠情緣 - 貳在線玩（Jianxia Qingyuan 2）｜瀏覽器免下載武俠動作扮演｜POKOPIE',
  'chao-ji-dou-di-zhu-arcade-2007': '超級斗地主在線玩（Super Dou Dizhu）｜瀏覽器免下載三人斗地主｜POKOPIE',
  'long-hu-bang-2-arcade-1996': '龍虎榜 2在線玩（Long Hu Bang 2）｜瀏覽器街機投注遊戲說明｜POKOPIE',
}

export function getGameMetaTitle(game: PublicGame, locale: Locale) {
  const routeId = getCanonicalGameRouteId(game).toLowerCase()
  if (locale === 'en') return reviewedEnglishMetaTitles[routeId]
  if (locale === 'zh-CN') return reviewedSimplifiedChineseMetaTitles[routeId]
  if (locale === 'zh-TW') return reviewedTraditionalChineseMetaTitles[routeId]
}

export function getBingReviewedGameRouteIds() {
  return Array.from(new Set([
    ...Object.values(reviewedGameMetaDescriptions).flatMap((descriptions) => Object.keys(descriptions)),
    ...getLocaleGameDescriptionRouteIds(),
  ]))
}

export function getGameSearchSeo(game: PublicGame, locale: Locale) {
  const reviewedChineseName = getReviewedChineseGameName(game, locale)
  if (reviewedChineseName) {
    const routeId = getCanonicalGameRouteId(game).toLowerCase()
    const onlineText = locale === 'zh-TW' ? '在線玩' : '在线玩'
    const noDownloadText = locale === 'zh-TW' ? '瀏覽器免下載' : '浏览器免下载'
    return {
      heading: reviewedChineseName.displayName,
      title: `${reviewedChineseName.localizedName}${onlineText}（${reviewedChineseName.englishName}）｜${noDownloadText}`,
      description: locale === 'zh-TW'
        ? reviewedTraditionalChineseMetaDescriptions[routeId] ??
          `${reviewedChineseName.displayName}遊戲介紹與操作說明。查看原始平台、發行信息、瀏覽器控制、設備兼容性和相關遊戲，再從頁面入口開始遊玩。`
        : reviewedChineseMetaDescriptions[routeId] ??
          `${reviewedChineseName.displayName}游戏介绍与操作说明。查看原始平台、发行信息、浏览器控制、设备兼容性和相关游戏，再从页面入口开始游玩。`,
      keywords: [
        reviewedChineseName.localizedName,
        reviewedChineseName.englishName,
        ...reviewedChineseName.searchAliases,
        `${reviewedChineseName.localizedName}${onlineText}`,
      ].join('，'),
    }
  }

  if (locale === 'zh-CN' && normalizeGameSlug(game) === murdokuTargetSlug) {
    return {
      heading: 'Murdoku 在线玩',
      title: 'Murdoku 在线玩｜数独式凶案推理游戏｜POKOPIE',
      description: `Murdoku 将数独式逻辑推理与凶案调查结合：阅读人物、地点和时间线索，把仍可能成立的组合记入候选，再逐项排除矛盾，找出与受害者单独相处的人。页面提供完整玩法、线索判断思路和浏览器入口${game.play_device === 1 ? '；嵌入版仅支持电脑端，手机请前往官方页面。' : '。启动前请确认播放器的设备支持和操作方式。'}遇到卡关时可重新检查已经确认的条件，避免只凭一次猜测提交答案。`,
      keywords: 'Murdoku，Murdoku 在线玩，凶案推理游戏，数独逻辑游戏',
    }
  }

  if (locale !== 'en') {
    return getTargetedGameSeo(game, locale)
  }

  const slug = normalizeGameSlug(game)
  return (
    targetedGameSeoBySlug[slug as keyof typeof targetedGameSeoBySlug] ??
    searchOnlyGameSeoBySlug[slug as keyof typeof searchOnlyGameSeoBySlug] ??
    null
  )
}

export function isContraSeoTarget(game: PublicGame, locale: Locale) {
  return locale === 'en' && normalizeGameSlug(game) === contraTargetSlug
}

function normalizeGameSlug(game: PublicGame) {
  return game.url_slug?.trim().toLowerCase() ?? ''
}
