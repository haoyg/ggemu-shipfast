import type { EditorialPostCopy, EditorialUiCopy } from '../types'

export const esEditorialPosts: Record<string, EditorialPostCopy> = {
  'how-to-play-roms-in-browser': {
    title: 'Cómo jugar ROMs en el navegador: controles, guardados y compatibilidad',
    excerpt: 'Descubre cómo funcionan los reproductores de juegos retro en el navegador, cómo revisar los controles y los guardados y qué comprobar en tu dispositivo antes de una sesión larga.',
    content: `Un reproductor de juegos retro en el navegador puede ejecutar un juego compatible sin pedirte que instales un emulador de escritorio aparte. La página web ofrece la interfaz del reproductor, mientras que el juego cargado sigue respetando los controles, el sistema de guardado y las limitaciones de su plataforma original. Antes de empezar, revisa la versión exacta del juego, la asignación de teclas y las opciones de guardado en lugar de suponer que todas las páginas se comportan igual.

Esta guía explica el proceso sin ofrecer descargas de ROM. Usa solo archivos de juegos y servicios que puedas usar legalmente. Las páginas de juegos de POKOPIE indican la entrada disponible en el navegador y las notas de versión; no hacen que todos los accesorios, servicios de red o funciones de consola originales funcionen en un navegador moderno.

## Elige el juego y la plataforma exactos

Empieza por la página de detalle del juego y no por una ventana de reproductor genérica. Lee la plataforma indicada, el año de lanzamiento, el idioma y las notas de versión. Un título puede tener ediciones separadas de NES, SNES, Game Boy Advance, Nintendo 64, PlayStation o arcade, con distintos controles, niveles y sistemas de guardado.

No supongas que un nombre conocido identifica la versión exacta. Paperboy en Nintendo 64 no es la misma versión que el juego de arcade o el de NES. Donkey Kong en NES omite una pantalla de la versión completa de arcade. Una página del navegador debe describir la edición cargada en lugar de mezclar datos de todas las versiones.

Usa las colecciones por plataforma de POKOPIE para acotar la biblioteca:

https://pokopie.com/es/nes-games

https://pokopie.com/es/snes-games

https://pokopie.com/es/gba-games

https://pokopie.com/es/n64-games

https://pokopie.com/es/ps1-games

## Inicia el reproductor y dale el foco

Haz clic en el botón Play visible y espera a que el reproductor termine de cargar. Algunas páginas tienen un botón de inicio en la página de detalle y otro dentro del reproductor. Completa una sola vez cada paso visible en lugar de hacer clic repetidamente mientras todavía se cargan los datos del juego.

Haz clic dentro del área del juego antes de usar el teclado. Si el foco está en un campo de búsqueda, en la barra de direcciones o en la página circundante, las flechas y las letras pueden mover la página en lugar del juego. Abre el menú de controles del reproductor e identifica direcciones, confirmar, cancelar, Inicio, Select y cualquier botón de hombro o de crédito de arcade.

La asignación de teclas varía según el reproductor y la plataforma. Un ejemplo habitual en algunas versiones verificadas de POKOPIE es W/A/S/D para las direcciones, K para el botón A original, J para B y Enter para Inicio, pero no es un esquema universal. Los juegos de lucha, los de Nintendo 64 y los puzles nativos del navegador pueden usar asignaciones distintas.

## Prueba los controles antes de una sesión larga

Usa la pantalla de título o una zona inicial segura para probar una acción a la vez. Confirma el movimiento, la acción principal, cancelar y la pausa. En un juego de lucha, identifica todos los botones de ataque. En un juego de arcade, comprueba si necesita una entrada de crédito antes de Inicio. En un juego de Nintendo DS, verifica cómo muestra el reproductor las dos pantallas y expone la entrada táctil.

Si hay un mando moderno conectado, revisa el puerto seleccionado y la asignación del Jugador 1. Que el navegador lo detecte no demuestra que el jugador correcto ni todos los botones estén asignados. Prueba el movimiento y una acción antes de confiar en el mando.

Los controles táctiles dependen del reproductor. Una superposición en el móvil puede omitir botones que necesita un mando original, y algunos juegos de origen restringen explícitamente el uso en teléfono. Un cambio de idioma del sitio no elimina una limitación del dispositivo impuesta por el reproductor cargado.

## Entiende los guardados del juego, los estados de guardado y el almacenamiento del navegador

Un guardado dentro del juego lo crea el menú del propio juego. Un estado de guardado captura el estado actual de la máquina del emulador. Son cosas distintas y una no garantiza que la otra esté disponible.

Después de avanzar un poco, crea un guardado de prueba con el método que ofrece la página. Vuelve a cargarlo antes de comprometerte con una sesión larga. Si el reproductor ofrece exportar o descargar los datos de guardado, conserva una copia de seguridad antes de borrar los datos del navegador, cambiar de perfil o pasar a otro dispositivo.

El almacenamiento del navegador puede estar ligado al dominio y al perfil actuales. La navegación privada, la limpieza del almacenamiento y los ajustes de privacidad del navegador pueden eliminar o aislar tu progreso. No borres los datos del sitio como primera respuesta a un problema de carga.

Lee la guía específica sobre guardados:

https://pokopie.com/es/guides/how-browser-game-saves-work

## Soluciona pantallas negras, sonido ausente y teclas que no responden

Una pantalla negra puede significar que el reproductor todavía está cargando, que espera que pulses Inicio, que está bloqueado por un dispositivo no compatible o que no logra descargar un recurso del juego. Espera al paso de carga visible y después compara con un juego más pequeño para saber si el problema afecta a un título o a toda la conexión.

Para el sonido ausente, interactúa primero con el reproductor. Los navegadores modernos pueden retrasar el audio hasta que haya una interacción del usuario. Luego revisa el volumen del reproductor, la pestaña silenciada, la salida del sistema operativo y el dispositivo Bluetooth conectado.

Para las teclas que no responden, haz clic en el reproductor, vuelve a abrir su asignación de controles y comprueba que ningún otro campo de entrada tenga el foco. Recarga solo después de proteger los datos de guardado. Si el fallo continúa, anota la URL del juego, el navegador, el dispositivo y el mensaje visible.

Usa la guía de solución de problemas:

https://pokopie.com/es/blog/browser-game-black-screen-no-sound-controls-fix

## Conoce qué funciones originales podrían no funcionar

Jugar en el navegador no reproduce automáticamente los accesorios de hardware originales ni los servicios de red ya discontinuados. El Pokéwalker de Pokémon HeartGold usaba comunicación por infrarrojos con una Game Card física de Nintendo DS. Nintendo Wi-Fi Connection para el software de Nintendo DS dejó de estar disponible en 2014. Estas funciones no deben anunciarse como disponibles solo porque el juego principal arranca.

La misma cautela aplica a las pistolas de luz, los Affordable, los cables de conexión, las tarjetas de memoria, los puertos de multijugador local y los controles analógicos. La página de detalle debería indicar las limitaciones conocidas; si no, prueba la función necesaria antes de invertir tiempo en el juego.

## Lista rápida para jugar en el navegador

1. Confirma el título, la plataforma, el idioma y la versión del juego.
2. Abre el reproductor y espera a que termine la carga.
3. Enfoca el área del juego y revisa los controles actuales.
4. Prueba el movimiento, las acciones, Inicio y la pausa.
5. Revisa funciones específicas del dispositivo como el táctil, la entrada analógica o las dos pantallas.
6. Crea y restaura un pequeño guardado de prueba.
7. Conserva una exportación o copia de seguridad si el reproductor lo permite.
8. Considera no disponibles las funciones originales de red y accesorios salvo que estén verificadas.

## Referencias técnicas

MDN explica cómo IndexedDB proporciona almacenamiento persistente en el navegador para las aplicaciones web:

https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API

La política de reproducción automática de Chrome explica por qué el audio puede esperar una interacción del usuario:

https://developer.chrome.com/blog/autoplay

EmulatorJS documenta la asignación de controles para los reproductores que usan EmulatorJS:

https://emulatorjs.org/docs4devs/control-mapping/`,
  },
  'murdoku-beginner-solving-guide': {
    title: 'Cómo resolver Murdoku: guía de deducción para principiantes',
    excerpt: 'Aprende Murdoku con un ejemplo original resuelto: registra candidatos, elimina filas y columnas, interpreta las pistas adyacentes y descubre quién estaba a solas con la víctima.',
    content: `Murdoku te pide reconstruir una escena del crimen, no llenar una cuadrícula de números. Coloca a cada persona según las pistas, manteniendo a cada persona en una fila y una columna distintas. Una vez que la disposición funciona, identifica a la persona que estuvo a solas con la víctima en la misma área. Empieza con una colocación segura y úsala para eliminar posibilidades en otros lugares.

Esta guía usa un ejemplo inventado y no la solución de un caso oficial. Para las reglas originales, consulta el puzle Courtroom imprimible de Manuel Garand. Las definiciones siguientes siguen ese caso; lee siempre la leyenda del puzle que realmente abras.

## Lee la escena antes de colocar a nadie

Busca a la víctima, las áreas con nombre, el mobiliario y la leyenda de la escena. Un área es una parte marcada de la escena; no es necesariamente toda una fila o toda una columna. Una pista sobre estar en una sala restringe a una persona a esa área, pero puede dejar varias casillas posibles.

No supongas que todas las casillas con mobiliario están bloqueadas. La leyenda de Courtroom distingue los espacios ocupables, incluidas las sillas y la alfombra, de los objetos que no se pueden ocupar, como las mesas y las plantas. Consulta la leyenda de la escena actual en lugar de aplicar una regla general a todos los objetos.

## Sigue un ejemplo original de eliminación

Imagina una escena inventada de cinco por cinco. Casey tiene dos candidatos: fila 2, columna 2 y fila 2, columna 5. Una pista confirmada coloca a Rin en la fila 4, columna 2. Rin ocupa la columna 2, así que Casey no puede usar esa columna y debe quedarse en la fila 2, columna 5.

Los candidatos de Nori son la fila 1, columna 5 y la fila 1, columna 3. Casey ya ocupa la columna 5, así que Nori queda en la fila 1, columna 3. Los candidatos de Owen son la fila 1, columna 4 y la fila 3, columna 4. Como Nori ocupa la fila 1, Owen debe estar en la fila 3, columna 4. Una pista confirmada ha producido una cadena de tres deducciones.

Solo para este ejemplo, la víctima está en la fila 5, columna 1 y el área del estudio cubre las dos filas inferiores. Rin, en la fila 4, columna 2, es la única otra persona en esa área: Casey, Nori y Owen están todos en las tres filas superiores. Por lo tanto, Rin es el asesino del ejemplo. Comprueba que las cinco personas, incluida la víctima, ocupan filas y columnas distintas antes de aceptar la conclusión.

Estos nombres, candidatos y la distribución del estudio son ficticios, no una solución secreta de un puzle publicado. Si la posición inicial de Rin fuera solo una nota tentativa, las colocaciones posteriores también serían tentativas. La cadena de deducción necesita un dato de partida confirmado.

## Mantén las notas separadas de las posiciones confirmadas

Registra todas las casillas en las que una persona podría estar hasta que las pistas dejen solo una. En la versión de escritorio integrada que se verificó previamente en POKOPIE, un clic breve registra un candidato y mantener pulsado confirma una colocación después de seleccionar a una persona. Sigue el tutorial del juego actual si los controles difieren y usa Undo para revertir una acción accidental.

Antes de confirmar una casilla, pregúntate: ¿satisface la pista de esa persona?, ¿está en una fila y una columna libres?, ¿permite la leyenda que alguien se quede ahí? Una casilla que solo supera una de esas comprobaciones sigue siendo un candidato.

## Interpreta "al lado" sin añadir casillas diagonales

En las reglas oficiales de Courtroom, al lado significa inmediatamente a la izquierda, a la derecha, arriba o abajo de un objeto, dentro de la misma área. Una casilla diagonal no cumple. Una casilla al otro lado del límite de un área tampoco cumple solo porque toque el objeto.

Para una planta que está al lado de un límite, enumera primero las casillas vecinas ortogonales. Descarta las que estén fuera del área relevante, las que la leyenda bloquee y las que estén en filas o columnas ocupadas. Esto combina la pista espacial con la regla global de colocación.

## Identifica al asesino después de comprobar la disposición

La pregunta final se refiere al área de la víctima. Encuentra a la única persona que comparte esa área con la víctima y con nadie más. No elijas a la persona más cercana de la cuadrícula ni te detengas después de una pista de aspecto sospechoso. Vuelve a comprobar cada colocación antes de enviar tu conclusión.

Si te bloqueas, vuelve al último dato confirmado y revisa las notas que dependían de él. Los errores comunes son tomar una nota por un hecho, permitir dos personas en una misma columna, contar las diagonales como "al lado" o pasar por alto un límite de área.

## Abre un caso y comprueba la compatibilidad del dispositivo

La página de detalle de POKOPIE incluye una tarjeta de inicio rápido y la entrada para jugar en el navegador. La versión integrada está pensada para escritorio. Si rechaza un teléfono, usa el enlace al sitio oficial que aparece en la página de detalle en lugar de cambiar una y otra vez el idioma del sitio.

Juega a Murdoku y lee los controles:

https://pokopie.com/es/games/murdoku-html5-2026

## Fuentes y lecturas adicionales

Puzle oficial de Courtroom y leyenda de reglas:

https://murdoku.com/pdf/the-courtroom-bw.pdf

Murdoku de Manuel Garand, con casos gratuitos en línea e imprimibles:

https://murdoku.com/?lang=en`,
  },
  'browser-game-black-screen-no-sound-controls-fix': {
    title: '¿El juego del navegador no funciona? Soluciona pantallas negras, sonido y controles',
    excerpt: 'Resuelve paso a paso los problemas del navegador: distingue la carga de una pantalla congelada, recupera el audio, enfoca el teclado y protege los guardados antes de restablecer.',
    content: `Cuando un juego del navegador deja de responder, identifica primero qué falla: la página, el reproductor, la carga del juego, el audio o la entrada. Empieza por comprobaciones reversibles. Actualizar o borrar los datos del sitio demasiado pronto puede descartar tu progreso y complicar el diagnóstico.

Esta es una secuencia de solución de problemas, no una afirmación de que se hayan probado todos los navegadores o juegos. Las comprobaciones anteriores de POKOPIE con Pokémon Emerald en el navegador llegaron a la introducción con teclado de escritorio y entrada táctil móvil; ese resultado limitado no demuestra compatibilidad con todos los títulos, mandos o modos multijugador.

## Una pantalla negra no siempre es un juego fallido

Comprueba si realmente has iniciado el reproductor. Algunas entradas muestran Play Now en la página de detalle y otro control de inicio dentro del reproductor integrado. Completa una sola vez esos pasos visibles y luego espera a ver un indicador de progreso o una pantalla de título.

Si el reproductor todavía está transfiriendo los datos del juego, deja que termine antes de pulsar Inicio repetidamente. Que una página de detalle cargue bien solo prueba que la página es accesible; el juego integrado puede depender de otro servidor o de una descarga más grande. Compara con otro título pequeño para saber si el fallo afecta a un juego o a toda la conexión.

Si la página cargada indica claramente que el dispositivo no es compatible, deja de reintentar con la misma versión integrada. La página de detalle de Murdoku, por ejemplo, ofrece un enlace al sitio oficial para quien visita desde el teléfono cuando la entrada integrada de origen solo funciona en escritorio. Un navegador de teléfono que funciona no anula la restricción de dispositivo del reproductor.

## El juego funciona pero no hay sonido

Haz clic o toca el control de inicio o de juego del propio juego. La política de reproducción automática de Chrome puede suspender el audio hasta que el usuario interactúe con la página. Luego revisa el volumen del reproductor, el estado de silencio de la pestaña del navegador y la salida seleccionada en tu dispositivo. Los auriculares Bluetooth pueden enviar el sonido a un sitio que no esperabas.

Si el sonido desaparece después de que una pestaña haya estado en segundo plano, ponla al frente y usa el control de reanudación del juego o del reproductor si está disponible. No cambies banderas experimentales del navegador para forzar la reproducción automática. Una interacción deliberada y los ajustes de sonido habituales son las primeras comprobaciones adecuadas.

## Los controles del teclado no hacen nada o desplazan la página

Haz clic dentro del reproductor antes de pulsar teclas. Si el foco está en un campo de búsqueda o en la barra de direcciones, la misma pulsación puede escribir texto o desplazar la página en lugar de llegar al juego. Abre el menú de controles del reproductor y lee la asignación para la plataforma real del juego.

En la versión de Pokémon Emerald verificada anteriormente, W/A/S/D eran las direcciones, K era A, J era B y Enter era Inicio. Son asignaciones de ejemplo para esa versión, no un esquema universal de POKOPIE. Un juego de lucha, un juego de N64 o un puzle nativo del navegador pueden usar otros controles.

Para los controles táctiles, prueba un movimiento de menú y confirma la acción antes de una sesión larga. Si un toque rápido no se registra, prueba una pulsación breve y sostenida. No supongas que el idioma de la interfaz del sitio también cambia el idioma dentro del juego.

## Se conecta un mando pero se mueve el jugador equivocado

Abre los ajustes de entrada y revisa el jugador o puerto de mando seleccionado. Que el navegador vea un gamepad no garantiza que esté asignado al Jugador 1, ni que el Jugador 2 tenga una asignación separada. Prueba por separado el movimiento y una acción de cada jugador antes de probar a los dos juntos.

Desconecta y vuelve a conectar el dispositivo si el reproductor no detecta nada y después revisa de nuevo su menú de entrada. Consulta la guía de mandos para los pasos de configuración. Estas comprobaciones no pueden añadir soporte de red a un juego que solo ofrece multijugador en el mismo dispositivo.

## Recarga solo después de proteger tu progreso

Usa el comando de guardado del juego o la función de guardado o exportación del reproductor cuando esté disponible. Confirma qué se guardó: un guardado dentro del juego y un estado de guardado del emulador son distintos. Lee la guía de guardados antes de borrar el almacenamiento, cambiar de perfil del navegador o abrir una sesión privada.

Si puedes reproducir el problema tras una actualización normal, anota la URL exacta del juego, el dispositivo, la versión del navegador, el mensaje visible y la última acción antes del fallo. Esa información es más útil que informar solo de que el sitio no funciona. Evita borrar todos los datos del navegador como primer paso de diagnóstico.

## Páginas útiles de POKOPIE

Configuración de teclado y mando:

https://pokopie.com/es/guides/retro-game-controller-guide

Estados de guardado, guardados de juego y almacenamiento del navegador:

https://pokopie.com/es/guides/how-browser-game-saves-work

Notas de entrada específicas de la versión de Pokémon Emerald:

https://pokopie.com/es/games/pokemon-emerald-gba-2004

## Fuentes técnicas

La explicación de Chrome sobre la reproducción automática y la interacción del usuario:

https://developer.chrome.com/blog/autoplay

Documentación de asignación de controles de EmulatorJS, relevante para reproductores que usan ese emulador:

https://emulatorjs.org/docs4devs/control-mapping/`,
  },
  'two-player-browser-retro-games-guide': {
    title: 'Juegos retro para dos jugadores en el navegador: guía de configuración del cooperativo local',
    excerpt: 'Elige un juego retro para dos jugadores, revisa ambas asignaciones de controles y distingue el cooperativo local del juego en línea antes de empezar una sesión en el navegador.',
    content: `Para dos personas que comparten una computadora, empieza comprobando que el juego original ofrece un modo simultáneo para dos jugadores y que el reproductor del navegador cargado expone dos conjuntos de entrada. Una etiqueta de catálogo que dice dos jugadores no prueba el multijugador en línea, y que un mando esté conectado no prueba que el Jugador 2 se haya unido.

Esta guía separa las funciones del juego original de las comprobaciones del reproductor del navegador. No presenta una partida cooperativa completa ni promete multijugador remoto. Haz la breve prueba de entrada de abajo antes de comprometerte con una sesión larga.

## Cooperativo local, turnos alternos y juego en línea

El cooperativo en el mismo dispositivo significa que ambas personas juegan en una computadora, con asignaciones de teclado separadas o mandos distintos. Los juegos por turnos también admiten dos jugadores, pero solo uno puede estar activo a la vez. El multijugador en línea necesita una función de red aparte, como una sala o un servicio de juego en red compatible; no surge automáticamente porque el juego original admita dos mandos.

Decide qué experiencia quieres antes de explorar. Para una laptop compartida, son útiles los esquemas de teclado bien separados. Para casas distintas, busca una función explícita de sala o de juego en red y sus instrucciones en lugar de intentar unirte a un juego solo local desde una segunda pestaña.

## Contra: revisa la versión exacta y el menú de dos jugadores

Contra es un buen punto de partida para una sesión de acción en pantalla compartida, pero identifica la entrada de NES en lugar de suponer que una versión de arcade tiene los mismos menús y controles. Abre la pantalla de título, selecciona el modo de dos jugadores cuando esté disponible y comprueba que las dos ranuras de jugador responden antes de avanzar.

Una comprobación en Chrome de escritorio el 15 de octubre de 2026 llegó al reproductor integrado de esta entrada y a su guía de teclado del Jugador 1: W/A/S/D para las direcciones, J para B, K para A, Shift para Select/Coin y Enter para Inicio. La comprobación no estableció una entrada independiente del Jugador 2. Trátala como una prueba de inicio y controles, no como una partida cooperativa verificada ni como una promesa de que exista un segundo esquema de teclado.

Mantén a los dos personajes visibles y coordina el movimiento a medida que avanza la pantalla. Antes de una partida seria, prueba el salto y el ataque de cada jugador por separado y juntos. Si un personaje nunca se une, revisa las asignaciones de Inicio y de acción del Jugador 2 en lugar de pulsar una y otra vez los controles del Jugador 1.

Abre la entrada de Contra para NES:

https://pokopie.com/es/games/contra-nes-1988

## Yan Loong Legend 2: elige The Double Dragon

La colección oficial de Creetor identifica The Double Dragon como la versión de la serie que introdujo el juego para dos jugadores. No sustituyas el primer capítulo ni 2nd Impact solo porque los nombres sean parecidos. La versión importa más que la etiqueta general de la serie.

Es juego cooperativo local. Revisa las instrucciones de la versión cargada para los controles de movimiento, ataque y salto de ambos jugadores. Los esquemas de teclado y el comportamiento del contenedor pueden variar, así que esta guía no inventa una asignación para el segundo jugador ni anuncia una sala en línea que no se ha verificado.

Abre The Double Dragon:

https://pokopie.com/es/games/yanlong-chuanshuo-2-shuang-long-flash-2009

## Haz una breve prueba de entrada antes de jugar

Primero, lee la pantalla de controles del propio juego o el menú de entrada del reproductor. Identifica al Jugador 1 y al Jugador 2, incluidos sus controles de Inicio o de unirse. Confirma qué opción de menú lanza una partida simultánea en lugar de un modo de turnos alternos.

Segundo, haz que el Jugador 1 se mueva y ejecute una acción mientras el Jugador 2 no hace nada. Luego invierte la prueba. Si una entrada mueve a los dos personajes, revisa las asignaciones de puerto y las teclas solapadas. Si solo responde un personaje, comprueba si el segundo realmente se ha unido.

Tercero, mueve a los dos personajes y ejecuta acciones a la vez. Algunos teclados no registran ciertas combinaciones de teclas mantenidas. Si los controles fallan solo cuando ambas personas pulsan varias teclas, prueba otro esquema o mandos con asignaciones separadas si el reproductor cargado lo admite. No supongas que cambiar de navegador añadirá hardware de entrada no compatible.

## Lo que una prueba exitosa demuestra y lo que no

Que dos personajes respondan de forma independiente demuestra la ruta básica de entrada en el mismo dispositivo para esa versión y esa configuración. No demuestra que las fases posteriores, los guardados, todos los mandos o otro dispositivo se comporten igual. Una pantalla de título que muestra una opción de dos jugadores es una prueba más débil que ver responder a ambos personajes.

Para teléfonos, verifica explícitamente la compatibilidad táctil con dos jugadores. Una superposición táctil pensada para una persona no es automáticamente una forma práctica de que dos personas compartan la pantalla. Jugar en escritorio con controles bien separados es la configuración más sencilla de investigar primero.

## Fuentes y ayuda relacionada

La página oficial de la serie en Konami distingue las entradas de arcade, NES y Famicom:

https://www.konami.com/games/50th/ac/contra/asia/en/

La colección oficial de Creetor describe The Double Dragon y su función de dos jugadores:

https://store.steampowered.com/app/2615380/12/

EmulatorJS documenta asignaciones de jugador distintas; esto solo aplica cuando el reproductor cargado usa EmulatorJS:

https://emulatorjs.org/docs4devs/control-mapping/

Lee la guía de configuración de mandos:

https://pokopie.com/es/guides/retro-game-controller-guide

Si el sonido o los controles fallan antes de que se una el segundo jugador:

https://pokopie.com/es/blog/browser-game-black-screen-no-sound-controls-fix`,
  },
  'best-contra-games-to-play-online': {
    title: 'Los mejores juegos de Contra para jugar en línea: NES, SNES y Sega Genesis',
    excerpt: 'Compara Contra en NES, Super Contra, Contra III y Contra: Hard Corps, y luego elige el juego del navegador adecuado según la dificultad, la plataforma y tu estilo de juego.',
    content: `El mejor juego de Contra para empezar depende del tipo de sesión que quieras. Contra en NES es la introducción más clara a la serie. Super Contra mantiene el formato de ocho bits pero cambia las fases y el reto. Contra III: The Alien Wars es la opción de 16 bits más rápida, mientras que Contra: Hard Corps ofrece rutas bifurcadas y un enfoque distinto de Sega Genesis.

Esta comparación cubre las versiones enlazadas actualmente desde POKOPIE. La disponibilidad en el navegador, las asignaciones de controles y el soporte para dos jugadores pueden cambiar según el reproductor cargado, así que abre la página de cada juego y prueba sus controles actuales antes de una partida seria.

## Empieza con Contra de NES para la fórmula clásica

La versión de NES es el lugar más sencillo para entender el bucle básico de Contra: avanzar por las fases de desplazamiento lateral y por las que se ven desde atrás, esquivar el fuego enemigo, recoger mejoras de armas y aprender la posición de los peligros que se repiten. Sigue siendo exigente, pero su estructura facilita entender por qué falló una partida.

Abre la página revisada de Contra para NES:

https://pokopie.com/es/games/contra-nes-1988

Usa esta versión cuando quieras el punto de partida más reconocible, un camino más corto hacia la serie y una página con controles dedicados, contexto de versión y notas de solución de problemas en el navegador. Antes de elegir el modo de dos jugadores, confirma que el reproductor actual expone entradas separadas para ambos; que el juego original admita a dos personas no garantiza que lo haga cualquier configuración del navegador.

## Elige Super Contra para otro reto de NES

Super Contra es una entrada de NES aparte, no un ajuste de dificultad dentro del primer juego. Mantiene el enfoque de correr y disparar mientras cambia las fases, los patrones de enemigos y las secciones cenitales. Quienes ya entienden el movimiento y la recogida de armas del primer juego pueden usarlo como el siguiente paso de ocho bits.

Abre Super Contra:

https://pokopie.com/es/games/super-contra-nes-1988

Revisa la pantalla de título y la asignación de jugadores antes de aplicar una guía escrita para Contra de NES. Nombres parecidos no significan que los diseños de fase, los jefes o las posiciones seguras sean intercambiables.

## Elige Contra III para una acción de SNES más rápida

Contra III: The Alien Wars es la opción de 16 bits de este grupo. Aumenta la intensidad visual y usa mecánicas asociadas al mando de Super Nintendo, así que la asignación en el navegador merece atención antes de jugar. Verifica cada botón de acción, Inicio y cualquier función de los botones de hombro que muestre el reproductor actual.

Abre Contra III:

https://pokopie.com/es/games/contra-iii-the-alien-wars-snes-1992

Elígelo cuando quieras una presentación más agresiva y te sientas cómodo aprendiendo un esquema de controles más denso. Si la página se desplaza al pulsar una dirección, vuelve a hacer clic dentro del reproductor y reabre el menú de controles.

## Prueba Contra: Hard Corps por las rutas bifurcadas de Genesis

Contra: Hard Corps es la opción de Sega Genesis. Sus personajes jugables y sus rutas lo hacen menos adecuado como sustituto directo del original de NES, pero más interesante cuando quieras repetir partidas con caminos distintos.

Abre Contra: Hard Corps:

https://pokopie.com/es/games/contra-hard-corps-genesis-1994

Usa la colección de Genesis para compararlo con otros juegos del navegador construidos en torno a la misma familia de mandos:

https://pokopie.com/es/sega-genesis-games

## ¿Qué juego de Contra deberías jugar primero?

Elige Contra de NES si eres nuevo en la serie o quieres la introducción más directa. Pasa a Super Contra cuando quieras otro juego de ocho bits con conocimiento de fases diferente. Elige Contra III por la velocidad de 16 bits y un esquema de controles más ocupado. Escoge Hard Corps cuando los personajes y las rutas bifurcadas importen más que recrear la experiencia original de NES.

Elijas la versión que elijas, haz primero una breve prueba de entrada. Confirma movimiento, salto, disparo, Inicio y pausa. Si planeas jugar con otra persona, prueba cada jugador por separado y luego pulsa varias entradas a la vez; algunas combinaciones del teclado no se registran de forma fiable.

## Fuentes y guías relacionadas

La página oficial de aniversario de Contra en Konami distingue las primeras versiones de arcade, Famicom y NES:

https://www.konami.com/games/50th/ac/contra/asia/en/

Lee la guía de configuración del multijugador en el mismo dispositivo:

https://pokopie.com/es/blog/two-player-browser-retro-games-guide

Repasa las nociones básicas de teclado, mandos y guardados antes de una sesión más larga:

https://pokopie.com/es/blog/how-to-play-roms-in-browser`,
  },
  'geometry-dash-advance-controls-levels-practice-guide': {
    title: 'Controles, niveles y modo práctica de Geometry Dash Advance: guía completa',
    excerpt: 'Aprende a revisar los controles de GBA, entrar en el modo práctica, entender los niveles según la versión y solucionar problemas de Geometry Dash Advance en el navegador.',
    content: `Geometry Dash Advance es una recreación hecha por la comunidad para Game Boy Advance, creada por AleFunky. En el navegador, el primer paso más importante no es memorizar una tecla universal: es abrir los controles actuales del reproductor e identificar qué entrada de teclado o mando corresponde al botón de acción de GBA, a Inicio y a Select.

El proyecto tiene versiones estables y nocturnas, mientras que un reproductor integrado en el navegador puede cargar otra build. Por eso, la disponibilidad de niveles, el contenido personalizado, el modo infinito y los efectos visuales deben comprobarse en la versión que realmente abras.

## Abre la página revisada de Geometry Dash Advance

Usa la página de juego dedicada en lugar de una ventana genérica de emulador. Contiene la entrada del navegador, las advertencias de versión, las notas de inicio rápido y los enlaces al repositorio del desarrollador.

https://pokopie.com/es/games/geometry-dash-advance-gba-2025

Haz clic dentro del reproductor antes de pulsar teclas. Si la página se desplaza o el navegador responde en lugar del juego, el foco está fuera del reproductor. Vuelve a abrir los controles del reproductor y prueba la entrada de acción asignada, Inicio y Select en un menú antes de elegir una fase difícil.

## Entiende los controles esenciales

Geometry Dash Advance usa un conjunto pequeño de acciones, pero las teclas del teclado las proporciona el reproductor del navegador y no las fija el proyecto del juego. La entrada de acción gestiona la interacción principal de sincronización. Inicio abre o pausa los menús relevantes, y Select se usa en la secuencia del modo práctica descrita en las notas de la versión del desarrollador.

No copies una lista de controles de otro emulador sin revisar la asignación actual. También puede detectarse un mando y estar asignado al puerto equivocado. Prueba un salto o una acción de menú antes de confiar en él.

## Entra con cuidado en el modo práctica

Las notas de la versión del desarrollador describen el modo práctica así: pulsa Inicio para abrir la pantalla de pausa y luego pulsa Select. Esa secuencia depende de la versión. Si Select no hace nada, verifica primero su asignación en el navegador y luego confirma que la versión cargada y la fase actual ofrecen el modo práctica.

Usa el modo práctica para dividir una fase difícil en secciones cortas de sincronización. Repite una secuencia de obstáculos hasta que el salto sea consistente y luego continúa. Completar una fase en práctica sirve para aprender una ruta, pero no debe confundirse con completar la fase normal.

## Comprueba qué niveles y funciones están incluidos

El repositorio del desarrollador describe las fases principales, las fases personalizadas, la personalización de iconos, una prueba de música y el modo infinito a lo largo de las versiones del proyecto. La build exacta del navegador puede no contener todos los elementos listados en la versión más reciente.

Revisa los menús del juego para obtener la respuesta autorizada sobre la versión actual. Si una guía menciona una fase o un modo que no encuentras, compara la versión mostrada con las notas de la versión estable y la nocturna en lugar de suponer que el reproductor está roto.

Repositorio del desarrollador:

https://github.com/AleFunky/geometry_dash_advance

Historial de versiones:

https://github.com/AleFunky/geometry_dash_advance/releases

## Mejora tu sincronización sin añadir retardo de entrada

Mantén el reproductor enfocado y evita cambiar de pestaña rápidamente durante una partida. Cierra las páginas pesadas innecesarias si la animación se vuelve irregular. Al usar audio por Bluetooth, juzga los saltos por la señal visual si el sonido llega con retardo; la latencia de audio puede hacer que un ritmo visual correcto parezca tardío.

El modo pantalla completa puede reducir las distracciones, pero identifica primero el atajo de salida y verifica los controles fuera de pantalla completa. Si una entrada se ignora solo mientras mantienes varias teclas, prueba una combinación de teclado más simple o un mando asignado.

## Soluciona los problemas habituales del navegador

Si el reproductor se queda en negro, espera a que se carguen los datos del juego y completa una sola vez cualquier paso de inicio visible. Si no hay sonido, interactúa con el reproductor y revisa el estado de silencio de la pestaña. Si las teclas desplazan la página, haz clic en el área del juego e inspecciona el foco. No borres el almacenamiento del navegador como primer arreglo, porque eso puede eliminar el progreso guardado localmente.

Usa la secuencia completa de solución de problemas del navegador:

https://pokopie.com/es/blog/browser-game-black-screen-no-sound-controls-fix

Para conocer el comportamiento de guardado de GBA y del navegador, lee:

https://pokopie.com/es/guides/how-browser-game-saves-work

## Lista rápida

1. Abre la página de detalle de Geometry Dash Advance.
2. Enfoca el reproductor y revisa la asignación actual de GBA.
3. Prueba el botón de acción, Inicio y Select.
4. Confirma qué build, niveles y modos están presentes.
5. Usa Inicio y luego Select para el modo práctica cuando sea compatible.
6. Aprende una secuencia corta de obstáculos cada vez.
7. Protege el progreso guardado en el navegador antes de restablecer los datos del sitio.

Geometry Dash Advance es un proyecto fan independiente, no una publicación oficial de RobTop Games. Usa el repositorio del desarrollador para afirmaciones específicas del proyecto y los menús del juego cargado para las funciones disponibles en la build del navegador.`,
  },
}

export const esEditorialUi: EditorialUiCopy = {
  promoEyebrow: 'Empieza aquí',
  promoTitle: 'Cómo jugar ROMs en el navegador',
  promoDescription:
    'Revisa las versiones de los juegos, los controles, los guardados, el almacenamiento del navegador y la compatibilidad antes de empezar una sesión retro larga.',
  promoCta: 'Lee la guía de ROMs en el navegador',
}
