import type { Guide, GuidesUiCopy } from '#/lib/guides/types'

export const enGuides: Record<string, Guide> = {
  'browser-retro-gaming-guide': {
    title: 'Browser Retro Gaming Guide: Start Playing in Minutes',
    description: 'Get started with retro games in your browser. Pick a platform for the time you have, choose keyboard or gamepad controls, and check how to save progress.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['NES is an 8-bit home console family; SNES moved to a 16-bit design.', 'Game Boy Advance launched in 2001 and is designed around short portable sessions.', 'Browser support depends on the embedded player and the title, so compatibility can vary by game.'],
    faqs: [
      { question: 'Do I need to download an emulator?', answer: 'No. Supported titles open in the browser. The exact player, controls, and device support can vary by game.' },
      { question: 'Which platform is best for a short session?', answer: 'NES, arcade, and many GBA games are usually easier to start in a short session; larger PS1 and N64 games often benefit from a controller and more time.' },
    ],
    sources: [
      { label: 'Nintendo History', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'Game Boy Advance history', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
    ],
    sections: [
      { heading: 'Choose the right platform', paragraphs: ['Start with NES, SNES, Game Boy Advance, or arcade games when you want a short session. PlayStation 1 and Nintendo 64 games usually need more loading time and work best on a stable connection.', 'Use the platform collections to compare controls, game length, and the style of games available before opening a title.'] },
      { heading: 'Make browser play reliable', paragraphs: ['Use a current version of Chrome, Edge, Safari, or Firefox. Close unused tabs when a game needs more memory, and keep the player tab visible while it starts.', 'A Bluetooth or USB gamepad is useful for action games. Keyboard controls are usually enough for puzzle, card, and turn-based games.'] },
      { heading: 'Save your progress', paragraphs: ['Many players include their own save menu. Save before leaving the page, and avoid clearing site storage if you want browser saves to remain available.'] },
    ],
    links: [{ label: 'Browse NES games', href: '/$locale/nes-games' }, { label: 'Browse GBA games', href: '/$locale/gba-games' }, { label: 'Read the controller guide', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'retro-game-controller-guide': {
    title: 'Retro Game Controller Guide for Browser Play',
    description: 'Choose keyboard, touch, or gamepad controls for browser retro games. Learn when analog sticks and shoulder buttons help, and what to check if inputs fail.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['NES and Game Boy layouts need a directional pad plus a small number of face buttons.', 'SNES adds X, Y, L, and R inputs, which makes a physical controller more useful.', 'PlayStation and N64 games rely more heavily on analog movement and benefit from a gamepad.'],
    faqs: [
      { question: 'Why does my controller not respond?', answer: 'Click inside the game player first, reconnect the controller, and check the player controls menu. Browsers generally detect a controller more reliably when it is connected before the game starts.' },
      { question: 'Is a controller required?', answer: 'No. Many games work with a keyboard, but controllers are more comfortable for games that use shoulder buttons, analog movement, or rapid directional input.' },
    ],
    sources: [{ label: 'Nintendo controller history', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' }],
    sections: [
      { heading: 'Keyboard and touch controls', paragraphs: ['Keyboard controls are convenient for quick sessions. Use a full-size layout when a game needs shoulder buttons or several simultaneous inputs. On mobile, touch controls work best for slower games and menus.', 'Before starting a difficult level, open the player menu and confirm the button layout. Small differences between platforms can change which key maps to Start, Select, or a shoulder button.'] },
      { heading: 'Choosing a gamepad', paragraphs: ['A standard XInput or Bluetooth controller covers most modern browsers. A D-pad is usually more comfortable than an analog stick for NES, SNES, and Game Boy titles.', 'Prefer a wired connection if input delay matters. Keep the controller connected before opening the player so the browser can detect it consistently.'] },
      { heading: 'Troubleshooting input', paragraphs: ['If buttons do nothing, click inside the player first, check the browser permission prompt, and reconnect the controller. Test a second title to determine whether the issue is platform-specific.'] },
    ],
    links: [{ label: 'Play SNES games', href: '/$locale/snes-games' }, { label: 'Play arcade games', href: '/$locale/arcade-games' }, { label: 'Learn how browser play works', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'nes-vs-snes-games': {
    title: 'NES vs SNES Games: Which Classic Library Fits You?',
    description: 'Compare NES and SNES games by controller layout, visual style, and session length. Find out which library suits quick challenges or longer adventures.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Nintendo introduced the Super Famicom in Japan in 1990; the SNES name followed in other markets.', 'SNES Game Paks could include enhancement chips such as Super FX, enabling polygon effects in selected titles.', 'The two libraries differ in controller layout, audiovisual capability, and typical game scale.'],
    faqs: [
      { question: 'Are SNES games always longer than NES games?', answer: 'Not always. Both systems have short arcade-style games and longer adventures, though the SNES library includes more games designed around additional controller inputs and larger audiovisual scope.' },
      { question: 'Can the same controller work for both?', answer: 'Yes. A modern gamepad can map controls for both, but SNES games commonly use more face and shoulder buttons than NES games.' },
    ],
    sources: [{ label: 'Nintendo Super Nintendo history', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Super-Nintendo/Super-Nintendo-627040.html' }],
    sections: [
      { heading: 'What makes NES different?', paragraphs: ['NES games emphasize simple controls, readable objectives, and compact levels. They are a strong choice when you want a quick browser session or are introducing someone to 8-bit design.', 'The smaller button layout makes keyboard play straightforward, although platform games still benefit from a gamepad.'] },
      { heading: 'When SNES is the better choice', paragraphs: ['SNES adds richer colors, more detailed sound, and games designed around four face buttons and shoulder controls. Its library works well for longer sessions and cooperative classics.', 'Choose SNES when you want more exploration, deeper combat systems, or a wider range of role-playing and racing games.'] },
      { heading: 'A simple way to decide', paragraphs: ['Start with NES for short, focused challenges. Move to SNES when you want larger worlds or more complex controls. Both collections are easy to browse by genre and title.'] },
    ],
    links: [{ label: 'Explore NES games', href: '/$locale/nes-games' }, { label: 'Explore SNES games', href: '/$locale/snes-games' }, { label: 'Compare other platforms', href: '/$locale/guides/retro-platform-comparison' }],
  },
  'retro-platform-comparison': {
    title: 'Retro Platform Comparison: NES, GBA, PS1, and N64',
    description: 'Compare NES, SNES, GBA, PS1, and N64 for browser play. See how controls, session length, and device compatibility can help you choose your next game.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Game Boy Advance launched in 2001 as Nintendo’s next-generation handheld system.', 'The original PlayStation launched in Japan on December 3, 1994 and used CD-ROM software.', 'Nintendo 64 is a cartridge-based 3D platform whose analog stick is central to many games.'],
    faqs: [
      { question: 'Which platform is easiest to play with a keyboard?', answer: 'NES and GBA games commonly use fewer simultaneous controls. N64 and many PlayStation games are more comfortable with a controller because of analog movement and additional buttons.' },
      { question: 'Does a platform determine browser compatibility?', answer: 'Not by itself. Compatibility depends on the individual title and the embedded player, so check each game page before assuming a platform will behave the same way.' },
    ],
    sources: [
      { label: 'Game Boy Advance history', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
      { label: 'PlayStation 1994 history', href: 'https://www.playstation.com/en-us/playstation-history/1994-ps-one/' },
    ],
    sections: [
      { heading: 'NES and SNES', paragraphs: ['NES is best for concise 8-bit action and arcade-style challenges. SNES adds more buttons, richer audiovisual design, and longer adventures.'] },
      { heading: 'Game Boy Advance', paragraphs: ['GBA is a versatile middle ground: portable-sized sessions, strong platform games, and a large role-playing library. Its games are easy to pick up on a phone or laptop.'] },
      { heading: 'PlayStation 1 and Nintendo 64', paragraphs: ['PS1 and N64 offer larger 3D worlds and more demanding controls. They are better suited to desktop play, a stable connection, and a controller. Check the compatibility page when a title needs special handling.'] },
    ],
    links: [{ label: 'Browse GBA games', href: '/$locale/gba-games' }, { label: 'Browse PS1 games', href: '/$locale/ps1-games' }, { label: 'Browse N64 games', href: '/$locale/n64-games' }],
  },
  'game-boy-browser-guide': {
    title: 'Game Boy Games in Your Browser: A Practical Guide',
    seoTitle: 'Play Game Boy Games Online in Your Browser: A Practical Guide',
    description: 'Play Game Boy and Game Boy Color classics in your browser. Learn what the two handhelds changed, how the controls map, and how to save before a long adventure.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'The Game Boy launched in 1989 with a 160 by 144 pixel screen that drew everything in four shades of grey.',
      'The Game Boy Color arrived in 1998 with a colour palette and a backlit screen, and it kept the same eight buttons.',
      'A Game Boy Color plays the original Game Boy cartridges, so both libraries answer to the same control layout.',
    ],
    faqs: [
      { question: 'Do I need to install an emulator to play Game Boy games in the browser?', answer: 'No. The supported titles open from their own game page in a current browser, so there is nothing to install and no account to create before you start.' },
      { question: 'Are the original Game Boy games and the Game Boy Color games in the same list?', answer: 'Yes. The Game Boy collection holds both libraries side by side, because the colour handheld plays the original cartridges and the two answer to the same buttons.' },
      { question: 'Does a Game Boy game work on a phone?', answer: 'Many of them do. The small screen and the few buttons suit a touch screen, but some titles expect a keyboard or a gamepad, so read the device note on the game page before you start.' },
      { question: 'Can I save my progress in a Game Boy game?', answer: 'It depends on the title. Some games save on their own, some keep only the current session, and the browser player may offer a separate quick save. Test saving and loading before you start a long adventure.' },
    ],
    sources: [
      { label: 'Nintendo hardware history', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
    ],
    sections: [
      { heading: 'What the two handhelds actually changed', paragraphs: ['The Game Boy of 1989 was plain by design: a 160 by 144 pixel dot-matrix screen, four shades of grey, and a set of games that asked for nothing more than a direction pad and two buttons. That restraint is why the library holds puzzles that fit inside a coffee break as well as role-playing games that run for weeks.', 'The Game Boy Color of 1998 kept the shape of the machine and the same eight buttons, and changed the picture instead. Colour and a backlit screen made the platform games and the monster battles easier to read, and every original Game Boy cartridge still ran on it.'] },
      { heading: 'Playing a Game Boy game in the browser', paragraphs: ['Open a game from the Game Boy collection and the player loads inside the page. There is no emulator to download, no installer to run, and no account to create, and the same holds for the Game Boy Color titles that sit in the same list.', 'The control layout matters more than the hardware. The direction pad and the A and B buttons are the whole vocabulary of most of these games, so a keyboard or a gamepad with a real D-pad feels right straight away. Start with a short puzzle or a platform game, because those show whether the mapping suits you before you commit to a longer quest.'] },
      { heading: 'Choosing a first game, and how long it takes', paragraphs: ['Tetris DX is a good first stop for a short session: the rules arrive in seconds and a round ends quickly, which makes it easy to check that the rotation and the drop feel right on your setup.', 'Pokémon Gold is the opposite kind of choice. It is a role-playing game with a long journey ahead of it, so it pays to test the save and load function before you leave the first town. When you know the controls are right, the collection is sorted by genre and by popularity, so the two kinds of first game are a click apart.'] },
      { heading: 'Saves, phones, and gamepads', paragraphs: ['Long sessions live or die by the save. Some of these titles save on their own, others keep only the session that is open right now, and the player may add a quick save of its own. A save and load test in the first ten minutes costs little and saves an evening.', 'On a phone the touch screen handles the direction pad and the two buttons well, because the original hardware asked for so little. On a laptop a gamepad with a D-pad is more comfortable than the arrow keys for action games, and for the long role-playing games a wired controller keeps the input steady.'] },
    ],
    links: [{ label: 'Browse Game Boy games', href: '/$locale/game-boy-games' }, { label: 'Play Tetris DX', href: '/$locale/games/tetris-dx-gb-1998' }, { label: 'Play Pokémon Gold', href: '/$locale/games/pokemon-gold-gbc-1999' }, { label: 'Read the controller guide', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'how-browser-game-saves-work': {
    title: 'How Browser Game Saves Work',
    description: 'Learn how in-game saves and emulator save states differ. Find out why browser profiles and cleared site data matter, and when you can export a backup.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['An in-game save is written by the game’s own save system; a save state captures emulator memory at a point in time.', 'Browser storage is scoped to a site and browser profile, so private browsing or clearing site data can remove local progress.', 'Save-state compatibility can change when the embedded emulator or game core changes.'],
    faqs: [
      { question: 'Will my save follow me to another browser?', answer: 'Usually not. Browser storage is commonly isolated to the browser profile and site. Use an export feature when the player provides one.' },
      { question: 'Are save states the same as in-game saves?', answer: 'No. An in-game save uses the game’s original save system. A save state captures the emulator at a precise moment and may be less portable across player versions.' },
    ],
    sections: [
      { heading: 'In-game saves and save states', paragraphs: ['An in-game save is created by the original game and usually appears at a checkpoint, menu, or save location. A save state captures the current emulator session and is useful before a difficult section.', 'Use in-game saves for long-term progress when possible, and save states for convenience during a single session.'] },
      { heading: 'Keep saves available', paragraphs: ['Browser saves are commonly stored in site storage. Do not use private browsing, clear site data, or switch browsers if you need to continue the same session.', 'If a player offers an export option, keep a backup file in a safe location and import it only through the player menu.'] },
      { heading: 'When a save is missing', paragraphs: ['Confirm that you are using the same browser and domain, then reload the game and check its save menu. If the upstream player changed, an older save format may no longer be compatible.'] },
    ],
    links: [{ label: 'Play GBA games', href: '/$locale/gba-games' }, { label: 'Play PS1 games', href: '/$locale/ps1-games' }, { label: 'Return to the retro gaming guide', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'wasm-arcade-review': {
    title: 'WASM Arcade Review: Games, Compatibility, and Alternatives',
    seoTitle: 'WASM Arcade Review: Games, Compatibility & Alternatives | POKOPIE',
    description: 'Independent WASM Arcade review covering its game catalog, browser compatibility, local saves, advertising, limitations, and POKOPIE alternatives.',
    publishedAt: '2026-10-13', updatedAt: '2026-10-13',
    heroImage: {
      alt: 'Original illustration of WebAssembly games running in a desktop browser',
      src: '/guide-art/wasm-arcade-review.webp',
    },
    notice: 'Independent editorial page. POKOPIE is not affiliated with, endorsed by, or sponsored by WASM Arcade. This page does not host or embed its games.',
    externalLink: { href: 'https://wasmarcade.com/', label: 'Visit the official WASM Arcade website' },
    facts: [
      'WASM Arcade describes itself as a free, unofficial browser-game archive rather than a store or official publisher service.',
      'On October 13, 2026, its public catalog reported 1,082 entries across PC, Neo Geo, Capcom arcade, arcade classics, and Flash collections.',
      'Catalog totals, individual builds, advertising behavior, and browser support can change; check the official pages before relying on a specific game.',
    ],
    comparison: [
      { item: 'PC games', officialDescription: 'Five entries were listed: GTA V, GTA: Vice City, GTA III, The Simpsons: Hit & Run, and Minecraft.', practicalNote: 'These are the most demanding listings and are presented primarily for current desktop browsers.' },
      { item: 'Neo Geo', officialDescription: 'The catalog reported 90 games.', practicalNote: 'This section is organized as an emulated arcade collection rather than a set of native PC ports.' },
      { item: 'Capcom arcade', officialDescription: 'The catalog reported 62 CPS1, CPS2, and CPS3 titles.', practicalNote: 'Controls and performance depend on the browser, device, and emulator configuration.' },
      { item: 'Arcade classics', officialDescription: 'The catalog reported 75 games from several arcade hardware families.', practicalNote: 'A keyboard may work, but many arcade games are more comfortable with a controller.' },
      { item: 'Flash games', officialDescription: 'The catalog reported 850 games running through Ruffle.', practicalNote: 'Ruffle compatibility varies because some original Flash features are not implemented in every game.' },
    ],
    sections: [
      {
        heading: 'What is WASM Arcade?',
        paragraphs: [
          'WASM Arcade is a third-party website that groups several kinds of browser-playable games under one catalog. The name refers to WebAssembly, a browser technology that can run compiled code inside a web page. The site says its collection includes native or reimplemented game engines, arcade emulation, and Flash games running through Ruffle.',
          'That distinction matters. Not every listing uses the same technical approach: the PC section names projects such as re3, reVC, EaglercraftX, and other WebAssembly builds, while the arcade catalog uses EmulatorJS with FinalBurn Neo and the Flash section uses Ruffle. “WASM Arcade” is therefore the name of the website, not one universal emulator or game engine.',
        ],
      },
      {
        heading: 'Which games are listed on WASM Arcade?',
        paragraphs: [
          'The official catalog reported 1,082 entries when this page was reviewed on October 13, 2026. Most were Flash games, followed by Neo Geo, Capcom, and other arcade titles. The smaller PC section drew attention by listing well-known 3D and sandbox games.',
          'Treat those figures as a dated snapshot, not a permanent promise. The site was changing during review: different official pages briefly showed different totals, and its catalog can add, remove, or reclassify games. Use the official collection page for the current list rather than assuming every title named here will remain available.',
        ],
      },
      {
        heading: 'Browser compatibility and device requirements',
        paragraphs: [
          'The official PC collection recommends a current version of Chrome, Edge, or Firefox on a desktop or laptop, with keyboard and mouse or a gamepad. Its about page also mentions Safari 15.4 or later for general WebAssembly and WebGL 2 support, but it describes desktop Chrome, Edge, and Firefox as the better fit for the GTA builds.',
          'Actual performance cannot be predicted from browser support alone. A page may pass a WebAssembly check and still run slowly because of CPU speed, graphics drivers, available memory, thermal limits, extensions, or the size of the game data. POKOPIE has not independently benchmarked the WASM Arcade builds, so this review does not assign frame-rate or loading-speed scores.',
        ],
      },
      {
        heading: 'Loading, caching, and local save behavior',
        paragraphs: [
          'WASM Arcade says game data can stream and cache in the browser, which means the first visit may wait for more data than a return visit. There is no single reliable loading-time figure because game size, server conditions, connection speed, cache state, and device performance all affect the result.',
          'According to the site’s privacy and about pages, saves are stored in browser storage and some game pages provide a Save Manager for export and import. Clearing site data, using a different browser profile, or switching devices can remove access to local progress. Export important saves when that option is available instead of treating browser storage as a permanent backup.',
        ],
      },
      {
        heading: 'Advertising and privacy trade-offs',
        paragraphs: [
          'No account is required to browse or play, according to the site. Its privacy policy says it uses advertising to support hosting and identifies Google AdSense and Monetag as partners. It also states that pressing Play may open a sponsor page in another tab and that browsing pages may open an advertising tab after a click.',
          'This behavior is relevant before opening a game, especially on a shared device. Review the current privacy policy, keep the browser’s pop-up controls enabled, and close any unexpected sponsor tab rather than entering information into it. POKOPIE cannot verify or control third-party ads shown by another website.',
        ],
      },
      {
        heading: 'Ownership, ports, and availability',
        paragraphs: [
          'WASM Arcade states that it is unofficial, does not own the listed games, and is not affiliated with their publishers or rights holders. It also publishes a copyright and takedown process. Open-source engine work does not automatically make a game’s original artwork, audio, maps, or other data freely redistributable.',
          'For visitors, the practical rule is simple: do not assume that browser availability settles ownership or licensing questions. Follow the requirements shown for the individual build, use files only when you have the right to use them, and expect listings to disappear if a maintainer or rights holder changes availability.',
        ],
      },
      {
        heading: 'WASM Arcade alternatives on POKOPIE',
        paragraphs: [
          'POKOPIE does not mirror the WASM Arcade library. It offers a different route to browser gaming: platform collections for NES, SNES, GBA, PS1, N64, Genesis, and arcade titles, plus separate verified links for LibreQuake and Surfd and an original Word Ladder game.',
          'Choose WASM Arcade when you specifically want to inspect its current PC, arcade, or Flash catalog. Choose POKOPIE when you want platform-based discovery, individual game information, compatibility guidance, and related retro-game recommendations. Neither catalog should be treated as a substitute for an official commercial release when one is required.',
        ],
      },
    ],
    faqs: [
      { question: 'Is WASM Arcade part of POKOPIE?', answer: 'No. WASM Arcade is a separate third-party website. POKOPIE does not operate it, host its catalog, or control its availability and advertising.' },
      { question: 'Can I play WASM Arcade games on mobile?', answer: 'Support varies by game. The site recommends desktop Chrome, Edge, or Firefox for its PC collection, although it says some GTA builds provide touch controls. A phone supporting WebAssembly does not guarantee smooth performance.' },
      { question: 'Does WASM Arcade require a download?', answer: 'The site presents its games as browser-playable without a traditional installer. Game data still has to transfer to the browser and may be cached locally, so “no download” does not mean zero network data or storage use.' },
      { question: 'Where are WASM Arcade saves stored?', answer: 'The site says saves are stored in the browser, primarily through IndexedDB, with local storage used for some settings. Clearing site data can remove saves, so use the provided export feature when available.' },
      { question: 'Is every game on WASM Arcade a native WebAssembly port?', answer: 'No. The catalog combines several approaches, including engine ports or reimplementations, arcade emulation through EmulatorJS and FinalBurn Neo, and Flash playback through Ruffle.' },
      { question: 'Has POKOPIE tested every WASM Arcade game?', answer: 'No. This page reviews the public catalog and official documentation as of October 13, 2026. It does not claim independent performance testing of every game build.' },
    ],
    sources: [
      { label: 'WASM Arcade official home and current catalog', href: 'https://wasmarcade.com/' },
      { label: 'WASM Arcade PC games collection', href: 'https://wasmarcade.com/pc-games' },
      { label: 'WASM Arcade about and technical overview', href: 'https://wasmarcade.com/about' },
      { label: 'WASM Arcade privacy policy', href: 'https://wasmarcade.com/privacy' },
      { label: 'WASM Arcade terms of service', href: 'https://wasmarcade.com/terms' },
      { label: 'Google people-first content guidance', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
    ],
    links: [
      { label: 'Play Freedoom Online', href: '/en/games/freedoom-online' },
      { label: 'Browse POKOPIE arcade games', href: '/$locale/arcade-games' },
      { label: 'Read the browser retro gaming guide', href: '/$locale/guides/browser-retro-gaming-guide' },
      { label: 'Check browser compatibility', href: '/$locale/ps1-compatibility' },
    ],
  },
  'gta-games-browser-guide': {
    title: 'How to Play GTA Games in the Browser: Controls, Saves, and Performance',
    seoTitle: 'How to Play GTA Games Online in Your Browser | POKOPIE',
    description: 'Play GTA in the browser with confidence. Set up the controls, save your progress, understand the load times, and pick the right Grand Theft Auto title for your device.',
    publishedAt: '2026-12-06', updatedAt: '2026-12-06',
    notice: 'POKOPIE hosts browser ports and emulations of the original releases. Grand Theft Auto and the game names used here belong to Rockstar Games. This guide is independent and is not affiliated with or endorsed by Rockstar Games.',
    facts: [
      'GTA: Vice City runs on POKOPIE as an HTML5 port built on the revcDOS codebase, so it opens in a browser tab and streams the map as you drive instead of downloading a whole console game first.',
      'That port keeps every mission of the 2002 release and adds a save manager that can upload existing .b save files from a PC or PS2 and download backups.',
      'Grand Theft Auto, Grand Theft Auto 2 and London 1969 are the top-down PlayStation entries of the series, and Chinatown Wars is the Nintendo DS entry.',
      'Browser play depends on WebAssembly and WebGL 2. IndexedDB, shared memory, gamepad input and fullscreen support make saves, performance and handling better, but they are not required to start a game.',
    ],
    sections: [
      {
        heading: 'Choose the right GTA for your browser',
        paragraphs: [
          'GTA: Vice City is the smoothest entry point on the web. It is a native browser port rather than a console emulation, the map streams in while you drive, and every mission of the original release is in the game. If you want the open world without a long first load, start here.',
          'The other four titles are older and smaller in scope, and each has its own character. Grand Theft Auto and Grand Theft Auto 2 are top-down PlayStation games where the city is the puzzle: you pick up work at phone booths, drive the streets, and keep the police off your tail. London 1969 puts the same ideas in 1960s London and then sends you out to the countryside. Chinatown Wars is the handheld entry built around short jobs in Liberty City, and it was designed for a touch screen.',
          'All five are playable in the browser today. The difference is the setup effort, not the availability: a console entry needs a little more loading time and a bigger screen, while the HTML5 port starts almost immediately.',
        ],
      },
      {
        heading: 'Set up the controls before the first mission',
        paragraphs: [
          'In GTA: Vice City the steering, the accelerator and the handbrake are bound to the keyboard. Steer with the arrow keys or with A and D, accelerate with W or the Up arrow, and press Space to handbrake. Click inside the game area first, because a focused search field or address bar keeps the keys for the page instead of the car.',
          'A controller works too, but the mapping depends on the title and on the browser. Connect the pad before the game starts, so the player can detect it, and confirm the direction, confirm, cancel, Start and Select buttons in the player controls menu before you drive away. The PlayStation entries were designed around a shoulder button and a face button, so a pad feels closer to the original than the keyboard does.',
          'The top-down games need fewer inputs than they seem to. The movement is directional, one button confirms a phone booth mission, and the wanted level only asks you to change vehicles or lose the patrol. Learn the city with the keyboard first, then switch to a pad for the long free-roaming sessions.',
        ],
      },
      {
        heading: 'Save your progress and keep a backup',
        paragraphs: [
          'The Vice City port keeps the save system of the 2002 release and adds a save manager in the game menu. That menu is where you upload an existing .b save file from a PC or PS2 and where you download a backup of your current progress, so a lost session does not mean a lost story.',
          'Test one save and one load before a long run. If the load works, the storage is healthy and you can keep playing with confidence. If it does not, export a backup right away, because the next visit may not find the local save any more.',
          'The console entries store their progress in the emulation layer instead, so treat them the same way as any browser game: the save lives in the site storage of the browser profile you are using. Clearing the site data, switching browsers or opening a private window removes access to it. Export a backup when the player offers one, and keep the file somewhere safe.',
        ],
      },
      {
        heading: 'Understand the loading times',
        paragraphs: [
          'A browser game still has to fetch its data. The Vice City port loads a WebAssembly engine in seconds and streams the map as you drive, so the first mission starts long before the whole city is resident. The PlayStation entries need more of their assets before the first frame, so a short pause on a slow connection is normal and does not mean the game failed.',
          'When a game stutters, the cause is usually the browser rather than the game. Close the tabs you are not using, keep the player tab in the foreground while it starts, and enable hardware acceleration in the browser settings. Extensions that rewrite pages and power-saving modes both cost frames.',
          'The PS1 compatibility check on this site reports the exact features your browser exposes, so you can tell a missing WebAssembly or WebGL 2 implementation apart from a slow disk. Run the check before a long session rather than after the first stutter.',
        ],
      },
      {
        heading: 'Play the older PlayStation and DS titles well',
        paragraphs: [
          'The first three games are top-down, and that changes how you approach them. You are not following a camera from behind a car; you are reading the whole street at once, which is why the map layout matters more than the speed. Learn the shortcuts between the phone booths and the pay-and-spray garages first, then take on the harder jobs.',
          'London 1969 hides bribe pickups around the city. They lower the wanted level without a chase, and they are the difference between a two-minute job and a five-minute escape. In Chinatown Wars the same job belongs to a spray shop that changes the colour of your car, which is the handheld answer to the garage.',
          'Chinatown Wars also leans on the touch screen for hot-wiring cars and throwing Molotov cocktails. On a desktop, those actions map to keyboard or mouse input, so check the player controls menu before you start a gang job. The game is built around short missions, so it is a good second session rather than an all-night one.',
        ],
      },
      {
        heading: 'Know what the browser versions leave out',
        paragraphs: [
          'The HTML5 port of Vice City preserves the missions and the open world of the original release. What it cannot reproduce is the hardware around the game: the memory card of the PlayStation era, the CD audio of the original soundtrack, and the second screen and stylus of the Nintendo DS.',
          'That is a normal limit of browser play and not a defect in the port. It also means the save, the control and the performance advice in this guide matters more than it would on a console, because the browser is the only layer you can actually change. Update the browser, keep the player in the foreground, save before a long session and export a backup, and the rest of the experience follows the original design closely.',
        ],
      },
    ],
    faqs: [
      { question: 'Can I play GTA games in the browser?', answer: 'Yes. GTA: Vice City runs as an HTML5 port in a browser tab, and Grand Theft Auto, Grand Theft Auto 2, London 1969 and Chinatown Wars open in the POKOPIE player. No console and no download are needed, although the console entries need a moment to load their assets before the first frame.' },
      { question: 'Which GTA game should I play first?', answer: 'Start with GTA: Vice City. It is the most modern open world of the group, it starts almost immediately, and it comes with a save manager. Play Grand Theft Auto or Grand Theft Auto 2 afterwards to see how the series started, with the top-down city and the wanted star system every later game copied.' },
      { question: 'How do I save GTA: Vice City in the browser?', answer: 'The port keeps the save menu of the 2002 release and adds a save manager in the game menu. It can upload an existing .b save file from a PC or PS2 and download a backup of your progress. Save and load once before a long session, and remember that clearing the browser data removes the local save.' },
      { question: 'Do the PlayStation GTA games work on a phone?', answer: 'They are playable, but they need a bigger screen and a steady connection. The top-down PlayStation entries and Chinatown Wars are built around a display and a controller, so a desktop with a keyboard or a gamepad is the better place for them. The Vice City port offers touch controls on mobile.' },
      { question: 'Why does GTA run slowly in my browser?', answer: 'Most slowdowns come from the browser, not the game. Close the tabs you are not using, keep the player tab in the foreground while it starts, enable hardware acceleration, and check the browser extensions that modify pages. The PS1 compatibility check on this site shows whether WebAssembly, WebGL 2 and the other features your browser exposes are actually available.' },
    ],
    sources: [
      { label: 'Rockstar Games official Grand Theft Auto hub', href: 'https://www.rockstargames.com/gta' },
      { label: 'Grand Theft Auto (1997 video game) overview', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_(video_game)' },
      { label: 'Grand Theft Auto 2 overview', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_2' },
      { label: 'Grand Theft Auto: London 1969 overview', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_London_1969' },
      { label: 'Grand Theft Auto: Vice City overview', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Vice_City' },
      { label: 'Grand Theft Auto: Chinatown Wars overview', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Chinatown_Wars' },
    ],
    links: [
      { label: 'Browse all GTA games', href: '/$locale/gta-games' },
      { label: 'Play GTA: Vice City online', href: '/$locale/games/vice-city-html5-2002' },
      { label: 'Browse PS1 games', href: '/$locale/ps1-games' },
      { label: 'How browser game saves work', href: '/$locale/guides/how-browser-game-saves-work' },
      { label: 'Retro game controller guide', href: '/$locale/guides/retro-game-controller-guide' },
    ],
  },
  'flash-games-guide': {
    title: 'Flash Games in the Browser: What Still Runs, and How They Feel',
    seoTitle: 'Play Flash Games Online in Your Browser: A Practical Guide | POKOPIE',
    description: 'Play Flash games in your browser. See what the Flash runtime does, why the picture looks soft, and which short classics suit a keyboard, a mouse or a phone.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'Flash was a browser plugin made by Macromedia and later by Adobe, and it powered most of the browser games released between the early 2000s and the end of its official support in 2020.',
      'The titles in this collection are served through a Flash-compatible runtime inside the POKOPIE player, so there is no plugin to enable and nothing to install.',
      'Flash games were drawn for a small window, which is why most of them scale up with soft edges rather than a sharp picture.',
    ],
    faqs: [
      { question: 'Do I need to install the old Flash Player?', answer: 'No. POKOPIE serves these titles through its own browser player, so the retired plugin plays no part in it. If another site asks you to install Flash Player, that request comes from that site and not from here.' },
      { question: 'Why do Flash games look soft when the window is large?', answer: 'The artwork was drawn at a fraction of a modern screen and the player scales it to fit the page. Zooming the browser out makes the original pixels readable again instead of blurred.' },
      { question: 'Can I play Flash games on a phone?', answer: 'Many of them can. Titles built around the mouse or around several keys at once need a touchscreen keyboard or a physical keyboard, so read the device note on the game page before you start.' },
      { question: 'Do Flash games remember my progress between visits?', answer: 'It depends on the title. Many of the older ones keep the session in the storage of the browser, so the progress disappears when you clear the site data, and the shortest games rarely save at all.' },
    ],
    sources: [
      { label: 'Flash (software)', href: 'https://en.wikipedia.org/wiki/Flash_(software)' },
      { label: 'Adobe Flash', href: 'https://en.wikipedia.org/wiki/Adobe_Flash' },
    ],
    sections: [
      { heading: 'What the Flash runtime actually does', paragraphs: ['Flash was a plugin: a small program that the browser loaded so a page could draw its own animation, sound and games. Between the early 2000s and the end of official support in 2020 it was the standard way to publish a browser game, and a whole generation of platformers, tower games, card games and one-button experiments was built on it.', 'The games in this collection do not ask you to bring that plugin back. They are served through a runtime that reads the same Flash files and draws them inside the POKOPIE player, which is why a game from 2005 still opens from its own page today. What the runtime cannot do is recreate everything the plugin did, so a title that leans on 3D stages, embedded video or unusual scripting features may fail to start or to draw correctly.'] },
      { heading: 'Controls, resolution and the way these games feel', paragraphs: ['Two things give a Flash game its character. The first is the size of the window: most of these titles were drawn at a resolution a fraction of a modern screen, so the picture is stretched and the edges are soft. Zooming the page down makes the blocky pixels readable again.', 'The second is the control. Much of the catalogue is built around one key or around the mouse pointer, as in a tower stack, a card game or a one-button fighter. The titles that ask for several keys at once, usually a platformer or a shooter, are the ones that feel wrong on a phone, and those are also the ones where a keyboard or a gamepad pays off.'] },
      { heading: 'Choosing a first Flash game', paragraphs: ['Start with something that tells you in ten seconds whether the setup works. Space is Key asks you to press one key at the right moment and answers instantly, and Neighbours From Hell is a puzzle where a single click sets up the next prank.', 'Grow Cube and the Sword and Sandals series want more than one input, so they suit a second session better. Read the controls listed on the game page before you press play, and note how long the game is expected to take, because most of these titles were designed to be finished inside one sitting.'] },
      { heading: 'Sessions, saves and honest limits', paragraphs: ['Flash games rarely carried a save system, since most of them were short enough not to need one. The ones that do keep progress usually store it in the browser, so it belongs to the browser profile and the device you used: clearing the site data removes it, and a private window starts from nothing.', 'A part of the catalogue was built for a Chinese-language audience and still carries Chinese text, so check the language shown on the game page. Where a title refuses to run, the honest answer is that the runtime does not cover everything the game needed, not that the game is broken for the moment.'] },
    ],
    links: [
      { label: 'Browse Flash games', href: '/$locale/flash-games' },
      { label: 'Play Space is Key', href: '/$locale/games/space-is-key-flash-2011' },
      { label: 'Play Neighbours From Hell', href: '/$locale/games/neighbours-from-hell-flash-2003' },
      { label: 'Read the browser retro gaming guide', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
  'nds-games-guide': {
    title: 'Nintendo DS Games in the Browser: How the Two Screens Work',
    seoTitle: 'Play Nintendo DS Games Online in Your Browser | POKOPIE',
    description: 'Play Nintendo DS games in your browser. Understand the stacked screens, the touch input, the loading time and what to test before a long DS adventure.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'The Nintendo DS arrived in 2004 with two screens: a lower one that reacts to a stylus and an upper one that shows the map, the opponent or the status bar.',
      'The browser player stacks the two screens one above the other, so a DS game asks for more vertical room than a single-screen game.',
      'Titles that keep their menus on the lower screen need a touchscreen, a stylus or a mouse, and a desktop with only a keyboard is the hardest case of all.',
    ],
    faqs: [
      { question: 'Do I need a Nintendo DS or a separate emulator to play these games?', answer: 'Neither one. The supported DS titles open from their own POKOPIE page and run inside the browser player, so there is no console and no download involved.' },
      { question: 'How do the two screens of a DS game appear in the browser?', answer: 'The player places them one above the other, and the touch panel keeps the lower position it had on the handheld. On a phone that arrangement is natural; on a desktop it asks for a tall window or a rotated phone.' },
      { question: 'Are DS games slower to load than Game Boy or GBA games?', answer: 'Usually yes. A DS title carries two screens, touch input and more sound data than the older handhelds, so the first load takes longer and the frame rate can drop on a weaker device.' },
      { question: 'Can I save my progress in a DS game?', answer: 'Not reliably. Many DS cartridges carried no save battery at all, so a long adventure can end at the last save point, and what the browser keeps on top of that depends on the title and on the player.' },
    ],
    sources: [
      { label: 'Nintendo hardware history', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'Nintendo DS', href: 'https://en.wikipedia.org/wiki/Nintendo_DS' },
    ],
    sections: [
      { heading: 'Why the DS is a different kind of handheld', paragraphs: ['The Game Boy asked for a direction pad and two buttons. The DS, launched in 2004, added a second screen and a touch-sensitive lower panel, and the design answered that with a library built around short menu-driven sessions and puzzles that want a fingertip.', 'The second screen is not decoration. In many titles the upper screen holds the map, the status bar or the opponent, and the lower one holds the things you tap. That split is the reason a DS game feels different in the browser than a Game Boy game of the same period, and the reason it needs more of your attention than a single-screen title.'] },
      { heading: 'Playing a two-screen game in a browser', paragraphs: ['The player stacks the two screens, so the page becomes tall. On a phone that is the ordinary way to play, and the touch panel answers to your fingertip directly. On a desktop you need a mouse, a stylus tablet or a touch screen to reach the lower panel, and the games that put their menus down there are the ones that feel awkward without one.', 'The keyboard still covers the direction pad and the buttons, so action titles that never ask for a tap work with a keyboard or a gamepad. Open the controls menu of the player and confirm the mapping before you start, because the division between the two screens is easy to misread in the first minute.'] },
      { heading: 'Loading time and performance', paragraphs: ['A DS title is a larger file than a Game Boy title, and the browser has to bring up the machine, the sound and the two screens before the first frame. A short wait on the first visit is normal and does not mean the game failed, and a second visit is usually quicker because the data is cached.', 'When the picture stutters, the browser is usually the reason: heavy tabs, a power-saving mode, or a device asked to handle touch input and sound at the same time. Keep the player tab in the foreground while it starts and close the tabs you do not need.'] },
      { heading: 'Choosing a first DS game', paragraphs: ['Rhythm Heaven is the friendliest entry point. Its minigames are short, the tutorial explains the touch action on screen, and a round is over in about a minute, so it tells you quickly whether the input works on your device.', 'Grand Theft Auto: Chinatown Wars goes the other way and uses the lower screen for real work: a hot-wiring mini-game that asks for a gesture, and a map you have to read with the stylus. It is a good second session once you know the touch mapping works. Read the device note on the game page first, and test the save function before you start a long adventure.'] },
    ],
    links: [
      { label: 'Browse Nintendo DS games', href: '/$locale/nds-games' },
      { label: 'Play Rhythm Heaven', href: '/$locale/games/rhythm-heaven-nds-2008' },
      { label: 'Play Grand Theft Auto: Chinatown Wars', href: '/$locale/games/grand-theft-auto-chinatown-wars-nds-2009' },
      { label: 'Read the browser retro gaming guide', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
  'sega-genesis-games-guide': {
    title: 'Sega Genesis Games in the Browser: A Practical Guide',
    seoTitle: 'Play Sega Genesis Games Online in Your Browser | POKOPIE',
    description: 'Play Sega Genesis games in your browser. Learn how the three-button and six-button pads differ, why the picture is 4:3, and which titles suit a short session.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'The Sega Genesis reached North America in 1989 and Europe under the name Mega Drive, and it brought 16-bit graphics and stereo sound into the home console slot.',
      'The original pad carried three buttons; a later six-button pad added three more on top, and a number of arcade conversions were built around them.',
      'Genesis games were drawn for a 4:3 screen, so the picture is taller than a modern widescreen display and the sides of the page often stay empty.',
    ],
    faqs: [
      { question: 'Do I need a Sega console or an emulator to play these games?', answer: 'No. The supported Genesis titles open from their own page and run in the browser player, so there is no console to find and nothing to install.' },
      { question: 'Is a six-button controller necessary?', answer: 'Not to begin with. Most games are written for three buttons and work with a keyboard, and the extra layout only matters for the arcade conversions that use the additional inputs.' },
      { question: 'Why does the game look narrow, or why are there bars at the sides?', answer: 'The original picture is 4:3. The player keeps that ratio instead of stretching the image, so a wide monitor shows empty space at the edges of the game area.' },
      { question: 'Do Genesis games save my progress?', answer: 'Most of them do not. The cartridges of that era carried no battery, so a long game stops at the last checkpoint, and whatever the browser adds on top depends on the title and on the player.' },
    ],
    sources: [
      { label: 'Sega Genesis', href: 'https://en.wikipedia.org/wiki/Sega_Genesis' },
      { label: 'Mega Drive', href: 'https://en.wikipedia.org/wiki/Mega_Drive' },
      { label: 'Sixth generation of video game consoles', href: 'https://en.wikipedia.org/wiki/Sixth_generation_of_video_game_consoles' },
    ],
    sections: [
      { heading: 'What the Genesis changed', paragraphs: ['Sega built the machine on the arcade board: 16-bit sprites, a stereo sound chip, and a library that leaned on fast side-scrolling action and on conversions of arcade games. A title such as Streets of Rage plays like a belt scroller with a soundtrack behind it, and a home version of an arcade board was a normal release rather than an exception.', 'The name still confuses people. The Mega Drive was the machine in Japan and Europe, the Genesis in North America, and the two names describe the same hardware, which is why catalogues and collections use both of them.'] },
      { heading: 'Pads, buttons and the arcade question', paragraphs: ['The three-button pad is the starting point: a direction pad and three face buttons. The six-button pad Sega released later added Y, Z and X above the face buttons, and a handful of games, most of them arcade conversions, use them for special moves or for a second player.', 'On a keyboard the mapping works well, because three buttons are few enough to reach. A gamepad with a real D-pad feels closer to the original, and the six-button layout is worth looking for when you start an arcade conversion such as Contra - Hard Corps.'] },
      { heading: 'The picture and the screen shape', paragraphs: ['Genesis games were drawn at 320 by 224 pixels and shown on a 4:3 television. The browser player keeps that ratio, so the image is never stretched and the sides of a wide screen stay empty. Zooming the page is easier on the eyes than a stretched picture.', 'The sound is the second reason these games still feel good. The Genesis sound chip handled several channels at once, which is why the arcade conversions sound fuller than the 8-bit machines before them, and a pair of decent speakers still makes a difference.'] },
      { heading: 'Where to start in the collection', paragraphs: ['The Streets of Rage games are the best entry point for anyone who enjoys a fight: they are side-scrolling brawlers with a clear rhythm and short stages, and the later entries even carry an easy difficulty option.', 'Contra - Hard Corps is an arcade conversion, so it is harder than the rest and expects a gamepad. The Lion King and Tiny Toon Adventures - Buster\'s Hidden Treasure are the gentler choices, and both are platformers that end inside a single sitting. Read the device note on the game page, and check the controls before you start.'] },
    ],
    links: [
      { label: 'Browse Sega Genesis games', href: '/$locale/sega-genesis-games' },
      { label: 'Play Streets of Rage', href: '/$locale/games/streets-of-rage-genesis-1991' },
      { label: 'Play Contra - Hard Corps', href: '/$locale/games/contra-hard-corps-genesis-1994' },
      { label: 'Read the browser retro gaming guide', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
}

export const enUi: GuidesUiCopy = {
  indexTitle: 'Retro Game Guides',
  indexDescription:
    'Read POKOPIE guides to retro game platforms, keyboard and controller setup, browser saves and compatibility. Compare options before choosing your next game.',
  indexIntro: 'Clear, practical references for playing classic games in a browser.',
  readGuide: 'Read guide',
  breadcrumbHome: 'Home',
  breadcrumbGuides: 'Guides',
  byline: 'By POKOPIE Editorial Team · Updated {date}',
  catalogTitle: 'Catalog snapshot',
  catalogNote: 'Official public listings checked on {date}. Counts and availability may change.',
  columnCollection: 'Collection',
  columnOfficial: 'Official listing',
  columnPractical: 'Practical note',
  faqTitle: 'Frequently asked questions',
  relatedTitle: 'Explore related pages',
  sourcesTitle: 'Sources',
  disclaimer:
    'Browser behavior, controls, and save support depend on the current embedded player and the individual game.',
}
