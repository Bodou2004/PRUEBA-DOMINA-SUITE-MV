//=============================================================================
// DOMINA_COMPANIONS.js — el grupo de SAOR DOMINA en el mapa
//=============================================================================

/*:
 * @plugindesc v0.11.0 - El grupo de SAOR DOMINA en el mapa: hasta tres
 * compañeros siguen al líder con vida propia, pelean con él y sufren daño, y
 * el que toma su sitio con Tab camina hasta él; Tab mantenido abre la rueda
 * para elegir; en Enter → Formación, la ficha de cada uno tiene sus órdenes
 * y sus teclas de hechizo.
 * Necesita PERPLO_CORE, PERPLO_MENU_CORE 1.44.0 y SAOR DOMINA 0.95.1 o más.
 * @author PERPLO™
 *
 * @help
 * DOMINA_COMPANIONS hace visibles a los demás del grupo (hasta 4: el líder y
 * tres compañeros, los «Miembros de batalla» de RPG Maker) mientras SAOR
 * DOMINA mueve al líder. No van en fila pegados a él ni tienen un puesto fijo:
 *   - van por donde pasó el líder, cada uno a su distancia y un poco a un
 *     lado, que cambia despacio; cuando echa a andar tardan un momento en
 *     seguirlo, y cuando se para, se paran donde estén si ya están cerca;
 *   - corren solo con un motivo (el líder corre, o se han quedado lejos) y si
 *     les queda aguante; si se les viene encima, se apartan y lo dejan pasar;
 *   - quietos, no se quedan clavados: miran hacia donde mira el líder, echan
 *     un vistazo a un lado, dan un paso de vez en cuando y vigilan al enemigo
 *     que se acerca; en una conversación miran a quien habla.
 *
 * LO QUE HAY EN MEDIO
 *   - Paredes, cajas, carteles, enemigos: buscan el camino y los rodean.
 *   - Agujeros: los ven y los rodean apartados del borde (lo que diga el
 *     terreno en F7 > Terreno; con SAOR DOMINA 0.93.0); por un puente
 *     estrecho pasan igual. Si un golpe los empuja dentro, el borde los
 *     atrae como al líder y, si caen, pierden esa parte de la vida y vuelven
 *     al último suelo firme. Si no hay por dónde, se paran en el
 *     borde y miran al líder (icono de obstáculo). Una zanja estrecha la
 *     saltan; un pozo grande no: esperan un rato y, si el líder no vuelve,
 *     desaparecen con un fundido y aparecen a su lado.
 *   - Agua y escaleras: si el líder nada o trepa, ellos también.
 *   - Si de ninguna manera pueden llegar, o se quedan muy lejos, reaparecen
 *     cerca del líder con un fundido.
 *
 * LA PELEA
 *   - Los enemigos van por el que tengan más cerca: el líder o uno de ellos.
 *     Un golpe les quita la vida de su actor (la base de datos de RPG Maker),
 *     los empuja y los aturde como al líder.
 *   - Ellos golpean con el arma que llevan equipada (a mano limpia sin una),
 *     con los golpes de DOMINA de esa arma. Tardan un momento en ver al
 *     enemigo, van andando (corren solo si está lejos), se reparten los
 *     enemigos (dos como mucho por enemigo), golpean, descansan y vuelven. Se
 *     apartan de los golpes y de los hechizos que ven venir, que no son todos
 *     («Golpes que ven venir»), rodando con su Esquiva de DOMINA si cabe, y
 *     siempre de lo que da tiempo a ver: una bomba con la mecha corta, el
 *     enemigo que va a explotar. Al acabar, respiran un momento donde están
 *     y vuelven andando.
 *   - Mientras un golpe no para al enemigo (su armadura, o ya se sacudió el
 *     aturdimiento), esperan: así a él también le toca.
 *   - Con poca vida (y según sus órdenes) se ponen detrás del líder y dejan
 *     de golpear, o se toman algo de la bolsa que cure.
 *   - A cero, caen y quedan tendidos donde cayeron. Se levantan con un objeto
 *     o una habilidad que reviva (los de la base de datos: «Estimulante»), o
 *     solos si se quiere («Se levantan solos»). Si cae el líder, entra el
 *     siguiente; si caen todos, es la derrota de siempre.
 *   - Mientras corre un evento no pelean.
 *
 * SUS ÓRDENES (Enter → Formación → un compañero → Órdenes)
 *   Una página junto a su equipo (Q y E van de una a otra): arriba y abajo
 *   eligen la fila; ← y → (o J) cambian su valor; K cierra.
 *   El líder no tiene: hace lo que hace el jugador.
 *     En el campo        desplegar · retirar (no sale en el mapa, no pelea
 *                        ni entra con Tab; su tarjeta sale apagada)
 *     Estilo de combate  defensivo (no se aleja del líder y para a lo que
 *                        se le acerca) · agresivo (va por cualquier enemigo
 *                        cerca del líder) · no pelear (solo se aparta)
 *     Distancia          cerca · media · lejos
 *     Con poca vida      retirarse · usar un objeto (algo de la bolsa que
 *                        cure: los objetos de la base de datos) · seguir
 *     Formación          grupo · fila (para todos)
 *   Se guardan en la partida. Hasta que el jugador las cambia, valen las de
 *   los parámetros, o las de la nota del actor:
 *     <Companion Actitud: defensivo | agresivo | no pelear>
 *     <Companion Distancia: cerca | media | lejos>
 *     <Companion Poca vida: retirarse | objeto | seguir>
 *   (Las palabras de antes de la 0.10.0 siguen valiendo: libre y líder son
 *   agresivo, defender es defensivo. <Companion Magia> ya no hace nada.)
 *
 * SUS HECHIZOS (Enter → Formación → un compañero → Hechizos)
 *   Otra página de su ficha: sus teclas de hechizo, las mismas que el líder
 *   (Y e I con los controles de siempre), cada una con un hechizo o vacía;
 *   ← y → (o J) ponen el siguiente de los que ha aprendido. Son las suyas
 *   también cuando lleva el mando (Tab). Al pelear lanza a los enemigos los
 *   de sus teclas, con su acción, coste y espera; con «No pelear», ninguno.
 *   Cómo los usa (al azar, por turnos, la primera tecla antes o ahorrando
 *   magia) y cuántas veces de cada 100 que podría: PERPLO F7 → Compañeros,
 *   y si no, los parámetros «Cómo usan los hechizos» y «Cuántas veces
 *   lanzan». Hasta que el jugador elige, sus teclas son las de PERPLO F7;
 *   sin ellas, vacías. Los que curan al grupo (Curar...) no van en teclas:
 *   los usa solo en quien esté herido.
 *   Los textos de la ficha son parámetros («Las tácticas»). Si el actor
 *   tiene órdenes en data/saor_domina/companions.json (PERPLO F7), esas
 *   mandan sobre las de la nota; lo que elija el jugador manda sobre todo.
 *
 * SU CARÁCTER (data/saor_domina/companions.json)
 *   Cada compañero puede tener su carácter: siete rasgos de 0 a 100, que se
 *   eligen en PERPLO F7 → Compañeros (el juego solo lee el archivo).
 *     Atención     lo que tarda en ver que el líder echa a andar y un golpe
 *     Prudencia    con cuánta vida se aparta, cuántos golpes esquiva y
 *                  cuánto se aleja entre golpe y golpe
 *     Agresividad  lo que descansa entre golpes y lo cerca que golpea
 *     Paciencia    lo que sigue con su enemigo si otro se le acerca
 *     Lealtad      lo lejos del líder que va a pelear
 *     Paso         lo deprisa que anda
 *     Inquietud    lo que se mueve solo cuando está quieto
 *   50, o nada, es el compañero como siempre: cada uno un poco distinto de
 *   los demás. Las órdenes mandan sobre el carácter: uno muy prudente con
 *   «Seguir» pelea hasta el final. Lo que está mal en el archivo (un número
 *   fuera de 0 a 100, un rasgo que no existe) se dice en los diagnósticos de
 *   PERPLO y se usa lo más cercano que vale. En una prueba, lo que se guarda
 *   en PERPLO F7 se ve en el juego abierto en un segundo.
 *
 * EL PANEL (solo en prueba)
 *   F10 («Tecla del panel») enseña abajo a la izquierda qué hace cada uno y
 *   por qué: su estado y su motivo (golpea, descansa, está lejos del
 *   líder...), a cuánto está del enemigo y del líder, su camino, sus
 *   órdenes, lo que le falta para el próximo golpe o la próxima cura y su
 *   carácter. Fuera de una prueba no existe.
 *
 * LOS ICONOS
 *   Cada compañero enseña qué hace con un icono en la HUD y, si se quiere,
 *   encima de la cabeza («Icono encima de la cabeza»). Son iconos del
 *   IconSet del proyecto, se eligen en los parámetros y se pueden usar en
 *   cualquier sitio de RPG Maker (objetos, estados, textos con el código de
 *   icono):
 *     48 sigue al líder · 49 pelea · 50 esquiva · 51 poca vida · 52 caído ·
 *     53 obstáculo · 54 lo han levantado · 55 el grupo (libre)
 *   Para ponerlos en otro proyecto: python tools/icons.py <proyecto>.
 *
 * LA HUD
 *   Debajo del equipo del líder, un bloque por compañero: su icono, su nombre,
 *   su vida (con rastro) y su magia. Son piezas de data/PerploHUD.json como
 *   las demás: se mueven, se cambian o se quitan en F7 → HUD.
 *   Para ponerlas en otro proyecto: node tools/hud.mjs <proyecto>.
 *
 * CAMBIAR DE LÍDER
 *   - Un toque de Tab: el siguiente del grupo, como siempre.
 *   - Tab mantenido: se abre una rueda con los demás, cada uno a un lado.
 *     Una dirección elige; al soltar Tab, ese toma el sitio. Soltar sin
 *     elegir (o Abajo, o K) lo deja todo como estaba. Un caído sale en gris y
 *     no se puede elegir. El juego espera mientras está abierta («El juego
 *     espera»). Si solo uno puede tomar el sitio no hay rueda: entra él.
 *     Tab pulsado mientras el líder golpea, rueda o lanza un hechizo espera
 *     a que acabe: mantenido, abre la rueda; un toque, cambia al siguiente.
 *   - El que sale se aparta y se vuelve hacia el que entra, sin gestos. Si en
 *     la nota de su actor hay frases, dice una:
 *       <Companion Al salir: Te toca. | Voy detrás de ti.>
 *     separadas con «|»; no en cada cambio («Entre frase y frase»), ni con
 *     enemigos despiertos cerca. La frase sale abajo a la izquierda de la
 *     pantalla, con su rostro de la base de datos y su nombre, en el color
 *     del tema de los menús. Si echas a andar, te sigue sin acabarlo.
 *
 * PUERTAS Y CAMBIOS DE MAPA
 *   En la nota de un mapa: <Companion Reunir>
 *   Al salir de él por un evento (Transferir jugador), la puerta espera un
 *   momento (menos de un segundo) a que lleguen hasta el líder; al entrar,
 *   salen de donde él está, uno tras otro. Sin la nota, como siempre: aparecen
 *   detrás de él.
 *
 * EL QUE ENTRA
 * El que toma el sitio camina, o corre, desde donde estaba hasta el líder, que
 * es el centro de la pantalla: la cámara no se mueve. Mientras llega no se le
 * puede mandar nada (es un momento: «Duración máxima de la entrada»). El que
 * deja el sitio pasa a ser un compañero allí mismo y se aparta. Si cae el
 * líder, entra el siguiente de la misma manera.
 *
 * Quién se ve: los del grupo con un dibujo. Un actor con hoja DOMINA_ anda,
 * corre, golpea, nada, trepa, cae y celebra con los bloques de su hoja; uno con
 * un dibujo normal de RPG Maker anda con él. Solo un actor con hoja DOMINA
 * puede ser líder (Tab se salta a los demás).
 *
 * Funciona con lo de RPG Maker:
 *   - «Cambiar formación de los seguidores» (Mostrar u Ocultar) en un evento;
 *   - «Reunir seguidores»: todos van hasta el líder y el evento espera;
 *   - al cambiar de mapa aparecen detrás del líder;
 *   - CELEB-PLAYER-2 (SAOR DOMINA) hace celebrar a todo el grupo.
 *
 * Orden en el Gestor de plugins: después de SAOR DOMINA (lo necesita, 0.92.0
 * o más) y de PERPLO_CORE.
 *
 * Para otros plugins: SAOR.DOMINA.Companions (ver el README del repositorio).
 *
 * @param GrupoGrupo
 * @text ════════ EL GRUPO ════════
 * @desc Quién se ve y cómo se coloca.
 * @default
 *
 * @param Mostrar
 * @parent GrupoGrupo
 * @text Mostrar a los compañeros
 * @type boolean
 * @on Sí
 * @off No (solo el líder)
 * @desc Sí: los demás del grupo se ven y siguen al líder. No: como antes, solo el líder en pantalla.
 * @default true
 *
 * @param Formacion
 * @parent GrupoGrupo
 * @text Formación
 * @type select
 * @option Grupo (juntos a su alrededor)
 * @value group
 * @option Fila (uno tras otro, por su camino)
 * @value line
 * @desc Grupo: juntos alrededor del líder, sin puesto fijo. Fila: uno tras otro por donde él pasó. El jugador la cambia en la ficha de un compañero (Enter → Formación).
 * @default group
 *
 * @param Distancia
 * @parent GrupoGrupo
 * @text Distancia al líder (px)
 * @type number
 * @min 24
 * @max 160
 * @desc Lo cerca que se quedan del líder (cada uno, un poco más o un poco menos).
 * @default 44
 *
 * @param Separacion
 * @parent GrupoGrupo
 * @text Espacio entre ellos (px)
 * @type number
 * @min 12
 * @max 96
 * @desc El sitio que deja cada uno con los demás y con el líder.
 * @default 30
 *
 * @param GrupoVida
 * @text ════════ CÓMO SE MUEVEN ════════
 * @desc Su reacción, cuándo corren y cuánto se mueven solos.
 * @default
 *
 * @param ReaccionMin
 * @parent GrupoVida
 * @text Reacción más rápida (ticks)
 * @type number
 * @min 0
 * @max 60
 * @desc Lo que tarda en reaccionar el más despierto. Cada uno tiene la suya, entre esta y la más lenta.
 * @default 4
 *
 * @param ReaccionMax
 * @parent GrupoVida
 * @text Reacción más lenta (ticks)
 * @type number
 * @min 0
 * @max 60
 * @desc Lo que tarda en reaccionar el más lento.
 * @default 14
 *
 * @param CorrerDesde
 * @parent GrupoVida
 * @text Corren a partir de (px)
 * @type number
 * @min 48
 * @max 480
 * @desc Más lejos que esto de su sitio, corren para alcanzarlo.
 * @default 110
 *
 * @param Inquietud
 * @parent GrupoVida
 * @text Inquietud (0-100)
 * @type number
 * @min 0
 * @max 100
 * @desc Cuánto se mueven solos estando quietos (vistazos, pasos). 0: nada, solo miran hacia donde mira el líder.
 * @default 50
 *
 * @param Reaparecer
 * @parent GrupoVida
 * @text Reaparecen a partir de (casillas)
 * @type number
 * @min 4
 * @max 40
 * @desc Más lejos que esto del líder (o sin ninguna manera de llegar), reaparecen cerca de él con un fundido.
 * @default 12
 *
 * @param GrupoPelea
 * @text ════════ LA PELEA ════════
 * @desc Contra quién pelean, cuánto y qué pasa cuando caen.
 * @default
 *
 * @param AlcancePelea
 * @parent GrupoPelea
 * @text Se alejan del líder hasta (px)
 * @type number
 * @min 60
 * @max 600
 * @desc Pelean con los enemigos que estén así de cerca del líder; más lejos, lo siguen a él.
 * @default 220
 *
 * @param Ritmo
 * @parent GrupoPelea
 * @text Descanso entre golpes (ticks)
 * @type number
 * @min 10
 * @max 300
 * @desc Lo que descansa cada uno entre dos golpes, más o menos (60 ticks: un segundo). Menos: ayudan más.
 * @default 70
 *
 * @param PausaHechizos
 * @parent GrupoPelea
 * @text Pausa entre hechizos (segundos)
 * @type number
 * @decimals 1
 * @min 0
 * @max 60
 * @desc Lo mínimo entre dos hechizos de ataque de uno mismo (y hasta la mitad más, al azar), aparte de la espera de cada hechizo.
 * @default 3
 *
 * @param UsoHechizos
 * @parent GrupoPelea
 * @text Cómo usan los hechizos
 * @type select
 * @option Al azar: uno cualquiera de los que pueden lanzar
 * @value random
 * @option Por turnos: una tecla y luego la otra
 * @value turns
 * @option La primera tecla antes: la segunda si la primera no puede
 * @value first
 * @option Ahorrando magia: solo con la mitad o más
 * @value save
 * @desc Cómo usa cada compañero los hechizos de sus teclas, si PERPLO F7 (Compañeros) no le dice otra cosa.
 * @default random
 *
 * @param VecesHechizos
 * @parent GrupoPelea
 * @text Cuántas veces lanzan (%)
 * @type number
 * @min 0
 * @max 100
 * @desc De cada 100 veces que podría lanzar un hechizo de sus teclas, cuántas lo hace (las demás pega), si PERPLO F7 no dice otra cosa.
 * @default 60
 *
 * @param Esquivan
 * @parent GrupoPelea
 * @text Golpes que ven venir (%)
 * @type number
 * @min 0
 * @max 100
 * @desc De cada cien golpes o hechizos que les van a dar, cuántos ven a tiempo para apartarse. Las bombas las ven siempre.
 * @default 60
 *
 * @param PocaVida
 * @parent GrupoPelea
 * @text Se protegen con (% de vida)
 * @type number
 * @min 0
 * @max 100
 * @desc Con esta vida o menos hacen lo que diga su orden «Con poca vida» (retirarse, usar un objeto o seguir). 0: nunca.
 * @default 25
 *
 * @param Levantarse
 * @parent GrupoPelea
 * @text Se levantan solos (segundos)
 * @type number
 * @min 0
 * @max 600
 * @desc Un caído se levanta solo tras estos segundos sin pelea cerca. 0: solo con un objeto o una habilidad que reviva.
 * @default 0
 *
 * @param LevantarseVida
 * @parent GrupoPelea
 * @text Vida al levantarse solos (%)
 * @type number
 * @min 1
 * @max 100
 * @desc Con cuánta vida se levanta el que se levanta solo.
 * @default 25
 *
 * @param GrupoIconos
 * @text ════════ LOS ICONOS ════════
 * @desc Qué icono enseña cada cosa que hacen (encima de la cabeza y en la HUD).
 * @default
 *
 * @param IconosEncima
 * @parent GrupoIconos
 * @text Icono encima de la cabeza
 * @type select
 * @option Un momento, al cambiar lo que hacen
 * @value change
 * @option Siempre
 * @value always
 * @option Nunca (solo en la HUD)
 * @value never
 * @desc Poca vida, obstáculo y caído se quedan mientras duran. En la HUD se ven siempre.
 * @default never
 *
 * @param IconoSigue
 * @parent GrupoIconos
 * @text Sigue al líder
 * @type number
 * @min 0
 * @desc Número del icono en el IconSet. 0: ninguno.
 * @default 48
 *
 * @param IconoPelea
 * @parent GrupoIconos
 * @text Pelea
 * @type number
 * @min 0
 * @desc Número del icono en el IconSet. 0: ninguno.
 * @default 49
 *
 * @param IconoEsquiva
 * @parent GrupoIconos
 * @text Esquiva un golpe
 * @type number
 * @min 0
 * @desc Número del icono en el IconSet. 0: ninguno.
 * @default 50
 *
 * @param IconoPocaVida
 * @parent GrupoIconos
 * @text Poca vida
 * @type number
 * @min 0
 * @desc Número del icono en el IconSet. 0: ninguno.
 * @default 51
 *
 * @param IconoCaido
 * @parent GrupoIconos
 * @text Caído
 * @type number
 * @min 0
 * @desc Número del icono en el IconSet. 0: ninguno.
 * @default 52
 *
 * @param IconoObstaculo
 * @parent GrupoIconos
 * @text Algo le corta el paso
 * @type number
 * @min 0
 * @desc Número del icono en el IconSet. 0: ninguno.
 * @default 53
 *
 * @param IconoLevanta
 * @parent GrupoIconos
 * @text Lo han levantado
 * @type number
 * @min 0
 * @desc Número del icono en el IconSet. 0: ninguno.
 * @default 54
 *
 * @param GrupoCambio
 * @text ════════ CAMBIO DE LÍDER ════════
 * @desc Lo que pasa al pulsar Tab.
 * @default
 *
 * @param Rueda
 * @parent GrupoCambio
 * @text Tab mantenido abre la rueda
 * @type boolean
 * @on Sí
 * @off No (Tab: siempre el siguiente)
 * @desc Sí: un toque de Tab da el sitio al siguiente y mantenerlo deja elegir. No: Tab da el sitio al siguiente nada más pulsarlo.
 * @default true
 *
 * @param RuedaPausa
 * @parent GrupoCambio
 * @text El juego espera con la rueda
 * @type boolean
 * @on Sí
 * @off No (todo sigue y el líder se queda quieto)
 * @desc Sí: mientras la rueda está abierta, el mapa se para. No: los enemigos siguen y el líder no se mueve.
 * @default true
 *
 * @param AlSalir
 * @parent GrupoCambio
 * @text El que deja el sitio
 * @type select
 * @option Se aparta y dice una frase
 * @value phrase
 * @option Nada
 * @value none
 * @desc Las frases son las de la nota de su actor: <Companion Al salir: frase | frase>. Sin la nota, solo se aparta.
 * @default phrase
 *
 * @param FraseCada
 * @parent GrupoCambio
 * @text Entre frase y frase (segundos)
 * @type number
 * @min 0
 * @max 600
 * @desc Lo menos que pasa entre dos frases, para que no hablen en cada cambio. 0: hablan siempre.
 * @default 8
 *
 * @param Entrar
 * @parent GrupoCambio
 * @text El que entra camina hasta el líder
 * @type boolean
 * @on Sí
 * @off No (aparece en su sitio)
 * @desc Sí: el compañero que toma el sitio del líder llega caminando o corriendo desde donde estaba.
 * @default true
 *
 * @param EntrarTicks
 * @parent GrupoCambio
 * @text Duración máxima de la entrada (ticks)
 * @type number
 * @min 4
 * @max 60
 * @desc Lo más que tarda en llegar; si está lejos, corre más. Mientras llega, el jugador espera.
 * @default 20
 *
 * @param GrupoTacticas
 * @text ════════ LAS TÁCTICAS ════════
 * @desc Las órdenes de cada uno (Enter → Formación → un compañero): las de partida y los textos de su ficha.
 * @default
 *
 * @param TituloOrdenes
 * @parent GrupoTacticas
 * @text Título de las órdenes
 * @desc En la ficha de un compañero (Enter → Formación → él), sobre sus órdenes. Vacío: no salen.
 * @default Órdenes
 *
 * @param TacticaActitud
 * @parent GrupoTacticas
 * @text Estilo de combate de partida
 * @type select
 * @option Defensivo
 * @value defensive
 * @option Agresivo
 * @value aggressive
 * @option No pelear
 * @value none
 * @desc El estilo de combate de todos hasta que el jugador lo cambia (la nota <Companion Actitud: defensivo | agresivo | no pelear> de un actor manda sobre este).
 * @default aggressive
 *
 * @param TacticaDistancia
 * @parent GrupoTacticas
 * @text Distancia de partida
 * @type select
 * @option Cerca
 * @value near
 * @option Media
 * @value mid
 * @option Lejos
 * @value far
 * @desc Media: «Distancia al líder». Cerca y lejos, más y menos que eso.
 * @default mid
 *
 * @param TacticaPocaVida
 * @parent GrupoTacticas
 * @text Con poca vida, de partida
 * @type select
 * @option Retirarse
 * @value retreat
 * @option Usar un objeto
 * @value item
 * @option Seguir
 * @value fight
 * @desc Qué hacen con la vida de «Se protegen con». Usar un objeto: algo de la bolsa que cure; si no hay, se retiran.
 * @default retreat
 *
 * @param TextoCampo
 * @parent GrupoTacticas
 * @text Texto: Fila: En el campo
 * @desc La primera fila: si va con el grupo por el mapa (Desplegar) o se queda fuera (Retirar).
 * @default En el campo
 *
 * @param TextoActitud
 * @parent GrupoTacticas
 * @text Texto: Fila: Estilo de combate
 * @desc Lo que dice la ficha.
 * @default Estilo de combate
 *
 * @param TextoDistancia
 * @parent GrupoTacticas
 * @text Texto: Fila: Distancia
 * @desc Lo que dice la ficha.
 * @default Distancia
 *
 * @param TextoPocaVida
 * @parent GrupoTacticas
 * @text Texto: Fila: Con poca vida
 * @desc Lo que dice la ficha.
 * @default Con poca vida
 *
 * @param TextoFormacion
 * @parent GrupoTacticas
 * @text Texto: Fila: Formación
 * @desc Lo que dice la ficha.
 * @default Formación
 *
 * @param TextoDesplegar
 * @parent GrupoTacticas
 * @text Texto: Desplegar
 * @desc Una opción es «Nombre: lo que hace»: el nombre sale en la fila y lo demás debajo.
 * @default Desplegar: va con el grupo por el mapa y pelea.
 *
 * @param TextoRetirar
 * @parent GrupoTacticas
 * @text Texto: Retirar
 * @desc Una opción es «Nombre: lo que hace». Un retirado no sale en el mapa, no pelea ni entra con Tab; sigue en el grupo y en Formación.
 * @default Retirar: se queda fuera; no sale en el mapa ni pelea, ni entra con Tab.
 *
 * @param TextoHechizos
 * @parent GrupoTacticas
 * @text Título de los hechizos
 * @desc El nombre de la pestaña de sus teclas de hechizo, en su ficha (Enter → Formación → él), al lado de Equipo y de las órdenes. Vacío: no sale.
 * @default Hechizos
 *
 * @param TextoSinHechizosAyuda
 * @parent GrupoTacticas
 * @text Texto: Ningún hechizo (debajo)
 * @desc Lo que dice debajo de sus teclas, si no ha aprendido ninguno que pueda lanzar.
 * @default No ha aprendido ningún hechizo que pueda lanzar en el mapa.
 *
 * @param TextoHechizoCoste
 * @parent GrupoTacticas
 * @text Texto: Coste
 * @desc En dorado, debajo del hechizo de una tecla: %1 lo que cuesta (5 PM).
 * @default Cuesta %1.
 *
 * @param TextoTecla
 * @parent GrupoTacticas
 * @text Texto: Tecla de hechizo
 * @desc El nombre de cada fila de sus hechizos: %1 la tecla (la que tiene el líder para ese hechizo, como «Y»).
 * @default Tecla %1
 *
 * @param TextoTeclaVacia
 * @parent GrupoTacticas
 * @text Texto: Tecla vacía
 * @desc En la fila de una tecla sin hechizo.
 * @default Vacía
 *
 * @param TextoTeclaVaciaAyuda
 * @parent GrupoTacticas
 * @text Texto: Tecla vacía (debajo)
 * @desc Lo que dice debajo de una tecla sin hechizo.
 * @default Nada en esta tecla. Con ← y → (o J) pones uno de los hechizos que ha aprendido.
 *
 * @param TextoHechizoAyuda
 * @parent GrupoTacticas
 * @text Texto: Hechizo de una tecla (debajo)
 * @desc Lo que dice debajo de una tecla con hechizo, si el hechizo no tiene descripción en la base de datos.
 * @default Lo lanza a los enemigos al pelear.
 *
 * @param TextoUso
 * @parent GrupoTacticas
 * @text Texto: Cómo usa su magia
 * @desc En dorado, debajo de sus teclas: %1 cómo los usa, %2 cuántas veces de cada 100 que podría (PERPLO F7 → Compañeros, o los parámetros).
 * @default Los usa: %1, %2 de cada 100 veces que podría.
 *
 * @param TextoUsoAzar
 * @parent GrupoTacticas
 * @text Texto: Uso al azar
 * @desc Cómo usa su magia: uno cualquiera de los que puede lanzar.
 * @default al azar
 *
 * @param TextoUsoTurnos
 * @parent GrupoTacticas
 * @text Texto: Uso por turnos
 * @desc Cómo usa su magia: una tecla y luego la otra.
 * @default por turnos
 *
 * @param TextoUsoPrimero
 * @parent GrupoTacticas
 * @text Texto: Uso la primera antes
 * @desc Cómo usa su magia: la primera tecla, y la segunda si la primera no puede.
 * @default la primera tecla antes
 *
 * @param TextoUsoAhorra
 * @parent GrupoTacticas
 * @text Texto: Uso ahorrando
 * @desc Cómo usa su magia: solo mientras le queda la mitad o más.
 * @default ahorrando magia
 *
 * @param TextoRetirado
 * @parent GrupoTacticas
 * @text Texto: Marca de retirado
 * @desc Sobre la tarjeta de un retirado en Formación (en mayúsculas), que se ve más oscura.
 * @default Retirado
 *
 * @param TextoDefensivo
 * @parent GrupoTacticas
 * @text Texto: Defensivo
 * @desc Una opción es «Nombre: lo que hace»: el nombre sale en la fila y lo demás debajo.
 * @default Defensivo: no se aleja del líder y para a cualquier enemigo que se le acerque.
 *
 * @param TextoAgresivo
 * @parent GrupoTacticas
 * @text Texto: Agresivo
 * @desc Una opción es «Nombre: lo que hace»: el nombre sale en la fila y lo demás debajo.
 * @default Agresivo: va por los enemigos que pelean cerca del líder.
 *
 * @param TextoNoPelear
 * @parent GrupoTacticas
 * @text Texto: No pelear
 * @desc Una opción es «Nombre: lo que hace»: el nombre sale en la fila y lo demás debajo.
 * @default No pelear: no golpea ni lanza hechizos de ataque; solo se aparta de los golpes.
 *
 * @param TextoCerca
 * @parent GrupoTacticas
 * @text Texto: Cerca
 * @desc Una opción es «Nombre: lo que hace»: el nombre sale en la fila y lo demás debajo.
 * @default Cerca: camina pegado al líder.
 *
 * @param TextoMedia
 * @parent GrupoTacticas
 * @text Texto: Media
 * @desc Una opción es «Nombre: lo que hace»: el nombre sale en la fila y lo demás debajo.
 * @default Media: a su distancia de siempre.
 *
 * @param TextoLejos
 * @parent GrupoTacticas
 * @text Texto: Lejos
 * @desc Una opción es «Nombre: lo que hace»: el nombre sale en la fila y lo demás debajo.
 * @default Lejos: le deja espacio.
 *
 * @param TextoRetirarse
 * @parent GrupoTacticas
 * @text Texto: Retirarse
 * @desc Una opción es «Nombre: lo que hace»: el nombre sale en la fila y lo demás debajo.
 * @default Retirarse: deja de golpear y se pone detrás del líder.
 *
 * @param TextoObjeto
 * @parent GrupoTacticas
 * @text Texto: Usar un objeto
 * @desc Una opción es «Nombre: lo que hace»: el nombre sale en la fila y lo demás debajo.
 * @default Usar un objeto: se toma algo de la bolsa que cure.
 *
 * @param TextoSeguir
 * @parent GrupoTacticas
 * @text Texto: Seguir
 * @desc Una opción es «Nombre: lo que hace»: el nombre sale en la fila y lo demás debajo.
 * @default Seguir: pelea hasta el final.
 *
 * @param TextoGrupo
 * @parent GrupoTacticas
 * @text Texto: Grupo
 * @desc Una opción es «Nombre: lo que hace»: el nombre sale en la fila y lo demás debajo.
 * @default Grupo: andan juntos alrededor del líder.
 *
 * @param TextoFila
 * @parent GrupoTacticas
 * @text Texto: Fila
 * @desc Una opción es «Nombre: lo que hace»: el nombre sale en la fila y lo demás debajo.
 * @default Fila: uno detrás de otro, por donde él pasó.
 *
 * @param TextoHayObjetos
 * @parent GrupoTacticas
 * @text Texto: Lo que hay en la bolsa
 * @desc %1: los objetos que curan y cuántos hay.
 * @default En la bolsa: %1.
 *
 * @param TextoSinObjetos
 * @parent GrupoTacticas
 * @text Texto: Nada en la bolsa
 * @desc Una opción es «Nombre: lo que hace»: el nombre sale en la fila y lo demás debajo.
 * @default No hay nada que cure en la bolsa: se retira.
 *
 * @param TextoTodos
 * @parent GrupoTacticas
 * @text Texto: La formación es de todos
 * @desc Lo que dice la ficha bajo la formación.
 * @default Para todo el grupo
 *
 * @param TextoCambiar
 * @parent GrupoTacticas
 * @text Texto: Tecla: cambiar
 * @desc Lo que dice J, al pie: la orden o la tecla pasa a la siguiente (← y → también).
 * @default Cambiar
 *
 * @param TextoCerrar
 * @parent GrupoTacticas
 * @text Texto: Tecla: cerrar
 * @desc Lo que dice K, al pie: cierra la ficha.
 * @default Cerrar
 *
 * @param GrupoPrueba
 * @text ════════ PRUEBA ════════
 * @desc Lo que solo existe al probar el juego.
 * @default
 *
 * @param TeclaPanel
 * @parent GrupoPrueba
 * @text Tecla del panel
 * @type number
 * @min 8
 * @max 255
 * @desc El código de la tecla que enseña y esconde el panel de los compañeros (solo en prueba). 121: F10.
 * @default 121
 *
 */

// ---- needs.js
// DOMINA_COMPANIONS needs PERPLO_CORE (its module registry), which goes before it in the Plugin Manager: without it, a clear message
// instead of «PERPLO is not defined». SAOR DOMINA (0.92.0 or more) is asked for at boot (src/boot.js).
if (typeof window !== 'undefined' && typeof Game_Map !== 'undefined' && !(window.PERPLO && PERPLO.Core && PERPLO.Core.define)) {
    throw new Error('DOMINA_COMPANIONS: falta PERPLO_CORE (tiene que estar encendido y antes en el Gestor de plugins).');
}

// ---- core/brain.js
// The life of a companion, as numbers (no MV here, so every rule is tested in Node). One tick: where the leader is and goes,
// where the others stand → where it wants to be, how fast it walks there, and where it looks. The game (mv/followers) finds the
// way (dc/path), moves its body by DOMINA's rules (walls, holes, solid events) and draws it.
//   They walk with him as people do, with no places round him (0.4.0; the user, 12-12-2026: «más natural, como si fuera verdaderamente
// un compañero». Until 0.3.0 each one kept a place on a fan round his back, and they all hurried to make it again):
//   - walking, each one comes along the way he went (his trail), at its own distance (one nearer, another farther: its rank in
//     the group and its own liking) and a little to its own side, a side that wanders slowly; it sets off only once he has gone
//     farther than it likes. One he walks toward steps aside, lets him by and comes after;
//   - standing, near enough is near enough: it stops wherever it is once it is within its distance of him, and moves again only
//     if he goes away or someone stays on top of it (then a short step apart). Turning on the spot moves nobody;
//   - standing, it lives: it looks where he looks, glances aside, takes a step now and then, watches an enemy that comes near.
//   It runs only with a reason: he runs, or he walks away from it far behind, or it is very far from him (DOMINA's stamina too:
// tired, it walks).
PERPLO.Core.define('dc/brain', [], function () {
    const DEFAULTS = {
        formation: 'group', // 'group': together round him; 'line': in single file on his trail
        gapPx: 44,          // how near him they like to be
        spacingPx: 30,      // the room each keeps from the others and from him
        runFromPx: 110,     // farther than this from where it goes, it runs
        arrivePx: 5,        // close enough: it is there
        lagMin: 4, lagMax: 14, // its reaction, in ticks (each one its own, between the two)
        restless: 0.5       // 0..1: how much it moves about by itself, standing
    };
    const FACING = { down: [0, 1], left: [-1, 0], right: [1, 0], up: [0, -1] };
    const hyp = Math.hypot, gap = (a, b) => hyp(a.x - b.x, a.y - b.y);
    const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a <= -Math.PI) a += 2 * Math.PI; return a; };

    // A small random sequence of its own (xorshift), from a seed: the same seed, the same life (tests, replays).
    function rng(seed) {
        let s = (Math.imul(seed | 0, 2654435761) ^ 0x9e3779b9) >>> 0 || 1;
        return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
    }

    // Its character, from its actor's id: how late it reacts, how near him it likes to be, how far off his back, its pace (a
    // hair faster or slower than the leader's) and how restless it is standing.
    function personality(seed, opts) {
        const o = Object.assign({}, DEFAULTS, opts), r = rng(seed);
        return {
            lag: Math.round(o.lagMin + r() * Math.max(0, o.lagMax - o.lagMin)),
            near: 0.95 + r() * 0.3, aside: (r() - 0.5) * 0.4,
            pace: 0.97 + r() * 0.06,
            restless: Math.min(1, Math.max(0, o.restless * (0.6 + r() * 0.8))),
            react: r(), // how slow it is to see a blow coming (dc/fight)
            rand: r
        };
    }

    // In single file: the point of his trail (crumbs, the newest last, then his feet) that far behind him along the way he walked.
    function trailPoint(crumbs, feet, distance) {
        let left = distance, from = feet;
        for (let i = crumbs.length - 1; i >= 0; i--) {
            const c = crumbs[i], d = gap(from, c);
            if (d >= left) { const k = left / d; return { x: from.x + (c.x - from.x) * k, y: from.y + (c.y - from.y) * k }; }
            left -= d; from = c;
        }
        return { x: from.x, y: from.y }; // a trail shorter than that: its oldest point
    }

    // Where a velocity looks: the stronger axis, and only when it is clearly stronger (no flicker between two facings on a
    // diagonal); still or nearly still, the facing it had.
    function facingOf(vx, vy, current) {
        const ax = Math.abs(vx), ay = Math.abs(vy);
        if (ax < 0.15 && ay < 0.15) return current;
        const h = vx < 0 ? 'left' : 'right', v = vy < 0 ? 'up' : 'down';
        if (current === h || current === v) return ax > ay * 1.6 ? h : ay > ax * 1.6 ? v : current; // it already looks one of the two ways it goes
        return ax >= ay ? h : v;
    }

    // The way he goes, turned little by little toward the way he moves this tick (right round too, when he turns back). h: {x, y}, a unit vector.
    function turned(h, dx, dy) {
        const a = Math.atan2(h.y, h.x), to = a + wrap(Math.atan2(dy, dx) - a) * 0.22;
        return { x: Math.cos(to), y: Math.sin(to) };
    }

    function create(seed, x, y, opts) {
        return { seed, me: personality(seed, opts), x, y, vx: 0, vy: 0, mode: 'idle', facing: 'down', run: false, speed: 0, went: 0, anim: 0, idle: 0,
            hurry: false, look: null, nextGlance: 90, nextStep: 300, stuck: 0, fade: 1,
            side: null, off: 0, ring: null, spot: null, crowded: 0, lat: 0, latTo: 0, nextLat: 0 };
    }

    // ---- where it wants to be ----
    // How far behind him on his trail it likes to walk, and to stand: by its rank in the group (0: the nearest) and its own liking.
    const distanceOf = (b, rank, o) => o.gapPx * (0.8 + 0.42 * rank) * b.me.near;

    // Where they first appear round him (a new map, coming back): who goes on which side of his back, for the whole group, so
    // nobody is on anybody: each one's `off` (radians from straight behind him).
    const OFFS = [[], [0.35], [-0.6, 0.6], [-0.95, 0, 0.95]];
    function spread(list, L) {
        const behind = Math.atan2(-L.hy, -L.hx), offs = OFFS[list.length] || list.map((b, i) => (i / (list.length - 1) - 0.5) * 2);
        const at = list.map(b => ({ b, a: wrap(Math.atan2(b.y - L.y, b.x - L.x) - behind) })).sort((p, q) => p.a - q.a || p.b.seed - q.b.seed);
        at.forEach((p, i) => { p.b.off = offs[i] + p.b.me.aside; });
    }

    // A free spot round him at that distance and on that side, or as near it as there is: {x, y}, or null. apart: not on anybody.
    // The one it had is kept for a while, so it does not jump about beside a wall.
    const AROUND = [0, 0.35, -0.35, 0.7, -0.7, 1.1, -1.1, 1.6, -1.6], RINGS = [1, 0.75, 1.35];
    function ringSpot(b, L, r, side, inp, o, apart) {
        const fits = (a, k) => {
            const p = { x: L.x + Math.cos(side + a) * r * k, y: L.y + Math.sin(side + a) * r * k };
            return inp.free(p.x, p.y) && (!apart || inp.others.every(q => gap(p, q) >= o.spacingPx * 0.9)) ? p : null;
        };
        if (b.ring && --b.ring.left > 0) { const p = fits(b.ring.a, b.ring.k); if (p) return p; }
        for (const k of RINGS) for (const a of AROUND) { const p = fits(a, k); if (p) { b.ring = { a, k, left: a || k !== 1 ? 20 : 0 }; return p; } }
        b.ring = null;
        return null;
    }

    // inp: {leader: {x, y, hx, hy (a unit vector: the way he goes), moving, since (ticks he has been walking)}, others: [{x, y}] (the
    // rest of the group, not him), trail: {x, y} (its point of his trail: distanceOf behind him, or its place in single file), rank
    // (0: the nearest of the group), free(x, y)}.
    // → {x, y, stop, pace} where it goes now (stop: how near is enough; pace: a place that goes along with him), or null: it stays.
    // Sets b.mode: idle, walk or aside.
    function follow(b, inp, opts) {
        const o = Object.assign({}, DEFAULTS, opts), L = inp.leader, rx = b.x - L.x, ry = b.y - L.y, d = hyp(rx, ry) || 0.01;
        if (o.formation === 'line') {
            const left = gap(b, inp.trail);
            if (b.mode === 'idle' ? left > (L.moving ? 12 : 26) : left > o.arrivePx || L.moving) b.mode = 'walk'; else b.mode = 'idle';
            return b.mode === 'idle' ? null : { x: inp.trail.x, y: inp.trail.y, stop: o.arrivePx, pace: L.moving };
        }
        const r = distanceOf(b, inp.rank || 0, o), side = Math.atan2(ry, rx);
        b.side = side;
        if (L.moving) {
            b.spot = null;
            if ((rx * L.hx + ry * L.hy) / d > 0.3 && d < r * 1.6) { // he comes its way: aside, and he goes by
                const px = -L.hy, py = L.hx, lat = rx * px + ry * py, to = Math.abs(lat) < 1 ? (b.seed % 2 ? 1 : -1) : Math.sign(lat), room = o.spacingPx - Math.abs(lat);
                const p = { x: b.x + px * to * room, y: b.y + py * to * room, stop: 2 };
                b.mode = 'aside';
                return room > 2 && inp.free(p.x, p.y) ? p : null;
            }
            if (b.mode === 'idle' && (L.since <= b.me.lag || d < r * 1.25)) return null; // not yet: it has not noticed (a tap of the stick), or he is not far enough
            b.mode = 'walk';
            // its side of his trail: a few px, now this way now that, changing slowly (its rank says which way it leans)
            if (--b.nextLat <= 0) { const rnd = b.me.rand; b.nextLat = 240 + Math.floor(rnd() * 300); b.latTo = ((inp.rank || 0) % 2 ? -1 : 1) * Math.sign(b.me.aside || 1) * (4 + rnd() * 14); }
            b.lat += Math.max(-0.08, Math.min(0.08, b.latTo - b.lat));
            const t = inp.trail, p = { x: t.x - L.hy * b.lat, y: t.y + L.hx * b.lat };
            const to = inp.free(p.x, p.y) ? p : inp.free(t.x, t.y) ? { x: t.x, y: t.y } : { x: L.x, y: L.y, stop: r };
            return Object.assign(to, { stop: to.stop || o.arrivePx, pace: !to.stop });
        }
        // he stands: it goes on until it is within its distance of him (from wherever it comes), and there it stays
        if (b.mode !== 'idle') {
            const s = b.spot;
            if (s && gap(b, s) > o.arrivePx && --s.left > 0) return { x: s.x, y: s.y, stop: o.arrivePx };
            if (!s && d > r * 1.1) return { x: L.x, y: L.y, stop: r };
            b.mode = 'idle'; b.spot = null;
            return null;
        }
        if (d > r * 1.8) { b.mode = 'walk'; return null; }
        // someone (or he) on top of it for a while: a short step apart, away from them; nowhere free, it stays and does not insist
        const near = inp.others.concat([L]).filter(q => gap(b, q) < o.spacingPx * 0.6);
        b.crowded = near.length || b.crowded < 0 ? b.crowded + 1 : 0;
        if (b.crowded > 12 + b.me.lag) {
            b.crowded = -240;
            let ax = 0, ay = 0;
            near.forEach(q => { const k = gap(b, q); if (k > 0.01) { ax += (b.x - q.x) / k; ay += (b.y - q.y) / k; } });
            if (hyp(ax, ay) < 0.01) { const a = (b.seed % 8) * Math.PI / 4; ax = Math.cos(a); ay = Math.sin(a); } // right on top of each other: each its own way
            const m = hyp(ax, ay), step = o.spacingPx * 0.8, p = { x: b.x + ax / m * step, y: b.y + ay / m * step };
            if (inp.free(p.x, p.y)) { b.spot = Object.assign(p, { left: 90 }); b.mode = 'walk'; return null; }
        }
        // a step of its own, now and then
        if (--b.nextStep <= 0) {
            const rand = b.me.rand;
            b.nextStep = 360 + Math.floor(rand() * 500);
            if (rand() < b.me.restless * 0.6) {
                const a = rand() * Math.PI * 2, p = { x: b.x + Math.cos(a) * 13, y: b.y + Math.sin(a) * 11 };
                if (gap(p, L) > o.spacingPx && gap(p, L) < r * 1.5 && inp.free(p.x, p.y) && inp.others.every(q => gap(p, q) >= o.spacingPx)) { b.spot = Object.assign(p, { left: 60 }); b.mode = 'walk'; }
            }
        }
        return null;
    }

    // ---- its body ----
    // The room it wants from those near it as it walks: a push away from each one closer than its room, stronger the closer.
    function separation(b, bodies) {
        let sx = 0, sy = 0;
        for (const o of bodies) {
            const dx = b.x - o.x, dy = b.y - o.y, d = hyp(dx, dy), room = o.room;
            if (d >= room) continue;
            if (d < 0.01) { const a = (b.seed % 8) * Math.PI / 4; sx += Math.cos(a) * room * 0.5; sy += Math.sin(a) * room * 0.5; continue; } // on top of each other: apart, each its own way
            const k = (room - d) / room;
            sx += dx / d * k * room * 0.5; sy += dy / d * k * room * 0.5;
        }
        return { x: sx, y: sy };
    }

    // One tick of its body. inp: {goal: {x, y, stop, pace, through (it goes on from there)} or null, leader: {x, y, vx, vy (how he moved this
    // tick), moving, running, speed, facing}, bodies: [{x, y, room}] (the others and him), speeds: {walk, run}, order: {run, face}
    // (fighting) or null, foe and look: {x, y} or null (something to watch), follow: false when it stands (celebrating, gathered),
    // tired: no stamina to run}.
    // Sets b.vx, b.vy (px this tick), b.run, b.facing; the game moves the body and calls moved().
    function step(b, inp, opts) {
        const o = Object.assign({}, DEFAULTS, opts), me = b.me, L = inp.leader, S = inp.speeds, G = inp.follow === false ? null : inp.goal, order = inp.order;
        const gx = G ? G.x - b.x : 0, gy = G ? G.y - b.y : 0, dist = hyp(gx, gy);
        let tx = 0, ty = 0, run = false;
        if (G && (G.pace || dist > (G.stop || 0))) {
            const far = b.hurry ? o.runFromPx * 0.45 : o.runFromPx; // (once running, until well near)
            run = !inp.tired && (order ? order.run : (L.running && dist > o.gapPx * 0.5) || (L.moving && dist > far) || dist > (b.hurry ? far : far * 2.5));
            const top = (run ? S.run : S.walk * (L.moving && dist > 16 ? 1.2 : 1)) * me.pace; // (a brisker walk while it is behind)
            if (G.pace && !run && dist < 48) {
                // beside him as he walks: his own step, and a little toward its place (the same pace: no trembling against him)
                tx = (L.vx || 0) + gx * 0.12; ty = (L.vy || 0) + gy * 0.12;
                const m = hyp(tx, ty), cap = Math.max(top, L.speed + 0.6);
                if (m > cap) { tx *= cap / m; ty *= cap / m; }
            } else {
                const want = dist < 0.01 ? 0 : G.through ? top : Math.min(top, Math.max(0.5, (dist - (G.stop || 0)) * 0.2)); // easing in as it arrives (not at a corner of its way)
                if (want) { tx = gx / dist * want; ty = gy / dist * want; }
            }
            const sep = separation(b, inp.bodies || []), crowd = hyp(sep.x, sep.y);
            if (crowd > 0.3) { const k = Math.min(1, S.walk / crowd) * 0.35; tx += sep.x * k; ty += sep.y * k; }
        }
        b.hurry = run;
        // it speeds up and slows down over a few ticks (never at once), faster when it runs
        const acc = run ? 0.5 : 0.32, ddx = tx - b.vx, ddy = ty - b.vy, dd = hyp(ddx, ddy);
        if (dd > acc) { b.vx += ddx / dd * acc; b.vy += ddy / dd * acc; } else { b.vx = tx; b.vy = ty; }
        if (hyp(b.vx, b.vy) < 0.05) { b.vx = 0; b.vy = 0; }
        b.speed = hyp(b.vx, b.vy);
        b.run = b.speed > S.walk * 1.35; // faster than a brisk walk, it is drawn running
        // where it looks
        if (order && order.face) { b.facing = order.face; b.look = null; }
        else if (b.speed > 0.2) {
            b.facing = L.moving && !order && dist < 24 ? L.facing : facingOf(b.vx, b.vy, b.facing); // beside him, his way; else where it goes
            b.look = null;
        } else lookAround(b, inp);
        b.anim += b.speed > 0.05 ? (b.run ? 1 : Math.min(1.2, b.speed / Math.max(0.1, S.walk))) : 0;
        b.idle = b.speed > 0.05 ? 0 : b.idle + 1;
        return b;
    }

    // Standing: what it watches. An enemy near comes first; then whoever an event is about, or what stops it (inp.look); then, from
    // time to time and by its own restlessness, a glance aside; else where the leader looks (or at him, when far).
    function lookAround(b, inp) {
        const me = b.me, L = inp.leader, r = me.rand, toward = p => facingOf(p.x - b.x, p.y - b.y, b.facing);
        if (inp.foe) { b.facing = toward(inp.foe); b.look = null; return; }
        if (inp.look) { b.facing = toward(inp.look); b.look = null; return; }
        if (b.look && --b.look.left > 0) { b.facing = b.look.facing; return; }
        b.look = null;
        const base = gap(L, b) > 90 ? toward(L) : L.facing;
        if (b.idle > me.lag) b.facing = base; // a moment after he stops, it looks his way
        if (--b.nextGlance > 0) return;
        b.nextGlance = 120 + Math.floor(r() * 220);
        if (r() >= me.restless * 0.9) return; // (0: never; it only looks his way)
        const side = base === 'down' || base === 'up' ? (r() < 0.5 ? 'left' : 'right') : (r() < 0.5 ? 'up' : 'down');
        b.look = { facing: side, left: 30 + Math.floor(r() * 60) };
        b.facing = side;
    }

    // After the body moved (DOMINA's mover): where it is now, and whether it is getting anywhere.
    function moved(b, x, y, wanted) {
        b.went = hyp(x - b.x, y - b.y);
        b.x = x; b.y = y;
        if (wanted > 0.4 && b.went < wanted * 0.3) b.stuck++;
        else if (b.stuck > 0) b.stuck = Math.max(0, b.stuck - 2);
    }

    // Whole pixels between it and the leader on the screen (k: screen px per map px): walking beside him at his pace, each
    // would cross a pixel on a different tick and it would tremble against him. How far to slide it (map px, under half a
    // screen pixel per axis) so the gap is whole.
    function pixelLock(rel, k) {
        const s = rel * k, d = (Math.round(s) - s) / k;
        return Math.abs(d) < 0.5 / k + 1e-9 ? d : 0;
    }

    // The one taking the leader's place walks to it (Tab): from where it stood to his feet, at a run, in at most maxTicks.
    // {dx, dy}: how far from his feet it is drawn at tick t (0..ticks); null when it is there.
    function walkIn(from, to, speeds, maxTicks) {
        const dx = from.x - to.x, dy = from.y - to.y, d = hyp(dx, dy);
        const pace = Math.max(speeds.run * 1.15, d / Math.max(1, maxTicks));
        const ticks = Math.max(1, Math.ceil(d / pace));
        return { dx, dy, ticks, t: 0, running: pace > speeds.walk * 1.4, facing: facingOf(-dx, -dy, 'down') };
    }
    function walkOffset(w) {
        if (!w || w.t >= w.ticks) return null;
        const k = 1 - w.t / w.ticks;
        return { dx: Math.round(w.dx * k), dy: Math.round(w.dy * k) };
    }

    return { DEFAULTS, FACING, rng, personality, trailPoint, facingOf, create, spread, ringSpot, distanceOf, turned, follow, separation, step, moved, pixelLock, walkIn, walkOffset };
});

// ---- core/choose.js
// Who leads, chosen with Tab, as numbers (no MV here). A tap gives the place to the next one, as always. Held, the party opens in a
// wheel round the leader: a direction picks one, letting Tab go gives it the place, and letting it go with nobody picked (or going
// back) leaves everything as it was. One who has fallen is there, but cannot be picked.
PERPLO.Core.define('dc/choose', [], function () {
    const HOLD = 14; // ticks of Tab held until the wheel opens: less is a tap
    const SIDES = [[], ['up'], ['left', 'right'], ['left', 'up', 'right']]; // where each of the others goes, in the party's order
    const create = () => ({ t: 0, open: false, pick: 0 });
    const sideOf = (others, i) => (SIDES[Math.min(3, others.length)] || [])[i] || null;

    // One frame. inp: {down (Tab still held), dir: 'up' | 'down' | 'left' | 'right' | null, back, others: [{id, can}]}.
    // → null, 'open', 'pick' (another one, or nobody: down is to stay), 'no' (that one cannot), 'close', or {lead: actor id; 0: the next one}.
    function step(w, inp) {
        if (!w.open) {
            if (!inp.down) return { lead: 0 };
            if (++w.t < HOLD) return null;
            w.open = true;
            w.dir = inp.dir; // a direction already held as it opens (he was walking) picks nobody: only one pressed in it does
            return 'open';
        }
        if (inp.back) return 'close';
        if (!inp.down) return w.pick ? { lead: w.pick } : 'close';
        const dir = inp.dir !== w.dir ? inp.dir : null; // (as it is pressed, not while it is held)
        w.dir = inp.dir;
        if (!dir) return null;
        const to = dir === 'down' ? { id: 0, can: true } : inp.others.find((o, i) => sideOf(inp.others, i) === dir);
        if (!to || to.id === w.pick) return null;
        if (!to.can) return 'no';
        w.pick = to.id;
        return 'pick';
    }
    return { HOLD, create, sideOf, step };
});

// ---- core/fight.js
// How a companion fights, as numbers (no MV here). It joins a fight that is on near the leader, goes for the nearest enemy nobody
// else is busy with, stands on one of its four sides, strikes, steps back, and comes again: each blow from another distance (always
// from the tip of a long sword, what has a shorter reach could never touch it). It gets out of the way of the blows it sees coming
// in time (not all of them) and of the spells and the bombs, and nearly beaten it keeps behind the leader. While its blows do not
// stop the enemy it holds them and its ground: each one would push it out of reach of its own blow, and it would never land one.
// It moves as the leader does (0.4.0; the user, 12-12-2026: they shot off at the enemy): a moment to see the enemy, then it walks to it
// and runs only from far; out of a blow it rolls with its own dodge move («Esquiva»: Rodar, Dash...) when there is room, rather than
// running aside. DOMINA does the rest: the blow, its boxes, its push and what they take from its life.
PERPLO.Core.define('dc/fight', ['dc/brain'], function (Brain) {
    const DEFAULTS = {
        who: 'awake',     // 'awake': those already fighting (they have seen someone, or are hurt); 'all': any near; 'none': it does not fight
        leashPx: 220,     // it fights what is this near the leader, and goes back to him when he is farther
        weakAt: 0.25,     // with this much of its life or less it only keeps away
        restMin: 28, restMax: 60, // ticks between its blows
        sees: 0.6,        // how many of the blows aimed at it it sees coming
        reactMin: 7, reactMax: 20, // and the ticks it takes to see one
        runPx: 160,       // farther than this from where it strikes from, it runs to it; nearer, it walks
        rolls: 0.7,       // how many of the blows it gets out of it rolls out of (when its dodge move fits there)
        rollRest: 70,     // the fewest ticks between two rolls
        backPx: 26,       // how far back it steps between two blows (0.5.0: its prudence, dc/persona)
        closeMin: 0, closeMax: 1, // how deep into the enemy its next blow goes, 0..1, drawn between the two (its aggression)
        keepPx: 60        // how much nearer another enemy has to be before it leaves its own (its patience)
    };
    const CROWD = 2; // how many of them go for the same enemy: the rest stay by the leader, so it has room to fight back
    const FACINGS = ['right', 'left', 'down', 'up'];
    const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const at = (r, p) => ({ x: p.x + r.x, y: p.y + r.y, w: r.w, h: r.h });
    // how far two boxes are into each other (under 0: apart)
    const deep = (a, b) => Math.min(Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));

    // Why it does what it does (0.5.0: the panel of test play and PERPLO F7's preview), and since when: kept only when it changes.
    const said = (f, r, t) => { if (f.reason !== r) { f.reason = r; f.reasonAt = t; } };
    const REASONS = Object.freeze({
        dodge: 'se aparta de un golpe', roll: 'rueda fuera de un golpe', none: 'su orden es no pelear', leash: 'está demasiado lejos del líder',
        quiet: 'nadie pelea cerca del líder', weak: 'poca vida: detrás del líder', noReach: 'no tiene con qué golpear', crowd: 'ya van dos por cada enemigo',
        noSide: 'no tiene dónde ponerse', notice: 'acaba de verlo', strike: 'golpea', hold: 'aguanta: sus golpes no lo mueven', rest: 'descansa entre golpes',
        approach: 'va hacia el enemigo', wait: 'espera su golpe'
    });
    const create = () => ({ id: null, side: null, next: 0, back: 0, seen: 0, sees: true, away: 0, close: 0.5, why: null, notice: 0, rollAt: -999, reason: null, reasonAt: 0 });

    // How far the tip of its blow goes into the enemy: 8 px, up to 30 more as close goes to 1, and always 5 px between the two bodies.
    const TIP = 8, CLOSER = 30;
    function into(reach, body, facing, close) {
        const r = reach[facing], room = facing === 'right' ? r.x + r.w - (body.x + body.w) : facing === 'left' ? body.x - r.x : facing === 'down' ? r.y + r.h - (body.y + body.h) : body.y - r.y;
        return Math.max(2, Math.min(TIP + CLOSER * close, room - 5));
    }
    // Where to stand to strike that box facing that way, its own body clear of it (touching an enemy hurts). extra: that much farther.
    function stand(box, reach, body, facing, extra, close) {
        const r = reach[facing], cx = box.x + box.w / 2, cy = box.y + box.h / 2, e = extra || 0, n = into(reach, body, facing, close || 0);
        if (facing === 'right') return { x: box.x + n - (r.x + r.w) - e, y: cy - (r.y + r.h / 2) };
        if (facing === 'left') return { x: box.x + box.w - n - r.x + e, y: cy - (r.y + r.h / 2) };
        if (facing === 'down') return { x: cx - (r.x + r.w / 2), y: box.y + n - (r.y + r.h) - e };
        return { x: cx - (r.x + r.w / 2), y: box.y + box.h - n - r.y + e };
    }
    // Whether its blow that way goes into the box at least that far.
    function lands(blow, box, facing, n) {
        const w = Math.min(blow.x + blow.w, box.x + box.w) - Math.max(blow.x, box.x), h = Math.min(blow.y + blow.h, box.y + box.h) - Math.max(blow.y, box.y);
        return facing === 'right' || facing === 'left' ? w >= Math.min(n, box.w) && h >= 2 : h >= Math.min(n, box.h) && w >= 2;
    }

    // ---- what is about to hit it ----
    // A danger is a box on the map. One that flies at it has a `way` ({dx, dy: a unit vector, ahead: px it has left}): then what counts
    // is the line it follows. Where its body is from that line, and how far from it is clear; null if it never gets to it.
    function line(b, t) {
        const w = t.way, rx = b.x + b.w / 2 - t.x - t.w / 2, ry = b.y + b.h / 2 - t.y - t.h / 2, ax = Math.abs(w.dx), ay = Math.abs(w.dy);
        const along = rx * w.dx + ry * w.dy, len = (ax * (b.w + t.w) + ay * (b.h + t.h)) / 2;
        return along < -len || along > w.ahead + len ? null : { side: ry * w.dx - rx * w.dy, need: (ax * (b.h + t.h) + ay * (b.w + t.w)) / 2 };
    }
    function touches(b, t) {
        if (!t.way) return deep(b, t) > -4;
        const l = line(b, t);
        return !!l && Math.abs(l.side) < l.need + 4;
    }
    const FAR = 90, FAR_SLOW = 260; // the farthest it goes to get out of a blow, and of what gives it time (a bomb's fuse)
    const ROUND = [0, 1, 2, 3, 4, 5, 6, 7].map(i => [Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4)]);
    // The shortest way out of a danger for its body, where there is ground to step on and (of all of them) nothing else is about to hit;
    // null if there is none.
    function wayOut(me, body, t, free, all) {
        const b = at(body, me), m = 6, spot = (x, y) => ({ x: me.x + x, y: me.y + y, n: Math.hypot(x, y) }), far = t.slow ? FAR_SLOW : FAR;
        const good = p => p.n < far && free(p.x, p.y) && !(all || []).some(q => q !== t && touches(at(body, p), q));
        let ways;
        if (t.way) { // across its line, to the side it is on already if it can
            const l = line(b, t) || { side: 0, need: 0 }, s = l.side < 0 ? -1 : 1, near = l.need + m - Math.abs(l.side), over = l.need + m + Math.abs(l.side);
            ways = [spot(-t.way.dy * s * near, t.way.dx * s * near), spot(t.way.dy * s * over, -t.way.dx * s * over)];
        } else ways = [spot(t.x - (b.x + b.w) - m, 0), spot(t.x + t.w - b.x + m, 0), spot(0, t.y - (b.y + b.h) - m), spot(0, t.y + t.h - b.y + m)].sort((p, q) => p.n - q.n);
        const out = ways.find(good);
        if (out || !t.slow) return out || null;
        for (let r = 48; r < far; r += 48) for (const [x, y] of ROUND) { const p = spot(x * r, y * r); if (good(p) && !touches(at(body, p), t)) return p; } // (walls on its four sides: any way)
        return null;
    }
    // How much of that step it may take without walking into what it has seen and is out of: {x, y}.
    function careful(f, me, body, dx, dy, threats, t) {
        const now = at(body, me), seen = threats.filter(q => (q.slow || f.away > t) && !touches(now, q));
        const into = (x, y) => { const b = at(body, { x: me.x + x, y: me.y + y }); return seen.some(q => touches(b, q)); };
        return !seen.length || !into(dx, dy) ? { x: dx, y: dy } : !into(dx, 0) ? { x: dx, y: 0 } : !into(0, dy) ? { x: 0, y: dy } : { x: 0, y: 0 };
    }

    // The way it rolls out of a danger toward `out` (where it is clear), if its dodge move (px: how far it carries it) fits there: a
    // facing, or null.
    function rollTo(me, body, out, px, free, all) {
        const f = Brain.facingOf((out.x - me.x) * 2, (out.y - me.y) * 2, null), v = f && Brain.FACING[f];
        if (!v) return null;
        for (let s = 12; s <= px; s += 12) if (!free(me.x + v[0] * s, me.y + v[1] * s)) return null; // (a wall or a pit on its way)
        const end = { x: me.x + v[0] * px, y: me.y + v[1] * px };
        return (all || []).some(q => touches(at(body, end), q)) ? null : f;
    }

    // One tick. inp: {t, me: {x, y}, life: 0..1, leader: {x, y}, body: its hurtbox from its feet, reach: {down, left, right, up} what its
    // next blow covers from its feet (null: nothing to strike with), foes: [{id, x, y, box, awake, steady}], threats: [box, with `way` or `slow`], others: [its
    // companions' own `f`], free(x, y), rollPx: how far its dodge move carries it (0: none)}. react: 0..1, how slow it is to see a blow coming.
    // → null: no fight (it follows), or {goal: {x, y, stop} or null, run, face: facing or null, strike: facing or null, roll: facing or null, why}.
    function think(f, inp, opts, rand, react) {
        const o = Object.assign({}, DEFAULTS, opts), me = inp.me, L = inp.leader;
        const because = r => said(f, r, inp.t), quit = r => { f.id = null; f.side = null; f.why = null; said(f, r, inp.t); return null; };
        // a blow about to land on it: out of its way, once it has seen it
        const body = at(inp.body, me), danger = inp.threats.find(t => touches(body, t));
        f.seen = danger ? f.seen + 1 : 0;
        if (f.seen === 1) f.sees = rand() < o.sees;
        if (danger && (f.sees || danger.slow) && f.seen > o.reactMin + (o.reactMax - o.reactMin) * react) {
            const out = wayOut(me, inp.body, danger, inp.free, inp.threats);
            if (out) {
                f.why = 'dodge'; f.away = inp.t + 30;
                const roll = inp.rollPx > 0 && inp.t - f.rollAt >= o.rollRest && f.seen <= o.reactMax + 4 && rand() < o.rolls ? rollTo(me, inp.body, out, inp.rollPx, inp.free, inp.threats) : null;
                if (roll) f.rollAt = inp.t;
                because(roll ? 'roll' : 'dodge');
                return { goal: { x: out.x, y: out.y, stop: 2 }, run: true, face: null, strike: null, roll, why: 'dodge' };
            }
        }
        if (o.who === 'none') return quit('none');
        if (gap(me, L) > o.leashPx * 1.4) return quit('leash');
        // only what he can see (seen: false, a wall between them; 0.6.1): one behind a wall is near him on the map, not on foot, and it went
        // the long way round to it, away from him (the user, 14-12-2026: «salen corriendo en vez de ir con el líder»)
        const near = inp.foes.filter(e => e.seen !== false && gap(e, L) <= o.leashPx && (o.who === 'all' || e.awake || e.id === f.id));
        if (!near.length) return quit('quiet');
        if (inp.life <= o.weakAt) { // nearly beaten: behind him, away from the nearest
            const e = near.reduce((a, b) => (gap(a, me) <= gap(b, me) ? a : b)), d = gap(e, L) || 1;
            quit('weak');
            if (gap(e, me) > 150) return null;
            f.why = 'weak';
            const p = { x: L.x + (L.x - e.x) / d * 64, y: L.y + (L.y - e.y) / d * 64, stop: 8 };
            return { goal: inp.free(p.x, p.y) ? p : null, run: gap(p, me) > o.runPx * 0.5, face: null, strike: null, roll: null, why: 'weak' };
        }
        if (!inp.reach) return quit('noReach');
        // whom: the nearest, but rather one the others leave alone; it keeps the one it has unless another is far better
        const on = e => inp.others.filter(q => q.id === e.id).length;
        const worth = e => gap(e, me) + on(e) * 70 + gap(e, L) * 0.3 - (e.id === f.id ? o.keepPx : 0);
        const open = near.filter(e => on(e) < CROWD);
        if (!open.length) return quit('crowd');
        const foe = open.reduce((a, b) => (worth(a) <= worth(b) ? a : b));
        if (foe.id !== f.id) {
            if (f.id === null) f.notice = inp.t + 8 + Math.floor(react * 22); // a moment to see it, before it sets off
            f.id = foe.id; f.side = null; f.next = Math.max(f.next, inp.t + 4 + Math.floor(rand() * 10));
        }
        f.why = 'fight';
        const resting = inp.t < f.back, spot = s => stand(foe.box, inp.reach, inp.body, s, resting ? o.backPx : 0, f.close);
        // from which side: the nearest it can stand on, rather not one of the others'; the one it has, while it can
        if (!f.side || !inp.reach[f.side] || (inp.t % 12 === 0 && !inp.free(spot(f.side).x, spot(f.side).y))) {
            const held = inp.others.filter(q => q.id === foe.id).map(q => q.side);
            const ways = FACINGS.filter(s => inp.reach[s]).map(s => { const p = spot(s); return { s, n: gap(p, me) + (held.indexOf(s) >= 0 ? 120 : 0) + (inp.free(p.x, p.y) ? 0 : 1000) }; }).sort((a, b) => a.n - b.n);
            f.side = ways.length && ways[0].n < 1000 ? ways[0].s : null;
        }
        if (!f.side) return quit('noSide'); // nowhere to stand: it goes on with him
        const look = Brain.facingOf((foe.x - me.x) * 2, (foe.y - me.y) * 2, null);
        if (inp.t < f.notice) { because('notice'); return { goal: null, run: false, face: look, strike: null, roll: null, why: 'fight' }; } // (it has seen it, and where it will go)
        // close enough to strike, from its side or wherever it looks at it from
        const hits = s => !!s && !!inp.reach[s] && lands(at(inp.reach[s], me), foe.box, s, into(inp.reach, inp.body, s, f.close) - 4);
        const strike = !resting && !foe.steady && inp.t >= f.next ? (hits(f.side) ? f.side : hits(look) ? look : null) : null;
        const there = spot(f.side), hold = foe.steady && gap(me, foe) <= gap(there, foe) + 4;
        const goal = hold ? { x: me.x, y: me.y, stop: 3 } : Object.assign(there, { stop: resting ? 8 : 3 }), left = gap(goal, me);
        because(strike ? 'strike' : hold ? 'hold' : resting ? 'rest' : left > 6 ? 'approach' : 'wait');
        return { goal, run: left > o.runPx, face: strike || (left < 40 ? f.side : null), strike, roll: null, why: 'fight' };
    }
    // It struck: a rest, a step back, and again.
    function struck(f, t, opts, rand) {
        const o = Object.assign({}, DEFAULTS, opts);
        f.next = t + Math.round(o.restMin + rand() * (o.restMax - o.restMin));
        f.back = t + Math.round((f.next - t) * 0.6);
        f.close = o.closeMin + rand() * (o.closeMax - o.closeMin); // the next one, from another distance
    }

    return { DEFAULTS, REASONS, TIP, CLOSER, create, stand, wayOut, careful, think, struck };
});

// ---- core/params.js
// The Plugin Manager's parameters, read once (src/header.js says what each one is). Without RPG Maker (the tests), the defaults.
PERPLO.Core.define('dc/params', [], function () {
    const raw = (typeof PluginManager !== 'undefined' && PluginManager.parameters('DOMINA_COMPANIONS')) || {};
    const has = k => raw[k] !== undefined && raw[k] !== '';
    const num = (k, d) => (has(k) && isFinite(Number(raw[k])) ? Number(raw[k]) : d);
    const bool = (k, d) => (has(k) ? String(raw[k]) === 'true' : d);
    const lagMin = num('ReaccionMin', 4);
    // The words of the orders (Enter → Formación → a companion): [parameter, default]. A choice is «Name: what it does».
    const TEXTS = {
        field: ['TextoCampo', 'En el campo'], attitude: ['TextoActitud', 'Estilo de combate'], distance: ['TextoDistancia', 'Distancia'], low: ['TextoPocaVida', 'Con poca vida'], formation: ['TextoFormacion', 'Formación'],
        spells: ['TextoHechizos', 'Hechizos'], // (0.11.0) the tab of its spell keys
        noSpellsAbout: ['TextoSinHechizosAyuda', 'No ha aprendido ningún hechizo que pueda lanzar en el mapa.'],
        spellCost: ['TextoHechizoCoste', 'Cuesta %1.'], key: ['TextoTecla', 'Tecla %1'], emptyKey: ['TextoTeclaVacia', 'Vacía'],
        emptyKeyAbout: ['TextoTeclaVaciaAyuda', 'Nada en esta tecla. Con ← y → (o J) pones uno de los hechizos que ha aprendido.'],
        spellAbout: ['TextoHechizoAyuda', 'Lo lanza a los enemigos al pelear.'], use: ['TextoUso', 'Los usa: %1, %2 de cada 100 veces que podría.'],
        random: ['TextoUsoAzar', 'al azar'], turns: ['TextoUsoTurnos', 'por turnos'], first: ['TextoUsoPrimero', 'la primera tecla antes'], save: ['TextoUsoAhorra', 'ahorrando magia'],
        deploy: ['TextoDesplegar', 'Desplegar: va con el grupo por el mapa y pelea.'],
        retire: ['TextoRetirar', 'Retirar: se queda fuera; no sale en el mapa ni pelea, ni entra con Tab.'],
        retiredTag: ['TextoRetirado', 'Retirado'],
        defensive: ['TextoDefensivo', 'Defensivo: no se aleja del líder y para a cualquier enemigo que se le acerque.'],
        aggressive: ['TextoAgresivo', 'Agresivo: va por los enemigos que pelean cerca del líder.'],
        none: ['TextoNoPelear', 'No pelear: no golpea ni lanza hechizos de ataque; solo se aparta de los golpes.'],
        near: ['TextoCerca', 'Cerca: camina pegado al líder.'],
        mid: ['TextoMedia', 'Media: a su distancia de siempre.'],
        far: ['TextoLejos', 'Lejos: le deja espacio.'],
        retreat: ['TextoRetirarse', 'Retirarse: deja de golpear y se pone detrás del líder.'],
        item: ['TextoObjeto', 'Usar un objeto: se toma algo de la bolsa que cure.'],
        fight: ['TextoSeguir', 'Seguir: pelea hasta el final.'],
        group: ['TextoGrupo', 'Grupo: andan juntos alrededor del líder.'],
        line: ['TextoFila', 'Fila: uno detrás de otro, por donde él pasó.'],
        bag: ['TextoHayObjetos', 'En la bolsa: %1.'],
        noBag: ['TextoSinObjetos', 'No hay nada que cure en la bolsa: se retira.'],
        party: ['TextoTodos', 'Para todo el grupo'],
        next: ['TextoCambiar', 'Cambiar'], close: ['TextoCerrar', 'Cerrar']
    };
    return Object.freeze({
        show: bool('Mostrar', true),
        formation: raw.Formacion === 'line' ? 'line' : 'group',
        gapPx: num('Distancia', 44),
        spacingPx: num('Separacion', 30),
        lagMin, lagMax: Math.max(lagMin, num('ReaccionMax', 14)),
        runFromPx: num('CorrerDesde', 110),
        restless: Math.min(100, Math.max(0, num('Inquietud', 50))) / 100,
        reappearTiles: num('Reaparecer', 12),
        walkIn: bool('Entrar', true),
        walkInTicks: Math.max(1, num('EntrarTicks', 20)),
        wheel: bool('Rueda', true),
        wheelStops: bool('RuedaPausa', true),
        leaving: raw.AlSalir === 'none' || raw.AlSalir === 'gesture' ? 'none' : 'phrase', // (until 0.4.0 also «both» and «gesture»: the gesture is gone)
        sayTicks: Math.max(0, num('FraseCada', 8)) * 60,
        fightPx: num('AlcancePelea', 220),
        restTicks: Math.max(10, num('Ritmo', 70)),
        spellRestTicks: Math.round(Math.max(0, num('PausaHechizos', 3)) * 60), // (0.10.0) between two attack spells of one of them
        spellUse: ['random', 'turns', 'first', 'save'].indexOf(raw.UsoHechizos) >= 0 ? raw.UsoHechizos : 'random', // (0.11.0) dc/spells
        spellOften: Math.min(100, Math.max(0, num('VecesHechizos', 60))),
        sees: Math.min(100, Math.max(0, num('Esquivan', 60))) / 100,
        weakAt: Math.min(100, Math.max(0, num('PocaVida', 25))) / 100,
        riseTicks: Math.max(0, num('Levantarse', 0)) * 60,
        riseLife: Math.min(100, Math.max(1, num('LevantarseVida', 25))) / 100,
        panelKey: num('TeclaPanel', 121), // the key of the panel of test play (0.5.0; 121: F10)
        tactics: Object.freeze({
            attitude: raw.TacticaActitud || 'aggressive', // (dc/tactics turns the words of 0.9.0 into the new ones, and an unknown one into its default)
            distance: ['near', 'mid', 'far'].indexOf(raw.TacticaDistancia) >= 0 ? raw.TacticaDistancia : 'mid',
            low: ['retreat', 'item', 'fight'].indexOf(raw.TacticaPocaVida) >= 0 ? raw.TacticaPocaVida : 'retreat'
        }),
        title: has('TituloOrdenes') ? String(raw.TituloOrdenes) : 'Órdenes', // (until 0.4.0 «MenuCompaneros», the command of the pause)
        texts: Object.freeze(Object.keys(TEXTS).reduce((o, k) => { o[k] = has(TEXTS[k][0]) ? String(raw[TEXTS[k][0]]) : TEXTS[k][1]; return o; }, {})),
        iconsOver: ['change', 'always', 'never'].indexOf(raw.IconosEncima) >= 0 ? raw.IconosEncima : 'never',
        icons: Object.freeze({ follow: num('IconoSigue', 48), fight: num('IconoPelea', 49), dodge: num('IconoEsquiva', 50), weak: num('IconoPocaVida', 51), down: num('IconoCaido', 52), stop: num('IconoObstaculo', 53), rise: num('IconoLevanta', 54) })
    });
});

// ---- core/path.js
// The way round what is in the middle (walls, holes, crates, enemies), as numbers: no MV here. A point is free or not (the game
// asks DOMINA: the whole body of the one who walks fits there), and the way is looked for on a grid of half tiles.
PERPLO.Core.define('dc/path', [], function () {
    const CELL = 24;    // half a tile
    const LOW = 1;      // the feet's row: a pixel over the line between two rows, where a body as tall as a tile fits in a corridor
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const STEPS = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];

    // The cells still to look at, the most promising first (a binary heap).
    function push(heap, n) {
        let i = heap.push(n) - 1;
        while (i > 0) { const p = (i - 1) >> 1; if (heap[p].f <= heap[i].f) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; }
    }
    function pop(heap) {
        const top = heap[0], last = heap.pop();
        if (!heap.length) return top;
        heap[0] = last;
        for (let i = 0; ;) {
            const l = 2 * i + 1, r = l + 1;
            let m = i;
            if (l < heap.length && heap[l].f < heap[m].f) m = l;
            if (r < heap.length && heap[r].f < heap[m].f) m = r;
            if (m === i) return top;
            [heap[m], heap[i]] = [heap[i], heap[m]]; i = m;
        }
    }

    // From one point to another: {points: [{x, y}...], reached}. Not reached (no way, or not within `max` cells looked at): the way
    // to the nearest it can get. near: how close to the goal counts as there.
    // dear(x, y): a cell it may walk but would rather not (0.9.0: by the edge of a pit): it costs DEAR times as much, so the way goes
    // round by others when there are, and by those only where there are not (a bridge, a passage beside the pit): one search all the same.
    const DEAR = 4;
    function find(from, goal, free, near, max, dear) {
        const key = (i, j) => i * 100003 + j, at = (i, j) => ({ x: i * CELL, y: j * CELL - LOW }), known = new Map(), price = new Map();
        const open = (i, j) => { const k = key(i, j); let v = known.get(k); if (v === undefined) { const p = at(i, j); known.set(k, v = !!free(p.x, p.y)); } return v; };
        const times = (i, j) => { if (!dear) return 1; const k = key(i, j); let v = price.get(k); if (v === undefined) { const p = at(i, j); price.set(k, v = dear(p.x, p.y) ? DEAR : 1); } return v; };
        const left = p => { const dx = Math.abs(p.x - goal.x), dy = Math.abs(p.y - goal.y); return Math.max(dx, dy) + 0.414 * Math.min(dx, dy); };
        const heap = [], cost = new Map(), came = new Map(), done = new Set(), there = Math.max(near || 0, CELL * 0.75);
        const i0 = Math.floor(from.x / CELL), j0 = Math.floor((from.y + LOW) / CELL);
        for (const i of [i0, i0 + 1]) for (const j of [j0, j0 + 1]) if (open(i, j) && straight(from, at(i, j), free)) { const p = at(i, j), k = key(i, j), c = dist(from, p); cost.set(k, c); push(heap, { i, j, k, f: c + left(p) }); }
        let best = null, bestLeft = left(from) - 4, end = null, looked = 0;
        while (heap.length && looked < (max || 600)) {
            const c = pop(heap);
            if (done.has(c.k)) continue;
            done.add(c.k); looked++;
            const p = at(c.i, c.j), l = left(p);
            if (l < bestLeft) { bestLeft = l; best = c; }
            if (dist(p, goal) <= there) { end = c; break; }
            for (const [di, dj, w] of STEPS) {
                const i = c.i + di, j = c.j + dj, k = key(i, j);
                if (done.has(k) || !open(i, j) || (di && dj && !(open(i, c.j) && open(c.i, j)))) continue; // (never across a corner)
                const n = cost.get(c.k) + w * CELL * times(i, j);
                if (cost.has(k) && cost.get(k) <= n) continue;
                cost.set(k, n); came.set(k, c);
                push(heap, { i, j, k, f: n + left(at(i, j)) });
            }
        }
        const points = [];
        for (let c = end || best; c; c = came.get(c.k)) points.unshift(at(c.i, c.j));
        return { points, reached: !!end };
    }

    // Whether the body fits all along the straight line between two points.
    function straight(a, b, free) {
        const n = Math.ceil(dist(a, b) / 6);
        for (let i = 1; i <= n; i++) if (!free(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n)) return false;
        return true;
    }

    // ---- the walker's way, kept from tick to tick ----
    const create = () => ({ clear: true, checkAt: 0, points: null, i: 0, whole: true, goal: null, end: null, madeAt: -999, force: 0 });
    // Where to walk now to end at the goal ({x, y, stop}). env: {free(x, y), budget() (one search a tick for the whole group), and
    // roomy(x, y) if it may: free and away from what it would rather not walk by (0.9.0: the edge of a pit)}. With roomy the way goes
    // away from it where it can (find, «dear»), and a straight stretch may run by it only when one of its ends is there already (a
    // bridge, the leader at the very edge).
    // → {to: {x, y, stop, through} or null (it stands), state}: 'clear' straight on; 'way' round something; 'edge': as near as it
    // can get, and there is no way on.
    function steer(nav, from, goal, env, t) {
        const moved = !nav.goal || dist(nav.goal, goal) > CELL, roomy = env.roomy;
        const by = (a, b) => (!roomy || !roomy(a.x, a.y) || !roomy(b.x, b.y) ? env.free : roomy); // what a straight stretch from a to b may cross
        if (t >= nav.checkAt || t < nav.checkAt - 60 || (moved && nav.clear)) { // (asked every few ticks, not every one)
            nav.checkAt = t + 5;
            nav.goal = { x: goal.x, y: goal.y };
            nav.clear = t >= nav.force && (dist(from, goal) <= (goal.stop || 0) || straight(from, goal, by(from, goal)));
            if (nav.clear) nav.points = null;
            else if (!nav.points || t - nav.madeAt > 45 || dist(nav.end, goal) > CELL * 1.5) {
                if (env.budget()) {
                    const r = find(from, goal, env.free, goal.stop, 0, roomy && ((x, y) => !roomy(x, y)));
                    Object.assign(nav, { points: r.points, i: 0, whole: r.reached, madeAt: t, end: nav.goal });
                } else nav.checkAt = t + 1; // (another one's search this tick: it asks again the next; until 0.5.3, 5 ticks later)
            }
            // the farthest of its way it can go straight to
            if (nav.points) for (let i = Math.min(nav.points.length - 1, nav.i + 12); i > nav.i; i--) if (straight(from, nav.points[i], by(from, nav.points[i]))) { nav.i = i; break; }
        }
        if (nav.clear) return { to: goal, state: 'clear' };
        if (!nav.points) return { to: null, state: 'way' }; // (its turn to look for one comes in a tick or two)
        // on to the next one: from near it if the body fits from there, else from the very point (in a passage as wide as the body two
        // pixels aside are a wall)
        let near = false;
        while (nav.i < nav.points.length) {
            const d = dist(from, nav.points[nav.i]), next = nav.points[nav.i + 1];
            near = d < 4 && !!next && !straight(from, next, by(from, next));
            if (d >= (near ? 0.8 : 4)) break;
            nav.i++;
        }
        const p = nav.points[nav.i];
        if (p) return { to: { x: p.x, y: p.y, stop: 0.4, through: !near && nav.i < nav.points.length - 1 }, state: 'way' };
        return nav.whole ? { to: goal, state: 'clear' } : { to: null, state: 'edge' };
    }
    // Pushing against something all the same: the straight line does not count for a moment, and the way is looked for again.
    function insist(nav, t) { nav.force = t + 40; nav.checkAt = t; nav.points = null; }
    // A passage just as tall as the body (or as wide): it fits there only with its feet on the very row of its way (the upper passage
    // of map 29's pit: 95, not 95.004), and walking it ends a hair off that row (easing in, coming at a slant); there it pushed
    // against the wall for good (D-181, 0.5.1). Stopped on one axis (blocked: {x, y}, as DOMINA's mover says): where to put its feet,
    // on the row (or the column) of the next points of its way, when that is under a pixel away and the body fits there; else null.
    function align(nav, from, blocked, free) {
        if (!nav.points) return null;
        for (const p of [nav.points[nav.i], nav.points[nav.i + 1]]) {
            if (!p) continue;
            const x = blocked.y && Math.abs(p.x - from.x) < 1 ? p.x : from.x, y = blocked.x && Math.abs(p.y - from.y) < 1 ? p.y : from.y;
            if ((x !== from.x || y !== from.y) && free(x, y)) return { x, y };
        }
        return null;
    }

    // A search that found nothing, not made again every tick while nothing has changed (D-182, 0.5.2: each one waiting at the edge
    // of a pit looked for a way by the water 60 times a second, and three of them took most of each frame). memo: {} of its own.
    // again: whether to look now (the first time; a second after the last miss; at once if the goal moved more than a cell).
    const RETRY = 60;
    const again = (memo, t, goal) => !memo.goal || t >= memo.at || dist(goal, memo.goal) > CELL;
    function missed(memo, t, goal) { memo.at = t + RETRY; memo.goal = { x: goal.x, y: goal.y }; }

    return { CELL, RETRY, find, straight, create, steer, insist, align, again, missed };
});

// ---- core/persona.js
// The character of each companion (0.5.0), as numbers (no MV here): data/saor_domina/companions.json, by its actor's id. PERPLO F7
// writes it (section «Compañeros»); RPG Maker never does. Each trait goes from 0 to 100. 50, or nothing, is the companion as its
// own seed makes it (as until 0.4.1: each one a little different from the others); toward 100 or toward 0, each number the trait
// moves goes from that own value to an end, and never past it. Its orders (Enter → Formación) go on top and always win: a prudent
// one told «Seguir» still fights to the end.
//   { "version": 1, "actors": { "2": {
//       "traits": { "attention": 70, "prudence": 80, "aggression": 25, "patience": 50, "loyalty": 60, "pace": 50, "restless": 30 },
//       "orders": { "attitude": "defensive", "distance": "near", "low": "item" },   its first orders (else its note's)
//       "phrases": { "leaving": [ { "face": "Actor1", "faceIndex": 0, "position": 2, "text": "Todo tuyo." } ] },
//       "magic": { "use": "turns", "often": 70, "keys": ["fireball", null] } } } }
//   phrases (0.6.0): what it says, on the strip of talk over the map (its face, abajo / in the middle / arriba, one or two lines with
//   the game's codes; PERPLO F7 edits them on that strip). leaving: as it gives the leader's place to another. With none
//   here, those of its note (<Companion Al salir: …>).
//   magic (0.11.0): how it uses the spells on its keys (dc/spells): use, one of USES (else the parameter «Cómo usan los hechizos»);
//   often, 0..100, how many of the times it could cast one it does (else «Cuántas veces lanzan»); keys, the SAOR DOMINA spell on each
//   of its spell keys at first (Y, I...: the leader's, in their order; null: empty), until the player chooses them in its sheet.
//   attention   how soon it sees the leader set off, and a blow coming
//   prudence    with how much life it keeps away, how many of the blows it sees it gets out of, how far back it steps between its own
//   aggression  how long it rests between blows, and how deep into the enemy it strikes
//   patience    how long it keeps to its enemy when another one comes nearer
//   loyalty     how far from the leader it goes to fight
//   pace        how brisk it walks
//   restless    how much it moves about by itself, standing
PERPLO.Core.define('dc/persona', ['dc/tactics', 'dc/params', 'dc/brain', 'dc/fight'], function (Tactics, P, Brain, Fight) {
    const FILE = 'data/saor_domina/companions.json', VERSION = 1, NEUTRAL = 50;
    // dc/brain's and dc/fight's options as the game makes them from its parameters, before any character or order (PERPLO F7 shows
    // its numbers from these too)
    const WALK = Object.freeze({ formation: P.formation, gapPx: P.gapPx, spacingPx: P.spacingPx, runFromPx: P.runFromPx, lagMin: P.lagMin, lagMax: P.lagMax, restless: P.restless });
    const FIGHT = Object.freeze(Object.assign({}, Fight.DEFAULTS, { leashPx: P.fightPx, sees: P.sees, weakAt: P.weakAt, restMin: P.restTicks * 0.65, restMax: P.restTicks * 1.35 }));
    const BRAIN = Object.freeze(Object.assign({}, Brain.DEFAULTS, WALK));
    const TRAITS = Object.freeze(['attention', 'prudence', 'aggression', 'patience', 'loyalty', 'pace', 'restless']);
    const MOMENTS = Object.freeze({ leaving: 'Al dejar el mando' }); // (0.6.0) when it speaks: its phrases for each
    const MAX_PHRASES = 20;
    // (0.11.0) How it uses the spells on its keys: at random among those ready; each key in turn; the first key before the second;
    // only while it has half its magic or more.
    const USES = Object.freeze(['random', 'turns', 'first', 'save']), MAX_KEYS = 4;
    // From its own value q toward hi (at 100) or toward lo (at 0); at 50, q itself.
    const toward = (q, t, lo, hi) => (t === NEUTRAL ? q : t > NEUTRAL ? q + (hi - q) * (t - NEUTRAL) / NEUTRAL : q + (lo - q) * (NEUTRAL - t) / NEUTRAL);
    const valueOf = (traits, k) => (traits && Number.isFinite(traits[k]) ? traits[k] : NEUTRAL);

    // One actor's entry as the game uses it: {traits: every trait (0..100), orders: those there and known, phrases, magic}. What is wrong is said
    // in `errors` and left as the default (a number out of 0..100 is taken to its end).
    function entry(id, raw, errors) {
        const r = raw && typeof raw === 'object' ? raw : {}, t = r.traits && typeof r.traits === 'object' ? r.traits : {}, o = r.orders && typeof r.orders === 'object' ? r.orders : {};
        const traits = {}, orders = {}, who = 'Compañero ' + id + ': ';
        TRAITS.forEach(k => {
            const v = t[k], n = typeof v === 'number' || (typeof v === 'string' && v.trim() !== '') ? Number(v) : NaN;
            if (v === undefined) traits[k] = NEUTRAL;
            else if (!Number.isFinite(n)) { errors.push(who + '«' + k + '» no es un número (' + JSON.stringify(v) + '): se usa ' + NEUTRAL); traits[k] = NEUTRAL; }
            else {
                traits[k] = Math.round(Math.min(100, Math.max(0, n)));
                if (n < 0 || n > 100) errors.push(who + '«' + k + '» ' + n + ' está fuera de 0 a 100: se usa ' + traits[k]);
            }
        });
        Object.keys(t).forEach(k => { if (TRAITS.indexOf(k) < 0) errors.push(who + 'no hay rasgo «' + k + '» (hay ' + TRAITS.join(', ') + ')'); });
        Object.keys(o).forEach(k => {
            if (k === 'magic') return; // (an order until 0.9.0: gone in 0.10.0, nothing to say about it)
            const v = Tactics.KEYS.indexOf(k) >= 0 ? Tactics.valueOf(k, o[k]) : undefined; // (the words of 0.9.0 read as the new ones)
            if (Tactics.KEYS.indexOf(k) < 0) errors.push(who + 'no hay orden «' + k + '» (hay ' + Tactics.KEYS.join(', ') + ')');
            else if (!v) errors.push(who + 'la orden «' + k + '» no puede ser ' + JSON.stringify(o[k]) + ' (' + Tactics.CHOICES[k].join(', ') + ')');
            else orders[k] = v;
        });
        const phrases = {}, f = r.phrases && typeof r.phrases === 'object' && !Array.isArray(r.phrases) ? r.phrases : {};
        Object.keys(f).forEach(k => {
            if (!MOMENTS[k]) { errors.push(who + 'no hay momento «' + k + '» para sus frases (hay ' + Object.keys(MOMENTS).join(', ') + ')'); return; }
            const list = Array.isArray(f[k]) ? f[k] : (errors.push(who + 'sus frases «' + k + '» no son una lista'), []);
            const good = list.map((m, i) => message(m, who + 'frase ' + (i + 1) + ' de «' + k + '»: ', errors)).filter(Boolean);
            if (good.length > MAX_PHRASES) errors.push(who + 'más de ' + MAX_PHRASES + ' frases «' + k + '»: se usan las ' + MAX_PHRASES + ' primeras');
            if (good.length) phrases[k] = good.slice(0, MAX_PHRASES);
        });
        return { traits, orders, phrases, magic: magic(r.magic, who, errors) };
    }
    // (0.11.0) Its «magic»: only what it says and is good ({use, often, keys}).
    function magic(raw, who, errors) {
        const out = {};
        if (raw === undefined || raw === null) return out;
        if (typeof raw !== 'object' || Array.isArray(raw)) { errors.push(who + '«magic» no es un objeto'); return out; }
        if (raw.use !== undefined) { if (USES.indexOf(raw.use) >= 0) out.use = raw.use; else errors.push(who + 'su magia no se puede usar «' + raw.use + '» (' + USES.join(', ') + ')'); }
        if (raw.often !== undefined) {
            const n = Number(raw.often);
            if (!Number.isFinite(n) || typeof raw.often === 'boolean') errors.push(who + '«often» no es un número (' + JSON.stringify(raw.often) + ')');
            else { out.often = Math.round(Math.min(100, Math.max(0, n))); if (n < 0 || n > 100) errors.push(who + '«often» ' + n + ' está fuera de 0 a 100: se usa ' + out.often); }
        }
        if (raw.keys !== undefined) {
            if (!Array.isArray(raw.keys)) errors.push(who + '«keys» no es una lista');
            else {
                out.keys = raw.keys.slice(0, MAX_KEYS).map((k, i) => { if (k === null || (typeof k === 'string' && k.trim())) return k === null ? null : k.trim(); errors.push(who + 'la tecla ' + (i + 1) + ' de su magia no es el nombre de un hechizo: vacía'); return null; });
                if (raw.keys.length > MAX_KEYS) errors.push(who + 'más de ' + MAX_KEYS + ' teclas de magia: se usan las ' + MAX_KEYS + ' primeras');
                if (!out.keys.some(Boolean)) delete out.keys;
            }
        }
        return out;
    }
    // One phrase, for the strip of talk (mv/say): {face, faceIndex 0..7, position 0 arriba / 1 in the middle / 2 abajo, text of one or
    // two lines}, or null (no text: nothing to say). What is wrong is said and left as the default. (Anything else it has, such as the
    // «background» of a «Mostrar texto», is left out.)
    const MAX_LINES = 2;
    function message(raw, who, errors) {
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) { errors.push(who + 'no es un mensaje'); return null; }
        let text = typeof raw.text === 'string' ? raw.text.replace(/\r\n?/g, '\n') : '';
        if (!text.trim()) { errors.push(who + 'no tiene texto'); return null; }
        if (text.split('\n').length > MAX_LINES) { errors.push(who + 'tiene más de ' + MAX_LINES + ' líneas: se usan las ' + MAX_LINES + ' primeras'); text = text.split('\n').slice(0, MAX_LINES).join('\n'); }
        const pick = (k, max, otherwise) => {
            const v = raw[k];
            if (v === undefined) return otherwise;
            if (Number.isInteger(v) && v >= 0 && v <= max) return v;
            errors.push(who + '«' + k + '» ' + JSON.stringify(v) + ' no vale (de 0 a ' + max + '): se usa ' + otherwise);
            return otherwise;
        };
        const face = typeof raw.face === 'string' ? raw.face : '';
        if (raw.face !== undefined && typeof raw.face !== 'string') errors.push(who + '«face» no es el nombre de un archivo de img/faces: sin rostro');
        return { face, faceIndex: face ? pick('faceIndex', 7, 0) : 0, position: pick('position', 2, 2), text };
    }
    // The whole file: {actors: {id: entry}, errors}. No file (null) is no error: every one as its seed makes it.
    function normalize(raw) {
        const errors = [], actors = {};
        if (raw === null || raw === undefined) return { actors, errors };
        if (typeof raw !== 'object' || Array.isArray(raw)) return { actors, errors: [FILE + ' no es un objeto: cada compañero, como su semilla lo hace'] };
        if (raw.version !== undefined && raw.version !== VERSION) errors.push(FILE + ': versión ' + JSON.stringify(raw.version) + ' desconocida (se lee como la ' + VERSION + ')');
        const list = raw.actors && typeof raw.actors === 'object' && !Array.isArray(raw.actors) ? raw.actors : {};
        Object.keys(list).forEach(k => {
            if (!/^\d+$/.test(k) || Number(k) < 1) errors.push(FILE + ': «' + k + '» no es el número de un actor');
            else actors[Number(k)] = entry(Number(k), list[k], errors);
        });
        return { actors, errors };
    }
    // The file as PERPLO F7 writes it, from entries like those of normalize: only what is not the default (an actor with nothing of
    // its own is left out), the actors in order.
    function fileOf(actors) {
        const out = {};
        Object.keys(actors || {}).map(Number).filter(id => id >= 1).sort((a, b) => a - b).forEach(id => {
            const e = actors[id] || {}, traits = {}, orders = {}, phrases = {};
            TRAITS.forEach(k => { const v = valueOf(e.traits, k); if (v !== NEUTRAL) traits[k] = v; });
            Tactics.KEYS.forEach(k => { if (e.orders && Tactics.CHOICES[k].indexOf(e.orders[k]) >= 0) orders[k] = e.orders[k]; });
            Object.keys(MOMENTS).forEach(k => {
                const list = (e.phrases && Array.isArray(e.phrases[k]) ? e.phrases[k] : []).map(m => message(m, '', [])).filter(Boolean).slice(0, MAX_PHRASES);
                if (list.length) phrases[k] = list;
            });
            const one = {}, m = magic(e.magic, '', []);
            if (Object.keys(traits).length) one.traits = traits;
            if (Object.keys(orders).length) one.orders = orders;
            if (Object.keys(phrases).length) one.phrases = phrases;
            if (Object.keys(m).length) one.magic = m;
            if (Object.keys(one).length) out[id] = one;
        });
        return { version: VERSION, actors: out };
    }

    // Its character (dc/brain's personality(), from its seed) with these traits: its numbers moved, and its own rand (the same
    // sequence: nothing more is drawn). o: dc/brain's options (lagMin, lagMax; the game's by default).
    function mind(me, traits, o) {
        o = o || BRAIN;
        const a = valueOf(traits, 'attention');
        return Object.assign({}, me, {
            lag: Math.round(toward(me.lag, a, o.lagMax, o.lagMin)),
            react: toward(me.react, a, 1, 0),
            pace: toward(me.pace, valueOf(traits, 'pace'), 0.9, 1.1),
            restless: toward(me.restless, valueOf(traits, 'restless'), 0, 1)
        });
    }
    // dc/fight's options for one with these traits, from the game's (FIGHT: all of them, its DEFAULTS too). Its orders go on top
    // after (dc/tactics), so what they say always wins.
    function fight(base, traits) {
        const p = valueOf(traits, 'prudence'), g = valueOf(traits, 'aggression'), b = base || FIGHT;
        return Object.assign({}, b, {
            weakAt: toward(b.weakAt, p, b.weakAt * 0.4, Math.min(0.6, b.weakAt + 0.25)),
            sees: toward(b.sees, p, b.sees * 0.5, b.sees + (1 - b.sees) * 0.6),
            backPx: toward(b.backPx, p, b.backPx * 0.4, b.backPx * 1.7),
            restMin: toward(b.restMin, g, b.restMin * 1.6, b.restMin * 0.55),
            restMax: toward(b.restMax, g, b.restMax * 1.6, b.restMax * 0.55),
            closeMin: toward(b.closeMin, g, b.closeMin, Math.max(b.closeMin, 0.65)),
            closeMax: toward(b.closeMax, g, Math.min(b.closeMax, 0.35), b.closeMax),
            keepPx: toward(b.keepPx, valueOf(traits, 'patience'), b.keepPx * 0.2, b.keepPx * 2.5),
            leashPx: toward(b.leashPx, valueOf(traits, 'loyalty'), b.leashPx * 1.45, b.leashPx * 0.65)
        });
    }
    return { FILE, VERSION, NEUTRAL, TRAITS, MOMENTS, MAX_PHRASES, MAX_LINES, USES, MAX_KEYS, WALK, FIGHT, BRAIN, toward, normalize, fileOf, message: (raw, errors) => message(raw, '', errors || []), mind, fight };
});

// ---- core/tactics.js
// The tactics of each one of the party (phase 4; its sheet in Enter → Formación), as numbers (no MV here). Three choices per actor, kept
// in its save (mv/orders): its style in a fight, how near the leader it walks and what it does nearly beaten.
// Here: the choices, their order (the menu goes round them) and what they change in dc/fight and dc/brain.
//   attitude  (0.10.0, the user, 15-12-2026: «DEFENSIVO, AGRESIVO, NO PELEAR») defensive: whatever comes near the leader, awake or not,
//             and it does not go far from him · aggressive: what is fighting near him, as far as it must go (the «free» of before:
//             one that has seen nobody is left alone) · none: it does not fight (it still gets out of blows). Until 0.9.0 also «free» (those already fighting near him) and «leader» (only what he hit): a save or a
//             note with them reads as aggressive; «guard» is the defensive of before
//   distance  near / mid / far: its distance to him, walking and standing
//   low       retreat: behind him (until 0.3.0, always) · item: a potion of the bag, then on · fight: it goes on
// Until 0.9.0 also «magic» (heal / never): 0.10.0 takes it away (a spell does what it does: dc/spells says which of its own it uses).
PERPLO.Core.define('dc/tactics', [], function () {
    const CHOICES = Object.freeze({
        attitude: ['defensive', 'aggressive', 'none'],
        distance: ['near', 'mid', 'far'],
        low: ['retreat', 'item', 'fight']
    });
    const KEYS = Object.keys(CHOICES);
    const DEFAULTS = Object.freeze({ attitude: 'aggressive', distance: 'mid', low: 'retreat' });
    const OLD = Object.freeze({ attitude: { free: 'aggressive', leader: 'aggressive', guard: 'defensive' } }); // (the words of 0.9.0 and before)
    const GAP = { near: 0.75, mid: 1, far: 1.45 };
    const GUARD_PX = 120; // defending him: what comes this near him, and no farther from him

    // One value of a choice as it is now (an old one turned into its new name), or undefined.
    const valueOf = (key, v) => { const now = OLD[key] && OLD[key][v] || v; return CHOICES[key].indexOf(now) >= 0 ? now : undefined; };
    // A whole set of tactics from what was saved (anything missing or unknown: the default given).
    function clean(saved, defaults) {
        const out = {};
        KEYS.forEach(k => { out[k] = valueOf(k, saved && saved[k]) || valueOf(k, defaults && defaults[k]) || DEFAULTS[k]; });
        return out;
    }
    // The next (dir 1) or the one before (-1) of that choice, round.
    function cycle(t, key, dir) {
        const list = CHOICES[key], i = list.indexOf(t[key]);
        return Object.assign({}, t, { [key]: list[(i + (dir < 0 ? list.length - 1 : 1)) % list.length] });
    }
    // The options of dc/fight and dc/brain for one with these tactics: {fight, walk}.
    function apply(t, fight, walk) {
        const f = Object.assign({}, fight), b = Object.assign({}, walk);
        b.gapPx = walk.gapPx * GAP[t.distance];
        if (t.attitude === 'none') f.who = 'none';
        else if (t.attitude === 'defensive') { f.leashPx = Math.min(fight.leashPx, GUARD_PX); f.who = 'all'; }
        if (t.low === 'fight') f.weakAt = 0;
        return { fight: f, walk: b };
    }
    return { CHOICES, KEYS, DEFAULTS, OLD, GUARD_PX, valueOf, clean, cycle, apply };
});

// ---- mv/care.js
// The potions and the healing magic of the companions (tactics «usar un objeto» and «curar»): the items and skills of the database
// that heal one of the party (or all of it, or the user), used as MV's menu uses them: the skill paid or the item spent, its effects
// (Game_Action) and its animation on whoever is healed. The special objects of SAOR DOMINA (a flask to fill...) are not theirs to use.
PERPLO.Core.define('dc/care', [], function () {
    const FRIENDS = [7, 8, 11]; // one ally, all of them, the user
    const heals = item => !!item && FRIENDS.indexOf(item.scope) >= 0 && (item.damage.type === 3 || item.effects.some(e => e.code === 11 && (e.value1 > 0 || e.value2 > 0)));
    const special = item => { const api = SAOR.DOMINA.API; return !!(api.toolOf && api.toolOf(item)); };
    // How much life it gives to that one (as the database says, before its variance).
    function amount(user, item, target) {
        const a = new Game_Action(user);
        a.setItemObject(item);
        let v = item.damage.type === 3 ? Math.abs(a.evalDamageFormula(target)) : 0;
        item.effects.forEach(e => { if (e.code === 11) v += target.mhp * e.value1 + e.value2; });
        return v;
    }
    const inBag = () => $gameParty.items().filter(i => heals(i) && !special(i));
    // The potion of the bag that best brings it up to `to` of its life: the least that is enough, or the most there is. null: none.
    function potion(user, to) {
        const need = user.mhp * to - user.hp;
        const list = inBag().filter(i => user.canUse(i) && i.scope !== 8).map(i => ({ i, v: amount(user, i, user) })).sort((a, b) => a.v - b.v);
        const enough = list.find(p => p.v >= need);
        return enough ? enough.i : list.length ? list[list.length - 1].i : null;
    }
    const known = user => user.skills().filter(heals);
    // The healing skill it would use on that one, to bring it up to `to` of its life: the cheapest it can pay that is enough (0.5.0;
    // until then the cheapest, enough or not), or the one that gives the most. null: none.
    function spell(user, target, to) {
        const need = target.mhp * to - target.hp, cost = s => user.skillMpCost(s) + user.skillTpCost(s);
        const list = known(user).filter(s => user.canUse(s) && (s.scope !== 11 || target === user)).map(s => ({ s, v: amount(user, s, target) }));
        const enough = list.filter(p => p.v >= need).sort((a, b) => cost(a.s) - cost(b.s) || a.v - b.v)[0];
        return enough ? enough.s : list.length ? list.sort((a, b) => b.v - a.v || cost(a.s) - cost(b.s))[0].s : null;
    }
    // Uses it on that one (on all of the party seen, for «all allies»); charOf(actor): its character on the map, or null.
    function use(user, item, target, charOf) {
        const targets = item.scope === 8 ? $gameParty.battleMembers().filter(a => a.isAlive() && charOf(a)) : [target];
        const a = new Game_Action(user);
        a.setItemObject(item);
        user.useItem(item);
        targets.forEach(t => {
            for (let n = 0; n < a.numRepeats(); n++) a.apply(t);
            const ch = charOf(t);
            if (ch && item.animationId > 0) ch.requestAnimation(item.animationId);
        });
        a.applyGlobal();
    }
    return { heals, inBag, potion, known, spell, use };
});

// ---- mv/config.js
// data/saor_domina/companions.json in the game (0.5.0; dc/persona says what is in it): read at the start (desktop: from the
// project's folder; browser: with the database). In test play it is looked at again every second, so what PERPLO F7 saves there
// shows at once in the game that is open, with no need to start it again. Nothing of it goes in the save: the file is the
// developer's, and what the player chose in the menu (its orders) wins over it.
PERPLO.Core.define('dc/config', ['dc/persona'], function (Persona) {
    const winObj = typeof window !== 'undefined' ? window : globalThis;
    const NONE = { traits: null, orders: {}, phrases: {}, magic: {} };
    let actors = {}, errors = [], told = false, revision = 0, stamp = null;
    function take(raw) { const n = Persona.normalize(raw); actors = n.actors; errors = n.errors; told = false; revision++; }
    function failed(text) { actors = {}; errors = [text]; told = false; revision++; }
    const desktop = () => typeof Utils !== 'undefined' && Utils.isNwjs() && typeof require === 'function';
    function fileOnDisk() {
        const path = require('path');
        const base = winObj.PERPLO_PROJECT_ROOT || winObj.SAOR_DOMINA_ROOT || (process.mainModule ? path.dirname(process.mainModule.filename) : process.cwd());
        return path.join(base, Persona.FILE);
    }
    // Reads the file again if it is another (its time or size changed); true when it did.
    function read() {
        const fs = require('fs'), file = fileOnDisk();
        let st = null;
        try { st = fs.statSync(file); } catch (e) { /* no file: every one as its seed makes it */ }
        const now = st ? st.mtimeMs + ':' + st.size : 'none';
        if (now === stamp) return false;
        stamp = now;
        try { take(st ? JSON.parse(fs.readFileSync(file, 'utf8')) : null); } catch (e) { failed(Persona.FILE + ' no se pudo leer: ' + e.message + ' (cada compañero, como su semilla lo hace)'); }
        return true;
    }
    if (desktop()) read();
    else if (typeof DataManager !== 'undefined') {
        const loadDatabase = DataManager.loadDatabase;
        DataManager.loadDatabase = function () {
            loadDatabase.apply(this, arguments);
            const xhr = new XMLHttpRequest();
            xhr.open('GET', Persona.FILE);
            xhr.overrideMimeType('application/json');
            xhr.onload = () => { if (xhr.status < 400) { try { take(JSON.parse(xhr.responseText)); } catch (e) { failed(Persona.FILE + ': ' + e.message); } } };
            xhr.send();
        };
    }
    // What is wrong in it, said once (PERPLO's diagnostics: in test play, the console too).
    function tell() {
        if (told) return;
        told = true;
        errors.forEach(text => { if (winObj.PERPLO && PERPLO.Diagnostics) PERPLO.Diagnostics.warn('COMPANIONS', text); else console.warn('[DOMINA_COMPANIONS] ' + text); });
    }
    // In test play, once a second (from the followers' tick): the file again, if PERPLO F7 saved it; then what is wrong in it, in the
    // same tick (0.5.1: until then the tick after).
    let lastLook = -1;
    function poll(t) {
        if (t - lastLook >= 60 && desktop() && $gameTemp && $gameTemp.isPlaytest()) { lastLook = t; read(); }
        tell();
    }
    const of = id => actors[id] || NONE;
    return {
        traits: id => of(id).traits,
        orders: id => of(id).orders,
        phrases: (id, moment) => (of(id).phrases || {})[moment] || [], // (0.6.0) for the strip of talk: [{face, faceIndex, position, text}]
        magic: id => of(id).magic || {}, // (0.11.0) how it uses its spells: {use, often, keys}, what the file says of it
        revision: () => revision,
        errors: () => errors.slice(),
        poll,
        reload: take // (the file's object, from a test or a tool: until the file on disk changes again)
    };
});

// ---- mv/followers.js
// The party's followers on the map while SAOR DOMINA moves the leader. They are MV's own Game_Follower (so their save, the
// transfers and the event commands Show/Hide and Gather work as always), but each one is moved by its mind (dc/brain: where it
// wants to be; dc/path: the way there; dc/fight: the enemies) with DOMINA's rules for what walks, instead of MV's chain of steps on
// the grid. Nothing of this is saved: each one's mind lives here, by actor id, and is made again after a load or a transfer.
// When DOMINA does not move the leader (no DOMINA profile, a vehicle) or «Mostrar a los compañeros» is off, everything is MV's.
PERPLO.Core.define('dc/followers', ['dc/brain', 'dc/path', 'dc/fight', 'dc/wheel', 'dc/params', 'dc/tactics', 'dc/orders', 'dc/care', 'dc/persona', 'dc/config', 'dc/spells'], function (Brain, Path, Fight, Wheel, P, Tactics, Orders, Care, Persona, Config, Spells) {
    const party = () => SAOR.DOMINA.API.party;
    const OPTS = Persona.WALK, FIGHT = Persona.FIGHT; // (from the parameters: dc/persona, which PERPLO F7 reads too)
    const FACING = { 2: 'down', 4: 'left', 6: 'right', 8: 'up' }, CODE = { down: 2, left: 4, right: 6, up: 8 };
    const BODY = { collider: { x: -10, y: -10, w: 20, h: 10 }, hurtbox: { x: -14, y: -34, w: 28, h: 34 } }; // of one without a DOMINA profile
    const CRUMB_PX = 10, CRUMBS = 96, FOE_PX = 170, LOOK_PX = 240, FADE_TICKS = 14;
    const EDGE_TICKS = 26;    // how long it stands before what stops it, looking for a way, until it hops or swims over
    const LOST_TICKS = 300;   // and until it gives up: it fades away there and comes back near him
    const LEAP_PX = 72;       // the widest it hops over (a ditch, a crack; not a pit: the user, 12-12-2026, a long leap to him looks wrong)
    const BREATH = [30, 80];  // after a fight, the ticks it stands there before it goes back to him (walking: no hurry)
    const RISE_TICKS = 75;    // how long one just brought back is shown as such
    const KEEP_PX = 120;      // (0.10.1) the farthest from him one lands after a sweep, where it stood from him before it
    const MIN_KEEP_PX = 18;   // and the nearest (closer it would be on top of him)
    const DOOR_TICKS = 45;    // the most a door waits for them, on a map that gathers them
    const WADE_TICKS = 420;   // how long it may go by the water or a ladder once it has seen there is no other way
    const HEAL_AT = 0.5, HEAL_PX = 220, HEAL_TO = 0.6; // «curar»: one of the party under half its life, this near (and up to this much of it)
    const CARE_LOOK = 15;     // how often it looks whether to heal or take something (ticks)
    const HEAL_REST = 300, ITEM_REST = 240, CAST_TICKS = 24; // the rest after a spell or a potion, and the moment it stands for it
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

    // runtime only: never in a save
    const S = { map: null, mapId: 0, n: 0, minds: new Map(), moving: new WeakMap(), crumbs: [], heading: { x: 0, y: 1 }, last: null, since: 0,
        arrive: true, gathered: false, feet: new Map(), up: new Set(), down: new Map(), rise: new Map(), walk: null, celebrate: 0, celebrateMax: 0, foes: [], threats: [], searchAt: -1,
        bye: null, says: null, quiet: 0, door: null, sayRand: new Map(), calm: false, sweep: null };

    // (asked many times a frame: worked out once a frame)
    let activeAt = -1, activeIs = false;
    function active() {
        if (activeAt === Graphics.frameCount) return activeIs;
        const api = party(), a = $gameParty.leader();
        activeAt = Graphics.frameCount;
        return (activeIs = !!(P.show && api && a && api.body(a.actorId()) && !$gamePlayer.isInVehicle()));
    }
    const bodyOf = actor => { const b = party().body(actor.actorId()); return b ? { collider: b.collider, hurtbox: b.hurtbox || BODY.hurtbox } : BODY; };
    const lifeOf = actor => actor.hp / Math.max(1, actor.mhp);

    // A new map, or a new game or a load ($gameMap is another): everything starts again.
    function session() {
        if (S.map === $gameMap && S.mapId === $gameMap.mapId()) return;
        Object.assign(S, { map: $gameMap, mapId: $gameMap.mapId(), last: null, since: 0, arrive: true, walk: null, celebrate: 0, gathered: false, bye: null, says: null, door: null });
        S.minds.clear(); S.crumbs.length = 0; S.feet.clear(); S.up.clear(); S.down.clear(); S.rise.clear();
    }
    function reset() { S.map = null; S.walk = null; }

    function mindOf(actor, at) {
        const id = actor.actorId();
        let b = S.minds.get(id);
        if (!b) {
            S.minds.set(id, b = Object.assign(Brain.create(id, at.x, at.y, OPTS), { nav: Path.create(), fight: Fight.create(), medium: null, wadeUntil: 0, wadeMiss: {}, edge: 0, leap: null, way: 'clear', roseAt: -999, status: 'follow', careAt: 0, cast: 0, spellAt: 0 }));
            b.own = b.me; b.rev = -1; // (its seed's character: its traits move it, 0.5.0)
        }
        if (b.rev !== Config.revision()) { // its traits (companions.json), now or again: nobody moves for it
            const traits = Config.traits(id);
            b.me = Persona.mind(b.own, traits); b.fightBase = Persona.fight(FIGHT, traits); b.rev = Config.revision();
        }
        if (dist(b, at) > 0.01) { if (dist(b, at) > 2) { b.vx = 0; b.vy = 0; } b.x = at.x; b.y = at.y; } // moved by something else: a blow, an event, a load
        return b;
    }

    // The leader this tick: where he is, how he moved, which way he goes (smoothed) and for how long.
    function leaderNow(api) {
        const f = api.feetOf($gamePlayer), last = S.last || f, dx = f.x - last.x, dy = f.y - last.y, d = Math.hypot(dx, dy);
        const jump = d > 64 || !S.last; // a transfer, a fall, a pull: not a walk
        S.last = { x: f.x, y: f.y };
        const facing = FACING[$gamePlayer.direction()] || 'down', moving = !jump && d > 0.3;
        if (jump) { const v = Brain.FACING[facing]; S.heading = { x: v[0], y: v[1] }; S.crumbs.length = 0; }
        if (moving) S.heading = Brain.turned(S.heading, dx, dy);
        S.since = moving ? S.since + 1 : 0;
        const c = S.crumbs[S.crumbs.length - 1]; // his trail: they come along it
        if (!c || dist(c, f) >= CRUMB_PX) { S.crumbs.push({ x: f.x, y: f.y }); if (S.crumbs.length > CRUMBS) S.crumbs.shift(); }
        return { x: f.x, y: f.y, vx: moving ? dx : 0, vy: moving ? dy : 0, hx: S.heading.x, hy: S.heading.y, moving, since: S.since, speed: moving ? d : 0,
            running: moving && (api.leaderRunning() || d > api.speeds().walk * 1.2), facing };
    }

    // A free spot near him for one of them, on its side of him; else in front of him (an island, a ledge), else nearer him
    // and beside another; his feet at worst.
    function spotFor(f, b, body, L, others) {
        const api = party(), free = (x, y) => api.free(f, body.collider, x, y) && api.lineClear(L, { x, y }), inp = { free, others };
        const o = Object.assign({}, Brain.DEFAULTS, OPTS), side = b.side === null ? Math.atan2(-L.hy, -L.hx) : b.side;
        b.ring = null;
        return Brain.ringSpot(b, L, OPTS.gapPx, side, inp, o, true) || Brain.ringSpot(b, L, OPTS.gapPx, side + Math.PI, inp, o, true)
            || Brain.ringSpot(b, L, OPTS.gapPx * 0.6, side, inp, o, false) || Brain.ringSpot(b, L, OPTS.gapPx * 0.6, side + Math.PI, inp, o, false) || { x: L.x, y: L.y };
    }
    function place(f, b, p, fade) {
        party().setFeet(f, p.x, p.y);
        Object.assign(b, { x: p.x, y: p.y, vx: 0, vy: 0, mode: 'idle', stuck: 0, edge: 0, leap: null, gone: false, spot: null, ring: null, out: 0, fade, calm: 0, nav: Path.create() });
    }
    const restOf = (ups, f) => ups.filter(o => o !== f).map(o => S.minds.get(o.actor().actorId())).filter(Boolean);

    // Whom an event running is about: the event itself (someone talking), when it is near.
    function eventLook(api, p) {
        if (!$gameMap.isEventRunning()) return null;
        const ev = $gameMap.event($gameMap._interpreter.eventId());
        if (!ev || ev._erased) return null;
        const at = api.feetOf(ev);
        return dist(at, p) < LOOK_PX ? at : null;
    }

    // ---- those who fall ----
    // One beaten here lies where it fell until it is brought back (an item, a skill, an event) and gets up there; too far from him
    // (or in another map) it is not seen, and it comes back near him. With «Se levantan solos» it gets up by itself after a while
    // with no fight near: each one its own while, from when it fell (0.5.0; until then all of them at once), that waits while a
    // fight is on.
    function fallen(list, L) {
        list.forEach(f => {
            const a = f.actor(), id = a && a.actorId();
            if (!a) return;
            const lies = S.down.get(id);
            if (a.isDead() && !lies && S.up.has(id) && S.feet.has(id) && party().body(id)) {
                const at = S.feet.get(id);
                S.down.set(id, { x: at.x, y: at.y, at: S.n, facing: FACING[f.direction()] || 'down' });
                SoundManager.playActorCollapse();
            } else if (lies && a.isAlive()) {
                const b = mindOf(a, lies);
                S.down.delete(id);
                b.roseAt = S.n;
                if (dist(lies, L) <= P.reappearTiles * $gameMap.tileWidth()) place(f, b, lies, 1); else place(f, b, spotFor(f, b, bodyOf(a), L, []), 0);
            } else if (a.isAlive() && !S.up.has(id) && S.up.size) { const b = mindOf(a, L); place(f, b, spotFor(f, b, bodyOf(a), L, []), 0); } // brought back out of sight, or new in the party
            if (lies && dist(lies, L) > P.reappearTiles * $gameMap.tileWidth()) S.down.delete(id);
        });
        if (P.riseTicks <= 0) return;
        const quiet = !S.foes.some(e => e.awake) && !$gameMap.isEventRunning();
        $gameParty.battleMembers().forEach(a => {
            const id = a.actorId();
            if (!a.isDead() || a === $gameParty.leader()) { S.rise.delete(id); return; }
            const n = (S.rise.get(id) || 0) + (quiet ? 1 : 0);
            if (n < P.riseTicks) { S.rise.set(id, n); return; }
            S.rise.delete(id);
            a.removeState(a.deathStateId()); a.setHp(Math.max(1, Math.round(a.mhp * P.riseLife)));
        });
    }

    function update(followers) {
        const api = party(), list = followers._data;
        session();
        S.n++;
        Config.poll(S.n);
        const lead = $gameParty.leader();
        if (S.party !== $gameParty) Object.assign(S, { party: $gameParty, lead }); // (a new game or a loaded one: whoever leads at first keeps his)
        else if (lead !== S.lead) { Spells.handover(S.lead, lead); S.lead = lead; } // (0.11.0) the keys it had
        const L = leaderNow(api), speeds = api.speeds(), calm = $gameMap.isEventRunning() || $gameMessage.isBusy();
        S.calm = calm;
        S.foes = api.fight.foes(L, Math.max(P.fightPx, FOE_PX) + 80);
        S.foes.forEach(e => { e.seen = api.lineClear(L, e); }); // (0.6.1) whether he sees it: they fight only what he sees (dc/fight)
        S.threats = calm ? [] : api.fight.threats();
        fallen(list, L);
        // the image of each one follows who can be seen (a death, a revival, Show/Hide)
        list.forEach(f => { const a = f.actor(), want = a && f.isVisible() ? a.characterName() : ''; if (f._characterName !== want) f.refresh(); });
        const ups = [];
        list.forEach(f => {
            const a = f.actor(), lies = a && S.down.get(a.actorId());
            if (lies || !a || !f.isVisible()) { S.moving.set(f, false); api.setFeet(f, lies ? lies.x : L.x, lies ? lies.y : L.y); if (lies) f.setDirection(CODE[lies.facing]); } // the unseen wait at his feet
            else ups.push(f);
        });
        if (S.walk && ++S.walk.t >= S.walk.ticks) S.walk = null;
        if (S.celebrate > 0) S.celebrate--;
        if (S.says) { S.says.t++; if (--S.says.left <= 0) S.says = null; }
        const minds = ups.map(f => mindOf(f.actor(), api.feetOf(f)));
        if (S.arrive) arrival(ups, minds, L);
        const off = Brain.walkOffset(S.walk), drawn = off ? { x: L.x + off.dx, y: L.y + off.dy } : L; // where he is seen
        if (S.gathered && L.moving) S.gathered = false; // gathered, they stay at his feet until he moves on
        if (followers._gathering || S.gathered || S.door) gather(ups, L, S.door ? speeds.run * 1.3 : speeds.walk);
        else {
                ups.forEach((f, i) => tickOne(f, i, ups, L, drawn, speeds, calm));
        }
        S.up.clear();
        $gameParty.battleMembers().forEach(a => { if (a.isAlive() || a === $gameParty.leader()) S.up.add(a.actorId()); }); // (he falls leading: the next tick another leads, and he lies there)
        S.feet.set($gameParty.leader().actorId(), { x: L.x, y: L.y });
        ups.forEach(f => S.feet.set(f.actor().actorId(), api.feetOf(f)));
    }

    // A new map (or a locate): they appear behind him, spread out; on one that gathers them, they come out from where he is one after
    // another.
    // keep (0.10.1, a sweep between screens): where each one stood from him before it ({actorId: {dx, dy}}); it lands so again, if
    // there is ground for it there that he can see (the user, 16-12-2026: «los aliados siguen saliendo raro cuando se hace el scroll
    // de pantalla»: put round him anew, one that came behind him landed ahead and walked back).
    function arrival(ups, minds, L, keep) {
        const out = together();
        S.arrive = false; S.door = null;
        minds.forEach(b => { b.x = L.x; b.y = L.y; });
        Brain.spread(minds, L);
        ups.forEach((f, i) => { minds[i].side = Math.atan2(-L.hy, -L.hx) + minds[i].off; if (out) { place(f, minds[i], L, 0); minds[i].out = 10 + i * 16; } else place(f, minds[i], kept(f, L, keep, minds.slice(0, i)) || spotFor(f, minds[i], bodyOf(f.actor()), L, minds.slice(0, i)), 1); });
    }
    // Where it stood from him, as near as KEEP_PX at most (one far behind lands closer, the same way from him); with no ground there
    // (he came in by the edge of the map: behind him is outside), closer to him that same way; else beside him, across the way it
    // was behind him (never ahead of him); never on one that has landed (others). null: none of them.
    function kept(f, L, keep, others) {
        const o = keep && keep[f.actor().actorId()];
        if (!o || !Number.isFinite(o.dx) || !Number.isFinite(o.dy)) return null;
        const d = Math.hypot(o.dx, o.dy), s = Math.min(1, KEEP_PX / (d || 1)), api = party(), collider = bodyOf(f.actor()).collider;
        const across = Math.abs(o.dx) >= Math.abs(o.dy) ? (v => ({ x: 0, y: v })) : (v => ({ x: v, y: 0 })), side = Math.abs(o.dx) >= Math.abs(o.dy) ? o.dy : o.dx;
        const sign = side < 0 ? -1 : 1, aside = Math.max(MIN_KEEP_PX * 2, Math.abs(side * s));
        const tries = [1, 0.66, 0.4].map(k => ({ x: o.dx * s * k, y: o.dy * s * k }))
            .concat([1, -1].reduce((out, w) => out.concat([0, 1, 2].map(n => across(w * sign * (aside + n * OPTS.gapPx * 0.6)))), []));
        const apart = p => (others || []).every(b => Math.hypot(b.x - p.x, b.y - p.y) >= MIN_KEEP_PX * 1.5);
        for (const t of tries) {
            const p = { x: L.x + t.x, y: L.y + t.y };
            if (Math.hypot(t.x, t.y) >= MIN_KEEP_PX && apart(p) && api.free(f, collider, p.x, p.y) && api.lineClear(L, p)) return p;
        }
        return null;
    }

    // ---- a sweep between screens (SAOR DOMINA 0.94.0, mv/rooms) ----
    // A slide asks where they land before it starts (arriveNow: where each one stood from him, else as the first tick of the map would
    // place them), and carries each one
    // across the screen to there; a pan asks the same with him where it ends, carries each one there, and they stay (stay). Meanwhile
    // they walk (pose).
    function arriveNow(keep) {
        if (!active()) return false;
        session();
        const api = party(), L = leaderNow(api);
        const ups = $gamePlayer.followers()._data.filter(f => { const a = f.actor(); if (a && f._characterName !== (f.isVisible() ? a.characterName() : '')) f.refresh(); return a && f.isVisible() && !S.down.has(a.actorId()); });
        arrival(ups, ups.map(f => mindOf(f.actor(), api.feetOf(f))), L, keep);
        return true;
    }
    function stay() {
        const api = party();
        S.arrive = false; S.last = null; // (his feet jumped: no trail across the pan)
        $gamePlayer.followers()._data.forEach(f => {
            const a = f.actor(), b = a && S.minds.get(a.actorId());
            if (!b || !f.isVisible()) return;
            const at = api.feetOf(f);
            Object.assign(b, { x: at.x, y: at.y, vx: 0, vy: 0, mode: 'walk', spot: null, ring: null, stuck: 0, edge: 0, leap: null, nav: Path.create() });
        });
    }
    function onSweep(on, pan) {
        S.sweep = on ? { at: Graphics.frameCount } : null;
        if (!on && pan && active()) stay();
    }

    function tickOne(f, i, ups, L, drawn, speeds, calm) {
        const api = party(), actor = f.actor(), id = actor.actorId(), body = bodyOf(actor), b = mindOf(actor, api.feetOf(f)), others = restOf(ups, f), t = S.n, out = b.out;
        const tac = Orders.of(actor), my = Tactics.apply(tac, b.fightBase, Object.assign({}, OPTS, { formation: Orders.formation() })); // its character, then its tactics: {walk, fight}
        if (b.out > 0) { // still where he came in: out when its turn comes
            place(f, b, L, 0); // (which forgets its turn)
            b.out = out - 1;
            if (!b.out) Object.assign(b, { mode: 'walk', spot: Object.assign(spotFor(f, b, body, L, others), { left: 160 }) });
            S.moving.set(f, false);
            return;
        }
        if (b.gone) return fading(f, b, body, L, others);
        if (b.fade < 1) b.fade = Math.min(1, b.fade + 1 / FADE_TICKS);
        if (b.leap) return leaping(f, b);
        const busy = api.fight.busy(id);
        if (busy) { // a blow of its own or of an enemy, or its roll: DOMINA moves it
            Object.assign(b, { vx: 0, vy: 0, stuck: 0, mode: 'walk', spot: null, facing: FACING[f.direction()] || b.facing, status: busy === 'attack' || busy === 'cast' ? 'fight' : busy === 'dodge' ? 'dodge' : b.status });
            S.moving.set(f, false);
            return;
        }
        if (b.cast > t || (!calm && !b.medium && care(f, b, actor, tac, my.fight.weakAt, L, t))) { // a spell or a potion: it stands a moment for it
            Object.assign(b, { vx: 0, vy: 0, stuck: 0 });
            S.moving.set(f, false);
            f.setDirection(CODE[b.facing] || 2);
            return;
        }
        // the water and the ladders: only if he is on one, it is, or it has found no other way
        b.medium = api.medium(f, body.collider, b.medium);
        api.wade(f, !!(b.medium || api.leaderMedium() || t < b.wadeUntil));
        const free = (x, y) => api.free(f, body.collider, x, y);

        let order = null;
        if (!calm && !b.medium && S.celebrate <= 0 && (S.foes.length || S.threats.length || b.fight.id !== null)) {
            order = Fight.think(b.fight, { t, me: b, life: lifeOf(actor), leader: L, body: body.hurtbox, reach: api.fight.reach(id), foes: S.foes, threats: S.threats, others: others.map(o => o.fight), free, rollPx: api.fight.dodgePx(id) }, my.fight, b.me.rand, b.me.react);
            const shot = order && order.why === 'fight' && t >= b.spellAt && spellAt(id, actor, S.foes.find(e => e.id === b.fight.id), b); // (0.10.0) one of its spells
            if (shot) {
                b.spellAt = t + P.spellRestTicks + Math.floor(b.me.rand() * P.spellRestTicks / 2);
                Object.assign(b, { vx: 0, vy: 0, facing: shot.facing, status: order.why });
                S.moving.set(f, false);
                return;
            }
            const blow = order && (order.strike ? api.fight.attack(id, order.strike) && order.strike : order.roll && api.fight.dodge(id, order.roll) && order.roll);
            if (blow) {
                if (order.strike) Fight.struck(b.fight, t, my.fight, b.me.rand);
                Object.assign(b, { vx: 0, vy: 0, facing: blow, status: order.why });
                S.moving.set(f, false);
                return;
            }
            if (order) { b.mode = 'walk'; b.spot = null; b.fought = true; }
        }
        if (!order && b.fought) { // a breath, there; not when it left the fight for being too far from him: it goes back at once (0.6.1: it stood there)
            b.fought = false;
            if (b.fight.reason !== 'leash') b.calm = t + BREATH[0] + Math.floor(b.me.rand() * (BREATH[1] - BREATH[0]));
        }
        if (S.bye && S.bye.id === id && !order) goodbye(f, b, body, L, others);
        const trail = Brain.trailPoint(S.crumbs, L, my.walk.formation === 'line' ? my.walk.gapPx * 0.85 * (i + 1) : Brain.distanceOf(b, i, Object.assign({}, Brain.DEFAULTS, my.walk)));
        if (b.calm > t && (L.since > b.me.lag * 3 || dist(b, L) > OPTS.runFromPx * 3)) b.calm = 0; // (he goes on: so does it)
        let goal = order ? order.goal : b.calm > t ? null : Brain.follow(b, { leader: L, others, trail, rank: i, free }, my.walk), stopped = null;
        if (goal) {
            if (b.stuck > 10) { Path.insist(b.nav, t); b.stuck = 0; }
            // (0.8.0) its way keeps off the edge of a pit when there is one that does (DOMINA 0.93.0: party.edge); else by it
            const roomy = api.edge ? (x, y) => free(x, y) && !api.edge(body.collider, x, y) : null;
            const way = Path.steer(b.nav, b, goal, { free, roomy, budget: () => S.searchAt !== t && ((S.searchAt = t), true) }, t);
            goal = way.to; b.way = way.state;
            if (way.state === 'edge' && !order) {
                if (dist(b, L) < my.walk.gapPx * 1.7) { b.mode = 'idle'; b.spot = null; } // beside him already: here is as good as there
                else { stopped = L; if (atEdge(f, b, body, L, others, free, t)) return; }
            } else if (b.edge > 0) b.edge--;
        } else if (b.edge > 0) b.edge--;
        if (dist(b, L) > P.reappearTiles * $gameMap.tileWidth()) { place(f, b, spotFor(f, b, body, L, others), 0); return; } // too far: it appears near him

        const bodies = others.map(o => ({ x: o.x, y: o.y, room: OPTS.spacingPx }));
        if (!order) bodies.push({ x: drawn.x, y: drawn.y, room: OPTS.spacingPx });
        const pace = b.medium ? { walk: speeds.walk * b.medium.speedScale, run: speeds.walk * b.medium.speedScale } : speeds;
        Brain.step(b, { goal, leader: L, bodies, speeds: pace, order, foe: stopped ? null : nearest(b), look: stopped || eventLook(api, b), follow: S.celebrate <= 0, tired: !api.stamina.canRun(id) }, my.walk);
        let wary = false; // at the edge of a spell or a bomb: it waits there, or goes by
        if (S.threats.length && !(order && order.why === 'dodge')) {
            const c = Fight.careful(b.fight, b, body.hurtbox, b.vx, b.vy, S.threats, t);
            wary = c.x !== b.vx || c.y !== b.vy; b.vx = c.x; b.vy = c.y;
        }
        const want = Math.hypot(b.vx, b.vy);
        if (want > 0) { const res = stepOn(f, body.collider, b, free); Brain.moved(b, res.x, res.y, want); } else Brain.moved(b, b.x, b.y, 0);
        if (b.run && b.went > 0.05 && !b.medium) api.stamina.ran(id); // running drains its stamina, as his
        if (L.moving && want > 0 && Math.hypot(b.vx - L.vx, b.vy - L.vy) < 0.35) lock(f, body.collider, b, L); // beside him at his pace
        S.moving.set(f, want > 0.05 && b.went > 0.05);
        f.setDirection(CODE[(b.medium && b.medium.facing) || b.facing] || 2);
        b.status = wary ? 'dodge' : order ? order.why : b.edge > 4 ? 'stop' : lifeOf(actor) <= b.fightBase.weakAt ? 'weak' : 'follow'; // (its own «little life»: its prudence)
    }
    // Its step, by DOMINA's mover. Stopped on its way a hair off the row of a passage just as tall (or wide) as it: its feet onto that
    // row (dc/path align, D-181), and the step again along it.
    function stepOn(f, collider, b, free) {
        const api = party(), res = api.move(f, collider, b.vx, b.vy);
        if (!(res.blockedX || res.blockedY) || b.way !== 'way' || b.medium) return res;
        const on = Path.align(b.nav, res, { x: res.blockedX, y: res.blockedY }, free);
        if (!on) return res;
        api.setFeet(f, on.x, on.y);
        return api.move(f, collider, on.x !== res.x ? 0 : b.vx, on.y !== res.y ? 0 : b.vy);
    }

    // ---- «usar un objeto» and «curar» ----
    // Its character on the map, if it is up there: the leader, or a follower seen and on its feet. null: none.
    function charOf(actor) {
        if (actor === $gameParty.leader()) return $gamePlayer;
        if (actor.isDead()) return null;
        return $gamePlayer.followers()._data.find(f => f.actor() === actor && f.isVisible()) || null;
    }
    // Nearly beaten, a potion of the bag for itself; else its healing magic on whoever of the party near it is lowest (under half). One
    // thing at a time, and a rest after it. True when it did one now (it stands a moment, facing whom it healed).
    function care(f, b, actor, tac, weakAt, L, t) {
        if (t < b.careAt || (t + actor.actorId()) % CARE_LOOK) return false;
        if (tac.low === 'item' && lifeOf(actor) <= weakAt) {
            const item = Care.potion(actor, HEAL_TO);
            if (item) { Care.use(actor, item, actor, charOf); return stand(b, b, t, ITEM_REST); }
        }
        if (!Care.known(actor).length) return false;
        let who = null, low = HEAL_AT;
        $gameParty.battleMembers().forEach(a => {
            const ch = charOf(a), at = ch && (ch === $gamePlayer ? L : party().feetOf(ch)), life = lifeOf(a);
            if (at && life < low && dist(at, b) <= HEAL_PX) { low = life; who = { a, at }; }
        });
        const skill = who && Care.spell(actor, who.a, HEAL_TO);
        if (!skill) return false;
        Care.use(actor, skill, who.a, charOf);
        return stand(b, who.at, t, HEAL_REST);
    }
    // A spell of its keys (0.11.0: payable, off its wait, as its use says: dc/spells) that reaches that foe from where it stands, cast now
    // at it (SAOR DOMINA 0.94.0: its action, then the spell). {facing} or null: none reaches it, it has none, or not this time.
    function spellAt(id, actor, foe, b) {
        if (!foe || !foe.box) return null;
        const api = party(), list = Spells.ready(actor, b, null, s => api.fight.aim(id, s.skillId, foe.box));
        if (list === null) { b.spellAt = S.n + Math.max(30, Math.round(P.spellRestTicks / 2)); return null; } // (not this time: it thinks of it again later)
        for (const s of list) if (api.fight.cast(id, s.skillId, s.aim.facing, s.aim.dir)) { b.spellKey = s.key; return s.aim; }
        return null;
    }
    function stand(b, at, t, rest) {
        b.careAt = t + rest;
        b.cast = t + CAST_TICKS;
        if (at !== b) b.facing = Brain.facingOf(at.x - b.x, at.y - b.y, b.facing);
        return true;
    }

    // the nearest enemy it would watch
    function nearest(p) {
        let best = null, bd = FOE_PX;
        for (const e of S.foes) { const d = dist(e, p); if (d < bd) { bd = d; best = e; } }
        return best;
    }

    // It has come as near him as it can and something stops it (a pit, the water, a wall): it stops there and looks at him; then it
    // goes by the water or a ladder if that is a way, or hops over a narrow gap, or at last (a while later, or once he has gone on)
    // fades away there and comes back near him. True when it did one of these.
    function atEdge(f, b, body, L, others, free, t) {
        if (++b.edge < EDGE_TICKS + b.me.lag) return false;
        const api = party();
        if (t >= b.wadeUntil && Path.again(b.wadeMiss, t, L)) { // (none: again a second later, or once he moves; D-182)
            api.wade(f, true);
            const r = Path.find(b, L, free, OPTS.gapPx * 1.2);
            api.wade(f, false);
            if (r.reached) { b.wadeUntil = t + WADE_TICKS; b.edge = 0; b.nav = Path.create(); return false; }
            Path.missed(b.wadeMiss, t, L);
        }
        const to = b.edge % 8 === 0 || b.edge === EDGE_TICKS + b.me.lag ? landing(b, L, free) : null;
        if (to) {
            const d = dist(b, to);
            b.leap = { from: { x: b.x, y: b.y }, to, t: 0, ticks: Math.round(12 + d / 8), high: 20 + d * 0.12 };
            b.facing = Brain.facingOf(to.x - b.x, to.y - b.y, b.facing);
            b.status = 'stop';
            f.setDirection(CODE[b.facing] || 2);
            leaping(f, b);
            return true;
        }
        if (b.edge < LOST_TICKS) return false;
        b.gone = true;
        return fading(f, b, body, L, others);
    }
    // Fading away where it is; then near him (fading in: place).
    function fading(f, b, body, L, others) {
        b.fade = Math.max(0, b.fade - 1 / FADE_TICKS);
        Object.assign(b, { vx: 0, vy: 0 });
        S.moving.set(f, false);
        if (b.fade <= 0) { b.gone = false; place(f, b, spotFor(f, b, body, L, others), 0); }
        return true;
    }
    // Where it would come down on the other side of what it cannot walk over, toward him: the first ground past it, with no wall in
    // between; null if there is none near enough.
    function landing(b, L, free) {
        const d = dist(b, L), ways = [[(L.x - b.x) / d, (L.y - b.y) / d]];
        if (Math.abs(L.x - b.x) > 24) ways.push([Math.sign(L.x - b.x), 0]);
        if (Math.abs(L.y - b.y) > 24) ways.push([0, Math.sign(L.y - b.y)]);
        for (const [x, y] of ways) {
            let gone = false; // over it already
            for (let s = 8; s <= LEAP_PX; s += 8) {
                const p = { x: b.x + x * s, y: b.y + y * s };
                if (!free(p.x, p.y)) { gone = true; continue; }
                if (!gone) continue;
                if (dist(p, L) < d - 16 && party().lineClear(b, p)) return p;
                break;
            }
        }
        return null;
    }
    function leaping(f, b) {
        const j = b.leap, k = Math.min(1, ++j.t / j.ticks), x = j.from.x + (j.to.x - j.from.x) * k, y = j.from.y + (j.to.y - j.from.y) * k;
        party().setFeet(f, x, y);
        Object.assign(b, { x, y, vx: 0, vy: 0 });
        S.moving.set(f, true);
        if (k >= 1) { b.leap = null; b.edge = 0; b.mode = 'walk'; b.nav = Path.create(); }
    }

    // Walking beside him at his pace, the gap between them is kept a whole number of the screen's pixels: else each crosses a
    // pixel on another tick and it trembles against him.
    function lock(f, collider, b, L) {
        const api = party(), k = api.zoom(), ax = Brain.pixelLock(b.x - L.x, k), ay = Brain.pixelLock(b.y - L.y, k);
        if ((ax || ay) && api.free(f, collider, b.x + ax, b.y + ay)) { api.setFeet(f, b.x + ax, b.y + ay); b.x += ax; b.y += ay; }
    }

    // ---- the one who gives his place ----
    // It steps aside, to a free spot beside him, and once there turns to who has the place now; then it follows as any of them. No
    // gesture (0.4.1: the user, 13-12-2026, did not want it). Always false: the walk aside is the follower's own.
    function goodbye(f, b, body, L, others) {
        const y = S.bye;
        if (L.since > 6 || S.foes.some(e => e.awake) || S.celebrate > 0 || b.medium) { S.bye = null; return false; }
        if (!y.aside) { y.aside = true; Object.assign(b, { mode: 'walk', spot: Object.assign(spotFor(f, b, body, L, others), { left: 90 }) }); return false; }
        if (S.walk || (b.mode !== 'idle' && ++y.wait < 60)) return false;
        b.facing = Brain.facingOf(L.x - b.x, L.y - b.y, b.facing);
        f.setDirection(CODE[b.facing] || 2);
        S.bye = null;
        return false;
    }
    // What it says as it gives its place to another: one of its phrases, and not at every change (mv/say shows it on its strip of talk).
    function farewell(id) {
        if (P.leaving === 'none' || S.foes.some(e => e.awake)) return;
        S.bye = { id, wait: 0 };
        const list = phrasesOf(id);
        if (!list.length || S.n < S.quiet) return;
        const r = S.sayRand.get(id) || S.sayRand.set(id, Brain.rng(id * 7919 + 17)).get(id); // (its own sequence, apart from the one of its decisions)
        const one = list[Math.floor(r() * list.length)];
        S.says = { id, text: one.line, msg: one.msg, t: 0, left: Math.min(240, 80 + one.line.length * 3) };
        S.quiet = S.n + P.sayTicks;
    }
    // Its phrases (0.6.0), for the strip of talk (mv/say): those of companions.json (PERPLO F7 edits them); with none there,
    // «<Companion Al salir: frase | frase>» of its note, each with its face, abajo.
    function phrasesOf(id) {
        const own = Config.phrases(id, 'leaving');
        if (own.length) return own.map(msg => ({ msg, line: msg.text }));
        const a = $gameActors.actor(id);
        return String(a.actor().meta['Companion Al salir'] || '').split('|').map(s => s.trim()).filter(Boolean)
            .map(line => ({ line, msg: { face: a.faceName(), faceIndex: a.faceIndex(), position: 2, text: line } }));
    }

    // ---- «<Companion Reunir>» in the note of a map ----
    // Leaving it by an event (a door), the door waits a moment while they run to him (the map stands still); coming in, they come out
    // from where he is, one after another.
    function together() {
        const m = $dataMap && $dataMap.meta;
        return !!m && Object.keys(m).some(n => /^\s*companion\s+reunir\s*$/i.test(n));
    }
    // True while the door waits. (Not for the sweep between rooms, which has taken its picture of the map already, nor on a dark screen.)
    function atDoor() {
        const api = party();
        if (!S.door) {
            if (!active() || !S.map || S.arrive || $gamePlayer.fadeType() === 2 || !$gameMap.isEventRunning() || api.leaderHidden() || $gameScreen.brightness() < 128 || !together()) return false;
            S.door = { t: 0, near: false, open: false };
        }
        if (S.door.open) return false;
        $gamePlayer.followers().update();
        if (!S.door.near && ++S.door.t < DOOR_TICKS) return true;
        S.door.open = S.gathered = true;
        return false;
    }

    // «Reunir seguidores»: each one walks to his feet (through everything, as in RPG Maker: an event waits for it) and stays there.
    function gather(ups, L, step) {
        const api = party();
        if (S.door) S.door.near = ups.every(f => dist(api.feetOf(f), L) <= step);
        ups.forEach(f => {
            const b = mindOf(f.actor(), api.feetOf(f)), d = dist(b, L);
            const p = d <= step ? { x: L.x, y: L.y } : { x: b.x + (L.x - b.x) / d * step, y: b.y + (L.y - b.y) / d * step };
            place(f, b, p, 1);
            b.run = !!S.door; b.anim += d > 1 ? 1 : 0;
            b.facing = Brain.facingOf(L.x - p.x, L.y - p.y, b.facing);
            S.moving.set(f, d > 1);
            f.setDirection(CODE[b.facing] || 2);
        });
    }

    // Tab (DOMINA's leaderSwap): each one back where it stood (the followers now show other actors), and the one who takes the
    // place walks to it from where it was; the one who leaves it is a companion there and steps aside.
    function onSwap(e) {
        if (!active() || !S.map) return;
        const api = party(), to = api.feetOf($gamePlayer), from = S.feet.get(e.actorId);
        $gamePlayer.followers()._data.forEach(f => {
            const a = f.actor(), at = a && S.feet.get(a.actorId());
            if (!at) return;
            api.setFeet(f, at.x, at.y);
            const b = S.minds.get(a.actorId());
            if (b) Object.assign(b, { x: at.x, y: at.y, vx: 0, vy: 0, mode: 'walk', spot: null, ring: null, leap: null, gone: false, fade: 1, calm: 0, fought: false, stuck: 0, edge: 0, nav: Path.create(), fight: Fight.create() });
        });
        S.walk = null; S.bye = null;
        if (!e.forced) farewell(e.from);
        if (!P.walkIn || !from || $gamePlayer.isTransparent()) return;
        const d = dist(from, to);
        if (d < 6 || d > P.reappearTiles * $gameMap.tileWidth() || !api.lineClear(from, to)) return; // (a wall between: it is there at once)
        S.walk = Brain.walkIn(from, to, api.speeds(), P.walkInTicks);
        $gamePlayer.setDirection(CODE[S.walk.facing] || 2);
    }
    function onCelebrate(e) { if (e.party && active()) S.celebrate = S.celebrateMax = Math.max(0, e.ticks | 0); }

    // Who can be gone for and hit: those on their feet on the map (not in the air, nor still appearing).
    function fighters() {
        if (!active() || S.arrive) return [];
        const out = [];
        $gamePlayer.followers()._data.forEach(f => {
            const a = f.actor(), b = a && S.minds.get(a.actorId());
            if (b && a.isAlive() && f.isVisible() && !b.leap && b.fade >= 1) out.push({ actorId: a.actorId(), character: f });
        });
        return out;
    }

    // What the sprite draws: {clip, facing, tick, fade}; still in the water also bob: {px, ticks}.
    function pose(f) {
        const a = f.actor(), lies = a && S.down.get(a.actorId()), b = a && S.minds.get(a.actorId());
        if (lies) return { clip: 'death', facing: lies.facing, tick: S.n - lies.at, fade: 1 };
        if (!b) return { clip: 'idle', facing: FACING[f.direction()] || 'down', tick: 0, fade: 1 };
        if (b.leap) return { clip: 'run', facing: b.facing, tick: 8, fade: 1 };
        if (S.sweep) return { clip: 'walk', facing: FACING[$gamePlayer.direction()] || b.facing, tick: Graphics.frameCount - S.sweep.at, fade: b.fade }; // (crossing with him)
        if (S.celebrate > 0) return { clip: 'celebrate', facing: 'down', tick: S.celebrateMax - S.celebrate, fade: b.fade };
        if (b.medium) { // (0.10.0) still in the water: the middle cell of its swim, bobbing as the leader does (its terrain's bobPx, bobTicks)
            const still = b.medium.kind === 'swim' && !S.moving.get(f), def = b.medium.def || {};
            return { clip: b.medium.kind, facing: b.medium.facing || b.facing, tick: still ? 'mid' : Math.floor(b.anim), fade: b.fade,
                bob: still ? { px: def.bobPx === undefined ? 2 : def.bobPx, ticks: def.bobTicks || 60 } : null };
        }
        if (S.moving.get(f)) return { clip: b.run ? 'run' : 'walk', facing: b.facing, tick: Math.floor(b.anim), fade: b.fade };
        return { clip: 'idle', facing: b.facing, tick: b.idle, fade: b.fade };
    }
    // What it is doing, for its icon (mv/icons): follow, fight, dodge, weak, stop, down or rise (just brought back).
    function statusOf(actor) {
        const b = S.minds.get(actor.actorId());
        if (actor.isDead()) return 'down';
        return !b || !active() ? (lifeOf(actor) <= P.weakAt ? 'weak' : 'follow') : S.n - b.roseAt < RISE_TICKS ? 'rise' : b.status;
    }

    const speech = () => S.says; // what one of them says now: {id, text, msg (its phrase: face, faceIndex, position, text), t, left}, or null (mv/say)
    // What one of them does and why, for the panel of test play (mv/panel, 0.5.0): its last reason in a fight (dc/fight) and since
    // when, how it follows, its way, how far from the leader and from its enemy, and what it waits for (ticks). null: no mind yet.
    function inside(id) {
        const b = S.minds.get(id), t = S.n;
        if (!b) return null;
        const L = S.feet.get($gameParty.leader().actorId()), foe = b.fight.id === null ? null : S.foes.find(e => e.id === b.fight.id);
        return { reason: b.fight.reason, since: t - b.fight.reasonAt, mode: b.mode, calm: S.calm, breath: b.calm > t, way: b.way, stuck: b.stuck,
            toLeader: L ? Math.round(dist(b, L)) : null, foe: b.fight.id, toFoe: foe ? Math.round(dist(b, foe)) : null,
            blowIn: Math.max(0, b.fight.next - t), careIn: Math.max(0, b.careAt - t), rollIn: Math.max(0, b.fight.rollAt + Fight.DEFAULTS.rollRest - t), traits: Config.traits(id) };
    }

    function install() {
        const F = Game_Followers.prototype, G = Game_Follower.prototype;
        const update0 = F.update;
        F.update = function () {
            if (!active()) { reset(); return update0.call(this); }
            update(this);
            this.forEach(f => f.update());
            if (this._gathering && this.areGathered()) { this._gathering = false; S.gathered = true; }
        };
        const gathered0 = F.areGathered;
        F.areGathered = function () { // the fallen stay where they fell: an event does not wait for them
            return S.down.size && active() ? this.visibleFollowers().every(f => S.down.has(f.actor().actorId()) || (!f.isMoving() && f.pos($gamePlayer.x, $gamePlayer.y))) : gathered0.call(this);
        };
        const sync0 = F.synchronize;
        F.synchronize = function (x, y, d) { sync0.call(this, x, y, d); S.arrive = true; }; // a transfer or a locate: placed again
        const visible0 = G.isVisible;
        G.isVisible = function () { return visible0.call(this) && (!active() || this.actor().isAlive() || S.down.has(this.actor().actorId())); }; // the fallen, where they fell
        const moving0 = G.isMoving;
        G.isMoving = function () { return active() ? !!S.moving.get(this) : moving0.call(this); };
        G.updateMove = function () { if (!active()) Game_Character.prototype.updateMove.call(this); }; // (MV would drag it to its tile)
        G.jumpHeight = function () {
            const a = active() && this.actor(), j = a && S.minds.has(a.actorId()) ? S.minds.get(a.actorId()).leap : null;
            return j ? Math.round(j.high * Math.sin(Math.PI * j.t / j.ticks)) : Game_Character.prototype.jumpHeight.call(this);
        };
        const fupdate0 = G.update;
        G.update = function () {
            fupdate0.call(this);
            if (!active()) return;
            const a = this.actor(), b = a && S.minds.get(a.actorId());
            this.setMoveSpeed(b && b.run ? 5 : 4); // a drawing of RPG Maker steps faster running
        };
        const transfer0 = Scene_Map.prototype.updateTransferPlayer;
        Scene_Map.prototype.updateTransferPlayer = function () { if (!$gamePlayer.isTransferring() || !atDoor()) transfer0.call(this); };
        const api = party();
        SAOR.DOMINA.API.onCombatEvent(e => {
            if (e.type === 'leaderSwap') onSwap(e);
            else if (e.type === 'celebrate') onCelebrate(e);
        });
        api.register({
            followersVisible: () => P.show,
            onField: actorId => !Orders.retired($gameActors.actor(actorId)), // (0.10.0) a retired one never takes his place
            sweep: onSweep, arrive: arriveNow, // (0.10.0) they cross the sweep between screens with him (SAOR DOMINA 0.94.0)
            holdsLeader: () => (!!S.walk || Wheel.isOpen()) && active(),
            holdsWorld: () => Wheel.stops() || !!(S.door && !S.door.open),
            takesTab: () => P.wheel && active(),
            tab: Wheel.tab,
            leaderDraw: () => { const o = S.walk && active() && Brain.walkOffset(S.walk); return o ? { dx: o.dx, dy: o.dy, moving: true, running: S.walk.running } : null; },
            fighters
        });
    }

    // For other plugins and the tests: what each one is doing.
    function snapshot() {
        const api = party();
        return $gamePlayer.followers()._data.map(f => {
            const a = f.actor(), b = a && S.minds.get(a.actorId()), at = api.feetOf(f);
            return { actorId: a ? a.actorId() : 0, visible: f.isVisible(), x: at.x, y: at.y, moving: !!S.moving.get(f), facing: FACING[f.direction()],
                mode: b ? b.mode : null, run: !!(b && b.run), stuck: b ? b.stuck : 0, way: b ? b.way : null, edge: b ? b.edge : 0, leaping: !!(b && b.leap), medium: b && b.medium ? b.medium.kind : null,
                fade: b ? b.fade : 1, pose: pose(f).clip, status: a ? statusOf(a) : null, says: a && S.says && S.says.id === a.actorId() ? S.says.text : null, foe: b ? b.fight.id : null, hp: a ? a.hp : 0 };
        });
    }

    return { install, active, pose, statusOf, speech, snapshot, inside, walking: () => !!S.walk, walk: () => S.walk && Object.assign({}, S.walk) };
});

// ---- mv/icons.js
// What each companion is doing, in one icon of the project's IconSet (the parameters «Iconos»): over its head for a moment when
// it changes, and for the HUD (SAOR.DOMINA.Companions.slot).
PERPLO.Core.define('dc/icons', ['dc/followers', 'dc/params'], function (Followers, P) {
    const SHOW_TICKS = 75, LASTS = { weak: true, stop: true, down: true }; // these stay over its head while they last
    const iconOf = status => P.icons[status] || 0;

    // The companion in that place of the HUD (1: the first after the leader), or null: {actorId, name, hp, mhp, mp, mmp, status, icon}.
    // (the HUD's pieces ask for it many times a frame: made once)
    const slots = { at: -1, list: [] };
    function slot(n) {
        if (slots.at !== Graphics.frameCount) {
            slots.at = Graphics.frameCount;
            slots.list = !Followers.active() ? [] : $gameParty.battleMembers().slice(1).map(a => {
                const status = Followers.statusOf(a);
                return { actorId: a.actorId(), name: a.name(), hp: a.hp, mhp: a.mhp, mp: a.mp, mmp: a.mmp, status, icon: iconOf(status) };
            });
        }
        return slots.list[n - 1] || null;
    }

    // The icon over its head: a child of its sprite, its feet at (0, 0).
    function Sprite_CompanionIcon() { this.initialize.apply(this, arguments); }
    Sprite_CompanionIcon.prototype = Object.create(Sprite.prototype);
    Sprite_CompanionIcon.prototype.constructor = Sprite_CompanionIcon;
    Sprite_CompanionIcon.prototype.initialize = function () {
        Sprite.prototype.initialize.call(this);
        this.bitmap = ImageManager.loadSystem('IconSet');
        this.anchor.set(0.5, 1);
        this.scale.set(0.75, 0.75);
        this.visible = false;
        this._status = 'follow'; this._left = 0;
    };
    Sprite_CompanionIcon.prototype.show = function (status, headY) {
        if (status !== this._status) { this._status = status; this._left = SHOW_TICKS; } else if (this._left > 0) this._left--;
        const icon = iconOf(status), on = P.iconsOver === 'always' || (P.iconsOver === 'change' && status !== 'follow' && (this._left > 0 || LASTS[status]));
        this.visible = on && icon > 0;
        if (!this.visible) return;
        this.setFrame(icon % 16 * 32, Math.floor(icon / 16) * 32, 32, 32);
        const age = SHOW_TICKS - this._left;
        this.y = headY - (age < 8 ? Math.round(6 * Math.sin(age / 8 * Math.PI)) : 0); // a small hop as it comes
        this.opacity = LASTS[status] || P.iconsOver === 'always' ? 255 : Math.min(255, this._left * 20);
    };
    return { slot, iconOf, Sprite_CompanionIcon };
});

// ---- mv/menu.js
// The orders of a companion (0.4.1), in its sheet of the game menu: Enter → Formación → that one, beside its equipment (PERPLO_MENU_CORE
// 1.39.0 draws it: PERPLO.Menu.registerPersonSection). Its choices and the formation of all of them; under them what the choice
// under the cursor does, with what the game has for it (the potions in the bag). Not for the leader: he does what the player does.
// Left and right change a row one step a press (0.8.0), and J the next value. Until 0.4.0 a screen of its own in the pause (Esc), which
// the user (13-12-2026) wanted where a companion's equipment is. The words are parameters. 0.10.0 (the user, 15-12-2026): first
// «Desplegar» or «Retirar», which of them are on the field; «Estilo de combate» is Defensivo, Agresivo or No pelear; no «Magia» row.
// 0.11.0 (the user, 16-12-2026): no list of every value under the rows («es muy redundante»: PERPLO_MENU_CORE 1.44.0), and its spells
// a page of their own, «Hechizos»: its spell keys, as the leader's (dc/spells).
PERPLO.Core.define('dc/menu', ['dc/params', 'dc/tactics', 'dc/orders', 'dc/care', 'dc/spells'], function (P, Tactics, Orders, Care, Spells) {
    const ROWS = ['field', 'attitude', 'distance', 'low', 'formation'];
    const FORMATIONS = ['group', 'line'], FIELD = ['deploy', 'retire'];
    // The values of a row, in the order left and right go through them.
    const listOf = key => (key === 'formation' ? FORMATIONS : key === 'field' ? FIELD : Tactics.CHOICES[key]);
    // «Name: what it does» → [name, what it does]
    const split = text => { const i = text.indexOf(':'); if (i < 0) return [text, '']; const help = text.slice(i + 1).trim(); return [text.slice(0, i).trim(), help.charAt(0).toUpperCase() + help.slice(1)]; };
    const valueOf = (actor, key) => (key === 'formation' ? Orders.formation() : key === 'field' ? FIELD[Orders.retired(actor) ? 1 : 0] : Orders.of(actor)[key]);
    // One row to that value (a value of its list).
    function put(actor, key, v) {
        if (key === 'formation') Orders.setFormation(v);
        else if (key === 'field') Orders.setRetired(actor, v === 'retire');
        else Orders.set(actor, Object.assign({}, Orders.of(actor), { [key]: v }));
    }
    // What the game has for that choice: the potions in the bag; and that the formation is everyone's.
    function realLine(actor, key, value) {
        const T = P.texts;
        if (key === 'formation') return T.party;
        if (key === 'low' && value === 'item') {
            const bag = Care.inBag().map(i => i.name + ' ×' + $gameParty.numItems(i));
            return bag.length ? T.bag.replace('%1', bag.join(', ')) : T.noBag;
        }
        return '';
    }
    // The rows of that one: [{label, value, about, real}].
    function rows(actor) {
        return ROWS.map(key => {
            const value = valueOf(actor, key), said = split(P.texts[value]);
            return { label: P.texts[key], value: said[0], about: said[1] || P.texts[value], real: realLine(actor, key, value) };
        });
    }
    function change(actor, row, dir) {
        const key = ROWS[row];
        if (!key) return false;
        const list = listOf(key), i = list.indexOf(valueOf(actor, key));
        put(actor, key, list[(i + (dir < 0 ? list.length - 1 : 1)) % list.length]);
        return true;
    }
    const keys = { next: P.texts.next, close: P.texts.close }; // the words at the foot (0.8.0, parameters)
    const shows = actor => P.show && actor !== $gameParty.leader() && $gameParty.allMembers().indexOf(actor) >= 0; // (a retired one too: to deploy it)
    const section = {
        id: 'dcOrders', order: 10,
        title: () => P.title,
        when: actor => !!P.title && shows(actor),
        rows, change, keys,
        badge: actor => (Orders.retired(actor) ? P.texts.retiredTag : '') // (PERPLO_MENU_CORE 1.43.0) on its card in Formación
    };

    // ---- «Hechizos» (0.11.0): a row per spell key, «Tecla Y» and the spell on it (its icon) or «Vacía»; left and right (or J) put the
    // next of those it has learned, or none. Below, what the spell does, what it costs and how it uses its spells.
    // What a skill costs to that one («5 PM»), or ''.
    function costOf(actor, s) {
        const mp = actor.skillMpCost(s), tp = actor.skillTpCost(s), out = [];
        if (mp > 0) out.push(mp + ' ' + TextManager.mpA);
        if (tp > 0) out.push(tp + ' ' + TextManager.tpA);
        return out.length ? P.texts.spellCost.replace('%1', out.join(', ')) : '';
    }
    function useLine(actor) {
        const how = Spells.useOf(actor);
        return P.texts.use.replace('%1', P.texts[how.use] || how.use).replace('%2', how.often);
    }
    function spellRows(actor) {
        const known = Spells.known(actor), on = Spells.onKeys(actor), use = useLine(actor);
        return Spells.keys().map((n, i) => {
            const label = P.texts.key.replace('%1', Spells.keyName(n)), s = known.find(x => x.spell === on[i]), skill = s && $dataSkills[s.skillId];
            if (!skill) return { label, value: P.texts.emptyKey, muted: true, about: known.length ? P.texts.emptyKeyAbout : P.texts.noSpellsAbout, real: known.length ? use : '' };
            return { label, value: skill.name, icon: skill.iconIndex, about: skill.description || P.texts.spellAbout, real: [costOf(actor, skill), use].filter(Boolean).join(' ') };
        });
    }
    // The next of those it has learned on that key (after the last one, empty again).
    function spellChange(actor, row, dir) {
        const known = Spells.known(actor), ids = [null].concat(known.map(s => s.spell));
        if (ids.length < 2) return false;
        const at = Math.max(0, ids.indexOf(Spells.onKeys(actor)[row] || null));
        return Spells.setKey(actor, row, ids[(at + (dir < 0 ? ids.length - 1 : 1)) % ids.length]);
    }
    const spellSection = {
        id: 'dcSpells', order: 20,
        title: () => P.texts.spells,
        when: actor => !!P.texts.spells && shows(actor) && Spells.keys().length > 0,
        rows: spellRows, change: spellChange, keys
    };
    // Once every plugin is in (PERPLO_MENU_CORE may come after this one in the Plugin Manager).
    function install() {
        const boot0 = Scene_Boot.prototype.start;
        Scene_Boot.prototype.start = function () {
            boot0.call(this);
            if (PERPLO.need && PERPLO.need('PERPLO_MENU_CORE', 3, 'DOMINA_COMPANIONS')) { PERPLO.Menu.registerPersonSection(section); PERPLO.Menu.registerPersonSection(spellSection); }
        };
    }
    return { install, ROWS, rows, change, section, spellRows, spellChange, spellSection };
});

// ---- mv/orders.js
// The tactics of each one (phase 4; dc/tactics says what they are). Kept on its Game_Actor (`_dcTactics`: a small object in the save,
// only once the player has changed them in its sheet), the formation on $gameSystem (`_dcFormation`). Until then, the defaults: the
// parameters («Las tácticas»), the note of the actor if it says one of them, and over both its first orders in
// data/saor_domina/companions.json (0.5.0, PERPLO F7: dc/config):
//   <Companion Actitud: defensivo | agresivo | no pelear>   <Companion Distancia: cerca | media | lejos>
//   <Companion Poca vida: retirarse | objeto | seguir>
// (0.10.0: «libre» and «líder» read as agresivo, «defender» as defensivo; <Companion Magia> is gone.)
// Whether it is on the field (0.10.0, «Desplegar» / «Retirar»): `_dcRetired` on its Game_Actor, only while it is retired.
// (Its spells are on its spell keys, SAOR DOMINA's own: dc/spells. 0.10.0 kept a list of them on or off here, `_dcSpells`: gone.)
PERPLO.Core.define('dc/orders', ['dc/tactics', 'dc/params', 'dc/config'], function (T, P, Config) {
    const NOTE = { attitude: 'Companion Actitud', distance: 'Companion Distancia', low: 'Companion Poca vida' };
    const WORDS = {
        attitude: { defensivo: 'defensive', agresivo: 'aggressive', 'no pelear': 'none', libre: 'aggressive', 'líder': 'aggressive', lider: 'aggressive', defender: 'defensive' },
        distance: { cerca: 'near', media: 'mid', lejos: 'far' },
        low: { retirarse: 'retreat', objeto: 'item', seguir: 'fight' }
    };
    function fromNote(actor) {
        const meta = (actor.actor() && actor.actor().meta) || {}, out = {};
        T.KEYS.forEach(k => { const w = meta[NOTE[k]], v = typeof w === 'string' && WORDS[k][w.trim().toLowerCase()]; if (v) out[k] = v; });
        return out;
    }
    const defaultsOf = actor => Object.assign({}, P.tactics, fromNote(actor), Config.orders(actor.actorId()));
    const of = actor => T.clean(actor._dcTactics, defaultsOf(actor));
    const set = (actor, t) => { actor._dcTactics = T.clean(t, defaultsOf(actor)); };
    const formation = () => ($gameSystem._dcFormation === 'line' || $gameSystem._dcFormation === 'group' ? $gameSystem._dcFormation : P.formation);
    const setFormation = v => { $gameSystem._dcFormation = v === 'line' ? 'line' : 'group'; };
    const retired = actor => !!(actor && actor._dcRetired);
    const setRetired = (actor, on) => { if (on) actor._dcRetired = true; else delete actor._dcRetired; };
    // A retired one is not of the party's battle members, which is what everything asks (the followers, the HUD, Tab, the enemies).
    // The leader is never one (his sheet has no orders); with nobody left, as MV says.
    function install() {
        const battle0 = Game_Party.prototype.battleMembers;
        Game_Party.prototype.battleMembers = function () {
            const all = this.allMembers();
            if (!all.some(retired)) return battle0.call(this);
            const out = all.filter(a => !retired(a)).slice(0, this.maxBattleMembers()).filter(a => a.isAppeared());
            return out.length ? out : battle0.call(this);
        };
    }
    return { NOTE, WORDS, of, set, formation, setFormation, retired, setRetired, install };
});

// ---- mv/panel.js
// The panel of test play (0.5.0): what each companion does and why, as it decides it, to find out why it did something. Only in
// test play, shown and hidden with its key (F10 by default: the parameter «Tecla del panel»). Nothing of it is made until it is
// shown, and its picture is gone again when it is hidden or the map ends. Out of test play it does not exist.
//   Arex — Pelea: golpea (1,2 s)
//     enemigo a 38 px · líder a 96 px · camino libre
//     Por libre, Media, Retirarse, Curar · golpe en 12 · curar en 0
//     carácter: Prudencia 0, Agresividad 100
PERPLO.Core.define('dc/panel', ['dc/params', 'dc/orders', 'dc/followers', 'dc/tactics', 'dc/fight'], function (P, Orders, Followers, Tactics, Fight) {
    const TEST = typeof Utils !== 'undefined' && !!Utils.isOptionValid('test');
    const STATUS = { follow: 'Sigue', fight: 'Pelea', dodge: 'Esquiva', weak: 'Poca vida', stop: 'Parado', down: 'Caído', rise: 'Se levanta' };
    const WHY = Fight.REASONS;
    const MODE = { idle: 'quieto cerca del líder', walk: 'va con el líder', aside: 'se aparta para dejarle pasar' };
    const WAY = { clear: 'camino libre', way: 'rodea algo', edge: 'sin camino' };
    const TRAIT = { attention: 'Atención', prudence: 'Prudencia', aggression: 'Agresividad', patience: 'Paciencia', loyalty: 'Lealtad', pace: 'Paso', restless: 'Inquietud' };
    const FONT = 13, LINE = 16, PAD = 8, EVERY = 10;
    let on = false, sprite = null;
    const short = v => String(P.texts[v] || v).split(':')[0].trim(); // (the developer's words for an order: «Por libre: ...» → «Por libre»)
    const secs = ticks => (ticks / 60).toFixed(1).replace('.', ',') + ' s';

    // The lines of one companion: [text, colour].
    function linesOf(c) {
        const a = $gameActors.actor(c.actorId), d = Followers.inside(c.actorId);
        if (!a || !d) return [];
        const fighting = c.status === 'fight' || c.status === 'dodge' || c.status === 'weak';
        const why = c.status === 'down' ? 'espera que lo levanten' : fighting && d.reason ? WHY[d.reason] || d.reason
            : d.calm ? 'un evento o un mensaje: en calma' : d.breath ? 'respira tras la pelea' : MODE[d.mode] || d.mode || '';
        const head = a.name() + ' — ' + (STATUS[c.status] || c.status) + (why ? ': ' + why : '') + (fighting && d.reason ? ' (' + secs(d.since) + ')' : '');
        const where = [d.foe !== null ? 'enemigo a ' + (d.toFoe === null ? '?' : d.toFoe + ' px') : 'sin enemigo', d.toLeader === null ? null : 'líder a ' + d.toLeader + ' px',
            (WAY[d.way] || d.way) + (d.stuck > 10 ? ' (atascado)' : '')].filter(Boolean).join(' · ');
        const t = Orders.of(a), orders = Tactics.KEYS.map(k => short(t[k])).join(', ');
        const waits = [d.blowIn > 0 ? 'golpe en ' + secs(d.blowIn) : 'puede golpear', d.careIn > 0 ? 'curar en ' + secs(d.careIn) : null, d.rollIn > 0 ? 'rodar en ' + secs(d.rollIn) : null].filter(Boolean).join(' · ');
        const own = d.traits ? Object.keys(TRAIT).filter(k => d.traits[k] !== 50).map(k => TRAIT[k] + ' ' + d.traits[k]) : [];
        return [[head, fighting ? '#ffd27a' : '#ffffff'], ['   ' + where, '#c8d0e8'], ['   ' + orders + ' · ' + waits, '#c8d0e8'],
            ['   carácter: ' + (own.length ? own.join(', ') : 'el de su semilla'), '#9aa4c0']];
    }
    function draw() {
        const list = Followers.snapshot().filter(c => c.visible || c.status === 'down').map(linesOf).filter(l => l.length);
        const lines = list.length ? [].concat(...list) : [['Compañeros: ninguno en el mapa', '#ffffff']];
        const probe = sprite.bitmap;
        probe.fontSize = FONT;
        const w = Math.min(Graphics.width - 2 * PAD, Math.ceil(Math.max(...lines.map(l => probe.measureTextWidth(l[0])))) + 2 * PAD), h = lines.length * LINE + 2 * PAD;
        if (probe.width < w || probe.height < h) { probe.baseTexture.destroy(); sprite.bitmap = new Bitmap(Math.max(w, probe.width), Math.max(h, probe.height)); }
        const b = sprite.bitmap;
        b.clear();
        b.fontSize = FONT; b.outlineWidth = 3; b.outlineColor = 'rgba(0, 0, 0, 0.8)';
        b.fillRect(0, 0, w, h, 'rgba(12, 16, 36, 0.78)');
        lines.forEach((l, i) => { b.textColor = l[1]; b.drawText(l[0], PAD, PAD + i * LINE, Math.ceil(b.measureTextWidth(l[0])) + 2, LINE); }); // (never narrowed: what does not fit is cut)
        sprite.setFrame(0, 0, w, h);
        sprite.x = PAD; sprite.y = Graphics.height - h - PAD;
    }
    function drop() {
        if (!sprite) return;
        if (sprite.parent) sprite.parent.removeChild(sprite);
        sprite.bitmap.baseTexture.destroy();
        sprite = null;
    }
    function update(scene) {
        if (!on || !Followers.active()) return drop();
        if (!sprite) { sprite = new Sprite(new Bitmap(320, 80)); scene.addChild(sprite); draw(); }
        else if (Graphics.frameCount % EVERY === 0) draw();
    }

    function install() {
        if (!TEST) return;
        document.addEventListener('keydown', e => {
            if (e.keyCode !== P.panelKey || e.ctrlKey || e.altKey || !(SceneManager._scene instanceof Scene_Map)) return;
            e.preventDefault();
            on = !on;
        });
        const main0 = Scene_Map.prototype.updateMainMultiply, terminate0 = Scene_Map.prototype.terminate; // (`update` is SAOR DOMINA's, which checks nobody wraps it)
        Scene_Map.prototype.updateMainMultiply = function () { main0.call(this); update(this); };
        Scene_Map.prototype.terminate = function () { drop(); terminate0.call(this); };
    }
    // For the tests: whether it is shown, and its lines as they would be drawn now.
    const snapshot = () => ({ shown: !!sprite, lines: Followers.snapshot().filter(c => c.visible || c.status === 'down').map(linesOf).filter(l => l.length).map(l => l.map(x => x[0])) });
    return { install, snapshot };
});

// ---- mv/say.js
// What a companion says as it gives its place to another (0.6.0): a strip of talk over the map, its face on the left and its line beside
// it, on a dark band that fades out to the right; abajo, in the middle or arriba, as the phrase says (PERPLO F7 edits them, on this
// same strip drawn by the game). It never stops the game: nothing waits for it nor for a key; it comes in, stays to be read and goes.
// The text is written as the game writes any text (Window_Base: colours, icons, names, and the codes of PERPLO_MESSAGE_CORE), never
// squeezed: a line wider than the strip slides in a loop from the left. A message of an event hides it at once; gone with the map.
// Until 0.5.3 a panel drawn here; the user (13-12 and 14-12-2026) wanted this strip.
PERPLO.Core.define('dc/say', ['dc/followers'], function (Followers) {
    const READ = 90, PER_LETTER = 3, MOST = 300; // ticks it stays: READ + PER_LETTER each letter, MOST at most (if it slides: until its end was read)
    const FADE = 10, SLIDE = 20;                  // it comes in (and goes) in FADE ticks, from SLIDE px to the left
    const WIDTH = 0.72, MIN_H = 72, PAD = 10, MARGIN = 12, SOLID = 0.62, DARK = 0.72, ROOM = 0.86; // the band: of the screen's width; solid to SOLID, then fading; the text up to ROOM
    const SPEED = 2, STILL = 60, GAP = 72;         // a line that does not fit: px a tick, after STILL ticks, GAP px between its turns
    const NAME_BOX = /\\N[1-5CR]?<[^>]*>/gi;       // (a name box of «Mostrar texto»: there is none here)

    // A face that is not in img/faces would stop the game: MV's loader gives up on it with its error screen (as with an event's message
    // with that face). So each face is looked for first, without that loader, and a phrase whose face is not there is said without it
    // (told once in PERPLO's diagnostics).
    const faces = {}; // name → 'ok' | 'none' | the Bitmap looking for it
    const FOUND = ['purged', 'requestCompleted', 'decryptCompleted', 'loaded']; // (MV 1.6: a picture loaded but not decoded is «purged»)
    function faceOf(name) {
        if (!name) return 'ok';
        let f = faces[name];
        if (typeof f === 'string') return f;
        if (!f) { f = faces[name] = new Bitmap(); f._requestImage('img/faces/' + name + '.png'); } // (no _decodeAfterRequest: no loader, no error screen)
        if (FOUND.indexOf(f._loadingState) >= 0) return (faces[name] = 'ok');
        if (f._loadingState !== 'error') return 'wait';
        const text = 'El rostro «' + name + '» de una frase no está en img/faces: la frase sale sin rostro';
        if (window.PERPLO && PERPLO.Diagnostics) PERPLO.Diagnostics.warn('COMPANIONS', text); else console.warn('[DOMINA_COMPANIONS] ' + text);
        return (faces[name] = 'none');
    }

    // What writes the text: a window never shown, whose contents are the strip's picture of it (so the text is the game's own). One
    // for every strip (made the first time one is asked for): a strip may outlive its map for a while, so it carries no window of
    // its own (nor pictures, once its map is left), and neither does each picture of PERPLO F7.
    let writer = null;
    const writerOf = () => writer || (writer = new Window_CompanionStripText());
    function Window_CompanionStripText() { this.initialize.apply(this, arguments); }
    Window_CompanionStripText.prototype = Object.create(Window_Base.prototype);
    Window_CompanionStripText.prototype.constructor = Window_CompanionStripText;
    Window_CompanionStripText.prototype.initialize = function () { Window_Base.prototype.initialize.call(this, 0, 0, 64, 64); };
    Window_CompanionStripText.prototype.lineSize = function (line) { // [width, height] of a line as it is written
        const was = this.contents;
        this.contents = this._probe || (this._probe = new Bitmap(8, 8));
        const w = Math.ceil(this.drawTextEx(line, 0, 16)); // (written beyond its 8 px: nothing is seen, its width is told)
        const h = this.calcTextHeight({ text: this.convertEscapeCharacters(line), index: 0 }, false);
        this.contents = was;
        return [w, h];
    };

    function Sprite_CompanionStrip() { this.initialize.apply(this, arguments); }
    Sprite_CompanionStrip.prototype = Object.create(Sprite.prototype);
    Sprite_CompanionStrip.prototype.constructor = Sprite_CompanionStrip;
    Sprite_CompanionStrip.prototype.initialize = function () {
        Sprite.prototype.initialize.call(this);
        this._back = new Sprite();
        this._face = new Sprite();
        this._text = new Sprite();
        this._writer = writerOf();
        [this._back, this._face, this._text].forEach(s => this.addChild(s));
        this._says = Followers.speech(); // (what was being said before it was made is not said again)
        this._phase = ''; // '' | 'in' | 'hold' | 'out'
        this._t = 0;
        this.alpha = 0;
        this.visible = false;
    };
    // Puts a phrase on it: {face, faceIndex, position, text}. False while its face, the window's skin (its colours) or the icons are
    // still loading (asked again). still: drawn at once, there, without coming in nor going (PERPLO F7's picture of it).
    //   Its face is put on it loaded, so that it comes in with the text, not after it.
    Sprite_CompanionStrip.prototype.show = function (m, still) {
        const face = faceOf(m.face), wr = this._writer;
        if (face === 'wait' || !wr.windowskin.isReady() || !ImageManager.loadSystem('IconSet').isReady()) return false;
        const picture = face === 'ok' && m.face ? ImageManager.loadFace(m.face) : null;
        if (picture && !picture.isReady()) return false;
        const lines = String(m.text || '').replace(NAME_BOX, '').split('\n').slice(0, 2), sizes = lines.map(l => wr.lineSize(l));
        const textW = Math.max(1, ...sizes.map(s => s[0])), textH = sizes.reduce((a, s) => a + s[1], 0);
        const W = Math.round(Graphics.boxWidth * WIDTH), H = Math.max(MIN_H, textH + PAD * 2), withFace = !!picture;
        const tx = withFace ? H + 14 : 18, room = Math.round(W * ROOM) - tx, slides = textW > room;
        this.drawBand(W, H);
        if (withFace) {
            const i = m.faceIndex | 0, fw = Window_Base._faceWidth, fh = Window_Base._faceHeight;
            this._face.bitmap = picture;
            this._face.setFrame((i % 4) * fw, Math.floor(i / 4) * fh, fw, fh);
            this._face.scale.x = this._face.scale.y = H / fh;
            this._face.x = 0;
        }
        this._face.visible = withFace;
        // the text (twice, one turn after the other, if it slides)
        const bw = slides ? textW * 2 + GAP : textW, b = new Bitmap(bw, Math.max(1, textH));
        wr.contents = b;
        let y = 0;
        lines.forEach((l, k) => { wr.drawTextEx(l, 0, y); if (slides) wr.drawTextEx(l, textW + GAP, y); y += sizes[k][1]; });
        wr.contents = null;
        this._text.bitmap = b;
        this._text.x = tx;
        this._text.y = Math.round((H - textH) / 2);
        this._room = room;
        this._turn = slides ? textW + GAP : 0;
        this._scroll = 0;
        this._text.setFrame(0, 0, Math.min(bw, room), b.height);
        // where: as «Mostrar texto» (0 arriba, 1 in the middle, 2 abajo)
        const pos = m.position === undefined ? 2 : m.position, ox = (Graphics.width - Graphics.boxWidth) / 2, oy = (Graphics.height - Graphics.boxHeight) / 2;
        this._baseX = ox;
        this.y = oy + (pos === 0 ? MARGIN : pos === 1 ? Math.round((Graphics.boxHeight - H) / 2) : Graphics.boxHeight - H - MARGIN);
        this._size = { w: W, h: H, face: withFace, textW, textH, tx };
        const letters = lines.join('').replace(/\\[A-Z]+(\[[^\]]*\]|<[^>]*>)?|\\./gi, '').length;
        this._hold = Math.max(Math.min(MOST, READ + PER_LETTER * letters), slides ? STILL + Math.ceil((textW - room) / SPEED) + READ : 0); // (sliding, its end seen a while)
        this.visible = true;
        if (still) { this._phase = ''; this.alpha = 1; this.x = ox; }
        else { this._phase = 'in'; this._t = 0; this.alpha = 0; this.x = ox - SLIDE; }
        return true;
    };
    // the band: dark, solid on its left, fading out to the right
    Sprite_CompanionStrip.prototype.drawBand = function (W, H) {
        const b = this._back.bitmap && this._back.bitmap.width === W && this._back.bitmap.height === H ? this._back.bitmap : new Bitmap(W, H);
        b.clear();
        const solid = Math.round(W * SOLID), dark = 'rgba(0, 0, 0, ' + DARK + ')';
        b.fillRect(0, 0, solid, H, dark);
        b.gradientFillRect(solid, 0, W - solid, H, dark, 'rgba(0, 0, 0, 0)');
        this._back.bitmap = b;
    };
    // where it is drawn, for PERPLO F7: the band, the face and the text, in the screen's pixels
    Sprite_CompanionStrip.prototype.layout = function () {
        const s = this._size;
        if (!s) return null;
        return { x: this.x, y: this.y, w: s.w, h: s.h, face: s.face ? { x: this.x, y: this.y, w: s.h, h: s.h } : null, text: { x: this.x + s.tx, y: this.y + this._text.y, w: Math.min(s.textW, this._room), h: s.textH } };
    };
    Sprite_CompanionStrip.prototype.isSaying = function () { return this.visible && this._phase !== ''; };
    // gone at once, nothing left of it
    Sprite_CompanionStrip.prototype.hush = function () {
        this._phase = '';
        this.alpha = 0;
        this.visible = false;
    };
    // its map is left: what it drew is let go. What was said is kept: the same map comes back after a menu (PERPLO keeps it), and
    // the phrase it was saying is not said again.
    Sprite_CompanionStrip.prototype.release = function () {
        this.hush();
        this._text.bitmap = this._back.bitmap = this._face.bitmap = null;
        this._size = null;
    };
    Sprite_CompanionStrip.prototype.update = function () {
        Sprite.prototype.update.call(this);
        if (typeof $gameMessage !== 'undefined' && $gameMessage.isBusy()) { if (this._phase) this.hush(); return; } // an event speaks: it says nothing over it
        const says = Followers.speech();
        if (says && says !== this._says && says.msg && this.show(says.msg, false)) this._says = says;
        if (!this._phase) return;
        this._t++;
        if (this._phase === 'in') {
            const f = Math.min(1, this._t / FADE);
            this.alpha = f;
            this.x = this._baseX - SLIDE * (1 - f) * (1 - f);
            if (f >= 1) { this._phase = 'hold'; this._t = 0; }
        } else if (this._phase === 'hold') {
            if (this._turn && this._t > STILL) { // the line that does not fit: slides on, and its start comes in again behind its end
                this._scroll = (this._scroll + SPEED) % this._turn;
                this._text.setFrame(this._scroll, 0, Math.min(this._text.bitmap.width - this._scroll, this._room), this._text.bitmap.height);
            }
            if (this._t >= this._hold) { this._phase = 'out'; this._t = 0; }
        } else {
            this.alpha = Math.max(0, 1 - this._t / FADE);
            if (this.alpha <= 0) this.hush();
        }
    };

    // On the map, over it and under the game's windows (its messages, its menus).
    function install() {
        const create0 = Scene_Map.prototype.createAllWindows;
        Scene_Map.prototype.createAllWindows = function () {
            create0.call(this);
            this._dcSay = new Sprite_CompanionStrip();
            this.addChildAt(this._dcSay, this.children.indexOf(this._windowLayer));
        };
        // leaving the map (a menu, another map): it is not left in the picture behind the menu
        const terminate0 = Scene_Map.prototype.terminate;
        Scene_Map.prototype.terminate = function () {
            if (this._dcSay) this._dcSay.release();
            terminate0.call(this);
        };
    }
    return { install, Strip: Sprite_CompanionStrip, Writer: Window_CompanionStripText };
});

// ---- mv/spells.js
// The spells of a companion (0.11.0; the user, 16-12-2026: «que haya un apartado como en el menu general del lider donde solamente se pueda
// equipar dos habilidades, como el lider y que sea muy random o depende de la configuracion que se le dé en PERPLO F7 como use estas»).
// It has the leader's spell keys (Y, I: those SAOR DOMINA's controls say are a spell's), each with one of the spells of SAOR DOMINA it
// has learned (a skill with <SAOR Spell> it can cast on the map: party.spells) or empty. They are SAOR DOMINA's own keys of that actor
// (spellSlots / setSpellSlot, kept in the save): the same when it leads (handover: also the first time). Until the player sets one in its sheet (Enter → Formación →
// it → Hechizos), the keys PERPLO F7 gives it (companions.json, «magic.keys»), else none: an ally casts nothing it was not given. When
// it fights it casts those of its keys that are ready at the enemy, as «magic.use» says (else the parameter): at random, each key in
// turn, the first key before the second, or only with half its magic or more; and only «magic.often» of every 100 times it could.
// Only one that reaches the enemy from where it stands counts (by turns, the next key that does).
// Heals of the party (dc/care: Curar...) are no key's: it uses them on whoever is hurt, as before.
PERPLO.Core.define('dc/spells', ['dc/params', 'dc/config'], function (P, Config) {
    const party = () => (typeof SAOR !== 'undefined' && SAOR.DOMINA && SAOR.DOMINA.API && SAOR.DOMINA.API.party) || null;
    const api = () => (typeof SAOR !== 'undefined' && SAOR.DOMINA && SAOR.DOMINA.API && SAOR.DOMINA.API.spellSlots ? SAOR.DOMINA.API : null);
    // The spell keys (1..4) in their order, and the name each one has now («Y»).
    const keys = () => { const a = api(); return a ? [1, 2, 3, 4].filter(n => !a.keyKind || a.keyKind(n) === 'spell') : []; };
    const keyName = n => { const a = api(); return a && a.spellKey ? a.spellKey(n) : String(n); };
    // The spells it can put on a key: SAOR DOMINA's it has learned and can cast on the map ({skillId, spell, name, iconIndex, ready}).
    const known = actor => { const p = party(); return p && p.spells && actor ? p.spells(actor.actorId()) : []; };
    // The SAOR DOMINA spell on each of its keys (an id or null), in the order of keys(): its own, else PERPLO F7's, else none.
    function onKeys(actor) {
        const a = api(), ks = keys();
        if (!a || !actor) return ks.map(() => null);
        if (actor._saorSpells) { const all = a.spellSlots(actor); return ks.map(n => all[n - 1] || null); }
        const given = Config.magic(actor.actorId()).keys || [];
        return ks.map((n, i) => given[i] || null);
    }
    // Puts that spell (an id, or null: empty) on its i-th key (as keys() goes); from PERPLO F7's on the others, the first time.
    function setKey(actor, i, id) {
        const a = api(), ks = keys();
        if (!a || !actor || i < 0 || i >= ks.length) return false;
        if (!actor._saorSpells) onKeys(actor).forEach((was, j) => a.setSpellSlot(actor, ks[j], was)); // (its own from now on)
        a.setSpellSlot(actor, ks[i], id || null);
        return true;
    }
    // How it uses them: {use, often (0..100)}.
    function useOf(actor) {
        const m = Config.magic(actor.actorId());
        return { use: m.use || P.spellUse, often: m.often !== undefined ? m.often : P.spellOften };
    }
    // The spells of its keys it may cast now (learned, payable, off its wait, it not busy) and that reach its enemy from where it stands
    // (reaches(spell): how to aim it, or null; none given: all), in the order it would try them, as its use says (b: its mind on the
    // map, which remembers the key of its last spell, b.spellKey). [] if none is ready and reaches; null if one does but it does not
    // cast this time («often», or saving its magic): then it waits before it thinks of it again. Its own roll (rand; else Math.random),
    // not its character's: having spells does not change how it fights.
    function ready(actor, b, rand, reaches) {
        const on = onKeys(actor), list = known(actor), how = useOf(actor), r = rand || Math.random;
        const mine = [];
        on.forEach((id, i) => {
            const s = id && list.find(x => x.spell === id && x.ready), aim = s && (reaches ? reaches(s) : true);
            if (aim) mine.push({ i, s, aim });
        });
        if (!mine.length) return [];
        if (r() * 100 >= how.often || (how.use === 'save' && actor.mmp > 0 && actor.mp < actor.mmp / 2)) return null;
        if (how.use === 'random') { for (let i = mine.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [mine[i], mine[j]] = [mine[j], mine[i]]; } }
        else if (how.use === 'turns' && b && b.spellKey !== undefined) { const k = mine.findIndex(x => x.i > b.spellKey); if (k > 0) mine.push(...mine.splice(0, k)); }
        return mine.map(x => Object.assign({ key: x.i, aim: x.aim }, x.s));
    }
    // One who takes the lead, or leaves it, keeps the keys it had (DOMINA's own of that actor from then on): a companion's (PERPLO F7's,
    // or none) when it leads; the leader's (the controls', if he never chose) when he follows.
    function handover(was, now) {
        const a = api(), ks = keys();
        if (!a) return;
        if (now && !now._saorSpells) onKeys(now).forEach((id, j) => a.setSpellSlot(now, ks[j], id));
        if (was && was !== now && !was._saorSpells) { const all = a.spellSlots(was); ks.forEach(n => a.setSpellSlot(was, n, all[n - 1] || null)); }
    }
    return { keys, keyName, known, onKeys, setKey, useOf, ready, handover };
});

// ---- mv/sprites.js
// How a companion is drawn. One with a DOMINA_ sheet: the cell of its clip (walk, run, idle, celebrate, swim, climb, death) that
// SAOR DOMINA picks for it (SAOR.DOMINA.API.party.frame), on its feet like the leader; striking or hurt, the cell of its blow with
// its weapon in its hand (party.fightFrame). One with a drawing of RPG Maker: as RPG Maker draws it.
// It is a Sprite_Character, so what SAOR DOMINA does to every character sprite (the screen's pixel grid with the map's zoom,
// tints) is done to it too. It comes in with a fade when it reappears near the leader.
PERPLO.Core.define('dc/sprites', ['dc/followers', 'dc/icons'], function (Followers, Icons) {
    const HEAD = -68, LYING = -34; // where its icon stands: over the head of a DOMINA sheet's body, and over one lying down
    const party = () => SAOR.DOMINA.API.party;

    function Sprite_Companion() { this.initialize.apply(this, arguments); }
    Sprite_Companion.prototype = Object.create(Sprite_Character.prototype);
    Sprite_Companion.prototype.constructor = Sprite_Companion;
    Sprite_Companion.prototype.initMembers = function () {
        Sprite_Character.prototype.initMembers.call(this);
        this._dcHand = new Sprite();   // beside it among the characters, a hair in front or behind: what it holds as it strikes
        this._dcWeapon = new Sprite();
        this._dcWeapon.visible = false;
        this._dcHand.addChild(this._dcWeapon);
        this.addChild(this._dcIcon = new Icons.Sprite_CompanionIcon());
    };

    // the cell to draw now, or null (MV draws it: no DOMINA sheet, or not seen, or MV moves the party now)
    Sprite_Companion.prototype.look = function () {
        const f = this._character, a = f.actor();
        this._dcWeapon.visible = false;
        this._dcPose = null;
        if (!a || !f.isVisible() || !Followers.active() || !f.characterName()) return null;
        const p = this._dcPose = Followers.pose(f), api = party(), name = f.characterName(), id = a.actorId();
        const bitmap = this._dcImage ? this.bitmap : null;
        return (p.clip !== 'death' && api.fightFrame(id, name, p.facing, bitmap, this._dcWeapon)) || api.frame(id, name, p.clip, p.facing, p.tick, bitmap) || (p.clip !== 'walk' && p.clip !== 'run' ? api.frame(id, name, 'stand', p.facing, 0, bitmap) : api.frame(id, name, 'walk', p.facing, p.tick, bitmap));
    };

    Sprite_Companion.prototype.updateBitmap = function () {
        const look = this._dcLook = this.look();
        if (!look) {
            if (this._dcImage) { this._dcImage = null; this._characterName = null; this.anchor.x = 0.5; this.anchor.y = 1; } // back to MV's drawing: let it load its own
            return Sprite_Character.prototype.updateBitmap.call(this);
        }
        if (this._dcImage !== look.image) {
            this._dcImage = look.image;
            this.bitmap = party().loadBitmap(look.image);
            this._characterName = null; // (MV's own drawing is made again if it comes back)
        }
    };
    Sprite_Companion.prototype.updateFrame = function () {
        const look = this._dcLook;
        this._saorBob = 0; // (0.10.0) still in the water it bobs as the leader (SAOR DOMINA draws _saorBob: the drawing only, never its feet)
        if (!look) return Sprite_Character.prototype.updateFrame.call(this);
        const bob = this._dcPose && this._dcPose.bob, api = party();
        if (bob && api.tick) this._saorBob = Math.round(Math.sin(api.tick() * 2 * Math.PI / bob.ticks) * bob.px);
        const r = look.rect;
        this.setFrame(r.x, r.y, r.width, r.height);
        this.anchor.x = look.origin.x / r.width; // on its feet whatever the size of the cell
        this.anchor.y = look.origin.y / r.height;
        if (this._upperBody) { this._upperBody.visible = false; this._lowerBody.visible = false; } // (left from MV's drawing in a bush)
    };
    // the half body in a bush is cut from MV's cells: not from a sheet's
    Sprite_Companion.prototype.updateHalfBodySprites = function () {
        if (!this._dcLook) return Sprite_Character.prototype.updateHalfBodySprites.call(this);
        if (this._upperBody) { this._upperBody.visible = false; this._lowerBody.visible = false; }
    };
    Sprite_Companion.prototype.updateOther = function () {
        Sprite_Character.prototype.updateOther.call(this);
        const f = this._character, a = f.actor(), p = Followers.active() && a ? Followers.pose(f) : null, hand = this._dcHand;
        if (p && p.fade < 1) this.opacity = Math.round(this.opacity * p.fade);
        const seen = !!p && f.isVisible(), head = !this._dcLook ? -this.patternHeight() : seen && p.clip === 'death' ? LYING : HEAD;
        if (seen) this._dcIcon.show(Followers.statusOf(a), head); else this._dcIcon.visible = false;
        hand.visible = this.visible && this._dcWeapon.visible;
        if (!hand.visible) return;
        if (!hand.parent && this.parent) this.parent.addChild(hand);
        hand.x = this.x; hand.y = this.y + (this._dcWeapon.behind ? -0.01 : 0.01); hand.z = this.z; hand.opacity = this.opacity;
    };

    // The spriteset makes MV's sprites for the followers; each becomes a companion's, in its place among the characters. (Right
    // after they are made, in createShadow, which comes next: createCharacters is SAOR DOMINA's, which checks nobody wraps it.)
    function install() {
        const shadow0 = Spriteset_Map.prototype.createShadow;
        Spriteset_Map.prototype.createShadow = function () {
            shadow0.call(this);
            if (!this._characterSprites) return;
            this._characterSprites.forEach((old, i) => {
                if (!(old._character instanceof Game_Follower) || old instanceof Sprite_Companion) return;
                const s = new Sprite_Companion(old._character), at = this._tilemap.children.indexOf(old);
                this._characterSprites[i] = s;
                if (at >= 0) { this._tilemap.removeChild(old); this._tilemap.addChildAt(s, at); } else this._tilemap.addChild(s);
            });
        };
    }
    window.Sprite_Companion = Sprite_Companion;
    return { install, Sprite_Companion };
});

// ---- mv/wheel.js
// Tab (SAOR DOMINA leaves it to this plugin while the companions are on the map): tapped, the next one leads, as always; held, the
// wheel of dc/choose, drawn here over the map. With «El juego espera» the map stands still while it is open (DOMINA asks:
// holdsWorld). With only one who could take the place there is nothing to choose: Tab gives it at once.
// DOMINA asks only on the tick the key goes down, and not while he strikes, rolls or casts: a Tab that goes down then waits for him
// (0.4.1; the user, 13-12-2026: held in a fight, nothing ever happened). Still held when he can, it is held; let go, a tap that
// waits TAP_TICKS at most.
PERPLO.Core.define('dc/wheel', ['dc/choose', 'dc/params'], function (Choose, P) {
    const party = () => SAOR.DOMINA.API.party;
    const WAIT = 20;                          // ticks a choice waits for a moment in which he can leave the place (the end of a blow)
    const TAP_TICKS = 30;                     // ticks a tap made in a blow or a roll waits for him (a roll is ~19, a blow ~16)
    const AT = { left: [-170, 0], up: [0, -150], right: [170, 0] }, DISC = 58, SLIDE = 8;
    let held = null, want = null, sprite = null, waiting = 0, taken = -1; // waiting: -1 Tab down and not taken yet, n > 0 a tap, n ticks more
    const tone = (name, otherwise) => (PERPLO.Theme && PERPLO.Theme.token(name)) || otherwise; // the skin of the menus

    // the others of the party who have a sheet to lead with, in the party's order
    const others = () => $gameParty.battleMembers().slice(1).filter(a => party().body(a.actorId())).map(a => ({ id: a.actorId(), can: party().canLead(a.actorId()) }));

    // DOMINA, each tick in which Tab could change the leader (pressed: it went down this frame).
    function tab(pressed) {
        if (want) { const id = want.id; if (!party().swapReady()) return false; want = null; return party().lead(id); }
        if (held || !(pressed || waiting)) return false;
        waiting = 0; taken = Graphics.frameCount;
        if (others().filter(o => o.can).length < 2) return party().lead(0);
        held = Choose.create(); // (a tap that waited: Tab is up already, and the next frame makes it a tap)
        return false;
    }

    // Each frame of the map, before it moves.
    function update(scene) {
        if (want && --want.left <= 0) want = null;
        if (!scene.isActive() || $gameMap.isEventRunning()) waiting = 0; // (not kept through an event or a menu)
        else if (Input.isTriggered('tab') && !held && taken !== Graphics.frameCount) waiting = -1;
        else if (waiting < 0 && !Input.isPressed('tab')) waiting = TAP_TICKS;
        else if (waiting > 0) waiting--;
        if (held) {
            const was = held;
            if (!scene.isActive() || $gameMap.isEventRunning() || party().leaderHidden() || SceneManager.isSceneChanging()) held = null;
            else act(scene, Choose.step(held, { down: Input.isPressed('tab'), dir: { 2: 'down', 4: 'left', 6: 'right', 8: 'up' }[Input.dir4] || null, back: Input.isTriggered('cancel') || Input.isTriggered('shift'), others: others() }));
            if (!held && was.open && sprite) sprite.leave();
        }
        if (sprite) { sprite.refresh(held); if (sprite.gone()) drop(); }
    }
    function act(scene, did) {
        if (did === 'open') { drop(); scene.addChild(sprite = new Sprite_Wheel(others())); SoundManager.playCursor(); }
        else if (did === 'pick') SoundManager.playCursor();
        else if (did === 'no') SoundManager.playBuzzer();
        else if (did === 'close') { held = null; SoundManager.playCancel(); }
        else if (did) { held = null; want = { id: did.lead, left: WAIT }; }
    }
    function drop() {
        if (!sprite) return;
        if (sprite.parent) sprite.parent.removeChild(sprite);
        sprite.release(); sprite = null;
    }

    // ---- how it looks: a veil over the map, the one who leads in the middle, the others round him, each in a disc with its name under
    // it and its life; the one picked bigger, with the accent of the skin and walking. No texts but their names (the database's). ----
    function disc(size, on) {
        const b = new Bitmap(size * 2 + 8, size * 2 + 8), c = b._context, m = size + 4, g = c.createLinearGradient(0, 4, 0, m * 2);
        g.addColorStop(0, tone('panelTop', '#2a3f9a')); g.addColorStop(1, tone('panelBottom', '#101a4a'));
        c.beginPath(); c.arc(m, m, size, 0, Math.PI * 2); c.fillStyle = g; c.fill();
        c.lineWidth = on ? 5 : 3; c.strokeStyle = on ? tone('accent', '#e9c349') : tone('border', '#8c7434'); c.stroke();
        b._setDirty();
        return b;
    }
    function nameOf(actor) {
        const b = new Bitmap(1, 1); b.fontSize = 22;
        const w = Math.ceil(b.measureTextWidth(actor.name())) + 12; // (as wide as it is: never squeezed)
        b.resize(w, 32); b.fontSize = 22; b.textColor = tone('text', '#ffffff'); b.outlineColor = 'rgba(0,0,0,0.85)'; b.outlineWidth = 5;
        b.drawText(actor.name(), 0, 0, w, 32, 'center');
        return b;
    }
    function lifeOf(actor) {
        const b = new Bitmap(64, 8), k = actor.hp / Math.max(1, actor.mhp);
        b.fillRect(0, 0, 64, 8, 'rgba(0,0,0,0.75)');
        b.fillRect(1, 1, Math.max(actor.hp > 0 ? 1 : 0, Math.round(62 * k)), 6, k <= P.weakAt ? tone('negative', '#e0493a') : tone('positive', '#58c264'));
        return b;
    }
    function Sprite_Wheel() { this.initialize.apply(this, arguments); }
    Sprite_Wheel.prototype = Object.create(Sprite.prototype);
    Sprite_Wheel.prototype.constructor = Sprite_Wheel;
    Sprite_Wheel.prototype.initialize = function (list) {
        Sprite.prototype.initialize.call(this);
        this._t = 0; this._out = 0;
        this._veil = new Sprite(new Bitmap(Graphics.width, Graphics.height));
        this._veil.bitmap.fillAll('#000000');
        this.addChild(this._veil);
        this._ones = [this.one($gameParty.leader(), null, true)].concat(list.map((o, i) => this.one($gameActors.actor(o.id), Choose.sideOf(list, i), o.can)));
    };
    Sprite_Wheel.prototype.one = function (actor, side, can) {
        const s = new Sprite(), add = (bitmap, y) => { const k = new Sprite(bitmap); k.anchor.set(0.5, y === undefined ? 0.5 : 0); if (y !== undefined) k.y = y; s.addChild(k); return k; };
        Object.assign(s, { actor, side, can, plain: add(disc(DISC, false)), gold: add(disc(DISC, true)), body: new Sprite() });
        s.body.scale.set(1.2, 1.2); s.body.y = 36;
        s.addChild(s.body);
        if (side) { add(lifeOf(actor), 42); add(nameOf(actor), DISC + 4); }
        if (!can) { s.body.setColorTone([-60, -60, -60, 255]); s.alpha = 0.7; }
        this.addChild(s);
        return s;
    };
    Sprite_Wheel.prototype.refresh = function (w) {
        this._t++;
        if (this._out) this._out++;
        const k = Math.min(1, this._t / SLIDE), ease = 1 - (1 - k) * (1 - k), seen = this._out ? Math.max(0, 1 - this._out / SLIDE) : k, pick = w ? w.pick : this._pick;
        this._pick = pick;
        this._veil.alpha = 0.5 * seen;
        this._ones.forEach(s => {
            const on = s.side ? pick === s.actor.actorId() : !pick, to = s.side ? AT[s.side] : [0, 0], big = s.side ? (on ? 1.15 : 1) : 0.85;
            s.x = Math.round(Graphics.width / 2 + to[0] * ease); s.y = Math.round(Graphics.height / 2 + to[1] * ease);
            s.scale.x = s.scale.y = s.scale.x + (big - s.scale.x) * 0.35;
            s.alpha = (s.can ? 1 : 0.7) * seen; s.gold.visible = on; s.plain.visible = !on;
            const api = party(), id = s.actor.actorId(), name = s.actor.characterName(), bitmap = s.image ? s.body.bitmap : null;
            const look = (on && s.side && api.frame(id, name, 'walk', 'down', this._t, bitmap)) || api.frame(id, name, 'stand', 'down', 0, bitmap);
            if (!look) return;
            if (s.image !== look.image) { s.image = look.image; s.body.bitmap = api.loadBitmap(look.image); }
            s.body.setFrame(look.rect.x, look.rect.y, look.rect.width, look.rect.height);
            s.body.anchor.set(look.origin.x / look.rect.width, look.origin.y / look.rect.height);
        });
    };
    Sprite_Wheel.prototype.leave = function () { this._out = 1; };
    Sprite_Wheel.prototype.gone = function () { return this._out > SLIDE; };
    // its own drawings go from the card's memory (the sheets are everybody's)
    Sprite_Wheel.prototype.release = function () {
        this._veil.bitmap.baseTexture.destroy();
        this._ones.forEach(s => s.children.forEach(c => { if (c !== s.body && c.bitmap) c.bitmap.baseTexture.destroy(); }));
    };

    function install() {
        const main0 = Scene_Map.prototype.updateMainMultiply, terminate0 = Scene_Map.prototype.terminate; // (`update` is SAOR DOMINA's, which checks nobody wraps it)
        Scene_Map.prototype.updateMainMultiply = function () { update(this); main0.call(this); };
        Scene_Map.prototype.terminate = function () { held = want = null; waiting = 0; drop(); terminate0.call(this); };
    }
    const isOpen = () => !!held && held.open;
    // For the tests and other plugins: {open, pick, others: [{id, can, side}]}.
    const snapshot = () => ({ open: isOpen(), pick: held ? held.pick : 0, others: others().map((o, i, l) => Object.assign(o, { side: Choose.sideOf(l, i) })) });
    return { install, tab, isOpen, stops: () => isOpen() && P.wheelStops, snapshot };
});

// ---- boot.js
// In the game (not in the tests): DOMINA_COMPANIONS switched on, and SAOR.DOMINA.Companions, its public part. Without SAOR DOMINA
// 0.92.0 or more (its SAOR.DOMINA.API.party, with .stamina) the game stops at its start with a message that says so.
(function () {
    'use strict';
    if (typeof Game_Map === 'undefined') return;
    if (!(window.SAOR && SAOR.DOMINA && SAOR.DOMINA.API && SAOR.DOMINA.API.party && SAOR.DOMINA.API.party.stamina)) {
        Scene_Boot.prototype.create = function () {
            const e = new Error('Falta SAOR DOMINA 0.92.0 o más: tiene que estar encendido y antes de DOMINA_COMPANIONS en el Gestor de plugins.');
            e.name = 'DOMINA_COMPANIONS';
            throw e;
        };
        return;
    }
    const Followers = PERPLO.Core.require('dc/followers'), Orders = PERPLO.Core.require('dc/orders');
    Orders.install();
    Followers.install();
    PERPLO.Core.require('dc/sprites').install();
    PERPLO.Core.require('dc/say').install();
    PERPLO.Core.require('dc/menu').install();
    PERPLO.Core.require('dc/panel').install();
    const Wheel = PERPLO.Core.require('dc/wheel');
    const Config = PERPLO.Core.require('dc/config');
    Wheel.install();
    SAOR.DOMINA.Companions = Object.freeze({
        VERSION: '0.11.0',
        API_VERSION: 1,
        active: Followers.active,     // whether the companions are seen and moved now
        snapshot: Followers.snapshot, // [{actorId, visible, x, y, moving, facing, mode, run, stuck, edge, leaping, medium, fade, pose, status, says, foe, hp...}] for each follower
        slot: PERPLO.Core.require('dc/icons').slot, // (1..3) → {actorId, name, hp, mhp, mp, mmp, status, icon} of that companion, or null (the HUD's pieces ask for it)
        wheel: Wheel.snapshot,        // {open, pick, others: [{id, can, side}]}: the wheel of Tab
        walking: Followers.walking,   // whether one is walking in to take the leader's place (Tab)
        tactics: actorId => Orders.of($gameActors.actor(actorId)), // {attitude, distance, low} of that one (its sheet: Enter → Formación)
        setTactics: (actorId, t) => Orders.set($gameActors.actor(actorId), Object.assign(Orders.of($gameActors.actor(actorId)), t)),
        // (0.10.0) whether that one is retired («Retirar»: off the map, out of the fights and of Tab), and to retire it or not
        retired: actorId => Orders.retired($gameActors.actor(actorId)),
        setRetired: (actorId, on) => Orders.setRetired($gameActors.actor(actorId), on),
        formation: Orders.formation,  // 'group' or 'line', for all of them
        setFormation: Orders.setFormation,
        // its character (0.5.0): data/saor_domina/companions.json, as the game read it (dc/persona says what each trait does)
        traits: actorId => Config.traits(actorId), // {attention, prudence, ...} 0..100, or null: as its seed makes it
        config: Object.freeze({ errors: Config.errors, revision: Config.revision, reload: Config.reload }),
        panel: PERPLO.Core.require('dc/panel').snapshot, // the panel of test play (its key, F10 by default): {shown, lines}
        params: PERPLO.Core.require('dc/params')
    });
    if (PERPLO.provide) PERPLO.provide('DOMINA_COMPANIONS', '0.11.0', 1, ['companions.follow', 'companions.walkIn', 'companions.celebrate', 'companions.fight', 'companions.hud', 'companions.wheel', 'companions.gather', 'companions.tactics', 'companions.persona']);
})();
