//=============================================================================
// PERPLO_PicAnim.js
//=============================================================================

/*:
 * @plugindesc v4.1 - Animación de Pictures sin bloqueo. Los pictures animados
 * se comportan igual que los pictures normales del editor.
 * @author PERPLO™
 *
 * @param Respetar Borrar Imagen
 * @type boolean
 * @on Sí
 * @off No
 * @desc Al borrar un picture animado, impide que un Proceso Paralelo vuelva a
 * recrear ESA misma animación. Recomendado: Sí.
 * @default true
 *
 * @help
 * =============================================================================
 * QUÉ HACE
 * =============================================================================
 * Anima Pictures intercambiando una lista de frames a la velocidad que elijas.
 * La animación corre en paralelo — no necesitás "Esperar" ni bucles.
 *
 * Compatible con eventos de Proceso Paralelo: mientras haya una animación
 * activa, el comando "Mostrar Imagen" no re-crea el picture cada frame,
 * así que la animación se mantiene estable sin parpadeo.
 *
 * Se puede llamar como Comando de Plugin o como Llamar Script.
 *
 * =============================================================================
 * BORRAR UN PICTURE ANIMADO DESDE UN PROCESO PARALELO
 * =============================================================================
 * Un Proceso Paralelo repite sus comandos CADA FRAME. Si adentro tenés un
 * "PicAnim show" (o un "Mostrar Imagen"), entonces al hacer "Borrar Imagen"
 * el picture muere durante un frame y el paralelo lo vuelve a crear al
 * frame siguiente. Parece que el borrado no funciona. Le pasa igual a un
 * picture normal del editor: no es culpa de la animación.
 *
 * Con el parámetro "Respetar Borrar Imagen" en Sí (por defecto), el plugin
 * resuelve esto solo:
 *
 *   • Al borrar un picture animado, recuerda QUÉ IMÁGENES componían esa
 *     animación (los frames y el nombre semilla).
 *   • Mientras el bloqueo esté activo, cualquier intento de volver a mostrar
 *     ESA MISMA animación en ESE ID se ignora en silencio.
 *   • Mostrar CUALQUIER OTRA imagen en ese ID funciona normal y libera el
 *     bloqueo automáticamente. El ID nunca queda inservible.
 *
 * Para volver a mostrar la misma animación más tarde, liberá el bloqueo:
 *
 *   ◆ Comando de Plugin: PicAnim reset 8
 *   ◆ Comando de Plugin: PicAnim show 8 461 523 CURSOR1,CURSOR2 20 loop
 *
 * Los bloqueos se guardan con la partida y se limpian solos al cambiar de
 * mapa (cuando el motor hace "clear" de todos los pictures).
 *
 * Para ver qué hay bloqueado en cualquier momento, en la consola (F8):
 *
 *   PicAnim.blocked()
 *
 * =============================================================================
 * COMANDOS DE PLUGIN
 * =============================================================================
 *
 *   PicAnim start ID frames DURATION LOOP
 *   PicAnim show  ID X Y frames DURATION LOOP
 *   PicAnim stop  ID
 *   PicAnim erase ID
 *   PicAnim reset ID
 *   PicAnim pause ID
 *   PicAnim resume ID
 *   PicAnim speed ID DURATION
 *
 * Detalles:
 *   ID        → número del picture
 *   X, Y      → coordenadas (solo para "show")
 *   frames    → nombres de archivo separados por coma SIN espacios
 *   DURATION  → frames del juego por cada imagen (60 = 1 segundo)
 *   LOOP      → escribí "loop" para que se repita; vacío = una sola pasada
 *
 * "erase" borra el picture y activa el bloqueo, igual que "Borrar Imagen".
 * "reset" libera el bloqueo sin mostrar nada.
 *
 * =============================================================================
 * LLAMAR SCRIPT
 * =============================================================================
 *
 *   PicAnim.start(id, frames, duration, loop);
 *   PicAnim.show(id, x, y, frames, duration, loop);
 *   PicAnim.stop(id);
 *   PicAnim.erase(id);
 *   PicAnim.reset(id);
 *   PicAnim.pause(id);
 *   PicAnim.resume(id);
 *   PicAnim.speed(id, duration);
 *   PicAnim.isPlaying(id);
 *   PicAnim.blocked();
 *
 * =============================================================================
 * DOS FORMAS DE USAR EN UN PROCESO PARALELO
 * =============================================================================
 *
 * FORMA A — con "Mostrar Imagen" y luego "start":
 *
 *   ◆ Mostrar Imagen: #9, CAPA2-PJ-AREX1, Sup.Izq. (151, 89)
 *   ◆ Llamar Script: PicAnim.start(9, ["CAPA2-PJ-BORO1","CAPA2-PJ-BORO2"], 15, true);
 *
 *   El plugin recuerda el nombre semilla (CAPA2-PJ-AREX1) y lo reconoce como
 *   parte de la animación, así que NO re-crea el picture cada frame.
 *
 * FORMA B — todo con el plugin:
 *
 *   ◆ Comando de Plugin: PicAnim show 9 151 89 CAPA2-PJ-BORO1,CAPA2-PJ-BORO2 15 loop
 *
 *   El plugin crea el picture la primera vez y ya. Llamado repetidamente
 *   desde el proceso paralelo, no hace nada extra — es idempotente.
 *
 * =============================================================================
 * RENDIMIENTO
 * =============================================================================
 * Un Comando de Plugin dentro de un Proceso Paralelo se parsea 60 veces por
 * segundo aunque no haga nada. Si tenés varias animaciones así, conviene
 * envolver el "show" en una condición que corra una sola vez:
 *
 *   ◆ Si: Interruptor #0013 Cursor Dibujado está OFF
 *     ◆ Comando de Plugin: PicAnim show 8 461 523 CURSOR1,CURSOR2 20 loop
 *     ◆ Interruptor: #0013 Cursor Dibujado = ON
 *   ◆ Fin
 *
 * =============================================================================
 * NOTAS
 * =============================================================================
 *
 * • El estado de la animación vive DENTRO del Game_Picture, así que se guarda
 *   con la partida, muere con "Borrar Imagen" y funciona en batalla.
 *
 * • "start" y "show" son idempotentes: llamarlos mil veces con los mismos
 *   parámetros NO reinicia la animación.
 *
 * • "stop" deja el picture mostrando el último frame visible, sin borrarlo
 *   ni bloquear nada.
 *
 * • Compatible con partidas guardadas de versiones anteriores.
 *
 * =============================================================================
 * CRÉDITOS
 * =============================================================================
 * PERPLO™ — plugin propio del proyecto "Saor. Dogma".
 * Vibe-codeado con Claude (Anthropic).
 * =============================================================================
 */

(function () {
    'use strict';

    var params = PluginManager.parameters('PERPLO_PicAnim');
    var RESPECT_ERASE = String(params['Respetar Borrar Imagen'] || 'true') !== 'false';

    // Para no inundar la consola: un aviso por ID bloqueado, no 60 por segundo.
    var warned = {};

    //-------------------------------------------------------------------------
    // Game_Picture — el estado de la animación vive acá adentro.
    // Al vivir dentro del picture, se destruye con "Borrar Imagen", se limpia
    // con "Borrar todas", y se serializa con la partida. Sin hooks extra.
    //-------------------------------------------------------------------------

    var _Game_Picture_initialize = Game_Picture.prototype.initialize;
    Game_Picture.prototype.initialize = function () {
        _Game_Picture_initialize.call(this);
        this._picAnim = null;
    };

    Game_Picture.prototype.isSamePicAnim = function (frames, duration, loop) {
        var a = this._picAnim;
        return !!a
            && a.duration === duration
            && a.loop === loop
            && a.frames.length === frames.length
            && a.frames.join(',') === frames.join(',');
    };

    Game_Picture.prototype.setPicAnim = function (frames, duration, loop) {
        if (this.isSamePicAnim(frames, duration, loop)) return;
        this._picAnim = {
            frames:   frames.slice(),
            duration: duration,
            loop:     loop,
            index:    0,
            timer:    0,
            paused:   false,
            seed:     this._name   // nombre con el que se mostró el picture
        };
        this._name = frames[0];
    };

    Game_Picture.prototype.clearPicAnim = function () {
        this._picAnim = null;
    };

    // Todos los nombres que pertenecen a esta animación (frames + semilla)
    Game_Picture.prototype.picAnimNames = function () {
        var a = this._picAnim;
        if (!a) return [];
        var names = a.frames.slice();
        if (a.seed && names.indexOf(a.seed) < 0) names.push(a.seed);
        return names;
    };

    Game_Picture.prototype.picAnimOwnsName = function (name) {
        return this.picAnimNames().indexOf(name) >= 0;
    };

    var _Game_Picture_update = Game_Picture.prototype.update;
    Game_Picture.prototype.update = function () {
        _Game_Picture_update.call(this);
        this.updatePicAnim();
    };

    Game_Picture.prototype.updatePicAnim = function () {
        var a = this._picAnim;
        if (!a) return;

        // Red de seguridad: si algo externo cambió el nombre, lo reponemos.
        if (this._name !== a.frames[a.index]) this._name = a.frames[a.index];

        if (a.paused) return;

        a.timer++;
        if (a.timer < a.duration) return;

        a.timer = 0;
        a.index++;

        if (a.index >= a.frames.length) {
            if (a.loop) {
                a.index = 0;
            } else {
                // Una sola pasada: queda fijo en el último frame.
                a.index = a.frames.length - 1;
                this._name = a.frames[a.index];
                this._picAnim = null;
                return;
            }
        }

        this._name = a.frames[a.index];
    };

    //-------------------------------------------------------------------------
    // Bloqueos de recreación
    //
    // Se guardan en $gameScreen, así que viajan en el savefile y se limpian
    // cuando el motor hace clearPictures (cambio de mapa, partida nueva).
    // La clave es el realPictureId; el valor, la lista de nombres que
    // componían la animación borrada.
    //-------------------------------------------------------------------------

    Game_Screen.prototype.picAnimBlocks = function () {
        if (!this._picAnimBlocks) this._picAnimBlocks = {};
        return this._picAnimBlocks;
    };

    Game_Screen.prototype.isPicAnimBlocked = function (realId, name) {
        var list = this.picAnimBlocks()[realId];
        return !!list && list.indexOf(name) >= 0;
    };

    Game_Screen.prototype.releasePicAnimBlock = function (realId) {
        delete this.picAnimBlocks()[realId];
        delete warned[realId];
    };

    var _Game_Screen_erasePicture = Game_Screen.prototype.erasePicture;
    Game_Screen.prototype.erasePicture = function (pictureId) {
        var realId = this.realPictureId(pictureId);
        var pic    = this._pictures[realId];

        if (RESPECT_ERASE && pic && pic._picAnim) {
            this.picAnimBlocks()[realId] = pic.picAnimNames();
            delete warned[realId];
        }

        _Game_Screen_erasePicture.call(this, pictureId);
    };

    var _Game_Screen_clearPictures = Game_Screen.prototype.clearPictures;
    Game_Screen.prototype.clearPictures = function () {
        _Game_Screen_clearPictures.call(this);
        this._picAnimBlocks = {};
        warned = {};
    };

    //-------------------------------------------------------------------------
    // Hook a "Mostrar Imagen" — hace tres cosas:
    //
    // 1. Si el picture existe con animación activa y el nombre pertenece a
    //    esa animación, es el Proceso Paralelo repitiéndose: actualiza las
    //    transformaciones pero NO re-crea el picture.
    // 2. Si el picture NO existe y hay un bloqueo para ese nombre, ignora la
    //    llamada (fue borrado a propósito).
    // 3. Cualquier otro caso pasa al comportamiento original y, si había
    //    bloqueo con otra imagen, lo libera.
    //-------------------------------------------------------------------------

    var _Game_Screen_showPicture = Game_Screen.prototype.showPicture;
    Game_Screen.prototype.showPicture = function (pictureId, name, origin, x, y,
                                                  scaleX, scaleY, opacity, blendMode) {
        var realId = this.realPictureId(pictureId);
        var pic    = this._pictures[realId];

        if (pic && pic._picAnim && pic.picAnimOwnsName(name)) {
            // No pisamos una interpolación de "Mover Imagen" en curso.
            if (pic._duration <= 0) {
                pic._origin  = origin;
                pic._x       = x;
                pic._y       = y;
                pic._scaleX  = scaleX;
                pic._scaleY  = scaleY;
                pic._opacity = opacity;
            }
            pic._blendMode = blendMode;
            return;
        }

        if (RESPECT_ERASE && !pic) {
            if (this.isPicAnimBlocked(realId, name)) {
                if (!warned[realId]) {
                    warned[realId] = true;
                    console.log('PicAnim: el picture ' + pictureId + ' fue borrado a propósito; ' +
                                'se ignora la recreación de "' + name + '". ' +
                                'Usá PicAnim.reset(' + pictureId + ') para permitirla de nuevo.');
                }
                return;
            }
            // Imagen distinta a la bloqueada: el ID vuelve a estar libre.
            this.releasePicAnimBlock(realId);
        }

        _Game_Screen_showPicture.call(this, pictureId, name, origin, x, y,
                                      scaleX, scaleY, opacity, blendMode);
    };

    //-------------------------------------------------------------------------
    // Funciones núcleo
    //-------------------------------------------------------------------------

    function pictureOf(id) {
        return $gameScreen ? $gameScreen.picture(Number(id)) : null;
    }

    function normalizeFrames(frames) {
        if (!frames) return [];
        if (!Array.isArray(frames)) frames = String(frames).split(',');
        return frames
            .map(function (s) { return String(s).trim(); })
            .filter(function (s) { return s.length > 0; });
    }

    function preload(frames) {
        frames.forEach(function (n) { ImageManager.loadPicture(n); });
    }

    function _start(id, frames, duration, loop) {
        id       = Number(id);
        frames   = normalizeFrames(frames);
        duration = Math.max(1, Number(duration) || 10);
        loop     = !!loop;

        if (!id || frames.length === 0) return;

        var pic = pictureOf(id);
        if (!pic) {
            console.warn('PicAnim: el picture ' + id + ' no existe todavía. ' +
                         'Usá "Mostrar Imagen" antes, o usá PicAnim.show().');
            return;
        }

        preload(frames);
        pic.setPicAnim(frames, duration, loop);
    }

    function _show(id, x, y, frames, duration, loop) {
        id     = Number(id);
        x      = Number(x) || 0;
        y      = Number(y) || 0;
        frames = normalizeFrames(frames);

        if (!id || frames.length === 0 || !$gameScreen) return;

        if (!pictureOf(id)) {
            preload(frames);
            // Pasa por el hook: respeta los bloqueos de borrado.
            $gameScreen.showPicture(id, frames[0], 0, x, y, 100, 100, 255, 0);
            if (!pictureOf(id)) return;   // quedó bloqueado, no insistimos
        }

        _start(id, frames, duration, loop);
    }

    function _stop(id) {
        var pic = pictureOf(id);
        if (pic) pic.clearPicAnim();
    }

    function _erase(id) {
        // Sin _stop previo: erasePicture necesita ver la animación para bloquear.
        if ($gameScreen) $gameScreen.erasePicture(Number(id));
    }

    function _reset(id) {
        if ($gameScreen) $gameScreen.releasePicAnimBlock($gameScreen.realPictureId(Number(id)));
    }

    function _blocked() {
        if (!$gameScreen) return {};
        return $gameScreen.picAnimBlocks();
    }

    function _pause(id) {
        var pic = pictureOf(id);
        if (pic && pic._picAnim) pic._picAnim.paused = true;
    }

    function _resume(id) {
        var pic = pictureOf(id);
        if (pic && pic._picAnim) pic._picAnim.paused = false;
    }

    function _speed(id, d) {
        var pic = pictureOf(id);
        if (pic && pic._picAnim) pic._picAnim.duration = Math.max(1, Number(d) || 10);
    }

    function _isPlaying(id) {
        var pic = pictureOf(id);
        return !!(pic && pic._picAnim);
    }

    //-------------------------------------------------------------------------
    // API global (para Llamar Script)
    //-------------------------------------------------------------------------

    window.PicAnim = {
        start:     _start,
        show:      _show,
        stop:      _stop,
        erase:     _erase,
        reset:     _reset,
        blocked:   _blocked,
        pause:     _pause,
        resume:    _resume,
        speed:     _speed,
        isPlaying: _isPlaying
    };

    //-------------------------------------------------------------------------
    // Comando de plugin
    //-------------------------------------------------------------------------

    var _pluginCommand = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function (command, args) {
        _pluginCommand.call(this, command, args);
        if (command !== 'PicAnim') return;

        var action = (args[0] || '').toLowerCase();
        var id     = Number(args[1]);
        if (!id) return;

        switch (action) {
            case 'start':
                _start(id, args[2], Number(args[3] || 10),
                       String(args[4] || '').toLowerCase() === 'loop');
                break;

            case 'show':
                _show(id, Number(args[2] || 0), Number(args[3] || 0), args[4],
                      Number(args[5] || 10),
                      String(args[6] || '').toLowerCase() === 'loop');
                break;

            case 'stop':   _stop(id);   break;
            case 'erase':  _erase(id);  break;
            case 'reset':  _reset(id);  break;
            case 'pause':  _pause(id);  break;
            case 'resume': _resume(id); break;
            case 'speed':  _speed(id, Number(args[2] || 10)); break;
        }
    };

})();

//=============================================================================
// PERPLO™
// Vibe-codeado con Claude (Anthropic).
//=============================================================================
