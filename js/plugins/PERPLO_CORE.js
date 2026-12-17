//=============================================================================
// PERPLO_CORE.js
//=============================================================================

/*:
 * @plugindesc v1.12.0 - Núcleo de la suite PERPLO: controles y ajustes,
 * eventos entre plugins, movimiento libre de la grilla, cámara, salas y zoom.
 * @author PERPLO™
 *
 * @param GrupoMapa
 * @text ════════ MAPA ════════
 * @desc Cómo se ve el mapa.
 * @default
 *
 * @param Zoom
 * @parent GrupoMapa
 * @text Zoom del mapa
 * @type number
 * @decimals 2
 * @min 1
 * @max 4
 * @desc El mapa (personajes, efectos) se ve más grande; la HUD, los menús y los mensajes no. 1 = sin zoom. Mejor 1.5, 2 o 3: con otros valores pueden verse rayas entre tiles.
 * @default 1
 *
 * @param GrupoPantallaJuego
 * @text ════════ PANTALLA ════════
 * @desc Tamaño de la pantalla, fuentes y lo que pasa al arrancar.
 * @default
 *
 * @param Screen Width
 * @parent GrupoPantallaJuego
 * @text Ancho de pantalla
 * @type number
 * @min 0
 * @desc Ancho del juego en píxeles. La ventana se ajusta sola al arrancar.
 * @default 816
 *
 * @param Screen Height
 * @parent GrupoPantallaJuego
 * @text Alto de pantalla
 * @type number
 * @min 0
 * @desc Alto del juego en píxeles.
 * @default 624
 *
 * @param Default Font
 * @parent GrupoPantallaJuego
 * @text Fuente
 * @desc Las fuentes de las ventanas y de todo el texto, por orden de preferencia.
 * @default GameFont, Verdana, Arial, Courier New
 *
 * @param Chinese Font
 * @parent GrupoPantallaJuego
 * @text Fuente (chino)
 * @desc Fuentes si el juego está en chino.
 * @default SimHei, Heiti TC, sans-serif
 *
 * @param Korean Font
 * @parent GrupoPantallaJuego
 * @text Fuente (coreano)
 * @desc Fuentes si el juego está en coreano.
 * @default Dotum, AppleGothic, sans-serif
 *
 * @param Font Filenames
 * @parent GrupoPantallaJuego
 * @text Archivos de fuente
 * @desc Fuentes de la carpeta fonts/ que el juego carga sin instalarlas, separadas por comas (sin extensión se busca .ttf).
 * @default 
 *
 * @param Font Families
 * @parent GrupoPantallaJuego
 * @text Familias
 * @desc El nombre con el que se usa cada fuente de «Archivos de fuente», en el mismo orden.
 * @default 
 *
 * @param Font Load Wait
 * @parent GrupoPantallaJuego
 * @text Espera de las fuentes (ms)
 * @type number
 * @min 0
 * @desc Cuánto espera el juego al empezar a que carguen esas fuentes. Una que falta se avisa en la consola.
 * @default 10000
 *
 * @param GameFont Load Timer
 * @parent GrupoPantallaJuego
 * @text Espera de la fuente (ms)
 * @type number
 * @min 0
 * @desc Si GameFont no carga en este tiempo, el juego arranca igual. 0 = esperar siempre.
 * @default 0
 *
 * @param Scale Title
 * @parent GrupoPantallaJuego
 * @text Escalar el título
 * @type boolean
 * @on Sí
 * @off No
 * @desc Las imágenes del título crecen hasta llenar la pantalla (nunca se encogen).
 * @default true
 *
 * @param Scale Game Over
 * @parent GrupoPantallaJuego
 * @text Escalar el fin del juego
 * @type boolean
 * @on Sí
 * @off No
 * @desc La imagen de Game Over crece hasta llenar la pantalla.
 * @default true
 *
 * @param Update Real Scale
 * @parent GrupoPantallaJuego
 * @text Escala por pasos
 * @type boolean
 * @on Sí
 * @off No
 * @desc Con la ventana estirada, la imagen crece a saltos (½, 1, 1½, 2, 3) y no en medidas intermedias.
 * @default false
 *
 * @param Open Console
 * @parent GrupoPantallaJuego
 * @text Consola al empezar
 * @type boolean
 * @on Sí
 * @off No
 * @desc Solo en la prueba de juego: abre las herramientas de desarrollo al llegar al mapa.
 * @default false
 *
 * @param Collection Clear
 * @parent GrupoPantallaJuego
 * @text Vaciar al salir de una escena
 * @type boolean
 * @on Sí
 * @off No
 * @desc Al cambiar de pantalla, la anterior suelta sus ventanas y sprites enseguida (menos memoria).
 * @default true
 *
 * @param GrupoMando
 * @text ════════ MANDO ════════
 * @desc El aviso al conectar un mando y la pausa al desconectarlo en partida.
 * @default
 *
 * @param PadNotice
 * @parent GrupoMando
 * @text Avisar al conectar un mando
 * @type boolean
 * @on Sí
 * @off No
 * @desc Abajo de la pantalla sube un aviso con el nombre del mando y su icono.
 * @default true
 *
 * @param PadLayout
 * @parent GrupoMando
 * @text Botones de un mando desconocido
 * @type select
 * @option PlayStation (✕ ○ □ △)
 * @value psx
 * @option Xbox (A B X Y)
 * @value xbox
 * @option Nintendo (B A Y X)
 * @value nintendo
 * @desc Los nombres de los botones de un mando que no dice qué es. Los de PlayStation, Xbox y Nintendo se reconocen solos; en Opciones se puede fijar uno.
 * @default psx
 *
 * @param PadIcon
 * @parent GrupoMando
 * @text Icono del mando
 * @type icon
 * @desc El icono del aviso (número del IconSet; en F7 → Plugins se elige con un clic). 0 = un mando dibujado por código.
 * @default 0
 *
 * @param PadNoticeSeconds
 * @parent GrupoMando
 * @text Segundos del aviso
 * @type number
 * @min 1
 * @desc Cuánto se queda el aviso en pantalla.
 * @default 3
 *
 * @param PadConnectedText
 * @parent GrupoMando
 * @text Texto del aviso
 * @desc Encima del nombre del mando.
 * @default Mando conectado
 *
 * @param PadPause
 * @parent GrupoMando
 * @text Pausar al desconectarlo
 * @type boolean
 * @on Sí
 * @off No
 * @desc En partida, si se desconecta el último mando, todo se para hasta pulsar una tecla (o volver a conectarlo).
 * @default true
 *
 * @param PadPauseDarken
 * @parent GrupoMando
 * @text Oscurecer la pantalla (%)
 * @type number
 * @min 0
 * @max 90
 * @desc Cuánto se oscurece la pantalla mientras está en pausa.
 * @default 35
 *
 * @param PadLostText
 * @parent GrupoMando
 * @text Texto al desconectarlo
 * @default Se ha desconectado el mando
 *
 * @param PadLostHint
 * @parent GrupoMando
 * @text Texto para seguir
 * @default Presione cualquier tecla para seguir con teclado
 *
 * @param GrupoGuardado
 * @text ════════ GUARDADO ════════
 * @desc La pantalla de guardar y cargar, y dónde se guardan las partidas.
 * @default
 *
 * @param Max Files
 * @parent GrupoGuardado
 * @text Ranuras
 * @type number
 * @min 1
 * @desc Cuántas partidas se pueden guardar.
 * @default 24
 *
 * @param Saved Icon
 * @parent GrupoGuardado
 * @text Icono de ranura usada
 * @type number
 * @min 0
 * @desc Icono de una ranura con partida.
 * @default 231
 *
 * @param Empty Icon
 * @parent GrupoGuardado
 * @text Icono de ranura vacía
 * @type number
 * @min 0
 * @desc Icono de una ranura sin partida.
 * @default 230
 *
 * @param Return After Saving
 * @parent GrupoGuardado
 * @text Salir al guardar
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: al guardar se cierra la pantalla. No: vuelve a la lista.
 * @default false
 *
 * @param Auto New Index
 * @parent GrupoGuardado
 * @text Ranura de partida nueva automática
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: una partida nueva guarda en la siguiente ranura libre. No: en la 1.
 * @default true
 *
 * @param Load Command
 * @parent GrupoGuardado
 * @text Texto «Cargar»
 * @desc El comando de cargar.
 * @default Load
 *
 * @param Save Command
 * @parent GrupoGuardado
 * @text Texto «Guardar»
 * @desc El comando de guardar.
 * @default Save
 *
 * @param Delete Command
 * @parent GrupoGuardado
 * @text Texto «Borrar»
 * @desc El comando de borrar.
 * @default Delete
 *
 * @param Select Help
 * @parent GrupoGuardado
 * @text Ayuda: elegir
 * @desc Ayuda al elegir ranura.
 * @default Please select a file slot.
 *
 * @param Load Help
 * @parent GrupoGuardado
 * @text Ayuda: cargar
 * @desc Ayuda sobre «Cargar».
 * @default Loads the data from the saved game.
 *
 * @param Save Help
 * @parent GrupoGuardado
 * @text Ayuda: guardar
 * @desc Ayuda sobre «Guardar».
 * @default Saves the current progress in your game.
 *
 * @param Delete Help
 * @parent GrupoGuardado
 * @text Ayuda: borrar
 * @desc Ayuda sobre «Borrar».
 * @default Deletes all data from this save file.
 *
 * @param Delete Filename
 * @parent GrupoGuardado
 * @text Sonido al borrar
 * @type file
 * @dir audio/se/
 * @require 1
 * @desc Efecto de sonido al borrar una partida (audio/se, sin extensión).
 * @default Damage2
 *
 * @param Delete Volume
 * @parent GrupoGuardado
 * @text Volumen al borrar
 * @type number
 * @min 0
 * @desc Volumen de ese sonido.
 * @default 100
 *
 * @param Delete Pitch
 * @parent GrupoGuardado
 * @text Tono al borrar
 * @type number
 * @min 0
 * @desc Tono de ese sonido.
 * @default 150
 *
 * @param Delete Pan
 * @parent GrupoGuardado
 * @text Balance al borrar
 * @type number
 * @min -100
 * @max 100
 * @desc Balance de ese sonido.
 * @default 0
 *
 * @param Show Game Title
 * @parent GrupoGuardado
 * @text Título del juego en la ficha
 * @type boolean
 * @on Sí
 * @off No
 * @desc La ficha de la partida enseña el título del juego.
 * @default true
 *
 * @param Invalid Game Text
 * @parent GrupoGuardado
 * @text Texto: de otro juego
 * @desc Si la partida es de otro juego.
 * @default This save is for a different game.
 *
 * @param Empty Game Text
 * @parent GrupoGuardado
 * @text Texto: vacía
 * @desc Si la ranura está vacía.
 * @default Empty
 *
 * @param Map Display Name
 * @parent GrupoGuardado
 * @text Nombre visible del mapa
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: el nombre que ve el jugador. No: el del editor.
 * @default true
 *
 * @param Party Display
 * @parent GrupoGuardado
 * @text Grupo en la ficha
 * @type number
 * @min 0
 * @max 3
 * @desc Cómo se ve el grupo: 0 nada, 1 personajes, 2 caras, 3 de lado.
 * @default 2
 *
 * @param Party Y Position
 * @parent GrupoGuardado
 * @text Altura del grupo (fórmula)
 * @desc Fórmula de la altura del grupo en la ficha (this es la ficha).
 * @default this.lineHeight() + Window_Base._faceHeight
 *
 * @param Show Actor Names
 * @parent GrupoGuardado
 * @text Nombres del grupo
 * @type boolean
 * @on Sí
 * @off No
 * @desc Los nombres debajo del grupo.
 * @default true
 *
 * @param Name Font Size
 * @parent GrupoGuardado
 * @text Letra de los nombres
 * @type number
 * @min 1
 * @desc Tamaño de la letra de los nombres.
 * @default 20
 *
 * @param Show Actor Level
 * @parent GrupoGuardado
 * @text Niveles del grupo
 * @type boolean
 * @on Sí
 * @off No
 * @desc Los niveles debajo del grupo.
 * @default true
 *
 * @param Level Font Size
 * @parent GrupoGuardado
 * @text Letra de los niveles
 * @type number
 * @min 1
 * @desc Tamaño de la letra de los niveles.
 * @default 20
 *
 * @param Level Format
 * @parent GrupoGuardado
 * @text Formato del nivel
 * @desc %1 abreviatura, %2 palabra, %3 número.
 * @default \c[16]%1 \c[0]%3
 *
 * @param Data Font Size
 * @parent GrupoGuardado
 * @text Letra de los datos
 * @type number
 * @min 1
 * @desc Tamaño de la letra de los datos.
 * @default 20
 *
 * @param Data Column 1
 * @parent GrupoGuardado
 * @text Columna 1
 * @desc Datos separados por comas: empty, null, location, playtime, save count, gold count, variable x, text: x, left/center/right text: x.
 * @default empty, playtime, save count, gold count
 *
 * @param Data Column 2
 * @parent GrupoGuardado
 * @text Columna 2
 * @desc Como la columna 1.
 * @default location, variable 1, variable 2, variable 3
 *
 * @param Data Column 3
 * @parent GrupoGuardado
 * @text Columna 3
 * @desc Como la columna 1.
 * @default empty, variable 4, variable 5, variable 6
 *
 * @param Data Column 4
 * @parent GrupoGuardado
 * @text Columna 4
 * @desc Como la columna 1 (vacía: no ocupa sitio).
 * @default 
 *
 * @param Map Location
 * @parent GrupoGuardado
 * @text Texto: lugar
 * @desc Rótulo del lugar (vacío: el nombre centrado).
 * @default 
 *
 * @param Playtime
 * @parent GrupoGuardado
 * @text Texto: tiempo
 * @desc Rótulo del tiempo de juego.
 * @default Playtime:
 *
 * @param Save Count
 * @parent GrupoGuardado
 * @text Texto: guardados
 * @desc Rótulo del número de guardados.
 * @default Total Saves:
 *
 * @param Gold Count
 * @parent GrupoGuardado
 * @text Texto: oro
 * @desc Rótulo del oro (%1 es la moneda).
 * @default %1:
 *
 * @param Save Mode
 * @parent GrupoGuardado
 * @text Dónde se guarda
 * @type select
 * @option auto
 * @option local
 * @option web
 * @desc local: archivos (escritorio); web: el navegador; auto: según dónde se juegue.
 * @default auto
 *
 * @param Local Config
 * @parent GrupoGuardado
 * @text Archivo de ajustes
 * @desc Nombre del archivo de ajustes (local).
 * @default config.rpgsave
 *
 * @param Local Global
 * @parent GrupoGuardado
 * @text Archivo global
 * @desc Nombre del archivo global (local).
 * @default global.rpgsave
 *
 * @param Local Save
 * @parent GrupoGuardado
 * @text Archivo de partida
 * @desc Nombre de cada partida (local); %1 es la ranura.
 * @default file%1.rpgsave
 *
 * @param Web Config
 * @parent GrupoGuardado
 * @text Clave de ajustes (web)
 * @desc %1 es el título del juego.
 * @default RPG %1 Config
 *
 * @param Web Global
 * @parent GrupoGuardado
 * @text Clave global (web)
 * @desc %1 es el título del juego.
 * @default RPG %1 Global
 *
 * @param Web Save
 * @parent GrupoGuardado
 * @text Clave de partida (web)
 * @desc %1 título, %2 ranura.
 * @default RPG %1 File%2
 *
 * @param Load Confirmation
 * @parent GrupoGuardado
 * @text Preguntar al cargar
 * @type boolean
 * @on Sí
 * @off No
 * @desc Pregunta antes de cargar.
 * @default true
 *
 * @param Load Text
 * @parent GrupoGuardado
 * @text Pregunta: cargar
 * @desc Texto de la pregunta.
 * @default Do you wish to load this save file?
 *
 * @param Save Confirmation
 * @parent GrupoGuardado
 * @text Preguntar al sobrescribir
 * @type boolean
 * @on Sí
 * @off No
 * @desc Pregunta antes de guardar encima de otra partida.
 * @default true
 *
 * @param Save Text
 * @parent GrupoGuardado
 * @text Pregunta: sobrescribir
 * @desc Texto de la pregunta.
 * @default Do you wish to overwrite this save file?
 *
 * @param Delete Confirmation
 * @parent GrupoGuardado
 * @text Preguntar al borrar
 * @type boolean
 * @on Sí
 * @off No
 * @desc Pregunta antes de borrar.
 * @default true
 *
 * @param Delete Text
 * @parent GrupoGuardado
 * @text Pregunta: borrar
 * @desc Texto de la pregunta.
 * @default Do you wish to delete this save file?
 *
 * @param Confirm Yes
 * @parent GrupoGuardado
 * @text Respuesta: sí
 * @desc Texto de «sí».
 * @default Yes
 *
 * @param Confirm No
 * @parent GrupoGuardado
 * @text Respuesta: no
 * @desc Texto de «no».
 * @default No
 *
 * @param GrupoAutoguardado
 * @text ════════ AUTOGUARDADO ════════
 * @desc Guardar solo, en la ranura de la última partida guardada o cargada. Comandos de plugin: Autosave, EnableAutosave, DisableAutosave.
 * @default
 *
 * @param OnMapLoad
 * @parent GrupoAutoguardado
 * @text Al llegar a un mapa
 * @type boolean
 * @on Sí
 * @off No
 * @desc Autoguarda cada vez que se llega a un mapa.
 * @default false
 *
 * @param OnMainMenu
 * @parent GrupoAutoguardado
 * @text Al abrir el menú
 * @type boolean
 * @on Sí
 * @off No
 * @desc Autoguarda al abrir el menú desde el mapa.
 * @default false
 *
 * @param Show Option
 * @parent GrupoAutoguardado
 * @text Opción en Opciones
 * @type boolean
 * @on Sí
 * @off No
 * @desc Añade «Autoguardado» a las Opciones de MV (PERPLO_MENU_CORE tiene la suya).
 * @default true
 *
 * @param Option Name
 * @parent GrupoAutoguardado
 * @text Nombre de la opción
 * @desc Texto de la opción en las Opciones de MV.
 * @default Autosave
 *
 * @param Default
 * @parent GrupoAutoguardado
 * @text Autoguardado al empezar
 * @type boolean
 * @on Sí
 * @off No
 * @desc Si la opción del jugador empieza activada. Con la opción en No no se autoguarda.
 * @default true
 *
 * @param ShowAutosave
 * @parent GrupoAutoguardado
 * @text Avisar al autoguardar
 * @type boolean
 * @on Sí
 * @off No
 * @desc Enseña un aviso al autoguardar y al cargar.
 * @default true
 *
 * @param AutosaveMsgSave
 * @parent GrupoAutoguardado
 * @text Aviso: guardado
 * @desc Texto del aviso al autoguardar (admite \i[n], \c[n]...).
 * @default \i[83]Autosave Complete!
 *
 * @param AutosaveMsgLoad
 * @parent GrupoAutoguardado
 * @text Aviso: cargado
 * @desc Texto del aviso después de cargar.
 * @default \i[83]Autosave Loaded!
 *
 * @param MsgGradient1
 * @parent GrupoAutoguardado
 * @text Color 1 del aviso
 * @desc Color de los bordes de la banda del aviso.
 * @default rgba(0, 0, 0, 0)
 *
 * @param MsgGradient2
 * @parent GrupoAutoguardado
 * @text Color 2 del aviso
 * @desc Color del centro de la banda del aviso.
 * @default rgba(0, 0, 0, 0.6)
 *
 * @param MsgGradientCode
 * @parent GrupoAutoguardado
 * @text Código de la banda
 * @type note
 * @desc Cómo se dibuja la banda del aviso (this es la ventana; colores en Yanfly.Param.AutosaveMsgColor1/2).
 * @default 
 *
 * @param MsgX
 * @parent GrupoAutoguardado
 * @text X del aviso (fórmula)
 * @desc Posición X del aviso.
 * @default Graphics.boxWidth - 180
 *
 * @param MsgY
 * @parent GrupoAutoguardado
 * @text Y del aviso (fórmula)
 * @desc Posición Y del aviso.
 * @default Graphics.boxHeight - this.fittingHeight(1) * 2
 *
 * @param MsgDuration
 * @parent GrupoAutoguardado
 * @text Duración del aviso
 * @type number
 * @min 1
 * @desc Fotogramas que se ve el aviso.
 * @default 120
 *
 * @param FadeSpeed
 * @parent GrupoAutoguardado
 * @text Velocidad del fundido
 * @type number
 * @min 1
 * @desc Cuánto aparece o se va por fotograma (0-255).
 * @default 16
 *
 * @param GrupoLimites
 * @text ════════ LÍMITES ════════
 * @desc Oro, objetos, nivel y parámetros (las etiquetas de la base de datos los cambian uno a uno).
 * @default
 *
 * @param Gold Max
 * @parent GrupoLimites
 * @text Oro máximo
 * @type number
 * @min 1
 * @desc Cuánto oro puede llevar el grupo.
 * @default 99999999
 *
 * @param Default Max
 * @parent GrupoLimites
 * @text Máximo por objeto
 * @type number
 * @min 1
 * @desc Cuántos de cada objeto. <Max Item: x> en la nota lo cambia para uno.
 * @default 99
 *
 * @param Max Level
 * @parent GrupoLimites
 * @text Nivel máximo
 * @type number
 * @min 1
 * @desc Nivel máximo de los actores. <Max Level: x> en la nota de un actor lo cambia para él.
 * @default 99
 *
 * @param Actor MaxHP
 * @parent GrupoLimites
 * @text PV máx. de actor
 * @type number
 * @min 1
 * @desc Tope de los PV de un actor.
 * @default 9999
 *
 * @param Actor MaxMP
 * @parent GrupoLimites
 * @text PM máx. de actor
 * @type number
 * @min 0
 * @desc Tope de los PM de un actor.
 * @default 9999
 *
 * @param Actor Parameter
 * @parent GrupoLimites
 * @text Parámetro máx. de actor
 * @type number
 * @min 1
 * @desc Tope de ataque, defensa, etc. de un actor.
 * @default 999
 *
 * @param Enemy MaxHP
 * @parent GrupoLimites
 * @text PV máx. de enemigo
 * @type number
 * @min 1
 * @desc Tope de los PV de un enemigo.
 * @default 999999
 *
 * @param Enemy MaxMP
 * @parent GrupoLimites
 * @text PM máx. de enemigo
 * @type number
 * @min 0
 * @desc Tope de los PM de un enemigo.
 * @default 9999
 *
 * @param Enemy Parameter
 * @parent GrupoLimites
 * @text Parámetro máx. de enemigo
 * @type number
 * @min 1
 * @desc Tope de ataque, defensa, etc. de un enemigo.
 * @default 999
 *
 * @param Refresh Update HP
 * @parent GrupoLimites
 * @text Revisar todo al cambiar PV
 * @type boolean
 * @on Sí
 * @off No
 * @desc En el mapa, un cambio de PV revisa estados de muerte y equipo. No: solo los límites (más rápido).
 * @default true
 *
 * @param Refresh Update MP
 * @parent GrupoLimites
 * @text Revisar todo al cambiar PM
 * @type boolean
 * @on Sí
 * @off No
 * @desc Lo mismo con los PM.
 * @default true
 *
 * @param Refresh Update TP
 * @parent GrupoLimites
 * @text Revisar todo al cambiar PT
 * @type boolean
 * @on Sí
 * @off No
 * @desc Lo mismo con los PT.
 * @default false
 *
 * @param GrupoVentanas
 * @text ════════ VENTANAS ════════
 * @desc Tamaños, márgenes, barras y números de las ventanas.
 * @default
 *
 * @param Font Size
 * @parent GrupoVentanas
 * @text Tamaño de letra
 * @type number
 * @min 1
 * @desc Tamaño de la letra de las ventanas.
 * @default 28
 *
 * @param Line Height
 * @parent GrupoVentanas
 * @text Alto de línea
 * @type number
 * @min 1
 * @desc Alto de cada línea de texto.
 * @default 36
 *
 * @param Window Padding
 * @parent GrupoVentanas
 * @text Margen de ventana
 * @type number
 * @min 0
 * @desc Margen entre el borde de la ventana y su contenido.
 * @default 18
 *
 * @param Text Padding
 * @parent GrupoVentanas
 * @text Margen de texto
 * @type number
 * @min 0
 * @desc Margen a los lados del texto.
 * @default 6
 *
 * @param Window Opacity
 * @parent GrupoVentanas
 * @text Opacidad del fondo
 * @type number
 * @min 0
 * @max 255
 * @desc Opacidad del fondo de las ventanas (0-255).
 * @default 192
 *
 * @param Icon Width
 * @parent GrupoVentanas
 * @text Ancho de icono
 * @type number
 * @min 1
 * @desc Ancho de los iconos de IconSet.
 * @default 32
 *
 * @param Icon Height
 * @parent GrupoVentanas
 * @text Alto de icono
 * @type number
 * @min 1
 * @desc Alto de los iconos de IconSet.
 * @default 32
 *
 * @param Face Width
 * @parent GrupoVentanas
 * @text Ancho de cara
 * @type number
 * @min 1
 * @desc Ancho de las caras.
 * @default 144
 *
 * @param Face Height
 * @parent GrupoVentanas
 * @text Alto de cara
 * @type number
 * @min 1
 * @desc Alto de las caras.
 * @default 144
 *
 * @param Gauge Height
 * @parent GrupoVentanas
 * @text Alto de las barras
 * @type number
 * @min 1
 * @desc Alto de las barras de PV, PM y PT.
 * @default 18
 *
 * @param Gauge Outline
 * @parent GrupoVentanas
 * @text Marco en las barras
 * @type boolean
 * @on Sí
 * @off No
 * @desc Las barras llevan un marco de 1 píxel.
 * @default true
 *
 * @param Menu TP Bar
 * @parent GrupoVentanas
 * @text Barra de PT en el menú
 * @type boolean
 * @on Sí
 * @off No
 * @desc El estado del personaje en los menús enseña también la barra de PT.
 * @default true
 *
 * @param Digit Grouping
 * @parent GrupoVentanas
 * @text Separar miles
 * @type boolean
 * @on Sí
 * @off No
 * @desc 1,234,567 en vez de 1234567.
 * @default true
 *
 * @param Text Align
 * @parent GrupoVentanas
 * @text Alineación de comandos
 * @type select
 * @option left
 * @option center
 * @option right
 * @desc Dónde va el texto de los comandos.
 * @default left
 *
 * @param Gold Font Size
 * @parent GrupoVentanas
 * @text Letra del oro
 * @type number
 * @min 1
 * @desc Tamaño de la letra del oro y de los precios.
 * @default 20
 *
 * @param Gold Icon
 * @parent GrupoVentanas
 * @text Icono del oro
 * @type number
 * @min 0
 * @desc Icono en lugar de la unidad del oro. 0 = la unidad en texto.
 * @default 313
 *
 * @param Gold Overlap
 * @parent GrupoVentanas
 * @text Oro que no cabe
 * @desc Texto si la cantidad de oro no cabe.
 * @default A lotta
 *
 * @param Quantity Text Size
 * @parent GrupoVentanas
 * @text Letra de cantidades
 * @type number
 * @min 1
 * @desc Tamaño de la letra de la cantidad de cada objeto.
 * @default 20
 *
 * @param GrupoColores
 * @text ════════ COLORES ════════
 * @desc Color de cada tipo de texto: número de color de la skin de ventana (como \C[n]).
 * @default
 *
 * @param Color: Normal
 * @parent GrupoColores
 * @text Color: texto normal
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para texto normal.
 * @default 0
 *
 * @param Color: System
 * @parent GrupoColores
 * @text Color: textos del sistema
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para textos del sistema.
 * @default 16
 *
 * @param Color: Crisis
 * @parent GrupoColores
 * @text Color: PV en peligro
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para PV en peligro.
 * @default 17
 *
 * @param Color: Death
 * @parent GrupoColores
 * @text Color: muerto
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para muerto.
 * @default 18
 *
 * @param Color: Gauge Back
 * @parent GrupoColores
 * @text Color: fondo de las barras
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para fondo de las barras.
 * @default 19
 *
 * @param Color: HP Gauge 1
 * @parent GrupoColores
 * @text Color: barra de PV (inicio)
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para barra de PV (inicio).
 * @default 20
 *
 * @param Color: HP Gauge 2
 * @parent GrupoColores
 * @text Color: barra de PV (final)
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para barra de PV (final).
 * @default 21
 *
 * @param Color: MP Gauge 1
 * @parent GrupoColores
 * @text Color: barra de PM (inicio)
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para barra de PM (inicio).
 * @default 22
 *
 * @param Color: MP Gauge 2
 * @parent GrupoColores
 * @text Color: barra de PM (final)
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para barra de PM (final).
 * @default 23
 *
 * @param Color: MP Cost
 * @parent GrupoColores
 * @text Color: coste de PM
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para coste de PM.
 * @default 23
 *
 * @param Color: Power Up
 * @parent GrupoColores
 * @text Color: parámetro que sube
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para parámetro que sube.
 * @default 24
 *
 * @param Color: Power Down
 * @parent GrupoColores
 * @text Color: parámetro que baja
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para parámetro que baja.
 * @default 25
 *
 * @param Color: TP Gauge 1
 * @parent GrupoColores
 * @text Color: barra de PT (inicio)
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para barra de PT (inicio).
 * @default 28
 *
 * @param Color: TP Gauge 2
 * @parent GrupoColores
 * @text Color: barra de PT (final)
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para barra de PT (final).
 * @default 29
 *
 * @param Color: TP Cost Color
 * @parent GrupoColores
 * @text Color: coste de PT
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color para coste de PT.
 * @default 29
 *
 * @param GrupoBatalla
 * @text ════════ BATALLA ════════
 * @desc La batalla por turnos de MV (SAOR DOMINA no la usa).
 * @default
 *
 * @param Scale Battlebacks
 * @parent GrupoBatalla
 * @text Escalar fondos de batalla
 * @type boolean
 * @on Sí
 * @off No
 * @desc Los fondos de batalla crecen hasta llenar la pantalla.
 * @default true
 *
 * @param Reposition Battlers
 * @parent GrupoBatalla
 * @text Recolocar combatientes
 * @type boolean
 * @on Sí
 * @off No
 * @desc Actores y enemigos se colocan según el tamaño de la pantalla.
 * @default true
 *
 * @param Animation Rate
 * @parent GrupoBatalla
 * @text Velocidad de animaciones
 * @type number
 * @min 1
 * @desc Fotogramas de juego por fotograma de animación (menos = más rápido).
 * @default 4
 *
 * @param Flash Target
 * @parent GrupoBatalla
 * @text Parpadeo del objetivo
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: el enemigo elegido parpadea. No: se ve blanco.
 * @default false
 *
 * @param Show Events Transition
 * @parent GrupoBatalla
 * @text Eventos en la transición
 * @type boolean
 * @on Sí
 * @off No
 * @desc Los eventos siguen visibles al pasar a la batalla.
 * @default true
 *
 * @param Show Events Snapshot
 * @parent GrupoBatalla
 * @text Eventos en el fondo
 * @type boolean
 * @on Sí
 * @off No
 * @desc Los eventos salen en la foto del mapa detrás de la batalla.
 * @default true
 *
 * @param GrupoImagen
 * @text ════════ IMAGEN ════════
 * @desc Suavizado (filtro lineal) o nítido (píxel exacto, para pixel art), por tipo de imagen.
 * @default
 *
 * @param PixelArt
 * @parent GrupoImagen
 * @text Todo nítido (pixel art)
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: todas las imágenes nítidas, sin mirar las opciones de abajo.
 * @default false
 *
 * @param SmoothWindows
 * @parent GrupoImagen
 * @text Suavizar: Ventanas
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: el texto y los dibujos de las ventanas se suavizan al escalar. No: nítidos (pixel art).
 * @default true
 *
 * @param SmoothAnimations
 * @parent GrupoImagen
 * @text Suavizar: Animaciones
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: las animaciones se suavizan al escalar. No: nítidos (pixel art).
 * @default true
 *
 * @param SmoothBattlebacks
 * @parent GrupoImagen
 * @text Suavizar: Fondos de batalla
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: los fondos de batalla se suavizan al escalar. No: nítidos (pixel art).
 * @default true
 *
 * @param SmoothEnemies
 * @parent GrupoImagen
 * @text Suavizar: Enemigos
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: las imágenes de enemigos se suavizan al escalar. No: nítidos (pixel art).
 * @default true
 *
 * @param SmoothCharacters
 * @parent GrupoImagen
 * @text Suavizar: Personajes
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: los personajes y eventos del mapa se suavizan al escalar. No: nítidos (pixel art).
 * @default true
 *
 * @param SmoothFaces
 * @parent GrupoImagen
 * @text Suavizar: Caras
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: las caras se suavizan al escalar. No: nítidos (pixel art).
 * @default true
 *
 * @param SmoothParallaxes
 * @parent GrupoImagen
 * @text Suavizar: Parallax
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: los parallax se suavizan al escalar. No: nítidos (pixel art).
 * @default true
 *
 * @param SmoothPictures
 * @parent GrupoImagen
 * @text Suavizar: Imágenes
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: las imágenes (Mostrar imagen) se suavizan al escalar. No: nítidos (pixel art).
 * @default true
 *
 * @param SmoothSvActors
 * @parent GrupoImagen
 * @text Suavizar: Actores de lado
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: los actores de batalla lateral se suavizan al escalar. No: nítidos (pixel art).
 * @default true
 *
 * @param SmoothSvEnemies
 * @parent GrupoImagen
 * @text Suavizar: Enemigos de lado
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: los enemigos de batalla lateral se suavizan al escalar. No: nítidos (pixel art).
 * @default true
 *
 * @param SmoothSystem
 * @parent GrupoImagen
 * @text Suavizar: Sistema
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: img/system (iconos, ventanas, globos…) se suavizan al escalar. No: nítidos (pixel art).
 * @default true
 *
 * @param SmoothTilesets
 * @parent GrupoImagen
 * @text Suavizar: Tilesets
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: los tilesets se suavizan al escalar. No: nítidos (pixel art).
 * @default true
 *
 * @param SmoothTitles
 * @parent GrupoImagen
 * @text Suavizar: Título
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: las imágenes del título se suavizan al escalar. No: nítidos (pixel art).
 * @default true
 *
 * @param GrupoRendimiento
 * @text ════════ RENDIMIENTO ════════
 * @desc Trabajo de dibujo que pasa a la tarjeta gráfica (solo con WebGL).
 * @default
 *
 * @param PerfProfile
 * @parent GrupoRendimiento
 * @text Perfil de rendimiento
 * @type select
 * @option Automático (según el equipo)
 * @value auto
 * @option Alto (escritorio)
 * @value high
 * @option Medio (hasta 4 GB)
 * @value mid
 * @option Bajo (1-2 GB, GPU pequeña)
 * @value low
 * @desc Cuánta memoria guarda el juego (imágenes, música, precarga) y qué efectos vienen encendidos. Automático lo decide el equipo.
 * @default auto
 *
 * @param SkipIdleWindowLayer
 * @parent GrupoRendimiento
 * @text Saltar la capa de ventanas vacía
 * @type boolean
 * @on Sí
 * @off No
 * @desc MV redibuja toda la pantalla para sus ventanas aunque ninguna se vea. Con Sí, ese paso se salta cuando no hay nada que mostrar.
 * @default true
 *
 * @param GpuEnemyHue
 * @parent GrupoRendimiento
 * @text Tinte de enemigos en la GPU
 * @type boolean
 * @on Sí
 * @off No
 * @desc El tinte (hue) de los enemigos es un filtro, no una copia recoloreada de la imagen.
 * @default true
 *
 * @param GpuAnimationHue
 * @parent GrupoRendimiento
 * @text Tinte de animaciones en la GPU
 * @type boolean
 * @on Sí
 * @off No
 * @desc El tinte (hue) de las animaciones es un filtro, no una copia recoloreada.
 * @default true
 *
 * @param GpuMenuBlur
 * @parent GrupoRendimiento
 * @text Fondo de menú desenfocado en la GPU
 * @type boolean
 * @on Sí
 * @off No
 * @desc La foto del mapa detrás de los menús se toma y se desenfoca en la tarjeta gráfica.
 * @default true
 *
 * @param MenuBlurStrength
 * @parent GpuMenuBlur
 * @text Intensidad del desenfoque
 * @type number
 * @decimals 2
 * @min 0
 * @max 20
 * @desc Cuánto se desenfoca el fondo de los menús.
 * @default 0.5
 *
 * @param CacheTextColors
 * @parent GrupoRendimiento
 * @text Colores de texto en caché
 * @type boolean
 * @on Sí
 * @off No
 * @desc Los colores de \C[n] se leen una vez por cada skin de ventana.
 * @default true
 *
 * @param ContainerFlush
 * @parent GrupoRendimiento
 * @text Vaciar contenedores
 * @type boolean
 * @on Sí
 * @off No
 * @desc Añade PIXI.Container#destroyAndRemoveChildren() para los plugins que lo usen.
 * @default true
 *
 * @param GrupoRaton
 * @text ════════ RATÓN Y TÁCTIL ════════
 * @desc Qué lecturas del ratón y la pantalla táctil cuentan. No: el juego no ve esa parte (como si no se tocara).
 * @default
 *
 * @param Press Check
 * @parent GrupoRaton
 * @text Pulsar
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: cuenta mantener pulsado (isPressed). No: se ignora.
 * @default true
 *
 * @param Trigger Check
 * @parent GrupoRaton
 * @text Tocar
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: cuenta un toque o clic (isTriggered). No: se ignora.
 * @default true
 *
 * @param Repeat Check
 * @parent GrupoRaton
 * @text Repetir
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: cuenta el toque mantenido que se repite (isRepeated). No: se ignora.
 * @default true
 *
 * @param Long Press Check
 * @parent GrupoRaton
 * @text Pulsación larga
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: cuenta la pulsación larga (isLongPressed). No: se ignora.
 * @default true
 *
 * @param Cancel Check
 * @parent GrupoRaton
 * @text Cancelar
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: cuenta el clic derecho o dos dedos: cancelar (isCancelled). No: se ignora.
 * @default true
 *
 * @param Move Check
 * @parent GrupoRaton
 * @text Mover
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: cuenta mover el ratón o el dedo (isMoved). No: se ignora.
 * @default true
 *
 * @param Release Check
 * @parent GrupoRaton
 * @text Soltar
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: cuenta soltar (isReleased). No: se ignora.
 * @default true
 *
 * @param Wheel Check
 * @parent GrupoRaton
 * @text Rueda
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: cuenta la rueda del ratón. No: se ignora.
 * @default true
 *
 * @param Map Move Check
 * @parent GrupoRaton
 * @text Moverse tocando el mapa
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: cuenta que el jugador camine hasta donde se toca el mapa. No: se ignora.
 * @default true
 *
 * @param GrupoPantalla
 * @text ════════ PANTALLA DE CONTROLES ════════
 * @desc Los textos de la pantalla (Opciones > Controles).
 * @default
 *
 * @param Título
 * @parent GrupoPantalla
 * @desc Nombre de la pantalla y de su entrada en Opciones.
 * @default Controles
 *
 * @param Segundos para pulsar
 * @parent GrupoPantalla
 * @type number
 * @min 2
 * @max 20
 * @desc Cuánto espera la tecla o el botón nuevo antes de dejarlo como estaba.
 * @default 5
 *
 * @help
 * =============================================================================
 * PERPLO_CORE
 * =============================================================================
 * La base de los plugins PERPLO y de un juego de acción en el mapa. Va el
 * PRIMERO de los plugins PERPLO y antes de SAOR DOMINA.
 *
 * Incluye lo que antes era PERPLO_CONTROLS (que ahora no hace nada y se puede
 * apagar):
 *
 * Opciones > Controles: dos pestañas, Teclado y Mando (Q y E pasan de una a
 * otra; se abre en la del dispositivo que estés usando). Cada acción con su
 * tecla o su botón, y al lado el dibujo del teclado o del mando con la tecla de
 * la acción elegida en dorado. Se elige una fila y se pulsa la tecla o el
 * botón nuevo (Esc o esperar lo deja como estaba). Si ya lo usa otra acción,
 * pregunta si se intercambian; nunca quedan dos acciones con la misma tecla.
 * «Restaurar» vuelve a lo de siempre en la pestaña que estés. Se guarda en
 * config.rpgsave.
 *
 * Reservadas (siempre funcionan, para no quedarse sin salida): Enter y Esc
 * (abren los menús), las flechas, el teclado numérico, F9, Control y Alt; en
 * el mando, la cruceta, el stick, Select y Start.
 *
 * El juego sabe si estás usando el teclado o el mando (lo último que tocaste)
 * y las teclas que enseñan la HUD y los menús son las de ese dispositivo
 * (Opciones > Interfaz > Iconos de botones: automático, teclado o mando).
 * También lleva la zona muerta del stick y la vibración del mando, y guarda
 * los ajustes de las Opciones de PERPLO_MENU_CORE.
 *
 * Los controles de siempre son los que dejan SAOR DOMINA y sus parámetros
 * (G atacar, H cubrirse, J aceptar, K volver atrás...).
 *
 * Sustituye a YEP_CoreEngine, YEP_LoadCustomFonts, YEP_SaveCore y
 * YEP_X_Autosave (con todas sus opciones, mismos nombres de parámetro), a
 * Rosedale_BitmapSmoothing y a Irina_PerformanceUpgrade, y
 * los amplía. Etiquetas en la nota de la base de datos:
 *   Objetos, armas, armaduras: <Price: x>  <Max Item: x>  <ATK: +x> (y HP,
 *     MP, DEF, MAT, MDF, AGI, LUK, con + o -)  <EXP: +x>
 *   Enemigos: <Gold: x>  <ATK: x> (y los demás, sin signo)  <EXP: x>
 *   Actores: <Max Level: x>  <Initial Level: x>
 *   Aprendizajes de una clase (su nota): <Learn at Level: x>
 * Comandos de plugin: GainGold x / LoseGold x.
 *
 * Del mapa (salido de SAOR DOMINA):
 *   Zoom del mapa        el mapa se ve más grande; la HUD y los menús no.
 *   PERPLO.Core          piezas para otros plugins, con
 *                        PERPLO.Core.require(nombre):
 *     world/mover        movimiento libre de la grilla, píxel a píxel, con
 *                        deslizamiento en las esquinas
 *     world/camera       cámara que sigue en píxeles enteros
 *     world/rooms        salas de pantalla fija y su barrido
 *     world/push         empujar: cuánto se lleva apoyado contra algo
 *     mv/zoom            el zoom del mapa
 *
 * Lo común de los plugins PERPLO (para quien haga uno nuevo; ver
 * docs/CONTRATOS.md del repositorio):
 *   PERPLO.Config        get, set, reset, onApply y addMigration (ajustes de
 *                        config.rpgsave que cambian de nombre, en orden)
 *   PERPLO.Events        on, off, emit: avisos entre plugins
 *                        (configChanged, configLoaded, deviceChanged,
 *                        sceneChanged, themeChanged, menuPage...)
 *   PERPLO.Diagnostics   warn, error, perf, list: avisos ordenados (en la
 *                        prueba de juego salen en la consola, una vez cada uno)
 *   PERPLO.provide / has / need / plugins   qué plugin hay, su versión y lo
 *                        que ofrece («menu.options.register»...)
 */

// ---- registry.js
var Imported = Imported || {};
Imported.PERPLO_CORE = '1.12.0';
var PERPLO = PERPLO || {};

// Module registry of PERPLO_CORE (the same scheme as SAOR DOMINA's): define() keeps the factory, require() builds the
// module the first time it is asked for. Other plugins take the reusable pieces with PERPLO.Core.require('world/mover').
(function () {
    'use strict';
    const factories = {}, modules = {}, loading = {};
    PERPLO.Core = {
        VERSION: '1.12.0',
        API_VERSION: 2, // (2: world/mover asks about a body in its shape and takes it round the corners, 1.12.0)
        define(name, deps, factory) {
            if (factories[name]) throw new Error('PERPLO_CORE: módulo definido dos veces: ' + name);
            factories[name] = { deps, factory };
        },
        require(name) {
            if (modules[name]) return modules[name];
            const f = factories[name];
            if (!f) throw new Error('PERPLO_CORE: no existe el módulo ' + name);
            if (loading[name]) throw new Error('PERPLO_CORE: dependencia circular en ' + name);
            loading[name] = true;
            modules[name] = f.factory.apply(null, f.deps.map(PERPLO.Core.require)) || {};
            delete loading[name];
            return modules[name];
        },
        modules: () => Object.keys(factories)
    };
})();

// ---- core/lru.js
// A cache that never grows past its budget (1.11.0). Entries keep the order they were last used in (a Map keeps the order of
// insertion: one used again goes to the end) and each has a weight (bytes, pixels, or 1 to count entries): weigh(value) is
// asked again every time the cache is trimmed, since some weights are only known later (a sound, once it has been decoded).
// Over the budget, the least recently used go first, except those keep(value) holds (in use right now: they stay, and the
// cache is over its budget until they are let go). onEvict(value, key) is told of each one that goes, to free what it holds.
// Pure (no MV): PERPLO_CORE keeps the decoded music in one; any plugin can make its own with PERPLO.Core.require('core/lru').
//   const cache = Lru.create({ budget: 64 * 1048576, weigh: sound => sound.bytes, keep: sound => sound.playing });
//   cache.get(key) → the value (now the most recently used) or undefined      cache.set(key, value) → value (and trims)
PERPLO.Core.define('core/lru', [], function () {
    function create(options) {
        const o = options || {}, map = new Map();
        const weigh = o.weigh || (() => 1), keep = o.keep || (() => false), onEvict = o.onEvict || (() => {});
        let budget = o.budget === undefined ? Infinity : Number(o.budget);
        const weight = () => { let total = 0; for (const v of map.values()) total += weigh(v) || 0; return total; };
        // Lets go of the least recently used until the cache fits its budget; gives what it weighs after.
        // (`spare`: the key just put in, which whoever put it is about to use: it is not the one to go)
        function trim(spare) {
            let total = weight();
            if (total <= budget) return total;
            for (const key of map.keys()) { // (a Map may lose entries while it is gone through)
                if (total <= budget) break;
                const value = map.get(key);
                if (key === spare || keep(value)) continue;
                map.delete(key);
                total -= weigh(value) || 0;
                onEvict(value, key);
            }
            return total;
        }
        return {
            get(key) {
                const value = map.get(key);
                if (value !== undefined) { map.delete(key); map.set(key, value); }
                return value;
            },
            set(key, value) { map.delete(key); map.set(key, value); trim(key); return value; },
            has: key => map.has(key),
            delete: key => map.delete(key),
            clear() { map.clear(); },
            trim: () => trim(),
            weight,
            size: () => map.size,
            keys: () => Array.from(map.keys()),
            budget: () => budget,
            setBudget(value) { budget = Number(value); return trim(); }
        };
    }
    return { create };
});

// ---- core/params.js
// The parameters of PERPLO_CORE as the user left them in the Plugin Manager, read once each (lineHeight, the colours
// and the like are asked for on every text drawn). An empty or unreadable value gives the default. The zoom reads
// its own parameter live (mv/zoom), so a test can change it while the game runs.
PERPLO.Core.define('core/params', [], function () {
    const raw = (typeof PluginManager !== 'undefined' && PluginManager.parameters('PERPLO_CORE')) || {};
    const given = name => raw[name] !== undefined && String(raw[name]).trim() !== '';
    // One answer kept per kind and name (with the default it was asked with: another default is another answer). Asked many
    // times a frame: nothing is made to look one up (1.11.0: the key was a text put together on every call).
    const kept = { b: new Map(), n: new Map(), s: new Map() };
    const once = (kind, name, def, read) => {
        const hit = kept[kind].get(name);
        if (hit !== undefined && hit.def === def) return hit.value;
        const value = read();
        kept[kind].set(name, { def, value });
        return value;
    };
    return {
        bool: (name, def) => once('b', name, def, () => (given(name) ? String(raw[name]).trim() === 'true' : def)),
        num: (name, def) => once('n', name, def, () => { const v = Number(raw[name]); return given(name) && Number.isFinite(v) ? v : def; }),
        str: (name, def) => once('s', name, def, () => (given(name) ? String(raw[name]) : def))
    };
});

// ---- core/perf.js
// The device's tier and what each tier may spend (1.11.0). A game made with the suite has to run on a phone with 1 GB of memory
// and a small graphics card as well as on a desktop: the same game, with less kept in memory and less drawn where there is less.
//   tier    'low'  2 GB of memory or less, or one or two cores
//           'mid'  up to 4 GB, or up to four cores, or a phone or tablet that does not say
//           'high' the rest (a desktop)
// The tier is fixed when the game starts: the parameter «Perfil de rendimiento» of PERPLO_CORE (auto, alto, medio, bajo), and
// with «auto» what the device says of itself (navigator.deviceMemory, hardwareConcurrency and its user agent).
// A tier is two tables. BUDGETS: how much may be kept (megapixels of pictures, megabytes of decoded music…). PREFERS: what an
// option nobody has chosen yet is on that tier (the player's own choice always wins: it is only the default that changes).
// Pure (no MV): the game gives navigator here; the tests give their own.
PERPLO.Core.define('core/perf', [], function () {
    const TIERS = ['low', 'mid', 'high'];
    const NAMES = { auto: 'auto', alto: 'high', high: 'high', medio: 'mid', mid: 'mid', bajo: 'low', low: 'low' };
    const BUDGETS = {
        // MV's image cache: megapixels of pictures kept after they are used (4 bytes each: 8 MP are 32 MB)
        imageCacheMP: { low: 8, mid: 16, high: 30 },
        // megapixels the preload may keep for ever (its pictures are reserved: never let go). Past it, the preload stops there.
        preloadMP: { low: 12, mid: 120, high: Infinity },
        // megabytes of decoded music and ambience kept to play again at once (a minute of stereo is 21 MB)
        audioCacheMB: { low: 40, mid: 128, high: 384 }
    };
    const PREFERS = {
        effects: { low: 'low', mid: 'high', high: 'high' },            // «Partículas y efectos» (the trails of what flies)
        worldLightQuality: { low: 'low', mid: 'high', high: 'high' },  // PERPLO WorldControl, «Calidad de las luces»
        crt: { low: 'off', mid: null, high: null }                     // PERPLO_CRT's filter: off on a small card (null: its own default)
    };

    // What the device says → its tier. env: {deviceMemory (GB), hardwareConcurrency, userAgent}; anything missing is not counted.
    function detect(env) {
        const e = env || {}, memory = Number(e.deviceMemory) || 0, cores = Number(e.hardwareConcurrency) || 0;
        const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(String(e.userAgent || ''));
        if ((memory && memory <= 2) || (cores && cores <= 2)) return 'low';
        if ((memory && memory <= 4) || (cores && cores <= 4) || mobile) return 'mid';
        return 'high';
    }
    // The tier the parameter asks for, or the device's with «auto» (or anything that is not a tier).
    function resolve(asked, env) {
        const name = NAMES[String(asked === undefined || asked === null ? 'auto' : asked).trim().toLowerCase()];
        return name && name !== 'auto' ? name : detect(env);
    }
    const budget = (tier, name) => { const row = BUDGETS[name]; return row ? row[TIERS.includes(tier) ? tier : 'high'] : undefined; };
    // The default of an option on that tier, or `otherwise` when the tier has nothing to say about it.
    function prefers(tier, key, otherwise) {
        const row = PREFERS[key], value = row ? row[TIERS.includes(tier) ? tier : 'high'] : null;
        return value === null || value === undefined ? otherwise : value;
    }
    return { TIERS, BUDGETS, PREFERS, detect, resolve, budget, prefers };
});

// ---- core/preload.js
// The preload (the screen before the title that loads images and sounds, so they never pop in later) as a data file:
// data/perplo/preload.json, written by PERPLO F7 > Precarga and read by mv/preload. Not in the Plugin Manager: RPG Maker
// rewrites js/plugins.js when it saves, and would undo what F7 wrote. Pure (no MV, no files): PERPLO F7 builds this
// same file in, so the game and the editor never disagree on what a folder's mode means.
//   none       nothing of the folder
//   important  what the database uses (only the folders in IMPORTANT have it)
//   all        every file of the folder (read by whoever calls resolve: the game with fs, F7 with its own files)
//   custom     the files named in «files»
// A folder that is not in «folders» is «none». Names have no extension; an image can carry a hue: ['Bat', 120].
PERPLO.Core.define('core/preload', [], function () {
    const FILE = 'data/perplo/preload.json';
    const MODES = ['none', 'important', 'all', 'custom'];
    const VERSION = 1;
    // the folders F7 shows, in this order (any other folder under img/ or audio/ can be added as well)
    const FOLDERS = [
        ['img/system', 'Sistema'], ['img/characters', 'Personajes'], ['img/faces', 'Caras'], ['img/pictures', 'Imágenes'],
        ['img/tilesets', 'Tilesets'], ['img/parallaxes', 'Fondos de mapa'], ['img/animations', 'Animaciones'],
        ['img/enemies', 'Enemigos'], ['img/sv_enemies', 'Enemigos (lateral)'], ['img/sv_actors', 'Personajes (lateral)'],
        ['img/battlebacks1', 'Fondos de batalla 1'], ['img/battlebacks2', 'Fondos de batalla 2'], ['img/titles1', 'Título 1'],
        ['img/titles2', 'Título 2'], ['img/saor_domina', 'SAOR DOMINA'], ['img/perplo', 'PERPLO'],
        ['audio/bgm', 'Música (BGM)'], ['audio/bgs', 'Ambiente (BGS)'], ['audio/me', 'Efectos musicales (ME)'], ['audio/se', 'Sonidos (SE)']
    ].map(([path, label]) => ({ path, label, kind: path.split('/')[0] }));
    const AUDIO = ['bgm', 'bgs', 'me', 'se'];

    const DEFAULTS = () => ({
        version: VERSION,
        enabled: true,
        screen: { background: '', text: 'Cargando... %1', done: 'Hecho', fade: true, fontSize: 28, gaugeBack: 'rgba(0, 0, 0, 0.4)', gaugeColor: 'rgba(0, 255, 0, 1)' },
        imageCacheMP: 10, // MV's image cache, in megapixels (MV: 10). Preloaded images are kept apart from it.
        cacheAudio: ['bgm', 'bgs', 'me'], // the kinds whose sounds stay decoded once played or preloaded
        folders: {}
    });

    // What the database uses, per folder: [name, hue] for images, [name, 0] for sounds; no repeats, no empty names.
    const unique = list => {
        const seen = new Set();
        return list.filter(([name, hue]) => name && !seen.has(name + '|' + hue) && seen.add(name + '|' + hue));
    };
    const rows = arr => (Array.isArray(arr) ? arr.filter(Boolean) : []);
    const named = (...names) => names.map(n => [n && typeof n === 'object' ? n.name : n, 0]);
    const vehicles = s => ['boat', 'ship', 'airship'].map(k => s[k]).filter(Boolean);
    const IMPORTANT = {
        'img/characters': db => named(...rows(db.actors).map(a => a.characterName), ...vehicles(db.system || {}).map(v => v.characterName)),
        'img/faces': db => named(...rows(db.actors).map(a => a.faceName)),
        'img/sv_actors': db => named(...rows(db.actors).map(a => a.battlerName)),
        'img/enemies': db => ((db.system || {}).optSideView ? [] : rows(db.enemies).map(e => [e.battlerName, e.battlerHue | 0])),
        'img/sv_enemies': db => ((db.system || {}).optSideView ? rows(db.enemies).map(e => [e.battlerName, e.battlerHue | 0]) : []),
        'img/animations': db => rows(db.animations).flatMap(a => [[a.animation1Name, a.animation1Hue | 0], [a.animation2Name, a.animation2Hue | 0]]),
        'img/tilesets': db => named(...rows(db.tilesets).flatMap(t => t.tilesetNames || [])),
        'img/titles1': db => named((db.system || {}).title1Name),
        'img/titles2': db => named((db.system || {}).title2Name),
        'audio/bgm': db => { const s = db.system || {}; return named(s.titleBgm, s.battleBgm, ...vehicles(s).map(v => v.bgm)); },
        'audio/me': db => { const s = db.system || {}; return named(s.victoryMe, s.defeatMe, s.gameoverMe); },
        'audio/se': db => named(...rows((db.system || {}).sounds))
    };
    const important = (folder, db) => (IMPORTANT[folder] ? unique(IMPORTANT[folder](db || {})) : []);
    const hasImportant = folder => !!IMPORTANT[folder];

    const isFolder = path => /^(img|audio)\/[^\\:*?"<>|]+$/.test(path) && !/\.\.|\/$/.test(path);
    const str = (v, def) => (typeof v === 'string' ? v : def);
    const num = (v, def, min, max) => (Number.isFinite(Number(v)) && String(v).trim() !== '' ? Math.min(max, Math.max(min, Number(v))) : def);
    const entry = (name, hue) => [String(name).trim(), num(hue, 0, -360, 360) | 0];
    const fileOf = f => (Array.isArray(f) ? entry(f[0], f[1]) : entry(f, 0));

    // Anything read from the file, made whole: unknown keys dropped, wrong values back to their default.
    function normalize(raw) {
        const r = raw && typeof raw === 'object' ? raw : {}, d = DEFAULTS(), s = r.screen || {};
        const out = {
            version: VERSION,
            enabled: r.enabled === undefined ? d.enabled : r.enabled !== false,
            screen: {
                background: str(s.background, d.screen.background).trim(), text: str(s.text, d.screen.text), done: str(s.done, d.screen.done),
                fade: s.fade === undefined ? d.screen.fade : s.fade !== false, fontSize: num(s.fontSize, d.screen.fontSize, 8, 96) | 0,
                gaugeBack: str(s.gaugeBack, d.screen.gaugeBack), gaugeColor: str(s.gaugeColor, d.screen.gaugeColor)
            },
            imageCacheMP: num(r.imageCacheMP, d.imageCacheMP, 1, 500),
            cacheAudio: Array.isArray(r.cacheAudio) ? AUDIO.filter(k => r.cacheAudio.includes(k)) : d.cacheAudio,
            folders: {}
        };
        Object.keys(r.folders || {}).filter(isFolder).sort().forEach(path => {
            const f = r.folders[path] || {}, mode = MODES.includes(f.mode) ? f.mode : 'none';
            if (mode === 'none' || (mode === 'important' && !hasImportant(path))) return;
            out.folders[path] = { mode, files: mode === 'custom' ? unique(rows(f.files).map(fileOf)) : [] };
        });
        return out;
    }

    // The list of one folder: [[name, hue]...]. listDir(folder) gives the names of its files without extension (only asked for «all»).
    function resolve(config, folder, db, listDir) {
        const f = config.folders[folder];
        if (!f) return [];
        if (f.mode === 'custom') return f.files.slice();
        if (f.mode === 'important') return important(folder, db);
        return unique((listDir ? listDir(folder) || [] : []).map(n => entry(n, 0)));
    }
    const all = (config, db, listDir) => Object.keys(config.folders).map(folder => ({ folder, files: resolve(config, folder, db, listDir) }));
    const loadingText = (config, percent) => config.screen.text.split('%1').join(Math.round(percent) + '%');

    // The parameters of SRD_PreloaderCore (as js/plugins.js keeps them), as this file: what F7 offers to bring over once.
    function fromSrd(params) {
        const p = params || {}, d = DEFAULTS(), mode = v => String(v || '').trim();
        const folder = (path, value) => {
            const v = mode(value), m = v.match(/^custom:\s*([\s\S]*)$/i);
            if (m) d.folders[path] = { mode: 'custom', files: m[1].split(',').map(s => s.trim()).filter(Boolean) };
            else if (MODES.includes(v.toLowerCase())) d.folders[path] = { mode: v.toLowerCase(), files: [] };
        };
        if (mode(p['Custom Background'])) d.screen.background = 'img/SumRndmDde/preload/' + mode(p['Custom Background']);
        if (p['Loading Text'] !== undefined) d.screen.text = String(p['Loading Text']);
        if (p['Complete Text'] !== undefined) d.screen.done = String(p['Complete Text']);
        if (p['Use Fade Transitions'] !== undefined) d.screen.fade = mode(p['Use Fade Transitions']) === 'true';
        if (p['Load Font Size'] !== undefined) d.screen.fontSize = p['Load Font Size'];
        if (p['Gauge Back Color'] !== undefined) d.screen.gaugeBack = String(p['Gauge Back Color']);
        if (p['Gauge Main Color'] !== undefined) d.screen.gaugeColor = String(p['Gauge Main Color']);
        if (p['Cache Audio'] !== undefined) d.cacheAudio = String(p['Cache Audio']).split(',').map(s => s.trim().toLowerCase());
        AUDIO.forEach(k => folder('audio/' + k, p['Preload ' + k.toUpperCase()]));
        ['System', 'Animations', 'Battlebacks1', 'Battlebacks2', 'Characters', 'Enemies', 'Faces', 'Parallaxes', 'Pictures', 'SV_Actors',
            'SV_Enemies', 'Tilesets', 'Titles1', 'Titles2'].forEach(k => folder('img/' + k.toLowerCase(), p['Preload ' + k]));
        let custom = [];
        try { custom = JSON.parse(p['Custom Preloads'] || '[]').map(s => (typeof s === 'string' ? JSON.parse(s) : s)); } catch (e) { custom = []; }
        custom.forEach(c => c && c['Preload Path'] && folder('img/' + String(c['Preload Path']).replace(/^\/+|\/+$/g, ''), c['Preload Images']));
        return normalize(d);
    }

    return { FILE, MODES, FOLDERS, VERSION, defaults: () => normalize(DEFAULTS()), normalize, important, hasImportant, resolve, all, loadingText, fromSrd };
});

// ---- world/camera.js
// Pure camera follow on one axis, in whole pixels: eases toward the target (steps shrink as it gets close), never
// overshoots, snaps on teleports. Whole-pixel steps keep the player and the map moving together without shaking.
PERPLO.Core.define('world/camera', [], function () {
  function follow(cam, target, rate, snapPx) {
    const d = target - cam;
    if (!d) return cam;
    if (rate >= 1 || Math.abs(d) > snapPx) return target;
    return cam + Math.sign(d) * Math.min(Math.abs(d), Math.max(1, Math.round(Math.abs(d) * rate)));
  }
  return { follow };
});

// ---- world/mover.js
// Pure move & slide for a collider anchored at the feet: a box or, with a `shape` (a capsule, an oval), the outline inside it. The box
// asked about carries the shape: whoever answers isSolid(box) tells by it what the body touches.
PERPLO.Core.define('world/mover', [], function () {
  const DIAGONAL = Math.SQRT1_2;

  // dir8 is the numpad direction (1..9, 5/0 = none). Returns px/tick velocity. Diagonals move a whole number of pixels
  // per axis (speed / √2 rounded, e.g. 3 -> 2): even steps look smooth in pixel art, where 2.12 px would alternate 2 and 3.
  function velocity(dir8, speed) {
    if (!dir8 || dir8 === 5) return { x: 0, y: 0 };
    const dx = (dir8 % 3 === 0) ? 1 : (dir8 % 3 === 1 ? -1 : 0);
    const dy = dir8 <= 3 ? 1 : (dir8 >= 7 ? -1 : 0);
    const s = dx && dy ? Math.max(1, Math.round(speed * DIAGONAL)) : speed;
    return { x: dx * s, y: dy * s };
  }

  const boxAt = (c, x, y) => {
    const b = { x: x + c.x, y: y + c.y, w: c.w, h: c.h };
    if (c.shape) b.shape = c.shape;
    return b;
  };

  // Advances one axis up to `delta` px, stopping flush against the first solid pixel. round: a body with a shape goes round a
  // corner it meets: the pixel it cannot take straight it takes with one aside (up to 45°), no faster for it (`side`: how far aside).
  function stepAxis(pos, delta, axis, collider, isSolid, round) {
    const sign = Math.sign(delta);
    const solid = (along, across) => isSolid(axis === 'x' ? boxAt(collider, pos.x + along, pos.y + across) : boxAt(collider, pos.x + across, pos.y + along));
    let moved = 0, side = 0;
    let remaining = Math.abs(delta);
    while (remaining > 0) {
      const inc = Math.min(1, remaining) * sign;
      let cost = Math.abs(inc);
      if (solid(moved + inc, side)) {
        const aside = !round ? 0 : !solid(moved + inc, side - cost) ? -cost : !solid(moved + inc, side + cost) ? cost : 0;
        if (!aside) return { moved, side, blocked: true };
        side += aside;
        cost *= Math.SQRT2;
      }
      moved += inc;
      remaining -= cost;
    }
    return { moved, side, blocked: false };
  }

  // Corner assist: when a cardinal move is blocked, look for a gap within `tolerance`
  // px on the perpendicular axis and nudge toward it. The gap has to be as wide as its whole box, whatever its shape: a round body
  // gets a pixel farther on against anything round or near its middle, and would be taken round what it walks straight into.
  function cornerNudge(pos, v, collider, isSolid, tolerance, speed) {
    const whole = collider.shape ? { x: collider.x, y: collider.y, w: collider.w, h: collider.h } : collider;
    const along = v.x ? 'x' : 'y';
    const sign = Math.sign(v.x || v.y);
    for (let k = 1; k <= tolerance; k++) {
      for (const side of [-1, 1]) {
        const px = along === 'y' ? pos.x + side * k : pos.x;
        const py = along === 'x' ? pos.y + side * k : pos.y;
        if (isSolid(boxAt(collider, px, py))) continue;
        const ax = along === 'x' ? px + sign : px;
        const ay = along === 'y' ? py + sign : py;
        if (!isSolid(boxAt(whole, ax, ay))) {
          const nudge = Math.min(speed, k) * side;
          const nx = along === 'y' ? pos.x + nudge : pos.x;
          const ny = along === 'x' ? pos.y + nudge : pos.y;
          if (!isSolid(boxAt(collider, nx, ny))) return { x: nx, y: ny };
        }
      }
    }
    return null;
  }

  function move(pos, v, collider, isSolid, options) {
    const tolerance = (options && options.cornerSlide) || 0;
    const round = !!collider.shape && collider.shape !== 'rect';
    const rx = stepAxis(pos, v.x, 'x', collider, isSolid, round);
    let x = pos.x + rx.moved, y = pos.y + rx.side;
    // (going round a corner on one axis is enough: the other would undo it; what it went aside his way counts as walked)
    const down = rx.side * v.y > 0 ? Math.sign(v.y) * Math.max(0, Math.abs(v.y) - Math.abs(rx.side)) : v.y;
    const ry = stepAxis({ x, y }, down, 'y', collider, isSolid, round && !rx.side);
    x += ry.side; y += ry.moved;
    const cardinal = (v.x === 0) !== (v.y === 0);
    if (cardinal && (rx.blocked || ry.blocked) && tolerance > 0) {
      const n = cornerNudge({ x, y }, v, collider, isSolid, tolerance, Math.abs(v.x || v.y) - Math.abs(rx.side + ry.side));
      if (n) { x = n.x; y = n.y; }
    }
    return { x, y, blockedX: rx.blocked, blockedY: ry.blocked, moved: x !== pos.x || y !== pos.y };
  }

  return { velocity, move, boxAt };
});

// ---- world/push.js
// Pure rule of "leaning on something": how long the player has been pressing against a wall or a crate that will not move.
// Pushing starts after a few ticks of pressing without moving, and stops as soon as he moves, lets go or turns.
PERPLO.Core.define('world/push', [], function () {
  const none = { facing: null, ticks: 0, pushing: false };

  function next(state, input, delay) {
    if (!input || !input.facing || !input.blocked || input.moved) return none;
    const ticks = (state && state.facing === input.facing ? state.ticks : 0) + 1;
    return { facing: input.facing, ticks, pushing: ticks >= Math.max(1, delay) };
  }

  return { next, none };
});

// ---- world/rooms.js
// Pure maths and text parsing for the room system (fixed screens and sweep transitions).
// No MV globals here, so every rule can be tested: room grid, camera clamping, easing and the tags written by the user.
PERPLO.Core.define('world/rooms', [], function () {
  const CODE = { down: 2, left: 4, right: 6, up: 8 };
  const WORD = {
    down: 'down', abajo: 'down', 2: 'down',
    left: 'left', izquierda: 'left', 4: 'left',
    right: 'right', derecha: 'right', 6: 'right',
    up: 'up', arriba: 'up', 8: 'up'
  };
  // Every spelling the old SAOR_DOMINA_SCROLL accepted, plus the Spanish one used in the rest of SAOR.
  const TAG = /<(?:SaorSweep|SaorBarrido|SAOR[_ ]?Sweep|SaorScroll|Barrido|SAOR[_ ]?Sala)\s*:\s*([a-zA-Z0-9]+)\s*>/i;

  const sweepOf = value => WORD[String(value === undefined || value === null ? '' : value).toLowerCase().trim()] || null;
  const codeOf = value => CODE[sweepOf(value)] || 0; // 0 = keep the direction the player already faces
  const sweepTag = text => { const m = TAG.exec(String(text || '')); return m ? sweepOf(m[1]) : null; };

  // <RoomSize: 17, 13>, or <RoomWidth: 17> and <RoomHeight: 13>; falls back to the plugin parameters.
  function size(meta, wide, high) {
    const m = meta || {}, pair = String(m.RoomSize || m.Salas || '').split(',');
    const pick = (own, part, fallback) => {
      const n = Number(own !== undefined && own !== true ? own : part);
      return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
    };
    return { width: pick(m.RoomWidth, pair[0], wide), height: pick(m.RoomHeight, pair[1], high) };
  }

  const col = (x, width) => Math.floor(x / width);
  const row = (y, height) => Math.floor(y / height);
  const sameRoom = (a, b, size) => col(a.x, size.width) === col(b.x, size.width) && row(a.y, size.height) === row(b.y, size.height);
  const adjacent = (from, to) => Math.abs(from.col - to.col) + Math.abs(from.row - to.row) === 1;

  const clamp = (value, max) => Math.max(0, Math.min(value, Math.max(0, max)));
  // Camera centred on the tile, clamped to the map like MV. A sweep keeps the other axis where it was,
  // so a horizontal sweep does not slide up or down at the same time.
  function camera(tile, sweep, screen, map, from) {
    const cx = clamp(tile.x - Math.floor(screen.width / 2), map.width - screen.width);
    const cy = clamp(tile.y - Math.floor(screen.height / 2), map.height - screen.height);
    if ((sweep === 'up' || sweep === 'down') && from) return { x: clamp(from.x, map.width - screen.width), y: cy };
    if ((sweep === 'left' || sweep === 'right') && from) return { x: cx, y: clamp(from.y, map.height - screen.height) };
    return { x: cx, y: cy };
  }

  // Where the player lands when walking into the next room: just inside its edge, keeping the other axis.
  function doorway(tile, sweep, size) {
    const c = col(tile.x, size.width), r = row(tile.y, size.height);
    if (sweep === 'right') return { x: (c + 1) * size.width, y: tile.y };
    if (sweep === 'left') return { x: c * size.width - 1, y: tile.y };
    if (sweep === 'down') return { x: tile.x, y: (r + 1) * size.height };
    if (sweep === 'up') return { x: tile.x, y: r * size.height - 1 };
    return { x: tile.x, y: tile.y };
  }

  const ease = (t, style) => {
    const u = Math.max(0, Math.min(1, t));
    return style === 'linear' ? u : u * u * (3 - 2 * u); // smoothstep
  };
  const mix = (from, to, t) => from + (to - from) * t;

  // SAOR_SCROLL transfer [map] x y [dir] [sweep] [ticks]: the map is optional and may be an id or a name.
  function transferArgs(args) {
    let a = (args || []).map(v => (v === undefined || v === null ? '' : String(v)));
    const numeric = v => v !== '' && Number.isFinite(Number(v));
    // «mapa 25 x y ...» says without a doubt which one is the map; the rest keeps the old plugin's guesswork.
    const named = /^(mapa|map|en)$/i.test(a[0]);
    if (named) a = a.slice(1);
    let lead = 0;
    while (numeric(a[lead])) lead++;
    // A name is always a map. Four numbers in a row can only be map, x, y and direction.
    const withMap = named || !numeric(a[0]) || lead >= 4;
    const i = withMap ? 1 : 0;
    return {
      map: withMap ? a[0] : null,
      x: Number(a[i]), y: Number(a[i + 1]),
      dir: a[i + 2] || '', sweep: a[i + 3] || '',
      ticks: numeric(a[i + 4]) ? Number(a[i + 4]) : null
    };
  }

  return { CODE, sweepOf, codeOf, sweepTag, size, col, row, sameRoom, adjacent, camera, doorway, ease, mix, clamp, transferArgs };
});

// ---- mv/battle.js
// The battle screen (MV's turn battles, which SAOR DOMINA does not use): what YEP_CoreEngine changed there, kept so a
// project that relied on it looks the same. Not tested in battle. Parameter names as YEP_CoreEngine had them.
PERPLO.Core.define('mv/battle', ['core/params'], function (P) {
    const wrap = (owner, method, make) => { owner[method] = make(owner[method]); };

    Sprite_Animation.prototype.setupRate = function () { this._rate = P.num('Animation Rate', 4); };
    // «Parpadeo del objetivo» off: an enemy being chosen is drawn white, without blinking
    if (!P.bool('Flash Target', false)) {
        wrap(Sprite_Battler.prototype, 'updateSelectionEffect', prev => function () {
            if (this._battler && this._battler.isActor()) return prev.apply(this, arguments);
            if (this._battler && this._battler.isSelected()) this.startEffect('whiten');
        });
    }
    // «Recolocar combatientes»: placed for a screen bigger than 816 × 624
    if (P.bool('Reposition Battlers', true)) {
        wrap(Sprite_Actor.prototype, 'setActorHome', prev => function () {
            prev.apply(this, arguments);
            this._homeX += Graphics.boxWidth - 816;
            this._homeY += Graphics.boxHeight - 624;
        });
        wrap(Sprite_Enemy.prototype, 'setBattler', prev => function (battler) {
            prev.apply(this, arguments);
            if (!battler._alteredScreenY) { this._homeY += Math.floor((Graphics.boxHeight - 624) / 2); battler._screenY = this._homeY; battler._alteredScreenY = true; }
            if (!$gameSystem.isSideView() && !battler._alteredScreenX) { this._homeX += (Graphics.boxWidth - 816) / 2; battler._screenX = this._homeX; battler._alteredScreenX = true; }
        });
    }
    Sprite_Actor.prototype.retreat = function () { this.startMove(1200, 0, 120); };

    // «Escalar fondos de batalla»: each backdrop grows to the screen, centred (at the bottom in side view)
    function Sprite_Battleback() { this.initialize.apply(this, arguments); }
    Sprite_Battleback.prototype = Object.create(Sprite.prototype);
    Sprite_Battleback.prototype.constructor = Sprite_Battleback;
    Sprite_Battleback.prototype.initialize = function (name, type) {
        Sprite.prototype.initialize.call(this);
        if (!name) { this.bitmap = new Bitmap(Graphics.boxWidth, Graphics.boxHeight); return; }
        this.bitmap = type === 1 ? ImageManager.loadBattleback1(name) : ImageManager.loadBattleback2(name);
        this.scaleSprite();
    };
    Sprite_Battleback.prototype.scaleSprite = function (tries) {
        if (this.bitmap.width <= 0) { // every 5 ms while it loads, 10 s at most
            if ((tries || 0) < 2000 && !(this.bitmap.isError && this.bitmap.isError())) setTimeout(() => this.scaleSprite((tries || 0) + 1), 5);
            return;
        }
        if (this.bitmap.width < Graphics.boxWidth) this.scale.x = Graphics.boxWidth / this.bitmap.width;
        if (this.bitmap.height < Graphics.boxHeight) this.scale.y = Graphics.boxHeight / this.bitmap.height;
        this.anchor.x = 0.5; this.x = Graphics.boxWidth / 2;
        if ($gameSystem.isSideView()) { this.anchor.y = 1; this.y = Graphics.boxHeight; } else { this.anchor.y = 0.5; this.y = Graphics.boxHeight / 2; }
    };
    window.Sprite_Battleback = Sprite_Battleback;
    if (P.bool('Scale Battlebacks', true)) {
        Spriteset_Battle.prototype.createBattleback = function () {
            this._back1Sprite = new Sprite_Battleback(this.battleback1Name(), 1);
            this._back2Sprite = new Sprite_Battleback(this.battleback2Name(), 2);
            this._battleField.addChild(this._back1Sprite);
            this._battleField.addChild(this._back2Sprite);
        };
        Spriteset_Battle.prototype.updateBattleback = function () {};
    }

    // the enemies start every battle healed; escaping does what it says (sound, battle states off) and gets easier
    wrap(BattleManager, 'displayStartMessages', prev => function () { prev.apply(this, arguments); $gameTroop.members().forEach(e => e.recoverAll()); });
    BattleManager.processEscape = function () {
        $gameParty.performEscape();
        SoundManager.playEscape();
        const success = this._preemptive ? true : Math.random() < this._escapeRatio;
        if (success) {
            $gameParty.removeBattleStates();
            this.displayEscapeSuccessMessage();
            this._escaped = true;
            this.processAbort();
        } else {
            this.displayEscapeFailureMessage();
            this._escapeRatio += 0.1;
            $gameParty.clearActions();
            this.startTurn();
        }
        return success;
    };

    // the battle status window shares its width between name and states, and its gauges grow with it
    Window_BattleStatus.prototype.gaugeAreaWidth = function () { return this.width / 2 + this.standardPadding(); };
    Window_BattleStatus.prototype.drawBasicArea = function (rect, actor) {
        const nameLength = this.textWidth('0') * 16 + 6, iconWidth = Math.max(rect.width - nameLength, 64), nameWidth = rect.width - iconWidth;
        this.drawActorName(actor, rect.x + 0, rect.y, nameWidth);
        this.drawActorIcons(actor, rect.x + nameWidth, rect.y, iconWidth);
    };
    Window_BattleStatus.prototype.drawGaugeAreaWithTp = function (rect, actor) {
        const total = this.gaugeAreaWidth() - 30, hpW = Math.floor(total * 108 / 300), otW = Math.floor(total * 96 / 300);
        this.drawActorHp(actor, rect.x, rect.y, hpW);
        this.drawActorMp(actor, rect.x + hpW + 15, rect.y, otW);
        this.drawActorTp(actor, rect.x + hpW + otW + 30, rect.y, otW);
    };
    Window_BattleStatus.prototype.drawGaugeAreaWithoutTp = function (rect, actor) {
        const total = this.gaugeAreaWidth() - 15, hpW = Math.floor(total * 201 / 315), otW = Math.floor(total * 114 / 315);
        this.drawActorHp(actor, rect.x, rect.y, hpW);
        this.drawActorMp(actor, rect.x + hpW + 15, rect.y, otW);
    };
    // an animation on the whole screen plays once for every target at the same time
    Window_BattleLog.prototype.showNormalAnimation = function (targets, animationId, mirror) {
        const animation = $dataAnimations[animationId];
        if (!animation) return;
        let delay = animation.position === 3 ? 0 : this.animationBaseDelay();
        const next = animation.position === 3 ? 0 : this.animationNextDelay();
        targets.forEach(t => { t.startAnimation(animationId, mirror, delay); delay += next; });
    };
    return {};
});

// ---- mv/compat.js
// TEMPORARY, while YEP plugins remain in the project (remove it with the last one): they ask whether YEP_CoreEngine is
// there and read a few of its values. PERPLO_CORE answers for it with its own parameters, so they draw as before.
// No YEP code here: only the names they look up.
PERPLO.Core.define('mv/compat', ['core/params', 'mv/windows'], function (P, Win) {
    Imported.YEP_CoreEngine = true;
    const Y = window.Yanfly = window.Yanfly || {};
    Y.Param = Y.Param || {};
    Y.Util = Y.Util || {};
    Y.Icon = Y.Icon || {};
    Object.assign(Y.Param, {
        ColorNormal: P.num('Color: Normal', 0), ColorSystem: P.num('Color: System', 16), GoldFontSize: P.num('Gold Font Size', 20),
        ItemQuantitySize: P.num('Quantity Text Size', 20), MaxItem: P.num('Default Max', 99), MaxLevel: P.num('Max Level', 99),
        LineHeight: P.num('Line Height', 36), FontSize: P.num('Font Size', 28), DigitGroup: P.bool('Digit Grouping', true)
    });
    Y.Icon.Gold = P.num('Gold Icon', 313);
    // the autosave notice's own code («MsgGradientCode») reads its two colours here
    Y.Param.AutosaveMsgColor1 = P.str('MsgGradient1', 'rgba(0, 0, 0, 0)');
    Y.Param.AutosaveMsgColor2 = P.str('MsgGradient2', 'rgba(0, 0, 0, 0.6)');
    Y.Util.toGroup = Win.group;
    Y.Util.displayError = function (e, code, message) { console.error((message || 'ERROR') + ': ' + (e && e.message) + (code ? '\n' + code : '')); };
    return {};
});

// ---- mv/fonts.js
// Fonts of the project's fonts/ folder, without installing them: «Archivos de fuente» and «Familias», in the same order
// (same parameter names as YEP_LoadCustomFonts, so a project that had it keeps its lists). The game waits at the start
// until they are loaded, so the first texts already use them (at most «Espera de las fuentes» ms). A file that is
// missing or broken is said once (PERPLO.Diagnostics, and in test play the console) instead of failing in silence.
PERPLO.Core.define('mv/fonts', ['core/params'], function (P) {
    const split = text => String(text || '').split(',').map(s => s.trim()).filter(Boolean);
    // «cayetano» -> «cayetano.ttf»; a name with its extension stays as it is
    const fileOf = name => (/\.[a-z0-9]+$/i.test(name) ? name : name + '.ttf');
    const say = text => {
        if (window.PERPLO && PERPLO.Diagnostics) PERPLO.Diagnostics.warn('FUENTES', text);
        else console.warn('[PERPLO_CORE] ' + text);
    };

    function pairs(files, families) {
        const f = split(files), n = split(families);
        if (f.length !== n.length) {
            say('«Archivos de fuente» tiene ' + f.length + ' y «Familias» ' + n.length + ': se cargan solo las ' + Math.min(f.length, n.length) + ' primeras parejas.');
        }
        return f.slice(0, n.length).map((file, i) => ({ file: fileOf(file), family: n[i] }));
    }

    const list = pairs(P.str('Font Filenames', ''), P.str('Font Families', ''));
    const pending = new Set();
    let started = 0;
    list.forEach(({ file, family }) => {
        const url = 'fonts/' + encodeURI(file); // a subfolder keeps its «/»
        if (typeof FontFace === 'undefined' || !document.fonts) return Graphics.loadFont(family, url); // MV's own way
        const face = new FontFace(family, 'url("' + url + '")');
        pending.add(face);
        document.fonts.add(face);
        face.load().then(() => pending.delete(face), () => { pending.delete(face); say('No se pudo cargar la fuente «' + family + '» (fonts/' + file + '): ¿existe el archivo?'); });
    });

    // the start waits for them, as it does for GameFont
    const isReady = Scene_Boot.prototype.isReady;
    Scene_Boot.prototype.isReady = function () {
        if (pending.size) {
            if (!started) started = Date.now();
            if (Date.now() - started < P.num('Font Load Wait', 10000)) return false;
            say('Las fuentes ' + [...pending].map(f => '«' + f.family + '»').join(', ') + ' no cargaron a tiempo: el juego empieza sin esperarlas.');
            pending.clear();
        }
        return isReady.apply(this, arguments);
    };
    return { pairs, fileOf, families: () => list.map(x => x.family), pending: () => pending.size };
});

// ---- mv/images.js
// How each kind of image is scaled: smooth (MV's linear filter) or sharp (nearest pixel, for pixel art). One switch
// per kind of image, plus «Todo nítido», which makes every kind sharp. The hue argument of each loader is passed on
// untouched (09-10-2026: the plugin used before dropped it, so pictures, enemies and animations lost their tint
// without WebGL).
PERPLO.Core.define('mv/images', ['core/params'], function (P) {
    // loader -> parameter
    const KINDS = {
        loadAnimation: 'SmoothAnimations', loadBattleback1: 'SmoothBattlebacks', loadBattleback2: 'SmoothBattlebacks',
        loadEnemy: 'SmoothEnemies', loadCharacter: 'SmoothCharacters', loadFace: 'SmoothFaces', loadParallax: 'SmoothParallaxes',
        loadPicture: 'SmoothPictures', loadSvActor: 'SmoothSvActors', loadSvEnemy: 'SmoothSvEnemies', loadSystem: 'SmoothSystem',
        loadTileset: 'SmoothTilesets', loadTitle1: 'SmoothTitles', loadTitle2: 'SmoothTitles'
    };
    const smooth = param => !P.bool('PixelArt', false) && P.bool(param, true);

    Object.keys(KINDS).forEach(method => {
        const prev = ImageManager[method];
        ImageManager[method] = function () {
            const bitmap = prev.apply(this, arguments);
            if (bitmap) bitmap.smooth = smooth(KINDS[method]);
            return bitmap;
        };
    });
    const createContents = Window_Base.prototype.createContents;
    Window_Base.prototype.createContents = function () {
        createContents.apply(this, arguments);
        if (this.contents) this.contents.smooth = smooth('SmoothWindows');
    };
    return { smooth, KINDS };
});

// ---- mv/limits.js
// Limits and rules of the game: gold, items per kind, levels and parameters, the database notetags that set them,
// GainGold / LoseGold, and a few corrections to MV (a mistake in a script command shows in the console instead of
// stopping the game; the same sound is not played twice in one frame; a forced move route is not cut off by another...).
// Parameter names as YEP_CoreEngine had them, so a project that used it keeps its values.
PERPLO.Core.define('mv/limits', ['core/params'], function (P) {
    const wrap = (owner, method, make) => { owner[method] = make(owner[method]); };
    const report = (e, code, where) => {
        console.error('[PERPLO_CORE] ' + where + ': ' + (e && e.message) + (code ? '\n' + code : ''));
        if (PERPLO.Diagnostics) PERPLO.Diagnostics.error('SCRIPT', where + ': ' + (e && e.message), { code });
    };

    // ---- notetags, read once when the database is loaded
    const STAT = { HP: 0, MAXHP: 0, 'MAX HP': 0, MP: 1, MAXMP: 1, 'MAX MP': 1, SP: 1, MAXSP: 1, 'MAX SP': 1, ATK: 2, STR: 2, DEF: 3,
        MAT: 4, INT: 4, SPI: 4, MDF: 5, RES: 5, AGI: 6, SPD: 6, LUK: 7 };
    const lines = o => String(o.note || '').split(/[\r\n]+/);
    function items(list) {
        list.forEach(o => {
            if (!o) return;
            o.maxItem = P.num('Default Max', 99);
            lines(o).forEach(l => {
                let m;
                if ((m = /<PRICE:[ ](\d+)>/i.exec(l))) o.price = parseInt(m[1]);
                else if ((m = /<MAX ITEM:[ ](\d+)>/i.exec(l))) o.maxItem = Math.max(1, parseInt(m[1]));
                else if ((m = /<(.*):[ ]([+-]\d+)>/i.exec(l))) {
                    const k = m[1].toUpperCase();
                    if (k in STAT && o.params) o.params[STAT[k]] = parseInt(m[2]);
                    else if (k === 'EXP' || k === 'XP') o.exp = parseInt(m[2]);
                }
            });
        });
    }
    function enemies(list) {
        list.forEach(o => {
            if (!o) return;
            lines(o).forEach(l => {
                let m;
                if ((m = /<GOLD:[ ](\d+)>/i.exec(l))) o.gold = parseInt(m[1]);
                else if ((m = /<(.*):[ ](\d+)>/i.exec(l))) {
                    const k = m[1].toUpperCase();
                    if (k in STAT) o.params[STAT[k]] = parseInt(m[2]);
                    else if (k === 'EXP' || k === 'XP') o.exp = parseInt(m[2]);
                }
            });
        });
    }
    function actors(list) {
        list.forEach(o => {
            if (!o) return;
            o.maxLevel = P.num('Max Level', 99);
            lines(o).forEach(l => {
                let m;
                if ((m = /<MAX LEVEL:[ ](\d+)>/i.exec(l))) o.maxLevel = Math.max(1, parseInt(m[1]));
                else if ((m = /<INITIAL LEVEL:[ ](\d+)>/i.exec(l))) o.initialLevel = Math.max(1, parseInt(m[1]));
            });
        });
    }
    function classes(list) {
        list.forEach(o => {
            if (!o) return;
            o.learnings.forEach(learning => {
                const m = /<(?:LEARN LEVEL|LEARN AT LEVEL):[ ](\d+)>/i.exec(learning.note || '');
                if (m) learning.level = Math.max(1, parseInt(m[1]));
            });
        });
    }
    let read = false;
    wrap(DataManager, 'isDatabaseLoaded', prev => function () {
        if (!prev.apply(this, arguments)) return false;
        if (!read) {
            read = true;
            [$dataItems, $dataWeapons, $dataArmors].forEach(items);
            enemies($dataEnemies); actors($dataActors); classes($dataClasses);
        }
        return true;
    });

    // ---- limits
    Game_Party.prototype.maxGold = function () { return P.num('Gold Max', 99999999); };
    // an item made while playing (not read with the database) has the default maximum
    Game_Party.prototype.maxItems = function (item) { return item ? (item.maxItem || P.num('Default Max', 99)) : 1; };
    Game_BattlerBase.prototype.paramMax = function (id) {
        return id === 0 ? P.num('Enemy MaxHP', 999999) : id === 1 ? P.num('Enemy MaxMP', 9999) : P.num('Enemy Parameter', 999);
    };
    Game_Actor.prototype.paramMax = function (id) {
        return id === 0 ? P.num('Actor MaxHP', 9999) : id === 1 ? P.num('Actor MaxMP', 9999) : P.num('Actor Parameter', 999);
    };
    wrap(Game_Actor.prototype, 'isMaxLevel', prev => function () { return this.maxLevel() === 0 ? false : prev.apply(this, arguments); });
    // above level 99 the class's curve goes on in a straight line
    wrap(Game_Actor.prototype, 'paramBase', prev => function (id) {
        if (this._level <= 99) return prev.apply(this, arguments);
        const p = this.currentClass().params[id];
        return p[99] + (p[99] - p[98]) * (this._level - 99);
    });

    // ---- HP, MP and TP on the map: a full refresh (death, equipment that no longer fits...) only where it is asked for;
    // otherwise only the basic one (resisted states, values within their limits). Nothing at all if the value is the same.
    const baseRefresh = Game_BattlerBase.prototype.refresh;
    const full = kind => $gameParty.inBattle() || P.bool('Refresh Update ' + kind, kind !== 'TP');
    [['setHp', '_hp', 'HP'], ['setMp', '_mp', 'MP'], ['setTp', '_tp', 'TP']].forEach(([m, field, kind]) => {
        Game_BattlerBase.prototype[m] = function (v) {
            if (this[field] === v) return;
            this[field] = v;
            if (full(kind)) this.refresh(); else baseRefresh.call(this);
        };
    });
    // The end of a turn always counts (also a forced one): regenerate, count down states and buffs, remove the timed ones.
    Game_Battler.prototype.onTurnEnd = function () {
        this.clearResult();
        this.regenerateAll();
        this.updateStateTurns();
        this.updateBuffTurns();
        this.removeStatesAuto(2);
    };

    // ---- plugin commands GainGold 500 / LoseGold 500 (more than the 9,999,999 of the event command)
    wrap(Game_Interpreter.prototype, 'pluginCommand', prev => function (command, args) {
        prev.apply(this, arguments);
        const n = parseInt(args && args[0]);
        if (!Number.isFinite(n)) return;
        if (command === 'GainGold') $gameParty.gainGold(n);
        else if (command === 'LoseGold') $gameParty.loseGold(n);
    });

    // ---- scripts that fail: shown in the console, the game goes on
    wrap(Game_Interpreter.prototype, 'command111', prev => function () {
        if (this._params[0] !== 12) return prev.apply(this, arguments);
        let result = false;
        try { result = !!eval(this._params[1]); } catch (e) { report(e, this._params[1], 'Condición (script)'); }
        this._branch[this._indent] = result;
        if (this._branch[this._indent] === false) this.skipBranch();
        return true;
    });
    wrap(Game_Interpreter.prototype, 'command122', prev => function () {
        if (this._params[3] !== 4) return prev.apply(this, arguments);
        let value = 0;
        try { value = eval(this._params[4]); } catch (e) { report(e, this._params[4], 'Variable (script)'); }
        for (let i = this._params[0]; i <= this._params[1]; i++) this.operateVariable(i, this._params[2], value);
        return true;
    });
    Game_Interpreter.prototype.command355 = function () {
        let script = this.currentCommand().parameters[0] + '\n';
        while (this.nextEventCode() === 655) { this._index++; script += this.currentCommand().parameters[0] + '\n'; }
        try { eval(script); } catch (e) { report(e, script, 'Script'); }
        return true;
    };
    wrap(Game_Character.prototype, 'processMoveCommand', prev => function (command) {
        if (command.code !== Game_Character.ROUTE_SCRIPT) return prev.apply(this, arguments);
        const gc = Game_Character, params = command.parameters; // the names a route script can use, as in MV
        try { eval(params[0]); } catch (e) { report(e, params[0], 'Ruta de movimiento (script)'); }
    });
    // MV's own formula, saying what went wrong instead of giving 0 in silence (a, b and v are the formula's names)
    Game_Action.prototype.evalDamageFormula = function (target) {
        const item = this.item();
        try {
            const a = this.subject(), b = target, v = $gameVariables._data, sign = [3, 4].contains(item.damage.type) ? -1 : 1; // eslint-disable-line no-unused-vars
            const value = Math.max(eval(item.damage.formula), 0) * sign;
            return isNaN(value) ? 0 : value;
        } catch (e) { report(e, item.damage.formula, 'Fórmula de daño'); return 0; }
    };

    // ---- a move route given while a forced one runs waits for it (it is what comes back when the forced one ends)
    Game_Character.prototype.queueMoveRoute = function (route) { this._originalMoveRoute = route; this._originalMoveRouteIndex = 0; };
    wrap(Game_Character.prototype, 'setMoveRoute', prev => function (route) {
        return this._moveRouteForcing ? this.queueMoveRoute(route) : prev.apply(this, arguments);
    });

    // ---- events: one of «same as characters» priority blocks only another of that priority
    Game_Event.prototype.isCollidedWithEvents = function (x, y) {
        const events = $gameMap.eventsXyNt(x, y).filter(e => e.isNormalPriority());
        return events.length > 0 && this.isNormalPriority();
    };

    // ---- the same sound object only once per frame (ten hits in one frame: one sound)
    const frameSe = [];
    wrap(AudioManager, 'playSe', prev => function (se) {
        if (frameSe.includes(se)) return;
        frameSe.push(se);
        return prev.apply(this, arguments);
    });
    wrap(SceneManager, 'updateInputData', prev => function () { prev.apply(this, arguments); frameSe.length = 0; });

    // ---- Tab does not move the focus out of the game
    wrap(Input, '_shouldPreventDefault', prev => function (keyCode) { return keyCode === 9 || prev.apply(this, arguments); });

    // ---- «Vaciar al salir de la escena»: a scene that ends lets go of its windows and sprites at once
    if (P.bool('Collection Clear', true)) {
        Scene_Base.prototype.clearChildren = function () { while (this.children.length > 0) this.removeChild(this.children[0]); };
        wrap(Scene_Base.prototype, 'terminate', prev => function () {
            prev.apply(this, arguments);
            if (this._bypassFirstClear) return;
            this.clearChildren();
        });
        ['Scene_Title', 'Scene_Map', 'Scene_Battle', 'Scene_Options', 'Scene_Load', 'Scene_Gameover'].forEach(name => {
            const proto = window[name].prototype, own = Object.prototype.hasOwnProperty.call(proto, 'terminate') ? proto.terminate : null;
            proto.terminate = function () {
                this._bypassFirstClear = true;
                (own || Object.getPrototypeOf(proto).terminate).apply(this, arguments);
                this.clearChildren();
            };
        });
    }
    return { STAT, items, enemies, actors, classes };
});

// ---- mv/pad.js
// The pad (12-10-2026). When one is plugged in, a notice rises at the bottom of the screen with its name and an icon
// («Icono del mando», chosen in F7 → Plugins; 0: a pad drawn by code). Pulled out during a game, everything stops, the
// screen darkens a little and says so: any key goes on with the keyboard; plugging it back goes on with the pad.
PERPLO.Core.define('mv/pad', ['core/params'], function (P) {
    const present = new Map(); // index → id of the pads plugged in
    const state = { notice: null, lost: false, keyed: false, layer: null, scene: null };
    const NOTICE_W = 420, NOTICE_H = 64, SLIDE = 16;

    // «Xbox 360 Controller (XInput STANDARD GAMEPAD)» → «Xbox 360 Controller»
    const nameOf = id => String(id || '').replace(/\((?:[^)]*(?:STANDARD GAMEPAD|Vendor|XInput|Product)[^)]*)\)/gi, ' ').replace(/\s+/g, ' ').trim() || 'Mando';
    const inGame = () => {
        const s = SceneManager._scene;
        return !!(window.$gameMap && $gameMap.mapId() > 0 && s && !(s instanceof Scene_Boot) && !(s instanceof Scene_Title) && !(s instanceof Scene_Gameover));
    };

    function poll() {
        const now = navigator.getGamepads ? Array.from(navigator.getGamepads()).filter(p => p && p.connected) : [];
        const ids = new Map(now.map(p => [p.index, p.id]));
        ids.forEach((id, i) => {
            if (present.has(i)) return;
            present.set(i, id);
            if (state.lost) resume();
            if (P.bool('PadNotice', true)) show(nameOf(id));
        });
        [...present.keys()].forEach(i => {
            if (ids.has(i)) return;
            present.delete(i);
            if (!present.size && inGame() && P.bool('PadPause', true)) lose();
        });
    }

    // ---- the notice: a panel that rises from the bottom, waits and goes down again ----
    function drawPad(b, x, y, s) { // a pad drawn by code, s px wide
        const c = b.context, h = s * 0.62;
        c.save();
        c.fillStyle = '#d8dce6';
        c.beginPath();
        c.moveTo(x + s * 0.18, y + h * 0.15);
        c.lineTo(x + s * 0.82, y + h * 0.15);
        c.quadraticCurveTo(x + s, y + h * 0.15, x + s * 0.98, y + h * 0.7);
        c.quadraticCurveTo(x + s * 0.94, y + h * 1.05, x + s * 0.74, y + h * 0.78);
        c.lineTo(x + s * 0.26, y + h * 0.78);
        c.quadraticCurveTo(x + s * 0.06, y + h * 1.05, x + s * 0.02, y + h * 0.7);
        c.quadraticCurveTo(x, y + h * 0.15, x + s * 0.18, y + h * 0.15);
        c.fill();
        c.fillStyle = '#2a2f3a';
        c.fillRect(x + s * 0.17, y + h * 0.38, s * 0.16, h * 0.1); // the cross
        c.fillRect(x + s * 0.22, y + h * 0.26, s * 0.06, h * 0.34);
        [[0.72, 0.3], [0.8, 0.43], [0.64, 0.43], [0.72, 0.56]].forEach(([u, v]) => { c.beginPath(); c.arc(x + s * u, y + h * v, s * 0.04, 0, Math.PI * 2); c.fill(); });
        c.restore();
        if (b._setDirty) b._setDirty();
    }
    function noticeBitmap(name) {
        const b = new Bitmap(NOTICE_W, NOTICE_H), icon = P.num('PadIcon', 0);
        b.fillRect(0, 0, NOTICE_W, NOTICE_H, 'rgba(10, 14, 30, 0.88)');
        b.fillRect(0, 0, NOTICE_W, 2, 'rgba(214, 178, 92, 0.9)');
        b.fontSize = 15;
        b.textColor = '#c9cfdd';
        b.drawText(P.str('PadConnectedText', 'Mando conectado'), 72, 6, NOTICE_W - 84, 22);
        b.fontSize = 22;
        b.textColor = '#ffffff';
        b.drawText(name, 72, 28, NOTICE_W - 84, 30);
        if (icon > 0) {
            const set = ImageManager.loadSystem('IconSet'), put = () => b.blt(set, (icon % 16) * 32, Math.floor(icon / 16) * 32, 32, 32, 16, 8, 48, 48);
            if (set.isReady()) put(); else set.addLoadListener(put);
        } else drawPad(b, 12, 14, 52);
        return b;
    }
    function show(name) {
        const sprite = new Sprite(noticeBitmap(name));
        sprite.x = Math.round((Graphics.width - NOTICE_W) / 2);
        state.notice = { sprite, t: 0, hold: Math.max(1, P.num('PadNoticeSeconds', 3)) * 60 };
        layer().addChild(sprite);
        place();
    }
    function place() {
        const n = state.notice;
        if (!n) return;
        const total = n.hold + SLIDE * 2, k = n.t < SLIDE ? n.t / SLIDE : n.t > SLIDE + n.hold ? (total - n.t) / SLIDE : 1, e = 1 - Math.pow(1 - Math.max(0, k), 3);
        n.sprite.y = Graphics.height - (NOTICE_H + 12) * e;
        n.sprite.opacity = 255 * Math.max(0, k);
        if (n.t >= total) { layer().removeChild(n.sprite); state.notice = null; }
    }

    // ---- the pad pulled out: the game stops under a veil until a key is pressed (or the pad comes back) ----
    function lose() {
        if (state.lost) return;
        state.lost = true;
        state.keyed = false;
        const veil = new Sprite(new Bitmap(Graphics.width, Graphics.height)), b = veil.bitmap, mid = Graphics.height / 2;
        b.fillRect(0, 0, Graphics.width, Graphics.height, 'rgba(0, 0, 0, ' + Math.min(0.9, Math.max(0, P.num('PadPauseDarken', 35) / 100)) + ')');
        b.fillRect(0, mid - 52, Graphics.width, 104, 'rgba(10, 14, 30, 0.75)');
        b.fontSize = 30;
        b.drawText(P.str('PadLostText', 'Se ha desconectado el mando'), 0, mid - 46, Graphics.width, 44, 'center');
        b.fontSize = 20;
        b.textColor = '#c9cfdd';
        b.drawText(P.str('PadLostHint', 'Presione cualquier tecla para seguir con teclado'), 0, mid + 6, Graphics.width, 34, 'center');
        state.veil = veil;
        layer().addChild(veil);
        if (window.PERPLO && PERPLO.Events) PERPLO.Events.emit('padLost', {});
    }
    function resume() {
        if (!state.lost) return;
        state.lost = false;
        if (state.veil) { layer().removeChild(state.veil); state.veil = null; }
        Input.clear(); // the key that resumed does nothing else
        if (window.PERPLO && PERPLO.Events) PERPLO.Events.emit('padResumed', {});
    }
    document.addEventListener('keydown', () => { if (state.lost) state.keyed = true; });

    // Over everything of the scene that is on (the notice and the veil change scenes with it).
    function layer() {
        if (!state.layer) state.layer = new Sprite();
        const s = SceneManager._scene;
        if (s && state.scene !== s) { s.addChild(state.layer); state.scene = s; }
        else if (s && s.children[s.children.length - 1] !== state.layer) s.addChild(state.layer); // still on top
        return state.layer;
    }

    const update = SceneManager.updateScene;
    SceneManager.updateScene = function () {
        poll();
        if (this._scene && this._sceneStarted) layer();
        if (state.lost) {
            if (state.keyed) resume();
            return; // everything stops: the scene is drawn as it is, under the veil
        }
        update.apply(this, arguments);
        if (state.notice) { state.notice.t++; place(); }
    };
    return { lost: () => state.lost, pads: () => [...present.values()].map(nameOf), nameOf, lose, resume };
});

// ---- mv/perf.js
// Drawing work moved to the graphics card where MV does it by hand, pixel by pixel. Only with WebGL; with the canvas
// renderer MV's own way stays. Each piece has its own switch.
//   Tinte de enemigos / animaciones: the hue of an enemy or an animation is a colour filter instead of a recoloured copy
//     of the image (MV copies and recolours the whole image for every hue). No hue, no filter: nothing to pay.
//   Fondo de menú desenfocado: the picture of the map behind a menu is taken and blurred on the card, not read back to
//     the processor and blurred there. SceneManager.backgroundBitmap() is then a Sprite, not a Bitmap.
//   Colores de texto en caché: textColor(n) reads a pixel of the windowskin every time; it is kept per windowskin (a
//     skin change in the menus gives its own colours).
//   Vaciar contenedores: PIXI.Container#destroyAndRemoveChildren(), for plugins that want to free a whole tree.
//   1.11.0 (memory and garbage): PERPLO.Perf (the device's tier and its budgets, core/perf); Utils.isOptionValid answered once
//     per name; Game_Map.isAnyEventStarting without a copy of the events; the menu's background blurred ONCE into a texture
//     (it was a blur filter of eight passes on every frame a menu was open); and the window layer's own pass of the whole
//     screen skipped on the frames no window has anything to show (on the map, nearly all of them).
//   1.11.2: one texture per tileset image, not two more on every map (they were never let go).
PERPLO.Core.define('mv/perf', ['core/params', 'core/perf'], function (P, Tiers) {
    const gl = () => Graphics.isWebGL();

    // ---- the device's tier, fixed when the game starts (parameter «Perfil de rendimiento»; auto: what the device says)
    const tier = Tiers.resolve(P.str('PerfProfile', 'auto'), typeof navigator !== 'undefined' ? navigator : {});
    PERPLO.Perf = {
        tier: () => tier,
        isLow: () => tier === 'low',
        budget: name => Tiers.budget(tier, name),
        prefers: (key, otherwise) => Tiers.prefers(tier, key, otherwise),
        TIERS: Tiers.TIERS
    };
    if (PERPLO.provide) PERPLO.capabilities['perf.tiers'] = 'PERPLO_CORE';
    // MV's image cache never keeps more than the tier allows (a desktop keeps what MV or the preload set: it is only lowered)
    if (typeof ImageCache !== 'undefined') ImageCache.limit = Math.min(ImageCache.limit, Tiers.budget(tier, 'imageCacheMP') * 1e6);
    // F1 (SAOR DOMINA draws it): the tier and what the game holds now, to see that it stays flat while playing
    if (PERPLO.Debug) PERPLO.Debug.section('perf', () => {
        const r = Graphics._renderer, tm = r && r.textureManager, mt = (tm && tm._managedTextures) || [];
        let px = 0, n = 0;
        for (let i = 0; i < mt.length; i++) if (mt[i]) { n++; px += (mt[i].realWidth || 0) * (mt[i].realHeight || 0); }
        const items = (ImageManager._imageCache && ImageManager._imageCache._items) || {};
        let cache = 0;
        for (const k in items) { const b = items[k].bitmap; if (b) cache += (b.width | 0) * (b.height | 0); }
        const heap = performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) + ' MB' : '-';
        const audio = PERPLO.Preload && PERPLO.Preload.audioCache ? PERPLO.Preload.audioCache() : null;
        const mp = v => (Math.round(v / 1e5) / 10) + ' MP';
        return ['RENDIMIENTO perfil ' + tier + ' · montón JS ' + heap + ' · tarjeta ' + n + ' texturas, ' + mp(px) + ' · caché de imágenes ' + mp(cache) + ' de ' + mp(ImageCache.limit) +
            (audio ? ' · música ' + audio.megabytes + ' de ' + audio.budgetMB + ' MB' : '')];
    }, 30);

    // ---- Utils.isOptionValid reads the page's address and, in NW.js, nw.App.argv, which makes its list again on every call.
    // Plugins ask «is this a test play?» every frame (it was 5-8 % of the game's garbage); neither changes while the game runs.
    const optionValid = Utils.isOptionValid, options = Object.create(null);
    Utils.isOptionValid = function (name) { return name in options ? options[name] : (options[name] = optionValid.apply(this, arguments)); };

    // ---- asked several times a frame (is an event running?): MV copies the list of events to look through it
    Game_Map.prototype.isAnyEventStarting = function () {
        const list = this._events;
        for (let i = 0; i < list.length; i++) if (list[i] && list[i].isStarting()) return true;
        return false;
    };

    // ---- MV makes a new PIXI.Texture of each tileset image every time a tileset is set (twice per map). Each one listens to
    // its image, and the preload holds the images for the whole game: those of every map left were never let go (10 KB each time).
    // One per image is enough: it is the same for every map and goes when its image goes.
    const tileTextures = new WeakMap();
    ShaderTilemap.prototype.refreshTileset = function () {
        const textures = this.bitmaps.map(bitmap => {
            const base = bitmap._baseTexture;
            if (!base) return bitmap;
            let texture = tileTextures.get(base);
            if (!texture || texture.baseTexture !== base) tileTextures.set(base, texture = new PIXI.Texture(base)); // (or it was destroyed)
            return texture;
        });
        this.lowerLayer.setBitmaps(textures);
        this.upperLayer.setBitmaps(textures);
    };

    // ---- MV draws its windows through a pass of the whole screen (a texture as large as the screen, then copied back) on
    // every frame the layer has a window, shown or not: the map's name with nothing to say, a closed message. A frame in
    // which no window has anything to draw skips it (what is not a window in the layer is drawn as always).
    if (P.bool('SkipIdleWindowLayer', true)) {
        const draws = w => w._isWindow && w.visible && w.openness > 0 && (w.opacity > 0 || w.contentsOpacity > 0 || w.children.length > 5 ||
            w.downArrowVisible || w.upArrowVisible || w.pause);
        const renderWebGL = WindowLayer.prototype.renderWebGL;
        WindowLayer.prototype.renderWebGL = function (renderer) {
            const list = this.children;
            if (!this.visible || !this.renderable) return;
            // (only on the screen: a picture of the scene, as the menu's background, is drawn as always. PIXI keeps in each
            // texture the last thing drawn into it through a filter; without the windows' pass that was a piece of the map, and
            // the two textures of the pictures kept two whole maps alive)
            if (renderer._activeRenderTarget !== renderer.rootRenderTarget) return renderWebGL.call(this, renderer);
            for (let i = 0; i < list.length; i++) if (draws(list[i])) return renderWebGL.call(this, renderer);
            for (let j = 0; j < list.length; j++) if (!list[j]._isWindow) list[j].renderWebGL(renderer);
        };
    }
    const hueFilter = hue => { const f = new PIXI.filters.ColorMatrixFilter(); f.hue(hue, false); return f; };

    let webgl;
    const hasWebGL = Graphics.hasWebGL;
    Graphics.hasWebGL = function () { return webgl === undefined ? (webgl = hasWebGL.apply(this, arguments)) : webgl; };

    if (P.bool('GpuEnemyHue', true)) {
        const loadBitmap = Sprite_Enemy.prototype.loadBitmap;
        Sprite_Enemy.prototype.loadBitmap = function (name, hue) {
            if (!gl()) return loadBitmap.call(this, name, hue);
            // its own hue filter is swapped; other plugins' filters on the enemy stay
            const others = (this.filters || []).filter(f => f !== this._perploHue);
            this._perploHue = hue ? hueFilter(hue) : null;
            this.filters = this._perploHue ? others.concat(this._perploHue) : (others.length ? others : null);
            return loadBitmap.call(this, name, 0);
        };
    }

    if (P.bool('GpuAnimationHue', true)) {
        const loadAnimation = ImageManager.loadAnimation;
        ImageManager.loadAnimation = function (filename, hue) {
            return loadAnimation.call(this, filename, gl() ? 0 : hue);
        };
        const loadBitmaps = Sprite_Animation.prototype.loadBitmaps;
        Sprite_Animation.prototype.loadBitmaps = function () {
            const a = this._animation;
            this._perploHue = gl() ? [a.animation1Hue ? hueFilter(a.animation1Hue) : null, a.animation2Hue ? hueFilter(a.animation2Hue) : null] : null;
            return loadBitmaps.apply(this, arguments);
        };
        const updateCellSprite = Sprite_Animation.prototype.updateCellSprite;
        Sprite_Animation.prototype.updateCellSprite = function (sprite, cell) {
            updateCellSprite.apply(this, arguments);
            if (!this._perploHue || cell[0] < 0) return;
            const f = this._perploHue[cell[0] < 100 ? 0 : 1];
            sprite.filters = f ? [f] : null;
        };
    }

    if (P.bool('GpuMenuBlur', true)) {
        // Two textures taken in turn: the picture shown behind the open menu is never the one being drawn into (a menu
        // opened from another one photographs the first menu, background included).
        const targets = [null, null];
        let turn = 0;
        const snap = Bitmap.snap;
        Bitmap.snap = function (stage) {
            if (!gl()) return snap.apply(this, arguments);
            if (!stage) return null;
            const w = Graphics.width, h = Graphics.height, r = Graphics._renderer;
            turn = 1 - turn;
            let target = targets[turn];
            if (!target || target.width !== w || target.height !== h) { if (target) target.destroy(true); target = targets[turn] = PIXI.RenderTexture.create(w, h); }
            const t = stage.worldTransform.clone();
            stage.worldTransform.identity();
            r.render(stage, target);
            stage.worldTransform.copy(t);
            return new PIXI.Sprite(target);
        };
        const snapForBackground = SceneManager.snapForBackground;
        SceneManager.snapForBackground = function () {
            if (!gl()) return snapForBackground.apply(this, arguments);
            const shot = this.snap();
            this._backgroundBitmap = shot ? baked(shot) : shot;
        };
        // The picture blurred once, on the card, into a texture of its own (two taken in turn, as the pictures are): the menu
        // shows it as it is. Before 1.11.0 the blur was a filter on the picture, worked out again on every frame of the menu.
        let blur = null, bakeTurn = 0;
        const bakes = [null, null];
        function baked(shot) {
            const w = Graphics.width, h = Graphics.height;
            bakeTurn = 1 - bakeTurn;
            let target = bakes[bakeTurn];
            if (!target || target.width !== w || target.height !== h) { if (target) target.destroy(true); target = bakes[bakeTurn] = PIXI.RenderTexture.create(w, h); }
            shot.filters = [blur || (blur = new PIXI.filters.BlurFilter(P.num('MenuBlurStrength', 0.5)))]; // one for every menu
            Graphics._renderer.render(shot, target);
            shot.filters = null;
            return new PIXI.Sprite(target);
        }
        const createBackground = Scene_MenuBase.prototype.createBackground;
        Scene_MenuBase.prototype.createBackground = function () {
            const shot = SceneManager.backgroundBitmap();
            if (!gl() || !(shot instanceof PIXI.Sprite)) return createBackground.apply(this, arguments);
            this._backgroundSprite = shot;
            this.addChild(shot);
        };
        // The battle's backdrop is that same picture (a Sprite now, not a Bitmap): with WebGL it is not drawn.
        const battleBackground = Spriteset_Battle.prototype.createBackground;
        Spriteset_Battle.prototype.createBackground = function () {
            if (!gl()) return battleBackground.apply(this, arguments);
        };
    }

    if (P.bool('CacheTextColors', true)) {
        const cache = new WeakMap();
        const textColor = Window_Base.prototype.textColor;
        Window_Base.prototype.textColor = function (n) {
            const skin = this.windowskin;
            if (!skin || !skin.isReady()) return textColor.call(this, n);
            let colors = cache.get(skin);
            if (!colors) cache.set(skin, colors = []);
            return colors[n] || (colors[n] = textColor.call(this, n));
        };
    }

    if (P.bool('ContainerFlush', true) && !PIXI.Container.prototype.destroyAndRemoveChildren) {
        PIXI.Container.prototype.destroyAndRemoveChildren = function () {
            for (let i = this.children.length - 1; i >= 0; i--) this.children[i].destroy({ children: true, texture: true });
            this.removeChildren();
        };
    }
    return {};
});

// ---- mv/preload.js
// Preload system and SRD adaptation: reads data/perplo/preload.json (via core/preload contract).
// Displays Scene_PerploPreload with configurable gauge, text and fade, preserves images in ImageCache
// without purges, retains decoded audio in memory, provides listDir for 'all' mode, handles plugin commands,
// and skips preload gracefully if SRD_PreloaderCore is still active or no files are queued.
// 1.11.0, memory: the decoded sounds are kept in a cache with a budget (core/lru; megabytes by the device's tier, PERPLO.Perf):
// before, every piece of music ever played stayed decoded for ever (a minute of stereo is 21 MB). The one playing is never let
// go. And on a small device the preload keeps only as many megapixels as its tier allows, and MV's image cache is the tier's.
PERPLO.Core.define('mv/preload', ['core/params', 'core/preload', 'core/lru', 'core/perf'], function (P, Pre, Lru, Tiers) {
    // (PERPLO.Perf is made by mv/perf, which the game loads before this; the tests have none: a desktop's budgets)
    const budget = name => (typeof PERPLO !== 'undefined' && PERPLO.Perf ? PERPLO.Perf.budget(name) : Tiers.budget('high', name));
    const winObj = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : {});
    let _activeConfig = null;
    let _hasPreloaded = false;
    let _rawConfig = null;

    // Public Preload namespace
    PERPLO.Preload = {
        image: function (folder, name, hue) {
            if (typeof ImageManager === 'undefined') return null;
            const f = String(folder || '').replace(/\/+$/, '');
            return ImageManager.reserveBitmap(f + '/', name, hue || 0, true, 'perplo_preload');
        },
        audio: function (folder, name) {
            if (typeof AudioManager === 'undefined') return null;
            const f = String(folder || '').replace(/^audio\//, '').replace(/\/+$/, '');
            return AudioManager.createBuffer(f, name);
        },
        activeConfig: function () {
            return _activeConfig;
        },
        setActiveConfig: function (cfg) {
            _activeConfig = cfg;
        }
    };

    // listDir: first level of directory only, case-insensitive extensions, audio (.ogg/.m4a) and images (.png/.rpgmvp)
    function listDir(folder) {
        if (typeof Utils === 'undefined' || !Utils.isNwjs()) {
            if (typeof PERPLO !== 'undefined' && PERPLO.Diagnostics) {
                PERPLO.Diagnostics.warn('PRECARGA', 'El modo «all» solo funciona en escritorio (NW.js), omitido en navegador.');
            }
            return [];
        }
        try {
            const fs = require('fs');
            const path = require('path');
            const base = path.dirname(process.mainModule.filename);
            const dir = path.join(base, folder);
            if (!fs.existsSync(dir)) return [];
            const files = fs.readdirSync(dir);
            const isAudio = folder.startsWith('audio/') || folder.startsWith('audio');
            const seen = new Set();
            const result = [];
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const full = path.join(dir, file);
                try {
                    if (!fs.statSync(full).isFile()) continue;
                } catch (e) {
                    continue;
                }
                if (isAudio) {
                    const m = file.match(/^(.+?)\.(ogg|m4a|rpgmvo)$/i);
                    if (m) {
                        const baseName = m[1];
                        const lower = baseName.toLowerCase();
                        if (!seen.has(lower)) {
                            seen.add(lower);
                            result.push(baseName);
                        }
                    }
                } else {
                    const m = file.match(/^(.+?)\.(png|rpgmvp)$/i);
                    if (m) {
                        const baseName = m[1];
                        const lower = baseName.toLowerCase();
                        if (!seen.has(lower)) {
                            seen.add(lower);
                            result.push(baseName);
                        }
                    }
                }
            }
            return result;
        } catch (e) {
            return [];
        }
    }

    function readConfigFile() {
        if (typeof Utils !== 'undefined' && Utils.isNwjs()) {
            try {
                const fs = require('fs');
                const path = require('path');
                const base = path.dirname(process.mainModule.filename);
                const p = path.join(base, Pre.FILE);
                if (!fs.existsSync(p)) return null;
                const text = fs.readFileSync(p, 'utf8');
                return JSON.parse(text);
            } catch (e) {
                if (typeof PERPLO !== 'undefined' && PERPLO.Diagnostics) {
                    PERPLO.Diagnostics.warn('PRECARGA', 'Archivo ' + Pre.FILE + ' dañado: ' + (e && e.message));
                }
                return null;
            }
        }
        return null;
    }

    // Audio Cache: decoded buffers in config.cacheAudio stay in memory without re-reading XHR or re-decoding
    // ONLY when preload is active (_activeConfig loaded and enabled). Without it, createBuffer works as standard MV.
    // What a decoded sound takes: 4 bytes a sample and channel (0 while it loads: not known yet). One that plays, loads, or is
    // the music, ambience or jingle of now is in use: it stays whatever the budget says.
    const audioBytes = b => { const d = b && b._buffer; return d && d.length ? d.length * (d.numberOfChannels || 2) * 4 : 0; };
    const audioInUse = b => !!b && ((b.isPlaying && b.isPlaying()) || (b.isReady && !b.isReady() && !(b.isError && b.isError())) ||
        b === AudioManager._bgmBuffer || b === AudioManager._bgsBuffer || b === AudioManager._meBuffer);
    const _audioCache = Lru.create({ budget: budget('audioCacheMB') * 1048576, weigh: audioBytes, keep: audioInUse });
    PERPLO.Preload.audioCache = () => ({ entries: _audioCache.size(), megabytes: Math.round(_audioCache.weight() / 104857.6) / 10, budgetMB: _audioCache.budget() / 1048576 });
    if (typeof AudioManager !== 'undefined') {
        const _AudioManager_createBuffer = AudioManager.createBuffer;
        AudioManager.createBuffer = function (folder, name) {
            const cfg = _activeConfig;
            if (!cfg || cfg.enabled === false) {
                return _AudioManager_createBuffer.apply(this, arguments);
            }
            const cacheAudio = Array.isArray(cfg.cacheAudio) ? cfg.cacheAudio : [];
            if (cacheAudio.includes(folder)) {
                const key = folder + '/' + name;
                let buffer = _audioCache.get(key);
                if (!buffer) {
                    buffer = _AudioManager_createBuffer.apply(this, arguments);
                    _audioCache.set(key, buffer); // (and the least recently used go, if the cache is over its budget)
                } else if (folder === 'se' && buffer.isPlaying && buffer.isPlaying()) {
                    // Safe reuse for overlapping sound effects
                    const ext = this.audioFileExt();
                    const url = this._path + folder + '/' + encodeURIComponent(name) + ext;
                    const clone = new WebAudio(url);
                    clone._buffer = buffer._buffer;
                    clone._totalTime = buffer._totalTime;
                    clone._loopStart = buffer._loopStart;
                    clone._loopLength = buffer._loopLength;
                    setTimeout(function () { clone._onLoad(); }, 0);
                    return clone;
                }
                _audioCache.trim(); // the ones decoded since the last time are weighed now
                return buffer;
            }
            return _AudioManager_createBuffer.apply(this, arguments);
        };
    }

    // Preload scene implementation
    function Scene_PerploPreload() {
        this.initialize.apply(this, arguments);
    }

    if (typeof Scene_Base !== 'undefined') {
        Scene_PerploPreload.prototype = Object.create(Scene_Base.prototype);
        Scene_PerploPreload.prototype.constructor = Scene_PerploPreload;

        Scene_PerploPreload.prototype.initialize = function () {
            Scene_Base.prototype.initialize.call(this);
            this._config = Scene_PerploPreload._config || Pre.defaults();
            this._items = Scene_PerploPreload._items || [];
            this._total = this._items.length;
            this._loadedCount = 0;
            this._dispatched = 0;
            this._phase = 'load';
            this._doneWait = 25;
        };

        Scene_PerploPreload.prototype.create = function () {
            Scene_Base.prototype.create.call(this);
            this.createBackground();
            this.createSubtitle();
        };

        // whether the background's file is there (desktop only; in a browser it is trusted): MV stops the game on a picture it cannot
        // load, and a folder moved by hand must not do that before the title
        function backgroundThere(bg) {
            if (typeof Utils === 'undefined' || !Utils.isNwjs()) return true;
            try {
                const fs = require('fs'), path = require('path');
                const base = path.dirname(process.mainModule.filename);
                const encrypted = typeof Decrypter !== 'undefined' && Decrypter.hasEncryptedImages;
                return fs.existsSync(path.join(base, bg + (encrypted ? '.rpgmvp' : '.png')));
            } catch (e) {
                return true;
            }
        }

        Scene_PerploPreload.prototype.createBackground = function () {
            this._background = new Sprite();
            const bg = this._config.screen.background;
            if (bg && !backgroundThere(bg)) {
                if (typeof PERPLO !== 'undefined' && PERPLO.Diagnostics) {
                    PERPLO.Diagnostics.warn('PRECARGA', 'El fondo de la precarga no está: ' + bg + '.png (se muestra sin fondo; elige otro en PERPLO F7 > Precarga)');
                }
            } else if (bg) {
                this._background.bitmap = ImageManager.loadNormalBitmap(bg + '.png', 0);
            } else {
                this._background.bitmap = ImageManager.loadSystem('Loading');
            }
            this._background.anchor.x = 0.5;
            this._background.anchor.y = 0.5;
            this._background.x = Graphics.boxWidth / 2;
            this._background.y = Graphics.boxHeight / 2;
            this.addChild(this._background);
        };

        Scene_PerploPreload.prototype.createSubtitle = function () {
            this._subHeight = Math.floor(Graphics.boxHeight / 6);
            this._subY = Math.floor(Graphics.boxHeight * (2 / 3));
            this._subtitle = new Sprite(new Bitmap(Graphics.boxWidth, this._subHeight));
            this._subtitle.y = this._subY;
            this.addChild(this._subtitle);
            this.refreshSubtitle(0, Pre.loadingText(this._config, 0));
        };

        Scene_PerploPreload.prototype.refreshSubtitle = function (rate, text) {
            const w = Graphics.boxWidth;
            const h = this._subHeight;
            const bmp = this._subtitle.bitmap;
            bmp.clear();
            bmp.fillRect(0, 0, w, h, this._config.screen.gaugeBack);
            const fillW = Math.max(0, Math.min(w, Math.floor(w * rate)));
            if (fillW > 0) {
                bmp.fillRect(0, 0, fillW, h, this._config.screen.gaugeColor);
            }
            bmp.fontSize = this._config.screen.fontSize;
            if (typeof Window_Base !== 'undefined') {
                bmp.fontFace = Window_Base.prototype.standardFontFace();
            }
            bmp.drawText(text, 0, 0, w, h, 'center');
        };

        Scene_PerploPreload.prototype.start = function () {
            Scene_Base.prototype.start.call(this);
            if (this._config.screen.fade) {
                this.startFadeIn(24, false);
            }
        };

        Scene_PerploPreload.prototype.update = function () {
            Scene_Base.prototype.update.call(this);
            if (this._phase === 'load') {
                this.updateLoading();
            } else if (this._phase === 'done') {
                this._doneWait--;
                if (this._doneWait <= 0) {
                    if (this._config.screen.fade) {
                        this._phase = 'fade';
                        this.startFadeOut(24, false);
                    } else {
                        this.finish();
                    }
                }
            } else if (this._phase === 'fade') {
                if (!this.isBusy()) {
                    this.finish();
                }
            }
        };

        Scene_PerploPreload.prototype.updateLoading = function () {
            const MAX_IN_FLIGHT = 8;
            while (this._dispatched < this._total && (this._dispatched - this._loadedCount) < MAX_IN_FLIGHT) {
                const item = this._items[this._dispatched++];
                this.loadItem(item);
            }
        };

        Scene_PerploPreload.prototype.loadItem = function (item) {
            let done = false;
            // The pictures of the preload are kept for ever: on a small device only as many megapixels as its tier allows
            // (PERPLO.Perf «preloadMP»). Past that the rest are not preloaded: MV loads each when it is first shown.
            if (!item.isAudio && (this._keptPx || 0) > budget('preloadMP') * 1e6) {
                this._skipped = (this._skipped || 0) + 1;
                this._loadedCount++;
                if (this._loadedCount >= this._total) { this._phase = 'done'; this.refreshSubtitle(1, this._config.screen.done); }
                return;
            }
            const onLoaded = () => {
                if (done) return;
                done = true;
                if (!item.isAudio && bitmap && bitmap.width > 0) {
                    this._keptPx = (this._keptPx || 0) + bitmap.width * bitmap.height;
                    try {
                        if (typeof Graphics !== 'undefined' && Graphics.isWebGL && Graphics.isWebGL() && Graphics._renderer && Graphics._renderer.textureManager && bitmap.baseTexture) {
                            Graphics._renderer.textureManager.updateTexture(bitmap.baseTexture);
                        }
                    } catch (e) {}
                }
                this._loadedCount++;
                const rate = this._total > 0 ? this._loadedCount / this._total : 1;
                this.refreshSubtitle(rate, Pre.loadingText(this._config, rate * 100));
                if (this._loadedCount >= this._total) {
                    this._phase = 'done';
                    this.refreshSubtitle(1, this._config.screen.done);
                }
            };

            let bitmap = null;
            if (item.isAudio) {
                const buffer = AudioManager.createBuffer(item.kind, item.name);
                if (buffer.isReady && buffer.isReady()) {
                    onLoaded();
                } else if (buffer.addLoadListener) {
                    buffer.addLoadListener(onLoaded);
                } else {
                    onLoaded();
                }
            } else {
                const folder = item.folder.replace(/\/+$/, '') + '/';
                bitmap = ImageManager.reserveBitmap(folder, item.name, item.hue, true, 'perplo_preload');
                if (bitmap.isReady()) {
                    onLoaded();
                } else {
                    bitmap.addLoadListener(onLoaded);
                    const timer = setInterval(() => {
                        if (done) {
                            clearInterval(timer);
                        } else if (bitmap.isError && bitmap.isError()) {
                            clearInterval(timer);
                            onLoaded();
                        } else if (bitmap.isReady()) {
                            clearInterval(timer);
                            onLoaded();
                        }
                    }, 100);
                }
            }
        };

        Scene_PerploPreload.prototype.finish = function () {
            _hasPreloaded = true;
            SceneManager.goto(Scene_Title);
        };

        winObj.Scene_PerploPreload = Scene_PerploPreload;
    }

    let _pendingPreload = null;

    // Wrap SceneManager.goto: the first time Scene_Title is requested with a pending preload,
    // transition to Scene_PerploPreload. When complete, it resumes directly to Scene_Title.
    if (typeof SceneManager !== 'undefined') {
        const _SceneManager_goto = SceneManager.goto;
        SceneManager.goto = function (sceneClass) {
            if (sceneClass === Scene_Title && _pendingPreload) {
                const plan = _pendingPreload;
                _pendingPreload = null;
                Scene_PerploPreload._items = plan.items;
                Scene_PerploPreload._config = plan.config;
                _activeConfig = plan.config;
                return _SceneManager_goto.call(this, Scene_PerploPreload);
            }
            return _SceneManager_goto.apply(this, arguments);
        };
    }

    // Hook DataManager for browser loading of preload.json
    if (typeof DataManager !== 'undefined') {
        const _DataManager_loadDatabase = DataManager.loadDatabase;
        DataManager.loadDatabase = function () {
            _DataManager_loadDatabase.apply(this, arguments);
            if (_rawConfig === null && typeof XMLHttpRequest !== 'undefined' && (!Utils.isNwjs || !Utils.isNwjs())) {
                const xhr = new XMLHttpRequest();
                xhr.open('GET', Pre.FILE + '?v=20261216c');
                xhr.overrideMimeType('application/json');
                xhr.onload = function () {
                    if (xhr.status < 400) {
                        try {
                            _rawConfig = JSON.parse(xhr.responseText);
                        } catch (e) {
                            if (typeof PERPLO !== 'undefined' && PERPLO.Diagnostics) {
                                PERPLO.Diagnostics.warn('PRECARGA', 'Archivo ' + Pre.FILE + ' dañado: ' + e.message);
                            }
                            _rawConfig = false;
                        }
                    } else {
                        _rawConfig = false;
                    }
                };
                xhr.onerror = function () { _rawConfig = false; };
                xhr.send();
            }
        };
    }

    // Hook Scene_Boot.prototype.start: computes preload plan and keeps original boot flow intact (CustomLogo, etc.)
    if (typeof Graphics !== 'undefined' && Graphics.setLoadingImage) {
        const _setLoadingImage = Graphics.setLoadingImage;
        Graphics.setLoadingImage = function (src) {
            return _setLoadingImage.call(this, src === 'img/system/Loading.png' ? 'img/perplo/preload/loading.png' : src);
        };
        if (Graphics._loadingImage && Graphics._loadingImage.src && Graphics._loadingImage.src.indexOf('img/system/Loading.png') >= 0) {
            Graphics.setLoadingImage('img/perplo/preload/loading.png');
        }
    }
    if (typeof Scene_Boot !== 'undefined') {
        const _Scene_Boot_isReady = Scene_Boot.prototype.isReady;
        Scene_Boot.prototype.isReady = function () {
            if (_rawConfig === null && (!Utils.isNwjs || !Utils.isNwjs())) return false;
            return _Scene_Boot_isReady.apply(this, arguments);
        };
        const _Scene_Boot_start = Scene_Boot.prototype.start;
        Scene_Boot.prototype.start = function () {
            if (!DataManager.isBattleTest() && !DataManager.isEventTest() && !_hasPreloaded) {
                // Check if SRD_PreloaderCore is active
                const srdActive = (winObj.Imported && winObj.Imported['SumRndmDde Preloader Core']) ||
                    (winObj.$plugins && winObj.$plugins.some(p => p.status && p.name === 'SRD_PreloaderCore'));
                if (srdActive) {
                    if (typeof PERPLO !== 'undefined' && PERPLO.Diagnostics) {
                        PERPLO.Diagnostics.warn('PRECARGA', 'SRD_PreloaderCore está encendido: apágalo para usar la precarga de PERPLO_CORE');
                    }
                } else {
                    let raw = _rawConfig;
                    if (raw === null || raw === undefined) {
                        raw = readConfigFile();
                    }
                    if (raw) {
                        const config = Pre.normalize(raw);
                        if (config.enabled !== false) {
                            if (typeof ImageCache !== 'undefined') {
                                ImageCache.limit = Math.min(config.imageCacheMP, budget('imageCacheMP')) * 1000 * 1000; // (never more than the device's tier allows)
                            }

                            const db = {
                                system: winObj.$dataSystem,
                                actors: winObj.$dataActors,
                                enemies: winObj.$dataEnemies,
                                animations: winObj.$dataAnimations,
                                tilesets: winObj.$dataTilesets
                            };

                            const items = [];
                            const allFolders = Pre.all(config, db, listDir);
                            allFolders.forEach(({ folder, files }) => {
                                const isAudio = folder.startsWith('audio/') || folder.startsWith('audio');
                                const kind = isAudio ? folder.replace(/^audio\//, '') : folder;
                                files.forEach(([name, hue]) => {
                                    if (name) {
                                        items.push({ isAudio, folder, kind, name, hue: hue || 0 });
                                    }
                                });
                            });

                            if (items.length > 0) {
                                _pendingPreload = { config, items };
                            }
                        }
                    }
                }
            }
            _Scene_Boot_start.apply(this, arguments);
        };
    }

    // Plugin Commands: PreloadImage and PreloadAudio
    if (typeof Game_Interpreter !== 'undefined') {
        const _Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
        Game_Interpreter.prototype.pluginCommand = function (command, args) {
            _Game_Interpreter_pluginCommand.apply(this, arguments);
            const cmd = String(command || '').trim().toLowerCase();
            if (cmd === 'preloadimage') {
                const folder = String(args[0] || '').trim();
                const name = String(args[1] || '').trim();
                const hue = args[2] ? parseInt(args[2], 10) : 0;
                if (folder && name) {
                    PERPLO.Preload.image(folder, name, hue);
                }
            } else if (cmd === 'preloadaudio') {
                const folder = String(args[0] || '').trim();
                const name = String(args[1] || '').trim();
                if (folder && name) {
                    PERPLO.Preload.audio(folder, name);
                }
            }
        };
    }

    return {
        listDir,
        readConfigFile,
        activeConfig: () => _activeConfig,
        setActiveConfig: cfg => { _activeConfig = cfg; },
        pendingPreload: () => _pendingPreload,
        setPendingPreload: plan => { _pendingPreload = plan; }
    };
});

// ---- mv/save.js
// Saving and loading (10-10-2026, in place of YEP_SaveCore and YEP_X_Autosave; same parameter names, so a project
// that had them keeps its values). The file screen: the slots on the left, Cargar / Guardar / Borrar on top, and what
// is in the chosen game below (its party, where it is, play time, saves, gold, variables...), with a question before
// loading, overwriting or deleting. Autosave: on a plugin command, on reaching a map and on opening the menu (each one
// can be switched on), in the slot last saved or loaded, with a short notice. The player's «Autoguardado» option now
// really stops it. The names of the files, the number of slots and where they are kept (local or web) are parameters.
PERPLO.Core.define('mv/save', ['core/params', 'mv/windows'], function (P, Win) {
    const group = Win.group;
    // the parameters that are code (as the plugins before: «this» is the window): a formula gives a value, a script runs
    const ev = (code, self, def) => { try { const v = new Function('return (' + code + ');').call(self); return v === undefined ? def : v; } catch (e) { say('Fórmula «' + code + '»', e); return def; } };
    const run = (code, self) => { try { new Function(code).call(self); } catch (e) { say('Código del aviso de autoguardado', e); } };
    // a «note» parameter comes as JSON text (in quotes)
    const note = text => { if (/^\s*"/.test(text)) { try { return JSON.parse(text); } catch (e) { /* as it is */ } } return text; };
    const say = (where, e) => { if (PERPLO.Diagnostics) PERPLO.Diagnostics.error('GUARDADO', where + ': ' + (e && e.message)); else console.error(where, e); };
    const fmt = (text, ...a) => String(text).replace(/%(\d+)/g, (m, n) => (a[n - 1] === undefined ? m : a[n - 1]));
    const cols = name => P.str(name, '').split(',').map(s => s.trim());
    const T = {
        files: () => P.num('Max Files', 10), saved: () => P.num('Saved Icon', 231), empty: () => P.num('Empty Icon', 230),
        load: () => P.str('Load Command', 'Load'), save: () => P.str('Save Command', 'Save'), del: () => P.str('Delete Command', 'Delete'),
        helpSelect: () => P.str('Select Help', 'Please select a file slot.'), helpLoad: () => P.str('Load Help', 'Loads the data from the saved game.'),
        helpSave: () => P.str('Save Help', 'Saves the current progress in your game.'), helpDelete: () => P.str('Delete Help', 'Deletes all data from this save file.'),
        invalid: () => P.str('Invalid Game Text', 'This save is for a different game.'), emptyText: () => P.str('Empty Game Text', 'Empty')
    };

    // ---- where and how the games are kept
    DataManager.maxSavefiles = function () { return T.files(); };
    const selectNew = DataManager.selectSavefileForNewGame;
    DataManager.selectSavefileForNewGame = function () {
        selectNew.apply(this, arguments);
        if (!P.bool('Auto New Index', true)) this._lastAccessedId = 1;
    };
    const makeSaveContents = DataManager.makeSaveContents;
    DataManager.makeSaveContents = function () {
        const contents = makeSaveContents.apply(this, arguments);
        contents.map.locationDisplayName = $dataMap.displayName; // the map's name shown in the file screen
        return contents;
    };
    const isLocalMode = StorageManager.isLocalMode;
    StorageManager.isLocalMode = function () {
        const mode = P.str('Save Mode', 'auto').toLowerCase();
        if (mode === 'local' && Utils.isNwjs()) return true; // files only exist on the desktop
        return mode === 'web' ? false : isLocalMode.apply(this, arguments);
    };
    StorageManager.localFilePath = function (id) {
        const name = id < 0 ? P.str('Local Config', 'config.rpgsave') : id === 0 ? P.str('Local Global', 'global.rpgsave') : fmt(P.str('Local Save', 'file%1.rpgsave'), id);
        return this.localFileDirectoryPath() + name;
    };
    const webStorageKey = StorageManager.webStorageKey;
    StorageManager.webStorageKey = function (id) {
        if (!window.$dataSystem) return webStorageKey.apply(this, arguments);
        const title = $dataSystem.gameTitle;
        return id < 0 ? fmt(P.str('Web Config', 'RPG %1 Config'), title) : id === 0 ? fmt(P.str('Web Global', 'RPG %1 Global'), title) : fmt(P.str('Web Save', 'RPG %1 File%2'), title, id);
    };
    StorageManager.loadConfig = function () { ConfigManager.load(); };
    // On the web the key of the settings has the game's title, which MV does not know yet when it first reads them:
    // they are read again once the database is there (else the player's options would be lost at every start).
    const bootStart = Scene_Boot.prototype.start;
    Scene_Boot.prototype.start = function () {
        if (!StorageManager.isLocalMode()) StorageManager.loadConfig();
        return bootStart.apply(this, arguments);
    };
    const setBattleTest = BattleManager.setBattleTest;
    BattleManager.setBattleTest = function (test) {
        setBattleTest.apply(this, arguments);
        if (test) StorageManager.loadConfig(); // a test battle keeps the player's settings
    };
    // «Guardar» in the game menu: only an event test cannot save (a map where saving is off opens the screen, and
    // there «Guardar» is the one that is off)
    Window_MenuCommand.prototype.isSaveEnabled = function () { return !DataManager.isEventTest(); };

    // ---- the list of slots: icon and «Archivo N», dim if it is not a game of this project
    Window_SavefileList.prototype.itemHeight = function () { return this.lineHeight(); };
    Window_SavefileList.prototype.drawItem = function (index) {
        const id = index + 1, valid = DataManager.isThisGameFile(id), rect = this.itemRect(index);
        this.resetTextColor();
        this.changePaintOpacity(valid);
        this.drawIcon(valid ? T.saved() : T.empty(), rect.x + 2, rect.y + 2);
        this.drawFileId(id, rect.x + Window_Base._iconWidth + 4, rect.y);
    };
    Window_SavefileList.prototype.playOkSound = function () { Window_Selectable.prototype.playOkSound.call(this); };

    // ---- Cargar / Guardar / Borrar, for the chosen slot
    function Window_SaveAction() { this.initialize.apply(this, arguments); }
    Window_SaveAction.prototype = Object.create(Window_HorzCommand.prototype);
    Window_SaveAction.prototype.constructor = Window_SaveAction;
    Window_SaveAction.prototype.initialize = function (width, mode) {
        this._width = width;
        this._mode = mode;
        this._currentFile = 0;
        Window_HorzCommand.prototype.initialize.call(this, 0, 0);
        this.deactivate();
        this.deselect();
    };
    Window_SaveAction.prototype.windowWidth = function () { return this._width; };
    Window_SaveAction.prototype.maxCols = function () { return 3; };
    Window_SaveAction.prototype.savefileId = function () { return SceneManager._scene.savefileId(); };
    Window_SaveAction.prototype.makeCommandList = function () {
        const id = this.savefileId();
        this.addCommand(T.load(), 'load', !!DataManager.loadSavefileInfo(id));
        this.addCommand(T.save(), 'save', this._mode === 'save' && $gameSystem.isSaveEnabled());
        this.addCommand(T.del(), 'delete', DataManager.isThisGameFile(id));
    };
    Window_SaveAction.prototype.update = function () {
        Window_HorzCommand.prototype.update.call(this);
        if (this._currentFile !== this.savefileId()) { this._currentFile = this.savefileId(); this.refresh(); }
    };
    Window_SaveAction.prototype.playOkSound = function () {};
    Window_SaveAction.prototype.updateHelp = function () {
        if (!this._helpWindow) return;
        const help = { load: T.helpLoad, save: T.helpSave, delete: T.helpDelete }[this.currentSymbol()];
        if (help) this._helpWindow.setText(help());
    };
    window.Window_SaveAction = Window_SaveAction;

    // ---- what is in the chosen game (drawn half a second after choosing it)
    function Window_SaveInfo() { this.initialize.apply(this, arguments); }
    Window_SaveInfo.prototype = Object.create(Window_Base.prototype);
    Window_SaveInfo.prototype.constructor = Window_SaveInfo;
    Window_SaveInfo.prototype.initialize = function (x, y, width, height, mode) {
        this._currentFile = 0;
        this._waitTime = 0;
        this._mode = mode;
        Window_Base.prototype.initialize.call(this, x, y, width, height);
    };
    Window_SaveInfo.prototype.resetFontSettings = function () {
        Window_Base.prototype.resetFontSettings.call(this);
        if (this._drawLevel) this.contents.fontSize = P.num('Level Font Size', 20);
        if (this._drawData) this.contents.fontSize = P.num('Data Font Size', 20);
    };
    Window_SaveInfo.prototype.drawDarkRect = function (dx, dy, dw, dh) {
        this.changePaintOpacity(false);
        this.contents.fillRect(dx + 1, dy + 1, dw - 2, dh - 2, this.gaugeBackColor());
        this.changePaintOpacity(true);
    };
    Window_SaveInfo.prototype.savefileId = function () { return SceneManager._scene.savefileId(); };
    Window_SaveInfo.prototype.update = function () {
        Window_Base.prototype.update.call(this);
        if (this._currentFile !== this.savefileId()) {
            this._currentFile = this.savefileId();
            this._waitTime = 30;
            this.contents.clear();
        }
        if (this._waitTime > 0 && --this._waitTime === 0) {
            this._valid = DataManager.isThisGameFile(this._currentFile);
            this._info = DataManager.loadSavefileInfo(this._currentFile);
            this.refresh();
        }
    };
    Window_SaveInfo.prototype.refresh = function () {
        this.contents.clear();
        this.resetFontSettings();
        const dy = this.drawGameTitle(0);
        if (!this._valid) return this.drawInvalidText(dy);
        let data = null;
        try { data = JsonEx.parse(StorageManager.load(this._currentFile)); } catch (e) { say('Leer la partida ' + this._currentFile, e); }
        if (!data || !data.party || !data.system || !data.map || !data.variables) return this.drawInvalidText(dy); // a damaged file: shown as such
        this._saveContents = data;
        this.drawContents(dy);
    };
    Window_SaveInfo.prototype.drawGameTitle = function (dy) {
        if (!P.bool('Show Game Title', true) || !this._info || !this._info.title) return dy;
        this.resetFontSettings();
        this.drawText(this._info.title, 0, dy, this.contents.width, 'center');
        return dy + this.lineHeight();
    };
    Window_SaveInfo.prototype.drawInvalidText = function (dy) {
        this.drawDarkRect(0, dy, this.contents.width, this.contents.height - dy);
        const y = (this.contents.height - dy - this.lineHeight()) / 2;
        this.changeTextColor(this.systemColor());
        this.drawText(this._info ? T.invalid() : T.emptyText(), 0, y, this.contents.width, 'center');
    };
    Window_SaveInfo.prototype.drawContents = function (dy) {
        dy = this.drawPartyGraphics(dy);
        dy = this.drawPartyNames(dy);
        dy = this.drawPartyLevels(dy);
        this.drawColumnData(dy);
    };
    // the members of the saved party (its own actors, not the ones of the game being played)
    Window_SaveInfo.prototype.members = function () {
        const c = this._saveContents, ids = (c.party && c.party._actors) || [], data = (c.actors && c.actors._data) || [];
        return Array.from({ length: $gameParty.maxBattleMembers() }, (_, i) => data[ids[i]] || null);
    };
    Window_SaveInfo.prototype.drawPartyGraphics = function (dy) {
        const type = Math.max(0, Math.min(3, P.num('Party Display', 2)));
        if (type === 0) return dy;
        dy = ev(P.str('Party Y Position', 'this.lineHeight() + Window_Base._faceHeight'), this, this.lineHeight() + Window_Base._faceHeight);
        const list = this.members(), dw = Math.floor(this.contents.width / list.length);
        let dx = Math.floor(dw / 2);
        list.forEach(a => {
            if (a) {
                if (type === 1) this.drawPartyCharacter(a._characterName, a._characterIndex, dx, dy, 0);
                else if (type === 2) this.drawFace(a._faceName, a._faceIndex, dx - Window_Base._faceWidth / 2, dy - Window_Base._faceHeight, Window_Base._faceWidth, Window_Base._faceHeight);
                else this.drawSvActor(a._battlerName, dx, dy);
            }
            dx += dw;
        });
        return dy;
    };
    // a picture still loading is drawn when it arrives (a few tries, then not)
    Window_SaveInfo.prototype.drawPartyCharacter = function (name, index, x, y, tries) {
        const bitmap = ImageManager.loadCharacter(name);
        if (bitmap.width > 0) return this.drawCharacter(name, index, x, y);
        if (tries < 100 && !(bitmap.isError && bitmap.isError())) setTimeout(() => { if (this.contents) this.drawPartyCharacter(name, index, x, y, tries + 1); }, 50);
    };
    // an actor (as other plugins call it) or the name of its picture
    Window_Base.prototype.drawSvActor = function (actor, x, y) {
        const name = actor && typeof actor === 'object' ? (actor.battlerName ? actor.battlerName() : actor._battlerName) : actor;
        const bitmap = ImageManager.loadSvActor(name), pw = bitmap.width / 9, ph = bitmap.height / 6;
        this.contents.blt(bitmap, 0, 0, pw, ph, x - pw / 2, y - ph);
    };
    Window_SaveInfo.prototype.drawPartyNames = function (dy) {
        if (!P.bool('Show Actor Names', true)) return dy;
        this.resetFontSettings();
        this.contents.fontSize = P.num('Name Font Size', 20);
        const list = this.members(), dw = Math.floor(this.contents.width / list.length);
        list.forEach((a, i) => { if (a) this.drawText(a._name, dw * i, dy, dw, 'center'); });
        return dy + this.lineHeight();
    };
    Window_SaveInfo.prototype.drawPartyLevels = function (dy) {
        if (!P.bool('Show Actor Level', true)) return dy;
        this._drawLevel = true;
        const list = this.members(), dw = Math.floor(this.contents.width / list.length);
        list.forEach((a, i) => {
            if (!a) return;
            const text = fmt(P.str('Level Format', '\\c[16]%1 \\c[0]%3'), TextManager.levelA, TextManager.level, group(a._level));
            this.drawTextEx(text, dw * i + (dw - this.textWidthEx(text)) / 2, dy);
        });
        this._drawLevel = false;
        this.resetFontSettings();
        return dy + this.lineHeight();
    };
    // up to four columns of data; an empty one takes no room
    Window_SaveInfo.prototype.drawColumnData = function (dy) {
        const list = [1, 2, 3, 4].map(n => cols('Data Column ' + n)).filter(c => c.some(x => x !== ''));
        const dw = Math.floor(this.contents.width / list.length), dif = this.textPadding();
        this._drawData = true;
        list.forEach((col, i) => {
            let y = dy;
            col.forEach(data => {
                this.resetFontSettings();
                if (data.toUpperCase() !== 'EMPTY') {
                    this.drawDarkRect(dw * i, y, dw - dif, this.lineHeight());
                    this.drawData(data, dw * i + dif, y, dw - dif * 3);
                }
                y += this.lineHeight();
            });
        });
        this._drawData = false;
        this.resetFontSettings();
    };
    Window_SaveInfo.prototype.drawData = function (data, dx, dy, dw) {
        const up = data.toUpperCase();
        let m;
        if (up === 'NULL' || up === '') return;
        if (up === 'LOCATION') return this.drawLocation(dx, dy, dw);
        if (up === 'PLAYTIME') return this.drawPair(P.str('Playtime', 'Playtime:'), this._info && this._info.playtime, dx, dy, dw);
        if (up === 'SAVE COUNT') return this.drawPair(P.str('Save Count', 'Total Saves:'), group(this._saveContents.system._saveCount || 0), dx, dy, dw);
        if (up === 'GOLD COUNT') return this.drawPair(fmt(P.str('Gold Count', '%1:'), TextManager.currencyUnit), group(this._saveContents.party._gold || 0), dx, dy, dw);
        if ((m = /VARIABLE[ ](\d+)/i.exec(data))) return this.drawVariable(parseInt(m[1]), dx, dy, dw);
        if ((m = /(LEFT|CENTER|RIGHT)[ ]TEXT:(.*)/i.exec(data))) return this.drawFreeText(m[2], m[1].toLowerCase(), dx, dy, dw);
        if ((m = /TEXT:(.*)/i.exec(data))) return this.drawFreeText(m[1], 'left', dx, dy, dw);
    };
    // a label on the left in the system colour and its value on the right; no label: the value in the middle
    Window_SaveInfo.prototype.drawPair = function (label, value, dx, dy, dw) {
        if (value === undefined || value === null) return;
        if (label) {
            this.changeTextColor(this.systemColor());
            this.drawText(label, dx, dy, dw, 'left');
            this.resetTextColor();
            this.drawText(value, dx, dy, dw, 'right');
        } else {
            this.resetTextColor();
            this.drawText(value, dx, dy, dw, 'center');
        }
    };
    Window_SaveInfo.prototype.drawLocation = function (dx, dy, dw) {
        const map = this._saveContents.map, id = map && map._mapId, info = $dataMapInfos[id];
        const name = (P.bool('Map Display Name', true) && map.locationDisplayName) || (info ? info.name : '');
        this.drawPair(P.str('Map Location', ''), name, dx, dy, dw);
    };
    Window_SaveInfo.prototype.drawVariable = function (id, dx, dy, dw) {
        const name = String($dataSystem.variables[id] || '').replace(/<<(.*?)>>/gi, '').trim();
        const value = group((this._saveContents.variables._data || [])[id] || 0);
        if (!name) return this.drawPair('', value, dx, dy, dw);
        this.drawTextEx('\\c[' + P.num('Color: System', 16) + ']' + name, dx, dy + (this.standardFontSize() - this.contents.fontSize) / 2);
        this.resetFontSettings();
        this.resetTextColor();
        this.drawText(value, dx, dy, dw, 'right');
    };
    Window_SaveInfo.prototype.drawFreeText = function (text, align, dx, dy, dw) {
        const tw = this.textWidthEx(text);
        const x = align === 'left' ? dx : align === 'right' ? dx + dw - tw : dx + (dw - tw) / 2;
        this.drawTextEx(text, x, dy + (this.standardFontSize() - this.contents.fontSize) / 2);
    };
    window.Window_SaveInfo = Window_SaveInfo;

    // ---- the question before loading, overwriting or deleting
    function Window_SaveConfirm() { this.initialize.apply(this, arguments); }
    Window_SaveConfirm.prototype = Object.create(Window_Command.prototype);
    Window_SaveConfirm.prototype.constructor = Window_SaveConfirm;
    Window_SaveConfirm.prototype.initialize = function () {
        Window_Command.prototype.initialize.call(this, 0, 0);
        this.openness = 0;
    };
    Window_SaveConfirm.prototype.makeCommandList = function () {
        this.addCommand(P.str('Confirm Yes', 'Yes'), 'confirm');
        this.addCommand(P.str('Confirm No', 'No'), 'cancel');
    };
    Window_SaveConfirm.prototype.setData = function (text) {
        this.width = this.textWidthEx(text) + this.standardPadding() * 2 + this.textPadding() * 2;
        this.refresh();
        this.x = (Graphics.boxWidth - this.width) / 2;
        this.y = (Graphics.boxHeight - this.height) / 2;
        this.drawTextEx(text, this.textPadding(), 0);
    };
    Window_SaveConfirm.prototype.itemTextAlign = function () { return 'center'; };
    Window_SaveConfirm.prototype.windowHeight = function () { return this.fittingHeight(3); };
    Window_SaveConfirm.prototype.itemRect = function (index) {
        const rect = Window_Selectable.prototype.itemRect.call(this, index);
        rect.y += this.lineHeight(); // the question takes the first line
        return rect;
    };
    window.Window_SaveConfirm = Window_SaveConfirm;

    // ---- the screen
    const F = Scene_File.prototype;
    F.create = function () {
        Scene_MenuBase.prototype.create.call(this);
        DataManager.loadAllSavefileImages();
        this.createHelpWindow();
        this.createListWindow();
        this.createActionWindow();
        this.createInfoWindow();
        this.createConfirmWindow();
    };
    F.createHelpWindow = function () {
        this._helpWindow = new Window_Help(2);
        this._helpWindow.setText(T.helpSelect());
        this.addWindow(this._helpWindow);
    };
    F.createListWindow = function () {
        const y = this._helpWindow.height;
        this._listWindow = new Window_SavefileList(0, y, 240, Graphics.boxHeight - y);
        this._listWindow.setHandler('ok', this.onSavefileOk.bind(this));
        this._listWindow.setHandler('cancel', this.popScene.bind(this));
        this._listWindow.select(this.firstSavefileIndex());
        this._listWindow.setTopRow(this.firstSavefileIndex() - 2);
        this._listWindow.setMode(this.mode());
        this._listWindow.refresh();
        this.addWindow(this._listWindow);
    };
    F.createActionWindow = function () {
        const x = this._listWindow.width;
        this._actionWindow = new Window_SaveAction(Graphics.boxWidth - x, this.mode());
        this._actionWindow.x = x;
        this._actionWindow.y = this._listWindow.y;
        this._actionWindow.setHandler('load', this.onActionLoad.bind(this));
        this._actionWindow.setHandler('save', this.onActionSave.bind(this));
        this._actionWindow.setHandler('delete', this.onActionDelete.bind(this));
        this._actionWindow.setHandler('cancel', this.onActionCancel.bind(this));
        this._actionWindow.setHelpWindow(this._helpWindow);
        this.addWindow(this._actionWindow);
    };
    F.createInfoWindow = function () {
        const x = this._listWindow.width, y = this._actionWindow.y + this._actionWindow.height;
        this._infoWindow = new Window_SaveInfo(x, y, Graphics.boxWidth - x, Graphics.boxHeight - y, this.mode());
        this.addWindow(this._infoWindow);
    };
    F.createConfirmWindow = function () {
        this._confirmWindow = new Window_SaveConfirm();
        this._confirmWindow.setHandler('confirm', this.onConfirmOk.bind(this));
        this._confirmWindow.setHandler('cancel', this.onConfirmCancel.bind(this));
        this.addWindow(this._confirmWindow);
    };
    // choosing a slot goes to Cargar (loading) or Guardar (saving)
    F.onSavefileOk = function () {
        this._actionWindow.activate();
        this._actionWindow.select(this.mode() === 'load' ? 0 : 1);
    };
    Scene_Save.prototype.onSavefileOk = Scene_Load.prototype.onSavefileOk = function () { F.onSavefileOk.call(this); };

    F.onActionLoad = function () {
        if (P.bool('Load Confirmation', true)) this.startConfirmWindow(P.str('Load Text', 'Do you wish to load this save file?'));
        else this.performActionLoad();
    };
    F.performActionLoad = function () {
        if (DataManager.loadGame(this.savefileId())) this.onLoadSuccess(); else this.onLoadFailure();
    };
    F.onLoadSuccess = function () {
        SoundManager.playLoad();
        this.fadeOutAll();
        this.reloadMapIfUpdated();
        SceneManager.goto(Scene_Map);
        this._loadSuccess = true;
    };
    F.onLoadFailure = function () { SoundManager.playBuzzer(); this.onActionCancel(); };
    Scene_Load.prototype.onLoadSuccess = F.onLoadSuccess;
    Scene_Load.prototype.onLoadFailure = F.onLoadFailure;
    // a game saved with another version of the database goes back to its map, reloaded (also used from outside)
    F.reloadMapIfUpdated = function () {
        if ($gameSystem.versionId() === $dataSystem.versionId) return;
        $gamePlayer.reserveTransfer($gameMap.mapId(), $gamePlayer.x, $gamePlayer.y);
        $gamePlayer.requestMapReload();
    };

    F.onActionSave = function () {
        if (P.bool('Save Confirmation', true) && StorageManager.exists(this.savefileId())) this.startConfirmWindow(P.str('Save Text', 'Do you wish to overwrite this save file?'));
        else this.performActionSave();
    };
    F.performActionSave = function () {
        $gameSystem.onBeforeSave();
        if (DataManager.saveGame(this.savefileId())) this.onSaveSuccess(); else this.onSaveFailure();
    };
    F.onSaveSuccess = function () {
        SoundManager.playSave();
        StorageManager.cleanBackup(this.savefileId());
        if (P.bool('Return After Saving', false)) return this.popScene();
        this.refreshFile();
        this.onActionCancel();
    };
    F.onSaveFailure = function () { SoundManager.playBuzzer(); this.onActionCancel(); };
    Scene_Save.prototype.onSaveSuccess = F.onSaveSuccess;
    Scene_Save.prototype.onSaveFailure = F.onSaveFailure;
    // the list redrawn and the slot read again
    F.refreshFile = function () {
        this._listWindow.refresh();
        this._actionWindow._currentFile = this._infoWindow._currentFile = 0;
    };

    F.onActionDelete = function () {
        if (P.bool('Delete Confirmation', true)) this.startConfirmWindow(P.str('Delete Text', 'Do you wish to delete this save file?'));
        else this.performActionDelete();
    };
    F.performActionDelete = function () {
        const id = this.savefileId();
        AudioManager.playSe({ name: P.str('Delete Filename', 'Damage2'), volume: P.num('Delete Volume', 100), pitch: P.num('Delete Pitch', 150), pan: P.num('Delete Pan', 0) });
        StorageManager.remove(id);
        StorageManager.cleanBackup(id); // its backup copy goes too
        this.onActionCancel();
        this.refreshFile();
    };
    F.onActionCancel = function () {
        this._actionWindow.deselect();
        this._listWindow.activate();
        this._helpWindow.setText(T.helpSelect());
    };
    F.startConfirmWindow = function (text) {
        SoundManager.playOk();
        this._confirmWindow.setData(text);
        this._confirmWindow.open();
        this._confirmWindow.activate();
        this._confirmWindow.select(0);
    };
    F.onConfirmOk = function () {
        const action = this._actionWindow.currentSymbol();
        this._confirmWindow.deactivate();
        this._confirmWindow.close();
        setTimeout(() => {
            if (SceneManager._scene !== this) return; // the screen was left meanwhile
            if (action === 'load') this.performActionLoad();
            else if (action === 'save') this.performActionSave();
            else if (action === 'delete') this.performActionDelete();
        }, 200);
    };
    F.onConfirmCancel = function () {
        const index = this._actionWindow.index();
        this._confirmWindow.deactivate();
        this._confirmWindow.close();
        this.onSavefileOk();
        this._actionWindow.select(index);
    };
    // a load from this screen tells the game it was loaded, once
    F.terminate = function () {
        Scene_MenuBase.prototype.terminate.call(this);
        if (this._loadSuccess) $gameSystem.onAfterLoad();
    };
    Scene_Load.prototype.terminate = function () { F.terminate.call(this); };

    // ---- autosave
    ConfigManager.autosave = P.bool('Default', true);
    const makeData = ConfigManager.makeData;
    ConfigManager.makeData = function () { const c = makeData.apply(this, arguments); c.autosave = this.autosave; return c; };
    const applyData = ConfigManager.applyData;
    ConfigManager.applyData = function (config) {
        applyData.apply(this, arguments);
        this.autosave = config.autosave === undefined ? P.bool('Default', true) : !!config.autosave; // a «No» saved stays «No»
    };
    let slot = 1;
    StorageManager.getCurrentAutosaveSlot = () => slot;
    StorageManager.setCurrentAutosaveSlot = id => { slot = id; };
    // the slot follows every game saved or loaded (at the file level: another plugin replacing the save does not lose it)
    const store = StorageManager.save;
    StorageManager.save = function (id) {
        const out = store.apply(this, arguments);
        if (id > 0) { slot = id; if (window.$gameTemp) $gameTemp._autosaveNewGame = false; }
        return out;
    };
    const loadGame = DataManager.loadGameWithoutRescue;
    DataManager.loadGameWithoutRescue = function (id) {
        const ok = loadGame.apply(this, arguments);
        if (ok) { slot = id; $gameTemp._autosaveNewGame = false; $gameTemp._autosaveLoading = true; }
        return ok;
    };
    // a test of an event or a battle from the editor never autosaves (it would write over a real game)
    ['setupEventTest', 'setupBattleTest'].forEach(m => {
        const prev = DataManager[m];
        DataManager[m] = function () { prev.apply(this, arguments); $gameTemp._autosaveNewGame = true; };
    });
    const setupNewGame = DataManager.setupNewGame;
    DataManager.setupNewGame = function () {
        setupNewGame.apply(this, arguments);
        slot = this.lastAccessedSavefileId() || 1;
        $gameTemp._autosaveNewGame = true; // nothing is autosaved until the first save or load
    };
    const sysInit = Game_System.prototype.initialize;
    Game_System.prototype.initialize = function () { sysInit.apply(this, arguments); this.initAutosave(); };
    Game_System.prototype.initAutosave = function () { this._allowAutosave = true; };
    Game_System.prototype.canAutosave = function () { if (this._allowAutosave === undefined) this.initAutosave(); return this._allowAutosave; };
    Game_System.prototype.setAutosave = function (on) { this._allowAutosave = !!on; };
    StorageManager.performAutosave = function () {
        if (!$gameMap || $gameMap.mapId() <= 0 || $gameTemp._autosaveNewGame || !$gameSystem.canAutosave() || !ConfigManager.autosave) return;
        SceneManager._scene.performAutosave();
    };
    Scene_Base.prototype.performAutosave = function () {};
    Scene_Map.prototype.performAutosave = function () {
        if ($gameMap.mapId() <= 0 || $gameTemp._autosaveNewGame) return;
        $gameSystem.onBeforeSave();
        // with MV's backup copy: a save that fails half way leaves the slot as it was
        if (!DataManager.saveGame(slot)) return say('Autoguardado en la ranura ' + slot, new Error('no se pudo guardar'));
        StorageManager.cleanBackup(slot); // as after saving by hand
        if (this._autosaveMsgWindow) this._autosaveMsgWindow.reveal();
    };
    const pluginCommand = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function (command) {
        pluginCommand.apply(this, arguments);
        if (/^EnableAutosave$/i.test(command)) $gameSystem.setAutosave(true);
        else if (/^DisableAutosave$/i.test(command)) $gameSystem.setAutosave(false);
        else if (/Autosave/i.test(command)) StorageManager.performAutosave();
    };
    const addGeneralOptions = Window_Options.prototype.addGeneralOptions;
    Window_Options.prototype.addGeneralOptions = function () {
        addGeneralOptions.apply(this, arguments);
        if (!Imported.YEP_OptionsCore && P.bool('Show Option', true)) this.addCommand(P.str('Option Name', 'Autosave'), 'autosave');
    };
    const onMapLoaded = Scene_Map.prototype.onMapLoaded;
    Scene_Map.prototype.onMapLoaded = function () {
        onMapLoaded.apply(this, arguments);
        if (P.bool('OnMapLoad', false)) StorageManager.performAutosave();
    };
    // «Al abrir el menú»: when the player opens the menu from the map. MV does it in Scene_Map.updateCallMenu (callMenu)
    // and PERPLO_MENU_CORE opens its pages from there too (without callMenu); a menu opened by an event, a shop or the
    // death menu's save screen is not the player opening the menu.
    // ponytail: told by the call stack (the name updateCallMenu); a build that renamed functions would need a flag set there.
    const push = SceneManager.push;
    SceneManager.push = function (sceneClass) {
        if (P.bool('OnMainMenu', false) && this._scene instanceof Scene_Map && /updateCallMenu/.test(new Error().stack || '')) StorageManager.performAutosave();
        return push.apply(this, arguments);
    };

    // the notice: «Autosave Complete!» (or «…Loaded!» after loading), fading in and out on a soft band
    function Window_Autosave() { this.initialize.apply(this, arguments); }
    Window_Autosave.prototype = Object.create(Window_Base.prototype);
    Window_Autosave.prototype.constructor = Window_Autosave;
    Window_Autosave.prototype.initialize = function () {
        Window_Base.prototype.initialize.call(this, 0, 0, Graphics.boxWidth, this.fittingHeight(1));
        this.x = ev(P.str('MsgX', 'Graphics.boxWidth - 180'), this, Graphics.boxWidth - 180);
        this.y = ev(P.str('MsgY', 'Graphics.boxHeight - this.fittingHeight(1) * 2'), this, Graphics.boxHeight - this.fittingHeight(1) * 2);
        this.opacity = 0;
        this.contentsOpacity = 0;
        this._showCount = 0;
        this._loading = !!$gameTemp._autosaveLoading; // just loaded: «…Loaded!», fading in like the other
        $gameTemp._autosaveLoading = false;
        if (this._loading && P.bool('ShowAutosave', true)) {
            this.refresh();
            this._showCount = P.num('MsgDuration', 120);
        }
    };
    Window_Autosave.prototype.standardPadding = function () { return 0; };
    Window_Autosave.prototype.message = function () {
        return this._loading ? P.str('AutosaveMsgLoad', '\\i[83]Autosave Loaded!') : P.str('AutosaveMsgSave', '\\i[83]Autosave Complete!');
    };
    Window_Autosave.prototype.reveal = function () {
        this._loading = false;
        if (!P.bool('ShowAutosave', true)) return;
        this.refresh();
        this._showCount = P.num('MsgDuration', 120);
    };
    Window_Autosave.prototype.refresh = function () {
        this.contents.clear();
        run(note(P.str('MsgGradientCode', '')), this);
        this.drawTextEx(this.message(), this.textPadding(), 0);
    };
    Window_Autosave.prototype.update = function () {
        Window_Base.prototype.update.call(this);
        const speed = P.num('FadeSpeed', 16);
        if (this._showCount > 0) { this._showCount--; this.contentsOpacity += speed; }
        else this.contentsOpacity -= speed;
    };
    window.Window_Autosave = Window_Autosave;
    const createAllWindows = Scene_Map.prototype.createAllWindows;
    Scene_Map.prototype.createAllWindows = function () {
        createAllWindows.apply(this, arguments);
        this._autosaveMsgWindow = new Window_Autosave();
        this.addChild(this._autosaveMsgWindow); // above the window layer, whose mask would cut what is under it
    };
    return { slot: () => slot, T };
});

// ---- mv/screen.js
// The screen: its size, the window that fits it, whole pixels everywhere (no blurry half pixels in pixel art), the title
// and game-over pictures scaled to the screen, a clear error screen, the console in test play, and the map's camera
// rounded to the pixel. The parameter names are the ones YEP_CoreEngine used, so a project that had it keeps its values.
PERPLO.Core.define('mv/screen', ['core/params'], function (P) {
    const W = P.num('Screen Width', 816), H = P.num('Screen Height', 624);
    SceneManager._screenWidth = SceneManager._boxWidth = W;
    SceneManager._screenHeight = SceneManager._boxHeight = H;
    const wrap = (owner, method, make) => { owner[method] = make(owner[method]); };
    const testPlay = () => Utils.isNwjs() && Utils.isOptionValid('test');

    // The game window: its inside is exactly the screen, grown around its middle. Once, when the game starts.
    wrap(SceneManager, 'run', prev => function () {
        prev.apply(this, arguments);
        if (Imported.ScreenResolution || typeof window.resizeBy !== 'function') return;
        const dw = W - window.innerWidth, dh = H - window.innerHeight;
        if (!dw && !dh) return;
        window.moveBy(-dw / 2, -dh / 2);
        window.resizeBy(dw, dh);
    });

    // «Consola al empezar» (test play): the developer tools open on the first frame of the map or a battle.
    let consoleTried = false;
    const openConsole = () => {
        if (consoleTried) return;
        consoleTried = true;
        if (!P.bool('Open Console', false) || !testPlay()) return;
        const win = nw.Window.get();
        win.showDevTools();
        setTimeout(() => win.focus(), 500);
    };
    ['Scene_Map', 'Scene_Battle'].forEach(s => wrap(window[s].prototype, 'update', prev => function () { openConsole(); return prev.apply(this, arguments); }));
    // F5 in test play closes the developer tools before reloading
    wrap(SceneManager, 'onKeyDown', prev => function (event) {
        if (event.keyCode === 116 && !event.ctrlKey && !event.altKey && testPlay()) nw.Window.get().closeDevTools();
        return prev.apply(this, arguments);
    });

    // The error screen: the error and where it happened (file and line, without the folders of the computer), half the
    // screen high, aligned left. The console gets the whole stack.
    const lines = stack => String(stack || '').split('\n').map((l, i) => (i ? l.replace(/\((?:.*[\\/])?([^\\/]*)\)/, '($1)').replace(/at (?:.*[\\/])([^\\/]+:\d+:\d+)$/, 'at $1') : l));
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    Graphics.printFullError = function (name, message, stack) {
        if (!this._errorPrinter) return;
        const l = lines(stack || name + ': ' + message);
        this._errorPrinter.innerHTML = '<font color="yellow"><b>El juego ha encontrado un error.</b></font><br>' +
            '<font color="yellow"><b>' + esc(l[0]) + '</b></font><br>' + l.slice(1).map(x => '<font color="white">' + esc(x.trim()) + '</font>').join('<br>') +
            '<br><br><font color="yellow">Pulsa F5 para reiniciar el juego.</font>';
        this._errorShowed = true; // as MV's printError: a later loading error does not cover it
        this._applyCanvasFilter();
        this._clearUpperCanvas();
    };
    wrap(Graphics, '_updateErrorPrinter', prev => function () {
        prev.apply(this, arguments);
        if (!this._errorPrinter) return;
        this._errorPrinter.height = this._height * 0.5;
        this._errorPrinter.style.textAlign = 'left';
        this._centerElement(this._errorPrinter);
    });
    wrap(SceneManager, 'catchException', prev => function (e) {
        if (!(e instanceof Error)) return prev.apply(this, arguments);
        Graphics.printFullError(e.name, e.message, e.stack);
        console.error(e.stack);
        AudioManager.stopAll();
        this.stop();
    });

    // «Escala real por pasos»: with the window stretched, the picture grows in steps (½, 1, 1½, 2, 3), never in between.
    wrap(Graphics, '_updateRealScale', prev => function () {
        if (!P.bool('Update Real Scale', false) || !this._stretchEnabled) return prev.apply(this, arguments);
        const s = Math.min(window.innerWidth / this._width, window.innerHeight / this._height);
        this._realScale = s >= 3 ? 3 : s >= 2 ? 2 : s >= 1.5 ? 1.5 : s >= 1 ? 1 : 0.5;
    });

    // «Tiempo para cargar la fuente» (ms): after it, the game starts without waiting for GameFont any longer. 0 = wait.
    let fontWait = null;
    wrap(Scene_Boot.prototype, 'isGameFontLoaded', prev => function () {
        if (prev.apply(this, arguments)) return true;
        const limit = P.num('GameFont Load Timer', 0);
        if (limit <= 0) return false;
        if (fontWait === null) fontWait = Date.now();
        return Date.now() - fontWait >= limit;
    });

    // Whole pixels: what is drawn into bitmaps and where every sprite lands on screen.
    wrap(Bitmap.prototype, 'initialize', prev => function () { prev.apply(this, arguments); this.fontFace = P.str('Default Font', 'GameFont, Verdana, Arial, Courier New'); });
    const f = Math.floor;
    wrap(Bitmap.prototype, 'blt', prev => function (src, sx, sy, sw, sh, dx, dy, dw, dh) {
        return prev.call(this, src, f(sx), f(sy), f(sw), f(sh), f(dx), f(dy), dw === undefined ? dw : f(dw), dh === undefined ? dh : f(dh));
    });
    wrap(Bitmap.prototype, 'fillRect', prev => function (x, y, w, h, color) { return prev.call(this, f(x), f(y), f(w), f(h), color); });
    wrap(Bitmap.prototype, 'drawCircle', prev => function (x, y, r, color) { return prev.call(this, f(x), f(y), r, color); });
    wrap(Bitmap.prototype, 'drawText', prev => function (text, x, y, maxWidth, lineHeight, align) {
        // a width of 1 px or more stays at least 1 (0 would mean «no limit» to MV); none or a negative one as MV takes it
        return prev.call(this, text, f(x), f(y), maxWidth > 0 ? Math.max(1, f(maxWidth)) : maxWidth, f(lineHeight), align);
    });
    wrap(Sprite.prototype, 'updateTransform', prev => function () {
        prev.apply(this, arguments);
        this.worldTransform.tx = f(this.worldTransform.tx);
        this.worldTransform.ty = f(this.worldTransform.ty);
    });
    wrap(Window.prototype, '_refreshAllParts', prev => function () {
        this._width = Math.ceil(this._width);
        this._height = Math.ceil(this._height);
        return prev.apply(this, arguments);
    });

    // The map's camera on whole pixels (no shaking): the events and the parallax count from that rounded position.
    // on whole map pixels, the same grid as the characters (with zoom too: rounding to screen pixels instead would put
    // the player and the map up to a pixel apart)
    Game_Map.prototype.displayX = function () { const t = this.tileWidth(); return f(this._displayX * t) / t; };
    Game_Map.prototype.displayY = function () { const t = this.tileHeight(); return f(this._displayY * t) / t; };
    Game_Map.prototype.adjustX = function (x) {
        const d = this.displayX();
        return this.isLoopHorizontal() && x < d - (this.width() - this.screenTileX()) / 2 ? x - d + $dataMap.width : x - d;
    };
    Game_Map.prototype.adjustY = function (y) {
        const d = this.displayY();
        return this.isLoopVertical() && y < d - (this.height() - this.screenTileY()) / 2 ? y - d + $dataMap.height : y - d;
    };

    // The title and game-over pictures grow to fill the screen (never shrink), centred.
    // waits for the picture to load (every 5 ms, 10 s at most: a picture that fails is not waited for forever)
    const grow = (scene, sprite, tries) => {
        if (!sprite || !sprite.bitmap) return;
        if (sprite.bitmap.width <= 0) {
            if ((tries || 0) < 2000 && !(sprite.bitmap.isError && sprite.bitmap.isError())) setTimeout(() => grow(scene, sprite, (tries || 0) + 1), 5);
            return;
        }
        const rx = Graphics.boxWidth / sprite.bitmap.width, ry = Graphics.boxHeight / sprite.bitmap.height;
        if (rx > 1) sprite.scale.x = rx;
        if (ry > 1) sprite.scale.y = ry;
        sprite.x = Graphics.width / 2; sprite.y = Graphics.height / 2; sprite.anchor.x = sprite.anchor.y = 0.5;
    };
    wrap(Scene_Title.prototype, 'start', prev => function () {
        prev.apply(this, arguments);
        if (P.bool('Scale Title', true)) [this._backSprite1, this._backSprite2].forEach(s => grow(this, s));
    });
    wrap(Scene_Gameover.prototype, 'start', prev => function () {
        prev.apply(this, arguments);
        if (P.bool('Scale Game Over', true)) grow(this, this._backSprite);
    });

    // A button with its anchor moved is touched where it is drawn.
    Sprite_Button.prototype.isButtonTouched = function () {
        const x = this.canvasToLocalX(TouchInput.x) + this.anchor.x * this.width, y = this.canvasToLocalY(TouchInput.y) + this.anchor.y * this.height;
        return x >= 0 && y >= 0 && x < this.width && y < this.height;
    };
    // A character in a bush: both halves keep the character's blend mode.
    wrap(Sprite_Character.prototype, 'updateHalfBodySprites', prev => function () {
        prev.apply(this, arguments);
        if (this._bushDepth > 0) { this._upperBody.blendMode = this.blendMode; this._lowerBody.blendMode = this.blendMode; }
    });

    // Encounters: the events stay visible while the screen changes to the battle, and in the picture behind it.
    Spriteset_Map.prototype.showCharacters = function () {
        this._characterSprites.forEach(s => { if (!s.isTile()) s.show(); });
    };
    if (P.bool('Show Events Transition', true)) {
        Scene_Map.prototype.startEncounterEffect = function () { this._encounterEffectDuration = this.encounterEffectSpeed(); };
    }
    wrap(Scene_Map.prototype, 'snapForBattleBackground', prev => function () {
        if (!P.bool('Show Events Snapshot', true)) this._spriteset.hideCharacters();
        prev.apply(this, arguments);
        if (P.bool('Show Events Transition', true)) this._spriteset.showCharacters();
    });
    return { width: W, height: H };
});

// ---- mv/touch.js
// Mouse and touch, part by part (same parameter names as YEP_TouchInputDisabler, so a project that had it keeps its
// choices): each check of TouchInput answers only if its option allows it, else as if nothing was touched. «Moverse
// tocando el mapa» lets the player walk to a tapped spot or not. Hooked once at start: an option left on costs nothing.
PERPLO.Core.define('mv/touch', ['core/params'], function (P) {
    const allow = name => P.bool(name, true);
    const off = (owner, method, value) => {
        const prev = owner[method];
        owner[method] = function () { return value; };
        return prev;
    };
    const checks = [['Press Check', 'isPressed'], ['Trigger Check', 'isTriggered'], ['Repeat Check', 'isRepeated'],
        ['Long Press Check', 'isLongPressed'], ['Cancel Check', 'isCancelled'], ['Move Check', 'isMoved'], ['Release Check', 'isReleased']];
    checks.forEach(([name, method]) => { if (!allow(name)) off(TouchInput, method, false); });
    if (!allow('Wheel Check')) {
        Object.defineProperty(TouchInput, 'wheelX', { get: () => 0, configurable: true });
        Object.defineProperty(TouchInput, 'wheelY', { get: () => 0, configurable: true });
    }
    if (!allow('Map Move Check')) off(Scene_Map.prototype, 'isMapTouchOk', false);
    // The game's window never shows the browser's menu on a right click (1.11.1, 22-11-2026: RPG Maker's test runtime showed
    // «Volver a cargar la aplicación… Inspeccionar» over the game). MV reads the right button (cancel) from the mouse itself: it
    // goes on as before; F8 still opens the console in test play.
    if (typeof document !== 'undefined') document.addEventListener('contextmenu', e => e.preventDefault());
    return { allowed: name => allow(name) };
});

// ---- mv/windows.js
// Windows: font, sizes, padding, opacity, the colours of each kind of text (by windowskin index), gauges with an
// outline and their height, numbers with thousands separators, gold with its icon (and a text when it does not fit),
// item amounts in a smaller font, the menu's status with its TP bar, and window layouts from data/Windows.json
// (what SRD_SuperToolsEngine stored, so custom layouts like Window_ItemCategory at x: 8, y: 60 remain intact).
PERPLO.Core.define('mv/windows', ['core/params'], function (P) {
    const W = Window_Base.prototype;
    // 1234567 -> «1,234,567»; a text stays as it is
    const group = v => (typeof v === 'string' || !P.bool('Digit Grouping', true) ? v : Number(v).toLocaleString('en'));

    Window_Base._iconWidth = Sprite_StateIcon._iconWidth = P.num('Icon Width', 32);
    Window_Base._iconHeight = Sprite_StateIcon._iconHeight = P.num('Icon Height', 32);
    Window_Base._faceWidth = P.num('Face Width', 144);
    Window_Base._faceHeight = P.num('Face Height', 144);

    W.lineHeight = function () { return P.num('Line Height', 36); };
    W.standardFontFace = function () {
        if ($gameSystem.isChinese()) return P.str('Chinese Font', 'SimHei, Heiti TC, sans-serif');
        if ($gameSystem.isKorean()) return P.str('Korean Font', 'Dotum, AppleGothic, sans-serif');
        return P.str('Default Font', 'GameFont, Verdana, Arial, Courier New');
    };
    W.standardFontSize = function () { return P.num('Font Size', 28); };
    W.standardPadding = function () { return P.num('Window Padding', 18); };
    W.textPadding = function () { return P.num('Text Padding', 6); };
    W.standardBackOpacity = function () { return P.num('Window Opacity', 192); };
    Window_Command.prototype.itemTextAlign = function () { return P.str('Text Align', 'left'); };

    // the windowskin colour each kind of text uses
    const COLORS = { normalColor: ['Normal', 0], systemColor: ['System', 16], crisisColor: ['Crisis', 17], deathColor: ['Death', 18],
        gaugeBackColor: ['Gauge Back', 19], hpGaugeColor1: ['HP Gauge 1', 20], hpGaugeColor2: ['HP Gauge 2', 21], mpGaugeColor1: ['MP Gauge 1', 22],
        mpGaugeColor2: ['MP Gauge 2', 23], mpCostColor: ['MP Cost', 23], powerUpColor: ['Power Up', 24], powerDownColor: ['Power Down', 25],
        tpGaugeColor1: ['TP Gauge 1', 28], tpGaugeColor2: ['TP Gauge 2', 29], tpCostColor: ['TP Cost Color', 29] };
    Object.keys(COLORS).forEach(m => { const [name, def] = COLORS[m]; W[m] = function () { return this.textColor(P.num('Color: ' + name, def)); }; });

    // The font is set before the height of the text is measured (MV measures with the font of the last text drawn).
    W.drawTextEx = function (text, x, y) {
        if (!text) return 0;
        this.resetFontSettings();
        const state = { index: 0, x, y, left: x };
        state.text = this.convertEscapeCharacters(text);
        state.height = this.calcTextHeight(state, false);
        while (state.index < state.text.length) this.processCharacter(state);
        return state.x - x;
    };
    W.textWidthEx = function (text) { return this.drawTextEx(text, 0, this.contents.height + this.lineHeight()); };

    // Gauges: «Gauge Height» px high, at the bottom of the line; «Gauge Outline» draws a 1 px frame in the back colour.
    W.gaugeHeight = function () { return P.num('Gauge Height', 18); };
    W.drawGauge = function (dx, dy, dw, rate, color1, color2) {
        const h = this.gaugeHeight(), gy = dy + this.lineHeight() - h - 2;
        if (P.bool('Gauge Outline', true)) {
            this.contents.fillRect(dx, gy - 1, dw, h, this.gaugeBackColor());
            const fill = Math.max(Math.min(Math.floor(dw * rate), dw) - 2, 0);
            this.contents.gradientFillRect(dx + 1, gy, fill, h - 2, color1, color2);
        } else {
            this.contents.fillRect(dx, gy, dw, h, this.gaugeBackColor());
            this.contents.gradientFillRect(dx, gy, Math.floor(dw * rate), h, color1, color2);
        }
    };

    W.drawActorLevel = function (actor, x, y) {
        this.changeTextColor(this.systemColor());
        const w1 = this.textWidth(TextManager.levelA), w2 = this.textWidth(group(actor.maxLevel()));
        this.drawText(TextManager.levelA, x, y, w1);
        this.resetTextColor();
        this.drawText(group(actor.level), x + w1, y, w2, 'right');
    };
    // «1,234 / 9,999», as wide as the largest value needs; just the current value if there is no room
    W.drawCurrentAndMax = function (current, max, x, y, width, color1, color2) {
        const label = this.textWidth('HP'), value = this.textWidth(group(max)), slash = this.textWidth('/');
        const x1 = x + width - value, x2 = x1 - slash, x3 = x2 - value;
        if (x3 >= x + label) {
            this.changeTextColor(color1);
            this.drawText(group(current), x3, y, value, 'right');
            this.changeTextColor(color2);
            this.drawText('/', x2, y, slash, 'right');
            this.drawText(group(max), x1, y, value, 'right');
        } else {
            this.changeTextColor(color1);
            this.drawText(group(current), x1, y, value, 'right');
        }
    };
    W.drawActorTp = function (actor, x, y, width) {
        width = width || 96;
        this.drawGauge(x, y, width, actor.tpRate(), this.tpGaugeColor1(), this.tpGaugeColor2());
        this.changeTextColor(this.systemColor());
        this.drawText(TextManager.tpA, x, y, 44);
        this.changeTextColor(this.tpColor(actor));
        this.drawText(group(actor.tp), x + width - 64, y, 64, 'right');
    };
    W.drawActorSimpleStatus = function (actor, x, y, width) {
        const lh = this.lineHeight(), pad = Window_Base._faceWidth + 2 * this.textPadding(), x2 = x + pad;
        const w2 = Math.max(180, width - pad - this.textPadding());
        this.drawActorName(actor, x, y);
        this.drawActorLevel(actor, x, y + lh);
        this.drawActorIcons(actor, x, y + lh * 2);
        this.drawActorClass(actor, x2, y, w2);
        this.drawActorHp(actor, x2, y + lh, w2);
        this.drawActorMp(actor, x2, y + lh * 2, w2);
        if (P.bool('Menu TP Bar', true)) this.drawActorTp(actor, x2, y + lh * 3, w2);
    };

    // Gold: smaller font, the icon instead of the unit, and «Gold Overlap» when the number does not fit.
    W.usingGoldIcon = function (unit) { return unit === TextManager.currencyUnit && P.num('Gold Icon', 313) > 0; };
    W.drawCurrencyValue = function (value, unit, wx, wy, ww) {
        this.resetTextColor();
        this.contents.fontSize = P.num('Gold Font Size', 20);
        const icon = this.usingGoldIcon(unit), cx = icon ? Window_Base._iconWidth : this.textWidth(unit);
        let text = group(value);
        if (this.textWidth(text) > ww - cx) text = P.str('Gold Overlap', 'A lotta');
        this.drawText(text, wx, wy, ww - cx - 4, 'right');
        if (icon) this.drawIcon(P.num('Gold Icon', 313), wx + ww - Window_Base._iconWidth, wy + 2);
        else { this.changeTextColor(this.systemColor()); this.drawText(unit, wx, wy, ww, 'right'); }
        this.resetFontSettings();
    };

    Window_MenuStatus.prototype.drawItemImage = function (index) {
        const actor = $gameParty.members()[index], rect = this.itemRect(index);
        this.changePaintOpacity(actor.isBattleMember());
        this.drawActorFace(actor, rect.x + 1, rect.y + 1, Window_Base._faceWidth, rect.height - 2);
        this.changePaintOpacity(true);
    };
    Window_MenuStatus.prototype.drawItemStatus = function (index) {
        const actor = $gameParty.members()[index], rect = this.itemRect(index);
        const x = rect.x + 162, y = P.bool('Menu TP Bar', true) ? Math.floor(rect.y) : rect.y + rect.height / 2 - this.lineHeight() * 1.5;
        this.drawActorSimpleStatus(actor, x, y, rect.width - x - this.textPadding());
    };
    Window_SkillStatus.prototype.refresh = function () {
        this.contents.clear();
        if (!this._actor) return;
        const w = this.width - this.padding * 2, h = this.height - this.padding * 2;
        const y = P.bool('Menu TP Bar', true) ? 0 : h / 2 - this.lineHeight() * 1.5;
        this.drawActorFace(this._actor, 0, 0, Window_Base._faceWidth, h);
        this.drawActorSimpleStatus(this._actor, 162, y, w - 162 - this.textPadding());
    };

    Window_ItemList.prototype.numberWidth = function () { return this.textWidth('×0,000'); };
    Window_ItemList.prototype.drawItemNumber = function (item, x, y, width) {
        if (!this.needsNumber()) return;
        this.contents.fontSize = P.num('Quantity Text Size', 20);
        this.drawText('×' + group($gameParty.numItems(item)), x, y, width, 'right');
        this.resetFontSettings();
    };
    Window_SkillList.prototype.drawSkillCost = function (skill, x, y, width) {
        if (this._actor.skillTpCost(skill) > 0) { this.changeTextColor(this.tpCostColor()); this.drawText(group(this._actor.skillTpCost(skill)), x, y, width, 'right'); }
        else if (this._actor.skillMpCost(skill) > 0) { this.changeTextColor(this.mpCostColor()); this.drawText(group(this._actor.skillMpCost(skill)), x, y, width, 'right'); }
    };
    Window_EquipStatus.prototype.drawCurrentParam = function (x, y, id) {
        this.resetTextColor();
        this.drawText(group(this._actor.param(id)), x, y, 48, 'right');
    };
    Window_EquipStatus.prototype.drawNewParam = function (x, y, id) {
        const v = this._tempActor.param(id);
        this.changeTextColor(this.paramchangeTextColor(v - this._actor.param(id)));
        this.drawText(group(v), x, y, 48, 'right');
    };
    Window_Status.prototype.drawParameters = function (x, y) {
        for (let i = 0; i < 6; i++) {
            const id = i + 2, y2 = y + this.lineHeight() * i;
            this.changeTextColor(this.systemColor());
            this.drawText(TextManager.param(id), x, y2, 160);
            this.resetTextColor();
            this.drawText(group(this._actor.param(id)), x + 160, y2, this.textWidth(group(this._actor.paramMax(id))), 'right');
        }
    };
    Window_Status.prototype.drawExpInfo = function (x, y) {
        const lh = this.lineHeight(), max = this._actor.isMaxLevel();
        this.changeTextColor(this.systemColor());
        this.drawText(TextManager.expTotal.format(TextManager.exp), x, y, 270);
        this.drawText(TextManager.expNext.format(TextManager.level), x, y + lh * 2, 270);
        this.resetTextColor();
        this.drawText(max ? '-------' : group(this._actor.currentExp()), x, y + lh, 270, 'right');
        this.drawText(max ? '-------' : group(this._actor.nextRequiredExp()), x, y + lh * 3, 270, 'right');
    };
    Window_ShopBuy.prototype.drawItem = function (index) {
        const item = this._data[index], rect = this.itemRect(index);
        rect.width -= this.textPadding();
        this.changePaintOpacity(this.isEnabled(item));
        this.drawItemName(item, rect.x, rect.y, rect.width);
        this.contents.fontSize = P.num('Gold Font Size', 20);
        this.drawText(group(this.price(item)), rect.x, rect.y, rect.width, 'right');
        this.changePaintOpacity(true);
        this.resetFontSettings();
    };
    Window_ShopNumber.prototype.drawNumber = function () {
        this.resetTextColor();
        this.drawText(group(this._number), this.cursorX(), this.itemY(), this.cursorWidth() - this.textPadding(), 'right');
    };
    Window_NameEdit.prototype.faceWidth = function () { return Window_Base._faceWidth; };

    // data/Windows.json compatibility (SRD_SuperToolsEngine)
    const winObj = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : {});
    if (typeof Utils !== 'undefined' && Utils.isNwjs()) {
        try {
            const fs = require('fs');
            const path = require('path');
            const base = path.dirname(process.mainModule.filename);
            const p = path.join(base, 'data/Windows.json');
            if (fs.existsSync(p)) {
                winObj.$dataWindows = JSON.parse(fs.readFileSync(p, 'utf8'));
            }
        } catch (e) {
            winObj.$dataWindows = winObj.$dataWindows || {};
        }
    }
    if (typeof DataManager !== 'undefined') {
        const prevLoadDatabase = DataManager.loadDatabase;
        DataManager.loadDatabase = function () {
            prevLoadDatabase.apply(this, arguments);
            if (!winObj.$dataWindows && typeof XMLHttpRequest !== 'undefined') {
                const xhr = new XMLHttpRequest();
                xhr.open('GET', 'data/Windows.json');
                xhr.overrideMimeType('application/json');
                xhr.onload = function () {
                    if (xhr.status < 400) {
                        try { winObj.$dataWindows = JSON.parse(xhr.responseText); } catch (e) { winObj.$dataWindows = {}; }
                    }
                };
                xhr.onerror = function () { winObj.$dataWindows = {}; };
                xhr.send();
            }
        };
    }
    if (typeof Window_Base !== 'undefined' && !Window_Base.prototype.getWindowCode) {
        Window_Base.prototype.getWindowCode = function () {
            return this.constructor.name;
        };
    }
    if (typeof Scene_Base !== 'undefined' && !Scene_Base.prototype.initCustomWindowPositions) {
        Scene_Base.prototype.initCustomWindowPositions = function () {
            if (!winObj.$dataWindows || !winObj.$dataWindows[this.constructor.name]) return;
            const children = this._windowLayer ? this._windowLayer.children : null;
            if (!children) return;
            for (let i = 0; i < children.length; i++) {
                const win = children[i];
                if (win && win.getWindowCode && winObj.$dataWindows[this.constructor.name][win.getWindowCode()]) {
                    const info = winObj.$dataWindows[this.constructor.name][win.getWindowCode()];
                    let sizeChanged = false;
                    if (info.x !== undefined) win.x = Number(info.x);
                    if (info.y !== undefined) win.y = Number(info.y);
                    if (info.opacity !== undefined) win.opacity = Number(info.opacity);
                    if (info.width !== undefined) {
                        const newW = Number(info.width);
                        if (win.width !== newW) {
                            win.width = newW;
                            sizeChanged = true;
                        }
                    }
                    if (info.height !== undefined) {
                        const newH = Number(info.height);
                        if (win.height !== newH) {
                            win.height = newH;
                            sizeChanged = true;
                        }
                    }
                    if (sizeChanged) {
                        if (typeof win.createContents === 'function') win.createContents();
                        if (typeof win.refresh === 'function') win.refresh();
                    }
                }
            }
        };
    }
    if (typeof SceneManager !== 'undefined') {
        const prevSceneStart = SceneManager.onSceneStart;
        SceneManager.onSceneStart = function () {
            prevSceneStart.apply(this, arguments);
            if (this._scene && this._scene.initCustomWindowPositions) {
                this._scene.initCustomWindowPositions();
            }
        };
    }
    if (typeof Scene_ItemBase !== 'undefined') {
        const prevShowSubWindow = Scene_ItemBase.prototype.showSubWindow;
        Scene_ItemBase.prototype.showSubWindow = function (subWindow) {
            const tempX = subWindow ? subWindow.x : undefined;
            prevShowSubWindow.apply(this, arguments);
            if (subWindow && tempX !== undefined && winObj.$dataWindows && winObj.$dataWindows[this.constructor.name] && subWindow.getWindowCode && winObj.$dataWindows[this.constructor.name][subWindow.getWindowCode()]) {
                subWindow.x = tempX;
            }
        };
    }

    return { group };
});

// ---- mv/zoom.js
// Map zoom (parameter «Zoom del mapa»; from SAOR DOMINA 0.54.0): the map is drawn bigger, the HUD and the windows are
// not. Only the map's own sprite is scaled, and MV is told the screen holds fewer tiles, so the scroll, the camera, the
// rooms and the clicks on the map all count with it. Read on every call: a change of the parameter applies at once.
PERPLO.Core.define('mv/zoom', [], function () {
    // (asked many times a frame: MV's own list of parameters is read where it is, and the number is worked out again only
    // when the parameter's text is another one)
    const store = PluginManager._parameters;
    let text, value = 1;
    const zoom = () => {
        const p = store ? store.perplo_core : PluginManager.parameters('PERPLO_CORE'), z = p ? p.Zoom : undefined;
        if (z !== text) { text = z; value = Math.max(1, Number(z) || 1); }
        return value;
    };
    const wrap = (owner, method, make) => { owner[method] = make(owner[method]); };
    ['screenTileX', 'screenTileY'].forEach(m => wrap(Game_Map.prototype, m, prev => function () { return prev.call(this) / zoom(); }));
    // MV puts the leader in the middle from the screen's size in pixels; with zoom, from the tiles it holds
    wrap(Game_Player.prototype, 'centerX', () => function () { return ($gameMap.screenTileX() - 1) / 2; });
    wrap(Game_Player.prototype, 'centerY', () => function () { return ($gameMap.screenTileY() - 1) / 2; });
    ['canvasToMapX', 'canvasToMapY'].forEach(m => wrap(Game_Map.prototype, m, prev => function (v) { return prev.call(this, v / zoom()); }));
    wrap(Spriteset_Map.prototype, 'createLowerLayer', prev => function () {
        prev.call(this);
        this._baseSprite.scale.set(zoom(), zoom()); // the parallax, the tiles, the characters and the weather
    });
    // a change of the zoom while on the map applies to the drawing too, not only to the camera
    wrap(Spriteset_Map.prototype, 'update', prev => function () {
        prev.apply(this, arguments);
        const z = zoom();
        if (this._baseSprite && this._baseSprite.scale.x !== z) this._baseSprite.scale.set(z, z);
    });
    return { zoom };
});

// ---- controls.js

(function () {
    'use strict';

    //-------------------------------------------------------------------------
    // Núcleo sin RPG Maker (para las pruebas)
    //-------------------------------------------------------------------------
    // The actions, in groups, as the screen lists them; `pad: false`: not set on the pad (the d-pad and the stick move).
    const ACTIONS = [['up', 'Arriba', 'Moverse'], ['down', 'Abajo', 'Moverse'], ['left', 'Izquierda', 'Moverse'], ['right', 'Derecha', 'Moverse'],
        ['saor_attack', 'Atacar', 'Combate'], ['saor_guard', 'Cubrirse', 'Combate'], ['shift', 'Esquivar (rodar, dash)', 'Combate'],
        ['saor_spell1', 'Tecla 1', 'Objetos y hechizos'], ['saor_spell2', 'Tecla 2', 'Objetos y hechizos'], ['saor_spell3', 'Tecla 3', 'Objetos y hechizos'], ['saor_spell4', 'Tecla 4', 'Objetos y hechizos'],
        ['ok', 'Aceptar / interactuar', 'Menús'], ['escape', 'Volver atrás', 'Menús'], ['pageup', 'Página anterior', 'Menús'], ['pagedown', 'Página siguiente', 'Menús'], ['tab', 'Cambiar personaje', 'Menús']];
    const FIXED_KEYS = [13, 27, 37, 38, 39, 40, 98, 100, 102, 104, 120, 17, 18, 33, 34];
    const FIXED_PAD = [8, 9, 12, 13, 14, 15];
    const PAD_MOVE = ['up', 'down', 'left', 'right']; // on the pad, the d-pad and the stick: fixed
    // On the pad these are done by the button of another action (SAOR DOMINA): ○ (roll) goes back, L1 and R1 turn the
    // pages. On the keyboard each has its own key: K goes back, Mayús only rolls.
    const PAD_ALIAS = { escape: 'shift', pageup: 'saor_spell1', pagedown: 'saor_spell3' };
    const KEY_NAMES = { 8: 'Retroceso', 9: 'Tab', 13: 'Enter', 16: 'Mayús', 17: 'Ctrl', 18: 'Alt', 20: 'Bloq Mayús', 27: 'Esc', 32: 'Espacio', 37: '←', 38: '↑', 39: '→', 40: '↓',
        45: 'Insert', 46: 'Supr', 186: 'Ñ', 188: ',', 190: '.', 189: '-', 187: '+' };
    // The pad's buttons (standard mapping) by their names on each kind of pad; the d-pad's arrows are the same on all.
    // Button 0 is the one at the bottom: ✕ on PlayStation, A on Xbox, B on Nintendo.
    const PAD_LAYOUTS = {
        psx: ['✕', '○', '□', '△', 'L1', 'R1', 'L2', 'R2', 'Select', 'Start', 'L3', 'R3'],
        xbox: ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View', 'Menu', 'LS', 'RS'],
        nintendo: ['B', 'A', 'Y', 'X', 'L', 'R', 'ZL', 'ZR', '−', '+', 'LS', 'RS']
    };
    const PAD_ARROWS = ['↑', '↓', '←', '→'];
    const symbols = ACTIONS.map(a => a[0]);
    const Core = PERPLO.ControlsCore = {
        ACTIONS, FIXED_KEYS, FIXED_PAD, PAD_MOVE, PAD_ALIAS, PAD_LAYOUTS,
        // {action: code} from a mapper ({code: action}): the first code of each action that is not fixed.
        bindingOf(mapper, fixed) {
            const b = {};
            Object.keys(mapper).forEach(code => {
                const s = mapper[code];
                if (symbols.includes(s) && !fixed.includes(Number(code)) && b[s] === undefined) b[s] = Number(code);
            });
            return b;
        },
        // Who already has this code (another action), or null.
        holder: (binding, action, code) => Object.keys(binding).find(s => binding[s] === code && s !== action) || null,
        // The binding with `code` on `action`; the action that had it takes the code `action` had (or none).
        assign(binding, action, code) {
            const b = Object.assign({}, binding), other = Core.holder(b, action, code);
            if (other) { if (b[action] === undefined) delete b[other]; else b[other] = b[action]; }
            b[action] = code;
            return b;
        },
        // The mapper with the binding on it: the actions' old codes out (the fixed ones stay), the binding's in.
        apply(mapper, binding, fixed) {
            const m = Object.assign({}, mapper);
            Object.keys(m).forEach(code => { if (symbols.includes(m[code]) && !fixed.includes(Number(code))) delete m[code]; });
            Object.keys(binding).forEach(s => { if (symbols.includes(s)) m[binding[s]] = s; });
            return m;
        },
        // Whether no two actions share a code (what the screen keeps true).
        unique: binding => { const v = Object.values(binding); return new Set(v).size === v.length; },
        keyName: code => code === undefined ? '—' : KEY_NAMES[code] || ((code >= 48 && code <= 90) ? String.fromCharCode(code)
            : (code >= 112 && code <= 123) ? 'F' + (code - 111) : (code >= 96 && code <= 105) ? 'Num ' + (code - 96) : '#' + code),
        padName: (b, layout) => b === undefined ? '—' : b >= 12 && b <= 15 ? PAD_ARROWS[b - 12] : (PAD_LAYOUTS[layout] || PAD_LAYOUTS.psx)[b] || 'Botón ' + b,
        // The kind of pad its name says: PlayStation (Sony, 054c), Nintendo (057e) or Xbox (XInput, Microsoft, 045e); null
        // if it does not say.
        layoutOf: id => (/054c|playstation|dualshock|dualsense/i.test(id) ? 'psx' : /057e|nintendo|pro controller|joy-?con/i.test(id) ? 'nintendo'
            : /xbox|xinput|045e|microsoft/i.test(id) ? 'xbox' : /wireless controller/i.test(id) ? 'psx' : null), // («Xbox Wireless Controller» is an Xbox one)
        // A stick past the dead zone (0..1) counts as the d-pad.
        stickDirs: (axes, dead) => ({ 12: axes[1] < -dead, 13: axes[1] > dead, 14: axes[0] < -dead, 15: axes[0] > dead })
    };

    //-------------------------------------------------------------------------
    // Lo común de los plugins PERPLO (sin RPG Maker, para las pruebas).
    //-------------------------------------------------------------------------
    // Diagnostics: warnings and errors by area, each said once; how long something took (perf: count, mean, most).
    // In a playtest they go to the console too.
    const log = [], said = new Set(), perf = {};
    const consoleOn = () => typeof Utils !== 'undefined' && Utils.isOptionValid && Utils.isOptionValid('test') && typeof console !== 'undefined';
    function note(level, area, text, data) {
        const key = level + '|' + area + '|' + text;
        if (said.has(key)) return;
        if (said.size >= 1000) said.clear(); // (texts with a number in them would make it grow for ever)
        said.add(key);
        log.push({ level, area, text, data: data === undefined ? null : data });
        if (log.length > 200) log.shift();
        if (consoleOn()) console[level === 'error' ? 'error' : 'warn']('[PERPLO ' + area + '] ' + text, data === undefined ? '' : data);
    }
    PERPLO.Diagnostics = {
        warn: (area, text, data) => note('warn', area, text, data),
        error: (area, text, data) => note('error', area, text, data),
        perf(area, label, ms) {
            const k = area + '|' + label, p = perf[k] || (perf[k] = { area, label, n: 0, total: 0, max: 0 });
            p.n++; p.total += ms; p.max = Math.max(p.max, ms);
        },
        // Times fn() and keeps it under area/label; returns what fn returns.
        time(area, label, fn) {
            const t = typeof performance !== 'undefined' ? performance.now() : Date.now(), out = fn();
            PERPLO.Diagnostics.perf(area, label, (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t);
            return out;
        },
        list: () => log.slice(),
        timings: () => Object.keys(perf).map(k => Object.assign({ mean: perf[k].total / perf[k].n }, perf[k])),
        clear() { log.length = 0; said.clear(); Object.keys(perf).forEach(k => delete perf[k]); }
    };

    // Events between plugins: they only tell (nobody waits for an answer), and a listener that fails does not stop the
    // others. on() gives back the function that takes it off. '*' hears every type.
    const heard = {};
    PERPLO.Events = {
        on(type, fn) { (heard[type] || (heard[type] = [])).push(fn); return () => PERPLO.Events.off(type, fn); },
        off(type, fn) { const l = heard[type]; if (l && l.indexOf(fn) >= 0) l.splice(l.indexOf(fn), 1); },
        emit(type, detail) {
            if (!heard[type] && !heard['*']) return; // nobody listens: nothing is made
            [].concat(heard[type] || [], heard['*'] || []).forEach(fn => {
                try { fn(detail === undefined ? {} : detail, type); } catch (e) { PERPLO.Diagnostics.error('EVENTS', 'Un oyente de «' + type + '» falló: ' + e.message); }
            });
        }
    };

    // Debug sections: what a plugin wants shown in the F1 overlay, which SAOR DOMINA draws (no plugin draws an overlay of its
    // own). section(id, fn, order) keeps or replaces one, fn() gives its lines (a text or a list); section(id, null) takes it
    // off. lines() gives every section's lines by order (then id); one that fails says so in its place and in Diagnostics.
    const debugSections = {};
    PERPLO.Debug = {
        section(id, fn, order) {
            if (typeof fn === 'function') debugSections[id] = { id: String(id), fn, order: Number.isFinite(Number(order)) ? Number(order) : 50 };
            else delete debugSections[id];
        },
        lines() {
            const out = [];
            Object.keys(debugSections).map(k => debugSections[k]).sort((a, b) => a.order - b.order || (a.id < b.id ? -1 : 1)).forEach(s => {
                try { [].concat(s.fn() || []).forEach(l => out.push(String(l))); } catch (e) {
                    out.push(s.id + ': falló (' + e.message + ')');
                    PERPLO.Diagnostics.error('DEBUG', 'La sección de F1 «' + s.id + '» falló: ' + e.message);
                }
            });
            return out;
        },
        sections: () => Object.keys(debugSections)
    };

    // Which plugins there are, their versions, and what each offers. need() says clearly what is missing.
    PERPLO.plugins = PERPLO.plugins || {};
    PERPLO.capabilities = PERPLO.capabilities || {};
    PERPLO.provide = (plugin, version, api, caps) => {
        PERPLO.plugins[plugin] = { version, api };
        (caps || []).forEach(c => { PERPLO.capabilities[c] = plugin; });
    };
    PERPLO.has = cap => !!PERPLO.capabilities[cap];
    // need('PERPLO_MENU_CORE', 2, 'PERPLO_CRT'): true if that plugin is there with that API or a later one; if not, a clear
    // message (Diagnostics error) and false.
    PERPLO.need = (plugin, api, who) => {
        const p = PERPLO.plugins[plugin];
        if (p && p.api >= api) return true;
        PERPLO.Diagnostics.error(who || 'PERPLO', (who || 'Un plugin') + ' necesita ' + plugin + (p ? ' con la API ' + api + ' o más (tiene la ' + p.api + ', versión ' + p.version + ')' : ' (no está activado, o va después)'));
        return false;
    };

    // Settings that change name or shape: migrations of PERPLO.Config, in order, each once (config.rpgsave keeps the
    // number of the last one, «perploSchema»). Each is a function that changes the settings in place and says whether
    // it changed something; a failing one is reported and the next ones still run.
    const ConfigCore = PERPLO.ConfigCore = {
        // data: {perplo, perploSchema}. Gives the schema reached and whether anything changed (the old values, a copy).
        migrate(data, list) {
            const from = Number(data.perploSchema) || 0, before = JSON.stringify(data.perplo || {});
            let schema = from;
            list.slice().sort((a, b) => a.version - b.version).forEach(m => {
                if (m.version <= from) return;
                try { m.fn(data.perplo); } catch (e) { PERPLO.Diagnostics.error('CONFIG', 'Migración ' + m.version + ' fallida: ' + e.message, { note: m.note }); }
                schema = Math.max(schema, m.version);
            });
            const changed = JSON.stringify(data.perplo || {}) !== before;
            return { schema, changed, backup: changed ? JSON.parse(before) : null };
        }
    };
    // PERPLO_CONTROLS lives on inside PERPLO_CORE (08-10-2026): the plugins that need it (PERPLO_MENU_CORE, SAOR DOMINA) keep
    // finding it with the same API. The capabilities are PERPLO_CORE's.
    PERPLO.provide('PERPLO_CONTROLS', '2.1.0', 2, []);
    PERPLO.provide('PERPLO_CORE', PERPLO.Core.VERSION, PERPLO.Core.API_VERSION, ['config', 'config.migrations', 'events', 'diagnostics', 'debug.sections', 'controls.glyphs', 'controls.rumble',
        'core.modules', 'map.free-move', 'map.camera', 'map.rooms', 'map.push', 'map.zoom']);
    if (typeof Scene_MenuBase === 'undefined') return;

    const params = PluginManager.parameters('PERPLO_CORE');
    const P = { title: params['Título'] || 'Controles', waitTicks: Math.max(2, Math.min(20, Number(params['Segundos para pulsar']) || 5)) * 60,
        padLayout: PAD_LAYOUTS[params.PadLayout] ? params.PadLayout : 'psx' };

    //-------------------------------------------------------------------------
    // Los ajustes de PERPLO (Opciones de PERPLO_MENU_CORE), en config.rpgsave.
    // PERPLO.Config.get(clave, por defecto), set(clave, valor) y onApply(fn):
    // fn se llama al leer la configuración y en cada cambio.
    //-------------------------------------------------------------------------
    ConfigManager.perplo = {};
    const listeners = [], migrations = [];
    const changed = k => { listeners.forEach(fn => fn(k)); PERPLO.Events.emit('configChanged', { key: k, value: k === undefined ? undefined : ConfigManager.perplo[k] }); };
    const Config = PERPLO.Config = {
        get: (k, d) => (ConfigManager.perplo[k] === undefined ? d : ConfigManager.perplo[k]),
        set(k, v) { ConfigManager.perplo[k] = v; changed(k); },
        reset() { ConfigManager.perplo = {}; changed(); },
        onApply: fn => { listeners.push(fn); },
        // addMigration(3, 'el marco «carmesi» es ahora «rubi»', perplo => { ... }): before the configuration is read
        // (while the plugins load). Its number is above every earlier one; the same number twice is an error.
        addMigration(version, note, fn) {
            if (!(version > 0) || migrations.some(m => m.version === version)) return PERPLO.Diagnostics.error('CONFIG', 'Migración ' + version + ' repetida o sin número', { note });
            migrations.push({ version, note, fn });
        },
        schema: () => migrations.reduce((n, m) => Math.max(n, m.version), 0)
    };

    //-------------------------------------------------------------------------
    // Lo de siempre (lo que dejan SAOR DOMINA y MV al cargar todos los plugins:
    // se toma al leer la configuración) y lo guardado. Y el volumen general.
    //-------------------------------------------------------------------------
    // Alt is not «control» (MV names it so, with Ctrl): going to full screen, Windows hands the game an Alt that is never let go,
    // and «control» held in a playtest lets the player walk through walls and events (21-10-2026). Ctrl still does it.
    if (Input.keyMapper[18] === 'control') delete Input.keyMapper[18];
    const DEFAULT = {};
    const B = { keys: {}, pad: {}, saved: false };
    function use(keys, pad) {
        Object.assign(B, { keys, pad });
        Input.keyMapper = Core.apply(Input.keyMapper, keys, FIXED_KEYS);
        Input.gamepadMapper = Core.apply(Input.gamepadMapper, pad, FIXED_PAD);
        Input.clear();
    }
    const _makeData = ConfigManager.makeData;
    ConfigManager.makeData = function () {
        const c = _makeData.call(this);
        if (B.saved) { c.perploKeys = B.keys; c.perploPad = B.pad; }
        c.masterVolume = this.masterVolume;
        c.perplo = Object.assign({}, ConfigManager.perplo);
        c.perploSchema = Config.schema();
        if (ConfigManager.perploBackup) c.perploBackup = ConfigManager.perploBackup; // the values before the last migration
        return c;
    };
    const _applyData = ConfigManager.applyData;
    ConfigManager.applyData = function (config) {
        _applyData.call(this, config);
        if (!DEFAULT.keys) Object.assign(DEFAULT, { keys: Core.bindingOf(Input.keyMapper, FIXED_KEYS), pad: Core.bindingOf(Input.gamepadMapper, FIXED_PAD) });
        const hadOwn = B.saved;
        B.saved = !!(config.perploKeys && config.perploPad);
        if (B.saved) use(config.perploKeys, config.perploPad);
        else if (hadOwn) use(DEFAULT.keys, DEFAULT.pad); // keys of a configuration read before: back to the default ones
        else Object.assign(B, DEFAULT);
        this.masterVolume = this.readVolume(config, 'masterVolume');
        ConfigManager.perplo = Object.assign({}, config.perplo && typeof config.perplo === 'object' ? config.perplo : {});
        const m = ConfigCore.migrate({ perplo: ConfigManager.perplo, perploSchema: config.perploSchema }, migrations);
        ConfigManager.perploBackup = m.backup || config.perploBackup || null;
        listeners.forEach(fn => fn());
        PERPLO.Events.emit('configLoaded', { schema: m.schema, migrated: m.changed });
    };
    if (!('masterVolume' in ConfigManager)) Object.defineProperty(ConfigManager, 'masterVolume', {
        get: () => Math.round(AudioManager.masterVolume * 100), set: v => { AudioManager.masterVolume = v / 100; }, configurable: true });

    //-------------------------------------------------------------------------
    // Teclado o mando: lo último que se tocó. El mando, con su zona muerta.
    //-------------------------------------------------------------------------
    let last = 'keyboard';
    const used = dev => { if (dev === last) return; last = dev; PERPLO.Events.emit('deviceChanged', { device: dev }); };
    const pads = () => (navigator.getGamepads ? Array.from(navigator.getGamepads()).filter(Boolean) : []);
    const deadZone = () => Config.get('deadzone', 50) / 100;
    // MV's own reading of the pad, with the stick's dead zone from the options (MV has it fixed at 0.5).
    Input._updateGamepadState = function (gamepad) {
        const lastState = this._gamepadStates[gamepad.index] || [], newState = [], buttons = gamepad.buttons;
        newState[12] = newState[13] = newState[14] = newState[15] = false;
        for (let i = 0; i < buttons.length; i++) newState[i] = buttons[i].pressed;
        const axes = gamepad.axes, dead = deadZone(); // (the stick as the d-pad: Core.stickDirs, without making a list every frame)
        if (axes[1] < -dead) newState[12] = true;
        if (axes[1] > dead) newState[13] = true;
        if (axes[0] < -dead) newState[14] = true;
        if (axes[0] > dead) newState[15] = true;
        for (let j = 0; j < newState.length; j++) {
            if (newState[j] && !lastState[j]) used('gamepad');
            if (newState[j] !== lastState[j]) { const name = this.gamepadMapper[j]; if (name) this._currentState[name] = newState[j]; }
        }
        this._gamepadStates[gamepad.index] = newState;
    };
    // The device whose keys the game shows: the one last used, or the one the options fix.
    const device = () => {
        const want = Config.get('glyphs', 'auto');
        return want === 'keyboard' || want === 'gamepad' ? want : last === 'gamepad' && pads().length ? 'gamepad' : 'keyboard';
    };
    // The kind of pad whose names and icons the game shows: the one the options fix («Botones del mando»), else the one
    // the pad in use says it is, else the parameter's (a pad that does not say).
    function padLayout() {
        const want = Config.get('padLayout', 'auto'), p = pads()[0];
        return PAD_LAYOUTS[want] ? want : (p && Core.layoutOf(p.id)) || P.padLayout;
    }
    const padName = b => Core.padName(b, padLayout());
    const padButton = symbol => (PAD_MOVE.includes(symbol) ? 12 + PAD_MOVE.indexOf(symbol) : B.pad[symbol] !== undefined ? B.pad[symbol] : B.pad[PAD_ALIAS[symbol]]);
    // The name of what does an action on that device: «G», «Mayús», «□», «L1», «X»...
    function glyph(symbol, dev) {
        return (dev || device()) === 'gamepad' ? padName(padButton(symbol)) : Core.keyName(B.keys[symbol]);
    }
    // The icon chosen for that key or button (SAOR DOMINA: F7 → Menús), or 0: drawn instead of its name. The icons are
    // asked to whoever keeps them (setIconSource): {keys: {k71: icon}, psx | xbox | nintendo: {b0: icon}}.
    let iconSource = () => null;
    function glyphIcon(symbol, dev) {
        const map = iconSource() || {};
        if ((dev || device()) === 'gamepad') { const b = padButton(symbol); return b === undefined ? 0 : Number((map[padLayout()] || {})['b' + b]) || 0; }
        const k = B.keys[symbol];
        return k === undefined ? 0 : Number((map.keys || {})['k' + k]) || 0;
    }

    // The pad trembles (if the options say so and it can): when the leader is hurt, blocks, or lands a blow.
    function rumble(strong, weak, ms) {
        if (!Config.get('vibration', true) || device() !== 'gamepad') return;
        pads().forEach(p => { if (p.vibrationActuator && p.vibrationActuator.playEffect) p.vibrationActuator.playEffect('dual-rumble', { startDelay: 0, duration: ms, strongMagnitude: strong, weakMagnitude: weak }).catch(() => {}); });
    }
    const _onSceneStart = SceneManager.onSceneStart;
    SceneManager.onSceneStart = function () {
        _onSceneStart.apply(this, arguments);
        PERPLO.Events.emit('sceneChanged', { scene: this._scene ? this._scene.constructor.name : '' });
    };
    const _Scene_Boot_start = Scene_Boot.prototype.start;
    Scene_Boot.prototype.start = function () {
        _Scene_Boot_start.call(this);
        const D = window.SAOR && SAOR.DOMINA && SAOR.DOMINA.API;
        if (D && D.onCombatEvent) D.onCombatEvent(e => {
            if (e.type === 'hurt' && e.target === 'player') rumble(0.8, 0.5, 220);
            else if (e.type === 'block' && e.target === 'player') rumble(0.3, 0.6, 120);
            else if (e.type === 'hit' && e.source === 'player') rumble(0, 0.35, 70);
        });
    };

    //-------------------------------------------------------------------------
    // La pantalla: pestañas Teclado y Mando, la lista y el dibujo del dispositivo.
    //-------------------------------------------------------------------------
    const wait = { on: false, code: undefined, button: undefined, pads: [], t: 0 };
    const _onKeyDown = Input._onKeyDown;
    Input._onKeyDown = function (event) {
        used('keyboard');
        if (!wait.on) return _onKeyDown.call(this, event);
        event.preventDefault();
        if (wait.code === undefined) wait.code = event.keyCode;
    };
    const padButtons = () => pads().map(p => p.buttons.map(b => b.pressed));

    // The look of PERPLO_MENU_CORE (its colours and pieces), or plain ones without it.
    const D = () => PERPLO.MenuDraw || null;
    const GOLD = () => (window.PERPLO.Theme ? PERPLO.Theme.token('accent') : D() ? D().C.gold : '#e9c349'); // the accent of the skin (PERPLO_MENU_CORE)
    function cap(bitmap, label, x, y, h, lit, tint) { // a key as a little box with its name (tint: its group's colour)
        bitmap.fontSize = 16;
        const w = Math.max(h, Math.ceil(bitmap.measureTextWidth(label)) + 14), on = tint || GOLD();
        bitmap.fillRect(x, y, w, h, lit ? 'rgba(233,195,73,0.35)' : 'rgba(255,255,255,0.10)');
        const c = lit ? GOLD() : tint ? on : 'rgba(198,198,198,0.8)';
        bitmap.fillRect(x, y, w, 1, c); bitmap.fillRect(x, y + h - 1, w, 1, c); bitmap.fillRect(x, y, 1, h, c); bitmap.fillRect(x + w - 1, y, 1, h, c);
        bitmap.textColor = lit ? GOLD() : '#ffffff';
        bitmap.drawText(label, x, y, w, h, 'center');
        return w;
    }
    // The four keys T, Y, U, I: SAOR DOMINA says which hold special objects and which spells («Objeto 1», «Hechizo 1»…).
    function labelOf(a) {
        const m = /^saor_spell(\d)$/.exec(a[0]), A = window.SAOR && SAOR.DOMINA && SAOR.DOMINA.API;
        if (!m || !A || !A.keyKind) return a[1];
        const n = Number(m[1]), kind = A.keyKind(n), nth = [1, 2, 3, 4].filter(k => k <= n && A.keyKind(k) === kind).length;
        return (kind === 'tool' ? 'Objeto ' : 'Hechizo ') + nth;
    }

    // The list: a row per action (with its group's name when the group starts) and «Restaurar» at the end.
    function Window_PerploControls() { this.initialize.apply(this, arguments); }
    Window_PerploControls.prototype = Object.create(Window_Selectable.prototype);
    Window_PerploControls.prototype.constructor = Window_PerploControls;
    Window_PerploControls.prototype.initialize = function (x, y, w, h) {
        this._device = 'keyboard';
        Window_Selectable.prototype.initialize.call(this, x, y, w, h);
        this.refresh();
        this.select(0);
        this.activate();
    };
    Window_PerploControls.prototype.maxItems = () => ACTIONS.length + 1;
    Window_PerploControls.prototype.itemHeight = () => 26;
    Window_PerploControls.prototype.standardFontSize = () => 19;
    Window_PerploControls.prototype.action = function () { return ACTIONS[this.index()] || null; };
    Window_PerploControls.prototype.fixedRow = function (i) {
        const s = ACTIONS[i] && ACTIONS[i][0];
        return this._device === 'gamepad' && !!s && (PAD_MOVE.includes(s) || (PAD_ALIAS[s] && B.pad[s] === undefined));
    };
    Window_PerploControls.prototype.drawItem = function (i) {
        const r = this.itemRect(i), a = ACTIONS[i], c = this.contents;
        this.resetFontSettings();
        if (!a) {
            c.textColor = GOLD();
            return c.drawText('Restaurar ' + (this._device === 'gamepad' ? 'el mando' : 'el teclado'), r.x, r.y, r.width, r.height, 'center');
        }
        const fresh = i === 0 || ACTIONS[i - 1][2] !== a[2], waiting = wait.on && this.index() === i;
        c.fontSize = 13;
        c.textColor = colorOfGroup(a[2]);
        if (fresh) c.drawText(a[2].toUpperCase(), r.x + 4, r.y, 130, r.height);
        c.fontSize = 18;
        this.changePaintOpacity(!this.fixedRow(i));
        c.textColor = '#ffffff';
        c.drawText(labelOf(a), r.x + 130, r.y, r.width - 130 - 96, r.height);
        const label = waiting ? '…' : this.fixedRow(i) && PAD_MOVE.includes(a[0]) ? 'Cruceta · stick' : glyph(a[0], this._device);
        c.fontSize = 16;
        const w = Math.max(r.height - 2, Math.ceil(c.measureTextWidth(label)) + 14);
        cap(c, label, r.x + r.width - w - 4, r.y + 1, r.height - 2, waiting, colorOfGroup(a[2]));
        this.changePaintOpacity(true);
    };
    Window_PerploControls.prototype.setDevice = function (dev) { this._device = dev; this.refresh(); };

    // The picture of the device (17-10-2026: a real controller, not a rounded box). The keyboard, or a pad shaped like a modern
    // one: grips, triggers and bumpers, touchpad, two sticks, the cross and the four buttons. Every button something uses is
    // ringed in the colour of its group (moving: gold, combat: red, objects and spells: blue, menus: green); the one chosen
    // glows and breathes, and a caption under the picture says what it does and which button it is.
    const GROUP_COLOR = { 'Moverse': '#e9c349', 'Combate': '#ff6b6b', 'Objetos y hechizos': '#4dabf7', 'Menús': '#69db7c' };
    const colorOfGroup = g => GROUP_COLOR[g] || '#c6c6c6';
    const groupOf = s => { const a = ACTIONS.find(x => x[0] === s); return a ? a[2] : ''; };
    const rgba = (hex, a) => 'rgba(' + [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16)).join(',') + ',' + a + ')';
    const breath = () => 0.6 + 0.4 * Math.sin((typeof Graphics !== 'undefined' ? Graphics.frameCount : 0) / 11);
    function roundRect(ctx, x, y, w, h, r) {
        const q = Math.min(r, w / 2, h / 2);
        ctx.beginPath(); ctx.moveTo(x + q, y); ctx.arcTo(x + w, y, x + w, y + h, q); ctx.arcTo(x + w, y + h, x, y + h, q); ctx.arcTo(x, y + h, x, y, q); ctx.arcTo(x, y, x + w, y, q); ctx.closePath();
    }

    const ROWS = ['1234567890', 'QWERTYUIOP', 'ASDFGHJKLÑ', 'ZXCVBNM'];
    function Window_PerploDevice() { this.initialize.apply(this, arguments); }
    Window_PerploDevice.prototype = Object.create(Window_Base.prototype);
    Window_PerploDevice.prototype.constructor = Window_PerploDevice;
    Window_PerploDevice.prototype.initialize = function (x, y, w, h) {
        Window_Base.prototype.initialize.call(this, x, y, w, h);
        this._device = 'keyboard';
        this._action = null;
    };
    Window_PerploDevice.prototype.show2 = function (dev, action) {
        if (dev === this._device && action === this._action && !this._dirty) return;
        Object.assign(this, { _device: dev, _action: action, _dirty: false });
        this.refresh();
    };
    // the chosen button breathes: drawn again a few times a second while one is chosen
    Window_PerploDevice.prototype.update = function () {
        Window_Base.prototype.update.call(this);
        if (this._action && this.isOpen() && this.visible && Graphics.frameCount % 3 === 0) this.refresh();
    };
    Window_PerploDevice.prototype.refresh = function () {
        const c = this.contents, W = this.contentsWidth(), H = this.contentsHeight();
        c.clear();
        const a = ACTIONS.find(x => x[0] === this._action), gc = a ? colorOfGroup(a[2]) : GOLD();
        const capH = 84; // the caption: what it does and the button it is on, its group, and the legend of colours below
        if (this._device === 'gamepad') this.drawPad(c, W, H - capH); else this.drawKeyboard(c, W, H - capH);
        if (a) { // the name of what it does, and the button it is on in a cap beside it
            const label = glyph(a[0], this._device);
            c.fontSize = 22;
            const nameW = Math.ceil(c.measureTextWidth(labelOf(a))), capW = Math.max(28, Math.ceil((c.fontSize = 16, c.measureTextWidth(label))) + 14), total = nameW + 14 + capW, x0 = Math.max(0, (W - total) / 2);
            c.fontSize = 22; c.textColor = gc;
            c.drawText(labelOf(a), x0, H - capH + 2, nameW + 4, 30);
            cap(c, label, x0 + nameW + 14, H - capH + 5, 28, true);
            c.fontSize = 14; c.textColor = '#9aa0bf';
            c.drawText(a[2], 0, H - capH + 36, W, 22, 'center');
        }
        if (this._device === 'gamepad' && !pads().length) {
            c.fontSize = 15; c.textColor = '#ff8a80';
            c.drawText('No hay ningún mando conectado', 0, H - 24, W, 22, 'center');
        } else if (this._device === 'keyboard') this.drawLegend(c, W, H - 24);
    };
    // the four groups and their colours
    Window_PerploDevice.prototype.drawLegend = function (c, W, y) {
        const groups = Object.keys(GROUP_COLOR);
        c.fontSize = 13;
        const widths = groups.map(g => Math.ceil(c.measureTextWidth(g)) + 22), total = widths.reduce((n, v) => n + v, 0) + 14 * (groups.length - 1);
        let x = Math.max(0, (W - total) / 2);
        groups.forEach((g, i) => {
            c.fillRect(x, y + 6, 11, 11, colorOfGroup(g));
            c.textColor = '#c6c6c6';
            c.drawText(g, x + 16, y, widths[i], 22);
            x += widths[i] + 14;
        });
    };
    Window_PerploDevice.prototype.drawKeyboard = function (c, W, H) {
        const ctx = c.context, k = Math.floor((W - 20) / 11), mine = this._action && B.keys[this._action], pulse = breath();
        const byCode = {};
        Object.keys(B.keys).forEach(s => { if (byCode[B.keys[s]] === undefined) byCode[B.keys[s]] = s; });
        const code = ch => (ch === 'Ñ' ? 186 : ch.charCodeAt(0));
        const key = (label, cd, x, y, w) => {
            const lit = cd === mine, owner = byCode[cd], used = owner !== undefined || (FIXED_KEYS.includes(cd) && [37, 38, 39, 40].includes(cd)), fixed = FIXED_KEYS.includes(cd);
            const col = owner !== undefined ? colorOfGroup(groupOf(owner)) : used ? GROUP_COLOR.Moverse : '#9aa0bf';
            ctx.save();
            roundRect(ctx, x, y, w - 5, k - 5, 6);
            const g = ctx.createLinearGradient(0, y, 0, y + k - 5);
            if (lit) { ctx.shadowColor = col; ctx.shadowBlur = 16 * pulse; g.addColorStop(0, rgba(col, 0.75)); g.addColorStop(1, rgba(col, 0.4)); }
            else if (used) { g.addColorStop(0, rgba(col, 0.28)); g.addColorStop(1, rgba(col, 0.1)); }
            else { g.addColorStop(0, fixed ? 'rgba(120,120,140,0.28)' : 'rgba(255,255,255,0.09)'); g.addColorStop(1, fixed ? 'rgba(90,90,110,0.18)' : 'rgba(255,255,255,0.03)'); }
            ctx.fillStyle = g; ctx.fill();
            ctx.shadowBlur = 0;
            ctx.lineWidth = lit ? 2 : 1; ctx.strokeStyle = lit ? '#ffffff' : used ? rgba(col, 0.8) : 'rgba(198,198,198,0.28)'; ctx.stroke();
            ctx.restore();
            c.fontSize = label.length > 2 ? 12 : 16;
            c.textColor = lit ? '#ffffff' : used ? '#fff3c4' : '#9aa0bf';
            c.drawText(label, x, y, w - 5, k - 5, 'center');
        };
        let y = 6;
        ROWS.forEach((row, n) => {
            const x0 = 10 + n * Math.floor(k / 3);
            [...row].forEach((ch, i) => key(ch, code(ch), x0 + i * k, y, k));
            y += k;
        });
        key('Tab', 9, 10, y, k * 1.5);
        key('Mayús', 16, 10 + k * 1.5, y, k * 2);
        key('Espacio', 32, 10 + k * 3.5, y, k * 4);
        key('Enter', 13, 10 + k * 7.5, y, k * 2);
        y += k + 6;
        const ax = W / 2 - k * 1.5; // the arrows
        key('↑', 38, ax + k, y, k);
        key('←', 37, ax, y + k, k); key('↓', 40, ax + k, y + k, k); key('→', 39, ax + 2 * k, y + k, k);
        key('Esc', 27, 10, y, k * 1.5);
        c._setDirty();
    };
    // The pad: shapes drawn in a box of 376 × 330, scaled to what the window gives.
    Window_PerploDevice.prototype.drawPad = function (c, W, H) {
        const ctx = c.context, BW = 376, BH = 330, s = Math.min(1, W / BW, H / BH), ox = (W - BW * s) / 2, oy = Math.max(0, (H - BH * s) / 2);
        const mineA = this._action, mine = mineA && (PAD_MOVE.includes(mineA) ? 12 + PAD_MOVE.indexOf(mineA) : B.pad[mineA] !== undefined ? B.pad[mineA] : PAD_ALIAS[mineA] ? B.pad[PAD_ALIAS[mineA]] : undefined);
        const byButton = {};
        Object.keys(B.pad).forEach(a => { if (byButton[B.pad[a]] === undefined) byButton[B.pad[a]] = a; });
        PAD_MOVE.forEach((a, i) => { byButton[12 + i] = a; });
        const pulse = breath(), cx = BW / 2;
        const P = (x, y) => [ox + x * s, oy + y * s];
        const fs = n => Math.max(10, Math.round(n * s));
        const look = b => { const owner = byButton[b], used = owner !== undefined, col = used ? colorOfGroup(groupOf(owner)) : '#9aa0bf'; return { lit: b === mine, used, col }; };
        const text = (label, x, y, w, h, color, size) => { const [px, py] = P(x, y); c.fontSize = fs(size); c.textColor = color; c.drawText(label, px, py, w * s, h * s, 'center'); };
        const glow = (st, g) => { if (st.lit) { g.shadowColor = st.col; g.shadowBlur = 18 * pulse; } };
        ctx.save();
        ctx.translate(ox, oy); ctx.scale(s, s);
        // triggers and bumpers, behind the body
        const shoulder = (b, x, y, w, h, label, r) => {
            const st = look(b);
            ctx.save(); glow(st, ctx);
            roundRect(ctx, x, y, w, h, r);
            const g = ctx.createLinearGradient(0, y, 0, y + h);
            g.addColorStop(0, st.lit ? rgba(st.col, 0.8) : st.used ? rgba(st.col, 0.34) : 'rgba(255,255,255,0.14)'); g.addColorStop(1, st.lit ? rgba(st.col, 0.45) : st.used ? rgba(st.col, 0.12) : 'rgba(255,255,255,0.04)');
            ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0;
            ctx.lineWidth = st.lit ? 2 : 1.5; ctx.strokeStyle = st.lit ? '#ffffff' : st.used ? rgba(st.col, 0.9) : 'rgba(198,198,198,0.35)'; ctx.stroke();
            ctx.restore();
        };
        shoulder(6, cx - 150, 4, 70, 34, 'L2', 16); shoulder(7, cx + 80, 4, 70, 34, 'R2', 16);
        shoulder(4, cx - 172, 40, 110, 17, 'L1', 8); shoulder(5, cx + 62, 40, 110, 17, 'R1', 8);
        // the body: grips down both sides, a notch between them
        const top = 60;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cx - 120, top); ctx.lineTo(cx + 120, top);
        ctx.bezierCurveTo(cx + 168, top, cx + 188, top + 36, cx + 186, top + 108);
        ctx.bezierCurveTo(cx + 184, top + 196, cx + 168, top + 262, cx + 126, top + 264);
        ctx.bezierCurveTo(cx + 96, top + 265, cx + 80, top + 222, cx + 42, top + 218);
        ctx.lineTo(cx - 42, top + 218);
        ctx.bezierCurveTo(cx - 80, top + 222, cx - 96, top + 265, cx - 126, top + 264);
        ctx.bezierCurveTo(cx - 168, top + 262, cx - 184, top + 196, cx - 186, top + 108);
        ctx.bezierCurveTo(cx - 188, top + 36, cx - 168, top, cx - 120, top);
        ctx.closePath();
        const body = ctx.createLinearGradient(0, top, 0, top + 265);
        body.addColorStop(0, 'rgba(30,46,104,0.97)'); body.addColorStop(0.55, 'rgba(14,24,64,0.97)'); body.addColorStop(1, 'rgba(8,14,40,0.97)');
        ctx.fillStyle = body; ctx.fill();
        ctx.save(); ctx.clip(); // a soft light from above, inside the shape only
        const sheen = ctx.createLinearGradient(0, top, 0, top + 80); sheen.addColorStop(0, 'rgba(255,255,255,0.12)'); sheen.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sheen; ctx.fillRect(cx - 200, top, 400, 80);
        ctx.restore();
        ctx.lineWidth = 2.5; ctx.strokeStyle = rgba(/^#[0-9a-f]{6}$/i.test(GOLD()) ? GOLD() : '#e9c349', 0.7); ctx.stroke();
        ctx.restore();
        // the touchpad, with a faint grain, and the two small buttons at its sides
        ctx.save();
        roundRect(ctx, cx - 78, top + 14, 156, 66, 12);
        const pad = ctx.createLinearGradient(0, top + 14, 0, top + 80); pad.addColorStop(0, 'rgba(4,8,26,0.95)'); pad.addColorStop(1, 'rgba(14,22,56,0.95)');
        ctx.fillStyle = pad; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(198,198,198,0.3)'; ctx.stroke();
        ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,0.05)';
        for (let x = cx - 74; x < cx + 78; x += 7) for (let y = top + 18; y < top + 80; y += 7) ctx.fillRect(x, y, 1.5, 1.5);
        ctx.restore();
        const pill = (b, x, y, label) => {
            const st = look(b);
            ctx.save(); roundRect(ctx, x, y, 34, 14, 7); ctx.fillStyle = st.used ? rgba(st.col, 0.25) : 'rgba(255,255,255,0.07)'; ctx.fill();
            ctx.lineWidth = 1.2; ctx.strokeStyle = st.lit ? '#ffffff' : 'rgba(198,198,198,0.4)'; ctx.stroke(); ctx.restore();
        };
        pill(8, cx - 122, top + 18, 'Sel'); pill(9, cx + 88, top + 18, 'St');
        const round = (b, x, y, r, inner) => { // a round button or a stick
            const st = look(b);
            ctx.save(); glow(st, ctx);
            ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
            const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, 1, x, y, r);
            g.addColorStop(0, st.lit ? rgba(st.col, 0.85) : st.used ? rgba(st.col, 0.38) : 'rgba(255,255,255,0.16)'); g.addColorStop(1, st.lit ? rgba(st.col, 0.5) : st.used ? rgba(st.col, 0.12) : 'rgba(255,255,255,0.03)');
            ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0;
            ctx.lineWidth = st.lit ? 2.5 : 2; ctx.strokeStyle = st.lit ? '#ffffff' : st.used ? st.col : 'rgba(198,198,198,0.4)'; ctx.stroke();
            if (inner) { ctx.beginPath(); ctx.arc(x, y, r * 0.58, 0, Math.PI * 2); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.stroke(); }
            ctx.restore();
        };
        // the sticks: upper left, lower right; the cross below the left one; the four buttons upper right
        const LS = [cx - 118, top + 108], RS = [cx + 76, top + 176], DP = [cx - 84, top + 176], FB = [cx + 118, top + 100];
        round(10, LS[0], LS[1], 27, true); round(11, RS[0], RS[1], 27, true);
        [[0, -1, 12], [0, 1, 13], [-1, 0, 14], [1, 0, 15]].forEach(([dx, dy, b]) => { // the cross: four arms
            const st = look(b), ax = DP[0] + dx * 21 - (dx ? 11 : 11), ay = DP[1] + dy * 21 - 11;
            ctx.save(); glow(st, ctx);
            roundRect(ctx, DP[0] + dx * 20 - 11, DP[1] + dy * 20 - 11, 22, 22, 5);
            ctx.fillStyle = st.lit ? rgba(st.col, 0.8) : rgba(GROUP_COLOR.Moverse, 0.2); ctx.fill(); ctx.shadowBlur = 0;
            ctx.lineWidth = st.lit ? 2 : 1.5; ctx.strokeStyle = st.lit ? '#ffffff' : rgba(GROUP_COLOR.Moverse, 0.8); ctx.stroke(); ctx.restore();
        });
        roundRect(ctx, DP[0] - 11, DP[1] - 11, 22, 22, 4); ctx.fillStyle = 'rgba(14,24,64,1)'; ctx.fill();
        round(3, FB[0], FB[1] - 30, 17); round(1, FB[0] + 30, FB[1], 17); round(0, FB[0], FB[1] + 30, 17); round(2, FB[0] - 30, FB[1], 17);
        ctx.beginPath(); ctx.arc(cx, top + 150, 10, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(198,198,198,0.3)'; ctx.stroke(); // the home button
        ctx.restore();
        // the names on the buttons (drawn as text: they are not squeezed by the picture)
        const label = (b, x, y, r, size) => { const st = look(b); text(padName(b), x - r, y - r, r * 2, r * 2, st.lit ? '#ffffff' : st.used ? '#ffffff' : '#9aa0bf', size); };
        label(6, cx - 115, 21, 35, 16); label(7, cx + 115, 21, 35, 16); label(4, cx - 117, 48.5, 55, 13); label(5, cx + 117, 48.5, 55, 13);
        label(10, LS[0], LS[1], 20, 14); label(11, RS[0], RS[1], 20, 14);
        label(3, FB[0], FB[1] - 30, 17, 18); label(1, FB[0] + 30, FB[1], 17, 18); label(0, FB[0], FB[1] + 30, 17, 18); label(2, FB[0] - 30, FB[1], 17, 18);
        [[0, -1, 12], [0, 1, 13], [-1, 0, 14], [1, 0, 15]].forEach(([dx, dy, b]) => text(PAD_ARROWS[b - 12], DP[0] + dx * 20 - 11, DP[1] + dy * 20 - 11, 22, 22, look(b).lit ? '#ffffff' : '#fff3c4', 14));
        text('Sel', cx - 122, top + 18, 34, 14, '#9aa0bf', 10); text('St', cx + 88, top + 18, 34, 14, '#9aa0bf', 10);
        c._setDirty();
    };

    // A box over the veil: what it waits for (with the time left), a question with two answers, or a short notice.
    function Window_PerploAsk() { this.initialize.apply(this, arguments); }
    Window_PerploAsk.prototype = Object.create(Window_Command.prototype);
    Window_PerploAsk.prototype.constructor = Window_PerploAsk;
    Window_PerploAsk.prototype.initialize = function () {
        this._text = ['', ''];
        this._choices = [];
        this._time = -1;
        Window_Command.prototype.initialize.call(this, (Graphics.boxWidth - 460) / 2, (Graphics.boxHeight - 170) / 2);
        this.deactivate();
        this.hide();
        this._shown = false;
    };
    Window_PerploAsk.prototype.windowWidth = () => 460;
    Window_PerploAsk.prototype.windowHeight = () => 170;
    Window_PerploAsk.prototype.maxCols = () => 2;
    Window_PerploAsk.prototype.makeCommandList = function () { (this._choices || []).forEach(([name, symbol]) => this.addCommand(name, symbol)); };
    Window_PerploAsk.prototype.itemRect = function (index) {
        const w = Math.floor((this.contentsWidth() - 12) / 2);
        return new Rectangle(index * (w + 12), this.contentsHeight() - 40, w, 40);
    };
    Window_PerploAsk.prototype.ask = function (lines, choices, time) {
        Object.assign(this, { _text: lines, _choices: choices || [], _time: time === undefined ? -1 : time });
        this.refresh();
        this.show();
        this._shown = true;
        if (this._choices.length) { this.select(0); this.activate(); } else { this.deselect(); this.deactivate(); }
    };
    Window_PerploAsk.prototype.refresh = function () {
        Window_Command.prototype.refresh.call(this);
        const c = this.contents, cw = this.contentsWidth();
        c.fontSize = 20; c.textColor = GOLD();
        c.drawText(this._text[0], 0, 4, cw, 30, 'center');
        c.fontSize = 17; c.textColor = '#e2e2e2';
        c.drawText(this._text[1] || '', 0, 38, cw, 26, 'center');
        if (this._time >= 0) { // the time left, as a bar
            c.fillRect(20, 84, cw - 40, 8, 'rgba(255,255,255,0.12)');
            c.fillRect(20, 84, Math.round((cw - 40) * this._time), 8, GOLD());
        }
    };
    Window_PerploAsk.prototype.tick = function (time) { this._time = time; this.refresh(); };

    function Scene_PerploControls() { this.initialize.apply(this, arguments); }
    Scene_PerploControls.prototype = Object.create(Scene_MenuBase.prototype);
    Scene_PerploControls.prototype.constructor = Scene_PerploControls;
    Scene_PerploControls.prototype.create = function () {
        Scene_MenuBase.prototype.create.call(this);
        this._device = device(); // it opens on the device in use
        const W = Graphics.boxWidth, H = Graphics.boxHeight, top = 76, foot = 62, M = 8, L = 380;
        this._headWindow = new Window_Base(M, M, W - 2 * M, top - M);
        this._listWindow = new Window_PerploControls(M, top + M, L, H - top - foot - 3 * M);
        this._deviceWindow = new Window_PerploDevice(M * 2 + L, top + M, W - 3 * M - L, H - top - foot - 3 * M);
        this._footWindow = new Window_Base(M, H - foot - M, W - 2 * M, foot);
        this._askWindow = new Window_PerploAsk();
        this._askWindow._perploPop = true; // over the veil (PERPLO_MENU_CORE)
        this._askWindow._perploWhen = () => this._askWindow._shown; // PERPLO_MENU_CORE fades it in and out
        const w = this._listWindow;
        w.setDevice(this._device);
        w.setHandler('ok', this.onOk.bind(this));
        w.setHandler('cancel', this.popScene.bind(this));
        w.setHandler('pageup', () => this.flip());
        w.setHandler('pagedown', () => this.flip());
        [this._headWindow, w, this._deviceWindow, this._footWindow, this._askWindow].forEach(x => this.addWindow(x));
        // a red notice that drops in at the bottom (a key already taken, or reserved), over everything
        this._warn = new Sprite(new Bitmap(Graphics.width, 44));
        this._warn.y = Graphics.height;
        this._warnT = 0;
        this.addChild(this._warn);
        this.drawHead();
        this.drawFoot();
    };
    Scene_PerploControls.prototype.flip = function () {
        this._device = this._device === 'gamepad' ? 'keyboard' : 'gamepad'; // (the list already played its sound)
        this._listWindow.setDevice(this._device);
        this._listWindow.activate();
        this.drawHead();
        this.drawFoot();
    };
    Scene_PerploControls.prototype.drawHead = function () {
        const h = this._headWindow, c = h.contents, cw = h.contentsWidth();
        c.clear();
        c.fontSize = 22; c.textColor = GOLD();
        c.drawText(P.title.toUpperCase(), 4, 0, 200, 32);
        const tabs = [['keyboard', 'Teclado'], ['gamepad', 'Mando']], tw = 150, x0 = (cw - tw * 2) / 2;
        tabs.forEach(([dev, name], i) => {
            const on = dev === this._device, x = x0 + i * tw;
            if (on) { c.fillRect(x, 0, tw - 8, 32, 'rgba(233,195,73,0.22)'); c.fillRect(x, 30, tw - 8, 2, GOLD()); }
            c.fontSize = 19; c.textColor = on ? GOLD() : '#c6c6c6';
            c.drawText(name, x, 0, tw - 8, 32, 'center');
        });
        c.fontSize = 14; c.textColor = '#9aa0bf';
        c.drawText(pads().length ? 'Mando conectado' : 'Sin mando', cw - 180, 0, 176, 32, 'right');
    };
    // The red notice at the bottom: it rises in, stays a moment and goes down again.
    Scene_PerploControls.prototype.warn = function (text) {
        const b = this._warn.bitmap, W = b.width;
        b.clear();
        b.fillRect(0, 0, W, 44, 'rgba(150,20,24,0.92)');
        b.fillRect(0, 0, W, 2, '#ff8a80');
        b.fontSize = 19; b.textColor = '#ffffff';
        b.drawText(text, 12, 0, W - 24, 44, 'center');
        this._warnT = 150;
    };
    Scene_PerploControls.prototype.updateWarn = function () {
        const w = this._warn, H = Graphics.height, to = this._warnT > 0 ? H - 44 : H;
        if (this._warnT > 0) this._warnT--;
        w.y += Math.sign(to - w.y) * Math.min(Math.abs(to - w.y), 6);
    };
    Scene_PerploControls.prototype.drawFoot = function (notice) {
        const f = this._footWindow, c = f.contents;
        c.clear();
        if (notice) { c.fontSize = 17; c.textColor = '#ff8a80'; return c.drawText(notice, 0, 0, f.contentsWidth(), 28, 'center'); }
        let x = 4;
        [['ok', 'Cambiar'], ['escape', 'Volver'], ['pageup', ''], ['pagedown', 'Teclado / Mando']].forEach(([s, text]) => {
            x += cap(c, glyph(s), x, 2, 24) + 6;
            if (text) { c.fontSize = 15; c.textColor = '#c6c6c6'; c.drawText(text, x, 2, 160, 24); x += Math.ceil(c.measureTextWidth(text)) + 22; }
        });
    };
    Scene_PerploControls.prototype.onOk = function () {
        const w = this._listWindow, a = w.action();
        if (!a) { // «Restaurar»: this device as it was
            if (this._device === 'gamepad') use(B.keys, DEFAULT.pad); else use(DEFAULT.keys, B.pad);
            B.saved = true;
            SoundManager.playOk();
            w.refresh();
            this._deviceWindow._dirty = true;
            return w.activate();
        }
        if (w.fixedRow(w.index())) {
            const alias = PAD_ALIAS[a[0]], by = alias && ACTIONS.find(x => x[0] === alias);
            SoundManager.playBuzzer();
            this.drawFoot(by ? 'En el mando lo hace el botón de «' + labelOf(by) + '»: cámbialo allí' : 'En el mando se mueve con la cruceta o el stick: no se cambian');
            this._noticeT = 150;
            return w.activate();
        }
        w.deactivate(); // while waiting, the cursor does not move (the pad or a touch would take it to «Restaurar»)
        Object.assign(wait, { on: true, code: undefined, button: undefined, pads: padButtons(), t: P.waitTicks });
        this._askWindow.ask([labelOf(a), this._device === 'gamepad' ? 'Pulsa un botón del mando' : 'Pulsa una tecla'], [], 1);
        w.refresh();
    };
    Scene_PerploControls.prototype.update = function () {
        if (wait.on) this.listen();
        if (this._noticeT > 0 && --this._noticeT === 0) this.drawFoot();
        this.updateWarn();
        const a = this._listWindow.active || wait.on ? this._listWindow.action() : this._deviceWindow._action; // waiting: the row being changed
        this._deviceWindow.show2(this._device, a && a[0]);
        Scene_MenuBase.prototype.update.call(this);
    };
    // Waiting: a key (keyboard tab) or a pad button that was up when it began (pad tab); Esc or the time out leave it.
    Scene_PerploControls.prototype.listen = function () {
        const act = this._listWindow.action();
        if (!act) return this.endWait();
        const pad = this._device === 'gamepad', now = padButtons(), s = act[0];
        now.forEach((btns, p) => btns.forEach((down, i) => { if (down && !(wait.pads[p] || [])[i] && wait.button === undefined) wait.button = i; }));
        wait.pads = now;
        wait.t--;
        if (wait.t % 6 === 0) this._askWindow.tick(Math.max(0, wait.t / P.waitTicks));
        if (wait.code === 27 || wait.t <= 0) return this.endWait();
        const code = pad ? wait.button : wait.code;
        if (code === undefined) { wait.code = undefined; wait.button = undefined; return; }
        const fixed = pad ? FIXED_PAD : FIXED_KEYS, binding = pad ? B.pad : B.keys;
        const name = pad ? padName(code) : Core.keyName(code), other = Core.holder(binding, s, code);
        // reserved, or already another action's (12-10-2026: never taken from it): the red notice, and it goes on waiting
        if (fixed.includes(code) || other) {
            SoundManager.playBuzzer();
            this.warn(other ? name + ' ya la usa «' + labelOf(ACTIONS.find(x => x[0] === other)) + '»: elige otra' : name + ' está reservada (abre los menús o mueve)');
            wait.code = wait.button = undefined;
            return;
        }
        wait.on = false;
        this.commit(s, code, pad);
    };
    Scene_PerploControls.prototype.commit = function (s, code, pad) {
        if (pad) use(B.keys, Core.assign(B.pad, s, code)); else use(Core.assign(B.keys, s, code), B.pad);
        B.saved = true;
        SoundManager.playOk();
        this.endWait();
    };
    Scene_PerploControls.prototype.endWait = function () {
        wait.on = false;
        Input.clear();
        this._askWindow.deactivate();
        this._askWindow._shown = false;
        if (!this._askWindow._perploWhen) this._askWindow.hide(); // without PERPLO_MENU_CORE, at once
        this._listWindow.refresh();
        this._listWindow.activate();
        this._deviceWindow._dirty = true;
        this.drawFoot();
    };
    Scene_PerploControls.prototype.terminate = function () {
        Scene_MenuBase.prototype.terminate.call(this);
        wait.on = false;
        ConfigManager.save();
    };
    window.Window_PerploControls = Window_PerploControls;
    window.Scene_PerploControls = Scene_PerploControls;
    PERPLO.Controls = { VERSION: '2.2.0', API_VERSION: 2, title: P.title, binding: B, DEFAULT, device, glyph, glyphIcon, padLayout, layouts: PAD_LAYOUTS, rumble,
        setIconSource: fn => { iconSource = typeof fn === 'function' ? fn : () => null; }, lastDevice: () => last, capturing: () => wait.on };
})();

// ---- boot.js
// In the game (not in the tests): the pieces that change MV are switched on now, while the plugins load.
(function () {
    'use strict';
    if (typeof Game_Map === 'undefined') return;
    ['mv/zoom', 'mv/images', 'mv/perf', 'mv/screen', 'mv/fonts', 'mv/limits', 'mv/save', 'mv/windows', 'mv/battle', 'mv/touch', 'mv/pad', 'mv/compat', 'mv/preload'].forEach(PERPLO.Core.require);
})();
