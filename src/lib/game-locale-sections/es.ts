import type { GameLocaleSection } from '../game-locale-sections'

// The steps, the questions and the tips of the Spanish pages. Every Spanish
// page carries its own copy of these three blocks, so the panels below the
// overview never print the same guide on every title of the catalogue.
export const es: Record<string, GameLocaleSection> = {
  '1942-cn-nes-1985': {
    howToPlay: ['Mueve el P-38 con el D-Pad en ocho direcciones.', 'Dispara con el botón A para barrer a los cazas.', 'Pulsa B para hacer un looping y esquivar balas.', 'Derriba escuadrones rojos para soltar el POW.'],
    faq: [
      { question: '¿Cómo se controla el avión?', answer: 'El D-Pad lo mueve en ocho direcciones; A dispara y B ejecuta el looping defensivo.' },
      { question: '¿Qué hace el icono POW?', answer: 'Convierte tu arma en disparo doble o te acompaña con dos avionetas que disparan a tu lado.' },
      { question: '¿Hay vidas extra al perder un avión?', answer: 'Sí, la partida concede varias vidas antes de terminar; al agotarse, la pantalla se reinicia.' },
    ],
    tips: ['Quédate abajo para ver venir las oleadas y reaccionar a tiempo.', 'El POW también borra la pantalla cuando cae el escuadrón rojo entero.', 'Las acrobacias son limitadas: no las malgastes esquivando balas sencillas.'],
  },
  '1943-the-battle-of-midway-cn-nes-1988': {
    howToPlay: ['Desplaza el P-38 con el D-Pad esquivando el fuego enemigo.', 'A dispara las ametralladoras; B gasta energía en el rayo.', 'Prioriza los bombarderos rápidos antes de que te crucen.', 'Recoge los iconos del rojo para reponer energía y arma.'],
    faq: [
      { question: '¿Qué función cumple la barra de energía?', answer: 'Es vida y recurso a la vez: baja sola con el tiempo y solo se recupera con los iconos.' },
      { question: '¿Cómo se lanza el ataque especial?', answer: 'El botón B consume parte de la barra: puede ser un looping o un rayo que despeja la pantalla.' },
      { question: '¿Qué hay que destruir al final de cada fase?', answer: 'Un acorazado enorme que resiste las balas y protege el tramo final del nivel.' },
    ],
    tips: ['La barra de energía marca el tiempo: si baja a cero, se acaba la partida.', 'Activa el rayo cuando te rodeen: borra proyectiles y te regala segundos.', 'El disparo amplio y el láser salen de los iconos de los escuadrones rojos.'],
  },
  '1944-cn-nes-1988': {
    howToPlay: ['Conduce el caza con el D-Pad por el escenario aéreo.', 'Mantén pulsado el botón de disparo para vaciar cargador.', 'Gasta parte del combustible en el rayo o en el viento.', 'Rompe los escuadrones rojos para sacar mejoras de arma.'],
    faq: [
      { question: '¿Es una entrega nueva de Capcom?', answer: 'No: es una ROM parcheada de 1943: The Battle of Midway, publicada como versión modificada.' },
      { question: '¿Qué añade el parche sobre el original?', answer: 'Amplía el recorrido con un tramo adicional y conserva las mecánicas de la base de 1943.' },
      { question: '¿Cómo se controlan las vidas?', answer: 'El medidor de combustible hace de vida y de recurso para el especial, igual que en 1943.' },
    ],
    tips: ['Es un ROM parcheado de 1943, no una entrega nueva de la saga.', 'Reparte las mejoras: láser, disparo triple o energía según el tramo.', 'Si te ciegan de proyectiles, gasta el especial para limpiar la pantalla.'],
  },
  'animal-crossing-wild-world-nds-2005': {
    howToPlay: ['Sal de tu casa y recorre la aldea: cada vecino tiene rutina.', 'Lanza la caña en el río para pescar según la marea.', 'Usa la red para capturar insectos entre la maleza.', 'Recoge la fruta del huerto y paga el préstamo con bayas.'],
    faq: [
      { question: '¿El juego funciona en tiempo real?', answer: 'Sí, el reloj de la aldea sigue la hora real, así que el día y la noche avanzan solos.' },
      { question: '¿Cómo se paga la casa?', answer: 'Entregas bayas al jefe de la aldea de forma periódica hasta saldar el préstamo completo.' },
      { question: '¿Qué herramientas hay que llevar encima?', answer: 'Con una caña y una red cubres la pesca y la captura de insectos durante toda la jornada.' },
    ],
    tips: ['Guarda bayas en los bolsillos: sin monedas no puedes avanzar con el préstamo.', 'Cada estación trae peces e insectos distintos, clave para llenar el museo.', 'La aldea cambia con la hora real: una partida corta da pocos resultados.'],
  },
  'battle-city-nes-1985': {
    howToPlay: ['Mueve el tanque con el D-Pad y dispara con A o B.', 'Rompe los ladrillos para abrir camino hacia el águila.', 'Los muros de acero no se destruyen: úsalos como cobertura.', 'Destruye todos los tanques de la oleada para pasar de fase.'],
    faq: [
      { question: '¿Pueden jugar dos personas?', answer: 'Sí, en la misma consola uno maneja el tanque y el otro vigila y defiende la base.' },
      { question: '¿Para qué sirve la pala?', answer: 'Abre un boquete en un muro de acero y te deja atravesarlo de un golpe.' },
      { question: '¿Qué hace perder una vida?', answer: 'Que te alcance una bala o un tanque enemigo, o que destruyas tu propia base con una bomba.' },
    ],
    tips: ['La Granada borra a todos los enemigos de la pantalla de un solo golpe.', 'La pala abre un hueco en el acero: no gastes ladrillos en paredes equivocadas.', 'El blindaje extra absorbe un impacto, no te vuelve invencible para siempre.'],
  },
  'bomberman-nes-1985': {
    howToPlay: ['Planta una bomba y deja que estalle tras un instante.', 'Las paredes blandas se rompen; la salida espera debajo.', 'Los objetos escondidos amplían bombas, radio y velocidad.', 'Entra por la puerta verde cuando no quede enemigo vivo.'],
    faq: [
      { question: '¿Cómo se localiza la salida?', answer: 'Está tapada bajo uno de los bloques destruibles, así que hay que romper paredes para hallarla.' },
      { question: '¿Cuántas bombas se pueden llevar?', answer: 'Al principio solo una y con radio corto; los potenciadores amplían el equipo.' },
      { question: '¿Se puede jugar en cooperativo?', answer: 'No, la versión de NES está pensada para un único jugador por partida.' },
    ],
    tips: ['Si te acorralan, abre primero una salida: la escape vale más.', 'Las bombas escalonadas en diagonal limpian corredores anchos.', 'El tiempo de fase es corto: no bloquees zonas sin salida.'],
  },
  'cadillacs-and-dinosaurs-arcade-1993': {
    howToPlay: ['Avanza por la calle: la pantalla no se desplaza sola.', 'Golpea con el puño y encadena combos de dos o tres golpes.', 'Recoge armas del suelo: machetes, escopetas o explosivos.', 'Salta sobre los dinosaurios y móntalos para ganar fuerza.'],
    faq: [
      { question: '¿Cuántos personajes jugables hay?', answer: 'Cuatro, cada uno con su aspecto y un repertorio de golpes diferente.' },
      { question: '¿Se puede jugar a dos jugadores?', answer: 'Sí, la placa de recreativa admite dos jugadores compartiendo la misma pantalla.' },
      { question: '¿Para qué sirven los objetos del suelo?', answer: 'Son armas que amplían tu alcance hasta gastarlas o hasta perder una vida.' },
    ],
    tips: ['Empuja a un matón contra otro para que se dañen mutuamente.', 'El ataque especial consume algo de vida: guárdalo para cuando haya hueco.', 'Los objetos del escenario sirven para despachar a un grupo entero de enemigos.'],
  },
  'championship-lode-runner-nes-1985': {
    howToPlay: ['Corre y salta con el D-Pad sobre las plataformas.', 'Cava a izquierda o derecha con el botón de acción.', 'Cae por los agujeros para bajar a los pisos inferiores.', 'Recoge todo el oro de la fase antes de que te atrapen.'],
    faq: [
      { question: '¿Para qué sirven los agujeros?', answer: 'Encierran a los enemigos unos instantes y además sirven para pasar a la planta de abajo.' },
      { question: '¿Los agujeros se cierran?', answer: 'Sí, se rellenan poco después; si caes en el tuyo, toca esperar a que se tapie.' },
      { question: '¿Qué hay que reunir para terminar el nivel?', answer: 'Todo el oro repartido por la mina; mientras falte alguna pieza, la fase no termina.' },
    ],
    tips: ['Cava un agujero justo delante del guardia para encerrarlo durante unos segundos.', 'Los agujeros se rellenan solos: calcula el tiempo antes de saltar al de abajo.', 'Abre una ruta de escape antes de acercarte al oro del fondo de la mina.'],
  },
  'chinese-mahjong-html5': {
    howToPlay: ['Roba con el cursor una ficha del muro en tu turno.', 'Descarta una ficha de tu mano con un clic.', 'Forma un grupo con tres iguales o tres del mismo palo.', 'Sumar al menos 8 fan para poder declarar la victoria.'],
    faq: [
      { question: '¿Cuántas fichas se usan en la partida?', answer: 'Se reparten 144 fichas entre los cuatro jugadores, y el muro completa cada turno.' },
      { question: '¿Qué es exactamente el fan?', answer: 'Es la unidad de puntuación: cada rasgo de la mano ganadora suma un número de fan que define su valor.' },
      { question: '¿Se puede ganar con menos de 8 fan?', answer: 'No, ese es el mínimo; por debajo de esa cifra la mano no cuenta como victoria válida.' },
    ],
    tips: ['Guarda las fichas del 2 al 8, porque encajan en muchas más combinaciones.', 'Evita cerrar la mano pronto: un kong rompe el requisito de mano oculta.', 'Si vas a por una mano de un solo palo, rechaza los honores aunque sumen.'],
  },
  'chinese-paladin-dos-1995': {
    howToPlay: ['Camina con las flechas hasta el siguiente pueblo.', 'Habla con cada NPC para aceptar misiones nuevas.', 'Elige un comando por turno para cada miembro del grupo.', 'Gasta el Qi en los hechizos de cada personaje.'],
    faq: [
      { question: '¿El combate es por turnos o en tiempo real?', answer: 'Es por turnos: el enemigo responde después de cada comando que ordenas.' },
      { question: '¿Qué son los puntos de Qi?', answer: 'Es la energía mágica: cada hechizo consume Qi y hay que recargar la barra entre combates.' },
      { question: '¿Puedo saltarme las misiones secundarias?', answer: 'Se pueden dejar sin hacer, pero dan objetos y experiencia que ayudan con los jefes.' },
    ],
    tips: ['Explora cada mazmorra entera: muchos objetos clave aparecen en callejones.', 'Sube de nivel a Li Xiaoyao antes del primer jefe para aguantar sus golpes.', 'Habla con todos los vecinos de cada pueblo: la pista siguiente suele estar ahí.'],
  },
  'chobits-atashi-dake-no-hito-game-boy-advance-2002': {
    howToPlay: ['Elige la frase que mejor encaje con el tema tratado.', 'Regala objetos que le gusten para subir el afecto de Chi.', 'Encadena las actividades para subir las estadísticas de Chi.', 'Reparte las acciones del día entre charla y entrenamiento.'],
    faq: [
      { question: '¿Qué es un persocom?', answer: 'Un ordenador doméstico con inteligencia artificial; Chi es el que aparece abandonado en tu casa.' },
      { question: '¿Hay finales distintos según cómo juegue?', answer: 'Sí, tus decisiones y el afecto acumulado te llevan a varios finales diferentes.' },
      { question: '¿Existe alguna versión fuera de Japón?', answer: 'La edición de Game Boy Advance se publicó solo en Japón, con el texto en japonés.' },
    ],
    tips: ['Presta atención a cómo reacciona Chi: su estado de ánimo guía el tema.', 'Sube el afecto antes de las escenas tensas, donde una opción lo pierde todo.', 'Repite los pasos con otras palabras si una conversación no avanza.'],
  },
  'circus-charlie-nes-1984': {
    howToPlay: ['Pulsa el botón para saltar y mide la fuerza de cada rebote.', 'Salta sobre los monos que atacan desde los bordes.', 'Salta de los lomos de los leones al ritmo de su carrera.', 'Recoge los globos finales antes de que se agote el tiempo.'],
    faq: [
      { question: '¿Cuántos actos tiene el recorrido?', answer: 'Son cinco actos numerados, cada uno con su propio tipo de obstáculo y su ritmo.' },
      { question: '¿Cuántas vidas concede la partida?', answer: 'El juego da vidas extra por los globos; al agotarlas, se reinicia el acto.' },
      { question: '¿Se puede elegir un acto concreto?', answer: 'Sí, la pantalla de inicio permite entrar directamente en cualquiera de los cinco.' },
    ],
    tips: ['Cuenta el ritmo de cada obstáculo: el salto fallido suele venir de la prisa.', 'En los leones, salta cuando el animal baja la grupa y no cuando sube.', 'No corras en línea recta, porque los monos atacan desde el borde de la pantalla.'],
  },
  'commandos-dos-1998': {
    howToPlay: ['Coloca a cada especialista cerca de su ruta objetivo.', 'Espera a que la patrulla se aleje antes de mover a nadie.', 'Sabotea la central y extrae a los prisioneros uno por uno.', 'Regresa al punto de extracción con todos los supervivientes.'],
    faq: [
      { question: '¿Es un juego de acción o de táctica?', answer: 'Es de táctica en tiempo real: preparas la operación y luego ejecutas los movimientos.' },
      { question: '¿Se puede abrir fuego sin penalización?', answer: 'No, disparar a un guardia arruina la operación y suele hacer fracasar la misión.' },
      { question: '¿Cuántos especialistas hay disponibles?', answer: 'Cada misión ofrece un puñado de especialistas con oficios diferentes entre ellos.' },
    ],
    tips: ['Cuenta los tiempos de la ronda antes de mover nada: la prisa delata al grupo.', 'El zapador y el sargento bastan para casi todo, el resto espera en reserva.', 'Saca primero a los prisioneros, porque moverlos consume parte de la noche.'],
  },
  'contra-1987-arcade-1987': {
    howToPlay: ['Mueve el joystick en ocho direcciones y dispara sin parar.', 'Salta para esquivar disparos y huecos del suelo.', 'Recoge las cápsulas y cambia el rifle por un arma mejor.', 'Derrota al jefe de cada fase sin quedarte sin vidas.'],
    faq: [
      { question: '¿Cuántos jugadores caben en la recreativa de Contra?', answer: 'Sí, la placa de arcade admite cooperativo para dos, y así el nivel resulta más llevadero.' },
      { question: '¿Cuántas fases incluye el recorrido?', answer: 'Ocho escenarios, cinco de desplazamiento lateral y tres vistos desde arriba.' },
      { question: '¿Qué arma conviene buscar primero?', answer: 'El Spread Gun cubre en horizontal, de modo que es el más útil al principio.' },
    ],
    tips: ['Memoriza los patrones de fuego, porque cada enemigo tiene una cadencia fija.', 'En los jefes, muévete sin parar y esquiva antes de apuntar.', 'Un impacto quita una vida, así que esquiva en diagonal y no en recto.'],
  },
  'contra-gender-swap-nes-1988': {
    howToPlay: ['Dispara en ocho direcciones a los soldados que avanzan.', 'Agáchate bajo las balas y salta los huecos del terreno.', 'Recoge las cápsulas para subir a Spread Shot o rifle láser.', 'Derrumba las torretas y a los jefes de cada fase vertical.'],
    faq: [
      { question: '¿Es un juego oficial de Konami?', answer: 'No, es una variante de aficionados con los sprites rehechos, tal y como indica la ficha.' },
      { question: '¿Cómo se reparten los dos jugadores?', answer: 'La versión de Famicom admite dos jugadores, con el segundo al mando del segundo personaje.' },
      { question: '¿En qué se diferencia del original?', answer: 'Los escenarios son los de 1988, pero los gráficos de los personajes y algunos detalles cambian.' },
    ],
    tips: ['Agacharse y saltar cubren la mayoría de proyectiles, y esquivar salva vidas.', 'Prioriza las torretas al entrar en la fase, porque disparan en barridos.', 'En los saltos verticales, espera el segundo oleaje antes de subir.'],
  },
  'contra-hard-corps-genesis-1994': {
    howToPlay: ['Corre, salta y dispara en diagonal con el mando.', 'Combina ataque y dirección para lanzar el especial.', 'Cambia los módulos de arma para alternar disparo y barrera.', 'Elige la ruta de cada bifurcación, llevan a otro jefe.'],
    faq: [
      { question: '¿Qué diferencia hay entre los cuatro soldados?', answer: 'Cada uno arranca con un arma base distinta y con una habilidad especial propia.' },
      { question: '¿Qué hace el arma de barrera?', answer: 'Genera un escudo frontal que absorbe los disparos enemigos durante un instante.' },
      { question: '¿Las rutas alternativas cambian el juego?', answer: 'Sí, según el camino elegido aparecen niveles y jefes diferentes en cada partida.' },
    ],
    tips: ['Guarda el especial para el jefe, porque en pantalla llena no sirve de nada.', 'Enrolla al esquivar para atravesar el fuego enemigo sin perder posición.', 'Prueba rutas distintas en cada partida para ver a los jefes ocultos.'],
  },
  'contra-iii-the-alien-wars-snes-1992': {
    howToPlay: ['Corre con el D-Pad y salta con el botón Y.', 'Dispara con el botón X en las ocho direcciones.', 'Recoge cápsulas para mejorar tu arma y lleva dos a la vez.', 'Lanza bombas con el botón L para limpiar la pantalla.'],
    faq: [
      { question: '¿Cuántas armas puedes llevar a la vez?', answer: 'Dos: guardas la principal y una secundaria, y saltas entre ellas con el botón de cambio.' },
      { question: '¿Hay vehículo o gancho en algunas fases?', answer: 'Sí, algunas etapas te montan en un vehículo o te dejan colgarte de un gancho para pasar trampas.' },
      { question: '¿Cuántas fases hay?', answer: 'Seis etapas de terreno infestado de alienígenas, cada una cerrada por un jefe.' },
    ],
    tips: ['El arma de abanico cubre pantalla; no la cambies por otra.', 'En las fases cenitales, dispara en ocho direcciones sin parar.', 'Golpea al grupo entero: al caer sueltan la cápsula que lo mejora.'],
  },
  'contra-nes-1988': {
    howToPlay: ['Corre a la derecha y salta con el botón A.', 'Dispara con el botón B, también en diagonal si te agachas.', 'Abre las cápsulas flotantes para mejorar el arma base.', 'Usa el código Konami en el título para más vidas.'],
    faq: [
      { question: '¿Puede jugarse en dos jugadores a la vez?', answer: 'Sí, caben dos comandos en pantalla: cada uno lleva su propia vida y su propia munición.' },
      { question: '¿Qué hace el código Konami?', answer: 'En la pantalla de título, la secuencia arriba, abajo, izquierda, derecha, B y A da más vidas.' },
      { question: '¿Cuántas etapas hay?', answer: 'Ocho escenarios de selva y bases, con un jefe al final de cada tramo.' },
    ],
    tips: ['Las bases que bajan se limpian desde el borde: dispara hacia abajo sin asomarte.', 'El láser y la escopeta de abanico hacen el trabajo pesado.', 'Cuenta con un compañero: cubríos espaldas mientras uno avanza.'],
  },
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997': {
    howToPlay: ['Corre con el joystick y salta con el botón de salto.', 'Gira el joystick a cuatro lados para golpear enemigos.', 'Rompe las cajas mirando bien: a veces esconden vidas extra.', 'Salta sobre las tortugas para alcanzar repisas altas.'],
    faq: [
      { question: '¿Qué gemas hay que reunir para abrir los niveles extra?', answer: 'Las gemas de colores; las de entrada grande dan tiempo extra dentro del nivel.' },
      { question: '¿Cómo se desbloquean las fases secretas?', answer: 'Al reunir los cristales se abre la primera fase bonus; las demás aparecen en las zonas finales.' },
      { question: '¿Se puede volver a una fase ya superada?', answer: 'Sí, el selector de niveles deja repetir cualquiera de los ya completados.' },
    ],
    tips: ['Rompe primero las cajas de Aku Aku: dan unos segundos de invulnerabilidad.', 'Guarda las frutas Wumpa; cada cien dan una vida extra.', 'En el hielo el frenado tarda, así que frena antes del borde.'],
  },
  'crash-bandicoot-ps1-1996': {
    howToPlay: ['Avanza con el joystick hasta el hoyo de salida del nivel.', 'Mantén dirección y salta para llegar a las repisas altas.', 'Gira sobre ti mismo con el botón de cuatri-dirección.', 'Recoge frutas Wumpa para ganar vidas extra.'],
    faq: [
      { question: '¿Cuántas fases tiene el juego?', answer: 'Seis niveles repartidos en tres islas, cada uno con un jefe al final.' },
      { question: '¿Qué hace el martillo gigante?', answer: 'Rompe el suelo y deja un hueco por el que caer hacia una zona secreta.' },
      { question: '¿Se guarda la partida?', answer: 'En consola se guarda con memoria de tarjeta; la copia de navegador conserva el récord en ese navegador.' },
    ],
    tips: ['Las cajas doradas guardan frutas y acuñas para la fase bonus.', 'Salta contra los enemigos con cuatri-dirección: los lanzas hacia atrás.', 'Cuenta los saltos cronometrados: cada caja que rompes suma tiempo.'],
  },
  'dad-n-me-flash-2005': {
    howToPlay: ['Muévete por el barrio con las flechas del teclado.', 'Golpea con Z y lanza el especial con X.', 'Busca una lata o un cubo y lánzalo para despejar el camino.', 'Cuando te rodean, usa el golpe pesado y sal de ahí.'],
    faq: [
      { question: '¿Cuántos barrios hay que recorrer?', answer: 'Varios sectores que se abren al avanzar, cada uno con su propio grupo de rivales.' },
      { question: '¿Qué hace un combo bien encadenado?', answer: 'Despierta un especial que barre a los enemigos que te rodean.' },
      { question: '¿Es un juego para niños?', answer: 'Es un pasatiempo caricaturesco: golpes de dibujo animado sin violencia real.' },
    ],
    tips: ['Golpea y retrocede: quedarte quieto es la peor idea.', 'Arrincona a los niños contra una pared antes de rematar.', 'Los chiefs de cada barrio golpean más fuerte: esquiva en vez de pelear.'],
  },
  'donkey-kong-nes-1983': {
    howToPlay: ['Avanza con las flechas por encima de las plataformas.', 'Sube escaleras con arriba y salta con el botón A.', 'Salta los barriles por su ladera para que no te alcancen.', 'Toma los martillos y rompe con ellos lo que viene.'],
    faq: [
      { question: '¿Cómo se rescata a la cautiva?', answer: 'Subes hasta la cima de cada fase, donde está encerrada, y la fase termina.' },
      { question: '¿Los martillos sirven de algo?', answer: 'Sí, con ellos destruyes barriles y enemigos, pero solo durante unos segundos.' },
      { question: '¿Qué son las cintas transportadoras?', answer: 'Son plataformas que te arrastran hacia un lado; camina contra ellas para avanzar.' },
    ],
    tips: ['Los barriles aceleran al caer: evita empujarlos hacia el borde.', 'Salta entre los barriles por encima, nunca por el hueco que dejan.', 'El martillo se acaba solo: úsalo sólo para limpiar el tramo.'],
  },
  'double-dragon-advance-gba-2003': {
    howToPlay: ['Camina con el D-Pad y ataca con el botón A.', 'Salta con B para patar y encadena golpes sin parar.', 'Recoge armas del suelo: látigo, cuchillo o barril.', 'En pareja, uno cubre el frente y otro la retaguardia.'],
    faq: [
      { question: '¿Puede jugarse a dos jugadores?', answer: 'Sí, el segundo personaje es Jimmy Lee y comparte pantalla con Billy.' },
      { question: '¿Qué armas se pueden usar?', answer: 'Látigo, cuchillo y barril: se recogen del suelo y hacen más daño que un puño.' },
      { question: '¿Cómo se dirigen los golpes?', answer: 'Con A y B: puño y patada a un lado; hacia el otro, la dirección contraria.' },
    ],
    tips: ['El medidor de combo se llena encadenando: no sueltes el botón al saltar.', 'Con el combo lleno, lánzalo cuando la pantalla esté llena de enemigos.', 'Recoge el arma al principio: sin ella apenas haces daño.'],
  },
  'double-dragon-ii-revenge-nes-1989': {
    howToPlay: ['A golpea a la derecha y B a la izquierda, mires donde mires.', 'Salta con los dos botones de ataque pulsados a la vez.', 'Golpea en lo alto del salto para lanzar el remate giratorio.', 'Esquiva los pozos y los pinchos del suelo al avanzar.'],
    faq: [
      { question: '¿Qué diferencia hay entre A y B?', answer: 'A ataca hacia la derecha y B hacia la izquierda, sin importar hacia dónde mire el personaje.' },
      { question: '¿Cómo se hace el remate giratorio?', answer: 'Mantén pulsado el botón de ataque mientras saltas y golpea justo antes de tocar el suelo.' },
      { question: '¿Hay modo cooperativo?', answer: 'Sí, dos jugadores pueden recorrer la ciudad a la vez, cada uno con su personaje.' },
    ],
    tips: ['Golpea siempre hacia el lado por el que vienen, no hacia el rival.', 'Separa a los enemigos: remata a uno y lánzate al siguiente.', 'Salta por encima de los enemigos, no entre ellos: pierdes el combo.'],
  },
  'double-dragon-iii-the-sacred-stones-nes-1991': {
    howToPlay: ['Avanza por el escenario y golpea con el botón de puño.', 'Encadena patadas y puños para alcanzar a varios enemigos.', 'Recoge las armas que dejan caer los rivales y lánzalas.', 'Reúne las tres piedras sagradas antes del jefe final.'],
    faq: [
      { question: '¿Cuántas piedras hay que recoger?', answer: 'Tres: cada una aparece al final de una etapa y desbloquea un poder extra para el resto del viaje.' },
      { question: '¿El juego admite dos jugadores?', answer: 'Sí, ofrece cooperativo para dos, de modo que cada uno controla un luchador.' },
      { question: '¿Cuántas etapas tiene el recorrido?', answer: 'Seis escenarios repartidos por el mundo, cada uno cerrado por un combate contra un jefe.' },
    ],
    tips: ['Golpea a un enemigo cada vez para no dejarte rodear por el grupo.', 'Usa el golpe especial cuando te rodeen varios rivales a la vez.', 'La resistencia vuelve si dejas de golpear durante unos segundos.'],
  },
  'double-dragon-v-the-shadow-falls-jaguar-1994': {
    howToPlay: ['Pulsa ataque para lanzar puños y patadas al rival.', 'Bloquea con la defensa y responde con un contraataque.', 'Salta para esquivar golpes altos y baja el ritmo.', 'Carga la barra de energía y suéltala en el remate.'],
    faq: [
      { question: '¿Es un juego de lucha uno contra uno?', answer: 'Sí, es un torneo de duelos individuales, sin la ayuda de un compañero de apoyo.' },
      { question: '¿Qué versión de la saga es?', answer: 'La quinta entrega, la última de Double Dragon, publicada en 1994 para la consola Atari Jaguar.' },
      { question: '¿Cómo se eligen los peleadores?', answer: 'Puedes escoger entre varios luchadores, cada uno con su estilo y sus golpes característicos.' },
    ],
    tips: ['Esquiva hacia un lado en vez de hacia atrás, así acortas la distancia.', 'Con el medidor lleno, castiga el instante en que el rival se recupera.', 'Repite los mismos combos en cada duelo hasta que salgan con naturalidad.'],
  },
  'doudizhu-gcoin-html5-2013': {
    howToPlay: ['Puja por el papel de terrateniente y recibe cartas extra.', 'Forma una escalera, un trío o una bomba y dilo en tu turno.', 'Si no puedes superar, pasa y conserva tus cartas altas.', 'Vacia la mano antes que los dos campesinos.'],
    faq: [
      { question: '¿Cuántos jugadores participan?', answer: 'Tres: el terrateniente juega solo contra los dos campesinos, que cooperan entre ellos.' },
      { question: '¿Qué es una bomba?', answer: 'Cuatro cartas del mismo valor; rompe cualquier combinación y solo la gana si la juegas al final.' },
      { question: '¿Se puede ganar dinero en esta versión?', answer: 'No, el juego no cobra ni paga nada: es una partida de cartas por puro entretenimiento.' },
    ],
    tips: ['Guarda los jokers para el final, cuando el rival ya no pueda responder.', 'Encadena una escalera larga de cartas bajas para agotar al terrateniente.', 'Cuenta las cartas que le quedan a cada rival y ajusta tu ritmo.'],
  },
  'doudizhu-html5-2013': {
    howToPlay: ['Responde a la puja y quédate con el papel si te conviene.', 'Juega primero la combinación más larga que puedas formar.', 'Sube la apuesta solo si tu mano es fuerte y está repartida.', 'Combina cartas iguales y termina la mano cuanto antes.'],
    faq: [
      { question: '¿Qué carta es la más valiosa?', answer: 'Los dos jokers están por encima de los doses, y el tres es la más baja de la baraja.' },
      { question: '¿Cómo gana un jugador?', answer: 'Cuando se queda sin cartas en la mano; el reparto decide si juegas como terrateniente o campesino.' },
      { question: '¿Hay apuestas con dinero real?', answer: 'Ninguna: este clon es totalmente gratuito y el resultado depende solo de las cartas y tu juego.' },
    ],
    tips: ['Una escalera de más de cinco cartas gana a casi cualquier combinación.', 'No gastes el joker en una ronda que ya puedes cerrar con un trío.', 'Cuenta las cartas del rival antes de pasar, a veces ya no responde.'],
  },
  'fifa-2000-major-league-soccer-ps1-1999': {
    howToPlay: ['Controla al jugador con la cruceta y usa sprint para correr.', 'Pasa con el botón de acción y carga el tiro antes de soltar.', 'Cambia de jugador al defender y cierra el espacio al rival.', 'Usa al portero cuando el disparo entra por el lado del área.'],
    faq: [
      { question: '¿Qué equipos aparecen en FIFA 2000?', answer: 'Clubes de la Major League Soccer, además de equipos internacionales y selecciones nacionales.' },
      { question: '¿Se puede jugar con dos jugadores?', answer: 'Sí, hay un modo para dos en la misma consola, repartiendo los controles.' },
      { question: '¿Cuánto dura un partido?', answer: 'Un encuentro de fútbol con dos tiempos, y el marcador depende de los goles que consigas.' },
    ],
    tips: ['Mantén la posesión con pases cortos en vez de buscar un pase largo arriesgado.', 'Apunta a las esquinas, no al centro, cuando el portero esté atento.', 'Baja el ritmo antes del final si vas ganando para no regalar un gol.'],
  },
  'final-fight-3-snes-1992': {
    howToPlay: ['Avanza por la calle con el joystick y golpea sin parar.', 'Pulsa ataque y dirección a la vez para lanzar el super.', 'Agarra una tubería o un cuchillo del suelo para usarlo.', 'Elige ruta en las bifurcaciones para ver atajos y jefes.'],
    faq: [
      { question: '¿Qué personaje se recomienda al empezar?', answer: 'Los dos luchadores iniciales sirven bien, y cada uno tiene golpes y super distintos.' },
      { question: '¿Cómo se cargan los supers?', answer: 'Se llenan golpeando enemigos y también al recibir daño, así que ataca sin miedo.' },
      { question: '¿Hay rutas alternativas?', answer: 'Sí, el recorrido ofrece caminos distintos con atajos y rivales que no aparecen en la vía principal.' },
    ],
    tips: ['Sepárate del grupo, ataca a uno y deja que el otro se acerque.', 'Usa el super cuando tengas a tres enemigos juntos delante.', 'No te quedes quieto junto al jefe; ataca y retrocede sin parar.'],
  },
  'fire-emblem-the-blazing-blade-gba-2003': {
    howToPlay: ['Mueve el cursor por la cuadrícula y elige destino.', 'Cada unidad actúa una vez: atacar, usar objeto o esperar.', 'Revisa el triángulo de armas antes de golpear a un enemigo.', 'Alcanza al enemigo por la espalda para causarle más daño.'],
    faq: [
      { question: '¿Se puede recuperar a un personaje derrotado?', answer: 'No, si cae en combate desaparece para siempre, así que conviene retroceder a tiempo.' },
      { question: '¿Qué son las conversaciones de apoyo?', answer: 'Son encuentros que suben las estadísticas de dos unidades y crean enlaces durante la campaña.' },
      { question: '¿Cómo funciona el triángulo de armas?', answer: 'La espada gana a la hacha, la hacha a la lanza y la lanza a la espada.' },
    ],
    tips: ['Coloca a los curanderos y arqueros detrás de los caballeros.', 'Revisa el alcance de cada enemigo antes de mover a tu unidad.', 'Usa Rescate para sacar a un compañero herido antes del turno enemigo.'],
  },
  'flame-dragon-knight-2-dos-1995': {
    howToPlay: ['Mueve al grupo por la cuadrícula hasta la casilla.', 'Ataca por el flanco o la espalda: el daño sube bastante.', 'Cada héroe puede moverse y actuar una sola vez por turno.', 'Derrota a todos los enemigos del mapa para avanzar.'],
    faq: [
      { question: '¿Qué hay que lograr en cada mapa?', answer: 'Eliminar a todos los enemigos del mapa antes de pasar al siguiente escenario.' },
      { question: '¿Qué diferencia hay entre atacar de frente y de costado?', answer: 'Golpear por el costado o por la espalda causa mucho más daño que un ataque de frente.' },
      { question: '¿Hay tiendas durante la partida?', answer: 'Sí, las claves guardadas abren tiendas donde puedes comprar equipo y consumibles.' },
    ],
    tips: ['Empieza el turno enemigo con los magos ya eliminados, no al final.', 'Conserva los objetos de curación para el final de los mapas largos.', 'Deja a los lanzadores detrás de las líneas cuando ataquen.'],
  },
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994': {
    howToPlay: ['En el mapa, mueve al grupo de héroes con las flechas.', 'Mueve una unidad casilla a casilla y confirma el turno.', 'Revisa el alcance del arma antes de atacar a un enemigo.', 'Guarda los hechizos para cuando el grupo tenga poca vida.'],
    faq: [
      { question: '¿Cuántos personajes se manejan a la vez?', answer: 'El grupo reúne varios héroes y en cada turno das órdenes a uno de ellos.' },
      { question: '¿El combate es a tiempo real?', answer: 'No, cada movimiento y cada ataque se resuelven por turnos sobre una cuadrícula.' },
      { question: '¿Se puede recuperar la partida?', answer: 'El juego guarda el avance en el disco en distintos puntos del mapa.' },
    ],
    tips: ['Protege a los magos con un caballero delante: si caen pierdes el área.', 'Aprovecha las casillas altas para que los arqueros alcancen sin exponerse.', 'Sube de nivel a los cuatro protagonistas por igual, no solo a los grandes.'],
  },
  'from-tv-animation-slam-dunk-2-snes-1995': {
    howToPlay: ['Mueve al base con la cruceta y mantén el botón para correr.', 'Pasa con el botón de acción a un compañero cerca del aro.', 'Pulsa el turbo un instante para acelerar y saltar al rival.', 'Roba el balón cuando el defensor mire hacia otro lado.'],
    faq: [
      { question: '¿Cuántos jugadores compiten en pantalla?', answer: 'Es de un solo jugador: controlas a un equipo de instituto contra la máquina.' },
      { question: '¿En qué consola se publicó?', answer: 'Salió en 1995 para Super Famicom, la consola japonesa de Nintendo.' },
      { question: '¿Guarda las partidas?', answer: 'La versión de Super Famicom no tiene guardado, así que cada intento empieza de cero.' },
    ],
    tips: ['Lanza el tiro cuando el defensor ya ha saltado, porque su reacción llega tarde.', 'Reparte el balón contra la presión: forzar el regate solo quita la posesión.', 'Guarda el turbo para los últimos minutos, cuando el rival aprieta la salida.'],
  },
  'gals-panic-arcade': {
    howToPlay: ['Mueve el cursor con la cruceta hasta el borde.', 'Al llegar al borde, traza un tramo corto y cierra la figura.', 'Rellena la zona encerrada antes de que el rival te la robe.', 'Apunta a huecos pequeños y no quedes en franja estrecha.'],
    faq: [
      { question: '¿Qué hace falta para sumar puntos?', answer: 'Cuantas más zonas del tablero encierres y completes, más puntos acumulas.' },
      { question: '¿Cuántos jugadores admite la máquina?', answer: 'El mueble arcade está previsto para dos, que se turnan por turnos.' },
      { question: '¿Aparece alguna imagen al final?', answer: 'Al despejar el tablero se revela un dibujo oculto bajo los bloques de color.' },
    ],
    tips: ['Empieza por las esquinas: encerrarlas pronto deja más recorrido libre.', 'No cierres una figura muy grande, el interior se rellena con el tiempo.', 'En cada etapa el trazado del fondo cambia y la velocidad de relleno sube.'],
  },
  'geometry-dash-advance-gba-2025': {
    howToPlay: ['Mantén pulsado el salto para volar y suelta para caer.', 'Pulsa START y elige SELECT para abrir el modo práctica.', 'Salta pinchos y sierras cuando el suelo marque el compás.', 'En el modo endless los niveles se generan al azar cada vez.'],
    faq: [
      { question: '¿Qué niveles trae incluidos?', answer: 'Incluye los niveles principales hasta Blast Processing y muchos creados por la comunidad.' },
      { question: '¿Es la versión original de móvil?', answer: 'No, es una recreación para Game Boy Advance con las físicas ajustadas a ese hardware.' },
      { question: '¿Se pueden cambiar los iconos?', answer: 'Sí, dentro del juego hay una pantalla para personalizar el icono y el color.' },
    ],
    tips: ['Practica los tramos por separado antes de atacar el nivel entero.', 'Anticipa el salto con el golpe de la música y no con la vista.', 'El modo endless cambia el recorrido en cada intento: ideal para entrenar.'],
  },
  'ghost-chaser-densei-snes-1994': {
    howToPlay: ['Elige entre los tres guerreros y entra en el primer nivel.', 'Golpea con el botón de ataque y salta para rematar arriba.', 'Pulsa ataque y salto a la vez para lanzar el especial.', 'Haz doble toque en una dirección para correr y atacar.'],
    faq: [
      { question: '¿Cuántos luchadores puedes escoger?', answer: 'Hay tres guerreros cibernéticos y cada uno tiene su estilo de ataque propio.' },
      { question: '¿Para qué sirve el movimiento especial?', answer: 'Ataque y salto pulsados a la vez lanzan un golpe de control que aparta a los enemigos cercanos.' },
      { question: '¿Se puede jugar entre dos personas?', answer: 'La versión de Super Famicom está pensada para un único jugador.' },
    ],
    tips: ['Barre primero a los enemigos débiles para no acabar rodeado.', 'Avanza hacia el fondo del nivel para que nadie te ataque por la espalda.', 'Guarda el especial para los jefes: consume vida aunque despeje la pantalla.'],
  },
  'golden-axe-ii-genesis-1991': {
    howToPlay: ['Elige al héroe del hacha, el mazo o la espada que prefieras.', 'Ataca con el botón de golpe y salta para rematar en el aire.', 'Recoge los libros mágicos y lánzalos con el botón de magia.', 'Sube a la montura cuando aparezca para cruzar más deprisa.'],
    faq: [
      { question: '¿Cuántos personajes elegibles hay?', answer: 'Son tres, y cada uno usa un arma distinta con un alcance y un poder diferente.' },
      { question: '¿Hay cabalgaduras en el juego?', answer: 'Sí, algunas etapas ofrecen monturas que aceleran el desplazamiento lateral.' },
      { question: '¿Para qué máquina se hizo?', answer: 'Apareció en 1991 para Genesis, la consola de 16 bits de Sega.' },
    ],
    tips: ['Guarda la magia para el jefe final, un hechizo borra la pantalla.', 'Salta por detrás de los enemigos para golpearlos sin encajar el golpe.', 'Los ladrones verdes sueltan los libros: apártalos antes de seguir.'],
  },
  'grand-theft-auto-2-ps1-1999': {
    howToPlay: ['Acepta trabajos de taxi o reparto para ganar dinero.', 'Conduce con la cruceta y usa el turbo al escapar.', 'Entra en un garaje pintado para cambiar el color del coche.', 'Reparte los encargos entre bandas y vigila las rivalidades.'],
    faq: [
      { question: '¿En qué consiste la partida?', answer: 'Aceptas encargos para subir de rango entre las bandas y desbloquear zonas de la ciudad.' },
      { question: '¿El nivel de búsqueda baja de alguna forma?', answer: 'Sí, entrar en un garaje de pintado y repara te saca del mapa y calma a la policía.' },
      { question: '¿Tiene guardado de partida?', answer: 'La versión de PlayStation ofrece varias ranuras donde se guarda el progreso.' },
    ],
    tips: ['Si te persiguen, dobla las curvas en vez de ir recto.', 'Los trabajos pequeños dan dinero sin llamar tanto la atención.', 'Cambiar de vehículo desorienta a la policía, pero te quita potencia.'],
  },
  'grand-theft-auto-chinatown-wars-nds-2009': {
    howToPlay: ['Mueve a Huang por la calle y busca el marcador de la misión.', 'Conduce por Liberty City y aparca junto al punto de entrega.', 'Usa la pantalla táctil para forzar coches y lanzar molotovs.', 'En una persecución, entra en un taller y cambia el color.'],
    faq: [
      { question: '¿En qué consola se juega?', answer: 'Es la versión para Nintendo DS, con dos pantallas, publicada en 2009.' },
      { question: '¿Dónde transcurre la acción?', answer: 'La historia sigue a Huang Lee por Liberty City, una ciudad ficticia de Estados Unidos.' },
      { question: '¿Se puede guardar la partida?', answer: 'Sí, el juego guarda el progreso en puntos concretos del mapa y de los encargos.' },
    ],
    tips: ['Conduce despacio en las curvas y usa los callejones sin salida.', 'Repara y cambia el color del coche en los talleres para escapar.', 'El trato de drogas da dinero constante: invierte parte en armas mejores.'],
  },
  'grand-theft-auto-london-1969-ps1-1999': {
    howToPlay: ['Acepta los encargos entrando en las cabinas de teléfono.', 'Conduce con el D-Pad y llega al punto marcado en el mapa.', 'Roba un coche veloz para escapar de la policía.', 'Usa los iconos de soborno para bajar las estrellas.'],
    faq: [
      { question: '¿Cómo se reciben los trabajos?', answer: 'Entrando en una cabina de teléfono repartida por la ciudad y activándola con el botón de acción.' },
      { question: '¿Qué indican las estrellas de la pantalla?', answer: 'Marcan el nivel de búsqueda policial: cuanto más alto está, más coches te vienen detrás.' },
      { question: '¿Se puede jugar en solitario?', answer: 'Sí, es un título para una sola persona, con mapa abierto y persecuciones por la ciudad.' },
    ],
    tips: ['Los callejones de Londres cortan la línea de visión de tus perseguidores.', 'Al principio acepta trabajos simples: dan dinero para reparar y repostar.', 'Combina el paso a pie y el coche; la policía responde distinto a cada uno.'],
  },
  'grand-theft-auto-ps1-1997': {
    howToPlay: ['Busca un teléfono público y activa la misión desde ahí.', 'Conduce hasta el objetivo y roba el vehículo que te piden.', 'Escapa de los coches patrulla usando calles laterales.', 'Usa las armas repartidas por la ciudad si te alcanzan.'],
    faq: [
      { question: '¿En cuántas ciudades se develope la historia?', answer: 'El juego reparte su historia en tres ciudades norteamericanas.' },
      { question: '¿Cuántos jugadores caben en una partida?', answer: 'Se juega en solitario: no hay cooperativo ni multijugador en la misma pantalla.' },
      { question: '¿Cómo sube el nivel de búsqueda?', answer: 'Cada delito ante la policía añade una estrella y dispara una persecución más insistente.' },
    ],
    tips: ['Estudia el mapa de Liberty City: los callejones acortan las fugas.', 'Los coches de la policía aguantan sin cansarse, pero frenan peor.', 'Cumple el objetivo rápido: cada segundo extra enciende una estrella.'],
  },
  'harry-potter-and-the-philosopher-s-stone-ps1-2001': {
    howToPlay: ['Camina con Harry en tercera persona por Hogwarts.', 'Lanza Flipendo para empujar cajas y abrir caminos.', 'Usa Alohomora frente a las puertas cerradas con llave.', 'Recoge Bertie Bott y las cartas en los rincones.'],
    faq: [
      { question: '¿Qué hechizos se desbloquean al principio?', answer: 'Empiezas con Flipendo para mover objetos y Alohomora para abrir puertas.' },
      { question: '¿Qué hay que buscar por los escenarios?', answer: 'Fabas de Bertie Bott, cartas de magos famosos y puntos para las casas.' },
      { question: '¿Cómo se guarda el progreso?', answer: 'En las estatuas de búho repartidas por el castillo, que funcionan como puntos de control.' },
    ],
    tips: ['Practica la puntería en zonas libres antes de los duelos con los profesores.', 'Guarda con frecuencia junto a las estatuas para no perder el avance.', 'Esquiva a los prefectos agachándote cuando patrullan por los pasillos.'],
  },
  'hikaru-no-go-gba-2002': {
    howToPlay: ['Lee los capítulos de historia y habla con los personajes.', 'Coloca la piedra en la intersección que elijas.', 'Rodea al rival para capturar sus piedras y forma ojos.', 'Practica antes de los partidos importantes.'],
    faq: [
      { question: '¿Cómo se gana una partida de go?', answer: 'Quien controla más territorio en el tablero cuando termina la partida.' },
      { question: '¿Qué son los ojos de un grupo?', answer: 'Espacios libres dentro de tus piedras: sin dos ojos, el grupo puede ser capturado.' },
      { question: '¿Se puede jugar contra otra persona?', answer: 'No, todos los rivales los calcula la máquina y no hay modo para dos jugadores.' },
    ],
    tips: ['Un grupo con dos ojos ya no puede ser capturado: defiéndelo pronto.', 'Repasa las partidas grabadas para reconocer los patrones del rival.', 'Cuenta el territorio contrario antes de lanzarte a atacar.'],
  },
  'hong-kong-mahjong-html5': {
    howToPlay: ['Roba una ficha del muro y descártala cuando te convenga.', 'Canta un pong, un chow o un kan cuando la ficha te encaje.', 'Forma cuatro conjuntos y una pareja para ganar la mano.', 'Necesitas 3 fan como mínimo; el máximo que se puntúa es 10.'],
    faq: [
      { question: '¿Cuántas fichas tiene la pared?', answer: 'Ciento treinta y seis: 108 de números y 28 de honores.' },
      { question: '¿Cómo puntúa la mano de trece huérfanos?', answer: 'Se valora con 10 fan y exige un terminal y un honor de cada tipo, con una pareja.' },
      { question: '¿Se juegan dinero real en esta versión?', answer: 'No: el juego no cobra ni admite apuestas, solo lleva la cuenta de los fan.' },
    ],
    tips: ['Una mano totalmente oculta suma 1 fan, así que evita cantar pronto.', 'Cada trío de dragones vale 1 fan y dobla su valor al llegar a tres.', 'Si otro completa la mano con tu descarte, tú pagas la mano entera.'],
  },
  'initial-d-another-stage-cn-gba-2002': {
    howToPlay: ['Elige una orden: acelerar, frenar, derrapar o adelantar.', 'Consulta el mapa del tramo para ver la siguiente curva.', 'Vigila la tensión y el agarre en cada giro.', 'Aplica el turbo cuando el rival quede lejos en la recta.'],
    faq: [
      { question: '¿Cómo se controla el coche?', answer: 'Por comandos escritos: aceleras, frenas o derrapas en el momento clave de cada curva.' },
      { question: '¿Qué cambia en esta edición?', answer: 'Es la versión de Game Boy Advance publicada en chino, con textos y menús traducidos.' },
      { question: '¿Cuántos rivales hay en cada carrera?', answer: 'Uno, porque cada prueba es un duelo entre dos coches.' },
    ],
    tips: ['No giras el volante: decides por comandos, y cada curva pide uno.', 'Aprende de memoria el orden de las curvas de cada montaña.', 'Defender el interior de la curva cuesta menos que ir por fuera.'],
  },
  'initial-d-another-stage-gba-2003': {
    howToPlay: ['Toca el freno mientras giras para entrar en derrape.', 'Suelta el acelerador al final para recuperar el agarre.', 'Cambia de marcha para no quedarte corto en las rectas.', 'Aprovecha el rebufo del rival al entrar en la zona rápida.'],
    faq: [
      { question: '¿Qué hace falta para ganar un duelo?', answer: 'Dominar el derrape en las curvas y llegar antes que el rival a la meta.' },
      { question: '¿Se guardan las mejoras del coche?', answer: 'Sí, las piezas que mejoras se conservan entre las etapas.' },
      { question: '¿Se puede alcanzar a un rival más rápido?', answer: 'Sí, si dominas el derrape; el rebufo de su coche da una ventaja corta.' },
    ],
    tips: ['Frenar antes de la curva y girar con el freno mantiene el coche dentro.', 'Mide cuánto derrape aguantas: pasarte significa salir de pista.', 'Repara y mejora el coche entre carreras para tocar más velocidad punta.'],
  },
  'initial-d-ps1-1998': {
    howToPlay: ['Desciende la montaña y coloca el coche en paralelo al rival.', 'Pisa el freno y gira a la vez para deslizar el tren trasero.', 'Mantén el acelerador durante toda la fase de deriva.', 'Elige nitro en las rectas donde no haya curvas cercanas.'],
    faq: [
      { question: '¿Hay modo historia en la versión de PlayStation?', answer: 'Sí, sigue el argumento del anime y desbloquea rivales por las rutas.' },
      { question: '¿Cuántas personas pueden jugar a la vez?', answer: 'Es para un solo jugador, conduciendo un coche por vez.' },
      { question: '¿Para qué sirve el nitro?', answer: 'Para ganar metros en las rectas y cerrar la distancia con el rival.' },
    ],
    tips: ['El punto de frenada importa más que la velocidad punta en estas rutas.', 'Rozar el bordillo devuelve el control antes que frenar a fondo.', 'Un coche mal cuidado pierde adherencia en las curvas cerradas.'],
  },
  'international-superstar-soccer-pro-ps1-1997': {
    howToPlay: ['Mueve al jugador que lleva el balón con el D-Pad.', 'Pulsa el botón de pase y busca al compañero más cercano.', 'Mantén el botón de chute para chutar con más potencia.', 'Cambia de jugador si te roban el balón.'],
    faq: [
      { question: '¿Cuántos jugadores controlas a la vez?', answer: 'Solo manejas a uno de los once: los demás se colocan solos según la formación que elegiste.' },
      { question: '¿Cómo se controla el reloj del partido?', answer: 'Se juega con un tiempo fijo, el mismo que en las retransmisiones de TV, y cada mitad lleva su propio reloj.' },
      { question: '¿Se puede cambiar de equipo a mitad de partido?', answer: 'No. El equipo y la formación se eligen en el menú antes de salir al campo y no se tocan durante el juego.' },
    ],
    tips: ['Encadena pases cortos y no te arriesgues con balones largos.', 'En los corners, busca al jugador que esté dentro del área.', 'Baja la formación si vas ganando para cerrar los espacios.'],
  },
  'international-superstar-soccer-snes-1995': {
    howToPlay: ['Corre con la cruceta hasta el jugador que tiene el balón.', 'Pasa con A a un compañero cercano o cambia de jugador.', 'Chuta con B y elige la altura del disparo.', 'Presiona Y para entrar a pie y quitarle el balón al rival.'],
    faq: [
      { question: '¿Se puede jugar de dos en la misma consola?', answer: 'Sí, admite dos jugadores en la misma Super Famicom, cada uno al mando de un equipo durante el mismo partido.' },
      { question: '¿Qué diferencia hay entre pasar y chutar?', answer: 'El pase se queda cerca del compañero y el tiro va a la portería; confundirse de botón cuesta un gol.' },
      { question: '¿Se puede repetir el partido con el mismo equipo?', answer: 'Claro, vuelves al menú, eliges de nuevo la selección y ajustas la formación hasta que la salida te convenza.' },
    ],
    tips: ['Construye la jugada desde atrás antes de buscar el ataque.', 'Un portero bien colocado vale más que un tiro lejano.', 'Salta a por los centros cuando el balón va al área.'],
  },
  'jackal-nes-1988': {
    howToPlay: ['Mueve el jeep con el D-Pad en las ocho direcciones.', 'Dispara la ametralladora hacia donde mira el vehículo.', 'Lanza granadas con el botón de abajo para reventar búnkeres.', 'Pasa por encima del prisionero para subirlo a bordo.'],
    faq: [
      { question: '¿Cómo se rescata a los prisioneros?', answer: 'Conduces el jeep encima del cautivo y lo recoges sin pulsar nada; luego lo llevas hasta el helicóptero.' },
      { question: '¿Cuántos rehenes caben en el jeep?', answer: 'El vehículo admite a un grupo de cautivos a la vez y cada viaje al helicóptero sube el arma y la puntuación.' },
      { question: '¿Cómo se reparten dos jugadores en la partida?', answer: 'Sí, aunque en el original ambos se turnan: cada uno maneja su jeep en una fase distinta del campo de batalla.' },
    ],
    tips: ['Cada rescate te da puntos y más potencia de fuego.', 'Espera a que el vehículo se aleje antes de cruzar la base.', 'No te quedes quieto en el mismo sitio, el fuego enemigo te busca.'],
  },
  'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001': {
    howToPlay: ['Camina con las flechas por los mapas isométricos.', 'Habla con los vecinos para aceptar misiones nuevas.', 'Pulsa el botón de golpe y esquiva cuando el enemigo ataca.', 'Abre el inventario para gastar pociones durante la pelea.'],
    faq: [
      { question: '¿Cómo funciona la pelea en esta edición?', answer: 'La pelea corre en directo: el espadachín golpea cuando pulsas y las técnicas salen con un botón aparte.' },
      { question: '¿Necesito instalar algo para jugar?', answer: 'Al ser la versión HTML5, la partida arranca en el navegador y no depende de descargas ni de instalación.' },
      { question: '¿Hay distintos finales según tus decisiones?', answer: 'Sí, lo que eliges durante la historia cambia el desenlace y abre rutas nuevas para el resto del viaje.' },
    ],
    tips: ['Combina golpes seguidos para formar una combo más larga.', 'Gasta los puntos de técnica en las armas de mayor daño.', 'Aléjate del jefe y muévete rápido para evitar su área de ataque.'],
  },
  'jin-yong-heroes-2-enhanced-flash-2006': {
    howToPlay: ['Reparte los puntos de atributo al crear a tu personaje.', 'Habla con los maestros para aprender técnicas nuevas.', 'Lucha por turnos: elige acción, objetivo y técnica.', 'Sube de nivel en la escuela para mejorar tus atributos.'],
    faq: [
      { question: '¿Qué efecto tiene la facción que eliges?', answer: 'Marca tu reputación en el jianghu y abre eventos distintos durante la partida, con misiones distintas.' },
      { question: '¿Puedo usar objetos en combate?', answer: 'Sí, en la ventana de combate puedes gastar pociones y objetos para curar al grupo o inclinar el marcador.' },
      { question: '¿Las decisiones quedan guardadas?', answer: 'Lo que eliges durante la partida se guarda y determina la ruta que se abre en los capítulos siguientes.' },
    ],
    tips: ['Aprende una técnica fuerte antes de meterte en el mapa.', 'Recluta compañeros pronto para tener más manos en el combate.', 'Tus decisiones morales cambian las misiones que te salen.'],
  },
  'jin-yong-heroes-3-flash-2009': {
    howToPlay: ['Responde el cuestionario inicial para fijar tus atributos.', 'Entrena los meridianos en las escuelas que visites.', 'Acepta misiones de las facciones para ganar experiencia.', 'Lucha por turnos y usa tu mejor técnica en el momento clave.'],
    faq: [
      { question: '¿Qué son los meridianos?', answer: 'Son las rutas internas que se entrenan en las escuelas; subir su nivel abre técnicas mucho más potentes.' },
      { question: '¿Hay eventos con hora límite?', answer: 'Sí, algunas citas del calendario solo se dan si llegas a tiempo al lugar donde se van a celebrarse.' },
      { question: '¿Se puede jugar sin seguir la trama principal?', answer: 'Sí, el mapa es libre y puedes recorrerlo a tu ritmo, sin la obligación de completar las misiones centrales.' },
    ],
    tips: ['Busca pronto a un maestro de energía interna.', 'Los minijuegos sirven para subir fuerza y agilidad.', 'Copia a tus compañeros si tienen un estilo parecido.'],
  },
  'jin-yong-qun-xia-zhuan-dos-1996': {
    howToPlay: ['Crea a tu héroe y reparte los puntos de atributo.', 'Desplázate por el mapa y habla con quien encuentres.', 'En el combate por turnos, usa técnica, arma y objeto.', 'Sube de nivel con las peleas y los eventos del camino.'],
    faq: [
      { question: '¿Qué son los catorce libros legendarios?', answer: 'Son los manuales de kung fu escondidos por el mundo del juego; cada uno que encuentras sube mucho tu nivel.' },
      { question: '¿El combate es por turnos?', answer: 'Sí, cada miembro del grupo actúa una vez por turno y eliges entre técnica, arma, objeto o retirada.' },
      { question: '¿Puedo reclutar a los héroes de las novelas?', answer: 'Sí, si cumples las condiciones de cada uno puedes sumarlos al grupo para que peleen a tu lado.' },
    ],
    tips: ['Recluta a dos o tres compañeros y equilibra el grupo.', 'Concentra el esfuerzo en pocas técnicas potísimas.', 'Cuida a los más débiles con pociones y con la posición.'],
  },
  'jojo-s-bizarre-adventure-ps1-1998': {
    howToPlay: ['Elige luchador y mantén pulsada la dirección para acercarte.', 'Pulsa el botón de golpe y encadena golpes en el aire.', 'Invoca tu Stand con su botón y lanza su ataque especial.', 'Defiende en el momento exacto para esquivar un golpe fuerte.'],
    faq: [
      { question: '¿Qué es un Stand?', answer: 'Es la entidad espiritual de cada personaje: se invoca con un botón y cambia por completo su juego de ataque.' },
      { question: '¿Cuántos luchadores hay?', answer: 'El reparto está tomado del tercer arco del manga, así que cada Stand aporta un estilo de combate distinto.' },
      { question: '¿Se puede jugar a dos en la misma consola?', answer: 'No, el combate es para un solo jugador contra la máquina, aunque el rival se adapte a tu manera de jugar.' },
    ],
    tips: ['Mide el Stand: en cuanto se rompe quedas sin defensa.', 'Ataques seguros al principio para cargar la barra del Stand.', 'Gasta el Super Move solo cuando veas el hueco del rival.'],
  },
  'jurassic-park-genesis-1993': {
    howToPlay: ['Avanza con la cruceta por la selva y las cuevas.', 'Lanza dardos con el botón para aturdir dinosaurios.', 'Busca llaves y tarjetas que abren puertas cerradas.', 'Sube a los nodos de energía y reactiva la seguridad.'],
    faq: [
      { question: '¿Para qué sirven los dardos?', answer: 'Aturden a los dinosaurios pequeños durante unos segundos; no los matan, solo te dan tiempo para huir.' },
      { question: '¿Cómo se restaura la seguridad del parque?', answer: 'Vuelves a los nodos de energía con las llaves en la mochila y activas cada terminal con el botón de acción.' },
      { question: '¿Se juega en solitario o en compañía?', answer: 'Es un juego para un solo jugador, con gráficos y efectos de sonido de la consola de 16 bits.' },
    ],
    tips: ['Escóndete en la hierba alta cuando se acerque un velociráptor.', 'Las vallas electrificadas debilitan al dinosaurio que las toca.', 'Memoriza los patrones de los enemigos antes de cruzar la zona abierta.'],
  },
  'king-of-gladiator-arcade-2002': {
    howToPlay: ['Muévete con el joystick y encadena golpes rápidos y pesados.', 'Salto más ataque: el especial barre la pantalla.', 'Recoge las armas caídas en el suelo para alargar tu alcance.', 'Retrocede tras cada tanda para no quedar rodeado.'],
    faq: [
      { question: '¿Pueden jugar dos personas en la misma recreativa?', answer: 'Sí, esta versión de recreativa admite dos jugadores a la vez en la misma pantalla.' },
      { question: '¿Qué hacen los objetos que hay en el suelo?', answer: 'Las armas recogidas aumentan el alcance del golpe y el daño que hace, así que conviene pasarlas siempre.' },
      { question: '¿Cuándo conviene usar el especial?', answer: 'Cuando te rodean varios enemigos, porque consume un poco de vida pero despeja la pantalla.' },
    ],
    tips: ['Separa a un enemigo del grupo antes de encadenar tu combo.', 'Conserva los objetos de vida para el jefe final de cada fase.', 'El golpe pesado tarda más, pero derriba a varios enemigos de una vez.'],
  },
  'knights-of-valour-plus-arcade-1999': {
    howToPlay: ['Elige uno de los cinco guerreros antes de salir a la calle.', 'Muévete a los lados y golpea en combo.', 'Salto y ataque juntos: golpe especial que consume vida.', 'Recoge espadas y lanzas para atacar más lejos.'],
    faq: [
      { question: '¿Con cuántos guerreros se cuenta?', answer: 'Puedes escoger entre cinco guerreros, cada uno con su propio estilo de combate y su super.' },
      { question: '¿Cómo se desbloquea el super?', answer: 'La barra de magia se llena al golpear; cuando está completa, el especial se convierte en un super.' },
      { question: '¿Qué hace falta para vencer al jefe de cada fase?', answer: 'Llegar con la vida alta, porque el jefe final castiga mucho y apenas deja tregua.' },
    ],
    tips: ['Usa los lanzamientos para apartar a los soldados y abrir hueco.', 'Guarda la comida para después de la oleada, no antes.', 'Esquiva el golpe anunciado del jefe y contraataca al recuperar el equilibrio.'],
  },
  'labrador-and-his-friends-nintendo-ds-2009': {
    howToPlay: ['Elige tu cachorro y ponle un nombre con el lápiz táctil.', 'Toca los iconos de comida, agua, aseo y juego para cuidarlo.', 'Dibuja con el lápiz sobre la pantalla para cepillarlo.', 'Da órdenes en voz alta durante las pruebas de obediencia.'],
    faq: [
      { question: '¿Necesito el micrófono para jugar?', answer: 'No, solo para las pruebas de obediencia, donde tienes que decir la orden en voz alta.' },
      { question: '¿Puedo tener más de un perro?', answer: 'Sí, a medida que subes de nivel desbloqueas otras razas y más objetos para la casa.' },
      { question: '¿Qué pasa si descuido al labrador?', answer: 'Bajan sus medidores de salud y de alegría, y deja de responder bien a tus órdenes.' },
    ],
    tips: ['Reparte la comida y el agua entre los dos medidores antes de salir.', 'Haz los minijuegos de buscar y de caminar para subir la confianza.', 'Elige un perro por vez, así no descuidas al resto de la casa.'],
  },
  'life-force-nes-1988': {
    howToPlay: ['Mueve la nave con la cruceta y dispara.', 'Recoge las cápsulas para ganar láseres, velocidad y escudo.', 'Alterna tramos horizontales y verticales según la zona.', 'Limpia la oleada de enemigos antes de pasar de zona.'],
    faq: [
      { question: '¿Cuántas fases tiene?', answer: 'Seis etapas que van del espacio exterior a zonas orgánicas, con nave y jefes colosos.' },
      { question: '¿Qué son las opciones que me siguen?', answer: 'Son satélites que duplican tus disparos; si los pierdes, dejan de acompañarte hasta que recojas otra cápsula.' },
      { question: '¿Es muy difícil?', answer: 'Sí, es un shooter exigente: memoriza los patrones de los jefes antes de cada combate.' },
    ],
    tips: ['Recoge primero las cápsulas de láser: multiplican tu potencia de fuego.', 'Mantente en movimiento; quedarte quieto es la forma más rápida de perder.', 'En las zonas estrechas, sube y baja con calma en vez de acelerar.'],
  },
  'light-and-darkness-crystal-conflict-nes-2003': {
    howToPlay: ['Camina con la cruceta y entra en pueblos y mazmorras.', 'Habla con los vecinos del pueblo para avanzar en la trama.', 'En combate eliges atacar, usar magia, un objeto o huir.', 'Gasta oro en equipo antes de entrar en la mazmorra.'],
    faq: [
      { question: '¿Cómo se resuelven los combats?', answer: 'Sí, en cada ronda eliges la acción del personaje y el enemigo responde después.' },
      { question: '¿Qué hago con el oro?', answer: 'Lo inviertes en armas, armaduras y consumos que puedes comprar en las tiendas de cada pueblo.' },
      { question: '¿Hay guardado de partida?', answer: 'En la versión de Famicom no hay guardado: apaga la consola y perderás el progreso.' },
    ],
    tips: ['Ataca primero a los enemigos débiles y ahorra las pociones.', 'Mantén siempre curaciones en el inventario para los combates al azar.', 'Reserva los puntos de magia para los jefes de mazmorra.'],
  },
  'lilo-stitch-trouble-in-paradise-ps1-2002': {
    howToPlay: ['Controla a Stitch, salta y trepa para pasar las zonas.', 'Estira los brazos para alcanzar objetos lejanos y colgarse.', 'Cambia a Lilo cuando el nivel te pida una idea o una maña.', 'Golpea a los experimentos y reserva el especial.'],
    faq: [
      { question: '¿Se puede cambiar de personaje?', answer: 'Sí, Lilo y Stitch se alternan cuando el nivel lo pide para resolver un acertijo.' },
      { question: '¿Para qué sirve explorar?', answer: 'Los objetos escondidos desbloquean contenido extra dentro del juego.' },
      { question: '¿En qué plataforma corre?', answer: 'Es una versión de PlayStation 1 de 2002, en 3D, pensada para un solo jugador.' },
    ],
    tips: ['Antes de un jefe, esquiva hasta ver el patrón y ataca en su descanso.', 'Repasa cada rincón del nivel: los coleccionables están bien escondidos.', 'Estira el cuerpo de Stitch para alcanzar plataformas que parecen lejanas.'],
  },
  'magic-tower-flash-2000': {
    howToPlay: ['Avanza casilla a casilla con las flechas del teclado.', 'Choca contra un monstruo y el combate es automático.', 'Abre cada puerta con la llave de su mismo color.', 'Sube los 50 pisos y rescata a la princesa de la torre.'],
    faq: [
      { question: '¿Cuántos pisos tiene la torre?', answer: 'Cincuenta, y en cada uno hay monstruos, puertas de colores y objetos que reparten.' },
      { question: '¿Cómo funciona el combate?', answer: 'El daño se aplica solo al chocar, comparando ataque contra defensa, así que lo que cuenta es tu equipo.' },
      { question: '¿Conviene pelear con todos los monstruos?', answer: 'No siempre: si te falta vida, saltarte a un enemigo débil te deja subir con los recursos intactos.' },
    ],
    tips: ['Sube primero tu defensa: reduce el daño de cada golpe recibido.', 'Guarda las llaves y no abras puertas hasta necesitar el objeto.', 'Calcula el coste de cada batalla antes de tocar al monstruo.'],
  },
  'mahjong-academy-arcade-1989': {
    howToPlay: ['Robas con el botón del muro y descartas la ficha que elijas.', 'Forma tríos y una pareja para cerrar la mano ganadora.', 'Los descartes rivales te dicen qué ficha te falta.', 'La secuencia completa puntúa más que una mano corriente.'],
    faq: [
      { question: '¿Con cuántas fichas empiezas cada mano?', answer: 'Empiezas con trece fichas repartidas; en cada turno robas una y sueltas otra hasta completar la mano.' },
      { question: '¿Te enfrentas a otras personas?', answer: 'No, juegas contra rivales del ordenador y hay dialogues con personajes del tema escolar.' },
      { question: '¿Es un juego de azar o de estrategia?', answer: 'El reparto y el robo son aleatorios, pero qué guardas y qué tiras lo decides tú; aquí no se cobra ni se apuesta.' },
    ],
    tips: ['Empieza soltando las fichas sueltas: son las que menos estorban.', 'Conserva los tríos ya montados, son la base de cualquier mano.', 'Si un rival está a punto de cerrar, cambia a tirar fichas seguras.'],
  },
  'mahjong-chao-ji-man-guan-2-arcade-2002': {
    howToPlay: ['Elige una ficha y envíala al centro para soltarla.', 'Roba del muro a tu turno y controla las fichas que quedan.', 'Completa cuatro grupos de tres y una pareja para cerrar.', 'Busca las combinaciones especiales, que valen más puntos.'],
    faq: [
      { question: '¿Se puede jugar con dinero real aquí?', answer: 'No: la entrada no cobra ni ofrece apuestas; el resultado lo decide la partida y las fichas salen al azar.' },
      { question: '¿En qué se diferencia del arcade original?', answer: 'Corre en HTML5, con efectos visuales mejorados y una puntuación más competitiva; las reglas siguen siendo clásicas.' },
      { question: '¿Cuántos rivales aparecen en cada ronda?', answer: 'Juegas contra rivales automáticos por rondas, y el nivel sube de dificultad a medida que avanzas.' },
    ],
    tips: ['Al principio tira las fichas huérfanas para construir una base firme.', 'Si un oponente está cerca de ganar, pasa a un juego defensivo.', 'Vigila cuántas quedan en el muro para calcular tu ritmo.'],
  },
  'maplestory-ds-nds-2010': {
    howToPlay: ['Elige entre Guerrero, Ladrón, Arquero o Mago antes de salir.', 'Avanza con el D-Pad y salta los huecos con el botón A.', 'Golpea de cerca o dispara a distancia según tu clase.', 'Toca los botones de arriba para lanzar las habilidades.'],
    faq: [
      { question: '¿Es el mismo juego que el de PC?', answer: 'No del todo: es una aventura para un solo jugador que adapta el mundo del juego en red a cuatro protagonistas.' },
      { question: '¿Cuántas historias incluye?', answer: 'Cuatro, una por personaje, con trayectorias propias que terminan convergiendo en un mismo punto.' },
      { question: '¿Cómo recuperas vida durante los combates?', answer: 'Usa las pociones del inventario para recuperar vida y maná, y reserva algunas para los combates contra jefes.' },
    ],
    tips: ['Domina los combos básicos antes de meterte en grupos grandes de enemigos.', 'En los jefes, esquiva el aviso previo antes de contraatacar.', 'Sube tu árbol de habilidades pronto para desbloquear mejores ataques.'],
  },
  'mario-and-luigi-superstar-saga-gba-2003': {
    howToPlay: ['Controlas a Mario con un botón y a Luigi con otro a la vez.', 'Combina ambos botones para el salto alto y el giratorio.', 'Pulsa tu botón cuando conecte el golpe para hacer crítico.', 'Golpea enemigos antes de la batalla y ganarás la iniciativa.'],
    faq: [
      { question: '¿Cómo salen los ataques especiales?', answer: 'Los ataques Bros. salen de combinaciones precisas de botones y gastan puntos Bros., que recuperas al acertar golpes.' },
      { question: '¿El combate es en tiempo real?', answer: 'No, va por turnos: eliges la acción, responde el enemigo y cada turno tiene un temporizador que marcar.' },
      { question: '¿Se guarda la partida en esta versión?', answer: 'Sí, la versión de Game Boy Advance guarda el progreso en el cartucho, así que puedes volver al último punto.' },
    ],
    tips: ['Observa el patrón del jefe un par de turnos antes de atacar.', 'Reparte los golpes entre los dos hermanos para gastar menos puntos.', 'Lleva siempre un objeto de curación por si el temporalizador aprieta.'],
  },
  'mario-kart-64-n64-1996': {
    howToPlay: ['Gira con el joystick y acelera con el botón A.', 'Pulsa R al girar para derrapar y soltar un mini-turbo.', 'Recoge las cajas: cada una da un objeto al azar.', 'Deja una banana en la curva para frenar al que viene detrás.'],
    faq: [
      { question: '¿Cuántos corredores comparten pista contigo?', answer: 'En cada carrera compites contra siete pilotos de la consola, y las pistas están agrupadas en varios copas.' },
      { question: '¿Los objetos del recorrido son aleatorios?', answer: 'Sí: cada caja entrega un objeto al azar, así que puede tocarte una estrella con invencibilidad o algo inútil.' },
      { question: '¿El juego guarda el progreso?', answer: 'Guarda en el cartucho los copas superadas y tus mejores tiempos, aunque el resto de la partida no se conserva.' },
    ],
    tips: ['Practica el derrape en las rectas antes de entrar en las curvas rápidas.', 'Reserva el caparazón para la última vuelta en vez de gastarlo pronto.', 'No pongas bananas en las rectas: frenan a los que van detrás.'],
  },
  'megaman-x-snes-1993': {
    howToPlay: ['Corre, salta y dispara con el X-Buster en ocho direcciones.', 'Consigue la mejora de piernas para poder hacer el dash.', 'Salta de pared en pared para llegar a las plataformas altas.', 'Derrota al mecaniloide de cada zona para obtener su arma.'],
    faq: [
      { question: '¿Las etapas se juegan en orden?', answer: 'No: puedes visitar las ocho zonas en el orden que prefieras, así que conviene empezar por la más sencilla.' },
      { question: '¿Para qué sirve el arma de cada jefe?', answer: 'Cada arma tiene un efecto propio y suele ser especialmente eficaz contra otro mecaniloide.' },
      { question: '¿Se puede jugar con alguien más?', answer: 'No, todo el juego está pensado para una sola persona, sin modo cooperativo ni combate a dos.' },
    ],
    tips: ['Mantén pulsado el disparo para romper muros y enemigos cargados.', 'Los fragmentos escondidos en las etapas dan piezas para el arma principal.', 'Estudia el patrón del jefe en un intento fallido antes de volver.'],
  },
  'metal-gear-2030-cn-gbc': {
    howToPlay: ['Avanza por las salas de la base y cúbrete en las sombras.', 'Espera a que el guardia mire a otro lado y dispara entonces.', 'Guarda energía y munición para los enemigos más pesados.', 'Registra la base con tus objetos para abrir zonas nuevas.'],
    faq: [
      { question: '¿En qué idioma está la historia?', answer: 'La historia, la radio y los nombres propios están en chino; los nombres pequeños se cambian a inglés en las opciones.' },
      { question: '¿Es una edición oficial de Konami?', answer: 'No: es un trabajo de traducción de un grupo de fans, con créditos propios, y el juego original sigue siendo de Konami.' },
      { question: '¿Se puede jugar a dos?', answer: 'La campaña es para un solo jugador; el juego sí permite enlazar por cable cartuchos de distintas versiones regionales.' },
    ],
    tips: ['Pégate a las paredes y espera a que el guardia termine su ronda.', 'Gasta la munición solo contra el guardia que te haya detectado.', 'Guarda al menos un recurso por si la alarma salta antes de lo previsto.'],
  },
  'metal-slug-arcade-1996': {
    howToPlay: ['Corre, salta y agáchate con el joystick mientras disparas.', 'Saca la granada y lánzala en arco al grupo de soldados.', 'Recoge las armas pesadas de las bases para disparar más.', 'Libera a los cautivos al final de la etapa para sumar.'],
    faq: [
      { question: '¿Puede entrar un segundo jugador en la partida?', answer: 'Sí, la ficha del catálogo la registra con dos jugadores y el juego permite jugar en cooperativo en la misma pantalla.' },
      { question: '¿Las armas especiales tienen munición limitada?', answer: 'Sí: la ametralladora y el lanzacohetes gastan munición, así que conviene guardarlos para vehículos y jefes.' },
      { question: '¿Qué pasa si te quedas sin vidas?', answer: 'Al gastar la última vida la partida vuelve al primer nivel; los recreativos no guardan el avance.' },
    ],
    tips: ['Salta por encima de las balas rasas y agáchate cuando el jefe dispare.', 'Recoge a los cautivos antes del final: cada uno suma puntos.', 'Ahorra las granadas para las ametralladoras, no para soldados sueltos.'],
  },
  'metal-slug-x-arcade-1999': {
    howToPlay: ['Avanza con el joystick y dispara con el botón de ataque.', 'Salta para esquivar los disparos y lanza granadas.', 'Agáchate para pasar bajo las granadas y apuntar.', 'Libera a los prisioneros para ganar puntos y armas.'],
    faq: [
      { question: '¿Admite la placa de arcade a dos jugadores?', answer: 'Es cooperativo para dos: el segundo jugador entra en cualquier momento y controla al otro soldado.' },
      { question: '¿Existe alguna forma de guardar la partida?', answer: 'En la versión de navegador no hay guardado, así que un error te obliga a reiniciar el nivel.' },
      { question: '¿Para qué sirven las armas pesadas?', answer: 'La ametralladora y el lanzacohetes amplían tu alcance y disparan más rápido, a cambio de munición.' },
    ],
    tips: ['Dispara a los grupos enteros: al caer sueltan el icono POW.', 'Guarda las granadas para el jefe; contra soldados rasos se desperdician.', 'El tanque aguanta mucho: entra, dispara a ráfagas y sal antes de que reviente.'],
  },
  'mother-2-deluxe-snes-1994': {
    howToPlay: ['Habla con los vecinos para conseguir pistas.', 'Registra papeleras, cajones y armarios al pasar.', 'En combate elige Luchar, PSI, Objetos o Huir.', 'Guarda la partida en los teléfonos de la calle.'],
    faq: [
      { question: '¿Es un juego oficial de Nintendo?', answer: 'No lo es: es un hack de fans que amplía el original con zonas, jefes y opciones nuevas.' },
      { question: '¿Las PSIs son obligatorias?', answer: 'Son tu única fuente de daño a distancia y de curación, y suben de nivel según cuánto las usas.' },
      { question: '¿Se pueden evitar los encuentros aleatorios?', answer: 'Sí: si plantas cara a los enemigos en la calle antes de que te toquen, te ahorras la pantalla de batalla.' },
    ],
    tips: ['Haz una ronda de PSIs por la calle: subir de nivel cuesta poco y ahorra viajes.', 'Gasta la PSI fuerte contra el jefe y reserva la curación para el final.', 'Revisa las papeleras y los armarios; ahí está el dinero para las tiendas.'],
  },
  'murdoku-html5-2026': {
    howToPlay: ['Coloca a un sospechoso por celda de la cuadrícula.', 'Descarta filas, columnas y regiones ya ocupadas.', 'Usa los datos de ubicación para deducir al asesino.', 'Marca a quien quedó solo con la víctima y cierra el caso.'],
    faq: [
      { question: '¿En qué se diferencia de un sudoku normal?', answer: 'Allí se repiten números; aquí se colocan sospechosos y las pistas dicen quién estaba cerca de quién.' },
      { question: '¿Hay más casos después del primero?', answer: 'Sí, la dificultad sube por niveles: hay casos cortos gratis y libros más largos que exigen más deducción.' },
      { question: '¿Hace falta adivinar para avanzar?', answer: 'Casi nunca: cada casilla tiene una deducción lógica, así que conviene revisar antes de colocar a nadie.' },
    ],
    tips: ['Empieza por la pista más restrictiva: una fila con dos candidatos se resuelve.', 'Anota en papel quién estaba lejos del lugar del crimen antes de colocar a nadie.', 'Si una casilla admite tres nombres, déjala vacía hasta que el tablero la fije.'],
  },
  'naruto-shippuden-ultimate-impact-psp-2011': {
    howToPlay: ['Mueve a Naruto con el joystick y encadena combos.', 'Fija a un enemigo con el gatillo para golpear solo a él.', 'Carga el chakra golpeando y lánzale ninjutsu al llenarse.', 'Bloquea o sustitúyete para esquivar los ataques.'],
    faq: [
      { question: '¿Cuántos personajes se pueden usar?', answer: 'El elenco es amplio, con shinobis de distintas series, y cada uno tiene su propio estilo y sus técnicas.' },
      { question: '¿El chakra se gasta al usar ninjutsu?', answer: 'La barra se llena golpeando y se vacía al lanzar ninjutsu, así que usa el golpe normal para recargarla.' },
      { question: '¿Hay modo historia?', answer: 'Sí, hay una campaña que recorre arcos clave del anime, con misiones, enemigos y jefes.' },
    ],
    tips: ['No gastes chakra en el primer enemigo: llénala con golpes y suéltala en el jefe.', 'La sustitución consume chakra: úsala solo si el ataque ya te va a alcanzar.', 'Mantén el bloqueo un instante antes del golpe para reducir el daño recibido.'],
  },
  'nba-jam-2000-n64-1999': {
    howToPlay: ['Pasa el balón con el botón de pase para preparar el mate.', 'Corre con el turbo para superar al defensor.', 'Tira desde fuera con el medidor de Encendido al máximo.', 'Robas el balón pulsando hacia el rival cuando puedes.'],
    faq: [
      { question: '¿Cuántos jugadores hay por partido?', answer: 'Se juega a dos contra dos: controlas a uno y el otro lo lleva el sistema en la pista.' },
      { question: '¿Qué es el medidor de Encendido?', answer: 'Se llena al encadenar canastas sin que el rival anote, y entonces tus tiros casi no se pueden tapar.' },
      { question: '¿El mate de alley-oop necesita a un compañero?', answer: 'Sí, alguien debe pasarte el balón por el aire mientras tú vas directo a la bandeja.' },
    ],
    tips: ['Con el turbo activo el mate sale desde más lejos: úsalo al final de la carrera.', 'Pasa primero y dispara después: el mate de alley-oop vale más.', 'No te quedes en el medio campo: los puntos se generan en la transición rápida.'],
  },
  'neighbours-from-hell-flash-2003': {
    howToPlay: ['Observa la rutina del vecino antes de montar nada.', 'Coloca plátanos y pegamento en el camino que sigue.', 'Recoge los objetos cuando mira hacia otro lado.', 'Escóndete tras los muebles si sospecha algo.'],
    faq: [
      { question: '¿Hay límite de tiempo?', answer: 'Sí, cada nivel es una prueba contrarreloj: si no rematas la broma a tiempo, el vecino te pilla.' },
      { question: '¿Qué objetos conviene usar?', answer: 'Los más útiles son el plátano, el pegamento y los petardos; encadenarlos multiplica el efecto.' },
      { question: '¿Se puede repetir un nivel?', answer: 'Sí: si el plan sale mal, vuelves a empezar el nivel, que es la mejor forma de aprender su rutina.' },
    ],
    tips: ['Coloca las trampas en cadena: una sola broma no le hace perder el paso.', 'Mira su cara: si frunce el ceño, vuelve al cuarto y espera un rato.', 'Coge las herramientas del taller y déjalas en el sitio donde tropieza.'],
  },
  'nekketsu-kakutou-densetsu-nes-1992': {
    howToPlay: ['Acércate y golpea con el botón A para vaciar su vida.', 'Salta hacia el oponente y encadena una patada.', 'Pulsa arriba al final del salto para tumbarlo.', 'Agáchate para bloquear y contraataca al levantarse.'],
    faq: [
      { question: '¿Cuántos peléan en cada ronda?', answer: 'Es de uno contra uno y por rondas: cada pelea acaba cuando alguien cae y pasa el turno.' },
      { question: '¿Hay tipos de golpe distintos?', answer: 'Sí, cada luchador tiene su juego de puños, patadas y un especial que solo funciona a corta distancia.' },
      { question: '¿Los rivales se vuelven más duros?', answer: 'Sí, cada ronda trae un oponente más fuerte, y el último aguanta más golpes que los anteriores.' },
    ],
    tips: ['No lances el especial al aire: úsalo cuando el rival quede sin espacio.', 'Alterna puños y patadas; si el rival espera tu puño, la patada lo sorprende.', 'Reserva el ataque especial para el rival más fuerte, que aguanta lo que tumba a los demás.'],
  },
  'new-super-mario-bros-nds-2006': {
    howToPlay: ['Corre con el joystick y salta sobre los huecos.', 'Pisa a los enemigos con la cabeza para saltarlos.', 'Recoge monedas y banderas de estrella para sumar puntos.', 'El hongo gigante rompe los ladrillos que cierran el paso.'],
    faq: [
      { question: '¿Pueden compartir la consola dos personas?', answer: 'Sí, el juego trae modo multijugador para compartir la misma consola.' },
      { question: '¿Qué versión es exactamente?', answer: 'Es la versión de Nintendo DS de 2006, con pantalla doble y controles en los laterales.' },
      { question: '¿Hace falta algún equipo aparte?', answer: 'No, se maneja con la consola de dos pantallas y sus botones laterales.' },
    ],
    tips: ['Guarda el hongo gigante para un tramo con ladrillos.', 'Salta sobre los enemigos en vez de golpearlos: así no pierdes el impulso.', 'Al final del nivel, toca el mástil para detener la cuenta atrás del tiempo.'],
  },
  'onet-master-html5': {
    howToPlay: ['Haz clic en una ficha para seleccionarla.', 'Elige su pareja y comprueba que el camino esté libre.', 'Rodea la ruta con un máximo de dos giros por los huecos.', 'Repite los enlaces hasta vaciar el tablero entero.'],
    faq: [
      { question: '¿Cómo se dibuja el camino entre dos fichas?', answer: 'Debe pasar por los huecos vacíos y doblar como mucho dos veces; si otra ficha ocupa el medio, el enlace no vale.' },
      { question: '¿Qué pasa si no queda ninguna pareja posible?', answer: 'La partida acaba porque no queda ningún movimiento posible, por eso conviene abrir huecos desde el principio.' },
      { question: '¿Con qué se controla el juego?', answer: 'Con clics del ratón sobre las fichas, dentro del navegador y sin instalar nada extra.' },
    ],
    tips: ['Retira primero las parejas de las esquinas: despejan el centro para el resto.', 'Piensa dos jugadas por adelantado, porque cada enlace puede cerrar otro camino.', 'Si quedan fichas sueltas en medio, busca igualdades separadas por una pieza.'],
  },
  'paperboy-n64-1999': {
    howToPlay: ['Acelera con el pedal y frena antes de cada cruce.', 'Lanza el periódico al buzón con el botón de acción.', 'Esquiva los perros y los coches que bajan por la calle.', 'Reparte los ejemplares que quedan antes de acabar el día.'],
    faq: [
      { question: '¿Qué pasa si lanzo el periódico a una ventana?', answer: 'Rompes el cristal y pierdes puntos; solo los buzones de los suscriptores dan puntos.' },
      { question: '¿Cuántos periódicos se reparten por jornada?', answer: 'El número está limitado, así que si los gastas antes de terminar la ruta la entrega queda incompleta.' },
      { question: '¿El clima estorba al apuntar?', answer: 'La lluvia y el viento desvían el lanzamiento, por lo que conviene tirar con más calma y margen.' },
    ],
    tips: ['Cuenta las ventanas antes de lanzar: un error cuesta más que un acierto.', 'Gira la vista para ver qué viene de frente en la calle.', 'Reparte primero a los suscriptores cercanos y deja el resto para el final.'],
  },
  'parasite-eve-ps1-1998': {
    howToPlay: ['Camina con el joystick y dispara con el botón de acción.', 'Carga el retículo y suelta el disparo en el punto débil.', 'Pulsa la barra ATB para usar la energía del parásito.', 'Cura a tu compañera antes de entrar en el combate final.'],
    faq: [
      { question: '¿Cómo se resuelve el combate?', answer: 'El movimiento es libre sobre el campo y los ataques salen de la barra ATB; el retículo cargado hace más daño.' },
      { question: '¿Conviene guardar la partida a menudo?', answer: 'Sí, es un juego largo y los enemigos golpean fuerte, así que perder el progreso duele mucho.' },
      { question: '¿Qué son las terminales de mejora?', answer: 'Son puntos del escenario donde subes el arma y la protección de Aya Brea con materiales que recoges.' },
    ],
    tips: ['Mantente en movimiento: los ataques de área alcanzan a quien se queda quieto.', 'Usa la energía del parásito con el retículo del todo cargado.', 'Guarda los objetos de curación para los jefes y no gastarlos antes.'],
  },
  'pipi-and-bibis-other-1991': {
    howToPlay: ['Corre a la izquierda o a la derecha con el joystick.', 'Salta a las plataformas altas y déjate caer por los huecos.', 'Coloca la carga en el terminal y activa la cuenta atrás.', 'Vuelve al ascensor antes de que el edificio estalle.'],
    faq: [
      { question: '¿Cuántos jugadores pueden jugar a la vez?', answer: 'Dos, uno por personaje: cada uno coloca su propia carga y toma su camino de salida.' },
      { question: '¿Qué hace el láser del personaje?', answer: 'Congela a los enemigos unos segundos, así que puedes apartarlos o pasar por delante.' },
      { question: '¿Qué ocurre si el contador llega a cero?', answer: 'El edificio explota y la partida termina; conviene activar la última bomba con margen.' },
    ],
    tips: ['Empieza por las plantas de arriba y baja después: así no repites camino.', 'Usa el láser en los pasillos estrechos antes de que el enemigo cierre el paso.', 'Si el tiempo aprieta, deja la carga final y corre al ascensor.'],
  },
  'pixeltris-html5-2026': {
    howToPlay: ['Mueve la pieza con las flechas izquierda y derecha.', 'Rota la pieza con la flecha arriba para encajar el hueco.', 'Suelta la pieza con la flecha abajo para bajarla de golpe.', 'Completa filas antes de que los bloques lleguen arriba.'],
    faq: [
      { question: '¿La velocidad cambia durante la partida?', answer: 'Sí, el descenso se acelera con la puntuación y al final las piezas llegan con muy poco margen.' },
      { question: '¿Se puede girar la pieza con el dedo?', answer: 'En pantallas táctiles hay botones en pantalla; en el teclado la rotación se hace con la flecha de arriba.' },
      { question: '¿Qué suma cada fila completa?', answer: 'Puntos y espacio vacío en el tablero; la dificultad sube de forma automática al acumular marcador.' },
    ],
    tips: ['Deja el montón plano: los huecos hondos solo se llenan con piezas rectas.', 'Baja la pieza rápido cuando la columna ya está despejada, así ganas segundos.', 'No acumules más de dos filas seguidas en la parte alta del tablero.'],
  },
  'pok-mon-heartgold-version-nds-2009': {
    howToPlay: ['Elige tu Pokémon inicial en el laboratorio del profesor Elm.', 'Captura criaturas en la hierba alta y en las cuevas.', 'Cura a tu equipo en el centro Pokémon antes de los combates.', 'Elige el ataque según el tipo del rival que tengas delante.'],
    faq: [
      { question: '¿Qué ventaja de tipo conviene buscar?', answer: 'El agua vence al fuego y la hierba al agua, así que revisa el tipo de tu rival antes de atacar.' },
      { question: '¿Se puede enlazar con la versión de SoulSilver?', answer: 'Sí, mediante la conexión local de la consola, siempre que tengas a mano una copia del otro juego.' },
      { question: '¿El compañero sale fuera de la Poké Ball?', answer: 'En esta versión sale de la Poké Ball y camina detrás de ti por el mundo.' },
    ],
    tips: ['Guarda a mano un Pokémon de cada tipo para cambiar según el rival.', 'Entrena solo en el centro Pokémon y no gastes objetos de curación en ruta.', 'Lee los diálogos de los gymnastas: cada uno da una pista sobre su tipo.'],
  },
  'pokemon-emerald-gba-2004': {
    howToPlay: ['Escoge tu inicial en el laboratorio del profesor Oak.', 'Debilita al rival y átrapalo con una Poké Ball.', 'Reúne las ocho insignias antes de desafiar a la Elite.', 'Habla con el botón A y cambia de criatura en el menú.'],
    faq: [
      { question: '¿Qué añade esta versión a la región?', answer: 'La zona Battle Frontier, con instalaciones donde se ponen a prueba los Pokémon que has entrenado.' },
      { question: '¿Cómo afecta el clima de la región?', answer: 'El reparto entre los dos legendarios decide si la zona sufre sequías o lluvias constantes, y eso cambia las rutas.' },
      { question: '¿Qué son las Máquinas Ocultas?', answer: 'Objetos que enseñas a un Pokémon para cruzar el agua, apartar rocas y abrir puertas bloqueadas.' },
    ],
    tips: ['Captura criaturas de distintos tipos para tener respuesta a cada gimnasio.', 'Entrena a tu equipo de forma pareja; uno solo muy fuerte no llega al final.', 'Guarda la partida antes de cada leyenda, por si toca empezar de nuevo.'],
  },
  'pokemon-firered-game-boy-advance-2004': {
    howToPlay: ['Escoge tu inicial entre los tres del profesor Oak.', 'Busca criaturas en la hierba alta y dentro de las cuevas.', 'Sana al equipo en los centros Pokémon tras cada combate.', 'Resuelve los acertijos de las cuevas para abrir el camino.'],
    faq: [
      { question: '¿Cuántas especies hay en la Pokédex?', answer: '151 de la región de Kanto, que se registran poco a poco según avanzas por el mapa.' },
      { question: '¿Sirve el adaptador inalámbrico de Game Boy Advance?', answer: 'El juego es compatible con ese adaptador, que permite enlazar consolas entre sí.' },
      { question: '¿Hay contenido extra tras la Liga?', answer: 'Sí, las Islas Sevii se desbloquean al final y aportan más criaturas para la colección.' },
    ],
    tips: ['Captura de todo tipo: un equipo equilibrado supera a uno de un solo tipo.', 'Guarda la partida antes de entrar en cada cueva, por si hay que repetirla.', 'Sube de nivel a todo el equipo a la vez, porque los niveles desiguales fallan.'],
  },
  'pokemon-gold-gbc-1999': {
    howToPlay: ['Explora la región de Johto y busca Pokémon salvajes.', 'Atrapa criaturas con las Poké Balls y entrénalas en combate.', 'Consigue las ocho insignias de gimnasio de la región.', 'Enfréntate a la Elite Four para proclamarte Campeón.'],
    faq: [
      { question: '¿Cuántas insignias hacen falta para el Alto Mando?', answer: 'Ocho, una por cada líder de gimnasio de Johto; después te espera la Elite Four.' },
      { question: '¿Cuesta dinero curar a los Pokémon?', answer: 'No, en los centros Pokémon tu equipo vuelve a la vida de forma gratuita.' },
      { question: '¿Qué efecto tiene el reloj del juego?', answer: 'Corre en tiempo real y alterna el día con la noche, lo que cambia lo que encuentras al recorrer las rutas.' },
    ],
    tips: ['Reparte los tipos en el equipo: un solo tipo no cubre los rivales.', 'El Team Rocket se cruza en el camino, ten a mano algún Pokémon de tipo Psíquico.', 'El reloj no se detiene: la noche cambia la escena aunque te quedes quieto.'],
  },
  'pokemon-leafgreen-game-boy-advance-2004': {
    howToPlay: ['Elige a Pikachu como compañero inicial en el laboratorio.', 'Atrapa Pokémon salvajes con las Poké Balls en las rutas.', 'Gana las ocho insignias de gimnasio para abrir nuevas zonas.', 'En la Zona Safari cambia de Pokémon con la rueda.'],
    faq: [
      { question: '¿Es la versión remake de Pokémon Verde?', answer: 'Sí, es un remake de Pokémon Green en la región de Kanto, con Pikachu como inicial.' },
      { question: '¿Cuántos Pokémon caben en el equipo?', answer: 'Seis como máximo; si capturas más, cambias uno desde el menú del equipo.' },
      { question: '¿Hay forma de guardar el avance?', answer: 'Sí, desde el menú de la partida; el estado queda solo en esa sesión de juego.' },
    ],
    tips: ['Sube de nivel a varios Pokémon a la vez: un equipo parejo aguanta mejor.', 'Usa movimientos de agua contra tipos fuego y de hielo contra los de planta.', 'En la Zona Safari, atrapa primero a los salvajes que corren hacia ti.'],
  },
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005': {
    howToPlay: ['El test de personalidad decide en qué Pokémon te conviertes.', 'Acepta misiones del tablón para ganar placa y experiencia.', 'En combate, mueve una casilla y ataca al enemigo cercano.', 'Come lo que hay en el suelo para que no te falte energía.'],
    faq: [
      { question: '¿Cómo se elige el Pokémon con el que juegas?', answer: 'Un test de personalidad del principio decide qué Pokémon eres durante toda la partida.' },
      { question: '¿Las mazmorras son siempre iguales?', answer: 'No, se generan al azar en cada recorrido, así que los pisos cambian de una partida a otra.' },
      { question: '¿Admite a un segundo jugador?', answer: 'No, está pensado para un solo jugador: el equipo de rescate lo controlas tú.' },
    ],
    tips: ['Enlaza dos movimientos seguidos para sacar un combo más potente.', 'Guarda los objetos de curación: en las zonas largas se acaban.', 'Recoge los ítems antes de atacar: a veces hay trampas en el suelo.'],
  },
  'pokemon-ruby-gba-2002': {
    howToPlay: ['Elige entre Torchic, Treecko o Mudkip como Pokémon inicial.', 'Gana las insignias de gimnasio hablando con cada líder.', 'Atrapa con las Poké Balls y nivel a tu equipo hasta seis.', 'Usa los movimientos de la máquina oculta para abrir caminos.'],
    faq: [
      { question: '¿Cuántas insignias hay que conseguir?', answer: 'Ocho, una por cada líder de gimnasio de Hoenn; después te espera la Liga Pokémon.' },
      { question: '¿Qué Pokémon inicial conviene?', answer: 'La elección es libre: Treecko y Torchic llevan ventaja frente a los de planta y fuego.' },
      { question: '¿Para qué sirven las Máquinas Ocultas?', answer: 'Movimientos que aprendes de un instructor y usas en el mapa para apartar piedras y cortar árboles.' },
    ],
    tips: ['Guarda Pociones antes de cada ruta: los salvajes debilitan a tu equipo.', 'En combate, un tipo acertado hace daño doble; cambia al Pokémon adecuado.', 'Los movimientos ocultos abren rutas y te hacen volver más rápido.'],
  },
  'pokemon-team-rocket-game-boy-advance-2000': {
    howToPlay: ['Acepta los encargos del cuartel general del Team Rocket.', 'Roba Pokémon a los entrenadores que pasan por la zona.', 'Combate por turnos con los que robaste para ganar nivel.', 'Evita llamar la atención: si te ven, la misión se complica.'],
    faq: [
      { question: '¿Es un juego oficial de Game Freak?', answer: 'No, es un hack de ROM no oficial y su contenido puede variar según la versión.' },
      { question: '¿De qué trata la historia?', answer: 'Juegas como miembro del Team Rocket: robas Pokémon y cumples las misiones que te asignan.' },
      { question: '¿Hay una Liga Pokémon que ganar?', answer: 'No: la campaña gira en torno a los encargos del equipo, no a las insignias de gimnasio.' },
    ],
    tips: ['Reparte los tipos en el equipo: un solo tipo falla a menudo.', 'Captura primero a Pokémon débiles; gastan menos Poké Balls.', 'Lee el objetivo de cada encargo antes de salir, porque cambia.'],
  },
  'prince-of-persia-the-sands-of-time-java-2003': {
    howToPlay: ['Usa las flechas para correr y el botón para saltar.', 'Golpea con la espada, bloquea y rueda para esquivar.', 'Usa la Daga del Tiempo para parar el agua y cruzar el paso.', 'Salta entre repisas pegado a la pared para no caer al vacío.'],
    faq: [
      { question: '¿Para qué móvil está hecha esta versión?', answer: 'Es una versión para teléfonos con Java ME, adaptada a pantallas pequeñas y teclado.' },
      { question: '¿Cuántas vidas tengo?', answer: 'No hay contador de vidas: la Daga del Tiempo te devuelve al punto anterior si caes al vacío.' },
      { question: '¿Es el mismo juego que la versión de consola?', answer: 'Comparte escenarios y mecánicas, pero el ritmo y los controles están adaptados al móvil.' },
    ],
    tips: ['La reserva de arena se llena al morir: no la gastes en saltos fáciles.', 'Carga la daga antes de un salto dudoso y vuelve atrás si caes.', 'Bloquea cuando ataque el enemigo y golpea en cuanto termine.'],
  },
  'professor-layton-and-the-curious-village-nds-2007': {
    howToPlay: ['Toca el icono del zapato para moverte por el pueblo.', 'Toca chimeneas y barriles para recoger monedas de pista.', 'Resuelve el enigma en la pantalla táctil con el lápiz.', 'Abre el cuaderno y apunta los datos antes de responder.'],
    faq: [
      { question: '¿Necesito el lápiz para jugar?', answer: 'En Nintendo DS sí: la pantalla táctil es la forma natural de responder y tomar notas.' },
      { question: '¿Qué son los Picarats?', answer: 'Los puntos del juego: se ganan al resolver enigmas y bajan cuando respondes mal.' },
      { question: '¿Hay enigmas que sean opcionales?', answer: 'Los de la historia son obligatorios; los del menú de retos solo sirven para sumar puntos.' },
    ],
    tips: ['Guarda las monedas de pista: luego te dan pistas gratis.', 'Si dudas de un Picarat, gasta una moneda antes de confirmar.', 'Los puzles del menú de retos suman puntos extra aparte de la historia.'],
  },
  'ra2web-html5-2026': {
    howToPlay: ['Coloca un Constructor en el mapa y levanta tu base.', 'Levanta plantas de energía y refinerías para tener recursos.', 'Elige unidades con la barra lateral y envíalas al frente.', 'Protege con torretas y bobinas Tesla la entrada de la base.'],
    faq: [
      { question: '¿Necesito los archivos del juego original?', answer: 'Esta versión no oficial puede pedirlos: si le faltan los recursos, el juego no arranca.' },
      { question: '¿Se puede jugar en red con otros?', answer: 'No, la partida es de un jugador contra la computadora, sin multijugador en línea.' },
      { question: '¿Qué construyo primero?', answer: 'Un Constructor: sin él no hay plantas de energía, refinerías ni unidades.' },
    ],
    tips: ['Explora el mapa antes de expandirte: verás dónde hay vetas de mineral.', 'Combina infantería, vehículos y antiiaéreo: cada uno cubre un flaco.', 'Remata el ataque destruyendo el Constructor rival, no una unidad.'],
  },
  'rainbow-six-rogue-spear-gba-2002': {
    howToPlay: ['Elige un agente y muévelo con el cursor hasta su posición.', 'Rescata rehenes o desactiva la bomba dentro del tiempo.', 'Ordena que un agente aguante mientras otro avanza.', 'Usa las habilidades del equipo en los momentos clave.'],
    faq: [
      { question: '¿Es de acción en tiempo real?', answer: 'No: los movimientos y los disparos se alternan por turnos, como en un táctico de tablero.' },
      { question: '¿Cuántos agentes tengo por misión?', answer: 'Un escuadrón corto, entre tres y cuatro miembros según la dificultad del nivel.' },
      { question: '¿Qué edición es exactamente?', answer: 'Es la adaptación de Rainbow Six: Rogue Spear publicada por Saffire en 2002.' },
    ],
    tips: ['Reparte a los agentes: si caen todos juntos, no queda nadie para la salida.', 'Revisa pasillos y ventanas antes de entrar: los enemigos se esconden.', 'Avisa antes de disparar para que los agentes con tiro se cubran.'],
  },
  'resident-evil-2-n64-1985': {
    howToPlay: ['Camina con el joystick y acciona puertas con el botón A.', 'Pulsa B para correr y esquivar zombis sin gastar balas.', 'Abre la mochila con Start y mezcla munición con plantas.', 'Busca llaves y tarjetas de acceso en salas con candado.'],
    faq: [
      { question: '¿Cuántas vidas tiene el personaje?', answer: 'Ninguna extra: la salud llega a cero y la partida se reinicia desde el último punto de guardado.' },
      { question: '¿Cómo se conserva el progreso?', answer: 'En las máquinas de escribir; necesitas una cinta de tinta y cada cinta permite un solo guardado.' },
      { question: '¿Cuántos jugadores caben en la consola?', answer: 'Es para una sola persona: en una partida controlas a Leon o a Claire, nunca a los dos a la vez.' },
    ],
    tips: ['Guarda a menudo en las máquinas de escribir para no perder la partida.', 'Esquiva en vez de disparar al explorar: la munición escasea pronto.', 'Lee los diarios: casi todos apuntan a la pista del siguiente puzle.'],
  },
  'resident-evil-3-nemesis-ps1-1999': {
    howToPlay: ['Gira a Jill con la cruceta y dispara con el botón X.', 'Corre con el triángulo mientras el marcador rojo se acerca.', 'Esquiva la embestida con el botón de bloqueo.', 'Usa una cinta de tinta en la máquina de escribir y guarda.'],
    faq: [
      { question: '¿Se puede esquivar a Nemesis?', answer: 'Sí, el botón de bloqueo libra su embestida, pero interrumpe cualquier otra acción que estés haciendo.' },
      { question: '¿La partida se guarda sola?', answer: 'No, hay que escribir en una máquina y gastar una cinta de tinta, así que los puntos de guardado son pocos.' },
      { question: '¿Desde qué cámara se juega?', answer: 'En tercera persona, con desplazamiento lateral por las calles y los interiores de Raccoon City.' },
    ],
    tips: ['El lanzagranadas vence a los enemigos grandes, pero gasta tu munición escasa.', 'Muévete sin parar: Nemesis te localiza por el ruido que haces.', 'Sin recursos, vuelve al punto de guardado anterior y busca otra ruta.'],
  },
  'rhythm-heaven-nds-2008': {
    howToPlay: ['Toca la pantalla con el lápiz en el instante del golpe.', 'Desliza el lápiz en la dirección de la flecha.', 'Pulsa A y B alternados en las series de dos pulsos.', 'Espera la señal sonora si la imagen va con retraso.'],
    faq: [
      { question: '¿Hace falta usar el micrófono?', answer: 'No, todo se resuelve con la pantalla táctil y los botones de la consola.' },
      { question: '¿Cuántos escenarios incluye?', answer: 'Una serie de escenarios musicales con una regla distinta cada uno, superados con una cuenta de aciertos.' },
      { question: '¿El progreso queda guardado?', answer: 'Sí, el juego guarda al terminar cada escenario, así que puedes dejarlo y volver otro día.' },
    ],
    tips: ['Escucha la música en vez de mirar: el sonido lleva el tiempo real.', 'Para la puntuación máxima no adelantes el toque ni un instante.', 'Repasa el entrenamiento hasta reconocer cada aviso por su sonido.'],
  },
  'rhythm-tengoku-japan-gba-2006': {
    howToPlay: ['Pulsa A cuando la flecha llegue al círculo marcado.', 'Mantén A apretado durante la nota que se alarga.', 'Alterna A y B en las series de dos pulsos rápidos.', 'Fíjate en el aviso previo de cada escena.'],
    faq: [
      { question: '¿Qué botones se usan?', answer: 'Principalmente el A, con toques cortos, pulsaciones mantenidas y algún deslizamiento con la cruceta.' },
      { question: '¿El texto está traducido?', answer: 'No, es la edición japonesa original, así que las explicaciones de esta página son las que te sirven.' },
      { question: '¿Hay un modo de práctica?', answer: 'Sí, un escenario de entrenamiento al principio para que cogas el compás antes de las escenas difíciles.' },
    ],
    tips: ['Marca el pulso con el pie: la música va un poco por delante.', 'El aviso sonoro dice la acción aunque apenas se vea la pantalla.', 'En el tramo final no mires: mejor confiar en la memoria del cuerpo.'],
  },
  'rich-man-3-dos-1996': {
    howToPlay: ['Lanza los dados al empezar tu turno y avanza la ficha.', 'Compra la propiedad en la que caes si te alcanza el dinero.', 'Reúne todas las calles de un color para poder edificar.', 'Cobra el alquiler cuando un rival caiga en una tuya.'],
    faq: [
      { question: '¿Cuántos jugadores caben en la mesa?', answer: 'Está pensado para cuatro personas en el mismo ordenador, aunque también se puede jugar solo contra la máquina.' },
      { question: '¿Las cartas dependen del azar?', answer: 'Sí, las casillas de azar y de evento barajan su contenido, así que ningún resultado se puede dar por seguro.' },
      { question: '¿Qué pesa más, los dados o las compras?', answer: 'Los dados deciden dónde caes, pero las compras y la construcción deciden cuánto cobra cada caída.' },
    ],
    tips: ['Empieza por las casillas baratas y reserva dinero para los peajes.', 'Completa un color entero: el alquiler sube a saltos con el grupo.', 'Usa las cartas de evento cuando un rival te esté apretando.'],
  },
  'richman-2-dos-1993': {
    howToPlay: ['Tira los dados al inicio de cada turno para mover tu ficha.', 'Decide con la tecla indicada si compras la casilla libre.', 'Abre el inventario para usar cartas y objetos recogidos.', 'Paga el alquiler al dueño de la casilla o cobra el tuyo.'],
    faq: [
      { question: '¿Se puede jugar sin rivales humanos?', answer: 'Sí, una partida completa se puede disputar contra la máquina, y el turno va pasando de jugador en jugador.' },
      { question: '¿El resultado depende del azar?', answer: 'Mucho: los dados y las cartas de evento marcan el ritmo, y el dinero se administra con criterio.' },
      { question: '¿Qué se compra en el tablero?', answer: 'Terrenos y negocios que se desarrollan con casas para cobrar un alquiler mucho mayor.' },
    ],
    tips: ['Intenta tener un grupo de color completo pronto: solo así edificas.', 'Guarda una reserva, porque una carta de azar puede vaciarte.', 'No te desprendas de tus propiedades hasta que no quede otra salida.'],
  },
  'richman-4-java-2005': {
    howToPlay: ['Pulsa el botón de acción para lanzar los dados y avanzar.', 'Usa las flechas para abrir los menús y ver tus datos.', 'Compra la casilla libre al caer para empezar a cobrar.', 'Juega las cartas especiales para frenar a un rival.'],
    faq: [
      { question: '¿En qué se diferencia de las versiones de PC?', answer: 'Nació como juego para móviles en Java, así que todo se maneja con teclado y el tablero es compacto.' },
      { question: '¿Hay eventos que alteran la partida?', answer: 'Sí, las casillas de azar y las divinidades de la fortuna y la mala suerte cambian el dinero de cada turno.' },
      { question: '¿Cuántos participantes caben?', answer: 'Una partida compartida por turnos, en la que los rivales que no eres tú los controla el programa.' },
    ],
    tips: ['Compra acciones en el menú del banco: dan margen si andas corto.', 'Guarda efectivo para los peajes, porque la ruina llega sin monedas.', 'Mira las cartas de los rivales antes de gastar en una propiedad cara.'],
  },
  'roadster-rush-html5-2020': {
    howToPlay: ['Gira el coche con las flechas izquierda y derecha.', 'Mantén la aceleración para no quedarte atrás.', 'Cambia de carril cuando veas un hueco delante.', 'Recoge los bonos de la calzada antes de que desaparezcan.'],
    faq: [
      { question: '¿Es un juego de dinero?', answer: 'No: aquí no hay apuestas ni premios, todo ocurre con monedas del propio juego y sin cantidad real.' },
      { question: '¿Cómo se controla en el móvil?', answer: 'Toca el lado izquierdo o el derecho de la pantalla para girar, sin necesidad de teclado.' },
      { question: '¿Qué ocurre al chocar?', answer: 'El intento se acaba y el contador muestra la distancia recorrida, que es la puntuación de esa partida.' },
    ],
    tips: ['No persigas los huecos mínimos: un roce ya te corta la partida.', 'Frena antes de las curvas cerradas y guarda el turbo para las rectas.', 'El tráfico se densifica con el tiempo, así que juega limpio al principio.'],
  },
  'romance-of-the-three-kingdoms-iv-dos-1994': {
    howToPlay: ['Elige una ciudad con las flechas y pulsa Enter.', 'Contrata oficiales y envíalos a investigar recursos.', 'Sube el ritmo de una ciudad antes de declarar la guerra.', 'Ataca la ciudad rival desde el mapa de batalla.'],
    faq: [
      { question: '¿Cuántas ciudades debo controlar para ganar?', answer: 'Ganas cuando eliminas a todos los rivales y controlas la capital; el mapa se queda solo con tus dominios.' },
      { question: '¿Los oficiales pueden dejarte?', answer: 'Sí, cada oficial tiene una lealtad que baja con el uso; al llegar a cero se pasa al bando contrario.' },
      { question: '¿Existe guardado de campaña en esta versión?', answer: 'Sí, guardas desde la pantalla del mapa y retomas la campaña cuando quieras.' },
    ],
    tips: ['Desarrolla primero las ciudades con más población: dan más oro y tropas.', 'No muevas a un oficial y a su ciudad en la misma orden.', 'Guarda antes de una batalla: una derrota puede costarte media campaña.'],
  },
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003': {
    howToPlay: ['Avanza con el botón de dirección y salta sobre los huecos.', 'Usa el botón de ataque contra los Santos menores.', 'Llena el medidor de Cosmo golpeando enemigos débiles.', 'Gasta todo el Cosmo contra el jefe de cada zona.'],
    faq: [
      { question: '¿Cuántos luchadores hay en pantalla?', answer: 'Solo uno: manejas a un Santo de Bronce cada vez y cambias de personaje entre zonas.' },
      { question: '¿Para qué sirve el medidor de Cosmo?', answer: 'Guarda energía para los ataques especiales: sube al golpear y baja al gastarlo.' },
      { question: '¿Es la versión completa?', answer: 'Es la edición para WonderSwan Color de 2003, con los combates contra los Santos de Oro.' },
    ],
    tips: ['No gastes Cosmo contra enemigos pequeños; guárdalo para el jefe de la zona.', 'Recoge los objetos al caer, porque cada Santo tiene una sola barra de vida.', 'Salta hacia atrás para esquivar los proyectiles horizontales.'],
  },
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988': {
    howToPlay: ['Mueve al Santo con el D-Pad y salta con el botón A.', 'Al llegar al templo, el combate pasa a menús por turnos.', 'Asigna puntos de Séptimo Sentido antes de atacar o defender.', 'Elige a cada Santo según el rival que tengas delante.'],
    faq: [
      { question: '¿Cómo se pasa de la acción al combate?', answer: 'En los tramos de plataformas atacas con botones; dentro de cada templo el duelo es por turnos con menús.' },
      { question: '¿Se puede revivir a un Santo caído?', answer: 'Sí, hay personajes con una habilidad que lo levanta si la activas en el turno correcto.' },
      { question: '¿Los textos están en chino?', answer: 'Esta edición usa una traducción al chino de los textos del juego original.' },
    ],
    tips: ['Reparte el Séptimo Sentido entre ataque y defensa según el rival.', 'No gastes Cosmo golpeando enemigos menores: llega al templo con la barra llena.', 'Elige el Santo correcto: las coincidencias de la serie abren escenas especiales.'],
  },
  'saiyuki-tang-sanzang-nes-1996': {
    howToPlay: ['Camina por el mapa y habla con los personajes del pueblo.', 'Compra armas y armaduras nuevas antes de cada mazmorra.', 'En combate, manda a atacar, usar hechizos, curarse o huir.', 'Protege a Tang Sanzang: si cae, se acaba la partida.'],
    faq: [
      { question: '¿Qué ocurre si Tang Sanzang muere?', answer: 'Su derrota termina la partida, así que debes mantenerlo vivo con hierbas y pociones.' },
      { question: '¿Es una versión oficial?', answer: 'No, es una versión china no autorizada y distinta de los títulos de Saiyuki con licencia.' },
      { question: '¿Cuántos miembros forman el grupo?', answer: 'Varios, con el monje y sus discípulos al frente; cada uno actúa en su propio turno.' },
    ],
    tips: ['Usa a Sun Wukong contra enemigos resistentes: pega mucho más que los demás.', 'Guarda puntos de magia para las mazmorras largas y para curarte.', 'Reparte las hierbas: el monje no aguanta un golpe más que sus acompañantes.'],
  },
  'saiyuuki-world-nes-1991': {
    howToPlay: ['Avanza a la derecha con el joystick y salta los desniveles.', 'Golpea con la vara extensible usando el botón de ataque.', 'Recoge la nube para volar unos segundos sobre los enemigos.', 'Llega al final del escenario y derrota al jefe.'],
    faq: [
      { question: '¿Para qué sirve la nube?', answer: 'Es un objeto que te deja volar un momento para pasar por encima de los obstáculos.' },
      { question: '¿Qué arma usa Goku?', answer: 'Su arma principal es la vara extensible, que barre en semicírculo al pulsar el ataque.' },
      { question: '¿Qué hago con los objetos que aparecen?', answer: 'Suelen subir la fuerza del golpe o darte la nube; recógelos antes de seguir.' },
    ],
    tips: ['Memoriza el patrón del jefe y ataca justo después de que falla.', 'Esquiva los proyectiles saltando, no quedándote quieto en el suelo.', 'Guarda la nube para el tramo final de cada zona.'],
  },
  'san-guo-qun-ying-zhuan-2-html5-1998': {
    howToPlay: ['En la fase interna, busca oficiales para reclutar.', 'Equipa a tus generales con armas y caballos.', 'En el mapa de batalla, sitúa las tropas y da órdenes.', 'Gasta la habilidad del general cuando el enemigo esté débil.'],
    faq: [
      { question: '¿Para cuántos jugadores está pensado?', answer: 'Es un juego para un único jugador desde el navegador.' },
      { question: '¿Qué separa a las dos fases?', answer: 'Los asuntos internos preparan al ejército y la fase táctica se juega en el campo de batalla.' },
      { question: '¿Cómo se gana una batalla?', answer: 'Con tipos de tropas que explotan las debilidades enemigas y atacando en el momento justo.' },
    ],
    tips: ['Cada general tiene una habilidad que consume maná: no la desperdicies pronto.', 'Reparte los frentes entre varios generales para no perderlos a la vez.', 'Refuerza las ciudades de retaguardia antes de atacar hacia delante.'],
  },
  'sanguosha-html5-2011': {
    howToPlay: ['Elige un general y revisa su habilidad y sus puntos de vida.', 'Al empezar tu turno roba dos cartas de la pila.', 'Juega cartas básicas, de truco o de equipo según tu plan.', 'Guarda cartas de defensa hasta que te ataquen de frente.'],
    faq: [
      { question: '¿Cuántos jugadores entran a la vez?', answer: 'El catálogo lo registra para dos; en el navegador juegas contra un rival en la misma mesa.' },
      { question: '¿Qué hacen las cartas de equipo?', answer: 'Quedan equipadas a tu personaje y dan ventajas que duran toda la partida.' },
      { question: '¿Cuánto pesa el azar en esta partida?', answer: 'El reparto de cartas y el orden de la pila son aleatorios; la estrategia solo mejora tus opciones.' },
    ],
    tips: ['Cuenta cuántas cartas te quedan: quedarte sin mano te deja indefenso.', 'Coordina los ataques con tu aliado en vez de atacar a ciegas al rival.', 'Aquí solo se juega por entretenimiento: no hay apuestas ni dinero real.'],
  },
  'satomi-hakkenden-cn-nes-1989': {
    howToPlay: ['Camina por el mapa y busca a los otros siete guerreros.', 'Entra en las aldeas para comprar armas y armaduras.', 'En combate elige atacar, defender, usar objetos o magia.', 'Reúne a los aliados que guardan las cuentas sagradas.'],
    faq: [
      { question: '¿Cuántos guerreros debo reunir?', answer: 'Ocho en total: el protagonista y los siete guerreros que debes encontrar por el mundo.' },
      { question: '¿Qué son las cuentas sagradas?', answer: 'Una pieza que llevan algunos guerreros; juntarla con ellos los suma a tu grupo.' },
      { question: '¿Salió el juego fuera de Japón?', answer: 'El original de SNK salió sólo en Japón; esta versión usa los textos en chino.' },
    ],
    tips: ['Sube de nivel cerca de zonas seguras antes de entrar en mazmorras.', 'Cada perro tiene su propia habilidad: combínalas según el rival.', 'Guarda objetos de curación antes de los jefes de zona.'],
  },
  'shonen-jump-s-one-piece-gba-2005': {
    howToPlay: ['Mueve a Luffy con el D-Pad y salta con el botón A.', 'Golpea con A y lanza ataques de goma con el botón B.', 'Recoge bayas y monedas para comprar mejoras en el menú.', 'Esquiva el patrón del jefe y ataca cuando quede quieto.'],
    faq: [
      { question: '¿Cuántos jugadores admite la versión de GBA?', answer: 'Es un título para una sola persona: avanzas por los niveles de desplazamiento lateral sin compañero en pantalla.' },
      { question: '¿Qué indica la barra de energía de los ataques especiales?', answer: 'Muestra cuánta carga queda para el botón B; al vaciarse, ese ataque deja de funcionar hasta recuperar carga.' },
      { question: '¿Hace falta terminar la aventura de una sentada?', answer: 'No: cada tramo acaba en un combate contra un jefe, así que puedes parar y seguir después.' },
    ],
    tips: ['El medidor de B se vacía solo: guárdalo para el jefe.', 'Rompe los barriles y cajas del suelo para sacar objetos escondidos.', 'Cuenta las bayas antes de entrar en la tienda.'],
  },
  'sichuan-mahjong-html5': {
    howToPlay: ['Pulsa una casilla del muro para robar una ficha.', 'Descarta la ficha que no te sirve con dos clics sobre ella.', 'Arma tríos o cuádruplas; tres seguidas no forman serie.', 'Elige al principio un palo que no usarás y respétalo.'],
    faq: [
      { question: '¿Cuántas fichas se usan en esta variante?', answer: 'Son 108 fichas repartidas en tres palos, y no incluye ni los vientos ni los dragones.' },
      { question: '¿El resultado de la partida depende del azar?', answer: 'Sí, el reparto y el robo son aleatorios en cada mano; el sitio no cobra dinero ni ofrece apuestas.' },
      { question: '¿Cómo se puntúa una mano ganada?', answer: 'Una mano sin fan vale un punto y cada fan duplica la base, con un máximo de tres fan.' },
    ],
    tips: ['Guarda una pareja con una tercera igual: el cuádrupla suma fan.', 'Fíjate en los descartes de los rivales y deduce su palo.', 'En la batalla campal ganan varios a la vez, no cierres con el primero.'],
  },
  'sims-2-gba-2005': {
    howToPlay: ['Camina con el D-Pad hasta la nevera y pulsa A para comer.', 'Duerme en la cama por la noche para recuperar energía.', 'Usa la ducha para subir la higiene del personaje.', 'Cumple las metas de ambición y gana puntos de recompensa.'],
    faq: [
      { question: '¿Cuántas personas pueden jugar en la misma partida?', answer: 'En la versión de GBA se controla una sola familia por partida, sin modo multijugador local.' },
      { question: '¿Hay un ciclo de día y noche?', answer: 'Sí: de noche baja la energía, así que conviene repartir las tareas por franjas del día.' },
      { question: '¿Para qué sirven los puntos de ambición?', answer: 'Se ganan al cumplir objetivos del personaje y se canjean por objetos y mejoras nuevas.' },
    ],
    tips: ['Come y duerme a horas fijas: el ánimo baja si descuidas lo básico.', 'Revisa las necesidades antes de salir a recorrer la ciudad.', 'El dinero llega con el trabajo, así que compra muebles con lo que sobre.'],
  },
  'snow-bros-arcade-1990': {
    howToPlay: ['Mueve a Nick o Tom con el joystick en cuatro direcciones.', 'Lanza nieve con el botón para convertir al enemigo en bola.', 'Chuta la bola para alcanzar a varios enemigos de un golpe.', 'Recoge las pociones que aparecen al despejar la pantalla.'],
    faq: [
      { question: '¿Se puede jugar con dos personas a la vez?', answer: 'Sí, el arcade admite dos jugadores en la misma pantalla, cada uno con su muñeco de nieve.' },
      { question: '¿Qué aportan las pociones?', answer: 'Dan una mejora temporal, más velocidad o más alcance de disparo, durante unos segundos.' },
      { question: '¿Cuándo termina una fase?', answer: 'Cuando no queda ningún enemigo en pantalla; después aparece el jefe de ese nivel.' },
    ],
    tips: ['Apunta la bola al grupo entero: cada cadena de disparos multiplica el marcador.', 'Bota las bolas contra las paredes para alcanzar las esquinas inaccesibles.', 'Encaja a los enemigos más rápidos antes de que te rompan el bloqueo.'],
  },
  'space-is-key-flash-2011': {
    howToPlay: ['Pulsa la barra espaciadora para que el cuadrado salte.', 'Espera a que el bloque llegue al borde antes de saltar.', 'Cuenta los huecos: uno estrecho pide un salto más corto.', 'Avanza a la derecha tras cada salto para llegar al final.'],
    faq: [
      { question: '¿Cuántos jugadores caben en la partida?', answer: 'Es un juego para una sola persona: cada intento depende de tus propios reflejos.' },
      { question: '¿Un fallo reinicia la partida entera?', answer: 'Chocar con un obstáculo termina el intento y te devuelve al inicio del nivel.' },
      { question: '¿Qué hago si no me sale el ritmo?', answer: 'Repite el tramo: cada secuencia tiene su propio compás y a la tercera vez ya la controlas.' },
    ],
    tips: ['No machaques la tecla: saltar antes de tiempo te estrella contra el muro.', 'Mira el siguiente obstáculo mientras el cuadrado vuela, no después.', 'En los niveles rápidos conviene anticipar: la reacción tardía falla.'],
  },
  'spider-man-2-nds-2004': {
    howToPlay: ['Pulsa el botón de telaraña para balancearte entre edificios.', 'Usa el mapa táctil para localizar los crímenes callejeros.', 'Ataca con la telaraña y esquiva los golpes que llegan.', 'Estudia el ritmo del jefe antes de volver a atacar.'],
    faq: [
      { question: '¿Es una versión jugable de la película?', answer: 'Es una aventura de acción que sigue la trama del film y añade misiones de crimen callejero.' },
      { question: '¿El mapa táctil sirve para moverse por la ciudad?', answer: 'Sí, el mapa marca los objetivos y permite saltar entre las distintas zonas.' },
      { question: '¿Hay combates contra villanos?', answer: 'Sí, cada jefe tiene un patrón propio: esquivar a tiempo vale más que golpear rápido.' },
    ],
    tips: ['Suelta la telaraña tarde: así mantienes la velocidad.', 'Golpea cuando el jefe termine su combo, ahí está el hueco.', 'Atiende los crímenes callejeros pronto: dan recompensa y fama.'],
  },
  'spider-man-ps1-2000': {
    howToPlay: ['Usa la telaraña para balancearte entre los edificios.', 'Trepa por las paredes agarrándote a las cornisas.', 'Ataca con puñetazos y telarañas para inmovilizar rivales.', 'Esquiva los ataques con la sensación de araña y responde.'],
    faq: [
      { question: '¿Dónde se publicó originalmente?', answer: 'El original salió en PlayStation y esta versión se juega directamente en el navegador.' },
      { question: '¿Los enemigos tienen ataques especiales?', answer: 'Sí, muchos lanzan un golpe cargado que conviene esquivar antes de responder.' },
      { question: '¿Se puede trepar por los edificios?', answer: 'Sí, las paredes y las cornisas son escalables y sirven para recuperar altura.' },
    ],
    tips: ['Suelta la telaraña en el punto más bajo del arco, ahí ganas más distancia.', 'Usa la sensación de araña para esquivar y reserva las telarañas para atrapar.', 'En las peleas combina golpe y telaraña: el enemigo cae solo al inmovilizarlo.'],
  },
  'spin-master-arcade-1993': {
    howToPlay: ['Mueve a Joe con el joystick y salta para esquivar trampas.', 'Lanza el yoyó con el botón de ataque para golpear alrededor.', 'Mantén pulsado el ataque y salta para el golpe giratorio.', 'Arroja a Poochy contra los enemigos que quedan lejos.'],
    faq: [
      { question: '¿Quiénes son los personajes principales?', answer: 'Joe, un payaso, y Poochy, su perro, que ataca a distancia por ti.' },
      { question: '¿Cada fase termina con un jefe?', answer: 'Sí, al final de cada mundo aparece un jefe con un patrón que hay que aprender.' },
      { question: '¿Cuántos jugadores admite el arcade?', answer: 'Está pensado para dos personas en la misma pantalla, cada una con su personaje.' },
    ],
    tips: ['El yoyó barre un arco amplio: úsalo contra el grupo entero.', 'Recoge las figuras de poder antes de meterte en la siguiente sala.', 'Recupera a Poochy tras lanzarlo, sin él pierdes el ataque a distancia.'],
  },
  'streets-of-rage-2-genesis-1992': {
    howToPlay: ['Mueve al personaje con el D-Pad y ataca con el botón.', 'Encadena tres golpes seguidos para un remate potente.', 'Salta y golpea en el aire para alcanzar a enemigos altos.', 'El ataque especial gasta vida, así que dosifícalo.'],
    faq: [
      { question: '¿Cuántos luchadores ofrece la partida?', answer: 'Cuatro, y cada uno tiene su propio estilo de combate y un ataque especial distinto.' },
      { question: '¿Cómo se desbloquea la siguiente zona?', answer: 'Venciendo al jefe de cada escenario; al caer él, se abre el paso al siguiente barrio.' },
      { question: '¿Cuántas vidas tiene el equipo?', answer: 'Varias por partida, y al agotarlas la etapa actual vuelve a empezar desde el principio.' },
    ],
    tips: ['Agarra a un enemigo y lánzalo contra el resto para limpiar la calle.', 'En los pasillos estrechos no te quedes quieto: los matones te rodean.', 'Recoge los objetos que sueltan los jefes, valen más que las monedas.'],
  },
  'streets-of-rage-3-genesis-1994': {
    howToPlay: ['Corre y golpea a los enemigos con el botón de puño.', 'Las rutas alternativas cambian el escenario y el final.', 'Recoge caños y cuchillos que sueltan los rivales.', 'Esquiva y contraataca cuando el rival termine de pegarte.'],
    faq: [
      { question: '¿Los dos luchadores se diferencian?', answer: 'Sí, Blaze y Axel cambian en velocidad, alcance del golpe y ataque especial.' },
      { question: '¿Se puede ver más de un final?', answer: 'Sí, las decisiones tomadas en las rutas alternativas llevan a finales diferentes.' },
      { question: '¿Se puede jugar en la misma consola?', answer: 'Está pensado para uno o dos jugadores en la misma pantalla, sin juego en red.' },
    ],
    tips: ['Guarda el ataque especial para el jefe, porque resta vida.', 'Mantén la distancia para que los matones no te rodeen por dos lados.', 'Golpea en el suelo tras un salto: el remate derriba a más enemigos que un puño.'],
  },
  'streets-of-rage-genesis-1991': {
    howToPlay: ['Avanza de lado a lado golpeando a los matones.', 'Salta para el golpe aéreo y no te quedes en el suelo.', 'Recoge un arma del suelo: los caños se gastan.', 'Tira a los enemigos capturados contra otros para abrir paso.'],
    faq: [
      { question: '¿Cuál es el objetivo de cada nivel?', answer: 'Despejar la calle de enemigos y vencer al jefe que protege esa zona.' },
      { question: '¿Cuántos luchadores se pueden elegir?', answer: 'Dos, con diferencias claras de velocidad, de alcance y de técnica.' },
      { question: '¿El combate tiene comandos especiales?', answer: 'Sí, cada personaje incluye un ataque potente que resta una parte de la vida.' },
    ],
    tips: ['Al principio guarda la salud y aprende el combo básico de tres golpes.', 'Saca las armas del suelo solo cuando tengas enemigos alrededor.', 'Dar la espalda un instante te deja sin salida, así que gira a menudo.'],
  },
  'super-contra-nes-1988': {
    howToPlay: ['Corre con el D-Pad y dispara hacia donde miras.', 'Salta los abismos y pégate al suelo bajo los disparos.', 'En las fases de fondo, muévete hacia la pantalla.', 'Recoge el abanico o el láser para cambiar el alcance.'],
    faq: [
      { question: '¿Cuántas fases tiene la partida?', answer: 'Ocho escenarios que alternan tramos laterales y tramos de fondo.' },
      { question: '¿Admite el juego para dos personas?', answer: 'Sí, en cooperativo a dos en la misma pantalla, cada uno con su personaje.' },
      { question: '¿Para qué sirve el arma de abanico?', answer: 'Dispara en cinco direcciones a la vez y arrasa a los grupos de enemigos.' },
    ],
    tips: ['En las fases de fondo dispara poco, los proyectiles vienen de cerca.', 'Memoriza la secuencia de cada jefe, casi todos repiten los mismos movimientos.', 'Las continuaciones son limitadas, así que no desperdicies vidas al principio.'],
  },
  'super-luigi-land-snes': {
    howToPlay: ['Mantén pulsado arriba para el salto alto de Luigi.', 'Rompe bloques escondidos para hallar setas y vidas extra.', 'En los tramos cenitales, busca salidas ocultas.', 'La capa se activa abajo y te deja flotar sobre el vacío.'],
    faq: [
      { question: '¿Qué hay que conseguir para ganar?', answer: 'Rescatar a la princesa Daisy de las garras de Tatanga en el camino final.' },
      { question: '¿Cuántos mundos tiene la aventura?', answer: 'Seis mundos con plataformas, cuevas y algún tramo explorable desde arriba.' },
      { question: '¿Luigi tiene habilidades propias?', answer: 'Sí, además de los golpes comunes puede hacer un salto alto y planear con la capa.' },
    ],
    tips: ['El salto de Luigi flota más que el de Mario, calcula el hueco.', 'Antes de subir una torre, recorre el nivel buscando entradas alternativas.', 'Los enemigos que rebotan se destrozan pisándolos, atácalos desde el aire.'],
  },
  'super-mario-64-n64-1996': {
    howToPlay: ['Entra en un cuadro de la pared para viajar a otro nivel.', 'Mueve el joystick y mantén el salto para llegar más lejos.', 'Consigue estrellas completando el reto de cada curso.', 'Reúne estrellas de poder para que aparezca el jefe final.'],
    faq: [
      { question: '¿Cuántas estrellas de poder hay?', answer: 'Setenta y seis repartidas entre los cursos, y algunas las sueltan ciertos enemigos.' },
      { question: '¿Cómo se abre la puerta del castillo de Bowser?', answer: 'Con la estrella que aparece tras vencer al primer jefe del castillo.' },
      { question: '¿Es para un solo jugador?', answer: 'Sí, cada partida se juega con una sola persona frente a la consola.' },
    ],
    tips: ['Salta contra un enemigo con el botón de golpe: cuenta como doble salto.', 'El salto largo en carrera cruza las islas separadas por un foso.', 'Mira el fondo de los niveles, allí se esconden estrellas y bloques.'],
  },
  'super-mario-all-stars-snes-1993': {
    howToPlay: ['Elige a Mario o a Luigi y recorre los niveles clásicos.', 'Salta sobre Goombas y Koopas para pisarlos y ganar puntos.', 'Rompe los bloques con interrogación y saca setas o monedas.', 'En el mundo de estrellas los saltos son mucho más estrechos.'],
    faq: [
      { question: '¿Qué juegos reúne la colección?', answer: 'Los cuatro primeros títulos de Mario rehechos, más varios títulos extra y un mundo de estrellas.' },
      { question: '¿Cambia la dificultad respecto a los originales?', answer: 'El mundo de estrellas es bastante más difícil, mientras el resto conserva los niveles de siempre.' },
      { question: '¿Mario y Luigi son distintos?', answer: 'Comparten recorrido y objetos, pero se distinguen en su altura y en la fuerza del salto.' },
    ],
    tips: ['Piensa qué hay detrás de cada bloque, romperlo desde abajo da puntos y objetos.', 'Cada cien monedas dan una vida extra, así que no las gastes en el camino.', 'En el mundo de estrellas las plataformas se mueven, mide bien el salto.'],
  },
  'super-mario-bros-nes-1985': {
    howToPlay: ['Mantén pulsado el botón de carrera para los saltos largos.', 'Pisa las setas para crecer y aguantar un golpe sin encoger.', 'Rompe ladrillos y bloques de interrogación desde abajo.', 'En el agua, mantén arriba para nadar y subir a flote.'],
    faq: [
      { question: '¿Cuántos mundos hay que completar?', answer: 'Ocho mundos de cuatro niveles cada uno, rematados por un castillo.' },
      { question: '¿Se puede jugar con Luigi?', answer: 'En esta versión de NES el protagonista es solo Mario.' },
      { question: '¿Para qué sirve la bandera del final?', answer: 'Marca el final del nivel y da más o menos puntos según la altura donde la toques.' },
    ],
    tips: ['Salta contra los ladrillos desde abajo: puedes abrir un atajo por el nivel.', 'El fuego de la flor es lo único que elimina de un golpe a los Koopas.', 'En los castillos los hachas frenan a Bowser, así que no te quedes debajo.'],
  },
  'super-mario-bros-the-lost-levels-enhanced-snes-1993': {
    howToPlay: ['Mueve a Mario o Luigi con el D-Pad y salta con el botón A.', 'Salta sobre Goombas y Koopas para eliminarlos.', 'Recoge el hongo Super para crecer y la flor de fuego.', 'Usa la hoja nueva para volar sobre los abismos.'],
    faq: [
      { question: '¿Qué pierdes cada vez que te golpean?', answer: 'Cada golpe recibido te quita una vida; al agotarlas, la partida vuelve al primer nivel.' },
      { question: '¿Qué diferencia hay con el original?', answer: 'Esta versión de 1993 trae gráficos de 16 bits, objetos nuevos y niveles adicionales.' },
      { question: '¿Es más difícil que el Super Mario Bros. de siempre?', answer: 'Sí, son los niveles descartados en Japón, con saltos muy justos y sin tregua.' },
    ],
    tips: ['Los champiñones venenosos te encogen: salta sobre otro hongo para crecer.', 'Guarda la hoja voladora para los abismos sin fondo.', 'Golpea los bloques escondidos desde abajo para encontrar atajos.'],
  },
  'super-mario-kart-snes-1992': {
    howToPlay: ['Gira el kart con el D-Pad y acelera con el botón A.', 'Mantén pulsado R para derrapar en las curvas.', 'Recoge las cajas del circuito para obtener objetos.', 'Completa las tres vueltas para sumar puntos en la copa.'],
    faq: [
      { question: '¿Cuántos corredores hay en cada carrera?', answer: 'Siete rivales más tú, ocho en total, todos corriendo en la misma pista.' },
      { question: '¿Qué personaje conviene para empezar?', answer: 'Bowser y Donkey Kong alcanzan más velocidad, mientras Mario y Yoshi se manejan mejor.' },
      { question: '¿Cómo se eligen los objetos de cada caja?', answer: 'Depende de tu posición en la carrera: los que van por delante reciben los mejores.' },
    ],
    tips: ['Derrapa al entrar en la curva y suelta el botón al salir para soltar chispas.', 'Guarda un plátano detrás tuyo: quien te persiga frenará contra él.', 'No gastes la concha roja si ya vas segundo, mejor apunta al líder.'],
  },
  'super-mario-world-snes-1990': {
    howToPlay: ['Corre con el D-Pad y salta con el botón A.', 'Monta a Yoshi para tragar enemigos y meterte en huecos.', 'Usa la capa para planear en el aire y golpear al girar.', 'Busca la llave de cada zona en buzones y bloques secretos.'],
    faq: [
      { question: '¿Cuántos mundos hay que atravesar?', answer: 'Siete mundos con un castillo final cada uno, más una ruta secreta por descubrir.' },
      { question: '¿Cómo se encuentra la ruta secreta?', answer: 'Explorando a fondo cada zona y completando el recorrido, no sólo siguiendo el camino principal.' },
      { question: '¿Yoshi tiene poderes especiales?', answer: 'Si traga una concha de color escupe fuego y vence a ciertos enemigos sin tocarlos.' },
    ],
    tips: ['Salta sobre las Koopas y golpéalas otra vez para quitarles el caparazón.', 'Los buzones esconden llaves y monedas, no los ignores.', 'El bonus secreto te da una vida extra, búscalo antes de avanzar.'],
  },
  'taiko-no-tatsujin-taiko-web-html5-2011': {
    howToPlay: ['Pulsa F o J cuando la nota roja toque la línea de acierto.', 'Usa D o K para las notas azules, que se golpean en el borde.', 'Mantén SHIFT en el menú para activar el autoplay.', 'Pulsa Q o ESC para pausar la partida cuando quieras.'],
    faq: [
      { question: '¿Cuántos jugadores admite?', answer: 'Se puede tocar en pareja, con dos personas ante el teclado o con mandos USB.' },
      { question: '¿Para qué sirve el autoplay?', answer: 'Reproduce las notas solo, ideal para escuchar la canción y memorizar la melodía.' },
      { question: '¿Se puede pausar la partida?', answer: 'Sí, con Q o ESC el juego se detiene en cualquier momento.' },
    ],
    tips: ['Mira el color de la nota: rojo en el centro y azul en el borde.', 'Cuenta los compases en voz baja para no perder el tempo.', 'Baja la dificultad si fallas muchas notas seguidas.'],
  },
  'taiwan-mahjong-16-tile-html5': {
    howToPlay: ['Robas una ficha del muro y descartas otra en cada turno.', 'Pides chow o pung si la ficha de otro te completa un grupo.', 'Cambias las fichas de flor por otras del muro al robarlas.', 'Ganas con cinco grupos y una pareja, al robar o al recoger.'],
    faq: [
      { question: '¿Cuántas fichas se reparten al principio?', answer: 'El dealer recibe 17 fichas y cada uno de los otros jugadores 16.' },
      { question: '¿Qué son los tai?', answer: 'Son puntos de bonificación por mano oculta, flores, dragones o por ganar al robar.' },
      { question: '¿Hay dinero en juego?', answer: 'No, aquí no se juega con dinero ni hay apuestas; sólo el reparto aleatorio del muro decide la mano.' },
    ],
    tips: ['Las flores valen puntos extra, así que cámbialas cuanto antes.', 'Anunciar un pung o un kong suma tai, pero también avisa a los rivales.', 'En este juego de azar no hay forma de garantizar una mano ganadora.'],
  },
  'tekken-3-ps1-1997': {
    howToPlay: ['Golpea con los botones de puño y patada, y encadena combos.', 'Mantén la guardia y pulsa ambos puños a la vez para tapar.', 'Fíjate en las piernas del rival para leer su ataque antes.', 'El round se gana cuando la vida del otro llega a cero.'],
    faq: [
      { question: '¿Cuántos luchadores hay en el reparto?', answer: 'El elenco es amplio y cada personaje tiene su propio estilo y sus comandos.' },
      { question: '¿Qué diferencia hay entre bloquear y esquivar?', answer: 'Bloquear aguanta el golpe encañado; esquivar de lado aparta al rival y abre hueco.' },
      { question: '¿Hay finales para cada personaje?', answer: 'Sí, cada luchador tiene su propia historia y varios finales según cómo acaba el torneo.' },
    ],
    tips: ['Ensaya dos o tres combos por personaje antes de atacar en serio.', 'Lanza al rival al suelo con el golpe de abajo y remata antes de que se levante.', 'Esquivar cansa: no lo uses contra cada golpe que recibes.'],
  },
  'tekken-ps1-1995': {
    howToPlay: ['Usa los cuatro botones de ataque, uno por cada extremidad.', 'Mantén la guardia abajo para tapar los golpes altos.', 'Camina en círculo alrededor del rival para ver otro ángulo.', 'Encadena puño y patada del mismo lado para un golpe doble.'],
    faq: [
      { question: '¿Cuántos botones de ataque tiene?', answer: 'Cuatro, uno para cada extremidad, más los de guardia y los de desplazamiento.' },
      { question: '¿Cómo se gana el torneo?', answer: 'Venciendo rival a rival por rounds hasta quedarte con el título del Rey del Puño de Hierro.' },
      { question: '¿Cambia mucho respecto a la tercera entrega?', answer: 'Sí, la de 1995 usa una cámara más cercana y menos luchadores, con la misma base de golpes.' },
    ],
    tips: ['Aprende un golpe fiable por botón: mejor eso que un combo que falla.', 'Moverte entre los rounds abre huecos que la guardia no tapa.', 'Tirar al rival fuera de la plataforma te cuesta el round.'],
  },
  'tenchu-2-birth-of-the-stealth-assassins-ps1-2000': {
    howToPlay: ['Avanza agachado por las sombras para no ser detectado.', 'Ataca por la espalda y remata en silencio para sumar puntos.', 'Espera a que el guardia mire a otro lado antes de cruzar.', 'Usa el gancho para subir a los tejados y buscar rutas altas.'],
    faq: [
      { question: '¿Qué herramienta resulta más útil?', answer: 'El gancho, porque sube a tejados y permite entrar por ventanas altas.' },
      { question: '¿Hay finales distintos?', answer: 'Sí, lo que decidas en cada misión cambia el desenlace de la historia.' },
      { question: '¿Conviene pelear o esconderse?', answer: 'Puedes sacar la espada, pero el sistema de puntos premia el sigilo y castiga el ruido.' },
    ],
    tips: ['Mide tu ruido: correr y saltar delatan más que caminar agachado.', 'Lanza shurikens para distraer a un guardia y abrir paso.', 'Busca los objetos del escenario, rompen la línea de visión del enemigo.'],
  },
  'tetris-dx-gb-1998': {
    howToPlay: ['Deja que la pieza caiga y gírala con el botón A.', 'Desliza la pieza a izquierda y derecha para encajarla.', 'Completa una línea entera para borrarla y sumar puntos.', 'Guarda la partida y retómala cuando quieras seguir.'],
    faq: [
      { question: '¿Qué cambia respecto a los Tetris anteriores?', answer: 'Añade modos de juego nuevos y una función de guardado para no perder la partida.' },
      { question: '¿Cuándo se acaba la partida?', answer: 'Cuando la pila de bloques llega a lo alto del tablero y ya no cabe ninguna pieza.' },
      { question: '¿Cómo se complica la partida?', answer: 'Las piezas descienden más rápido a medida que avanzas, así que el margen se estrecha.' },
    ],
    tips: ['Rota la pieza contra la pared para encajar mejor las más largas.', 'Deja siempre una columna libre en el centro del tablero.', 'Los modos nuevos sirven para practicar antes de una partida larga.'],
  },
  'the-killing-blade-arcade-1998': {
    howToPlay: ['Elige dos luchadores en el menú para formar tu equipo.', 'Dirige al luchador con el joystick y golpea con los botones.', 'Combina dirección y botón para sacar los ataques especiales.', 'Con el medidor lleno, lanza el super contra el rival.'],
    faq: [
      { question: '¿Cuántos luchadores están en pantalla a la vez?', answer: 'Solo uno activo; el otro espera fuera y entra con el botón de cambio.' },
      { question: '¿Para qué sirve cambiar a mitad de la pelea?', answer: 'Para alargar una combinación, salir de la presión o aprovechar a un rival débil.' },
    ],
    tips: ['Cambia de compañero para escapar de una situación apretada.', 'Guarda el super para castigar un error claro del rival.', 'Practica un par de golpes básicos antes de inventar combos largos.'],
  },
  'the-king-of-fighters-2002-arcade-2002': {
    howToPlay: ['Forma un equipo de tres y enfréntalos en duelos seguidos.', 'Golpea con los cuatro botones: dos puños y dos patadas.', 'Gasta energía en el medidor para entrar en Modo Max.', 'Entra con el siguiente luchador cuando caiga tu compañero.'],
    faq: [
      { question: '¿Cuántas personas pueden jugar en la misma máquina?', answer: 'Dos, cada una con su mando, en la versión de recreativa.' },
      { question: '¿Qué cambia en el Modo Max?', answer: 'Da más potencia durante unos segundos y permite encadenar golpes largos.' },
      { question: '¿Se guarda el progreso?', answer: 'La recreativa ofrece continuación, pero la partida se pierde al salir.' },
    ],
    tips: ['Empieza midiendo al rival con golpes cortos antes de gastar.', 'El primero del equipo marca el ritmo del combate.', 'No cambies de luchador a mitad de un combo que funcione.'],
  },
  'the-king-of-fighters-97-arcade-1997': {
    howToPlay: ['Escoge tres luchadores y ordénalos como tu equipo.', 'Combina dirección y botón para los golpes especiales.', 'Carga la barra de fuerza para lanzar super especiales.', 'Elige el modo Advanced o Extra en la pantalla inicial.'],
    faq: [
      { question: '¿Qué distingue a Advanced de Extra?', answer: 'Advanced llena el medidor antes y permite dash; Extra pide carga manual y esquivas.' },
      { question: '¿Cuántos rivales hay en cada duelo?', answer: 'Uno: gana quien vacíe la barra de vida del otro primero.' },
      { question: '¿Cuántos peleadores forman el equipo?', answer: 'Tres, y salen uno tras otro hasta que uno cae.' },
    ],
    tips: ['Prueba los dos modos antes de competir para ver cuál te va mejor.', 'Deja el medidor a media carga para guardar un super a mano.', 'Acerca con un golpe largo en vez de una ráfaga corta.'],
  },
  'the-king-of-fighters-98-arcade-1998': {
    howToPlay: ['Elige estilo Advanced o Extra en la selección de luchador.', 'Saca a tus tres peleadores uno tras otro en duelos sueltos.', 'Observa al rival y bloquea cuando prepare un golpe fuerte.', 'Gasta las reservas del medidor cuando el contrario falle.'],
    faq: [
      { question: '¿Hay historia o solo combates?', answer: 'Es un formato de cruce de personajes sin narrativa: cada duelo suma un round al marcador.' },
      { question: '¿Puedo cambiar mi equipo de peleadores?', answer: 'Sí, la selección de personaje conserva tu terna entre partidas.' },
      { question: '¿Qué es el guard cancel?', answer: 'Bloquear y atacar en el mismo instante; abre hueco para encadenar golpes.' },
    ],
    tips: ['En Advanced acumulas reservas atacando; en Extra controlas la carga.', 'Aprende dos combos fiables en vez de improvisar cada ronda.', 'No vacíes el medidor contra un rival que ya va perdiendo.'],
  },
  'the-legend-of-sword-and-saber-arcade-2003': {
    howToPlay: ['Avanza por el escenario lateral y golpea a los enemigos.', 'Pulsa ataque varias veces seguidas para encadenar un combo.', 'Carga el medidor y suelta el super que despeja la pantalla.', 'En cooperativo, el segundo jugador entra con su personaje.'],
    faq: [
      { question: '¿Se puede jugar a dos en la misma máquina?', answer: 'Sí, admite cooperativo a dos jugadores en la misma consola.' },
      { question: '¿Cómo se encadena un combo?', answer: 'Repite el botón de ataque varias veces sin soltar el joystick.' },
      { question: '¿Conviene gastar el super siempre?', answer: 'No: vacía el medidor y te deja indefenso ante el jefe.' },
    ],
    tips: ['Quédate en el borde de la pantalla para alcanzar a varios enemigos.', 'Guarda las curaciones para los jefes, no para los esbirros.', 'En la coop, revive a tu personaje y no al compañero.'],
  },
  'the-legend-of-the-condor-heroes-ps1-2000': {
    howToPlay: ['Habla con la gente y lee los diálogos para seguir la trama.', 'En combate elige ataque, defensa o técnica según el rival.', 'Cada técnica vence a un tipo de golpe y pierde ante otro.', 'Gasta el qi en el movimiento especial cuando la vida baje.'],
    faq: [
      { question: '¿Cómo se resuelve un combate?', answer: 'Por turnos: eliges la acción, el rival responde y manda la lectura.' },
      { question: '¿Para qué sirve el qi?', answer: 'Es la energía interna; al cargarlo se abre el movimiento especial.' },
      { question: '¿Es para un jugador o para varios?', answer: 'Esta versión de PlayStation está pensada para una sola persona.' },
    ],
    tips: ['Alterna tipos de golpe para romper la defensa del enemigo.', 'Sube primero las habilidades básicas y guarda curaciones.', 'Los diálogos suelen señalar dónde está el siguiente maestro.'],
  },
  'the-legend-of-zelda-majora-s-mask-n64-2000': {
    howToPlay: ['Explora Ciudad Reloj y los cuatro santuarios con la ocarina.', 'Usa la ocarina para ralentizar o rebobinar el tiempo.', 'Las máscaras cambian tu tamaño y tus habilidades.', 'Repite el golpe final del jefe con el tiempo quieto.'],
    faq: [
      { question: '¿Qué ocurre al acabarse los tres días?', answer: 'El ciclo se reinicia y la luna vuelve a caer sobre Ciudad Reloj.' },
      { question: '¿Se conserva algo entre ciclos?', answer: 'Los objetos clave, las canciones y las máscaras se quedan; lo demás se reinicia.' },
      { question: '¿Para qué sirve el cuaderno del Bombino?', answer: 'Anota las misiones secundarias y muestra cuáles ya están cerradas.' },
    ],
    tips: ['Congela el tiempo si un enemigo te acorrala.', 'Haz primero las misiones secundarias: dan máscaras útiles.', 'Repetir el jefe con la hora detenida gasta menos días.'],
  },
  'the-legend-of-zelda-ocarina-of-time-n64-1998': {
    howToPlay: ['Ataca con la A y protege con el B mientras miras al enemigo.', 'Fija al rival con el botón de mira y golpea con puntería.', 'Toca la ocarina ante los puntos de canción y apréndelas.', 'Reúne las piedras espirituales y los medallones del reino.'],
    faq: [
      { question: '¿Cómo bloquea el escudo?', answer: 'Mantén pulsado el botón de guardia mientras miras al enemigo.' },
      { question: '¿Se puede volver atrás en el tiempo?', answer: 'Con la canción del tiempo reviertes la aventura a un estado anterior.' },
      { question: '¿Hay multijugador?', answer: 'En esta versión no: la aventura se juega en solitario.' },
    ],
    tips: ['Habla con los vecinos del bosque antes de salir de él.', 'Asigna un objeto a cada botón y cambia rápido con la rueda.', 'Lee los mapas de cada mazmorra antes de explorar a ciegas.'],
  },
  'the-legend-of-zelda-the-minish-cap-gba-2004': {
    howToPlay: ['Mueve a Link con el D-Pad y ataca con el botón A.', 'Pulsa START para abrir el mapa y cambiar de objeto.', 'Dale el sombrero a los picori y a la gente de Hyrule.', 'Usa la jarra de viento para volar entre plataformas.'],
    faq: [
      { question: '¿Qué son los picori?', answer: 'Son un pueblo diminuto que vive bajo Hyrule; si los tratas bien te dan objetos y pistas sobre las mazmorras.' },
      { question: '¿Queda registrado el progreso si cierras el juego?', answer: 'Sí, la consola guarda la partida de forma automática, de modo que puedes volver a ella otro día sin repetir todo.' },
      { question: '¿Admite a más de un jugador?', answer: 'No, es un juego para una sola persona, sin modo cooperativo ni pantalla dividida.' },
    ],
    tips: ['Reduce a Link con el sombrero para encontrar rutas que a tamaño normal no ves.', 'Golpea a los enemigos por la espalda y lánzales objetos para aturdirlos.', 'Busca a los picori escondidos: cada uno te da una pieza clave del puzle.'],
  },
  'theme-hospital-dos-1997': {
    howToPlay: ['Coloca consulta, farmacia y sala de camas.', 'Contrata personal y asígnalo a cada sala.', 'Manda a los pacientes de recepción al diagnóstico.', 'Usa el botón de diagnóstico en la ficha de cada paciente.'],
    faq: [
      { question: '¿Qué enfermedades aparecen al principio?', answer: 'Empiezan con achaques sencillos, como cortes de papel o sarro, y las curas en pocos minutos.' },
      { question: '¿Qué pasa si la caja se queda a cero?', answer: 'El hospital cierra y se acaba la partida, así que conviene vigilar los ingresos de cada mes.' },
      { question: '¿Cuántas salas puedo construir?', answer: 'Tantas como que te permita el presupuesto y el hueco del edificio, hasta llenarlo por completo.' },
    ],
    tips: ['Coloca las salas en línea recta: así las colas se forman menos.', 'Pon un aseo cerca de la sala de espera o los pacientes se quejarán.', 'Sube los precios solo cuando la reputación esté alta y el hospital lleno.'],
  },
  'three-wonders-arcade-1991': {
    howToPlay: ['Elige con la moneda uno de los tres juegos del mueble.', 'En el shooter horizontal cabalga y dispara a los enemigos.', 'En el puzle empuja bloques contra las paredes.', 'En el shooter vertical muévete arriba y abajo y dispara.'],
    faq: [
      { question: '¿Son tres juegos independientes?', answer: 'Sí, el mueble reúne tres títulos distintos de 1991 y con la moneda eliges cuál pones en marcha.' },
      { question: '¿Cuántos jugadores pueden jugar?', answer: 'Los dos shooters admiten dos jugadores a la vez; el puzle de bloques es para uno solo.' },
      { question: '¿Hay que gastar monedas de verdad?', answer: 'No, el arcade está simulado en el navegador y cada partida consume una moneda virtual.' },
    ],
    tips: ['Empieza por los shooters, son los más fáciles para coger los controles.', 'En el puzle de bloques, atascarlos contra una pared es la clave de casi todo.', 'En el shooter vertical, esquivar el fuego enemigo importa más que armar.'],
  },
  'tom-and-jerry-in-house-trap-ps1-2000': {
    howToPlay: ['Mueve a Jerry con el joystick y salta con el botón.', 'Recoge el queso escondido en los muebles y las esquinas.', 'Coloca una trampa para inmovilizar a Tom un momento.', 'Alterna entre Nibbles y Tuffy para usar atajos distintos.'],
    faq: [
      { question: '¿Se puede jugar con Tom?', answer: 'No, el personaje jugable es Jerry, el ratón; Tom aparece como rival en cada habitación.' },
      { question: '¿Nibbles y Tuffy son personajes a elegir?', answer: 'Vienen con el juego y cada uno abre una forma distinta de pasar la etapa.' },
      { question: '¿En qué plataforma se juega?', answer: 'Es un plataformas de PlayStation de 2000 que aquí se juega directamente en el navegador.' },
    ],
    tips: ['Pon la trampa justo delante de Tom: bloqueas su salida y sigues buscando.', 'Para los muebles altos, apóyate en los objetos que ves y trepa por ellos.', 'No corras en línea recta: Tom te alcanza antes y pierdes el queso.'],
  },
  'vice-city-html5-2002': {
    howToPlay: ['Acelera con la tecla W y frena con la S; gira con A y D.', 'Salta del coche cuando la calle esté despejada.', 'Abre el mapa grande para ver la misión activa y su color.', 'Entra en un coche con el botón de acción.'],
    faq: [
      { question: '¿Necesito instalar algo?', answer: 'No, la versión web carga el motor en el navegador y descarga el mapa sobre la marcha.' },
      { question: '¿Puedo subir una partida guardada de PC?', answer: 'Sí, el gestor de guardado permite subir un archivo de guardado y también bajar copias de seguridad.' },
      { question: '¿Funciona con controles táctiles?', answer: 'En el móvil hay controles táctiles integrados; en el ordenador se juega con teclado y ratón.' },
    ],
    tips: ['Mete el coche en una calle estrecha: la policía se queda atascada detrás.', 'Guarda antes de cada misión, así el progreso queda a salvo en ese equipo.', 'El mapa se descarga al circular: espera unos segundos antes de entrar.'],
  },
  'warriors-of-fate-ii-arcade-1992': {
    howToPlay: ['Elige uno de los cinco generales antes de empezar.', 'Golpea con el botón de ataque y encadena combos.', 'Salta sobre los enemigos para soltar un ataque aéreo.', 'Recoge comida del suelo para recuperar salud cuando escasee.'],
    faq: [
      { question: '¿Con cuántos luchadores puedo empezar?', answer: 'Tienes cinco generales disponibles, cada uno con arma propia y golpes especiales diferentes.' },
      { question: '¿Admite a dos jugadores en el mismo mueble?', answer: 'Sí, hay un modo cooperativo pensado para que dos personas compartan el mueble.' },
      { question: '¿Hay que terminar todas las etapas?', answer: 'Sí, son nueve escenarios y el último termina en un combate contra el jefe final.' },
    ],
    tips: ['Derriba a un enemigo y remátalo en el suelo antes de avanzar.', 'El golpe especial consume vida: guárdalo para cuando te rodean varios.', 'En cooperativo, junta los golpes contra el mismo enemigo para rematarlo antes.'],
  },
  'warriors-of-fate-ii-sanjiansheng-arcade-1993': {
    howToPlay: ['Elige luchador con la moneda antes de la pelea.', 'Golpea con el botón de ataque y salta para rematar al vuelo.', 'Recoge la comida que cae para reponer vida entre oleadas.'],
    faq: [
      { question: '¿Es el juego original de Capcom?', answer: 'No, es una modificación china no oficial de 1993 con reglas bastante más sencillas.' },
      { question: '¿Qué cambia con esta versión?', answer: 'Los golpes especiales cuestan menos vida y los enemigos reaccionan algo más despacio.' },
      { question: '¿Cuántas etapas tiene?', answer: 'Repite la ruta de la versión clásica, con nueve fases hasta el último combate.' },
    ],
    tips: ['Las reglas relajadas dan más vida, así que puedes usar especiales sin miedo.', 'Al ser una modificación no oficial, el reparto de rivales cambia un poco.', 'Prueba con el general más rápido para aprender los patrones de los jefes.'],
  },
  'winning-eleven-4-ps1-1999': {
    howToPlay: ['Selecciona tu club en el menú y elige la formación del once.', 'Mueve al jugador con el D-Pad y pasa con el triángulo.', 'Dispara con el botón cuadrado y céntrate cerca del área.', 'Tira un centro desde la banda con el botón de faltas.'],
    faq: [
      { question: '¿Cuántos jugadores hay por equipo?', answer: 'Once de campo en cada equipo, y el portero lo controla la consola automáticamente.' },
      { question: '¿Tiene modo carrera?', answer: 'Sí, con partidos, fichajes y una liga que puedes seguir entre sesiones.' },
      { question: '¿Sirve para jugar a dos en el mismo teclado?', answer: 'La versión de PlayStation es para un solo jugador; en el teclado se juega en solitario.' },
    ],
    tips: ['El uno-dos con un compañero abre huecos que el rival no consigue cerrar.', 'Aguanta los últimos minutos con la línea de defensa bien colocada.', 'Practica faltas y saques de esquina: son la vía más segura de gol.'],
  },
  'worms-armageddon-n64-1999': {
    howToPlay: ['Mueve el gusano con el joystick y apunta con la cruceta.', 'Pulsa B para lanzar el bazooka y calcula el rebote.', 'Retira al gusano hacia atrás para guarecerte tras un cerro.', 'Pulsa Start para abrir el inventario y elegir herramienta.'],
    faq: [
      { question: '¿Se puede jugar con un amigo en la misma consola?', answer: 'Es una partida por turnos para un solo jugador y en esta versión no hay modo para dos en la misma pantalla.' },
      { question: '¿El viento altera la puntería de los proyectiles?', answer: 'Sí, arrastra la trayectoria del disparo, así que conviene alinear la cruceta con el viento antes de lanzar.' },
      { question: '¿Se puede recuperar una partida abandonada?', answer: 'La memoria de la consola es volátil: guarda la partida antes de apagarla si quieres conservar el avance.' },
    ],
    tips: ['Dispara al grupo entero de enemigos: al caer, sueltan el icono POW.', 'Espera a que el reloj del turno se agote antes de mover a tu gusano.', 'Usa las armas pesadas solo cuando el objetivo quede justo debajo.'],
  },
  'xian-jian-qi-xia-zhuan-gba-2001': {
    howToPlay: ['Pulsa A frente a un NPC para hablar y avanzar.', 'En combate, elige Atacar, Magia o Usar objeto.', 'Recorre el mapa con las flechas y abre cofres con A.', 'Reparte los puntos de experiencia al subir de nivel.'],
    faq: [
      { question: '¿Cuántas personas pueden jugar al mismo tiempo?', answer: 'Es un RPG para un solo jugador; el segundo control del GBA no se usa en esta versión.' },
      { question: '¿Cómo se guarda la partida?', answer: 'Hay puntos de guardado dentro de las mazmorras y en el mapa, y ahí queda registrada la partida.' },
      { question: '¿Es la versión clásica de 1995?', answer: 'No, es un port no oficial para la consola de 32 bits; el original de 1995 era para ordenador.' },
    ],
    tips: ['No pelees contra un monstruo de nivel muy superior al tuyo.', 'Guarda objetos de curación antes de entrar en una mazmorra larga.', 'Repite las conversaciones con los NPC para obtener pistas y objetos.'],
  },
  'xiangqi-traveler-html5-2026': {
    howToPlay: ['Haz clic en una pieza y luego en la casilla destino.', 'Lanza los dados para avanzar por el mapa de la aventura.', 'Coloca el cañón al otro lado de una pieza para capturar.', 'Usa las artes del inventario para congelar casillas.'],
    faq: [
      { question: '¿Es una versión completa o una prueba de juego?', answer: 'Es una demo jugable de un solo jugador, sin conexión y sin compras dentro.' },
      { question: '¿Se puede jugar contra la computadora?', answer: 'Sí, incluye varios niveles de IA de xiangqi, desde principiante hasta el más experto.' },
      { question: '¿Para qué sirve la energía?', answer: 'Es tu reserva de vida: cada tirada de dados y cada jugada la gasta, y sólo recupera parte al ganar.' },
    ],
    tips: ['Refuerza tus puntos clave antes de abrir el combate en el tablero.', 'Gasta las artes mejoradas contra los rivales de nivel alto.', 'Explora los cofres del mapa antes de pagar en la tienda.'],
  },
  'xuan-yuan-sword-dos-1990': {
    howToPlay: ['Camina con las flechas por pueblos, mapa y mazmorras.', 'Pulsa la tecla de acción frente a un vecino para hablar.', 'En combate, elige Atacar, Magia u Objeto y confirma.', 'Resuelve los acertijos de las tumbas para avanzar.'],
    faq: [
      { question: '¿Cuántos jugadores admite la partida?', answer: 'Uno solo: el combate es por turnos y controlas a un único personaje.' },
      { question: '¿Cómo se consigue mejor equipo?', answer: 'Se compra con el oro que sueltan los monstruos, en las tiendas de las ciudades.' },
      { question: '¿Los enemigos aparecen al azar?', answer: 'Sí, el encuentro es aleatorio en el mapa, y el daño de cada golpe lleva un componente de suerte.' },
    ],
    tips: ['Repite los combates fáciles hasta subir de nivel antes de una mazmorra.', 'Cura a tu héroe en el pueblo antes de salir a explorar.', 'Los acertijos de las tumbas esconden objetos que abren la historia.'],
  },
  'xuan-yuan-sword-ii-dos-1994': {
    howToPlay: ['Habla con cada vecino de la aldea inicial por pistas.', 'Equípate desde el menú antes de entrar en una mazmorra.', 'Lanza hechizos de área para alcanzar a varios enemigos.', 'Reúne las piezas clave y ábrelas con la llave.'],
    faq: [
      { question: '¿Para qué sirve la urna Lianyao?', answer: 'Sirve para capturar criaturas, y una vez en tu grupo puedes combinarlas con tus técnicas elementales.' },
      { question: '¿Hay combate para dos en pantalla?', answer: 'No, todo ocurre por turnos y controlas a un solo héroe en todo momento.' },
      { question: '¿Cómo se hace avanzar la trama?', answer: 'Cumpliendo los encargos de los aldeanos y resolviendo los acertijos de los santuarios.' },
    ],
    tips: ['Reserva los hechizos potentes para los jefes, en el resto basta con golpes.', 'Pregunta en el pueblo antes de marcharte: cada pista ahorra tiempo.', 'Deja algo de poción en la mochila para el camino de vuelta.'],
  },
  'yan-loong-story-flash-2008': {
    howToPlay: ['Avanza con las flechas y encadena golpes de espada con Z.', 'Recoge los orbes rojos para subir la potencia del arma.', 'Carga el espíritu de fuego y lánzalo al grupo de enemigos.', 'Mantén la Z pulsada para prolongar el combo sin golpes.'],
    faq: [
      { question: '¿Cómo se forman los combos?', answer: 'Encadenas golpes seguidos sin recibir daño; cada eslabón aumenta el daño y la puntuación obtenida.' },
      { question: '¿El juego guarda la partida?', answer: 'Es una versión de navegador sin disco, así que conviene terminar cada zona en la misma sesión.' },
      { question: '¿Hay un jefe al final de cada zona?', answer: 'Sí, cada nivel termina con un jefe que pone a prueba tu tiempo de reacción y tus saltos.' },
    ],
    tips: ['El jefe repite sus golpes: memoriza el patrón y ataca en el hueco.', 'Los orbes de la plataforma alta suelen estar más completos y valen más.', 'Mira la plataforma de abajo antes de saltar, no al vuelo.'],
  },
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009': {
    howToPlay: ['Muévete con las flechas, salta con Z y ataca con X.', 'Orbes rojos dan vida, los azules cargan la barra especial.', 'Con la barra llena, conviértete en dragón de fuego.', 'Reparte los puntos de habilidad al subir de nivel.'],
    faq: [
      { question: '¿Qué añade esta secuela al juego anterior?', answer: 'Un medidor que se llena al recoger orbes y que permite transformarse en dragón de fuego un tiempo.' },
      { question: '¿Se puede jugar a dos en el teclado?', answer: 'No, en esta versión de navegador el control es de un solo jugador.' },
      { question: '¿Se conserva el avance al recargar la página?', answer: 'Esta versión funciona sin instalación y el progreso depende de la sesión abierta en el navegador.' },
    ],
    tips: ['Carga el medidor antes de un jefe y usa el dragón para rematarlo.', 'Limpia a los esbirros con la espada y guarda la transformación.', 'Alcanza los orbes azules por la ruta alta antes de tocar el jefe.'],
  },
  'yanlong-chuanshuo-2-shuang-long-flash-2009': {
    howToPlay: ['Muévete con las flechas y golpea con el botón de ataque.', 'Pulsa el botón de cambio para pasar de un hermano al otro.', 'Gasta el maná en los ataques mágicos si se juntan enemigos.', 'Recoge las pociones y orbes de maná que dejan los enemigos.'],
    faq: [
      { question: '¿Cómo se juega a dos en el teclado?', answer: 'El segundo jugador usa otro juego de teclas; conviene repartirlas para no pisarse al mover.' },
      { question: '¿Los dos hermanos hacen lo mismo?', answer: 'No, cada uno tiene técnicas propias, así que conviene cambiar de personaje según el enemigo.' },
      { question: '¿Qué aporta encadenar golpes?', answer: 'La racha multiplica el daño y la puntuación, y sube con cada eslabón que añades sin fallar.' },
    ],
    tips: ['Cambia de hermano a mitad del combo para rematar con el ataque fuerte.', 'Guarda el maná para el jefe: los esbirros caen con golpes simples.', 'Recoge las pociones antes de entrar en la sala del jefe final.'],
  },
  'yanlong-chuanshuo-3-chifeng-flash-2010': {
    howToPlay: ['Muévete con las flechas y salta con la flecha arriba o la Z.', 'Ataca con X y mantén la tecla para cargar el golpe especial.', 'Encadena pulsaciones seguidas para sacar el combo de viento.', 'Salta los huecos y suelta el especial con la barra llena.'],
    faq: [
      { question: '¿Cuántos personajes hay?', answer: 'Solo uno: el luchador que recorre la ruta y mezcla ataques de fuego y de viento.' },
      { question: '¿Qué tecla sirve para atacar?', answer: 'La X da un golpe corto; si la mantienes pulsada se carga el ataque elemental de la pantalla.' },
      { question: '¿Es difícil para empezar?', answer: 'Empieza suave: los primeros enemigos avisan antes de atacar, así que puedes esquivar y castigar.' },
    ],
    tips: ['El fuego castiga a los enemigos grandes; el viento los empuja lejos.', 'Hay proyectiles que llegan de frente: salta por encima en vez de golpear.', 'Guarda el especial para el jefe de cada zona, no para los enemigos sueltos.'],
  },
  'yanlong-chuanshuo-3-shuang-yan-flash-2009': {
    howToPlay: ['Camina y salta con las flechas por los escenarios laterales.', 'Ataca con Z y lanza el especial con X.', 'Alterna entre los dos luchadores para variar tu ataque.', 'Recoge los objetos que suben la vida, la magia y la fuerza.'],
    faq: [
      { question: '¿Cuántos personajes puedo usar?', answer: 'Dos: el Dragón de Fuego y el Dragón de Hielo, cada uno con su tipo de ataque.' },
      { question: '¿Cómo cambio de personaje?', answer: 'Puedes alternar entre los dos dragones durante la partida; el que queda fuera de escena conserva su vida.' },
      { question: '¿Los enemigos disparan proyectiles?', answer: 'Algunos sí: usa el salto y los golpes en el aire para esquivarlos sin quedarte quieto.' },
    ],
    tips: ['Empareja elementos: el fuego quebre al hielo y el hielo frena al fuego.', 'Guarda los puntos de magia para el jefe, no para los soldaditos.', 'Ataca y retrocede a tiempo en vez de correr: caer te deja sin margen.'],
  },
  'yie-ar-kung-fu-nes-1985': {
    howToPlay: ['Avanza a izquierda y derecha con el joystick o las flechas.', 'Golpea con puños y patadas; mantén arriba para saltar.', 'Agáchate para esquivar los golpes altos de los maestros.', 'Agota la barra de vida del rival antes de que te gane él.'],
    faq: [
      { question: '¿Cuántos rivales hay en el torneo?', answer: 'Once, uno detrás de otro, y cada maestro tiene su propio estilo de pelea.' },
      { question: '¿Acepta a un segundo jugador?', answer: 'Sí, el combate admite dos jugadores en la misma pantalla, aunque el torneo se recorre en solitario.' },
      { question: '¿Para qué consola se hizo la versión original?', answer: 'En Famicom, la consola de Nintendo de ocho bits, y hoy se juega igual desde el navegador.' },
    ],
    tips: ['Mantén la distancia y ataca justo después de que su golpe falle.', 'Golpea arriba o abajo según dónde esté la guardia del rival.', 'Los primeros rivales esquivan menos: sirven para aprender el ritmo.'],
  },
}
