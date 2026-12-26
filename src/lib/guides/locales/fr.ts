import type { Guide, GuidesUiCopy } from '#/lib/guides/types'

export const frGuides: Record<string, Guide> = {
  'browser-retro-gaming-guide': {
    title: 'Guide des jeux rétro dans le navigateur : lancez-vous en quelques minutes',
    description: 'Jouez aux jeux rétro dans votre navigateur. Choisissez une plateforme selon votre temps, les commandes clavier ou manette, et la gestion des sauvegardes.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['La NES est une famille de consoles 8 bits ; la SNES est passée à une conception 16 bits.', 'La Game Boy Advance est sortie en 2001 et a été pensée pour des sessions portables courtes.', 'La compatibilité dans le navigateur dépend du lecteur intégré et du titre : elle peut varier d’un jeu à l’autre.'],
    faqs: [
      { question: 'Dois-je télécharger un émulateur ?', answer: 'Non. Les titres compatibles s’ouvrent directement dans le navigateur. Le lecteur exact, les commandes et la prise en charge des appareils peuvent varier selon le jeu.' },
      { question: 'Quelle plateforme est la mieux adaptée à une session courte ?', answer: 'Les jeux NES, arcade et beaucoup de jeux GBA démarrent généralement plus facilement pour une session courte ; les gros jeux PS1 et N64 apprécient souvent une manette et plus de temps.' },
    ],
    sources: [
      { label: 'Histoire de Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'Histoire de la Game Boy Advance', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
    ],
    sections: [
      { heading: 'Choisissez la bonne plateforme', paragraphs: ['Commencez par la NES, la SNES, la Game Boy Advance ou les jeux arcade lorsque vous voulez une session courte. Les jeux PlayStation 1 et Nintendo 64 demandent généralement plus de temps de chargement et fonctionnent mieux sur une connexion stable.', 'Utilisez les collections par plateforme pour comparer les commandes, la durée des parties et le style des jeux disponibles avant d’ouvrir un titre.'] },
      { heading: 'Rendez la lecture dans le navigateur fiable', paragraphs: ['Utilisez une version récente de Chrome, Edge, Safari ou Firefox. Fermez les onglets inutilisés lorsqu’un jeu demande davantage de mémoire, et gardez l’onglet du lecteur visible pendant le démarrage.', 'Une manette Bluetooth ou USB est utile pour les jeux d’action. Les commandes clavier suffisent généralement pour les jeux de réflexion, de carte et au tour par tour.'] },
      { heading: 'Sauvegardez votre progression', paragraphs: ['De nombreux lecteurs intègrent leur propre menu de sauvegarde. Sauvegardez avant de quitter la page et évitez de vider le stockage du site si vous voulez conserver vos sauvegardes de navigateur.'] },
    ],
    links: [{ label: 'Parcourir les jeux NES', href: '/$locale/nes-games' }, { label: 'Parcourir les jeux GBA', href: '/$locale/gba-games' }, { label: 'Lire le guide des manettes', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'retro-game-controller-guide': {
    title: 'Guide des manettes rétro pour jouer dans le navigateur',
    description: 'Choisissez entre clavier, tactile ou manette pour les jeux rétro. Apprenez quand les sticks analogiques et les boutons d’épaule sont utiles, et que vérifier en cas de commandes inertes.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Les disposition NES et Game Boy demandent un pave directionnel plus un petit nombre de boutons de face.', 'La SNES ajoute X, Y, L et R, ce qui rend une manette physique plus utile.', 'Les jeux PlayStation et N64 reposent davantage sur les déplacements analogiques et gagnent à être joués à la manette.'],
    faqs: [
      { question: 'Pourquoi ma manette ne répond-elle pas ?', answer: 'Cliquez d’abord dans le lecteur de jeu, reconnectez la manette et vérifiez le menu des commandes du lecteur. Les navigateurs détectent en général une manette de façon plus fiable lorsqu’elle est connectée avant le démarrage du jeu.' },
      { question: 'Une manette est-elle obligatoire ?', answer: 'Non. De nombreux jeux fonctionnent au clavier, mais les manettes sont plus confortables pour les jeux qui utilisent des boutons d’épaule, des déplacements analogiques ou des changements de direction rapides.' },
    ],
    sources: [{ label: 'Histoire des manettes Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' }],
    sections: [
      { heading: 'Commandes clavier et tactiles', paragraphs: ['Les commandes clavier sont pratiques pour les sessions rapides. Utilisez une disposition complète lorsqu’un jeu réclame des boutons d’épaule ou plusieurs touches simultanées. Sur mobile, les commandes tactiles conviennent mieux aux jeux lents et aux menus.', 'Avant de commencer un niveau difficile, ouvrez le menu du lecteur et confirmez la disposition des boutons. De petites différences entre plateformes peuvent changer la touche associée à Start, Select ou à un bouton d’épaule.'] },
      { heading: 'Choisir une manette', paragraphs: ['Une manette standard XInput ou Bluetooth couvre la plupart des navigateurs modernes. Le pave directionnel est généralement plus confortable que le stick analogique pour les titres NES, SNES et Game Boy.', 'Préférez une connexion filaire si le délai de réponse compte. Gardez la manette branchée avant d’ouvrir le lecteur afin que le navigateur la détecte de façon constante.'] },
      { heading: 'Résoudre les problèmes de commande', paragraphs: ['Si les boutons ne font rien, cliquez d’abord dans le lecteur, vérifiez l’invite d’autorisation du navigateur et reconnectez la manette. Testez un second titre pour savoir si le problème est propre à une plateforme.'] },
    ],
    links: [{ label: 'Jouer à des jeux SNES', href: '/$locale/snes-games' }, { label: 'Jouer à des jeux arcade', href: '/$locale/arcade-games' }, { label: 'Comprendre le jeu dans le navigateur', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'nes-vs-snes-games': {
    title: 'NES ou SNES : quelle bibliothèque classique vous convient ?',
    description: 'Comparez les jeux NES et SNES selon les commandes, le style visuel et la durée des sessions. Trouvez la bibliothèque adaptée aux défis rapides comme aux aventures plus longues.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Nintendo a lancé le Super Famicom au Japon en 1990 ; le nom SNES a suivi sur les autres marchés.', 'Les cartouches SNES pouvaient embarquer des puces d’amélioration comme Super FX, qui permettaient des effets polygonaux dans certains titres.', 'Les deux bibliothèques diffèrent par la disposition des commandes, les capacités audiovisuelles et l’échelle habituelle des jeux.'],
    faqs: [
      { question: 'Les jeux SNES sont-ils toujours plus longs que les jeux NES ?', answer: 'Pas toujours. Les deux systèmes proposent des jeux courts façon arcade et des aventures plus longues, mais la bibliothèque SNES compte davantage de titres conçus autour de commandes supplémentaires et d’une ambition audiovisuelle plus large.' },
      { question: 'La même manette peut-elle servir pour les deux ?', answer: 'Oui. Une manette moderne peut mapper les commandes pour les deux, mais les jeux SNES utilisent généralement plus de boutons de face et d’épaule que les jeux NES.' },
    ],
    sources: [{ label: 'Histoire du Super Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Super-Nintendo/Super-Nintendo-627040.html' }],
    sections: [
      { heading: 'Qu’est-ce qui distingue la NES ?', paragraphs: ['Les jeux NES mettent l’accent sur des commandes simples, des objectifs lisibles et des niveaux compacts. C’est un bon choix si vous voulez une session rapide dans le navigateur ou si vous faites découvrir le design 8 bits à quelqu’un.', 'La disposition réduite des boutons rend la lecture au clavier simple, même si les jeux de plateforme gagnent tout de même à être joués à la manette.'] },
      { heading: 'Quand la SNES est le meilleur choix', paragraphs: ['La SNES ajoute des couleurs plus riches, un son plus travaillé et des jeux conçus autour de quatre boutons de face et des commandes d’épaule. Sa bibliothèque convient bien aux sessions plus longues et aux classiques coopératifs.', 'Choisissez la SNES si vous voulez davantage d’exploration, des systèmes de combat plus profonds ou un large choix de jeux de rôle et de course.'] },
      { heading: 'Une façon simple de choisir', paragraphs: ['Commencez par la NES pour des défis courts et concentrés. Passez à la SNES quand vous voulez de plus vastes mondes ou des commandes plus complexes. Les deux collections sont faciles à parcourir par genre et par titre.'] },
    ],
    links: [{ label: 'Découvrir les jeux NES', href: '/$locale/nes-games' }, { label: 'Découvrir les jeux SNES', href: '/$locale/snes-games' }, { label: 'Comparer d’autres plateformes', href: '/$locale/guides/retro-platform-comparison' }],
  },
  'retro-platform-comparison': {
    title: 'Comparatif des plateformes rétro : NES, GBA, PS1 et N64',
    description: 'Comparez NES, SNES, GBA, PS1 et N64 dans le navigateur. Les commandes, la durée des sessions et la compatibilité des appareils guident votre choix.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['La Game Boy Advance est sortie en 2001 comme console portable de nouvelle génération de Nintendo.', 'La PlayStation originale est sortie au Japon le 3 décembre 1994 et utilisait des logiciels sur CD-ROM.', 'La Nintendo 64 est une console 3D sur cartouches dont le stick analogique est central dans de nombreux jeux.'],
    faqs: [
      { question: 'Quelle plateforme est la plus facile à jouer au clavier ?', answer: 'Les jeux NES et GBA utilisent généralement moins de commandes simultanées. Les jeux N64 et de nombreux jeux PlayStation sont plus confortables à la manette, en raison des déplacements analogiques et des boutons supplémentaires.' },
      { question: 'Une plateforme détermine-t-elle la compatibilité dans le navigateur ?', answer: 'Pas à elle seule. La compatibilité dépend du titre concerné et du lecteur intégré : consultez donc la page de chaque jeu avant de supposer qu’une plateforme se comporte toujours de la même façon.' },
    ],
    sources: [
      { label: 'Histoire de la Game Boy Advance', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
      { label: 'Histoire de la PlayStation 1994', href: 'https://www.playstation.com/en-us/playstation-history/1994-ps-one/' },
    ],
    sections: [
      { heading: 'NES et SNES', paragraphs: ['La NES est idéale pour une action 8 bits concise et des défis façon arcade. La SNES ajoute des boutons, une présentation audiovisuelle plus riche et des aventures plus longues.'] },
      { heading: 'Game Boy Advance', paragraphs: ['La GBA est un compromis polyvalent : des sessions à la taille d’un appareil portable, de solides jeux de plateforme et une vaste bibliothèque de jeux de rôle. Ses jeux se lancent facilement sur un téléphone ou un portable.'] },
      { heading: 'PlayStation 1 et Nintendo 64', paragraphs: ['PS1 et N64 proposent des mondes 3D plus vastes et des commandes plus exigeantes. Ils conviennent mieux à une lecture sur ordinateur, avec une connexion stable et une manette. Consultez la page de compatibilité lorsqu’un titre demande un traitement particulier.'] },
    ],
    links: [{ label: 'Parcourir les jeux GBA', href: '/$locale/gba-games' }, { label: 'Parcourir les jeux PS1', href: '/$locale/ps1-games' }, { label: 'Parcourir les jeux N64', href: '/$locale/n64-games' }],
  },
  'game-boy-browser-guide': {
    title: 'Jouer aux jeux Game Boy dans le navigateur : un guide concret',
    seoTitle: 'Jouez aux jeux Game Boy dans votre navigateur : guide pratique',
    description: 'Choisissez votre premier jeu Game Boy ou Game Boy Color et jouez dans le navigateur. Commandes, sauvegardes et conseils selon la console.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'La Game Boy est sortie en 1989 avec un écran de 160 sur 144 pixels qui dessinait tout en quatre nuances de gris.',
      'La Game Boy Color est arrivée en 1998 avec une palette couleur et un écran rétroéclairé, en conservant les huit mêmes boutons.',
      'Une Game Boy Color fait tourner les cartouches d’origine de la Game Boy, si bien que les deux bibliothèques partagent la même disposition de commandes.',
    ],
    faqs: [
      { question: 'Faut-il installer un émulateur pour jouer aux jeux Game Boy dans le navigateur ?', answer: 'Non. Les titres pris en charge se lancent depuis leur propre page de jeu dans un navigateur récent : rien à installer et aucun compte à créer avant de commencer.' },
      { question: 'Les jeux Game Boy et Game Boy Color sont-ils regroupés dans la même liste ?', answer: 'Oui. La collection Game Boy réunit les deux catalogues côte à côte, car la console colorée fait tourner les cartouches d’origine et les deux partagent les mêmes boutons.' },
      { question: 'Un jeu Game Boy fonctionne-t-il sur un téléphone ?', answer: 'Beaucoup d’entre eux oui. Le petit écran et le nombre réduit de boutons conviennent bien au tactile, mais certains titres attendent un clavier ou une manette : lisez la note sur les appareils affichée sur la page du jeu avant de lancer la partie.' },
      { question: 'Peut-on sauvegarder sa progression dans un jeu Game Boy ?', answer: 'Cela dépend du titre. Certains enregistrent tout seuls, d’autres ne gardent que la session en cours, et le lecteur du navigateur peut proposer une sauvegarde rapide à part. Testez l’enregistrement et le rechargement avant de vous lancer dans une longue aventure.' },
    ],
    sources: [
      { label: 'Histoire du matériel Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
    ],
    sections: [
      { heading: 'Ce que les deux consoles ont vraiment changé', paragraphs: ['La Game Boy de 1989 était austère par choix : un écran matriciel de 160 sur 144 pixels, quatre nuances de gris, et des jeux qui ne demandaient qu’un pave directionnel et deux boutons. Cette sobriété explique que le catalogue contienne des énigmes qui tiennent dans une pause café comme des jeux de rôle qui durent des semaines.', 'La Game Boy Color de 1998 a gardé la forme de la machine et ses huit boutons, et a changé l’image. La couleur et l’écran rétroéclairé ont facilité la lecture des jeux de plateforme et des combats de monstres, et toutes les cartouches Game Boy d’origine continuaient de fonctionner.'] },
      { heading: 'Jouer à un jeu Game Boy dans le navigateur', paragraphs: ['Ouvrez un jeu depuis la collection Game Boy : le lecteur s’ouvre dans la page elle-même. Aucun émulateur à télécharger, aucun installeur à lancer, aucun compte à créer, et le site ne prélève aucune somme. Tous les titres ne se comportent pas pareil : la compatibilité dépend du jeu et du lecteur intégré.', 'La disposition des commandes compte davantage que la machine. Le pave directionnel et les boutons A et B forment tout le vocabulaire de la plupart de ces jeux, si bien qu’un clavier ou une manette avec un vrai pave directionnel convient tout de suite. Commencez par une courte énigme ou un jeu de plateforme, cela vous dira si la correspondance vous va avant de vous engager dans une quête plus longue.'] },
      { heading: 'Choisir un premier jeu et prévoir la durée', paragraphs: ['Tetris DX est un bon point de départ pour une session courte : les règles sont comprises en quelques secondes et une partie se termine vite, ce qui permet de vérifier que la rotation et la chute des pièces conviennent à votre installation.', 'Pokémon Gold représente le choix inverse. C’est un jeu de rôle qui annonce un long voyage, alors autant tester la sauvegarde et le rechargement avant de quitter la première ville. Une fois les commandes validées, la collection est triée par genre et par popularité : les deux genres de premier jeu sont à un clic l’un de l’autre.'] },
      { heading: 'Sauvegardes, téléphones et manettes', paragraphs: ['Les longues sessions tiennent à la sauvegarde. Certains de ces titres enregistrent d’eux-mêmes, d’autres ne conservent que la session ouverte sur le moment, et le lecteur peut ajouter une sauvegarde rapide. Un test de sauvegarde et de rechargement dans les dix premières minutes coûte peu et peut vous faire gagner une soirée.', 'Sur un téléphone, l’écran tactile se débrouille bien avec le pave directionnel et les deux boutons, puisque le matériel d’origine demandait si peu. Sur un ordinateur portable, une manette avec un pave directionnel est plus agréable que les flèches pour les jeux d’action, et pour les longs jeux de rôle une manette filaire garde une entrée stable.'] },
    ],
    links: [{ label: 'Parcourir les jeux Game Boy', href: '/$locale/game-boy-games' }, { label: 'Jouer à Tetris DX', href: '/$locale/games/tetris-dx-gb-1998' }, { label: 'Jouer à Pokémon Gold', href: '/$locale/games/pokemon-gold-gbc-1999' }, { label: 'Lire le guide des manettes rétro', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'how-browser-game-saves-work': {
    title: 'Comment fonctionnent les sauvegardes des jeux dans le navigateur',
    description: 'Découvrez la différence entre sauvegardes internes et états d’émulateur. Pourquoi les profils et les données effacées comptent, et quand exporter une copie.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Une sauvegarde interne est écrite par le système de sauvegarde du jeu lui-même ; un état de sauvegarde capture la mémoire de l’émulateur à un instant donné.', 'Le stockage du navigateur est limité à un site et à un profil de navigateur : la navigation privée ou l’effacement des données du site peut supprimer votre progression locale.', 'La compatibilité des états de sauvegarde peut changer quand l’émulateur intégré ou le cœur de jeu évolue.'],
    faqs: [
      { question: 'Ma sauvegarde me suivra-t-elle dans un autre navigateur ?', answer: 'En général non. Le stockage du navigateur est généralement isolé par profil et par site. Utilisez la fonction d’export lorsque le lecteur vous le propose.' },
      { question: 'Les états de sauvegarde sont-ils les mêmes que les sauvegardes internes ?', answer: 'Non. Une sauvegarde interne utilise le système de sauvegarde d’origine du jeu. Un état de sauvegarde capture l’émulateur à un instant précis et est moins portable d’une version de lecteur à l’autre.' },
    ],
    sections: [
      { heading: 'Sauvegardes internes et états de sauvegarde', paragraphs: ['Une sauvegarde interne est créée par le jeu d’origine et apparaît généralement à un point de contrôle, dans un menu ou à un emplacement de sauvegarde. Un état de sauvegarde capture la session d’émulation en cours et se révèle utile avant une section difficile.', 'Utilisez les sauvegardes internes pour la progression à long terme dès que c’est possible, et les états de sauvegarde pour le confort pendant une seule session.'] },
      { heading: 'Garder vos sauvegardes disponibles', paragraphs: ['Les sauvegardes du navigateur sont généralement stockées dans le stockage du site. N’utilisez pas la navigation privée, n’effacez pas les données du site et ne changez pas de navigateur si vous devez reprendre la même session.', 'Si un lecteur propose une option d’export, conservez un fichier de sauvegarde dans un endroit sûr et importez-le uniquement via le menu du lecteur.'] },
      { heading: 'Quand une sauvegarde disparaît', paragraphs: ['Vérifiez que vous utilisez le même navigateur et le même domaine, puis rechargez le jeu et consultez son menu de sauvegarde. Si le lecteur en amont a changé, un ancien format de sauvegarde peut ne plus être compatible.'] },
    ],
    links: [{ label: 'Jouer à des jeux GBA', href: '/$locale/gba-games' }, { label: 'Jouer à des jeux PS1', href: '/$locale/ps1-games' }, { label: 'Revenir au guide des jeux rétro', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'wasm-arcade-review': {
    title: 'Test de WASM Arcade : jeux, compatibilité et alternatives',
    seoTitle: 'Test de WASM Arcade : jeux, compatibilité et alternatives | POKOPIE',
    description: 'Un test indépendant de WASM Arcade : catalogue de jeux, compatibilité avec les navigateurs, sauvegardes locales, publicité, limites et alternatives à POKOPIE.',
    publishedAt: '2026-10-13', updatedAt: '2026-10-13',
    heroImage: {
      alt: 'Illustration originale de jeux WebAssembly exécutés dans un navigateur de bureau',
      src: '/guide-art/wasm-arcade-review.webp',
    },
    notice: 'Page éditoriale indépendante. POKOPIE n’est ni affilié à WASM Arcade, ni approuvé ou sponsorisé par celui-ci. Cette page n’héberge ni n’intègre ses jeux.',
    externalLink: { href: 'https://wasmarcade.com/', label: 'Visiter le site officiel de WASM Arcade' },
    facts: [
      'WASM Arcade se présente comme une archive gratuite et non officielle de jeux pour navigateur, plutôt que comme une boutique ou un service d’éditeur officiel.',
      'Le 13 octobre 2026, son catalogue public recensait 1 082 entrées réparties entre les collections PC, Neo Geo, Capcom arcade, les classiques d’arcade et les jeux Flash.',
      'Les totaux du catalogue, les versions individuelles, le comportement publicitaire et la prise en charge des navigateurs peuvent changer : consultez les pages officielles avant de vous fier à un jeu en particulier.',
    ],
    comparison: [
      { item: 'Jeux PC', officialDescription: 'Cinq entrées étaient listées : GTA V, GTA: Vice City, GTA III, The Simpsons: Hit & Run et Minecraft.', practicalNote: 'Ce sont les entrées les plus exigeantes et elles sont présentées avant tout pour les navigateurs de bureau actuels.' },
      { item: 'Neo Geo', officialDescription: 'Le catalogue recensait 90 jeux.', practicalNote: 'Cette section est organisée comme une collection arcade émulée plutôt que comme un ensemble de ports PC natifs.' },
      { item: 'Arcade Capcom', officialDescription: 'Le catalogue recensait 62 titres CPS1, CPS2 et CPS3.', practicalNote: 'Les commandes et les performances dépendent du navigateur, de l’appareil et de la configuration de l’émulateur.' },
      { item: 'Classiques d’arcade', officialDescription: 'Le catalogue recensait 75 jeux issus de plusieurs familles de matériel d’arcade.', practicalNote: 'Le clavier peut suffire, mais beaucoup de jeux d’arcade sont plus confortables à la manette.' },
      { item: 'Jeux Flash', officialDescription: 'Le catalogue recensait 850 jeux exécutés via Ruffle.', practicalNote: 'La compatibilité de Ruffle varie, car certaines fonctionnalités Flash d’origine ne sont pas implémentées dans tous les jeux.' },
    ],
    sections: [
      {
        heading: 'Qu’est-ce que WASM Arcade ?',
        paragraphs: [
          'WASM Arcade est un site tiers qui regroupe plusieurs types de jeux jouables dans le navigateur sous un même catalogue. Ce nom renvoie à WebAssembly, une technologie de navigateur capable d’exécuter du code compilé dans une page web. Le site indique que sa collection comprend des moteurs de jeu natifs ou réimplémentés, de l’émulation arcade et des jeux Flash exécutés via Ruffle.',
          'Cette distinction compte. Toutes les entrées ne reposent pas sur la même approche technique : la section PC cite des projets comme re3, reVC, EaglercraftX et d’autres portages WebAssembly, tandis que le catalogue arcade utilise EmulatorJS avec FinalBurn Neo et que la section Flash utilise Ruffle. « WASM Arcade » est donc le nom du site web, pas un émulateur ni un moteur de jeu unique et universel.',
        ],
      },
      {
        heading: 'Quels jeux sont listés sur WASM Arcade ?',
        paragraphs: [
          'Le catalogue officiel recensait 1 082 entrées lorsque cette page a été examinée le 13 octobre 2026. L’essentiel était constitué de jeux Flash, suivis des titres Neo Geo, Capcom et autres jeux d’arcade. La section PC, plus réduite, a attiré l’attention en listant des jeux 3D et bac à sable connus.',
          'Considérez ces chiffres comme un instantané daté, pas comme une promesse permanente. Le site a évolué pendant le test : différentes pages officielles ont brièvement affiché des totaux différents, et son catalogue peut ajouter, retirer ou reclasser des jeux. Consultez la page de collection officielle pour la liste à jour plutôt que de supposer que chaque titre cité ici restera disponible.',
        ],
      },
      {
        heading: 'Compatibilité des navigateurs et exigences matérielles',
        paragraphs: [
          'La collection PC officielle recommande une version récente de Chrome, Edge ou Firefox sur un ordinateur de bureau ou un portable, avec clavier et souris ou une manette. Sa page « à propos » mentionne aussi Safari 15.4 ou ultérieur pour la prise en charge générale de WebAssembly et de WebGL 2, mais elle décrit Chrome, Edge et Firefox sur ordinateur comme le meilleur choix pour les versions GTA.',
          'Les performances réelles ne peuvent pas être déduites du seul support du navigateur. Une page peut passer le test WebAssembly et rester lente à cause de la vitesse du processeur, des pilotes graphiques, de la mémoire disponible, des limites thermiques, des extensions ou de la taille des données du jeu. POKOPIE n’a pas testé indépendamment les versions de WASM Arcade : cette revue n’attribue donc aucune note de fréquence d’images ni de vitesse de chargement.',
        ],
      },
      {
        heading: 'Chargement, cache et sauvegardes locales',
        paragraphs: [
          'WASM Arcade indique que les données des jeux peuvent être diffusées et mises en cache dans le navigateur : la première visite peut donc demander plus de données qu’une visite ultérieure. Il n’existe pas de chiffre unique et fiable du temps de chargement, car la taille du jeu, l’état des serveurs, la vitesse de connexion, l’état du cache et les performances de l’appareil influencent tous le résultat.',
          'D’après les pages « confidentialité » et « à propos » du site, les sauvegardes sont stockées dans le stockage du navigateur et certaines pages de jeu proposent un Save Manager pour l’export et l’import. Effacer les données du site, utiliser un autre profil de navigateur ou changer d’appareil peut supprimer l’accès à votre progression locale. Exportez les sauvegardes importantes lorsque l’option est disponible, au lieu de considérer le stockage du navigateur comme une copie permanente.',
        ],
      },
      {
        heading: 'Publicité et compromis sur la confidentialité',
        paragraphs: [
          'D’après le site, aucun compte n’est nécessaire pour consulter ou jouer. Sa politique de confidentialité indique qu’il utilise la publicité pour financer l’hébergement et cite Google AdSense et Monetag comme partenaires. Elle précise aussi que le bouton Play peut ouvrir une page de sponsor dans un autre onglet et que la navigation peut ouvrir un onglet publicitaire après un clic.',
          'Ce comportement mérite votre attention avant d’ouvrir un jeu, surtout sur un appareil partagé. Consultez la politique de confidentialité en vigueur, gardez activés les bloqueurs de fenêtres surgissantes du navigateur et fermez tout onglet de sponsor inattendu plutôt que d’y saisir des informations. POKOPIE ne peut ni vérifier ni contrôler les publicités tierces affichées par un autre site.',
        ],
      },
      {
        heading: 'Propriété, ports et disponibilité',
        paragraphs: [
          'WASM Arcade précise qu’il est non officiel, qu’il ne possède pas les jeux listés et qu’il n’est affilié ni à leurs éditeurs ni aux détenteurs de droits. Le site publie également une procédure de respect du droit d’auteur et de retrait. Le travail sur des moteurs open source ne rend pas automatiquement les illustrations, le son, les cartes ou les autres données d’origine d’un jeu librement redistribuables.',
          'Pour les visiteurs, la règle pratique est simple : ne supposez pas que la disponibilité dans un navigateur règle les questions de propriété ou de licence. Suivez les exigences indiquées pour chaque version, n’utilisez les fichiers que si vous y avez droit et attendez-vous à voir des entrées disparaître si un mainteneur ou un détenteur de droits modifie la disponibilité.',
        ],
      },
      {
        heading: 'Les alternatives à WASM Arcade sur POKOPIE',
        paragraphs: [
          'POKOPIE ne réplique pas la bibliothèque de WASM Arcade. Elle propose une autre voie vers le jeu dans le navigateur : des collections par plateforme pour NES, SNES, GBA, PS1, N64, Genesis et les titres arcade, ainsi que des liens vérifiés séparés vers LibreQuake et Surfd, et un jeu Word Ladder original.',
          'Choisissez WASM Arcade si vous voulez consulter son catalogue actuel de jeux PC, arcade ou Flash. Choisissez POKOPIE si vous préférez une découverte par plateforme, des fiches détaillées, des conseils de compatibilité et des recommandations de jeux rétro apparentés. Aucun des deux catalogues ne devrait être considéré comme un substitut à une sortie commerciale officielle lorsque celle-ci est nécessaire.',
        ],
      },
    ],
    faqs: [
      { question: 'WASM Arcade fait-il partie de POKOPIE ?', answer: 'Non. WASM Arcade est un site tiers distinct. POKOPIE ne l’exploite pas, n’héberge pas son catalogue et ne contrôle ni sa disponibilité ni sa publicité.' },
      { question: 'Puis-je jouer aux jeux WASM Arcade sur mobile ?', answer: 'Cela dépend du jeu. Le site recommande Chrome, Edge ou Firefox sur ordinateur pour sa collection PC, même s’il indique que certaines versions GTA proposent des commandes tactiles. Un téléphone compatible WebAssembly ne garantit pas des performances fluides.' },
      { question: 'WASM Arcade exige-t-il un téléchargement ?', answer: 'Le site présente ses jeux comme jouables dans le navigateur, sans installateur classique. Les données du jeu doivent tout de même être transférées au navigateur et peuvent être mises en cache localement : « pas de téléchargement » ne veut donc pas dire aucune donnée ni aucun stockage réseau.' },
      { question: 'Où sont stockées les sauvegardes de WASM Arcade ?', answer: 'Le site indique que les sauvegardes sont stockées dans le navigateur, principalement via IndexedDB, avec le stockage local utilisé pour certains réglages. Effacer les données du site peut supprimer les sauvegardes : utilisez donc la fonction d’export fournie quand elle est disponible.' },
      { question: 'Tous les jeux de WASM Arcade sont-ils des ports WebAssembly natifs ?', answer: 'Non. Le catalogue combine plusieurs approches : des ports ou réimplémentations de moteurs, l’émulation arcade via EmulatorJS et FinalBurn Neo, ainsi que la lecture de jeux Flash via Ruffle.' },
      { question: 'POKOPIE a-t-il testé chaque jeu de WASM Arcade ?', answer: 'Non. Cette page examine le catalogue public et la documentation officielle tels qu’ils étaient le 13 octobre 2026. Elle ne revendique aucun test de performance indépendant de chaque version de jeu.' },
    ],
    sources: [
      { label: 'Site officiel de WASM Arcade et catalogue actuel', href: 'https://wasmarcade.com/' },
      { label: 'Collection de jeux PC de WASM Arcade', href: 'https://wasmarcade.com/pc-games' },
      { label: 'Page « à propos » et aperçu technique de WASM Arcade', href: 'https://wasmarcade.com/about' },
      { label: 'Politique de confidentialité de WASM Arcade', href: 'https://wasmarcade.com/privacy' },
      { label: 'Conditions d’utilisation de WASM Arcade', href: 'https://wasmarcade.com/terms' },
      { label: 'Guide de Google sur les contenus utiles', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
    ],
    links: [
      { label: 'Jouer à Freedoom en ligne', href: '/en/games/freedoom-online' },
      { label: 'Parcourir les jeux arcade POKOPIE', href: '/$locale/arcade-games' },
      { label: 'Lire le guide des jeux rétro dans le navigateur', href: '/$locale/guides/browser-retro-gaming-guide' },
      { label: 'Vérifier la compatibilité du navigateur', href: '/$locale/ps1-compatibility' },
    ],
  },
  'gta-games-browser-guide': {
    title: 'Jouer aux jeux GTA dans le navigateur : commandes, sauvegardes et performances',
    seoTitle: 'Jouer aux jeux GTA en ligne dans votre navigateur | POKOPIE',
    description: 'Jouez à GTA dans le navigateur en confiance. Configurez les commandes, sauvegardez votre progression, comprenez les temps de chargement et choisissez le bon titre.',
    publishedAt: '2026-12-06', updatedAt: '2026-12-06',
    notice: 'POKOPIE héberge des ports et des émulations dans le navigateur des versions originales. Grand Theft Auto et les noms de jeux utilisés ici appartiennent à Rockstar Games. Ce guide est indépendant et n’est ni affilié à Rockstar Games ni approuvé par celui-ci.',
    facts: [
      'GTA: Vice City fonctionne sur POKOPIE sous la forme d’un port HTML5 bâti sur la base de code revcDOS : il s’ouvre dans un onglet du navigateur et diffuse la carte au fil de votre conduite, au lieu de tout télécharger d’abord.',
      'Ce port conserve toutes les missions de la version 2002 et ajoute un gestionnaire de sauvegardes capable d’envoyer vers le site des fichiers de sauvegarde .b existants depuis un PC ou une PS2, et d’en télécharger des copies.',
      'Grand Theft Auto, Grand Theft Auto 2 et London 1969 sont les entrées PlayStation en vue du dessus de la série, tandis que Chinatown Wars est l’entrée Nintendo DS.',
      'Le jeu dans le navigateur repose sur WebAssembly et WebGL 2. IndexedDB, la mémoire partagée, la prise en charge des manettes et le plein écran améliorent les sauvegardes, les performances et la prise en main, mais ils ne sont pas indispensables pour lancer un jeu.',
    ],
    sections: [
      {
        heading: 'Choisissez le bon GTA pour votre navigateur',
        paragraphs: [
          'GTA: Vice City est la porte d’entrée la plus fluide sur le Web. C’est un port natif pour navigateur plutôt qu’une émulation de console, la carte se diffuse pendant que vous roulez, et toutes les missions de la version originale sont présentes. Si vous voulez le monde ouvert sans un long premier chargement, commencez ici.',
          'Les quatre autres titres sont plus anciens et plus modestes en ampleur, et chacun a son caractère. Grand Theft Auto et Grand Theft Auto 2 sont des jeux PlayStation en vue du dessus où la ville est l’énigme : vous récupérez du travail aux bornes téléphoniques, vous traversez les rues en voiture et vous semez la police. London 1969 transpose les mêmes idées dans le Londres des années 1960 puis vous envoie à la campagne. Chinatown Wars est l’entrée portable bâtie autour de petites missions à Liberty City, et elle a été conçue pour un écran tactile.',
          'Les cinq sont jouables dans le navigateur aujourd’hui. La différence tient au réglage à faire, pas à la disponibilité : une entrée console demande un peu plus de temps de chargement et un écran plus grand, tandis que le port HTML5 démarre presque immédiatement.',
        ],
      },
      {
        heading: 'Configurez les commandes avant la première mission',
        paragraphs: [
          'Dans GTA: Vice City, la direction, l’accélérateur et le frein à main sont assignés au clavier. Dirigez-vous avec les flèches ou avec A et D, accélérez avec W ou la flèche vers le haut, et appuyez sur Espace pour le frein à main. Cliquez d’abord dans la zone de jeu : un champ de recherche ou une barre d’adresse qui a le focus conserve les touches pour la page au lieu de la voiture.',
          'Une manette fonctionne aussi, mais le mapping dépend du titre et du navigateur. Connectez la manette avant le démarrage du jeu pour que le lecteur la détecte, puis confirmez les boutons direction, confirm, cancel, Start et Select dans le menu des commandes avant de partir. Les entrées PlayStation ont été conçues autour d’un bouton d’épaule et d’un bouton de face : une manette procure donc une impression plus proche de l’original que le clavier.',
          'Les jeux en vue du dessus demandent moins de commandes qu’il n’y paraît. Le déplacement est directionnel, un bouton confirme la mission d’une borne téléphonique, et le niveau de recherche ne vous demande que de changer de véhicule ou de semer la patrouille. Apprenez d’abord la ville au clavier, puis passez à la manette pour les longues sessions en liberté.',
        ],
      },
      {
        heading: 'Sauvegardez votre progression et gardez une copie',
        paragraphs: [
          'Le port de Vice City conserve le système de sauvegarde de la version 2002 et ajoute un gestionnaire de sauvegardes dans le menu du jeu. C’est là que vous envoyez un fichier de sauvegarde .b existant depuis un PC ou une PS2, et là que vous téléchargez une copie de votre progression actuelle : une session perdue ne signifie donc pas une histoire perdue.',
          'Testez une sauvegarde et un chargement avant une longue session. Si le chargement fonctionne, le stockage est sain et vous pouvez continuer sereinement. Sinon, exportez tout de suite une copie : votre prochaine visite pourrait ne plus trouver la sauvegarde locale.',
          'Les entrées console enregistrent leur progression dans la couche d’émulation : traitez-les donc comme n’importe quel jeu de navigateur. La sauvegarde vit dans le stockage de site du profil de navigateur que vous utilisez. Effacer les données du site, changer de navigateur ou ouvrir une fenêtre privée supprime l’accès à la sauvegarde. Exportez une copie lorsque le lecteur vous le propose et conservez le fichier en lieu sûr.',
        ],
      },
      {
        heading: 'Comprenez les temps de chargement',
        paragraphs: [
          'Un jeu dans le navigateur doit tout de même récupérer ses données. Le port de Vice City charge un moteur WebAssembly en quelques secondes et diffuse la carte pendant que vous roulez : la première mission commence donc bien avant que la ville entière soit chargée. Les entrées PlayStation ont besoin de davantage de ressources avant la première image : une courte pause sur une connexion lente est normale et ne signifie pas que le jeu a échoué.',
          'Quand un jeu saccade, la cause est généralement le navigateur plutôt que le jeu. Fermez les onglets que vous n’utilisez pas, gardez l’onglet du lecteur au premier plan pendant le démarrage et activez l’accélération matérielle dans les réglages du navigateur. Les extensions qui réécrivent les pages et les modes d’économie d’énergie coûtent tous deux des images.',
          'Le test de compatibilité PS1 de ce site indique les fonctionnalités exactes que votre navigateur expose : vous pouvez ainsi distinguer une implémentation WebAssembly ou WebGL 2 manquante d’un disque lent. Lancez le test avant une longue session plutôt qu’après le premier saccade.',
        ],
      },
      {
        heading: 'Bien jouer aux titres PlayStation et DS plus anciens',
        paragraphs: [
          'Les trois premiers jeux sont en vue du dessus, et cela change votre approche. Vous ne suivez pas une caméra derrière une voiture ; vous lisez toute la rue d’un coup d’œil, ce qui explique pourquoi l’agencement de la carte compte davantage que la vitesse. Apprenez d’abord les raccourcis entre les bornes téléphoniques et les garages de remise en état de couleur, puis attaquez les missions plus difficiles.',
          'London 1969 cache des pots-de-vin dans toute la ville. Ils font baisser le niveau de recherche sans course-poursuite, et font la différence entre une mission de deux minutes et une fuite de cinq minutes. Dans Chinatown Wars, la même mission revient à un atelier qui change la couleur de votre voiture : c’est la réponse portable au garage.',
          'Chinatown Wars mise aussi beaucoup sur l’écran tactile pour voler des voitures et lancer des cocktails Molotov. Sur un ordinateur de bureau, ces actions correspondent au clavier ou à la souris : consultez donc le menu des commandes avant de commencer une mission de gang. Le jeu repose sur de courtes missions : c’est donc un bon deuxième jeu plutôt qu’une soirée entière.',
        ],
      },
      {
        heading: 'Sachez ce que les versions navigateur laissent de côté',
        paragraphs: [
          'Le port HTML5 de Vice City préserve les missions et le monde ouvert de la version originale. Ce qu’il ne peut pas reproduire, c’est le matériel autour du jeu : la carte mémoire de l’époque PlayStation, le son CD de la bande originale, ainsi que le second écran et le stylet de la Nintendo DS.',
          'Il s’agit d’une limite normale du jeu dans le navigateur, pas d’un défaut du port. Cela signifie aussi que les conseils sur la sauvegarde, les commandes et les performances comptent davantage ici que sur une console, puisque le navigateur est la seule couche que vous pouvez réellement modifier. Mettez à jour le navigateur, gardez le lecteur au premier plan, sauvegardez avant une longue session et exportez une copie : le reste de l’expérience suivra de près la conception d’origine.',
        ],
      },
    ],
    faqs: [
      { question: 'Puis-je jouer aux jeux GTA dans le navigateur ?', answer: 'Oui. GTA: Vice City fonctionne comme un port HTML5 dans un onglet du navigateur, et Grand Theft Auto, Grand Theft Auto 2, London 1969 et Chinatown Wars s’ouvrent dans le lecteur POKOPIE. Aucune console et aucun téléchargement ne sont nécessaires, même si les entrées console demandent un instant pour charger leurs ressources avant la première image.' },
      { question: 'Par quel jeu GTA devrais-je commencer ?', answer: 'Commencez par GTA: Vice City. C’est le monde ouvert le plus moderne du groupe, il démarre presque immédiatement et il est livré avec un gestionnaire de sauvegardes. Jouez ensuite à Grand Theft Auto ou Grand Theft Auto 2 pour voir comment la série a commencé, avec la ville en vue du dessus et le système d’étoiles de recherche que tous les jeux suivants ont copié.' },
      { question: 'Comment sauvegarder GTA: Vice City dans le navigateur ?', answer: 'Le port conserve le menu de sauvegarde de la version 2002 et ajoute un gestionnaire de sauvegardes dans le menu du jeu. Il peut envoyer un fichier de sauvegarde .b existant depuis un PC ou une PS2 et télécharger une copie de votre progression. Sauvegardez et chargez une fois avant une longue session, et souvenez-vous que l’effacement des données du navigateur supprime la sauvegarde locale.' },
      { question: 'Les jeux GTA PlayStation fonctionnent-ils sur un téléphone ?', answer: 'Ils sont jouables, mais ils demandent un écran plus grand et une connexion stable. Les entrées PlayStation en vue du dessus et Chinatown Wars sont conçues autour d’un écran et d’une manette : un ordinateur avec clavier ou manette reste donc préférable. Le port de Vice City propose des commandes tactiles sur mobile.' },
      { question: 'Pourquoi GTA est-il lent dans mon navigateur ?', answer: 'La plupart des ralentissements viennent du navigateur, pas du jeu. Fermez les onglets inutilisés, gardez l’onglet du lecteur au premier plan pendant le démarrage, activez l’accélération matérielle et vérifiez les extensions qui modifient les pages. Le test de compatibilité PS1 de ce site indique si WebAssembly, WebGL 2 et les autres fonctionnalités exposées par votre navigateur sont réellement disponibles.' },
    ],
    sources: [
      { label: 'Hub officiel Grand Theft Auto de Rockstar Games', href: 'https://www.rockstargames.com/gta' },
      { label: 'Présentation de Grand Theft Auto (jeu vidéo de 1997)', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_(video_game)' },
      { label: 'Présentation de Grand Theft Auto 2', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_2' },
      { label: 'Présentation de Grand Theft Auto: London 1969', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_London_1969' },
      { label: 'Présentation de Grand Theft Auto: Vice City', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Vice_City' },
      { label: 'Présentation de Grand Theft Auto: Chinatown Wars', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Chinatown_Wars' },
    ],
    links: [
      { label: 'Parcourir tous les jeux GTA', href: '/$locale/gta-games' },
      { label: 'Jouer à GTA: Vice City en ligne', href: '/$locale/games/vice-city-html5-2002' },
      { label: 'Parcourir les jeux PS1', href: '/$locale/ps1-games' },
      { label: 'Comment fonctionnent les sauvegardes des jeux dans le navigateur', href: '/$locale/guides/how-browser-game-saves-work' },
      { label: 'Guide des manettes rétro', href: '/$locale/guides/retro-game-controller-guide' },
    ],
  },
  'flash-games-guide': {
    title: 'Jeux Flash dans le navigateur : ce qui tourne encore, et à quoi ça ressemble',
    seoTitle: 'Jouez aux jeux Flash dans votre navigateur : guide pratique | POKOPIE',
    description: 'Jouez aux jeux Flash dans votre navigateur. Comprenez le rôle du moteur Flash, l’image douce des vieux graphismes et les titres courts adaptés au clavier, à la souris ou au tactile.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'Flash était un plugin de navigateur conçu par Macromedia puis par Adobe, et il a porté la très grande majorité des jeux web publiés entre le début des années 2000 et la fin de son support officiel en 2020.',
      'Les titres de cette collection passent par un moteur compatible Flash intégré au lecteur POKOPIE : il n’y a aucun plugin à activer et rien à installer.',
      'Les jeux Flash ont été dessinés pour une petite fenêtre, ce qui explique que la plupart s’étirent avec des contours flous plutôt qu’avec une image nette.',
    ],
    faqs: [
      { question: 'Dois-je installer l’ancien lecteur Flash ?', answer: 'Non. POKOPIE sert ces titres avec son propre lecteur, et le plugin retiré n’intervient pas du tout. Si un autre site vous réclame l’installation de Flash Player, cette demande vient de ce site, pas du nôtre.' },
      { question: 'Pourquoi l’image paraît-elle floue sur un grand écran ?', answer: 'Les graphismes ont été dessinés à une fraction de la définition d’un écran actuel, et le lecteur les agrandit pour remplir la page. Réduire le zoom du navigateur rend les pixels d’origine lisibles au lieu de les brouiller.' },
      { question: 'Peut-on jouer aux jeux Flash sur un téléphone ?', answer: 'Beaucoup oui. Les titres bâtis autour de la souris ou autour de plusieurs touches en même temps demandent un clavier tactile ou un clavier physique : la fiche des appareils indiquée sur la page du jeu mérite d’être lue avant de lancer la partie.' },
      { question: 'Les jeux Flash se souviennent-ils de ma progression entre deux visites ?', answer: 'Cela dépend du titre. Beaucoup des plus anciens gardent la session dans le stockage du navigateur : la progression disparaît dès que vous videz les données du site, et les plus courts sauvegardent rarement quoi que ce soit.' },
    ],
    sources: [
      { label: 'Flash (logiciel)', href: 'https://en.wikipedia.org/wiki/Flash_(software)' },
      { label: 'Adobe Flash', href: 'https://en.wikipedia.org/wiki/Adobe_Flash' },
    ],
    sections: [
      { heading: 'Ce que fait vraiment le moteur Flash', paragraphs: ['Flash était un plugin, autrement dit un petit programme que le navigateur chargeait pour qu’une page puisse dessiner sa propre animation, son propre son et ses propres jeux. Entre le début des années 2000 et l’arrêt du support officiel en 2020, c’est devenu la voie normale pour publier un jeu web, et toute une génération de jeux de plateforme, de tours de défense, de jeux de cartes et d’expériences à un seul bouton est née là.', 'Les jeux de cette collection ne vous demandent pas de ressusciter ce plugin. Un moteur lit les mêmes fichiers Flash et les dessine dans le lecteur POKOPIE, et c’est pourquoi un jeu de 2005 s’ouvre encore depuis sa propre page. Ce que ce moteur ne peut pas faire, c’est reproduire tout ce que faisait le plugin : un titre qui s’appuie sur des décors en trois dimensions, sur des vidéos intégrées ou sur des fonctions de script rares peut refuser de démarrer ou se dessiner de travers.'] },
      { heading: 'Commandes, définition et sensation de jeu', paragraphs: ['Deux choses donnent son caractère à un jeu Flash. La première est la taille de la fenêtre : la plupart de ces titres ont été dessinés à une définition bien inférieure à celle d’un écran actuel, alors l’image est étirée et les bords restent flous. Réduire le zoom de la page redonne des pixels nets.', 'La seconde est la commande. Une bonne part du catalogue repose sur une touche unique ou sur le pointeur de la souris, comme dans une pile de blocs, un jeu de cartes ou un combat à un bouton. Les titres qui réclament plusieurs touches en même temps, en général un jeu de plateforme ou un jeu de tir, sont ceux qui dérangent au doigt, et ce sont aussi ceux pour lesquels un clavier ou une manette vaut la peine.'] },
      { heading: 'Choisir un premier jeu Flash', paragraphs: ['Commencez par un titre qui dit en dix secondes si l’installation fonctionne. Space is Key demande d’appuyer sur une touche au bon moment et répond tout de suite, et Neighbours From Hell est une énigme où un seul clic prépare la prochaine blague.', 'Grow Cube et la série Sword and Sandals en demandent davantage et conviennent mieux à une deuxième session. Lisez les commandes indiquées sur la page du jeu avant de lancer, et repérez la durée prévue : la plupart de ces titres avaient été conçus pour être finis d’une seule traite.'] },
      { heading: 'Sessions, sauvegardes et limites à assumer', paragraphs: ['Les jeux Flash embarquaient rarement un système de sauvegarde, parce que la plupart étaient trop courts pour en avoir besoin. Ceux qui en proposent un rangent l’état dans le navigateur : il appartient donc au profil et à l’appareil, vider les données du site l’efface, et une fenêtre privée repart de zéro.', 'Une partie du catalogue a été conçue pour un public chinois et conserve du texte en chinois : vérifiez la langue mentionnée sur la page du jeu. Lorsqu’un titre refuse de tourner, la réponse honnête est que le moteur ne couvre pas tout ce dont le jeu avait besoin, pas que le jeu est cassé pour le moment.'] },
    ],
    links: [
      { label: 'Parcourir les jeux Flash', href: '/$locale/flash-games' },
      { label: 'Jouer à Space is Key', href: '/$locale/games/space-is-key-flash-2011' },
      { label: 'Jouer à Neighbours From Hell', href: '/$locale/games/neighbours-from-hell-flash-2003' },
      { label: 'Lire le guide des jeux rétro dans le navigateur', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
  'nds-games-guide': {
    title: 'Jeux Nintendo DS dans le navigateur : comment fonctionnent les deux écrans',
    seoTitle: 'Jouez aux jeux Nintendo DS en ligne dans votre navigateur | POKOPIE',
    description: 'Jouez aux jeux Nintendo DS dans votre navigateur. Comprenez les deux écrans empilés, la saisie tactile, le temps de chargement et ce qu’il faut tester avant une longue aventure.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'La Nintendo DS est arrivée en 2004 avec deux écrans : celui du bas réagit au stylet, celui du haut accueille la carte, l’adversaire ou la barre d’état.',
      'Le lecteur du navigateur empile les deux écrans l’un au-dessus de l’autre, si bien qu’un jeu DS réclame plus de hauteur qu’un jeu à écran unique.',
      'Les titres qui gardent leurs menus sur l’écran du bas demandent un écran tactile, un stylet ou une souris : un ordinateur dépourvu de tactile est le cas le plus pénible.',
    ],
    faqs: [
      { question: 'Ai-je besoin d’une Nintendo DS ou d’un émulateur séparé ?', answer: 'Ni l’un ni l’autre. Les titres DS pris en charge s’ouvrent depuis leur propre page POKOPIE et tournent dans le lecteur du navigateur : pas de console, pas de téléchargement.' },
      { question: 'Comment les deux écrans apparaissent-ils dans le navigateur ?', answer: 'Le lecteur les place l’un au-dessus de l’autre et le panneau tactile garde la position basse qu’il occupait sur la console. Sur un téléphone, l’agencement est naturel ; sur un ordinateur, il faut une fenêtre haute ou un téléphone tenu en portrait.' },
      { question: 'Les jeux DS se chargent-ils plus lentement que les jeux Game Boy ou GBA ?', answer: 'En général oui. Un titre DS embarque deux écrans, une saisie tactile et davantage de données sonores que les anciennes portables, donc le premier chargement dure plus longtemps et la cadence peut chuter sur un appareil modeste.' },
      { question: 'Peut-on sauvegarder sa progression dans un jeu DS ?', answer: 'Pas de façon fiable. Beaucoup de cartouches DS ne comportaient aucune pile de sauvegarde, si bien qu’une longue aventure peut s’arrêter au dernier point de reprise, et ce que le navigateur ajoute par-dessus dépend du titre et du lecteur.' },
    ],
    sources: [
      { label: 'Histoire du matériel Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'Nintendo DS', href: 'https://en.wikipedia.org/wiki/Nintendo_DS' },
    ],
    sections: [
      { heading: 'Pourquoi la DS est une portable d’un autre genre', paragraphs: ['La Game Boy demandait un pavé directionnel et deux boutons. La DS, lancée en 2004, a ajouté un second écran et un panneau inférieur sensible au toucher, et le catalogue a répondu avec une bibliothèque bâtie autour de sessions courtes pilotées par des menus et d’énigmes qui réclament un doigt.', 'Le second écran n’est pas décoratif. Dans beaucoup de titres, celui du haut reçoit la carte, la barre d’état ou l’adversaire, et celui du bas accueille ce sur quoi vous appuyez. Cette répartition explique qu’un jeu DS donne une autre sensation qu’un jeu Game Boy de la même époque, et qu’il réclame un peu plus de votre attention qu’un titre à écran unique.'] },
      { heading: 'Jouer à un jeu à deux écrans dans un navigateur', paragraphs: ['Le lecteur empile les deux écrans, la page devient donc haute. Sur un téléphone, c’est la manière normale de jouer et le panneau tactile répond directement au doigt. Sur un ordinateur, il faut une souris, une tablette à stylet ou un écran tactile pour atteindre le panneau du bas, et les jeux qui y logent leurs menus sont ceux qui deviennent maladroits sans lui.', 'Le clavier couvre toujours le pavé directionnel et les boutons, si bien que les titres d’action qui ne demandent jamais d’appui se jouent au clavier ou à la manette. Ouvrez le menu des commandes du lecteur et vérifiez la correspondance avant de commencer : la répartition entre les deux écrans se lit mal pendant la première minute.'] },
      { heading: 'Temps de chargement et performances', paragraphs: ['Un fichier DS est plus lourd qu’un fichier Game Boy, et le navigateur doit réveiller la machine, le son et les deux écrans avant la première image. Une courte attente à la première visite est normale et ne signifie pas que le jeu a échoué ; la deuxième visite est généralement plus rapide, les données étant restées en cache.', 'Quand l’image saccade, c’est en général le navigateur qui est en cause : des onglets trop nombreux, un mode d’économie d’énergie, ou un appareil qui doit gérer en même temps le tactile et le son. Laissez l’onglet du lecteur au premier plan pendant le démarrage et fermez les onglets dont vous n’avez pas besoin.'] },
      { heading: 'Choisir un premier jeu DS', paragraphs: ['Rhythm Heaven est la porte d’entrée la plus aimable. Ses mini-jeux sont courts, le tutoriel explique le geste tactile à l’écran, et une manche se termine en une minute environ : le jeu vous dit vite si la saisie fonctionne sur votre appareil.', 'Grand Theft Auto: Chinatown Wars va dans l’autre sens et se sert de l’écran du bas pour un vrai travail : un mini-jeu de filage qui demande un geste précis, et une carte que l’on doit lire au doigt. C’est un bon deuxième choix une fois le tactile validé. La fiche des appareils de la page du jeu se lit avant tout, et la sauvegarde se teste avant une longue aventure.'] },
    ],
    links: [
      { label: 'Parcourir les jeux Nintendo DS', href: '/$locale/nds-games' },
      { label: 'Jouer à Rhythm Heaven', href: '/$locale/games/rhythm-heaven-nds-2008' },
      { label: 'Jouer à Grand Theft Auto: Chinatown Wars', href: '/$locale/games/grand-theft-auto-chinatown-wars-nds-2009' },
      { label: 'Lire le guide des jeux rétro dans le navigateur', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
  'sega-genesis-games-guide': {
    title: 'Jeux Sega Genesis dans le navigateur : un guide pratique',
    seoTitle: 'Jouez aux jeux Sega Genesis en ligne dans votre navigateur | POKOPIE',
    description: 'Jouez aux jeux Sega Genesis dans votre navigateur. Comprenez la manette à trois et à six boutons, l’image au format 4:3 et les titres qui tiennent dans une courte session.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'La Sega Genesis est arrivée en Amérique du Nord en 1989, et en Europe sous le nom de Mega Drive, en apportant graphismes 16 bits et son stéréo dans le créneau des consoles de salon.',
      'La manette d’origine portait trois boutons ; une manette à six boutons venue plus tard en a ajouté trois au-dessus, et beaucoup de conversions arcade ont été conçues autour de ces touches supplémentaires.',
      'Les jeux Genesis ont été dessinés pour un écran 4:3 : l’image est donc plus haute qu’un écran large moderne et les côtés de la page restent souvent vides.',
    ],
    faqs: [
      { question: 'Ai-je besoin d’une console Sega ou d’un émulateur ?', answer: 'Non. Les titres Genesis pris en charge s’ouvrent depuis leur propre page et tournent dans le lecteur du navigateur : aucune console à débusquer et rien à installer.' },
      { question: 'Faut-il une manette à six boutons ?', answer: 'Pas pour commencer. La plupart des jeux ont été écrits pour trois boutons et fonctionnent au clavier ; la disposition supplémentaire ne compte que pour les conversions arcade qui utilisent ces touches.' },
      { question: 'Pourquoi le jeu paraît-il étroit, ou pourquoi vois-je des bandes sur les côtés ?', answer: 'L’image d’origine est au format 4:3. Le lecteur conserve ce ratio au lieu d’étirer l’image, si bien qu’un large moniteur laisse du vide sur les bords de la zone de jeu.' },
      { question: 'Les jeux Genesis sauvegardent-ils ma progression ?', answer: 'La plupart ne le font pas. Les cartouches de cette époque n’avaient pas de pile, donc une longue partie s’arrête au dernier point de contrôle, et ce que le navigateur ajoute par-dessus dépend du titre et du lecteur.' },
    ],
    sources: [
      { label: 'Sega Genesis', href: 'https://en.wikipedia.org/wiki/Sega_Genesis' },
      { label: 'Mega Drive', href: 'https://en.wikipedia.org/wiki/Mega_Drive' },
      { label: 'Sixième génération de consoles de jeux vidéo', href: 'https://en.wikipedia.org/wiki/Sixth_generation_of_video_game_consoles' },
    ],
    sections: [
      { heading: 'Ce que la Genesis a changé', paragraphs: ['Sega a bâti la machine sur la carte d’arcade : sprites 16 bits, puce audio stéréo, et une bibliothèque appuyée sur des actions à défilement horizontal rapide et sur des conversions de bornes arcade. Un titre comme Streets of Rage se joue comme un scrolling de bagarre avec une bande-son derrière lui, et l’édition salon d’une carte arcade constituait une sortie normale plutôt qu’une exception.', 'Le nom prête encore à confusion. La Mega Drive était la machine au Japon et en Europe, la Genesis en Amérique du Nord, et les deux appellations désignent le même matériel : c’est pourquoi les catalogues et les collections emploient les deux.'] },
      { heading: 'Manettes, boutons et la question arcade', paragraphs: ['La manette à trois boutons est le point de départ : un pavé directionnel et trois touches de face. La manette à six boutons lancée plus tard par Sega a ajouté Y, Z et X au-dessus des touches de face, et une poignée de jeux, surtout des conversions arcade, s’en servent pour des coups spéciaux ou pour un second joueur.', 'Au clavier la correspondance fonctionne bien, parce que trois boutons restent faciles à atteindre. Une manette dotée d’un vrai pavé directionnel se rapproche davantage de l’original, et la disposition à six boutons mérite qu’on la cherche quand on attaque une conversion arcade comme Contra - Hard Corps.'] },
      { heading: 'L’image et la forme de l’écran', paragraphs: ['Les jeux Genesis étaient dessinés en 320 sur 224 pixels et affichés sur un téléviseur 4:3. Le lecteur du navigateur garde ce ratio : l’image n’est jamais étirée et les côtés d’un large écran restent vides. Réduire le zoom de la page fatigue moins les yeux qu’une image déformée.', 'Le son est la seconde raison pour laquelle ces jeux tiennent encore le coup. La puce audio de la Genesis traitait plusieurs canaux à la fois, d’où le rendu plus plein des conversions arcade par rapport aux machines 8 bits qui les précèdent, et une paire d’enceintes correctes change encore la donne.'] },
      { heading: 'Où commencer dans la collection', paragraphs: ['Les épisodes de Streets of Rage sont la meilleure porte d’entrée pour qui aime se battre : ce sont des bagarres à défilement horizontal, avec un rythme net et des niveaux courts, et les derniers épisodes proposent même une difficulté facile.', 'Contra - Hard Corps est une conversion arcade, plus dure que le reste et prête à exiger une manette. The Lion King et Tiny Toon Adventures - Le trésor caché de Buster sont les choix plus doux, deux jeux de plateforme qui se terminent en une seule session. Lisez la fiche des appareils indiquée sur la page du jeu et vérifiez les commandes avant de lancer.'] },
    ],
    links: [
      { label: 'Parcourir les jeux Sega Genesis', href: '/$locale/sega-genesis-games' },
      { label: 'Jouer à Streets of Rage', href: '/$locale/games/streets-of-rage-genesis-1991' },
      { label: 'Jouer à Contra - Hard Corps', href: '/$locale/games/contra-hard-corps-genesis-1994' },
      { label: 'Lire le guide des jeux rétro dans le navigateur', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
}

export const frUi: GuidesUiCopy = {
  indexTitle: 'Guides des jeux rétro',
  indexDescription:
    'Lisez les guides POKOPIE sur les plateformes rétro, les commandes clavier et manette, les sauvegardes et la compatibilité. Comparez avant de choisir votre jeu.',
  indexIntro: 'Des références claires et pratiques pour jouer aux jeux classiques dans un navigateur.',
  readGuide: 'Lire le guide',
  breadcrumbHome: 'Accueil',
  breadcrumbGuides: 'Guides',
  byline: 'Par l’équipe éditoriale POKOPIE · Mis à jour le {date}',
  catalogTitle: 'Aperçu du catalogue',
  catalogNote: 'Listes publiques officielles vérifiées le {date}. Les nombres et la disponibilité peuvent changer.',
  columnCollection: 'Collection',
  columnOfficial: 'Fiche officielle',
  columnPractical: 'Note pratique',
  faqTitle: 'Questions fréquentes',
  relatedTitle: 'Explorez les pages liées',
  sourcesTitle: 'Sources',
  disclaimer:
    'Le comportement du navigateur, les commandes et la prise en charge des sauvegardes dépendent du lecteur intégré actuel et de chaque jeu.',
}
