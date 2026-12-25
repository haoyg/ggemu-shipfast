import type { Guide, GuidesUiCopy } from '#/lib/guides/types'

export const esGuides: Record<string, Guide> = {
  'browser-retro-gaming-guide': {
    title: 'Guía de juegos retro en el navegador: empieza a jugar en minutos',
    description: 'Empieza a jugar a juegos retro en tu navegador. Elige una plataforma según el tiempo que tengas, usa el teclado o un mando y descubre cómo guardar tu progreso.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['NES es una familia de consolas de 8 bits; SNES pasó a un diseño de 16 bits.', 'Game Boy Advance se lanzó en 2001 y está pensado para sesiones cortas y portátiles.', 'La compatibilidad en el navegador depende del reproductor integrado y del título, así que puede variar de un juego a otro.'],
    faqs: [
      { question: '¿Necesito descargar un emulador?', answer: 'No. Los títulos compatibles se abren directamente en el navegador. El reproductor, los controles y los dispositivos admitidos pueden variar según el juego.' },
      { question: '¿Qué plataforma es mejor para una sesión corta?', answer: 'NES, los recreativas y muchos juegos de GBA suelen ser más fáciles de arrancar en una sesión corta; los juegos grandes de PS1 y N64 suelen necesitar un mando y más tiempo.' },
    ],
    sources: [
      { label: 'Historia de Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'Historia de Game Boy Advance', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
    ],
    sections: [
      { heading: 'Elige la plataforma adecuada', paragraphs: ['Empieza por NES, SNES, Game Boy Advance o los recreativas cuando quieras una sesión corta. Los juegos de PlayStation 1 y Nintendo 64 suelen necesitar más tiempo de carga y funcionan mejor con una conexión estable.', 'Usa las colecciones por plataforma para comparar controles, duración de las partidas y el estilo de los juegos disponibles antes de abrir un título.'] },
      { heading: 'Haz que jugar en el navegador funcione sin problemas', paragraphs: ['Usa una versión actual de Chrome, Edge, Safari o Firefox. Cierra las pestañas que no uses cuando un juego necesite más memoria y mantén visible la pestaña del reproductor mientras arranca.', 'Un mando Bluetooth o USB es útil para los juegos de acción. El teclado suele bastar para los de puzles, cartas y por turnos.'] },
      { heading: 'Guarda tu progreso', paragraphs: ['Muchos reproductores incluyen su propio menú de guardado. Guarda antes de salir de la página y evita borrar los datos del sitio si quieres que las partidas del navegador sigan disponibles.'] },
    ],
    links: [{ label: 'Explora los juegos de NES', href: '/$locale/nes-games' }, { label: 'Explora los juegos de GBA', href: '/$locale/gba-games' }, { label: 'Lee la guía de mandos', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'retro-game-controller-guide': {
    title: 'Guía de mandos retro para jugar en el navegador',
    description: 'Elige entre teclado, pantalla táctil o mando para los juegos retro del navegador. Descubre cuándo ayudan los joysticks analógicos y qué revisar si los controles fallan.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Los layouts de NES y Game Boy necesitan una cruceta y un número reducido de botones de acción.', 'SNES añade X, Y, L y R, por lo que un mando físico resulta más cómodo.', 'Los juegos de PlayStation y N64 dependen más del movimiento analógico y se benefician de un mando.'],
    faqs: [
      { question: '¿Por qué mi mando no responde?', answer: 'Haz clic dentro del reproductor, reconecta el mando y revisa el menú de controles del reproductor. Los navegadores suelen detectar mejor un mando si está conectado antes de empezar el juego.' },
      { question: '¿Es obligatorio usar un mando?', answer: 'No. Muchos juegos funcionan con el teclado, pero los mandos son más cómodos en los que usan botones de hombro, movimiento analógico o cambios de dirección rápidos.' },
    ],
    sources: [{ label: 'Historia de los mandos de Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' }],
    sections: [
      { heading: 'Controles con teclado y pantalla táctil', paragraphs: ['Los controles de teclado son prácticos para sesiones rápidas. Usa un teclado completo cuando el juego necesite botones de hombro o varias pulsaciones simultáneas. En el móvil, la pantalla táctil funciona mejor con juegos lentos y menús.', 'Antes de empezar un nivel difícil, abre el menú del reproductor y comprueba la disposición de los botones. Pequeñas diferencias entre plataformas pueden cambiar qué tecla corresponde a Start, Select o a un botón de hombro.'] },
      { heading: 'Elegir un mando', paragraphs: ['Un mando estándar XInput o Bluetooth cubre la mayoría de los navegadores modernos. La cruceta suele ser más cómoda que el joystick analógico en los títulos de NES, SNES y Game Boy.', 'Prefiere una conexión por cable si el retardo de la entrada te importa. Ten el mando conectado antes de abrir el reproductor para que el navegador lo detecte de forma consistente.'] },
      { heading: 'Solucionar problemas con los controles', paragraphs: ['Si los botones no hacen nada, haz clic dentro del reproductor, revisa el aviso de permiso del navegador y reconecta el mando. Prueba con un segundo título para comprobar si el problema es específico de esa plataforma.'] },
    ],
    links: [{ label: 'Juega a juegos de SNES', href: '/$locale/snes-games' }, { label: 'Juega a recreativas', href: '/$locale/arcade-games' }, { label: 'Descubre cómo funciona jugar en el navegador', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'nes-vs-snes-games': {
    title: 'NES frente a SNES: ¿qué biblioteca clásica te encaja?',
    description: 'Compara los juegos de NES y SNES según sus controles, su estilo visual y la duración de la partida. Descubre qué biblioteca encaja con tus retos o tus aventuras.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Nintendo presentó el Super Famicom en Japón en 1990; el nombre SNES llegó después a otros mercados.', 'Los Game Paks de SNES podían incluir chips de mejora como Super FX, que habilitaban efectos poligonales en ciertos títulos.', 'Las dos bibliotecas difieren en la disposición de los controles, la capacidad audiovisual y el tamaño habitual de los juegos.'],
    faqs: [
      { question: '¿Los juegos de SNES siempre duran más que los de NES?', answer: 'No siempre. Ambos sistemas tienen juegos cortos de estilo arcade y aventuras más largas, aunque la biblioteca de SNES incluye más títulos diseñados para aprovechar los botones adicionales y un alcance audiovisual mayor.' },
      { question: '¿Puede servir el mismo mando para ambos?', answer: 'Sí. Un mando moderno puede asignar los controles para los dos, pero los juegos de SNES suelen usar más botones de acción y de hombro que los de NES.' },
    ],
    sources: [{ label: 'Historia del Super Nintendo de Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Super-Nintendo/Super-Nintendo-627040.html' }],
    sections: [
      { heading: '¿Qué hace diferente a NES?', paragraphs: ['Los juegos de NES betan controles sencillos, objetivos legibles y niveles compactos. Son una buena elección si quieres una sesión rápida en el navegador o si estás enseñando el diseño de 8 bits a alguien.', 'Su menor número de botones hace que jugar con teclado sea muy cómodo, aunque los juegos de plataformas siguen rindiendo mejor con un mando.'] },
      { heading: 'Cuándo SNES es la mejor opción', paragraphs: ['SNES añade colores más ricos, un sonido más detallado y juegos pensados para cuatro botones de acción y controles de hombro. Su biblioteca funciona muy bien para sesiones más largas y clásicos cooperativos.', 'Elige SNES si quieres más exploración, sistemas de combate más profundos o una mayor variedad de juegos de rol y de carreras.'] },
      { heading: 'Una forma sencilla de decidir', paragraphs: ['Empieza por NES para retos breves y concentrados. Pasa a SNES cuando quieras mundos más amplios o controles más complejos. Ambas colecciones son fáciles de explorar por género y título.'] },
    ],
    links: [{ label: 'Explora los juegos de NES', href: '/$locale/nes-games' }, { label: 'Explora los juegos de SNES', href: '/$locale/snes-games' }, { label: 'Compara otras plataformas', href: '/$locale/guides/retro-platform-comparison' }],
  },
  'retro-platform-comparison': {
    title: 'Comparativa de plataformas retro: NES, GBA, PS1 y N64',
    description: 'Compara NES, SNES, GBA, PS1 y N64 para jugar en el navegador. Mira cómo los controles, la duración de las partidas y tu dispositivo te ayudan a elegir.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Game Boy Advance se lanzó en 2001 como la consola portátil de nueva generación de Nintendo.', 'La PlayStation original se lanzó en Japón el 3 de diciembre de 1994 y usaba software en CD-ROM.', 'Nintendo 64 es una consola 3D con cartuchos cuyo joystick analógico es clave en muchos juegos.'],
    faqs: [
      { question: '¿Qué plataforma es la más fácil de jugar con teclado?', answer: 'Los juegos de NES y GBA suelen usar menos combinaciones simultáneas de teclas. N64 y muchos juegos de PlayStation se manejan mejor con un mando por el movimiento analógico y los botones adicionales.' },
      { question: '¿Una plataforma determina la compatibilidad en el navegador?', answer: 'No por sí sola. La compatibilidad depende de cada título y del reproductor integrado, así que revisa la página de cada juego antes de suponer que una plataforma se comportará igual.' },
    ],
    sources: [
      { label: 'Historia de Game Boy Advance', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
      { label: 'Historia de PlayStation en 1994', href: 'https://www.playstation.com/en-us/playstation-history/1994-ps-one/' },
    ],
    sections: [
      { heading: 'NES y SNES', paragraphs: ['NES es la mejor opción para la acción concisa de 8 bits y los retos tipo recreativa. SNES añade más botones, un diseño audiovisual más rico y aventuras más largas.'] },
      { heading: 'Game Boy Advance', paragraphs: ['GBA es un punto medio muy versátil: sesiones del tamaño de una consola portátil, buenos juegos de plataformas y una amplia biblioteca de rol. Sus juegos son fáciles de probar en el móvil o en un portátil.'] },
      { heading: 'PlayStation 1 y Nintendo 64', paragraphs: ['PS1 y N64 ofrecen mundos 3D más grandes y controles más exigentes. Están pensados para jugar en el escritorio, con una conexión estable y un mando. Consulta la página de compatibilidad cuando un título necesite un tratamiento especial.'] },
    ],
    links: [{ label: 'Explora los juegos de GBA', href: '/$locale/gba-games' }, { label: 'Explora los juegos de PS1', href: '/$locale/ps1-games' }, { label: 'Explora los juegos de N64', href: '/$locale/n64-games' }],
  },
  'game-boy-browser-guide': {
    title: 'Juegos de Game Boy en el navegador: una guía práctica',
    seoTitle: 'Juega a juegos de Game Boy y Game Boy Color online en tu navegador | POKOPIE',
    description: 'Juega a clásicos de Game Boy y Game Boy Color desde el navegador. Mira qué cambió entre las dos consolas, cómo mapear los controles y cuándo guardar.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'La Game Boy llegó al mercado en 1989 con una pantalla de 160 por 144 píxeles que dibujaba todo en cuatro tonos de gris.',
      'La Game Boy Color apareció en 1998 con paleta de color y pantalla retroiluminada, y conservó los mismos ocho botones.',
      'Una Game Boy Color ejecuta los cartuchos de la Game Boy original, así que las dos bibliotecas comparten el mismo reparto de controles.',
    ],
    faqs: [
      { question: '¿Necesito instalar un emulador para jugar a juegos de Game Boy en el navegador?', answer: 'No. Los títulos admitidos se abren desde su propia página de juego en un navegador actualizado, así que no hay nada que instalar ni ninguna cuenta que crear antes de empezar.' },
      { question: '¿Los juegos de Game Boy y los de Game Boy Color están en la misma lista?', answer: 'Sí. La colección de Game Boy reúne ambas bibliotecas una al lado de la otra, porque la consola en color lee los cartuchos originales y las dos responden a los mismos botones.' },
      { question: '¿Funciona un juego de Game Boy en el móvil?', answer: 'Muchos funcionan. La pantalla pequeña y los pocos botones encajan bien con una pantalla táctil, pero hay títulos que esperan teclado o mando, así que lee la nota de compatibilidad de la página del juego antes de empezar.' },
      { question: '¿Puedo guardar mi progreso en un juego de Game Boy?', answer: 'Depende del título. Algunos se guardan solos, otros mantienen únicamente la sesión actual y el reproductor del navegador puede ofrecer un guardado rápido aparte. Prueba a guardar y cargar antes de meterte en una aventura larga.' },
    ],
    sources: [
      { label: 'Historia del hardware de Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
    ],
    sections: [
      { heading: 'Qué cambiaron de verdad las dos consolas', paragraphs: ['La Game Boy de 1989 era austera por diseño: pantalla de matriz de puntos de 160 por 144 píxeles, cuatro grises y una lista de juegos que no pedía más que una cruceta y dos botones. Esa sobriedad explica que la biblioteca tenga puzles que caben en un descanso de café y también juegos de rol que se alargan durante semanas.', 'La Game Boy Color de 1998 conservó la forma del aparato y los mismos ocho botones, y cambió la imagen. El color y la pantalla retroiluminada hicieron más legibles los juegos de plataformas y los combates de monstruos, y todo cartucho original de Game Boy siguió funcionando en ella.'] },
      { heading: 'Jugar a un juego de Game Boy en el navegador', paragraphs: ['Abre un juego desde la colección de Game Boy y el reproductor se carga dentro de la página. No hay emulador que descargar, ni instalador que ejecutar, ni cuenta que crear, y lo mismo vale para los títulos de Game Boy Color que comparten esa lista.', 'El reparto de los botones importa más que la máquina. La cruceta y los botones A y B son todo el vocabulario de la mayoría de estos juegos, así que un teclado o un mando con cruceta real se siente bien desde el primer momento. Empieza con un puzle corto o un juego de plataformas, porque te dirá si el mapeo te encaja antes de comprometerte con una aventura larga.'] },
      { heading: 'Elegir el primer juego y cuánto te lleva', paragraphs: ['Tetris DX es buena primera parada si la sesión va a ser breve: las reglas se aprenden en segundos y una ronda acaba pronto, así que compruebas enseguida si la rotación y la caída funcionan con tu equipo.', 'Pokémon Gold es la elección contraria. Es un juego de rol con un viaje largo por delante, así que conviene comprobar el guardado y la carga antes de salir del primer pueblo. Cuando tengas los controles claros, la colección está ordenada por género y por popularidad, de modo que los dos tipos de primer juego están a un clic.'] },
      { heading: 'Guardados, móviles y mandos', paragraphs: ['Las sesiones largas dependen del guardado. Algunos de estos títulos se guardan por su cuenta, otros conservan solo la sesión abierta en ese momento y el reproductor puede añadir un guardado rápido. Una prueba de guardar y cargar en los primeros diez minutos te cuesta poco y te ahorra una tarde.', 'En el móvil la pantalla táctil cubre bien la cruceta y los dos botones, porque el aparato original pedía tan poco. En un portátil, un mando con cruceta resulta más cómodo que las flechas en los juegos de acción, y para los rol largos un controlador con cable mantiene la entrada estable.'] },
    ],
    links: [{ label: 'Explora los juegos de Game Boy', href: '/$locale/game-boy-games' }, { label: 'Juega a Tetris DX', href: '/$locale/games/tetris-dx-gb-1998' }, { label: 'Juega a Pokémon Gold', href: '/$locale/games/pokemon-gold-gbc-1999' }, { label: 'Lee la guía de mandos retro', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'how-browser-game-saves-work': {
    title: 'Cómo funcionan las partidas guardadas en el navegador',
    description: 'Aprende la diferencia entre las partidas guardadas del juego y los estados de guardado del emulador. Descubre por qué importan el perfil y los datos borrados.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Una partida guardada la crea el propio sistema de guardado del juego; un estado de guardado captura la memoria del emulador en un momento concreto.', 'El almacenamiento del navegador está ligado a un sitio y a un perfil, así que la navegación privada o borrar los datos del sitio puede eliminar tu progreso local.', 'La compatibilidad de los estados de guardado puede cambiar cuando cambian el emulador integrado o el núcleo del juego.'],
    faqs: [
      { question: '¿Mi partida guardada me seguirá a otro navegador?', answer: 'Normalmente no. El almacenamiento del navegador suele estar aislado por perfil y por sitio. Usa la función de exportación cuando el reproductor te la ofrezca.' },
      { question: '¿Son lo mismo las partidas guardadas y los estados de guardado?', answer: 'No. Una partida guardada usa el sistema de guardado original del juego. Un estado de guardado captura el emulador en un momento preciso y puede ser menos portable entre versiones del reproductor.' },
    ],
    sections: [
      { heading: 'Partidas guardadas y estados de guardado', paragraphs: ['Una partida guardada la crea el juego original y suele aparecer en un punto de control, un menú o un lugar de guardado. Un estado de guardado captura la sesión actual del emulador y resulta útil antes de una sección difícil.', 'Usa las partidas guardadas para el progreso a largo plazo siempre que puedas, y los estados de guardado por comodidad durante una misma sesión.'] },
      { heading: 'Mantén tus partidas disponibles', paragraphs: ['Las partidas guardadas del navegador suelen almacenarse en el almacenamiento del sitio. No uses la navegación privada, no borres los datos del sitio ni cambies de navegador si quieres continuar la misma partida.', 'Si un reproductor ofrece una opción de exportación, guarda una copia de seguridad en un lugar seguro e impórtala solo desde el menú del reproductor.'] },
      { heading: 'Cuando falta una partida guardada', paragraphs: ['Comprueba que usas el mismo navegador y el mismo dominio, recarga el juego y revisa su menú de guardado. Si el reproductor upstream ha cambiado, puede que un formato de guardado antiguo ya no sea compatible.'] },
    ],
    links: [{ label: 'Juega a juegos de GBA', href: '/$locale/gba-games' }, { label: 'Juega a juegos de PS1', href: '/$locale/ps1-games' }, { label: 'Vuelve a la guía de juegos retro', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'wasm-arcade-review': {
    title: 'Reseña de WASM Arcade: juegos, compatibilidad y alternativas',
    seoTitle: 'Reseña de WASM Arcade: juegos, compatibilidad y alternativas | POKOPIE',
    description: 'Reseña independiente de WASM Arcade: catálogo de juegos, compatibilidad con navegadores, guardados locales, publicidad, límites y alternativas en POKOPIE.',
    publishedAt: '2026-10-13', updatedAt: '2026-10-13',
    heroImage: {
      alt: 'Ilustración original de juegos WebAssembly ejecutándose en un navegador de escritorio',
      src: '/guide-art/wasm-arcade-review.webp',
    },
    notice: 'Página editorial independiente. POKOPIE no está afiliada a WASM Arcade, ni respaldada ni patrocinada por ella. Esta página no aloja ni incrusta sus juegos.',
    externalLink: { href: 'https://wasmarcade.com/', label: 'Visita el sitio web oficial de WASM Arcade' },
    facts: [
      'WASM Arcade se describe como un archivo gratuito y no oficial de juegos de navegador, no como una tienda ni como un servicio editorial oficial.',
      'El 13 de octubre de 2026, su catálogo público indicaba 1.082 entradas repartidas entre las colecciones de PC, Neo Geo, recreativas de Capcom, clásicos de recreativa y Flash.',
      'Las cifras del catálogo, las compilaciones concretas, el comportamiento de la publicidad y la compatibilidad pueden cambiar; consulta las páginas oficiales antes de depender de un juego concreto.',
    ],
    comparison: [
      { item: 'Juegos de PC', officialDescription: 'Se listaban cinco entradas: GTA V, GTA: Vice City, GTA III, The Simpsons: Hit & Run y Minecraft.', practicalNote: 'Son las entradas más exigentes y se presentan sobre todo para navegadores de escritorio actuales.' },
      { item: 'Neo Geo', officialDescription: 'El catálogo indicaba 90 juegos.', practicalNote: 'Esta sección está organizada como una colección de recreativas emuladas, no como un conjunto de ports nativos para PC.' },
      { item: 'Recreativas de Capcom', officialDescription: 'El catálogo indicaba 62 títulos de CPS1, CPS2 y CPS3.', practicalNote: 'Los controles y el rendimiento dependen del navegador, del dispositivo y de la configuración del emulador.' },
      { item: 'Clásicos de recreativa', officialDescription: 'El catálogo indicaba 75 juegos de varias familias de hardware de recreativa.', practicalNote: 'El teclado puede servir, pero en muchos juegos de recreativa un mando resulta más cómodo.' },
      { item: 'Juegos de Flash', officialDescription: 'El catálogo indicaba 850 juegos ejecutados a través de Ruffle.', practicalNote: 'La compatibilidad con Ruffle varía porque algunas funciones originales de Flash no están implementadas en todos los juegos.' },
    ],
    sections: [
      {
        heading: '¿Qué es WASM Arcade?',
        paragraphs: [
          'WASM Arcade es un sitio web de terceros que agrupa varios tipos de juegos jugables en el navegador bajo un mismo catálogo. El nombre hace referencia a WebAssembly, una tecnología del navegador capaz de ejecutar código compilado dentro de una página web. El sitio dice que su colección incluye motores de juego nativos o reimplementados, emulación de recreativas y juegos de Flash ejecutados a través de Ruffle.',
          'Esa distinción importa. No todas las entradas usan el mismo enfoque técnico: la sección de PC cita proyectos como re3, reVC, EaglercraftX y otras compilaciones de WebAssembly, mientras que el catálogo de recreativas usa EmulatorJS con FinalBurn Neo y la sección de Flash usa Ruffle. Por eso, “WASM Arcade” es el nombre del sitio web, no un único emulador o motor universal.',
        ],
      },
      {
        heading: '¿Qué juegos hay listados en WASM Arcade?',
        paragraphs: [
          'El catálogo oficial indicaba 1.082 entradas cuando se revisó esta página el 13 de octubre de 2026. La mayoría eran juegos de Flash, seguidos de títulos de Neo Geo, Capcom y otras recreativas. La pequeña sección de PC llamó la atención al listar juegos 3D y de sandbox conocidos.',
          'Trata esas cifras como una foto fechada, no como una promesa permanente. El sitio cambiaba durante la revisión: distintas páginas oficiales mostraban brevemente totales diferentes, y su catálogo puede añadir, quitar o reclasificar juegos. Usa la página oficial de la colección para ver la lista actual, en lugar de suponer que todos los títulos citados aquí seguirán disponibles.',
        ],
      },
      {
        heading: 'Compatibilidad con navegadores y requisitos del dispositivo',
        paragraphs: [
          'La colección oficial de PC recomienda una versión actual de Chrome, Edge o Firefox en un escritorio o portátil, con teclado y ratón o con un mando. Su página de información también menciona Safari 15.4 o posterior para la compatibilidad general con WebAssembly y WebGL 2, pero describe Chrome, Edge y Firefox de escritorio como la mejor opción para las compilaciones de GTA.',
          'El rendimiento real no se puede predecir solo con la compatibilidad del navegador. Una página puede superar la prueba de WebAssembly y aun así ir lenta por la velocidad de la CPU, los controladores gráficos, la memoria disponible, los límites térmicos, las extensiones o el tamaño de los datos del juego. POKOPIE no ha realizado pruebas de rendimiento independientes de las compilaciones de WASM Arcade, así que esta reseña no asigna puntuaciones de fotogramas por segundo ni de velocidad de carga.',
        ],
      },
      {
        heading: 'Carga, caché y comportamiento de las partidas guardadas',
        paragraphs: [
          'WASM Arcade dice que los datos de los juegos se pueden transmitir y quedar en caché en el navegador, lo que significa que la primera visita puede esperar más datos que una visita posterior. No existe una cifra única fiable de tiempo de carga porque el tamaño del juego, el estado del servidor, la velocidad de la conexión, el estado de la caché y el rendimiento del dispositivo influyen en el resultado.',
          'Según las páginas de privacidad y de información del sitio, las partidas guardadas se almacenan en el navegador y algunas páginas ofrecen un Save Manager para exportar e importar. Borrar los datos del sitio, usar otro perfil de navegador o cambiar de dispositivo puede eliminar el acceso a tu progreso local. Exporta las partidas importantes cuando esa opción esté disponible, en lugar de tratar el almacenamiento del navegador como una copia permanente.',
        ],
      },
      {
        heading: 'Publicidad y privacidad: qué hay que tener en cuenta',
        paragraphs: [
          'Según el sitio, no hace falta una cuenta para navegar o jugar. Su política de privacidad dice que usa publicidad para sostener el alojamiento e identifica a Google AdSense y Monetag como socios. También indica que pulsar Play puede abrir una página patrocinada en otra pestaña y que navegar por las páginas puede abrir una pestaña publicitaria tras un clic.',
          'Este comportamiento conviene tenerlo en cuenta antes de abrir un juego, sobre todo en un dispositivo compartido. Revisa la política de privacidad vigente, mantén activados los controles de ventanas emergentes del navegador y cierra cualquier pestaña patrocinada inesperada en lugar de introducir datos en ella. POKOPIE no puede verificar ni controlar los anuncios de terceros que muestra otro sitio web.',
        ],
      },
      {
        heading: 'Propiedad, ports y disponibilidad',
        paragraphs: [
          'WASM Arcade declara que no es oficial, que no posee los juegos listados y que no está afiliada a sus editores ni a los titulares de los derechos. También publica un proceso de derechos de autor y retirada de contenido. El trabajo con motores de código abierto no convierte automáticamente en libremente redistribuible el arte, el audio, los mapas o el resto de datos originales de un juego.',
          'Para quien visita el sitio, la regla práctica es sencilla: no supongas que la disponibilidad en el navegador zanja las cuestiones de propiedad o de licencias. Respeta los requisitos que se muestran para cada compilación, usa archivos solo cuando tengas derecho a usarlos y espera que las entradas desaparezcan si un mantenedor o un titular de derechos cambia la disponibilidad.',
        ],
      },
      {
        heading: 'Alternativas a WASM Arcade en POKOPIE',
        paragraphs: [
          'POKOPIE no replica la biblioteca de WASM Arcade. Ofrece otra forma de jugar en el navegador: colecciones por plataforma de NES, SNES, GBA, PS1, N64, Genesis y recreativas, además de enlaces verificados por separado a LibreQuake y Surfd y un juego original de Word Ladder.',
          'Elige WASM Arcade cuando quieras revisar su catálogo actual de PC, recreativas o Flash. Elige POKOPIE cuando quieras descubrir por plataformas, información de cada juego, consejos de compatibilidad y recomendaciones de juegos retro relacionados. Ninguno de los dos catálogos debería sustituir a una edición comercial oficial cuando esta sea necesaria.',
        ],
      },
    ],
    faqs: [
      { question: '¿WASM Arcade forma parte de POKOPIE?', answer: 'No. WASM Arcade es un sitio web de terceros independiente. POKOPIE no lo gestiona, no aloja su catálogo y no controla su disponibilidad ni su publicidad.' },
      { question: '¿Puedo jugar a los juegos de WASM Arcade en el móvil?', answer: 'La compatibilidad varía según el juego. El sitio recomienda Chrome, Edge o Firefox de escritorio para su colección de PC, aunque dice que algunas compilaciones de GTA ofrecen controles táctiles. Un móvil compatible con WebAssembly no garantiza un rendimiento fluido.' },
      { question: '¿WASM Arcade requiere una descarga?', answer: 'El sitio presenta sus juegos como jugables en el navegador sin un instalador tradicional. Los datos del juego aún tienen que transferirse al navegador y pueden quedar en caché local, así que “sin descarga” no significa sin uso de datos ni de almacenamiento.' },
      { question: '¿Dónde se guardan las partidas de WASM Arcade?', answer: 'El sitio dice que las partidas se guardan en el navegador, principalmente mediante IndexedDB, y que el almacenamiento local se usa para algunos ajustes. Borrar los datos del sitio puede eliminarlas, así que usa la función de exportación cuando esté disponible.' },
      { question: '¿Todos los juegos de WASM Arcade son ports nativos de WebAssembly?', answer: 'No. El catálogo combina varios enfoques: ports de motores o reimplementaciones, emulación de recreativas mediante EmulatorJS y FinalBurn Neo, y reproducción de Flash con Ruffle.' },
      { question: '¿Ha probado POKOPIE todos los juegos de WASM Arcade?', answer: 'No. Esta página revisa el catálogo público y la documentación oficial a fecha de 13 de octubre de 2026. No afirma haber probado de forma independiente el rendimiento de cada compilación.' },
    ],
    sources: [
      { label: 'Inicio oficial de WASM Arcade y catálogo actual', href: 'https://wasmarcade.com/' },
      { label: 'Colección de juegos de PC de WASM Arcade', href: 'https://wasmarcade.com/pc-games' },
      { label: 'Información y descripción técnica de WASM Arcade', href: 'https://wasmarcade.com/about' },
      { label: 'Política de privacidad de WASM Arcade', href: 'https://wasmarcade.com/privacy' },
      { label: 'Términos del servicio de WASM Arcade', href: 'https://wasmarcade.com/terms' },
      { label: 'Guía de Google sobre contenido útil', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
    ],
    links: [
      { label: 'Juega a Freedoom Online', href: '/en/games/freedoom-online' },
      { label: 'Explora las recreativas de POKOPIE', href: '/$locale/arcade-games' },
      { label: 'Lee la guía de juegos retro en el navegador', href: '/$locale/guides/browser-retro-gaming-guide' },
      { label: 'Comprueba la compatibilidad del navegador', href: '/$locale/ps1-compatibility' },
    ],
  },
  'gta-games-browser-guide': {
    title: 'Cómo jugar a los juegos de GTA en el navegador: controles, guardados y rendimiento',
    seoTitle: 'Cómo jugar a los juegos de GTA online en tu navegador | POKOPIE',
    description: 'Juega a GTA en el navegador con confianza. Configura los controles, guarda tu progreso, entiende los tiempos de carga y elige el Grand Theft Auto ideal para tu dispositivo.',
    publishedAt: '2026-12-06', updatedAt: '2026-12-06',
    notice: 'POKOPIE aloja ports de navegador y emulaciones de las ediciones originales. Grand Theft Auto y los nombres de los juegos usados aquí pertenecen a Rockstar Games. Esta guía es independiente y no está afiliada ni respaldada por Rockstar Games.',
    facts: [
      'GTA: Vice City funciona en POKOPIE como un port HTML5 basado en el código revcDOS, así que se abre en una pestaña del navegador y va transmitiendo el mapa mientras conduces, en lugar de tener que descargar antes un juego de consola entero.',
      'Ese port conserva todas las misiones de la edición de 2002 y añade un gestor de guardados que puede subir archivos de guardado .b existentes de un PC o una PS2 y descargar copias de seguridad.',
      'Grand Theft Auto, Grand Theft Auto 2 y London 1969 son las entradas de PlayStation con vista cenital de la serie, mientras que Chinatown Wars es la entrada de Nintendo DS.',
      'Jugar en el navegador depende de WebAssembly y WebGL 2. IndexedDB, la memoria compartida, la entrada de mando y el soporte de pantalla completa mejoran los guardados, el rendimiento y el manejo, pero no son obligatorios para empezar una partida.',
    ],
    sections: [
      {
        heading: 'Elige el GTA adecuado para tu navegador',
        paragraphs: [
          'GTA: Vice City es la entrada más fluida de la web. Es un port nativo del navegador y no una emulación de consola, el mapa se va transmitiendo mientras conduces y el juego incluye todas las misiones de la edición original. Si quieres el mundo abierto sin una larga primera carga, empieza aquí.',
          'Los otros cuatro títulos son más antiguos y de menor alcance, y cada uno tiene su propio carácter. Grand Theft Auto y Grand Theft Auto 2 son juegos de PlayStation con vista cenital en los que la ciudad es el puzle: coges trabajo en las cabinas de teléfono, recorres las calles en coche y te mantienes lejos de la policía. London 1969 traslada esas mismas ideas al Londres de los años 60 y luego te manda al campo. Chinatown Wars es la entrada para consola de mano, basada en trabajos cortos en Liberty City, y fue diseñada para una pantalla táctil.',
          'Los cinco son jugables hoy en el navegador. La diferencia es el esfuerzo de configuración, no la disponibilidad: una entrada de consola necesita algo más de carga y una pantalla mayor, mientras que el port HTML5 arranca casi al momento.',
        ],
      },
      {
        heading: 'Configura los controles antes de la primera misión',
        paragraphs: [
          'En GTA: Vice City el volante, el acelerador y el freno de mano están asignados al teclado. Gira con las flechas o con A y D, acelera con W o con la flecha arriba y pulsa Espacio para frenar. Haz clic dentro del área del juego primero, porque un campo de búsqueda o la barra de direcciones con el foco se quedan con las teclas en lugar de dejárselas al coche.',
          'Un mando también funciona, pero la asignación depende del título y del navegador. Conecta el pad antes de que empiece el juego para que el reproductor lo detecte y confirma en el menú de controles del reproductor los botones de dirección, confirmación, cancelación, Start y Select antes de salir conduciendo. Las entradas de PlayStation se diseñaron con un botón de hombro y un botón de acción, así que un pad se parece más al original que el teclado.',
          'Los juegos con vista cenital necesitan menos comandos de los que parecen. El movimiento es direccional, un botón confirma el trabajo de una cabina de teléfono y el nivel de búsqueda solo te pide que cambies de vehículo o que te libres de la patrulla. Aprende la ciudad con el teclado primero y luego cambia al mando para las sesiones largas a tu ritmo.',
        ],
      },
      {
        heading: 'Guarda tu progreso y haz una copia de seguridad',
        paragraphs: [
          'El port de Vice City conserva el sistema de guardado de la edición de 2002 y añade un gestor de guardados en el menú del juego. Ese menú es donde subes un archivo de guardado .b existente de un PC o una PS2 y donde descargas una copia de seguridad de tu progreso actual, así que perder una sesión no significa perder la historia.',
          'Prueba a guardar y a cargar una vez antes de una sesión larga. Si la carga funciona, el almacenamiento está en buen estado y puedes seguir jugando con confianza. Si no funciona, exporta una copia de seguridad cuanto antes, porque la próxima visita puede no encontrar la partida local.',
          'Las entradas de consola guardan su progreso en la capa de emulación, así que trátalas como cualquier otro juego del navegador: la partida vive en el almacenamiento del sitio del perfil de navegador que estés usando. Borrar los datos del sitio, cambiar de navegador o abrir una ventana privada elimina el acceso a ella. Exporta una copia cuando el reproductor te lo ofrezca y guarda el archivo en un lugar seguro.',
        ],
      },
      {
        heading: 'Entiende los tiempos de carga',
        paragraphs: [
          'Un juego del navegador sigue teniendo que descargar sus datos. El port de Vice City carga un motor WebAssembly en segundos y va transmitiendo el mapa mientras conduces, así que la primera misión empieza mucho antes de que toda la ciudad esté cargada. Las entradas de PlayStation necesitan más recursos antes del primer fotograma, así que una pausa breve en una conexión lenta es normal y no significa que el juego haya fallado.',
          'Cuando un juego va a tirones, la causa suele ser el navegador y no el juego. Cierra las pestañas que no estés usando, mantén la pestaña del reproductor en primer plano mientras arranca y activa la aceleración por hardware en los ajustes del navegador. Las extensiones que reescriben las páginas y los modos de ahorro de energía consumen fotogramas.',
          'La prueba de compatibilidad de PS1 de este sitio indica las funciones exactas que tu navegador expone, así que puedes distinguir una implementación que falta de WebAssembly o WebGL 2 de un disco lento. Ejecuta la prueba antes de una sesión larga, no después del primer tirón.',
        ],
      },
      {
        heading: 'Juega bien a los títulos antiguos de PlayStation y DS',
        paragraphs: [
          'Los tres primeros juegos tienen vista cenital, y eso cambia tu enfoque. No sigues una cámara desde detrás de un coche; lees toda la calle de una vez, y por eso la distribución del mapa importa más que la velocidad. Aprende primero los atajos entre las cabinas de teléfono y los garajes de pintura rápida, y después faced los trabajos más difíciles.',
          'London 1969 esconde recogidas de sobornos por toda la ciudad. Bajan el nivel de búsqueda sin necesidad de una persecución y son la diferencia entre un trabajo de dos minutos y una fuga de cinco. En Chinatown Wars el mismo trabajo corresponde a un taller de pintura que cambia el color de tu coche, que es la respuesta de la consola de mano al garaje.',
          'Chinatown Wars también se apoya en la pantalla táctil para robar coches y lanzar cócteles molotov. En un escritorio esas acciones se asignan al teclado o al ratón, así que revisa el menú de controles del reproductor antes de empezar un trabajo de pandilla. El juego está pensado para misiones cortas, así que es buena segunda sesión más que una noche entera.',
        ],
      },
      {
        heading: 'Lo que las versiones de navegador no incluyen',
        paragraphs: [
          'El port HTML5 de Vice City conserva las misiones y el mundo abierto de la edición original. Lo que no puede reproducir es el hardware que rodea al juego: la tarjeta de memoria de la era de PlayStation, el audio en CD de la banda sonora original y la segunda pantalla y el estilete de la Nintendo DS.',
          'Ese es un límite normal de jugar en el navegador, no un defecto del port. También significa que los consejos sobre guardados, controles y rendimiento de esta guía importan más de lo que importarían en una consola, porque el navegador es la única capa que puedes cambiar de verdad. Actualiza el navegador, mantén el reproductor en primer plano, guarda antes de una sesión larga y exporta una copia de seguridad; el resto de la experiencia sigue de cerca el diseño original.',
        ],
      },
    ],
    faqs: [
      { question: '¿Puedo jugar a los juegos de GTA en el navegador?', answer: 'Sí. GTA: Vice City funciona como un port HTML5 en una pestaña del navegador, y Grand Theft Auto, Grand Theft Auto 2, London 1969 y Chinatown Wars se abren en el reproductor de POKOPIE. No necesitas consola ni descargas, aunque las entradas de consola tardan un momento en cargar sus recursos antes del primer fotograma.' },
      { question: '¿Qué juego de GTA debería jugar primero?', answer: 'Empieza por GTA: Vice City. Es el mundo abierto más moderno del grupo, arranca casi al momento y viene con un gestor de guardados. Después juega a Grand Theft Auto o Grand Theft Auto 2 para ver cómo empezó la serie, con la ciudad vista desde arriba y el sistema de estrellas de búsqueda que todo juego posterior copió.' },
      { question: '¿Cómo guardo GTA: Vice City en el navegador?', answer: 'El port conserva el menú de guardado de la edición de 2002 y añade un gestor de guardados en el menú del juego. Puede subir un archivo de guardado .b existente de un PC o una PS2 y descargar una copia de seguridad de tu progreso. Guarda y carga una vez antes de una sesión larga y recuerda que borrar los datos del navegador elimina la partida local.' },
      { question: '¿Funcionan los juegos de GTA de PlayStation en un móvil?', answer: 'Son jugables, pero necesitan una pantalla mayor y una conexión estable. Las entradas de PlayStation con vista cenital y Chinatown Wars están pensadas para una pantalla y un mando, así que un escritorio con teclado o mando es la mejor opción. El port de Vice City ofrece controles táctiles en el móvil.' },
      { question: '¿Por qué GTA va lento en mi navegador?', answer: 'La mayoría de las ralentizaciones vienen del navegador, no del juego. Cierra las pestañas que no uses, mantén la del reproductor en primer plano mientras arranca, activa la aceleración por hardware y revisa las extensiones que modifican las páginas. La prueba de compatibilidad de PS1 de este sitio muestra si WebAssembly, WebGL 2 y las demás funciones que expone tu navegador están realmente disponibles.' },
    ],
    sources: [
      { label: 'Portal oficial de Grand Theft Auto de Rockstar Games', href: 'https://www.rockstargames.com/gta' },
      { label: 'Resumen del videojuego Grand Theft Auto (1997)', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_(video_game)' },
      { label: 'Resumen de Grand Theft Auto 2', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_2' },
      { label: 'Resumen de Grand Theft Auto: London 1969', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_London_1969' },
      { label: 'Resumen de Grand Theft Auto: Vice City', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Vice_City' },
      { label: 'Resumen de Grand Theft Auto: Chinatown Wars', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Chinatown_Wars' },
    ],
    links: [
      { label: 'Explora todos los juegos de GTA', href: '/$locale/gta-games' },
      { label: 'Juega a GTA: Vice City online', href: '/$locale/games/vice-city-html5-2002' },
      { label: 'Explora los juegos de PS1', href: '/$locale/ps1-games' },
      { label: 'Cómo funcionan las partidas guardadas en el navegador', href: '/$locale/guides/how-browser-game-saves-work' },
      { label: 'Guía de mandos para juegos retro', href: '/$locale/guides/retro-game-controller-guide' },
    ],
  },
}

export const esUi: GuidesUiCopy = {
  indexTitle: 'Guías de juegos retro',
  indexDescription:
    'Lee las guías de POKOPIE sobre plataformas retro, teclado y mando, guardados en el navegador y compatibilidad. Compara opciones antes de elegir tu próximo juego.',
  indexIntro: 'Referencias claras y prácticas para jugar a clásicos en el navegador.',
  readGuide: 'Leer guía',
  breadcrumbHome: 'Inicio',
  breadcrumbGuides: 'Guías',
  byline: 'Por el equipo editorial de POKOPIE · Actualizado el {date}',
  catalogTitle: 'Foto del catálogo',
  catalogNote: 'Listados oficiales públicos revisados el {date}. Las cifras y la disponibilidad pueden cambiar.',
  columnCollection: 'Colección',
  columnOfficial: 'Listado oficial',
  columnPractical: 'Nota práctica',
  faqTitle: 'Preguntas frecuentes',
  relatedTitle: 'Explora páginas relacionadas',
  sourcesTitle: 'Fuentes',
  disclaimer:
    'El comportamiento del navegador, los controles y el soporte de los guardados dependen del reproductor integrado actual y de cada juego.',
}
