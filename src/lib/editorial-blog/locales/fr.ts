import type { EditorialPostCopy, EditorialUiCopy } from '../types'

export const frEditorialPosts: Record<string, EditorialPostCopy> = {
  'how-to-play-roms-in-browser': {
    title: 'Jouer à des ROM dans un navigateur : commandes, sauvegardes et compatibilité',
    excerpt: 'Découvrez comment fonctionnent les lecteurs de jeux rétro dans le navigateur, comment vérifier les commandes et les sauvegardes, et ce qu’il faut contrôler avant une longue session.',
    content: `Un lecteur de jeux rétro dans le navigateur peut exécuter un jeu compatible sans vous demander d’installer un émulateur de bureau séparé. La page web fournit l’interface du lecteur, tandis que le jeu chargé continue de respecter les commandes, le système de sauvegarde et les limites de sa plateforme d’origine. Avant de commencer, vérifiez la version exacte du jeu, le mapping des touches et les options de sauvegarde plutôt que de supposer que toutes les pages se comportent de la même façon.

Ce guide explique la procédure sans proposer de téléchargement de ROM. N’utilisez que les fichiers de jeux et les services que vous êtes légalement autorisé à utiliser. Les pages de jeux de POKOPIE indiquent l’entrée disponible dans le navigateur et les notes de version ; elles ne font pas fonctionner tous les accessoires, services en réseau ou fonctions de console d’origine dans un navigateur moderne.

## Choisir le jeu et la plateforme exacts

Commencez par la page de détail du jeu plutôt que par une fenêtre de lecteur générique. Lisez la plateforme indiquée, l’année de sortie, la langue et les notes de version. Un titre peut disposer d’éditions NES, SNES, Game Boy Advance, Nintendo 64, PlayStation ou arcade distinctes, avec des commandes, des niveaux et des systèmes de sauvegarde différents.

Ne supposez pas qu’un nom connu identifie la version exacte. Paperboy sur Nintendo 64 n’est pas le même build que le jeu arcade ou le jeu NES. Donkey Kong sur NES omet un écran de la version arcade complète. Une page de navigateur doit décrire l’édition chargée plutôt que de mélanger des informations issues de toutes les versions.

Utilisez les collections par plateforme de POKOPIE pour réduire la bibliothèque :

https://pokopie.com/fr/nes-games

https://pokopie.com/fr/snes-games

https://pokopie.com/fr/gba-games

https://pokopie.com/fr/n64-games

https://pokopie.com/fr/ps1-games

## Lancer le lecteur et lui donner le focus

Sélectionnez le bouton Play visible et attendez la fin du chargement du lecteur. Certaines pages ont un bouton de lancement sur la page de détail et un autre à l’intérieur du lecteur. Effectuez chaque étape visible une seule fois au lieu de cliquer sans arrêt pendant que les données du jeu se chargent.

Cliquez dans la zone de jeu avant d’utiliser le clavier. Si un champ de recherche, la barre d’adresse du navigateur ou la page environnante a le focus, les flèches et les lettres peuvent contrôler la page au lieu du jeu. Ouvrez le menu des commandes du lecteur et identifiez les directions, la confirmation, l’annulation, Start, Select et les éventuels boutons d’épaule ou boutons de crédit arcade.

Le mapping clavier varie selon le lecteur et la plateforme. Un exemple courant sur certaines versions POKOPIE vérifiées est W/A/S/D pour les directions, K pour le bouton A d’origine, J pour B et Enter pour Start, mais ce n’est pas une disposition universelle. Les jeux de combat, les jeux Nintendo 64 et les casse-têtes natifs du navigateur peuvent utiliser d’autres mappings.

## Tester les commandes avant une longue session

Utilisez l’écran de titre ou une zone d’ouverture sûre pour tester une action à la fois. Confirmez le déplacement, l’action principale, l’annulation et la pause. Pour un jeu de combat, identifiez tous les boutons d’attaque. Pour un jeu arcade, vérifiez s’il faut une entrée de crédit avant Start. Pour un jeu Nintendo DS, vérifiez comment le lecteur affiche les deux écrans et expose la saisie tactile.

Si une manette moderne est connectée, vérifiez le port de manette sélectionné et l’attribution au Joueur 1. La simple détection par le navigateur ne prouve pas que le bon joueur ni chaque bouton est correctement mappé. Testez le déplacement et une action avant de vous fier à la manette.

Les commandes tactiles dépendent du lecteur. Une superposition à l’écran sur téléphone peut omettre les boutons d’une manette d’origine, et certains jeux amont limitent explicitement l’usage sur téléphone. Changer la langue du site ne supprime pas une limitation imposée par l’appareil au lecteur chargé.

## Comprendre les sauvegardes, les états de sauvegarde et le stockage du navigateur

Une sauvegarde intégrée au jeu est créée par le menu du jeu lui-même. Un état de sauvegarde capture l’état courant de la machine émulée. Ce sont deux choses différentes, et l’une ne garantit pas la disponibilité de l’autre.

Après avoir un peu progressé, créez une sauvegarde de test avec la méthode fournie par la page. Rechargez-la avant de vous engager dans une longue session. Si le lecteur propose l’export ou le téléchargement des données de sauvegarde, conservez une copie de secours avant de vider les données du navigateur, de changer de profil ou de changer d’appareil.

Le stockage du navigateur peut être lié au domaine et au profil actuels. La navigation privée, le nettoyage du stockage et les réglages de confidentialité du navigateur peuvent supprimer ou isoler votre progression. Ne videz pas les données du site en première réaction face à un problème de chargement.

Lisez le guide dédié aux sauvegardes :

https://pokopie.com/fr/guides/how-browser-game-saves-work

## Résoudre les écrans noirs, le son manquant et les touches inertes

Un écran noir peut signifier que le lecteur charge encore, qu’il attend Start, qu’il est bloqué sur un appareil non pris en charge ou qu’il n’arrive pas à récupérer une ressource du jeu. Attendez l’étape de chargement visible, puis comparez avec un plus petit jeu pour déterminer si le problème concerne un seul titre ou toute la connexion.

Pour le son manquant, interagissez d’abord avec le lecteur. Les navigateurs modernes peuvent retarder l’audio jusqu’à un geste de l’utilisateur. Vérifiez ensuite le volume du lecteur, l’onglet du navigateur en sourdine, la sortie du système d’exploitation et l’appareil Bluetooth connecté.

Pour les touches inertes, cliquez sur le lecteur, rouvrez son mapping des commandes et assurez-vous qu’aucun autre champ de saisie n’a le focus. Ne rechargez qu’après avoir protégé les données de sauvegarde. Si la panne persiste, notez l’URL du jeu, le navigateur, l’appareil et le message affiché.

Utilisez le guide de dépannage :

https://pokopie.com/fr/blog/browser-game-black-screen-no-sound-controls-fix

## Savoir quelles fonctions d’origine peuvent ne pas fonctionner

Le jeu dans le navigateur ne reproduit pas automatiquement les accessoires matériels d’origine ni les services en réseau abandonnés. Le Pokéwalker de Pokémon HeartGold utilisait la communication infrarouge avec une Nintendo DS Game Card physique. Nintendo Wi-Fi Connection pour les logiciels Nintendo DS a été abandonné en 2014. Ces fonctions ne doivent pas être annoncées comme disponibles au seul motif que le jeu principal démarre.

La même prudence s’applique aux pistolets lumineux, aux microphones, aux câbles de liaison, aux cartes mémoire, aux ports de jeu local et aux commandes analogiques. La page de détail doit indiquer les limites connues ; sinon, testez la fonction requise avant d’investir du temps dans le jeu.

## La liste de vérification rapide pour jouer dans le navigateur

1. Confirmez le titre, la plateforme, la langue et la version du jeu.
2. Ouvrez le lecteur et attendez la fin du chargement.
3. Donnez le focus à la zone de jeu et inspectez les commandes actuelles.
4. Testez le déplacement, les actions, Start et la pause.
5. Vérifiez les fonctions propres à l’appareil : tactile, entrée analogique ou deux écrans.
6. Créez une petite sauvegarde de test et rechargez-la.
7. Conservez un export ou une copie de secours si le lecteur le permet.
8. Considérez les fonctions réseau et les accessoires d’origine comme non pris en charge tant qu’ils ne sont pas vérifiés.

## Références techniques

MDN explique comment IndexedDB fournit un stockage persistant dans le navigateur pour les applications web :

https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API

La politique de lecture automatique de Chrome explique pourquoi l’audio peut attendre une interaction de l’utilisateur :

https://developer.chrome.com/blog/autoplay

EmulatorJS documente le mapping des commandes pour les lecteurs qui utilisent EmulatorJS :

https://emulatorjs.org/docs4devs/control-mapping/`,
  },
  'murdoku-beginner-solving-guide': {
    title: 'Résoudre Murdoku : le guide de déduction pour les débutants',
    excerpt: 'Apprenez Murdoku avec un exemple original résolu : notez les candidats, éliminez lignes et colonnes, interprétez les indices « à côté » et identifyez la personne restée seule avec la victime.',
    content: `Murdoku vous demande de reconstituer une scène de crime, pas de remplir une grille de chiffres. Placez chaque personne d’après les indices, en gardant chaque personne sur une ligne et une colonne différentes. Une fois la disposition valide, identifiez la personne qui s’est retrouvée seule avec la victime dans la même zone. Commencez par un placement certain et utilisez-le pour éliminer des possibilités ailleurs.

Ce guide utilise un exemple inventé et non la solution d’une affaire officielle. Pour les règles d’origine, consultez la devinette imprimable Courtroom de Manuel Garand. Les définitions ci-dessous suivent cette affaire ; lisez toujours la légende de la devinette que vous ouvrez réellement.

## Lire la scène avant de placer qui que ce soit

Cherchez la victime, les zones nommées, le mobilier et la légende de la scène. Une zone est une partie délimitée de la scène ; ce n’est pas forcément toute une ligne ou toute une colonne. Un indice indiquant qu’une personne se trouve dans une pièce la limite à cette zone, mais peut laisser plusieurs cases possibles.

Ne supposez pas que chaque case de mobilier est bloquée. La légende de Courtroom distingue les espaces occupables, y compris les chaises et la moquette, des objets non occupables comme les tables et les plantes. Consultez la légende de la scène courante plutôt que d’appliquer une règle générale à tous les objets.

## Suivre un exemple original d’élimination

Imaginez une scène inventée de cinq sur cinq. Casey a deux candidats : ligne 2, colonne 2 et ligne 2, colonne 5. Un indice certain place Rin en ligne 4, colonne 2. Rin occupe la colonne 2, Casey ne peut donc pas l’utiliser et doit se placer en ligne 2, colonne 5.

Les candidats de Nori sont ligne 1, colonne 5 et ligne 1, colonne 3. Casey occupe maintenant la colonne 5, ce qui laisse Nori en ligne 1, colonne 3. Les candidats d’Owen sont ligne 1, colonne 4 et ligne 3, colonne 4. Comme Nori occupe la ligne 1, Owen doit se placer en ligne 3, colonne 4. Un indice confirmé a produit une chaîne de trois déductions.

Pour cet exemple uniquement, la victime est en ligne 5, colonne 1, et la zone Studio couvre les deux lignes du bas. Rin, en ligne 4, colonne 2, est la seule autre personne dans cette zone : Casey, Nori et Owen sont tous dans les trois lignes du haut. Rin est donc le meurtrier de cet exemple. Vérifiez que les cinq personnes, victime comprise, occupent des lignes et des colonnes différentes avant d’accepter la conclusion.

Ces noms, ces candidats et la disposition du Studio sont fictifs : ce n’est pas la solution secrète d’une devinette publiée. Si la position initiale de Rin n’était qu’une note provisoire, les placements suivants seraient eux aussi provisoires. Une chaîne de déductions a besoin d’un fait de départ confirmé.

## Séparer les notes des positions confirmées

Notez toutes les cases qu’une personne pourrait occuper jusqu’à ce que les indices n’en laissent qu’une. Dans la version intégrée pour ordinateur vérifiée précédemment sur POKOPIE, un clic court note un candidat et un appui long confirme un placement après avoir sélectionné une personne. Suivez le tutoriel du jeu en cours si les commandes diffèrent, et utilisez Undo pour annuler une action accidentelle.

Avant de confirmer une case, posez-vous la question : respecte-t-elle l’indice de la personne, se trouve-t-elle dans une ligne et une colonne libres, et la légende autorise-t-elle quelqu’un à s’y tenir ? Une case qui ne réussit qu’un seul de ces contrôles reste un candidat.

## Interpréter « à côté » sans ajouter de cases en diagonale

Dans les règles officielles de Courtroom, « à côté » signifie immédiatement à gauche, à droite, au-dessus ou en dessous d’un objet, à l’intérieur de la même zone. Une case en diagonale ne compte pas. Une case située au-delà d’une limite de zone ne compte pas non plus au seul motif qu’elle touche l’objet.

Pour une plante voisine d’une limite, listez d’abord les cases adjacentes orthogonales. Retirez celles qui sont hors de la zone concernée, celles bloquées par la légende et celles qui se trouvent dans des lignes ou colonnes occupées. Cela combine l’indice spatial avec la règle globale de placement.

## Identifier le meurtrier après avoir vérifié la disposition

La question finale concerne la zone de la victime. Trouvez la personne qui partage cette zone avec la victime et avec personne d’autre. Ne choisissez pas la personne la plus proche sur la grille et ne vous arrêtez pas après un indice à l’air suspect. Revérifiez chaque placement avant de soumettre votre conclusion.

Si vous bloquez, revenez au dernier fait confirmé et examinez les notes qui en dépendaient. Les erreurs courantes consistent à prendre une note pour un fait, à laisser deux personnes dans une même colonne, à compter les diagonales comme « à côté » ou à négliger une limite de zone.

## Ouvrir une affaire et vérifier la prise en charge de l’appareil

La page de détail POKOPIE inclut une carte de démarrage rapide et l’entrée de jeu dans le navigateur. La version intégrée est prévue pour les ordinateurs. Si elle refuse un téléphone, utilisez le lien vers le site officiel figurant sur la page de détail plutôt que de changer sans arrêt la langue du site.

Jouez à Murdoku et lisez les commandes :

https://pokopie.com/fr/games/murdoku-html5-2026

## Sources et lectures complémentaires

Devinette officielle Courtroom et légende des règles :

https://murdoku.com/pdf/the-courtroom-bw.pdf

Murdoku de Manuel Garand, avec des affaires gratuites en ligne et imprimables :

https://murdoku.com/?lang=en`,
  },
  'browser-game-black-screen-no-sound-controls-fix': {
    title: 'Un jeu dans le navigateur ne fonctionne pas ? Corrigez l’écran noir, le son et les commandes',
    excerpt: 'Dépannez les jeux de navigateur étape par étape : distinguez le chargement d’un écran figé, restaurez l’audio, donnez le focus au clavier et protégez les sauvegardes avant de réinitialiser.',
    content: `Quand un jeu dans le navigateur cesse de répondre, identifiez d’abord ce qui échoue : la page, le lecteur, le chargement du jeu, l’audio ou les entrées. Commencez par des vérifications réversibles. Recharger ou supprimer les données du site trop tôt peut faire perdre votre progression et compliquer le diagnostic.

Voici une séquence de dépannage, pas l’affirmation que tous les navigateurs ou tous les jeux ont été testés. Les vérifications précédentes de Pokémon Emerald sur POKOPIE ont atteint l’introduction avec le clavier sur ordinateur et la saisie tactile sur mobile ; ce résultat limité ne vaut pas validation de chaque titre, manette ou mode multijoueur.

## Un écran noir n’est pas toujours un jeu en échec

Vérifiez si vous avez réellement lancé le lecteur. Certaines entrées affichent Play Now sur la page de détail et une autre commande de démarrage dans le lecteur intégré. Effectuez ces étapes visibles une seule fois, puis attendez un indicateur de progression ou un écran-titre.

Si le lecteur transfère encore les données du jeu, laissez-le terminer avant de cliquer Start en boucle. Une page de détail qui se charge correctement ne prouve que la page est accessible ; le jeu intégré peut dépendre d’un autre hôte ou d’un téléchargement plus lourd. Comparez avec un autre petit titre pour déterminer si la panne concerne un jeu ou toute la connexion.

Si la page chargée indique explicitement que l’appareil n’est pas pris en charge, arrêtez de réessayer la même version intégrée. La page de détail de Murdoku, par exemple, propose un lien vers le site officiel pour les visiteurs sur téléphone quand l’entrée intégrée amont est réservée aux ordinateurs. Un navigateur mobile qui fonctionne ne prime pas sur la restriction d’appareil du lecteur.

## Le jeu fonctionne mais il n’y a pas de son

Cliquez ou touchez la commande de démarrage ou de jeu du jeu lui-même. La politique de lecture automatique de Chrome peut suspendre l’audio jusqu’à une interaction avec la page. Vérifiez ensuite le volume du lecteur, l’état muet de l’onglet du navigateur et la sortie sélectionnée sur votre appareil. Un casque Bluetooth peut envoyer le son vers une sortie inattendue.

Si le son disparaît après qu’un onglet est passé en arrière-plan, remettez l’onglet au premier plan et utilisez la commande de reprise du jeu ou du lecteur si elle existe. Ne modifiez pas des options expérimentales du navigateur pour forcer la lecture automatique. Une interaction délibérée et les réglages habituels du son sont les premières vérifications appropriées.

## Les commandes clavier ne font rien ou font défiler la page

Cliquez dans le lecteur avant d’appuyer sur les touches. Si une barre de recherche ou la barre d’adresse du navigateur a le focus, la même frappe peut taper du texte ou faire défiler la page environnante au lieu d’atteindre le jeu. Ouvrez le menu des commandes du lecteur et lisez le mapping pour la plateforme réelle du jeu.

Sur la version de Pokémon Emerald vérifiée précédemment, W/A/S/D étaient les directions, K était A, J était B et Enter était Start. Ce sont des exemples de liaisons pour cette version, pas une disposition POKOPIE universelle. Un jeu de combat, un jeu N64 ou un casse-tête natif du navigateur peuvent utiliser d’autres commandes.

Pour les commandes tactiles, testez un déplacement dans un menu et une action de confirmation avant une longue session. Si un simple toucher n’est pas enregistré, essayez un appui bref prolongé. Ne supposez pas que la langue de l’interface du site change aussi la langue à l’intérieur du jeu.

## Une manette se connecte mais c’est le mauvais joueur qui bouge

Ouvrez les réglages d’entrée et vérifiez le joueur ou le port de manette sélectionné. Une manette visible par le navigateur ne garantit pas qu’elle est attribuée au Joueur 1, ni que le Joueur 2 dispose d’une disposition distincte. Testez séparément le déplacement et une action de chaque joueur avant de tester les deux ensemble.

Déconnectez puis reconnectez l’appareil si le lecteur ne le détecte pas, puis revenez à son menu d’entrée. Consultez le guide des manettes pour les étapes de configuration. Ces vérifications ne peuvent pas ajouter la prise en charge du réseau à un jeu qui ne propose que le multijoueur sur le même appareil.

## Ne recharger qu’après avoir protégé votre progression

Utilisez la commande de sauvegarde du jeu ou la fonction de sauvegarde/export du lecteur si elle existe. Vérifiez ce qui a été sauvegardé : une sauvegarde intégrée au jeu et un état de sauvegarde d’émulateur sont deux choses différentes. Lisez le guide des sauvegardes avant de vider le stockage, de changer de profil de navigateur ou d’ouvrir une session privée.

Si vous reproduisez le problème après un rechargement normal, notez l’URL exacte du jeu, l’appareil, la version du navigateur, le message affiché et la dernière action avant la panne. Ces informations sont plus utiles que de signaler seulement que le site ne fonctionne pas. Évitez de vider toutes les données du navigateur comme première étape de dépannage.

## Pages POKOPIE utiles

Configuration clavier et manette :

https://pokopie.com/fr/guides/retro-game-controller-guide

États de sauvegarde, sauvegardes de jeu et stockage du navigateur :

https://pokopie.com/fr/guides/how-browser-game-saves-work

Notes d’entrée spécifiques à la version de Pokémon Emerald :

https://pokopie.com/fr/games/pokemon-emerald-gba-2004

## Sources techniques

Explication de Chrome sur la lecture automatique et l’interaction utilisateur :

https://developer.chrome.com/blog/autoplay

Documentation d’EmulatorJS sur le mapping des commandes, utile pour les lecteurs qui utilisent réellement cet émulateur :

https://emulatorjs.org/docs4devs/control-mapping/`,
  },
  'two-player-browser-retro-games-guide': {
    title: 'Les jeux rétro à deux dans le navigateur : guide du coopératif en local',
    excerpt: 'Choisissez un jeu rétro à deux, vérifiez les deux mappings de commandes et distinguez la coopération en local du jeu en ligne avant de lancer une session dans le navigateur.',
    content: `Pour deux personnes qui partagent un ordinateur, commencez par vérifier que le jeu d’origine propose bien un mode à deux joueurs simultanés et que le lecteur chargé dans le navigateur expose deux jeux de commandes. Une étiquette de catalogue indiquant deux joueurs ne prouve pas l’existence du multijoueur en ligne, et une manette connectée ne prouve pas que le Joueur 2 a rejoint la partie.

Ce guide sépare les fonctions du jeu d’origine des vérifications propres au lecteur du navigateur. Il ne présente pas une partie coopérative complète et ne promet pas de multijoueur à distance. Utilisez le test d’entrée rapide ci-dessous avant de vous engager dans une longue session.

## Coopération en local, tours alternés et jeu en ligne

La coopération en local signifie que les deux personnes jouent sur le même ordinateur, avec des mappings clavier distincts ou des manettes séparées. Les jeux à tours alternés gminent aussi deux joueurs, mais un seul peut être actif à la fois. Le multijoueur en ligne exige une fonction de réseau distincte, comme une salle ou un service de netplay géré ; il ne découle pas automatiquement du fait que le jeu d’origine gère deux manettes.

Décidez de l’expérience que vous voulez avant de parcourir la bibliothèque. Pour un portable partagé, des dispositions clavier clairement séparées sont pratiques. Pour des foyers différents, vérifiez qu’il existe une fonction explicite de salle ou de jeu en réseau, ainsi que ses instructions, au lieu d’essayer de rejoindre un jeu local depuis un second onglet.

## Contra : vérifiez la version exacte et le menu à deux joueurs

Contra est un bon point de départ pour une session d’action à l’écran partagé, mais identifiez l’entrée NES plutôt que de supposer qu’une version arcade dispose des mêmes menus et des mêmes commandes. Ouvrez l’écran de titre, sélectionnez le mode à deux joueurs lorsqu’il existe et vérifiez que les deux emplacements de joueur répondent avant d’aller plus loin.

Une vérification sur Chrome pour ordinateur le 15 octobre 2026 a atteint le lecteur intégré de cette entrée et son guide clavier pour le Joueur 1 : W/A/S/D pour les directions, J pour B, K pour A, Shift pour Select/Coin et Enter pour Start. Cette vérification n’a pas établi l’existence d’une entrée indépendante pour le Joueur 2. Considérez-la comme un contrôle de lancement et de commandes, non comme une partie coopérative confirmée ni comme la promesse d’un second mapping clavier.

Gardez les deux personnages visibles et coordonnez les déplacements au fil de l’écran. Avant de lancer une vraie partie, testez le saut et l’attaque de chaque joueur seul puis ensemble. Si un personnage ne rejoint jamais la partie, examinez les mappings de Start et des actions du Joueur 2 au lieu d’appuyer sans arrêt sur les commandes du Joueur 1.

Ouvrez l’entrée NES de Contra :

https://pokopie.com/fr/games/contra-nes-1988

## Yan Loong Legend 2 : choisissez The Double Dragon

La collection officielle de Creetor présente The Double Dragon comme la version de la série qui a introduit le jeu à deux joueurs. Ne remplacez pas ce choix par le premier chapitre ou 2nd Impact simplement parce que les noms se ressemblent. La version compte davantage que l’étiquette générale de la série.

Il s’agit d’une coopération en local. Consultez les instructions de la version chargée pour les commandes de déplacement, d’attaque et de saut des deux joueurs. Les dispositions clavier et le comportement du conteneur peuvent varier ; ce guide n’invente donc pas de mapping pour un second joueur et n’annonce pas une salle en ligne qui n’a pas été vérifiée.

Ouvrez The Double Dragon :

https://pokopie.com/fr/games/yanlong-chuanshuo-2-shuang-long-flash-2009

## Effectuer un test d’entrée rapide avant de jouer

D’abord, lisez l’écran de commandes du jeu ou le menu d’entrée du lecteur. Identifiez le Joueur 1 et le Joueur 2, y compris leurs commandes de Start ou de connexion. Confirmez quelle option de menu lance une partie simultanée plutôt qu’un mode à tours alternés.

Ensuite, demandez au Joueur 1 de se déplacer et d’effectuer une action pendant que le Joueur 2 ne fait rien. Puis inversez le test. Si une commande déplace les deux personnages, vérifiez les affectations de port et les touches qui se chevauchent. Si un seul personnage réagit, vérifiez si le second personnage a réellement rejoint la partie.

Enfin, déplacez les deux personnages et effectuez des actions ensemble. Certains claviers ne peuvent pas enregistrer certaines combinaisons de touches maintenues. Si les commandes échouent uniquement quand les deux personnes appuient sur plusieurs touches, essayez une autre disposition ou des manettes mappées séparément si le lecteur chargé les prend en charge. Ne supposez pas que changer de navigateur ajoutera un matériel d’entrée non pris en charge.

## Ce que montre un test réussi, et ce qu’il ne montre pas

Deux personnages qui réagissent de manière indépendante démontrent le cheminement d’entrée en local de base pour cette version et cette configuration. Cela ne prouve pas que les niveaux suivants, les sauvegardes, toutes les manettes ou un autre appareil se comporteront de la même façon. Un écran de titre affichant seulement une option à deux joueurs est une preuve plus faible que le fait de voir les deux personnages réagir.

Sur téléphone, vérifiez explicitement la prise en charge du tactile à deux joueurs. Une surcouche tactile prévue pour une seule personne n’est pas automatiquement une façon pratique pour deux personnes de partager l’écran. Le jeu sur ordinateur avec des commandes clairement séparées reste l’installation la plus simple à explorer en premier.

## Sources et aide associée

La page de série officielle de Konami distingue les entrées arcade, NES et Famicom :

https://www.konami.com/games/50th/ac/contra/asia/en/

La collection officielle de Creetor décrit The Double Dragon et sa fonction à deux joueurs :

https://store.steampowered.com/app/2615380/12/

EmulatorJS documente des mappings distincts par joueur ; ceci ne s’applique que si le lecteur chargé utilise EmulatorJS :

https://emulatorjs.org/docs4devs/control-mapping/

Lisez le guide de configuration des manettes :

https://pokopie.com/fr/guides/retro-game-controller-guide

Si le son ou les commandes échouent avant que le second joueur ne rejoigne la partie :

https://pokopie.com/fr/blog/browser-game-black-screen-no-sound-controls-fix`,
  },
  'best-contra-games-to-play-online': {
    title: 'Les meilleurs jeux Contra à jouer en ligne : NES, SNES et Genesis',
    excerpt: 'Comparez Contra sur NES, Super Contra, Contra III et Contra: Hard Corps, puis choisissez le bon jeu de navigateur selon la difficulté, la plateforme et votre style de jeu.',
    content: `Le meilleur jeu Contra par lequel commencer dépend du type de session que vous voulez. Contra sur NES est l’introduction la plus claire à la série. Super Contra conserve le format 8 bits mais change les niveaux et le défi. Contra III: The Alien Wars est le choix 16 bits plus rapide, tandis que Contra: Hard Corps propose des parcours à embranchements et une autre sensation à la Sega Genesis.

Ce comparatif couvre les versions actuellement liées depuis POKOPIE. La disponibilité dans le navigateur, les mappings de commandes et la prise en charge du jeu à deux peuvent changer selon le lecteur chargé ; ouvrez donc la page de chaque jeu et testez ses commandes actuelles avant de lancer une vraie partie.

## Commencez par Contra sur NES pour la formule classique

La version NES est l’endroit le plus simple pour comprendre la boucle de base de Contra : avancer dans les niveaux à défilement latéral et derrière l’écran, esquiver les tirs ennemis, récupérer les améliorations d’arme et mémoriser la position des pièges récurrents. Le jeu reste exigeant, mais sa structure permet d’identifier plus facilement pourquoi une partie a échoué.

Ouvrez la page vérifiée de Contra sur NES :

https://pokopie.com/fr/games/contra-nes-1988

Utilisez cette version quand vous voulez le point de départ le plus reconnaissable, un chemin plus court vers la série et une page qui propose des commandes dédiées, un contexte de version et des notes de dépannage pour le navigateur. Avant de choisir le mode à deux joueurs, confirmez que le lecteur actuel expose des entrées distinctes pour les deux joueurs ; le jeu d’origine qui gère deux personnes ne garantit pas que toute installation dans le navigateur le fasse.

## Choisissez Super Contra pour un autre défi NES

Super Contra est une entrée NES distincte, pas un réglage de difficulté du premier jeu. Il conserve l’esprit run-and-gun tout en changeant les niveaux, les schémas d’ennemis et les sections en vue du dessus. Les joueurs qui maîtrisent déjà les déplacements et les ramassages d’armes du premier jeu peuvent en faire la prochaine étape 8 bits.

Ouvrez Super Contra :

https://pokopie.com/fr/games/super-contra-nes-1988

Vérifiez l’écran de titre et le mapping des joueurs avant d’appliquer un guide écrit pour Contra sur NES. Des noms proches ne signifient pas que les agencements de niveaux, les boss ou les positions sûres sont interchangeables.

## Choisissez Contra III pour une action SNES plus rapide

Contra III: The Alien Wars est l’option 16 bits de ce groupe. Il augmente l’intensité visuelle et utilise des mécaniques associées à la manette Super Nintendo ; le mapping dans le navigateur mérite donc toute votre attention avant de jouer. Vérifiez chaque bouton d’action, Start et les éventuelles fonctions des boutons d’épaule indiquées par le lecteur actuel.

Ouvrez Contra III :

https://pokopie.com/fr/games/contra-iii-the-alien-wars-snes-1992

Choisissez-le quand vous voulez une présentation plus agressive et que vous êtes à l’aise avec une disposition de commandes plus dense. Si la page défile lorsque vous appuyez sur une direction, cliquez à nouveau dans le lecteur et rouvrez le menu des commandes.

## Essayez Contra: Hard Corps pour les parcours à embranchements sur Genesis

Contra: Hard Corps est le choix Sega Genesis. Ses personnages jouables et ses choix de parcours le rendent moins adapté comme substitut direct du NES d’origine, mais plus intéressant quand vous voulez enchaîner des parties avec des chemins différents.

Ouvrez Contra: Hard Corps :

https://pokopie.com/fr/games/contra-hard-corps-genesis-1994

Utilisez la collection Genesis pour le comparer à d’autres jeux de navigateur construits autour de la même famille de manettes :

https://pokopie.com/fr/sega-genesis-games

## Quel jeu Contra devez-vous jouer en premier ?

Choisissez Contra sur NES si vous débutez dans la série ou si vous voulez l’introduction la plus directe. Passez à Super Contra quand vous voulez un autre jeu 8 bits avec d’autres connaissances de niveaux. Choisissez Contra III pour la vitesse 16 bits et un schéma de commandes plus chargé. Prenez Hard Corps quand les personnages et les parcours à embranchements comptent davantage que le fait de retrouver l’expérience NES d’origine.

Quelle que soit la version choisie, commencez par un test d’entrée rapide. Confirmez les déplacements, le saut, le tir, Start et la pause. Si vous prévoyez de jouer à deux, testez chaque joueur séparément puis appuyez sur plusieurs commandes ensemble ; certaines combinaisons de touches clavier ne s’enregistrent pas de façon fiable.

## Sources et guides associés

La page anniversaire officielle de Contra chez Konami distingue les premières sorties arcade, Famicom et NES :

https://www.konami.com/games/50th/ac/contra/asia/en/

Lisez le guide de configuration du multijoueur en local :

https://pokopie.com/fr/blog/two-player-browser-retro-games-guide

Revoyez les bases du clavier, des manettes et des sauvegardes avant une session plus longue :

https://pokopie.com/fr/blog/how-to-play-roms-in-browser`,
  },
  'geometry-dash-advance-controls-levels-practice-guide': {
    title: 'Geometry Dash Advance : commandes, niveaux et mode entraînement',
    excerpt: 'Apprenez à vérifier les commandes de la GBA, à entrer en mode entraînement, à comprendre les niveaux selon la version et à dépanner Geometry Dash Advance dans un navigateur.',
    content: `Geometry Dash Advance est un demake communautaire de Game Boy Advance réalisé par AleFunky. Dans un navigateur, la première étape la plus importante n’est pas de mémoriser une touche universelle : c’est d’ouvrir les commandes actuelles du lecteur et d’identifier quelle touche de clavier ou quelle entrée de manette correspond au bouton d’action de la GBA, à Start et à Select.

Le projet propose des versions stables et des versions nightly, tandis qu’un lecteur intégré dans le navigateur peut charger une autre build. La disponibilité des niveaux, le contenu personnalisé, le mode infini et les effets visuels doivent donc être vérifiés dans la version que vous ouvrez réellement.

## Ouvrez la page vérifiée de Geometry Dash Advance

Utilisez la page dédiée au jeu plutôt qu’une fenêtre d’émulateur générique. Elle contient l’entrée dans le navigateur, les réserves sur les versions, les notes de démarrage rapide et les liens vers le dépôt du développeur.

https://pokopie.com/fr/games/geometry-dash-advance-gba-2025

Cliquez dans le lecteur avant d’appuyer sur les touches. Si la page défile ou si c’est le navigateur qui réagit au lieu du jeu, le focus est en dehors du lecteur. Rouvrez les commandes du lecteur et testez l’entrée d’action mappée, Start et Select sur un menu avant de choisir un niveau difficile.

## Comprendre les commandes essentielles

Geometry Dash Advance utilise un petit ensemble d’actions, mais les touches du clavier physique sont fournies par le lecteur du navigateur plutôt que fixées par le projet du jeu. L’entrée d’action gère la principale interaction de synchronisation. Start ouvre ou met en pause les menus concernés, et Select sert à la séquence du mode entraînement décrite dans les notes de version du développeur.

Ne recopiez pas une liste de commandes depuis un autre émulateur sans vérifier le mapping actuel. Une manette peut aussi être détectée mais affectée au mauvais port. Testez un saut ou une action de menu avant de vous y fier.

## Entrer prudemment en mode entraînement

Les notes de version du développeur décrivent le mode entraînement ainsi : appuyez sur Start pour ouvrir l’écran de pause, puis appuyez sur Select. Cette séquence dépend de la version. Si Select ne fait rien, vérifiez d’abord son mapping dans le navigateur, puis confirmez que la version chargée et le niveau en cours exposent bien le mode entraînement.

Utilisez le mode entraînement pour découper un niveau difficile en courtes sections de synchronisation. Répétez une même séquence d’obstacles jusqu’à ce que le moment du saut soit régulier, puis continuez. Achever une section d’entraînement est utile pour apprendre un parcours, mais cela ne doit pas être confondu avec l’achèvement du niveau normal.

## Vérifier quels niveaux et quelles fonctions sont inclus

Le dépôt du développeur décrit les niveaux principaux, les niveaux personnalisés, la personnalisation des icônes, un test musical et le mode infini selon les versions du projet. La version exacte disponible dans le navigateur ne contient pas forcément tous les éléments listés par la version la plus récente.

Consultez les menus du jeu pour obtenir la réponse de référence sur la version actuelle. Si un guide évoque un niveau ou un mode que vous ne trouvez pas, comparez la version affichée avec les notes des versions stable et nightly au lieu de supposer que le lecteur est cassé.

Dépôt du développeur :

https://github.com/AleFunky/geometry_dash_advance

Historique des versions :

https://github.com/AleFunky/geometry_dash_advance/releases

## Améliorer la synchronisation sans ajouter de latence d’entrée

Gardez le lecteur au premier plan et évitez de changer d’onglet rapidement pendant une partie. Fermez les pages lourdes inutiles si l’animation devient irrégulière. Lorsque vous utilisez un son Bluetooth, jugez les sauts sur l’indice visuel si le son semble en retard ; la latence audio peut faire paraître une cadence visuelle correcte parecer en retard.

Le plein écran peut réduire les distractions, mais identifiez d’abord le raccourci de sortie et vérifiez les commandes hors plein écran. Si une entrée est ignorée uniquement quand plusieurs touches sont maintenues, testez une combinaison clavier plus simple ou une manette mappée.

## Corriger les problèmes courants dans le navigateur

Si le lecteur reste noir, attendez le chargement des données du jeu et effectuez une seule fois l’étape de démarrage visible. S’il n’y a pas de son, interagissez avec le lecteur et vérifiez l’état muet de l’onglet. Si les touches font défiler la page, cliquez dans la zone de jeu et inspectez le focus. Ne videz pas le stockage du navigateur en premier réflexe, car cela peut supprimer la progression enregistrée localement.

Utilisez la séquence complète de dépannage du navigateur :

https://pokopie.com/fr/blog/browser-game-black-screen-no-sound-controls-fix

Pour le comportement des sauvegardes sur GBA et dans le navigateur, lisez :

https://pokopie.com/fr/guides/how-browser-game-saves-work

## Liste de vérification rapide

1. Ouvrez la page de détail de Geometry Dash Advance.
2. Donnez le focus au lecteur et inspectez le mapping GBA actuel.
3. Testez le bouton d’action, Start et Select.
4. Confirmez quelle version, quels niveaux et quels modes sont présents.
5. Utilisez Start puis Select pour le mode entraînement quand il est pris en charge.
6. Apprenez une courte séquence d’obstacles à la fois.
7. Protégez la progression stockée dans le navigateur avant de réinitialiser les données du site.

Geometry Dash Advance est un projet de fans indépendant, et non une sortie officielle de RobTop Games. Utilisez le dépôt du développeur pour les affirmations propres au projet et les menus du jeu chargé pour les fonctions disponibles dans la version du navigateur.`,
  },
}

export const frEditorialUi: EditorialUiCopy = {
  promoEyebrow: 'Commencez ici',
  promoTitle: 'Jouer à des ROM dans un navigateur',
  promoDescription:
    'Vérifiez les versions des jeux, les commandes, les sauvegardes, le stockage du navigateur et la compatibilité avant de commencer une longue session de jeu rétro.',
  promoCta: 'Lire le guide des ROM dans le navigateur',
}
