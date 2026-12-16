//=============================================================================
// PERPLO_MENU_CORE.js
//=============================================================================

/*:
 * @plugindesc v1.44.0 - Pantalla de título y dos menús: el de juego (Enter) entra directo en
 * Objetos, Magia, Acciones y Equipo; el de pausa (Esc) guarda y sale.
 * @author PERPLO™
 *
 * @param GrupoTeclas
 * @text ════════ TECLAS Y MANDO ════════
 * @desc Cómo se abren los dos menús desde el mapa.
 * @default
 *
 * @param Tecla del menú de juego
 * @parent GrupoTeclas
 * @type number
 * @desc Código de la tecla que abre el menú de juego en el mapa, donde ya no
 * sirve para interactuar. 13 = Enter. Espacio y Z siguen interactuando.
 * @default 13
 *
 * @param Tecla de la pausa
 * @parent GrupoTeclas
 * @type number
 * @desc Código de la única tecla que abre la pausa en el mapa. 27 = Esc.
 * X, Insert y el 0 del teclado numérico quedan libres en el mapa.
 * @default 27
 *
 * @param Botón del mando: juego
 * @parent GrupoTeclas
 * @type number
 * @desc Botón del mando estándar que abre el menú de juego. 9 = Start.
 * @default 9
 *
 * @param Botón del mando: pausa
 * @parent GrupoTeclas
 * @type number
 * @desc Botón del mando estándar que abre el menú de pausa, como Esc.
 * 8 = Select (Back).
 * @default 8
 *
 * @param GrupoJuego
 * @text ════════ MENÚ DE JUEGO (ENTER) ════════
 * @desc Las pantallas por las que se pasa con Q y E: su nombre y su icono.
 * @default
 *
 * @param Nombre de Objetos
 * @parent GrupoJuego
 * @desc Nombre de la pestaña. Vacío = el de la base de datos.
 * @default Objetos
 *
 * @param Icono de Objetos
 * @parent GrupoJuego
 * @type number
 * @desc Índice del icono en el IconSet. 0 = sin icono.
 * @default 32
 *
 * @param Nombre de Habilidades
 * @parent GrupoJuego
 * @text Nombre de Magia
 * @desc Nombre de la pestaña de las teclas de hechizos y de toda la magia aprendida («Ver más»). Vacío = el de la base de datos.
 * @default Magia
 *
 * @param Icono de Habilidades
 * @parent GrupoJuego
 * @type number
 * @desc Índice del icono en el IconSet. 0 = sin icono.
 * @default 34
 *
 * @param Nombre de Equipo
 * @parent GrupoJuego
 * @desc Nombre de la pestaña. Vacío = el de la base de datos.
 * @default Equipo
 *
 * @param Icono de Equipo
 * @parent GrupoJuego
 * @type number
 * @desc Índice del icono en el IconSet. 0 = sin icono.
 * @default 35
 *
 * @param Equipo con Formación
 * @parent GrupoJuego
 * @type select
 * @option Solo dentro de Formación
 * @value formation
 * @option También en su pestaña
 * @value both
 * @desc Con Formación en la barra (dos o más en el grupo), el equipo de
 * cada uno, el líder incluido, se ve eligiéndolo allí, y la pestaña Equipo
 * no sale. Sin Formación, la pestaña Equipo vuelve sola.
 * @default formation
 *
 * @param Nombre de Formación
 * @parent GrupoJuego
 * @desc Nombre de la pestaña. Vacío = el de la base de datos. Solo sale con
 * dos o más personajes en el grupo.
 * @default Formación
 *
 * @param Icono de Formación
 * @parent GrupoJuego
 * @type number
 * @desc Índice del icono en el IconSet. 0 = sin icono.
 * @default 36
 *
 * @param Nombre de Movimientos
 * @parent GrupoJuego
 * @text Nombre de Acciones
 * @desc Nombre de la pestaña de las teclas de acción de SAOR DOMINA: los movimientos
 * (Mayús: rodar, dash...; el ataque especial) y los objetos especiales. Solo sale con SAOR DOMINA.
 * @default Acciones
 *
 * @param Icono de Movimientos
 * @parent GrupoJuego
 * @type number
 * @desc Índice del icono en el IconSet. 0 = sin icono (un rombo dorado).
 * @default 0
 *
 * @param Tamaño de los iconos de objetos
 * @parent GrupoJuego
 * @type number
 * @min 32
 * @max 72
 * @desc Lado en píxeles de cada icono en la cuadrícula de Objetos. 64 = el
 * doble del tamaño normal.
 * @default 64
 *
 * @param Iconos de los atributos
 * @parent GrupoJuego
 * @desc Iconos delante de cada atributo en Equipo, en el orden de la base de
 * datos (Vida, Energía, y los seis siguientes), separados por comas. 0 = sin icono.
 * @default 0,0,0,0,0,0,0,0
 *
 * @param Carpeta de los busts
 * @parent GrupoJuego
 * @desc Carpeta de los retratos de cuerpo entero. Cada uno se llama
 * bust_<nombre del personaje>.png. Sin bust, se usa la cara.
 * @default img/busts/
 *
 * @param GrupoPausa
 * @text ════════ MENÚ DE PAUSA (ESC) ════════
 * @desc El recuadro del centro, con el juego en pausa detrás.
 * @default
 *
 * @param Título de la pausa
 * @parent GrupoPausa
 * @desc Texto grande sobre el recuadro. Vacío = sin título.
 * @default PAUSA
 *
 * @param Texto de Volver
 * @parent GrupoPausa
 * @desc El primer comando: cierra la pausa (igual que Esc).
 * @default Volver al juego
 *
 * @param Icono de Volver
 * @parent GrupoPausa
 * @type number
 * @desc Índice del icono en el IconSet. 0 = sin icono.
 * @default 36
 *
 * @param Icono de Guardar
 * @parent GrupoPausa
 * @type number
 * @desc Índice del icono en el IconSet. 0 = sin icono.
 * @default 0
 *
 * @param Icono de Opciones
 * @parent GrupoPausa
 * @type number
 * @desc Índice del icono en el IconSet. 0 = sin icono.
 * @default 33
 *
 * @param Icono de Salir
 * @parent GrupoPausa
 * @type number
 * @desc Índice del icono en el IconSet. 0 = sin icono.
 * @default 0
 *
 * @param Pregunta al salir
 * @parent GrupoPausa
 * @desc Lo que pregunta el recuadro que sale al elegir Salir.
 * @default ¿Estás seguro de salir?
 *
 * @param Texto de confirmar la salida
 * @parent GrupoPausa
 * @desc La respuesta que sale.
 * @default Sí
 *
 * @param Texto de no salir
 * @parent GrupoPausa
 * @desc La respuesta que se queda (es la que está elegida al abrirse).
 * @default No
 *
 * @param Al confirmar la salida
 * @parent GrupoPausa
 * @type select
 * @option Ir a la pantalla de título
 * @value title
 * @option Cerrar el juego
 * @value close
 * @desc Qué pasa cuando se contesta que sí.
 * @default title
 *
 * @param GrupoTitulo
 * @text ════════ PANTALLA DE TÍTULO ════════
 * @desc El fondo es el del proyecto (sus imágenes de título o las capas de
 * otro plugin); encima, el título, el menú en el centro y las teclas abajo.
 * @default
 *
 * @param Subtítulo
 * @parent GrupoTitulo
 * @desc Debajo del título del juego (Base de datos > Sistema). Vacío = nada.
 * @default
 *
 * @param Línea pequeña
 * @parent GrupoTitulo
 * @desc Una línea pequeña bajo el subtítulo (la versión, el ©...). Vacío = nada.
 * @default
 *
 * @param Texto para empezar
 * @parent GrupoTitulo
 * @desc Parpadea bajo el menú mientras espera a que se pulse para abrirlo.
 * {ok} es la tecla de aceptar (J, o ✕ en el mando). Vacío = nada.
 * @default Pulsa {ok}
 *
 * @param Créditos
 * @parent GrupoTitulo
 * @type note
 * @desc El texto de Créditos, una línea por renglón. Una línea que empieza
 * por # va en dorado (un apartado). Si no cabe, se desliza solo.
 * @default "Un juego de PERPLO™\n\n# Hecho con\nRPG Maker MV"
 *
 * @param GrupoAspecto
 * @text ════════ ASPECTO ════════
 * @desc Colores de los menús (estilo «Retro Orchestra»: azul real y oro).
 * @default
 *
 * @param Color dorado
 * @parent GrupoAspecto
 * @desc Ya no se usa: los colores salen de la skin que se elige en Opciones → Interfaz.
 * @default #e9c349
 *
 * @param Color de los paneles
 * @parent GrupoAspecto
 * @desc Ya no se usa: los colores salen de la skin que se elige en Opciones → Interfaz.
 * @default #0d1a70
 *
 * @param Oscurecer el fondo
 * @parent GrupoAspecto
 * @type number
 * @min 0
 * @max 255
 * @desc Cuánto se oscurece el mapa detrás de los menús (0-255).
 * @default 150
 *
 * @help
 * =============================================================================
 * QUÉ HACE
 * =============================================================================
 * Cambia el menú de RPG Maker por dos, cada uno con su tecla:
 *
 *   Enter (mando: Start)  el menú de juego. Entra directo en las pantallas:
 *                         Objetos, Magia, Acciones y Equipo; con dos o más
 *                         personajes, Formación en lugar de Equipo (el
 *                         equipo de cada uno se ve allí; parámetro «Equipo
 *                         con Formación»). Arriba, las pestañas; Q y E
 *                         (L1 y R1) pasan de una a otra. Tab cambia de
 *                         personaje. Abre en la última usada.
 *   Esc (mando: Select)   el menú de pausa: un recuadro en el centro con
 *                         Volver al juego, Guardar, Opciones y Salir al
 *                         título, y el oro debajo.
 *
 * En el mapa solo esas dos teclas abren menús, y dentro de ellos ni aceptan
 * ni cancelan: Enter (Start) cierra el menú de juego desde cualquier página y
 * Esc (Select) cierra la pausa. Los controles (SAOR DOMINA): J (equis) acepta
 * e interactúa; K (en el mando, círculo) vuelve atrás. Mayús solo rueda.
 *
 * Cada pantalla enseña lo justo, y al elegir algo se abre lo demás:
 *   Objetos      la mochila de iconos grandes y lo que suma o hace lo que
 *                señalas. Al elegirlo, lo que se puede hacer con él (usar,
 *                aumentos…); si no hay nada, J no abre nada ni suena. Un
 *                objeto especial dice que se pone en una tecla en Acciones.
 *   Magia        las teclas de hechizos del personaje (SAOR DOMINA: Y e I) y
 *                «Ver más»: toda su magia (las habilidades con Tipo de golpe
 *                «Ataque mágico»), con la carta de la señalada al lado.
 *                Al elegir una tecla, lo que le cabe; al elegir algo, su
 *                carta, y J lo pone en esa tecla. Se guarda con la partida.
 *   Acciones     las teclas de movimiento (Esquiva, Ataque especial) y las
 *                de objetos especiales (T y U: boomerang, arco…), con una
 *                vista previa.
 *   Equipo       el personaje con su bust, sus ranuras y sus atributos. Al
 *                elegir una ranura, lo que le cabe, con su descripción, su
 *                durabilidad en una barra y lo que cambia cada atributo.
 *                «Quitar» lleva su icono y su texto.
 *
 * Una ranura o tecla sin nada que poner no se abre (ni suena).
 *   Formación    una tarjeta con bust por personaje; la del líder lo dice.
 *                Al elegir uno, encima, su pantalla de Equipo: la misma
 *                del jugador, que se usa igual. Lo que añadan otros
 *                plugins (DOMINA_COMPANIONS: las órdenes de un compañero)
 *                es otra página, con el aspecto de Opciones: Q y E pasan
 *                de una a otra; izquierda, derecha o J cambian un valor;
 *                K vuelve. El orden del grupo no se cambia aquí: lo hace
 *                Tab en el mapa. El menú de juego abre siempre con el
 *                líder.
 *
 * Un texto que no cabe en su sitio (la ayuda de Opciones) no se estrecha:
 * empieza a la izquierda y se desliza hasta su final, y su principio vuelve
 * a entrar por la derecha, en bucle.
 *
 * Nada muestra niveles, experiencia ni clases.
 *
 * La pantalla de título: el fondo del proyecto (sus imágenes de título o las
 * capas de otro plugin), el título del juego en oro si la base de datos lo
 * dibuja, el subtítulo y la línea pequeña (parámetros), y en el centro Nueva
 * partida, Continuar (la última partida guardada, sin pasar por la lista),
 * Cargar partida, Opciones, Créditos (el texto del parámetro) y Salir.
 * Continuar y Cargar solo salen si hay partidas guardadas. Mientras el menú
 * espera para abrirse, parpadea «Pulsa J». Los iconos de sus comandos (y de
 * la pausa y el menú de muerte) se eligen en el editor F7 de SAOR DOMINA,
 * pestaña Menús; sin icono, un rombo dorado.
 * El menú de muerte de SAOR DOMINA también lleva este aspecto.
 *
 * Aspecto: paneles azules con doble borde dorado y cursor dorado, dibujados
 * detrás de las ventanas de siempre (la windowskin del proyecto no cambia).
 * Busts: img/busts/bust_<nombre>.png.
 *
 * =============================================================================
 * CONVIVENCIA CON OTROS PLUGINS
 * =============================================================================
 * Las pantallas son las de siempre, por dentro: las de YEP_ItemCore (con sus
 * categorías, imágenes, durabilidad y aumentos), PERPLO_SKILLS_CORE,
 * YEP_EquipCore (y sus requisitos) y YEP_SaveCore. Opciones es propia: cinco
 * pestañas (Vídeo, Audio, Juego, Controles e Interfaz) que se guardan con
 * PERPLO_CONTROLS, que va antes. Este
 * plugin cambia cómo se abren, dónde van sus ventanas y cómo se ven. La
 * pausa es el menú de MV: un comando que otro plugin añada al menú sale en
 * ella. Qué pantallas
 * hay lo decide la base de datos (Sistema > Comandos del menú); Habilidades
 * necesita SAOR DOMINA. Si el menú está prohibido («Cambiar acceso al menú»,
 * o SAOR DOMINA mientras congela o en una muerte), no se abre ninguno.
 *
 * La pantalla de título convive con MOG_TitleLayers (sus capas son el fondo),
 * SRD_PressStart (su espera es el «Pulsa J», solo la primera vez) y el editor
 * de ventanas de SRD_SuperToolsEngine (este menú se guarda con su propio
 * nombre, Window_PerploTitle).
 *
 * No toca ningún método que SAOR DOMINA parchee. Va después de los YEP en la
 * lista de plugins.
 */

var PERPLO = PERPLO || {};

(function () {
    'use strict';

    //-------------------------------------------------------------------------
    // Núcleo sin RPG Maker (para las pruebas)
    //-------------------------------------------------------------------------
    const sign = v => (v > 0 ? '+' : '') + v;
    const Core = PERPLO.MenuCore = {
        // The page after (dir 1) or before (dir -1) this one, going round. An unknown one: the first.
        cycle(ids, id, dir) {
            const i = ids.indexOf(id);
            return i < 0 ? ids[0] : ids[(i + dir + ids.length) % ids.length];
        },
        // The motion of every transition: quick at first, soft at the end (0..1 -> 0..1).
        ease: t => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3),
        // An image as big as fits a box, keeping its shape.
        fit(w, h, bw, bh) { const k = Math.min(bw / w, bh / h); return { w: Math.round(w * k), h: Math.round(h * k) }; },
        // A value one step closer to where it goes (the fades of the pop-ups).
        toward: (v, to, step) => (v < to ? Math.min(to, v + step) : Math.max(to, v - step)),
        // Where a text `over` px too wide starts, t frames after it appeared: still `hold` frames, a pixel a frame to its
        // end, still `hold` frames there, and again from the start.
        marqueeX: (t, over, hold) => 0 - Math.max(0, Math.min(over, (over ? t % (2 * hold + over) : 0) - hold)),
        // How far a text that goes round has slid, t frames after it appeared: still `hold` frames, then a pixel a frame
        // for `loop` (its width and the gap after it), when its copy behind it is where it began; and again.
        tickerX: (t, loop, hold) => (loop ? Math.max(0, t % (hold + loop) - hold) : 0),
        // The registries: a new page of the game menu, or a new option, checked and put in its place. Each gives the text
        // of what is wrong, or null when it went in.
        // A page: {id, scene: () => SceneClass, name, icon, order, actor, when, main, layout}; by `order` (10, 20...).
        addPage(list, def) {
            if (!def || typeof def.id !== 'string' || !def.id) return 'falta «id»';
            if (list.some(p => p.id === def.id)) return 'ya hay una página «' + def.id + '»';
            if (typeof def.scene !== 'function') return 'la página «' + def.id + '» necesita «scene»: una función que dé su escena';
            const order = Number.isFinite(def.order) ? def.order : (list.length ? list[list.length - 1].order + 10 : 10);
            const at = list.findIndex(p => p.order > order);
            list.splice(at < 0 ? list.length : at, 0, Object.assign({ main: [], actor: false, when: () => true, layout: () => {} }, def, { order }));
            return null;
        },
        // An option of a tab of Opciones ([id, name, rows]): {key, label, help, values | slider | action, def, when,
        // enabled}, or a title {header}. where: {after: key or title} or {before: …}; else at the end of the tab.
        addOption(tabs, tab, option, where) {
            const t = tabs.find(x => x[0] === tab);
            if (!t) return 'no hay pestaña «' + tab + '» (hay ' + tabs.map(x => x[0]).join(', ') + ')';
            if (!option || (!option.header && typeof option.key !== 'string')) return 'una opción necesita «key» (o «header», para un título)';
            if (option.key && tabs.some(x => x[2].some(o => o.key === option.key))) return 'ya hay una opción «' + option.key + '»';
            if (!option.header && typeof option.label !== 'string') return 'la opción «' + option.key + '» necesita «label»';
            if (!option.header && !(option.values || option.slider || option.action)) return 'la opción «' + option.key + '» necesita values, slider o action';
            const w = where || {}, ref = w.after || w.before, rows = t[2], i = ref ? rows.findIndex(o => o.key === ref || o.header === ref) : -1;
            if (ref && i < 0) return 'no hay «' + ref + '» en la pestaña ' + tab;
            rows.splice(ref ? i + (w.after ? 1 : 0) : rows.length, 0, option);
            return null;
        },
        // What a piece of equipment adds: [parameter, amount] for each parameter it changes.
        gains: params => params.map((v, i) => [i, v]).filter(p => p[1] !== 0),
        // What an item does, as [what, how much] lines, from its effects. T names things: hp, mp, tp, add, remove,
        // learn, state(id), param(id), skill(id). Effects the list does not know are left out.
        effects(list, T) {
            const out = [];
            list.forEach(e => {
                if (e.code === 11 || e.code === 12) { // recover HP / MP: a share of the maximum and a fixed amount
                    const how = [e.value1 ? sign(Math.round(e.value1 * 100)) + ' %' : '', e.value2 ? sign(e.value2) : ''].filter(Boolean).join(' ');
                    if (how) out.push([e.code === 11 ? T.hp : T.mp, how]);
                } else if (e.code === 13 && e.value1) out.push([T.tp, sign(e.value1)]);
                else if ((e.code === 21 || e.code === 22) && T.state(e.dataId)) out.push([e.code === 21 ? T.add : T.remove, T.state(e.dataId)]);
                else if (e.code === 42 && e.value1) out.push([T.param(e.dataId), sign(e.value1)]);
                else if (e.code === 43 && T.skill(e.dataId)) out.push([T.learn, T.skill(e.dataId)]);
            });
            return out;
        }
    };

    if (typeof Scene_Map === 'undefined') return; // Node: only the core, for the tests

    const VERSION = '1.44.0', API_VERSION = 3;
    const diag = (level, text, data) => (window.PERPLO.Diagnostics ? PERPLO.Diagnostics[level]('MENU', text, data) : console.warn('[PERPLO MENU] ' + text, data || ''));
    const emit = (type, detail) => { if (window.PERPLO.Events) PERPLO.Events.emit(type, detail); };
    if (PERPLO.provide) PERPLO.provide('PERPLO_MENU_CORE', VERSION, API_VERSION, ['menu.pages.register', 'menu.options.register', 'menu.options.sections', 'theme.tokens.v2', 'menu.scenes.style', 'menu.keycaps', 'menu.person.sections']);
    if (PERPLO.need) PERPLO.need('PERPLO_CONTROLS', 2, 'PERPLO_MENU_CORE');

    //-------------------------------------------------------------------------
    // Parámetros
    //-------------------------------------------------------------------------
    const params = PluginManager.parameters('PERPLO_MENU_CORE');
    const num = (key, def) => (params[key] === undefined || params[key] === '' ? def : Number(params[key]));
    const text = (key, def) => (params[key] === undefined ? def : String(params[key]));
    const hex = (key, def) => (/^#[0-9a-f]{6}$/i.test(params[key] || '') ? params[key] : def);
    const P = {
        key: num('Tecla del menú de juego', 13),
        pauseKey: num('Tecla de la pausa', 27),
        padGame: num('Botón del mando: juego', 9),
        padPause: num('Botón del mando: pausa', 8),
        icons: {
            item: num('Icono de Objetos', 32), skill: num('Icono de Habilidades', 34), moves: num('Icono de Movimientos', 0), equip: num('Icono de Equipo', 35), formation: num('Icono de Formación', 36),
            cancel: num('Icono de Volver', 36), save: num('Icono de Guardar', 0), options: num('Icono de Opciones', 33), gameEnd: num('Icono de Salir', 0)
        },
        names: {
            item: text('Nombre de Objetos', 'Objetos'), skill: text('Nombre de Habilidades', 'Magia'), moves: text('Nombre de Movimientos', 'Acciones'), equip: text('Nombre de Equipo', 'Equipo'),
            formation: text('Nombre de Formación', 'Formación')
        },
        equipWithFormation: text('Equipo con Formación', 'formation') === 'both', // (1.42.0) the Equipo tab beside Formación
        exit: { ask: text('Pregunta al salir', '¿Estás seguro de salir?'), yes: text('Texto de confirmar la salida', 'Sí'), no: text('Texto de no salir', 'No'), mode: text('Al confirmar la salida', 'title') },
        itemIcon: Math.max(32, Math.min(72, num('Tamaño de los iconos de objetos', 64))),
        paramIcons: text('Iconos de los atributos', '0,0,0,0,0,0,0,0').split(',').map(n => Number(n) || 0),
        bustDir: text('Carpeta de los busts', 'img/busts/').replace(/\\/g, '/').replace(/\/?$/, '/'),
        title: text('Título de la pausa', 'PAUSA'),
        subtitle: text('Subtítulo', ''),
        small: text('Línea pequeña', ''),
        prompt: text('Texto para empezar', 'Pulsa {ok}'),
        credits: (() => { try { return JSON.parse(params['Créditos']); } catch (e) { return 'Un juego de PERPLO™\n\n# Hecho con\nRPG Maker MV'; } })(),
        back: text('Texto de Volver', 'Volver al juego') || 'Volver al juego',
        gold: hex('Color dorado', '#e9c349'),
        panel: hex('Color de los paneles', '#0d1a70'),
        dim: Math.max(0, Math.min(255, num('Oscurecer el fondo', 150)))
    };
    const rgba = (h, a) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${a})`;
    const shade = (h, k) => '#' + [1, 3, 5].map(i => Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k)).toString(16).padStart(2, '0')).join('');
    // A setting of the options (kept by PERPLO_CONTROLS in config.rpgsave), or its default.
    const opt = (k, d) => (window.PERPLO.Config ? PERPLO.Config.get(k, d) : d);
    // The name of the key or the pad button of an action on the device in use (PERPLO_CONTROLS), or `def`.
    const glyphOf = (symbol, def) => (PERPLO.Controls && PERPLO.Controls.glyph ? PERPLO.Controls.glyph(symbol) : def);
    // The skins of the interface (Options → Interfaz → Skin): each one a whole palette of its own, so none looks like
    // another: bg (the panels), border, accent (titles, the tab and the number in use), text, muted (secondary text) and
    // sel (the highlight of what is chosen: the cursor and the lit choices). Named after gems and materials.
    const SKIN_LIST = [
        { id: 'zafiro', name: 'Zafiro', bg: '#071f4a', border: '#2aa7e8', accent: '#6fd8ff', text: '#e6f4ff', muted: '#8fb3d6', sel: '#1ba0e0', about: 'Azul marino profundo y acentos cian. Clásico, elegante y confiable.' },
        { id: 'rubi', name: 'Rubí', bg: '#4a0a24', border: '#ff2d6f', accent: '#ff7aa8', text: '#ffe8ef', muted: '#d99ab0', sel: '#ff2d6f', about: 'Rojo intenso y acentos rosa magenta. Vibrante y enérgico.' },
        { id: 'jade', name: 'Jade', bg: '#103a42', border: '#52d6b8', accent: '#a6f5e0', text: '#e8fff9', muted: '#8cc4b8', sel: '#2fc7a4', about: 'Verde celadón y acentos menta. Sereno, natural y equilibrado.' },
        { id: 'onix', name: 'Ónix', bg: '#14161c', border: '#8c93a3', accent: '#d9dde6', text: '#f1f2f6', muted: '#8e93a0', sel: '#c4c9d4', about: 'Negros y grises fríos. Minimalista y moderno.' },
        { id: 'amatista', name: 'Amatista', bg: '#2c0f55', border: '#a64dff', accent: '#dba2ff', text: '#f6ecff', muted: '#b99edb', sel: '#b44dff', about: 'Violeta místico y acentos lila. Mágico y sofisticado.' },
        { id: 'ambar', name: 'Ámbar', bg: '#4a3000', border: '#ffb21f', accent: '#ffd66b', text: '#fff5de', muted: '#cfb584', sel: '#ffb21f', about: 'Dorado miel y naranjas cálidos. Luminoso y acogedor.' },
        { id: 'esmeralda', name: 'Esmeralda', bg: '#053d1a', border: '#22e07a', accent: '#78ffb4', text: '#e4fff0', muted: '#86c9a2', sel: '#19d96c', about: 'Verde esmeralda intenso. Fresco, vital y refinado.' },
        { id: 'cobalto', name: 'Cobalto', bg: '#14186e', border: '#4a5cff', accent: '#9aa8ff', text: '#eaecff', muted: '#9aa0d8', sel: '#5468ff', about: 'Azul cobalto eléctrico. Moderno, enérgico y audaz.' },
        { id: 'granate', name: 'Granate', bg: '#340a12', border: '#a3202f', accent: '#e07a86', text: '#fbe6e8', muted: '#c79097', sel: '#c2314a', about: 'Rojo vino profundo. Serio, elegante e imponente.' },
        { id: 'marfil', name: 'Marfil', bg: '#403a2a', border: '#e6dcb4', accent: '#f6edcf', text: '#fbf6e6', muted: '#bdb391', sel: '#e8d9a0', about: 'Tonos claros y cálidos. Limpio, elegante y atemporal.' },
        { id: 'bronce', name: 'Bronce', bg: '#2f2a22', border: '#b8793a', accent: '#dc9a5e', text: '#f6e6d4', muted: '#b99872', sel: '#cd7f32', about: 'Tonos tierra y cobre. Rústico y sólido.' },
        { id: 'plata', name: 'Plata', bg: '#222a38', border: '#aab7cc', accent: '#deeaff', text: '#eef3fb', muted: '#94a3bb', sel: '#9fc4ff', about: 'Grises metálicos y acentos hielo. Moderno y profesional.' },
        { id: 'turmalina', name: 'Turmalina', bg: '#2a1038', border: '#2ee6d0', accent: '#ff6cc0', text: '#fdebff', muted: '#c797c9', sel: '#35e0cf', about: 'Rosa y turquesa en equilibrio. Original y distintivo.' },
        { id: 'cobre', name: 'Cobre', bg: '#3d1c10', border: '#e0672f', accent: '#ffa062', text: '#fff0e6', muted: '#d2a58c', sel: '#ff7a3d', about: 'Naranjas terrosos y cobrizos. Cálido, rústico y robusto.' }
    ];
    const SKINS = {};
    SKIN_LIST.forEach(k => { SKINS[k.id] = k; });
    const SKIN_OLD = { carmesi: 'rubi', obsidiana: 'onix' }; // the names two of them had before
    const skinId = () => { const v = opt('frame', 'zafiro'); return SKINS[v] ? v : SKIN_OLD[v] || 'zafiro'; };
    const skin = () => SKINS[skinId()];
    const C = {
        up: '#7ee08a', down: '#ff8a80',
        get gold() { return skin().accent; }, // (the name it had: the accent of the skin)
        get goldDim() { return shade(skin().border, 0.62); },
        get border() { return skin().border; },
        get sel() { return skin().sel; },
        get silver() { return skin().muted; }, get muted() { return shade(skin().muted, 0.82); }, get text() { return skin().text; },
        get panelTop() { return shade(skin().bg, 1.15); }, get panelBottom() { return shade(skin().bg, 0.55); }
    };
    // The theme for any plugin: semantic colours of the skin in use (ask for «accent», not for a gold; C.gold and the
    // rest stay for the screens that still ask for them). themeChanged (PERPLO.Events) when the skin changes.
    const TOKENS = {
        panelTop: () => C.panelTop, panelBottom: () => C.panelBottom, panelInset: () => shade(skin().bg, 0.4),
        border: () => skin().border, borderSoft: () => C.goldDim, accent: () => skin().accent, accentSoft: () => rgba(skin().accent, 0.45),
        selection: () => skin().sel, text: () => skin().text, textMuted: () => C.muted, textDisabled: () => rgba(skin().text, 0.4),
        positive: () => C.up, negative: () => C.down, warning: () => '#ffc04d', keycap: () => shade(skin().bg, 1.6), keycapActive: () => skin().sel, veil: () => 'rgba(0,0,0,0.62)'
    };
    PERPLO.Theme = {
        token: name => (TOKENS[name] ? TOKENS[name]() : (diag('warn', 'Color de tema desconocido: «' + name + '»'), skin().text)),
        tokens: () => { const o = {}; Object.keys(TOKENS).forEach(k => { o[k] = TOKENS[k](); }); return o; },
        current: () => skinId(),
        list: () => SKIN_LIST.map(k => ({ id: k.id, name: k.name, about: k.about })),
        set: id => { if (!SKINS[id] || !window.PERPLO.Config) return false; PERPLO.Config.set('frame', id); return true; }
    };
    if (window.PERPLO.Config) {
        if (PERPLO.Config.addMigration) PERPLO.Config.addMigration(1, 'skins: «carmesi» es ahora «rubi» y «obsidiana», «onix»', s => { if (s && SKIN_OLD[s.frame]) s.frame = SKIN_OLD[s.frame]; });
        let shownSkin = null;
        PERPLO.Config.onApply(k => { if ((k === 'frame' || k === undefined) && skinId() !== shownSkin) { shownSkin = skinId(); emit('themeChanged', { id: shownSkin }); } });
    }
    const TOP = 56, M = 8; // the tab strip and the margin
    // The icons: the ones chosen in SAOR DOMINA's editor (F7 → Menús), or the parameters'.
    const look = () => (window.SAOR && SAOR.DOMINA && SAOR.DOMINA.API && SAOR.DOMINA.API.menuLook ? SAOR.DOMINA.API.menuLook() : {});
    const pickIcon = (mine, def) => (Number.isInteger(mine) ? mine : def);
    const iconOf = id => pickIcon((look().icons || {})[id], P.icons[id]);
    const paramIcon = i => pickIcon((look().paramIcons || [])[i], P.paramIcons[i] || 0);
    PERPLO.MenuDraw = { C, glyphOf, opt, defaults: { icons: P.icons, paramIcons: P.paramIcons, names: P.names } }; // for the screens of other PERPLO plugins and F7 (its preview of the menus)
    const area = () => ({ x: M, y: TOP + 4, w: Graphics.boxWidth - M * 2, h: Graphics.boxHeight - TOP - 4 - M }); // where the pages go

    //-------------------------------------------------------------------------
    // Dibujo: iconos, paneles, marcos, etiquetas y busts
    //-------------------------------------------------------------------------
    // An icon of the IconSet at any size, without blurring its pixels.
    function drawIcon(bitmap, index, x, y, size) {
        if (!(index > 0)) return;
        const set = ImageManager.loadSystem('IconSet'), w = Window_Base._iconWidth, h = Window_Base._iconHeight;
        const ctx = bitmap._context, smooth = ctx.imageSmoothingEnabled;
        ctx.imageSmoothingEnabled = false;
        bitmap.blt(set, index % 16 * w, Math.floor(index / 16) * h, w, h, x, y, size, size);
        ctx.imageSmoothingEnabled = smooth;
    }
    // A rectangle outline of width t.
    function outline(bitmap, x, y, w, h, t, color) {
        bitmap.fillRect(x, y, w, t, color);
        bitmap.fillRect(x, y + h - t, w, t, color);
        bitmap.fillRect(x, y, t, h, color);
        bitmap.fillRect(x + w - t, y, t, h, color);
    }
    // A window panel: deep blue from top to bottom and a double gold border.
    function panel(bitmap, x, y, w, h) {
        bitmap.gradientFillRect(x, y, w, h, C.panelTop, C.panelBottom, true);
        bitmap.fillRect(x + 3, y + 3, w - 6, 10, 'rgba(0,0,0,0.18)'); // a little inner shadow at the top
        outline(bitmap, x, y, w, h, 2, C.border);
        outline(bitmap, x + 4, y + 4, w - 8, h - 8, 1, C.goldDim);
    }
    // A panel sunk into another: darker, with a thin line.
    function inset(bitmap, x, y, w, h) {
        bitmap.fillRect(x, y, w, h, 'rgba(0,0,0,0.35)');
        outline(bitmap, x, y, w, h, 1, rgba(C.goldDim, 0.7));
    }
    // The icon chosen for the key or button of an action (F7 → Menús, PERPLO_CORE), or 0.
    const keyIcon = symbol => (symbol && PERPLO.Controls && PERPLO.Controls.glyphIcon ? PERPLO.Controls.glyphIcon(symbol) : 0);
    // How wide its keycap is: its icon, or its name in a box.
    const capWidth = (bitmap, label, symbol) => { if (keyIcon(symbol) > 0) return 24; bitmap.fontSize = 14; return Math.max(22, Math.ceil(bitmap.measureTextWidth(label)) + 10); };
    // A key in a small box, as in the prompts; with the action (symbol) whose key it is, its icon if it has one. Returns
    // its width.
    function keycap(bitmap, label, x, y, symbol) {
        const icon = keyIcon(symbol);
        if (icon > 0) { drawIcon(bitmap, icon, x, y - 1, 24); return 24; }
        bitmap.fontSize = 14;
        const w = Math.max(22, Math.ceil(bitmap.measureTextWidth(label)) + 10);
        bitmap.fillRect(x, y, w, 22, 'rgba(255,255,255,0.14)');
        outline(bitmap, x, y, w, 22, 1, C.silver);
        bitmap.textColor = '#ffffff';
        bitmap.drawText(label, x, y, w, 22, 'center');
        return w;
    }
    // The framed «label · value» boxes of a card, side by side. One with nothing to say is not drawn (a skill with no
    // cost has no «Coste» box), and the rest share the width.
    function statBoxes(bitmap, pairs, y, cw, valueColor, valueSize) {
        const shown = pairs.filter(p => p[1]), w = (cw - 8 * (shown.length - 1)) / (shown.length || 1);
        shown.forEach(([label, value, color], i) => {
            const x = i * (w + 8);
            inset(bitmap, x, y, w, 34);
            bitmap.fontSize = 15;
            bitmap.textColor = C.silver;
            bitmap.drawText(label, x + 10, y, w - 20, 34);
            bitmap.fontSize = valueSize;
            bitmap.textColor = color || valueColor;
            bitmap.drawText(value, x + 10, y, w - 20, 34, 'right');
        });
        return shown.length;
    }
    // A small framed label, like the tags of the reference. Returns its width.
    function chip(bitmap, label, x, y, color) {
        bitmap.fontSize = 15;
        const w = Math.ceil(bitmap.measureTextWidth(label)) + 16;
        bitmap.fillRect(x, y, w, 22, rgba(color, 0.16));
        outline(bitmap, x, y, w, 22, 1, color);
        bitmap.textColor = color;
        bitmap.drawText(label, x, y, w, 22, 'center');
        return w;
    }
    // A small diamond in gold: the mark of a command with no icon, so the column stays even.
    function bullet(bitmap, x, y) {
        const c = bitmap._context;
        c.save();
        c.fillStyle = C.gold;
        c.translate(x, y);
        c.rotate(Math.PI / 4);
        c.fillRect(-4, -4, 8, 8);
        c.restore();
        bitmap._setDirty();
    }
    // An icon in a framed square, like the tokens of the reference. Without icon, the empty frame. The icon is drawn at
    // its own 32 px (64 only in the bag): the frame is 8 px bigger, so a box takes icon + 8.
    function iconBox(bitmap, index, x, y, icon) {
        const size = icon + 8;
        bitmap.fillRect(x, y, size, size, 'rgba(0,0,0,0.45)');
        outline(bitmap, x, y, size, size, 2, index > 0 ? C.goldDim : rgba(C.goldDim, 0.45));
        drawIcon(bitmap, index, x + 4, y + 4, icon);
    }
    // A big gold title with its ornament (a line and a diamond on each side), on a sprite as wide as the screen.
    function bigTitle(label, size) {
        const W = Graphics.boxWidth, t = new Sprite(new Bitmap(W, size + 28)), b = t.bitmap, mid = Math.round((size + 16) / 2);
        b.fontSize = size;
        b.textColor = C.gold;
        b.outlineWidth = 6;
        b.drawText(label, 0, 0, W, size + 16, 'center');
        const tw = Math.ceil(b.measureTextWidth(label));
        [-1, 1].forEach(s => {
            const x = W / 2 + s * (tw / 2 + 18);
            b.fillRect(s < 0 ? x - 70 : x, mid, 70, 2, C.gold);
            bullet(b, s < 0 ? x - 78 : x + 78, mid + 1);
        });
        t.x = (Graphics.width - W) / 2;
        return t;
    }
    // The title of a panel: small gold capitals over a thin line.
    function heading(win, label, x, y, w) {
        const b = win.contents;
        b.fontSize = 15;
        b.textColor = C.gold;
        b.drawText(label.toUpperCase(), x, y, w, 24);
        b.fillRect(x, y + 25, w, 1, rgba(C.gold, 0.35));
        win.resetFontSettings();
    }
    // Text in the width given, broken between words (MV does not break lines). With message codes (\C[n]...) it
    // is drawn as MV draws it, unbroken. Returns the y under it. The lines are as far apart as the letter asks (a
    // description in small letters is not spread over the window's 36 px rows; 24-10-2026), never more than a row.
    const lineStep = win => Math.min(win.lineHeight(), Math.ceil(win.contents.fontSize * 1.4));
    function wrap(win, t, x, y, width, bottom) {
        t = String(t || '');
        if (t.indexOf('\\') >= 0) return win.drawTextEx(t, x, y), y + win.lineHeight();
        const lines = [];
        t.split('\n').forEach(par => {
            let line = '';
            par.split(' ').forEach(word => {
                const next = line ? line + ' ' + word : word;
                if (line && win.contents.measureTextWidth(next) > width) { lines.push(line); line = word; } else line = next;
            });
            lines.push(line);
        });
        const lh = lineStep(win), end = bottom === undefined ? win.contentsHeight() : bottom;
        lines.forEach((l, i) => { if (y + (i + 1) * lh <= end + 2) win.contents.drawText(l, x, y + i * lh, width, lh); });
        return y + lines.length * lh;
    }

    // Busts: img/busts/bust_<name>.png. Only asked for when the file is there: a missing image would stop MV.
    const fs = Utils.isNwjs() ? require('fs') : null;
    const root = fs ? require('path').dirname(process.mainModule.filename) : '';
    const bustName = actor => 'bust_' + actor.name();
    const WEB_BUSTS = new Set(['Arex', 'Boro', 'Elsryn', 'Fleur', 'Liyue', 'Lysma', 'Martín', 'Mbazren']);
    const hasBust = actor => !!actor && (fs ? ['.png', '.rpgmvp'].some(e => fs.existsSync(require('path').join(root, P.bustDir, bustName(actor) + e))) : WEB_BUSTS.has(actor.name()));
    const bustOf = actor => (hasBust(actor) ? ImageManager.loadBitmap(P.bustDir, bustName(actor)) : null);
    // The bust in a box of a window, standing on its bottom; the face when there is none.
    function drawBust(win, actor, x, y, w, h) {
        const b = bustOf(actor);
        if (!b) return win.drawActorFace(actor, x + Math.max(0, (w - Window_Base._faceWidth) / 2), y + Math.max(0, (h - Window_Base._faceHeight) / 2), Math.min(w, Window_Base._faceWidth), Math.min(h, Window_Base._faceHeight));
        if (!b.isReady()) return b.addLoadListener(() => win.refresh());
        const f = Core.fit(b.width, b.height, w, h);
        win.contents.blt(b, 0, 0, b.width, b.height, x + Math.round((w - f.w) / 2), y + h - f.h, f.w, f.h);
    }
    // The name of an actor in gold (no level, no class: the game has neither).
    function drawName(win, actor, x, y, w, size) {
        win.contents.fontSize = size || 24;
        win.changeTextColor(C.gold);
        win.drawText(actor.name(), x, y, w);
        win.resetFontSettings();
    }
    // Name, states, HP and MP under a bust.
    function drawVitals(win, actor, x, y, w) {
        drawName(win, actor, x, y, w - 100, 26);
        win.drawActorIcons(actor, x + w - 96, y + 2, 96);
        drawStat(win, actor, 'hp', x, y + 32, w);
        drawStat(win, actor, 'mp', x, y + 72, w);
    }
    // PV and PM as the HUD draws them: the leader's hp and mp gauges of PERPLO_HUD_EDITOR (their colours, background
    // and border), with the name and the numbers over the bar. Without that HUD, MV's gauges.
    const hudGauge = stat => {
        const H = window.PERPLO && PERPLO.HUD, re = new RegExp('\\.' + stat + '$');
        return H && H.data && (H.data.pieces || []).find(p => p.type === 'gauge' && re.test(String(p.props.value).trim()));
    };
    function drawStat(win, actor, stat, x, y, w) {
        const g = hudGauge(stat), hp = stat === 'hp';
        if (!g) return hp ? win.drawActorHp(actor, x, y + 6, w) : win.drawActorMp(actor, x, y + 6, w);
        const pr = g.props, c = win.contents, cur = hp ? actor.hp : actor.mp, max = hp ? actor.mhp : actor.mmp;
        const h = Math.max(8, Math.min(18, Number(pr.height) || 14)), o = Math.min(2, Number(pr.outline) || 0), by = y + 24, rate = max > 0 ? Math.min(1, cur / max) : 0;
        c.fontSize = 16;
        c.textColor = C.silver;
        c.drawText(hp ? TextManager.hpA : TextManager.mpA, x, y, 60, 22);
        c.fontSize = 18;
        c.textColor = C.text;
        c.drawText(cur + ' / ' + max, x, y, w, 22, 'right');
        if (o) c.fillRect(x, by, w, h, pr.outlineColor || '#000000');
        c.fillRect(x + o, by + o, w - 2 * o, h - 2 * o, pr.back || '#000000');
        const fw = Math.round((w - 2 * o) * rate);
        if (fw > 0) c.gradientFillRect(x + o, by + o, fw, h - 2 * o, pr.color1, pr.color2);
        win.resetFontSettings();
    }

    //-------------------------------------------------------------------------
    // Vestir una escena: un panel detrás de cada ventana (la windowskin no se
    // ve), el cursor dorado, y las ventanas emergentes sobre un velo oscuro.
    //-------------------------------------------------------------------------
    function Sprite_PerploPanel() { this.initialize.apply(this, arguments); }
    Sprite_PerploPanel.prototype = Object.create(Sprite.prototype);
    Sprite_PerploPanel.prototype.constructor = Sprite_PerploPanel;
    Sprite_PerploPanel.prototype.initialize = function (win) {
        Sprite.prototype.initialize.call(this);
        this._win = win;
        this._size = '';
        this.update();
    };
    Sprite_PerploPanel.prototype.update = function () {
        const w = this._win, size = w.width + 'x' + w.height, layer = w.parent || { x: 0, y: 0 };
        if (size !== this._size && w.width > 0 && w.height > 0) {
            this._size = size;
            this.bitmap = new Bitmap(w.width, w.height);
            panel(this.bitmap, 0, 0, w.width, w.height);
        }
        const open = w.openness / 255; // opening and closing, as MV does with the window itself
        this.x = layer.x + w.x;
        this.y = layer.y + w.y + w.height / 2 * (1 - open);
        this.scale.y = open;
        this.visible = w.visible && w.openness > 0;
        this.alpha = w.alpha;
    };

    // Window.prototype._refreshCursor, drawn in gold instead of with the windowskin.
    function goldCursor() {
        const pad = this._padding, r = this._cursorRect;
        const x = r.x + pad - this.origin.x, y = r.y + pad - this.origin.y, w = r.width, h = r.height;
        const x2 = Math.max(x, pad), y2 = Math.max(y, pad), ox = x - x2, oy = y - y2;
        const w2 = Math.max(0, Math.min(w, this._width - pad - x2)), h2 = Math.max(0, Math.min(h, this._height - pad - y2));
        const b = new Bitmap(Math.max(1, w2), Math.max(1, h2));
        this._windowCursorSprite.bitmap = b;
        this._windowCursorSprite.setFrame(0, 0, w2, h2);
        this._windowCursorSprite.move(x2, y2);
        if (w > 0 && h > 0) {
            b.fillRect(ox, oy, w, h, rgba(C.sel, 0.2));
            outline(b, ox, oy, w, h, 2, C.sel);
        }
    }
    // Window.prototype._refreshArrows (the «more above / more below» marks), drawn by code in gold instead of taken from
    // the windowskin (12-10-2026: the «V» of Window.png). One small bitmap for every window: ▲ on top, ▼ under it.
    let arrowSheet = null;
    const ARROW_W = 44, ARROW_H = 18; // 13-10-2026: bigger (they were small and plain)
    function arrows() {
        if (arrowSheet) return arrowSheet;
        const b = arrowSheet = new Bitmap(ARROW_W, ARROW_H * 2), c = b._context;
        // a chevron: a flat gold stroke (15-10-2026: no gradient) with a dark edge so it reads over any panel
        const chevron = (y0, up) => {
            const top = up ? y0 + ARROW_H - 4 : y0 + 4, tip = up ? y0 + 4 : y0 + ARROW_H - 4;
            c.lineCap = 'round'; c.lineJoin = 'round';
            c.beginPath(); c.moveTo(6, top); c.lineTo(ARROW_W / 2, tip); c.lineTo(ARROW_W - 6, top);
            c.lineWidth = 8; c.strokeStyle = 'rgba(0,0,0,0.75)'; c.stroke();
            c.lineWidth = 4; c.strokeStyle = C.gold; c.stroke();
        };
        chevron(0, true);
        chevron(ARROW_H, false);
        b._setDirty();
        return b;
    }
    function codeArrows() {
        const w = this._width, h = this._height, b = arrows();
        [[this._upArrowSprite, 0, ARROW_H / 2 + 2], [this._downArrowSprite, ARROW_H, h - ARROW_H / 2 - 2]].forEach(([sp, fy, y]) => {
            sp.bitmap = b;
            sp.anchor.set(0.5, 0.5);
            sp.setFrame(0, fy, ARROW_W, ARROW_H);
            sp.move(w / 2, y);
            sp._perploY = y;
        });
    }
    // they bob a little, toward where there is more
    function bobArrows() {
        Window.prototype._updateArrows.call(this);
        const d = Math.round(2 * Math.sin(Graphics.frameCount / 9));
        if (this._upArrowSprite._perploY !== undefined) this._upArrowSprite.y = this._upArrowSprite._perploY - d;
        if (this._downArrowSprite._perploY !== undefined) this._downArrowSprite.y = this._downArrowSprite._perploY + d;
    }
    const windows = scene => scene._windowLayer.children.concat(scene._perploPopLayer ? scene._perploPopLayer.children : []).filter(w => w._isWindow);
    // Every window gets its panel (in a layer under the windows) and the gold cursor. The ones marked _perploPop go to
    // a second window layer over a dark veil: MV draws a layer's windows over everything under it, so the veil darkens
    // the page, text included, and not the pop-up.
    function dress(scene) {
        const layer = scene._windowLayer, under = new Sprite(), pops = [];
        scene.addChildAt(under, scene.children.indexOf(layer));
        layer.children.slice().forEach(w => {
            if (!w._isWindow) return;
            w.opacity = 0; // the windowskin's frame and back: the panel is the back now
            w._refreshCursor = goldCursor;
            w._refreshCursor();
            w._refreshArrows = codeArrows;
            w._refreshArrows();
            w._updateArrows = bobArrows;
            under.addChild(w._perploPanel = new Sprite_PerploPanel(w));
            if (w._perploPop) pops.push(w);
        });
        scene._perploPanels = under;
        if (!pops.length) return;
        const at = scene.children.indexOf(layer) + 1, veil = new Sprite(new Bitmap(Graphics.width, Graphics.height));
        const popUnder = new Sprite(), popLayer = new WindowLayer();
        veil.bitmap.fillAll('rgba(2,4,14,0.66)');
        veil.alpha = 0;
        popLayer.move(layer.x, layer.y, layer.width, layer.height);
        scene.addChildAt(veil, at);
        scene.addChildAt(popUnder, at + 1);
        scene.addChildAt(popLayer, at + 2);
        pops.forEach(w => {
            layer.removeChild(w);
            popLayer.addChild(w);
            under.removeChild(w._perploPanel);
            popUnder.addChild(w._perploPanel);
            w._perploBaseY = w.y;
        });
        scene._perploVeil = veil;
        scene._perploPopLayer = popLayer;
    }
    // Moves a window and redraws it at its new size.
    function place(w, x, y, width, height) {
        if (!w) return;
        w.move(x, y, width, height);
        if (w.createContents) w.createContents();
        if (w.refresh) w.refresh();
        if (w.updateCursor) w.updateCursor(); // MV keeps the old cursor rectangle until the cursor moves
    }
    // A window that fades in while `when` holds and out when it stops (a pop-up if `pop`, over the veil).
    function showWhile(w, when, pop) {
        if (!w) return;
        w._perploWhen = when;
        w._perploPop = !!pop;
    }

    // The map behind the menus: darker, with a fine dot pattern (made once).
    let dots = null;
    function backdrop() {
        const W = Graphics.width, H = Graphics.height, s = new Sprite(new Bitmap(W, H)), a = P.dim / 255;
        s.bitmap.gradientFillRect(0, 0, W, H, `rgba(2,4,14,${Math.min(1, a * 1.15)})`, `rgba(2,4,14,${a * 0.8})`, true);
        if (!dots) {
            dots = new Bitmap(W, H);
            for (let y = 2; y < H; y += 8) for (let x = (y / 8) % 2 ? 6 : 2; x < W; x += 8) dots.fillRect(x, y, 2, 2, 'rgba(160,170,255,0.07)');
        }
        s.bitmap.blt(dots, 0, 0, W, H, 0, 0);
        return s;
    }
    const extraStyled = []; // the scenes of other plugins dressed with PERPLO.MenuDraw.styleScene
    const STYLED = () => [Scene_Menu, Scene_Item, Scene_Skill, window.Scene_PerploMoves, Scene_Equip, Scene_PerploFormation, Scene_Save, Scene_Load, Scene_Options, Scene_GameEnd, window.Scene_PerploControls, window.Scene_PerploCredits].filter(Boolean).concat(extraStyled);
    const _Scene_MenuBase_createBackground = Scene_MenuBase.prototype.createBackground;
    Scene_MenuBase.prototype.createBackground = function () {
        _Scene_MenuBase_createBackground.call(this);
        if (STYLED().some(c => this instanceof c)) this.addChild(this._perploBack = backdrop());
    };
    // ERR-002: MV tints each window's back pixel by pixel (getImageData on the back it has just drawn, with the project's
    // window tone) every time a window is made or moved. Reading pixels back makes the browser wait for the graphics
    // card: about 100 ms on each page change, and from 0.2 to 2.7 s coming back from a menu to a busy map, whose windows
    // are all made again (the stress test, 03-10-2026). The back is drawn the same from a copy of the windowskin tinted
    // once (per skin and tone, on a small canvas of its own). In these menus the panels cover it: untinted.
    const _Window_Base_refreshBack = Window_Base.prototype._refreshBack;
    const tintedSkins = new WeakMap(); // windowskin -> {tone: canvas}
    function tintedSkin(skin, tone) {
        const key = tone.slice(0, 3).join(','), mine = tintedSkins.get(skin) || {};
        tintedSkins.set(skin, mine);
        if (mine[key]) return mine[key];
        const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true }), w = skin.width, h = skin.height;
        cv.width = w; cv.height = h; // all of it: stretching the back blends in the pixels beside it, as MV's does
        cx.drawImage(skin._image || skin._canvas, 0, 0, w, h, 0, 0, w, h);
        const img = cx.getImageData(0, 0, w, h), px = img.data; // clamped to 0-255, as MV's adjustTone
        for (let i = 0; i < px.length; i += 4) { px[i] += tone[0]; px[i + 1] += tone[1]; px[i + 2] += tone[2]; }
        cx.putImageData(img, 0, 0);
        return (mine[key] = cv);
    }
    Window_Base.prototype._refreshBack = function () {
        const s = SceneManager._scene, tone = this._colorTone, skin = this._windowskin;
        this._colorTone = [0, 0, 0, 0];
        _Window_Base_refreshBack.call(this); // MV's back, untinted: nothing read back
        this._colorTone = tone;
        const b = this._windowBackSprite.bitmap;
        if ((s && s._perploBack) || !(tone[0] || tone[1] || tone[2]) || !skin || !skin.isReady() || !b || !b.width || !b.height) return;
        const src = tintedSkin(skin, tone), c = b._context, w = b.width, h = b.height, p = 96; // as MV draws it
        c.clearRect(0, 0, w, h);
        c.globalCompositeOperation = 'source-over';
        c.drawImage(src, 0, 0, p, p, 0, 0, w, h);
        for (let y = 0; y < h; y += p) for (let x = 0; x < w; x += p) c.drawImage(src, 0, p, p, p, x, y, p, p);
        b._setDirty();
    };

    //-------------------------------------------------------------------------
    // Abrirlos desde el mapa: Enter y Start, el de juego; Esc y Select, la
    // pausa. Ninguna otra tecla abre menús en el mapa.
    //-------------------------------------------------------------------------
    let wanted = false, wantedPause = false; // a menu key went down on the free map
    let closeAsked = ''; // 'game' or 'pause': Enter (Start) or Esc (Select) went down inside its own menu
    // The map with nothing going on and the menu allowed. Otherwise the keys do what they always do: in a message,
    // in a window another plugin opens on the map (SAOR DOMINA's death menu), or with the menu forbidden.
    const freeMap = () => {
        const s = SceneManager._scene;
        return s instanceof Scene_Map && s.isActive() && !SceneManager.isSceneChanging() && !$gameMessage.isBusy() && !$gameMap.isEventRunning()
            && s.isMenuEnabled() && !s.children.concat(s._windowLayer ? s._windowLayer.children : []).some(w => w instanceof Window_Selectable && w.active);
    };
    const _Input_onKeyDown = Input._onKeyDown;
    Input._onKeyDown = function (event) {
        const game = event.keyCode === P.key, pause = event.keyCode === P.pauseKey;
        if ((game || pause) && freeMap()) { // on the free map these keys open their menu, and do nothing else
            event.preventDefault();
            if (!event.repeat) { wanted = wanted || game; wantedPause = wantedPause || pause; }
            return;
        }
        // Inside the menus they accept and cancel nothing (J and K do): Enter closes the game menu, Esc the pause.
        const capturing = PERPLO.Controls && PERPLO.Controls.capturing && PERPLO.Controls.capturing(); // a new key is being chosen: every key is its
        if ((game || pause) && !capturing && SceneManager._scene instanceof Scene_MenuBase) {
            event.preventDefault();
            if (!event.repeat) closeAsked = game ? 'game' : 'pause';
            return;
        }
        _Input_onKeyDown.call(this, event);
    };
    if (!Input.gamepadMapper[P.padGame]) Input.gamepadMapper[P.padGame] = 'perploGame';
    if (!Input.gamepadMapper[P.padPause]) Input.gamepadMapper[P.padPause] = 'perploPause';

    // MV opens its menu with anything that counts as «menu» (Esc, X, Insert, 0 of the keypad, the Y of a pad): here
    // only the pause key, its pad button and the right click do.
    Scene_Map.prototype.isMenuCalled = function () {
        return wantedPause || Input.isTriggered('perploPause') || TouchInput.isCancelled();
    };
    const _Scene_Map_updateCallMenu = Scene_Map.prototype.updateCallMenu;
    Scene_Map.prototype.updateCallMenu = function () {
        _Scene_Map_updateCallMenu.call(this);
        const asked = wanted || Input.isTriggered('perploGame');
        wanted = wantedPause = false;
        closeAsked = ''; // nothing to close on the map: an Enter in a screen with no use for it (a crafting book), or while a menu was closing, shut the next one as it opened
        if (!this.isMenuEnabled() || !$gameParty.exists()) { this._perploCalling = false; return; }
        if (asked) this._perploCalling = true;
        // The pages are asked only when the menu is (1.35.0): which ones show was worked out every frame of the map (each page's
        // «when»: the moves' builds SAOR DOMINA's whole menu of moves), 9-14 % of the frame for an answer nobody was waiting for.
        if (!this._perploCalling) return;
        $gameParty.setMenuActor($gameParty.leader()); // (1.38.0) it opens on whoever the player is: never on the one looked at last time
        const pages = shown();
        if (!pages.length) { this._perploCalling = false; return; }
        if (!$gamePlayer.isMoving() && !SceneManager.isSceneChanging() && !this.menuCalling) {
            this._perploCalling = false;
            SoundManager.playOk();
            $gameParty.members().forEach(a => { bustOf(a); ImageManager.reserveFace(a.faceName()); }); // loading while the map fades
            const page = pages.find(p => p.id === last) || pages[0];
            last = page.id;
            T.dir = 0;
            T.litX = undefined;
            keepMap(this);
            SceneManager.push(page.scene());
            $gameTemp.clearDestination();
            this._mapNameWindow.hide();
            this._waitCount = 2;
        }
    };

    //-------------------------------------------------------------------------
    // El mapa sobrevive al menú. MV tira la escena del mapa al abrir un menú y
    // hace otra nueva al volver (ventanas, spriteset, imágenes recargadas del
    // disco): un tirón al despausar. Aquí la que abrió el menú se guarda y es
    // la misma que vuelve; si el menú acaba en otra cosa (cargar partida,
    // título, un traslado), se suelta como siempre.
    //-------------------------------------------------------------------------
    const kept = { scene: null, popping: false };
    function keepMap(scene) {
        if (scene._perploLook) scene._perploLook.done(); // a menu again while the last one dissolves: not into the next one's picture
        release();
        if (scene.constructor !== Scene_Map || !scene._mapLoaded || $gamePlayer.isTransferring()) return;
        kept.scene = scene;
        scene._perploKept = true;
        scene._perploMapId = $gameMap.mapId();
    }
    function release() {
        const scene = kept.scene;
        kept.scene = null;
        if (!scene) return;
        scene._perploKept = false;
        scene.detachReservation(); // its pictures go from the cache now, as MV would have done on leaving
    }
    const _Scene_Map_callMenu = Scene_Map.prototype.callMenu; // the pause is MV's own menu call
    Scene_Map.prototype.callMenu = function () {
        keepMap(this);
        _Scene_Map_callMenu.call(this);
    };
    // The scene leaves with its children and its pictures where they are: terminate (and PERPLO_CORE's «Vaciar al salir
    // de la escena») take the children off (and MV's window layer lets go of its windows when it leaves the scene), so
    // they are put back in their order.
    const _Scene_Map_terminate = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function () {
        const layer = this._windowLayer, children = this._perploKept ? this.children.slice() : null, windows = children && layer ? layer.children.slice() : null;
        _Scene_Map_terminate.call(this);
        if (!children) return;
        if (windows) windows.forEach(w => { if (w.parent !== layer) layer.addChild(w); });
        children.forEach(c => { if (c.parent !== this) this.addChild(c); });
    };
    const _Scene_Map_detachReservation = Scene_Map.prototype.detachReservation;
    Scene_Map.prototype.detachReservation = function () {
        if (!this._perploKept) _Scene_Map_detachReservation.call(this);
    };
    const _Scene_Map_create = Scene_Map.prototype.create;
    Scene_Map.prototype.create = function () {
        if (this._perploRevive) Object.assign(this, { _perploRevive: false, _perploRevived: true }); // coming back from the menu: the map is already made, and so is its data (start tells whoever asks: _perploRevived)
        else _Scene_Map_create.call(this);
    };
    const _SceneManager_pop = SceneManager.pop;
    SceneManager.pop = function () {
        kept.popping = true;
        try { _SceneManager_pop.call(this); } finally { kept.popping = false; }
    };
    const _SceneManager_goto = SceneManager.goto;
    SceneManager.goto = function (sceneClass) {
        const scene = kept.scene;
        if (scene) {
            if (kept.popping && sceneClass === Scene_Map && !$gamePlayer.isTransferring() && $gameMap.mapId() === scene._perploMapId) {
                kept.scene = null;
                Object.assign(scene, { _perploKept: false, _perploRevive: true, _transfer: false });
                scene._mapNameWindow.show();
                this._nextScene = scene;
                if (this._scene) this._scene.stop();
                return;
            }
            if (!(sceneClass && sceneClass.prototype instanceof Scene_MenuBase)) release(); // it was not going back to the map
        }
        _SceneManager_goto.call(this, sceneClass);
    };

    //-------------------------------------------------------------------------
    // La pausa (Esc): el menú de MV en un recuadro en el centro.
    //-------------------------------------------------------------------------
    Window_MenuCommand.prototype.makeCommandList = function () {
        this.addCommand(P.back, 'cancel');
        this.addSaveCommand();
        this.addOptionsCommand();
        this.addOriginalCommands();
        this.addGameEndCommand();
    };
    Window_MenuCommand.prototype.windowWidth = () => 340;

    // Salir (17-10-2026): not RPG Maker's box of «Ir al Título» and «Cancelar» (the player must not see that this is
    // another game's basics), but a question of the game's own, with its answers; the one that stays is chosen at first.
    const ASK_H = 46;
    Window_GameEnd.prototype.makeCommandList = function () {
        this.addCommand(P.exit.yes, 'toTitle');
        this.addCommand(P.exit.no, 'cancel');
    };
    Window_GameEnd.prototype.windowWidth = () => 300;
    Window_GameEnd.prototype.windowHeight = function () { return this.fittingHeight(2) + ASK_H; };
    Window_GameEnd.prototype.itemRect = function (index) { const r = Window_Command.prototype.itemRect.call(this, index); r.y += ASK_H; return r; };
    Window_GameEnd.prototype.drawItem = function (index) { drawCommand(this, index, index ? 'cancel' : 'gameEnd', true); };
    Window_GameEnd.prototype.refresh = function () {
        Window_Command.prototype.refresh.call(this);
        const c = this.contents, cw = this.contentsWidth();
        c.fontSize = 22;
        c.textColor = C.gold;
        c.drawText(P.exit.ask, 0, 4, cw, 32, 'center');
        c.fillRect(8, ASK_H - 10, cw - 16, 1, rgba(C.gold, 0.55));
        this.resetFontSettings();
    };
    const _Window_GameEnd_initialize = Window_GameEnd.prototype.initialize;
    Window_GameEnd.prototype.initialize = function () { _Window_GameEnd_initialize.call(this); this.select(1); }; // «No, volver» first: a slip never closes the game
    Scene_GameEnd.prototype.commandToTitle = function () {
        this.fadeOutAll();
        if (P.exit.mode === 'close') SceneManager.exit(); else SceneManager.goto(Scene_Title);
    };
    // A command: its icon (F7 → Menús, or the parameter) or, without one, a gold diamond; then its name. `key` names
    // its icon: the command's symbol, or with a prefix where the same symbol means something else (death menu).
    // `centred`: the icon (or diamond) and the name go together in the middle of the row (the exit question)
    function drawCommand(win, index, key, centred) {
        const r = win.itemRectForText(index), icon = iconOf(key), name = win.commandName(index);
        const lead = centred ? 38 : 44, text = centred ? Math.min(r.width - lead, win.textWidth(name) + 4) : r.width - lead;
        const x = centred ? r.x + Math.floor((r.width - lead - text) / 2) : r.x;
        win.resetTextColor();
        win.changePaintOpacity(win.isCommandEnabled(index));
        if (icon > 0) drawIcon(win.contents, icon, x, r.y + (win.lineHeight() - 32) / 2, 32);
        else bullet(win.contents, x + 16, r.y + win.lineHeight() / 2);
        win.drawText(name, x + lead, r.y, text);
        win.changePaintOpacity(true);
    }
    const iconKey = (prefix, symbol) => (prefix ? prefix + symbol[0].toUpperCase() + symbol.slice(1) : symbol); // deathQuit...
    Window_MenuCommand.prototype.drawItem = function (index) { drawCommand(this, index, this.commandSymbol(index)); };

    //-------------------------------------------------------------------------
    // Opciones: cinco pestañas (Q y E) con todo lo que se puede ajustar. Cada
    // fila cambia con izquierda y derecha (J también la cambia; en las de
    // acción, J la hace). Los volúmenes y el autoguardado son los de MV; el
    // resto se guarda en config.rpgsave con PERPLO_CONTROLS (PERPLO.Config).
    // `when`: la fila solo está entonces; `enabled`: se ve, pero apagada.
    //-------------------------------------------------------------------------
    const YES = [[true, 'Sí'], [false, 'No']];
    const section = label => ({ header: label }); // a title inside a page: not a row, the cursor skips it
    // `follow`: the other volumes this one carries with it ([key, is one of MV's]): three sliders say it all (17-10-2026),
    // and the ones that are not on show (the ambience, the jingles, the menu sounds) go with the one they belong to.
    const vol = (key, label, help, follow) => ({ key, label, help, mv: true, def: 100, follow, slider: { min: 0, max: 100, step: 10, unit: '%' } });
    const padOn = () => !!(navigator.getGamepads && Array.from(navigator.getGamepads()).some(Boolean)); // the browser shows a pad once one of its buttons is pressed
    const OPTION_PAGES = [
        ['video', 'Vídeo', [
            section('Pantalla'),
            { key: 'screen', label: 'Pantalla', help: 'En una ventana o a pantalla completa.', values: [['window', 'Ventana'], ['full', 'Completa']], def: 'window' },
            { key: 'windowScale', label: 'Tamaño de la ventana', help: 'Cuánto se agranda la ventana del juego.', values: [[1, '1x'], [1.5, '1,5x'], [2, '2x']], def: 1, when: () => opt('screen', 'window') === 'window' },
            { key: 'vsync', label: 'Sincronización vertical', help: 'Evita los cortes de la imagen. Se aplica la próxima vez que abras el juego.', values: YES, def: true },
            { key: 'fps', label: 'Límite de FPS', help: 'Cuántas imágenes por segundo se dibujan. «Sin límite» solo cambia algo sin sincronización vertical.', values: [[30, '30'], [60, '60'], [0, 'Sin límite']], def: 60 },
            section('Imagen'),
            { key: 'brightness', label: 'Brillo', help: 'Todo el juego más claro o más oscuro.', slider: { min: 50, max: 150, step: 10, unit: '%' }, def: 100 },
            { key: 'effects', label: 'Partículas y efectos', help: 'Bajos: sin las estelas de los hechizos y de lo que se lanza.', values: [['high', 'Altos'], ['low', 'Bajos']], def: (globalThis.PERPLO && PERPLO.Perf ? PERPLO.Perf.prefers('effects', 'high') : 'high') }]], // (1.35.0: «effects» on a small device starts low)
        ['audio', 'Audio', [
            section('Volúmenes'),
            vol('masterVolume', 'Volumen general', 'El volumen de todo.'),
            vol('bgmVolume', 'Música (BGM)', 'La música de fondo y las melodías cortas (una victoria, un objeto importante).', [['meVolume', true]]),
            vol('seVolume', 'Efectos (SFX)', 'Golpes, hechizos, pasos, el ambiente y los sonidos de los menús.', [['bgsVolume', true], ['uiVolume', false]]),
            section('Salida'),
            { key: 'soundMode', label: 'Modo de sonido', help: 'Mono: los dos altavoces suenan igual.', values: [['stereo', 'Estéreo'], ['mono', 'Mono']], def: 'stereo' }]],
        ['game', 'Juego', [
            section('Mensajes'),
            { key: 'textSpeed', label: 'Velocidad de texto', help: 'Lo rápido que aparecen las letras de los mensajes.', values: [['slow', 'Lenta'], ['normal', 'Normal'], ['fast', 'Rápida'], ['instant', 'Instantánea']], def: 'normal' },
            section('Partida'),
            { key: 'autosave', label: 'Autoguardado', help: 'Guardar solo en los momentos que el juego elige.', mv: true, values: YES, def: true, when: () => 'autosave' in ConfigManager },
            section('Combate'),
            { key: 'vibration', label: 'Vibración del mando', help: 'El mando tiembla al recibir un golpe, al cubrirte y al acertar.', values: YES, def: true, enabled: padOn, off: 'Conecta un mando (y pulsa uno de sus botones) para cambiarla.' },
            { key: 'focusPause', label: 'Pausa al perder el foco', help: 'El juego se para cuando cambias a otra ventana.', values: YES, def: true },
            { key: 'guardToggle', label: 'Cubrirse', help: 'Mantener: mientras la tecla esté pulsada. Alternar: una pulsación empieza y la siguiente termina.', values: [[false, 'Mantener'], [true, 'Alternar']], def: false },
            section('Ayudas'),
            { key: 'hints', label: 'Ayudas en pantalla', help: 'Las teclas que se ven en la HUD y en los menús.', values: YES, def: true }]],
        ['controls', 'Controles', [
            section('Teclas y mando'),
            { key: 'keys', label: 'Teclas y botones', help: 'Qué tecla del teclado y qué botón del mando hace cada acción.', action: () => SceneManager.push(Scene_PerploControls), when: () => !!window.Scene_PerploControls },
            { key: 'deadzone', label: 'Zona muerta del stick', help: 'Cuánto hay que mover el stick para que cuente. Menos: más sensible.', slider: { min: 10, max: 90, step: 10, unit: '%' }, def: 50 },
            section('Restaurar'),
            { key: 'resetAll', label: 'Restaurar los ajustes', help: 'Todos los ajustes de estas pestañas vuelven a como venían (las teclas, no).', action: w => w.resetAll() }]],
        ['ui', 'Interfaz', [
            section('HUD'),
            { key: 'glyphs', label: 'Iconos de botones', help: 'Qué teclas se enseñan: las del dispositivo que estés usando, o siempre las del teclado o las del mando.', values: [['auto', 'Automático'], ['keyboard', 'Teclado'], ['gamepad', 'Mando']], def: 'auto' },
            { key: 'padLayout', label: 'Botones del mando', help: 'Cómo se llaman los botones del mando que se enseñan: los del mando conectado, o siempre los de uno.', values: [['auto', 'Automático'], ['xbox', 'Xbox'], ['psx', 'PlayStation'], ['nintendo', 'Nintendo']], def: 'auto' },
            section('Menús'),
            { key: 'frame', label: 'Skin de la interfaz', skins: true, help: () => skin().name + ': ' + skin().about, values: SKIN_LIST.map(k => [k.id, k.name]), def: 'zafiro' }]]
    ];
    PERPLO.MenuCore.OPTION_PAGES = OPTION_PAGES;
    // The registry of Opciones, for other plugins: their options in a tab (in its own section, with a title), without
    // touching this file. PERPLO.Options.section('video', 'CRT', [ ...options ]).
    PERPLO.Options = {
        register(tab, option, where) { const e = Core.addOption(OPTION_PAGES, tab, option, where); if (e) diag('error', 'Opción no añadida: ' + e); return !e; },
        // A title and its options, at the end of the tab (or where `where` says).
        section(tab, title, options, where) {
            if (!PERPLO.Options.register(tab, { header: title }, where)) return false;
            let prev = title;
            return (options || []).every(o => { const ok = PERPLO.Options.register(tab, o, { after: prev }); prev = o.key; return ok; });
        },
        remove(tab, key) { const t = OPTION_PAGES.find(x => x[0] === tab), i = t ? t[2].findIndex(o => o.key === key || o.header === key) : -1; if (i >= 0) t[2].splice(i, 1); return i >= 0; },
        tabs: () => OPTION_PAGES.map(([id, name]) => ({ id, name })),
        rows: tab => ((OPTION_PAGES.find(x => x[0] === tab) || [])[2] || []).slice(),
        has: key => OPTION_PAGES.some(x => x[2].some(o => o.key === key))
    };

    // What each setting does, besides being read where it matters (DOMINA, PERPLO_CONTROLS, the patches below).
    const nwWindow = () => { try { return Utils.isNwjs() && typeof nw !== 'undefined' ? nw.Window.get() : null; } catch (e) { return null; } };
    function setFull(on) {
        const w = nwWindow();
        if (w) { if (on !== !!w.isFullscreen) { if (on) w.enterFullscreen(); else w.leaveFullscreen(); } }
        else if (on !== Graphics._isFullScreen()) { if (on) Graphics._requestFullScreen(); else Graphics._cancelFullScreen(); }
    }
    function scaleWindow(s) {
        const w = nwWindow();
        if (!w || w.isFullscreen) return;
        const dw = Math.round(Graphics.width * s) - window.innerWidth, dh = Math.round(Graphics.height * s) - window.innerHeight;
        if (!dw && !dh) return;
        w.resizeBy(dw, dh);
        w.moveTo(Math.max(0, Math.round((screen.availWidth - w.width) / 2)), Math.max(0, Math.round((screen.availHeight - w.height) / 2)));
    }
    // Vertical sync is a flag of NW.js (package.json, chromium-args): it changes the next time the game opens.
    function writeVsync(on) {
        if (!Utils.isNwjs()) return;
        try {
            const fs = require('fs'), path = require('path'), file = path.join(path.dirname(process.mainModule.filename), 'package.json');
            const pkg = JSON.parse(fs.readFileSync(file, 'utf8'));
            const flags = String(pkg['chromium-args'] || '').split(/\s+/).filter(x => x && !/^--disable-(gpu-vsync|frame-rate-limit)$/.test(x));
            if (!on) flags.push('--disable-gpu-vsync', '--disable-frame-rate-limit');
            if (flags.length) pkg['chromium-args'] = flags.join(' '); else delete pkg['chromium-args'];
            fs.writeFileSync(file, JSON.stringify(pkg));
        } catch (e) { console.warn('PERPLO_MENU_CORE: no se pudo guardar la sincronización vertical: ' + e.message); }
    }
    function applyOption(key) {
        const all = key === undefined;
        if (all || key === 'screen') setFull(opt('screen', 'window') === 'full');
        if ((all && opt('windowScale', 1) !== 1) || key === 'windowScale') scaleWindow(opt('windowScale', 1));
        if (key === 'vsync') writeVsync(opt('vsync', true)); // only when it is changed: it is for the next start
        if ((all || key === 'brightness') && Graphics._canvas) { const b = opt('brightness', 100); Graphics._canvas.style.filter = b === 100 ? '' : 'brightness(' + b / 100 + ')'; }
        if ((all || key === 'soundMode') && WebAudio._context) { // mono: everything mixed into one channel
            const d = WebAudio._context.destination;
            d.channelCount = opt('soundMode', 'stereo') === 'mono' ? 1 : Math.min(2, d.maxChannelCount || 2);
            d.channelCountMode = 'explicit';
        }
        if (all || key === 'frame') { // panels and every window redrawn in the new skin
            const s = SceneManager._scene;
            if (s && s._perploPanels) s._perploPanels.children.concat(s._perploPopLayer ? s._perploPopLayer.parent.children : []).forEach(p => { p._size = ''; });
            if (s && s._windowLayer) windows(s).forEach(w => { if (w.refresh) w.refresh(); });
            if (s && s.drawOptionsHead) s.drawOptionsHead();
        }
    }
    if (window.PERPLO.Config) PERPLO.Config.onApply(applyOption);

    // FPS: with a limit of 30, every other frame is not drawn (the game keeps its pace).
    const _SceneManager_renderScene = SceneManager.renderScene;
    SceneManager.renderScene = function () {
        if (opt('fps', 60) === 30 && (this._perploOdd = !this._perploOdd)) return;
        _SceneManager_renderScene.call(this);
    };
    // The game stops while another window has the focus (MV 1.6.1 never stops), unless the options say it should not or
    // SAOR DOMINA's editor (F7, a window of its own) is open: the game is what it edits.
    const editing = () => { try { return !!(window.SAOR && SAOR.DOMINA && SAOR.DOMINA.require('mv/editor').isOpen()); } catch (e) { return false; } };
    const _SceneManager_updateScene = SceneManager.updateScene;
    SceneManager.updateScene = function () { if (!opt('focusPause', true) || document.hasFocus() || editing()) _SceneManager_updateScene.call(this); };
    // The sounds of the menus at their own volume.
    const _SoundManager_playSystemSound = SoundManager.playSystemSound;
    SoundManager.playSystemSound = function (n) {
        const k = opt('uiVolume', 100) / 100, s = $dataSystem && $dataSystem.sounds[n];
        if (k >= 1 || !s || !s.name) return _SoundManager_playSystemSound.call(this, n);
        AudioManager.playStaticSe(Object.assign({}, s, { volume: Math.round(s.volume * k) }));
    };
    // Text speed of the messages.
    const _Window_Message_updateShowFast = Window_Message.prototype.updateShowFast;
    Window_Message.prototype.updateShowFast = function () {
        _Window_Message_updateShowFast.call(this);
        if (opt('textSpeed', 'normal') === 'instant') this._showFast = true;
    };
    const _Window_Message_updateMessage = Window_Message.prototype.updateMessage;
    Window_Message.prototype.updateMessage = function () {
        const speed = opt('textSpeed', 'normal');
        if (speed === 'slow' && this._textState && (this._perploSlow = !this._perploSlow)) return true; // a letter every other frame
        const busy = _Window_Message_updateMessage.call(this);
        return speed === 'fast' && busy && this._textState && !this._waitCount && !this.pause ? _Window_Message_updateMessage.call(this) : busy; // two a frame
    };

    // Text wider than its box is never squeezed (MV's drawText narrows a text to the width it is given): it starts at the
    // left, still a moment, slides on to its end, and its start comes in again from the right, round and round.
    const HOLD = 90; // frames still at the start (the credits: at each end)
    const GAP = 60; // px between the end of the text and its start coming round
    function marquee(win) {
        win.setText = function (t) {
            if (t === this._mText) return;
            this.resetFontSettings();
            const w = Math.ceil(this.textWidth(t));
            Object.assign(this, { _mText: t, _mT: 0, _mX: null, _mW: w, _mLoop: w > this.contentsWidth() ? w + GAP : 0 });
            this.paintMarquee();
        };
        win.paintMarquee = function () {
            const x = -Core.tickerX(this._mT, this._mLoop, HOLD), y = (this.contentsHeight() - this.lineHeight()) / 2;
            if (x === this._mX) return;
            this._mX = x;
            this.contents.clear();
            this.drawText(this._mText, x, y, this._mW + 2); // as wide as it is
            if (this._mLoop) this.drawText(this._mText, x + this._mLoop, y, this._mW + 2);
        };
        const update = win.update;
        win.update = function () {
            update.call(this);
            if (this._mLoop) { this._mT++; this.paintMarquee(); }
        };
    }

    // The list of one page: a row per setting, its name on the left and its choices on the right.
    function Window_PerploOptions() { this.initialize.apply(this, arguments); }
    Window_PerploOptions.prototype = Object.create(Window_Selectable.prototype);
    Window_PerploOptions.prototype.constructor = Window_PerploOptions;
    Window_PerploOptions.prototype.initialize = function (x, y, w, h) {
        this._page = 0;
        Window_Selectable.prototype.initialize.call(this, x, y, w, h);
        this.refresh();
        this.select(this.firstRow());
        this.activate();
    };
    Window_PerploOptions.prototype.rows = function () { return OPTION_PAGES[this._page][2].filter(o => !o.when || o.when()); };
    Window_PerploOptions.prototype.maxItems = function () { return this.rows().length; };
    Window_PerploOptions.prototype.itemHeight = () => 46;
    Window_PerploOptions.prototype.option = function () { return this.rows()[this.index()] || null; };
    Window_PerploOptions.prototype.showPage = function (id) {
        this._page = Math.max(0, OPTION_PAGES.findIndex(p => p[0] === id));
        this.refresh();
        this.select(this.firstRow());
    };
    // The titles of the sections are not rows to stand on: the cursor goes over them (down or up, round the ends).
    const isTitle = o => !!(o && o.header);
    // The texts of a setting as F7 → Menús leaves them (SAOR DOMINA's menu data), else its own.
    const optText = (o, field) => { const t = (look().texts || {})[o.header ? '#' + o.header : o.key]; return t && t[field]; };
    const optLabel = o => optText(o, 'label') || (o.header || o.label);
    const optHelp = o => optText(o, 'help') || (typeof o.help === 'function' ? o.help() : o.help || '');
    Window_PerploOptions.prototype.firstRow = function () { const i = this.rows().findIndex(o => !isTitle(o)); return Math.max(0, i); };
    Window_PerploOptions.prototype.skipTitles = function (dir) {
        const rows = this.rows(), n = rows.length;
        let i = this.index();
        for (let k = 0; k < n && isTitle(rows[i]); k++) i = (i + dir + n) % n;
        this.select(i);
    };
    // Wherever the cursor lands, the titles right above its row stay in sight (going up, they stayed hidden over the top).
    Window_PerploOptions.prototype.ensureCursorVisible = function () {
        Window_Selectable.prototype.ensureCursorVisible.call(this);
        const rows = this.rows();
        let t = this.index();
        while (t > 0 && isTitle(rows[t - 1])) t--;
        if (t < this.index() && this.topRow() > t) this.setTopRow(t);
    };
    Window_PerploOptions.prototype.cursorDown = function (wrap) { Window_Selectable.prototype.cursorDown.call(this, wrap); this.skipTitles(1); };
    Window_PerploOptions.prototype.cursorUp = function (wrap) { Window_Selectable.prototype.cursorUp.call(this, wrap); this.skipTitles(-1); };
    const valueOf = o => (o.mv ? ConfigManager[o.key] : opt(o.key, o.def));
    function setValue(o, v) {
        if (o.mv) ConfigManager[o.key] = v;
        else PERPLO.Config.set(o.key, v);
        (o.follow || []).forEach(([key, mv]) => { if (mv) { if (key in ConfigManager) ConfigManager[key] = v; } else PERPLO.Config.set(key, v); });
    }
    // Left and right: the choice before or after (they stop at the ends); a slider moves a step.
    const isOn = o => !o.enabled || o.enabled();
    Window_PerploOptions.prototype.change = function (dir, wrap) {
        const o = this.option();
        if (!o || o.action || isTitle(o)) return;
        if (!isOn(o)) return SoundManager.playBuzzer();
        const v = valueOf(o);
        let next;
        if (o.slider) next = Math.max(o.slider.min, Math.min(o.slider.max, v + dir * o.slider.step));
        else {
            const i = Math.max(0, o.values.findIndex(x => String(x[0]) === String(v))), n = o.values.length;
            next = o.values[wrap ? (i + dir + n) % n : Math.max(0, Math.min(n - 1, i + dir))][0];
        }
        if (String(next) === String(v)) return;
        setValue(o, next);
        SoundManager.playCursor();
        this.redrawCurrentItem();
        if (o.key === 'frame' || o.key === 'glyphs' || o.key === 'padLayout' || o.key === 'hints' || o.key === 'screen') this.refresh(); // (the screen: the window size comes or goes)
        if (o.key === 'frame') this.callUpdateHelp(); // its name and what it is like
    };
    Window_PerploOptions.prototype.update = function () {
        Window_Selectable.prototype.update.call(this);
        if (this._pad !== padOn()) { this._pad = padOn(); this.refresh(); this.callUpdateHelp(); } // a pad came or went
    };
    Window_PerploOptions.prototype.isOkEnabled = () => true; // J changes a row or does its action (processOk)
    Window_PerploOptions.prototype.cursorRight = function () { this.change(1); };
    Window_PerploOptions.prototype.cursorLeft = function () { this.change(-1); };
    Window_PerploOptions.prototype.processOk = function () {
        const o = this.option();
        if (!o || isTitle(o)) return;
        if (o.action) { SoundManager.playOk(); o.action(this); return; }
        this.change(1, true);
    };
    Window_PerploOptions.prototype.resetAll = function () {
        PERPLO.Config.reset();
        OPTION_PAGES.forEach(p => p[2].forEach(o => { if (o.mv && o.def !== undefined && o.key in ConfigManager) { ConfigManager[o.key] = o.def; (o.follow || []).forEach(([k, mv]) => { if (mv && k in ConfigManager) ConfigManager[k] = o.def; }); } }));
        SoundManager.playOk();
        this.refresh();
    };
    Window_PerploOptions.prototype.drawItem = function (index) {
        const o = this.rows()[index], r = this.itemRect(index), c = this.contents;
        if (!o) return;
        if (isTitle(o)) { // the title of a section: its name in the accent colour and a line under it
            c.fontSize = 15;
            c.textColor = C.gold;
            c.drawText(optLabel(o).toUpperCase(), r.x + 6, r.y + 8, r.width - 12, r.height - 12);
            c.fillRect(r.x + 6, r.y + r.height - 8, r.width - 12, 1, rgba(C.gold, 0.55));
            this.resetFontSettings();
            return;
        }
        inset(c, r.x + 1, r.y + 3, r.width - 2, r.height - 6);
        this.changePaintOpacity(isOn(o));
        c.fontSize = 17;
        c.textColor = C.text;
        c.drawText(optLabel(o).toUpperCase(), r.x + 14, r.y, r.width * 0.4, r.height);
        const ax = r.x + Math.round(r.width * 0.4), aw = r.width - (ax - r.x) - 12, cy = r.y + 9, ch = r.height - 18, v = valueOf(o);
        if (o.action) {
            c.textColor = C.gold;
            c.drawText('›', ax, r.y, aw, r.height, 'right');
        } else if (o.skins) { // [ < NAME > ] in the colours of the skin that is on
            const k = skin();
            c.fillRect(ax + 2, cy, aw - 4, ch, k.bg);
            outline(c, ax + 2, cy, aw - 4, ch, 2, k.accent);
            c.fontSize = 17;
            c.textColor = k.accent;
            c.drawText('<', ax + 14, cy, 30, ch, 'left');
            c.drawText('>', ax + aw - 44, cy, 30, ch, 'right');
            c.textColor = k.text;
            c.drawText(k.name.toUpperCase(), ax + 44, cy, aw - 88, ch, 'center');
        } else if (o.slider) { // ten blocks and the value
            const s = o.slider, n = 10, bw = Math.floor((aw - 70) / n), lit = Math.round((v - s.min) / (s.max - s.min) * n);
            for (let i = 0; i < n; i++) c.fillRect(ax + i * bw, cy + 4, bw - 3, ch - 8, i < lit ? C.gold : 'rgba(255,255,255,0.12)');
            c.fontSize = 17;
            c.textColor = C.gold;
            c.drawText(v + (s.unit === '%' ? ' %' : ''), ax + n * bw, r.y, 70, r.height, 'right');
        } else { // the choices side by side, the one in use framed in gold
            const n = o.values.length, sw = Math.floor(aw / n);
            o.values.forEach(([val, label], i) => {
                const on = String(val) === String(v), x = ax + i * sw;
                if (on) { c.fillRect(x + 2, cy, sw - 4, ch, rgba(C.sel, 0.26)); outline(c, x + 2, cy, sw - 4, ch, 2, C.sel); }
                c.fontSize = 15;
                c.textColor = on ? C.gold : C.muted;
                c.drawText(label.toUpperCase(), x + 2, cy, sw - 4, ch, 'center');
            });
        }
        this.changePaintOpacity(true);
        this.resetFontSettings();
    };
    Window_PerploOptions.prototype.updateHelp = function () {
        const o = this.option();
        this._helpWindow.setText(!o || isTitle(o) ? '' : isOn(o) ? optHelp(o) : o.off);
    };

    // The page: the title, the tabs of the six pages, the list and the help under it.
    Scene_Options.prototype.createOptionsWindow = function () {
        const W = Graphics.boxWidth, H = Graphics.boxHeight, head = 92, foot = 76;
        this._perploHead = new Window_Base(M, M, W - 2 * M, head);
        const w = this._optionsWindow = new Window_PerploOptions(M, head + 2 * M, W - 2 * M, H - head - foot - 4 * M);
        this._helpWindow = new Window_Help(1);
        this._helpWindow.move(M, H - foot - M, W - 2 * M, foot);
        marquee(this._helpWindow);
        w.setHelpWindow(this._helpWindow);
        w.setHandler('cancel', this.popScene.bind(this));
        const turn = dir => () => { w.showPage(OPTION_PAGES[(w._page + dir + OPTION_PAGES.length) % OPTION_PAGES.length][0]); this.drawOptionsHead(); w.activate(); };
        w.setHandler('pageup', turn(-1));
        w.setHandler('pagedown', turn(1));
        this.addWindow(this._perploHead);
        this.addWindow(w);
        this.addWindow(this._helpWindow);
        this.drawOptionsHead();
    };
    Scene_Options.prototype.drawOptionsHead = function () {
        const h = this._perploHead, c = h.contents, cw = h.contentsWidth();
        c.clear();
        c.fontSize = 22;
        c.textColor = C.gold;
        c.drawText('AJUSTES', 0, -2, cw, 28, 'center');
        const tw = Math.floor((cw - 120) / OPTION_PAGES.length), x0 = 60;
        OPTION_PAGES.forEach(([id, name], i) => {
            const on = i === this._optionsWindow._page, x = x0 + i * tw;
            if (on) { c.fillRect(x + 2, 28, tw - 4, 27, rgba(C.sel, 0.28)); outline(c, x + 2, 28, tw - 4, 27, 2, C.sel); }
            c.fontSize = 15;
            c.textColor = on ? C.gold : C.text;
            c.drawText(name.toUpperCase(), x + 2, 28, tw - 4, 27, 'center');
        });
        if (opt('hints', true)) { keycap(c, glyphOf('pageup', 'Q'), 14, 30, 'pageup'); const e = glyphOf('pagedown', 'E'); keycap(c, e, cw - 14 - capWidth(c, e, 'pagedown'), 30, 'pagedown'); }
    };

    //-------------------------------------------------------------------------
    // La pantalla de título: el fondo del proyecto (sus imágenes, o las capas
    // de otro plugin), el título del juego en oro, el menú en un recuadro en el
    // centro y «Pulsa J» mientras espera. Continuar (la última partida
    // guardada) y Cargar partida solo están si hay partidas guardadas.
    //-------------------------------------------------------------------------
    Window_TitleCommand.prototype.makeCommandList = function () {
        this.addCommand('Nueva partida', 'newGame');
        if (this.isContinueEnabled()) {
            this.addCommand('Cargar partida', 'load');
            this.addCommand('Continuar', 'continue');
        }
        this.addCommand('Opciones', 'options');
        this.addCommand('Créditos', 'credits');
        this.addCommand('Salir', 'exit');
    };
    Window_TitleCommand.prototype.windowWidth = () => 320; // a small box: the names in the middle, «ARCHIVO n» clear of them
    // SRD_SuperToolsEngine keeps window layouts by this name (data/Windows.json): the one saved for MV's title menu
    // (MV's own size and place) is not this menu's. Its window editor still moves this one, under its own name.
    Window_TitleCommand.prototype.getWindowCode = () => 'Window_PerploTitle';
    Window_TitleCommand.prototype.updatePlacement = function () {
        const h = this.fittingHeight(this.maxItems()); // as tall as its commands, none more (a saved layout may say otherwise)
        if (this.height !== h || this.width !== this.windowWidth()) { this.width = this.windowWidth(); this.height = h; this.createContents(); this.refresh(); }
        this.x = (Graphics.boxWidth - this.width) / 2;
        this.y = Graphics.boxHeight - this.height - 40; // («Pulsa J», under it, only shows while it is closed)
    };
    Window_TitleCommand.prototype.drawItem = function (index) {
        // only the name, in the middle of its row: no icon, no diamond (the user's call, 1.20.0)
        const r = this.itemRectForText(index), c = this.contents;
        this.resetTextColor();
        this.changePaintOpacity(this.isCommandEnabled(index));
        this.drawText(this.commandName(index).toUpperCase(), r.x, r.y, r.width, 'center');
        this.changePaintOpacity(true);
        if (this.commandSymbol(index) === 'continue') { // which file it loads
            c.fontSize = 14;
            c.textColor = C.muted;
            c.drawText('ARCHIVO ' + DataManager.latestSavefileId(), r.x, r.y, r.width, this.lineHeight(), 'right');
            this.resetFontSettings();
        }
    };
    // The game's name in gold with its ornament (when the database says to draw it), the subtitle and the small line.
    Scene_Title.prototype.drawGameTitle = function () {
        const name = $dataSystem.gameTitle;
        if (!name) return;
        const t = bigTitle(name, 60);
        this._gameTitleSprite.bitmap.blt(t.bitmap, 0, 0, t.bitmap.width, t.bitmap.height, t.x, 56);
    };
    const _Scene_Title_createForeground = Scene_Title.prototype.createForeground;
    Scene_Title.prototype.createForeground = function () {
        _Scene_Title_createForeground.call(this);
        const b = this._gameTitleSprite.bitmap, W = Graphics.width;
        b.fontSize = 22;
        b.textColor = C.silver;
        b.outlineWidth = 4;
        if (P.subtitle) b.drawText(P.subtitle.toUpperCase(), 0, 140, W, 30, 'center');
        b.fontSize = 14;
        b.textColor = C.muted;
        if (P.small) b.drawText(P.small, 0, 172, W, 22, 'center');
        this.addChild(this._perploPrompt = new Sprite(new Bitmap(W, 32)));
        this._perploPrompt.y = Graphics.height - 78;
        this._perploPrompt.alpha = 0;
        this.drawPrompt();
    };
    // «— PULSA J —», with the accept key of the device in use.
    Scene_Title.prototype.drawPrompt = function () {
        const p = this._perploPrompt.bitmap;
        this._perploOk = glyphOf('ok', 'J');
        p.clear();
        if (!P.prompt) return;
        p.fontSize = 20;
        p.textColor = C.gold;
        p.drawText('—  ' + P.prompt.replace('{ok}', this._perploOk).toUpperCase() + '  —', 0, 0, p.width, 32, 'center');
    };
    const _Scene_Title_createCommandWindow = Scene_Title.prototype.createCommandWindow;
    Scene_Title.prototype.createCommandWindow = function () {
        _Scene_Title_createCommandWindow.call(this);
        const w = this._commandWindow;
        w.setHandler('continue', this.perploContinue.bind(this));
        w.setHandler('load', () => { w.close(); SceneManager.push(Scene_Load); });
        w.setHandler('credits', () => { w.close(); SceneManager.push(Scene_PerploCredits); });
        w.setHandler('exit', () => { w.close(); this.fadeOutAll(); this._perploExit = true; });
        dress(this);
    };
    // The last game saved, at once (as the load screen does it).
    Scene_Title.prototype.perploContinue = function () {
        if (!DataManager.loadGame(DataManager.latestSavefileId())) { SoundManager.playBuzzer(); return this._commandWindow.activate(); }
        SoundManager.playLoad();
        this._commandWindow.close();
        this.fadeOutAll();
        Scene_Load.prototype.reloadMapIfUpdated.call(this);
        SceneManager.goto(Scene_Map);
        this._perploLoaded = true;
    };
    // Back from Opciones, Créditos or Cargar, the menu is there at once: «Pulsa J» (SRD_PressStart's wait) only at first.
    const _Scene_Title_start = Scene_Title.prototype.start;
    Scene_Title.prototype.start = function () {
        _Scene_Title_start.call(this);
        if ([Scene_Options, Scene_Load, Scene_PerploCredits].some(c => SceneManager.isPreviousScene(c))) this._isWaitingForInputStarter = false;
    };
    const _Scene_Title_update = Scene_Title.prototype.update;
    Scene_Title.prototype.update = function () {
        _Scene_Title_update.call(this);
        const w = this._commandWindow, wait = this._perploWait = w.isClosed() && !this._perploExit ? (this._perploWait || 0) + 1 : 0;
        this._perploPrompt.alpha = wait > 40 ? 0.6 + 0.4 * Math.cos((wait - 40) / 12) : 0; // only while it waits to be opened
        if (this._perploOk !== glyphOf('ok', 'J')) this.drawPrompt(); // keyboard or pad
        if (this._perploExit && !this.isBusy()) { const w = nwWindow(); if (w) w.close(); else SceneManager.exit(); } // NW.js 0.95 leaves its window open after MV's exit
    };
    const _Scene_Title_terminate = Scene_Title.prototype.terminate;
    Scene_Title.prototype.terminate = function () {
        _Scene_Title_terminate.call(this);
        if (this._perploLoaded) $gameSystem.onAfterLoad(); // as the load screen does on the way out
    };

    // Créditos: the text of the parameter in a panel; when it does not fit, it slides up and back, as the help does.
    function Scene_PerploCredits() { this.initialize.apply(this, arguments); }
    Scene_PerploCredits.prototype = Object.create(Scene_MenuBase.prototype);
    Scene_PerploCredits.prototype.constructor = Scene_PerploCredits;
    Scene_PerploCredits.prototype.create = function () {
        Scene_MenuBase.prototype.create.call(this);
        const W = Graphics.boxWidth, H = Graphics.boxHeight, w = this._creditsWindow = new Window_Selectable((W - 600) / 2, 48, 600, H - 96);
        const lines = String(P.credits).split('\n'), lh = 32, cw = w.contentsWidth(), head = 44;
        w.contents = new Bitmap(cw, Math.max(w.contentsHeight(), head + lines.length * lh));
        heading(w, 'Créditos', 0, 0, cw);
        lines.forEach((l, i) => {
            const gold = /^#/.test(l);
            w.contents.fontSize = gold ? 18 : 22;
            w.contents.textColor = gold ? C.gold : C.text;
            w.contents.drawText(gold ? l.replace(/^#\s*/, '').toUpperCase() : l, 0, head + i * lh, cw, lh, 'center');
        });
        this._over = w.contents.height - w.contentsHeight();
        this._t = 0;
        w.refresh = () => {}; // drawn once, here
        w.setHandler('cancel', this.popScene.bind(this));
        w.activate();
        this.addWindow(w);
    };
    Scene_PerploCredits.prototype.update = function () {
        Scene_MenuBase.prototype.update.call(this);
        this._creditsWindow.origin.y = -Core.marqueeX(this._t++, this._over, HOLD);
    };
    window.Scene_PerploCredits = Scene_PerploCredits;

    // A window another plugin opens by itself on a scene (SAOR DOMINA's death menu): the panel, the gold cursor, the
    // commands as in the pause (their icons named with `prefix`: «death» → deathQuit...) and, over it, a title.
    function dressWindow(scene, w, title, prefix) {
        w.opacity = 0;
        w._refreshCursor = goldCursor;
        w.drawItem = function (index) { drawCommand(this, index, iconKey(prefix, this.commandSymbol(index))); };
        w.refresh();
        w._refreshCursor();
        const at = scene.children.indexOf(w);
        scene.addChildAt(w._perploPanel = new Sprite_PerploPanel(w), at);
        if (!title) return;
        const t = bigTitle(title, 44);
        t.y = w.y - 84;
        t.update = () => { t.alpha = w.visible ? w.openness / 255 : 0; };
        scene.addChildAt(t, at);
    }
    PERPLO.MenuDraw.dressWindow = dressWindow;
    // The settings of Opciones as they come (F7 → Menús edits their texts): per tab, its rows and section titles.
    PERPLO.MenuDraw.optionRows = () => OPTION_PAGES.map(([id, name, rows]) => ({ id, name, rows: rows.map(o => (o.header ? { title: o.header } : { key: o.key, label: o.label, help: typeof o.help === 'function' ? '' : o.help || '' })) }));

    const _Scene_Menu_create = Scene_Menu.prototype.create;
    Scene_Menu.prototype.create = function () {
        _Scene_Menu_create.call(this);
        const c = this._commandWindow, g = this._goldWindow, W = Graphics.boxWidth, H = Graphics.boxHeight;
        c.x = Math.round((W - c.width) / 2);
        c.y = Math.round((H - c.height - g.height - 8) / 2 + 24);
        g.x = Math.round((W - g.width) / 2);
        g.y = c.y + c.height + 8;
        this._statusWindow.hide(); // the party is in the game menu
        this._statusWindow.deactivate();
        if (P.title) {
            const t = this._perploTitle = bigTitle(P.title, 44);
            t.y = c.y - 84 + (Graphics.height - H) / 2;
            this.addChild(t);
        }
        dress(this);
        opening(this);
    };

    //-------------------------------------------------------------------------
    // Entrar, cambiar de página y salir. Al entrar desde el mapa, todo aparece
    // con un fundido y sube un poco. Al pulsar Q o W, la pestaña dorada se
    // desliza hasta la nueva y la página se va hacia un lado; MV crea la nueva
    // mientras se ve el hueco vacío (tarda un momento), y la nueva entra por el
    // otro lado. Nunca hay dos páginas a la vez en pantalla.
    //-------------------------------------------------------------------------
    const T = { dir: 0, litX: undefined }; // how the next page comes in: from which side, and where its gold tab starts
    const FRAMES = 14, LEAVE = 7, CLOSE = 9, POP = 7;
    const stats = PERPLO.Menu = { fades: 0 }; // how many pages came in from another page (for the checks)
    function opening(scene) {
        const a = scene._perplo = { t: -1, e: 0, side: T.dir, from: !T.dir, leave: null, close: null };
        T.dir = 0;
        if (!a.from) stats.fades++;
        windows(scene).forEach(w => {
            w._perploX = w.x;
            w._perploY = w.y;
            if (w._perploWhen) w._perploFade = w._perploWhen() ? 1 : 0;
        });
        pose(scene, 0);
    }
    // e: 0 (out) .. 1 (in place). The windows slide to their side and fade; from the map, the strip, the title and
    // the dark backdrop come and go with them.
    function pose(scene, e) {
        const a = scene._perplo, side = a.leave ? -a.leave.dir : a.side, dx = side * 26 * (1 - e), dy = side ? 0 : 14 * (1 - e);
        a.e = e;
        windows(scene).forEach(w => {
            if (w._perploX === undefined) return;
            w.x = w._perploX + dx;
            w.y = w._perploY + dy;
        });
        if ((a.from && !a.leave) || a.close) { // to another page the strip stays (the first page came from the map: it rose then)
            if (scene._perploTop) scene._perploTop.y = -TOP * (1 - e);
            if (scene._perploTitle) scene._perploTitle.alpha = e;
            if (scene._perploBack) scene._perploBack.alpha = e;
        }
        paint(scene);
    }
    // Every window at the scene's fade, and each pop-up at its own; the veil as dark as the most shown pop-up.
    function paint(scene) {
        let pop = 0;
        windows(scene).forEach(w => {
            if (w._perploSnap && w._perploWhen && !w._perploWhen()) w._perploFade = 0; // gone at once, no fade-out
            const f = w._perploFade === undefined ? 1 : w._perploFade;
            w.alpha = scene._perplo.e * f;
            if (w._perploWhen) w.visible = f > 0;
            if (w._perploPop) {
                pop = Math.max(pop, f);
                if (w._perploX === undefined && !w._perploStill) w.y = w._perploBaseY + Math.round(14 * (1 - Core.ease(f))); // it rises into place
            }
        });
        if (scene._perploVeil) scene._perploVeil.alpha = pop * scene._perplo.e;
    }
    function tick(scene) {
        const a = scene._perplo;
        if (!a) return;
        windows(scene).forEach(w => { if (w._perploWhen) w._perploFade = Core.toward(w._perploFade, w._perploWhen() ? 1 : 0, 1 / POP); });
        if (a.close) {
            a.close.t++;
            pose(scene, 1 - Core.ease(a.close.t / CLOSE));
            if (a.close.t === CLOSE) a.close.then();
        } else if (a.leave) {
            a.leave.t++;
            pose(scene, 1 - Core.ease(a.leave.t / LEAVE));
            if (a.leave.t === LEAVE) { // the page goes; MV makes the next one while this empty frame stays on screen
                T.dir = a.leave.dir;
                T.litX = scene._perploTop ? scene._perploTop.litX() : undefined;
                SceneManager.goto(a.leave.page.scene());
            }
        } else if (a.t >= 0 && a.t < FRAMES) {
            a.t++;
            pose(scene, Core.ease(a.t / FRAMES));
            if (a.t === FRAMES) windows(scene).forEach(w => { w._perploX = undefined; }); // from here on the windows are theirs again
        } else paint(scene);
    }
    function hold(scene) { // every window where it is now, still, for an animation out
        windows(scene).forEach(w => { if (w.deactivate) w.deactivate(); w._perploX = w.x; w._perploY = w.y; });
    }
    // Closing with a fade, then MV's popScene.
    function closing(scene, then) {
        const a = scene._perplo;
        if (!a || a.close || a.leave) return;
        hold(scene);
        a.close = { t: 0, then: () => { keepLook(scene); then(); } };
    }
    // Back on the map (1.36.0, 12-11-2026: the windows faded, then the blurred picture behind them went and the map was there from
    // one frame to the next). The picture stays over the map a moment and dissolves into it. Nothing new is made: the sprite shows
    // the menu's own picture (PERPLO_CORE keeps it on the card until a later menu), and it goes when it is clear. It goes on the
    // map scene that waits (the one the menu came from, kept) and moves itself as a child of it: nothing of the map is wrapped.
    const BACK = 12;
    function keepLook(scene) {
        const map = kept.scene, stack = SceneManager._stack, bg = scene._backgroundSprite;
        if (!map || stack[stack.length - 1] !== Scene_Map || !bg || !bg.texture || bg.visible === false) return;
        if (map._perploLook) map._perploLook.done();
        const sp = new PIXI.Sprite(bg.texture);
        let t = 0;
        sp.done = () => { map.removeChild(sp); sp.destroy(); if (map._perploLook === sp) map._perploLook = null; }; // (only the sprite: the texture is the menu's)
        sp.update = () => { t++; sp.alpha = 1 - Core.ease(t / BACK); if (t >= BACK) sp.done(); };
        map.addChild(sp);
        map._perploLook = sp;
    }
    function leaving(scene, dir, page) {
        hold(scene);
        scene._perplo.leave = { t: 0, dir, page };
    }
    [Scene_Menu, Scene_Options, Scene_Save, Scene_Load, Scene_GameEnd, window.Scene_PerploControls, Scene_PerploCredits].filter(Boolean).forEach(cls => {
        const start = cls.prototype.start, update = cls.prototype.update, create = cls.prototype.create;
        if (cls !== Scene_Menu) cls.prototype.create = function () { create.call(this); dress(this); opening(this); };
        cls.prototype.start = function () { start.call(this); if (this._perplo) this._perplo.t = 0; };
        cls.prototype.update = function () {
            update.call(this);
            tick(this);
            const close = cls === Scene_Menu && this.isActive() && !SceneManager.isSceneChanging() && this._commandWindow.active && (closeAsked === 'pause' || Input.isTriggered('perploPause'));
            if (this.isActive()) closeAsked = '';
            if (close) { SoundManager.playCancel(); this.popScene(); } // Esc (Select): the pause closes, from its own window
        };
    });
    const _Scene_Menu_popScene = Scene_Menu.prototype.popScene;
    Scene_Menu.prototype.popScene = function () { closing(this, () => _Scene_Menu_popScene.call(this)); };

    // A scene of another plugin (a crafting table, a bestiary) dressed as these menus, by code: the dark dotted backdrop, a panel
    // behind each window, the cursor and the arrows of the skin, and the fade that rises in and out. Call it once with the scene's
    // class (a Scene_MenuBase) after the class is made; the scene closes with `popScene` (the fade out, then MV's). Windows made in
    // `create` are dressed; mark a pop-up with `PERPLO.MenuDraw.popup(window, () => shown)` before `create` ends and it comes up over
    // a veil, faded in while `shown` holds. Returns false (and says why) if it cannot.
    function styleScene(cls) {
        if (typeof cls !== 'function' || !(cls.prototype instanceof Scene_MenuBase)) { diag('error', 'styleScene pide la clase de una escena (Scene_MenuBase)'); return false; }
        if (extraStyled.indexOf(cls) >= 0) return true;
        extraStyled.push(cls);
        const proto = cls.prototype, create = proto.create, start = proto.start, update = proto.update, popScene = proto.popScene;
        proto.create = function () { create.call(this); dress(this); opening(this); };
        proto.start = function () { start.call(this); if (this._perplo) this._perplo.t = 0; };
        proto.update = function () { update.call(this); tick(this); };
        proto.popScene = function () { closing(this, () => popScene.call(this)); };
        return true;
    }
    Object.assign(PERPLO.MenuDraw, { styleScene, popup: showWhile, keycap, capWidth, version: VERSION }); // keycap: the keys of other plugins' screens look like these
    // The pieces these menus are drawn with, for the screens of other plugins (1.37.0, the shop): an icon at any size, an icon in
    // its box, a dark inset, a section title with its line, a frame, the words of the effects of an item, and a sign before a number.
    PERPLO.MenuDraw.parts = { drawIcon, iconBox, inset, heading, outline, itemTerms: () => itemTerms, sign };

    //-------------------------------------------------------------------------
    // El menú de juego (Enter): páginas con las pestañas arriba. Cada una es la
    // escena de siempre (la de YEP si lo hay), con sus ventanas recolocadas.
    //-------------------------------------------------------------------------
    function Scene_PerploFormation() { this.initialize.apply(this, arguments); }
    Scene_PerploFormation.prototype = Object.create(Scene_MenuBase.prototype);
    Scene_PerploFormation.prototype.constructor = Scene_PerploFormation;
    // Choosing someone opens over the cards the player's own Equipo screen for them (1.40.0): the windows of Scene_Equip, laid out
    // by the Equipo page's layoutEquip and run by Scene_Equip's own handlers (PERPLO_EQUIP_CORE keeps the rates of life and magic;
    // a slot with nothing for it does not open). What other plugins show for them (PERPLO.Menu.registerPersonSection: a companion's
    // orders) is a page of it beside Equipo, drawn as Opciones: Q and E go from one to the other, and the strip on top names them.
    // K closes it, and the menu is on the leader again (D-178). The order of the party is not changed here: Tab does it on the map.
    // Until 1.39.0 a sheet of its own (the slots and the orders side by side), which the user (13-12-2026) found odd: it was not
    // the screen the player has.
    Scene_PerploFormation.prototype.create = function () {
        Scene_MenuBase.prototype.create.call(this);
        const w = this._statusWindow = new Window_MenuStatus(0, 0);
        w.reserveFaceImages();
        w.selectLast();
        w.activate();
        w.setHandler('ok', this.onPersonOk.bind(this));
        w.setHandler('cancel', this.popScene.bind(this));
        this.addWindow(w);
        this.createPerson();
    };
    // A Scene_Equip that is never shown: its windows are this scene's (in the pop-up layer), its handlers MV's and the equipment
    // plugins'. They are made as that screen makes them (PERPLO_EQUIP_CORE's order).
    Scene_PerploFormation.prototype.createPerson = function () {
        const scene = this, eq = this._person = Object.create(Scene_Equip.prototype);
        eq._actor = $gameParty.leader();
        eq.addWindow = win => scene.addWindow(win);
        eq.popScene = () => scene.closePerson(); // K on its slots
        eq.nextActor = eq.previousActor = () => {}; // (the person is the one chosen)
        ['createHelpWindow', 'createCommandWindow', 'createStatusWindow', 'createSlotWindow', 'createItemWindow', 'createCompareWindow'].forEach(m => { if (eq[m]) eq[m](); });
        if (eq.updateLowerRightWindows) { eq._lowerRightVisibility = true; eq.updateLowerRightWindows(); }
        eq.refreshActor();
        eq._slotWindow.deactivate();
        const rows = this._personRows = new Window_PerploPersonRows();
        rows.setHandler('cancel', this.closePerson.bind(this));
        this.addWindow(rows);
        this.addWindow(rows.about = new Window_PerploPersonAbout());
        this._personTabs = [];
        this._personPage = ''; // '' while closed; 'equip', or the page of a section
    };
    Scene_PerploFormation.prototype.start = function () {
        Scene_MenuBase.prototype.start.call(this);
        this._statusWindow.refresh();
    };
    Scene_PerploFormation.prototype.onPersonOk = function () {
        const actor = $gameParty.members()[this._statusWindow.index()], eq = this._person;
        $gameParty.setMenuActor(actor);
        eq._actor = actor;
        eq.refreshActor();
        this._personRows.setActor(actor);
        this._personTabs = [PAGES.find(p => p.id === 'equip')].concat(sectionsOf(actor).map(sec => ({ id: 'person:' + sec.id, sec, name: String(ask(sec, 'title', [actor], sec.id)), icon: Number(sec.icon) || 0 })));
        eq._slotWindow.select(0);
        this.showPerson('equip');
        this.swapTop(true);
    };
    // One page of the pop-up: Equipo (its slots) or a section (its rows).
    Scene_PerploFormation.prototype.showPerson = function (id) {
        const eq = this._person, rows = this._personRows, tab = this._personTabs.find(t => t.id === id) || this._personTabs[0];
        this._personPage = tab.id;
        if (tab.sec) {
            eq._slotWindow.deactivate();
            rows.setSection(tab.sec);
            rows.activate();
            rows.callUpdateHelp();
        } else {
            rows.deactivate();
            eq._slotWindow.activate();
        }
        if (this._personTop) this._personTop.light(tab);
    };
    Scene_PerploFormation.prototype.closePerson = function () {
        this._person._slotWindow.deactivate();
        this._person._itemWindow.deactivate();
        this._personRows.deactivate();
        this._personPage = '';
        this.swapTop(false);
        this._statusWindow.refresh();
        this._statusWindow.activate();
        $gameParty.setMenuActor($gameParty.leader()); // (D-178: the menu opens on the leader)
    };
    // While the pop-up is open the strip on top is its own: Equipo and the sections of that one. It comes over the menu's, and goes,
    // fading.
    Scene_PerploFormation.prototype.swapTop = function (on) {
        if (on) {
            if (this._personTop) this.removeChild(this._personTop);
            this._personTop = new Sprite_PerploTop(this._personTabs[0], this._personTabs);
            this._personTop.alpha = 0;
            this.addChild(this._personTop);
        }
        this._personTopOn = on;
    };
    Scene_PerploFormation.prototype.update = function () {
        Scene_MenuBase.prototype.update.call(this);
        const t = this._personTop;
        if (t) {
            t.alpha = Core.toward(t.alpha, this._personTopOn ? 1 : 0, 1 / POP);
            t.y = this._perploTop ? this._perploTop.y : 0;
            if (!this._personTopOn && t.alpha === 0) { this.removeChild(t); this._personTop = null; }
        }
        // Q and E (or L1 and R1): the next page of the pop-up, from its slots or its rows
        if (!this._personPage || !this.isActive() || this._personTabs.length < 2 || !(this._person._slotWindow.active || this._personRows.active)) return;
        const dir = Input.isTriggered('pagedown') || Input.isTriggered('saor_spell3') ? 1 : Input.isTriggered('pageup') || Input.isTriggered('saor_spell1') ? -1 : 0;
        if (!dir) return;
        SoundManager.playCursor();
        this.showPerson(Core.cycle(this._personTabs.map(p => p.id), this._personPage, dir));
    };
    // While the pop-up shows Equipo this scene is the equipment screen (PERPLO_EQUIP_CORE 1.1.0 asks): what cannot be worn is
    // greyed in the list, not left out, and the windows of a piece's information and requirements follow the cursor.
    Scene_PerploFormation.prototype.isEquipScreen = function () { return this._personPage === 'equip'; };
    // closed with Enter while the pop-up is open: the menu still opens on the leader next time
    Scene_PerploFormation.prototype.terminate = function () {
        Scene_MenuBase.prototype.terminate.call(this);
        if (this._personPage) $gameParty.setMenuActor($gameParty.leader());
    };
    window.Scene_PerploFormation = Scene_PerploFormation;

    // What other plugins show for a person in Formación (PERPLO.Menu.registerPersonSection), in their order: each one a page of
    // the pop-up, beside Equipo. A section:
    //   {id, order, title(actor), when(actor), rows(actor) → [{label, value, about, real, icon, muted}], change(actor, row, dir)
    //   → changed, icon, badge(actor) → a word on its card in Formación or '' (1.43.0)}
    // about: what the value under the cursor does; real: a line of what the game has for it (in gold). Left and right change the
    // value, one step a press, and J the next one; icon (optional): the icon of its tab. A row's icon (1.44.0, optional) goes beside
    // its value; muted (1.44.0): the value greyed (nothing there). (1.41.0 to 1.43.0 also had a list of every value under the rows,
    // «choices», «multi» and set(): gone in 1.44.0.)
    const SECTIONS = [];
    const ask = (sec, fn, args, otherwise) => { try { return sec[fn].apply(sec, args); } catch (e) { diag('error', 'La sección «' + sec.id + '» falló en ' + fn + ': ' + e.message); return otherwise; } };
    const sectionsOf = actor => SECTIONS.filter(s => !s.when || ask(s, 'when', [actor], false));
    // (1.43.0) A word on that one's card in Formación (badge(actor) of a section: the first that says one), or ''.
    const badgeOf = actor => { for (const s of SECTIONS) { const b = typeof s.badge === 'function' ? ask(s, 'badge', [actor], '') : ''; if (b) return String(b); } return ''; };

    // A section's page, as a page of Opciones (1.40.0): a row per value, its name on the left and the value in its frame on the
    // right («< VALUE >», with its icon if it has one). Left and right (or J) change it. (1.44.0: no list of every value under the
    // rows, which the user (16-12-2026) found redundant beside the arrows.)
    function Window_PerploPersonRows() { this.initialize.apply(this, arguments); }
    Window_PerploPersonRows.prototype = Object.create(Window_Selectable.prototype);
    Window_PerploPersonRows.prototype.constructor = Window_PerploPersonRows;
    Window_PerploPersonRows.prototype.initialize = function () {
        this.actor = null;
        this.sec = null;
        this._rows = [];
        this._glow = 0;  // ticks left of the light on a value just changed
        Window_Selectable.prototype.initialize.call(this, 0, 0, 300, 200);
        this.deactivate();
    };
    Window_PerploPersonRows.prototype.setActor = function (actor) { this.actor = actor; };
    Window_PerploPersonRows.prototype.setSection = function (sec) {
        this.sec = sec;
        this.refresh();
        this.select(0);
    };
    Window_PerploPersonRows.prototype.maxItems = function () { return this._rows ? this._rows.length : 0; }; // (MV asks before initialize ends)
    Window_PerploPersonRows.prototype.itemHeight = () => 46;
    // The row under the cursor. Not row(): that is Window_Selectable's (the line the cursor is on), which MV asks to scroll and to
    // know if the cursor is in sight; until 1.40.1 it was overwritten here, and the cursor of the orders was never drawn.
    Window_PerploPersonRows.prototype.entry = function () { return (this._rows || [])[this.index()] || null; };
    Window_PerploPersonRows.prototype.refresh = function () {
        this._rows = this.actor && this.sec ? ask(this.sec, 'rows', [this.actor], []) : [];
        Window_Selectable.prototype.refresh.call(this);
        this.drawKeys();
        this.callUpdateHelp();
    };
    Window_PerploPersonRows.prototype.change = function (dir) {
        if (!this.entry()) return;
        if (ask(this.sec, 'change', [this.actor, this.index(), dir], false)) { SoundManager.playCursor(); this._glow = 20; this.refresh(); } else SoundManager.playBuzzer();
    };
    // Left and right: one step a press, never more while held (a held key went round every value).
    Window_PerploPersonRows.prototype.cursorRight = function () { if (Input.isTriggered('right')) this.change(1); };
    Window_PerploPersonRows.prototype.cursorLeft = function () { if (Input.isTriggered('left')) this.change(-1); };
    Window_PerploPersonRows.prototype.cursorPagedown = function () {}; // (Q and E go to the next page of the pop-up)
    Window_PerploPersonRows.prototype.cursorPageup = function () {};
    Window_PerploPersonRows.prototype.isOkEnabled = () => true;
    Window_PerploPersonRows.prototype.processOk = function () { this.change(1); }; // J: the next value
    Window_PerploPersonRows.prototype.update = function () {
        Window_Selectable.prototype.update.call(this);
        if (this._glow > 0 && --this._glow === 0) this.refresh(); // the light on the value just changed goes
    };
    const KEYS_H = 28;
    Window_PerploPersonRows.prototype.drawItem = function (index) {
        const row = this._rows[index], r = this.itemRect(index), c = this.contents;
        if (!row) return;
        inset(c, r.x + 1, r.y + 3, r.width - 2, r.height - 6);
        c.fontSize = 17;
        c.textColor = C.text;
        const label = String(row.label || '').toUpperCase(), value = String(row.value || '').toUpperCase();
        c.drawText(label, r.x + 14, r.y, Math.max(r.width * 0.4, Math.ceil(c.measureTextWidth(label)) + 2), r.height); // (never squeezed)
        const ax = r.x + Math.round(r.width * 0.4), aw = r.width - (ax - r.x) - 12, cy = r.y + 9, ch = r.height - 18;
        const lit = this._glow > 0 && index === this.index();
        c.fillRect(ax + 2, cy, aw - 4, ch, rgba(C.sel, lit ? 0.55 : 0.16)); // just changed: lit a moment
        outline(c, ax + 2, cy, aw - 4, ch, 2, lit ? C.gold : C.sel);
        c.textColor = C.gold;
        c.drawText('<', ax + 14, cy, 30, ch, 'left');
        c.drawText('>', ax + aw - 44, cy, 30, ch, 'right');
        c.textColor = row.muted ? C.muted : C.text;
        const vw = Math.ceil(c.measureTextWidth(value)) + 2, s = row.icon > 0 ? Math.min(Window_Base._iconWidth, ch - 2) : 0, gap = s ? 8 : 0;
        const x0 = ax + Math.round((aw - vw - s - gap) / 2); // the icon and the value, centred together, as wide as they are
        if (s) drawIcon(c, row.icon, x0, cy + Math.round((ch - s) / 2), s); // (1.44.0) its icon (a spell...)
        c.drawText(value, x0 + s + gap, cy, vw, ch);
        this.resetFontSettings();
    };
    // The keys of what can be done now, at the foot (with «Ayudas en pantalla»), as the device in use shows them.
    Window_PerploPersonRows.prototype.drawKeys = function () {
        if (!opt('hints', true) || !this.entry()) return;
        const c = this.contents, y = this.contentsHeight() - KEYS_H + 4, T = this.sec && this.sec.keys || {};
        let x = 6;
        [['ok', 'J', T.next || 'Cambiar'], ['escape', 'K', T.close || 'Cerrar']].forEach(([symbol, key, said]) => {
            x += keycap(c, glyphOf(symbol, key), x, y, symbol) + 6;
            c.fontSize = 14;
            c.textColor = C.muted;
            const tw = Math.ceil(c.measureTextWidth(said)) + 2;
            c.drawText(said, x, y - 2, tw, 24);
            x += tw + 18;
        });
        this.resetFontSettings();
    };
    // Below: what the row does.
    Window_PerploPersonRows.prototype.updateHelp = function () { this._helpWindow.setRow(this.entry()); };

    // Under the rows: what the value under the cursor does, and what the game has for it (in gold).
    function Window_PerploPersonAbout() { this.initialize.apply(this, arguments); }
    Window_PerploPersonAbout.prototype = Object.create(Window_Base.prototype);
    Window_PerploPersonAbout.prototype.constructor = Window_PerploPersonAbout;
    Window_PerploPersonAbout.prototype.initialize = function () {
        this._row = null;
        Window_Base.prototype.initialize.call(this, 0, 0, 300, 120);
    };
    Window_PerploPersonAbout.prototype.setRow = function (row) { this._row = row; this.refresh(); };
    Window_PerploPersonAbout.prototype.refresh = function () {
        const b = this.contents, w = this.contentsWidth(), h = this.contentsHeight(), row = this._row;
        b.clear();
        if (!row) return;
        b.fontSize = 18;
        b.textColor = C.text;
        const under = wrap(this, row.about || '', 0, 0, w, h);
        if (row.real) {
            b.fontSize = 16;
            b.textColor = C.gold;
            wrap(this, String(row.real), 0, under + 6, w, h);
        }
        this.resetFontSettings();
    };

    // Acciones (SAOR DOMINA): a page of its own; its windows are made by layoutMoves. The prototype is set here,
    // before PAGES dresses the page scenes (set after, it lost what they add).
    function Scene_PerploMoves() { this.initialize.apply(this, arguments); }
    Scene_PerploMoves.prototype = Object.create(Scene_MenuBase.prototype);
    Scene_PerploMoves.prototype.constructor = Scene_PerploMoves;
    window.Scene_PerploMoves = Scene_PerploMoves; // its windows: layoutMoves

    // SAOR DOMINA's spells, for Habilidades: its API gives each actor's four keys and the spell of each skill.
    const Domina = () => (window.SAOR && SAOR.DOMINA && SAOR.DOMINA.API && SAOR.DOMINA.API.spellSlots ? SAOR.DOMINA.API : null);

    // main: the windows from which Q and E change page (not while choosing inside it); actor: Tab changes the
    // person, from the first of them.
    // The pages are a registry (PERPLO.Menu.registerPage): order 10, 20... says where each goes.
    const PAGES = [
        { id: 'item', order: 10, scene: () => Scene_Item, main: ['_categoryWindow', '_itemWindow'], when: () => needs('item'), layout: layoutItem },
        { id: 'skill', order: 20, scene: () => Scene_Skill, main: ['_perploSlots'], actor: true, when: () => needs('skill') && !!Domina(), layout: layoutSkill },
        { id: 'moves', order: 30, scene: () => Scene_PerploMoves, main: ['_perploMoveSlots'], actor: true, layout: layoutMoves,
            when: () => { const a = $gameParty.menuActor() || $gameParty.leader(); return !!(Domina() && Domina().moves && (movesOf(a).length || toolSlotsOf(a).length)); } },
        // (1.42.0) Equipo only while Formación is not there: in it, choosing anyone (the leader too) opens the same screen. Hidden by
        // `when`, never taken out of the list: Formación's pop-up is made with this very page.
        { id: 'equip', order: 40, scene: () => Scene_Equip, main: ['_slotWindow'], actor: true, when: () => needs('equip') && (P.equipWithFormation || !formationShown()), layout: layoutEquip },
        { id: 'formation', order: 50, scene: () => Scene_PerploFormation, main: ['_statusWindow'], layout: layoutFormation, when: () => formationShown() }
    ];
    const formationShown = () => needs('formation') && $gameParty.size() >= 2 && $gameSystem.isFormationEnabled();
    const needs = name => Window_MenuCommand.prototype.needsCommand.call(null, name); // Sistema > Comandos del menú
    const shown = () => PAGES.filter(p => { try { return p.when(); } catch (e) { diag('error', 'La página «' + p.id + '» falló al decir si se ve: ' + e.message); return false; } });
    const nameOf = p => P.names[p.id] || p.name || { item: TextManager.item, skill: TextManager.skill, equip: TextManager.equip, formation: TextManager.formation, moves: 'Acciones' }[p.id] || p.id;
    const pageIcon = p => pickIcon((look().icons || {})[p.id], P.icons[p.id] !== undefined ? P.icons[p.id] : p.icon || 0);
    let last = 'item'; // the page the game menu opens on

    // The strip on top: Q ANTERIOR, every page with its icon (all as wide as the widest), SIGUIENTE W. The gold box
    // of the lit page is a sprite of its own that slides from tab to tab.
    function Sprite_PerploTop() { this.initialize.apply(this, arguments); }
    Sprite_PerploTop.prototype = Object.create(Sprite.prototype);
    Sprite_PerploTop.prototype.constructor = Sprite_PerploTop;
    // alone: true for a page opened alone (its tab only), or the tabs of Formación's pop-up (1.40.0: Equipo and the sections).
    Sprite_PerploTop.prototype.initialize = function (page, alone) {
        const W = Graphics.boxWidth, own = Array.isArray(alone), list = own ? alone : alone ? [page] : shown(), b = new Bitmap(W, TOP);
        Sprite.prototype.initialize.call(this, b);
        panel(b, 0, 0, W, TOP);
        if (own ? list.length > 1 : !alone) { // alone, there is no other page to go to
            b.fontSize = 14;
            b.textColor = C.silver;
            const hints = opt('hints', true), q = glyphOf('pageup', 'Q'), e = glyphOf('pagedown', 'E'); // the keys of the device in use
            const x0 = hints ? 12 + keycap(b, q, 12, 17, 'pageup') + 6 : 12;
            b.textColor = C.silver;
            b.drawText('ANTERIOR', x0, 17, 90, 22);
            b.fontSize = 14;
            const ew = hints ? capWidth(b, e, 'pagedown') : 0;
            if (hints) keycap(b, e, W - 12 - ew, 17, 'pagedown');
            b.textColor = C.silver;
            b.drawText('SIGUIENTE', W - 12 - ew - 6 - 90, 17, 90, 22, 'right');
        }
        b.fontSize = 17;
        const room = W - 2 * 124, widest = Math.max.apply(null, list.map(p => 44 + Math.ceil(b.measureTextWidth(nameOf(p))) + 12));
        const tw = Math.min(widest, Math.floor(room / list.length)), x = Math.round((W - tw * list.length) / 2);
        this._tabs = list.map((p, n) => ({ page: p, x: x + n * tw, w: tw }));
        this._lit = new Sprite(new Bitmap(tw, TOP - 20));
        this._lit.bitmap.gradientFillRect(0, 0, tw, TOP - 20, rgba(C.sel, 0.34), rgba(C.sel, 0.1), true);
        outline(this._lit.bitmap, 0, 0, tw, TOP - 20, 2, C.sel);
        this._lit.y = 10;
        this._names = new Sprite(new Bitmap(W, TOP));
        this.addChild(this._lit);
        this.addChild(this._names);
        this.light(page, own ? undefined : T.litX);
        this.x = (Graphics.width - W) / 2;
    };
    // The page lit: its name in gold, and the box on its way to it (from x, or already there).
    Sprite_PerploTop.prototype.light = function (page, fromX) {
        const b = this._names.bitmap, tab = this._tabs.find(t => t.page === page) || this._tabs[0];
        b.clear();
        b.fontSize = 17;
        this._tabs.forEach(t => {
            const on = t === tab;
            b.paintOpacity = on ? 255 : 170;
            drawIcon(b, pageIcon(t.page), t.x + 6, 12, 32);
            b.textColor = on ? C.gold : C.text;
            b.drawText(nameOf(t.page), t.x + 44, 10, t.w - 50, TOP - 20, 'left');
        });
        b.paintOpacity = 255;
        this._to = tab.x;
        if (fromX !== undefined || this._lit.x === 0) this._lit.x = fromX === undefined ? tab.x : fromX;
    };
    Sprite_PerploTop.prototype.litX = function () { return this._lit.x; };
    Sprite_PerploTop.prototype.update = function () {
        Sprite.prototype.update.call(this);
        const d = this._to - this._lit.x;
        this._lit.x = Math.abs(d) < 0.5 ? this._to : this._lit.x + d * 0.3;
    };

    // A page opened alone from another screen (1.37.0: Equipar in a shop): no strip of the other pages, Q and E do nothing,
    // and closing it goes back to that screen. Set by PERPLO.Menu.openAlone, taken by the next page made.
    let aloneNext = false;
    function dressPage(page) {
        const cls = page.scene(), create = cls.prototype.create, start = cls.prototype.start, update = cls.prototype.update;
        const popScene = cls.prototype.popScene;
        cls.prototype.create = function () {
            this._perploAlone = aloneNext;
            aloneNext = false;
            // the scene lays its windows out as always, in the room under the strip; then each goes to its place
            const h = Graphics._boxHeight, a = area();
            Graphics._boxHeight = a.h;
            try { create.call(this); } finally { Graphics._boxHeight = h; }
            // the layer back where MV has it (MV 1.6.1 clips its windows with the layer's x where it means its y, so a
            // moved layer draws them wrong): each window goes down instead
            this._windowLayer.move(this._windowLayer.x, (Graphics.height - h) / 2, Graphics.boxWidth, h);
            this._windowLayer.children.forEach(w => {
                w.y += a.y;
                if (w._handlers) { delete w._handlers.pageup; delete w._handlers.pagedown; } // Q and E change page
            });
            page.layout(this, a);
            dress(this);
            this.addChild(this._perploTop = new Sprite_PerploTop(page, this._perploAlone));
            opening(this);
        };
        cls.prototype.start = function () {
            start.call(this);
            this._perplo.t = 0; // now that everything has loaded
            emit('menuPage', { id: page.id, scene: cls.name });
        };
        cls.prototype.update = function () {
            update.call(this);
            tick(this);
            const a = this._perplo;
            if (!this.isActive() || SceneManager.isSceneChanging() || a.leave || a.close) return;
            const close = closeAsked === 'game' || Input.isTriggered('perploGame');
            closeAsked = '';
            if (close) { SoundManager.playCancel(); return this.popScene(); } // Enter (Start): the game menu closes, from any page
            const at = n => this[n] && this[n].active;
            if (!page.main.some(at)) return;
            const dir = this._perploAlone ? 0 : Input.isTriggered('pagedown') || Input.isTriggered('saor_spell3') ? 1 : Input.isTriggered('pageup') || Input.isTriggered('saor_spell1') ? -1 : 0; // Q/E, or L1/R1 (spells 1 and 3 on the map)
            if (dir && shown().length > 1) {
                SoundManager.playCursor();
                last = Core.cycle(shown().map(p => p.id), page.id, dir);
                const next = PAGES.find(p => p.id === last);
                this._perploTop.light(next); // the answer to the key, at once
                leaving(this, dir, next);
            } else if (page.actor && at(page.main[0]) && Input.isTriggered('tab') && $gameParty.size() >= 2) {
                SoundManager.playCursor();
                this.nextActor();
            }
        };
        cls.prototype.popScene = function () { closing(this, () => popScene.call(this)); };
    }
    PAGES.forEach(dressPage);
    // The registry of the game menu, for other plugins: a page of their own (a crafting table, a bestiary) among these,
    // without touching this file. Its scene is dressed as the others (the strip of tabs, Q and E, the transitions).
    Object.assign(PERPLO.Menu, {
        VERSION, API_VERSION,
        registerPage(def) {
            const e = Core.addPage(PAGES, def);
            if (e) { diag('error', 'Página no añadida: ' + e); return false; }
            try { dressPage(PAGES.find(p => p.id === def.id)); } catch (err) { diag('error', 'La escena de la página «' + def.id + '» no se pudo preparar: ' + err.message); }
            return true;
        },
        unregisterPage(id) { const i = PAGES.findIndex(p => p.id === id); if (i >= 0) PAGES.splice(i, 1); return i >= 0; },
        // A page of a person's pop-up in Formación (1.39.0; above, SECTIONS says its shape). The same id again replaces it.
        registerPersonSection(def) {
            if (!def || typeof def.id !== 'string' || !def.id || typeof def.rows !== 'function' || typeof def.change !== 'function') {
                diag('error', 'Sección no añadida: pide {id, rows(actor), change(actor, fila, dir)}');
                return false;
            }
            this.unregisterPersonSection(def.id);
            SECTIONS.push(def);
            SECTIONS.sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
            return true;
        },
        unregisterPersonSection(id) { const i = SECTIONS.findIndex(s => s.id === id); if (i >= 0) SECTIONS.splice(i, 1); return i >= 0; },
        // A page on its own over the screen in use (a shop's Equipar): its tab alone on the strip, and back to that screen.
        openAlone(id) {
            const page = PAGES.find(p => p.id === id);
            if (!page) { diag('error', 'openAlone: no hay página «' + id + '»'); return false; }
            aloneNext = true;
            closeAsked = ''; // (an Enter in that screen was not for this page)
            SceneManager.push(page.scene());
            return true;
        },
        pages: () => PAGES.map(p => ({ id: p.id, order: p.order, name: nameOf(p) })),
        visiblePages: () => shown().map(p => p.id)
    });

    //-------------------------------------------------------------------------
    // Piezas comunes de las páginas.
    //-------------------------------------------------------------------------
    // The help window as a detail panel: the icon and name of what is chosen, tags and lines about it (`about(item)`,
    // optional: { tags, lines, text }, text standing in for an empty description) and its description.
    function detailHelp(help, about) {
        help.standardFontSize = () => 19;
        help.lineHeight = () => 25;
        help.setItem = function (item) {
            this._perploItem = item;
            this._text = item ? item.description : '';
            this.refresh();
        };
        help.setText = function (t) {
            this._perploItem = null;
            this._text = t;
            this.refresh();
        };
        help.refresh = function () {
            this.contents.clear();
            const item = this._perploItem, cw = this.contentsWidth();
            if (!item) return wrap(this, this._text, 0, 0, cw);
            const more = (about && about(item)) || {};
            iconBox(this.contents, item.iconIndex, 0, 4, 32);
            this.contents.fontSize = 24;
            this.changeTextColor(C.gold);
            this.drawText(item.name, 52, 0, cw - 52);
            let x = 52, y = 66;
            (more.tags || []).forEach(t => { x += chip(this.contents, t, x, 34, C.silver) + 6; });
            this.resetFontSettings();
            (more.lines || []).forEach(l => { bullet(this.contents, 8, y + 12); this.drawText(l, 22, y, cw - 22); y += this.lineHeight(); });
            wrap(this, item.description || more.text, 0, y + (more.lines && more.lines.length ? 6 : 0), cw);
        };
        help.refresh();
    }
    // The tags of a spell are the developer's (F7: «Etiquetas en el menú Magia», the skill's menuTags): nothing is worked
    // out by code (13-10-2026). They flow in rows within a width: what does not fit goes to the next row.
    const menuTagsOf = skill => { const sp = skill && Domina() && Domina().spellOf(skill); return (sp && sp.menuTags) || []; };
    const chipW = (bitmap, label) => { bitmap.fontSize = 15; return Math.ceil(bitmap.measureTextWidth(label)) + 16; };
    function chipFlow(bitmap, list, x0, y, width, color, align) {
        const rows = [[]];
        let x = 0;
        list.forEach(t => { const w = chipW(bitmap, t); if (x && x + w > width) { rows.push([]); x = 0; } rows[rows.length - 1].push([t, w]); x += w + 8; });
        rows.forEach((row, i) => {
            let cx = x0 + (align === 'center' ? Math.round((width - row.reduce((n, r) => n + r[1] + 8, -8)) / 2) : 0);
            row.forEach(([t, w]) => { chip(bitmap, t, cx, y + i * 28, color); cx += w + 8; });
        });
        return y + rows.length * 28;
    }
    // Magia's card of what is pointed at: its icon big in a frame, its name, its tags (the developer's, then the cost and
    // the wait), a line and its description; with nothing pointed at, a text.
    function magicCard(help, tagsOf) {
        help.setItem = function (item) { this._perploItem = item; this._text = ''; this.refresh(); };
        help.setText = function (t) { this._perploItem = null; this._text = t; this.refresh(); };
        help.refresh = function () {
            this.contents.clear();
            const item = this._perploItem, c = this.contents, cw = this.contentsWidth();
            if (!item) { this.contents.fontSize = 18; return wrap(this, this._text || '', 0, 0, cw); }
            const S = 88;
            inset(c, 0, 0, S, S);
            outline(c, 3, 3, S - 6, S - 6, 1, rgba(C.goldDim, 0.8));
            drawIcon(c, item.iconIndex, 12, 12, S - 24);
            c.fontSize = 32;
            c.textColor = C.text;
            c.drawText(item.name, S + 18, 2, cw - S - 18, 42);
            const under = chipFlow(c, tagsOf(item), S + 18, 50, cw - S - 18, C.silver); // as many rows as the tags need
            const line = Math.max(S + 12, under + 8);
            c.fillRect(0, line, cw, 1, rgba(C.goldDim, 0.8));
            this.resetFontSettings();
            this.contents.fontSize = 18;
            wrap(this, item.description || '', 0, line + 12, cw, this.contentsHeight());
        };
        help.refresh();
    }
    // A command window laid out in one row.
    function oneRow(w) {
        w.maxCols = () => Math.max(1, w.maxItems());
        w.numVisibleRows = () => 1;
        w.itemTextAlign = () => 'center';
    }
    // MV's window for choosing who an item is for: the face, the name, the states, HP and MP (no level, no class).
    function actorPicker(w) {
        w.drawItemStatus = function (index) {
            const actor = $gameParty.members()[index], r = this.itemRect(index), x = r.x + 162, cw = r.width - 172, y = r.y + r.height / 2 - 56;
            drawName(this, actor, x, y, cw - 100, 24);
            this.drawActorIcons(actor, x + cw - 96, y, 96);
            this.drawActorHp(actor, x, y + 38, cw);
            this.drawActorMp(actor, x, y + 74, cw);
        };
    }
    // An actor window over the middle, over the veil.
    function pickerPopup(s, a) {
        if (!s._actorWindow) return;
        const w = s._actorWindow;
        actorPicker(w);
        place(w, a.x + (a.w - 520) / 2, a.y + 40, 520, a.h - 80);
        showWhile(w, () => w.active, true);
        s.showSubWindow = function (win) { win.show(); win.activate(); }; // MV would put it on one side
    }

    //-------------------------------------------------------------------------
    // Objetos: la mochila y lo que suma lo señalado; al elegir, su carta.
    //-------------------------------------------------------------------------
    const itemTerms = {
        get hp() { return TextManager.hpA; }, get mp() { return TextManager.mpA; }, get tp() { return TextManager.tpA; },
        add: 'Pone', remove: 'Quita', learn: 'Enseña',
        state: id => ($dataStates[id] && $dataStates[id].name) || '', param: id => TextManager.param(id), skill: id => ($dataSkills[id] && $dataSkills[id].name) || ''
    };
    // YEP's item status window as «what it adds»: the item, big, and only what it changes.
    function gainPanel(w) {
        w.refresh = function () {
            this.contents.clear();
            const item = this._item, cw = this.contentsWidth(), s = 72; // the icon at 64, as in the bag
            if (!item) {
                this.contents.fontSize = 17;
                this.changeTextColor(C.muted);
                this.contents.drawText('Señala un objeto para ver', 0, 120, cw, 28, 'center');
                this.contents.drawText('lo que suma o lo que hace.', 0, 148, cw, 28, 'center');
                return this.resetFontSettings();
            }
            iconBox(this.contents, item.iconIndex, (cw - s) / 2, 6, 64);
            this.contents.fontSize = 22;
            this.changeTextColor(C.gold);
            this.drawText(item.name, 0, s + 14, cw, 'center');
            const usable = DataManager.isItem(item);
            heading(this, usable ? 'Al usarlo' : 'Suma al equipo', 0, s + 56, cw);
            const rows = usable ? Core.effects(item.effects, itemTerms) : Core.gains(item.params).map(([i, v]) => [TextManager.param(i), sign(v)]);
            rows.forEach(([label, value], n) => {
                const y = s + 90 + n * 38;
                if (y + 34 > this.contentsHeight()) return;
                inset(this.contents, 0, y, cw, 34);
                this.contents.fontSize = 17;
                this.changeTextColor(this.systemColor());
                this.contents.drawText(label, 10, y, cw - 110, 34);
                this.changeTextColor(/^-/.test(value) ? C.down : /^\+/.test(value) ? C.up : C.text);
                this.contents.drawText(value, cw - 150, y, 140, 34, 'right');
            });
            if (!rows.length) {
                this.contents.fontSize = 17;
                this.changeTextColor(C.muted);
                this.contents.drawText(usable ? 'Nada que se pueda medir.' : 'No cambia los atributos.', 0, s + 90, cw, 34, 'center');
            }
            // and what it is: always there (an item with none says so; it is written in RPG Maker's database)
            let top = s + 90 + Math.max(1, rows.length) * 38 + 12;
            const desc = String(item.description || '').trim();
            // a weapon or an armor that wears: its durability, as in Equipo (12-10-2026)
            if (DataManager.getDurability && !DataManager.isItem(item) && DataManager.isIndependent && DataManager.isIndependent(item) && DataManager.getDurability(item) >= 0) {
                this.contents.fontSize = 17;
                this.changeTextColor(this.systemColor());
                this.contents.drawText('Durabilidad', 10, top, cw - 110, 28);
                this.changeTextColor(C.text);
                this.contents.drawText(String(DataManager.getDurability(item)), cw - 150, top, 140, 28, 'right');
                top = durabilityBar(this, item, 10, top + 30, cw - 20) + 10;
            }
            if (top + 60 < this.contentsHeight()) {
                heading(this, 'Descripción', 0, top, cw);
                this.resetFontSettings();
                this.contents.fontSize = 17;
                let dy = top + 34; // a special object: first, where it is put on a key (not from here: 12-10-2026)
                if (Domina() && Domina().toolOf && Domina().toolOf(item)) {
                    this.changeTextColor(C.silver);
                    this.contents.drawText('Se pone en una tecla en «' + nameOf(PAGES.find(p => p.id === 'moves')) + '».', 0, dy, cw, 28);
                    this.resetTextColor();
                    dy += 30;
                }
                if (desc) wrap(this, desc, 0, dy, cw, this.contentsHeight());
                else { this.changeTextColor(C.muted); this.contents.drawText('Sin descripción.', 0, top + 34, cw, 30, 'center'); }
            }
            this.resetFontSettings();
        };
        w.refresh();
    }

    // What can be done with an item from the menu: only what can be used there (a bomb or an arrow cannot: no «Usar»
    // greyed out). A special object goes on its key in Acciones, not from here (12-10-2026).
    if (typeof Window_ItemActionCommand !== 'undefined') {
        Window_ItemActionCommand.prototype.addUseCommand = function () {
            const it = this._item;
            if (DataManager.isItem(it) && (it.occasion === 0 || it.occasion === 2)) this.addCommand('Usar', 'use', this.isEnabled(it));
        };
    }
    // Whether J on an item opens anything: a list with nothing but «Cancelar» is not opened, and nothing sounds.
    function itemHasActions(w, item) {
        if (!w || !item) return false;
        const keep = [w._item, w._list];
        w._item = item;
        w.clearCommandList();
        w.makeCommandList();
        const any = w._list.some(c => c.symbol !== 'cancel');
        [w._item, w._list] = keep;
        return any;
    }

    function layoutItem(s, a) {
        const L = 520, R = a.w - L - M, top = 72, grid = s._itemWindow, panel = s._statusWindow;
        if (s._categoryWindow) oneRow(s._categoryWindow);
        // The bag takes all the width; while an item is pointed at in it, what it adds comes in at the right and the bag
        // narrows (its columns flow again, the item pointed at stays in view).
        // J on an item: what can be done with it (YEP's actions, and the lists they open) comes in at the bottom of the
        // panel at the right, the one that already says what the item is and does; the bag stays as it is and K goes
        // back to it. (Before 1.19.0 it was a card of its own over the veil: the user did not want a second panel.)
        const acts = [s._itemActionWindow, s._augmentListWindow, s._repairListWindow].filter(Boolean), card = () => acts.some(w => w.active);
        const open = () => (grid.active || card()) && !!grid.item(), actH = 236;
        let wide = null, low = null;
        const fit = () => {
            const o = open(), c = card();
            if (o !== wide) {
                wide = o;
                const w = o ? L : a.w, i = grid.index();
                if (s._categoryWindow) place(s._categoryWindow, a.x, a.y, w, top);
                place(grid, a.x, a.y + top + M, w, a.h - top - M);
                if (i >= 0) { grid.select(i); grid.ensureCursorVisible(); }
            }
            if (c !== low) { // the panel makes room for the actions under it
                low = c;
                place(panel, a.x + L + M, a.y, R, c ? a.h - actH - M : a.h);
            }
        };
        fit();
        gainPanel(panel);
        place(panel, a.x + L + M, a.y, R, a.h);
        showWhile(panel, open);
        const update = s.update;
        s.update = function () { update.call(this); fit(); };
        showWhile(s._helpWindow, () => false);
        showWhile(s._infoWindow, () => false);
        acts.forEach(w => { place(w, a.x + L + M, a.y + a.h - actH, R, actH); showWhile(w, () => w.active); });
        const ok = grid.processOk; // an item with nothing to do from here (a special object, a bomb): J does nothing
        grid.processOk = function () { if (this.isCurrentItemEnabled() && !itemHasActions(s._itemActionWindow, this.item())) return; ok.call(this); };
        pickerPopup(s, a);
    }

    //-------------------------------------------------------------------------
    // Magia: las teclas de hechizos del personaje (Y e I; SAOR DOMINA dice
    // cuáles son) y «Ver más», toda la magia que conoce. Al elegir una tecla,
    // lo que le cabe; al elegir algo, su carta. Las teclas de objetos
    // especiales (T y U) están en Acciones (12-10-2026).
    //-------------------------------------------------------------------------
    let KEYS = [1, 2, 3, 4]; // the spell keys, in the order they are shown (layoutSkill)
    const keyName = n => Domina().spellKey(n); // the key it has now («T», «Y»…), from SAOR DOMINA
    const spellKey = i => keyName(KEYS[i]); // of the i-th key shown
    const isToolKey = n => !!(Domina().keyKind && Domina().keyKind(n) === 'tool');
    const baseOf = x => (x && DataManager.getBaseItem ? DataManager.getBaseItem(x) : x);
    const toolIdOf = item => ((item && Domina().toolOf(item)) || {}).id;
    // What spell key n holds for the actor: its skill, or nothing.
    const onKey = (actor, n) => (actor ? skillOfSpell(actor, Domina().spellSlots(actor)[n - 1]) : null);
    // All the magic the actor knows: the skills whose «Tipo de golpe» in the database is «Ataque mágico» («Ver más»).
    const skillShown = (actor, sk) => !actor.noHiddenSkillConditionsMet || actor.noHiddenSkillConditionsMet(sk); // not the ones a tag hides (PERPLO_SKILLS_CORE)
    const magicOf = actor => (actor ? actor.skills().filter(sk => sk.hitType === Game_Action.HITTYPE_MAGICAL && skillShown(actor, sk)) : []);
    // What a special object says under its name: its ammunition left, or that it is one.
    const toolLine = item => { const ammo = Domina().toolAmmo(toolIdOf(item)); return ammo === undefined ? 'Objeto especial' : 'Munición: ' + ammo; };
    const secs = t => (t / 60).toFixed(1).replace('.', ',') + ' s';
    const isSpell = skill => !!(skill && Domina() && Domina().spellOf(skill));
    // How long a spell waits before it can be cast again, for its card.
    const waitOf = skill => { const sp = Domina() && Domina().spellOf(skill); return sp ? secs(sp.cooldownTicks || 0) : ''; };
    // The ammunition a special object has left, for its card in Acciones («No usa» when it spends none).
    const ammoOf = item => { const ammo = Domina().toolAmmo(toolIdOf(item)); return ammo === undefined ? 'No usa' : String(ammo); };
    // What a skill costs: magic, TP and life, the uses it has left and (`full`, for the card) the objects it takes
    // (PERPLO_SKILLS_CORE; without it, the magic and the TP of the database).
    function costText(actor, skill, full) {
        const out = [], mp = actor ? actor.skillMpCost(skill) : skill.mpCost, tp = actor ? actor.skillTpCost(skill) : skill.tpCost;
        const hp = actor && actor.skillHpCost ? actor.skillHpCost(skill) : 0;
        if (mp > 0) out.push(mp + ' ' + TextManager.mpA);
        if (tp > 0) out.push(tp + ' ' + TextManager.tpA);
        if (hp > 0) out.push(hp + ' ' + TextManager.hpA);
        if (full && actor && actor.skillItemCost) actor.skillItemCost(skill).forEach(([item, n]) => out.push(n + ' × ' + item.name));
        if (actor && actor.isSkillLimitedUse && actor.isSkillLimitedUse(skill)) out.push((full ? 'Usos ' : '') + actor.skillLimitedUseCurrent(skill.id) + '/' + actor.skillLimitedUseMax(skill.id));
        return out.join(' · ');
    }
    // The skill that draws a spell for this actor: one it knows, else the first one that names it.
    function skillOfSpell(actor, id) {
        if (!id) return null;
        const all = $dataSkills.filter(s => s && Domina().spellOf(s) && Domina().spellOf(s).id === id);
        return all.find(s => actor && actor.isLearnedSkill(s.id)) || all.find(s => actor && actor.skills().contains(s)) || all[0] || null;
    }

    // The four keys: each with its key, its spell (icon, name, cost) or empty.
    function Window_PerploSlots() { this.initialize.apply(this, arguments); }
    Window_PerploSlots.prototype = Object.create(Window_Selectable.prototype);
    Window_PerploSlots.prototype.constructor = Window_PerploSlots;
    Window_PerploSlots.prototype.initialize = function (x, y, width, height) {
        this._actor = null;
        Window_Selectable.prototype.initialize.call(this, x, y, width, height);
    };
    Window_PerploSlots.prototype.setActor = function (actor) { this._actor = actor; this.refresh(); };
    // The spell keys in a row under their heading, and «Ver más» (all the magic known) under them.
    const SLOT_H = 58, SLOT_HEAD = 34, SLOT_GAP = 8, MORE_H = 44;
    const slotsHeight = () => SLOT_HEAD + SLOT_H + SLOT_GAP + MORE_H + 36; // and the padding
    Window_PerploSlots.prototype.maxCols = () => Math.max(1, KEYS.length);
    Window_PerploSlots.prototype.maxItems = () => KEYS.length + 1; // the keys and «Ver más»
    Window_PerploSlots.prototype.spacing = () => 12;
    Window_PerploSlots.prototype.itemHeight = () => SLOT_H; // key, icon, name and cost
    Window_PerploSlots.prototype.isMore = function (index) { return index === KEYS.length; };
    Window_PerploSlots.prototype.itemRect = function (index) {
        if (this.isMore(index)) return new Rectangle(0, SLOT_HEAD + SLOT_H + SLOT_GAP, this.contentsWidth(), MORE_H);
        const w = Math.floor((this.contentsWidth() + this.spacing()) / this.maxCols() - this.spacing());
        return new Rectangle(index * (w + this.spacing()), SLOT_HEAD, w, SLOT_H);
    };
    // up and down go between the keys and «Ver más» (alone in its row)
    Window_PerploSlots.prototype.cursorDown = function () { if (!this.isMore(this.index())) this.select(KEYS.length); };
    Window_PerploSlots.prototype.cursorUp = function () { if (this.isMore(this.index())) this.select(0); };
    Window_PerploSlots.prototype.skillAt = function (index) { return this.isMore(index) ? null : onKey(this._actor, KEYS[index]); };
    Window_PerploSlots.prototype.refresh = function () {
        if (!this.contents) return;
        this.contents.clear();
        heading(this, 'Hechizos', 0, 0, this.contentsWidth());
        this.drawAllItems();
    };
    Window_PerploSlots.prototype.drawItem = function (index) {
        const r = this.itemRect(index), c = this.contents;
        inset(c, r.x, r.y, r.width, r.height);
        if (this.isMore(index)) { // «Ver más» and how much magic there is
            const n = magicOf(this._actor).length, w = Math.ceil(c.measureTextWidth('Ver más'));
            c.fontSize = 19;
            c.textColor = n ? C.text : C.muted;
            c.drawText('Ver más', r.x, r.y, r.width, r.height, 'center');
            c.fontSize = 15;
            chip(c, String(n), r.x + (r.width + w) / 2 + 10, r.y + (r.height - 22) / 2, n ? C.gold : C.silver);
            return this.resetFontSettings();
        }
        const skill = this.skillAt(index), mid = r.y + r.height / 2;
        keycap(c, spellKey(index), r.x + 8, mid - 11, 'saor_spell' + KEYS[index]);
        iconBox(c, skill ? skill.iconIndex : 0, r.x + 40, mid - 20, 32);
        c.fontSize = 19;
        c.textColor = skill ? C.text : C.muted;
        c.drawText(skill ? skill.name : 'Vacía', r.x + 90, r.y + 4, r.width - 98, 26);
        c.fontSize = 15;
        const known = skill && this._actor.skills().contains(skill);
        c.textColor = skill && !known ? C.down : C.silver;
        c.drawText(skill ? (known ? costText(this._actor, skill) : 'No la conoce') : 'Hechizo', r.x + 90, r.y + 28, r.width - 98, 22);
        this.resetFontSettings();
    };
    Window_PerploSlots.prototype.updateHelp = function () {
        const skill = this.skillAt(this.index()), n = magicOf(this._actor).length, ok = PERPLO.Controls ? PERPLO.Controls.glyph('ok') : 'J';
        if (this.isMore(this.index())) this._helpWindow.setText(n ? 'Toda la magia que conoce (' + n + '). Pulsa ' + ok + ' para verla.' : 'Aún no conoce ninguna magia.');
        else if (skill) this._helpWindow.setItem(skill);
        else this._helpWindow.setText('La tecla ' + spellKey(this.index()) + ' está vacía.' + (this._actor && this._actor.skills().some(isSpell) ? ' Pulsa ' + ok + ' para ponerle un hechizo.' : ''));
    };

    // The card of a spell: big icon, what it is, what it costs, how long it waits, what makes it special and its
    // description; under it, put it on the key or go back.
    function Window_PerploCard() { this.initialize.apply(this, arguments); }
    Window_PerploCard.prototype = Object.create(Window_Command.prototype);
    Window_PerploCard.prototype.constructor = Window_PerploCard;
    Window_PerploCard.prototype.initialize = function (x, y, width, height) {
        this._size = [width, height];
        this._skill = null;
        this._slot = 0;
        this._actor = null;
        Window_Command.prototype.initialize.call(this, x, y);
        this.deactivate();
    };
    Window_PerploCard.prototype.windowWidth = function () { return this._size[0]; };
    Window_PerploCard.prototype.windowHeight = function () { return this._size[1]; };
    Window_PerploCard.prototype.maxCols = () => 2;
    Window_PerploCard.prototype.lineHeight = () => 26;
    Window_PerploCard.prototype.drawItem = function (index) { // two framed buttons along the bottom
        const r = this.itemRect(index);
        inset(this.contents, r.x, r.y, r.width, r.height);
        this.contents.fontSize = 19;
        this.contents.textColor = C.text;
        this.contents.drawText(this.commandName(index), r.x, r.y, r.width, r.height, 'center');
        this.resetFontSettings();
    };
    Window_PerploCard.prototype.makeCommandList = function () {
        this.addCommand('Poner en la tecla ' + spellKey(this._slot), 'equip');
        this.addCommand('Volver', 'cancel');
    };
    Window_PerploCard.prototype.itemRect = function (index) {
        const w = Math.floor((this.contentsWidth() - 12) / 2);
        return new Rectangle(index * (w + 12), this.contentsHeight() - 44, w, 44);
    };
    Window_PerploCard.prototype.setSkill = function (skill, slot, actor) {
        this._skill = skill;
        this._slot = slot;
        this._actor = actor;
        this.refresh();
        this.select(0);
        this.activate();
    };
    Window_PerploCard.prototype.refresh = function () {
        Window_Command.prototype.refresh.call(this);
        const sk = this._skill, c = this.contents, cw = this.contentsWidth();
        if (!sk) return;
        const size = 40;
        iconBox(c, sk.iconIndex, (cw - size) / 2, 0, 32);
        c.fontSize = 28;
        c.textColor = C.gold;
        c.drawText(sk.name, 0, size + 4, cw, 36, 'center');
        const under = chipFlow(c, menuTagsOf(sk), 0, size + 44, cw, C.silver, 'center');
        const y = Math.max(size + 44, under) + 6;
        const rows = statBoxes(c, [['Coste', costText(this._actor, sk, true)], ['Espera', waitOf(sk)]], y, cw, C.text, 18);
        this.resetFontSettings();
        this.contents.fontSize = 17;
        wrap(this, sk.description, 0, y + (rows ? 50 : 6), cw, this.contentsHeight() - (rows ? 52 : 8));
        this.resetFontSettings();
    };

    // YEP's skill list as what fits the key chosen, one per row, with «leave it empty» first (the actor's spells); or,
    // from «Ver más», all the magic the actor knows, to look at (list._browse).
    function spellList(list, slots) {
        list.makeItemList = function () {
            if (!this._actor) { this._data = []; return; }
            this._data = this._browse ? magicOf(this._actor) : [null].concat(this._actor.skills().filter(sk => isSpell(sk) && skillShown(this._actor, sk)));
        };
        list.isEnabled = () => true;
        list.maxCols = () => 1;
        list.itemHeight = () => 58;
        list.drawItem = function (index) {
            const skill = this._data[index], r = this.itemRect(index), c = this.contents;
            inset(c, r.x + 2, r.y + 2, r.width - 4, r.height - 4);
            if (!skill) {
                bullet(c, r.x + 26, r.y + r.height / 2);
                c.fontSize = 18;
                c.textColor = C.silver;
                c.drawText('Dejar la tecla ' + spellKey(slots.index()) + ' vacía', r.x + 48, r.y, r.width - 56, r.height);
                return this.resetFontSettings();
            }
            iconBox(c, skill.iconIndex, r.x + 9, r.y + 9, 32);
            c.fontSize = 20;
            c.textColor = C.text;
            c.drawText(skill.name, r.x + 60, r.y + 4, r.width - 200, 28);
            const sp = Domina().spellOf(skill), on = this._actor && sp ? Domina().spellSlots(this._actor).indexOf(sp.id) : -1;
            if (on >= 0) chip(c, 'Tecla ' + keyName(on + 1), r.x + 60, r.y + 30, !this._browse && on + 1 === KEYS[slots.index()] ? C.gold : C.silver);
            c.fontSize = 17;
            c.textColor = C.silver;
            c.drawText(costText(this._actor, skill), r.x + r.width - 160, r.y, 148, r.height, 'right');
            this.resetFontSettings();
        };
    }

    function layoutSkill(s, a) {
        KEYS = [1, 2, 3, 4].filter(n => !isToolKey(n)); // the spell keys (the object keys are in Acciones)
        const top = slotsHeight(), low = a.h - top - M, actor = s.actor(); // the keys; the detail gets the rest
        [s._skillTypeWindow, s._statusWindow].forEach(w => { w.deactivate(); showWhile(w, () => false); });
        const slots = s._perploSlots = new Window_PerploSlots(a.x, a.y, a.w, top);
        s.addWindow(slots);
        slots.setHelpWindow(s._helpWindow);
        slots.setActor(actor);
        const tagsOf = skill => menuTagsOf(skill).concat(costText(s.actor(), skill, true) || [], waitOf(skill) ? ['Espera ' + waitOf(skill)] : []);
        magicCard(s._helpWindow, tagsOf);
        const PW = Math.min(380, Math.floor(a.w * 0.46)), example = s._perploSpellPreview = new Window_PerploSpellPreview(a.x + a.w - PW, a.y + top + M, PW, low);
        s.addWindow(example);
        const help = slots.updateHelp; // the example follows the key pointed at
        slots.updateHelp = function () { help.call(this); example.setSkill(s.actor(), this.skillAt(this.index())); };
        const list = s._itemWindow, card = s._perploCard = new Window_PerploCard(a.x + (a.w - 440) / 2, a.y + (a.h - 480) / 2, 440, 480);
        place(s._helpWindow, a.x, a.y + top + M, a.w - PW - M, low);
        spellList(list, slots);
        s.addWindow(card);
        // «Ver más»: the list of all the magic, as tall as it has rows, and at its right the card of the one pointed at
        // (the space is its description's) with its example in combat under it; over the veil, to look at
        const LW = 320, RW = a.w - LW - M - 40, x0 = a.x + 20;
        const more = s._perploMoreCard = new Window_Help(2), peek = s._perploMorePeek = new Window_PerploSpellPreview(x0 + LW + M, a.y + a.h - 40 - 260, RW, 260);
        magicCard(more, tagsOf);
        place(more, x0 + LW + M, a.y + 40, RW, a.h - 80 - 260 - M);
        s.addWindow(more);
        s.addWindow(peek);
        // over the veil: choosing for a key, the spells and the card over them; «Ver más», its three windows
        showWhile(list, () => list.active || card.active, true);
        showWhile(card, () => card.active, true);
        showWhile(more, () => list.active && list._browse, true);
        showWhile(peek, () => list.active && list._browse, true);
        const choose = browse => {
            list._browse = browse;
            if (browse) place(list, x0, a.y + 40, LW, Math.min(a.h - 80, 36 + Math.max(1, magicOf(s.actor()).length) * 58));
            else place(list, a.x + (a.w - 500) / 2, a.y + 36, 500, a.h - 72);
            list._perploBaseY = list.y; // the pop-up rises into this place (dressed before it moved)
            [more, peek].forEach(w => { w._perploBaseY = w.y; });
            list.refresh();
            list.select(0);
            list.activate();
        };
        place(list, a.x + (a.w - 500) / 2, a.y + 36, 500, a.h - 72); // where it is dressed: choosing for a key
        // the list says nothing to the detail behind the veil: its card says what each one is (12-10-2026)
        list.updateHelp = () => {};
        const pick = list.select; // looking at the magic: its card and its example follow the cursor
        list.select = function (i) { pick.call(this, i); if (this._browse && this.item()) { more.setItem(this.item()); peek.setSkill(s.actor(), this.item()); } };
        const back = () => { list._browse = false; slots.refresh(); slots.activate(); slots.callUpdateHelp(); };
        const put = id => { Domina().setSpellSlot(s.actor(), KEYS[slots.index()], id); SoundManager.playEquip(); back(); };
        // nothing to choose (no spell known; no magic for «Ver más»): J does nothing, without a sound
        const can = () => (slots.isMore(slots.index()) ? magicOf(s.actor()).length > 0 : !!slots.skillAt(slots.index()) || s.actor().skills().some(isSpell));
        const ok = slots.processOk;
        slots.processOk = function () { if (can()) ok.call(this); };
        slots.setHandler('ok', () => choose(slots.isMore(slots.index())));
        slots.setHandler('cancel', s.popScene.bind(s));
        const listOk = list.processOk; // looking at the magic: J does nothing
        list.processOk = function () { if (!this._browse) listOk.call(this); };
        list.setHandler('ok', () => (list.item() ? card.setSkill(list.item(), slots.index(), s.actor()) : put(null)));
        list.setHandler('cancel', back);
        card.setHandler('equip', () => put(Domina().spellOf(card._skill).id));
        card.setHandler('cancel', () => list.activate());
        s.onActorChange = function () { this.refreshActor(); slots.setActor(this.actor()); back(); };
        slots.select(0);
        slots.activate();
    }

    //-------------------------------------------------------------------------
    // Acciones (SAOR DOMINA): lo que hace cada tecla de control, por persona
    // (Esquiva en Mayús: Rodar, Dash...; el ataque especial), con una vista
    // previa del personaje, y las teclas de objetos especiales (T y U).
    //-------------------------------------------------------------------------
    // Scene_PerploMoves: defined beside Formación, before the pages are dressed (PAGES).

    const movesOf = actor => (Domina() && Domina().moves && actor ? Domina().moves(actor) : []);
    // The keys of special objects as slots like the moves': what is on each and what can go there (the special objects
    // the party has), «leave it empty» first.
    const toolOption = item => ({ id: toolIdOf(item), item, tool: true, name: item.name, iconIndex: item.iconIndex, description: item.description || '' });
    function toolSlotsOf(actor) {
        if (!actor || !Domina() || !Domina().toolSlots) return [];
        const have = [...new Set($gameParty.allItems().filter(x => Domina().toolOf(x)).map(baseOf))].map(toolOption);
        return [1, 2, 3, 4].filter(isToolKey).map(n => {
            const id = Domina().toolSlots(actor)[n - 1], item = id ? Domina().toolItem(id) : null;
            return { id: 'tool' + n, toolKey: n, name: 'Objeto especial', equipped: item ? toolOption(item) : null, options: [{ empty: true }].concat(have) };
        });
    }
    // Whether J on a slot opens its list: if something is on it or can go there (with absolutely nothing, a list with only
    // «Dejar vacía» is not opened).
    const canChoose = slot => !!slot && (!!slot.equipped || slot.options.some(o => !o.empty));
    // The key of a slot: only the key it is on (12-10-2026: no «(mantener)» nor «(vida llena)»).
    const moveKey = slot => (slot.toolKey ? keyName(slot.toolKey) : slot.key === 'attack' ? glyphOf('saor_attack', 'G') : glyphOf(slot.key, 'Mayús'));
    const moveSymbol = slot => (slot.toolKey ? 'saor_spell' + slot.toolKey : slot.key === 'attack' ? 'saor_attack' : slot.key); // the action whose key it is
    const moveCost = m => (m.mpCost ? m.mpCost + ' ' + TextManager.mpA : '');

    // The slots: each with its key, what is in it (icon, name) and the kind of slot.
    function Window_PerploMoveSlots() { this.initialize.apply(this, arguments); }
    Window_PerploMoveSlots.prototype = Object.create(Window_Selectable.prototype);
    Window_PerploMoveSlots.prototype.constructor = Window_PerploMoveSlots;
    Window_PerploMoveSlots.prototype.initialize = function (x, y, width, height) {
        this._actor = null;
        this._slots = [];
        Window_Selectable.prototype.initialize.call(this, x, y, width, height);
    };
    Window_PerploMoveSlots.prototype.setActor = function (actor) { this._actor = actor; this.refresh(); };
    Window_PerploMoveSlots.prototype.maxItems = function () { return this._slots.length; };
    Window_PerploMoveSlots.prototype.itemHeight = () => 62;
    Window_PerploMoveSlots.prototype.slot = function () { return this._slots[this.index()] || null; };
    const toolsAt = w => w._slots.findIndex(s => s.toolKey); // where the special objects start (-1: none)
    Window_PerploMoveSlots.prototype.itemRect = function (index) {
        const r = Window_Selectable.prototype.itemRect.call(this, index), t = toolsAt(this);
        r.y += 34 + (t > 0 && index >= t ? 40 : 0); // under its heading
        return r;
    };
    Window_PerploMoveSlots.prototype.refresh = function () {
        this._slots = movesOf(this._actor).concat(toolSlotsOf(this._actor));
        if (!this.contents) return;
        this.contents.clear();
        const t = toolsAt(this);
        if (t !== 0) heading(this, 'Teclas de movimiento', 0, 0, this.contentsWidth());
        if (t >= 0) heading(this, 'Objetos especiales', 0, t ? t * this.itemHeight() + 40 : 0, this.contentsWidth());
        this.drawAllItems();
    };
    Window_PerploMoveSlots.prototype.drawItem = function (index) {
        const s = this._slots[index], m = s.equipped, r = this.itemRect(index), c = this.contents, mid = r.y + r.height / 2;
        inset(c, r.x, r.y + 2, r.width, r.height - 4);
        const kw = keycap(c, moveKey(s), r.x + 8, mid - 11, moveSymbol(s));
        iconBox(c, m ? m.iconIndex : 0, r.x + kw + 18, mid - 20, 32);
        const tx = r.x + kw + 68;
        c.fontSize = 15;
        c.textColor = C.silver;
        c.drawText(s.name, tx, r.y + 4, r.width - tx - 8, 24);
        c.fontSize = 20;
        c.textColor = m ? C.text : C.muted;
        c.drawText(m ? m.name : s.toolKey ? 'Vacía' : 'Nada', tx, r.y + 26, r.width - tx - 8, 30);
        this.resetFontSettings();
    };

    // What can go in the slot chosen: what the person knows of it (the slot's own one is always there).
    function Window_PerploMoveList() { this.initialize.apply(this, arguments); }
    Window_PerploMoveList.prototype = Object.create(Window_Selectable.prototype);
    Window_PerploMoveList.prototype.constructor = Window_PerploMoveList;
    Window_PerploMoveList.prototype.initialize = function (x, y, width, height) {
        this._slot = null;
        Window_Selectable.prototype.initialize.call(this, x, y, width, height);
        this.deactivate();
    };
    // a cursor past the rows of the new slot would sit on an empty, selectable row
    Window_PerploMoveList.prototype.setSlot = function (slot) { this._slot = slot; if (this.index() >= this.maxItems()) this._index = Math.max(0, this.maxItems() - 1); this.refresh(); };
    Window_PerploMoveList.prototype.maxItems = function () { return this._slot ? this._slot.options.length : 0; };
    Window_PerploMoveList.prototype.itemHeight = () => 52;
    Window_PerploMoveList.prototype.pick = function () { return this._slot ? this._slot.options[this.index()] || null : null; };
    Window_PerploMoveList.prototype.itemRect = function (index) {
        const r = Window_Selectable.prototype.itemRect.call(this, index);
        r.y += 34;
        return r;
    };
    Window_PerploMoveList.prototype.refresh = function () {
        if (!this.contents) return;
        this.contents.clear();
        if (this._slot) heading(this, this._slot.name + ' · ' + moveKey(this._slot), 0, 0, this.contentsWidth());
        this.drawAllItems();
    };
    Window_PerploMoveList.prototype.drawItem = function (index) {
        const m = this._slot.options[index], r = this.itemRect(index), c = this.contents, on = this._slot.equipped && this._slot.equipped.id === m.id;
        inset(c, r.x + 1, r.y + 2, r.width - 2, r.height - 4);
        if (m.empty) {
            bullet(c, r.x + 22, r.y + r.height / 2);
            c.fontSize = 18;
            c.textColor = C.silver;
            c.drawText('Dejar la tecla ' + moveKey(this._slot) + ' vacía', r.x + 44, r.y, r.width - 52, r.height);
            return this.resetFontSettings();
        }
        iconBox(c, m.iconIndex, r.x + 6, r.y + 6, 32);
        const tagW = on ? chipW(c, 'Equipado') + 10 : 0; // (chipW leaves the font at 15)
        c.fontSize = 20;
        c.textColor = C.text;
        const nameW = Math.min(Math.ceil(c.measureTextWidth(m.name)), r.width - 54 - 134 - tagW);
        c.drawText(m.name, r.x + 54, r.y, nameW, r.height);
        if (on) chip(c, 'Equipado', r.x + 54 + nameW + 10, r.y + (r.height - 22) / 2, C.gold);
        c.fontSize = 16;
        c.textColor = C.silver;
        c.drawText(m.tool ? toolLine(m.item) : m.needs && !m.ready ? 'Requiere arma' : moveCost(m), r.x + r.width - 134, r.y, 126, r.height, 'right');
        this.resetFontSettings();
    };

    // The preview: the person doing the move, again and again, on a floor (with its trail if it leaves one: the dash),
    // and under it its name, its key, its cost and its description. The frames come from SAOR DOMINA (movePreview).
    function Window_PerploMovePreview() { this.initialize.apply(this, arguments); }
    Window_PerploMovePreview.prototype = Object.create(Window_Base.prototype);
    Window_PerploMovePreview.prototype.constructor = Window_PerploMovePreview;
    const STAGE_H = 220, PREVIEW_ZOOM = 1.5, PREVIEW_REST = 40, PREVIEW_GHOSTS = 6; // a spin and a flying light fit
    Window_PerploMovePreview.prototype.initialize = function (x, y, width, height) {
        Window_Base.prototype.initialize.call(this, x, y, width, height);
        this._move = null;
        this._show = null;
        this._stage = new Sprite();
        this._ghosts = [];
        for (let i = 0; i < PREVIEW_GHOSTS; i++) {
            const g = new Sprite();
            g.visible = false;
            g.setBlendColor([90, 170, 255, 70]); // a little cold colour, as in the game
            this._ghosts.push(g);
            this._stage.addChild(g);
        }
        this._body = new Sprite();
        this._stage.addChild(this._body);
        this._weapon = new Sprite(); // the weapon in the hand (the moves of the attack)
        this._weapon.visible = false;
        this._stage.addChild(this._weapon);
        this._light = new Sprite(); // the Ego-Rayo's light, flying
        this._light.anchor.set(0.5, 0.5);
        this._light.rotation = Math.PI / 2; // drawn tip up: it flies to the right
        this._light.visible = false;
        this._stage.addChild(this._light);
        this.addChild(this._stage);
        const mask = new PIXI.Graphics(); // nothing of the move is drawn out of its box (a spin's sword, the light)
        mask.beginFill(0xffffff).drawRect(this.padding + 2, this.padding + 2, this.contentsWidth() - 4, STAGE_H - 4).endFill();
        this.addChild(mask);
        this._stage.mask = mask;
    };
    // White pixels tinted with a colour going round the rainbow (as the Ego-Rayo in the game: a turn every 20 ticks).
    const rainbowTint = t => { const h = (t % 20) / 20 * 6, x = Math.round(255 * (1 - Math.abs(h % 2 - 1))), c = [[255, x, 0], [x, 255, 0], [0, 255, x], [0, x, 255], [x, 0, 255], [255, 0, x]][Math.floor(h) % 6]; return [c[0], c[1], c[2], 200]; };
    Window_PerploMovePreview.prototype.setMove = function (actor, slot, move) {
        if (move && move.empty) move = null;
        if (this._move === move && this._actor === actor) return;
        this._actor = actor;
        this._slot = slot;
        this._move = move;
        const p = move && !move.tool && Domina() && Domina().movePreview ? Domina().movePreview(actor, move.id, 'right') : null;
        this._show = p && { p, bitmap: ImageManager.loadNormalBitmap(encodeURI(p.image), 0), t: 0, total: p.frames.reduce((n, f) => n + f.ticks, 0) };
        if (this._show && p.weapon) this._show.weapon = ImageManager.loadNormalBitmap(encodeURI(p.weapon.image), 0);
        if (this._show && p.light && p.light.image) this._show.light = ImageManager.loadNormalBitmap(encodeURI(p.light.image), 0);
        this.refresh();
    };
    Window_PerploMovePreview.prototype.refresh = function () {
        this.contents.clear();
        const cw = this.contentsWidth(), c = this.contents, m = this._move;
        inset(c, 0, 0, cw, STAGE_H);
        c.fillRect(12, STAGE_H - 40, cw - 24, 2, rgba(C.goldDim, 0.6)); // the floor
        if (!m) return;
        if (m.tool) iconBox(c, m.iconIndex, (cw - 72) / 2, (STAGE_H - 40 - 72) / 2, 64); // a special object: its icon, big
        else if (!this._show) {
            c.fontSize = 16;
            c.textColor = C.muted;
            c.drawText('Sin vista previa para esta persona.', 0, STAGE_H / 2 - 14, cw, 28, 'center');
            this.resetFontSettings();
        }
        let y = STAGE_H + 12;
        iconBox(c, m.iconIndex, 0, y, 32);
        c.fontSize = 26;
        c.textColor = C.gold;
        c.drawText(m.name, 50, y, cw - 50, 40);
        y += 50;
        const second = m.tool ? ['Munición', ammoOf(m.item)] : m.needs ? ['Requiere', m.needs, m.ready ? null : C.down] : ['Coste', moveCost(m)]; // a weapon it asks for and is not in the hand: red
        y += statBoxes(c, [second], y, cw, C.text, 17) ? 46 : 0; // (15-10-2026: no «Tecla» box: the key is on its slot)

        heading(this, 'Descripción', 0, y, cw);
        this.resetFontSettings();
        this.contents.fontSize = 17;
        if (m.description) wrap(this, m.description, 0, y + 34, cw, this.contentsHeight());
        else { c.textColor = C.muted; c.drawText('Sin descripción.', 0, y + 34, cw, 30, 'center'); }
        this.resetFontSettings();
    };
    // Each frame: the keyframe of this moment, slid along the floor as the move goes, a pause, and again.
    Window_PerploMovePreview.prototype.update = function () {
        Window_Base.prototype.update.call(this);
        const s = this._show, b = this._body;
        this._ghosts.forEach(g => { if (g.visible && (g.opacity -= 14) <= 0) g.visible = false; });
        if (!s || !s.bitmap.isReady()) { b.visible = false; this._weapon.visible = false; this._light.visible = false; return; }
        s.t = (s.t + 1) % (s.total + PREVIEW_REST);
        let t = Math.min(s.t, s.total - 1), k = 0, dx = 0;
        for (k = 0; k < s.p.frames.length && t >= s.p.frames[k].ticks; k++) { t -= s.p.frames[k].ticks; dx += s.p.frames[k].advancePx; }
        const f = s.p.frames[Math.min(k, s.p.frames.length - 1)];
        if (k < s.p.frames.length) dx += f.advancePx * (t + 1) / f.ticks;
        const all = s.p.frames.reduce((n, x) => n + x.advancePx, 0), room = this.contentsWidth() - 160;
        const scale = all * PREVIEW_ZOOM > room ? room / all : PREVIEW_ZOOM; // a long move is drawn shorter, never out of the box
        b.bitmap = s.bitmap;
        b.setFrame(f.x, f.y, f.width, f.height);
        b.anchor.set(f.ox / f.width, f.oy / f.height);
        b.scale.set(PREVIEW_ZOOM, PREVIEW_ZOOM);
        // a move that goes forward starts on the left; one that stays (a spin) in the middle; one that throws its light, a quarter in
        const from = all > 0 ? 80 : s.p.light || s.p.spell ? Math.round(this.contentsWidth() * 0.22) : Math.round(this.contentsWidth() / 2);
        b.x = this.padding + from + Math.round(dx * scale);
        b.y = this.padding + STAGE_H - 40;
        b.visible = true;
        this.updateWeapon(s, f, b);
        this.updateLight(s, b);
        if (s.p.ghost && s.t < s.total && s.t % 3 === 0) { // the trail of the dash: see-through copies, the oldest the faintest
            const g = this._ghosts.find(x => !x.visible) || this._ghosts[0];
            g.bitmap = s.bitmap;
            g.setFrame(f.x, f.y, f.width, f.height);
            g.anchor.set(b.anchor.x, b.anchor.y);
            g.scale.set(PREVIEW_ZOOM, PREVIEW_ZOOM);
            Object.assign(g, { x: b.x, y: b.y, visible: true, opacity: 190 });
        }
    };

    // The weapon in the hand of this frame: its socket on the body (the frames of SAOR DOMINA), turned as in the game.
    Window_PerploMovePreview.prototype.updateWeapon = function (s, f, b) {
        const w = this._weapon, pw = s.p.weapon, at = f.weapon;
        w.visible = !!(pw && at && s.weapon && s.weapon.isReady());
        if (!w.visible) return;
        w.bitmap = s.weapon;
        w.setFrame(pw.rect.x, pw.rect.y, pw.rect.width, pw.rect.height);
        w.anchor.set(pw.pivot.x / pw.rect.width, pw.pivot.y / pw.rect.height);
        w.scale.set(PREVIEW_ZOOM, PREVIEW_ZOOM);
        w.x = b.x + at.x * PREVIEW_ZOOM;
        w.y = b.y + at.y * PREVIEW_ZOOM;
        w.rotation = at.rotation * Math.PI / 180;
        const kids = this._stage.children, behind = kids.indexOf(w) < kids.indexOf(b);
        if (behind !== at.behind) { this._stage.removeChild(w); this._stage.addChildAt(w, at.behind ? kids.indexOf(b) : kids.length); }
    };
    // The Ego-Rayo's light: out at its frame, straight to the right, its colour going round the rainbow.
    Window_PerploMovePreview.prototype.updateLight = function (s, b) {
        const l = this._light, li = s.p.light;
        if (!li || !s.light || !s.light.isReady()) { l.visible = false; return; }
        const start = s.p.frames.slice(0, li.from).reduce((n, x) => n + x.ticks, 0), dt = s.t - start;
        const run = li.spawnX + li.speedPx * dt / 2; // at half its speed, to be seen in the box
        const x = (dt === 0 || this._lightFrom === undefined ? b.x : this._lightFrom) + run * PREVIEW_ZOOM;
        l.visible = dt >= 0 && run <= li.distancePx && x < this.padding + this.contentsWidth() - 16;
        if (!l.visible) return;
        if (dt === 0) this._lightFrom = b.x;
        l.bitmap = s.light;
        l.setFrame(0, 0, s.light.width, s.light.height);
        l.scale.set(PREVIEW_ZOOM, PREVIEW_ZOOM);
        l.x = x;
        l.y = b.y - li.heightPx * PREVIEW_ZOOM;
        l.setBlendColor(rainbowTint(s.t));
    };

    // «Ejemplo en combate» (Magia): the person casting the spell pointed at, again and again, as it is in combat and with
    // its own data (SAOR DOMINA spellPreview): the same database animations where the game puts them, a projectile
    // flying to an enemy and its impact, a strike falling on it, a wave around the caster, what goes round (orbit). The
    // enemy is a real one (F7: «Enemigo del ejemplo»). Nothing here is drawn by code but what the game draws as well: the
    // core of a projectile and the warning ring of a strike.
    function Window_PerploSpellPreview() { this.initialize.apply(this, arguments); }
    Window_PerploSpellPreview.prototype = Object.create(Window_PerploMovePreview.prototype);
    Window_PerploSpellPreview.prototype.constructor = Window_PerploSpellPreview;
    Window_PerploSpellPreview.prototype.initialize = function (x, y, width, height) {
        Window_PerploMovePreview.prototype.initialize.call(this, x, y, width, height);
        this._foe = new Sprite();
        this._foe.anchor.set(0.5, 1);
        this._art = new PIXI.Graphics(); // the core of a projectile, the warning ring
        this._fx = new Sprite(); // the animations: the almost transparent pixels of their sheets (a faint box around each) are taken out
        const cut = new PIXI.filters.ColorMatrixFilter();
        cut.matrix = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1.25, -0.1];
        this._fx.filters = [cut];
        this._orbit = [];
        this._anims = [];
        this._lastT = 0;
        [this._foe, this._art, this._fx].forEach(sp => this._stage.addChild(sp));
    };
    Window_PerploSpellPreview.prototype.setSkill = function (actor, skill) {
        if (this._skill === skill && this._actor === actor) return;
        this._actor = actor;
        this._skill = skill;
        this.clearAnims();
        const p = skill && Domina() && Domina().spellPreview ? Domina().spellPreview(actor, skill) : null, sp = p && p.spell;
        const cast = p ? p.frames.reduce((n, f) => n + f.ticks, 0) : 0, life = !sp ? 0 : sp.type === 'projectile' ? 90 : Math.min(240, sp.keys.reduce((n, k) => n + k.ticks, 0) + 40);
        this._show = p && { p, bitmap: ImageManager.loadNormalBitmap(encodeURI(p.image), 0), t: 0, total: cast + life, cast };
        this._foe.bitmap = sp && sp.enemy ? ImageManager.loadNormalBitmap(encodeURI(sp.enemy.image), 0) : null;
        this.refresh();
    };
    Window_PerploSpellPreview.prototype.refresh = function () {
        this.contents.clear();
        const c = this.contents, cw = this.contentsWidth();
        c.fontSize = 17;
        c.textColor = C.silver;
        c.drawText('EJEMPLO EN COMBATE', 4, 0, cw - 8, 28);
        inset(c, 0, 32, cw, STAGE_H - 32);
        c.fillRect(12, STAGE_H - 40, cw - 24, 2, rgba(C.goldDim, 0.6)); // the floor
        if (this._skill && !this._show) { c.fontSize = 16; c.textColor = C.muted; c.drawText('Sin ejemplo para este hechizo.', 0, STAGE_H / 2, cw, 28, 'center'); }
        this.resetFontSettings();
    };
    // a database animation on a point of the stage (as the game plays them: at the point, scaled, its sounds and flashes
    // off: it is a menu); looped while it flies
    Window_PerploSpellPreview.prototype.play = function (id, scale, x, y, loop, ticks) {
        if (!(id > 0) || !$dataAnimations[id]) return null;
        const target = { x, y }, a = new Sprite_Animation();
        a.setup(target, $dataAnimations[id], false, 0);
        const it = { a, target, loop, id, scale, ticks, want: scale * PREVIEW_ZOOM }, box = this;
        // 17-10-2026: it must fit the stage whole (a big animation came out cut at the edges): its size is capped to the stage
        // once its sheets are in, and where it stands is kept so that its visible body stays inside
        a.updatePosition = function () {
            if (!it.body) { const f = Domina() && Domina().animFit ? Domina().animFit(id, 1) : null; if (f) { const px = 1 / f.scale, cap = Math.min(it.want, (Math.min(box.contentsWidth(), STAGE_H - 36) - 8) / px); it.body = { cx: -f.dx / f.scale, cy: -f.dy / f.scale, side: px }; this.scale.set(cap); it.size = cap; } }
            const k = it.body ? it.size : 0, hw = it.body ? it.body.side * k / 2 : 0, ox = it.body ? it.body.cx * k : 0, oy = it.body ? it.body.cy * k : 0;
            const L = box.padding + 4, R = box.padding + box.contentsWidth() - 4, T = box.padding + 36, B = box.padding + STAGE_H - 4;
            this.x = Math.max(L + hw - ox, Math.min(R - hw - ox, this._target.x));
            this.y = Math.max(T + hw - oy, Math.min(B - hw - oy, this._target.y));
        };
        a.startHiding = function () {};
        a.processTimingData = function () {};
        a.x = x; a.y = y;
        a.scale.set(scale * PREVIEW_ZOOM);
        if (ticks && Domina() && Domina().animTimed) Domina().animTimed(a, ticks); // its time, as F7 gave it (a shorter bar: faster)
        this._fx.addChild(a);
        this._anims.push(it);
        return it;
    };
    Window_PerploSpellPreview.prototype.clearAnims = function () {
        (this._anims || []).forEach(it => it.a.parent && it.a.parent.removeChild(it.a));
        this._anims = [];
        this._ev = { flight: -1, hit: -1, fired: {}, fit: {} };
        this._orbit.forEach(h => h.parent && h.parent.removeChild(h));
        this._orbit = [];
    };
    // the enemy: facing the caster, its middle pose (the sheet's blocks of 3 × 4 poses, 4 characters a row)
    Window_PerploSpellPreview.prototype.updateFoe = function (sp, x, floor) {
        const f = this._foe, bm = f.bitmap;
        f.visible = !!(sp && sp.enemy && bm && bm.isReady());
        if (!f.visible) return;
        const big = /^!?\$/.test(sp.enemy.image.split('/').pop()), cw = bm.width / (big ? 3 : 12), ch = bm.height / (big ? 4 : 8), n = big ? 0 : sp.enemy.index;
        f.setFrame(((n % 4) * 3 + 1) * cw, (Math.floor(n / 4) * 4 + 1) * ch, cw, ch);
        f.scale.set(PREVIEW_ZOOM, PREVIEW_ZOOM);
        f.x = x;
        f.y = floor;
    };
    Window_PerploSpellPreview.prototype.update = function () {
        Window_PerploMovePreview.prototype.update.call(this);
        const s = this._show, art = this._art, f = this._foe;
        art.clear();
        if (this._ev === undefined) this.clearAnims();
        if (!s || !s.bitmap.isReady()) { f.visible = false; return; }
        if (s.t < this._lastT) this.clearAnims(); // a new round
        this._lastT = s.t;
        const sp = s.p.spell, b = this._body, Z = PREVIEW_ZOOM, floor = this.padding + STAGE_H - 40, ev = this._ev;
        const start = s.p.frames.slice(0, sp.from).reduce((n, x) => n + x.ticks, 0), t = s.t - start;
        const right = this.padding + this.contentsWidth() - 50;
        const foeX = sp.type === 'projectile' ? Math.min(right, b.x + (sp.spawnX + Math.min(sp.distancePx, 210)) * Z) : sp.type === 'strike' ? Math.min(right, b.x + (sp.spawnX + 6) * Z) : Math.min(right, b.x + 70 * Z);
        this.updateFoe(sp, foeX, floor);
        if (ev.hit >= 0 && s.t - ev.hit < 8) f.setBlendColor([255, 255, 255, s.t % 4 < 2 ? 170 : 0]); else f.setBlendColor([0, 0, 0, 0]); // the blow's flash
        if (t >= 0) {
            const col = parseInt(String(sp.visual.color).replace('#', ''), 16) || 0xffffff, hy = floor - sp.heightPx * Z;
            if (sp.type === 'projectile') this.runProjectile(sp, s, t, b.x, hy, foeX, col);
            else this.runKeys(sp, s, t, b.x, floor, foeX, col);
        }
        // animations: the ones of a flight start again where they end; the others go away
        this._anims = this._anims.filter(it => {
            if (it.target.follow) { it.target.x = it.target.follow.x; it.target.y = it.target.follow.y; }
            if (it.a.isPlaying()) return true;
            if (it.loop && ev.flight >= 0) { it.a.setup(it.target, $dataAnimations[it.id], false, 0); if (it.ticks && Domina().animTimed) Domina().animTimed(it.a, it.ticks); return true; }
            it.a.parent && it.a.parent.removeChild(it.a);
            return false;
        });
    };
    // what flies: its core (the game draws it when it has a radius) and its looped animation, to the enemy and its impact
    Window_PerploSpellPreview.prototype.runProjectile = function (sp, s, t, bx, hy, foeX, col) {
        const ev = this._ev, Z = PREVIEW_ZOOM;
        if (ev.hit >= 0) return;
        const x = bx + (sp.spawnX + sp.speedPx * t) * Z;
        if (ev.flight < 0) { ev.flight = 0; if (sp.visual.animationId) ev.fly = this.play(sp.visual.animationId, sp.visual.scale, x, hy, true, sp.visual.durationTicks); }
        if (x >= foeX - 14) { // it reaches the enemy: its impact there
            ev.hit = s.t;
            ev.flight = -1;
            if (ev.fly) { ev.fly.loop = false; ev.fly.a.parent && ev.fly.a.parent.removeChild(ev.fly.a); this._anims = this._anims.filter(it => it !== ev.fly); }
            if (sp.impact) this.play(sp.impact.animationId, sp.impact.scale, foeX - 14, hy, false, sp.impact.durationTicks);
            return;
        }
        if (ev.fly) { ev.fly.target.x = x; ev.fly.target.y = hy; ev.fly.a.x = x; ev.fly.a.y = hy; }
        if (sp.visual.radius > 0) { this._art.beginFill(col, 0.9); this._art.drawCircle(x, hy, sp.visual.radius * Z); this._art.endFill(); }
    };
    // a strike and a wave: what each keyframe does when it starts (its animation, its explosion), its warning ring, and the
    // orbit of what goes round
    Window_PerploSpellPreview.prototype.runKeys = function (sp, s, t, bx, floor, foeX, col) {
        const ev = this._ev, Z = PREVIEW_ZOOM, ground = sp.type === 'strike' ? foeX : bx, at = sp.type === 'strike' ? foeX : bx;
        let start = 0;
        sp.keys.forEach((k, i) => {
            const age = t - start;
            if (age >= 0 && !ev.fired[i]) {
                ev.fired[i] = true;
                if (k.visual) this.play(k.visual.animationId, k.visual.scale, at, floor - sp.heightPx * Z, false, k.visual.durationTicks);
                if (k.phase === 'active') ev.hit = s.t;
            }
            if (k.blast && k.blast.free && age >= 0 && !ev.fired['b' + i]) { // a free one: at the point of the effect, with its own size and place
                ev.fired['b' + i] = true;
                this.play(k.blast.animationId, k.blast.scale || 1, at + (k.blast.offsetX || 0) * Z, floor - sp.heightPx * Z + (k.blast.offsetY || 0) * Z, false, k.blast.durationTicks);
                if (k.phase === 'active') ev.hit = s.t;
            } else if (k.blast && k.zone && age >= 0 && !ev.fired['b' + i]) {
                const z = k.zone, fitPx = Math.max(z.width, z.height), cx = bx + (z.x + z.width / 2) * Z, cy = floor + (z.y + z.height / 2) * Z, fit = k.blast.scale ? { scale: k.blast.scale, dx: 0, dy: 0 } : (Domina().animFit ? Domina().animFit(k.blast.animationId, fitPx) : null);
                if (fit) { // as large as the blow, once its sheets are in
                    ev.fired['b' + i] = true;
                    this.play(k.blast.animationId, fit.scale, cx + (fit.dx + (k.blast.offsetX || 0)) * Z, cy + (fit.dy + (k.blast.offsetY || 0)) * Z, false, k.blast.durationTicks);
                    if (k.phase === 'active') ev.hit = s.t;
                }
            }
            if (sp.type === 'strike' && k.phase === 'startup' && sp.visual.radius > 0 && age >= 0 && age < k.ticks) { // the ring that warns where it falls
                const r = sp.visual.radius * Z * (0.6 + 0.4 * ((age + 1) / Math.max(1, k.ticks)));
                this._art.lineStyle(2, col, 0.8);
                this._art.beginFill(col, 0.15);
                this._art.drawEllipse(foeX, floor, r, r * 0.5);
                this._art.endFill();
            }
            start += k.ticks;
        });
        if (sp.orbit) this.updateOrbit(sp.orbit, t, bx, floor - sp.heightPx * Z, floor);
    };
    // what goes round the caster (a few things, each its sprite or a dot of its colour), the half above behind him
    Window_PerploSpellPreview.prototype.updateOrbit = function (o, t, bx, cy, floor) {
        const pts = o.orbitAt(Math.max(0, t)), Z = PREVIEW_ZOOM;
        while (this._orbit.length < pts.length) {
            const h = o.sprite ? new Sprite(ImageManager.loadNormalBitmap(encodeURI(o.sprite.image), 0)) : new PIXI.Graphics();
            if (o.sprite) h.anchor.set(0.5);
            else { h.beginFill(parseInt(String(o.color || '#ffffff').replace('#', ''), 16), 0.95); h.drawCircle(0, 0, o.size); h.endFill(); }
            this._stage.addChild(h);
            this._orbit.push(h);
        }
        pts.forEach((p, i) => {
            const h = this._orbit[i], sc = p.scale * (o.sprite ? o.sprite.scale : 1) * Z;
            h.x = bx + p.x * Z;
            h.y = cy + (p.y - 0) * Z;
            h.scale.set(sc, sc);
            if (o.sprite && h.bitmap && h.bitmap.isReady()) { const bw = h.bitmap.width, bh = h.bitmap.height, cwid = o.sprite.cellWidth || bw, chei = o.sprite.cellHeight || bh, n = (o.sprite.frames || [0])[0]; h.setFrame((n % Math.max(1, Math.floor(bw / cwid))) * cwid, Math.floor(n / Math.max(1, Math.floor(bw / cwid))) * chei, cwid, chei); }
        });
    };

    function layoutMoves(s, a) {
        const L = 460, R = a.w - L - M, actor = s.actor();
        const rows = movesOf(actor).length + toolSlotsOf(actor).length, heads = (movesOf(actor).length ? 34 : 0) + (toolSlotsOf(actor).length ? 40 : 0);
        const slots = s._perploMoveSlots = new Window_PerploMoveSlots(a.x, a.y, L, Math.min(a.h, heads + 36 + Math.max(1, rows) * 62));
        const list = s._perploMoveList = new Window_PerploMoveList(a.x + 20, a.y + 40, L - 40, 200);
        const view = s._perploMovePreview = new Window_PerploMovePreview(a.x + L + M, a.y, R, a.h);
        // choosing (13-10-2026): the list over the veil, and the preview of what is pointed at over it too (a copy of
        // the page's one: the page's stays under the veil)
        const peek = s._perploMovePeek = new Window_PerploMovePreview(a.x + L + M, a.y, R, a.h);
        [slots, view, list, peek].forEach(w => s.addWindow(w));
        showWhile(list, () => list.active, true);
        showWhile(peek, () => list.active, true);
        list._perploStill = peek._perploStill = true; // they fade in where they are: no rise
        slots.setActor(actor);
        const fit = () => { // as tall as what can go there
            place(list, a.x + 20, a.y + 40, L - 40, Math.min(a.h - 80, 34 + 36 + Math.max(1, list.maxItems()) * 52));
            list._perploBaseY = list.y;
        };
        const show = () => { const slot = slots.slot(); view.setMove(s.actor(), slot, slot && slot.equipped); if (list.active) peek.setMove(s.actor(), slot, list.pick()); };
        const back = () => { slots.refresh(); list.setSlot(slots.slot()); list.deactivate(); slots.activate(); show(); };
        const ok = slots.processOk; // nothing to put on it: J does nothing, without a sound
        slots.processOk = function () { if (canChoose(this.slot())) ok.call(this); };
        slots.setHandler('ok', () => {
            const slot = slots.slot();
            list.setSlot(slot);
            fit();
            list.activate();
            list.select(Math.max(0, slot.options.findIndex(m => slot.equipped && m.id === slot.equipped.id)));
            show();
        });
        slots.setHandler('cancel', s.popScene.bind(s));
        list.setHandler('ok', () => {
            const m = list.pick(), slot = slots.slot();
            if (m && slot.toolKey) { Domina().setToolSlot(s.actor(), slot.toolKey, m.empty ? null : m.id); SoundManager.playEquip(); }
            else if (m && Domina().equipMove(s.actor(), slot.id, m.id)) SoundManager.playEquip();
            back();
        });
        list.setHandler('cancel', back);
        const select = slots.select, choose = list.select; // the preview follows the cursor
        slots.select = function (i) { select.call(this, i); list.setSlot(this.slot()); show(); };
        list.select = function (i) { choose.call(this, i); show(); };
        s.onActorChange = function () { slots.setActor(this.actor()); slots.select(0); back(); };
        slots.select(0);
        slots.activate();
        show();
    }

    //-------------------------------------------------------------------------
    // Equipo (con lo que era Estado): el bust a un lado, las ranuras y los
    // atributos. Al elegir una ranura, lo que le cabe y su ficha.
    //-------------------------------------------------------------------------
    // MV's actor card (Window_SkillStatus) as the bust, big, with the name, states, HP and MP under it.
    function bustPanel(w) {
        w.refresh = function () {
            this.contents.clear();
            const actor = this._actor, cw = this.contentsWidth(), ch = this.contentsHeight(), info = 118;
            if (!actor) return;
            inset(this.contents, 0, 0, cw, ch - info);
            drawBust(this, actor, 4, 4, cw - 8, ch - info - 8);
            drawVitals(this, actor, 0, ch - info + 6, cw);
        };
    }
    // YEP's parameter comparison as a grid of six (not the life and the magic): the value now and, while choosing, what
    // it would become.
    function statPanel(w) {
        w.refresh = function () {
            this.contents.clear();
            const actor = this._actor, cw = this.contentsWidth(), gw = Math.floor((cw - 10) / 2), temp = this._tempActor;
            if (!actor) return;
            heading(this, 'Atributos', 0, 0, cw);
            for (let n = 0; n < 6; n++) { // from Ataque: the life and the magic are beside it, under the bust
                const i = n + 2, x = (n % 2) * (gw + 10), y = 34 + Math.floor(n / 2) * 40, now = actor.param(i), then = temp ? temp.param(i) : now;
                inset(this.contents, x, y, gw, 34);
                const icon = paramIcon(i), tx = icon ? x + 34 : x + 8; // its own icon first, if it has one (F7 → Menús, or the parameter)
                drawIcon(this.contents, icon, x + 6, y + 5, 24);
                this.contents.fontSize = 16;
                this.changeTextColor(this.systemColor());
                this.contents.drawText(TextManager.param(i), tx, y, gw - 112 - (tx - x - 8), 34);
                this.contents.fontSize = 18;
                if (then === now) {
                    this.changeTextColor(C.text);
                    this.contents.drawText(now, x + gw - 108, y, 100, 34, 'right');
                } else {
                    this.changeTextColor(C.muted);
                    this.contents.drawText(now + ' →', x + gw - 118, y, 60, 34, 'right');
                    this.changeTextColor(then > now ? C.up : C.down);
                    this.contents.drawText(then, x + gw - 56, y, 48, 34, 'right');
                }
            }
            this.resetFontSettings();
        };
    }
    // What YEP_EquipCore draws for an empty slot and for «Quitar» (its parameters), and YEP_ItemCore's name colour.
    const yep = (icon, text, def) => [(window.Yanfly && Yanfly.Icon && Yanfly.Icon[icon]) || 0, (window.Yanfly && Yanfly.Param[text]) || def];
    const nameColor = (w, item) => (item && item.textColor !== undefined ? w.textColor(item.textColor) : C.text);
    // The slots as framed rows: icon, the kind of slot, what is on it (YEP's empty icon and text when nothing).
    function slotRows(s) {
        const w = s._slotWindow;
        w.itemHeight = () => 46;
        w.drawItem = function (i) {
            if (!this._actor) return;
            const r = this.itemRect(i), c = this.contents, item = this._actor.equips()[i], [emptyIcon, emptyText] = yep('EmptyEquip', 'EquipEmptyText', '—');
            this.changePaintOpacity(this.isEnabled(i));
            inset(c, r.x + 1, r.y + 2, r.width - 2, r.height - 4);
            iconBox(c, item ? item.iconIndex : emptyIcon, r.x + 4, r.y + 3, 32);
            c.fontSize = 15;
            c.textColor = C.silver;
            c.drawText($dataSystem.equipTypes[this._actor.equipSlots()[i]], r.x + 54, r.y, 122, r.height);
            c.fontSize = 20;
            c.textColor = item ? nameColor(this, item) : C.muted;
            c.drawText(item ? item.name : emptyText, r.x + 180, r.y, r.width - 188, r.height);
            this.changePaintOpacity(true);
            this.resetFontSettings();
        };
        w.setHandler('cancel', s.popScene.bind(s));
    }
    // What fits the slot: one per row, with the icon; «Quitar» (YEP's icon and text) empties it.
    function fitList(w) {
        w.maxCols = () => 1;
        w.itemHeight = () => 48;
        w.drawItem = function (index) {
            const item = this._data[index], r = this.itemRect(index), c = this.contents;
            this.changePaintOpacity(this.isEnabled(item));
            inset(c, r.x + 1, r.y + 2, r.width - 2, r.height - 4);
            if (!item) {
                const [icon, text] = yep('RemoveEquip', 'EquipRemoveText', 'Quitar');
                iconBox(c, icon, r.x + 4, r.y + 4, 32);
                c.fontSize = 19;
                c.textColor = C.silver;
                c.drawText(text, r.x + 48, r.y, r.width - 56, r.height);
            } else {
                iconBox(c, item.iconIndex, r.x + 4, r.y + 4, 32);
                c.fontSize = 20;
                c.textColor = nameColor(this, item);
                c.drawText(item.name, r.x + 48, r.y, r.width - 110, r.height);
                const independent = DataManager.isIndependent && DataManager.isIndependent(item);
                c.fontSize = 16;
                c.textColor = C.silver;
                if (!independent) c.drawText('×' + $gameParty.numItems(item), r.x + r.width - 60, r.y, 52, r.height, 'right');
            }
            this.changePaintOpacity(true);
            this.resetFontSettings();
        };
    }

    // The colour of a durability bar by what is left (15-10-2026: it must say how much is left, not only «low»): green,
    // lime, yellow, orange, red. The same five steps as the HUD's wear gauges (data/PerploHUD.json).
    const WEAR = [[0.75, '#2b8a3e', '#69db7c'], [0.5, '#5c940d', '#c0eb75'], [0.25, '#e67700', '#ffd43b'], [0.1, '#d9480f', '#ff922b'], [0, '#a61e1e', '#ff6b6b']];
    const wearColors = rate => (WEAR.find(w => rate > w[0]) || WEAR[WEAR.length - 1]).slice(1);
    // The durability of a piece as a life bar: full as it came new (a repair past that fills it too), empty when broken
    // (12-10-2026). Returns the y under it, or 0 for a piece that never wears (no bar).
    function durabilityBar(win, item, x, y, w) {
        if (!item || !DataManager.getDurability || !DataManager.isIndependent || !DataManager.isIndependent(item) || DataManager.isItem(item)) return 0;
        const cur = DataManager.getDurability(item), max = DataManager.getMaxDurability(item), base = DataManager.getBaseItem(item);
        const full = Math.max(cur, (base && base.durability > 0 ? base.durability : max) || 0);
        if (cur < 0 || !(full > 0)) return 0;
        const rate = Math.max(0, Math.min(1, cur / full)), c = win.contents, [c1, c2] = wearColors(rate);
        c.fillRect(x, y, w, 10, '#000000');
        c.fillRect(x + 1, y + 1, w - 2, 8, win.gaugeBackColor());
        if (rate > 0) c.gradientFillRect(x + 1, y + 1, Math.max(1, Math.round((w - 2) * rate)), 8, c1, c2);
        return y + 16;
    }
    // YEP's item info under the card, as «Atributos»: a gold heading and rows of label and value. The name is on the
    // card already; durability and augments (YEP_X_ItemDurability, YEP_X_AttachAugments) keep their data.
    function infoCard(w) {
        const cw = () => w.contentsWidth();
        w.drawItemInfo = function (dy) { heading(this, 'Estado', 0, dy, cw()); return dy + 32; };
        w.drawItemDurability = function (dy) {
            const cur = DataManager.getDurability(this._item), max = DataManager.getMaxDurability(this._item);
            this.contents.fontSize = 16;
            this.changeTextColor(C.silver);
            this.drawText('Durabilidad', 0, dy, cw());
            this.contents.fontSize = 18;
            this.changeTextColor(cur > 0 ? this.textColor(this.durabilityColor(cur, max)) : C.text);
            // 0 is a broken piece with PERPLO_ITEMS_CORE (its own label), below 0 one that never wears
            const label = cur > 0 ? Yanfly.Param.IDurFmt.format(cur, max)
                : cur === 0 && typeof ItemManager !== 'undefined' && ItemManager.durabilityLabel ? ItemManager.durabilityLabel(this._item) : Yanfly.Param.IDurUnbreakable;
            this.drawText(label, 0, dy, cw(), 'right');
            this.resetFontSettings();
            return durabilityBar(this, this._item, 0, dy + this.lineHeight() + 2, cw()) || dy + this.lineHeight();
        };
        w.drawAugmentInfo = function (dy) {
            const item = this._item;
            if (!$gameSystem.isAugmentShown() || !DataManager.isIndependent(item) || DataManager.isItem(item)) return dy;
            ItemManager.checkAugmentSlots(item);
            dy += 6;
            heading(this, 'Aumentos', 0, dy, cw());
            dy += 32;
            const TABLES = { ITEM: $dataItems, WEAPON: $dataWeapons, ARMOR: $dataArmors };
            item.augmentSlotItems.forEach(slot => {
                const m = /^(ITEM|WEAPON|ARMOR) (\d+)/i.exec(slot), put = m && TABLES[m[1].toUpperCase()][Number(m[2])];
                bullet(this.contents, 6, dy + this.lineHeight() / 2);
                if (put) this.drawItemName(put, 18, dy, cw() - 18);
                else { this.changeTextColor(C.muted); this.drawText('Vacío', 18, dy, cw() - 18); this.resetTextColor(); }
                dy += this.lineHeight();
            });
            return dy;
        };
    }
    // YEP_X_EquipRequirements' window in the same style: no dark stripes, a heading, «Ninguno» when there are none.
    function requirementCard(w) {
        w.drawItem = () => {};
        w.drawRequirementTitle = function () { heading(this, 'Requisitos', 0, 0, this.contentsWidth()); return 32; };
        w.drawNoRequirements = function (dy) {
            this.changeTextColor(C.muted);
            this.drawText('Ninguno', 0, dy, this.contentsWidth());
            this.resetTextColor();
            return dy;
        };
    }

    const BUST_W = 300; // the bust on the left of Equipo (and of Formación's pop-up)
    // room (1.40.0): Formación's pop-up, whose windows show while it is open: room.any() on any of its pages (the bust), room.equip()
    // on this one. Without it, the Equipo page.
    function layoutEquip(s, a, room) {
        const L = BUST_W, x2 = a.x + L + M, R = a.w - L - M, stats = 232, top = a.h - stats - M, list = s._itemWindow;
        const choosing = () => list.active && !!list.item(); // on «Quitar» there is no card: the bust stays
        const when = (w, fn, bust) => showWhile(w, room ? () => (bust ? room.any() : room.equip()) && fn() : fn, !!room);
        s._commandWindow.deactivate();
        when(s._commandWindow, () => false);
        bustPanel(s._statusWindow);
        place(s._statusWindow, a.x, a.y, L, a.h);
        when(s._statusWindow, () => !choosing(), true);
        // while choosing, the bust makes room for the card of what is pointed at: its description, and what other
        // plugins say of it (YEP's item info, equip requirements)
        detailHelp(s._helpWindow);
        const more = [s._infoWindow, s._requirementWindow].filter(Boolean), head = 150, each = Math.floor((a.h - head - M * more.length) / Math.max(1, more.length));
        place(s._helpWindow, a.x, a.y, L, head);
        when(s._helpWindow, choosing);
        if (s._infoWindow) infoCard(s._infoWindow);
        if (s._requirementWindow) requirementCard(s._requirementWindow);
        // the requirements, short (most often «Ninguno», or a set and its bonuses); the info, the rest
        const sizes = more.length === 2 ? [a.h - head - 2 * M - 150, 150] : [each]; // (150: the title and three lines: a set and two of its bonuses)
        let y = a.y + head + M;
        more.forEach((w, i) => {
            w.standardFontSize = () => 18; // YEP's info and requirements, smaller so they fit the side
            w.lineHeight = () => 26;
            place(w, a.x, y, L, sizes[i]);
            y += sizes[i] + M;
            when(w, choosing);
        });
        s._lowerRightWindows = [s._compareWindow]; // the others live on the left now: left and right change nothing
        slotRows(s);
        place(s._slotWindow, x2, a.y, R, top);
        fitList(list);
        place(list, x2, a.y, R, top);
        when(list, () => list.active);
        list._perploSnap = true; // after ok or cancel the list must not linger while it fades
        statPanel(s._compareWindow);
        place(s._compareWindow, x2, a.y + top + M, R, stats);
        list.setHandler('ok', () => { s.onItemOk(); s._compareWindow.setTempActor(null); s._slotWindow.refresh(); });
        // a slot with nothing at all (nothing on it, nothing in the bag for it): J does nothing, without a sound (no list
        // with only «Quitar»). With something on it, it opens: it can be taken off (12-10-2026)
        const slotOk = s._slotWindow.processOk;
        s._slotWindow.processOk = function () {
            const actor = s.actor(), etype = actor && actor.equipSlots()[this.index()];
            if (actor && (actor.equips()[this.index()] || $gameParty.allItems().some(it => it && it.etypeId === etype && actor.canEquip(it)))) slotOk.call(this);
        };
        const change = s.onActorChange;
        s.onActorChange = function () {
            change.call(this);
            this._commandWindow.deactivate();
            this._slotWindow.activate();
            this._slotWindow.select(0);
        };
        if (room) { // the slots and the attributes are always there on the page; in the pop-up, while it is on Equipo
            when(s._slotWindow, () => true);
            when(s._compareWindow, () => true);
            return;
        }
        s._slotWindow.select(0);
        s._slotWindow.activate();
    }
    // Formación's pop-up: the Equipo page's windows where that page has them, and a section's page (its rows and what they do) in
    // the place of the slots and the attributes. The bust stays on the left on every page. Everything fades in where it is.
    function layoutPerson(s, a) {
        const eq = s._person, rows = s._personRows, x2 = a.x + BUST_W + M, R = a.w - BUST_W - M, foot = 150;
        layoutEquip(eq, a, { any: () => !!s._personPage, equip: () => s._personPage === 'equip' });
        eq._slotWindow.cursorPagedown = eq._slotWindow.cursorPageup = function () {}; // (Q and E go to the next page of it)
        place(rows, x2, a.y, R, a.h - foot - M);
        place(rows.about, x2, a.y + a.h - foot, R, foot);
        rows.setHelpWindow(rows.about);
        const onRows = () => !!s._personPage && s._personPage !== 'equip';
        showWhile(rows, onRows, true);
        showWhile(rows.about, onRows, true);
        s._windowLayer.children.forEach(w => { if (w._perploPop) w._perploStill = true; });
    }

    //-------------------------------------------------------------------------
    // Formación: una tarjeta con bust por personaje.
    //-------------------------------------------------------------------------
    function layoutFormation(s, a) {
        const w = s._statusWindow;
        w.maxCols = () => Math.max(1, Math.min(4, $gameParty.size()));
        w.numVisibleRows = () => 1;
        w.itemHeight = function () { return this.contentsHeight(); };
        w.drawItemImage = function (index) {
            const r = this.itemRect(index), actor = $gameParty.members()[index];
            inset(this.contents, r.x + 4, r.y + 4, r.width - 8, r.height - 8);
            this.changePaintOpacity(actor.isBattleMember());
            drawBust(this, actor, r.x + 8, r.y + 8, r.width - 16, r.height - 140);
            this.changePaintOpacity(true);
            if (!actor.isBattleMember()) this.contents.fillRect(r.x + 4, r.y + 4, r.width - 8, r.height - 8, 'rgba(0, 0, 0, 0.5)'); // (1.43.0) not on the field: the card darker
            const tag = badgeOf(actor); // (1.43.0) what a section says of it («Retirado»: DOMINA_COMPANIONS)
            if (actor === $gameParty.leader()) chip(this.contents, 'LÍDER', r.x + 14, r.y + 14, C.gold); // the one on the map
            else if (tag) chip(this.contents, tag.toUpperCase(), r.x + 14, r.y + 14, C.muted);
        };
        w.drawItemStatus = function (index) {
            const r = this.itemRect(index), actor = $gameParty.members()[index];
            drawVitals(this, actor, r.x + 14, r.y + r.height - 126, r.width - 28);
        };
        place(w, a.x, a.y, a.w, a.h);
        layoutPerson(s, a); // the Equipo screen of the one chosen, over the veil
    }

    //-------------------------------------------------------------------------
    // Objetos como una mochila: iconos grandes en una cuadrícula.
    //-------------------------------------------------------------------------
    const _Scene_Item_createItemWindow = Scene_Item.prototype.createItemWindow;
    Scene_Item.prototype.createItemWindow = function () {
        _Scene_Item_createItemWindow.call(this);
        this._itemWindow._perploGrid = true;
        this._itemWindow.refresh();
    };
    const grid = (name, own) => {
        const prev = Window_ItemList.prototype[name];
        Window_ItemList.prototype[name] = function () { return this._perploGrid ? own.apply(this, arguments) : prev.apply(this, arguments); };
    };
    grid('maxCols', function () { return Math.max(1, Math.floor((this.width - this.padding * 2) / (P.itemIcon + 8))); });
    grid('itemHeight', () => P.itemIcon + 12);
    grid('itemWidth', () => P.itemIcon + 8); // always the same: when the panel comes in, the boxes move, they never change size
    grid('spacing', () => 0);
    grid('drawItem', function (index) {
        const item = this._data[index];
        if (!item) return;
        const r = this.itemRect(index), s = P.itemIcon;
        inset(this.contents, r.x + 2, r.y + 2, r.width - 4, r.height - 4);
        this.changePaintOpacity(this.isEnabled(item));
        drawIcon(this.contents, item.iconIndex, r.x + Math.round((r.width - s) / 2), r.y + 6, s);
        this.contents.fontSize = 16;
        const independent = DataManager.isIndependent && DataManager.isIndependent(item);
        if (this.needsNumber() && !independent) this.drawText('×' + $gameParty.numItems(item), r.x, r.y + r.height - 24, r.width - 6, 'right');
        if ($gameParty.members().some(a => a.equips().contains(item))) {
            const c = this.contents, w = r.width - 8;
            outline(c, r.x + 2, r.y + 2, r.width - 4, r.height - 4, 2, C.gold);
            c.fillRect(r.x + 4, r.y + 4, w, 15, C.gold);
            c.fontSize = 13;
            c.outlineWidth = 0; // MV's black outline would smudge such small letters
            c.textColor = '#1a1400';
            c.drawText('Equipado', r.x + 4, r.y + 4, w, 15, 'center');
            c.outlineWidth = 4; // MV's own, for the rest of the bag
        }
        this.resetFontSettings();
        this.changePaintOpacity(true);
    });

    window.Sprite_PerploTop = Sprite_PerploTop;
})();
