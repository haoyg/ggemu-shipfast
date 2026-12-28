import type { GameLocaleSection } from '../game-locale-sections'

// The steps, the questions and the tips of the French pages. Every
// French page carries its own copy of these three blocks, so the
// panels below the overview never print the same guide on every title.
export const fr: Record<string, GameLocaleSection> = {
  '1942-cn-nes-1985': {
    howToPlay: ['Pilotez le P-38 avec la croix directionnelle.', 'Maintenez le tir pour vider vos mitrailleuses.', 'Déclenchez la boucle protectrice avec le bouton secondaire.', 'Restez bas pour voir arriver les projectiles.'],
    faq: [
      { question: 'La version chinoise change-t-elle les règles du jeu ?', answer: 'Non, seuls les textes sont traduits : les commandes, les vagues d\'ennemis et les bonus restent ceux du jeu de 1985.' },
      { question: 'Qu\'apporte la destruction d\'une formation rouge ?', answer: 'Une icône POW qui double vos tirs, efface l\'écran ou vous accorde deux avions d\'escorte.' },
      { question: 'Combien de boucles protectrices reste-t-il par niveau ?', answer: 'Le nombre est limité : la boucle rend l\'avion invulnérable un bref instant, mais elle ne se renouvelle pas.' },
    ],
    tips: ['Restez bas, vous verrez les tirs ennemis plus tôt.', 'Abattez les gros bombardiers avant les chasseurs.', 'Économisez vos boucles pour les passages difficiles.'],
  },
  '1943-the-battle-of-midway-cn-nes-1988': {
    howToPlay: ['Déplacez le P-38 dans les quatre directions.', 'Tirez en continu pour abattre les chasseurs.', 'Appuyez sur le bouton spécial pour l\'éclair.', 'Détruisez le cuirassé pour clore l\'étape.'],
    faq: [
      { question: 'À quoi sert exactement la barre d\'énergie ?', answer: 'Elle tient lieu de vie et de chronomètre : elle s\'écoule d\'elle-même et les bonus récupérés la remplissent.' },
      { question: 'Que donnent les icônes larguées par les formations rouges ?', answer: 'Selon l\'icône, vous changez d\'arme, récupérez de l\'énergie ou obtenez un tir plus large.' },
      { question: 'L\'attaque éclair est-elle gratuite ?', answer: 'Chaque éclair prélève un morceau de la barre d\'énergie, il vaut mieux le garder pour une situation critique.' },
    ],
    tips: ['Rester bas offre plus de temps pour réagir aux tirs.', 'Ramassez les bonus même au prix du risque.', 'Gardez de l\'énergie pour le cuirassé final.'],
  },
  '1944-cn-nes-1988': {
    howToPlay: ['Guidez le chasseur dans les huit directions.', 'Visez les avions légers pour dégager l\'écran.', 'Déclenchez l\'attaque spéciale pour vider la zone.', 'Restez mobile, le carburant baisse sans cesse.'],
    faq: [
      { question: 'Cette cartouche est-elle une suite officielle ?', answer: 'Non, c\'est une modification non officielle d\'un jeu de Capcom, retouchée et traduite en chinois par des amateurs.' },
      { question: 'Que faut-il surveiller en priorité ?', answer: 'La jauge de carburant et d\'énergie, qui sert à la fois de vie et de réserve pour l\'attaque spéciale.' },
      { question: 'Que changent les bonus récupérés ?', answer: 'Selon l\'icône, votre arme passe en tir triple ou en laser, et la jauge d\'énergie se recharge.' },
    ],
    tips: ['Restez près du bas pour mieux voir les vagues.', 'Gardez une réserve de carburant pour la fin d\'étape.', 'Visez les gros avions avant les escadrilles.'],
  },
  'animal-crossing-wild-world-nds-2005': {
    howToPlay: ['Parlez aux voisins pour gagner leur amitié.', 'Relisez les demandes sur le tableau d\'annonces.', 'Fisher avec la canne, attrapez les insectes au filet.', 'Revenez chaque jour, les saisons changent vite.'],
    faq: [
      { question: 'Le temps du village avance-t-il vraiment ?', answer: 'Oui, le jeu tourne en temps réel : le calendrier avance même quand la console reste éteinte.' },
      { question: 'Peut-on meubler son intérieur ?', answer: 'Oui, les Bells gagnés au quotidien servent à acheter du mobilier et à financer les projets demandés par les habitants.' },
      { question: 'Le jeu fonctionne-t-il à plusieurs ?', answer: 'Il se joue surtout en solo, mais la console permet de rendre visite au village d\'un ami en sans fil local.' },
    ],
    tips: ['Gardez une réserve de Bells avant les grosses dépenses.', 'Notez les demandes des voisins pour les traiter vite.', 'Une visite quotidienne vaut mieux qu\'une longue session.'],
  },
  'battle-city-nes-1985': {
    howToPlay: ['Déplacez le char avec la croix directionnelle.', 'Visez les murs de briques pour vous faire un passage.', 'L\'acier résiste aux tirs, contournez-le.', 'Ramassez les bonus de grenade et de pelle.'],
    faq: [
      { question: 'Deux joueurs peuvent-ils partager le même écran ?', answer: 'Oui, la version NES accueille deux joueurs, chacun avec son propre char, en coopération ou en rivalité.' },
      { question: 'Que se passe-t-il si l\'aigle est touché ?', answer: 'La partie s\'arrête aussitôt, c\'est la seule faute vraiment fatale dans ce jeu.' },
      { question: 'Les ennemis changent-ils de niveau en niveau ?', answer: 'Oui, ils accélèrent et varient leur trajectoire, ce qui oblige à déplacer sans cesse son char.' },
    ],
    tips: ['Creusez un passage dans le mur qui protège la base.', 'Gardez des munitions pour les chars rapides.', 'Le bonus d\'invincibilité tombe après quelques ennemis.'],
  },
  'bomberman-nes-1985': {
    howToPlay: ['Posez une bombe avec le bouton de tir et reculez.', 'Visez les murs friables pour ouvrir un passage.', 'Restez dans les couloirs dégagés pour sortir vivant.', 'Ramassez les bonus de portée et de bombes.'],
    faq: [
      { question: 'Comment la porte de sortie apparaît-elle ?', answer: 'Elle se montre une fois tous les ennemis du niveau vaincus, et il faut alors atteindre sa case.' },
      { question: 'Les icônes améliorent-elles les bombes ?', answer: 'Certaines ajoutent une bombe à votre stock, d\'autres étendent le rayon de souffle ou accélèrent vos déplacements.' },
      { question: 'Peut-on être tué par sa propre bombe ?', answer: 'Oui, et c\'est la mort la plus fréquente : la détonation part après un court délai, ménagez une issue.' },
    ],
    tips: ['Amenez une bombe de réserve avant de bloquer un couloir.', 'N\'assommez pas un ennemi acculé dans un passage.', 'Empilez les bombes en fin de niveau pour aller plus vite.'],
  },
  'cadillacs-and-dinosaurs-arcade-1993': {
    howToPlay: ['Frappez avec le bouton d\'attaque et gardez le rythme.', 'Alternez coups de poing et coups de pied en avançant.', 'Ramassez les armes et la nourriture posées au sol.', 'Sautez sur le dos des dinosaures pour les monter.'],
    faq: [
      { question: 'Combien de joueurs peuvent rester ensemble ?', answer: 'Trois au maximum ; quand un joueur est vaincu, la machine le remplace s\'il reste un personnage disponible.' },
      { question: 'L\'attaque spéciale coûte-t-elle des points de vie ?', answer: 'Oui, elle prélève un peu de vie, autant la garder pour les moments où le passage est libre.' },
      { question: 'Peut-on monter sur les dinosaures ?', answer: 'Oui, certains dinosaures se montent et vous offertent un coup de poing renforcé tant que vous restez dessus.' },
    ],
    tips: ['Frappez les ennemis entre eux pour dégager l\'écran.', 'Mangez ce qui tombe avant d\'engager le boss.', 'Reculez quand trois dinosaures arrivent ensemble.'],
  },
  'championship-lode-runner-nes-1985': {
    howToPlay: ['Déplacez-vous à la croix directionnelle et grimpez les échelles.', 'Creusez à gauche ou à droite pour piéger un garde.', 'Ramassez tous les lingots avant de quitter l\'étage.', 'Repartez avant que le trou ne se referme.'],
    faq: [
      { question: 'Les trous restent-ils ouverts ?', answer: 'Non, ils se referment rapidement : un garde coincé finit par s\'en échapper, et vous pouvez y tomber vous aussi.' },
      { question: 'Que faut-il ramasser pour terminer un niveau ?', answer: 'Chaque lingot d\'or du niveau : un seul lingot manquant bloque l\'ouverture de la sortie.' },
      { question: 'Comment éviter de rester coincé ?', answer: 'Creusez loin de votre chemin de fuite, sinon vous attendez immobile que le trou se referme.' },
    ],
    tips: ['Creusez loin de l\'escalier que vous devez reprendre.', 'Attirez un garde dans un trou avant de ramasser l\'or.', 'N\'entrez jamais dans un trou que vous venez de creuser.'],
  },
  'chinese-mahjong-html5': {
    howToPlay: ['Piochez une tuile du mur, puis défaassez celle qui gêne votre main.', 'Formez quatre groupes et une paire avec les tuiles restantes.', 'Déclarez la victoire dès que votre main atteint huit fan.', 'Gardez les tuiles de 2 à 8 pour conserver le plus d\'options.'],
    faq: [
      { question: 'Combien de tuiles utilisent les joueurs ?', answer: 'Le mahjong chinois repose sur 144 tuiles, en trois familles de couleurs, des honneurs et des fleurs.' },
      { question: 'Pourquoi faut-il atteindre huit fan ?', answer: 'C\'est une règle du règlement officiel : les mains trop simples ne sont pas comptées comme gagnantes.' },
      { question: 'Peut-on jouer de l\'argent sur ce site ?', answer: 'Non, le tirage des tuiles est aléatoire, ce site ne prend pas d\'argent et n\'offre aucun pari.' },
    ],
    tips: ['Mieux vaut une demi-flush correcte qu\'une main d\'une seule famille inatteignable.', 'Chaque kong donne une tuile de plus à vos adversaires : ne kongez pas au hasard.', 'Déclarez vos pongs tôt, ils libèrent vos tuiles et facilitent la suite.'],
  },
  'chinese-paladin-dos-1995': {
    howToPlay: ['Explorez le village et parlez à chaque personnage rencontré.', 'Entrez dans le donjon, ouvrez les coffres et résolvez les énigmes.', 'Au combat, choisissez Attaquer, Sort ou Objet pour chaque héros.', 'Surveillez les points de Qi avant de lancer une magie coûteuse.'],
    faq: [
      { question: 'Comment se résout une rencontre au corps à corps ?', answer: 'Chaque membre de l\'équipe choisit une commande au tour par tour, puis les ennemis répondent à leur tour.' },
      { question: 'Faut-il explorer toute la carte ?', answer: 'Oui, beaucoup d\'objets et de quêtes n\'apparaissent qu\'en parlant aux habitants de chaque lieu.' },
      { question: 'Ce jeu se joue-t-il en coopération ?', answer: 'Non, c\'est un jeu solo où vous dirigez toute l\'escouade devant l\'écran.' },
    ],
    tips: ['Chaque point de Qi dépensé pour un sort ne revient pas tout seul.', 'Parlez aux voyageurs des auberges : ils indiquent les quêtes du moment.', 'Montez les niveaux avant d\'affronter les boss de donjon.'],
  },
  'chobits-atashi-dake-no-hito-game-boy-advance-2002': {
    howToPlay: ['Parlez à Chi en choisissant des mots-clés dans les dialogues.', 'Surveillez son niveau d\'affection après chaque réponse donnée.', 'Choisissez une activité pour la journée : entraînement ou cadeau.', 'Comparez les options avant de valider, car la fin en dépend.'],
    faq: [
      { question: 'Comment fait-on monter l\'affection de Chi ?', answer: 'En répondant aux sujets qui l\'intéressent et en partageant les activités qu\'elle apprécie.' },
      { question: 'Y a-t-il plusieurs fins ?', answer: 'Oui, l\'affection et les choix de dialogue conduisent à plusieurs conclusions de l\'histoire.' },
      { question: 'La version est-elle sortie hors du Japon ?', answer: 'Non, cette simulation de 2002 n\'est sortie qu\'au Japon, sur Game Boy Advance.' },
    ],
    tips: ['Ne spammez pas les mêmes mots : Chi se lasse des réponses répétées.', 'L\'humeur du jour change la façon dont elle accueille vos sujets.', 'Gardez les petits cadeaux pour les jours où elle est distraite.'],
  },
  'circus-charlie-nes-1984': {
    howToPlay: ['Maintenez la touche de saut pour rebondir sur les ballons.', 'Marquez un temps d\'arrêt au sommet du saut sur les lions.', 'Utilisez la perche pour franchir les chevaux au galop.', 'Terminez le numéro aux trapèzes pour atteindre la ligne d\'arrivée.'],
    faq: [
      { question: 'Combien de numéros contient le jeu ?', answer: 'Cinq numéros : ballons, lions, chevaux, cerceaux en feu et trapèzes.' },
      { question: 'Peut-on changer de personnage ?', answer: 'Non, vous pilotez toujours le même acrobate, Charlie, du début à la fin de la partie.' },
      { question: 'Que se passe-t-il quand on tombe ?', answer: 'Charlie perd une vie et reprend le numéro où il est tombé, depuis son tout début.' },
    ],
    tips: ['Les singes sur les ballons reviennent vite : regardez toujours au-dessus.', 'Enchaîner les sauts sans toucher le sol reste plus sûr que le style.', 'Sur les trapèzes, fixez la suivante avant de lâcher celle du dessus.'],
  },
  'commandos-dos-1998': {
    howToPlay: ['Cliquez sur un commando puis sur sa destination pour le déplacer.', 'Activez la pause pour ralentir le temps et lire les rondes.', 'Coupez les fils et lancez une diversion pour écarter la patrouille.', 'Atteignez l\'objectif puis quittez la zone avant l\'alarme.'],
    faq: [
      { question: 'Peut-on suspendre l\'action ?', answer: 'Oui, le temps ralentit ou se fige tant que vous préparez un déplacement.' },
      { question: 'Faut-il éliminer les gardes ?', answer: 'Non. Une diversion ou une coupure de courant évite l\'affrontement et garde l\'alarme inactive.' },
      { question: 'Combien de joueurs le jeu accepte-t-il ?', answer: 'Un seul joueur : vous commandez toute l\'escouade depuis l\'ordinateur.' },
    ],
    tips: ['Envoyez un spécialiste diversionnaire pendant que les autres avancent.', 'Un garde surpris donne l\'alarme : restez dans les angles morts.', 'Les explosifs du sabotageur détruisent une installation d\'un seul geste.'],
  },
  'contra-1987-arcade-1987': {
    howToPlay: ['Déplacez votre commando avec le joystick, puis tirez en marchant.', 'Visez en diagonale grâce aux huit angles de tir disponibles.', 'Ramassez les capsules volantes pour obtenir une arme plus puissante.', 'Restez en mouvement pendant les combats contre les boss.'],
    faq: [
      { question: 'Peut-on s\'affronter à deux sur l\'arcade ?', answer: 'Oui, la borne arcade permet la coopération : les deux joueurs se partagent le même écran.' },
      { question: 'Comment changer d\'arme ?', answer: 'Les capsules volantes contiennent des bonus : mitrailleuse, laser ou tir en éventail.' },
      { question: 'Pourquoi est-il si difficile ?', answer: 'Un seul projectile adverse suffit à tuer, il faut donc esquiver plutôt qu\'affronter de face.' },
    ],
    tips: ['Récupérez le tir en éventail tôt, il couvre toute la largeur de l\'écran.', 'Sur les niveaux en vue de dessus, ne restez jamais immobile.', 'Gardez une capsule en réserve pour le boss final.'],
  },
  'contra-gender-swap-nes-1988': {
    howToPlay: ['Déplacez l\'héroïne avec les flèches et tirez avec le bouton A.', 'Sautez par-dessus les gouffres et accroupissez-vous sous les tirs.', 'Récupérez les capsules pour obtenir le tir en éventail ou le laser.', 'Repérez le point faible du boss avant de tirer sans arrêt.'],
    faq: [
      { question: 'Le jeu est-il une sortie officielle ?', answer: 'Non, c\'est une variante non officielle, jamais commercialisée par Konami.' },
      { question: 'Que changent les capsules de bonus ?', answer: 'Elles remplacent les bonus habituels et améliorent l\'arme beaucoup plus vite.' },
      { question: 'Ce mod accepte-t-il une seconde manette ?', answer: 'Oui, deux joueurs peuvent avancer chacun de leur côté sur le même écran.' },
    ],
    tips: ['Ne tirez qu\'en marchant : les ennemis vous repèrent plus vite à l\'arrêt.', 'Repérez les tourelles avant de franchir la zone qu\'elles couvrent.', 'Les niveaux verticaux demandent de sauter souvent pour éviter les projectiles.'],
  },
  'contra-hard-corps-genesis-1994': {
    howToPlay: ['Choisissez un des quatre soldats, chacun avec sa capacité spéciale.', 'Courrez, sautez et tirez en diagonale pour éviter les projectiles.', 'Installez les modules d\'arme trouvés pour renforcer votre tir.', 'Suivez les embranchements à chaque fin de niveau.'],
    faq: [
      { question: 'Qu\'apportent les modules d\'arme ?', answer: 'Chaque module remplace ou complète l\'arme de base et change la façon de tirer.' },
      { question: 'Comment fonctionne l\'arme à barrière ?', answer: 'Elle projette un champ qui stoppe les projectiles sur une courte distance.' },
      { question: 'Le parcours est-il toujours le même ?', answer: 'Non, les bifurcations mènent à des niveaux et des boss différents selon vos choix.' },
    ],
    tips: ['Réservez l\'attaque spéciale pour le moment où l\'écran déborde.', 'La roulade évite un tir mais coûte une seconde : mesurez son utilité.', 'Étudiez les deux voies avant de trancher, l\'une cache un module rare.'],
  },
  'contra-iii-the-alien-wars-snes-1992': {
    howToPlay: ['Déplacez-vous avec les flèches, sautez et tirez en visant le haut.', 'Visez les capsules flottantes pour obtenir le laser ou les missiles.', 'Changez d\'arme à la volée avec la touche de sélection.', 'Le bouton d\'épaule lance une bombe qui nettoie l\'écran.'],
    faq: [
      { question: 'Combien d\'étapes compte Contra III - The Alien Wars ?', answer: 'Six étapes alternent vue de côté et vue de dessus, chacune clôturée par un boss.' },
      { question: 'Peut-on porter deux armes en même temps ?', answer: 'Oui, le joueur transporte deux armes et bascule de l\'une à l\'autre quand une capsule l\'exige.' },
      { question: 'Ce jeu se joue-t-il à plusieurs sur Super Famicom ?', answer: 'Non, la version Super Famicom est prévue pour un seul joueur.' },
    ],
    tips: ['Gardez le fusil à dispersion dès son apparition, il frappe en largeur.', 'En vue de dessus, tournez la visée avant de tirer pour éviter les balles.', 'Repérez les points faibles des boss, leurs salves sont prévisibles.'],
  },
  'contra-nes-1988': {
    howToPlay: ['Tirez en marchant, et même en plein saut pour viser vers le bas.', 'Sautez par-dessus les projectiles et les fossés entre les plateformes.', 'Visez les capsules suspendues pour obtenir le fusil à dispersion.', 'En mode deux joueurs, le second joystick commande l\'autre commando.'],
    faq: [
      { question: 'Comment jouer à deux sur Contra ?', answer: 'Le mode deux joueurs active un second commando, chacun avec son joystick.' },
      { question: 'Que faut-il viser pour améliorer son arme ?', answer: 'Les capsules flottantes, qui s\'ouvrent et livrent une icône d\'arme.' },
      { question: 'Combien d\'étapes compte la campagne ?', answer: 'Huit étapes, de la jungle jusqu\'aux bases verticales qui défilent de bas en haut.' },
    ],
    tips: ['Le code Konami au titre donne des vies : Haut, Haut, Bas, Bas, Gauche, Droite...', 'Restez en mouvement, les soldats tirent en continu depuis les crêtes.', 'Abattez les points d\'apparition avant qu\'ils ne remplissent l\'écran.'],
  },
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997': {
    howToPlay: ['Dirigez Crash au stick gauche, le bouton de saut franchit les écarts.', 'Tournez sur vous-même pour casser les caisses et écarter les ennemis.', 'Ramassez les fruits Wumpa, ils ajoutent des vies au compteur.', 'Sautez sur les tortues pour rebondir vers les caisses hors de portée.'],
    faq: [
      { question: 'Que faut-il ramasser dans Crash Bandicoot 2 ?', answer: 'Des fruits Wumpa, des cristaux et des gemmes, comptés à la fin de chaque niveau.' },
      { question: 'Que peut contenir une caisse brisée ?', answer: 'Un fruit, un masque, une vie supplémentaire ou un chemin secret vers un bonus.' },
      { question: 'Le jeu accepte-t-il deux joueurs ?', answer: 'Non, ce volet se joue à une seule personne, en alternant entre les personnages.' },
    ],
    tips: ['Les masques donnent une invincibilité temporaire, gardez-les pour les gouffres.', 'Chaque niveau cache une sortie de secours et des caisses bonus au fond.', 'Sur la glace, freinez avant les virages, l\'adhérence disparaît.'],
  },
  'crash-bandicoot-ps1-1996': {
    howToPlay: ['Le joystick gauche oriente Crash, le bouton croix le fait sauter.', 'Le bouton carré déclenche la rotation qui brise les caisses.', 'Enfoncez le bouton rond pour s\'accroupir sous les obstacles.', 'Ramassez les fruits Wumpa avant d\'atteindre la sortie du niveau.'],
    faq: [
      { question: 'Quel est le but de Crash Bandicoot ?', answer: 'Traverser chaque niveau jusqu\'à la sortie et délivrer la copaine de Crash du Dr Cortex.' },
      { question: 'Comment gagner des vies supplémentaires ?', answer: 'En ramassant cent fruits Wumpa, le compteur monte et Crash obtient une vie.' },
      { question: 'Faut-il une manette analogique ?', answer: 'Le jeu se joue au clavier comme à la manette, l\'analogique reste plus confortable.' },
    ],
    tips: ['Chaque caisse frappée peut rendre une vie, un fruit ou un chemin caché.', 'Regardez le décor avant de sauter, les gouffres ne pardonnent pas.', 'Revenez en arrière pour laisser les ennemis quitter l\'écran.'],
  },
  'dad-n-me-flash-2005': {
    howToPlay: ['Déplacez le personnage violet avec les flèches gauche et droite.', 'Frappez avec la touche Z, la touche X lance l\'attaque spéciale.', 'Avancez dans les rues et repoussez les enfants qui vous attaquent.', 'Ramassez les poubelles et lancez-les sur les assaillants.'],
    faq: [
      { question: 'Dans quel genre de jeu se range Dad \'n Me ?', answer: 'C\'est un beat \'em up Flash à défilement latéral, proche des bagarreurs d\'arcade de 1980.' },
      { question: 'Quelles touches servent à frapper ?', answer: 'La touche Z donne un coup léger, la touche X un coup lourd plus puissant.' },
      { question: 'Existe-t-il un mode à plusieurs joueurs ?', answer: 'Non, cette version Flash se joue seul, dans une seule manche.' },
    ],
    tips: ['Frappez puis reculez : ce rythme évite de se laisser encercler.', 'Les poubelles font d\'excellentes armes jetables contre les groupes d\'enfants.', 'Gardez un coup de force pour les moments où l\'écran se remplit.'],
  },
  'donkey-kong-nes-1983': {
    howToPlay: ['Marchez avec les flèches, montez les échelles avec la flèche du haut.', 'Sautez avec le bouton A pour franchir les barils qui roulent.', 'Les billes de feu traversent l\'écran, attendez leur retombée.', 'Sur les tapis roulants, marchez à contre sens pour rester en place.'],
    faq: [
      { question: 'Comment rescues-tu Pauline dans Donkey Kong ?', answer: 'En atteignant le sommet de l\'immeuble par les échelles, Mario libère Pauline du gorille.' },
      { question: 'Que se passe-t-il quand Mario prend un marteau ?', answer: 'Il brise barils et ennemis, mais le marteau disparaît après quelques secondes.' },
      { question: 'Le jeu propose-t-il un mode deux joueurs ?', answer: 'Non, la version Famicom se joue à une seule personne.' },
    ],
    tips: ['Repérez la trajectoire du baril avant de franchir une plateforme.', 'Les marteaux détruisent les barils, mais ils vous lâchent après quelques coups.', 'Attendez que les billes de feu retombent avant de traverser le vide.'],
  },
  'double-dragon-advance-gba-2003': {
    howToPlay: ['Le stick gauche avance, A frappe à droite, B frappe à gauche.', 'Enchaînez les coups pour remplir la jauge de combo.', 'Ramassez un fouet, un couteau ou un tonneau pour frapper plus fort.', 'Restez mobile, les ennemis vous encerclent vite au milieu de l\'écran.'],
    faq: [
      { question: 'Quels personnages peut-on incarner ?', answer: 'Billy Lee, et Jimmy Lee lorsque le mode deux joueurs est activé.' },
      { question: 'Comment fonctionne le compteur de combo ?', answer: 'Chaque coup réussi sans interruption augmente la jauge, et la technique spéciale part quand elle est pleine.' },
      { question: 'Le jeu reprend-il l\'arcade de 1987 ?', answer: 'Oui, avec des graphismes refaits, des niveaux en plus et de nouvelles attaques.' },
    ],
    tips: ['La jauge monte quand les coups s\'enchaînent sans laisser de pause.', 'Les armes ramassées se brisent après quelques coups, prévoyez un plan B.', 'Gardez vos distances pendant les combats contre les chefs.'],
  },
  'double-dragon-ii-revenge-nes-1989': {
    howToPlay: ['Le bouton A frappe vers la droite, le bouton B vers la gauche.', 'Appuyez sur A et B ensemble pour sauter.', 'Frappez au sommet du saut pour lancer le tourbillon ou le uppercut.', 'Avancez dans la ville sans tomber dans les fosses.'],
    faq: [
      { question: 'Pourquoi les boutons d\'attaque semblent-ils inversés ?', answer: 'Sur Famicom, A attaque vers la droite et B vers la gauche, quelle que soit l\'orientation.' },
      { question: 'Comment obtenir les coups spéciaux ?', answer: 'En sautant avec A+B puis en frappant au point le plus haut de l\'arc.' },
      { question: 'Que signifie la mention Chinese Translation ?', answer: 'La version affichée ici est la traduction chinoise du jeu : les textes sont traduits, la mécanique reste la même.' },
    ],
    tips: ['La touche A+B permet de dégager les ennemis sans se faire toucher.', 'Gardez une distance régulière, les ennemis arrivent des deux côtés.', 'Les fosses et les pointes punissent les combos trop longs.'],
  },
  'double-dragon-iii-the-sacred-stones-nes-1991': {
    howToPlay: ['Déplacez votre combattant avec les flèches gauche et droite.', 'Frappez avec le bouton d’attaque et attrapez les ennemis.', 'Ramassez au sol les objets laissés par les adversaires.', 'Récupérez les pierres sacrées, puis affrontez le boss final.'],
    faq: [
      { question: 'Combien d’étapes compte l’aventure ?', answer: 'Six étapes traversent le monde, chacune se terminant par un combat contre un chef de gang.' },
      { question: 'Peut-on s\'affronter à deux sur la même console ?', answer: 'Oui, le mode deux joueurs associe les combattants et les ennemis tombent plus vite à deux.' },
      { question: 'Un combattant vaincu revient-il ?', answer: 'Non, il reste à terre jusqu’à la fin de la manche, ce qui oblige à temporiser.' },
    ],
    tips: ['Enchaînez coups de poing et coups de pied pour repousser une foule entière.', 'Ramassez les objets au sol, ils rendent des points de vie.', 'Gardez un peu de vie pour le combat de boss, il ne pardonne pas.'],
  },
  'double-dragon-v-the-shadow-falls-jaguar-1994': {
    howToPlay: ['Déplacez votre lutteur avec la croix directionnelle de la manette.', 'Frappez avec le bouton A et lancez les projections avec le bouton B.', 'Gardez la direction arrière enfoncée pour bloquer les attaques.', 'Combinez une direction et un bouton pour déclencher un coup spécial.'],
    faq: [
      { question: 'Pourquoi cette version est-elle rare ?', answer: 'Elle est sortie uniquement sur Atari Jaguar en 1994 et n’a jamais eu d’édition sur d’autres consoles.' },
      { question: 'Combien de joueurs participent à la fois ?', answer: 'Un seul joueur par combat, face à une série d’adversaires tirés du tournoi.' },
      { question: 'Faut-il connaître la série pour jouer ?', answer: 'Non, chaque combattant possède ses propres coups, que l’on découvre au fil des duels.' },
    ],
    tips: ['Frappez un adversaire au sol pour une projection plus marquée.', 'Ne spammez pas les attaques, la garde épuise moins de vie qu’une erreur.', 'Repérez le rythme de l’adversaire avant de lancer un coup spécial.'],
  },
  'doudizhu-gcoin-html5-2013': {
    howToPlay: ['Répondez à l’appel pour prendre la main du landlord.', 'Sélectionnez les cartes d’une combinaison régulière.', 'Validez votre combinaison avec le bouton de jeu.', 'Suivez les cartes restantes dans le coin de l’écran.'],
    faq: [
      { question: 'La distribution change-t-elle la donne ?', answer: 'Elle vous attribue les trois cartes en trop et fixe les combinaisons possibles, mais c\'est la façon de les poser qui emporte la manche.' },
      { question: 'Peut-on y jouer de l’argent ?', answer: 'Non, ce site ne prend pas d\'argent et n\'offre aucun pari, seulement un jeu gratuit.' },
      { question: 'Avec qui jouez-vous la partie ?', answer: 'Deux adversaires contrôlés par l\'ordinateur complètent la table à trois.' },
    ],
    tips: ['Évacuez d’abord les petites cartes pour alléger votre main.', 'Gardez une grosse paire pour contrer l’adversaire au bon moment.', 'Ne jouez pas une carte isolée trop tôt, vous perdez la main.'],
  },
  'doudizhu-html5-2013': {
    howToPlay: ['Répondez à l’appel des mains pour obtenir le rôle de landlord.', 'Rassemblez une suite, une paire ou un trio pour ouvrir le jeu.', 'Reprenez la main quand un adversaire pose une faible combinaison.', 'Terminez la partie dès que votre dernière carte est posée.'],
    faq: [
      { question: 'Les cartes sont-elles choisies à l’avance ?', answer: 'Non, elles sont distribuées au hasard, et le landlord reçoit les cartes en trop de la part.' },
      { question: 'Les deux camps sont-ils préparés ?', answer: 'Non, les deux adversaires sont dirigés par l’ordinateur et réagissent à vos combinaisons.' },
      { question: 'Peut-on changer de camp en cours de partie ?', answer: 'Non, le rôle est fixé à l’appel des cartes et ne bouge plus ensuite.' },
    ],
    tips: ['Surveillez ce que vos adversaires déposent avant de passer votre tour.', 'Jouez une carte faible quand vous n’avez plus rien à perdre.', 'Comptez vos cartes restantes, c’est là que se décide la fin.'],
  },
  'fifa-2000-major-league-soccer-ps1-1999': {
    howToPlay: ['Déplacez votre joueur avec la direction analogique.', 'Passez au bouton carré et tirez au bouton rond.', 'Changez de joueur avec la touche R2 pour faire du pressing.', 'Cadrez votre frappe dans les angles quand le gardien sort.'],
    faq: [
      { question: 'Les licences de la MLS sont-elles présentes ?', answer: 'Le jeu réunit les clubs de Major League Soccer, avec quelques clubs internationaux et des équipes nationales.' },
      { question: 'Peut-on piloter toute l’équipe ?', answer: 'Non, un seul joueur est contrôlé à la fois, les autres se placent seuls autour du ballon.' },
      { question: 'Y a-t-il un mode saison ?', answer: 'Oui, vous constituez l’équipe, choisissez une formation et enchaînez les rencontres du championnat.' },
    ],
    tips: ['Une passe au sol courte perd moins de ballons qu’un lob risqué.', 'Relâchez le sprint de temps en temps, l’endurance conditionne la fin de match.', 'Visez les coins plutôt que le centre, le gardien couvre mieux l’axe.'],
  },
  'final-fight-3-snes-1992': {
    howToPlay: ['Avancez avec les flèches et frappez avec le bouton d’attaque.', 'Frappez en l’air après un saut pour repousser un groupe d’ennemis.', 'Ramassez les tuyaux et les couteaux abandonnés dans les rues.', 'Déclenchez la super attaque lorsque la jauge atteint sa limite.'],
    faq: [
      { question: 'Peut-on prendre un second combattant en renfort ?', answer: 'Oui, la version Super Famicom accueille deux joueurs en coopération sur la même console.' },
      { question: 'Les niveaux offrent-ils plusieurs sorties ?', answer: 'Oui, certains embranchements mènent à des zones différentes selon les personnages rencontrés.' },
      { question: 'À quoi sert la jauge de super ?', answer: 'Elle monte quand vous frappez et quand vous encaissez, puis elle déclenche une attaque qui nettoie une foule.' },
    ],
    tips: ['Ramassez un tuyau pour botteler plusieurs ennemis à la suite.', 'Ne restez jamais immobile, l’encerclement est votre pire ennemi.', 'Gardez une réserve de vie, les boss frappent beaucoup plus fort.'],
  },
  'fire-emblem-the-blazing-blade-gba-2003': {
    howToPlay: ['Déplacez un personnage sur la grille avec la croix directionnelle.', 'Choisissez Arme, Magie ou Objet pour l’action du personnage.', 'Vérifiez les portées ennemies avant de valider la fin du tour.', 'Placez les archers et les soigneurs derrière les chevaliers.'],
    faq: [
      { question: 'Un personnage vaincu revient-il en jeu ?', answer: 'Non, il est perdu définitivement, il faut donc peser le risque avant d’engager le combat.' },
      { question: 'Que change le triangle des armes ?', answer: 'Épées, lances et haches se battent en cycle, chacune l’emportant sur la précédente, avec un rapport comparable pour la magie.' },
      { question: 'Comment obtenir des statistiques plus fortes ?', answer: 'Les conversations entre alliés de rang proche accordent des bonus de statistiques et de la force.' },
    ],
    tips: ['Une forêt ou un fort apporte un bonus de santé et d’esquive.', 'Frappez de flanc ou de dos pour infliger davantage de dégâts.', 'Sauvegardez avant les combats difficiles, la défaite est irréversible.'],
  },
  'flame-dragon-knight-2-dos-1995': {
    howToPlay: ['Sélectionnez un héros avec les flèches et déplacez-le sur la grille.', 'Choisissez attaque, sort ou objet dans le menu d’action.', 'Visez le flanc ou le dos d’un ennemi pour plus de dégâts.', 'Explorez la carte pour trouver les clés qui ouvrent les passages.'],
    faq: [
      { question: 'Comment se gagne un duel au corps à corps ?', answer: 'Au tour par tour : chaque héros bouge d’un nombre limité de cases puis exécute une seule action.' },
      { question: 'Pourquoi la position est-elle décisive ?', answer: 'Frapper de côté ou de dos blesse davantage, et mettre les mages derrière les chevaliers protège les plus fragiles.' },
      { question: 'Existe-t-il des passages cachés ?', answer: 'Oui, des clés et des couloirs secrets existent sur les cartes et ouvrent des zones sinon inaccessibles.' },
    ],
    tips: ['Éliminez les mages ennemis avant qu’ils ne touchent votre ligne de front.', 'Gardez au moins une potion pour chaque combat difficile.', 'Ne déplacez pas un héros qui n’a plus d’action possible après son attaque.'],
  },
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994': {
    howToPlay: ['Sélectionnez vos héros sur la carte et avancez de case en case.', 'Déplacez chaque combattant sur la grille avant d’agir.', 'Vérifiez la portée de l’arme avant de choisir l’attaque.', 'Placez les archers en hauteur et protégez les magieurs.'],
    faq: [
      { question: 'Le combat se joue-t-il en temps réel ou au tour par tour ?', answer: 'Chaque affrontement se joue au tour par tour : vous déplacez une unité, l’ennemi réagit, puis vous agissez.' },
      { question: 'Combien de joueurs peuvent s’asseoir devant l’écran ?', answer: 'Le jeu est prévu pour un seul joueur, il n’existe pas de mode à deux sur la même machine.' },
      { question: 'Peut-on interrompre la partie et la reprendre plus tard ?', answer: 'La version DOS d’origine est un logiciel autonome, sans sauvegarde ni reprise de partie intégrée.' },
    ],
    tips: ['Les sorts de zone sont décisifs contre les groupes d’ennemis.', 'Soignez vos unités fragiles avant d’engager les chefs.', 'Gardez des points de magie pour les batailles de fin de niveau.'],
  },
  'from-tv-animation-slam-dunk-2-snes-1995': {
    howToPlay: ['Déplacez votre joueur avec la croix directionnelle.', 'Passez avec un bouton et tirez vers le panier avec un autre.', 'Appuyez sur le bouton turbo pour de courts sprints.', 'Volez le ballon pour casser l’attaque adverse.'],
    faq: [
      { question: 'Comment lance-t-on une rencontre ?', answer: 'Choisissez une équipe de lycée, puis appuyez sur Start pour commencer le match.' },
      { question: 'Peut-on faire un match à plusieurs sur la même console ?', answer: 'Non, la version Super Famicom se joue à un seul joueur contre l’ordinateur.' },
      { question: 'Le bouton turbo est-il indispensable ?', answer: 'Non, il ne sert qu’à un accélération courte et consomme l’endurance du joueur.' },
    ],
    tips: ['Passez d’abord, la passe ouvre souvent une meilleure solution.', 'Restez près du panier pour des tirs à fort pourcentage.', 'Déclenchez le coup spécial quand la jauge de puissance est pleine.'],
  },
  'gals-panic-arcade': {
    howToPlay: ['Déplacez le curseur de gauche à droite en bas de l’écran.', 'Tirez un projectile vers le haut pour toucher les plaques.', 'Évitez les balles qui rebondissent, elles coûtent une vie.', 'Videz l’écran de haut en bas pour dégager l’image.'],
    faq: [
      { question: 'Comment marque-t-on des points dans cette borne ?', answer: 'Chaque plaque touchée par un projectile rapporte des points, le total dépend donc des cibles atteintes.' },
      { question: 'Y a-t-il de l’argent ou des paris dans ce jeu ?', answer: 'Non, c’est un jeu d’arcade gratuit : aucun paiement n’est possible et aucun pari n’existe.' },
      { question: 'L’image cachée finit-elle par apparaître en entier ?', answer: 'Elle se révèle au fur et à mesure, plaque après plaque, à mesure que vous libérez l’écran.' },
    ],
    tips: ['Commencez par les bords pour créer un espace de tir sûr.', 'Attendez que les balles se regroupent avant de tirer.', 'Repérez leurs trajectoires avant d’attaquer le centre.'],
  },
  'geometry-dash-advance-gba-2025': {
    howToPlay: ['Maintenez le bouton de saut pour esquiver les obstacles.', 'Appuyez sur Start puis Select pour ouvrir le mode entraînement.', 'Personnalisez l’icône du cube dans l’écran de configuration.', 'Lancez le test musical pour caler vos sauts sur le tempo.'],
    faq: [
      { question: 'Quels niveaux sont inclus dans cette version ?', answer: 'Les niveaux officiels jusqu’à Blast Processing, plus une large sélection de niveaux personnalisés.' },
      { question: 'Comment joindre le mode entraînement ?', answer: 'Appuyez sur Start pendant une partie pour ouvrir l’écran de pause, puis sur Select.' },
      { question: 'Y a-t-il des niveaux sans fin ?', answer: 'Oui, le mode sans fin bâtit une piste infinie dont les obstacles sont tirés au hasard.' },
    ],
    tips: ['Ralentissez le rythme pour mémoriser les premiers passages.', 'Repérez le motif complet avant de tenter le saut en rythme.', 'Le mode entraînement ne compte aucun point, servez-vous-en pour apprendre.'],
  },
  'ghost-chaser-densei-snes-1994': {
    howToPlay: ['Frappez avec le bouton d’attaque pour lancer les combos.', 'Sautez par-dessus les gardes pour esquiver leurs coups.', 'Touchez deux fois une direction puis attaquez pour vous élancer.', 'Marchez dans un ennemi pour le saisir et le projeter.'],
    faq: [
      { question: 'Comment choisit-on son combattant ?', answer: 'Les trois personnages sont proposés au début du jeu, chacun avec ses attaques spéciales.' },
      { question: 'Comment dégager de l’espace au milieu d’un groupe ?', answer: 'Le coup de zone s’obtient en pressant l’attaque et le saut ensemble, mais il coûte un peu de vie.' },
      { question: 'Les enchaînements se déclenchent-ils automatiquement ?', answer: 'Non, chaque combo demande une frappe suivie d’un saut réalisé au bon moment.' },
    ],
    tips: ['Ne reste jamais encerclé, sortez du tas avant d’attaquer.', 'Gardez les coups spéciaux pour les chefs de niveau.', 'Les projections font très mal, même quand elles portent.'],
  },
  'golden-axe-ii-genesis-1991': {
    howToPlay: ['Choisissez Ax Battler, Gilius Thunderhead ou Tyris Flare.', 'Frappez, sautez et tassez les groupes d’adversaires.', 'Ramassez les livres de magie laissés par les voleurs verts.', 'Montez votre monture dès qu’elle apparaît à l’écran.'],
    faq: [
      { question: 'Combien de figures le casting de ce jeu compte-t-il ?', answer: 'Trois : Ax Battler, Gilius Thunderhead et Tyris Flare, avec des armes et des sorts propres.' },
      { question: 'Comment se procure-t-on des sorts ?', answer: 'Les voleurs verts lâchent des livres de magie qu’il suffit de ramasser au sol.' },
      { question: 'La cartouche permet-elle de sauvegarder une partie ?', answer: 'La version d’origine sur cartouche ne le permet pas, chaque partie se joue d’un bout à l’autre.' },
    ],
    tips: ['Gardez la magie pour le boss plutôt que pour les foules.', 'Restez groupés pour ne pas être cerné par derrière.', 'Frappez en avançant vers l’ennemi plutôt qu’en reculant.'],
  },
  'grand-theft-auto-2-ps1-1999': {
    howToPlay: ['Prenez une mission de taxi ou de livraison pour apprendre la ville.', 'Conduisez avec la croix directionnelle et freinez au bon moment.', 'Visez les voitures de police pour distancer les poursuivants.', 'Entrez dans un garage de repeinte pour dissiper la traîne.'],
    faq: [
      { question: 'Comment gagne-t-on de l’argent dans ce jeu ?', answer: 'Les missions de taxi, de livraison et de transport paient une somme fictive, valable seulement en jeu.' },
      { question: 'Le site prélève-t-il de l’argent ?', answer: 'Aucune, il s’agit d’un jeu gratuit : rien n’est facturé et aucun pari n’est proposé.' },
      { question: 'Comment se débarrasser de la police ?', answer: 'Conduire vite et se réfugier dans un garage de repeinte fait disparaître le niveau de poursuite.' },
    ],
    tips: ['Ménagez la jauge de vie avant d’accepter un nouveau boulot.', 'Servir un gang indispose ses rivaux, réfléchissez avant de changer.', 'Changer de véhicule coupe plus vite la traîne de poursuivants.'],
  },
  'grand-theft-auto-chinatown-wars-nds-2009': {
    howToPlay: ['Complétez les missions pour gravir les échelons des gangs.', 'Piquez les voitures en croisant les doigts sur l’écran tactile.', 'Lancez des cocktails molotov pour dégager une rue bloquée.', 'Repeignez votre véhicule dans une station pour semer la police.'],
    faq: [
      { question: 'À quoi sert l’écran tactile ?', answer: 'Il permet d’ouvrir les voitures, de lancer des cocktails molotov et de valider certains menus.' },
      { question: 'Peut-on changer la couleur de sa voiture ?', answer: 'Oui, une station de repeinte modifie la couleur du véhicule et fait baisser le niveau de poursuite.' },
      { question: 'Peut-on changer de véhicule au milieu d\'une mission ?', answer: 'Non, la version Nintendo DS se joue à un seul joueur, en alternant marche et véhicule.' },
    ],
    tips: ['Commencez par les livraisons : elles rapportent peu mais enseignent les commandes.', 'Rangez l’arme à feu quand la rue est très fréquentée.', 'Gardez une issue libre avant chaque affrontement de gangs.'],
  },
  'grand-theft-auto-london-1969-ps1-1999': {
    howToPlay: ['Déplacez le personnage avec les flèches et montez dans une voiture.', 'Trouvez une cabine téléphonique dans la rue pour accepter un contrat.', 'Changez de véhicule pour semer la police quand les étoiles montent.', 'Ramassez les icônes de pot-de-vin dissimulées dans la ville.'],
    faq: [
      { question: 'Comment faire baisser le niveau de recherche ?', answer: 'Il faut fuir assez longtemps pour perdre la patrouille, ou ramasser une icône de pot-de-vin posée dans la rue.' },
      { question: 'Peut-on y jouer à plusieurs sur un même écran ?', answer: 'Non, ce titre se joue à un seul joueur, comme l\'original de la série.' },
      { question: 'Faut-il payer pour y accéder ?', answer: 'Non, la version affichée se lance gratuitement dans un navigateur, sans achat ni abonnement.' },
    ],
    tips: ['Les ruelles étroites coupent la ligne de vue des voitures de police.', 'Commencez par les contrats simples pour vous constituer une réserve.', 'Changer de voiture à chaque fuite coûte moins de temps qu\'un affrontement.'],
  },
  'grand-theft-auto-ps1-1997': {
    howToPlay: ['Prenez la voiture au volant d\'une flèche, et freinez avec l\'autre.', 'Entrez dans une cabine téléphonique pour déclencher une mission.', 'Visez avec le bouton d\'action, puis tirez sur la cible indiquée.', 'Abandonnez la voiture en marche pour rompre une poursuite.'],
    faq: [
      { question: 'Le niveau de recherche redescend-il tout seul ?', answer: 'Non, il faut rompre le contact, par exemple en changeant de véhicule ou en passant sous un pont.' },
      { question: 'Combien de villes sont ouvertes au fil du jeu ?', answer: 'Trois : Liberty City, puis Vice City et San Andreas s\'ouvrent à mesure que la carrière progresse.' },
      { question: 'Une manette est-elle nécessaire pour jouer ?', answer: 'Tout se fait au clavier, ce qui convient le mieux à une version jouée dans un navigateur.' },
    ],
    tips: ['Ramassez les bonus de vie cachés dans les rues pour encaisser un choc de plus.', 'Privilégiez les motos dans les ruelles où les voitures ne passent pas.', 'Ne tirez pas en pleine rue pour un simple vol de véhicule.'],
  },
  'harry-potter-and-the-philosopher-s-stone-ps1-2001': {
    howToPlay: ['Déplacez Harry à la croix directionnelle et visez avec l\'autre stick.', 'Appuyez sur le bouton d\'action pour lancer le sortilège choisi.', 'Enfoncez le bouton de saut pour franchir les plateformes.', 'Repérez les préfets avant d\'entrer dans un couloir surveillé.'],
    faq: [
      { question: 'Quels sortilèges sont enseignés en premier ?', answer: 'Flipendo pour pousser un objet et Alohomora pour ouvrir une porte sont parmi les premiers appris ; d\'autres arrivent plus tard.' },
      { question: 'Peut-on revenir en arrière pendant l\'aventure ?', answer: 'Le jeu prévoit des points de reprise, notamment près des statues de hibou, qui servent de repères de progression.' },
      { question: 'Comment gagner des points pour sa maison ?', answer: 'En prenant part aux activités de l\'école, notamment au match de Quidditch et aux leçons données en classe.' },
    ],
    tips: ['Les paquets de friandises brillent au sol : ramassez-les au passage.', 'Les cartes de sorcier sont dispersées, ouvrez chaque salle visitée.', 'Repérez le chemin de ronde des préfets avant de traverser le couloir.'],
  },
  'hikaru-no-go-gba-2002': {
    howToPlay: ['Posez votre pierre sur une intersection libre du goban.', 'Alternez les coups, puis contestez les territoires en fin de partie.', 'Répondez aux dialogues pour lancer les matchs du chapitre suivant.', 'Utilisez les parties enregistrées pour relire les coups d\'un maître.'],
    faq: [
      { question: 'Comment un groupe de pierres est-il capturé ?', answer: 'Un groupe disparaît quand il est entouré de pierres adverses et qu\'il ne lui reste aucun espace vital.' },
      { question: 'Peut-on rejouer les parties des maîtres ?', answer: 'Oui, certaines parties enregistrées sont proposées à l\'étude pour comprendre le choix des coups.' },
      { question: 'Le go se joue-t-il à plusieurs ici ?', answer: 'Les parties se jouent contre l\'ordinateur, la version du navigateur ne propose pas de duel en local.' },
    ],
    tips: ['Un œil vide, même tout petit, protège un groupe de la capture.', 'Protégez vos propres pierres avant de chercher à prendre celles d\'en face.', 'Lisez la partie plusieurs coups d\'avance avant de poser une pierre.'],
  },
  'hong-kong-mahjong-html5': {
    howToPlay: ['Piochez une tuile, puis défaillez celle qui ne vous sert pas.', 'Réclamez le chow ou le pong dès qu\'une tuile vous avantage.', 'Contrôlez que votre main vaut au moins trois fan avant de valider.', 'Comptez les fan de chaque groupe à la fin de la manche.'],
    faq: [
      { question: 'Combien de tuiles contient un jeu complet ?', answer: '136 tuiles : 108 numérotées en bambous, caractères et cercles, plus 28 honneurs faits de vents et de dragons.' },
      { question: 'Qui règle la manche quand un joueur gagne ?', answer: 'Seul le gagnant marque les points, les trois autres paient ; si la tuile décisive est défaillée par un adversaire, c\'est lui qui règle tout.' },
      { question: 'Peut-on parier de l\'argent sur ce jeu ?', answer: 'Non, le site ne prend pas d\'argent et n\'offre aucun pari ; tout dépend du tirage aléatoire des tuiles.' },
    ],
    tips: ['Les honneurs valent cher, ne les gardez pas trop longtemps en réserve.', 'Défailler une tuile inutile vous fait perdre un tour de jeu.', 'Surveillez le mur : la dernière tuile piochée rapporte des fan en plus.'],
  },
  'initial-d-another-stage-cn-gba-2002': {
    howToPlay: ['Choisissez une commande à chaque point de décision du tracé.', 'Freinez avant l\'entrée du virage pour lancer la glisse.', 'Surveillez la jauge d\'adhérence, elle annonce le tête-à-queue.', 'Attaquez l\'adversaire quand il sort de sa trajectoire.'],
    faq: [
      { question: 'Que change la version chinoise par rapport à l\'original ?', answer: 'Seuls les textes sont traduits, les règles de course et les commandes restent celles du jeu Sammy de 2002.' },
      { question: 'On pilote directement la voiture ?', answer: 'Non, vous sélectionnez des ordres comme accélérer, freiner, glisser ou doubler aux points clés du parcours.' },
      { question: 'Faut-il une manette pour ce jeu ?', answer: 'Les ordres se donnent avec les boutons de la console, la manette n\'apporte rien d\'indispensable.' },
    ],
    tips: ['Une mauvaise commande coûte plus de temps qu\'un virage prudent.', 'Dans les épingles, l\'adhérence ne remonte pas toute seule.', 'Lisez la carte du parcours avant de vous lancer dans la course.'],
  },
  'initial-d-another-stage-gba-2003': {
    howToPlay: ['Touchez le frein pendant le braquage pour amorcer la dérive.', 'Maintenez l\'accélérateur pour enchaîner les portions de route.', 'Frayez le virage plutôt que de couper par l\'intérieur.', 'Replacez-vous au milieu de la piste après la sortie de courbe.'],
    faq: [
      { question: 'Comment se déclenche la glisse ?', answer: 'Un bref coup de frein au moment de tourner lance la dérive, mais relâcher trop tôt fait perdre de la vitesse.' },
      { question: 'Faut-il améliorer la voiture ?', answer: 'L\'état de la voiture se dégrade au fil des courses, et les améliorations permettent de mieux tenir les longues distances.' },
      { question: 'Combien de pilotes sont opposés à la fois ?', answer: 'Un seul rival par course, et le mode histoire propose une série de duels de plus en plus difficiles.' },
    ],
    tips: ['Freinez avant la courbe, jamais au milieu du virage.', 'Enchaîner les rapports au bon moment donne plus de vitesse.', 'Un contact avec le talus coûte de la place, restez large.'],
  },
  'initial-d-ps1-1998': {
    howToPlay: ['Enfoncez l\'accélérateur et relâchez-le au moment de freiner.', 'Engagez le frein en entrant dans le virage pour glisser.', 'Contre-braquez à la sortie, sinon la voiture part en tête.', 'Déclenchez le nitro sur la ligne droite qui suit la descente.'],
    faq: [
      { question: 'Le mode histoire suit-il l\'animation ?', answer: 'Oui, le scénario reprend les duels de la série animée et débloque des améliorations de voiture entre les courses.' },
      { question: 'La réserve de nitro est-elle illimitée ?', answer: 'Non, elle est comptée : gardez-la pour la sortie d\'un virage ou pour une longue ligne droite.' },
      { question: 'Faut-il connaître l\'histoire de la série ?', answer: 'Non, chaque duel se présente avec une consigne à l\'écran et le jeu s\'apprend au fil des courses.' },
    ],
    tips: ['Le point d\'entrée du virage décide de la qualité de la glisse.', 'Améliorez d\'abord le moteur avant de vouloir tout gagner.', 'Un virage propre vaut mieux qu\'un dépassement raté.'],
  },
  'international-superstar-soccer-pro-ps1-1997': {
    howToPlay: ['Sélectionnez votre équipe et votre formation avant le coup d’envoi.', 'Déplacez le footballeur qui a le ballon avec la croix directionnelle.', 'Passez avec un bouton d’action et sprintez pour prendre de vitesse.', 'Visez une passe en avant pour lancer un attaquant en profondeur.'],
    faq: [
      { question: 'Combien de joueurs jouent sur une même console ?', answer: 'Un seul joueur commande son équipe, l’adversaire étant entièrement géré par l’ordinateur.' },
      { question: 'Peut-on changer de joueur au milieu du match ?', answer: 'Oui, la touche de sélection permet de prendre la main dès que le ballon change de côté.' },
      { question: 'Comment réussir un coup franc ?', answer: 'Placez le viseur sur un coéquipier dans la surface, puis déclenchez la frappe.' },
    ],
    tips: ['Privilégiez les passes courtes pour conserver la possession du ballon.', 'Reculez la formation quand vous menez, durcissez-la quand vous êtes mené.', 'Cadrez vos tirs sur le gardien plutôt que de frapper dans le vide.'],
  },
  'international-superstar-soccer-snes-1995': {
    howToPlay: ['Choisissez une sélection nationale et ajustez la formation.', 'Rejoignez le ballon avec la croix directionnelle.', 'Passez ou frappez avec les boutons d’action de la manette.', 'Glissez-vous pour récupérer le ballon adverse.'],
    faq: [
      { question: 'Peut-on s’affronter à deux sur la même console ?', answer: 'Oui, deux joueurs s’affrontent, chacun avec sa propre manette.' },
      { question: 'Quelle est la durée d’un match ?', answer: 'Les rencontres durent quatre minutes, un format court adapté aux séries de matchs.' },
      { question: 'Un tacle glissé raté est-il dangereux ?', answer: 'Oui, le joueur reste à terre et offre une ouverture immédiate à l’adversaire.' },
    ],
    tips: ['Construisez depuis la défense : une simple passe en avant suffit souvent.', 'Menez au score ? Donnez le ballon et reculez la ligne.', 'Observez l’angle de tir adverse avant de vous engager dans le duel.'],
  },
  'jackal-nes-1988': {
    howToPlay: ['Pilotez la jeep dans les huit directions avec la croix ou les touches.', 'Maintenez le tir pour mitrailler sans relâche devant vous.', 'Lancez une grenade sur les bunkers et les véhicules blindés.', 'Roulez sur les prisonniers, puis filez vers l’hélicoptère.'],
    faq: [
      { question: 'Comment récupère-t-on les prisonniers de guerre ?', answer: 'Il suffit de rouler sur eux : ils montent dans la jeep automatiquement.' },
      { question: 'Que rapporte le retour à l’hélicoptère ?', answer: 'Des points, mais surtout un armement plus lourd pour les secteurs suivants.' },
      { question: 'Deux joueurs peuvent-ils partager la mission ?', answer: 'Oui, ils peuvent s’alterner sur la même console pour avancer la mission.' },
    ],
    tips: ['Chaque otage sauvé renforce le mitrailleur de la jeep.', 'Restez mobile : les chars ripostent vite si la jeep s’arrête.', 'Repérez l’hélicoptère en haut et en bas de l’écran avant de foncer.'],
  },
  'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001': {
    howToPlay: ['Déplacez le sabreur sur la carte isométrique avec les flèches.', 'Frappez avec la touche d’attaque et enchaînez les coups.', 'Déclenchez les techniques martiales avec la touche prévue.', 'Utilisez une potion quand les points de vie tombent bas.'],
    faq: [
      { question: 'Les combats sont-ils au tour par tour ?', answer: 'Non, ils se déroulent en temps réel : il faut esquiver puis enchaîner les frappes.' },
      { question: 'Comment gagner en puissance au fil du voyage ?', answer: 'L’expérience obtenue en combat sert à débloquer de nouvelles techniques.' },
      { question: 'Faut-il installer le jeu sur son téléphone ?', answer: 'Non, la version HTML5 s’ouvre dans un navigateur récent, sans installation.' },
    ],
    tips: ['Enchaînez plusieurs coups faibles pour déclencher les combos.', 'Gardez vos distances face aux attaques de zone des boss.', 'Parlez aux habitants pour obtenir des quêtes avant d’explorer plus loin.'],
  },
  'jin-yong-heroes-2-enhanced-flash-2006': {
    howToPlay: ['Répartissez vos points de force, d’agilité et d’intelligence.', 'Parcourez les villages et les lieux célèbres du monde.', 'Acceptez les quêtes auprès des personnages que vous croisez.', 'Combattez au tour par tour en alternant attaques et techniques.'],
    faq: [
      { question: 'Ce jeu est-il une adaptation officielle ?', answer: 'Non, c’est un fanzine non officiel inspiré des romans de Jin Yong.' },
      { question: 'Les choix changent-ils la suite de l’histoire ?', answer: 'Oui, ils modifient votre réputation et ouvrent des événements spécifiques.' },
      { question: 'Comment apprend-on une technique ?', answer: 'Il faut trouver un maître ou un manuel caché, puis travailler avec lui.' },
    ],
    tips: ['Améliorez vos attributs de base avant d’affronter un maître.', 'Des compagnons recrutés compensent les faiblesses de votre héros.', 'Gardez une potion de soin pour chaque combat au tour par tour.'],
  },
  'jin-yong-heroes-3-flash-2009': {
    howToPlay: ['Répondez au questionnaire de personnalité pour créer le héros.', 'Augmentez la force et l’agilité grâce aux mini-jeux d’entraînement.', 'Parcourez les lieux célèbres pour y trouver les manuels avancés.', 'Gérez la vie et l’énergie interne lors des combats au tour par tour.'],
    faq: [
      { question: 'Comment est créé le personnage ?', answer: 'Un questionnaire de personnalité détermine ses attributs de départ.' },
      { question: 'Existe-t-il des événements à durée limitée ?', answer: 'Oui, certaines situations se présentent selon le temps écoulé dans le monde.' },
      { question: 'Peut-on recruter d’autres combattants ?', answer: 'Des compagnons peuvent rejoindre le groupe et se battre à vos côtés.' },
    ],
    tips: ['Apprenez tôt une technique d’énergie interne auprès d’un maître.', 'Nouez de bonnes relations avec vos compagnons dès le début.', 'Surveillez l’énergie interne : sans elle, les coups spéciaux tombent à sec.'],
  },
  'jin-yong-qun-xia-zhuan-dos-1996': {
    howToPlay: ['Créez votre héros et répartissez ses attributs de départ.', 'Voyagez d’un lieu à l’autre pour rejoindre les différentes factions.', 'Recrutez des alliés légendaires pour compléter votre groupe.', 'Choisissez à chaque tour entre attaque, technique et objet.'],
    faq: [
      { question: 'Le combat se déroule-t-il au tour par tour ?', answer: 'Oui, chaque combattant joue son tour dans l’ordre du groupe.' },
      { question: 'Peut-on obtenir de l’aide en chemin ?', answer: 'Oui, certains héros rejoignent le groupe au fil de l’histoire.' },
      { question: 'Cette version DOS est-elle jouable ici ?', answer: 'Oui, elle est proposée dans le navigateur du site, sans installation.' },
    ],
    tips: ['Ne multipliez pas les techniques faibles : trois bonnes suffisent.', 'Placez les personnages fragiles derrière les autres.', 'Gardez vos potions pour les duels qui décident du voyage.'],
  },
  'jojo-s-bizarre-adventure-ps1-1998': {
    howToPlay: ['Choisissez votre lutteur et apprenez la chaîne de ses combos.', 'Attaquez au corps à corps en approchant l’adversaire.', 'Invoquez votre Stand avec la touche dédiée quand la jauge le permet.', 'Déclenchez le Super Move lorsque la jauge spéciale est pleine.'],
    faq: [
      { question: 'Qu’est-ce qu’un Stand exactement ?', answer: 'Une entité spirituelle qui accorde au lutteur des coups et des défenses spéciales.' },
      { question: 'Deux joueurs peuvent-ils s’affronter ?', answer: 'Oui, le mode versus accueille deux joueurs sur la même console.' },
      { question: 'Que se passe-t-il quand la jauge du Stand est vide ?', answer: 'Le Stand se retire et le lutteur redevient vulnérable pour un moment.' },
    ],
    tips: ['N’invoquez le Stand que si la jauge peut tenir un long combo.', 'Frappez quand l’adversaire recule, il ne peut plus esquiver du tout.', 'Gardez un coup de pied en réserve pour contrer les attaques hautes.'],
  },
  'jurassic-park-genesis-1993': {
    howToPlay: ['Déplacez Grant avec les flèches et franchissez les obstacles du décor.', 'Touche A : lancez des flèches pour étourdir les petits dinosaures.', 'Cherchez les cartes d’accès et les terminaux dans chaque zone visitée.', 'Rallumez les nœuds de courant pour débloquer des secteurs nouveaux.'],
    faq: [
      { question: 'Comment survivre face au plus grand prédateur du parc ?', answer: 'Les fléchettes n’atteignent pas le T. rex : contournez-le et mettez à profit les clôtures électrifiées et les hautes herbes.' },
      { question: 'Peut-on jouer à plusieurs sur cette page ?', answer: 'Non, la partie se joue en solo : le docteur Grant est le seul personnage que vous pilotez, sans mode coopératif.' },
      { question: 'Que faut-il ramasser pour avancer dans l’île ?', answer: 'Des cartes d’accès, des terminaux d’ordinateur et des nœuds de courant, qui ouvrent progressivement les zones du parc.' },
    ],
    tips: ['Économisez les fléchettes : contourner un petit dinosaure coûte moins de munitions.', 'Les hautes herbes cachent Grant aux regards, mais lui cachent aussi ce qui approche.', 'Ramassez les clés d’accès tôt, chaque secteur fermé contient du matériel utile.'],
  },
  'king-of-gladiator-arcade-2002': {
    howToPlay: ['Frappez avec A, enchaînez avec B pour les attaques lourdes.', 'Appuyez sur la flèche vers le haut pour sauter et attaquer en l’air.', 'Attaque et saut ensemble pour un coup spécial qui vide l’écran.', 'Saisissez les armes au sol pour frapper plus loin et plus fort.'],
    faq: [
      { question: 'Comment éviter d’être encerclé par les ennemis ?', answer: 'Déplacez-vous latéralement et isolez un adversaire à la fois : bloquer un couloir vaut mieux qu’avancer tout droit.' },
      { question: 'Que coûte la technique spéciale ?', answer: 'Un peu de vie, qu’elle prélève au moment du déchaînement : gardez-la pour sortir d’un encerclement.' },
      { question: 'Les armes trouvées au sol restent-elles en place ?', answer: 'Elles augmentent la portée et les dégâts jusqu’à la fin du combat, puis disparaissent une fois le combat terminé.' },
    ],
    tips: ['Ramassez les armes avant d’affronter les groupes, jamais au milieu du chaos.', 'Économisez les objets de soin pour les boss, dont les attaques sont plus lisibles.', 'Repérez l’ennemi muni d’une arme avant qu’il ne vous prenne de profil.'],
  },
  'knights-of-valour-plus-arcade-1999': {
    howToPlay: ['Déplacez le guerrier avec les directions et avancez vers la droite.', 'Frappez en combo avec A, attaquez lourdement avec B.', 'Attaque et saut ensemble : le coup spécial coûte de la vie.', 'Ramassez les épées et les lances au sol pour renforcer vos coups.'],
    faq: [
      { question: 'Qu’est-ce qui distingue les cinq combattants ?', answer: 'Chacun possède sa propre chaîne de coups et son attaque spéciale, ce qui change la façon de gérer une foule.' },
      { question: 'Pourquoi s’épuiser avec une technique spéciale ?', answer: 'Parce qu’elle vide l’écran d’une seule fois, mais elle prélève un peu de vie : gardez vos points de santé pour les chefs.' },
      { question: 'À quoi sert la jauge de magie ?', answer: 'Elle se remplit au combat et libère les attaques les plus puissantes, à déclencher au moment où elle atteint son maximum.' },
    ],
    tips: ['Repoussez les ennemis un par un plutôt que de courir dans tous les sens.', 'La nourriture ramassée au sol vous permet de tenir jusqu’au boss.', 'Frappez le chef pendant sa récupération, pas pendant son animation d’attaque.'],
  },
  'labrador-and-his-friends-nintendo-ds-2009': {
    howToPlay: ['Choisissez votre chiot au démarrage et donnez-lui un nom.', 'Les soins se font depuis le menu : repas, eau et brossage.', 'Le stylet sert à jouer à la balle, le micro à donner les ordres.', 'Amenez le chiot en promenade et menez-le à travers l’écran tactile.'],
    faq: [
      { question: 'Le résultat dépend-il du hasard ou des soins ?', answer: 'Des soins : la santé et l’humeur du chiot suivent la régularité des repas, du brossage et des jeux, sans tirage aléatoire.' },
      { question: 'Peut-on s’occuper de plusieurs chiens ?', answer: 'Oui, d’autres races rejoignent la maison au fil du jeu, et il faut alors répartir vos soins pour n’en négliger aucune.' },
      { question: 'Le micro est-il obligatoire pour donner des ordres ?', answer: 'Non : la commande à l’écran tient lieu de micro, utile quand l’alentourage est bruyant ou quand le stylet fatigue.' },
    ],
    tips: ['Nourissez le chiot à heure fixe, sa santé suit le calendrier des repas.', 'Brossez le pelage chaque jour, un chien soigné apprend plus vite.', 'Jouez tous les jours : c’est la régularité qui débloque les figures.'],
  },
  'life-force-nes-1988': {
    howToPlay: ['Déplacez le Vic Viper avec les flèches et tirez en continu.', 'Les capsules donnent lasers, options et boucliers.', 'Dans les passages chargés de projectiles, gardez vos distances.', 'Rallumez la force vitale au milieu d’un niveau pour lever la barrière.'],
    faq: [
      { question: 'Comment franchit-on une barrière de force ?', answer: 'Elle se dissipe uniquement au milieu d’un niveau, quand la jauge de force vitale est remplie : avant cela, aucun tir ne la traverse.' },
      { question: 'Que change le satellite qui suit le vaisseau ?', answer: 'Il tire en plus de votre canon, ce qui multiplie le nombre de projectiles et la pression sur les vagues ennemies.' },
      { question: 'Faut-il une manette pour y jouer ?', answer: 'Les flèches directionnelles et la touche de tir suffisent au clavier, aucun bouton supplémentaire n’est nécessaire.' },
    ],
    tips: ['Visez les groupes d’ennemis plutôt que les tirs isolés.', 'Récupérez la première capsule d’arme avant d’affronter un boss.', 'Dans les sections verticales, descendez pour voir les tirs arriver.'],
  },
  'light-and-darkness-crystal-conflict-nes-2003': {
    howToPlay: ['Déplacez votre équipe case par case dans les villages et les donjons.', 'Dans un combat, choisissez entre frapper, lancer un sort et fuir.', 'Ouvrez le menu pour prendre un objet de soin quand la vie manque.', 'Les boutiques du village améliorent armes et armures contre de l’or.'],
    faq: [
      { question: 'S’agit-il d’une sortie officielle ?', answer: 'Non : c’est une version non licenciée sur Famicom, sans lien avec Square, qui reprend les codes du genre plutôt que le scénario officiel.' },
      { question: 'Comment se déroule un affrontement par tours ?', answer: 'Chaque membre de l’équipe agit à son tour, puis l’ennemi répond : attaquer, sortir un sort ou fuir a des conséquences différentes.' },
      { question: 'Pourquoi garder des potions ?', answer: 'Les soins se consomment au tour par tour et les donjons s’enchaînent vite : en garder trop revient à laisser de l’or au village.' },
    ],
    tips: ['Battez d’abord les monstres faibles près du village, ils rapportent de l’or.', 'Gardez vos points de sort pour les boss de fin de donjon.', 'N’achetez pas tout : la défense vaut autant que l’attaque.'],
  },
  'lilo-stitch-trouble-in-paradise-ps1-2002': {
    howToPlay: ['Changez de personnage et vérifiez qui est actif sur l’écran.', 'Avec Stitch, sautez, escaladez et étirez-vous pour franchir les vides.', 'Avec Lilo, examinez le décor pour trouver les indices des énigmes.', 'Frappez les expériences au corps à corps et gardez vos distances.'],
    faq: [
      { question: 'Faut-il changer de personnage à chaque énigme ?', answer: 'Oui, la plupart des passages demandent soit la force de Stitch, soit l’observation de Lilo : le jeu bascule selon la situation.' },
      { question: 'Que peut faire Stitch que Lilo ignore ?', answer: 'Son corps élastique : il s’étire pour attraper un objet éloigné ou se balance au-dessus d’un gouffre, ce que Lilo ne fait pas.' },
      { question: 'Des objets secrets sont-ils cachés dans les niveaux ?', answer: 'Oui, dispersés dans les recoins et les zones latérales, ils ouvrent des contenus bonus dans les niveaux suivants.' },
    ],
    tips: ['Explorez les à-côtés : les bonus se cachent rarement dans le chemin principal.', 'Étudiez le rythme d’attaque du boss avant de vous engager.', 'Restez en mouvement, les expériences réagissent vite à l’arrêt.'],
  },
  'magic-tower-flash-2000': {
    howToPlay: ['Déplacez le héros d’une case à l’autre avec les flèches.', 'Touchez un monstre pour déclencher le combat automatique contre lui.', 'Ouvrez une porte avec la clé de la même couleur.', 'Ramassez les armes et les boucliers qui montent vos statistiques.'],
    faq: [
      { question: 'Les combats se déclenchent-ils avec une touche ?', answer: 'Non : ils démarrent automatiquement au contact, et les dégâts échangés dépendent de votre attaque et de votre défense.' },
      { question: 'Que faut-il préparer avant un boss ?', answer: 'Monter vos statistiques, garder de la vie en réserve et accumuler assez de clés pour les étages qui suivent.' },
      { question: 'Peut-on monter un étage sans aucun combat ?', answer: 'Oui, certains monstres sont facultatifs : les éviter conserve vie et clés, mais rapporte moins d’expérience.' },
    ],
    tips: ['Refusez les combats inutiles, chaque affrontage coûte de la vie.', 'Améliorez d’abord la défense, elle réduit tous les dégâts subis.', 'Gardez une clé en réserve pour les portes du haut de la tour.'],
  },
  'mahjong-academy-arcade-1989': {
    howToPlay: ['Choisissez l’élève affiché puis lancez la table de mahjong.', 'Piochez une tuile avec la touche de confirmation, puis défaussez-en.', 'Réunissez quatre séries ou triplets plus une paire pour annoncer.', 'Comparez le score de votre main à celui des adversaires computerisés.'],
    faq: [
      { question: 'Les tuiles sont-elles tirées au hasard ?', answer: 'Oui, le tirage des tuiles est aléatoire, mais la manche se joue sur les combinaisons que vous annoncez ; le site ne prend pas d\'argent.' },
      { question: 'Que faut-il réunir pour annoncer sa main ?', answer: 'Quatre groupes de trois tuiles identiques ou consécutifs, plus une paire, déclarés à la fin d\'un tour.' },
      { question: 'Où voir les touches disponibles ?', answer: 'La liste des commandes s\'affiche sur l\'écran de présentation, lisible avant la première pioche.' },
    ],
    tips: ['Gardez les tuiles isolées pour la fin, elles servent de passe-partout.', 'Surveillez les défausses adverses pour ne pas leur offrir une tuile utile.', 'Un bon score vient des combinaisons, pas de la chance à la pioche.'],
  },
  'mahjong-chao-ji-man-guan-2-arcade-2002': {
    howToPlay: ['Ouvrez la table puis validez la partie pour lancer la manche.', 'Sélectionnez une tuile de votre main et déposez-la pour défausser.', 'Visez trois tuiles identiques ou trois valeurs consécutives.', 'Concluez la manche par une paire et vérifiez le barème affiché.'],
    faq: [
      { question: 'À quel moment la manche s’achève-t-elle ?', answer: 'Dès qu’un joueur annonce une main complète, la manche s’arrête et les points sont comparés.' },
      { question: 'Les tuiles sont-elles piochées au hasard ?', answer: 'Elles sortent du hasard, donc l’issue n’est jamais garantie ; aucune mise ni paiement n’est proposé.' },
      { question: 'Les règles diffèrent-elles du mahjong japonais ?', answer: 'Oui, la table applique les règles chinoises, avec un score par points et un barème propre à cette version.' },
    ],
    tips: ['Défaussez d’abord les tuiles sans lien avec vos groupes.', 'Observez les poses des adversaires avant de poser votre propre tuile.', 'Repérez les familles de tuiles avant de composer votre main.'],
  },
  'maplestory-ds-nds-2010': {
    howToPlay: ['Choisissez Guerrier, Voleur, Archer ou Magicien avant de partir.', 'Marchez à gauche ou à droite et sautez les obstacles avec le bouton A.', 'Attaquez en chaîne et servez-vous des capacités des touches A et B.', 'Ouvrez les coffres et les dialogues pour trouver les quêtes cachées.'],
    faq: [
      { question: 'Peut-on jouer à plusieurs sur la Nintendo DS ?', answer: 'Non, l’aventure se joue en solo : les quatre héros mènent chacun leur histoire avant convergence.' },
      { question: 'Comment monter de niveau ?', answer: 'En éliminant les monstres et en bouclant les quêtes, l’expérience fait progresser le personnage.' },
      { question: 'Les potions sont-elles illimitées ?', answer: 'Elles sont décomptées de l’inventaire, il vaut donc mieux éviter d’en charger inutilement le sac.' },
    ],
    tips: ['Ramassez les potions après chaque donjon, elles manquent au pire moment.', 'Lancez les combos avant que l’ennemi ne change de posture.', 'Les boss signalent leurs attaques : l’esquive pèse plus que les dégâts.'],
  },
  'mario-and-luigi-superstar-saga-gba-2003': {
    howToPlay: ['Dirigez les deux frères à la fois : Mario saute avec A, Luigi avec B.', 'Frappez les ennemis pendant l’exploration pour gagner des points.', 'Saisissez la bonne touche au moment du coup pour un coup critique.', 'Combinez A et B simultanément pour déclencher une Bros. Attack.'],
    faq: [
      { question: 'Comment se joue le combat au tour par tour ?', answer: 'Chaque attaque se prépare puis part ; une saisie au bon instant transforme le coup en attaque critique.' },
      { question: 'Comment se remplissent les Bros. Points ?', answer: 'En touchant les ennemis avant le combat ; conservez-les pour les Bros. Attacks et les boss.' },
      { question: 'Y a-t-il des points de sauvegarde ?', answer: 'Oui, dans les donjons, mais leur emplacement exact dépend de la version jouée sur navigateur.' },
    ],
    tips: ['Frappez tous les ennemis avant d’ouvrir la porte pour gagner en initiative.', 'Gardez des objets de soin pour les boss, les points de vie ne reviennent pas seuls.', 'Mario et Luigi doivent se rejoindre : aucun des deux n’avance seul.'],
  },
  'mario-kart-64-n64-1996': {
    howToPlay: ['Choisissez un personnage et un kart, puis lancez la course.', 'Maintenez la commande d’accélération et orientez le kart au stick.', 'Freinez dans un virage pour glisser et déclencher le mini-turbo.', 'Ramassez les boîtes d’objets : carapaces, bananes ou étoiles.'],
    faq: [
      { question: 'Le contenu des boîtes est-il aléatoire ?', answer: 'Oui, il est tiré au hasard à chaque passage ; le site ne propose ni argent ni mise de quelque sorte.' },
      { question: 'Comment obtenir le mini-turbo ?', answer: 'Glissez dans un virage en maintenant le frein, puis relâchez la commande au bon moment.' },
      { question: 'Peut-on faire une course à deux ?', answer: 'Non, la course se déroule contre l’ordinateur : les sept autres pilotes sont des programmes.' },
    ],
    tips: ['Gardez une carapace ou une banane pour bloquer les attaques du dernier tour.', 'Sur les circuits Rainbow Road, la ligne de course compte plus que la vitesse.', 'Empilez les objets défensifs plutôt que de les dépenser dès le premier tour.'],
  },
  'megaman-x-snes-1993': {
    howToPlay: ['Courez, sautez et tirez le X-Buster dans les niveaux à défilement.', 'Repérez les pastilles d’amélioration cachées dans chaque zone.', 'Attaquez les Mavericks dans l’ordre qui vous arrange, pas au hasard.', 'Maintenez le tir pour charger le X-Buster et percer les murs.'],
    faq: [
      { question: 'Combien de niveaux faut-il débloquer ?', answer: 'Les stages sont libres : on peut affronter un boss différent si l’arme obtenue lui convient.' },
      { question: 'Comment obtenir le dash ?', answer: 'Une amélioration cachée dans un niveau précoce le débloque et permet de franchir les vides.' },
      { question: 'À quoi servent les armes des Mavericks ?', answer: 'Elles neutralisent le plus souvent un autre boss : la victoire se joue sur les faiblesses.' },
    ],
    tips: ['Commencez par un niveau qui cache une amélioration : tout devient plus fluide.', 'Chargez vos tirs sur les murs avant d’entrer dans la salle du boss.', 'Ramassez les capsules de vie laissées par les ennemis avant de continuer.'],
  },
  'metal-gear-2030-cn-gbc': {
    howToPlay: ['Lancez le jeu et choisissez la nouvelle partie dans le menu d’accueil.', 'Validez chaque choix de dialogue avec la touche A au fil des missions.', 'Explorez les niveaux panoramiques et ouvrez la radio du jeu.', 'Terminez l’entraînement en VR pour obtenir les modules d’équipement.'],
    faq: [
      { question: 'Que traduit la version chinoise ?', answer: 'Le scénario, les dialogues radio et les entraînements en VR, avec les noms de lieux conservés.' },
      { question: 'Les textes sont-ils traduits en chinois ?', answer: 'Oui, le scénario, la radio et les entraînements sont en chinois, certains noms restant en anglais.' },
      { question: 'Comment atteindre les contenus cachés ?', answer: 'Terminez le jeu, relancez une partie puis accédez à la fréquence 140.07 de la radio.' },
    ],
    tips: ['Les dialogues radio annoncent les ordres du quartier général avant chaque mission.', 'Repérez les fréquences écoutables : la bande cache des chapitres bonus.', 'Chaque module d’entraînement débloque un équipement employé ensuite sur le terrain.'],
  },
  'metal-slug-arcade-1996': {
    howToPlay: ['Courrez à gauche ou à droite et tirez sans arrêt sur les vagues.', 'Sautez par-dessus les soldats et jetez des grenades sur les groupes.', 'Libérez les prisonniers attachés pour obtenir des points bonus.', 'Ramassez les armes lourdes et gardez leurs munitions pour les blindés.'],
    faq: [
      { question: 'Peut-on jouer à deux joueurs ?', answer: 'Oui, le mode coopératif partage l’écran et invite chaque joueur à couvrir un flanc différent.' },
      { question: 'Faut-il libérer tous les otages ?', answer: 'Chaque prisonnier libéré rapporte des points, mais le niveau continue même si l’on en laisse passer.' },
      { question: 'Faut-il connaître les niveaux par cœur ?', answer: 'Repérer les points d’apparition des ennemis et des caisses d’armes aide beaucoup à tenir jusqu’au boss.' },
    ],
    tips: ['Restez en mouvement, les tirs de l’ennemi couvrent plus d’écran que vos dégâts.', 'Les caisses d’armes tombent à des endroits précis : repérez-les avant d’avancer.', 'Gardez une grenade pour un groupe plutôt que pour un soldat isolé.'],
  },
  'metal-slug-x-arcade-1999': {
    howToPlay: ['Avancez avec les flèches et tirez en continu sur les ennemis.', 'Bondissez sur les soldats et sur les caisses pour éviter les tirs.', 'Saisissez les prisonniers pour obtenir des bonus et des armes.', 'Embarquez dans le char d’assaut pour affronter le boss final.'],
    faq: [
      { question: 'Metal Slug X accepte-t-il la coopération à deux ?', answer: 'Oui, la borne d’arcade propose une partie à deux sur la même machine, chacun pilotant un soldat différent.' },
      { question: 'À quoi servent les prisonniers libérés ?', answer: 'Ils rapportent des points et laissent parfois tomber une arme spéciale ou un bonus de durée limitée.' },
      { question: 'Peut-on mettre la partie en pause ?', answer: 'Non, la borne arcade d’origine n’a pas d’option de pause ; il faut relancer la partie depuis le début.' },
    ],
    tips: ['Gardez une grenade pour un groupe d’ennemis plutôt que pour un soldat isolé.', 'Descendez au ras du sol pour viser les chars, mais restez mobile.', 'Tirez en rafales courtes quand la cible est à l’abri derrière un mur.'],
  },
  'mother-2-deluxe-snes-1994': {
    howToPlay: ['Parlez aux habitants dans les villes pour obtenir des indices.', 'Fouillez les poubelles et les tiroirs pour trouver des objets utiles.', 'Au combat, choisissez Combattre, PSI, Objet ou Fuir dans le menu.', 'Sauvegardez votre partie au téléphone avant un boss difficile.'],
    faq: [
      { question: 'Comment se mener un affrontement par tours ?', answer: 'Chaque tour propose une action : attaque normale, sort PSI, objet ou fuite, puis l’adversaire riposte à son tour.' },
      { question: 'Comment éviter les combats aléatoires ?', answer: 'Frappez les ennemis rencontrés sur le terrain avant qu’ils ne vous touchent, la rencontre disparaît alors du parcours.' },
      { question: 'Que faut-il faire dans les villes ?', answer: 'Interrogez les habitants, ouvrez les caisses et les placards pour trouver des objets, de l’argent et des indices.' },
    ],
    tips: ['Alternez soins et attaques : un PSI de soin coûte autant de points qu’un sort.', 'Frappez d’abord les ennemis visibles pour éviter les combats aléatoires.', 'N’achetez pas tout : gardez des objets de soin pour les zones difficiles.'],
  },
  'murdoku-html5-2026': {
    howToPlay: ['Lisez la légende et les indices avant de placer le premier chiffre.', 'Choisissez une case, puis tapez un chiffre de 1 à 9 pour la remplir.', 'Barrez les chiffres déjà pris dans la ligne, la colonne et la région.', 'Vérifiez chaque placement avant de valider la grille complète.'],
    faq: [
      { question: 'Murdoku est-il un jeu de hasard ?', answer: 'Non, la solution se déduit entièrement des indices et de la logique, sans tirage de dés ni de carte.' },
      { question: 'Comment commencer une partie ?', answer: 'Ouvrez un cas, lisez les indices affichés et placez les chiffres en respectant la ligne, la colonne et la région.' },
      { question: 'Faut-il déjà connaître le sudoku ?', answer: 'La règle de base suffit : un chiffre ne peut se trouver qu’une fois par ligne, une fois par colonne et une fois par région.' },
    ],
    tips: ['Partez des cases les plus contraintes : peu de chiffres possibles, décision rapide.', 'Ne devinez pas : une erreur dans une région se propage à toute la grille.', 'Les cas courts conviennent pour apprendre, les livres profonds exigent de la méthode.'],
  },
  'naruto-shippuden-ultimate-impact-psp-2011': {
    howToPlay: ['Déplacez le ninja avec le joystick et frappez pour attaquer.', 'Visez un ennemi et maintenez la touche de verrouillage pour le suivre.', 'Reliez les attaques pour remplir la jauge de chakra plus vite.', 'Déclenchez le ninjutsu une fois la jauge de chakra pleine.'],
    faq: [
      { question: 'Comment sont les commandes dans la version navigateur ?', answer: 'Les touches et le joystick d’origine sont repris : déplacements au stick et attaques sur les boutons de face.' },
      { question: 'Peut-on rejouer une mission de l’histoire ?', answer: 'Oui, le mode histoire propose de relancer les missions déjà terminées, pratique pour mémoriser les combos d’un boss.' },
      { question: 'Combien de joueurs sur un même écran ?', answer: 'Le jeu est conçu pour un seul joueur ; tous les adversaires sont contrôlés par l’ordinateur.' },
    ],
    tips: ['Le ninjutsu brise la garde : envoyez-le quand l’ennemi se protège.', 'La substitution évite un coup fatal, mais elle consomme une portion de chakra.', 'Restez mobile : les groupes se referment vite si vous restez planté.'],
  },
  'nba-jam-2000-n64-1999': {
    howToPlay: ['Déplacez votre joueur et visez le panier avec le bouton de tir.', 'Activez le turbo pour filer vers le panier avant les défenseurs.', 'Passez la balle à un coéquipier lancé pour un dunk facile.', 'Marquez à répétition pour monter la jauge d’incendie.'],
    faq: [
      { question: 'NBA Jam 2000 propose-t-il du jeu à quatre joueurs ?', answer: 'Oui, quatre joueurs peuvent s’affronter en réseau local ou par passes de manette selon la configuration choisie.' },
      { question: 'Comment se déclenche la jauge d’incendie ?', answer: 'Elle monte quand votre équipe marque sans que l’adversaire encaisse, et vos tirs deviennent quasi impossibles à contrer.' },
      { question: 'Faut-il une manette pour bien jouer ?', answer: 'Le clavier suffit, mais la manette N64 rend les passes et le turbo beaucoup plus réactifs.' },
    ],
    tips: ['Visez un tir au cercle avant de partir en dunk, le timing est plus sûr.', 'Dans les dernières secondes, tentez un contre-attaque plutôt qu’un tir.', 'Réutilisez le turbo pour distancer un défenseur avant de tirer.'],
  },
  'neighbours-from-hell-flash-2003': {
    howToPlay: ['Attendez que le voisin tourne le dos avant de poser un objet piège.', 'Combinez plusieurs objets pour déclencher une réaction plus comique.', 'Restez planqué derrière un meuble quand il jette un coup d’œil.', 'Rejoignez la sortie avant la fin du chronomètre pour valider la farce.'],
    faq: [
      { question: 'Neighbours From Hell se joue-t-il à la manette ?', answer: 'Non, tout se fait à la souris : cliquer pour saisir et poser les objets, se cacher dans les placards.' },
      { question: 'Comment réussir une farce sans se faire repérer ?', answer: 'Placez les pièges pendant qu’il a le dos tourné, puis quittez la pièce avant qu’il ne se retourne.' },
      { question: 'La difficulté augmente-t-elle ?', answer: 'Oui, la difficulté monte au fil des niveaux, avec des routines plus longues à observer et des enchaînements plus complexes.' },
    ],
    tips: ['Observez un tour complet de sa ronde avant d’agir.', 'Placez l’objet le plus risqué en dernier, juste avant son passage.', 'Chaque objet mal placé peut déclencher sa réaction trop tôt.'],
  },
  'nekketsu-kakutou-densetsu-nes-1992': {
    howToPlay: ['Frappez avec le bouton d’attaque et sautez pour esquiver les coups.', 'Bloquez en arrière pour amortir une attaque adverse.', 'Déclenchez l’attaque spéciale quand l’adversaire reste immobile.', 'Repérez le tempo du rival le plus coriace avant votre combo.'],
    faq: [
      { question: 'Nekketsu Kakutou Densetsu est-il le premier jeu de la série ?', answer: 'Oui, c’est l’épisode fondateur de 1992 sur Famicom, qui pose les codes du combat un contre un.' },
      { question: 'Comment obtenir un coup spécial ?', answer: 'Il faut enchaîner les touches de direction puis frapper au bon moment, à la manière des jeux de combat de l’époque.' },
      { question: 'Chaque personnage a-t-il les mêmes coups ?', answer: 'Non. Chacun a son propre jeu de coups et sa propre portée, et un personnage qui vous va mal peut très bien être remplacé par un autre.' },
    ],
    tips: ['Alternez coups rapides et saut pour briser la garde adverse.', 'Gardez une attaque spéciale pour la fin d’un combat.', 'Chaque adversaire a sa façon de charger : regardez ses pieds avant d’agir.'],
  },
  'new-super-mario-bros-nds-2006': {
    howToPlay: ['Touchez l’écran tactile pour sauter plus haut quand Mario court.', 'Écrasez un ennemi en sautant dessus pour récupérer une pièce.', 'Entrez dans une conduite pour passer d’un monde à l’autre.', 'Atteignez le mât du drapeau avant la fin du temps imparti.'],
    faq: [
      { question: 'À quoi sert l’écran du bas de la Nintendo DS ?', answer: 'Il affiche les bonus stockés pendant que la partie se joue sur l’écran supérieur.' },
      { question: 'Peut-on faire une course à plusieurs sur la même console ?', answer: 'Oui, le jeu prévoit un mode multijoueur local en plus de la campagne solo.' },
      { question: 'Peut-on mettre le jeu en pause ?', answer: 'Oui, le bouton Start de la console interrompt la partie et affiche le menu des options.' },
    ],
    tips: ['Le champignon géant ouvre les murs de briques que Mario ignore.', 'Un petit bonus rangé sur l’écran du bas se réutilise quand vous le voulez.', 'Les ennemis renversés ouvrent parfois un chemin caché.'],
  },
  'onet-master-html5': {
    howToPlay: ['Cliquez sur une case, puis sur sa jumelle pour les retirer.', 'Vérifiez que le chemin retenu ne fait que deux virages au maximum.', 'Dégagez d’abord les bords et le haut du plateau.', 'Conservez plusieurs paires accessibles pour éviter le blocage.'],
    faq: [
      { question: 'Peut-on relier deux tuiles par n’importe quel chemin ?', answer: 'Non, la liaison doit tenir dans un trajet de deux lignes droites au maximum ; au-delà, le jeu refuse la paire.' },
      { question: 'Que se passe-t-il quand le plateau ne se vide plus ?', answer: 'La partie s’arrête quand plus aucune paire n’est accessible ; il faut donc garder plusieurs options ouvertes.' },
      { question: 'Faut-il créer un compte pour jouer ?', answer: 'Non, la version HTML5 se lance dans le navigateur, sans compte ni installation à télécharger.' },
    ],
    tips: ['Visez les cases du haut pour ouvrir de l’espace vers le bas.', 'Un trajet de trois virages est refusé, même pour deux cases voisines.', 'Repérez les motifs identiques avant de choisir votre première case.'],
  },
  'paperboy-n64-1999': {
    howToPlay: ['Pedalez avec le joystick pour tenir la ligne droite.', 'Lancez le journal avec le bouton A vers la boîte aux lettres.', 'Freinez et esquivez les voitures, les chiens et les chantiers.', 'Terminez le trajet avant la fin du temps imparti.'],
    faq: [
      { question: 'Peut-on déposer le journal devant la boîte ?', answer: 'Non, il faut viser la boîte aux lettres elle-même pour marquer des points ; les fenêtres des non-abonnés sont pénalisées.' },
      { question: 'Que change la version 3D par rapport à l’arcade ?', answer: 'La caméra passe en perspective subjective et les quartiers s’élargissent, avec davantage de circulation et d’obstacles.' },
      { question: 'Comment la météo gêne-t-elle la tournée ?', answer: 'La pluie rend la trajectoire plus glissante et les lancers moins précis, il faut donc ralentir dans les rues détrempées.' },
    ],
    tips: ['Votre provision de papiers est limitée : ne gaspillez pas de lancers.', 'Une fenêtre brisée coûte des points et attire le propriétaire.', 'Les abonnés ont une boîte identifiable, vérifiez l’adresse avant de viser.'],
  },
  'parasite-eve-ps1-1998': {
    howToPlay: ['Déplacez Aya Brea à la troisième personne avec le joystick.', 'Maintenez le bouton d’attaque pour charger le viseur, puis tirez.', 'Restez mobile sur le ring dès qu’un ennemi prépare son coup.', 'Ralentissez dans les passages étroits pour viser correctement.'],
    faq: [
      { question: 'Comment les affrontements de Parasite Eve se passent-ils ?', answer: 'Non, ils se déroulent en temps réel : vous vous déplacez sur un ring et la jauge ATB prépare vos attaques.' },
      { question: 'La progression de l’enquête est-elle sauvegardable ?', answer: 'Oui, la sauvegarde est possible dans la plupart des donjons, mais sauvegarder avant un boss reste prudent.' },
      { question: 'Faut-il connaître un jeu précédent pour suivre ?', answer: 'Non, l’intrigue se suit d’elle-même, mais le rythme lent et les énigmes demandent de la patience.' },
    ],
    tips: ['L’énergie parasite se charge lentement : gardez-la pour les boss.', 'Les terminaux permettent d’améliorer les armes au fil du jeu.', 'Les potions sont rares, soignez au moment opportun plutôt qu’après coup.'],
  },
  'pipi-and-bibis-other-1991': {
    howToPlay: ['Déplacez Pipi ou Bibi avec les directions gauche et droite.', 'Montez sur les plateformes et descendez par les ouvertures.', 'Posez chaque charge sur le terminal indiqué, puis filez.', 'Figez les gardes avec le laser pour vous ouvrir un passage.'],
    faq: [
      { question: 'Combien de joueurs peuvent jouer ensemble ?', answer: 'Deux, un par personnage, en se partageant les commandes du clavier sur la même machine.' },
      { question: 'Que se passe-t-il à la fin du compte à rebours ?', answer: 'L’immeuble explose et la partie s’arrête : une charge non posée ou un ascenseur jamais atteint est fatal.' },
      { question: 'À quoi sert le laser du personnage ?', answer: 'Il immobilise un instant les gardes, ce qui laisse le temps de passer ou de les repousser d’un coup de pied.' },
    ],
    tips: ['Traitez les étages du haut vers le bas pour éviter les allers-retours.', 'Le compteur ne s’arrête jamais : gardez une marge de temps.', 'Un ennemi figé laisse le couloir libre, poussez-le pour le dégager.'],
  },
  'pixeltris-html5-2026': {
    howToPlay: ['Déplacez la pièce avec les flèches gauche et droite.', 'Tournez-la avec la flèche du haut pour caler les coins.', 'Faites tomber vite avec la flèche du bas.', 'Visez les lignes complètes pour ralentir la descente.'],
    faq: [
      { question: 'Le jeu se pilote-t-il au clavier ?', answer: 'Oui, les flèches du clavier dirigent la pièce, et des boutons tactiles prennent le relais sur l’écran tactile.' },
      { question: 'Que se passe-t-il quand la pile atteint le haut ?', answer: 'La partie s’arrête et le score final s’affiche, il faut donc anticiper avant que la colonne ne se bloque.' },
      { question: 'La difficulté augmente-t-elle en cours de route ?', answer: 'Oui, la cadence des pièces accélère à mesure que le score grimpe, ce qui oblige à décider plus vite.' },
    ],
    tips: ['Évitez les trous profonds : ils ne se comblent qu’avec une pièce droite.', 'Gardez le centre du plateau plus bas que les bords.', 'Les combos rapportent davantage que les lignes simples.'],
  },
  'pok-mon-heartgold-version-nds-2009': {
    howToPlay: ['Choisissez votre premier Pokémon chez le professeur en ville.', 'Marchez avec le pad directionnel et appuyez sur A pour parler.', 'Entrez en combat et exploitez les types contre les faiblesses.', 'Traversez la région jusqu’aux gymnases pour obtenir vos badges.'],
    faq: [
      { question: 'La région est-elle celle des tout premiers titres ?', answer: 'Il s’agit de Johto, la région de la deuxième génération, revisitée avec des graphismes modernisés et des zones inédites.' },
      { question: 'Combien de joueurs peuvent jouer à plusieurs ?', answer: 'Le mode principal se joue à un seul joueur, mais la connexion locale de la console permet d’échanger des créatures.' },
      { question: 'La progression peut-elle être sauvegardée ?', answer: 'Oui, la partie se sauvegarde dans la mémoire de la console à chaque passage dans un centre de soin.' },
    ],
    tips: ['Un compagnon qui marche à vos côtés ralentit un peu les déplacements.', 'Les types eau et glace se complètent bien dans les gymnases de Johto.', 'Remplissez le Pokédex en capturant dès les premières routes.'],
  },
  'pokemon-emerald-gba-2004': {
    howToPlay: ['Choisissez un starter chez le professeur Birch dans son laboratoire.', 'Parcourez les routes et capturez des créatures de chaque type.', 'Entrez dans un gymnase et adaptez vos attaques au type adverse.', 'Changez de Pokémon avec le menu pendant les combats.'],
    faq: [
      { question: 'Qu’est-ce qui change par rapport aux versions précédentes ?', answer: 'Les graphismes sont plus colorés, la région s’agrandit et des installations de combat s’ajoutent une fois les badges réunis.' },
      { question: 'Combien de badges faut-il pour atteindre la fin ?', answer: 'Huit badges de gymnase ouvrent l’accès au sacre des quatre Maîtres de la région.' },
      { question: 'La capture des créatures est-elle aléatoire ?', answer: 'Oui, elle dépend d’un tirage aléatoire : une créature affaiblie a nettement plus de chances d’entrer dans la boule.' },
    ],
    tips: ['Les Machines Cachées ouvrent les chemins barrés par l’eau et les rochers.', 'Un type favorable multiplie les dégâts, un type défavorable les réduit.', 'Répartir les niveaux évite les surprises contre les entraîneurs.'],
  },
  'pokemon-firered-game-boy-advance-2004': {
    howToPlay: ['Choisissez un starter parmi les trois proposés par le professeur Oak.', 'Marchez dans les hautes herbes et lancez une boule sur la cible.', 'Soignez votre équipe dans les centres de soin des villes.', 'Revenez chez le professeur Oak dès que les huit badges sont réunis.'],
    faq: [
      { question: 'À quoi sert l’adaptateur de communication ?', answer: 'Il permet d’échanger des créatures entre deux consoles compatibles grâce au mode de communication local.' },
      { question: 'Y a-t-il du contenu après la fin du jeu ?', answer: 'Oui, de nouvelles îles deviennent accessibles une fois les huit badges de gymnase obtenus.' },
      { question: 'Le jeu reste-t-il accessible aux débutants ?', answer: 'Les premiers dresseurs sont faciles à battre, mais capturer plusieurs types dès le départ évite les blocages.' },
    ],
    tips: ['Affaiblissez la cible avant de lancer la boule de capture.', 'Explorer le fond des cartes prépare les surprises, gardez un remplaçant.', 'Le Pokédex se remplit aussi en apercevant les créatures au loin.'],
  },
  'pokemon-gold-gbc-1999': {
    howToPlay: ['Sur les routes de Johto, une Poké Ball bien visée remplit l’équipe.', 'Chaque gymnase affronté laisse un badge et ouvre la région suivante.', 'Variez les types de l’équipe : six Pokémon du même type bloquent.', 'Soignez l’équipe dans un centre Pokémon avant chaque gymnase.'],
    faq: [
      { question: 'Pokémon Or ou Pokémon Gold ?', answer: 'Les deux titres désignent le même jeu : Or est le nom de la version française, Gold celui du titre anglais.' },
      { question: 'Les soins sont-ils payants ?', answer: 'Non, les centres Pokémon soignent l’équipe gratuitement, un détail qui compte quand les provisions sont comptées.' },
      { question: 'Combien de badges faut-il ?', answer: 'Il faut huit badges, un par gymnase de la région, avant d’affronter la Ligue de Johto.' },
    ],
    tips: ['Six emplacements, six types différents : la couverture protège du premier coup.', 'Passez par un centre Pokémon avant chaque gymnase, les soins sont gratuits.', 'Les Poké Ball sont comptées, ne les gaspillez pas sur des cibles faibles.'],
  },
  'pokemon-leafgreen-game-boy-advance-2004': {
    howToPlay: ['Au laboratoire, le choix du starter engage toute votre équipe.', 'Explorez Kanto et affrontez les dresseurs au tour par tour.', 'Lancez une Poké Ball sur les Pokémon sauvages pour les capturer.', 'Gagnez les badges des gymnases pour ouvrir de nouvelles zones.'],
    faq: [
      { question: 'Quelle différence avec les toutes premières versions ?', answer: 'LeafGreen reprend Kanto dans un moteur plus récent : carte enrichie, objets supplémentaires et fiche de statut détaillée.' },
      { question: 'Le Pokédex couvre combien d’espèces ?', answer: 'Le Pokédex régional de Kanto s’arrête à 151 espèces, comme dans les toutes premières versions.' },
      { question: 'Comment se passe la sauvegarde ?', answer: 'La console enregistre la partie dans un emplacement qui lui est propre, distinct de vos autres sauvegardes.' },
    ],
    tips: ['Le PokéNav, touche Select, ouvre des fonctions bonus.', 'Les Machines à Trouver ouvrent des passages absents de la carte.', 'Gardez au moins un Pokémon de chaque type dans vos six places.'],
  },
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005': {
    howToPlay: ['Répondez au test de personnalité pour découvrir votre Pokémon.', 'Choisissez un partenaire qui vous suivra dans les donjons.', 'Avancez d’une case à la fois avec la croix directionnelle.', 'Reliez une potion à une attaque pour créer un combo.'],
    faq: [
      { question: 'Comment est choisi le Pokémon du joueur ?', answer: 'Un test de personnalité de plusieurs questions fixe l’espèce et le type de départ de votre personnage.' },
      { question: 'Les donjons changent-ils d’une partie à l’autre ?', answer: 'Oui, les étages, les objets et les créatures rencontrées sont tirés au sort à chaque contrat.' },
      { question: 'Le jeu accepte-t-il plusieurs joueurs ?', answer: 'Non, une seule console à la fois : ce mode ne propose aucune connexion en réseau.' },
    ],
    tips: ['Les baies au sol sont les seules à remplir la jauge de ventre.', 'Gardez une potion pour les étages de responsable.', 'Chaque dossier ramassé compte dans le bilan de fin de donjon.'],
  },
  'pokemon-ruby-gba-2002': {
    howToPlay: ['Au laboratoire du sud, Torchic, Treecko et Mudkip attendent.', 'Traversez les routes et capturez les créatures avec vos Poké Balls.', 'En combat, tenez compte des types et des capacités de chaque Pokémon.', 'Ramassez les badges pour ouvrir les tunnels et les grottes.'],
    faq: [
      { question: 'L’histoire est-elle la même sur toutes les versions de Hoenn ?', answer: 'Non, chaque version de la région suit l’organisation qui s’oppose à vous, donc une autre équipe de choc.' },
      { question: 'Combien d’espèces la génération 3 ajoute-t-elle ?', answer: 'Cent trente-cinq nouvelles espèces, ce qui porte le catalogue national à 386 entrées.' },
      { question: 'Une capture peut-elle échouer ?', answer: 'Oui, le taux dépend de l’espèce visée, de son niveau et de la qualité de la Poké Ball employée.' },
    ],
    tips: ['La pluie et le soleil modifient les dégâts d’eau et de feu.', 'Les capacités remplacent l’effet des types : lisez-les avant de choisir.', 'Emportez des potions, aucun soin automatique n’existe au début.'],
  },
  'pokemon-team-rocket-game-boy-advance-2000': {
    howToPlay: ['Acceptez les missions assignées par la hiérarchie de l’organisation.', 'Repérez les lieux à cambrioler avant d’y entrer.', 'Volez les Pokémon des dresseurs pour renforcer votre équipe.', 'Combatez au tour par tour pour prouver votre valeur.'],
    faq: [
      { question: 'Ce jeu est-il publié par Game Freak ?', answer: 'Non, c’est une modification de ROM réalisée par des amateurs, sans licence officielle de Game Freak.' },
      { question: 'Les parcours sont-ils identiques aux jeux officiels ?', answer: 'Non, le hack peut ajouter des zones, des rencontres ou des personnages absents de Kanto.' },
      { question: 'Peut-on y jouer à plusieurs joueurs ?', answer: 'Non, ce mode se joue en solo, sur un seul écran, comme les jeux de rôle d’origine.' },
    ],
    tips: ['Volez des Pokémon déjà affaiblis pour monter une base solide.', 'Évitez les alertes : chaque affrontement coûte du temps.', 'Ce n’est pas une sortie officielle, vérifiez le fichier chargé.'],
  },
  'prince-of-persia-the-sands-of-time-java-2003': {
    howToPlay: ['Déplacez le prince avec les flèches et sautez avec la barre d’espace.', 'Frappez avec la touche d’attaque et parez les coups au bon moment.', 'Ramassez les sabliers de sable pour recharger la Dague du Temps.', 'Retournez dans le temps pour corriger un saut raté.'],
    faq: [
      { question: 'S’agit-il de la version console ou d’un portage ?', answer: 'C’est un portage mobile de Gameloft, en deux dimensions, avec des commandes allégées pour petit écran.' },
      { question: 'À quoi sert la Dague du Temps ?', answer: 'Elle ralentit la scène, fige un ennemi sur place ou annule la dernière erreur de manipulation.' },
      { question: 'Faut-il une connexion internet ?', answer: 'Non, une fois la version chargée, la partie se joue sans compte ni téléchargement.' },
    ],
    tips: ['Gardez un sablier en réserve pour les séquences piégées.', 'Le temps ralenti rend visibles les attaques des gardes.', 'Une parade suivie d’une frappe vide l’adversaire plus vite.'],
  },
  'professor-layton-and-the-curious-village-nds-2007': {
    howToPlay: ['Touchez l’icône chaussure pour changer de lieu dans St-Mystere.', 'Discutez avec les habitants en touchant l’écran au stylet.', 'Tapez les objets suspects pour ramasser les pièces d’indice.', 'Écrivez votre réponse au crayon puis validez à l’écran.'],
    faq: [
      { question: 'Est-ce un jeu de réflexion ou d’aventure ?', answer: 'Les deux : l’enquête structure l’histoire, mais chaque scène bloque sur une énigme à résoudre.' },
      { question: 'Le style est-il indispensable ?', answer: 'Le jeu a été conçu pour l’écran tactile ; un pointeur ou une souris permet de suivre les interactions.' },
      { question: 'Mes picarats sont-ils conservés ?', answer: 'Cela dépend de la version chargée dans le navigateur : certains ports n’enregistrent pas la partie.' },
    ],
    tips: ['Les pièces d’indice débloquent une aide quand un puzzle résiste.', 'Une mauvaise réponse coûte des picarats, votre score de mérite.', 'Le menu des défis de Layton cache des énigmes en bonus.'],
  },
  'ra2web-html5-2026': {
    howToPlay: ['Construisez le chantier, puis des centrales et des raffineries.', 'Placez les foreurs sur les filons pour alimenter votre économie.', 'Sélectionnez les unités et donnez un ordre avec un clic droit.', 'Lancez une vague d’assaut pour détruire le chantier adverse.'],
    faq: [
      { question: 'Combien de joueurs peuvent s’affrontent ?', answer: 'Le format prévoit jusqu’à quatre joueurs, sur une carte partagée entre plusieurs camps.' },
      { question: 'Faut-il installer un client ?', answer: 'Non, le portage tourne dans la page du navigateur, une simple connexion internet suffit.' },
      { question: 'S’agit-il d’une version officielle ?', answer: 'Non, c’est un projet communautaire, sans accord de l’éditeur du jeu d’origine.' },
    ],
    tips: ['Un mélange de chars et d’infanterie évite les contres instantanés.', 'Économisez pour le laboratoire plutôt que d’empiler des unités.', 'Repérez les abords de la base adverse avant d’engager.'],
  },
  'rainbow-six-rogue-spear-gba-2002': {
    howToPlay: ['Sélectionnez un agent et donnez-lui un ordre à la souris.', 'Avancez de salle en salle en couvrant les entrées.', 'Ordonnez à un agent de tenir une position pour en couvrir un autre.', 'Atteignez l’objectif de la mission : otages, bombe, documents.'],
    faq: [
      { question: 'Faut-il viser à la souris ?', answer: 'Non, la vue est du dessus : on clique pour déplacer et pour donner des ordres.' },
      { question: 'Combien de personnes sur un même écran ?', answer: 'Une seule : le jeu pilote plusieurs agents mais se joue entièrement en solo.' },
      { question: 'Que se passe-t-il après un échec ?', answer: 'La mission redémarre immédiatement, et seule la progression validée est conservée par la console.' },
    ],
    tips: ['Un agent posté à l’entrée survit bien plus longtemps.', 'Regroupez les tireurs avant de franchir une porte.', 'Les capacités spéciales ne se rechargent pas : choisissez le bon moment.'],
  },
  'resident-evil-2-n64-1985': {
    howToPlay: ['Avancez dans le commissariat avec le joystick et ouvrez chaque porte.', 'Ramassez clés, armes et potions avec le bouton d\'action.', 'Visez avec l\'assistance, tirez avec A et rechargez lentement.', 'Mélangez deux objets dans la table pour monter de nouvelles armes.'],
    faq: [
      { question: 'Quels personnages sont jouables dans cette aventure ?', answer: 'Deux survivants : Leon S. Kennedy et Claire Redfield. Chacun affronte la ville sous un angle différent.' },
      { question: 'Pourquoi vaut-il mieux fuir que tirer sur les zombies ?', answer: 'Chaque balle est comptée : détourner un mort-vivant garde les munitions pour le boss qui vous attend en bas.' },
      { question: 'De quelle version du jeu s\'agit-il ?', answer: 'L\'épisode de 1999 conçu par Capcom pour la Nintendo 64, avec ses décors d\'époque et son stick unique.' },
    ],
    tips: ['Repérez les clés avant d\'explorer : une porte verrouillée coûte des munitions.', 'Le corps à corps tue vite, mais vide la jauge de santé et attire les morts-vivants.', 'Videz l\'inventaire régulièrement, chaque emplacement compte dans les couloirs.'],
  },
  'resident-evil-3-nemesis-ps1-1999': {
    howToPlay: ['Conduisez Jill avec le joystick et entrez dans les bâtiments.', 'Esquivez avec la touche Circle quand la créature surgit derrière vous.', 'Visez à l\'aide de la visée, tirez avec X, rechargez en marchant.', 'Ramassez l\'arme lourde et les cartouches cachées dans les ruelles.'],
    faq: [
      { question: 'Comment survivre aux apparitions de la créature ?', answer: 'Elle court vite et inflige de gros dégâts : l\'esquive et les obstacles cassent sa poursuite, l\'arme seule ne suffit pas.' },
      { question: 'Que vaut l\'arme lourde face aux groupes de zombies ?', answer: 'Elle nettoie une horde d\'un seul tir, ce qui préserve les cartouches ordinaires pour les moments difficiles.' },
      { question: 'Peut-on jouer à plusieurs sur cette version ?', answer: 'Non, une seule personne joue à la fois : la version console n\'a ni mode coopératif ni connexion en réseau.' },
    ],
    tips: ['Ramassez les cartouches avant les potions, la munition est plus rare que les soins.', 'Visez la tête d\'un zombie pour préserver la précision de vos armes.', 'Restez en mouvement dans les ruelles, la créature ne rattrape pas un coureur.'],
  },
  'rhythm-heaven-nds-2008': {
    howToPlay: ['Touchez l\'écran tactile au bon moment pour suivre la mesure.', 'Glissez le stylet d\'un côté à l\'autre quand la flèche l\'indique.', 'Secouez l\'écran pour les percussions, ou tapotez deux fois.', 'Réécoutez l\'entraînement proposé au début de chaque scène.'],
    faq: [
      { question: 'Faut-il regarder l\'écran ou écouter la musique ?', answer: 'L\'oreille doit guider : le son donne le tempo, l\'image ne sert qu\'à confirmer le geste demandé.' },
      { question: 'Comment obtient-on la meilleure note ?', answer: 'En enchaînant chaque geste pile sur le temps, sans aucune avance ni aucun retard.' },
      { question: 'Peut-on jouer à plusieurs sur la console portable ?', answer: 'Non, les mini-jeux sont très courts et se jouent chacun en solo sur une seule personne.' },
    ],
    tips: ['Frappez du pied le tempo pour que l\'oreille prenne le relais de l\'écran.', 'N\'appuyez jamais trop tôt, une demi-mesure d\'avance suffit à perdre la note.', 'Rejouez la scène d\'entraînement pour mémoriser le signal avant le test noté.'],
  },
  'rhythm-tengoku-japan-gba-2006': {
    howToPlay: ['Appuyez sur A quand la note demandée clignote à l\'écran.', 'Maintenez A pour les notes longues, jusqu\'au bout du son.', 'Alternez pressions et maintien quand la partition change de tempo.', 'Tenez le rythme sur les dernières mesures, sans relâcher trop tôt.'],
    faq: [
      { question: 'Ce jeu est-il sorti en France ?', answer: 'Non, l\'édition d\'origine n\'a paru qu\'au Japon sur Game Boy Advance, avec des textes en japonais.' },
      { question: 'Quel indice faut-il suivre pour frapper ?', answer: 'Un petit signal sonore précède chaque action et indique le moment exact de la pression.' },
      { question: 'À quoi sert la séquence d\'entraînement ?', answer: 'Elle rejoue la scène au ralenti pour prendre le bon geste avant la partie notée.' },
    ],
    tips: ['Tapez du pied le tempo pour l\'intégrer avant les pressions à l\'écran.', 'Repérez le signal sonore plutôt que l\'image, il tombe juste avant l\'action.', 'Mieux vaut une note manquée de peu qu\'une pression lancée trop tôt.'],
  },
  'rich-man-3-dos-1996': {
    howToPlay: ['Lancez les dés avec la barre d\'espace pour déplacer votre pion.', 'Achetez la case où vous tombez, ou renoncez en gardant la trésorerie.', 'Construisez maisons et hôtels quand un groupe de cases est complet.', 'Visez la faillite des rivaux : leurs biens vous rapportent.'],
    faq: [
      { question: 'Les dés jouent-ils un rôle dans l’issue de la partie ?', answer: 'Oui, chaque déplacement tire au hasard : les dés fixent la case d\'arrivée, et vos achats décident de ce qu\'elle rapporte.' },
      { question: 'Peut-on gagner de l’argent sur ce site ?', answer: 'Non. Le site ne prend pas d\'argent et ne propose aucune mise ; les dés décident de la case où vous tombez, la gestion décide du reste.' },
      { question: 'Combien de personnes peuvent prendre place à la table ?', answer: 'Quatre joueurs se partagent l\'écran et les commandes, en se passant la main tour après tour.' },
    ],
    tips: ['Gardez toujours une réserve de trésorerie pour payer un loyer élevé.', 'Un groupe complet de cases rapporte bien plus qu\'une case isolée.', 'N\'hypothéquez vos biens qu\'en dernier recours, puis remboursez vite.'],
  },
  'richman-2-dos-1993': {
    howToPlay: ['Faites tourner la partie en jetant les dés, puis avancez votre pion.', 'Empochez la case libre sur laquelle vous vous arrêtez.', 'Réclamez le loyer quand un adversaire tombe sur une de vos cases.', 'Piochez une carte surprise et appliquez aussitôt son effet.'],
    faq: [
      { question: 'Le hasard domine-t-il cette partie de gestion ?', answer: 'Les dés fixent la case d\'arrivée, mais les loyers dépendent des quartiers bâtis et de votre trésorerie.' },
      { question: 'Existe-t-il des paris ou des gains d’argent ?', answer: 'Aucun : le site fait jouer la partie pour le plaisir, sans encaisser d\'argent et sans demander de mise.' },
      { question: 'Comment se termine la partie ?', answer: 'Un joueur dont la trésorerie passe sous zéro est ruiné et quitte la table, le dernier solvable emporte la partie.' },
    ],
    tips: ['Complétez un groupe de cases avant de bâtir, les loyers changent d\'échelle.', 'Surveillez votre trésorerie avant d\'acheter, pas après le passage des autres.', 'Une carte surprise peut tout renverser, relisez-la avant d\'agir.'],
  },
  'richman-4-java-2005': {
    howToPlay: ['Touchez le bouton d\'action pour lancer les dés et avancer le pion.', 'Ouvrez le menu pour signer l\'achat de la case où vous arrivez.', 'Servez-vous des flèches pour naviguer entre les écrans du jeu.', 'Déclenchez une carte d\'arrêt ou de vol pour déstabiliser un rival.'],
    faq: [
      { question: 'L\'interface Java diffère-t-elle des versions sur ordinateur ?', answer: 'Oui, tout passe par des boutons tactiles et des menus déroulants, avec un écran plus étroit et moins lisible.' },
      { question: 'Que peuvent changer les cartes et les divinités ?', answer: 'Elles modifient d\'un coup la trésorerie ou la position des joueurs, et leur effet est tiré au sort.' },
      { question: 'Peut-on miser de l’argent sur ce jeu ?', answer: 'Aucune mise n\'est possible ici : le site ne prend pas d\'argent, et les événements tirés au sort modifient une trésorerie que vous bâtissez.' },
    ],
    tips: ['Repérez d\'abord les cases à forte valeur locative de votre côté du plateau.', 'Ne dépensez pas tout au premier tour, les loyers arrivent vite.', 'Une carte d\'arrêt sert surtout quand un rival vient de passer.'],
  },
  'roadster-rush-html5-2020': {
    howToPlay: ['Dirigez le roadster avec les flèches gauche et droite.', 'Changez de voie avant d\'atteindre la voiture qui freine.', 'Ramassez les bonus posés sur la chaussée sans quitter la route.', 'Gardez une vitesse stable, les changements brusques coûtent cher.'],
    faq: [
      { question: 'Comment se termine une partie ?', answer: 'Au premier choc : la voiture s\'arrête et le score final s\'affiche, proportionnel à la distance parcourue.' },
      { question: 'Le jeu se commande-t-il au doigt ?', answer: 'Oui, sur écran tactile il suffit de glisser la voiture vers la voie choisie.' },
      { question: 'Y a-t-il un mode à plusieurs ?', answer: 'Non, la course se joue en solo, le seul adversaire est le trafic qui ralentit sans prévenir.' },
    ],
    tips: ['Anticipez les changements de voie, une réaction tardive finit en tôle froissée.', 'Gardez une bande libre devant vous plutôt que de courir après les bonus.', 'Ne frôlez pas les véhicules lents, le contact est immédiat.'],
  },
  'romance-of-the-three-kingdoms-iv-dos-1994': {
    howToPlay: ['Ouvrez la carte et choisissez la province à développer ce tour.', 'Affichez vos officiers et affectez-les à l\'intérieur ou au combat.', 'Vérifiez vos ressources avant d\'engager une armée en campagne.', 'Négociez une alliance ou lancez l\'attaque avant la fin du mois.'],
    faq: [
      { question: 'Combien de temps dure une campagne complète ?', answer: 'Elle se compte en dizaines de saisons, car le mois est l\'unité de base du jeu.' },
      { question: 'Que rapportent les villes bien gérées ?', answer: 'Elles produisent des ressources et des troupes, ce qui finance l\'entretien de vos armées.' },
      { question: 'Peut-on gérer ce royaume à plusieurs ?', answer: 'Non : tout se passe sur un seul écran et la gestion se fait au tour par tour.' },
    ],
    tips: ['N\'engagez vos forces que lorsque les provisions du mois couvrent la bataille.', 'Un officier spécialisé vaut mieux qu\'une armée nombreuse sans chef.', 'Surveillez les frontières : une province faible est la première cible.'],
  },
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003': {
    howToPlay: ['Avancez avec le joystick et sautez les fossés entre les plates-formes.', 'Frappez avec le bouton d\'attaque et enchaînez jusqu\'à trois coups.', 'Remplissez la jauge d\'énergie sur les gardes avant votre technique.', 'Repérez le rythme du gardien d\'Or et frappez pendant ses pauses.'],
    faq: [
      { question: 'Sur quelle console est sortie cette version ?', answer: 'Elle a été conçue pour la console portable couleur de 2003 et se joue ici dans le navigateur.' },
      { question: 'Peut-on choisir son personnage ?', answer: 'Oui, plusieurs Saints de Bronze sont proposés, chacun avec sa technique et ses déplacements.' },
      { question: 'Une seconde manette est-elle acceptée ?', answer: 'Non, il s\'agit d\'un jeu solo : une seule manette suffit pour toute la partie.' },
    ],
    tips: ['Gardez une technique spéciale pour le gardien d\'étage, pas pour les gardes.', 'Rester bas dans l\'écran évite de subir les bonds des ennemis.', 'Un ennemi vaincu laisse parfois de l\'énergie : ne la gaspillez pas.'],
  },
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988': {
    howToPlay: ['Avancez sur la carte et entrez dans les temples du sanctuaire.', 'Sautez et frappez les ennemis dans les niveaux à défilement latéral.', 'Répartissez vos points de Sens entre l\'attaque et la défense.', 'Choisissez le Saint dont l\'habileté bat le gardien.'],
    faq: [
      { question: 'Comment passe-t-on de l\'action au combat ?', answer: 'Chaque temple finit sur un duel au tour par tour, ouvert une fois le niveau d\'action franchi.' },
      { question: 'À quoi servent les points de Sens ?', answer: 'Ils augmentent la puissance d\'attaque ou la défense du Saint sélectionné, dans la limite de cinq points.' },
      { question: 'La version chinoise change-t-elle les commandes ?', answer: 'Seuls les textes sont traduits ; l\'emploi des touches reste celui de la version Famicom d\'origine.' },
    ],
    tips: ['Gardez de la vie avant d\'entrer dans un temple, les gardians frappent fort.', 'Changer de Saint en cours de duel coûte des points de Sens, évitez-le.', 'Ramassez les objets dans les niveaux : ils soignent souvent avant un gardien.'],
  },
  'saiyuki-tang-sanzang-nes-1996': {
    howToPlay: ['Parcourez la carte et entrez dans les villages.', 'Parlez aux habitants pour glaner indices et armes.', 'Utilisez les sorts et les objets de soin avant d\'engager les combats.', 'Ordonnez à un compagnon d\'attaquer quand le monstre se prépare.'],
    faq: [
      { question: 'Que se passe-t-il si le moine est vaincu ?', answer: 'Sa mise hors combat met fin à la partie ; gardez ses points de vie au-dessus de zéro.' },
      { question: 'Les sorts servent-ils à autre chose qu\'aux dégâts ?', answer: 'Oui, certains soignent ou modifient l\'issue du combat, mais ils consomment des points de magie.' },
      { question: 'Peut-on fuir un affrontement ?', answer: 'Oui, un monstre peut céder la place si le groupe est assez fort, sinon la tentative échoue.' },
    ],
    tips: ['N\'achetez pas d\'armes avant d\'avoir parlé aux habitants du village.', 'Gardez des herbes de soin pour les donjons, pas pour la route.', 'Le compagnon qui frappe le plus fort ne doit pas rester en première ligne.'],
  },
  'saiyuuki-world-nes-1991': {
    howToPlay: ['Courez à droite avec les flèches et sautez les fossés des décors.', 'Frappez avec la canne télescopique, qui s\'allonge vers l\'avant.', 'Récupérez le nuage pour survoler un gouffre, puis relancez votre saut.', 'Attendez la fin de l\'attaque du gardien avant de frapper à nouveau.'],
    faq: [
      { question: 'Que faut-il pour boucler un niveau ?', answer: 'Il faut atteindre le bout de l\'écran et terrasser le gardien qui garde la prisonnière enlevée.' },
      { question: 'Peut-on voler pendant tout le parcours ?', answer: 'Non, le nuage s\'use vite ; gardez-le pour franchir un gouffre ou esquiver des projectiles.' },
      { question: 'Ma progression est-elle sauvegardée ?', answer: 'Cette version jouée dans le navigateur ne garde pas la partie : il faut relancer depuis le début.' },
    ],
    tips: ['Frappez pendant que le gardien recule, ses parades laissent une ouverture.', 'Les objets flottants dans les décors donnent de l\'énergie ou des bonus.', 'Ne restez pas au sol quand des flèches traversent l\'écran.'],
  },
  'san-guo-qun-ying-zhuan-2-html5-1998': {
    howToPlay: ['Ouvrez la phase d\'administration et recrutez des officiers.', 'Équipez vos généraux d\'armes et de montures avant de partir.', 'Positionnez les unités sur le terrain de bataille à la souris.', 'Lancez l\'attaque, puis la compétence d\'un officier au bon moment.'],
    faq: [
      { question: 'Le combat se joue-t-il en temps réel ?', answer: 'Oui, une fois la bataille lancée, les ordres sont exécutés en direct sur le terrain.' },
      { question: 'Combien de joueurs peuvent s\'affronter ?', answer: 'La campagne se joue à un seul joueur, les autres factions étant tenues par l\'ordinateur.' },
      { question: 'À quoi sert la phase d\'administration ?', answer: 'Elle permet de recruter des officiers, d\'équiper les troupes et de fixer l\'ordre de bataille.' },
    ],
    tips: ['Les compétences d\'officer consomment une réserve : ne les gâchez pas sur un soldat.', 'Un type de troupe mal choisi perd la bataille avant même le premier assaut.', 'Sécurisez vos villes productives avant de lancer une grande offensive.'],
  },
  'sanguosha-html5-2011': {
    howToPlay: ['Choisissez un personnage : capacité et points de vie vous suivent.', 'Tirez deux cartes au début de votre tour et choisissez-en une à jouer.', 'Répondez par une défense ou une ruse quand on vous attaque.', 'Gardez vos cartes d\'équipement pour les tours où votre main se vide.'],
    faq: [
      { question: 'Comment se déroule un tour ?', answer: 'Vous tirez deux cartes, puis vous jouez celle qui arrange le mieux votre plan.' },
      { question: 'Le duel dépend-il du hasard ?', answer: 'Oui : la main est tirée au sort ; la tactique et les pouvoirs du personnage font le reste.' },
      { question: 'Jouez-vous avec de l\'argent réel ?', answer: 'Non. Ce site est gratuit, ne prend aucune mise et n\'offre aucun gain monétaire.' },
    ],
    tips: ['Une main vide est un danger : gardez une carte de base pour le tour suivant.', 'Repérez les personnages alliés avant de frapper, l\'équipe change tout.', 'Évitez de tout jouer d\'un coup : une main gardée met la pression sur l\'adversaire.'],
  },
  'satomi-hakkenden-cn-nes-1989': {
    howToPlay: ['Parcourez la carte et entrez dans les villes pour parler.', 'Équipez armes et armures dans les boutiques avant de quitter la ville.', 'Recrutez les guerriers qui détiennent les perles sacrées.', 'Dans le menu de combat : attaquer, défendre, objet ou sort.'],
    faq: [
      { question: 'Que faut-il pour faire progresser la partie ?', answer: 'Ramassez les perles sacrées et recrutez les sept autres guerriers pour agrandir votre groupe.' },
      { question: 'Le combat au tour par tour se déroule comment ?', answer: 'Il se joue au tour par tour, chaque membre agissant à son tour selon le menu choisi.' },
      { question: 'La traduction change-t-elle le jeu ?', answer: 'Non, seuls les textes sont traduits ; les commandes et l\'équilibrage restent ceux de 1989.' },
    ],
    tips: ['Ramassez de l\'expérience près des villes avant d\'affronter un gardien.', 'Chaque guerrier a sa propre technique : alternez-les selon l\'ennemi.', 'Gardez des objets de soin pour la fin du donjon, pas pour la route.'],
  },
  'shonen-jump-s-one-piece-gba-2005': {
    howToPlay: ['Déplacez Luffy à la croix directionnelle et franchissez les sauts.', 'Frappez les ennemis avec le bouton A.', 'Utilisez le bouton B pour le coup spécial qui vide la jauge.', 'Ramassez les Berries et ouvrez les caisses pour trouver les objets.'],
    faq: [
      { question: 'Combien de joueurs peuvent y jouer ?', answer: 'Ce jeu se joue en solo, sur Game Boy Advance, et fonctionne au clavier comme à la manette.' },
      { question: 'Comment fonctionne l’attaque de Luffy ?', answer: 'Son bras s’étire pour frapper de loin ; les coups spéciaux se déclenchent avec le bouton B et vident la jauge.' },
      { question: 'Peut-on sauvegarder la progression ?', answer: 'La console n’enregistre rien : chaque partie repart du premier niveau.' },
    ],
    tips: ['Repérez le boss avant de foncer, il se retourne après chaque attaque.', 'Les caisses brisent les murs, gardez-les pour les raccourcis.', 'Un ennemi seul est plus sûr à finir qu’un groupe entier.'],
  },
  'sichuan-mahjong-html5': {
    howToPlay: ['Piochez la tuile proposée, puis écartez une tuile de votre main.', 'Formez des pongs de trois tuiles identiques, le chow est interdit.', 'Échangez trois tuiles identiques avant de déclarer la famille écartée.', 'La partie continue après une victoire, les autres doivent gagner.'],
    faq: [
      { question: 'À quel moment la partie s\'arrête-t-elle ?', answer: 'Elle s’arrête quand tous les joueurs ont gagné, ou quand le mur est épuisé sans nouveau vainqueur.' },
      { question: 'Le site permet-il de jouer pour de l’argent ?', answer: 'Non, aucun paiement n’est possible et aucun pari n’est proposé : seuls les points de la partie comptent.' },
      { question: 'Combien de tuiles compte une main gagnante ?', answer: 'Quatre groupes de pongs ou de kongs plus une paire ; la variante des sept paires est aussi reconnue.' },
    ],
    tips: ['Déclarez votre famille interdite tôt pour éviter les pénalités de fin de manche.', 'Surveillez les tuiles écartées par les autres pour deviner leur famille.', 'Ne jetez pas votre paire, elle complète souvent la main gagnante.'],
  },
  'sims-2-gba-2005': {
    howToPlay: ['Déplacez votre Sim sur la carte en appuyant sur les flèches.', 'Amenez-le au réfrigérateur pour manger, puis au lit pour dormir.', 'Envoyez-le travailler pour gagner des Simolions et meubler la maison.', 'Atteignez les aspirations pour obtenir des points à dépenser.'],
    faq: [
      { question: 'Peut-on agrandir la maison ?', answer: 'L’intérieur se décore avec le mobilier acheté, mais le logement reste un ensemble fini de pièces.' },
      { question: 'Les membres de la famille vivent-ils leur vie en même temps ?', answer: 'Non, une seule personne pilote le foyer, même si plusieurs Sims vivent ensemble.' },
      { question: 'Les besoins se remplissent-ils tout seuls ?', answer: 'Non, ils baissent avec le temps et il faut agir avant que l’humeur ne se dégrade.' },
    ],
    tips: ['Fixez des horaires : dormir et manger à heure fixe stabilise l’humeur.', 'Remplissez d’abord les besoins de base, les aspirations viennent ensuite.', 'N’attendez pas la nuit pour faire le ménage, l’énergie s’épuise vite.'],
  },
  'snow-bros-arcade-1990': {
    howToPlay: ['Déplacez votre bonhomme de neige avec la croix directionnelle.', 'Lancez des boulons de neige pour immobiliser un ennemi au sol.', 'Frapquez la boule enroulée pour l’envoyer dans la foule.', 'Ramassez les potions qui augmentent la vitesse ou la portée du jet.'],
    faq: [
      { question: 'Les deux boules sont-elles jouables en même temps ?', answer: 'Oui, deux personnages, Nick et Tom, peuvent être contrôlés en même temps.' },
      { question: 'Comment se termine un niveau ?', answer: 'L’écran est dégagé quand tous les ennemis sont vaincus ou expulsés par les boules de neige.' },
      { question: 'Y a-t-il des objets bonus ?', answer: 'Oui, des potions apparaissent et offrent temporairement plus de vitesse ou de portée de tir.' },
    ],
    tips: ['Visez un ennemi isolé avant de lancer la boule, l’effet de chaîne vaut plus.', 'Les rebonds sur les murs atteignent les ennemis dans les coins.', 'Gardez une boule enroulée pour vous protéger quand plusieurs ennemis approchent.'],
  },
  'space-is-key-flash-2011': {
    howToPlay: ['Appuyez sur la barre d’espace pour que le cube saute.', 'Réglez le saut sur le rythme de la série d’obstacles à venir.', 'Traversez chaque tableau puis passez à la séquence suivante.', 'Recommencez un tableau si vous percutez un obstacle.'],
    faq: [
      { question: 'Combien de commandes le jeu utilise-t-il ?', answer: 'Une seule : le saut. Tout se joue sur le tempo et le placement.' },
      { question: 'Que se passe-t-il en cas de collision ?', answer: 'La tentative s’arrête et le tableau est relancé depuis le début.' },
      { question: 'Le jeu se joue-t-il au clavier ?', answer: 'Oui, la barre d’espace suffit, aucune manette n’est nécessaire.' },
    ],
    tips: ['Anticipez le prochain saut plutôt que de réagir à la dernière image.', 'Restez calme dans les séries rapides, la panique fait rater le tempo.', 'Observez d’abord un tableau complet avant de lancer la partie.'],
  },
  'spider-man-2-nds-2004': {
    howToPlay: ['Touchez l’écran pour lancer un balancement entre les toits.', 'Enchaînez les combos de coups à la vitesse pour étourdir les malfrats.', 'Touchez le marqueur de mission pour rejoindre l’objectif indiqué.', 'Repérez le rythme du boss avant de lancer votre riposte à la toile.'],
    faq: [
      { question: 'Peut-on arpenter Manhattan librement ?', answer: 'Oui, entre les missions vous pouvez vous déplacer dans la ville et vous balancer sans contrainte de temps.' },
      { question: 'Comment l’écran tactile sert-il pendant les combats ?', answer: 'Il valide les combos, les attaques de toile et les contres pendant les phases de boss.' },
      { question: 'Y a-t-il une sauvegarde ?', answer: 'Les missions accomplies restent dans la partie en cours, mais rien n’est inscrit sur une carte mémoire.' },
    ],
    tips: ['Gardez une vitesse régulière de balancement, les arrêts coûtent cher.', 'Traitez les crimes en chemin, ils rapportent des points de réputation.', 'Utilisez la toile pour immobiliser, puis frappez quand l’ennemi tombe.'],
  },
  'spider-man-ps1-2000': {
    howToPlay: ['Lancez une ligne de toile et maintenez pour planer entre les tours.', 'Montez le long des murs en pressant la touche d’escalade.', 'Frappez les ennemis à la vitesse près, puis enchaînez les combos.', 'Envoyez un ennemi au sol avec la toile avant de frapper.'],
    faq: [
      { question: 'Y a-t-il une ville libre à explorer ?', answer: 'Non, le jeu est fait de niveaux linéaires, mais certains nœuds relient plusieurs zones.' },
      { question: 'Comment fonctionne le sens d’araignée ?', answer: 'Il signale l’approche d’un ennemi par un avertissement sonore et visuel, il faut l’anticiper.' },
      { question: 'Peut-on rejouer un niveau ?', answer: 'Oui, les niveaux redeviennent accessibles depuis la carte une fois le jeu débloqué.' },
    ],
    tips: ['Enchaînez les combos pour étourdir avant de lancer un coup de toile.', 'Repérez les plates-formes mobiles, elles dictent le rythme du saut.', 'Chaque ennemi vaincu peut rapporter des bonus, ne les laissez pas passer.'],
  },
  'spin-master-arcade-1993': {
    howToPlay: ['Déplacez Joe à la croix directionnelle et sautez les pièges.', 'Tournez le yo-yo autour de vous pour frapper de tous les côtés.', 'Maintenez la touche d’attaque pour lancer Poochy sur l’ennemi éloigné.', 'Récupérez Poochy après le lancer, il revient tout seul à vos côtés.'],
    faq: [
      { question: 'Y a-t-il un mode à deux joueurs ?', answer: 'Oui, deux joueurs peuvent alterner sur l’écran, l’un prend Joe et l’autre Poochy.' },
      { question: 'Le chien reste-t-il disponible ?', answer: 'Oui, une fois lancé il revient près de vous au bout d’un moment.' },
      { question: 'Comment vaincre les boss ?', answer: 'Il faut identifier leurs attaques, les esquiver et riposter pendant leurs phases de repos.' },
    ],
    tips: ['Le tour du yo-yo couvre un large arc, placez-vous avant de frapper.', 'Gardez Poochy en réserve pour les ennemis que le yo-yo n’atteint pas.', 'L’attaque tournante du yo-yo brise les barrages, gardez-la pour les moments serrés.'],
  },
  'streets-of-rage-2-genesis-1992': {
    howToPlay: ['Déplacez le combattant à la croix et orientez ses coups.', 'Enchaînez les attaques avec le bouton d’action pour monter un combo.', 'Saisissez un ennemi et jetez-le dans le groupe pour dégager l’espace.', 'Ramassez les tuyaux et couteaux abandonnés par les ennemis.'],
    faq: [
      { question: 'Combien de combattants sont proposés ?', answer: 'Quatre, et chacun possède une attaque spéciale différente ainsi qu’une force propre.' },
      { question: 'L’attaque spéciale coûte-t-elle des points de vie ?', answer: 'Oui, une petite part de votre barre de vie est prélevée, gardez-la pour les situations difficiles.' },
      { question: 'La coopération fonctionne-t-elle sur Genesis ?', answer: 'Deux joueurs peuvent se partager l’écran et attaquer les mêmes ennemis sur la même console.' },
    ],
    tips: ['Frappez en avançant pour repousser les ennemis vers le bord de l’écran.', 'Gardez une arme en main quand un chef de fin de niveau arrive.', 'Le combo ne coûte aucune vie, l’attaque spéciale en coûte un peu.'],
  },
  'streets-of-rage-3-genesis-1994': {
    howToPlay: ['Maintenez la direction pour courir et glissez pour esquiver les coups.', 'Frappez au sol pour faire sauter l’adversaire, puis enchaînez.', 'Saisissez les armes jetées par les ennemis et relancez-les.', 'Atteignez le boss de fin de zone avant la limite de temps.'],
    faq: [
      { question: 'Qu’est-ce qui change par rapport au jeu précédent ?', answer: 'Des combattants supplémentaires, un jeu de coups plus varié et des chemins qui mènent à plusieurs fins.' },
      { question: 'Le jeu propose-t-il plusieurs conclusions ?', answer: 'Oui, l’histoire se termine différemment selon les quartiers traversés et les décisions prises.' },
      { question: 'Peut-on jouer à deux sur Genesis ?', answer: 'Oui, chaque joueur prend un combattant et l’écran affiche les deux scores en même temps.' },
    ],
    tips: ['Le dash traverse un groupe d’ennemis sans subir de dégâts.', 'Repérez la bifurcation avant la fin de chaque quartier.', 'Les derniers quartiers peuplent l’écran d’ennemis très rapides.'],
  },
  'streets-of-rage-genesis-1991': {
    howToPlay: ['Avancez avec la croix et frappez avec le bouton d’action.', 'Enchaînez coups de poing et coups de pied pour repousser les ennemis.', 'Attrapez un adversaire et lancez-le contre le décor.', 'Ramassez une barre de fer ou un couteau lâché au sol.'],
    faq: [
      { question: 'Les personnages se distinguent-ils par leurs attaques ?', answer: 'Chacun a sa vitesse et sa puissance de frappe, ce qui change la façon d’affronter les vagues d’ennemis.' },
      { question: 'Peut-on frapper les ennemis avec des objets ?', answer: 'Oui, les ennemis laissent parfois une barre de fer ou un couteau que vous pouvez saisir.' },
      { question: 'Que faut-il valider pour changer de quartier ?', answer: 'En abattant le boss de chaque quartier, vous débloquez le suivant jusqu’à la fin de la ville.' },
    ],
    tips: ['Ne restez jamais acculé dans un coin de l’écran.', 'Réservez les objets de soin pour les fins de quartier.', 'Le temps est limité, la plupart des pièces ne valent pas l’attente.'],
  },
  'super-contra-nes-1988': {
    howToPlay: ['Déplacez le commando à la croix et tirez dans la direction visée.', 'Sauter permet d’esquiver les tirs et de franchir les gouffres.', 'Ramassez le fusil à dispersion pour couvrir plusieurs directions.', 'Repérez les cycles d’attaque du boss avant d’engager le combat.'],
    faq: [
      { question: 'Le jeu se joue-t-il à deux joueurs ?', answer: 'Oui, la version Famicom propose un mode à deux joueurs sur le même écran.' },
      { question: 'Que change l’arme à dispersion ?', answer: 'Elle envoie des projectiles dans cinq directions, pratique contre les groupes dans les phases en vue du dessus.' },
      { question: 'Les niveaux sont-ils tous en défilement latéral ?', answer: 'Non, plusieurs offrent une perspective simulée en trois dimensions où l’on avance vers le fond de l’écran.' },
    ],
    tips: ['Aucun tir automatique, la direction choisie fixe la trajectoire.', 'Les bonus de vie se ramassent dans les coins tranquilles.', 'En vue du dessus, tirez vers l’écran pour repousser les ennemis proches.'],
  },
  'super-luigi-land-snes': {
    howToPlay: ['Courez avec la croix directionnelle et sautez avec le bouton A.', 'Maintenez le bouton de saut pour un saut plus long et flottant.', 'Explorez les écrans vues du dessus et parlez aux personnages.', 'Descendez sur les ennemis pour les vaincre et récupérez les pièces.'],
    faq: [
      { question: 'Que permet le saut flottant ?', answer: 'Maintenir le bouton de saut prolonge l’ascension de Luigi et aide à franchir les trous les plus larges.' },
      { question: 'Existe-t-il des passages secrets ?', answer: 'Oui, certains blocs et escaliers ouvrent des zones bonus remplies de pièces et d’objets.' },
      { question: 'Combien de mondes faut-il traverser ?', answer: 'Six mondes, chacun avec ses plateformes, ses mini-boss et son propre boss final.' },
    ],
    tips: ['Ne descendez pas sur tous les ennemis, certains réagissent brutalement.', 'Cherchez les zones à l’écart des chemins principaux.', 'La cape permet de planer au-dessus des gouffres.'],
  },
  'super-mario-64-n64-1996': {
    howToPlay: ['Déplacez Mario avec le stick analogique et orientez la caméra.', 'Appuyez sur A pour sauter, sur B pour frapper les ennemis.', 'Maintenez A pour un saut long utilisé dans les courses.', 'Entrez dans une peinture pour rejoindre le parcours correspondant.'],
    faq: [
      { question: 'Comment trouve-t-on les étoiles de pouvoir ?', answer: 'Chaque tableau en propose une ou plusieurs, obtenues en relevant un défi précis comme une course ou un combat.' },
      { question: 'Peut-on sauvegarder sa partie ?', answer: 'Oui, un point de sauvegarde du château permet de reprendre la partie depuis les premiers tableaux.' },
      { question: 'Le stick analogique est-il nécessaire ?', answer: 'Il est fortement conseillé : les déplacements en trois dimensions et la rotation de caméra y gagnent en précision.' },
    ],
    tips: ['Enchaînez un saut long et un saut précis pour les plus grands écarts.', 'Les étoiles cachées dans les coins secrets offrent les plus beaux bonus.', 'Contre les boss, attendez la fin de leur cycle avant de frapper.'],
  },
  'super-mario-all-stars-snes-1993': {
    howToPlay: ['Choisissez Mario ou Luigi, aux statistiques légèrement différentes.', 'Sauter sur un ennemi pour le vaincre et rebondir dessus.', 'Cassez les briques et les blocs questions pour gagner des bonus.', 'Atteignez le drapeau à la fin de chaque niveau.'],
    faq: [
      { question: 'Quels titres la compilation regroupe-t-elle ?', answer: 'Les quatre premiers épisodes de Mario, remis à niveau avec des graphismes et des musiques en seize bits.' },
      { question: 'Mario et Luigi jouent-ils les mêmes niveaux ?', answer: 'Non, chacun a sa propre série de niveaux, dont un parcours bonus accessible en chevauchant Yoshi.' },
      { question: 'Comment obtenir des vies en plus ?', answer: 'En secouant les blocs cachés qui contiennent un 1-Up, ou en atteignant le score qui rapporte une vie.' },
    ],
    tips: ['Chaque remake garde les niveaux d’origine mais avec une lecture plus fluide.', 'Les étoiles cachées dans les niveaux bonus rapportent beaucoup de pièces.', 'Les parcours bonus demandent d’enchaîner des sauts très précis.'],
  },
  'super-mario-bros-nes-1985': {
    howToPlay: ['Maintenez la flèche droite pour courir plus vite.', 'Appuyez sur le bouton de saut pour enjamber les obstacles.', 'Sautez sur les ennemis pour les éliminer et gagner un point.', 'Frappez les blocs pour obtenir pièces et bonus.'],
    faq: [
      { question: 'Que se passe-t-il au niveau du drapeau ?', answer: 'En atteignant le drapeau planté à droite de l’écran, puis en descendant le long du mât.' },
      { question: 'Quels bonus changent la partie ?', answer: 'La super champignon agrandit Mario, la fleur de feu permet de lancer des boules de feu.' },
      { question: 'Peut-on y jouer à plusieurs sur un seul écran ?', answer: 'La version Famicom se joue à un seul joueur sur l’écran, sans mode coopératif.' },
    ],
    tips: ['Gardez des pièces en réserve : cent pièces offrent une vie de plus.', 'Le bloc au-dessus de votre tête cache souvent un bonus.', 'Mesurez vos sauts près des gouffres, une erreur coûte une vie.'],
  },
  'super-mario-bros-the-lost-levels-enhanced-snes-1993': {
    howToPlay: ['Maintenez la flèche droite pour courir, le bouton bas pour sauter.', 'Cassez les blocs marqués d\'un point pour en tirer bonus et pièces.', 'Ramassez la Super Feuille pour voler au-dessus des gouffres.', 'Évitez les champignons empoisonnés qui rétrécissent le personnage.'],
    faq: [
      { question: 'Qu\'apporte la version Enhanced ?', answer: 'Les sprites passent en 16 bits, de nouveaux bonus s\'ajoutent et quelques niveaux supplémentaires ont été créés.' },
      { question: 'Peut-on voler dans ce jeu ?', answer: 'Oui, mais seulement après avoir ramassé la Super Feuille, qui accorde quelques secondes de vol.' },
      { question: 'Tous les champignons sont-ils utiles ?', answer: 'Le champignon vert fait grossir, mais le champignon empoisonné réduit aussitôt la taille du plombier.' },
    ],
    tips: ['Les blocs secrets recèlent des pièces : frappez-les par le bas.', 'Gardez la Super Feuille pour franchir un gouffre ou un passage gardé.', 'Ce jeu punit les bonds improvisés : mémorisez la distance des sauts.'],
  },
  'super-mario-kart-snes-1992': {
    howToPlay: ['Tournez avec le pavé directionnel, accélérez sans relâcher.', 'Maintenez R dans les virages pour glisser et garder de la vitesse.', 'Touchez les caisses d\'objets posées sur la piste pour en ramasser un.', 'Visez la carapace vers le pilote qui vous précède.'],
    faq: [
      { question: 'Les objets sont-ils choisis au hasard ?', answer: 'Oui, ils sortent au hasard des caisses : carapaces, bananes, étoiles ou champignon, selon votre place dans la course.' },
      { question: 'Peut-on faire une course à plusieurs sur la même piste ?', answer: 'La fiche indique une partie à un seul joueur ; aucun mode à deux n\'est proposé ici.' },
      { question: 'Y a-t-il des paris ou des gains en argent ?', answer: 'Aucun : ce site ne prend pas d\'argent et n\'offre aucun pari, seuls les points de course comptent.' },
    ],
    tips: ['Le glissement dans les virages vaut plus qu\'une accélération franche.', 'Attendez qu\'un pilote soit devant vous avant de lancer votre objet.', 'Un raccourci peut coûter une seconde mais en gagner trois.'],
  },
  'super-mario-world-snes-1990': {
    howToPlay: ['Courez avec la flèche droite et sautez avec le bouton X.', 'Montez Yoshi pour avaler les ennemis et lancer les carapaces.', 'Ramassez la cape, puis maintenez le bouton haut pour planer.', 'Passez par une clé ou un tunnel pour trouver une sortie cachée.'],
    faq: [
      { question: 'À quoi sert Yoshi ?', answer: 'Il avale les ennemis et rend leurs objets ; face à une carapace colorée, il crache du feu.' },
      { question: 'Comment atteindre les zones bonus ?', answer: 'En explorant chaque niveau : clés, drapeaux et sorties mènent à des mondes bonus très exigeants.' },
      { question: 'Une manette est-elle nécessaire pour y jouer ?', answer: 'Le clavier suffit avec les flèches et les boutons, mais une manette reste plus confortable.' },
    ],
    tips: ['Ne descendez pas de Yoshi trop tôt : sa vue révèle les bonus cachés.', 'Sauter sur la tête d\'un ennemi évite tout dégât.', 'La cape ralentit la chute : gardez-la pour franchir un vide.'],
  },
  'taiko-no-tatsujin-taiko-web-html5-2011': {
    howToPlay: ['Frappez la surface du tambour avec F ou J pour les notes rouges.', 'Touchez le bord du tambour avec D ou K pour les notes bleues.', 'Visez la ligne de jugement : c\'est elle qui valide le coup.', 'Mainttenez MAJ sur l\'écran de difficulté pour l\'automatique.'],
    faq: [
      { question: 'Comment une frappe est-elle validée ?', answer: 'Au moment où la note croise la ligne de jugement ; l\'écart détermine la qualité du coup joué.' },
      { question: 'Une manette suffit-elle ?', answer: 'Oui, une manette USB branchée remplace les touches F, J, D et K.' },
      { question: 'Deux joueurs peuvent-ils frapper en rythme ensemble ?', answer: 'Oui, le mode deux joueurs s\'active en maintenant la touche CTRL pendant le choix de la difficulté.' },
    ],
    tips: ['La couleur guide : rouge pour le centre, bleu pour le bord.', 'Sans le son, l\'œil suffit : les notes défilent à vitesse fixe.', 'Une erreur isolée se rattrape, une série de fautes non.'],
  },
  'taiwan-mahjong-16-tile-html5': {
    howToPlay: ['Tirez une tuile du mur à chaque tour, puis défaitez celle qui gêne.', 'Formez cinq groupes et une paire pour valider une main.', 'Récoltez les huit fleurs, elles rapportent des points de tai.', 'Contrôlez le barème avant de confirmer une main gagnante.'],
    faq: [
      { question: 'Le tirage des tuiles est-il aléatoire ?', answer: 'Oui : les tuiles sont tirées au sort dans le mur, la chance décide donc du sort de chaque main.' },
      { question: 'Peut-on y gagner de l\'argent ?', answer: 'Non, ce site ne prend pas d\'argent et ne propose aucun pari ; seul le score de tai compte.' },
      { question: 'Combien de tuiles sont distribuées ?', answer: 'Le joueur qui distribue en prend dix-sept, les autres seize, avant les remplacements de fleurs.' },
    ],
    tips: ['Les fleurs ne cassent aucune combinaison, elles rapportent des points.', 'Une main cachée vaut plus de tai qu\'une main ouverte.', 'Comptez vos points avant de rejeter une tuile importante.'],
  },
  'tekken-3-ps1-1997': {
    howToPlay: ['Enchaînez les touches pour produire un combo ou une projection.', 'Maintenez la garde pour absorber un coup, puis ripostez.', 'Décalez-vous latéralement pour éviter une attaque lente.', 'Gardez la projection pour la fin quand l\'adversaire est fatigué.'],
    faq: [
      { question: 'Le roster est-il imposant ?', answer: 'Oui, l\'un des plus riches de la série : chaque combattant a ses propres coups et ses propres projections.' },
      { question: 'Comment jouer dans le navigateur ?', answer: 'Les touches du clavier ou une manette suffisent ; l\'arène et les combattants restent en trois dimensions.' },
      { question: 'Faut-il maîtriser tous les combos ?', answer: 'Non, deux ou trois enchaînements de base suffisent pour commencer ; le reste s\'apprend par l\'entraînement.' },
    ],
    tips: ['La distance décide : approchez pour frapper, reculez pour esquiver.', 'Ripostez après une garde : le coup encaissé devient presque gratuit.', 'Repérez un motif d\'attaque avant de tenter une projection.'],
  },
  'tekken-ps1-1995': {
    howToPlay: ['Quatre touches : deux poings, deux pieds, plus la garde.', 'Enchaînez deux ou trois touches pour déclencher un combo.', 'Déplacez-vous sur le côté pour esquiver une attaque.', 'Projetez l\'adversaire lorsque sa garde est abaissée.'],
    faq: [
      { question: 'Qu\'est-ce qui a fait le succès de ce jeu ?', answer: 'Son arène en trois dimensions et sa caméra tournante, qui ont popularisé le combat en 3D.' },
      { question: 'Le clavier suffit-il ?', answer: 'Les quatre touches d\'attaque s\'y mappent bien, mais une manette à six boutons offre plus de confort.' },
      { question: 'Le mode à deux joueurs existe-t-il ?', answer: 'Non, cette version se joue en solo contre l\'ordinateur, sans duel local.' },
    ],
    tips: ['Testez une combinaison courte avant d\'enchaîner des coups risqués.', 'Le déplacement latéral vaut souvent plus qu\'une attaque dans le vide.', 'Frappez avant que l\'adversaire ne se mette en garde.'],
  },
  'tenchu-2-birth-of-the-stealth-assassins-ps1-2000': {
    howToPlay: ['Accrochez-vous aux poutres et aux rebords avec le grappin.', 'Franchissez les rondes en silence ou cachez-vous dans l\'ombre.', 'Frappez par le dos pour éliminer une sentinelle sans bruit.', 'Quittez la zone avant qu\'une alarme ne se déclenche.'],
    faq: [
      { question: 'Qu\'apporte le deuxième épisode ?', answer: 'De nouvelles mécaniques, plusieurs itinéraires par mission et une histoire suivie avec deux ninjas.' },
      { question: 'Le bruit est-il évalué ?', answer: 'Oui : une course ou un combat attire les gardes et fait chuter la note de discrétion.' },
      { question: 'Faut-il se battre à l\'épée ?', answer: 'Parfois, mais un duel bruyant risque d\'alerter tout le secteur avant la fin de la mission.' },
    ],
    tips: ['Observez une ronde entière avant de vous engager dans la cour.', 'Les shurikens détournent l\'attention, mais ils font du bruit.', 'Visez la sortie de zone avant le combat : la mission finit plus vite.'],
  },
  'tetris-dx-gb-1998': {
    howToPlay: ['La croix directionnelle déplace le bloc, la touche A le fait tourner.', 'Une ligne entière se remplit, disparaît et rapporte des points.', 'Gardez le bas de l’écran dégagé pour laisser entrer les blocs.', 'Plus la pile monte, plus les blocs descendent vite.'],
    faq: [
      { question: 'Le jeu est-il disponible en français ?', answer: 'La version d’origine est en anglais, mais la page décrit les touches et les règles en français pour suivre la partie.' },
      { question: 'Peut-on sauvegarder la partie ?', answer: 'Cette version propose une sauvegarde, mais la progression dans le navigateur dépend des options du lecteur.' },
      { question: 'Jouable à plusieurs ?', answer: 'Non, c’est un jeu solo : un seul bloc tombe à l’écran et rien n’est prévu pour un deuxième joueur.' },
    ],
    tips: ['Videz d’abord la ligne du bas pour garder le terrain plat.', 'Le quadruple rapport vaut mieux qu’une pile haute, mais n’en abusez pas.', 'La cadence monte sans arrêt : sauvegardez entre deux parties.'],
  },
  'the-killing-blade-arcade-1998': {
    howToPlay: ['Choosez deux combattants pour former l’équipe avant le duel.', 'Frappez pour vider la jauge adverse, elle monte à chaque coup porté.', 'Changez de combattant avec le bouton dédié pour enchaîner un combo.', 'Quand la jauge est pleine, le super retire une grosse part de vie.'],
    faq: [
      { question: 'Comment fonctionne le changement de combattant ?', answer: 'Un bouton dédié fait entrer votre partenaire à la place du lutteur actif, même au milieu d’un combo.' },
      { question: 'Peut-on jouer à deux sur la même borne ?', answer: 'Oui, la borne accueille deux joueurs, chacun avec son équipe de deux combattants.' },
      { question: 'Comment se déclenchent les attaques spéciales ?', answer: 'Avec un quart de cercle sur le joystick suivi d’une pression sur un bouton d’attaque.' },
    ],
    tips: ['Changez de combattant quand l’adversaire bloque, pas quand il vous frappe.', 'Gardez la jauge pour le super, elle ne se remplit pas toute seule.', 'La portée de l’arme décide des échanges, approchez quand vous êtes prêt.'],
  },
  'the-king-of-fighters-2002-arcade-2002': {
    howToPlay: ['Choisissez trois combattants, la file décide qui entre en premier.', 'Les quatre boutons servent aux frappes et aux coups de pied.', 'La jauge s’emplit en attaquant puis paie les super coups.', 'Le Mode Max se déclenche avec les crates de jauge.'],
    faq: [
      { question: 'Qu’est-ce qui change par rapport aux épisodes précédents ?', answer: 'Le joueur d’appoint disparaît et le casting mêle des héros issus de plusieurs licences de l’éditeur.' },
      { question: 'Comment se joue le Mode Max ?', answer: 'En dépensant des crates de jauge, vos frappes deviennent plus puissantes pendant quelques secondes.' },
      { question: 'Peut-on s’affronter à deux sur la même borne ?', answer: 'Deux sur la même borne, chaque joueur choisit lui-même ses trois combattants.' },
    ],
    tips: ['N’investissez pas toute la jauge d’un coup, gardez une réserve pour le dernier duel.', 'Faire entrer le troisième membre tardivement peut décontenancer l’adversaire.', 'Le Mode Max rate vite si vous ne variez pas, alternez frappes et coups de pied.'],
  },
  'the-king-of-fighters-97-arcade-1997': {
    howToPlay: ['Composez votre trio ou prenez une équipe déjà formée.', 'Frappez puis reculez : la garde laisse passer certains coups.', 'Les coups spéciaux combinent une direction et un bouton d’attaque.', 'Jauge pleine, super coup assuré : gardez-la pour la fin du combat.'],
    faq: [
      { question: 'Que change le mode Extra ?', answer: 'La jauge de puissance s’y remplit à la main par une charge, et des rouleaux permettent de schiver.' },
      { question: 'Faut-il connaître l’histoire de la saga ?', answer: 'Non, les combats se jouent de la même façon, l’histoire Orochi n’est qu’un fond de décor.' },
      { question: 'Combien de combattants compte une équipe ?', answer: 'Trois, et ils se battent l’un après l’autre, jamais en même temps.' },
    ],
    tips: ['Commencez par un seul combattant, la palette change d’un lutteur à l’autre.', 'Dans l’Extra, une charge interrompue laisse l’adversé riposter.', 'Mémorisez un enchaînement court et sûr plutôt qu’une longue combinaison.'],
  },
  'the-king-of-fighters-98-arcade-1998': {
    howToPlay: ['Le mode exhibition ouvre toutes les équipes, sans filtre de scénario.', 'Le style choisi à la sélection décide du remplissage de la jauge.', 'Visez un enchaînement simple : frappe, coup de pied, puis super.', 'Adversaire qui garde ? Changez de lutteur pour modifier la portée.'],
    faq: [
      { question: 'Y a-t-il une histoire à suivre dans cette version ?', answer: 'Non, le mode exhibition juxtapose les lutteurs sans scénario relié à la saga.' },
      { question: 'Comment sont lancées les attaques spéciales ?', answer: 'Une direction au joystick suivie d’un bouton d’attaque, les supers exigent une jauge pleine.' },
      { question: 'Le nombre de duellistes change-t-il par rapport à l’épisode précédent ?', answer: 'Non, trois par équipe, les matchs se succèdent jusqu’au dernier membre encore debout.' },
    ],
    tips: ['Ne changez pas de style d’un combat à l’autre, apprenez d’abord celui que vous avez pris.', 'L’autre style marche tout aussi bien, mais sa jauge se charge à la main.', 'Repérez les garde-bloques de l’adversaire pour miser vos attaques rapides.'],
  },
  'the-legend-of-sword-and-saber-arcade-2003': {
    howToPlay: ['Choisissez un des quatre combattants, chaque style a ses attaques.', 'Enchaînez frappes et coups de pied sur un groupe pour le faire tomber.', 'Ramassez les armes au sol, elles augmentent la portée des coups.', 'Déclenchez le super pour balayer l’écran quand la jauge est pleine.'],
    faq: [
      { question: 'Peut-on jouer en coopération sur la même borne ?', answer: 'Oui, deux joueurs partagent l’écran et coordonnent leurs attaques combinées.' },
      { question: 'Que faut-il faire dans un niveau ?', answer: 'Nettoyer chaque palier d’ennemis jusqu’au boss final, en apprenant ses attaques au passage.' },
      { question: 'Les armes se gardent-elles longtemps ?', answer: 'Elles durent le temps du palier et disparaissent au changement de scène.' },
    ],
    tips: ['Frappez un ennemi avec un autre pour le projeter, cela fait tomber les groupes.', 'Gardez la jauge de super pour les boss, l’écran se remplit vite.', 'Restez en mouvement, les ennemis vous encerclent vite si vous stationnez.'],
  },
  'the-legend-of-the-condor-heroes-ps1-2000': {
    howToPlay: ['Chaque décor précalculé cache un personnage à interroger.', 'Au tour par tour, choisissez une attaque qui bat le type adverse.', 'Gardez du qi en réserve pour les techniques apprises plus tard.', 'Les dialogues signalent les maîtres qui enseignent de nouveaux arts.'],
    faq: [
      { question: 'Faut-il connaître le roman pour suivre l’histoire ?', answer: 'Non, chaque scène explique la situation, mais la lecture donne le sens des conflits.' },
      { question: 'Comment se gagnent les combats ?', answer: 'Chaque attaque bat un type et en perd un autre, le bon choix contre l’adversaire fait la différence.' },
      { question: 'Le jeu enregistre-t-il votre avancement ?', answer: 'Le jeu enregistre l’avancement à la fin de certaines scènes, pas à chaque pas.' },
    ],
    tips: ['Le qi se régénère lentement, un coup porté sur le bon type coûte moins.', 'Améliorez les techniques de base avant d’affronter un maître.', 'Retenez les indications des dialogues, chacune révèle une option de combat.'],
  },
  'the-legend-of-zelda-majora-s-mask-n64-2000': {
    howToPlay: ['Lancez un cycle de trois jours et notez ce qui doit être accompli.', 'Chantez sur l’ocarine pour ralentir ou accélérer l’heure qui s’écoule.', 'Portez le masque choisi pour grimper, nager ou franchir un mur.', 'Videz les donjons et rapportez les objets avant la fin du cycle.'],
    faq: [
      { question: 'Que se passe-t-il quand les trois jours sont écoulés ?', answer: 'Le cycle repart de zéro, mais les masques, les objets clés et les mélodies restent acquis.' },
      { question: 'Comment avance-t-on vite ?', answer: 'Un morceau joué à l’ocarine fait avancer l’horloge d’un coup, une mélodie lente apaise les ennemis.' },
      { question: 'Peut-on revenir en arrière quand la partie est bloquée ?', answer: 'Oui, l’écran de fin du cycle propose de relancer une nouvelle série de trois jours.' },
    ],
    tips: ['Un cycle de trois jours passe vite, préparez la suite au village avant de partir.', 'Rejouez les mélodies apprises, l’ocarine ouvre des raccourcis dans le monde.', 'Les boss de donjon demandent un masque précis, essayez chaque forme.'],
  },
  'the-legend-of-zelda-ocarina-of-time-n64-1998': {
    howToPlay: ['Ramassez l’épée et le bouclier dans la forêt Kokiri.', 'Visez un ennemi avec la touche de visée pour placer Link face à lui.', 'Entrez dans un donjon et résolvez l’énigme de la porte.', 'Basculez d’âge devant une porte marquée, le passage s’ouvre.'],
    faq: [
      { question: 'Pourquoi l’âge de Link change-t-il ?', answer: 'Certains passages n’existent que pour l’enfant ou que pour l’adulte, la Triforce en décide.' },
      { question: 'À quoi servent les mélodies de l’ocarina ?', answer: 'Elles déplacent le décor, transportent Link ou ouvrent des chemins cachés.' },
      { question: 'Combien de donjons faut-il terminer ?', answer: 'Huit donjons mènent aux grands boss, tous ne sont pas accessibles tout de suite.' },
    ],
    tips: ['Les petites clés se trouvent dans le donjon, lisez les énigmes des portes.', 'Gardez la bombe pour les murs marqués d’une étoile.', 'La lunette révèle des cibles lointaines, visez avant de tirer.'],
  },
  'the-legend-of-zelda-the-minish-cap-gba-2004': {
    howToPlay: ['Rétrécissez-vous avec la Bonnette pour passer sous les obstacles.', 'Ramassez les Kinstones et rapportez-les aux villageois concernés.', 'Frappez à l\'épée, puis utilisez la Boue du vent dans les donjons.', 'Attaquez au bond sur les ennemis et ouvrez les coffres.'],
    faq: [
      { question: 'Peut-on y jouer sur mobile ?', answer: 'La version navigateur fait tourner l\'émulateur de Game Boy Advance, donc sur téléphone comme sur ordinateur, sans installation.' },
      { question: 'Que faut-il faire en premier ?', answer: 'Explorez le village d\'Hyrule, parlez à ses habitants et fusesz les Kinstones pour révéler des secrets.' },
      { question: 'Les donjons sont-ils difficiles ?', answer: 'La difficulté reste modérée : les énigmes demandent de l\'observation, les combats de l\'esquive.' },
    ],
    tips: ['Ramassez les Kinstones tôt : ils ouvrent des dialogues et des secrets.', 'Réservez la Bonnette pour les passages minuscules plutôt que pour les combats.', 'Enchaînez vos frappes : l\'épée se défend très bien contre les petits ennemis.'],
  },
  'theme-hospital-dos-1997': {
    howToPlay: ['Tracez les couloirs : une salle mal placée bloque tout le parcours.', 'Posez le cabinet du généraliste, la pharmacie et une chambre.', 'Embauchez puis affectez un médecin et une infirmière à vos salles.', 'Envoyez les malades à la pharmacie avant de les orienter vers un lit.'],
    faq: [
      { question: 'Pourquoi les patients font-ils la queue ?', answer: 'Une salle manquante ou un employé mal affecté bloque le trajet : chaque étape du parcours a besoin de personnel.' },
      { question: 'Comment se joue la construction ?', answer: 'Vous dessinez les pièces et placez le mobilier à la souris, puis vous lancez la simulation en accéléré pour observer le résultat.' },
      { question: 'Faut-il télécharger le jeu ?', answer: 'Non, la version navigateur s\'ouvre dans la page, sans téléchargement ni configuration particulière.' },
    ],
    tips: ['Une file qui grossit signale une salle sous-dimensionnée, pas un manque de patients.', 'N\'embauchez pas avant d\'en avoir besoin : les salaires pèsent sur la trésorerie.', 'Gardez les couloirs propres : la saleté ralentit tout l\'hôpital.'],
  },
  'three-wonders-arcade-1991': {
    howToPlay: ['Joystick pour monter, bouton pour tirer et sauter en plates-formes.', 'Dans le tireur vertical, visez vers le haut et restez mobile.', 'Dans le puzzle de blocs, poussez les caisses pour ouvrir un chemin.', 'Terminez chaque section en fracassant le boss qui la clôt.'],
    faq: [
      { question: 'Faut-il payer un crédit ?', answer: 'Oui, la borne réclame un crédit avant d\'afficher le menu de sélection des trois jeux.' },
      { question: 'Peut-on jouer à plusieurs ?', answer: 'Deux joueurs s\'affrontent en alternant sur le tireur, tandis que le jeu de blocs se joue en solo.' },
      { question: 'Quel des trois jeux est le plus simple ?', answer: 'Le puzzle de blocs demande de la réflexion mais aucune dextérité, ce qui en fait l\'entrée la plus facile.' },
    ],
    tips: ['Dans le tireur vertical, esquiver vaut mieux que tirer : la place est comptée.', 'Repérez le rythme des ennemis avant de foncer, les projectiles partent par vagues.', 'Dans le jeu de blocs, vérifiez toujours le passage avant de pousser une caisse.'],
  },
  'tom-and-jerry-in-house-trap-ps1-2000': {
    howToPlay: ['Ramassez les morceaux de fromage posés sur les meubles.', 'Poussez Tom dans le piège le plus proche pour bloquer sa poursuite.', 'Changez de personnage pour Nibbles ou Tuffy et leurs capacités.', 'Grimpez sur les tables et les étagères pour atteindre les sorties.'],
    faq: [
      { question: 'Faut-il tout ramasser dans une pièce ?', answer: 'Oui, il faut collecter tous les objets demandés avant d\'atteindre la sortie de la pièce.' },
      { question: 'Comment se joue au clavier ?', answer: 'Sur la version navigateur, les déplacements passent par les flèches et l\'action par la touche Espace.' },
      { question: 'Comment débloque-t-on un personnage ?', answer: 'Nibbles et Tuffy arrivent au fil des niveaux et se choisissent dans le menu du jeu.' },
    ],
    tips: ['Les pièges ne servent qu\'une fois : préparez le parcours avant de foncer.', 'Restez en hauteur, le chat vous repère moins facilement au sol.', 'Chaque personnage résout un obstacle précis, changez-en dès que ça bloque.'],
  },
  'vice-city-html5-2002': {
    howToPlay: ['Flèches pour diriger, W accélère, S freine, Espace bloque les roues.', 'Approchez d\'un marqueur rose pour déclencher la mission au volant.', 'Entrez dans une voiture de police et échappez-vous pour rester libre.', 'Ramassez les bonus de vie dispersés dans les quartiers de la ville.'],
    faq: [
      { question: 'Faut-il installer quelque chose ?', answer: 'Non, le moteur WebAssembly se charge dans la page et les fichiers arrivent au fil de la partie.' },
      { question: 'Peut-on reprendre une sauvegarde ?', answer: 'Oui, le gestionnaire intégré accepte les fichiers .b venus d\'un PC ou d\'une PlayStation 2.' },
      { question: 'Est-ce jouable sur mobile ?', answer: 'Des commandes tactiles sont prévues sur téléphone, le clavier et la souris restent sinon l\'option la plus confortable.' },
    ],
    tips: ['Le brouillard cache les avenues, freinez dans les virages serrés du centre.', 'Repérez le repère rose avant de partir, une mission manquée coûte cher.', 'Restez sur les routes, les pelouses et les ruelles ralentissent la voiture.'],
  },
  'warriors-of-fate-ii-arcade-1992': {
    howToPlay: ['Frappez en combo avec le bouton d\'attaque, le second lance le spécial.', 'Sautez puis frappez au sol pour finir un ennemi à terre.', 'Ramassez la nourriture au sol pour récupérer des points de vie.', 'Encercé, l\'attaque spéciale nettoie la foule, mais coûte de la vie.'],
    faq: [
      { question: 'Combien de combattants propose le jeu ?', answer: 'Cinq personnages au choix, avec des armes et des coups spéciaux différents pour chacun.' },
      { question: 'Deux joueurs peuvent-ils s\'allier ?', answer: 'Oui, le mode coopératif à deux permet de se relayer et de combiner les attaques.' },
      { question: 'Comment venir à bout d\'un boss ?', answer: 'Observez ses enchaînements, puis frappez dans la fenêtre qui suit sa charge.' },
    ],
    tips: ['Frappez les ennemis tombés au sol, ils ne se relèvent pas tout de suite.', 'Les armes ramassées s\'épuisent, gardez-les pour les plus coriaces.', 'Repérez les à-coups des gardes, un bon timing évite les dégâts.'],
  },
  'warriors-of-fate-ii-sanjiansheng-arcade-1993': {
    howToPlay: ['Attaquez avec le bouton de poing, les combos partent par répétition.', 'Ramassez la nourriture au sol pour remonter votre jauge de vie.', 'Alternez attaque au sol et saut pour passer au-dessus des gardes.', 'Moins d\'ennemis : avancez calmement et nettoyez chaque salon.'],
    faq: [
      { question: 'En quoi cette version est-elle plus simple ?', answer: 'Elle compte moins d\'adversaires par vague et des coups qui infligent moins de dégâts.' },
      { question: 'Les cinq combattants sont-ils toujours là ?', answer: 'Oui, les cinq personnages et leurs techniques restent disponibles comme sur la borne de Capcom.' },
      { question: 'Est-ce jouable directement en ligne ?', answer: 'La version navigateur se lance dans la page, sans téléchargement ni réglage particulier.' },
    ],
    tips: ['Profitez de la faiblesse des ennemis, frappez après chaque esquive.', 'N\'épuisez pas vos coups spéciaux sur une vague déjà abattue.', 'La vie récupère plus vite ici, les morts brutales sont moins fréquentes.'],
  },
  'winning-eleven-4-ps1-1999': {
    howToPlay: ['Déplacez le joueur avec la croix directionnelle et sprintez avec R2.', 'X sert de passe, triangle de tir et circle de tacle.', 'Utilisez le passe en profondeur pour casser la ligne de défense.', 'Tirez de l\'extérieur de la surface pour placer le ballon dans le but.'],
    faq: [
      { question: 'Comment s\'organise la défense ?', answer: 'Positionnez vos joueurs, fermez les lignes de passe et sortez la touche de tacle au bon moment.' },
      { question: 'Les coups francs sont-ils jouables ?', answer: 'Oui, coups francs et corners se centrent à la main, il faut viser le bon joueur.' },
      { question: 'On ne contrôle qu\'un joueur à la fois ?', answer: 'Oui, vous dirigez un joueur et l\'équipe se place toute seule autour de lui.' },
    ],
    tips: ['Le une-deux dans la surface crée plus d\'occasions qu\'un tir lointain.', 'Après une passe, prenez aussitôt le joueur qui part en profondeur.', 'Comptez sur les corners quand le score est resté serré.'],
  },
  'worms-armageddon-n64-1999': {
    howToPlay: ['Déplacez le ver sélectionné avec les touches directionnelles.', 'Choisissez une arme, réglez l’angle et la puissance du tir.', 'Tenez compte du vent avant de valider la trajectoire.', 'Éliminez toute l’équipe adverse avant la fin du temps imparti.'],
    faq: [
      { question: 'Le vent influence-t-il vraiment le point d’impact ?', answer: 'Oui. Il pousse la trajectoire des projectiles en cours de route, ce qui rend chaque tir différent du précédent.' },
      { question: 'Combien de joueurs peuvent s’affronter ?', answer: 'Le mode principal oppose deux équipes de vers sur la même console, sans écran partagé.' },
      { question: 'La progression est-elle sauvegardée ?', answer: 'Une manche se joue d’un bout à l’autre ; rien n’est conservé d’une session à l’autre.' },
    ],
    tips: ['Le vent change d’un tour à l’autre : relisez l’indicateur avant chaque tir.', 'Une grenade glissée sous les pieds de l’ennemi vaut mieux qu’un tir en cloche.', 'Restez sur un point haut, vos vers y subissent moins de dégâts.'],
  },
  'xian-jian-qi-xia-zhuan-gba-2001': {
    howToPlay: ['Parlez aux habitants des villages avec le bouton de dialogue.', 'Entrez dans les donjons et affrontez les monstres au tour par tour.', 'Choisissez entre attaque, sort et objet avant chaque action de combat.', 'Ramassez les cristaux et l’équipement pour renforcer votre héros.'],
    faq: [
      { question: 'Ce portage est-il officiel ?', answer: 'Non. C’est une adaptation non officielle réalisée par des fans à partir de la version PC de 1995.' },
      { question: 'Le jeu est-il traduit en français ?', answer: 'L’interface reste en chinois : les dialogues demandent un peu de vocabulaire de jeu de rôle.' },
      { question: 'Combien de chapitres contient l’adaptation ?', answer: 'Le contenu de 1995 est réparti en trois volumes, comme dans la version d’origine.' },
    ],
    tips: ['Les boss de fin de chapitre résistent aux armes : usez de la magie.', 'Revenez au village avant une mission pour vous soigner et faire des provisions.', 'Économisez l’or pour les marchands plutôt que de le dépenser en combat.'],
  },
  'xiangqi-traveler-html5-2026': {
    howToPlay: ['Lancez les dés pour avancer sur la carte et choisir votre route.', 'Posez une pièce en respectant le déplacement de son type.', 'Réclamez le contrôle de la pièce adverse qui menace votre général.', 'Déclenchez vos tactiques avant que l’adversaire ne reprenne la main.'],
    faq: [
      { question: 'Le sort des pièces est-il aléatoire ?', answer: 'Non sur le damier, où chaque coup se calcule ; le hasard intervient dans la carte et les ruses tirées.' },
      { question: 'Ce jeu d\'échecs chinois accueille-t-il plusieurs joueurs ?', answer: 'C’est une expérience solo, jouable hors ligne, avec une IA de cinq niveaux et un mode libre.' },
      { question: 'La progression est-elle conservée ?', answer: 'Le voyage enregistre automatiquement votre avancée, mais chaque nouvelle route relance la partie.' },
    ],
    tips: ['Chaque lancer de dés coûte de l’énergie : n’en gaspillez pas en début de carte.', 'Les tactiques rares réécrivent les règles, gardez-les pour les fins difficiles.', 'Mieux vaut menacer le général adverse que d’aligner des pièces déjà prises.'],
  },
  'xuan-yuan-sword-dos-1990': {
    howToPlay: ['Marchez sur la carte et entrez dans les villages pour avancer.', 'Parlez aux habitants pour obtenir des indices et des quêtes.', 'Choisissez attaque, magie ou objet au combat, à chaque tour.', 'Résolvez les énigmes des tombeaux pour débloquer les passages.'],
    faq: [
      { question: 'Les dialogues sont-ils en français ?', answer: 'Non, les textes restent en chinois, ce qui demande de connaître un peu la langue.' },
      { question: 'Comment s\'enchaînent les combats au fil de l\'aventure ?', answer: 'C’est un duel au tour par tour : vous choisissez une action, l’ennemi riposte, puis les tours s’enchaînent.' },
      { question: 'Faut-il une configuration particulière ?', answer: 'Il tourne dans le navigateur sur un ordinateur de bureau ; aucune installation ni manette n’est requise.' },
    ],
    tips: ['Les potions sont comptées : ménagez-les pendant les explorations.', 'Frappez les monstres groupés à la magie pour gagner du temps.', 'Repassez en ville pour acheter de l’équipement avant d’affronter un boss.'],
  },
  'xuan-yuan-sword-ii-dos-1994': {
    howToPlay: ['Discutez avec les villageois pour comprendre la mission du chapitre.', 'Traversez les donjons et résolvez les mécanismes qui bloquent.', 'Alternez attaques, sorts et objets pendant les combats successifs.', 'Récupérez de nouvelles armes et des sortilèges dans les tombeaux.'],
    faq: [
      { question: 'Le jeu reprend-il l’épisode précédent ?', answer: 'Oui, un prologue raconte brièvement les événements du premier volet avant la quête de He Ran.' },
      { question: 'Peut-on enregistrer sa progression dans ce jeu ?', answer: 'Le jeu enregistre votre avancement à certains points du parcours, mais pas après chaque action.' },
      { question: 'Le combat est-il au tour par tour ?', answer: 'Oui, chaque attaquant joue son tour et les points de vie comme de magie pèsent beaucoup.' },
    ],
    tips: ['Gardez vos sorts puissants pour les boss : les monstres ordinaires cèdent à l’épée.', 'Les coffres des donjons contiennent l’équipement qui fait vraiment avancer.', 'Avant un donjon, préparez au moins un sort de soin et quelques potions.'],
  },
  'yan-loong-story-flash-2008': {
    howToPlay: ['Déplacez-vous avec les flèches et sautez avec la touche Z.', 'Frappez à l’épée avec Z et récuperez les orbes rouges au passage.', 'Déclenchez l’esprit du dragon de feu pour lancer un projectile.', 'Enchaînez les coups sans subir de dégâts pour gonfler le score.'],
    faq: [
      { question: 'Quelles touches sont utilisées ?', answer: 'Les flèches pour vous déplacer et Z pour frapper ; le jeu se joue au clavier.' },
      { question: 'Existe-t-il un système de combos ?', answer: 'Oui, enchaîner des coups sans être touché augmente le score et les dégâts infligés.' },
      { question: 'Que faut-il atteindre pour valider un niveau ?', answer: 'Il faut éliminer tous les ennemis de la zone avant d’affronter le boss final.' },
    ],
    tips: ['Le vortex du dragon du vent nettoie l’écran : gardez-le pour les foules.', 'Étudiez le rythme des ennemis avant d’avancer, ils attaquent par vagues.', 'Ramassez les orbes rouges tôt, ils augmentent la puissance de l’arme.'],
  },
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009': {
    howToPlay: ['Déplacez le héros avec les flèches et sautez avec la touche Z.', 'Frappez avec X et enchaînez trois ou quatre coups pour un combo.', 'Ramassez les orbes rouges et bleues pour la vie et la jauge.', 'Chargez la jauge puis transformez-vous en dragon pour tout balayer.'],
    faq: [
      { question: 'Comment se déclenche la transformation ?', answer: 'Elle se déclenche quand la jauge spéciale, remplie par les orbes bleues et les combos, atteint son maximum.' },
      { question: 'Les commandes sont-elles simples ?', answer: 'Oui : les flèches déplacent le héros, Z fait sauter et X déclenche l’attaque.' },
      { question: 'Sauve-t-on sa progression ?', answer: 'Rien n’est conservé une fois le navigateur fermé ; la partie repart du premier niveau.' },
    ],
    tips: ['N’employez la forme de dragon que lorsque l’écran déborde d’ennemis.', 'Ramassez les orbes en restant sur les bords, loin des projectiles.', 'Bien placer ses sauts évite de retomber sur les pics de chaque niveau.'],
  },
  'yanlong-chuanshuo-2-shuang-long-flash-2009': {
    howToPlay: ['Déplacez le frère de gauche avec les touches directionnelles.', 'Attaquez au corps à corps et réservez la magie aux groupes d’ennemis.', 'Changez de frère à la volée avec la touche de sélection.', 'Ramassez potions et orbes de mana pour tenir jusqu’au boss.'],
    faq: [
      { question: 'Peut-on jouer à deux sur le même clavier ?', answer: 'Oui, chaque frère dispose de son propre jeu de touches, ce qui permet de jouer en local à deux.' },
      { question: 'Pourquoi changer de personnage ?', answer: 'Les deux frères n’ont pas les mêmes puissances : selon l’ennemi, l’un encaisse ou frappe bien mieux.' },
      { question: 'Comment se déroule la fin d’une zone ?', answer: 'Chaque zone se termine sur un duel contre un boss, dont les attaques suivent un motif régulier.' },
    ],
    tips: ['Changer de frère en pleine séquence casse le combo : terminez l’enchaînement d’abord.', 'Gardez du mana pour le boss, les petits ennemis se vident très vite.', 'Repérez le motif d’attaque du boss avant de lancer vos sorts.'],
  },
  'yanlong-chuanshuo-3-chifeng-flash-2010': {
    howToPlay: ['Déplacez le combattant avec les flèches gauche et droite.', 'Sautez avec la flèche vers le haut ou avec la touche Z.', 'Frappez à la touche X et enchaînez plusieurs coups au corps à corps.', 'Maintenez X pour charger une attaque de feu ou de vent.'],
    faq: [
      { question: 'Quels éléments le héros peut-il employer ?', answer: 'Deux : la flamme qui embrase un groupe serré et le vent qui repousse les projectiles. Le choix se fait pendant la charge.' },
      { question: 'Quelles touches sont utilisées au clavier ?', answer: 'Les flèches pour courir et sauter, Z pour le saut, X pour frapper et maintenir X pour charger la technique.' },
      { question: 'Le jeu accepte-t-il un second joueur ?', answer: 'Non, une seule personne joue à la fois. Le clavier suffit pour tous les déplacements et les attaques.' },
    ],
    tips: ['Réservez la charge pour les groupes serrés plutôt que pour un ennemi seul.', 'Le vent annule les tirs, la flamme brise les gardes fermées.', 'Regardez l\'ombre de l\'ennemi avant de sauter, elle annonce le coup.'],
  },
  'yanlong-chuanshuo-3-shuang-yan-flash-2009': {
    howToPlay: ['Bougez avec les flèches et changez de héros à la touche prévue.', 'Attaquez à l\'épée avec Z et sautez avec la flèche vers le haut.', 'Déclenchez la technique spéciale avec X, elle coûte de la magie.', 'Ramassez les bonus de vie, de magie et de puissance dans les niveaux.'],
    faq: [
      { question: 'Combien de personnages le joueur peut-il incarner ?', answer: 'Deux : le Dragon de Feu et le Dragon de Glace. Le passage de l\'un à l\'autre est possible à tout moment.' },
      { question: 'Que donnent les objets ramassés au sol ?', answer: 'Chaque objet augmente la vie, la réserve de magie ou la force de l\'épée, selon sa couleur.' },
      { question: 'Faut-il choisir un héros au début ?', answer: 'Non, le choix se refait pendant la partie et l\'on peut changer dès qu\'un ennemi résiste.' },
    ],
    tips: ['Changez de dragon selon l\'adversaire rencontré, pas par habitude.', 'Gardez un peu de magie en réserve pour le garde de fin de zone.', 'Les bonus tombent quand une vague est nettoyée, ne les ratez pas.'],
  },
  'yie-ar-kung-fu-nes-1985': {
    howToPlay: ['Marchez à gauche ou à droite avec le joystick, l\'arène est courte.', 'Joystick en haut pour sauter, en bas pour esquiver au sol.', 'Poussez le joystick en haut ou en bas pour choisir le coup.', 'Observez le rythme du maître adverse avant d\'engager le combat.'],
    faq: [
      { question: 'Comment la direction change-t-elle les attaques ?', answer: 'Le coup donné dépend de la direction appuyée au moment de frapper : en haut pour la tête, en bas pour les jambes.' },
      { question: 'Combien d\'adversaires le tournoi réunit-il ?', answer: 'Onze maîtres se succèdent, du premier qui est très lent aux derniers, rapides et difficiles à lire.' },
      { question: 'Deux joueurs peuvent-ils partager la même console ?', answer: 'Oui, deux joueurs peuvent s\'affronter sur le même écran, chacun avec sa propre manette.' },
    ],
    tips: ['Gardez vos distances : les maîtres rapides punissent une entrée trop pressée.', 'Alternez coups hauts et bas pour ne pas offrir un rythme unique.', 'Marquez des temps d\'arrêt avant d\'engager, le timing prime sur la force.'],
  },
}
