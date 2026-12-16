//=============================================================================
// PERPLO_SKILLS_CORE.js
//=============================================================================

/*:
 * @plugindesc v1.1.0 - Habilidades de la suite PERPLO: costes de PV, PM y PT, condiciones, costes en objetos y usos limitados.
 * @author PERPLO™
 *
 * @param GrupoGeneral
 * @text ════════ LISTA DE HABILIDADES ════════
 * @desc Cómo se ve la lista de habilidades y qué sitio dejan los costes entre sí.
 * @default
 *
 * @param Cost Padding
 * @parent GrupoGeneral
 * @text Espacio entre costes
 * @type number
 * @min 0
 * @desc Píxeles entre un coste y el siguiente.
 * @default 4
 *
 * @param Command Alignment
 * @parent GrupoGeneral
 * @text Alineación de los tipos
 * @type select
 * @option Izquierda
 * @value left
 * @option Centro
 * @value center
 * @option Derecha
 * @value right
 * @desc Dónde va el texto de la ventana de tipos de habilidad.
 * @default center
 *
 * @param Window Columns
 * @parent GrupoGeneral
 * @text Columnas de la lista
 * @type number
 * @min 1
 * @desc Cuántas columnas tiene la ventana de habilidades.
 * @default 2
 *
 * @param GrupoPV
 * @text ════════ COSTE EN VIDA ════════
 * @desc Cómo se escribe en la lista lo que una habilidad cuesta en vida.
 * @default
 *
 * @param HP Format
 * @parent GrupoPV
 * @text Formato
 * @desc Cómo se escribe el coste: %1 es la cantidad y %2 el nombre del recurso.
 * @default %1%2
 *
 * @param HP Font Size
 * @parent GrupoPV
 * @text Tamaño del texto
 * @type number
 * @min 1
 * @desc Tamaño de letra del coste.
 * @default 20
 *
 * @param HP Text Color
 * @parent GrupoPV
 * @text Color del texto
 * @type number
 * @min 0
 * @desc Número de color de la paleta de las ventanas.
 * @default 18
 *
 * @param HP Icon
 * @parent GrupoPV
 * @text Icono
 * @type number
 * @min 0
 * @desc Icono que va junto al coste. 0: sin icono.
 * @default 162
 *
 * @param GrupoPM
 * @text ════════ COSTE EN MAGIA ════════
 * @desc Cómo se escribe en la lista lo que una habilidad cuesta en magia.
 * @default
 *
 * @param MP Format
 * @parent GrupoPM
 * @text Formato
 * @desc Cómo se escribe el coste: %1 es la cantidad y %2 el nombre del recurso.
 * @default %1%2
 *
 * @param MP Font Size
 * @parent GrupoPM
 * @text Tamaño del texto
 * @type number
 * @min 1
 * @desc Tamaño de letra del coste.
 * @default 20
 *
 * @param MP Text Color
 * @parent GrupoPM
 * @text Color del texto
 * @type number
 * @min 0
 * @desc Número de color de la paleta de las ventanas.
 * @default 23
 *
 * @param MP Icon
 * @parent GrupoPM
 * @text Icono
 * @type number
 * @min 0
 * @desc Icono que va junto al coste. 0: sin icono.
 * @default 165
 *
 * @param GrupoPT
 * @text ════════ COSTE EN TP ════════
 * @desc Cómo se escribe en la lista lo que una habilidad cuesta en TP.
 * @default
 *
 * @param TP Format
 * @parent GrupoPT
 * @text Formato
 * @desc Cómo se escribe el coste: %1 es la cantidad y %2 el nombre del recurso.
 * @default %1%2
 *
 * @param TP Font Size
 * @parent GrupoPT
 * @text Tamaño del texto
 * @type number
 * @min 1
 * @desc Tamaño de letra del coste.
 * @default 20
 *
 * @param TP Text Color
 * @parent GrupoPT
 * @text Color del texto
 * @type number
 * @min 0
 * @desc Número de color de la paleta de las ventanas.
 * @default 29
 *
 * @param TP Icon
 * @parent GrupoPT
 * @text Icono
 * @type number
 * @min 0
 * @desc Icono que va junto al coste. 0: sin icono.
 * @default 164
 *
 * @param GrupoUsos
 * @text ════════ USOS LIMITADOS ════════
 * @desc Habilidades que solo se pueden usar un número de veces hasta que el personaje se cura del todo.
 * @default
 *
 * @param Limited Use Icon
 * @parent GrupoUsos
 * @text Icono de los usos
 * @type number
 * @min 0
 * @desc Icono junto a los usos que quedan. 0: sin icono.
 * @default 160
 *
 * @param Uses Font Size
 * @parent GrupoUsos
 * @text Tamaño del texto
 * @type number
 * @min 1
 * @desc Tamaño de letra de los usos.
 * @default 20
 *
 * @param Uses Text Color
 * @parent GrupoUsos
 * @text Color del texto
 * @type number
 * @min 0
 * @desc Número de color de la paleta de las ventanas.
 * @default 0
 *
 * @param Cost Format
 * @parent GrupoUsos
 * @text Formato
 * @desc Cómo se escriben los usos: %1 son los que quedan y %2 el máximo. Vacío: no se escriben.
 * @default %1/%2
 *
 * @param Empty Icon
 * @parent GrupoUsos
 * @text Icono de «agotada»
 * @type number
 * @min 0
 * @desc Icono de una habilidad sin usos. 0: sin icono.
 * @default 168
 *
 * @param Empty Text
 * @parent GrupoUsos
 * @text Texto de «agotada»
 * @desc Lo que dice la lista de una habilidad sin usos.
 * @default Vacía
 *
 * @param Absolute Max
 * @parent GrupoUsos
 * @text Máximo absoluto
 * @type number
 * @min 1
 * @desc Los usos máximos de una habilidad nunca pasan de este número, sumen lo que sumen los estados y el equipo.
 * @default 100
 *
 * @param Bypass Limits
 * @parent GrupoUsos
 * @text Habilidades sin límite
 * @desc Números de habilidad que nunca tienen límite de usos, separados por espacios (ataque, guardia…).
 * @default 1 2 3 4 5 6 7
 *
 * @param Bypass List
 * @parent GrupoUsos
 * @text Habilidades sin límite (lista)
 * @type skill[]
 * @desc Más habilidades que nunca tienen límite, escogidas de la lista.
 * @default []
 *
 * @param Limit All Skills
 * @parent GrupoUsos
 * @text Limitar todas
 * @type boolean
 * @on Sí
 * @off No
 * @desc Si todas las habilidades tienen límite de usos sin que lo diga su nota.
 * @default false
 *
 * @param Limit Charges
 * @parent GrupoUsos
 * @text Usos por defecto
 * @type number
 * @min 0
 * @desc Cuántos usos tiene una habilidad limitada que no dice los suyos.
 * @default 2
 *
 * @param Recover All
 * @parent GrupoUsos
 * @text Se recuperan al curar
 * @type boolean
 * @on Sí
 * @off No
 * @desc Si los usos vuelven al curar del todo al personaje (se puede cambiar por habilidad).
 * @default true
 *
 * @param GrupoObjetos
 * @text ════════ COSTE EN OBJETOS ════════
 * @desc Habilidades que gastan objetos, armas o armaduras de la mochila.
 * @default
 *
 * @param Cost Style
 * @parent GrupoObjetos
 * @text Estilo
 * @type select
 * @option No se dibuja
 * @value 0
 * @option Icono y cantidad a un lado
 * @value 1
 * @option Icono y cantidad debajo
 * @value 2
 * @desc Cómo se dibuja el coste en objetos en la lista.
 * @default 2
 *
 * @param Item Cost Font Size
 * @parent GrupoObjetos
 * @text Tamaño del texto
 * @type number
 * @min 1
 * @desc Tamaño de letra de la cantidad.
 * @default 20
 *
 * @param Amount Format
 * @parent GrupoObjetos
 * @text Formato
 * @desc Cómo se escribe la cantidad: %1 lo que cuesta y %2 lo que hay en la mochila.
 * @default ×%1
 *
 * @param Amount Y Buffer
 * @parent GrupoObjetos
 * @text Ajuste vertical
 * @type number
 * @min -50
 * @desc Píxeles que baja el texto de la cantidad respecto al icono.
 * @default 4
 *
 * @help
 * ============================================================================
 * Qué hace
 * ============================================================================
 *
 * Una habilidad puede costar vida, magia y TP (una cantidad, un porcentaje del
 * máximo o lo que diga un trozo de código), gastar objetos, armas o armaduras de
 * la mochila, tener un número de usos, esconderse según el momento o lo que el
 * personaje sabe y pedir una condición de código. La lista de habilidades
 * escribe cada coste a la derecha de la habilidad.
 * Sustituye a YEP_SkillCore, YEP_X_LimitedSkillUses y YEP_X_SkillCostItems
 * (apágalos): lee las mismas etiquetas con el mismo significado, así que una base
 * de datos escrita para ellos sigue funcionando. Va después de PERPLO_CORE y
 * PERPLO_ITEMS_CORE, y antes de los plugins que le piden los nombres de siempre.
 *
 * ============================================================================
 * Etiquetas de las habilidades
 * ============================================================================
 *
 *   <MP Cost: 7>   <MP Cost: 25%>      (igual con TP y HP)
 *   <Custom MP Cost> … </Custom MP Cost>   El código cambia "cost" (igual TP, HP)
 *   <Hide in Battle>  <Hide in Field>
 *   <Hide if Learned Skill: 1, 2>   o   <Hide if Learned Skill: 17 to 20>
 *   <Custom Show Eval> … </Custom Show Eval>        "visible = …"
 *   <Custom Requirement> … </Custom Requirement>    "value = …"
 *   <Custom Execution> … </Custom Execution>        al pagar el coste
 *   <Cost Display Eval> … </Cost Display Eval>      al dibujar la lista
 *   <Custom Cost Display> … </Custom Cost Display>  texto propio en la lista
 *   <Before Eval>  <Pre-Damage Eval>  <Post-Damage Eval>  <After Eval>
 *       Código que corre alrededor de una acción (también en objetos).
 *   <Item 11 Cost: 2>  <Weapon 4 Cost: 1>  <Armor 1 Cost: 1>  <Item Cost: 2 Poción>
 *   <Custom Item 11 Cost> … </Custom Item 11 Cost>  (el código cambia "cost")
 *   <Limit Uses: 3>  <Unlimited Use>  <Recover All Uses>  <Not Recover All Uses>
 *   <Global Limited Uses: +1>  <Stype 1 Limited Uses: +1>  <Skill 3 Limited Uses: -1>
 *       Lo que una habilidad u objeto da (o quita) a los usos de quien alcanza.
 *
 * En actores, clases, enemigos, armas, armaduras y estados:
 *
 *   <Item 11 Cost: +1>  <Item 11 Cost: 50%>  <Replace Item 11 Cost: Item 12>
 *   <Global Use Max: +1>  <Stype 1 Use Max: +1>  <Skill 3 Use Max: +2>
 *   <Custom Global Use Max> … </Custom Global Use Max>   (el código cambia "value")
 *
 * El código de las etiquetas puede usar a, user, subject, b (el objetivo), s
 * (interruptores) y v (variables).
 *
 * ============================================================================
 * Ejemplos en el mapa de pruebas
 * ============================================================================
 *
 * En la base de datos de SAOR DOMINA hay siete habilidades «Prueba: …» (números
 * 20 a 26) con sus etiquetas escritas en la nota, para verlas en el editor de
 * RPG Maker: vida como coste, un 25 % de la magia, un objeto (Mango), tres usos,
 * una condición de código, un coste que calcula el código y una que se esconde.
 * El mapa de pruebas las enseña al grupo (Enter > Magia, y se ponen en Y e I).
 *
 * ============================================================================
 * Para otros plugins
 * ============================================================================
 *
 * Declara Imported.YEP_SkillCore, YEP_X_LimitedSkillUses y YEP_X_SkillCostItems,
 * Yanfly.Skill / LSU / SCI .version, los Yanfly.Param.SCC*, LSU* y SCI* y los
 * Yanfly.Icon.* de siempre, Yanfly.Util.getRange, y los métodos de los
 * combatientes y de Window_SkillList con sus nombres (skillHpCost, skillMpCost,
 * skillTpCost, meetsSkillConditions, canPaySkillCost, paySkillCost,
 * skillItemCost, isSkillLimitedUse, skillLimitedUseCurrent, drawSkillCost…).
 * No hace: cambiar qué medidor sale en cada barra del actor (Gauge1…), el
 * medidor de un objeto, ni dar usos al ganar, huir o perder un combate (el juego
 * no tiene combates por turnos).
 */

// ---- logic/format.js
// Small text rules of the skills (no MV here, so each one is tested): MV's «%1» formatting and the readers of the parameters.
PERPLO.Core.define('skills/format', [], function () {
    // «%n» takes the n-th argument (as MV's String.format; a missing one reads «undefined», as there)
    const format = (template, ...args) => String(template).replace(/%([0-9]+)/g, (s, n) => args[Number(n) - 1]);
    // A parameter that says true or false in the Plugin Manager («true», true, «false»...); anything else, the default.
    const flag = (value, def) => (value === true || value === 'true' ? true : value === false || value === 'false' ? false : def);
    // «1 2 3» and «[4, 5]» (the list of the Plugin Manager): the ids in them, each once and above 0.
    const idList = (spaced, json) => {
        const out = [];
        const add = n => { n = parseInt(n, 10); if (n > 0 && out.indexOf(n) < 0) out.push(n); };
        String(spaced || '').split(/\s+/).forEach(add);
        let data = [];
        try { data = JSON.parse(json || '[]'); } catch (e) { data = []; }
        (Array.isArray(data) ? data : []).forEach(add);
        return out;
    };
    return { format, flag, idList };
});

// ---- logic/notes.js
// The note tags of skills and of what changes them, read from their text with no RPG Maker in sight (so they can be tested
// alone). The tags are the ones YEP_SkillCore, YEP_X_LimitedSkillUses and YEP_X_SkillCostItems read, with the same spelling
// and meaning, so a database written for them keeps working. Each reader gives back an object of fields (what the game
// puts on the database entry); a field a tag did not mention is not in it (or is its empty value, where a plain empty one
// is what the game expects).
PERPLO.Core.define('skills/notes', [], function () {
    const lines = note => String(note || '').split(/[\r\n]+/);
    // «x to y» (or «x through y»), both ends in: [x … y]
    const range = (a, b) => { const out = []; for (let n = a; n <= b; n++) out.push(n); return out; };
    const ids = text => (String(text).match(/\d+/g) || []).map(Number);
    const TYPES = ['ITEM', 'WEAPON', 'ARMOR'];

    // -- costs, conditions and code (what a skill says of itself) --------------------------------------------------------
    // <MP Cost: 7> <MP Cost: 25%> (the same for TP and HP) · <Hide in Battle> <Hide in Field> <Hide if Learned Skill: 1, 2>
    // · blocks of code: <Custom MP|TP|HP Cost> (cost), <Custom Show Eval> (visible), <Custom Requirement> (value),
    // <Custom Execution> (when paid), <Cost Display Eval> and <Custom Cost Display> (what the list shows).
    const BLOCKS = [
        ['hpCostEval', /<(?:HP COST EVAL|custom hp cost)>/i, /<\/(?:HP COST EVAL|custom hp cost)>/i],
        ['mpCostEval', /<(?:MP COST EVAL|custom mp cost)>/i, /<\/(?:MP COST EVAL|custom mp cost)>/i],
        ['tpCostEval', /<(?:TP COST EVAL|custom tp cost)>/i, /<\/(?:TP COST EVAL|custom tp cost)>/i],
        ['requireEval', /<(?:EVAL REQUIREMENT|custom requirement)>/i, /<\/(?:EVAL REQUIREMENT|custom requirement)>/i],
        ['executeEval', /<(?:EVAL EXECUTION|custom execution)>/i, /<\/(?:EVAL EXECUTION|custom execution)>/i],
        ['costdisplayEval', /<(?:COST DISPLAY EVAL|display cost eval)>/i, /<\/(?:COST DISPLAY EVAL|display cost eval)>/i],
        ['customCostText', /<(?:CUSTOM COST DISPLAY|custom display cost)>/i, /<\/(?:CUSTOM COST DISPLAY|custom display cost)>/i],
        ['costShowEval', /<CUSTOM SHOW EVAL>/i, /<\/CUSTOM SHOW EVAL>/i]
    ];
    function costs(note) {
        const o = { hpCost: 0, hpCostPer: 0, mpCostPer: 0, tpCostPer: 0, hideInBattle: false, hideInField: false, hideIfLearnedSkill: [],
            hpCostEval: '', mpCostEval: '', tpCostEval: '', requireEval: '', executeEval: '', costdisplayEval: '', costShowEval: '', customCostText: '' };
        let mode = null;
        lines(note).forEach(line => {
            let m;
            if ((m = /<(?:MP COST):[ ](\d+)>/i.exec(line))) o.mpCost = parseInt(m[1], 10);
            else if ((m = /<(?:MP COST):[ ](\d+)([%％])>/i.exec(line))) o.mpCostPer = parseFloat(m[1]) * 0.01;
            else if ((m = /<(?:TP COST):[ ](\d+)>/i.exec(line))) o.tpCost = parseInt(m[1], 10);
            else if ((m = /<(?:TP COST):[ ](\d+)([%％])>/i.exec(line))) o.tpCostPer = parseFloat(m[1]) * 0.01;
            else if ((m = /<(?:HP COST):[ ](\d+)>/i.exec(line))) o.hpCost = parseInt(m[1], 10);
            else if ((m = /<(?:HP COST):[ ](\d+)([%％])>/i.exec(line))) o.hpCostPer = parseFloat(m[1]) * 0.01;
            else if ((m = /<(?:HIDE IF LEARNED SKILL):[ ]*(\d+(?:\s*,\s*\d+)*)>/i.exec(line))) o.hideIfLearnedSkill = o.hideIfLearnedSkill.concat(ids(m[1]));
            else if ((m = /<(?:HIDE IF LEARNED SKILL):[ ](\d+)[ ](?:THROUGH|to)[ ](\d+)>/i.exec(line))) o.hideIfLearnedSkill = o.hideIfLearnedSkill.concat(range(parseInt(m[1], 10), parseInt(m[2], 10)));
            else if (/<(?:HIDE IN BATTLE|hide during battle)>/i.test(line)) o.hideInBattle = true;
            else if (/<(?:HIDE IN FIELD|hide during field)>/i.test(line)) o.hideInField = true;
            else {
                const open = BLOCKS.find(b => b[1].test(line)), close = BLOCKS.find(b => b[2].test(line));
                if (open) mode = open[0];
                else if (close) mode = null;
                else if (mode) o[mode] += mode === 'customCostText' ? line : line + '\n'; // (the text is one line: no break between its lines)
            }
        });
        return o;
    }

    // the code that runs around an effect (a skill's or an item's): <Before Eval>, <Pre-Damage Eval>, <Post-Damage Eval>, <After Eval>
    const PHASES = [['customBeforeEval', 'BEFORE EVAL'], ['customPreDamageEval', 'PRE-DAMAGE EVAL'], ['customPostDamageEval', 'POST-DAMAGE EVAL'], ['customAfterEval', 'AFTER EVAL']];
    function phases(note) {
        const o = { customBeforeEval: '', customPreDamageEval: '', customPostDamageEval: '', customAfterEval: '' };
        let mode = null;
        lines(note).forEach(line => {
            const open = PHASES.find(p => new RegExp('<(?:' + p[1] + ')>', 'i').test(line)), close = PHASES.find(p => new RegExp('<\\/(?:' + p[1] + ')>', 'i').test(line));
            if (open) mode = open[0];
            else if (close) mode = null;
            else if (mode) o[mode] += line + '\n';
        });
        return o;
    }

    // -- costs in objects ------------------------------------------------------------------------------------------------
    // refs.find(NAME) gives {type: 'ITEM'|'WEAPON'|'ARMOR', id} for the name (the highest id of the first kind that has it,
    // items then weapons then armors) or null; refs.independent(type, id) whether that piece is a copy of its own (it cannot
    // be a cost: the game could not tell which one to take).
    // On a skill: <Item 11 Cost: 2> <Weapon 4 Cost: 1> <Armor 1 Cost: 1> <Item Cost: 2 Potion> and code
    // <Custom Item 11 Cost> … </Custom Item 11 Cost> (also Weapon, Armor and <Custom Item Cost: name>). {useItemCost,
    // useWeaponCost, useArmorCost}: lists of [id, amount, code].
    function itemCosts(note, refs) {
        const o = { useItemCost: [], useWeaponCost: [], useArmorCost: [] };
        const put = (type, id, cost, code) => {
            if (!type || !id || refs.independent(type, id)) return;
            o['use' + type[0] + type.slice(1).toLowerCase() + 'Cost'].push([id, cost, code]);
        };
        let code = '', mode = false;
        lines(note).forEach(line => {
            let m;
            if ((m = /<(ITEM|WEAPON|ARMOR)[ ](\d+)[ ]COST:[ ](\d+)>/i.exec(line))) put(m[1].toUpperCase(), parseInt(m[2], 10), parseInt(m[3], 10), '');
            else if ((m = /<ITEM COST:[ ](\d+)[ ](.*)>/i.exec(line))) { const r = refs.find(String(m[2]).toUpperCase()); if (r) put(r.type, r.id, parseInt(m[1], 10), ''); }
            else if (/<CUSTOM (?:ITEM|WEAPON|ARMOR)[ ](\d+)[ ]COST>/i.test(line)) { mode = true; code = ''; }
            else if ((m = /<\/CUSTOM (ITEM|WEAPON|ARMOR)[ ](\d+)[ ]COST>/i.exec(line))) { put(m[1].toUpperCase(), parseInt(m[2], 10), 0, code); mode = false; code = ''; }
            else if (/<CUSTOM ITEM COST:[ ](.*)>/i.test(line)) { mode = true; code = ''; }
            else if ((m = /<\/CUSTOM ITEM COST:[ ](.*)>/i.exec(line))) {
                const r = refs.find(String(m[1]).toUpperCase());
                if (r) put(r.type, r.id, 0, code);
                mode = false; code = '';
            } else if (mode) code += line + '\n';
        });
        return o;
    }
    // On what changes a cost (an actor, a class, an enemy, a weapon, an armor, a state): <Item 11 Cost: +1> and <Item 11 Cost: -1>
    // (a set amount more or less), <Item 11 Cost: 50%> (a rate), <Item Cost: +1 Potion>, <Item Cost: 50% Potion>, and
    // <Replace Item 11 Cost: Item 12> / <Replace Potion Cost: Ether> (another piece paid instead). {useItemCostSet,
    // useWeaponCostSet, useArmorCostSet, useItemCostRate, …, replaceItemCost}.
    function costModifiers(note, refs) {
        const o = { useItemCostSet: {}, useWeaponCostSet: {}, useArmorCostSet: {}, useItemCostRate: {}, useWeaponCostRate: {}, useArmorCostRate: {}, replaceItemCost: {} };
        const slot = (kind, type) => o['use' + type[0] + type.slice(1).toLowerCase() + 'Cost' + kind];
        lines(note).forEach(line => {
            let m;
            if ((m = /<(ITEM|WEAPON|ARMOR)[ ](\d+)[ ]COST:[ ]([\+\-]\d+)>/i.exec(line))) slot('Set', m[1].toUpperCase())[parseInt(m[2], 10)] = parseInt(m[3], 10);
            else if ((m = /<(ITEM|WEAPON|ARMOR)[ ](\d+)[ ]COST:[ ](\d+)([%％])>/i.exec(line))) slot('Rate', m[1].toUpperCase())[parseInt(m[2], 10)] = parseFloat(m[3]) * 0.01;
            else if ((m = /<ITEM COST:[ ]([\+\-]\d+)[ ](.*)>/i.exec(line))) { const r = refs.find(String(m[2]).toUpperCase()); if (r) slot('Set', r.type)[r.id] = parseInt(m[1], 10); }
            else if ((m = /<ITEM COST:[ ](\d+)([%％])[ ](.*)>/i.exec(line))) { const r = refs.find(String(m[3]).toUpperCase()); if (r) slot('Rate', r.type)[r.id] = parseFloat(m[1]) * 0.01; }
            else if ((m = /<REPLACE[ ](.*)[ ](\d+)[ ]COST:[ ](.*)[ ](\d+)>/i.exec(line))) {
                const a = String(m[1]).toUpperCase(), b = String(m[3]).toUpperCase();
                if (TYPES.indexOf(a) >= 0 && TYPES.indexOf(b) >= 0) o.replaceItemCost[a + ' ' + parseInt(m[2], 10)] = b + ' ' + parseInt(m[4], 10);
            } else if ((m = /<REPLACE[ ](.*)[ ]COST:[ ](.*)>/i.exec(line))) {
                const a = refs.find(String(m[1]).toUpperCase()), b = refs.find(String(m[2]).toUpperCase());
                if (a && b) o.replaceItemCost[a.type + ' ' + a.id] = b.type + ' ' + b.id;
            }
        });
        return o;
    }

    // -- limited uses ----------------------------------------------------------------------------------------------------
    // On a skill: <Limit Uses: 3> (also <Limit Use:> and <Limited Use:>), <Unlimited Use>, <Recover All Uses>, <Not Recover All
    // Uses>. defaults: {all: every skill is limited, charges: how many uses, recover: they come back with recoverAll}.
    // (the tags that give uses back after a battle are not read: there is no battle in the game)
    function limit(note, defaults) {
        const o = { isLimitedUse: !!defaults.all, limitUses: defaults.charges, limitRecoverAllUses: !!defaults.recover };
        const all = lines(note);
        all.forEach(line => {
            let m;
            if ((m = /<(?:LIMIT USES|LIMIT USE|LIMITED USE):[ ](\d+)>/i.exec(line))) { o.limitUses = parseInt(m[1], 10); o.isLimitedUse = true; }
            else if (/<(?:RECOVER ALL USES)>/i.test(line)) o.limitRecoverAllUses = true;
            else if (/<(?:NOT RECOVER ALL USES)>/i.test(line)) o.limitRecoverAllUses = false;
        });
        if (all.some(line => /<(?:UNLIMITED USE)>/i.test(line))) o.isLimitedUse = false;
        return o;
    }
    // «Global», «Stype x» or «Skill x» (an id, or a name through refs.skill(NAME)) with a signed number: the amounts a skill or
    // an item gives to (taking from) the uses of the skills of its target, and those the owner of a note adds to the most
    // they can have. `word`: 'LIMITED USES' (the first kind: fields globalLimitedUses…) or 'USE MAX' (globalUseMax…).
    function usesTags(note, refs, word) {
        const first = word === 'LIMITED USES', g = first ? 'globalLimitedUses' : 'globalUseMax', st = first ? 'stypeLimitedUses' : 'stypeUseMax', sk = first ? 'skillLimitedUses' : 'skillUseMax';
        const o = { [g]: 0, [st]: {}, [sk]: {}, [g + 'Eval']: '', [st + 'Eval']: {}, [sk + 'Eval']: {} };
        const W = word.replace(' ', '[ ]');
        let mode = null, code = '';
        lines(note).forEach(line => {
            let m;
            if ((m = new RegExp('<GLOBAL ' + W + ':[ ]([\\+\\-]\\d+)>', 'i').exec(line))) o[g] = parseInt(m[1], 10);
            else if ((m = new RegExp('<STYPE[ ](\\d+)[ ]' + W + ':[ ]([\\+\\-]\\d+)>', 'i').exec(line))) o[st][parseInt(m[1], 10)] = parseInt(m[2], 10);
            else if ((m = new RegExp('<SKILL[ ](\\d+)[ ]' + W + ':[ ]([\\+\\-]\\d+)>', 'i').exec(line))) o[sk][parseInt(m[1], 10)] = parseInt(m[2], 10);
            else if ((m = new RegExp('<SKILL[ ](.*)[ ]' + W + ':[ ]([\\+\\-]\\d+)>', 'i').exec(line))) { const id = refs.skill(String(m[1]).toUpperCase()); if (id) o[sk][id] = parseInt(m[2], 10); }
            else if (new RegExp('<CUSTOM GLOBAL ' + W + '>', 'i').test(line)) { mode = 'global'; code = ''; }
            else if (new RegExp('<\\/CUSTOM GLOBAL ' + W + '>', 'i').test(line)) { mode = null; code = ''; }
            else if (mode === 'global') o[g + 'Eval'] += line + '\n';
            else if (new RegExp('<CUSTOM STYPE[ ](\\d+)[ ]' + W + '>', 'i').test(line)) { mode = 'stype'; code = ''; }
            else if ((m = new RegExp('<\\/CUSTOM STYPE[ ](\\d+)[ ]' + W + '>', 'i').exec(line))) { o[st + 'Eval'][parseInt(m[1], 10)] = code; mode = null; code = ''; }
            else if (mode === 'stype') code += line + '\n';
            else if (new RegExp('<CUSTOM SKILL[ ](.*)[ ]' + W + '>', 'i').test(line)) { mode = 'skill'; code = ''; }
            else if ((m = new RegExp('<\\/CUSTOM SKILL[ ](\\d+)[ ]' + W + '>', 'i').exec(line))) { o[sk + 'Eval'][parseInt(m[1], 10)] = code; mode = null; code = ''; }
            else if ((m = new RegExp('<\\/CUSTOM SKILL[ ](.*)[ ]' + W + '>', 'i').exec(line))) { o[sk + 'Eval'][refs.skill(String(m[1]).toUpperCase()) || 0] = code; mode = null; code = ''; }
            else if (mode === 'skill') code += line + '\n';
        });
        return o;
    }
    return { lines, range, costs, phases, itemCosts, costModifiers, limit, limitedUses: (note, refs) => usesTags(note, refs, 'LIMITED USES'), useMax: (note, refs) => usesTags(note, refs, 'USE MAX') };
});

// ---- mv/battler.js
// What a skill costs and what it asks, on whoever uses it (an actor or an enemy): life, magic and TP (a set amount, a share of
// the most, or what a piece of code says), the items it takes, the uses it has left, and whether its conditions are met
// (hidden, requirements, code). And the code that runs around what an action does. These are the methods
// YEP_SkillCore, YEP_X_SkillCostItems and YEP_X_LimitedSkillUses put on Game_BattlerBase, Game_Actor, Game_Enemy,
// Game_Battler and Game_Action, with their names, so what calls them (SAOR DOMINA, the menus) finds them where it did.
PERPLO.Core.define('skills/battler', ['skills/params', 'skills/compat', 'skills/data'], function (P, Y, D) {
    const GB = Game_BattlerBase.prototype;
    const wrap = (owner, method, make) => { owner[method] = make(owner[method]); };
    const fail = (e, code, message) => Y.Util.displayError(e, code, message);
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

    // ---- life, magic and TP: the cost a skill has now (the share of the most, then the code, then what the database says)
    // The code is run with the names the notes of the plugins before used: item, a, user, subject, s (switches), v (variables)
    GB.skillHpCost = function (skill) {
        let cost = skill.hpCost; const item = skill, a = this, user = this, subject = this, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        cost += this.mhp * skill.hpCostPer;
        const code = skill.hpCostEval;
        try { eval(code); } catch (e) { fail(e, code, 'SKILL CUSTOM HP COST ERROR'); }
        return Math.max(0, Math.floor(cost));
    };
    GB.skillMpCost = function (skill) {
        let cost = skill.mpCost; const item = skill, a = this, user = this, subject = this, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        cost += this.mmp * skill.mpCostPer;
        const code = skill.mpCostEval;
        try { eval(code); } catch (e) { fail(e, code, 'SKILL CUSTOM MP COST ERROR'); }
        return Math.max(0, Math.floor(cost * this.mcr));
    };
    GB.skillTpCost = function (skill) {
        let cost = skill.tpCost; const item = skill, a = this, user = this, subject = this, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        cost += this.maxTp() * skill.tpCostPer;
        const code = skill.tpCostEval;
        try { eval(code); } catch (e) { fail(e, code, 'SKILL CUSTOM TP COST ERROR'); }
        return Math.max(0, Math.floor(cost));
    };
    // life is paid only while there is more of it than the cost (it never kills)
    GB.canPaySkillHpCost = function (skill) {
        const cost = this.skillHpCost(skill);
        return cost <= 0 || this._hp > cost;
    };
    GB.paySkillHpCost = function (skill) { this._hp -= this.skillHpCost(skill); };
    // the code of <Custom Execution>, run when the skill is paid
    GB.paySkillEvalCost = function (skill) {
        if (skill.executeEval === '') return;
        const item = skill, a = this, user = this, subject = this, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        const code = skill.executeEval;
        try { eval(code); } catch (e) { fail(e, code, 'SKILL PAY COST EVAL ERROR'); }
    };

    // ---- the conditions: hidden by a tag, by a skill learned, by what the code says, and what its code requires
    GB.noHiddenSkillConditionsMet = function (skill) {
        if (!skill) return false;
        if (this.isEnemy()) return true;
        if (skill.hideIfLearnedSkill && skill.hideIfLearnedSkill.some(id => this.isLearnedSkill(id))) return false;
        if (skill.hideInBattle && $gameParty.inBattle()) return false;
        if (skill.hideInField && !$gameParty.inBattle()) return false;
        return this.meetsCustomShowEval(skill);
    };
    GB.meetsCustomShowEval = function (skill) {
        if (skill.costShowEval === '') return true;
        let visible = true; const item = skill, a = this, user = this, subject = this, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        const code = skill.costShowEval;
        try { eval(code); } catch (e) { fail(e, code, 'SKILL CUSTOM SHOW EVAL ERROR'); }
        return visible;
    };
    GB.meetsSkillConditionsEval = function (skill) {
        if (skill.requireEval === '') return true;
        let value = true; const item = skill, a = this, user = this, subject = this, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        const code = skill.requireEval;
        try { eval(code); } catch (e) { fail(e, code, 'SKILL CUSTOM REQUIRE EVAL ERROR'); }
        return value;
    };

    // ---- items as a cost (<Item 11 Cost: 2>…): the list of [piece, amount] a skill takes from this one, after the code, the
    // rates and amounts of what it has (states, and for an actor its class, its equipment and itself) and the swaps
    GB.skillItemCost = function () { return []; };
    GB.canPaySkillItemCost = function () { return true; };
    GB.payIndividualSkillItemCost = function () {};
    GB.numItems = function (item) { return $gameParty.maxItems(item); };
    GB.maxItems = function (item) { return $gameParty.maxItems(item); };
    GB.paySkillItemCost = function (skill) { this.skillItemCost(skill).forEach(([item, cost]) => this.payIndividualSkillItemCost(item, cost)); };
    // entries of the same piece add up (never below 0, whole)
    GB.combineSkillItemCostEntries = function (array) {
        const pieces = [], amounts = [];
        array.forEach(([piece, amount]) => {
            const i = pieces.indexOf(piece);
            if (i >= 0) amounts[i] = Math.max(0, Math.floor(amounts[i] + amount));
            else { pieces.push(piece); amounts.push(amount); }
        });
        return pieces.map((piece, i) => [piece, amounts[i]]);
    };
    GB.extractSkillItemCost = function (array, type) {
        const group = [$dataItems, $dataWeapons, $dataArmors][type], data = [];
        if (!group) return data;
        array.forEach(([id, cost, code]) => {
            let item = group[id];
            if (!item) return;
            cost = this.applySkillItemCostEval(item, cost, code);
            cost = this.applySkillItemCostModifier(item, cost);
            item = this.applySkillItemReplace(item);
            data.push([item, cost]);
        });
        return data;
    };
    GB.applySkillItemCostEval = function (item, cost, code) {
        if (code === '') return cost;
        const a = this, user = this, subject = this, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        try { eval(code); } catch (e) { fail(e, code, 'APPLY SKILL ITEM COST ERROR'); }
        return cost;
    };
    GB.applySkillItemCostModifier = function (item, cost) {
        cost *= this.getSkillItemCostRate(item);
        cost += this.getSkillItemCostSet(item);
        return Math.floor(Math.max(0, cost));
    };
    const kindOf = item => (DataManager.isItem(item) ? 'Item' : DataManager.isWeapon(item) ? 'Weapon' : DataManager.isArmor(item) ? 'Armor' : '');
    GB.getSkillItemCostObjRate = function (item, obj) {
        const k = item && obj && kindOf(item), table = k && obj['use' + k + 'CostRate'];
        return (table && table[item.id]) || 1;
    };
    GB.getSkillItemCostObjSet = function (item, obj) {
        const k = item && obj && kindOf(item), table = k && obj['use' + k + 'CostSet'];
        return (table && table[item.id]) || 0;
    };
    // what changes a cost: the states; an actor adds itself, its class and its equipment
    GB.costChangers = function () { return this.states(); };
    GB.getSkillItemCostRate = function (item) { return this.costChangers().reduce((rate, o) => (o ? rate * this.getSkillItemCostObjRate(item, o) : rate), 1); };
    GB.getSkillItemCostSet = function (item) { return this.costChangers().reduce((sum, o) => (o ? sum + this.getSkillItemCostObjSet(item, o) : sum), 0); };
    GB.applySkillItemReplace = function (item) {
        const type = (kindOf(item) || '').toUpperCase() + ' ' + item.id;
        return this.makeSkillItemReplace(type) || item;
    };
    GB.hasSkillItemReplace = function (obj, type) { return obj && obj.replaceItemCost ? obj.replaceItemCost[type] : false; };
    GB.getSkillItemReplace = function (obj, type) {
        const m = obj && obj.replaceItemCost && /^(ITEM|WEAPON|ARMOR)[ ](\d+)$/i.exec(obj.replaceItemCost[type] || '');
        return m ? { ITEM: $dataItems, WEAPON: $dataWeapons, ARMOR: $dataArmors }[m[1].toUpperCase()][parseInt(m[2], 10)] : null;
    };
    GB.makeSkillItemReplace = function (type) {
        const state = this.states().find(o => o && this.hasSkillItemReplace(o, type));
        return state ? this.getSkillItemReplace(state, type) : null;
    };
    // an actor pays from the party's bag, and what it carries on it and its class change the cost
    const GA = Game_Actor.prototype;
    GA.costChangers = function () { return this.states().concat([this.actor(), this.currentClass()], this.equips()); };
    GA.skillItemCost = function (skill) {
        return this.combineSkillItemCostEntries([].concat(this.extractSkillItemCost(skill.useItemCost || [], 0), this.extractSkillItemCost(skill.useWeaponCost || [], 1), this.extractSkillItemCost(skill.useArmorCost || [], 2)));
    };
    GA.canPaySkillItemCost = function (skill) { return this.skillItemCost(skill).every(([item, cost]) => this.numItems(item) >= cost); };
    GA.payIndividualSkillItemCost = function (item, cost) { $gameParty.loseItem(item, cost, false); };
    GA.numItems = function (item) { return $gameParty.numItems(item); };
    GA.maxItems = function (item) { return $gameParty.maxItems(item); };
    // the swap is looked for in its own order: the states, then the equipment, the class and the actor
    GA.makeSkillItemReplace = function (type) {
        const own = this.states().find(o => o && this.hasSkillItemReplace(o, type)) || this.equips().find(o => o && this.hasSkillItemReplace(o, type))
            || [this.currentClass(), this.actor()].find(o => this.hasSkillItemReplace(o, type));
        return own ? this.getSkillItemReplace(own, type) : null;
    };

    // ---- uses: a skill may be used only so many times, and gets them back when its owner is healed (recoverAll)
    GB.initSkillLimitedUses = function () { this._skillLimitedUses = {}; };
    GB.isSkillLimitedUse = function (skill) {
        if (!skill) return false;
        if (P.uses.bypass.indexOf(skill.id) >= 0) return false;
        return skill.isLimitedUse;
    };
    GB.isSkillLimitedEmpty = function (skill) { return this.isSkillLimitedUse(skill) && this.skillLimitedUseCurrent(skill.id) <= 0; };
    GB.getObjLimitedUseMax = function (obj, skill) {
        if (!obj) return 0;
        let value = 0;
        if (obj.globalUseMax) value += obj.globalUseMax;
        if (obj.stypeUseMax && obj.stypeUseMax[skill.stypeId]) value += obj.stypeUseMax[skill.stypeId];
        if (obj.skillUseMax && obj.skillUseMax[skill.id]) value += obj.skillUseMax[skill.id];
        return this.getObjLimitUseMaxEval(obj, skill, value);
    };
    GB.getObjLimitUseMaxEval = function (obj, skill, value) {
        const a = this, user = this, target = this, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        const run = (code, message) => { try { eval(code); } catch (e) { fail(e, code, message); } };
        if (obj.globalUseMaxEval) run(obj.globalUseMaxEval, 'LIMITED USE GLOBAL ERROR');
        if (obj.stypeUseMaxEval && obj.stypeUseMaxEval[skill.stypeId]) run(obj.stypeUseMaxEval[skill.stypeId], 'LIMITED USE STYPE ERROR');
        if (obj.skillUseMaxEval && obj.skillUseMaxEval[skill.id]) run(obj.skillUseMaxEval[skill.id], 'LIMITED USE SKILL ERROR');
        return value;
    };
    GB.skillLimitedUseMax = function (skillId) { const skill = $dataSkills[skillId]; return skill ? skill.limitUses : 0; };
    GB.skillLimitedUseCurrent = function (skillId) {
        const skill = $dataSkills[skillId];
        if (!skill) return 0;
        if (this._skillLimitedUses === undefined) this.initSkillLimitedUses();
        if (this._skillLimitedUses[skillId] === undefined) this._skillLimitedUses[skillId] = 0;
        return Math.max(0, this.skillLimitedUseMax(skillId) - this._skillLimitedUses[skillId]);
    };
    GB.paySkillLimitedUseCost = function (skillId, value) {
        if (value === undefined) value = 1;
        if (this._skillLimitedUses === undefined) this.initSkillLimitedUses();
        if (this._skillLimitedUses[skillId] === undefined) this._skillLimitedUses[skillId] = 0;
        this._skillLimitedUses[skillId] += value;
        this.setSkillLimitedUse(skillId, this._skillLimitedUses[skillId]);
    };
    GB.setSkillLimitedUse = function (skillId, value) {
        if (!this.isSkillLimitedUse($dataSkills[skillId])) return;
        if (this._skillLimitedUses === undefined) this.initSkillLimitedUses();
        const max = value === 0 ? 0 : this.skillLimitedUseMax(skillId);
        this._skillLimitedUses[skillId] = Math.floor(clamp(value, 0, max));
    };
    GB.recoverAllLimitedSkillUses = function () {
        if (!this.isActor()) return;
        this.skills().forEach(skill => { if (skill && this.isSkillLimitedUse(skill) && skill.limitRecoverAllUses) this.setSkillLimitedUse(skill.id, 0); });
    };
    // the most a skill can be used: what the skill says, plus what the states say (and for an actor, its equipment, itself and
    // its class; for an enemy, itself), kept between 0 and the absolute maximum; remembered until the battler refreshes
    const Game_BattlerP = Game_Battler.prototype;
    Game_BattlerP.skillLimitedUseMax = function (skillId) {
        const skill = $dataSkills[skillId];
        if (!skill) return 0;
        return this.states().reduce((sum, o) => sum + this.getObjLimitedUseMax(o, skill), GB.skillLimitedUseMax.call(this, skillId));
    };
    const cached = (owners) => function (skillId) {
        const skill = $dataSkills[skillId];
        if (!skill) return 0;
        if (this._cacheLimitedUseMax === undefined) this._cacheLimitedUseMax = {};
        if (this._cacheLimitedUseMax[skillId] !== undefined) return this._cacheLimitedUseMax[skillId];
        let value = Game_BattlerP.skillLimitedUseMax.call(this, skillId);
        owners.call(this).forEach(o => { value += this.getObjLimitedUseMax(o, skill); });
        return (this._cacheLimitedUseMax[skillId] = clamp(value, 0, P.uses.absoluteMax));
    };
    Game_Actor.prototype.skillLimitedUseMax = cached(function () { return this.equips().concat([this.actor(), this.currentClass()]); });
    Game_Enemy.prototype.skillLimitedUseMax = cached(function () { return [this.enemy()]; });
    if (!Game_Enemy.prototype.skills) {
        Game_Enemy.prototype.skills = function () { return this.enemy().actions.map(a => $dataSkills[a.skillId]).filter(Boolean); };
    }
    // what a skill or an item gives to the uses of the skills of whoever it reaches («a Potion that gives the Fireball a use back»)
    Game_BattlerP.alterLimitedUses = function (item, user) {
        this.skills().forEach(skill => {
            if (skill && this.isSkillLimitedUse(skill)) this.paySkillLimitedUseCost(skill.id, -this.getAlterLimitedUses(item, user, skill));
        });
    };
    Game_BattlerP.getAlterLimitedUses = function (item, user, skill) {
        let value = item.globalLimitedUses;
        if (item.stypeLimitedUses[skill.stypeId]) value += item.stypeLimitedUses[skill.stypeId];
        if (item.skillLimitedUses[skill.id]) value += item.skillLimitedUses[skill.id];
        return this.getAltLimitUseEval(item, user, skill, value);
    };
    Game_BattlerP.getAltLimitUseEval = function (obj, user, skill, value) {
        const item = obj, a = this, target = this, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        user = this; // (the code of the plugin before saw the target as the user too)
        const run = (code, message) => { try { eval(code); } catch (e) { fail(e, code, message); } };
        if (obj.globalLimitedUsesEval) run(obj.globalLimitedUsesEval, 'GLOBAL LIMITED USES EVAL ERROR');
        if (obj.stypeLimitedUsesEval[skill.stypeId]) run(obj.stypeLimitedUsesEval[skill.stypeId], 'LIMITED USES STYPE EVAL ERROR');
        if (obj.skillLimitedUsesEval[skill.id]) run(obj.skillLimitedUsesEval[skill.id], 'LIMITED USES SKILL EVAL ERROR');
        return value;
    };

    // ---- the chain: what is checked and what is paid, in the order the three plugins before did it
    wrap(GB, 'refresh', prev => function () { this._cacheLimitedUseMax = {}; prev.apply(this, arguments); });
    wrap(Game_BattlerP, 'initMembers', prev => function () { prev.apply(this, arguments); this.initSkillLimitedUses(); });
    // used up, a skill cannot be used; then what the game asks, the hidden conditions and the code that requires
    wrap(GB, 'meetsSkillConditions', prev => function (skill) {
        if (this.isSkillLimitedEmpty(skill)) return false;
        if (!prev.call(this, skill)) return false;
        if (!skill) return false;
        return this.noHiddenSkillConditionsMet(skill) && this.meetsSkillConditionsEval(skill);
    });
    // life, then the items, then what the game asks (magic and TP)
    wrap(GB, 'canPaySkillCost', prev => function (skill) {
        if (!this.canPaySkillItemCost(skill)) return false;
        return this.canPaySkillHpCost(skill) && prev.call(this, skill);
    });
    // what is paid: what the game takes (magic, TP), life, the code, the items, a use
    wrap(GB, 'paySkillCost', prev => function (skill) {
        prev.call(this, skill);
        this.paySkillHpCost(skill);
        this.paySkillEvalCost(skill);
        this.paySkillItemCost(skill);
        if (skill && this.isSkillLimitedUse(skill)) this.paySkillLimitedUseCost(skill.id);
    });
    wrap(GB, 'recoverAll', prev => function () { prev.apply(this, arguments); this.recoverAllLimitedSkillUses(); });

    // ---- the code that runs around an action: before it, before and after its damage, and after it
    const GAct = Game_Action.prototype;
    const phase = (name, message) => function (target, value) {
        const item = this.item(), code = item[name];
        if (!code) return value;
        const a = this.subject(), b = target, user = a, subject = a, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        try { eval(code); } catch (e) { fail(e, code, message); }
        return value;
    };
    GAct.applyBeforeEval = phase('customBeforeEval', 'BEFORE EVAL ERROR');
    GAct.applyAfterEval = phase('customAfterEval', 'AFTER EVAL ERROR');
    GAct.applyPreDamageEval = phase('customPreDamageEval', 'PRE-DAMAGE EVAL ERROR');
    GAct.applyPostDamageEval = phase('customPostDamageEval', 'POST-DAMAGE EVAL ERROR');
    wrap(GAct, 'apply', prev => function (target) {
        this.applyBeforeEval(target);
        prev.call(this, target);
        this.applyAfterEval(target);
    });
    wrap(GAct, 'executeDamage', prev => function (target, value) {
        value = this.applyPreDamageEval(target, value);
        prev.call(this, target, value);
        this.applyPostDamageEval(target, value);
    });
    wrap(GAct, 'applyItemUserEffect', prev => function (target) {
        prev.apply(this, arguments);
        if (target && this.item() && target.alterLimitedUses) target.alterLimitedUses(this.item(), this.subject());
    });
    return { clamp };
});

// ---- mv/compat.js
// What the plugins that stay look up from the three this one replaces: the Yanfly namespaces, their versions, the Imported
// flags and Yanfly.Param.* / Yanfly.Icon.*. Read under the names and with the kinds of value they always had; only the
// names, no code of those plugins. TEMPORARY, like PERPLO_CORE's: it goes with the last YEP plugin that asks.
PERPLO.Core.define('skills/compat', ['skills/params', 'skills/notes'], function (P, N) {
    const Y = window.Yanfly = window.Yanfly || {};
    Y.Param = Y.Param || {};
    Y.Icon = Y.Icon || {};
    Y.Util = Y.Util || {};
    Y.Skill = Y.Skill || {}; Y.Skill.version = 1.13;
    Y.LSU = Y.LSU || {}; Y.LSU.version = 1.06;
    Y.SCI = Y.SCI || {}; Y.SCI.version = 1.05;
    // digit grouping, the range of ids and error reporting are PERPLO_CORE's (mv/compat) when it has them; alone, plain ones
    if (!Y.Util.toGroup) Y.Util.toGroup = v => v;
    if (!Y.Util.getRange) Y.Util.getRange = N.range;
    if (!Y.Util.displayError) Y.Util.displayError = (e, code, message) => { console.log(message); console.log(code || 'NON-EXISTENT'); console.error(e); };
    Object.assign(Y.Param, {
        SCCCostPadding: P.costPadding,
        SCCTpFormat: P.tp.format, SCCTpFontSize: P.tp.fontSize, SCCTpTextColor: P.tp.textColor,
        SCCMpFormat: P.mp.format, SCCMpFontSize: P.mp.fontSize, SCCMpTextColor: P.mp.textColor,
        SCCHpFormat: P.hp.format, SCCHpFontSize: P.hp.fontSize, SCCHpTextColor: P.hp.textColor,
        LSUFontSize: P.uses.fontSize, LSUTextColor: P.uses.textColor, LSUFormat: P.uses.format, LSUEmpty: P.uses.emptyText, LimitedAbsMax: P.uses.absoluteMax,
        LSUBypass: P.uses.bypass.slice(), LSUDefLimitAll: P.uses.limitAll, LSUDefCharges: P.uses.charges, LSURecoverAll: P.uses.recoverAll,
        SCICostStyle: P.items.style, SCIFontSize: P.items.fontSize, SCIAmountFmt: P.items.format, SCIYBuffer: P.items.yBuffer
    });
    Object.assign(Y.Icon, { Tp: P.tp.icon, Mp: P.mp.icon, Hp: P.hp.icon, LimitedUse: P.uses.icon, LimitedEmpty: P.uses.emptyIcon });
    return Y;
});

// ---- mv/data.js
// The notes of the database, read once when it has loaded: what the tags of a skill, an item or whatever changes a cost or
// the uses say is put on each entry (the fields YEP_SkillCore and its two extensions put there). The tags are read by
// logic/notes; here only where each one goes.
PERPLO.Core.define('skills/data', ['skills/params', 'skills/compat', 'skills/notes'], function (P, Y, N) {
    const each = (group, fn) => { for (let n = 1; n < group.length; n++) if (group[n]) fn(group[n], n); };
    const give = (group, read) => each(group, obj => Object.assign(obj, read(obj)));
    // name -> id of the pieces the tags may name (the highest id of a name wins, as the plugins before did)
    function nameTable(group) { const t = {}; each(group, (o, n) => { if (o.name && o.name.length > 0) t[o.name.toUpperCase()] = n; }); return t; }
    const refs = {
        find: name => {
            if (Y.ItemIdRef[name]) return { type: 'ITEM', id: Y.ItemIdRef[name] };
            if (Y.WeaponIdRef[name]) return { type: 'WEAPON', id: Y.WeaponIdRef[name] };
            if (Y.ArmorIdRef[name]) return { type: 'ARMOR', id: Y.ArmorIdRef[name] };
            return null;
        },
        // an independent copy (PERPLO_ITEMS_CORE, or YEP_ItemCore) cannot be paid: the game could not tell which one to take
        independent: (type, id) => !!(DataManager.isIndependent && DataManager.isIndependent({ ITEM: $dataItems, WEAPON: $dataWeapons, ARMOR: $dataArmors }[type][id])),
        skill: name => Y.SkillIdRef[name] || 0
    };
    const lists = () => ({ items: $dataItems, weapons: $dataWeapons, armors: $dataArmors });

    function process() {
        Y.ItemIdRef = Y.ItemIdRef || nameTable($dataItems);
        Y.WeaponIdRef = Y.WeaponIdRef || nameTable($dataWeapons);
        Y.ArmorIdRef = Y.ArmorIdRef || nameTable($dataArmors);
        Y.SkillIdRef = Y.SkillIdRef || nameTable($dataSkills);
        const defaults = { all: P.uses.limitAll, charges: P.uses.charges, recover: P.uses.recoverAll };
        // skills: costs and conditions, the code of their phases, their item costs and limits
        give($dataSkills, o => N.costs(o.note));
        give($dataSkills, o => N.phases(o.note));
        give($dataItems, o => N.phases(o.note));
        give($dataSkills, o => N.itemCosts(o.note, refs));
        give($dataSkills, o => N.limit(o.note, defaults));
        // what a skill or an item gives to (takes from) the uses of whoever it reaches
        [$dataSkills, $dataItems].forEach(g => give(g, o => N.limitedUses(o.note, refs)));
        // what changes a cost or the most uses: an actor, a class, an enemy, a weapon, an armor, a state
        [$dataActors, $dataClasses, $dataEnemies, $dataWeapons, $dataArmors, $dataStates].forEach(g => give(g, o => N.costModifiers(o.note, refs)));
        [$dataActors, $dataClasses, $dataEnemies, $dataWeapons, $dataArmors, $dataStates].forEach(g => give(g, o => N.useMax(o.note, refs)));
    }
    // the database is read when it has loaded, once (a project that is read again keeps what it had)
    const prev = DataManager.isDatabaseLoaded;
    DataManager.isDatabaseLoaded = function () {
        if (!prev.apply(this, arguments)) return false;
        if (!Y._loaded_PERPLO_SKILLS_CORE) { process(); Y._loaded_PERPLO_SKILLS_CORE = true; }
        return true;
    };
    return { process, refs, lists };
});

// ---- mv/params.js
// The parameters of PERPLO_SKILLS_CORE, read once as the user left them in the Plugin Manager. An empty or unreadable value gives
// the default; the names are the ones YEP_SkillCore, YEP_X_LimitedSkillUses and YEP_X_SkillCostItems used (those that
// shared a name there say «Uses» or «Item Cost» first), so a project that had them keeps its values.
PERPLO.Core.define('skills/params', ['skills/format'], function (F) {
    const raw = (typeof PluginManager !== 'undefined' && PluginManager.parameters('PERPLO_SKILLS_CORE')) || {};
    const has = k => raw[k] !== undefined && String(raw[k]).trim() !== '';
    const str = (k, d) => (raw[k] === undefined ? d : String(raw[k]));
    const num = (k, d) => { const v = Number(raw[k]); return has(k) && Number.isFinite(v) ? v : d; };
    const bool = (k, d) => (has(k) ? F.flag(String(raw[k]).trim(), d) : d);
    return {
        costPadding: num('Cost Padding', 4), typeAlign: str('Command Alignment', 'center'), columns: num('Window Columns', 2),
        hp: { format: str('HP Format', '%1%2'), fontSize: num('HP Font Size', 20), textColor: num('HP Text Color', 18), icon: num('HP Icon', 162) },
        mp: { format: str('MP Format', '%1%2'), fontSize: num('MP Font Size', 20), textColor: num('MP Text Color', 23), icon: num('MP Icon', 165) },
        tp: { format: str('TP Format', '%1%2'), fontSize: num('TP Font Size', 20), textColor: num('TP Text Color', 29), icon: num('TP Icon', 164) },
        uses: {
            icon: num('Limited Use Icon', 160), fontSize: num('Uses Font Size', 20), textColor: num('Uses Text Color', 0), format: str('Cost Format', '%1/%2'),
            emptyIcon: num('Empty Icon', 168), emptyText: str('Empty Text', 'Vacía'), absoluteMax: num('Absolute Max', 100),
            bypass: F.idList(str('Bypass Limits', '1 2 3 4 5 6 7'), str('Bypass List', '[]')),
            limitAll: bool('Limit All Skills', false), charges: num('Limit Charges', 2), recoverAll: bool('Recover All', true)
        },
        items: { style: num('Cost Style', 2), fontSize: num('Item Cost Font Size', 20), format: str('Amount Format', '×%1'), yBuffer: num('Amount Y Buffer', 4) }
    };
});

// ---- mv/windows.js
// What the list of skills shows at the right of each one: the items it takes, what it costs in TP, magic and life, a line of
// text of its own, and the uses it has left (or that it is used up). The skills hidden by a tag are not listed.
PERPLO.Core.define('skills/windows', ['skills/params', 'skills/compat', 'skills/battler'], function (P, Y) {
    const W = Window_SkillList.prototype;
    const iconW = () => Window_Base._iconWidth;
    const group = n => Y.Util.toGroup(n);

    Window_SkillType.prototype.itemTextAlign = function () { return P.typeAlign; };
    W.maxCols = function () { return P.columns; };
    const includes = W.includes;
    W.includes = function (item) {
        if (this._actor && !this._actor.noHiddenSkillConditionsMet(item)) return false;
        return includes.call(this, item);
    };

    // one kind of cost: its icon, then its text with the colour, the font and the format it has; gives back the width that is left
    function drawCost(win, kind, amount, label, wx, wy, dw) {
        if (amount <= 0) return dw;
        if (kind.icon > 0) { win.drawIcon(kind.icon, wx + dw - iconW(), wy + 2); dw -= iconW() + 2; }
        win.changeTextColor(win.textColor(kind.textColor));
        const text = kind.format.format(group(amount), label);
        win.contents.fontSize = kind.fontSize;
        win.drawText(text, wx, wy, dw, 'right');
        const left = dw - win.textWidth(text) - P.costPadding;
        win.resetFontSettings();
        return left;
    }
    // an empty skill says so, instead of what it costs
    W.drawSkillCost = function (skill, wx, wy, width) {
        if (skill && this._actor.isSkillLimitedEmpty(skill)) return this.drawSkillLimitEmpty(skill, wx, wy, width);
        let dw = width;
        dw = this.drawTpCost(skill, wx, wy, dw);
        dw = this.drawMpCost(skill, wx, wy, dw);
        dw = this.drawHpCost(skill, wx, wy, dw);
        dw = this.drawCustomDisplayCost(skill, wx, wy, dw);
        return this.drawOtherCost(skill, wx, wy, dw);
    };
    // the items come first (at the right), then the TP
    W.drawTpCost = function (skill, wx, wy, dw) {
        dw = this.drawSkillItemCost(skill, wx, wy, dw);
        return drawCost(this, P.tp, this._actor.skillTpCost(skill), TextManager.tpA, wx, wy, dw);
    };
    W.drawMpCost = function (skill, wx, wy, dw) { return drawCost(this, P.mp, this._actor.skillMpCost(skill), TextManager.mpA, wx, wy, dw); };
    W.drawHpCost = function (skill, wx, wy, dw) { return drawCost(this, P.hp, this._actor.skillHpCost(skill), TextManager.hpA, wx, wy, dw); };
    W.textWidthEx = function (text) { return this.drawTextEx(text, 0, this.contents.height); };
    W.drawCustomDisplayCost = function (skill, wx, wy, dw) {
        this.runDisplayEvalCost(skill);
        if (skill.customCostText === '') return dw;
        const width = this.textWidthEx(skill.customCostText);
        this.resetFontSettings();
        this.drawTextEx(skill.customCostText, wx - width + dw, wy);
        const left = dw - width - P.costPadding;
        this.resetFontSettings();
        return left;
    };
    // the code of <Cost Display Eval> (it may set skill.customCostText)
    W.runDisplayEvalCost = function (skill) {
        if (skill.costdisplayEval === '') return;
        const item = skill, a = this._actor, user = a, subject = a, s = $gameSwitches._data, v = $gameVariables._data; // eslint-disable-line no-unused-vars
        const code = skill.costdisplayEval;
        try { eval(code); } catch (e) { Y.Util.displayError(e, code, 'SKILL COST DISPLAY EVAL ERROR'); }
    };
    W.drawOtherCost = function (skill, wx, wy, dw) { return this.drawLimitedSkillUses(skill, wx, wy, dw); };

    // the uses: «2/3» with the icon of the limit
    W.drawLimitedSkillUses = function (skill, wx, wy, dw) {
        const u = P.uses;
        if (!this._actor.isSkillLimitedUse(skill) || u.format === '') return dw;
        if (u.icon > 0) { this.drawIcon(u.icon, wx + dw - iconW(), wy + 2); dw -= iconW() + 2; }
        this.contents.fontSize = u.fontSize;
        this.changeTextColor(this.textColor(u.textColor));
        const text = u.format.format(group(this._actor.skillLimitedUseCurrent(skill.id)), group(this._actor.skillLimitedUseMax(skill.id)));
        this.drawText(text, wx, wy, dw, 'right');
        const left = dw - this.textWidth(text) - P.costPadding;
        this.resetTextColor();
        this.resetFontSettings();
        return left;
    };
    W.drawSkillLimitEmpty = function (skill, wx, wy, ww) {
        const u = P.uses;
        if (u.emptyIcon > 0) { this.drawIcon(u.emptyIcon, wx + ww - iconW(), wy + 2); ww -= iconW() + 2; }
        this.contents.fontSize = u.fontSize;
        this.changeTextColor(this.textColor(u.textColor));
        this.drawText(u.emptyText, wx, wy, ww, 'right');
        const left = ww - this.textWidth(u.emptyText) - P.costPadding;
        this.resetTextColor();
        this.resetFontSettings();
        return left;
    };

    // the items a skill takes: an icon and the amount (and how many are in the bag) for each, from the right
    W.drawSkillItemCost = function (skill, wx, wy, dw) {
        if (P.items.style === 0) return dw;
        const list = this._actor.skillItemCost(skill);
        if (list.length <= 0) return dw;
        this.contents.fontSize = P.items.fontSize;
        dw -= 2;
        for (let i = list.length - 1; i >= 0; i--) dw = this.drawSoloItemCost(list[i][0], list[i][1], wx, wy, dw);
        const left = dw - P.costPadding;
        this.resetFontSettings();
        return left;
    };
    W.drawSoloItemCost = function (item, cost, wx, wy, dw) {
        this.drawIcon(item.iconIndex, wx + dw - iconW(), wy + 2);
        const text = P.items.format.format(group(cost), group(this._actor.numItems(item)));
        if (P.items.style === 1) {
            this.drawText(text, wx, wy + P.items.yBuffer, dw, 'right');
            dw -= Math.max(iconW() + 4, this.textWidth(text));
        } else if (P.items.style === 2) {
            dw -= iconW();
            this.drawText(text, wx, wy + P.items.yBuffer, dw, 'right');
            dw -= this.textWidth(text);
        }
        return dw;
    };
    return { drawCost };
});

// ---- boot.js
// PERPLO_SKILLS_CORE needs PERPLO_CORE (its module registry and PERPLO.provide), which goes before it, and takes the place of
// YEP_SkillCore and its two extensions (it cannot live beside them: both would make the same costs).
(function () {
    'use strict';
    if (typeof Game_Map === 'undefined') return;
    if (!window.PERPLO || !PERPLO.Core) throw new Error('PERPLO_SKILLS_CORE: falta PERPLO_CORE (va antes en el Gestor de plugins).');
    if (Imported.YEP_SkillCore) throw new Error('PERPLO_SKILLS_CORE sustituye a YEP_SkillCore y sus extensiones (YEP_X_LimitedSkillUses, YEP_X_SkillCostItems): apágalos.');
    ['skills/params', 'skills/compat', 'skills/data', 'skills/battler', 'skills/windows'].forEach(PERPLO.Core.require);
    // the names the plugins that stay look for, once everything they call is there
    Imported.PERPLO_SKILLS_CORE = '1.1.0';
    ['YEP_SkillCore', 'YEP_X_LimitedSkillUses', 'YEP_X_SkillCostItems'].forEach(name => { Imported[name] = true; });
    PERPLO.provide('PERPLO_SKILLS_CORE', '1.1.0', 1, ['skills.costs', 'skills.conditions', 'skills.itemCosts', 'skills.limitedUses']);
})();
