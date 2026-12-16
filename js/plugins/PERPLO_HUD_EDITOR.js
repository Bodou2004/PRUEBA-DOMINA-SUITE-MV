//=============================================================================
// PERPLO_HUD_EDITOR.js
//=============================================================================

/*:
 * @plugindesc v1.8.0 - HUD de mapa hecha con un editor visual dentro de la
 * prueba de juego: textos, barras, imágenes, caras, iconos y números.
 * @author PERPLO™
 *
 * @param GrupoHud
 * @text ════════ LA HUD EN EL JUEGO ════════
 * @desc Cuándo se ve la HUD y el aviso con el nombre del mapa.
 * @default
 *
 * @param Durante eventos
 * @parent GrupoHud
 * @type select
 * @option Transparente
 * @value transparente
 * @option Ocultar
 * @value ocultar
 * @option Mostrar
 * @value mostrar
 * @desc Qué hace la HUD mientras corre un evento (un diálogo, una escena).
 * @default transparente
 *
 * @param Condición del mapa
 * @parent GrupoHud
 * @desc Código JavaScript que debe dar verdadero para que la HUD se vea.
 * Vacío = siempre. Ejemplo: $gameSwitches.value(3)
 * @default
 *
 * @param Nombre del mapa
 * @parent GrupoHud
 * @type number
 * @min 0
 * @desc Tamaño de la letra del aviso con el nombre del mapa, que sale en el
 * centro de la pantalla. 0 = como en MV (arriba a la izquierda, 28).
 * @default 40
 *
 * @param GrupoEditor
 * @text ════════ EL EDITOR (F6) ════════
 * @desc Solo en la prueba de juego: la ventana donde se hace la HUD.
 * @default
 *
 * @param Tecla del editor
 * @parent GrupoEditor
 * @type number
 * @desc Código de la tecla que abre y cierra el editor en la prueba de
 * juego. 117 = F6.
 * @default 117
 *
 * @param Imán
 * @parent GrupoEditor
 * @type number
 * @min 0
 * @desc Distancia (px) a la que una pieza se pega a los bordes y al centro
 * de la pantalla y a las demás piezas. 0 = sin imán.
 * @default 8
 *
 * @param Supr borra
 * @parent GrupoEditor
 * @type boolean
 * @on Sí
 * @off No
 * @desc En el editor, la tecla Supr borra la pieza elegida.
 * @default false
 *
 * @help
 * =============================================================================
 * QUÉ HACE
 * =============================================================================
 * Dibuja una HUD sobre el mapa hecha de piezas. Las piezas se crean, se
 * colocan y se ajustan en la prueba de juego, con el editor (F6): se ven al
 * momento en la pantalla y se arrastran con el ratón. Al guardar quedan en
 * data/PerploHUD.json, que es lo que carga el juego.
 *
 * La HUD va por encima del mapa y por debajo de las ventanas (los mensajes
 * la tapan). Si falta data/PerploHUD.json, no hay HUD y el juego arranca
 * igual. Durante el barrido de salas de SAOR DOMINA se queda quieta y
 * entera. El aviso con el nombre del mapa sale en el centro
 * de la pantalla, más grande (parámetro «Nombre del mapa»), para no
 * pisarla.
 *
 * =============================================================================
 * PIEZAS
 * =============================================================================
 *   • Texto              texto con ${código}: Oro: ${$gameParty.gold()}
 *   • Texto con códigos  los códigos de los mensajes: \I[n] \C[n] \V[n] \N[n]
 *                        y también ${código}
 *   • Forma              rectángulo o círculo, liso o en degradado, con borde
 *   • Imagen             de img/perplo/hud/pictures
 *   • Imagen por código  el nombre sale de una expresión
 *   • Barra              valor y máximo por expresión, en cuatro direcciones;
 *                        dinámica (al bajar deja un rastro que luego se
 *                        vacía; al subir se desliza), suave o estática
 *   • Barra de imagen    img/perplo/hud/gauge_images y gauge_backs; también
 *                        dinámica, suave o estática
 *   • Números de imagen  img/perplo/hud/numbers: una imagen con los dígitos
 *                        0123456789 en fila, todos del mismo ancho
 *   • Cara               la cara de un actor, recortada o en círculo
 *   • Icono              un icono del IconSet por expresión
 *
 * Todas tienen además:
 *   • Condición   código que debe dar verdadero para que la pieza se vea
 *   • Capa        las de capa más alta se dibujan encima
 *   • Animación   mover en X y en Y, escala y giro: de un mínimo a un
 *                 máximo a una velocidad por fotograma, una vez o en bucle
 *
 * Una expresión que falla no rompe el juego: la pieza muestra su valor por
 * defecto y el error sale una sola vez en la consola (F8).
 *
 * =============================================================================
 * EL EDITOR (solo en la prueba de juego)
 * =============================================================================
 *   F6               abrir y cerrar el editor (parámetro «Tecla del editor»)
 *   Clic y arrastrar mover la pieza que está debajo del ratón
 *   Ctrl             mientras arrastras: sin imán
 *   Z                mientras arrastras: solo en vertical
 *   X                mientras arrastras: solo en horizontal
 *   Flechas          mover la pieza elegida 1 px (con Mayús, 10 px)
 *   Supr             borrar la pieza elegida (si «Supr borra» está en Sí)
 *   Ctrl+S           guardar en data/PerploHUD.json
 *   Esc              no elegir ninguna
 *
 * Mientras el editor está abierto, el juego no recibe las teclas ni el ratón
 * (salvo las teclas F), para que las flechas no muevan al personaje. Al
 * cerrar su ventana (su X, F6 o si se cierra sola) la edición termina y el
 * juego recupera el teclado y el ratón. Al guardar se deja una copia del
 * archivo anterior en PerploHUD.json.bak.
 *
 * =============================================================================
 * COMANDOS DE PLUGIN (Complementos > Comando de plugin, en un evento)
 * =============================================================================
 *   PERPLO_HUD ocultar [fotogramas]   la HUD se desvanece (12 si no se pone
 *                                     nada; 60 = 1 segundo). Para cinemáticas.
 *   PERPLO_HUD mostrar [fotogramas]   la HUD vuelve a aparecer.
 * La HUD sigue oculta al cambiar de mapa, hasta «mostrar». No se guarda en la
 * partida: una partida nueva o cargada empieza con la HUD visible. El comando
 * no espera: si quieres que la escena siga cuando ya no se vea, añade después
 * «Esperar» con los mismos fotogramas. En código: PERPLO.HUD.hide(30) y
 * PERPLO.HUD.show(30).
 *
 * =============================================================================
 * PARA PROGRAMADORES
 * =============================================================================
 *   PERPLO.HUD.data        las piezas cargadas
 *   PERPLO.HudCore         tipos, expresiones, animación e imán (sin MV)
 *   PERPLO.HudEditor       el editor (solo en la prueba de juego)
 */

var PERPLO = PERPLO || {};

(function () {
    'use strict';

    //-------------------------------------------------------------------------
    // Núcleo sin RPG Maker: tipos de pieza, expresiones, animación e imán.
    // Se prueba con Node (tests/hud.test.mjs).
    //-------------------------------------------------------------------------
    const Core = PERPLO.HudCore = (function () {
        const FOLDER = 'img/perplo/hud/';
        const ALIGN = [['left', 'Izquierda'], ['center', 'Centro'], ['right', 'Derecha']];
        const BLENDS = [[0, 'Normal'], [1, 'Sumar'], [2, 'Multiplicar'], [3, 'Pantalla']];
        const MOTIONS = [['trail', 'Dinámica: al bajar deja un rastro'], ['smooth', 'Dinámica: se desliza'], ['none', 'Estática: salta al valor']];
        const MOTION = [['motion', 'Movimiento', 'select', MOTIONS], ['motionSpeed', 'Rapidez (0-1)', 'num']];
        const DIRECTIONS = [['right', 'Se llena hacia la derecha'], ['left', 'Hacia la izquierda'], ['up', 'Hacia arriba'], ['down', 'Hacia abajo']];
        const IMAGE = [['scaleX', 'Escala X', 'num'], ['scaleY', 'Escala Y', 'num'], ['opacity', 'Opacidad (0-255)', 'num'], ['hue', 'Tono (0-360)', 'num'], ['blend', 'Mezcla', 'select', BLENDS]];
        // Each type: its name, the values it starts with and the fields of the editor [key, label, kind, options].
        // Kinds: text, template (text with ${code}), expr (JavaScript), num, color, select, image (a file of a folder).
        const TYPES = {
            text: {
                label: 'Texto',
                props: { value: 'Oro: ${$gameParty.gold()}', font: 'GameFont', size: 28, width: 200, align: 'left', color: '#ffffff', opacity: 255, outlineColor: '#000000', outlineOpacity: 128 },
                fields: [['value', 'Texto (${código} se sustituye)', 'template'], ['font', 'Fuente', 'text'], ['size', 'Tamaño', 'num'], ['width', 'Ancho máximo', 'num'],
                    ['align', 'Alineación', 'select', ALIGN], ['color', 'Color', 'color'], ['opacity', 'Opacidad (0-255)', 'num'], ['outlineColor', 'Contorno', 'color'], ['outlineOpacity', 'Opacidad del contorno', 'num']]
            },
            textEx: {
                label: 'Texto con códigos',
                props: { value: '\\I[176] \\C[6]Pociones\\C[0]', width: 240, height: 36 },
                fields: [['value', 'Texto (\\I[n], \\C[n], \\V[n], ${código})', 'template'], ['width', 'Ancho', 'num'], ['height', 'Alto', 'num']]
            },
            shape: {
                label: 'Forma',
                props: { shape: 'rect', width: 120, height: 40, fill: 'solid', color1: '#202633', opacity1: 200, color2: '#000000', opacity2: 200, outline: 1, outlineColor: '#3a4150', outlineOpacity: 255, blend: 0 },
                fields: [['shape', 'Forma', 'select', [['rect', 'Rectángulo'], ['circle', 'Círculo']]], ['width', 'Ancho', 'num'], ['height', 'Alto', 'num'],
                    ['fill', 'Relleno', 'select', [['solid', 'Liso (color 1)'], ['horizontal', 'Degradado horizontal'], ['vertical', 'Degradado vertical']]],
                    ['color1', 'Color 1', 'color'], ['opacity1', 'Opacidad 1', 'num'], ['color2', 'Color 2', 'color'], ['opacity2', 'Opacidad 2', 'num'],
                    ['outline', 'Borde (px)', 'num'], ['outlineColor', 'Color del borde', 'color'], ['outlineOpacity', 'Opacidad del borde', 'num'], ['blend', 'Mezcla', 'select', BLENDS]]
            },
            image: {
                label: 'Imagen',
                props: { image: '', scaleX: 1, scaleY: 1, opacity: 255, hue: 0, blend: 0 },
                fields: [['image', 'Imagen (img/perplo/hud/pictures)', 'image', 'pictures']].concat(IMAGE)
            },
            codeImage: {
                label: 'Imagen por código',
                props: { image: "'nombre'", scaleX: 1, scaleY: 1, opacity: 255, hue: 0, blend: 0 },
                fields: [['image', 'Nombre de la imagen (código)', 'expr']].concat(IMAGE)
            },
            gauge: {
                label: 'Barra',
                props: { value: '$gameParty.leader().hp', max: '$gameParty.leader().mhp', width: 180, height: 14, direction: 'right', color1: '#c92a2a', color2: '#ff6b6b', back: '#1a1d24', outline: 1, outlineColor: '#000000', opacity: 255,
                    motion: 'trail', motionSpeed: 0.12, trailColor: '#ffe066', trailDelay: 30 },
                fields: [['value', 'Valor (código)', 'expr'], ['max', 'Máximo (código)', 'expr'], ['width', 'Ancho', 'num'], ['height', 'Alto', 'num'], ['direction', 'Dirección', 'select', DIRECTIONS]].concat(MOTION,
                    [['trailColor', 'Color del rastro', 'color'], ['trailDelay', 'Espera del rastro (fotogramas)', 'num'],
                    ['color1', 'Color 1', 'color'], ['color2', 'Color 2', 'color'], ['back', 'Fondo (vacío = sin fondo)', 'text'], ['outline', 'Borde (px)', 'num'], ['outlineColor', 'Color del borde', 'color'], ['opacity', 'Opacidad (0-255)', 'num']])
            },
            imageGauge: {
                label: 'Barra de imagen',
                props: { value: '$gameParty.leader().hp', max: '$gameParty.leader().mhp', image: '', back: '', direction: 'right', scaleX: 1, scaleY: 1, motion: 'trail', motionSpeed: 0.12, trailDelay: 30 },
                fields: [['value', 'Valor (código)', 'expr'], ['max', 'Máximo (código)', 'expr'], ['image', 'Imagen llena (gauge_images)', 'image', 'gauge_images'],
                    ['back', 'Imagen de fondo (gauge_backs)', 'image', 'gauge_backs'], ['direction', 'Dirección', 'select', DIRECTIONS], ['scaleX', 'Escala X', 'num'], ['scaleY', 'Escala Y', 'num']]
                    .concat(MOTION, [['trailDelay', 'Espera del rastro (fotogramas)', 'num']])
            },
            imageNumbers: {
                label: 'Números de imagen',
                props: { value: '$gameParty.gold()', image: '', scaleX: 1, scaleY: 1, opacity: 255, hue: 0, blend: 0 },
                fields: [['value', 'Número (código)', 'expr'], ['image', 'Dígitos 0-9 (numbers)', 'image', 'numbers']].concat(IMAGE)
            },
            face: {
                label: 'Cara',
                props: { actor: '$gameParty.leader().actorId()', width: 96, height: 96, background: '#000000', backgroundOpacity: 160, mask: 'none' },
                fields: [['actor', 'Actor (código que da su número)', 'expr'], ['width', 'Ancho', 'num'], ['height', 'Alto', 'num'], ['background', 'Fondo', 'color'],
                    ['backgroundOpacity', 'Opacidad del fondo', 'num'], ['mask', 'Recorte', 'select', [['none', 'Rectángulo'], ['circle', 'Círculo']]]]
            },
            icon: {
                label: 'Icono',
                props: { value: '176', scale: 1, opacity: 255 },
                fields: [['value', 'Número de icono (código)', 'expr'], ['scale', 'Escala', 'num'], ['opacity', 'Opacidad (0-255)', 'num']]
            }
        };
        const ANIM_KEYS = [['x', 'Mover en X (px)'], ['y', 'Mover en Y (px)'], ['scale', 'Escala'], ['rotation', 'Giro (grados)']];
        const animDefault = () => ({ x: { speed: 0, loop: true, min: 0, max: 0 }, y: { speed: 0, loop: true, min: 0, max: 0 }, scale: { speed: 0, loop: true, min: 1, max: 1 }, rotation: { speed: 0, loop: true, min: 0, max: 0 } });
        const copy = o => JSON.parse(JSON.stringify(o));

        // Expressions: compiled once per text. A failing one gives its fallback, and is reported once.
        const compiled = new Map(), warned = new Set();
        function compile(code) {
            if (!compiled.has(code)) compiled.set(code, new Function('return (' + code + ');'));
            return compiled.get(code);
        }
        function evaluate(code, fallback) {
            if (code === '' || code === undefined || code === null) return fallback;
            try { return compile(String(code))(); } catch (err) {
                if (!warned.has(code)) { warned.add(code); console.warn('PERPLO_HUD_EDITOR: «' + code + '» falló: ' + err.message); }
                return fallback;
            }
        }
        // A text with ${expression} parts. The rest stays as written, backslashes included (\I[n] of the messages).
        // Each text is cut once into what is written and what is code (1.8.0: the text was searched again on every frame).
        const templates = new Map();
        function template(text) {
            let parts = templates.get(text);
            if (!parts) {
                parts = [];
                let last = 0;
                text.replace(/\$\{([^}]*)\}/g, (m, code, at) => { parts.push(text.slice(last, at), code); last = at + m.length; return m; });
                parts.push(text.slice(last));
                if (templates.size >= 500) templates.clear(); // (an editor session writes many texts: they do not pile up)
                templates.set(text, parts);
            }
            return parts;
        }
        const interpolate = text => {
            const src = String(text === undefined ? '' : text), parts = template(src);
            if (parts.length === 1) return src;
            let out = parts[0];
            for (let i = 1; i < parts.length; i += 2) { const v = evaluate(parts[i], ''); out += (v === undefined || v === null ? '' : String(v)) + parts[i + 1]; }
            return out;
        };

        // Where an animated value is after t frames: from min toward max at speed per frame; with loop it comes back.
        function oscillate(a, t) {
            const span = a.max - a.min, range = Math.abs(span);
            if (!a.speed || !range) return a.min;
            const d = Math.abs(a.speed) * t, p = a.loop ? d % (2 * range) : Math.min(d, range);
            return a.min + Math.sign(span) * (p <= range ? p : 2 * range - p);
        }

        // Where a bar is drawn this frame. 'smooth': it glides to its value. 'trail': when it drops it drops at once, and the
        // part lost stays behind (another colour) for trailDelay frames before it drains; when it rises it glides.
        // 'none': it jumps. s is the last state (none yet: it starts where it is).
        function follow(s, target, pr) {
            const m = pr.motion || 'none';
            if (!s || m === 'none') return { shown: target, trail: target, wait: 0 };
            const k = Math.max(0.01, Math.min(1, Number(pr.motionSpeed) || 0.12));
            const ease = (from, to) => (Math.abs(to - from) < 0.002 ? to : from + (to - from) * k);
            if (m === 'smooth') return { shown: ease(s.shown, target), trail: target, wait: 0 };
            if (target < s.shown) return { shown: target, trail: Math.max(s.trail, s.shown), wait: Math.max(0, Number(pr.trailDelay) || 0) };
            const shown = ease(s.shown, target);
            if (s.wait > 0) return { shown, trail: Math.max(s.trail, shown), wait: s.wait - 1 };
            return { shown, trail: Math.max(shown, ease(s.trail, shown)), wait: 0 };
        }

        // The magnet: start, middle or end of the piece (size long) onto the nearest line within dist.
        function snap(start, size, lines, dist) {
            let best = null;
            [0, size / 2, size].forEach(off => lines.forEach(line => {
                const d = line - (start + off);
                if (Math.abs(d) <= dist && (!best || Math.abs(d) < Math.abs(best.d))) best = { d, line };
            }));
            return best ? { pos: start + best.d, line: best.line } : { pos: start, line: null };
        }

        const makePiece = (type, id, x, y) => ({ id, type, name: TYPES[type].label, x, y, layer: 0, condition: '', props: copy(TYPES[type].props), anim: animDefault() });
        // Fills what an older or hand-written piece lacks. An unknown type is left out and reported, never guessed.
        function normalize(json) {
            const errors = [], pieces = [];
            const list = json && Array.isArray(json.pieces) ? json.pieces : null;
            if (!list) errors.push('no tiene la lista "pieces"');
            (list || []).forEach((p, i) => {
                if (!p || !TYPES[p.type]) return errors.push('pieza ' + (i + 1) + ': tipo desconocido «' + (p && p.type) + '»');
                const base = makePiece(p.type, Number.isInteger(p.id) ? p.id : i + 1, 0, 0);
                pieces.push(Object.assign(base, p, { props: Object.assign(base.props, p.props), anim: Object.assign(base.anim, p.anim) }));
            });
            return { data: { schema: 'perplo.hud', version: 1, pieces }, errors };
        }
        const nextId = pieces => pieces.reduce((m, p) => Math.max(m, p.id), 0) + 1;

        return { FOLDER, TYPES, ANIM_KEYS, evaluate, interpolate, oscillate, follow, snap, makePiece, normalize, nextId, copy };
    })();

    if (typeof Scene_Map === 'undefined') return; // Node: only the core, for the tests

    //-------------------------------------------------------------------------
    // Parámetros y datos
    //-------------------------------------------------------------------------
    const params = PluginManager.parameters('PERPLO_HUD_EDITOR');
    const P = {
        key: Number(params['Tecla del editor']) || 117,
        duringEvents: String(params['Durante eventos'] || 'transparente'),
        condition: String(params['Condición del mapa'] || '').trim(),
        deleteKey: String(params['Supr borra']) === 'true',
        magnet: params['Imán'] === undefined || params['Imán'] === '' ? 8 : Number(params['Imán']),
        mapName: params['Nombre del mapa'] === undefined || params['Nombre del mapa'] === '' ? 40 : Number(params['Nombre del mapa'])
    };
    const DATA_FILE = 'PerploHUD.json';

    // data/PerploHUD.json, asked for as soon as the plugin loads (long before the first map). The HUD is drawn when it
    // arrives, and if it is missing the HUD is just empty. Nothing of DataManager is touched: plugins such as
    // SAOR_DOMINA check that their own patches there are still in place.
    const HUD = PERPLO.HUD = { data: Core.normalize({ pieces: [] }).data, errors: [], revision: 0, loaded: false };
    function use(json) {
        const n = Core.normalize(json);
        HUD.data = n.data;
        HUD.errors = n.errors;
        HUD.revision++;
        n.errors.forEach(e => console.warn('PERPLO_HUD_EDITOR: ' + DATA_FILE + ': ' + e));
    }
    function load() {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', 'data/' + DATA_FILE);
        xhr.overrideMimeType('application/json');
        xhr.onload = () => {
            if (xhr.status < 400) { try { use(JSON.parse(xhr.responseText)); } catch (err) { console.warn('PERPLO_HUD_EDITOR: ' + DATA_FILE + ' no es JSON válido: ' + err.message); } }
            HUD.loaded = true;
        };
        xhr.onerror = () => { HUD.loaded = true; };
        xhr.send();
    }
    load();

    const rgba = (hex, alpha) => {
        const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || '');
        const a = Math.max(0, Math.min(255, alpha === undefined ? 255 : Number(alpha))) / 255;
        return m ? 'rgba(' + parseInt(m[1], 16) + ',' + parseInt(m[2], 16) + ',' + parseInt(m[3], 16) + ',' + a + ')' : hex || 'rgba(0,0,0,0)';
    };
    // The HUD loads its images itself, outside MV's cache: a missing file (a mistyped name) is reported once and drawn
    // as nothing. Through ImageManager it would stop the game with «Failed to load» at the next change of scene.
    const bitmaps = new Map();
    function image(url, hue) {
        const key = hue ? url + '|' + hue : url; // (no hue: the address itself, nothing put together on every frame)
        if (!bitmaps.has(key)) {
            const b = Bitmap.load(url);
            if (hue) b.addLoadListener(() => b.rotateHue(hue));
            bitmaps.set(key, b);
        }
        const b = bitmaps.get(key);
        if (b.isError() && !b._perploWarned) { b._perploWarned = true; console.warn('PERPLO_HUD_EDITOR: no se encontró ' + url); }
        return b;
    }
    const picture = (folder, name, hue) => (name ? image(Core.FOLDER + folder + '/' + encodeURIComponent(name) + '.png', hue) : null);
    const number = (code, fallback) => { const v = Number(Core.evaluate(code, fallback)); return isFinite(v) ? v : fallback; };
    const rateOf = pr => { const max = number(pr.max, 0); return max > 0 ? Math.max(0, Math.min(1, number(pr.value, 0) / max)) : 0; };

    //-------------------------------------------------------------------------
    // Una pieza en pantalla. Su bitmap se vuelve a dibujar solo cuando cambia
    // lo que muestra.
    //-------------------------------------------------------------------------
    function Sprite_PerploHudPiece() { this.initialize.apply(this, arguments); }
    Sprite_PerploHudPiece.prototype = Object.create(Sprite.prototype);
    Sprite_PerploHudPiece.prototype.constructor = Sprite_PerploHudPiece;

    Sprite_PerploHudPiece.prototype.initialize = function (piece) {
        Sprite.prototype.initialize.call(this, new Bitmap(1, 1));
        this.piece = piece;
        this.anchor.set(0.5, 0.5); // turns and grows around its middle
        this._shown = null;
        this._t = 0;
        this.box = { x: piece.x, y: piece.y, w: 1, h: 1 };
    };
    // Whether what it shows is new (and remembers it).
    // 1.8.0: what it shows is compared part by part. A piece's properties (an object) are written down as a text only now and
    // then (every half second, each piece on its own frame; always while the editor is open), not on every frame: 62 pieces
    // were 62 long texts made and thrown away a frame.
    const signs = new WeakMap();
    let signTurn = 0;
    function signOf(o) {
        const f = Graphics.frameCount;
        let s = signs.get(o);
        if (!s) signs.set(o, s = { at: f - (signTurn++ % 30), key: JSON.stringify(o) });
        else if (f - s.at >= 30 || f < s.at || Editor.isOn() || Editor.showsAll()) { s.at = f; s.key = JSON.stringify(o); }
        return s.key;
    }
    Sprite_PerploHudPiece.prototype.changed = function (parts) {
        const last = this._shown || (this._shown = []);
        let same = last.length === parts.length;
        for (let i = 0; i < parts.length; i++) {
            const v = parts[i] !== null && typeof parts[i] === 'object' ? signOf(parts[i]) : parts[i];
            if (last[i] !== v) { same = false; last[i] = v; }
        }
        last.length = parts.length;
        return !same;
    };
    Sprite_PerploHudPiece.prototype.fresh = function (w, h) {
        w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h));
        if (!this.bitmap || this.bitmap.width !== w || this.bitmap.height !== h || this.bitmap._url) this.bitmap = new Bitmap(w, h);
        else this.bitmap.clear();
        this._base = [1, 1];
        return this.bitmap;
    };

    const DRAW = {
        text(pr) {
            const text = Core.interpolate(pr.value);
            if (!this.changed([text, pr])) return;
            const h = Number(pr.size) + 12, b = this.fresh(pr.width, h);
            Object.assign(b, { fontFace: pr.font || 'GameFont', fontSize: Number(pr.size), textColor: pr.color, outlineColor: rgba(pr.outlineColor, pr.outlineOpacity), paintOpacity: Number(pr.opacity) });
            b.drawText(text, 0, 0, Number(pr.width), h, pr.align);
        },
        textEx(pr) {
            const w = this._painter || (this._painter = new Window_Base(0, 0, 1, 1)); // MV's own message codes
            const text = Core.interpolate(pr.value), shown = w.convertEscapeCharacters(text);
            if (!this.changed([shown, pr])) return;
            w.contents = this.fresh(pr.width, pr.height);
            w.resetFontSettings();
            w.drawTextEx(text, 0, 0);
        },
        shape(pr) {
            if (!this.changed([pr])) return;
            const w = Number(pr.width), h = Number(pr.height), o = Number(pr.outline) || 0, ctx = this.fresh(w, h).context;
            const c1 = rgba(pr.color1, pr.opacity1);
            let fill = c1;
            if (pr.fill !== 'solid') {
                fill = pr.fill === 'vertical' ? ctx.createLinearGradient(0, 0, 0, h) : ctx.createLinearGradient(0, 0, w, 0);
                fill.addColorStop(0, c1);
                fill.addColorStop(1, rgba(pr.color2, pr.opacity2));
            }
            ctx.save();
            ctx.beginPath();
            if (pr.shape === 'circle') ctx.ellipse(w / 2, h / 2, Math.max(0, w / 2 - o / 2), Math.max(0, h / 2 - o / 2), 0, 0, Math.PI * 2);
            else ctx.rect(o / 2, o / 2, w - o, h - o);
            ctx.fillStyle = fill;
            ctx.fill();
            if (o > 0) { ctx.lineWidth = o; ctx.strokeStyle = rgba(pr.outlineColor, pr.outlineOpacity); ctx.stroke(); }
            ctx.restore();
            this.bitmap._setDirty();
            this.blendMode = Number(pr.blend) || 0;
        },
        image(pr) { this.picture(pr.image, pr); },
        codeImage(pr) { this.picture(String(Core.evaluate(pr.image, '') || ''), pr); },
        gauge(pr) {
            const m = this._motion = Core.follow(this._motion, rateOf(pr), pr), r3 = n => Math.round(n * 1000) / 1000;
            if (!this.changed([r3(m.shown), r3(m.trail), pr])) return;
            const w = Number(pr.width), h = Number(pr.height), o = Number(pr.outline) || 0, b = this.fresh(w, h);
            const iw = w - 2 * o, ih = h - 2 * o, across = pr.direction === 'right' || pr.direction === 'left';
            if (o > 0) b.fillRect(0, 0, w, h, pr.outlineColor);
            if (o > 0 && !pr.back) b.clearRect(o, o, iw, ih);
            if (pr.back) b.fillRect(o, o, iw, ih, pr.back);
            const bar = (rate, paint) => {
                const fw = across ? Math.round(iw * rate) : iw, fh = across ? ih : Math.round(ih * rate);
                if (fw > 0 && fh > 0) paint(pr.direction === 'left' ? o + iw - fw : o, pr.direction === 'up' ? o + ih - fh : o, fw, fh);
            };
            if (m.trail > m.shown) bar(m.trail, (x, y, fw, fh) => b.fillRect(x, y, fw, fh, pr.trailColor || '#ffffff'));
            bar(m.shown, (x, y, fw, fh) => b.gradientFillRect(x, y, fw, fh, pr.color1, pr.color2, !across));
            this.opacity = pr.opacity === undefined ? 255 : Number(pr.opacity);
        },
        imageGauge(pr) {
            const main = picture('gauge_images', pr.image), back = picture('gauge_backs', pr.back);
            if (!main || !main.isReady() || (back && !back.isReady())) return;
            const m = this._motion = Core.follow(this._motion, rateOf(pr), pr), r3 = n => Math.round(n * 1000) / 1000;
            if (this.changed([r3(m.shown), r3(m.trail), pr])) {
                const w = main.width, h = main.height, b = this.fresh(Math.max(w, back ? back.width : 0), Math.max(h, back ? back.height : 0));
                if (back) b.blt(back, 0, 0, back.width, back.height, 0, 0);
                const part = rate => { // the filled part of the image, from the side it fills
                    const sw = Math.round(w * rate), sh = Math.round(h * rate);
                    if (pr.direction === 'right' && sw) b.blt(main, 0, 0, sw, h, 0, 0);
                    else if (pr.direction === 'left' && sw) b.blt(main, w - sw, 0, sw, h, w - sw, 0);
                    else if (pr.direction === 'up' && sh) b.blt(main, 0, h - sh, w, sh, 0, h - sh);
                    else if (pr.direction === 'down' && sh) b.blt(main, 0, 0, w, sh, 0, 0);
                };
                if (m.trail > m.shown) { b.paintOpacity = 110; part(m.trail); b.paintOpacity = 255; } // the part lost, faint
                part(m.shown);
            }
            this._base = [Number(pr.scaleX), Number(pr.scaleY)];
        },
        imageNumbers(pr) {
            const img = picture('numbers', pr.image, pr.hue);
            if (!img || !img.isReady()) return;
            const text = String(Math.floor(number(pr.value, 0)));
            if (this.changed([text, pr])) {
                const cw = Math.floor(img.width / 10), ch = img.height, b = this.fresh(cw * text.length, ch);
                text.split('').forEach((c, i) => { const d = '0123456789'.indexOf(c); if (d >= 0) b.blt(img, d * cw, 0, cw, ch, i * cw, 0); });
            }
            this._base = [Number(pr.scaleX), Number(pr.scaleY)];
            this.opacity = Number(pr.opacity);
            this.blendMode = Number(pr.blend) || 0;
        },
        face(pr) {
            const actor = $gameActors.actor(number(pr.actor, 0)), name = actor ? actor.faceName() : '', index = actor ? actor.faceIndex() : 0;
            const img = name ? image('img/faces/' + encodeURIComponent(name) + '.png') : null;
            if (img && !img.isReady() && !img.isError()) return;
            if (!this.changed([name, index, pr])) return;
            const w = Number(pr.width), h = Number(pr.height), b = this.fresh(w, h), ctx = b.context;
            ctx.save();
            if (pr.mask === 'circle') { ctx.beginPath(); ctx.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.clip(); }
            ctx.fillStyle = rgba(pr.background, pr.backgroundOpacity);
            ctx.fillRect(0, 0, w, h);
            if (img && img.isReady()) { // the whole face, as large as fits, centred
                const fw = Window_Base._faceWidth, fh = Window_Base._faceHeight, s = Math.min(w / fw, h / fh);
                b.blt(img, (index % 4) * fw, Math.floor(index / 4) * fh, fw, fh, (w - fw * s) / 2, (h - fh * s) / 2, fw * s, fh * s);
            }
            ctx.restore();
            b._setDirty();
        },
        icon(pr) {
            const set = image('img/system/IconSet.png'), index = Math.floor(number(pr.value, 0));
            if (!set.isReady()) return;
            if (this.changed([index, pr])) {
                const b = this.fresh(Window_Base._iconWidth, Window_Base._iconHeight), iw = Window_Base._iconWidth, ih = Window_Base._iconHeight;
                if (index > 0) b.blt(set, (index % 16) * iw, Math.floor(index / 16) * ih, iw, ih, 0, 0);
            }
            this._base = [Number(pr.scale), Number(pr.scale)];
            this.opacity = Number(pr.opacity);
        }
    };
    // Image pieces show the file itself (MV caches it); scale, opacity, hue and blend come from the piece.
    Sprite_PerploHudPiece.prototype.picture = function (name, pr) {
        const b = picture('pictures', name, pr.hue);
        if (this.changed([name, pr.hue])) this.bitmap = b && !b.isError() ? b : new Bitmap(1, 1);
        this._base = [Number(pr.scaleX), Number(pr.scaleY)];
        this.opacity = Number(pr.opacity);
        this.blendMode = Number(pr.blend) || 0;
    };

    const NO_ANIM = {}, ONE = [1, 1];
    Sprite_PerploHudPiece.prototype.update = function () {
        Sprite.prototype.update.call(this);
        const p = this.piece;
        this.visible = Editor.showsAll() || !p.condition || !!Core.evaluate(p.condition, false);
        if (!this.visible) return;
        DRAW[p.type].call(this, p.props);
        const t = this._t++, a = p.anim || NO_ANIM;
        const s = a.scale ? Core.oscillate(a.scale, t) : 1, base = this._base || ONE;
        const w = this._frame.width * base[0] * s, h = this._frame.height * base[1] * s;
        const x = p.x + (a.x ? Core.oscillate(a.x, t) : 0), y = p.y + (a.y ? Core.oscillate(a.y, t) : 0);
        this.scale.set(base[0] * s, base[1] * s);
        this.rotation = (a.rotation ? Core.oscillate(a.rotation, t) : 0) * Math.PI / 180;
        this.x = Math.round(x + w / 2);
        this.y = Math.round(y + h / 2);
        const box = this.box; // for the editor: where it is, unturned (the same object, written again)
        box.x = x; box.y = y; box.w = w; box.h = h;
    };

    //-------------------------------------------------------------------------
    // La HUD: una capa por encima del mapa y por debajo de las ventanas.
    //-------------------------------------------------------------------------
    function Sprite_PerploHud() { this.initialize.apply(this, arguments); }
    Sprite_PerploHud.prototype = Object.create(Sprite.prototype);
    Sprite_PerploHud.prototype.constructor = Sprite_PerploHud;

    Sprite_PerploHud.prototype.initialize = function () {
        Sprite.prototype.initialize.call(this);
        this._revision = -1;
        this.pieces = [];
        this.marks = new PIXI.Graphics(); // the editor's outlines and magnet lines
    };
    // The pieces in layer order (the same layer: in list order), marks on top.
    Sprite_PerploHud.prototype.rebuild = function () {
        this.pieces.forEach(s => this.removeChild(s));
        this.pieces = HUD.data.pieces.map((p, i) => ({ p, i })).sort((a, b) => a.p.layer - b.p.layer || a.i - b.i).map(o => new Sprite_PerploHudPiece(o.p));
        this.pieces.forEach(s => this.addChild(s));
        this.removeChild(this.marks);
        this.addChild(this.marks);
        this._revision = HUD.revision;
    };
    Sprite_PerploHud.prototype.update = function () {
        if (this._revision !== HUD.revision) this.rebuild();
        Sprite.prototype.update.call(this);
        this.updateFade();
        Editor.drawMarks(this);
    };
    // Hidden by the map condition; during events hidden, see-through or shown, as the parameter says. A room sweep of
    // SAOR DOMINA runs from an event, but it is only a walk to the next screen: the HUD stays as it is.
    const DURING_EVENTS = { ocultar: 0, transparente: 0.5, mostrar: 1 };
    const sweeping = () => { const api = window.SAOR && SAOR.DOMINA && SAOR.DOMINA.API; return !!(api && api.sweeping && api.sweeping()); };
    Sprite_PerploHud.prototype.updateFade = function () {
        let target = 1, step = 0.08;
        if (!Editor.isOn()) {
            if (cut.system === $gameSystem && cut.hidden) target = 0;
            else if (P.condition && !Core.evaluate(P.condition, false)) target = 0;
            else if ($gameMap.isEventRunning() && !sweeping()) target = P.duringEvents in DURING_EVENTS ? DURING_EVENTS[P.duringEvents] : 0.5;
        }
        if (cut.fading && cut.system === $gameSystem) { // at the speed the command asked for, until it gets there
            step = 1 / cut.frames;
            if (Math.abs(target - this.alpha) <= step) cut.fading = false;
        }
        this.alpha += Math.max(-step, Math.min(step, target - this.alpha));
        this.visible = this.alpha > 0.01;
    };

    // «PERPLO_HUD ocultar [fotogramas]» and «PERPLO_HUD mostrar [fotogramas]»: the HUD fades out for a cutscene and
    // comes back. It belongs to the game it was given in ($gameSystem): a new or loaded game starts with it shown, and
    // nothing goes into the save. Game_Interpreter.pluginCommand is not touched (SAOR_DOMINA checks it keeps its own).
    const cut = { system: null, hidden: false, frames: 12, fading: false };
    HUD.hide = frames => Object.assign(cut, { system: $gameSystem, hidden: true, frames: Math.max(1, Number(frames) || 12), fading: true });
    HUD.show = frames => Object.assign(cut, { system: $gameSystem, hidden: false, frames: Math.max(1, Number(frames) || 12), fading: true });
    const _Game_Interpreter_command356 = Game_Interpreter.prototype.command356;
    Game_Interpreter.prototype.command356 = function () {
        const args = String(this._params[0] || '').trim().split(/\s+/);
        if (args[0].toUpperCase() !== 'PERPLO_HUD') return _Game_Interpreter_command356.call(this);
        const sub = (args[1] || '').toLowerCase();
        if (sub === 'ocultar' || sub === 'hide') HUD.hide(args[2]);
        else if (sub === 'mostrar' || sub === 'show') HUD.show(args[2]);
        else console.warn('PERPLO_HUD_EDITOR: use «PERPLO_HUD ocultar [fotogramas]» o «PERPLO_HUD mostrar [fotogramas]».');
        return true;
    };

    const _Scene_Map_createSpriteset = Scene_Map.prototype.createSpriteset;
    Scene_Map.prototype.createSpriteset = function () {
        _Scene_Map_createSpriteset.call(this);
        this._perploHud = new Sprite_PerploHud();
        this.addChild(this._perploHud); // right after the map: the name of the map and the windows go above
    };

    // The name of the map, in the middle of the screen and bigger (parameter «Nombre del mapa»): the HUD takes the top
    // left corner, where MV puts it.
    if (P.mapName > 0) {
        Window_MapName.prototype.standardFontSize = () => P.mapName;
        Window_MapName.prototype.lineHeight = () => P.mapName + 12;
        Window_MapName.prototype.windowWidth = () => Math.min(Graphics.boxWidth, P.mapName * 14);
        const _Window_MapName_initialize = Window_MapName.prototype.initialize;
        Window_MapName.prototype.initialize = function () {
            _Window_MapName_initialize.call(this);
            this.x = Math.round((Graphics.boxWidth - this.width) / 2);
            this.y = Math.round((Graphics.boxHeight - this.height) / 2);
        };
    }

    //-------------------------------------------------------------------------
    // Editor (solo en la prueba de juego): la lista y los campos en una
    // ventana aparte; en la pantalla del juego las piezas se eligen y se
    // arrastran con el ratón.
    //-------------------------------------------------------------------------
    const Editor = PERPLO.HudEditor = (function () {
        const off = { isOn: () => false, showsAll: () => false, drawMarks: hud => { hud.marks.visible = false; } };
        if (!Utils.isOptionValid('test') && !window.PERPLO_HUD_STANDALONE) return off;
        const fs = typeof require === 'function' ? require('fs') : null;
        const path = typeof require === 'function' ? require('path') : null;
        const getBase = () => {
            if (window.PERPLO_HUD_ROOT && !/^(\/|\\)$/.test(window.PERPLO_HUD_ROOT)) return window.PERPLO_HUD_ROOT;
            if (typeof process !== 'undefined' && path) {
                if (process.mainModule && process.mainModule.filename) {
                    let dir = path.dirname(process.mainModule.filename);
                    if (path.basename(dir).toLowerCase() === 'data') dir = path.dirname(dir);
                    return dir;
                }
                if (process.cwd()) return process.cwd();
            }
            return (typeof location !== 'undefined' && location.protocol === 'file:') ? decodeURIComponent(new URL('../', location.href).pathname).replace(/^\/([A-Za-z]:)/, '$1') : '';
        };
        const file = () => path ? path.join(getBase(), 'data', DATA_FILE) : 'data/' + DATA_FILE;
        const ed = { on: false, standalone: false, win: null, doc: null, sel: null, drag: null, dirty: false, magnet: true, outlines: true, showAll: false, lock: { x: false, y: false }, guides: [], tab: 'pieces', msg: '' };

        const hud = () => SceneManager._scene && SceneManager._scene._perploHud;
        const pieces = () => HUD.data.pieces;
        const selected = () => pieces().find(p => p.id === ed.sel) || null;
        const spriteOf = p => { const h = hud(); return h && h.pieces.find(s => s.piece === p); };
        const esc = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
        const say = (text, cls) => { ed.msg = { text, cls: cls || '' }; renderStatus(); };
        const touch = rebuild => { ed.dirty = true; if (rebuild) HUD.revision++; renderTop(); };

        function toggle() {
            if (ed.standalone) return;
            if (ed.on) return close();
            if (!(SceneManager._scene instanceof Scene_Map)) return console.warn('PERPLO_HUD_EDITOR: el editor se abre en un mapa.');
            ed.on = true;
            Input.clear();
            TouchInput.clear();
            const b = getBase();
            if (fs && !fs.existsSync(path.join(b, 'data', 'PerploHUD_editor.html'))) {
                fs.writeFileSync(path.join(b, 'data', 'PerploHUD_editor.html'), '<!doctype html><meta charset="utf-8"><title>PERPLO · Editor de HUD</title><body></body>\n');
            }
            if (typeof nw === 'undefined') return;
            const game = nw.Window.get();
            nw.Window.open('data/PerploHUD_editor.html', { title: 'PERPLO · Editor de HUD', width: 980, height: 720 }, win => {
                ed.win = win;
                if (game.x + game.width + 980 <= window.screen.availWidth) win.moveTo(game.x + game.width + 4, Math.max(0, game.y));
                win.on('loaded', () => build(win.window));
                win.on('close', () => { stop(); win.close(true); }); // its X
                win.on('closed', stop);
            });
        }
        // Editing ends with the window, whichever way it goes: the X, F6, or the window closed by itself. The game gets
        // its keys and mouse back at once.
        function stop() {
            const win = ed.win;
            if (!ed.standalone) {
                Object.assign(ed, { on: false, win: null, doc: null, w: null, drag: null, guides: [], lock: { x: false, y: false } });
                Input.clear();
                TouchInput.clear();
            }
            return win;
        }
        function close() {
            if (ed.standalone) return;
            const win = stop();
            if (win) win.close(true);
        }
        window.addEventListener('beforeunload', () => { if (ed.win) ed.win.close(true); });

        // ---- the pieces ----
        function add(type) {
            const p = Core.makePiece(type, Core.nextId(pieces()), Math.round(Graphics.width / 2 - 60), Math.round(Graphics.height / 2 - 20));
            pieces().push(p);
            ed.sel = p.id;
            touch(true);
            render();
        }
        function duplicate() {
            const s = selected();
            if (!s) return;
            const p = Object.assign(Core.copy(s), { id: Core.nextId(pieces()), name: s.name + ' (copia)', x: s.x + 8, y: s.y + 8 });
            pieces().push(p);
            ed.sel = p.id;
            touch(true);
            render();
        }
        function remove() {
            const s = selected();
            if (!s) return;
            pieces().splice(pieces().indexOf(s), 1);
            ed.sel = null;
            touch(true);
            say('«' + s.name + '» borrada. «Descartar» la recupera mientras no guardes.');
            render();
        }
        function nudge(dx, dy) {
            const s = selected();
            if (!s) return;
            s.x += dx;
            s.y += dy;
            touch(false);
            syncPosition();
        }
        function save() {
            const f = file();
            try {
                if (fs && fs.existsSync(f)) fs.copyFileSync(f, f + '.bak');
                if (fs) fs.writeFileSync(f, JSON.stringify(HUD.data, null, 1) + '\n');
                ed.dirty = false;
                say('Guardado en data/' + DATA_FILE + '.', 'ok');
            } catch (err) { say('No se pudo guardar: ' + err.message, 'err'); }
            renderTop();
        }
        function discard() {
            const f = file();
            try { use(fs && fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : { pieces: [] }); } catch (err) { return say('No se pudo leer data/' + DATA_FILE + ': ' + err.message, 'err'); }
            ed.dirty = false;
            if (!selected()) ed.sel = null;
            say('Vuelve a estar como en el archivo.', 'ok');
            render();
        }

        // ---- the game screen: pick, drag, magnet ----
        // The top piece under the point (a later layer is drawn above).
        function pieceAt(x, y) {
            const h = hud();
            if (!h) return null;
            const s = h.pieces.slice().reverse().find(sp => sp.visible && x >= sp.box.x && x < sp.box.x + sp.box.w && y >= sp.box.y && y < sp.box.y + sp.box.h);
            return s ? s.piece : null;
        }
        function onMouse(e) {
            const x = Graphics.pageToCanvasX(e.pageX), y = Graphics.pageToCanvasY(e.pageY);
            if (e.type === 'mousedown' && e.button === 0) {
                if (x < 0 || y < 0 || x >= Graphics.width || y >= Graphics.height) return;
                const p = pieceAt(x, y);
                select(p ? p.id : null);
                if (p) ed.drag = { sx: x, sy: y, px: p.x, py: p.y };
            } else if (e.type === 'mousemove' && ed.drag) {
                if (!(e.buttons & 1)) return endDrag();
                drag(x, y, e.ctrlKey);
            } else if (e.type === 'mouseup' && ed.drag) endDrag();
        }
        function drag(x, y, free) {
            const p = selected(), sp = p && spriteOf(p);
            if (!p || !sp) return;
            const d = ed.drag, w = sp.box.w, h = sp.box.h;
            let nx = ed.lock.x ? d.px : d.px + x - d.sx, ny = ed.lock.y ? d.py : d.py + y - d.sy;
            ed.guides = [];
            if (ed.magnet && !free && P.magnet > 0) { // screen edges and centre, and the edges and middles of the others
                const others = hud().pieces.filter(s => s !== sp && s.visible).map(s => s.box);
                const sx = Core.snap(nx, w, [0, Graphics.width / 2, Graphics.width].concat(...others.map(b => [b.x, b.x + b.w / 2, b.x + b.w])), P.magnet);
                const sy = Core.snap(ny, h, [0, Graphics.height / 2, Graphics.height].concat(...others.map(b => [b.y, b.y + b.h / 2, b.y + b.h])), P.magnet);
                if (!ed.lock.x) { nx = sx.pos; if (sx.line !== null) ed.guides.push({ x: sx.line }); }
                if (!ed.lock.y) { ny = sy.pos; if (sy.line !== null) ed.guides.push({ y: sy.line }); }
            }
            nx = Math.round(nx);
            ny = Math.round(ny);
            if (nx !== p.x || ny !== p.y) { p.x = nx; p.y = ny; touch(false); syncPosition(); }
        }
        function endDrag() {
            ed.drag = null;
            ed.guides = [];
        }
        // Outlines of the pieces (the chosen one brighter) and the magnet lines.
        function drawMarks(h) {
            if (ed.on && ed.doc && !ed.doc.defaultView) stop(); // its window is gone without saying so: editing ends too
            const g = h.marks;
            g.clear();
            g.visible = ed.on;
            if (!ed.on) return;
            h.pieces.forEach(sp => {
                const mine = sp.piece.id === ed.sel;
                if (!sp.visible || (!mine && !ed.outlines)) return;
                g.lineStyle(mine ? 2 : 1, mine ? 0x74c0fc : 0xffffff, mine ? 1 : 0.35);
                g.drawRect(sp.box.x, sp.box.y, sp.box.w, sp.box.h);
            });
            ed.guides.forEach(l => {
                g.lineStyle(1, 0xff4fd8, 0.9);
                if (l.x !== undefined) { g.moveTo(l.x, 0); g.lineTo(l.x, Graphics.height); } else { g.moveTo(0, l.y); g.lineTo(Graphics.width, l.y); }
            });
        }

        // ---- keys: in the game window and in the editor window ----
        function onKey(e, inField) {
            const k = e.key || '';
            if (e.ctrlKey && k.toLowerCase() === 's') { e.preventDefault(); return save(); }
            if (inField) return;
            if (k === 'z' || k === 'Z') ed.lock.x = true;
            if (k === 'x' || k === 'X') ed.lock.y = true;
            const step = e.shiftKey ? 10 : 1, arrows = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
            if (arrows[k]) { e.preventDefault(); nudge(arrows[k][0], arrows[k][1]); }
            if (k === 'Delete' && P.deleteKey) remove();
            if (k === 'Escape') select(null);
        }
        function onKeyUp(e) {
            const k = e.key || '';
            if (k === 'z' || k === 'Z') ed.lock.x = false;
            if (k === 'x' || k === 'X') ed.lock.y = false;
        }
        const fkey = e => /^F\d+$/.test(e.key || '');
        window.addEventListener('keydown', e => {
            if (e.keyCode === P.key && !e.ctrlKey && !e.altKey) {
                if (ed.standalone) return;
                e.preventDefault(); e.stopPropagation(); return toggle();
            }
            if (!ed.on || fkey(e)) return;
            const inField = /^(INPUT|SELECT|TEXTAREA)$/.test((e.target && e.target.tagName) || '');
            if (ed.standalone && inField) return;
            onKey(e, false);
            if (!inField) e.stopPropagation(); // while editing, the game does not get the keys
        }, true);
        window.addEventListener('keyup', e => {
            if (!ed.on || fkey(e)) return;
            const inField = /^(INPUT|SELECT|TEXTAREA)$/.test((e.target && e.target.tagName) || '');
            if (ed.standalone && inField) return;
            onKeyUp(e);
            if (!inField) e.stopPropagation();
        }, true);
        ['mousedown', 'mousemove', 'mouseup', 'wheel', 'touchstart', 'touchmove', 'touchend', 'dblclick'].forEach(type => window.addEventListener(type, e => {
            if (!ed.on) return;
            if (ed.standalone) {
                const onCanvas = e.target === (typeof Graphics !== 'undefined' && Graphics._canvas);
                if (!onCanvas && !ed.drag) return;
            }
            if (type.indexOf('mouse') === 0) onMouse(e);
            if (!ed.standalone || (typeof Graphics !== 'undefined' && e.target === Graphics._canvas)) e.stopPropagation(); // nor the mouse
        }, true));

        // ---- the editor window ----
        function select(id) {
            ed.sel = id;
            render();
        }
        const FIELD = {
            text: (k, v) => `<input type="text" data-k="${k}" value="${esc(v)}">`,
            template: (k, v) => `<input type="text" class="code" data-k="${k}" data-commit value="${esc(v)}" spellcheck="false">`,
            expr: (k, v) => `<input type="text" class="code" data-k="${k}" data-commit data-expr value="${esc(v)}" spellcheck="false">`,
            num: (k, v) => `<input type="number" data-k="${k}" data-num value="${esc(v)}" step="any">`,
            color: (k, v) => `<input type="color" data-k="${k}" value="${esc(v)}">`,
            select: (k, v, opts) => `<select data-k="${k}"${opts.some(o => typeof o[0] === 'number') ? ' data-num' : ''}>${opts.map(o => `<option value="${esc(o[0])}"${String(o[0]) === String(v) ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`,
            image: (k, v, folder) => {
                let names = [];
                try { names = (fs && path) ? fs.readdirSync(path.join(getBase(), Core.FOLDER, folder)).filter(f => /\.png$/i.test(f)).map(f => f.slice(0, -4)) : []; } catch (err) { names = []; }
                if (v && names.indexOf(v) < 0) names.unshift(v);
                return `<select data-k="${k}"><option value="">(ninguna)</option>${names.map(n => `<option${n === v ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>`
                    + (names.length ? '' : `<small class="muted">Pon imágenes .png en ${esc(Core.FOLDER + folder)}</small>`);
            }
        };
        const row = (label, html, wide) => `<label class="f${wide ? ' wide' : ''}"><span>${esc(label)}</span>${html}</label>`;
        const numId = id => String(id).padStart(4, '0');
        // Each kind of piece with its mark and colour, in the list and on the form.
        const GLYPH = { text: 'Aa', textEx: 'A+', shape: '■', image: '▣', codeImage: '{ }', gauge: '▬', imageGauge: '▰', imageNumbers: '12', face: '☺', icon: '◆' };
        const badge = type => `<span class="badge t-${esc(type)}">${esc(GLYPH[type] || '•')}</span>`;
        const animated = p => Core.ANIM_KEYS.some(([k]) => p.anim[k].speed);

        function formHtml(p) {
            if (!p) {
                return '<div class="empty"><div class="glyph">◈</div><h2>Elige una pieza</h2><p>Haz clic sobre ella en la ventana del juego, o en la lista de la izquierda. Para crear una, usa «+ Nueva pieza».</p>'
                    + '<ul class="tips"><li><kbd>Clic</kbd> y arrastra en el juego para moverla</li><li><kbd>←</kbd><kbd>↑</kbd><kbd>→</kbd><kbd>↓</kbd> la mueven 1 px; con <kbd>Mayús</kbd>, 10</li>'
                    + '<li><kbd>Ctrl</kbd>+<kbd>S</kbd> guarda; «Descartar» vuelve a lo guardado</li></ul></div>';
            }
            const t = Core.TYPES[p.type];
            const general = row('Nombre', FIELD.text('name', p.name)) + row('Tipo', `<input type="text" value="${esc(t.label)}" disabled>`)
                + row('X', FIELD.num('x', p.x)) + row('Y', FIELD.num('y', p.y)) + row('Capa', FIELD.num('layer', p.layer))
                + row('Condición (código; vacío = siempre)', FIELD.expr('condition', p.condition), true);
            const look = t.fields.map(([k, label, kind, opt]) => row(label, FIELD[kind]('props.' + k, p.props[k], opt), kind === 'template' || kind === 'expr')).join('');
            const anim = '<table class="anim"><tr><th></th><th>Velocidad</th><th>Mínimo</th><th>Máximo</th><th>Bucle</th></tr>'
                + Core.ANIM_KEYS.map(([k, label]) => `<tr><td>${esc(label)}</td><td>${FIELD.num('anim.' + k + '.speed', p.anim[k].speed)}</td><td>${FIELD.num('anim.' + k + '.min', p.anim[k].min)}</td>`
                    + `<td>${FIELD.num('anim.' + k + '.max', p.anim[k].max)}</td><td><input type="checkbox" data-k="anim.${k}.loop"${p.anim[k].loop ? ' checked' : ''}></td></tr>`).join('')
                + '</table><p class="muted">Va del mínimo al máximo sumando la velocidad en cada fotograma; con «Bucle» vuelve y repite. Velocidad 0 = quieto en el mínimo.</p>';
            return `<header class="phead wide">${badge(p.type)}<div><h2>${esc(p.name)}</h2><small>${esc(t.label)} · pieza ${esc(numId(p.id))} · capa ${esc(p.layer)}</small></div></header>`
                + `<section class="card"><h3>Dónde y cuándo</h3><div class="grid">${general}</div></section>`
                + `<section class="card"><h3>Aspecto</h3><div class="grid">${look}</div></section>`
                + `<details class="card wide"${animated(p) ? ' open' : ''}><summary><h3>Animación${animated(p) ? '' : ' <small>quieta</small>'}</h3></summary>${anim}</details>`;
        }
        const CONTROLS = [['Clic y arrastrar', 'mueve la pieza que está debajo del ratón, en la ventana del juego'], ['Ctrl', 'mientras arrastras: sin imán'], ['Z', 'mientras arrastras: solo en vertical'],
            ['X', 'mientras arrastras: solo en horizontal'], ['Flechas', 'mueven la pieza elegida 1 px (con Mayús, 10 px)'], ['Supr', 'borra la pieza elegida (parámetro «Supr borra»)'],
            ['Ctrl+S', 'guarda en data/' + DATA_FILE], ['Esc', 'no elige ninguna'], ['F6', 'abre y cierra el editor']];

        function renderTop() {
            if (!ed.doc) return;
            const d = ed.doc;
            d.getElementById('tabs').innerHTML = [['pieces', '◧ Piezas'], ['controls', '⌨ Controles']].map(([k, l]) => `<button data-tab="${k}" class="${ed.tab === k ? 'on' : ''}">${l}</button>`).join('');
            d.getElementById('opts').innerHTML = [['magnet', 'Imán', 'Al arrastrar, se pega a los bordes y centros'], ['outlines', 'Contornos', 'Marca el borde de todas las piezas'], ['showAll', 'Ver todas', 'Muestra también las que ahora no cumplen su condición']]
                .map(([k, l, tip]) => `<label class="opt" title="${tip}"><input type="checkbox" data-opt="${k}"${ed[k] ? ' checked' : ''}><i></i>${l}</label>`).join('');
            d.getElementById('save').textContent = ed.dirty ? 'Guardar ●' : 'Guardar';
            renderStatus();
        }
        function renderStatus() {
            if (!ed.doc) return;
            const errs = HUD.errors.length ? `<span class="err">⚠ ${esc(HUD.errors.join(' · '))}</span> · ` : '';
            ed.doc.getElementById('status').innerHTML = errs + (ed.dirty ? '<span class="dirty">● Sin guardar</span>' : '<span class="muted">Todo guardado</span>')
                + (ed.msg ? ` · <span class="${ed.msg.cls}">${esc(ed.msg.text)}</span>` : '');
        }
        // The list alone, so a name being typed in the form keeps its caret.
        function rowsHtml() {
            const list = pieces().slice().sort((a, b) => a.layer - b.layer || pieces().indexOf(a) - pieces().indexOf(b)).reverse();
            return list.map(p => `<div class="row${p.id === ed.sel ? ' on' : ''}" data-pick="${p.id}">${badge(p.type)}<span class="nm">${esc(p.name)}<small>${esc(Core.TYPES[p.type].label)} · capa ${p.layer}</small></span><span class="n">${numId(p.id)}</span></div>`).join('')
                || '<p class="muted pad">Todavía no hay piezas: crea la primera con «+ Nueva pieza».</p>';
        }
        function renderList() {
            const rows = ed.doc && ed.doc.querySelector('.rows');
            if (rows) { const top = rows.scrollTop; rows.innerHTML = rowsHtml(); rows.scrollTop = top; }
        }
        function render() {
            if (!ed.doc) return;
            renderTop();
            const view = ed.doc.getElementById('view');
            if (ed.tab === 'controls') {
                view.className = 'controls';
                view.innerHTML = '<section class="card"><h3>Teclas y ratón</h3><table class="keys">' + CONTROLS.map(([k, t]) => `<tr><th>${k.split('+').map(x => `<kbd>${esc(x)}</kbd>`).join('+')}</th><td>${esc(t)}</td></tr>`).join('') + '</table></section>'
                    + `<section class="card"><h3>Imágenes y guardado</h3><p>Las imágenes van en ${esc(Core.FOLDER)}pictures, numbers, gauge_images y gauge_backs. Los cambios se ven al momento en el juego; «Guardar» los deja en data/${DATA_FILE}.</p></section>`;
                return;
            }
            view.className = 'pieces';
            view.innerHTML = `<section class="list"><header><b>Piezas</b><span class="count">${pieces().length}</span><small class="muted">arriba, las que se dibujan encima</small></header><div class="rows">` + rowsHtml()
                + `</div><footer><select id="newtype" class="new"><option value="">+ Nueva pieza…</option>${Object.keys(Core.TYPES).map(k => `<option value="${k}">${esc(Core.TYPES[k].label)}</option>`).join('')}</select>`
                + `<button data-act="duplicate"${selected() ? '' : ' disabled'}>Duplicar</button><button data-act="up"${selected() ? '' : ' disabled'} title="Una capa más arriba">▲</button>`
                + `<button data-act="down"${selected() ? '' : ' disabled'} title="Una capa más abajo">▼</button><button data-act="remove"${selected() ? '' : ' disabled'}>Borrar</button></footer></section>`
                + `<section class="form" id="form">${formHtml(selected())}</section>`;
        }
        // Keeps the fields of X and Y in step with a drag or the arrows, without redrawing the form.
        function syncPosition() {
            const p = selected();
            if (!ed.doc || !p) return;
            ['x', 'y'].forEach(k => { const el = ed.doc.querySelector(`#form [data-k="${k}"]`); if (el && ed.doc.activeElement !== el) el.value = p[k]; });
        }
        function setPath(o, keyPath, value) {
            const parts = keyPath.split('.');
            while (parts.length > 1) o = o[parts.shift()];
            o[parts[0]] = value;
        }
        function onField(e) {
            const el = e.target, k = el.dataset.k, p = selected();
            if (!k || !p) return;
            if (e.type === 'input' && el.dataset.commit !== undefined) return; // code is applied when it is finished, not half-typed
            let v = el.type === 'checkbox' ? el.checked : el.value;
            if (el.dataset.num !== undefined) { v = Number(v); if (!isFinite(v)) return; }
            if (el.dataset.expr !== undefined && v !== '') { try { new Function('return (' + v + ');'); } catch (err) { return say('El código tiene un error: ' + err.message, 'err'); } }
            setPath(p, k, v);
            touch(k === 'layer');
            if (k === 'name' || k === 'layer') renderList();
            else say('');
        }
        function onClick(e) {
            const el = e.target.closest('[data-tab],[data-pick],[data-act]');
            if (!el || el.disabled) return;
            if (el.dataset.tab) { ed.tab = el.dataset.tab; return render(); }
            if (el.dataset.pick) return select(Number(el.dataset.pick));
            const s = selected();
            ({
                save, discard, duplicate, remove,
                up: () => { s.layer++; touch(true); render(); },
                down: () => { s.layer--; touch(true); render(); }
            })[el.dataset.act]();
        }

        function build(w) {
            ed.w = w;
            ed.doc = w.document;
            if (w !== window) w.addEventListener('unload', () => { if (ed.w === w) stop(); });
            const d = ed.doc, style = d.createElement('style');
            style.textContent = CSS;
            d.head.appendChild(style);
            if (ed.standalone) {
                d.body.innerHTML = `<div id="app" class="standalone"><header id="top"><div class="brand"><i></i><b>PERPLO</b><span>Editor de HUD</span></div><span id="tabs" class="seg"></span><span class="grow"></span><span id="opts" class="opts"></span>`
                    + `<button data-act="discard" class="ghost" title="Vuelve a como está en el archivo">Descartar</button><button data-act="save" id="save" class="primary" title="Ctrl+S">Guardar</button></header>`
                    + `<div id="workspace"><section id="stage-pane"><header class="pane-header"><span class="title">Vista previa de la HUD</span><span class="muted">Arrastra piezas con el ratón · Flechas mueven 1 px</span></header><div id="canvas-container"></div></section>`
                    + `<main id="view"></main></div>`
                    + `<footer id="status"></footer></div>`;
                const container = d.getElementById('canvas-container');
                if (container && Graphics._canvas) container.appendChild(Graphics._canvas);
            } else {
                d.body.innerHTML = `<div id="app"><header id="top"><div class="brand"><i></i><b>PERPLO</b><span>Editor de HUD</span></div><span id="tabs" class="seg"></span><span class="grow"></span><span id="opts" class="opts"></span>`
                    + `<button data-act="discard" class="ghost" title="Vuelve a como está en el archivo">Descartar</button><button data-act="save" id="save" class="primary" title="Ctrl+S">Guardar</button></header>`
                    + `<main id="view"></main><footer id="status"></footer></div>`;
            }
            d.addEventListener('click', onClick);
            d.addEventListener('input', onField);
            d.addEventListener('change', e => {
                if (e.target.id === 'newtype') { const t = e.target.value; e.target.value = ''; if (t) add(t); return; }
                if (e.target.dataset.opt) { ed[e.target.dataset.opt] = e.target.checked; return; }
                onField(e);
            });
            if (w !== window) {
                d.addEventListener('keydown', e => {
                    if (e.keyCode === P.key) { e.preventDefault(); return close(); }
                    onKey(e, /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName));
                });
                d.addEventListener('keyup', onKeyUp);
            }
            render();
        }

        function standalone() {
            ed.standalone = true;
            ed.on = true;
            window.PERPLO_HUD_STANDALONE = true;

            window.makeVideoPlayableInline = window.makeVideoPlayableInline || function () {};
            if (typeof Graphics !== 'undefined') {
                Graphics._createFPSMeter = function () {};
                Graphics._createVideo = function () {};
                Graphics._updateVideo = function () {}; // (no video: resizing PERPLO F7's window must not reach for one)
                Graphics._createModeBox = function () {};
                Graphics._isVideoVisible = function () { return false; };
            }

            DataManager.loadDatabase();
            const ready = () => {
                if (!DataManager.isDatabaseLoaded()) return setTimeout(ready, 40);
                DataManager.createGameObjects();
                $gameParty.setupStartingMembers();
                $gamePlayer.refresh();
                const startMapId = ($dataSystem && $dataSystem.startMapId) || 1;
                window.$dataMap = null;
                DataManager.loadMapData(startMapId);
                const mapReady = () => {
                    if (!window.$dataMap || !window.$dataMap.data || !window.$dataMap.data.length) return setTimeout(mapReady, 40);
                    try { $gameMap.setup(startMapId); } catch (err) { if ($dataMap) $gameMap._tilesetId = $dataMap.tilesetId; }
                    document.title = 'PERPLO · Editor de HUD · ' + (($dataSystem && $dataSystem.gameTitle) || '');

                    const gw = ($dataSystem && $dataSystem.screenWidth) || 816;
                    const gh = ($dataSystem && $dataSystem.screenHeight) || 624;
                    Graphics.initialize(gw, gh, 'auto');
                    Graphics._videoUnlocked = true; // (no video here: MV's first touch would play the one it does not have)
                    Graphics.boxWidth = gw;
                    Graphics.boxHeight = gh;
                    if (Graphics._upperCanvas) Graphics._upperCanvas.style.display = 'none';

                    Graphics.pageToCanvasX = function (pageX) {
                        if (!this._canvas) return 0;
                        const rect = this._canvas.getBoundingClientRect();
                        return Math.round((pageX - (rect.left + (window.pageXOffset || window.scrollX || 0))) * (this._width / rect.width));
                    };
                    Graphics.pageToCanvasY = function (pageY) {
                        if (!this._canvas) return 0;
                        const rect = this._canvas.getBoundingClientRect();
                        return Math.round((pageY - (rect.top + (window.pageYOffset || window.scrollY || 0))) * (this._height / rect.height));
                    };

                    build(window);

                    const scene = new Scene_Map();
                    SceneManager._scene = scene;
                    try {
                        scene.createSpriteset();
                    } catch (err) {
                        console.warn('PERPLO HUD standalone · createSpriteset', err);
                    }
                    if (!scene._perploHud) {
                        scene._perploHud = new Sprite_PerploHud();
                        scene.addChild(scene._perploHud);
                    }

                    // (in a frame of PERPLO F7 that another section hides, nothing is drawn: no work while it is not seen)
                    const hidden = () => { try { return !!(window.frameElement && window.frameElement.offsetParent === null); } catch (e) { return false; } };
                    function loop() {
                        requestAnimationFrame(loop);
                        if (hidden()) return;
                        if (scene._spriteset && scene._spriteset.update) {
                            try { scene._spriteset.update(); } catch (e) {}
                        }
                        if (scene._perploHud) {
                            scene._perploHud.update();
                        }
                        Graphics.render(scene);
                    }
                    requestAnimationFrame(loop);

                    if (window.top === window && typeof nw !== 'undefined') {
                        nw.Window.get().on('close', function () {
                            if (!ed.dirty || window.confirm('Hay cambios sin guardar en la HUD. ¿Cerrar sin guardarlos?')) {
                                this.close(true);
                            }
                        });
                    }
                };
                mapReady();
            };
            ready();
        }

        const CSS = `
:root{--bg:#0c0f1d;--bg2:#11152a;--card:#1b2140;--raised:#242b50;--line:#2a3160;--line2:#39427a;--text:#e8eaf6;--muted:#9aa0c4;--dim:#6f76a0;--gold:#e9c349;--yellow:#fcc419}
*{box-sizing:border-box}html,body{margin:0;height:100%;background:var(--bg);color:var(--text);font:13.5px/1.45 "Segoe UI",system-ui,sans-serif}
::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#2f3766;border-radius:8px;border:2px solid transparent;background-clip:padding-box}::-webkit-scrollbar-thumb:hover{background:#46508f;background-clip:padding-box}
#app{display:grid;grid-template-rows:auto 1fr auto;height:100%}
#app.standalone{display:grid;grid-template-rows:auto 1fr auto;height:100%;overflow:hidden}
#app.standalone #workspace{display:grid;grid-template-columns:minmax(340px,1fr) minmax(440px,620px);min-height:0;height:100%;overflow:hidden}
#stage-pane{display:flex;flex-direction:column;min-height:0;min-width:0;background:#080a14;border-right:1px solid var(--line)}
.pane-header{display:flex;align-items:center;justify-content:space-between;padding:8px 14px;background:#0e1224;border-bottom:1px solid var(--line);font-size:11.5px}
.pane-header .title{color:var(--gold);font-weight:600;letter-spacing:.05em;text-transform:uppercase}
#canvas-container{flex:1;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:12px;background:radial-gradient(circle at center,#11152a 0%,#060810 100%)}
#canvas-container canvas{position:relative!important;left:auto!important;top:auto!important;margin:0!important;max-width:100%;max-height:100%;object-fit:contain;box-shadow:0 4px 24px rgba(0,0,0,0.7);border:1px solid var(--line);border-radius:4px;cursor:crosshair}
#app.standalone #view.pieces{grid-template-columns:220px 1fr}
#top{display:flex;gap:10px;align-items:center;padding:9px 14px;background:linear-gradient(180deg,#1b2145,#131832);border-bottom:1px solid var(--line);box-shadow:0 2px 14px rgba(0,0,0,.45);z-index:2}
.brand{display:flex;align-items:center;gap:8px;margin-right:6px}.brand i{width:12px;height:12px;background:var(--gold);transform:rotate(45deg);box-shadow:0 0 10px rgba(233,195,73,.55)}
.brand b{color:var(--gold);letter-spacing:.14em;font-size:13px}.brand span{color:var(--muted);font-size:12px}
.grow{flex:1}.seg{display:inline-flex;gap:3px;padding:3px;background:#0e1226;border:1px solid var(--line);border-radius:10px}
button,select.new{font:inherit;color:var(--text);background:var(--raised);border:1px solid var(--line2);border-radius:8px;padding:6px 12px;cursor:pointer;transition:background .12s,border-color .12s,transform .12s}
button:hover:not(:disabled){background:#2e3664;border-color:#56619e;transform:translateY(-1px)}button:disabled{opacity:.35;cursor:default}
.seg button{background:transparent;border-color:transparent;color:var(--muted);font-weight:600}.seg button.on{background:rgba(233,195,73,.14);border-color:rgba(233,195,73,.5);color:var(--gold)}
button.primary{background:linear-gradient(180deg,#f4d472,#d2a92b);border-color:#f7dc85;color:#1c1500;font-weight:700;box-shadow:0 2px 10px rgba(233,195,73,.25)}button.primary:hover:not(:disabled){background:linear-gradient(180deg,#f8dc85,#ddb536)}
button.ghost{background:transparent;color:var(--muted)}
.opts{display:flex;gap:6px}.opt{display:flex;align-items:center;gap:7px;padding:5px 11px;border:1px solid var(--line);border-radius:20px;color:var(--muted);cursor:pointer;background:#0f1328;user-select:none}
.opt input{display:none}.opt i{width:26px;height:14px;border-radius:8px;background:#2a3160;position:relative;transition:background .15s}.opt i::after{content:'';position:absolute;left:2px;top:2px;width:10px;height:10px;border-radius:50%;background:#8b92bd;transition:left .15s,background .15s}
.opt input:checked+i{background:rgba(233,195,73,.45)}.opt input:checked+i::after{left:14px;background:var(--gold)}.opt:has(input:checked){color:var(--text);border-color:rgba(233,195,73,.4)}
#view.pieces{display:grid;grid-template-columns:290px 1fr;min-height:0}
.list{display:grid;grid-template-rows:auto 1fr auto;min-height:0;background:var(--bg2);border-right:1px solid var(--line)}
.list header{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:12px 14px 10px;border-bottom:1px solid var(--line)}.list header b{font-size:14px}
.count{background:var(--raised);border:1px solid var(--line2);border-radius:10px;padding:0 8px;font-size:11px;color:var(--muted)}.list header small{flex:1 1 100%;font-size:11px}
.rows{overflow:auto;padding:6px}.row{display:grid;grid-template-columns:34px 1fr auto;gap:10px;align-items:center;padding:6px 8px;margin-bottom:3px;border-radius:9px;cursor:pointer;border:1px solid transparent}
.row:hover{background:#1a2042;border-color:var(--line)}.row.on{background:linear-gradient(90deg,rgba(233,195,73,.16),rgba(233,195,73,.04));border-color:rgba(233,195,73,.45);box-shadow:inset 3px 0 0 var(--gold)}
.row .nm{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.row small{display:block;color:var(--dim);font-size:11px}.row .n{color:var(--dim);font:11px Consolas,monospace}
.badge{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:8px;font-weight:700;font-size:12px;color:#fff;background:#3a4478;box-shadow:inset 0 -2px 0 rgba(0,0,0,.25)}
.t-text,.t-textEx{background:#3b5bdb}.t-shape{background:#495078}.t-image,.t-codeImage{background:#7048e8}.t-gauge,.t-imageGauge{background:#2b8a3e}.t-imageNumbers{background:#0c8599}.t-face{background:#c2255c}.t-icon{background:#b08407}
.list footer{display:flex;flex-wrap:wrap;gap:6px;padding:10px;border-top:1px solid var(--line)}.list footer select{flex:1 1 100%;border-style:dashed;border-color:rgba(233,195,73,.55);color:var(--gold);background:rgba(233,195,73,.07);font-weight:600}
.form{overflow-y:auto;overflow-x:hidden;padding:16px 18px 24px;display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:14px;align-content:start;align-items:start}
.wide{grid-column:1/-1}.phead{display:flex;align-items:center;gap:12px;padding:4px 2px 2px}.phead .badge{width:44px;height:44px;font-size:15px;border-radius:11px}.phead h2{margin:0;font-size:19px}.phead small{color:var(--muted)}
.card{margin:0;min-width:0;background:linear-gradient(180deg,var(--card),#181d39);border:1px solid var(--line);border-radius:12px;padding:12px 14px 14px;box-shadow:0 4px 16px rgba(0,0,0,.28)}.card p{margin:0;color:var(--muted)}
.card h3{margin:0 0 12px;display:flex;align-items:center;gap:8px;font-size:11.5px;letter-spacing:.09em;text-transform:uppercase;color:var(--gold)}.card h3::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,var(--line2),transparent)}
.card h3 small{text-transform:none;letter-spacing:0;color:var(--dim);font-weight:400}
details.card>summary{list-style:none;cursor:pointer}details.card>summary::-webkit-details-marker{display:none}details.card>summary h3::before{content:'▸';color:var(--gold);transition:transform .15s}details.card[open]>summary h3::before{transform:rotate(90deg)}details.card:not([open]) h3{margin:0}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px}.f{display:flex;flex-direction:column;gap:4px;min-width:0}.f span{font-size:10.5px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--dim)}
input,select{background:#0e1227;color:var(--text);border:1px solid var(--line2);border-radius:8px;padding:6px 9px;font:inherit;min-width:0;transition:border-color .12s,box-shadow .12s}option{background:#141933;color:var(--text)}
input:focus,select:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(233,195,73,.18)}input:disabled{opacity:.55}input[type=color]{padding:2px 3px;height:32px}input.code{font-family:Consolas,monospace;color:#b7c4ff}
table.anim{width:100%;border-collapse:separate;border-spacing:0 4px}table.anim th{padding:2px 6px;text-align:left;font-size:10.5px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--dim)}
table.anim td{padding:0 6px;color:var(--muted)}table.anim input[type=number]{width:100%;max-width:100px}
.empty{max-width:520px;margin:48px auto;text-align:center;padding:30px 34px;background:linear-gradient(180deg,var(--card),#171c37);border:1px solid var(--line);border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.35);grid-column:1/-1}
.empty .glyph{font-size:44px;color:var(--gold);text-shadow:0 0 18px rgba(233,195,73,.45)}.empty h2{margin:6px 0 8px;font-size:20px}.empty p{color:var(--muted)}
.tips{list-style:none;padding:0;margin:16px 0 0;text-align:left;display:grid;gap:8px}.tips li{border:1px solid var(--line);border-radius:9px;padding:8px 12px;color:var(--muted)}
kbd{display:inline-block;min-width:22px;padding:1px 7px;margin:0 1px;border:1px solid #56619e;border-bottom-width:3px;border-radius:6px;background:#232a52;color:var(--text);font:600 11.5px "Segoe UI",sans-serif;text-align:center}
#view.controls{padding:18px 22px;overflow:auto;display:grid;gap:14px;align-content:start;max-width:820px}table.keys{border-collapse:separate;border-spacing:0 6px}table.keys th{text-align:left;padding:0 16px 0 0;white-space:nowrap;font-weight:400}table.keys td{color:var(--muted)}
#status{padding:7px 14px;border-top:1px solid var(--line);background:#0e1226;color:var(--muted);font-size:12.5px}.muted{color:var(--muted)}.pad{padding:10px}.ok{color:#69db7c}.err{color:#ff8787}.dirty{color:var(--yellow)}small.muted{display:block}`;

        return { isOn: () => ed.on, showsAll: () => ed.on && ed.showAll, drawMarks, toggle, select, save, discard, standalone, inspect: () => ed };
    })();

    PERPLO.HUD.standalone = Editor.standalone;
    PERPLO.HUD.dirty = () => Editor.inspect().dirty;
    PERPLO.HUD.save = () => Editor.save();
    PERPLO.HUD.discard = () => Editor.discard();
})();
