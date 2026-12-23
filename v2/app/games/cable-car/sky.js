/* v2/app/games/cable-car/sky.js: THE SKY LINE, The Last Cable Car's own game loop (G-CABLE, 2026-12-23; MONDAY "GAME LOOP FIRST",
   Meir 2026-12-22: "a real normal racing game, not a quiz with effects"; "games above Midbar Dash").
   He DRIVES the bunk's cable car himself, side on, across the stop's painted valley:
     - three cables, one above the other: Up / Down (arrows, W S, the top or bottom of the screen, the big buttons) and the car's grip hops
       to the next cable, the car swinging under it;
     - Right / D more speed, Left / A the brake (he can stop dead to think: no clock is ever on his thinking);
     - a gust cloud on a cable (it shoves the car and slows it), the eagle that flies down the line (it wants a ride), a tall snowy pine
       under the low cable (it brushes the car), the crystals in a row (his record per stop), the gold cable (a free burst of speed);
     - THE PLATFORM GATES: every job of the stop is three gates across the three cables, each with a board (a time, a number of minutes,
       an amount, or < = >). ONE is the job's answer; TWO are the slips boys really make (bank.js choices(), judged by judge()).
       The gate his car runs into is his answer. Right: the gate swings open and the car shoots through (a burst of speed, a ring of
       sparks, the streak climbs). Wrong: the gate stays shut, the car bumps it and stops, swinging; the true gate glows green; the game
       says why, and only then the car hops over to the true cable and rolls on, slowly.
     - a watch job (set the watch) is a TOWER STOP: the car pulls in to the tower and stops while he turns the hands (game.js); a right
       setting launches the car.
   The game (game.js) owns right and wrong; this file only moves, draws and tells. Pictures (named here so v2/build.js copies them):
   /pics/cc-car.webp /pics/snow-pine-a.webp /pics/snow-pine-b.webp /pics/game-sky-pines.webp /pics/ycb-cloud-1.webp
   /pics/game-eagle-flat.webp /pics/game-crystal-flat.webp; the place's painting comes from game.js.
   Speed: one 2D canvas at a capped resolution, a dozen pictures a frame and one pooled set of sparks: smooth on a weak Chromebook.
   Calm (GKIT.still): slower, no shake, few sparks, no eagle. */
(function () {
  'use strict';
  var IMG = {}, SRC = { car: '/pics/cc-car.webp', pineA: '/pics/snow-pine-a.webp', pineB: '/pics/snow-pine-b.webp', row: '/pics/game-sky-pines.webp',
    cloud: '/pics/ycb-cloud-1.webp', eagle: '/pics/game-eagle-flat.webp', crys: '/pics/game-crystal-flat.webp', keep: '/pics/cc-keepsakes.webp' };
  function img(k, src) { var i = IMG[k + src]; if (i) return i; i = new Image(); i.decoding = 'async'; i.src = src; IMG[k + src] = i; return i; }
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var ok = function (i) { return i && i.complete && i.naturalWidth > 0; };
  function rnd(seed) { var t = seed >>> 0; return function () { t += 0x6D2B79F5; var r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
  /* THE COURSE CHANGES: after every gate the line goes on into a new stretch, each with its own weather and dangers, and the cables
     themselves ride up and down on the ridge (mix: the share of crystals, gusts, eagles, tall pines and gold cable) */
  var SECT = [
    { name: 'Valley Run', tip: 'Crystals ahead!', mix: [0.42, 0.14, 0.1, 0.16, 0.1], wave: 0 },
    { name: 'Windy Ridge', tip: 'Gusts! Hop to a calm cable.', mix: [0.25, 0.4, 0.05, 0.12, 0.1], wave: 26 },
    { name: 'Eagle Canyon', tip: 'Eagles fly down the line!', mix: [0.3, 0.1, 0.34, 0.12, 0.08], wave: 12 },
    { name: 'Crystal Run', tip: 'Gold cables and crystals!', mix: [0.55, 0.08, 0.05, 0.1, 0.22], wave: 18 }];
  /* the light of each place: a wash over the painting (code adds light only) */
  var WASH = { morning: null, late: null, noon: null, after: 'rgba(255,214,150,.10)', after2: 'rgba(255,200,140,.14)', golden: 'rgba(255,180,90,.16)', golden2: 'rgba(255,170,80,.2)',
    evening: 'rgba(255,140,80,.22)', dusk: 'rgba(120,60,140,.30)', none: null };

  /* start(host, o): o = { bg, pos (object-position x as 0..1), light, snowy, calm, fins, magnet, onPick(i), onEvent(kind, n), say(text) } */
  function start(host, o) {
    o = o || {};
    var calm = !!o.calm, cv = document.createElement('canvas'); cv.className = 'ccs-cv'; cv.setAttribute('aria-hidden', 'true');
    var ctx = cv.getContext('2d', { alpha: false }); host.appendChild(cv);
    var bg = img('bg', o.bg), I = {}; Object.keys(SRC).forEach(function (k) { I[k] = img(k, SRC[k]); });
    var layer = document.createElement('div'); layer.className = 'ccs-layer'; host.appendChild(layer);   /* the gate boards: crisp DOM labels */
    var pad = document.createElement('div'); pad.className = 'ccs-pad';
    pad.innerHTML = '<button type="button" class="ccs-b" data-k="L" aria-label="Brake">\u25c0<small>Slow</small></button><button type="button" class="ccs-b" data-k="U" aria-label="Up one cable">\u25b2</button>' +
      '<button type="button" class="ccs-b" data-k="D" aria-label="Down one cable">\u25bc</button><button type="button" class="ccs-b" data-k="R" aria-label="Faster">\u25b6<small>Fast</small></button>';
    host.appendChild(pad);
    var meter = document.createElement('div'); meter.className = 'ccs-meter'; meter.innerHTML = '<i></i><b>0</b>'; host.appendChild(meter);
    var meterI = meter.querySelector('i'), meterB = meter.querySelector('b');
    var sect = document.createElement('div'); sect.className = 'ccs-sect'; sect.setAttribute('role', 'status'); host.appendChild(sect);
    var race = document.createElement('div'); race.className = 'ccs-race'; host.appendChild(race);
    var W = 800, H = 500, DPR = 1, laneY = [0, 0, 0], GAP = 110, CARH = 110, top0 = 0;
    function resize() {
      var r = host.getBoundingClientRect(); W = Math.max(320, r.width | 0); H = Math.max(300, r.height | 0);
      DPR = Math.min(window.devicePixelRatio || 1, W < 600 ? 1.5 : 1.25) * (S.q === 0 ? 0.7 : 1);
      cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cv.style.width = W + 'px'; cv.style.height = H + 'px';
      var hi = o.topAt ? o.topAt() : H * 0.3, lo = H - (W < 700 ? 112 : 86);
      var body = clamp((lo - hi - 16) / 3.3, 56, 132); GAP = body * 1.15; CARH = body / 0.76; top0 = hi + 16;   /* the car's body fills most of the gap between two cables */
      laneY = [top0, top0 + GAP, top0 + GAP * 2];
    }
    /* ---------- the run's state ---------- */
    var S = { s: 0, v: 0, lane: 1, y: 0, hopT: 1, hopFrom: 0, th: 0, om: 0, boost: 0, slow: 0, crys: 0, hits: 0, t: 0, q: 1, mode: 'roll', gate: null, shake: 0, kick: 0,
      fps: 60, frames: 0, slowF: 0, said: {}, lastSay: -9, idle: 0, sec: 0, sectT: 0, waveK: 1, rs: 520, rl: 0, ahead: false, passes: 0 };
    var CRUISE = calm ? 190 : 250, MAXV = calm ? 300 : 400, items = [], parts = [], r = rnd((Math.random() * 1e9) | 0), nextGen = 0, robot = null;
    var held = { L: 0, R: 0, U: 0, D: 0 }, KEYS = { ArrowLeft: 'L', a: 'L', A: 'L', ArrowRight: 'R', d: 'R', D: 'R', ArrowUp: 'U', w: 'U', W: 'U', ArrowDown: 'D', s: 'D', S: 'D' };
    function busy() { return S.mode === 'dock' || S.mode === 'docked' || !!document.querySelector('.gk-miss,.cc-teach,.gk-pay'); }
    function hop(d) { if (S.mode === 'bump' || S.mode === 'docked' || S.mode === 'dock' || S.mode === 'arrive') return; var n = clamp(S.lane + d, 0, 2); if (n === S.lane) { S.om += d * 0.6; return; }
      S.hopFrom = S.y; S.lane = n; S.hopT = 0; S.om += -d * 1.4; if (o.onEvent) o.onEvent('hop'); }
    var kd = function (e) { var k = KEYS[e.key]; if (!k || busy() || e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return; e.preventDefault(); if (e.repeat) return; if (k === 'U') hop(-1); else if (k === 'D') hop(1); else held[k] = 1; };
    var ku = function (e) { var k = KEYS[e.key]; if (k) held[k] = 0; };
    var blur = function () { held.L = held.R = held.U = held.D = 0; };
    document.addEventListener('keydown', kd); document.addEventListener('keyup', ku); window.addEventListener('blur', blur); document.addEventListener('visibilitychange', blur);
    pad.querySelectorAll('.ccs-b').forEach(function (b) { var k = b.dataset.k;
      b.onpointerdown = function (e) { e.preventDefault(); e.stopPropagation(); if (k === 'U') hop(-1); else if (k === 'D') hop(1); else { held[k] = 1; try { b.setPointerCapture(e.pointerId); } catch (x) {} } };
      b.onpointerup = b.onpointercancel = b.onlostpointercapture = function () { if (k === 'L' || k === 'R') held[k] = 0; }; });
    var sy0 = null;   /* a tap above or below the car moves it a cable; a swipe up or down too */
    cv.onpointerdown = function (e) { sy0 = e.clientY; };
    cv.onpointerup = function (e) { if (sy0 == null || busy()) return; var rc = cv.getBoundingClientRect(), y = e.clientY - rc.top, dy = e.clientY - sy0; sy0 = null;
      if (Math.abs(dy) > 30) hop(dy < 0 ? -1 : 1); else hop(y < S.y - CARH * 0.2 ? -1 : y > S.y + CARH * 0.9 ? 1 : 0); };
    window.addEventListener('resize', resize); resize(); S.y = laneY[1];

    /* ---------- what is on the line ahead (made as he goes; none near a gate) ---------- */
    function gen(upTo) {
      while (nextGen < upTo) {
        var s = nextGen + 240 + r() * 240; nextGen = s;
        if (S.gate && Math.abs(s - S.gate.s) < 420) continue;
        var m = SECT[S.sec].mix, k = r(), ln = (r() * 3) | 0, c0 = m[0], c1 = c0 + m[1], c2 = c1 + m[2], c3 = c2 + m[3], c4 = c3 + m[4];
        if (k < c0) { var n = 3 + ((r() * 3) | 0); for (var i = 0; i < n; i++) items.push({ k: 'crys', s: s + i * 46, lane: ln }); nextGen = s + n * 46; }
        else if (k < c1) items.push({ k: 'gust', s: s, lane: ln, w: 150 });
        else if (k < c2) { if (!calm) items.push({ k: 'eagle', s: s + 500, lane: ln, ds: 0 }); }
        else if (k < c3) items.push({ k: 'pine', s: s, lane: 2, alt: r() < 0.4 });
        else if (k < c4) items.push({ k: 'gold', s: s, lane: ln, w: 300 });
      }
    }
    /* the ridge: every cable rides up and down together (code moves the cables only) */
    function wave(s) { var a = SECT[S.sec].wave * S.waveK; return a ? a * Math.sin(s * 0.004) + a * 0.4 * Math.sin(s * 0.011 + 1) : 0; }
    function LY(i, s) { return laneY[i] + wave(s); }
    /* the rival: the other bunk's car (Rebbe Gross's), the same red car painted blue by the light; it keeps a steady pace on its own cable */
    var rivalCv = null; function rival() { if (rivalCv || !ok(I.car)) return rivalCv; var c = document.createElement('canvas'); c.width = I.car.naturalWidth; c.height = I.car.naturalHeight; var g = c.getContext('2d');
      g.filter = 'hue-rotate(200deg) saturate(.9)'; g.drawImage(I.car, 0, 0); rivalCv = c; return c; }
    function newSect() { if (done) return; S.sec = (S.sec + 1) % SECT.length; S.sectT = S.t; S.waveK = 0; if (o.onEvent) o.onEvent('section', SECT[S.sec]);
      sect.textContent = SECT[S.sec].name + ': ' + SECT[S.sec].tip; sect.classList.remove('go'); if (busy() || S.mode === 'bump') return; void sect.offsetWidth; sect.classList.add('go'); }   /* review 12-23: never over a tower card or a teach card */
    /* ---------- sparks: one small pool ---------- */
    function burst(x, y, n, col, up, spread) { n = calm ? Math.ceil(n / 4) : n; for (var i = 0; i < n; i++) { var p = parts.length < 160 ? {} : parts.shift();
      p.x = x; p.y = y; p.vx = (Math.random() - 0.5) * (spread || 260); p.vy = -(up || 160) * (0.3 + Math.random()); p.l = 0.5 + Math.random() * 0.5; p.c = col || '#fff'; p.sz = 2 + Math.random() * 3; parts.push(p); } }
    function tell(t, k) { if (!o.say || !t || busy()) return; if (S.t - S.lastSay < 5 && k !== 'must') return; S.lastSay = S.t; o.say(t); }

    /* ---------- the gates ---------- */
    function sx(s) { return W * 0.3 + (s - S.s); }   /* screen x of a point on the line (the car is at 30% of the width) */
    function gateEl(t, i) { var d = document.createElement('div'); d.className = 'ccs-board'; d.dataset.i = i; d.innerHTML = '<span>' + String(t).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }) + '</span>'; layer.appendChild(d); return d; }
    var api = {
      el: host, state: function () { return { s: Math.round(S.s), v: Math.round(S.v), lane: S.lane, mode: S.mode, crys: S.crys, hits: S.hits, t: +S.t.toFixed(1), gate: S.gate && { s: Math.round(S.gate.s), right: S.gate.right, d: Math.round(S.gate.s - S.s) }, fps: S.fps, slowFrames: S.slowF, frames: S.frames, sect: SECT[S.sec].name, kept: !!S.kept, keepOn: (items.filter(function (x) { return x.k === 'keep' && !x.gone; })[0] || {}).lane, won: S.mode === 'in' ? S.ahead : null, ahead: S.ahead, passes: S.passes, rival: Math.round(S.rs - S.s), W: W, H: H, laneY: laneY.map(Math.round), carH: Math.round(CARH) }; },
      /* a gate of three boards ahead: far enough that he reads it at cruising speed for 6+ seconds (and he may brake to stop) */
      gate: function (boards, right) {
        api.clearGate(); var d = Math.max(W * 0.9, 1100, S.v * 6.5), g = { s: S.s + d, boards: boards, right: right, el: boards.map(gateEl), done: false };
        items = items.filter(function (it) { return Math.abs(it.s - g.s) > 380; }); S.gate = g; if (S.mode === 'docked') api.launch(0.5); return g; },
      clearGate: function () { if (S.gate) S.gate.el.forEach(function (e) { e.remove(); }); S.gate = null; },
      /* after a wrong gate: the true gate glows, the car stays stopped until resume() */
      resume: function () { if (S.mode !== 'bump') return; var g = S.gate; S.mode = 'roll'; if (g) { S.hopFrom = S.y; S.lane = g.right; S.hopT = 0; S.om += 1.2; } S.v = 60; S.slow = 1.5;
        setTimeout(function () { if (S.gate === g) api.clearGate(); }, 900); },
      /* a tower stop: the car rolls to a stop, then cb() (the watch card) */
      dock: function (cb) { api.clearGate(); S.mode = 'dock'; S.dockS = S.s + Math.max(200, S.v * 1.2); S.onDock = cb; items = items.filter(function (it) { return it.s < S.s || it.s > S.dockS + 300; }); },
      launch: function (k) { if (S.mode !== 'docked' && S.mode !== 'dock') return; S.mode = 'roll'; S.boost = k == null ? 1.4 : k; S.v = Math.max(S.v, k == null ? 320 : 120); burst(W * 0.3, S.y + CARH * 0.6, 26, '#ffd34d', 200); if (o.onEvent) o.onEvent('launch'); },
      /* the end of the stop: the car rolls in to the station and stops, then cb() */
      arrive: function (cb) { api.clearGate(); S.mode = 'arrive'; S.arriveS = S.s + Math.max(400, S.v * 2); S.onArrive = cb; items = items.filter(function (it) { return it.s < S.s; }); },
      right: function (streak) { S.boost = 1.6 + Math.min(1.2, (streak || 0) * 0.12); S.kick = 1; },
      drive: function (t) { robot = t; },
      stop: function () { done = true; cleanup(); }
    };
    function cleanup() { document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); window.removeEventListener('blur', blur); document.removeEventListener('visibilitychange', blur); window.removeEventListener('resize', resize); }

    /* ---------- the frame ---------- */
    var done = false, last = performance.now(), acc = 0, accN = 0, low = 0;
    function frame(now) {
      if (done) return; if (!host.isConnected) { done = true; cleanup(); return; }
      var raw = (now - last) / 1000; last = now; if (raw > 0.25) raw = 1 / 60; var ts = +start.timeScale, dt = Math.min(0.05, raw) * (ts > 0 && ts < 20 ? ts : 1);
      S.t += dt; S.frames++; if (raw > 0.034) S.slowF++; acc += raw; accN++;
      if (acc > 1) { S.fps = Math.round(accN / acc); if (S.fps < 30 && S.q > 0 && !start.forceQ) { if (++low >= 2) { S.q = 0; low = 0; resize(); } } else low = 0; acc = 0; accN = 0; }
      step(dt); draw(); requestAnimationFrame(frame);
    }
    function step(dt) {
      var g = S.gate;
      /* the robot (tests) drives like a boy: it hops toward its lane and holds the speed it is given */
      if (robot && S.mode === 'roll') { var want = robot.lane != null ? robot.lane : g && robot.right ? g.right : null;
        if (robot.dodge && !(g && g.s - S.s < 520)) {   /* tests: a boy who dodges what he sees on his cable */
          var haz = function (l) { return items.some(function (it) { if (it.gone || it.hit) return false; var d = it.s - (it.k === 'eagle' ? it.ds : 0) - S.s;
            return d > 10 && d < 320 && ((it.k === 'pine' && l === 2) || ((it.k === 'gust' || it.k === 'eagle') && it.lane === l)); }); };
          if (haz(want != null ? want : S.lane)) for (var dl = 0; dl < 3; dl++) if (!haz(dl)) { want = dl; break; } } if (want != null && S.hopT >= 1 && want !== S.lane) hop(want > S.lane ? 1 : -1); held.R = robot.fast ? 1 : 0; held.L = robot.brake ? 1 : 0; }
      var target = CRUISE * (held.R ? 1.45 : 1) * (S.boost > 0 ? 1.7 : 1) * (S.slow > 0 ? 0.55 : 1);
      if (held.L) target = 0;
      if (g && !g.done && S.mode === 'roll') { var d = g.s - S.s; if (d < 420 && !held.R && S.boost <= 0) target = Math.min(target, CRUISE * 0.6); }   /* the car eases off before the gates by itself */
      if (S.mode === 'bump') target = 0;
      if (S.mode === 'dock') { var dd = S.dockS - S.s; target = Math.min(target || CRUISE, Math.max(0, dd * 1.4)); if (dd < 2) { S.mode = 'docked'; S.v = 0; var cb = S.onDock; S.onDock = null; if (cb) cb(); } }
      if (S.mode === 'docked') target = 0;
      if (S.mode === 'arrive') { var da = S.arriveS - S.s; target = Math.max(0, Math.min(CRUISE, da * 1.2)); if (da < 2) { S.mode = 'in'; S.v = 0; var ca = S.onArrive; S.onArrive = null; if (ca) setTimeout(ca, 300); } }
      if (S.mode === 'in') target = 0;
      var rate = target > S.v ? (S.boost > 0 ? 4 : 1.6) : held.L ? 3.2 : 2.2; S.v += (Math.min(target, S.boost > 0 ? MAXV * 1.5 : MAXV) - S.v) * Math.min(1, dt * rate);
      if (S.v < 1 && target === 0) S.v = 0;
      var ds = S.v * dt; S.s += ds; S.boost -= dt; S.slow -= dt; S.kick = Math.max(0, S.kick - dt * 2); S.shake = Math.max(0, S.shake - dt * 3);
      S.idle = S.v < 5 && S.mode === 'roll' ? S.idle + dt : 0;
      /* the swing: a pendulum under the grip; speeding up swings it back, a gust or a bump swings it hard */
      var acc = (target - S.v) * 0.004; S.om += (-S.th * 9 - S.om * (o.fins ? 2.6 : 1.6) - acc * 3) * dt; S.th += S.om * dt; S.th = clamp(S.th, -0.6, 0.6);
      /* the hop between cables: a short arc */
      S.waveK = Math.min(1, S.waveK + dt * 0.4);
      if (S.hopT < 1) { S.hopT = Math.min(1, S.hopT + dt / 0.22); var k = S.hopT, e = k * k * (3 - 2 * k); S.y = S.hopFrom + (LY(S.lane, S.s) - S.hopFrom) * e - Math.sin(k * Math.PI) * 18; } else S.y = LY(S.lane, S.s);
      /* the rival keeps its pace (a little under cruising), changes cable now and then; passing it is his to win */
      if ((S.mode === 'roll' || S.mode === 'bump') && !busy()) { var gapR = S.s - S.rs, rv = CRUISE * (gapR > 500 ? 1.6 : gapR > 200 ? 1.48 : gapR < -900 ? 1.25 : gapR < -300 ? 1.36 : 1.42);   /* review 12-23: a real race. Near him the blue car rides about as fast as he does holding Right, so a gust, an eagle or a wrong gate can lose it and a right gate's boost wins it; it is never out of reach and never gone for good */
        S.rs += rv * dt; if (r() < dt * 0.15) S.rl = (S.rl + 1 + ((r() * 2) | 0)) % 3; if (gapR > 500 && !S.said.chase) { S.said.chase = 1; tell('Rebbe Gross\'s bunk is catching up! Keep going!'); } }
      var nowAhead = S.s > S.rs + 20; if (nowAhead !== S.ahead) { S.ahead = nowAhead; if (nowAhead) { S.passes++; if (o.onEvent) o.onEvent('pass', S.passes); tell(S.passes === 1 ? 'We passed Rebbe Gross\'s bunk! They are waving.' : ['You passed the blue car again!', 'Ahead of the blue car again!', 'You are ahead again!'][S.passes % 3]); } }
      var lens = Math.max(1, Math.round(Math.abs(S.s - S.rs) / (CARH * 0.8)));
      race.textContent = S.ahead ? 'You lead the blue car by ' + lens + (lens === 1 ? ' car' : ' cars') : 'The blue car leads by ' + lens + (lens === 1 ? ' car' : ' cars');
      race.classList.toggle('ahead', S.ahead);
      gen(S.s + W * 1.6);
      /* what the car meets */
      var cx = W * 0.3, cy = S.y + CARH * 0.55;
      for (var i = 0; i < items.length; i++) { var it = items[i]; if (it.gone) continue;
        if (it.k === 'eagle') { it.ds += dt * 150; }
        var es = it.s - (it.k === 'eagle' ? it.ds : 0), near = Math.abs(es - S.s), same = it.lane === S.lane && S.hopT > 0.6;
        if (it.k === 'keep' && near < 34 && same) { it.gone = 1; S.kept = true; burst(cx, cy, 36, '#ffe08a', 220, 360); if (o.onEvent) o.onEvent('keep'); continue; }
        if (it.k === 'crys' && near < 30 && (same || (o.magnet && Math.abs(it.lane - S.lane) === 1))) { it.gone = 1; S.crys++; burst(sx(it.s), LY(it.lane, it.s) + CARH * 0.5, 8, '#9fe8ff', 120); if (o.onEvent) o.onEvent('crystal', S.crys); if (S.crys % 10 === 0) tell(S.crys + ' crystals! ' + 'Keep going!'); }
        else if (it.k === 'gold' && it.s - S.s < 0 && it.s + it.w - S.s > 0 && same) { if (S.boost < 0.3) { S.boost = 1.2; burst(cx, cy, 14, '#ffd34d', 120); if (o.onEvent) o.onEvent('gold'); if (!S.said.gold) { S.said.gold = 1; tell('The gold cable! It makes you go fast.'); } } }
        else if (it.k === 'gust' && near < 50 && same && !it.hit) { it.hit = 1; S.hits++; S.om += (r() < 0.5 ? -1 : 1) * (o.fins ? 1.5 : 2.6); S.slow = 1.4; S.shake = calm ? 0 : 0.6; burst(cx, cy, 20, '#ffffff', 80, 400); if (o.onEvent) o.onEvent('gust'); tell(['Wind! The car slows down.', 'Wind! Hop to a cable with no wind.'][S.hits % 2]); }
        else if (it.k === 'eagle' && near < 40 && same && !it.hit) { it.hit = 1; S.hits++; S.slow = 1.2; S.om += 1.8; S.shake = calm ? 0 : 0.4; burst(cx, cy - 10, 16, '#c8a070', 120); if (o.onEvent) o.onEvent('eagle'); tell(['The eagle hit the car! The car slows down.', 'Watch for the eagle. Hop away from it.'][S.hits % 2]); }
        else if (it.k === 'pine' && near < 40 && S.lane === 2 && !it.hit) { it.hit = 1; S.hits++; S.slow = 1.1; S.om -= 1.4; burst(cx, cy + CARH * 0.3, 24, '#ffffff', 220); if (o.onEvent) o.onEvent('pine'); tell(['The car hit a tall tree! It slows down.', 'Tall trees are on the low cable. Hop up.'][S.hits % 2]); }
        if (it.s < S.s - W) it.gone = 1; }
      if (items.length > 80) items = items.filter(function (x) { return !x.gone; });
      /* the gate: the car meets it at the line */
      if (g && !g.done && S.s >= g.s - 24) {
        g.done = true; var pick = S.lane, rightPick = pick === g.right;
        g.el.forEach(function (e, j) { e.classList.add(j === g.right ? 'true' : j === pick ? 'shut' : 'off'); });
        if (rightPick) { S.boost = Math.max(S.boost, 1.6); S.kick = 1; burst(cx + 30, cy, 40, '#ffd34d', 240, 420); g.el[pick].classList.add('open'); }
        else { S.mode = 'bump'; S.v = 0; S.s = g.s - Math.max(70, CARH * 0.75); S.rs += CRUISE * 1.3 * 1.6;   /* the blue car rides on while his car stops: a wrong gate costs the race, never time to think */ S.om += 3.2; S.shake = calm ? 0 : 1; S.hits++; burst(cx + 30, cy, 26, '#ffffff', 160); }
        if (o.onPick) o.onPick(pick, g); setTimeout(newSect, 1400);
        S.gatesN = (S.gatesN || 0) + 1;
        if (S.gatesN === 2 && o.keep != null && !S.keepPut) { S.keepPut = 1; items.push({ k: 'keep', s: g.s + 900, lane: (r() * 3) | 0 }); }   /* the stop's keepsake: one, somewhere on the line, once a ride */
        if (rightPick) setTimeout(function () { if (S.gate === g) api.clearGate(); }, 1200);
      }
      if (robot && robot.onFrame) robot.onFrame(S);
      for (var p = 0; p < parts.length; p++) { var q = parts[p]; q.l -= dt; q.vy += 380 * dt; q.x += (q.vx - S.v) * dt; q.y += q.vy * dt; }
      if (parts.length && parts[0].l <= 0) parts = parts.filter(function (x) { return x.l > 0; });
      meterI.style.width = Math.round(100 * clamp(S.v / (MAXV * 1.3), 0, 1)) + '%'; meterB.textContent = S.crys;
    }
    function drawImg(im, x, y, w, h) { if (ok(im)) ctx.drawImage(im, x, y, w, h); }
    function draw() {
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      var sh = S.shake > 0 ? Math.sin(S.t * 70) * S.shake * 5 : 0, kz = 1 + S.kick * 0.018;
      ctx.save(); if (kz > 1) { ctx.translate(W * 0.3, S.y); ctx.scale(kz, kz); ctx.translate(-W * 0.3, -S.y); } ctx.translate(sh, 0);
      /* the painting of the place, slowly passing (mirrored tiles, so it never shows a seam) */
      if (ok(bg)) { var th = H, tw = bg.naturalWidth * th / bg.naturalHeight, off = ((S.s * 0.12 + (o.pos || 0.5) * tw) % (2 * tw) + 2 * tw) % (2 * tw);
        for (var x = -off; x < W; x += 2 * tw) { ctx.drawImage(bg, x, 0, tw, th); ctx.save(); ctx.translate(x + 2 * tw, 0); ctx.scale(-1, 1); ctx.drawImage(bg, 0, 0, tw, th); ctx.restore(); } }
      else { ctx.fillStyle = '#9cc8ec'; ctx.fillRect(0, 0, W, H); }
      var wash = WASH[o.light]; if (wash) { ctx.fillStyle = wash; ctx.fillRect(0, 0, W, H); }
      /* the far row of pines, at half speed */
      if (ok(I.row)) { var rw = W < 600 ? 700 : 1000, rh = rw * I.row.naturalHeight / I.row.naturalWidth, ro = (S.s * 0.45) % rw; for (var x2 = -ro; x2 < W; x2 += rw) ctx.drawImage(I.row, x2, H - rh * 0.9, rw, rh); }
      /* the gold cable glow, then the three cables */
      var i, it;
      for (i = 0; i < items.length; i++) { it = items[i]; if (it.k !== 'gold' || it.gone) continue; var gx = sx(it.s); if (gx > W || gx + it.w < 0) continue;
        ctx.strokeStyle = 'rgba(255,205,60,.85)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(gx, LY(it.lane, it.s)); ctx.lineTo(gx + it.w, LY(it.lane, it.s + it.w)); ctx.stroke(); }
      var flat = !wave(S.s) && !wave(S.s + W);
      for (i = 0; i < 3; i++) { for (var pass = 0; pass < 2; pass++) { ctx.strokeStyle = pass ? 'rgba(255,255,255,.35)' : 'rgba(40,40,48,.9)'; ctx.lineWidth = pass ? 1 : 3; ctx.beginPath();
          if (flat) { ctx.moveTo(0, laneY[i] - pass * 1.5); ctx.lineTo(W, laneY[i] - pass * 1.5); }
          else for (var xx = 0; xx <= W + 24; xx += 24) { var yy = LY(i, S.s + xx - W * 0.3) - pass * 1.5; if (xx) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); }
          ctx.stroke(); } }
      /* the things on the line */
      for (i = 0; i < items.length; i++) { it = items[i]; if (it.gone) continue; var X = sx(it.s - (it.k === 'eagle' ? it.ds : 0)); if (X < -260 || X > W + 260) continue; var Y = LY(it.lane, it.s - (it.k === 'eagle' ? it.ds : 0));
        if (it.k === 'keep') { var kw = CARH * 0.55, kb = Math.sin(S.t * 4) * 5; ctx.save(); ctx.globalAlpha = 0.35 + 0.25 * Math.sin(S.t * 6); ctx.fillStyle = '#fff3b0'; ctx.beginPath(); ctx.arc(X, Y + CARH * 0.45 + kb, kw * 0.75, 0, 7); ctx.fill(); ctx.restore();
          if (ok(I.keep)) var kc = I.keep.naturalWidth / 9; ctx.drawImage(I.keep, o.keep * kc, 0, kc, I.keep.naturalHeight, X - kw / 2, Y + CARH * 0.45 + kb - kw / 2, kw, kw); }
        else if (it.k === 'crys') { var cw = CARH * 0.22, bob = Math.sin(S.t * 3 + it.s) * 4; drawImg(I.crys, X - cw / 2, Y + CARH * 0.25 + bob, cw, cw * 2.1); }
        else if (it.k === 'gust') { var gw = CARH * 2.1; ctx.globalAlpha = 0.95; drawImg(I.cloud, X - gw / 2, Y - CARH * 0.15, gw, gw * 0.6); ctx.globalAlpha = 1;
          ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2; for (var k = 0; k < 4; k++) { var wy = Y + CARH * (0.2 + k * 0.18), wx = X - gw * 0.9 - ((S.t * 260 + k * 70) % 160); ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx - 50, wy); ctx.stroke(); } }
        else if (it.k === 'eagle') { var ew = CARH * 1.3, flap = Math.sin(S.t * 10 + it.s) * 0.12; ctx.save(); ctx.translate(X, Y + CARH * 0.45); ctx.scale(1, 1 + flap); drawImg(I.eagle, -ew / 2, -ew * 0.1, ew, ew * 0.2); ctx.restore(); }
        else if (it.k === 'pine') { var pim = it.alt ? I.pineB : I.pineA, ph = H - laneY[2] - CARH * 0.55, pw = ph * (ok(pim) ? pim.naturalWidth / pim.naturalHeight : 0.65); drawImg(pim, X - pw / 2, H - ph, pw, ph); } }
      /* the rival car (a little smaller: it is on the far line) */
      var rc = rival(), rx = sx(S.rs); if (rc && rx > -120 && rx < W + 120) { var rh = CARH * 0.8, rw = rh * 800 / 900, ry = LY(S.rl, S.rs) + 4; ctx.globalAlpha = 0.92;
        ctx.drawImage(rc, rc.width * 0.36, rc.height * 0.02, rc.width * 0.32, rc.height * 0.22, rx - rw * 0.17, ry - rh * 0.06, rw * 0.32, rh * 0.22);
        ctx.drawImage(rc, 0, rc.height * 0.24, rc.width, rc.height * 0.76, rx - rw * 0.53, ry + rh * 0.16, rw, rh * 0.76); ctx.globalAlpha = 1; }
      /* the car under its grip: the grip (the middle of the picture's top) on the cable; the car swings from it */
      if (ok(I.car)) { var cw2 = CARH * (800 / 900), ch2 = CARH, gx2 = W * 0.3, gy = S.y, iw = I.car.naturalWidth, ih = I.car.naturalHeight;
        ctx.save(); ctx.translate(gx2, gy); ctx.rotate(S.th * 0.8);
        ctx.drawImage(I.car, iw * 0.36, ih * 0.02, iw * 0.32, ih * 0.22, -cw2 * 0.17, -ch2 * 0.06, cw2 * 0.32, ch2 * 0.22);   /* the grip and arm only (the painted cable is cut away) */
        ctx.drawImage(I.car, 0, ih * 0.24, iw, ih * 0.76, -cw2 * 0.53, ch2 * 0.16, cw2, ch2 * 0.76);
        ctx.restore(); }
      /* sparks, snow, spray */
      for (i = 0; i < parts.length; i++) { var p = parts[i]; if (p.l <= 0) continue; ctx.globalAlpha = Math.min(1, p.l * 2); ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.sz, p.sz); }
      ctx.globalAlpha = 1;
      /* speed lines when fast */
      if (S.v > CRUISE * 1.3 && !calm) { ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2; for (var j = 0; j < 6; j++) { var ly = (j * 97 + S.s * 0.3) % H, lx = (W - ((S.s * 2 + j * 211) % (W + 200))); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 60, ly); ctx.stroke(); } }
      ctx.restore();
      /* the gate boards: pinned to the right edge until the gate comes into view, then they ride in with it */
      var g = S.gate; if (g) { var gx3 = sx(g.s); g.el.forEach(function (e, j) { var bw = e.offsetWidth || 120, X3 = Math.min(gx3, W - bw / 2 - 8);
        e.style.transform = 'translate(' + (X3 - bw / 2).toFixed(1) + 'px,' + (LY(j, Math.min(g.s, S.s + X3 - W * 0.3)) - 4).toFixed(1) + 'px)'; e.classList.toggle('far', gx3 > W - bw / 2 - 8); }); }
    }
    for (var c = 0; c < 6; c++) items.push({ k: 'crys', s: 300 + c * 46, lane: 1 });   /* a first row of crystals on his cable: go! */
    nextGen = 700; S.v = CRUISE * 0.4;
    requestAnimationFrame(function (t) { last = t; frame(t); });
    return api;
  }
  start.timeScale = 1;
  window.CCSKY = { start: start, setTimeScale: function (k) { start.timeScale = k; }, ready: true };
})();
