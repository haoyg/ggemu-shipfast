import { describe, expect, it } from 'vitest'

import type { Locale } from '#/lib/ggemu'
import { getLocaleGameDescription, getLocaleGameDescriptionRouteIds } from './game-locale-descriptions'
import { simplifiedCharacters } from './simplified-chinese-characters'

const translatedGameLocales = ['ja', 'ko', 'es', 'pt', 'fr', 'de', 'it'] as const satisfies ReadonlyArray<Locale>
const chineseGameLocales = ['zh-CN', 'zh-TW'] as const satisfies ReadonlyArray<Locale>

const localizedGameRouteIds = [
  '1942-cn-nes-1985',
  '1943-the-battle-of-midway-cn-nes-1988',
  '1944-cn-nes-1988',
  'animal-crossing-wild-world-nds-2005',
  'battle-city-nes-1985',
  'chinese-mahjong-html5',
  'chinese-paladin-dos-1995',
  'chobits-atashi-dake-no-hito-game-boy-advance-2002',
  'commandos-dos-1998',
  'contra-gender-swap-nes-1988',
  'contra-nes-1988',
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997',
  'crash-bandicoot-ps1-1996',
  'dad-n-me-flash-2005',
  'donkey-kong-nes-1983',
  'double-dragon-ii-revenge-nes-1989',
  'double-dragon-v-the-shadow-falls-jaguar-1994',
  'doudizhu-gcoin-html5-2013',
  'doudizhu-html5-2013',
  'fire-emblem-the-blazing-blade-gba-2003',
  'flame-dragon-knight-2-dos-1995',
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994',
  'from-tv-animation-slam-dunk-2-snes-1995',
  'gals-panic-arcade',
  'geometry-dash-advance-gba-2025',
  'ghost-chaser-densei-snes-1994',
  'harry-potter-and-the-philosopher-s-stone-ps1-2001',
  'hikaru-no-go-gba-2002',
  'hong-kong-mahjong-html5',
  'international-superstar-soccer-pro-ps1-1997',
  'jackal-nes-1988',
  'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001',
  'jin-yong-heroes-2-enhanced-flash-2006',
  'jin-yong-heroes-3-flash-2009',
  'jin-yong-qun-xia-zhuan-dos-1996',
  'king-of-gladiator-arcade-2002',
  'labrador-and-his-friends-nintendo-ds-2009',
  'life-force-nes-1988',
  'light-and-darkness-crystal-conflict-nes-2003',
  'lilo-stitch-trouble-in-paradise-ps1-2002',
  'magic-tower-flash-2000',
  'mahjong-academy-arcade-1989',
  'mahjong-chao-ji-man-guan-2-arcade-2002',
  'maplestory-ds-nds-2010',
  'mario-and-luigi-superstar-saga-gba-2003',
  'metal-gear-2030-cn-gbc',
  'mother-2-deluxe-snes-1994',
  'murdoku-html5-2026',
  'naruto-shippuden-ultimate-impact-psp-2011',
  'neighbours-from-hell-flash-2003',
  'new-super-mario-bros-nds-2006',
  'paperboy-n64-1999',
  'parasite-eve-ps1-1998',
  'pipi-and-bibis-other-1991',
  'pixeltris-html5-2026',
  'pok-mon-heartgold-version-nds-2009',
  'pokemon-emerald-gba-2004',
  'pokemon-firered-game-boy-advance-2004',
  'pokemon-leafgreen-game-boy-advance-2004',
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005',
  'pokemon-ruby-gba-2002',
  'pokemon-team-rocket-game-boy-advance-2000',
  'prince-of-persia-the-sands-of-time-java-2003',
  'professor-layton-and-the-curious-village-nds-2007',
  'ra2web-html5-2026',
  'rainbow-six-rogue-spear-gba-2002',
  'rhythm-heaven-nds-2008',
  'rhythm-tengoku-japan-gba-2006',
  'rich-man-3-dos-1996',
  'richman-2-dos-1993',
  'richman-4-java-2005',
  'roadster-rush-html5-2020',
  'romance-of-the-three-kingdoms-iv-dos-1994',
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003',
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988',
  'saiyuki-tang-sanzang-nes-1996',
  'saiyuuki-world-nes-1991',
  'san-guo-qun-ying-zhuan-2-html5-1998',
  'sanguosha-html5-2011',
  'satomi-hakkenden-cn-nes-1989',
  'shonen-jump-s-one-piece-gba-2005',
  'sichuan-mahjong-html5',
  'space-is-key-flash-2011',
  'spider-man-2-nds-2004',
  'spin-master-arcade-1993',
  'super-mario-bros-nes-1985',
  'super-mario-bros-the-lost-levels-enhanced-snes-1993',
  'taiwan-mahjong-16-tile-html5',
  'tekken-ps1-1995',
  'tenchu-2-birth-of-the-stealth-assassins-ps1-2000',
  'the-killing-blade-arcade-1998',
  'the-legend-of-sword-and-saber-arcade-2003',
  'the-legend-of-the-condor-heroes-ps1-2000',
  'theme-hospital-dos-1997',
  'three-wonders-arcade-1991',
  'tom-and-jerry-in-house-trap-ps1-2000',
  'warriors-of-fate-ii-arcade-1992',
  'warriors-of-fate-ii-sanjiansheng-arcade-1993',
  'xian-jian-qi-xia-zhuan-gba-2001',
  'xiangqi-traveler-html5-2026',
  'xuan-yuan-sword-dos-1990',
  'xuan-yuan-sword-ii-dos-1994',
  'yan-loong-story-flash-2008',
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009',
  'yanlong-chuanshuo-2-shuang-long-flash-2009',
  'yanlong-chuanshuo-3-chifeng-flash-2010',
  'yanlong-chuanshuo-3-shuang-yan-flash-2009',
]


// The two titles that only had copy in some of the translated locales.
const extraGameRouteIds = {
  ja: ['onet-master-html5'],
  ko: ['onet-master-html5', 'taiko-no-tatsujin-taiko-web-html5-2011'],
  es: ['onet-master-html5', 'taiko-no-tatsujin-taiko-web-html5-2011'],
  pt: ['onet-master-html5', 'taiko-no-tatsujin-taiko-web-html5-2011'],
  fr: ['taiko-no-tatsujin-taiko-web-html5-2011'],
  de: ['onet-master-html5', 'taiko-no-tatsujin-taiko-web-html5-2011'],
  it: ['onet-master-html5', 'taiko-no-tatsujin-taiko-web-html5-2011'],
} satisfies Record<(typeof translatedGameLocales)[number], string[]>

const englishGameRouteIds = [
  '1945-iii-arcade-2000',
  '24-jack-bauer-java-2006',
  '3d-pinball-space-cadet-html5-1995',
  '3d-tetris-vb-1996',
  'amazing-spider-man-the-web-of-fire-32x-1996',
  'amazing-spider-man-vs-kingpin-segacd-1993',
  'android-assault-segacd-1994',
  'angry-birds-2-html5-2015',
  'angry-birds-html5-2009',
  'animal-crossing-wild-world-nds-2005',
  'asphalt-4-elite-racing-java-2008',
  'asphalt-6-adrenaline-java-2010',
  'assassins-creed-java-2007',
  'atari-karts-jaguar-1995',
  'bad-piggies-hd-flash-2012',
  'baseball-stars-color-ngpc-1999',
  'big-bang-pro-wrestling-ngpc-1999',
  'bleach-vs-naruto-3-01-flash-2007',
  'bleach-vs-naruto-35b-flash-2015',
  'bloxorz-flash-2007',
  'bomberman-nes-1985',
  'break-block-html5',
  'brotato-html5-2022',
  'brothers-in-arms-symbian-2006',
  'bubsy-in-fractured-furry-tales-jaguar-1995',
  'bust-a-move-pocket-ngpc-1999',
  'cadillacs-and-dinosaurs-arcade-1993',
  'call-of-duty-black-ops-nds-2010',
  'cannon-fodder-jaguar-1995',
  'captain-america-and-the-avengers-arcade-1991',
  'captain-commando-arcade-1991',
  'captain-tsubasa-vol-ii-super-striker-nes-1990',
  'carrier-air-wing-arcade',
  'castle-of-magic-java-2008',
  'castlevania-harmony-of-dissonance-gba',
  'cat-mario-flash-2007',
  'championship-lode-runner-nes-1985',
  'chaotix-knuckles-s-chaotix-32x-1995',
  'chip-n-dale-rescue-rangers-nes-1990',
  'choo-choo-world-html5-2017',
  'circus-charlie-nes-1984',
  'city-hunter-pce',
  'coin-pusher-html5-2024',
  'command-conquer-red-alert-dos-1996',
  'commandos-behind-enemy-lines-dos-1998',
  'contra-1987-arcade-1987',
  'contra-gender-swap-nes-1988',
  'contra-hard-corps-genesis-1994',
  'contra-nes-1988',
  'cooking-mama-nds-2006',
  'cool-cool-jam-ngpc-1999',
  'counter-strike-1-6-html5-1999',
  'crimson-room-flash-2004',
  'crusader-of-centy-genesis-1994',
  'crush-roller-ngpc-1999',
  'cyber-snake-html5',
  'cybermorph-jaguar-1994',
  'dark-arms-beast-buster-1999-ngpc-1999',
  'david-robinsons-supreme-court-genesis-1992',
  'daytona-usa-saturn-1995',
  'decor-life-home-design-game-html5',
  'deep-fear-saturn-1998',
  'defender-2000-jaguar-1996',
  'deliciously-dark-escape-html5',
  'detana-twinbee-pce-1992',
  'dicing-knight-wsc-1999',
  'dig-dug-other-1982',
  'dj-max-emotional-sense-html5-2012',
  'doodle-shooter-html5-2020',
  'doom-jaguar-1994',
  'double-dragon-advance-gba-2003',
  'double-dragon-ii-nes-1989',
  'double-dragon-ii-the-revenge-arcade-1988',
  'double-dragon-v-the-shadow-falls-jaguar-1994',
  'dragon-ball-advance-adventure-gba-2004',
  'dragon-ball-gt-transformation-cn-gba-2005',
  'dragon-the-bruce-lee-story-jaguar-1995',
  'dragons-shadow-over-mystara-arcade-1996',
  'dragons-tower-of-doom-arcade-1994',
  'dream-house-html5',
  'earthworm-jim-segacd-1994',
  'echochrome-psp-2008',
  'eco-fighters-arcade-1993',
  'evolution-eternal-dungeons-ngpc-1999',
  'fancy-pants-adventures-world-4-flash-2011',
  'fantastic-night-dreams-cotton-ngpc-2000',
  'faselei-ngpc-2000',
  'fatal-fury-ngpc-1999',
  'final-fantasy-iv-wsc-2002',
  'final-fight-arcade-1989',
  'find-star-14-html5',
  'fix-it-felix-jr-genesis-1994',
  'flashback-the-quest-for-identity-jaguar-1995',
  'fleabag-vs-mutt-flash-2008',
  'flowline-an-endless-mountain-html5',
  'foosball-2018-html5',
  'from-tv-animation-one-piece-grand-battle-swan-colosseum-wsc-2002',
  'from-tv-animation-slam-dunk-2-snes-1995',
  'geometry-dash-hd-html5-2013',
  'giga-wing-arcade-1999',
  'golden-axe-arcade-1989',
  'golden-sun-gba-2001',
  'golden-sun-ii-the-lost-age-gba-2002',
  'gooby-flash',
  'good-night-mr-snoozleberg-ep1-flash-2000',
  'governor-of-poker-flash-2005',
  'grand-theft-auto-2-ps1-1999',
  'grand-theft-auto-chinatown-wars-nds-2009',
  'grand-theft-auto-iii-html5-2001',
  'grand-theft-auto-london-1969-ps1-1999',
  'grand-theft-auto-ps1-1997',
  'grand-theft-auto-v-html5-2013',
  'green-farm-3-java-2013',
  'grow-cinderella-flash',
  'grow-cube-flash-2005',
  'grow-island-flash-2004',
  'grow-nano-flash-2008',
  'grow-park-flash-2010',
  'grow-rpg-flash-2005',
  'grow-tower-flash-2009',
  'guardian-heroes-saturn-1996',
  'guardians-denjin-makai-ii-arcade-1995',
  'guilty-gear-petit-2-wsc-2001',
  'guilty-gear-petit-wsc-2000',
  'harvest-moon-ds-grand-bazaar-nds-2008',
  'hikaru-no-go-gba-2002',
  'hitman-blood-money-episode-1-vegas-java-2007',
  'hollow-knight-html5-2017',
  'i-spy-html5-2012',
  'in-the-hunt-arcade-1993',
  'indiana-jones-and-the-kingdom-of-the-crystal-skull-java-2008',
  'initial-d-ps1-1998',
  'international-superstar-soccer-pro-ps1-1997',
  'international-superstar-soccer-snes-1995',
  'iron-soldier-2-jaguar-1996',
  'iron-soldier-jaguar-1994',
  'jackal-nes-1988',
  'jammit-genesis-1994',
  'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001',
  'jojo-s-bizarre-adventure-ps1-1998',
  'jungle-jump-html5',
  'jurassic-park-genesis-1993',
  'kaze-no-klonoa-moonlight-museum-ws-2000',
  'king-of-fighters-10th-anniversary-2005-other-2005',
  'king-of-fighters-r2-ngpc-1999',
  'king-of-gladiator-arcade-2002',
  'kingdom-rush-flash-2011',
  'kingdom-rush-frontiers-flash-2013',
  'kirby-and-the-amazing-mirror-gba-2004',
  'kirby-in-sonic-the-hedgehog-genesis',
  'kirby-squeak-squad-nds-2006',
  'knights-of-the-round-arcade-1991',
  'knights-of-valour-plus-arcade-1999',
  'kodingergoy-html5',
  'landstalker-genesis-1992',
  'langrisser-iii-saturn-1996',
  'last-blade-beyond-destiny-ngpc-2000',
  'leaf-me-alone-flash',
  'left-4-dead-flash-flash',
  'level-devil-html5-2015',
  'life-force-nes-1988',
  'lightening-force-quest-for-the-darkstar-genesis-1995',
  'loco-roco-psp-2006',
  'lode-runner-nes-1984',
  'lunar-eternal-blue-saturn-1995',
  'mahjong-chao-ji-man-guan-2-arcade-2002',
  'maplestory-html5-2003',
  'mappy-nes-1984',
  'mario-clash-vb-1995',
  'mario-kart-ds-nds-2005',
  'mario-s-tennis-vb-1995',
  'mario-teaches-typing-dos-1992',
  'max-payne-html5-2001',
  'mcdonalds-treasure-land-adventure-genesis-1993',
  'metal-gear-2030-cn-gbc',
  'metal-gear-solid-gbc-2000',
  'metal-slug-1st-mission-ngpc-1999',
  'metal-slug-2-arcade-1998',
  'metal-slug-2nd-mission-ngpc-1999',
  'metal-slug-3-arcade-2000',
  'metal-slug-7-nds-2008',
  'metal-slug-advance-gba-2004',
  'michael-jackson-s-moonwalker-sms-1990',
  'micro-waver-html5',
  'minecraft-26-html5-2026',
  'minecraft-offline-edition-html5-2011',
  'missile-command-3d-jaguar-1995',
  'mortal-kombat-ii-32x-1995',
  'mother-2-deluxe-snes-1994',
  'mu-online-html5-2001',
  'mugen-html5-1999',
  'my-friend-pedro-flash-2014',
  'naruto-shippuden-ninja-council-4-nds-2009',
  'naruto-shippuden-ultimate-impact-psp-2011',
  'nba-jam-tournament-edition-jaguar-1995',
  'need-for-speed-most-wanted-nds-2005',
  'need-for-speed-prostreet-nds-2007',
  'nekketsu-kakutou-densetsu-nes-1992',
  'nekketsu-koukou-soccer-bu-world-cup-hen-nes-1990',
  'neo-bomber-man-arcade-1997',
  'neo-turf-masters-ngpc-1999',
  'nettou-the-king-of-fighters-96-gb-1997',
  'new-adventure-island-pce-1992',
  'new-super-mario-bros-nds-2006',
  'ninja-gaiden-gg-1991',
  'ninja-ryuuken-den-pce-1990',
  'nintendogs-labrador-friends-nds-2005',
  'ouigo-pinball-html5',
  'out-zone-arcade-1990',
  'parasite-eve-ps1-1998',
  'patapon-2-don-chaka-psp-2009',
  'patapon-psp-2007',
  'pepsiman-ps1-1999',
  'phoenix-wright-ace-attorney-case-1-java-2007',
  'photo-y2k-arcade-1999',
  'pinball-fds-1983',
  'pitfall-the-mayan-adventure-jaguar-1994',
  'pocket-tennis-color-ngpc-1999',
  'pokemon-gold-gbc-1999',
  'pokemon-silver-gbc-1999',
  'pokemon-unbound-gba-2020',
  'pokemon-white-2-nds-2012',
  'poker-battle-html5',
  'pool-battle-html5',
  'populous-dos-1989',
  'populous-ii-dos-1993',
  'portal-the-flash-version-flash-2006',
  'power-drive-rally-jaguar-1995',
  'prince-of-persia-the-two-thrones-java-2005',
  'princess-crown-saturn-1997',
  'pro-wrestling-sms-1986',
  'protector-special-edition-jaguar-2020',
  'puzzle-link-2-ngpc-2000',
  'puzzle-link-ngpc-1999',
  'q-jiang-shui-hu-ta-fang-wu-shuang-hd-java-2012',
  'quackshot-starring-donald-duck-genesis-1991',
  'raiden-arcade-1990',
  'rainbow-six-rogue-spear-gba-2002',
  'rambo-first-blood-part-ii-sms-1986',
  'rambo-iii-sms-1989',
  'rayman-jaguar-1995',
  'resident-evil-3-nemesis-ps1-1999',
  'rhythm-heaven-nds-2008',
  'rhythm-tengoku-gold-nds-2008',
  'rhythm-tengoku-japan-gba-2006',
  'richman-4-java-2005',
  'ride-tales-html5-2026',
  'roadster-rush-html5-2020',
  'rockman-battle-fighters-ngpc-1999',
  'rockman-exe-ws-wsc-2003',
  'rockman-forte-challenger-from-the-future-wsc-1999',
  'rolling-thunder-other-1986',
  'rusty-lake-roots-flash-2016',
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003',
  'saiyuki-journey-west-ps1-1999',
  'saiyuuki-world-nes-1991',
  'sakura-wars-2-thou-shalt-not-die-saturn-1998',
  'sakura-wars-hanagumi-taisen-columns-saturn-1997',
  'sakura-wars-saturn-1996',
  'samurai-shodown-ii-arcade',
  'samurai-showdown-2-ngpc-2000',
  'san-andreas-html5-2004',
  'sephora-pinball-html5',
  'shining-force-iii-saturn-1998',
  'shining-force-iii-scenario-2-target-child-of-god-saturn-1998',
  'shining-force-iii-scenario-3-bulzome-rising-saturn-1998',
  'shining-soul-ii-gba',
  'shinobi-ii-silent-fury-gg-1992',
  'shinobi-legions-saturn-1995',
  'shock-troopers-2nd-squad-arcade-1998',
  'shopify-pinball-html5',
  'simon-says-html5',
  'sims-2-gba-2005',
  'ski-safari-flash-2012',
  'slay-the-spire-html5-2017',
  'snk-gals-s-fighters-ngpc-2000',
  'snk-vs-capcom-card-fighters-2-expand-edtion-ngpc-2001',
  'snk-vs-capcom-card-fighters-ngpc-1999',
  'snk-vs-capcom-match-the-millennium-ngpc-1999',
  'snow-bros-arcade-1990',
  'sonic-blast-gg-1996',
  'sonic-the-hedgehog-pocket-adventure-ngpc-1999',
  'sonic-the-hedgehog-sms-1991',
  'sonic-the-hedgehog-triple-trouble-gg-1994',
  'space-is-key-flash-2011',
  'spider-man-2-nds-2004',
  'spin-master-arcade-1993',
  'starcraft-brood-war-html5-1998',
  'street-fight-iii-new-generation-arcade-1997',
  'street-fighter-arcade-1987',
  'street-fighter-ii-champion-edition-arcade-1992',
  'street-fighter-ii-the-world-warrior-other-1991',
  'streets-of-rage-genesis-1991',
  'subway-surf-web-html5-2012',
  'suma-flash-2006',
  'sunset-riders-arcade',
  'super-burnout-jaguar-1994',
  'super-contra-nes-1988',
  'super-double-dragon-snes-1992',
  'super-fighters-99-gbc-1999',
  'super-mario-3d-world-64-n64-2017',
  'super-mario-64-n64-1996',
  'super-mario-advance-gba-2001',
  'super-mario-bros-3-nes-1988',
  'super-mario-bros-crossover-flash-2010',
  'super-mario-world-snes-1990',
  'super-puzzle-fighter-ii-turbo-arcade-1996',
  'super-robot-taisen-compact-2-wsc-2000',
  'super-robot-taisen-compact-3-wsc-2001',
  'super-street-fighter-ii-arcade-1993',
  'sword-and-sandals-2-flash-2002',
  'tails-adventures-gg-1995',
  'tamaweb-html5-2026',
  'teenage-mutant-ninja-turtles-shredder-s-re-revenge-genesis-1993',
  'teenage-mutant-ninja-turtles-tournament-fighters-nes-1993',
  'teenage-mutant-ninja-turtles-turtles-in-time-arcade-1990',
  'tekken-3-ps1-1997',
  'tempest-2000-jaguar-1994',
  'tennis-no-oji-sama-genius-boys-academy-gba-2002',
  'terranigma-snes',
  'the-king-of-fighters-95-arcade-1995',
  'the-king-of-fighters-97-plus-arcade-1997',
  'the-king-of-fighters-99-arcade-1999',
  'the-king-of-fighters-kyo-ps1-1998',
  'the-last-blade-2-arcade',
  'the-last-door-flash',
  'the-legend-of-the-condor-heroes-ps1-2000',
  'the-legend-of-zelda-breath-of-the-wild-switch-2017',
  'the-legend-of-zelda-ocarina-of-time-n64-1998',
  'the-legend-of-zelda-the-minish-cap-gba-2004',
  'the-lion-king-genesis-1994',
  'the-lucky-dime-caper-starring-donald-duck-sms-1991',
  'the-punisher-arcade-2005',
  'tiny-toon-adventures-acme-all-stars-genesis-1994',
  'tiny-toon-adventures-busters-hidden-treasure-genesis-1993',
  'tmnt-return-of-the-shredder-genesis-1993',
  'tmnt-the-hyper-stone-heist-genesis-1992',
  'tmnt-tournament-fighters-genesis-1993',
  'tom-and-jerry-in-house-trap-ps1-2000',
  'tom-and-jerry-in-refriger-raiders-flash-2006',
  'tom-clancy-s-rainbow-six-vegas-java-2006',
  'tomb-raider-dos-1996',
  'tomodachi-collection-nds-2009',
  'tower-bloxx-flash',
  'towerbloxx-mycity-java-2006',
  'toy-story-2-buzz-lightyear-ps1-1996',
  'trombone-champ-switch-2022',
  'tsukihime-html5-2000',
  'tv-animation-slam-dunk-super-slams-arcade-1995',
  'ultra-vortek-jaguar-1995',
  'ultraman-messenger-of-the-land-of-light-wsc-2000',
  'urban-strike-genesis-1994',
  'val-d-is-re-skiing-and-snowboarding-jaguar-1994',
  'vapor-trail-genesis-1991',
  'vice-city-html5-2002',
  'virtual-boy-wario-land-vb-1995',
  'vs-mahjong-otome-ryouran-arcade-1998',
  'warriors-of-fate-ii-arcade-1992',
  'warriors-of-fate-ii-sanjiansheng-arcade-1993',
  'watch-out-your-behind-hunter-flash',
  'wolfenstein-3d-jaguar-1994',
  'worms-jaguar-1995',
  'wow-new-fantasia-arcade-2002',
  'wwf-wrestlemania-32x-1995',
  'x-men-arcade-1992',
  'x-men-mojo-world-gg-1996',
  'xiangqi-traveler-html5-2026',
  'yeti-sport-pingu-throw-flash-2004',
  'yie-ar-kung-fu-nes-1985',
  'yoshi-s-island-ds-nds-2006',
  'yuu-yuu-hakusho-makyo-toitsusen-sega-genesis',
  'zool-2-jaguar-1995',
]

const chineseGameRouteIds = {
  'zh-CN': [
  '1942-cn-nes-1985',
  '1943-the-battle-of-midway-cn-nes-1988',
  '1944-cn-nes-1988',
  'animal-crossing-wild-world-nds-2005',
  'chinese-mahjong-html5',
  'chinese-paladin-dos-1995',
  'chobits-atashi-dake-no-hito-game-boy-advance-2002',
  'crash-bandicoot-ps1-1996',
  'dad-n-me-flash-2005',
  'double-dragon-v-the-shadow-falls-jaguar-1994',
  'doudizhu-gcoin-html5-2013',
  'doudizhu-html5-2013',
  'fire-emblem-the-blazing-blade-gba-2003',
  'flame-dragon-knight-2-dos-1995',
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994',
  'from-tv-animation-slam-dunk-2-snes-1995',
  'ghost-chaser-densei-snes-1994',
  'hong-kong-mahjong-html5',
  'jin-yong-heroes-2-enhanced-flash-2006',
  'jin-yong-heroes-3-flash-2009',
  'jin-yong-qun-xia-zhuan-dos-1996',
  'labrador-and-his-friends-nintendo-ds-2009',
  'light-and-darkness-crystal-conflict-nes-2003',
  'magic-tower-flash-2000',
  'mahjong-academy-arcade-1989',
  'maplestory-ds-nds-2010',
  'mario-and-luigi-superstar-saga-gba-2003',
  'metal-gear-2030-cn-gbc',
  'mother-2-deluxe-snes-1994',
  'naruto-shippuden-ultimate-impact-psp-2011',
  'neighbours-from-hell-flash-2003',
  'pixeltris-html5-2026',
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005',
  'pokemon-team-rocket-game-boy-advance-2000',
  'prince-of-persia-the-sands-of-time-java-2003',
  'professor-layton-and-the-curious-village-nds-2007',
  'ra2web-html5-2026',
  'rich-man-3-dos-1996',
  'richman-2-dos-1993',
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003',
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988',
  'saiyuki-tang-sanzang-nes-1996',
  'sanguosha-html5-2011',
  'satomi-hakkenden-cn-nes-1989',
  'shonen-jump-s-one-piece-gba-2005',
  'sichuan-mahjong-html5',
  'spider-man-2-nds-2004',
  'taiwan-mahjong-16-tile-html5',
  'the-legend-of-sword-and-saber-arcade-2003',
  'tom-and-jerry-in-house-trap-ps1-2000',
  'xian-jian-qi-xia-zhuan-gba-2001',
  'xiangqi-traveler-html5-2026',
  'xuan-yuan-sword-dos-1990',
  'xuan-yuan-sword-ii-dos-1994',
  'yan-loong-story-flash-2008',
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009',
  'yanlong-chuanshuo-2-shuang-long-flash-2009',
  'yanlong-chuanshuo-3-chifeng-flash-2010',
  'yanlong-chuanshuo-3-shuang-yan-flash-2009',
  ],
  'zh-TW': [
  '1942-cn-nes-1985',
  '1943-the-battle-of-midway-cn-nes-1988',
  '1944-cn-nes-1988',
  'animal-crossing-wild-world-nds-2005',
  'chinese-mahjong-html5',
  'chinese-paladin-dos-1995',
  'chobits-atashi-dake-no-hito-game-boy-advance-2002',
  'contra-gender-swap-nes-1988',
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997',
  'crash-bandicoot-ps1-1996',
  'dad-n-me-flash-2005',
  'double-dragon-v-the-shadow-falls-jaguar-1994',
  'doudizhu-gcoin-html5-2013',
  'doudizhu-html5-2013',
  'fire-emblem-the-blazing-blade-gba-2003',
  'flame-dragon-knight-2-dos-1995',
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994',
  'from-tv-animation-slam-dunk-2-snes-1995',
  'gals-panic-arcade',
  'geometry-dash-advance-gba-2025',
  'ghost-chaser-densei-snes-1994',
  'harry-potter-and-the-philosopher-s-stone-ps1-2001',
  'hikaru-no-go-gba-2002',
  'hong-kong-mahjong-html5',
  'international-superstar-soccer-pro-ps1-1997',
  'jackal-nes-1988',
  'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001',
  'jin-yong-heroes-2-enhanced-flash-2006',
  'jin-yong-heroes-3-flash-2009',
  'jin-yong-qun-xia-zhuan-dos-1996',
  'king-of-gladiator-arcade-2002',
  'labrador-and-his-friends-nintendo-ds-2009',
  'life-force-nes-1988',
  'light-and-darkness-crystal-conflict-nes-2003',
  'lilo-stitch-trouble-in-paradise-ps1-2002',
  'magic-tower-flash-2000',
  'mahjong-academy-arcade-1989',
  'mahjong-chao-ji-man-guan-2-arcade-2002',
  'maplestory-ds-nds-2010',
  'mario-and-luigi-superstar-saga-gba-2003',
  'metal-gear-2030-cn-gbc',
  'mother-2-deluxe-snes-1994',
  'murdoku-html5-2026',
  'naruto-shippuden-ultimate-impact-psp-2011',
  'neighbours-from-hell-flash-2003',
  'new-super-mario-bros-nds-2006',
  'onet-master-html5',
  'paperboy-n64-1999',
  'parasite-eve-ps1-1998',
  'pipi-and-bibis-other-1991',
  'pixeltris-html5-2026',
  'pok-mon-heartgold-version-nds-2009',
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005',
  'pokemon-team-rocket-game-boy-advance-2000',
  'prince-of-persia-the-sands-of-time-java-2003',
  'professor-layton-and-the-curious-village-nds-2007',
  'ra2web-html5-2026',
  'rainbow-six-rogue-spear-gba-2002',
  'rhythm-heaven-nds-2008',
  'rhythm-tengoku-japan-gba-2006',
  'rich-man-3-dos-1996',
  'richman-2-dos-1993',
  'richman-4-java-2005',
  'roadster-rush-html5-2020',
  'romance-of-the-three-kingdoms-iv-dos-1994',
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003',
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988',
  'saiyuki-tang-sanzang-nes-1996',
  'saiyuuki-world-nes-1991',
  'san-guo-qun-ying-zhuan-2-html5-1998',
  'sanguosha-html5-2011',
  'satomi-hakkenden-cn-nes-1989',
  'shonen-jump-s-one-piece-gba-2005',
  'sichuan-mahjong-html5',
  'space-is-key-flash-2011',
  'spider-man-2-nds-2004',
  'spin-master-arcade-1993',
  'taiko-no-tatsujin-taiko-web-html5-2011',
  'taiwan-mahjong-16-tile-html5',
  'tekken-ps1-1995',
  'tenchu-2-birth-of-the-stealth-assassins-ps1-2000',
  'the-killing-blade-arcade-1998',
  'the-legend-of-sword-and-saber-arcade-2003',
  'the-legend-of-the-condor-heroes-ps1-2000',
  'tom-and-jerry-in-house-trap-ps1-2000',
  'warriors-of-fate-ii-arcade-1992',
  'warriors-of-fate-ii-sanjiansheng-arcade-1993',
  'xian-jian-qi-xia-zhuan-gba-2001',
  'xiangqi-traveler-html5-2026',
  'xuan-yuan-sword-dos-1990',
  'xuan-yuan-sword-ii-dos-1994',
  'yan-loong-story-flash-2008',
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009',
  'yanlong-chuanshuo-2-shuang-long-flash-2009',
  'yanlong-chuanshuo-3-chifeng-flash-2010',
  'yanlong-chuanshuo-3-shuang-yan-flash-2009',
  ],
} satisfies Record<'zh-CN' | 'zh-TW', string[]>

const routeIdsFor = (locale: (typeof translatedGameLocales)[number]) => [
  ...localizedGameRouteIds,
  ...extraGameRouteIds[locale],
]

describe('localized game descriptions', () => {
  it('covers the reviewed games in every translated locale', () => {
    for (const locale of translatedGameLocales) {
      const expected = [...localizedGameRouteIds, ...extraGameRouteIds[locale]].sort()

      expect(getLocaleGameDescriptionRouteIds(locale), locale).toEqual(expected)
      expect(expected.filter((routeId) => getLocaleGameDescription(routeId, locale)), locale).toEqual(expected)
    }
  })

  it('knows only the reviewed games', () => {
    const reviewedRouteIds = Array.from(new Set([
      ...localizedGameRouteIds,
      ...englishGameRouteIds,
      ...Object.values(chineseGameRouteIds).flat(),
    ])).sort()

    expect(getLocaleGameDescriptionRouteIds().sort()).toEqual(reviewedRouteIds)
  })

  it('covers the reviewed games in English', () => {
    const routeIds = englishGameRouteIds.filter((routeId) => getLocaleGameDescription(routeId, 'en'))

    expect(routeIds).toEqual(englishGameRouteIds)
  })

  it('keeps the English copy in English', () => {
    const wrong: string[] = []

    for (const routeId of englishGameRouteIds) {
      const description = getLocaleGameDescription(routeId, 'en') ?? ''

      if (/[　-鿿]/.test(description)) wrong.push(routeId)
      if (/[가-힯]/.test(description)) wrong.push(routeId)
      if (/[぀-ゟ゠-ヿ]/.test(description)) wrong.push(routeId)
      if (description.trim().length < 40) wrong.push(routeId)
      if (!/browser/i.test(description)) wrong.push(routeId)
    }

    expect(wrong).toEqual([])
  })

  it('covers the reviewed games in every Chinese locale', () => {
    for (const locale of chineseGameLocales) {
      const routeIds = chineseGameRouteIds[locale].filter((routeId) => getLocaleGameDescription(routeId, locale))

      expect(routeIds, locale).toEqual(chineseGameRouteIds[locale])
    }
  })

  it('keeps the Chinese copy in Chinese', () => {
    const wrong: string[] = []

    for (const locale of chineseGameLocales) {
      for (const routeId of chineseGameRouteIds[locale]) {
        const description = getLocaleGameDescription(routeId, locale) ?? ''
        const hasHangul = /[가-힯]/.test(description)
        const hasKana = /[぀-ゟ゠-ヿ]/.test(description)
        const hasHan = /[　-鿿]/.test(description)

        if (!hasHan) wrong.push(`${locale}:${routeId}`)
        if (hasHangul) wrong.push(`${locale}:${routeId}`)
        if (hasKana) wrong.push(`${locale}:${routeId}`)
        if (description.trim().length < 40) wrong.push(`${locale}:${routeId}`)
        if (!/浏览器|瀏覽器/.test(description)) wrong.push(`${locale}:${routeId}`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('keeps the Traditional Chinese copy free of Simplified characters', () => {
    const wrong: string[] = []

    for (const routeId of chineseGameRouteIds['zh-TW']) {
      const description = getLocaleGameDescription(routeId, 'zh-TW') ?? ''
      const simplified = [...new Set(description.split(''))].filter((character) => simplifiedCharacters.includes(character))

      if (simplified.length > 0) wrong.push(`${routeId}:${simplified.join('')}`)
    }

    expect(wrong).toEqual([])
  })

  it('keeps the copy in the script of its locale', () => {
    const wrong: string[] = []

    for (const locale of translatedGameLocales) {
      for (const routeId of routeIdsFor(locale)) {
        const description = getLocaleGameDescription(routeId, locale) ?? ''
        const hasHangul = /[가-힯]/.test(description)
        const hasKana = /[぀-ゟ゠-ヿ]/.test(description)
        const hasHan = /[　-鿿]/.test(description)

        if (locale === 'ja' && hasHangul) wrong.push(`${locale}:${routeId}`)
        if (locale === 'ko' && hasKana) wrong.push(`${locale}:${routeId}`)
        if (locale !== 'ja' && locale !== 'ko' && hasHan) wrong.push(`${locale}:${routeId}`)
      }
    }

    expect(wrong).toEqual([])
  })

  it('says the game runs in the browser', () => {
    const missing: string[] = []

    for (const locale of translatedGameLocales) {
      for (const routeId of routeIdsFor(locale)) {
        const description = getLocaleGameDescription(routeId, locale) ?? ''

        if (!/browser|Browser|ブラウザー|ブラウザ|브라우저|navegador|navigateur/i.test(description)) {
          missing.push(`${locale}:${routeId}`)
        }
      }
    }

    expect(missing).toEqual([])
  })

  it('keeps every description long enough to read as a page intro', () => {
    const tooShort: string[] = []

    for (const locale of translatedGameLocales) {
      for (const routeId of routeIdsFor(locale)) {
        const description = getLocaleGameDescription(routeId, locale) ?? ''

        if (description.trim().length < 40) tooShort.push(`${locale}:${routeId}`)
      }
    }

    expect(tooShort).toEqual([])
  })

  it('returns nothing for a game outside the reviewed list', () => {
    expect(getLocaleGameDescription('sonic-the-hedgehog-ps1-1991', 'ja')).toBeUndefined()
  })
})
