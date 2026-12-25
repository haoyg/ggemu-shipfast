import type { PlatformCollectionPageCopy } from '#/lib/collections/types'

export const fr = {
  title: 'Jouez aux jeux Game Boy en ligne | Gratuit | POKOPIE',
  description:
    'Jouez aux jeux Game Boy et Game Boy Color dans votre navigateur. Parcourez des classiques 8 bits : action, RPG, énigmes et aventures, sans rien installer.',
  schemaName: 'Jouer aux jeux Game Boy en ligne',
  breadcrumbName: 'Jeux Game Boy',
  heroTitle: 'Jouez aux jeux Game Boy dans votre navigateur',
  heroDescription:
    'Revenez aux classiques 8 bits sans quitter l’onglet : Pokémon, Kirby, Tetris DX, Mega Man et les autres titres Game Boy et Game Boy Color.',
  ctaLabel: 'Voir les jeux Game Boy',
  libraryTitle: 'Bibliothèque des jeux Game Boy',
  libraryDescription:
    'Parcourez les {total} jeux Game Boy et Game Boy Color actuellement inscrits au catalogue POKOPIE.',
  unavailableMessage:
    'Les jeux Game Boy sont temporairement indisponibles. Revenez dans un instant.',
  featuredLabel: 'Jeux Game Boy à la une',
  coverAlt: 'Pochette d’un jeu Game Boy',
  articleTitle: 'Les jeux de poche qui tournent encore dans un navigateur',
  articleParagraphs: [
    'La Game Boy d’origine rendait tout en quatre nuances de gris, puis la Game Boy Color a donné à cette même machine de poche une palette bien à elle. Les deux fonds méritent encore le détour : on y trouve des jeux de plateforme qui se terminent pendant une pause café, des jeux de rôle qui s’étalent sur des semaines et des grilles de logique qui demandent plus que le hardware ne le laisse croire.',
    'Cette page rassemble les titres Game Boy et Game Boy Color du catalogue POKOPIE au même endroit. Chaque entrée s’ouvre sur une fiche à part, avec la pochette, la langue du jeu, les commandes que votre appareil sait interpréter et les titres que les visiteurs choisissent souvent juste après.',
    'Avant une longue partie, deux vérifications valent le coup : savoir si le jeu enregistre la progression, et voir si les touches que vous attendez correspondent à ce que le jeu réclame. Un puzzle court met la main au pâté sans risque, un jeu de rôle préfère une sauvegarde testée d’avance.',
  ],
  benefits: [
    {
      icon: 'bolt',
      title: 'Aucune installation',
      body: 'Ouvrez un titre Game Boy pris en charge et lancez-le directement depuis l’onglet du navigateur.',
    },
    {
      icon: 'grid',
      title: 'Un seul coin pour la portable',
      body: 'Parcourez les listes Game Boy et Game Boy Color depuis une seule et même page.',
    },
    {
      icon: 'gamepad',
      title: 'Pensé pour les parties courtes',
      body: 'Cassez une grille ou une plateforme pendant le temps d’un trajet.',
    },
    {
      icon: 'monitor',
      title: 'Clavier ou écran tactile',
      body: 'Beaucoup de titres acceptent le clavier, une manette ou l’écran d’un téléphone.',
    },
  ],
  genresTitle: 'Les genres les plus visités sur Game Boy',
  genres: [
    {
      name: 'Combat',
      description: 'Coups, reflexes et défis de précision en phases courtes',
      icon: 'swords',
      matchTerms: ['Action'],
    },
    {
      name: 'RPG',
      description: 'Batailles de monstres et longs voyages',
      icon: 'wand',
      matchTerms: ['RPG', 'Role'],
    },
    {
      name: 'Énigmes',
      description: 'Grilles, cartes et jeux de plateau',
      icon: 'puzzle',
      matchTerms: ['Puzzle', 'Card', 'Cards'],
    },
    {
      name: 'Plateformes',
      description: 'Sauts et esquives dans des niveaux qui défilent',
      icon: 'platform',
      matchTerms: ['Platform', 'Platformer'],
    },
    {
      name: 'Quêtes',
      description: 'Missions cartographiées, secrets et chemins cachés',
      icon: 'compass',
      matchTerms: ['Adventure'],
    },
    {
      name: 'Épreuves',
      description: 'Duel façon arcade et courses de poche',
      icon: 'ball',
      matchTerms: ['Sports', 'Sport'],
    },
  ],
  faqs: [
    {
      question: 'Peut-on jouer aux jeux Game Boy sans installer d’émulateur ?',
      answer:
        'Oui. Les titres Game Boy et Game Boy Color listés ici s’ouvrent depuis leur propre fiche dans un navigateur récent : aucun émulateur n’est à configurer avant de commencer.',
    },
    {
      question: 'Qu’est-ce qui sépare les jeux Game Boy des jeux Game Boy Color ?',
      answer:
        'La Game Boy Color ajoute la couleur et un peu plus de mémoire à la même machine, d’où des images plus riches et des musiques plus longues. Les deux familles figurent sur cette page, car elles partagent les huit mêmes boutons.',
    },
    {
      question: 'Est-ce que ces jeux tournent sur un téléphone ?',
      answer:
        'Beaucoup oui : l’écran compact et la poignée de boutons vont bien au tactile. D’autres titres attendent un clavier ou une manette, alors lisez la note sur les appareils sur la fiche du jeu avant de lancer la partie.',
    },
    {
      question: 'Peut-on sauvegarder sa progression dans un jeu Game Boy ?',
      answer:
        'Cela dépend du titre. Certains enregistrent seuls, d’autres gardent uniquement la session en cours, et le lecteur du navigateur peut proposer une sauvegarde rapide à part. Testez l’enregistrement et le rechargement avant de vous lancer dans un long jeu.',
    },
  ],
} satisfies PlatformCollectionPageCopy
