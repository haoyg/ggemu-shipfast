import type { Guide, GuidesUiCopy } from '#/lib/guides/types'

export const itGuides: Record<string, Guide> = {
  'browser-retro-gaming-guide': {
    title: 'Guida ai giochi retro nel browser: inizia a giocare in pochi minuti',
    description: 'Inizia a giocare ai giochi retro nel browser. Scegli la piattaforma giusta in base al tempo che hai, usa tastiera o gamepad e scopri come salvare i progressi.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['NES è una famiglia di console domestiche a 8 bit; SNES è passato a una soluzione a 16 bit.', 'Game Boy Advance è uscito nel 2001 ed è pensato per sessioni portatili brevi.', 'La compatibilità nel browser dipende dal player integrato e dal singolo titolo, quindi può variare da gioco a gioco.'],
    faqs: [
      { question: 'Devo scaricare un emulatore?', answer: 'No. I titoli supportati si aprono direttamente nel browser. Player, comandi e dispositivi supportati possono variare da gioco a gioco.' },
      { question: 'Quale piattaforma è migliore per una sessione breve?', answer: 'NES, i giochi arcade e molti titoli GBA sono di solito più facili da avviare in poco tempo; i giochi più impegnativi su PS1 e N64 richiedono spesso un controller e più tempo.' },
    ],
    sources: [
      { label: 'Storia Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'Storia del Game Boy Advance', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
    ],
    sections: [
      { heading: 'Scegli la piattaforma giusta', paragraphs: ['Inizia con NES, SNES, Game Boy Advance o i giochi arcade quando vuoi fare una sessione breve. I giochi per PlayStation 1 e Nintendo 64 di solito richiedono più tempo di caricamento e funzionano meglio con una connessione stabile.', 'Usa le raccolte per piattaforma per confrontare i comandi, la durata dei giochi e lo stile dei titoli disponibili prima di aprire un gioco.'] },
      { heading: 'Rendi affidabile il gioco nel browser', paragraphs: ['Usa una versione recente di Chrome, Edge, Safari o Firefox. Chiudi le schede inutilizzate quando un gioco richiede più memoria e lascia la scheda del player in primo piano mentre si avvia.', 'Un gamepad Bluetooth o USB è utile per i giochi d\'azione. I comandi da tastiera bastano di solito per i giochi puzzle, da carte e a turni.'] },
      { heading: 'Salva i tuoi progressi', paragraphs: ['Molti player includono un proprio menu di salvataggio. Salva prima di uscire dalla pagina ed evita di cancellare i dati del sito se vuoi mantenere disponibili i salvataggi del browser.'] },
    ],
    links: [{ label: 'Sfoglia i giochi NES', href: '/$locale/nes-games' }, { label: 'Sfoglia i giochi GBA', href: '/$locale/gba-games' }, { label: 'Leggi la guida ai controller', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'retro-game-controller-guide': {
    title: 'Guida ai controller per i giochi retro nel browser',
    description: 'Scegli i comandi da tastiera, touch o gamepad per i giochi retro nel browser. Scopri quando servono gli analogici e i tasti spalla e cosa controllare se l\'input non funziona.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['I layout di NES e Game Boy richiedono un D-pad più un piccolo numero di tasti faccia.', 'SNES aggiunge i comandi X, Y, L e R, il che rende un controller fisico molto più utile.', 'I giochi per PlayStation e N64 si affidano di più al movimento analogico e traggono vantaggio da un gamepad.'],
    faqs: [
      { question: 'Perché il mio controller non risponde?', answer: 'Clicca prima dentro il player, ricollega il controller e controlla il menu dei comandi. In generale i browser rilevano un controller in modo più affidabile quando è collegato prima di avviare il gioco.' },
      { question: 'È obbligatorio un controller?', answer: 'No. Molti giochi funzionano con la tastiera, ma i controller sono più comodi per i titoli che usano i tasti spalla, il movimento analogico o input direzionali rapidi.' },
    ],
    sources: [{ label: 'Storia dei controller Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' }],
    sections: [
      { heading: 'Tastiera e comandi touch', paragraphs: ['I comandi da tastiera sono comodi per sessioni rapide. Usa un layout completo quando un gioco richiede i tasti spalla o più input simultanei. Su mobile i comandi touch funzionano meglio con i giochi più lenti e con i menu.', 'Prima di iniziare un livello difficile, apri il menu del player e verifica il layout dei tasti. Piccole differenze tra piattaforme possono cambiare il tasto associato a Start, Select o a un tasto spalla.'] },
      { heading: 'Scegliere un gamepad', paragraphs: ['Un gamepad standard XInput o Bluetooth copre la maggior parte dei browser moderni. Il D-pad è di solito più comodo di un analogico per i titoli NES, SNES e Game Boy.', 'Preferisci una connessione via cavo se il ritardo dell\'input è importante. Lascia il controller collegato prima di aprire il player, così il browser lo rileva in modo costante.'] },
      { heading: 'Risoluzione dei problemi di input', paragraphs: ['Se i tasti non fanno nulla, clicca prima dentro il player, controlla il prompt di autorizzazione del browser e ricollega il controller. Prova un secondo titolo per capire se il problema è specifico di quella piattaforma.'] },
    ],
    links: [{ label: 'Gioca ai giochi SNES', href: '/$locale/snes-games' }, { label: 'Gioca ai giochi arcade', href: '/$locale/arcade-games' }, { label: 'Scopri come funziona il gioco nel browser', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'nes-vs-snes-games': {
    title: 'NES vs SNES: quale libreria di classici fa per te?',
    description: 'Confronta i giochi NES e SNES per layout dei comandi, stile grafico e durata delle sessioni. Scopri quale libreria preferisci: sfide rapide o avventure più lunghe.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Nintendo ha presentato il Super Famicom in Giappone nel 1990; il nome SNES è arrivato in seguito negli altri mercati.', 'Le cartucce Game Pak per SNES potevano includere chip di potenziamento come Super FX, che permettevano effetti poligonali in alcuni titoli.', 'Le due librerie differiscono per layout dei comandi, capacità audiovisive e dimensione tipica dei giochi.'],
    faqs: [
      { question: 'I giochi SNES sono sempre più lunghi di quelli NES?', answer: 'Non sempre. Entrambi i sistemi hanno giochi brevi in stile arcade e avventure più lunghe, anche se la libreria SNES include più titoli progettati attorno a input aggiuntivi e a una portata audiovisiva maggiore.' },
      { question: 'Posso usare lo stesso controller per entrambi?', answer: 'Sì. Un gamepad moderno può mappare i comandi per entrambi, ma i giochi SNES usano spesso più tasti faccia e spalla rispetto a quelli NES.' },
    ],
    sources: [{ label: 'Storia del Super Nintendo Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Super-Nintendo/Super-Nintendo-627040.html' }],
    sections: [
      { heading: 'Cosa rende diverso NES', paragraphs: ['I giochi NES mettono l\'accento su controlli semplici, obiettivi leggibili e livelli compatti. Sono una scelta solida quando vuoi una sessione rapida nel browser o quando introduci qualcuno al design a 8 bit.', 'Il layout ridotto dei tasti rende il gioco con la tastiera immediato, anche se i giochi a scorrimento laterale traggono comunque vantaggio da un gamepad.'] },
      { heading: 'Quando SNES è la scelta migliore', paragraphs: ['SNES aggiunge colori più ricchi, un audio più dettagliato e giochi progettati attorno a quattro tasti faccia e ai comandi spalla. La sua libreria si presta bene a sessioni più lunghe e ai classici cooperativi.', 'Scegli SNES quando vuoi più esplorazione, sistemi di combattimento più profondi o una gamma più ampia di giochi di ruolo e di corsa.'] },
      { heading: 'Un modo semplice per decidere', paragraphs: ['Inizia con NES per sfide brevi e mirate. Passa a SNES quando vuoi mondi più ampi o comandi più complessi. Entrambe le raccolte sono facili da sfogliare per genere e per titolo.'] },
    ],
    links: [{ label: 'Esplora i giochi NES', href: '/$locale/nes-games' }, { label: 'Esplora i giochi SNES', href: '/$locale/snes-games' }, { label: 'Confronta altre piattaforme', href: '/$locale/guides/retro-platform-comparison' }],
  },
  'retro-platform-comparison': {
    title: 'Confronto tra piattaforme retro: NES, GBA, PS1 e N64',
    description: 'Confronta NES, SNES, GBA, PS1 e N64 per il gioco nel browser. Vedi come comandi, durata delle sessioni e compatibilità ti aiutano a scegliere il prossimo gioco.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Game Boy Advance è uscito nel 2001 come sistema portatile di nuova generazione di Nintendo.', 'La PlayStation originale è uscita in Giappone il 3 dicembre 1994 e usava software su CD-ROM.', 'Nintendo 64 è una piattaforma 3D a cartucce il cui analogico è centrale in molti giochi.'],
    faqs: [
      { question: 'Quale piattaforma è più semplice da giocare con la tastiera?', answer: 'I giochi NES e GBA usano di solito meno comandi simultanei. N64 e molti giochi PlayStation sono più comodi con un controller, per via del movimento analogico e dei tasti aggiuntivi.' },
      { question: 'La piattaforma determina la compatibilità nel browser?', answer: 'Non da sola. La compatibilità dipende dal singolo titolo e dal player integrato, quindi controlla ogni pagina di gioco prima di dare per scontato che una piattaforma si comporti sempre allo stesso modo.' },
    ],
    sources: [
      { label: 'Storia del Game Boy Advance', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
      { label: 'Storia della PlayStation 1994', href: 'https://www.playstation.com/en-us/playstation-history/1994-ps-one/' },
    ],
    sections: [
      { heading: 'NES e SNES', paragraphs: ['NES è l\'ideale per l\'azione concisa a 8 bit e per le sfide in stile arcade. SNES aggiunge più tasti, un design audiovisivo più ricco e avventure più lunghe.'] },
      { heading: 'Game Boy Advance', paragraphs: ['GBA è un ottimo compromesso: sessioni della dimensione di un portatile, giochi a scorrimento laterale di qualità e una vasta libreria di giochi di ruolo. I suoi titoli si affrontano facilmente su telefono o laptop.'] },
      { heading: 'PlayStation 1 e Nintendo 64', paragraphs: ['PS1 e N64 offrono mondi 3D più ampi e comandi più esigenti. Sono più adatti al desktop, a una connessione stabile e a un controller. Consulta la pagina di compatibilità quando un titolo richiede accorgimenti particolari.'] },
    ],
    links: [{ label: 'Sfoglia i giochi GBA', href: '/$locale/gba-games' }, { label: 'Sfoglia i giochi PS1', href: '/$locale/ps1-games' }, { label: 'Sfoglia i giochi N64', href: '/$locale/n64-games' }],
  },
  'game-boy-browser-guide': {
    title: 'Giochi Game Boy nel browser: una guida pratica',
    seoTitle: 'Giochi Game Boy online nel browser: una guida pratica',
    description: 'Giochi Game Boy e Game Boy Color nel browser: cosa cambiava tra le due console portatili, come funzionano i comandi e quando salvare prima di una lunga avventura.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'Il Game Boy arrivò sul mercato nel 1989 con uno schermo da 160 per 144 pixel che disegnava tutto in quattro tonalità di grigio.',
      'Il Game Boy Color uscì nel 1998 aggiungendo una tavolozza a colori e uno schermo retroilluminato, e conservò gli stessi otto pulsanti.',
      'Un Game Boy Color fa girare anche le cartucce del Game Boy originale, quindi le due librerie rispondono allo stesso identico set di comandi.',
    ],
    faqs: [
      { question: 'Serve installare un emulatore per giocare ai titoli Game Boy nel browser?', answer: 'No. I titoli supportati si aprono direttamente dalla propria pagina di gioco in un browser aggiornato, quindi non c\'è nulla da installare e nessun account da creare prima di iniziare.' },
      { question: 'I giochi del Game Boy e quelli del Game Boy Color stanno nella stessa raccolta?', answer: 'Sì. La raccolta Game Boy riunisce le due librerie, perché la console a colori fa girare le cartucce originali e i due sistemi condividono gli stessi pulsanti.' },
      { question: 'Un gioco per Game Boy funziona su un telefono?', answer: 'Molti funzionano. Lo schermo piccolo e i pochi pulsanti si adattano bene a un touch screen, ma alcuni titoli chiedono una tastiera o un gamepad: leggi la nota sul dispositivo in fondo alla pagina di gioco prima di partire.' },
      { question: 'Posso salvare i progressi in un gioco per Game Boy?', answer: 'Dipende dal titolo. Alcuni giochi salvano da soli, altri tengono solo la sessione aperta e il player può mettere a disposizione un salvataggio rapido separato. Prova a salvare e ricaricare prima di intraprendere un\'avventura lunga.' },
    ],
    sources: [
      { label: 'Cronologia dell\'hardware Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
    ],
    sections: [
      { heading: 'Che cosa hanno cambiato davvero le due portatili', paragraphs: ['La console del 1989 era volutamente essenziale: uno schermo a matrice di punti da 160 per 144 pixel, quattro grigi e giochi che non chiedevano altro che una croce direzionale e due tasti. È proprio questa sobrietà a spiegare perché la libreria contenga sia puzzle che si risolvono durante una pausa caffè sia avventure di ruolo che proseguono per settimane.', 'La versione del 1998 lasciò intatte le dimensioni e gli otto pulsanti, e lavorò invece sull\'immagine. Il colore e la retroilluminazione resero più leggibili i giochi a scorrimento laterale e gli scontri tra creature, senza far smettere a nessuna cartuccia originale di funzionare.'] },
      { heading: 'Giocare a un titolo Game Boy dal browser', paragraphs: ['Apri una scheda della raccolta Game Boy e il player si carica dentro la pagina. Il sito non chiede denaro, non c\'è un emulatore da scaricare, nessun installatore da eseguire e nessun account da creare, e vale la stessa cosa per i titoli Game Boy Color presenti nella raccolta.', 'Qui conta più il layout dei comandi dell\'hardware vero. La croce direzionale con i tasti A e B è tutto il vocabolario di quasi tutti questi giochi, quindi una tastiera o un gamepad con una croce direzionale reale si usano subito senza fatica. Comincia da un puzzle breve o da un platform per capire se la mappatura ti va, prima di abbracciare una saga.'] },
      { heading: 'Scegliere il primo gioco e quanto ci mette', paragraphs: ['Tetris DX è una buona partenza per una sessione veloce: le regole si capiscono in pochi secondi e un round finisce subito, il che rende facile verificare che la rotazione e la caduta rispondano bene sulla tua configurazione.', 'Pokémon Gold è invece la scelta opposta. È un gioco di ruolo con un viaggio lungo davanti, quindi conviene provare a salvare e ricaricare prima di lasciare il primo paese. Quando i comandi ti sembrano giusti, la raccolta è ordinata per genere e per popolarità, e i due tipi di prima partita si trovano a un clic di distanza.'] },
      { heading: 'Salvataggi, telefoni e gamepad', paragraphs: ['Le sessioni lunghe vivono o muoiono con il salvataggio. Alcuni di questi titoli salvano da soli, altri mantengono solo la sessione aperta in quel momento, e il player può aggiungere un proprio salvataggio rapido. Una prova di salvataggio e ricaricamento nei primi dieci minuti costa poco e ti risparmia una serata.', 'Sul telefono il touch screen gestisce bene la croce direzionale e i due tasti, perché l\'hardware originale chiedeva così poco. Sul portatile un gamepad con croce direzionale è più comodo delle frecce per i giochi d\'azione, e per le avventure di ruolo lunghe un controller via cavo mantiene l\'input costante.'] },
    ],
    links: [{ label: 'Sfoglia i giochi Game Boy', href: '/$locale/game-boy-games' }, { label: 'Gioca a Tetris DX', href: '/$locale/games/tetris-dx-gb-1998' }, { label: 'Gioca a Pokémon Gold', href: '/$locale/games/pokemon-gold-gbc-1999' }, { label: 'Guida ai controller per i giochi retro', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'how-browser-game-saves-work': {
    title: 'Come funzionano i salvataggi nel browser',
    description: 'Scopri la differenza tra i salvataggi in gioco e i save state dell\'emulatore. Capisci perché contano i profili del browser e i dati cancellati, e quando esportare un backup.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Un salvataggio in gioco viene scritto dal sistema di salvataggio del gioco stesso; un save state cattura la memoria dell\'emulatore in un momento preciso.', 'Lo spazio di archiviazione del browser è legato a un sito e a un profilo, quindi la navigazione privata o la cancellazione dei dati del sito possono far sparire i progressi locali.', 'La compatibilità dei save state può cambiare quando l\'emulatore integrato o il core del gioco viene aggiornato.'],
    faqs: [
      { question: 'Il mio salvataggio mi seguirà su un altro browser?', answer: 'Di solito no. Lo spazio del browser è tipicamente isolato per profilo e sito. Usa la funzione di esportazione quando il player la mette a disposizione.' },
      { question: 'I save state sono la stessa cosa dei salvataggi in gioco?', answer: 'No. Un salvataggio in gioco usa il sistema di salvataggio originale del gioco. Un save state cattura l\'emulatore in un momento preciso e può essere meno portabile tra versioni del player.' },
    ],
    sections: [
      { heading: 'Salvataggi in gioco e save state', paragraphs: ['Il salvataggio in gioco è creato dal gioco originale e di solito compare in un checkpoint, in un menu o in un punto di salvataggio. Un save state cattura la sessione corrente dell\'emulatore ed è utile prima di una sezione difficile.', 'Usa i salvataggi in gioco per i progressi a lungo termine quando puoi, e i save state per la comodità durante una singola sessione.'] },
      { heading: 'Mantieni i salvataggi disponibili', paragraphs: ['I salvataggi del browser vengono di solito archiviati nei dati del sito. Non usare la navigazione privata, non cancellare i dati del sito e non cambiare browser se devi continuare la stessa sessione.', 'Se il player offre un\'opzione di esportazione, tieni un file di backup in un posto sicuro e importalo soltanto dal menu del player.'] },
      { heading: 'Quando un salvataggio manca', paragraphs: ['Verifica di usare lo stesso browser e lo stesso dominio, poi ricarica il gioco e controlla il suo menu dei salvataggi. Se il player è cambiato, un vecchio formato di salvataggio potrebbe non essere più compatibile.'] },
    ],
    links: [{ label: 'Gioca ai giochi GBA', href: '/$locale/gba-games' }, { label: 'Gioca ai giochi PS1', href: '/$locale/ps1-games' }, { label: 'Torna alla guida ai giochi retro', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'wasm-arcade-review': {
    title: 'Recensione di WASM Arcade: giochi, compatibilità e alternative',
    seoTitle: 'Recensione di WASM Arcade: giochi, compatibilità e alternative | POKOPIE',
    description: 'Recensione indipendente di WASM Arcade: catalogo dei giochi, compatibilità con i browser, salvataggi locali, pubblicità, limiti e alternative a POKOPIE.',
    publishedAt: '2026-10-13', updatedAt: '2026-10-13',
    heroImage: {
      alt: 'Illustrazione originale di giochi WebAssembly in esecuzione in un browser desktop',
      src: '/guide-art/wasm-arcade-review.webp',
    },
    notice: 'Pagina editoriale indipendente. POKOPIE non è affiliato, approvato o sponsorizzato da WASM Arcade. Questa pagina non ospita né incorpora i suoi giochi.',
    externalLink: { href: 'https://wasmarcade.com/', label: 'Visita il sito ufficiale di WASM Arcade' },
    facts: [
      'WASM Arcade si descrive come un archivio gratuito e non ufficiale di giochi per browser, e non come uno store o un servizio di pubblicazione ufficiale.',
      'Il 13 ottobre 2026 il suo catalogo pubblico riportava 1.082 voci tra PC, Neo Geo, Capcom arcade, classici arcade e raccolte Flash.',
      'I totali del catalogo, le singole build, il comportamento della pubblicità e il supporto del browser possono cambiare; controlla le pagine ufficiali prima di affidarti a un gioco specifico.',
    ],
    comparison: [
      { item: 'Giochi PC', officialDescription: 'Erano elencate cinque voci: GTA V, GTA: Vice City, GTA III, The Simpsons: Hit & Run e Minecraft.', practicalNote: 'Sono le voci più esigenti e vengono presentate principalmente per i browser desktop attuali.' },
      { item: 'Neo Geo', officialDescription: 'Il catalogo riportava 90 giochi.', practicalNote: 'Questa sezione è organizzata come una raccolta arcade emulata, e non come un insieme di porting nativi per PC.' },
      { item: 'Capcom arcade', officialDescription: 'Il catalogo riportava 62 titoli CPS1, CPS2 e CPS3.', practicalNote: 'Comandi e prestazioni dipendono dal browser, dal dispositivo e dalla configurazione dell\'emulatore.' },
      { item: 'Classici arcade', officialDescription: 'Il catalogo riportava 75 giochi da diverse famiglie di hardware arcade.', practicalNote: 'La tastiera può bastare, ma molti giochi arcade si giocano meglio con un controller.' },
      { item: 'Giochi Flash', officialDescription: 'Il catalogo riportava 850 giochi eseguiti tramite Ruffle.', practicalNote: 'La compatibilità con Ruffle varia perché alcune funzioni Flash originali non sono implementate in ogni gioco.' },
    ],
    sections: [
      {
        heading: 'Che cos\'è WASM Arcade?',
        paragraphs: [
          'WASM Arcade è un sito di terze parti che raccoglie sotto un unico catalogo diversi tipi di giochi giocabili nel browser. Il nome rimanda a WebAssembly, una tecnologia del browser in grado di eseguire codice compilato dentro una pagina web. Il sito afferma che la sua raccolta include motori di gioco nativi o reimplementati, l\'emulazione arcade e giochi Flash eseguiti tramite Ruffle.',
          'La distinzione conta. Non tutte le voci usano lo stesso approccio tecnico: la sezione PC cita progetti come re3, reVC, EaglercraftX e altre build WebAssembly, mentre il catalogo arcade usa EmulatorJS con FinalBurn Neo e la sezione Flash usa Ruffle. «WASM Arcade» è quindi il nome del sito, non un unico emulatore o motore di gioco universale.',
        ],
      },
      {
        heading: 'Quali giochi sono elencati su WASM Arcade?',
        paragraphs: [
          'Il catalogo ufficiale riportava 1.082 voci quando questa pagina è stata revisionata il 13 ottobre 2026. La maggior parte erano giochi Flash, seguiti da titoli Neo Geo, Capcom e altri giochi arcade. La sezione PC, più piccola, ha attirato l\'attenzione elencando giochi 3D e sandbox molto noti.',
          'Considera questi numeri come un\'istantanea datata, non come una promessa permanente. Il sito era in cambiamento durante la revisione: pagine ufficiali diverse mostravano per brevi momenti totali differenti e il catalogo può aggiungere, rimuovere o riclassificare giochi. Consulta la pagina ufficiale della raccolta per l\'elenco aggiornato, invece di dare per scontato che ogni titolo citato qui rimarrà disponibile.',
        ],
      },
      {
        heading: 'Compatibilità con i browser e requisiti dei dispositivi',
        paragraphs: [
          'La raccolta PC ufficiale raccomanda una versione recente di Chrome, Edge o Firefox su desktop o laptop, con tastiera e mouse oppure un gamepad. La pagina about menziona anche Safari 15.4 o successivo per il supporto generale di WebAssembly e WebGL 2, ma descrive Chrome, Edge e Firefox su desktop come la scelta migliore per le build di GTA.',
          'Le prestazioni reali non si possono dedurre dal solo supporto del browser. Una pagina può superare il controllo WebAssembly e comunque andare lentamente a causa della velocità della CPU, dei driver grafici, della memoria disponibile, dei limiti termici, delle estensioni o delle dimensioni dei dati di gioco. POKOPIE non ha eseguito benchmark indipendenti delle build di WASM Arcade, quindi questa recensione non assegna punteggi di frame rate o di velocità di caricamento.',
        ],
      },
      {
        heading: 'Caricamento, cache e comportamento dei salvataggi locali',
        paragraphs: [
          'WASM Arcade afferma che i dati di gioco possono essere trasmessi in streaming e memorizzati nella cache del browser, quindi la prima visita può attendere più dati rispetto a una visita successiva. Non esiste un tempo di caricamento univoco e affidabile, perché dimensione del gioco, condizioni del server, velocità della connessione, stato della cache e prestazioni del dispositivo incidono tutti sul risultato.',
          'Secondo le pagine sulla privacy e about del sito, i salvataggi vengono archiviati nello spazio del browser e alcune pagine di gioco forniscono un Save Manager per l\'esportazione e l\'importazione. Cancellare i dati del sito, usare un profilo diverso o cambiare dispositivo può togliere l\'accesso ai progressi locali. Esporta i salvataggi importanti quando l\'opzione è disponibile, invece di trattare lo spazio del browser come un backup permanente.',
        ],
      },
      {
        heading: 'Pubblicità e compromessi sulla privacy',
        paragraphs: [
          'Secondo il sito, non serve alcun account per navigare o giocare. La sua informativa sulla privacy dichiara di usare la pubblicità per sostenere l\'hosting e indica Google AdSense e Monetag come partner. Dichiara inoltre che premere Play può aprire una pagina di sponsor in un\'altra scheda e che la navigazione può aprire una tab pubblicitaria dopo un clic.',
          'Questo comportamento conta prima di aprire un gioco, soprattutto su un dispositivo condiviso. Consulta l\'informativa sulla privacy attuale, lascia attivi i controlli sui popup del browser e chiudi qualsiasi scheda di sponsor imprevista invece di inserirci informazioni. POKOPIE non può verificare né controllare gli annunci di terze parti mostrati da un altro sito.',
        ],
      },
      {
        heading: 'Proprietà, porting e disponibilità',
        paragraphs: [
          'WASM Arcade dichiara di essere non ufficiale, di non possedere i giochi elencati e di non essere affiliato ai loro editori o detentori dei diritti. Pubblica anche una procedura per copyright e richieste di rimozione. Il lavoro open source sui motori di gioco non rende automaticamente liberamente ridistribuibili grafica, audio, mappe o altri dati originali di un gioco.',
          'Per i visitatori la regola pratica è semplice: non dare per scontato che la disponibilità nel browser risolva le questioni di proprietà o di licenza. Segui i requisiti indicati per la singola build, usa i file solo se hai il diritto di farlo e aspettati che le voci sparischino se un maintainer o un detentore dei diritti cambia la disponibilità.',
        ],
      },
      {
        heading: 'Alternative a WASM Arcade su POKOPIE',
        paragraphs: [
          'POKOPIE non replica la libreria di WASM Arcade. Offre un percorso diverso verso il gioco nel browser: raccolte per piattaforma con titoli NES, SNES, GBA, PS1, N64, Genesis e arcade, più link verificati separati per LibreQuake e Surfd e un gioco originale Word Ladder.',
          'Scegli WASM Arcade quando vuoi esaminare il suo catalogo attuale di PC, arcade o Flash. Scegli POKOPIE quando cerchi una scoperta basata sulle piattaforme, schede di gioco, indicazioni sulla compatibilità e consigli correlati sui giochi retro. Nessuno dei due cataloghi va trattato come un sostituto di un\'uscita commerciale ufficiale quando questa è richiesta.',
        ],
      },
    ],
    faqs: [
      { question: 'WASM Arcade fa parte di POKOPIE?', answer: 'No. WASM Arcade è un sito separato di terze parti. POKOPIE non lo gestisce, non ospita il suo catalogo e non controlla la sua disponibilità né la sua pubblicità.' },
      { question: 'Posso giocare ai giochi di WASM Arcade su mobile?', answer: 'Il supporto varia da gioco a gioco. Il sito raccomanda Chrome, Edge o Firefox su desktop per la sua raccolta PC, anche se dice che alcune build di GTA offrono comandi touch. Un telefono che supporta WebAssembly non garantisce prestazioni fluide.' },
      { question: 'WASM Arcade richiede un download?', answer: 'Il sito presenta i suoi giochi come giocabili nel browser senza un installer tradizionale. I dati devono comunque essere trasferiti al browser e possono finire in cache locale, quindi «nessun download» non significa zero traffico di rete o uso di spazio.' },
      { question: 'Dove sono salvati i progressi su WASM Arcade?', answer: 'Il sito dice che i salvataggi sono archiviati nel browser, principalmente tramite IndexedDB, con il local storage usato per alcune impostazioni. Cancellare i dati del sito può rimuovere i salvataggi, quindi usa la funzione di esportazione quando è disponibile.' },
      { question: 'Ogni gioco su WASM Arcade è un porting nativo WebAssembly?', answer: 'No. Il catalogo combina approcci diversi, tra cui porting o reimplementazioni di motori, emulazione arcade tramite EmulatorJS e FinalBurn Neo e riproduzione dei giochi Flash tramite Ruffle.' },
      { question: 'POKOPIE ha testato tutti i giochi di WASM Arcade?', answer: 'No. Questa pagina analizza il catalogo pubblico e la documentazione ufficiale al 13 ottobre 2026. Non rivendica test di prestazione indipendenti per ogni build.' },
    ],
    sources: [
      { label: 'Sito ufficiale di WASM Arcade e catalogo attuale', href: 'https://wasmarcade.com/' },
      { label: 'Raccolta dei giochi PC di WASM Arcade', href: 'https://wasmarcade.com/pc-games' },
      { label: 'Pagina about e panoramica tecnica di WASM Arcade', href: 'https://wasmarcade.com/about' },
      { label: 'Informativa sulla privacy di WASM Arcade', href: 'https://wasmarcade.com/privacy' },
      { label: 'Termini di servizio di WASM Arcade', href: 'https://wasmarcade.com/terms' },
      { label: 'Linee guida di Google sui contenuti people-first', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
    ],
    links: [
      { label: 'Gioca a Freedoom Online', href: '/en/games/freedoom-online' },
      { label: 'Sfoglia i giochi arcade su POKOPIE', href: '/$locale/arcade-games' },
      { label: 'Leggi la guida ai giochi retro nel browser', href: '/$locale/guides/browser-retro-gaming-guide' },
      { label: 'Verifica la compatibilità del browser', href: '/$locale/ps1-compatibility' },
    ],
  },
  'gta-games-browser-guide': {
    title: 'Come giocare ai giochi GTA nel browser: comandi, salvataggi e prestazioni',
    seoTitle: 'Come giocare ai giochi GTA online nel tuo browser | POKOPIE',
    description: 'Gioca a GTA nel browser con sicurezza. Imposta i comandi, salva i progressi, capisci i tempi di caricamento e scegli il titolo Grand Theft Auto giusto per il tuo dispositivo.',
    publishedAt: '2026-12-06', updatedAt: '2026-12-06',
    notice: 'POKOPIE ospita porting per browser ed emulazioni delle uscite originali. Grand Theft Auto e i nomi dei giochi usati qui appartengono a Rockstar Games. Questa guida è indipendente e non è affiliata né approvata da Rockstar Games.',
    facts: [
      'GTA: Vice City gira su POKOPIE come porting HTML5 basato sul codice revcDOS, quindi si apre in una scheda del browser e trasmette la mappa mentre guidi, invece di scaricare prima un intero gioco console.',
      'Quel porting mantiene tutte le missioni dell\'uscita del 2002 e aggiunge un gestore dei salvataggi che può caricare i file .b esistenti da PC o PS2 e scaricare copie di backup.',
      'Grand Theft Auto, Grand Theft Auto 2 e London 1969 sono le voci dall\'alto verso giù della serie su PlayStation, mentre Chinatown Wars è il titolo per Nintendo DS.',
      'Il gioco nel browser dipende da WebAssembly e WebGL 2. IndexedDB, la memoria condivisa, l\'input da gamepad e il supporto del fullscreen migliorano salvataggi, prestazioni e gestione, ma non servono per avviare un gioco.',
    ],
    sections: [
      {
        heading: 'Scegli il gioco GTA giusto per il tuo browser',
        paragraphs: [
          'GTA: Vice City è il punto di partenza più fluido sul web. È un porting nativo per browser, non un\'emulazione console: la mappa viene trasmessa mentre guidi e tutte le missioni dell\'uscita originale sono presenti nel gioco. Se vuoi il mondo aperto senza un primo caricamento lungo, comincia da qui.',
          'Gli altri quattro titoli sono più vecchi e di portata più contenuta, e ognuno ha il suo carattere. Grand Theft Auto e Grand Theft Auto 2 sono giochi PlayStation dall\'alto verso giù in cui la città è il rompicapo: accetti lavori alle cabine telefoniche, percorri le strade e tieni la polizia lontana. London 1969 porta le stesse idee nella Londra degli anni Sessanta e poi ti manda in campagna. Chinatown Wars è il titolo portatile costruito intorno a lavori brevi a Liberty City ed è stato progettato per uno schermo touch.',
          'Tutti e cinque si giocano oggi nel browser. La differenza sta nell\'impegno di setup, non nella disponibilità: una voce console richiede un po\' più di caricamento e uno schermo più grande, mentre il porting HTML5 si avvia quasi subito.',
        ],
      },
      {
        heading: 'Imposta i comandi prima della prima missione',
        paragraphs: [
          'In GTA: Vice City il volante, l\'acceleratore e il freno a mano sono associati alla tastiera. Sterza con le frecce o con A e D, accelera con W o con la freccia verso l\'alto e premi Spazio per il freno a mano. Clicca prima dentro l\'area di gioco, perché un campo di ricerca o una barra degli indirizzi a fuoco tiene i tasti per la pagina invece che per l\'auto.',
          'Anche un controller funziona, ma la mappatura dipende dal titolo e dal browser. Collega il pad prima che il gioco si avvii, così il player può rilevarlo, e controlla i tasti direzione, conferma, annulla, Start e Select nel menu dei comandi prima di partire. Le voci PlayStation erano progettate attorno a un tasto spalla e a un tasto faccia, quindi un pad è più vicino all\'originale di quanto lo sia la tastiera.',
          'I giochi dall\'alto verso giù richiedono meno input di quanto sembrino. Il movimento è direzionale, un tasto conferma la missione alla cabina telefonica e il livello di Wanted ti chiede solo di cambiare veicolo o seminare la pattuglia. Impara la città con la tastiera e poi passa al pad per le sessioni lunghe in libertà.',
        ],
      },
      {
        heading: 'Salva i progressi e conserva un backup',
        paragraphs: [
          'Il porting di Vice City mantiene il sistema di salvataggio dell\'uscita del 2002 e aggiunge un gestore dei salvataggi nel menu di gioco. In quel menu carichi un file .b esistente da PC o PS2 e scarichi una copia di backup dei progressi attuali, così una sessione persa non significa una storia persa.',
          'Prova un salvataggio e un caricamento prima di una sessione lunga. Se il caricamento funziona, lo spazio di archiviazione è in salute e puoi continuare a giocare tranquillo. Se non funziona, esporta subito un backup, perché alla visita successiva il salvataggio locale potrebbe non esserci più.',
          'Le voci console salvano i progressi nel livello di emulazione, quindi trattale come qualsiasi gioco nel browser: il salvataggio vive nei dati del sito del profilo di browser che stai usando. Cancellare i dati del sito, cambiare browser o aprire una finestra privata ne elimina l\'accesso. Esporta un backup quando il player lo permette e conserva il file in un posto sicuro.',
        ],
      },
      {
        heading: 'Capisci i tempi di caricamento',
        paragraphs: [
          'Un gioco nel browser deve comunque scaricare i suoi dati. Il porting di Vice City carica un motore WebAssembly in pochi secondi e trasmette la mappa mentre guidi, così la prima missione parte molto prima che l\'intera città sia in memoria. Le voci PlayStation devono caricare più asset prima del primo fotogramma, quindi una breve pausa su una connessione lenta è normale e non significa che il gioco sia fallito.',
          'Quando un gioco scatta, la causa è di solito il browser più che il gioco. Chiudi le schede che non usi, lascia la scheda del player in primo piano mentre si avvia e attiva l\'accelerazione hardware nelle impostazioni del browser. Le estensioni che riscrivono le pagine e le modalità di risparmio energetico costano entrambe dei frame.',
          'Il controllo di compatibilità PS1 presente su questo sito segnala le funzioni esatte che il tuo browser espone, così puoi distinguere una WebAssembly o WebGL 2 mancante da un disco lento. Esegui il controllo prima di una sessione lunga, non dopo il primo scatto.',
        ],
      },
      {
        heading: 'Gioca bene ai titoli PlayStation e DS più vecchi',
        paragraphs: [
          'I primi tre giochi sono dall\'alto verso giù, e questo cambia il modo in cui ci si avvicina. Non segui una camera alle spalle di un\'auto: leggi tutta la strada in una volta, ed è per questo che la disposizione della mappa conta più della velocità. Impara prima le scorciatoie tra le cabine telefoniche e i garage pay-and-spray, poi affronta i lavori più difficili.',
          'London 1969 nasconde i punti in cui raccogliere le tangenti in giro per la città. Abbassano il livello di Wanted senza inseguimenti e sono la differenza tra un lavoro di due minuti e una fuga di cinque minuti. In Chinatown Wars lo stesso ruolo spetta a un negozio di vernici che cambia il colore della tua auto: è la risposta da portatile al garage.',
          'Chinatown Wars si appoggia molto anche al touch screen per i collegamenti illegali alle auto e per i cocktail molotov. Su desktop queste azioni corrispondono a input da tastiera o mouse, quindi controlla il menu dei comandi prima di iniziare un lavoro per la banda. Il gioco è costruito su missioni brevi, quindi è una buona seconda sessione più che una notte intera.',
        ],
      },
      {
        heading: 'Sai cosa lasciano fuori le versioni browser',
        paragraphs: [
          'Il porting HTML5 di Vice City conserva le missioni e il mondo aperto dell\'uscita originale. Quello che non può riprodurre è l\'hardware intorno al gioco: la memory card dell\'era PlayStation, l\'audio CD della colonna sonora originale e il secondo schermo e lo stilo del Nintendo DS.',
          'È un limite normale del gioco nel browser, non un difetto del porting. Significa anche che i consigli su salvataggio, comandi e prestazioni di questa guida contano più di quanto conterebbero su una console, perché il browser è l\'unico livello che puoi davvero modificare. Aggiorna il browser, tieni il player in primo piano, salva prima di una sessione lunga ed esporta un backup: il resto dell\'esperienza seguirà da vicino il design originale.',
        ],
      },
    ],
    faqs: [
      { question: 'Posso giocare ai giochi GTA nel browser?', answer: 'Sì. GTA: Vice City gira come porting HTML5 in una scheda del browser, mentre Grand Theft Auto, Grand Theft Auto 2, London 1969 e Chinatown Wars si aprono nel player di POKOPIE. Non servono né console né download, anche se le voci console hanno bisogno di un momento per caricare i loro asset prima del primo fotogramma.' },
      { question: 'Quale gioco GTA dovrei giocare per primo?', answer: 'Comincia da GTA: Vice City. È il mondo aperto più moderno del gruppo, si avvia quasi subito e include un gestore dei salvataggi. Poi prova Grand Theft Auto o Grand Theft Auto 2 per vedere come è nata la serie, con la città dall\'alto verso giù e il sistema delle stelle di Wanted che ogni gioco successivo ha copiato.' },
      { question: 'Come salvo GTA: Vice City nel browser?', answer: 'Il porting mantiene il menu dei salvataggi dell\'uscita del 2002 e aggiunge un gestore dei salvataggi nel menu di gioco. Può caricare un file .b esistente da PC o PS2 e scaricare una copia di backup dei tuoi progressi. Salva e carica una volta prima di una sessione lunga e ricorda che cancellare i dati del browser elimina il salvataggio locale.' },
      { question: 'I giochi GTA per PlayStation funzionano su un telefono?', answer: 'Sono giocabili, ma richiedono uno schermo più grande e una connessione stabile. Le voci PlayStation dall\'alto verso giù e Chinatown Wars sono costruite attorno a uno schermo e a un controller, quindi un desktop con tastiera o gamepad è un posto migliore. Il porting di Vice City offre comandi touch su mobile.' },
      { question: 'Perché GTA gira lentamente nel mio browser?', answer: 'La maggior parte dei rallentamenti dipende dal browser, non dal gioco. Chiudi le schede che non usi, lascia la scheda del player in primo piano mentre si avvia, attiva l\'accelerazione hardware e controlla le estensioni del browser che modificano le pagine. Il controllo di compatibilità PS1 di questo sito mostra se WebAssembly, WebGL 2 e le altre funzioni del tuo browser sono davvero disponibili.' },
    ],
    sources: [
      { label: 'Hub ufficiale Grand Theft Auto di Rockstar Games', href: 'https://www.rockstargames.com/gta' },
      { label: 'Panoramica di Grand Theft Auto (videogioco 1997)', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_(video_game)' },
      { label: 'Panoramica di Grand Theft Auto 2', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_2' },
      { label: 'Panoramica di Grand Theft Auto: London 1969', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_London_1969' },
      { label: 'Panoramica di Grand Theft Auto: Vice City', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Vice_City' },
      { label: 'Panoramica di Grand Theft Auto: Chinatown Wars', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Chinatown_Wars' },
    ],
    links: [
      { label: 'Sfoglia tutti i giochi GTA', href: '/$locale/gta-games' },
      { label: 'Gioca a GTA: Vice City online', href: '/$locale/games/vice-city-html5-2002' },
      { label: 'Sfoglia i giochi PS1', href: '/$locale/ps1-games' },
      { label: 'Come funzionano i salvataggi nel browser', href: '/$locale/guides/how-browser-game-saves-work' },
      { label: 'Guida ai controller per i giochi retro', href: '/$locale/guides/retro-game-controller-guide' },
    ],
  },
  'flash-games-guide': {
    title: 'Giochi Flash nel browser: cosa funziona ancora e come si sente',
    seoTitle: 'Giochi Flash online nel tuo browser: una guida pratica | POKOPIE',
    description: 'Giochi Flash nel browser: come lavora il runtime, perché l\'immagine appare sfocata e quali classici brevi si adattano a tastiera, mouse o telefono.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'Flash era un plugin per browser creato da Macromedia e poi da Adobe, e ha retto la maggior parte dei giochi usciti fra l\'inizio degli anni Duemila e la fine del supporto ufficiale nel 2020.',
      'I titoli di questa raccolta passano da un runtime compatibile con Flash dentro il player di POKOPIE, quindi non c\'è alcun plugin da attivare e non devi installare niente.',
      'I giochi Flash sono stati disegnati per una finestra piccola, ed è per questo che la maggior parte si allarga con bordi sfocati invece di restare nitida.',
    ],
    faqs: [
      { question: 'Devo installare il vecchio Flash Player?', answer: 'No. POKOPIE carica questi titoli con il proprio player, quindi il plugin ormai ritirato non c\'entra. Se un altro sito ti chiede di installare Flash Player, quella richiesta arriva da quel sito e non da qui.' },
      { question: 'Perché i giochi Flash appaiono sfocati su una finestra grande?', answer: 'L\'immagine è stata disegnata su una frazione di uno schermo moderno e il player la riscala per adattarla alla pagina. Zoomando il browser verso l\'esterno i pixel originali tornano leggibili invece che sfocati.' },
      { question: 'Posso giocare ai giochi Flash su un telefono?', answer: 'Molti sì. I titoli costruiti attorno al mouse o a più tasti premuti insieme richiedono una tastiera su schermo o una tastiera fisica, quindi leggi la nota sul dispositivo in fondo alla pagina di gioco prima di iniziare.' },
      { question: 'I giochi Flash ricordano i miei progressi tra una visita e l\'altra?', answer: 'Dipende dal titolo. Molti dei più vecchi tengono la sessione nell\'archiviazione del browser, quindi il progresso sparisce quando cancelli i dati del sito, e i giochi più brevi quasi non salvano affatto.' },
    ],
    sources: [
      { label: 'Flash (software)', href: 'https://en.wikipedia.org/wiki/Flash_(software)' },
      { label: 'Adobe Flash', href: 'https://en.wikipedia.org/wiki/Adobe_Flash' },
    ],
    sections: [
      { heading: 'Che cosa fa davvero il runtime Flash', paragraphs: ['Flash era un plugin, cioè un piccolo programma che il browser scaricava per permettere a una pagina di disegnare da sé animazioni, suoni e giochi. Fra l\'inizio degli anni Duemila e il 2020 è stato il modo standard di pubblicare un gioco per browser, e su quella base sono nate intere generazioni di platform, giochi a torre, giochi di carte e prove con un solo tasto.', 'I titoli di questa raccolta non ti chiedono di riportare quel plugin. Passano da un runtime che legge gli stessi file Flash e li disegna dentro il player di POKOPIE, ed è per questo che un gioco del 2005 si apre ancora dalla sua pagina. Quello che il runtime non riesce a fare è riprodurre tutto ciò che faceva il plugin, quindi un titolo che dipende da ambienti 3D, video incorporati o funzioni di script particolari può non partire o non disegnarsi correttamente.'] },
      { heading: 'Comandi, risoluzione e sensazioni di gioco', paragraphs: ['Due elementi danno il carattere a un gioco Flash. Il primo è la dimensione della finestra: quasi tutti questi titoli sono stati disegnati a una risoluzione pari a una frazione di uno schermo moderno, quindi l\'immagine viene allargata e i bordi restano morbidi. Zoomando la pagina i pixel grossolani tornano leggibili.', 'Il secondo è il comando. Buona parte del catalogo nasce attorno a un tasto solo o al puntatore del mouse, come in una pila di torri, in un gioco di carte o in un piccolo picchiatore a un pulsante. I titoli che chiedono più tasti contemporaneamente, di solito un platform o uno sparatutto, sono quelli che stanno peggio su un telefono, e sono anche quelli per cui una tastiera o un gamepad fa la differenza.'] },
      { heading: 'Scegliere il primo gioco Flash', paragraphs: ['Meglio iniziare da qualcosa che in dieci secondi ti dice se l\'impianto funziona. Tower Bloxx ti chiede di posizionare un blocco con il mouse e risponde subito, e Governor of Poker è un gioco di carte in cui basta un clic per puntare.', 'Grow Cube e la serie Sword and Sandals vogliono più di un input alla volta, quindi sono più adatti a una seconda sessione. Leggi i comandi elencati nella pagina del gioco prima di premere play e controlla quanto dovrebbe durare, perché quasi tutti questi titoli sono stati progettati per essere conclusi in una seduta sola.'] },
      { heading: 'Sessioni, salvataggi e limiti da conoscere', paragraphs: ['I giochi Flash portavano di rado un sistema di salvataggio, perché erano abbastanza brevi da non averne bisogno. Quelli che lo hanno di solito conservano il progresso nel browser: appartiene al profilo e al dispositivo che hai usato, quindi cancellare i dati del sito lo cancella e una finestra privata riparte da zero.', 'Una parte del catalogo è stata pensata per un pubblico di lingua cinese e contiene ancora testi in cinese, quindi controlla la lingua indicata nella pagina del gioco. Se un titolo non parte, la risposta onesta è che il runtime non copre tutto quello che il gioco richiedeva, non che il gioco sia rotto per il momento.'] },
    ],
    links: [
      { label: 'Sfoglia i giochi Flash', href: '/$locale/flash-games' },
      { label: 'Gioca a Governor of Poker', href: '/$locale/games/governor-of-poker-flash-2005' },
      { label: 'Gioca a Neighbours From Hell', href: '/$locale/games/neighbours-from-hell-flash-2003' },
      { label: 'Guida introduttiva ai giochi retro nel browser', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
  'nds-games-guide': {
    title: 'Giochi Nintendo DS nel browser: come funzionano i due schermi',
    seoTitle: 'Giochi Nintendo DS online nel tuo browser | POKOPIE',
    description: 'Giochi Nintendo DS nel browser: schermi sovrapposti, comando col dito, tempi di caricamento e cosa provare prima di un\'avventura DS lunga.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'Il Nintendo DS è arrivato nel 2004 con due schermi: quello inferiore che risponde allo stilo e quello superiore che mostra la mappa, l\'avversario o la barra di stato.',
      'Il player del browser impila i due schermi uno sopra l\'altro, quindi un gioco DS chiede più spazio verticale di un titolo a schermo singolo.',
      'I titoli che tengono i menu sullo schermo inferiore richiedono un touch screen, uno stilo o un mouse, e un desktop dotato solo di tastiera è il caso più difficile.',
    ],
    faqs: [
      { question: 'Mi serve un Nintendo DS o un emulatore a parte?', answer: 'Né l\'uno né l\'altro. I titoli supportati si aprono dalla loro pagina su POKOPIE e girano dentro il player del browser, quindi non c\'è console e non c\'è download.' },
      { question: 'Come appaiono i due schermi di un gioco DS nel browser?', answer: 'Il player li mette uno sopra l\'altro e il pannello touch conserva la posizione inferiore che aveva sulla console. Su un telefono questa disposizione è naturale, su un desktop chiede una finestra alta o un telefono ruotato.' },
      { question: 'I giochi DS caricano più lentamente di quelli Game Boy o GBA?', answer: 'Di solito sì. Un titolo DS porta due schermi, input touch e più dati audio rispetto alle vecchie portatili, quindi il primo caricamento dura di più e il frame rate può scendere su un apparecchio meno potente.' },
      { question: 'Posso salvare i progressi in un gioco DS?', answer: 'Non in modo affidabile. Molte cartucce DS non avevano nemmeno la batteria di salvataggio, quindi un\'avventura lunga finisce all\'ultimo punto di controllo, e ciò che il browser aggiunge dipende dal titolo e dal player.' },
    ],
    sources: [
      { label: 'Cronologia dell\'hardware Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'Nintendo DS', href: 'https://en.wikipedia.org/wiki/Nintendo_DS' },
    ],
    sections: [
      { heading: 'Perché il DS è una portatile diversa', paragraphs: ['Il Game Boy chiedeva una croce direzionale e due pulsanti. Il DS, arrivato nel 2004, aggiunse un secondo schermo e un pannello inferiore sensibile al tocco, e la libreria nacque attorno a quella scelta: sessioni brevi guidate da menu, e rompicapo che si risolvono con un dito.', 'Il secondo schermo non è decorazione. In molti titoli quello superiore ospita la mappa, la barra di stato o l\'avversario, e quello inferiore ospita ciò che tocchi. Questa divisione è il motivo per cui un gioco DS si sente diverso da un titolo Game Boy della stessa epoca, e il motivo per cui richiede più attenzione di uno schermo singolo.'] },
      { heading: 'Giocare a un gioco a due schermi nel browser', paragraphs: ['Il player impila i due schermi, quindi la pagina diventa alta. Su un telefono è il modo normale di giocare e il touch risponde direttamente al dito. Su un desktop servono un mouse, una tavoletta con stilo o uno schermo touch per raggiungere il pannello inferiore, e i titoli che ci mettono i menu sono proprio quelli che risultano scomodi senza.', 'La tastiera resta comunque comoda per la croce direzionale e i pulsanti, quindi i titoli d\'azione che non chiedono mai un tocco vanno bene con tastiera o gamepad. Apri il menu dei comandi del player e verifica la mappatura prima di partire, perché la divisione fra i due schermi si legge male nel primo minuto.'] },
      { heading: 'Caricamento e prestazioni', paragraphs: ['Un titolo DS è un file più grande di un gioco Game Boy, e il browser deve avviare l\'emulatore, l\'audio e i due schermi prima del primo fotogramma. Una breve attesa alla prima visita è normale e non significa che il caricamento sia fallito; la seconda visita di solito è più rapida perché i dati restano in cache.', 'Se l\'immagine scatta, la causa è quasi sempre il browser: troppe schede aperte, una modalità di risparmio energetico, oppure un apparecchio che deve gestire insieme touch e audio. Tieni la scheda del player in primo piano mentre si avvia e chiudi quelle che non ti servono.'] },
      { heading: 'Scegliere il primo gioco DS', paragraphs: ['Rhythm Heaven è il punto di ingresso più gentile. I minigiochi sono brevi, il tutorial spiega a schermo il comando touch e un giro dura circa un minuto, quindi ti dice subito se l\'input funziona sul tuo apparecchio.', 'Taiko no Tatsujin DS e Grand Theft Auto: Chinatown Wars vanno nella direzione opposta e usano lo schermo inferiore per un lavoro vero: colpi di tamburo e un minigioco di manomissione che chiede un gesto. Sono buone seconde e terze sessioni, una volta capito che il touch risponde. Leggi la nota sul dispositivo nella pagina del gioco e prova il salvataggio prima di un\'avventura lunga.'] },
    ],
    links: [
      { label: 'Sfoglia i giochi Nintendo DS', href: '/$locale/nds-games' },
      { label: 'Gioca a Rhythm Heaven', href: '/$locale/games/rhythm-heaven-nds-2008' },
      { label: 'Gioca a Taiko no Tatsujin DS', href: '/$locale/games/taiko-no-tatsujin-ds-touch-de-dokodon-nds-2005' },
      { label: 'Guida introduttiva ai giochi retro nel browser', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
  'sega-genesis-games-guide': {
    title: 'Giochi Sega Genesis nel browser: una guida pratica',
    seoTitle: 'Giochi Sega Genesis online nel tuo browser | POKOPIE',
    description: 'Giochi Sega Genesis nel browser: le differenze fra pad a tre e a sei pulsanti, il formato 4:3 dell\'immagine e i titoli che stanno bene in una seduta breve.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'Il Sega Genesis arrivato in Nord America nel 1989, e in Europa come Mega Drive, ha portato grafica a 16 bit e audio stereo nella console casalinga.',
      'Il pad originale aveva tre pulsanti; il successivo a sei pulsanti ne aggiungeva altri tre sopra, e diverse conversioni da sala sono state progettate attorno a questi ultimi.',
      'I giochi Genesis sono stati disegnati per uno schermo 4:3, quindi l\'immagine è più alta di un monitor widescreen e ai lati della pagina spesso resta spazio vuoto.',
    ],
    faqs: [
      { question: 'Mi serve una console Sega o un emulatore?', answer: 'No. I titoli supportati si aprono dalla loro pagina e girano nel player del browser, quindi non c\'è console da cercare e nulla da installare.' },
      { question: 'Serve per forza un controller a sei pulsanti?', answer: 'Non per iniziare. Quasi tutti i giochi sono scritti per tre pulsanti e vanno bene con la tastiera, e la disposizione aggiuntiva conta solo per le conversioni da sala che usano quegli input in più.' },
      { question: 'Perché il gioco appare stretto, o con le barre ai lati?', answer: 'L\'immagine originale è in 4:3. Il player mantiene quel rapporto invece di allungarla, quindi su un monitor largo restano spazi vuoti ai bordi dell\'area di gioco.' },
      { question: 'I giochi Genesis salvano i progressi?', answer: 'Quasi nessuno. Le cartucce di quell\'epoca non avevano batteria, quindi una partita lunga si ferma all\'ultimo checkpoint, e ciò che il browser aggiunge dipende dal titolo e dal player.' },
    ],
    sources: [
      { label: 'Sega Genesis', href: 'https://en.wikipedia.org/wiki/Sega_Genesis' },
      { label: 'Mega Drive', href: 'https://en.wikipedia.org/wiki/Mega_Drive' },
      { label: 'Sesta generazione di console', href: 'https://en.wikipedia.org/wiki/Sixth_generation_of_video_game_consoles' },
    ],
    sections: [
      { heading: 'Che cosa ha cambiato il Genesis', paragraphs: ['Sega costruì la macchina su una base arcade: sprite a 16 bit, un chip audio stereo e una libreria che punta sull\'azione a scorrimento laterale e sulle conversioni dei giochi da sala. Un titolo come Streets of Rage si muove come un picchiattore a cinghia con una colonna sonora dietro, e la versione domestica di una scheda da sala era un\'uscita normale, non un\'eccezione.', 'Il nome confonde ancora. Il Mega Drive era la macchina in Giappone e in Europa, il Genesis in Nord America, e le due etichette indicano lo stesso identico hardware, ed è per questo che cataloghi e raccolte usano l\'una o l\'altra.'] },
      { heading: 'Pad, pulsanti e la questione arcade', paragraphs: ['Il pad a tre pulsanti è la base: una croce direzionale e tre tasti faccia. Il pad a sei pulsanti, che Sega rilasciò più avanti, aggiunse Y, Z e X sopra i tasti faccia, e una manciata di giochi, quasi tutti conversioni da sala, li usa per mosse speciali o per un secondo giocatore.', 'Sulla tastiera la mappatura funziona bene, perché tre pulsanti sono pochi e restano comodi da raggiungere. Un gamepad con una croce direzionale vera si avvicina di più all\'originale, e la disposizione a sei pulsanti vale la pena cercarla quando affronti una conversione arcade come Contra - Hard Corps.'] },
      { heading: 'L\'immagine e la forma dello schermo', paragraphs: ['I giochi Genesis venivano disegnati a 320 per 224 pixel e proiettati su un televisore 4:3. Il player conserva quel rapporto, quindi l\'immagine non viene mai allungata e i lati di uno schermo largo restano vuoti. Zoomare la pagina è più comodo per gli occhi di un\'immagine stirata.', 'L\'audio è la seconda ragione per cui questi giochi funzionano ancora bene. Il chip audio del Genesis gestiva più canali contemporaneamente, ed è per questo che le conversioni arcade suonano più piene delle macchine a 8 bit che le precedevano, e un paio di casse decenti fa ancora la differenza.'] },
      { heading: 'Da dove cominciare nella raccolta', paragraphs: ['I giochi Streets of Rage sono il punto di ingresso migliore per chi ama il fighting: picchiattori a scorrimento laterale con un ritmo chiaro e livelli brevi, e le voci successive offrono anche una difficoltà più facile da scegliere.', 'Urban Strike e Contra - Hard Corps sono le conversioni arcade, quindi sono più difficili e si aspettano un gamepad. The Lion King e Tiny Toon Adventures - Buster\'s Hidden Treasure sono le scelte più leggere, entrambi platform che finiscono dentro una seduta sola. Leggi la nota sul dispositivo nella pagina del gioco e controlla i comandi prima di iniziare.'] },
    ],
    links: [
      { label: 'Sfoglia i giochi Sega Genesis', href: '/$locale/sega-genesis-games' },
      { label: 'Gioca a Streets of Rage', href: '/$locale/games/streets-of-rage-genesis-1991' },
      { label: 'Gioca a Urban Strike', href: '/$locale/games/urban-strike-genesis-1994' },
      { label: 'Guida introduttiva ai giochi retro nel browser', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
}

export const itUi: GuidesUiCopy = {
  indexTitle: 'Guide ai giochi retro',
  indexDescription:
    'Leggi le guide di POKOPIE su piattaforme retro, tastiera e gamepad, salvataggi nel browser e compatibilità. Confronta le opzioni prima di scegliere il prossimo gioco.',
  indexIntro: 'Riferimenti chiari e pratici per giocare ai classici nel browser.',
  readGuide: 'Leggi la guida',
  breadcrumbHome: 'Home',
  breadcrumbGuides: 'Guide',
  byline: 'A cura del team editoriale di POKOPIE · Aggiornato il {date}',
  catalogTitle: 'Istantanea del catalogo',
  catalogNote: 'Elenchi pubblici ufficiali verificati il {date}. Conteggi e disponibilità possono cambiare.',
  columnCollection: 'Raccolta',
  columnOfficial: 'Elenco ufficiale',
  columnPractical: 'Nota pratica',
  faqTitle: 'Domande frequenti',
  relatedTitle: 'Scopri le pagine correlate',
  sourcesTitle: 'Fonti',
  disclaimer:
    'Il comportamento nel browser, i comandi e il supporto ai salvataggi dipendono dal player integrato attuale e dal singolo gioco.',
}
