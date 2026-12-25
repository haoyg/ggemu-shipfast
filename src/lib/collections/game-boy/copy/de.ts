import type { PlatformCollectionPageCopy } from '#/lib/collections/types'

export const de = {
  title: 'Game Boy Spiele online spielen | Ohne Download | POKOPIE',
  description:
    'Game Boy und Game Boy Color online im Browser spielen: 105 Titel der 8-Bit-Ära von Pokémon bis Tetris DX, ohne Download, ohne Emulator und ohne Geld.',
  schemaName: 'Game Boy Spiele online spielen',
  breadcrumbName: 'Game Boy Spiele',
  heroTitle: 'Game Boy Spiele online spielen',
  heroDescription:
    'Spiele Game Boy und Game Boy Color im Browser und kehre zu den 8-Bit-Klassikern zurück: Pokémon, Kirby, Tetris DX, Mega Man und viele mehr.',
  ctaLabel: 'Game Boy Spiele ansehen',
  libraryTitle: 'Game Boy Spielebibliothek',
  libraryDescription:
    'Durchsuche die {total} Game Boy- und Game Boy Color Titel, die derzeit im POKOPIE-Katalog stehen.',
  unavailableMessage:
    'Die Game Boy Spiele sind gerade nicht erreichbar. Schau bald wieder vorbei.',
  featuredLabel: 'Empfohlene Game Boy Spiele',
  coverAlt: 'Cover eines Game Boy Spiels',
  articleTitle: 'Handheld-Spiele, die im Browser weiterlaufen',
  articleParagraphs: [
    'Das ursprüngliche Game Boy zeichnete alles in vier Graustufen, später gab der Game Boy Color derselben Handheld-Konsole eine eigene Farbpalette. Beide Bibliotheken sind einen Besuch wert: Im Katalog liegen Platformer, die in eine Kaffeepause passen, Rollenspiele, die über mehrere Wochen andauern, und Denkspiele, die mehr verlangen, als die Hardware vermuten lässt.',
    'Diese Seite sammelt die Game Boy- und Game Boy Color Titel des POKOPIE-Katalogs an einem Ort. Jeder Eintrag öffnet eine eigene Seite mit Cover, der Sprache des Spiels, der Steuerung, die dein Gerät versteht, und den Spielen, die Menschen danach meistens öffnen. Weder die Seite noch die Spiele kosten Geld.',
    'Vor einer langen Runde sind zwei Dinge prüfenswert: ob der Titel einen Spielstand speichert und ob die erwarteten Tasten so belegt sind, wie das Spiel sie braucht. Ein kurzer Rätselrundgang ist der leichteste Einstieg in die Liste, während ein Rollenspiel zuerst einen getesteten Spielstand verdient.',
  ],
  benefits: [
    {
      icon: 'bolt',
      title: 'Kein Installationsschritt',
      body: 'Öffne einen unterstützten Game Boy Titel und starte ihn direkt im Browser.',
    },
    {
      icon: 'grid',
      title: 'Ein Handheld-Hub',
      body: 'Die Listen für Game Boy und Game Boy Color findest du auf einer einzigen Seite.',
    },
    {
      icon: 'gamepad',
      title: 'Für kurze Sessions gebaut',
      body: 'Ein Denkspiel oder Platformer passt in die Zeit, die eine Zugfahrt kostet.',
    },
    {
      icon: 'monitor',
      title: 'Tastatur oder Touchscreen',
      body: 'Viele Titel nehmen Tastatur, Gamepad oder den Bildschirm eines Handys an.',
    },
  ],
  genresTitle: 'Beliebte Game Boy Genres',
  genres: [
    {
      name: 'Kampf',
      description: 'Schnelle Gefechte und Reflexprüfungen in kurzen Etappen',
      icon: 'swords',
      matchTerms: ['Action'],
    },
    {
      name: 'Rollenspiel',
      description: 'Monsterkämpfe und lange Reisen mit eigener Geschichte',
      icon: 'wand',
      matchTerms: ['RPG', 'Role'],
    },
    {
      name: 'Denkspiel',
      description: 'Logikaufgaben, Karten- und Brettspiele',
      icon: 'puzzle',
      matchTerms: ['Puzzle', 'Card', 'Cards'],
    },
    {
      name: 'Jump and Run',
      description: 'Sprünge und Ausweichen in seitwärts laufenden Stufen',
      icon: 'platform',
      matchTerms: ['Platform', 'Platformer'],
    },
    {
      name: 'Erkundung',
      description: 'Aufträge mit Karten, Geheimnissen und Labyrinthen',
      icon: 'compass',
      matchTerms: ['Adventure'],
    },
    {
      name: 'Wettkampf',
      description: 'Arcade-Partien und Wettrennen im Taschenformat',
      icon: 'ball',
      matchTerms: ['Sports', 'Sport'],
    },
  ],
  faqs: [
    {
      question: 'Kann ich Game Boy Spiele online ohne Emulator spielen?',
      answer:
        'Bei den Titeln, die der Browser unterstützt, ja: Sie starten auf der Spielseite in einem aktuellen Browser, ein Emulator muss vorher nicht eingerichtet werden. Ob ein Spiel spielbar ist, steht auf der jeweiligen Spielseite.',
    },
    {
      question: 'Was unterscheidet Game Boy und Game Boy Color?',
      answer:
        'Der Game Boy Color bringt Farbe und mehr Arbeitsspeicher in dasselbe Gerät, dadurch gibt es reichere Grafiken und längere Soundtracks. Beide Reihen stehen hier, weil sie dieselben acht Tasten teilen. Die Sprache im Spiel richtet sich nach der Fassung, nicht nach der Sprache dieser Seite.',
    },
    {
      question: 'Laufen Game Boy Spiele auf dem Handy?',
      answer:
        'Viele tun es, denn der kleine Bildschirm und die wenigen Tasten passen gut zum Tippen. Andere erwarten Tastatur oder Gamepad, lies deshalb den Gerätehinweis auf der Spielseite, bevor du startest.',
    },
    {
      question: 'Kann ich in einem Game Boy Spiel den Fortschritt speichern?',
      answer:
        'Das hängt vom Titel ab. Manche speichern von selbst, andere behalten nur die laufende Sitzung, und der Browser-Player bietet eventuell einen eigenen Schnellspeicher. Teste Speichern und Laden, bevor du ein langes Spiel beginnst.',
    },
  ],
} satisfies PlatformCollectionPageCopy
