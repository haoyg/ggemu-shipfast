import type { PlatformCollectionPageCopy } from '#/lib/collections/types'

export const es = {
  title: 'Juega a juegos de Game Boy online gratis | Sin descargas | POKOPIE',
  description:
    'Juega a juegos de Game Boy y Game Boy Color online gratis. Explora 105 clásicos de 8 bits, de Pokémon a Tetris DX, sin instalar emuladores ni pagar nada.',
  schemaName: 'Juegos de Game Boy online',
  breadcrumbName: 'Juegos de Game Boy',
  heroTitle: 'Juega a juegos de Game Boy en el navegador',
  heroDescription:
    'Vuelve a los clásicos de 8 bits desde el navegador: Pokémon, Kirby, Tetris DX y Mega Man, con fichas que explican controles, idioma y guardado.',
  ctaLabel: 'Ver los juegos de Game Boy',
  libraryTitle: 'Biblioteca de juegos de Game Boy',
  libraryDescription:
    'Explora los {total} juegos de Game Boy y Game Boy Color que POKOPIE tiene listados ahora mismo.',
  unavailableMessage:
    'Los juegos de Game Boy no están disponibles en este momento. Vuelve a intentarlo en un rato.',
  featuredLabel: 'Juegos de Game Boy destacados',
  coverAlt: 'Carátula de un juego de Game Boy',
  articleTitle: 'Clásicos de bolsillo que siguen funcionando en el navegador',
  articleParagraphs: [
    'La Game Boy original dibujaba todo con cuatro tonos de gris, y la Game Boy Color le dio a esa misma máquina de bolsillo una paleta propia. Ninguna de las dos bibliotecas se queda atrás: hay plataformas que caben en un descanso, juegos de rol que se alargan durante semanas y puzles que piden más de lo que sugiere una pantalla tan pequeña. El mando también es sencillo: una cruceta, los botones A y B y las teclas Start y Select.',
    'Esta página reúne en un solo lugar los títulos de Game Boy y Game Boy Color del catálogo de POKOPIE, con 105 entradas. Cada una abre su propia ficha con la carátula, el idioma del juego, los controles que acepta tu dispositivo y los títulos que sueles visitar después. Que la web esté en español no significa que el juego lo esté: el idioma de cada título se indica en su ficha.',
    'Antes de una sesión larga conviene comprobar dos cosas: si el juego guarda la partida y si los botones que esperas están asignados como los necesita. Un puzle corto es la entrada más fácil a la lista, mientras que un juego de rol merece una partida ya probada de guardado y carga antes de empezar.',
  ],
  benefits: [
    {
      icon: 'bolt',
      title: 'Sin instalación previa',
      body: 'Abre un título de Game Boy compatible y juégalo directamente en el navegador.',
    },
    {
      icon: 'grid',
      title: 'Un solo catálogo de bolsillo',
      body: 'Los listados de Game Boy y Game Boy Color se consultan desde la misma página.',
    },
    {
      icon: 'gamepad',
      title: 'Partidas que caben en un descanso',
      body: 'Empieza con un puzle o una plataforma y retoma la partida cuando vuelvas.',
    },
    {
      icon: 'monitor',
      title: 'Teclado, mando o pantalla',
      body: 'Muchos títulos responden al teclado, a un mando o a la pantalla táctil del móvil.',
    },
  ],
  genresTitle: 'Géneros habituales en Game Boy',
  genres: [
    {
      name: 'Combate',
      description: 'Disparos, golpes y niveles contrarrelojados',
      icon: 'swords',
      matchTerms: ['Action'],
    },
    {
      name: 'Rol',
      description: 'Viajes largos con niveles y combates por turnos',
      icon: 'wand',
      matchTerms: ['RPG', 'Role'],
    },
    {
      name: 'Lógica',
      description: 'Puzles, cartas y retos de tablero',
      icon: 'puzzle',
      matchTerms: ['Puzzle', 'Card', 'Cards'],
    },
    {
      name: 'Plataformas',
      description: 'Saltos laterales y precisión entre pantallas',
      icon: 'platform',
      matchTerms: ['Platform', 'Platformer'],
    },
    {
      name: 'Exploración',
      description: 'Mapas, secretos y misiones por descubrir',
      icon: 'compass',
      matchTerms: ['Adventure'],
    },
    {
      name: 'Competición',
      description: 'Marcas, contrarrelojos y retos de ritmo',
      icon: 'ball',
      matchTerms: ['Sports', 'Sport'],
    },
  ],
  faqs: [
    {
      question: '¿Cómo se abren los juegos de Game Boy en el navegador?',
      answer:
        'Los títulos que el reproductor del sitio admite se cargan desde su propia ficha, sin instalar un emulador aparte. No todos los juegos del catálogo están listos para abrirse, así que conviene revisar la ficha antes de contar con uno. POKOPIE no cobra por jugar: no hay suscripciones ni compras.',
    },
    {
      question: '¿Qué diferencia hay entre los juegos de Game Boy y los de Game Boy Color?',
      answer:
        'La Game Boy Color añadió color y más memoria a la misma consola de bolsillo, así que sus gráficos son más variados y sus bandas sonoras más largas. Las dos familias comparten el mismo hardware base y los mismos botones, y aquí están juntas.',
    },
    {
      question: '¿Los juegos de Game Boy funcionan en el móvil?',
      answer:
        'Muchos sí, porque la pantalla pequeña y los pocos botones van de serie con un dedo. Otros esperan teclado o mando, así que la ficha de cada juego indica qué acepta el reproductor en tu dispositivo.',
    },
    {
      question: '¿Puedo guardar la partida en un juego de Game Boy?',
      answer:
        'Depende del título: algunos guardan por su cuenta, otros solo mantienen la sesión abierta y el reproductor puede ofrecer un guardado rápido aparte. Prueba a guardar y a cargar antes de meterte en un juego de rol largo, porque no todos los títulos se comportan igual.',
    },
  ],
} satisfies PlatformCollectionPageCopy
