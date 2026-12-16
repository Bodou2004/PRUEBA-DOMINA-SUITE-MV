//=============================================================================
// PERPLO_CRT.js
//=============================================================================

/*:
 * @plugindesc [v1.0] Filtro CRT para PERPLO_MENU_CORE
 * @author PERPLO™
 *
 * @help
 * PERPLO_CRT · un filtro de pantalla de tubo, cómodo y configurable.
 *
 * Curvatura suave que se nota en las esquinas, scanlines finas, una máscara
 * de fósforo casi imperceptible, caída de luz hacia los bordes y, si se quiere,
 * una separación de color mínima. Todo se ajusta desde Opciones → Vídeo
 * (PERPLO_MENU_CORE) y cada parte se puede apagar sin apagar el resto.
 *
 * Dónde ponerlo: en js/plugins/, DESPUÉS de PERPLO_CORE y PERPLO_MENU_CORE.
 * Necesita PERPLO_CORE (guarda sus ajustes en config.rpgsave) y PERPLO_MENU_CORE
 * (sus filas en Vídeo); sin PERPLO_MENU_CORE funciona igual, con valores por
 * defecto y la API:
 *
 *   PERPLO.CRT.getState()            el estado
 *   PERPLO.CRT.setEnabled(true)      encender / apagar
 *   PERPLO.CRT.setPreset('normal')   'soft' (Suave) o 'normal'
 *   PERPLO.CRT.setIntensity(50)      0 a 100
 *   PERPLO.CRT.setCurvature('soft')  'none', 'soft' o 'normal'
 *   PERPLO.CRT.setScanlines('soft')  'none', 'soft' o 'normal'
 *   PERPLO.CRT.setVignette('soft')   'none', 'soft' o 'normal'
 *   PERPLO.CRT.setMask('soft')       'none' o 'soft'
 *   PERPLO.CRT.setColorSeparation('none')   'none' o 'min'
 *   PERPLO.CRT.setPixelScaling('sharp')     'sharp' (nítido) o 'soft'
 *   PERPLO.CRT.refresh()             vuelve a aplicarlo todo
 *
 * Para apagarlo del todo: Opciones → Vídeo → CRT → Desactivado, o quitar el
 * plugin de la lista. Código fuente y documentación: carpeta PERPLO_CRT.
 */
// GENERATED from src/ by build.js - DO NOT EDIT. Sources sha256 ee34a93562f166022a4f11caf4007f520d1554a83036754a23a21809367aa926
(function () {
'use strict';
// ---- src/core/Registry.js
// A tiny module registry: every file of src/ registers itself with define(name, deps, factory) and the build puts them in
// order inside one plugin. A module is built the first time somebody asks for it.
var PERPLO_CRT = (function () {
  const mods = new Map(), built = new Map();
  function define(name, deps, factory) { mods.set(name, { deps, factory }); }
  function require(name) {
    if (built.has(name)) return built.get(name);
    const m = mods.get(name);
    if (!m) throw new Error('PERPLO_CRT: falta el módulo «' + name + '»');
    const value = m.factory.apply(null, m.deps.map(require));
    built.set(name, value);
    return value;
  }
  return { define, require };
})();

// ---- src/config/defaults.js
// Every number the plugin works with, in one place. Nothing here is scattered through the code: to calibrate the look,
// change the levels and the caps; to change what an option starts as, change `options`.
PERPLO_CRT.define('config/defaults', [], function () {
  const freeze = o => Object.freeze(o);
  return freeze({
    // The keys of PERPLO.Config (config.rpgsave) and what each one is until the player chooses.
    keys: freeze({ mode: 'crt', intensity: 'crtIntensity', curve: 'crtCurve', scan: 'crtScan', edges: 'crtEdges', mask: 'crtMask', color: 'crtColor', pixels: 'pixelScale' }),
    options: freeze({ mode: 'soft', intensity: 50, curve: 'soft', scan: 'soft', edges: 'soft', mask: 'soft', color: 'none', pixels: 'sharp' }),
    // «Intensidad CRT»: 0 to 100 %; `base` is the value at which the presets are exactly as written below.
    intensity: freeze({ min: 0, max: 100, step: 10, base: 50 }),
    // What each level of each part means (shader units). The intensity multiplies them (intensity / base) and `caps`
    // stops them: however high the slider, the picture stays comfortable.
    levels: freeze({
      curve: freeze({ none: 0, soft: 0.006, normal: 0.014 }),  // how much the corners bend (0 = flat); also what the edges give up of the picture
      scan: freeze({ none: 0, soft: 0.22, normal: 0.40 }),     // how dark the gap between two scanlines gets
      vig: freeze({ none: 0, soft: 0.12, normal: 0.24 }),      // how dark the corners get
      mask: freeze({ none: 0, soft: 0.05 }),                   // the phosphor columns (very faint)
      chroma: freeze({ none: 0, min: 0.6 })                    // colour split at the corners, in device pixels
    }),
    caps: freeze({ curve: 0.025, scan: 0.55, vig: 0.38, mask: 0.09, chroma: 1.2 }),
    // The presets are combinations of levels, not a multiplier of everything.
    presets: freeze({
      soft: freeze({ curve: 'soft', scan: 'soft', edges: 'soft', mask: 'soft', color: 'none' }),
      normal: freeze({ curve: 'normal', scan: 'normal', edges: 'normal', mask: 'soft', color: 'none' })
    }),
    // Scanlines: a line every `minPeriod` device pixels at least (a finer one cannot be drawn evenly); on a big picture
    // (a game pixel is that many device pixels or more) one line per game row.
    scanlines: freeze({ minPeriod: 3 }),
    // The picture is drawn at the resolution it is shown at (device pixels per game pixel), in thousandths (so the canvas matches the screen to the pixel), between 1 and max.
    resolution: freeze({ max: 3, step: 0.001 }),
    // The canvas is drawn on the screen with this `image-rendering`: sharp = no blur, soft = the browser's smoothing.
    pixels: freeze({ sharp: 'pixelated', soft: 'auto' })
  });
});

// ---- src/core/CRTMath.js
// The small maths of the plugin, with no PIXI and no RPG Maker, so it can be checked outside the game. `warp` and
// `scanPeriod` are the same formulas crt.frag uses.
PERPLO_CRT.define('core/CRTMath', [], function () {
  const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

  // Where the picture is read for the point (u, v) of the screen (both 0..1) with curvature k: the centre barely moves
  // and the edges are read a little further in, so the corners bend and nothing outside the picture is ever read
  // (the corner reads exactly its corner; a little of the picture on the edges is given up, evenly).
  function warp(u, v, k) {
    const x = (u - 0.5) * 2, y = (v - 0.5) * 2, f = (1 + k * (x * x + y * y)) / (1 + 2 * k);
    return [x * f * 0.5 + 0.5, y * f * 0.5 + 0.5];
  }

  // Device pixels from one scanline to the next: one game row when a game pixel is big enough, else the finest even one.
  const scanPeriod = (scale, min) => Math.max(min, Math.round(scale));

  return { clamp, warp, scanPeriod };
});

// ---- src/core/CRTPresets.js
// What the options mean: the valid values of each, the presets as combinations, and the shader's numbers for a state.
PERPLO_CRT.define('core/CRTPresets', ['config/defaults', 'core/CRTMath'], function (D, M) {
  const MODES = ['off', 'soft', 'normal'];
  const LEVELS = { curve: ['none', 'soft', 'normal'], scan: ['none', 'soft', 'normal'], edges: ['none', 'soft', 'normal'], mask: ['none', 'soft'], color: ['none', 'min'], pixels: ['sharp', 'soft'] };
  const pick = (value, allowed, fallback) => (allowed.indexOf(value) >= 0 ? value : fallback);

  // Any state, made valid: what is not allowed becomes the default, the intensity is a multiple of its step in its range.
  function sanitize(s) {
    const o = D.options, i = D.intensity, n = Math.round(Number(s.intensity) / i.step) * i.step; // in steps of ten, like the sliders of the menu
    return {
      mode: pick(s.mode, MODES, o.mode),
      intensity: Number.isFinite(n) ? M.clamp(n, i.min, i.max) + 0 : o.intensity,
      curve: pick(s.curve, LEVELS.curve, o.curve), scan: pick(s.scan, LEVELS.scan, o.scan), edges: pick(s.edges, LEVELS.edges, o.edges),
      mask: pick(s.mask, LEVELS.mask, o.mask), color: pick(s.color, LEVELS.color, o.color), pixels: pick(s.pixels, LEVELS.pixels, o.pixels)
    };
  }

  // The parts a preset sets (null for «off»: it leaves them as they are).
  const presetOf = mode => D.presets[mode] || null;

  // The numbers the shader takes for a state, at a given scale (device pixels per game pixel): each part at its level,
  // times the intensity (relative to its base), never beyond its cap. All zero when the CRT is off.
  function shaderValues(state, scale) {
    const s = sanitize(state), L = D.levels, C = D.caps, k = s.mode === 'off' ? 0 : s.intensity / D.intensity.base;
    const part = (value, cap) => M.clamp(value * k, 0, cap);
    return {
      curve: part(L.curve[s.curve], C.curve), scan: part(L.scan[s.scan], C.scan), vig: part(L.vig[s.edges], C.vig),
      mask: part(L.mask[s.mask], C.mask), chroma: part(L.chroma[s.color], C.chroma),
      period: M.scanPeriod(scale, D.scanlines.minPeriod)
    };
  }

  // Whether the filter has anything to do (a CRT «on» with every part at 0 is the same as off: no pass at all).
  const isActive = (state, scale) => { const v = shaderValues(state, scale); return v.curve + v.scan + v.vig + v.mask + v.chroma > 0; };

  return { MODES, LEVELS, sanitize, presetOf, shaderValues, isActive };
});

// ---- src/core/CRTManager.js
// The state of the CRT and its public API (PERPLO.CRT). The state is kept by PERPLO.Config (config.rpgsave, the same
// storage the menu's options use); without it, in memory. Whoever shows or applies the state (the menu, the filter) listens
// with onChange; nothing in here knows about PIXI or the menu.
PERPLO_CRT.define('core/CRTManager', ['config/defaults', 'core/CRTMath', 'core/CRTPresets'], function (D, M, P) {
  const K = D.keys, memory = {}, listeners = [];
  let store = null; // { get(key, default), set(key, value) }: PERPLO.Config

  const NAME_OF = {};
  Object.keys(K).forEach(name => { NAME_OF[K[name]] = name; });
  // (1.0.4) the mode nobody chose yet is the device's: off on a small graphics card (PERPLO_CORE 1.11.0, PERPLO.Perf)
  const def = key => (key === K.mode && typeof PERPLO !== 'undefined' && PERPLO.Perf ? PERPLO.Perf.prefers('crt', D.options.mode) : D.options[NAME_OF[key]]);
  const read = key => (store ? store.get(key, def(key)) : (key in memory ? memory[key] : def(key)));
  let lastOn = null; // the preset it was on before being turned off: turning it on again goes back to it
  function getState() {
    const state = P.sanitize({ mode: read(K.mode), intensity: read(K.intensity), curve: read(K.curve), scan: read(K.scan), edges: read(K.edges), mask: read(K.mask), color: read(K.color), pixels: read(K.pixels) });
    if (state.mode !== 'off') lastOn = state.mode;
    return state;
  }
  const notify = key => listeners.forEach(fn => fn(key));
  // Writes one part (a valid value only) and says it changed (the PERPLO.Config store says it by itself).
  function write(name, value) {
    const key = K[name], next = P.sanitize(Object.assign(getState(), { [name]: value }))[name];
    if (store) store.set(key, next); else { memory[key] = next; notify(key); }
  }

  const api = {
    getState,
    // Off and on again keeps the parts as the player left them: only the mode changes.
    setEnabled(on) { const now = getState().mode; write('mode', on ? (now === 'off' ? lastOn || D.options.mode : now) : 'off'); },
    // A preset sets its parts together (the options for each part follow it) and can be changed one by one afterwards.
    setPreset(name) {
      const preset = P.presetOf(name);
      if (!preset) return write('mode', 'off');
      write('mode', name);
      Object.keys(preset).forEach(part => write(part, preset[part]));
    },
    setIntensity: n => write('intensity', n),
    setCurvature: v => write('curve', v),
    setScanlines: v => write('scan', v),
    setVignette: v => write('edges', v),
    setMask: v => write('mask', v),
    setColorSeparation: v => write('color', v),
    setPixelScaling: v => write('pixels', v),
    refresh: () => notify(undefined)
  };

  return {
    api, getState,
    // The storage (PERPLO.Config) and who wants to know of a change: (key) with the key that changed, or nothing for «all».
    useStore: s => { store = s; },
    onChange: fn => { listeners.push(fn); },
    notify
  };
});

// ---- src/render/PixelScaling.js
// Sharp pixels and the resolution the picture is drawn at. RPG Maker draws its canvas at 816 x 624 and the browser stretches
// it to the window with a smoothing filter (bilinear): that is the blur of full screen. Two things are done here:
//   - `image-rendering` of the canvas (sharp = pixelated: no smoothing when it is stretched);
//   - with the CRT on, the picture is drawn at the resolution it is shown at (PIXI renderer.resolution), so the scanlines
//     and the mask are made of real screen pixels and the browser does not stretch anything.
PERPLO_CRT.define('render/PixelScaling', ['config/defaults', 'core/CRTMath'], function (D, M) {
  // Device pixels per game pixel: the scale it is shown at times the screen pixel ratio, in thousandths, between 1 and max.
  // Only when it is drawn at screen resolution (the CRT on): else it is MV own 1.
  function resolutionFor(realScale, ratio, drawn) {
    if (!drawn) return 1;
    const r = (realScale || 1) * (ratio || 1), step = D.resolution.step;
    return M.clamp(Math.round(r / step) * step, 1, D.resolution.max);
  }

  const css = mode => D.pixels[mode] || D.pixels.sharp;

  // Gives PIXI renderer another resolution; MV own resize (which comes right after) draws the canvas at it. The root
  // render target keeps its size unless told it changed, so it is told. Returns whether anything changed.
  function setResolution(renderer, r) {
    if (!renderer || renderer.resolution === r) return false;
    renderer.resolution = r;
    const root = renderer.rootRenderTarget;
    if (root) { root.resolution = r; root.size.width = 0; }
    return true;
  }

  return { resolutionFor, css, setResolution };
});

// ---- src/render/PixiFilterFix.js
// A bug of PIXI 4.5: the filter textures are kept in a pool by size, and a texture handed back is looked up by its size times its
// resolution, which for a resolution like 1.73 is 2047.9999999999998 instead of 2048: no pool, and a TypeError in the middle
// of the frame. The key is rounded here (only that: the rest of PIXI is as it is). It matters as soon as the picture is drawn
// at the resolution of the screen, which is what the scanlines need.
PERPLO_CRT.define('render/PixiFilterFix', [], function () {
  // The pool key of a render target: its size in device pixels, whole.
  const poolKey = target => ((Math.round(target.size.width * target.resolution) & 0xFFFF) << 16) | (Math.round(target.size.height * target.resolution) & 0xFFFF);

  // MV's PIXI does not export FilterManager: it is found through the renderer's own (so this runs once there is one).
  function install(renderer) {
    const fm = renderer && renderer.filterManager;
    const manager = (typeof PIXI !== 'undefined' && PIXI.FilterManager && PIXI.FilterManager.prototype) || (fm && Object.getPrototypeOf(fm));
    if (!manager || manager.__perploCrt) return false;
    manager.freePotRenderTarget = function (target) { const key = poolKey(target); (this.pool[key] || (this.pool[key] = [])).push(target); };
    // Every filter is drawn at the resolution of the picture. MV's window layer has its own filter (resolution 1) and
    // clears each window's rectangle with a scissor that PIXI scales by the renderer's resolution: with the CRT drawing
    // at 1.6, the rectangles fell in the wrong place and the windows of a pop-up showed through each other.
    const push = manager.pushFilter;
    manager.pushFilter = function (target, filters) {
      const r = this.renderer.resolution;
      if (filters && filters[0] && filters[0].resolution !== r) filters[0].resolution = r;
      return push.apply(this, arguments);
    };
    manager.__perploCrt = true;
    return true;
  }

  return { install, poolKey };
});

// ---- src/render/CRTFilter.js
// The PIXI filter: created once, and only its uniforms change afterwards (never rebuilt, nothing read back from the GPU).
PERPLO_CRT.define('render/CRTFilter', ['shaders', 'core/CRTPresets'], function (S, P) {
  let filter = null;

  function get() {
    if (filter) return filter;
    filter = new PIXI.Filter(S.vert, S.frag, {
      uSize: { type: 'v2', value: [1, 1] }, uCurve: { type: 'f', value: 0 }, uScan: { type: 'f', value: 0 }, uPeriod: { type: 'f', value: 3 },
      uMask: { type: 'f', value: 0 }, uVig: { type: 'f', value: 0 }, uChroma: { type: 'f', value: 0 }
    });
    filter.padding = 0;
    return filter;
  }

  // The state, the scale (device pixels per game pixel) and the picture size in game pixels.
  function update(state, scale, width, height) {
    const f = get(), v = P.shaderValues(state, scale), u = f.uniforms;
    u.uCurve = v.curve; u.uScan = v.scan; u.uPeriod = v.period; u.uMask = v.mask; u.uVig = v.vig; u.uChroma = v.chroma;
    u.uSize = [Math.floor(width * scale), Math.floor(height * scale)]; // what the canvas really has (the browser cuts the decimals)
    f.resolution = scale;
    return f;
  }

  return { get, update };
});

// ---- src/render/FullscreenFix.js
// F4 and "Pantalla" in the menu are two different roads to full screen in a stock game (F4: the browser full screen of the
// page; the menu: the NW.js window). Here both are the NW.js window, so they end in the same place and the rest (scaling,
// scanlines, the setting) sees one thing. The window tells when it is full screen (or not) whoever asked.
PERPLO_CRT.define('render/FullscreenFix', [], function () {
  const nwWindow = () => { try { return typeof nw !== 'undefined' ? nw.Window.get() : null; } catch (e) { return null; } };

  // onChange(full): called when the window goes to or comes back from full screen.
  function install(onChange) {
    const w = nwWindow();
    if (!w) return false;
    const go = on => { if (on) w.enterFullscreen(); else w.leaveFullscreen(); };
    Graphics._switchFullScreen = () => go(!w.isFullscreen);  // F4
    Graphics._requestFullScreen = () => go(true);
    Graphics._cancelFullScreen = () => go(false);
    w.on('enter-fullscreen', () => onChange(true));
    w.on('leave-fullscreen', () => onChange(false));
    return true;
  }

  return { install, nwWindow };
});

// ---- src/integration/PerploMenuBridge.js
// The bridge with PERPLO_MENU_CORE: the section of Opciones > Video (the own OPTION_PAGES of the menu and PERPLO.Config, no scene of
// its own, nothing of the menu is changed), the parts that follow a preset, and the screen setting that follows F4.
PERPLO_CRT.define('integration/PerploMenuBridge', ['config/defaults', 'core/CRTManager'], function (D, Manager) {
  const K = D.keys;
  let following = false; // the preset is writing its parts: they are not read as the choices of the player

  const on = () => Manager.getState().mode !== 'off';
  const LEVELS3 = [['none', 'No'], ['soft', 'Suaves'], ['normal', 'Normales']];

  // The rows, in the format of the menu. `when`: the advanced ones are there only while the CRT is on.
  const rows = () => [
    { header: 'CRT y escalado' }, // the section of this plugin inside Vídeo (a title: the cursor goes over it)
    { key: K.pixels, label: 'Escalado de píxeles', help: 'Nítido: los píxeles no se emborronan al agrandar la imagen (pantalla completa, F4). Suave: el navegador suaviza la imagen al agrandarla.', values: [['sharp', 'Nítido'], ['soft', 'Suave']], def: D.options.pixels },
    { key: K.mode, label: 'CRT', help: 'Una pantalla de tubo: curvatura suave en las esquinas, scanlines finas y los bordes algo más oscuros. Suave es lo más cómodo; Normal se nota más.', values: [['off', 'Desactivado'], ['soft', 'Suave'], ['normal', 'Normal']], def: D.options.mode },
    { key: K.intensity, label: 'Intensidad CRT', help: 'Cuánto se nota todo el efecto. En 50 % cada preset es tal cual está calibrado.', slider: { min: D.intensity.min, max: D.intensity.max, step: D.intensity.step, unit: '%' }, def: D.options.intensity, when: on },
    { key: K.curve, label: 'Curvatura CRT', help: 'Cuánto se curvan las esquinas. El centro casi no cambia.', values: [['none', 'Ninguna'], ['soft', 'Suave'], ['normal', 'Normal']], def: D.options.curve, when: on },
    { key: K.scan, label: 'Scanlines', help: 'Las líneas finas de la pantalla de tubo. Se calculan con la resolución de tu pantalla: se ven iguales en ventana y en pantalla completa.', values: LEVELS3, def: D.options.scan, when: on },
    { key: K.edges, label: 'Bordes CRT', help: 'Lo oscuro que queda hacia las esquinas. No toca el brillo del juego (eso es la opción Brillo).', values: LEVELS3, def: D.options.edges, when: on },
    { key: K.mask, label: 'Máscara CRT', help: 'Una textura de fósforo casi imperceptible.', values: [['none', 'No'], ['soft', 'Suave']], def: D.options.mask, when: on },
    { key: K.color, label: 'Separación de color', help: 'Un borde de color mínimo hacia las esquinas, no en el centro.', values: [['none', 'No'], ['min', 'Mínima']], def: D.options.color, when: on }
  ];

  // The video page of the menu gets its own section at the end: through the registry of Opciones (PERPLO_MENU_CORE 1.18 or
  // later, «menu.options.register»), or, with an older menu, put at the end of its list of the tab.
  function install() {
    const O = window.PERPLO && PERPLO.Options, all = rows();
    if (O && O.section) return O.has(K.mode) ? false : O.section('video', all[0].header, all.slice(1));
    const core = window.PERPLO && PERPLO.MenuCore, page = core && core.OPTION_PAGES && core.OPTION_PAGES.find(p => p[0] === 'video');
    if (!page || page[2].some(o => o.key === K.mode)) return false;
    page[2].push(...rows());
    return true;
  }

  // The player chose a preset in the menu: its parts follow it. The rows are drawn again when "CRT" changes (the advanced
  // ones come or go with it).
  function onChange(key) {
    if (following) return;
    if (key === K.mode && on()) {
      following = true;
      try { Manager.api.setPreset(Manager.getState().mode); } finally { following = false; }
    }
    if (key === K.mode || key === undefined) redraw();
  }
  function redraw() {
    const s = typeof SceneManager !== 'undefined' && SceneManager._scene, w = s && s._optionsWindow;
    if (!w || !w.refresh) return;
    const i = w.index();
    w.refresh();
    w.select(Math.max(0, Math.min(i, w.maxItems() - 1)));
    if (w.callUpdateHelp) w.callUpdateHelp();
  }

  // F4 (or the button of the window) went to or from full screen: the "Pantalla" of the menu says so too.
  function screenChanged(full) {
    const c = window.PERPLO && PERPLO.Config, v = full ? 'full' : 'window';
    if (c && c.get('screen', 'window') !== v) c.set('screen', v);
  }

  return { install, onChange, screenChanged, rows };
});

// ---- src/integration/RPGMakerMV.js
// The bridge with RPG Maker MV: the filter on the scene, the resolution of the renderer, the snapshots, full screen and the
// storage. Everything MV-specific is here; the rest of the plugin does not touch Graphics.
PERPLO_CRT.define('integration/RPGMakerMV', ['core/CRTManager', 'core/CRTPresets', 'render/CRTFilter', 'render/PixelScaling', 'render/PixiFilterFix', 'render/FullscreenFix', 'integration/PerploMenuBridge'],
function (Manager, P, Filter, Pixels, PixiFix, Fullscreen, Menu) {
  const seen = { on: false };
  let area = null;

  const scale = () => Graphics._realScale || 1;
  const ratio = () => window.devicePixelRatio || 1;
  const wanted = on => Pixels.resolutionFor(scale(), ratio(), on);

  // What depends on the state, applied: the resolution of the picture (MV resizes the canvas when it changes), the sharp or
  // smooth canvas, and the numbers of the filter. Called on every change; cheap when nothing moved.
  function apply() {
    if (!Graphics._renderer) return;
    const s = Manager.getState(), on = P.isActive(s, wanted(true)), r = wanted(on);
    seen.on = on;
    if (Graphics._canvas) Graphics._canvas.style.imageRendering = Pixels.css(s.pixels);
    if (r !== Graphics._renderer.resolution) Graphics._updateAllElements(); // goes through the patched _updateRenderer below
    else refreshFilter(s, r);
  }
  function refreshFilter(s, r) {
    if (seen.on) Filter.update(s || Manager.getState(), r === undefined ? Graphics._renderer.resolution : r, Graphics.width, Graphics.height);
  }

  // The filter goes on the scene (the root of everything drawn: map, HUD, windows) when it is on, and off when it is not.
  function attach(stage) {
    if (!stage) return;
    const f = seen.on ? Filter.get() : null, mine = !!(stage.filters && stage.filters.length === 1 && stage.filters[0] === Filter.get());
    if (f && !mine) {
      area = area || new PIXI.Rectangle(0, 0, 1, 1);
      area.width = Graphics.width;
      area.height = Graphics.height;
      stage.filters = [f];
      stage.filterArea = area; // the whole picture: PIXI does not measure the scene every frame
    } else if (!f && mine) {
      stage.filters = null;
      stage.filterArea = null;
    }
  }

  function install() {
    const G = Graphics, config = window.PERPLO && PERPLO.Config;
    // the scene gets (or loses) the filter before each frame
    const render = G.render;
    G.render = function (stage) { PixiFix.install(this._renderer); attach(stage); return render.apply(this, arguments); };
    // the resolution of the renderer is set just before MV resizes it
    const updateRenderer = G._updateRenderer;
    G._updateRenderer = function () {
      if (this._renderer) {
        const s = Manager.getState(), on = P.isActive(s, wanted(true));
        seen.on = on;
        Pixels.setResolution(this._renderer, wanted(on));
      }
      updateRenderer.call(this);
      if (this._renderer) {
        refreshFilter();
        if (this._canvas) this._canvas.style.imageRendering = Pixels.css(Manager.getState().pixels);
      }
    };
    // a snapshot (the blurred background of the menus) is taken without the filter: the menu draws it on the filtered scene
    const snap = Bitmap.snap;
    Bitmap.snap = function (stage) {
      const f = stage && stage.filters;
      if (f) stage.filters = null;
      try { return snap.apply(this, arguments); } finally { if (f) stage.filters = f; }
    };

    // the storage: PERPLO.Config (config.rpgsave); it says "changed" on every set and when the settings are read
    if (config) {
      Manager.useStore(config);
      config.onApply(key => Manager.notify(key));
    }
    Manager.onChange(key => { Menu.onChange(key); apply(); });
    Menu.install();
    Fullscreen.install(full => Menu.screenChanged(full));

    window.PERPLO = window.PERPLO || {};
    PERPLO.CRT = Object.freeze(Object.assign({ VERSION: '1.0.4', API_VERSION: 1 }, Manager.api));
    if (PERPLO.provide) PERPLO.provide('PERPLO_CRT', '1.0.4', 1, ['crt']);
    apply();
  }

  return { install, apply };
});

// ---- src/shaders (crt.vert, crt.frag)
PERPLO_CRT.define('shaders', [], function () {
  return {
    "vert": "// PIXI 4's own filter vertex shader: the picture's quad as it comes.\nattribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\nuniform mat3 projectionMatrix;\nvarying vec2 vTextureCoord;\n\nvoid main(void) {\n  gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n  vTextureCoord = aTextureCoord;\n}\n",
    "frag": "// The CRT, in one pass: curvature, scanlines, phosphor mask, vignette and (optional) colour split.\n// Every part has its own depth uniform; at 0 it does nothing. The colour of the picture is kept: the scanlines and the mask\n// are compensated so their mean is 1 (no darkening of the whole picture), and the brightness option of the menu\n// (a CSS filter on the canvas) is a different thing, applied after.\n#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n\nvarying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform vec4 filterArea;  // PIXI fills it: the size of the filter texture (a power of two), in px\n\nuniform vec2 uSize;       // the picture, in device pixels\nuniform float uCurve;     // curvature: 0 flat\nuniform float uScan;      // depth of the gap between scanlines, 0..1\nuniform float uPeriod;    // device pixels from one scanline to the next\nuniform float uMask;      // depth of the phosphor columns\nuniform float uVig;       // depth of the dark corners\nuniform float uChroma;    // colour split at the corners, in device pixels\n\n// The same formula as core/CRTMath.js warp(): the centre stays, the edges read a little further in.\nvec2 warp(vec2 uv) {\n  vec2 p = (uv - 0.5) * 2.0;\n  p *= (1.0 + uCurve * dot(p, p)) / (1.0 + 2.0 * uCurve);\n  return p * 0.5 + 0.5;\n}\n\nvoid main(void) {\n  vec2 tex = uSize / filterArea.xy;              // the part of the texture the picture fills\n  vec2 hi = tex - 0.5 / filterArea.xy;           // never read past the picture\n  vec2 uv = vTextureCoord / tex;                 // 0..1 across the picture\n  vec2 at = warp(uv) * tex;\n\n  vec3 col;\n  if (uChroma > 0.0) {\n    vec2 c = uv - 0.5;\n    vec2 d = c * dot(c, c) * 4.0 * uChroma / filterArea.xy; // nothing at the centre, the full split at the corners\n    col = vec3(texture2D(uSampler, clamp(at + d, vec2(0.0), hi)).r,\n               texture2D(uSampler, clamp(at, vec2(0.0), hi)).g,\n               texture2D(uSampler, clamp(at - d, vec2(0.0), hi)).b);\n  } else {\n    col = texture2D(uSampler, clamp(at, vec2(0.0), hi)).rgb;\n  }\n\n  vec2 px = uv * uSize;\n\n  // scanlines: a soft wave, 1 at the line and 1 - uScan between two; the mean is brought back to 1\n  float line = 0.5 + 0.5 * cos(6.2831853 * px.y / uPeriod);\n  col *= (1.0 - uScan * (1.0 - line)) * (1.0 + 0.5 * uScan);\n\n  // phosphor mask: each column a hair stronger in one colour (red, green, blue); the mean of the three is 1\n  float k = mod(floor(px.x), 3.0);\n  vec3 tri = vec3(k < 0.5 ? 1.0 : 0.0, (k > 0.5 && k < 1.5) ? 1.0 : 0.0, k > 1.5 ? 1.0 : 0.0);\n  col *= 1.0 + uMask * (tri * 1.5 - 0.5);\n\n  // vignette: only the corners (from a quarter of the way out), never the whole picture\n  vec2 cc = uv - 0.5;\n  col *= 1.0 - uVig * smoothstep(0.25, 1.0, dot(cc, cc) * 2.0);\n\n  gl_FragColor = vec4(col, 1.0);\n}\n"
  };
});
if (typeof Graphics !== 'undefined' && typeof PIXI !== 'undefined') PERPLO_CRT.require('integration/RPGMakerMV').install();
})();
