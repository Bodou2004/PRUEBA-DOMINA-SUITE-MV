//=============================================================================
// PERPLO_EQUIP_CORE.js
//=============================================================================

/*:
 * @plugindesc v1.1.1 - Equipo de la suite PERPLO: casillas por actor o clase, requisitos, comparación de atributos, conjuntos, dos manos y malditos.
 * @author PERPLO™
 *
 * @param GrupoLista
 * @text ════════ PANTALLA DE EQUIPO ════════
 * @desc Los textos y los iconos de los comandos y de la lista.
 * @default
 *
 * @param Text Align
 * @parent GrupoLista
 * @text Alineación de los comandos
 * @type select
 * @option Izquierda
 * @value left
 * @option Centro
 * @value center
 * @option Derecha
 * @value right
 * @desc Dónde va el texto de los comandos (Equipar, Optimizar…).
 * @default center
 *
 * @param Finish Command
 * @parent GrupoLista
 * @text Comando para salir
 * @desc El texto del comando que cierra la pantalla. Vacío: no sale ese comando.
 * @default Terminar
 *
 * @param Remove Text
 * @parent GrupoLista
 * @text Texto de «Quitar»
 * @desc Lo que dice la lista de una casilla para dejarla vacía.
 * @default Quitar
 *
 * @param Remove Icon
 * @parent GrupoLista
 * @text Icono de «Quitar»
 * @type number
 * @min 0
 * @desc Icono junto a «Quitar». 0: sin icono.
 * @default 16
 *
 * @param Empty Text
 * @parent GrupoLista
 * @text Texto de casilla vacía
 * @desc Lo que dice una casilla sin nada puesto.
 * @default <| VACÍO |>
 *
 * @param Empty Icon
 * @parent GrupoLista
 * @text Icono de casilla vacía
 * @type number
 * @min 0
 * @desc Icono junto a una casilla vacía. 0: sin icono.
 * @default 16
 *
 * @param GrupoReglas
 * @text ════════ REGLAS ════════
 * @desc Qué tipos de equipo se pueden dejar vacíos o tocar al optimizar.
 * @default
 *
 * @param Non-Removable Types
 * @parent GrupoReglas
 * @text Tipos que no se pueden quitar
 * @desc Números de tipo de equipo (Base de datos > Tipos) que siempre tienen que llevar algo, separados por espacios. Vacío: ninguno.
 * @default 1
 *
 * @param Non-Optimized Types
 * @parent GrupoReglas
 * @text Tipos que Optimizar no toca
 * @desc Números de tipo de equipo que Optimizar deja como están (los accesorios, por ejemplo), separados por espacios.
 * @default 5
 *
 * @param Two-Handed Blocks
 * @parent GrupoReglas
 * @text Tipos que ocupa un arma a dos manos
 * @desc Con un arma marcada <Two Handed> no se lleva nada de estos tipos (el escudo, normalmente el 2), separados por espacios.
 * @default 2
 *
 * @param GrupoRequisitos
 * @text ════════ VENTANA DE REQUISITOS ════════
 * @desc Lo que dice la ventana que enseña qué pide la pieza señalada.
 * @default
 *
 * @param Requirement Window
 * @parent GrupoRequisitos
 * @text Enseñar la ventana
 * @type boolean
 * @on Sí
 * @off No
 * @desc Si la pantalla de equipo tiene la ventana de requisitos (se cambia de ventana con izquierda, derecha o Tab).
 * @default true
 *
 * @param Battle Test Ignore
 * @parent GrupoRequisitos
 * @text Ignorar en la prueba de combate
 * @type boolean
 * @on Sí
 * @off No
 * @desc Si los requisitos no cuentan en la prueba de combate del editor.
 * @default true
 *
 * @param Requirement Title
 * @parent GrupoRequisitos
 * @text Título
 * @desc El título de la ventana.
 * @default Requisitos
 *
 * @param No Requirement
 * @parent GrupoRequisitos
 * @text Texto de «ninguno»
 * @desc Lo que dice la ventana cuando la pieza no pide nada.
 * @default Sin requisitos
 *
 * @param Positive Color
 * @parent GrupoRequisitos
 * @text Color de lo que se cumple
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color de la paleta de las ventanas.
 * @default 24
 *
 * @param Negative Color
 * @parent GrupoRequisitos
 * @text Color de lo que no se cumple
 * @type number
 * @min 0
 * @max 31
 * @desc Número de color de la paleta de las ventanas.
 * @default 25
 *
 * @param At Least Text
 * @parent GrupoRequisitos
 * @text Texto de «mínimo»
 * @desc %1 el atributo, %2 lo que pide y %3 lo que tiene el personaje. Admite códigos de texto.
 * @default \c[16]Mínimo %1:\c[0] %2 (%3)
 *
 * @param At Most Text
 * @parent GrupoRequisitos
 * @text Texto de «máximo»
 * @desc %1 el atributo, %2 lo máximo y %3 lo que tiene el personaje. Admite códigos de texto.
 * @default \c[16]Máximo %1:\c[0] %2 (%3)
 *
 * @param Draw Classes
 * @parent GrupoRequisitos
 * @text Enseñar las clases
 * @type boolean
 * @on Sí
 * @off No
 * @desc Si la ventana dice qué clases pide la pieza.
 * @default false
 *
 * @param Class Style
 * @parent GrupoRequisitos
 * @text Estilo de las clases
 * @type select
 * @option Solo el nombre
 * @value 0
 * @option Solo el icono
 * @value 1
 * @option Icono y nombre
 * @value 2
 * @desc Cómo se escriben las clases.
 * @default 0
 *
 * @param Class Text
 * @parent GrupoRequisitos
 * @text Texto de las clases
 * @desc Lo que va delante de las clases que pide la pieza.
 * @default Clase:
 *
 * @param Draw Skills
 * @parent GrupoRequisitos
 * @text Enseñar las habilidades
 * @type boolean
 * @on Sí
 * @off No
 * @desc Si la ventana dice qué habilidades pide la pieza.
 * @default true
 *
 * @param Skill Style
 * @parent GrupoRequisitos
 * @text Estilo de las habilidades
 * @type select
 * @option Solo el nombre
 * @value 0
 * @option Solo el icono
 * @value 1
 * @option Icono y nombre
 * @value 2
 * @desc Cómo se escriben las habilidades.
 * @default 2
 *
 * @param Skill Text
 * @parent GrupoRequisitos
 * @text Texto de las habilidades
 * @desc Lo que va delante de las habilidades que pide la pieza.
 * @default Habilidad:
 *
 * @param Draw Switches
 * @parent GrupoRequisitos
 * @text Enseñar los interruptores
 * @type boolean
 * @on Sí
 * @off No
 * @desc Si la ventana dice qué interruptores pide la pieza (con el nombre del interruptor).
 * @default true
 *
 * @param GrupoNuevo
 * @text ════════ CONJUNTOS, DOS MANOS Y MALDITOS ════════
 * @desc Los textos de lo nuevo de esta versión.
 * @default
 *
 * @param Set Text
 * @parent GrupoNuevo
 * @text Texto del conjunto
 * @desc %1 el nombre del conjunto, %2 las piezas que lleva puestas y %3 las que tiene el conjunto.
 * @default Conjunto %1: %2/%3
 *
 * @param Hands Text
 * @parent GrupoNuevo
 * @text Texto de las dos manos
 * @desc %1 el tipo que no se puede llevar con un arma a dos manos (el escudo).
 * @default Dos manos: sin %1
 *
 * @param Cursed Text
 * @parent GrupoNuevo
 * @text Texto de «maldito»
 * @desc Lo que dice la ventana de una pieza maldita.
 * @default Maldito
 *
 * @param State Text
 * @parent GrupoNuevo
 * @text Texto de los estados
 * @desc Lo que va delante de los estados que pide la pieza.
 * @default Estado:
 *
 * @param Variable Text
 * @parent GrupoNuevo
 * @text Texto de las variables
 * @desc %1 el nombre de la variable, %2 la comparación y %3 el número que pide la pieza.
 * @default %1 %2 %3
 *
 * @help
 * ============================================================================
 * Qué hace
 * ============================================================================
 *
 * La pantalla de equipo (casillas, lista de lo que cabe, comparación de
 * atributos, información de la pieza y requisitos), las casillas de equipo de
 * cada actor o clase, los atributos propios de las piezas, los requisitos para
 * llevarlas y, nuevo, los conjuntos con bonus, las armas a dos manos y las
 * piezas malditas.
 * Sustituye a YEP_EquipCore y a YEP_X_EquipRequirements (apágalos): lee las
 * mismas etiquetas con el mismo significado, así que una base de datos escrita
 * para ellos sigue funcionando. Va después de PERPLO_CORE y PERPLO_ITEMS_CORE,
 * y antes de los plugins que le piden los nombres de siempre.
 *
 * ============================================================================
 * Etiquetas de clases y actores
 * ============================================================================
 *
 *   <Equip Slot: 1, 2, 3, 4, 5, 5>   Tipos de equipo (Base de datos > Tipos);
 *                                     un número repetido es otra casilla de ese
 *                                     tipo.
 *   <Equip Slot>                     Lo mismo con el nombre del tipo, uno por
 *    Arma                            línea (con mayúsculas y minúsculas como en
 *    Escudo                          Tipos).
 *    Accesorio
 *   </Equip Slot>
 *
 * En una clase vale para quien la tenga. Nuevo: puesta en un actor, vale para
 * ese actor aunque su clase diga otra cosa.
 *
 * ============================================================================
 * Etiquetas de armas y armaduras
 * ============================================================================
 *
 *   <atk: +5>  <def: -2>  <mat: +30> …  El atributo propio de la pieza, sin el
 *                         límite del editor. Nombres: hp, mp, atk, def, mat, mdf,
 *                         agi, luk (también maxhp, maxmp, str, int, res, spd).
 *   <Custom Parameters>   Código que suma a los atributos: atk = 5; def = atk/2;
 *   …                     all = 1; (maxhp, maxmp, atk, def, mat, mdf, agi, luk y
 *   </Custom Parameters>  all, que suma a todos). Puede usar a, user, s y v.
 *
 *   <Equip Requirement>   Lo que se pide para llevarla, una por línea:
 *   atk >= 10             atributo (> >= === <= <) con maxhp, maxmp, atk, def,
 *   class: 2              mat, mdf, agi, luk o level; clase (número o nombre);
 *   skill: Fuego          habilidad aprendida (todas las que se pongan);
 *   switch: 4             interruptor (todos); «unique only» (solo una igual).
 *   state: Veneno         Nuevo: que el actor tenga ese estado.
 *   variable: 3 >= 10     Nuevo: una variable contra un número.
 *   </Equip Requirement>
 *   <Custom Equip Requirement Condition>   Código que pone «condition» en true o
 *   …                                      false (a, user, s, v).
 *   </Custom Equip Requirement Condition>
 *   <Custom Equip Requirement Text>        Código que pone «text» (con códigos de
 *   …                                      texto) en la ventana de requisitos.
 *   </Custom Equip Requirement Text>
 *
 * ============================================================================
 * Nuevo: conjuntos, dos manos y malditos
 * ============================================================================
 *
 *   <Equip Set: Dragón>                    La pieza es del conjunto «Dragón».
 *   <Set Bonus: Dragón 2: atk +5, def +3>  Con 2 piezas del conjunto puestas,
 *                                          +5 atk y +3 def. Cada bonus cuyo número
 *                                          se alcanza se suma. Se escribe en
 *                                          cualquier pieza del conjunto.
 *   <Two Handed>                           (arma) Ocupa las dos manos: con ella no
 *                                          se lleva escudo (los tipos de «Tipos
 *                                          que ocupa un arma a dos manos»).
 *   <Cursed>                               Una vez puesta, no se quita.
 *   <Uncurse Switch: 12>                   Se quita si ese interruptor está activo.
 *
 * Y con código (un evento, «Llamar a script»): $gameActors.actor(1).liftCurse(n)
 * levanta la maldición de la casilla n (0 es la primera) mientras lleve esa pieza.
 *
 * ============================================================================
 * Ejemplos en el mapa de pruebas
 * ============================================================================
 *
 * La base de datos de SAOR DOMINA trae armas y armaduras «Prueba: …» con estas
 * etiquetas escritas en su nota (se leen en el editor de RPG Maker): un conjunto
 * de tres piezas, una espada a dos manos, una pieza maldita, una que pide un
 * estado y una que pide una variable. El mapa de pruebas las da.
 *
 * ============================================================================
 * Para otros plugins
 * ============================================================================
 *
 * Declara Imported.YEP_EquipCore y YEP_X_EquipRequirements, Yanfly.Equip.version
 * y EqReq.version, los Yanfly.Param.Equip* y EqReq* y Yanfly.Icon.RemoveEquip /
 * EmptyEquip de siempre, y los métodos con sus nombres (equipSlots, initEquips,
 * paramPlus, isEquipChangeOk, canEquip, meetAllEquipRequirements…), las ventanas
 * Window_StatCompare y Window_EquipRequirement y los campos de la base de datos
 * (equipSlots, parameterEval, equipRequirements, customEquipReqText,
 * customEquipReqCondition).
 * Cambios: la respuesta de canEquip se recuerda por pieza (antes, una para
 * cualquiera) y «Máximo» de un atributo sin «Mínimo» ya se pinta bien.
 */

// ---- logic/format.js
// Small text rules of the equipment (no MV here, so each one is tested): MV's «%1» formatting and the readers of the parameters.
PERPLO.Core.define('equip/format', [], function () {
    // «%n» takes the n-th argument (as MV's String.format; a missing one reads «undefined», as there)
    const format = (template, ...args) => String(template).replace(/%([0-9]+)/g, (s, n) => args[Number(n) - 1]);
    // A parameter that says true or false in the Plugin Manager («true», true, «false»...); anything else, the default.
    const flag = (value, def) => (value === true || value === 'true' ? true : value === false || value === 'false' ? false : def);
    // «1 2 3»: the ids in it, each once and above 0 (an empty value or a word gives none).
    const idList = text => {
        const out = [];
        String(text || '').split(/\s+/).forEach(n => { n = parseInt(n, 10); if (n > 0 && out.indexOf(n) < 0) out.push(n); });
        return out;
    };
    return { format, flag, idList };
});

// ---- logic/notes.js
// The note tags of the equipment, read from their text with no RPG Maker in sight (so they can be tested alone). The tags of
// YEP_EquipCore and YEP_X_EquipRequirements keep their spelling and meaning, so a database written for them keeps working;
// the ones of the sets, the two-handed weapons, the cursed pieces and the extra requirements are new.
PERPLO.Core.define('equip/notes', [], function () {
    const lines = note => String(note || '').split(/[\r\n]+/);
    const ids = text => (String(text).match(/\d+/g) || []).map(Number);

    // 0 maxhp · 1 maxmp · 2 atk · 3 def · 4 mat · 5 mdf · 6 agi · 7 luk · 8 level (only in requirements); null: not a name
    const PARAM_NAMES = [['MAX HP', 'MAXHP', 'HP'], ['MAX MP', 'MAXMP', 'MP', 'MAX SP', 'MAXSP', 'SP'], ['ATK', 'STR'], ['DEF'], ['MAT', 'INT', 'SPI'], ['MDF', 'RES'], ['AGI', 'SPD'], ['LUK'], ['LEVEL', 'LV', 'LVL']];
    function paramIndex(name, withLevel) {
        const n = String(name).trim().toUpperCase();
        const i = PARAM_NAMES.findIndex(list => list.indexOf(n) >= 0);
        return i >= 0 && (withLevel || i < 8) ? i : null;
    }

    // -- slots ------------------------------------------------------------------------------------------------------------
    // <Equip Slot: 1, 2, 5, 5> (type ids; a repeated one is a second slot of that type) or the block <Equip Slot> with one
    // type name per line (case sensitive) </Equip Slot>. [] when the note has neither (the caller puts the default).
    function slots(note, equipTypes) {
        const out = [];
        let block = false;
        lines(note).forEach(line => {
            let m;
            if ((m = /<(?:EQUIP SLOT|equip slots):[ ]*(\d+(?:\s*,\s*\d+)*)>/i.exec(line))) ids(m[1]).forEach(n => out.push(n));
            else if (/<(?:EQUIP SLOT|equip slots)>/i.test(line)) block = true;
            else if (/<\/(?:EQUIP SLOT|equip slots)>/i.test(line)) block = false;
            else if (block) { const id = equipTypes.indexOf(line.replace(/^[ ]*/, '')); if (id >= 0) out.push(id); }
        });
        return out;
    }

    // -- parameters ---------------------------------------------------------------------------------------------------------
    // <atk: +5> <def: -2> … (the base parameters of the piece, past the editor's limit) and the code of
    // <Custom Parameters> … </Custom Parameters> (it adds on top). {plus: {index: value}, parameterEval}
    function params(note) {
        const plus = {};
        let code = '', mode = false;
        lines(note).forEach(line => {
            let m;
            if (/<(?:PARAMETER EVAL|custom parameter|custom parameters)>/i.test(line)) mode = true;
            else if (/<\/(?:PARAMETER EVAL|custom parameter|custom parameters)>/i.test(line)) mode = false;
            else if (mode) code += line + '\n';
            else if ((m = /<(.*):[ ]([\+\-]\d+)>/i.exec(line))) { const i = paramIndex(m[1], false); if (i !== null) plus[i] = parseInt(m[2], 10); }
        });
        return { plus, parameterEval: code };
    }

    // -- requirements -------------------------------------------------------------------------------------------------------
    // <Equip Requirement> … </Equip Requirement>, one per line: «atk >= 10» (> >= === <= <), «level >= 3», «class: 2» or
    // «class: Name», «skill: 7» or «skill: Name» (all of them), «switch: 4» (all), «unique only»; and, new,
    // «state: 5» or «state: Name» (the actor has it) and «variable: 3 >= 10» (a variable against a number).
    // refs.classId(NAME), refs.skillId(NAME), refs.stateId(NAME) give an id or 0/undefined.
    const empty = () => ({ atLeast: [0, 0, 0, 0, 0, 0, 0, 0, 0], atMost: [0, 0, 0, 0, 0, 0, 0, 0, 0], classes: [], skills: [], switches: [], unique: false, states: [], variables: [] });
    function requirementLine(r, line, refs) {
        let m;
        const stat = (name, fn) => { const i = paramIndex(name, true); if (i !== null) fn(i); };
        if (/UNIQUE ONLY/i.test(line)) r.unique = true;
        else if ((m = /SWITCH:[ ](\d+)/i.exec(line))) r.switches.push(parseInt(m[1], 10));
        else if ((m = /CLASS:[ ](\d+)/i.exec(line))) r.classes.push(parseInt(m[1], 10));
        else if ((m = /CLASS:[ ](.*)/i.exec(line))) { const id = refs.classId(String(m[1]).toUpperCase()); if (id) r.classes.push(id); }
        else if ((m = /SKILL:[ ](\d+)/i.exec(line))) r.skills.push(parseInt(m[1], 10));
        else if ((m = /SKILL:[ ](.*)/i.exec(line))) { const id = refs.skillId(String(m[1]).toUpperCase()); if (id) r.skills.push(id); }
        else if ((m = /STATE:[ ](\d+)/i.exec(line))) r.states.push(parseInt(m[1], 10));
        else if ((m = /STATE:[ ](.*)/i.exec(line))) { const id = refs.stateId && refs.stateId(String(m[1]).toUpperCase()); if (id) r.states.push(id); }
        else if ((m = /VARIABLE:[ ]*(\d+)[ ]*(>=|<=|===|==|=|>|<)[ ]*(-?\d+)/i.exec(line))) r.variables.push([parseInt(m[1], 10), m[2] === '=' || m[2] === '==' ? '===' : m[2], parseInt(m[3], 10)]);
        else if ((m = /(.*)[ ]>=[ ](\d+)/i.exec(line))) stat(m[1], i => { r.atLeast[i] = parseInt(m[2], 10); });
        else if ((m = /(.*)[ ]>[ ](\d+)/i.exec(line))) stat(m[1], i => { r.atLeast[i] = parseInt(m[2], 10) + 1; });
        else if ((m = /(.*)[ ]<=[ ](\d+)/i.exec(line))) stat(m[1], i => { r.atMost[i] = parseInt(m[2], 10); });
        else if ((m = /(.*)[ ]<[ ](\d+)/i.exec(line))) stat(m[1], i => { r.atMost[i] = Math.max(1, parseInt(m[2], 10) - 1); });
        else if ((m = /(.*)[ ](?:=|==|===)[ ](\d+)/i.exec(line))) stat(m[1], i => { r.atLeast[i] = parseInt(m[2], 10); r.atMost[i] = parseInt(m[2], 10); });
    }
    // {equipRequirements, customEquipReqText (code that sets «text»), customEquipReqCondition (code that sets «condition»)}
    function requirements(note, refs) {
        const o = { equipRequirements: empty(), customEquipReqText: '', customEquipReqCondition: '' };
        let mode = 'none';
        lines(note).forEach(line => {
            if (/<(?:EQUIP REQUIREMENT|EQUIP REQUIREMENTS|REQUIREMENT)>/i.test(line)) mode = 'req';
            else if (/<\/(?:EQUIP REQUIREMENT|EQUIP REQUIREMENTS|REQUIREMENT)>/i.test(line)) mode = 'none';
            else if (mode === 'req') requirementLine(o.equipRequirements, line, refs);
            else if (/<(?:CUSTOM EQUIP REQUIREMENT TEXT)>/i.test(line)) mode = 'text';
            else if (/<\/(?:CUSTOM EQUIP REQUIREMENT TEXT)>/i.test(line)) mode = 'none';
            else if (mode === 'text') o.customEquipReqText += line + '\n';
            else if (/<(?:CUSTOM EQUIP REQUIREMENT CONDITION)>/i.test(line)) mode = 'condition';
            else if (/<\/(?:CUSTOM EQUIP REQUIREMENT CONDITION)>/i.test(line)) mode = 'none';
            else if (mode === 'condition') o.customEquipReqCondition += line + '\n';
        });
        return o;
    }

    // -- what is new: sets, two hands and curses ---------------------------------------------------------------------------
    // <Equip Set: Dragón> (the piece belongs to that set), <Set Bonus: Dragón 2: atk +5, def +3> (with two pieces of it
    // worn, +5 atk and +3 def; every bonus whose number has been reached adds up), <Two Handed> (a weapon that fills the
    // hands: no shield with it), <Cursed> (once on, it does not come off) and <Uncurse Switch: 12> (it does when that switch is on).
    // {set: NAME in upper case or '', setName: as written, setBonuses: [{set, pieces, plus: {index: value}}], twoHanded, cursed, uncurseSwitch}
    function extras(note) {
        const o = { set: '', setName: '', setBonuses: [], twoHanded: false, cursed: false, uncurseSwitch: 0 };
        lines(note).forEach(line => {
            let m;
            if ((m = /<EQUIP SET:[ ]*(.+)>/i.exec(line))) { o.setName = m[1].trim(); o.set = o.setName.toUpperCase(); }
            else if ((m = /<SET BONUS:[ ]*(.+?)[ ]+(\d+):[ ]*(.+)>/i.exec(line))) {
                const plus = {};
                m[3].split(',').forEach(part => { const p = /^[ ]*(.+?)[ ]*([\+\-]\d+)[ ]*$/.exec(part); if (p) { const i = paramIndex(p[1], false); if (i !== null) plus[i] = parseInt(p[2], 10); } });
                o.setBonuses.push({ set: m[1].trim().toUpperCase(), pieces: parseInt(m[2], 10), plus });
            } else if (/<TWO[ -]?HANDED>/i.test(line)) o.twoHanded = true;
            else if (/<CURSED>/i.test(line)) o.cursed = true;
            else if ((m = /<UNCURSE SWITCH:[ ]*(\d+)>/i.exec(line))) o.uncurseSwitch = parseInt(m[1], 10);
        });
        return o;
    }
    return { lines, paramIndex, slots, params, requirements, extras, emptyRequirements: empty };
});

// ---- mv/actor.js
// What an actor wears: the slots of its class (or its own), how what it wears is set at the start, what a piece adds to its
// parameters (a number, a code, and the bonus of a set), when a piece may be put on (its requirements, two hands) and when
// it may be taken off (not the types that must stay, nor a cursed piece). These are the methods YEP_EquipCore and
// YEP_X_EquipRequirements put on Game_Actor and Game_BattlerBase, with their names, so what calls them (PERPLO_MENU_CORE, PERPLO_ITEMS_CORE,
// SAOR DOMINA) finds them where it did.
PERPLO.Core.define('equip/actor', ['equip/params', 'equip/compat', 'equip/data'], function (P, Y, D) {
    const GA = Game_Actor.prototype, GB = Game_BattlerBase.prototype;
    const wrap = (owner, method, make) => { owner[method] = make(owner[method]); };
    const fail = (e, code, message) => Y.Util.displayError(e, code, message);
    const baseOf = item => (item && item.baseItemId && DataManager.getBaseItem ? DataManager.getBaseItem(item) : item);
    const kindOf = item => (DataManager.isWeapon(item) ? 'w' : 'a') + item.id;

    // ---- slots: an actor's own (<Equip Slot> in its note) or its class's; with dual wield the second one is a weapon
    GA.baseEquipSlots = function () {
        const own = this.actor().equipSlots;
        return (own && own.length ? own : this.currentClass().equipSlots).slice();
    };
    GA.equipSlots = function () {
        const slots = this.baseEquipSlots();
        if (slots.length >= 2 && this.isDualWield()) slots[1] = 1; // (asking for the traits needs what is worn: equips() must not ask for dual wield)
        return slots;
    };
    // what it starts with: each piece goes to the first slot of its type (a weapon to the first weapon slot)
    GA.initEquips = function (equips) {
        this.equipInitEquips(this.convertInitEquips(equips));
        this.releaseUnequippableItems(true);
        this.recoverAll();
        this.refresh();
    };
    GA.convertInitEquips = function (equips) {
        const items = [];
        equips.forEach((id, i) => {
            if (id <= 0) return;
            const weapon = $dataSystem.equipTypes[i + 1] === $dataSystem.equipTypes[1] || (i === 1 && this.isDualWield());
            items.push(weapon ? $dataWeapons[id] : $dataArmors[id]);
        });
        return items;
    };
    GA.equipInitEquips = function (equips) {
        const slots = this.equipSlots();
        this._equips = slots.map(() => new Game_Item());
        slots.forEach((type, i) => {
            const equip = this.grabInitEquips(equips, type);
            if (this.canEquip(equip)) this._equips[i].setObject(equip);
        });
    };
    GA.grabInitEquips = function (equips, slotType) {
        let item = null, at = -1;
        for (let i = 0; i < equips.length; i++) {
            const equip = equips[i];
            if (equip && ((slotType === 1 && DataManager.isWeapon(equip)) || equip.etypeId === slotType)) { item = equip; at = i; break; }
        }
        if (item) equips[at] = null;
        return item;
    };
    wrap(GA, 'equips', prev => function () {
        this.baseEquipSlots().forEach((t, i) => { if (this._equips[i] === undefined || this._equips[i] === null) this._equips[i] = new Game_Item(); });
        return prev.call(this);
    });

    // ---- changing a piece: a slot that does not exist yet is made; a two-handed weapon sends away what the hands need
    wrap(GA, 'changeEquip', prev => function (slotId, item) {
        if (!this._equips[slotId]) this._equips[slotId] = new Game_Item();
        const before = this._equips[slotId].object();
        prev.call(this, slotId, item);
        this.afterEquipChange(slotId, before);
    });
    wrap(GA, 'forceChangeEquip', prev => function (slotId, item) {
        if (!this._equips[slotId]) {
            this._equips[slotId] = new Game_Item();
            this._equips[slotId].setEquip(this.equipSlots()[slotId] === 1, 0);
        }
        const before = this._equips[slotId].object();
        prev.call(this, slotId, item);
        this.afterEquipChange(slotId, before, true);
    });
    GA.afterEquipChange = function (slotId, before, forced) {
        const item = this._equips[slotId] && this._equips[slotId].object();
        if (item !== before && this._curseLifted) this._curseLifted[slotId] = false; // a curse belongs to the piece, not to the slot
        if (item && baseOf(item).twoHanded) this.releaseHandSlots(forced);
    };
    // the slots a two-handed weapon blocks (the shield's) are emptied: what was there goes back to the bag (`forced`, in a
    // copy made to compare, nothing goes anywhere)
    GA.releaseHandSlots = function (forced) {
        this.equipSlots().forEach((type, i) => {
            if (P.twoHandedBlocks.indexOf(type) < 0 || !this._equips[i] || !this._equips[i].object()) return;
            if (forced) this._equips[i].setObject(null); else this.changeEquip(i, null);
        });
    };
    GA.hasTwoHandedWeapon = function () { return this.weapons().some(w => !!(w && baseOf(w).twoHanded)); };

    // ---- what may leave: the types that must stay and the ones that optimize ignores, and a cursed piece
    const changeOk = GA.isEquipChangeOk; // MV's own: the slot window uses it (its rows are dim only for what cannot change by itself)
    GA.isSlotCursed = function (slotId) {
        const item = this.equips()[slotId];
        if (!item || !baseOf(item).cursed) return false;
        const sw = baseOf(item).uncurseSwitch;
        return !((sw > 0 && $gameSwitches.value(sw)) || (this._curseLifted && this._curseLifted[slotId]));
    };
    GA.liftCurse = function (slotId) { (this._curseLifted = this._curseLifted || [])[slotId] = true; };
    GA.isSlotChangeOk = function (slotId) { return changeOk.call(this, slotId) && !this.isSlotCursed(slotId); };
    wrap(GA, 'isEquipChangeOk', prev => function (slotId) {
        const type = this.equipSlots()[slotId];
        if ($gameTemp._clearEquipments && P.nonRemovable.indexOf(type) >= 0) return false;
        if ($gameTemp._optimizeEquipments && P.nonOptimized.indexOf(type) >= 0) return false;
        return prev.call(this, slotId) && !this.isSlotCursed(slotId);
    });

    // ---- parameters: <stat: +x> is the piece's own number (data.js); here the code (<Custom Parameters>) and the sets
    wrap(GA, 'paramPlus', prev => function (paramId) {
        let value = prev.call(this, paramId);
        this.equips().forEach(item => {
            if (!item) return;
            value += this.customParamPlus(item, paramId);
            value += this.evalParamPlus(item, paramId);
        });
        return value + this.setBonusPlus(paramId);
    });
    GA.customParamPlus = function () { return 0; };
    GA.evalParamPlus = function (item, paramId) {
        if (!item || !item.parameterEval || item.parameterEval === '') return 0;
        let value = 0, hp = 0, maxhp = 0, mhp = 0, mp = 0, maxmp = 0, mmp = 0, sp = 0, maxsp = 0, msp = 0, atk = 0, str = 0, def = 0, mat = 0, int = 0, spi = 0; // eslint-disable-line no-unused-vars
        let mdf = 0, res = 0, agi = 0, spd = 0, luk = 0, all = 0; // eslint-disable-line no-unused-vars
        const a = this, user = this, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        const code = item.parameterEval;
        try { eval(code); } catch (e) { fail(e, code, 'CUSTOM PARAMETER FORMULA ERROR'); }
        switch (paramId) {
            case 0: value += hp + maxhp + mhp; break;
            case 1: value += mp + maxmp + mmp + sp + maxsp + msp; break;
            case 2: value += atk + str; break;
            case 3: value += def; break;
            case 4: value += mat + int + spi; break;
            case 5: value += mdf + res; break;
            case 6: value += agi + spd; break;
            case 7: value += luk; break;
        }
        return value + all;
    };
    // the sets: {NAME: how many pieces of it are worn}, and what every bonus whose number has been reached adds
    GA.equippedSets = function () {
        const count = {};
        this.equips().forEach(item => { const set = item && baseOf(item).set; if (set) count[set] = (count[set] || 0) + 1; });
        return count;
    };
    GA.setBonusPlus = function (paramId) {
        const count = this.equippedSets();
        return Object.keys(count).reduce((sum, name) => sum + (D.sets[name] || []).reduce((n, b) => n + (b.pieces <= count[name] ? b.plus[paramId] || 0 : 0), 0), 0);
    };

    // «Change Equipment» of an event: the slot is found by its type
    Game_Interpreter.prototype.command319 = function () {
        const actor = $gameActors.actor(this._params[0]);
        if (!actor) return true;
        actor.changeEquipById(actor.equipSlots().indexOf(this._params[1]) + 1, this._params[2]);
        return true;
    };

    // ---- the equipment screen: Scene_Equip, or a scene that shows that screen as its own while it does and says so with
    // isEquipScreen() (PERPLO_MENU_CORE's Formación, its pop-up on Equipo). Any other scene: not it.
    const onEquipScreen = () => { const s = SceneManager._scene; return s instanceof Scene_Equip || !!(s && s.isEquipScreen && s.isEquipScreen()); };

    // ---- may it be put on: after what the game asks (MV), its requirements; in the equip screen the window already
    // marks what cannot be chosen, so there the answer is MV's; the answer for a piece is kept until the next refresh
    wrap(GB, 'refresh', prev => function () { this._equipReq = undefined; prev.apply(this, arguments); });
    wrap(GB, 'canEquip', prev => function (item) {
        const value = prev.call(this, item);
        if (!value || !item) return value;
        if (typeof BattleManager !== 'undefined' && BattleManager.isBattleTest() && P.battleTestIgnore) return value;
        const cache = this._equipReq && typeof this._equipReq === 'object' ? this._equipReq : null, key = kindOf(item);
        if (!$gameTemp._optimizing) {
            if (onEquipScreen()) return value;
            if (cache && cache[key] !== undefined) return cache[key];
        }
        const ok = this.meetAllEquipRequirements(item);
        this._equipReq = cache || {};
        this._equipReq[key] = ok;
        return ok;
    });
    GB.equips = function () { return []; };
    GB.meetAllEquipRequirements = function (item) {
        if (!item.equipRequirements) {
            if (item.baseItemId) item.equipRequirements = DataManager.getBaseItem(item).equipRequirements;
            else return true;
        }
        return this.meetEquipParamRequirements(item) && this.meetEquipClassRequirements(item) && this.meetEquipSkillRequirements(item) && this.meetEquipSwitchRequirements(item)
            && this.meetEquipStateRequirements(item) && this.meetEquipVariableRequirements(item) && this.meetEquipHandsRequirements(item)
            && this.meetEquipUniqueRequirements(item) && this.meetEquipEvalRequirements(item);
    };
    GB.meetEquipParamRequirements = function (item) {
        const r = item.equipRequirements;
        for (let i = 0; i < 9; i++) {
            const param = i === 8 ? this.level : this.paramBase(i) + this.paramPlus(i);
            if (r.atLeast[i] > 0 && r.atLeast[i] > param) return false;
            if (r.atMost[i] > 0 && r.atMost[i] < param) return false;
        }
        return true;
    };
    GB.meetEquipClassRequirements = function (item) {
        const classes = item.equipRequirements.classes;
        return classes.length <= 0 || classes.indexOf(this.currentClass().id) >= 0;
    };
    GB.meetEquipSkillRequirements = function (item) { return item.equipRequirements.skills.every(id => this.isLearnedSkill(id)); };
    GB.meetEquipSwitchRequirements = function (item) { return item.equipRequirements.switches.every(id => $gameSwitches.value(id)); };
    // new: «state: x» (it must be on the actor) and «variable: 3 >= 10»
    GB.meetEquipStateRequirements = function (item) { return (item.equipRequirements.states || []).every(id => this.isStateAffected(id)); };
    GB.meetEquipVariableRequirements = function (item) { return (item.equipRequirements.variables || []).every(([id, op, n]) => P_compare($gameVariables.value(id), op, n)); };
    // new: with a two-handed weapon no shield; and no two-handed weapon over a shield that cannot come off
    GB.meetEquipHandsRequirements = function (item) {
        if (!this.isActor() || !item) return true;
        const base = baseOf(item);
        if (base.etypeId && P.twoHandedBlocks.indexOf(base.etypeId) >= 0 && !DataManager.isWeapon(item)) return !this.hasTwoHandedWeapon();
        if (DataManager.isWeapon(item) && base.twoHanded) return !this.equipSlots().some((t, i) => P.twoHandedBlocks.indexOf(t) >= 0 && this.isSlotCursed(i));
        return true;
    };
    GB.meetEquipUniqueRequirements = function (item) {
        if (this.equips().indexOf(item) < 0 || !item.equipRequirements.unique) return true;
        return !this.equips().some(o => o && (o.id === item.id || (o.baseItemId && item.baseItemId && o.baseItemId === item.baseItemId)));
    };
    GB.meetEquipEvalRequirements = function (item) {
        if (item.customEquipReqCondition === '') return true;
        let condition = true;
        const a = this, user = this, subject = this, b = this, target = this, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        const code = item.customEquipReqCondition;
        try { eval(code); } catch (e) { fail(e, code, 'EQUIP REQUIREMENT EVAL ERROR'); }
        return condition;
    };
    function P_compare(value, op, n) {
        switch (op) { case '>=': return value >= n; case '<=': return value <= n; case '>': return value > n; case '<': return value < n; default: return value === n; }
    }
    return { compare: P_compare, baseOf, onEquipScreen };
});

// ---- mv/compat.js
// What the plugins that stay look up from the two this one replaces: the Yanfly namespaces, their versions, the Imported
// flags and Yanfly.Param.* / Yanfly.Icon.*. Read under the names and with the kinds of value they always had; only the
// names, no code of those plugins. TEMPORARY, like PERPLO_CORE's: it goes with the last YEP plugin that asks.
PERPLO.Core.define('equip/compat', ['equip/params'], function (P) {
    const Y = window.Yanfly = window.Yanfly || {};
    Y.Param = Y.Param || {};
    Y.Icon = Y.Icon || {};
    Y.Util = Y.Util || {};
    Y.Equip = Y.Equip || {}; Y.Equip.version = 1.18;
    Y.EqReq = Y.EqReq || {}; Y.EqReq.version = 1.09;
    if (!Y.Util.toGroup) Y.Util.toGroup = v => v;
    if (!Y.Util.displayError) Y.Util.displayError = (e, code, message) => { console.log(message); console.log(code || 'NON-EXISTENT'); console.error(e); };
    Object.assign(Y.Param, {
        EquipTextAlign: P.align, EquipFinishCmd: P.finish, EquipRemoveText: P.removeText, EquipEmptyText: P.emptyText,
        EquipNonRemove: P.nonRemovable.slice(), EquipNonOptimized: P.nonOptimized.slice(),
        EqReqWindow: P.reqWindow, EqReqBTest: P.battleTestIgnore, EqReqTitle: P.reqTitle, EqReqNone: P.reqNone, EqReqPosColor: P.positive, EqReqNegColor: P.negative,
        EqReqAtLeast: P.atLeast, EqReqAtMost: P.atMost, EqReqClasses: P.drawClasses, EqReqClassStyle: P.classStyle, EqReqClassText: P.classText,
        EqReqSkills: P.drawSkills, EqReqSkillStyle: P.skillStyle, EqReqSkillText: P.skillText, EqReqSwitches: P.drawSwitches
    });
    Object.assign(Y.Icon, { RemoveEquip: P.removeIcon, EmptyEquip: P.emptyIcon });
    return Y;
});

// ---- mv/data.js
// The notes of the database, read once when it has loaded: the slots of each class (and of each actor, new), the parameters
// of the weapons and armors, their requirements, and what is new (sets, two hands, curses). The tags are read by
// logic/notes; here only where each one goes, in the same fields YEP_EquipCore and YEP_X_EquipRequirements used.
PERPLO.Core.define('equip/data', ['equip/params', 'equip/compat', 'equip/notes'], function (P, Y, N) {
    const each = (group, fn) => { for (let n = 1; n < group.length; n++) if (group[n]) fn(group[n], n); };
    // name (upper case) -> id of the pieces a requirement may name (the highest id of a name wins, as before)
    function nameTable(group) { const t = {}; each(group, (o, n) => { if (o.name && o.name.length > 0) t[o.name.toUpperCase()] = n; }); return t; }
    // every set with its bonuses, from every piece that writes them: {NAME: [{pieces, plus}]} (sorted by pieces)
    const sets = {};

    function process() {
        Y.ClassIdRef = Y.ClassIdRef || nameTable($dataClasses);
        Y.SkillIdRef = Y.SkillIdRef || nameTable($dataSkills);
        Y.StateIdRef = Y.StateIdRef || nameTable($dataStates);
        const refs = { classId: name => Y.ClassIdRef[name], skillId: name => Y.SkillIdRef[name], stateId: name => Y.StateIdRef[name] };
        each($dataClasses, o => {
            o.equipSlots = N.slots(o.note, $dataSystem.equipTypes);
            if (o.equipSlots.length <= 0) for (let i = 1; i < $dataSystem.equipTypes.length; i++) o.equipSlots.push(i); // every type, once
        });
        each($dataActors, o => { o.equipSlots = N.slots(o.note, $dataSystem.equipTypes); }); // none written: the class's
        [$dataWeapons, $dataArmors].forEach(group => each(group, o => {
            const p = N.params(o.note);
            Object.keys(p.plus).forEach(i => { o.params[i] = p.plus[i]; });
            o.parameterEval = p.parameterEval;
            Object.assign(o, N.requirements(o.note, refs), N.extras(o.note));
            o.setBonuses.forEach(b => { (sets[b.set] = sets[b.set] || []).push({ pieces: b.pieces, plus: b.plus }); });
        }));
        Object.keys(sets).forEach(k => sets[k].sort((a, b) => a.pieces - b.pieces));
    }
    // the database is read when it has loaded, once (a project that is read again keeps what it had)
    const prev = DataManager.isDatabaseLoaded;
    DataManager.isDatabaseLoaded = function () {
        if (!prev.apply(this, arguments)) return false;
        if (!Y._loaded_PERPLO_EQUIP_CORE) { process(); Y._loaded_PERPLO_EQUIP_CORE = true; }
        return true;
    };
    return { process, sets };
});

// ---- mv/params.js
// The parameters of PERPLO_EQUIP_CORE, read once as the user left them in the Plugin Manager. An empty or unreadable value
// gives the default; the names are the ones YEP_EquipCore and YEP_X_EquipRequirements used (they share none), so a project
// that had them keeps its values.
PERPLO.Core.define('equip/params', ['equip/format'], function (F) {
    const raw = (typeof PluginManager !== 'undefined' && PluginManager.parameters('PERPLO_EQUIP_CORE')) || {};
    const has = k => raw[k] !== undefined && String(raw[k]).trim() !== '';
    const str = (k, d) => (raw[k] === undefined ? d : String(raw[k]));
    const num = (k, d) => { const v = Number(raw[k]); return has(k) && Number.isFinite(v) ? v : d; };
    const bool = (k, d) => (has(k) ? F.flag(String(raw[k]).trim(), d) : d);
    return {
        // the list and its commands
        align: str('Text Align', 'center'), finish: str('Finish Command', 'Terminar'), removeText: str('Remove Text', 'Quitar'), removeIcon: num('Remove Icon', 16),
        emptyText: str('Empty Text', '<| VACÍO |>'), emptyIcon: num('Empty Icon', 16),
        nonRemovable: F.idList(str('Non-Removable Types', '1')), nonOptimized: F.idList(str('Non-Optimized Types', '5')),
        // the requirements window
        reqWindow: bool('Requirement Window', true), battleTestIgnore: bool('Battle Test Ignore', true),
        reqTitle: str('Requirement Title', 'Requisitos'), reqNone: str('No Requirement', 'Sin requisitos'),
        positive: num('Positive Color', 24), negative: num('Negative Color', 25),
        atLeast: str('At Least Text', '\\c[16]Mínimo %1:\\c[0] %2 (%3)'), atMost: str('At Most Text', '\\c[16]Máximo %1:\\c[0] %2 (%3)'),
        drawClasses: bool('Draw Classes', false), classStyle: num('Class Style', 0), classText: str('Class Text', 'Clase:'),
        drawSkills: bool('Draw Skills', true), skillStyle: num('Skill Style', 2), skillText: str('Skill Text', 'Habilidad:'), drawSwitches: bool('Draw Switches', true),
        // what is new
        twoHandedBlocks: F.idList(str('Two-Handed Blocks', '2')), setText: str('Set Text', 'Conjunto %1: %2/%3'), handsText: str('Hands Text', 'Dos manos: sin %1'),
        stateText: str('State Text', 'Estado:'), cursedText: str('Cursed Text', 'Maldito'), variableText: str('Variable Text', '%1 %2 %3')
    };
});

// ---- mv/scene.js
// The equipment screen: commands, the actor's status, the slots, the list, and at the lower right the comparison of
// parameters, the item's information (PERPLO_ITEMS_CORE) and the requirements, one at a time (left, right and Tab change which).
PERPLO.Core.define('equip/scene', ['equip/params', 'equip/compat', 'equip/windows'], function (P, Y, W) {
    const S = Scene_Equip.prototype;
    const wrap = (method, make) => { S[method] = make(S[method]); };
    // changing a piece keeps the rates of life and magic (and never kills)
    const keepRates = (scene, change) => {
        const actor = scene.actor(), hpRate = actor.hp / Math.max(1, actor.mhp), mpRate = actor.mp / Math.max(1, actor.mmp);
        change();
        const min = actor.isDead() ? 0 : 1;
        actor.setHp(Math.max(min, parseInt(actor.mhp * hpRate, 10)));
        actor.setMp(parseInt(actor.mmp * mpRate, 10));
    };
    const mvSetSlotId = W.setSlotId; // (windows.js made the window's own do nothing: the screen asks MV's)

    S.create = function () {
        Scene_MenuBase.prototype.create.call(this);
        this.createHelpWindow();
        this.createCommandWindow();
        this.createStatusWindow();
        this.createSlotWindow();
        this.createItemWindow();
        this.createCompareWindow();
        this._lowerRightVisibility = true;
        this.updateLowerRightWindows();
        this.refreshActor();
    };
    S.createCommandWindow = function () {
        this._commandWindow = new Window_EquipCommand(0, this._helpWindow.height, 240);
        this._commandWindow.setHelpWindow(this._helpWindow);
        this._commandWindow.setHandler('equip', this.commandEquip.bind(this));
        this._commandWindow.setHandler('optimize', this.commandOptimize.bind(this));
        this._commandWindow.setHandler('clear', this.commandClear.bind(this));
        this._commandWindow.setHandler('cancel', this.popScene.bind(this));
        this._commandWindow.setHandler('pagedown', this.nextActor.bind(this));
        this._commandWindow.setHandler('pageup', this.previousActor.bind(this));
        this.addWindow(this._commandWindow);
    };
    S.createStatusWindow = function () {
        const wx = this._commandWindow.width;
        this._statusWindow = new Window_SkillStatus(wx, this._helpWindow.height, Graphics.boxWidth - wx, this._commandWindow.height);
        this.addWindow(this._statusWindow);
    };
    S.createSlotWindow = function () {
        const wy = this._commandWindow.y + this._commandWindow.height;
        this._slotWindow = new Window_EquipSlot(0, wy, Graphics.boxWidth / 2, Graphics.boxHeight - wy);
        this._slotWindow.setHelpWindow(this._helpWindow);
        this._slotWindow.setHandler('ok', this.onSlotOk.bind(this));
        this._slotWindow.setHandler('cancel', this.onSlotCancel.bind(this));
        this.addWindow(this._slotWindow);
    };
    S.createItemWindow = function () {
        const wy = this._slotWindow.y;
        this._itemWindow = new Window_EquipItem(0, wy, Graphics.boxWidth / 2, Graphics.boxHeight - wy);
        this._itemWindow.setHelpWindow(this._helpWindow);
        this._itemWindow.setHandler('ok', this.onItemOk.bind(this));
        this._itemWindow.setHandler('cancel', this.onItemCancel.bind(this));
        this._slotWindow.setItemWindow(this._itemWindow);
        this.addWindow(this._itemWindow);
        this._itemWindow.hide();
    };
    S.createCompareWindow = function () {
        this._lowerRightWindows = [];
        const wx = this._itemWindow.width, wy = this._itemWindow.y;
        this._compareWindow = new Window_StatCompare(wx, wy, Graphics.boxWidth - wx, Graphics.boxHeight - wy);
        this._slotWindow.setStatusWindow(this._compareWindow);
        this._itemWindow.setStatusWindow(this._compareWindow);
        this.addWindow(this._compareWindow);
        this._lowerRightWindows.push(this._compareWindow);
        if (Imported.YEP_ItemCore && eval(Yanfly.Param.ItemSceneItem)) this.createItemInfoWindow();
        if (P.reqWindow) this.createRequirementWindow();
    };
    S.createItemInfoWindow = function () {
        const wx = this._itemWindow.width, wy = this._itemWindow.y;
        this._infoWindow = new Window_ItemInfo(wx, wy, Graphics.boxWidth - wx, this._itemWindow.height);
        this._slotWindow.setInfoWindow(this._infoWindow);
        this._itemWindow.setInfoWindow(this._infoWindow);
        this.addWindow(this._infoWindow);
        this._lowerRightWindows.push(this._infoWindow);
    };
    S.createRequirementWindow = function () {
        const wx = this._itemWindow.width, wy = this._itemWindow.y;
        this._requirementWindow = new Window_EquipRequirement(wx, wy, Graphics.boxWidth - wx, this._itemWindow.height);
        this._slotWindow.setRequirementWindow(this._requirementWindow);
        this._itemWindow.setRequirementWindow(this._requirementWindow);
        this.addWindow(this._requirementWindow);
        this._lowerRightWindows.push(this._requirementWindow);
    };

    wrap('refreshActor', prev => function () {
        prev.call(this);
        this._compareWindow.setActor(this.actor());
        if (this._requirementWindow) this._requirementWindow.setActor(this.actor());
    });
    // Optimize and Clear remember the rates, tell the actor which of the two is going on (the types that must stay, the ones
    // optimize ignores) and redraw everything; optimize also tells the requirements it is choosing
    wrap('commandOptimize', prev => function () {
        $gameTemp._optimizeEquipments = true;
        $gameTemp._optimizing = true;
        keepRates(this, () => prev.call(this));
        $gameTemp._optimizeEquipments = false;
        $gameTemp._optimizing = false;
        this._compareWindow.refresh();
        this._statusWindow.refresh();
        this.refreshActor();
        if (this._requirementWindow) this._requirementWindow.refresh();
    });
    wrap('commandClear', prev => function () {
        $gameTemp._clearEquipments = true;
        keepRates(this, () => prev.call(this));
        $gameTemp._clearEquipments = false;
        this._compareWindow.refresh();
        this._statusWindow.refresh();
        this.refreshActor();
        if (this._requirementWindow) this._requirementWindow.refresh();
    });
    wrap('onSlotOk', prev => function () {
        this._itemWindow._slotId = -1;
        mvSetSlotId.call(this._itemWindow, this._slotWindow.index());
        prev.call(this);
        this._itemWindow.show();
    });
    wrap('onSlotCancel', prev => function () {
        prev.call(this);
        if (this._infoWindow) this._infoWindow.setItem(null);
        this._compareWindow.setTempActor(null);
        if (this._requirementWindow) this._requirementWindow.setItem(null);
    });
    wrap('onItemOk', prev => function () {
        keepRates(this, () => prev.call(this));
        this._itemWindow.hide();
        this._statusWindow.refresh();
    });
    wrap('onItemCancel', prev => function () {
        prev.call(this);
        this._compareWindow.setTempActor(null);
        this._itemWindow.hide();
    });
    wrap('onActorChange', prev => function () {
        prev.call(this);
        this._compareWindow.setTempActor(null);
        if (this._infoWindow) this._infoWindow.setItem(null);
    });

    // the lower right: left, right and Tab (or a touch) bring the next of the windows there
    S.update = function () {
        Scene_MenuBase.prototype.update.call(this);
        if (this.isActive()) this.updateLowerRightWindowTriggers();
    };
    S.updateLowerRightWindowTriggers = function () {
        if (!this._lowerRightVisibility) return;
        if (Input.isRepeated('right')) this.shiftLowerRightWindows();
        else if (Input.isRepeated('left')) this.unshiftLowerRightWindows();
        else if (Input.isRepeated('tab') || this.isLowerWindowTouched()) this.shiftLowerRightWindows();
    };
    S.isLowerWindowTouched = function () {
        if (!TouchInput.isTriggered()) return false;
        const w = this._compareWindow;
        return TouchInput.x >= w.x && TouchInput.y >= w.y && TouchInput.x < w.x + w.width && TouchInput.y < w.y + w.height;
    };
    S.updateLowerRightWindows = function () {
        this._lowerRightWindows.forEach(win => { win.visible = false; });
        this._lowerRightWindows[0].visible = this._lowerRightVisibility;
    };
    S.shiftLowerRightWindows = function () {
        this._lowerRightWindows.push(this._lowerRightWindows.shift());
        this.updateLowerRightWindows();
        this.playLowerRightWindowSound();
    };
    S.unshiftLowerRightWindows = function () {
        this._lowerRightWindows.unshift(this._lowerRightWindows.pop());
        this.updateLowerRightWindows();
        this.playLowerRightWindowSound();
    };
    S.playLowerRightWindowSound = function () { if (this._lowerRightWindows.length > 1) SoundManager.playCursor(); };
    return {};
});

// ---- mv/windows.js
// The windows of the equipment screen: its commands, the slots, the list of what fits a slot, the comparison of parameters
// and the window of requirements (new: the sets, the hands and the curses say so there too).
PERPLO.Core.define('equip/windows', ['equip/params', 'equip/compat', 'equip/data', 'equip/actor'], function (P, Y, D, A) {
    const group = n => Y.Util.toGroup(n);
    const iconW = () => Window_Base._iconWidth;
    const inScene = () => A.onEquipScreen(); // (the windows of a piece's information and requirements follow the cursor there)

    // ---- the commands: Equip, Optimize, Clear and the finish one
    const C = Window_EquipCommand.prototype;
    C.windowWidth = () => 240;
    C.maxCols = () => 1;
    C.windowHeight = function () { return this.fittingHeight(this.numVisibleRows()); };
    C.numVisibleRows = () => 4;
    C.itemTextAlign = () => P.align;
    const makeCommandList = C.makeCommandList;
    C.makeCommandList = function () { makeCommandList.call(this); this.addCustomCommand(); this.addFinishCommand(); };
    C.addCustomCommand = function () {};
    C.addFinishCommand = function () { if (P.finish !== '') this.addCommand(P.finish, 'cancel'); };

    // ---- the slots: the type, then the piece or an empty one
    const S = Window_EquipSlot.prototype;
    const slotSetActor = S.setActor;
    S.setActor = function (actor) { this.setSlotNameWidth(actor); slotSetActor.call(this, actor); };
    S.refresh = function () { if (this._actor) this._actor.refresh(); Window_Selectable.prototype.refresh.call(this); };
    S.isEnabled = function (index) { return this._actor ? this._actor.isSlotChangeOk(index) : false; };
    S.drawItem = function (index) {
        if (!this._actor) return;
        const rect = this.itemRectForText(index);
        this.changeTextColor(this.systemColor());
        this.changePaintOpacity(this.isEnabled(index));
        const w1 = this._nameWidth;
        this.drawText(this.slotName(index), rect.x, rect.y, w1);
        const item = this._actor.equips()[index], w2 = rect.width - w1;
        if (item) this.drawItemName(item, rect.x + w1, rect.y, w2);
        else this.drawEmptySlot(rect.x + w1, rect.y, w2);
        this.changePaintOpacity(true);
    };
    S.setSlotNameWidth = function (actor) {
        if (!actor) return;
        this._nameWidth = 0;
        actor.equipSlots().forEach(type => { this._nameWidth = Math.max(this._nameWidth, this.textWidth($dataSystem.equipTypes[type] + ' ')); });
    };
    S.drawEmptySlot = function (wx, wy, ww) {
        this.changePaintOpacity(false);
        const ibw = iconW() + 4;
        this.resetTextColor();
        this.drawIcon(P.emptyIcon, wx + 2, wy + 2);
        this.drawText(P.emptyText, wx + ibw, wy, ww - ibw);
    };
    S.setInfoWindow = function (infoWindow) { this._infoWindow = infoWindow; this.update(); };
    // The list of what fits a slot and the slot itself ask the same thing when the cursor moves: the comparison with what
    // would be worn (YEP_EquipCore did it with the list's method for both, so the comparison is drawn on a slot too).
    const itemUpdateHelp = Window_EquipItem.prototype.updateHelp;
    S.updateHelp = function () {
        itemUpdateHelp.call(this);
        if (inScene() && this._infoWindow) this._infoWindow.setItem(this.item());
    };
    S.setRequirementWindow = function (target) { this._requirementWindow = target; this.update(); };
    const slotUpdateHelp = S.updateHelp;
    S.updateHelp = function () {
        slotUpdateHelp.call(this);
        if (inScene() && this._requirementWindow) this._requirementWindow.setItem(this.item());
    };

    // ---- the list of what fits a slot, with «Remove» first (not for the types that must stay)
    const L = Window_EquipItem.prototype;
    const setSlotId = L.setSlotId;
    L.maxCols = () => 1;
    L.setSlotId = function () {}; // the screen chooses it (Scene_Equip.onSlotOk), when the slot is chosen
    const includes = L.includes;
    L.includes = function (item) {
        if (item === null && this._actor && this._data.length > 0 && P.nonRemovable.indexOf(this._actor.equipSlots()[this._slotId]) >= 0) return false;
        return includes.call(this, item);
    };
    const isEnabled = L.isEnabled;
    L.isEnabled = function (item) {
        if (item === null && this._actor && P.nonRemovable.indexOf(this._actor.equipSlots()[this._slotId]) >= 0) return false;
        if (item !== null && this._actor && !this._actor.meetAllEquipRequirements(item)) return false;
        return isEnabled.call(this, item);
    };
    const drawItem = L.drawItem;
    L.drawItem = function (index) { if (this._data[index] === null) this.drawRemoveEquip(index); else drawItem.call(this, index); };
    L.drawRemoveEquip = function (index) {
        if (!this.isEnabled(null)) return;
        const rect = this.itemRect(index), ibw = iconW() + 4;
        rect.width -= this.textPadding();
        this.changePaintOpacity(true);
        this.resetTextColor();
        this.drawIcon(P.removeIcon, rect.x + 2, rect.y + 2);
        this.drawText(P.removeText, rect.x + ibw, rect.y, rect.width - ibw);
    };
    L.setInfoWindow = function (infoWindow) { this._infoWindow = infoWindow; this.update(); };
    L.updateHelp = function () {
        itemUpdateHelp.call(this);
        if (inScene() && this._infoWindow) this._infoWindow.setItem(this.item());
        if (inScene() && this._requirementWindow) this._requirementWindow.setItem(this.item());
    };
    L.setRequirementWindow = function (target) { this._requirementWindow = target; this.update(); };

    // ---- the comparison: each parameter now, an arrow, what it would be and the difference
    function Window_StatCompare() { this.initialize.apply(this, arguments); }
    window.Window_StatCompare = Window_StatCompare;
    const T = Window_StatCompare.prototype = Object.create(Window_Base.prototype);
    T.constructor = Window_StatCompare;
    T.initialize = function (wx, wy, ww, wh) {
        Window_Base.prototype.initialize.call(this, wx, wy, ww, wh);
        this._actor = null;
        this._tempActor = null;
        this.refresh();
    };
    T.createWidths = function () {
        this._paramNameWidth = 0;
        this._paramValueWidth = 0;
        this._arrowWidth = this.textWidth('→' + ' ');
        const buffer = this.textWidth(' ');
        for (let i = 0; i < 8; i++) {
            this._paramNameWidth = Math.max(this.textWidth(TextManager.param(i)), this._paramNameWidth);
            this._paramValueWidth = Math.max(this.textWidth(group(this._actor.paramMax(i))), this._paramValueWidth);
        }
        this._bonusValueWidth = this._paramValueWidth + this.textWidth('(+)') + buffer;
        this._paramNameWidth += buffer;
        if (this._paramNameWidth + this._paramValueWidth * 2 + this._arrowWidth + this._bonusValueWidth > this.contents.width) this._bonusValueWidth = 0;
    };
    T.setActor = function (actor) {
        if (this._actor === actor) return;
        this._actor = actor;
        this.createWidths();
        this.refresh();
    };
    T.refresh = function () {
        this.contents.clear();
        if (!this._actor) return;
        for (let i = 0; i < 8; i++) this.drawItem(0, this.lineHeight() * i, i);
    };
    T.setTempActor = function (tempActor) {
        if (this._tempActor === tempActor) return;
        this._tempActor = tempActor;
        this.refresh();
    };
    T.drawItem = function (x, y, paramId) {
        this.drawDarkRect(x, y, this.contents.width, this.lineHeight());
        this.drawParamName(y, paramId);
        this.drawCurrentParam(y, paramId);
        this.drawRightArrow(y);
        if (!this._tempActor) return;
        this.drawNewParam(y, paramId);
        this.drawParamDifference(y, paramId);
    };
    T.drawDarkRect = function (dx, dy, dw, dh) {
        this.changePaintOpacity(false);
        this.contents.fillRect(dx + 1, dy + 1, dw - 2, dh - 2, this.gaugeBackColor());
        this.changePaintOpacity(true);
    };
    T.drawParamName = function (y, paramId) {
        this.changeTextColor(this.systemColor());
        this.drawText(TextManager.param(paramId), this.textPadding(), y, this._paramNameWidth);
    };
    T.drawCurrentParam = function (y, paramId) {
        const x = this.contents.width - this.textPadding() - (this._paramValueWidth * 2 + this._arrowWidth + this._bonusValueWidth);
        this.resetTextColor();
        this.drawText(group(this._actor.param(paramId)), x, y, this._paramValueWidth, 'right');
    };
    T.drawRightArrow = function (y) {
        const x = this.contents.width - this.textPadding() - (this._paramValueWidth + this._arrowWidth + this._bonusValueWidth);
        this.changeTextColor(this.systemColor());
        this.drawText('→', x, y, this.textWidth('→' + ' '), 'center');
    };
    T.drawNewParam = function (y, paramId) {
        const x = this.contents.width - this.textPadding() - (this._paramValueWidth + this._bonusValueWidth);
        const value = this._tempActor.param(paramId), diff = value - this._actor.param(paramId);
        this.changeTextColor(this.paramchangeTextColor(diff));
        this.drawText(group(value), x, y, this._paramValueWidth, 'right');
    };
    T.drawParamDifference = function (y, paramId) {
        const x = this.contents.width - this.textPadding() - this._bonusValueWidth;
        const diff = this._tempActor.param(paramId) - this._actor.param(paramId);
        if (diff === 0) return;
        this.changeTextColor(this.paramchangeTextColor(diff));
        const text = group(diff);
        this.drawText(diff > 0 ? ' (+' + text + ')' : ' (' + text + ')', x, y, this._bonusValueWidth, 'left');
    };

    // ---- the requirements of the piece pointed at, in colour: what the actor has and what it needs
    function Window_EquipRequirement() { this.initialize.apply(this, arguments); }
    window.Window_EquipRequirement = Window_EquipRequirement;
    const R = Window_EquipRequirement.prototype = Object.create(Window_Base.prototype);
    R.constructor = Window_EquipRequirement;
    R.initialize = function (wx, wy, ww, wh) {
        Window_Base.prototype.initialize.call(this, wx, wy, ww, wh);
        this._actor = null;
        this._item = null;
        this.refresh();
    };
    R.setActor = function (actor) { if (this._actor === actor) return; this._actor = actor; this.refresh(); };
    R.setItem = function (item) { if (this._item === item) return; this._item = item; this.refresh(); };
    R.itemRect = function (index) {
        const rect = new Rectangle();
        rect.width = this.contents.width;
        rect.height = this.lineHeight();
        rect.x = 0;
        rect.y = index * rect.height;
        return rect;
    };
    R.drawDarkRect = T.drawDarkRect;
    R.refresh = function () {
        this.contents.clear();
        this.checkActor();
        if (!this._actor) return;
        const length = Math.ceil(this.contents.height / this.lineHeight());
        for (let i = 0; i < length; i++) this.drawItem(i);
        if (!this._item) return;
        const dy = this.drawRequirementTitle();
        if (this.drawRequirements(dy) === dy) this.drawNoRequirements(dy);
    };
    R.checkActor = function () { if (!this._actor) this.setActor(SceneManager._scene._actor); };
    R.drawItem = function (index) {
        const rect = this.itemRect(index);
        this.drawDarkRect(rect.x, rect.y, rect.width, rect.height);
    };
    R.drawRequirementTitle = function () {
        this.resetFontSettings();
        this.changeTextColor(this.systemColor());
        this.drawText(P.reqTitle, 0, 0, this.contents.width, 'center');
        return this.lineHeight();
    };
    R.getRequirements = function () {
        let r = this._item.equipRequirements;
        if (!r && this._item.baseItemId) r = this._item.equipRequirements = DataManager.getBaseItem(this._item).equipRequirements;
        return r;
    };
    R.drawRequirements = function (dy) {
        if (!this.getRequirements()) return dy;
        if (P.drawClasses) dy = this.drawClassRequirements(dy);
        dy = this.drawLevelRequirements(dy);
        dy = this.drawParamRequirements(dy);
        if (P.drawSkills) dy = this.drawSkillRequirements(dy);
        if (P.drawSwitches) dy = this.drawSwitchRequirements(dy);
        dy = this.drawExtraRequirements(dy);
        return this.drawCustomText(dy);
    };
    // the classes (an icon, a name or both) the piece asks for, dim the ones the actor is not
    R.drawClassRequirements = function (dy) {
        const classes = this._item.equipRequirements.classes;
        if (classes.length <= 0) return dy;
        const current = this._actor.currentClass().id;
        let ww = this.contents.width - this.textPadding();
        this.resetFontSettings();
        this.changePaintOpacity(true);
        this.changeTextColor(this.systemColor());
        this.drawText(P.classText, this.textPadding(), dy, ww);
        const dx = this.textWidth(P.classText) + this.textPadding();
        ww -= dx;
        this.changeTextColor(this.normalColor());
        classes.forEach(id => { this.changePaintOpacity(id === current); this.drawText($dataClasses[id].name, dx, dy, ww); dy += this.lineHeight(); });
        return dy;
    };
    const fmt = (template, ...args) => String(template).replace(/%([0-9]+)/g, (s, n) => args[Number(n) - 1]);
    // «Minimum x: 3 (2)»: the colour says whether the actor reaches it; drawn as text with codes
    const rule = (template, name, need, have, ok) => {
        const color = '\\c[' + (ok ? P.positive : P.negative) + ']';
        return fmt(template, name, group(need), color + group(have) + '\\c[0]');
    };
    R.drawLevelRequirements = function (dy) {
        this.resetFontSettings();
        this.changePaintOpacity(true);
        const r = this._item.equipRequirements, level = this._actor.level;
        if (r.atLeast[8] > 0) { this.drawTextEx(rule(P.atLeast, TextManager.level, r.atLeast[8], level, level >= r.atLeast[8]), this.textPadding(), dy); dy += this.lineHeight(); }
        if (r.atMost[8] > 0) { this.drawTextEx(rule(P.atMost, TextManager.level, r.atMost[8], level, level <= r.atMost[8]), this.textPadding(), dy); dy += this.lineHeight(); }
        return dy;
    };
    R.drawParamRequirements = function (dy) {
        this.resetFontSettings();
        this.changePaintOpacity(true);
        const r = this._item.equipRequirements;
        for (let i = 0; i < 8; i++) {
            const have = this._actor.paramBase(i) + this._actor.paramPlus(i);
            if (r.atLeast[i] > 0) { this.drawTextEx(rule(P.atLeast, TextManager.param(i), r.atLeast[i], have, have >= r.atLeast[i]), this.textPadding(), dy); dy += this.lineHeight(); }
            if (r.atMost[i] > 0) { this.drawTextEx(rule(P.atMost, TextManager.param(i), r.atMost[i], have, have <= r.atMost[i]), this.textPadding(), dy); dy += this.lineHeight(); }
        }
        return dy;
    };
    // a list of ids as a label and (by style: 0 name, 1 icon, 2 icon and name) each one, dim when `has(id)` is false
    R.drawIdRequirements = function (dy, ids, label, style, table, has) {
        if (ids.length <= 0) return dy;
        let ww = this.contents.width - this.textPadding(), dx;
        this.resetFontSettings();
        this.changePaintOpacity(true);
        this.changeTextColor(this.systemColor());
        this.drawText(label, this.textPadding(), dy, ww);
        dx = this.textWidth(label) + this.textPadding();
        ww -= dx;
        if (style === 1) {
            const start = dx;
            ids.forEach(id => {
                if (dx + Window_Base._iconHeight > this.contents.width) { dy += this.lineHeight(); dx = start; }
                this.changePaintOpacity(has(id));
                this.drawIcon(table[id].iconIndex, dx, dy + 2);
                dx += Window_Base._iconHeight;
            });
            dy += this.lineHeight();
        } else if (style === 2) {
            ids.forEach(id => { this.changePaintOpacity(has(id)); this.drawItemName(table[id], dx, dy, ww); dy += this.lineHeight(); });
        } else {
            this.changeTextColor(this.normalColor());
            ids.forEach(id => { this.changePaintOpacity(has(id)); this.drawText(table[id].name, dx, dy, ww); dy += this.lineHeight(); });
        }
        return dy;
    };
    R.drawSkillRequirements = function (dy) {
        return this.drawIdRequirements(dy, this._item.equipRequirements.skills, P.skillText, P.skillStyle, $dataSkills, id => this._actor.isLearnedSkill(id));
    };
    R.drawSwitchRequirements = function (dy) {
        this.resetFontSettings();
        this.changePaintOpacity(true);
        this._item.equipRequirements.switches.forEach(sw => {
            this.changePaintOpacity($gameSwitches.value(sw));
            this.drawTextEx($dataSystem.switches[sw].replace(/<<(.*?)>>/i, ''), this.textPadding(), dy);
            dy += this.lineHeight();
        });
        this.changePaintOpacity(true);
        return dy;
    };
    // new: the states, the variables, the hands, the curse and the set of the piece
    R.drawExtraRequirements = function (dy) {
        const r = this._item.equipRequirements, base = A.baseOf(this._item);
        dy = this.drawIdRequirements(dy, r.states || [], P.stateText, 2, $dataStates, id => this._actor.isStateAffected(id));
        (r.variables || []).forEach(([id, op, n]) => {
            const ok = A.compare($gameVariables.value(id), op, n), name = ($dataSystem.variables[id] || 'Variable ' + id).replace(/<<(.*?)>>/i, '');
            this.resetFontSettings();
            this.changePaintOpacity(ok);
            this.drawTextEx(fmt(P.variableText, name, op === '===' ? '=' : op, group(n)), this.textPadding(), dy);
            dy += this.lineHeight();
        });
        this.changePaintOpacity(true);
        if (base.twoHanded) dy = this.drawInfoLine(dy, fmt(P.handsText, $dataSystem.equipTypes[P.twoHandedBlocks[0]] || ''), this.systemColor());
        else if (this._item.etypeId && P.twoHandedBlocks.indexOf(this._item.etypeId) >= 0 && DataManager.isArmor(this._item) && this._actor.hasTwoHandedWeapon) {
            const free = !this._actor.hasTwoHandedWeapon();
            if (!free) dy = this.drawInfoLine(dy, fmt(P.handsText, $dataSystem.equipTypes[this._item.etypeId] || ''), this.textColor(P.negative));
        }
        if (base.cursed) dy = this.drawInfoLine(dy, P.cursedText, this.textColor(P.negative));
        return base.set ? this.drawSetInfo(dy, base) : dy;
    };
    R.drawInfoLine = function (dy, text, color) {
        this.resetFontSettings();
        this.changePaintOpacity(true);
        this.changeTextColor(color);
        this.drawText(text, this.textPadding(), dy, this.contents.width - this.textPadding() * 2);
        return dy + this.lineHeight();
    };
    // «Conjunto Dragón: 2/3» and, under it, what each bonus gives (lit when reached)
    R.drawSetInfo = function (dy, base) {
        const sets = D.sets[base.set] || [], worn = this._actor.equippedSets()[base.set] || 0;
        const total = $dataWeapons.concat($dataArmors).filter(o => o && o.set === base.set && !o.baseItemId).length;
        dy = this.drawInfoLine(dy, fmt(P.setText, base.setName, worn, total), this.systemColor());
        sets.forEach(b => {
            const text = Object.keys(b.plus).map(i => TextManager.param(Number(i)) + ' ' + (b.plus[i] > 0 ? '+' : '') + b.plus[i]).join(', ');
            this.changePaintOpacity(worn >= b.pieces);
            this.drawText(b.pieces + ': ' + text, this.textPadding() * 2, dy, this.contents.width - this.textPadding() * 3);
            dy += this.lineHeight();
        });
        this.changePaintOpacity(true);
        return dy;
    };
    R.drawCustomText = function (dy) {
        if (this._item.customEquipReqText === '') return dy;
        this.resetFontSettings();
        this.changePaintOpacity(true);
        let text = '';
        const a = this._actor, user = a, subject = a, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        const code = this._item.customEquipReqText;
        try { eval(code); } catch (e) { Y.Util.displayError(e, code, 'EQUIP CUSTOM TEXT ERROR'); }
        this.drawTextEx(text, this.textPadding(), dy);
        return dy + this.lineHeight();
    };
    R.drawNoRequirements = function (dy) {
        this.resetFontSettings();
        this.changePaintOpacity(true);
        this.changeTextColor(this.normalColor());
        dy += this.lineHeight();
        this.drawText(P.reqNone, 0, dy, this.contents.width, 'center');
        return dy;
    };
    return { setSlotId, Window_StatCompare, Window_EquipRequirement };
});

// ---- boot.js
// PERPLO_EQUIP_CORE needs PERPLO_CORE (its module registry and PERPLO.provide), which goes before it, and takes the place of
// YEP_EquipCore and its extension (it cannot live beside them: both would make the same slots and the same screen).
(function () {
    'use strict';
    if (typeof Game_Map === 'undefined') return;
    if (!window.PERPLO || !PERPLO.Core) throw new Error('PERPLO_EQUIP_CORE: falta PERPLO_CORE (va antes en el Gestor de plugins).');
    if (Imported.YEP_EquipCore) throw new Error('PERPLO_EQUIP_CORE sustituye a YEP_EquipCore y a YEP_X_EquipRequirements: apágalos.');
    ['equip/params', 'equip/compat', 'equip/data', 'equip/actor', 'equip/windows', 'equip/scene'].forEach(PERPLO.Core.require);
    // the names the plugins that stay look for, once everything they call is there
    Imported.PERPLO_EQUIP_CORE = '1.1.1';
    ['YEP_EquipCore', 'YEP_X_EquipRequirements'].forEach(name => { Imported[name] = true; });
    PERPLO.provide('PERPLO_EQUIP_CORE', '1.1.1', 1, ['equip.slots', 'equip.requirements', 'equip.sets', 'equip.twoHanded', 'equip.curses', 'equip.screen']);
})();
