import type { EditorialPostCopy, EditorialUiCopy } from '../types'

export const deEditorialPosts: Record<string, EditorialPostCopy> = {
  'how-to-play-roms-in-browser': {
    title: 'ROMs im Browser spielen: Steuerung, Spielstände und Kompatibilität',
    excerpt: 'Erfahre, wie Browser-Player für Retro-Spiele funktionieren, wie du Steuerung und Spielstände prüfst und was du vor einer langen Runde am Gerät kontrollieren solltest.',
    content: `Ein Browser-Player für Retro-Spiele kann ein kompatibles Spiel ausführen, ohne dass du einen separaten Desktop-Emulator installieren musst. Die Webseite liefert die Player-Oberfläche, doch das geladene Spiel folgt weiterhin den Steuerungen, dem Speichersystem und den Grenzen seiner ursprünglichen Plattform. Prüfe vor dem Start die genaue Spielversion, die Tastenbelegung und die Speicheroptionen, statt anzunehmen, dass sich jede Seite gleich verhält.

Dieser Leitfaden erklärt den Ablauf, ohne ROM-Downloads anzubieten. Nutze ausschließlich Spieldateien und Dienste, die du rechtmäßig verwenden darfst. Die Spielseiten von POKOPIE nennen den verfügbaren Browser-Einstieg und die Versionshinweise; sie lassen jedoch nicht jedes Originalzubehör, jeden Netzwerkdienst oder jede Konsolenfunktion in einem modernen Browser funktionieren.

## Genaues Spiel und Plattform wählen

Beginne mit der Detailseite des Spiels statt mit einem allgemeinen Player-Fenster. Lies die angegebene Plattform, das Erscheinungsjahr, die Sprache und die Versionshinweise. Ein Titel kann getrennte NES-, SNES-, Game Boy Advance-, Nintendo 64-, PlayStation- oder Arcade-Ausgaben mit unterschiedlichen Steuerungen, Leveln und Speichersystemen haben.

Verlass dich nicht auf einen vertrauten Namen, um die genaue Veröffentlichung zu erkennen. Paperboy auf dem Nintendo 64 ist nicht dieselbe Fassung wie das Arcade- oder NES-Spiel. Donkey Kong auf dem NES lässt einen Screen der vollständigen Arcade-Version weg. Eine Browser-Seite sollte die geladene Ausgabe beschreiben, statt Fakten aus allen Versionen zu vermischen.

Nutze die Plattform-Sammlungen von POKOPIE, um die Bibliothek einzugrenzen:

https://pokopie.com/de/nes-games

https://pokopie.com/de/snes-games

https://pokopie.com/de/gba-games

https://pokopie.com/de/n64-games

https://pokopie.com/de/ps1-games

## Player starten und Eingabefokus setzen

Wähle die sichtbare Play-Schaltfläche und warte, bis der Player fertig geladen hat. Manche Seiten haben eine Startschaltfläche auf der Detailseite und eine weitere im Player selbst. Erledige jeden sichtbaren Schritt einmal, statt wiederholt zu klicken, während die Spieldaten noch geladen werden.

Klicke in den Spielbereich, bevor du die Tastatur nutzt. Hat ein Suchfeld, die Adressleiste des Browsers oder die umgebende Seite den Fokus, steuern Pfeiltasten und Buchstaben womöglich die Seite statt des Spiels. Öffne das Steuerungsmenü des Players und ermittle Richtungen, Bestätigen, Abbrechen, Start, Select sowie eventuelle Schulter- oder Arcade-Credit-Tasten.

Die Tastenbelegung unterscheidet sich je nach Player und Plattform. Ein häufiges Beispiel auf manchen geprüften POKOPIE-Builds ist W/A/S/D für die Richtungen, K für die ursprüngliche A-Taste, J für B und Enter für Start, aber das ist kein universelles Layout. Kampfspiele, Nintendo-64-Spiele und browsereigene Puzzle-Spiele nutzen andere Belegungen.

## Steuerung vor einer langen Runde testen

Nutze ein Titelbildschirm oder einen sicheren Bereich am Anfang, um jeweils eine Aktion zu testen. Prüfe Bewegung, Haupttaste, Abbrechen und Pause. Bei einem Kampfspiel ermittle alle Angriffstasten. Bei einem Arcade-Spiel prüfe, ob es vor Start eine Credit-Eingabe braucht. Bei einem Nintendo-DS-Spiel verifiziere, wie der Player zwei Bildschirme darstellt und Touch-Eingaben anbietet.

Ist ein moderner Controller angeschlossen, prüfe den gewählten Controller-Port und die Zuweisung zu Spieler 1. Dass der Browser ein Gamepad erkennt, beweist nicht, dass der richtige Spieler oder jede Taste belegt ist. Teste Bewegung und eine Aktion, bevor du dich auf den Controller verlässt.

Touch-Steuerungen sind Player-spezifisch. Eine Handy-Overlay kann Tasten auslassen, die der Original-Controller braucht, und manche Spiele schränken die Nutzung auf dem Telefon ausdrücklich ein. Eine Sprachumschaltung der Website beseitigt keine Gerätebeschränkung des geladenen Players.

## Spielstände, Save States und Browserspeicher verstehen

Ein Spielstand im Spiel entsteht durch das eigene Menü des Spiels. Ein Save State erfasst den aktuellen Maschinenzustand des Emulators. Beides ist unterschiedlich, und das eine garantiert nicht, dass das andere verfügbar ist.

Erstelle nach einem kleinen Fortschritt einen Test-Spielstand mit der Methode, die die Seite anbietet. Lade ihn wiederher, bevor du dich auf eine lange Runde festlegst. Bietet der Player Export oder Download für Spielstanddaten an, sichere eine Kopie, bevor du Browserdaten löschst, Profile wechselst oder das Gerät wechselst.

Der Browserspeicher kann an die aktuelle Domain und das aktuelle Profil gebunden sein. Privates Surfen, Speicherbereinigung und Datenschutzeinstellungen des Browsers können Fortschritt löschen oder isolieren. Lösche nicht als erste Reaktion auf ein Ladeproblem die Website-Daten.

Lies den speziellen Leitfaden zum Speichern:

https://pokopie.com/de/guides/how-browser-game-saves-work

## Schwarze Bilder, fehlenden Ton und nicht reagierende Tasten beheben

Ein schwarzes Bild kann bedeuten, dass der Player noch lädt, auf Start wartet, an einem nicht unterstützten Gerät hängt oder eine Spielressource nicht laden kann. Warte den sichtbaren Ladeschritt ab und vergleiche dann mit einem kleineren Spiel, um festzustellen, ob das Problem einen Titel oder die gesamte Verbindung betrifft.

Bei fehlendem Ton interagiere zuerst mit dem Player. Moderne Browser können Audio bis zu einer Nutzergeste verzögern. Prüfe dann die Lautstärke des Players, den Stummschaltzustand des Browser-Tabs, die Systemausgabe und das verbundene Bluetooth-Gerät.

Bei nicht reagierenden Tasten klicke in den Player, öffne die Tastenbelegung erneut und stelle sicher, dass kein anderes Eingabefeld den Fokus hat. Lade erst neu, nachdem du Spielstände geschützt hast. Bleibt der Fehler bestehen, notiere die Spiel-URL, den Browser, das Gerät und die sichtbare Meldung.

Nutze den Troubleshooting-Leitfaden:

https://pokopie.com/de/blog/browser-game-black-screen-no-sound-controls-fix

## Wissen, welche Originalfunktionen eventuell nicht funktionieren

Browserspielen bildet Original-Hardware-Zubehör oder eingestellte Netzwerkdienste nicht automatisch nach. Der Pokéwalker von Pokémon HeartGold nutzte Infrarot-Kommunikation mit einer physischen Nintendo DS Game Card. Nintendo Wi-Fi Connection für Nintendo-DS-Software wurde 2014 eingestellt. Diese Funktionen sollten nicht als verfügbar beworben werden, nur weil das Hauptspiel startet.

Dieselbe Vorsicht gilt für Lightguns, Mikrofone, Link-Kabel, Speicherkarten, lokale Multiplayer-Anschlüsse und analoge Steuerungen. Die Detailseite sollte bekannte Einschränkungen nennen; teste andernfalls die benötigte Funktion, bevor du Zeit in das Spiel investierst.

## Schnelle Checkliste fürs Browserspiel

1. Bestätige Titel, Plattform, Sprache und Version des Spiels.
2. Öffne den Player und warte, bis das Laden abgeschlossen ist.
3. Fokussiere den Spielbereich und sieh dir die aktuelle Steuerung an.
4. Teste Bewegung, Aktionen, Start und Pause.
5. Prüfe gerätespezifische Funktionen wie Touch, analoge Eingabe oder zwei Bildschirme.
6. Erstelle einen kleinen Test-Spielstand und stelle ihn wieder her.
7. Behalte Export oder Backup, wenn der Player es anbietet.
8. Behandle originale Netzwerk- und Zubehörfunktionen als nicht unterstützt, solange sie nicht geprüft sind.

## Technische Referenzen

MDN erklärt, wie IndexedDB dauerhaften Browserspeicher für Webanwendungen bereitstellt:

https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API

Die Autoplay-Richtlinie von Chrome erklärt, warum Audio auf Nutzerinteraktion warten kann:

https://developer.chrome.com/blog/autoplay

EmulatorJS dokumentiert die Tastenbelegung für Player, die EmulatorJS verwenden:

https://emulatorjs.org/docs4devs/control-mapping/`,
  },
  'murdoku-beginner-solving-guide': {
    title: 'Murdoku lösen: Ein Leitfaden für Anfänger',
    excerpt: 'Lerne Murdoku an einem selbst gerechneten Beispiel: Kandidaten notieren, Zeilen und Spalten ausschließen, Hinweise neben Objekten lesen und den Alleingelassenen finden.',
    content: `Murdoku verlangt, einen Tatort zu rekonstruieren, nicht ein Raster mit Zahlen auszufüllen. Platziere jede Person nach den Hinweisen, so dass keine zwei Personen in derselben Zeile oder Spalte stehen. Wenn die Anordnung stimmt, ermittle die Person, die allein mit dem Opfer im selben Bereich war. Beginne mit einer sicheren Platzierung und nutze sie, um Möglichkeiten an anderer Stelle auszuschließen.

Dieser Leitfaden nutzt ein erfundenes Beispiel und keine Lösung eines offiziellen Falls. Die Originalregeln findest du in Manuel Garands druckbarem Courtroom-Rätsel. Die Definitionen folgen diesem Fall; lies immer die Legende des Rätsels, das du tatsächlich öffnest.

## Erst die Szene lesen, bevor du jemanden platzierst

Suche das Opfer, benannte Bereiche, Möbel und die Szenenlegende. Ein Bereich ist ein markierter Teil der Szene; er entspricht nicht zwangsläufig der ganzen Zeile oder Spalte. Ein Hinweis darüber, dass jemand in einem Raum war, beschränkt diese Person auf den Bereich, lässt aber mehrere mögliche Felder zu.

Gehe nicht davon aus, dass jedes Möbelfeld blockiert ist. Die Courtroom-Legende unterscheidet betretbare Flächen, darunter Stühle und Teppich, von Objekten, die nicht besetzt werden können, etwa Tische und Pflanzen. Sieh in die Legende der aktuellen Szene, statt eine pauschale Regel auf alle Objekte anzuwenden.

## Ein erfundenes Ausschlussbeispiel durchgehen

Stell dir eine erfundene Szene mit fünf mal fünf Feldern vor. Casey hat zwei Kandidaten: Zeile 2, Spalte 2 und Zeile 2, Spalte 5. Ein eindeutiger Hinweis setzt Rin auf Zeile 4, Spalte 2. Rin belegt Spalte 2, also kann Casey diese Spalte nicht nutzen und muss auf Zeile 2, Spalte 5 stehen.

Nori hat die Kandidaten Zeile 1, Spalte 5 und Zeile 1, Spalte 3. Casey belegt nun Spalte 5, damit bleibt Nori auf Zeile 1, Spalte 3. Owens Kandidaten sind Zeile 1, Spalte 4 und Zeile 3, Spalte 4. Da Nori Zeile 1 belegt, muss Owen auf Zeile 3, Spalte 4 stehen. Ein bestätigter Hinweis hat eine Kette aus drei Schlüssen erzeugt.

Nur in diesem Beispiel liegt das Opfer auf Zeile 5, Spalte 1, und der Studio-Bereich umfasst die unteren beiden Zeilen. Rin auf Zeile 4, Spalte 2 ist die einzige weitere Person in diesem Bereich: Casey, Nori und Owen stehen alle in den oberen drei Zeilen. Rin ist also der Täter des Beispiels. Prüfe, ob alle fünf Personen einschließlich des Opfers in verschiedenen Zeilen und Spalten stehen, bevor du die Schlussfolgerung akzeptierst.

Diese Namen, Kandidaten und das Studio-Layout sind frei erfunden und keine geheime Lösung eines veröffentlichten Rätsels. Wäre Rins Ausgangsposition nur eine vorläufige Notiz, wären auch die späteren Platzierungen vorläufig. Die Schlussfolgerungskette braucht einen bestätigten Ausgangspunkt.

## Notizen von bestätigten Positionen trennen

Notiere alle Felder, die eine Person besetzen könnte, bis die Hinweise nur eines übrig lassen. In der Desktop-Einbettung, die zuvor auf POKOPIE geprüft wurde, setzt ein kurzer Klick eine Notiz und ein Gedrückthalten bestätigt eine Platzierung, nachdem du eine Person ausgewählt hast. Folge dem Tutorial des aktuellen Spiels, wenn die Steuerung abweicht, und nutze Undo, um eine versehentliche Aktion rückgängig zu machen.

Frage vor der Bestätigung eines Feldes: Erfüllt es den Hinweis der Person, liegt es in einer freien Zeile und Spalte, und erlaubt die Legende, dort zu stehen? Ein Feld, das nur eine dieser Prüfungen besteht, bleibt eine Notiz.

## Neben als neben verstehen, ohne Diagonalen hinzuzufügen

In den offiziellen Courtroom-Regeln bedeutet neben unmittelbar links, rechts, oben oder unten von einem Objekt, innerhalb desselben Bereichs. Ein diagonales Feld zählt nicht. Auch ein Feld jenseits einer Bereichsgrenze zählt nicht, nur weil es das Objekt berührt.

Für eine Pflanze neben einer Grenze liste zuerst die orthogonalen Nachbarfelder auf. Entferne alle außerhalb des relevanten Bereichs, alle durch die Legende blockierten und alle in belegten Zeilen oder Spalten. So verbindest du den Raumhinweis mit der globalen Platzierungsregel.

## Den Täter nach der Prüfung der Anordnung bestimmen

Die letzte Frage betrifft den Bereich des Opfers. Finde die eine Person, die diesen Bereich mit dem Opfer und mit niemandem sonst teilt. Wähle nicht einfach die nächstgelegene Person im Raster und stoppe nicht nach einem verdächtig wirkenden Hinweis. Prüfe jede Platzierung erneut, bevor du deine Schlussfolgerung abschickst.

Wenn du festhängst, kehre zur letzten bestätigten Tatsache zurück und sieh dir die Notizen an, die davon abhingen. Häufige Fehler sind, eine Notiz für eine Tatsache zu halten, zwei Personen in einer Spalte zuzulassen, Diagonalen als neben zu zählen oder eine Bereichsgrenze zu übersehen.

## Einen Fall öffnen und die Geräteunterstützung prüfen

Die Detailseite von POKOPIE enthält eine Schnellstart-Karte und den Einstieg zum Spielen im Browser. Die Einbettung ist für Desktop-Nutzung ausgewiesen. Verweigert sie ein Telefon, nutze stattdessen den Link zur offiziellen Seite auf der Detailseite, statt wiederholt die Website-Sprache zu wechseln.

Spiele Murdoku und lies die Steuerung:

https://pokopie.com/de/games/murdoku-html5-2026

## Quellen und weiterführende Links

Offizielles Courtroom-Rätsel mit Regellegende:

https://murdoku.com/pdf/the-courtroom-bw.pdf

Murdoku von Manuel Garand mit kostenlosen Online- und druckbaren Fällen:

https://murdoku.com/?lang=en`,
  },
  'browser-game-black-screen-no-sound-controls-fix': {
    title: 'Browserspiel funktioniert nicht? Schwarze Bilder, Ton und Steuerung beheben',
    excerpt: 'Behebe Probleme mit Browserspielen Schritt für Schritt: Ladevorgang von eingefrorenem Bild unterscheiden, Ton zurückholen, Tastaturfokus setzen und Spielstände schützen.',
    content: `Wenn ein Browserspiel nicht mehr reagiert, kläre zuerst, was ausfällt: die Seite, der Player, der Ladevorgang des Spiels, der Ton oder die Eingabe. Beginne mit umkehrbaren Prüfungen. Ein zu frühes Neuladen oder Löschen der Website-Daten kann Fortschritt vernichten und die Diagnose erschweren.

Das ist eine Fehlerbehebungs-Sequenz und keine Behauptung, dass jeder Browser oder jedes Spiel getestet wurde. Die früheren Pokémon-Emerald-Browser-Prüfungen von POKOPIE erreichten die Einführung mit Desktop-Tastatur und Touch-Eingabe am Mobilgerät; dieses begrenzte Ergebnis belegt keine Unterstützung für jeden Titel, Controller oder Mehrspielermodus.

## Ein schwarzes Bild ist nicht immer ein abgestürztes Spiel

Prüfe, ob du den Player überhaupt gestartet hast. Manche Einträge zeigen Play Now auf der Detailseite und eine weitere Startsteuerung im eingebetteten Player. Erledige diese sichtbaren Schritte einmal und achte dann auf eine Fortschrittsanzeige oder einen Spiel-Titelbildschirm.

Überträgt der Player noch Spieldaten, lass ihn damit fertig werden, bevor du wiederholt Start drückst. Eine korrekt geladene Detailseite beweist nur, dass die Seite erreichbar ist; das eingebettete Spiel kann von einem anderen Host oder einem größeren Download abhängen. Vergleiche mit einem anderen kleinen Titel, um zu klären, ob der Fehler ein Spiel oder die gesamte Verbindung betrifft.

Sagt die geladene Seite ausdrücklich, dass das Gerät nicht unterstützt wird, höre auf, denselben eingebetteten Build erneut zu versuchen. Die Detailseite von Murdoku bietet zum Beispiel einen Link zur offiziellen Seite für Telefonbesucher, wenn der ursprüngliche Einbettungseinstieg nur für Desktop gilt. Ein funktionierender Browser auf dem Telefon hebt die Gerätebeschränkung eines Players nicht auf.

## Das Spiel läuft, aber es gibt keinen Ton

Klicke oder tippe auf die Start- oder Spielsteuerung des Spiels. Chromes Autoplay-Richtlinie kann Audio aussetzen, bis der Nutzer mit der Seite interagiert. Prüfe dann die Lautstärke des Players, den Stummschaltzustand des Tabs und die gewählte Ausgabe deines Geräts. Bluetooth-Kopfhörer können den Ton dorthin leiten, wo du ihn nicht erwartest.

Verschwindet der Ton, nachdem ein Tab im Hintergrund war, hole den Tab in den Vordergrund und nutze die Fortsetzen-Steuerung des Spiels oder Players, falls vorhanden. Ändere keine experimentellen Browser-Flags, um Autoplay zu erzwingen. Eine bewusste Interaktion und normale Toneinstellungen sind die richtigen ersten Prüfungen.

## Tastatursteuerung tut nichts oder scrollt die Seite

Klicke in den Player, bevor du Tasten drückst. Hat ein Suchfeld oder die Adressleiste des Browsers den Fokus, kann derselbe Tastendruck Text eingeben oder die umgebende Seite scrollen, statt das Spiel zu erreichen. Öffne das Steuerungsmenü des Players und lies die Belegung für die tatsächliche Spielplattform.

Im zuvor geprüften Pokémon-Emerald-Build waren W/A/S/D die Richtungen, K war A, J war B und Enter war Start. Das sind Beispielbelegungen für diesen Build, kein universelles POKOPIE-Layout. Ein Kampfspiel, ein N64-Spiel oder ein browsereigenes Puzzle-Spiel kann andere Steuerungen nutzen.

Teste bei Touch-Steuerung eine Menübewegung und eine Bestätigung, bevor du eine lange Runde beginnst. Wird ein kurzer Tipp nicht registriert, versuche es mit kurzem Gedrückthalten. Gehe nicht davon aus, dass die Sprache der Website-Oberfläche auch die Sprache im Spiel ändert.

## Ein Controller verbindet sich, aber der falsche Spieler bewegt sich

Öffne die Eingabeeinstellungen und prüfe den gewählten Spieler oder Controller-Port. Dass der Browser ein Gamepad sieht, garantiert nicht, dass es Spieler 1 zugewiesen ist oder Spieler 2 eine eigene Belegung hat. Teste die Bewegung und eine Aktion jedes Spielers getrennt, bevor du beide zusammen testest.

Trenne das Gerät und verbinde es neu, wenn der Player keine Erkennung anbietet, und öffne danach erneut sein Eingabemenü. Die Schritte zur Einrichtung stehen im Controller-Leitfaden. Diese Prüfungen können einem Spiel, das nur Mehrspielermodus auf demselben Gerät bietet, keine Netzwerkunterstützung geben.

## Erst neu laden, wenn dein Fortschritt geschützt ist

Nutze den Speicherbefehl des Spiels oder die Speicher- bzw. Exportfunktion des Players, wenn verfügbar. Prüfe, was gespeichert wurde: ein Spielstand im Spiel und ein Save State des Emulators sind unterschiedlich. Lies den Speicher-Leitfaden, bevor du den Speicher löschst, das Browserprofil wechselst oder eine private Sitzung öffnest.

Lässt sich das Problem nach einem normalen Neuladen reproduzieren, notiere die genaue Spiel-URL, das Gerät, die Browserversion, die sichtbare Meldung und die letzte Aktion vor dem Fehler. Diese Angaben sind nützlicher als die Meldung, die Website funktioniere nicht. Vermeide, alle Browserdaten als ersten Schritt zu löschen.

## Nützliche POKOPIE-Seiten

Tastatur- und Controller-Einrichtung:

https://pokopie.com/de/guides/retro-game-controller-guide

Save States, Spielstände und Browserspeicher:

https://pokopie.com/de/guides/how-browser-game-saves-work

Build-spezifische Hinweise zur Eingabe von Pokémon Emerald:

https://pokopie.com/de/games/pokemon-emerald-gba-2004

## Technische Quellen

Chromes Erklärung zu Autoplay und Nutzerinteraktion:

https://developer.chrome.com/blog/autoplay

EmulatorJS-Dokumentation zur Tastenbelegung, relevant für Player, die diesen Emulator tatsächlich verwenden:

https://emulatorjs.org/docs4devs/control-mapping/`,
  },
  'two-player-browser-retro-games-guide': {
    title: 'Zwei-Spieler-Retro-Spiele im Browser: Guide für lokalen Koop-Modus',
    excerpt: 'Wähle ein Zwei-Spieler-Retro-Spiel, prüfe beide Tastenbelegungen und unterscheide Koop am selben Gerät vom Online-Spiel, bevor du eine Browser-Runde startest.',
    content: `Wenn zwei Personen einen Computer teilen, prüfe zuerst, ob das Originalspiel einen gleichzeitigen Zwei-Spieler-Modus bietet und der geladene Browser-Player zwei Eingabesätze bereitstellt. Ein Katalogeintrag mit dem Hinweis zwei Spieler ist kein Beleg für Online-Mehrspielermodus, und ein angeschlossenes Gamepad ist kein Beleg dafür, dass Spieler 2 beigetreten ist.

Dieser Leitfaden trennt Funktionen des Originalspiels von Prüfungen des Browser-Players. Er liefert keinen vollständigen Koop-Durchlauf und verspricht kein Remote-Mehrspiel. Nutze den kurzen Eingabetest unten, bevor du dich auf eine lange Runde festlegst.

## Koop auf einem Gerät, abwechselnde Züge und Online-Spiel

Koop auf einem Gerät bedeutet, dass beide Personen an einem Computer spielen, mit getrennten Tastaturbelegungen oder Controllern. Spiele mit abwechselnden Zügen unterstützen ebenfalls zwei Spieler, aber nur einer ist jeweils aktiv. Online-Mehrspielermodus braucht eine separate Netzwerkfunktion, etwa einen Raum oder einen unterstützten Netplay-Dienst; er folgt nicht automatisch daraus, dass das Originalspiel zwei Controller unterstützt.

Entscheide vor dem Stöbern, welches Erlebnis du willst. Für ein gemeinsames Laptop sind klar getrennte Tastaturbelegungen nützlich. Für verschiedene Haushalte prüfe, ob es eine ausdrückliche Raum- oder Netzwerk-Spielfunktion und entsprechende Anweisungen gibt, statt zu versuchen, ein rein lokales Spiel über einen zweiten Tab beizutreten.

## Contra: prüfe die genaue Version und das Zwei-Spieler-Menü

Contra ist ein nützlicher Startpunkt für eine Action-Session am gemeinsamen Bildschirm, aber bestimme den NES-Eintrag, statt anzunehmen, eine Arcade-Version habe dieselben Menüs und Steuerungen. Öffne den Titelbildschirm, wähle den Zwei-Spieler-Modus, wenn vorhanden, und prüfe, ob beide Spielerplätze reagieren, bevor du weiterspielst.

Eine Desktop-Chrome-Prüfung am 15. Oktober 2026 erreichte den eingebetteten Player dieses Eintrags und seine Tastaturhilfe für Spieler 1: W/A/S/D für Richtungen, J für B, K für A, Shift für Select/Coin und Enter für Start. Die Prüfung belegte keine unabhängige Eingabe für Spieler 2. Betrachte sie als Start- und Steuerungsprüfung, nicht als verifizierten Koop-Durchlauf oder Zusage einer zweiten Tastaturbelegung.

Halte beide Figuren sichtbar und koordiniere die Bewegung, während das Bild weiterläuft. Teste vor einem ernsthaften Durchlauf Sprung und Angriff für jeden Spieler einzeln und zusammen. Tritt eine Figur nie bei, prüfe die Start- und Aktionsbelegung von Spieler 2, statt wiederholt die Steuerung von Spieler 1 zu drücken.

Öffne den NES-Contra-Eintrag:

https://pokopie.com/de/games/contra-nes-1988

## Yan Loong Legend 2: wähle The Double Dragon

Creetors offizielle Sammlung bezeichnet The Double Dragon als die Serienversion, die den Zwei-Spieler-Modus einführte. Ersetze sie nicht durch das erste Kapitel oder 2nd Impact, nur weil die Namen ähnlich klingen. Die Version ist wichtiger als das grobe Serienlabel.

Dies ist lokales Koop-Spiel. Prüfe die Anweisungen des geladenen Builds für Bewegung, Angriff und Sprung beider Spieler. Tastaturbelegungen und das Verhalten der Wrapper können abweichen, deshalb erfindet dieser Leitfaden keine Belegung für Spieler 2 und bewirbt keinen Online-Raum, der nicht geprüft wurde.

Öffne The Double Dragon:

https://pokopie.com/de/games/yanlong-chuanshuo-2-shuang-long-flash-2009

## Vor dem Spielen einen kurzen Eingabetest durchführen

Lies zuerst den Steuerungsbildschirm des Spiels oder das Eingabemenü des Players. Ermittle Spieler 1 und Spieler 2 samt ihrer Start- oder Beitrittstasten. Bestätige, welche Menüoption ein gleichzeitiges Spiel startet und nicht einen Modus mit abwechselnden Zügen.

Lass dann Spieler 1 sich bewegen und eine Aktion ausführen, während Spieler 2 nichts tut. Mach danach den Test umgekehrt. Bewegt eine Eingabe beide Figuren, prüfe die Portzuweisungen und überlappenden Belegungen. Reagiert nur eine Figur, prüfe, ob die zweite Figur tatsächlich beigetreten ist.

Bewege danach beide Figuren und führe Aktionen gemeinsam aus. Manche Tastaturen können bestimmte Kombinationen gehaltener Tasten nicht registrieren. Versagen die Steuerungen nur, wenn beide Personen mehrere Tasten drücken, probiere eine andere Belegung oder getrennt gemappte Gamepads, sofern der geladene Player sie unterstützt. Erwarte nicht, dass ein Browserwechsel nicht unterstützte Eingabegeräte hinzufügt.

## Was ein erfolgreicher Test zeigt und was nicht

Zwei unabhängig reagierende Figuren zeigen den grundlegenden Eingabepfad auf einem Gerät für diesen Build und dieses Setup. Sie beweisen nicht, dass spätere Level, Spielstände, jeder Controller oder ein anderes Gerät sich genauso verhalten. Ein Titelbildschirm mit einer Zwei-Spieler-Option ist schwächerer Beleg als zwei reagierende Figuren.

Prüfe für Telefone ausdrücklich die Zwei-Spieler-Touch-Unterstützung. Ein Touch-Overlay für eine Person ist nicht automatisch ein praktischer Weg für zwei Personen am selben Bildschirm. Das Spielen am Desktop mit klar getrennten Steuerungen ist die unkompliziertere Einrichtung, die du zuerst untersuchen solltest.

## Quellen und weiterführende Hilfe

Konamis offizielle Serienseite unterscheidet die Arcade-, NES- und Famicom-Einträge:

https://www.konami.com/games/50th/ac/contra/asia/en/

Creetors offizielle Sammlung beschreibt The Double Dragon und seinen Zwei-Spieler-Modus:

https://store.steampowered.com/app/2615380/12/

EmulatorJS dokumentiert getrennte Spielerbelegungen; das gilt nur, wenn der geladene Player EmulatorJS nutzt:

https://emulatorjs.org/docs4devs/control-mapping/

Lies den Controller-Setup-Guide:

https://pokopie.com/de/guides/retro-game-controller-guide

Wenn Ton oder Steuerung vor dem Beitritt von Spieler 2 ausfallen:

https://pokopie.com/de/blog/browser-game-black-screen-no-sound-controls-fix`,
  },
  'best-contra-games-to-play-online': {
    title: 'Beste Contra-Spiele online spielen: NES, SNES und Genesis',
    excerpt: 'Vergleiche Contra auf dem NES, Super Contra, Contra III und Contra: Hard Corps und wähle das passende Browserspiel nach Schwierigkeit, Plattform und Spielstil.',
    content: `Welches Contra-Spiel du zuerst spielen solltest, hängt von der Art der Runde ab. NES Contra ist der klarste Einstieg in die Serie. Super Contra behält das 8-Bit-Format bei, ändert aber Level und Herausforderung. Contra III: The Alien Wars ist die schnellere 16-Bit-Wahl, während Contra: Hard Corps verzweigte Wege und ein anderes Sega-Genesis-Gefühl bietet.

Dieser Vergleich deckt die Versionen ab, die derzeit von POKOPIE verlinkt sind. Browser-Verfügbarkeit, Tastenbelegung und Zwei-Spieler-Unterstützung können sich mit dem geladenen Player ändern, öffne also jede Spielseite und teste die aktuelle Steuerung, bevor du einen ernsthaften Durchlauf startest.

## Beginne mit NES Contra für die klassische Formel

Die NES-Version ist der einfachste Ort, um den grundlegenden Contra-Loop zu verstehen: durch seitwärts scrollende und Rückenansicht-Level bewegen, gegnerisches Feuer vermeiden, Waffen-Upgrades einsammeln und die Position wiederkehrender Gefahren lernen. Sie bleibt anspruchsvoll, aber ihre Struktur macht es leichter zu erkennen, warum ein Durchlauf gescheitert ist.

Öffne die geprüfte NES-Contra-Seite:

https://pokopie.com/de/games/contra-nes-1988

Nutze diese Version, wenn du den wiedererkennbarsten Startpunkt, einen kürzeren Weg in die Serie und eine Seite mit eigener Steuerungsübersicht, Versionskontext und Hinweisen zur Browser-Fehlerbehebung willst. Bestätige vor der Wahl des Zwei-Spieler-Modus, dass der aktuelle Player getrennte Eingaben für beide Spieler bereitstellt; dass das Originalspiel zwei Personen unterstützt, garantiert nicht, dass jedes Browser-Setup das tut.

## Wähle Super Contra für eine weitere NES-Herausforderung

Super Contra ist ein eigener NES-Eintrag, kein Schwierigkeitsgrad im ersten Spiel. Es behält den Run-and-Gun-Fokus, ändert aber Level, gegnerische Muster und Abschnitte in der Draufsicht. Wer Bewegung und Waffenpickups des ersten Spiels kennt, kann es als nächsten 8-Bit-Schritt nutzen.

Öffne Super Contra:

https://pokopie.com/de/games/super-contra-nes-1988

Prüfe Titelbildschirm und Player-Belegung, bevor du einen Guide für NES Contra anwendest. Ähnliche Namen bedeuten nicht, dass Levelaufbau, Bosse oder sichere Positionen austauschbar sind.

## Wähle Contra III für schnellere SNES-Action

Contra III: The Alien Wars ist die 16-Bit-Option dieser Gruppe. Sie steigert die visuelle Intensität und nutzt Mechaniken, die zum Controller des Super Nintendo gehören, deshalb verdient die Browser-Belegung vor dem Spiel Aufmerksamkeit. Prüfe jede Aktionstaste, Start und jede Schultertastenfunktion, die der aktuelle Player zeigt.

Öffne Contra III:

https://pokopie.com/de/games/contra-iii-the-alien-wars-snes-1992

Wähle es, wenn du eine aggressivere Darstellung willst und ein dichteres Steuerlayout lernen möchtest. Scrollt die Seite, wenn du eine Richtung drückst, klicke erneut in den Player und öffne das Steuerungsmenü neu.

## Probiere Contra: Hard Corps für verzweigte Genesis-Wege

Contra: Hard Corps ist die Sega-Genesis-Wahl. Seine spielbaren Figuren und Wegentscheidungen machen es weniger geeignet als direkten Ersatz für das NES-Original, aber interessanter, wenn du wiederholte Durchläufe mit unterschiedlichen Wegen willst.

Öffne Contra: Hard Corps:

https://pokopie.com/de/games/contra-hard-corps-genesis-1994

Nutze die Genesis-Sammlung, um es mit anderen Browser-Spielen derselben Controller-Familie zu vergleichen:

https://pokopie.com/de/sega-genesis-games

## Welches Contra-Spiel solltest du zuerst spielen?

Wähle NES Contra, wenn du neu bei der Serie bist oder den direktesten Einstieg willst. Wechsle zu Super Contra, wenn du ein weiteres 8-Bit-Spiel mit anderem Levelwissen willst. Wähle Contra III für 16-Bit-Tempo und ein dichteres Steuerlayout. Nimm Hard Corps, wenn Figuren und verzweigte Wege wichtiger sind als das Nachbild des NES-Originals.

Welche Version du auch wählst, führe zuerst einen kurzen Eingabetest durch. Bestätige Bewegung, Sprung, Feuer, Start und Pause. Wenn du mit einer anderen Person spielen willst, teste jeden Spieler einzeln und drücke danach mehrere Eingaben gleichzeitig; manche Tastaturkombinationen werden nicht zuverlässig registriert.

## Quellen und weiterführende Guides

Konamis offizielle Contra-Jubiläumsseite unterscheidet die frühen Arcade-, Famicom- und NES-Veröffentlichungen:

https://www.konami.com/games/50th/ac/contra/asia/en/

Lies den Guide für Mehrspielermodus auf einem Gerät:

https://pokopie.com/de/blog/two-player-browser-retro-games-guide

Prüfe Tastatur, Controller und Speichern, bevor du eine längere Runde spielst:

https://pokopie.com/de/blog/how-to-play-roms-in-browser`,
  },
  'geometry-dash-advance-controls-levels-practice-guide': {
    title: 'Geometry Dash Advance: Steuerung, Level und Übungsmodus',
    excerpt: 'Erfahre, wie du die GBA-Steuerung prüfst, den Übungsmodus startest, versionsabhängige Level verstehst und Geometry Dash Advance im Browser troubleshootst.',
    content: `Geometry Dash Advance ist eine von der Community entwickelte Game-Boy-Advance-Demake von AleFunky. Im Browser ist der wichtigste erste Schritt nicht, eine universelle Taste auswendig zu lernen, sondern die aktuelle Player-Steuerung zu öffnen und herauszufinden, welche Tastatur- oder Controller-Eingabe der GBA-Aktionstaste, Start und Select entspricht.

Das Projekt hat stabile und Nightly-Releases, während ein eingebetteter Browser-Player einen anderen Build laden kann. Level-Verfügbarkeit, Custom Content, Endless Mode und visuelle Effekte müssen daher in der Version geprüft werden, die du tatsächlich öffnest.

## Öffne die geprüfte Geometry Dash Advance Seite

Nutze die dedizierte Spielseite statt eines allgemeinen Emulator-Fensters. Sie enthält den Browser-Einstieg, Versionsvorbehalte, Schnellstart-Hinweise und Links zum Entwickler-Repository.

https://pokopie.com/de/games/geometry-dash-advance-gba-2025

Klicke in den Player, bevor du Tasten drückst. Scrollt die Seite oder reagiert der Browser statt des Spiels, liegt der Fokus außerhalb des Players. Öffne die Player-Steuerung neu und teste die belegte Aktions-Eingabe, Start und Select in einem Menü, bevor du dich für ein schwieriges Level entscheidest.

## Verstehe die wesentlichen Steuerungen

Geometry Dash Advance nutzt wenige Aktionen, doch die Tasten der physischen Tastatur liefert der Browser-Player, nicht das Spielprojekt. Die Aktions-Eingabe übernimmt die Haupt-Timing-Interaktion. Start öffnet oder pausiert relevante Menüs, und Select wird in der Übungsmodus-Sequenz der Release Notes des Entwicklers genutzt.

Überkopiere keine Steuerliste aus einem anderen Emulator, ohne die aktuelle Belegung zu prüfen. Ein Controller kann auch erkannt, aber dem falschen Port zugewiesen sein. Teste einen Sprung oder eine Menüaktion, bevor du dich darauf verlässt.

## Vorsichtig in den Übungsmodus wechseln

Die Release Notes des Entwicklers beschreiben den Übungsmodus so: Drücke Start, um den Pause-Bildschirm zu öffnen, und drücke dann Select. Diese Sequenz ist versionsspezifisch. Wenn Select nichts tut, prüfe zuerst seine Browser-Belegung und bestätige dann, dass der geladene Build und das aktuelle Level den Übungsmodus anbieten.

Nutze den Übungsmodus, um ein schwieriges Level in kurze Timing-Abschnitte zu teilen. Wiederhole eine Hindernissequenz, bis das Sprungtiming stimmig ist, und mache dann weiter. Ein abgeschlossener Übungsdurchgang ist nützlich, um eine Route zu lernen, sollte aber nicht mit dem Abschluss des normalen Levels verwechselt werden.

## Prüfe, welche Level und Funktionen enthalten sind

Das Entwickler-Repository beschreibt Hauptlevel, Custom Level, Icon-Anpassung, einen Musiktest und den Endless Mode über die Releases des Projekts. Der genaue Browser-Build enthält möglicherweise nicht jeden Punkt des neuesten Releases.

Prüfe die Menüs im Spiel für die verbindliche Antwort zum aktuellen Build. Verweist ein Guide auf ein Level oder einen Modus, den du nicht findest, vergleiche die angezeigte Version mit den Release Notes der stabilen und der Nightly-Version, statt anzunehmen, der Player sei defekt.

Entwickler-Repository:

https://github.com/AleFunky/geometry_dash_advance

Release-Verlauf:

https://github.com/AleFunky/geometry_dash_advance/releases

## Timing verbessern, ohne Eingabeverzögerung hinzuzufügen

Halte den Player fokussiert und wechsle während eines Durchlaufs nicht ständig die Tabs. Schließe unnötige schwere Seiten, wenn die Animation ungleichmäßig wird. Nutzt du Bluetooth-Audio, bewerte Sprünge am visuellen Signal, wenn der Ton verzögert klingt; Audio-Latenz kann einen korrekten visuellen Rhythmus spät wirken lassen.

Vollbild kann Ablenkungen reduzieren, ermittle aber zuerst den Ausgang-Shortcut und prüfe die Steuerung außerhalb des Vollbilds. Wird eine Eingabe nur ignoriert, während mehrere Tasten gehalten werden, teste eine einfachere Tastaturkombination oder einen gemappten Controller.

## Häufige Browserprobleme beheben

Bleibt der Player schwarz, warte, bis die Spieldaten geladen sind, und erledige jeden sichtbaren Startschritt einmal. Gibt es keinen Ton, interagiere mit dem Player und prüfe den Stummschaltzustand des Tabs. Scrollen Tasten die Seite, klicke in den Spielbereich und prüfe den Fokus. Lösche nicht als ersten Fix den Browserspeicher, weil das lokal gespeicherten Fortschritt entfernen kann.

Nutze die vollständige Browser-Fehlerbehebungssequenz:

https://pokopie.com/de/blog/browser-game-black-screen-no-sound-controls-fix

Lies zum Verhalten von Spielständen bei GBA und im Browser:

https://pokopie.com/de/guides/how-browser-game-saves-work

## Schnelle Checkliste

1. Öffne die Detailseite von Geometry Dash Advance.
2. Fokussiere den Player und sieh dir die aktuelle GBA-Belegung an.
3. Teste die Aktionstaste, Start und Select.
4. Bestätige, welcher Build, welche Level und welche Modi vorhanden sind.
5. Nutze Start und dann Select für den Übungsmodus, sofern unterstützt.
6. Lerne jeweils eine kurze Hindernissequenz.
7. Schütze im Browser gespeicherten Fortschritt, bevor du Website-Daten löschst.

Geometry Dash Advance ist ein unabhängiges Fan-Projekt und keine offizielle RobTop-Games-Veröffentlichung. Nutze das Entwickler-Repository für projektspezifische Angaben und die Menüs des geladenen Spiels für die im Browser-Build verfügbaren Funktionen.`,
  },
}

export const deEditorialUi: EditorialUiCopy = {
  promoEyebrow: 'Hier starten',
  promoTitle: 'ROMs im Browser spielen',
  promoDescription:
    'Prüfe Spielversionen, Steuerung, Spielstände, Browserspeicher und Kompatibilität, bevor du eine lange Retro-Spielrunde beginnst.',
  promoCta: 'Browser-ROM-Guide lesen',
}
