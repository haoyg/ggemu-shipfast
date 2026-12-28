import type { GameLocaleSection } from '../game-locale-sections'

// The steps, the questions and the tips of the Italian pages. Every
// Italian page carries its own copy of these three blocks, so the
// panels below the overview never print the same guide on every title.
export const it: Record<string, GameLocaleSection> = {
  '1942-cn-nes-1985': {
    howToPlay: ['Muovete il P-38 con le frecce in otto direzioni.', 'Tenete premuto il pulsante di fuoco per le mitragliere.', 'Premete il pulsante secondario per il tonfo invulnerabile.', 'Restate in basso per avere tempo di schivare i proiettili.'],
    faq: [
      { question: 'Che cosa indica la barra in basso ?', answer: 'Mostra gli aerei rimasti: ogni colpo ricevuto o scontro con il terreno la riduce di uno.' },
      { question: 'Che cosa fa il simbolo POW ?', answer: 'È il bonus che cade quando eliminate un\'intera formazione rossa: raddoppia le raffiche, libera lo schermo o aggiunge due aerei di scorta.' },
      { question: 'Si può giocare in due sullo stesso schermo ?', answer: 'No, la partita è prevista per un solo giocatore e la versione NES non prevede una modalità a due.' },
    ],
    tips: ['Le formazioni rosse vanno abbattute per intero, non nave alla volta.', 'Un tonfo sprecato può costare la vita: meglio schivare in tempo.', 'I caccia kamikaze puntano dritti, quindi spostati di lato al loro arrivo.'],
  },
  '1943-the-battle-of-midway-cn-nes-1988': {
    howToPlay: ['Pilotate il P-38 con il pad direzionale in tutte le direzioni.', 'Tenete premuto il pulsante di attacco per le mitragliere.', 'Premete il pulsante speciale per il lampo che cancella lo schermo.', 'Attenzione: il lampo consuma un pezzo della barra d\'energia.'],
    faq: [
      { question: 'Perché finisce la partita anche senza essere colpiti ?', answer: 'La barra d\'energia scende con il tempo e fa da barra della vita: quando arriva a zero la missione termina.' },
      { question: 'Che cosa cambia con i potenziamenti ?', answer: 'Le formazioni rosse rilasciano simboli che riforniscono l\'energia o cambiano l\'arma in laser, tiro largo e bombe.' },
      { question: 'Questa versione è una release ufficiale di Capcom ?', answer: 'No, la cartuccia in circolazione è una ROM di traduzione cinese: il gioco è il Capcom del 1988 con i testi modificati.' },
    ],
    tips: ['Abbassate il livello dell\'aereo quando l\'energia scende a metà.', 'La corazzata a fine livello spara a raffica: restate mobili.', 'Il tiro largo è lento ma copre l\'intera larghezza dello schermo.'],
  },
  '1944-cn-nes-1988': {
    howToPlay: ['Pilotate il caccia con le frecce, tenendolo vicino al bordo inferiore.', 'Premete a ripetizione il pulsante di fuoco contro le ondate in arrivo.', 'L\'attacco speciale cancella lo schermo quando siete in difficoltà.', 'I bonus delle formazioni rosse ricaricano il carburante.'],
    faq: [
      { question: '1944 è un titolo ufficiale di Capcom ?', answer: 'No, è una modifica non ufficiale di 1943: The Battle of Midway, distribuita come ROM tradotta in cinese.' },
      { question: 'Come funzionano carburante ed energia ?', answer: 'Il serbatoio è contemporaneamente salute e riserva per le mosse speciali: ogni attacco pesante ne consuma una parte.' },
      { question: 'I potenziamenti si trovano anche in questa versione ?', answer: 'Sì, le formazioni rosse lasciano cadere simboli che cambiano l\'arma e ripristinano l\'energia, come nel titolo di origine.' },
    ],
    tips: ['Attenzione a non confondere il carburante con la vita: finisce l\'attacco speciale.', 'Le ROM modificate cambiano spesso i nomi dei potenziamenti sullo schermo.', 'La grafica più rozza rende i nemici meno precisi: approfittane per schivare.'],
  },
  'animal-crossing-wild-world-nds-2005': {
    howToPlay: ['Sul touch screen apri il menu e scegli canna, rete o pala.', 'Parla con un animale tenendo premuto il pulsante A.', 'Digita la porta di casa per spostare i mobili.', 'Controlla l\'orologio: le ore cambiano cosa puoi trovare.'],
    faq: [
      { question: 'Si può giocare con un amico sul Nintendo DS ?', answer: 'Sì, la versione DS consente la visita wireless avvicinando la console a quella dell\'amico.' },
      { question: 'Il villaggio avanza anche a console spenta ?', answer: 'Sì, il tempo reale continua a scorrere: il paese cambia con le stagioni e con le ore del giorno.' },
      { question: 'Come si riempie il museo ?', answer: 'Registrando gli insetti e i pesci catturati, che entrano nelle collezioni a tempo, e completando gli incarichi degli abitanti.' },
    ],
    tips: ['Porta sempre canna e rete: gli attrezzi si consumano durante la giornata.', 'Ripara il mulino subito, perché gli eventi rari passano inosservati.', 'Gli oggetti decorativi si spostano col touch screen, senza occupare le tasche.'],
  },
  'battle-city-nes-1985': {
    howToPlay: ['Spostate il carro con il pad direzionale, in quattro direzioni.', 'Premete A per sparare il colpo verso la direzione guardata.', 'Fate esplodere i mattoni per aprire un varco verso la base.', 'Raccogliete i potenziamenti: stella, casco, pala e carro extra.'],
    faq: [
      { question: 'Giocatori contemporanei sul campo di battaglia ?', answer: 'Sì, la versione NES prevede due giocatori sullo stesso campo, ognuno con la propria base da difendere.' },
      { question: 'Che cosa fa la stella ?', answer: 'Raddoppia la velocità dei proiettili e allunga la vita del carro, finché non viene toccata.' },
      { question: 'I mattoni si rompono tutti con un colpo ?', answer: 'Quelli normali sì, ma il muro d\'acciaio resiste e va aggirato o demolito con la granata.' },
    ],
    tips: ['La pala protegge l\'aquila per un po\': mettila quando i carri sono vicini.', 'Conta i carri nemici rimasti: finiti quelli, la fase volge al termine.', 'Lascia sempre un varco nei mattoni per tornare indietro al riparo.'],
  },
  'bomberman-nes-1985': {
    howToPlay: ['Muovetevi sul campo con il pad direzionale, in quattro direzioni.', 'Premete B per piazzare la bomba dove state in quel momento.', 'Uscite dal raggio dell\'esplosione prima che scatti.', 'Raccogliete i bonus per ampliare il raggio e il numero di bombe.'],
    faq: [
      { question: 'Come si trova la porta di uscita ?', answer: 'È nascosta sotto un blocco smontabile: finché ci sono nemici nel campo, la porta non può essere attraversata.' },
      { question: 'Che cosa fanno i potenziamenti ?', answer: 'Aumentano il numero massimo di bombe, la distanza dell\'esplosione e talvolta la velocità con cui corri.' },
      { question: 'Che differenza c\'è con i titoli più recenti ?', answer: 'Qui si gioca una stanza alla volta e non si sceglie il personaggio; le versioni successive aggiungono mondi e modalità.' },
    ],
    tips: ['Piazza la bomba a due passi di distanza: più tempo per uscire dal raggio.', 'Il tempo scorre veloce: non fermarti a esplorare gli angoli della stanza.', 'Nei corridoi stretti intrappolare i nemici è più facile che sparare.'],
  },
  'cadillacs-and-dinosaurs-arcade-1993': {
    howToPlay: ['Muovetevi a sinistra e a destra con il joystick.', 'Premete il pulsante di attacco per pugni e calci.', 'Premete il pulsante di salto per scavalcare o montare un dinosauro.', 'Raccogliete armi e cibo vita lungo il cammino.'],
    faq: [
      { question: 'Quanti giocatori possono giocare insieme ?', answer: 'Fino a tre contemporaneamente sullo stesso schermo arcade; chi finisce il turno cede il posto.' },
      { question: 'Che cosa succede toccando un dinosauro ?', answer: 'Ci sali sopra e lo usi come mezzo di trasporto per qualche secondo, con un attacco più forte in mano.' },
      { question: 'Le mosse speciali sono gratis ?', answer: 'No, costano un po\' di vita: meglio usarle quando si apre un varco nel branco nemico.' },
    ],
    tips: ['Le armi raccolte sul pavimento sono decisive contro i capi di livello.', 'Quando ti circondano, salta oltre il nemico invece di restare fermo.', 'I gorilla vanno colpiti quando ti voltano le spalle.'],
  },
  'championship-lode-runner-nes-1985': {
    howToPlay: ['Muovetevi con il pad direzionale e salite le scale con su.', 'Premete verso il basso per scavare una buca a sinistra o a destra.', 'Lasciatevi scivolare nelle buche per raggiungere il piano sotto.', 'Raccogliete ogni pezzo d\'oro prima di uscire dalla miniera.'],
    faq: [
      { question: 'Le buche si richiudono davvero ?', answer: 'Sì, dopo un breve intervallo il terreno torna come prima, quindi la trappola è solo una pausa per i nemici.' },
      { question: 'Come si esce dal livello ?', answer: 'Raccogliendo tutto l\'oro e poi raggiungendo la scala di uscita, che spesso si trova in alto.' },
      { question: 'Si può saltare ?', answer: 'No, l\'unica discesa libera è la buca scavata: scale e scavi sono le due vie per cambiare piano.' },
    ],
    tips: ['La buca si richiude: non restarci dentro più di quanto serve.', 'Le guardie non cambiano mai direzione, studia il loro percorso prima di muoverti.', 'L\'oro vicino alle scale spesso è l\'ultimo pezzo che manca.'],
  },
  'chinese-mahjong-html5': {
    howToPlay: ['Clicca una tessera della tua mano per selezionarla.', 'Premi Spazio per pescare la tessera successiva.', 'Scegli la tessera da scartare e conferma con Invio.', 'Controlla il conteggio dei fan e dichiara la vittoria.'],
    faq: [
      { question: 'Servono davvero 8 fan per vincere una mano?', answer: 'Sì, nelle regole cinesi standard una mano dichiarata vale solo se totalizza almeno 8 fan. Il full flush vale molto di più.' },
      { question: 'Quanti giocatori siedono al tavolo?', answer: 'Quattro posti, tre avversari e tu. Nella versione su browser gli altri tre li governa il programma e tu scegli solo le mosse del tuo posto.' },
      { question: 'Come prosegue la partita dopo una mano?', answer: 'Il tavolo passa al mano successivo e le tessere tornano al muro. Chi ha vinto incassa i punti base, più i punti extra degli altri.' },
    ],
    tips: ['Tieni le tessere centrali, da 2 a 8: sono le più flessibili.', 'Il pescato è casuale, la scarta dipende soltanto da te.', 'Non inseguire sempre la mano da 24 fan se le tessere non collaborano.'],
  },
  'chinese-paladin-dos-1995': {
    howToPlay: ['Parla con i personaggi incontrati per far avanzare la trama.', 'Nel menu del combattimento scegli attacco, magia o oggetto.', 'Sposta il personaggio con le frecce e conferma con Invio.', 'Apri la mappa del mondo per viaggiare fra le località.'],
    faq: [
      { question: 'Come funziona il combattimento a turni?', answer: 'Scegli dal menu un comando per ogni personaggio: attacco, magia, oggetto o ritirata. I nemici rispondono solo dopo la tua decisione.' },
      { question: 'Cosa serve per superare i dungeon?', answer: 'Livelli, Qi e oggetti. Spendi la magia quando i punti vita scendono e non saltare la ricerca nei corridoi.' },
      { question: 'Si può giocare a più persone insieme?', answer: 'No, la storia si porta avanti da sola: il filo conduttore è il dialogo con i personaggi che trovi lungo il cammino.' },
    ],
    tips: ['Esplora ogni angolo del dungeon: gli oggetti utili sono spesso in fondo.', 'Tieni il Qi per gli sconti difficili, non per i primi mostri.', 'Salva spesso prima di entrare in una grotta con un capo.'],
  },
  'chobits-atashi-dake-no-hito-game-boy-advance-2002': {
    howToPlay: ['Scegli una parola chiave dall\'elenco e confermala con A.', 'Premi le direzioni per scorrere il testo e leggere la replica.', 'Controlla il livello di affetto di Chi prima di parlare.', 'Porta avanti le attività del giorno con il tasto Start.'],
    faq: [
      { question: 'Che tipo di gioco è esattamente?', answer: 'È una simulazione conversazionale: le parole scelte e le risposte date portano Chi a fidarsi di te e sbloccano finali differenti.' },
      { question: 'Una risposta sbagliata fa perdere la partita?', answer: 'No. Abbassa soltanto il livello di affetto, e gli episodi successivi reagiscono in modo diverso a seconda di quanto hai sbagliato.' },
      { question: 'Il testo è in italiano?', answer: 'L\'edizione del 2002 è giapponese ed è uscita solo in Giappone per il Game Boy Advance; questa pagina resta in italiano.' },
    ],
    tips: ['La parola giusta conta più della risposta più lunga.', 'Non affrettare i dialoghi: gli episodi avanzano con le attività.', 'Salva spesso, perché gli allenamenti aprono nuove conversazioni.'],
  },
  'circus-charlie-nes-1984': {
    howToPlay: ['Premi le frecce per spostare Charlie in alto e in basso.', 'Tieni premuto A per saltare oltre gli ostacoli.', 'Salta sui leoni e sui cavalli per proseguire l\'atto.', 'Afferra i palloni bonus prima di arrivare al traguardo.'],
    faq: [
      { question: 'Quanti atti ci sono nel gioco?', answer: 'Cinque, ognuno con un ostacolo diverso: palle rimbalzanti, leoni al galoppo, cavalli, cerchi ardenti e trapezio finale.' },
      { question: 'Come si perde una vita?', answer: 'Cadaendo o venendo colpito da un animale o da un cerchio: ogni errore costa una vita e ricomincia l\'atto da capo.' },
      { question: 'Il tempo è limitato?', answer: 'Sì, ogni atto ha un conto alla rovescia. Se scade il tempo Charlie torna all\'inizio con le vite rimaste.' },
    ],
    tips: ['Le vite sono poche: memorizza il ritmo di ogni ostacolo.', 'Sul trampolino attendi il punto più alto del rimbalzo.', 'Nel trapezio parti dal salto più corto per prendere slancio.'],
  },
  'commandos-dos-1998': {
    howToPlay: ['Clicca un commando per selezionarlo e vedo i suoi compiti.', 'Tasto destro per spostarlo sulla mappa, Invio per confermare.', 'Premi la barra spaziatrice per mettere in pausa il tempo.', 'Taglia il filo spinato e usa l\'esplosivo sugli impianti.'],
    faq: [
      { question: 'Si può fermare il tempo durante la missione?', answer: 'Sì, la barra spaziatrice congela l\'azione e ti lascia studiare la mappa e le rotte delle pattuglie con calma.' },
      { question: 'Quanto sono difficili le missioni?', answer: 'Molto: un errore costa il commando e la missione. Meglio osservare e usare le abilità speciali che aprire il fuoco ovunque.' },
      { question: 'Si combatte contro altri giocatori?', answer: 'No, è una campagna a giocatore singolo: le missioni si affrontano in sequenza, una dopo l\'altra.' },
    ],
    tips: ['Guarda le rotte delle pattuglie prima di muovere chiunque.', 'Coltelli e attacchi silenziosi non mettono in allarme le guardie.', 'Piazza un commando veloce a coprire gli angoli ciechi.'],
  },
  'contra-1987-arcade-1987': {
    howToPlay: ['Joystick per muoverti, pulsanti per saltare e sparare.', 'Spara in diagonale con i tasti direzionali per colpire in alto.', 'Raccogli le capsule per passare al laser o alla mitraglia.', 'Resta in movimento per evitare il fuoco nemico e i boss.'],
    faq: [
      { question: 'Si può giocare in due giocatori?', answer: 'Sì, la versione arcade è pensata per due giocatori sulla stessa macchina in cooperativa, ognuno con il proprio comando e con vite separate.' },
      { question: 'Come si muore in questo livello?', answer: 'Un solo colpo nemico o un salto nel vuoto toglie una vita. Le trappole e i soldai preparati rendono i primi tentativi duri.' },
      { question: 'Che differenza c\'è rispetto alle console?', answer: 'Su arcade non esiste la schermata per scegliere l\'arma: le opzioni cambiano solo con le capsule che cadono lungo il percorso.' },
    ],
    tips: ['Prendi lo Spread Gun appena lo vedi: copre tutta l\'altezza.', 'Muoviti sempre, anche mentre spari contro il boss finale.', 'La seconda vita vale di più se la usi sui salti difficili.'],
  },
  'contra-gender-swap-nes-1988': {
    howToPlay: ['Frecce o D-pad per muoverti, A per saltare e B per sparare.', 'Tieni premuto B per spargere il fuoco in diagonale.', 'Raccogli le capsule galleggianti per cambiare arma.', 'Abbassati per passare sotto i colpi dei soldati.'],
    faq: [
      { question: 'È un gioco ufficiale Konami?', answer: 'No, è una versione amatoriale mai pubblicata, costruita sopra il Contra del 1988 con la grafica dei personaggi ridisegnata.' },
      { question: 'Come funziona la cooperazione a due?', answer: 'I due giocatori condividono lo schermo: ciascuno muove la propria protagonista e le vite si contano separatamente.' },
      { question: 'I comandi sono uguali a quelli del Famicom originale?', answer: 'Sì, la base resta la stessa, con la differenza che le eroine hanno un aspetto diverso dal disegno del 1988.' },
    ],
    tips: ['Le capsule di arma compaiono in punti precisi: portati in alto.', 'Nel boss finale resta in movimento invece di fermarti a sparare.', 'I salti lunghi richiedono di premere A un attimo prima del bordo.'],
  },
  'contra-hard-corps-genesis-1994': {
    howToPlay: ['Scegli il tuo soldato fra i quattro alla schermata iniziale.', 'Frecce per muoverti, A per saltare, B per sparare, C per il speciale.', 'Cambia l\'arma con i moduli raccolti lungo il percorso.', 'Usa la rotellina del rotolamento per evitare il fuoco nemico.'],
    faq: [
      { question: 'Quali sono i quattro reparti giocabili?', answer: 'Sono quattro reparti con fucile e speciale diversi: barriera, laser, rotolamento. Ognuno affronta i boss in modo diverso.' },
      { question: 'Le rotte si possono scegliere?', answer: 'Sì, in alcuni livelli c\'è un bivio: la strada scelta determina i nemici e i boss che incontrerai dopo.' },
      { question: 'Si può giocare in due insieme?', answer: 'Sì, il secondo giocatore prende il controllo di un altro soldato e i due si affrontano in contemporanea sullo stesso schermo.' },
    ],
    tips: ['Tieni il rotolamento pronto per schivare i proiettili in diagonale.', 'L\'attacco speciale pulisce lo schermo: usalo al momento giusto.', 'Non sprecare i moduli d\'arma: ogni upgrade cambia l\'equilibrio.'],
  },
  'contra-iii-the-alien-wars-snes-1992': {
    howToPlay: ['Corri con le frecce, salta e abbassati per evitare il fuoco nemico.', 'Spara in otto direzioni e scambia le due armi che porti con te.', 'Distruggi le capsule per ottenere laser e missili teleguidati.', 'La bomba sul tasto spalla cancella proiettili e nemici dalla scena.'],
    faq: [
      { question: 'Quante armi si possono portare contemporaneamente?', answer: 'Due alla volta, una principale e una di riserva, che puoi scambiare in qualsiasi momento con il tasto dedicato.' },
      { question: 'Come cambiano le viste dall’alto rispetto a quelle laterali?', answer: 'Nelle viste dall’alto la mira copre ogni direzione, mentre nei livelli laterali ci si muove solo in orizzontale e in verticale.' },
      { question: 'Il gioco si può giocare in due sullo stesso schermo?', answer: 'No, questa versione del Super Famicom prevede un solo giocatore per volta, senza modalità cooperativa.' },
    ],
    tips: ['All’inizio punta lo sparglia: copre un’angolazione molto ampia.', 'Nei salti controlla sempre il nemico alle spalle prima di scendere.', 'Le bombe sono limitate: usale quando lo schermo è troppo pieno di proiettili.'],
  },
  'contra-nes-1988': {
    howToPlay: ['Muoviti con le frecce, salta i fossi e spara in otto direzioni.', 'Abbassati per passare sotto i proiettili e spara in diagonale.', 'Spara alle capsule colorate per ottenere armi molto più potenti.', 'Al titolo digita Su, Su, Giù, Giù, poi le direzioni e B, A, B, A.'],
    faq: [
      { question: 'Come si gioca in due sullo stesso schermo?', answer: 'È previsto il cooperative a due: il secondo giocatore affianca il primo e attacca con un pulsante tutto suo.' },
      { question: 'Che cosa fa il codice Konami?', answer: 'Digitato al menu del titolo, aggiunge trenta vite e rende la campagna molto meno ostica.' },
      { question: 'Le capsule compaiono sempre nello stesso punto?', answer: 'Sono sistemate in posizioni fisse: colpirle al momento giusto rivela l’arma potenziata che contengono.' },
    ],
    tips: ['Spara verso l’alto mentre corri in avanti per coprire più direzioni.', 'I cancelli sullo sfondo si aprono solo distruggendo la struttura accanto.', 'Nei salti lunghi resta abbassato per non perdere il bersaglio di vista.'],
  },
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997': {
    howToPlay: ['Muoviti con l’analogico, corri con X e salta con il tasto Cerchio.', 'Premi la rotazione per spaccare le casse e colpire i nemici.', 'Raccogli i frutti Wumpa durante i salti per aggiungere vite.', 'Nel livello con l’elicottero guida il veicolo fino al traguardo.'],
    faq: [
      { question: 'Quanti frutti servono per una vita extra?', answer: 'Ogni cento frutti Wumpa raccolti valgono una vita extra, anche nei livelli bonus.' },
      { question: 'La maschera Aku Aku protegge dai danni?', answer: 'Sì, per un breve tratto rende Crash immune, ma l’effetto finisce dopo pochi secondi di gioco.' },
      { question: 'Ci sono livelli extra oltre a quelli principali?', answer: 'Sì, il livello del batterista e quello dell’elicottero, con punteggi registrati separatamente.' },
    ],
    tips: ['Le casse contengono quasi sempre qualcosa: spaccale anche quando non servono.', 'I bersagli spugnosi appena posati rimbalzano, usali per spingerti in alto.', 'Sulle piattaforme strette attendi che l’elicottero si fermi prima di saltare.'],
  },
  'crash-bandicoot-ps1-1996': {
    howToPlay: ['Premi X per saltare e il tasto quadrato per far girare Crash in giro.', 'Corri con l’analogico destro e usa la rotazione per sfondare le casse.', 'Raccogli i frutti Wumpa mentre salti per aggiungere vite e punti.', 'Scendi i gradini di legno saltando di lato per evitare che crollino.'],
    faq: [
      { question: 'Come si arriva a liberare Tawna?', answer: 'Ogni capitolo finisce con uno scontro contro un boss, e quello della giungla si chiude con il gorille capo.' },
      { question: 'I frutti Wumpa danno vite extra?', answer: 'Sì, ogni cento frutti raccolti aggiungono una vita al conteggio della partita in corso.' },
      { question: 'È adatto a chi non ha mai giocato?', answer: 'I primi livelli sono semplici, ma i salti richiedono tempismo e le vite a disposizione sono poche.' },
    ],
    tips: ['Il tempo del salto conta più della velocità: parti dal bordo, non dal centro.', 'Le casse protette si aprono saltandoci sopra con la rotazione.', 'Segui sempre i gradini a fondo livello: portano ai segreti.'],
  },
  'dad-n-me-flash-2005': {
    howToPlay: ['Cammina con le frecce e colpisci con Z e X per pugno e mazzo pesante.', 'Colpisci di fila lo stesso nemico per riempire il contatore di combo.', 'Spargia i bidoni della spazzatura per liberarti quando sei circondato.', 'Contro i capi attacca finché la loro barra di vita non scende.'],
    faq: [
      { question: 'Il gioco contiene violenza sui bambini?', answer: 'Le scene sono esagerate e comiche, in stile cartoon, senza sangue né ferite visibili.' },
      { question: 'Come funziona il contatore di combo?', answer: 'Ogni colpo consecutivo entro un breve intervallo alza il contatore, che torna a zero se smetti di colpire.' },
      { question: 'Si può giocare con la tastiera?', answer: 'Sì, i controlli sono pensati per la tastiera: frecce per muoversi, Z e X per i due tipi di attacco.' },
    ],
    tips: ['Colpisci e arretra subito: restare fermo ti fa circondare in pochi secondi.', 'Il colpo pesante arriva tardi, ma mette a terra i nemici con un colpo solo.', 'I bidoni sparsi nell’arena sono armi improvvisate, non ostacoli da evitare.'],
  },
  'donkey-kong-nes-1983': {
    howToPlay: ['Muoviti con le frecce e usa Su e Giù per salire le scale.', 'Salta sopra i barili che rotolano ed evita le fiamme dei piranha.', 'Prendi il martello quando compare per distruggere barili e nemici.', 'Raggiungi la cima e taglia la rete per liberare Pauline.'],
    faq: [
      { question: 'Si può giocare con il gamepad?', answer: 'Sì, la tastiera e i gamepad supportati dal browser funzionano con lo stesso schema di controlli.' },
      { question: 'Quanti livelli ha la partita?', answer: 'Sono tre schemi di impalcature, ognuno con una disposizione delle scale e un ritmo di barili diverso.' },
      { question: 'I martelli vanno cercati sempre?', answer: 'Non sempre: sono comodi per aprire un varco, ma occupano metà schermo e toglie la possibilità di saltare.' },
    ],
    tips: ['Aspetta che il barilo scenda prima di attraversare la piattaforma.', 'Sul piano inclinato corri e salta in contemporanea, non uno dopo l’altro.', 'Controlla i tubi prima di passarci sotto: il piranha esce a intermittenza.'],
  },
  'double-dragon-advance-gba-2003': {
    howToPlay: ['Muoviti col D-pad e attacca con A verso destra, con B verso sinistra.', 'Combina pugni e calci senza fermarti per far salire il contatore.', 'Raccogli coltelli e botti per aumentare il danno dei tuoi colpi.', 'Quando la combo è piena rilascia la super mossa e abbatti la folla.'],
    faq: [
      { question: 'Quanti giocatori possono giocare insieme?', answer: 'Due: Billy Lee in una posizione e Jimmy Lee nell’altra, con il secondo attacco rivolto verso sinistra.' },
      { question: 'È identico all’originale arcade?', answer: 'No, la versione GBA rielabora i livelli con grafica più curata, mosse nuove e una modalità in più.' },
      { question: 'Come funziona il contatore della combo?', answer: 'Ogni colpo messo a segno entro poco tempo fa salire una barra, che al massimo scarica la super mossa.' },
    ],
    tips: ['Non fermarti a combattere: i nemici arrivano sempre in gruppo.', 'Prendi il coltello dal corpo del nemico sconfitto e usarlo subito.', 'Nei vicoli stretti attacca verso destra: alle tue spalle il campo è libero.'],
  },
  'double-dragon-ii-revenge-nes-1989': {
    howToPlay: ['Il tasto A attacca verso destra, il tasto B verso sinistra, sempre.', 'Premi A e B insieme per saltare e spara un calcio giratorio in aria.', 'Combina pugni e calci in sequenza per costruire la combo più lunga.', 'Raccogli le armi a terra per sconfiggere i capi più ostici.'],
    faq: [
      { question: 'Perché i pulsanti attaccano da un solo lato?', answer: 'È la scelta dei controlli di questa versione: A copre la destra e B la sinistra, quindi devi muoverti per coprire entrambi.' },
      { question: 'Si può giocare in due sullo stesso schermo?', answer: 'Sì, la versione NES consente la cooperazione a due, con un giocatore che attacca verso destra e l’altro verso sinistra.' },
      { question: 'Quante tappe si attraversano?', answer: 'Sono cinque, fra strade urbane, mulini e un ponte, chiuse da uno scontro contro il capo della zona.' },
    ],
    tips: ['Attacca verso il lato che ti lascia libero il campo alle spalle.', 'Il calcio giratorio in aria cancella più nemici di un pugno singolo.', 'Evita i bordi dei tetti: i salti nel vuoto costano una vita preziosa.'],
  },
  'double-dragon-iii-the-sacred-stones-nes-1991': {
    howToPlay: ['Muovi il personaggio con le frecce e attacca con pugni e calci.', 'Combina direzione e tasto d\'attacco per le mosse speciali.', 'Raccogli le armi cadute per abbattere i nemici più resistenti.', 'Completa ogni tappa per ottenere una Pietra Sacra.'],
    faq: [
      { question: 'Quanti personaggi si possono scegliere?', answer: 'Sono tre i fratelli disponibili, ciascuno con stile di lotta e caratteristiche proprie.' },
      { question: 'Quante Pietre Sacre si raccolgono?', answer: 'Tre, una al termine di ciascuna tappa, distribuite in sei livelli a scorrimento laterale.' },
      { question: 'Si può giocare in due?', answer: 'Sì, il secondo giocatore affianca un altro lottatore sullo stesso schermo.' },
    ],
    tips: ['Le armi raccolte sul pavimento durano poco: colpisci e gettale via.', 'Quando il boss si prepara, non restare fermo nella sua traiettoria.', 'Le tappe lunghe richiedono combo imparate bene, non improvvisate.'],
  },
  'double-dragon-v-the-shadow-falls-jaguar-1994': {
    howToPlay: ['Guida il lottatore col pad: direzione più pulsante d\'attacco.', 'Colpisci con pugni e calci, poi le prese scagliano l\'avversario.', 'Tieni premuto il tasto di guardia per bloccare i colpi in arrivo.', 'Sfrutta le mosse speciali quando la barra di vita è ben carica.'],
    faq: [
      { question: 'Quanti giocatori si affrontano su una console?', answer: 'È un incontro uno contro uno: due persone si alternano sullo stesso controller.' },
      { question: 'Come si eseguono le mosse speciali?', answer: 'Servono una direzione e un pulsante premuti insieme, e cambiano da personaggio a personaggio.' },
      { question: 'Su quale console è uscito il gioco?', answer: 'Solo su Atari Jaguar nel 1994, console a 64 bit che lo rende una rarità.' },
    ],
    tips: ['Le mosse speciali richiedono due input: direzione e pulsante, memorizzale bene.', 'Un personaggio con una sola combo affidabile batte chi spinge ogni attacco.', 'Resta ai bordi del ring finché l\'avversario non scopre il bersaglio.'],
  },
  'doudizhu-gcoin-html5-2013': {
    howToPlay: ['Partecipa all\'asta e scegli il ruolo di proprietario o contadino.', 'Seleziona carte uguali o in sequenza, poi conferma la combinazione.', 'Scendi una combinazione più lunga e togli il turno al rivale.', 'Rimetti le carte nel mazzo se non hai una mossa valida.'],
    faq: [
      { question: 'Come si vince un round?', answer: 'Chi scende per primo tutte le carte della propria mano chiude la partita.' },
      { question: 'Che combinazioni si possono scendere?', answer: 'Coppie, terne, scale e bombi con jolly, secondo le regole indicate a schermo.' },
      { question: 'Si giocano soldi veri?', answer: 'No: il sito non tratta denaro, la partita è gratuita contro il computer.' },
    ],
    tips: ['Le scale con jolly sono le mosse più forti: non spenderle presto.', 'Scendi sempre la combinazione più piccola che basta, così ne conservi di grandi.', 'Nel turno da proprietore contale carte: ne hai più degli altri.'],
  },
  'doudizhu-html5-2013': {
    howToPlay: ['Prendi le carte e individua subito le coppie disponibili.', 'Seleziona con il clic le carte che formano la combinazione.', 'Scendi una catena di cinque carte per prendere il comando.', 'Passa il turno se nessuna combinazione è più forte.'],
    faq: [
      { question: 'Si gioca in tre persone?', answer: 'No, sei solo tu: il computer muove le carte dei due avversari.' },
      { question: 'Che cosa sono le bombe?', answer: 'Quattro carte uguali oppure una sequenza di jolly: battono ogni combinazione normale.' },
      { question: 'Come finisce il round?', answer: 'Finisce quando un giocatore scende l\'ultima carta rimasta nella sua mano.' },
    ],
    tips: ['Una catena troppo lunga è uno spreco: taglia le carte inutili.', 'Non usare una bomba per un solo avversario: è uno spreco enorme.', 'Il computer muove anche per i due rivali: sfrutta i suoi errori.'],
  },
  'fifa-2000-major-league-soccer-ps1-1999': {
    howToPlay: ['Guida il calciatore con il pad direzionale e corri con R2 premuto.', 'Passa con il tasto triangolo e tira in porta con il tasto cerchio.', 'Cambia calciatore in difesa e usa lo scatto solo per rincorrere.', 'Avvicinati all\'area e scegli con calma il momento del tiro.'],
    faq: [
      { question: 'Quali squadre si possono usare?', answer: 'Quelle della Major League Soccer, più club internazionali e nazionali presenti nei menu.' },
      { question: 'Si controlla un solo giocatore?', answer: 'Sì, il calciatore selezionato: gli altri in campo si muovono in automatico.' },
      { question: 'Come si segna un gol?', answer: 'Con un tiro in porta corretto: potenza e angolazione contano più del tasto premuto.' },
    ],
    tips: ['Passa corto e basso: i lanci lunghi finiscono quasi sempre intercettati.', 'Tieni R2 premuto solo per sprint brevi, i giocatori si svuotano di fiato.', 'Difendi togliendo il pallone con calma invece di rincorrere l\'attaccante.'],
  },
  'final-fight-3-snes-1992': {
    howToPlay: ['Muovi il personaggio a destra e a sinistra con le frecce.', 'Attacca con pugni, calci e prese: la speciale si carica colpendo.', 'Raccogli tubi e coltelli per colpire i nemici da vicino.', 'Quando la super mossa è carica, usa il super attacco sulla folla.'],
    faq: [
      { question: 'Quanti personaggi si possono usare?', answer: 'Più di uno, e il secondo giocatore può affiancarsi al primo sullo stesso schermo.' },
      { question: 'Come si carica la super mossa?', answer: 'La barra si riempie attaccando i nemici e anche subendo colpi.' },
      { question: 'Che cosa cambia rispetto ai capitoli precedenti?', answer: 'Più percorsi alternativi e personaggi con stili di lotta propri.' },
    ],
    tips: ['Prendi le armi solo quando servono, occupano lo slot di attacco.', 'Dopo il super attacco spostati subito, restare fermi ti espone ai nemici.', 'Nei vicoli stretti colpisci verso l\'alto: i nemici in arrivo cadono in fila.'],
  },
  'fire-emblem-the-blazing-blade-gba-2003': {
    howToPlay: ['Scegli l\'unità e la casella di arrivo entro il suo movimento.', 'Controlla a chi arriva il nemico prima di spostarti in avanti.', 'Ricorda il triangolo: spada batte ascia, lancia batte spada.', 'Usa Oggetto o Rescue per mettere al riparo chi ha poca vita.'],
    faq: [
      { question: 'Che cos\'è il triangolo delle armi?', answer: 'Spade, asce e lance si battono a vicenda: colpisci la classe più debole.' },
      { question: 'Le unità cadute si recuperano?', answer: 'Solo con le medicine: in battaglia chi muore è perso per sempre.' },
      { question: 'A che cosa servono i dialoghi di supporto?', answer: 'Aumentano le statistiche dei due personaggi che si parlano e li spingono a restare insieme.' },
    ],
    tips: ['Metti i cavalieri davanti e gli arcieri dietro: copri chi è fragile.', 'Usa le medicine solo quando servono davvero, non a inizio turno.', 'Guarda sempre che cosa ha equipaggiato il nemico prima di attaccare.'],
  },
  'flame-dragon-knight-2-dos-1995': {
    howToPlay: ['Muovi ogni personaggio entro il limite di caselle consentito.', 'Attacca il nemico dal fianco o da dietro per fare più danno.', 'Curati con le pozioni prima che la linea di fronte ceda.', 'Apri il menu del villaggio e attrezza il gruppo prima di ripartire.'],
    faq: [
      { question: 'Che tipo di gioco è?', answer: 'Un RPG a turni su griglia, con lotta laterale e una trama fantasy.' },
      { question: 'Come si sconfigge il nemico?', answer: 'Eliminando tutte le unità nemiche presenti sulla mappa del livello.' },
      { question: 'Che cosa si trova lungo il percorso?', answer: 'Tesori, armi e alleati che si incontrano nei corridoi del castello.' },
    ],
    tips: ['Metti i magi dietro ai guerrieri, non davanti alle frecce nemiche.', 'Prima di attaccare guarda quante caselle copre il nemico.', 'Controlla i negozi fra un livello e l\'altro: il risparmio d\'oro pesa.'],
  },
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994': {
    howToPlay: ['Scegli l’eroe da portare in missione e muovilo con le frecce.', 'Premi attacco sui nemici entro portata: scegli mossa, magia o oggetto.', 'Verifica la distanza del bersaglio prima di spostarti in avanti.', 'Conferma il turno e lascia muovere i nemici prima di ripartire.'],
    faq: [
      { question: 'Come si svolge un combattimento a turni?', answer: 'Muovi le unità sulla griglia, poi scegli tra attacco, incantesimo o oggetto; quando confermi, i nemici rispondono.' },
      { question: 'Che ruolo hanno magi e arcieri in squadra?', answer: 'I magi fanno danni elevati ma sono fragili, quindi vanno protetti; gli arcieri rendono di più dai punti alti della mappa.' },
      { question: 'Il duello si affronta a turni sullo stesso schermo?', answer: 'No, la campagna per DOS prevede un solo giocatore e una sola squadra da guidare.' },
    ],
    tips: ['Tieni i magi dietro i cavalieri: un colpo nemico li abbatte subito.', 'Sali in quota per far colpire dagli arcieri con più precisione.', 'Curare la squadra tra una battaglia e l’altra evita di entrare già sfavoreggiati.'],
  },
  'from-tv-animation-slam-dunk-2-snes-1995': {
    howToPlay: ['Sul campo muovi l’atleta con le frecce direzionali.', 'Passa al compagno libero e tira al canestro con i tasti dedicati.', 'Doppio tocco sulla direzione per scattare e rubare il possesso.', 'Con la barra piena attiva la mossa speciale del giocatore scelto.'],
    faq: [
      { question: 'Che cos’è il torneo Inter-High?', answer: 'È la competizione fra le scuole superiori: la tua squadra deve superare i turni fino alla finale.' },
      { question: 'Come si ruba il pallone all’avversario?', answer: 'Ti avvicini con le frecce fino al portatore e premi il tasto di steal quando il pallone è a portata.' },
      { question: 'Nel basket si può giocare anche in due sullo stesso schermo?', answer: 'No, la versione per Super Famicom è pensata per un solo giocatore alla volta.' },
    ],
    tips: ['Il turbo consuma fiato: usalo solo per chiudere uno scatto decisivo.', 'Vicino al canestro il tiro ha percentuale più alta che dalla linea lunga.', 'Contro un avversario rapido cambia le coppie in difesa più spesso.'],
  },
  'gals-panic-arcade': {
    howToPlay: ['Sposta la freccia a destra e a sinistra lungo il fondo dello schermo.', 'Premi il tasto di sparo per lanciare il proiettile verso l’alto.', 'Colpisci i blocchi colorati finché l’immagine non appare intera.', 'Evita le palle rimbalzanti: colpire una palla ti costa una vita.'],
    faq: [
      { question: 'Qual è l’obiettivo finale del puzzle?', answer: 'Eliminare tutti i blocchi colorati per portare in vista l’immagine intera che si trova sotto di essi.' },
      { question: 'Che cosa succede se il proiettile tocca una palla?', answer: 'Perdi una vita, quindi conviene aspettare che le palle si allontanino prima di sparare.' },
      { question: 'Il cabinato è per uno o per due giocatori?', answer: 'Prevede due giocatori che si alternano sugli stessi blocchi durante la partita.' },
    ],
    tips: ['Spara quando le palle si accavallano: coprono meno superficie.', 'Parti dai bordi: aprire un varco laterale rende sicuri i tiri successivi.', 'Non tieni premuto il fuoco, ogni colpo sbagliato si paga con una vita.'],
  },
  'geometry-dash-advance-gba-2025': {
    howToPlay: ['Premi il tasto di salto quando il cubo arriva sul bordo del blocco.', 'Tieni premuto il salto per superare più ostacoli di fila.', 'Apri la schermata di pausa con Start e scegli la modalità pratica.', 'Nella modalità infinita il percorso si genera a caso a ogni tentativo.'],
    faq: [
      { question: 'Che differenza c’è rispetto al gioco per cellulare?', answer: 'È un demake su Game Boy Advance: conserva la fisica del mobile e aggiunge molti livelli creati dalla community.' },
      { question: 'Come si attiva la modalità pratica?', answer: 'Premi Start durante la partita per aprire la pausa, poi seleziona l’opzione pratica con il tasto Select.' },
      { question: 'Si può cambiare l’aspetto del personaggio?', answer: 'Sì, l’icona del cubo è modificabile nelle opzioni prima di iniziare il livello.' },
    ],
    tips: ['Le sequenze di punte ravvicinate vanno imparate a memoria prima di proseguire.', 'La modalità pratica lascia ripetere un singolo passaggio con calma.', 'In modalità infinita non esiste traguardo: conta soltanto la distanza percorsa.'],
  },
  'ghost-chaser-densei-snes-1994': {
    howToPlay: ['Scegli tra Makai, Iyo e Belva prima di iniziare il primo livello.', 'Premi attacco per colpire e salto per spostarti in aria.', 'Doppio tocco sulla direzione più attacco per un attacco in corsa.', 'Premi i due tasti insieme per la mossa che ripulisce la folla.'],
    faq: [
      { question: 'Quali sono i tre personaggi giocabili?', answer: 'Makai, Iyo e Belva: ciascuno ha mosse speciali diverse, attivate con direzioni precise.' },
      { question: 'Che cosa fa la mossa speciale?', answer: 'Allontana i nemici che ti circondano ripulendo lo spazio davanti a te, ma consuma parte della barra di energia.' },
      { question: 'Come si esegue una presa?', answer: 'Camminando direttamente contro il nemico lo afferri e lo scagli contro gli altri avversari.' },
    ],
    tips: ['Elimina prima i nemici deboli: restare in campo con la folla è rischioso.', 'L’attacco in corsa raggiunge bersagli distanti senza fermarti a combattere.', 'Contro i capi colpisci prima quello più vicino e tiene la mossa speciale.'],
  },
  'golden-axe-ii-genesis-1991': {
    howToPlay: ['Scegli Ax Battler, Gilius o Tyris: ognuno ha un’arma diversa.', 'Premi attacco e poi salto per creare un attacco aereo sui nemici.', 'Raccogli i libri di magia dei ladri verdi e lancia l’incantesimo.', 'Cavalca la bestia e usa la lancia contro i nemici sul percorso.'],
    faq: [
      { question: 'Quali sono i tre eroi disponibili?', answer: 'Ax Battler con l’ascia, Gilius Thunderhead con il martello e Tyris Flare con la spada.' },
      { question: 'Da dove arrivano gli incantesimi?', answer: 'Dai libri che i ladri verdi lasciano cadere, e servono soprattutto contro i nemizi sciame.' },
      { question: 'Come si affronta Dark Guld?', answer: 'Si affronta alla fine del percorso del castello, alternando attacchi e incantesimi per non restare scoperto.' },
    ],
    tips: ['Conserva la magia per i capi: spenderla sul primo sciame spesso non basta.', 'Sbalzi in avanti per raggiungere i nemici lontani senza fermarti a colpire.', 'Sul ponte stretto il nemico arriva alle spalle, copri il retro spesso.'],
  },
  'grand-theft-auto-2-ps1-1999': {
    howToPlay: ['Muovi il veicolo con le frecce e premi il tasto azione per accelerare.', 'Premi il tasto di fuoco per sparare dal finestrino durante le fughe.', 'Porta a termine i lavori di taxi e le consegne per guadagnare soldi.', 'Entra in un garage: cambi colore alla vettura e la polizia si placa.'],
    faq: [
      { question: 'Come si fa a sfuggire alla polizia?', answer: 'Guidi in un garage dove la vettura viene riciclata: il colore cambia e il livello di ricerca torna a zero.' },
      { question: 'Che tipi di lavoro si possono fare?', answer: 'Taxi, corse di consegna e missioni delle bande, che pagano molto di più ma si attirano l’ira dei rivali.' },
      { question: 'GTA 2 permette il doppio giocatore sullo stesso schermo?', answer: 'No, la campagna su PlayStation è concepita per un solo giocatore alla volta.' },
    ],
    tips: ['I lavori di taxi rendono subito e insegnano la mappa senza attriti.', 'Cambiare il colore dell’auto in un garage evita di farsi inseguire.', 'Non investire i pedoni in centro: il rumore porta la polizia subito.'],
  },
  'grand-theft-auto-chinatown-wars-nds-2009': {
    howToPlay: ['Guida con il D-pad e usa il touch screen per i compiti svolti a piedi.', 'Tocca il telefono per mettere in moto l’auto parcheggiata vicino.', 'Premi i tasti schermo per puntare e lanciare bottiglie incendiarie.', 'Cambia colore alla vettura in un’officina per sfuggire alla caccia.'],
    faq: [
      { question: 'Che differenza c’è rispetto agli altri capitoli?', answer: 'È pensato per Nintendo DS: schermo touch, interfaccia a icone e spazio per una sola avventura.' },
      { question: 'Come si esce dagli inseguimenti?', answer: 'Ti nascondi in un vicolo e cambi colore all’auto in un’officina, così il livello di ricerca scende.' },
      { question: 'Il gioco funziona con la tastiera?', answer: 'Il touch screen è la parte centrale, ma il D-pad copre guida e movimento a piedi.' },
    ],
    tips: ['Prima di un lavoro controlla la zona: le pattuglie girano in certi quartieri.', 'Il traffico cittadino nasconde l’inseguimento meglio delle strade larghe.', 'Spendi i soldi su armi e abiti solo dopo aver messo da parte una riserva.'],
  },
  'grand-theft-auto-london-1969-ps1-1999': {
    howToPlay: ['Cercate i telefoni pubblici in giro per la città e accettate i lavori.', 'Guidate o rubate un\'auto per spostarvi più in fretta in città.', 'Premete il pulsante di accelerazione per scappare alle pattuglie.', 'Nascondetevi negli vicoli finché le stelle si spengono.'],
    faq: [
      { question: 'Quanti lavori si possono completare?', answer: 'L\'espansione contiene una serie di missioni che portano il personaggio nella criminalità londinese, dai compiti facili ai più violenti.' },
      { question: 'Si può giocare con il tastierino?', answer: 'Sì, il gioco si muove con le frecce e il tasto azione, ed è progettato per un solo giocatore.' },
      { question: 'Come si abbassa il livello di ricerca?', answer: 'Lasciate che le pattuglie perdano le vostre tracce oppure usate i simboli di busta nascosti in città.' },
    ],
    tips: ['I vicoli stretti sono utili per sfuggire alle sirene.', 'Prima le missioni semplici: servono a finanziare i lavori successivi.', 'Le stelle alte richiedono mezzi più potenti per uscire dal quartiere.'],
  },
  'grand-theft-auto-ps1-1997': {
    howToPlay: ['Aprite una cabina telefonica e scegliete il lavoro da iniziare.', 'Raggiungete il punto indicato mentre il semaforo è rosso.', 'Premete il tasto azione per colpire o per salire sull\'auto.', 'Scappate dalla polizia finché il cerchio di ricerca non si chiude.'],
    faq: [
      { question: 'Il gioco si può pilotare con il gamepad?', answer: 'Sì, il pad è supportato per guida e azioni, ma il tastierino resta l\'opzione più comoda.' },
      { question: 'Quanti giocatori possono partecipare?', answer: 'È un titolo per un solo giocatore, pensato per essere giocato in singolo.' },
      { question: 'Come crescono i soldi in partita?', answer: 'Completando i lavori accumuli denaro fittizio, usato per comprare armi e pagare i danni.' },
    ],
    tips: ['Impara la mappa: gli isolati servono a tagliare la strada alla polizia.', 'Cambia auto spesso, ogni veicolo lascia un rastro diverso.', 'Nei momenti caldi conviene nascondersi, non sparare in strada aperta.'],
  },
  'harry-potter-and-the-philosopher-s-stone-ps1-2001': {
    howToPlay: ['Camminate con le frecce e usate il tasto azione per correre.', 'Puntate il reticolo e lanciate gli incantesimi con il tasto azione.', 'Usate Flipendo per spostare gli oggetti che ostruiscono il passaggio.', 'Scegliete le risposte nei dialoghi per far avanzare la storia.'],
    faq: [
      { question: 'Gli incantesimi si imparano durante il gioco?', answer: 'Sì, ognuno viene insegnato in un momento preciso della trama e poi resta disponibile per tutto il resto del capitolo.' },
      { question: 'Ci sono momenti in cui bisogna nascondersi?', answer: 'Alcune sezioni richiedono di sgattacolarare via da prefetti e docenti senza farsi notare.' },
      { question: 'Come si affronta la partita di Quidditch?', answer: 'Si guida con i comandi direzionali e l\'obiettivo è segnare più punti dell\'avversario.' },
    ],
    tips: ['Salva spesso: le statue con la civetta sono i punti sicuri del castello.', 'Pratica il mirino in zone libere prima delle sezioni difficili.', 'Le sezioni furtive premiano la pazienza: cammina senza farti vedere.'],
  },
  'hikaru-no-go-gba-2002': {
    howToPlay: ['Scegli una pietra e clicca sull\'intersezione del goban.', 'Cercate di chiudere le pietre avversarie e di creare due occhi liberi.', 'Ogni vittoria sblocca un nuovo avversario e un nuovo capitolo.', 'Conta le pietre e gli spazi liberi prima di ogni tua mossa.'],
    faq: [
      { question: 'Le regole del go sono spiegate nel gioco?', answer: 'Sì, i tutorial introducono le regole passo passo e le richiamano durante la campagna.' },
      { question: 'Il go su Game Boy Advance si può giocare in due?', answer: 'No, ogni incontro si affronta contro un avversario controllato dal gioco, in single player.' },
      { question: 'Si contano le pietre o gli occhi?', answer: ' Vince chi controlla più territorio: le pietre completamente circondate vengono tolte dal gioco.' },
    ],
    tips: ['Un gruppo senza due occhi muore alla prima mossa nemica ben mirata.', 'Ocupa gli angoli: costano meno pietre e resistono meglio.', 'Prima di ogni duello guarda le partite: capisci lo stile dell\'avversario.'],
  },
  'hong-kong-mahjong-html5': {
    howToPlay: ['Pesca la tessera dal muro e valuta la mano che hai in mano.', 'Scarta una tessera che non ti serve per chiudere i quattro gruppi.', 'Dichiara vittoria quando hai i gruppi completi e la coppia.', 'Conta i fan: sotto i tre fan la mano non vale.'],
    faq: [
      { question: 'Il risultato dipende dalla fortuna o dalla strategia?', answer: 'La pesca è casuale, quindi l\'esito finale è casuale e contano solo le scelte che fai. Qui non si scommette denaro.' },
      { question: 'Quante tessere usa il gioco?', answer: 'Il set completo contiene 136 tessere: 108 di numero e 28 d\'onore, divise in quattro giocatori.' },
      { question: 'Che cos\'è il fan?', answer: 'È il punteggio della mano: più combinazioni speciali ha, più vale. Il massimo riconosciuto è dieci fan.' },
    ],
    tips: ['Tieni il conto dei fan mentre scarti: sotto i tre la mano non vale.', 'Chiudi con gruppi completi e coppia: è l\'unico modo base valido.', 'Se chiude un altro giocatore, in questa variante chi ha scartato paga per tutti.'],
  },
  'initial-d-another-stage-cn-gba-2002': {
    howToPlay: ['Scegli il comando al bivio: accelerare, frenare o derapare.', 'Controlla la mappa del tratto per sapere che curva arriva.', 'Riduci la tensione prima delle strozzature, altrimenti esuli.', 'Supera l\'avversario nella posizione migliore all\'uscita della curva.'],
    faq: [
      { question: 'Come funziona il controllo in questo titolo?', answer: 'Non si sterza in continuo: il gioco chiede di scegliere i comandi nei punti chiave del tracciato.' },
      { question: 'È la traduzione cinese del gioco?', answer: 'Sì, questa edizione mostra i testi in cinese e mantiene le stesse regole della versione GBA.' },
      { question: 'Serve un gamepad?', answer: 'Si può giocare con i tasti della tastiera, ma un pad rende più comode le scelte rapide.' },
    ],
    tips: ['Guarda sempre la mappa: ogni curva ha il suo punto di frenata.', 'La derapata va anticipata, non fatta al centro della curva.', 'Tensione bassa, sennò l\'auto esce di pista sul lato esterno.'],
  },
  'initial-d-another-stage-gba-2003': {
    howToPlay: ['Tocca il freno mentre sterzi per iniziare la derapata.', 'Mantieni la rotazione del veicolo finché non apri il gas.', 'Recuperi la traiettoria prima della linea di fondo del tornante.', 'Curva dopo curva, senza errori: la vittoria si decide a fine tratto.'],
    faq: [
      { question: 'Serve la derapata per vincere?', answer: 'Sì, è il cuore del gioco: uscire puliti dalla curva in scivolata conserva la velocità.' },
      { question: 'Si possono migliorare le prestazioni dell\'auto?', answer: 'Con i crediti guadagnati si aggiornano i componenti, rendendo l\'auto più stabile in discesa.' },
      { question: 'Quante persone giocano insieme?', answer: 'È un titolo a un solo giocatore: ogni gara è contro un avversario controllato dal gioco.' },
    ],
    tips: ['Derapa fin dall\'inizio della curva, non a metà.', 'Occhio ai colli: l\'auto sbatte e la corsa si compromette.', 'Una penalità di tempo in curva vale più di un sorpasso azzardato.'],
  },
  'initial-d-ps1-1998': {
    howToPlay: ['Frenate tardi e sterzate subito: la derapata parte dal freno.', 'Scegli il rapporto con la freccia su e giù prima di ogni curva.', 'Tieni il gas costante durante la slide per non perdere velocità.', 'Punta al nitro solo in uscita di curva, mai in mezzo al tornante.'],
    faq: [
      { question: 'Il nitro si può usare in qualsiasi momento?', answer: 'Meglio usarlo in accelerazione dopo la curva: dentro il tornante fa perdere il controllo.' },
      { question: 'C\'è una modalità storia?', answer: 'Sì, il gioco segue gli episodi dell\'anime e permette di migliorare l\'auto tra una gara e l\'altra.' },
      { question: 'Come si imparano le traiettorie?', answer: 'I tornanti sono brevi: una prima corsa lenta serve a capire dove frenare.' },
    ],
    tips: ['Frena con costanza, poi lascia lavorare il freno alla slide.', 'La correzione di sterzo va fatta piccola e continua.', 'Sbagliare la curva costa più tempo di una derapata lenta.'],
  },
  'international-superstar-soccer-pro-ps1-1997': {
    howToPlay: ['Guidate il portatore con le frecce direzionali.', 'Passate col tasto circolare, tirate con X, correte con R2.', 'Cercate il passaggio filtrante verso l\'attaccante libero.', 'Rimettete il pallone al centro del campo per spegnere il ritmo.'],
    faq: [
      { question: 'Quanti giocatori si contendono il campo?', answer: 'È una partita a due squadre sulla stessa console, con undici atleti per parte: ciascuno guida la propria formazione.' },
      { question: 'Come si prepara una partita?', answer: 'Prima del fischio d\'inizio scegli squadra, modulo e titolari, poi regoli il ritmo di gioco che terrà per i novanta minuti.' },
      { question: 'Il risultato dipende dalla fortuna?', answer: 'No: decidono le scelte di passaggio, di corsa e di tiro, nessun sorteggio entra in campo.' },
    ],
    tips: ['Il possesso lento fa perdere tempo: passate corto e aprite spazi.', 'R2 solo in corsa: una frenata sbagliata regala il contropiede.', 'Negli ultimi minuti scendete con una difesa bassa e due centrali.'],
  },
  'international-superstar-soccer-snes-1995': {
    howToPlay: ['Muovete il calciatore con il D-pad, anche in diagonale.', 'Passate, tirate e scivolate in tackle con i tasti azione.', 'Servite in corsa l\'attaccante con un passaggio lungo.', 'Rimandate il pallone al portiere per chiudere il punteggio.'],
    faq: [
      { question: 'Si gioca in due sullo stesso schermo?', answer: 'Sì: due giocatori si contendono la partita, ciascuno con la propria squadra e la propria disposizione in campo.' },
      { question: 'Che cosa si cambia prima del fischio?', answer: 'Il menu iniziale permette di scegliere la nazionale e di sistemare la formazione, decidendo quanti attaccanti e difensori schierare.' },
      { question: 'Serve un gamepad per giocare?', answer: 'Va bene un controller con d-pad e tasti azione, e nelle impostazioni del browser la tastiera può sostituirlo.' },
    ],
    tips: ['Le nazionali hanno schemi diversi: provate a cambiare disposizione.', 'Meglio scaricare che insistere in porta col difensore addosso.', 'Rivedete i tiri: il pallone si stacca dal braccio del portiere.'],
  },
  'jackal-nes-1988': {
    howToPlay: ['Guidate la jeep con le frecce, anche in diagonale.', 'Sparate la mitraglia in avanti e lanciate la granata col tasto B.', 'Passate sopra i prigionieri: la jeep li carica a bordo.', 'Portateli all\'elicottero che attende ai bordi dello schermo.'],
    faq: [
      { question: 'Che cosa bisogna fare dei prigionieri?', answer: 'Devono essere raccolti con la jeep e portati all\'elicottero ai bordi dello schermo, così il punteggio sale e l\'arma si potenzia.' },
      { question: 'Come si muove la schermata di gioco?', answer: 'Le aree si collegano tra loro e lo schermo scorre in orizzontale o in verticale mentre avanza nella base nemica.' },
      { question: 'A cosa servono le granate?', answer: 'Distruggono bunker e veicoli corazzati, aprendo un varco dove la jeep può avanzare senza subire colpi.' },
    ],
    tips: ['Non sparate ai prigionieri: la jeep deve passargli sopra.', 'La granata esplode dove mirate, non dove siete in quel momento.', 'Ricaricate il fucile prima di entrare in una zona fitta di nemici.'],
  },
  'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001': {
    howToPlay: ['Muovete il personaggio con le frecce sulle mappe isometriche.', 'Colpite col tasto d\'attacco; la tecnica speciale è su un altro tasto.', 'Schivate gli attacchi nemici e bevete una pozione quando la vita cala.', 'Riagganzate la spada e le stoffe dall\'inventario prima di ripartire.'],
    faq: [
      { question: 'Come si progredisce nella storia?', answer: 'Completando le missioni che nascono parlando con i personaggi: ogni capitolo sblocca tecniche nuove e un pezzo di storia.' },
      { question: 'I duelli sono a turni o in tempo reale?', answer: 'Sono in tempo reale: si schivano gli attacchi e si risponde subito, alternando colpi leggeri a tecniche di grande danno.' },
      { question: 'Si gioca in più di uno?', answer: 'Un solo giocatore alla volta: la partita si affronta sullo schermo, senza avversari in locale.' },
    ],
    tips: ['Attenzione alle aree: le tecniche nemiche colpiscono in blocco.', 'Investite i punti in una tecnica forte invece che in tre deboli.', 'Tenete sempre una pozione: i dueli contro i capi sono lunghi.'],
  },
  'jin-yong-heroes-2-enhanced-flash-2006': {
    howToPlay: ['Create l\'eroe e distribuite i punti tra forza, agilità e intelletto.', 'Parlate con i personaggi per accettare missioni e raccogliere voci.', 'Imparate le tecniche dai maestri e scegliete quando usarle.', 'Nel duello a turni colpite e difendete per spezzare il vigore nemico.'],
    faq: [
      { question: 'Che cosa distingue questa edizione?', answer: 'È la riedizione ampliata del 2008, con contenuti e tecniche aggiuntivi rispetto alla versione precedente della serie.' },
      { question: 'Le scelte morali cambiano la storia?', answer: 'Sì: la frazione che scegliete orienta gli eventi successivi e decide quali personaggi incontrerete lungo il cammino.' },
      { question: 'Nel duello di Jin Yong Heroes 2 si combatte a turni?', answer: 'No, il giocatore è uno solo; gli altri eroi sono compagni alleati che entrano in battaglia al fianco del vostro.' },
    ],
    tips: ['Allenatevi presto: forza e agilità decidono buona parte dei duelli.', 'Cercate i manuali segreti prima di cambiare mestiere.', 'Non spendete tutto subito: tenete riserve per i capi di zona.'],
  },
  'jin-yong-heroes-3-flash-2009': {
    howToPlay: ['Rispondete al quiz iniziale: i risultati decidono gli attributi.', 'Allenate forza e agilità nei minigame per alzare le statistiche.', 'Cercate un maestro delle Baggari o del Wudang per il qi interno.', 'Nel duello a turni usate le tecniche speciali sul nemico indebolito.'],
    faq: [
      { question: 'Come nasce il personaggio?', answer: 'Da una serie di quiz sulla personalità: le risposte determinano quali attributi e quale scuola di partenza ricevete.' },
      { question: 'Conviene studiare subito una tecnica avanzata?', answer: 'Sì, ma solo dopo aver cresciuto le basi: un qi interno forte rende i duelli molto più sostenibili.' },
      { question: 'Il gioco ha una fine?', answer: 'La campagna procede per eventi con scadenza precisa: trascurarli significa perdere occasioni di storia e ricompense.' },
    ],
    tips: ['Le relazioni con i compagni si costruiscono presto, non a metà.', 'I manuali avanzanti si trovano nei luoghi leggendari del jianghu.', 'Controllate il qi interno: esaurirlo in duello vi lascia indifesi.'],
  },
  'jin-yong-qun-xia-zhuan-dos-1996': {
    howToPlay: ['Create l\'eroe e scegliete i tre attributi iniziali.', 'Viaggiate fra le località leggendarie a piedi e in barca.', 'Parlate con i personaggi per ricevere missioni e cercare segreti.', 'Nel duello a turni usate le tecniche e curate la vita dei compagni.'],
    faq: [
      { question: 'Come si diventa un maestro leggendario?', answer: 'Accumulando esperienza nelle tecniche, allenandovi nelle scuole e completando le missioni che aprono nuove aree.' },
      { question: 'Si possono aggiungere alleati al gruppo?', answer: 'Sì: dopo averli incontrati e aver completato le loro richieste, entrano a far parte della vostra formazione.' },
      { question: 'Come funziona il combattimento?', answer: 'A turni: ognuno dei componenti agisce una volta, usando arti marziali, armi e oggetti fino a esaurire la vita del nemico.' },
    ],
    tips: ['Reclutate un gruppo equilibrato: coprite attacco e guarigione.', 'Pochette tecniche forti valgono più di molte deboli.', 'Curatevi con le pozioni prima dei duelli importanti.'],
  },
  'jojo-s-bizarre-adventure-ps1-1998': {
    howToPlay: ['Scegliete il personaggio e memorizzate attacchi e mosse speciali.', 'Richiamate lo Stand col tasto dedicato durante il duello.', 'Muovetevi con i tasti direzionali e schivate i colpi in arrivo.', 'Ricaricate la barra dello Stand prima delle Super Move decisive.'],
    faq: [
      { question: 'Che cos\'è uno Stand?', answer: 'È l\'entità spirituale che dà a ogni personaggio un moveset diverso: lo evocate col tasto dedicato e lo chiudete quando conviene.' },
      { question: 'Come si vince il duello?', answer: 'Svuotate la barra di vita dell\'avversario prima che lui svuoti la vostra, alternando attacchi base e mosse dello Stand.' },
      { question: 'È un gioco di destrezza o di fortuna?', answer: 'Di destrezza: conta quanto bene leggete le abitudini dell\'avversario e dosate le vostre mosse.' },
    ],
    tips: ['Non lasciate che la barra dello Stand si svuoti: resterete indifesi.', 'Le Super Move vanno dosate, non sparate al primo tokko.', 'Poke con attacchi sicuri per far salire il misuratore.'],
  },
  'jurassic-park-genesis-1993': {
    howToPlay: ['Muovetevi con le frecce e salite le scale premendo in alto.', 'Tirate i dardi per stordire i dinosauri più piccoli.', 'Premete il tasto azione sui terminali per riaccendere i circuiti.', 'Raccogliete le tessere per aprire le porte del centro visitatori.'],
    faq: [
      { question: 'Quanti giocatori può usare Jurassic Park sul Genesis?', answer: 'Il titolo è a giocatore singolo: si guida il dottor Grant attraverso i livelli a scorrimento laterale.' },
      { question: 'È un gioco ufficiale del film del 1993?', answer: 'No, è un action-adventure non ufficiale di BlueSky Software, ispirato alla pellicola di Spielberg.' },
      { question: 'Come si affronta il T-Rex?', answer: 'Non si sconfigge: i dardi lo confondono solo per qualche secondo, quindi conviene scansarlo e cambiare percorso.' },
    ],
    tips: ['Nascondetevi nell\'erba alta quando il T-Rex entra nel raggio di azione.', 'I dardi non si ricaricano: colpite solo chi vi blocca il passaggio.', 'I recinti elettrificati tengono lontani i rapaci, ma consumano batterie.'],
  },
  'king-of-gladiator-arcade-2002': {
    howToPlay: ['Muovetevi con le frecce per non restare intrappolati fra i nemici.', 'Alternate attacco e salto per innescare le combo e i colpi speciali.', 'Raccogliete le armi a terra: cambiano portata e danni degli attacchi.', 'Usate la mossa speciale quando i nemici vi circondano da ogni lato.'],
    faq: [
      { question: 'Si può giocare in due persone su King of Gladiator?', answer: 'Sì, l\'originale da sala è a due posti e i due giocatori si alternano sullo stesso schermo con i propri comandi.' },
      { question: 'A cosa servono le mosse speciali?', answer: 'Eliminano più nemici in una volta sola, ma consumano una quota di vita, quindi vanno dosate con attenzione.' },
      { question: 'Conviene raccogliere subito le armi?', answer: 'Le armi raccolte a terra aumentano portata e danno, ma valgono finché la vita non arriva a zero.' },
    ],
    tips: ['Le mosse speciali costano vita: riservatele alle situazioni disperate.', 'Raccogliere un\'arma abbassa il rischio di morire contro i nemici armati.', 'Le bottiglie di cura vanno tenute per i capi, non per la folla.'],
  },
  'knights-of-valour-plus-arcade-1999': {
    howToPlay: ['Scegliete il guerriero e muovetevi con le frecce lungo la scena.', 'Premete attacco e salto insieme per le mosse che ripuliscono il campo.', 'Raccogliete cibi e armi: le armi danno potenza solo per un po\'.', 'Usate il lancio per colpire i nemici lontani e aprire spazio.'],
    faq: [
      { question: 'Quanti guerrieri si possono scegliere?', answer: 'Più di uno: la scelta avviene all\'inizio e ogni personaggio ha attacchi e mosse speciali proprie.' },
      { question: 'Le armi raccolte durano per sempre?', answer: 'No, hanno una durata limitata e poi spariscono, quindi vanno prese quando servono davvero.' },
      { question: 'Come si tengono lontani i nemici armati?', answer: 'Si usano i lanci per colpirli da lontano e le mosse speciali per non restare circondati.' },
    ],
    tips: ['Le mosse speciali sottraggono vita: usatele con la barra piena.', 'Le super mosse si sbloccano quando il serbatoio della magia è carico.', 'Contro i capi aspettate la fine delle loro mosse prima di attaccare.'],
  },
  'labrador-and-his-friends-nintendo-ds-2009': {
    howToPlay: ['Scegliete il cucciolo, datele un nome e accarezzatelo con lo stilo.', 'Riempite la ciotola e il secchio: la sete pesa quanto la fame.', 'Pettinate con il pennello e sgridate i comandi con il microfono.', 'Portate il cane a passeggio e nei minigiochi per alzare la felicità.'],
    faq: [
      { question: 'Come si dà un ordine al cane?', answer: 'Si pronuncia a voce alta vicino al microfono del DS, quando la barra di riconoscimento è carica.' },
      { question: 'I testi del menu sono in italiano?', answer: 'No: questa versione è la traduzione cinese, quindi menu, indicazioni e comandi vocali arrivano in cinese.' },
      { question: 'I progressi del cucciolo vengono salvati?', answer: 'La pagina è una versione da browser e non garantisce alcun salvataggio, quindi conta solo la sessione aperta.' },
    ],
    tips: ['Un cane stanco o infelice sbaglia i compiti che gli chiedete.', 'Ripetete lo stesso comando a voce alta finché non lo riconosce.', 'Sbloccate gli accessori solo dopo aver capito le sue abitudini.'],
  },
  'life-force-nes-1988': {
    howToPlay: ['Muovetevi con le frecce e tenete premuto il tasto di sparo.', 'Raccogliete le capsule: cambiano laser, velocità e scudo della nave.', 'Cercate i satelliti Option che seguono la nave e raddoppiano i colpi.', 'Nelle sezioni strette rallentate: i proiettili nemici sono fitti.'],
    faq: [
      { question: 'Perché i livelli cambiano orientamento?', answer: 'La nave passa da tratti orizzontali a tratti verticali, servono comandi diversi e altra precisione.' },
      { question: 'Quanti settori attraversa la nave?', answer: 'Sei, compresi tratti dentro un enorme organismo alieno, e l\'ultimo è la tappa più dura.' },
      { question: 'Il pulsante di sparo funziona in automatico?', answer: 'No: tenetelo premuto per sparare in modo continuo e rilasciatelo quando volete smettere.' },
    ],
    tips: ['Lo scudo si consuma colpo dopo colpo, ma vale più di una nave persa.', 'Nelle zone verticali salite lungo i bordi, lontano dalle colonne.', 'Memorizzate le sequenze dei boss prima di tentare il settore finale.'],
  },
  'light-and-darkness-crystal-conflict-nes-2003': {
    howToPlay: ['Parla con i personaggi dei villaggi per aprire la storia e le spese.', 'Nel dungeon scegli gli ordini: attacchi, magie, oggetti, fuga.', 'Controllate i punti magia prima di entrare in una sala di boss.', 'Equipaggiate armi e corazze nuove appena sono in vendita.'],
    faq: [
      { question: 'Questo Final Fantasy IV è ufficiale?', answer: 'No: è una ricostruzione non licenziata di un team indipendente, non una pubblicazione di Square.' },
      { question: 'Come si svolge ogni turno di battaglia?', answer: 'A turni, con una scelta a ogni azione: attacchi, magie, oggetti e fuga, in un ordine che decidi tu.' },
      { question: 'Le battaglie sono casuali?', answer: 'Sì, fuori dai villaggi gli incontri capitano a caso, mentre i capi si affrontano al termine dei dungeon.' },
    ],
    tips: ['Le pozioni curative in inventario salvano la partita più di ogni altra cosa.', 'Raccogliete l\'oro dei nemici caduti per aggiornare subito l\'equipaggiamento.', 'Se un incontro è troppo forte, la fuga costa meno di una sconfitta.'],
  },
  'lilo-stitch-trouble-in-paradise-ps1-2002': {
    howToPlay: ['Saltate con il tasto salto e attacacate con quello d\'attacco.', 'Usate il corpo elastico per afferrarvi ai pali e scavalcare i vuoti.', 'Esaminate l\'ambiente: i dettagli aprono i passaggi bloccati.', 'Raccogliete i collezionabili nascosti tra le rocce e le scogliere.'],
    faq: [
      { question: 'Si gioca da soli?', answer: 'Sì, il titolo è a giocatore singolo e prevede un solo personaggio attivo per volta.' },
      { question: 'Che differenza c\'è rispetto al film?', answer: 'Il gioco prende il personaggio e le isole del film, ma organizza percorsi, enigmi e scontri con creature di laboratorio.' },
      { question: 'I collezionabili servono a qualcosa?', answer: 'Sono oggetti nascosti che sbloccano contenuti bonus, per esempio schermate extra.' },
    ],
    tips: ['Il corpo elastico si allunga anche per afferrare oggetti lontani.', 'Raggruppateli in un angolo: gli avversari si generano dove passi spesso.', 'Guardate il cielo e le fronde: gli angoli alti nascondono spesso i tesori.'],
  },
  'magic-tower-flash-2000': {
    howToPlay: ['Muovetevi di una casella per volta con le frecce.', 'Toccare un mostro avvia uno scontro automatico, fino a chi cede.', 'Aprite le porte colorate con la chiave dello stesso colore.', 'Cercate le scale del piano prima di uscire dalla mappa.'],
    faq: [
      { question: 'Quanti piani ha la torre?', answer: 'Cinquanta, e ognuno nasconde mostri, tesori e collegamenti verso il piano successivo.' },
      { question: 'Il combattimento è casuale?', answer: 'No: quando tocchi un mostro lo scontro si risolve in automatico e la vittoria dipende dalle tue statistiche.' },
      { question: 'Il progresso della torre resta se chiudo la pagina?', answer: 'Questa è una versione da browser: la pagina non assicura che i progressi restino al prossimo rientro.' },
    ],
    tips: ['Prima di combattere valutate vita e difesa del mostro che avete davanti.', 'Le chiavi scarseggiano: aprite solo le porte che servono davvero.', 'Spendete l\'oro nei negozi per armi, scudi e pozioni.'],
  },
  'mahjong-academy-arcade-1989': {
    howToPlay: ['Usa le frecce per spostare la selezione sulle tessere del tuo muro.', 'Premi il tasto di conferma per pescare una tessera dal muro.', 'Scarta la tessera scelta con il tasto scarta e completa i tuoi gruppi.', 'Dichiara la vittoria quando la mano è completa e valida.'],
    faq: [
      { question: 'Quante tessere si pescano e quante se ne scartano?', answer: 'In ogni turno peschi una tessera e ne scarti una; la mano si chiude quando le quattordici coprono quattro gruppi e una coppia.' },
      { question: 'Il risultato dipende dalla fortuna o dalle scelte?', answer: 'La pescata arriva a caso, ma le scelte decidono la mano: contano i gruppi che completi e gli scarti che fai.' },
      { question: 'Si gioca anche a due o in rete?', answer: 'È un arcade per un solo giocatore, con avversari controllati dal computer e capitoli che si aprono in successione.' },
    ],
    tips: ['Getta via le tessere isolate: valgono meno di una coppia già vicina.', 'Guarda gli scarti degli avversari per capire quale genere attende.', 'Le tessere onorifici sono le più contese, non trascurarle.'],
  },
  'mahjong-chao-ji-man-guan-2-arcade-2002': {
    howToPlay: ['Scegli la tessera con le frecce e conferma con il tasto di scelta.', 'Scarta col tasto dedicato: la mano si chiude con quattro gruppi.', 'Completa la coppia finale per dichiarare il punto al tavolo.', 'Rileggi il pannello dei punti: ogni coppia vale un valore diverso.'],
    faq: [
      { question: 'Come funziona il punteggio del tavolo?', answer: 'Ogni sequenza, tripletta o quaterna vale un certo numero di punti e i totali si sommano a fine mano.' },
      { question: 'Si giocano soldi veri in questa versione?', answer: 'No: la categoria è da sala giochi, ma qui non si punta denaro e le tessere si pescano a caso.' },
      { question: 'Le regole sono quelle del mahjong giapponese?', answer: 'No, la versione cinese semplifica alcune regole e mantiene un punteggio più aggressivo sul tavolo.' },
    ],
    tips: ['Le tessere scartate dagli altri sono la lettura più utile della partita.', 'Non inseguire una combinazione sola: copri prima i gruppi facili.', 'Nel dubbio scarta la tessera meno richiesta dagli avversari.'],
  },
  'maplestory-ds-nds-2010': {
    howToPlay: ['Scegli Guerriero, Ladro, Arciere o Mago e segui la sua storia.', 'Usa il pad per saltare e attaccare i mostri con gli attacchi base.', 'Premi i tasti faccia per le abilità speciali della classe scelta.', 'Bevi le pozioni quando la vita scende e apri la mappa del capitolo.'],
    faq: [
      { question: 'Si può giocare a più giocatori insieme?', answer: 'No, la campagna è a un solo giocatore: i quattro eroi si susseguono nei vari capitoli.' },
      { question: 'Il Nintendo DS è compatibile con la serie?', answer: 'È pensato per il Nintendo DS e usa i due schermi per mappa e menu, con lo stilo per alcuni comandi.' },
      { question: 'Come crescono i personaggi?', answer: 'L\'esperienza si accumula sconfiggendo nemici e missioni, e i punti competenza sbloccano l\'albero delle abilità.' },
    ],
    tips: ['La classe scelta cambia i comandi, non la velocità base del personaggio.', 'Porta con te qualche pozione: i nemici dei boss colpiscono forte.', 'Gli oggetti nascosti nelle mappe aprono scorciatoie e tesori.'],
  },
  'mario-and-luigi-superstar-saga-gba-2003': {
    howToPlay: ['Il tasto A muove Mario, il tasto B muove Luigi: tieni due pollici.', 'Nei salti Bros. premi il tasto del fratello al momento giusto.', 'In battaglia colpisci e premi a tempo il tasto del fratello colpito.', 'Usa i punti Bros. per gli attacchi combinati sui nemici più duri.'],
    faq: [
      { question: 'Nel duello con i fratelli, come si attacca a turni?', answer: 'È a turni: attacchi e salti Bros. si eseguono e l\'incontro finisce quando un personaggio perde tutti i PV.' },
      { question: 'È possibile giocare a due sullo stesso schermo?', answer: 'No, la storia si porta avanti da solo: Mario e Luigi si muovono insieme sullo stesso schermo.' },
      { question: 'Si possono salvare i progressi?', answer: 'Su questo sito la partita si avvia da capo ogni volta, il salvataggio della cartuccia non è disponibile.' },
    ],
    tips: ['Colpisci un nemico nel mondo prima della battaglia per un attacco bonus.', 'Le spalle di Mario e Luigi si caricano di punti Bros. durante i salti.', 'Tieni le pozioni: i boss dei capitoli finali spazzano via metà HP.'],
  },
  'mario-kart-64-n64-1996': {
    howToPlay: ['Tieni premuto A per accelerare e usa lo stick per curvare.', 'Premi R mentre sterzi per la derapata e carica il mini-turbo.', 'Raccogli le scatole sugli angoli per ottenere un oggetto casuale.', 'Nell\'ultimo giro tieni banana e guscio per chiudere le porte.'],
    faq: [
      { question: 'Quanti piloti corrono in una gara?', answer: 'Sette avversari gestiti dal computer più il tuo personaggio, per un totale di otto in pista.' },
      { question: 'I personaggi hanno velocità diverse?', answer: 'Sì, cambiano leggermente fra peso, velocità ehandling, quindi ognuno si guida in modo diverso.' },
      { question: 'Le gare si possono vincere con la sola fortuna?', answer: 'No: contano la traiettoria e l\'uso degli oggetti, anche se il contenuto delle scatole è casuale.' },
    ],
    tips: ['La mini-turbo si carica solo se la derapata finisce pulita.', 'Spara il guscio in curva, non in linea retta: colpisce di lato.', 'Attenzione alle superfici blu di Rainbow Road: i bordi scivolano.'],
  },
  'megaman-x-snes-1993': {
    howToPlay: ['Premi B per sparare mentre tieni premuta la freccia di salto.', 'Premi A e poi una direzione per scivolare sul terreno.', 'Tasto Select per scegliere l\'arma e la modalità di lancio.', 'Nei salti sui muri spingi contro la parete per arrampicarti.'],
    faq: [
      { question: 'Conviene fare i livelli in un ordine preciso?', answer: 'No, sono aperti, ma l\'upgrade delle gambe, preso per primo, rende molto più facili gli altri.' },
      { question: 'Come funzionano le armi dei meccanoidi?', answer: 'Ogni boss ha un\'arma dedicata che funziona contro un altro meccanoide, secondo una logica incrociata.' },
      { question: 'X è collegato ai Mega Man originali?', answer: 'La storia si colloca un secolo dopo, con X come robot di Capcom in un futuro più maturo.' },
    ],
    tips: ['Le spalle di X si ricaricano saltando contro i muri.', 'Prendi i potenziamenti nascosti: aprono scorciatoie e spazi extra.', 'Le spese del carico sparso: caricalo solo contro i boss.'],
  },
  'metal-gear-2030-cn-gbc': {
    howToPlay: ['Nel menu apri l\'inventario e scegli l\'equipaggiamento da usare.', 'Usa il pad per muoverti nei corridoi e coprirti dietro gli ostacoli.', 'Premi Start per aprire la mappa e controllare i corridoi sorvegliati.', 'Usa l\'arma del comando solo quando l\'avversario è alle spalle.'],
    faq: [
      { question: 'Il titolo mostrato corrisponde alla versione caricata?', answer: 'Non sempre: la voce usa una ROM tradotta, quindi la schermata iniziale può mostrare un titolo diverso.' },
      { question: 'Si può salvare la partita?', answer: 'La versione su cartuccia ha dei salvataggi; nella versione web la partita riparte da capo.' },
      { question: 'È un gioco d\'azione o un RPG?', answer: 'Un\'action con tratti da RPG: la scheda del personaggio accompagna l\'esplorazione furtiva.' },
    ],
    tips: ['Le guardie odono i colpi: spara solo quando il bersaglio è vicino.', 'Controlla sempre la mappa: le stanze chiuse aprono i piani alti.', 'Su schermo minuscolo, guarda sempre la barra di memoria in alto.'],
  },
  'metal-slug-arcade-1996': {
    howToPlay: ['Premi il tasto di sparo mentre tieni premuto il tasto del salto.', 'Tieni premuto il tasto della ricarica per rifornire l\'arma speciale.', 'Usa la granata quando il nemico è vicino: l\'area dà punti extra.', 'In due, restate vicini per non lasciare indietro il compagno.'],
    faq: [
      { question: 'Metal Slug prevede il secondo giocatore sullo stesso schermo?', answer: 'Sì, il cabinato arcade prevede due giocatori sulla stessa macchina, con schermata e punteggio condivisi.' },
      { question: 'Le armi speciali si ricaricano?', answer: 'No, quando finiscono i proiettili spariscono: vanno usate con criterio sui mezzi corazzati.' },
      { question: 'Come si recuperano i prigionieri?', answer: 'Liberandoli durante l\'avanzata si ottengono punti bonus e una vita extra in caso di sconfitta.' },
    ],
    tips: ['I salti sincronizzati con il partner aprono percorsi più alti.', 'Tieni una granata per i gruppi di soldati: fa più danni del mitra.', 'Nei boss, muoviti più di quanto spari: il colpo che arriva è quello che uccide.'],
  },
  'metal-slug-x-arcade-1999': {
    howToPlay: ['Premi le frecce per correre e saltare sullo scenario.', 'Tieni premuto il pulsante di fuoco per svuotare il mitra.', 'Raccogli le armi pesanti e cambia arma con il tasto apposito.', 'Libera i prigionieri per ottenere punti e oggetti extra.'],
    faq: [
      { question: 'Quante persone giocano contemporaneamente?', answer: 'Il titolo arcade è pensato per due giocatori sullo stesso schermo, che possono alternarsi il controllo del soldato.' },
      { question: 'Come si ottengono le armi più potenti?', answer: 'Le armi pesanti si raccolgono nei contenitori che i nemici lasciano cadere, e restano disponibili per un breve tratto.' },
      { question: 'Ci sono mezzi speciali da pilotare?', answer: 'Sì, il personaggio può lanciare granate e salire su un serbatoio, entrambe armi decisive contro i boss.' },
    ],
    tips: ['Le bombe vanno risparmiate per i gruppi di soldati nemici.', 'Il serbatoio col tank protegge, ma si distrugge in fretta.', 'Raccogliere i prigionieri dà munizioni e vita extra.'],
  },
  'mother-2-deluxe-snes-1994': {
    howToPlay: ['Parla con gli abitanti di ogni città per ottenere indizi.', 'In battaglia scegli fra Colpisci, psi, oggetti e fuga.', 'Apri cassonetti e cassetti: molti oggetti restano nascosti.', 'Salva spesso al telefono, prima di entrare in una zona nuova.'],
    faq: [
      { question: 'Mother 2 Deluxe è un titolo ufficiale Nintendo?', answer: 'No, è una modifica non ufficiale di un appassionato del gioco originale, senza licenza e senza rilascio Nintendo.' },
      { question: 'Come si svolge il duello a turni?', answer: 'Scegli l\'azione, la esegui, e solo dopo subisci la risposta del nemico se la tua scelta si rivela debole.' },
      { question: 'Il gioco è identico all\'originale?', answer: 'La base resta la stessa, ma ci sono zone e incontri in più e la difficoltà è più dura di quanto ricordi.' },
    ],
    tips: ['Usa psi come PK Fire contro i nemici, ma cura prima chi è debole.', 'Gli incontri casuali si evitano colpendoli sul campo.', 'Cambia le armi appena trovi un oggetto nuovo in città.'],
  },
  'murdoku-html5-2026': {
    howToPlay: ['Leggi gli indizi e barrate subito le caselle impossibili.', 'Colloca un sospetto solo se nessun indizio lo contraddice.', 'Risolvi tutte le righe e le colonne del riquadro.', 'L\'ultima casella libera indica chi ha commesso l\'omicidio.'],
    faq: [
      { question: 'È un gioco di logica o di fortuna?', answer: 'Di logica pura: la griglia ha una sola soluzione e non esiste alcuna estrazione casuale che decida il caso.' },
      { question: 'Quanto tempo serve per chiudere un caso?', answer: 'I casi brevi si risolvono in pochi minuti, nei libri più lunghi gli indizi si combinano e serve più ragionamento.' },
      { question: 'Serve conoscere il sudoku per giocare?', answer: 'Non per forza: se conosci la logica di righe e colonne, il resto è semplice deduzione sul delitto.' },
    ],
    tips: ['Parti dagli indizi più restrittivi, lascia gli altri per dopo.', 'Controlla due volte ogni collocazione prima di andare avanti.', 'Il caso si chiude solo quando resta un solo sospetto libero.'],
  },
  'naruto-shippuden-ultimate-impact-psp-2011': {
    howToPlay: ['Muoviti con l-analogico e corri verso il nemico indicato.', 'Premi il tasto di attacco e aggancia il bersaglio vicino.', 'Con il chakra pieno, rilascia il ninjutsu dal tasto dedicato.', 'Usa guardia e sostituzione per non prendere colpi.'],
    faq: [
      { question: 'Quali personaggi sono disponibili in missione?', answer: 'I roster cambiano da capitolo a capitolo: ogni missione limita i personaggi disponibili e ognuno ha un moveset proprio.' },
      { question: 'Si combatte in gruppo o uno alla volta?', answer: 'Le aree si affrontano a ondate di nemici minori, poi arriva il boss che si combatte da solo.' },
      { question: 'Serve conoscere la serie per giocare?', answer: 'Non indispensabile: i comandi sono semplici, anche se conoscere i personaggi aiuta a capire le tecniche.' },
    ],
    tips: ['Spara prima ai nemici deboli per riempire il serbatoio del chakra.', 'Rompi la guardia del boss con un ninjutsu, non a pugni.', 'Nel combattimento ravvicinato muoviti più di quanto spari.'],
  },
  'nba-jam-2000-n64-1999': {
    howToPlay: ['Usa il turbo per scattare verso il canestro in attacco.', 'Passa la palla al compagno per un canestro più facile.', 'Premi il tasto di tiro mentre l\'avversario è in aria.', 'Sposta la palla con le spalle per proteggerti dal difensore.'],
    faq: [
      { question: 'Quanti giocatori si affrontano in partita?', answer: 'Sono due contro due sullo stesso schermo: un giocatore con la CPU o con un amico sullo stesso pad.' },
      { question: 'Il turbo è disponibile in ogni momento?', answer: 'Sì, ma consuma la barra di turbo: recuperarla richiede tempo, quindi non serve per tutto il match.' },
      { question: 'Il risultato dipende dalla fortuna o dalla bravura?', answer: 'Dalla bravura: i tiri si scelgono e si eseguono, nessuna estrazione casuale decide il punteggio finale.' },
    ],
    tips: ['Canestri consecutivi senza subire punti accendono lo scatto.', 'Schiva le spinte difensive quando il possesso è tuo.', 'Sul finire del tempo recupera la palla e corri in contropiede.'],
  },
  'neighbours-from-hell-flash-2003': {
    howToPlay: ['Guarda il percorso del vicino e memorizza i tempi.', 'Posa banana e colla sulla strada che lui rifa ogni giorno.', 'Ritirati in un armadio quando il signor Rottweiler torna.', 'Combina più scherzi prima che finisca il tempo della ripresa.'],
    faq: [
      { question: 'Si può giocare in più persone insieme?', answer: 'No, è un gioco a un solo giocatore: gli scherzi si attivano uno alla volta, in sequenza.' },
      { question: 'Come si fa a non farsi scoprire?', answer: 'Il vicino segue sempre la stessa routine: basta contare i secondi che passano fra un giro e l\'altro.' },
      { question: 'Il punteggio conta qualcosa?', answer: 'Sì, più scherzi combinati valgono di più e la puntata si chiude quando la troupe finisce le riprese.' },
    ],
    tips: ['Prepara i moduli in anticipo: il tempo scorre anche durante la posa.', 'Il petardo rumoroso richiede una distanza di sicurezza.', 'Se un piano va storto, prova subito una combinazione diversa.'],
  },
  'nekketsu-kakutou-densetsu-nes-1992': {
    howToPlay: ['Scegli il personaggio e la direzione con le frecce.', 'Premi il tasto di pugno per una sequenza veloce.', 'Il tasto speciale rilascia la mossa unica del personaggio.', 'Premi su per saltare sopra l\'attacco basso.'],
    faq: [
      { question: 'Si può giocare in due sullo stesso schermo?', answer: 'Dipende dal player che usi nel browser: il titolo resta un duello uno contro uno, e le opzioni per più persone le dà il tuo emulatore.' },
      { question: 'Ogni personaggio ha le stesse mosse?', answer: 'No, ognuno ha il proprio set di mosse: alcuni colpiscono più forte, altri sono più veloci nei movimenti.' },
      { question: 'La vittoria si decide con la fortuna o con la tecnica?', answer: 'No, è un gioco di abilità: la vittoria si costruisce scegliendo il momento giusto per attaccare e coprirsi.' },
    ],
    tips: ['Le mosse speciali vanno dosate, non spaparate a caso.', 'Resta vicino per colpire prima che l\'altro si allontani.', 'Cambia approccio fra un round e l\'altro per non farti leggere.'],
  },
  'new-super-mario-bros-nds-2006': {
    howToPlay: ['Tieni premuto il tasto a schermo per correre più in fretta.', 'Premi B mentre corri per fare il salto a rotazione.', 'Tocca il touch screen per accantonare un oggetto speciale.', 'Premi Start per aprire la mappa del mondo corrente.'],
    faq: [
      { question: 'Quanti mondi ci sono da attraversare?', answer: 'Otto, e ognuno si chiude con uno scontro contro Bowser che apre il mondo successivo.' },
      { question: 'Che differenza c\'è rispetto ai capitoli precedenti?', answer: 'I livelli alternano fasi in due dimensioni a passaggi tridimensionali, e gli oggetti si possono accantonare sul touch screen.' },
      { question: 'Il multiplayer funziona con una sola cartuccia?', answer: 'Sì, la modalità locale su Nintendo DS usa una sola cartuccia e fino a quattro dispositivi.' },
    ],
    tips: ['I mattoni con le lucertole regalano monete, ma solo una volta.', 'Le monete stella si raccolgono in zone che sembrano vuote.', 'Le uscite segrete portano a percorsi molto più brevi.'],
  },
  'onet-master-html5': {
    howToPlay: ['Clicca una tessera per selezionarla.', 'Scegli la sua gemella collegata da un percorso libero.', 'La rotta può cambiare direzione al massimo due volte.', 'Ripeti finché la griglia non si svuota.'],
    faq: [
      { question: 'Quante direzioni può avere il percorso?', answer: 'Al massimo due cambi di direzione, sempre attraverso celle vuote.' },
      { question: 'Il gioco si può giocare in due persone?', answer: 'No, è pensato per un solo giocatore alla volta sullo stesso schermo.' },
      { question: 'Cosa succede quando non esistono più abbinamenti?', answer: 'La partita termina: conviene aprire il campo prima di arrivare a quel punto.' },
    ],
    tips: ['Svuota prima i bordi: tengono aperte le coppie interne.', 'Le tessere in un incrocio possono bloccare due coppie insieme.', 'Quando restano poche mosse, controlla gli angoli.'],
  },
  'paperboy-n64-1999': {
    howToPlay: ['Pedala con le frecce e sterza tra le auto in arrivo.', 'Tieni premuto il lancio per puntare alla cassetta postale.', 'Rilascia quando il miratore è sopra la bocca della cassetta.', 'Consegna i fogli agli abbonati prima che finisca il tempo.'],
    faq: [
      { question: 'Come si lancia il giornale?', answer: 'Tieni premuto il tasto di lancio e rilasciale sulla cassetta giusta.' },
      { question: 'Quanti giocatori può affrontare la partita?', answer: 'È un gioco per un solo giocatore, pensato per il percorso in prima persona.' },
      { question: 'I progressi vengono salvati?', answer: 'La partita si conclude al termine del giro; niente denaro, niente scommesse.' },
    ],
    tips: ['I non abbonati hanno finestre: un foglio rotto costa punti.', 'Nei giorni di pioggia il lancio sbaglia direzione più spesso.', 'I cani sui prati ti fanno perdere tempo prezioso.'],
  },
  'parasite-eve-ps1-1998': {
    howToPlay: ['Muoviti con la levetta e ruota la camera attorno a Aya.', 'Tieni premuto per caricare il reticolo, poi rilascia e spara.', 'Attiva un attacco quando il giudizio ATB è carico.', 'Usa i terminali per potenziare l\'arma e cura le ferite.'],
    faq: [
      { question: 'Il combattimento è a turni o in tempo reale?', answer: 'È in tempo reale: ci si muove sul campo e si mira con il reticolo.' },
      { question: 'Come funziona il giudizio ATB?', answer: 'Si carica nel tempo e, quando è pieno, sblocca attacchi e potenziamenti.' },
      { question: 'È possibile giocare in due sullo stesso schermo?', answer: 'No, la storia è pensata per un solo giocatore alla volta.' },
    ],
    tips: ['Ricarica spesso i salvataggi: i capi hanno più fasi.', 'Le mosse ad area sono letali: continua a muoverti in giro.', 'Gli oggetti curativi vanno risparmiati per i boss.'],
  },
  'pipi-and-bibis-other-1991': {
    howToPlay: ['Muovi Pipi o Bibi con le frecce e salta in alto.', 'Scendi attraverso i vuoti per raggiungere il piano inferiore.', 'Piazza la bomba a timer sul terminale di ogni piano.', 'Torna all\'ascensore prima che il conto alla rovescia arrivi a zero.'],
    faq: [
      { question: 'Quanti giocatori servono per un livello?', answer: 'Uno solo, ma il gioco è pensato per due, Pipi e Bibi, in alternanza.' },
      { question: 'Che cos\'è lo Shredder Beam?', answer: 'È il raggio laser a corto alcance che immobilizza i nemici per qualche secondo.' },
      { question: 'Ogni round di Pipi & Bibi ha un tempo limite?', answer: 'Sì, ogni piano ha un conto alla rovescia: se finisce, l\'edificio esplode.' },
    ],
    tips: ['Il laser blocca i pattuglieri: sparalo prima di attraversare.', 'Inizia dall\'alto: così eviti di risalire i piani.', 'L\'ascensore si attiva solo con tutte le bombe piazzate.'],
  },
  'pixeltris-html5-2026': {
    howToPlay: ['Sposta i pezzi a sinistra e a destra con le frecce.', 'Ruota con il tasto su o con il pulsante di rotazione.', 'Scendi più in fretta con la caduta veloce quando hai fretta.', 'Completa una riga intera per farla sparire e guadagnare punti.'],
    faq: [
      { question: 'Come si ruota un tetromino?', answer: 'Con il tasto freccia in alto o con il pulsante di rotazione a schermo.' },
      { question: 'Si può giocare con il touch?', answer: 'Sì, i controlli a schermo permettono di muovere e ruotare i pezzi.' },
      { question: 'Il gioco accelera?', answer: 'Sì, la caduta diventa più rapida man mano che il punteggio sale.' },
    ],
    tips: ['Mantieni la pila bassa: i vuoti profondi si riempiono male.', 'Con la velocità alta, la riga si chiude in pochi pezzi.', 'Una combinazione multipla vale più di due righe separate.'],
  },
  'pok-mon-heartgold-version-nds-2009': {
    howToPlay: ['Parla con il prof. Oak per scegliere il Pokémon iniziale.', 'Attraversa i corridoi di Johto con la croce direzionale.', 'Combatti in turno scegliendo mossa, oggetto o cambio.', 'Apri il menu con Start per cambiare la squadra e gli oggetti.'],
    faq: [
      { question: 'Quante palestre ci sono nella regione?', answer: 'Otto, più i quattro maestri dell\'Elite Four che chiudono la Lega.' },
      { question: 'Si può giocare con il touch screen del Nintendo DS?', answer: 'Sì, il touch screen della console supporta i menu e la mappa.' },
      { question: 'Il Pokémon può uscire dalla sua palla?', answer: 'Dopo la Palestra poké, quello scelto può seguirti fuori dalla palla.' },
    ],
    tips: ['Le palestre accettano solo Pokémon del tipo giusto: leggile bene.', 'Curati al Centro Pokémon prima di ogni lotta contro un capo.', 'Cattura i Pokémon selvatici con le palle finché ne hai.'],
  },
  'pokemon-emerald-gba-2004': {
    howToPlay: ['Scegli il Pokémon iniziale dal prof. Birch a Hoennville.', 'Usa la croce direzionale per esplorare e il tasto A per parlare.', 'In battuta scegli tra attacco, oggetto, cambio e fuga.', 'Usa le macchine nascoste per aprire strade bloccate.'],
    faq: [
      { question: 'Come si catturano i Pokémon selvatici?', answer: 'Indeboliscili con le mosse e poi usa una pokéball con la mano giusta.' },
      { question: 'Quanti distintivi servono per la Lega?', answer: 'Otto, uno per ogni palestra della regione di Hoenn.' },
      { question: 'Cosa sono le macchine nascoste?', answer: 'Strumenti che si usano su rocce o acqua per aprire nuove zone.' },
    ],
    tips: ['I vantaggi di tipo contano più del livello: acqua contro fuoco.', 'Allenati in squadre equilibrate invece di puntare su un solo Pokémon.', 'Le strutture della Battle Frontier richiedono una squadra preparata.'],
  },
  'pokemon-firered-game-boy-advance-2004': {
    howToPlay: ['Scegli il tuo primo Pokémon parlando con il prof. Oak.', 'Esplora l\'alta erba e le grotte con la croce direzionale.', 'In battuta scegli attacco, oggetto, cambio o fuga.', 'Torna al Centro Pokémon per guarire la squadra.'],
    faq: [
      { question: 'Dove si trovano i Pokémon selvatici?', answer: 'Nell\'alta erba delle strade, nelle grotte e nelle caverne.' },
      { question: 'Si può scambiare Pokémon con un amico?', answer: 'Sì, il cavo di collegamento del Game Boy Advance permette gli scambi.' },
      { question: 'Come funzionano i Centri Pokémon?', answer: 'Curano la squadra e restituiscono le mosse usate durante le lotte.' },
    ],
    tips: ['Una squadra di tre tipi diversi batte una squadra monocritica.', 'Cattura prima di allenarti: il Pokédex si riempie durante il viaggio.', 'Il tunnel sotto il fiume si apre con la bicicletta.'],
  },
  'pokemon-gold-gbc-1999': {
    howToPlay: ['Scegli lo starter al laboratorio del professor Oak.', 'Cattura i Pokémon selvatici con le Palline nelle rotte di Johto.', 'Affronta i trainer per ottenere gli otto distintivi delle palestre.', 'Curati al Centro Pokémon prima di ogni palestra: è gratis.'],
    faq: [
      { question: 'Pokémon Oro o Pokémon Gold?', answer: 'Lo stesso gioco: Oro è il titolo italiano, Gold quello originale inglese usato nel resto del mondo.' },
      { question: 'Quanto costa curare la squadra?', answer: 'Nulla: ogni Centro Pokémon riporta i Pokémon alla salute e restituisce le mosse usate, senza costi né riserve.' },
      { question: 'Quanti distintivi servono?', answer: 'Otto, uno per ogni palestra della regione: solo dopo l’ottavo si aprono le porte della Lega Pokémon.' },
    ],
    tips: ['Una squadra con molti tipi regge meglio di una monocritica.', 'Curati spesso nei Centro Pokémon: è il modo più rapido per rimettere in gioco la squadra.', 'Le Palline scarseggiano: non buttarle su Pokémon troppo deboli.'],
  },
  'pokemon-leafgreen-game-boy-advance-2004': {
    howToPlay: ['Scegli il Pokémon iniziale nella stanza del professor Oak.', 'Cattura i Pokémon selvatici con le Palline, una per esemplare.', 'Affronta i trainer: ogni battaglia a turni premia il tipo giusto.', 'Raggiungi le palestre per ottenere i distintivi, poi la Lega Pokémon.'],
    faq: [
      { question: 'Quanti Pokémon posso portare in squadra?', answer: 'Sei creature: puoi alternarle in battaglia e lasciare al riposo quelle indebolite.' },
      { question: 'Come funziona l\'evoluzione?', answer: 'Ogni Pokémon evolve a certi livelli con una pietra specifica e in forme più potenti al livello successivo.' },
      { question: 'Posso salvare la partita?', answer: 'Dipende dall\'emulatore: il salvataggio passa dal browser e dalla ROM che stai usando.' },
    ],
    tips: ['Cattura un tipo per ogni debolezza: la copertura vale più del livello.', 'Usa le mosse di tipo Acqua contro i Pokémon di tipo Fuoco.', 'Livella tutta la squadra, non soltanto il primo membro.'],
  },
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005': {
    howToPlay: ['Rispondi al quiz di personalità per diventare un Pokémon.', 'Scegli il compagno e prendi la prima missione alla bacheca.', 'Cammina di una casella per turno e scendi le scale del piano.', 'Mangia il cibo a terra: la pancia vuota indebolisce i tuoi colpi.'],
    faq: [
      { question: 'Che differenza c\'è tra un turno e l\'altro?', answer: 'Ogni mossa consuma tempo: camminare, mangiare e attaccare fanno muovere anche i nemici.' },
      { question: 'Posso giocare con più persone insieme?', answer: 'No, la partita è pensata per un solo giocatore e il compagno lo controlla il gioco.' },
      { question: 'Come si recupera un Pokémon in pericolo?', answer: 'Prendi una missione di soccorso alla bacheca e raggiungi il piano indicato in tempo.' },
    ],
    tips: ['Non lasciare che la pancia si svuoti: il cibo a terra è gratis.', 'Impara le mosse di tipo contro i nemici giusti, non solo la forza.', 'Porta pochi oggetti: uno zaino pieno rallenta ogni passo.'],
  },
  'pokemon-ruby-gba-2002': {
    howToPlay: ['Parla con i personaggi di ogni città per aprire nuove rotte.', 'Cattura i Pokémon selvatici con le Palline e schierali in sei.', 'Combatti a turni sfruttando i vantaggi di tipo.', 'Usa le macchine nascoste per spostare rocce e aprire i varchi.'],
    faq: [
      { question: 'Quanti membri può avere la squadra?', answer: 'Sei creature, e dalla scheda personale controlli tipo, mosse e statistiche.' },
      { question: 'A cosa servono le macchine nascoste?', answer: 'Spostano rocce e aprono varchi: servono per esplorare i corridoi e raggiungere le grotte.' },
      { question: 'È una partita lunga?', answer: 'Sì, la campagna copre l\'intera regione e prosegue anche nei combattimenti facoltativi.' },
    ],
    tips: ['Porta antidoti e pozioni: gli status rovinano i turni dopo.', 'Controlla i tipi prima di scegliere chi mandare in campo.', 'Livella in modo uniforme, così nessun membro resta indietro.'],
  },
  'pokemon-team-rocket-game-boy-advance-2000': {
    howToPlay: ['Recati al quartier generale e accetta le missioni disponibili.', 'Infiltrati nelle palestre e ruba i Pokémon degli allenatori.', 'Combatti a turni per dimostrare il tuo valore all\'organizzazione.', 'Nasconditi e sfuggi all\'attenzione delle guardie.'],
    faq: [
      { question: 'Questo gioco è un titolo ufficiale?', answer: 'No, è una modifica non ufficiale di una ROM: nessuna uscita di Game Freak corrisponde.' },
      { question: 'I Pokémon rubati si usano normalmente?', answer: 'Entrano in squadra come gli altri e partecipano alle battaglie a turni.' },
      { question: 'Le guide esterne valgono per tutte le versioni?', answer: 'No, mappa e missioni cambiano da ROM a ROM, quindi controlla il file che stai usando.' },
    ],
    tips: ['Prima i Pokémon deboli: una squadra minima è più facile da gestire.', 'Evita gli scontri inutili, ogni battaglia persa costa risorse.', 'Ricorda i tipi: una squadra sbilanciata perde le prime sfide.'],
  },
  'prince-of-persia-the-sands-of-time-java-2003': {
    howToPlay: ['Usa le frecce per correre, saltare e arrampicarti sui bordi.', 'Premi il tasto di attacco per colpire le creature di sabbia.', 'Blocca e rotola per schivare i colpi e i passaggi letali.', 'Sfrutta il riavvolgimento per superare un trabocchetto impossibile.'],
    faq: [
      { question: 'Il gioco è in 3D come quello console?', answer: 'No, la versione Java ME è un platformer 2D a scorrimento laterale, ridotto per il telefono.' },
      { question: 'Come funziona il riavvolgimento?', answer: 'L\'arma speciale riporta indietro di pochi secondi quando sbagli un salto o un attacco.' },
      { question: 'Le riserve di sabbia si ricaricano?', answer: 'Non da sole: si raccolgono nei recipienti sparsi lungo i livelli.' },
    ],
    tips: ['Guarda il fondo del pozzo prima di saltare, i gradini ingannano.', 'Affronta una creatura alla volta, così non spreche sabbia.', 'Affronta le trappole rallentando il tempo, è più sicuro.'],
  },
  'professor-layton-and-the-curious-village-nds-2007': {
    howToPlay: ['Tocca l\'icona della scarpa per spostarti tra i luoghi.', 'Parla con gli abitanti toccandoli sullo schermo.', 'Scrivi la risposta con lo stilo e conferma con OK.', 'Usa il taccuino per annotare gli indizi trovati.'],
    faq: [
      { question: 'Servono due giocatori?', answer: 'No, si gioca in un\'unica schermata usando il touch screen del Nintendo DS.' },
      { question: 'Cosa succede se sbaglio un quesito?', answer: 'Perdi parte dei Picarat, i punti che misurano la bravura, ma puoi riprovare la risposta.' },
      { question: 'Le monete-suggerimento si trovano tutte?', answer: 'Sono sparse in giro: toccare gli oggetti sospetti ne rivela molte durante l\'esplorazione.' },
    ],
    tips: ['Conta i Picarat prima di confermare una risposta.', 'Raccogli le monete-suggerimento in ogni visita, non solo in una.', 'Appuntati gli indizi: le enigmi hanno quasi sempre una pista.'],
  },
  'ra2web-html5-2026': {
    howToPlay: ['Seleziona edifici e unità dalla barra laterale.', 'Costruisci centrale e raffineria per mettere in moto l\'economia.', 'Metti i minatori sui ghiacciai per rifornire l\'oro.', 'Attacca con l\'esercito finché la base avversaria regge.'],
    faq: [
      { question: 'Quanti giocatori può gestire?', answer: 'Prevede partite fino a quattro giocatori in contemporanea sulla stessa mappa.' },
      { question: 'È un gioco ufficiale?', answer: 'No, è un progetto browser non ufficiale basato su Command & Conquer: Red Alert 2.' },
      { question: 'Servono i file del gioco originale?', answer: 'Sì, la versione caricata nel browser usa le risorse del gioco originale, che devono essere presenti.' },
    ],
    tips: ['Espandi l\'economia prima di lanciare l\'attacco frontale.', 'Copri le raffinerie con torri e non esporle.', 'Mixa fanteria, artiglieria e unità antiaereo.'],
  },
  'rainbow-six-rogue-spear-gba-2002': {
    howToPlay: ['Scegli l\'agente e assegna un obiettivo dalla plancia.', 'Fai avanzare la squadra fino alle stanze da mettere in sicurezza.', 'Ordina di tenere la posizione dietro le coperture.', 'Assicurati che nessun bersaglio resti attivo nella stanza.'],
    faq: [
      { question: 'Si gioca con un solo giocatore?', answer: 'Sì, la squadra è al tuo comando e si muove a turni.' },
      { question: 'Come si sconfigge un nemico?', answer: 'Con l\'arma da fuoco e le raffiche scelte dai menu, mirate solo a bersagli in vista.' },
      { question: 'Le missioni hanno dei limiti di tempo?', answer: 'Alcune sì: se il tempo scade la missione fallisce e va riavviata da capo.' },
    ],
    tips: ['Muovi un agente per volta, gli altri restino al coperto.', 'Controlla l\'angolo prima di aprire la porta di una stanza.', 'Gli ostaggi scambiati sono un buon segnale di avanzamento.'],
  },
  'resident-evil-2-n64-1985': {
    howToPlay: ['Muoviti con l’analogico sinistro e mira con i tasti C.', 'Premi A per raccogliere gli oggetti e B per usare le armi.', 'Apri l’inventario con la Z e combina munizioni e medicine.', 'Raggiungi il laboratorio sotterraneo per chiudere la vicenda.'],
    faq: [
      { question: 'Quali armi ha Leon all’inizio?', answer: 'Solo la pistola: le altre armi si trovano esplorando la centrale.' },
      { question: 'Come si salva la partita?', answer: 'Con gli inchiostri, ai macchinari da dattilografiare sparsi nella mappa.' },
      { question: 'Resident Evil 2 su N64 richiede un gamepad?', answer: 'No, nel browser frecce e tasti della tastiera bastano per giocare.' },
    ],
    tips: ['Gli inchiostri sono scarsi: salvate solo ai macchinari utili.', 'Con l’inventario vuoto schivate i nemici invece di sparare.', 'Raccogliete subito le chiavi, aprono le porte a serratura.'],
  },
  'resident-evil-3-nemesis-ps1-1999': {
    howToPlay: ['Premi X per mirare e triangolo per sparare con l’arma selezionata.', 'Premi quadrato per schivare un colpo di Nemesis al momento giusto.', 'Digita sui macchinari per salvare, servono gli inchiostri.', 'Scorri l’inventario con triangolo e cerchio per scegliere la voce.'],
    faq: [
      { question: 'Chi è davvero il Nemesis?', answer: 'Una creatura bioingegneristica che insegue Jill per tutta la città.' },
      { question: 'Resident Evil 3 prevede due giocatori sullo stesso schermo?', answer: 'No, questa versione per PlayStation è pensata per un solo giocatore.' },
      { question: 'Dove conviene salvare?', answer: 'Nei negozi e in altri punti con macchina da scrivere, prima di girare gli angoli.' },
    ],
    tips: ['La mappa del centro città si apre dal menu durante la partita.', 'Quando compare la sagoma di Nemesis, corre e spara alle spalle.', 'Prendi le munizioni leggere: il lanciagranate consuma scorte veloci.'],
  },
  'rhythm-heaven-nds-2008': {
    howToPlay: ['Tocca lo schermo a ritmo con la musica, senza anticipare.', 'Scorri in basso quando compare la freccia e scuoti nelle sequenze.', 'Premi A quando il cerchio si chiude attorno al personaggio.'],
    faq: [
      { question: 'Servono le cuffie per giocare bene?', answer: 'Sì, il ritmo si percepisce molto meglio in cuffia che dagli altoparlanti.' },
      { question: 'Quante sfide contiene la raccolta?', answer: 'Oltre trenta minigiochi, con livelli di difficoltà via via più alti.' },
      { question: 'Si gioca anche da soli?', answer: 'Sì, ogni minigioco si affronta in solitaria sul DS.' },
    ],
    tips: ['Guarda la prova iniziale: mostra i comandi prima della sfida.', 'Segui la melodia con la testa, la musica guida più dei grafici.', 'Meglio aspettare il tempo esatto che premere tutto di fretta.'],
  },
  'rhythm-tengoku-japan-gba-2006': {
    howToPlay: ['Premi A al segnale: l’icona colorata annuncia il comando.', 'Tieni premuto A finché la barra non si riempie del tutto.', 'Alterna A e B senza sbagliare l’ordine delle sequenze.'],
    faq: [
      { question: 'Perché il titolo dice Japan?', answer: 'L’uscita del 2006 avvenne solo in Giappone e non ha traduzione ufficiale.' },
      { question: 'Si usa lo schermo touch?', answer: 'No, quasi tutto si gioca con i due tasti A e B della console.' },
      { question: 'È uguale a Rhythm Heaven?', answer: 'Condivide lo stile, ma i minigiochi e le melodie sono tutti originali.' },
    ],
    tips: ['Battete il piede sul tempo: così le note danno il ritmo giusto.', 'La sequenza di prova mostra i tempi esatti da replicare.', 'Una fase sbagliata non blocca le altre, ripetete con calma.'],
  },
  'rich-man-3-dos-1996': {
    howToPlay: ['Tira i dadi con Spazio e sposta la pedina sul tabellone.', 'Premi Invio per comprare la proprietà su cui ti sei fermato.', 'Costruisci case e hotel quando un set di colore è completo.'],
    faq: [
      { question: 'Quanti giocatori possono sedersi al tavolo?', answer: 'Fino a quattro, ma si può giocare anche in due senza problemi.' },
      { question: 'Quanto conta la fortuna?', answer: 'Molto: il lancio dei dadi decide i passi, ma le scelte contano altrettanto.' },
      { question: 'Come si chiude la partita?', answer: 'Rimettendo al banco gli avversari: chi esaurisce i soldi è rovinato.' },
    ],
    tips: ['Le case sullo stesso colore valgono più di una proprietà isolata.', 'Finanzia solo ciò che la cassa riesce a coprire.', 'Le carte pescate dal mazzo possono ribaltare una partita.'],
  },
  'richman-2-dos-1993': {
    howToPlay: ['Lancia i dadi col tasto Spazio a inizio di ogni turno.', 'Conferma l’acquisto della casella con il tasto Invio.', 'Completa i gruppi di colore per alzare il canone d’affitto.'],
    faq: [
      { question: 'Che cosa cambia rispetto alle versioni successive?', answer: 'Le regole sono più semplici e non c’è la gestione delle azioni in borsa.' },
      { question: 'Come si guadagna denaro?', answer: 'Con l’affitto: gli altri giocatori pagano quando cadono sulle tue caselle.' },
      { question: 'Si può perdere per rovina?', answer: 'Sì, chi rimane senza denaro perde la partita e lascia il tavolo.' },
    ],
    tips: ['Una serie completa di colori vale più di tre caselle isolate.', 'Tieni una riserva per i pedaggi, non spendere tutto in case.', 'Il monopolio si costruisce lentamente, non forzarlo subito.'],
  },
  'richman-4-java-2005': {
    howToPlay: ['Usa il pulsante di azione per tirare i dadi e muovere il segnalino.', 'Con le frecce scorri i menu e apri la voce proprietà.', 'Premi conferma per comprare il terreno o costruirci sopra.'],
    faq: [
      { question: 'Come si usa su telefono?', answer: 'I tasti della tastiera del cellulare sostituiscono il gamepad.' },
      { question: 'Serve una connessione per giocare?', answer: 'No, è una versione Java che si avvia offline nel browser.' },
      { question: 'Si può giocare contro il computer?', answer: 'Sì, il tabellone ammette avversari umani e personaggi guidati dal computer.' },
    ],
    tips: ['Le carte ferma e rapina cambiano l’equilibrio della partita.', 'Compra azioni solo se il denaro in cassa è già sicuro.', 'Guarda il riquadro evento: può svuotare o riempire il portafoglio.'],
  },
  'roadster-rush-html5-2020': {
    howToPlay: ['Sterza con le frecce sinistra e destra per cambiare corsia.', 'Tieni premuta la freccia in su per accelerare.', 'Raccogli i bonus sul traguardo e schiva le auto ferme.'],
    faq: [
      { question: 'Si usa la tastiera o serve il touch?', answer: 'Entrambi: le frecce laterali e il tasto in su bastano per guidare.' },
      { question: 'Come si calcola il punteggio?', answer: 'Ogni metro percorso vale punti, i bonus raccolti aggiungono extra.' },
      { question: 'Il gioco costa qualcosa?', answer: 'No, il sito non richiede denaro né scommesse di alcun tipo.' },
    ],
    tips: ['Non inseguire i passaggi stretti, meglio rallentare un attimo.', 'Le auto che cambiano corsia sono il pericolo più comune.', 'Un incidente chiude la corsa, guida con margine di sicurezza.'],
  },
  'romance-of-the-three-kingdoms-iv-dos-1994': {
    howToPlay: ['Scegli la città e assegna un funzionario a ogni incarico civile.', 'Muovi le truppe sulla mappa con le frecce.', 'Manda proposte di alleanza prima di attaccare un vicino.', 'Risolvi gli scontri a turni chiamando truppe e abilità.'],
    faq: [
      { question: 'Che cosa serve per unificare la Cina?', answer: 'Occorre conquistare le città rivali e spezzare le alleanze che le proteggono, non solo fare più soldati.' },
      { question: 'Le alleanze sono sicure?', answer: 'No, sono solo temporanee: un regno che sembra debole può cambiare idea e attaccare al turno dopo.' },
      { question: 'Il salvataggio è garantito?', answer: 'Non lo è: la sessione dura finché la scheda resta aperta, perché il sito non offre un salvataggio sicuro.' },
    ],
    tips: ['Sviluppa prima due o tre città produttive, poi tira avanti le altre.', 'I funzionari capaci valgono più di un esercito grande: assegnali bene.', 'Non attaccare un alleato finché non hai visto le sue mosse.'],
  },
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003': {
    howToPlay: ['Muoviti con il D-pad e salta con il tasto A.', 'Tieni premuto l\'attacco per una serie di colpi veloce.', 'Quando il Cosmo è pieno, rilascia la mossa speciale con B.', 'Nei duelli con i boss attendi la pausa fra i colpi.'],
    faq: [
      { question: 'Come si carica il Cosmo?', answer: 'Il serbatoio sale colpendo i nemici minori con l\'attacco normale, non consumando le mosse speciali.' },
      { question: 'Si può condividere lo schermo con un amico?', answer: 'No, la versione per WonderSwan Color è un titolo a un solo giocatore per schermata.' },
      { question: 'Il gamepad è supportato?', answer: 'Il browser accetta i gamepad collegati, con i tasti che sostituiscono il D-pad e i pulsanti.' },
    ],
    tips: ['Spara la mossa speciale solo quando il boss è distratto.', 'Gli oggetti sui percorsi valgono più dei nemici.', 'La vita non si rigenera: attacca i piccoli nemici per restare vivo.'],
  },
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988': {
    howToPlay: ['Muoviti con le frecce e usa il tasto A per saltare.', 'Nel duello scegli dal menu: attacco, difesa, oggetti.', 'Distribuisci i punti del Sesto Senso prima di colpire.', 'Cambia personaggio in squadra quando è esausto.'],
    faq: [
      { question: 'Che cos\'è il Sesto Senso?', answer: 'È una riserva di punti da spendere per aumentare i danni o la difesa durante il duello.' },
      { question: 'Il testo è in italiano?', answer: 'No, questa edizione è la traduzione cinese del titolo del 1988, quindi i menu compaiono in cinese.' },
      { question: 'Il gioco si salva?', answer: 'Non è garantito: la scheda del browser conserva la sessione finché resta aperta.' },
    ],
    tips: ['Concentra il Sesto Senso sulle mosse decisive, non su ogni turno.', 'Un personaggio appena entrato ha statistiche alte: usali subito.', 'Le rianimazioni in battaglia valgono più di un colpo in più.'],
  },
  'saiyuki-tang-sanzang-nes-1996': {
    howToPlay: ['Esplora la mappa col D-pad ed entra nei villaggi per cercare notizie.', 'Gli incontri casuali si combattono a turni dal menu dei comandi.', 'Ordina formule e oggetti con i punti magici e le erbe.', 'Protegge il monaco: se cade, la partita finisce subito.'],
    faq: [
      { question: 'Perché la cartuccia è non licenziata?', answer: 'Perché la versione cinese non aveva licenza ufficiale ed è circolata solo come copia non autorizzata.' },
      { question: 'Si possono evitare gli scontri?', answer: 'Il menu prevede prove e fughe, ma gli incontri casuali sulla mappa sono frequenti e capitano spesso.' },
      { question: 'Il controller funziona?', answer: 'Il browser supporta i gamepad: i tasti sostituiscono il D-pad e i pulsanti del Famicom.' },
    ],
    tips: ['Tieni sempre una scorta di erbe: le formule consumano i punti magici.', 'Il personaggio più forte apre i nemici, poi si cura il monaco.', 'Prima del capo di zona, compra armi nuove: il livello sale spesso.'],
  },
  'saiyuuki-world-nes-1991': {
    howToPlay: ['Corri a destra con le frecce e salta con il tasto A.', 'Premi B per far oscillare l\'asta contro i nemici vicini.', 'Raccogli la nuvola per volare sopra i passaggi alti.', 'Alla fine di ogni livello c\'è un nemico da battere.'],
    faq: [
      { question: 'Che cos\'è la nuvola?', answer: 'È un oggetto magico che solleva il personaggio per qualche secondo e permette di scavalcare i salti alti.' },
      { question: 'Come si batte il nemico di fine livello?', answer: 'Ogni capo ripete un attacco fisso: attendi la fine del colpo e rispondi in quel momento.' },
      { question: 'Giocatori contemporanei: uno o due?', answer: 'Uno solo: la versione Famicom di JALECO è pensata per un singolo giocatore per schermata.' },
    ],
    tips: ['L\'asta allungabile colpisce anche i nemici dietro di te.', 'Tieni la nuvola per il salto finale, non per metà percorso.', 'I potenziamenti raccolti allungano i salti.'],
  },
  'san-guo-qun-ying-zhuan-2-html5-1998': {
    howToPlay: ['Muovi le truppe sul campo con il mouse o le frecce.', 'Seleziona un generale e usa la sua abilità sul nemico indebolito.', 'Assegna armi e destrieri in amministrazione, prima dello scontro.', 'Combina i tipi di truppa per sfruttare le debolezze del nemico.'],
    faq: [
      { question: 'Che differenza c\'è fra le due fasi di gioco?', answer: 'La prima è amministrativa, con città e ufficiali da curare; la seconda è il combattimento tattico sul campo.' },
      { question: 'Le abilità costano qualcosa?', answer: 'Sì, ogni mossa speciale consuma mana, quindi non è possibile usarle tutte di fila.' },
      { question: 'Questa è la versione originale?', answer: 'È il porting su browser del titolo del 1999: qui si usa il mouse o la tastiera, senza installare nulla.' },
    ],
    tips: ['Le abilità dei generali vanno usate quando il nemico è scoperto.', 'Porta solo le truppe necessarie: gli eserciti grandi ti rallentano.', 'Prima di attaccare, controlla quante unità schierate hai dalla tua parte.'],
  },
  'sanguosha-html5-2011': {
    howToPlay: ['All\'inizio scegli il personaggio e conta i suoi punti vita.', 'A ogni turno pesca due carte e decidi quando usarle.', 'Attacca quando l\'avversario ha poche carte in mano.', 'Le carte di equipaggiamento valgono finché non le scarti.'],
    faq: [
      { question: 'Quante carte si pescano a ogni turno?', answer: 'Due carte per turno, come da regolamento base del gioco su cui si fonda questa versione.' },
      { question: 'Si gioca con un amico sullo stesso schermo?', answer: 'Sì, è pensato per due giocatori sullo stesso schermo e si svolge spesso in squadre da due.' },
      { question: 'L\'esito dipende dalla fortuna?', answer: 'La pesca è casuale, ma la scelta delle carte e l\'uso delle abilità decidono la partita: qui non si scommette e non si paga nulla.' },
    ],
    tips: ['Tieni sempre una carta di difesa: restare a zero carte è un rischio.', 'Le abilità del personaggio salvano spesso la partita: leggile prima.', 'In squadra scegli un bersaglio solo: attaccare a caso indebolisce tutti.'],
  },
  'satomi-hakkenden-cn-nes-1989': {
    howToPlay: ['Cammina sulla mappa con le frecce e rifornzisciti nei villaggi.', 'Gli incontri casuali si affrontano dal menu: attacca o difenditi.', 'Cerca nelle città le perle sacre che segnano i progressi.', 'Livella il personaggio nelle zone tranquille prima delle battaglie.'],
    faq: [
      { question: 'I menu sono in italiano?', answer: 'No, questa è la traduzione cinese del titolo del 1989, con menu e dialoghi in cinese.' },
      { question: 'Che cosa cerca il protagonista?', answer: 'Riunisce i sette compagni dispersi, ognuno con una specialità diversa che vale in battaglia.' },
      { question: 'Il gioco ha una fine precisa?', answer: 'Si conclude quando gli otto cani si ritrovano e affrontano insieme le forze oscure che assediano il paese.' },
    ],
    tips: ['Fai crescere il personaggio nelle zone sicure prima dei templi.', 'Le perle sacre compaiono solo nei villaggi: esplora prima di ripartire.', 'Ogni cane ha un\'abilità diversa: affiancalo al nemico adatto.'],
  },
  'shonen-jump-s-one-piece-gba-2005': {
    howToPlay: ['Muoviti con il D-pad e colpisci i nemici con il tasto A.', 'Premi B per le mosse speciali, che consumano il misuratore di forza.', 'Salta i precipizi e raccogli le bacche per comprare potenziamenti.', 'Nei duelli con i boss attende il momento giusto prima di colpire.'],
    faq: [
      { question: 'Come funziona il braccio elastico di Luffy?', answer: 'Premendo A colpisci con pugni che si allungano, mentre B rilascia un attacco più ampio che consuma parte del misuratore.' },
      { question: 'Su Game Boy Advance si gioca in due sullo stesso schermo?', answer: 'No, la versione per Game Boy Advance è pensata per un solo giocatore alla volta, senza modalità cooperativa.' },
      { question: 'A cosa servono le bacche raccolte?', answer: 'Le bacche si cambiano con potenziamenti e oggetti nei negozi che compaiono tra un livello e l’altro.' },
    ],
    tips: ['Le mosse speciali scaricano il misuratore: non usarle a caso.', 'Elimina prima i nemici piccoli, così il boss ti aspetta da solo.', 'Esplora i corridoai: gli oggetti nascosti valgono più delle monete.'],
  },
  'sichuan-mahjong-html5': {
    howToPlay: ['Scarta la tessera che ti serve meno e osserva cosa buttano gli altri.', 'Dichiara il seme da scartare prima di iniziare a giocare la mano.', 'Chiudi la mano con quattro gruppi e una coppia, poi fai punti.', 'Scambia tre tessere dello stesso seme prima di dichiarare lo scarto.'],
    faq: [
      { question: 'Quante tessere usa il Sichuan Mahjong?', answer: 'Sono 108: tre semi di caratteri, bambù e cerchi, senza venti né drago.' },
      { question: 'Come si calcolano i punti di una mano?', answer: 'Una mano senza fan vale un punto, con i fan il valore raddoppia a potenza di due fino a un massimo di otto punti base.' },
      { question: 'È una partita di fortuna o di strategia?', answer: 'Contare gli scarti decide chi chiude la mano: in Sichuan la velocità del tavolo premia chi legge presto gli avversari.' },
    ],
    tips: ['Le quartine valgono più fan delle terne: inseguire un kong spesso conviene.', 'Guarda gli scarti degli altri per capire quale seme stanno costruendo.', 'Rimani calmo: in Sichuan la velocità aiuta più di una decisione affrettata.'],
  },
  'sims-2-gba-2005': {
    howToPlay: ['Guida il sim sulla griglia col D-pad e fermati davanti agli oggetti.', 'Mangia al frigo, dorme a letto e usa la doccia quando serve.', 'Lavora per guadagnare Simoleoni e compra mobili nuovi per la casa.', 'Guarda i punti di aspirazione e spendili nelle ricompense del negozio.'],
    faq: [
      { question: 'Quanto è ridotta questa versione rispetto al gioco per computer?', answer: 'È la versione per Game Boy Advance, con una mappa piccola, un solo sim e obiettivi molto più essenziali.' },
      { question: 'Quali bisogni devo controllare?', answer: 'Fame, energia, igiene e divertimento: se uno di questi scende troppo, l’umore del personaggio peggiora.' },
      { question: 'Il gioco funziona con il gamepad?', answer: 'Sì, il browser supporta i gamepad collegati, con i tasti che sostituiscono i comandi del D-pad.' },
    ],
    tips: ['Fissa orari regolari per mangiare e dormire: il morale cala se salti.', 'Le ricompense di aspirazione costano tanti punti: non sprecali subito.', 'Esplora il quartiere una volta che i bisogni di base sono coperti.'],
  },
  'snow-bros-arcade-1990': {
    howToPlay: ['Muovi il pupazzo con le frecce e spara la neve col pulsante d\'attacco.', 'Riduci un nemico a palla e calciala contro gli altri per fare serie.', 'Raccogli le pozioni sparse per guadagnare velocità o gittata extra.', 'Rimbalza la palla sui bordi per colpire bersagli fuori portata.'],
    faq: [
      { question: 'Snow Bros prevede due giocatori sullo stesso schermo?', answer: 'Sì, è un arcade per due giocatori sulla stessa schermata, ognuno con il proprio pupazzo di neve.' },
      { question: 'Come nascono le palle di neve?', answer: 'Quando colpisci un nemico con la neve, questo si chiude in una palla che puoi calciare in giro per lo schermo.' },
      { question: 'Le pozioni durano a lungo?', answer: 'No, gli effetti di velocità e gittata sono temporanei e finiscono dopo pochi secondi di gioco.' },
    ],
    tips: ['Le catene di calci valgono più punti del singolo bersaglio centrato.', 'Quando sei circondato, crea una palla: serve sia d’arma sia di scudo.', 'I nemici veloci cambiano tra una schermata e l’altra: guarda prima di sparare.'],
  },
  'space-is-key-flash-2011': {
    howToPlay: ['Premi la barra spaziatrice per far saltare il quadrato in avanti.', 'Ogni pressione fa avanzare il blocco: il ritorno non esiste.', 'Guarda la sequenza di ostacoli e decidi il momento del salto.', 'Ripeti il ritmo di ogni schermata finché non trovi la linea sicura.'],
    faq: [
      { question: 'Qual è l’unico tasto necessario per giocare?', answer: 'La barra spaziatrice: con il mouse o con un gamepad non si gioca, perché il titolo è pensato per la tastiera.' },
      { question: 'È possibile tornare indietro durante un livello?', answer: 'No, il quadrato procede sempre in avanti e ogni salto lo porta nella direzione in cui sta andando.' },
      { question: 'Che cosa succede quando sbagli un salto?', answer: 'La corsa finisce all’istante e si riparte dal primo livello, con un punteggio azzerato.' },
    ],
    tips: ['Spara il salto poco prima dell’ostacolo, non quando lo tocchi.', 'Nelle schermate veloci la distanza fra un salto e l’altro si accorcia.', 'Un errore termina subito la corsa: meglio aspettare che ripartire.'],
  },
  'spider-man-2-nds-2004': {
    howToPlay: ['Traccia sul touch screen la direzione del ragnatela per oscillare.', 'Usa il pennino per tirare gli oggetti vicini e arrampicarti sui muri.', 'Apri la mappa sul secondo schermo per trovare il prossimo obiettivo.', 'Nei duelli esegui la mossa indicata quando compare sullo schermo.'],
    faq: [
      { question: 'Che cosa serve il secondo schermo?', answer: 'Mostra la mappa, gli obiettivi attivi e le opzioni, mentre la veduta di gioco resta sul primo schermo.' },
      { question: 'Il film del 2004 ha lasciato il segno nel gioco?', answer: 'Sì, la trama segue quella del film e i personaggi principali ricompaiono nelle missioni principali.' },
      { question: 'Su Nintendo DS si può usare il gamepad con Spider-Man 2?', answer: 'La versione Nintendo DS è pensata per il touch screen: i comandi principali si eseguono toccando lo schermo.' },
    ],
    tips: ['Il senso di Ragno avvisa dell’arrivo dei colpi: preparati a schivare.', 'Aggancia il ragnatela a un punto alto per prendere quota in un colpo.', 'Risolvi gli enigmi prima di combattere: ogni missione ha un trucco.'],
  },
  'spider-man-ps1-2000': {
    howToPlay: ['Muoviti con l\'analogico e colpisci i nemici alternando pugni e calci.', 'Spara la ragnatela per immobilizzare un nemico e apri il passaggio.', 'Tiri oggetti con la ragnatela per attivare interruttori e piattaforme.', 'Studia il ritmo dei colpi del nemico e attacca appena resta scoperto.'],
    faq: [
      { question: 'Quali sono i nemici più difficili?', answer: 'Venom e Scorpione: hanno attacchi veloci e si arrampicano sui muri come Spider-Man.' },
      { question: 'Come funziona il senso di Ragno?', answer: 'Avvisa con un rumore se un nemico sta per colpirti alle spalle, così puoi schivare in tempo.' },
      { question: 'Il gioco è compatibile con il controller?', answer: 'Nel browser il gamepad riconosciuto sostituisce l’analogico e i tasti del pad originale.' },
    ],
    tips: ['Il senso di Ragno segnala i pericoli in arrivo: scivola via in tempo.', 'Incatenare pugni e calci consuma meno energia che colpire a caso.', 'Sugli enigmi guarda in alto: le ragnatele utili sono quasi sempre in alto.'],
  },
  'spin-master-arcade-1993': {
    howToPlay: ['Muoviti con le frecce e lancia il yo-yoy con il pulsante d’attacco.', 'Il yo-yoy colpisce in un arco attorno a te: copre anche chi è dietro.', 'Tieni premuto l’attacco per scagliare Poochy verso i bersagli lontani.', 'Recupera Poochy subito dopo il lancio, altrimenti resti senza aiuto.'],
    faq: [
      { question: 'Che cosa fa Poochy durante il gioco?', answer: 'Il cane segue Joe, attira l’attenzione dei nemici e può essere scagliato come arma a distanza.' },
      { question: 'Spin Master prevede due giocatori sullo stesso schermo?', answer: 'Sì, l’arcade è previsto per due giocatori che si alternano nella stessa avventura o giocano insieme.' },
      { question: 'Come finiscono i livelli?', answer: 'Ogni mondo si chiude con un boss che ripete sempre gli stessi attacchi: bisogna riconoscerli e colpire nelle pause.' },
    ],
    tips: ['Il salto giratorio colpisce più nemici del yo-yoy lanciato in orizzontale.', 'I potenziamenti raccolti nel percorso cambiano la velocità e la forza.', 'Sul bordo delle piattaforme corri mentre salti, altrimenti scivoli via.'],
  },
  'streets-of-rage-2-genesis-1992': {
    howToPlay: ['Muoviti con il D-pad e colpisci con il pulsante d’attacco.', 'Premi il pulsante di salto per colpire in aria e afferrare i nemici.', 'Afferra un nemico e lancialo contro gli altri per ripulire lo schermo.', 'Raccogli tubi e coltelli dagli avversari caduti e usali come armi.'],
    faq: [
      { question: 'Quanti personaggi si selezionano in Streets of Rage 2?', answer: 'Quattro, ciascuno con forza, velocità e attacchi diversi, quindi conviene provarne più di uno.' },
      { question: 'Come si usano le armi raccolte per strada?', answer: 'Premi il pulsante d’attacco mentre le tieni per colpire con il tubo o il coltello, finché non si consumano.' },
      { question: 'Che differenza c’è rispetto al primo capitolo?', answer: 'Più mosse per personaggio, animazioni più curate e una colonna sonora molto più conosciuta.' },
    ],
    tips: ['Quando ti circondano, la combo speciale vale più di un tentativo di fuga.', 'I nemici lasciano armi: raccoglile prima di affrontare il capo.', 'Muoviti senza fermarti, restare fermi porta a subire colpi alle spalle.'],
  },
  'streets-of-rage-3-genesis-1994': {
    howToPlay: ['Cammina con il D-pad e attacca col pulsante d’attacco.', 'Salta con il pulsante B e fai il colpo aereo sugli avversari vicini.', 'Premi A per la mossa speciale che colpisce tutti intorno a te.', 'Prendi tubi e coltelli e scaglia i nemici afferrati contro gli altri.'],
    faq: [
      { question: 'Cosa cambia quando si scelgono percorsi diversi?', answer: 'Cambiano gli incontri, i nemici e la scena finale, così ogni scelta porta a una conclusione diversa.' },
      { question: 'Quanti protagonisti si possono scegliere?', answer: 'Tre, con stili diversi e una mossa speciale per ciascuno.' },
      { question: 'È davvero l’ultimo capitolo della serie?', answer: 'Sì, chiude la trilogia originale su Genesis con una grafica rinnovata e più compiti.' },
    ],
    tips: ['La mossa speciale toglie vita: usala quando il nemico ti stringe addosso.', 'Prima di scegliere un ramo di percorso, guarda cosa cambia dopo.', 'Gli oggetti che curano valgono più di quelli che danno soltanto punti.'],
  },
  'streets-of-rage-genesis-1991': {
    howToPlay: ['Muoviti a destra e sinistra con il D-pad e sferra pugni col pulsante.', 'Premi salto e poi attacco per colpire in aria e saltare i nemici.', 'Afferra un avversario e buttalo contro gli altri per mettere ordine.', 'Raccogli armi da terra e scagliatele contro i capi dei quartieri.'],
    faq: [
      { question: 'Come funziona la mossa speciale?', answer: 'Esegue un attacco potentissimo che però toglie una parte della salute, quindi va usata con misura.' },
      { question: 'Si può giocare con due giocatori insieme?', answer: 'Sì, il Genesis permette la cooperazione a due sulla stessa console e sullo stesso schermo.' },
      { question: 'Quanto è lungo il gioco?', answer: 'Otto quartieri da attraversare, ognuno con la propria tappa finale contro un capo.' },
    ],
    tips: ['Restare fermo in mezzo ai nemici è l’errore che costa più vite.', 'Il tubo batte più forte del pugno, tienilo finché non si rompe.', 'Nei corridoi stretti avanza piano e colpisci solo alle spalle.'],
  },
  'super-contra-nes-1988': {
    howToPlay: ['Sposta il commando con il D-pad e spara verso il lato in cui guardi.', 'Premi il pulsante di salto per scavalcare i fossati e il fuoco nemico.', 'Nelle sezioni dal basso, sali verso l’alto per schivare i proiettili.', 'Raccogli le armi speciali cadute per aumentare la potenza di fuoco.'],
    faq: [
      { question: 'Che differenza c’è tra Spread Gun e Laser?', answer: 'La Spread Gun spara in cinque direzioni, il Laser concentra un fascio stretto e più potente.' },
      { question: 'Super Contra ammette due giocatori sullo stesso schermo?', answer: 'Sì, il Famicom permette due commando sullo stesso schermo con un solo controller.' },
      { question: 'Le continue sono infinite?', answer: 'No, le vite a disposizione sono limitate e i continue vanno usati con criterio.' },
    ],
    tips: ['Nella Spread Gun spara in diagonale per coprire più nemici insieme.', 'Nei corridoi pseudo-3D spara solo quando il bersaglio è in vista.', 'Le vite sono poche, usa i continue solo al termine di una tappa.'],
  },
  'super-luigi-land-snes': {
    howToPlay: ['Corri con il D-pad e usa il salto alto per salire sulle piattaforme.', 'Nelle mappe viste dall’alto apri le porte e parla con gli abitanti.', 'Salta sui nemici per sconfiggerli e apri i blocchi nascosti in alto.', 'Nei livelli finali sfrutta i salti per colpire il boss in pausa.'],
    faq: [
      { question: 'Il salto di Luigi è difficile da controllare?', answer: 'È più flottante e meno preciso di quanto si aspetti, ma permette di superare salti molto lunghi.' },
      { question: 'Ci sono mappe viste dall’alto?', answer: 'Sì, alcune zone si esplorano dall’alto insieme ai personaggi incontrati lungo il percorso.' },
      { question: 'Come si sconfigge il boss finale?', answer: 'Serve colpirlo nei momenti in cui resta fermo dopo l’attacco, quando il corpo è scoperto.' },
    ],
    tips: ['Il salto di Luigi resta sospeso a mezz’aria, da tempo per planare.', 'Guarda sempre in alto, i tesori sono quasi sempre sopra la testa.', 'Le mappe vista dall’alto nascondono uscite che accorciano il percorso.'],
  },
  'super-mario-64-n64-1996': {
    howToPlay: ['Muovi lo stick in ogni direzione e corri tenendolo premuto.', 'Premi A per saltare e due volte in aria per il doppio salto.', 'Le nuove aree del castello si aprono man mano che avanzi.', 'Affronta i boss osservando il loro ritmo prima di attaccare.'],
    faq: [
      { question: 'Quante aree si possono esplorare?', answer: 'Più di venti, ognuna con i propri salti, enigmi e personaggi da incontrare.' },
      { question: 'Il tempo scade durante i livelli?', answer: 'No, non c’è alcun limite di tempo e puoi ripetere ogni sfida finché non la padroneggi.' },
      { question: 'Funziona con il gamepad originale?', answer: 'Sì, la versione Nintendo 64 accetta il controller con levetta analogica e i pulsanti A e B.' },
    ],
    tips: ['Il doppio salto serve a raggiungere cornici lontane e a evitare i colpi.', 'Guarda in alto, molte Stelle si trovano sui tetti e sulle pareti.', 'Prima di correre, esplora il perimetro dell’area per trovare le scale.'],
  },
  'super-mario-all-stars-snes-1993': {
    howToPlay: ['Corri con il D-pad e tieni premuto per aumentare la velocità.', 'Premi A per saltare e usa i tubi per raggiungere le aree bonus.', 'Colpisci i blocchi con il punto interrogativo per prendere bonus.', 'Alla fine di ogni mondo affronta il boss e colpisci l’asse.'],
    faq: [
      { question: 'Quali giochi contiene la compilazione?', answer: 'I primi quattro capitoli di Super Mario Bros., dal primo livello fino al castello di Bowser.' },
      { question: 'Si può scegliere anche un altro personaggio?', answer: 'Sì, si può giocare con Luigi e con Wario, che cambiano velocità e salti disponibili.' },
      { question: 'Come si ottengono le vite extra?', answer: 'Aprendo i blocchi nascosti che contengono un fungo verde o riscendendo sui checkpoint.' },
    ],
    tips: ['Prendi il fungo gigante appena possibile, salvifica i salti più lunghi.', 'Le vite extra si raccolgono nei blocchi nascosti, sbucano spesso a terra.', 'Le sezioni bonus sono più sfacciate del percorso normale, attenzione ai salti.'],
  },
  'super-mario-bros-nes-1985': {
    howToPlay: ['Muoviti con il D-pad e tieni premuto il pulsante per correre.', 'Premi A per saltare e usa l’altezza del salto per evitare i nemici.', 'Salta sulla testa dei nemici per sconfiggerli e proseguire.', 'Rompi i mattoncini per liberare gli oggetti nascosti dentro.'],
    faq: [
      { question: 'Quanti mondi ci sono nel gioco?', answer: 'Otto, e ogni mondo comprende quattro livelli a scorrimento laterale.' },
      { question: 'Come si sconfigge il drago del castello?', answer: 'Bisogna colpire l’asse che compare quando il drago si stende a terra.' },
      { question: 'Si può saltare sopra un nemico?', answer: 'Sì, cadendo sulla sua testa lo si sconfigge e si rimbalza sopra di lui.' },
    ],
    tips: ['Il fungo gigante arriva spesso in un blocco, cercalo a mezz’altezza.', 'Nei castelli la lava punisce, un colpo e la partita finisce subito.', 'L’ultimo blocco di ogni livello contiene il traguardo, cercalo in alto.'],
  },
  'super-mario-bros-the-lost-levels-enhanced-snes-1993': {
    howToPlay: ['Premi le frecce per correre e il tasto A per saltare sui nemici.', 'Il fungo superiore raddoppia la taglia, il fiore lancia fuoco.', 'La foglia verde concede qualche secondo di planata.', 'Davanti ai vuoti, vola con la foglia invece di tentare il salto.'],
    faq: [
      { question: 'Che differenza c’è rispetto alla versione NES?', answer: 'Questa edizione del 1993 per Super Famicom ha grafica a 16 bit, potenziamenti in più e livelli aggiuntivi rispetto al Famicom.' },
      { question: 'È possibile condividere lo schermo con un amico?', answer: 'No, la partita è pensata per un solo giocatore: in questo capitolo non esiste una modalità cooperativa.' },
      { question: 'I funghi velenosi fanno perdere subito la partita?', answer: 'No, ti riducono a una taglia più piccola; la forma normale si recupera toccando un altro fungo.' },
    ],
    tips: ['Controlla ogni piattaforma: sopra i blocchi ci sono spesso potenziamenti.', 'Il fungo velenoso toglie solo metà altezza, mai la vita.', 'Quando un nemico ti insegue, salta sopra le sue spalle e prosegui.'],
  },
  'super-mario-kart-snes-1992': {
    howToPlay: ['Il D-pad sterza e accelera, il pulsante R attiva la derapata.', 'Le scatole sparse sulla pista rilasciano un oggetto al passaggio.', 'Mantieni la derapata nelle curve per non perdere velocità.', 'Conta i giri: il piazzamento finale vale punti per la coppa.'],
    faq: [
      { question: 'Quanti piloti si affrontano in gara?', answer: 'Sette avversari più il tuo personaggio, tutti sulla stessa pista e in contemporanea.' },
      { question: 'Conviene scegliere subito il pilota più veloce?', answer: 'Dipende dalla tua guida: cambiano velocità, ripresa e comportamento in curva, quindi conviene chi dà più controllo.' },
      { question: 'Quanto dura una gara?', answer: 'Tre giri per corsa, e ogni Gran Premio somma i punti di più gare per assegnare la coppa.' },
    ],
    tips: ['La derapata tenuta a lungo vale più di un singolo turbo.', 'Raccogli gli oggetti prima dei rivali, non dopo il sorpasso.', 'Un personaggio lento in partenza può recuperare tutto in curva.'],
  },
  'super-mario-world-snes-1990': {
    howToPlay: ['Corri con le frecce e salta con A sui nemici per sconfiggerli.', 'Il mantello si attiva con Y e ti fa planare in aria.', 'Colpisci i blocchi da sotto per far uscire i potenziamenti.', 'Nel castello finale guarda con attenzione la meccanica del boss.'],
    faq: [
      { question: 'Come si arriva al mondo segreto?', answer: 'Raccogli le chiavi sparse nei sette mondi: l’ultima di esse apre l’ingresso del percorso bonus.' },
      { question: 'Quanti mondi attraversa la partita?', answer: 'Sette mondi principali, ai quali si aggiunge una sezione segreta con livelli più difficili.' },
      { question: 'Si può giocare anche con Luigi?', answer: 'Sì, Luigi ha le stesse mosse di Mario ma con tempi di corsa e di salto leggermente diversi.' },
    ],
    tips: ['Il mantello rende una corsa in aria quasi sempre più sicura di un salto.', 'I boss si studiano guardando l’arena: ogni coppia attacca in modo diverso.', 'Prendi le chiavi appena si aprono, servono per l’area finale.'],
  },
  'taiko-no-tatsujin-taiko-web-html5-2011': {
    howToPlay: ['F o J per la pelle, D o K per il bordo del tamburo.', 'Premi ESC o Q per mettere in pausa la partita.', 'SHIFT più le frecce serve a passare da una categoria all’altra.', 'Tieni premuto CTRL per attivare la modalità a due giocatori.'],
    faq: [
      { question: 'Ci si può giocare in due sullo stesso schermo?', answer: 'Sì, tenendo premuto CTRL compare una seconda batteria e le due mani si alternano sullo stesso tamburo.' },
      { question: 'Come si usa l’autoplay?', answer: 'Tieni premuto SHIFT nella schermata iniziale: il gioco suona da solo e serve a studiare la mappa delle note.' },
      { question: 'I controller USB sono supportati?', answer: 'Sì, oltre alla tastiera il gioco accetta controller USB collegati al computer.' },
    ],
    tips: ['Colpisci la nota quando arriva sul bordo, non quando esce.', 'Le combinazioni consecutive valgono molto più dei punti isolati.', 'In modalità a due non invadere la metà riservata all’altra batteria.'],
  },
  'taiwan-mahjong-16-tile-html5': {
    howToPlay: ['Pescate a turno in senso antiorario, finché il muro non si esaurisce.', 'Memorizzate le tessere viste negli scarti dei tre avversari.', 'Dichiarate chow, pung o kong solo con le tessere già in mano.', 'Scartate la tessera che non serve a nessuna combinazione possibile.'],
    faq: [
      { question: 'Come si conta il punteggio?', answer: 'Si sommano i tai di mano nascosta, pescata propria, triplete di dragoni, venti e fiori: la vittoria vale i punti base più i tai.' },
      { question: 'Quanto conta l’aleatorio in questo tavolo?', answer: 'In parte, perché la pescata è casuale, ma contano le scelte: una mano incompleta non vince mai, e qui non si scommette denaro.' },
      { question: 'Il mahjong taiwanese si gioca in due?', answer: 'No, la partita è pensata per quattro giocatori: il tavolo si riempie con quattro posti in tondo.' },
    ],
    tips: ['Le tessere fiori valgono punti, non scartarle mai.', 'Guarda sempre gli scarti: molte vittorie arrivano per mano altrui.', 'Con un pung aperto perdi il bonus della mano nascosta: scegli bene il momento.'],
  },
  'tekken-3-ps1-1997': {
    howToPlay: ['Usa i quattro tasti per pugni e calci sinistri e destri.', 'Direzione in avanti più tasto attacco esegue una mossa speciale.', 'Premi il tasto laterale per scivolare di lato e schivare.', 'Osserva i pattern del nemico e punisci le aperture con una combo.'],
    faq: [
      { question: 'Quanti lottatori ci sono in Tekken 3?', answer: 'Il roster riunisce molti personaggi, ciascuno con stile di lotta e lista di mosse ben diversa.' },
      { question: 'Il lottatore può spostarsi sul campo?', answer: 'Sì, i tasti laterali fanno scivolare il personaggio ai lati dell’avversario e aprono spazi utili per attaccare.' },
      { question: 'Come si batte un avversario più esperto?', answer: 'Con la difesa: blocchi, schivate e gestione della distanza rendono più di una combo lunga indovinata al volo.' },
    ],
    tips: ['Memorizza tre sole mosse per personaggio e usale in sicurezza.', 'Una combo lunga a caso finisce spesso con il colpo aperto all’avversario.', 'Quando sei in difficoltà, indietreggia e riorganizza la distanza.'],
  },
  'tekken-ps1-1995': {
    howToPlay: ['Muoviti con le direzioni per restare alla portata giusta del nemico.', 'Tieni premuto indietro per metterti in guardia e assorbire i colpi.', 'Sblocca le mosse speciale premendo direzione più pulsante in sequenza.', 'Concatena un pugno e un calcio per costruire una combo breve.'],
    faq: [
      { question: 'Quali sono i comandi principali?', answer: 'I pulsanti danno pugni e calci, le direzioni muovono il lottatore e il tasto indietro tiene la guardia.' },
      { question: 'Il torneo prevede più incontri?', answer: 'Sì, dopo ogni duello si affronta un altro avversario finché resta un solo lottatore in campo.' },
      { question: 'È indispensabile il gamepad per giocare?', answer: 'La versione PlayStation si può usare con tastiera o con gamepad compatibile, secondo la mappatura scelta.' },
    ],
    tips: ['Una combo corta e sicura batte una sequenza lunga tentata a caso.', 'Guarda i piedi dell’avversario: il calcio parte dal basso.', 'Recupera distanza dopo ogni attacco, così non resti scoperto.'],
  },
  'tenchu-2-birth-of-the-stealth-assassins-ps1-2000': {
    howToPlay: ['Muoviti con la levetta sinistra e attacca con i pulsanti frontali.', 'Avvicinati alle spalle e tieni premuto per eliminare in silenzio.', 'Controlla il rumore: correre e saltare richiama le guardie.', 'Raggiungi i bersagli con le funi prima di affrontare il secondo piano.'],
    faq: [
      { question: 'Conviene sempre eliminare senza combattere?', answer: 'Il sistema di gradi premia l’infiltrazione silenziosa, anche se in certi tratti lo scontro armato diventa inevitabile.' },
      { question: 'Quanti percorsi ha la campagna?', answer: 'Ogni missione prevede più vie di accesso e un finale che cambia in base a come hai agito.' },
      { question: 'Come si usa la spada?', answer: 'Una volta scoperto ti serve per liberarti in fretta: colpisci i nemici che ti assalgono e premi per uscire.' },
    ],
    tips: ['Le guardie si affidano al suono, quindi cammina piano vicino a loro.', 'Non sprecare le medicine finché non sei già in fuga.', 'Il fumo copre la vista, ma non cancella il rumore prodotto prima.'],
  },
  'tetris-dx-gb-1998': {
    howToPlay: ['La croce direzionale sposta il blocco e il tasto A lo ruota.', 'Una riga completa sparisce e assegna punti subito.', 'Lascia libera la parte bassa dello schermo per i blocchi successivi.', 'La velocità sale con il tempo e la pila decide quando finisce.'],
    faq: [
      { question: 'C’è una versione italiana?', answer: 'L’originale è in inglese, ma la pagina spiega i comandi e le regole in italiano, così la partita si segue senza dubbi.' },
      { question: 'Si può salvare la partita?', answer: 'Questa versione include il salvataggio, ma nel browser dipende dalle opzioni del lettore del gioco.' },
      { question: 'Si gioca in due?', answer: 'No, è un gioco per un solo giocatore: lo schermo mostra una sola pila e non c’è una modalità a due.' },
    ],
    tips: ['Libera subito la riga più bassa: il terreno piatto lascia spazio.', 'Quattro righe insieme valgono di più, ma la pila non deve salire troppo.', 'La velocità non smette di crescere: salva tra una partita e l’altra.'],
  },
  'the-killing-blade-arcade-1998': {
    howToPlay: ['Scegli due lottatori da mettere in squadra.', 'Premi il tasto di cambio per passare al partner.', 'Colpisci con pugni e calci, poi carica il Super Meter.', 'Con il misuratore pieno lancia la super e chiudi il round.'],
    faq: [
      { question: 'Che differenza c\'è fra i due personaggi in squadra?', answer: 'Ognuno ha un\'arma e un set di mosse speciali diverse, quindi le combinazioni vanno studiate separatamente.' },
      { question: 'A cosa serve il tasto di cambio?', answer: 'Passa subito al partner: serve a interrompere una combo nemica o a fuggire quando sei in difficoltà.' },
      { question: 'Come si carica il Super Meter?', answer: 'Si riempie attaccando e anche subendo colpi, ma le super lo consumano tutto in una volta.' },
    ],
    tips: ['Ogni personaggio ha un\'arma propria: le mosse cambiano da uno all\'altro.', 'Cambiare partner interrompe le combo, ma spreca il misuratore.', 'Tieni a mente le mosse a quarti di cerchio prima di entrare.'],
  },
  'the-king-of-fighters-2002-arcade-2002': {
    howToPlay: ['Scegli tre personaggi e il loro ordine d\'ingresso.', 'Attacca con i quattro pulsanti: pugni e calci deboli o forti.', 'Carica il Power Gauge con i colpi e usalo in Max Mode.', 'Abbatti i tre avversari prima che finisca il tuo tempo.'],
    faq: [
      { question: 'Quanto dura una partita?', answer: 'Ogni round dura sessanta secondi e va riesteso se il misuratore è pieno, ma non esiste un limite di turni fissato.' },
      { question: 'Cos\'è il Max Mode?', answer: 'Uno stato temporaneo in cui spendi una barra del misuratore per attaccare con tutti i personaggi insieme e infilare combo più lunghe.' },
      { question: 'Conviene giocare in coppia su Arcade?', answer: 'Sì, la versione da salone prevede due giocatori che si affrontano sulla stessa macchina.' },
    ],
    tips: ['La modalità Extra carica il misuratore più in fretta: sfruttala subito.', 'Non affrettare le super, ogni barra spesa è un round perso.', 'Cambia personaggio solo dopo aver letto l\'attacco dell\'avversario.'],
  },
  'the-king-of-fighters-97-arcade-1997': {
    howToPlay: ['Scegli la squadra di tre e l\'ordine con cui entrano in scena.', 'Premi e rilascia i pulsanti in avanti per caricare la potenza.', 'Esegui le super quando il misuratore è tutto pieno.', 'Sconfiggi un avversario alla volta, poi passa al secondo.'],
    faq: [
      { question: 'Che differenza c\'è fra Advanced ed Extra?', answer: 'Advanced riempie il misuratore più rapidamente e permette di scattare, Extra usa ricariche manuali e mette a disposizione una schivata.' },
      { question: 'Il cabinato permette di salvare la partita?', answer: 'No, il cabinato non ha salvataggio, ma il portale del browser conserva i tuoi progressi.' },
      { question: 'Quanti giocatori stanno sullo stesso cabinet?', answer: 'Due giocatori sulla stessa console, ciascuno con la propria squadra di tre personaggi.' },
    ],
    tips: ['In Extra carica tenendo premuto il pulsante indietro, non al momento dell\'attacco.', 'La schivata è l\'unico modo per fermare una super nemica.', 'Lascia il terzo personaggio per gli scontri più difficili.'],
  },
  'the-king-of-fighters-98-arcade-1998': {
    howToPlay: ['Scegli tre lottatori dal roster più ampio della serie.', 'Decidi fra lo stile Advanced e quello Extra al menu iniziale.', 'Fai scattare il personaggio per colpire fuori portata.', 'Spiega il misuratore in una super solo al momento giusto.'],
    faq: [
      { question: 'Il roster è più ampio rispetto alle tappe precedenti?', answer: 'Sì, riunisce molti personaggi arrivati dai precedenti capitoli e permette combinazioni di squadra mai viste altrove.' },
      { question: 'Esiste una storia da seguire?', answer: 'No, la struttura è libera e lascia scegliere la squadra senza che la trama imponga i personaggi.' },
      { question: 'Come si fa a conservare le barre di potenza?', answer: 'In Advanced le barre si mettono da parte e si spendono più avanti con una super speciale, in Extra ogni attacco le consuma subito.' },
    ],
    tips: ['Le super speciale valgono l\'intera barra: non spenderle a caso.', 'Con lo stile Extra il misuratore si svuota, punta a colpi rapidi.', 'Scegli una coppia di personaggi complementari prima di tutto il resto.'],
  },
  'the-legend-of-sword-and-saber-arcade-2003': {
    howToPlay: ['Scegli uno dei quattro maestri e muoviti a scorrimento.', 'Destra e sinistra per camminare, su per saltare.', 'Premi il pulsante d\'attacco e raccogli le armi a terra.', 'Quando sei circondato usa la super e libera lo schermo.'],
    faq: [
      { question: 'Come funziona il gioco cooperativo a due?', answer: 'La modalità cooperativa mette due giocatori sulla stessa scena e permette di unire gli attacchi.' },
      { question: 'Le armi raccolte cambiano le mosse speciali?', answer: 'No, sostituiscono i colpi normali; le mosse speciali restano legate al personaggio scelto.' },
      { question: 'Che ruolo ha il misuratore di forza?', answer: 'Si riempie colpendo i nemici e alimenta le super, che spazzano via gli avversari schierati sullo schermo.' },
    ],
    tips: ['Raccogli le armi solo se servono, occupano uno slot a terra.', 'La super è l\'unica salvezza quando ti assalgono alle spalle.', 'Colpisci i nemici vicini prima di inseguire quelli che scappano.'],
  },
  'the-legend-of-the-condor-heroes-ps1-2000': {
    howToPlay: ['Parla con i personaggi e scegli le risposte nei dialoghi.', 'In battaglia scegli l\'arte marziale che batte l\'altra.', 'Premi i tasti di attacco e difesa mentre è il tuo turno.', 'Spendi il Qi solo per le mosse speciali più forti.'],
    faq: [
      { question: 'Che cosa cambia nel duello a turni?', answer: 'Si agisce uno alla volta e ogni scelta di tecnica ha un vantaggio sull\'altra, quindi contare le debolezze del nemico è decisivo.' },
      { question: 'Come si fa a progredire nella storia?', answer: 'Esplorando le località, raccogliendo indizi nei dialoghi e allenando le arti marziali con i maestri incontrati lungo il cammino.' },
      { question: 'Quanti giocatori può usare il gioco?', answer: 'Uno solo: è un role playing pensato per un giocatore per volta, senza modalità a due.' },
    ],
    tips: ['Prima di colpire controlla quale tecnica usa il nemico.', 'Le pozioni curative vanno raccolte prima dei boss, non durante.', 'Una tecnica sbagliata consuma Qi e indebolisce il turno dopo.'],
  },
  'the-legend-of-zelda-majora-s-mask-n64-2000': {
    howToPlay: ['Premi START per aprire il diario e leggere gli impegni.', 'Muoviti con le frecce e usa il tasto Z per mirare.', 'Suona l\'ocarina per rallentare il tempo durante gli scontri.', 'Indossa la maschera giusta per raggiungere i posti chiusi.'],
    faq: [
      { question: 'Che cosa si perde quando il tempo si azzera?', answer: 'I progressi del ciclo corrente, mentre gli oggetti chiave, i canti e le maschere già ottenuti restano al loro posto.' },
      { question: 'A cosa servono le tre maschere?', answer: 'Ciascuna trasforma Link in una creatura diversa e permette di superare ostacoli che la forma umana non può scavalcare.' },
      { question: 'Come si arriva al boss prima dello scadere?', answer: 'Raccogli gli strumenti necessari prima di entrare e usa l\'ocarina per rallentare il tempo durante il duello.' },
    ],
    tips: ['Fai le commissioni del diario prima di entrare nei dungeon.', 'La maschera Zora serve per nuotare dove l\'acqua è profonda.', 'Cantare l\'ocarina ferma il tempo: salvalo per gli scontri duri.'],
  },
  'the-legend-of-zelda-ocarina-of-time-n64-1998': {
    howToPlay: ['Muoviti con le frecce e corri tenendo premuto A.', 'Usa la Z per puntare l\'avversario e colpire con la spada.', 'Premi START per la mappa e assegna gli oggetti ai pulsanti.', 'Suona l\'ocarina per aprire le porte segrete e spostarti.'],
    faq: [
      { question: 'Come si passa da Link bambino a Link adulto?', answer: 'Raccogli le tre Pietre Spirituali e i sei Medaglioni, poi suona il canto del tempo al tempio del bosco.' },
      { question: 'Serve la cuffia per giocare?', answer: 'No, i comandi si adattano alla tastiera e al gamepad, ma la cuffia rende i suoni dell\'ocarina molto più chiari.' },
      { question: 'Quanti giocatori può usare la partita?', answer: 'Uno solo, con un solo avatar controllato per volta sullo schermo.' },
    ],
    tips: ['Punta con la Z prima di tirare il colpo, l\'animazione è più precisa.', 'Ogni oggetto va assegnato a un pulsante dal menu, altrimenti non esce.', 'I canti dell\'ocarina aprono vie che nessun attacco può forzare.'],
  },
  'the-legend-of-zelda-the-minish-cap-gba-2004': {
    howToPlay: ['Muovi Link con le direzioni e colpisci con il tasto A.', 'Premi B per alzare lo scudo e Start per aprire la mappa.', 'Indossa il Minish Cap con il tasto R per diventare minuscolo.', 'Apri il diario con Select e fonda le Kinstone sugli abitanti.'],
    faq: [
      { question: 'Il Minish Cap serve ovunque?', answer: 'No, in alcune stanze i personaggi parlano solo a grandezza normale e nessun oggetto si può fondere.' },
      { question: 'Che cosa indica la mappa?', answer: 'Mostra Hyrule Town e segna con un punto i luoghi del paese che non hai ancora visitato.' },
      { question: 'Si può giocare in due persone?', answer: 'No, la campagna di The Minish Cap prevede un solo giocatore alla volta sul piccolo schermo.' },
    ],
    tips: ['I Picori indicano tesori e vicoli nascosti, chiedi loro indicazioni utili.', 'Gli enigmi di grandezza valgono solo da piccoli, metti il cappuccio prima.', 'Atterra un nemico e colpiscilo a terra: fa più danno che in piedi.'],
  },
  'theme-hospital-dos-1997': {
    howToPlay: ['Colloca le stanze col mouse: ambulatorio, reparto, radiologia.', 'Assumi medici e infermiere, poi assegna ciascuno al ruolo giusto.', 'Fai la diagnosi col microscopio e invia il paziente in cura.', 'Premi la pausa per rivedere code, stipendi e spese correnti.'],
    faq: [
      { question: 'Come fa l\'ospedale a guadagnare?', answer: 'Le cure ben riuscite riempiono la cassa, ma solo se le stanze sono disposte senza code lunghe.' },
      { question: 'Si possono assumere altri medici?', answer: 'Sì, però ogni assunto aumenta lo stipendio mensile, quindi controlla il bilancio prima di firmare.' },
      { question: 'Di che cosa si lamentano i pazienti?', answer: 'Delle attese, della sporcizia e delle diagnosi sbagliate: servono più infermieri e bagni puliti.' },
    ],
    tips: ['Riduci le attese aggiungendo un ambulatorio: la pazienza finisce in fretta.', 'Gli oggetti bonus del pronto soccorso rendono molto, mettili vicino alla porta.', 'Chiudi le stanze inutilizzate: gli stipendi si pagano anche senza pazienti.'],
  },
  'three-wonders-arcade-1991': {
    howToPlay: ['Scegli la parte dal menù: ogni gioco ha la sua sequenza di prove.', 'In Midnight Wanderers spara e salta mentre cavalchi le creature.', 'In Chariot spingi i blocchi per aprire cammini, evitando i nemici.', 'In Don\'t Pull tieni premuto il fuoco mentre il velivolo sale.'],
    faq: [
      { question: 'Come si sceglie il gioco giusto?', answer: 'Ogni parte ha regole diverse: lo sparatutto chiede mira, il platform chiede logica e previsione.' },
      { question: 'Che cosa cambia fra le tre parti?', answer: 'Cambiano i comandi, i nemici e il ritmo: una scorre in avanti, l’altra in su.' },
      { question: 'L’installazione è necessaria?', answer: 'No, la copia nel browser si avvia subito e non chiede programmi da installare sul computer.' },
    ],
    tips: ['Prima di sbloccarne uno, prova il primo: ogni parte dura e si gioca diversamente.', 'Nella parte orizzontale i potenziamenti raccolti raddoppiano il fuoco.', 'Nel platform a blocchi, spingi contro i muri per non intralciare te stesso.'],
  },
  'tom-and-jerry-in-house-trap-ps1-2000': {
    howToPlay: ['Muovi Jerry con la levetta analogica e corri tenendo premuto R2.', 'Premi X per saltare sui mobili e afferrare i bordi dei gradini.', 'Usa le trappole con il tasto quadrato per fermare Tom per un istante.', 'Premi Start per alternare Jerry, Nibbles e Tuffy nella partita.'],
    faq: [
      { question: 'Come si sconfigge Tom?', answer: 'Non si sconfigge a pugni: lo si intrappola e lo si colpisce mentre è a terra, poi si scappa via.' },
      { question: 'Si può cambiare personaggio durante la partita?', answer: 'Sì, e serve: ogni personaggio ha abilità diverse per raggiungere posti che l’altro non può.' },
      { question: 'Quanti giocatori sono ammessi?', answer: 'Uno solo per volta, i personaggi si alternano invece di giocare insieme sullo stesso schermo.' },
    ],
    tips: ['Quando Tom si avvicina, nasconditi dietro i mobili invece di scappare in linea retta.', 'I pezzi di formaggio stanno spesso in posti che richiedono un salto dall’alto.', 'Nibbles raggiunge i buchi, Tuffy ha più forza: abbina l’ostacolo giusto al personaggio.'],
  },
  'vice-city-html5-2002': {
    howToPlay: ['Sterza con A e D, accelera con W e frena con la barra spaziale.', 'Premi Tab per cambiare vista e guardare la città dall’alto.', 'Guidi verso l’insegna gialla per accettare la missione successiva.', 'Esci dal veicolo con F per entrare in un edificio e finire il lavoro.'],
    faq: [
      { question: 'Si possono caricare i salvataggi del PC?', answer: 'Il gestore integrato permette di caricare file .b provenienti da PC o PlayStation 2.' },
      { question: 'Serve installare qualcosa?', answer: 'No, il motore WebAssembly si carica in pochi secondi e la mappa arriva in streaming mentre guidi.' },
      { question: 'Come si sfugge alla polizia?', answer: 'Cambia macchina e percorso: quando il livello di ricerca torna a zero la pattuglia perde le tue tracce.' },
    ],
    tips: ['Nelle fughe sblocca il livello di ricerca girando tra le strade strette.', 'Le mediche e le armi si raccolgono dentro gli edifici, non per strada.', 'Su cellulare compaiono comandi a schermo: su desktop restano tastiera e mouse.'],
  },
  'warriors-of-fate-ii-arcade-1992': {
    howToPlay: ['Attacca col pulsante d\'attacco, tieni premuto per concatenare i colpi.', 'Premi il tasto di salto per colpire i nemici in aria e atterrarli.', 'Raccogli il cibo con la freccia giù per ripristinare la vita.', 'Quando ti circondano, usa la mossa speciale: costa vita ma spazza via.'],
    faq: [
      { question: 'Nel roster di Warriors of Fate II quanti personaggi ci sono?', answer: 'Cinque guerrieri, ciascuno con armi proprie e attacchi che cambiano l’equilibrio del gruppo.' },
      { question: 'La versione arcade di Warriors of Fate ammette due giocatori?', answer: 'Sì, il cabinato consente la modalità cooperativa a due giocatori con combo combinate.' },
      { question: 'Le mosse speciali sono gratis?', answer: 'No, costano una quota di vita: meglio usarle quando la folla ti stringe addosso.' },
    ],
    tips: ['Atterra un nemico e colpiscilo a terra: fa più danno che quando è in piedi.', 'Due giocatori che colpiscono lo stesso bersaglio ottengono una combo congiunta.', 'Le armi speciali durano pochi secondi: vanno usate subito, non accumulate.'],
  },
  'warriors-of-fate-ii-sanjiansheng-arcade-1993': {
    howToPlay: ['Scegli il personaggio a inizio partita: ognuno ha una mossa speciale.', 'Colpisci col tasto d\'attacco e tieni premuto per i colpi concatenati.', 'Raccogli le armi e il cibo caduti dai nemici per aumentare il danno.', 'Il tasto di salto serve a colpire in aria e a scavalcare i gruppi.'],
    faq: [
      { question: 'Che differenza c’è rispetto al formato del 1992?', answer: 'Le tappe sono ridotte e i nemici resistono meno, così la partita si chiude molto prima.' },
      { question: 'La versione sanjiansheng è una conversione ufficiale?', answer: 'No, è una modifica non ufficiale diffusa in Cina, senza licenza del produttore originale.' },
      { question: 'I tre eroi di Warriors of Fate si giocano in due?', answer: 'La modifica conserva la modalità cooperativa a due giocatori del formato arcade da cui deriva.' },
    ],
    tips: ['I nemici sono più deboli che nell’originale: allenati a concatenare colpi.', 'La mossa speciale toglie poca vita, usala per aprire il passaggio.', 'Le scritte in cinese rendono il testo meno leggibile, guarda bene i menu.'],
  },
  'winning-eleven-4-ps1-1999': {
    howToPlay: ['Muovi e orienta il giocatore in campo con il pad direzionale.', 'Premi passaggio per il cross, tieni premuto per il lancio profondo.', 'Quando sei in area, usa il tasto tiro e scegli l’angolo col pad.', 'In difesa premi contrasto e metti i compagni a copertura.'],
    faq: [
      { question: 'La partita di Winning Eleven 4 si decide con la fortuna?', answer: 'No, la partita si decide con scelte tattiche e precisione nei passaggi, non con il caso.' },
      { question: 'Quanti giocatori si possono aggiungere?', answer: 'Uno solo, questo formato non offre schermate divise né la possibilità di giocare in rete.' },
      { question: 'Si possono salvare le partite?', answer: 'Il formato su PlayStation non prevede un salvataggio dei progressi come nei titoli moderni.' },
    ],
    tips: ['Passi corti e una-due aprono la difesa più di un cross immediato.', 'Porta il portiere in area sui calci d’angolo: è l’errore più comune.', 'Nei minuti finali abbassa il ritmo: una difesa solida vale più di un’azione rischiosa.'],
  },
  'worms-armageddon-n64-1999': {
    howToPlay: ['Sposta il verme con le frecce e scegli l’arma con i tasti dedicati.', 'Regola l’angolo del tiro prima di rilasciare il colpo.', 'Ricorda che il vento devia ogni bazooka e ogni granata lanciata.', 'Scava il terreno per far crollare i nemici verso il basso.'],
    faq: [
      { question: 'Come si sconfigge l’avversario?', answer: 'Bisogna azzerare i punti vita di tutti i suoi vermi, per danno diretto oppure per caduta in acqua.' },
      { question: 'Il vento cambia durante la partita?', answer: 'Sì, soffia in direzioni diverse e altera la traiettoria di missili e granate.' },
      { question: 'Worms Armageddon ammette due giocatori sullo stesso schermo?', answer: 'No, la partita mette una sola squadra contro l’altra, senza modalità a due giocatori.' },
    ],
    tips: ['Comincia con bazooka e granate: sono le armi più facili da dosare.', 'Gli attacchi aeree colpiscono tutti, ma sollevano l’intera squadra in aria.', 'Conta le munizioni: ogni arma ha un limite preciso per partita.'],
  },
  'xian-jian-qi-xia-zhuan-gba-2001': {
    howToPlay: ['Cammina con il D-pad e parla con gli abitanti con il tasto A.', 'Affronta i mostri a turni: attacca o usa una tecnica.', 'Apri i forzieri e attiva i punti di recupero per curare il gruppo.', 'Cambia personaggio attivo dal menu per usare le tecniche base.'],
    faq: [
      { question: 'Quanto dura il viaggio nel porting?', answer: 'Tre capitoli, uno per ciascun volume della storia originale girata su PC.' },
      { question: 'I dialoghi sono tradotti in italiano?', answer: 'No, i testi restano in cinese: serve almeno una conoscenza minima della lingua per seguire la trama.' },
      { question: 'Il porting è ufficiale?', answer: 'No, è un adattamento amatoriale non ufficiale, perciò la resa tecnica resta molto semplice.' },
    ],
    tips: ['Raccogli le monete dagli ostaggi sconfitti prima di andartene.', 'Nei dialoghi scegli con calma: le risposte cambiano l’atteggiamento dei personaggi.', 'Livella spesso il gruppo per non restare indifesi contro i boss.'],
  },
  'xiangqi-traveler-html5-2026': {
    howToPlay: ['Lancia i dadi per avanzare sulla mappa e scegli la strada dopo.', 'Muovi i pezzi col mouse e attiva le tessere prima di ogni mossa.', 'Spendi energia nei dadi e nelle mosse: le vittorie la ripristinano.', 'I bagli riparano un pezzo bruciato, congelato o avvelenato.'],
    faq: [
      { question: 'È un gioco di abilità o di fortuna?', answer: 'I dadi cambiano il percorso, ma la partita si vince con la strategia: contano le combinazioni che prepari.' },
      { question: 'Una estrazione casuale decide la vittoria?', answer: 'No, nessun sorteggio dà la vittoria, il tiro dei dadi soltanto indirizza il viaggio.' },
      { question: 'Quanto costa il gioco?', answer: 'È una versione per un solo giocatore, completamente offline, senza acquisti in-app né pubblicità.' },
    ],
    tips: ['Ordina le tessere da sinistra a destra: l’ordine cambia la catena.', 'Vendi gli oggetti quando le tasche sono piene.', 'Conserva le pillole di rimorso per i capitoli più difficili.'],
  },
  'xuan-yuan-sword-dos-1990': {
    howToPlay: ['Cammina con le frecce sulle mappe e usa Invio per parlare.', 'In battaglia scegli attacco, magia o oggetti con i tasti numerici.', 'Compra armi e consumabili nelle città prima di entrare nelle tombe.', 'Risolvi gli enigmi delle tombe per raggiungere i tesori nascosti.'],
    faq: [
      { question: 'Come crescono le statistiche del personaggio?', answer: 'Ogni vittoria assegna esperienza e oro, che alzano il livello e i valori di attacco e difesa.' },
      { question: 'Le pozioni scarseggiano durante gli enigmi?', answer: 'Sì, gli oggetti curativi possono finire, meglio rientrare in paese prima di esplorare a fondo.' },
      { question: 'Si può giocare con il mouse?', answer: 'La navigazione è pensata per la tastiera: frecce per muoversi, Invio per confermare i dialoghi.' },
    ],
    tips: ['Tieni d’occhio i punti magici: un incantesimo senza mana è uno spreco.', 'Prendi le spade e le armature nuove prima di visitare i boss.', 'Gli enigmi delle tombe aprono il cammino verso gli oggetti chiave.'],
  },
  'xuan-yuan-sword-ii-dos-1994': {
    howToPlay: ['Muoviti con le frecce e conferma le conversazioni con Invio.', 'Alterna attacchi normali e tecniche speciali secondo l’avversario.', 'Apri i forzieri dei dungeon per trovare gli oggetti chiave.', 'Risolvi gli enigmi dei templi: senza chiavi non si prosegue.'],
    faq: [
      { question: 'Che cosa cambia rispetto al primo capitolo?', answer: 'La mappa si allarga, arrivano alleati con cui parlare e un castello da percorrere interamente.' },
      { question: 'Si può giocare in due sulla stessa tastiera?', answer: 'No, la campagna è pensata per un solo giocatore per volta, senza modalità cooperativa.' },
      { question: 'Come si affrontano i boss?', answer: 'Studiando i loro attacchi e riservando le tecniche più forti al momento in cui sono deboli.' },
    ],
    tips: ['Porta sempre antidoti e pozioni nella riserva, non solo nella barra rapida.', 'Gli sciami vanno presi con un’arma d’area, colpirli uno alla volta fa perdere turni.', 'Equipaggia subito le armi nuove: cambiano il ritmo del combattimento.'],
  },
  'yan-loong-story-flash-2008': {
    howToPlay: ['Muoviti con le frecce e attacca con il tasto Z.', 'Premi Z in contemporanea per saltare e schivare i colpi bassi.', 'Raccogli le sfere rosse per aumentare la potenza dell’attacco.', 'Spara lo spirito del drago di fuoco contro gruppi di nemici.'],
    faq: [
      { question: 'Quali sono i due spiriti del drago?', answer: 'Il drago di fuoco lancia un proiettile, mentre il drago del vento forma un vortice protettivo.' },
      { question: 'Come si aumenta il punteggio?', answer: 'Le catene di colpi e l’uso degli spiriti nelle fasi giuste fanno salire il contatore.' },
      { question: 'Serve installare qualcosa per giocarci?', answer: 'No, è un gioco in Flash che si avvia dal browser, senza account da creare.' },
    ],
    tips: ['Non interrompere la catena: ogni colpo leggero ne spezza l’effetto.', 'I nemici volanti vanno colpiti mentre passano in aria.', 'Tra una sezione e l’altra usa gli spiriti per ripulire la schermata.'],
  },
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009': {
    howToPlay: ['Muoviti con le frecce, salta con il tasto Z e attacca con X.', 'Raccogli le sfere blu per caricare la metrica della trasformazione.', 'Le sfere rosse aumentano la vita massima del personaggio.', 'Trasformati in drago a metrica piena per colpire tutto intorno.'],
    faq: [
      { question: 'Come si attiva la trasformazione?', answer: 'Serve una carica piena della metrica speciale, che si riempie raccogliendo le sfere blu.' },
      { question: 'Quanti livelli attraversa il secondo capitolo di Yanlong?', answer: 'Una serie di livelli a scorrimento, ognuno chiuso da uno scontro contro un capo.' },
      { question: 'È più difficile del primo capitolo?', answer: 'Sì, i nemici hanno più vita e i boss attaccano con schemi ripetuti da studiare bene.' },
    ],
    tips: ['Attacca a catena prima di trasformarti per massimizzare il danno.', 'Tieni da parte le sfere blu per il momento in cui sei circondato.', 'Nei salti lungi guarda sotto: i proiettili arrivano a mezz’aria.'],
  },
  'yanlong-chuanshuo-2-shuang-long-flash-2009': {
    howToPlay: ['Muoviti con le frecce e colpisci con il tasto di attacco.', 'Cambia personaggio con il tasto dedicato per usare abilità diverse.', 'Attacca in sequenza per riempire il moltiplicatore della combo.', 'Raccogli le pozioni e le sfere di mana cadute dai nemici.'],
    faq: [
      { question: 'Il capitolo con i due draghi si può giocare in due?', answer: 'No, la versione nel browser prevede un solo giocatore che controlla entrambi i fratelli.' },
      { question: 'A che cosa serve il mana?', answer: 'Alimenta le abilità magiche, che costano punti e vanno dosate nei momenti giusti.' },
      { question: 'Come finiscono le tappe?', answer: 'Ogni area richiede di eliminare tutti i nemici e poi affrontare il capo di turno.' },
    ],
    tips: ['Il personaggio con cui inizi è solo uno: valuta chi conviene avere davanti.', 'Tieni il mana per i gruppi numerosi, non per il singolo nemico.', 'Lascia esplodere le combo prima di cambiare personaggio.'],
  },
  'yanlong-chuanshuo-3-chifeng-flash-2010': {
    howToPlay: ['Spostati con le frecce e salta con la freccia su o con il tasto Z.', 'Colpisci con X: i colpi concatenati sfondano le difese nemiche.', 'Tieni premuto X per caricare la mossa elementare speciale.', 'Decide quando usare il fuoco e quando il vento contro il nemico.'],
    faq: [
      { question: 'Quali tasti guidano Phenix?', answer: 'Le frecce per camminare e saltare, X per colpire e caricare l\'attacco speciale.' },
      { question: 'Come si carica la mossa speciale?', answer: 'Tenendo premuto X finché la barra di energia è piena, poi rilasciando il tasto.' },
      { question: 'È un gioco per una persona sola?', answer: 'Sì, la versione in browser si affronta in un solo giocatore, con la tastiera del PC.' },
    ],
    tips: ['Carica l\'energia in una zona libera, non mentre sei circondato.', 'Scaglia il vento per allontanare i nemici che ti stringono.', 'Spara i colpi in sequenza senza fermarti: le catene rendono di più.'],
  },
  'yanlong-chuanshuo-3-shuang-yan-flash-2009': {
    howToPlay: ['Cammina e salta con le frecce direzionali.', 'Sferra il colpo di spada con il tasto Z.', 'Premi X per usare la tecnica speciale, che consuma magia.', 'Alterna i due eroi e scegli l\'attacco elementare più adatto.'],
    faq: [
      { question: 'Come si passa da un eroe all\'altro?', answer: 'Il personaggio si scambia a piacere tra un\'area e l\'altra, scegliendo quale attacco elementale usare.' },
      { question: 'A cosa servono i potenziamenti raccolti?', answer: 'Aumentano vita, magia e forza d\'attacco, così le tecniche speciali pesano molto di più.' },
      { question: 'Che cosa succede quando finiscono i punti magia?', answer: 'La tecnica speciale non si attiva più e il tasto X non produce alcun effetto.' },
    ],
    tips: ['Cambia eroe solo a catena finita: il cambio interrompe i colpi.', 'Raccogli i potenziamenti di vita prima di affrontare il padrone.', 'Non correre a testa bassa: gli attacchi nemici si leggono prima.'],
  },
  'yie-ar-kung-fu-nes-1985': {
    howToPlay: ['Cammina a destra e a sinistra con le frecce.', 'Salta con la freccia su e china il personaggio con la freccia giù.', 'Premi il tasto d\'attacco per pugni e calci, in basso o in alto.', 'Svuota la barra di vita dell\'avversario prima che finisca la tua.'],
    faq: [
      { question: 'Quanti avversari si affrontano nel torneo?', answer: 'Undici maestri uno dopo l\'altro, e l\'ultimo di loro è il campione da battere.' },
      { question: 'Come si distinguono le mosse alte da quelle basse?', answer: 'Stai in piedi o china: la posizione scelta decide se colpisci in alto oppure alle gambe.' },
      { question: 'Si può affrontare un amico sullo stesso Famicom?', answer: 'Sì, il titolo è indicato per due giocatori sullo stesso schermo, con comandi separati.' },
    ],
    tips: ['Muoviti quando l\'avversario carica il colpo, non dopo che ha colpito.', 'Colpisci in basso a chi si china e in alto a chi salta.', 'L\'ultimo maestro è più svelto: usa i salti per non restare con le spalle al muro.'],
  },
}
