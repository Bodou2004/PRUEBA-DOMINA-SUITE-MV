//=============================================================================
// PERPLO_GridCraft.js
//=============================================================================

/*:
 * @plugindesc v2.3.0 - Crafteo en rejilla 2x2 o 3x3 con libro de recetas y descubrimiento. Plugin independiente.
 * @author PERPLO™
 *
 * @param GrupoGeneral
 * @text ════════ GENERAL ════════
 * @desc El tamaño de la mesa y cómo se aprenden las recetas.
 * @default
 *
 * @param Default Grid Size
 * @parent GrupoGeneral
 * @text Tamaño de la rejilla
 * @type select
 * @option 3x3
 * @value 3
 * @option 2x2
 * @value 2
 * @desc El tamaño que abre OpenCrafting cuando el comando no dice otro.
 * @default 3
 *
 * @param Cell Size
 * @parent GrupoGeneral
 * @text Tamaño de cada celda
 * @type number
 * @min 16
 * @max 96
 * @desc Ancho y alto en píxeles de cada celda de la rejilla.
 * @default 48
 *
 * @param Cell Spacing
 * @parent GrupoGeneral
 * @text Separación entre celdas
 * @type number
 * @min 0
 * @max 16
 * @desc Píxeles entre una celda y la siguiente.
 * @default 4
 *
 * @param Auto Discover On Craft
 * @parent GrupoGeneral
 * @text Aprender probando
 * @type boolean
 * @on Sí
 * @off No
 * @desc Sí: cualquier receta sin interruptor se puede fabricar probando en la mesa, y se aprende al fabricarla por primera vez.
 * @default false
 *
 * @param Menu Style
 * @parent GrupoGeneral
 * @text Estilo de las pantallas
 * @type select
 * @option Como los menús de SAOR DOMINA (si está)
 * @value auto
 * @option Siempre las ventanas de MV
 * @value mv
 * @desc Con SAOR DOMINA en el proyecto, la mesa y el libro siguen sus menús (fondo, paneles, cursor y colores de la skin). Sin él, o con «ventanas de MV», se ven como siempre.
 * @default auto
 *
 * @param GrupoCategorias
 * @text ════════ CATEGORÍAS ════════
 * @desc Cómo se ordenan los materiales de la mesa y las recetas del libro.
 * @default
 *
 * @param Material Categories
 * @parent GrupoCategorias
 * @text Categorías de materiales
 * @desc Nombres separados por coma. Los objetos sin etiqueta van a la primera; las etiquetas nuevas se añaden solas al final.
 * @default General
 *
 * @param Recipe Categories
 * @parent GrupoCategorias
 * @text Categorías de recetas
 * @desc Nombres separados por coma. Las categorías nuevas que escriban las recetas se añaden solas al final.
 * @default General
 *
 * @param GrupoControles
 * @text ════════ CONTROLES ════════
 * @desc Las teclas de la mesa y el texto de ayuda de abajo.
 * @default
 *
 * @param Help Text
 * @parent GrupoControles
 * @text Texto de ayuda
 * @desc La línea de abajo de la mesa cuando no hay nada que decir. Con SAOR DOMINA, cada [tecla] se dibuja como en sus menús (su icono o la tecla en una cajita).
 * @default [Z] Colocar  [X] Volver  [Shift] Fabricar  [Q] Libro  [Tab] Ayuda
 *
 * @param Tutorial Key
 * @parent GrupoControles
 * @text Tecla de los controles
 * @type select
 * @option Tab
 * @value tab
 * @option Re Pág
 * @value pageup
 * @option Av Pág
 * @value pagedown
 * @option Mayúsculas
 * @value shift
 * @option Control
 * @value control
 * @desc La tecla que abre la ventana con los controles.
 * @default tab
 *
 * @param Recipe Book Key
 * @parent GrupoControles
 * @text Tecla del libro
 * @type select
 * @option Re Pág
 * @value pageup
 * @option Av Pág
 * @value pagedown
 * @option Tab
 * @value tab
 * @option Mayúsculas
 * @value shift
 * @option Control
 * @value control
 * @desc La tecla que abre el libro de recetas desde la mesa.
 * @default pageup
 *
 * @param GrupoSonidos
 * @text ════════ SONIDOS ════════
 * @desc Los efectos de la mesa.
 * @default
 *
 * @param Craft SE
 * @parent GrupoSonidos
 * @text Al fabricar
 * @type file
 * @dir audio/se/
 * @desc El efecto de una fabricación lograda.
 * @default Saint5
 *
 * @param Fail SE
 * @parent GrupoSonidos
 * @text Al fallar
 * @type file
 * @dir audio/se/
 * @desc El efecto cuando no se puede fabricar o colocar.
 * @default Buzzer1
 *
 * @param Discover SE
 * @parent GrupoSonidos
 * @text Al aprender una receta
 * @type file
 * @dir audio/se/
 * @desc El efecto cuando se aprenden una o más recetas.
 * @default Item3
 *
 * @param GrupoDisposicion
 * @text ════════ DISPOSICIÓN ════════
 * @desc Dónde van la rejilla, el resultado y los materiales.
 * @default
 *
 * @param Layout X Offset
 * @parent GrupoDisposicion
 * @text Desplazamiento horizontal
 * @type number
 * @min -400
 * @max 400
 * @desc Píxeles que se mueve todo el bloque. 0: centrado.
 * @default 0
 *
 * @param Layout Y Offset
 * @parent GrupoDisposicion
 * @text Desplazamiento vertical
 * @type number
 * @min -300
 * @max 300
 * @desc Píxeles que se mueve todo el bloque. 0: centrado.
 * @default 0
 *
 * @param Element Gap
 * @parent GrupoDisposicion
 * @text Hueco entre bloques
 * @type number
 * @min 0
 * @max 64
 * @desc Píxeles entre la rejilla, el resultado y los materiales.
 * @default 18
 *
 * @param Inventory Width
 * @parent GrupoDisposicion
 * @text Ancho de los materiales
 * @type number
 * @min 200
 * @max 500
 * @desc Ancho en píxeles de la columna de materiales.
 * @default 320
 *
 * @param Inventory List Height
 * @parent GrupoDisposicion
 * @text Alto de la lista de materiales
 * @type number
 * @min 120
 * @max 400
 * @desc Alto en píxeles de la lista de materiales.
 * @default 220
 *
 * @param Inventory Header Height
 * @parent GrupoDisposicion
 * @text Alto de la categoría
 * @type number
 * @min 36
 * @max 80
 * @desc Alto en píxeles de la franja con el nombre de la categoría.
 * @default 48
 *
 * @param GrupoColores
 * @text ════════ COLORES ════════
 * @desc Los colores de las celdas y de los materiales.
 * @default
 *
 * @param Cell Border Color
 * @parent GrupoColores
 * @text Borde de las celdas
 * @desc Un color CSS: rgba(...), rgb(...), #ffeecc, cyan…
 * @default rgba(255,255,255,0.45)
 *
 * @param Cell Background Color
 * @parent GrupoColores
 * @text Fondo de las celdas
 * @desc Un color CSS.
 * @default rgba(0,0,0,0.35)
 *
 * @param Depleted Item Color
 * @parent GrupoColores
 * @text Material agotado
 * @desc El fondo de un material del que no queda ninguno. Un tono rojizo avisa.
 * @default rgba(180,40,40,0.35)
 *
 * @param Header Text Color
 * @parent GrupoColores
 * @text Texto de la categoría
 * @desc Un color CSS. Vacío: el color del sistema.
 * @default
 *
 * @param GrupoTextos
 * @text ════════ TEXTOS ════════
 * @desc Lo que dice la mesa. %1, %2… se cambian por los nombres y las cantidades.
 * @default
 *
 * @param Result Text
 * @parent GrupoTextos
 * @text Lo que hace la rejilla
 * @desc Sale abajo cuando la rejilla hace una receta. %1: el resultado.
 * @default Resultado: %1
 *
 * @param Crafted Text
 * @parent GrupoTextos
 * @text Al fabricar
 * @desc Sale abajo tras fabricar. %1: lo fabricado.
 * @default Fabricado: %1
 *
 * @param Missing Text
 * @parent GrupoTextos
 * @text Cuando falta algo
 * @desc Sale si, al fabricar, ya no queda un material. %1: cuál, %2: los que tienes, %3: los que pide.
 * @default Te falta %1 (tienes %2 de %3)
 *
 * @param Full Text
 * @parent GrupoTextos
 * @text Cuando no cabe
 * @desc Sale si lo fabricado no cabe en el inventario. %1: lo fabricado.
 * @default No cabe más: %1
 *
 * @param No Materials Text
 * @parent GrupoTextos
 * @text Sin materiales
 * @desc La lista de materiales de una categoría vacía.
 * @default (sin materiales en esta categoría)
 *
 * @param No Recipes Text
 * @parent GrupoTextos
 * @text Sin recetas
 * @desc La lista del libro cuando la categoría no tiene recetas aprendidas.
 * @default (no hay recetas aprendidas en esta categoría)
 *
 * @param Materials Title
 * @parent GrupoTextos
 * @text Título de los materiales
 * @desc El título de la lista de materiales en el detalle de una receta.
 * @default Materiales
 *
 * @param Book Help Text
 * @parent GrupoTextos
 * @text Ayuda del libro
 * @desc La línea de abajo del libro de recetas.
 * @default [Z] Ver detalle   [X] Volver   [Izq / Der] Cambiar categoría
 *
 * @param Close Text
 * @parent GrupoTextos
 * @text Para cerrar
 * @desc Lo que dice el pie del detalle y de los controles.
 * @default [X] / [Z] cerrar
 *
 * @param Tutorial Title
 * @parent GrupoTextos
 * @text Título de los controles
 * @desc El título de la ventana de controles.
 * @default Controles del crafteo
 *
 * @param Tutorial Lines
 * @parent GrupoTextos
 * @text Líneas de los controles
 * @type note
 * @desc Una línea por renglón, en texto plano.
 * @default "[Z]   Colocar / quitar material en la celda\n[X]   Volver / cerrar\n[Shift]   Fabricar el resultado\n[Izq / Der]   Cambiar de categoría\n[Arriba / Abajo]   Mover el cursor\n[Q]   Abrir el libro de recetas\n[Tab]   Mostrar / cerrar este tutorial"
 *
 * @help
 * ============================================================================
 * Qué hace
 * ============================================================================
 *
 * Una mesa de crafteo con rejilla de 2x2 o 3x3: el jugador coloca materiales
 * de su inventario en las celdas y, si forman una receta que conoce, la
 * fabrica con Shift. Trae libro de recetas, categorías de materiales y de
 * recetas, y cuatro formas de aprender recetas. No necesita ningún otro
 * plugin y no es parte de la suite PERPLO: se añade a cualquier proyecto.
 *
 * ============================================================================
 * Las recetas (en la nota del objeto, arma o armadura que se fabrica)
 * ============================================================================
 *
 * La nota de lo que se fabrica lleva su receta. Tres formas, de la más corta
 * a la más completa (el editor F7 de SAOR DOMINA las escribe por ti):
 *
 *   A) Con dibujo: 0 es una celda vacía; los números 1 a 9 son materiales.
 *
 *        <GridCraft>
 *        010
 *        010
 *        020
 *        1: item 5
 *        2: item 7
 *        </GridCraft>
 *
 *      Pueden llevar, antes del dibujo, líneas como «category: Armas».
 *
 *   B) Sin forma (cualquier posición), en una línea:
 *
 *        <GridCraftShapeless: item 10 x 2, item 11>
 *
 *   C) Con todos los campos:
 *
 *        <GridCraftRecipe>
 *        id: espada_de_hierro
 *        gridSize: 3
 *        category: Armas
 *        priority: 1
 *        quantity: 1
 *        shapeless: false
 *        naturalDiscovery: false
 *        requiresSwitch: 0
 *        result: weapon 3 x1
 *        pattern:
 *        010
 *        010
 *        020
 *        legend:
 *        1: item 5
 *        2: item 7
 *        </GridCraftRecipe>
 *
 *      id: el nombre de la receta. Si no lo escribes, se llama como el
 *          tipo y el número de lo que se fabrica (item_5, weapon_3_g1…).
 *          Las partidas guardadas recuerdan este nombre: no lo cambies.
 *      gridSize: 2 o 3 (se deduce del dibujo si falta): la mesa más chica
 *          donde se puede fabricar. Una receta de 2x2 también se fabrica en
 *          una mesa de 3x3, pero una de 3x3 no cabe en una de 2x2.
 *      category: la categoría del libro. priority: gana la mayor si dos
 *      recetas coinciden. quantity: cuántos se obtienen.
 *      result: otra cosa que fabricar («item N», «weapon N» o «armor N»).
 *
 *   Una pieza coloca de cualquier lado: girada, en espejo y en cualquier
 *   sitio de la rejilla. Solo los objetos (no las armas ni las armaduras)
 *   se usan como materiales.
 *
 * ============================================================================
 * Categorías de materiales
 * ============================================================================
 *
 *   <GridCraftCategory: Metales>   en la nota de un objeto.
 *
 * Los objetos sin etiqueta van a la primera categoría. Izquierda y derecha
 * cambian de categoría en la lista de materiales. La mesa solo enseña los
 * materiales de recetas que el jugador puede probar.
 *
 * ============================================================================
 * Aprender recetas
 * ============================================================================
 *
 *   Pergamino  <GridCraftDiscovers: item_30, item_31>   en un consumible:
 *              al usarlo se aprenden esas recetas.
 *   Libro      <GridCraftBook: item_30>   en cualquier objeto, arma o
 *              armadura: al tenerlo se aprenden, una sola vez por libro.
 *   Natural    «naturalDiscovery: true» en la receta: desde el principio.
 *   Misión     «requiresSwitch: 12» en la receta: se aprende cuando el
 *              interruptor 12 se enciende (y se queda aprendida).
 *
 * Con «Aprender probando» activado, cualquier receta sin interruptor se puede
 * fabricar probando en la mesa y se aprende al fabricarla.
 *
 * ============================================================================
 * Comandos de plugin (evento)
 * ============================================================================
 *
 *   OpenCrafting          Abre la mesa (OpenCrafting 2 o 3 fuerza el tamaño).
 *   OpenRecipeBook        Abre el libro de recetas.
 *   DiscoverRecipe id     Enseña una receta.
 *   DiscoverAllRecipes    Enseña todas.
 *   ResetDiscoveries      Olvida todas (para pruebas).
 *
 * Desde un script: GridCraft.UI.openScene(3), GridCraft.UI.openRecipeBook(),
 * GridCraft.Core.discoverRecipe('item_5').
 *
 * ============================================================================
 * Fabricar
 * ============================================================================
 *
 * Al fabricar se vuelve a mirar el inventario: si falta un material o lo
 * fabricado no cabe, no se quita nada y la mesa lo dice abajo.
 *
 * Los textos que no caben en su sitio no se estrechan: se deslizan.
 *
 * ============================================================================
 * Versiones anteriores
 * ============================================================================
 *
 * Las etiquetas, los comandos, los nombres de las recetas y lo que guardan las
 * partidas son los de siempre. Cambia: el modo de depuración (OpenCraftingDebug)
 * ya no existe, y los parámetros están agrupados.
 *
 * PERPLO™ — plugin propio del proyecto «Saor. Dogma».
 */

(function () {
    'use strict';
    const parts = {}, made = {};
    function define(name, needs, make) { parts[name] = { needs, make }; }
    function use(name) {
        if (made[name]) return made[name].value;
        if (!parts[name]) throw new Error('PERPLO_GridCraft: falta la pieza «' + name + '»');
        made[name] = { value: undefined };
        made[name].value = parts[name].make(...parts[name].needs.map(use));
        return made[name].value;
    }

// ---- logic/catalog.js
// The notes of the database read into recipes: the three tables (items, weapons, armors) walked once when the database has loaded,
// and again whenever the editor changes a note (`scan` forgets what it knew and reads it all). A block that does not parse is
// kept in `problems` so whoever edits the notes can be told where it is.
define('catalog', ['recipes', 'notes', 'host', 'params'], function (R, N, H, P) {
    const TABLES = [['item', 'items'], ['weapon', 'weapons'], ['armor', 'armors']];
    let materialOf = {};   // item id -> the category of the crafting inventory it was tagged with
    let problems = [];

    function scan() {
        R.clear();
        materialOf = {};
        problems = [];
        let n = 0;
        TABLES.forEach(([type, group]) => {
            const table = H.table(group);
            if (!table) return;
            for (let id = 1; id < table.length; id++) {
                const entry = table[id];
                if (!entry || typeof entry.note !== 'string' || entry.baseItemId) continue; // (a copy made for one weapon of the party is no entry of the database)
                N.entries(entry.note, { type, id }).forEach(e => {
                    if (e.error) {
                        problems.push({ type, id, name: entry.name || '?', form: e.form, index: e.index, error: e.error });
                        console.warn('[GridCraft] [' + type + ' #' + id + ' "' + (entry.name || '?') + '" ' + e.form + '] ' + e.error);
                    } else if (R.register(e.recipe)) n++;
                });
            }
        });
        const items = H.table('items');
        if (items) for (let id = 1; id < items.length; id++) {
            const name = items[id] && typeof items[id].note === 'string' ? N.category.read(items[id].note) : null;
            if (name) materialOf[id] = name;
        }
        return n;
    }

    // The categories of the crafting inventory: the ones the parameter names, then the ones items bring that it does not.
    function materialCategories() {
        const out = P.materialCategories.slice();
        Object.keys(materialOf).forEach(id => { if (out.indexOf(materialOf[id]) < 0) out.push(materialOf[id]); });
        return out;
    }
    const materialCategory = id => materialOf[id] || P.materialCategories[0];

    return { scan, materialCategories, materialCategory, problems: () => problems.slice() };
});

// ---- logic/craft.js
// Making the thing: a transaction. What the table shows and what the party holds are two different things (an event may take an item
// while the table is open), so nothing is taken until the party is looked at again, and either everything is taken and given or
// nothing is. `plan` says whether it can be done and what it would take; `make` does it.
define('craft', ['recipes', 'discovery', 'grid', 'host', 'params'], function (R, D, G, H, P) {
    // What a recipe takes from the party: {itemId: how many}.
    const needs = recipe => G.counts(recipe.pattern);

    function plan(recipe, party) {
        party = party || H.party();
        if (!recipe || !party) return { ok: false, reason: 'none' };
        const take = needs(recipe), result = H.item(recipe.result.type, recipe.result.id);
        if (!result) return { ok: false, reason: 'unknown', what: recipe.result.type + ' ' + recipe.result.id };
        for (const id of Object.keys(take)) {
            const item = H.item('item', Number(id));
            if (!item) return { ok: false, reason: 'unknown', what: 'item ' + id };
            const have = party.numItems(item);
            if (have < take[id]) return { ok: false, reason: 'missing', item, need: take[id], have };
        }
        // room for it, counting what the ingredients free (the product may be one of them)
        const held = party.numItems(result) - (recipe.result.type === 'item' && take[result.id] ? take[result.id] : 0);
        if (held + recipe.result.quantity > party.maxItems(result)) return { ok: false, reason: 'full', item: result };
        return { ok: true, take, result, quantity: recipe.result.quantity };
    }

    function make(recipe, party) {
        party = party || H.party();
        const p = plan(recipe, party);
        if (!p.ok) return p;
        Object.keys(p.take).forEach(id => party.loseItem(H.item('item', Number(id)), p.take[id]));
        party.gainItem(p.result, p.quantity);
        p.learned = P.autoDiscoverOnCraft && !D.isKnown(recipe.id) && D.learn(recipe.id); // true the first time a recipe is made by trying it
        return p;
    }

    return { needs, plan, make };
});

// ---- logic/discovery.js
// What the player has learned. It lives in $gameSystem (so a saved game keeps it): the recipes learned by id, and the books already
// read. A recipe is known when it is natural, when it was learned, or when its switch is on (which learns it for good).
define('discovery', ['recipes', 'host', 'params'], function (R, H, P) {
    const learned = () => { const s = H.system(); return s ? (s._gridCraftDiscovered = s._gridCraftDiscovered || {}) : null; };
    const readBooks = () => { const s = H.system(); return s ? (s._gridCraftBooksRead = s._gridCraftBooksRead || {}) : null; };

    function isKnown(id) {
        const sid = String(id), r = R.find(sid), slot = learned();
        if (r && r.naturalDiscovery) return true;
        if (slot && slot[sid] === true) return true;
        if (r && r.requiresSwitch > 0 && H.switchOn(r.requiresSwitch)) {
            if (slot) slot[sid] = true; // the first time it is on, it stays learned
            return true;
        }
        return false;
    }
    function learn(id) {
        const slot = learned(), sid = String(id);
        if (!slot || slot[sid]) return false;
        slot[sid] = true;
        return true;
    }
    function forget() {
        [learned(), readBooks()].forEach(map => { if (map) Object.keys(map).forEach(k => { delete map[k]; }); });
    }
    // A book teaches once: the first time it is had.
    function readBook(key) {
        const books = readBooks();
        if (!books || books[key]) return false;
        books[key] = true;
        return true;
    }
    // What a grid may make: the recipes the player knows and, with «Auto Discover On Craft», any that no switch holds back
    // (trying them out is how they are learned).
    const usable = r => isKnown(r.id) || (P.autoDiscoverOnCraft && r.requiresSwitch === 0);

    return { isKnown, learn, forget, readBook, usable };
});

// ---- logic/grid.js
// The grids of the crafting table: square arrays of item ids (0 is an empty cell). No RPG Maker in sight, so they are tested alone.
// A recipe and a grid are compared by a key: the same key means the same arrangement however it lies on the table.
define('grid', [], function () {
    const make = size => Array.from({ length: size }, () => new Array(size).fill(0));
    const clone = g => g.map(row => row.slice());
    const isEmpty = g => g.every(row => row.every(c => c === 0));
    function isValid(g, size) {
        return Array.isArray(g) && g.length === size && g.every(row => Array.isArray(row) && row.length === size
            && row.every(c => typeof c === 'number' && isFinite(c) && c >= 0));
    }

    // -- turning (works for rectangles) -------------------------------------------------------------------------------------
    function rotate(p) {
        const h = p.length, w = p[0].length, out = [];
        for (let y = 0; y < w; y++) { out[y] = []; for (let x = 0; x < h; x++) out[y][x] = p[h - 1 - x][y]; }
        return out;
    }
    const mirror = p => p.map(row => row.slice().reverse());

    // The smallest rectangle holding every filled cell, or null on an empty grid.
    function box(g) {
        let x0 = Infinity, y0 = Infinity, x1 = -1, y1 = -1;
        g.forEach((row, y) => row.forEach((c, x) => {
            if (c === 0) return;
            if (x < x0) x0 = x;
            if (y < y0) y0 = y;
            if (x > x1) x1 = x;
            if (y > y1) y1 = y;
        }));
        return x1 < 0 ? null : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
    }
    const crop = (g, b) => Array.from({ length: b.h }, (_, y) => g[b.y + y].slice(b.x, b.x + b.w));

    const rows = p => p.map(r => r.join(',')).join('|');
    // The same piece in any of its eight positions (four turns, each mirrored or not) gives the same key.
    function shapeKey(p) {
        let best = null;
        [p, mirror(p)].forEach(start => {
            let cur = start;
            for (let i = 0; i < 4; i++) {
                const k = rows(cur);
                if (best === null || k < best) best = k;
                cur = rotate(cur);
            }
        });
        return best;
    }

    // -- what is in it ------------------------------------------------------------------------------------------------------
    function counts(g) {
        const m = {};
        g.forEach(row => row.forEach(c => { if (c !== 0) m[c] = (m[c] || 0) + 1; }));
        return m;
    }
    const countKey = m => Object.keys(m).map(Number).sort((a, b) => a - b).map(id => id + 'x' + m[id]).join(',');

    // The two ways a grid can match a recipe: «shaped» (its pieces placed like that, anywhere, turned or mirrored) and
    // «loose» (only what and how many). Null on an empty grid.
    function signatures(g) {
        const b = box(g);
        return b ? { shaped: 'P:' + shapeKey(crop(g, b)), loose: 'S:' + countKey(counts(g)) } : null;
    }

    return { make, clone, isEmpty, isValid, rotate, mirror, box, crop, shapeKey, counts, countKey, signatures };
});

// ---- logic/notes.js
// The note tags of GridCraft, read and written as text with no RPG Maker in sight (so they can be tested alone). The recipes live in the
// note of the entry they make (an item, a weapon or an armor); the spelling of the three forms and of the other tags is the one of
// every version of the plugin, so a database written for it keeps working. The editor of SAOR DOMINA (F7) reads and writes
// the same text through this module: the grammar is in one place only.
define('notes', ['params'], function (P) {
    const TYPE = 'item|weapon|armor';
    const KEYS = /^(id|gridSize|priority|category|shapeless|quantity|result|pattern|legend|naturalDiscovery|requiresSwitch)\s*[:=]\s*(.*)$/i;
    const yes = v => /^(true|yes|on|1)$/i.test(v);
    const whole = v => { const n = parseInt(v, 10); return isNaN(n) ? 0 : n; };
    // «1: item 5» or «1 = 5» (item is the type by default): symbol, type, id
    function legendLine(line) {
        const m = /^\s*([^=:\s])\s*[:=]\s*(.+?)\s*$/.exec(line);
        if (!m) return null;
        const t = new RegExp('^(' + TYPE + ')\\s+(\\d+)$', 'i').exec(m[2].trim()) || /^()(\d+)$/.exec(m[2].trim());
        return t ? { sym: m[1], type: (t[1] || 'item').toLowerCase(), id: parseInt(t[2], 10) } : null;
    }
    const looksLikeLegend = line => /^\s*[^=:\s]\s*[:=]/.test(line);
    // «item 5 x2», «weapon 3», «7 x3»: what a result or an ingredient names, and how many
    function thing(text) {
        const t = new RegExp('^(' + TYPE + ')\\s+(\\d+)(?:\\s*x\\s*(\\d+))?$', 'i').exec(text) || /^()(\d+)(?:\s*x\s*(\d+))?$/.exec(text);
        return t ? { type: (t[1] || 'item').toLowerCase(), id: parseInt(t[2], 10), quantity: t[3] ? parseInt(t[3], 10) : 1 } : null;
    }

    // -- the body of <GridCraftRecipe> and <GridCraft> ------------------------------------------------------------------------
    // defaults: {id, result: {type, id}} (what the block takes when it does not say). Returns the recipe or {error}.
    function block(text, defaults) {
        const lines = String(text).split(/\r?\n/);
        const c = { id: null, size: null, priority: 0, category: P.recipeCategories[0], shapeless: false, quantity: null, rows: [], legend: {}, result: null, natural: false, sw: 0 };
        let i = 0;
        while (i < lines.length) {
            const trimmed = lines[i].trim();
            if (trimmed.length === 0) { i++; continue; }
            const kv = KEYS.exec(trimmed);
            if (kv) {
                const key = kv[1].toLowerCase(), val = kv[2].trim();
                if (key === 'pattern') { // up to three rows that are neither a key nor a legend line
                    let j = i + 1;
                    while (j < lines.length && c.rows.length < 3) {
                        const row = lines[j].replace(/\s+$/, '');
                        if (row.length === 0) { j++; continue; }
                        if (KEYS.test(row.trim()) || looksLikeLegend(row)) break;
                        c.rows.push(row);
                        j++;
                    }
                    i = j;
                    continue;
                }
                if (key === 'legend') {
                    let j = i + 1;
                    while (j < lines.length) {
                        const t = lines[j].trim();
                        if (t.length === 0) { j++; continue; }
                        if (KEYS.test(t)) break;
                        const l = legendLine(t);
                        if (!l) break;
                        c.legend[l.sym] = l;
                        j++;
                    }
                    i = j;
                    continue;
                }
                if (key === 'id') c.id = val;
                else if (key === 'gridsize') c.size = parseInt(val, 10);
                else if (key === 'priority') c.priority = whole(val);
                else if (key === 'category') c.category = val;
                else if (key === 'shapeless') c.shapeless = yes(val);
                else if (key === 'quantity') c.quantity = parseInt(val, 10);
                else if (key === 'result') c.result = thing(val);
                else if (key === 'naturaldiscovery') c.natural = yes(val);
                else if (key === 'requiresswitch') c.sw = whole(val);
                i++;
                continue;
            }
            if (looksLikeLegend(trimmed)) { const l = legendLine(trimmed); if (l) c.legend[l.sym] = l; } // a legend line with no «legend:» before
            else if (c.rows.length < 3) c.rows.push(lines[i].replace(/\s+$/, ''));                          // a pattern row with no «pattern:» before
            i++;
        }
        if (c.rows.length === 0) return { error: 'no pattern' };
        if (c.size === null || isNaN(c.size)) {
            if (c.rows.length !== 2 && c.rows.length !== 3) return { error: 'cannot infer gridSize from ' + c.rows.length + ' pattern rows' };
            c.size = c.rows.length;
        }
        const n = c.size;
        if (n !== 2 && n !== 3) return { error: 'invalid gridSize: ' + n };
        if (c.rows.length !== n) return { error: 'pattern has ' + c.rows.length + ' rows, expected ' + n };
        const pattern = [];
        for (let y = 0; y < n; y++) {
            if (c.rows[y].length < n) return { error: 'pattern row ' + y + ' has ' + c.rows[y].length + ' chars, expected ' + n };
            pattern[y] = [];
            for (let x = 0; x < n; x++) {
                const ch = c.rows[y].charAt(x);
                if (ch === '.' || ch === ' ' || ch === '_' || ch === '0') { pattern[y][x] = 0; continue; }
                const l = c.legend[ch];
                if (!l) return { error: 'missing legend for "' + ch + '"' };
                if (l.type !== 'item') return { error: 'legend "' + ch + '" must be an item (only items can be placed in the grid)' };
                pattern[y][x] = l.id;
            }
        }
        const result = c.result || { type: defaults.result.type, id: defaults.result.id, quantity: 1 };
        if (c.quantity != null && !isNaN(c.quantity)) result.quantity = c.quantity;
        return { id: c.id || defaults.id, gridSize: n, pattern, shapeless: c.shapeless, priority: c.priority, category: c.category, naturalDiscovery: c.natural, requiresSwitch: c.sw, result };
    }

    // -- <GridCraftShapeless: item 10 x 2, item 11> ---------------------------------------------------------------------------
    function shapeless(args, defaults) {
        const parts = String(args).split(',').map(s => s.trim()).filter(s => s.length > 0);
        if (parts.length === 0) return { error: 'empty shapeless materials' };
        let total = 0;
        const have = {};
        for (const part of parts) {
            const t = thing(part);
            if (!t) return { error: 'bad shorthand part: "' + part + '"' };
            if (t.type !== 'item') return { error: 'shapeless cells must be items, not ' + t.type };
            if (!isFinite(t.id) || t.id <= 0) return { error: 'bad item id in shorthand' };
            if (!isFinite(t.quantity) || t.quantity <= 0) return { error: 'bad count in shorthand' };
            total += t.quantity;
            have[t.id] = (have[t.id] || 0) + t.quantity;
        }
        if (total > 9) return { error: 'too many materials (' + total + ') for a 3x3 grid' };
        const size = total > 4 ? 3 : 2, pattern = Array.from({ length: size }, () => new Array(size).fill(0));
        let at = 0;
        Object.keys(have).forEach(id => { for (let k = 0; k < have[id]; k++, at++) pattern[Math.floor(at / size)][at % size] = parseInt(id, 10); });
        return { id: defaults.id, gridSize: size, pattern, shapeless: true, priority: 0, category: P.recipeCategories[0], naturalDiscovery: false, requiresSwitch: 0,
            result: { type: defaults.result.type, id: defaults.result.id, quantity: 1 } };
    }

    // -- every recipe a note holds ------------------------------------------------------------------------------------------
    // `owner`: {type, id} of the entry the note belongs to. The recipes come in the order of the first version, which gives each
    // one its id when it does not write its own (item_7, item_7_g1, item_7_sh2…: the kind of block, and how many blocks went
    // before it): <GridCraftRecipe> blocks, then <GridCraft> ones, then the one-liners. Saved games hold these ids, so the order
    // and the spelling of the ids are not to change. Each entry also says where its text is (start, end) in the note.
    function entries(note, owner) {
        const text = String(note || ''), out = [], base = owner.type + '_' + owner.id;
        let n = 0;
        const pass = (source, form, name, make) => {
            const re = new RegExp(source, 'gi');
            let m;
            while ((m = re.exec(text)) !== null) {
                const autoId = name(n), built = make(m[1], autoId, { type: owner.type, id: owner.id });
                const e = { form, index: n, autoId, start: m.index, end: m.index + m[0].length, text: m[0] };
                if (built.error) e.error = built.error;
                else { e.recipe = built; e.recipe.source = { type: owner.type, id: owner.id, form, index: n }; }
                out.push(e);
                n++;
            }
        };
        const full = (body, id, result) => block(body, { id, result });
        pass('<GridCraftRecipe>([\\s\\S]*?)</GridCraftRecipe>', 'recipe', k => base + (k === 0 ? '' : '_' + k), full);
        pass('<GridCraft>([\\s\\S]*?)</GridCraft>', 'short', k => base + '_g' + k, full);
        pass('<GridCraftShapeless:\\s*([^>]+)>', 'shapeless', k => base + '_sh' + k, (body, id, result) => shapeless(body, { id, result }));
        return out;
    }

    // -- writing --------------------------------------------------------------------------------------------------------------
    // A recipe as a <GridCraftRecipe> block with every field it needs written down, its id first: the id is what saved games
    // remember, so the text carries it. `owner` is the entry the note belongs to: a result that is not that entry is written.
    function serialize(r, owner) {
        const symbol = {}, legend = [];
        const rows = r.pattern.map(row => row.map(id => {
            if (!id) return '0';
            if (!symbol[id]) { symbol[id] = String(legend.length + 1); legend.push(symbol[id] + ': item ' + id); }
            return symbol[id];
        }).join(''));
        const own = owner && owner.type === r.result.type && owner.id === r.result.id;
        const out = ['<GridCraftRecipe>', 'id: ' + r.id, 'gridSize: ' + r.gridSize, 'category: ' + r.category];
        if (r.priority) out.push('priority: ' + r.priority);
        if (own && r.result.quantity > 1) out.push('quantity: ' + r.result.quantity);
        if (!own) out.push('result: ' + r.result.type + ' ' + r.result.id + (r.result.quantity > 1 ? ' x' + r.result.quantity : ''));
        if (r.shapeless) out.push('shapeless: true');
        if (r.naturalDiscovery) out.push('naturalDiscovery: true');
        if (r.requiresSwitch) out.push('requiresSwitch: ' + r.requiresSwitch);
        return out.concat('pattern:', rows, 'legend:', legend, '</GridCraftRecipe>').join('\n');
    }
    const tidy = s => s.replace(/^\s+|\s+$/g, '');
    // The note with the text of an entry changed (a new block) or taken out (null)
    function replace(note, entry, text) {
        const before = String(note).slice(0, entry.start), after = String(note).slice(entry.end);
        if (text !== null) return before + text + after;
        const head = before.replace(/\s+$/, ''), tail = after.replace(/^\s+/, '');
        return head && tail ? head + '\n' + tail : head + tail;
    }
    const append = (note, text) => (tidy(String(note || '')) ? tidy(String(note)) + '\n' : '') + text;

    // -- the other tags --------------------------------------------------------------------------------------------------------
    const tagRe = name => new RegExp('<' + name + ':\\s*([^>]+)>', 'i');
    const tagValue = (note, name) => { const m = tagRe(name).exec(String(note || '')); return m ? m[1].trim() : null; };
    function withTag(note, name, value) {
        const rest = tidy(String(note || '').replace(new RegExp('^[ \\t]*<' + name + ':[^>]*>[ \\t]*\\r?\\n?', 'gim'), ''));
        return value === null || value === '' ? rest : (rest ? rest + '\n' : '') + '<' + name + ': ' + value + '>';
    }
    const idList = value => (value === null ? [] : String(value).split(',').map(s => s.trim()).filter(s => s.length > 0));
    const listTag = name => ({
        read: note => idList(tagValue(note, name)),
        write: (note, ids) => withTag(note, name, ids.length ? ids.join(', ') : null)
    });
    const discovers = listTag('GridCraftDiscovers');   // a scroll: using it teaches these recipes
    const books = listTag('GridCraftBook');            // a book: having it teaches these recipes, once
    const category = { read: note => tagValue(note, 'GridCraftCategory'), write: (note, name) => withTag(note, 'GridCraftCategory', name) };

    return { block, shapeless, entries, serialize, replace, append, discovers, books, category, thing };
});

// ---- logic/recipes.js
// The recipes the game knows: who is valid, what each one is worth on a grid, and which one a grid makes. A recipe is
// compiled when it is registered (its key and the key of what it needs), so asking what a grid makes is a look-up, not a
// walk through every recipe turning and sliding its pattern.
define('recipes', ['grid', 'params'], function (G, P) {
    const registry = [];   // in the order they were registered: the first of two equal recipes wins
    let index = null;      // gridSize -> Map(key -> [recipes]); built when first asked, dropped by every change
    let stamp = 0;         // grows with every change: whoever draws recipes knows when to draw them again

    const TYPES = ['item', 'weapon', 'armor'];

    function validate(r) {
        if (!r || typeof r !== 'object') return 'recipe is not an object';
        if (r.gridSize !== 2 && r.gridSize !== 3) return 'gridSize must be 2 or 3';
        if (!Array.isArray(r.pattern)) return 'pattern must be an array';
        if (r.pattern.length !== r.gridSize) return 'pattern row count != gridSize';
        for (let y = 0; y < r.gridSize; y++) {
            if (!Array.isArray(r.pattern[y]) || r.pattern[y].length !== r.gridSize) return 'pattern row ' + y + ' has wrong length';
            for (let x = 0; x < r.gridSize; x++) {
                const c = r.pattern[y][x];
                if (typeof c !== 'number' || c < 0 || !isFinite(c)) return 'pattern cell (' + x + ',' + y + ') is not a non-negative integer';
            }
        }
        if (G.isEmpty(r.pattern)) return 'pattern has no ingredient';
        if (!r.result || typeof r.result !== 'object') return 'result must be an object';
        if (TYPES.indexOf(r.result.type) < 0) return 'result.type must be "item", "weapon" or "armor"';
        if (typeof r.result.id !== 'number' || r.result.id <= 0) return 'result.id must be positive';
        if (r.result.quantity !== undefined && (typeof r.result.quantity !== 'number' || r.result.quantity < 1)) return 'result.quantity must be a positive integer';
        if (r.naturalDiscovery !== undefined && typeof r.naturalDiscovery !== 'boolean') return 'naturalDiscovery must be boolean';
        if (r.requiresSwitch !== undefined && (typeof r.requiresSwitch !== 'number' || r.requiresSwitch < 0)) return 'requiresSwitch must be a non-negative integer (switch id)';
        return null;
    }

    function normalize(r, order) {
        const out = {
            id: r.id != null ? String(r.id) : 'auto_' + (order + 1),
            gridSize: r.gridSize,
            pattern: G.clone(r.pattern),
            shapeless: !!r.shapeless,
            priority: typeof r.priority === 'number' ? r.priority : 0,
            category: r.category != null && String(r.category).length > 0 ? String(r.category) : P.recipeCategories[0],
            naturalDiscovery: !!r.naturalDiscovery,
            requiresSwitch: typeof r.requiresSwitch === 'number' && r.requiresSwitch > 0 ? r.requiresSwitch : 0,
            result: { type: r.result.type, id: r.result.id, quantity: r.result.quantity || 1 }
        };
        if (r.source) out.source = Object.assign({}, r.source);   // where it is written: {type, id, form, index}
        return out;
    }
    // What the grids are compared with. «shape» only means something to a shaped recipe.
    function compile(r) {
        r._loose = 'S:' + G.countKey(G.counts(r.pattern));
        r._shape = r.shapeless ? null : 'P:' + G.shapeKey(G.crop(r.pattern, G.box(r.pattern)));
        return r;
    }
    const open = r => {
        const o = { id: r.id, gridSize: r.gridSize, pattern: G.clone(r.pattern), shapeless: r.shapeless, priority: r.priority, category: r.category,
            naturalDiscovery: r.naturalDiscovery, requiresSwitch: r.requiresSwitch, result: Object.assign({}, r.result) };
        if (r.source) o.source = Object.assign({}, r.source);
        return o;
    };

    function register(r) {
        const err = validate(r);
        if (err) { console.warn('[GridCraft] recipe rejected: ' + err, r); return false; }
        const copy = compile(normalize(r, registry.length)), at = registry.findIndex(x => x.id === copy.id);
        if (at >= 0) registry[at] = copy; else registry.push(copy);
        index = null;
        stamp++;
        return true;
    }
    function unregister(id) {
        const at = registry.findIndex(x => x.id === String(id));
        if (at < 0) return false;
        registry.splice(at, 1);
        index = null;
        stamp++;
        return true;
    }
    function clear() { registry.length = 0; index = null; stamp++; }
    const find = id => registry.find(x => x.id === String(id)) || null;
    const list = () => registry.map(open);

    function table() {
        if (index) return index;
        index = {};
        registry.forEach((r, order) => {
            r._order = order;
            const bySize = index[r.gridSize] || (index[r.gridSize] = new Map()), key = r.shapeless ? r._loose : r._shape;
            if (!bySize.has(key)) bySize.set(key, []);
            bySize.get(key).push(r);
        });
        return index;
    }
    // Every recipe a grid makes (known or not), the one that wins first: higher priority, then the one registered first. A recipe
    // is for tables of its size or bigger (a 2x2 recipe is also made on a 3x3 table); on a smaller one it does not fit.
    function matching(grid) {
        if (!Array.isArray(grid) || !G.isValid(grid, grid.length)) return [];
        const sig = G.signatures(grid), by = table(), found = [];
        if (!sig) return found;
        Object.keys(by).map(Number).filter(size => size <= grid.length).forEach(size => found.push(...(by[size].get(sig.shaped) || []), ...(by[size].get(sig.loose) || [])));
        return found.sort((a, b) => b.priority - a.priority || a._order - b._order);
    }
    // What the grid makes among the recipes `usable` accepts (default: all), or null.
    function evaluate(grid, usable) {
        const hit = matching(grid).find(r => !usable || usable(r));
        return hit ? open(hit) : null;
    }
    // The other recipes that a grid of this one also makes (same arrangement, or same ingredients when either is loose).
    function rivals(recipe) {
        if (!recipe || G.isEmpty(recipe.pattern)) return [];
        const r = find(recipe.id) || compile(normalize(recipe, 0));
        return registry.filter(o => o.id !== r.id && (o.shapeless || r.shapeless ? o._loose === r._loose : o._shape === r._shape)).map(open);
    }

    // The items that some recipe (among those `usable` accepts) asks for: {id: true}.
    function materials(usable) {
        const m = {};
        registry.forEach(r => { if (!usable || usable(r)) Object.keys(G.counts(r.pattern)).forEach(id => { m[id] = true; }); });
        return m;
    }
    // The categories of the book: the ones the parameter names, then the ones recipes bring that it does not.
    function categories() {
        const out = P.recipeCategories.slice();
        registry.forEach(r => { if (out.indexOf(r.category) < 0) out.push(r.category); });
        return out;
    }

    return { validate, register, unregister, clear, find, list, matching, evaluate, rivals, materials, categories, stamp: () => stamp, count: () => registry.length };
});

// ---- mv/bridge.js
// What ties the plugin to the rest of the game: the plugin commands of the events, the scrolls and the books that teach recipes, and the
// reading of the notes once the database has loaded.
define('bridge', ['params', 'recipes', 'discovery', 'catalog', 'notes', 'scenes', 'host', 'skin'], function (P, R, D, K, N, S, H, Skin) {
    // ---- plugin commands --------------------------------------------------------------------------------------------------
    const commandOf = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function (command, args) {
        commandOf.call(this, command, args);
        const first = args && args[0], size = parseInt(first, 10);
        switch (command) {
            case 'OpenCrafting': S.openTable(size === 2 || size === 3 ? size : null); break;
            case 'OpenRecipeBook': S.openBook(); break;
            case 'DiscoverRecipe': if (first && D.learn(String(first))) S.play(P.seDiscover); break;
            case 'DiscoverAllRecipes': if (R.list().map(r => D.learn(r.id)).some(Boolean)) S.play(P.seDiscover); break;
            case 'ResetDiscoveries': D.forget(); break;
            default: break;
        }
    };

    // ---- scrolls and books -------------------------------------------------------------------------------------------------
    // A scroll (<GridCraftDiscovers: ids> on a consumable) teaches when it is used; a book (<GridCraftBook: ids>, on any item,
    // weapon or armor) teaches the first time it is had, whatever happens to it later.
    const teach = ids => { if (ids.map(D.learn).some(Boolean)) S.play(P.seDiscover); };
    const consumeItem = Game_Party.prototype.consumeItem;
    Game_Party.prototype.consumeItem = function (item) {
        consumeItem.call(this, item);
        if (item) teach(N.discovers.read(item.note));
    };
    const bookKey = item => (DataManager.isItem(item) ? 'i' : DataManager.isWeapon(item) ? 'w' : DataManager.isArmor(item) ? 'a' : null);
    const gainItem = Game_Party.prototype.gainItem;
    Game_Party.prototype.gainItem = function (item, amount, includeEquip) {
        gainItem.call(this, item, amount, includeEquip);
        if (!item || !amount || amount <= 0 || !H.system()) return;
        const ids = N.books.read(item.note), kind = bookKey(item);
        if (ids.length && kind && D.readBook(kind + (item.baseItemId || item.id))) teach(ids); // (a copy of an independent weapon is the same book)
    };

    // ---- the database -----------------------------------------------------------------------------------------------------
    let scanned = false;
    const loaded = DataManager.isDatabaseLoaded;
    DataManager.isDatabaseLoaded = function () {
        if (!loaded.call(this)) return false;
        if (!scanned) {
            scanned = true;
            Skin.attach([S.Table, S.BookScene]); // every plugin has loaded: with SAOR DOMINA, the screens follow its menus
            try { console.log('[GridCraft] ' + K.scan() + ' recetas leídas de las notas.'); } catch (e) { console.error('[GridCraft] no se pudieron leer las notas:', e); }
        }
        return true;
    };
    return {};
});

// ---- mv/draw.js
// Drawing the windows share: frames, small icons, the text that does not fit. MV squeezes what is drawn into less room than it
// needs, which makes it unreadable; here a text is always drawn at its real width, and when it does not fit it stays a moment
// at its start, slides to its end and comes in again from the right, round and round.
define('draw', [], function () {
    const HOLD = 60, GAP = 56;

    function frame(bitmap, x, y, w, h, color) {
        bitmap.fillRect(x, y, w, 1, color);
        bitmap.fillRect(x, y + h - 1, w, 1, color);
        bitmap.fillRect(x, y, 1, h, color);
        bitmap.fillRect(x + w - 1, y, 1, h, color);
    }
    // An icon at a size of its own (the book shows its grids small).
    function icon(win, index, x, y, size) {
        const bmp = ImageManager.loadSystem('IconSet'), s = Window_Base._iconWidth;
        win.contents.blt(bmp, (index % 16) * s, Math.floor(index / 16) * s, s, s, x, y, size, size);
    }
    // The text of a line at x, y in w pixels, aligned as asked when it fits: true when it did not fit (so it is sliding at `tick`).
    function fit(win, text, x, y, w, tick, align) {
        const tw = win.textWidth(text);
        if (tw <= w) { win.drawText(text, x, y, w, align || 'left'); return false; }
        slide(win, tw, x, y, w, tick, (b, dx) => b.drawText(text, dx, 0, tw + 4, win.lineHeight(), 'left'));
        return true;
    }
    // A line tw pixels wide that does not fit in w, as it is at `tick`: paint(bitmap, dx) draws it at dx on a strip one line high (with
    // the font of the window's contents).
    function slide(win, tw, x, y, w, tick, paint) {
        const lh = win.lineHeight(), cycle = tw + GAP, phase = tick % (HOLD + cycle), shift = phase < HOLD ? 0 : phase - HOLD;
        const b = win._fitBitmap && win._fitBitmap.width === w && win._fitBitmap.height === lh ? win._fitBitmap : (win._fitBitmap = new Bitmap(w, lh)), c = win.contents;
        b.clear();
        Object.assign(b, { fontFace: c.fontFace, fontSize: c.fontSize, textColor: c.textColor, outlineColor: c.outlineColor, outlineWidth: c.outlineWidth, paintOpacity: c.paintOpacity });
        paint(b, -shift);
        paint(b, cycle - shift);
        c.blt(b, 0, 0, w, lh, x, y);
    }
    // A list that slides the text of the row under the cursor when it does not fit: the rows draw their text with `drawFit`
    // and `refresh` starts with `this._over = {}`.
    function slidingList(proto) {
        const select = proto.select, update = proto.update;
        proto.select = function (index) {
            const was = this.index();
            select.call(this, index);
            if (was === this.index()) return;
            this._tick = 0;
            [was, this.index()].forEach(i => { if (i >= 0 && this._over && this._over[i]) this.redrawItem(i); });
        };
        proto.update = function () {
            update.call(this);
            const i = this.index();
            if (i >= 0 && this._over && this._over[i] && this.isOpenAndActive()) { this._tick = (this._tick || 0) + 1; this.redrawItem(i); }
        };
        proto.drawFit = function (index, text, x, y, w) {
            this._over = this._over || {};
            this._over[index] = fit(this, text, x, y, w, index === this.index() ? this._tick || 0 : 0);
        };
    }
    const fmt = (template, ...args) => String(template).replace(/%(\d)/g, (m, i) => (args[i - 1] === undefined ? m : args[i - 1]));

    return { frame, icon, fit, slide, slidingList, fmt };
});

// ---- mv/host.js
// What the rules ask of the game, and nothing else: the tables of the database, the party, the switches and what is saved. The rules
// (src/logic) go through here, so they can run with none of it.
define('host', [], function () {
    const TABLE = { items: () => (typeof $dataItems === 'undefined' ? null : $dataItems), weapons: () => (typeof $dataWeapons === 'undefined' ? null : $dataWeapons), armors: () => (typeof $dataArmors === 'undefined' ? null : $dataArmors) };
    const GROUP = { item: 'items', weapon: 'weapons', armor: 'armors' };
    const table = group => TABLE[group]() || null;
    return {
        table,
        item: (type, id) => (table(GROUP[type]) || [])[id] || null,
        system: () => (typeof $gameSystem === 'undefined' ? null : $gameSystem),
        party: () => (typeof $gameParty === 'undefined' ? null : $gameParty),
        switchOn: id => typeof $gameSwitches !== 'undefined' && !!$gameSwitches && $gameSwitches.value(id)
    };
});

// ---- mv/params.js
// The options of the plugin, read once from js/plugins.js. The keys are the ones of every version of the plugin, so the values a
// project already has stay valid.
define('params', [], function () {
    const raw = PluginManager.parameters('PERPLO_GridCraft');
    const flag = (v, d) => { const s = String(v === undefined ? '' : v).toLowerCase(); return s === 'true' || s === 'yes' || s === 'on' || s === '1' ? true : s === 'false' || s === 'no' || s === 'off' || s === '0' ? false : d; };
    const int = (v, d) => { const n = parseInt(v, 10); return isNaN(n) ? d : n; };
    const within = (v, d, lo, hi) => Math.max(lo, Math.min(hi, int(v, d)));
    const names = (v, d) => { const l = String(v === undefined ? '' : v).split(',').map(s => s.trim()).filter(s => s.length > 0); return l.length ? l : d; };
    const text = (v, d) => (v === undefined || v === '' ? d : String(v));
    const color = (v, d) => (String(v || '').trim() || d);
    const key = (v, d) => { const s = String(v || '').toLowerCase().trim(); return ['pageup', 'pagedown', 'tab', 'shift', 'control', 'menu', 'ok', 'cancel'].indexOf(s) >= 0 ? s : d; };
    // a «note» parameter comes in quotes with \n written out
    const note = v => { let s = String(v === undefined ? '' : v); if (s.length >= 2 && s[0] === '"' && s[s.length - 1] === '"') s = s.slice(1, -1); return s.replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\\\/g, '\\'); };

    const P = {
        defaultGridSize: int(raw['Default Grid Size'], 3) === 2 ? 2 : 3,
        cellSize: within(raw['Cell Size'], 48, 16, 96),
        cellSpacing: within(raw['Cell Spacing'], 4, 0, 16),
        autoDiscoverOnCraft: flag(raw['Auto Discover On Craft'], false),
        menuStyle: String(raw['Menu Style'] || 'auto') === 'mv' ? 'mv' : 'auto',
        materialCategories: names(raw['Material Categories'], ['General']),
        recipeCategories: names(raw['Recipe Categories'], ['General']),
        helpText: text(raw['Help Text'], '[Z] Colocar  [X] Volver  [Shift] Fabricar  [Q] Libro  [Tab] Ayuda'),
        tutorialKey: key(raw['Tutorial Key'], 'tab'),
        recipeBookKey: key(raw['Recipe Book Key'], 'pageup'),
        seCraft: text(raw['Craft SE'], 'Saint5'),
        seFail: text(raw['Fail SE'], 'Buzzer1'),
        seDiscover: text(raw['Discover SE'], 'Item3'),
        layoutXOffset: int(raw['Layout X Offset'], 0),
        layoutYOffset: int(raw['Layout Y Offset'], 0),
        elementGap: Math.max(0, int(raw['Element Gap'], 18)),
        inventoryWidth: Math.max(200, int(raw['Inventory Width'], 320)),
        inventoryListHeight: Math.max(120, int(raw['Inventory List Height'], 220)),
        inventoryHeaderH: Math.max(36, int(raw['Inventory Header Height'], 48)),
        cellBorderColor: color(raw['Cell Border Color'], 'rgba(255,255,255,0.45)'),
        cellBackgroundColor: color(raw['Cell Background Color'], 'rgba(0,0,0,0.35)'),
        depletedItemColor: color(raw['Depleted Item Color'], 'rgba(180,40,40,0.35)'),
        headerTextColor: color(raw['Header Text Color'], ''),
        tutorialTitle: text(raw['Tutorial Title'], 'Controles del crafteo'),
        tutorialLines: note(raw['Tutorial Lines']),
        resultText: text(raw['Result Text'], 'Resultado: %1'),
        craftedText: text(raw['Crafted Text'], 'Fabricado: %1'),
        missingText: text(raw['Missing Text'], 'Te falta %1 (tienes %2 de %3)'),
        fullText: text(raw['Full Text'], 'No cabe más: %1'),
        noMaterialsText: text(raw['No Materials Text'], '(sin materiales en esta categoría)'),
        noRecipesText: text(raw['No Recipes Text'], '(no hay recetas aprendidas en esta categoría)'),
        materialsTitle: text(raw['Materials Title'], 'Materiales'),
        bookHelpText: text(raw['Book Help Text'], '[Z] Ver detalle   [X] Volver   [Izq / Der] Cambiar categoría'),
        closeText: text(raw['Close Text'], '[X] / [Z] cerrar')
    };
    if (P.tutorialKey === P.recipeBookKey) console.warn('[GridCraft] Tutorial Key y Recipe Book Key son la misma tecla («' + P.tutorialKey + '»): solo se llegará a una de las dos pantallas.');
    return P;
});

// ---- mv/scenes.js
// The two screens: the crafting table (a grid to fill from the materials of the party, the result, the controls) and the recipe book
// (what the player has learned, by category, with the detail of each).
define('scenes', ['params', 'host', 'recipes', 'discovery', 'craft', 'grid', 'windows', 'draw', 'skin'], function (P, H, R, D, C, G, W, Draw, Skin) {
    const play = name => { if (name) AudioManager.playSe({ name, volume: 90, pitch: 100, pan: 0 }); };
    const CLOSE_FRAMES = 14, MESSAGE_FRAMES = 150;
    const subclass = (parent, name, init) => {
        function S() { this.initialize.apply(this, arguments); }
        S.prototype = Object.create(parent.prototype);
        S.prototype.constructor = S;
        S.prototype.initialize = init;
        Object.defineProperty(S, 'name', { value: name });
        return S;
    };
    const named = (type, id, quantity) => { const it = H.item(type, id); return (it ? it.name : '?') + (quantity > 1 ? ' x' + quantity : ''); };

    // ---- the table ------------------------------------------------------------------------------------------------------------
    const Table = subclass(Scene_MenuBase, 'Scene_GridCraft', function () {
        Scene_MenuBase.prototype.initialize.call(this);
        const wanted = $gameTemp._gridCraftRequestedSize || P.defaultGridSize;
        this._gridSize = wanted === 2 || wanted === 3 ? wanted : 3;
        this._grid = G.make(this._gridSize);
        this._dirty = true;
        this._recipe = null;
        this._message = null;
        this._messageTimer = 0;
        this._tutorialOpen = false;
        $gameTemp._gridCraftRequestedSize = null;
    });
    Object.assign(Table.prototype, {
        grid() { return this._grid; },
        // how many of a material the party still has to put on the table
        available(item) { return $gameParty.numItems(item) - this._countInGrid(item.id); },
        _countInGrid(id) { return this._grid.reduce((n, row) => n + row.filter(c => c === id).length, 0); },

        create() {
            Scene_MenuBase.prototype.create.call(this);
            this._helpBar = new W.Help();
            this._helpBar.y = Graphics.boxHeight - this._helpBar.height;
            this.addWindow(this._helpBar);
            this._createTable();
            this._createInventory();
            this._createTutorial();
            this._gridWindow.setHandler('ok', this.onGridOk.bind(this));
            this._gridWindow.setHandler('cancel', this._leave.bind(this));
            this._gridWindow.setHandler('craft', this.onCraftKey.bind(this));
            this._inventoryWindow.setHandler('ok', this.onInventoryOk.bind(this));
            this._inventoryWindow.setHandler('cancel', this.onInventoryCancel.bind(this));
            if (!Skin.on()) [this._helpBar, this._gridWindow, this._resultWindow, this._inventoryHeader, this._inventoryWindow].forEach(w => { w.openness = 0; w.open(); }); // they open from nothing (with DOMINA's menus, they fade in)
            this._closing = false;
            this._closeTimer = 0;
            this._gridWindow.activate();
            this._gridWindow.select(0);
            this._refreshHelp();
        },
        // the grid, the result and the materials side by side, in the middle of the screen
        _createTable() {
            const slot = P.cellSize, sp = P.cellSpacing, pad = 36, gap = P.elementGap, n = this._gridSize;
            const inner = n * slot + (n - 1) * sp, gridW = inner + pad, gridH = inner + pad, resW = slot + pad, resH = slot + pad;
            const invW = P.inventoryWidth, invH = P.inventoryHeaderH + P.inventoryListHeight;
            const totalW = gridW + gap + resW + gap + invW, height = Graphics.boxHeight - this._helpBar.height, tallest = Math.max(gridH, resH, invH);
            const ax = Math.floor((Graphics.boxWidth - totalW) / 2) + P.layoutXOffset, ay = Math.floor((height - tallest) / 2) + P.layoutYOffset;
            const middle = h => ay + Math.floor((tallest - h) / 2);
            const resX = ax + gridW + gap;
            this._gridWindow = new W.Grid(ax, middle(gridH), gridW, gridH, n, slot, sp, this);
            this._resultWindow = new W.Result(resX, middle(resH), resW, resH, slot);
            this._quantityWindow = new W.Quantity(resX, middle(resH) + resH + 4, resW, 60); // the «x5» that slides in below the result
            [this._gridWindow, this._resultWindow, this._quantityWindow].forEach(w => this.addWindow(w));
            this._inv = { x: resX + resW + gap, y: middle(invH), w: invW };
        },
        _createInventory() {
            const { x, y, w } = this._inv;
            this._inventoryHeader = new W.Header(x, y, w, P.inventoryHeaderH, []);
            this._inventoryWindow = new W.Inventory(x, y + P.inventoryHeaderH, w, P.inventoryListHeight, this, this._inventoryHeader);
            this.addWindow(this._inventoryHeader);
            this.addWindow(this._inventoryWindow);
            this._inventoryWindow.deactivate();
            this._inventoryWindow.deselect();
        },
        _createTutorial() {
            const w = Math.min(640, Graphics.boxWidth - 120), h = Math.min(420, Graphics.boxHeight - 120);
            this._tutorialWindow = new W.Tutorial(Math.floor((Graphics.boxWidth - w) / 2), Math.floor((Graphics.boxHeight - h) / 2), w, h);
            if (Skin.on()) Skin.popup(this._tutorialWindow, () => this._tutorialOpen); // over a veil, with a fade
            else this._tutorialWindow.openness = 0;
            this.addWindow(this._tutorialWindow);
        },

        // the line at the foot: a message for a moment, else what the grid makes, else the controls
        _say(text) { this._message = text; this._messageTimer = MESSAGE_FRAMES; this._refreshHelp(); },
        _refreshHelp() {
            const r = this._recipe;
            const text = this._message || (r ? Draw.fmt(P.resultText, named(r.result.type, r.result.id, r.result.quantity)) : null);
            if (text) this._helpBar.setText(text); else this._helpBar.setHints(P.helpText);
        },
        _leave() {
            if (this._closing) return;
            this._closing = true;
            if (Skin.on()) return this.popScene();   // DOMINA's fade out, and then MV's pop
            this._closeTimer = CLOSE_FRAMES;
            [this._helpBar, this._gridWindow, this._resultWindow, this._inventoryHeader, this._inventoryWindow, this._tutorialWindow, this._quantityWindow].forEach(w => { if (w.isOpen()) w.close(); });
        },
        update() {
            Scene_MenuBase.prototype.update.call(this);
            if (this._closing) { if (!Skin.on() && this._closeTimer-- <= 0) SceneManager.pop(); return; }
            if (this._tutorialOpen) { if (Input.isTriggered('cancel') || Input.isTriggered('ok') || Input.isTriggered(P.tutorialKey)) this._closeTutorial(); return; }
            if (this._messageTimer > 0 && --this._messageTimer === 0) { this._message = null; this._refreshHelp(); }
            if (this._gridWindow.active) {
                if (Input.isTriggered(P.tutorialKey)) return this._openTutorial();
                if (Input.isTriggered(P.recipeBookKey)) return SceneManager.push(BookScene);
            }
            if (this._dirty) { this._dirty = false; this._recompute(); }
        },

        onGridOk() {
            const i = this._gridWindow.index(), x = i % this._gridSize, y = Math.floor(i / this._gridSize);
            if (this._grid[y][x] !== 0) { // a filled cell is emptied
                this._grid[y][x] = 0;
                this._dirty = true;
                this._gridWindow.refresh();
                this._inventoryWindow.refresh();
                SoundManager.playCursor();
                this._gridWindow.activate();
                return;
            }
            this._inventoryWindow.refresh();
            if (this._inventoryWindow.totalAvailable() === 0) { play(P.seFail); this._gridWindow.activate(); return; }
            if (this._inventoryWindow.maxItems() === 0) this._inventoryWindow.jumpToFirstNonEmptyCategory();
            this._gridWindow.deactivate();
            this._inventoryWindow.activate();
            this._inventoryWindow.select(0);
        },
        onInventoryOk() {
            const item = this._inventoryWindow.item();
            if (!item || this.available(item) <= 0) { SoundManager.playBuzzer(); this._inventoryWindow.refresh(); this._inventoryWindow.activate(); return; }
            const i = this._gridWindow.index();
            this._grid[Math.floor(i / this._gridSize)][i % this._gridSize] = item.id;
            this._dirty = true;
            SoundManager.playOk();
            this._gridWindow.refresh();
            this._inventoryWindow.refresh();
            this._backToGrid();
        },
        onInventoryCancel() { SoundManager.playCancel(); this._backToGrid(); },
        _backToGrid() { this._inventoryWindow.deactivate(); this._inventoryWindow.deselect(); this._gridWindow.activate(); },

        // Shift: make what the grid makes. Nothing is taken unless everything can be done (craft.js looks at the party again).
        onCraftKey() {
            const recipe = this._recipe;
            if (recipe) {
                const done = C.make(recipe, $gameParty);
                if (done.ok) {
                    play(P.seCraft);
                    if (done.learned) play(P.seDiscover);
                    this._say(Draw.fmt(P.craftedText, named(recipe.result.type, recipe.result.id, recipe.result.quantity)));
                    this._grid = G.make(this._gridSize);
                } else {
                    play(P.seFail);
                    const why = done.reason === 'missing' ? Draw.fmt(P.missingText, done.item.name, done.have, done.need) : done.reason === 'full' ? Draw.fmt(P.fullText, done.item.name) : null;
                    if (why) this._say(why); else this._refreshHelp();
                }
                this._dirty = true;
                this._gridWindow.refresh();
                this._inventoryWindow.refresh();
            } else play(P.seFail);
            this._gridWindow.activate();
        },
        _recompute() {
            const r = R.evaluate(this._grid, D.usable);
            this._recipe = r;
            this._resultWindow.setRecipe(r, r ? (C.plan(r, $gameParty).ok ? 'ready' : 'blocked') : G.isEmpty(this._grid) ? 'empty' : 'none');
            const q = r ? r.result.quantity : 0, shown = this._quantityWindow.isOpen() || this._quantityWindow._opening;
            this._quantityWindow.setQuantity(q);
            if (q > 1 && !shown) this._quantityWindow.open();
            if (q <= 1 && shown) this._quantityWindow.close();
            this._refreshHelp();
        },
        _openTutorial() { this._gridWindow.deactivate(); this._tutorialWindow.refresh(); if (!Skin.on()) this._tutorialWindow.open(); this._tutorialOpen = true; },
        _closeTutorial() { if (!Skin.on()) this._tutorialWindow.close(); this._tutorialOpen = false; this._gridWindow.activate(); }
    });

    // ---- the book -------------------------------------------------------------------------------------------------------------
    const BookScene = subclass(Scene_MenuBase, 'Scene_GridCraftRecipeBook', function () { Scene_MenuBase.prototype.initialize.call(this); });
    Object.assign(BookScene.prototype, {
        create() {
            Scene_MenuBase.prototype.create.call(this);
            this._helpBar = new W.Help();
            this._helpBar.y = Graphics.boxHeight - this._helpBar.height;
            this._helpBar.setHints(P.bookHelpText);
            this.addWindow(this._helpBar);
            const w = 460, headerH = 48, listH = 400, x = Math.floor((Graphics.boxWidth - w) / 2), y = Math.max(4, Math.floor((Graphics.boxHeight - this._helpBar.height - (headerH + listH)) / 2));
            this._header = new W.Header(x, y, w, headerH, R.categories());
            this._list = new W.Book(x, y + headerH, w, listH, this._header);
            this.addWindow(this._header);
            this.addWindow(this._list);
            this._list.setHandler('cancel', this._leave.bind(this));
            this._list.setHandler('ok', this._openDetail.bind(this));
            this._list.activate();
            this._list.select(0);
            const dw = Math.min(500, Graphics.boxWidth - 40), dh = Math.min(520, Graphics.boxHeight - 40);
            this._detail = new W.Detail(Math.floor((Graphics.boxWidth - dw) / 2), Math.floor((Graphics.boxHeight - dh) / 2), dw, dh);
            this.addWindow(this._detail);
            this._detailOpen = false;
            if (Skin.on()) Skin.popup(this._detail, () => this._detailOpen);
            else [this._helpBar, this._header, this._list].forEach(win => { win.openness = 0; win.open(); });
            this._closing = false;
            this._closeTimer = 0;
        },
        _openDetail() {
            const r = this._list.currentRecipe();
            if (!r) { this._list.activate(); return; }
            this._detail.setRecipe(r);
            this._detailOpen = true;
            if (!Skin.on()) this._detail.open();
            this._list.deactivate();
        },
        _closeDetail() { this._detailOpen = false; if (!Skin.on()) this._detail.close(); this._list.activate(); },
        _leave() {
            if (this._closing) return;
            this._closing = true;
            if (Skin.on()) return this.popScene();
            this._closeTimer = CLOSE_FRAMES;
            [this._helpBar, this._header, this._list, this._detail].forEach(w => { if (w.isOpen()) w.close(); });
        },
        update() {
            Scene_MenuBase.prototype.update.call(this);
            if (this._closing) { if (!Skin.on() && this._closeTimer-- <= 0) SceneManager.pop(); return; }
            if ((Skin.on() ? this._detailOpen : this._detail.openness >= 255) && (Input.isTriggered('cancel') || Input.isTriggered('ok'))) this._closeDetail();
        }
    });

    function openTable(size) {
        $gameTemp._gridCraftRequestedSize = size === 2 || size === 3 ? size : null;
        SceneManager.push(Table);
    }
    return { Table, BookScene, openTable, openBook: () => SceneManager.push(BookScene), play };
});

// ---- mv/skin.js
// How the screens look. On their own they are MV's windows with the colours of the options. With SAOR DOMINA in the project (which brings
// PERPLO_MENU_CORE) they follow its menus by code: the same dark backdrop, a panel behind each window, the cursor and the colours of
// the skin in use, and the same fade in and out. The option «Menu Style» can turn that off. The colours the developer changed in the
// options are respected; only the ones left as shipped follow the skin.
define('skin', ['params', 'draw'], function (P, Draw) {
    const SHIPPED = { border: 'rgba(255,255,255,0.45)', back: 'rgba(0,0,0,0.35)' };
    // DOMINA's menu toolkit, or null: DOMINA there, its menus able to dress a scene of another plugin, and the option not off.
    const toolkit = () => {
        const D = window.PERPLO && PERPLO.MenuDraw;
        return P.menuStyle !== 'mv' && window.SAOR && SAOR.DOMINA && D && D.styleScene && PERPLO.Theme ? D : null;
    };
    let on = false;
    const token = name => PERPLO.Theme.token(name);
    // MV's names of its keys, as the texts of the options write them between brackets, and the action each one does
    const KEYS = { z: ['ok'], enter: ['ok'], space: ['ok'], x: ['escape'], esc: ['escape'], escape: ['escape'], shift: ['shift'], q: ['pageup'], w: ['pagedown'], tab: ['tab'] };
    const KEY_GAP = 6, TEXT_GAP = 20, CAP_H = 22;
    // «[Z] Colocar  [X] Volver» in pieces: a key (its caps: the name and the action of each) or a text.
    const pieces = text => String(text).split(/(\[[^\]]+\])/).map(part => {
        const key = /^\[([^\]]+)\]$/.exec(part);
        if (!key) return { text: part.replace(/\s+/g, ' ').trim() };
        const name = key[1].trim(), acts = KEYS[name.toLowerCase()];
        return { caps: acts ? acts.map(a => ({ label: PERPLO.Controls.glyph(a), symbol: a })) : [{ label: name, symbol: null }] };
    }).filter(p => p.caps || p.text);
    const fontOf = c => ({ fontFace: c.fontFace, fontSize: c.fontSize, textColor: c.textColor, outlineColor: c.outlineColor, outlineWidth: c.outlineWidth });
    return {
        // The scenes are dressed once, when every plugin has loaded (this plugin may come before DOMINA in the list).
        attach(classes) {
            const D = toolkit();
            on = !!D && classes.map(c => D.styleScene(c)).every(Boolean);
            return on;
        },
        on: () => on,
        popup: (win, when) => { if (on) PERPLO.MenuDraw.popup(win, when, true); },
        // cells: the border and the fill
        border: () => (on && P.cellBorderColor === SHIPPED.border ? token('borderSoft') : P.cellBorderColor),
        back: () => (on && P.cellBackgroundColor === SHIPPED.back ? token('panelInset') : P.cellBackgroundColor),
        // a cell with a material on it: a little lighter than an empty one
        filled: () => (on ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.08)'),
        // titles and notes: the accent of the skin, or MV's system colour
        accent: win => (on ? token('accent') : win.systemColor()),
        header: win => (P.headerTextColor || (on ? token('accent') : win.systemColor())),
        short: () => (on ? token('negative') : '#ff6666'),   // a material that is missing
        // the frame of the result: it makes something / it would, but the party lacks a material or room / the grid makes nothing
        ready: () => (on ? token('positive') : '#7ee08a'),
        blocked: () => (on ? token('warning') : '#ffc04d'),
        none: () => (on ? token('negative') : '#ff6666'),
        // «[Z] Colocar  [X] Volver» drawn as DOMINA's menus draw their keys (the icon chosen in F7 → Menús, or the key's name in its
        // box), the keys the player really uses (PERPLO_CORE's controls), and the rest as text; on one line at x, y in w pixels, aligned
        // as asked, sliding at `tick` when it does not fit. Answers whether it slides, or null when it is not drawn so (without DOMINA,
        // or with its option «Ayudas en pantalla» off): then the caller draws the text.
        hints(win, text, x, y, w, tick, align) {
            const D = window.PERPLO && PERPLO.MenuDraw;
            if (!on || !D || !D.keycap || !PERPLO.Controls || !PERPLO.Controls.glyph || !D.opt('hints', true)) return null;
            const parts = pieces(text), c = win.contents, font = fontOf(c), lh = win.lineHeight();
            const scratch = win._capScratch || (win._capScratch = new Bitmap(8, 8));
            parts.forEach((p, i) => {
                p.w = p.caps ? p.caps.reduce((s, k, j) => s + D.capWidth(scratch, k.label, k.symbol) + (j ? KEY_GAP : 0), 0) : win.textWidth(p.text);
                p.gap = i === parts.length - 1 ? 0 : p.caps || /^\W+$/.test(p.text) ? KEY_GAP : TEXT_GAP;
            });
            const tw = parts.reduce((s, p) => s + p.w + p.gap, 0);
            const paint = (b, dx, dy) => parts.forEach(p => {
                if (p.caps) p.caps.forEach(k => { dx += D.keycap(b, k.label, dx, dy + Math.floor((lh - CAP_H) / 2), k.symbol) + KEY_GAP; });
                else { Object.assign(b, font); b.drawText(p.text, dx, dy, p.w + 4, lh, 'left'); dx += p.w; }
                dx += p.gap - (p.caps ? KEY_GAP : 0);
            });
            if (tw > w) { Draw.slide(win, tw, x, y, w, tick, (b, dx) => paint(b, dx, 0)); Object.assign(c, font); return true; }
            paint(c, x + (align === 'center' ? Math.floor((w - tw) / 2) : align === 'right' ? w - tw : 0), y);
            Object.assign(c, font);
            return false;
        },
        // «[Z] Colocar» as text: with DOMINA the keys the player really uses (PERPLO_CORE's controls), not MV's
        keys: text => (on && PERPLO.Controls && PERPLO.Controls.glyph ? text.replace(/\[([^\]]+)\]/g, (m, name) => (KEYS[name.trim().toLowerCase()] ? '[' + KEYS[name.trim().toLowerCase()].map(PERPLO.Controls.glyph).join(' / ') + ']' : m)) : text)
    };
});

// ---- mv/windows.js
// The windows of the table and of the book: the grid, the result, the quantity that slides in, the categories, the materials the
// party holds, the controls and the book with the detail of a recipe.
define('windows', ['params', 'host', 'recipes', 'discovery', 'catalog', 'draw', 'skin'], function (P, H, R, D, K, Draw, Skin) {
    const IW = () => Window_Base._iconWidth, IH = () => Window_Base._iconHeight;
    const heldOf = id => $gameParty.numItems(H.item('item', id));
    // (each class is named like the ones of MV, so the console and the tests can say what a window is)
    const subclass = (parent, name, init) => {
        function W() { this.initialize.apply(this, arguments); }
        W.prototype = Object.create(parent.prototype);
        W.prototype.constructor = W;
        W.prototype.initialize = init;
        Object.defineProperty(W, 'name', { value: name });
        return W;
    };

    // ---- the grid: the cells the player fills ----------------------------------------------------------------------------
    const Grid = subclass(Window_Selectable, 'Window_GridCraftGrid', function (x, y, w, h, size, slot, spacing, scene) {
        this._gridSize = size; this._slot = slot; this._sp = spacing; this._scene = scene;
        Window_Selectable.prototype.initialize.call(this, x, y, w, h);
        // MV puts a window's cursor under its contents, and the cells fill the contents (opaque with DOMINA's skin): the cursor
        // was hidden under them. On the grid it goes over them.
        this.removeChild(this._windowCursorSprite);
        this.addChildAt(this._windowCursorSprite, this.children.indexOf(this._windowContentsSprite) + 1);
        this.refresh();
        this.activate();
    });
    Object.assign(Grid.prototype, {
        maxCols() { return this._gridSize; },
        maxItems() { return this._gridSize * this._gridSize; },
        itemHeight() { return this._slot + this._sp; },
        spacing() { return this._sp; },
        itemRect(index) {
            const rect = new Rectangle();
            rect.x = (index % this._gridSize) * (this._slot + this._sp);
            rect.y = Math.floor(index / this._gridSize) * (this._slot + this._sp);
            rect.width = this._slot;
            rect.height = this._slot;
            return rect;
        },
        drawAllItems() { for (let i = 0; i < this.maxItems(); i++) this.drawItem(i); },
        drawItem(index) {
            const rect = this.itemRect(index), id = this._scene.grid()[Math.floor(index / this._gridSize)][index % this._gridSize], item = id ? H.item('item', id) : null;
            this.contents.clearRect(rect.x, rect.y, rect.width, rect.height);
            this.contents.fillRect(rect.x, rect.y, rect.width, rect.height, Skin.back());
            if (item) this.contents.fillRect(rect.x, rect.y, rect.width, rect.height, Skin.filled());
            Draw.frame(this.contents, rect.x, rect.y, rect.width, rect.height, Skin.border());
            if (item) this.drawIcon(item.iconIndex, rect.x + Math.floor((rect.width - IW()) / 2), rect.y + Math.floor((rect.height - IH()) / 2));
        },
        processHandling() {
            Window_Selectable.prototype.processHandling.call(this);
            if (this.isOpenAndActive() && Input.isTriggered('shift') && this.isHandled('craft')) this.callHandler('craft');
        },
        // the grid does not scroll: no overflow arrows
        updateArrows() { this.downArrowVisible = false; this.upArrowVisible = false; }
    });

    // ---- the result: what the grid makes ---------------------------------------------------------------------------------
    // Its frame says how things stand: 'ready' (it can be made now), 'blocked' (the grid makes it, but a material is missing or
    // there is no room for it: the icon dimmed), 'none' (materials on the grid that make nothing: a cross) or 'empty'.
    const Result = subclass(Window_Base, 'Window_GridCraftResult', function (x, y, w, h, slot) {
        this._slot = slot; this._recipe = null; this._state = 'empty';
        Window_Base.prototype.initialize.call(this, x, y, w, h);
        this.refresh();
    });
    Object.assign(Result.prototype, {
        setRecipe(r, state) { this._recipe = r; this._state = state || (r ? 'ready' : 'empty'); this.refresh(); },
        state() { return this._state; },
        refresh() {
            this.contents.clear();
            const s = this._slot, cx = Math.floor((this.contentsWidth() - s) / 2), cy = Math.floor((this.contentsHeight() - s) / 2);
            const color = { ready: Skin.ready(), blocked: Skin.blocked(), none: Skin.none() }[this._state];
            this.contents.fillRect(cx, cy, s, s, Skin.back());
            Draw.frame(this.contents, cx, cy, s, s, color || Skin.border());
            if (color) Draw.frame(this.contents, cx + 1, cy + 1, s - 2, s - 2, color);
            const item = this._recipe && H.item(this._recipe.result.type, this._recipe.result.id);
            if (item) {
                this.changePaintOpacity(this._state === 'ready');
                this.drawIcon(item.iconIndex, cx + Math.floor((s - IW()) / 2), cy + Math.floor((s - IH()) / 2));
                this.changePaintOpacity(true);
            } else if (this._state === 'none') {
                const m = Math.floor(s * 0.3), c = this.contents._context;   // a cross: what is on the grid makes nothing
                c.save(); c.strokeStyle = color; c.lineWidth = 3; c.lineCap = 'round';
                c.beginPath(); c.moveTo(cx + m, cy + m); c.lineTo(cx + s - m, cy + s - m); c.moveTo(cx + s - m, cy + m); c.lineTo(cx + m, cy + s - m); c.stroke();
                c.restore(); this.contents._setDirty();
            }
        }
    });

    // ---- «x5» under the result, only when it gives more than one -----------------------------------------------------------
    const Quantity = subclass(Window_Base, 'Window_GridCraftResultQty', function (x, y, w, h) {
        Window_Base.prototype.initialize.call(this, x, y, w, h);
        this._quantity = 0;
        this.openness = 0;
    });
    Object.assign(Quantity.prototype, {
        setQuantity(q) { if (this._quantity !== q) { this._quantity = q; this.refresh(); } },
        refresh() {
            this.contents.clear();
            if (this._quantity <= 1) return;
            this.contents.fontSize = 26;
            this.changeTextColor(Skin.accent(this));
            this.drawText('x' + this._quantity, 0, Math.floor((this.contentsHeight() - 30) / 2), this.contentsWidth(), 'center');
            this.resetFontSettings();
            this.resetTextColor();
        }
    });

    // ---- the category: ◀ name ▶ -------------------------------------------------------------------------------------------
    const Header = subclass(Window_Base, 'Window_GridCraftCategoryHeader', function (x, y, w, h, list) {
        this._categories = list; this._at = 0;
        Window_Base.prototype.initialize.call(this, x, y, w, h);
        this.refresh();
    });
    Object.assign(Header.prototype, {
        standardPadding() { return 12; },
        setCategories(list) { this._categories = list; if (this._at >= list.length) this._at = 0; this.refresh(); },
        setIndex(i) { if (i >= 0 && i < this._categories.length) { this._at = i; this.refresh(); } },
        refresh() {
            this.contents.clear();
            const name = this._categories[this._at] || '', text = this._categories.length > 1 ? '◀  ' + name + '  ▶' : name;
            this.contents.textColor = Skin.header(this);
            Draw.fit(this, text, 0, Math.floor((this.contentsHeight() - this.lineHeight()) / 2), this.contentsWidth(), 0, 'center');
            this.resetTextColor();
        }
    });

    // ---- the materials the party holds that some recipe asks for -----------------------------------------------------------
    // Only the ones of recipes the player may try: a secret recipe does not give itself away by the materials it uses.
    const wanted = () => R.materials(D.usable);
    const Inventory = subclass(Window_Selectable, 'Window_GridCraftInventory', function (x, y, w, h, scene, header) {
        this._scene = scene; this._header = header; this._at = 0; this._data = [];
        Window_Selectable.prototype.initialize.call(this, x, y, w, h);
        this.refresh();
    });
    Object.assign(Inventory.prototype, {
        maxCols() { return 1; },
        maxItems() { return this._data.length; },
        itemHeight() { return Math.max(this.lineHeight(), IH() + 4); },
        item() { return this._data[this.index()]; },
        categories() { return K.materialCategories(); },
        makeItemList() {
            const known = wanted(), cat = this.categories()[this._at];
            this._data = $gameParty.items().filter(it => it && DataManager.isItem(it) && it.itypeId === 1 && $gameParty.numItems(it) > 0 && known[it.id] && K.materialCategory(it.id) === cat);
        },
        // how many materials of any category could go on the table (to say «nothing to place» before opening the list)
        totalAvailable() {
            const known = wanted();
            return $gameParty.items().filter(it => it && DataManager.isItem(it) && it.itypeId === 1 && $gameParty.numItems(it) > 0 && known[it.id]).length;
        },
        jumpToFirstNonEmptyCategory() {
            const saved = this._at, n = this.categories().length;
            for (let off = 0; off < n; off++) {
                this._at = (saved + off) % n;
                this.refresh();
                if (this._data.length > 0) return true;
            }
            this._at = saved;
            this.refresh();
            return false;
        },
        refresh() {
            this._over = {};
            if (this._at >= this.categories().length) this._at = 0;
            this.makeItemList();
            this.createContents();
            if (this._data.length === 0) {
                this.select(-1);
                this.setCursorRect(0, 0, 0, 0);
                this.changeTextColor(Skin.accent(this));
                this.drawText(P.noMaterialsText, 0, Math.floor(this.contentsHeight() / 2) - 18, this.contentsWidth(), 'center');
                this.resetTextColor();
            } else {
                if (this.index() < 0) this.select(0);
                this.drawAllItems();
            }
            if (this._header) { this._header.setCategories(this.categories()); this._header.setIndex(this._at); }
        },
        isCursorVisible() { return this.maxItems() > 0 && Window_Selectable.prototype.isCursorVisible.call(this); },
        isCurrentItemEnabled() { return this.item() != null; },
        // left and right change the category even when it is empty; up and down need rows
        processCursorMove() {
            if (!this.isOpenAndActive()) return;
            if (Input.isRepeated('right')) this.cursorRight(Input.isTriggered('right'));
            if (Input.isRepeated('left')) this.cursorLeft(Input.isTriggered('left'));
            if (this.maxItems() > 0) {
                const last = this.index();
                if (Input.isRepeated('down')) this.cursorDown(Input.isTriggered('down'));
                if (Input.isRepeated('up')) this.cursorUp(Input.isTriggered('up'));
                if (this.index() !== last) SoundManager.playCursor();
            }
        },
        drawItem(index) {
            const item = this._data[index];
            if (!item) return;
            const rect = this.itemRectForText(index), left = this._scene.available(item), gone = left <= 0;
            if (gone) { const full = this.itemRect(index); this.contents.fillRect(full.x, full.y, full.width, full.height, P.depletedItemColor); } // red: none left
            this.changePaintOpacity(!gone);
            this.drawIcon(item.iconIndex, rect.x, rect.y + Math.floor((rect.height - IH()) / 2));
            const qty = 'x' + left, qtyW = this.textWidth(qty) + 8, nameX = rect.x + IW() + 6;
            this.drawFit(index, item.name, nameX, rect.y, rect.width - (nameX - rect.x) - qtyW);
            this.changeTextColor(gone ? Skin.short() : this.normalColor());
            this.drawText(qty, rect.x, rect.y, rect.width, 'right');
            this.resetTextColor();
            this.changePaintOpacity(true);
        },
        step(dir) {
            const n = this.categories().length;
            if (n <= 1) { SoundManager.playBuzzer(); return; }
            this._at = (this._at + dir + n) % n;
            this.refresh();
            SoundManager.playCursor();
        },
        cursorRight() { this.step(1); },
        cursorLeft() { this.step(-1); },
        cursorPagedown() {},
        cursorPageup() {}
    });
    Draw.slidingList(Inventory.prototype);

    // A line of text with keys between brackets: drawn with DOMINA's keys (Skin.hints), else as the text it always was. True when it slides.
    const keysLine = (win, text, x, y, w, tick, align) => {
        const slides = Skin.hints(win, text, x, y, w, tick, align);
        return slides === null ? Draw.fit(win, Skin.keys(text), x, y, w, tick, align) : slides;
    };

    // ---- the line at the foot: a message, or the controls (with DOMINA, its keys) ------------------------------------------
    const Help = subclass(Window_Help, 'Window_GridCraftHelp', function () {
        Window_Help.prototype.initialize.call(this, 1);
        this._tick = 0; this._slides = false; this._hints = false;
    });
    Object.assign(Help.prototype, {
        // the controls, «[Z] Colocar  [X] Volver»
        setHints(text) { if (this._hints && this._text === text) return; this._hints = true; this._text = text; this._tick = 0; this.refresh(); },
        setText(text) { if (!this._hints && this._text === text) return; this._hints = false; this._text = text; this.refresh(); },
        refresh() {
            this.contents.clear();
            this._slides = false;
            if (!this._hints) return this.drawTextEx(this._text, this.textPadding(), 0);
            const slides = Skin.hints(this, this._text, this.textPadding(), 0, this.contentsWidth() - this.textPadding() * 2, this._tick);
            if (slides === null) this.drawTextEx(Skin.keys(this._text), this.textPadding(), 0);
            this._slides = !!slides;
        },
        update() {
            Window_Help.prototype.update.call(this);
            if (this._slides && this.isOpen() && this.visible) { this._tick++; this.refresh(); }
        }
    });

    // ---- the controls ------------------------------------------------------------------------------------------------------
    const Tutorial = subclass(Window_Base, 'Window_GridCraftTutorial', function (x, y, w, h) {
        Window_Base.prototype.initialize.call(this, x, y, w, h);
        this._tick = 0; this._slides = false;
        this.refresh();
    });
    Object.assign(Tutorial.prototype, {
        refresh() {
            this.contents.clear();
            const cw = this.contentsWidth(), lh = this.lineHeight(), lines = P.tutorialLines.split('\n');
            let over = false;
            this.changeTextColor(Skin.accent(this));
            over = Draw.fit(this, P.tutorialTitle, 0, 0, cw, this._tick, 'center') || over;
            this.resetTextColor();
            this.contents.fillRect(0, lh + 4, cw, 1, 'rgba(255,255,255,0.4)');
            lines.forEach((line, i) => {
                const y = lh + 12 + i * lh;
                if (y + lh <= this.contentsHeight() - lh) over = keysLine(this, line, 8, y, cw - 16, this._tick) || over;
            });
            this.changeTextColor(Skin.accent(this));
            over = keysLine(this, P.closeText, 0, this.contentsHeight() - lh, cw, this._tick, 'center') || over;
            this.resetTextColor();
            this._slides = over;
        },
        update() {
            Window_Base.prototype.update.call(this);
            if (this._slides && this.isOpen() && this.visible) { this._tick++; this.refresh(); }
        }
    });

    // ---- the book ------------------------------------------------------------------------------------------------------------
    const BOOK_ROW = 56, MINI = 14, MINI_GAP = 2;
    const Book = subclass(Window_Selectable, 'Window_GridCraftRecipeBookList', function (x, y, w, h, header) {
        this._header = header; this._at = 0; this._data = [];
        Window_Selectable.prototype.initialize.call(this, x, y, w, h);
        this.refresh();
    });
    Object.assign(Book.prototype, {
        maxCols() { return 1; },
        maxItems() { return this._data.length; },
        itemHeight() { return BOOK_ROW; },
        categories() { return R.categories(); },
        currentRecipe() { return this._data[this.index()] || null; },
        makeItemList() {
            const cat = this.categories()[this._at];
            this._data = R.list().filter(r => r.category === cat && D.isKnown(r.id));
        },
        refresh() {
            this._over = {};
            if (this._at >= this.categories().length) this._at = 0;
            this.makeItemList();
            this.createContents();
            if (this._data.length === 0) {
                this.select(-1);
                this.setCursorRect(0, 0, 0, 0);
                this.changeTextColor(Skin.accent(this));
                this.drawText(P.noRecipesText, 0, Math.floor(this.contentsHeight() / 2) - 18, this.contentsWidth(), 'center');
                this.resetTextColor();
            } else {
                if (this.index() < 0) this.select(0);
                this.drawAllItems();
            }
            if (this._header) { this._header.setCategories(this.categories()); this._header.setIndex(this._at); }
        },
        isCursorVisible() { return this.maxItems() > 0 && Window_Selectable.prototype.isCursorVisible.call(this); },
        processCursorMove() {
            if (!this.isOpenAndActive()) return;
            if (Input.isRepeated('right')) this.cursorRight(Input.isTriggered('right'));
            if (Input.isRepeated('left')) this.cursorLeft(Input.isTriggered('left'));
            if (this.maxItems() > 0) {
                const last = this.index();
                if (Input.isRepeated('down')) this.cursorDown(Input.isTriggered('down'));
                if (Input.isRepeated('up')) this.cursorUp(Input.isTriggered('up'));
                if (this.index() !== last) SoundManager.playCursor();
            }
        },
        processOk() {
            if (this.maxItems() <= 0) { SoundManager.playBuzzer(); return; }
            if (this.isHandled('ok')) { this.playOkSound(); this.updateInputData(); this.callOkHandler(); }
        },
        // The recipe as it sits on the table, small, at the end of its row.
        drawMini(recipe, x, y) {
            const n = recipe.gridSize;
            for (let cy = 0; cy < n; cy++) for (let cx = 0; cx < n; cx++) {
                const px = x + cx * (MINI + MINI_GAP), py = y + cy * (MINI + MINI_GAP), item = recipe.pattern[cy][cx] ? H.item('item', recipe.pattern[cy][cx]) : null;
                this.contents.fillRect(px, py, MINI, MINI, Skin.back());
                Draw.frame(this.contents, px, py, MINI, MINI, 'rgba(255,255,255,0.22)');
                if (item) Draw.icon(this, item.iconIndex, px, py, MINI);
            }
        },
        drawItem(index) {
            const recipe = this._data[index];
            if (!recipe) return;
            const rect = this.itemRect(index), item = H.item(recipe.result.type, recipe.result.id), lh = this.lineHeight();
            const side = recipe.gridSize * MINI + (recipe.gridSize - 1) * MINI_GAP;
            this.contents.fillRect(rect.x + 8, rect.y + rect.height - 1, rect.width - 16, 1, 'rgba(255,255,255,0.10)');
            this.drawMini(recipe, rect.x + rect.width - 8 - side, rect.y + Math.floor((rect.height - side) / 2));
            if (item) this.drawIcon(item.iconIndex, rect.x + 8, rect.y + Math.floor((rect.height - IH()) / 2));
            const textX = rect.x + 8 + IW() + 10, qty = recipe.result.quantity > 1 ? ' x' + recipe.result.quantity : '';
            this.drawFit(index, (item ? item.name : '?') + qty, textX, rect.y + Math.floor((rect.height - lh) / 2), rect.x + rect.width - side - 16 - textX);
        },
        step(dir) {
            const n = this.categories().length;
            if (n <= 1) { SoundManager.playBuzzer(); return; }
            this._at = (this._at + dir + n) % n;
            this.refresh();
            SoundManager.playCursor();
        },
        cursorRight() { this.step(1); },
        cursorLeft() { this.step(-1); },
        cursorPagedown() {},
        cursorPageup() {}
    });
    Draw.slidingList(Book.prototype);

    // ---- one recipe in detail: its grid, what it makes and what it asks for (with what the party has) ----------------------
    const Detail = subclass(Window_Base, 'Window_GridCraftRecipeDetail', function (x, y, w, h) {
        Window_Base.prototype.initialize.call(this, x, y, w, h);
        this._recipe = null;
        this.openness = Skin.on() ? 255 : 0;   // (with DOMINA's menus it comes up with its fade, not by opening)
    });
    Object.assign(Detail.prototype, {
        setRecipe(r) { this._recipe = r; this.refresh(); },
        line(y) { const cw = this.contentsWidth(); this.contents.fillRect(Math.floor(cw * 0.1), y, Math.floor(cw * 0.8), 1, 'rgba(255,255,255,0.25)'); },
        refresh() {
            this.contents.clear();
            const r = this._recipe;
            if (!r) return;
            const cw = this.contentsWidth(), lh = this.lineHeight(), cell = 40, gap = 3, item = H.item(r.result.type, r.result.id);
            const side = r.gridSize * cell + (r.gridSize - 1) * gap, gx = Math.floor((cw - side) / 2);
            for (let cy = 0; cy < r.gridSize; cy++) for (let cx = 0; cx < r.gridSize; cx++) {
                const px = gx + cx * (cell + gap), py = 8 + cy * (cell + gap), mat = r.pattern[cy][cx] ? H.item('item', r.pattern[cy][cx]) : null;
                this.contents.fillRect(px, py, cell, cell, Skin.back());
                Draw.frame(this.contents, px, py, cell, cell, Skin.border());
                if (mat) this.drawIcon(mat.iconIndex, px + Math.floor((cell - IW()) / 2), py + Math.floor((cell - IH()) / 2));
            }
            let y = 8 + side + 14;
            this.line(y);
            y += 10;
            if (item) {
                this.drawIcon(item.iconIndex, Math.floor((cw - IW()) / 2), y);
                y += IH() + 4;
                Draw.fit(this, item.name, 0, y, cw, 0, 'center');
                y += lh;
                if (r.result.quantity > 1) {
                    this.contents.fontSize = 20;
                    this.changeTextColor(Skin.accent(this));
                    this.drawText('x' + r.result.quantity, 0, y, cw, 'center');
                    this.resetTextColor();
                    this.resetFontSettings();
                    y += lh;
                }
            }
            y += 6;
            this.line(y);
            y += 8;
            const need = [], count = {};
            r.pattern.forEach(row => row.forEach(id => { if (id) { if (!count[id]) { count[id] = 0; need.push(id); } count[id]++; } }));
            this.contents.fontSize = 18;
            this.changeTextColor(Skin.accent(this));
            this.drawText(P.materialsTitle + ':', 0, y, cw, 'center');
            this.resetTextColor();
            this.resetFontSettings();
            y += lh - 4;
            need.forEach(id => {
                const mat = H.item('item', id), held = heldOf(id);
                if (!mat) return;
                const x = 24, w = cw - 48, have = '(' + held + ')';
                this.drawIcon(mat.iconIndex, x, y);
                this.changeTextColor(held >= count[id] ? this.normalColor() : Skin.short());
                this.drawText('x' + count[id] + '  ' + have, x, y, w, 'right');
                this.resetTextColor();
                Draw.fit(this, mat.name, x + IW() + 6, y, w - IW() - 6 - this.textWidth('x' + count[id] + '  ' + have) - 8, 0);
                y += lh;
            });
            this.changeTextColor(Skin.accent(this));
            keysLine(this, P.closeText, 0, this.contentsHeight() - lh, cw, 0, 'center');
            this.resetTextColor();
        }
    });

    return { Grid, Result, Quantity, Header, Inventory, Help, Tutorial, Book, Detail };
});

// ---- boot.js
// PERPLO_GridCraft stands alone: it needs no other plugin (it is no part of the PERPLO suite, but a feature to add to a project). What
// it shows to the rest of the game is `GridCraft`: the same names the first versions had for scripts and events, and the parts the
// editor of SAOR DOMINA (F7) uses to read and write recipes when that plugin is there.
if (typeof Game_Map === 'undefined') return;
const P = use('params'), R = use('recipes'), D = use('discovery'), C = use('craft'), S = use('scenes'), K = use('catalog'), N = use('notes');
use('bridge');

const GridCraft = window.GridCraft = window.GridCraft || {};
Object.assign(GridCraft, {
    version: '2.3.0',
    Params: P,
    // how the screens look: 'domina' (following the menus of SAOR DOMINA) or 'mv'
    skin: () => (use('skin').on() ? 'domina' : 'mv'),
    Recipes: R, Notes: N, Catalog: K, Discovery: D, Craft: C, Grid: use('grid'),
    // reads every note again (after the editor changed one)
    rescan: K.scan,
    // for scripts of events
    Core: {
        registerRecipe: R.register, unregisterRecipe: R.unregister, listRecipes: R.list,
        getRecipeById: id => R.list().find(r => r.id === String(id)) || null,
        isRecipeDiscovered: D.isKnown, discoverRecipe: D.learn, resetDiscoveries: D.forget,
        evaluateGrid: grid => R.evaluate(grid, D.usable),
        executeCraft: (recipe, party) => C.make(recipe, party).ok,
        // the same in two steps: what it would take and give, and doing it. The commit looks at the party again (it may have changed
        // since the transaction was built): everything is taken and given, or nothing
        canCraft: (recipe, party) => C.plan(recipe, party).ok,
        buildTransaction: (recipe, party) => Object.assign(C.plan(recipe, party), { recipe, party: party || $gameParty }),
        commitTransaction: tx => (tx && tx.recipe ? C.make(tx.recipe, tx.party) : { ok: false, reason: 'none' })
    },
    UI: { openScene: S.openTable, openRecipeBook: S.openBook, Scene_GridCraft: S.Table, Scene_GridCraftRecipeBook: S.BookScene }
});
window.Imported = window.Imported || {};
Imported.PERPLO_GridCraft = '2.3.0';

})();
