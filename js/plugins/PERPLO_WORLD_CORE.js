//=============================================================================
// PERPLO_WORLD_CORE.js — PERPLO WorldControl
//=============================================================================

/*:
 * @plugindesc v0.9.1 - PERPLO WorldControl: el reloj del mundo, el día
 * y la noche, los perfiles de cada mapa y las luces. Necesita PERPLO_CORE.
 * @author PERPLO™
 *
 * @help
 * PERPLO WorldControl es el núcleo del estado del mundo: la hora y sus
 * reglas, el día y la noche, los perfiles de cada mapa y las luces (WebGL).
 * El clima vendrá después, sobre este mismo núcleo.
 *
 * Perfil de un mapa (nota del mapa):  <worldProfile: cueva_oscura>
 * Luz de un evento (Comentario en la página):  PERPLO Luz: antorcha
 *   o con cambios:  PERPLO Luz: farol_calle radio=160 color=#ffaa44
 *   (también intensidad=0.8; en un cono, angulo=0 y apertura=60: sin
 *   angulo, la linterna mira hacia donde mira su evento)
 *   Más claves (0.9.0): forma=punto|cono|zona, ancho=96 alto=48 (zona),
 *   brillo=0.3 (se suma encima, también de día), nucleo=0.2 y
 *   suavidad=0.6 (el degradado), achatado=0.5 (una elipse),
 *   parpadeo=7/0.15, pulso=1.5/0.2, vaiven=2/6 (velocidad/cuánto);
 *   «no» quita el de la plantilla: parpadeo=no
 * Luces fijas del mapa (nota):  <worldLights: [{"x": 480, "y": 240}]>
 * Todo eso se ve y se ajusta en vivo en PERPLO F7, sección «Mundo».
 * La luz del jugador y el brillo mínimo de la noche: world.json
 *   ("playerLight", "ambient": {"minBrightness": 0.2}).
 * Un perfil puede tener su propio brillo mínimo, lo oscuro que llega a ser
 *   ese sitio (una cueva más oscura que las noches): en world.json,
 *   "profiles": {"cueva_oscura": {"type": "fixed", "color": "#5a6078",
 *   "intensity": 0.25, "minBrightness": 0.05}}. Sin él, el del mundo.
 *
 * Va DESPUÉS de PERPLO_CORE (obligatorio; 1.10.0 o más para el F1) y ANTES
 * de SAOR DOMINA. En la prueba de juego, el F1 de DOMINA muestra la hora,
 * el perfil y las luces. Con PERPLO_MENU_CORE, Opciones > Vídeo tiene
 * «Luz del mundo»: Noches (más claras) y Calidad de las luces (Baja).
 * SAOR DOMINA, PERPLO_MENU_CORE, PERPLO_CRT y PERPLO F7 no hacen falta.
 *
 * ---- Los datos ----
 * data/perplo/world.json (lo escribe PERPLO F7; sin él, los valores por
 * defecto: el día 1 empieza a las 08:00 y un día dura 24 minutos reales).
 *   clock.mode           "game" (reloj del juego) o "system" (la hora de la
 *                        computadora)
 *   clock.startDay, clock.startTime   cuándo empieza una partida nueva
 *   clock.minutesPerSecond   minutos de juego por segundo real (1)
 *   clock.speed          multiplicador (1)
 *   clock.pause          cuándo se para solo: menu, message, event, blur
 *                        (ventana sin foco), transfer (cambio de mapa)
 *   rules                reglas por horario:
 *     {"id": "faroles", "from": "20:00", "to": "06:00", "switch": 5}
 *        el interruptor 5 encendido de 20:00 a 06:00 (la regla es su dueña)
 *     {"id": "tienda", "at": "22:00", "actions": [{"switch": 7, "value": false}]}
 *     {"id": "ronda", "every": 30, "actions": [{"commonEvent": 3}]}
 *     acciones: switch+value, variable+set, variable+add, commonEvent, emit
 *     "catchUp": true   también se cumple si un salto la pasa (una vez)
 *     "repeat": "once"  una sola vez en toda la partida
 *
 * ---- Comandos de plugin ----
 *   PERPLO WORLD TIME SET 18 30        la próxima vez que sean las 18:30
 *   PERPLO WORLD TIME SET 6 0 3        el día 3 a las 06:00
 *   PERPLO WORLD TIME ADD 90           90 minutos después
 *   PERPLO WORLD TIME SPEED 10         diez veces más rápido (0 lo para)
 *   PERPLO WORLD TIME PAUSE motivo     lo para mientras dure ese motivo…
 *   PERPLO WORLD TIME RESUME motivo    …hasta quitarlo
 *   PERPLO WORLD TIME MODE game        reloj del juego (o system)
 *   PERPLO WORLD PROFILE cueva_oscura  ese perfil hasta PROFILE CLEAR
 * SET y ADD son saltos: no se cumple lo que quedó en medio, salvo catchUp.
 *
 * ---- Para otros plugins ----
 *   PERPLO.World.time.now()  →  {day, hour, minute, time: "18:30", ...}
 *   PERPLO.World.time.setTime(h, m [, día]), addMinutes(n), setSpeed(x),
 *     pause(motivo), resume(motivo), setMode("game"|"system")
 *   PERPLO.World.events.on("time:hour", fn)   también time:minute,
 *     time:dayChanged, time:jumped, time:started, time:loaded, world:rule
 *   PERPLO.World.supports("world.time.systemClock")
 *   PERPLO.World.registry.provide("mi plugin", out => out.push({x, y,
 *     radius, color, intensity, glow}))  luces que se mueven (cada
 *     fotograma, en píxeles del mapa); registry.flash(luz, ms) un destello
 * Más en docs/ de PERPLO-WORLDCONTROL.
 */

// ---- needs.js
// PERPLO_WORLD_CORE needs PERPLO_CORE (its module registry, events, diagnostics), which goes before it in the Plugin Manager:
// without it, a clear message instead of «PERPLO is not defined».
if (typeof window !== 'undefined' && typeof Game_Map !== 'undefined' && !(window.PERPLO && PERPLO.Core && PERPLO.Events)) {
    throw new Error('PERPLO_WORLD_CORE: falta PERPLO_CORE (tiene que estar encendido y antes en el Gestor de plugins).');
}

// ---- core/clock.js
// The world's clock as numbers (no MV here, so every rule is tested; PERPLO F7 uses the same). The time is one number: the minutes
// of game since day 1 at 00:00 («total», with decimals). Everything else is read from it: the day, the hour, the minute.
//   Game clock: real time (performance.now) turned into game minutes, never more than MAX_STEP_MS per frame (a lost focus or a long
//   pause does not jump hours; a short drop of frames does not slow the clock). System clock: the computer's date and hour.
//   A step longer than `jumpDays` days (or backwards) is a jump: only its end counts (see core/rules).
PERPLO.Core.define('wc/clock', [], function () {
    const DAY = 1440, MAX_STEP_MS = 250;

    // '18:30' → 1110 (minute of the day); anything else → null
    function parseTime(text) {
        const m = /^\s*(\d{1,2}):(\d{2})\s*$/.exec(String(text === undefined || text === null ? '' : text));
        if (!m) return null;
        const h = Number(m[1]), min = Number(m[2]);
        return h < 24 && min < 60 ? h * 60 + min : null;
    }
    const pad = n => String(n).padStart(2, '0');
    const format = minuteOfDay => { const m = Math.floor(((minuteOfDay % DAY) + DAY) % DAY); return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };

    // what a total says: day (from 1), hour, minute, minute of the day (whole), and the total itself
    function split(total) {
        const t = Math.max(0, Number(total) || 0), whole = Math.floor(t);
        const minuteOfDay = whole % DAY;
        return { total: t, day: Math.floor(whole / DAY) + 1, minuteOfDay, hour: Math.floor(minuteOfDay / 60), minute: minuteOfDay % 60 };
    }
    const totalOf = (day, minuteOfDay) => (Math.max(1, day | 0) - 1) * DAY + minuteOfDay;

    // game minutes that pass in `ms` real milliseconds: `rate` game minutes per real second, times the speed
    const gameStep = (ms, rate, speed) => (Math.min(Math.max(0, ms), MAX_STEP_MS) / 1000) * rate * speed;

    // The system clock as a total: whole days since 1 Jan 2000 (local) plus the hour, plus the developer's offset in minutes.
    function systemTotal(date, offset) {
        const d = date instanceof Date ? date : new Date(date);
        const days = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(2000, 0, 1)) / 86400000);
        return Math.max(0, days * DAY + d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60 + (Number(offset) || 0));
    }

    // a step that is not the clock running: backwards, or longer than `jumpDays` days
    const isJump = (from, to, jumpDays) => to < from || to - from > DAY * Math.max(0, Number(jumpDays) || 0);

    // The time asked for by «set the time to HH:MM»: the next time it is that hour (later today, or tomorrow), unless a day is given.
    function nextAt(total, minuteOfDay, day) {
        if (day) return totalOf(day, minuteOfDay);
        const now = split(total), today = totalOf(now.day, minuteOfDay);
        return today > total ? today : today + DAY;
    }

    return { DAY, MAX_STEP_MS, parseTime, format, split, totalOf, gameStep, systemTotal, isJump, nextAt };
});

// ---- core/lights.js
// Reusable pure light model (no MV here, shared with tests, game renderer, and PERPLO F7).
// Represents dynamic and static light sources: omnidirectional points, directional cones (flashlights/lanterns),
// and rectangular zone lights. Supports deterministic flicker and pulse animations without Math.random.
// 0.9.0 (05-12-2026), each light shaped by hand (all optional: a light without them looks as before):
//   core (0..0.9): the part of the radius at full strength; softness (0..1): how its edge falls, 0 hard, 1 very soft. Both in steps
//     of 0.1 (falloffStops: the gradient the game draws and PERPLO F7 shows, the same numbers).
//   squash (0.2..1): a round light flattened (an ellipse, a light on the floor); a «rect» is a real zone (width × height) now.
//   sway {rate, amount (px)}: the light's centre wanders (a flame in the wind), as ox, oy of each frame's record.
//   false in flicker, pulse or sway: none, even if its template has one.
PERPLO.Core.define('wc/lights', ['wc/phases'], function (Phases) {
    const clamp = (v, min, max) => Math.min(Math.max(Number(v) || 0, min), max);

    const LIGHT_TEMPLATES = {
        farol_calle: {
            type: 'point',
            radius: 160,
            color: '#ffcc66',
            intensity: 0.95
        },
        antorcha: {
            type: 'point',
            radius: 130,
            color: '#ffa033',
            intensity: 0.90,
            flicker: { rate: 7, strength: 0.15 }
        },
        fogata: {
            type: 'point',
            radius: 200,
            color: '#ff6611',
            intensity: 1.00,
            flicker: { rate: 5, strength: 0.25 }
        },
        magia_azul: {
            type: 'point',
            radius: 140,
            color: '#4499ff',
            intensity: 0.85,
            pulse: { rate: 1.5, strength: 0.20 }
        },
        linterna: { // (no angle: on an event or the player it points where they look)
            type: 'cone',
            radius: 220,
            color: '#ffffff',
            intensity: 1.00,
            span: 60
        }
    };

    // ---- Macros (0.7.0, 13-11-2026): the developer's own templates, made in PERPLO F7 (Mundo → Luces → Macros) and kept in
    // world.json «macros»: { <clave>: { name, base, type, radius, color, intensity, glow, span, angle, flicker, pulse } }. A macro is
    // used as a template is («PERPLO Luz: fogata_sala», or a note light's «template»): what it does not say comes from its «base» (a
    // built-in template), and an event's own values still go over it. Changing a macro changes every light that uses it. A key is a
    // single word (letters, digits, _), never a built-in template's.
    const MACRO_KEY = /^[a-z0-9_]{1,40}$/;
    const MACRO_FIELDS = ['type', 'radius', 'color', 'intensity', 'glow', 'span', 'angle', 'flicker', 'pulse', 'core', 'softness', 'squash', 'sway', 'width', 'height'];
    const EFFECTS = ['flicker', 'pulse', 'sway']; // (false: none, even if the template has one)
    // what this plugin knows how to draw (PERPLO F7 offers only what the installed plugin has)
    const FEATURES = ['falloff', 'rect', 'squash', 'sway', 'effects-off', 'comment-v2'];

    // ---- The gradient of a light: [position 0..1 of the radius, strength 0..1] stops. Without core and softness, the one the game
    // always drew (so the maps look the same). Both are rounded to tenths: one texture per kind and pair, made once.
    const LEGACY_STOPS = [[0, 1], [0.3, 0.85], [0.7, 0.3], [1, 0]];
    const tenth = v => Math.round(v * 10) / 10;
    const hasFalloff = l => !!l && ((l.core !== undefined && l.core !== null) || (l.softness !== undefined && l.softness !== null));
    function falloff(l) {
        if (!hasFalloff(l)) return null;
        return { core: tenth(clamp(l.core !== undefined && l.core !== null ? l.core : 0, 0, 0.9)), softness: tenth(clamp(l.softness !== undefined && l.softness !== null ? l.softness : 0.5, 0, 1)) };
    }
    // strength at t (0 the centre, 1 the edge) of a core and a softness
    function strengthAt(t, core, softness) {
        if (t <= core) return 1;
        if (t >= 1) return 0;
        const u = (t - core) / (1 - core), e = 0.35 + softness * 2.65; // (0.35: stays bright and drops at the edge; 3: fades early)
        return Math.pow(1 - u, e);
    }
    function falloffStops(l) {
        const f = falloff(l);
        if (!f) return LEGACY_STOPS.map(s => s.slice());
        const out = [[0, 1]], N = 12;
        if (f.core > 0) out.push([f.core, 1]);
        for (let i = 1; i <= N; i++) { const t = f.core + (1 - f.core) * i / N; out.push([Math.round(t * 1000) / 1000, Math.round(strengthAt(t, f.core, f.softness) * 1000) / 1000]); }
        return out;
    }
    // the strength at t of a light's gradient (the stops joined by straight lines, as a canvas gradient does)
    function strengthOf(stops, t) {
        if (t <= stops[0][0]) return stops[0][1];
        for (let i = 1; i < stops.length; i++) {
            const a = stops[i - 1], b = stops[i];
            if (t <= b[0]) return b[0] === a[0] ? b[1] : a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]);
        }
        return stops[stops.length - 1][1];
    }
    // The picture of a light (white: the game tints it): what the game puts on the graphics card and PERPLO F7 draws, from the same
    // numbers. key: textureKey(). Without a gradient of its own, a round light and a cone are the ones the game always drew.
    const CONE_LEGACY = [[0, 1], [0.5, 0.7], [1, 0]];
    function paintTexture(ctx, size, key) {
        const parts = String(key).split('|'), kind = parts[0], half = size / 2;
        const stops = parts.length < 3 ? (kind === 'cone' ? CONE_LEGACY : LEGACY_STOPS) : falloffStops({ core: Number(parts[1]), softness: Number(parts[2]) });
        ctx.clearRect(0, 0, size, size);
        if (kind === 'rect') { // (a zone: the gradient across and down, multiplied; full in the middle)
            const img = ctx.createImageData(size, size), d = img.data, row = new Array(size);
            for (let i = 0; i < size; i++) row[i] = strengthOf(stops, Math.abs(i + 0.5 - half) / half);
            for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
                const k = (y * size + x) * 4;
                d[k] = d[k + 1] = d[k + 2] = 255;
                d[k + 3] = Math.round(255 * row[x] * row[y]);
            }
            ctx.putImageData(img, 0, 0);
            return;
        }
        const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
        stops.forEach(st => grad.addColorStop(st[0], 'rgba(255, 255, 255, ' + st[1] + ')'));
        ctx.fillStyle = grad;
        if (kind === 'cone') { // (opens 60°, to the right: the game turns and stretches it)
            ctx.beginPath();
            ctx.moveTo(half, half);
            ctx.arc(half, half, half, -Math.PI / 6, Math.PI / 6);
            ctx.closePath();
            ctx.fill();
        } else ctx.fillRect(0, 0, size, size);
    }
    // how far a light reaches from its centre (for what is in view): a zone's corners, a swaying light's wander
    const extent = l => (l.type === 'rect' ? Math.hypot(Number(l.width) || 0, Number(l.height) || 0) / 2 : (Number(l.radius) || 100)) + (l.sway ? Number(l.sway.amount) || 0 : 0);

    // the key of a light's texture: its kind and gradient ('point', 'cone|0.2|0.5', 'rect|…'); a rect always has a gradient
    function textureKey(l) {
        const kind = l.type === 'cone' ? 'cone' : l.type === 'rect' ? 'rect' : 'point';
        const f = falloff(l) || (kind === 'rect' ? { core: 0.5, softness: 0.5 } : null);
        return f ? kind + '|' + f.core + '|' + f.softness : kind;
    }
    let macros = {};
    // what a macro is, whole (its base under it); null if it is not one
    function resolveMacro(m) {
        if (!m || typeof m !== 'object') return null;
        const out = Object.assign({}, (m.base && LIGHT_TEMPLATES[m.base]) || {});
        MACRO_FIELDS.forEach(k => {
            if (m[k] === false) delete out[k]; // «flicker»: false — none, even if its base has one
            else if (m[k] !== undefined && m[k] !== null && m[k] !== '') out[k] = m[k];
        });
        return out;
    }
    function setMacros(map) {
        macros = {};
        Object.keys(map && typeof map === 'object' ? map : {}).forEach(k => {
            if (!MACRO_KEY.test(k) || LIGHT_TEMPLATES[k]) return;
            const r = resolveMacro(map[k]);
            if (r) macros[k] = r;
        });
    }
    // a built-in template or a macro, by its key (null: neither)
    const templateOf = key => (key && (LIGHT_TEMPLATES[key] || macros[key])) || null;
    // a macro as written, made whole and checked: { macro (only valid values, the name trimmed), errors }
    function checkMacro(key, m) {
        const errors = [];
        if (!MACRO_KEY.test(String(key))) errors.push('la clave es una sola palabra en minúsculas (letras, números y _): ' + JSON.stringify(key));
        if (LIGHT_TEMPLATES[key]) errors.push('«' + key + '» ya es una plantilla de serie');
        if (!m || typeof m !== 'object') return { macro: null, errors: errors.concat('no es un objeto') };
        if (m.base !== undefined && !LIGHT_TEMPLATES[m.base]) errors.push('«base» es una plantilla de serie (' + Object.keys(LIGHT_TEMPLATES).join(', ') + '): ' + JSON.stringify(m.base));
        const own = { id: 'macro' };
        MACRO_FIELDS.forEach(k => { if (m[k] !== undefined && m[k] !== false) own[k] = m[k]; });
        errors.push(...check(own));
        const macro = { name: String(m.name || key).trim().slice(0, 60) };
        if (LIGHT_TEMPLATES[m.base]) macro.base = m.base;
        MACRO_FIELDS.forEach(k => {
            if (m[k] === false && (EFFECTS.includes(k) || k === 'glow')) macro[k] = false;
            else if (m[k] !== undefined && m[k] !== false && !check(Object.assign({ id: 'macro' }, { [k]: m[k] })).length) macro[k] = m[k];
        });
        return { macro, errors };
    }

    // Validates a light object. Returns array of error messages (empty if valid).
    function check(light) {
        const errs = [];
        if (!light || typeof light !== 'object') return ['no es un objeto'];
        if (typeof light.id !== 'string' || !light.id.trim()) errs.push('no tiene id');
        const types = ['point', 'cone', 'rect'];
        if (light.type !== undefined && !types.includes(light.type)) {
            errs.push('«type» debe ser uno de: ' + types.join(', '));
        }
        if (light.x !== undefined && !Number.isFinite(Number(light.x))) errs.push('«x» debe ser un número');
        if (light.y !== undefined && !Number.isFinite(Number(light.y))) errs.push('«y» debe ser un número');
        if (light.radius !== undefined) {
            const r = Number(light.radius);
            if (!Number.isFinite(r) || r <= 0) errs.push('«radius» debe ser un número mayor a 0');
        }
        if (light.color !== undefined && !/^#[0-9a-fA-F]{3,6}$/.test(String(light.color).trim())) {
            errs.push('color no válido (debe ser hex #rrggbb o #rgb): ' + JSON.stringify(light.color));
        }
        if (light.intensity !== undefined) {
            const i = Number(light.intensity);
            if (!Number.isFinite(i) || i < 0 || i > 1) errs.push('«intensity» debe ser un número entre 0 y 1');
        }
        if (light.glow !== undefined) {
            const gl = Number(light.glow);
            if (!Number.isFinite(gl) || gl < 0 || gl > 1) errs.push('«glow» debe ser un número entre 0 y 1');
        }
        if (light.flicker && typeof light.flicker === 'object') {
            if (light.flicker.rate !== undefined && !(Number(light.flicker.rate) > 0)) {
                errs.push('flicker.rate debe ser mayor a 0');
            }
            if (light.flicker.strength !== undefined) {
                const s = Number(light.flicker.strength);
                if (!Number.isFinite(s) || s < 0 || s > 1) errs.push('flicker.strength debe estar entre 0 y 1');
            }
        }
        if (light.pulse && typeof light.pulse === 'object') {
            if (light.pulse.rate !== undefined && !(Number(light.pulse.rate) > 0)) errs.push('pulse.rate debe ser mayor a 0');
            if (light.pulse.strength !== undefined) { const s = Number(light.pulse.strength); if (!Number.isFinite(s) || s < 0 || s > 1) errs.push('pulse.strength debe estar entre 0 y 1'); }
        }
        const range = (k, min, max) => {
            if (light[k] === undefined || light[k] === null) return;
            const v = Number(light[k]);
            if (!Number.isFinite(v) || v < min || v > max) errs.push('«' + k + '» debe estar entre ' + min + ' y ' + max);
        };
        range('core', 0, 0.9);
        range('softness', 0, 1);
        range('squash', 0.2, 1);
        ['width', 'height'].forEach(k => { if (light[k] !== undefined && !(Number(light[k]) > 0)) errs.push('«' + k + '» debe ser un número mayor a 0'); });
        if (light.sway && typeof light.sway === 'object') {
            if (light.sway.rate !== undefined && !(Number(light.sway.rate) > 0)) errs.push('sway.rate debe ser mayor a 0');
            if (light.sway.amount !== undefined) { const a = Number(light.sway.amount); if (!Number.isFinite(a) || a < 0 || a > 48) errs.push('sway.amount debe estar entre 0 y 48 (px)'); }
        }
        return errs;
    }

    // Normalizes light data with defaults or template values.
    function create(raw, templateKey) {
        const tpl = templateOf(templateKey) || {};
        const r = raw && typeof raw === 'object' ? raw : {};
        const id = String(r.id || ('light_' + Math.floor(Math.random() * 1e6))).trim();
        const type = r.type || tpl.type || 'point';
        const color = typeof r.color === 'string' ? r.color : (tpl.color || '#ffffff');
        const rgb = Phases.parseColor(color);

        const out = {
            id,
            type,
            x: Number.isFinite(Number(r.x)) ? Number(r.x) : 0,
            y: Number.isFinite(Number(r.y)) ? Number(r.y) : 0,
            radius: Number.isFinite(Number(r.radius)) ? Math.max(1, Number(r.radius)) : (tpl.radius || 150),
            color: Phases.formatColor(rgb[0], rgb[1], rgb[2]),
            intensity: clamp(r.intensity !== undefined ? r.intensity : (tpl.intensity !== undefined ? tpl.intensity : 1.0), 0, 1),
            rgb
        };

        if (type === 'cone') {
            // without an angle, a cone follows its event's (or the player's) direction; elsewhere it points down (90)
            const angle = r.angle !== undefined && r.angle !== null && r.angle !== '' ? Number(r.angle) : tpl.angle;
            if (Number.isFinite(angle)) out.angle = angle;
            out.span = Number.isFinite(Number(r.span)) ? Math.max(5, Math.min(360, Number(r.span))) : (tpl.span || 60);
        } else if (type === 'rect') {
            out.width = Number.isFinite(Number(r.width)) ? Math.max(1, Number(r.width)) : (tpl.width || out.radius * 2);
            out.height = Number.isFinite(Number(r.height)) ? Math.max(1, Number(r.height)) : (tpl.height || out.radius * 2);
        }

        // «glow»: the light also shines over the picture (added on top, seen by day too), 0..1; only when asked for
        const glow = clamp(r.glow !== undefined ? r.glow : tpl.glow, 0, 1);
        if (glow > 0) out.glow = glow;

        // (a light's own false: none, even if its template has one)
        const own = k => (r[k] === false ? null : r[k] || tpl[k]);
        const given = k => (r[k] !== undefined && r[k] !== null && r[k] !== '' ? r[k] : tpl[k]); // (the light's own, else its template's)
        if (given('core') !== undefined && given('core') !== null) out.core = clamp(given('core'), 0, 0.9);
        if (given('softness') !== undefined && given('softness') !== null) out.softness = clamp(given('softness'), 0, 1);
        if (type === 'point' && given('squash') !== undefined && given('squash') !== null && Number(given('squash')) < 1) out.squash = clamp(given('squash'), 0.2, 1);
        const sway = own('sway');
        if (sway && typeof sway === 'object') {
            out.sway = { rate: Math.max(0.1, Number(sway.rate) || 1), amount: clamp(sway.amount !== undefined ? sway.amount : 4, 0, 48) };
        }

        const flicker = own('flicker');
        if (flicker && typeof flicker === 'object') {
            out.flicker = {
                rate: Math.max(0.1, Number(flicker.rate) || 5),
                strength: clamp(flicker.strength !== undefined ? flicker.strength : 0.2, 0, 1)
            };
        }

        const pulse = own('pulse');
        if (pulse && typeof pulse === 'object') {
            out.pulse = {
                rate: Math.max(0.1, Number(pulse.rate) || 2),
                strength: clamp(pulse.strength !== undefined ? pulse.strength : 0.2, 0, 1)
            };
        }

        return out;
    }

    // Deterministically animates flicker and pulse without Math.random (continuous harmonic noise).
    // animate() gives a new object; animateInto() writes the same values into one that is reused (the renderer's path: nothing is
    // made per light per frame). kIntensity / kRadius: a flash fading out (its strength and size before flicker and pulse).
    const animate = (light, timeSeconds) => animateInto({}, light, timeSeconds, 1, 1);
    function animateInto(out, light, timeSeconds, kIntensity, kRadius) {
        let intensity = light.intensity * kIntensity;
        let radius = light.radius * kRadius;

        if (light.flicker) {
            const rate = light.flicker.rate;
            const str = light.flicker.strength;
            // Harmonic wave sum approximating organic flame flicker
            const noise = 0.50 * Math.sin(timeSeconds * rate * 6.283)
                        + 0.30 * Math.sin(timeSeconds * rate * 9.871)
                        + 0.20 * Math.cos(timeSeconds * rate * 14.137);
            intensity = clamp(intensity * (1.0 - str * (0.5 - 0.5 * noise)), 0, 1);
            radius = Math.max(1, radius * (1.0 + (str * 0.15) * noise));
        }

        if (light.pulse) {
            const rate = light.pulse.rate;
            const str = light.pulse.strength;
            const wave = 0.5 + 0.5 * Math.sin(timeSeconds * rate * 6.283);
            intensity = clamp(intensity * (1.0 - str * (1.0 - wave)), 0, 1);
        }

        out.id = light.id;
        out.type = light.type;
        out.x = light.x;
        out.y = light.y;
        out.radius = Math.round(radius * 10) / 10;
        out.intensity = Math.round(intensity * 1000) / 1000;
        out.color = light.color;
        out.rgb = light.rgb;
        out.angle = light.angle;
        out.span = light.span;
        out.width = light.width;
        out.height = light.height;
        out.glow = light.glow;
        out.core = light.core;
        out.softness = light.softness;
        out.squash = light.squash;
        // the sway: where the centre is this frame, apart from x and y (a light on a character is put on it after this)
        if (light.sway) {
            const t = timeSeconds * light.sway.rate * 6.283, a = light.sway.amount;
            out.ox = Math.round(a * (0.6 * Math.sin(t) + 0.4 * Math.sin(t * 2.31 + 1.7)) * 10) / 10;
            out.oy = Math.round(a * (0.6 * Math.cos(t * 0.83 + 0.4) + 0.4 * Math.sin(t * 1.77)) * 10) / 10;
        } else { out.ox = 0; out.oy = 0; }
        return out;
    }

    // An event's light is one comment line on its page: «PERPLO Luz: <plantilla> radio=140 color=#ffbb55 intensidad=0.8
    // angulo=90 apertura=60» (only what differs from the template). Read and written here, for the game and for PERPLO F7.
    // 0.9.0: forma=punto|cono|zona ancho= alto= brillo= nucleo= suavidad= achatado= parpadeo=7/0.15 pulso=1.5/0.2 vaiven=1/4
    // (rapidez/fuerza; vaiven: rapidez/píxeles), «no» for none even if the template has one. Always in this order: a light that
    // does not change writes the same line. (A plugin before 0.9.0 reads the first five and skips the rest.)
    const COMMENT_KEYS = { radius: 'radio', color: 'color', intensity: 'intensidad', angle: 'angulo', span: 'apertura',
        type: 'forma', width: 'ancho', height: 'alto', glow: 'brillo', core: 'nucleo', softness: 'suavidad', squash: 'achatado',
        flicker: 'parpadeo', pulse: 'pulso', sway: 'vaiven' };
    const COMMENT_ALIASES = { radio: 'radius', radius: 'radius', color: 'color', intensidad: 'intensity', intensity: 'intensity', angulo: 'angle', angle: 'angle', apertura: 'span', span: 'span' };
    Object.keys(COMMENT_KEYS).forEach(k => { COMMENT_ALIASES[COMMENT_KEYS[k]] = k; COMMENT_ALIASES[k.toLowerCase()] = k; });
    const SHAPES = { punto: 'point', cono: 'cone', zona: 'rect', point: 'point', cone: 'cone', rect: 'rect' };
    const SHAPE_WORD = { point: 'punto', cone: 'cono', rect: 'zona' };
    const PAIRS = { flicker: ['rate', 'strength'], pulse: ['rate', 'strength'], sway: ['rate', 'amount'] };
    const num3 = v => String(Math.round(Number(v) * 1000) / 1000);
    function readValue(key, text) {
        if (key === 'color') return text;
        if (key === 'type') return SHAPES[text.toLowerCase()];
        if (PAIRS[key]) {
            if (/^no$/i.test(text)) return false;
            const [a, b] = text.split('/').map(Number);
            if (!Number.isFinite(a)) return undefined;
            return { [PAIRS[key][0]]: a, [PAIRS[key][1]]: Number.isFinite(b) ? b : (key === 'sway' ? 4 : 0.2) };
        }
        const v = Number(text);
        return Number.isFinite(v) ? v : undefined;
    }
    function writeValue(key, v) {
        if (key === 'color') return String(v).trim();
        if (key === 'type') return SHAPE_WORD[v];
        if (PAIRS[key]) return v === false ? 'no' : (v && typeof v === 'object' ? num3(v[PAIRS[key][0]]) + '/' + num3(v[PAIRS[key][1]]) : undefined);
        return Number.isFinite(Number(v)) ? num3(v) : undefined;
    }
    // a comment's text → { template, overrides } (overrides: only the keys written), or null when it is not a light
    function parseCommentText(text) {
        if (typeof text !== 'string') return null;
        const m = /^\s*PERPLO\s+Luz:\s*([^\s]+)(.*)$/i.exec(text);
        if (!m) return null;
        const overrides = {}, re = /([a-zA-Z]+)=([^\s]+)/g;
        let p;
        while ((p = re.exec(m[2] || '')) !== null) {
            const key = COMMENT_ALIASES[p[1].toLowerCase()];
            if (!key) continue;
            const v = readValue(key, p[2]);
            if (v !== undefined) overrides[key] = v;
        }
        return { template: m[1].trim(), overrides };
    }
    // { template, overrides } → the comment's text (numbers to three decimals at most; keys in a fixed order)
    function toComment(template, overrides) {
        const o = overrides || {}, parts = ['PERPLO Luz: ' + String(template || 'farol_calle').trim()];
        Object.keys(COMMENT_KEYS).forEach(k => {
            if (o[k] === undefined || o[k] === null || o[k] === '') return;
            const v = writeValue(k, o[k]);
            if (v !== undefined) parts.push(COMMENT_KEYS[k] + '=' + v);
        });
        return parts.join(' ');
    }

    // The colour of a light (or of the ambient) under MV's screen tone: its gray (0..255) takes the colour towards the mean of its
    // channels, as MV's tone filter does to the map (a flashback in gray has no orange lamps). Gives the PIXI tint (0xRRGGBB).
    function toneTint(rgb, gray) {
        const a = clamp(gray, 0, 255) / 255, mean = (rgb[0] + rgb[1] + rgb[2]) / 3;
        const ch = c => Math.round(c + (mean - c) * a);
        return (ch(rgb[0]) << 16) | (ch(rgb[1]) << 8) | ch(rgb[2]);
    }

    // Spatial culling: checks if a light bounding box intersects the camera view rectangle. inView: the same from its numbers (a
    // light that goes with a character is asked where the character is, before anything is made for it).
    function inView(x, y, radius, viewX, viewY, viewWidth, viewHeight, margin) {
        const m = Number.isFinite(margin) ? margin : 64;
        const rad = radius || 100;
        return x + rad >= (viewX - m) &&
               x - rad <= (viewX + viewWidth + m) &&
               y + rad >= (viewY - m) &&
               y - rad <= (viewY + viewHeight + m);
    }
    const inViewport = (light, viewX, viewY, viewWidth, viewHeight, margin) => inView(light.x, light.y, extent(light), viewX, viewY, viewWidth, viewHeight, margin);

    // 2D Spatial Hash Grid for high light count maps (§15 of ARQUITECTURA.md)
    function createSpatialGrid(cellSize) {
        const CS = Number(cellSize) > 0 ? Number(cellSize) : 512;
        const cells = new Map(); // key -> Set<light>

        const key = (cx, cy) => cx + ',' + cy;

        function getCellBounds(light) {
            const rad = extent(light);
            return {
                minCX: Math.floor((light.x - rad) / CS),
                maxCX: Math.floor((light.x + rad) / CS),
                minCY: Math.floor((light.y - rad) / CS),
                maxCY: Math.floor((light.y + rad) / CS)
            };
        }

        function insert(light) {
            const b = getCellBounds(light);
            for (let cx = b.minCX; cx <= b.maxCX; cx++) {
                for (let cy = b.minCY; cy <= b.maxCY; cy++) {
                    const k = key(cx, cy);
                    if (!cells.has(k)) cells.set(k, new Set());
                    cells.get(k).add(light);
                }
            }
        }

        function remove(light) {
            const b = getCellBounds(light);
            for (let cx = b.minCX; cx <= b.maxCX; cx++) {
                for (let cy = b.minCY; cy <= b.maxCY; cy++) {
                    const k = key(cx, cy);
                    const bucket = cells.get(k);
                    if (bucket) {
                        bucket.delete(light);
                        if (bucket.size === 0) cells.delete(k);
                    }
                }
            }
        }

        function query(viewX, viewY, viewWidth, viewHeight, margin) {
            const m = Number.isFinite(margin) ? margin : 64;
            const minCX = Math.floor((viewX - m) / CS);
            const maxCX = Math.floor((viewX + viewWidth + m) / CS);
            const minCY = Math.floor((viewY - m) / CS);
            const maxCY = Math.floor((viewY + viewHeight + m) / CS);

            const candidates = new Set();
            for (let cx = minCX; cx <= maxCX; cx++) {
                for (let cy = minCY; cy <= maxCY; cy++) {
                    const bucket = cells.get(key(cx, cy));
                    if (bucket) {
                        for (const l of bucket) candidates.add(l);
                    }
                }
            }

            const out = [];
            for (const l of candidates) {
                if (inViewport(l, viewX, viewY, viewWidth, viewHeight, m)) {
                    out.push(l);
                }
            }
            return out;
        }

        function clear() {
            cells.clear();
        }

        return {
            cellSize: CS,
            insert,
            remove,
            query,
            clear,
            cellCount: () => cells.size
        };
    }

    return {
        LIGHT_TEMPLATES,
        FEATURES,
        MACRO_FIELDS,
        COMMENT_KEYS,
        LEGACY_STOPS,
        falloff,
        falloffStops,
        strengthAt,
        strengthOf,
        textureKey,
        paintTexture,
        extent,
        setMacros,
        macros: () => Object.assign({}, macros),
        templateOf,
        checkMacro,
        MACRO_KEY,
        check,
        create,
        animate,
        animateInto,
        parseCommentText,
        toComment,
        toneTint,
        inViewport,
        inView,
        createSpatialGrid
    };
});

// ---- core/phases.js
// The 24-hour day cycle and ambient lighting curve as numbers (no MV here, shared with PERPLO F7 and tests).
// Control points on the clock define the ambient color, intensity, and phase name throughout the day. «color» is the colour of the
// light (what white becomes: a warm sunset, a blue night), «intensity» its strength; the darkness drawn is color × intensity, never
// below the world's minimum brightness (world.json «ambient.minBrightness», so a night can always be played, §87).
// Between control points, ambient color and intensity interpolate smoothly and continuously, including the
// midnight crossing (24:00 → 00:00).
PERPLO.Core.define('wc/phases', ['wc/clock'], function (Clock) {
    const DAY = Clock.DAY; // 1440 minutes

    const DEFAULT_CURVE = [
        { at: '05:00', phase: 'madrugada', color: '#8a96d0', intensity: 0.50 },
        { at: '06:30', phase: 'amanecer', color: '#ffb890', intensity: 0.80 },
        { at: '08:00', phase: 'manana', color: '#fff4e0', intensity: 0.97 },
        { at: '12:00', phase: 'mediodia', color: '#ffffff', intensity: 1.00 },
        { at: '17:30', phase: 'tarde', color: '#ffecd2', intensity: 0.96 },
        { at: '19:30', phase: 'atardecer', color: '#ff9c6a', intensity: 0.82 },
        { at: '21:00', phase: 'noche', color: '#7d8cd8', intensity: 0.52 }
    ];

    const clamp = (v, min, max) => Math.min(Math.max(Number(v) || 0, min), max);

    // '#rrggbb' or '#rgb' -> [r, g, b] (0..255). Falls back to white on invalid string.
    function parseColor(str) {
        if (typeof str !== 'string') return [255, 255, 255];
        const s = str.trim();
        if (/^#[0-9a-fA-F]{6}$/.test(s)) {
            return [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
        }
        if (/^#[0-9a-fA-F]{3}$/.test(s)) {
            return [parseInt(s[1] + s[1], 16), parseInt(s[2] + s[2], 16), parseInt(s[3] + s[3], 16)];
        }
        return [255, 255, 255];
    }

    const hex2 = n => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    const formatColor = (r, g, b) => '#' + hex2(r) + hex2(g) + hex2(b);

    const lerp = (a, b, t) => a + (b - a) * t;
    const lerpColor = (c1, c2, t) => [
        Math.round(lerp(c1[0], c2[0], t)),
        Math.round(lerp(c1[1], c2[1], t)),
        Math.round(lerp(c1[2], c2[2], t))
    ];

    // Prepares and sorts control points by minute of day. Invalid points are discarded.
    function prepare(curve) {
        const list = curve === undefined || curve === null ? DEFAULT_CURVE : (Array.isArray(curve) ? curve : []);
        const valid = [];
        list.forEach(p => {
            if (!p || typeof p !== 'object') return;
            const m = typeof p.at === 'number' ? Math.floor(p.at) : Clock.parseTime(p.at);
            if (m === null || m < 0 || m >= DAY) return;
            const phase = String(p.phase || '').trim() || 'dia';
            const color = parseColor(p.color);
            const intensity = clamp(p.intensity === undefined ? 1.0 : p.intensity, 0, 1);
            valid.push({ minute: m, at: Clock.format(m), phase, color, intensity });
        });
        if (!valid.length) {
            return [{ minute: 720, at: '12:00', phase: 'dia', color: [255, 255, 255], intensity: 1.0 }];
        }
        valid.sort((a, b) => a.minute - b.minute);
        return valid;
    }

    // Evaluates ambient color, intensity, active phase and progress at a given minute of day.
    function evaluate(curve, minuteOfDay) {
        const pts = Array.isArray(curve) && curve.length && typeof curve[0].minute === 'number'
            ? curve
            : prepare(curve);
        const m = ((Math.floor(minuteOfDay) % DAY) + DAY) % DAY;
        const n = pts.length;

        if (n === 1) {
            const p = pts[0];
            return {
                phase: p.phase,
                nextPhase: p.phase,
                t: 0,
                color: formatColor(p.color[0], p.color[1], p.color[2]),
                intensity: p.intensity,
                rgb: p.color.slice()
            };
        }

        let p0, p1, span, dist;
        if (m < pts[0].minute || m >= pts[n - 1].minute) {
            p0 = pts[n - 1];
            p1 = pts[0];
            span = (DAY - p0.minute) + p1.minute;
            dist = m >= p0.minute ? m - p0.minute : (DAY - p0.minute) + m;
        } else {
            let i = 0;
            while (i < n - 1 && m >= pts[i + 1].minute) i++;
            p0 = pts[i];
            p1 = pts[i + 1];
            span = p1.minute - p0.minute;
            dist = m - p0.minute;
        }

        const t = span > 0 ? dist / span : 0;
        const rgb = lerpColor(p0.color, p1.color, t);
        const intensity = Math.round(lerp(p0.intensity, p1.intensity, t) * 1000) / 1000;

        return {
            phase: p0.phase,
            nextPhase: p1.phase,
            t: Math.round(t * 1000) / 1000,
            color: formatColor(rgb[0], rgb[1], rgb[2]),
            intensity,
            rgb
        };
    }

    const getPhase = (preparedCurve, minuteOfDay) => evaluate(preparedCurve, minuteOfDay).phase;

    return {
        DEFAULT_CURVE,
        parseColor,
        formatColor,
        lerpColor,
        prepare,
        evaluate,
        getPhase
    };
});

// ---- core/profiles.js
// Reusable map environment profiles as numbers (no MV here, shared with PERPLO F7 and tests).
// Maps select a profile (e.g. 'exterior_normal', 'interior_casa', 'cueva_oscura') instead of repeating parameters.
// A profile can follow the solar cycle ('cycle'), fix the visual hour ('fixedTime'), or fix a direct ambient color and intensity ('fixed').
PERPLO.Core.define('wc/profiles', ['wc/phases', 'wc/clock'], function (Phases, Clock) {
    const DEFAULT_PROFILES = {
        exterior_normal: {
            id: 'exterior_normal',
            name: 'Exterior Normal',
            type: 'cycle',
            transition: 500
        },
        interior_casa: {
            id: 'interior_casa',
            name: 'Interior Cálido',
            type: 'fixed',
            color: '#fffae0',
            intensity: 0.90,
            phase: 'interior',
            transition: 300
        },
        cueva_oscura: {
            id: 'cueva_oscura',
            name: 'Cueva Oscura',
            type: 'fixed',
            color: '#6a78b0',
            intensity: 0.38,
            phase: 'cueva',
            transition: 600
        },
        interior_dia_fijo: {
            id: 'interior_dia_fijo',
            name: 'Interior Soleado Fijo',
            type: 'fixedTime',
            time: '12:00',
            phase: 'mediodia',
            transition: 300
        }
    };

    const clamp = (v, min, max) => Math.min(Math.max(Number(v) || 0, min), max);

    // Validates a profile object. Returns array of human-readable error messages (empty if valid).
    function check(profile) {
        const errs = [];
        if (!profile || typeof profile !== 'object') return ['no es un objeto'];
        if (typeof profile.id !== 'string' || !profile.id.trim()) errs.push('no tiene id');
        const types = ['cycle', 'fixed', 'fixedTime'];
        if (!types.includes(profile.type)) errs.push('«type» debe ser uno de: ' + types.join(', '));

        if (profile.type === 'fixed') {
            if (profile.color !== undefined && !/^#[0-9a-fA-F]{3,6}$/.test(String(profile.color).trim())) {
                errs.push('color no válido (debe ser hex #rrggbb o #rgb): ' + JSON.stringify(profile.color));
            }
            if (profile.intensity !== undefined) {
                const i = Number(profile.intensity);
                if (!Number.isFinite(i) || i < 0 || i > 1) errs.push('«intensity» debe ser un número entre 0 y 1');
            }
        } else if (profile.type === 'fixedTime') {
            if (Clock.parseTime(profile.time) === null) {
                errs.push('«time» debe ser una hora válida HH:MM: ' + JSON.stringify(profile.time));
            }
        } else if (profile.type === 'cycle' && profile.curve !== undefined) {
            if (!Array.isArray(profile.curve)) errs.push('«curve» debe ser una lista de puntos de control');
        }

        if (profile.transition !== undefined) {
            const tr = Number(profile.transition);
            if (!Number.isFinite(tr) || tr < 0 || tr > 60000) errs.push('«transition» debe ser un número de ms entre 0 y 60000');
        }
        if (profile.minBrightness !== undefined && !okFloor(profile.minBrightness)) errs.push('«minBrightness» debe ser un número entre 0 y 1');

        return errs;
    }

    // A profile's own minimum brightness (0..1): how dark that place may get, instead of world.json «ambient.minBrightness»
    // (a cave darker than the nights, 24-11-2026). Without it, the world's.
    const okFloor = v => v !== null && v !== '' && Number.isFinite(Number(v)) && Number(v) >= 0 && Number(v) <= 1;

    // Normalizes a profile into a safe object with default fallbacks.
    function normalize(id, raw) {
        const key = String(id || (raw && raw.id) || 'exterior_normal').trim();
        const base = DEFAULT_PROFILES[key] || DEFAULT_PROFILES.exterior_normal;
        const r = raw && typeof raw === 'object' ? raw : {};

        const out = {
            id: key,
            name: String(r.name || base.name || key).trim(),
            type: ['cycle', 'fixed', 'fixedTime'].includes(r.type) ? r.type : base.type,
            transition: Number.isFinite(Number(r.transition)) ? clamp(r.transition, 0, 60000) : (base.transition || 500)
        };

        if (out.type === 'fixed') {
            const col = typeof r.color === 'string' ? r.color : (base.color || '#ffffff');
            const rgb = Phases.parseColor(col);
            out.color = Phases.formatColor(rgb[0], rgb[1], rgb[2]);
            out.intensity = clamp(r.intensity !== undefined ? r.intensity : (base.intensity !== undefined ? base.intensity : 1.0), 0, 1);
            out.phase = String(r.phase || base.phase || 'fijo').trim();
        } else if (out.type === 'fixedTime') {
            out.time = Clock.parseTime(r.time) !== null ? Clock.format(Clock.parseTime(r.time)) : (base.time || '12:00');
            out.phase = String(r.phase || base.phase || 'fijo').trim();
            if (Array.isArray(r.curve)) out.curve = Phases.prepare(r.curve);
        } else { // cycle
            if (Array.isArray(r.curve)) out.curve = Phases.prepare(r.curve);
        }
        // kept as it came (whatever the type), so an editor that writes the normalized data back does not lose it
        const floor = r.minBrightness !== undefined ? r.minBrightness : base.minBrightness;
        if (okFloor(floor)) out.minBrightness = Number(floor);

        return out;
    }

    // Resolves ambient color, intensity, and active phase for a profile at a given minute of day. «floor»: the profile's own
    // minimum brightness, only when it has one (the light layer uses the world's otherwise).
    function resolve(profile, minuteOfDay, worldCurve) {
        const p = normalize(profile && profile.id, profile);
        let out;
        if (p.type === 'fixed') {
            const rgb = Phases.parseColor(p.color);
            out = {
                profile: p.id,
                phase: p.phase,
                nextPhase: p.phase,
                t: 0,
                color: p.color,
                intensity: p.intensity,
                rgb
            };
        } else if (p.type === 'fixedTime') {
            const m = Clock.parseTime(p.time);
            const curve = p.curve || worldCurve;
            const evalRes = Phases.evaluate(curve, m);
            out = Object.assign({}, evalRes, { profile: p.id, phase: p.phase || evalRes.phase });
        } else { // cycle
            const curve = p.curve || worldCurve;
            const evalRes = Phases.evaluate(curve, minuteOfDay);
            out = Object.assign({}, evalRes, { profile: p.id });
        }
        if (p.minBrightness !== undefined) out.floor = p.minBrightness;
        return out;
    }

    // Linearly interpolates two ambient states (used during scene transitions or zone crossfades). The minimum brightness is
    // blended too, the world's (worldFloor; 0.2 if not given) standing for a side without its own: leaving a dark cave for the
    // exterior does not jump to the world's floor on the first frame.
    function lerpAmbient(fromAmb, toAmb, progress, worldFloor) {
        const t = clamp(progress, 0, 1);
        const rgb = Phases.lerpColor(fromAmb.rgb, toAmb.rgb, t);
        const intensity = Math.round(Phases.lerpColor([fromAmb.intensity * 1000], [toAmb.intensity * 1000], t)[0]) / 1000;
        const out = {
            profile: t < 0.5 ? fromAmb.profile : toAmb.profile,
            phase: t < 0.5 ? fromAmb.phase : toAmb.phase,
            nextPhase: toAmb.phase,
            t,
            color: Phases.formatColor(rgb[0], rgb[1], rgb[2]),
            intensity,
            rgb
        };
        if (fromAmb.floor !== undefined || toAmb.floor !== undefined) {
            const world = okFloor(worldFloor) ? Number(worldFloor) : 0.2;
            const a = fromAmb.floor !== undefined ? fromAmb.floor : world, b = toAmb.floor !== undefined ? toAmb.floor : world;
            out.floor = Math.round((a + (b - a) * t) * 1000) / 1000;
        }
        return out;
    }

    // The darkness floor the light layer draws with (0..1): the ambient's own (its profile's minimum) or the world's, plus the
    // player's «Noches» option (boost), never above 1.
    function floorOf(amb, worldFloor, boost) {
        const base = amb && amb.floor !== undefined ? amb.floor : (Number(worldFloor) || 0);
        return Math.min(1, base + (Number(boost) || 0));
    }

    return {
        DEFAULT_PROFILES,
        check,
        normalize,
        resolve,
        lerpAmbient,
        floorOf
    };
});

// ---- core/rules.js
// The rules by the clock, as data (no MV here). Three kinds:
//   {id, at: '18:30', actions, repeat: 'day' | 'once', catchUp}   at an hour: each day (or once in the whole game)
//   {id, every: 30, actions, catchUp}                             every so many game minutes (counted from day 1 at 00:00)
//   {id, from: '20:00', to: '06:00', switch: n}                   a switch ON between two hours and OFF outside: the rule owns it
// Actions: {switch: n, value: true|false}, {variable: n, set: v}, {variable: n, add: v}, {commonEvent: n}, {emit: 'name'}.
// step(rules, from, to, fired, jump) is what happens while the clock goes from `from` to `to` (totals): each rule says what it
// already did in `fired` ({id: the period it last ran in}), so the same hour never runs twice, however many frames it lasts, at
// any speed, and after loading. A jump (setTime, sleeping, a long absence of the system clock) runs only its end: the rules of
// a range take the state of the new hour; the others run only if they say catchUp, and then once.
PERPLO.Core.define('wc/rules', ['wc/clock'], function (Clock) {
    const DAY = Clock.DAY, MAX_PER_STEP = 100; // (every 1 minute at x600: no more than this per frame)
    const ACTION_KEYS = ['switch', 'variable', 'commonEvent', 'emit'];
    const posInt = v => Number.isInteger(v) && v > 0;

    // What is wrong with a rule, in words (empty: nothing). A rule with errors is left out, never breaks the others.
    function check(rule) {
        const errs = [], r = rule && typeof rule === 'object' ? rule : null;
        if (!r) return ['no es un objeto'];
        if (typeof r.id !== 'string' || !r.id.trim()) errs.push('no tiene id');
        const kinds = ['at', 'every', 'from'].filter(k => r[k] !== undefined);
        if (kinds.length !== 1) errs.push('necesita una sola de «at», «every» o «from»/«to»');
        if (r.at !== undefined && Clock.parseTime(r.at) === null) errs.push('«at» no es una hora (HH:MM): ' + JSON.stringify(r.at));
        if (r.every !== undefined && !(Number(r.every) >= 1)) errs.push('«every» tiene que ser un número de minutos (1 o más)');
        if (r.from !== undefined || r.to !== undefined) {
            if (Clock.parseTime(r.from) === null || Clock.parseTime(r.to) === null) errs.push('«from» y «to» tienen que ser horas (HH:MM)');
            if (!posInt(r.switch)) errs.push('una regla de horario («from»/«to») enciende un interruptor: falta «switch» (su número)');
        } else {
            if (!Array.isArray(r.actions) || !r.actions.length) errs.push('no tiene acciones');
            else r.actions.forEach((a, i) => {
                const keys = a && typeof a === 'object' ? ACTION_KEYS.filter(k => a[k] !== undefined) : [];
                if (keys.length !== 1) return errs.push('acción ' + (i + 1) + ': no es una de switch, variable, commonEvent, emit');
                if (keys[0] === 'switch' && (!posInt(a.switch) || typeof a.value !== 'boolean')) errs.push('acción ' + (i + 1) + ': switch necesita un número y value true/false');
                if (keys[0] === 'variable' && (!posInt(a.variable) || (typeof a.set !== 'number') === (typeof a.add !== 'number'))) errs.push('acción ' + (i + 1) + ': variable necesita un número y «set» o «add»');
                if (keys[0] === 'commonEvent' && !posInt(a.commonEvent)) errs.push('acción ' + (i + 1) + ': commonEvent necesita el número del evento común');
                if (keys[0] === 'emit' && (typeof a.emit !== 'string' || !a.emit)) errs.push('acción ' + (i + 1) + ': emit necesita un nombre');
            });
        }
        if (r.repeat !== undefined && r.repeat !== 'day' && r.repeat !== 'once') errs.push('«repeat» es «day» o «once»');
        return errs;
    }

    // whether a minute of the day lies between two hours (a range that passes midnight too: 20:00 → 06:00)
    function inside(minuteOfDay, from, to) {
        return from <= to ? minuteOfDay >= from && minuteOfDay < to : minuteOfDay >= from || minuteOfDay < to;
    }
    // the periods a rule meets in (from, to]: [period key, ...] in order
    function crossings(rule, from, to) {
        const out = [];
        if (rule.at !== undefined) {
            const at = Clock.parseTime(rule.at);
            for (let d = Math.floor(from / DAY); d * DAY + at <= to && out.length < MAX_PER_STEP; d++) if (d * DAY + at > from) out.push(rule.repeat === 'once' ? 'once' : d);
        } else if (rule.every !== undefined) {
            const n = Number(rule.every);
            for (let k = Math.floor(from / n) + 1; k * n <= to && out.length < MAX_PER_STEP; k++) out.push(k);
        }
        return out;
    }

    // {actions: [{id, action}], states: [{id, switch, value}], fired} — fired is a new object (the one given is not changed)
    function step(rules, from, to, fired, jump, force) {
        const done = Object.assign({}, fired), actions = [], states = [];
        rules.forEach(r => {
            if (r.from !== undefined) { // a range: its switch follows the hour (always on a jump, a new game, a load: force)
                const on = inside(Clock.split(to).minuteOfDay, Clock.parseTime(r.from), Clock.parseTime(r.to));
                if (force || jump || done[r.id] !== on) { states.push({ id: r.id, switch: r.switch, value: on }); done[r.id] = on; }
                return;
            }
            if (to <= from) return;
            const keys = crossings(r, from, to).filter(k => done[r.id] !== k);
            if (!keys.length) return;
            if (r.repeat === 'once' && done[r.id] === 'once') return;
            const run = jump ? (r.catchUp ? [keys[keys.length - 1]] : []) : keys;
            run.forEach(() => r.actions.forEach(action => actions.push({ id: r.id, action })));
            done[r.id] = keys[keys.length - 1]; // (on a jump too: what was skipped does not come back later)
        });
        return { actions, states, fired: done };
    }

    return { check, step, inside };
});

// ---- core/schema.js
// data/perplo/world.json: what the developer decides about the world (PERPLO F7 writes it; the game only reads it). Not in the
// Plugin Manager: RPG Maker rewrites js/plugins.js. normalize(raw) never throws: it gives the data made whole (each missing or wrong
// value takes its default) and the list of what was wrong, in words, for the developer (PERPLO.Diagnostics in test play).
// Version 2 (phase 2): clock, rules, day curve, profiles, minimum brightness and the player's light.
PERPLO.Core.define('wc/schema', ['wc/clock', 'wc/rules', 'wc/phases', 'wc/profiles', 'wc/lights'], function (Clock, Rules, Phases, Profiles, Lights) {
    const FILE = 'data/perplo/world.json', VERSION = 2;
    // when the clock stops by itself (each one can be switched off): a menu or another screen, a message, an event running, the
    // window without the focus, a change of map
    const PAUSES = { menu: 'Menús y otras pantallas', message: 'Mensajes', event: 'Eventos en curso', blur: 'Ventana sin foco', transfer: 'Cambio de mapa' };
    const defaults = () => ({
        version: VERSION,
        clock: {
            mode: 'game',               // 'game': the game's own clock; 'system': the computer's hour
            startDay: 1,                // a new game starts on this day…
            startTime: '08:00',         // …at this hour
            minutesPerSecond: 1,        // game minutes per real second at speed 1 (1: a day lasts 24 real minutes)
            speed: 1,                   // multiplier (PERPLO WORLD TIME SPEED changes it in the game)
            systemOffset: 0,            // minutes added to the computer's hour (system mode)
            jumpDays: 1,                // a step longer than this (in days) is a jump: only its end counts
            pause: { menu: true, message: false, event: false, blur: true, transfer: true }
        },
        curve: Phases.DEFAULT_CURVE.slice(),
        profiles: Object.assign({}, Profiles.DEFAULT_PROFILES),
        ambient: { minBrightness: 0.2 }, // (0..1: the darkness never goes below this, so a night can be played)
        playerLight: { enabled: true, radius: 150, color: '#ffe2b0', intensity: 0.85 }, // (a profile can switch it off: «playerLight»: false)
        rules: [],
        macros: {} // (0.7.0) the developer's light templates: wc/lights «Macros»
    });

    function normalize(raw) {
        const d = defaults(), errors = [], r = raw && typeof raw === 'object' ? raw : {};
        if (raw !== undefined && (!raw || typeof raw !== 'object')) errors.push(FILE + ' no es un objeto: se usan los valores por defecto');
        if (r.version !== undefined && r.version > VERSION) errors.push(FILE + ' es de una versión más nueva (' + r.version + ') que este plugin (' + VERSION + '): actualiza PERPLO_WORLD_CORE');
        const c = r.clock && typeof r.clock === 'object' ? r.clock : {}, out = d.clock;
        const num = (k, min, max) => {
            if (c[k] === undefined) return;
            const v = Number(c[k]);
            if (Number.isFinite(v) && v >= min && v <= max) out[k] = v; else errors.push('reloj: «' + k + '» tiene que ser un número entre ' + min + ' y ' + max + ' (es ' + JSON.stringify(c[k]) + ')');
        };
        if (c.mode !== undefined) { if (c.mode === 'game' || c.mode === 'system') out.mode = c.mode; else errors.push('reloj: «mode» es «game» o «system» (es ' + JSON.stringify(c.mode) + ')'); }
        if (c.startTime !== undefined) { if (Clock.parseTime(c.startTime) !== null) out.startTime = Clock.format(Clock.parseTime(c.startTime)); else errors.push('reloj: «startTime» no es una hora (HH:MM): ' + JSON.stringify(c.startTime)); }
        num('startDay', 1, 1e6); num('minutesPerSecond', 0, 1440); num('speed', 0, 1000); num('systemOffset', -1e6, 1e6); num('jumpDays', 0, 365);
        out.startDay = Math.floor(out.startDay);
        if (c.pause && typeof c.pause === 'object') Object.keys(c.pause).forEach(k => {
            if (!(k in PAUSES)) errors.push('reloj: pausa desconocida «' + k + '» (son: ' + Object.keys(PAUSES).join(', ') + ')');
            else if (typeof c.pause[k] !== 'boolean') errors.push('reloj: la pausa «' + k + '» es true o false');
            else out.pause[k] = c.pause[k];
        });

        // Curva día/noche (Phase 2)
        if (r.curve !== undefined) {
            if (Array.isArray(r.curve)) {
                d.curve = Phases.prepare(r.curve);
            } else {
                errors.push('curva: «curve» debe ser una lista de puntos de control');
            }
        }

        // Perfiles de mapa (Phase 2)
        if (r.profiles !== undefined) {
            if (r.profiles && typeof r.profiles === 'object' && !Array.isArray(r.profiles)) {
                Object.keys(r.profiles).forEach(k => {
                    const prof = r.profiles[k];
                    const errs = Profiles.check(prof);
                    if (errs.length) errors.push('perfil «' + k + '»: ' + errs.join('; ') + ' (se normaliza con defaults)');
                    d.profiles[k] = Profiles.normalize(k, prof);
                });
            } else {
                errors.push('perfiles: «profiles» debe ser un diccionario de perfiles');
            }
        }

        if (r.ambient && typeof r.ambient === 'object' && r.ambient.minBrightness !== undefined) {
            const v = Number(r.ambient.minBrightness);
            if (Number.isFinite(v) && v >= 0 && v <= 1) d.ambient.minBrightness = v; else errors.push('ambiente: «minBrightness» es un número entre 0 y 1');
        }
        if (r.playerLight !== undefined) {
            const pl = r.playerLight && typeof r.playerLight === 'object' ? r.playerLight : null;
            if (!pl) errors.push('«playerLight» tiene que ser un objeto ({"enabled": true, "radius": 150, …})');
            else {
                if (typeof pl.enabled === 'boolean') d.playerLight.enabled = pl.enabled;
                if (pl.radius !== undefined) { if (Number(pl.radius) > 0) d.playerLight.radius = Number(pl.radius); else errors.push('luz del jugador: «radius» mayor que 0'); }
                if (pl.intensity !== undefined) { const v = Number(pl.intensity); if (v >= 0 && v <= 1) d.playerLight.intensity = v; else errors.push('luz del jugador: «intensity» entre 0 y 1'); }
                if (pl.color !== undefined) { if (/^#[0-9a-fA-F]{6}$/.test(String(pl.color))) d.playerLight.color = pl.color; else errors.push('luz del jugador: «color» es #rrggbb'); }
                // (0.9.0) its shape, gradient and effects, as a light has them: what is right is kept, what is wrong is said
                ['type', 'span', 'glow', 'core', 'softness', 'squash', 'flicker', 'pulse', 'sway'].forEach(k => {
                    if (pl[k] === undefined) return;
                    if (pl[k] === false && ['flicker', 'pulse', 'sway', 'glow'].includes(k)) { d.playerLight[k] = false; return; }
                    const errs = Lights.check({ id: 'jugador', [k]: pl[k] });
                    if (errs.length) errors.push('luz del jugador: ' + errs.join('; '));
                    else d.playerLight[k] = typeof pl[k] === 'object' ? Object.assign({}, pl[k]) : pl[k];
                });
            }
        }
        const ids = new Set();
        (Array.isArray(r.rules) ? r.rules : []).forEach((rule, i) => {
            const errs = Rules.check(rule);
            if (!errs.length && ids.has(rule.id)) errs.push('el id está repetido');
            if (errs.length) return errors.push('regla ' + (rule && rule.id ? '«' + rule.id + '»' : i + 1) + ': ' + errs.join('; ') + ' (no se usa)');
            ids.add(rule.id);
            d.rules.push(rule);
        });
        if (r.rules !== undefined && !Array.isArray(r.rules)) errors.push('«rules» tiene que ser una lista');
        if (r.macros !== undefined) {
            if (!r.macros || typeof r.macros !== 'object' || Array.isArray(r.macros)) errors.push('«macros» tiene que ser un diccionario ({"fogata_sala": {…}})');
            else Object.keys(r.macros).forEach(k => {
                const got = Lights.checkMacro(k, r.macros[k]);
                if (got.errors.length) errors.push('macro de luz «' + k + '»: ' + got.errors.join('; ') + (Lights.MACRO_KEY.test(k) && got.macro ? ' (se usa lo que vale)' : ' (no se usa)'));
                if (got.macro && Lights.MACRO_KEY.test(k) && !Lights.LIGHT_TEMPLATES[k]) d.macros[k] = got.macro;
            });
        }
        return { data: d, errors };
    }

    return { FILE, VERSION, PAUSES, defaults, normalize };
});

// ---- mv/commands.js
// The plugin commands of an event (RPG Maker's «Comando de plugin»), all starting PERPLO WORLD:
//   PERPLO WORLD TIME SET 18 30       the next 18:30 (a jump: only its end counts)      PERPLO WORLD TIME SET 6 0 3   day 3 at 06:00
//   PERPLO WORLD TIME ADD 90          90 minutes later (a jump)
//   PERPLO WORLD TIME SPEED 10        ten times faster (0 stops it, 1 is normal)
//   PERPLO WORLD TIME PAUSE motivo    stops the clock for that reason…   PERPLO WORLD TIME RESUME motivo   …until it is taken away
//   PERPLO WORLD TIME MODE game|system   the game's clock or the computer's hour
//   PERPLO WORLD PROFILE cueva_oscura   the ambient of that profile (kept in the save)   PERPLO WORLD PROFILE CLEAR   the map's again
// Only what starts PERPLO WORLD is read here; everything goes on to the plugins before. A command that is wrong says why
// (PERPLO.Diagnostics) and does nothing.
PERPLO.Core.define('wc/commands', ['wc/time', 'wc/environment'], function (Time, Env) {
    const int = v => (/^-?\d+$/.test(String(v)) ? Number(v) : NaN);
    const TIME = {
        SET: a => { const h = int(a[0]), m = a[1] === undefined ? 0 : int(a[1]), d = a[2] === undefined ? 0 : int(a[2]); if ([h, m, d].some(Number.isNaN) || d < 0) throw new Error('SET hora minuto [día]: números'); Time.setTime(h, m, d || undefined); },
        ADD: a => { const n = int(a[0]); if (Number.isNaN(n)) throw new Error('ADD minutos: un número'); Time.addMinutes(n); },
        SPEED: a => { const v = Number(a[0]); if (a[0] === undefined || !Number.isFinite(v)) throw new Error('SPEED: un número (1 es normal)'); Time.setSpeed(v); },
        PAUSE: a => Time.pause(a[0] || 'EVENTO'),
        RESUME: a => Time.resume(a[0] || 'EVENTO'),
        MODE: a => Time.setMode(String(a[0] || '').toLowerCase())
    };
    const prev = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function (command, args) {
        prev.apply(this, arguments);
        if (String(command).toUpperCase() !== 'PERPLO' || String(args[0] || '').toUpperCase() !== 'WORLD') return;
        const what = String(args[1] || '').toUpperCase(), sub = String(args[2] || '').toUpperCase();
        try {
            if (what === 'TIME') {
                if (!TIME[sub]) throw new Error('no existe (son: PERPLO WORLD TIME ' + Object.keys(TIME).join(' | ') + ')');
                TIME[sub](args.slice(3));
            } else if (what === 'PROFILE') {
                if (sub === 'CLEAR') Env.clearOverride();
                else if (sub) Env.setProfile(String(args[2])); // (the id as written: profiles are named in lower case)
                else throw new Error('PROFILE id | CLEAR');
            } else {
                throw new Error('no existe (son: PERPLO WORLD TIME … | PERPLO WORLD PROFILE …)');
            }
        } catch (e) {
            const text = 'Comando «PERPLO ' + args.join(' ') + '» (evento ' + this._eventId + ', mapa ' + $gameMap.mapId() + '): ' + e.message;
            PERPLO.Diagnostics.warn('WORLD', text); // (in test play, also in the console)
        }
    };
    return { TIME: Object.keys(TIME) };
});

// ---- mv/debug.js
// The F1 lines of WorldControl (ARQUITECTURA.md D3): the clock, the phase, the profile, the ambient and the lights, given to
// PERPLO.Debug (PERPLO_CORE 1.10.0), which SAOR DOMINA draws in its F1 overlay. WorldControl draws no overlay of its own.
PERPLO.Core.define('wc/debug', ['wc/time', 'wc/environment', 'wc/registry'], function (Time, Env, Registry) {
    function snapshot() {
        const t = Time.now(), amb = Env.current(), lights = Registry.getMetrics(), reasons = Time.reasons();
        return {
            day: t.day, time: t.time, mode: t.mode, speed: t.speed, paused: reasons.length > 0, reasons,
            phase: amb.phase, profile: Env.getProfile(), color: amb.color, intensity: amb.intensity, lights
        };
    }

    function formatLines() {
        const s = snapshot();
        return [
            'MUNDO día ' + s.day + ' ' + s.time + ' · ' + (s.phase || '-') + ' · reloj ' + (s.mode === 'system' ? 'de la computadora' : 'del juego') +
                (s.speed !== 1 ? ' ×' + s.speed : '') + (s.paused ? ' · PAUSA (' + s.reasons.join(', ') + ')' : ''),
            'perfil ' + s.profile + ' · luz ' + s.color + ' ' + Math.round(s.intensity * 100) + '% · luces ' + s.lights.total + ' (' + s.lights.visible + ' en pantalla, ' + s.lights.culled + ' fuera)'
        ];
    }

    if (PERPLO.Debug) PERPLO.Debug.section('world', formatLines, 40);
    else PERPLO.Diagnostics.warn('WORLD', 'El F1 de WorldControl necesita PERPLO_CORE 1.10.0 o más (PERPLO.Debug).');

    return { snapshot, formatLines };
});

// ---- mv/environment.js
// The ambient in the game: the profile of the map (its note <worldProfile: id>, or the one a command chose, which is kept in the
// save), a smooth change between profiles when the map or the profile changes, the day phase now, and the ambient the light layer
// draws (color × intensity, mv/render). Events: world:phaseChanged {from, to, time}, world:ambientChanged.
// The composed state keeps a place for the weather («weather»: null): the weather itself is not part of this version (§21, phase 8).
PERPLO.Core.define('wc/environment', ['wc/profiles', 'wc/phases', 'wc/time'], function (Profiles, Phases, Time) {
    let activeProfileId = 'exterior_normal';
    let worldCurve = Phases.DEFAULT_CURVE;
    let worldProfiles = Profiles.DEFAULT_PROFILES;

    let currentAmbient = Profiles.resolve(Profiles.DEFAULT_PROFILES.exterior_normal, 720, worldCurve);
    let lastPhase = currentAmbient.phase;

    let transitioning = false;
    let transitionStart = 0;
    let transitionDuration = 0;
    let fromAmbient = null;

    const log = text => { if (typeof PERPLO !== 'undefined' && PERPLO.Diagnostics) PERPLO.Diagnostics.warn('WORLD', text); };
    // the profile a command chose («PERPLO WORLD PROFILE id»): in the save, so a load keeps it
    const saved = () => (typeof $gameSystem !== 'undefined' && $gameSystem && $gameSystem._perploWorld) || null;
    const override = () => (saved() && saved().profile) || null;
    const exists = id => !!((worldProfiles && worldProfiles[id]) || Profiles.DEFAULT_PROFILES[id]);

    function getMapProfileId() {
        if (override()) return override();
        if (typeof $dataMap !== 'undefined' && $dataMap && $dataMap.meta) {
            const meta = $dataMap.meta;
            const p = meta.worldProfile || meta.perploPerfil || meta.perfil || meta.profile;
            if (p && typeof p === 'string' && p.trim()) {
                if (exists(p.trim())) return p.trim();
                log('el mapa ' + $gameMap.mapId() + ' pide el perfil «' + p.trim() + '», que no existe: se usa exterior_normal');
            }
        }
        return 'exterior_normal';
    }

    function getActiveProfile() {
        const id = activeProfileId;
        return (worldProfiles && worldProfiles[id]) || Profiles.DEFAULT_PROFILES[id] || Profiles.DEFAULT_PROFILES.exterior_normal;
    }

    function setProfile(id, immediate) {
        const newId = String(id || 'exterior_normal').trim();
        if (newId === activeProfileId && !immediate) return;

        const prevAmbient = Object.assign({}, currentAmbient);
        activeProfileId = newId;
        const prof = getActiveProfile();

        if (immediate || prof.transition <= 0) {
            transitioning = false;
            updateAmbient(true);
        } else {
            fromAmbient = prevAmbient;
            transitionDuration = prof.transition;
            transitionStart = performance.now();
            transitioning = true;
            updateAmbient(false);
        }
    }

    function updateAmbient(force) {
        const minute = Time.now() ? Time.now().minuteOfDay : 720;
        const prof = getActiveProfile();
        const target = Profiles.resolve(prof, minute, worldCurve);

        let resolved = target;
        if (transitioning) {
            const elapsed = performance.now() - transitionStart;
            const progress = transitionDuration > 0 ? elapsed / transitionDuration : 1.0;
            if (progress >= 1.0) {
                transitioning = false;
                resolved = target;
            } else {
                const data = Time.data ? Time.data() : null;
                resolved = Profiles.lerpAmbient(fromAmbient, target, progress, data && data.ambient ? data.ambient.minBrightness : undefined);
            }
        }
        currentAmbient = Object.assign(resolved, { profile: activeProfileId, weather: null });

        if (currentAmbient.phase !== lastPhase) {
            const prev = lastPhase;
            lastPhase = currentAmbient.phase;
            PERPLO.Events.emit('world:phaseChanged', { from: prev, to: currentAmbient.phase, time: Time.now() });
        }
        if (force) PERPLO.Events.emit('world:ambientChanged', currentAmbient);
    }

    // the curve and the profiles of world.json
    function syncConfig() {
        const data = Time.data ? Time.data() : null;
        if (data && data.curve) worldCurve = data.curve;
        if (data && data.profiles) worldProfiles = data.profiles;
    }

    PERPLO.Events.on('time:minute', () => updateAmbient(false));
    PERPLO.Events.on('time:jumped', () => updateAmbient(true));
    // a load does not set the map up again: the profile (the map's or the one kept in the save) is taken at once
    PERPLO.Events.on('time:loaded', () => { syncConfig(); setProfile(getMapProfileId(), true); });
    PERPLO.Events.on('time:started', () => { syncConfig(); setProfile(getMapProfileId(), true); });

    const wrap = (owner, method, make) => { if (typeof owner !== 'undefined' && owner) owner[method] = make(owner[method]); }; // (none in the tests)
    if (typeof Game_Map !== 'undefined') wrap(Game_Map.prototype, 'setup', prev => function () {
        prev.apply(this, arguments);
        syncConfig();
        setProfile(getMapProfileId(), false);
    });
    if (typeof SceneManager !== 'undefined') wrap(SceneManager, 'updateMain', prev => function () {
        if (transitioning) updateAmbient(false);
        return prev.apply(this, arguments);
    });

    Time.getPhase = () => currentAmbient.phase;

    const api = {
        current: () => Object.assign({}, currentAmbient),
        peek: () => currentAmbient, // the same, not copied: only to read (the light layer asks it every frame)
        getProfile: () => activeProfileId,
        // a profile chosen by a command or another plugin: kept in the save until clearOverride()
        setProfile(id) {
            const key = String(id || '').trim();
            if (!exists(key)) throw new Error('el perfil «' + key + '» no existe (son: ' + Object.keys(Object.assign({}, Profiles.DEFAULT_PROFILES, worldProfiles)).join(', ') + ')');
            if (saved()) saved().profile = key;
            setProfile(key, false);
        },
        clearOverride() { if (saved()) delete saved().profile; setProfile(getMapProfileId(), false); },
        isTransitioning: () => transitioning,
        update: () => updateAmbient(false),
        // world.json read again (its curve and profiles): the ambient now, at once
        refresh() { syncConfig(); setProfile(getMapProfileId(), true); }
    };

    return api;
});

// ---- mv/options.js
// The player's options (spec §67-68): a section «Luz del mundo» in Opciones > Vídeo of PERPLO_MENU_CORE (PERPLO.Options), kept in
// PERPLO.Config. Only the player's side: how dark the nights may get (accessibility) and the quality of the lights. The world's
// design (the curve, the profiles, the lights) stays the developer's, in world.json. Without PERPLO_MENU_CORE there is no section
// and the defaults hold.
PERPLO.Core.define('wc/options', [], function () {
    const KEYS = { night: 'worldNight', quality: 'worldLightQuality' };
    const NIGHT = { normal: 0, light: 0.12, lighter: 0.25 }; // added to world.json «ambient.minBrightness»
    const get = (key, def) => (PERPLO.Config && PERPLO.Config.get ? PERPLO.Config.get(key, def) : def);
    // (0.6.0) the quality nobody chose yet is the device's: «Baja» on a small one (PERPLO_CORE 1.11.0, PERPLO.Perf)
    const qualityDefault = () => (PERPLO.Perf ? PERPLO.Perf.prefers('worldLightQuality', 'high') : 'high');

    const rows = () => [
        { key: KEYS.night, label: 'Noches', help: 'Lo oscuras que pueden llegar a ser la noche y las cuevas. Más claras, si cuesta ver.',
            values: [['normal', 'Normales'], ['light', 'Más claras'], ['lighter', 'Mucho más claras']], def: 'normal' },
        { key: KEYS.quality, label: 'Calidad de las luces', help: 'Baja: la luz se calcula a media resolución y se dibujan como mucho 32 luces a la vez. Para equipos lentos.',
            values: [['high', 'Alta'], ['low', 'Baja']], def: qualityDefault() }
    ];

    // PERPLO_MENU_CORE goes after WorldControl in the Plugin Manager: the section goes in when the game starts
    function install() {
        const O = PERPLO.Options;
        if (!O || !O.section || O.has(KEYS.night)) return false;
        O.section('video', 'Luz del mundo', rows());
        return true;
    }
    if (typeof Scene_Boot !== 'undefined') {
        const prev = Scene_Boot.prototype.start;
        Scene_Boot.prototype.start = function () { install(); return prev.apply(this, arguments); };
    }

    return {
        KEYS, rows, install,
        nightBoost: () => NIGHT[get(KEYS.night, 'normal')] || 0,
        low: () => get(KEYS.quality, qualityDefault()) === 'low',
        MAX_LOW: 32
    };
});

// ---- mv/preview.js
// PERPLO F7's live light preview (PERPLO.World.preview). PERPLO F7 draws a map with the project's own MV and plugins in a frame (no
// game: the events do not run) and, through this, lists the lights where the game puts them and changes them while they are drawn:
// what is seen is the game's light, not a copy. Nothing here works in a game: only that frame calls begin().
//   lights() → [{ key, kind: 'event' | 'note' | 'player', config: {type, x, y, radius, color, intensity, angle, span; 0.9.0: width,
//     height, glow, core, softness, squash, flicker, pulse, sway} (map pixels),
//     screen: {x, y, r} (the frame's pixels, with the camera and the zoom); an event's also eventId, page, index (its line in the
//     page), comment, template, overrides; a note's, index }]
//   setEventComment(eventId, page, text) — that page's «PERPLO Luz» line (added if it has none, taken away with no text); the light
//     changes at once when that page is the one shown. Only $dataMap changes: PERPLO F7 writes the file.
//   showPage(eventId, page) / showPage(eventId, null) — the page shown, chosen here instead of by the switches; pages(eventId)
//   setNoteLights(list) · setTime(hour, minute) · setProfile(id | null) · setGray(0..255) · reloadWorld(world.json's object)
//   showLights(true | false) — with the lights, or only the map's light (the ambient of the hour and the profile)
PERPLO.Core.define('wc/preview', ['wc/lights', 'wc/registry', 'wc/time', 'wc/environment', 'wc/render'], function (Lights, Registry, Time, Env, Render) {
    let on = false;
    const forced = new Map(); // eventId -> the page shown
    const need = () => { if (!on) throw new Error('PERPLO.World.preview: sólo en la vista previa de PERPLO F7 (begin())'); };

    if (typeof Game_Event !== 'undefined') {
        const find = Game_Event.prototype.findProperPageIndex;
        Game_Event.prototype.findProperPageIndex = function () {
            return on && forced.has(this._eventId) ? forced.get(this._eventId) : find.apply(this, arguments);
        };
    }
    const lightLine = c => (c.code === 108 || c.code === 408) && !!Lights.parseCommentText(c.parameters[0]);
    function eventData(eventId, page) {
        const data = $dataMap && $dataMap.events[eventId];
        if (!data || !data.pages[page]) throw new Error('el evento ' + eventId + ' no tiene la página ' + (Number(page) + 1));
        return data.pages[page];
    }

    // the frame starts: the clock stays where the preview puts it
    // (and every light at once: what is edited is seen as it is, never fading from what it was; 0.6.1)
    function begin() { on = true; forced.clear(); Time.setSpeed(0); Registry.setShown(true); Registry.fade(0, 0); }

    function lights() {
        need();
        const cam = Render.camera();
        return Registry.sources().map(s => {
            const l = s.light;
            const out = {
                key: s.key, kind: s.kind,
                config: { type: l.type, x: l.x, y: l.y, radius: l.radius, color: l.color, intensity: l.intensity, angle: l.angle, span: l.span,
                    width: l.width, height: l.height, glow: l.glow, core: l.core, softness: l.softness, squash: l.squash, flicker: l.flicker, pulse: l.pulse, sway: l.sway },
                screen: { x: (l.x - cam.x) * cam.zoom, y: (l.y - cam.y) * cam.zoom, r: l.radius * cam.zoom }
            };
            if (s.kind === 'event') {
                const p = Lights.parseCommentText(s.text);
                Object.assign(out, { eventId: s.eventId, page: s.page, index: s.index, comment: s.text, template: p.template, overrides: p.overrides });
            } else if (s.kind === 'note') out.index = s.index;
            return out;
        });
    }

    function setEventComment(eventId, page, text) {
        need();
        const list = eventData(eventId, page).list;
        const at = list.findIndex(lightLine);
        if (text) {
            if (!Lights.parseCommentText(text)) throw new Error('no es una luz («PERPLO Luz: plantilla …»): ' + text);
            if (at >= 0) list[at].parameters[0] = text;
            else list.unshift({ code: 108, indent: 0, parameters: [text] });
        } else if (at >= 0) {
            if (list[at].code === 108 && list[at + 1] && list[at + 1].code === 408) list[at + 1].code = 108; // (the comment goes on)
            list.splice(at, 1);
        }
        const ev = $gameMap.event(eventId);
        if (ev && ev._pageIndex === Number(page)) Registry.inspectEvent(ev);
        return { index: text ? (at >= 0 ? at : 0) : -1 };
    }

    function showPage(eventId, page) {
        need();
        if (page === null || page === undefined) forced.delete(eventId);
        else { eventData(eventId, page); forced.set(eventId, Number(page)); }
        const ev = $gameMap.event(eventId);
        if (ev) ev.refresh();
    }
    function pages(eventId) {
        need();
        const data = $dataMap && $dataMap.events[eventId], ev = $gameMap.event(eventId);
        if (!data) return null;
        return {
            shown: ev ? ev._pageIndex : -1,
            pages: data.pages.map((p, i) => { const c = p.list.find(lightLine); return { page: i, comment: c ? c.parameters[0] : null }; })
        };
    }

    function setProfile(id) {
        need();
        if (id) Env.setProfile(id); else Env.clearOverride();
    }
    function setGray(gray) {
        need();
        $gameScreen.startTint([0, 0, 0, Math.max(0, Math.min(255, Number(gray) || 0))], 0);
    }
    function reloadWorld(raw) {
        need();
        const errors = Time.reload(raw);
        Env.refresh();
        Registry.rebuild(); // (a macro changed: the lights that use it, at once)
        return errors;
    }

    return {
        begin,
        active: () => on,
        lights,
        setEventComment,
        showPage,
        pages,
        setNoteLights: list => { need(); Registry.setNoteLights(list); },
        setTime: (hour, minute) => { need(); Time.setTime(hour, minute || 0); return Time.now().time; },
        setProfile,
        setGray,
        reloadWorld,
        showLights: shown => { need(); Registry.setShown(shown); }
    };
});

// ---- mv/registry.js
// Live lights registry in the game (manages map lights, event lights parsed from comments, player light,
// and temporary lights with time-to-live). Provides culled visible lights and debug metrics for F1 overlay.
// Other plugins' lights that move every frame (SAOR DOMINA's spells): provide(name, fn) asks fn(out) once a frame for its lights
// in map pixels; flash(cfg, ms) is a light that fades out by itself (where a spell strikes). At most MAX_DYNAMIC of them are drawn,
// the nearest to the middle of the screen. Runtime only: nothing is saved.
PERPLO.Core.define('wc/registry', ['wc/lights', 'wc/time'], function (Lights, Time) {
    const mapLights = new Map();       // Static / manual lights: id -> light
    const noteLights = new Map();      // The map note's lights (<worldLights: [...]>): 'note_<i>' -> light
    const eventLights = new Map();     // Event lights: eventId -> light config
    const eventSources = new Map();    // Where an event's light was read: eventId -> { page, index, text }
    const tempLights = new Map();      // Temporary lights: id -> { light, expiresAt }
    let playerLight = null;            // Player light: config or null
    const providers = new Map();       // Another plugin's moving lights: name -> fn(out)
    const failed = new Set();          // the providers that threw (said once, then skipped)
    let shown = true;                  // false: only the ambient (PERPLO F7's preview, «Sólo la luz del mapa»)
    const MAX_DYNAMIC = 48;

    let metrics = {
        total: 0,
        visible: 0,
        culled: 0
    };

    const DIR_ANGLES = { 2: 90, 4: 180, 6: 0, 8: 270 }; // Down, Left, Right, Up

    // Parses a comment line from an event page: "PERPLO Luz: farol_calle radio=140 color=#ffbb55"
    function parseComment(commentText) {
        const p = Lights.parseCommentText(commentText);
        return p ? Lights.create(p.overrides, p.template) : null;
    }

    // Inspects the active page of a Game_Event and extracts any light configuration
    function inspectEvent(gameEvent) {
        if (!gameEvent || !gameEvent.page() || !gameEvent.page().list) {
            eventLights.delete(gameEvent._eventId);
            eventSources.delete(gameEvent._eventId);
            return;
        }
        const list = gameEvent.page().list;
        let foundLight = null;
        for (let i = 0; i < list.length; i++) {
            const cmd = list[i];
            if (cmd.code === 108 || cmd.code === 408) {
                const parsed = parseComment(cmd.parameters[0]);
                if (parsed) {
                    foundLight = parsed;
                    foundLight.id = 'event_' + gameEvent._eventId;
                    eventSources.set(gameEvent._eventId, { page: gameEvent._pageIndex, index: i, text: cmd.parameters[0] });
                    break;
                }
            }
        }
        if (foundLight) eventLights.set(gameEvent._eventId, foundLight);
        else { eventLights.delete(gameEvent._eventId); eventSources.delete(gameEvent._eventId); }
    }

    // Scans all events on the current map
    function scanEvents() {
        eventLights.clear();
        eventSources.clear();
        if (typeof $gameMap === 'undefined' || !$gameMap || !$gameMap.events) return;
        const events = $gameMap.events();
        for (let i = 0; i < events.length; i++) {
            inspectEvent(events[i]);
        }
    }

    // Every light made from a template made again (0.7.0): a light macro changed (PERPLO F7, reloadWorld) shows at once on the
    // note's lights, the events' and the player's.
    function rebuild() {
        setNoteLights(noteRaw);
        scanEvents();
        setupPlayerLight();
    }

    function clear() {
        mapLights.clear();
        noteLights.clear();
        noteRaw = [];
        eventLights.clear();
        eventSources.clear();
        tempLights.clear();
        playerLight = null;
        resetFades();
        metrics = { total: 0, visible: 0, culled: 0 };
    }

    // Registers a manual / map light
    function addLight(lightConfig, templateKey) {
        const light = Lights.create(lightConfig, templateKey);
        mapLights.set(light.id, light);
        return light;
    }

    function removeLight(id) {
        return mapLights.delete(id);
    }

    // The map note's lights, all at once (the note when the map is set up; PERPLO F7's preview while they are edited)
    let noteRaw = []; // (the list as given: the lights are made again from it when the templates change, rebuild())
    function setNoteLights(list) {
        noteRaw = Array.isArray(list) ? list : [];
        noteLights.clear();
        (Array.isArray(list) ? list : []).forEach((cfg, i) => {
            if (!cfg || typeof cfg !== 'object') return;
            const light = Lights.create(Object.assign({}, cfg, { id: 'note_' + i }), cfg.template || cfg.plantilla);
            noteLights.set(light.id, light);
        });
    }

    // The temporary lights whose time is up go when the lights are collected (each frame the map is drawn). Where nothing collects
    // them (no WebGL: no light layer), they would pile up for as long as the map lasts: past a few, the dead ones go as one comes in.
    const TEMP_SWEEP = 64;
    function sweepTemps() {
        if (tempLights.size < TEMP_SWEEP) return;
        const now = performance.now();
        for (const id of tempLights.keys()) if (now >= tempLights.get(id).expiresAt) tempLights.delete(id);
    }

    // Registers a temporary light with a TTL in seconds
    function addTemp(lightConfig, ttlSeconds, templateKey) {
        const light = Lights.create(lightConfig, templateKey);
        const ttl = Number(ttlSeconds) > 0 ? Number(ttlSeconds) : 1.0;
        sweepTemps();
        tempLights.set(light.id, {
            light,
            expiresAt: performance.now() + ttl * 1000
        });
        return light;
    }

    // A light that fades out by itself in `ms` (a flash where a spell strikes): it grows a little as it goes
    function flash(lightConfig, ms, templateKey) {
        const light = Lights.create(lightConfig, templateKey), life = Math.max(16, Number(ms) || 300);
        sweepTemps();
        tempLights.set(light.id, { light, expiresAt: performance.now() + life, fade: life });
        return light;
    }

    // Another plugin's lights, asked once a frame: fn(out) pushes {x, y (map pixels), radius, color, intensity, glow, type, angle,
    // span, template}; returns the way to take it away
    function provide(name, fn) {
        providers.set(String(name), fn);
        failed.delete(String(name));
        return () => providers.delete(String(name));
    }
    // (into lists that are reused: `got` is what one provider pushes this frame; `faded` says a provided light does not fade: -1)
    const got = [];
    function dynamicInto(out, faded) {
        for (const name of providers.keys()) {
            if (failed.has(name)) continue;
            got.length = 0;
            try { providers.get(name)(got); } catch (e) {
                failed.add(name);
                PERPLO.Diagnostics.warn('WORLD', 'las luces de «' + name + '» fallaron y no se dibujan: ' + e.message);
                continue;
            }
            for (let i = 0; i < got.length; i++) {
                const cfg = got[i];
                // its own «id» if it gives one (the same light frame after frame, so it fades in and out as one), else its place
                if (cfg) { out.push(Lights.create(Object.assign({}, cfg, { id: name + '_' + (cfg.id !== undefined ? cfg.id : i) }), cfg.template)); faded.push(-1); }
            }
        }
        got.length = 0;
    }

    // Sets or removes the player light
    function setPlayerLight(config, templateKey) {
        if (!config) {
            playerLight = null;
            return;
        }
        playerLight = Lights.create(config, templateKey);
        playerLight.id = 'player_light';
    }

    // A light that goes with a character (an event or the player): at its feet' tile centre; a cone without its own angle points
    // where the character looks
    function onCharacter(light, ch) {
        const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
        const placed = Object.assign({}, light, { x: ch._realX * tw + tw / 2, y: ch._realY * th + th / 2 });
        if (placed.type === 'cone' && light.angle === undefined) placed.angle = DIR_ANGLES[ch.direction()] !== undefined ? DIR_ANGLES[ch.direction()] : 90;
        return placed;
    }
    const hasMap = () => typeof $gameMap !== 'undefined' && $gameMap;
    const shownEvent = id => { const ev = $gameMap.event(id); return ev && !ev.isTransparent() && !ev._erased ? ev : null; };

    // ---- The lights of one frame, without making anything per light: collect(frame, …) fills a list of records that is reused
    // from frame to frame (newFrame() makes the holder: frame.list[0 .. frame.n - 1] are this frame's; the list only grows when
    // more lights are seen than ever before). What the renderer asks every frame. A light that goes with a character is where the
    // character is; a cone without its own angle points where it looks.
    const newFrame = () => ({ list: [], n: 0 });
    const STATIC = [mapLights, noteLights];
    const moving = [], faded = [], near = []; // this frame's temporary and provided lights, how far each flash has faded, the ones in view

    // ---- Fades (0.6.1, 12-11-2026: a light came and went from one frame to the next). Every light, by its id, comes in and goes out
    // over FADE.in / FADE.out ms: one that is no longer collected (its event erased or hidden, a page without it, a spell over, out of
    // view) is still drawn where it was last, dimming. An event's light that changes (a torch lit: another page, another light) fades
    // from the old one to the new one. What is on the map when it is set up is there at once; a flash keeps its own fade.
    // Records: fades id -> { a: 0..1, sig, rec (its last record, reused) }; ghosts: the old look of a light that changed, going out.
    const FADE = { in: 350, out: 450, moving: 250 }; // (fade(in, out) changes the first two: 0, at once; PERPLO F7's preview: 0)
    // Another plugin's moving lights (a spell's) are bright at once (a short flight would spend its light coming up) and go out in
    // FADE.moving (where it struck, its own flash is already there).
    const step = (dt, ms) => ms > 0 ? dt / ms : 1;
    const fades = new Map(), ghosts = [];
    let fadeTick = 0, fadeAt = 0, fadeReady = false;
    const ease = a => a * a * (3 - 2 * a);
    const sigOf = l => l.type + '|' + l.radius + '|' + l.intensity + '|' + l.color + '|' + l.angle + '|' + l.span + '|' + Lights.textureKey(l) + '|' + l.squash + '|' + l.width + '|' + l.height;
    // (rec: this frame's record of the light; src: the light it was made from when it may change (an event's, the player's), else null;
    //  instant: no fade in)
    function fadeIn(rec, src, instant, dt, outMs) {
        let f = fades.get(rec.id);
        if (!f) fades.set(rec.id, f = { a: instant || !fadeReady ? 1 : 0, sig: src ? sigOf(src) : '', rec: {}, tick: 0, out: 0 });
        else if (src && f.src !== src) {
            const sig = sigOf(src);
            if (sig !== f.sig) { // another light under the same id: the old one goes out by itself, the new one comes in
                if (f.a > 0.02 && ghosts.length < 32) ghosts.push({ a: f.a, rec: Object.assign({}, f.rec) });
                f.a = 0;
                f.sig = sig;
            }
        }
        if (src) f.src = src;
        f.tick = fadeTick;
        f.out = outMs === undefined ? FADE.out : Math.min(outMs, FADE.out);
        f.a = instant ? 1 : Math.min(1, f.a + step(dt, FADE.in));
        Object.assign(f.rec, rec);
        rec.intensity *= ease(f.a);
    }
    // the ones not collected this frame, dimming where they were last
    function fadeOut(frame, dt) {
        for (const id of fades.keys()) {
            const f = fades.get(id);
            if (f.tick === fadeTick) continue;
            f.a -= step(dt, f.out);
            if (f.a <= 0) { fades.delete(id); continue; }
            const r = Object.assign(frame.list[frame.n] || (frame.list[frame.n] = {}), f.rec);
            r.intensity = f.rec.intensity * ease(f.a);
            frame.n++;
        }
        for (let i = ghosts.length - 1; i >= 0; i--) {
            const g = ghosts[i];
            g.a -= step(dt, FADE.out);
            if (g.a <= 0) { ghosts[i] = ghosts[ghosts.length - 1]; ghosts.pop(); continue; }
            const r = Object.assign(frame.list[frame.n] || (frame.list[frame.n] = {}), g.rec);
            r.intensity = g.rec.intensity * ease(g.a);
            frame.n++;
        }
    }
    function resetFades() { fades.clear(); ghosts.length = 0; fadeReady = false; fadeAt = 0; }

    function follow(frame, light, ch, tw, th, timeSec, viewX, viewY, viewWidth, viewHeight, margin, dt) {
        const x = ch._realX * tw + tw / 2, y = ch._realY * th + th / 2;
        if (!Lights.inView(x, y, Lights.extent(light), viewX, viewY, viewWidth, viewHeight, margin)) return;
        const r = Lights.animateInto(frame.list[frame.n] || (frame.list[frame.n] = {}), light, timeSec, 1, 1);
        r.x = x;
        r.y = y;
        if (light.type === 'cone' && light.angle === undefined) r.angle = DIR_ANGLES[ch.direction()] !== undefined ? DIR_ANGLES[ch.direction()] : 90;
        fadeIn(r, light, false, dt);
        frame.n++;
    }
    function collect(frame, viewX, viewY, viewWidth, viewHeight, margin) {
        const now = performance.now();
        const timeSec = now / 1000;
        const dt = fadeAt ? Math.min(100, Math.max(0, now - fadeAt)) : 0; // (a long pause, a menu: never more than a few frames' worth)
        fadeAt = now;
        fadeTick++;
        let total = 0;
        frame.n = 0;

        // 1. Static map lights (another plugin's, and the map note's)
        for (let s = 0; s < STATIC.length; s++) {
            for (const light of STATIC[s].values()) {
                total++;
                if (Lights.inViewport(light, viewX, viewY, viewWidth, viewHeight, margin)) {
                    fadeIn(Lights.animateInto(frame.list[frame.n] || (frame.list[frame.n] = {}), light, timeSec, 1, 1), light, false, dt);
                    frame.n++;
                }
            }
        }

        // 2. Event lights, and 3. the player's
        if (hasMap()) {
            const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
            for (const eventId of eventLights.keys()) {
                const ev = shownEvent(eventId);
                if (!ev) continue;
                total++;
                follow(frame, eventLights.get(eventId), ev, tw, th, timeSec, viewX, viewY, viewWidth, viewHeight, margin, dt);
            }
            if (playerLight && typeof $gamePlayer !== 'undefined' && $gamePlayer) {
                total++;
                follow(frame, playerLight, $gamePlayer, tw, th, timeSec, viewX, viewY, viewWidth, viewHeight, margin, dt);
            }
        }

        // 4. Temporary lights (a flash fades out and grows a little as it goes) and other plugins' moving ones: the nearest to the
        //    middle of the view when there are too many
        moving.length = 0; faded.length = 0; near.length = 0;
        for (const id of tempLights.keys()) {
            const entry = tempLights.get(id);
            if (now >= entry.expiresAt) {
                tempLights.delete(id);
                continue;
            }
            moving.push(entry.light);
            faded.push(entry.fade ? Math.max(0, (entry.expiresAt - now) / entry.fade) : -1);
        }
        if (providers.size) dynamicInto(moving, faded);
        total += moving.length;
        for (let i = 0; i < moving.length; i++) {
            const l = moving[i], k = faded[i];
            if (Lights.inView(l.x, l.y, k < 0 ? l.radius : l.radius * (1.25 - 0.25 * k), viewX, viewY, viewWidth, viewHeight, margin)) near.push(i);
        }
        if (near.length > MAX_DYNAMIC) {
            const cx = viewX + viewWidth / 2, cy = viewY + viewHeight / 2, d = i => (moving[i].x - cx) * (moving[i].x - cx) + (moving[i].y - cy) * (moving[i].y - cy);
            near.sort((a, b) => d(a) - d(b));
            near.length = MAX_DYNAMIC;
        }
        for (let n = 0; n < near.length; n++) {
            const l = moving[near[n]], k = faded[near[n]];
            fadeIn(Lights.animateInto(frame.list[frame.n] || (frame.list[frame.n] = {}), l, timeSec, k < 0 ? 1 : k, k < 0 ? 1 : 1.25 - 0.25 * k), null, true, dt, k < 0 ? FADE.moving : 0); // (a flash has its own fade)
            frame.n++;
        }
        moving.length = 0; // (nothing of this frame is kept: a provider's lights are its own)
        fadeOut(frame, dt);
        fadeReady = true;
        if (!shown) frame.n = 0;

        metrics.total = total;
        metrics.visible = frame.n;
        metrics.culled = total - frame.n;
        return frame;
    }

    // Collects all active lights, synchronizes positions with game characters, and performs camera culling: a new list of new
    // objects each time (for whoever keeps them: tests, tools, another plugin); the renderer uses collect().
    const asked = newFrame();
    function getVisibleLights(viewX, viewY, viewWidth, viewHeight, margin) {
        collect(asked, viewX, viewY, viewWidth, viewHeight, margin);
        const visible = [];
        for (let i = 0; i < asked.n; i++) visible.push(Object.assign({}, asked.list[i]));
        return visible;
    }

    // MV Hook integration
    const wrap = (owner, method, make) => { owner[method] = make(owner[method]); };

    // Scans map metadata for static world lights (§46 of ARQUITECTURA.md)
    function scanMapMeta() {
        if (typeof $dataMap === 'undefined' || !$dataMap || !$dataMap.meta) return;
        const meta = $dataMap.meta;
        const rawLights = meta.worldLights || meta.luces || meta.lights;
        if (!rawLights) return;

        try {
            setNoteLights(typeof rawLights === 'string' ? JSON.parse(rawLights) : rawLights);
        } catch (e) {
            PERPLO.Diagnostics.warn('WORLD', 'las luces de la nota del mapa ' + $gameMap.mapId() + ' no se pueden leer (JSON): ' + e.message);
        }
    }
    // the player's light of world.json, unless the map's profile says «playerLight»: false
    function setupPlayerLight() {
        const data = Time.data(), pl = data && data.playerLight;
        const id = (typeof $dataMap !== 'undefined' && $dataMap && $dataMap.meta && ($dataMap.meta.worldProfile || $dataMap.meta.perfil)) || 'exterior_normal';
        const prof = data && data.profiles && data.profiles[String(id).trim()];
        setPlayerLight(pl && pl.enabled && !(prof && prof.playerLight === false) ? pl : null);
    }

    // Every light of the map now, with where it comes from (for PERPLO F7's preview, which shows and changes them): the note's
    // ({kind: 'note', index}), the events' ({kind: 'event', eventId, page, index: its line in the page, text}) and the player's;
    // a character's light where the character is. Another plugin's and the temporary ones are not listed (nothing to edit).
    function sources() {
        const out = [];
        noteLights.forEach((light, key) => out.push({ key, kind: 'note', index: Number(key.slice(5)), light }));
        if (hasMap()) {
            eventLights.forEach((light, eventId) => {
                const ev = shownEvent(eventId);
                if (ev) out.push(Object.assign({ key: light.id, kind: 'event', eventId, light: onCharacter(light, ev) }, eventSources.get(eventId)));
            });
            if (playerLight && typeof $gamePlayer !== 'undefined' && $gamePlayer) out.push({ key: 'player_light', kind: 'player', light: onCharacter(playerLight, $gamePlayer) });
        }
        return out;
    }

    if (typeof Game_Map !== 'undefined') {
        wrap(Game_Map.prototype, 'setup', prev => function (mapId) {
            prev.apply(this, arguments);
            clear();
            scanMapMeta();
            scanEvents();
            setupPlayerLight();
        });
    }

    if (typeof Game_Event !== 'undefined') {
        wrap(Game_Event.prototype, 'setupPage', prev => function () {
            prev.apply(this, arguments);
            inspectEvent(this);
        });
    }

    return {
        addLight,
        removeLight,
        setNoteLights,
        rebuild,
        addTemp,
        flash,
        provide,
        setShown: on => { shown = on !== false; },
        shown: () => shown,
        MAX_DYNAMIC,
        setPlayerLight,
        setupPlayerLight,
        parseComment,
        inspectEvent,
        scanEvents,
        scanMapMeta,
        sources,
        clear,
        getVisibleLights,
        newFrame,
        collect,
        tempCount: () => tempLights.size,
        fade: (inMs, outMs) => { if (inMs !== undefined) FADE.in = Math.max(0, Number(inMs) || 0); if (outMs !== undefined) FADE.out = Math.max(0, Number(outMs) || 0); return { in: FADE.in, out: FADE.out }; },
        getMetrics: () => Object.assign({}, metrics)
    };
});

// ---- mv/render.js
// WebGL lighting renderer using Technique B (§14 of ARQUITECTURA.md):
// - Procedural light textures generated once per kind and gradient (0.9.0: Lights.paintTexture, shared with PERPLO F7).
// - Fixed RenderTexture matching screen resolution (Graphics.width x Graphics.height).
// - Zero allocations per frame: dynamic sprite pool with blendMode = ADD.
// - Fullscreen mask sprite overlaid onto the map scene with blendMode = MULTIPLY.
// - Layer order (D4): the map (_baseSprite) → MV's weather → the light → SAOR DOMINA's layer (damage numbers, sparks, F1) → pictures →
//   flash and fade. DOMINA puts its layer before the weather, so it is moved above the light here (DOMINA is not changed).
// - The darkness is the ambient color × intensity (mv/environment), never below world.json «ambient.minBrightness» (plus the player's
//   «Noches» option, mv/options). MV's tone gray takes the ambient and the lights towards gray too (core/lights toneTint).
// - The player's «Calidad de las luces» Baja: the texture at half resolution and at most 32 lights, the nearest to the middle.
// - A light with «glow» (a spell's) also shines over the picture: the same shape added on top of the darkened map (ADD), so it is
//   seen by day too; the mask alone can only give back the map's own brightness. Its own sprites, a pool of this layer's.
// - Memory (0.6.0): every map makes a new layer, and a layer owns nothing that has to be freed. The render texture is ONE for the
//   whole game (one map is drawn at a time; made again only when the screen or the quality changes) and the two listeners of the
//   WebGL context are put on the canvas ONCE. Before, each layer made its own texture and its own listeners and never let go of
//   them: the listeners kept the layer, and through it the whole spriteset of every map visited (measured: +1 render texture of
//   the screen's size, +2 listeners and about 0.4 MB of heap per map loaded, for ever).
// - Once a frame: the layer has no update() (MV would call it as a child of the spriteset, and the spriteset called it again
//   after its own update: the lights were worked out and drawn twice a frame). The spriteset calls refresh() when it has
//   finished, with the camera where the frame leaves it.
PERPLO.Core.define('wc/render', ['wc/registry', 'wc/environment', 'wc/time', 'wc/lights', 'wc/options', 'wc/profiles'], function (Registry, Env, Time, Lights, Options, Profiles) {

    // The game's one render texture and context state (see «Memory» above)
    const shared = { rt: null, width: 0, height: 0, resolution: 0, lost: false, hooked: false };
    // The mask is wider than the screen by this much on each side: MV's shake moves the map by up to twice its power, and the
    // edge it leaves used to show the map without its light (128 px covers a power of 64)
    const MARGIN = 128;
    function target(width, height, resolution) {
        if (!shared.rt || shared.width !== width || shared.height !== height || shared.resolution !== resolution) {
            if (shared.rt) shared.rt.destroy(true);
            shared.rt = PIXI.RenderTexture.create(width, height, PIXI.SCALE_MODES.LINEAR, resolution);
            shared.width = width; shared.height = height; shared.resolution = resolution;
        }
        return shared.rt;
    }
    // WebGL context loss resilience (§20 of ARQUITECTURA.md): nothing is drawn while it is lost; back, a new texture
    function hookContext() {
        if (shared.hooked || !Graphics._renderer || !Graphics._renderer.view) return;
        shared.hooked = true;
        const canvas = Graphics._renderer.view;
        canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); shared.lost = true; }, false);
        canvas.addEventListener('webglcontextrestored', () => {
            shared.lost = false;
            if (shared.rt) { try { shared.rt.destroy(true); } catch (e) { /* its context is gone: nothing left to free */ } }
            shared.rt = null;
            textures.clear(); // (made again on the new context)
        }, false);
    }

    // The lights' pictures, one per kind and gradient (Lights.textureKey), made once and kept for the whole game: the two the game
    // always had at 256 px (a light without a gradient of its own looks as before), the shaped ones at 128 (at most 10 × 11 per kind:
    // core and softness go in tenths). Drawn by Lights.paintTexture, the same that PERPLO F7 shows.
    const textures = new Map();
    function textureOf(key) {
        let tex = textures.get(key);
        if (tex) return tex;
        if (typeof document === 'undefined') return null;
        const size = key.indexOf('|') < 0 ? 256 : 128, canvas = document.createElement('canvas');
        canvas.width = canvas.height = size;
        Lights.paintTexture(canvas.getContext('2d'), size, key);
        tex = PIXI.Texture.fromCanvas(canvas);
        textures.set(key, tex);
        return tex;
    }
    const getRadialTexture = () => textureOf('point');
    const getConeTexture = () => textureOf('cone');

    // The camera in map pixels and PERPLO_CORE's zoom: where the screen's top left corner is, and how much a map pixel is on screen
    function zoomNow() {
        if (typeof PERPLO !== 'undefined' && PERPLO.Core) {
            if (typeof PERPLO.Core.zoom === 'function') return PERPLO.Core.zoom();
            if (typeof PERPLO.Core.require === 'function') {
                try {
                    const mz = PERPLO.Core.require('mv/zoom');
                    if (mz && typeof mz.zoom === 'function') return mz.zoom();
                } catch (e) {}
            }
        }
        return 1.0;
    }
    const camera = () => ({ x: $gameMap.displayX() * $gameMap.tileWidth(), y: $gameMap.displayY() * $gameMap.tileHeight(), zoom: zoomNow() });
    // the low quality's cap: the lights nearest to the middle of the view (only when more are seen than it draws)
    function keepNearest(frame, cx, cy, max) {
        const d = l => (l.x - cx) * (l.x - cx) + (l.y - cy) * (l.y - cy);
        const kept = frame.list.slice(0, frame.n).sort((a, b) => d(a) - d(b));
        for (let i = 0; i < kept.length; i++) frame.list[i] = kept[i];
        frame.n = max;
    }
    // The cone's texture opens 60°; another aperture («span») stretches it across (up to 170°)
    const CONE_TAN = Math.tan(Math.PI / 6);
    const coneStretch = span => Math.tan((Math.min(170, Math.max(5, Number(span) || 60)) * Math.PI) / 360) / CONE_TAN;

    // Custom Layer Container attached to Spriteset_Map
    function LightLayer() {
        this.initialize.apply(this, arguments);
    }
    if (typeof PIXI !== 'undefined') {
        LightLayer.prototype = Object.create(PIXI.Container.prototype);
        LightLayer.prototype.constructor = LightLayer;

        LightLayer.prototype.initialize = function () {
            PIXI.Container.call(this);
            const w = Graphics.width || 816;
            const h = Graphics.height || 624;
            const res = ((Graphics._renderer && Graphics._renderer.resolution) || 1.0) * (Options.low() ? 0.5 : 1);

            hookContext();
            this._rt = target(w + 2 * MARGIN, h + 2 * MARGIN, res); // the game's one texture (shared): this layer only draws into it and shows it
            this._maskSprite = new PIXI.Sprite(this._rt);
            this._maskSprite.position.set(-MARGIN, -MARGIN); // the map shakes with the spriteset: the mask goes with it, and covers the edges it leaves
            this._maskSprite.blendMode = PIXI.BLEND_MODES.MULTIPLY;
            this.addChild(this._maskSprite);
            this._glow = new PIXI.Container(); // the glows, over the darkened map
            this._glowPool = [];
            this._glowIndex = 0;
            this.addChild(this._glow);

            // the ambient: one white sprite over the whole texture, tinted each frame (no shape is drawn again)
            this._ambientBg = new PIXI.Sprite(PIXI.Texture.WHITE);
            // the sprites of the lights: this layer's own (a new map makes a new layer, the old one goes with its sprites)
            this._pool = [];
            this._poolIndex = 0;
            this._lightsContainer = new PIXI.Container();
            this._lightsContainer.position.set(MARGIN, MARGIN); // the lights keep their screen places: the texture starts MARGIN before the screen
            this._lightsContainer.addChild(this._ambientBg);
            this._width = w;
            this._height = h;
            this._resolution = res;
            this._frame = Registry.newFrame(); // this frame's lights, in records that are reused
        };

        // a sprite of the pool for one light this frame; a new one only when more lights are seen than ever before (it stays in the
        // container, hidden when not used: nothing is added or taken away per frame)
        LightLayer.prototype.acquireSprite = function (texture) {
            if (this._poolIndex < this._pool.length) {
                const sp = this._pool[this._poolIndex++];
                sp.texture = texture;
                sp.visible = true;
                return sp;
            }
            const sp = new PIXI.Sprite(texture);
            sp.anchor.set(0.5, 0.5);
            sp.blendMode = PIXI.BLEND_MODES.ADD;
            this._lightsContainer.addChild(sp);
            this._pool.push(sp);
            this._poolIndex++;
            return sp;
        };

        LightLayer.prototype.resetPool = function () {
            for (let i = 0; i < this._pool.length; i++) this._pool[i].visible = false;
            this._poolIndex = 0;
            for (let i = 0; i < this._glowPool.length; i++) this._glowPool[i].visible = false;
            this._glowIndex = 0;
        };
        // a glow sprite for one light this frame (the same reuse as acquireSprite)
        LightLayer.prototype.acquireGlow = function (texture) {
            let sp = this._glowPool[this._glowIndex];
            if (!sp) {
                sp = new PIXI.Sprite(texture);
                sp.anchor.set(0.5, 0.5);
                sp.blendMode = PIXI.BLEND_MODES.ADD;
                this._glow.addChild(sp);
                this._glowPool.push(sp);
            }
            this._glowIndex++;
            sp.texture = texture;
            sp.visible = true;
            return sp;
        };

        // Once a frame, from the spriteset when its own update is over (not «update»: see «Once a frame» above)
        LightLayer.prototype.refresh = function () {
            if (!Graphics._renderer || !Graphics.isWebGL() || shared.lost) return;
            const renderer = Graphics._renderer;

            // Handle screen resize & CRT pixel scaling / resolution change (§19, §61-62), and the player's quality: the one texture
            // is made again only when one of them changes (and after the context came back)
            const gw = Graphics.width, gh = Graphics.height;
            const res = (renderer.resolution || 1.0) * (Options.low() ? 0.5 : 1);
            this._width = gw;
            this._height = gh;
            this._resolution = res;
            const rt = target(gw + 2 * MARGIN, gh + 2 * MARGIN, res);
            if (this._rt !== rt) {
                this._rt = rt;
                this._maskSprite.texture = rt;
            }

            // 1. The ambient color (never darker than the minimum: the profile's own if it has one, else the world's)
            const amb = Env.peek(), data = Time.data(), gray = $gameScreen.tone()[3];
            const floor = Math.round(255 * Profiles.floorOf(amb, data && data.ambient && data.ambient.minBrightness, Options.nightBoost()));
            const r = Math.max(floor, Math.round(amb.rgb[0] * amb.intensity));
            const g = Math.max(floor, Math.round(amb.rgb[1] * amb.intensity));
            const b = Math.max(floor, Math.round(amb.rgb[2] * amb.intensity));
            this._ambientBg.tint = Lights.toneTint([r, g, b], gray);
            this._ambientBg.position.set(-MARGIN, -MARGIN);
            this._ambientBg.width = this._width + 2 * MARGIN;
            this._ambientBg.height = this._height + 2 * MARGIN;

            // 2. Camera bounds and zoom
            const zoom = zoomNow(), camX = $gameMap.displayX() * $gameMap.tileWidth(), camY = $gameMap.displayY() * $gameMap.tileHeight();
            const camW = this._width / zoom;
            const camH = this._height / zoom;

            // 3. Collect visible lights (into this layer's records: nothing is made per light)
            const margin = MARGIN / zoom; // the lights of the margin too: the mask shows them where the shake takes it
            const frame = Registry.collect(this._frame, camX - margin, camY - margin, camW + 2 * margin, camH + 2 * margin, 128);
            if (Options.low() && frame.n > Options.MAX_LOW) keepNearest(frame, camX + camW / 2, camY + camH / 2, Options.MAX_LOW);

            // 4. Populate light sprites from pool
            this.resetPool();

            for (let i = 0; i < frame.n; i++) {
                const l = frame.list[i];
                const tex = textureOf(Lights.textureKey(l));
                const sp = this.acquireSprite(tex);
                const size = tex.width || 256;

                const screenX = (l.x + (l.ox || 0) - camX) * zoom; // (ox, oy: its sway this frame)
                const screenY = (l.y + (l.oy || 0) - camY) * zoom;
                const scale = (l.radius * 2 * zoom) / size;

                sp.position.set(screenX, screenY);
                sp.tint = Lights.toneTint(l.rgb, gray);
                sp.alpha = l.intensity;
                if (l.type === 'cone') {
                    sp.scale.set(scale, scale * coneStretch(l.span));
                    sp.rotation = ((Number.isFinite(l.angle) ? l.angle : 90) * Math.PI) / 180;
                } else if (l.type === 'rect') { // (a zone: its width and height, not its radius)
                    sp.scale.set(((l.width || l.radius * 2) * zoom) / size, ((l.height || l.radius * 2) * zoom) / size);
                    sp.rotation = 0;
                } else {
                    sp.scale.set(scale, scale * (l.squash || 1));
                    sp.rotation = 0;
                }
                if (l.glow > 0) {
                    const gs = this.acquireGlow(tex);
                    gs.position.set(screenX, screenY);
                    gs.scale.set(sp.scale.x, sp.scale.y);
                    gs.rotation = sp.rotation;
                    gs.tint = sp.tint;
                    gs.alpha = l.intensity * l.glow;
                }
            }

            // 5. The ambient and the lights, in one render into the texture
            renderer.render(this._lightsContainer, this._rt, true);
        };

        // (the texture is the game's, not this layer's: it stays)
        LightLayer.prototype.destroy = function (options) {
            this._lightsContainer.destroy({ children: true }); // (drawn into the texture, not a child: it goes by hand)
            PIXI.Container.prototype.destroy.call(this, options);
        };
    }

    // Inject into Spriteset_Map
    if (typeof Spriteset_Map !== 'undefined') {
        const createLowerLayerPrev = Spriteset_Map.prototype.createLowerLayer;
        Spriteset_Map.prototype.createLowerLayer = function () {
            createLowerLayerPrev.apply(this, arguments);
            if (!this._worldLightLayer && Graphics.isWebGL()) {
                this._worldLightLayer = new LightLayer();
                // D4: just above the weather (or the map), and DOMINA's layer moved above the light
                const below = this._weather && this.children.includes(this._weather) ? this._weather : this._baseSprite;
                this.addChildAt(this._worldLightLayer, this.getChildIndex(below) + 1);
                if (this._saorLayer && this.children.includes(this._saorLayer) && this.getChildIndex(this._saorLayer) < this.getChildIndex(this._worldLightLayer)) {
                    this.setChildIndex(this._saorLayer, this.getChildIndex(this._worldLightLayer));
                }
            }
        };

        const updatePrev = Spriteset_Map.prototype.update;
        Spriteset_Map.prototype.update = function () {
            updatePrev.apply(this, arguments);
            if (this._worldLightLayer) {
                this._worldLightLayer.refresh();
            }
        };

        const terminatePrev = Spriteset_Map.prototype.terminate;
        if (terminatePrev) {
            Spriteset_Map.prototype.terminate = function () {
                if (this._worldLightLayer) {
                    this._worldLightLayer.destroy({ children: true });
                    this._worldLightLayer = null;
                }
                terminatePrev.apply(this, arguments);
            };
        }
    }

    return {
        LightLayer,
        camera,
        getRadialTexture,
        getConeTexture,
        // what the game holds on the graphics card for the lights (for the checks: it must not grow with the maps visited)
        gpu: () => ({ target: shared.rt ? shared.width + 'x' + shared.height + '@' + shared.resolution : null, hooked: shared.hooked, lost: shared.lost, textures: textures.size })
    };
});

// ---- mv/time.js
// The world's clock in the game. It runs only while there is a game (from a new game or a load until the title), once per frame
// (SceneManager.updateMain), with the real time of the frame. It stops while any reason holds: the automatic ones of world.json
// («pause»: a menu, a message, an event, the window without the focus, a change of map; any screen that is not the map stops it
// always) and the ones other systems ask for by name (pause('CINEMATICA') … resume('CINEMATICA')); those are kept in the save.
// The save keeps plain data in $gameSystem._perploWorld: the total, the speed, the mode, the offset, the reasons and what each
// rule already did. Each change of minute: the rules (core/rules), and the events time:minute, time:hour, time:dayChanged;
// a jump also says time:jumped. Common events of the rules wait in a queue (MV keeps only one reserved at a time).
PERPLO.Core.define('wc/time', ['wc/clock', 'wc/rules', 'wc/schema', 'wc/lights'], function (Clock, Rules, Schema, Lights) {
    const winObj = typeof window !== 'undefined' ? window : globalThis;
    let data = Schema.defaults(), errors = [], told = false;
    let active = false, last = 0, lastSystem = -1e9, minuteSeen = -1;
    const queue = [];
    const state = () => (typeof $gameSystem !== 'undefined' && $gameSystem && $gameSystem._perploWorld) || null;
    const log = (kind, text) => { if (winObj.PERPLO && PERPLO.Diagnostics) PERPLO.Diagnostics[kind]('WORLD', text); };

    // ---- data/perplo/world.json, read once (desktop: at once, from the project's folder; also inside PERPLO F7's pages, where the
    // main module is PERPLO F7's; browser: with the database)
    function take(raw) { const n = Schema.normalize(raw); data = n.data; errors = n.errors; Lights.setMacros(data.macros); } // (the light macros are templates from here on)
    if (typeof Utils !== 'undefined' && Utils.isNwjs()) {
        try {
            const fs = require('fs'), path = require('path');
            const base = winObj.PERPLO_PROJECT_ROOT || winObj.SAOR_DOMINA_ROOT || (process.mainModule ? path.dirname(process.mainModule.filename) : process.cwd());
            const file = path.join(base, Schema.FILE);
            if (fs.existsSync(file)) take(JSON.parse(fs.readFileSync(file, 'utf8')));
        } catch (e) { errors = [Schema.FILE + ' no se pudo leer: ' + e.message + ' (se usan los valores por defecto)']; }
    } else if (typeof DataManager !== 'undefined') {
        const loadDatabase = DataManager.loadDatabase;
        DataManager.loadDatabase = function () {
            loadDatabase.apply(this, arguments);
            const xhr = new XMLHttpRequest();
            xhr.open('GET', Schema.FILE);
            xhr.overrideMimeType('application/json');
            xhr.onload = () => { if (xhr.status < 400) { try { take(JSON.parse(xhr.responseText)); } catch (e) { errors = [Schema.FILE + ': ' + e.message]; } } };
            xhr.send();
        };
    }
    function tell() { // the problems of world.json, once, when a game starts (in test play they are also in the console)
        if (told) return;
        told = true;
        errors.forEach(e => log('warn', e));
    }

    // ---- the clock's state in the save
    function fresh() {
        const c = data.clock;
        return { schema: 1, total: Clock.totalOf(c.startDay, Clock.parseTime(c.startTime)), speed: c.speed, mode: c.mode, offset: c.systemOffset, reasons: {}, fired: {} };
    }
    function systemNow(s) { return Clock.systemTotal(new Date(), s.offset); }
    // a game starts (new or loaded): the clock runs from here; the rules of a range take the state of this hour
    function begin(loaded) {
        if (!$gameSystem) return;
        if (!state()) $gameSystem._perploWorld = fresh(); // (a save from before this plugin: the world starts as for a new game)
        const s = state();
        active = true; last = 0; lastSystem = -1e9; minuteSeen = Math.floor(s.total); queue.length = 0;
        if (s.mode === 'system') move(s, systemNow(s), true); // (the hours that passed while nobody played: a jump)
        else apply(Rules.step(data.rules, s.total, s.total, s.fired, false, true), s);
        tell();
        PERPLO.Events.emit(loaded ? 'time:loaded' : 'time:started', now());
    }

    // ---- why the clock is stopped now: the automatic reasons and the named ones
    function autoReasons() {
        const p = data.clock.pause, scene = SceneManager._scene, out = [];
        if (!(scene instanceof Scene_Map)) out.push(scene instanceof Scene_MenuBase ? (p.menu ? 'MENU' : null) : 'SCREEN');
        else {
            if (p.message && $gameMessage.isBusy()) out.push('MESSAGE');
            if (p.event && $gameMap.isEventRunning()) out.push('EVENT');
            if (p.transfer && $gamePlayer.isTransferring()) out.push('TRANSFER');
        }
        if (p.blur && typeof document !== 'undefined' && !document.hasFocus()) out.push('BLUR');
        return out.filter(Boolean);
    }
    const reasons = () => (state() ? Object.keys(state().reasons).concat(active ? autoReasons() : []) : []);
    const named = s => { for (const k in s.reasons) if (k) return true; return false; }; // (without making a list: asked every frame)
    // the same as «reasons().length > 0», without making lists
    function stopped(s) {
        if (named(s)) return true;
        const p = data.clock.pause, scene = SceneManager._scene;
        if (!(scene instanceof Scene_Map)) return !(scene instanceof Scene_MenuBase) || p.menu;
        return (p.message && $gameMessage.isBusy()) || (p.event && $gameMap.isEventRunning()) || (p.transfer && $gamePlayer.isTransferring()) ||
            (p.blur && typeof document !== 'undefined' && !document.hasFocus());
    }

    // ---- each frame
    function tick() {
        const t = performance.now(), ms = last ? t - last : 0;
        last = t;
        if (!active || !state()) return;
        const s = state();
        if (queue.length && $gameTemp && !$gameTemp.isCommonEventReserved()) $gameTemp.reserveCommonEvent(queue.shift());
        if (s.mode === 'system') {
            if (t - lastSystem < 1000) return; // (the computer's hour, read once a second)
            lastSystem = t;
            if (named(s)) return; // (only the named reasons stop the computer's hour; it keeps going meanwhile)
            return move(s, systemNow(s));
        }
        if (stopped(s)) return;
        move(s, s.total + Clock.gameStep(ms, data.clock.minutesPerSecond, s.speed));
    }
    // the clock goes to `to`: the rules of what it went through, and the events when the minute changes
    function move(s, to, forced) {
        const from = s.total, jump = forced || Clock.isJump(from, to, data.clock.jumpDays);
        s.total = Math.max(0, to);
        if (!jump && Math.floor(s.total) === minuteSeen) return;
        apply(Rules.step(data.rules, from, s.total, s.fired, jump, false), s);
        const a = Clock.split(from), b = Clock.split(s.total);
        minuteSeen = Math.floor(s.total);
        if (jump) PERPLO.Events.emit('time:jumped', { from: Object.assign(a, { time: Clock.format(a.minuteOfDay) }), to: now() });
        PERPLO.Events.emit('time:minute', now()); // (one per frame at most: at a high speed, minutes in between are not each told)
        if (a.hour !== b.hour || a.day !== b.day) PERPLO.Events.emit('time:hour', now());
        if (a.day !== b.day) PERPLO.Events.emit('time:dayChanged', now());
    }
    function apply(result, s) {
        s.fired = result.fired;
        result.states.forEach(st => $gameSwitches.setValue(st.switch, st.value));
        result.actions.forEach(({ id, action: a }) => {
            if (a.switch !== undefined) $gameSwitches.setValue(a.switch, a.value);
            else if (a.variable !== undefined) $gameVariables.setValue(a.variable, a.set !== undefined ? a.set : ($gameVariables.value(a.variable) || 0) + a.add);
            else if (a.commonEvent !== undefined) { if ($dataCommonEvents[a.commonEvent]) queue.push(a.commonEvent); else log('warn', 'la regla «' + id + '» llama al evento común ' + a.commonEvent + ', que no existe'); }
            else if (a.emit !== undefined) PERPLO.Events.emit('world:rule', { rule: id, name: a.emit, time: now() });
        });
    }

    // ---- what is public (PERPLO.World.time): reading never changes anything; the changes say so in their name
    function now() {
        const s = state(), t = Clock.split(s ? s.total : 0);
        return Object.assign(t, { time: Clock.format(t.minuteOfDay), mode: s ? s.mode : data.clock.mode, speed: s ? s.speed : data.clock.speed, paused: reasons().length > 0, phase: null });
    }
    const need = () => { if (!state()) throw new Error('PERPLO.World.time: no hay partida (empieza con una partida nueva o cargada)'); return state(); };
    // HH:MM later today, or tomorrow; with a day, that day. A jump: only its end counts (core/rules).
    function setTime(hour, minute, day) {
        const s = need(), m = (Number(hour) | 0) * 60 + (Number(minute) | 0);
        if (!(m >= 0 && m < Clock.DAY)) throw new Error('PERPLO.World.time.setTime: hora no válida ' + hour + ':' + minute);
        const to = Clock.nextAt(s.total, m, day);
        if (s.mode === 'system') { s.offset += to - s.total; lastSystem = -1e9; }
        move(s, to, true);
    }
    function addMinutes(n) {
        const s = need(), to = s.total + Number(n || 0);
        if (s.mode === 'system') { s.offset += to - s.total; lastSystem = -1e9; }
        move(s, to, true);
    }
    const api = {
        now,
        getHour: () => now().hour, getMinute: () => now().minute, getDay: () => now().day,
        getPhase: () => null, // (the day phases come in phase 2)
        getSpeed: () => now().speed, getMode: () => now().mode,
        isPaused: () => reasons().length > 0, reasons,
        setTime, addMinutes,
        setSpeed(x) { const v = Number(x); if (!(v >= 0 && v <= 1000)) throw new Error('PERPLO.World.time.setSpeed: entre 0 y 1000'); need().speed = v; },
        setMode(mode) {
            if (mode !== 'game' && mode !== 'system') throw new Error('PERPLO.World.time.setMode: «game» o «system»');
            const s = need();
            if (s.mode === mode) return;
            s.mode = mode;
            if (mode === 'system') { lastSystem = -1e9; move(s, systemNow(s), true); }
        },
        pause(reason) { need().reasons[String(reason || 'API').toUpperCase()] = true; },
        resume(reason) { delete need().reasons[String(reason || 'API').toUpperCase()]; },
        format: Clock.format,
        errors: () => errors.slice(),
        data: () => data,
        // world.json's contents not saved yet (PERPLO F7's preview): read as the file would be; gives its problems
        reload(raw) { take(raw); return errors.slice(); }
    };

    // ---- into MV
    const wrap = (owner, method, make) => { if (typeof owner !== 'undefined' && owner) owner[method] = make(owner[method]); };
    if (typeof SceneManager !== 'undefined') wrap(SceneManager, 'updateMain', prev => function () { try { tick(); } catch (e) { log('error', 'el reloj falló: ' + e.message); } return prev.apply(this, arguments); });
    if (typeof DataManager !== 'undefined') {
        wrap(DataManager, 'setupNewGame', prev => function () { prev.apply(this, arguments); $gameSystem._perploWorld = fresh(); begin(false); });
        wrap(DataManager, 'extractSaveContents', prev => function () { prev.apply(this, arguments); begin(true); });
    }
    if (typeof Scene_Title !== 'undefined') wrap(Scene_Title.prototype, 'start', prev => function () { active = false; return prev.apply(this, arguments); });

    return api;
});

// ---- boot.js
// In the game (not in the tests): the clock and its commands switched on, and PERPLO.World, the only public part. Other plugins ask
// PERPLO.World.time and listen with PERPLO.World.events.on('time:hour', fn) (the same as PERPLO.Events); they never read the
// computer's hour themselves.
(function () {
    'use strict';
    if (typeof Game_Map === 'undefined') return;
    const Time = PERPLO.Core.require('wc/time');
    PERPLO.Core.require('wc/commands');
    const CAPS = ['world.time', 'world.time.systemClock', 'world.time.rules', 'world.phases', 'world.profiles', 'world.ambient', 'world.lights', 'world.registry', 'world.render', 'world.debug', 'world.options', 'world.preview', 'world.lights.dynamic', 'world.lights.macros', 'world.lights.shapes'];
    PERPLO.World = {
        VERSION: '0.9.1',
        API_VERSION: 1,
        supports: cap => CAPS.includes(cap),
        time: Time,
        ambient: PERPLO.Core.require('wc/environment'),
        registry: PERPLO.Core.require('wc/registry'),
        render: PERPLO.Core.require('wc/render'),
        debug: PERPLO.Core.require('wc/debug'),
        options: PERPLO.Core.require('wc/options'),
        preview: PERPLO.Core.require('wc/preview'),
        events: { on: (type, fn) => PERPLO.Events.on(type, fn), off: (type, fn) => PERPLO.Events.off(type, fn) },
        clock: PERPLO.Core.require('wc/clock'),
        schema: PERPLO.Core.require('wc/schema'),
        phases: PERPLO.Core.require('wc/phases'),
        profiles: PERPLO.Core.require('wc/profiles'),
        lights: PERPLO.Core.require('wc/lights')
    };
    PERPLO.provide('PERPLO_WORLD_CORE', '0.9.1', 1, CAPS);
})();
