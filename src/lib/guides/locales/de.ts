import type { Guide, GuidesUiCopy } from '#/lib/guides/types'

export const deGuides: Record<string, Guide> = {
  'browser-retro-gaming-guide': {
    title: 'Retro-Gaming im Browser: In wenigen Minuten losspielen',
    description: 'Starte mit Retro-Spielen im Browser. Wähle die passende Plattform, entscheide dich zwischen Tastatur und Gamepad und erfahre, wie du den Spielstand sicherst.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['NES ist eine Familie von 8-Bit-Heimkonsolen; das SNES wechselte auf ein 16-Bit-Design.', 'Die Game Boy Advance kam 2001 auf den Markt und ist auf kurze, mobile Spielrunden ausgelegt.', 'Die Browser-Unterstützung hängt vom eingebetteten Player und vom jeweiligen Spiel ab, die Kompatibilität kann also von Titel zu Titel abweichen.'],
    faqs: [
      { question: 'Muss ich einen Emulator herunterladen?', answer: 'Nein. Unterstützte Titel öffnen sich direkt im Browser. Player, Steuerung und unterstützte Geräte können je nach Spiel unterschiedlich ausfallen.' },
      { question: 'Welche Plattform eignet sich am besten für eine kurze Runde?', answer: 'NES, Arcade und viele GBA-Spiele lassen sich meist schnell starten; größere PS1- und N64-Spiele profitieren oft von einem Controller und mehr Zeit.' },
    ],
    sources: [
      { label: 'Nintendo-Geschichte', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'Game Boy Advance Geschichte', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
    ],
    sections: [
      { heading: 'Die richtige Plattform wählen', paragraphs: ['Beginne mit NES, SNES, Game Boy Advance oder Arcade-Spielen, wenn du nur eine kurze Runde spielen willst. PlayStation 1- und Nintendo 64-Spiele brauchen meist etwas mehr Ladezeit und funktionieren am besten bei einer stabilen Verbindung.', 'Nutze die Plattform-Sammlungen, um Steuerung, Spieldauer und Stil der verfügbaren Spiele zu vergleichen, bevor du einen Titel öffnest.'] },
      { heading: 'Das Browserspiel zuverlässig machen', paragraphs: ['Verwende eine aktuelle Version von Chrome, Edge, Safari oder Firefox. Schließe nicht genutzte Tabs, wenn ein Spiel mehr Speicher braucht, und lass den Player-Tab sichtbar, während das Spiel startet.', 'Ein Bluetooth- oder USB-Gamepad ist bei Action-Spielen hilfreich. Für Puzzle-, Karten- und rundenbasierte Spiele reicht die Tastatur meist aus.'] },
      { heading: 'Spielstand speichern', paragraphs: ['Viele Player bringen ein eigenes Speichermenü mit mit. Speichere, bevor du die Seite verlässt, und lösche keine Website-Daten, wenn deine Browser-Spielstände erhalten bleiben sollen.'] },
    ],
    links: [{ label: 'NES-Spiele ansehen', href: '/$locale/nes-games' }, { label: 'GBA-Spiele ansehen', href: '/$locale/gba-games' }, { label: 'Controller-Guide lesen', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'retro-game-controller-guide': {
    title: 'Retro-Gamepad-Guide für das Spielen im Browser',
    description: 'Wähle Tastatur-, Touch- oder Gamepad-Steuerung für Retro-Spiele im Browser. Erfahre, wann Analogsticks und Schultertasten helfen und was bei Ausfällen zu prüfen ist.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['NES- und Game-Boy-Layouts brauchen ein Steuerkreuz und eine kleine Anzahl an Tasten.', 'Das SNES ergänzt X, Y, L und R, wodurch ein physischer Controller nützlicher wird.', 'PlayStation- und N64-Spiele setzen stärker auf analoge Bewegung und profitieren von einem Gamepad.'],
    faqs: [
      { question: 'Warum reagiert mein Controller nicht?', answer: 'Klicke zuerst in den Spiel-Player, verbinde den Controller neu und prüfe das Steuerungsmenü des Players. Browser erkennen einen Controller meist zuverlässiger, wenn er vor dem Spielstart verbunden ist.' },
      { question: 'Ist ein Controller erforderlich?', answer: 'Nein. Viele Spiele funktionieren mit der Tastatur, aber Controller sind angenehmer bei Spielen mit Schultertasten, analoger Bewegung oder schneller Richtungssteuerung.' },
    ],
    sources: [{ label: 'Nintendo-Controller-Geschichte', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' }],
    sections: [
      { heading: 'Tastatur- und Touch-Steuerung', paragraphs: ['Tastatursteuerung ist praktisch für kurze Runden. Nutze ein volles Layout, wenn ein Spiel Schultertasten oder mehrere gleichzeitige Eingaben verlangt. Auf dem Mobilgerät funktioniert Touch-Steuerung am besten bei ruhigeren Spielen und in Menüs.', 'Öffne vor einer schwierigen Runde das Player-Menü und prüfe das Tastenlayout. Kleine Unterschiede zwischen den Plattformen können ändern, welche Taste auf Start, Select oder eine Schultertaste abbildet.'] },
      { heading: 'Ein Gamepad auswählen', paragraphs: ['Ein Standard-XInput- oder Bluetooth-Controller deckt die meisten modernen Browser ab. Ein Steuerkreuz ist meist angenehmer als ein Analogstick bei NES-, SNES- und Game-Boy-Titeln.', 'Bevorzug eine kabelgebundene Verbindung, wenn es auf Verzögerung ankommt. Verbinde den Controller, bevor du den Player öffnest, damit der Browser ihn zuverlässig erkennt.'] },
      { heading: 'Eingaben troubleshooten', paragraphs: ['Wenn keine Taste reagiert, klicke zuerst in den Player, prüfe die Berechtigungsabfrage des Browsers und verbinde den Controller neu. Teste ein zweites Spiel, um herauszufinden, ob das Problem plattformspezifisch ist.'] },
    ],
    links: [{ label: 'SNES-Spiele spielen', href: '/$locale/snes-games' }, { label: 'Arcade-Spiele spielen', href: '/$locale/arcade-games' }, { label: 'Erfahre, wie das Spielen im Browser funktioniert', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'nes-vs-snes-games': {
    title: 'NES oder SNES: Welche klassische Bibliothek passt zu dir?',
    description: 'Vergleiche NES- und SNES-Spiele nach Steuerung, Optik und Spieldauer. Finde heraus, welche Bibliothek zu kurzen Herausforderungen oder längeren Abenteuern passt.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Nintendo führte das Super Famicom 1990 in Japan ein; der Name SNES folgte in anderen Märkten.', 'SNES-Game-Paks konnten wie der Super FX zusätzliche Chips enthalten, die in ausgewählten Titeln Polygoneffekte ermöglichten.', 'Die beiden Bibliotheken unterscheiden sich in Steuerung, audiovisualer Leistungsfähigkeit und typischer Größe der Spiele.'],
    faqs: [
      { question: 'Sind SNES-Spiele immer länger als NES-Spiele?', answer: 'Nicht immer. Beide Systeme haben kurze Arcade-Spiele und längere Abenteuer, allerdings enthält die SNES-Bibliothek mehr Titel, die auf zusätzliche Steuertasten und einen größeren audiovisualen Umfang ausgelegt sind.' },
      { question: 'Funktioniert derselbe Controller für beide?', answer: 'Ja. Ein modernes Gamepad kann die Steuerung für beide belegen, aber SNES-Spiele nutzen meist mehr Gesicht- und Schultertasten als NES-Spiele.' },
    ],
    sources: [{ label: 'Nintendo Super Nintendo Geschichte', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Super-Nintendo/Super-Nintendo-627040.html' }],
    sections: [
      { heading: 'Was NES besonders macht', paragraphs: ['NES-Spiele setzen auf einfache Steuerung, gut lesbare Ziele und kompakte Level. Sie sind eine starke Wahl, wenn du eine kurze Runde im Browser spielen willst oder jemanden an das 8-Bit-Design heranführst.', 'Das kleinere Tastenlayout macht das Spielen mit der Tastatur einfach, auch wenn Platformer weiterhin von einem Gamepad profitieren.'] },
      { heading: 'Wann SNES die bessere Wahl ist', paragraphs: ['Das SNES bringt reichere Farben, detaillierteren Sound und Spiele, die auf vier Gesichtstasten und Schultertasten ausgelegt sind. Seine Bibliothek eignet sich gut für längere Runden und kooperative Klassiker.', 'Wähle SNES, wenn du mehr Erkundung, tiefere Kampfsysteme oder eine größere Auswahl an Rollenspielen und Rennspielen möchtest.'] },
      { heading: 'Eine einfache Entscheidung', paragraphs: ['Starte mit NES für kurze, konzentrierte Herausforderungen. Wechsle zu SNES, wenn du größere Welten oder komplexere Steuerung willst. Beide Sammlungen lassen sich bequem nach Genre und Titel durchsuchen.'] },
    ],
    links: [{ label: 'NES-Spiele entdecken', href: '/$locale/nes-games' }, { label: 'SNES-Spiele entdecken', href: '/$locale/snes-games' }, { label: 'Andere Plattformen vergleichen', href: '/$locale/guides/retro-platform-comparison' }],
  },
  'retro-platform-comparison': {
    title: 'Retro-Plattform-Vergleich: NES, GBA, PS1 und N64',
    description: 'Vergleiche NES, SNES, GBA, PS1 und N64 für das Spielen im Browser. Steuerung, Spieldauer und Gerätekompatibilität helfen dir bei der Wahl deines nächsten Spiels.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Die Game Boy Advance startete 2001 als Nintendos Handheld-System der nächsten Generation.', 'Die ursprüngliche PlayStation erschien am 3. Dezember 1994 in Japan und nutzte Software auf CD-ROM.', 'Die Nintendo 64 ist eine cartridge-basierte 3D-Plattform, deren Analogstick in vielen Spielen zentral ist.'],
    faqs: [
      { question: 'Welche Plattform lässt sich am einfachsten mit der Tastatur spielen?', answer: 'NES- und GBA-Spiele nutzen meist weniger gleichzeitige Eingaben. N64- und viele PlayStation-Spiele sind mit einem Controller angenehmer, weil analoge Bewegung und zusätzliche Tasten dazukommen.' },
      { question: 'Bestimmt die Plattform die Browserkompatibilität?', answer: 'Nicht allein. Die Kompatibilität hängt vom jeweiligen Titel und vom eingebetteten Player ab, also prüfe jede Spielseite, bevor du davon ausgehst, dass sich eine Plattform immer gleich verhält.' },
    ],
    sources: [
      { label: 'Game Boy Advance Geschichte', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
      { label: 'PlayStation Geschichte 1994', href: 'https://www.playstation.com/en-us/playstation-history/1994-ps-one/' },
    ],
    sections: [
      { heading: 'NES und SNES', paragraphs: ['NES eignet sich am besten für knappe 8-Bit-Action und Arcade-Herausforderungen. Das SNES ergänzt mehr Tasten, reichere audiovisualen Gestaltung und längere Abenteuer.'] },
      { heading: 'Game Boy Advance', paragraphs: ['Die GBA ist ein vielseitiger Mittelweg: handliche Runden, starke Platformer und eine große Rollenspiel-Bibliothek. Ihre Spiele lassen sich am Handy oder Laptop leicht anfangen.'] },
      { heading: 'PlayStation 1 und Nintendo 64', paragraphs: ['PS1 und N64 bieten größere 3D-Welten und anspruchsvollere Steuerung. Sie eignen sich besser für das Spielen am Desktop, mit stabiler Verbindung und Controller. Prüfe die Kompatibilitätsseite, wenn ein Titel besondere Behandlung braucht.'] },
    ],
    links: [{ label: 'GBA-Spiele ansehen', href: '/$locale/gba-games' }, { label: 'PS1-Spiele ansehen', href: '/$locale/ps1-games' }, { label: 'N64-Spiele ansehen', href: '/$locale/n64-games' }],
  },
  'game-boy-browser-guide': {
    title: 'Game-Boy-Spiele im Browser: Ein praktischer Leitfaden',
    seoTitle: 'Game-Boy-Spiele online im Browser spielen: Ein praktischer Leitfaden',
    description: 'Game-Boy- und Game-Boy-Color-Klassiker im Browser spielen. Erfahre, was die beiden Handhelds verändert haben, wie die Steuerung liegt und wie du vor langen Abenteuern sicherst.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'Der Game Boy startete 1989 mit einem 160 x 144 Pixel großen Display, das ausschließlich vier Graustufen darstellte.',
      'Der Game Boy Color erschien 1998 mit Farbe und Hintergrundbeleuchtung, behielt aber dieselben acht Tasten.',
      'Der Game Boy Color spielt die Cartridges des Original-Game-Boy, deshalb funktionieren beide Bibliotheken über dieselbe Tastenanordnung.',
    ],
    faqs: [
      { question: 'Muss ich für Game-Boy-Spiele im Browser einen Emulator installieren?', answer: 'Nein. Die unterstützten Titel öffnen sich auf ihrer eigenen Spielseite in einem aktuellen Browser. Es gibt nichts zu installieren und kein Konto, das du vor dem Start anlegen müsstest.' },
      { question: 'Stehen die Original-Game-Boy-Spiele und die Game-Boy-Color-Spiele in derselben Liste?', answer: 'Ja. Die Game-Boy-Sammlung führt beide Bibliotheken nebeneinander, weil das Farbgerät die alten Cartridges abspielt und beide Geräte dieselben Tasten nutzen.' },
      { question: 'Läuft ein Game-Boy-Spiel auf dem Handy?', answer: 'Viele tun es. Kleiner Bildschirm und wenige Tasten passen gut zum Touchscreen, manche Titel erwarten aber Tastatur oder Gamepad. Lies deshalb den Gerätehinweis auf der Spielseite, bevor du startest.' },
      { question: 'Kann ich in einem Game-Boy-Spiel meinen Fortschritt speichern?', answer: 'Das hängt vom Titel ab. Manche speichern von selbst, andere behalten nur die laufende Sitzung, und der Browser-Player bietet manchmal einen zusätzlichen Schnellspeicher an. Teste Speichern und Laden, bevor du ein langes Abenteuer beginnst.' },
    ],
    sources: [
      { label: 'Nintendo-Hardwaregeschichte', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
    ],
    sections: [
      { heading: 'Was die beiden Handhelds wirklich verändert haben', paragraphs: ['Das Original von 1989 war bewusst karg gestaltet: ein 160 x 144 Pixel großes Dot-Matrix-Display, vier Graustufen und Spiele, die nichts weiter verlangten als ein Steuerkreuz und zwei Tasten. Diese Sparsamkeit ist der Grund, warum in der Bibliothek kleine Rätsel neben mehrwöchigen Rollenspielen liegen.', 'Der Game Boy Color von 1998 behielt Bauform und die acht Tasten und veränderte stattdessen das Bild. Farbe und ein beleuchtetes Display halfen bei Platformern und Monsterkämpfen, und jede Cartridge des Original-Game-Boy lief darauf weiter.'] },
      { heading: 'Ein Game-Boy-Spiel im Browser spielen', paragraphs: ['Öffne ein Spiel aus der Game-Boy-Sammlung und der Player startet direkt auf der Seite. Es gibt keinen Emulator zum Herunterladen, keinen Installer und kein Konto, und für die Game-Boy-Color-Titel derselben Liste gilt das Gleiche.', 'Wichtiger als die Hardware ist das Tastenlayout. Steuerkreuz sowie A- und B-Taste bilden das gesamte Vokabular der meisten dieser Spiele, deshalb fühlt sich eine Tastatur oder ein Gamepad mit echtem Steuerkreuz von Anfang an richtig an. Beginne mit einem kurzen Rätsel oder einem Platformer, so merkst du sofort, ob die Zuordnung zu dir passt.'] },
      { heading: 'Das erste Spiel wählen und die Spielzeit einplanen', paragraphs: ['Tetris DX eignet sich als kurzer Einstieg: Die Regeln sind in Sekunden erfasst und eine Runde endet schnell, damit lässt sich prüfen, ob Rotation und Fallen auf deinem Setup gut funktionieren.', 'Pokémon Gold ist die gegensätzliche Wahl. Das Rollenspiel hat eine lange Reise vor dir, deshalb lohnt es sich, Speichern und Laden zu testen, bevor du die erste Stadt verlässt. Wenn die Steuerung sitzt, ist die Sammlung nach Genre und Beliebtheit sortiert, die beiden Arten des Einstiegs also nur einen Klick entfernt.'] },
      { heading: 'Speichern, Handy und Gamepad', paragraphs: ['Lange Runden stehen und fallen mit dem Speicherstand. Manche dieser Titel speichern von selbst, andere behalten nur die gerade geöffnete Sitzung, und der Player kann einen Schnellspeicher anbieten. Ein Speichern-und-Laden-Test in den ersten zehn Minuten kostet wenig und rettet einen Abend.', 'Auf dem Handy erledigt der Touchscreen Steuerkreuz und die beiden Tasten gut, weil das Original so wenig verlangte. Am Laptop ist ein Gamepad mit Steuerkreuz bei Action-Spielen angenehmer als die Pfeiltasten, und für die langen Rollenspiele hält ein Kabel-Controller die Eingabe stabil.'] },
    ],
    links: [{ label: 'Game-Boy-Spiele ansehen', href: '/$locale/game-boy-games' }, { label: 'Tetris DX spielen', href: '/$locale/games/tetris-dx-gb-1998' }, { label: 'Pokémon Gold spielen', href: '/$locale/games/pokemon-gold-gbc-1999' }, { label: 'Retro-Controller-Guide lesen', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'how-browser-game-saves-work': {
    title: 'Wie Spielstände im Browser funktionieren',
    description: 'Erfahre den Unterschied zwischen Spielständen und Emulator-Save-States. Warum Browserprofile und gelöschte Websitedaten zählen und wann du ein Backup exportieren kannst.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Ein Spielstand wird vom eigenen Speichersystem des Spiels geschrieben; ein Save-State hält den Emulator-Speicher zu einem Zeitpunkt fest.', 'Browserspeicher ist auf eine Website und ein Browserprofil begrenzt, privates Surfen oder gelöschte Websitedaten können lokalen Fortschritt entfernen.', 'Die Kompatibilität von Save-States kann sich ändern, wenn sich der eingebettete Emulator oder der Game-Core ändert.'],
    faqs: [
      { question: 'Folgt mein Spielstand in einen anderen Browser?', answer: 'In der Regel nicht. Browserspeicher ist meist auf Browserprofil und Website isoliert. Nutze die Exportfunktion, wenn der Player eine anbietet.' },
      { question: 'Sind Save-States dasselbe wie Spielstände?', answer: 'Nein. Ein Spielstand nutzt das originale Speichersystem des Spiels. Ein Save-State friert den Emulator in einem genauen Moment ein und ist über Player-Versionen hinweg weniger portabel.' },
    ],
    sections: [
      { heading: 'Spielstände und Save-States', paragraphs: ['Ein Spielstand entsteht im Originalspiel und erscheint meist an einem Checkpoint, in einem Menü oder an einem Speicherort. Ein Save-State hält die aktuelle Emulator-Sitzung fest und ist vor schwierigen Passagen nützlich.', 'Nutze Spielstände nach Möglichkeit für langfristigen Fortschritt und Save-States für den Komfort innerhalb einer Sitzung.'] },
      { heading: 'Spielstände verfügbar halten', paragraphs: ['Browser-Spielstände liegen meist im Website-Speicher. Verwende kein privates Surfen, lösche keine Websitedaten und wechsle den Browser nicht, wenn du dieselbe Sitzung fortsetzen willst.', 'Bietet ein Player eine Exportoption an, lege eine Sicherungskopie an einem sicheren Ort ab und importiere sie nur über das Player-Menü.'] },
      { heading: 'Wenn ein Spielstand fehlt', paragraphs: ['Prüfe, ob du denselben Browser und dieselbe Domain nutzt, lade das Spiel neu und schau in sein Speichermenü. Wenn der Upstream-Player geändert wurde, ist ein älteres Speicherformat möglicherweise nicht mehr kompatibel.'] },
    ],
    links: [{ label: 'GBA-Spiele spielen', href: '/$locale/gba-games' }, { label: 'PS1-Spiele spielen', href: '/$locale/ps1-games' }, { label: 'Zurück zum Retro-Gaming-Guide', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'wasm-arcade-review': {
    title: 'WASM Arcade Test: Spiele, Kompatibilität und Alternativen',
    seoTitle: 'WASM Arcade Test: Spiele, Kompatibilität & Alternativen | POKOPIE',
    description: 'Unabhängiger WASM Arcade Test zu Spielekatalog, Browserkompatibilität, lokalen Spielständen, Werbung, Grenzen und POKOPIE-Alternativen.',
    publishedAt: '2026-10-13', updatedAt: '2026-10-13',
    heroImage: {
      alt: 'Originalillustration von WebAssembly-Spielen in einem Desktop-Browser',
      src: '/guide-art/wasm-arcade-review.webp',
    },
    notice: 'Unabhängige redaktionelle Seite. POKOPIE ist weder mit WASM Arcade verbunden noch von ihm unterstützt oder gesponsert. Diese Seite hostet und bindet keine Spiele der Seite ein.',
    externalLink: { href: 'https://wasmarcade.com/', label: 'Offizielle WASM Arcade Website besuchen' },
    facts: [
      'WASM Arcade beschreibt sich selbst als kostenlose, inoffizielle Sammlung von Browser-Spielen und nicht als Store oder offiziellen Publisher-Dienst.',
      'Am 13. Oktober 2026 meldete der öffentliche Katalog 1.082 Einträge in den Bereichen PC, Neo Geo, Capcom Arcade, Arcade-Klassiker und Flash.',
      'Katalogzahlen, einzelne Builds, Werbeverhalten und Browserunterstützung können sich ändern; prüfe die offiziellen Seiten, bevor du dich auf ein bestimmtes Spiel verlässt.',
    ],
    comparison: [
      { item: 'PC-Spiele', officialDescription: 'Es wurden fünf Einträge gelistet: GTA V, GTA: Vice City, GTA III, The Simpsons: Hit & Run und Minecraft.', practicalNote: 'Das sind die anspruchsvollsten Listungen und werden vor allem für aktuelle Desktop-Browser präsentiert.' },
      { item: 'Neo Geo', officialDescription: 'Der Katalog meldete 90 Spiele.', practicalNote: 'Dieser Bereich ist als emulierte Arcade-Sammlung aufgebaut und nicht als Sammlung nativer PC-Portierungen.' },
      { item: 'Capcom Arcade', officialDescription: 'Der Katalog meldete 62 CPS1-, CPS2- und CPS3-Titel.', practicalNote: 'Steuerung und Leistung hängen vom Browser, vom Gerät und von der Emulator-Konfiguration ab.' },
      { item: 'Arcade-Klassiker', officialDescription: 'Der Katalog meldete 75 Spiele aus mehreren Arcade-Hardware-Familien.', practicalNote: 'Eine Tastatur kann reichen, bei vielen Arcade-Spielen ist ein Controller aber angenehmer.' },
      { item: 'Flash-Spiele', officialDescription: 'Der Katalog meldete 850 Spiele, die über Ruffle laufen.', practicalNote: 'Die Ruffle-Kompatibilität schwankt, weil manche ursprünglichen Flash-Funktionen nicht in jedem Spiel umgesetzt sind.' },
    ],
    sections: [
      {
        heading: 'Was ist WASM Arcade?',
        paragraphs: [
          'WASM Arcade ist eine Drittanbieter-Website, die mehrere Arten von im Browser spielbaren Spielen in einem Katalog bündelt. Der Name verweist auf WebAssembly, eine Browser-Technik, die kompilierten Code in einer Webseite ausführen kann. Die Seite nennt in ihrer Sammlung native oder neu implementierte Spiel-Engines, Arcade-Emulation und Flash-Spiele, die über Ruffle laufen.',
          'Dieser Unterschied ist wichtig. Nicht jede Listierung nutzt denselben technischen Ansatz: Im PC-Bereich werden Projekte wie re3, reVC, EaglercraftX und andere WebAssembly-Builds genannt, während der Arcade-Katalog EmulatorJS mit FinalBurn Neo nutzt und der Flash-Bereich Ruffle einsetzt. „WASM Arcade“ ist also der Name der Website und nicht ein universeller Emulator oder eine Spiel-Engine.',
        ],
      },
      {
        heading: 'Welche Spiele listet WASM Arcade?',
        paragraphs: [
          'Der offizielle Katalog meldete 1.082 Einträge, als diese Seite am 13. Oktober 2026 geprüft wurde. Die meisten waren Flash-Spiele, gefolgt von Neo Geo, Capcom und weiteren Arcade-Titeln. Der kleinere PC-Bereich zog Aufmerksamkeit auf sich, weil er bekannte 3D- und Sandbox-Spiele listet.',
          'Verstehe diese Zahlen als datierten Stand, nicht als dauerhaftes Versprechen. Die Seite veränderte sich während der Prüfung: Verschiedene offizielle Seiten zeigten kurzzeitig unterschiedliche Gesamtzahlen, und der Katalog kann Spiele ergänzen, entfernen oder neu einordnen. Nutze die offizielle Sammlungsseite für die aktuelle Liste, statt anzunehmen, dass jeder hier genannte Titel dauerhaft verfügbar bleibt.',
        ],
      },
      {
        heading: 'Browserkompatibilität und Geräteanforderungen',
        paragraphs: [
          'Die offizielle PC-Sammlung empfiehlt eine aktuelle Version von Chrome, Edge oder Firefox auf Desktop oder Laptop, mit Tastatur und Maus oder einem Gamepad. Ihre About-Seite nennt für die allgemeine WebAssembly- und WebGL 2-Unterstützung außerdem Safari 15.4 oder neuer, beschreibt Desktop-Chrome, Edge und Firefox aber als die bessere Wahl für die GTA-Builds.',
          'Die tatsächliche Leistung lässt sich nicht allein aus der Browserunterstützung ableiten. Eine Seite kann die WebAssembly-Prüfung bestehen und trotzdem langsam laufen, etwa wegen CPU-Geschwindigkeit, Grafiktreibern, Arbeitsspeicher, thermischen Limits, Erweiterungen oder der Größe der Spieldaten. POKOPIE hat die WASM Arcade-Builds nicht unabhängig getestet, deshalb vergibt dieser Test keine Werte für Bildrate oder Ladegeschwindigkeit.',
        ],
      },
      {
        heading: 'Laden, Caching und lokale Spielstände',
        paragraphs: [
          'WASM Arcade schreibt, dass Spieldaten im Browser gestreamt und zwischengespeichert werden können. Das bedeutet, dass der erste Besuch mehr Daten nachladen kann als ein späterer. Einen verlässlichen Wert für die Ladezeit gibt es nicht, weil Spieldatengröße, Serverzustand, Verbindungsgeschwindigkeit, Cache-Zustand und Geräteleistung das Ergebnis beeinflussen.',
          'Laut Datenschutz- und About-Seite der Website liegen Spielstände im Browserspeicher, und manche Spielseiten bieten einen Save Manager für Export und Import. Gelöschte Websitedaten, ein anderes Browserprofil oder ein Gerätewechsel können den Zugriff auf lokalen Fortschritt entfernen. Exportiere wichtige Spielstände, wenn die Option verfügbar ist, statt den Browserspeicher als dauerhaftes Backup zu betrachten.',
        ],
      },
      {
        heading: 'Werbung und Datenschutz als Abwägung',
        paragraphs: [
          'Zum Surfen oder Spielen ist laut Website kein Konto nötig. Ihre Datenschutzerklärung nennt Werbung zur Finanzierung des Hostings und führt Google AdSense und Monetag als Partner auf. Sie weist außerdem darauf hin, dass ein Klick auf Play eine Sponsor-Seite in einem anderen Tab öffnen kann und dass Seiten nach einem Klick einen Werbe-Tab öffnen können.',
          'Das Verhalten ist relevant, bevor du ein Spiel öffnest, besonders auf einem gemeinsam genutzten Gerät. Lies die aktuelle Datenschutzerklärung, lasse die Pop-up-Einstellungen des Browsers aktiv und schließe unerwartete Sponsor-Tabs, statt dort Informationen einzugeben. POKOPIE kann die Werbung einer fremden Website weder verifizieren noch kontrollieren.',
        ],
      },
      {
        heading: 'Eigentum, Ports und Verfügbarkeit',
        paragraphs: [
          'WASM Arcade erklärt, inoffiziell zu sein, die gelisteten Spiele nicht zu besitzen und mit ihren Publishern oder Rechteinhabern nicht verbunden zu sein. Die Website veröffentlicht außerdem ein Verfahren für Urheberrechtshinweise und Takedowns. Open-Source-Arbeit an Engines macht die originalen Grafiken, Audiodateien, Karten oder sonstigen Daten eines Spiels nicht automatisch frei weiterverteilbar.',
          'Für Besucher lautet die praktische Regel einfach: Verlasse dich nicht darauf, dass die Verfügbarkeit im Browser Fragen zu Eigentum oder Lizenz klärt. Halte die Anforderungen des jeweiligen Builds ein, nutze Dateien nur, wenn du das Recht dazu hast, und rechne damit, dass Listierungen verschwinden, wenn ein Maintainer oder Rechteinhaber die Verfügbarkeit ändert.',
        ],
      },
      {
        heading: 'WASM Arcade-Alternativen auf POKOPIE',
        paragraphs: [
          'POKOPIE spiegelt die WASM Arcade-Bibliothek nicht. Es bietet einen anderen Weg zum Spielen im Browser: Plattform-Sammlungen für NES, SNES, GBA, PS1, N64, Genesis und Arcade-Titel, dazu separate geprüfte Links für LibreQuake und Surfd sowie ein eigenes Word-Ladder-Spiel.',
          'Wähle WASM Arcade, wenn du gezielt den aktuellen PC-, Arcade- oder Flash-Katalog der Seite sichten willst. Wähle POKOPIE, wenn du plattformbasiertes Entdecken, einzelne Spielinformationen, Kompatibilitätshilfen und passende Retro-Empfehlungen möchtest. Keiner der beiden Kataloge sollte einen offiziellen kommerziellen Release ersetzen, wenn einer davon nötig ist.',
        ],
      },
    ],
    faqs: [
      { question: 'Ist WASM Arcade ein Teil von POKOPIE?', answer: 'Nein. WASM Arcade ist eine separate Drittanbieter-Website. POKOPIE betreibt sie nicht, hostet ihren Katalog nicht und kontrolliert weder Verfügbarkeit noch Werbung.' },
      { question: 'Kann ich WASM Arcade-Spiele auf dem Handy spielen?', answer: 'Die Unterstützung variiert je nach Spiel. Die Website empfiehlt Desktop-Chrome, Edge oder Firefox für ihre PC-Sammlung, nennt aber auch Touch-Steuerung für manche GTA-Builds. Ein WebAssembly-fähiges Handy garantiert keine flüssige Leistung.' },
      { question: 'Erfordert WASM Arcade einen Download?', answer: 'Die Website stellt ihre Spiele als im Browser spielbar ohne klassischen Installer dar. Die Spieldaten müssen trotzdem an den Browser übertragen und können lokal zwischengespeichert werden. „Kein Download“ bedeutet also nicht null Netzwerkdaten und keinen Speicherplatzverbrauch.' },
      { question: 'Wo werden WASM Arcade-Spielstände gespeichert?', answer: 'Die Website nennt den Browser als Speicherort, hauptsächlich über IndexedDB, für einige Einstellungen wird der lokale Speicher genutzt. Gelöschte Websitedaten können Spielstände entfernen, also nutze die angebotene Exportfunktion, wenn sie verfügbar ist.' },
      { question: 'Ist jedes Spiel auf WASM Arcade ein nativer WebAssembly-Port?', answer: 'Nein. Der Katalog kombiniert mehrere Ansätze, darunter Engine-Ports oder Neuimplementierungen, Arcade-Emulation über EmulatorJS und FinalBurn Neo sowie Flash-Wiedergabe über Ruffle.' },
      { question: 'Hat POKOPIE jedes WASM Arcade-Spiel getestet?', answer: 'Nein. Diese Seite prüft den öffentlichen Katalog und die offizielle Dokumentation mit Stand vom 13. Oktober 2026. Sie behauptet keine unabhängigen Leistungstests für jeden Spiel-Build.' },
    ],
    sources: [
      { label: 'WASM Arcade offizielle Startseite und aktueller Katalog', href: 'https://wasmarcade.com/' },
      { label: 'WASM Arcade PC-Spiele-Sammlung', href: 'https://wasmarcade.com/pc-games' },
      { label: 'WASM Arcade About-Seite und technischer Überblick', href: 'https://wasmarcade.com/about' },
      { label: 'WASM Arcade Datenschutzerklärung', href: 'https://wasmarcade.com/privacy' },
      { label: 'WASM Arcade Nutzungsbedingungen', href: 'https://wasmarcade.com/terms' },
      { label: 'Google-Leitfaden für hilfreiche Inhalte', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
    ],
    links: [
      { label: 'Freedoom Online spielen', href: '/en/games/freedoom-online' },
      { label: 'POKOPIE Arcade-Spiele ansehen', href: '/$locale/arcade-games' },
      { label: 'Den Retro-Gaming-Guide lesen', href: '/$locale/guides/browser-retro-gaming-guide' },
      { label: 'Browserkompatibilität prüfen', href: '/$locale/ps1-compatibility' },
    ],
  },
  'gta-games-browser-guide': {
    title: 'GTA-Spiele im Browser spielen: Steuerung, Spielstände und Leistung',
    seoTitle: 'GTA-Spiele online im Browser spielen | POKOPIE',
    description: 'Spiele GTA sicher im Browser. Richte die Steuerung ein, sichere deinen Fortschritt, verstehe die Ladezeiten und wähle den passenden Grand Theft Auto-Titel für dein Gerät.',
    publishedAt: '2026-12-06', updatedAt: '2026-12-06',
    notice: 'POKOPIE hostet Browser-Ports und Emulationen der Originaltitel. Grand Theft Auto und die hier genannten Spielnamen gehören Rockstar Games. Dieser Guide ist unabhängig und weder mit Rockstar Games verbunden noch von Rockstar Games unterstützt.',
    facts: [
      'GTA: Vice City läuft auf POKOPIE als HTML5-Port auf Basis der revcDOS-Codebasis. Er öffnet sich in einem Browser-Tab und streamt die Karte während der Fahrt, statt zuerst ein komplettes Konsolenspiel herunterzuladen.',
      'Der Port behält alle Missionen des Releases von 2002 und ergänzt einen Save Manager, der vorhandene .b-Speicherstände von einem PC oder PS2 hochladen und Backups herunterladen kann.',
      'Grand Theft Auto, Grand Theft Auto 2 und London 1969 sind die Top-down-Einträge der Serie für PlayStation, Chinatown Wars ist der Eintrag für das Nintendo DS.',
      'Das Spielen im Browser hängt von WebAssembly und WebGL 2 ab. IndexedDB, geteilter Speicher, Gamepad-Eingaben und Vollbildunterstützung verbessern Spielstände, Leistung und Bedienung, sind aber zum Starten eines Spiels nicht nötig.',
    ],
    sections: [
      {
        heading: 'Das passende GTA für deinen Browser wählen',
        paragraphs: [
          'GTA: Vice City ist der reibungsloseste Einstieg im Web. Es ist ein nativer Browser-Port statt einer Konsolen-Emulation, die Karte streamt während der Fahrt nach, und alle Missionen des Original-Releases sind enthalten. Wenn du die offene Welt ohne langen ersten Ladevorgang willst, fange hier an.',
          'Die anderen vier Titel sind älter und kleiner im Umfang, und jeder hat seinen eigenen Charakter. Grand Theft Auto und Grand Theft Auto 2 sind Top-down-PlayStation-Spiele, in denen die Stadt das Rätsel ist: Du nimmst Aufträge an Telefonzellen an, fährst durch die Straßen und hältst die Polizei dir vom Hals. London 1969 spielt dieselben Ideen im London der 1960er und schickt dich dann aufs Land. Chinatown Wars ist der Handheld-Eintrag mit kurzen Jobs in Liberty City und wurde für einen Touchscreen entworfen.',
          'Alle fünf sind heute im Browser spielbar. Der Unterschied liegt im Aufwand, nicht in der Verfügbarkeit: Ein Konsoleneintrag braucht etwas mehr Ladezeit und einen größeren Bildschirm, während der HTML5-Port fast sofort startet.',
        ],
      },
      {
        heading: 'Steuerung vor der ersten Mission einrichten',
        paragraphs: [
          'In GTA: Vice City sind Steuerung, Gas und Handbremse an die Tastatur gebunden. Lenke mit den Pfeiltasten oder A und D, beschleunige mit W oder dem Pfeil nach oben und halte mit der Leertaste die Handbremse. Klicke zuerst in die Spielfläche, denn ein fokussiertes Suchfeld oder die Adresszeile behält die Tasten für die Seite statt für das Auto.',
          'Ein Controller funktioniert ebenfalls, aber die Zuordnung hängt vom Titel und vom Browser ab. Verbinde das Pad, bevor das Spiel startet, damit der Player es erkennt, und prüfe im Steuerungsmenü des Players Richtung, Bestätigen, Abbrechen, Start und Select, bevor du losfährst. Die PlayStation-Einträge waren auf eine Schulter- und eine Gesichtstaste ausgelegt, ein Pad fühlt sich daher näher am Original an als die Tastatur.',
          'Die Top-down-Spiele brauchen weniger Eingaben, als sie vermuten lassen. Die Bewegung ist direktional, eine Taste bestätigt einen Auftrag an der Telefonzelle, und das Wanted-Level verlangt meist nur, dass du das Fahrzeug wechselst oder die Patrouille abschüttelst. Lerne die Stadt zuerst mit der Tastatur und wechsle dann für lange freie Fahrten zum Pad.',
        ],
      },
      {
        heading: 'Fortschritt speichern und Backup anlegen',
        paragraphs: [
          'Der Vice City Port behält das Speichersystem des Releases von 2002 und ergänzt im Spielmenü einen Save Manager. Dort lädst du einen vorhandenen .b-Speicherstand von einem PC oder PS2 hoch und lädst ein Backup deines aktuellen Fortschritts herunter. Eine verlorene Sitzung bedeutet also nicht verlorene Geschichte.',
          'Teste vor einer langen Runde einmal das Speichern und einmal das Laden. Funktioniert das Laden, ist der Speicher in Ordnung und du kannst sorgenlos weiterspielen. Wenn nicht, exportiere sofort ein Backup, denn beim nächsten Besuch findet der lokale Spielstand möglicherweise nicht mehr.',
          'Die Konsoleneinträge speichern ihren Fortschritt stattdessen in der Emulationsschicht. Behandle sie also wie jedes andere Browserspiel: Der Spielstand liegt im Website-Speicher des verwendeten Browserprofils. Gelöschte Websitedaten, ein Browserwechsel oder ein privates Fenster entfernen den Zugriff darauf. Exportiere ein Backup, wenn der Player eines anbietet, und lege die Datei sicher ab.',
        ],
      },
      {
        heading: 'Ladezeiten verstehen',
        paragraphs: [
          'Ein Browserspiel muss seine Daten trotzdem erst laden. Der Vice City Port lädt eine WebAssembly-Engine in Sekunden und streamt die Karte während der Fahrt nach, die erste Mission startet also lange bevor die ganze Stadt geladen ist. Die PlayStation-Einträge brauchen mehr Assets vor dem ersten Bild, eine kurze Pause bei langsamer Verbindung ist also normal und bedeutet nicht, dass das Spiel fehlgeschlagen ist.',
          'Wenn ein Spiel stockt, liegt die Ursache meist beim Browser statt beim Spiel. Schließe Tabs, die du nicht nutzt, lass den Player-Tab beim Starten im Vordergrund und aktiviere die Hardwarebeschleunigung in den Browsereinstellungen. Erweiterungen, die Seiten umschreiben, und Energiesparmodi kosten beide Bildrate.',
          'Die PS1-Kompatibilitätsprüfung auf dieser Seite zeigt dir, welche Funktionen dein Browser bereitstellt. So kannst du eine fehlende WebAssembly- oder WebGL 2-Implementierung von einer langsamen Festplatte unterscheiden. Führe die Prüfung vor einer langen Runde durch und nicht nach dem ersten Ruckler.',
        ],
      },
      {
        heading: 'Die älteren PlayStation- und DS-Titel gut spielen',
        paragraphs: [
          'Die ersten drei Spiele sind Top-down, und das verändert den Ansatz. Du folgst nicht einer Kamera hinter einem Auto, sondern liest die ganze Straße auf einmal, weshalb der Kartenaufbau wichtiger ist als die Geschwindigkeit. Lerne zuerst die Abkürzungen zwischen Telefonzellen und den Lack- und Lösungsgaragen und übernimm dann die schwierigeren Aufträge.',
          'London 1969 verteilt Bestechungsgelder in der ganzen Stadt. Sie senken das Wanted-Level ohne Verfolgung und entscheiden, ob ein Auftrag zwei Minuten oder fünf Minuten Flucht bedeutet. In Chinatown Wars übernimmt diese Aufgabe ein Lackshop, der die Farbe deines Autos ändert, also die Handheld-Version der Garage.',
          'Chinatown Wars setzt außerdem auf den Touchscreen, um Autos zu kurzschließen und Molotow-Cocktails zu werfen. Am Desktop werden diese Aktionen auf Tastatur oder Maus abgebildet, prüfe also das Steuerungsmenü des Players, bevor du einen Gang-Auftrag startest. Das Spiel ist auf kurze Missionen ausgelegt und damit gut für eine zweite Runde statt für eine ganze Nacht.',
        ],
      },
      {
        heading: 'Was die Browser-Versionen weglassen',
        paragraphs: [
          'Der HTML5-Port von Vice City bewahrt die Missionen und die offene Welt des Original-Releases. Was er nicht nachbilden kann, ist die Hardware rund um das Spiel: die Speicherkarte der PlayStation-Ära, die CD-Audio des Original-Soundtracks sowie der zweite Bildschirm und der Stylus des Nintendo DS.',
          'Das ist eine normale Grenze des Spiels im Browser und kein Fehler des Ports. Es bedeutet auch, dass die Tipps zu Spielstand, Steuerung und Leistung in diesem Guide wichtiger sind, als es an einer Konsole wäre, weil der Browser die einzige Ebene ist, die du tatsächlich ändern kannst. Aktualisiere den Browser, lass den Player im Vordergrund, speichere vor einer langen Runde und exportiere ein Backup, dann folgt der Rest dem Originaldesign sehr genau.',
        ],
      },
    ],
    faqs: [
      { question: 'Kann ich GTA-Spiele im Browser spielen?', answer: 'Ja. GTA: Vice City läuft als HTML5-Port in einem Browser-Tab, und Grand Theft Auto, Grand Theft Auto 2, London 1969 und Chinatown Wars öffnen sich im POKOPIE-Player. Konsole und Download brauchst du nicht, wobei die Konsoleneinträge ihre Assets vor dem ersten Bild kurz laden müssen.' },
      { question: 'Welches GTA-Spiel sollte ich zuerst spielen?', answer: 'Fang mit GTA: Vice City an. Es ist die modernste offene Welt der Gruppe, startet fast sofort und bringt einen Save Manager mit. Spiele danach Grand Theft Auto oder Grand Theft Auto 2, um zu sehen, wie die Serie anfing, mit der Top-down-Stadt und dem Wanted-Stern-System, das jedes spätere Spiel kopiert hat.' },
      { question: 'Wie speichere ich GTA: Vice City im Browser?', answer: 'Der Port behält das Speichermenü des Releases von 2002 und ergänzt im Spielmenü einen Save Manager. Er kann einen vorhandenen .b-Speicherstand von einem PC oder PS2 hochladen und ein Backup deines Fortschritts herunterladen. Speichere und lade einmal vor einer langen Runde und bedenke, dass das Löschen der Browserdaten den lokalen Spielstand entfernt.' },
      { question: 'Funktionieren die PlayStation-GTA-Spiele auf dem Handy?', answer: 'Sie sind spielbar, brauchen aber einen größeren Bildschirm und eine stabile Verbindung. Die Top-down-PlayStation-Einträge und Chinatown Wars sind auf ein Display und einen Controller ausgelegt, deshalb ist ein Desktop mit Tastatur oder Gamepad der bessere Ort. Der Vice City Port bietet Touch-Steuerung auf Mobilgeräten.' },
      { question: 'Warum läuft GTA in meinem Browser langsam?', answer: 'Die meisten Verlangsamungen kommen vom Browser, nicht vom Spiel. Schließe Tabs, die du nicht nutzt, lass den Player-Tab beim Starten im Vordergrund, aktiviere die Hardwarebeschleunigung und prüfe die Browser-Erweiterungen, die Seiten verändern. Die PS1-Kompatibilitätsprüfung auf dieser Seite zeigt, ob WebAssembly, WebGL 2 und die übrigen Funktionen deines Browsers verfügbar sind.' },
    ],
    sources: [
      { label: 'Rockstar Games offizielle Grand Theft Auto-Hub', href: 'https://www.rockstargames.com/gta' },
      { label: 'Grand Theft Auto (Videospiel von 1997) Überblick', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_(video_game)' },
      { label: 'Grand Theft Auto 2 Überblick', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_2' },
      { label: 'Grand Theft Auto: London 1969 Überblick', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_London_1969' },
      { label: 'Grand Theft Auto: Vice City Überblick', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Vice_City' },
      { label: 'Grand Theft Auto: Chinatown Wars Überblick', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Chinatown_Wars' },
    ],
    links: [
      { label: 'Alle GTA-Spiele ansehen', href: '/$locale/gta-games' },
      { label: 'GTA: Vice City online spielen', href: '/$locale/games/vice-city-html5-2002' },
      { label: 'PS1-Spiele ansehen', href: '/$locale/ps1-games' },
      { label: 'Wie Spielstände im Browser funktionieren', href: '/$locale/guides/how-browser-game-saves-work' },
      { label: 'Retro-Gamepad-Guide', href: '/$locale/guides/retro-game-controller-guide' },
    ],
  },
  'flash-games-guide': {
    title: 'Flash-Spiele im Browser: Was noch läuft und wie es sich anfühlt',
    seoTitle: 'Flash-Spiele online im Browser spielen: Ein praktischer Leitfaden | POKOPIE',
    description: 'Spiele Flash-Spiele direkt im Browser. Erfahre, was die Flash-Laufzeit leistet, warum das Bild weich wirkt und welche Kurzklassiker zu Tastatur, Maus oder Handy passen.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'Flash war ein Browser-Plugin von Macromedia und später von Adobe, und es trug die meisten Browser-Spiele, die zwischen Anfang der 2000er-Jahre und dem Ende des offiziellen Supports im Jahr 2020 erschienen.',
      'Die Titel dieser Sammlung liefert POKOPIE über eine Flash-kompatible Laufzeit im eigenen Player aus, du musst also kein Plugin aktivieren und nichts installieren.',
      'Die Grafiken wurden für ein kleines Fenster gezeichnet, deshalb wirken sie vergrößert weich statt kantig.',
    ],
    faqs: [
      { question: 'Muss ich den alten Flash Player installieren?', answer: 'Nein. POKOPIE liefert diese Titel über den eigenen Browser-Player aus, das eingestellte Plugin spielt dabei keine Rolle. Fordert eine andere Seite dich zur Installation des Flash Players auf, kommt diese Bitte von dort und nicht von uns.' },
      { question: 'Warum sehen Flash-Spiele in einem großen Fenster weich aus?', answer: 'Die Grafiken entstanden bei einem Bruchteil der heutigen Bildschirmgröße, der Player vergrößert sie passend zur Seite. Verkleinert du die Browserseite, werden die ursprünglichen Pixel wieder lesbar, statt zu verschwimmen.' },
      { question: 'Kann ich Flash-Spiele am Handy spielen?', answer: 'Viele ja. Titel, die auf Maus oder auf mehrere gleichzeitige Tasten setzen, brauchen eine Bildschirmtastatur oder eine echte Tastatur. Lies deshalb den Gerätehinweis auf der Spielseite, bevor du startest.' },
      { question: 'Merken sich Flash-Spiele meinen Fortschritt?', answer: 'Das hängt vom Titel ab. Viele der älteren Spiele halten die Sitzung im Browserspeicher, sodass der Fortschritt beim Löschen der Websitedaten verschwindet; die kürzesten Spiele speichern gar nicht.' },
    ],
    sources: [
      { label: 'Flash (Software)', href: 'https://en.wikipedia.org/wiki/Flash_(software)' },
      { label: 'Adobe Flash', href: 'https://en.wikipedia.org/wiki/Adobe_Flash' },
    ],
    sections: [
      { heading: 'Was die Flash-Laufzeit tatsächlich leistet', paragraphs: ['Flash war ein Plugin: ein kleines Programm, das der Browser lud, damit eine Seite ihre eigene Animation, ihren Ton und ihre Spiele zeichnen konnte. Von Anfang der 2000er-Jahre bis zum Ende des offiziellen Supports 2020 war das der übliche Weg, ein Browserspiel zu veröffentlichen, und eine ganze Generation von Platformern, Turm-Spielen, Kartenspielen und Ein-Tasten-Experimenten entstand auf dieser Basis.', 'Die Spiele hier verlangen nicht, dass du dieses Plugin zurückholst. Eine Laufzeit liest dieselben Flash-Dateien und zeichnet sie im POKOPIE-Player, deshalb öffnet sich ein Spiel von 2005 bis heute auf seiner eigenen Seite. Nicht abbilden kann die Laufzeit alles, was das Plugin konnte: Titel mit 3D-Etappen, eingebettetem Video oder ungewöhnlichen Skriptfunktionen starten dann nicht immer oder zeichnen fehlerhaft.'] },
      { heading: 'Steuerung, Auflösung und der Charakter dieser Spiele', paragraphs: ['Zwei Dinge prägen den Charakter eines Flash-Spiels. Das erste ist die Größe des Fensters: Die meisten Titel wurden bei einer Auflösung gezeichnet, die einem Bruchteil eines modernen Bildschirms entspricht, das Bild wird also gedehnt und die Kanten werden weich. Verkleinert man die Seite, wirken die groben Pixel wieder lesbar.', 'Das zweite ist die Steuerung. Vieles im Katalog baut auf einer einzigen Taste oder auf dem Mauszeiger auf, etwa bei einem Turm-Spiel, einem Kartenspiel oder einem Ein-Tasten-Fighter. Titel, die mehrere Tasten gleichzeitig verlangen, meist Platformer oder Schützen-Spiele, fühlen sich am Handy unangenehm an, und dort zahlt sich Tastatur oder Gamepad aus.'] },
      { heading: 'Das erste Flash-Spiel auswählen', paragraphs: ['Fang mit etwas an, das dir in zehn Sekunden sagt, ob das Setup funktioniert. Space is Key verlangt, im richtigen Moment eine Taste zu drücken, und antwortet sofort; Neighbours From Hell ist ein Rätsel, in dem ein einzelner Klick den nächsten Streich vorbereitet.', 'Grow Cube und die Reihe Sword and Sandals verlangen mehr als eine Eingabe, sie passen also besser in eine zweite Runde. Lies vor dem Start die Steuerungsangaben auf der Spielseite und sieh dir an, wie lange das Spiel etwa dauert, denn die meisten dieser Titel waren für eine Sitzung gedacht.'] },
      { heading: 'Sitzungen, Speicherstände und ehrliche Grenzen', paragraphs: ['Flash-Spiele hatten selten ein Speichersystem, weil die meisten zu kurz waren, um eines zu brauchen. Diejenigen, die Fortschritt behalten, legen ihn meist im Browser ab, er gehört also zum Browserprofil und zum Gerät: Gelöschte Websitedaten entfernen ihn, und ein privates Fenster beginnt wieder bei null.', 'Ein Teil des Katalogs war für ein chinesischsprachiges Publikum gebaut und trägt noch chinesischen Text, also prüf die auf der Spielseite angegebene Sprache. Wenn ein Titel sich weigert zu starten, lautet die ehrliche Antwort: Die Laufzeit deckt nicht alles ab, was das Spiel brauchte, nicht dass das Spiel gerade kaputt wäre.'] },
    ],
    links: [
      { label: 'Flash-Spiele ansehen', href: '/$locale/flash-games' },
      { label: 'Space is Key spielen', href: '/$locale/games/space-is-key-flash-2011' },
      { label: 'Neighbours From Hell spielen', href: '/$locale/games/neighbours-from-hell-flash-2003' },
      { label: 'Den Browser-Retro-Guide lesen', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
  'nds-games-guide': {
    title: 'Nintendo-DS-Spiele im Browser: So arbeiten die zwei Bildschirme',
    seoTitle: 'Nintendo-DS-Spiele online im Browser spielen | POKOPIE',
    description: 'Spiele Nintendo-DS-Spiele im Browser. Verstehe die gestapelten Bildschirme, die Touch-Steuerung, die Ladezeit und was du vor einem langen DS-Abenteuer testen solltest.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'Das Nintendo DS kam 2004 mit zwei Bildschirmen auf den Markt: einem unteren, der auf einen Stift reagiert, und einem oberen für Karte, Gegner oder Statusleiste.',
      'Der Browser-Player stapelt beide Bildschirme übereinander, ein DS-Spiel braucht damit mehr Höhe als ein Spiel mit nur einem Bildschirm.',
      'Titel, die ihre Menüs unten halten, brauchen Touchscreen, Stift oder Maus, und ein Rechner, der nur eine Tastatur hat, ist der schwierigste Fall.',
    ],
    faqs: [
      { question: 'Brauche ich ein Nintendo DS oder einen eigenen Emulator für diese Spiele?', answer: 'Weder das eine noch das andere. Die unterstützten DS-Titel öffnen sich auf ihrer eigenen POKOPIE-Seite und laufen im Browser-Player, es gibt weder Konsole noch Download.' },
      { question: 'Wie erscheinen die zwei Bildschirme im Browser?', answer: 'Der Player setzt sie übereinander, und das Touch-Panel bleibt unten, so wie es auf dem Handheld war. Am Handy ist diese Anordnung selbstverständlich, am Rechner braucht sie ein hohes Fenster oder ein gedrehtes Handy.' },
      { question: 'Laden DS-Spiele langsamer als Game-Boy- oder GBA-Spiele?', answer: 'In der Regel ja. Ein DS-Titel bringt zwei Bildschirme, Touch-Eingaben und mehr Sounddaten mit, deshalb dauert der erste Start länger und die Bildrate kann auf schwächeren Geräten einbrechen.' },
      { question: 'Kann ich in einem DS-Spiel meinen Fortschritt speichern?', answer: 'Nicht zuverlässig. Viele DS-Cartridges hatten gar keinen Speicherakk, ein langes Abenteuer endet also am letzten Speicherpunkt, und was der Browser darüber hinaus vorhält, hängt vom Titel und vom Player ab.' },
    ],
    sources: [
      { label: 'Nintendo-Hardwaregeschichte', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'Nintendo DS', href: 'https://en.wikipedia.org/wiki/Nintendo_DS' },
    ],
    sections: [
      { heading: 'Warum das DS eine eigene Art von Handheld ist', paragraphs: ['Der Game Boy verlangte ein Steuerkreuz und zwei Tasten. Das DS, 2004 vorgestellt, ergänzte einen zweiten Bildschirm und ein berührungsempfindliches unteres Panel, und die Bibliothek reagierte darauf mit Spielen, die auf kurze, menügeführte Runden und Rätsel setzen, die einen Finger brauchen.', 'Der zweite Bildschirm ist keine Dekoration. In vielen Titeln hält das obere Display die Karte, die Statusleiste oder den Gegner, während unten die Dinge liegen, die du antippenst. Diese Trennung ist der Grund, warum sich ein DS-Spiel im Browser anders anfühlt als ein Game-Boy-Spiel aus derselben Zeit, und warum es mehr Aufmerksamkeit verlangt als ein Titel mit nur einem Bildschirm.'] },
      { heading: 'Ein Zweibildschirm-Spiel im Browser spielen', paragraphs: ['Der Player stapelt die beiden Bildschirme, dadurch wird die Seite hoch. Am Handy ist das die normale Art zu spielen, und das Touch-Panel reagiert direkt auf deinen Finger. Am Rechner brauchst du Maus, Stifftableau oder Touchscreen, um das untere Panel zu erreichen, und gerade die Spiele, die ihre Menüs dort ablegen, wirken ohne eines davon ungewohnt.', 'Die Tastatur übernimmt weiterhin Steuerkreuz und Tasten, Actiontitel ohne Tippreaktionen laufen also mit Tastatur oder Gamepad. Öffne vor dem Start das Steuerungsmenü des Players und prüfe die Zuordnung, denn die Aufteilung der beiden Bildschirme wird in der ersten Minute leicht falsch gelesen.'] },
      { heading: 'Ladezeit und Leistung', paragraphs: ['Ein DS-Titel ist eine größere Datei als ein Game-Boy-Titel, und der Browser muss Maschine, Sound und beide Bildschirme hochfahren, bevor das erste Bild erscheint. Eine kurze Wartezeit beim ersten Besuch ist normal und bedeutet keinen Fehlschlag, beim zweiten Besuch geht es meist schneller, weil die Daten im Zwischenspeicher liegen.', 'Wenn das Bild stockt, liegt es meist am Browser: viele offene Tabs, ein Energiesparmodus oder ein Gerät, das Touch-Eingaben und Ton zugleich verarbeiten soll. Lass den Player-Tab beim Starten im Vordergrund und schließe die Tabs, die du nicht brauchst.'] },
      { heading: 'Das erste DS-Spiel auswählen', paragraphs: ['Rhythm Heaven ist der freundlichste Einstieg. Die Minispiele sind kurz, die Anleitung erklärt die Touch-Aktion auf dem Bildschirm, und eine Runde ist nach etwa einer Minute vorbei, so merkst du schnell, ob die Eingabe auf deinem Gerät funktioniert.', 'Grand Theft Auto: Chinatown Wars geht den anderen Weg und nutzt den unteren Bildschirm für echte Arbeit: ein Kurzschluss-Minispiel, das eine Geste verlangt, und eine Karte, die man mit dem Finger lesen muss. Es eignet sich als zweite Runde, sobald die Touch-Zuordnung sitzt. Lies zuerst den Gerätehinweis auf der Spielseite und teste das Speichern, bevor du ein langes Abenteuer beginnst.'] },
    ],
    links: [
      { label: 'Nintendo-DS-Spiele ansehen', href: '/$locale/nds-games' },
      { label: 'Rhythm Heaven spielen', href: '/$locale/games/rhythm-heaven-nds-2008' },
      { label: 'Grand Theft Auto: Chinatown Wars spielen', href: '/$locale/games/grand-theft-auto-chinatown-wars-nds-2009' },
      { label: 'Den Browser-Retro-Guide lesen', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
  'sega-genesis-games-guide': {
    title: 'Sega-Genesis-Spiele im Browser: Ein praktischer Leitfaden',
    seoTitle: 'Sega-Genesis-Spiele online im Browser spielen | POKOPIE',
    description: 'Spiele Sega-Genesis-Spiele im Browser. Erfahre, wie Drei- und Sechs-Tasten-Pads sich unterscheiden, warum das Bild 4:3 hat und welche Titel eine kurze Runde verdienen.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'Die Sega Genesis erreichte Nordamerika 1989 und hieß in Europa Mega Drive; sie brachte 16-Bit-Grafik und Stereosound in die heimische Konsolenschublade.',
      'Das Original-Pad trug drei Tasten, ein späteres Sechs-Tasten-Pad setzte drei weitere darüber, und eine ganze Reihe von Arcade-Umsetzungen baut darauf auf.',
      'Genesis-Spiele wurden für einen 4:3-Bildschirm gezeichnet, das Bild ist deshalb höher als ein moderner Breitbildschirm, und an den Seiten der Seite bleibt oft Platz.',
    ],
    faqs: [
      { question: 'Brauche ich eine Sega-Konsole oder einen Emulator für diese Spiele?', answer: 'Nein. Die unterstützten Genesis-Titel öffnen sich auf ihrer eigenen Seite und laufen im Browser-Player, es gibt keine Konsole zu suchen und nichts zu installieren.' },
      { question: 'Ist ein Sechs-Tasten-Controller nötig?', answer: 'Nicht für den Anfang. Die meisten Spiele sind für drei Tasten geschrieben und funktionieren mit der Tastatur; die zusätzliche Belegung zählt vor allem bei den Arcade-Umsetzungen, die die Extra-Tasten verwenden.' },
      { question: 'Warum sieht das Spiel schmal aus, oder warum stehen an den Seiten Balken?', answer: 'Das Originalbild ist 4:3. Der Player behält dieses Verhältnis bei, statt das Bild zu strecken, auf einem breiten Monitor bleibt deshalb an den Rändern des Spielbereichs leerer Raum.' },
      { question: 'Speichern Genesis-Spiele meinen Fortschritt?', answer: 'Die meisten nicht. Die Cartridges jener Zeit hatten keine Batterie, ein langes Spiel endet also am letzten Checkpoint, und was der Browser hinzufügt, hängt vom Titel und vom Player ab.' },
    ],
    sources: [
      { label: 'Sega Genesis', href: 'https://en.wikipedia.org/wiki/Sega_Genesis' },
      { label: 'Mega Drive', href: 'https://en.wikipedia.org/wiki/Mega_Drive' },
      { label: 'Sechste Generation der Videospielkonsolen', href: 'https://en.wikipedia.org/wiki/Sixth_generation_of_video_game_consoles' },
    ],
    sections: [
      { heading: 'Was die Genesis verändert hat', paragraphs: ['Sega baute die Maschine auf der Basis des Arcade-Boards: 16-Bit-Sprites, ein Stereo-Soundchip und eine Bibliothek, die auf schnelles Side-Scrolling und auf Umsetzungen von Arcade-Spielen setzte. Streets of Rage spielt sich wie ein Gürtel-Scroller mit Soundtrack dahinter, und eine Heimversion eines Arcade-Boards war damals ein normales Release, kein Sonderfall.', 'Der Name verwirrt bis heute. Die Mega Drive war die Maschine in Japan und Europa, die Genesis in Nordamerika, und beide Namen beschreiben dieselbe Hardware, deshalb tauchen in Katalogen und Sammlungen beide Bezeichnungen auf.'] },
      { heading: 'Pads, Tasten und die Arcade-Frage', paragraphs: ['Das Drei-Tasten-Pad ist der Ausgangspunkt: ein Steuerkreuz und drei Gesichtstasten. Das spätere Sechs-Tasten-Pad von Sega ergänzte Y, Z und X darüber, und eine Handvoll Spiele, meist Arcade-Umsetzungen, nutzt sie für Spezialbewegungen oder einen zweiten Spieler.', 'Auf der Tastatur funktioniert die Zuordnung gut, denn drei Tasten sind wenig genug, um sie zu erreichen. Ein Gamepad mit echtem Steuerkreuz kommt dem Original näher, und bei einer Arcade-Umsetzung wie Contra - Hard Corps lohnt sich der Blick auf die Sechs-Tasten-Belegung.'] },
      { heading: 'Das Bild und die Form des Bildschirms', paragraphs: ['Genesis-Spiele wurden mit 320 x 224 Pixeln gezeichnet und auf einem 4:3-Fernseher gezeigt. Der Browser-Player behält dieses Verhältnis, das Bild wird also nie gestreckt, und an den Seiten eines breiten Schirms bleibt Raum frei. Eine verkleinerte Seite ist angenehmer für die Augen als ein gestrecktes Bild.', 'Der Ton ist der zweite Grund, warum diese Spiele bis heute gut klingen. Der Soundchip der Genesis bediente mehrere Kanäle gleichzeitig, deshalb klingen die Arcade-Umsetzungen voller als die 8-Bit-Maschinen davor, und zwei brauchbare Lautsprecher machen heute noch einen Unterschied.'] },
      { heading: 'Wo du in der Sammlung anfangen kannst', paragraphs: ['Die Streets-of-Rage-Reihe ist der beste Einstieg für alle, die gern kämpfen: Side-Scrolling-Brawler mit klarem Rhythmus und kurzen Etappen, und die späteren Teile bieten sogar eine leichtere Schwierigkeitsstufe.', 'Contra - Hard Corps ist eine Arcade-Umsetzung, sie ist schwerer als der Rest und erwartet ein Gamepad. The Lion King und Tiny Toon Adventures - Buster\'s Hidden Treasure sind die sanfteren Wahlen, beides Platformer, die in einer Sitzung zu Ende sind. Lies den Gerätehinweis auf der Spielseite und prüfe die Steuerung, bevor du startest.'] },
    ],
    links: [
      { label: 'Sega-Genesis-Spiele ansehen', href: '/$locale/sega-genesis-games' },
      { label: 'Streets of Rage spielen', href: '/$locale/games/streets-of-rage-genesis-1991' },
      { label: 'Contra - Hard Corps spielen', href: '/$locale/games/contra-hard-corps-genesis-1994' },
      { label: 'Den Browser-Retro-Guide lesen', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
}

export const deUi: GuidesUiCopy = {
  indexTitle: 'Retro-Game-Guides',
  indexDescription:
    'Lies POKOPIE-Guides zu Retro-Plattformen, Tastatur- und Gamepad-Setup, Browser-Spielständen und Kompatibilität. Vergleiche die Optionen vor deinem nächsten Spiel.',
  indexIntro: 'Klare, praktische Referenzen zum Spielen klassischer Spiele im Browser.',
  readGuide: 'Guide lesen',
  breadcrumbHome: 'Startseite',
  breadcrumbGuides: 'Guides',
  byline: 'Vom POKOPIE Redaktionsteam · Aktualisiert {date}',
  catalogTitle: 'Katalog-Momentaufnahme',
  catalogNote: 'Offizielle öffentliche Listungen geprüft am {date}. Anzahl und Verfügbarkeit können sich ändern.',
  columnCollection: 'Sammlung',
  columnOfficial: 'Offizielle Listung',
  columnPractical: 'Praktischer Hinweis',
  faqTitle: 'Häufig gestellte Fragen',
  relatedTitle: 'Verwandte Seiten entdecken',
  sourcesTitle: 'Quellen',
  disclaimer:
    'Browserverhalten, Steuerung und Unterstützung für Spielstände hängen vom aktuellen eingebetteten Player und vom jeweiligen Spiel ab.',
}
