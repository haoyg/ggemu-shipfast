# Bing description audit — 2026-11-26

Scope: the 50 URLs exported by the user. Compare existing November 18–19 fixes before changing descriptions.

- Expanded 12 affected URLs: four Chinese game pages, four Traditional Chinese utility/collection pages, Korean home and two platform pages, and Japanese NES. The shared Korean platform copy also improves other platform collections.
- Preserve existing substantial descriptions; 150–160 characters is a writing target, not proof of indexing or a universal minimum for Chinese text.
- Preserve intentional noindex pages and existing canonical redirects.
- Network timeouts are recorded as unverified, never as missing metadata.
- Verification: typecheck, 153 focused tests, all 588 tests (68 files), and production build passed. Node 26 full-suite execution used `NODE_OPTIONS=--no-experimental-webstorage` so jsdom owns browser storage; the default runtime failed unrelated storage tests.

Re-run with Python 3 and curl:

```sh
python scripts/audit-bing-descriptions.py docs/bing-failing-urls-2026-11-26.csv audit.json
```

| URL | Live description characters before deployment | Review |
| --- | ---: | --- |
| https://pokopie.com/zh-CN | 90 | Preserve previous description |
| https://pokopie.com/zh-CN/arcade-games | 72 | Preserve previous description |
| https://pokopie.com/zh-CN/games/murdoku-html5-2026 | 94 | Preserve previous description |
| https://pokopie.com/zh-CN/games/gals-panic-arcade | 67 | Expanded description |
| https://pokopie.com/zh-CN/live | 68 | Preserve previous description |
| https://pokopie.com/zh-CN/arcade-games/page/5 | 108 | Preserve previous description |
| https://pokopie.com/zh-CN/nes-games | 91 | Preserve previous description |
| https://pokopie.com/zh-CN/play-my-rom | 81 | Preserve previous description |
| https://pokopie.com/zh-TW/play-my-rom | — | Expanded description; live metadata unverified (request timed out) |
| https://pokopie.com/zh-CN/games/initial-d-ps1-1998 | 52 | Expanded description |
| https://pokopie.com/zh-TW/ps1-games | 95 | Preserve previous description |
| https://pokopie.com/zh-CN/games/roadster-rush-html5-2020 | 72 | Preserve previous description |
| https://pokopie.com/zh-CN/snes-games | 91 | Preserve previous description |
| https://pokopie.com/zh-CN/n64-games | 94 | Preserve previous description |
| https://pokopie.com/zh-CN/games/romance-of-the-three-kingdoms-iv-dos-1994 | 70 | Preserve previous description |
| https://pokopie.com/zh-CN/games/super-mario-bros-nes-1985 | 97 | Preserve previous description |
| https://pokopie.com/zh-CN/games/theme-hospital-dos-1997 | 81 | Preserve previous description |
| https://pokopie.com/zh-CN/games/pokemon-emerald-gba-2004 | 88 | Preserve previous description |
| https://pokopie.com/zh-CN/games/king-of-gladiator-arcade-2002 | 79 | Preserve previous description |
| https://pokopie.com/zh-CN/games/paperboy-n64-1999 | — | Expanded description; live metadata unverified (request timed out) |
| https://pokopie.com/zh-CN/games/contra-nes-1988 | 86 | Preserve previous description |
| https://pokopie.com/zh-CN/games/the-king-of-fighters-97-arcade-1997 | 98 | Preserve previous description |
| https://pokopie.com/zh-CN/games/spin-master-arcade-1993 | 82 | Preserve previous description |
| https://pokopie.com/zh-CN/games/contra-gender-swap-nes-1988 | 72 | Preserve previous description |
| https://pokopie.com/it/live | 153 | Preserve previous description |
| https://pokopie.com/zh-TW | 79 | Preserve previous description |
| https://pokopie.com/ja/nes-games | 95 | Expanded description |
| https://pokopie.com/zh-CN/games/parasite-eve-ps1-1998 | 76 | Preserve previous description |
| https://pokopie.com/zh-TW/blog | 24 | Expanded description |
| https://pokopie.com/zh-CN/games/international-superstar-soccer-pro-ps1-1997 | 90 | Preserve previous description |
| https://pokopie.com/es/blog/free-online-nes-classic-games | 154 | Preserve previous description |
| https://pokopie.com/zh-CN/games/geometry-dash-advance-gba-2025 | 87 | Preserve previous description |
| https://pokopie.com/ko | 78 | Expanded description |
| https://pokopie.com/zh-CN/games/super-mario-bros-the-lost-levels-enhanced-snes-1993 | 93 | Preserve previous description |
| https://pokopie.com/zh-CN/nes-games/page/2 | 96 | Preserve previous description |
| https://pokopie.com/zh-CN/games/pokemon-firered-game-boy-advance-2004 | 86 | Preserve previous description |
| https://pokopie.com/zh-CN/copyright-removal | — | Preserve previous description; live metadata unverified (request timed out) |
| https://pokopie.com/zh-CN/games/hikaru-no-go-gba-2002 | 66 | Expanded description |
| https://pokopie.com/zh-CN/games/richman-4-java-2005 | 73 | Preserve previous description |
| https://pokopie.com/zh-CN/games/pipi-and-bibis-other-1991 | 79 | Preserve previous description |
| https://pokopie.com/zh-CN/blog/how-to-play-roms-in-browser | 137 | Preserve existing redirect |
| https://pokopie.com/zh-CN/games/capcom-sports-club-arcade-1997 | 99 | Preserve intentional noindex |
| https://pokopie.com/ko/snes-games | 92 | Expanded description |
| https://pokopie.com/es/gba-games | 166 | Preserve previous description |
| https://pokopie.com/es/nes-games | 157 | Preserve previous description |
| https://pokopie.com/zh-TW/live | 20 | Expanded description |
| https://pokopie.com/ko/gba-games | 95 | Expanded description |
| https://pokopie.com/es/games/gomoku-nes-1983 | 155 | Preserve intentional noindex |
| https://pokopie.com/zh-TW/snes-games | 65 | Expanded description |
| http://pokopie.com/zh-CN/games/wiggie-waggie-arcade-1994 | 94 | Preserve intentional noindex |

## November 30 production recheck

All 50 exported URLs returned HTTP 200 after redirects with one description each. Three final pages intentionally use noindex. Four descriptions were expanded with specific details. The rows below record the baseline before this batch.

| Report URL | Characters before this batch | Decision |
| --- | ---: | --- |
| https://pokopie.com/zh-CN | 90 | Keep |
| https://pokopie.com/zh-CN/arcade-games | 72 | Keep |
| https://pokopie.com/zh-CN/games/murdoku-html5-2026 | 94 | Keep |
| https://pokopie.com/zh-CN/games/gals-panic-arcade | 111 | Keep |
| https://pokopie.com/zh-CN/live | 68 | Expand |
| https://pokopie.com/zh-CN/arcade-games/page/5 | 113 | Keep |
| https://pokopie.com/zh-CN/nes-games | 91 | Keep |
| https://pokopie.com/zh-CN/play-my-rom | 81 | Expand |
| https://pokopie.com/zh-TW/play-my-rom | 149 | Keep |
| https://pokopie.com/zh-CN/games/initial-d-ps1-1998 | 110 | Keep |
| https://pokopie.com/zh-TW/ps1-games | 95 | Keep |
| https://pokopie.com/zh-CN/games/roadster-rush-html5-2020 | 72 | Keep |
| https://pokopie.com/zh-CN/snes-games | 91 | Keep |
| https://pokopie.com/zh-CN/n64-games | 94 | Keep |
| https://pokopie.com/zh-CN/games/romance-of-the-three-kingdoms-iv-dos-1994 | 70 | Expand |
| https://pokopie.com/zh-CN/games/super-mario-bros-nes-1985 | 97 | Keep |
| https://pokopie.com/zh-CN/games/theme-hospital-dos-1997 | 81 | Keep |
| https://pokopie.com/zh-CN/games/pokemon-emerald-gba-2004 | 88 | Keep |
| https://pokopie.com/zh-CN/games/king-of-gladiator-arcade-2002 | 79 | Keep |
| https://pokopie.com/zh-CN/games/paperboy-n64-1999 | 113 | Keep |
| https://pokopie.com/zh-CN/games/contra-nes-1988 | 86 | Keep |
| https://pokopie.com/zh-CN/games/the-king-of-fighters-97-arcade-1997 | 98 | Keep |
| https://pokopie.com/zh-CN/games/spin-master-arcade-1993 | 82 | Keep |
| https://pokopie.com/zh-CN/games/contra-gender-swap-nes-1988 | 72 | Keep |
| https://pokopie.com/it/live | 153 | Keep |
| https://pokopie.com/zh-TW | 79 | Keep |
| https://pokopie.com/ja/nes-games | 157 | Keep |
| https://pokopie.com/zh-CN/games/parasite-eve-ps1-1998 | 76 | Keep |
| https://pokopie.com/zh-TW/blog | 149 | Keep |
| https://pokopie.com/zh-CN/games/international-superstar-soccer-pro-ps1-1997 | 90 | Keep |
| https://pokopie.com/es/blog/free-online-nes-classic-games | 154 | Keep |
| https://pokopie.com/zh-CN/games/geometry-dash-advance-gba-2025 | 87 | Keep |
| https://pokopie.com/ko | 158 | Keep |
| https://pokopie.com/zh-CN/games/super-mario-bros-the-lost-levels-enhanced-snes-1993 | 93 | Keep |
| https://pokopie.com/zh-CN/nes-games/page/2 | 101 | Keep |
| https://pokopie.com/zh-CN/games/pokemon-firered-game-boy-advance-2004 | 86 | Keep |
| https://pokopie.com/zh-CN/copyright-removal | 69 | Expand |
| https://pokopie.com/zh-CN/games/hikaru-no-go-gba-2002 | 122 | Keep |
| https://pokopie.com/zh-CN/games/richman-4-java-2005 | 73 | Keep |
| https://pokopie.com/zh-CN/games/pipi-and-bibis-other-1991 | 79 | Keep |
| https://pokopie.com/zh-CN/blog/how-to-play-roms-in-browser | 137 | Keep redirect |
| https://pokopie.com/zh-CN/games/capcom-sports-club-arcade-1997 | 99 | Keep intentional noindex |
| https://pokopie.com/ko/snes-games | 160 | Keep |
| https://pokopie.com/es/gba-games | 166 | Keep |
| https://pokopie.com/es/nes-games | 157 | Keep |
| https://pokopie.com/zh-TW/live | 147 | Keep |
| https://pokopie.com/ko/gba-games | 163 | Keep |
| https://pokopie.com/es/games/gomoku-nes-1983 | 155 | Keep intentional noindex |
| https://pokopie.com/zh-TW/snes-games | 156 | Keep |
| http://pokopie.com/zh-CN/games/wiggie-waggie-arcade-1994 | 94 | Keep intentional noindex |

## December 4 follow-up

Bing reduced the reported total from 154 to 144 URLs. The current report still includes several indexable Simplified Chinese game pages whose earlier descriptions were deliberately preserved at roughly 70–110 characters. This batch expands 14 of those current report entries with page-specific gameplay, control, version, compatibility, and save guidance. The descriptions are covered by a 145–170 character regression test; intentional noindex pages remain unchanged.

Updated game routes:

- `contra-gender-swap-nes-1988`
- `contra-nes-1988`
- `gals-panic-arcade`
- `initial-d-ps1-1998`
- `king-of-gladiator-arcade-2002`
- `murdoku-html5-2026`
- `paperboy-n64-1999`
- `pokemon-emerald-gba-2004`
- `richman-4-java-2005`
- `roadster-rush-html5-2020`
- `spin-master-arcade-1993`
- `super-mario-bros-nes-1985`
- `the-king-of-fighters-97-arcade-1997`
- `theme-hospital-dos-1997`

The next verified batch expands six additional indexable game pages whose production descriptions remained between 76 and 93 characters. Live checks confirmed HTTP 200 and no robots noindex before editing:

- `geometry-dash-advance-gba-2025`
- `international-superstar-soccer-pro-ps1-1997`
- `parasite-eve-ps1-1998`
- `pipi-and-bibis-other-1991`
- `pokemon-firered-game-boy-advance-2004`
- `super-mario-bros-the-lost-levels-enhanced-snes-1993`

The third verified batch prioritizes nine indexable navigation and collection pages plus the reviewed Hikaru no Go detail page. Production checks confirmed all ten returned HTTP 200 without robots noindex. Low-value pagination and intentional noindex URLs remain unchanged.

- `zh-CN` home
- `zh-TW` home
- `zh-CN/arcade-games`
- `zh-CN/live`
- `zh-CN/nes-games`
- `zh-CN/n64-games`
- `zh-CN/snes-games`
- `zh-TW/ps1-games`
- `zh-CN/play-my-rom`
- `zh-CN/games/hikaru-no-go-gba-2002`

The fourth production recheck found only five indexable report URLs below 145 characters. The localized blog URL canonicalizes to the English article and remains unchanged. Two intentional noindex game pages also remain unchanged. This batch expands the four remaining self-canonical indexable descriptions:

- `zh-CN/arcade-games/page/5`
- `zh-CN/nes-games/page/2`
- `zh-CN/copyright-removal`
- `ko/snes-games`

Chinese pagination descriptions now use final-length-aware complete sentences so their length does not depend only on the names returned by the upstream catalog.

The first sitemap-wide follow-up audited all 149 non-game URLs. It identified five indexable East Asian collection pages with descriptions between 32 and 90 characters. This batch expands those pages with platform-specific controls, compatibility and save guidance:

- `zh-TW/arcade-games`
- `ja/arcade-games`
- `ko/arcade-games`
- `ja/ps1-games`
- `ko/ps1-games`

The second sitemap-wide batch expands five more self-canonical collection pages that remained between 49 and 100 characters:

- `zh-TW/n64-games`
- `zh-TW/nes-games`
- `ja/gba-games`
- `ja/n64-games`
- `zh-CN/ps1-games`

The third sitemap-wide batch expands all eight indexable non-English PS1 compatibility checks. Each description now explains the tested APIs, the limits of feature detection, and the next action before loading a game or ROM file:

- `zh-CN/ps1-compatibility`
- `zh-TW/ps1-compatibility`
- `ja/ps1-compatibility`
- `ko/ps1-compatibility`
- `es/ps1-compatibility`
- `pt/ps1-compatibility`
- `fr/ps1-compatibility`
- `de/ps1-compatibility`

The fourth sitemap-wide batch updates the shared French, German and Italian collection generator. This covers Arcade, GBA, N64, NES, PS1, Sega Genesis and SNES without duplicating generic copy in each component. The new sentence asks users to verify saving or loading before a longer session, keeping every generated description within the tested snippet range.

The fifth sitemap-wide batch expands the English, Japanese, Spanish, Portuguese, French, German and Italian home descriptions. These are higher priority than legal and archive pages because each homepage is the primary discovery entry for its locale.

The sixth sitemap-wide batch completes the remaining Simplified and Traditional Chinese platform descriptions for GBA and Sega Genesis. The copy now covers platform-specific buttons, device compatibility, and save checks rather than adding generic filler.

The seventh sitemap-wide batch expands six localized About pages and five blog index pages. These pages now describe their actual discovery, controls, compatibility, guide, and save-related content instead of using a short generic label.

The eighth sitemap-wide batch prioritizes the five remaining indexable content entries below 145 characters: the Brawl Stars guide hub and two guide pages, the browser ROM guide, and the Portuguese PS1 collection. Legal-policy pages remain unchanged because they are not search-acquisition landing pages.

The ninth and final sitemap-wide batch expands the 20 remaining short legal-policy descriptions across English, Spanish, Portuguese, Simplified and Traditional Chinese, Japanese, and Korean. The legal copy, titles, canonicals, and robots directives remain unchanged; only accurate summaries of the existing policy sections are added.

The title-length follow-up scans all sitemap URLs after Bing reported two titles over 70 characters. Production contained seven indexable titles over that threshold, so all seven receive concise game-specific overrides while retaining the game name, platform, online-play intent, and brand where space permits.

The short-title follow-up reproduces Bing's 37-page total exactly: all indexable sitemap titles at 21 characters or fewer. The affected blog, About, legal, collection, and Contra pages receive a page-purpose, platform, policy-topic, or brand qualifier. A regression test covers the exact 37-title set and keeps each result between 22 and 69 characters.
