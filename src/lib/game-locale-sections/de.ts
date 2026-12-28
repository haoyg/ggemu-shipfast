import type { GameLocaleSection } from '../game-locale-sections'

// The steps, the questions and the tips of the German pages. Every
// German page carries its own copy of these three blocks, so the
// panels below the overview never print the same guide on every title.
export const de: Record<string, GameLocaleSection> = {
  '1942-cn-nes-1985': {
    howToPlay: ['Führen Sie die P-38 mit dem Steuerkreuz in alle acht Richtungen.', 'Feuern Sie mit der Haupttaste, um die leichten Jäger zu treffen.', 'Nutzen Sie die Nebentaste für eine unverwundbare Loop-Rollung.', 'Bleiben Sie unten, um ankommende Geschosse früh zu sehen.'],
    faq: [
      { question: 'Ist das hier eine eigene Fassung von 1942?', answer: 'Nein, es ist ein ins Chinesische übersetzter ROM des Capcom-Originals von 1985.' },
      { question: 'Wie viele Piloten spielen am Stück?', answer: 'Nur einer, es gibt keinen Zwei-Spieler-Modus in diesem Flug.' },
      { question: 'Wie bekomme ich die stärkere Waffe?', answer: 'Zerstören Sie eine ganze rote Formation, dann fällt ein POW-Symbol, das Sie aufsammeln.' },
    ],
    tips: ['Die Loop-Rollung ist nur wenige Male pro Abschnitt verfügbar.', 'Bleiben Sie tief, sonst sehen Sie die Geschosse zu spät.', 'Sammeln Sie POW-Symbole sofort, bevor die Formation weiterfliegt.'],
  },
  '1943-the-battle-of-midway-cn-nes-1988': {
    howToPlay: ['Bewegen Sie die P-38 mit dem Steuerkreuz seitlich und vertikal.', 'Halten Sie die Feuertaste gedrückt, um die Maschinengewehre zu senden.', 'Lösen Sie die Spezialtaste für Blitze oder eine Loop-Rollung aus.', 'Füllen Sie die Energieleiste durch Symbole roter Staffeln wieder auf.'],
    faq: [
      { question: 'Was macht die Energieleiste in diesem Spiel?', answer: 'Sie ist zugleich Leben und Timer: Sie sinkt ständig, und Special-Angriffe kosten zusätzlich davon.' },
      { question: 'Welche Gegner kommen am Ende eines Abschnitts?', answer: 'Große Schlachtschiffe, die erst mit viel Schaden und gutem Timing zu versenken sind.' },
      { question: 'Welche Waffen gibt es als Bonus?', answer: 'Laser, Breitseite und Granaten sowie Energie-Nachfüllungen je nach Symbol.' },
    ],
    tips: ['Feuern Sie nicht permanent, sonst reicht die Energie nicht bis zum Schlachtschiff.', 'Nutzen Sie den Blitz, wenn dichte Salven keine Ausweichmöglichkeit lassen.', 'Sammeln Sie Nachladeboni, bevor Sie in den nächsten Abschnitt starten.'],
  },
  '1944-cn-nes-1988': {
    howToPlay: ['Steuern Sie den Jäger mit dem Steuerkreuz durch die Feindformationen.', 'Halten Sie die Feuertaste gedrückt und treffen Sie die Bomber zuerst.', 'Lösen Sie die Spezialtaste für den blitzartigen Bildschirmräumer aus.', 'Beobachten Sie die Treibstoffanzeige, sie ist zugleich Ihr Leben.'],
    faq: [
      { question: 'Ist 1944 ein echter Nachfolger von 1943?', answer: 'Nein, es ist ein inoffiziell veränderter ROM-Hack ohne Namenslizenz des Herstellers.' },
      { question: 'Was wurde gegenüber dem Original verändert?', answer: 'Der Aufbau ähnelt dem Original, Bonusinhalte und Werte der ROM-Änderung sind nicht offiziell dokumentiert.' },
      { question: 'Wie viele Spieler sind möglich?', answer: 'Das Spiel läuft im Einzelspiel, ein Mehrspielermodus ist nicht vorgesehen.' },
    ],
    tips: ['Die Kraftstoffanzeige ist Ihr Leben, füllen Sie sie nach, wenn es eng wird.', 'Feuern Sie gezielt auf die roten Staffeln, sie liefern Nachladeboni.', 'Bleiben Sie in Bewegung, damit Bomben und Geschosse ins Leere laufen.'],
  },
  'animal-crossing-wild-world-nds-2005': {
    howToPlay: ['Tragen Sie Angel und Netz immer bei sich, wenn Sie das Dorf erkunden.', 'Sprechen Sie Nachbarn an, um Aufträge zu erhalten.', 'Verkaufen Sie Fische für Bells und zahlen damit Ihre Schulden ab.', 'Öffnen Sie die Museumstafeln, um Ihre Sammlung zu erweitern.'],
    faq: [
      { question: 'Läuft die Zeit in Wild World in Echtzeit?', answer: 'Ja, Uhren, Wetter und Jahreszeiten laufen auch dann weiter, wenn Sie das Gerät nicht in der Hand halten.' },
      { question: 'Wie bleibt der Dorfstand erhalten?', answer: 'Das Spiel speichert automatisch, gespeicherte Dörfer lassen sich später wieder öffnen.' },
      { question: 'Kann man Freunde im Dorf besuchen?', answer: 'Ja, die Nintendo DS unterstützt lokalen kabellosen Besuch zwischen Freunden.' },
    ],
    tips: ['Notieren Sie Wünsche der Nachbarn, damit Aufträge schneller erledigt sind.', 'Sparen Sie Bells, bevor Sie den größten Teil für Möbel ausgeben.', 'Kurze tägliche Besuche bringen mehr als ein langer Marathonspielabend.'],
  },
  'battle-city-nes-1985': {
    howToPlay: ['Bewegen Sie Ihren Panzer mit dem Steuerkreuz in vier Richtungen.', 'Schießen Sie mit der Feuertaste auf die Panzer am oberen Rand.', 'Zielen Sie zuerst auf die Panzer, die direkt auf die Basis zufahren.', 'Sammeln Sie Granate, Schaufel und Panzerung, sobald sie erscheinen.'],
    faq: [
      { question: 'Wie viele Spieler können mitspielen?', answer: 'Auf einem Bildschirm fahren zwei Panzer gleichzeitig, jeder mit eigenem Steuerkreuz.' },
      { question: 'Was bewirken die Boni?', answer: 'Granate schlägt mehrere Panzer, Schaufel verbreitert den Schuss und Panzerung schützt kurz gegen Treffer.' },
      { question: 'Wie räumt man eine Stufe?', answer: 'Alle Panzer der Welle müssen vernichtet werden, danach öffnet sich der nächste Abschnitt.' },
    ],
    tips: ['Bleiben Sie nicht auf offener Fläche, die gegnerische Geschosse kreuzen.', 'Schießen Sie auf Ziegel, um sich einen Weg zur Basis freizumachen.', 'Sparen Sie die Granate für einen Angriff auf die Basis.'],
  },
  'bomberman-nes-1985': {
    howToPlay: ['Bewegen Sie Bomberman mit dem Steuerkreuz durch das Raster.', 'Legen Sie Bomben mit der Aktionstaste ab und laufen Sie sofort weg.', 'Suchen Sie die Ausgangstür, bevor die Zeit abläuft.', 'Nehmen Sie Kraftungen auf, sie vergrößern Bombenzahl und Reichweite.'],
    faq: [
      { question: 'Wie öffnet man die Ausgangstür?', answer: 'Sie liegt unter einem zerstörbaren Block, den Sie sprengen und dann betreten.' },
      { question: 'Was bringen die Kraftungen?', answer: 'Mehr Bomben auf einmal, größere Reichweite und höheres Lauftempo.' },
      { question: 'Was passiert bei einer Fehlzündung?', answer: 'Die eigene Bombe richtet Schaden an, Sie verlieren ein Leben und der Abschnitt beginnt erneut.' },
    ],
    tips: ['Legen Sie die zweite Bombe erst, wenn die erste platzt.', 'Nutzen Sie Wände, um Feinde in die Flucht zu treiben.', 'Sammeln Sie erst Bonusgegenstände, dann stoßen Sie zur Tür vor.'],
  },
  'cadillacs-and-dinosaurs-arcade-1993': {
    howToPlay: ['Greifen Sie mit der Sprungtaste an und führen Sie Kombo-Treffer aus.', 'Setzen Sie den Specialangriff ein, wenn ein Boss offensteht.', 'Heben Sie Waffen und Sprengsätze vom Boden auf, statt leer zu bleiben.', 'Springen Sie auf bestimmte Dinosaurier, um sie kurz zu reiten.'],
    faq: [
      { question: 'Wie viele Figuren stehen am Anfang zur Wahl?', answer: 'Vier, jede mit eigenen Kampftechniken; bis zu drei davon spielen gleichzeitig.' },
      { question: 'Lohnt sich ein Specialangriff sofort?', answer: 'Er kostet etwas Leben, bringt aber im richtigen Moment eine ganze Gruppe durcheinander.' },
      { question: 'Gibt es Gegenstände auf den Strecken?', answer: 'Ja, Waffen, Sprengstoff sowie Gesundheits- und Extra-Leben-Pakete liegen dort bereit.' },
    ],
    tips: ['Schlagen Sie Feinde gegeneinander, statt sie einzeln zu bekämpfen.', 'Bleiben Sie in Bewegung, sonst sind Sie von allen Seiten umstellt.', 'Heben Sie die Extras früh ab, sie verschwinden schnell vom Bildschirm.'],
  },
  'championship-lode-runner-nes-1985': {
    howToPlay: ['Laufen Sie mit dem Steuerkreuz und springen Sie über die Lücken.', 'Graben Sie mit der Grabtaste ein Loch neben einen Wächter.', 'Klettern Sie auf Leitern nach oben, um an jedes Goldstück zu kommen.', 'Sammeln Sie alle Stücke, bevor Sie den Ausgang ansteuern.'],
    faq: [
      { question: 'Wozu dienen die gegrabenen Löcher?', answer: 'Sie fangen Wächter für kurze Zeit und öffnen Wege nach unten.' },
      { question: 'Wie lange bleibt ein Loch offen?', answer: 'Nur kurze Zeit, danach füllt es sich wieder mit Erde.' },
      { question: 'Muss ich jedes Goldstück einsammeln?', answer: 'Ja, der Abschnitt gilt erst als geschafft, wenn das gesamte Gold gesammelt ist.' },
    ],
    tips: ['Locken Sie Wächter ins Loch, bevor Sie das Gold daneben holen.', 'Graben Sie nicht unter Ihren eigenen Füßen, Sie sitzen sonst fest.', 'Planen Sie die Route, damit Sie Leitern nicht doppelt hochsteigen.'],
  },
  'chinese-mahjong-html5': {
    howToPlay: ['Ziehen Sie mit der Maus einen Stein vom Mauerrest.', 'Verwerfen Sie einen Stein, indem Sie ihn ins Feld legen.', 'Bilden Sie Reihen zu Dreiergruppen und Paaren aus.', 'Gewinnen Sie ab acht Fan mit dem entsprechenden Knopf.'],
    faq: [
      { question: 'Wie viele Personen spielen hier mit?', answer: 'Sie spielen gegen das Programm, die übrigen Hände am Tisch führt die Maschine selbst.' },
      { question: 'Warum zählt meine Hand nicht als Gewinn?', answer: 'Neben dem Muster aus vier Gruppen und einem Paar braucht jede Hand mindestens acht Fan.' },
      { question: 'Wie zufällig ist eine Partie hier?', answer: 'Der Zufall steckt im Ziehen der Steine aus der Wand, die Bewertung folgt festen Regeln. Geld wird hier nicht eingesetzt.' },
    ],
    tips: ['Halten Sie mittlere Steine von 2 bis 8, sie passen zu mehr Gruppen.', 'Legen Sie Wertungen erst fest, wenn das Ergebnis feststeht.', 'Melden Sie einen Kon erst, wenn die Fan-Höhe wirklich erreicht ist.'],
  },
  'chinese-paladin-dos-1995': {
    howToPlay: ['Bewegen Sie Li Xiaoyao mit den Pfeiltasten über die Landkarte.', 'Öffnen Sie Häuser und sprechen Sie mit Figuren per Bestätigung.', 'Wählen Sie im Kampf Angriff, Zauber oder Gegenstand aus dem Menü.', 'Verwalten Sie Lebenspunkte und Qi, bevor die nächste Runde kommt.'],
    faq: [
      { question: 'Wie läuft ein Gefecht ab?', answer: 'Es läuft rundenweise, jede Figur wählt pro Runde einen Befehl aus dem Menü und handelt erst danach.' },
      { question: 'Was bedeutet Qi in diesem Spiel?', answer: 'Qi ist der Vorrat an Zauberenergie der Gruppe, er wird beim Wirken verbraucht und wächst mit der Erfahrung.' },
      { question: 'Kann ich einen Spielstand sichern?', answer: 'Ob und wo diese DOS-Fassung im Browser speichert, hängt von der Umsetzung ab, im Menü lässt sich das prüfen.' },
    ],
    tips: ['Erkunden Sie jeden Ort vollständig, dort liegen oft Nebenquests.', 'Verteilen Sie Qi auf wenige starke Zauber statt auf viele schwache.', 'Kaufen Sie vor einem Endgegner Heilkräuter, wenn das Gold reicht.'],
  },
  'chobits-atashi-dake-no-hito-game-boy-advance-2002': {
    howToPlay: ['Wählen Sie im Textfeld ein passendes Schlüsselwort aus.', 'Bestätigen Sie Chis Reaktion, um ihre Zuneigung zu steigern.', 'Erledigen Sie Chis Übungen im Tagesplan, bevor die Zeit endet.', 'Legen Sie den Tag fest, bevor Sie das nächste Ereignis wählen.'],
    faq: [
      { question: 'Wie entsteht die Beziehung zu Chi?', answer: 'Über Dialoge, Übungen und gemeinsame Tage steigt ein Zuneigungswert, der neue Szenen freischaltet.' },
      { question: 'Gibt es mehrere Enden?', answer: 'Ja, je nachdem wie Ihre Entscheidungen ausfallen und wie hoch Chis Zuneigung ist, treffen Sie auf andere Enden.' },
      { question: 'Wie wird die Fassung gesteuert?', answer: 'Das Original nutzt Knöpfe des GBA, im Browser wird meist eine Bildschirmsteuerung eingeblendet.' },
    ],
    tips: ['Achten Sie auf Chis Stimmung, sie ändert sich je nach Tageszeit.', 'Wiederholen Sie Schlüsselwörter, die Chi noch nicht kennt.', 'Bleiben Sie bei Ihren Ressourcen, lange Tage kosten Zeit.'],
  },
  'circus-charlie-nes-1984': {
    howToPlay: ['Springen Sie mit dem Knopf über Bälle, Reifen und Löwenrücken.', 'Schwingen Sie am Trapez mit dem Richtungsknopf vor und zurück.', 'Fangen Sie die Ballone am Bildschirmrand für Extraseit.', 'Setzen Sie die Stange über die Pferde im galoppierenden Schritt.'],
    faq: [
      { question: 'Wie viele Akte umfasst das Spiel?', answer: 'Fünf Artistennummern: Bälle, Löwen, Pferde mit Stange, brennende Reifen und ein Trapez am Ende.' },
      { question: 'Was passiert bei einem Absturz?', answer: 'Sie verlieren eines von drei Leben und beginnen den aktuellen Auftritt erneut, gesammelte Ballone sind dann weg.' },
      { question: 'Wie steuert man das Spiel im Browser?', answer: 'Die Sprünge übernehmen die Pfeiltasten und ein Knopf, eine Gamepad- oder Touch-Bedienung bietet der Browser meist zusätzlich an.' },
    ],
    tips: ['Lernen Sie den Rhythmus jedes Hindernisses, bevor Sie weitergehen.', 'Bleiben Sie im Takt statt zu springen, Fehler kosten Zeit.', 'Sichern Sie jeden Ballon, die Uhr läuft ohne Pause weiter.'],
  },
  'commandos-dos-1998': {
    howToPlay: ['Schalten Sie die Perspektive mit der Tabulatortaste um.', 'Setzen Sie einen Befehl fest, bevor Sie losschießen, mit Pause.', 'Schneiden Sie Seile oder Brücken, um Wachen abzulenken.', 'Tragen Sie das Zielobjekt zum Abholpunkt und verbergen Sie sich.'],
    faq: [
      { question: 'Lässt sich das Spiel pausieren?', answer: 'Ja, eine Pause hält die Uhr an, damit Sie Befehle setzen und die Lage in Ruhe prüfen können.' },
      { question: 'Warum weckt ein Schuss die ganze Basis?', answer: 'Ein einzelner Schuss alarmiert die Wachen, und sobald der Alarm läuft, rückt Verstärkung in Ihr Zielgebiet vor.' },
      { question: 'Für wie viele Spieler ist das gedacht?', answer: 'Die Aufgaben sind für eine einzelne Person ausgelegt, das Team führen Sie selbst über die Spezialisten.' },
    ],
    tips: ['Gehen Sie statt zu laufen, Schritte machen weniger Lärm.', 'Nutzen Sie die Spezialfähigkeit, bevor Sie direkt angreifen.', 'Planen Sie die Rückzugsroute, bevor Sie das Ziel anfassen.'],
  },
  'contra-1987-arcade-1987': {
    howToPlay: ['Bewegen Sie sich mit dem Joystick, schießen Sie mit dem zweiten Knopf.', 'Richten Sie das Feuer diagonal, um fliegende Gegner zu treffen.', 'Sammeln Sie Kapseln ein, die vorbeifliegende Waffen einrüsten.', 'Springen Sie über Minen und ducken Sie sich unter Geschossen.'],
    faq: [
      { question: 'Teilen sich zwei Commandos den Bildschirm?', answer: 'Zwei Spieler teilen sich den Bildschirm und spielen kooperativ, was die harten Etappen spürbar leichter macht.' },
      { question: 'Wie viele Etappen gibt es?', answer: 'Acht Etappen wechseln zwischen seitlich scrollenden Abschnitten und Draufsicht, am Ende steht jedes Mal ein großer Gegner.' },
      { question: 'Gibt es im Spiel Glück?', answer: 'Die Verteilung der Waffenkapseln ist zufällig, deshalb kann ein Level mitten im Lauf die stärkere Waffe bringen.' },
    ],
    tips: ['Sichern Sie früh die Streuwaffe, sie deckt ganze Breiten ab.', 'Bleiben Sie in Bewegung, stehende Ziele treffen leichter.', 'Im Zweispieler-Modus deckt ihr euch gegenseitig ab.'],
  },
  'contra-gender-swap-nes-1988': {
    howToPlay: ['Laufen Sie mit den Pfeiltasten und springen Sie über Abgründe.', 'Schießen Sie in acht Richtungen, auch diagonal nach oben.', 'Zielen Sie auf Automattürme, bevor sie Ihre Deckung erreichen.', 'Fangen Sie schwebende Pods, sie wechseln die aktuelle Waffe.'],
    faq: [
      { question: 'Ist das eine offizielle Veröffentlichung?', answer: 'Nein, es ist eine inoffizielle Fan-Variante mit neu gezeichneten Figuren, herausgegeben hat Konami den Titel nicht.' },
      { question: 'Was unterscheidet diese Fassung vom Original?', answer: 'Die Level und die Gegner stammen aus dem Original, neu sind vor allem die gezeichneten Spielfiguren.' },
      { question: 'Wie viele Spieler werden unterstützt?', answer: 'Zwei Spieler teilen sich einen Bildschirm und helfen sich gegenseitig, jede Person mit eigener Figur.' },
    ],
    tips: ['Nehmen Sie den Feuerschütz, er räumt mehrere Gegner auf einmal.', 'Bleiben Sie in Bewegung, statt im Geschoss zu verweilen.', 'Greifen Sie den Endgegner früh an, bevor er die Breite füllt.'],
  },
  'contra-hard-corps-genesis-1994': {
    howToPlay: ['Wählen Sie am Anfang einen der vier Soldaten aus.', 'Laufen Sie mit dem Stick und drücken Sie die Feuertaste.', 'Wechseln Sie mit dem Ausweichknopf in den Rollschritt.', 'Merken Sie sich die Abzweigungen, bevor Sie weitergehen.'],
    faq: [
      { question: 'Was unterscheidet die vier Soldaten?', answer: 'Jeder startet mit einer anderen Standardwaffe und einer eigenen Sonderfähigkeit, die im Laufe des Spiels stärker wird.' },
      { question: 'Wie funktionieren die verzweigten Wege?', answer: 'An bestimmten Stellen wählen Sie zwischen zwei Fortsetzungen, und beide Wege enden auf einem anderen Endgegner.' },
      { question: 'Warum enden vieleVersuche nach kurzer Zeit?', answer: 'Ein Treffer reicht oft, und wer stehen bleibt, wird von mehreren Gegnern gleichzeitig getroffen.' },
    ],
    tips: ['Sparen Sie den Spezialangriff für die Endgegner auf.', 'Lernen Sie die Rolltechnik, sie rettet vor einem Treffer.', 'Nehmen Sie früh eine Waffenverbesserung mit, sie zahlt sich aus.'],
  },
  'contra-iii-the-alien-wars-snes-1992': {
    howToPlay: ['Laufen Sie mit dem Steuerkreuz und springen Sie über Gruben.', 'Feuern Sie mit der Schusstaste in acht Richtungen, auch diagonal.', 'Wechseln Sie per Knopfdruck die zweite Waffe bei Angriffen von hinten.', 'Werfen Sie mit der Schultertaste Bomben gegen dichte Feindgruppen.'],
    faq: [
      { question: 'Wie viele Waffen kann ich gleichzeitig tragen?', answer: 'Zwei Waffen sind aktiv, per Knopfdruck wechseln Sie zwischen beiden.' },
      { question: 'Gibt es Abschnitte in der Draufsicht?', answer: 'Ja, dort zielen Sie in alle Richtungen und müssen rundum aufpassen.' },
      { question: 'Fährt man in diesem Teil auch ein Fahrzeug?', answer: 'In manchen Abschnitten sitzen Sie in einem Fahrzeug oder hängen an Greifhaken.' },
    ],
    tips: ['Sichern Sie früh den Streuschuss, er räumt ganze Feindgruppen.', 'Lernen Sie die Boss-Angriffsfolgen auswendig, sonst treffen Sie ihn nie.', 'Bleiben Sie in der Draufsicht in Bewegung, dort kommen Gegner von allen Seiten.'],
  },
  'contra-nes-1988': {
    howToPlay: ['Springen Sie über Gruben und schießen Sie auch in die Höhe.', 'Zielen Sie mit dem Steuerkreuz in acht Richtungen, auch diagonal.', 'Schießen Sie schwebende Kapsel, um Waffen-Boni zu enthüllen.', 'Im zweiten Teil steigen Sie durch senkrechte Basen nach oben.'],
    faq: [
      { question: 'Wie spielt man Contra zu zweit?', answer: 'Zwei Spieler teilen sich den Bildschirm und laufen unabhängig nach oben.' },
      { question: 'Was bringt der Konami-Code?', answer: 'Er startet das Spiel mit 30 Leben und nimmt den ersten Level etwas Druck.' },
      { question: 'Ist der Ton der Konsolenfassung der Arcade-Version ähnlich?', answer: 'Nein, die Famicom-Version klingt nach den Soundchips der Konsole, nicht wie der Arcade-Automat.' },
    ],
    tips: ['Der Konami-Code beim Titelbildschirm startet mit 30 Leben.', 'Bleiben Sie in Bewegung, stehende Soldaten zielen sofort auf Sie.', 'Nehmen Sie den Fächer, er trifft Gegner in fünf Richtungen.'],
  },
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997': {
    howToPlay: ['Laufen Sie mit dem linken Stick und springen Sie mit dem Kreisknopf.', 'Drehen Sie den Stick im Kreis, um Crash zu verwinden.', 'Zerschlagen Sie Kisten per Sprung, um Bananen und Masken zu finden.', 'Schlagen Sie mit X Gegner ab, ducken Sie sich mit dem Dreieck.'],
    faq: [
      { question: 'Wie viele Kristalle brauche ich für neue Level?', answer: 'In jedem Level brauchen Sie vier von sechs Kristallen, um weiterzukommen.' },
      { question: 'Was bewirkt die Aku-Aku-Maske?', answer: 'Sie gibt Crash für kurze Zeit Unverwundbarkeit und schützt vor Gegnern und Stürzen.' },
      { question: 'Gibt es Tiere, auf denen man reiten kann?', answer: 'Ja, unter anderem trägt ein Eisbär Crash durch ein ganzes Level.' },
    ],
    tips: ['Zerstören Sie jede Kiste, dahinter liegen fast immer Bananen.', 'Frühe Sprünge mit exaktem Timing verhindern Fehltritte in die Leere.', 'Auf glattem Eis rutschen Sie weiter, planen Sie den Landepunkt vorher.'],
  },
  'crash-bandicoot-ps1-1996': {
    howToPlay: ['Springen Sie auf Kisten, um höhere Podeste und Bananen zu erreichen.', 'Drehen Sie den Steuerkreuz, damit Crash sich im Kreis dreht.', 'Nutzen Sie den Sprungknopf, um Kisten und Gegner zu treffen.', 'Merken Sie sich, wo der Ausgang liegt, er bleibt nicht lange sichtbar.'],
    faq: [
      { question: 'Was sammelt Crash unterwegs?', answer: 'Wumpa-Früchte, von denen alle hundert Stück ein zusätzliches Leben geben.' },
      { question: 'Wie viele Leben gibt es am Anfang?', answer: 'Es starten mit drei Leben, die Wumpa-Früchte füllen sie nach und nach wieder auf.' },
      { question: 'Läuft das Spiel ohne Zusatzsoftware im Browser?', answer: 'Ja, die Seite nutzt eine Flash-Emulation, Steuerung und Ton laufen direkt im Browser.' },
    ],
    tips: ['Sammeln Sie Wumpa-Früchte, sie sind Ihre Reserve für spätere Level.', 'Merken Sie sich, wo Gegner stehen, sie warten an festen Stellen.', 'Erst die Kisten zu zerschlagen lohnt sich, meist steckt ein Bonus dahinter.'],
  },
  'dad-n-me-flash-2005': {
    howToPlay: ['Bewegen Sie den violetten Helden mit den Pfeiltasten durch die Gegend.', 'Schlagen Sie mit Z zu, X löst den Special für mehrere Gegner aus.', 'Treten Sie zurück, sobald mehrere Kinder Sie gleichzeitig umringen.', 'Werfen Sie Mülltonnen und andere Gegenstände als Waffe.'],
    faq: [
      { question: 'Kann man Dad \'n Me zu zweit spielen?', answer: 'Nein, das Spiel ist für eine Person ausgelegt, einen Zwei-Spieler-Modus gibt es nicht.' },
      { question: 'Wie werden die Punkte gezählt?', answer: 'Jeder besiegte Gegner und jede zertrümmerte Umgebung bringt Punkte.' },
      { question: 'Was ist der Unterschied zwischen Z und X?', answer: 'Z schlägt normal, X löst den Special aus, der gleich mehrere Gegner trifft.' },
    ],
    tips: ['Treten Sie nach jedem Schlag zurück, das ist schneller als Kämpfen.', 'Nutzen Sie den Special, wenn mehr als drei Kinder Sie umringen.', 'Üben Sie zuerst das Timing, ein zu früher Schlag trifft ins Leere.'],
  },
  'donkey-kong-nes-1983': {
    howToPlay: ['Laufen Sie mit dem Steuerkreuz und steigen Sie an Leitern nach oben.', 'Springen Sie über rollende Fässer, warten Sie deren Laufbahn ab.', 'Nehmen Sie den Hammer, er zerschlägt Fässer und Gegner.', 'Bei Feuerkugeln springen Sie über den Boden oder ducken Sie sich.'],
    faq: [
      { question: 'Wie viele Welten hat die Famicom-Fassung?', answer: 'Die Konsolefassung spielt vier Welten mit eigenen Fässern und neuen Hindernissen.' },
      { question: 'Was bewirkt der Hammer?', answer: 'Für eine begrenzte Zeit zerschlagen Sie damit Fässer und treffen Gegner direkt.' },
      { question: 'Wie viele Punkte zählt ein Fass?', answer: 'Jedes Fass gibt Punkte, das Eintreffen des Affen bringt den entscheidenden Abschluss.' },
    ],
    tips: ['Springen Sie nie in ein Fass, warten Sie bis es an der Kante vorbei ist.', 'Erkunden Sie erst die Leitern, nicht jede führt nach oben.', 'Auf Förderbändern laufen Sie gegen den Lauf, sonst landen Sie unten.'],
  },
  'double-dragon-advance-gba-2003': {
    howToPlay: ['Gehen Sie mit dem Steuerkreuz seitlich, A löst den Angriff aus.', 'Greifen Sie schnell hintereinander an, damit die Combo-Anzeige steigt.', 'Ist die Combo-Leiste voll, lösen Sie den Super-Angriff aus.', 'Heben Sie Peitsche, Messer oder Fässer auf, sie treffen härter.'],
    faq: [
      { question: 'Gibt es einen Zwei-Spieler-Modus?', answer: 'Ja, im Modus zu zweit steuert Jimmy Lee den zweiten Kämpfer.' },
      { question: 'Wie funktioniert die Combo-Leiste?', answer: 'Aufeinanderfolgende Treffer füllen sie, ist sie voll, folgt ein starker Special-Angriff.' },
      { question: 'Kann man blocken und ausweichen?', answer: 'Ja, beide Figuren können blocken und seitlich ausweichen, das hält Angriffe auf Distanz.' },
    ],
    tips: ['Werfen Sie Gegner in die Gruppe, das schafft Platz.', 'Greifen Sie nicht an, wenn der Boss zuschlägt, sondern weichen Sie zurück.', 'Sammeln Sie Waffen vom Boden, sie sparen Leben.'],
  },
  'double-dragon-ii-revenge-nes-1989': {
    howToPlay: ['A greift nach rechts an, B nach links, egal wie Sie stehen.', 'Springen Sie mit beiden Angriffstasten gleichzeitig.', 'Drücken Sie oben im Sprung eine Angriffstaste für den Wirbeltritt.', 'Bleiben Sie auf Abstand zu Gruben und Stacheln am Rand.'],
    faq: [
      { question: 'Warum ist die Angriffsrichtung an eine Taste gebunden?', answer: 'A schlägt immer nach rechts, B immer nach links, so stehen Gegner auf beiden Seiten.' },
      { question: 'Wie stark sind die Spezialbewegungen?', answer: 'Sie räumen ganze Gruppen leer und nehmen Bossen schnell viel Leben.' },
      { question: 'Unterstützt die Fassung zwei Spieler?', answer: 'Ja, die Konsolenversion bietet einen Koop-Modus mit zwei Charakteren.' },
    ],
    tips: ['Beide Angriffstasten gleichzeitig lassen die Figur springen.', 'Greifen Sie in beide Richtungen an, sonst bleibt eine Seite frei.', 'In der Luft zielt ein erneuter Tastendruck auf den Boss.'],
  },
  'double-dragon-iii-the-sacred-stones-nes-1991': {
    howToPlay: ['Laufen Sie mit den Pfeiltasten nach links und rechts.', 'Schlagen Sie mit der A-Taste zu und springen Sie mit B.', 'Sammeln Sie am Ende jeder Etappe den heiligen Stein ein.', 'Zwei Spieler teilen sich denselben Bildschirm im Koop-Modus.'],
    faq: [
      { question: 'Wie viele Etappen umfasst der Durchlauf?', answer: 'Der Durchlauf umfasst sechs Etappen, jede mit eigener Landkarte und einem Endgegner.' },
      { question: 'Wie viele Spieler sind am Start?', answer: 'Neben dem Einzelspiel gibt es einen Koop-Modus für zwei Spieler an einem Bildschirm.' },
      { question: 'Worum geht es in der Handlung?', answer: 'Ein Kämpfer reist um die Welt, um die drei heiligen Steine zu finden und den Endgegner zu besiegen.' },
    ],
    tips: ['Zwei Feinde gleichzeitig anzugehen kostet Lebensenergie, treffen Sie nur einen.', 'Nehmen Sie Waffen auf, die Ihnen besiegte Gegner droppen.', 'Setzen Sie die Spezialattacke ein, wenn mehrere Feinde auf einmal angreifen.'],
  },
  'double-dragon-v-the-shadow-falls-jaguar-1994': {
    howToPlay: ['Steuern Sie Ihren Kämpfer über das Steuerkreuz.', 'Greifen Sie mit A an, B und C stehen für Wurf und Special Moves.', 'Lösen Sie Richtungsbefehl plus Knopfdruck für Spezialtechniken aus.', 'Arbeiten Sie sich im Turnier bis zum Endgegner vor.'],
    faq: [
      { question: 'Steht im Turnier ein Gegner gegen einen Menschen?', answer: 'Das Turnier wird im Einzelspiel bestritten, der Gegner steuert der Computer.' },
      { question: 'Auf welcher Konsole erschien das Spiel?', answer: 'Der Jaguar-Ableger erschien exklusiv für den Atari Jaguar und beendet die Double-Dragon-Reihe.' },
      { question: 'Was zählt beim Kämpfen mehr, Angriff oder Abwehr?', answer: 'Blocken und das richtige Timing bringen mehr Punkte als blindes Drauflosstempeln.' },
    ],
    tips: ['Zwei sichere Combos genügen, den Rest entscheidet das Timing.', 'Werfen Sie einen Gegner in eine Ecke, statt ihn leerzuschlagen.', 'Ein voller Balken kündigt den Super Move an, setzen Sie ihn im richtigen Moment ein.'],
  },
  'doudizhu-gcoin-html5-2013': {
    howToPlay: ['Bieten Sie, um die Rolle des Landlords zu übernehmen.', 'Oder Sie starten als Bauer und spielen gegen die beiden anderen.', 'Legen Sie nur Kombinationen ab, die die Spielregeln zulassen.', 'Geben Sie Ihren Zug ab, sobald Ihre Hand leer ist.'],
    faq: [
      { question: 'Worum geht es bei Dou Dizhu?', answer: 'Drei Spieler teilen sich ein Deck, die zwei Bauern arbeiten gemeinsam gegen den Landlord.' },
      { question: 'Ist die Partie gegen echtes Geld?', answer: 'Nein, diese Seite nimmt kein Geld an und bietet keine Wetten an; die Runde entscheidet die Stärke der gelegten Karten.' },
      { question: 'Was ist an der GCoin-Ausgabe besonders?', answer: 'GCoin ist die Spielwährung dieser Browserfassung, sie sammeln sich im Spiel an und haben außerhalb des Spiels keinen Wert.' },
    ],
    tips: ['Melden Sie sich früh für die Landlord-Rolle, die drei Extra-Karten lohnen sich.', 'Eine Bombe schlägt jede gewöhnliche Reihe, setzen Sie sie nicht zu früh ein.', 'Behalten Sie eine Karte zurück, um den letzten Zug für sich zu entscheiden.'],
  },
  'doudizhu-html5-2013': {
    howToPlay: ['Übernehmen Sie die Rolle des Landlords oder spielen Sie als Bauer.', 'Sortieren Sie Ihr Blatt nach Reihen, um Paare und Dreier zu erkennen.', 'Beginnen Sie mit einem kleinen Paar, um die Züge zu eröffnen.', 'Spielen Sie Bomben, sobald ein Gegner eine lange Reihe bildet.'],
    faq: [
      { question: 'Wie viele Karten bekommt der Landlord?', answer: 'Der Landlord erhält zusätzlich drei Karten, die beiden Bauern teilen sich den Rest.' },
      { question: 'Welche Kombinationen sind erlaubt?', answer: 'Paare, Dreier, Dreierketten, Bomben und die üblichen Stiche einer Farbe.' },
      { question: 'Wie lange dauert eine Partie?', answer: 'Jede Runde spielt Karten ab, deshalb ist eine Partie meist nach wenigen Runden vorbei.' },
    ],
    tips: ['Sortieren Sie nach Rang statt nach Farbe, das findet die Bomben schneller.', 'Legen Sie Ihre stärkste Karte nicht gleich in der ersten Runde ab.', 'Passen Sie nicht zu lange, das kostet nur Kartenstärke.'],
  },
  'fifa-2000-major-league-soccer-ps1-1999': {
    howToPlay: ['Laufen Sie mit dem Steuerkreuz zum Ball.', 'Schießen Sie mit dem X-Knopf, wenn Sie nah am Tor stehen.', 'Passen Sie mit dem Quadrat-Knopf zu einem freien Mitspieler.', 'Wechseln Sie den kontrollierten Spieler, wenn der Gegner den Ball hat.'],
    faq: [
      { question: 'Welche Mannschaften kommen vor?', answer: 'Die Klubs der Major League Soccer, dazu internationale Vereine und Nationalteams.' },
      { question: 'Gibt es einen zweiten menschlichen Spieler?', answer: 'Nein, gespielt wird gegen den Computer, einen Co-Spieler gibt es nicht.' },
      { question: 'Wie funktioniert die Abwehr?', answer: 'Sie wechseln den Abwehrspieler, stellen tackles an und holen den Torwart bei drohendem Schuss ran.' },
    ],
    tips: ['Halten Sie den Ball statt ihn zu verteilen, riskante Pässe werden abgefangen.', 'Sparen Sie die Sprint-Taste für Vorstöße, sonst ermüden Sie zu früh.', 'Schießen Sie erst im Strafraum, Power und Richtung entscheiden über den Treffer.'],
  },
  'final-fight-3-snes-1992': {
    howToPlay: ['Gehen Sie mit dem Steuerkreuz nach links und rechts durch die Straßen.', 'Schlagen Sie mit Y und X zu und springen Sie mit B über Angriffe.', 'Heben Sie Rohre und Messer auf, sie sind nur begrenzt haltbar.', 'Füllen Sie die Super-Leiste, um den Super Move einzusetzen.'],
    faq: [
      { question: 'Was ist gegenüber den Vorgängern neu?', answer: 'Neue Kämpfer, neue Spezialtechniken und sich verzweigende Wege durch die Level.' },
      { question: 'Arbeiten zwei Kämpfer gemeinsam durch dieselben Straßen?', answer: 'Zwei Spieler arbeiten gemeinsam durch dieselben Straßen.' },
      { question: 'Wie füllt sich die Super-Leiste?', answer: 'Sie wächst, wenn Sie Feinde treffen oder selbst Schaden nehmen.' },
    ],
    tips: ['Lassen Sie die Super-Leiste für den Endgegner voll.', 'Nehmen Sie Waffen erst auf, wenn die Gegner gerade zuschlagen.', 'Bleiben Sie in Bewegung, sonst stehen Sie schnell in der Mitte.'],
  },
  'fire-emblem-the-blazing-blade-gba-2003': {
    howToPlay: ['Tippen Sie eine Einheit an, um sie auszuwählen.', 'Bewegen Sie sie auf freie Felder und bestätigen Sie mit A.', 'Wählen Sie Angriff, Item oder Warten als Aktion.', 'Beenden Sie Ihre Runde erst, wenn jede Einheit gehandelt hat.'],
    faq: [
      { question: 'Was ist das Waffendreieck?', answer: 'Schwert schlägt Axt, Axt schlägt Lanze und Lanze schlägt Schwert, gleiche Logik gilt für Magie.' },
      { question: 'Wie hilft das Gelände?', answer: 'Wälder und Festungen geben Ausweichbonus und teils zusätzliche Gesundheit.' },
      { question: 'Kann man gefallene Einheiten zurückholen?', answer: 'Nein, wer im Gefecht fällt, ist endgültig verloren, auch nachträglich nicht.' },
    ],
    tips: ['Prüfen Sie vor jedem Zug, welche Waffe der Gegner trägt.', 'Stellen Sie Heiler und Bogenschützen hinter gepanzerte Ritter.', 'Nutzen Sie Unterstützungsgespräche, um Werte dauerhaft zu heben.'],
  },
  'flame-dragon-knight-2-dos-1995': {
    howToPlay: ['Wählen Sie einen Helden und bewegen Sie ihn über die Rasterfelder.', 'Greifen Sie an oder wirken Sie einen Zauber auf dem Nachbarfeld.', 'Stellen Sie magische Schwache hinter die zähen Kämpfer.', 'Eliminieren Sie zuerst gegnerische Zauberer, bevor sie euch erreichen.'],
    faq: [
      { question: 'Was bringt ein Angriff von der Seite oder von hinten?', answer: 'Er verursacht deutlich mehr Schaden als ein Angriff von vorn.' },
      { question: 'Stehen mehrere Figuren zur Verfügung?', answer: 'Ja, eine wachsende Gruppe steht euch zur Verfügung, jede mit eigenen Stärken.' },
      { question: 'Wie hält man die Truppe am Leben?', answer: 'Heiltränke und Heilzauber halten die vorderen Kämpfer in Form.' },
    ],
    tips: ['Decken Sie den Magier mit einem Kämpfer ab, statt ihn offen zu lassen.', 'Sparen Sie die Heilmittel für die letzte Welle auf.', 'Drängen Sie mit mehreren Helden vor, ein einzelner wird leicht umringt.'],
  },
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994': {
    howToPlay: ['Bewegen Sie die Einheiten Feld für Feld über das Raster.', 'Greifen Sie an, sobald die Reichweite passt.', 'Setzen Sie Flächenzauber auf eng gedrängte Gruppen.', 'Schützen Sie schwache Magier mit vorn stehenden Rittern.'],
    faq: [
      { question: 'Profitieren Bogenschützen vom erhöhten Gelände?', answer: 'Ja, von dort treffen sie weiter entfernte Ziele und werden von unten seltener erreicht. Eine erhöhte Position ist fast immer besser.' },
      { question: 'Wie häufig begegnen Ihnen Kämpfe?', answer: 'Sehr häufig, fast nach jedem Abschnitt. Deshalb lohnt es sich, Leben und Magiepunkte schon vor dem nächsten Gefecht aufzufüllen.' },
      { question: 'Worauf sollten Sie zwischen den Gefechten achten?', answer: 'Auf die Werte der Truppe. Erfahrung stärkt die Helden, und fehlende Magiepunkte nehmen Ihnen die Zauber aus der Hand.' },
    ],
    tips: ['Stellen Sie Bogenschützen auf erhöhtes Gelände.', 'Laden Sie Flächenzauber erst, wenn viele Gegner beieinander stehen.', 'Setzen Sie Heiler hinter die vorderste Reihe.'],
  },
  'from-tv-animation-slam-dunk-2-snes-1995': {
    howToPlay: ['Steuern Sie Ihren Spieler mit dem Steuerkreuz.', 'Passen Sie mit einer Taste zu freien Mitspielern.', 'Werfen Sie mit einer anderen Taste Richtung Korb.', 'Nutzen Sie den Turbo für einen kurzen Sprint.'],
    faq: [
      { question: 'Wie viele Spieler stehen gleichzeitig auf dem Feld?', answer: 'Nur einer wird von Ihnen gesteuert, der Rest der Mannschaft übernimmt der Computer. Zu zweit am selben Gerät wird nicht gespielt.' },
      { question: 'Was passiert, wenn der Energiemeter gefüllt ist?', answer: 'Dann stehen besondere Spielzüge bereit, die deutlich mehr Wirkung haben als ein gewöhnlicher Wurf oder eine normale Defense.' },
      { question: 'Wie wird das Inter-High-Turnier gewonnen?', answer: 'Mit den meisten Punkten in den Partien der Turnierrunde. Jeder Sieg verbessert die Position Ihrer Mannschaft in der Tabelle.' },
    ],
    tips: ['Suchen Sie Abschlussoptionen nahe am Korb statt weiter draußen.', 'Balleroberung unterbricht den Angriff des Gegners sofort.', 'Vergeben Sie Pässe an freie Spieler, nicht in die Enge.'],
  },
  'gals-panic-arcade': {
    howToPlay: ['Bewegen Sie den Cursor mit Links und Rechts.', 'Schießen Sie nach oben, um Blöcke zu treffen.', 'Vermeiden Sie die herumhüpfenden Bälle.', 'Räumen Sie zuerst die Ränder des Feldes frei.'],
    faq: [
      { question: 'Wie viele Personen können mitspielen?', answer: 'Das Gerät sieht zwei Spieler vor, die sich abwechseln. Jede Person bedient Cursor und Schüsse dann für sich allein.' },
      { question: 'Was passiert, wenn der Schuss einen Ball trifft?', answer: 'Dann verlieren Sie ein Leben und der Cursor startet an anderer Stelle. Treffen Sie Blöcke nur in den ruhigen Phasen dazwischen.' },
      { question: 'Wie wird das Bild darunter freigelegt?', answer: 'Indem Sie alle farbigen Blöcke restlos vom Feld schießen. Das Motiv erscheint dann nach und nach im frei gewordenen Bereich.' },
    ],
    tips: ['Schießen Sie nur auf Lücken zwischen den Bällen.', 'Arbeiten Sie sich von den Rändern zur Mitte vor.', 'Warten Sie, bis sich die Bälle gesammelt haben.'],
  },
  'geometry-dash-advance-gba-2025': {
    howToPlay: ['Tippen Sie, damit das Quadrat über ein Hindernis springt.', 'Treffen Sie jeden Rhythmus, sonst endet der Versuch.', 'Warten Sie auf die passende Sekunde, nicht auf Schnelligkeit.', 'Halten Sie sich an die Farbfolge der Blockreihen.'],
    faq: [
      { question: 'Wie viele Personen spielen gleichzeitig?', answer: 'Nur eine, das Level läuft ohne Unterbrechung weiter. Für schwierige Abschnitte gibt es einen Übungsmodus mit unendlichen Versuchen.' },
      { question: 'Was bietet der endlose Modus?', answer: 'Er erzeugt fortlaufend neue Abschnitte, die dem Zufall folgen. Gespielt wird dabei immer nur, bis ein Fehler das Ende bringt.' },
      { question: 'Wie öffnet man den Übungsmodus?', answer: 'Start bringt Sie in das Pausenmenü, ein Druck auf Select startet anschließend den Übungsmodus.' },
    ],
    tips: ['Zählen Sie den Takt mit, statt auf den Block zu reagieren.', 'Lernen Sie jede Strecke im Übungsmodus Schritt für Schritt.', 'Üben Sie den Sprung am Anfang jeder Sequenz.'],
  },
  'ghost-chaser-densei-snes-1994': {
    howToPlay: ['Greifen Sie mit der Angrifftaste an.', 'Springen Sie über Angriffe und Ausweichmanöver hinweg.', 'Drücken Sie beide Tasten für den Flächenschlag.', 'Doppeltippen Sie eine Richtung für den Dash-Angriff.'],
    faq: [
      { question: 'Welche Kämpfer stehen zur Auswahl?', answer: 'Drei: Makai, Iyo und Belva. Jede Figur bringt eigene Spezialbewegungen mit, die über Richtungstasten und Angriff ausgelöst werden.' },
      { question: 'Was kostet die gemeinsame Spezialattacke?', answer: 'Ein wenig Lebensenergie. Sie räumt aber die Umgebung frei und rettet Sie, wenn Sie bereits in der Ecke feststecken.' },
      { question: 'Wie kommt man gegen Bosse zu hohem Schaden?', answer: 'Über die charakteristischen Spezialzüge der Figur. Gewöhnliche Combos überstehen deren Angriffsmuster meist nicht.' },
    ],
    tips: ['Erledigen Sie zuerst die schwachen Gegner in der Gruppe.', 'Werfen Sie Gegner mit einem Lauf in sie hinein.', 'Sparen Sie Spezialzüge für die Bosse auf.'],
  },
  'golden-axe-ii-genesis-1991': {
    howToPlay: ['Schwingen Sie die Waffe mit der Angrifftaste.', 'Springen Sie über Gegner und nutzen Sie Richtungstasten.', 'Sammeln Sie Magiebücher von grünen Räubern.', 'Reiten Sie auf Reittieren, sobald eines freischaltet.'],
    faq: [
      { question: 'Welche Helden kann man wählen?', answer: 'Ax Battler, Gilius Thunderhead und Tyris Flare. Die Wahl am Anfang bestimmt Waffenstil, Reichweite und die verfügbaren Zauber.' },
      { question: 'Woher kommen die Magiebücher?', answer: 'Von grünen Räubern, die beim Sieg gelegentlich eines zurücklassen. Der Zauber kostet keine Magiepunkte, wirkt vor einem Boss am stärksten.' },
      { question: 'Was zählt im Kampf mehr, Position oder Timing?', answer: 'Beides. Setzen Sie Sprung und Angriff in schneller Folge zusammen, kommt die meiste Schadensstärke zusammen.' },
    ],
    tips: ['Setzen Sie den Sprung mit dem Angriff zusammen.', 'Heben Sie Zauber für die Bossgegner auf.', 'Sammeln Sie Reittiere auf längeren Etappen.'],
  },
  'grand-theft-auto-2-ps1-1999': {
    howToPlay: ['Steuern Sie das Fahrzeug mit dem Steuerkreuz.', 'Nehmen Sie Taxifahrten und Lieferaufträge an.', 'Wechseln Sie die Waffe, sobald Sie Besseres finden.', 'Suchen Sie eine Garage, die die Fahndung löscht.'],
    faq: [
      { question: 'Wie steigt man in einer Gang auf?', answer: 'Indem man Aufträge erfüllt. Jeder Auftrag bringt Geld und Ansehen, und mit dem Ansehen öffnen sich weitere Aufträge in neuen Vierteln.' },
      { question: 'Wie entkommt man einer Polizeiverfolgung?', answer: 'In eine Garage mit Lackier-Service fahren. Dort verschwindet die Fahndung und das Fahrzeug wird zugleich repariert.' },
      { question: 'Was passiert bei Aufträgen für zwei Gangs?', answer: 'Die Rivalen werden misstrauisch und schicken eigene Leute auf die Straße. Bleiben Sie besser bei einem einzigen Auftraggeber.' },
    ],
    tips: ['Fahren Sie Taxis zuerst, das bringt ruhiges Geld.', 'Nützen Sie die reparierende Garage nach jeder Jagd.', 'Machen Sie sich bei Gangs nicht gegenseitig zu Feinden.'],
  },
  'grand-theft-auto-chinatown-wars-nds-2009': {
    howToPlay: ['Steuern Sie zu Fuß mit dem Touchscreen.', 'Zünden Sie Fahrzeuge an und fahren Sie durch die Stadt.', 'Werfen Sie Molotow an Verfolger.', 'Wechseln Sie die Fahrzeugfarbe in einer Lackierwerkstatt.'],
    faq: [
      { question: 'Wie verdient man sich im frühen Teil Geld?', answer: 'Durch kleine Aufträge und einen guten Ruf bei den Gangs. Später kommen Drogengeschäfte und deutlich bessere Waffen dazu.' },
      { question: 'Wie entkommt man der Polizei?', answer: 'Wechseln Sie in einer Lackierwerkstatt die Farbe Ihres Fahrzeugs. Die Spur der Verfolger geht dann verloren.' },
      { question: 'Kann man mit Freunden zusammen spielen?', answer: 'Nein, das Spiel ist für eine einzelne Person angelegt. Gespielt wird auf einem Nintendo DS mit zwei Bildschirmen.' },
    ],
    tips: ['Erledigen Sie die ersten Aufträge, bevor Sie groß rausgehen.', 'Nutzen Sie Deckung in den engen Gassen.', 'Steigen Sie früh auf bessere Waffen um.'],
  },
  'grand-theft-auto-london-1969-ps1-1999': {
    howToPlay: ['Gehen Sie zu einer Telefonzelle und nehmen Sie dort den Auftrag an.', 'Stehlen Sie ein Auto und nutzen Sie enge Gassen als Deckung.', 'Wechseln Sie das Fahrzeug, um den Polizeisternen zu entkommen.', 'Sammeln Sie Bestechungsmarken, die in der Stadt verteilt liegen.'],
    faq: [
      { question: 'Wie viele Spieler spielen gleichzeitig?', answer: 'Nur einer: Sie steuern den Aufstieg in der Verbrecherwelt allein durch die Stadt.' },
      { question: 'Woher kommen die Aufträge?', answer: 'Aus Telefonzellen an den Straßenecken; jede Zelle nimmt einen Auftrag für ein Synikat an.' },
      { question: 'Wie wird man die Polizei los?', answer: 'Ein anderes Fahrzeug oder eine Bestechungsmarke senkt die Zahl der Sterne auf dem Bildschirm.' },
    ],
    tips: ['Die ersten Aufträge sind leicht; sammeln Sie früh Geld für bessere Wagen.', 'Straßenecken sind Engpässe, an denen sich Polizeiautos festfahren.', 'Die Bestechungsmarken liegen meist abseits der Hauptstraßen.'],
  },
  'grand-theft-auto-ps1-1997': {
    howToPlay: ['Nehmen Sie einen Auftrag an einer Telefonzelle in Liberty City an.', 'Erreichen Sie das Zielobjekt je nach Auftrag mit dem Auto oder zu Fuß.', 'Beim Fluchtversuch wechseln Sie das Auto und schneiden enge Gassen ab.', 'Schütteln Sie die Verfolger ab, damit das Fahndungslevel sinkt.'],
    faq: [
      { question: 'In wie vielen Städten spielt die Kampagne?', answer: 'Drei amerikanische Städte stehen zur Wahl, jede mit einem eigenen Kartenausschnitt.' },
      { question: 'Was bedeutet das Fahndungslevel?', answer: 'Jeder Stern steht für mehr Polizeieinsatz, und mit jedem weiteren Stern wird die Jagd härter.' },
      { question: 'Wo kann ich einen Speicherstand anlegen?', answer: 'An den Telefonzellen lässt sich der Stand sichern, bevor Sie einen Auftrag beginnen.' },
    ],
    tips: ['Lernen Sie zuerst die Straßen von Liberty City, statt blind durch die Gegend zu fahren.', 'Ein gestohlener Sportwagen hilft mehr als ein langsames altes Auto.', 'Waffen liegen in der Stadt verteilt; nehmen Sie sie früh mit.'],
  },
  'harry-potter-and-the-philosopher-s-stone-ps1-2001': {
    howToPlay: ['Steuern Sie Harry mit den Pfeiltasten und springen Sie Gräbe über.', 'Wirken Sie Flipendo, um Gegenstände zu verschieben und Wege zu öffnen.', 'Mit Alohomora öffnen Sie Türen, die sonst verschlossen bleiben.', 'Speichern Sie an den Eulenstatuen vor dem verbotenen Wald.'],
    faq: [
      { question: 'Welche Zauber werden im Spiel verwendet?', answer: 'Flipendo schiebt Objekte beiseite, Alohomora öffnet Türen, weitere Zauber kommen im Verlauf dazu.' },
      { question: 'Ist Quidditch Teil des Spiels?', answer: 'Ja, das Besenrennen gehört zu den Aufgaben, die später im Schuljahr anstehen.' },
      { question: 'Wird Harry Potter allein gespielt?', answer: 'Ein Spieler; Harry wird durchgehend in der dritten Person gesteuert.' },
    ],
    tips: ['Sammeln Sie Bertie Botts Bohnen in Nebenwegen, nicht nur auf dem Hauptpfad.', 'Üben Sie das Zielen in ruhigen Räumen, bevor die Lehrer auftauchen.', 'Hauspunkte zählen im Unterricht: Jede gelöste Aufgabe bringt Punkte.'],
  },
  'hikaru-no-go-gba-2002': {
    howToPlay: ['Setzen Sie Ihre Steine abwechselnd auf die freien Punkte des Bretts.', 'Schließen Sie gegnerische Gruppen ein, um deren Steine zu fangen.', 'Bilden Sie Augen, damit Ihre eigenen Gruppen am Leben bleiben.', 'Lesen Sie zwischen den Partien die aufgezeichneten Züge.'],
    faq: [
      { question: 'Was ist das Ziel beim Go?', answer: 'Sie wollen mehr Territorium besitzen und die Steine des Gegners gefangen nehmen.' },
      { question: 'Gibt es einen Story-Modus?', answer: 'Ja, die Partien werden von Dialogen zwischen den Figuren der Serie begleitet.' },
      { question: 'Wie stark sind die Gegner?', answer: 'Anfänger sind schwach, spätere Rivalen verlangen vorausschauende Züge.' },
    ],
    tips: ['Erst sichere Augen bilden, dann Angriffe planen.', 'Auch kleine Gruppen lassen sich retten, wenn sie zwei Augen besitzen.', 'Gelesene Partien zeigen Muster, die im Turnier entscheidend sind.'],
  },
  'hong-kong-mahjong-html5': {
    howToPlay: ['Ziehen Sie einen Stein aus der Mauer und prüfen Sie Ihre Hand.', 'Wirft ein Mitspieler den passenden Stein, können Sie ihn annehmen.', 'Ordnen Sie Ihre Hand zu vier Gruppen und einem Paar.', 'Eine gewonnene Hand bringt Fan, je nach Zusammensetzung der Steine.'],
    faq: [
      { question: 'Wie viele Steine liegen im Spiel?', answer: '136 Steine: 108 Zahlensteine in drei Farben plus 28 Ehrensteine.' },
      { question: 'Was bedeuten die Fan?', answer: 'Sie zählen die Besonderheiten einer Hand, und drei Fan gelten hier als Mindestwert.' },
      { question: 'Kann man hier Geld gewinnen?', answer: 'Nein, diese Seite nimmt kein Geld an und bietet keinerlei Wetten oder Einsätze.' },
    ],
    tips: ['Behalten Sie den Mauerrand im Blick, die letzte gezogene Steine bringt zusätzliche Fan.', 'Halten Sie Augen frei, sonst wird die Hand am Ende gefangen.', 'Geteilte Steine sind oft wertvoller als eine sichere Kombination.'],
  },
  'initial-d-another-stage-cn-gba-2002': {
    howToPlay: ['Wählen Sie an der Kurve Gas, Bremse oder Drift aus dem Menü.', 'Bremsen Sie vor der Kurve, damit der Wagen kontrolliert driftet.', 'Behalten Sie die Streckenkarte und den Gegner ständig im Blick.', 'Nutzen Sie den Drift, um die Bremspunkte der Bergstraße zu verkürzen.'],
    faq: [
      { question: 'Warum wird nicht direkt gelenkt?', answer: 'Das Spiel ist eine Kommandovariante: Sie wählen Aktionen, statt selbst zu lenken.' },
      { question: 'Was macht die chinesische Fassung anders?', answer: 'Sie übersetzt die Menüs und Texte der GBA-Fassung ins Chinesische, sonst bleibt alles gleich.' },
      { question: 'Worauf kommt es im Rennen an?', answer: 'Auf die gewählten Befehle pro Kurve und auf die Position des Gegners.' },
    ],
    tips: ['Ohne Bremsbefehl gibt es keinen Drift, planen Sie ihn voraus.', 'Ein zu schneller Wagen verliert Reifenhaftung und wird zum Opfer.', 'Die Karte verrät, wo die engen Kurven auf den Bergstraßen liegen.'],
  },
  'initial-d-another-stage-gba-2003': {
    howToPlay: ['Tippen Sie beim Einlenken auf die Bremse, um die Kurve einzuleiten.', 'Halten Sie den Drift, bis der Wagen wieder auf der Linie steht.', 'Bleiben Sie eng am Gegner, um die Position im Ziel zu behalten.', 'Upgraden Sie das Auto, wenn Reifen und Motor zu viel verlangen.'],
    faq: [
      { question: 'Wie wird ein Drift ausgelöst?', answer: 'Sie bremsen während des Lenkens, wodurch der Wagen kontrolliert durch die Kurve gleitet.' },
      { question: 'Gibt es mehrere Spieler?', answer: 'Nein, jedes Rennen ist ein Duell gegen einen einzelnen Fahrer auf der Bergstraße.' },
      { question: 'Wozu dienen die Upgrades?', answer: 'Sie verbessern Reifen, Motor und Fahrzeug, damit engere Kurven beherrschbar werden.' },
    ],
    tips: ['Früh bremsen bringt mehr Speed in die Kurve als spätes Bremsen.', 'Nach jedem Drift neu einordnen, sonst kollidieren Sie mit der Leitplanke.', 'Schmälere Reifen lenken gut, geben aber weniger Grip in der Kurve.'],
  },
  'initial-d-ps1-1998': {
    howToPlay: ['Geben Sie Gas und bremsen Sie rechtzeitig vor der Kurve.', 'Lenken Sie während des Bremsens, um den Wagen in den Drift zu bringen.', 'Schalten Sie mit den Gangtasten herunter, damit Tempo rausgeht.', 'Überholen Sie den Gegner, wenn er in Ihrer Kurve hängen bleibt.'],
    faq: [
      { question: 'Wie viele Fahrzeuge kann man fahren?', answer: 'Sie wechseln im Verlauf der Story das Auto und bauen es zwischen den Rennen aus.' },
      { question: 'Gibt es einen Nitro-Modus?', answer: 'Ja, ein Stickstoß bringt auf den geraden Strecken zusätzliches Tempo.' },
      { question: 'Welche Strecken sind berühmt?', answer: 'Der Akina-S-Pass und der Akagi sind die bekanntesten Bergstrecken der Serie.' },
    ],
    tips: ['Die Drift beginnt, bevor die Kurve kommt und nicht mitten darin.', 'Zu viel Gas im Drift lässt das Heck ausbrechen.', 'Tuning lohnt sich ab dem zweiten Pass, wenn die Kurven enger werden.'],
  },
  'international-superstar-soccer-pro-ps1-1997': {
    howToPlay: ['Steuern Sie den ballführenden Spieler mit dem Steuerkreuz.', 'Passen Sie mit der X-Taste, schießen Sie mit dem Quadrat.', 'Sprinten Sie mit dem Kreis, um dem Gegner davonzulaufen.', 'Wechseln Sie die Spieler mit L1 und R1, um Lücken zu nutzen.'],
    faq: [
      { question: 'Wie viele Spieler können gleichzeitig antreten?', answer: 'Die PlayStation-Fassung ist für einen Spieler ausgelegt; Sie treten gegen den Computer an, der die gegnerische Mannschaft steuert.' },
      { question: 'Worin liegt der Unterschied zur SNES-Version?', answer: 'Die PS1-Version bringt animierte Spielerfiguren mit, während die Super-Famicom-Fassung mit ihren internationalen Nationalmannschaften wirbt.' },
      { question: 'Wie spiele ich Eckbälle und Freistöße?', answer: 'Ecken und Freistöße zählen zu den wirksamsten Situationen: richten Sie den Ball auf Mitspieler im Strafraum, die anschließend köpfen können.' },
    ],
    tips: ['Halten Sie den Ball mit kurzen Pässen in Bewegung statt mit langen Bällen.', 'Schalten Sie in Führung auf eine defensive Formation um.', 'Nutzen Sie die Sprinttaste, um im Mittelfeld Abstand zu gewinnen.'],
  },
  'international-superstar-soccer-snes-1995': {
    howToPlay: ['Bewegen Sie den Spieler mit dem Steuerkreuz durch die Hälfte.', 'Passen Sie mit X, schießen Sie mit A, takeln Sie mit B.', 'Im Zweispielermodus übernimmt Spieler zwei den zweiten Stürmer.', 'Schalten Sie über das Ausweichmenü den Torwart oder einen Stürmer ein.'],
    faq: [
      { question: 'Wie viele Personen bedienen das Super-Famicom-Spiel gleichzeitig?', answer: 'Zwei Spieler teilen sich denselben Bildschirm und steuern jeweils eine Mannschaft im selben Spiel.' },
      { question: 'Was ist beim Torwart zu beachten?', answer: 'Wenn ein Rückstand gehalten werden muss, vertrauen Sie dem Torwart den Ball an, statt selbst in die gegnerische Hälfte zu klären.' },
      { question: 'Was hilft gegen ein dichtes Mittelfeld?', answer: 'Skill-Moves und Steilpässe auf schnelle Stürmer öffnen die Räume, in denen die Abwehr allein nicht mehr ausreicht.' },
    ],
    tips: ['Spielen Sie früh kurze Pässe, um den Ball in die Höhe zu bringen.', 'Sichern Sie den Ball ab, wenn Sie in Führung liegen.', 'Nutzen Sie das Wechselspiel, um frische Kräfte einzusetzen.'],
  },
  'jackal-nes-1988': {
    howToPlay: ['Steuern Sie den Geländewagen mit dem Steuerkreuz in acht Richtungen.', 'Feuern Sie das Maschinengewehr mit dem Zündknopf nach vorn.', 'Werfen Sie Granaten in Blickrichtung, um Bunker zu sprengen.', 'Fahren Sie über Gefangene, um sie aufzunehmen.'],
    faq: [
      { question: 'Wie kommen die Gefangenen wieder in Sicherheit?', answer: 'Sie bringen die aufgenommenen Gefangenen zum wartenden Hubschrauber am oberen oder unteren Rand des Bildschirms.' },
      { question: 'Was passiert mit der Feuerkraft des Geländewagens?', answer: 'Jeder befreite Gefangene erhöht die Waffenstärke, wodurch spätere Panzer deutlich leichter zu treffen sind.' },
      { question: 'Wie viele Spieler sind hier vorgesehen?', answer: 'Konami sah zwei Spieler vor, in der Browser-Umsetzung wird abwechselnd oder gemeinsam gespielt.' },
    ],
    tips: ['Erkunden Sie zuerst die Patrouillenwege, bevor Sie in die Bunker fahren.', 'Granaten räumen Wege, die das Maschinengewehrtempo nicht schafft.', 'Weichen Sie Panzern aus und greifen Sie nur im Haken an.'],
  },
  'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001': {
    howToPlay: ['Bewegen Sie Yang Yingfeng mit den Pfeiltasten über die Karten.', 'Greifen Sie mit der Angriffs-Taste an.', 'Setzen Sie Tränke und andere Verbrauchsgegenstände im Kampf ein.', 'Sprechen Sie Figuren an, um Aufträge und Techniken zu erhalten.'],
    faq: [
      { question: 'Ist das ein Echtzeit- oder ein Rundenkampf?', answer: 'Die Kämpfe laufen in Echtzeit, Sie entscheiden über Position und Timing also mitten im Gefecht.' },
      { question: 'Wie entwickelt sich der Charakter weiter?', answer: 'Erfahrung und Gold stecken Sie in Techniken und passive Werte, stärkere Ausrüstung holen Sie aus Läden und von Bossen.' },
      { question: 'Was ist im Kampf gegen Bosse wichtig?', answer: 'Bleiben Sie auf Abstand, lernen Sie die Angriffsmuster und setzen Ihre stärksten Techniken nur bei offenen Lücken ein.' },
    ],
    tips: ['Trainieren Sie früh die Grundcombo gegen schwache Gegner.', 'Stecken Sie Punkte in starke Schwerttechniken statt in viele kleine.', 'Weichen Sie Flächenangriffen mit schnellen Schritten aus.'],
  },
  'jin-yong-heroes-2-enhanced-flash-2006': {
    howToPlay: ['Verteilen Sie Attribute auf Kraft, Tempo und Intelligenz.', 'Reisen Sie zu bekannten Orten und lernen Sie dort Kampfkunst.', 'Nehmen Sie Aufträge an und kämpfen Sie im Rundenkampf gegen Gegner.', 'Treffen Sie moralische Entscheidungen, die Ihren Weg verändern.'],
    faq: [
      { question: 'Wie entsteht mein Held?', answer: 'Zu Beginn legen Sie Attribute fest und bestimmen damit die Stärken Ihres Helden.' },
      { question: 'Worauf sollte ich in der Mitte des Spiels achten?', answer: 'Suchen Sie legendäre Technikmanuskripte und gewinnen Sie kräftige Gefährten für die schwierigeren Gefechte.' },
      { question: 'Wie läuft ein Kampf ab?', answer: 'Die Kämpfe wechseln sich Zug für Zug ab, und besondere Fähigkeiten lohnen sich, wenn Leben und innere Energie knapp werden.' },
    ],
    tips: ['Erhöhen Sie früh die grundlegenden Werte durch Training.', 'Lernen Sie wenige starke Techniken statt vieler schwacher.', 'Entscheiden Sie moralisch früh, sonst verriegeln sich Wege.'],
  },
  'jin-yong-heroes-3-flash-2009': {
    howToPlay: ['Beantworten Sie den Persönlichkeitstest, der Ihre Startwerte setzt.', 'Erhöhen Sie Kraft und Geschicklichkeit durch Minispiele und Training.', 'Suchen Sie einen Meister, der Ihnen eine gute Technik beibringt.', 'Kämpfen Sie im Rundenkampf und nutzen Sie Ihre inneren Künste.'],
    faq: [
      { question: 'Wie wird der Charakter zu Beginn angelegt?', answer: 'Ein Fragebogen zu Charakter und Gewohnheiten legt Ihre Startattribute fest, den Rest erlernen Sie im Spiel.' },
      { question: 'Welche Schule bietet die beste Technik?', answer: 'Die Bettler- und die Wudang-Zunft sind bekannte Anlaufstellen; früh gelernte innere Techniken erleichtern spätere Kämpfe.' },
      { question: 'Gibt es zeitlich begrenzte Ereignisse?', answer: 'Ja, manche Begebenheiten laufen nur eine Weile, legen Sie sich frühzeitig einen Plan für die Reihenfolge zurecht.' },
    ],
    tips: ['Trainieren Sie zuerst die Grundwerte, dann die Techniken.', 'Früh gelernte innere Techniken machen spätere Gefechte leichter.', 'Suchen Sie früh nach Gefährten, die Ihre Gruppe verstärken.'],
  },
  'jin-yong-qun-xia-zhuan-dos-1996': {
    howToPlay: ['Wählen Sie bei Spielbeginn die Attribute Ihres Helden.', 'Reisen Sie über die Karte zu Orten aus den Romanen.', 'Sprechen Sie Figuren an, um Aufträge und Gefährten zu finden.', 'Kämpfen Sie im Rundenkampf mit Ihrer ganzen Gruppe.'],
    faq: [
      { question: 'Wie funktioniert der Rundenkampf?', answer: 'Sie und Ihre Begleiter wechseln sich ab und setzen Kampfkünste, Waffen und Gegenstände gegen den Gegner ein.' },
      { question: 'Wie groß sollte meine Gruppe sein?', answer: 'Eine ausgewogene Besetzung mit wenigen starken Techniken trägt weiter als eine große Truppe schwacher Kämpfer.' },
      { question: 'Worauf achten moralische Entscheidungen?', answer: 'Ihre Entscheidungen verändern Ruf und Handlungswege, spätere Aufträge können nur offen bleiben, wenn Sie früh eine klare Linie wählen.' },
    ],
    tips: ['Suchen Sie verborgene Technikmanuskripte in Schulen und Höhlen.', 'Setzen Sie Heiltränke gezielt ein, nicht aus Gewohnheit.', 'Stellen Sie schwache Gruppenmitglieder nach hinten.'],
  },
  'jojo-s-bizarre-adventure-ps1-1998': {
    howToPlay: ['Wählen Sie Ihren Kämpfer und lernen Sie seine Grundangriffe.', 'Rufen Sie die Stand-Kraft mit der Stand-Taste.', 'Steuern Sie mit dem Steuerkreuz, schlagen Sie mit den Aktions-Tasten.', 'Setzen Sie Super-Moves ein, wenn die Stand-Leiste voll ist.'],
    faq: [
      { question: 'Was ist ein Stand und wozu dient er?', answer: 'Ein Stand ist eine geisterhafte Kraft, die Ihrem Kämpfer zusätzliche Angriffe und Abwehrmöglichkeiten gibt, solange sie aktiv ist.' },
      { question: 'Wie nutze ich die Stand-Leiste?', answer: 'Die Leiste füllt sich mit Ihren Aktionen und leert sich, solange der Stand aktiv ist, bricht sie, sind Sie verwundbar.' },
      { question: 'Ist das Spiel für zwei Spieler geeignet?', answer: 'Der Kampf ist als Einzelduell gegen den Computer angelegt, einen Bildschirmkampf gegen einen zweiten Menschen gibt es nicht.' },
    ],
    tips: ['Sammeln Sie anfangs Leiste mit sicheren Angriffen.', 'Setzen Sie den Stand früh ein, um Druck aufzubauen.', 'Üben Sie die Super-Moves, bevor ein Gegner sie braucht.'],
  },
  'jurassic-park-genesis-1993': {
    howToPlay: ['Laufen Sie mit den Pfeiltasten seitwärts durch den Dschungel.', 'Nehmen Sie Schlüsselkarten und bedienen Sie Computer-Terminals.', 'Werfen Sie Betäubungsdarts, um kleine Dinosaurier kurz zu lähmen.', 'Verstecken Sie sich im hohen Gras, wenn der T-Rex nahe herankommt.'],
    faq: [
      { question: 'Was muss Grant auf Isla Nublar erreichen?', answer: 'Ziel ist die Rückkehr der Stromversorgung: Erst mit wieder aktiven Sicherheitssystemen öffnen sich die Wege in den nächsten Bereich.' },
      { question: 'Teilen sich zwei Spieler den Genesis-Bildschirm?', answer: 'Das Genesis-Spiel ist für einen Spieler ausgelegt, mehrere Personen teilen sich nicht denselben Bildschirm.' },
      { question: 'Welche Waffe hilft gegen große Dinosaurier?', answer: 'Gegen Velociraptor und Tyrannosaurus rex hilft nur Timing und Flucht, sie sind zu schnell für die Betäubungsdarts.' },
    ],
    tips: ['Sammeln Sie früh Betäubungsdarts, der Vorrat ist knapp.', 'Prüfen Sie jede Nische, Schlüsselkarten liegen oft am Rand.', 'Bleiben Sie in Deckung, statt in offenen Gassen zu rennen.'],
  },
  'king-of-gladiator-arcade-2002': {
    howToPlay: ['Laufen Sie mit den Richtungstasten seitwärts durch die Ebene.', 'Ketten Sie leichte Schläge zu einer Kombo, bevor Gegner nachsetzen.', 'Angriff plus Sprung löst den flächigen Spezialangriff aus.', 'Heben Sie Waffen vom Boden auf, sobald eine Strecke geräumt ist.'],
    faq: [
      { question: 'Wie wird King of Gladiator gesteuert?', answer: 'Der Arcade-Klassiker nutzt Joystick und Knöpfe; diese Browser-Fassung überträgt Tastatur und Gamepad, ohne dass Geld eingesetzt wird.' },
      { question: 'Kann man zu zweit spielen?', answer: 'Ja, das Spiel ist für zwei Spieler ausgelegt, die abwechselnd oder gleichzeitig dieselbe Bildschirmseite bestreiten können.' },
      { question: 'Wo findet man Heilgegenstände?', answer: 'Im Bild verstreut liegen Heilgegenstände, bewahren Sie sie für die Bosskämpfe am Ende einer Etage auf.' },
    ],
    tips: ['Ziehen Sie sich nach jeder Combo aus dem Getümmel zurück.', 'Nehmen Sie die Reichweitenwaffe, bevor die Gegner anrücken.', 'Sparen Sie die Spezialattacke für verengte Ecken.'],
  },
  'knights-of-valour-plus-arcade-1999': {
    howToPlay: ['Wählen Sie zu Beginn einen der fünf Kämpfer aus.', 'Laufen Sie mit den Pfeiltasten und drücken Sie Angriff für Serien.', 'Mit der Sprungtaste setzen Sie Gegner ab oder springen drüber.', 'Drücken Sie Angriff und Sprung gemeinsam für den Spezialangriff.'],
    faq: [
      { question: 'Wie viele Kämpfer stehen zur Auswahl?', answer: 'Fünf Helden mit eigenen Stärken stehen zur Wahl, jeder bringt eine eigene Kombo und einen eigenen Superangriff mit.' },
      { question: 'Was kostet der Spezialangriff?', answer: 'Er verbraucht einen Teil der Lebenskraft, räumt aber mehrere Gegner auf einmal vom Bild.' },
      { question: 'Spielen zwei Kämpfer gleichzeitig in den Etagen?', answer: 'Ja, zwei Spieler können gleichzeitig in den Etagen mitspielen, ein Kämpfer pro Bildschirmseite.' },
    ],
    tips: ['Sammeln Sie früh Lebensmittel, sie füllen den Vorrat auf.', 'Füllen Sie den Magiepunkt, sonst fehlt der Superangriff.', 'Greifen Sie den Anführer erst an, wenn seine Welle leer ist.'],
  },
  'labrador-and-his-friends-nintendo-ds-2009': {
    howToPlay: ['Wählen Sie zu Beginn Ihren Labrador und geben Sie ihm einen Namen.', 'Füttern Sie den Hund und füllen Sie den Wassernapf nach.', 'Kämmen Sie das Fell mit dem Stylus, bis es sauber glänzt.', 'Sagen Sie Befehle ins Mikrofon, etwa „Sitz“ oder „Roll“.'],
    faq: [
      { question: 'Welche Hunderassen sind enthalten?', answer: 'Der Labrador Retriever steht im Mittelpunkt, weitere Rassen wie Pudel und Chihuahua kommen nach und nach dazu.' },
      { question: 'Braucht man Zubehör für das Spiel?', answer: 'Nein, Stylus und Mikrofon sind im Nintendo DS eingebaut, ein zusätzlicher Controller wird nicht benötigt.' },
      { question: 'Wie lernt der Hund neue Tricks?', answer: 'Sie geben Befehle ins Mikrofon und belohnen Erfolge, ein zufriedener Hund lernt schneller als ein vernachlässigter.' },
    ],
    tips: ['Halten Sie Futter und Wasser gefüllt, sonst sinkt die Laune.', 'Bürsten Sie nach jedem Ausflug, das Fell bleibt sonst matt.', 'Nutzen Sie den Mitschnitt, um neue Tricks zu üben.'],
  },
  'life-force-nes-1988': {
    howToPlay: ['Steuern Sie den Vic Viper mit den Pfeiltasten durch die Passagen.', 'Schießen Sie mit der Feuertaste, an Grenzen dreht sich das Bild.', 'Sammeln Sie Kapseln ein, um Schild und Laserstärke zu erhöhen.', 'Optionsatelliten verdoppeln Ihre Feuerkraft, sammeln Sie sie.'],
    faq: [
      { question: 'Was muss der Spieler am Ende erreichen?', answer: 'Ziel ist, die sechs Stufen zu überstehen und das Alien-Wesen Zelos im Inneren zu zerstören.' },
      { question: 'Wechselt das Spiel die Perspektive?', answer: 'Ja, manche Etagen laufen seitwärts, andere vertikal, an den Übergängen dreht sich das Bild automatisch.' },
      { question: 'Woher kommt der japanische Titel?', answer: 'In Japan erschien das Spiel unter dem Namen Salamander, in Europa und den USA hieß es später Life Force.' },
    ],
    tips: ['Greifen Sie früh die Laser-Kapseln, sie lohnen sich mehr als Schilde.', 'Machen Sie im Bullet-Hell-Abschnitt langsame, sichere Manöver.', 'Drehen Sie früh um, sonst sitzen Sie in einer Sackgasse fest.'],
  },
  'light-and-darkness-crystal-conflict-nes-2003': {
    howToPlay: ['Bewegen Sie Ihren Helden durch die Felder, betreten Sie Dörfer.', 'Im rundenbasierten Kampf wählen Sie Angriff, Zauber oder Flucht.', 'Öffnen Sie an Terminals den Shop, um Waffen und Rüstung zu verbessern.', 'Fluchten Sie aus aussichtslosen Gefechten, statt weiter zu verlieren.'],
    faq: [
      { question: 'Ist das ein offizielles Square-Spiel?', answer: 'Nein, die Fassung stammt von Waixing Technology und ist eine unlizenzierte Nachbautung ohne offizielle Freigabe.' },
      { question: 'Wie läuft der Kampf ab?', answer: 'Die Begegnung läuft rundenweise, Sie wählen Angriff, Zauber, Gegenstand oder Flucht und danach handelt der Gegner.' },
      { question: 'Was bedeutet der Kristallkonflikt?', answer: 'Im Spiel gilt es, das Gleichgewicht zwischen Licht und Dunkelheit wiederherzustellen, indem die passenden Kristalle gesammelt werden.' },
    ],
    tips: ['Kaufen Sie früh bessere Waffen, das spart später viele Treffer.', 'Führen Sie immer Heiltränke mit, gerade in den Verlässen.', 'Bleiben Sie in der Nähe der Startstadt, dort ist die Beute sicherer.'],
  },
  'lilo-stitch-trouble-in-paradise-ps1-2002': {
    howToPlay: ['Steuern Sie Stitch mit dem Analogstick durch die Inselgebiete.', 'Dehnen Sie seine Arme aus, um Graben zu überwinden.', 'Wechseln Sie zu Lilo, wenn ein Rätsel ihre Hilfe verlangt.', 'Bekämpfen Sie die Experimente mit gezielten Angriffen im Nahkampf.'],
    faq: [
      { question: 'Welche Figur steuert man in den Leveln?', answer: 'Meistens Stitch, Lilo übernimmt nur in bestimmten Abschnitten und bei Aufgaben, die Zusammenarbeit verlangen.' },
      { question: 'Wie bewegt sich Stitch über weite Abstände?', answer: 'Sein Körper ist elastisch, deshalb kann er sich an Wänden hochziehen, Äste greifen und über Lücken schwingen.' },
      { question: 'Was lohnt sich zu sammeln?', answer: 'Versteckte Gegenstände in den Leveln schalten zusätzliche Inhalte frei und lohnen die kleine Nachsuche.' },
    ],
    tips: ['Durchsuchen Sie jeden Winkel, die Stücke liegen oft abseits.', 'Dehnen Sie Stitch, statt umständliche Wege zu laufen.', 'Achten Sie auf die Wandanzeigen, sie verraten den nächsten Schritt.'],
  },
  'magic-tower-flash-2000': {
    howToPlay: ['Bewegen Sie den Helden mit den Richtungstasten von Feld zu Feld.', 'Öffnen Sie Türen mit dem passenden Schlüssel aus Ihrer Tasche.', 'Nehmen Sie Werteboni wie Schwert und Schild zuerst mit.', 'Lassen Sie Monster stehen, wenn Ihr Leben für den Kampf zu knapp ist.'],
    faq: [
      { question: 'Wie viele Etagen hat der Turm?', answer: 'Der Turm führt über 50 Etagen bis zum Endgegner, der die Prinzessin gefangen hält.' },
      { question: 'Kann man Kämpfe vermeiden?', answer: 'Ja, jedes Monster kostet beim Berühren Lebenspunkte, wer die schwachen Gegner gezielt auswählt, spart viele Kämpfe.' },
      { question: 'Wie arbeitet das Spiel mit Werten?', answer: 'Leben, Angriff und Verteidigung wachsen mit jeder Stufe, deshalb lohnen sich die Werteboni vor allem im unteren Teil des Turms.' },
    ],
    tips: ['Sparen Sie die Schlüssel für die wirklich nötigen Türen.', 'Steigern Sie zuerst die Verteidigung, das senkt jeden Schaden.', 'Rechnen Sie vor dem Endkampf die Lebenspunkte durch.'],
  },
  'mahjong-academy-arcade-1989': {
    howToPlay: ['Klicken Sie einen Stein in Ihrer Hand an, um ihn abzuwerfen.', 'Nehmen Sie den gezogenen Stein, wenn er Ihre Sets ergänzt.', 'Stellen Sie drei Gleiche oder eine Reihe von drei Steinen zusammen.', 'Rufen Sie den Gewinn an, sobald vier Sets und ein Paar liegen.'],
    faq: [
      { question: 'Kann man Mahjong Academy mit mehreren Personen spielen?', answer: 'Nein, Sie treten gegen drei computergesteuerte Gegner an; mehr als eine Person ist nicht vorgesehen.' },
      { question: 'Welche Hände bringen Punkte?', answer: 'Vier vollständige Sets plus ein Paar, dazu muss eine Yaku-Regel greifen wie eine reine Reihe.' },
      { question: 'Wie viel Glück steckt in einer Partie?', answer: 'Die Steine werden zufällig gezogen; diese Seite nimmt kein Geld entgegen und bietet keine Wetten an.' },
    ],
    tips: ['Behalten Sie die Mitte Ihrer Hand im Blick, bevor Sie werfen.', 'Werfen Sie isolierte Steine früh, sonst bleiben Sie ohne Option.', 'Merken Sie sich, welche Steine die Gegner bereits ausgespielt haben.'],
  },
  'mahjong-chao-ji-man-guan-2-arcade-2002': {
    howToPlay: ['Klicken Sie einen Stein an, um ihn aus Ihrer Hand zu werfen.', 'Ziehen Sie nach jedem Wurf neu und prüfen Sie den Steinpool.', 'Lesen Sie die Punktetafel am Tisch, um den Wert der Runde zu sehen.', 'Gehen Sie in die Defensive, wenn ein Gegner kurz vor dem Gewinn steht.'],
    faq: [
      { question: 'Wie viele Gegner treten gegen Sie an?', answer: 'Drei computergesteuerte Spieler; eine Partie zu zweit am selben Gerät gibt es nicht.' },
      { question: 'Wodurch entstehen die Punkte?', answer: 'Für jede gewonnene Runde und für bestimmte Handmuster, deren Wert vom Ergebnis abhängt.' },
      { question: 'Ist das Spiel ein Glücksspiel mit Geld?', answer: 'Nein, der Zufall entscheidet über die Verteilung der Steine, und hier wird weder Geld angenommen noch gewettet.' },
    ],
    tips: ['Werfen Sie früh einzelne Steine, statt Ihre Hand einseitig zu halten.', 'Beobachten Sie die Ausgabe der Gegner und meiden Sie deren Reihen.', 'Greifen Sie nur an, wenn Sie die nötigen Sets schon in der Hand sehen.'],
  },
  'maplestory-ds-nds-2010': {
    howToPlay: ['Laufen Sie mit dem Steuerkreuz und springen Sie über Abgründe.', 'Drücken Sie die Dash-Taste, um eine Lücke im Sprint zu schließen.', 'Weisen Sie Ihren Specialfähigkeiten die Tasten A, B, X und Y zu.', 'Nutzen Sie Tränke aus dem Menü, bevor die Lebenskraft im Kampf sinkt.'],
    faq: [
      { question: 'Wie wird die Fassung im Browser gesteuert?', answer: 'Über Tastatur oder Gamepad, das Steuerkreuz und die Knöpfe der Originalkonsole nachbildet.' },
      { question: 'Wie viele Figuren spielen mit?', answer: 'Vier, aber nie gleichzeitig: jeder Abschnitt gehört einer anderen Figur mit eigener Geschichte.' },
      { question: 'Was bringt ein Sieg im Kampf?', answer: 'Erfahrung und Gold, womit Sie Ausrüstung kaufen und Ihren Skill-Baum erweitern.' },
    ],
    tips: ['Warten Sie, bis die Specialfähigkeiten geladen sind, bevor Sie zuschlagen.', 'Nutzen Sie den Dash, um Angriffe von hinten zu überraschen.', 'Beobachten Sie die Anzeige des Bosses und weichen Sie früh aus.'],
  },
  'mario-and-luigi-superstar-saga-gba-2003': {
    howToPlay: ['Bewegen Sie Mario mit einer Taste und Luigi mit einer anderen.', 'Treffen Sie Gegner im Freigelände für einen Vorsprung im Kampf.', 'Drücken Sie die Angriffstaste beim Treffer für hohen Schaden.', 'Setzen Sie Bros. Points für einen Gemeinschaftsangriff ein.'],
    faq: [
      { question: 'Wie spielt man Superstar Saga im Browser?', answer: 'Über Tastatur oder Gamepad, wobei die beiden Brüder auf getrennte Tasten reagieren.' },
      { question: 'Was sind Bros. Points?', answer: 'Sie füllen sich durch gelungene Angriffe und lassen sich für gemeinsame Spezialangriffe verbrauchen.' },
      { question: 'Gibt es im Kampf eine Pause?', answer: 'Ja, im Menü lässt sich jederzeit pausieren, und Heilgegenstände gibt es im Laden des Spiels.' },
    ],
    tips: ['Üben Sie den Tastendruck im Rhythmus, sonst kommt der Treffer zu spät.', 'Greifen Sie im Freigelände an, damit der Kampf mit einem Bonus beginnt.', 'Halten Sie Heiltränke bereit, weil Treffer im Paarmodus teurer sind.'],
  },
  'mario-kart-64-n64-1996': {
    howToPlay: ['Steuern Sie mit dem Analogstick und beschleunigen Sie mit der A-Taste.', 'Tippen Sie beim Abbiegen auf die R-Taste, um zu driften.', 'Fahren Sie über die Boxen, um ein zufälliges Item zu sammeln.', 'Legen Sie eine Bananen hinten ab, wenn ein Verfolger zu nah kommt.'],
    faq: [
      { question: 'Wie viele Fahrer stehen in einem Rennen?', answer: 'Acht insgesamt, sieben davon steuert die Konsole, und es gibt keinen Bildschirmkampf.' },
      { question: 'Was bewirkt der Stern?', answer: 'Er macht Sie kurzzeitig unverwundbar und deutlich schneller, danach wirkt er nicht mehr.' },
      { question: 'Geht das auch ohne Gamepad?', answer: 'Ja, die Pfeiltasten lenken das Kart, und eine weitere Taste dient als Gaspedal.' },
    ],
    tips: ['Halten Sie ein Item zurück, wenn Sie in Führung liegen.', 'Lösen Sie den Drift erst in der Kurve aus, sonst bremst er Sie.', 'Sammeln Sie die Goldmünzen am Streckenrand für bessere Ausrüstung.'],
  },
  'megaman-x-snes-1993': {
    howToPlay: ['Laufen Sie mit den Pfeiltasten und springen Sie über Gegner.', 'Drücken Sie die Dash-Taste für hohe Sprünge und lange Strecken.', 'Halten Sie die Feuertaste für einen stärkeren Ladeschuss.', 'Nutzen Sie den Sprung an der Wand, um hohe Bereiche zu erreichen.'],
    faq: [
      { question: 'Wann ist ein Level freigeschaltet?', answer: 'Sobald Sie den Maverick-Boss des gewählten Stadiums besiegt haben.' },
      { question: 'Welche Reihenfolge ist am Anfang sinnvoll?', answer: 'Besiegen Sie zuerst den Frost-Pinguin, denn dessen Bein-Upgrade schaltet den Dash in allen Stufen frei.' },
      { question: 'Gibt es einen Mehrspieler-Modus?', answer: 'Nein, es bleibt bei einer Person; zwei Spieler an einer Konsole sind nicht vorgesehen.' },
    ],
    tips: ['Lernen Sie die Muster der Mechaniloiden, statt blind zu schießen.', 'Wechseln Sie die Waffe, wenn Sie einen Boss mit Schwäche bekämpfen.', 'Halten Sie Abstand zur Wand, sonst rutschen Sie beim Sprung ab.'],
  },
  'metal-gear-2030-cn-gbc': {
    howToPlay: ['Steuern Sie den Einsatz mit den Pfeiltasten und bestätigen Sie mit A.', 'Hören Sie die Funksprüche im Radio, um Ziel und Wege zu erfahren.', 'Öffnen Sie das VR Training über das Menü, um die Steuerung zu lernen.', 'Nutzen Sie die Special Trainings vor dem Angriff auf den Gegner.'],
    faq: [
      { question: 'Ist das ein Originalspiel von Konami?', answer: 'Nein, es ist eine inoffizielle chinesische Fan-Übersetzung eines Game-Color-Spiels von Konami.' },
      { question: 'Lassen sich Speicherstände zwischen den Fassungen tauschen?', answer: 'Ja, die Übersetzung nennt den Austausch mit dem Original und zwischen den Spielen untereinander.' },
      { question: 'Gibt es versteckte Inhalte?', answer: 'Ja, nach dem Durchspielen schaltet ein zweiter Durchlauf Hörspiele frei, die im Original fehlen.' },
    ],
    tips: ['Lesen Sie die Funksprüche in Ruhe, sie verraten den Aufbau der Einsätze.', 'Üben Sie in den VR Einheiten, bevor Sie ein riskantes Level angehen.', 'Kopieren Sie Speicherstände, bevor Sie die Sprachumstellung wechseln.'],
  },
  'metal-slug-arcade-1996': {
    howToPlay: ['Laufen Sie mit den Pfeiltasten und ducken Sie sich unten.', 'Feuern Sie mit der Schusstaste auf die Soldaten vor Ihnen.', 'Werfen Sie Granaten aus dem Wurf gegen gepanzerte Ziele.', 'Sammeln Sie das schwere Maschinengewehr, bevor der Panzer vorbeifährt.'],
    faq: [
      { question: 'Spielen zwei Personen Metal Slug gleichzeitig?', answer: 'Ja, die Arcade-Fassung ist für zwei Spieler ausgelegt, die gemeinsam durch dasselbe Level laufen.' },
      { question: 'Wie viele Granaten darf man werfen?', answer: 'Nicht viele, sie sind knapp bemessen und für Panzer oder Bosse besser aufgehoben.' },
      { question: 'Was bringt das Befreien von Gefangenen?', answer: 'Extra Punkte und manchmal Nachschub, dafür müssen Sie an ihnen vorbeikommen.' },
    ],
    tips: ['Sparen Sie Granaten für die gepanzerten Fahrzeuge, nicht für einzelne Soldaten.', 'Bleiben Sie in Bewegung, denn im Stehen treffen Sie deutlich öfter.', 'Merken Sie sich die Stellen, an denen die Gegner aus dem Boden kommen.'],
  },
  'metal-slug-x-arcade-1999': {
    howToPlay: ['Bewegen Sie den Soldaten mit den Pfeiltasten nach links und rechts.', 'Springen Sie über Granaten, Panzer und tiefe Gräben.', 'Feuern Sie mit der Schusstaste, um Gegner und Fahrzeuge zu treffen.', 'Wechseln Sie die Waffe, sobald Sie eine neue aufgenommen haben.'],
    faq: [
      { question: 'Wie viele Spieler passen gleichzeitig auf den Bildschirm?', answer: 'Zwei Spieler teilen sich eine Partie, jeder steuert einen eigenen Soldaten.' },
      { question: 'Was unterscheidet diese Version vom Vorgänger?', answer: 'SNK überarbeitete Grafik, Gegnerplatzierungen und Waffenliste, der Ablauf bleibt weitgehend derselbe.' },
      { question: 'Gibt es in diesem Arcade-Spiel einen Speicherstand?', answer: 'Nein, Arcade-Spiele speichern nicht, jede Partie beginnt am ersten Level.' },
    ],
    tips: ['Granaten treffen ganze Gruppen, sparen Sie sie für die Bosse.', 'Sammeln Sie gefangene Soldaten ein, sie geben Waffen und Punkte.', 'Ducken Sie sich bei Geschosssalven, tiefer Stand schützt vor Treffern.'],
  },
  'mother-2-deluxe-snes-1994': {
    howToPlay: ['Treten Sie mit dem Steuerkreuz durch Städte und reden Sie mit Bürgern.', 'Wählen Sie im Kampf zwischen Angriff, PSI, Gegenstand und Flucht.', 'Durchsuchen Sie Mülleimer und Schubladen nach nützlichen Gegenständen.', 'Speichern Sie an öffentlichen Telefonen Ihren Fortschritt.'],
    faq: [
      { question: 'Worin unterscheidet sich diese Fassung vom Original?', answer: 'Der Fan-Hack ergänzt neue Gebiete, Bosse und einen höheren Schwierigkeitsgrad, offiziell von Nintendo ist er nicht.' },
      { question: 'Wie setzt man PSI-Kräfte ein?', answer: 'Sie kosten Punkte, die durch Kämpfe und Gespräche wachsen, und ersetzen Angriffe oder heilen die Gruppe.' },
      { question: 'Lässt sich der Zufallskampf umgehen?', answer: 'Ja, wer Gegner schon auf freier Fläche niederschlägt, erspart sich den Kampf im Bildschirm.' },
    ],
    tips: ['Erweitern Sie PSI früh, später lohnen sich starke Angriffe mehr.', 'Rüsten Sie in jeder neuen Stadt die stärksten Gegenstände aus.', 'Bleiben Sie beim Erkunden oft stehen, an Nebenwegen liegt Geld.'],
  },
  'murdoku-html5-2026': {
    howToPlay: ['Öffnen Sie den Fall und lesen Sie alle Hinweise zu den Personen.', 'Setzen Sie jede Person in die passende Zeile und Spalte.', 'Streichen Sie unmögliche Felder, wenn ein Hinweis es verbietet.', 'Markieren Sie am Ende die Person, die allein mit dem Opfer war.'],
    faq: [
      { question: 'Ist das Ergebnis des Rätsels zufällig?', answer: 'Nein, die Lösung folgt strikt aus den Hinweisen, geraten wird nicht, nur geschlossen.' },
      { question: 'Braucht man Vorkenntnisse in Sudoku?', answer: 'Nein, das Raster funktioniert ähnlich, doch jede Zeile, Spalte und Region trägt nur eine Person.' },
      { question: 'Gibt es mehr als einen Fall zu lösen?', answer: 'Ja, neben kurzen Einzelrätseln gibt es ganze Bücher mit deutlich komplexeren Fällen.' },
    ],
    tips: ['Beginnen Sie mit dem engsten Hinweis, er schließt die meisten Felder aus.', 'Prüfen Sie jede Zeile doppelt, ein Fehler wirkt weit.', 'Notieren Sie sich Orte und Zeiten, statt nur Namen zu setzen.'],
  },
  'naruto-shippuden-ultimate-impact-psp-2011': {
    howToPlay: ['Bewegen Sie den Kämpfer mit dem Steuerkreuz durch die Arena.', 'Halten Sie ein Ziel fest und drücken Sie Angriffe für Kombo-Ketten.', 'Laden Sie Chakra durch Kämpfe auf und lösen Sie Ninjutsu aus.', 'Wechseln Sie mit der Guard-Taste zwischen Deckung und Angriff.'],
    faq: [
      { question: 'Wie viele Figuren kann man in dieser Partie wählen?', answer: 'Mehrere Kämpfer aus der Serie stehen zur Wahl, sie unterscheiden sich in Tempo und Angriffen.' },
      { question: 'Was bewirkt das Austauschjutsu?', answer: 'Der Kämpfer wechselt kurz seine Position mit einem Gegner und entkommt so einem Angriff.' },
      { question: 'Ist ein zweiter Spieler vorgesehen?', answer: 'Nein, die Geschichte wird gegen das Gerät gespielt, einen zweiten Spieler gibt es nicht.' },
    ],
    tips: ['Sparen Sie die Ultimtechnik für Bosse, wenn sie verwundbar sind.', 'Bauen Sie Chakravorrat in der Mitte mit normalen Gegnern auf.', 'Wechseln Sie nach der Deckung sofort wieder in die Offensive.'],
  },
  'nba-jam-2000-n64-1999': {
    howToPlay: ['Bewegen Sie den Spieler mit dem Steuerkreuz über das Spielfeld.', 'Werfen Sie mit dem Wurfknopf, der Absprung richtet den Ball aus.', 'Laufen Sie mit der Turbo-Taste, um Verteidiger zu überholen.', 'Passen Sie einem Mitspieler, der dann über den Kopf dunkt.'],
    faq: [
      { question: 'Wie viele Personen stehen gleichzeitig auf dem Feld?', answer: 'Zwei pro Team, der Rest ist Bildschirmfüllung im Stil des Arcade-Basketballs.' },
      { question: 'Was bringt der Zwei-Spieler-Pass?', answer: 'Er zählt als doppelter Punkt und lohnt sich, wenn der Partner frei vor dem Korb steht.' },
      { question: 'Wovon hängt der Sieg ab?', answer: 'Von der Punktzahl, eine feste Zielzahl entscheidet die Partie nach genau vier Vierteln.' },
    ],
    tips: ['Fahren Sie ohne Turbo-Ausgang, um Energie für den Schlussangriff zu sparen.', 'Zielen Sie aus der Distanz, wenn der Verteidiger zu nah steht.', 'Stoßen Sie Verteidiger zur Seite, das schafft Platz für den Wurf.'],
  },
  'neighbours-from-hell-flash-2003': {
    howToPlay: ['Beobachten Sie den Rundgang des Nachbarn und merken Sie sich Wege.', 'Schleichen Sie mit den Pfeiltasten zum gewünschten Gegenstand.', 'Legen Sie Bananenschalen, Kleber oder Knallkörper in seine Bahn.', 'Verstecken Sie sich hinter Möbeln, sobald er misstrauisch wird.'],
    faq: [
      { question: 'Was passiert, wenn der Nachbar den Streich bemerkt?', answer: 'Er wird misstrauisch, dreht sich um und geht gezielt nach dem Streich suchen.' },
      { question: 'Läuft das Spiel mit einer Zeitbegrenzung?', answer: 'Ja, jedes Rätsel hat eine knappe Frist, danach beginnt der Versuch von vorn.' },
      { question: 'Bleiben die späteren Rätsel im Garten?', answer: 'Sie wechseln in Haus und Hof und verlangen mehrere Strecken in einer einzigen Folge.' },
    ],
    tips: ['Verstecken Sie sich in Schränken, wenn er in Ihrer Nähe steht.', 'Kombinieren Sie zwei Gegenstände, das bringt mehr Punkte als einer.', 'Starten Sie den Streich erst, wenn er umgedreht ist.'],
  },
  'nekketsu-kakutou-densetsu-nes-1992': {
    howToPlay: ['Greifen Sie mit der Angriffstaste an, sobald ein Gegner nahe ist.', 'Springen Sie über Angriffe und nutzen Sie die Sprungtaste für Tricks.', 'Nutzen Sie die Abwehr, um einen Schlag zu parieren und zu kontern.', 'Sparen Sie die Spezialtechnik für eine Lücke, die sich öffnet.'],
    faq: [
      { question: 'Ist das ein reines Kampfspiel?', answer: 'Ja, das Spiel besteht aus Einzelduellen: keine Seitwärtsstrecken, keine Engstellen, nur der Ring und der Gegner gegenüber.' },
      { question: 'Wie viele Gegner stehen in einem Kampf?', answer: 'In einem Duell steht nur einer zur Zeit, und mit jeder Runde kommt ein stärkerer Gegner.' },
      { question: 'Wie viel Gesundung steht zur Verfügung?', answer: 'Die Leiste wird von jedem sauberen Treffer abgezogen, und wer sie zuerst leert, verliert den Kampf.' },
    ],
    tips: ['Lernen Sie die Spezialbewegung jedes Charakters, sie bricht die Deckung.', 'Wechseln Sie im Kampf die Angriffsrichtung, damit Sie nicht vorhersehbar bleiben.', 'Greifen Sie an, sobald der Gegner sich dreht, nicht währenddessen.'],
  },
  'new-super-mario-bros-nds-2006': {
    howToPlay: ['Springen Sie auf Gegner und drücken Sie sie von oben nieder.', 'Zerschlagen Sie Fragezeichenblöcke, um Münzen und Power-ups zu finden.', 'Nutzen Sie den Riesenpilz, um durch Wände zu brechen.', 'Speichern Sie ein zweites Power-up auf dem Touchscreen.'],
    faq: [
      { question: 'Wie viele Welten führt Mario durch?', answer: 'Acht Welten bringen ihn vom einfachen Start bis zum Endboss Bowser.' },
      { question: 'Wozu ist der Mini-Pilz gut?', answer: 'Er verkleinert Mario, wodurch kleine Rohre und enge Gänge überhaupt erst begehbar werden.' },
      { question: 'Darf der zweite Spieler auf dem DS mithelfen?', answer: 'Ja, der DS erlaubt einen Mehrspielermodus, bei dem der zweite Spieler direkt mitspielt.' },
    ],
    tips: ['Nutzen Sie den Touchscreen, um ein Power-up für später aufzuheben.', 'Suchen Sie in jedem Level nach geheimen Ausgängen und Extra-Münzen.', 'Springen Sie nicht in die Schlote, dort wartet kein sicherer Boden.'],
  },
  'onet-master-html5': {
    howToPlay: ['Klicken Sie die erste Kachel an, dann ihr Gegenstück.', 'Verbinden Sie beide über höchstens zwei Umwege durch leere Felder.', 'Räumen Sie zuerst die Ränder und Ecken frei, um Wege zu öffnen.', 'Halten Sie mehrere Paare offen, sonst endet das Brett vorzeitig.'],
    faq: [
      { question: 'Wie viele Steine dürfen zwischen zwei Kacheln liegen?', answer: 'Der Verbindungsweg darf aus höchstens zwei geraden Abschnitten bestehen, und beide Kacheln müssen an einer Seite frei liegen.' },
      { question: 'Was passiert, wenn kein Paar mehr zu finden ist?', answer: 'Dann ist das Brett blockiert und die Runde endet; genau deshalb sollten Sie früh die Randfelder abräumen.' },
      { question: 'Ist Onet Master ein Glücksspiel?', answer: 'Nein, der Verlauf hängt allein von Ihren Entscheidungen ab, es gibt weder Zufallswürfe noch Wettmöglichkeiten.' },
    ],
    tips: ['Suchen Sie zuerst Paare am Rand: Das öffnet sofort breite Wege.', 'Planen Sie zwei Züge voraus, bevor Sie ein Feld in der Mitte räumen.', 'Verzichten Sie auf ein Paar, das nur durch enge Kanäle erreichbar ist.'],
  },
  'paperboy-n64-1999': {
    howToPlay: ['Lenken Sie das Rad mit dem Steuerkreuz durch die Straßen.', 'Werfen Sie Zeitungen per Knopfdruck in Abonnenten-Briefkästen.', 'Weichen Sie Autos, Hunden und Baustellen mit Bremsen aus.', 'Sparen Sie Papier für Abonnenten und meiden Sie fremde Fenster.'],
    faq: [
      { question: 'Wofür bekomme ich Punkte?', answer: 'Jede zugestellte Zeitung an einen Abonnenten zählt, zerbrochene Fenster an Nichtabonnenten kosten Punkte oder Zeit.' },
      { question: 'Wie läuft ein Tag ab?', answer: 'Nach jedem Arbeitstag folgt eine neue Route mit neuen Häusern und zusätzlichen Hindernissen, auch das Wetter kann wechseln.' },
    ],
    tips: ['Achten Sie auf die Hunde: Langsamer zu fahren rettet Punkte.', 'Werfen Sie erst im letzten Moment, sonst fliegt das Papier daneben.', 'Ein gerader Weg durch die Vororte bringt mehr Abonnenten als jedes Ausweichen.'],
  },
  'parasite-eve-ps1-1998': {
    howToPlay: ['Laden Sie das Fadenkreuz durch ruhiges Stehenbleiben auf.', 'Weichen Sie Flächenangriffen mit Seitwärtsschritten aus.', 'Steuern Sie den ATB-Balken, um Parasite Energy einzusetzen.', 'Versorgen Sie sich an Terminals mit besseren Waffen.'],
    faq: [
      { question: 'Ist der Kampf rundenbasiert oder in Echtzeit?', answer: 'Der Kampf läuft in Echtzeit, doch ein ATB-Balken bestimmt, wann Angriffe und Zauber überhaupt ausgelöst werden.' },
      { question: 'Wofür wird Parasite Energy gebraucht?', answer: 'Die Energie heilt, stärkt oder schädigt Gegner und füllt sich während des Kampfes von selbst wieder auf.' },
      { question: 'Lohnt sich häufiges Speichern?', answer: 'Speichern Sie vor jedem Bosskampf, damit ein Fehlschlag nicht den langen Weg durch die Stadt zurückwirft.' },
    ],
    tips: ['Bleiben Sie in Bewegung: Wer stillsteht, wird leichter getroffen.', 'Laden Sie das Fadenkreuz vor großen Angriffen vollständig auf.', 'Nutzen Sie einen Heiltrank erst, wenn die Energie nicht reicht.'],
  },
  'pipi-and-bibis-other-1991': {
    howToPlay: ['Bewegen Sie sich mit den Pfeiltasten nach links und rechts.', 'Springen Sie mit der Aufwärttaste auf höhere Etagen.', 'Platzieren Sie Bomben auf den Computern in jedem Stockwerk.', 'Fahren Sie mit dem Laser Gegner fest, um sie zu passieren.'],
    faq: [
      { question: 'Steuern Pipi und Bibi dieselbe Konsole?', answer: 'Zwei Personen teilen sich denselben Bildschirm und steuern Pipi und Bibi unabhängig voneinander.' },
      { question: 'Was passiert, wenn der Timer abläuft?', answer: 'Dann geht das Gebäude in die Luft und die Runde endet; die letzte Bombe zu platzieren reicht dafür nicht.' },
      { question: 'Wie öffnen Sie den Ausgang?', answer: 'Sobald alle Bomben sitzen, fahren Sie mit dem Aufzug zum Ausgang und sammeln dort die Bonuspunkte.' },
    ],
    tips: ['Räumen Sie die oberen Etagen zuerst, das kostet weniger Rückweg.', 'Betreten Sie keinen Bombencomputer gleichzeitig mit einem Gegner.', 'Setzen Sie den Laser früh im Engpass ein, nicht erst im Notfall.'],
  },
  'pixeltris-html5-2026': {
    howToPlay: ['Schieben Sie den Stein mit den Pfeiltasten an die passende Stelle.', 'Drehen Sie ihn mit der Hoch-Taste, um enge Lücken zu füllen.', 'Lassen Sie ihn per Leertaste schnell fallen, um Zeit zu gewinnen.', 'Halten Sie den Stapel flach, damit keine tiefen Löcher entstehen.'],
    faq: [
      { question: 'Wann wird das Spiel schneller?', answer: 'Mit jedem abgeräumten Reihenpaar steigt das Tempo, sodass die späten Partien deutlich schneller ablaufen.' },
      { question: 'Welche Tasten werden gebraucht?', answer: 'Die Pfeiltasten bewegen und drehen den Stein, die Leertaste wirft ihn sofort nach unten.' },
      { question: 'Ist ein Modus für zwei Teilnehmer vorgesehen?', answer: 'Nein, das Spiel wird von einer einzigen Person gespielt, es gibt keinen Modus für zwei Teilnehmer.' },
    ],
    tips: ['Nutzen Sie die harte Landung, um Zeit für den nächsten Stein zu sparen.', 'Vermeiden Sie Löcher, die nur ein gerades Steinchen schließen kann.', 'Füllen Sie breite Mulden zuerst, dann wächst der Stapel nicht so schnell.'],
  },
  'pok-mon-heartgold-version-nds-2009': {
    howToPlay: ['Wählen Sie zu Beginn Ihren Starter bei Professor Elm.', 'Fangen Sie Pokémon im hohen Gras mit einem Poké Ball.', 'Wechseln Sie im Kampf über den Menüknopf das aktive Pokémon.', 'Leveln Sie Ihr Team gleichmäßig, statt nur einen Kämpfer zu stärken.'],
    faq: [
      { question: 'Wie viele Abzeichen brauchen Sie für die Liga?', answer: 'Für den Einzug in die Liga sammeln Sie ein Abzeichen von jeder Aren-Leiterin ein.' },
      { question: 'Kann ein Partner-Pokémon mitlaufen?', answer: 'Ja, das erste gefangene Pokémon Ihrer Gruppe folgt Ihnen dauerhaft außerhalb des Poké Balls.' },
      { question: 'Kann ich den Fortschritt sichern?', answer: 'Im Startmenü liegen Speicherplätze bereit, mit denen Sie die Kampagne dort fortsetzen, wo Sie zuletzt waren.' },
    ],
    tips: ['Greifen Sie zu Wasser und Pflanze, sobald ein Feuertyp auftaucht.', 'Fangen Sie früh, damit Sie später leichter gegen die Liga bestehen.', 'Erkunden Sie Nebenwege, dort warten Aren und besondere Pokémon.'],
  },
  'pokemon-emerald-gba-2004': {
    howToPlay: ['Starten Sie am Steuerkreuz Richtung Professor Birch in Littleroot.', 'Treten Sie im Kampf mit A oder B in den Befehlskasten.', 'Schalten Sie mit der L-Taste das starke Ziel auf Ihren Partner.', 'Nutzen Sie geheime Maschinen, um Wasserfälle und Felsen zu öffnen.'],
    faq: [
      { question: 'Was ist die Battle Frontier?', answer: 'Ein Sammelplatz hinter der Handlung mit sechs Spezialanlagen, in denen Sie Ihr Team ohne Trainer-Aushilfe messen lassen.' },
      { question: 'Wie fange ich ein wildes Pokémon?', answer: 'Im Kampf wählen Sie den Poké Ball, und je schwächer das Tier schon ist, desto sicherer sitzt der Wurf.' },
      { question: 'Was hilft gegen Team Magma?', answer: 'Wasser- und Bodenpokémon wirken dort gut, weil sich die Mitglieder fast ausschließlich auf Feuertypen verlassen.' },
    ],
    tips: ['Halten Sie den Teamvorrat abwechslungsreich, nicht nur stark.', 'Regeln Sie früh die Arena, dann sind die Basispunkte sicher.', 'Speichern Sie vor jedem Aren-Kampf, die Nachstellung kostet Zeit.'],
  },
  'pokemon-firered-game-boy-advance-2004': {
    howToPlay: ['Erkunden Sie das hohe Gras und suchen Sie dort wilde Pokémon.', 'Schwächen Sie ein Tier im Kampf ab, bevor Sie den Poké Ball werfen.', 'Heilen Sie Ihre Gruppe im Pokémon-Center, bevor es weitergeht.', 'Lernen Sie früh eine Attacke vom Typ Wasser oder Pflanze.'],
    faq: [
      { question: 'Wie fangen Sie ein wildes Pokémon?', answer: 'Sie schwächen es im Kampf so weit ab, dass der anschließende Wurf mit einem Poké Ball gelingt.' },
      { question: 'Gibt es Inhalte nach dem Endrang?', answer: 'Ja, die Sieben Inseln warten mit neuen Tieren und Aren, die Sie sonst nirgends im Spiel finden.' },
      { question: 'Wie viele Spieler sind am Spiel beteiligt?', answer: 'Eine Person steuert das Team, Trainer und Begleiter reagieren ausschließlich auf Ihre eigenen Entscheidungen.' },
    ],
    tips: ['Tragen Sie genug Bälle bei, bevor Sie in die Höhle hinabsteigen.', 'Wechseln Sie im Kampf das Tier, bevor es fast am Ende ist.', 'Lassen Sie sich im Zentrum heilen, statt weiterzuhandeln.'],
  },
  'pokemon-gold-gbc-1999': {
    howToPlay: ['Fangen Sie wilde Pokémon mit Poké Bällen.', 'Kämpfen Sie gegen andere Trainer, um ein Arena-Abzeichen zu gewinnen.', 'Heilen Sie Ihr Team in jedem Pokémon-Center kostenlos.', 'Setzen Sie Items und Bälle nur ein, wenn es nötig ist.'],
    faq: [
      { question: 'Wie viele Abzeichen braucht man für die Vier Ehrenen?', answer: 'Acht Abzeichen aus den acht Aren der Johto-Region, dann tritt Ihr Team gegen die Vier Ehrenen an.' },
      { question: 'Bekomme ich meine Pokémon dort kostenlos geheilt?', answer: 'Ja, in jedem Aren und in jedem Pokémon-Center wird das Team kostenlos wiederhergestellt.' },
      { question: 'Woran merke ich, welches Pokémon am besten zu meinem Team passt?', answer: 'An den Typen. Ein Team aus mehreren Typen kommt gegen mehr Gegner an als eine Reihe gleicher Pokémon.' },
    ],
    tips: ['Fangen Sie zuerst die Typen, die Ihrem Team noch fehlen.', 'Betreten Sie jedes Pokémon-Center, bevor Sie in eine Arena gehen.', 'Verbrauchen Sie Poké Bälle nicht an schwache Wilde in Höhlen und Tunneln.'],
  },
  'pokemon-leafgreen-game-boy-advance-2004': {
    howToPlay: ['Starten Sie in Pallet Town und fangen Sie einen von drei Startern.', 'Werfen Sie auf den Routen Poké Bälle auf wilde Pokémon.', 'Bezwingen Sie die Arenleiter, um acht Abzeichen zu verdienen.', 'Trainieren Sie Ihr Team gleichmäßig und heilen Sie es mit Tränken.'],
    faq: [
      { question: 'Welchen Starter sollte man in LeafGreen nehmen?', answer: 'Alle drei Start-Pokémon sind gleich stark, der Typ entscheidet nur, welche Gegner Ihnen im ersten Turn leichter fallen.' },
      { question: 'Wie viele Pokémon passen in das Team?', answer: 'Sechs Plätze stehen zur Verfügung, und im Menü tauschen Sie den Kämpfer direkt gegen einen anderen aus.' },
      { question: 'Wo speichert das Spiel den Fortschritt?', answer: 'An den Hektarlinks in Dörfern und an den Pfeilen auf der Karte können Sie jederzeit sichern.' },
    ],
    tips: ['Fangen Sie früh mehrere Typen, damit Ihrem Team keine Schwachstellen fehlen.', 'Leveln Sie Ihr Team nicht zu hoch, stärkere Gegner kommen später.', 'Technische Maschinen lehren wichtige Moves wie Flut und Flammenstoß.'],
  },
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005': {
    howToPlay: ['Beantworten Sie den Persönlichkeitstest und wählen Sie Ihre Form.', 'Gehen Sie Feld für Feld durch die jedes Mal neu erzeugten Labyrinthe.', 'Kämpfen Sie im Wechsel mit Ihrem Partner, statt allein vorzurücken.', 'Suchen Sie Futter, damit die Bauch-Leiste nicht leer wird.'],
    faq: [
      { question: 'Warum wird man in diesem Spiel selbst zum Pokémon?', answer: 'Ein Persönlichkeitstest legt Ihre Form fest, und die Handlung erklärt den Fluch, der Sie in ein Pokémon verwandelt hat.' },
      { question: 'Was bedeutet die Bauch-Leiste?', answer: 'Sie zeigt Ihren Hunger. Ist sie leer, greifen Ihre Attacken schwächer an, also sammeln und essen Sie unterwegs Futter.' },
      { question: 'Sind die Labyrinthe jedes Mal gleich aufgebaut?', answer: 'Nein, jedes Dungeon wird neu zusammengesetzt, deshalb prüfen Sie Wege, statt blind in die nächste Ebene zu laufen.' },
    ],
    tips: ['Kombinieren Sie zwei Moves, um Gegner mit wenigen Zügen zu besiegen.', 'Sammeln Sie Gegenstandsstücke und tauschen Sie sie für stärkere Ausrüstung.', 'Steigen Sie sofort ab, wenn der Rückzug Ihnen bessere Chancen lässt.'],
  },
  'pokemon-ruby-gba-2002': {
    howToPlay: ['Wählen Sie in Lumiose-Stadt einen der drei Starter.', 'Kämpfen Sie in Aren gegen Gegner und sammeln Sie die Abzeichen.', 'Fangen Sie wilde Pokémon und wechseln Sie im Kampf den Kämpfer.', 'Erkunden Sie die Region und ihre Höhlen mit den Bewegungs-Maschinen.'],
    faq: [
      { question: 'Was unterscheidet Ruby von Pokémon Saphir?', answer: 'Beide Spiele teilen sich dieselbe Welt, aber jede Version erzählt eine eigene Team-Story und besitzt ein eigenes legendäres Pokémon.' },
      { question: 'Wie viele Abzeichen braucht man für die Liga?', answer: 'Acht Arena-Abzeichen öffnen den Zugang zu den Vier Gefährten und dem Champion am Ende der Route.' },
      { question: 'Lässt sich in Ruby tauschen?', answer: 'Ja, verbinden Sie einen zweiten Game Boy Advance über den Link-Port und tauschen Sie ein Pokémon Ihrer Wahl.' },
    ],
    tips: ['Decken Sie mit dem Team mehrere Typen ab, das schützt vor Überraschungen.', 'Nehmen Sie Heiltränke mit, wenn Sie in die Safari-Zone gehen.', 'Erkunden Sie jede Höhle vollständig, bevor Sie weiterziehen.'],
  },
  'pokemon-team-rocket-game-boy-advance-2000': {
    howToPlay: ['Nehmen Sie einen Auftrag von Team Rocket im Hauptquartier an.', 'Schleichen Sie zu Trainern und stehlen Sie deren Pokémon.', 'Kämpfen Sie in rundenbasierten Gefechten gegen die Wächter.', 'Wechseln Sie im Kampf zu dem Typ, der gerade passt.'],
    faq: [
      { question: 'Ist das ein offizielles Spiel von Game Freak?', answer: 'Nein, es ist ein inoffizieller ROM-Hack ohne Veröffentlichung, deshalb kann die geladene Fassung je nach Fund abweichen.' },
      { question: 'Wofür braucht man in diesem Hack ein Team?', answer: 'Geklaute und gefangene Pokémon bilden Ihr Team und müssen sich in Kämpfen gegen Trainer und Auftragsgeber beweisen.' },
      { question: 'Gibt es in diesem Hack Speicherpunkte?', answer: 'Das hängt von der jeweiligen Version ab, prüfen Sie also die geladene Fassung, bevor Sie einen langen Auftrag beginnen.' },
    ],
    tips: ['Stehlen Sie zuerst schwache Pokémon, das kostet weniger Aufmerksamkeit.', 'Mischen Sie die Typen im Team, damit Gegner nicht leicht kontern.', 'Behalten Sie die Aufgabenliste im Blick, sonst verlieren Sie den Faden.'],
  },
  'prince-of-persia-the-sands-of-time-java-2003': {
    howToPlay: ['Laufen Sie mit den Richtungstasten durch die Palastkammern.', 'Springen Sie über Stacheln und klettern Sie an Wänden hoch.', 'Blocken Sie Angriffe und weichen Sie mit einem Rolle-Sprung aus.', 'Laden Sie den Zeitdolch, um einen Fehlsprung zurückzuspulen.'],
    faq: [
      { question: 'Was kann der Zeitdolch genau?', answer: 'Er spult die Zeit zurück, verlangsamt sie kurz oder friert Gegner ein, und das kostet Sandtanks.' },
      { question: 'Ist die Handy-Fassung ein 3D-Spiel?', answer: 'Nein, die Java-Ausgabe spielt in einer zweidimensionalen Seitenansicht, im Gegensatz zum dreidimensionalen Konsolen-Vorgänger.' },
      { question: 'Wie kommen neue Sandtanks ins Spiel?', answer: 'Die Tanks füllen sich an bestimmten Stellen des Palastes wieder auf, halten aber nicht ewig.' },
    ],
    tips: ['Verbrauchen Sie Sandtanks nur, wenn ein Fehlsprung unverzeihlich wäre.', 'Die Zeitverlangsamung hilft beim Ausmessen von Sprüngen und Falltüren.', 'Sichern Sie an Energiezellen und in Gängen, nicht mitten im Kampf.'],
  },
  'professor-layton-and-the-curious-village-nds-2007': {
    howToPlay: ['Tippen Sie das Schuhsymbol an, um St. Mystere zu erkunden.', 'Tippen Sie Bewohner an, um zu reden und Hinweise zu erhalten.', 'Lösen Sie die Rätsel mit dem Touchscreen und nutzen Sie das Memo.', 'Sammeln Sie Hinweismünzen, um später Hilfen freizuschalten.'],
    faq: [
      { question: 'Was sind Hinweismünzen?', answer: 'Sie liegen an versteckten Stellen im Dorf und schalten später Hinweise für schwierige Rätsel frei.' },
      { question: 'Bietet der DS eine zweite Spieleroption?', answer: 'Nein, das Spiel wird allein gespielt und bietet keine zweite Spieleroption auf demselben Gerät.' },
      { question: 'Brauchen die Rätsel ein Passwort?', answer: 'Nein, die Lösungen sind frei wählbar, aber jede falsche Antwort kostet Picarat-Punkte.' },
    ],
    tips: ['Tippen Sie Schornsteine und Fässer an, dort liegen oft Münzen.', 'Lesen Sie jeden Hinweis, bevor Sie eine Antwort eingeben.', 'Prüfen Sie Ihre Lösung zweimal, denn Fehlversuche kosten Punkte.'],
  },
  'ra2web-html5-2026': {
    howToPlay: ['Setzen Sie ein Bauwerk aus der Seitenleiste auf freie Fläche.', 'Platzieren Sie Erzminen auf den Rohstofffeldern des Gegners.', 'Bauen Sie Panzer im Waffenfabrik-Gebäude aus.', 'Scouten Sie die Karte und greifen Sie die feindliche Basis an.'],
    faq: [
      { question: 'Läuft RA2WEB ohne Zusatzdateien?', answer: 'Manche Installationen verlangen die Originaldateien von Red Alert 2, ohne sie startet das Spiel nicht.' },
      { question: 'Sind in der Browser-Fassung mehrere Personen zugleich möglich?', answer: 'Die Browser-Fassung sieht bis zu vier Spieler vor, meist im Netzwerk oder gegen den Rechner.' },
      { question: 'Wie endet eine Partie?', answer: 'Sie gewinnen, wenn Sie die Konstruktionsbasis des Gegners zerstören, bevor er Ihre zerstört.' },
    ],
    tips: ['Mischen Sie Panzer, Panzerabwehr und Raketenwerfer im Heer.', 'Stellen Sie früh einen Pilz oder eine Teslaspule zum Schutz.', 'Greifen Sie die Konstruktionsbasis an, das beendet die Partie.'],
  },
  'rainbow-six-rogue-spear-gba-2002': {
    howToPlay: ['Bewegen Sie das Fadenkreuz mit dem Steuerkreuz über die Karte.', 'Geben Sie Ihren Leuten per Knopfdruck Befehle zum Vorrücken.', 'Markieren Sie Gehäuse als Deckung, bevor Sie stürmen.', 'Schalten Sie Ziele der Reihe nach aus, statt sie zu überrennen.'],
    faq: [
      { question: 'Wie viele Spieler spielen Rogue Spear?', answer: 'Das Spiel läuft auf einem Bildschirm, und ein Spieler kommandiert den gesamten Trupp.' },
      { question: 'Ist das ein schneller Action-Shooter?', answer: 'Nein, die Perspektive ist von oben und die Gefechte laufen rundenweise ab, der Schuss gehört zum Plan.' },
      { question: 'Müssen die Missionen in einer festen Reihenfolge laufen?', answer: 'Die Aufträge bauen aufeinander auf, jede Mission schaltet den nächsten Schritt der Geschichte frei.' },
    ],
    tips: ['Verteilen Sie die Gruppe auf zwei Fluchtwege.', 'Sichern Sie Ziele, bevor Sie Türen und Schalter auslösen.', 'Bleiben Sie in Deckung, sobald der Feind zurückfeuert.'],
  },
  'resident-evil-2-n64-1985': {
    howToPlay: ['Bewegen Sie Leon oder Claire mit dem analogen Stick durch das Revier.', 'Zielen Sie mit dem rechten Stick und drücken Sie die Feuertaste.', 'Nehmen Sie den Schlüsselgegenstand und entriegeln Sie die Tür.', 'Speichern Sie an der Schreibmaschine mit einer Tintenpatrone.'],
    faq: [
      { question: 'Worin unterscheiden sich Leon und Claire?', answer: 'Beide lösen dieselben Rätsel, doch sie starten mit anderer Ausrüstung und sehen unterschiedliche Zwischensequenzen.' },
      { question: 'Wo speichert man den Fortschritt?', answer: 'Nur an der Schreibmaschine: Dort legen Sie eine Tintenpatrone ein und schreiben den Stand auf.' },
      { question: 'Wie viel Munition sollte man mitnehmen?', answer: 'So viel wie möglich, denn ohne Ziele oder Handgranaten geht in den späteren Bosskämpfen wenig.' },
    ],
    tips: ['Ausweichen kostet keine Kugeln, ein Schuss in die Luft schon.', 'Sichern Sie zuerst den Keller, dort lagern die stärksten Waffen.', 'Nutzen Sie den Stadtplan, um patrouillierende Zombies zu meiden.'],
  },
  'resident-evil-3-nemesis-ps1-1999': {
    howToPlay: ['Steuern Sie Jill mit dem linken Stick durch die Stadt.', 'Zielen Sie mit dem rechten Stick und feuern Sie mit dem R2.', 'Schalten Sie in den Kampfmodus, um zu fliehen statt zu kämpfen.', 'Schreiben Sie den Stand an der Schreibmaschine mit Tinte ab.'],
    faq: [
      { question: 'Warum ist Nemesis so gefährlich?', answer: 'Er verfolgt Sie unabhängig vom Spieler, kennt Ihre Position und lässt sich nur schwer ablenken.' },
      { question: 'Wie viele Personen werden für eine Partie gebraucht?', answer: 'Eine Person genügt; eine zweite kann die Steuerung übernehmen, spielt aber nicht selbst.' },
      { question: 'Was passiert, wenn Nemesis Sie einholt?', answer: 'Er greift mit voller Wucht an und nimmt Ihnen viel Lebensenergie; Flucht in eine Nebenstraße rettet oft.' },
    ],
    tips: ['Sparen Sie Kugeln, indem Sie Zombies im Vorbeigehen umrunden.', 'Die Axt richtet mehr Schaden aus als die Pistole.', 'Speichern Sie vor jedem Weg, den Sie noch nicht kennen.'],
  },
  'rhythm-heaven-nds-2008': {
    howToPlay: ['Tippen Sie den Stylus, sobald die Anzeige den Schlag markiert.', 'Wischen Sie in die Richtung, in die das Symbol zeigt.', 'Halten Sie den Stylus gedrückt, solange der Balken gefüllt bleibt.', 'Treffen Sie jede Note, auch die schnellen Randnoten am Ende.'],
    faq: [
      { question: 'Wie viele Spieler werden gebraucht?', answer: 'Ein einzelner Spieler reicht, denn jedes Minispiel läuft für sich allein.' },
      { question: 'Wie entsteht die Bewertung?', answer: 'Aus der Genauigkeit der Eingaben: Jede zu frühe oder zu späte Reaktion kostet Punkte.' },
      { question: 'Reicht der Finger statt eines Stifts?', answer: 'Ja, das Gerät erkennt Berührungen und Wischbewegungen genauso wie einen echten Stylus.' },
    ],
    tips: ['Hören Sie auf die Musik, das Bild verrät den Takt nur ungefähr.', 'Tippen Sie nie vorschnell, zu frühe Eingaben gelten als Fehler.', 'Spielen Sie die Szenen in der angegebenen Reihenfolge, sie werden schwerer.'],
  },
  'rhythm-tengoku-japan-gba-2006': {
    howToPlay: ['Drücken Sie A, sobald das Zeichen im Takt aufleuchtet.', 'Halten Sie A gedrückt, solange die Tonlinie anhält.', 'Wischen Sie über das Display, wenn ein Pfeil nach oben erscheint.', 'Achten Sie auf den Ton, der den Einsatz ankündigt.'],
    faq: [
      { question: 'Warum gibt es nur die japanische Fassung?', answer: 'Der Titel wurde ausschließlich für den japanischen Markt entwickelt und ist nie auf Deutsch erschienen.' },
      { question: 'Welche Taste wird am häufigsten gebraucht?', answer: 'Fast immer die A-Taste: Sie wird einmal gedrückt oder gehalten, je nachdem, was die Aufgabe verlangt.' },
      { question: 'Verlässt mich das Tempo bei schnellen Passagen?', answer: 'Die Anzeigen kündigen jeden Einsatz an, zählen Sie aber nicht auf das Bild, sondern auf den Ton.' },
    ],
    tips: ['Klatschen Sie im Takt mit, das verankert das Tempo sicherer.', 'Halten Sie A nie länger gedrückt, als verlangt wird.', 'Die Vorschau vor der Stufe verrät, welche Eingabe kommt.'],
  },
  'rich-man-3-dos-1996': {
    howToPlay: ['Würfeln Sie mit der Leertaste und rücken Sie die Figur vor.', 'Kaufen Sie ein freies Feld, sobald Sie darauf landen.', 'Bauen Sie mit der Maus Häuser und Hotels auf Ihre Farbgruppe.', 'Ziehen Sie eine Ereigniskarte, wenn Sie auf das Zufallsfeld kommen.'],
    faq: [
      { question: 'Teilen sich mehrere Parteien das Spielbrett?', answer: 'Bis zu vier Parteien teilen sich das Brett, die restlichen werden vom Computer geführt.' },
      { question: 'Wie wird man am reichsten?', answer: 'Durch hohe Maut auf vollständig bebauten Gruppen, nicht durch das Würfeln selbst.' },
      { question: 'Ist Geld hier echtes Geld?', answer: 'Nein, hier wird nur Spielgeld gezählt; die Seite nimmt weder Einsatz noch Gewinn an.' },
    ],
    tips: ['Bauen Sie früh, aber halten Sie stets etwas Bargeld für die Maut übrig.', 'Verkaufen Sie ein Feld nur, wenn Ihre Rücklage den Maut deckt.', 'Glückskarten bringen schnell Geld, kosten aber später Nerven.'],
  },
  'richman-2-dos-1993': {
    howToPlay: ['Werfen Sie den Würfel per Mausklick und rücken Sie die Spielfigur vor.', 'Bestätigen Sie den Kauf eines freien Feldes im Dialogfenster.', 'Ziehen Sie eine Ereigniskarte auf dem Zufallsfeld.', 'Bauen Sie Häuser und Hotels, sobald eine Farbgruppe vollständig ist.'],
    faq: [
      { question: 'Gibt es eine Partie gegen Computergegner?', answer: 'Ja, Sie spielen gegen computergesteuerte Gegner, ein einzelner Spieler genügt.' },
      { question: 'Was passiert, wenn das Bargeld nicht reicht?', answer: 'Dann beleihen oder verpfänden Sie ein Feld, bis wieder Kasse auf dem Konto ist.' },
      { question: 'Worauf beruht der Erfolg?', answer: 'Die Augenwürfel sind Zufall, alles Weitere entscheiden Sie mit Ihrer Planung.' },
    ],
    tips: ['Sichern Sie früh eine komplette Farbgruppe, die bringt die höchste Maut.', 'Verpfänden Sie nur, was Sie bald wieder einlösen können.', 'Behalten Sie die Maut des nächsten Zuges im Blick.'],
  },
  'richman-4-java-2005': {
    howToPlay: ['Tippen Sie die Aktionsschaltfläche zum Würfeln und Figur bewegen.', 'Blättern Sie mit den Navigationstasten durch die Kartenmenüs.', 'Bestätigen Sie den Kauf eines freien Grundstücks auf dem Display.', 'Setzen Sie eine Karte ein, bevor Sie Ihren Gegner erreichen.'],
    faq: [
      { question: 'Was ist der Unterschied zu den Computerversionen?', answer: 'Die Oberfläche ist für kleine Displays gebaut, Menüs und Schaltflächen sind knapper gefasst.' },
      { question: 'Lohnt sich der Kauf von Aktien?', answer: 'Aktien verstärken Ihr Kapital, wenn der Kurs passt, und schmelzen bei schlechter Kurslage genauso schnell.' },
      { question: 'Wie viele Parteien treten gegeneinander an?', answer: 'Sie spielen am Gerät gegen computergesteuerte Konkurrenten, eine Partie dauert einige Runden.' },
    ],
    tips: ['Bauen Sie Häuser, bevor Sie weiterwürfeln, die Maut wächst mit jedem Stockwerk.', 'Ein Haus pro Farbgruppe reicht, Hotels lohnen sich erst spät.', 'Achten Sie auf die Götter der Glücks- und Unglücksfälle, sie drehen die Bilanz.'],
  },
  'roadster-rush-html5-2020': {
    howToPlay: ['Lenken Sie mit den Pfeiltasten, um zwischen den Spuren zu wechseln.', 'Lassen Sie den Wagen rollen, die Geschwindigkeit steigt von selbst an.', 'Wischen Sie auf dem Handy, um eine Spur zu wechseln.', 'Weichen Sie Hindernissen aus, ohne den Verkehr zu berühren.'],
    faq: [
      { question: 'Ist eine Tastatur nötig?', answer: 'Nein, auf Touchgeräten lenkt eine Wischgeste, die Tastatur ist nur eine Alternative.' },
      { question: 'Wie entsteht der Highscore?', answer: 'Er wächst mit jedem Vorbeiflug ohne Berührung und mit der Zeit, die Sie durchhalten.' },
      { question: 'Wie lange hält ein Lauf auf den Straßen?', answer: 'Bis Sie einen Wagen treffen; eine Berührung beendet den Lauf sofort.' },
    ],
    tips: ['Fahren Sie defensiv, ein Zusammenstoß beendet den Lauf sofort.', 'Bleiben Sie in einer freien Spur, statt ständig zu wechseln.', 'Achten Sie auf Fahrzeuge, die unvermittelt die Spur wechseln.'],
  },
  'romance-of-the-three-kingdoms-iv-dos-1994': {
    howToPlay: ['Wechseln Sie zwischen Verwaltung und Feldzug am rundenbasierten Plan.', 'Bilden Sie zuerst eine Koalition, bevor Sie allein angreifen.', 'Nutzen Sie Verwaltungsphasen, um Truppen aufzufüllen.', 'Greifen Sie an, solange Ihre Verbündeten zu Ihnen stehen.'],
    faq: [
      { question: 'Ist das Spiel rundenbasiert oder in Echtzeit?', answer: 'Voller Rundenwechsel: Verwaltung, Verhandlungen und Feldzug wechseln sich ab.' },
      { question: 'Wie verhindere ich, dass Nachbarn angreifen?', answer: 'Nur mit glaubwürdiger Aufrüstung; schwach wirkende Herrscher werden sofort attackiert.' },
      { question: 'Steuern die Herrscher nacheinander oder gleichzeitig?', answer: 'Ein Spieler; die übrigen Herrscher werden vom Rechner gesteuert.' },
    ],
    tips: ['Sichern Sie zwei ertragsstarke Städte, bevor Sie weit expandieren.', 'Diplomatie kostet keine Truppen und erspart ganze Schlachten.', 'Setzen Sie erfahrene Offiziere ein, wenn der Gegner überraschend vorstößt.'],
  },
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003': {
    howToPlay: ['Laufen Sie nach rechts und springen Sie über die Podeste.', 'Füllen Sie die Cosmo-Leiste in normalen Gegnerwellen auf.', 'Setzen Sie die Signaturtechnik ein, sobald der Boss sich öffnet.', 'Bleiben Sie außerhalb der Reichweite gegnerischer Angriffe.'],
    faq: [
      { question: 'Wie viele Spieler spielen am WonderSwan Color?', answer: 'Das Spiel ist für eine Person ausgelegt; einen Zwei-Spieler-Modus gibt es nicht.' },
      { question: 'Worauf kommt es im Kampf an?', answer: 'Auf das Timing: Nutzen Sie die Lücke, in der ein Wächter verwundbar ist.' },
      { question: 'Brauche ich das Originalhandgerät?', answer: 'Nein, diese Fassung wird im Browser gespielt; ein WonderSwan Color ist nicht nötig.' },
    ],
    tips: ['Laden Sie Cosmo in den normalen Wellen und geben Sie es im Bosskampf aus.', 'Lernen Sie das Muster jedes Wächters, bevor Sie den Angriff wagen.', 'Springen Sie über Angriffe, statt sich in Reichweite treffen zu lassen.'],
  },
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988': {
    howToPlay: ['Springen Sie über Plattformen und weichen Sie den Fallen aus.', 'Verteilen Sie vor jedem Zug Punkte auf Angriff oder Abwehr.', 'Wechseln Sie im Kampf den Heiligen, dessen Serie zum Tempel passt.', 'Nutzen Sie im Aktionsteil Angriffe aus kurzer Distanz.'],
    faq: [
      { question: 'Was bedeutet der Siebte Sinn?', answer: 'Eine Reserve, die Sie vor jedem Zug auf Angriff oder Abwehr verteilen, statt sie liegen zu lassen.' },
      { question: 'Warum ist die Figurenwahl im Kampf wichtig?', answer: 'Der passende Heilige löst Sonderereignisse aus, belebt gefallene Kämpfer und gibt deutliche Vorteile.' },
      { question: 'In welcher Sprache liegen die Texte?', answer: 'Die Texte und Menüs sind ins Chinesische übersetzt; die Regeln bleiben die des Famicom-Originals.' },
    ],
    tips: ['Setzen Sie Ihre Sinnespunkte nicht auf Angriff, wenn eine Technik ansteht.', 'Sparen Sie Heilkräfte für die Wächter, sie schlagen härter zu.', 'Machen Sie sich die Muster der Wächter vorher klar.'],
  },
  'saiyuki-tang-sanzang-nes-1996': {
    howToPlay: ['Bewegen Sie Tang Sanzang über die Karte und betreten Sie Dörfer.', 'Fragen Sie Bewohner nach Hinweisen und kaufen Sie bessere Waffen.', 'Weisen Sie im Kampf Angriff, Zauber, Heilmittel oder Flucht zu.', 'Schützen Sie Tang Sanzang, denn sein Ausfall beendet das Spiel.'],
    faq: [
      { question: 'Ist das ein offizielles Saiyuki-Spiel?', answer: 'Nein, die Fassung entstand ohne Lizenz des Rechteinhabers und trägt deshalb den Zusatz Unlicensed.' },
      { question: 'Was passiert, wenn Tang Sanzang fällt?', answer: 'Dann endet die Partie; seine Heilung hat Vorrang vor jedem Angriff.' },
      { question: 'Wie funktioniert die Magie im Kampf?', answer: 'Zauber verbrauchen Punkte, die in langen Dungeons knapp werden; heilen Sie frühzeitig.' },
    ],
    tips: ['Sammeln Sie vor dem Endboss Heilkräuter und Nachschub.', 'Lassen Sie Sun Wukong vorne angreifen, er fügt den meisten Schaden zu.', 'Kurze Wege sparen Punkte, lange Dungeons leeren die Vorräte.'],
  },
  'saiyuuki-world-nes-1991': {
    howToPlay: ['Laufen Sie mit den Pfeiltasten nach rechts und springen Sie weiter.', 'Schwingen Sie den Stab, um Dämonen in Reichweite zu treffen.', 'Sammeln Sie die Wolke ein, um Gegner und Geschosse zu überfliegen.', 'Besiegen Sie am rechten Rand den Wächter der Stufe.'],
    faq: [
      { question: 'Womit kämpft der Affenkönig?', answer: 'Mit einem ausziehbaren Stab, der Gegner auf kurze Distanz trifft; weitere Waffen gibt es nicht.' },
      { question: 'Was bewirkt die Wolke?', answer: 'Sie hebt den Affenkönig kurz vom Boden und trägt ihn über Hindernisse hinweg.' },
      { question: 'Wie kommt man zur nächsten Stufe?', answer: 'Sie erreichen das rechte Ende der Stufe und besiegen dort den Stufenboss.' },
    ],
    tips: ['Merken Sie sich die Muster der Stufenbossen, sie wiederholen sich.', 'Fliegen Sie mit der Wolke, statt Geschosse zu überspringen.', 'Nehmen Sie jeden Gegenstand mit, bevor Sie den Boss stellen.'],
  },
  'san-guo-qun-ying-zhuan-2-html5-1998': {
    howToPlay: ['Nutzen Sie die Verwaltungsphase für Offiziere und Vorräte.', 'Geben Sie den Generälen Waffen und Reittiere, bevor sie ziehen.', 'Stellen Sie Einheiten auf und befehlen Sie Vorstoß oder Halten.', 'Lösen Sie Spezialfähigkeiten aus, sobald die Linie des Gegners bricht.'],
    faq: [
      { question: 'Wie viele Spieler spielen mit?', answer: 'Ein Spieler; die Gegnerarmeen werden von der Computersteuerung geführt.' },
      { question: 'Was kosten die Fähigkeiten der Generäle?', answer: 'Jede Spezialfähigkeit kostet Mana, das sich im Kampf wieder auffüllt.' },
      { question: 'Wie hilft die Truppenwahl?', answer: 'Truppenarten haben eigene Stärken und Schwächen und passen nicht zu jedem Gegner gleich gut.' },
    ],
    tips: ['Stellen Sie Einheiten so auf, dass sie den Gegner von der Seite fassen.', 'Geben Sie Mana nicht für schwache Gegner aus, sondern für die Entscheidung.', 'Ergänzen Sie Truppen in der Verwaltungsphase, nicht mitten im Gefecht.'],
  },
  'sanguosha-html5-2011': {
    howToPlay: ['Wählen Sie zu Beginn eine Figur und lesen Sie ihre Fähigkeit.', 'Ziehen Sie zwei Karten und prüfen Sie erst Ihre Handkarten.', 'Greifen Sie mit Basiskarten an, legen Sie Tricks danach.', 'Behalten Sie eine Karte in Reserve, falls ein Gegner zuschlägt.'],
    faq: [
      { question: 'Wie viele Personen spielen mit?', answer: 'Zwei Spieler teilen sich den Bildschirm und treten gegeneinander an.' },
      { question: 'Was passiert, wenn meine Hand leer ist?', answer: 'Sie müssen neu ziehen und sind in dieser Runde ohne Gegenangriff angreifbar.' },
      { question: 'Ist der Ausgang vom Glück abhängig?', answer: 'Ja, die Karten werden ausgeteilt; die Taktik und die Fähigkeiten der Figur entscheiden den Rest, und diese Seite nimmt kein Geld an.' },
    ],
    tips: ['Halten Sie eine Basiskarte zurück, sonst sind Sie am Zug schutzlos.', 'Spielen Sie Ausrüstung früh, sie wirkt über viele Züge.', 'Greifen Sie den stärksten Gegner zuerst an, nicht den schwächsten.'],
  },
  'satomi-hakkenden-cn-nes-1989': {
    howToPlay: ['Bewegen Sie Shino auf der Weltkarte und besuchen Sie die Städte.', 'Handeln Sie Waffen und Rüstung, bevor Sie in die Wildnis ziehen.', 'Wählen Sie im Kampf Angriff, Abwehr, Gegenstand oder Magie.', 'Rekrutieren Sie Gefährten, die heilige Perlen bei sich tragen.'],
    faq: [
      { question: 'Wie viele Hundekrieger gibt es?', answer: 'Acht insgesamt; Shino ist der Protagonist, die übrigen sieben stießen mit der Zeit dazu.' },
      { question: 'Wie wird gekämpft?', answer: 'Rundenbasiert über ein Menü, in dem Sie Angriff, Abwehr, Gegenstände und Magie zuweisen.' },
      { question: 'Was bedeutet die chinesische Übersetzung?', answer: 'Alle Texte und Menüs stehen auf Chinesisch, die Spielregeln entsprechen der japanischen Fassung.' },
    ],
    tips: ['Leveln Sie in der Nähe sicherer Orte, bevor Sie nach Osten ziehen.', 'Nutzen Sie die verschiedenen Fähigkeiten der acht Krieger im Verbund.', 'Sparen Sie Heilmittel, lange Etappen kosten viele Treffer.'],
  },
  'shonen-jump-s-one-piece-gba-2005': {
    howToPlay: ['Laufen Sie mit dem Steuerkreuz und springen Sie über Graben.', 'Schlagen Sie mit A zu, B löst den stärkeren Gummi-Angriff aus.', 'Sammeln Sie Beeren und versteckte Gegenstände für den Shop.', 'Lernen Sie im Boskampf das Muster und schlagen Sie in der Pause zu.'],
    faq: [
      { question: 'Womit kämpft Monkey Luffy auf dem Game Boy Advance?', answer: 'Der A-Knopf schlägt zu, B setzt die Gummi-Sonderattacke ein, die eine Leiste verbraucht.' },
      { question: 'Läuft die Partie allein oder zu zweit?', answer: 'Die Partie läuft für eine einzelne Person, einen Zwei-Spieler-Modus gibt es nicht.' },
      { question: 'Gibt es in den Stufen auch etwas zu sammeln?', answer: 'Ja, neben Beeren und Münzen liegen in manchen Abschnitten versteckte Gegenstände, die Aufwertungen freischalten.' },
    ],
    tips: ['Sammeln Sie früh Beeren, damit der Shop später genug Guthaben hat.', 'Die B-Leiste füllt sich nur durch Treffer, sparen Sie sie für Bosse.', 'Erkunden Sie jede Plattform, versteckte Items liegen oft in Ecken.'],
  },
  'sichuan-mahjong-html5': {
    howToPlay: ['Wählen Sie zu Rundenbeginn eine Farbe, die Sie verwerfen wollen.', 'Ziehen Sie mit der Maus Steine von der Mauer und werfen Sie ab.', 'Setzen Sie Dreier- und Vierergruppen, Chow ist hier verboten.', 'Beenden Sie die Partie, sobald alle vier Spieler gewonnen haben.'],
    faq: [
      { question: 'Worin unterscheidet sich das Sichuan-Mahjong vom klassischen Mahjong?', answer: 'Es gibt nur 108 Steine ohne Wind- und Drachenzungen, dafür ein Fan-System, das den Gewinn stark erhöht.' },
      { question: 'Wie wird die Partie beendet?', answer: 'Sie läuft weiter, bis auch der zweite und dritte Spieler gewonnen haben, das Spiel endet also nicht nach dem ersten Gewinn.' },
      { question: 'Hängt das Ergebnis vom Geschick ab?', answer: 'Nur teilweise: Die Steine auf der Mauer werden zufällig gezogen, jede Partie verläuft daher anders.' },
    ],
    tips: ['Behalten Sie Paare im Blick, daraus werden oft die lukrativen Kong-Gruppen.', 'Tauschen Sie früh drei Steine einer Farbe, das beschleunigt den Aufbau.', 'Halten Sie sich an die Verbotfarbe, sonst gibt es Punkteabzug.'],
  },
  'sims-2-gba-2005': {
    howToPlay: ['Bewegen Sie Ihren Sim über das Rasterfeld zu Kühlschrank und Bett.', 'Erfüllen Sie Wünsche wie neue Möbel oder Freundschaften.', 'Planen Sie die Nacht ein, weil Energie und Stimmung tagsüber kippen.', 'Nehmen Sie eine Arbeit an und kaufen Sie Simoleons für Möbel.'],
    faq: [
      { question: 'Wie viele Personen spielen The Sims 2 auf dem Game Boy Advance?', answer: 'Die Simulation läuft für eine einzelne Person, weitere Sims werden nur von der CPU gesteuert.' },
      { question: 'Wie verdient man im Spiel Geld?', answer: 'Sims nehmen eine Arbeit an und erhalten dafür Simoleons, die anschließend für Möbel und Kleidung ausgegeben werden.' },
      { question: 'Gibt es einen Tag-und-Nacht-Zyklus?', answer: 'Ja, der Ablauf gliedert den Tag in Abschnitte, und schlechte Stimmung entsteht, wenn Bedürfnisse zu lange unerfüllt bleiben.' },
    ],
    tips: ['Halten Sie feste Zeiten für Essen und Schlaf, das stabilisiert die Stimmung.', 'Erledigen Sie die Alltagsbedürfnisse zuerst, sonst kommen keine Aspektionspunkte.', 'Bauen Sie die Räume schrittweise aus, mehr Fläche erleichtert den Alltag.'],
  },
  'snow-bros-arcade-1990': {
    howToPlay: ['Werfen Sie mit der Schneeflocke Gegner zu einer Kugel zusammen.', 'Treten Sie die Kugel an, um weitere Feinde in einer Kette zu treffen.', 'Sammeln Sie Tränke für mehr Wurfweite und höheres Tempo.', 'Nutzen Sie die Wände, damit zurückprallende Kollen Gegner treffen.'],
    faq: [
      { question: 'Wie viele Spieler spielen Snow Bros gleichzeitig?', answer: 'Der Automat fasst zwei Spieler auf, beide bedienen einen eigenen Schneemann.' },
      { question: 'Wie wird ein Gegner endgültig besiegt?', answer: 'Erst wenn Sie ihn in eine Schneekugel verwandeln und diese mit einem Schlag oder Wurf zerstören.' },
      { question: 'Was bringen die Flaschen im Level?', answer: 'Sie schalten für kurze Zeit einen Effekt wie höheres Tempo oder größere Wurfweite frei.' },
    ],
    tips: ['Sammeln Sie Tränke früh, sie verfallen mit der Zeit.', 'Kettenreaktionen lohnen mehr als das Abschlachten einzelner Gegner.', 'Bleiben Sie in Bewegung, damit Ihnen kein Schneeball entkommt.'],
  },
  'space-is-key-flash-2011': {
    howToPlay: ['Beobachten Sie zuerst die gesamte Hindernisreihe eines Abschnitts.', 'Drücken Sie die Leertaste genau vor dem Hindernis, um zu springen.', 'Treffen Sie Boden oder Wand, endet der Durchlauf sofort.', 'Lernen Sie den Rhythmus jeder Ebene, bevor Sie schneller werden.'],
    faq: [
      { question: 'Welche Taste wird in Space is Key benutzt?', answer: 'Nur die Leertaste, sie löst den Sprung aus und sonst passiert nichts.' },
      { question: 'Was passiert bei einer Berührung mit einem Hindernis?', answer: 'Der Lauf endet sofort, es gibt keine zusätzlichen Leben und keinen Zeitbonus.' },
      { question: 'Kann man den Flash-Kurs gemeinsam bestreiten?', answer: 'Nein, das Spiel ist auf eine einzelne Person ausgelegt, jede Partie ist ein eigener Versuch.' },
    ],
    tips: ['Drücken Sie früh statt im letzten Moment, das Quadrat ist schnell.', 'Schauen Sie auf das Muster der Hindernisse, jedes Level wiederholt sich.', 'Lernen Sie ein Level im Kopf, dann gelingen die Sprünge in Folge.'],
  },
  'spider-man-2-nds-2004': {
    howToPlay: ['Schwingen Sie mit dem Touchscreen von Gebäude zu Gebäude.', 'Erledigen Sie Markierungen, um Verbrechen in der Stadt zu stoppen.', 'Kombinieren Sie Schläge, Netzwürfe und Ausweichen im Kampf.', 'Achten Sie auf die Eingabehinweise am unteren Bildschirmrand.'],
    faq: [
      { question: 'Wie wird die Webschwinge gesteuert?', answer: 'Mit dem Touchscreen wählen Sie den Ankerpunkt und die Richtung, der Schwung trägt über die Skyline weiter.' },
      { question: 'Gibt es ein Ruralsystem für Verbrechen?', answer: 'Ja, erledigte Verbrechen bringen Punkte und halten den Ruf als Held hoch, das Spiel endet trotzdem nicht nach einem Fehler.' },
      { question: 'Was ist im Kampf gegen Doctor Octopus zu beachten?', answer: 'Beobachten Sie seine Angriffsmuster und nutzen Sie die Vorgaben auf dem Touchscreen für die Gegenangriffe.' },
    ],
    tips: ['Bleiben Sie in Bewegung, der Schwung bringt Tempo über die Dächer.', 'Lesen Sie die Eingabehinweise, bevor Sie einen Gegner anspringen.', 'Erledigen Sie Verbrechen nebenbei, sie bringen zusätzliche Belohnungen.'],
  },
  'spider-man-ps1-2000': {
    howToPlay: ['Schwingen Sie durch die Straßen und klettern Sie an Wänden hoch.', 'Schlagen Sie mit Combos zu und fesseln Sie Gegner mit dem Netz.', 'Nutzen Sie Ihren Spinnensinn, um Angriffe früh zu erkennen.', 'Schweben Sie zu einem Anker, um hohe Plattformen zu erreichen.'],
    faq: [
      { question: 'Auf welcher Konsole erschien dieser Spider-Man-Titel?', answer: 'Der Titel erschien 2000 für die PlayStation und lässt sich in dieser Sammlung direkt im Browser spielen.' },
      { question: 'Wie viele Personen sind bei diesem Spiel möglich?', answer: 'Gespielt wird von einer Person, einen Mehrspieler- oder Koop-Modus gibt es nicht.' },
      { question: 'Was ist zu Venom und Skorpion zu sagen?', answer: 'Beide zählen zu den Bossgegnern, die am Ende von Etappen auftreten und deren Angriffsmuster man erst lernen muss.' },
    ],
    tips: ['Lernen Sie die Kampfcombo, sie räumen Gegner schneller leer.', 'Nutzen Sie Wände und Netze als Abkürzung durch die Level.', 'Weichen Sie Bossangriffen aus und schlagen Sie im Rückstoß zu.'],
  },
  'spin-master-arcade-1993': {
    howToPlay: ['Laufen Sie mit dem Steuerkreuz über die Abgründe des Kurses.', 'Schwingen Sie das Jojo mit dem Angriffsknopf in weitem Bogen.', 'Werfen Sie Poochy auf ferne Gegner und holen Sie ihn zurück.', 'Nutzen Sie den Drehsprung, wenn mehrere Gegner auf Sie zustürmen.'],
    faq: [
      { question: 'Wie viele Spieler steuern in Spin Master Figuren?', answer: 'Der Automat erlaubt zwei Spieler, einer übernimmt Joe, der andere Poochy.' },
      { question: 'Womit greift Joe seine Gegner an?', answer: 'Mit einem Jojo, das in einem breiten Bogen um ihn herumschwingt und mehrere Gegner auf einmal trifft.' },
      { question: 'Was macht Poochy im Kampf?', answer: 'Er folgt Joe, kann aber als Wurfgeschoß auf Gegner geworfen werden, danach muss er zurückgeholt werden.' },
    ],
    tips: ['Schwingen Sie das Jojo früh, der Bogen trifft auch hinter Ihnen.', 'Werfen Sie Poochy nur zu weit entfernten Gegnern, sonst fehlt er.', 'Merken Sie sich das Muster des Chefs am Ende jeder Welt.'],
  },
  'streets-of-rage-2-genesis-1992': {
    howToPlay: ['Bewegen Sie sich mit dem Steuerkreuz nach links und rechts.', 'Schlagen Sie mit der Angriffstaste, springen Sie für Luftangriffe.', 'Greifen Sie Gegner und werfen Sie sie in andere Feinde.', 'Nehmen Sie Rohre und Messer, die am Boden liegen.'],
    faq: [
      { question: 'Wie viele Spielfiguren stehen zur Auswahl?', answer: 'Vier Figuren stehen zur Wahl, jede mit eigenem Kampfstil und einer eigenen Spezialattacke.' },
      { question: 'Was kostet die Spezialbewegung an Leben?', answer: 'Sie raubt einen kleinen Teil Ihrer Lebenskraft, dafür räumt sie viele Gegner auf einmal vom Bild.' },
      { question: 'Wo spielen die Kämpfe sich ab?', answer: 'Quer durch fiktive Städte, vom Hafen bis zu den Dächern, mit einem Bos am Ende jedes Abschnitts.' },
    ],
    tips: ['Greifen Sie Gegner und werfen Sie sie gegeneinander, das kostet keinen extra Schlag.', 'Lassen Sie sich nicht in die Ecke drängen, sondern wechseln Sie ständig die Seite.', 'Heben Sie Rohre sofort auf, sie sind stärker als Ihre nackten Fäuste.'],
  },
  'streets-of-rage-3-genesis-1994': {
    howToPlay: ['Laufen Sie durch die Straßen und stürzen Sie auf Feinde zu.', 'Greifen Sie Gegner an, um sie zu werfen oder einen Combo anzusetzen.', 'Drücken Sie die Sprungtaste für Schläge aus der Luft.', 'Nehmen Sie Rohre und Messer von gefallenen Gegnern auf.'],
    faq: [
      { question: 'Was macht Streets of Rage 3 anders als die Vorgänger?', answer: 'Neue Figuren, verbesserte Grafik und Wege, die sich je nach Entscheidung verzweigen und den Ausgang verändern.' },
      { question: 'Kann man das Spiel mit zwei Personen spielen?', answer: 'Auf dem Genesis ist ein Zwei-Spieler-Modus vorgesehen, dann greifen beide Figuren gemeinsam an.' },
      { question: 'Wie wirkt die Spezialattacke?', answer: 'Sie trifft alle Gegner in der Nähe, kostet aber einen Teil der Lebenskraft.' },
    ],
    tips: ['Entscheiden Sie früh, welchen Weg Sie nehmen, der Ausgang ändert sich.', 'Werfen Sie Gegner in andere Feinde, das räumt die Straße schneller frei.', 'Lassen Sie den Bos zuerst zuschlagen und handeln Sie in der Pause.'],
  },
  'streets-of-rage-genesis-1991': {
    howToPlay: ['Bewegen Sie die Figur mit dem Steuerkreuz seitwärts durch die Gassen.', 'Drücken Sie die Angriffstaste, halten Sie sie für einen langen Combo.', 'Sammeln Sie Rohre und Messer am Boden ein und werfen Sie Gegner.', 'Nutzen Sie die Spezialattacke, sobald mehrere Gegner Sie umringen.'],
    faq: [
      { question: 'Greifen zwei Spieler auf dem Genesis gleichzeitig an?', answer: 'Auf dem Genesis sind zwei Spieler möglich, beide greifen dann gleichzeitig an.' },
      { question: 'Wie teuer ist die Spezialattacke?', answer: 'Sie kostet einen kleinen Teil der Lebenskraft, bringt aber im Getümmel deutlich mehr Schaden.' },
      { question: 'Was ist das Ziel von Streets of Rage?', answer: 'Sie räumen jede Etage von Gegnern frei und besiegen anschließend den Bos am Ende.' },
    ],
    tips: ['Greifen Sie Gegner und werfen Sie sie in den Hintergrund.', 'Halten Sie Abstand, sobald der Bos seine Axt schwingt.', 'Nutzen Sie die Rohre, bevor sich die Gegnergruppe neu formiert.'],
  },
  'super-contra-nes-1988': {
    howToPlay: ['Bewegen Sie sich mit dem Steuerkreuz und springen Sie über Gruben.', 'Schießen Sie in die Richtung, in die die Figur gerade zeigt.', 'Sammeln Sie die Spread Gun, sie feuert in fünf Richtungen.', 'Bleiben Sie in der 3D-Etappe stehen, sonst trifft Sie der Vordergrund.'],
    faq: [
      { question: 'Wie viele Spieler unterstützt Super Contra?', answer: 'Zwei Spieler können gleichzeitig mitspielen, einer steuert Bill Rizer, der andere Lance Bean.' },
      { question: 'Wie oft lässt sich das Spiel fortsetzen?', answer: 'Die Zahl der Fortsetzungen ist begrenzt, deshalb zählt jeder Fehlschlag doppelt.' },
      { question: 'Was unterscheidet Spread Gun und Laser?', answer: 'Die Spread Gun schießt breit in fünf Richtungen, der Laser bündelt den Schuss zu einem engen Strahl.' },
    ],
    tips: ['Greifen Sie die Spread Gun sofort, sie räumt ganze Gruppen von Gegnern.', 'Springen Sie früh, späte Sprünge landen direkt im gegnerischen Feuer.', 'Beobachten Sie den Rhythmus des Boses, statt blind in ihn hineinzuschießen.'],
  },
  'super-luigi-land-snes': {
    howToPlay: ['Springen Sie mit dem Steuerkreuz über die Abgründe von Wunderland.', 'Nutzen Sie den höheren Sprung, um hohe Vorsprünge zu überwinden.', 'Durchsuchen Sie die Labyrinthe, es gibt geheime Ausgänge.', 'Sprechen Sie mit den Bewohnern der Dorfwelten, sie geben Hinweise.'],
    faq: [
      { question: 'Wie unterscheidet sich Luigi von Mario?', answer: 'Luigi springt höher und trägt einen Umhang, dafür ist er nicht so kräftig wie sein Bruder.' },
      { question: 'Was muss Luigi in diesem Spiel tun?', answer: 'Er durchläuft sechs Welten und befreit Prinzessin Daisy aus Tatangas Reich.' },
      { question: 'Lohnt sich das Zurücklaufen?', answer: 'Ja, versteckte Blöcke und Nebenwege enthalten Münzen und Extra-Leben.' },
    ],
    tips: ['Schweben Sie mit dem Sprung, das gibt Ihnen deutlich mehr Reichweite.', 'Nutzen Sie den Umhang für den Angriff von oben auf Gegner.', 'Reden Sie mit allen Figuren, manche verraten versteckte Wege.'],
  },
  'super-mario-64-n64-1996': {
    howToPlay: ['Steuern Sie Mario mit dem Analogstick durch die offenen Schlossräume.', 'Springen Sie in ein Bild hinein, um den Kurs dahinter zu betreten.', 'Sammeln Sie den Stern, indem Sie die Aufgabe des Kurses erledigen.', 'Nutzen Sie den langen Sprung und den Wandsprung für versteckte Wege.'],
    faq: [
      { question: 'Wie viele Power-Sterne gibt es in Super Mario 64?', answer: 'Insgesamt 120 Sterne verteilen sich auf die Kurse und die verborgenen Bereiche des Schlosses.' },
      { question: 'Wie öffnen Sie neue Bereiche?', answer: 'Mit genügend Sternen schaltet Mario Türen auf, die zuvor verschlossen waren.' },
      { question: 'Was brauchen Sie für die räumliche Perspektive?', answer: 'Ein Gamepad mit Analogstick, sonst treffen viele Sprünge und Stöße nicht genau.' },
    ],
    tips: ['Sammeln Sie zuerst die Sterne in den einfachen Kursen.', 'Schauen Sie sich die Wand vor dem Sprung in Ruhe an.', 'Spielen Sie den Kurs erneut, wenn der Stern knapp verfehlt wurde.'],
  },
  'super-mario-all-stars-snes-1993': {
    howToPlay: ['Laufen Sie mit dem Steuerkreuz und springen Sie mit der Sprungtaste.', 'Holen Sie sich den Super Pilz, damit Sie einen Treffer überstehen.', 'Öffnen Sie Fragezeichenblöcke von unten mit dem Kopf.', 'Zielen Sie am Ende des Kurses auf die Blumenvase.'],
    faq: [
      { question: 'Welche Spiele stecken in Super Mario All Stars?', answer: 'Die ersten vier Teile von Super Mario Bros. plus Donkey Kong, Yoshi\'s Island und Star World.' },
      { question: 'Gibt es im Spiel nur einen Spieler?', answer: 'Der Hauptteil wird von einer Person gespielt, eine gleichzeitige Zweier-Option gibt es nicht.' },
      { question: 'Was macht Star World anders?', answer: 'Die Level dort sind kürzer, aber deutlich schwerer und voller Stolperfallen.' },
    ],
    tips: ['Sammeln Sie früh Extra-Leben aus den unsichtbaren Blöcken.', 'Springen Sie Goombas auf den Kopf, das kostet keine Munition.', 'Behalten Sie die Münzen im Blick, ab hundert Stück gibt es etwas.'],
  },
  'super-mario-bros-nes-1985': {
    howToPlay: ['Laufen Sie mit dem Steuerkreuz nach rechts und springen Sie.', 'Halten Sie die Sprungtaste für einen schnellen Sprung.', 'Holen Sie den Super Pilz, um einen Treffer zu überstehen.', 'Werfen Sie Feuerbälle, sobald Sie die Blume gefunden haben.'],
    faq: [
      { question: 'Wie viele Welten hat Super Mario Bros?', answer: 'Acht Welten mit je vier Kursen, jeder endet in einer Burg mit Bowser.' },
      { question: 'Was passiert, wenn Sie die Axt treffen?', answer: 'Bowser fällt in die Lava, der Kurs endet und der nächste Abschnitt beginnt.' },
      { question: 'Wie verhindert man den Rückwärtslauf?', answer: 'Laufen Sie weiter nach rechts und drücken Sie an der rechten Wand gegen die Bildkante.' },
    ],
    tips: ['Springen Sie Goombas von oben an, sie verschwinden dann sofort.', 'Klettern Sie auf die Rohrleitungen, dort liegen oft Münzen bereit.', 'Lassen Sie sich nicht von Koopas treffen, sie werfen gerne Feuer.'],
  },
  'super-mario-bros-the-lost-levels-enhanced-snes-1993': {
    howToPlay: ['Laufen Sie mit den Pfeiltasten und springen Sie mit A.', 'Treffen Sie Goombas von oben, um sie zu besiegen.', 'Das Super-Blatt lässt Mario kurz fliegen und über Abgründe setzen.', 'Giftpilze verkleinern Mario sofort wieder.'],
    faq: [
      { question: 'Ist das die schwierigere Fassung von Super Mario Bros. 2?', answer: 'Ja, sie basiert auf der japanischen Diskusversion und erhöht den Anspruch mit zusätzlichen Leveln.' },
      { question: 'Was bringt das neue Gegenstück?', answer: 'Das Super-Blatt lässt Mario kurz fliegen, sodass breite Abgründe überflogen werden können.' },
      { question: 'Werden Mario und Luigi abwechselnd gespielt?', answer: 'Gespielt wird von einer Person, Mario oder Luigi wird zu Beginn gewählt.' },
    ],
    tips: ['Prüfen Sie jeden Block: Ein Pilz kann giftig sein.', 'Sammeln Sie Gegenstücke nur, wenn Sie den Weg danach kennen.', 'Versteckte Blöcke lohnen sich vor allem am Levelende.'],
  },
  'super-mario-kart-snes-1992': {
    howToPlay: ['Steuern Sie das Kart mit dem Steuerkreuz.', 'Drücken Sie R beim Kurven, um zu driften.', 'Fahren Sie über Item-Kisten, um Waffen zu erhalten.', 'Bleiben Sie drei Runden lang in der Spitzengruppe.'],
    faq: [
      { question: 'Wie viele Runden hat ein Rennen?', answer: 'Drei Runden pro Strecke, und die Platzierungen zählen für den Pokal des Grand Prix.' },
      { question: 'Worin unterscheiden sich die Fahrer?', answer: 'Jeder Charakter hat eigene Werte für Tempo, Beschleunigung und Handling.' },
      { question: 'Was bringt das Driften?', answer: 'Es hält das Tempo in Kurven hoch und lässt das Kart schneller aus der Kurve scheren.' },
    ],
    tips: ['Driften Sie vor der Kurve, nicht mitten darin.', 'Bananen sind im dichtesten Verkehr gefährlicher als Panzer.', 'Nehmen Sie früh eine rote Panzer, sie verfolgt den Gegner.'],
  },
  'super-mario-world-snes-1990': {
    howToPlay: ['Springen Sie Goombas auf den Kopf an.', 'Lassen Sie Yoshi Gegner fressen, er trägt Sie weiter.', 'Nutzen Sie die Kapuzen-Feder, um über Abgründe zu gleiten.', 'Drücken Sie Select, um die Weltkarte zu öffnen.'],
    faq: [
      { question: 'Was kann Yoshi für Sie tun?', answer: 'Er verschluckt Gegner und schleudert Farbschalen zurück, wenn er damit gefressen hat.' },
      { question: 'Was zeigt die Weltkarte?', answer: 'Sie zeigt den Fortschritt, die offenen Wege und die Zielmarkierungen der sieben Gebiete.' },
      { question: 'Wie viele Gebiete gibt es?', answer: 'Sieben Welten mit eigenen Zielen und einem Bowser-Kampf am Ende.' },
    ],
    tips: ['Die Kapuzen-Feder gleitet auch über Wasser.', 'Bouncing-Sprünge werfen die Angriffe der Koopa-Kinder zurück.', 'Schlüssellöcher öffnen eine zusätzliche Welt.'],
  },
  'taiko-no-tatsujin-taiko-web-html5-2011': {
    howToPlay: ['Schlagen Sie mit F oder J auf die Trommelfläche.', 'Treffen Sie den Trommelrand mit D oder K.', 'Reagieren Sie, sobald eine Note auf die Trefferzone kommt.', 'Mit Q oder ESC pausieren Sie die Partie.'],
    faq: [
      { question: 'Wie spielt man mit zwei Personen?', answer: 'Halten Sie STRG in der Schwierigkeitsauswahl, dann teilen sich zwei Spieler die Tasten.' },
      { question: 'Braucht man ein echtes Taiko-Schlagzeug?', answer: 'Nein, die Webfassung läuft mit Tastatur oder USB-Controller.' },
      { question: 'Wie wählt man den Song?', answer: 'Mit SHIFT und den Pfeiltasten wechseln Sie zwischen den Kategorien.' },
    ],
    tips: ['Autoplay starten Sie mit SHIFT in der Schwierigkeitsauswahl.', 'USB-Controller werden ebenfalls erkannt.', 'Bleiben Sie im Rhythmus, statt nur auf die Farbe zu achten.'],
  },
  'taiwan-mahjong-16-tile-html5': {
    howToPlay: ['Ziehen Sie reihum aus der Mauer, der Geber beginnt.', 'Tauschen Sie Blütensteine sofort gegen Steine der Totenmauer.', 'Rufen Sie Chow, Pong oder Kong, sobald ein Stein passt.', 'Beenden Sie die Runde, sobald Ihre Hand vollständig ist.'],
    faq: [
      { question: 'Wie viele Steine hält ein Spieler?', answer: 'Der Geber nimmt 17 Steine, alle übrigen Spieler 16 pro Runde.' },
      { question: 'Wie wird eine gewonnene Hand bewertet?', answer: 'Jede Besonderheit bringt Tai-Punkte, eine verdeckte Hand und der eigene Zug zählen extra.' },
      { question: 'Ist das ein Glücksspiel?', answer: 'Ja, die Steine werden aus der Mauer gezogen, der Zufall entscheidet also über die Hand; diese Seite nimmt kein Geld an.' },
    ],
    tips: ['Eine verdeckte Hand bringt Tai, offene Gruppen weniger.', 'Blütensteine passen zum Platz und bringen je einen Tai.', 'Hier zählen gesammelte Tai, nicht Mindest-Fan.'],
  },
  'tekken-3-ps1-1997': {
    howToPlay: ['Greifen Sie mit Schlägen und Tritten an.', 'Blocken Sie mit der Rücken-Taste.', 'Weichen Sie seitlich aus, um Angriffe zu umgehen.', 'Verkürzen Sie die Distanz für sichere Kombinationen.'],
    faq: [
      { question: 'Wie viele Kämpfer gibt es?', answer: 'Ein großer Kämpferpool mit Tier- und Roboterfiguren und eigenen Kampfstilen.' },
      { question: 'Wie gewinnt man eine Runde?', answer: 'Sie leeren die Lebensleiste des Gegners oder werfen ihn aus dem Ring.' },
      { question: 'Was ist auf der PlayStation anders als am Automaten?', answer: 'Der Stick steuert das Seitwärtsgehen, die Tasten bleiben wie am Arcade-Automaten.' },
    ],
    tips: ['Bleiben Sie in Schlagdistanz, dort treffen Sie häufiger.', 'Lernen Sie zwei Kombo, mehr bringt am Anfang nichts.', 'Bei wenig Leben kontert Ihr Gegenüber, statt zu drücken.'],
  },
  'tekken-ps1-1995': {
    howToPlay: ['Nutzen Sie vier Tasten für Fäuste und Füße.', 'Blocken Sie früh, bevor der Gegner trifft.', 'Weichen Sie seitlich aus und schlagen Sie zurück.', 'Beenden Sie den Kampf, sobald die Lebensleiste leer ist.'],
    faq: [
      { question: 'Was ist das Königsturnier?', answer: 'Die Turnierform, in der Sie gegen eine Reihe von Gegnern antreten, um den Titel zu gewinnen.' },
      { question: 'Was bedeuten die vier Tasten?', answer: 'Linke Faust, rechte Faust, linker Fuß und rechter Fuß, jeweils ein eigener Angriff.' },
      { question: 'Was bietet die PlayStation-Fassung?', answer: 'Der Titel erschien 1995 auf der PlayStation mit polygonaler 3D-Grafik.' },
    ],
    tips: ['Bleiben Sie in Schlagdistanz, Treffer zählen dort mehr.', 'Lernen Sie erst eine Kombo pro Kämpfer.', 'Nutzen Sie Würfe, wenn der Gegner blockt.'],
  },
  'tenchu-2-birth-of-the-stealth-assassins-ps1-2000': {
    howToPlay: ['Schleichen Sie mit dem Stick durch Schatten und Gänge.', 'Hängen Sie sich an Seilen und Mauern hoch.', 'Greifen Sie Feinde von hinten lautlos an.', 'Werden Sie entdeckt, kämpfen Sie oder verschwinden Sie.'],
    faq: [
      { question: 'Wie wird ein Auftrag bewertet?', answer: 'Ein Raster belohnt leise Angriffe und bestraft Lärm sowie offene Gefechte.' },
      { question: 'Gibt es zwei Wege durch die Geschichte?', answer: 'Ja, Rikimaru und Ayame spielen jeweils eigene Wege durch dieselbe Handlung.' },
      { question: 'Welche Hilfsmittel gibt es?', answer: 'Shuriken, Rauchbomben und Heiltränke, dazu der Greifhaken für die Höhe.' },
    ],
    tips: ['Ein Haken genügt oft, um einen Gegner lautlos zu erledigen.', 'Wurfanker und Rauchbomben sind endlich.', 'Bleiben Sie in Deckung, Wächter hören Laufgeräusche.'],
  },
  'tetris-dx-gb-1998': {
    howToPlay: ['Drehen Sie den fallenden Stein mit der Aktionstaste.', 'Schieben Sie den Stein mit dem Steuerkreuz nach links oder rechts.', 'Füllen Sie eine Reihe ganz, damit sie verschwindet und Punkte zählt.', 'Verhindern Sie, dass der Stapel bis zum oberen Rand wächst.'],
    faq: [
      { question: 'Kann man den Spielstand speichern?', answer: 'Ja, diese Fassung hat eine Speicherfunktion, der Fortschritt lässt sich also sichern und später fortsetzen.' },
      { question: 'Kann man Tetris DX allein spielen?', answer: 'Ja, das Spiel läuft im Einzelspiel, ein zweiter Spieler ist nicht vorgesehen.' },
      { question: 'Welche Modi gibt es im Tetris DX?', answer: 'Neben dem klassischen Stapeln gibt es weitere Modi, die andere Regeln und Ziele mitbringen.' },
    ],
    tips: ['Halten Sie den unteren Rand frei, sonst passt kein Stein mehr hinein.', 'Achten Sie auf die Höhe des Stapels, das Tempo steigt mit jedem Satz.', 'Speichern Sie nach jedem Lauf, denn die nächsten Stapel kommen schneller.'],
  },
  'the-killing-blade-arcade-1998': {
    howToPlay: ['Wählen Sie am Charakterbildschirm zwei Kämpfer für Ihr Team.', 'Greifen Sie mit Richtungseingaben und den Angriffs-Tasten an.', 'Wechseln Sie mit der Umschalttaste sofort zu Ihrem Partner.', 'Geben Sie den Super-Meter frei, wenn der Gegner einen Fehler macht.'],
    faq: [
      { question: 'Wie funktioniert der Charakterwechsel in diesem Kampfspiel?', answer: 'Die Umschalttaste tauscht Ihren Kämpfer sofort gegen den zweiten aus. Das verlängert Kombinationen und holt Sie aus Bedrohung heraus.' },
      { question: 'Sind zwei Personen an einem Gerät möglich?', answer: 'Ja, das Arcade-Format ist für zwei Spieler an einem Automaten ausgelegt.' },
      { question: 'Gibt es eine Waffe, die man gezielt einsetzen kann?', answer: 'Jeder Kämpfer bringt eine eigene Waffe mit, die ihn im Nahkampf stärker macht. Wählen Sie sie passend zum Gegner.' },
    ],
    tips: ['Nutzen Sie den Wechsel, um einen geglückten Angriff nicht zu verschwenden.', 'Spezialbewegungen verlangen eine Vierteldrehung oder eine geladene Richtung.', 'Bewahren Sie den Super-Meter für sichere Treffer und die Endgegner auf.'],
  },
  'the-king-of-fighters-2002-arcade-2002': {
    howToPlay: ['Stellen Sie ein Dreierteam aus Kämpfern früherer SNK-Spiele zusammen.', 'Treten Sie in drei Einzelrunden gegen das Team des Gegners an.', 'Bauen Sie die Power Gauge durch sichere Normalangriffe auf.', 'Starten Sie den Max Mode, um längere Kombinationen zu landen.'],
    faq: [
      { question: 'Wie unterscheidet sich der Max Mode von einem Super Special Move?', answer: 'Der Max Mode hält eine Zeit an und verlängert Kombinationen, ein Super Special Move trifft den Gegner sofort mit einem schweren Zug.' },
      { question: 'Warum gibt es in diesem Teil kein Hilfsfightersystem mehr?', answer: 'Der neunte Teil setzt stattdessen auf einen größeren Kader aus vielen früheren Titeln des Herstellers.' },
      { question: 'Wie viele Personen spielen an einem Automaten?', answer: 'Zwei Spieler teilen sich die Steuerung, jeder übernimmt einen Kämpfer des Teams.' },
    ],
    tips: ['Stechen Sie in der ersten Runde mit sicheren Normalangriffen nach.', 'Verlassen Sie sich nicht nur auf Abstand, der Max Mode schafft Raum.', 'Sparen Sie einen Super-Zug für den Moment, in dem der Gegner auffällt.'],
  },
  'the-king-of-fighters-97-arcade-1997': {
    howToPlay: ['Wählen Sie ein Team aus dem Kader oder stellen Sie eigenes zusammen.', 'Entscheiden Sie sich für Advanced oder Extra vor dem Kampf.', 'Setzen Sie Richtungen plus Tasten für Spezialbewegungen ein.', 'Sparen Sie die Power Gauge für Super Special Moves auf.'],
    faq: [
      { question: 'Worin unterscheiden sich Advanced und Extra?', answer: 'Advanced baut die Power Gauge schneller auf und erlaubt Dashes, Extra lädt sie klassisch auf und bietet Ausweichrollen.' },
      { question: 'Wie viele Kämpfer treten gegeneinander an?', answer: 'Drei gegen drei: Ihre Kämpfer treten nacheinander in Einzelrunden gegen die des Gegners an.' },
      { question: 'Wie fängt man als Anfänger mit Spezialbewegungen an?', answer: 'Lernen Sie zuerst zwei sichere Bewegungen je Kämpfer und setzen Sie diese ein, sobald der Gegner zu lange nachdenkt.' },
    ],
    tips: ['Setzen Sie früh leichte Treffer, um die Power Gauge zu füllen.', 'Blocken Sie früh und nutzen Sie die Lücke zum Kontern.', 'Wechseln Sie Ihren Kämpfer erst, wenn der aktuelle keine Optionen mehr hat.'],
  },
  'the-king-of-fighters-98-arcade-1998': {
    howToPlay: ['Greifen Sie im Traum-Modus ohne Vorgaben auf den Kader zu.', 'Bestimmen Sie Advanced oder Extra am Charakterbildschirm.', 'Kombinieren Sie Richtungen mit den Angriffstasten für Spezialzüge.', 'Speichern Sie Power-Vorräte in Advanced für spätere Kombinationen.'],
    faq: [
      { question: 'Was bedeutet der Dream-Match-Modus?', answer: 'Es gibt keine Vorgaben der Handlung, Sie dürfen jede Figur frei ins Team nehmen und sofort antreten.' },
      { question: 'Welcher Stil ist für Anfänger leichter?', answer: 'Extra mit klassischem Aufladen und Ausweichrollen gibt mehr Kontrolle über Tempo und Distanz.' },
      { question: 'Wie läuft ein Kampf ab?', answer: 'Drei Ihrer Kämpfer treten nacheinander in Einzelrunden gegen die drei des Gegners an.' },
    ],
    tips: ['Lernen Sie zwei Special Moves pro Kämpfer statt einer ganzen Liste.', 'Bleiben Sie in der Mitte, um Distanz und Raum zu kontrollieren.', 'Setzen Sie den Super-Zug erst ein, wenn ein Gegner feststeht.'],
  },
  'the-legend-of-sword-and-saber-arcade-2003': {
    howToPlay: ['Wählen Sie einen der vier Kampfkünstler für Ihr Abenteuer.', 'Schlagen Sie mit dem Joystick auf die Angreifer ein.', 'Lösen Sie Combos aus und nutzen Sie die Kraftleiste.', 'Spielen Sie zu zweit und landen Sie gemeinsame Angriffe.'],
    faq: [
      { question: 'Kann man The Gladiator zu zweit spielen?', answer: 'Ja, zwei Personen teilen sich die Steuerung und können gemeinsame Angriffe auslösen.' },
      { question: 'Was macht die Kraftleiste?', answer: 'Sie füllt sich mit Ihren Treffern und finanziert Superangriffe, die viele Gegner auf einmal treffen.' },
      { question: 'Warum nicht sofort Superangriffe einsetzen?', answer: 'Die Leiste ist schnell leer, deshalb lohnen sie sich eher bei Bosskämpfen oder in einer Gruppe von Gegnern.' },
    ],
    tips: ['Bleiben Sie in Bewegung, damit Feinde Sie nicht einkreisen.', 'Heben Sie Superangriffe für die Endgegner jeder Stufe auf.', 'Nutzen Sie die Unverwundbarkeit während eines Superangriffs zum Nachsetzen.'],
  },
  'the-legend-of-the-condor-heroes-ps1-2000': {
    howToPlay: ['Sprechen Sie mit den Figuren und sammeln Sie Hinweise.', 'Wählen Sie im Kampf die passende Haltung zum Gegner.', 'Verteilen Sie Qi auf Angriff und Verteidigung.', 'Bessern Sie Grundtechniken früh, starke Moves bleiben für Bosse.'],
    faq: [
      { question: 'Wie funktioniert der Kampf in diesem Rollenspiel?', answer: 'Der Zug wechselt sich ab, und die Art des Angriffs entscheidet gegen andere Angriffsarten, wenn die passende Technik greift.' },
      { question: 'Wofür wird Qi gebraucht?', answer: 'Qi ist die innere Kraft, die starke Spezialangriffe bezahlt und die Verteidigung während langer Kämpfe trägt.' },
      { question: 'Lässt sich der Fortschritt speichern?', answer: 'Das Original bietet Speicherplätze auf der PlayStation, in der Browserfassung hängt die Unterstützung von der jeweiligen Emulation ab.' },
    ],
    tips: ['Reden Sie mit jeder Figur, weil Nebenquests oft Hinweise geben.', 'Wählen Sie Ihre Kampfhaltung passend zum Gegner.', 'Sammeln Sie Heiltränke, bevor Sie einen langen Kampf beginnen.'],
  },
  'the-legend-of-zelda-majora-s-mask-n64-2000': {
    howToPlay: ['Lernen Sie Lieder auf der Okarina, um die Zeit zu steuern.', 'Sammeln Sie das Bombers Notizbuch für die Nebenquests der Bewohner.', 'Nutzen Sie Deku-, Goron- und Zora-Masken für neue Wege.', 'Eilen Sie zum Dungeon-Boss oder setzen Sie die Zeit zurück.'],
    faq: [
      { question: 'Wie funktioniert die Zeit in Majora\'s Mask?', answer: 'Ein Zyklus dauert drei Tage und wiederholt sich, wobei Masken, Lieder und wichtige Gegenstände erhalten bleiben.' },
      { question: 'Was bewirken die Masken?', answer: 'Jede Maske verändert Links Größe und Fähigkeiten, damit er neue Wege und Räume erreicht.' },
      { question: 'Was passiert, wenn die Zeit abläuft?', answer: 'Der Zyklus beginnt von vorn, nur die behaltenen Masken, Lieder und Gegenstände bleiben übrig.' },
    ],
    tips: ['Notizen und Lieder sind nicht verloren, sammeln Sie sie früh.', 'Setzen Sie die Zeit bewusst zurück, statt eine Nacht durchzuspielen.', 'Prüfen Sie vor dem Bosskampf die Fähigkeiten der gewählten Maske.'],
  },
  'the-legend-of-zelda-ocarina-of-time-n64-1998': {
    howToPlay: ['Fragen Sie die Bewohner von Kokiri-Wald und Hyrule-Feld nach Rat.', 'Nutzen Sie Z-Targeting, um Gegner aus der Distanz anzusteuern.', 'Lernen Sie Okarina-Lieder, die Wege öffnen und Gegner beeinflussen.', 'Setzen Sie die Medaillen ein, um die Ebenen zu wechseln.'],
    faq: [
      { question: 'Wie funktioniert das Z-Targeting?', answer: 'Beim Druck auf die Z-Taste richtet sich die Kamera auf den nächsten Gegner, was Angriffe aus der Distanz sicherer macht.' },
      { question: 'Wozu dient die Okarina von Zeit?', answer: 'Die Melodien öffnen Wege, verwandeln Gegner oder versetzen Sie an andere Orte.' },
      { question: 'Wie lange dauert ein Durchlauf?', answer: 'Ein Durchlauf ohne Abkürzungen dauert gut zwanzig Stunden, mit allen Dungeons und Sammlerstücken länger.' },
    ],
    tips: ['Erkunden Sie jede Gegend vollständig, bevor Sie weitergehen.', 'Blocken Sie früh und lernen Sie die Muster der Bosse.', 'Achten Sie im Kokiri-Wald auf jede Spur, sie führt zu sparen Werten.'],
  },
  'the-legend-of-zelda-the-minish-cap-gba-2004': {
    howToPlay: ['Setzen Sie die Minish Cap auf und verkleinern Sie sich.', 'Nutzen Sie Schwert und Schild gegen Angreifer im Kampf.', 'Schmelzen Sie Kinstones mit Figuren zu geheimen Wegen.', 'Lösen Sie Rätsel mit dem Gust Jar und dem Cane of Pacci.'],
    faq: [
      { question: 'Worum geht es in The Minish Cap?', answer: 'Link muss die zerstörte Picori-Klinge wiederherstellen und Vaatti aufhalten.' },
      { question: 'Warum ist die Minish Cap so wichtig?', answer: 'Nur in Miniaturgröße öffnen sich Wege, die in normaler Größe verschlossen bleiben.' },
      { question: 'Lohnen sich Kinstones ohne Kampf?', answer: 'Ja, sie verschmelzen mit Figuren im Ort und öffnen verborgene Nebengänge.' },
    ],
    tips: ['Erkunden Sie jeden Winkel von Hyrule Town, dort liegen viele Kinstones.', 'Bleiben Sie klein, wenn ein Weg in den Dungeons zu hoch liegt.', 'Sammeln Sie erst alle Kinstones, bevor Sie weitergehen.'],
  },
  'theme-hospital-dos-1997': {
    howToPlay: ['Beginnen Sie mit Empfang, Allgemeinarztpraxis und Apotheke.', 'Stellen Sie Ärzte, Pflegekräfte und einen Hausmeister ein.', 'Schicken Sie Patienten zuerst zur Diagnose, dann zur Behandlung.', 'Nutzen Sie die Pause, um Warteschlangen und Auslastung zu prüfen.'],
    faq: [
      { question: 'Läuft Theme Hospital ohne Installation?', answer: 'Ja, die Umsetzung startet direkt im Browser, ein Download ist nicht nötig.' },
      { question: 'Wie verdient das Krankenhaus seine Einnahmen?', answer: 'Über Diagnosen und Behandlungen fließen Einnahmen ein, Forschung schaltet bessere Therapien frei.' },
      { question: 'Was passiert bei zu vielen Patienten?', answer: 'Die Warteschlangen wachsen, Patienten werden unzufrieden und der Ruf sinkt.' },
    ],
    tips: ['Verlieren Sie keine Zutrittswege, sonst staut sich der Patientenfluss.', 'Forschung über Diagnosen starten, bevor die Epidemie kommt.', 'Putzen und Pflege nicht vergessen, beides kostet nur wenig.'],
  },
  'three-wonders-arcade-1991': {
    howToPlay: ['Wählen Sie am Automaten zwischen den drei Spielteilen.', 'Midnight Wanderers: reiten, springen und mit dem Wesen schießen.', 'Chariot: Blöcke schieben und Gegner ausweichen.', 'Don\'t Pull: das Schiff seitlich steuern und dabei feuern.'],
    faq: [
      { question: 'Welcher Teil eignet sich für den Einstieg?', answer: 'Chariot ist ruhiger und ohne Zeitdruck, die beiden Shooter verlangen Reflexe.' },
      { question: 'Besetzt die Arcade-Fassung zwei Plätze am Automaten?', answer: 'Ja, die Arcade-Fassung unterstützt zwei Spieler am selben Automaten.' },
      { question: 'Worum geht es in Don\'t Pull?', answer: 'Um einen senkrechten Shooter, in dem das Schiff nicht zurückgezogen werden darf.' },
    ],
    tips: ['Lernen Sie zuerst die Feindmuster eines Teils gründlich aus.', 'In Chariot zählt der Weg über die Blöcke, nicht die Geschwindigkeit.', 'Nutzen Sie die Power-ups, sobald ein Bosskampf bevorsteht.'],
  },
  'tom-and-jerry-in-house-trap-ps1-2000': {
    howToPlay: ['Steuern Sie Jerry mit dem Analog-Stick durch die Zimmer.', 'Sammeln Sie die Käsebrocken, bevor Sie weitergehen.', 'Lösen Sie Fallen aus, um Tom vorübergehend festzusetzen.', 'Wechseln Sie zu Nibbles oder Tuffy, wenn das Level es verlangt.'],
    faq: [
      { question: 'Gibt es in der PlayStation-Fassung einen zweiten Spieler?', answer: 'Nein, die PlayStation-Fassung ist ein Spiel für einen Spieler.' },
      { question: 'Wie stoppt man Tom?', answer: 'Mit Fallen aus der Umgebung, zum Beispiel einem Fallgewicht oder einer Feder.' },
      { question: 'Was lässt sich im Pausenmenü ändern?', answer: 'Ton, Bildschirmfüllung und Einstellungen der Steuerung lassen sich dort anpassen.' },
    ],
    tips: ['Beobachten Sie Tom, bevor Sie loslaufen, er folgt festen Wegen.', 'Nutzen Sie Kisten und Vasen als Werkzeug, nicht nur als Dekoration.', 'Sammeln Sie erst alle Käsebrocken, dann ist das Level geschafft.'],
  },
  'vice-city-html5-2002': {
    howToPlay: ['Nehmen Sie einen Wagen und fahren Sie mit den Pfeiltasten.', 'Erfüllen Sie die Aufträge der Karte, um Tommy voranzubringen.', 'Schalten Sie die Polizei mit dem Radioschalter ab.', 'Nutzen Sie Straßenzüge, um Verfolgern zu entkommen.'],
    faq: [
      { question: 'Braucht die Browser-Fassung eine Installation?', answer: 'Nein, die Dateien werden während des Spiels nachgeladen, ein Download entfällt.' },
      { question: 'Kann man vorhandene Speicherstände übernehmen?', answer: 'Ja, .b-Dateien von PC oder PlayStation 2 lassen sich hochladen.' },
      { question: 'Läuft das Spiel auch auf dem Handy?', answer: 'Ja, auf Mobilgeräten gibt es eingebaute Touch-Steuerungen.' },
    ],
    tips: ['Halten Sie die Handbremse bereit, das Heck schlingt sonst aus.', 'Speichern Sie regelmäßig, die Karte ist weitläufig.', 'Vermeiden Sie Polizeiautos, solange Sie kein Auftrag haben.'],
  },
  'warriors-of-fate-ii-arcade-1992': {
    howToPlay: ['Wählen Sie vor dem Start einen der fünf Generäle aus.', 'Greifen Sie mit dem Richtungsfeld an, der Angriffsknopf schlägt zu.', 'Springen Sie über Feinde, um sie von hinten zu treffen.', 'Sammeln Sie Essen und Waffenpower-ups vom Boden auf.'],
    faq: [
      { question: 'Kämpfen zwei Spieler am selben Automaten?', answer: 'Zwei Spieler teilen sich einen Automaten und können Angriffe kombinieren.' },
      { question: 'Was kosten die Spezialmoves?', answer: 'Sie verbrauchen einen Teil Ihrer Lebenskraft, deshalb sollten Sie sie sparsam einsetzen.' },
      { question: 'Wie viele Stufen hat das Spiel?', answer: 'Neun Stufen führen durch die Drei Königreiche bis zum Endgegner Cao Cao.' },
    ],
    tips: ['Lassen Sie Feinde erst zu Boden gehen, dann treffen Sie sie sicher.', 'Die Spezialmove nur einsetzen, wenn Sie umringt sind.', 'Essen früh einsammeln, bevor die nächste Welle anrückt.'],
  },
  'warriors-of-fate-ii-sanjiansheng-arcade-1993': {
    howToPlay: ['Wählen Sie einen der veränderten Kämpfer aus dem Startmenü.', 'Kämpfen Sie sich mit Richtungsfeld und Angriffsknopf vorwärts.', 'Nutzen Sie die Spezialbewegungen, um große Gruppen zu treffen.', 'Achten Sie auf die geänderten Gegner mit neuen Angriffen.'],
    faq: [
      { question: 'Ist das ein offizielles Capcom-Spiel?', answer: 'Nein, es ist eine inoffizielle chinesische Umbautenfassung von 1993.' },
      { question: 'Was unterscheidet diese Fassung vom Arcade-Original?', answer: 'Figuren, Namen und Teile der Gegner wurden verändert, der Aufbau blieb gleich.' },
      { question: 'Ist eine Zweispieler-Option vorhanden?', answer: 'Ja, zwei Spieler können sich einen Automaten teilen.' },
    ],
    tips: ['Rechnen Sie mit veränderten Angriffsmustern der Gegner.', 'Bleiben Sie auf der Plattform, statt in den Hintergrund zu laufen.', 'Nutzen Sie die Waffenpower-ups in den späteren Stufen.'],
  },
  'winning-eleven-4-ps1-1999': {
    howToPlay: ['Legen Sie im Menü einen Verein und eine Aufstellung fest.', 'Steuern Sie den Kicker mit dem Richtungsfeld.', 'Passen Sie mit der Pass-Taste und schießen Sie mit der Schusstaste.', 'Treten Sie in der Abwehr mit der Tackle-Taste zum Ball.'],
    faq: [
      { question: 'Wird die Partie am Stück oder in Wechsel gespielt?', answer: 'Nur einer am Stück, das Spiel ist für einen Spieler ausgelegt.' },
      { question: 'Welche Partienmodi gibt es?', answer: 'Je nach Modus gibt es Freundschafts-, Ligaspiele und einen Pokalwettbewerb.' },
      { question: 'Wirken Aufstellung und Taktik?', answer: 'Ja, Aufstellung und Auswechslungen beeinflussen Laufleistung und Zweikämpfe.' },
    ],
    tips: ['Halten Sie den Ball kurz und bauen Sie über Ein-Zwei-Pässe auf.', 'Späte Minuten hinten absichern, statt weiter zu attackieren.', 'Freistöße erst einstudieren, dann treffen sie zuverlässig.'],
  },
  'worms-armageddon-n64-1999': {
    howToPlay: ['Wählen Sie einen Wurm und steuern Sie ihn per Pfeiltasten.', 'Drücken Sie die Waffen-Auswahl für Bazooka, Granate oder Mine.', 'Stellen Sie Winkel und Stärke ein und zielen Sie per Mausklick.', 'Lösen Sie den Schuss aus, die Rückstoßzeit nutzen Sie zum Ausweichen.'],
    faq: [
      { question: 'Kann man Worms Armageddon online gegen Freunde spielen?', answer: 'Die Nintendo-64-Fassung ist ein Einzelspieler-Spiel, der Gegner wird vom Computer geführt, ein Online-Modus fehlt.' },
      { question: 'Wie räumt man den Gegner vom Feld?', answer: 'Alle Würmer des Gegners müssen sterben oder ins Wasser fallen, meist durch geschickte Artillerie und Geländekunst.' },
    ],
    tips: ['Bauen Sie Deckung zwischen sich und den Feind, das schützt vor Direktschüssen.', 'Zielen Sie auf die Beine des Gegners, dann rollt er ins Wasser.', 'Sparen Sie starke Waffen für die Schlussphase, dort zählt jeder Treffer.'],
  },
  'xian-jian-qi-xia-zhuan-gba-2001': {
    howToPlay: ['Steuern Sie Li Xiaoyao mit den Richtungstasten durchs Dorf.', 'Öffnen Sie Gespräche mit der Aktionstaste und sammeln Sie Hinweise.', 'Schlagen Sie mit der Kampftaste und weichen Sie Angriffen aus.', 'Besorgen Sie in Städten Waffen und Heilmittel, bevor Sie weiterziehen.'],
    faq: [
      { question: 'Ist diese GBA-Fassung ein Originaltitel?', answer: 'Nein, es ist eine inoffizielle Portierung des DOS-Ursprungstitels von 1995, ohne Lizenz des Herstellers.' },
      { question: 'Wie viele Kapitel umfasst der GBA-Port?', answer: 'Drei Kapitel, die zusammen die Geschichte des ersten Teils und seine Fortsetzung erzählen.' },
    ],
    tips: ['Reden Sie mit jedem Bewohner im Dorf, dort liegen oft die einzigen Hinweise.', 'Sparen Sie starke Techniken für die Endgeister, sonst reichen die Werte nicht.', 'Nutzen Sie die Pause-Taste, um lange Texte in Ruhe zu lesen.'],
  },
  'xiangqi-traveler-html5-2026': {
    howToPlay: ['Ziehen Sie eine Figur mit dem Cursor und setzen Sie sie auf ein Feld.', 'Lösen Sie Strategien aus, indem Sie den passenden Zug ausführen.', 'Würfeln Sie, um auf der Karte voranzukommen und Wege zu wählen.', 'Achten Sie auf die Energieanzeige, sie ist zugleich Ihre Lebensleiste.'],
    faq: [
      { question: 'Ist das Spiel ein reines Xiangqi?', answer: 'Nein, die Xiangqi-Regeln gelten, aber Strategien verändern Brett und Figuren, und der Verlauf läuft über eine Karte.' },
      { question: 'Kann man gegen den Computer spielen?', answer: 'Ja, fünf Schwierigkeitsgrade stehen bereit, der höchste spielt auf dem Niveau des berühmten Meisterzuges.' },
      { question: 'Was kostet das Spiel im Browser?', answer: 'Es läuft offline, ohne Werbung und ohne In-Game-Käufe.' },
    ],
    tips: ['Sparen Sie die Reue-Pille für die schwersten Stellungen auf.', 'Ordnen Sie Ihre Strategien nach Auslösezeitpunkt, das bringt Ketten.', 'Behalten Sie den General im Blick, ein verlorener General beendet alles.'],
  },
  'xuan-yuan-sword-dos-1990': {
    howToPlay: ['Bewegen Sie den Helden mit den Pfeiltasten über die Dorfkarte.', 'Sprechen Sie Bewohner an, um Aufträge und Gerüchte zu erhalten.', 'Wählen Sie im Kampf Angriff, Magie oder Gegenstand per Tastatur.', 'Nutzen Sie Gräber und Tempel, um Rätsel und Ausrüstung zu finden.'],
    faq: [
      { question: 'Wie läuft der Kampf ab?', answer: 'Er läuft rundenweise: Sie wählen Angriff, Magie oder Gegenstand, danach antwortet der Gegner mit seinem Zug.' },
      { question: 'Wo spielt sich das Spiel ab?', answer: 'Auf einer Weltkarte reisen Sie zwischen Dörfern, Höhlen und Tempelgräbern, in den Städten gibt es Händler und Heiler.' },
      { question: 'Wie entwickeln Sie den Helden weiter?', answer: 'Kämpfe bringen Erfahrung, und mit dem gewonnenen Gold kaufen Sie bessere Waffen und lernen neue Techniken.' },
    ],
    tips: ['Reden Sie mit allen Bewohnern eines Dorfes, bevor Sie weitergehen.', 'Kaufen Sie früh eine starke Waffe, statt sie im Kampf zu suchen.', 'Halten Sie Heiltränke zurück, in langen Höhlen fehlt der Nachschub.'],
  },
  'xuan-yuan-sword-ii-dos-1994': {
    howToPlay: ['Steuern Sie Hefu mit den Pfeiltasten über Karte und durch Höhlen.', 'Sprechen Sie im Startdorf alle Bewohner nach Aufträgen an.', 'Im Kampf wählen Sie Angriff, Magie oder Gegenstand per Tastatur.', 'In Höhlen lösen Sie Rätsel, die den Weg zum nächsten Bereich öffnen.'],
    faq: [
      { question: 'Was ist das Ziel der Geschichte?', answer: 'Hefu soll die Wiederauferstehung des Dämonenfürsten verhindern, der Weg führt durch die ganze Sage.' },
      { question: 'Wie viele Spieler werden benötigt?', answer: 'Das Spiel läuft im Einzelspiel am selben Bildschirm, einen Mehrspieler-Modus gibt es nicht.' },
      { question: 'Welche Magie bringt im Kampf am meisten?', answer: 'Gruppenzauber räumen mehrere Feinde auf, während Einzelzauber stärker treffen, aber nur wenig Mana kosten.' },
    ],
    tips: ['Sammeln Sie im Startdorf jedes Gerücht, dort liegen die ersten Aufträge.', 'Decken Sie sich in Städten mit Heilmitteln, Höhlen haben keinen Handel.', 'Beobachten Sie die Angriffsmuster der Bosse, statt sofort zu zaubern.'],
  },
  'yan-loong-story-flash-2008': {
    howToPlay: ['Bewegen Sie sich mit den Pfeiltasten durch die scrollende Stufe.', 'Springen und schlagen Sie mit Z, sobald Gegner in Reichweite sind.', 'Sammeln Sie rote Kugeln ein, sie erhöhen die Kraft Ihres Angriffs.', 'Nutzen Sie den Feuerdrachen für Gruppen und den Windwirbel zum Schutz.'],
    faq: [
      { question: 'Welche Taste benutzt man für Angriff und Sprung?', answer: 'Die Z-Taste springt und schlägt zugleich, die Pfeiltasten steuern die Bewegung durch die Stufe.' },
      { question: 'Was bringen die roten Kugeln?', answer: 'Sie steigern die Angriffskraft Ihrer Schwertschläge, je mehr Sie sammeln, desto höher fällt der Schaden.' },
      { question: 'Gibt es einen zweiten Spieler?', answer: 'Nein, das Spiel ist für eine Person gedacht, einen Mehrspieler-Modus gibt es nicht.' },
    ],
    tips: ['Bleiben Sie in Bewegung, stehende Kämpfer treffen deutlich leichter.', 'Ketten von Schlägen ohne Pause bringen die höchsten Punkte.', 'Nutzen Sie den Windwirbel, wenn viele Gegner gleichzeitig angreifen.'],
  },
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009': {
    howToPlay: ['Laufen Sie mit den Pfeiltasten und springen Sie mit Z.', 'Greifen Sie mit X an, halten Sie die Taste für eine längere Folge.', 'Sammeln Sie rote Kugeln für Leben und blaue für die Spezialanzeige.', 'Lösen Sie die Drachenverwandlung aus, sobald die Anzeige gefüllt ist.'],
    faq: [
      { question: 'Wie aktiviert man die Feuerdrachen-Verwandlung?', answer: 'Die Anzeige füllt sich durch blaue Kugeln, danach lösen Sie sie mit einem Tastendruck aus.' },
      { question: 'Wofür sind die roten Kugeln?', answer: 'Sie erhöhen die maximale Gesundheit, damit die Stufen später nicht so schnell enden.' },
      { question: 'Ist das ein Mehrspieler-Spiel?', answer: 'Nein, diese Fassung wird von einer Person gespielt, es gibt keinen Zwei-Spieler-Modus.' },
    ],
    tips: ['Bleiben Sie in Bewegung, das Schwingen des Gegners trifft sonst häufig.', 'Sparen Sie die Verwandlung für Notfälle, sie ist nicht dauerhaft verfügbar.', 'Sammeln Sie alle Kugeln ein, sie liegen oft knapp neben einer Kante.'],
  },
  'yanlong-chuanshuo-2-shuang-long-flash-2009': {
    howToPlay: ['Wechseln Sie per Taste zwischen den Brüdern, wenn Gegner wechseln.', 'Greifen Sie aus der Nähe an, jede Figur hat einen eigenen Kampfstil.', 'Setzen Sie Specialattacken ein, sie kosten Mana und treffen Gruppen.', 'Sammeln Sie Tränke und Mana-Kugeln direkt nach dem Kampf ein.'],
    faq: [
      { question: 'Steuern zwei Personen die beiden Brüder?', answer: 'Der Modus erlaubt zwei Personen an einer Tastatur, jede steuert einen der beiden Brüder.' },
      { question: 'Wofür brauchen Sie Mana?', answer: 'Für die starken Specialattacken, ohne Mana bleiben Ihnen nur die normalen Schläge.' },
      { question: 'Wie wächst die Punktzahl?', answer: 'Längere Ketten von Treffern erhöhen den Multiplikator, eine Unterbrechung setzt ihn zurück.' },
    ],
    tips: ['Wechseln Sie den Bruder, wenn der aktuelle gegen den Gegnertyp nicht kommt.', 'Sammeln Sie Mana-Kugeln vor jedem Bosskampf ein.', 'Unterbrechen Sie Ketten nicht, der Multiplikator zahlt sich aus.'],
  },
  'yanlong-chuanshuo-3-chifeng-flash-2010': {
    howToPlay: ['Laufen Sie mit den Pfeiltasten, springen Sie mit Oben oder Z.', 'Greifen Sie mit X an und verketten Sie Schläge zu einer Kombo.', 'Laden Sie X gedrückt, bis die Leiste für den Sonderangriff voll ist.', 'Wechseln Sie zwischen Feuer- und Windangriff, um Gegner zu stoppen.'],
    faq: [
      { question: 'Welche Tasten braucht das Spiel?', answer: 'Pfeiltasten bewegen und springen, X schlägt und lädt den Sonderangriff auf.' },
      { question: 'Wie viele Gegner kommen pro Abschnitt?', answer: 'Die Level sind in Wellen aufgebaut, später folgen größere Gruppen und Minibosse.' },
      { question: 'Wofür ist die Kraftanzeige da?', answer: 'Sie füllt sich beim Kämpfen und bezahlt den starken Angriff, der viele Gegner zugleich trifft.' },
    ],
    tips: ['Feuer kostet mehr Kraft als Wind: setzen Sie es bei Gruppen ein.', 'Bleiben Sie in Bewegung, damit Projektile Ihr Ziel verfehlen.', 'Sparen Sie die geladene Kraft für die Phasen mit vielen Gegnern.'],
  },
  'yanlong-chuanshuo-3-shuang-yan-flash-2009': {
    howToPlay: ['Bewegen und springen Sie mit den Pfeiltasten.', 'Schlagen Sie mit Z und halten Sie die Kombo über mehrere Schläge.', 'Setzen Sie X ein und verbrauchen Sie dafür Magiepunkte.', 'Sammeln Sie Power-ups für Leben, Magie und Angriffsstärke.'],
    faq: [
      { question: 'Warum gibt es zwei Helden?', answer: 'Feuerdrache und Eisdrache treffen Gegner mit verschiedenen Elementen, die nicht gleich gut abwehren.' },
      { question: 'Wofür werden die Magiepunkte gebraucht?', answer: 'Sie werden für die Fähigkeit auf X verbraucht, die viel Schaden macht oder den Bildschirm leert.' },
      { question: 'Kann man zu zweit gegen den Computer spielen?', answer: 'Nein, das Spiel läuft mit einer Person, auch wenn zwei Helden zur Wahl stehen.' },
    ],
    tips: ['Bleiben Sie in Bewegung, statt sich in eine Ecke drängen zu lassen.', 'Die Fähigkeit kostet Magiepunkte: sparen Sie sie für den Bosse.', 'Wechseln Sie das Element, wenn ein Gegner die Waffe nicht abwehrt.'],
  },
  'yie-ar-kung-fu-nes-1985': {
    howToPlay: ['Gehen Sie mit den Pfeiltasten nach links und rechts.', 'Springen Sie mit Oben, ducken Sie sich mit Unten.', 'Schlagen Sie mit der Angriffs-Taste, springen Sie für den Kombosprung.', 'Treffen Sie den Gegner, sobald er seine Aktion beendet.'],
    faq: [
      { question: 'Wie viele Gegner muss man besiegen?', answer: 'Elf nacheinander, vom ersten Anfänger bis zum letzten Meister der Reihe.' },
      { question: 'Kann man Yie Ar Kung-Fu zu zweit spielen?', answer: 'Ja, zwei Spieler teilen sich einen Bildschirm und übernehmen abwechselnd einen Kämpfer.' },
      { question: 'Läuft das Spiel im Browser?', answer: 'Die Famicom-Fassung wird im Browser nachgebildet, eine zusätzliche Konsole brauchen Sie nicht.' },
    ],
    tips: ['Halten Sie Abstand, bis der Gegner ausgehoben hat.', 'Treffen Sie in Kopf- und Körperhöhe, um die Deckung zu durchbrechen.', 'Die späteren Meister sind schneller: üben Sie erst die leichten Gegner.'],
  },
}
