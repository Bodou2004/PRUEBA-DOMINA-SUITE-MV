//=============================================================================
// PERPLO_ITEMS_CORE.js
//=============================================================================

/*:
 * @plugindesc v1.0.2 - Objetos de la suite PERPLO: armas y armaduras
 * independientes, aumentos, durabilidad, categorías e imágenes.
 * @author PERPLO™
 *
 * @param GrupoCopias
 * @text ════════ COPIAS INDEPENDIENTES ════════
 * @desc Cada arma y armadura que recibe el grupo es una copia con sus propios números, nombre, durabilidad y aumentos.
 * @default
 *
 * @param Max Items
 * @parent GrupoCopias
 * @text Máx. objetos independientes
 * @type number
 * @min 0
 * @desc Cuántos objetos independientes se pueden llevar. 0: los objetos no son independientes y se apilan como siempre.
 * @default 0
 *
 * @param Max Weapons
 * @parent GrupoCopias
 * @text Máx. armas
 * @type number
 * @min 0
 * @desc Cuántas armas se pueden llevar (cada una es una copia). 0: las armas no son independientes.
 * @default 100
 *
 * @param Max Armors
 * @parent GrupoCopias
 * @text Máx. armaduras
 * @type number
 * @min 0
 * @desc Cuántas armaduras se pueden llevar (cada una es una copia). 0: las armaduras no son independientes.
 * @default 100
 *
 * @param Starting ID
 * @parent GrupoCopias
 * @text Número inicial de las copias
 * @type number
 * @min 1
 * @desc Las copias empiezan en este número más uno, para no chocar con las entradas de la base de datos.
 * @default 3000
 *
 * @param Random Variance
 * @parent GrupoCopias
 * @text Variación al azar
 * @type number
 * @min 0
 * @desc Lo que recibe el grupo (menos lo de las tiendas) cambia cada atributo en un número entero entre -x y +x. 0: sin azar. Cada objeto puede fijar el suyo con <Random Variance: x>.
 * @default 0
 *
 * @param Negative Variance
 * @parent GrupoCopias
 * @text Permitir atributos negativos
 * @type boolean
 * @on Sí
 * @off No
 * @desc Con variación al azar, ¿un atributo puede quedar por debajo de 0?
 * @default false
 *
 * @param Name Format
 * @parent GrupoCopias
 * @text Formato del nombre
 * @desc Cómo se arma el nombre de una copia: %1 prefijo, %2 nombre base, %3 sufijo, %4 mejora.
 * @default %1%2%3%4
 *
 * @param Name Spacing
 * @parent GrupoCopias
 * @text Espacio en el nombre
 * @type boolean
 * @on Sí
 * @off No
 * @desc Poner un espacio entre el prefijo o el sufijo y el nombre.
 * @default true
 *
 * @param Boost Format
 * @parent GrupoCopias
 * @text Formato de la mejora
 * @desc Cómo se escribe la mejora de una copia mejorada. %1: la cantidad.
 * @default (+%1)
 *
 * @param Midgame Note Parsing
 * @parent GrupoCopias
 * @text Leer notas durante la partida
 * @type boolean
 * @on Sí
 * @off No
 * @desc Las copias guardan su nota entera (los guardados pesan mucho más). Solo si otro plugin lee notas durante la partida.
 * @default false
 *
 * @param GrupoPantalla
 * @text ════════ PANTALLA DE OBJETOS ════════
 * @desc La pantalla de Objetos: la lista, la ficha y las acciones.
 * @default
 *
 * @param Updated Scene Item
 * @parent GrupoPantalla
 * @text Pantalla renovada
 * @type boolean
 * @on Sí
 * @off No
 * @desc La lista en una columna, con la ficha del objeto al lado y las acciones (usar, reparar, aumentos). Sin ella no hay acciones.
 * @default true
 *
 * @param List Equipped Items
 * @parent GrupoPantalla
 * @text Mostrar lo equipado
 * @type boolean
 * @on Sí
 * @off No
 * @desc Las copias que llevan puestas los personajes salen también en la lista.
 * @default true
 *
 * @param Show Icon
 * @parent GrupoPantalla
 * @text Mostrar icono grande
 * @type boolean
 * @on Sí
 * @off No
 * @desc Dibujar el icono (o la imagen) del objeto en la ficha.
 * @default true
 *
 * @param Icon Size
 * @parent GrupoPantalla
 * @text Tamaño del icono
 * @type number
 * @min 0
 * @desc Ancho y alto del icono de la ficha (normalmente 4 veces el icono normal).
 * @default 128
 *
 * @param Font Size
 * @parent GrupoPantalla
 * @text Tamaño de letra de la ficha
 * @type number
 * @min 1
 * @desc Tamaño del texto de las casillas de la ficha.
 * @default 20
 *
 * @param Command Alignment
 * @parent GrupoPantalla
 * @text Alineación de los comandos
 * @type select
 * @option Izquierda
 * @value left
 * @option Centro
 * @value center
 * @option Derecha
 * @value right
 * @desc Cómo se alinean los textos de las categorías.
 * @default center
 *
 * @param Recovery Format
 * @parent GrupoPantalla
 * @text Texto de curación
 * @desc Texto de la casilla de curación de un objeto. %1: el nombre de PV o PM.
 * @default Cura %1
 *
 * @param Add State
 * @parent GrupoPantalla
 * @text Texto de «añade estado»
 * @desc Texto de la casilla que muestra los estados que añade un objeto.
 * @default +Estado
 *
 * @param Add Buff
 * @parent GrupoPantalla
 * @text Texto de «añade mejora»
 * @desc Texto de la casilla que muestra las mejoras que añade un objeto.
 * @default +Mejora
 *
 * @param Remove State
 * @parent GrupoPantalla
 * @text Texto de «quita estado»
 * @desc Texto de la casilla que muestra los estados que quita un objeto.
 * @default -Estado
 *
 * @param Remove Buff
 * @parent GrupoPantalla
 * @text Texto de «quita mejora»
 * @desc Texto de la casilla que muestra las mejoras que quita un objeto.
 * @default -Mejora
 *
 * @param Maximum Icons
 * @parent GrupoPantalla
 * @text Iconos máximos
 * @type number
 * @min 0
 * @desc Cuántos iconos de estados y mejoras caben en una casilla.
 * @default 4
 *
 * @param Use Command
 * @parent GrupoPantalla
 * @text Texto de «Usar»
 * @desc Texto del comando de usar el objeto. %1: su icono y nombre.
 * @default Usar %1
 *
 * @param Carry Format
 * @parent GrupoPantalla
 * @text Formato de la cuenta
 * @desc Cómo se cuenta un objeto independiente en la lista. %1: su lugar en la mochila, %2: el máximo.
 * @default %1/%2
 *
 * @param GrupoAumentos
 * @text ════════ AUMENTOS ════════
 * @desc Componentes que el jugador pone en las casillas de un arma o una armadura (<Augment: tipo> en la nota del componente).
 * @default
 *
 * @param Weapon Slots
 * @parent GrupoAumentos
 * @text Casillas de las armas
 * @desc Tipo de cada casilla de un arma, separados por comas. Los componentes se escriben con ese mismo nombre: <Augment: Orbe>. Cada arma puede fijar las suyas con <Augment Slots>.
 * @default Glifo, Marca, Orbe, Orbe
 *
 * @param Armor Slots
 * @parent GrupoAumentos
 * @text Casillas de las armaduras
 * @desc Tipo de cada casilla de una armadura, separados por comas. Cada armadura puede fijar las suyas con <Augment Slots>.
 * @default Esfera, Orbe, Orbe, Orbe
 *
 * @param Enable Augments
 * @parent GrupoAumentos
 * @text Aumentos activos al empezar
 * @type boolean
 * @on Sí
 * @off No
 * @desc Al empezar la partida, ¿puede el jugador poner y quitar aumentos? (Comandos: EnableAugments, DisableAugments.)
 * @default true
 *
 * @param Show Augments
 * @parent GrupoAumentos
 * @text Mostrar aumentos al empezar
 * @type boolean
 * @on Sí
 * @off No
 * @desc Al empezar la partida, ¿se ven los aumentos en la ficha? (Comandos: ShowAugments, HideAugments.)
 * @default true
 *
 * @param Show Augment Info
 * @parent GrupoAumentos
 * @text Sección de aumentos en la ficha
 * @type boolean
 * @on Sí
 * @off No
 * @desc La ficha del objeto tiene la sección de aumentos. Apagada, nunca se dibuja.
 * @default true
 *
 * @param Augment Slot Format
 * @parent GrupoAumentos
 * @text Formato de la casilla
 * @desc Cómo sale cada casilla en las acciones. %1: tipo de casilla, %2: lo que lleva. Admite códigos de texto.
 * @default \c[16]%1:\c[0] %2
 *
 * @param No Augment Text
 * @parent GrupoAumentos
 * @text Texto de casilla vacía
 * @desc Lo que sale en una casilla sin componente. Admite códigos de texto.
 * @default \c[7]- Vacío -
 *
 * @param Remove Augment
 * @parent GrupoAumentos
 * @text Texto de «quitar»
 * @desc Texto de la opción que vacía una casilla. Admite códigos de texto.
 * @default \i[16]Quitar aumento
 *
 * @param Info Title
 * @parent GrupoAumentos
 * @text Título de la sección
 * @desc Título de los aumentos en la ficha. Vacío: sin título.
 * @default Aumentos
 *
 * @param Title Alignment
 * @parent GrupoAumentos
 * @text Alineación del título
 * @type select
 * @option Izquierda
 * @value left
 * @option Centro
 * @value center
 * @option Derecha
 * @value right
 * @desc Dónde va el título de la sección.
 * @default center
 *
 * @param GrupoDurabilidad
 * @text ════════ DURABILIDAD: VALORES ════════
 * @desc La durabilidad de las armas y armaduras independientes. Se gasta con los golpes; a 0 se rompen.
 * @default
 *
 * @param Default Durability
 * @parent GrupoDurabilidad
 * @text Durabilidad inicial
 * @type number
 * @min -1
 * @desc La durabilidad de una copia nueva. -1: sin durabilidad (irrompible). Cada arma o armadura puede fijar la suya con <Durability: x>.
 * @default 100
 *
 * @param Durability Variance
 * @parent GrupoDurabilidad
 * @text Variación
 * @type number
 * @min 0
 * @desc Una copia nueva empieza con la durabilidad cambiada en un número entero entre -x y +x.
 * @default 5
 *
 * @param Durability Maximum
 * @parent GrupoDurabilidad
 * @text Máximo
 * @type number
 * @min 1
 * @desc Lo máximo que puede tener una copia al repararla.
 * @default 200
 *
 * @param GrupoDesgaste
 * @text ════════ DURABILIDAD: DESGASTE ════════
 * @desc Cuánto se gasta con cada acción. Un valor negativo es lo que pierde; 0, nada.
 * @default
 *
 * @param Physical Action
 * @parent GrupoDesgaste
 * @text Golpe físico: arma de quien actúa
 * @type number
 * @desc Lo que pierde cada arma de quien hace una acción física.
 * @default -1
 *
 * @param Magical Action
 * @parent GrupoDesgaste
 * @text Acción mágica: arma de quien actúa
 * @type number
 * @desc Lo que pierde cada arma de quien hace una acción mágica.
 * @default 0
 *
 * @param Certain Action
 * @parent GrupoDesgaste
 * @text Acción cierta: arma de quien actúa
 * @type number
 * @desc Lo que pierde cada arma de quien hace una acción de acierto seguro.
 * @default 0
 *
 * @param Damage All Armor
 * @parent GrupoDesgaste
 * @text Daño a todas las armaduras
 * @type boolean
 * @on Sí
 * @off No
 * @desc Al recibir un golpe, ¿pierden durabilidad todas las armaduras (sí) o una al azar (no)?
 * @default false
 *
 * @param Physical Damage
 * @parent GrupoDesgaste
 * @text Golpe físico recibido
 * @type number
 * @desc Lo que pierde la armadura de quien recibe una acción física.
 * @default -2
 *
 * @param Magical Damage
 * @parent GrupoDesgaste
 * @text Golpe mágico recibido
 * @type number
 * @desc Lo que pierde la armadura de quien recibe una acción mágica.
 * @default -1
 *
 * @param Certain Damage
 * @parent GrupoDesgaste
 * @text Golpe cierto recibido
 * @type number
 * @desc Lo que pierde la armadura de quien recibe una acción de acierto seguro.
 * @default -1
 *
 * @param GrupoRotura
 * @text ════════ DURABILIDAD: ROTURA ════════
 * @desc Qué pasa cuando una pieza llega a 0.
 * @default
 *
 * @param Break Mode
 * @parent GrupoRotura
 * @text Al romperse
 * @type select
 * @option Queda roto
 * @value broken
 * @option Desaparece
 * @value vanish
 * @desc Queda roto: la pieza sigue puesta pero no da nada (ni atributos ni rasgos) hasta repararla. Desaparece: se pierde, como en el plugin de antes.
 * @default broken
 *
 * @param Broken Label
 * @parent GrupoRotura
 * @text Texto de «roto»
 * @desc Lo que dice la ficha de una pieza rota.
 * @default Roto
 *
 * @param Broken Color
 * @parent GrupoRotura
 * @text Color de «roto»
 * @type number
 * @min 0
 * @max 31
 * @desc Color del texto (de la paleta de la ventana) de una pieza rota.
 * @default 18
 *
 * @param Broken Text
 * @parent GrupoRotura
 * @text Aviso de rotura
 * @desc El aviso que sale en combate. %1: el personaje, %2: la pieza, %3: su icono.
 * @default ¡%3%2 de %1 se rompió!
 *
 * @param Broken Wait
 * @parent GrupoRotura
 * @text Espera del aviso
 * @type number
 * @min 0
 * @desc Cuántos cuadros espera el aviso (solo con un motor de combate que lo use).
 * @default 60
 *
 * @param Break Sound
 * @parent GrupoRotura
 * @text Sonido de rotura
 * @type file
 * @dir audio/se/
 * @require 1
 * @desc Sonido que suena al romperse. Cada pieza puede fijar el suyo con <Break Sound Name: archivo>.
 * @default Crash
 *
 * @param Break Volume
 * @parent GrupoRotura
 * @text Volumen
 * @type number
 * @min 0
 * @max 100
 * @desc Volumen del sonido de rotura.
 * @default 100
 *
 * @param Break Pitch
 * @parent GrupoRotura
 * @text Tono
 * @type number
 * @min 50
 * @max 150
 * @desc Tono del sonido de rotura.
 * @default 150
 *
 * @param Break Pan
 * @parent GrupoRotura
 * @text Balance
 * @type number
 * @min -100
 * @max 100
 * @desc Balance del sonido de rotura (izquierda -100, derecha 100).
 * @default 0
 *
 * @param GrupoReparacion
 * @text ════════ DURABILIDAD: REPARACIÓN ════════
 * @desc Reparar desde la pantalla de Objetos, con objetos que llevan <Repair Durability: x>.
 * @default
 *
 * @param Show Repair
 * @parent GrupoReparacion
 * @text Mostrar «Reparar»
 * @type boolean
 * @on Sí
 * @off No
 * @desc La acción de reparar sale en las acciones de una pieza. (Comandos: ShowRepairDurability, HideRepairDurability.)
 * @default true
 *
 * @param Enable Repair
 * @parent GrupoReparacion
 * @text Permitir «Reparar»
 * @type boolean
 * @on Sí
 * @off No
 * @desc La acción de reparar se puede usar. (Comandos: EnableRepairDurability, DisableRepairDurability.)
 * @default true
 *
 * @param Repair Command
 * @parent GrupoReparacion
 * @text Texto de «Reparar»
 * @desc Texto de la acción. %1: el icono y nombre de la pieza. Vacío: la acción no sale.
 * @default Reparar %1
 *
 * @param Repair Sound
 * @parent GrupoReparacion
 * @text Sonido de reparación
 * @type file
 * @dir audio/se/
 * @require 1
 * @desc Sonido que suena al reparar. Cada objeto puede fijar el suyo con <Repair Sound Name: archivo>.
 * @default Skill2
 *
 * @param Repair Volume
 * @parent GrupoReparacion
 * @text Volumen
 * @type number
 * @min 0
 * @max 100
 * @desc Volumen del sonido de reparación.
 * @default 100
 *
 * @param Repair Pitch
 * @parent GrupoReparacion
 * @text Tono
 * @type number
 * @min 50
 * @max 150
 * @desc Tono del sonido de reparación.
 * @default 150
 *
 * @param Repair Pan
 * @parent GrupoReparacion
 * @text Balance
 * @type number
 * @min -100
 * @max 100
 * @desc Balance del sonido de reparación (izquierda -100, derecha 100).
 * @default 0
 *
 * @param GrupoFichaDurabilidad
 * @text ════════ DURABILIDAD: FICHA ════════
 * @desc Cómo sale la durabilidad en la ficha del objeto.
 * @default
 *
 * @param Show Durability
 * @parent GrupoFichaDurabilidad
 * @text Mostrar durabilidad
 * @type boolean
 * @on Sí
 * @off No
 * @desc La ficha de un arma o armadura dice su durabilidad.
 * @default true
 *
 * @param Durability Text
 * @parent GrupoFichaDurabilidad
 * @text Texto de la durabilidad
 * @desc La palabra que va antes del número.
 * @default Durabilidad
 *
 * @param Durability Format
 * @parent GrupoFichaDurabilidad
 * @text Formato del número
 * @desc Cómo se escribe. %1: la durabilidad actual, %2: la máxima.
 * @default %1
 *
 * @param Show Unbreakable
 * @parent GrupoFichaDurabilidad
 * @text Mostrar las irrompibles
 * @type boolean
 * @on Sí
 * @off No
 * @desc Una pieza sin durabilidad también dice «irrompible».
 * @default true
 *
 * @param Unbreakable Text
 * @parent GrupoFichaDurabilidad
 * @text Texto de «irrompible»
 * @desc Lo que dice la ficha de una pieza sin durabilidad.
 * @default Irrompible
 *
 * @param GrupoColoresDurabilidad
 * @text ════════ DURABILIDAD: COLORES ════════
 * @desc Color del número según lo que queda (paleta de la ventana, 0 a 31). Los porcentajes son sobre la durabilidad inicial de la pieza.
 * @default
 *
 * @param Unbreakable
 * @parent GrupoColoresDurabilidad
 * @text Color: Irrompible
 * @type number
 * @min 0
 * @max 31
 * @desc Color cuando la durabilidad es: irrompible.
 * @default 23
 *
 * @param Max Durability
 * @parent GrupoColoresDurabilidad
 * @text Color: Al máximo
 * @type number
 * @min 0
 * @max 31
 * @desc Color cuando la durabilidad es: al máximo.
 * @default 29
 *
 * @param 190% Durability
 * @parent GrupoColoresDurabilidad
 * @text Color: Más del 190 %
 * @type number
 * @min 0
 * @max 31
 * @desc Color cuando la durabilidad es: más del 190 %.
 * @default 29
 *
 * @param 175% Durability
 * @parent GrupoColoresDurabilidad
 * @text Color: Más del 175 %
 * @type number
 * @min 0
 * @max 31
 * @desc Color cuando la durabilidad es: más del 175 %.
 * @default 24
 *
 * @param 150% Durability
 * @parent GrupoColoresDurabilidad
 * @text Color: Más del 150 %
 * @type number
 * @min 0
 * @max 31
 * @desc Color cuando la durabilidad es: más del 150 %.
 * @default 24
 *
 * @param 120% Durability
 * @parent GrupoColoresDurabilidad
 * @text Color: Más del 120 %
 * @type number
 * @min 0
 * @max 31
 * @desc Color cuando la durabilidad es: más del 120 %.
 * @default 4
 *
 * @param 110% Durability
 * @parent GrupoColoresDurabilidad
 * @text Color: Más del 110 %
 * @type number
 * @min 0
 * @max 31
 * @desc Color cuando la durabilidad es: más del 110 %.
 * @default 0
 *
 * @param 100% Durability
 * @parent GrupoColoresDurabilidad
 * @text Color: Más del 100 %
 * @type number
 * @min 0
 * @max 31
 * @desc Color cuando la durabilidad es: más del 100 %.
 * @default 0
 *
 * @param 80% Durability
 * @parent GrupoColoresDurabilidad
 * @text Color: Más del 80 %
 * @type number
 * @min 0
 * @max 31
 * @desc Color cuando la durabilidad es: más del 80 %.
 * @default 0
 *
 * @param 50% Durability
 * @parent GrupoColoresDurabilidad
 * @text Color: Más del 50 %
 * @type number
 * @min 0
 * @max 31
 * @desc Color cuando la durabilidad es: más del 50 %.
 * @default 6
 *
 * @param 25% Durability
 * @parent GrupoColoresDurabilidad
 * @text Color: Más del 25 %
 * @type number
 * @min 0
 * @max 31
 * @desc Color cuando la durabilidad es: más del 25 %.
 * @default 17
 *
 * @param 10% Durability
 * @parent GrupoColoresDurabilidad
 * @text Color: Más del 10 %
 * @type number
 * @min 0
 * @max 31
 * @desc Color cuando la durabilidad es: más del 10 %.
 * @default 2
 *
 * @param 1% Durability
 * @parent GrupoColoresDurabilidad
 * @text Color: Menos del 10 %
 * @type number
 * @min 0
 * @max 31
 * @desc Color cuando la durabilidad es: menos del 10 %.
 * @default 18
 *
 * @param GrupoCategorias
 * @text ════════ CATEGORÍAS ════════
 * @desc Las pestañas de la pantalla de Objetos.
 * @default
 *
 * @param Category Order
 * @parent GrupoCategorias
 * @text Orden de las categorías
 * @desc Las categorías por orden, separadas por comas: Items, AllItems, RegularItems, KeyItems, HiddenItemA, HiddenItemB, Consumable, Nonconsumable, AlwaysUsable, BattleUsable, FieldUsable, NeverUsable, Weapons, WType:x, Armors, AType:x, EType:x, Category:texto (x es el número; Category:texto lista lo que lleve <Menu Category: texto>).
 * @default Items, Weapons, Armors, KeyItems
 *
 * @param Hidden Item A
 * @parent GrupoCategorias
 * @text Nombre: objetos especiales
 * @desc Cómo se llama esta categoría en la pantalla de Objetos.
 * @default Objetos especiales
 *
 * @param Hidden Item B
 * @parent GrupoCategorias
 * @text Nombre: objetos únicos
 * @desc Cómo se llama esta categoría en la pantalla de Objetos.
 * @default Objetos únicos
 *
 * @param Consumable
 * @parent GrupoCategorias
 * @text Nombre: consumibles
 * @desc Cómo se llama esta categoría en la pantalla de Objetos.
 * @default Consumibles
 *
 * @param Nonconsumable
 * @parent GrupoCategorias
 * @text Nombre: no consumibles
 * @desc Cómo se llama esta categoría en la pantalla de Objetos.
 * @default No consumibles
 *
 * @param Always Usable
 * @parent GrupoCategorias
 * @text Nombre: siempre usables
 * @desc Cómo se llama esta categoría en la pantalla de Objetos.
 * @default Siempre usables
 *
 * @param Battle Usable
 * @parent GrupoCategorias
 * @text Nombre: de batalla
 * @desc Cómo se llama esta categoría en la pantalla de Objetos.
 * @default Batalla
 *
 * @param Field Usable
 * @parent GrupoCategorias
 * @text Nombre: de campo
 * @desc Cómo se llama esta categoría en la pantalla de Objetos.
 * @default Campo
 *
 * @param Never Usable
 * @parent GrupoCategorias
 * @text Nombre: varios
 * @desc Cómo se llama esta categoría en la pantalla de Objetos.
 * @default Varios
 *
 * @param GrupoImagenes
 * @text ════════ IMÁGENES DE OBJETOS ════════
 * @desc Una imagen de img/pictures en lugar del icono grande de la ficha (<Picture: archivo>).
 * @default
 *
 * @param Max Image Width
 * @parent GrupoImagenes
 * @text Ancho máximo
 * @type number
 * @min 1
 * @desc Ancho máximo de la imagen en la ficha (más grande, se achica). No conviene pasar de 144.
 * @default 128
 *
 * @param Max Image Height
 * @parent GrupoImagenes
 * @text Alto máximo
 * @type number
 * @min 1
 * @desc Alto máximo de la imagen en la ficha. No conviene pasar de 144.
 * @default 128
 *
 * @help
 * ============================================================================
 * Qué es
 * ============================================================================
 *
 * Los objetos de la suite PERPLO. Sustituye a YEP_ItemCore y a sus cuatro
 * extensiones (YEP_X_AttachAugments, YEP_X_ItemDurability, YEP_X_ItemCategories
 * y YEP_X_ItemPictureImg): mismas etiquetas de nota, mismos comandos de plugin,
 * mismos parámetros y los mismos datos guardados, así que una partida sirve en
 * los dos sentidos. Necesita PERPLO_CORE, que va antes. El instalador lo pone
 * en el lugar de YEP_ItemCore y retira los cinco.
 *
 * 1. Copias independientes: cada arma y armadura que recibe el grupo es una
 *    copia (con su número, nombre, atributos, durabilidad y aumentos), guardada
 *    en la partida y en la base de datos después de las entradas originales.
 * 2. Pantalla de Objetos: la lista, la ficha del objeto y las acciones (usar,
 *    reparar, poner aumentos).
 * 3. Aumentos: componentes que se ponen en las casillas de un arma o armadura.
 * 4. Durabilidad: se gasta con los golpes; a 0 la pieza se rompe.
 * 5. Categorías: las pestañas de la pantalla, con las etiquetas que quieras.
 * 6. Imágenes: una imagen en lugar del icono grande de la ficha.
 *
 * Durante una prueba de combate los objetos no son independientes.
 *
 * ============================================================================
 * Cambio a propósito: la pieza rota
 * ============================================================================
 *
 * Una pieza con la durabilidad en 0 ya no desaparece. Con «Al romperse: Queda
 * roto» (lo normal) sigue puesta, la ficha dice «Roto» y no da nada (ni
 * atributos ni rasgos, y no cuenta como arma en la mano) hasta repararla. Se
 * guarda como durabilidad 0 en la copia, sin ningún dato nuevo. Con «Desaparece»
 * se pierde, como antes.
 *
 * ============================================================================
 * Etiquetas de nota (objetos, armas y armaduras)
 * ============================================================================
 *
 *   <Random Variance: x>        La variación al azar de lo que recibe el grupo.
 *   <Not Independent Item>      Esta entrada no es independiente (se apila).
 *   <Priority Name>             El nombre de la base de datos manda sobre
 *                               prefijos y sufijos.
 *   <Text Color: x>             Color del nombre (de la paleta de la ventana).
 *   <Info Text Top> ... </Info Text Top>
 *   <Info Text Bottom> ... </Info Text Bottom>
 *                               Texto de la ficha, arriba y abajo (admite códigos
 *                               de texto).
 *   <Info Eval> ... </Info Eval>
 *                               Código que se ejecuta antes de dibujar la ficha.
 *   <On Creation Eval> ... </On Creation Eval>
 *                               Código que se ejecuta al hacerse una copia
 *                               (item es la copia, baseItem su origen).
 *
 * Categorías:
 *   <Menu Category: x>          Pone el objeto en la categoría x (varias:
 *   <Menu Category: x, y, z>    separadas por comas). Se muestra con
 *                               Category:x en «Orden de las categorías».
 *
 * Imágenes:
 *   <Picture: archivo>          Imagen de img/pictures (sin extensión), con el
 *                               tono en 0.
 *   <Picture Image: archivo>    Lo mismo, sin tocar el tono.
 *   <Picture Hue: x>            Tono de la imagen, de 0 a 360.
 *
 * Aumentos (armas y armaduras):
 *   <Augment Slots> ... </Augment Slots>
 *                               Una casilla por línea (su tipo).
 *   <No Augment Slots>          Sin casillas.
 *
 * Aumentos (el componente: un objeto, arma o armadura):
 *   <Augment: tipo> ... </Augment: tipo>
 *                               Efectos al poner (y los contrarios al quitar).
 *   <Augment Attach: tipo> ... </Augment Attach: tipo>
 *                               Efectos solo al poner.
 *   <Augment Detach: tipo> ... </Augment Detach: tipo>
 *                               Efectos solo al quitar.
 *   <Augment Attach Eval: tipo> ... </Augment Attach Eval: tipo>
 *   <Augment Detach Eval: tipo> ... </Augment Detach Eval: tipo>
 *                               Código al poner / al quitar (item es la pieza,
 *                               effectItem el componente).
 *   El componente deja de ser independiente. El tipo es el nombre de la casilla.
 *
 * Efectos de un aumento, una línea cada uno:
 *   Param: +x / Param: -x       MaxHP, MaxMP, ATK, DEF, MAT, MDF, AGI o LUK.
 *   Param: +x% / Param: -x%     Los anteriores y HIT, EVA, CRI, CEV, MEV, MRF,
 *                               CNT, HRG, MRG, TRG, TGR, GRD, REC, PHA, MCR,
 *                               TCR, PDR, MDR, FDR, EXR.
 *   Boost: +x      Price: +x    La mejora y el precio.
 *   Cannot Detach               No se puede quitar una vez puesto.
 *   Add Attack Element: x       Quitar: Remove Attack Element: x (nombre o número).
 *   Add Attack State: x         O  x, y%  (la probabilidad). Remove Attack State.
 *   Add Debuff Rate: param, x%  O  param, +x%. Remove Debuff Rate.
 *   Add Element Rate: x, y%     O  x, +y%. Remove Element Rate.
 *   Add State Rate: x, y%       O  x, +y%. Remove State Rate.
 *   Add State Resist: x         Remove State Resist.
 *   Add Skill: x                Remove Skill.
 *   Add Skill Type: x           (o Add SType) Remove Skill Type.
 *   Add Passive State: x        Solo con YEP_AutoPassiveStates.
 *   Change Base Name: x / Cancel Base Name: x
 *   Change Prefix: x / Cancel Prefix: x
 *   Change Suffix: x / Cancel Suffix: x
 *   Change Priority Name: x / Cancel Priority Name: x
 *   Change Icon: x / Cancel Icon: x
 *   Change Text Color: x / Cancel Text Color: x
 *   Change Picture Image: x / Cancel Picture Image: x
 *   Change Picture Hue: x / Cancel Picture Hue: x
 *   Si varios aumentos cambian lo mismo, manda el primero (por casilla).
 *
 * Durabilidad (armas y armaduras):
 *   <Durability: x>             Durabilidad inicial.
 *   <Durability Variance: x>    Variación de la inicial.
 *   <Durability Maximum: x>     Lo máximo que se repara.
 *   <Unbreakable> / <Bypass Durability>
 *                               Sin durabilidad (irrompible).
 *   <Break Sound Name: archivo>   <Break Sound Volume: x>
 *   <Break Sound Pitch: x>        <Break Sound Pan: +x>
 *   <Custom Break Effect> ... </Custom Break Effect>
 *                               Código al romperse (a, user, subject: el
 *                               personaje).
 *
 * Reparación (objetos, armas y armaduras):
 *   <Repair Durability: x>      Repara x a cualquier pieza.
 *   <Repair Weapon: x>   <Repair Armor: x>
 *   <Repair WType x: y>  <Repair AType x: y>
 *   <Unbreakable Durability>    Vuelve irrompible la pieza (también:
 *   <Unbreakable Weapon> <Unbreakable Armor> <Unbreakable WType x>
 *   <Unbreakable AType x>).
 *   <Repair Sound Name: archivo>  <Repair Sound Volume: x>
 *   <Repair Sound Pitch: x>       <Repair Sound Pan: +x>
 *   <Custom Repair Effect> ... </Custom Repair Effect>
 *                               Código al reparar (item es la pieza).
 *
 * Desgaste por acción (habilidades y objetos):
 *   <User Weapon Durability: -x>   <User All Weapon Durability: -x>
 *   <User Random Weapon Durability: -x>
 *   <User Armor Durability: -x>    <User All Armor Durability: -x>
 *   <User Random Armor Durability: -x>
 *   <Target Weapon Durability: -x> <Target All Weapon Durability: -x>
 *   <Target Random Weapon Durability: -x>
 *   <Target Armor Durability: -x>  <Target All Armor Durability: -x>
 *   <Target Random Armor Durability: -x>
 *   <Custom User All Weapon Durability> ... </Custom ...>
 *                               (también User/Target, All/Random, Weapon/Armor)
 *                               Código que cambia value.
 *
 * ============================================================================
 * Comandos de plugin
 * ============================================================================
 *
 *   EnableVarianceStock    Lo que se reciba desde ahora viene sin azar.
 *   DisableVarianceStock   Vuelve el azar.
 *   EnableAugments         El jugador puede poner y quitar aumentos.
 *   DisableAugments
 *   ShowAugments           Los aumentos salen en la ficha.
 *   HideAugments
 *   ShowRepairDurability   La acción «Reparar» sale en las acciones.
 *   HideRepairDurability
 *   EnableRepairDurability La acción «Reparar» se puede usar.
 *   DisableRepairDurability
 *
 * ============================================================================
 * Eventos
 * ============================================================================
 *
 * Una condición o una bifurcación de «tiene este objeto» se cumple con una copia
 * del objeto (la Espada larga (+1) cumple «tiene la Espada larga»). «El actor
 * tiene equipado» igual. «Cambiar equipo» usa la copia que el actor ya lleva, o
 * una de la mochila, o hace una nueva sin azar. «Control de variables» cuenta las
 * copias.
 *
 * ============================================================================
 * Para otros plugins
 * ============================================================================
 *
 * Declara Imported.YEP_ItemCore, YEP_X_AttachAugments, YEP_X_ItemDurability,
 * YEP_X_ItemCategories y YEP_X_ItemPictureImg, Yanfly.Item.version, los
 * Yanfly.Param.Item*, IDur* y Augment* de siempre, DataManager.isIndependent /
 * getBaseItem / registerNewItem / addNewIndependentItem /
 * removeIndependentItem / getDurability / getMaxDurability, ItemManager (nombres,
 * aumentos, durabilidad, imágenes), Game_Temp enable/disableVarianceStock y las
 * ventanas Window_ItemStatus, Window_ItemInfo, Window_ItemActionCommand,
 * Window_AugmentItemList y Window_RepairItemList. Novedad:
 * DataManager.isBroken(item) y ItemManager.durabilityLabel(item).
 */

// ---- logic/augments.js
// Pure reading of the lines of an augment («ATK: +5», «Add Skill: 3», «Change Prefix: Fiery»...): which effect a line is and
// what it says, without touching any item. The order the lines are tried in is part of the contract: a line is the
// first kind it fits.
PERPLO.Core.define('items/augment-lines', [], function () {
    const PARAMS = { MAXHP: 0, MHP: 0, 'MAX HP': 0, HP: 0, MAXMP: 1, MMP: 1, 'MAX MP': 1, MP: 1, ATK: 2, STR: 2, DEF: 3, MAT: 4, INT: 4, SPI: 4, MDF: 5, RES: 5, AGI: 6, SPD: 6, LUK: 7 };
    const XPARAMS = ['HIT', 'EVA', 'CRI', 'CEV', 'MEV', 'MRF', 'CNT', 'HRG', 'MRG', 'TRG'];
    const SPARAMS = ['TGR', 'GRD', 'REC', 'PHA', 'MCR', 'TCR', 'PDR', 'MDR', 'FDR', 'EXR'];
    const paramId = name => (Object.prototype.hasOwnProperty.call(PARAMS, name) ? PARAMS[name] : -1);

    const upper = s => String(s).toUpperCase().trim();
    const plain = s => String(s).trim();
    const pair = (re, kind, text) => ({ re, kind, text });
    // [add pattern, remove pattern, kind, how the text is kept]
    const TABLE = [
        [/ADD ATTACK ELEMENT:[ ](.*)/i, /REMOVE ATTACK ELEMENT:[ ](.*)/i, 'attackElement', upper],
        [/ADD ATTACK STATE:[ ](.*)/i, /REMOVE ATTACK STATE:[ ](.*)/i, 'attackState', upper],
        [/ADD DEBUFF(?: RATE)?:[ ](.*)/i, /REMOVE DEBUFF(?: RATE)?:[ ](.*)/i, 'debuffRate', upper],
        [/ADD ELEMENT RATE:[ ](.*)/i, /REMOVE ELEMENT RATE:[ ](.*)/i, 'elementRate', upper],
        [/ADD PASSIVE STATE:[ ](.*)/i, /REMOVE PASSIVE STATE:[ ](.*)/i, 'passiveState', upper, 'passive'],
        [/ADD SKILL:[ ](.*)/i, /REMOVE SKILL:[ ](.*)/i, 'skill', upper],
        [/ADD SKILL TYPE:[ ](.*)/i, /REMOVE SKILL TYPE:[ ](.*)/i, 'skillType', upper],
        [/ADD STYPE:[ ](.*)/i, /REMOVE STYPE:[ ](.*)/i, 'skillType', upper],
        [/ADD STATE RATE:[ ](.*)/i, /REMOVE STATE RATE:[ ](.*)/i, 'stateRate', upper],
        [/ADD STATE RESIST:[ ](.*)/i, /REMOVE STATE RESIST:[ ](.*)/i, 'stateResist', upper],
        [/CHANGE BASE NAME:[ ](.*)/i, /CANCEL BASE NAME:[ ](.*)/i, 'baseName', plain],
        [/CHANGE PREFIX:[ ](.*)/i, /CANCEL PREFIX:[ ](.*)/i, 'prefix', plain],
        [/CHANGE SUFFIX:[ ](.*)/i, /CANCEL SUFFIX:[ ](.*)/i, 'suffix', plain],
        [/CHANGE PRIORITY NAME:[ ](.*)/i, /CANCEL PRIORITY NAME:[ ](.*)/i, 'priorityName', plain],
        [/CHANGE ICON:[ ](\d+)/i, /CANCEL ICON:[ ](\d+)/i, 'icon', s => parseInt(s, 10)],
        [/CHANGE PICTURE IMAGE:[ ](.*)/i, /CANCEL PICTURE IMAGE:[ ](.*)/i, 'pictureImg', plain, 'picture'],
        [/CHANGE PICTURE HUE:[ ](\d+)/i, /CANCEL PICTURE HUE:[ ](\d+)/i, 'pictureHue', s => Math.max(0, Math.min(360, parseInt(s, 10))), 'picture'],
        [/CHANGE TEXT COLOR:[ ](\d+)/i, /CANCEL TEXT COLOR:[ ](\d+)/i, 'textColor', s => parseInt(s, 10)]
    ];

    // The effect a line is: {kind, add, text} (text already in the form its kind reads), {kind: 'cannotDetach'},
    // {kind: 'paramRate', param, value} (percent) or {kind: 'paramPlus', param, value}; null if it is none of them.
    // have: which optional kinds are there ({passive, picture}).
    function parseLine(line, have) {
        have = have || {};
        if (/CANNOT DETACH/i.test(line)) return { kind: 'cannotDetach' };
        for (const [on, off, kind, keep, needs] of TABLE) {
            if (needs && !have[needs]) continue;
            let m = on.exec(line);
            if (m) return { kind, add: true, text: keep(m[1]) };
            m = off.exec(line);
            if (m) return { kind, add: false, text: keep(m[1]) };
        }
        let m = /(.*):[ ]([\+\-]\d+)([%％])/i.exec(line);
        if (m) return { kind: 'paramRate', param: upper(m[1]), value: parseFloat(m[2]) };
        m = /(.*):[ ]([\+\-]\d+)/i.exec(line);
        if (m) return { kind: 'paramPlus', param: upper(m[1]), value: parseInt(m[2], 10) };
        return null;
    }

    // «2», «FIRE» -> {id: 2} or {name: 'FIRE'}
    const idOrName = text => (/(\d+)/.test(text) ? { id: parseInt(/(\d+)/.exec(text)[1], 10) } : { name: text });

    // Attack state: «1», «FIRE», «1, 40%», «FIRE, 40%» (no rate: 100%).
    function stateWithRate(text) {
        let m = /(\d+),[ ](\d+)([%％])/i.exec(text);
        if (m) return { id: parseInt(m[1], 10), rate: parseFloat(m[2]) * 0.01 };
        m = /(.*),[ ](\d+)([%％])/i.exec(text);
        if (m) return { name: String(m[1]), rate: parseFloat(m[2]) * 0.01 };
        const t = idOrName(text);
        t.rate = 1.0;
        return t;
    }

    // Element rate and state rate: «2, 50%» (that rate) or «2, +25%» («relative»: 1.25 while attached, taken off when not).
    function ratePair(text) {
        let m = /(\d+),[ ](\d+)([%％])/i.exec(text);
        if (m) return { id: parseInt(m[1], 10), rate: parseFloat(m[2]) * 0.01, relative: false };
        m = /(.*),[ ](\d+)([%％])/i.exec(text);
        if (m) return { name: String(m[1]), rate: parseFloat(m[2]) * 0.01, relative: false };
        m = /(\d+),[ ]([\+\-]\d+)([%％])/i.exec(text);
        if (m) return { id: parseInt(m[1], 10), rate: parseFloat(m[2]) * 0.01 + 1, relative: true };
        m = /(.*),[ ]([\+\-]\d+)([%％])/i.exec(text);
        if (m) return { name: String(m[1]), rate: parseFloat(m[2]) * 0.01 + 1, relative: true };
        return null;
    }

    // Debuff rate: «ATK, 50%» or «ATK, +25%» (relative); the parameter by its name.
    function debuffPair(text) {
        let m = /(.*),[ ](\d+)([%％])/i.exec(text);
        if (m) return { param: String(m[1]).trim(), rate: parseFloat(m[2]) * 0.01, relative: false };
        m = /(.*),[ ]([\+\-]\d+)([%％])/i.exec(text);
        if (m) return { param: String(m[1]).trim(), rate: parseFloat(m[2]) * 0.01 + 1, relative: true };
        return null;
    }

    // «ATK: +10%» -> the trait that says it: {kind: 'param'|'xparam'|'sparam', id, value} (value 1.1, or 0.1 for an extra one)
    function rateTrait(param, percent) {
        const rate = percent * 0.01 + 1;
        const id = paramId(param);
        if (id >= 0) return { kind: 'param', id, value: rate };
        if (XPARAMS.indexOf(param) >= 0) return { kind: 'xparam', id: XPARAMS.indexOf(param), value: rate - 1 };
        if (SPARAMS.indexOf(param) >= 0) return { kind: 'sparam', id: SPARAMS.indexOf(param), value: rate };
        return null;
    }

    // The first value of a list of augment values that one is set for (slots that have none hold undefined or null).
    const firstSet = (values, def) => { for (let i = 0; i < values.length; i++) { if (values[i] === null) continue; if (values[i] !== undefined) return values[i]; } return def; };

    return { PARAMS, XPARAMS, SPARAMS, paramId, parseLine, idOrName, stateWithRate, ratePair, debuffPair, rateTrait, firstSet };
});

// ---- logic/format.js
// Pure text rules of the items (no MV here, so each one is tested): MV's «%1» formatting, how the name of an independent
// copy is put together, and the small readers of the parameters that are lists.
PERPLO.Core.define('items/format', [], function () {
    // «%n» takes the n-th argument (as MV's String.format; a missing one reads «undefined», as there)
    const format = (template, ...args) => String(template).replace(/%([0-9]+)/g, (s, n) => args[Number(n) - 1]);

    // «a, b ,c» -> ['a', 'b', 'c'] (empty pieces stay: an empty list is [''] as the plugin before gave it)
    const list = (text, trim) => String(text).split(',').map(s => (trim === false ? s : s.trim()));

    // Adds the space the «Name Spacing» option asks for between a prefix or suffix and the base name.
    const prefixOf = (text, spacing) => (spacing && text.length > 0 ? text + ' ' : text);
    const suffixOf = (text, spacing) => (spacing && text.length > 0 ? ' ' + text : text);

    // The name of a copy. A priority name wins over everything. Otherwise: nameFormat with %1 prefix, %2 base name,
    // %3 suffix and %4 the boost text (empty while the boost is 0; with a space before it when spacing is on).
    // cfg: {nameFormat, boostFormat, spacing, group} (group: digit grouping of the number, the identity if none).
    function composeName(item, cfg) {
        if (item.priorityName && item.priorityName.length > 0) return item.priorityName;
        const group = cfg.group || (n => n);
        const boost = item.boostCount || 0;
        let boostText = format(cfg.boostFormat, group(boost));
        if (boostText === format(cfg.boostFormat, 0)) boostText = '';
        else if (cfg.spacing) boostText = ' ' + boostText;
        return format(cfg.nameFormat, item.namePrefix || '', item.baseItemName || '', item.nameSuffix || '', boostText);
    }

    // A parameter that says true or false in the Plugin Manager («true», true, «false»...); anything else, the default.
    const flag = (value, def) => (value === true || value === 'true' ? true : value === false || value === 'false' ? false : def);

    return { format, list, prefixOf, suffixOf, composeName, flag };
});

// ---- logic/notes.js
// Pure readers of the notes of the database (<Random Variance: 3>, <Durability: 50>...). Each takes the text of a note and
// the defaults it needs and gives the fields to put on the entry, with the names the saved copies already carry.
// A line is tried against the rules in order, the first that fits wins; inside a block (<Info Eval> ... </Info Eval>)
// the lines are its text, except the few tags the rules before it still read. That order is the contract.
PERPLO.Core.define('items/notes', [], function () {
    const lines = note => String(note || '').split(/[\r\n]+/);
    const int = s => parseInt(s, 10);
    const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

    // rules: [{re, set(m, st)}] to read a tag, [{open: re, mode}] and [{close: re}] for blocks, {text: mode, add(line, st)}
    // for the lines inside a block. `st` is the state each reader keeps.
    function run(note, rules, st) {
        let mode = 'none';
        lines(note).forEach(line => {
            for (const r of rules) {
                if (r.re) { const m = r.re.exec(line); if (m) { const next = r.set(m, st, mode); if (next !== undefined) mode = next; return; } }
                else if (r.text) { if (mode === r.text) { r.add(line, st); return; } }
            }
        });
        return st;
    }
    // ---- the core: <Random Variance: x> <Not Independent Item> <Priority Name> <Text Color: x> and the info / creation text
    function core(note, def) {
        const st = { randomVariance: def.randomVariance, textColor: def.textColor, nonIndependent: false, setPriorityName: false,
            infoEval: '', infoTextTop: '', infoTextBottom: '', onCreationEval: '' };
        const append = key => (line, s) => { s[key] = s[key] + line + '\n'; };
        const join = key => (line, s) => { if (s[key] !== '') s[key] += '\n'; s[key] += line; };
        run(note, [
            { re: /<(?:RANDOM VARIANCE):[ ](\d+)>/i, set: (m, s) => { s.randomVariance = int(m[1]); } },
            { re: /<(?:NONINDEPENDENT ITEM|not independent item)>/i, set: (m, s) => { s.nonIndependent = true; } },
            { re: /<(?:PRIORITY NAME)>/i, set: (m, s) => { s.setPriorityName = true; } },
            { re: /<(?:INFO EVAL)>/i, set: () => 'info eval' }, { re: /<\/(?:INFO EVAL)>/i, set: () => 'none' },
            { re: /<(?:INFO TEXT TOP)>/i, set: () => 'info text top' }, { re: /<\/(?:INFO TEXT TOP)>/i, set: () => 'none' },
            { re: /<(?:INFO TEXT BOTTOM)>/i, set: () => 'info text bottom' }, { re: /<\/(?:INFO TEXT BOTTOM)>/i, set: () => 'none' },
            { text: 'info eval', add: append('infoEval') },
            { text: 'info text top', add: join('infoTextTop') },
            { text: 'info text bottom', add: join('infoTextBottom') },
            { re: /<(?:TEXT COLOR):[ ](\d+)>/i, set: (m, s) => { s.textColor = int(m[1]); } },
            { re: /<(?:ON CREATE EVAL|ON CREATION EVAL)>/i, set: () => 'on create eval' }, { re: /<\/(?:ON CREATE EVAL|ON CREATION EVAL)>/i, set: () => 'none' },
            { text: 'on create eval', add: append('onCreationEval') }
        ], st);
        return st;
    }

    // ---- augments: the slots of a weapon or an armor
    function augmentSlots(note, defaults) {
        const st = { augmentSlots: defaults.slice() };
        run(note, [
            { re: /<(?:AUGMENT SLOT|AUGMENT SLOTS)>/i, set: (m, s) => { s.augmentSlots = []; return 'augment slots'; } },
            { re: /<\/(?:AUGMENT SLOT|AUGMENT SLOTS)>/i, set: () => 'none' },
            { text: 'augment slots', add: (line, s) => { s.augmentSlots.push(line.trim()); } },
            { re: /<(?:NO AUGMENTS|NO AUGMENT SLOTS)>/i, set: (m, s) => { s.augmentSlots = []; } }
        ], st);
        return st;
    }

    // What an augment line does when it is taken off again: the opposite word, or the opposite number.
    function reverseAugmentLine(line) {
        let m;
        if ((m = /ADD[ ](.*):(.*)/i.exec(line))) return 'REMOVE ' + m[1] + ':' + m[2];
        if ((m = /REMOVE[ ](.*):(.*)/i.exec(line))) return 'ADD ' + m[1] + ':' + m[2];
        if ((m = /CHANGE[ ](.*):(.*)/i.exec(line))) return 'CANCEL ' + m[1] + ':' + m[2];
        if ((m = /CANCEL[ ](.*):(.*)/i.exec(line))) return 'CHANGE ' + m[1] + ':' + m[2];
        if (/(.*):[ ]([\+\-]\d+)([%％])/i.test(line)) return line; // a rate is told apart by the way it is attached
        if ((m = /(.*):[ ]([\+\-]\d+)/i.exec(line))) { const v = int(m[2]) * -1; return m[1] + ': ' + (v > 0 ? '+' + v : v); }
        return line;
    }

    // ---- augments: what an item does as a component (<Augment: type> ...), for items, weapons and armors
    function augmentParts(note) {
        const st = { augmentTypes: [], augmentDataAttach: {}, augmentDataDetach: {}, augmentEvalAttach: {}, augmentEvalDetach: {}, nonIndependent: false, type: '' };
        const open = (re, mode) => ({ re, set: (m, s) => { s.type = String(m[1]).toUpperCase().trim(); s.nonIndependent = true;
            s.augmentDataAttach[s.type] = s.augmentDataAttach[s.type] || []; s.augmentDataDetach[s.type] = s.augmentDataDetach[s.type] || [];
            s.augmentEvalAttach[s.type] = s.augmentEvalAttach[s.type] || ''; s.augmentEvalDetach[s.type] = s.augmentEvalDetach[s.type] || '';
            s.augmentTypes.push(s.type); return mode; } });
        const close = re => ({ re, set: (m, s) => { s.type = ''; return 'none'; } });
        run(note, [
            open(/<AUGMENT:[ ](.*)>/i, 'augment auto'), close(/<\/AUGMENT:[ ](.*)>/i),
            { text: 'augment auto', add: (line, s) => { s.augmentDataAttach[s.type].push(line); s.augmentDataDetach[s.type].push(reverseAugmentLine(line)); } },
            open(/<AUGMENT ATTACH:[ ](.*)>/i, 'augment attach'), close(/<\/AUGMENT ATTACH:[ ](.*)>/i),
            { text: 'augment attach', add: (line, s) => { s.augmentDataAttach[s.type].push(line); } },
            open(/<AUGMENT DETACH:[ ](.*)>/i, 'augment detach'), close(/<\/AUGMENT DETACH:[ ](.*)>/i),
            { text: 'augment detach', add: (line, s) => { s.augmentDataDetach[s.type].push(line); } },
            open(/<AUGMENT ATTACH EVAL:[ ](.*)>/i, 'augment eval attach'), close(/<\/AUGMENT ATTACH EVAL:[ ](.*)>/i),
            { text: 'augment eval attach', add: (line, s) => { s.augmentEvalAttach[s.type] += line + '\n'; } },
            open(/<AUGMENT DETACH EVAL:[ ](.*)>/i, 'augment eval detach'), close(/<\/AUGMENT DETACH EVAL:[ ](.*)>/i),
            { text: 'augment eval detach', add: (line, s) => { s.augmentEvalDetach[s.type] += line + '\n'; } }
        ], st);
        delete st.type;
        return st;
    }

    // ---- durability of a weapon or an armor. def: {durability, variance, maximum, sound: {name, volume, pitch, pan}}
    function durability(note, def) {
        const st = { durability: def.durability, durVariance: def.variance, durMax: def.maximum, breakSound: Object.assign({}, def.sound), breakEval: '' };
        run(note, [
            { re: /<DURABILITY:[ ](\d+)>/i, set: (m, s) => { s.durability = Math.max(1, int(m[1])); } },
            { re: /<DURABILITY VARIANCE:[ ](\d+)>/i, set: (m, s) => { s.durVariance = int(m[1]); } },
            { re: /<DURABILITY MAXIMUM:[ ](\d+)>/i, set: (m, s) => { s.durMax = int(m[1]); } },
            { re: /<(?:UNBREAKABLE|BYPASS DURABILITY)>/i, set: (m, s) => { s.durability = -1; } },
            { re: /<BREAK SOUND NAME:[ ](.*)>/i, set: (m, s) => { s.breakSound.name = String(m[1]); } },
            { re: /<BREAK SOUND VOLUME:[ ](\d+)>/i, set: (m, s) => { s.breakSound.volume = int(m[1]); } },
            { re: /<BREAK SOUND PITCH:[ ](\d+)>/i, set: (m, s) => { s.breakSound.pitch = int(m[1]); } },
            { re: /<BREAK SOUND PAN:[ ]([\+\-]\d+)>/i, set: (m, s) => { s.breakSound.pan = int(m[1]); } },
            { re: /<CUSTOM BREAK EFFECT>/i, set: () => 'custom break effect' }, { re: /<\/CUSTOM BREAK EFFECT>/i, set: () => 'none' },
            { text: 'custom break effect', add: (line, s) => { s.breakEval += line + '\n'; } }
        ], st);
        return st;
    }

    // ---- what an item (or a weapon, an armor) repairs. def: {sound}
    function repair(note, def) {
        const st = { repairWeaponType: [0], repairArmorType: [0], repairSound: Object.assign({}, def.sound), repairWeaponUnbreakable: [false], repairArmorUnbreakable: [false], repairDurabilityEval: '' };
        run(note, [
            { re: /<REPAIR WEAPON:[ ](\d+)>/i, set: (m, s) => { s.repairWeaponType[0] = int(m[1]); } },
            { re: /<REPAIR ARMOR:[ ](\d+)>/i, set: (m, s) => { s.repairArmorType[0] = int(m[1]); } },
            { re: /<REPAIR DURABILITY:[ ](\d+)>/i, set: (m, s) => { s.repairWeaponType[0] = int(m[1]); s.repairArmorType[0] = int(m[1]); } },
            { re: /<REPAIR WTYPE[ ](\d+):[ ](\d+)>/i, set: (m, s) => { s.repairWeaponType[int(m[1])] = int(m[2]); } },
            { re: /<REPAIR ATYPE[ ](\d+):[ ](\d+)>/i, set: (m, s) => { s.repairArmorType[int(m[1])] = int(m[2]); } },
            { re: /<UNBREAKABLE WEAPON>/i, set: (m, s) => { s.repairWeaponUnbreakable[0] = true; } },
            { re: /<UNBREAKABLE ARMOR>/i, set: (m, s) => { s.repairArmorUnbreakable[0] = true; } },
            { re: /<UNBREAKABLE DURABILITY>/i, set: (m, s) => { s.repairWeaponUnbreakable[0] = true; s.repairArmorUnbreakable[0] = true; } },
            { re: /<UNBREAKABLE WTYPE[ ](\d+)>/i, set: (m, s) => { s.repairWeaponUnbreakable[int(m[1])] = true; } },
            { re: /<UNBREAKABLE ATYPE[ ](\d+)>/i, set: (m, s) => { s.repairArmorUnbreakable[int(m[1])] = true; } },
            { re: /<REPAIR SOUND NAME:[ ](.*)>/i, set: (m, s) => { s.repairSound.name = String(m[1]); } },
            { re: /<REPAIR SOUND VOLUME:[ ](\d+)>/i, set: (m, s) => { s.repairSound.volume = int(m[1]); } },
            { re: /<REPAIR SOUND PITCH:[ ](\d+)>/i, set: (m, s) => { s.repairSound.pitch = int(m[1]); } },
            { re: /<REPAIR SOUND PAN:[ ]([\+\-]\d+)>/i, set: (m, s) => { s.repairSound.pan = int(m[1]); } },
            { re: /<CUSTOM REPAIR EFFECT>/i, set: () => 'custom repair eval' }, { re: /<\/CUSTOM REPAIR EFFECT>/i, set: () => 'none' },
            { text: 'custom repair eval', add: (line, s) => { s.repairDurabilityEval += line + '\n'; } }
        ], st);
        return st;
    }

    // ---- what a skill or an item does to the durability of the gear of the one who uses it and of its target.
    // def: {scopes: whether the scope is one of 1..6, hit: 'certain'|'physical'|'magical'|'' , action: {certain, physical, magical},
    //       damage: {certain, physical, magical}, allArmor}
    function durabilityHits(note, def) {
        const st = { userAllWeaponDurability: 0, userRandomWeaponDurability: 0, userAllArmorDurability: 0, userRandomArmorDurability: 0,
            targetAllWeaponDurability: 0, targetRandomWeaponDurability: 0, targetAllArmorDurability: 0, targetRandomArmorDurability: 0 };
        if (def.scopes && def.hit) {
            st.userAllWeaponDurability = def.action[def.hit];
            if (def.allArmor) st.targetAllArmorDurability = def.damage[def.hit]; else st.targetRandomArmorDurability = def.damage[def.hit];
        }
        st.durabilityEval = {};
        st.key = '';
        const tag = (word, field) => ({ re: new RegExp('<' + word + ' DURABILITY:[ ]([\\+\\-]\\d+)>', 'i'), set: (m, s) => { s[typeof field === 'function' ? field(def) : field] = int(m[1]); } });
        const armor = (all, random) => def2 => (def2.allArmor ? all : random);
        run(note, [
            tag('USER WEAPON', 'userAllWeaponDurability'), tag('USER ALL WEAPON', 'userAllWeaponDurability'), tag('USER RANDOM WEAPON', 'userRandomWeaponDurability'),
            tag('USER ARMOR', armor('userAllArmorDurability', 'userRandomArmorDurability')), tag('USER ALL ARMOR', 'userAllArmorDurability'), tag('USER RANDOM ARMOR', 'userRandomArmorDurability'),
            tag('TARGET WEAPON', 'targetAllWeaponDurability'), tag('TARGET ALL WEAPON', 'targetAllWeaponDurability'), tag('TARGET RANDOM WEAPON', 'targetRandomWeaponDurability'),
            tag('TARGET ARMOR', armor('targetAllArmorDurability', 'targetRandomArmorDurability')), tag('TARGET ALL ARMOR', 'targetAllArmorDurability'), tag('TARGET RANDOM ARMOR', 'targetRandomArmorDurability'),
            { re: /<CUSTOM[ ](.*)[ ](.*)[ ](.*)[ ]DURABILITY>/i, set: (m, s) => {
                const who = String(m[1]).toLowerCase(), type = String(m[2]).toLowerCase(), equip = String(m[3]).toLowerCase();
                if (['user', 'target'].indexOf(who) < 0 || ['all', 'random'].indexOf(type) < 0 || ['weapon', 'armor'].indexOf(equip) < 0) return; // skipped
                s.key = who + type + equip; s.durabilityEval[s.key] = ''; return 'custom durability'; } },
            { re: /<\/CUSTOM[ ](.*)[ ](.*)[ ](.*)[ ]DURABILITY>/i, set: (m, s) => { s.key = ''; return 'none'; } },
            { text: 'custom durability', add: (line, s) => { s.durabilityEval[s.key] += line + '\n'; } }
        ], st);
        delete st.key;
        return st;
    }

    // ---- categories of the menu: <Menu Category: a, b>
    function menuCategories(note) {
        const out = [];
        lines(note).forEach(line => {
            const m = /<MENU[ ](?:CATEGORY|CATEGORIES):[ ](.*)>/i.exec(line);
            if (m) String(m[1]).split(',').forEach(s => out.push(s.trim()));
        });
        return { itemCategory: out };
    }

    // ---- pictures for the card of the item: <Picture: file> <Picture Image: file> <Picture Hue: 0..360>
    function pictures(note) {
        const st = { pictureImg: '', pictureHue: 0 };
        run(note, [
            { re: /<(?:PICTURE):[ ](.*)>/i, set: (m, s) => { s.pictureImg = String(m[1]); s.pictureHue = 0; } },
            { re: /<(?:PICTURE IMAGE|PICTURE NAME):[ ](.*)>/i, set: (m, s) => { s.pictureImg = String(m[1]); } },
            { re: /<(?:PICTURE HUE):[ ](\d+)>/i, set: (m, s) => { s.pictureHue = clamp(int(m[1]), 0, 360); } }
        ], st);
        return st;
    }

    return { core, augmentSlots, augmentParts, reverseAugmentLine, durability, repair, durabilityHits, menuCategories, pictures };
});

// ---- logic/rules.js
// Pure rules of the items: the random variance of a new copy, its durability, the colour of the durability, the category
// lists, the size of a picture. Nothing here reads MV: what is random comes in as `rng` (a function that gives 0..1).
PERPLO.Core.define('items/rules', [], function () {
    const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
    const EFFECT_RECOVER_HP = 11, EFFECT_RECOVER_MP = 12;

    // Stats of a new weapon or armor: each one that is not 0 moves by a whole number between -v and +v (2v+1 chances).
    // Unless negatives are allowed, a stat that was not negative in the base item does not go under 0.
    // The dice are thrown stat by stat in order 0..7, only for the ones that are not 0.
    function varyParams(params, baseParams, variance, allowNegative, rng) {
        if (variance <= 0) return params;
        const span = variance * 2 + 1;
        for (let i = 0; i < 8; i++) {
            if (params[i] === 0) continue;
            params[i] += Math.floor(rng() * span - variance);
            if (!allowNegative && baseParams[i] >= 0) params[i] = Math.max(params[i], 0);
        }
        return params;
    }

    // Effects of a new item: the healing of HP and MP moves too. The rate (value1) by whole percents, kept in 0..1; the
    // fixed amount (value2) by whole points. For each effect, the rate first, then the amount.
    function varyEffects(effects, variance, rng) {
        if (variance <= 0) return effects;
        const span = variance * 2 + 1;
        effects.forEach(e => {
            if (e.code !== EFFECT_RECOVER_HP && e.code !== EFFECT_RECOVER_MP) return;
            if (e.value1 !== 0) {
                e.value1 += Math.floor(rng() * span - variance) * 0.01;
                e.value1 = clamp(parseFloat(e.value1.toFixed(2)), 0, 1);
            }
            if (e.value2 !== 0) e.value2 += Math.floor(rng() * span - variance);
        });
        return effects;
    }

    // Durability of a new copy: the base one, moved by the variance (the dice are thrown even when it is 0, unless
    // the item is unbreakable), kept in 0..maximum. A negative variance (not the case of a shop's stock) skips the dice.
    function newDurability(base, variance, maximum, rng) {
        let d = base;
        if (d <= 0) return d;
        if (variance >= 0) d += Math.floor(rng() * (variance * 2 + 1) - variance);
        return clamp(d, 0, maximum);
    }

    // The colour of the durability line: the first step the current value reaches, as a share of the base durability.
    // colors: {max, rate190, rate175, rate150, rate120, rate110, rate100, rate80, rate50, rate25, rate10, rate1}
    function durabilityColor(cur, max, base, colors) {
        if (cur === max) return colors.max;
        const steps = [[1.9, 'rate190'], [1.75, 'rate175'], [1.5, 'rate150'], [1.2, 'rate120'], [1.1, 'rate110'], [1.0, 'rate100'],
            [0.8, 'rate80'], [0.5, 'rate50'], [0.25, 'rate25'], [0.1, 'rate10']];
        for (const [rate, key] of steps) if (cur >= rate * base) return colors[key];
        return colors.rate1;
    }

    // A repair item repairs a weapon or an armor of type t by: its general amount plus the one for the type. Returns the
    // durability after (kept in 0..max), or -1 if the repair makes it unbreakable. Unbreakable gear stays as it is.
    function repaired(durability, type, amounts, unbreakable, max) {
        if (unbreakable && (unbreakable[0] || unbreakable[type])) return -1;
        if (durability < 0) return durability;
        let d = durability + (amounts && amounts[0] || 0);
        if (amounts && amounts[type] && amounts[type] > 0) d += amounts[type];
        return clamp(d, 0, max);
    }

    // The size a picture is drawn at: it shrinks (keeping its shape) to fit the width and then the height.
    function fitPicture(w, h, maxW, maxH) {
        let dw = w, dh = h;
        if (dw > maxW) { const rate = maxW / dw; dw = Math.floor(dw * rate); dh = Math.floor(dh * rate); }
        if (dh > maxH) { const rate = maxH / dh; dw = Math.floor(dw * rate); dh = Math.floor(dh * rate); }
        return [dw, dh];
    }

    // The kind of category an entry of «Category Order» is, tried in this order (an entry is the first one it contains):
    // {symbol, ext, label: [source, key]} where the label is read from: 'text' (the text itself), 'names' (the names
    // of the options), 'term' (a word of the game: item, weapon, armor, keyItem), 'wtype' / 'atype' / 'etype' (the
    // database's names by id). Anything else gives null.
    function categoryOf(entry) {
        const e = String(entry).trim();
        let m;
        if ((m = /Category:(.*)/i.exec(e))) return { symbol: 'Category', ext: String(m[1]), label: ['text', String(m[1])] };
        if (/AllItems/i.test(e)) return { symbol: 'AllItems', ext: null, label: ['term', 'item'] };
        if (/RegularItems/i.test(e)) return { symbol: 'item', ext: null, label: ['term', 'item'] };
        if (/KeyItems/i.test(e)) return { symbol: 'keyItem', ext: null, label: ['term', 'keyItem'] };
        for (const key of ['HiddenItemA', 'HiddenItemB', 'Nonconsumable', 'Consumable', 'AlwaysUsable', 'BattleUsable', 'FieldUsable', 'NeverUsable']) {
            if (new RegExp(key, 'i').test(e)) return { symbol: key, ext: null, label: ['names', key] };
        }
        if (/Items/i.test(e)) return { symbol: 'item', ext: null, label: ['term', 'item'] };
        if (/Weapons/i.test(e)) return { symbol: 'weapon', ext: null, label: ['term', 'weapon'] };
        if ((m = /WType:(\d+)/i.exec(e))) return { symbol: 'WType', ext: parseInt(m[1], 10), label: ['wtype', parseInt(m[1], 10)] };
        if (/Armors/i.test(e)) return { symbol: 'armor', ext: null, label: ['term', 'armor'] };
        if ((m = /AType:(\d+)/i.exec(e))) return { symbol: 'AType', ext: parseInt(m[1], 10), label: ['atype', parseInt(m[1], 10)] };
        if ((m = /EType:(\d+)/i.exec(e))) return { symbol: 'EType', ext: parseInt(m[1], 10), label: ['etype', parseInt(m[1], 10)] };
        return null;
    }

    // Does the item belong to the category? `is` tells what it is ({item, weapon, armor}: functions of the item).
    function inCategory(symbol, ext, item, is) {
        const isItem = is.item(item);
        switch (symbol) {
            case 'AllItems': return isItem;
            case 'item': case 'RegularItems': return isItem && item.itypeId === 1;
            case 'keyItem': return isItem && item.itypeId === 2;
            case 'HiddenItemA': return isItem && item.itypeId === 3;
            case 'HiddenItemB': return isItem && item.itypeId === 4;
            case 'Consumable': return isItem && item.consumable;
            case 'Nonconsumable': return isItem && !item.consumable;
            case 'AlwaysUsable': return isItem && [0].indexOf(item.occasion) >= 0;
            case 'BattleUsable': return isItem && [0, 1].indexOf(item.occasion) >= 0;
            case 'FieldUsable': return isItem && [0, 2].indexOf(item.occasion) >= 0;
            case 'NeverUsable': return isItem && [3].indexOf(item.occasion) >= 0;
            case 'weapon': return is.weapon(item);
            case 'WType': return is.weapon(item) && item.wtypeId === ext;
            case 'armor': return is.armor(item);
            case 'AType': return is.armor(item) && item.atypeId === ext;
            case 'EType': return !!item && item.etypeId === ext;
            case 'Category': return !!item && (item.itemCategory || []).indexOf(ext) >= 0;
            default: return false;
        }
    }

    // The order the party's copies are listed in: by the item they come from. (The comparison never says «equal», as the
    // plugin before: copies of the same base keep the order the engine's sort leaves them in.)
    const sortByBase = (a, b) => {
        const aa = a.baseItemId ? a.baseItemId : a.id, bb = b.baseItemId ? b.baseItemId : b.id;
        if (aa < bb) return -1;
        return 1;
    };

    return { clamp, varyParams, varyEffects, newDurability, durabilityColor, repaired, fitPicture, categoryOf, inCategory, sortByBase };
});

// ---- mv/augments.js
// Augments: components (items, weapons, armors with <Augment: type> notes) that go into the slots of an independent weapon or
// armor, and what they do to it while they are there (stats, rates, traits, names, icon, colour, picture) and when they
// come out again. Each copy keeps which slot has which component («item 20», «weapon 3012», «none»).
PERPLO.Core.define('items/augments', ['items/core', 'items/params', 'items/augment-lines', 'items/compat'], function (Core, P, A, Y) {
    const { ItemManager, wrap, PR } = Core;
    const BB = () => Game_BattlerBase;

    // names -> ids for «Add Skill: Fire»: the one with the highest id wins when a name is repeated; icons in the names of
    // the types and elements are ignored
    let refs = null;
    const byName = (list, clean) => {
        const map = {};
        for (let i = 1; i < list.length; i++) {
            const name = clean ? String(list[i]).toUpperCase().replace(/\\I\[(\d+)\]/gi, '') : list[i] && list[i].name && String(list[i].name).toUpperCase();
            if (name && name.length > 0) map[name] = i;
        }
        return map;
    };
    const ref = kind => {
        refs = refs || { skill: byName($dataSkills), state: byName($dataStates), stype: byName($dataSystem.skillTypes, true), element: byName($dataSystem.elements, true) };
        return refs[kind];
    };
    const idOf = (spec, kind) => (spec.id !== undefined ? spec.id : ref(kind)[spec.name]);
    const attaching = () => $gameTemp._augmentSetting === 'attach';

    // ---- the slots of a copy
    ItemManager.checkAugmentSlots = function (item) {
        if (DataManager.isItem(item)) return;
        if (item.augmentSlots === undefined) item.augmentSlots = JsonEx.makeDeepCopy(DataManager.getBaseItem(item).augmentSlots);
        item.augmentSlotEnable = item.augmentSlotEnable || [];
        item.augmentSlotItems = item.augmentSlotItems || [];
        for (let i = 0; i < item.augmentSlots.length; ++i) {
            if (item.augmentSlotEnable[i] === undefined) item.augmentSlotEnable[i] = true;
            if (item.augmentSlotItems[i] === undefined) item.augmentSlotItems[i] = 'none';
        }
    };
    // Put `effectItem` in the slot (null: leave it empty). What was there comes out first and goes back to the bag;
    // `gain` is how many of the new one the bag loses.
    ItemManager.applyAugmentEffects = function (item, effectItem, slotId, gain) {
        if (!item) return;
        gain = gain || 0;
        this.checkAugmentSlots(item);
        if (item.augmentSlotItems[slotId] !== 'none') {
            const augment = this.removeAugmentFromSlot(item, slotId);
            if (augment) $gameParty.gainItem(augment, gain);
        }
        this.installAugmentToSlot(item, effectItem, slotId);
        $gameParty.loseItem(effectItem, gain);
        this.augmentRefreshParty(item);
    };
    ItemManager.removeAugmentFromSlot = function (item, slotId) {
        $gameTemp._augmentSetting = 'detach';
        const type = item.augmentSlots[slotId].toUpperCase().trim();
        const augment = this.augmentInSlot(item, slotId);
        if (!augment) { $gameTemp._augmentSetting = undefined; return augment; }
        const list = augment.augmentDataDetach[type];
        if (list && list.length > 0) this.processAugmentList(item, augment, slotId, list);
        this.processAugmentEval(augment.augmentEvalDetach[type], item, augment, slotId);
        $gameTemp._augmentSetting = undefined;
        return augment;
    };
    ItemManager.removeAllAugments = function (item) {
        this.checkAugmentSlots(item);
        const out = [];
        for (let i = 0; i < item.augmentSlotItems.length; ++i) out.push(this.removeAugmentFromSlot(item, i));
        return out;
    };
    ItemManager.installAugmentToSlot = function (item, effectItem, slotId) {
        $gameTemp._augmentSetting = 'attach';
        const type = item.augmentSlots[slotId].toUpperCase().trim();
        if (DataManager.isItem(effectItem)) item.augmentSlotItems[slotId] = 'item ' + effectItem.id;
        else if (DataManager.isWeapon(effectItem)) item.augmentSlotItems[slotId] = 'weapon ' + effectItem.id;
        else if (DataManager.isArmor(effectItem)) item.augmentSlotItems[slotId] = 'armor ' + effectItem.id;
        else if (effectItem === null) { item.augmentSlotItems[slotId] = 'none'; $gameTemp._augmentSetting = undefined; return; }
        if (!effectItem) { $gameTemp._augmentSetting = undefined; return; }
        const list = effectItem.augmentDataAttach[type];
        if (list && list.length > 0) this.processAugmentList(item, effectItem, slotId, list);
        this.processAugmentEval(effectItem.augmentEvalAttach[type], item, effectItem, slotId);
        $gameTemp._augmentSetting = undefined;
    };
    ItemManager.installAugments = function (item, augments) {
        this.checkAugmentSlots(item);
        for (let i = 0; i < augments.length; ++i) this.installAugmentToSlot(item, augments[i], i);
    };
    // the component in a slot, from the text that is kept («item 20»)
    ItemManager.augmentInSlot = function (item, slotId) {
        const text = item.augmentSlotItems[slotId];
        let m;
        if ((m = /ITEM[ ](\d+)/i.exec(text))) return $dataItems[parseInt(m[1], 10)] || null;
        if ((m = /WEAPON[ ](\d+)/i.exec(text))) return $dataWeapons[parseInt(m[1], 10)] || null;
        if ((m = /ARMOR[ ](\d+)/i.exec(text))) return $dataArmors[parseInt(m[1], 10)] || null;
        return null;
    };
    ItemManager.augmentRefreshParty = function (item) {
        $gameParty.allMembers().forEach(member => { if (member && member.equips().contains(item)) member.refresh(); });
    };
    ItemManager.processAugmentList = function (item, effectItem, slotId, list) {
        for (let i = 0; i < list.length; ++i) this.processAugmentEffect(list[i], item, effectItem, slotId);
    };

    // ---- one line of an augment
    ItemManager.processAugmentEffect = function (line, mainItem, effectItem, slot) {
        const fx = A.parseLine(line, { passive: !!Imported.YEP_AutoPassiveStates, picture: true });
        if (!fx) return;
        switch (fx.kind) {
            case 'cannotDetach': return this.applyAugmentCanotDetach(mainItem, slot);
            case 'attackElement': return this.applyAugmentAttackElement(mainItem, fx.text, fx.add);
            case 'attackState': return this.applyAugmentAttackState(mainItem, fx.text, fx.add);
            case 'debuffRate': return this.applyAugmentDebuff(mainItem, fx.text, fx.add);
            case 'elementRate': return this.applyAugmentElement(mainItem, fx.text, fx.add);
            case 'passiveState': return this.applyAugmentPassiveState(mainItem, fx.text, fx.add);
            case 'skill': return this.applyAugmentSkill(mainItem, fx.text, fx.add);
            case 'skillType': return this.applyAugmentSkillType(mainItem, fx.text, fx.add);
            case 'stateRate': return this.applyAugmentStateRate(mainItem, fx.text, fx.add);
            case 'stateResist': return this.applyAugmentStateResist(mainItem, fx.text, fx.add);
            case 'baseName': return this.applyAugmentSetBaseName(mainItem, fx.text, slot, fx.add);
            case 'prefix': return this.applyAugmentSetPrefix(mainItem, fx.text, slot, fx.add);
            case 'suffix': return this.applyAugmentSetSuffix(mainItem, fx.text, slot, fx.add);
            case 'priorityName': return this.applyAugmentSetPriorityName(mainItem, fx.text, slot, fx.add);
            case 'icon': return this.applyAugmentSetIcon(mainItem, fx.text, slot, fx.add);
            case 'pictureImg': return this.applyAugmentSetPictureImg(mainItem, fx.text, slot, fx.add);
            case 'pictureHue': return this.applyAugmentSetPictureHue(mainItem, fx.text, slot, fx.add);
            case 'textColor': return this.applyAugmentSetTextColor(mainItem, fx.text, slot, fx.add);
            case 'paramRate': return this.applyAugmentParamRate(mainItem, fx.param, fx.value);
            case 'paramPlus': return this.applyAugmentParamPlus(mainItem, fx.param, fx.value);
        }
    };

    // traits of the copy that the augment adds or takes away (a taken-away one is the last that matches exactly)
    ItemManager.adjustItemTrait = function (mainItem, code, dataId, value, add) {
        if (add) this.addTraitToItem(mainItem, code, dataId, value);
        else this.deleteTraitFromItem(mainItem, code, dataId, value);
    };
    ItemManager.addTraitToItem = function (mainItem, code, dataId, value) { mainItem.traits.push({ code, dataId, value }); };
    ItemManager.deleteTraitFromItem = function (mainItem, code, dataId, value) {
        const index = this.getMatchingTraitIndex(mainItem, code, dataId, value);
        if (index >= 0) mainItem.traits.splice(index, 1);
    };
    ItemManager.getMatchingTraitIndex = function (mainItem, code, dataId, value) {
        let i = mainItem.traits.length;
        while (i--) {
            const t = mainItem.traits[i];
            if (t.code === code && t.dataId === dataId && t.value === value) return i;
        }
        return i;
    };
    ItemManager.applyAugmentCanotDetach = function (mainItem, slotId) { mainItem.augmentSlotEnable[slotId] = false; };
    ItemManager.applyAugmentAttackElement = function (mainItem, element, add) {
        const id = idOf(A.idOrName(element), 'element');
        if (id) this.adjustItemTrait(mainItem, BB().TRAIT_ATTACK_ELEMENT, id, 0, add);
    };
    ItemManager.applyAugmentAttackState = function (mainItem, text, add) {
        const spec = A.stateWithRate(text), id = idOf(spec, 'state');
        if (id) this.adjustItemTrait(mainItem, BB().TRAIT_ATTACK_STATE, id, spec.rate, add);
    };
    ItemManager.applyAugmentDebuff = function (mainItem, text, add) {
        const spec = A.debuffPair(text);
        if (!spec) return;
        const paramId = A.paramId(spec.param);
        if (paramId < 0 || paramId > 7) return;
        this.adjustItemTrait(mainItem, BB().TRAIT_DEBUFF_RATE, paramId, spec.rate, spec.relative ? attaching() : add);
    };
    ItemManager.applyAugmentElement = function (mainItem, text, add) {
        const spec = A.ratePair(text);
        if (!spec) return;
        const id = idOf(spec, 'element');
        if (id) this.adjustItemTrait(mainItem, BB().TRAIT_ELEMENT_RATE, id, spec.rate, spec.relative ? attaching() : add);
    };
    ItemManager.applyAugmentPassiveState = function (mainItem, text, add) {
        const id = idOf(A.idOrName(text), 'state');
        if (!id) return;
        mainItem.passiveStates = mainItem.passiveStates || [];
        if (add) mainItem.passiveStates.push(id);
        else { const index = mainItem.passiveStates.indexOf(id); if (index >= 0) mainItem.passiveStates.splice(index, 1); }
    };
    ItemManager.applyAugmentSkill = function (mainItem, text, add) {
        const id = idOf(A.idOrName(text), 'skill');
        if (id) this.adjustItemTrait(mainItem, BB().TRAIT_SKILL_ADD, id, 1, add);
    };
    ItemManager.applyAugmentSkillType = function (mainItem, text, add) {
        const id = idOf(A.idOrName(text), 'stype');
        if (id) this.adjustItemTrait(mainItem, BB().TRAIT_STYPE_ADD, id, 1, add);
    };
    ItemManager.applyAugmentStateRate = function (mainItem, text, add) {
        const spec = A.ratePair(text);
        if (!spec) return;
        const id = idOf(spec, 'state');
        if (id) this.adjustItemTrait(mainItem, BB().TRAIT_STATE_RATE, id, spec.rate, spec.relative ? attaching() : add);
    };
    ItemManager.applyAugmentStateResist = function (mainItem, text, add) {
        const id = idOf(A.idOrName(text), 'state');
        if (id) this.adjustItemTrait(mainItem, BB().TRAIT_STATE_RESIST, id, 1, add);
    };
    ItemManager.getAugmentFirstValue = function (array, def) { return A.firstSet(array, def); };

    // names, icon, colour and picture: each slot keeps its own, and the first slot that has one decides
    const keep = (mainItem, field, slot, value, add) => { mainItem[field] = mainItem[field] || []; mainItem[field][slot] = add ? value : undefined; };
    ItemManager.applyAugmentSetBaseName = function (mainItem, text, slot, add) {
        keep(mainItem, 'augmentBaseNames', slot, text, add);
        this.setBaseName(mainItem, this.getAugmentFirstValue(mainItem.augmentBaseNames, DataManager.getBaseItem(mainItem).name));
        this.updateItemName(mainItem);
    };
    ItemManager.applyAugmentSetPrefix = function (mainItem, text, slot, add) {
        keep(mainItem, 'augmentPrefixes', slot, text, add);
        this.setNamePrefix(mainItem, this.getAugmentFirstValue(mainItem.augmentPrefixes, ''));
        this.updateItemName(mainItem);
    };
    ItemManager.applyAugmentSetSuffix = function (mainItem, text, slot, add) {
        keep(mainItem, 'augmentSuffixes', slot, text, add);
        this.setNameSuffix(mainItem, this.getAugmentFirstValue(mainItem.augmentSuffixes, ''));
        this.updateItemName(mainItem);
    };
    ItemManager.applyAugmentSetPriorityName = function (mainItem, text, slot, add) {
        keep(mainItem, 'augmentPriorityNames', slot, text, add);
        this.setPriorityName(mainItem, this.getAugmentFirstValue(mainItem.augmentPriorityNames, ''));
        this.updateItemName(mainItem);
    };
    ItemManager.applyAugmentSetIcon = function (mainItem, icon, slot, add) {
        keep(mainItem, 'augmentIcons', slot, icon, add);
        mainItem.iconIndex = this.getAugmentFirstValue(mainItem.augmentIcons, DataManager.getBaseItem(mainItem).iconIndex);
    };
    ItemManager.applyAugmentSetTextColor = function (mainItem, color, slot, add) {
        keep(mainItem, 'augmentTextColor', slot, color, add);
        mainItem.textColor = this.getAugmentFirstValue(mainItem.augmentTextColor, 0);
    };
    ItemManager.applyAugmentSetPictureImg = function (mainItem, img, slot, add) {
        keep(mainItem, 'augmentPictureImg', slot, img, add);
        mainItem.pictureImg = this.getAugmentFirstValue(mainItem.augmentPictureImg, DataManager.getBaseItem(mainItem).pictureImg);
    };
    ItemManager.applyAugmentSetPictureHue = function (mainItem, hue, slot, add) {
        keep(mainItem, 'augmentPictureHue', slot, hue, add);
        mainItem.pictureHue = this.getAugmentFirstValue(mainItem.augmentPictureHue, DataManager.getBaseItem(mainItem).pictureHue);
    };

    // «ATK: +10%» (a rate, while attached) and «ATK: +5» (a number, undone by its opposite when it comes out)
    ItemManager.applyAugmentParamRate = function (mainItem, param, value) {
        const t = A.rateTrait(param, value);
        if (!t) return;
        const code = t.kind === 'param' ? BB().TRAIT_PARAM : t.kind === 'xparam' ? BB().TRAIT_XPARAM : BB().TRAIT_SPARAM;
        this.adjustItemTrait(mainItem, code, t.id, t.value, attaching());
    };
    ItemManager.applyAugmentParamPlus = function (mainItem, param, value) {
        const id = A.paramId(param);
        if (id >= 0) { mainItem.params[id] += value; return; }
        if (param === 'PRICE' || param === 'COST') mainItem.price += value;
        else if (param === 'BOOST') { mainItem.boostCount += value; this.updateItemName(mainItem); }
    };
    // <Augment Attach Eval: type> / <Augment Detach Eval: type>: the note's code, with the copy as item, weapon, armor and mainItem
    ItemManager.processAugmentEval = function (code, item, effectItem, slotId) {
        if (!code) return;
        const mainItem = item, weapon = item, armor = item, baseItem = DataManager.getBaseItem(item), baseWeapon = baseItem, baseArmor = baseItem;
        const s = $gameSwitches._data, v = $gameVariables._data;
        try { eval(code); } catch (e) { Y.Util.displayError(e, code, 'ATTACH AUGMENT CUSTOM EFFECT ERROR'); }
    };

    // ---- the game's settings: may the player attach augments, are they shown in the card (plugin commands change them)
    wrap(Game_System.prototype, 'initialize', prev => function () { prev.apply(this, arguments); this.initAugments(); });
    Game_System.prototype.initAugments = function () { this._augmentsEnabled = PR.AugmentEnable; this._augmentsShow = P.augmentsShown; };
    Game_System.prototype.isAugmentEnabled = function () { if (this._augmentsEnabled === undefined) this.initAugments(); return this._augmentsEnabled; };
    Game_System.prototype.setAugmentEnable = function (value) { if (this._augmentsEnabled === undefined) this.initAugments(); this._augmentsEnabled = value; };
    Game_System.prototype.isAugmentShown = function () { if (this._augmentsShow === undefined) this.initAugments(); return this._augmentsShow; };
    Game_System.prototype.setAugmentShow = function (value) { if (this._augmentsShow === undefined) this.initAugments(); this._augmentsShow = value; };
    wrap(Game_Interpreter.prototype, 'pluginCommand', prev => function (command, args) {
        prev.call(this, command, args);
        if (command === 'EnableAugments') $gameSystem.setAugmentEnable(true);
        if (command === 'DisableAugments') $gameSystem.setAugmentEnable(false);
        if (command === 'ShowAugments') $gameSystem.setAugmentShow(true);
        if (command === 'HideAugments') $gameSystem.setAugmentShow(false);
    });
    return {};
});

// ---- mv/compat.js
// What the plugins that stay (YEP_EquipCore, YEP_ShopMenuCore, PERPLO_SKILLS_CORE, PERPLO_MENU_CORE, SAOR DOMINA) look up from
// the plugins this one replaces: the Yanfly namespaces, their versions, the Imported flags and Yanfly.Param.*. They are
// read under the names and with the kinds of value they always had; only the names, no code of those plugins.
// TEMPORARY, like PERPLO_CORE's: it goes with the last YEP plugin that asks.
PERPLO.Core.define('items/compat', ['items/params', 'items/format'], function (P, F) {
    const Y = window.Yanfly = window.Yanfly || {};
    Y.Param = Y.Param || {};
    Y.Util = Y.Util || {};
    Y.Item = Y.Item || {}; Y.Item.version = 1.30;
    Y.Augment = Y.Augment || {}; Y.Augment.version = 1.11;
    Y.IDur = Y.IDur || {}; Y.IDur.version = 1.04;
    Y.ItemCat = Y.ItemCat || {}; Y.ItemCat.version = 1.01;
    Y.IPI = Y.IPI || {}; Y.IPI.version = 1.01;
    // digit grouping and error reporting are PERPLO_CORE's (mv/compat); alone, plain ones
    if (!Y.Util.toGroup) Y.Util.toGroup = v => v;
    if (!Y.Util.displayError) Y.Util.displayError = (e, code, message) => { console.log(message); console.log(code || 'NON-EXISTENT'); console.error(e); };

    const list = text => F.list(text, true);
    Object.assign(Y.Param, {
        ItemMaxItems: P.maxItems, ItemMaxWeapons: P.maxWeapons, ItemMaxArmors: P.maxArmors, ItemStartingId: P.startingId, ItemRandomVariance: P.randomVariance,
        ItemNegVar: P.negativeVariance, ItemNameFmt: P.nameFormat, ItemNameSpacing: String(P.nameSpacing), ItemBoostFmt: P.boostFormat,
        ItemSceneItem: P.sceneItem, ItemShEquipped: P.listEquipped, ItemShowIcon: P.showIcon, ItemIconSize: P.iconSize, ItemFontSize: P.fontSize,
        ItemCmdAlign: P.commandAlign, ItemRecoverFmt: P.recoveryFormat, ItemAddState: P.addState, ItemAddBuff: P.addBuff, ItemRemoveState: P.removeState,
        ItemRemoveBuff: P.removeBuff, ItemMaxIcons: P.maxIcons, ItemUseCmd: P.useCommand, ItemCarryFmt: P.carryFormat, ItemNoteParse: P.midgameNotes,
        AugmentWeapons: list(P.weaponSlots), AugmentArmors: list(P.armorSlots), AugmentEnable: P.augmentsOn, AugmentShow: P.augmentInfo,
        AugmentSlotFmt: P.slotFormat, AugmentNoneText: P.noAugment, AugmentRemoveText: P.removeAugment, AugmentInfoTitle: P.infoTitle, AugmentInfoAlign: P.titleAlign,
        IDurDefaultDur: P.durability, IDurDefaultVar: P.durVariance, IDurDefaultMax: P.durMax, IDurPhysicalAction: P.physicalAction, IDurMagicalAction: P.magicalAction,
        IDurCertainAction: P.certainAction, IDurDamageAllArmor: P.damageAllArmor, IDurPhysicalDmg: P.physicalDamage, IDurMagicalDmg: P.magicalDamage, IDurCertainDmg: P.certainDamage,
        IDurBrokenText: P.brokenText, IDurBrokenWait: P.brokenWait, IDurBreakName: P.breakSound, IDurBreakVol: P.breakVolume, IDurBreakPitch: P.breakPitch, IDurBreakPan: P.breakPan,
        IDurShowRepair: P.showRepair, IDurEnRepair: P.enableRepair, IDurCmdRepair: P.repairCommand, IDurRepairName: P.repairSound, IDurRepairVol: P.repairVolume,
        IDurRepairPitch: P.repairPitch, IDurRepairPan: P.repairPan, IDurShowDur: P.showDurability, IDurText: P.durabilityText, IDurFmt: P.durabilityFormat,
        IDurShowUnbr: P.showUnbreakable, IDurUnbreakable: P.unbreakableText, IDurColor: P.colors,
        // new in PERPLO_ITEMS_CORE: what the gear says when its durability is gone
        IDurBreakMode: P.breakMode, IDurBrokenLabel: P.brokenLabel, IDurBrokenColor: P.brokenColor,
        ItemCatOrder: F.list(P.categoryOrder, false), ItemCatNames: Object.assign({}, P.categoryNames),
        ItemImageMaxWidth: P.imageWidth, ItemImageMaxHeight: P.imageHeight
    });
    return Y;
});

// ---- mv/core.js
// Independent items: every weapon and armor the party gets is a copy of its own (its own name, stats, durability,
// augments), kept in the saved game and in the database after the original entries. This is the base of the others
// (augments, durability, categories, pictures): the database notes, the copies, the party and the actors that hold them.
PERPLO.Core.define('items/core', ['items/compat', 'items/format', 'items/notes', 'items/rules'], function (Y, F, N, R) {
    const PR = Y.Param;
    const wrap = (owner, method, make) => { owner[method] = make(owner[method]); };
    const each = (group, fn) => { for (let n = 1; n < group.length; n++) if (group[n]) fn(group[n], n); };

    // ---- the notes of the database, read once when it has loaded (in the order the plugins before did, so a copy has its
    // fields in the same order)
    function ItemManager() { throw new Error('This is a static class'); }
    window.ItemManager = ItemManager;

    // the read of a group of the database: what the note gives is put on each entry
    const give = (group, read) => each(group, obj => Object.assign(obj, read(obj)));
    DataManager.processItemCoreNotetags = function (group) {
        give(group, obj => N.core(obj.note, { randomVariance: PR.ItemRandomVariance, textColor: Imported.YEP_CoreEngine ? PR.ColorNormal : 0 }));
    };
    DataManager.processAugmentNotetags1 = function (group, isWeapon) {
        give(group, obj => N.augmentSlots(obj.note, isWeapon ? PR.AugmentWeapons : PR.AugmentArmors));
    };
    DataManager.processAugmentNotetags2 = function (group) {
        give(group, obj => { const parts = N.augmentParts(obj.note); if (parts.nonIndependent) obj.nonIndependent = true; delete parts.nonIndependent; return parts; });
    };
    const soundOf = (name, volume, pitch, pan) => ({ name, volume, pitch, pan });
    DataManager.processIDurNotetags1 = function (group) {
        give(group, obj => N.durability(obj.note, { durability: PR.IDurDefaultDur, variance: PR.IDurDefaultVar, maximum: PR.IDurDefaultMax,
            sound: soundOf(PR.IDurBreakName, PR.IDurBreakVol, PR.IDurBreakPitch, PR.IDurBreakPan) }));
    };
    DataManager.processIDurNotetags2 = function (group) {
        give(group, obj => N.repair(obj.note, { sound: soundOf(PR.IDurRepairName, PR.IDurRepairVol, PR.IDurRepairPitch, PR.IDurRepairPan) }));
    };
    DataManager.processIDurNotetags3 = function (group) {
        const hit = type => (type === Game_Action.HITTYPE_PHYSICAL ? 'physical' : type === Game_Action.HITTYPE_MAGICAL ? 'magical' : type === Game_Action.HITTYPE_CERTAIN ? 'certain' : '');
        give(group, obj => N.durabilityHits(obj.note, { scopes: [1, 2, 3, 4, 5, 6].indexOf(obj.scope) >= 0, hit: hit(obj.hitType), allArmor: PR.IDurDamageAllArmor,
            action: { physical: PR.IDurPhysicalAction, magical: PR.IDurMagicalAction, certain: PR.IDurCertainAction },
            damage: { physical: PR.IDurPhysicalDmg, magical: PR.IDurMagicalDmg, certain: PR.IDurCertainDmg } }));
    };
    DataManager.processItemCategoriesNotetags1 = function (group) { give(group, obj => N.menuCategories(obj.note)); };
    DataManager.processItemImageNotetags1 = function (group) { give(group, obj => N.pictures(obj.note)); };

    wrap(DataManager, 'isDatabaseLoaded', prev => function () {
        if (!prev.apply(this, arguments)) return false;
        if (!Y._loaded_YEP_ItemCore) {
            this.setDatabaseLengths();
            [$dataItems, $dataWeapons, $dataArmors].forEach(g => this.processItemCoreNotetags(g));
            this.processAugmentNotetags1($dataWeapons, true);
            this.processAugmentNotetags1($dataArmors, false);
            [$dataItems, $dataWeapons, $dataArmors].forEach(g => this.processAugmentNotetags2(g));
            this.processIDurNotetags1($dataWeapons);
            this.processIDurNotetags1($dataArmors);
            [$dataItems, $dataWeapons, $dataArmors].forEach(g => this.processIDurNotetags2(g));
            this.processIDurNotetags3($dataSkills);
            this.processIDurNotetags3($dataItems);
            [$dataItems, $dataWeapons, $dataArmors].forEach(g => this.processItemCategoriesNotetags1(g));
            [$dataItems, $dataWeapons, $dataArmors].forEach(g => this.processItemImageNotetags1(g));
            Y._loaded_YEP_ItemCore = Y._loaded_YEP_X_AttachAugments = Y._loaded_YEP_X_ItemDurability = Y._loaded_YEP_X_ItemCategories = Y._loaded_YEP_X_ItemPictureImg = true;
            Y.YEP_X_AttachAugments = true;
        }
        return true;
    });
    DataManager.setDatabaseLengths = function () {
        this._baseItemsLength = $dataItems.length;
        this._baseWeaponsLength = $dataWeapons.length;
        this._baseArmorsLength = $dataArmors.length;
    };

    // ---- the copies: where they live, how they join the database and the saved game
    wrap(DataManager, 'createGameObjects', prev => function () { prev.apply(this, arguments); this.createIndependentObjects(); });
    DataManager.createIndependentObjects = function () { this.createIndependentGroups(); this.loadIndependentItems(); };
    DataManager.createIndependentGroups = function () { this._independentItems = []; this._independentWeapons = []; this._independentArmors = []; };
    // The database after its own entries: the copies, from the number «Starting ID» + 1 on (so they never meet the originals).
    DataManager.loadIndependentItems = function () {
        if (PR.ItemMaxItems > 0) {
            $dataItems.splice(DataManager._baseItemsLength, $dataItems.length - DataManager._baseItemsLength);
            this.setIndependentLength($dataItems);
            $dataItems = $dataItems.concat(this._independentItems);
        }
        if (PR.ItemMaxWeapons > 0) {
            $dataWeapons.splice(DataManager._baseWeaponsLength, $dataWeapons.length - DataManager._baseWeaponsLength);
            this.setIndependentLength($dataWeapons);
            $dataWeapons = $dataWeapons.concat(this._independentWeapons);
        }
        if (PR.ItemMaxArmors > 0) {
            $dataArmors.splice(DataManager._baseArmorsLength, $dataArmors.length - DataManager._baseArmorsLength);
            this.setIndependentLength($dataArmors);
            $dataArmors = $dataArmors.concat(this._independentArmors);
        }
    };
    DataManager.setIndependentLength = function (group) { while (group.length <= PR.ItemStartingId) group.push(null); };
    // saving without MV's warning of a big file (the copies make it big on purpose)
    DataManager.saveGameWithoutRescue = function (savefileId) {
        StorageManager.save(savefileId, JsonEx.stringify(this.makeSaveContents()));
        this._lastAccessedId = savefileId;
        const info = this.loadGlobalInfo() || [];
        info[savefileId] = this.makeSavefileInfo();
        this.saveGlobalInfo(info);
        return true;
    };
    wrap(DataManager, 'makeSaveContents', prev => function () {
        const contents = prev.apply(this, arguments);
        contents.items = this._independentItems;
        contents.weapons = this._independentWeapons;
        contents.armors = this._independentArmors;
        return contents;
    });
    wrap(DataManager, 'extractSaveContents', prev => function (contents) {
        prev.apply(this, arguments);
        this._independentItems = contents.items || [];
        this._independentWeapons = contents.weapons || [];
        this._independentArmors = contents.armors || [];
        this.loadIndependentItems();
    });

    DataManager.isIndependent = function (item) {
        if (!item) return false;
        if (DataManager.isBattleTest()) return false;
        if (item.nonIndependent) return false;
        if (DataManager.isItem(item)) return PR.ItemMaxItems > 0;
        if (DataManager.isWeapon(item)) return PR.ItemMaxWeapons > 0;
        if (DataManager.isArmor(item)) return PR.ItemMaxArmors > 0;
        return false;
    };
    DataManager.registerNewItem = function (item) {
        if (!this.isNewItemValid(item)) return item;
        const copy = JsonEx.makeDeepCopy(item);
        this.addNewIndependentItem(item, copy);
        return copy;
    };
    DataManager.isNewItemValid = function (item) {
        if (!item) return false;
        if (item.baseItemId) return false;
        return item.id === this.getDatabase(item).indexOf(item);
    };
    DataManager.addNewIndependentItem = function (baseItem, newItem) {
        newItem.id = this.getDatabase(baseItem).length;
        ItemManager.setNewIndependentItem(baseItem, newItem);
        ItemManager.customizeNewIndependentItem(baseItem, newItem);
        ItemManager.onCreationEval(baseItem, newItem);
        this.getDatabase(baseItem).push(newItem);
        this.getContainer(baseItem).push(newItem);
    };
    // A copy nobody holds any more leaves a hole (null) in both lists; one in use stays.
    DataManager.removeIndependentItem = function (item) {
        if (!item) return;
        if (this.independentItemIsUsed(item)) return;
        const container = this.getContainer(item), database = this.getDatabase(item);
        container[container.indexOf(item)] = null;
        database[database.indexOf(item)] = null;
    };
    DataManager.independentItemIsUsed = function (item) {
        if ($gameParty.numItems(item) > 0) return false;
        for (let i = 0; i < $dataActors.length; ++i) {
            const actor = $gameActors.actor(i);
            if (actor && actor.equips().contains(item)) return true;
        }
        return false;
    };
    DataManager.getDatabase = function (item) {
        if (!item) return [];
        if (DataManager.isItem(item)) return $dataItems;
        if (DataManager.isWeapon(item)) return $dataWeapons;
        if (DataManager.isArmor(item)) return $dataArmors;
        return [];
    };
    DataManager.getContainer = function (item) {
        if (!item) return [];
        if (DataManager.isItem(item)) return this._independentItems;
        if (DataManager.isWeapon(item)) return this._independentWeapons;
        if (DataManager.isArmor(item)) return this._independentArmors;
        return [];
    };
    // The entry a copy comes from (the item itself if it is not a copy).
    DataManager.getBaseItem = function (item) {
        if (!this.isIndependent(item)) return item;
        if (!item.baseItemId) return item;
        return this.getDatabase(item)[item.baseItemId];
    };

    // ---- ItemManager: making a copy, its name, the dice of its variance
    ItemManager.setNewIndependentItem = function (baseItem, newItem) {
        newItem.baseItemId = baseItem.id;
        newItem.baseItemName = baseItem.name;
        newItem.baseItemPrice = baseItem.price;
        newItem.baseItemIconIndex = baseItem.iconIndex;
        newItem.namePrefix = '';
        newItem.nameSuffix = '';
        newItem.priorityName = baseItem.setPriorityName ? baseItem.name : '';
        newItem.boostCount = 0;
        if (!PR.ItemNoteParse) newItem.note = '';
        // durability goes before the stats' dice: the same order the dice are thrown in as before
        this.makeDurability(newItem, $gameTemp.varianceStock() ? 0 : baseItem.durVariance);
    };
    ItemManager.customizeNewIndependentItem = function (baseItem, newItem) {
        this.randomizeInitialItem(baseItem, newItem);
        this.updateItemName(newItem);
    };
    ItemManager.randomizeInitialItem = function (baseItem, newItem) {
        if ($gameTemp.varianceStock()) return;
        if (DataManager.isItem(baseItem)) this.randomizeInitialEffects(baseItem, newItem);
        else this.randomizeInitialStats(baseItem, newItem);
    };
    ItemManager.randomizeInitialEffects = function (baseItem, newItem) { R.varyEffects(newItem.effects, baseItem.randomVariance, Math.random); };
    ItemManager.randomizeInitialStats = function (baseItem, newItem) { R.varyParams(newItem.params, baseItem.params, baseItem.randomVariance, PR.ItemNegVar, Math.random); };

    const spacing = () => F.flag(PR.ItemNameSpacing, true);
    ItemManager.setBaseName = function (item, value) { item.baseItemName = value; };
    ItemManager.setNamePrefix = function (item, value) { item.namePrefix = F.prefixOf(value, spacing()); };
    ItemManager.setNameSuffix = function (item, value) { item.nameSuffix = F.suffixOf(value, spacing()); };
    ItemManager.setPriorityName = function (item, value) { item.priorityName = value; };
    ItemManager.updateItemName = function (item) {
        item.name = F.composeName(item, { nameFormat: PR.ItemNameFmt, boostFormat: PR.ItemBoostFmt, spacing: spacing(), group: Y.Util.toGroup });
    };
    ItemManager.increaseItemBoostCount = function (item, value) {
        value = value || 1;
        if (!item.boostCount) item.boostCount = 0;
        item.boostCount += value;
        this.updateItemName(item);
    };
    // <On Creation Eval>: the note's code, once, on the new copy (item, weapon, armor: the copy; baseItem and the like: its origin)
    ItemManager.onCreationEval = function (baseItem, newItem) {
        const item = newItem;
        if (item.onCreationEval === '') return;
        const weapon = item, armor = item, baseWeapon = baseItem, baseArmor = baseItem, s = $gameSwitches._data, v = $gameVariables._data;
        const code = item.onCreationEval;
        try { eval(code); } catch (e) { Y.Util.displayError(e, code, 'ITEM CREATION CUSTOM CODE ERROR'); }
        item.onCreationEval = '';
    };

    // ---- Game_Temp: a shop's stock (and the starting gear) comes without the dice
    Game_Temp.prototype.enableVarianceStock = function () { this._independentStock = true; };
    Game_Temp.prototype.disableVarianceStock = function () { this._independentStock = false; };
    Game_Temp.prototype.varianceStock = function () { return this._independentStock; };

    // ---- Game_Actor: the starting gear is made of copies, and the events that ask for gear find the copy
    wrap(Game_Actor.prototype, 'setup', prev => function (actorId) {
        prev.call(this, actorId);
        if ($gameTemp._initializeStartingMemberEquipment) return;
        this.initIndependentEquips($dataActors[actorId].equips);
    });
    Game_Actor.prototype.initIndependentEquips = function (equips) {
        const items = this.convertInitEquips(equips);
        this.equipInitIndependentEquips(items);
        this.releaseUnequippableItems(true);
        this.recoverAll();
        this.refresh();
    };
    Game_Actor.prototype.convertInitEquips = function (equips) {
        const items = [];
        for (let i = 0; i < equips.length; ++i) {
            const equipId = equips[i];
            if (equipId <= 0) continue;
            const type = $dataSystem.equipTypes[i + 1];
            items.push(type === $dataSystem.equipTypes[1] || (i === 1 && this.isDualWield()) ? $dataWeapons[equipId] : $dataArmors[equipId]);
        }
        return items;
    };
    Game_Actor.prototype.equipInitIndependentEquips = function (equips) {
        const slots = this.equipSlots();
        this._equips = slots.map(() => new Game_Item());
        for (let i = 0; i < slots.length; ++i) {
            const equip = this.grabInitEquips(equips, slots[i]);
            if (DataManager.isIndependent(equip) && this.canEquip(equip)) {
                const made = $gameParty.gainIndependentItem(equip, 1);
                if (made instanceof Array) this.changeEquip(i, made[0]);
            } else if (this.canEquip(equip)) {
                this._equips[i].setObject(equip);
            }
        }
    };
    // the first of the starting gear that fits the slot (and takes it off the list)
    Game_Actor.prototype.grabInitEquips = function (equips, slotType) {
        let found = -1;
        for (let i = 0; i < equips.length; ++i) {
            const equip = equips[i];
            if (!equip) continue;
            if ((slotType === 1 && DataManager.isWeapon(equip)) || equip.etypeId === slotType) { found = i; break; }
        }
        if (found < 0) return null;
        const item = equips[found];
        equips[found] = null;
        return item;
    };
    // «has this weapon / armor equipped» is true for a copy of it
    Game_Actor.prototype.hasBaseItem = function (baseItem) {
        if (!DataManager.isIndependent(baseItem)) return false;
        const weapon = DataManager.isWeapon(baseItem);
        return this.equips().some(equip => equip && equip.baseItemId && (weapon ? DataManager.isWeapon(equip) : DataManager.isArmor(equip)) && equip.baseItemId === baseItem.id);
    };
    wrap(Game_Actor.prototype, 'hasWeapon', prev => function (weapon) { return this.hasBaseItem(weapon) || prev.call(this, weapon); });
    wrap(Game_Actor.prototype, 'hasArmor', prev => function (armor) { return this.hasBaseItem(armor) || prev.call(this, armor); });
    // «Change Equipment»: an actor that has a copy of it equipped keeps it; else one from the bag; else a new one without dice
    wrap(Game_Actor.prototype, 'changeEquipById', prev => function (etypeId, itemId) {
        if (itemId > 0) {
            const slotId = etypeId - 1;
            const baseItem = this.equipSlots()[slotId] === 1 ? $dataWeapons[itemId] : $dataArmors[itemId];
            if (!$gameParty.hasItem(baseItem)) $gameParty.gainItem(baseItem, 1);
            if (DataManager.isIndependent(baseItem)) {
                if (this.hasBaseItem(baseItem)) return;
                let item = $gameParty.getMatchingBaseItem(baseItem, false);
                if (item === null) {
                    $gameTemp.enableVarianceStock();
                    $gameParty.gainItem(baseItem, 1);
                    $gameTemp.disableVarianceStock();
                    item = $gameParty.getMatchingBaseItem(baseItem, false);
                }
                this.changeEquip(slotId, item);
                return;
            }
        }
        prev.call(this, etypeId, itemId);
    });
    Game_Actor.prototype.unequipItem = function (item) {
        for (let i = 0; i < this.equips().length; ++i) {
            const equip = this.equips()[i];
            if (equip && equip === item) this.changeEquip(i, null);
        }
    };

    // ---- Game_Party: the bag holds one entry per copy
    wrap(Game_Party.prototype, 'setupStartingMembers', prev => function () {
        prev.apply(this, arguments);
        $gameTemp.enableVarianceStock();
        this.initActorEquips();
        $gameTemp.disableVarianceStock();
    });
    Game_Party.prototype.initActorEquips = function () {
        $gameTemp._initializeStartingMemberEquipment = true;
        for (let i = 0; i < $dataActors.length; ++i) {
            const actor = $gameActors.actor(i);
            if (actor) actor.initIndependentEquips($dataActors[i].equips);
        }
        $gameTemp._initializeStartingMemberEquipment = undefined;
    };
    wrap(Game_Party.prototype, 'gainItem', prev => function (item, amount, includeEquip) {
        if (DataManager.isIndependent(item)) this.gainIndependentItem(item, amount, includeEquip);
        else prev.call(this, item, amount, includeEquip);
    });
    Game_Party.prototype.gainIndependentItem = function (item, amount, includeEquip) {
        const made = [];
        if (amount > 0) {
            for (let i = 0; i < amount; ++i) {
                const copy = DataManager.registerNewItem(item);
                this.registerNewItem(item, copy);
                made.push(copy);
            }
        } else if (amount < 0) {
            for (let i = 0; i < Math.abs(amount); ++i) {
                if (item.baseItemId) {
                    this.removeIndependentItem(item, includeEquip);
                } else if (DataManager.isIndependent(item)) {
                    const target = this.getMatchingBaseItem(item, includeEquip);
                    if (target !== null) this.removeIndependentItem(target, includeEquip);
                } else {
                    this.removeBaseItem(item, includeEquip);
                }
            }
        }
        return made;
    };
    Game_Party.prototype.getIndependentItemTypeMax = function (item) {
        if (!item) return 0;
        if (DataManager.isItem(item)) return PR.ItemMaxItems;
        if (DataManager.isWeapon(item)) return PR.ItemMaxWeapons;
        if (DataManager.isArmor(item)) return PR.ItemMaxArmors;
    };
    Game_Party.prototype.getIndependentItemTypeCur = function (item) {
        if (!item) return 0;
        if (DataManager.isItem(item)) return this.items().length;
        if (DataManager.isWeapon(item)) return this.weapons().length;
        if (DataManager.isArmor(item)) return this.armors().length;
    };
    Game_Party.prototype.registerNewItem = function (baseItem, newItem) {
        const container = this.itemContainer(baseItem);
        if (container) container[newItem.id] = 1;
    };
    Game_Party.prototype.removeIndependentItem = function (item, includeEquip) {
        if (includeEquip && this.checkItemIsEquipped(item)) {
            for (let i = 1; i < $gameActors._data.length; ++i) {
                const actor = $gameActors.actor(i);
                if (actor && actor.equips().contains(item)) actor.unequipItem(item);
            }
        }
        delete this.itemContainer(item)[item.id];
    };
    Game_Party.prototype.removeBaseItem = function (item, includeEquip) {
        const container = this.itemContainer(item);
        container[item.id]--;
        if (container[item.id] <= 0) delete container[item.id];
        if (includeEquip) this.discardMembersEquip(item, -1);
    };
    // The first copy of that base item (in the bag; with `equipped`, also among what the members wear), or null.
    Game_Party.prototype.getMatchingBaseItem = function (baseItem, equipped) {
        if (!baseItem) return null;
        let group = DataManager.isItem(baseItem) ? this.items() : DataManager.isWeapon(baseItem) ? this.weapons() : this.armors();
        if (equipped) {
            this.members().forEach(actor => {
                if (!actor) return;
                if (DataManager.isWeapon(baseItem)) group = group.concat(actor.weapons());
                else if (DataManager.isArmor(baseItem)) group = group.concat(actor.armors());
            });
        }
        for (let i = 0; i < group.length; ++i) {
            const item = group[i];
            if (item && item.baseItemId && item.baseItemId === baseItem.id) return item;
        }
        return null;
    };
    Game_Party.prototype.checkItemIsEquipped = function (item) {
        for (let i = 1; i < $gameActors._data.length; ++i) {
            const actor = $gameActors.actor(i);
            if (actor && actor.equips().contains(item)) return true;
        }
        return false;
    };
    // the bag lists copies together by the item they come from
    Game_Party.prototype.independentItemSort = R.sortByBase;
    ['items', 'weapons', 'armors'].forEach(name => wrap(Game_Party.prototype, name, prev => function () {
        const results = prev.apply(this, arguments);
        results.sort(this.independentItemSort);
        return results;
    }));
    wrap(Game_Party.prototype, 'maxItems', prev => function (item) { return DataManager.isIndependent(item) ? 1 : prev.call(this, item); });
    wrap(Game_Party.prototype, 'hasItem', prev => function (item, includeEquip) {
        if (DataManager.isIndependent(item) && this.numIndependentItems(item) > 0) return true;
        return prev.call(this, item, includeEquip);
    });
    wrap(Game_Party.prototype, 'isAnyMemberEquipped', prev => function (item) {
        if (DataManager.isIndependent(item)) {
            for (let i = 0; i < this.members().length; ++i) {
                const actor = this.members()[i];
                if (actor && actor.hasBaseItem(item)) return true;
            }
        }
        return prev.call(this, item);
    });
    // How many copies of that base item the bag has
    Game_Party.prototype.numIndependentItems = function (baseItem) {
        if (!DataManager.isIndependent(baseItem)) return this.numItems(baseItem);
        const group = DataManager.isItem(baseItem) ? this.items() : DataManager.isWeapon(baseItem) ? this.weapons() : this.armors();
        let value = 0;
        group.forEach(item => { if (item && item.baseItemId && item.baseItemId === baseItem.id) value += 1; });
        return value;
    };
    Game_Party.prototype.clearAllMatchingBaseItems = function (baseItem, equipped) {
        for (;;) {
            const item = this.getMatchingBaseItem(baseItem, equipped);
            if (!item) break;
            this.removeIndependentItem(item, equipped);
            DataManager.removeIndependentItem(item);
        }
    };

    // ---- the interpreter: plugin commands and «Control Variables» (number of items / weapons / armors)
    wrap(Game_Interpreter.prototype, 'pluginCommand', prev => function (command, args) {
        prev.call(this, command, args);
        if (command === 'EnableVarianceStock') $gameTemp.enableVarianceStock();
        if (command === 'DisableVarianceStock') $gameTemp.disableVarianceStock();
    });
    wrap(Game_Interpreter.prototype, 'gameDataOperand', prev => function (type, param1, param2) {
        if (type === 0) return $gameParty.numIndependentItems($dataItems[param1]);
        if (type === 1) return $gameParty.numIndependentItems($dataWeapons[param1]);
        if (type === 2) return $gameParty.numIndependentItems($dataArmors[param1]);
        return prev.call(this, type, param1, param2);
    });

    // ---- the shop: what is bought comes without dice, what is sold frees the copy, unless the shop keeps it to be bought
    // back (1.0.2: `keepSoldCopy(item)` of the scene says so; it frees the copy itself when the visit ends)
    wrap(Scene_Shop.prototype, 'doBuy', prev => function (number) {
        $gameTemp.enableVarianceStock();
        prev.call(this, number);
        $gameTemp.disableVarianceStock();
    });
    wrap(Scene_Shop.prototype, 'doSell', prev => function (number) {
        prev.call(this, number);
        if (DataManager.isIndependent(this._item) && !(this.keepSoldCopy && this.keepSoldCopy(this._item))) DataManager.removeIndependentItem(this._item);
    });
    wrap(Scene_Equip.prototype, 'refreshActor', prev => function () { this.actor().releaseUnequippableItems(); prev.apply(this, arguments); });
    wrap(Window_ShopBuy.prototype, 'isEnabled', prev => function (item) {
        if (DataManager.isIndependent(item) && $gameParty.getIndependentItemTypeCur(item) >= $gameParty.getIndependentItemTypeMax(item)) return false;
        return prev.call(this, item);
    });
    wrap(Window_ShopStatus.prototype, 'drawPossession', prev => function (x, y) {
        if (DataManager.isIndependent(this._item)) return this.drawIndependentPossession(x, y);
        prev.call(this, x, y);
    });
    Window_ShopStatus.prototype.drawIndependentPossession = function (x, y) {
        const width = this.contents.width - this.textPadding() - x;
        const value = Y.Util.toGroup($gameParty.numIndependentItems(DataManager.getBaseItem(this._item)));
        this.changeTextColor(this.systemColor());
        this.drawText(TextManager.possession, x, y, width - this.textWidth(value));
        this.resetTextColor();
        this.drawText(value, x, y, width, 'right');
    };
    // MV 1.6: the scene of the items goes back to its parent's update (the old one's extra work is gone)
    if (Utils.RPGMAKER_VERSION && Utils.RPGMAKER_VERSION >= '1.6.0') Scene_Item.prototype.update = function () { Scene_ItemBase.prototype.update.call(this); };

    return { ItemManager, wrap, each, PR };
});

// ---- mv/durability.js
// Durability of independent weapons and armors: it wears with the hits (given and taken), and at 0 the piece breaks. The
// break is a choice («Break Mode»): it vanishes, as it always did, or it stays equipped as BROKEN (durability 0 in the
// copy, with no bonuses, until it is repaired). -1 means «unbreakable». A repair item (or a repair skill) brings it back.
PERPLO.Core.define('items/durability', ['items/core', 'items/rules', 'items/compat'], function (Core, R, Y) {
    const { ItemManager, wrap, PR } = Core;

    // ---- the number on the copy
    DataManager.getDurability = function (item) {
        if (this.isItem(item)) return -1;
        if (!this.isIndependent(item)) return -1;
        if (item.durability === undefined) ItemManager.makeDurability(item);
        return item.durability;
    };
    DataManager.getMaxDurability = function (item) {
        if (this.isItem(item)) return -1;
        if (!this.isIndependent(item)) return -1;
        return this.getBaseItem(item).durMax;
    };
    // A broken piece: a copy of gear whose durability is exactly 0 (unbreakable is -1; the original entries never break)
    ItemManager.isBroken = function (item) {
        return !!item && !!item.baseItemId && item.durability === 0 && (DataManager.isWeapon(item) || DataManager.isArmor(item));
    };
    DataManager.isBroken = function (item) { return ItemManager.isBroken(item); };
    // the words that go with a piece's durability in a card: «Roto» when it is, else the number («Irrompible» for -1)
    ItemManager.durabilityLabel = function (item) {
        const cur = DataManager.getDurability(item);
        if (cur === 0) return PR.IDurBrokenLabel;
        if (cur > 0) return PR.IDurFmt.format(cur, DataManager.getMaxDurability(item));
        return PR.IDurUnbreakable;
    };

    ItemManager.makeDurability = function (item, variance) {
        if (DataManager.isItem(item)) return;
        const base = DataManager.getBaseItem(item);
        item.durability = R.newDurability(base.durability, variance || 0, base.durMax, Math.random);
    };
    ItemManager.clampDurability = function (item) { item.durability = R.clamp(item.durability, 0, DataManager.getBaseItem(item).durMax); };
    // The effect of a repair item on a piece: its amount (general and by type), or «unbreakable» for good
    ItemManager.applyRepairDurabilityEffects = function (item, effectItem) {
        const weapon = DataManager.isWeapon(item);
        item.durability = R.repaired(item.durability, weapon ? item.wtypeId : item.atypeId, weapon ? effectItem.repairWeaponType : effectItem.repairArmorType,
            weapon ? effectItem.repairWeaponUnbreakable : effectItem.repairArmorUnbreakable, DataManager.getBaseItem(item).durMax);
    };

    // ---- the settings of the game: is «Reparar» shown, may it be used (plugin commands change them)
    wrap(Game_System.prototype, 'initialize', prev => function () { prev.apply(this, arguments); this.initItemDurabilitySettings(); });
    Game_System.prototype.initItemDurabilitySettings = function () { this._showRepairDurability = PR.IDurShowRepair; this._enableRepairDurability = PR.IDurEnRepair; };
    const setting = (field, read, write) => {
        Game_System.prototype[read] = function () { if (this[field] === undefined) this.initItemDurabilitySettings(); return this[field]; };
        Game_System.prototype[write] = function (value) { if (this[field] === undefined) this.initItemDurabilitySettings(); this[field] = value; };
    };
    setting('_showRepairDurability', 'isShowRepairDurability', 'setShowRepairDurability');
    setting('_enableRepairDurability', 'isEnableRepairDurability', 'setEnableRepairDurability');
    wrap(Game_Interpreter.prototype, 'pluginCommand', prev => function (command, args) {
        prev.call(this, command, args);
        if (command === 'ShowRepairDurability') $gameSystem.setShowRepairDurability(true);
        else if (command === 'HideRepairDurability') $gameSystem.setShowRepairDurability(false);
        else if (command === 'EnableRepairDurability') $gameSystem.setEnableRepairDurability(true);
        else if (command === 'DisableRepairDurability') $gameSystem.setEnableRepairDurability(false);
    });

    // ---- the actor: wear, break, and what a broken piece does not give
    const vanishes = () => PR.IDurBreakMode === 'vanish';
    Game_Actor.prototype.durabilityBreakItem = function (obj) {
        if (!obj) return;
        if (vanishes()) this.discardEquip(obj);
        else obj.durability = 0; // it stays equipped, broken
        this.playDurabilityBreakSound(obj);
        this.customDurabilityBreakEval(obj);
        const win = SceneManager._scene && SceneManager._scene._logWindow;
        if (!win) return;
        const text = PR.IDurBrokenText.format(this.name(), obj.name, '\\i[' + obj.iconIndex + ']');
        win._lines.push(Imported.YEP_BattleEngineCore ? '<CENTER>' + text : text);
        win.refresh();
    };
    Game_Actor.prototype.customDurabilityBreakEval = function (item) {
        const effect = item.breakEval || DataManager.getBaseItem(item).breakEval;
        if (!effect) return;
        const a = this, user = this, subject = this, b = this, target = this, s = $gameSwitches._data, v = $gameVariables._data;
        try { eval(effect); } catch (e) { Y.Util.displayError(e, effect, 'DURABILITY BREAK SCRIPT ERROR'); }
    };
    Game_Actor.prototype.playDurabilityBreakSound = function (obj) {
        AudioManager.playSe(obj.breakSound || { name: PR.IDurBreakName, volume: PR.IDurBreakVol, pitch: PR.IDurBreakPitch, pan: PR.IDurBreakPan });
    };
    const worn = (actor, weapon) => actor.equips().filter(item => item && (weapon ? DataManager.isWeapon(item) : DataManager.isArmor(item)));
    Game_Actor.prototype.damageAllWeaponDurability = function (value) { this.damageAllDurability(value, worn(this, true)); };
    Game_Actor.prototype.damageAllArmorDurability = function (value) { this.damageAllDurability(value, worn(this, false)); };
    Game_Actor.prototype.damageRandomWeaponDurability = function (value) { this.damageRandomDurability(value, worn(this, true)); };
    Game_Actor.prototype.damageRandomArmorDurability = function (value) { this.damageRandomDurability(value, worn(this, false)); };
    // a piece that can take the change: a copy, not unbreakable, and (if it only wears) not broken already
    const takes = (obj, value) => {
        if (!obj || !obj.baseItemId) return false;
        if (obj.durability === undefined) ItemManager.makeDurability(obj);
        return !(obj.durability < 0) && !(obj.durability === 0 && value < 0);
    };
    Game_Actor.prototype.damageAllDurability = function (value, group) {
        if (value === 0) return;
        const hit = [];
        group.forEach(obj => {
            if (!takes(obj, value)) return;
            obj.durability += value;
            if (obj.durability <= 0) { if (!vanishes()) obj.durability = 0; hit.push(obj); }
        });
        hit.forEach(obj => this.durabilityBreakItem(obj));
        if (hit.length && !vanishes()) this.refresh(); // the broken pieces give nothing now: HP and MP follow
    };
    Game_Actor.prototype.damageRandomDurability = function (value, group) {
        if (value === 0) return;
        const valid = group.filter(obj => takes(obj, value));
        const item = valid[Math.floor(Math.random() * valid.length)];
        if (!item) return;
        item.durability += value;
        if (item.durability <= 0) { if (!vanishes()) item.durability = 0; this.durabilityBreakItem(item); if (!vanishes()) this.refresh(); }
    };
    // A broken piece is still in the slot but gives nothing: no stats, no traits, and it is not a weapon in the hand.
    wrap(Game_Actor.prototype, 'traitObjects', prev => function () { return prev.apply(this, arguments).filter(obj => !ItemManager.isBroken(obj)); });
    wrap(Game_Actor.prototype, 'paramPlus', prev => function (paramId) {
        let value = prev.apply(this, arguments);
        this.equips().forEach(item => { if (ItemManager.isBroken(item)) value -= item.params[paramId]; });
        return value;
    });
    ['weapons', 'armors'].forEach(name => wrap(Game_Actor.prototype, name, prev => function () { return prev.apply(this, arguments).filter(item => !ItemManager.isBroken(item)); }));

    // ---- the actions: each hit of a skill or an item wears the gear of the one who acts and of the one who is hit
    wrap(Game_Action.prototype, 'applyItemUserEffect', prev => function (target) {
        prev.call(this, target);
        if (this.isApplyDurabilityEffects()) this.applyDurabilityEffects(target);
    });
    Game_Action.prototype.isApplyDurabilityEffects = function () { return true; };
    Game_Action.prototype.applyDurabilityEffects = function (target) {
        const item = this.item();
        if (this.subject().isActor()) {
            const who = this.subject();
            who.damageAllWeaponDurability(this.durabilityEval('userallweapon', target, item.userAllWeaponDurability));
            who.damageRandomWeaponDurability(this.durabilityEval('userrandomweapon', target, item.userRandomWeaponDurability));
            who.damageAllArmorDurability(this.durabilityEval('userallarmor', target, item.userAllArmorDurability));
            who.damageRandomArmorDurability(this.durabilityEval('userrandomarmor', target, item.userRandomArmorDurability));
        }
        if (target && target.isActor()) {
            target.damageAllWeaponDurability(this.durabilityEval('targetallweapon', target, item.targetAllWeaponDurability));
            target.damageRandomWeaponDurability(this.durabilityEval('targetrandomweapon', target, item.targetRandomWeaponDurability));
            target.damageAllArmorDurability(this.durabilityEval('targetallarmor', target, item.targetAllArmorDurability));
            target.damageRandomArmorDurability(this.durabilityEval('targetrandomarmor', target, item.targetRandomArmorDurability));
        }
    };
    // <Custom User All Weapon Durability> and the like: the note's code changes `value`
    Game_Action.prototype.durabilityEval = function (type, target, value) {
        const formula = this.item().durabilityEval && this.item().durabilityEval[type];
        if (!formula) return value;
        const a = this.subject(), user = a, subject = a, b = target, item = this.item(), skill = item, s = $gameSwitches._data, v = $gameVariables._data;
        try { eval(formula); } catch (e) { Y.Util.displayError(e, formula, 'DURABILITY FORMULA ERROR'); }
        return value;
    };
    return {};
});

// ---- mv/params.js
// The parameters of PERPLO_ITEMS_CORE, read once as the user left them in the Plugin Manager. An empty or unreadable value gives
// the default; the names are the ones YEP_ItemCore and its four extensions used, so a project that had them keeps its values.
PERPLO.Core.define('items/params', ['items/format'], function (F) {
    const raw = (typeof PluginManager !== 'undefined' && PluginManager.parameters('PERPLO_ITEMS_CORE')) || {};
    const has = k => raw[k] !== undefined && String(raw[k]).trim() !== '';
    // a text may be empty on purpose («Repair Command» empty hides the command): its default only if it is missing altogether
    const str = (k, d) => (raw[k] === undefined ? d : String(raw[k]));
    // a name that must say something (an alignment, a sound, a mode): empty gives the default too
    const ident = (k, d) => (has(k) ? String(raw[k]).trim() : d);
    const num = (k, d) => { const v = Number(raw[k]); return has(k) && Number.isFinite(v) ? v : d; };
    const bool = (k, d) => (has(k) ? F.flag(String(raw[k]).trim(), d) : d);
    const colors = {
        unbreak: num('Unbreakable', 23), max: num('Max Durability', 29), rate190: num('190% Durability', 29), rate175: num('175% Durability', 24),
        rate150: num('150% Durability', 24), rate120: num('120% Durability', 4), rate110: num('110% Durability', 0), rate100: num('100% Durability', 0),
        rate80: num('80% Durability', 0), rate50: num('50% Durability', 6), rate25: num('25% Durability', 17), rate10: num('10% Durability', 2), rate1: num('1% Durability', 18)
    };
    return {
        // independent copies
        maxItems: num('Max Items', 0), maxWeapons: num('Max Weapons', 100), maxArmors: num('Max Armors', 100), startingId: num('Starting ID', 3000),
        randomVariance: num('Random Variance', 0), negativeVariance: bool('Negative Variance', false), nameFormat: str('Name Format', '%1%2%3%4'),
        nameSpacing: bool('Name Spacing', true), boostFormat: str('Boost Format', '(+%1)'), midgameNotes: bool('Midgame Note Parsing', false),
        // the screen of the items
        sceneItem: bool('Updated Scene Item', true), listEquipped: bool('List Equipped Items', true), showIcon: bool('Show Icon', true), iconSize: num('Icon Size', 128),
        fontSize: num('Font Size', 20), commandAlign: ident('Command Alignment', 'center'), recoveryFormat: str('Recovery Format', 'Cura %1'),
        addState: str('Add State', '+Estado'), addBuff: str('Add Buff', '+Mejora'), removeState: str('Remove State', '-Estado'), removeBuff: str('Remove Buff', '-Mejora'),
        maxIcons: num('Maximum Icons', 4), useCommand: str('Use Command', 'Usar %1'), carryFormat: str('Carry Format', '%1/%2'),
        // augments
        weaponSlots: str('Weapon Slots', 'Glifo, Marca, Orbe, Orbe'), armorSlots: str('Armor Slots', 'Esfera, Orbe, Orbe, Orbe'),
        augmentsOn: bool('Enable Augments', true), augmentsShown: bool('Show Augments', true), augmentInfo: bool('Show Augment Info', true),
        slotFormat: str('Augment Slot Format', '\\c[16]%1:\\c[0] %2'), noAugment: str('No Augment Text', '\\c[7]- Vacío -'),
        removeAugment: str('Remove Augment', '\\i[16]Quitar aumento'), infoTitle: str('Info Title', 'Aumentos'), titleAlign: ident('Title Alignment', 'center'),
        // durability
        durability: num('Default Durability', 100), durVariance: num('Durability Variance', 5), durMax: Math.max(1, num('Durability Maximum', 200)),
        physicalAction: num('Physical Action', -1), magicalAction: num('Magical Action', 0), certainAction: num('Certain Action', 0), damageAllArmor: bool('Damage All Armor', false),
        physicalDamage: num('Physical Damage', -2), magicalDamage: num('Magical Damage', -1), certainDamage: num('Certain Damage', -1),
        brokenText: str('Broken Text', '¡%3%2 de %1 se rompió!'), brokenWait: num('Broken Wait', 60), breakMode: ident('Break Mode', 'broken'),
        breakSound: ident('Break Sound', 'Crash'), breakVolume: num('Break Volume', 100), breakPitch: num('Break Pitch', 150), breakPan: num('Break Pan', 0),
        showRepair: bool('Show Repair', true), enableRepair: bool('Enable Repair', true), repairCommand: str('Repair Command', 'Reparar %1'),
        repairSound: ident('Repair Sound', 'Skill2'), repairVolume: num('Repair Volume', 100), repairPitch: num('Repair Pitch', 150), repairPan: num('Repair Pan', 0),
        showDurability: bool('Show Durability', true), durabilityText: str('Durability Text', 'Durabilidad'), durabilityFormat: str('Durability Format', '%1'),
        showUnbreakable: bool('Show Unbreakable', true), unbreakableText: str('Unbreakable Text', 'Irrompible'), brokenLabel: str('Broken Label', 'Roto'),
        brokenColor: num('Broken Color', 18), colors,
        // categories and pictures
        categoryOrder: str('Category Order', 'Items, Weapons, Armors, KeyItems'),
        categoryNames: {
            HiddenItemA: str('Hidden Item A', 'Objetos especiales'), HiddenItemB: str('Hidden Item B', 'Objetos únicos'), Consumable: str('Consumable', 'Consumibles'),
            Nonconsumable: str('Nonconsumable', 'No consumibles'), AlwaysUsable: str('Always Usable', 'Siempre usables'), BattleUsable: str('Battle Usable', 'Batalla'),
            FieldUsable: str('Field Usable', 'Campo'), NeverUsable: str('Never Usable', 'Varios')
        },
        imageWidth: num('Max Image Width', 128), imageHeight: num('Max Image Height', 128)
    };
});

// ---- mv/pictures.js
// Pictures for the card of an item (<Picture: file> in its note, or an augment's «Change Picture Image: file»): the file in
// img/pictures and its hue. A copy takes them from the item it comes from the first time they are asked.
PERPLO.Core.define('items/pictures', ['items/core'], function (Core) {
    const { ItemManager } = Core;
    // the file name of the picture of an item («» if it has none)
    ItemManager.getItemPictureImageFilename = function (item) {
        if (!item) return '';
        if (item.pictureImg === undefined) {
            if (!item.baseItemId) return '';
            item.pictureImg = DataManager.getBaseItem(item).pictureImg;
        }
        if (item.pictureHue === undefined) {
            if (!item.baseItemId) { item.pictureHue = 0; return item.pictureImg || ''; }
            item.pictureHue = DataManager.getBaseItem(item).pictureHue;
        }
        return item.pictureImg;
    };
    ItemManager.getItemPictureImage = function (item) {
        if (!item) return new Bitmap(1, 1);
        const filename = this.getItemPictureImageFilename(item);
        return ImageManager.loadPicture(filename, item.pictureHue);
    };
    ItemManager.effectIUSPictureHue = function (item, filename, hue) {
        if (filename !== undefined) item.pictureImg = filename;
        if (hue !== undefined) item.pictureHue = hue;
    };
    return {};
});

// ---- mv/scene.js
// The items screen: the list at the left, the card (status and info) at the right, and the action window that opens over
// the list when an item is chosen (use it, repair it, put an augment in a slot). The windows are the ones of mv/windows.
PERPLO.Core.define('items/scene', ['items/core', 'items/windows'], function (Core) {
    const { wrap, PR } = Core;
    if (!PR.ItemSceneItem) return {};
    const SI = Scene_Item.prototype;

    wrap(SI, 'createItemWindow', prev => function () {
        prev.apply(this, arguments);
        this.createStatusWindow();
        this.createInfoWindow();
        this.createActionWindow();
        this._categoryWindow.setHandler('cancel', this.exitScene.bind(this));
        this.createAugmentListWindow();
        this.createRepairListWindow();
    });
    SI.createStatusWindow = function () {
        const wx = this._categoryWindow.width;
        this._statusWindow = new Window_ItemStatus(wx, this._helpWindow.height, Graphics.boxWidth - wx, this._categoryWindow.height);
        this._itemWindow.setStatusWindow(this._statusWindow);
        this.addWindow(this._statusWindow);
    };
    SI.createInfoWindow = function () {
        const wx = this._itemWindow.width;
        this._infoWindow = new Window_ItemInfo(wx, this._itemWindow.y, Graphics.boxWidth - wx, this._itemWindow.height);
        this._itemWindow.setInfoWindow(this._infoWindow);
        this.addWindow(this._infoWindow);
    };
    SI.createActionWindow = function () {
        const w = this._itemActionWindow = new Window_ItemActionCommand(0, this._itemWindow.y);
        w.setHandler('use', this.onActionUse.bind(this));
        w.setHandler('cancel', this.onActionCancel.bind(this));
        w.setHandler('augment', this.onActionAugment.bind(this));
        w.setHandler('repair', this.onActionRepair.bind(this));
        this.addWindow(w);
    };
    // a list over the item window (components for a slot, repair items), with the help window under the cursor
    SI.createPickWindow = function (Window, ok, cancel) {
        const w = new Window(0, this._itemWindow.y, this._itemWindow.width, this._itemWindow.height);
        w.setHelpWindow(this._helpWindow);
        w.setHandler('ok', ok.bind(this));
        w.setHandler('cancel', cancel.bind(this));
        this.addWindow(w);
        return w;
    };
    SI.createAugmentListWindow = function () { this._augmentListWindow = this.createPickWindow(Window_AugmentItemList, this.onAugmentListOk, this.onAugmentListCancel); };
    SI.createRepairListWindow = function () { this._repairListWindow = this.createPickWindow(Window_RepairItemList, this.onRepairListOk, this.onRepairListCancel); };
    SI.isCursorLeft = function () { return true; };
    SI.onItemOk = function () { this._itemActionWindow.setItem(this.item()); };
    wrap(SI, 'onItemCancel', prev => function () {
        prev.apply(this, arguments);
        this._statusWindow.setItem(null);
        this._infoWindow.setItem(null);
    });
    SI.onActionUse = function () {
        this._itemActionWindow.hide();
        this._itemActionWindow.deactivate();
        $gameParty.setLastItem(this.item());
        this.determineItem();
    };
    SI.onActionCancel = function () {
        this._itemActionWindow.hide();
        this._itemActionWindow.deactivate();
        this._itemWindow.activate();
    };
    wrap(SI, 'applyItem', prev => function () {
        prev.apply(this, arguments);
        if (DataManager.isIndependent(this.item())) this.onActorCancel();
    });
    SI.exitScene = function () {
        $gameParty.members().forEach(member => { if (member) member.refresh(); });
        this.popScene();
    };
    // everything the card shows is drawn again after a change
    SI.refreshCard = function () {
        this._statusWindow.refresh();
        this._infoWindow.refresh();
        this._itemWindow.refresh();
        this._itemActionWindow.refresh();
    };

    // ---- components in a slot
    SI.onActionAugment = function () {
        this._itemActionWindow.hide();
        this._itemActionWindow.deactivate();
        this._augmentListWindow.show();
        this._augmentListWindow.activate();
        this._augmentListWindow.setItem(this.item(), this._itemActionWindow.currentExt());
    };
    SI.onAugmentListOk = function () {
        ItemManager.applyAugmentEffects(this.item(), this._augmentListWindow.item(), this._itemActionWindow.currentExt(), 1);
        this._augmentListWindow.refresh();
        this._augmentListWindow.activate();
        this.refreshCard();
        this.onAugmentListCancel();
    };
    SI.onAugmentListCancel = function () {
        this._augmentListWindow.hide();
        this._augmentListWindow.deactivate();
        this._itemActionWindow.show();
        this._itemActionWindow.activate();
        this._helpWindow.setItem(this.item());
        this._augmentListWindow.select(0);
    };

    // ---- repair
    SI.onActionRepair = function () {
        this._itemActionWindow.hide();
        this._itemActionWindow.deactivate();
        this._repairListWindow.show();
        this._repairListWindow.activate();
        this._repairListWindow.setItem(this.item());
    };
    SI.onRepairListOk = function () {
        const effectItem = this._repairListWindow.item();
        ItemManager.applyRepairDurabilityEffects(this.item(), effectItem);
        this.onRepairEval(effectItem);
        if (effectItem.consumable) $gameParty.loseItem(effectItem, 1);
        this._repairListWindow.refresh();
        this._repairListWindow.activate();
        this.refreshCard();
        const last = this._repairListWindow.maxItems() - 1;
        if (this._repairListWindow.index() > last) this._repairListWindow.select(last);
    };
    SI.onRepairListCancel = function () {
        this._repairListWindow.hide();
        this._repairListWindow.deactivate();
        this._itemActionWindow.show();
        this._itemActionWindow.activate();
        this._helpWindow.setItem(this.item());
    };
    // <Custom Repair Effect>: the note's code, with the piece as `item`
    SI.onRepairEval = function (effectItem) {
        const code = effectItem.repairDurabilityEval;
        if (!code) return;
        const item = this.item();
        try { eval(code); } catch (e) { Yanfly.Util.displayError(e, code, 'REPAIR CUSTOM EFFECT ERROR'); }
    };
    return {};
});

// ---- mv/windows.js
// The windows of the items: the lists (with the copy's place in the bag), the categories, the card of an item (its stats or
// effects, its durability and augments, its info text), the actions that open from it, and the lists of components and
// repair items.
PERPLO.Core.define('items/windows', ['items/core', 'items/rules', 'items/format', 'items/compat'], function (Core, R, F, Y) {
    const { wrap, PR } = Core;
    const inScene = () => SceneManager._scene instanceof Scene_Item;

    // ---- names drawn in the colour the item asks for (<Text Color: x>)
    wrap(Window_Base.prototype, 'drawItemName', prev => function (item, wx, wy, ww) {
        ww = ww || 312;
        this.setItemTextColor(item);
        prev.call(this, item, wx, wy, ww);
        this._resetTextColor = undefined;
        this.resetTextColor();
    });
    Window_Base.prototype.setItemTextColor = function (item) {
        if (item && item.textColor !== undefined) this._resetTextColor = item.textColor;
    };
    wrap(Window_Base.prototype, 'normalColor', prev => function () {
        return this._resetTextColor !== undefined ? this.textColor(this._resetTextColor) : prev.apply(this, arguments);
    });

    // ---- the list: equipped copies come first in the items screen; a copy shows its place in the bag («3/100»)
    wrap(Window_ItemList.prototype, 'makeItemList', prev => function () {
        prev.apply(this, arguments);
        if (inScene()) this.listEquippedItems();
    });
    Window_ItemList.prototype.listEquippedItems = function () {
        if (!PR.ItemShEquipped) return;
        const results = [];
        $gameParty.members().forEach(actor => {
            if (!actor) return;
            actor.equips().forEach(equip => { if (equip && equip.baseItemId && this.includes(equip)) results.push(equip); });
        });
        this._data = results.concat(this._data);
    };
    wrap(Window_ItemList.prototype, 'drawItemNumber', prev => function (item, dx, dy, dw) {
        if (DataManager.isIndependent(item)) this.drawItemCarryNumber(item, dx, dy, dw);
        else prev.call(this, item, dx, dy, dw);
    });
    Window_ItemList.prototype.drawItemCarryNumber = function (item, dx, dy, dw) {
        const bag = DataManager.isItem(item) ? $gameParty.items() : DataManager.isWeapon(item) ? $gameParty.weapons() : $gameParty.armors();
        let index = bag.indexOf(item);
        if (index < 0) return this.drawEquippedActor(item, dx, dy, dw);
        index += 1;
        const max = $gameParty.getIndependentItemTypeMax(item);
        const text = F.format(PR.ItemCarryFmt, Y.Util.toGroup(index), Y.Util.toGroup(max));
        if (PR.ItemQuantitySize) this.contents.fontSize = PR.ItemQuantitySize;
        this.changeTextColor(index > max ? this.powerDownColor() : index === max ? this.crisisColor() : this.normalColor());
        this.drawText(text, dx, dy, dw, 'right');
        this.resetFontSettings();
    };
    // a copy that is worn and not in the bag says who has it
    Window_ItemList.prototype.drawEquippedActor = function (item, dx, dy, dw) {
        const carrier = $gameParty.members().filter(actor => actor && actor.equips().contains(item)).pop();
        if (!carrier) return;
        if (PR.ItemQuantitySize) this.contents.fontSize = PR.ItemQuantitySize;
        this.drawText(carrier.name(), dx, dy, dw, 'right');
        this.resetFontSettings();
    };
    wrap(Window_EquipItem.prototype, 'includes', prev => function (item) {
        if (this._actor && item !== null && !item) return false;
        return prev.call(this, item);
    });

    // ---- the categories: the order and names of «Category Order», and what each lists
    wrap(Window_ItemCategory.prototype, 'update', prev => function () {
        prev.apply(this, arguments);
        if (this._itemWindow) this._itemWindow.setExt(this.currentExt());
    });
    Window_ItemCategory.prototype.makeCommandList = function () {
        PR.ItemCatOrder.forEach(entry => this.addItemCategory(entry.trim()));
    };
    Window_ItemCategory.prototype.addItemCategory = function (category) {
        const c = R.categoryOf(category);
        if (!c) return;
        const [source, key] = c.label;
        const label = source === 'text' ? key : source === 'names' ? PR.ItemCatNames[key]
            : source === 'term' ? TextManager[key] : $dataSystem[source === 'wtype' ? 'weaponTypes' : source === 'atype' ? 'armorTypes' : 'equipTypes'][key];
        this.addCommand(label, c.symbol, true, c.ext === null ? undefined : c.ext);
    };
    wrap(Window_ItemList.prototype, 'initialize', prev => function (x, y, width, height) {
        if (inScene() && PR.ItemSceneItem) width = Graphics.boxWidth / 2;
        prev.call(this, x, y, width, height);
        this._ext = 'none';
    });
    Window_ItemList.prototype.setExt = function (ext) {
        if (this._ext === ext) return;
        this._ext = ext;
        this.refresh();
        this.resetScroll();
    };
    Window_ItemList.prototype.includes = function (item) {
        return R.inCategory(this._category, this._ext, item, { item: DataManager.isItem, weapon: DataManager.isWeapon, armor: DataManager.isArmor });
    };

    if (!PR.ItemSceneItem) return {};

    // ---- the items screen as one list and two panels (the card, and what the item adds)
    wrap(Window_ItemCategory.prototype, 'windowWidth', prev => function () { return inScene() ? 240 : prev.apply(this, arguments); });
    wrap(Window_ItemCategory.prototype, 'numVisibleRows', prev => function () { return inScene() ? 4 : prev.apply(this, arguments); });
    wrap(Window_ItemCategory.prototype, 'maxCols', prev => function () { return inScene() ? 1 : prev.apply(this, arguments); });
    wrap(Window_ItemCategory.prototype, 'itemTextAlign', prev => function () { return inScene() ? PR.ItemCmdAlign : prev.apply(this, arguments); });
    wrap(Window_ItemList.prototype, 'maxCols', prev => function () { return inScene() ? 1 : prev.apply(this, arguments); });
    wrap(Window_ItemList.prototype, 'isEnabled', prev => function (item) {
        if (!item) return false;
        return inScene() ? true : prev.call(this, item);
    });
    Window_ItemList.prototype.setStatusWindow = function (statusWindow) { this._statusWindow = statusWindow; this.update(); };
    Window_ItemList.prototype.setInfoWindow = function (infoWindow) { this._infoWindow = infoWindow; this.update(); };
    wrap(Window_ItemList.prototype, 'updateHelp', prev => function () {
        prev.apply(this, arguments);
        if (inScene() && this._statusWindow) this._statusWindow.setItem(this.item());
        if (inScene() && this._infoWindow) this._infoWindow.setItem(this.item());
    });

    // ---- the card: the icon (or its picture) and eight cells with the stats of the weapon / armor or the effects of the item
    function Window_ItemStatus() { this.initialize.apply(this, arguments); }
    window.Window_ItemStatus = Window_ItemStatus;
    Window_ItemStatus.prototype = Object.create(Window_Base.prototype);
    Window_ItemStatus.prototype.constructor = Window_ItemStatus;
    Window_ItemStatus.prototype.initialize = function (x, y, width, height) {
        Window_Base.prototype.initialize.call(this, x, y, width, height);
        this._item = null;
        this.deactivate();
        this.refresh();
    };
    Window_ItemStatus.prototype.setItem = function (item) {
        if (this._item === item) return;
        this._item = item;
        this.refresh();
    };
    Window_ItemStatus.prototype.refresh = function () {
        this.contents.clear();
        this.drawDarkRectEntries();
        if (!this._item) return;
        this.contents.fontSize = PR.ItemFontSize;
        this.drawItemEntry();
    };
    Window_ItemStatus.prototype.drawDarkRectEntries = function () {
        const rect = new Rectangle();
        if (PR.ItemShowIcon) {
            rect.width = Window_Base._faceWidth;
            rect.height = Window_Base._faceHeight;
            this.drawDarkRect(rect.x, rect.y, rect.width, rect.height);
            rect.width = (this.contents.width - Window_Base._faceWidth) / 2;
        } else {
            rect.width = this.contents.width / 2;
        }
        rect.height = this.lineHeight();
        for (let i = 0; i < 8; ++i) {
            this.getRectPosition(rect, i);
            this.drawDarkRect(rect.x, rect.y, rect.width, rect.height);
        }
    };
    Window_ItemStatus.prototype.drawDarkRect = function (dx, dy, dw, dh) {
        this.changePaintOpacity(false);
        this.contents.fillRect(dx + 1, dy + 1, dw - 2, dh - 2, this.gaugeBackColor());
        this.changePaintOpacity(true);
    };
    // the cell i (0..7): two columns, the first one starts after the icon
    Window_ItemStatus.prototype.getRectPosition = function (rect, i) {
        const left = PR.ItemShowIcon ? Window_Base._faceWidth : 0;
        if (i % 2 === 0) { rect.x = left; rect.y = i / 2 * this.lineHeight(); }
        else rect.x = left + rect.width;
        return rect;
    };
    Window_ItemStatus.prototype.drawItemEntry = function () {
        const item = this._item;
        if (PR.ItemShowIcon) this.drawItemIcon(item);
        if (DataManager.isItem(item)) this.drawItemInfo(item);
        else this.drawEquipInfo(item); // a weapon or an armor
    };
    Window_ItemStatus.prototype.drawItemIcon = function () {
        if (this.itemHasPictureImage()) this.readyItemPictureImage(this._item);
        else this.drawLargeIcon();
    };
    Window_ItemStatus.prototype.drawLargeIcon = function () {
        const iconIndex = this._item.iconIndex, bitmap = ImageManager.loadSystem('IconSet'), pw = Window_Base._iconWidth, ph = Window_Base._iconHeight;
        const dw = PR.ItemIconSize, dh = PR.ItemIconSize;
        this.contents._context.imageSmoothingEnabled = false;
        this.contents.blt(bitmap, iconIndex % 16 * pw, Math.floor(iconIndex / 16) * ph, pw, ph, (Window_Base._faceWidth - dw) / 2, (Window_Base._faceHeight - dh) / 2, dw, dh);
        this.contents._context.imageSmoothingEnabled = true;
    };
    // a picture from img/pictures in place of the large icon (<Picture: file>)
    Window_ItemStatus.prototype.itemHasPictureImage = function () {
        return !!this._item && ItemManager.getItemPictureImageFilename(this._item) !== '';
    };
    Window_ItemStatus.prototype.readyItemPictureImage = function (item) {
        if (item !== this._item) return;
        const bitmap = ItemManager.getItemPictureImage(item);
        if (bitmap.width <= 0) setTimeout(this.readyItemPictureImage.bind(this, item), 250);
        else this.drawItemPictureImage(bitmap);
    };
    Window_ItemStatus.prototype.drawItemPictureImage = function (bitmap) {
        const [dw, dh] = R.fitPicture(bitmap.width, bitmap.height, PR.ItemImageMaxWidth, PR.ItemImageMaxHeight);
        this.contents.blt(bitmap, 0, 0, bitmap.width, bitmap.height, (Window_Base._faceWidth - dw) / 2, (Window_Base._faceHeight - dh) / 2, dw, dh);
    };
    // each of the eight stats, its name at the left and its signed value at the right (grey when 0)
    Window_ItemStatus.prototype.drawEquipInfo = function (item) {
        const rect = new Rectangle();
        rect.width = PR.ItemShowIcon ? (this.contents.width - Window_Base._faceWidth) / 2 : this.contents.width / 2;
        for (let i = 0; i < 8; ++i) {
            this.getRectPosition(rect, i);
            const dx = rect.x + this.textPadding(), dw = rect.width - this.textPadding() * 2;
            this.changeTextColor(this.systemColor());
            this.drawText(TextManager.param(i), dx, rect.y, dw);
            this.changeTextColor(this.paramchangeTextColor(item.params[i]));
            let text = Y.Util.toGroup(item.params[i]);
            if (item.params[i] >= 0) text = '+' + text;
            if (text === '+0') this.changePaintOpacity(false);
            this.drawText(text, dx, rect.y, dw, 'right');
            this.changePaintOpacity(true);
        }
    };
    Window_ItemStatus.prototype.drawItemInfo = function (item) {
        const rect = new Rectangle();
        rect.width = PR.ItemShowIcon ? (this.contents.width - Window_Base._faceWidth) / 2 : this.contents.width / 2;
        for (let i = 0; i < 8; ++i) {
            this.getRectPosition(rect, i);
            const dx = rect.x + this.textPadding(), dw = rect.width - this.textPadding() * 2;
            this.changeTextColor(this.systemColor());
            this.drawText(this.getItemInfoCategory(i), dx, rect.y, dw);
            this.drawItemData(i, dx, rect.y, dw);
        }
    };
    Window_ItemStatus.prototype.getItemInfoCategory = function (i) {
        const fmt = PR.ItemRecoverFmt;
        return [F.format(fmt, TextManager.param(0)), F.format(fmt, TextManager.hp), F.format(fmt, TextManager.param(1)), F.format(fmt, TextManager.mp),
            PR.ItemAddState, PR.ItemRemoveState, PR.ItemAddBuff, PR.ItemRemoveBuff][i] || '';
    };
    Window_ItemStatus.prototype.drawItemData = function (i, dx, dy, dw) {
        if (!this._item) return;
        let value = '---', pre = '', text = '', icons = [];
        if (i < 4) {
            const effect = this.getEffect(i < 2 ? Game_Action.EFFECT_RECOVER_HP : Game_Action.EFFECT_RECOVER_MP);
            value = effect ? (i % 2 === 0 ? effect.value1 : effect.value2) : '---';
            if (value === 0) value = '---';
            if (value !== '---' && i % 2 === 0) value *= 100;
        } else {
            icons = this.getItemIcons(i, icons);
        }
        this.changeTextColor(this.normalColor());
        if (value === '---') this.changePaintOpacity(false);
        else if (i < 4) {
            if (value > 0) pre = '+';
            value = Y.Util.toGroup(parseInt(value));
            if (i === 0 || i === 2) text = '%';
        }
        if (icons.length > 0) {
            this.changePaintOpacity(true);
            dx = dx + dw - icons.length * Window_Base._iconWidth + this.textPadding() - 2;
            icons.forEach(icon => { this.drawIcon(icon, dx, dy + 2); dx += Window_Base._iconWidth; });
        } else {
            this.drawText(pre + value + text, dx, dy, dw, 'right');
            this.changePaintOpacity(true);
        }
    };
    // the last effect of that kind (healing of HP or MP)
    Window_ItemStatus.prototype.getEffect = function (code) {
        let found;
        this._item.effects.forEach(effect => { if (effect.code === code) found = effect; });
        return found;
    };
    // the icons of the states and buffs an item adds or removes (cell 4: add state, 5: remove state, 6: add buff, 7: remove buff)
    Window_ItemStatus.prototype.getItemIcons = function (i, array) {
        const GA = Game_Action, GB = Game_BattlerBase;
        this._item.effects.forEach(effect => {
            const state = $dataStates[effect.dataId];
            if (i === 4 && effect.code === GA.EFFECT_ADD_STATE && state && state.iconIndex !== 0) array.push(state.iconIndex);
            if (i === 5 && effect.code === GA.EFFECT_REMOVE_STATE && state && state.iconIndex !== 0) array.push(state.iconIndex);
            if (i === 6 && effect.code === GA.EFFECT_ADD_BUFF) array.push(GB.ICON_BUFF_START + effect.dataId);
            if (i === 6 && effect.code === GA.EFFECT_ADD_DEBUFF) array.push(GB.ICON_DEBUFF_START + effect.dataId);
            if (i === 7 && effect.code === GA.EFFECT_REMOVE_BUFF) array.push(GB.ICON_BUFF_START + effect.dataId);
            if (i === 7 && effect.code === GA.EFFECT_REMOVE_DEBUFF) array.push(GB.ICON_DEBUFF_START + effect.dataId);
        });
        return array.slice(0, PR.ItemMaxIcons);
    };

    // ---- the info: the name, then the lines that the other parts add (info text, durability, augments, info text)
    function Window_ItemInfo() { this.initialize.apply(this, arguments); }
    window.Window_ItemInfo = Window_ItemInfo;
    Window_ItemInfo.prototype = Object.create(Window_Base.prototype);
    Window_ItemInfo.prototype.constructor = Window_ItemInfo;
    Window_ItemInfo.prototype.initialize = function (x, y, width, height) {
        Window_Base.prototype.initialize.call(this, x, y, width, height);
        this._item = null;
        this.deactivate();
        this.refresh();
    };
    Window_ItemInfo.prototype.setItem = function (item) {
        if (this._item === item) return;
        this._item = item;
        this.refresh();
    };
    Window_ItemInfo.prototype.refresh = function () {
        this.contents.clear();
        let dy = 0;
        if (!this._item) return dy;
        this.preInfoEval();
        ['drawPreItemInfo', 'drawItemInfo', 'drawItemInfoA', 'drawItemInfoB', 'drawItemInfoC', 'drawItemInfoD', 'drawItemInfoE', 'drawItemInfoF'].forEach(step => { dy = this[step](dy); });
        return dy;
    };
    Window_ItemInfo.prototype.preInfoEval = function () {
        const item = this._item;
        if (item.infoEval === undefined) item.infoEval = DataManager.getBaseItem(item).infoEval;
        if (item.infoEval === '') return;
        const weapon = this._item, armor = this._item, s = $gameSwitches._data, v = $gameVariables._data, code = item.infoEval;
        try { eval(code); } catch (e) { Y.Util.displayError(e, code, 'ITEM WINDOW PRE INFO EVAL ERROR'); }
    };
    Window_ItemInfo.prototype.drawPreItemInfo = function (dy) { return dy; };
    Window_ItemInfo.prototype.drawItemInfo = function (dy) {
        this.resetFontSettings();
        this.drawItemName(this._item, this.textPadding(), dy, this.contents.width - this.textPadding() * 2);
        return dy + this.lineHeight();
    };
    Window_ItemInfo.prototype.drawItemInfoA = function (dy) { return this.drawInfoTextTop(dy); };
    Window_ItemInfo.prototype.drawItemInfoB = function (dy) { return dy; };
    Window_ItemInfo.prototype.drawItemInfoC = function (dy) { return this.isDrawDurability() ? this.drawItemDurability(dy) : dy; };
    Window_ItemInfo.prototype.drawItemInfoD = function (dy) { return dy; };
    Window_ItemInfo.prototype.drawItemInfoE = function (dy) { return dy; };
    Window_ItemInfo.prototype.drawItemInfoF = function (dy) {
        dy = this.drawInfoTextBottom(dy);
        return PR.AugmentShow ? this.drawAugmentInfo(dy) : dy;
    };
    Window_ItemInfo.prototype.drawDarkRect = Window_ItemStatus.prototype.drawDarkRect;
    // the info text of the note (lines with text codes), at the top and at the bottom of the card
    const drawNoteText = (win, key, dy) => {
        const item = win._item;
        if (item[key] === undefined) item[key] = DataManager.getBaseItem(item)[key];
        if (item[key] === '') return dy;
        item[key].split(/[\r\n]+/).forEach(line => {
            win.resetFontSettings();
            win.drawTextEx(line, win.textPadding(), dy);
            dy += win.contents.fontSize + 8;
        });
        return dy;
    };
    Window_ItemInfo.prototype.drawInfoTextTop = function (dy) { return drawNoteText(this, 'infoTextTop', dy); };
    Window_ItemInfo.prototype.drawInfoTextBottom = function (dy) { return drawNoteText(this, 'infoTextBottom', dy); };

    // durability: «Durabilidad  98» (coloured by how much is left), «Roto» at 0, «Irrompible» for -1
    Window_ItemInfo.prototype.isDrawDurability = function () {
        if (DataManager.isItem(this._item)) return false;
        if (!PR.IDurShowUnbr && DataManager.getDurability(this._item) < 0) return false;
        return PR.IDurShowDur;
    };
    Window_ItemInfo.prototype.drawItemDurability = function (dy) {
        this.resetFontSettings();
        this.changeTextColor(this.systemColor());
        const dx = this.textPadding(), dw = this.contents.width - this.textPadding() * 2;
        this.drawText(PR.IDurText, dx, dy, dw);
        const cur = DataManager.getDurability(this._item), max = DataManager.getMaxDurability(this._item);
        let text;
        if (cur > 0) { this.changeTextColor(this.textColor(this.durabilityColor(cur, max))); text = F.format(PR.IDurFmt, cur, max); }
        else if (cur === 0) { this.changeTextColor(this.textColor(PR.IDurBrokenColor)); text = PR.IDurBrokenLabel; }
        else { this.changeTextColor(this.textColor(PR.IDurColor.unbreak)); text = PR.IDurUnbreakable; }
        this.drawText(text, dx, dy, dw, 'right');
        this.resetFontSettings();
        return dy + this.lineHeight();
    };
    Window_ItemInfo.prototype.durabilityColor = function (cur, max) {
        return R.durabilityColor(cur, max, DataManager.getBaseItem(this._item).durability, PR.IDurColor);
    };

    // augments: a title and a line per slot with the component in it
    Window_ItemInfo.prototype.drawAugmentInfo = function (dy) {
        if (!$gameSystem.isAugmentShown()) return dy;
        const item = this._item;
        if (!DataManager.isIndependent(item) || DataManager.isItem(item)) return dy;
        if (PR.AugmentInfoTitle !== '') {
            this.resetFontSettings();
            this.changePaintOpacity(true);
            this.changeTextColor(this.systemColor());
            this.drawText(PR.AugmentInfoTitle, this.textPadding(), dy, this.contentsWidth() - this.textPadding() * 2, PR.AugmentInfoAlign);
            this.resetFontSettings();
            dy += this.lineHeight();
        }
        ItemManager.checkAugmentSlots(item);
        for (let i = 0; i < item.augmentSlotItems.length; ++i) { this.drawAugmentData(i, dy); dy += this.lineHeight(); }
        return dy;
    };
    // what a slot holds, written for a window with text codes: «\i[16]Name» or the «empty» text
    const slotText = (text, none, forget) => {
        let m;
        const table = [[/ITEM[ ](\d+)/i, $dataItems], [/WEAPON[ ](\d+)/i, $dataWeapons], [/ARMOR[ ](\d+)/i, $dataArmors]];
        if (/NONE/i.test(text)) return none;
        for (const [re, list] of table) {
            if ((m = re.exec(text))) { const item = list[parseInt(m[1], 10)]; if (item) return '\\i[' + item.iconIndex + ']' + item.name; if (forget) forget(); return none; }
        }
        return undefined;
    };
    Window_ItemInfo.prototype.drawAugmentData = function (slot, dy) {
        const text = slotText(this._item.augmentSlotItems[slot], PR.AugmentNoneText);
        this.drawTextEx(text === undefined ? this._item.augmentSlotItems[slot] : text, this.textPadding(), dy);
    };

    // ---- what can be done with the item: use it, repair it, put components in its slots
    function Window_ItemActionCommand() { this.initialize.apply(this, arguments); }
    window.Window_ItemActionCommand = Window_ItemActionCommand;
    Window_ItemActionCommand.prototype = Object.create(Window_Command.prototype);
    Window_ItemActionCommand.prototype.constructor = Window_ItemActionCommand;
    Window_ItemActionCommand.prototype.initialize = function (x, y) {
        this._windowHeight = Graphics.boxHeight - y;
        Window_Command.prototype.initialize.call(this, x, y);
        this._item = null;
        this.hide();
        this.deactivate();
    };
    Window_ItemActionCommand.prototype.windowWidth = function () { return Graphics.boxWidth / 2; };
    Window_ItemActionCommand.prototype.update = function () { Window_Command.prototype.update.call(this); };
    Window_ItemActionCommand.prototype.setItem = function (item) {
        this._item = item;
        this.refresh();
        this.show();
        this.activate();
        this.select(0);
    };
    Window_ItemActionCommand.prototype.windowHeight = function () { return this._windowHeight; };
    Window_ItemActionCommand.prototype.makeCommandList = function () {
        if (!this._item) return;
        ['addUseCommand', 'addCustomCommandsA', 'addCustomCommandsB', 'addCustomCommandsC', 'addCustomCommandsD', 'addCustomCommandsE', 'addCustomCommandsF', 'addCancelCommand']
            .forEach(step => this[step]());
    };
    // «Usar» with the icon and the name of the item (in its own colour)
    Window_ItemActionCommand.prototype.itemLabel = function () {
        let text = '\\i[' + this._item.iconIndex + ']';
        if (this._item.textColor !== undefined) text += '\\c[' + this._item.textColor + ']';
        return text + this._item.name;
    };
    Window_ItemActionCommand.prototype.addUseCommand = function () {
        this.addCommand(F.format(PR.ItemUseCmd, this.itemLabel()), 'use', this.isEnabled(this._item));
    };
    Window_ItemActionCommand.prototype.isEnabled = function (item) { return !!item && $gameParty.canUse(item); };
    Window_ItemActionCommand.prototype.addCustomCommandsA = function () {};
    Window_ItemActionCommand.prototype.addCustomCommandsB = function () {};
    Window_ItemActionCommand.prototype.addCustomCommandsC = function () { this.addRepairCommand(); };
    Window_ItemActionCommand.prototype.addCustomCommandsD = function () {};
    Window_ItemActionCommand.prototype.addCustomCommandsE = function () {};
    Window_ItemActionCommand.prototype.addCustomCommandsF = function () { if (this.isAugmentable()) this.addAugmentSlots(); };
    Window_ItemActionCommand.prototype.addCancelCommand = function () { this.addCommand(TextManager.cancel, 'cancel'); };
    Window_ItemActionCommand.prototype.drawItem = function (index) {
        const rect = this.itemRectForText(index);
        this.resetTextColor();
        this.changePaintOpacity(this.isCommandEnabled(index));
        this.drawTextEx(this.commandName(index), rect.x, rect.y);
    };
    Window_ItemActionCommand.prototype.addRepairCommand = function () {
        if (PR.IDurCmdRepair === '' || !$gameSystem.isShowRepairDurability()) return;
        if (DataManager.isItem(this._item) || !DataManager.isIndependent(this._item)) return;
        this.addCommand(F.format(PR.IDurCmdRepair, this.itemLabel()), 'repair', this.isRepairDurabilityEnabled());
    };
    Window_ItemActionCommand.prototype.isRepairDurabilityEnabled = function () {
        if (this._item.durability < 0) return false;
        return $gameSystem.isEnableRepairDurability();
    };
    Window_ItemActionCommand.prototype.isAugmentable = function () {
        if (!$gameSystem.isAugmentEnabled() || DataManager.isItem(this._item)) return false;
        return DataManager.isIndependent(this._item);
    };
    Window_ItemActionCommand.prototype.addAugmentSlots = function () {
        ItemManager.checkAugmentSlots(this._item);
        for (let i = 0; i < this._item.augmentSlots.length; ++i) {
            const text = F.format(PR.AugmentSlotFmt, this._item.augmentSlots[i], this.getAugmentSlotItemName(i));
            this.addCommand(text, 'augment', this._item.augmentSlotEnable[i], i);
        }
        this.changePaintOpacity(true);
    };
    // the component in a slot, or the «empty» text (a component that is not in the database any more is forgotten)
    Window_ItemActionCommand.prototype.getAugmentSlotItemName = function (slot) {
        const text = slotText(this._item.augmentSlotItems[slot], PR.AugmentNoneText, () => { this._item.augmentSlotItems[slot] = 'none'; });
        return text;
    };

    // ---- the list of components for a slot (and «quitar» to empty it)
    function Window_AugmentItemList() { this.initialize.apply(this, arguments); }
    window.Window_AugmentItemList = Window_AugmentItemList;
    Window_AugmentItemList.prototype = Object.create(Window_ItemList.prototype);
    Window_AugmentItemList.prototype.constructor = Window_AugmentItemList;
    Window_AugmentItemList.prototype.initialize = function (x, y, width, height) {
        Window_ItemList.prototype.initialize.call(this, x, y, width, height);
        this._item = null;
        this._slotId = -1;
        this.hide();
        this.deactivate();
    };
    Window_AugmentItemList.prototype.setItem = function (item, slotId) {
        if (this._item === item && this._slotId === slotId) return;
        ItemManager.checkAugmentSlots(item);
        this._item = item;
        this._slotId = slotId;
        this.refresh();
        this.select(0);
    };
    Window_AugmentItemList.prototype.includes = function (item) {
        return !!item && !DataManager.isIndependent(item) && this.containsType(item);
    };
    Window_AugmentItemList.prototype.containsType = function (item) {
        return !!this._item && item.augmentTypes.contains(this._item.augmentSlots[this._slotId].toUpperCase().trim());
    };
    Window_AugmentItemList.prototype.isEnabled = function () { return true; };
    Window_AugmentItemList.prototype.selectLast = function () {};
    Window_AugmentItemList.prototype.playOkSound = function () { SoundManager.playEquip(); };
    Window_AugmentItemList.prototype.makeItemList = function () {
        this._data = $gameParty.allItems().filter(item => this.includes(item));
        if (this._item && this._item.augmentSlotItems[this._slotId] !== 'none') this._data.unshift(null);
    };
    Window_AugmentItemList.prototype.drawItem = function (index) {
        if (this._data[index] === null) this.drawEmptyIcon(index);
        Window_ItemList.prototype.drawItem.call(this, index);
    };
    Window_AugmentItemList.prototype.drawEmptyIcon = function (index) {
        const rect = this.itemRect(index);
        rect.width -= this.textPadding();
        this.changePaintOpacity(true);
        this.drawTextEx(PR.AugmentRemoveText, rect.x, rect.y);
    };

    // ---- the list of repair items for a piece
    function Window_RepairItemList() { this.initialize.apply(this, arguments); }
    window.Window_RepairItemList = Window_RepairItemList;
    Window_RepairItemList.prototype = Object.create(Window_ItemList.prototype);
    Window_RepairItemList.prototype.constructor = Window_RepairItemList;
    Window_RepairItemList.prototype.initialize = function (x, y, width, height) {
        Window_ItemList.prototype.initialize.call(this, x, y, width, height);
        this._item = null;
        this.hide();
        this.deactivate();
    };
    Window_RepairItemList.prototype.setItem = function (item) {
        if (this._item === item) return;
        this._item = item;
        this.refresh();
        this.select(0);
    };
    Window_RepairItemList.prototype.includes = function (item) { return !!item && this.containsType(item); };
    // [amounts, unbreakable flags, type] that a repair item has for the piece being repaired
    Window_RepairItemList.prototype.repairKinds = function (item) {
        if (DataManager.isWeapon(this._item)) return [item.repairWeaponType, item.repairWeaponUnbreakable, this._item.wtypeId];
        if (DataManager.isArmor(this._item)) return [item.repairArmorType, item.repairArmorUnbreakable, this._item.atypeId];
        return null;
    };
    Window_RepairItemList.prototype.containsType = function (item) {
        if (item.repairDurabilityEval !== '') return true;
        const kinds = this.repairKinds(item);
        if (!kinds) return false;
        const [amounts, unbreakable, type] = kinds;
        if (amounts && ((amounts[0] && amounts[0] > 0) || (amounts[type] && amounts[type] > 0))) return true;
        return !!(unbreakable && (unbreakable[0] || unbreakable[type]));
    };
    Window_RepairItemList.prototype.isEnabled = function (item) {
        if (!item) return false;
        if (item.repairDurabilityEval !== '') return true;
        const kinds = this.repairKinds(item);
        if (kinds && kinds[1] && (kinds[1][0] || kinds[1][kinds[2]])) return true;
        const cur = DataManager.getDurability(this._item), max = DataManager.getMaxDurability(this._item);
        return cur >= 0 && cur < max;
    };
    Window_RepairItemList.prototype.selectLast = function () {};
    Window_RepairItemList.prototype.playOkSound = function () {
        if (!this.item()) return;
        AudioManager.playSe(this.item().repairSound || { name: PR.IDurRepairName, volume: PR.IDurRepairVol, pitch: PR.IDurRepairPitch, pan: PR.IDurRepairPan });
    };
    Window_RepairItemList.prototype.makeItemList = function () {
        this._data = $gameParty.allItems().filter(item => this.includes(item));
        if (this.includes(null)) this._data.push(null);
    };
    return {};
});

// ---- boot.js
// PERPLO_ITEMS_CORE needs PERPLO_CORE (its module registry and PERPLO.provide), which goes before it, and takes the place of
// YEP_ItemCore and its extensions (it cannot live beside them: both would make the copies).
(function () {
    'use strict';
    if (typeof Game_Map === 'undefined') return;
    if (!window.PERPLO || !PERPLO.Core) throw new Error('PERPLO_ITEMS_CORE: falta PERPLO_CORE (va antes en el Gestor de plugins).');
    if (Imported.YEP_ItemCore) throw new Error('PERPLO_ITEMS_CORE sustituye a YEP_ItemCore y sus extensiones (YEP_X_AttachAugments, YEP_X_ItemDurability, YEP_X_ItemCategories, YEP_X_ItemPictureImg): apágalos.');
    ['items/params', 'items/compat', 'items/core', 'items/augments', 'items/durability', 'items/pictures', 'items/windows', 'items/scene'].forEach(PERPLO.Core.require);
    // the names the plugins that stay look for, once everything they call is there
    Imported.PERPLO_ITEMS_CORE = '1.0.2';
    ['YEP_ItemCore', 'YEP_X_AttachAugments', 'YEP_X_ItemDurability', 'YEP_X_ItemCategories', 'YEP_X_ItemPictureImg'].forEach(name => { Imported[name] = true; });
    PERPLO.provide('PERPLO_ITEMS_CORE', '1.0.2', 1, ['items.independent', 'items.augments', 'items.durability', 'items.categories', 'items.pictures', 'items.shopKeepSold']);
})();
