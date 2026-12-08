import type { EditorialPostCopy, EditorialUiCopy } from '../types'

export const itEditorialPosts: Record<string, EditorialPostCopy> = {
  'how-to-play-roms-in-browser': {
    title: 'Come giocare alle ROM nel browser: comandi, salvataggi e compatibilità',
    excerpt: 'Scopri come funzionano i player retro nel browser, come controllare comandi e salvataggi e cosa verificare sul tuo dispositivo prima di una lunga sessione di gioco.',
    content: `Un player di giochi retro nel browser può far girare un gioco compatibile senza chiederti di installare un emulatore desktop separato. La pagina web fornisce l'interfaccia del player, mentre il gioco caricato continua a seguire i comandi, il sistema di salvataggio e i limiti della sua piattaforma originale. Prima di iniziare, controlla la versione esatta del gioco, la mappatura dei comandi e le opzioni di salvataggio invece di dare per scontato che ogni pagina si comporti allo stesso modo.

Questa guida spiega il procedimento senza offrire download di ROM. Usa solo file di gioco e servizi che sei legalmente autorizzato a usare. Le pagine dei giochi POKOPIE indicano l'accesso disponibile nel browser e le note sulla versione; non fanno funzionare ogni accessorio, servizio di rete o funzione console originale in un browser moderno.

## Scegli il gioco e la piattaforma esatti

Parti dalla pagina di dettaglio del gioco invece che da una finestra generica del player. Leggi la piattaforma indicata, l'anno di uscita, la lingua e le note sulla versione. Un titolo può avere edizioni NES, SNES, Game Boy Advance, Nintendo 64, PlayStation o arcade separate, con comandi, livelli e sistemi di salvataggio differenti.

Non dare per scontato che un nome noto identifichi la release esatta. Paperboy su Nintendo 64 non è la stessa build del gioco arcade o di quello NES. Donkey Kong su NES omette una schermata rispetto alla release arcade completa. Una pagina web dovrebbe descrivere l'edizione caricata, non unire i fatti di tutte le versioni.

Usa le raccolte per piattaforma di POKOPIE per restringere la libreria:

https://pokopie.com/it/nes-games

https://pokopie.com/it/snes-games

https://pokopie.com/it/gba-games

https://pokopie.com/it/n64-games

https://pokopie.com/it/ps1-games

## Avvia il player e dagli il focus sugli input

Seleziona il pulsante Play visibile e attendi che il player finisca di caricare. Alcune pagine hanno un pulsante di avvio nella pagina di dettaglio e un altro dentro il player. Completa ogni passaggio visibile una sola volta invece di cliccare ripetutamente mentre i dati del gioco sono ancora in caricamento.

Clicca dentro l'area di gioco prima di usare la tastiera. Se ha il focus un campo di ricerca, la barra degli indirizzi del browser o la pagina circostante, le frecce e le lettere possono controllare la pagina invece del gioco. Apri il menu dei comandi del player e individua le direzioni, conferma, annulla, Start, Select e gli eventuali tasti spalla o pulsanti di credito arcade.

Le mappature da tastiera variano a seconda del player e della piattaforma. Un esempio comune in alcune build POKOPIE verificate è W/A/S/D per le direzioni, K per il pulsante A originale, J per B ed Enter per Start, ma non è un layout universale. I giochi di lotta, i titoli per Nintendo 64 e i puzzle nativi del browser possono usare mappature diverse.

## Prova i comandi prima di una sessione lunga

Usa una schermata del titolo o un'area di apertura sicura per testare un'azione alla volta. Verifica movimento, azione principale, annulla e pausa. Per un gioco di lotta, individua tutti i pulsanti di attacco. Per un gioco arcade, controlla se serve un input di credito prima di Start. Per un gioco per Nintendo DS, verifica come il player mostra i due schermi e rende disponibile l'input touch.

Se è collegato un controller moderno, controlla la porta selezionata e l'assegnazione a Giocatore 1. Il solo rilevamento da parte del browser non dimostra che il giocatore giusto o ogni pulsante siano mappati. Prova sia il movimento sia un'azione prima di affidarti al controller.

I comandi touch sono specifici del player. Un overlay sul telefono può omettere pulsanti necessari a un controller originale, e alcuni giochi upstream limitano esplicitamente l'uso su telefono. Un cambio di lingua del sito non può rimuovere un limite del dispositivo imposto dal player caricato.

## Capisci i salvataggi del gioco, gli save state e lo storage del browser

Un salvataggio dentro il gioco viene creato dal menu del gioco stesso. Un save state cattura lo stato attuale della macchina emulata. Sono due cose diverse e nessuno dei due garantisce che l'altro sia disponibile.

Dopo aver fatto un piccolo passo avanti, crea un salvataggio di prova con il metodo offerto dalla pagina. Ricaricalo prima di impegnarti in una sessione lunga. Se il player permette di esportare o scaricare i dati di salvataggio, conserva un backup prima di cancellare i dati del browser, cambiare profilo o passare a un altro dispositivo.

Lo storage del browser può essere legato al dominio e al profilo correnti. La navigazione in privato, la pulizia dello storage e le impostazioni sulla privacy del browser possono rimuovere o isolare i progressi. Non cancellare i dati del sito come prima risposta a un problema di caricamento.

Leggi la guida dedicata ai salvataggi:

https://pokopie.com/it/guides/how-browser-game-saves-work

## Risolvi schermate nere, audio assente e tasti che non rispondono

Una schermata nera può significare che il player sta ancora caricando, che attende Start, che è bloccato su un dispositivo non supportato o che non riesce a recuperare una risorsa del gioco. Attendi il passaggio di caricamento visibile, poi confronta il comportamento con un gioco più piccolo per capire se il problema riguarda un solo titolo o tutta la connessione.

Se l'audio manca, interagisci prima con il player. I browser moderni possono ritardare l'audio finché non c'è un gesto dell'utente. Poi controlla il volume del player, la scheda del browser in muto, l'uscita del sistema operativo e il dispositivo Bluetooth collegato.

Se i tasti non rispondono, clicca il player, riapri la mappatura dei comandi e assicurati che nessun altro campo di input abbia il focus. Ricarica solo dopo aver protetto eventuali dati di salvataggio. Se il problema continua, annota l'URL del gioco, il browser, il dispositivo e il messaggio visibile.

Usa la guida alla risoluzione dei problemi:

https://pokopie.com/it/blog/browser-game-black-screen-no-sound-controls-fix

## Sapprai quali funzioni originali potrebbero non funzionare

Il gioco nel browser non riproduce automaticamente gli accessori hardware originali o i servizi di rete ormai discontinuati. Il Pokéwalker di Pokémon HeartGold usava la comunicazione a infrarossi con una Nintendo DS Game Card fisica. Nintendo Wi-Fi Connection per i software Nintendo DS è stato discontinuato nel 2014. Queste funzioni non dovrebbero essere presentate come disponibili solo perché il gioco principale si avvia.

La stessa prudenza vale per light gun, microfoni, cavi di collegamento, memory card, porte per il multiplayer locale e controlli analogici. La pagina di dettaglio dovrebbe indicare i limiti noti; in caso contrario, prova la funzione richiesta prima di investire tempo nel gioco.

## Un rapido elenco di controllo per il gioco nel browser

1. Conferma titolo, piattaforma, lingua e versione del gioco.
2. Apri il player e attendi il completamento del caricamento.
3. Dai il focus all'area di gioco e controlla i comandi attuali.
4. Prova movimento, azioni, Start e pausa.
5. Verifica le funzioni specifiche del dispositivo come touch, input analogico o due schermi.
6. Crea e ripristina un piccolo salvataggio di prova.
7. Conserva un'esportazione o un backup se il player li supporta.
8. Tratta come non supportate le funzioni originali di rete e gli accessori, a meno che non siano verificate.

## Riferimenti tecnici

MDN spiega come IndexedDB fornisce uno storage persistente nel browser per le applicazioni web:

https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API

La policy di autoplay di Chrome spiega perché l'audio può attendere l'interazione dell'utente:

https://developer.chrome.com/blog/autoplay

EmulatorJS documenta la mappatura dei comandi per i player che usano EmulatorJS:

https://emulatorjs.org/docs4devs/control-mapping/`,
  },
  'murdoku-beginner-solving-guide': {
    title: 'Come risolvere Murdoku: guida alla deduzione per principianti',
    excerpt: 'Impara Murdoku con un esempio svolto: registra i candidati, elimina righe e colonne, interpreta gli indizi di posizione e individua chi era solo con la vittima.',
    content: `Murdoku chiede di ricostruire una scena del crimine, non di riempir una griglia di numeri. Colloca ogni persona secondo gli indizi, mantenendo ogni persona in una riga e in una colonna diverse. Quando la disposizione funziona, individua la persona rimasta sola con la vittima nella stessa area. Parti da un posizionamento certo e usalo per eliminare possibilità altrove.

Questa guida usa un esempio inventato e non la soluzione di un caso ufficiale. Per le regole originali, vedi il puzzle stampabile Courtroom di Manuel Garand. Le definizioni che seguono si riferiscono a quel caso; leggi sempre la legenda del puzzle che apri davvero.

## Leggi la scena prima di collocare qualcuno

Cerca la vittima, le aree con un nome, l'arredamento e la legenda della scena. Un'area è una parte contrassegnata della scena e non coincide necessariamente con un'intera riga o colonna. Un indizio che colloca qualcuno in una stanza lo limita a quell'area, ma può lasciare più caselle possibili.

Non dare per scontato che ogni casella occupata da un mobile sia bloccata. La legenda di Courtroom distingue gli spazi occupabili, tra cui sedie e tappeto, dagli oggetti in cui non si può stare, come tavoli e piante. Consulta la legenda della scena corrente invece di applicare una regola valida per ogni oggetto.

## Lavora su un esempio di eliminazione originale

Immagina una scena inventata di cinque per cinque. Casey ha due candidati: riga 2, colonna 2 e riga 2, colonna 5. Un indizio certo colloca Rin a riga 4, colonna 2. Rin occupa la colonna 2, quindi Casey non può usarla e deve stare a riga 2, colonna 5.

I candidati di Nori sono riga 1, colonna 5 e riga 1, colonna 3. Casey occupa ora la colonna 5, quindi Nori resta a riga 1, colonna 3. I candidati di Owen sono riga 1, colonna 4 e riga 3, colonna 4. Poiché Nori occupa la riga 1, Owen deve stare a riga 3, colonna 4. Un solo indizio confermato ha prodotto una catena di tre deduzioni.

Solo in questo esempio la vittima è a riga 5, colonna 1 e l'area Studio copre le due righe in basso. Rin a riga 4, colonna 2 è l'unica altra persona in quell'area: Casey, Nori e Owen sono tutti nelle tre righe in alto. Rin è quindi l'assassino dell'esempio. Verifica che tutte e cinque le persone, vittima inclusa, occupino righe e colonne diverse prima di accettare la conclusione.

Questi nomi, i candidati e la disposizione dello Studio sono fittizi e non sono una soluzione segreta di un puzzle pubblicato. Se la posizione iniziale di Rin fosse solo un'annotazione provvisoria, anche le collocazioni successive sarebbero provvisorie. La catena di deduzioni ha bisogno di un fatto di partenza confermato.

## Tieni separate le note dalle posizioni confermate

Registra tutte le caselle in cui una persona potrebbe trovarsi finché gli indizi non ne lasciano una sola. Nella build desktop integrata verificata in precedenza su POKOPIE, un clic breve registra un candidato e una pressione prolungata conferma una collocazione dopo aver selezionato una persona. Segui il tutorial del gioco corrente se i comandi sono diversi e usa Undo per annullare un'azione accidentale.

Prima di confermare una casella, chiediti: soddisfa l'indizio della persona, si trova in una riga e una colonna libere e la legenda permette a qualcuno di starci? Una casella che supera solo uno di questi controlli resta un candidato.

## Interpreta "accanto" senza aggiungere le diagonali

Nelle regole ufficiali di Courtroom, accanto significa immediatamente a sinistra, a destra, sopra o sotto un oggetto, all'interno della stessa area. Una casella diagonale non conta. Una casella al di là di un confine d'area non conta solo perché tocca l'oggetto.

Per una pianta accanto a un confine, elenca prima le caselle ortogonali vicine. Elimina quelle fuori dall'area pertinente, quelle bloccate dalla legenda e quelle in righe o colonne già occupate. Così combini l'indizio spaziale con la regola globale di collocazione.

## Individua l'assassino dopo aver controllato la disposizione

La domanda finale riguarda l'area della vittima. Individua l'unica persona che condivide quella area con la vittima e con nessun altro. Non scegliere la persona più vicina sulla griglia e non fermarti dopo un solo indizio sospetto. Ricontrolla ogni collocazione prima di inviare la conclusione.

Se ti blocchi, torna all'ultimo fatto confermato ed esamina le note che da esso dipendono. Gli errori più comuni sono scambiare una nota per un fatto, permettere a due persone di stare nella stessa colonna, contare le diagonali come "accanto" o ignorare un confine d'area.

## Apri un caso e verifica il supporto del dispositivo

La pagina di dettaglio di POKOPIE include una card di avvio rapido e l'accesso al gioco nel browser. La build integrata è indicata per l'uso desktop. Se rifiuta un telefono, usa il link verso il sito ufficiale presente nella pagina di dettaglio invece di cambiare ripetutamente la lingua del sito.

Gioca a Murdoku e leggi i comandi:

https://pokopie.com/it/games/murdoku-html5-2026

## Fonti e letture approfondite

Puzzle e legenda delle regole ufficiali di Courtroom:

https://murdoku.com/pdf/the-courtroom-bw.pdf

Murdoku di Manuel Garand, con casi online gratuiti e stampabili:

https://murdoku.com/?lang=en`,
  },
  'browser-game-black-screen-no-sound-controls-fix': {
    title: 'Il gioco nel browser non funziona? Risolvi schermate nere, audio e comandi',
    excerpt: 'Risolvi i problemi dei giochi nel browser passo dopo passo: distingui il caricamento dallo schermo bloccato, ripristina l\'audio, focalizza la tastiera e proteggi i salvataggi.',
    content: `Quando un gioco nel browser smette di rispondere, individua per prima cosa cosa sta fallendo: la pagina, il player, il processo di caricamento del gioco, l'audio o l'input. Parti da controlli reversibili. Ricaricare o cancellare i dati del sito troppo presto può far perdere i progressi e rendere il problema più difficile da diagnosticare.

Questa è una sequenza di risoluzione dei problemi, non l'affermazione che ogni browser o gioco sia stato testato. I controlli precedenti di POKOPIE su Pokémon Emerald nel browser hanno raggiunto l'introduzione con tastiera desktop e input touch su mobile; quel risultato limitato non dimostra il supporto per ogni titolo, controller o modalità multiplayer.

## Una schermata nera non significa sempre un gioco fallito

Verifica di aver davvero avviato il player. Alcune voci mostrano Play Now nella pagina di dettaglio e un altro controllo di avvio dentro il player integrato. Completa quei passaggi visibili una volta sola, poi attendi un indicatore di avanzamento o una schermata del titolo.

Se il player sta ancora trasferendo i dati del gioco, lascialo finire prima di cliccare Start più volte. Una pagina di dettaglio che si carica correttamente dimostra solo che la pagina è raggiungibile; il gioco integrato può dipendere da un host diverso o da un download più pesante. Confronta il comportamento con un altro titolo piccolo per capire se il guasto riguarda un solo gioco o tutta la connessione.

Se la pagina caricata dice esplicitamente che il dispositivo non è supportato, smetti di riprovare la stessa build integrata. La pagina di dettaglio di Murdoku, per esempio, offre un link verso il sito ufficiale per chi visita da telefono quando l'ingresso integrato upstream è solo desktop. Un browser da telefono funzionante non annulla una restrizione del player.

## Il gioco gira ma non c'è audio

Clicca o tocca il controllo di avvio o di gioco del gioco stesso. La policy di autoplay di Chrome può sospendere l'audio finché l'utente non interagisce con la pagina. Poi controlla il volume del player, lo stato di muto della scheda del browser e l'uscita selezionata sul dispositivo. Le cuffie Bluetooth possono dirottare l'audio dove non te lo aspetti.

Se l'audio sparisce dopo che una scheda è rimasta in background, portala in primo piano e usa il controllo di ripresa del gioco o del player se disponibile. Non cambiare flag sperimentali del browser per forzare l'autoplay. Un'interazione deliberata e le normali impostazioni audio sono i controlli giusti da fare per primi.

## I comandi da tastiera non fanno nulla o fanno scorrere la pagina

Clicca dentro il player prima di premere i tasti. Se ha il focus una casella di ricerca o la barra degli indirizzi del browser, la stessa pressione può digitare testo o far scorrere la pagina circostante invece di raggiungere il gioco. Apri il menu dei comandi del player e leggi la mappatura per la piattaforma reale del gioco.

Nella build di Pokémon Emerald verificata in precedenza, W/A/S/D erano le direzioni, K era A, J era B ed Enter era Start. Sono esempi di abbinamento per quella build, non un layout POKOPIE universale. Un gioco di lotta, un titolo N64 o un puzzle nativo del browser possono usare controlli diversi.

Per i comandi touch, prova a muovere un menu e a confermare un'azione prima di iniziare una sessione lunga. Se un tocco rapido non viene registrato, prova a tenere premuto un istante. Non dare per scontato che la lingua dell'interfaccia del sito cambi anche la lingua dentro il gioco.

## Un controller si collega ma si muove il giocatore sbagliato

Apri le impostazioni degli input e controlla il giocatore o la porta del controller selezionati. Il fatto che il browser veda un gamepad non garantisce che sia assegnato a Giocatore 1, né che Giocatore 2 abbia una mappatura separata. Prova il movimento e un'azione di ogni giocatore separatamente prima di testarli insieme.

Scollega e ricollega il dispositivo se il player non lo rileva, poi riapri il menu degli input. Consulta la guida ai controller per i passaggi di configurazione. Questi controlli non possono aggiungere il supporto di rete a un gioco che offre solo il multiplayer sullo stesso dispositivo.

## Ricarica solo dopo aver protetto i progressi

Usa il comando di salvataggio del gioco o la funzione di salvataggio/esportazione del player quando disponibile. Verifica cosa è stato salvato: un salvataggio dentro il gioco e un save state dell'emulatore sono cose diverse. Leggi la guida ai salvataggi prima di cancellare lo storage, cambiare profilo del browser o aprire una sessione privata.

Se riesci a riprodurre il problema dopo un normale ricaricamento, annota l'URL esatto del gioco, il dispositivo, la versione del browser, il messaggio visibile e l'ultima azione prima del guasto. Queste informazioni servono molto di più che segnalare soltanto che il sito non funziona. Evita di cancellare tutti i dati del browser come primo passo di risoluzione.

## Pagine POKOPIE utili

Configurazione di tastiera e controller:

https://pokopie.com/it/guides/retro-game-controller-guide

Save state, salvataggi del gioco e storage del browser:

https://pokopie.com/it/guides/how-browser-game-saves-work

Note sugli input specifiche della build di Pokémon Emerald:

https://pokopie.com/it/games/pokemon-emerald-gba-2004

## Fonti tecniche

Spiegazione di Chrome su autoplay e interazione dell'utente:

https://developer.chrome.com/blog/autoplay

Documentazione di EmulatorJS sulla mappatura dei comandi, utile per i player che usano davvero quell'emulatore:

https://emulatorjs.org/docs4devs/control-mapping/`,
  },
  'two-player-browser-retro-games-guide': {
    title: 'Giochi retro per due giocatori nel browser: guida alla cooperazione locale',
    excerpt: 'Scegli un gioco retro per due giocatori, controlla entrambe le mappature dei comandi e distingui la cooperazione sullo stesso dispositivo dal gioco online prima di iniziare.',
    content: `Per due persone che condividono un computer, comincia verificando che il gioco originale offra una modalità a due giocatori simultanea e che il player caricato nel browser esponga due set di input. Un'etichetta di catalogo che dice due giocatori non prova il multiplayer online, e un gamepad collegato non prova che Giocatore 2 si sia unito.

Questa guida separa le funzioni del gioco originale dai controlli sul player nel browser. Non presenta una partita cooperativa completa e non promette il multiplayer remoto. Usa il breve test degli input qui sotto prima di impegnarti in una sessione lunga.

## Cooperazione sullo stesso dispositivo, turni alternati e gioco online

La cooperazione sullo stesso dispositivo significa che entrambe le persone giocano su un computer, con mappature da tastiera separate o controller distinti. Anche i giochi a turni alternati supportano due giocatori, ma solo uno può essere attivo alla volta. Il multiplayer online richiede una funzione di rete separata, per esempio una stanza o un servizio di netplay supportato; non nasce automaticamente dal fatto che il gioco originale supporti due controller.

Decide quale esperienza vuoi prima di sfogliare il catalogo. Per un portatile condiviso sono utili layout da tastiera nettamente separati. Per case diverse, cerca una funzione esplicita di stanza o di gioco in rete e le relative istruzioni, invece di provare a unirti a un gioco solo locale da una seconda scheda.

## Contra: controlla la versione esatta e il menu per due giocatori

Contra è un buon punto di partenza per una sessione d'azione a schermo condiviso, ma identifica la voce NES invece di supporre che una versione arcade abbia gli stessi menu e gli stessi comandi. Apri la schermata del titolo, seleziona la modalità a due giocatori quando disponibile e verifica che entrambi gli slot rispondano prima di andare avanti.

Un controllo su Chrome desktop del 15 ottobre 2026 ha raggiunto il player integrato di questa voce e la guida dei comandi per Giocatore 1: W/A/S/D per le direzioni, J per B, K per A, Shift per Select/Coin ed Enter per Start. Il controllo non ha verificato un input indipendente per Giocatore 2. Trattalo come un controllo di avvio e comandi, non come una partita cooperativa verificata né come la promessa di un secondo layout da tastiera.

Tieni entrambi i personaggi visibili e coordina i movimenti mentre lo schermo avanza. Prima di iniziare una partita seria, prova salto e attacco per ogni giocatore, da solo e insieme. Se un personaggio non si unisce mai, controlla le mappature di Start e delle azioni di Giocatore 2 invece di premere ripetutamente i comandi di Giocatore 1.

Apri la voce NES di Contra:

https://pokopie.com/it/games/contra-nes-1988

## Yan Loong Legend 2: scegli The Double Dragon

La raccolta ufficiale di Creetor identifica The Double Dragon come la versione della serie che ha introdotto il gioco a due giocatori. Non sostituire il primo capitolo o 2nd Impact solo perché i nomi sono simili. La versione conta più dell'etichetta generica della serie.

Si tratta di cooperazione locale. Consulta le istruzioni della build caricata per i comandi di movimento, attacco e salto di entrambi i giocatori. I layout da tastiera e il comportamento del wrapper possono variare, quindi questa guida non inventa una mappatura per il secondo giocatore e non pubblicizza una stanza online che non è stata verificata.

Apri The Double Dragon:

https://pokopie.com/it/games/yanlong-chuanshuo-2-shuang-long-flash-2009

## Esegui un breve test degli input prima di giocare

Prima, leggi la schermata dei comandi del gioco o il menu degli input del player. Individua Giocatore 1 e Giocatore 2, compresi i loro comandi di Start o di ingresso. Verifica quale opzione di menu avvia una partita simultanea invece di una modalità a turni alternati.

Secondo, fai muovere Giocatore 1 e compiere un'azione mentre Giocatore 2 non fa nulla. Poi inverti il test. Se un input muove entrambi i personaggi, controlla le assegnazioni delle porte e gli abbinamenti sovrapposti. Se risponde un solo personaggio, verifica che il secondo sia davvero entrato in partita.

Terzo, muovi entrambi i personaggi e fate azioni insieme. Alcune tastiere non riescono a registrare certe combinazioni di tasti tenuti premuti. Se i comandi falliscono solo quando entrambe le persone premono più tasti, prova un layout diverso o due gamepad mappati separatamente, se il player caricato li supporta. Non dare per scontato che cambiare browser aggiunga hardware di input non supportato.

## Che cosa dimostra e che cosa no un test riuscito

Due personaggi che rispondono in modo indipendente dimostrano il percorso di input di base sullo stesso dispositivo per quella build e quella configurazione. Non prova che i livelli successivi, i salvataggi, ogni controller o un altro dispositivo si comporteranno allo stesso modo. Una schermata del titolo che mostra solo un'opzione a due giocatori è una prova più debole rispetto al vedere rispondere entrambi i personaggi.

Per i telefoni, verifica esplicitamente il supporto touch a due giocatori. Un overlay touch pensato per una sola persona non è automaticamente un modo pratico per far condividere lo schermo a due persone. Il gioco su desktop con controlli nettamente separati è la configurazione più semplice da esaminare per prima.

## Fonti e assistenza correlata

La pagina ufficiale di Konami sulla serie distingue le voci arcade, NES e Famicom:

https://www.konami.com/games/50th/ac/contra/asia/en/

La raccolta ufficiale di Creetor descrive The Double Dragon e la sua funzione a due giocatori:

https://store.steampowered.com/app/2615380/12/

EmulatorJS documenta mappature distinte per i giocatori; vale solo quando il player caricato usa EmulatorJS:

https://emulatorjs.org/docs4devs/control-mapping/

Leggi la guida alla configurazione dei controller:

https://pokopie.com/it/guides/retro-game-controller-guide

Se l'audio o i comandi falliscono prima che il secondo giocatore si unisca:

https://pokopie.com/it/blog/browser-game-black-screen-no-sound-controls-fix`,
  },
  'best-contra-games-to-play-online': {
    title: 'I migliori giochi Contra da giocare online: NES, SNES e Genesis',
    excerpt: 'Confronta Contra su NES, Super Contra, Contra III e Contra: Hard Corps, poi scegli il gioco nel browser giusto in base a difficoltà, piattaforma e stile di gioco.',
    content: `Il miglior gioco Contra da cui partire dipende dal tipo di sessione che vuoi. Contra su NES è l'introduzione più chiara alla serie. Super Contra mantiene il formato a otto bit ma cambia livelli e sfida. Contra III: The Alien Wars è la scelta a 16 bit più veloce, mentre Contra: Hard Corps offre percorsi ramificati e un feeling diverso da Sega Genesis.

Questo confronto riguarda le versioni attualmente collegate da POKOPIE. Disponibilità nel browser, mappature dei comandi e supporto a due giocatori possono cambiare con il player caricato, quindi apri ogni pagina di gioco e prova i comandi attuali prima di iniziare una partita seria.

## Comincia da Contra su NES per la formula classica

La versione NES è il posto più semplice per capire il ciclo base di Contra: muoversi tra livelli a scorrimento laterale e livelli con vista alle spalle, schivare il fuoco nemico, raccogliere potenziamenti delle armi e imparare la posizione dei pericoli che si ripetono. Resta impegnativa, ma la sua struttura rende più facile capire perché una partita è fallita.

Apri la pagina NES di Contra, verificata e recensita:

https://pokopie.com/it/games/contra-nes-1988

Usa questa versione quando vuoi il punto di partenza più riconoscibile, un percorso più breve dentro la serie e una pagina con comandi dedicati, contesto sulla versione e note di risoluzione dei problemi nel browser. Prima di scegliere la modalità a due giocatori, verifica che il player attuale esponga input separati per entrambi; il fatto che il gioco originale supporti due persone non garantisce che ogni configurazione nel browser lo faccia.

## Scegli Super Contra per un'altra sfida NES

Super Contra è una voce NES a sé stante, non un livello di difficoltà dentro il primo gioco. Mantiene il focus su corsa e sparatorie cambiando livelli, schemi nemici e sezioni viste dall'alto. Chi ha già capito i movimenti e le raccolte di armi del primo gioco può usarlo come il prossimo passo a otto bit.

Apri Super Contra:

https://pokopie.com/it/games/super-contra-nes-1988

Controlla la schermata del titolo e la mappatura del player prima di applicare una guida scritta per Contra su NES. Nomi simili non significano che disposizione dei livelli, boss o posizioni sicure siano intercambiabili.

## Scegli Contra III per un'azione SNES più veloce

Contra III: The Alien Wars è l'opzione a 16 bit di questo gruppo. Aumenta l'intensità visiva e usa meccaniche associate al controller del Super Nintendo, quindi la mappatura nel browser merita attenzione prima di giocare. Verifica ogni pulsante d'azione, Start e l'eventuale funzione dei tasti spalla mostrati dal player attuale.

Apri Contra III:

https://pokopie.com/it/games/contra-iii-the-alien-wars-snes-1992

Sceglilo quando vuoi una presentazione più aggressiva e ti senti a tuo agio nell'imparare un layout di comandi più fitto. Se la pagina scorre quando premi una direzione, clicca di nuovo dentro il player e riapri il menu dei comandi.

## Prova Contra: Hard Corps per i percorsi ramificati del Genesis

Contra: Hard Corps è la scelta su Sega Genesis. I suoi personaggi giocabili e la scelta dei percorsi lo rendono meno adatto come sostituto diretto dell'originale NES, ma più interessante quando vuoi fare più run con percorsi diversi.

Apri Contra: Hard Corps:

https://pokopie.com/it/games/contra-hard-corps-genesis-1994

Usa la raccolta del Genesis per confrontarlo con altri giochi nel browser costruiti sulla stessa famiglia di controller:

https://pokopie.com/it/sega-genesis-games

## Quale gioco Contra dovresti giocare per primo?

Scegli Contra su NES se sei alle prime armi con la serie o vuoi l'introduzione più diretta. Passa a Super Contra quando vuoi un altro titolo a otto bit con una conoscenza dei livelli diversa. Scegli Contra III per la velocità a 16 bit e uno schema di comandi più affollato. Prendi Hard Corps quando i personaggi e i percorsi ramificati contano più del riprodurre l'esperienza NES originale.

Qualunque versione scelga, fai prima un breve test degli input. Verifica movimento, salto, sparo, Start e pausa. Se prevedi di giocare con un'altra persona, testa ogni giocatore separatamente e poi premi più input insieme; alcune combinazioni da tastiera non vengono registrate in modo affidabile.

## Fonti e guide correlate

La pagina ufficiale di Konami per l'anniversario di Contra distingue le prime release arcade, Famicom e NES:

https://www.konami.com/games/50th/ac/contra/asia/en/

Leggi la guida alla configurazione del multiplayer sullo stesso dispositivo:

https://pokopie.com/it/blog/two-player-browser-retro-games-guide

Rivedi le basi di tastiera, controller e salvataggi prima di una sessione più lunga:

https://pokopie.com/it/blog/how-to-play-roms-in-browser`,
  },
  'geometry-dash-advance-controls-levels-practice-guide': {
    title: 'Geometry Dash Advance: guida a comandi, livelli e modalità pratica',
    excerpt: 'Scopri come controllare i comandi GBA, entrare in modalità pratica, capire i livelli dipendenti dalla versione e risolvere Geometry Dash Advance nel browser.',
    content: `Geometry Dash Advance è una demake di Game Boy Advance realizzata dalla community da AleFunky. Nel browser, il primo passo più importante non è memorizzare un tasto universale: è aprire i comandi del player attuale e capire quale input da tastiera o da controller corrisponde al pulsante d'azione GBA, a Start e a Select.

Il progetto ha release stabili e nightly, mentre un player integrato nel browser può caricare una build diversa. La disponibilità dei livelli, i contenuti personalizzati, la modalità infinita e gli effetti visivi devono quindi essere verificati nella versione che apri davvero.

## Apri la pagina recensita di Geometry Dash Advance

Usa la pagina dedicata del gioco invece di una finestra generica di emulatore. Contiene l'accesso nel browser, le avvertenze sulla versione, le note di avvio rapido e i link al repository dello sviluppatore.

https://pokopie.com/it/games/geometry-dash-advance-gba-2025

Clicca dentro il player prima di premere i tasti. Se la pagina scorre o è il browser a reagire invece del gioco, il focus è fuori dal player. Riapri i comandi del player e prova l'input d'azione mappato, Start e Select su un menu prima di scegliere un livello difficile.

## Comprendi i comandi essenziali

Geometry Dash Advance usa un piccolo insieme di azioni, ma i tasti fisici della tastiera sono forniti dal player del browser e non sono fissati dal progetto del gioco. L'input d'azione gestisce la principale interazione basata sul ritmo. Start apre o mette in pausa i menu pertinenti, mentre Select è usato dalla sequenza della modalità pratica descritta nelle note di rilascio dello sviluppatore.

Non copiare un elenco di comandi da un altro emulatore senza controllare la mappatura attuale. Un controller può anche essere rilevato ma assegnato alla porta sbagliata. Prova un salto o un'azione di menu prima di farvi affidamento.

## Entra con cautela in modalità pratica

Le note di rilascio dello sviluppatore descrivono la modalità pratica così: premi Start per aprire la schermata di pausa, poi premi Select. Questa sequenza dipende dalla versione. Se Select non fa nulla, verifica prima la sua mappatura nel browser, poi controlla che la build caricata e il livello corrente espongano la modalità pratica.

Usa la modalità pratica per dividere un livello difficile in brevi sezioni basate sul ritmo. Ripeti una sequenza di ostacoli finché il ritmo del salto è costante, poi prosegui. Completare la pratica è utile per imparare un percorso, ma non va confuso con completare il livello normale.

## Controlla quali livelli e funzioni sono inclusi

Il repository dello sviluppatore descrive i livelli principali, i livelli personalizzati, la personalizzazione delle icone, un test musicale e la modalità infinita tra le release del progetto. La build esatta nel browser potrebbe non contenere ogni elemento elencato nella release più recente.

Controlla i menu dentro il gioco per la risposta autorevole sulla build corrente. Se una guida parla di un livello o di una modalità che non trovi, confronta la versione mostrata con le note delle release stabile e nightly invece di dare per scontato che il player sia rotto.

Repository dello sviluppatore:

https://github.com/AleFunky/geometry_dash_advance

Cronologia delle release:

https://github.com/AleFunky/geometry_dash_advance/releases

## Migliora il ritmo senza aggiungere ritardo all'input

Mantieni il player focalizzato ed evita di cambiare scheda rapidamente durante un run. Chiudi le pagine pesanti inutili se l'animazione diventa irregolare. Quando usi un audio Bluetooth, valuta i salti in base all'indizio visivo se il suono arriva in ritardo; la latenza audio può far sembrare tardi un ritmo visivo corretto.

Il fullscreen può ridurre le distrazioni, ma individua prima la scorciatoia di uscita e verifica i comandi fuori dal fullscreen. Se un input viene ignorato solo mentre tieni premuti più tasti, prova una combinazione da tastiera più semplice o un controller mappato.

## Risolvi i problemi comuni del browser

Se il player resta nero, attendi che i dati del gioco si carichino e completa una volta sola ogni passaggio di avvio visibile. Se non c'è audio, interagisci con il player e controlla lo stato di muto della scheda. Se i tasti fanno scorrere la pagina, clicca nell'area di gioco e controlla il focus. Non cancellare lo storage del browser come prima soluzione, perché potrebbe rimuovere i progressi salvati in locale.

Usa la sequenza completa di risoluzione dei problemi nel browser:

https://pokopie.com/it/blog/browser-game-black-screen-no-sound-controls-fix

Per il comportamento dei salvataggi su GBA e nel browser, leggi:

https://pokopie.com/it/guides/how-browser-game-saves-work

## Elenco rapido

1. Apri la pagina di dettaglio di Geometry Dash Advance.
2. Dai il focus al player e controlla la mappatura GBA attuale.
3. Prova il pulsante d'azione, Start e Select.
4. Verifica quali build, livelli e modalità sono presenti.
5. Usa Start e poi Select per la modalità pratica quando è supportata.
6. Impara una sequenza di ostacoli breve alla volta.
7. Proteggi i progressi salvati nel browser prima di resettare i dati del sito.

Geometry Dash Advance è un progetto indipendente dei fan, non un'uscita ufficiale di RobTop Games. Per le affermazioni specifiche del progetto usa il repository dello sviluppatore, e per le funzioni disponibili nella build del browser usa i menu del gioco caricato.`,
  },
}

export const itEditorialUi: EditorialUiCopy = {
  promoEyebrow: 'Inizia da qui',
  promoTitle: 'Come giocare alle ROM nel browser',
  promoDescription:
    'Controlla versioni dei giochi, comandi, salvataggi, storage del browser e compatibilità prima di iniziare una lunga sessione retro.',
  promoCta: 'Leggi la guida alle ROM nel browser',
}
