//=============================================================================
// PERPLO_MESSAGE_CORE.js
//=============================================================================

/*:
 * @plugindesc v1.1.0 - Mensajes de la suite PERPLO: la ventana, la caja
 * de nombre, códigos de texto, avance rápido, ajuste de línea y skins.
 * @author PERPLO™
 *
 * @param GrupoVentana
 * @text ════════ VENTANA DE MENSAJE ════════
 * @desc Tamaño de la ventana de mensajes.
 * @default
 *
 * @param Default Rows
 * @parent GrupoVentana
 * @text Filas
 * @type number
 * @min 1
 * @desc Líneas de la ventana de mensaje. Con más de 4, los «Mostrar texto» seguidos con la misma cara se juntan.
 * @default 4
 *
 * @param Default Width
 * @parent GrupoVentana
 * @text Ancho (fórmula)
 * @desc Ancho de la ventana en píxeles.
 * @default Graphics.boxWidth
 *
 * @param Face Indent
 * @parent GrupoVentana
 * @text Sangría con cara (fórmula)
 * @desc Dónde empieza el texto si el mensaje lleva cara.
 * @default Window_Base._faceWidth + 24
 *
 * @param GrupoAvance
 * @text ════════ AVANCE Y AJUSTE ════════
 * @desc Avance rápido y ajuste de línea.
 * @default
 *
 * @param Fast Forward Key
 * @parent GrupoAvance
 * @text Tecla de avance rápido
 * @desc Mientras se mantiene, el texto sale entero y las páginas pasan solas (nombre de tecla de MV).
 * @default pagedown
 *
 * @param Enable Fast Forward
 * @parent GrupoAvance
 * @text Avance rápido activo
 * @type boolean
 * @on Sí
 * @off No
 * @desc Comandos de plugin: EnableFastForward / DisableFastForward.
 * @default true
 *
 * @param Word Wrapping
 * @parent GrupoAvance
 * @text Ajuste de línea
 * @type boolean
 * @on Sí
 * @off No
 * @desc Todos los mensajes ajustan las palabras a la ventana (si no, solo los que llevan <WordWrap>). EnableWordWrap / DisableWordWrap.
 * @default false
 *
 * @param Description Wrap
 * @parent GrupoAvance
 * @text Ajuste en descripciones
 * @type boolean
 * @on Sí
 * @off No
 * @desc Las descripciones de objetos y habilidades también se ajustan.
 * @default false
 *
 * @param Word Wrap Space
 * @parent GrupoAvance
 * @text Espacio al juntar líneas
 * @type boolean
 * @on Sí
 * @off No
 * @desc Con ajuste, los saltos de línea del editor se cambian por un espacio (No: se juntan sin él).
 * @default false
 *
 * @param Tight Wrap
 * @parent GrupoAvance
 * @text Ajuste junto a la cara
 * @type boolean
 * @on Sí
 * @off No
 * @desc Con cara, el ajuste cuenta solo el ancho que queda al lado.
 * @default false
 *
 * @param GrupoFuente
 * @text ════════ FUENTE ════════
 * @desc La letra de los mensajes.
 * @default
 *
 * @param Font Name
 * @parent GrupoFuente
 * @text Fuente
 * @desc Fuente de los mensajes.
 * @default GameFont
 *
 * @param Font Name CH
 * @parent GrupoFuente
 * @text Fuente (chino)
 * @desc Fuente si el juego está en chino.
 * @default SimHei, Heiti TC, sans-serif
 *
 * @param Font Name KR
 * @parent GrupoFuente
 * @text Fuente (coreano)
 * @desc Fuente si el juego está en coreano.
 * @default Dotum, AppleGothic, sans-serif
 *
 * @param Font Size
 * @parent GrupoFuente
 * @text Tamaño
 * @type number
 * @min 1
 * @desc Tamaño de la letra de los mensajes.
 * @default 28
 *
 * @param Font Size Change
 * @parent GrupoFuente
 * @text Paso de \{ y \}
 * @type number
 * @min 1
 * @desc Cuánto agrandan o achican \{ y \}.
 * @default 12
 *
 * @param Font Changed Max
 * @parent GrupoFuente
 * @text Tamaño máximo
 * @type number
 * @min 1
 * @desc Hasta dónde agranda \{.
 * @default 96
 *
 * @param Font Changed Min
 * @parent GrupoFuente
 * @text Tamaño mínimo
 * @type number
 * @min 1
 * @desc Hasta dónde achica \}.
 * @default 12
 *
 * @param Font Outline
 * @parent GrupoFuente
 * @text Contorno
 * @type number
 * @min 0
 * @desc Grosor del contorno de las letras.
 * @default 4
 *
 * @param Maintain Font
 * @parent GrupoFuente
 * @text Mantener fuente
 * @type boolean
 * @on Sí
 * @off No
 * @desc \FN y \FS siguen en los mensajes siguientes.
 * @default false
 *
 * @param GrupoNombre
 * @text ════════ CAJA DE NOMBRE ════════
 * @desc \N<nombre> (izquierda), \N2<…>, \NC<…> (centro), \N4<…>, \NR<…> (derecha).
 * @default
 *
 * @param Name Box Buffer X
 * @parent GrupoNombre
 * @text Desplazamiento X
 * @type number
 * @min -9999
 * @desc Cuánto se separa la caja del borde del mensaje.
 * @default -28
 *
 * @param Name Box Buffer Y
 * @parent GrupoNombre
 * @text Desplazamiento Y
 * @type number
 * @min -9999
 * @desc Cuánto se monta la caja sobre el mensaje.
 * @default 0
 *
 * @param Name Box Padding
 * @parent GrupoNombre
 * @text Relleno (fórmula)
 * @desc Espacio de más a los lados del nombre.
 * @default this.standardPadding() * 4
 *
 * @param Name Box Color
 * @parent GrupoNombre
 * @text Color
 * @type number
 * @min 0
 * @max 31
 * @desc Color del texto de la caja.
 * @default 0
 *
 * @param Name Box Clear
 * @parent GrupoNombre
 * @text Sin fondo
 * @type boolean
 * @on Sí
 * @off No
 * @desc La caja sin fondo, solo el nombre.
 * @default false
 *
 * @param Name Box Added Text
 * @parent GrupoNombre
 * @text Texto delante
 * @desc Lo que se pone delante del nombre (por ejemplo un color).
 * @default \c[6]
 *
 * @param Name Box Auto Close
 * @parent GrupoNombre
 * @text Cerrar al cambiar de hablante
 * @type boolean
 * @on Sí
 * @off No
 * @desc Si el texto siguiente es de otro nombre, el mensaje se cierra y vuelve a abrir.
 * @default false
 *
 * @param GrupoSkin
 * @text ════════ SKINS ════════
 * @desc La skin de la ventana (img/system/). Comandos: CustomDialog setSkin / resetSkin / setTempSkin / setActorSkin / clearActorSkin.
 * @default
 *
 * @param Default Skin
 * @parent GrupoSkin
 * @text Skin por defecto
 * @type file
 * @dir img/system/
 * @require 1
 * @desc La skin de los mensajes si no se elige otra.
 * @default Window
 *
 * @param Apply To Choice
 * @parent GrupoSkin
 * @text También en las opciones
 * @type boolean
 * @on Sí
 * @off No
 * @desc La ventana de opciones lleva la misma skin.
 * @default true
 *
 * @param Apply To Gold
 * @parent GrupoSkin
 * @text También en el oro
 * @type boolean
 * @on Sí
 * @off No
 * @desc La ventana del oro lleva la misma skin.
 * @default false
 *
 * @param Transition Duration
 * @parent GrupoSkin
 * @text Fundido al cambiar de skin
 * @type number
 * @min 0
 * @max 60
 * @desc Fotogramas en que aparece el texto al cambiar de skin (0: sin fundido).
 * @default 0
 *
 * @help
 * =============================================================================
 * PERPLO_MESSAGE_CORE
 * =============================================================================
 * Sustituye a YEP_MessageCore y a PERPLO_DialogWindow (mismos parámetros,
 * comandos y datos guardados). Necesita PERPLO_CORE, que va antes.
 *
 * Códigos de texto (además de los de MV):
 *   \N<nombre>  caja de nombre a la izquierda; \N2<> \NC<> \N4<> \NR<>
 *   \FB negrita  \FI cursiva  \FR vuelve a la letra normal
 *   \FS[n] tamaño  \FN<fuente>  \OC[n] color de contorno  \OW[n] contorno
 *   \PX[n] \PY[n] posición del texto  \{ \} más grande / más pequeña
 *   \AF[n] cara del actor n  \PF[n] cara del miembro n del grupo
 *   \AC[n] \AN[n] clase y mote del actor n; \PC[n] \PN[n] del miembro n
 *   \NC[n] \NI[n] \NW[n] \NA[n] \NE[n] \NS[n] \NT[n] nombre de clase, objeto,
 *     arma, armadura, enemigo, habilidad, estado; \II \IW \IA \IS \IT con icono
 *   <WordWrap> ajusta este texto; <BR> salto de línea al ajustar
 *
 * Comandos de plugin: MessageRows n, MessageWidth n, EnableWordWrap,
 * DisableWordWrap, EnableFastForward, DisableFastForward, CustomDialog …
 * Etiqueta de evento: <dialogSkin: archivo> (cuando ese evento se ejecuta).
 */

// ---- core/settings.js
// The message settings (rows, dimensions, fonts, name box, word wrapping and fast forward) as a data file:
// data/perplo/message.json, written by PERPLO F7 > EXTENDED MAP > Mensajes and read by msg/message.
// Not in the Plugin Manager: RPG Maker rewrites js/plugins.js when it saves, and would undo what F7 wrote.
// Pure contract (no MV, no files): PERPLO F7 compiles this same file in, so the editor and the game agree.
PERPLO.Core.define('core/settings', [], function () {
    const FILE = 'data/perplo/message.json';
    const VERSION = 1;

    const DEFAULTS = () => ({
        version: VERSION,
        rows: 4,
        width: 'Graphics.boxWidth',
        faceIndent: 'Window_Base._faceWidth + 24',
        fastForwardKey: 'pagedown',
        enableFastForward: true,
        wordWrapping: false,
        descriptionWrap: false,
        wordWrapSpace: false,
        tightWrap: false,
        fontName: 'GameFont',
        fontNameCH: 'SimHei, Heiti TC, sans-serif',
        fontNameKR: 'Dotum, AppleGothic, sans-serif',
        fontSize: 28,
        fontSizeChange: 12,
        fontSizeMax: 96,
        fontSizeMin: 12,
        fontOutline: 4,
        maintainFont: false,
        nameBoxBufferX: -28,
        nameBoxBufferY: 0,
        nameBoxPadding: 'this.standardPadding() * 4',
        nameBoxColor: 0,
        nameBoxClear: false,
        nameBoxAddedText: '\\c[6]',
        nameBoxAutoClose: false
    });

    const str = (v, def) => (typeof v === 'string' && v.trim() !== '' ? v : (typeof v === 'number' && Number.isFinite(v) ? String(v) : def));
    const num = (v, def, min = -Infinity, max = Infinity) => {
        const n = Number(v);
        return Number.isFinite(n) && String(v).trim() !== '' ? Math.min(max, Math.max(min, n)) : def;
    };
    const bool = (v, def) => (v === undefined ? def : v === true || String(v).trim() === 'true');

    // Sanitizes any read object, falling back to defaults for missing or invalid keys
    function normalize(raw) {
        const r = raw && typeof raw === 'object' ? raw : {};
        const d = DEFAULTS();
        const w = r.window || {};
        const a = r.advance || {};
        const f = r.font || {};
        const nb = r.nameBox || {};

        return {
            version: VERSION,
            rows: num(r.rows !== undefined ? r.rows : w.rows, d.rows, 1, 30) | 0,
            width: str(r.width !== undefined ? r.width : w.width, d.width).trim(),
            faceIndent: str(r.faceIndent !== undefined ? r.faceIndent : w.faceIndent, d.faceIndent).trim(),
            fastForwardKey: str(r.fastForwardKey !== undefined ? r.fastForwardKey : a.fastForwardKey, d.fastForwardKey).trim(),
            enableFastForward: bool(r.enableFastForward !== undefined ? r.enableFastForward : a.enableFastForward, d.enableFastForward),
            wordWrapping: bool(r.wordWrapping !== undefined ? r.wordWrapping : a.wordWrapping, d.wordWrapping),
            descriptionWrap: bool(r.descriptionWrap !== undefined ? r.descriptionWrap : a.descriptionWrap, d.descriptionWrap),
            wordWrapSpace: bool(r.wordWrapSpace !== undefined ? r.wordWrapSpace : a.wordWrapSpace, d.wordWrapSpace),
            tightWrap: bool(r.tightWrap !== undefined ? r.tightWrap : a.tightWrap, d.tightWrap),
            fontName: str(r.fontName !== undefined ? r.fontName : f.name, d.fontName).trim(),
            fontNameCH: str(r.fontNameCH !== undefined ? r.fontNameCH : f.nameCH, d.fontNameCH).trim(),
            fontNameKR: str(r.fontNameKR !== undefined ? r.fontNameKR : f.nameKR, d.fontNameKR).trim(),
            fontSize: num(r.fontSize !== undefined ? r.fontSize : f.size, d.fontSize, 8, 144) | 0,
            fontSizeChange: num(r.fontSizeChange !== undefined ? r.fontSizeChange : f.sizeChange, d.fontSizeChange, 1, 48) | 0,
            fontSizeMax: num(r.fontSizeMax !== undefined ? r.fontSizeMax : f.sizeMax, d.fontSizeMax, 16, 200) | 0,
            fontSizeMin: num(r.fontSizeMin !== undefined ? r.fontSizeMin : f.sizeMin, d.fontSizeMin, 4, 72) | 0,
            fontOutline: num(r.fontOutline !== undefined ? r.fontOutline : f.outline, d.fontOutline, 0, 32) | 0,
            maintainFont: bool(r.maintainFont !== undefined ? r.maintainFont : f.maintainFont, d.maintainFont),
            nameBoxBufferX: num(r.nameBoxBufferX !== undefined ? r.nameBoxBufferX : nb.bufferX, d.nameBoxBufferX, -9999, 9999) | 0,
            nameBoxBufferY: num(r.nameBoxBufferY !== undefined ? r.nameBoxBufferY : nb.bufferY, d.nameBoxBufferY, -9999, 9999) | 0,
            nameBoxPadding: str(r.nameBoxPadding !== undefined ? r.nameBoxPadding : nb.padding, d.nameBoxPadding).trim(),
            nameBoxColor: num(r.nameBoxColor !== undefined ? r.nameBoxColor : nb.color, d.nameBoxColor, 0, 31) | 0,
            nameBoxClear: bool(r.nameBoxClear !== undefined ? r.nameBoxClear : nb.clear, d.nameBoxClear),
            nameBoxAddedText: str(r.nameBoxAddedText !== undefined ? r.nameBoxAddedText : nb.addedText, d.nameBoxAddedText),
            nameBoxAutoClose: bool(r.nameBoxAutoClose !== undefined ? r.nameBoxAutoClose : nb.autoClose, d.nameBoxAutoClose)
        };
    }

    // Converts PluginManager parameters into the normalized settings object
    function fromParams(p) {
        const raw = p && typeof p === 'object' ? p : {};
        const has = k => raw[k] !== undefined && String(raw[k]).trim() !== '';
        const d = DEFAULTS();
        return normalize({
            rows: has('Default Rows') ? raw['Default Rows'] : d.rows,
            width: has('Default Width') ? raw['Default Width'] : d.width,
            faceIndent: has('Face Indent') ? raw['Face Indent'] : d.faceIndent,
            fastForwardKey: has('Fast Forward Key') ? raw['Fast Forward Key'] : d.fastForwardKey,
            enableFastForward: has('Enable Fast Forward') ? raw['Enable Fast Forward'] : d.enableFastForward,
            wordWrapping: has('Word Wrapping') ? raw['Word Wrapping'] : d.wordWrapping,
            descriptionWrap: has('Description Wrap') ? raw['Description Wrap'] : d.descriptionWrap,
            wordWrapSpace: has('Word Wrap Space') ? raw['Word Wrap Space'] : d.wordWrapSpace,
            tightWrap: has('Tight Wrap') ? raw['Tight Wrap'] : d.tightWrap,
            fontName: has('Font Name') ? raw['Font Name'] : d.fontName,
            fontNameCH: has('Font Name CH') ? raw['Font Name CH'] : d.fontNameCH,
            fontNameKR: has('Font Name KR') ? raw['Font Name KR'] : d.fontNameKR,
            fontSize: has('Font Size') ? raw['Font Size'] : d.fontSize,
            fontSizeChange: has('Font Size Change') ? raw['Font Size Change'] : d.fontSizeChange,
            fontSizeMax: has('Font Changed Max') ? raw['Font Changed Max'] : d.fontSizeMax,
            fontSizeMin: has('Font Changed Min') ? raw['Font Changed Min'] : d.fontSizeMin,
            fontOutline: has('Font Outline') ? raw['Font Outline'] : d.fontOutline,
            maintainFont: has('Maintain Font') ? raw['Maintain Font'] : d.maintainFont,
            nameBoxBufferX: has('Name Box Buffer X') ? raw['Name Box Buffer X'] : d.nameBoxBufferX,
            nameBoxBufferY: has('Name Box Buffer Y') ? raw['Name Box Buffer Y'] : d.nameBoxBufferY,
            nameBoxPadding: has('Name Box Padding') ? raw['Name Box Padding'] : d.nameBoxPadding,
            nameBoxColor: has('Name Box Color') ? raw['Name Box Color'] : d.nameBoxColor,
            nameBoxClear: has('Name Box Clear') ? raw['Name Box Clear'] : d.nameBoxClear,
            nameBoxAddedText: has('Name Box Added Text') ? raw['Name Box Added Text'] : d.nameBoxAddedText,
            nameBoxAutoClose: has('Name Box Auto Close') ? raw['Name Box Auto Close'] : d.nameBoxAutoClose
        });
    }

    return {
        FILE,
        VERSION,
        defaults: () => normalize(DEFAULTS()),
        normalize,
        fromParams
    };
});

// ---- text/codes.js
// Pure text rules of the message window (no MV here, so each one is tested): the name box code, the extra text codes
// and how a text prepares for word wrapping. ESC is the character MV puts for «\» once a text is converted.
PERPLO.Core.define('msg/codes', [], function () {
    const ESC = '\x1b';

    // \N<Boro> (or \N1<…>) left, \N2 between left and centre, \N3 / \NC centre, \N4, \N5 / \NR right.
    // Gives the text without the code, the name and its position (0: no name box).
    const POS = { '': 1, 1: 1, 2: 2, 3: 3, C: 3, 4: 4, 5: 5, R: 5 };
    function nameBox(text) {
        const m = new RegExp(ESC + 'N([1-5CR]?)<(.*?)>', 'i').exec(text);
        if (!m) return { text, name: '', position: 0 };
        return { text: text.slice(0, m.index) + text.slice(m.index + m[0].length), name: m[2], position: POS[m[1].toUpperCase()] };
    }

    // The codes that become text: names and icons of the database, classes and nicknames. `db` gives what they read
    // (items, weapons, armors, enemies, skills, states, classes, actorClass(n), actorNick(n), partyClass(n), partyNick(n)).
    // A number with nothing behind it gives an empty text, never «undefined».
    function convertExtra(text, db) {
        const nameOf = (list, n) => { const o = list && list[n]; return o ? o.name : ''; };
        const iconOf = (list, n) => { const o = list && list[n]; return o ? ESC + 'I[' + o.iconIndex + ']' + o.name : ''; };
        const n = s => parseInt(s, 10);
        return text
            .replace(new RegExp(ESC + 'FR', 'gi'), ESC + 'MSGCORE[0]')
            .replace(new RegExp(ESC + 'FB', 'gi'), ESC + 'MSGCORE[1]')
            .replace(new RegExp(ESC + 'FI', 'gi'), ESC + 'MSGCORE[2]')
            .replace(new RegExp(ESC + 'AC\\[(\\d+)\\]', 'gi'), (m, a) => db.actorClass(n(a)))
            .replace(new RegExp(ESC + 'AN\\[(\\d+)\\]', 'gi'), (m, a) => db.actorNick(n(a)))
            .replace(new RegExp(ESC + 'PC\\[(\\d+)\\]', 'gi'), (m, a) => db.partyClass(n(a)))
            .replace(new RegExp(ESC + 'PN\\[(\\d+)\\]', 'gi'), (m, a) => db.partyNick(n(a)))
            .replace(new RegExp(ESC + 'NC\\[(\\d+)\\]', 'gi'), (m, a) => nameOf(db.classes, n(a)))
            .replace(new RegExp(ESC + 'NI\\[(\\d+)\\]', 'gi'), (m, a) => nameOf(db.items, n(a)))
            .replace(new RegExp(ESC + 'NW\\[(\\d+)\\]', 'gi'), (m, a) => nameOf(db.weapons, n(a)))
            .replace(new RegExp(ESC + 'NA\\[(\\d+)\\]', 'gi'), (m, a) => nameOf(db.armors, n(a)))
            .replace(new RegExp(ESC + 'NE\\[(\\d+)\\]', 'gi'), (m, a) => nameOf(db.enemies, n(a)))
            .replace(new RegExp(ESC + 'NS\\[(\\d+)\\]', 'gi'), (m, a) => nameOf(db.skills, n(a)))
            .replace(new RegExp(ESC + 'NT\\[(\\d+)\\]', 'gi'), (m, a) => nameOf(db.states, n(a)))
            .replace(new RegExp(ESC + 'II\\[(\\d+)\\]', 'gi'), (m, a) => iconOf(db.items, n(a)))
            .replace(new RegExp(ESC + 'IW\\[(\\d+)\\]', 'gi'), (m, a) => iconOf(db.weapons, n(a)))
            .replace(new RegExp(ESC + 'IA\\[(\\d+)\\]', 'gi'), (m, a) => iconOf(db.armors, n(a)))
            .replace(new RegExp(ESC + 'IS\\[(\\d+)\\]', 'gi'), (m, a) => iconOf(db.skills, n(a)))
            .replace(new RegExp(ESC + 'IT\\[(\\d+)\\]', 'gi'), (m, a) => iconOf(db.states, n(a)));
    }

    // Word wrap: <WordWrap> turns it on for this text. With it, the editor's line ends join the words (a space, or
    // nothing, as «Espacio al juntar líneas» says) and <BR> / <line break> are the line ends; without it, those two go.
    function prepareWrap(text, wrapSpace) {
        const on = /<(?:WordWrap)>/i.test(text);
        let t = text.replace(/<(?:WordWrap)>/gi, '');
        if (on) t = t.replace(/[\n\r]+/g, wrapSpace ? ' ' : '');
        t = t.replace(/<(?:BR|line break)>/gi, on ? '\n' : '');
        return { text: t, wrap: on };
    }

    // Where a line breaks: before a word that would pass the right edge. A word alone on its line stays (it cannot go
    // anywhere better).
    const breaksBefore = (x, wordWidth, limit, lineStart) => x > lineStart && x + wordWidth > limit;

    // \FS[n] and the like: \{ and \} change the size by «step», within [min, max]
    const bigger = (size, step, max) => (size <= max - step ? size + step : size);
    const smaller = (size, step, min) => (size >= min + step ? size - step : size);

    return { ESC, nameBox, convertExtra, prepareWrap, breaksBefore, bigger, smaller };
});

// ---- mv/message.js
// The message window (in place of YEP_MessageCore; same parameter names, so a project that had it keeps its values):
// its rows and width, its font, the name box (\N<…>), the extra text codes, fast forward while a key is held, word
// wrapping, and where the choices, the number input and the item choice go around it.
PERPLO.Core.define('msg/message', ['msg/codes', 'core/settings'], function (C, Settings) {
    const winObj = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : {});
    const rawParams = (typeof PluginManager !== 'undefined' && PluginManager.parameters('PERPLO_MESSAGE_CORE')) || {};
    let config = Settings.fromParams(rawParams);

    function loadConfigFile(obj) {
        if (obj && typeof obj === 'object') {
            config = Settings.normalize(obj);
        }
    }

    // In NW.js, read synchronously at startup if data/perplo/message.json exists
    if (typeof Utils !== 'undefined' && Utils.isNwjs()) {
        try {
            const fs = require('fs');
            const path = require('path');
            const base = winObj.PERPLO_PROJECT_ROOT || winObj.SAOR_DOMINA_ROOT || (process.mainModule ? path.dirname(process.mainModule.filename) : '.');
            const p = path.join(base, Settings.FILE);
            if (fs.existsSync(p)) {
                loadConfigFile(JSON.parse(fs.readFileSync(p, 'utf8')));
            }
        } catch (e) {
            // graceful fallback to plugin parameters
        }
    }

    // In Browser, load during DataManager.loadDatabase
    if (typeof DataManager !== 'undefined') {
        const prevLoadDatabase = DataManager.loadDatabase;
        DataManager.loadDatabase = function () {
            prevLoadDatabase.apply(this, arguments);
            if (typeof XMLHttpRequest !== 'undefined') {
                const xhr = new XMLHttpRequest();
                xhr.open('GET', Settings.FILE);
                xhr.overrideMimeType('application/json');
                xhr.onload = function () {
                    if (xhr.status < 400) {
                        try { loadConfigFile(JSON.parse(xhr.responseText)); } catch (e) {}
                    }
                };
                xhr.send();
            }
        };
    }

    // the parameters that are formulas (as the plugin before: «this» is the window, Graphics and the rest at hand)
    const formula = (expr, d, self) => {
        try {
            const v = new Function('return (' + expr + ');').call(self);
            return v === undefined ? new Function('return (' + d + ');').call(self) : v;
        } catch (e) {
            return new Function('return (' + d + ');').call(self);
        }
    };

    const P = {
        rows: () => config.rows,
        width: self => formula(config.width, 'Graphics.boxWidth', self),
        faceIndent: self => formula(config.faceIndent, 'Window_Base._faceWidth + 24', self),
        ffKey: () => config.fastForwardKey,
        ffOn: () => config.enableFastForward,
        wrap: () => config.wordWrapping,
        descWrap: () => config.descriptionWrap,
        wrapSpace: () => config.wordWrapSpace,
        tightWrap: () => config.tightWrap,
        font: () => config.fontName,
        fontCH: () => config.fontNameCH,
        fontKR: () => config.fontNameKR,
        size: () => config.fontSize,
        sizeStep: () => config.fontSizeChange,
        sizeMax: () => config.fontSizeMax,
        sizeMin: () => config.fontSizeMin,
        outline: () => config.fontOutline,
        keepFont: () => config.maintainFont,
        nameX: () => config.nameBoxBufferX,
        nameY: () => config.nameBoxBufferY,
        namePad: self => formula(config.nameBoxPadding, 'this.standardPadding() * 4', self),
        nameColor: () => config.nameBoxColor,
        nameClear: () => config.nameBoxClear,
        nameText: () => config.nameBoxAddedText,
        nameAutoClose: () => config.nameBoxAutoClose,
        config: () => config,
        loadConfigFile
    };
    const wrap = (owner, method, make) => { owner[method] = make(owner[method]); };
    const ESC = C.ESC;

    // ---- bold and italic fonts
    wrap(Bitmap.prototype, 'initialize', prev => function () { prev.apply(this, arguments); this.fontBold = false; });
    wrap(Bitmap.prototype, '_makeFontNameText', prev => function () { return (this.fontBold ? 'Bold ' : '') + prev.apply(this, arguments); });

    // ---- what the game keeps: rows, width, wrapping, fast forward, the message font
    const GS = Game_System.prototype;
    wrap(GS, 'initialize', prev => function () { prev.apply(this, arguments); this.initMessageSystem(); this.initMessageFontSettings(); });
    GS.initMessageSystem = function () { this._wordWrap = P.wrap(); this._fastForward = P.ffOn(); };
    GS.initMessageFontSettings = function () {
        const locale = ($dataSystem && $dataSystem.locale) || '';
        this._msgFontName = /^zh/.test(locale) ? P.fontCH() : /^ko/.test(locale) ? P.fontKR() : P.font();
        this._msgFontSize = P.size();
        this._msgFontOutline = P.outline();
    };
    GS.messageRows = function () { return Math.max(1, Number(this._messageRows) || P.rows()); };
    GS.messageWidth = function () { return Number(this._messageWidth) || P.width(this); };
    GS.wordWrap = function () { if (this._wordWrap === undefined) this.initMessageSystem(); return this._wordWrap; };
    GS.setWordWrap = function (on) { this._wordWrap = on; };
    GS.isFastForwardEnabled = function () { if (this._fastForward === undefined) this.initMessageSystem(); return this._fastForward; };
    GS.setFastForward = function (on) { this._fastForward = on; };
    GS.isFastFowardEnabled = GS.isFastForwardEnabled; // the names other plugins knew (with their typo)
    GS.setFastFoward = GS.setFastForward;
    GS.getMessageFontName = function () { if (this._msgFontName === undefined) this.initMessageFontSettings(); return this._msgFontName; };
    GS.setMessageFontName = function (v) { this._msgFontName = v; };
    GS.getMessageFontSize = function () { if (this._msgFontSize === undefined) this.initMessageFontSettings(); return this._msgFontSize; };
    GS.setMessageFontSize = function (v) { this._msgFontSize = v; };
    GS.getMessageFontOutline = function () { if (this._msgFontOutline === undefined) this.initMessageFontSettings(); return this._msgFontOutline; };
    GS.setMessageFontOutline = function (v) { this._msgFontOutline = v; };
    Game_Message.prototype.addText = function (text) { if ($gameSystem.wordWrap()) text = '<WordWrap>' + text; this.add(text); };

    // ---- plugin commands
    wrap(Game_Interpreter.prototype, 'pluginCommand', prev => function (command, args) {
        prev.apply(this, arguments);
        const a = args || [];
        if (command === 'MessageRows') $gameSystem._messageRows = a[0];
        else if (command === 'MessageWidth') $gameSystem._messageWidth = a[0];
        else if (command === 'EnableWordWrap') $gameSystem.setWordWrap(true);
        else if (command === 'DisableWordWrap') $gameSystem.setWordWrap(false);
        else if (command === 'EnableFastForward') $gameSystem.setFastForward(true);
        else if (command === 'DisableFastForward') $gameSystem.setFastForward(false);
    });
    // «Mostrar texto»: a window of more than four rows takes the next text commands of the same kind into one page
    Game_Interpreter.prototype.command101 = function () {
        if ($gameMessage.isBusy()) return false;
        $gameMessage.setFaceImage(this._params[0], this._params[1]);
        $gameMessage.setBackground(this._params[2]);
        $gameMessage.setPositionType(this._params[3]);
        while (this.isContinueMessageString()) {
            this._index++;
            if (this._list[this._index].code === 401) $gameMessage.addText(this.currentCommand().parameters[0]);
            if ($gameMessage._texts.length >= $gameSystem.messageRows()) break;
        }
        switch (this.nextEventCode()) {
            case 102: this._index++; this.setupChoices(this.currentCommand().parameters); break;
            case 103: this._index++; this.setupNumInput(this.currentCommand().parameters); break;
            case 104: this._index++; this.setupItemChoice(this.currentCommand().parameters); break;
        }
        this._index++;
        this.setWaitMode('message');
        return false;
    };
    // the next command goes into the same page: a text line, or (more than four rows) another «Mostrar texto», whose
    // lines join this page with the first one's face (as the plugin before)
    Game_Interpreter.prototype.isContinueMessageString = function () {
        const next = this._list[this._index + 1];
        if (!next) return false;
        return next.code === 401 || (next.code === 101 && $gameSystem.messageRows() > 4);
    };

    // ---- text in every window
    const WB = Window_Base.prototype;
    wrap(WB, 'resetFontSettings', prev => function () {
        prev.apply(this, arguments);
        this.contents.fontBold = false;
        this.contents.fontItalic = false;
        this.contents.outlineColor = 'rgba(0, 0, 0, 0.5)';
        this.contents.outlineWidth = $gameSystem ? $gameSystem.getMessageFontOutline() : P.outline();
    });
    WB.textWidthEx = function (text) { return this.drawTextEx(text, 0, this.contents.height + this.lineHeight()); };
    wrap(WB, 'convertEscapeCharacters', prev => function (text) {
        const w = C.prepareWrap(String(text), P.wrapSpace());
        this._wordWrap = w.wrap;
        return this.convertExtraEscapeCharacters(prev.call(this, w.text));
    });
    WB.setWordWrap = function (text) { const w = C.prepareWrap(String(text), P.wrapSpace()); this._wordWrap = w.wrap; return w.text; };
    const actor = n => $gameActors.actor(n), member = n => $gameParty.members()[n - 1];
    const db = () => ({
        items: $dataItems, weapons: $dataWeapons, armors: $dataArmors, enemies: $dataEnemies, skills: $dataSkills, states: $dataStates, classes: $dataClasses,
        actorClass: n => (n > 0 && actor(n) ? actor(n).currentClass().name : ''), actorNick: n => (n > 0 && actor(n) ? actor(n).nickname() : ''),
        partyClass: n => (n > 0 && member(n) ? member(n).currentClass().name : ''), partyNick: n => (n > 0 && member(n) ? member(n).nickname() : '')
    });
    WB.convertExtraEscapeCharacters = function (text) { return C.convertExtra(text, db()); };
    WB.obtainEscapeString = function (textState) {
        const m = /^<(.*?)>/.exec(textState.text.slice(textState.index));
        if (!m) return '';
        textState.index += m[0].length;
        return m[1];
    };
    wrap(WB, 'processEscapeCharacter', prev => function (code, textState) {
        switch (code) {
            case 'MSGCORE': {
                const id = this.obtainEscapeParam(textState);
                if (id === 0) { if ($gameSystem) $gameSystem.initMessageFontSettings(); this.resetFontSettings(); }
                if (id === 1) this.contents.fontBold = !this.contents.fontBold;
                if (id === 2) this.contents.fontItalic = !this.contents.fontItalic;
                return;
            }
            case 'FS': { const s = this.obtainEscapeParam(textState); this.contents.fontSize = s; if (P.keepFont()) $gameSystem.setMessageFontSize(s); return; }
            case 'FN': { const f = this.obtainEscapeString(textState); this.contents.fontFace = f; if (P.keepFont()) $gameSystem.setMessageFontName(f); return; }
            case 'OC': this.contents.outlineColor = this.textColor(this.obtainEscapeParam(textState)); return;
            case 'OW': this.contents.outlineWidth = this.obtainEscapeParam(textState); return;
            case 'PX': textState.x = this.obtainEscapeParam(textState); return;
            case 'PY': textState.y = this.obtainEscapeParam(textState); return;
        }
        return prev.apply(this, arguments);
    });
    WB.makeFontBigger = function () { if (this.contents.fontSize <= P.sizeMax()) this.contents.fontSize += P.sizeStep(); };
    WB.makeFontSmaller = function () { if (this.contents.fontSize >= P.sizeMin()) this.contents.fontSize -= P.sizeStep(); };
    // word wrap: before a space, if the next word would pass the edge, a new line
    wrap(WB, 'processNormalCharacter', prev => function (textState) {
        if (this.checkWordWrap(textState)) return this.processNewLine(textState);
        return prev.apply(this, arguments);
    });
    WB.checkWordWrap = function (textState) {
        if (!this._wordWrap || !textState) return false;
        if (textState.text[textState.index] !== ' ') return false;
        const rest = textState.text.slice(textState.index + 1), end = rest.search(/[ \n]/);
        const word = end < 0 ? rest : rest.slice(0, end);
        const size = this.textWidthExCheck(' ' + word); // with its space, as the line would have it
        return C.breaksBefore(textState.x, size, this.wordwrapWidth(), textState.left); // processNewLine takes the space
    };
    WB.wordwrapWidth = function () { return this.contents.width; };
    WB.saveCurrentWindowSettings = function () {
        this._saveFontFace = this.contents.fontFace; this._saveFontSize = this.contents.fontSize;
        this._saveTextColor = this.contents.textColor; this._saveFontBold = this.contents.fontBold;
        this._saveFontItalic = this.contents.fontItalic; this._saveOutlineColor = this.contents.outlineColor; this._saveOutlineWidth = this.contents.outlineWidth;
    };
    WB.restoreCurrentWindowSettings = function () {
        this.contents.fontFace = this._saveFontFace; this.contents.fontSize = this._saveFontSize;
        this.contents.textColor = this._saveTextColor; this.contents.fontBold = this._saveFontBold;
        this.contents.fontItalic = this._saveFontItalic; this.contents.outlineColor = this._saveOutlineColor; this.contents.outlineWidth = this._saveOutlineWidth;
    };
    WB.clearCurrentWindowSettings = function () { ['FontFace', 'FontSize', 'TextColor', 'FontBold', 'FontItalic', 'OutlineColor', 'OutlineWidth'].forEach(k => { this['_save' + k] = undefined; }); };
    // the width of a word as it would be drawn, measured without drawing and without pausing or waiting
    WB.textWidthExCheck = function (text) {
        const wrapWas = this._wordWrap;
        this.saveCurrentWindowSettings();
        this._checkWordWrapMode = true;
        const w = this.drawTextEx(text, 0, this.contents.height);
        this._checkWordWrapMode = false;
        this.restoreCurrentWindowSettings();
        this.clearCurrentWindowSettings();
        this._wordWrap = wrapWas;
        return w;
    };
    wrap(Window_Help.prototype, 'setItem', prev => function (item) {
        if (!P.descWrap()) return prev.apply(this, arguments);
        this.setText(item ? '<WordWrap>' + item.description : '');
    });

    // ---- the windows around the message
    Window_ChoiceList.prototype.standardFontFace = function () { return $gameSystem.getMessageFontName(); };
    Window_ChoiceList.prototype.standardFontSize = function () { return $gameSystem.getMessageFontSize(); };
    wrap(Window_ChoiceList.prototype, 'updatePlacement', prev => function () {
        prev.apply(this, arguments);
        const m = this._messageWindow, type = $gameMessage.positionType();
        if (type === 0) this.y = m.height;
        else if (type === 2) this.y = Graphics.boxHeight - m.height - this.height;
    });
    wrap(Window_NumberInput.prototype, 'updatePlacement', prev => function () {
        prev.apply(this, arguments);
        const m = this._messageWindow, type = $gameMessage.positionType();
        if (type === 0) this.y = m.height;
        else if (type === 1) this.y = m.y >= Graphics.boxHeight / 2 ? m.y - this.height : m.y + m.height;
        else if (type === 2) this.y = Graphics.boxHeight - m.height - this.height;
    });
    wrap(Window_EventItem.prototype, 'updatePlacement', prev => function () {
        prev.apply(this, arguments);
        const type = $gameMessage.positionType();
        if (type === 0) this.y = Graphics.boxHeight - this.height;
        else if (type === 2) this.y = 0;
    });
    Window_ScrollText.prototype.standardFontFace = function () { return $gameSystem.getMessageFontName(); };
    Window_ScrollText.prototype.standardFontSize = function () { return $gameSystem.getMessageFontSize(); };

    // ---- the name box
    function Window_NameBox() { this.initialize.apply(this, arguments); }
    Window_NameBox.prototype = Object.create(Window_Base.prototype);
    Window_NameBox.prototype.constructor = Window_NameBox;
    Window_NameBox.prototype.initialize = function (parent) {
        this._parentWindow = parent;
        Window_Base.prototype.initialize.call(this, 0, 0, 240, this.windowHeight());
        this._text = '';
        this._openness = 0;
        this._closeCounter = 0;
        this.deactivate();
        if (P.nameClear()) { this.backOpacity = 0; this.opacity = 0; }
        this.hide();
    };
    Window_NameBox.prototype.windowWidth = function () {
        this.resetFontSettings();
        const w = this.textWidthEx(this._text) + this.standardPadding() * 2 + P.namePad(this);
        return Math.ceil(w);
    };
    Window_NameBox.prototype.windowHeight = function () { return this.fittingHeight(1); };
    Window_NameBox.prototype.standardFontFace = function () { return $gameSystem.getMessageFontName(); };
    Window_NameBox.prototype.standardFontSize = function () { return $gameSystem.getMessageFontSize(); };
    Window_NameBox.prototype.update = function () {
        Window_Base.prototype.update.call(this);
        if (this.active || this.isClosed() || this.isClosing()) return;
        if (this._closeCounter-- > 0) return;
        if (this._parentWindow.isClosing()) this._openness = this._parentWindow.openness;
        this.close();
    };
    Window_NameBox.prototype.refresh = function (text, position) {
        this.show();
        this._lastNameText = text;
        this._text = P.nameText() + text;
        this._position = position;
        this.width = this.windowWidth();
        this.createContents();
        this.contents.clear();
        this.resetFontSettings();
        this.changeTextColor(this.textColor(P.nameColor()));
        this.drawTextEx(this._text, P.namePad(this) / 2, 0); // in the middle of the room added around the name
        this._parentWindow.adjustWindowSettings();
        this._parentWindow.updatePlacement();
        this.adjustPositionX();
        this.adjustPositionY();
        this.open();
        this.activate();
        this._closeCounter = 4;
        return '';
    };
    Window_NameBox.prototype.adjustPositionX = function () {
        const p = this._parentWindow, bx = P.nameX();
        if (this._position === 1) this.x = p.x + bx;
        else if (this._position === 2) this.x = p.x + p.width * 3 / 10 - this.width / 2;
        else if (this._position === 3) this.x = p.x + p.width / 2 - this.width / 2;
        else if (this._position === 4) this.x = p.x + p.width * 7 / 10 - this.width / 2;
        else this.x = p.x + p.width - this.width - bx;
        this.x = this.x.clamp(0, Graphics.boxWidth - this.width);
    };
    Window_NameBox.prototype.adjustPositionY = function () {
        const p = this._parentWindow, by = P.nameY();
        if ($gameMessage.positionType() === 0) this.y = p.y + p.height - by;
        else this.y = p.y - this.height + by;
        if (this.y < 0) this.y = p.y + p.height - by;
    };
    window.Window_NameBox = Window_NameBox;

    // ---- the message window
    const WM = Window_Message.prototype;
    wrap(WM, 'createSubWindows', prev => function () {
        prev.apply(this, arguments);
        this._nameWindow = new Window_NameBox(this);
        if (window.Yanfly) Yanfly.nameWindow = this._nameWindow;
        const scene = SceneManager._scene;
        if (scene && scene.addChild) scene.addChild(this._nameWindow);
    });
    WM.numVisibleRows = function () { return $gameSystem.messageRows(); };
    WM.windowWidth = function () { return $gameSystem.messageWidth(); };
    WM.wordwrapWidth = function () {
        if (P.tightWrap() && $gameMessage.faceName() !== '') return this.contents.width - this.newLineX();
        return WB.wordwrapWidth.call(this);
    };
    WM.adjustWindowSettings = function () {
        this.width = this.windowWidth();
        this.height = Math.min(this.windowHeight(), Graphics.boxHeight);
        if (Math.abs(Graphics.boxHeight - this.height) < this.lineHeight()) this.height = Graphics.boxHeight;
        this.createContents();
        this.x = (Graphics.boxWidth - this.width) / 2;
    };
    wrap(WM, 'startMessage', prev => function () { this._nameWindow.deactivate(); return prev.apply(this, arguments); });
    wrap(WM, 'terminateMessage', prev => function () { this._nameWindow.deactivate(); return prev.apply(this, arguments); });
    wrap(WM, 'newPage', prev => function (textState) { this.adjustWindowSettings(); return prev.apply(this, arguments); });
    WM.standardFontFace = function () { return $gameSystem.getMessageFontName(); };
    WM.standardFontSize = function () { return $gameSystem.getMessageFontSize(); };
    WM.newLineX = function () { return $gameMessage.faceName() === '' ? 0 : P.faceIndent(this); };
    // fast forward: while the key is held, the text shows at once and the pages turn by themselves
    WM.isFastForward = function () { return $gameSystem.isFastForwardEnabled() && Input.isPressed(P.ffKey()); };
    wrap(WM, 'updateInput', prev => function () {
        if (this.pause && this.isFastForward()) {
            if (!this._textState) { this.pause = false; this.terminateMessage(); }
        }
        return prev.apply(this, arguments);
    });
    wrap(WM, 'updateShowFast', prev => function () { if (this.isFastForward()) this._showFast = true; return prev.apply(this, arguments); });
    wrap(WM, 'updateWait', prev => function () { if (this.isFastForward()) return false; return prev.apply(this, arguments); });
    wrap(WM, 'startWait', prev => function (count) { if (this._checkWordWrapMode) return; prev.apply(this, arguments); if (this.isFastForward()) this._waitCount = 0; });
    wrap(WM, 'startPause', prev => function () { if (this._checkWordWrapMode) return; return prev.apply(this, arguments); });
    WM.convertEscapeCharacters = function (text) {
        text = WB.convertEscapeCharacters.call(this, text);
        text = this.convertNameBox(text);
        return this.convertMessageCharacters(text);
    };
    // every name box code goes (the last one is the name shown)
    WM.convertNameBox = function (text) {
        let nb = C.nameBox(text);
        while (nb.position) { this._nameWindow.refresh(nb.name, nb.position); nb = C.nameBox(nb.text); }
        return nb.text;
    };
    // \AF[n] the face of actor n, \PF[n] of the party's member n
    WM.convertMessageCharacters = function (text) {
        return text
            .replace(new RegExp(ESC + 'AF\\[(\\d+)\\]', 'gi'), (m, n) => { const a = $gameActors.actor(parseInt(n)); if (a) $gameMessage.setFaceImage(a.faceName(), a.faceIndex()); return ''; })
            .replace(new RegExp(ESC + 'PF\\[(\\d+)\\]', 'gi'), (m, n) => { const a = $gameParty.members()[parseInt(n) - 1]; if (a) $gameMessage.setFaceImage(a.faceName(), a.faceIndex()); return ''; });
    };
    wrap(WM, 'processEscapeCharacter', prev => function (code, textState) {
        if (code === '!') { if (!this.isFastForward()) this.startPause(); return; }
        if (code === 'W') return this.startWait(this.obtainEscapeParam(textState));
        return prev.apply(this, arguments);
    });
    // «Cerrar al cambiar de hablante»: the next text with another name in its name box opens a new message (the window
    // closes and opens again instead of going on)
    wrap(WM, 'doesContinue', prev => function () {
        if (P.nameAutoClose() && this.hasDifferentNameBoxText()) {
            return false;
        }
        return prev.apply(this, arguments);
    });
    // the next page (already in $gameMessage) has another name in its name box, or none while one is shown
    WM.hasDifferentNameBoxText = function () {
        const found = /\\N[1-5CR]?<(.*?)>/i.exec($gameMessage._texts.join('\n'));
        const shown = this._nameWindow && this._nameWindow.isOpen() ? (this._nameWindow._lastNameText || '') : '';
        return (found ? found[1] : '') !== shown;
    };
    return { P };
});

// ---- mv/skins.js
// The window skin of the messages (in place of PERPLO_DialogWindow; same parameters, commands, note tag and saved data):
// a skin for the whole game, one for the next message only, or one per actor (by the face shown), with an optional
// fade of the text when it changes. The choices (and the gold window, if wanted) dress the same.
//   CustomDialog setSkin <archivo>      CustomDialog resetSkin
//   CustomDialog setTempSkin <archivo>  CustomDialog setActorSkin <actorId> <archivo>  CustomDialog clearActorSkin <actorId>
//   Note of an event: <dialogSkin: archivo> (applies when that event runs)
PERPLO.Core.define('msg/skins', [], function () {
    const raw = PluginManager.parameters('PERPLO_MESSAGE_CORE');
    const defaultSkin = String(raw['Default Skin'] || 'Window');
    const applyChoice = String(raw['Apply To Choice'] || 'true') === 'true';
    const applyGold = String(raw['Apply To Gold'] || 'false') === 'true';
    const transDur = Number(raw['Transition Duration'] || 0);
    const CDW = { currentSkin: null, tempSkin: null, actorSkins: {} };
    window.CustomDialogWindow = CDW; // the name it always had, for whoever looks it up
    const load = name => ImageManager.loadSystem(name); // read ahead: no blink when it changes
    const wrap = (owner, method, make) => { owner[method] = make(owner[method]); };

    // the skin of the next message: the one-message skin (used up now), else the game's; an actor's skin (by the face
    // shown) wins over both, as before. A message without a face has no actor.
    function activeSkin() {
        let skin = CDW.currentSkin || defaultSkin;
        if (CDW.tempSkin) { skin = CDW.tempSkin; CDW.tempSkin = null; }
        const face = $gameMessage.faceName();
        if (face) {
            for (const id in CDW.actorSkins) {
                const a = $gameActors.actor(Number(id));
                if (a && a.faceName() === face) return CDW.actorSkins[id];
            }
        }
        return skin;
    }

    wrap(Game_Interpreter.prototype, 'pluginCommand', prev => function (command, args) {
        prev.apply(this, arguments);
        if (!/^CustomDialog$/i.test(command)) return;
        const a = args || [], action = String(a[0] || '').toLowerCase();
        if (Utils.isOptionValid('test')) console.log('[PERPLO_MESSAGE_CORE] CustomDialog', a.join(' '));
        if (action === 'setskin' && a[1]) { CDW.currentSkin = a[1]; load(a[1]); }
        else if (action === 'resetskin') CDW.currentSkin = null;
        else if (action === 'settempskin' && a[1]) { CDW.tempSkin = a[1]; load(a[1]); }
        else if (action === 'setactorskin' && a[1] && a[2]) { CDW.actorSkins[Number(a[1])] = a[2]; load(a[2]); }
        else if (action === 'clearactorskin' && a[1]) delete CDW.actorSkins[Number(a[1])];
    });

    wrap(Window_Message.prototype, 'initialize', prev => function () { prev.apply(this, arguments); this._cdwCurrentSkin = ''; });
    wrap(Window_Message.prototype, 'startMessage', prev => function () { this._applyCustomSkin(); return prev.apply(this, arguments); });
    Window_Message.prototype._applyCustomSkin = function () {
        const skin = activeSkin();
        if (this._cdwCurrentSkin === skin) return;
        this._cdwCurrentSkin = skin;
        this.windowskin = load(skin);
        if (transDur > 0) { this.contentsOpacity = 0; this._cdwFadeTimer = transDur; }
    };
    wrap(Window_Message.prototype, 'update', prev => function () {
        prev.apply(this, arguments);
        if (this._cdwFadeTimer > 0) { this._cdwFadeTimer--; this.contentsOpacity = Math.round(255 * (1 - this._cdwFadeTimer / transDur)); }
    });
    if (applyChoice) {
        wrap(Window_ChoiceList.prototype, 'start', prev => function () { this.windowskin = load(CDW.currentSkin || defaultSkin); return prev.apply(this, arguments); });
    }
    if (applyGold) {
        wrap(Window_Gold.prototype, 'initialize', prev => function () { prev.apply(this, arguments); this.windowskin = load(CDW.currentSkin || defaultSkin); });
    }

    // <dialogSkin: archivo> in the note of an event the player starts (action button or touch, as before; not an
    // autorun or a parallel one) and that has something to run
    wrap(Game_Event.prototype, 'start', prev => function () {
        const list = this.list(), byPlayer = [0, 1, 2].includes(this._trigger) && list && list.length > 1;
        const m = byPlayer && /<dialogSkin:\s*(\S+)>/i.exec((this.event() && this.event().note) || '');
        if (m) { CDW.currentSkin = m[1]; load(m[1]); }
        return prev.apply(this, arguments);
    });

    // kept in the saved game (as before: cdwCurrentSkin, cdwActorSkins); a new game starts with the default skin
    wrap(DataManager, 'makeSaveContents', prev => function () {
        const c = prev.apply(this, arguments);
        c.cdwCurrentSkin = CDW.currentSkin;
        c.cdwActorSkins = Object.assign({}, CDW.actorSkins);
        return c;
    });
    wrap(DataManager, 'extractSaveContents', prev => function (c) {
        prev.apply(this, arguments);
        CDW.tempSkin = null;
        CDW.currentSkin = c.cdwCurrentSkin !== undefined ? c.cdwCurrentSkin : null;
        CDW.actorSkins = c.cdwActorSkins !== undefined ? Object.assign({}, c.cdwActorSkins) : {};
    });
    wrap(DataManager, 'setupNewGame', prev => function () {
        prev.apply(this, arguments);
        Object.assign(CDW, { currentSkin: null, tempSkin: null, actorSkins: {} });
    });
    return { CDW, activeSkin };
});

// ---- boot.js
// PERPLO_MESSAGE_CORE needs PERPLO_CORE (its module registry and PERPLO.provide), which goes before it.
(function () {
    'use strict';
    if (typeof Game_Map === 'undefined') return;
    if (!window.PERPLO || !PERPLO.Core) throw new Error('PERPLO_MESSAGE_CORE: falta PERPLO_CORE (va antes en el Gestor de plugins).');
    ['core/settings', 'msg/message', 'msg/skins'].forEach(PERPLO.Core.require);
    PERPLO.Message = {
        settings: PERPLO.Core.require('core/settings'),
        config: function () {
            const m = PERPLO.Core.require('msg/message');
            return m && m.P ? m.P.config() : null;
        }
    };
    PERPLO.provide('PERPLO_MESSAGE_CORE', '1.1.0', 1, ['message.namebox', 'message.codes', 'message.skins']);
})();
