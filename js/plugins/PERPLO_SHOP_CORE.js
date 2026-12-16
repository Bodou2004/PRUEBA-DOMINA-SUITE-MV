//=============================================================================
// PERPLO_SHOP_CORE.js
//=============================================================================

/*:
 * @plugindesc v0.7.0 - Tienda de la suite PERPLO: pestañas, lista, ficha del objeto, comparación con el personaje y cantidad con las cuentas hechas.
 * @author PERPLO™
 *
 * @param GrupoPestanas
 * @text ════════ PESTAÑAS ════════
 * @desc Qué pestañas tiene la tienda y cómo se llaman.
 * @default
 *
 * @param Command Order
 * @parent GrupoPestanas
 * @text Orden de las pestañas
 * @desc Las pestañas, en orden y separadas por espacios: Buy (Comprar), Sell (Vender), Equip (Equipar) y Cancel (Salir).
 * @default Buy Sell Equip Cancel
 *
 * @param Texto de Comprar
 * @parent GrupoPestanas
 * @desc El nombre de la pestaña de comprar.
 * @default Comprar
 *
 * @param Texto de Vender
 * @parent GrupoPestanas
 * @desc El nombre de la pestaña de vender.
 * @default Vender
 *
 * @param Pestaña Recomprar
 * @parent GrupoPestanas
 * @type boolean
 * @on Sí
 * @off No
 * @desc Lo vendido en la visita se puede volver a comprar al mismo precio. La pestaña sale al vender algo (tras Vender, si el orden no dice Rebuy).
 * @default true
 *
 * @param Texto de Recomprar
 * @parent GrupoPestanas
 * @desc El nombre de la pestaña de recomprar.
 * @default Recomprar
 *
 * @param Texto de Equipar
 * @parent GrupoPestanas
 * @desc El nombre de la pestaña que abre la pantalla de equipo.
 * @default Equipar
 *
 * @param Texto de Salir
 * @parent GrupoPestanas
 * @desc El nombre de la pestaña que cierra la tienda.
 * @default Salir
 *
 * @param GrupoTextos
 * @text ════════ TEXTOS ════════
 * @desc Lo que dice la tienda. Un texto vacío no se dibuja.
 * @default
 *
 * @param Plantilla
 * @parent GrupoPestanas
 * @type select
 * @option Clásica
 * @value clasica
 * @option Vitrina (iconos grandes, vendedor arriba)
 * @value vitrina
 * @option Compacta (una columna a un lado)
 * @value compacta
 * @desc Cómo se reparte la pantalla en las tiendas que no dicen otra en shops.json. Se puede escribir el nombre de una de data/perplo/templates.
 * @default clasica
 *
 * @param Título
 * @parent GrupoTextos
 * @desc El nombre de la tienda, arriba a la izquierda.
 * @default TIENDA
 *
 * @param Texto de Total
 * @parent GrupoTextos
 * @desc En la ventana de cantidad: lo que cuesta o lo que te pagan.
 * @default Total
 *
 * @param Texto de Te quedan
 * @parent GrupoTextos
 * @desc En la ventana de cantidad, al comprar: el oro que te queda después.
 * @default Te quedan
 *
 * @param Texto de Tendrás
 * @parent GrupoTextos
 * @desc En la ventana de cantidad, al vender: el oro que tendrás después.
 * @default Tendrás
 *
 * @param Texto de No equipable
 * @parent GrupoTextos
 * @desc En la comparación, cuando el personaje no puede llevar la pieza.
 * @default No puede equiparlo
 *
 * @param Texto de Otro personaje
 * @parent GrupoTextos
 * @desc Junto a la tecla que cambia de personaje en la comparación.
 * @default Otro personaje
 *
 * @param Texto de Al usarlo
 * @parent GrupoTextos
 * @desc El título de lo que hace un objeto que se usa (una poción).
 * @default Al usarlo
 *
 * @param Texto de Equipado
 * @parent GrupoTextos
 * @desc En la ficha de un arma o una armadura: cuántos del grupo la llevan puesta.
 * @default Equipado
 *
 * @param Texto de Equipar a
 * @parent GrupoTextos
 * @desc En la cantidad de un arma o armadura: comprarla y ponérsela a alguien. %1 es su nombre.
 * @default Equipar a %1
 *
 * @param Texto de Quedan
 * @parent GrupoTextos
 * @desc En la lista, junto a algo con existencias (shops.json). %1 es cuántos quedan.
 * @default quedan %1
 *
 * @param Texto de Agotado
 * @parent GrupoTextos
 * @desc En la lista, junto a algo con existencias que ya no quedan.
 * @default Agotado
 *
 * @param Texto de Elegir
 * @parent GrupoTextos
 * @desc En la barra de teclas, junto a Aceptar en las pestañas.
 * @default Elegir
 *
 * @param Texto de Volver
 * @parent GrupoTextos
 * @desc En la barra de teclas, junto a Volver en la lista y en la cantidad.
 * @default Volver
 *
 * @param Texto de Pestaña
 * @parent GrupoTextos
 * @desc En la barra de teclas, junto a las teclas de página (pasar de Comprar a Vender).
 * @default Pestaña
 *
 * @help
 * ============================================================================
 * PERPLO_SHOP_CORE
 * ============================================================================
 *
 * La tienda del juego con el estilo de los menús de la suite PERPLO. Sustituye
 * a YEP_ShopMenuCore.
 *
 * La tienda se abre como siempre, con el comando de evento «Procesamiento de la
 * tienda»: su mercancía, sus precios (el de la base de datos o el «Específico»)
 * y su casilla «Solo compra». Un evento hecho para RPG Maker funciona igual.
 *
 * ----------------------------------------------------------------------------
 * Pantalla
 * ----------------------------------------------------------------------------
 * - Arriba, el nombre de la tienda y el oro, que cuenta hasta la cifra nueva
 *   al comprar o vender.
 * - Las pestañas: Comprar, Vender, Equipar y Salir (el orden y cuáles se ven,
 *   en los parámetros). Con «Solo compra», Vender aparece apagada.
 * - A la izquierda, la lista: lo que vende la tienda, o todo lo que llevas
 *   (objetos, armas y armaduras en una sola lista) para vender.
 * - A la derecha, la ficha del objeto (icono, nombre, tipo, descripción y
 *   cuántos tienes) y, debajo:
 *     · un arma o una armadura: lo que cambiarían los atributos del personaje
 *       si la llevara (verde lo que sube, rojo lo que baja);
 *     · un objeto que se usa: lo que hace al usarlo.
 * - Al elegir algo, la ventana de cantidad dice el total y el oro que te
 *   queda (o que tendrás, al vender).
 * - Equipar abre la pantalla de equipo del personaje de la comparación; al
 *   cerrarla vuelves a la tienda tal como la dejaste.
 * - Recomprar: lo que vendiste en esta visita, al mismo precio al que lo
 *   vendiste. Un arma o armadura con mejoras vuelve tal cual (la misma copia).
 *   Al salir de la tienda, lo que no recompraste se pierde.
 *
 * ----------------------------------------------------------------------------
 * Tiendas con datos: data/perplo/shops.json
 * ----------------------------------------------------------------------------
 * Cada tienda, por su nombre: su título, su vendedor (cara o retrato y sus
 * frases: al entrar, comprar, vender, no poder pagar y salir), sus existencias
 * (que vuelven con el reloj del mundo de PERPLO_WORLD_CORE) y un porcentaje en
 * los precios de compra. Lo escribe PERPLO F7; el README explica cada campo.
 * Para que un evento abra una de ellas, justo antes de «Procesamiento de la
 * tienda»:
 *   Comando de plugin:  PERPLO_SHOP usar herreria_aldea
 *   o un comentario:    <Tienda: herreria_aldea>
 * Sin eso, es una tienda normal.
 *
 * ----------------------------------------------------------------------------
 * Etiquetas (nota de un objeto, un arma o una armadura)
 * ----------------------------------------------------------------------------
 *   <Precio: 500>       su precio en las tiendas, en vez del de la base de
 *                       datos (el precio «Específico» del evento manda más)
 *   <Venta: 120>        lo que paga la tienda por él, en vez de la mitad
 *   <No se vende>       no se puede vender
 *   <Se vende>          se puede vender aunque su precio sea 0 (por lo que
 *                       diga <Venta>, o por nada si no lo dice)
 *   <Tienda icono: 12>  su icono en la tienda
 *
 * ----------------------------------------------------------------------------
 * Teclas
 * ----------------------------------------------------------------------------
 *   Aceptar (J)          elige la pestaña, el objeto o la cantidad
 *   Volver (K)           vuelve atrás; en las pestañas, cierra la tienda
 *   Página (Q / E)       en la lista, pasa de Comprar a Vender y al revés
 *   Personaje (Tab)      en la lista, cambia el personaje de la comparación
 *   Izquierda / derecha  en la cantidad, de uno en uno
 *   Arriba / abajo       en la cantidad, de diez en diez
 *
 * Con PERPLO_MENU_CORE en el proyecto la tienda se ve como sus menús: el fondo,
 * los paneles, el cursor, los colores del tema elegido en Opciones y los
 * fundidos al entrar y al salir. Sin él, son las ventanas de RPG Maker.
 *
 * ----------------------------------------------------------------------------
 * Convivencia
 * ----------------------------------------------------------------------------
 * - PERPLO_ITEMS_CORE: lo que se compra sale sin la variación al azar, lo que
 *   se vende libera su copia, no se compra más allá del máximo de copias y
 *   «cuántos tienes» cuenta todas las copias del mismo objeto.
 * - Va después de PERPLO_CORE y PERPLO_ITEMS_CORE, en el lugar de
 *   YEP_ShopMenuCore, que no puede estar a la vez.
 */

// ---- logic/layout.js
// The templates of the shop screen (0.5.0): where each piece goes, which ones show, and how the list looks. Three come with the
// plugin; a file data/perplo/templates/shop_<nombre>.json (PERPLO F7 writes them) adds one or replaces one of the same name, and a
// shop of shops.json can move pieces of its own on top («layout»). With no MV here (each rule tested with node).
// A template is made for a screen of 816 × 624; on another size every piece keeps its place in proportion.
//   { "name": "Vitrina", "list": "rows" | "grid", "tabCols": 0 (all in one row) | n,
//     "pieces": { "<piece>": { "x", "y", "w", "h" } | { "hidden": true } } }
// The pieces: top (name and gold), tabs, list, seller, card, compare, keys, count (how many; over the rest).
PERPLO.Core.define('shop/layout', [], function () {
    const W = 816, H = 624, PIECES = ['top', 'tabs', 'list', 'seller', 'card', 'compare', 'keys', 'count'];
    const MUST = ['tabs', 'list', 'count']; // without them the shop cannot be used: never hidden
    const MIN = { top: [120, 48], tabs: [120, 64], list: [120, 112], seller: [160, 72], card: [160, 72], compare: [160, 72], keys: [120, 48], count: [300, 216] };
    const r = (x, y, w, h) => ({ x, y, w, h });
    const TEMPLATES = {
        // the list on the left, the card and the comparison on the right, the seller under the list
        clasica: { name: 'Clásica', list: 'rows', tabCols: 0, pieces: {
            top: r(0, 0, 816, 72), tabs: r(0, 72, 816, 72), list: r(0, 144, 457, 300), seller: r(0, 444, 457, 108),
            card: r(457, 144, 359, 176), compare: r(457, 320, 359, 232), keys: r(0, 552, 816, 72), count: r(218, 186, 380, 252) } },
        // the seller on top, big icons in a grid, a short card and the comparison of what changes
        vitrina: { name: 'Vitrina', list: 'grid', tabCols: 0, pieces: {
            top: r(0, 0, 816, 72), seller: r(0, 72, 816, 96), tabs: r(0, 168, 816, 72), list: r(0, 240, 480, 312),
            card: r(480, 240, 336, 140), compare: r(480, 380, 336, 172), keys: r(0, 552, 816, 72), count: r(218, 186, 380, 252) } },
        // one narrow column at the side, over the map: no seller and no comparison
        compacta: { name: 'Compacta', list: 'rows', tabCols: 3, pieces: {
            top: r(480, 16, 320, 64), tabs: r(480, 80, 320, 108), list: r(480, 188, 320, 232), card: r(480, 420, 320, 116),
            keys: r(480, 536, 320, 88), seller: { hidden: true }, compare: { hidden: true }, count: r(470, 186, 340, 252) } }
    };
    const num = v => (Number.isFinite(Number(v)) ? Math.round(Number(v)) : null);
    // one piece read: a rectangle inside the screen and not under its least size, or hidden; else null (and why, in `errors`)
    function piece(name, raw, errors, where) {
        if (!raw || typeof raw !== 'object') return null;
        if (raw.hidden === true) {
            if (MUST.indexOf(name) >= 0) { errors.push(where + ': «' + name + '» no se puede ocultar'); return null; }
            return { hidden: true };
        }
        const x = num(raw.x), y = num(raw.y), w = num(raw.w), h = num(raw.h);
        if ([x, y, w, h].some(v => v === null)) { errors.push(where + ': «' + name + '» necesita x, y, w y h'); return null; }
        if (x < 0 || y < 0 || x + w > W || y + h > H) { errors.push(where + ': «' + name + '» se sale de la pantalla (816 × 624)'); return null; }
        if (w < MIN[name][0] || h < MIN[name][1]) { errors.push(where + ': «' + name + '» es más chica que ' + MIN[name].join(' × ')); return null; }
        return r(x, y, w, h);
    }
    // A template file read: the pieces it gives over the Clásica, the kind of list and the columns of the tabs.
    function normalize(raw, id) {
        const errors = [], where = 'Plantilla «' + id + '»', base = TEMPLATES.clasica, o = raw && typeof raw === 'object' ? raw : {}, pieces = {};
        PIECES.forEach(p => { pieces[p] = piece(p, (o.pieces || {})[p], errors, where) || base.pieces[p]; });
        return { template: { name: typeof o.name === 'string' && o.name ? o.name : id, list: o.list === 'grid' ? 'grid' : 'rows', tabCols: Math.max(0, num(o.tabCols) || 0), pieces }, errors };
    }
    // Where everything goes for one shop: its template (by name; the Clásica if it is not there), its own moves on top, and the
    // list taking the seller's room when there is no seller and the two are one over the other. `box` is the screen's size.
    function resolve(templates, id, overrides, hasSeller, box) {
        const errors = [], t = templates[id] || TEMPLATES[id] || TEMPLATES.clasica, out = {};
        if (id && !templates[id] && !TEMPLATES[id]) errors.push('No hay plantilla «' + id + '»: se usa la Clásica');
        PIECES.forEach(p => { out[p] = (overrides && piece(p, overrides[p], errors, 'Ajuste de la tienda')) || t.pieces[p]; });
        const seller = out.seller, list = out.list;
        if (!hasSeller && !seller.hidden && seller.x === list.x && seller.w === list.w && (seller.y === list.y + list.h || seller.y + seller.h === list.y)) {
            out.list = r(list.x, Math.min(list.y, seller.y), list.w, list.h + seller.h);
        }
        if (!hasSeller) out.seller = { hidden: true };
        const sx = box.w / W, sy = box.h / H, pieces = {};
        PIECES.forEach(p => { const q = out[p]; pieces[p] = q.hidden ? null : r(Math.round(q.x * sx), Math.round(q.y * sy), Math.round(q.w * sx), Math.round(q.h * sy)); });
        return { pieces, list: t.list, tabCols: t.tabCols, errors };
    }
    // the rows of a comparison that fit: all eight, a step each; else only the ones that change
    function compareRows(height, head, changed) {
        const step = Math.min(20, Math.floor((height - head) / 8));
        if (step >= 16) return { step, rows: [0, 1, 2, 3, 4, 5, 6, 7] };
        return { step: 18, rows: changed.slice(0, Math.max(0, Math.floor((height - head) / 18))) };
    }
    return { W, H, PIECES, TEMPLATES, normalize, resolve, compareRows };
});

// ---- logic/prices.js
// The prices of the shop (0.3.0), with no MV in them (each rule tested with node). The tags are read from the `meta` MV makes of a
// note (an independent copy has its base's: the shop passes the base). In the note of an object, a weapon or an armour:
//   <Precio: 500>       its price in a shop, instead of the database's (a «Específico» price of the event still wins)
//   <Venta: 120>        what the shop pays for it, instead of half its price
//   <No se vende>       it cannot be sold
//   <Se vende>          it can be sold even if its price is 0 (for what <Venta> says, or 0 without it)
//   <Tienda icono: 12>  its icon in the shop
PERPLO.Core.define('shop/prices', [], function () {
    const num = v => { const n = parseInt(String(v === true ? '' : v || '').trim(), 10); return Number.isFinite(n) && n >= 0 ? n : null; };
    // what the tags of one entry say
    function tags(meta) {
        const m = meta || {};
        return { buy: num(m['Precio']), sell: num(m['Venta']), noSell: !!m['No se vende'], sells: !!m['Se vende'], icon: num(m['Tienda icono']) };
    }
    // a line of the event's goods [type, id, priceType, price]: «Específico» (priceType 1) > <Precio> > the database
    const buyPrice = (line, t, dbPrice) => (line && line[2] === 1 ? line[3] : t.buy !== null ? t.buy : dbPrice);
    // never <No se vende>; else <Se vende>, a <Venta> price, or a price above 0 (MV's own rule)
    const canSell = (t, price) => !t.noSell && (t.sells || t.sell !== null || price > 0);
    // <Venta>, or half the price (rounded down, as MV)
    const sellPrice = (t, price) => (t.sell !== null ? t.sell : Math.floor(price / 2));
    return { tags, buyPrice, canSell, sellPrice };
});

// ---- logic/rules.js
// The rules of the shop with no MV in them (each one tested with node): which tabs there are, how much a quantity can change,
// the visit kept while Equipar is open, and the gold that counts its way to the new amount.
PERPLO.Core.define('shop/rules', [], function () {
    // the words of «Orden de las pestañas» (the ones YEP_ShopMenuCore used, and the Spanish ones) and what each opens
    const WORDS = { buy: 'buy', sell: 'sell', rebuy: 'rebuy', equip: 'equip', cancel: 'cancel', comprar: 'buy', vender: 'sell', recomprar: 'rebuy', equipar: 'equip', salir: 'cancel' };
    const LISTS = ['buy', 'sell', 'rebuy'];
    // The tabs, in the order asked: each once, words it does not know left out («Custom»). Comprar and Salir are always there
    // (first and last when the order forgets them). Vender is off in a shop of «Solo compra». Recomprar (0.3.0) is there only
    // while something sold in this visit can be bought back (`rebuy`); an order without it gets it right after Vender.
    function tabs(order, purchaseOnly, rebuy) {
        const out = [];
        String(order || '').split(/[\s,]+/).forEach(w => { const s = WORDS[w.toLowerCase()]; if (s && out.indexOf(s) < 0) out.push(s); });
        if (out.indexOf('buy') < 0) out.unshift('buy');
        if (out.indexOf('cancel') < 0) out.push('cancel');
        if (out.indexOf('rebuy') < 0) out.splice(out.indexOf(out.indexOf('sell') >= 0 ? 'sell' : 'buy') + 1, 0, 'rebuy');
        return out.filter(s => s !== 'rebuy' || rebuy).map(symbol => ({ symbol, enabled: !(symbol === 'sell' && purchaseOnly) }));
    }
    // The next tab with a list (Comprar, Vender, Recomprar) that can be used, going round from `at` in `dir` (1 or -1); `at` if none.
    function nextList(list, at, dir) {
        const n = list.length;
        for (let k = 1; k < n; k++) {
            const t = list[((at + dir * k) % n + n) % n];
            if (LISTS.indexOf(t.symbol) >= 0 && t.enabled) return list.indexOf(t);
        }
        return at;
    }
    // A quantity moved by `step`, never under 1 nor over `max` (as MV's number window).
    const quantity = (n, step, max) => Math.max(1, Math.min(Math.max(1, max), n + step));
    // What the shop remembers while Equipar is open: its goods (a copy), «Solo compra», the tab (by name: Recomprar comes and
    // goes), the row of each list, the member of the party in the comparison, what was sold, to be bought back, the shop of
    // shops.json (0.4.0: its name, or '') and the last thing its seller said.
    const visit = (goods, purchaseOnly, shopId) => ({ goods: (goods || []).map(g => g.slice()), purchaseOnly: !!purchaseOnly, tab: 'buy', buyIndex: 0, sellIndex: 0, rebuyIndex: 0, actor: 0, buyback: [], shopId: shopId || '', said: '' });
    // Something sold goes to the buyback list at the price paid for it: the newest first; the same thing at the same price adds to
    // its line (a copy, `own`, is always a line of its own). Returns the line.
    function addBuyback(list, item, price, count, own) {
        const same = own ? null : list.find(e => e.item === item && e.price === price);
        if (same) { same.count += count; list.splice(list.indexOf(same), 1); list.unshift(same); return same; }
        const line = { item, price, count };
        list.unshift(line);
        return line;
    }
    // Some of a line bought back: the line goes when nothing is left.
    function takeBuyback(list, line, count) {
        line.count -= count;
        if (line.count <= 0) list.splice(list.indexOf(line), 1);
    }
    // How many of a line can be bought back: what is there, what the gold pays and what fits in the bag.
    const buybackMax = (line, gold, room) => Math.max(0, Math.min(line.count, line.price > 0 ? Math.floor(gold / line.price) : line.count, room));
    // The gold on screen one frame closer to the real amount: an eighth of the way, at least one coin.
    const countToward = (shown, gold) => (shown === gold ? gold : shown + Math.sign(gold - shown) * Math.max(1, Math.ceil(Math.abs(gold - shown) / 8)));
    // Who the comparison shows, by place in the party (n members): the one chosen with Tab if it can use the piece, or if it
    // was chosen for this very piece (`pinned`); else the first who can use it; else the chosen one (no one can: «No puede»).
    function shownActor(n, chosen, can, pinned) {
        if (pinned || can(chosen)) return chosen;
        for (let i = 0; i < n; i++) if (can(i)) return i;
        return chosen;
    }
    // «Comprar y equipar» can be chosen only for one piece, and with someone who can put it on.
    const canEquipNow = (number, targets) => number === 1 && targets > 0;
    return { tabs, nextList, quantity, visit, addBuyback, takeBuyback, buybackMax, countToward, shownActor, canEquipNow };
});

// ---- logic/shops.js
// data/perplo/shops.json (0.4.0): what the developer decides about each shop, by its name. RPG Maker never writes it; PERPLO F7
// will. The event still says what the shop sells; this file only adds to it. With no MV here (each rule tested with node).
//   { "version": 1, "shops": { "herreria_aldea": {
//       "name": "HERRERÍA DE LA ALDEA",                       the title (else the parameter «Título»)
//       "seller": { "face": "Protagonist", "faceIndex": 6,    a face of img/faces, or
//                   "bust": "Martin",                         img/busts/bust_Martin.png (the menus' busts)
//                   "lines": { "welcome", "buy", "sell", "poor", "bye" } },   what the seller says (empty: nothing)
//       "stock": { "w1": 2, "i12": 5 },                       how many there are of a thing of the goods (i/w/a + id); else no end
//       "restock": { "every": "day", "at": "06:00" },         when the stock is full again: "day" (at an hour), "hours" (every
//                                                             "hours": n) or "never" (by the world's clock, PERPLO_WORLD_CORE)
//       "percent": -10,                                       the buying prices, this much cheaper (-) or dearer (+)
//       "percentSwitch": 0, "percentVariable": 0,            only while that switch is on / the percent is that variable
//       "template": "vitrina", "layout": { "seller": {...} } } } }   its template (0.5.0) and pieces of its own on top
PERPLO.Core.define('shop/shops', [], function () {
    const FILE = 'data/perplo/shops.json', LINES = ['welcome', 'buy', 'sell', 'poor', 'bye'], DAY = 1440;
    const int = (v, d) => (Number.isFinite(Number(v)) && String(v).trim() !== '' ? Math.trunc(Number(v)) : d);
    const minutes = text => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(text || '').trim()); return m && +m[1] < 24 && +m[2] < 60 ? +m[1] * 60 + +m[2] : null; };
    // one shop as the game uses it: every field there and of its kind; what is wrong is said in `errors` and left out
    function shop(id, raw, errors) {
        const r = raw && typeof raw === 'object' ? raw : {}, s = r.seller && typeof r.seller === 'object' ? r.seller : {}, lines = {};
        LINES.forEach(k => { lines[k] = typeof (s.lines || {})[k] === 'string' ? s.lines[k] : ''; });
        const stock = {};
        Object.keys(r.stock || {}).forEach(k => {
            const n = int(r.stock[k], -1);
            if (/^[iwa]\d+$/.test(k) && n >= 0) stock[k] = n; else errors.push('Tienda «' + id + '»: existencias «' + k + '» no válidas (i, w o a y el número; una cantidad de 0 o más)');
        });
        const rs = r.restock && typeof r.restock === 'object' ? r.restock : { every: r.restock || 'never' };
        let restock = { every: 'never' };
        if (rs.every === 'day') restock = { every: 'day', at: minutes(rs.at) !== null ? minutes(rs.at) : 0 };
        else if (rs.every === 'hours' && int(rs.hours, 0) > 0) restock = { every: 'hours', hours: int(rs.hours, 0) };
        else if (rs.every && rs.every !== 'never') errors.push('Tienda «' + id + '»: reposición «' + JSON.stringify(rs) + '» no válida (day, hours o never)');
        return {
            id, name: typeof r.name === 'string' ? r.name : '',
            seller: { face: typeof s.face === 'string' ? s.face : '', faceIndex: Math.max(0, int(s.faceIndex, 0)), bust: typeof s.bust === 'string' ? s.bust : '', lines },
            stock, restock, percent: Math.max(-100, int(r.percent, 0)), percentSwitch: Math.max(0, int(r.percentSwitch, 0)), percentVariable: Math.max(0, int(r.percentVariable, 0)),
            template: typeof r.template === 'string' ? r.template : '', layout: r.layout && typeof r.layout === 'object' ? r.layout : null
        };
    }
    function normalize(raw) {
        const errors = [], shops = {}, list = raw && typeof raw === 'object' && raw.shops && typeof raw.shops === 'object' ? raw.shops : {};
        if (raw && raw.version !== undefined && raw.version !== 1) errors.push(FILE + ': versión ' + raw.version + ' (se lee como la 1)');
        Object.keys(list).forEach(id => { shops[id] = shop(id, list[id], errors); });
        return { shops, errors };
    }
    // The period of the world's clock a stock belongs to (total minutes of the clock): when it changes, the stock is full again.
    // A shop that never restocks (or no clock) is always in period 0.
    function period(restock, total) {
        if (!restock || total === null || total === undefined) return 0;
        if (restock.every === 'day') return Math.floor((total - restock.at) / DAY);
        if (restock.every === 'hours') return Math.floor(total / (restock.hours * 60));
        return 0;
    }
    // What is left of each thing now: the kept state if it is of this period, else the stock full again (the shop's own numbers).
    function left(shopData, kept, now) {
        if (kept && kept.period === now && kept.left) {
            const out = {};
            Object.keys(shopData.stock).forEach(k => { out[k] = kept.left[k] !== undefined ? Math.min(kept.left[k], shopData.stock[k]) : shopData.stock[k]; });
            return out;
        }
        return Object.assign({}, shopData.stock);
    }
    // The percent that holds now: none while its switch is off; the variable's value when it says one; else its own.
    function percentNow(shopData, switchOn, variableValue) {
        if (shopData.percentSwitch && !switchOn) return 0;
        if (shopData.percentVariable) return Math.max(-100, Math.trunc(Number(variableValue) || 0));
        return shopData.percent;
    }
    // A shop as the file writes it (0.6.0, for PERPLO F7): the inverse of `shop`, so reading what was written gives the same shop
    // (the hour of a restock back to «06:00», never the minutes it is kept as).
    const hhmm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
    function toFile(s) {
        const restock = s.restock.every === 'day' ? { every: 'day', at: hhmm(s.restock.at) } : s.restock.every === 'hours' ? { every: 'hours', hours: s.restock.hours } : { every: 'never' };
        const out = { name: s.name, seller: { face: s.seller.face, faceIndex: s.seller.faceIndex, bust: s.seller.bust, lines: Object.assign({}, s.seller.lines) },
            stock: Object.assign({}, s.stock), restock, percent: s.percent, percentSwitch: s.percentSwitch, percentVariable: s.percentVariable };
        if (s.template) out.template = s.template;
        if (s.layout) out.layout = JSON.parse(JSON.stringify(s.layout));
        return out;
    }
    const fileOf = shops => { const out = { version: 1, shops: {} }; Object.keys(shops).forEach(id => { out.shops[id] = toFile(shops[id]); }); return out; };
    // a price with the percent: rounded down, never under 1 when it was above 0
    const withPercent = (price, percent) => (price > 0 ? Math.max(1, Math.floor(price * (100 + percent) / 100)) : price);
    // the key of a thing in «stock»: i, w or a and its id
    const key = (kind, id) => kind + id;
    return { FILE, LINES, normalize, toFile, fileOf, period, left, percentNow, withPercent, key };
});

// ---- mv/data.js
// The shops of data/perplo/shops.json in the game (0.4.0): read once, as PERPLO_WORLD_CORE reads world.json (desktop: at once, from
// the project's folder; browser: with the database). Which one the next «Procesamiento de la tienda» opens: the plugin command
// «PERPLO_SHOP usar <nombre>» just before it, or a comment <Tienda: nombre> in the same event page. The stock of each shop is kept
// in the save ($gameSystem._perploShops), and full again when the world's clock (PERPLO_WORLD_CORE) passes its time.
PERPLO.Core.define('shop/data', ['shop/shops', 'shop/layout'], function (H, L) {
    const winObj = typeof window !== 'undefined' ? window : globalThis;
    let shops = {}, errors = [], told = false;
    const take = raw => { const n = H.normalize(raw); shops = n.shops; errors = n.errors; };
    if (typeof Utils !== 'undefined' && Utils.isNwjs()) {
        try {
            const fs = require('fs'), path = require('path');
            const base = winObj.PERPLO_PROJECT_ROOT || winObj.SAOR_DOMINA_ROOT || (process.mainModule ? path.dirname(process.mainModule.filename) : process.cwd());
            const file = path.join(base, H.FILE);
            if (fs.existsSync(file)) take(JSON.parse(fs.readFileSync(file, 'utf8')));
        } catch (e) { errors = [H.FILE + ' no se pudo leer: ' + e.message + ' (las tiendas salen sin sus datos)']; }
    } else if (typeof DataManager !== 'undefined') {
        const loadDatabase = DataManager.loadDatabase;
        DataManager.loadDatabase = function () {
            loadDatabase.apply(this, arguments);
            const xhr = new XMLHttpRequest();
            xhr.open('GET', H.FILE);
            xhr.overrideMimeType('application/json');
            xhr.onload = () => { if (xhr.status < 400) { try { take(JSON.parse(xhr.responseText)); } catch (e) { errors = [H.FILE + ': ' + e.message]; } } };
            xhr.send();
        };
    }
    // ---- the templates of data/perplo/templates/shop_<nombre>.json (0.5.0): over the three of the plugin, by name (desktop only:
    // a browser cannot list a folder, and keeps the three)
    let templates = {};
    if (typeof Utils !== 'undefined' && Utils.isNwjs()) {
        try {
            const fs = require('fs'), path = require('path');
            const base = winObj.PERPLO_PROJECT_ROOT || winObj.SAOR_DOMINA_ROOT || (process.mainModule ? path.dirname(process.mainModule.filename) : process.cwd());
            const dir = path.join(base, 'data', 'perplo', 'templates');
            if (fs.existsSync(dir)) fs.readdirSync(dir).filter(f => /^shop_[\w-]+\.json$/.test(f)).forEach(f => {
                const id = f.slice(5, -5);
                try { const n = L.normalize(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), id); templates[id] = n.template; errors = errors.concat(n.errors); } catch (e) { errors.push('data/perplo/templates/' + f + ': ' + e.message); }
            });
        } catch (e) { errors.push('data/perplo/templates no se pudo leer: ' + e.message); }
    }
    const warn = text => { if (winObj.PERPLO && PERPLO.Diagnostics) PERPLO.Diagnostics.warn('SHOP', text); else console.warn('[PERPLO SHOP] ' + text); };
    // a shop by its name, or null (a name that is not in the file is said once, and the shop opens plain)
    function get(id) {
        if (!told) { told = true; errors.forEach(warn); }
        if (!id) return null;
        if (!shops[id]) { warn('No hay tienda «' + id + '» en ' + H.FILE + ': se abre sin sus datos.'); return null; }
        return shops[id];
    }

    // ---- which shop the next «Procesamiento de la tienda» opens
    const pluginCommand = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function (command, args) {
        pluginCommand.call(this, command, args);
        if (String(command).toUpperCase() === 'PERPLO_SHOP' && /^(usar|use)$/i.test(args[0] || '')) $gameTemp._perploShopNext = String(args[1] || '');
    };
    const TAG = /<Tienda:\s*([^>]+?)\s*>/i;
    const command302 = Game_Interpreter.prototype.command302;
    Game_Interpreter.prototype.command302 = function () {
        if (!$gameTemp._perploShopNext) { // a comment <Tienda: nombre> in this page
            const c = (this._list || []).find(cmd => (cmd.code === 108 || cmd.code === 408) && TAG.test(cmd.parameters[0]));
            if (c) $gameTemp._perploShopNext = TAG.exec(c.parameters[0])[1];
        }
        return command302.apply(this, arguments);
    };
    // the name asked for, once (a shop opened without one is a plain shop)
    function takeNext() { const id = $gameTemp._perploShopNext || ''; $gameTemp._perploShopNext = null; return id; }

    // ---- the stock: what is left now (null: the shop has no stock, all without end)
    const clockTotal = () => { try { return winObj.PERPLO && PERPLO.World && PERPLO.World.time ? PERPLO.World.time.now().total : null; } catch (e) { return null; } };
    function stock(shop) {
        if (!shop || !Object.keys(shop.stock).length) return null;
        const all = $gameSystem._perploShops || ($gameSystem._perploShops = {}), now = H.period(shop.restock, clockTotal());
        all[shop.id] = { period: now, left: H.left(shop, all[shop.id], now) };
        return all[shop.id].left;
    }
    // the percent on the buying prices now
    const percent = shop => (shop ? H.percentNow(shop, shop.percentSwitch ? $gameSwitches.value(shop.percentSwitch) : false, shop.percentVariable ? $gameVariables.value(shop.percentVariable) : 0) : 0);
    const keyOf = item => H.key(DataManager.isWeapon(item) ? 'w' : DataManager.isArmor(item) ? 'a' : 'i', item.id);
    // where everything goes for a shop: its template and its own moves (what is wrong is said once per template)
    const saidLayout = {};
    function layout(shop, fallback, hasSeller, box) {
        const id = (shop && shop.template) || fallback, res = L.resolve(templates, id, shop && shop.layout, hasSeller, box);
        const key = id + '|' + (shop ? shop.id : '');
        if (res.errors.length && !saidLayout[key]) { saidLayout[key] = true; res.errors.forEach(warn); }
        return res;
    }
    // the templates there are (the plugin's and the project's), for whoever asks (PERPLO F7)
    const templateList = () => Object.assign({}, L.TEMPLATES, templates);
    return { get, takeNext, stock, percent, keyOf, withPercent: H.withPercent, reload: take, layout, templates: templateList, reloadTemplates: t => { templates = t || {}; } };
});

// ---- mv/draw.js
// How the shop draws. With PERPLO_MENU_CORE its colours are the theme's (the skin chosen in Opciones) and its pieces the menus' own
// (an icon in its box, a section title, a key in its cap); without it, MV's colours and plain text. A text never gets squeezed: when
// it does not fit, it stays a moment at its start, slides to its end and comes in again from the right, round and round.
PERPLO.Core.define('shop/draw', [], function () {
    const HOLD = 60, GAP = 56;
    const menu = () => (window.PERPLO && PERPLO.MenuDraw && PERPLO.MenuDraw.parts ? PERPLO.MenuDraw : null);
    const theme = () => (window.PERPLO && PERPLO.Theme ? PERPLO.Theme : null);
    // a colour of the theme, or MV's for that use
    function color(win, name) {
        const T = theme();
        if (T) return T.token(name);
        return { accent: win.systemColor(), text: win.normalColor(), textMuted: win.normalColor(), textDisabled: win.normalColor(), positive: win.powerUpColor(), negative: win.powerDownColor() }[name] || win.normalColor();
    }
    const group = n => (window.Yanfly && Yanfly.Util && Yanfly.Util.toGroup ? Yanfly.Util.toGroup(n) : String(n));
    // an icon at `size` (a whole multiple of 32 keeps its pixels sharp) in a box `size` + 8 wide: the menus', or a plain one
    function icon(win, index, x, y, size) {
        const M = menu();
        if (M) return M.parts.iconBox(win.contents, index, x, y, size);
        const bmp = ImageManager.loadSystem('IconSet'), w = Window_Base._iconWidth, h = Window_Base._iconHeight;
        win.contents.fillRect(x, y, size + 8, size + 8, 'rgba(0,0,0,0.35)');
        if (index > 0) win.contents.blt(bmp, (index % 16) * w, Math.floor(index / 16) * h, w, h, x + 4, y + 4, size, size);
    }
    // a section title with its line under it (the menus'), or a line of MV's system colour
    function heading(win, text, x, y, w) {
        const M = menu();
        if (M) return M.parts.heading(win, text, x, y, w);
        win.changeTextColor(win.systemColor());
        win.drawText(text, x, y, w);
        win.resetTextColor();
    }
    // The text of a line at x, y in w pixels, aligned as asked when it fits; true when it did not fit (it is drawn as it is at `tick`).
    function fit(win, text, x, y, w, tick, align) {
        const tw = win.textWidth(text);
        if (tw <= w) { win.drawText(text, x, y, w, align || 'left'); return false; }
        slide(win, tw, x, y, w, tick, (b, dx) => b.drawText(text, dx, 0, tw + 4, win.lineHeight(), 'left'));
        return true;
    }
    function slide(win, tw, x, y, w, tick, paint) {
        const lh = win.lineHeight(), cycle = tw + GAP, phase = tick % (HOLD + cycle), shift = phase < HOLD ? 0 : phase - HOLD;
        const b = win._fitBitmap && win._fitBitmap.width === w && win._fitBitmap.height === lh ? win._fitBitmap : (win._fitBitmap = new Bitmap(w, lh)), c = win.contents;
        b.clear();
        Object.assign(b, { fontFace: c.fontFace, fontSize: c.fontSize, textColor: c.textColor, outlineColor: c.outlineColor, outlineWidth: c.outlineWidth, paintOpacity: c.paintOpacity });
        paint(b, -shift);
        paint(b, cycle - shift);
        c.clearRect(x, y, w, lh);
        c.blt(b, 0, 0, w, lh, x, y);
    }
    // A list whose row under the cursor slides its name when it does not fit: rows draw their name with `drawFit`.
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
    // Keys and what they do, on one line from x: [[action, text]...]. A key is its cap (the menus', with the key the player really
    // uses) or «[J]»; a missing action is written as it is («◀ ▶»). Returns the width drawn.
    function keys(win, list, x, y) {
        const M = menu(), c = win.contents, lh = win.lineHeight(), glyph = a => (PERPLO.Controls && PERPLO.Controls.glyph ? PERPLO.Controls.glyph(a) : a);
        const caps = M && M.keycap && (!M.opt || M.opt('hints', true));
        let dx = x;
        list.forEach(([action, text], n) => {
            if (n) dx += list[n - 1][1] ? 22 : 0; // a key with no text of its own goes with the next one («Q E Pestaña»)
            if (action) {
                if (caps) dx += M.keycap(c, glyph(action), dx, y + Math.floor((lh - 22) / 2), action) + 6;
                else { const k = '[' + glyph(action) + ']'; win.changeTextColor(color(win, 'accent')); win.drawText(k, dx, y, win.textWidth(k) + 4); dx += win.textWidth(k) + 6; }
            }
            win.changeTextColor(color(win, 'textMuted'));
            win.drawText(text, dx, y, win.textWidth(text) + 4);
            dx += win.textWidth(text);
        });
        win.resetTextColor();
        return dx - x;
    }
    return { menu, color, group, icon, heading, fit, slide, slidingList, keys };
});

// ---- mv/params.js
// The parameters of PERPLO_SHOP_CORE, read once as the user left them in the Plugin Manager («Command Order» keeps the name it had in
// YEP_ShopMenuCore, so the installer carries the order the project had). An empty text is a choice: it is not drawn.
PERPLO.Core.define('shop/params', [], function () {
    const raw = (typeof PluginManager !== 'undefined' && PluginManager.parameters('PERPLO_SHOP_CORE')) || {};
    const str = (k, d) => (raw[k] === undefined ? d : String(raw[k]));
    return {
        order: str('Command Order', 'Buy Sell Equip Cancel'),
        names: { buy: str('Texto de Comprar', 'Comprar'), sell: str('Texto de Vender', 'Vender'), rebuy: str('Texto de Recomprar', 'Recomprar'), equip: str('Texto de Equipar', 'Equipar'), cancel: str('Texto de Salir', 'Salir') },
        rebuy: str('Pestaña Recomprar', 'true') !== 'false',
        title: str('Título', 'TIENDA'),
        template: str('Plantilla', 'clasica').trim().toLowerCase() || 'clasica',
        total: str('Texto de Total', 'Total'), left: str('Texto de Te quedan', 'Te quedan'), after: str('Texto de Tendrás', 'Tendrás'),
        cannot: str('Texto de No equipable', 'No puede equiparlo'), other: str('Texto de Otro personaje', 'Otro personaje'), onUse: str('Texto de Al usarlo', 'Al usarlo'),
        choose: str('Texto de Elegir', 'Elegir'), back: str('Texto de Volver', 'Volver'), page: str('Texto de Pestaña', 'Pestaña'),
        equipped: str('Texto de Equipado', 'Equipado'), equipTo: str('Texto de Equipar a', 'Equipar a %1'),
        stockLeft: str('Texto de Quedan', 'quedan %1'), soldOut: str('Texto de Agotado', 'Agotado')
    };
});

// ---- mv/preview.js
// What PERPLO F7's section «Tiendas» uses to show the shop as the game shows it (0.7.0), in a page of its own that loads the
// project's MV and plugins (never the game itself). The data comes as the files hold it (shops.json and the project's templates),
// given here and never written; a state to look at is set on a game made for it (never a save).
//   PERPLO.Shop.preview.show({ shops, templates, shopId, goods, purchaseOnly, state }) → the scene is being made (wait for ready())
//     state: 'normal' | 'poor' (no gold) | 'soldout' (none left of what has a stock) | 'noequip' (a piece no one can wear, when the
//            goods have one) | 'count' (how many, open) | 'purchaseOnly'
//   ready() → the shop is there and still (its opening done) · pieces() → where each window is
//   move(piece, {x, y, w, h}) → a window to another place, at once (no new scene): for dragging in the editor
PERPLO.Core.define('shop/preview', ['shop/data', 'shop/layout'], function (Data, Layout) {
    const OPEN = 14; // the frames of the menus' opening (PERPLO_MENU_CORE)
    let want = null;
    const scene = () => (SceneManager._scene instanceof Scene_Shop ? SceneManager._scene : null);
    function show(o) {
        o = o || {};
        Data.reload(o.shops || { version: 1, shops: {} });
        const templates = {};
        Object.keys(o.templates || {}).forEach(id => { templates[id] = Layout.normalize(o.templates[id], id).template; });
        Data.reloadTemplates(templates);
        if (!$gameSystem || !$gameParty || !$gameParty.members().length) DataManager.setupNewGame();
        const state = o.state || 'normal';
        $gameParty._gold = state === 'poor' ? 0 : 99999;
        // the stock: as full as a first visit, or all gone
        const shop = Data.get(o.shopId || '');
        $gameSystem._perploShops = {};
        if (shop && state === 'soldout') Data.stock(shop) && Object.keys($gameSystem._perploShops[shop.id].left).forEach(k => { $gameSystem._perploShops[shop.id].left[k] = 0; });
        $gameTemp._perploShop = null;
        $gameTemp._perploShopNext = o.shopId || '';
        SceneManager.goto(Scene_Shop);
        SceneManager.prepareNextScene((o.goods || []).map(g => g.slice(0, 4)), !!o.purchaseOnly || state === 'purchaseOnly');
        want = state;
        return true;
    }
    // once the scene is made and its opening done (the page gives it its frames at once): the state set
    function settle() {
        const s = scene();
        if (!s || !SceneManager._sceneStarted || !want) return !!s && !want;
        if (s._perplo && s._perplo.t >= 0 && s._perplo.t < OPEN) return false;
        const st = want;
        want = null;
        const buy = s._buyWindow, pieceAt = i => buy._data[i] && (DataManager.isWeapon(buy._data[i]) || DataManager.isArmor(buy._data[i]));
        if (st === 'noequip' || st === 'count' || st === 'soldout' || st === 'poor') {
            s._commandWindow.deactivate();
            buy.activate();
            let i = 0;
            if (st === 'noequip') { const nobody = buy._data.findIndex((it, k) => pieceAt(k) && !$gameParty.members().some(a => a.canEquip(it))); i = nobody >= 0 ? nobody : Math.max(0, buy._data.findIndex((it, k) => pieceAt(k))); }
            buy.select(i);
            s.point(buy.item());
            if (st === 'count' && buy.item()) s.onBuyOk();
        }
        return true;
    }
    const WINDOWS = { top: '_topWindow', tabs: '_commandWindow', seller: '_sellerWindow', card: '_statusWindow', compare: '_compareWindow', keys: '_keysWindow', count: '_numberWindow' };
    const windowsOf = (s, piece) => (piece === 'list' ? s.lists() : [s[WINDOWS[piece]]]).filter(Boolean);
    function pieces() {
        const s = scene(), out = {};
        if (!s) return out;
        Object.keys(WINDOWS).concat('list').forEach(p => {
            const w = windowsOf(s, p)[0];
            out[p] = w && !w._perploHidden ? { x: w._perploX !== undefined ? w._perploX : w.x, y: w._perploY !== undefined ? w._perploY : w.y, w: w.width, h: w.height } : null;
        });
        return out;
    }
    function move(piece, r) {
        const s = scene();
        if (!s) return false;
        windowsOf(s, piece).forEach(w => {
            if (w._w !== undefined) w._w = r.w;
            if (w._h !== undefined) w._h = r.h;
            w.move(r.x, r.y, r.w, r.h);
            if (w._perploX !== undefined) { w._perploX = r.x; w._perploY = r.y; }
            if (w._perploBaseY !== undefined) w._perploBaseY = r.y;
            w.createContents();
            if (w.refresh) w.refresh();
        });
        return true;
    }
    return { show, settle, ready: () => !!scene() && !want, pieces, move };
});

// ---- mv/scene.js
// The shop screen. It is MV's Scene_Shop with its windows and its flow made new: what is bought or sold, how much it costs and how
// many fit go through MV's own doBuy, doSell, buyingPrice, sellingPrice, maxBuy and maxSell, so what PERPLO_ITEMS_CORE adds to
// them (no dice on what is bought, the copy freed when it is sold) still happens.
//   Tabs (left/right, J) → a list (up/down, J; Q/E the next list; Tab another actor) → how many (J buys or sells) → the list.
// Equipar opens the equipment screen of the actor in the comparison; MV makes a new shop when it closes, which takes the goods,
// the tab, the rows, the actor and what can be bought back from the visit kept in $gameTemp.
// Recomprar (0.3.0): what was sold in this visit, at what was paid for it. A copy of PERPLO_ITEMS_CORE sold is kept (its
// `keepSoldCopy`) so that the same one, with its upgrades, can come back; when the visit ends, the ones nobody bought back go.
// A shop of data/perplo/shops.json (0.4.0): its name on top, its seller (face or bust, and what it says), what is left of each
// thing (the stock, full again by the world's clock) and a percent on its buying prices.
PERPLO.Core.define('shop/scene', ['shop/params', 'shop/rules', 'shop/draw', 'shop/windows', 'shop/data'], function (P, Rules, Draw, Win, Data) {
    const S = Scene_Shop.prototype;
    const isPiece = item => !!item && (DataManager.isWeapon(item) || DataManager.isArmor(item));
    const isCopy = item => !!item && !!item.baseItemId && !!DataManager.isIndependent && DataManager.isIndependent(item);
    // PERPLO_ITEMS_CORE lets the shop keep a sold copy (1.0.2); an older one frees it at once, and then it cannot come back
    const canKeepCopies = () => !!(window.PERPLO && PERPLO.has && PERPLO.has('items.shopKeepSold'));

    // Where every window goes (0.5.0): the template of the shop (shops.json «template», else the parameter «Plantilla») with the
    // shop's own moves; a piece the template hides is made where the Clásica has it, and stays hidden.
    function layout(shop, seller) {
        const res = Data.layout(shop, P.template, seller, { w: Graphics.boxWidth, h: Graphics.boxHeight });
        const plain = Data.layout(null, 'clasica', seller, { w: Graphics.boxWidth, h: Graphics.boxHeight }).pieces, at = {}, hidden = {};
        Object.keys(res.pieces).forEach(p => { at[p] = res.pieces[p] || plain[p] || { x: 0, y: 0, w: 200, h: 72 }; hidden[p] = !res.pieces[p]; });
        return { at, hidden, grid: res.list === 'grid', tabCols: res.tabCols };
    }

    // The end of a visit: the copies sold and not bought back go (as PERPLO_ITEMS_CORE does at once without Recomprar).
    function endVisit() {
        const v = $gameTemp._perploShop;
        $gameTemp._perploShop = null;
        if (!v || !DataManager.removeIndependentItem) return;
        v.buyback.forEach(line => { if (isCopy(line.item) && !$gameParty.hasItem(line.item, true)) DataManager.removeIndependentItem(line.item); });
    }
    S.perploEndVisit = endVisit;

    // An event opens a shop: a visit left open before ends, and this one starts.
    const prepare = S.prepare;
    S.prepare = function (goods, purchaseOnly) {
        prepare.call(this, goods, purchaseOnly);
        endVisit();
        $gameTemp._perploShop = Rules.visit(goods, purchaseOnly, Data.takeNext());
    };
    // a seller is shown when the shop has a picture or a word for it
    const hasSeller = shop => !!shop && !!(shop.seller.face || shop.seller.bust || Object.keys(shop.seller.lines).some(k => shop.seller.lines[k]));

    S.create = function () {
        Scene_MenuBase.prototype.create.call(this);
        const kept = $gameTemp._perploShop;
        if (this._goods === undefined) { // back from Equipar: MV made this shop with nothing
            this._goods = kept ? kept.goods : [];
            this._purchaseOnly = kept ? kept.purchaseOnly : false;
        }
        this._visit = kept || ($gameTemp._perploShop = Rules.visit(this._goods, this._purchaseOnly));
        this._item = null;
        this._shop = Data.get(this._visit.shopId);
        const lay = this._layout = layout(this._shop, hasSeller(this._shop)), L = lay.at;
        this._topWindow = new Window_PerploShopTop(L.top, (this._shop && this._shop.name) || P.title);
        this._commandWindow = new Window_PerploShopTabs(L.tabs, this._purchaseOnly, this._visit.buyback.length > 0, lay.tabCols);
        this._buyWindow = new Window_PerploShopBuy(L.list, this._goods, Data.percent(this._shop), Data.stock(this._shop));
        if (hasSeller(this._shop) && !lay.hidden.seller) {
            this._sellerWindow = new Window_PerploShopSeller(L.seller, this._shop.seller);
            this.addWindow(this._sellerWindow);
        }
        this._sellWindow = new Window_PerploShopSell(L.list);
        this._rebuyWindow = new Window_PerploShopRebuy(L.list, this._visit.buyback);
        this._statusWindow = new Window_PerploShopCard(L.card);
        this._compareWindow = new Window_PerploShopCompare(L.compare);
        this._keysWindow = new Window_PerploShopKeys(L.keys);
        this._numberWindow = new Window_PerploShopCount(L.count);
        [this._topWindow, this._commandWindow, this._buyWindow, this._sellWindow, this._rebuyWindow, this._statusWindow, this._compareWindow, this._keysWindow, this._numberWindow].forEach(w => this.addWindow(w));
        if (lay.grid) this.lists().forEach(list => Win.asGrid(list));
        // the pieces the template hides: there (the scene still tells them what to show) but never seen
        [['top', this._topWindow], ['card', this._statusWindow], ['compare', this._compareWindow], ['keys', this._keysWindow]].forEach(([p, w]) => { if (lay.hidden[p]) { w.hide(); w._perploHidden = true; } });
        this.setHandlers();
        this._buyWindow.setMoney(this.money());
        this.lists().forEach(list => list.deactivate());
        this._sellWindow.refresh();
        // with PERPLO_MENU_CORE the count comes up over a veil while it is in use (it must be marked before create ends)
        const M = Draw.menu();
        if (M && M.popup) M.popup(this._numberWindow, () => this._numberWindow.active, true);
        this.restoreVisit();
        if (this._visit.said) this._sellerWindow && this._sellerWindow.say(this._visit.said); // back from Equipar: what it last said
        else this.say('welcome');
    };
    // the seller says one of its lines (welcome, buy, sell, poor, bye); an empty one leaves what it said last
    S.say = function (kind) {
        const text = this._shop && this._shop.seller.lines[kind];
        if (!text || !this._sellerWindow) return;
        this._sellerWindow.say(text);
        this._visit.said = text;
    };
    S.lists = function () { return [this._buyWindow, this._sellWindow, this._rebuyWindow]; };
    S.listOf = function (symbol) { return symbol === 'sell' ? this._sellWindow : symbol === 'rebuy' ? this._rebuyWindow : this._buyWindow; };
    S.setHandlers = function () {
        const c = this._commandWindow, n = this._numberWindow;
        c.setHandler('buy', () => this.commandList('buy'));
        c.setHandler('sell', () => this.commandList('sell'));
        c.setHandler('rebuy', () => this.commandList('rebuy'));
        c.setHandler('equip', this.commandEquip.bind(this));
        c.setHandler('cancel', this.leave.bind(this));
        this.lists().forEach(list => {
            list.setHandler('cancel', this.backToTabs.bind(this));
            list.setHandler('pageup', () => this.otherList(-1));
            list.setHandler('pagedown', () => this.otherList(1));
            list._onPick = item => this.point(item);
        });
        this._buyWindow.setHandler('ok', this.onBuyOk.bind(this));
        this._buyWindow._onRefuse = () => this.say('poor'); // no gold, or none left
        this._sellWindow.setHandler('ok', this.onSellOk.bind(this));
        this._rebuyWindow.setHandler('ok', this.onRebuyOk.bind(this));
        n.setHandler('ok', this.onNumberOk.bind(this));
        n.setHandler('cancel', this.onNumberCancel.bind(this));
    };
    // the tab, the rows and the actor as the visit left them (all at the start when it begins)
    S.restoreVisit = function () {
        const v = this._visit, c = this._commandWindow;
        const row = (list, i) => list.select(Math.max(0, Math.min(i, list.maxItems() - 1)));
        row(this._buyWindow, v.buyIndex);
        row(this._sellWindow, v.sellIndex);
        row(this._rebuyWindow, v.rebuyIndex);
        c.selectSymbol(c.findSymbol(v.tab) >= 0 ? v.tab : 'buy');
        c.activate();
        this.showList();
    };
    S.saveVisit = function () {
        const v = this._visit;
        v.tab = this._commandWindow.currentSymbol() || 'buy';
        v.buyIndex = Math.max(0, this._buyWindow.index());
        v.sellIndex = Math.max(0, this._sellWindow.index());
        v.rebuyIndex = Math.max(0, this._rebuyWindow.index());
    };

    // the gold: the party's (MV reads it from its gold window, which this shop does not have)
    S.money = function () { return $gameParty.gold(); };
    // what the shop pays (0.3.0): <Venta>, or half the price
    S.sellingPrice = function () { return Win.sellPrice(this._item); };
    // PERPLO_ITEMS_CORE asks before freeing a copy sold: the shop keeps it while Recomprar can bring it back
    S.keepSoldCopy = function () { return P.rebuy && canKeepCopies(); };
    // Who the comparison shows for a piece (0.2.0): the actor chosen with Tab if it can wear it, else the first of the party who
    // can (so the numbers are useful at once). After Tab on a piece, the one chosen is shown for it even if it cannot.
    S.compareActor = function (item) {
        const m = $gameParty.members(), chosen = this._visit.actor % Math.max(1, m.length);
        if (!m.length) return null;
        if (!isPiece(item)) return m[chosen];
        return m[Rules.shownActor(m.length, chosen, i => m[i].canEquip(item), this._pinned === item)];
    };
    // what the card and the comparison show
    S.point = function (item) {
        if (this._pinned !== item) this._pinned = null;
        this._statusWindow.setItem(item || null);
        this._compareWindow.set(item || null, this.compareActor(item));
    };
    // Tab: the next of the party after the one on screen, for this piece
    S.nextActor = function (item) {
        const m = $gameParty.members(), shown = this.compareActor(item);
        this._visit.actor = (Math.max(0, m.indexOf(shown)) + 1) % m.length;
        this._pinned = item || null;
        this.point(item);
    };
    // the list of the tab under the cursor, the others hidden (Equipar and Salir keep the one that was there)
    S.showList = function () {
        const symbol = this._commandWindow.currentSymbol();
        if (symbol === 'buy' || symbol === 'sell' || symbol === 'rebuy') this._listShown = symbol;
        const list = this.listOf(this._listShown);
        this.lists().forEach(l => { l.visible = l === list; });
        this.point(list.item());
        return list;
    };
    S.openList = function (list) {
        if (list !== this._buyWindow) list.refresh();
        list.select(Math.max(0, Math.min(list.index(), list.maxItems() - 1)));
        list.activate();
        this.point(list.item());
    };
    S.commandList = function (symbol) { this.showList(); this.openList(this.listOf(symbol)); };
    S.backToTabs = function () {
        this.lists().forEach(list => list.deactivate());
        this._commandWindow.activate();
    };
    // Q / E in a list: the next list, without going through the tabs
    S.otherList = function (dir) {
        const c = this._commandWindow, at = c.index(), to = Rules.nextList(c.tabs(), at, dir);
        if (to !== at) c.select(to);
        this.openList(this.showList());
    };
    S.commandEquip = function () {
        this.saveVisit();
        const actor = this.compareActor(this.listOf(this._listShown).item());
        if (actor) $gameParty.setMenuActor(actor);
        if (window.PERPLO && PERPLO.Menu && PERPLO.Menu.openAlone && PERPLO.Menu.openAlone('equip')) return;
        SceneManager.push(Scene_Equip);
    };
    // Salir (or Volver on the tabs): the visit ends, then the menus' fade
    S.leave = function () {
        this.say('bye'); // (it shows while the shop fades out)
        endVisit();
        this.popScene();
    };
    // how many can be bought: MV's (gold and room), and no more than are left (0.4.0)
    const maxBuy = S.maxBuy;
    S.maxBuy = function () {
        const most = maxBuy.call(this), left = this._buyWindow.leftOf(this._item);
        return left === undefined ? most : Math.min(most, left);
    };
    // what is bought comes out of the stock
    S.takeFromStock = function (item, n) {
        const left = this._buyWindow._left, key = Data.keyOf(item);
        if (left && left[key] !== undefined) left[key] = Math.max(0, left[key] - n);
    };

    S.onBuyOk = function () {
        this._item = this._buyWindow.item();
        const wearers = this.wearers(this._item);
        this._numberWindow.setup(this._item, this.maxBuy(), this.buyingPrice(), 'buy', wearers);
        if (wearers.length) this._compareWindow.set(this._item, wearers[0]); // the comparison behind: the one «Equipar a …» names
        this._numberWindow.activate();
    };
    // Who could put on a piece right after buying it (0.2.0): those who can wear it and may change that slot now, the one in
    // the comparison first. None for an object.
    S.wearers = function (item) {
        if (!isPiece(item)) return [];
        const first = this.compareActor(item), all = $gameParty.members().filter(a => a.canEquip(item) && Win.slotFor(a, item, true) >= 0);
        return all.indexOf(first) > 0 ? [first].concat(all.filter(a => a !== first)) : all;
    };
    // «Comprar y equipar»: the very piece just bought (with PERPLO_ITEMS_CORE a new copy, not the one of the database) goes on
    // the actor; what it had there goes to the bag, as when equipping from the menu.
    S.equipBought = function (actor, item, before) {
        const bag = DataManager.isWeapon(item) ? $gameParty.weapons() : $gameParty.armors();
        const bought = bag.find(e => before.indexOf(e) < 0 && (e.baseItemId || e.id) === item.id) || item;
        const slot = Win.slotFor(actor, bought, true);
        if (slot < 0 || !actor.canEquip(bought) || !$gameParty.hasItem(bought)) return false;
        actor.changeEquip(slot, bought);
        SoundManager.playEquip();
        return actor.equips()[slot] === bought;
    };
    S.onSellOk = function () {
        this._item = this._sellWindow.item();
        this._numberWindow.setup(this._item, this.maxSell(), this.sellingPrice(), 'sell');
        this._numberWindow.activate();
    };
    S.onRebuyOk = function () {
        const line = this._rebuyLine = this._rebuyWindow.line();
        this._item = line.item;
        this._numberWindow.setup(this._item, Rules.buybackMax(line, this.money(), Win.roomFor(line.item)), line.price, 'rebuy');
        this._numberWindow.activate();
    };
    // Sold: to the buyback list at what was paid (a copy only if it was kept: an older PERPLO_ITEMS_CORE freed it already).
    S.doSellAndKeep = function (n) {
        const item = this._item, price = this.sellingPrice();
        this.doSell(n);
        if (P.rebuy && (!isCopy(item) || this.keepSoldCopy(item))) Rules.addBuyback(this._visit.buyback, item, price, n, isCopy(item));
    };
    // Bought back: the same thing (the same copy, with its upgrades), at the price it was sold for.
    S.doRebuy = function (n) {
        const line = this._rebuyLine;
        $gameParty.loseGold(n * line.price);
        $gameParty.gainItem(line.item, n);
        Rules.takeBuyback(this._visit.buyback, line, n);
    };
    S.onNumberOk = function () {
        const w = this._numberWindow, n = w.number(), mode = w._mode, wearer = w.wearer();
        const before = $gameParty.weapons().concat($gameParty.armors());
        SoundManager.playShop();
        if (mode === 'sell') this.doSellAndKeep(n);
        else if (mode === 'rebuy') this.doRebuy(n);
        else { this.doBuy(n); this.takeFromStock(this._item, n); }
        this.say(mode === 'sell' ? 'sell' : 'buy');
        if (wearer) this.equipBought(wearer, this._item, before);
        w.deactivate();
        this._buyWindow.setMoney(this.money());
        this.lists().forEach(list => list.refresh());
        this._commandWindow.setRebuy(this._visit.buyback.length > 0, 'sell');
        this._statusWindow.refresh();
        this._compareWindow.refresh();
        const list = this.listOf(mode);
        if (mode === 'rebuy' && !this._visit.buyback.length) { // nothing left to buy back: its tab went
            this.showList();
            return this.backToTabs();
        }
        list.select(Math.max(0, Math.min(list.index(), list.maxItems() - 1)));
        list.activate();
        this.point(list.item());
    };
    S.onNumberCancel = function () {
        this._numberWindow.deactivate();
        this.listOf(this._numberWindow._mode).activate();
        this.point(this._item); // back to who the list shows
    };

    S.update = function () {
        Scene_MenuBase.prototype.update.call(this);
        const c = this._commandWindow, n = this._numberWindow;
        const list = this.lists().find(l => l.active) || null;
        if (list && Input.isTriggered('tab') && $gameParty.size() > 1) { // another actor in the comparison
            SoundManager.playCursor();
            this.nextActor(list.item());
        } else if (n.active && Input.isTriggered('tab') && n.nextWearer()) { // in the count: who puts the piece on
            SoundManager.playCursor();
            this._compareWindow.set(this._item, n._wearers[n._who]);
        }
        if (c.active && c.currentSymbol() !== this._tabShown) { this._tabShown = c.currentSymbol(); this.showList(); }
        if (!this._perplo) n.visible = n.active; // without the menus, the count shows while it is in use
        this.saveVisit();
        this.updateKeys(list);
    };
    // the keys at the bottom, for what is in use
    S.updateKeys = function (list) {
        const n = this._numberWindow, k = this._keysWindow, other = $gameParty.size() > 1 && list && isPiece(list.item());
        const verb = mode => P.names[mode] || P.names.buy;
        if (n.active && n.choosing()) {
            const keys = [[null, '◀ ▶ ±1'], [null, '▲ ▼ ' + P.choose], ['ok', P.names.buy], ['escape', P.back]];
            if (n._wearers.length > 1) keys.push(['tab', P.other]);
            return k.setMode('count', keys);
        }
        if (n.active) return k.setMode('count', [[null, '◀ ▶ ±1'], [null, '▲ ▼ ±10'], ['ok', verb(n._mode)], ['escape', P.back]]);
        if (list) {
            const mode = list === this._sellWindow ? 'sell' : list === this._rebuyWindow ? 'rebuy' : 'buy';
            const keys = [['ok', verb(mode)], ['escape', P.back], ['pageup', ''], ['pagedown', P.page]];
            if (other) keys.push(['tab', P.other]);
            return k.setMode('list', keys);
        }
        k.setMode('tabs', [['ok', P.choose], ['escape', P.names.cancel]]);
    };
    return { layout, endVisit };
});

// ---- mv/windows.js
// The windows of the shop. The two lists are MV's own (Window_ShopBuy, Window_ShopSell) and the card is MV's Window_ShopStatus,
// made over: what PERPLO_ITEMS_CORE adds to them (the most copies one can have, «cuántos tienes» counting every copy) still runs.
PERPLO.Core.define('shop/windows', ['shop/params', 'shop/rules', 'shop/draw', 'shop/prices', 'shop/data', 'shop/layout'], function (P, Rules, Draw, Prices, Data, Layout) {
    const make = (name, base) => {
        const cls = function () { this.initialize.apply(this, arguments); };
        cls.prototype = Object.create(base.prototype);
        cls.prototype.constructor = cls;
        window[name] = cls;
        return cls.prototype;
    };
    const currency = () => TextManager.currencyUnit;
    // The slot of the actor a piece goes in: the first of its kind (and, when `free`, one the actor may change now: not fixed,
    // not cursed), or -1.
    const slotFor = (actor, item, free) => actor.equipSlots().findIndex((type, i) => type === item.etypeId && (!free || actor.isEquipChangeOk(i)));
    const money = n => Draw.group(n) + ' ' + currency();
    // The shop's tags of an entry (0.3.0): a copy has the ones of the database entry it comes from (its own note may be empty).
    const tagsOf = item => Prices.tags(((DataManager.getBaseItem ? DataManager.getBaseItem(item) : item) || item).meta);
    const iconOf = item => { const t = tagsOf(item); return t.icon !== null ? t.icon : item.iconIndex; };
    // the one price of selling something, and whether it can be sold: the list, the count and the gold all ask here
    const sellPrice = item => Prices.sellPrice(tagsOf(item), item.price);
    const canSell = item => !!item && Prices.canSell(tagsOf(item), item.price);
    // How many more of it fit in the bag: for a copy of PERPLO_ITEMS_CORE, the copies of its kind it allows; else MV's 99.
    const roomFor = item => {
        if (item && item.baseItemId && $gameParty.getIndependentItemTypeMax) return Math.max(0, $gameParty.getIndependentItemTypeMax(item) - $gameParty.getIndependentItemTypeCur(item));
        return Math.max(0, $gameParty.maxItems(item) - $gameParty.numItems(item));
    };

    // ---- the top: the shop's name and the gold, which counts its way to the new amount
    const Top = make('Window_PerploShopTop', Window_Base);
    // the title: the shop's name in shops.json (0.4.0), else the parameter «Título»; a long one slides
    Top.initialize = function (r, title) {
        Window_Base.prototype.initialize.call(this, r.x, r.y, r.w, r.h);
        this._title = title;
        this._shown = $gameParty.gold();
        this._tick = 0;
        this.refresh();
    };
    Top.refresh = function () {
        const c = this.contents, cw = this.contentsWidth();
        c.clear();
        c.fontSize = 24;
        this.changeTextColor(Draw.color(this, 'accent'));
        this._long = this._title ? Draw.fit(this, '◆ ' + this._title + ' ◆', 0, 0, Math.floor(cw * 0.62), this._tick) : false;
        c.fontSize = 22;
        const value = Draw.group(this._shown), unit = ' ' + currency(), uw = this.textWidth(unit);
        this.changeTextColor(Draw.color(this, 'textMuted'));
        this.drawText(unit, cw - uw, 0, uw);
        this.changeTextColor(Draw.color(this, 'text'));
        this.drawText(value, 0, 0, cw - uw, 'right');
        this.resetFontSettings();
    };
    Top.update = function () {
        Window_Base.prototype.update.call(this);
        const gold = $gameParty.gold();
        if (this._long) this._tick++;
        if (this._shown !== gold || this._long) { this._shown = Rules.countToward(this._shown, gold); this.refresh(); }
    };
    Top.shown = function () { return this._shown; };

    // ---- the tabs: Comprar, Vender, Recomprar, Equipar, Salir (as the parameters order them; Vender off in a shop of «Solo
    // compra»; Recomprar only while something sold in this visit can be bought back)
    const Tabs = make('Window_PerploShopTabs', Window_HorzCommand);
    // `cols`: how many tabs in a row (0: all in one; a narrow template puts them in two rows)
    Tabs.initialize = function (r, purchaseOnly, rebuy, cols) {
        this._w = r.w;
        this._h = r.h;
        this._cols = cols || 0;
        this._purchaseOnly = purchaseOnly;
        this._rebuy = rebuy;
        Window_HorzCommand.prototype.initialize.call(this, r.x, r.y);
    };
    Tabs.windowWidth = function () { return this._w; };
    Tabs.windowHeight = function () { return this._h; };
    Tabs.maxCols = function () { return Math.max(1, this._cols ? Math.min(this._cols, this.maxItems()) : this.maxItems()); };
    Tabs.numVisibleRows = function () { return Math.max(1, Math.ceil(this.maxItems() / this.maxCols())); };
    Tabs.standardFontSize = function () { return this._cols ? 22 : Window_HorzCommand.prototype.standardFontSize.call(this); };
    Tabs.itemTextAlign = function () { return 'center'; };
    Tabs.makeCommandList = function () {
        Rules.tabs(P.order, this._purchaseOnly, this._rebuy && P.rebuy).forEach(t => this.addCommand(P.names[t.symbol], t.symbol, t.enabled));
    };
    Tabs.tabs = function () { return this._list.map(c => ({ symbol: c.symbol, enabled: c.enabled })); };
    // Recomprar comes or goes: the tabs again, the cursor on the same one (or on `fallback` when it went)
    Tabs.setRebuy = function (on, fallback) {
        if (this._rebuy === on) return;
        const was = this.currentSymbol();
        this._rebuy = on;
        this.refresh();
        this.selectSymbol(this.findSymbol(was) >= 0 ? was : fallback);
    };

    // ---- a row of a list: the icon, the name (sliding when it is long), a small note and the price on the right; in a grid
    // (the Vitrina, 0.5.0), a cell: the icon big, the note in its corner and the price under it (the name is on the card)
    function drawRow(win, index, item, note, price) {
        if (win._grid) return drawCell(win, index, item, note, price);
        const r = win.itemRectForText(index), c = win.contents, iw = Window_Base._iconWidth;
        win.changePaintOpacity(win.isEnabled(item));
        win.drawIcon(iconOf(item), r.x, r.y + 2);
        c.fontSize = 20;
        const pt = money(price), pw = win.textWidth(pt), nw = note ? win.textWidth(note) + 12 : 0;
        win.changeTextColor(Draw.color(win, 'text'));
        win.drawText(pt, r.x, r.y, r.width, 'right');
        if (note) { win.changeTextColor(Draw.color(win, 'textMuted')); win.drawText(note, r.x + r.width - pw - nw, r.y, nw - 12, 'right'); }
        c.fontSize = win.standardFontSize();
        win.changeTextColor(Draw.color(win, 'text'));
        win.drawFit(index, item.name, r.x + iw + 6, r.y, r.width - iw - 6 - pw - nw - 8);
        win.changePaintOpacity(true);
        win.resetFontSettings();
    }
    const CELL = 108, BIG = 64;
    function drawCell(win, index, item, note, price) {
        const r = win.itemRect(index), c = win.contents;
        win.changePaintOpacity(win.isEnabled(item));
        Draw.icon(win, iconOf(item), r.x + Math.floor((r.width - BIG - 8) / 2), r.y + 4, BIG);
        c.fontSize = 16;
        win.changeTextColor(Draw.color(win, 'text'));
        win.drawText(money(price), r.x, r.y + BIG + 10, r.width, 'center');
        if (note) { // in the icon's lower corner, inside its cell
            c.fontSize = 13;
            win.changeTextColor(Draw.color(win, 'text'));
            win.drawText(note, r.x + 4, r.y + BIG - 20, r.width - 8, 'right');
        }
        win.changePaintOpacity(true);
        win.resetFontSettings();
    }
    // a list as a grid of big icons: as many columns as fit, a cell each
    function asGrid(win) {
        win._grid = true;
        win.maxCols = function () { return Math.max(2, Math.floor((this.width - this.padding * 2) / CELL)); };
        win.itemHeight = function () { return CELL; };
        win.drawFit = function () {};
        win.refresh();
    }
    // the lists tell the scene what is under the cursor whenever it moves (MV only does it with a help window)
    function told(proto) {
        proto.callUpdateHelp = function () { if (this.active) this.updateHelp(); };
        proto.updateHelp = function () { if (this._onPick) this._onPick(this.item()); };
    }

    // ---- what the shop sells (MV's list: its prices, the «Específico» of the event, and PERPLO_ITEMS_CORE's limit on copies)
    const Buy = make('Window_PerploShopBuy', Window_ShopBuy);
    // `percent`: the shop's on every price (0.4.0); `left`: what is left of each thing with a stock (null: no end to anything)
    Buy.initialize = function (r, goods, percent, left) {
        this._w = r.w;
        this._percent = percent || 0;
        this._left = left || null;
        Window_ShopBuy.prototype.initialize.call(this, r.x, r.y, r.h, goods);
    };
    // how many are left of it (undefined: no end)
    Buy.leftOf = function (item) { return this._left && item ? this._left[Data.keyOf(item)] : undefined; };
    Buy.isEnabled = function (item) { const n = this.leftOf(item); return Window_ShopBuy.prototype.isEnabled.call(this, item) && (n === undefined || n > 0); };
    // J on what cannot be bought (no gold, none left): the seller may say so
    Buy.processOk = function () {
        if (this.isOpenAndActive() && !this.isCurrentItemEnabled() && this._onRefuse) this._onRefuse(this.item());
        Window_ShopBuy.prototype.processOk.call(this);
    };
    Buy.windowWidth = function () { return this._w; };
    // MV's list with the shop's prices (0.3.0): «Específico» of the event, else <Precio>, else the database. buyingPrice and
    // maxBuy read them from here.
    Buy.makeItemList = function () {
        this._data = [];
        this._price = [];
        this._shopGoods.forEach(line => {
            const db = [$dataItems, $dataWeapons, $dataArmors][line[0]], item = db ? db[line[1]] : null;
            if (!item) return;
            this._data.push(item);
            this._price.push(Data.withPercent(Prices.buyPrice(line, tagsOf(item), item.price), this._percent));
        });
    };
    Buy.drawItem = function (index) {
        const item = this._data[index], n = this.leftOf(item);
        if (item) drawRow(this, index, item, n === undefined ? '' : n > 0 ? P.stockLeft.replace('%1', n) : P.soldOut, this.price(item));
    };
    Buy.refresh = function () { this._over = {}; Window_ShopBuy.prototype.refresh.call(this); };
    told(Buy);
    Draw.slidingList(Buy);

    // ---- what the party carries, for selling: objects, weapons and armour in one list (MV's order), each at its <Venta> price
    // or half its price; <No se vende> dim, and an object of price 0 too unless <Se vende> or <Venta>
    const Sell = make('Window_PerploShopSell', Window_ShopSell);
    Sell.initialize = function (r) { Window_ShopSell.prototype.initialize.call(this, r.x, r.y, r.w, r.h); };
    Sell.maxCols = function () { return 1; };
    Sell.includes = function (item) { return !!item && (DataManager.isItem(item) || DataManager.isWeapon(item) || DataManager.isArmor(item)); };
    Sell.isEnabled = function (item) { return canSell(item); };
    Sell.drawItem = function (index) {
        const item = this._data[index];
        if (item) drawRow(this, index, item, '×' + $gameParty.numItems(item), sellPrice(item));
    };
    Sell.refresh = function () { this._over = {}; Window_ShopSell.prototype.refresh.call(this); };
    told(Sell);
    Draw.slidingList(Sell);

    // ---- what was sold in this visit, to be bought back at what was paid for it (0.3.0): a line each, the newest first
    const Rebuy = make('Window_PerploShopRebuy', Window_Selectable);
    Rebuy.initialize = function (r, lines) {
        this._lines = lines;
        Window_Selectable.prototype.initialize.call(this, r.x, r.y, r.w, r.h);
        this.refresh();
    };
    Rebuy.maxItems = function () { return this._lines.length; };
    Rebuy.line = function () { return this._lines[this.index()] || null; };
    Rebuy.item = function () { const l = this.line(); return l ? l.item : null; };
    Rebuy.isEnabled = function (item) { const l = this._lines.find(x => x.item === item); return !!l && Rules.buybackMax(l, $gameParty.gold(), roomFor(item)) > 0; };
    Rebuy.isCurrentItemEnabled = function () { return this.isEnabled(this.item()); };
    Rebuy.drawItem = function (index) { const l = this._lines[index]; if (l) drawRow(this, index, l.item, '×' + l.count, l.price); };
    Rebuy.refresh = function () { this._over = {}; Window_Selectable.prototype.refresh.call(this); };
    told(Rebuy);
    Draw.slidingList(Rebuy);

    // ---- the card of what is pointed at: its icon, name, kind, description (sliding) and how many the party has
    const Card = make('Window_PerploShopCard', Window_ShopStatus);
    const ICON = 64;
    Card.initialize = function (r) { this._tick = 0; Window_ShopStatus.prototype.initialize.call(this, r.x, r.y, r.w, r.h); };
    Card.lineHeight = function () { return 30; };
    Card.kind = function (item) {
        if (DataManager.isWeapon(item)) return $dataSystem.weaponTypes[item.wtypeId] || $dataSystem.equipTypes[item.etypeId] || '';
        if (DataManager.isArmor(item)) return [$dataSystem.armorTypes[item.atypeId], $dataSystem.equipTypes[item.etypeId]].filter(Boolean).join(' · ');
        return item.itypeId === 2 ? TextManager.keyItem : TextManager.item;
    };
    Card.text = function (item) { return String(item.description || '').replace(/\s*\n\s*/g, ' ').trim(); };
    Card.refresh = function () {
        const c = this.contents, item = this._item, cw = this.contentsWidth(), x = ICON + 16;
        c.clear();
        this._long = false;
        if (!item) return;
        Draw.icon(this, iconOf(item), 0, 0, ICON);
        c.fontSize = 22;
        this.changeTextColor(Draw.color(this, 'accent'));
        Draw.fit(this, item.name, x, 0, cw - x, 0); // (a name that does not fit is cut at its end, never squeezed)
        c.fontSize = 16;
        this.changeTextColor(Draw.color(this, 'textMuted'));
        Draw.fit(this, this.kind(item), x, 28, cw - x, 0);
        c.fontSize = 18;
        // what fits in the card of its template (0.5.0): a short one keeps how many you have, and drops «Equipado» and the
        // description
        const room = y => y + 24 <= this.contentsHeight();
        this.drawPossession(x, 52); // PERPLO_ITEMS_CORE counts every copy of the same object here
        if ((DataManager.isWeapon(item) || DataManager.isArmor(item)) && room(76)) this.drawEquipped(x, 76);
        if (room(106)) this.drawDescription();
    };
    // «Equipado»: how many of the party wear this piece (any copy of it)
    Card.equipped = function (item) {
        const base = item.baseItemId || item.id, kind = DataManager.isWeapon(item);
        return $gameParty.members().reduce((n, a) => n + a.equips().filter(e => e && DataManager.isWeapon(e) === kind && !DataManager.isItem(e) && (e.baseItemId || e.id) === base).length, 0);
    };
    Card.drawEquipped = function (x, y) {
        if (!P.equipped) return;
        const w = this.contents.width - this.textPadding() - x, value = Draw.group(this.equipped(this._item));
        this.contents.fontSize = 18;
        this.changeTextColor(this.systemColor());
        this.drawText(P.equipped, x, y, w - this.textWidth(value));
        this.resetTextColor();
        this.contents.fontSize = 18;
        this.drawText(value, x, y, w, 'right');
    };
    Card.drawPossession = function (x, y) {
        Window_ShopStatus.prototype.drawPossession.call(this, x, y);
        this.contents.fontSize = 18;
    };
    Card.drawDescription = function () {
        const item = this._item, y = 106;
        if (!item) return;
        this.contents.fontSize = 17;
        this.changeTextColor(Draw.color(this, 'text'));
        this._long = Draw.fit(this, this.text(item), 0, y, this.contentsWidth(), this._tick);
        this.resetFontSettings();
    };
    Card.setItem = function (item) {
        if (this._item === item) return;
        this._tick = 0;
        Window_ShopStatus.prototype.setItem.call(this, item);
    };
    Card.updatePage = function () {}; // MV turns its pages of actors with Shift (the dodge here): the comparison is apart
    Card.update = function () {
        Window_ShopStatus.prototype.update.call(this);
        if (this._long) { this._tick++; this.drawDescription(); }
    };

    // ---- under the card: a piece of equipment as the actor would be with it, or what an object does when it is used
    const Compare = make('Window_PerploShopCompare', Window_Base);
    Compare.initialize = function (r) {
        Window_Base.prototype.initialize.call(this, r.x, r.y, r.w, r.h);
        this._item = null;
        this._actor = null;
    };
    Compare.set = function (item, actor) {
        if (this._item === item && this._actor === actor) return;
        this._item = item;
        this._actor = actor;
        this.refresh();
    };
    // the actor wearing the piece instead of what it has on in that slot (a copy: the real one does not change)
    Compare.wearing = function (actor, item) {
        const slot = slotFor(actor, item, false);
        if (slot < 0) return null;
        const copy = JsonEx.makeDeepCopy(actor);
        copy.forceChangeEquip(slot, item);
        return copy;
    };
    Compare.refresh = function () {
        const c = this.contents, item = this._item, actor = this._actor;
        c.clear();
        if (!item) return;
        if (DataManager.isItem(item)) return this.drawUse(item);
        if (!actor) return;
        this.drawHead(actor);
        const copy = actor.canEquip(item) ? this.wearing(actor, item) : null;
        if (!copy) {
            c.fontSize = 18;
            this.changeTextColor(Draw.color(this, 'textMuted'));
            if (P.cannot) this.drawText(P.cannot, 0, 70, this.contentsWidth(), 'center');
            return this.resetFontSettings();
        }
        // all eight when they fit; in a shorter comparison (0.5.0), only the ones that change
        const changed = [0, 1, 2, 3, 4, 5, 6, 7].filter(i => copy.param(i) !== actor.param(i));
        const fit = Layout.compareRows(this.contentsHeight(), 30, changed);
        fit.rows.forEach((i, n) => this.drawParam(i, actor.param(i), copy.param(i), 30 + n * fit.step));
        this.resetFontSettings();
    };
    // the actor's name, and the key that changes to another (when there is another)
    Compare.drawHead = function (actor) {
        const c = this.contents, cw = this.contentsWidth();
        c.fontSize = 20;
        this.changeTextColor(Draw.color(this, 'accent'));
        this.drawText(actor.name(), 0, 0, cw / 2);
        if ($gameParty.members().length > 1 && P.other) {
            c.fontSize = 15;
            Draw.keys(this, [['tab', P.other]], cw - this.keysWidth(), 0);
        }
        c.fontSize = 18;
    };
    Compare.keysWidth = function () {
        const M = Draw.menu(), glyph = PERPLO.Controls && PERPLO.Controls.glyph ? PERPLO.Controls.glyph('tab') : 'Tab';
        const cap = M && M.capWidth ? M.capWidth(this.contents, glyph, 'tab') : this.textWidth('[' + glyph + ']');
        return cap + 6 + this.textWidth(P.other);
    };
    // «ATQ  12 → 15  ▲3»: now, then (in green or red) and by how much
    Compare.drawParam = function (id, now, then, y) {
        const cw = this.contentsWidth(), diff = then - now, tone = diff > 0 ? 'positive' : diff < 0 ? 'negative' : 'text';
        this.contents.fontSize = 17;
        this.changeTextColor(Draw.color(this, 'textMuted'));
        this.drawText(TextManager.param(id), 4, y, 110, 'left');
        this.changeTextColor(Draw.color(this, 'text'));
        this.drawText(Draw.group(now), 110, y, 60, 'right');
        this.changeTextColor(Draw.color(this, 'textMuted'));
        this.drawText('→', 172, y, 24, 'center');
        this.changeTextColor(Draw.color(this, tone));
        this.drawText(Draw.group(then), 196, y, 60, 'right');
        if (diff) this.drawText((diff > 0 ? '▲' : '▼') + Draw.group(Math.abs(diff)), 266, y, cw - 266, 'left');
    };
    // what an object does when it is used, a line each (only what it has: no empty rows)
    Compare.drawUse = function (item) {
        const M = Draw.menu(), cw = this.contentsWidth();
        const terms = M ? M.parts.itemTerms() : { hp: TextManager.hpA, mp: TextManager.mpA, tp: TextManager.tpA, add: '+', remove: '-', learn: '', state: id => ($dataStates[id] || {}).name || '', param: id => TextManager.param(id), skill: id => ($dataSkills[id] || {}).name || '' };
        const rows = PERPLO.MenuCore && PERPLO.MenuCore.effects ? PERPLO.MenuCore.effects(item.effects || [], terms) : [];
        if (!rows.length) return;
        if (P.onUse) Draw.heading(this, P.onUse, 0, 0, cw);
        rows.forEach(([label, value], n) => {
            const y = 34 + n * 30;
            if (y + 28 > this.contentsHeight()) return;
            if (M) M.parts.inset(this.contents, 0, y, cw, 28);
            this.contents.fontSize = 17;
            this.changeTextColor(Draw.color(this, 'textMuted'));
            this.drawText(label, 10, y - 4, cw / 2);
            this.changeTextColor(Draw.color(this, 'text'));
            this.drawText(value, cw / 2, y - 4, cw / 2 - 10, 'right');
        });
        this.resetFontSettings();
    };

    // ---- how many: the item, the number between its arrows, the total and the gold there will be after
    const Count = make('Window_PerploShopCount', Window_Selectable);
    Count.initialize = function (r) {
        Window_Selectable.prototype.initialize.call(this, r.x, r.y, r.w, r.h);
        this._item = null;
        this._n = 1;
        this._max = 1;
        this._price = 0;
        this._mode = 'buy';
        this._selling = false;
        this._tick = 0;
        this.deactivate();
        this.hide();
    };
    Count.maxItems = function () { return 1; };
    Count.updateCursor = function () { this.setCursorRect(0, 0, 0, 0); };
    // `mode`: 'buy', 'sell' or 'rebuy' (0.3.0: buying back is buying, at the price paid). `wearers`: who could put the piece on
    // after buying it (0.2.0, «Comprar y equipar»), the one in the comparison first; empty when it is not a piece, or not buying
    Count.setup = function (item, max, price, mode, wearers) {
        Object.assign(this, { _item: item, _max: Math.max(1, max), _price: price, _mode: mode, _selling: mode === 'sell', _n: 1, _tick: 0, _wearers: wearers || [], _who: 0, _choice: 0 });
        this.select(0);
        this.refresh();
    };
    Count.number = function () { return this._n; };
    Count.choosing = function () { return this._wearers.length > 0; };
    Count.canEquip = function () { return Rules.canEquipNow(this._n, this._wearers.length); };
    // the actor who puts on what is bought, or null (just buying)
    Count.wearer = function () { return this._choice === 1 && this.canEquip() ? this._wearers[this._who] : null; };
    Count.nextWearer = function () {
        if (this._wearers.length < 2) return false;
        this._who = (this._who + 1) % this._wearers.length;
        this.refresh();
        return true;
    };
    Count.total = function () { return this._n * this._price; };
    Count.refresh = function () {
        const c = this.contents, cw = this.contentsWidth(), item = this._item;
        c.clear();
        if (!item) return;
        c.fontSize = 20;
        this.changeTextColor(Draw.color(this, 'accent'));
        this._long = Draw.fit(this, item.name, 0, 0, cw, this._tick, 'center');
        c.fontSize = 30;
        this.changeTextColor(Draw.color(this, this._n > 1 ? 'text' : 'textMuted'));
        this.drawText('◀', cw / 2 - 90, 40, 40, 'center');
        this.changeTextColor(Draw.color(this, this._n < this._max ? 'text' : 'textMuted'));
        this.drawText('▶', cw / 2 + 50, 40, 40, 'center');
        this.changeTextColor(Draw.color(this, 'text'));
        this.drawText(Draw.group(this._n), cw / 2 - 50, 40, 100, 'center');
        c.fontSize = 19;
        const total = this.total(), after = $gameParty.gold() + (this._selling ? total : -total);
        this.line(P.total, (this._selling ? '+' : '-') + money(total), this._selling ? 'positive' : 'negative', 92);
        this.line(this._selling ? P.after : P.left, money(after), 'text', 124);
        if (this.choosing()) this.drawChoices(164);
        this.resetFontSettings();
    };
    // «[Comprar]  Equipar a Lysma»: the one chosen lit, «Equipar» dim when more than one is being bought
    Count.drawChoices = function (y) {
        const cw = this.contentsWidth(), w = Math.floor((cw - 12) / 2), c = this.contents;
        const who = this._wearers[this._who], texts = [P.names.buy, P.equipTo.replace('%1', who ? who.name() : '')];
        texts.forEach((text, i) => {
            const x = i * (w + 12), on = this._choice === i, enabled = i === 0 || this.canEquip();
            if (on) {
                c.fillRect(x, y, w, 30, Draw.color(this, 'accent'));
                c.clearRect(x + 2, y + 2, w - 4, 26);
                c.fillRect(x + 2, y + 2, w - 4, 26, 'rgba(255,255,255,0.08)');
            }
            c.fontSize = 17;
            this.changePaintOpacity(enabled);
            this.changeTextColor(Draw.color(this, on ? 'accent' : 'text'));
            this.drawText(text, x + 4, y - 3, w - 8, 'center');
            this.changePaintOpacity(true);
        });
    };
    Count.line = function (label, value, tone, y) {
        const cw = this.contentsWidth();
        if (!label) return;
        this.changeTextColor(Draw.color(this, 'textMuted'));
        this.drawText(label, 8, y, cw / 2);
        this.changeTextColor(Draw.color(this, tone));
        this.drawText(value, cw / 2, y, cw / 2 - 8, 'right');
    };
    // left and right one by one, up and down ten by ten (as MV's); for a piece someone can wear, up and down choose between
    // buying and buying to wear it (the pieces are bought one by one)
    Count.processCursorMove = function () {
        if (!this.isOpenAndActive()) return;
        if (this.choosing() && (Input.isRepeated('up') || Input.isRepeated('down'))) {
            const to = this._choice ? 0 : 1;
            if (to === 1 && !this.canEquip()) return SoundManager.playBuzzer();
            this._choice = to;
            SoundManager.playCursor();
            return this.refresh();
        }
        const step = Input.isRepeated('right') ? 1 : Input.isRepeated('left') ? -1 : Input.isRepeated('up') ? 10 : Input.isRepeated('down') ? -10 : 0;
        if (!step) return;
        const n = Rules.quantity(this._n, step, this._max);
        if (n === this._n) return;
        this._n = n;
        if (!this.canEquip()) this._choice = 0;
        SoundManager.playCursor();
        this.refresh();
    };
    Count.update = function () {
        Window_Selectable.prototype.update.call(this);
        if (this._long && this.active) { this._tick++; this.refresh(); }
    };

    // ---- the seller (0.4.0): its face (img/faces) or its bust (img/busts/bust_<nombre>.png, the menus'), and what it says
    // (shops.json; an empty line leaves the last one said). Two lines of text at most; longer, one line that slides.
    const Seller = make('Window_PerploShopSeller', Window_Base);
    const PIC = 72, GAP = 12;
    // a bust that is not there is not asked for: a missing image would stop MV
    const bustThere = name => {
        if (!name) return false;
        if (typeof Utils === 'undefined' || !Utils.isNwjs()) return true;
        try { const path = require('path'); return require('fs').existsSync(path.join(path.dirname(process.mainModule.filename), 'img', 'busts', 'bust_' + name + '.png')); } catch (e) { return false; }
    };
    Seller.initialize = function (r, seller) {
        Window_Base.prototype.initialize.call(this, r.x, r.y, r.w, r.h);
        this._seller = seller;
        this._text = '';
        this._tick = 0;
        this._pic = bustThere(seller.bust) ? { bmp: ImageManager.loadBitmap('img/busts/', 'bust_' + seller.bust), bust: true } : seller.face ? { bmp: ImageManager.loadFace(seller.face), bust: false } : null;
        if (this._pic) this._pic.bmp.addLoadListener(() => this.refresh());
        this.refresh();
    };
    Seller.say = function (text) {
        if (!text || text === this._text) return;
        this._text = text;
        this._tick = 0;
        this.refresh();
    };
    Seller.text = function () { return this._text; };
    Seller.pic = function () { return Math.min(PIC, this.contentsHeight()); }; // a face as tall as the box lets it (72 at most)
    Seller.textX = function () { return this._pic ? this.pic() + GAP : 0; };
    // the words in lines that fit; null when they need more than two
    Seller.lines = function () {
        const w = this.contentsWidth() - this.textX(), out = [];
        String(this._text).split(/\s+/).filter(Boolean).forEach(word => {
            const last = out.length ? out[out.length - 1] + ' ' + word : null;
            if (last !== null && this.textWidth(last) <= w) out[out.length - 1] = last; else out.push(word);
        });
        return out.length <= 2 && out.every(l => this.textWidth(l) <= w) ? out : null;
    };
    Seller.refresh = function () {
        const c = this.contents;
        c.clear();
        const p = this._pic;
        if (p && p.bmp.isReady() && p.bmp.width) {
            if (p.bust) { const s = Math.min(p.bmp.width, p.bmp.height); c.blt(p.bmp, Math.floor((p.bmp.width - s) / 2), 0, s, s, 0, 0, this.pic(), this.pic()); } // (its head: the top square)
            else { const i = this._seller.faceIndex, fw = Window_Base._faceWidth, fh = Window_Base._faceHeight; c.blt(p.bmp, (i % 4) * fw, Math.floor(i / 4) * fh, fw, fh, 0, 0, this.pic(), this.pic()); }
        }
        this.drawWords();
    };
    Seller.drawWords = function () {
        const c = this.contents, x = this.textX(), w = this.contentsWidth() - x;
        c.fontSize = 18;
        this.changeTextColor(Draw.color(this, 'text'));
        c.clearRect(x, 0, w, this.contentsHeight());
        const lines = this.lines();
        this._long = !lines;
        const H = this.contentsHeight();
        if (lines) lines.forEach((l, i) => this.drawText(l, x, Math.floor((H - lines.length * 32 - 4) / 2) + i * 32, w));
        else Draw.fit(this, this._text, x, Math.floor((H - 36) / 2), w, this._tick);
        this.resetFontSettings();
    };
    Seller.update = function () {
        Window_Base.prototype.update.call(this);
        if (this._long) { this._tick++; this.drawWords(); }
    };

    // ---- the keys at the bottom: what each one does now
    const Keys = make('Window_PerploShopKeys', Window_Base);
    Keys.initialize = function (r) { Window_Base.prototype.initialize.call(this, r.x, r.y, r.w, r.h); this._mode = ''; this._lh = 0; };
    Keys.lineHeight = function () { return this._lh || Window_Base.prototype.lineHeight.call(this); };
    // on one line, to the right; when they do not fit (a narrow template, 0.5.0), smaller and in as many lines as it takes
    Keys.setMode = function (mode, list) {
        const key = mode + JSON.stringify(list), c = this.contents, cw = this.contentsWidth();
        if (this._mode === key) return;
        this._mode = key;
        this._lh = 0;
        c.clear();
        c.fontSize = 17;
        const w = Draw.keys(this, list, 0, 0);
        c.clear();
        if (w <= cw) { Draw.keys(this, list, cw - w, 0); return this.resetFontSettings(); }
        c.fontSize = 15;
        this._lh = 26;
        const widths = list.map(e => { const n = Draw.keys(this, [e], 0, 0); c.clear(); return n; }), lines = [[]];
        let used = 0;
        list.forEach((e, i) => {
            const gap = lines[lines.length - 1].length ? 22 : 0;
            if (used + gap + widths[i] > cw && lines[lines.length - 1].length) { lines.push([]); used = 0; }
            lines[lines.length - 1].push(e);
            used += (lines[lines.length - 1].length > 1 ? 22 : 0) + widths[i];
        });
        lines.forEach((line, n) => { const lw = Draw.keys(this, line, 0, -999); Draw.keys(this, line, cw - lw, n * this._lh); });
        this.resetFontSettings();
    };
    return { slotFor, tagsOf, sellPrice, canSell, roomFor, asGrid };
});

// ---- boot.js
// PERPLO_SHOP_CORE needs PERPLO_CORE (its module registry and PERPLO.provide), which goes before it, and takes the place of
// YEP_ShopMenuCore (it cannot live beside it: both would make the same screen).
(function () {
    'use strict';
    if (typeof Game_Map === 'undefined') return;
    if (!window.PERPLO || !PERPLO.Core) throw new Error('PERPLO_SHOP_CORE: falta PERPLO_CORE (va antes en el Gestor de plugins).');
    if (Imported.YEP_ShopMenuCore) throw new Error('PERPLO_SHOP_CORE sustituye a YEP_ShopMenuCore: apágalo.');
    ['shop/params', 'shop/rules', 'shop/prices', 'shop/shops', 'shop/layout', 'shop/data', 'shop/draw', 'shop/windows', 'shop/scene', 'shop/preview'].forEach(PERPLO.Core.require);
    // The look of the menus, once every plugin has loaded (PERPLO_MENU_CORE goes after this one in the list).
    const loaded = DataManager.isDatabaseLoaded;
    let dressed = false;
    DataManager.isDatabaseLoaded = function () {
        if (!loaded.call(this)) return false;
        if (!dressed) {
            dressed = true;
            const M = PERPLO.MenuDraw;
            if (M && M.styleScene) M.styleScene(Scene_Shop);
        }
        return true;
    };
    // for PERPLO F7 (section «Tiendas»): the shop as the game shows it, with the data being edited
    PERPLO.Shop = { VERSION: '0.7.0', preview: PERPLO.Core.require('shop/preview'), supports: cap => PERPLO.has(cap) };
    Imported.PERPLO_SHOP_CORE = '0.7.0';
    PERPLO.provide('PERPLO_SHOP_CORE', '0.7.0', 1, ['shop.scene', 'shop.prices', 'shop.buyback', 'shop.data', 'shop.templates', 'shop.preview']);
})();
