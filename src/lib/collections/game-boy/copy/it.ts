import type { PlatformCollectionPageCopy } from '#/lib/collections/types'

export const it = {
  title: 'Gioca ai giochi Game Boy online gratis | Sen download | POKOPIE',
  description:
    '105 giochi di Game Boy e Game Boy Color da provare nel browser: Pokémon, Tetris DX, Kirby, Mega Man e altri classici a 8 bit, senza installare emulatori.',
  schemaName: 'Gioca ai giochi Game Boy online',
  breadcrumbName: 'Giochi Game Boy',
  heroTitle: 'Gioca ai giochi Game Boy nel browser',
  heroDescription:
    'Ritrova i classici a 8 bit direttamente nel browser: Pokémon, Kirby, Tetris DX, Mega Man e altri titoli di Game Boy e Game Boy Color, con la console portatile che entra in una pagina web.',
  ctaLabel: 'Sfoglia i giochi Game Boy',
  libraryTitle: 'Biblioteca dei giochi Game Boy',
  libraryDescription:
    'Sfoglia i {total} giochi di Game Boy e Game Boy Color elencati al momento nel catalogo POKOPIE.',
  unavailableMessage:
    'I giochi di Game Boy sono temporaneamente non disponibili. Torna a trovarci presto.',
  featuredLabel: 'Giochi Game Boy in evidenza',
  coverAlt: 'Copertina di un gioco per Game Boy',
  articleTitle: 'I classici da console portatile che girano ancora nel browser',
  articleParagraphs: [
    'Il Game Boy disegnava ogni scena in quattro grigi, e il Game Boy Color ha poi regalato a quella stessa macchina tascabile una palette tutta sua. Le due biblioteche meritano ancora una visita: qui trovi salti che finiscono durante una pausa caffè, partite a ruolo che durano settimane e giochi di logica che chiedono più di quanto l’hardware sembri promettere.',
    'Questa pagina riunisce in un unico posto i titoli Game Boy e Game Boy Color del catalogo POKOPIE: 105 schede, ciascuna con la copertina, la lingua del gioco, i comandi che il tuo dispositivo accetta e i titoli che di solito si aprono dopo. Ci sono i tre Pokémonoro e Argento, Tetris DX, Super Mario Land, Kirby’s Dream Land, Wario Land 2 e 3, Bomberman Quest, Harvest Moon GB, Yu-Gi-Oh! Duel Monsters, Tomb Raider, Shantae e la serie di Final Fantasy Legend.',
    'Prima di una sessione lunga conviene controllare due cose: se il titolo conserva il salvataggio e se i pulsanti che ti aspetti sono associati come il gioco li richiede. Un giro veloce di enigmi è il modo più semplice per entrare nella lista, mentre una partita a ruolo merita un salvataggio già provato.',
  ],
  benefits: [
    {
      icon: 'bolt',
      title: 'Nessun passaggio di installazione',
      body: 'Apri un titolo Game Boy supportato e avvialo direttamente nella scheda del browser.',
    },
    {
      icon: 'grid',
      title: 'Un solo punto per la console portatile',
      body: 'Passa dalle liste di Game Boy e Game Boy Color a partire da una sola pagina.',
    },
    {
      icon: 'gamepad',
      title: 'Pensato per sessioni corte',
      body: 'Affronta un enigma o un platform nel tempo che impiega il tragitto per andare al lavoro.',
    },
    {
      icon: 'monitor',
      title: 'Tastiera o touch',
      body: 'Molti titoli accettano la tastiera, un gamepad o lo schermo del telefono.',
    },
  ],
  genresTitle: 'Generi Game Boy più richiesti',
  genres: [
    {
      name: 'Combattimento',
      description: 'Sparate, scontri e prove di riflesso in fasi brevi',
      icon: 'swords',
      matchTerms: ['Action'],
    },
    {
      name: 'Ruolo',
      description: 'Scontri con i mostri e viaggi che durano intere settimane',
      icon: 'wand',
      matchTerms: ['RPG', 'Role'],
    },
    {
      name: 'Enigmi',
      description: 'Logica, carte da gioco e giochi da tavolo',
      icon: 'puzzle',
      matchTerms: ['Puzzle', 'Card', 'Cards'],
    },
    {
      name: 'Piattaforme a scorrimento',
      description: 'Salti e schivate laterali tra schermi stretti',
      icon: 'platform',
      matchTerms: ['Platform', 'Platformer'],
    },
    {
      name: 'Esplorazione',
      description: 'Missioni con mappa, tesori e segreti da scovare',
      icon: 'compass',
      matchTerms: ['Adventure'],
    },
    {
      name: 'Gare',
      description: 'Partite in stile arcade e corse da tascabile',
      icon: 'ball',
      matchTerms: ['Sports', 'Sport'],
    },
  ],
  faqs: [
    {
      question: 'Serve un emulatore per provare i titoli Game Boy su POKOPIE?',
      answer:
        'No, per i titoli elencati qui non devi preparare un emulatore. Ogni gioco di Game Boy e Game Boy Color si apre dalla sua pagina in un browser aggiornato, e da lì parte il player.',
    },
    {
      question: 'Che differenza c’è fra i giochi Game Boy e quelli Game Boy Color?',
      answer:
        'Il Game Boy Color aggiunge a dello stesso hardware il colore e più memoria, quindi porta grafica più ricca e tracce sonore più lunghe. In questa lista compaiono entrambe le famiglie, perché condividono gli stessi otto pulsanti.',
    },
    {
      question: 'I titoli Game Boy si giocano bene sul telefono?',
      answer:
        'Molti funzionano, perché lo schermo piccolo e i pochi pulsanti si adattano al tocco. Altri però chiedono una tastiera o un gamepad: prima di iniziare leggi la nota sul dispositivo nella scheda del gioco.',
    },
    {
      question: 'Come si salva il progresso nei giochi Game Boy?',
      answer:
        'Dipende dal titolo: alcuni salvano da soli, altri tengono solo la sessione in corso e il player del browser può offrire un salvataggio rapido a parte. Prova a salvare e ricaricare prima di metterti a un gioco lungo.',
    },
  ],
} satisfies PlatformCollectionPageCopy
