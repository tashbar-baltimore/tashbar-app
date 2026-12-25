/* v2/app/games/city/game.js: CITY RESCUE, the play (seat ADV-CITY, 2026-12-25; GAMES-2-REBUILD.md adventure #11).
   He drives the rescue truck through a living city, seen from above. Every call needs Grade 6 ratio math, and the math does the work:
     DOWNTOWN (day): the dispatch map has a scale. He turns map centimeters into real blocks and the GPS drops its pin exactly that many
       blocks away (a wrong number drops it on an empty lot); at the fire he sets the ruler on the map to reach the hydrant (blocks to cm).
     THE HARBOR (dusk, rising waves): three trucks, each "so many blocks in so many minutes". He finds blocks in 1 minute and takes the
       fastest one out (the rate race shows why); the truck he picked is the truck he drives, at its own speed; he works out the trip time.
     RIVER ROAD (rain, the river rising): "3 sandbags for every 2 m". He fills the ratio table for the gap, the truck carries exactly that
       many bags, and the wall builds bag by bag (too few leaves a gap the water pours through); then meters from the bags that are left.
     NIGHT SHIFT (unlocked by all three): every kind mixed, the whole city.
   Teaching first: each mission opens with Watch me (a worked call) and Together (help shown, not counted), then three calls of two questions.
   A miss names the mistake, the world shows it, the right answer is shown, the call goes on, and a fresh question of that kind comes back
   as the Last call (practice, unpaid). The same mistake twice opens How to do it by itself.
   Earned, never bought: a first-try right answer banks a SIREN (up to 3; T or the Siren button, only while driving: a burst of speed);
   each mission with a star restores its district on the station map (the lights come back on); best stars are kept on this device.
   Controls: ↑ / W gas, ↓ / S brake and back up, ← → / A D steer, T siren, G GPS steer (hold gas and the truck follows the route),
   P / Esc pause; digits, Backspace and Enter answer; 1 2 3 pick a truck; ← → move the ruler. Touch: steer, Gas, Brake, Siren, the keypad.
   Money: STAGE.right / STAGE.wrong only; the server sets every amount. The city is drawn in code (roads, roofs, water, light); the painted
   scenes are from art/. Test: node v2/tests/city.js */
(function () {
  'use strict';
  var S = window.STAGE, K = window.GKIT, B = window.CITYBANK;
  var $ = function (q) { return document.querySelector(q); };
  var Q = new URLSearchParams(location.search);
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var PIC = { open1: '/pics/baltimore-skyline.webp', open2: '/pics/bake-shabbos-street.webp', open3: '/pics/core-c45-b5-cover.webp', end: '/pics/baltimore-skyline.webp' };
  var SND = { click: 'game-sfx-click', bump: 'sfx-bump-1', siren: 'sfx-launch', horn: 'game-sfx-horn', water: 'game-sfx-water', splash: 'sfx-splash-1',
    thud: 'sfx-card-place-1', call: 'sfx-bell-2', done: 'sfx-fanfare-1', big: 'sfx-fanfare-3', rain: 'sfx-rain', thunder: 'sfx-thunder-1', whoosh: 'sfx-whoosh-2' };
  /* (named so v2/build.js copies them: /sounds/game-sfx-click.mp3 /sounds/sfx-bump-1.mp3 /sounds/sfx-launch.mp3 /sounds/game-sfx-horn.mp3
     /sounds/game-sfx-water.mp3 /sounds/sfx-splash-1.mp3 /sounds/sfx-card-place-1.mp3 /sounds/sfx-bell-2.mp3 /sounds/sfx-fanfare-1.mp3
     /sounds/sfx-fanfare-3.mp3 /sounds/sfx-right-5.mp3 /sounds/sfx-rain.mp3 /sounds/sfx-thunder-1.mp3 /sounds/sfx-whoosh-2.mp3 /sounds/game-music-city.mp3
     /sounds/game-music-boss.mp3) */
  var snd = function (n, v) { K.sound(SND[n] || n, v == null ? 0.6 : v); };
  var say = function (t) { try { S.speak(t); } catch (e) {} };

  /* ================= the city ================= */
  var U = 110, RW = 46, N = 20;   /* a block is U world units from one corner to the next; roads RW wide; corners 0..N each way */
  var SKY = { day: { ground: '#7fae5a', road: '#4a4f57', tint: null, lamps: false },
    dusk: { ground: '#6f9a55', road: '#41454c', tint: 'rgba(60,30,90,0.28)', lamps: true },
    rain: { ground: '#5f8a4e', road: '#3c4048', tint: 'rgba(30,45,70,0.32)', lamps: true },
    night: { ground: '#3d5a38', road: '#2c3036', tint: 'rgba(10,15,45,0.5)', lamps: true } };
  var ROOF = { A: ['#c9805a', '#b5654a', '#d8a36b', '#9aa3ad', '#c4b49a', '#8d7a6b'], B: ['#8fa2b3', '#6f8597', '#b7a58c', '#a56b4f', '#7b8a6f'],
    C: ['#b98f64', '#a1745a', '#c9b089', '#8a9a74', '#9d8370'], N: ['#7d6a5e', '#6a6f78', '#8a7b6a', '#5e6670'] };
  function hash(i, j) { var h = (i * 374761393 + j * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function buildCity(M) {
    var id = M.id, C = { id: id, sky: SKY[M.sky], blocks: [], station: { i: 10, j: 12 }, harborX: null, river: null, bridges: [] };
    if (id === 'B') { C.harborX = 15 * U + RW / 2; C.station = { i: 6, j: 10 }; }
    if (id === 'C' || id === 'N') { C.river = { y0: 10 * U + RW / 2, y1: 11 * U - RW / 2 }; C.bridges = [3, 9, 15]; C.station = { i: 9, j: 14 }; }
    var pal = ROOF[id] || ROOF.A;
    for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) {
      var h = hash(i + (id.charCodeAt(0) * 7), j), kind = h < 0.1 ? 'park' : h < 0.14 ? 'lot' : 'bld';
      if (C.harborX != null && i >= 15) kind = 'water';
      if (C.river && j === 10) kind = 'water';
      if (i === C.station.i && j === C.station.j) kind = 'station';
      C.blocks.push({ i: i, j: j, kind: kind, col: pal[Math.floor(hash(j, i + 3) * pal.length)], tall: 0.35 + hash(i + 11, j + 5) * 0.65, sub: Math.floor(hash(i + 2, j + 9) * 4) });
    }
    C.water = function (x, y) {
      if (C.harborX != null && x > C.harborX) return true;
      if (C.river && y > C.river.y0 && y < C.river.y1) { for (var b = 0; b < C.bridges.length; b++) if (Math.abs(x - C.bridges[b] * U) < RW / 2 + 2) return false; return true; }
      return false; };
    C.solid = function (x, y) {   /* inside a block (not on a road) or in water */
      if (x < -RW / 2 || y < -RW / 2 || x > N * U + RW / 2 || y > N * U + RW / 2) return true;
      if (C.water(x, y)) return true;
      var i = Math.floor((x + RW / 2) / U), j = Math.floor((y + RW / 2) / U), lx = x - i * U, ly = y - j * U;
      if (i < 0 || j < 0 || i >= N || j >= N) return false;
      return lx > RW / 2 && lx < U - RW / 2 && ly > RW / 2 && ly < U - RW / 2; };
    C.node = function (i, j) { return i >= 0 && j >= 0 && i <= N && j <= N && !C.water(i * U, j * U); };
    C.edge = function (a, b) { return C.node(a.i, a.j) && C.node(b.i, b.j) && !C.water((a.i + b.i) * U / 2, (a.j + b.j) * U / 2); };
    return C;
  }
  function bfs(C, from, to) {   /* the GPS: the shortest route along the roads, corner to corner */
    var key = function (n) { return n.i + ',' + n.j; }, prev = {}, q = [from], seen = {}; seen[key(from)] = 1;
    while (q.length) { var n = q.shift(); if (n.i === to.i && n.j === to.j) break;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var m = { i: n.i + d[0], j: n.j + d[1] }, k = key(m);
        if (!seen[k] && C.edge(n, m)) { seen[k] = 1; prev[k] = n; q.push(m); } }); }
    if (!seen[key(to)]) return null;
    var path = [to], c = to; while (key(c) !== key(from)) { c = prev[key(c)]; path.unshift(c); } return path; }
  function nearestNode(C, x, y) { var i = clamp(Math.round(x / U), 0, N), j = clamp(Math.round(y / U), 0, N);
    if (C.node(i, j)) return { i: i, j: j }; for (var r = 1; r < 4; r++) for (var di = -r; di <= r; di++) for (var dj = -r; dj <= r; dj++) if (C.node(i + di, j + dj)) return { i: i + di, j: j + dj }; return { i: 0, j: 0 }; }
  /* a corner exactly D blocks of road away (the scale call: the GPS pin sits where his number says) */
  function cornerAt(C, from, D, avoid) {
    var dist = {}, q = [from], key = function (n) { return n.i + ',' + n.j; }; dist[key(from)] = 0; var hits = [];
    while (q.length) { var n = q.shift(), d = dist[key(n)]; if (d === D) { hits.push(n); continue; }
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (s) { var m = { i: n.i + s[0], j: n.j + s[1] }; if (dist[key(m)] == null && C.edge(n, m)) { dist[key(m)] = d + 1; q.push(m); } }); }
    hits = hits.filter(function (h) { return !avoid || h.i !== avoid.i || h.j !== avoid.j; });
    return hits.length ? hits[Math.floor(Math.random() * hits.length)] : null; }

  /* ================= state ================= */
  var cv = $('#world'), ctx = cv.getContext('2d'), ui = $('#ui');
  var P = { mission: Q.get('m') || null, from: Q.get('from') || '' };
  var R = null, C = null, paused = false, keys = {}, last = 0, shake = 0, fps = { n: 0, t: 0, v: 0, low: 99 };
  var tr = { x: 0, y: 0, a: -Math.PI / 2, v: 0, siren: 0, charges: 0, veh: 'Ladder truck', vmax: 300, bags: 0 };
  var parts = [], drops = [], walls = [], cars = [], hornAt = 0;
  var still = function () { return K.still(); };
  var store = { get: function (k, d) { try { var v = localStorage.getItem('city-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('city-' + k, JSON.stringify(v)); } catch (e) {} } };
  function bestOf(id) { return +(store.get('best-' + id, 0)) || 0; }

  /* ================= the title: the station map ================= */
  function title() {
    K.hush(); R = null; paused = false; timers.length = 0; C = buildCity(B.mission('A')); placeTruck(); makeCars(18); setPhase('title');
    var lit = { A: bestOf('A') > 0, B: bestOf('B') > 0, C: bestOf('C') > 0 }, all = lit.A && lit.B && lit.C;
    var rec = P.mission || (!lit.A ? 'A' : !lit.B ? 'B' : !lit.C ? 'C' : 'N');
    ui.innerHTML = '<div class="cr-title"><div class="cr-tcard">' +
      '<h1>City Rescue</h1><p class="cr-tline">Drive the rescue truck. Every call needs ratio math. Your numbers send the truck.</p>' +
      '<div class="cr-hub" aria-label="The city: districts with their lights back on">' + ['A', 'B', 'C'].map(function (d) { var m = B.mission(d);
        return '<div class="cr-dist' + (lit[d] ? ' lit' : '') + '"><b>' + esc(m.district) + '</b><span>' + (lit[d] ? 'Lights back on' : 'Dark: needs help') + '</span></div>'; }).join('') + '</div>' +
      '<div class="cr-missions" role="radiogroup" aria-label="Mission">' + B.missions.map(function (m) { var lock = m.id === 'N' && !all;
        return '<button class="cr-mis' + (m.id === rec ? ' on' : '') + '" data-m="' + m.id + '" role="radio" aria-checked="' + (m.id === rec) + '"' + (lock ? ' disabled' : '') + '>' +
          '<b>' + esc(m.name) + '</b><span>' + esc(lock ? 'Opens when all three districts have lights' : m.grade) + '</span><em>' + '★'.repeat(bestOf(m.id)) + '☆'.repeat(3 - bestOf(m.id)) + '</em></button>'; }).join('') + '</div>' +
      '<p class="cr-log">Sirens used in all: <b>' + (store.get('sirens', 0) || 0) + '</b> · Calls answered: <b>' + (store.get('calls', 0) || 0) + '</b></p>' +
      '<button class="st-go cr-start" id="go">Start the shift</button>' +
      '<p class="cr-keys"><span>↑ ↓</span> gas, brake · <span>← →</span> steer · <span>G</span> GPS steer · <span>T</span> siren · <span>P</span> pause</p></div></div>';
    var pick = rec;
    ui.querySelectorAll('.cr-mis').forEach(function (b) { b.onclick = function () { pick = b.dataset.m; ui.querySelectorAll('.cr-mis').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); snd('click', 0.4); }; });
    $('#go').onclick = function () { snd('click', 0.4); P.mission = pick; if (Q.get('skipopen') === '1' || window.__crSeenOpen) begin(pick); else opening(pick); };
  }
  function opening(id) {
    window.__crSeenOpen = true;
    K.opening({ title: 'City Rescue', music: 'game-music-city', scenes: [
      { bg: PIC.open1, line: 'The city at night. A call comes in.', alt: 'Tall city buildings lit up in the evening, reflected in harbor water' },
      { bg: PIC.open2, line: 'Every street, every block. You know the way.', alt: 'A neighbourhood street at sunset with the shul lit up' },
      { bg: PIC.open3, line: 'Work out the numbers. Your numbers send the truck.', alt: 'A lighthouse in a stormy bay at night' }], onDone: function () { begin(id); } });
  }

  /* ================= a run ================= */
  /* the traffic: cars drive the streets and pull over to the curb for the rescue truck (lights on while it drives a call) */
  var CARC = ['#3f6fb5', '#e8e4da', '#2f2f35', '#8a9aa8', '#6b8f4e', '#b88a3e', '#7a4a8c'];
  function makeCars(n) { cars = [];
    for (var k = 0; k < n; k++) { var horiz = k % 2 === 0, line, tries = 0;
      do { line = 1 + Math.floor(Math.random() * (N - 1)); tries++; } while (tries < 30 && (horiz ? (C.river && (line === 10 || line === 11)) : (C.river && C.bridges.indexOf(line) < 0 && false)));
      cars.push({ h: horiz, line: line, p: Math.random() * N * U, dir: Math.random() < 0.5 ? 1 : -1, sp: 70 + Math.random() * 50, side: 0, col: CARC[k % CARC.length], len: 16 + Math.random() * 6 }); } }
  function carXY(c) { var lane = c.dir * (11 + c.side * 9); return c.h ? { x: c.p, y: c.line * U + lane } : { x: c.line * U - lane, y: c.p }; }
  function updateCars(dt) {
    var calling = R && (R.phase === 'drive');
    cars.forEach(function (c) { var q = carXY(c), d = Math.hypot(q.x - tr.x, q.y - tr.y), pull = calling && d < 170;
      c.side += ((pull ? 1 : 0) - c.side) * Math.min(1, dt * 4);   /* ease to the curb and back */
      var sp = pull ? Math.max(0, c.sp * (d - 60) / 110) : c.sp; c.v = sp;
      c.p += c.dir * sp * dt;
      var nq = carXY(c);
      if (C.solid(nq.x, nq.y) || c.p < -RW || c.p > N * U + RW) { c.dir = -c.dir; if (c.p < 0) c.p = 0; if (c.p > N * U) c.p = N * U; }   /* a dead end or the edge: turn round */
      if (d < 22 && Math.abs(tr.v) > 40 && R && R.gt - hornAt > 1.2) { hornAt = R.gt; snd('horn', 0.35); tr.v *= -0.2; shake = still() ? 0 : 0.2; if (R) R.honks = (R.honks || 0) + 1; }
    }); }
  function placeTruck() { tr.x = C.station.i * U + U / 2; tr.y = C.station.j * U + U + 2; var n = nearestNode(C, tr.x, tr.y); tr.x = n.i * U; tr.y = n.j * U; tr.a = 0; tr.v = 0; tr.siren = 0; cam.x = tr.x; cam.y = tr.y; }
  var cam = { x: 0, y: 0, z: 1 };
  function begin(id) {
    var M = B.mission(id || P.mission || 'A'); P.mission = M.id; timers.length = 0; paused = false; var pz = $('#pause'); if (pz) pz.remove();
    C = buildCity(M); walls = []; parts = []; placeTruck(); makeCars(M.id === 'N' ? 10 : 18);
    var deal = B.deal(M.id), steps = [];
    if (deal.model) steps.push({ t: 'item', it: deal.model });
    if (deal.together) steps.push({ t: 'item', it: deal.together });
    deal.calls.forEach(function (c, i) { steps.push({ t: 'call', c: c, n: i }); });
    steps.push({ t: 'last' });
    R = { M: M, deal: deal, steps: steps, cur: null, call: null, callN: -1, first: 0, misses: 0, slips: {}, retry: [], total: deal.calls.length * 2, log: [], gt: 0,
      phase: 'ask', dest: null, path: null, odo: 0, flood: 0, coachFirst: 0, sirens: 0, assist: touchy(), lastRoute: 0, howOpen: false, calls: 0 };
    tr.charges = 0; tr.bags = 0; tr.veh = 'Ladder truck'; tr.vmax = 300;
    S.mount({ grower: { label: 'Calls', slots: R.total }, key: 'city-' + M.id });
    ui.innerHTML = '<div class="cr-run">' +
      '<div id="hud"></div>' +
      '<div class="cr-top"><div class="cr-stage" id="stg"></div><button class="cr-pause" id="pz" aria-label="Pause">⏸</button></div>' +
      '<div class="cr-card" id="card" aria-live="polite"></div>' +
      '<div class="cr-status" id="status" hidden></div>' +
      '<div class="cr-side"><div class="cr-siren" id="sr" aria-label="Sirens banked"></div><div class="cr-odo" id="odo" hidden></div></div>' +
      '<div class="cr-pad" id="pad" hidden><div class="cr-steer"><button class="cr-b" id="bl" aria-label="Steer left">◀</button><button class="cr-b" id="br" aria-label="Steer right">▶</button></div>' +
      '<div class="cr-btns"><button class="cr-b cr-gps" id="bgps" aria-pressed="' + R.assist + '">GPS steer</button><button class="cr-b cr-sbtn" id="bs">Siren</button><button class="cr-b cr-brake" id="bb">Brake</button><button class="cr-b cr-gas" id="bg">Gas</button></div></div></div>';
    wirePad(); hud();
    $('#pz').onclick = function () { pause(true); };
    K.music.play('game-music-city'); K.music.level(0);
    stage(M.name, M.mixed ? 'Every kind of call, all over the city.' : 'Watch me first. Then we do one together.');
    banner(M.district, M.grade); snd('call', 0.4);
    if (M.sky === 'rain') snd('rain', 0.25);
    later(0.8, next);
  }
  function touchy() { return (navigator.maxTouchPoints > 0) || ('ontouchstart' in window); }
  function hud() { var h = $('#hud'); if (!h) return; h.innerHTML = S.hud(); S.wire();
    var sr = $('#sr'); if (sr) sr.innerHTML = '<b>Sirens</b>' + [0, 1, 2].map(function (i) { return '<i class="' + (i < tr.charges ? 'on' : '') + '"></i>'; }).join('') + (tr.siren > 0 ? '<em>SIREN!</em>' : '');
    var bs = $('#bs'); if (bs) bs.disabled = !(tr.charges > 0) || !R || R.phase !== 'drive' || tr.siren > 0; }
  function stage(a, b) { var s = $('#stg'); if (s) s.innerHTML = '<b>' + esc(a) + '</b><span>' + esc(b || '') + '</span>'; }
  function banner(a, b) { document.querySelectorAll('.cr-banner').forEach(function (x) { x.remove(); }); var d = document.createElement('div'); d.className = 'cr-banner'; d.innerHTML = '<b>' + esc(a) + '</b>' + (b ? '<span>' + esc(b) + '</span>' : ''); ui.appendChild(d); setTimeout(function () { d.remove(); }, 2400); }
  function card(h) { var c = $('#card'); if (!c) return; c.hidden = !h; c.innerHTML = h || ''; }
  function status(t) { var s = $('#status'); if (!s) return; s.hidden = !t; s.innerHTML = t || ''; }
  var timers = [];
  function later(sec, fn) { timers.push({ t: (R ? R.gt : 0) + sec, fn: fn }); }
  function setPhase(p) { if (R) R.phase = p; var pad = $('#pad'); if (pad) pad.hidden = p !== 'drive'; var o = $('#odo'); if (o) o.hidden = p !== 'drive'; document.documentElement.dataset.crPhase = p; hud(); }

  /* the steps of the shift: Watch me, Together, three calls, the Last call, the end */
  function next() {
    if (!R || R.phase === 'done') return;
    var s = R.steps.shift(); if (!s) return finish();
    if (s.t === 'item') return ask(s.it, next);
    if (s.t === 'call') return runCall(s.c, s.n);
    if (s.t === 'last') { if (!R.retry.length) return next();
      stage('Last call', 'One more of the kind you missed. Practice.'); banner('Last call', 'Practice the one you missed');
      var items = R.retry.slice(0, 3); R.retry = [];
      var go = function () { var it = items.shift(); if (!it) return next(); it.practice = true; ask(it, go); }; return later(1, go); }
  }
  function runCall(c, n) {
    R.call = c; R.callN = n; var M = R.M, big = n === 2;
    stage('Call ' + (n + 1) + ' of 3', c.what + ' ' + c.place + '!');
    banner('Call ' + (n + 1) + (big ? ' · the big one' : ''), c.what + ' ' + c.place); snd('call', 0.55); say(c.what + ' ' + c.place + '!');
    if (big) { K.music.play('game-music-boss'); if (M.sky === 'rain') snd('thunder', 0.4); }
    var a = c.items[0], b = c.items[1];
    var order = /^(rate|fastest)$/.test(a.kind) ? ['q0', 'q1', 'drive'] : ['q0', 'drive', 'q1'];
    var go = function () { var o = order.shift(); if (!o) { R.calls++; store.set('calls', (store.get('calls', 0) || 0) + 1); return later(1.2, next); }
      if (o === 'q0') return ask(a, go);
      if (o === 'q1') return ask(b, go);
      if (o === 'drive') return drive(c, a, go); };
    later(1.1, go);
  }

  /* ================= a question ================= */
  function ask(it, done) {
    R.cur = it; it.tries = it.tries || 0; var fired = false; R.done = function () { if (fired) return; fired = true; var g = $('#gotit'); if (g) g.disabled = true; done(); };   /* once only: a double tap never skips a step */ R.typed = ''; R.ruler = 0; R.pickd = -1; R.tq = R.gt; setPhase('ask');
    if (!it.model && !it.coach) { S.item(); if (it.practice) { S.miss = true; S.prevMiss = true; } }
    var head = it.model ? '<p class="cr-tag cr-watch">Watch me</p>' : it.coach ? '<p class="cr-tag cr-tog">Together</p>' : it.practice ? '<p class="cr-tag">Practice</p>' : '';
    var help = it.coach ? '<p class="cr-help">' + esc(it.kind === 'fastest' ? B.howTo(it)[0] + ' Do the same for the other two.' : B.howTo(it).slice(0, 2).join(' ')) + '</p>' : '';
    card(head + '<p class="cr-q">' + esc(it.q) + ' <button class="cr-say" data-say="' + esc(it.say) + '" aria-label="Hear it again">🔊</button></p>' + help +
      '<div class="cr-model" id="model">' + modelHTML(it) + '</div><div class="cr-in" id="in">' + inputHTML(it) + '</div><div class="cr-coach" id="coach" hidden></div>');
    wireInput(it); drawMini(it);
    if (it.model) return watchMe(it);
  }
  /* the model each kind teaches with: the scale bar (a double number line), the trucks' rates, the ratio table */
  function modelHTML(it) {
    switch (it.kind) {
      case 'toReal': case 'toMap': case 'scale2': return '<canvas id="mini" width="360" height="120" aria-label="The dispatch map with its scale"></canvas>' +
        '<p class="cr-scale">Scale: <b>' + (it.kind === 'scale2' ? it.a + ' cm = ' + it.b + ' blocks' : '1 cm = ' + it.k + ' blocks') + '</b></p>';
      case 'rate': case 'time': return '<table class="cr-tab"><tr><th>blocks</th><td>' + (it.kind === 'rate' ? it.d : it.r) + '</td><td>' + (it.kind === 'rate' ? '?' : it.d) + '</td></tr>' +
        '<tr><th>minutes</th><td>' + (it.kind === 'rate' ? it.t : 1) + '</td><td>' + (it.kind === 'rate' ? 1 : '?') + '</td></tr></table>';
      case 'fastest': return '<div class="cr-race" id="race">' + it.list.map(function (x, i) { return '<div class="cr-lane" data-i="' + i + '"><span>' + esc(x.name) + '</span><i style="width:0%"></i></div>'; }).join('') + '</div>';
      case 'table': case 'tableBack': {
        var cols = [1, 2], tgt = it.n; var cells = cols.map(function (c) { return '<td>' + (c * it.b) + '</td>'; }).join(''), bags = cols.map(function (c) { return '<td>' + (c * it.a) + '</td>'; }).join('');
        return '<table class="cr-tab cr-ratio"><tr><th>meters</th>' + cells + '<td class="cr-gap">' + (it.kind === 'table' ? it.m : '?') + '</td></tr>' +
          '<tr><th>sandbags</th>' + bags + '<td class="cr-gap">' + (it.kind === 'table' ? '?' : it.bags) + '</td></tr></table>' +
          '<div class="cr-bags" id="bags" aria-hidden="true"></div>'; }
    }
    return '';
  }
  function inputHTML(it) {
    if (it.input === 'pick') return '<div class="cr-picks">' + it.list.map(function (x, i) { return '<button class="cr-pick" data-i="' + i + '"><small>' + (i + 1) + '</small><b>' + esc(x.name) + '</b><span>' + x.d + ' blocks in ' + x.t + ' min</span></button>'; }).join('') + '</div>';
    if (it.input === 'ruler') return '<label class="cr-rlab">Ruler: <b id="rv">0</b> cm<input type="range" id="ruler" min="0" max="8" step="1" value="0" aria-label="Ruler length in centimeters"></label><button class="st-go" id="send">Set the pin</button>';
    return '<div class="cr-ans"><span id="typed" class="cr-typed" aria-live="polite">&nbsp;</span><em>' + esc(it.unit) + '</em></div>' +
      '<div class="cr-keypad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, '⌫'].map(function (k) { return '<button class="cr-k" data-k="' + k + '">' + k + '</button>'; }).join('') + '<button class="st-go cr-k" id="send">Go</button></div>';
  }
  function wireInput(it) {
    var c = $('#card'); if (!c) return;
    c.querySelectorAll('.cr-k[data-k]').forEach(function (b) { b.onclick = function () { typeKey(String(b.dataset.k)); }; });
    c.querySelectorAll('.cr-pick').forEach(function (b) { b.onclick = function () { submit(+b.dataset.i); }; });
    var r = $('#ruler'); if (r) r.oninput = function () { R.ruler = +r.value; $('#rv').textContent = r.value; drawMini(it); };
    var s = $('#send'); if (s) s.onclick = function () { submit(it.input === 'ruler' ? R.ruler : (R.typed === '' ? null : +R.typed)); };
    if (it.model) c.querySelectorAll('button:not(.cr-say), input').forEach(function (b) { b.disabled = true; });
  }
  function typeKey(k) {
    if (!R || R.phase !== 'ask' || !R.cur || R.cur.model) return;
    if (R.cur.input === 'ruler') { if (/^[0-8]$/.test(k)) { setRuler(+k); } return; }
    if (k === '⌫') R.typed = R.typed.slice(0, -1); else if (/^\d$/.test(k) && R.typed.length < 3) R.typed += k;
    var t = $('#typed'); if (t) t.innerHTML = R.typed ? esc(R.typed) : '&nbsp;'; snd('click', 0.25);
  }
  function setRuler(v) { R.ruler = clamp(v, 0, 8); var r = $('#ruler'); if (r) r.value = R.ruler; var rv = $('#rv'); if (rv) rv.textContent = R.ruler; drawMini(R.cur); }
  function coach(t) { var c = $('#coach'); if (!c) return; c.hidden = !t; if (t) c.innerHTML = t; }

  /* the dispatch map: a straight line east from the truck with centimeter marks; the pin sits where his number puts it */
  function drawMini(it, wrongAt) {
    var m = $('#mini'); if (!m || !it) return; var g = m.getContext('2d'), W = m.width, H = m.height, cm = 38, x0 = 26, y = 58;
    g.clearRect(0, 0, W, H); g.fillStyle = '#e9e2cf'; g.fillRect(0, 0, W, H);
    for (var gx = 0; gx < W; gx += 19) { g.fillStyle = 'rgba(120,110,90,0.12)'; g.fillRect(gx, 0, 1, H); }
    g.fillStyle = '#7d8a96'; g.fillRect(0, y - 5, W, 10);   /* the avenue */
    g.fillStyle = '#c0392b'; g.beginPath(); g.arc(x0, y, 7, 0, 7); g.fill(); g.fillStyle = '#333'; g.font = '12px Andika, sans-serif'; g.fillText('truck', x0 - 4, y - 12);
    var len = it.kind === 'toMap' ? R.ruler : it.kind === 'scale2' ? it.m : it.m;
    /* the ruler */
    g.fillStyle = '#f6d36b'; g.fillRect(x0, y + 12, 8 * cm, 14); g.strokeStyle = '#8a6d1d'; g.strokeRect(x0, y + 12, 8 * cm, 14);
    for (var k = 0; k <= 8; k++) { g.fillStyle = '#5a4510'; g.fillRect(x0 + k * cm, y + 12, 1.5, k <= len ? 14 : 7); g.fillText(String(k), x0 + k * cm - 3, y + 40); }
    if (len > 0) { g.fillStyle = 'rgba(192,57,43,0.25)'; g.fillRect(x0, y + 12, len * cm, 14); }
    var pin = function (px, col, txt) { g.fillStyle = col; g.beginPath(); g.moveTo(px, y - 6); g.lineTo(px - 8, y - 22); g.arc(px, y - 24, 8, Math.PI * 0.8, Math.PI * 2.2); g.closePath(); g.fill(); if (txt) { g.fillStyle = '#222'; g.fillText(txt, px - 18, y - 36); } };
    if (it.kind !== 'toMap' && it.m) pin(x0 + it.m * cm, '#c0392b', it.kind === 'scale2' ? 'tower' : 'the call');
    if (it.kind === 'toMap' && R.ruler > 0) pin(x0 + R.ruler * cm, R.cur && R.cur.shown ? '#2e8b57' : '#2471a3', 'hydrant?');
    if (wrongAt != null) pin(x0 + wrongAt * cm, '#888', 'not here');
  }

  /* Watch me: the steps play one by one, then the answer goes in by itself and the world does it */
  function watchMe(it) {
    var st = B.watch(it), i = 0;
    var show = function () { if (!R || R.cur !== it) return; coach('<b>Watch me. ' + (i + 1) + ' of ' + st.length + ':</b> ' + esc(st[i])); say(st[i]);
      if (it.kind === 'table') fillBags(Math.min(it.ans, (i + 1) * Math.ceil(it.ans / st.length)));
      i++; if (i < st.length) later(2.6, show); else later(2.6, function () { if (!R || R.cur !== it) return;
        if (it.input === 'num') { R.typed = String(it.ans); var t = $('#typed'); if (t) t.textContent = R.typed; }
        coach('<b>That is how.</b> Now you do one with me.'); var b = document.createElement('button'); b.className = 'st-go'; b.id = 'gotit'; b.textContent = 'Got it';
        $('#in').appendChild(b); b.onclick = function () { snd('click', 0.4); R.done && R.done(); }; }); };
    show();
  }
  function fillBags(n) { var b = $('#bags'); if (!b) return; var h = ''; for (var i = 0; i < Math.min(n, 30); i++) h += '<i></i>'; b.innerHTML = h; }

  /* ================= answering ================= */
  function submit(v) {
    if (!R || R.phase !== 'ask' || !R.cur || R.cur.model || v == null || v === '' || isNaN(v)) return;
    var it = R.cur; if (it.input === 'ruler' && v === 0) { coach('Move the ruler first: ← → or drag it.'); return; }
    var j = B.judge(it, v), el = $('#card');
    R.log.push({ kind: it.kind, ok: j.ok, first: !it.tries && !it.coach && !it.practice, coach: !!it.coach, practice: !!it.practice, slip: j.slip || null, ms: Math.round((R.gt - R.tq) * 1000) });
    if (it.kind === 'fastest') race(it, v);
    if (j.ok) return rightAns(it, el, v);
    wrongAns(it, el, j, v);
  }
  function rightAns(it, el, v) {
    if (it.coach) { R.coachFirst += it.tries ? 0 : 1; S.note && S.note('Together, right!', el, 'right'); snd('sfx-right-5'); }
    else { S.right(el, { what: it.kind === 'table' || it.kind === 'tableBack' ? 'the wall' : it.kind === 'fastest' ? 'the truck' : 'the call' });
      if (!it.tries && !it.practice) { R.first++; tr.charges = Math.min(3, tr.charges + 1); } }   /* a siren only from an unaided first try */
    K.music.level(S.streak || 0); it.shown = true; coach('<b>Right!</b> ' + esc(B.howTo(it).slice(-1)[0]));
    lockInput(); worldDoes(it, true);
    later(it.kind === 'fastest' ? 2.4 : 1.4, function () { if (R && R.cur === it) R.done(); });
    hud();
  }
  function wrongAns(it, el, j, v) {
    it.tries++; R.misses++; R.slips[j.slip] = (R.slips[j.slip] || 0) + 1; setPhase('miss');
    if (!it.coach) S.wrong(el); else snd('game-sfx-soft-miss', 0.5);
    shake = still() ? 0 : 0.35; worldShows(it, v);
    var h = K.miss({ line: j.why, host: $('.cr-run') || document.body, howTo: function (hh) { howTo(it, hh); }, onGo: function () { afterMiss(it); } });
    if (R.slips[j.slip] === 2 && h) howTo(it, h);   /* the same mistake twice: How to do it opens by itself */
    hud();
  }
  function afterMiss(it) {
    if (!R || R.cur !== it) return;
    if (!it.coach && !it.practice && R.retry.length < 3) R.retry.push(B.again(it));   /* a fresh one of this kind comes back as the Last call */
    it.shown = true; setPhase('ask'); lockInput();
    if (it.input === 'ruler') setRuler(it.ans); if (it.input === 'num') { R.typed = String(it.ans); var t = $('#typed'); if (t) { t.textContent = R.typed; t.classList.add('cr-fixed'); } }
    if (it.input === 'pick') { var b = document.querySelector('.cr-pick[data-i="' + it.ans + '"]'); if (b) b.classList.add('cr-right'); }
    coach('<b>The right answer:</b> ' + esc(B.howTo(it).slice(-1)[0]) + ' <button class="st-go" id="gotit">Go on</button>');
    worldDoes(it, false);
    var g = $('#gotit'); if (g) g.onclick = function () { snd('click', 0.4); if (R && R.cur === it) R.done(); };
  }
  function lockInput() { var c = $('#card'); if (c) c.querySelectorAll('.cr-k, .cr-pick, #ruler, #send').forEach(function (b) { b.disabled = true; }); }
  function howTo(it, h) {
    var steps = B.howTo(it), d = document.createElement('div'); d.className = 'cr-how';
    d.innerHTML = '<h2>How to do it</h2><ol>' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol><button class="st-go" id="howok">Got it</button>';
    var bar = document.querySelector('.gk-miss'); if (bar) bar.hidden = true;
    ui.appendChild(d); say(steps.join(' ')); R.howOpen = true;
    d.querySelector('#howok').onclick = function () { d.remove(); R.howOpen = false; if (h && h.close) h.close(false); };
  }
  /* the rate race: each truck's bar runs at its blocks-a-minute, so the fastest visibly wins */
  function race(it, v) {
    var top = Math.max.apply(null, it.list.map(function (x) { return x.r; }));
    document.querySelectorAll('.cr-lane').forEach(function (l) { var i = +l.dataset.i, x = it.list[i], bar = l.querySelector('i');
      l.classList.toggle('cr-me', i === v); bar.style.transition = still() ? 'none' : 'width 1.8s linear'; bar.style.width = Math.round(100 * x.r / top) + '%';
      l.querySelector('span').textContent = x.name + ' · ' + x.r + ' blocks a minute'; });
  }

  /* what the world does with his number (right, or after the right answer is shown) */
  function worldDoes(it, right) {
    switch (it.kind) {
      case 'toReal': case 'scale2': drawMini(it); break;
      case 'toMap': drawMini(it); if (R.call && R.dest) { hose(); snd('water', 0.5); } break;
      case 'rate': tr.veh = it.veh; tr.vmax = 220 + it.ans * 14; R.rate = it.ans; snd('horn', 0.4); break;
      case 'fastest': { var x = it.list[it.ans]; tr.veh = x.name; tr.vmax = 220 + x.r * 14; R.rate = x.r; snd('horn', 0.45); break; }
      case 'table': fillBags(it.ans); tr.bags = it.ans; break;
      case 'tableBack': fillBags(it.bags); if (R.dest) buildWall(it.ans, true); break;
    }
  }
  function worldShows(it, v) {   /* the mistake, shown: the pin on an empty lot, a wall too short or too long */
    if (it.kind === 'toReal' || it.kind === 'scale2') { drawMini(it, clamp(it.kind === 'scale2' ? v / it.b * it.a : v / it.k, 0, 9)); }
    if (it.kind === 'toMap') { drawMini(it, null); }
    if (it.kind === 'table' || it.kind === 'tableBack') { fillBags(it.kind === 'table' ? v : it.bags); var b = $('#bags'); if (b) b.classList.add(v < it.ans ? 'cr-short' : 'cr-long'); }
  }

  /* ================= driving to the call ================= */
  function drive(c, it, done) {
    var from = nearestNode(C, tr.x, tr.y), dest = null, D;
    if (it.kind === 'toReal' || it.kind === 'scale2') { D = it.ans; dest = cornerAt(C, from, D); }   /* the pin exactly his (right) number of blocks away */
    var exact = !!dest, kind = /^(rate|fastest)$/.test(c.items[0].kind) ? 'harbor' : /^table/.test(c.items[0].kind) ? 'flood' : 'fire';
    if (!dest) { for (var k = 0; k < 40 && !dest; k++) { D = 5 + Math.floor(Math.random() * 5); dest = cornerAt(C, from, D); } }
    if (C.river && kind === 'flood') {   /* the flood calls are on the riverbank */
      var bank = []; for (var i = 1; i < N; i++) { [10, 11].forEach(function (j) { if (C.node(i, j) && Math.abs(i - from.i) + Math.abs(j - from.j) >= 4) bank.push({ i: i, j: j }); }); }
      if (bank.length) dest = bank[Math.floor(Math.random() * bank.length)]; }
    R.dest = { i: dest.i, j: dest.j, x: dest.i * U, y: dest.j * U, kind: kind, place: c.place, big: R.callN === 2, D: exact ? D : null, t0: R.gt };
    if (!/^(rate|fastest)$/.test(c.items[0].kind)) R.rate = 0;
    R.path = bfs(C, from, dest); R.route = R.path ? R.path.length - 1 : 0; R.odo = 0; R.flood = 0; R.afterDrive = done;
    if (R.path && R.path.length > 1 && Math.abs(tr.v) < 5) { tr.x = from.i * U; tr.y = from.j * U; tr.a = Math.atan2(R.path[1].j - from.j, R.path[1].i - from.i); }   /* the truck pulls out facing its route */
    card(''); setPhase('drive');
    status('<b>Drive to ' + esc(c.place) + '!</b> <span>' + (exact ? 'GPS: ' + D + ' blocks of road, just as you worked out.' : 'Follow the GPS.') + '</span>');
    if (R.dest.kind === 'flood') status('<b>Drive to ' + esc(c.place) + '!</b> <span>' + tr.bags + ' sandbags on the truck. Follow the GPS.</span>');
    say('Drive to ' + c.place + '!'); snd('siren', 0.35);
  }
  function arrive() {
    var d = R.dest; setPhase('scene'); tr.v = 0; status('');
    if (d.kind === 'fire') { snd('water', 0.6); spray(d.x + 45, d.y + 45, 1.4); later(1.2, function () { d.out = true; burst(d.x + 45, d.y + 45, 'steam', 24); }); }
    if (d.kind === 'harbor') { snd('horn', 0.6); snd('splash', 0.5); burst(d.x, d.y, 'spark', 30); d.out = true; }
    if (d.kind === 'flood') { buildWall(tr.bags, false); tr.bags = 0; }
    var line = d.kind === 'fire' ? 'The fire is out. Good driving!' : d.kind === 'harbor' ? 'You got there. The crew is safe!' : 'The wall is holding!';
    banner(d.place, line); K.cheer && K.cheer('right', { what: d.place, el: $('#stg') || document.body });
    later(1.8, function () { var f = R.afterDrive; R.afterDrive = null; f && f(); });
  }
  function hose() { var d = R.dest; if (!d) return; spray(d.x + 45, d.y + 45, 1); d.out = true; }
  /* the hose: a stream of drops from the truck's nozzle to the target, for a second or so */
  function spray(x, y, sec) { var n = Math.round((still() ? 18 : 60) * sec); for (var i = 0; i < n; i++) { var dl = i / n * sec, dx = x - tr.x, dy = y - tr.y, L = Math.hypot(dx, dy) || 1, sp = 260;
      parts.push({ x: tr.x, y: tr.y, vx: dx / L * sp + (Math.random() - 0.5) * 30, vy: dy / L * sp + (Math.random() - 0.5) * 30, life: L / sp, t: -dl, kind: 'water' }); } }
  function buildWall(n, second) { var d = R.dest; if (!d) return; var base = walls.filter(function (w) { return w.d === d; }).length;
    for (var i = 0; i < n; i++) walls.push({ d: d, k: base + i, at: R.gt + i * (still() ? 0 : 0.06) }); snd('thud', 0.5); if (!second) R.flood = Math.max(0, R.flood - 0.5); d.out = true; }
  function burst(x, y, kind, n) { if (still()) n = Math.ceil(n / 3); for (var i = 0; i < n; i++) { var a = Math.random() * 6.28, s = 30 + Math.random() * 120;
    parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.8 + Math.random() * 0.8, t: 0, kind: kind }); } }
  function siren() {
    if (!R || paused || R.phase !== 'drive' || tr.siren > 0 || tr.charges <= 0) return;
    tr.charges--; tr.siren = 3; R.sirens++; store.set('sirens', (store.get('sirens', 0) || 0) + 1); snd('siren', 0.55); shake = still() ? 0 : 0.2; hud(); }

  /* ================= the simulation (fixed small steps; the test drives it with step()) ================= */
  function step(dt) {
    if (paused) return;
    if (!R) { if (C) updateCars(dt); return; }
    R.gt += dt; updateCars(dt);
    for (var i = 0; i < timers.length; i++) { if (timers[i].t <= R.gt) { var f = timers[i].fn; timers.splice(i, 1); i--; f(); } }
    var drv = R.phase === 'drive';
    var gas = drv && (keys.gas), brk = drv && keys.brake, L = drv && keys.l, Rt = drv && keys.r;
    var vmax = tr.vmax * (tr.siren > 0 ? 1.6 : 1);
    if (gas) tr.v = Math.min(vmax, tr.v + 560 * dt); else if (brk) tr.v = Math.max(-120, tr.v - 760 * dt); else tr.v *= Math.max(0, 1 - 2.2 * dt);
    if (Math.abs(tr.v) < 2 && !gas && !brk) tr.v = 0;
    var turn = 3.0 * clamp(Math.abs(tr.v) / 110, 0, 1) * (tr.v < 0 ? -1 : 1);
    var target = null;
    if (drv && R.path) { var nx = R.path[0]; while (R.path.length > 1 && Math.hypot(nx.i * U - tr.x, nx.j * U - tr.y) < 26) { R.path.shift(); nx = R.path[0]; } target = nx; }
    if (L) tr.a -= turn * dt; else if (Rt) tr.a += turn * dt;
    else if (drv && R.assist && gas && target) {   /* GPS steer: hold gas and the truck turns toward the next corner on the route */
      var want = Math.atan2(target.j * U - tr.y, target.i * U - tr.x), da = Math.atan2(Math.sin(want - tr.a), Math.cos(want - tr.a)), rate = Math.max(turn, 2.2) * 1.3;
      tr.a += clamp(da, -rate * dt, rate * dt);
      if (Math.abs(da) > 0.5) tr.v = Math.min(tr.v, 95); }   /* slow for the corner, like a driver */
    else if (tr.v !== 0) {   /* lane keeping: straighten onto the street when he lets go of steering */
      var q = Math.round(tr.a / (Math.PI / 2)) * (Math.PI / 2), d2 = q - tr.a; if (Math.abs(d2) < 0.45) tr.a += clamp(d2, -2.4 * dt, 2.4 * dt); }
    if (tr.v) {
      /* stay in the street: on a straight run, ease back toward the middle of the road (no scraping the curb) */
      var ca = Math.abs(Math.cos(tr.a)), sa = Math.abs(Math.sin(tr.a));
      if (ca > 0.94) { var cy0 = Math.round(tr.y / U) * U; if (Math.abs(tr.y - cy0) < RW && !C.solid(tr.x, cy0)) tr.y += clamp(cy0 - tr.y, -40 * dt, 40 * dt); }
      if (sa > 0.94) { var cx0 = Math.round(tr.x / U) * U; if (Math.abs(tr.x - cx0) < RW && !C.solid(cx0, tr.y)) tr.x += clamp(cx0 - tr.x, -40 * dt, 40 * dt); }
      var mx = Math.cos(tr.a) * tr.v * dt, my = Math.sin(tr.a) * tr.v * dt;
      if (!C.solid(tr.x + mx, tr.y + my) && !C.solid(tr.x + mx + Math.cos(tr.a) * 12 * Math.sign(tr.v), tr.y + my + Math.sin(tr.a) * 12 * Math.sign(tr.v))) { tr.x += mx; tr.y += my; R.odo += Math.hypot(mx, my) / U; }
      else if (!C.solid(tr.x + mx, tr.y) && Math.abs(mx) > Math.abs(my) * 0.3) { tr.x += mx; tr.v *= 0.97; R.odo += Math.abs(mx) / U; }
      else if (!C.solid(tr.x, tr.y + my) && Math.abs(my) > Math.abs(mx) * 0.3) { tr.y += my; tr.v *= 0.97; R.odo += Math.abs(my) / U; }
      else { if (Math.abs(tr.v) > 80) { snd('bump', 0.45); shake = still() ? 0 : 0.25; burst(tr.x, tr.y, 'dust', 8); } tr.v *= -0.25; }
    }
    if (tr.siren > 0) { tr.siren -= dt; if (tr.siren <= 0) { tr.siren = 0; hud(); } }
    if (drv) {
      if (R.gt - R.lastRoute > 0.5) { R.lastRoute = R.gt; var nn = nearestNode(C, tr.x, tr.y), onR = R.path && R.path.some(function (p) { return p.i === nn.i && p.j === nn.j; });
        if (!onR && Math.hypot(nn.i * U - tr.x, nn.j * U - tr.y) < 30) R.path = bfs(C, nn, R.dest); }
      if (R.dest.kind === 'flood') R.flood = Math.min(0.85, R.flood + dt * 0.02);
      var o = $('#odo'); if (o && (R.gt * 10 | 0) % 2 === 0) o.innerHTML = '<b>' + R.odo.toFixed(1) + '</b> blocks driven' + (R.dest.D ? ' · GPS ' + R.dest.D : '') +
        (R.rate ? '<br>Trip clock: <b>' + (R.odo / R.rate).toFixed(1) + '</b> min at ' + R.rate + ' blocks a minute' : '');
      if (Math.hypot(R.dest.x - tr.x, R.dest.y - tr.y) < 34) arrive();
    }
    for (var p = 0; p < parts.length; p++) { var pt = parts[p]; pt.t += dt; if (pt.t < 0) continue; if (pt.t - dt < 0) { pt.x = tr.x; pt.y = tr.y; } pt.x += pt.vx * dt; pt.y += pt.vy * dt; if (pt.kind !== 'water') { pt.vx *= 0.96; pt.vy *= 0.96; } if (pt.t > pt.life) { parts.splice(p, 1); p--; } }
    if (R.dest && !R.dest.out && R.dest.kind === 'fire' && Math.random() < (still() ? 0.15 : 0.5)) parts.push({ x: R.dest.x + 30 + Math.random() * 30, y: R.dest.y + 30 + Math.random() * 30, vx: 10 + Math.random() * 10, vy: -20 - Math.random() * 20, life: 2.4, t: 0, kind: 'smoke' });
    if (tr.siren > 0 && !still() && Math.random() < 0.6) parts.push({ x: tr.x - Math.cos(tr.a) * 20, y: tr.y - Math.sin(tr.a) * 20, vx: -Math.cos(tr.a) * 60 + (Math.random() - 0.5) * 40, vy: -Math.sin(tr.a) * 60 + (Math.random() - 0.5) * 40, life: 0.5, t: 0, kind: 'spark' });
    shake = Math.max(0, shake - dt);
  }

  /* ================= drawing ================= */
  function resize() { var dpr = Math.min(2, window.devicePixelRatio || 1) * (lowQ ? 0.75 : 1); cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr); cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px'; cv._dpr = dpr; }
  var lowQ = false; addEventListener('resize', resize); resize();
  function draw() {
    var W = cv.width, H = cv.height, dpr = cv._dpr || 1; if (!C) return;
    var sky = C.sky, wide = innerWidth > 760;
    cam.z = clamp(Math.min(innerWidth, innerHeight) / 620, 0.55, 1.15) * dpr;
    var cx = tr.x + Math.cos(tr.a) * tr.v * 0.35, cy = tr.y + Math.sin(tr.a) * tr.v * 0.35;
    if (R && (R.phase === 'ask' || R.phase === 'miss')) { if (wide) cx += 150 / cam.z * dpr; else cy += innerHeight * 0.3 / cam.z * dpr; }   /* keep the truck in the open part beside (or above) the card */
    var nowT = performance.now(), fdt = Math.min(0.1, (nowT - (cam.t || nowT)) / 1000); cam.t = nowT;
    if (Math.hypot(cx - cam.x, cy - cam.y) > 420) { cam.x = cx; cam.y = cy; } else { var k = 1 - Math.exp(-fdt * 7); cam.x += (cx - cam.x) * k; cam.y += (cy - cam.y) * k; }
    var sx = shake ? (Math.random() - 0.5) * 10 * shake : 0, sy = shake ? (Math.random() - 0.5) * 10 * shake : 0;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = sky.road; ctx.fillRect(0, 0, W, H);
    ctx.setTransform(cam.z, 0, 0, cam.z, W / 2 - cam.x * cam.z + sx, H / 2 - cam.y * cam.z + sy);
    var vx0 = cam.x - W / 2 / cam.z - U, vx1 = cam.x + W / 2 / cam.z + U, vy0 = cam.y - H / 2 / cam.z - U, vy1 = cam.y + H / 2 / cam.z + U, t = R ? R.gt : performance.now() / 1000;
    /* the still city, baked once per mission (roofs, roads, lamps); only moving things are drawn every frame */
    if (!C.layer) bake(C);
    ctx.drawImage(C.layer, -RW * 4, -RW * 4, C.layer.width / C.layerK, C.layer.height / C.layerK);
    if (C.harborX != null) waves(C.harborX, vy0, vx1, vy1, t, R && R.callN === 2 && R.M.id === 'B');
    if (C.river) { var rise = R ? R.flood * 26 : 0; if (rise > 0.5) { ctx.fillStyle = 'rgba(58,111,134,0.9)'; ctx.fillRect(vx0, C.river.y0 - rise, vx1 - vx0, rise); ctx.fillRect(vx0, C.river.y1, vx1 - vx0, rise); }
      waves(Math.max(vx0, -RW * 4), C.river.y0 - rise, Math.min(vx1, N * U + RW * 4), C.river.y1 + rise, t, true);
      C.bridges.forEach(function (bi) { var x = bi * U; if (x < vx0 - U || x > vx1 + U) return; ctx.fillStyle = C.sky.road; ctx.fillRect(x - RW / 2, C.river.y0 - 4, RW, C.river.y1 - C.river.y0 + 8); ctx.fillStyle = '#c9c2b0'; ctx.fillRect(x - RW / 2 - 4, C.river.y0 - 4, 4, C.river.y1 - C.river.y0 + 8); ctx.fillRect(x + RW / 2, C.river.y0 - 4, 4, C.river.y1 - C.river.y0 + 8); }); }
    /* the GPS route */
    if (R && R.phase === 'drive' && R.path) { ctx.strokeStyle = 'rgba(80,200,255,0.85)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash([2, 16]); ctx.lineDashOffset = -t * 40;
      ctx.beginPath(); ctx.moveTo(tr.x, tr.y); R.path.forEach(function (p) { ctx.lineTo(p.i * U, p.j * U); }); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; }
    /* the call */
    if (R && R.dest) drawCall(R.dest, t);
    /* sandbag walls */
    walls.forEach(function (w) { if (w.at > t) return; var d = w.d, row = Math.floor(w.k / 8), col = w.k % 8, x = d.x - 44 + col * 11, y = d.y + (d.j === 10 ? RW / 2 + 2 : -RW / 2 - 12) - row * 6 * (d.j === 10 ? -1 : 1);
      ctx.fillStyle = (w.k % 2) ? '#c8ad74' : '#b89a5e'; ctx.fillRect(x, y, 10, 9); ctx.strokeStyle = 'rgba(80,60,30,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(x, y, 10, 9); });
    cars.forEach(function (c) { var q = carXY(c); if (q.x < vx0 || q.x > vx1 || q.y < vy0 || q.y > vy1) return; ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(c.h ? (c.dir > 0 ? 0 : Math.PI) : (c.dir > 0 ? Math.PI / 2 : -Math.PI / 2));
      ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(-c.len / 2 + 2, -5, c.len, 10); ctx.fillStyle = c.col; ctx.fillRect(-c.len / 2, -6, c.len, 12);
      ctx.fillStyle = 'rgba(30,40,55,0.85)'; ctx.fillRect(c.len / 2 - 6, -5, 3, 10); ctx.fillRect(-c.len / 2 + 2, -5, 2.5, 10);
      if (c.side > 0.5) { ctx.fillStyle = Math.floor(t * 4) % 2 ? '#ffb300' : 'rgba(255,179,0,0.2)'; ctx.fillRect(c.len / 2 - 1, -6, 2, 2); ctx.fillRect(-c.len / 2, -6, 2, 2); }   /* hazard lights while pulled over */
      if (C.sky.lamps) { ctx.fillStyle = 'rgba(255,250,200,0.5)'; ctx.beginPath(); ctx.moveTo(c.len / 2, -4); ctx.lineTo(c.len / 2 + 30, -10); ctx.lineTo(c.len / 2 + 30, 10); ctx.lineTo(c.len / 2, 4); ctx.fill(); }
      ctx.restore(); });
    drawTruck(t);
    /* particles */
    parts.forEach(function (p) { if (p.t < 0) return; var k = 1 - p.t / p.life; if (p.kind === 'steam') { ctx.fillStyle = 'rgba(235,240,245,' + (0.5 * k) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, 6 + p.t * 18, 0, 7); ctx.fill(); return; } if (p.kind === 'smoke') { ctx.fillStyle = 'rgba(70,70,75,' + (0.35 * k) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, 10 + p.t * 14, 0, 7); ctx.fill(); }
      else if (p.kind === 'water') { ctx.fillStyle = 'rgba(150,210,255,' + k + ')'; ctx.fillRect(p.x, p.y, 4, 4); }
      else if (p.kind === 'dust') { ctx.fillStyle = 'rgba(200,190,170,' + (0.6 * k) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, 7); ctx.fill(); }
      else { ctx.fillStyle = 'rgba(255,' + (180 + Math.floor(70 * k)) + ',80,' + k + ')'; ctx.fillRect(p.x, p.y, 3, 3); } });
    /* sky tint and rain (screen space) */
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (sky.tint) { ctx.fillStyle = sky.tint; ctx.fillRect(0, 0, W, H);
      if (sky.lamps) { var hx = W / 2 + (tr.x - cam.x) * cam.z, hy = H / 2 + (tr.y - cam.y) * cam.z, hg = ctx.createRadialGradient(hx, hy, 10, hx, hy, 170 * cam.z); hg.addColorStop(0, 'rgba(255,240,200,0.22)'); hg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = hg; ctx.fillRect(0, 0, W, H); } }
    if (C.river && (R ? R.M.sky === 'rain' : false)) rain(W, H);
    fpsTick();
  }
  function bake(C) {
    var k = Math.min(1, (cv._dpr || 1) * (lowQ ? 0.6 : 0.85)), W = Math.round((N * U + RW * 8) * k), lay = document.createElement('canvas'); lay.width = W; lay.height = W;
    var keep = ctx; ctx = lay.getContext('2d'); ctx.setTransform(k, 0, 0, k, RW * 4 * k, RW * 4 * k);
    var sky = C.sky; ctx.fillStyle = sky.road; ctx.fillRect(-RW * 4, -RW * 4, N * U + RW * 8, N * U + RW * 8);
    ctx.fillStyle = sky.ground; ctx.fillRect(-RW * 4, -RW * 4, N * U + RW * 8, RW * 3.5); ctx.fillRect(-RW * 4, N * U + RW / 2, N * U + RW * 8, RW * 3.5);
    ctx.fillRect(-RW * 4, -RW * 4, RW * 3.5, N * U + RW * 8); ctx.fillRect(N * U + RW / 2, -RW * 4, RW * 3.5, N * U + RW * 8);
    if (C.harborX != null) { ctx.fillStyle = '#2f6f8f'; ctx.fillRect(C.harborX, -RW * 4, N * U, N * U + RW * 8); }
    if (C.river) { ctx.fillStyle = '#3a6f86'; ctx.fillRect(-RW * 4, C.river.y0, N * U + RW * 8, C.river.y1 - C.river.y0); }
    ctx.strokeStyle = 'rgba(255,230,150,0.55)'; ctx.lineWidth = 2; ctx.setLineDash([14, 14]); ctx.beginPath();
    for (var gi = 0; gi <= N; gi++) { ctx.moveTo(gi * U, 0); ctx.lineTo(gi * U, N * U); ctx.moveTo(0, gi * U); ctx.lineTo(N * U, gi * U); } ctx.stroke(); ctx.setLineDash([]);
    if (C.river) { ctx.fillStyle = '#3a6f86'; ctx.fillRect(-RW * 4, C.river.y0, N * U + RW * 8, C.river.y1 - C.river.y0); }
    if (C.harborX != null) { ctx.fillStyle = '#2f6f8f'; ctx.fillRect(C.harborX, -RW * 4, N * U, N * U + RW * 8); }
    C.blocks.forEach(function (b) { if (b.kind !== 'water') drawBlock(b, b.i * U + RW / 2, b.j * U + RW / 2, U - RW, 0); });
    if (sky.lamps) { var sp = document.createElement('canvas'); sp.width = sp.height = 92; var sg = sp.getContext('2d'), gr = sg.createRadialGradient(46, 46, 2, 46, 46, 46); gr.addColorStop(0, 'rgba(255,220,140,0.5)'); gr.addColorStop(1, 'rgba(255,220,140,0)'); sg.fillStyle = gr; sg.fillRect(0, 0, 92, 92);
      for (var li = 0; li <= N; li++) for (var lj = 0; lj <= N; lj++) { if ((li + lj) % 2 || C.water(li * U, lj * U)) continue; ctx.drawImage(sp, li * U + RW / 2 + 4 - 46, lj * U + RW / 2 + 4 - 46); } }
    ctx = keep; C.layer = lay; C.layerK = k; }
  function waves(x0, y0, x1, y1, t, rough) { ctx.strokeStyle = 'rgba(255,255,255,' + (rough ? 0.28 : 0.18) + ')'; ctx.lineWidth = 2; ctx.beginPath();
    for (var y = Math.floor(y0 / 28) * 28; y < y1; y += 28) for (var x = Math.floor(x0 / 60) * 60; x < x1; x += 60) { var o = Math.sin(t * (rough ? 2.4 : 1.3) + x * 0.05 + y * 0.1) * 6; ctx.moveTo(x + o, y); ctx.quadraticCurveTo(x + 15 + o, y - (rough ? 7 : 4), x + 30 + o, y); } ctx.stroke(); }
  function drawBlock(b, x, y, s, t) {
    ctx.fillStyle = '#b9b3a7'; ctx.fillRect(x - 3, y - 3, s + 6, s + 6);   /* the sidewalk */
    if (b.kind === 'park') { ctx.fillStyle = '#6fa25a'; ctx.fillRect(x, y, s, s); for (var k = 0; k < 5; k++) { var tx = x + 12 + hash(b.i + k, b.j) * (s - 24), ty = y + 12 + hash(b.i, b.j + k) * (s - 24); ctx.fillStyle = '#3f7a3a'; ctx.beginPath(); ctx.arc(tx, ty, 9, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.arc(tx - 3, ty - 3, 4, 0, 7); ctx.fill(); } return; }
    if (b.kind === 'lot') { ctx.fillStyle = '#8e8a80'; ctx.fillRect(x, y, s, s); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1.5; for (var c = 1; c < 5; c++) { ctx.beginPath(); ctx.moveTo(x + c * s / 5, y + 6); ctx.lineTo(x + c * s / 5, y + s / 2 - 4); ctx.stroke(); } return; }
    if (b.kind === 'station') { ctx.fillStyle = '#b8352b'; ctx.fillRect(x, y, s, s); ctx.fillStyle = '#d9d2c3'; for (var d = 0; d < 3; d++) ctx.fillRect(x + 8 + d * (s - 16) / 3, y + s - 16, (s - 16) / 3 - 6, 16);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 12px Andika, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('STATION', x + s / 2, y + s / 2); ctx.textAlign = 'left'; return; }
    /* a building: two or more roof parts, each with a shade edge and roof boxes */
    var parts2 = b.sub === 0 ? [[0, 0, 1, 1]] : b.sub === 1 ? [[0, 0, 0.5, 1], [0.5, 0, 0.5, 1]] : b.sub === 2 ? [[0, 0, 1, 0.5], [0, 0.5, 1, 0.5]] : [[0, 0, 0.5, 0.5], [0.5, 0, 0.5, 0.5], [0, 0.5, 1, 0.5]];
    parts2.forEach(function (p, n) { var px = x + p[0] * s + 2, py = y + p[1] * s + 2, pw = p[2] * s - 4, ph = p[3] * s - 4, hh = 3 + 6 * hash(b.i * 3 + n, b.j);
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(px + hh, py + hh, pw, ph);
      ctx.fillStyle = n % 2 ? shadeOf(b.col, -18) : b.col; ctx.fillRect(px, py, pw, ph);
      ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(px, py, pw, 3);
      ctx.fillStyle = 'rgba(40,40,40,0.25)'; ctx.fillRect(px + pw * 0.2, py + ph * 0.3, 8, 6); if (pw > 30) ctx.fillRect(px + pw * 0.6, py + ph * 0.55, 10, 8); });
    if (C.sky.lamps && b.tall > 0.55) { ctx.fillStyle = 'rgba(255,214,120,0.55)'; for (var w = 0; w < 3; w++) ctx.fillRect(x + 8 + w * 18, y + s - 10, 6, 4); }
  }
  function shadeOf(hex, d) { var n = parseInt(hex.slice(1), 16), r = clamp((n >> 16) + d, 0, 255), g = clamp(((n >> 8) & 255) + d, 0, 255), bl = clamp((n & 255) + d, 0, 255); return 'rgb(' + r + ',' + g + ',' + bl + ')'; }
  function drawCall(d, t) {
    var pulse = 0.5 + 0.5 * Math.sin(t * 5);
    ctx.strokeStyle = d.out ? 'rgba(60,200,120,0.9)' : 'rgba(255,90,60,' + (0.5 + 0.5 * pulse) + ')'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(d.x, d.y, 26 + pulse * 10, 0, 7); ctx.stroke();
    if (d.kind === 'fire' && !d.out) { for (var k = 0; k < 6; k++) { var fx = d.x + 40 + Math.sin(t * 7 + k) * 6 + (k % 3) * 9, fy = d.y + 44 + (k > 2 ? 10 : 0); ctx.fillStyle = k % 2 ? 'rgba(255,140,30,0.9)' : 'rgba(255,220,80,0.9)'; ctx.beginPath(); ctx.arc(fx, fy, 6 + 3 * Math.sin(t * 9 + k), 0, 7); ctx.fill(); } }
    if (d.kind === 'harbor') { ctx.strokeStyle = d.out ? '#3cbf78' : '#ff6b3d'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(d.x + 34, d.y, 9, 0, 7); ctx.stroke(); }
    if (d.kind === 'flood') { ctx.fillStyle = 'rgba(70,130,170,' + (d.out ? 0.2 : 0.55 + 0.2 * pulse) + ')'; ctx.beginPath(); ctx.ellipse(d.x, d.y + (d.j === 10 ? -20 : 20), 60, 18 + (R ? R.flood * 20 : 0), 0, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 4; ctx.font = 'bold 15px Andika, sans-serif'; ctx.textAlign = 'center';
    ctx.strokeText(d.place, d.x, d.y - 40); ctx.fillText(d.place, d.x, d.y - 40); ctx.textAlign = 'left';
  }
  function drawTruck(t) {
    ctx.save(); ctx.translate(tr.x, tr.y); ctx.rotate(tr.a);
    var sky = C.sky; if (sky.lamps) { var g = ctx.createLinearGradient(16, 0, 120, 0); g.addColorStop(0, 'rgba(255,250,210,0.45)'); g.addColorStop(1, 'rgba(255,250,210,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(16, -8); ctx.lineTo(120, -40); ctx.lineTo(120, 40); ctx.lineTo(16, 8); ctx.fill(); }
    var body = tr.veh === 'Rescue van' ? '#f2f2f2' : tr.veh === 'Fire bike' ? '#d63b2f' : tr.veh === 'Tow truck' ? '#e0a020' : tr.veh === 'Water tender' ? '#c0392b' : '#c8302a', len = tr.veh === 'Fire bike' ? 22 : tr.veh === 'Rescue van' ? 30 : 38, wid = tr.veh === 'Fire bike' ? 10 : 18;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-len / 2 + 3, -wid / 2 + 3, len, wid);
    ctx.fillStyle = body; ctx.fillRect(-len / 2, -wid / 2, len, wid);
    ctx.fillStyle = '#29343f'; ctx.fillRect(len / 2 - 9, -wid / 2 + 2, 6, wid - 4);   /* the windshield */
    if (tr.veh === 'Ladder truck' || tr.veh === 'Pump truck') { ctx.fillStyle = '#d9d9d9'; ctx.fillRect(-len / 2 + 3, -2, len - 14, 4); for (var r = 0; r < 5; r++) ctx.fillRect(-len / 2 + 5 + r * 5, -4, 1.5, 8); }
    if (tr.veh === 'Rescue van') { ctx.fillStyle = '#d63b2f'; ctx.fillRect(-6, -wid / 2, 4, wid); ctx.fillRect(-10, -2, 12, 4); }
    var on = R && (R.phase === 'drive' || R.phase === 'scene'), blink = Math.floor(t * 6) % 2;
    ctx.fillStyle = on ? (blink ? '#ff3b3b' : '#3b7bff') : '#777'; ctx.fillRect(len / 2 - 14, -wid / 2 + 1, 4, wid / 2 - 1); ctx.fillStyle = on ? (blink ? '#3b7bff' : '#ff3b3b') : '#777'; ctx.fillRect(len / 2 - 14, 0, 4, wid / 2 - 1);
    if (tr.bags) { ctx.fillStyle = '#c8ad74'; for (var bgi = 0; bgi < Math.min(tr.bags, 12); bgi++) ctx.fillRect(-len / 2 + 2 + (bgi % 4) * 5, -wid / 2 + 2 + Math.floor(bgi / 4) * 5, 4, 4); }
    if (tr.siren > 0 && !K.still()) { ctx.strokeStyle = 'rgba(255,80,80,' + (0.3 + 0.3 * blink) + ')'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 30 + 6 * blink, 0, 7); ctx.stroke(); }
    ctx.restore();
  }
  function rain(W, H) { var n = still() ? 40 : lowQ ? 90 : 160; while (drops.length < n) drops.push({ x: Math.random() * W, y: Math.random() * H, s: 600 + Math.random() * 400 });
    drops.length = n; ctx.strokeStyle = 'rgba(200,220,255,0.35)'; ctx.lineWidth = 1.2; ctx.beginPath();
    drops.forEach(function (d) { d.y += d.s / 60; d.x -= d.s / 400; if (d.y > H) { d.y = -10; d.x = Math.random() * W; } ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 3, d.y + 12); }); ctx.stroke(); }
  function fpsTick() { var now = performance.now(); fps.n++; if (now - fps.t > 1000) { fps.v = fps.n * 1000 / (now - fps.t); fps.n = 0; fps.t = now; if (R && R.gt > 3) fps.low = Math.min(fps.low, fps.v); if (fps.v < 28 && !lowQ && R && R.gt > 3) { lowQ = true; resize(); if (C) C.layer = null; } } }
  function loop(ts) { var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts; if (!window.__crManual) step(dt); draw(); requestAnimationFrame(loop); }

  /* ================= the end ================= */
  function finish() {
    setPhase('done'); K.music.play(null); card(''); status('');
    var pct = R.first / R.total, stars = pct >= 0.85 ? 3 : pct >= 0.6 ? 2 : 1;
    if (stars > bestOf(R.M.id)) store.set('best-' + R.M.id, stars);
    var mins = R.gt / 60, real = R.log.filter(function (l) { return !l.coach; }).length;
    window.__crEnd = { stars: stars, first: R.first, total: R.total, misses: R.misses, sirens: R.sirens, decisionsPerMin: +(real / Math.max(0.5, mins)).toFixed(1), log: R.log.slice(), slips: Object.assign({}, R.slips), fpsLow: +fps.low.toFixed(1) };
    snd('big', 0.6);
    K.payoff({ bg: PIC.end, alt: 'The city lit up at night over the harbor', line: R.M.district + ': the lights are back on!', stars: stars, go: 'Next', onDone: function () { endCard(stars); } });
  }
  function endCard(stars) {
    var lesson = P.from === 'lesson';
    ui.innerHTML = '<div class="cr-end"><div class="cr-tcard"><h1>' + (stars === 3 ? 'All 3 stars!' : 'Shift done') + '</h1>' + S.finish(stars) +
      '<p class="cr-tline">' + R.first + ' of ' + R.total + ' right the first time · ' + R.calls + ' calls · ' + R.sirens + ' sirens</p>' +
      '<p class="cr-tline">' + esc(R.M.district) + ' has its lights back on.' + (bestOf('A') && bestOf('B') && bestOf('C') ? ' Night Shift is open.' : '') + '</p>' +
      (lesson ? '<button class="st-go" id="back">Back to the lesson</button><button class="cr-plain" id="again">Drive again</button>' : '<button class="st-go" id="again">Drive again</button><button class="cr-plain" id="home">The station map</button>') + '</div></div>';
    $('#again').onclick = function () { begin(R.M.id); };
    if ($('#home')) $('#home').onclick = function () { title(); };
    if ($('#back')) $('#back').onclick = function () { K.hush(); window.parent.postMessage('half-done', location.origin); };
  }

  /* ================= pause ================= */
  function pause(on) {
    if (!R || R.phase === 'done' || on === paused) return; paused = on;
    var p = $('#pause'); if (p) p.remove();
    if (on) { p = document.createElement('div'); p.id = 'pause'; p.className = 'cr-pausebox';
      p.innerHTML = '<div class="cr-tcard"><h1>Paused</h1><p class="cr-tline">Take a break. Nothing moves until you come back.</p><button class="st-go" id="resume">Keep driving</button>' +
        '<label class="cr-calm"><input type="checkbox" id="calm"' + (K.still() ? ' checked' : '') + '> Calm (less shaking and sparkles)</label><button class="cr-plain" id="quit">The station map</button></div>';
      ui.appendChild(p); $('#resume').onclick = function () { pause(false); }; $('#quit').onclick = function () { paused = false; title(); };
      $('#calm').onchange = function (e) { K.still(e.target.checked); };
      for (var k in keys) keys[k] = false; try { speechSynthesis.cancel(); } catch (e) {} }
    last = 0;
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(true); });
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.cr-say'); if (b) say(b.dataset.say); });

  /* ================= input ================= */
  var CODE = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'gas', KeyW: 'gas', ArrowDown: 'brake', KeyS: 'brake' };
  addEventListener('keydown', function (e) {
    if (e.code === 'KeyP' || e.code === 'Escape') { if (R && R.phase !== 'done' && !R.howOpen) { pause(!paused); e.preventDefault(); } return; }
    if (paused || !R) return;
    if (R.phase === 'ask' && R.cur && !R.cur.model && !R.cur.shown) {
      var it = R.cur, d = /^(Digit|Numpad)(\d)$/.exec(e.code);
      if (it.input === 'pick' && d && +d[2] >= 1 && +d[2] <= 3) { submit(+d[2] - 1); e.preventDefault(); return; }
      if (it.input === 'ruler') { if (e.code === 'ArrowRight' || e.code === 'ArrowUp') { setRuler(R.ruler + 1); e.preventDefault(); return; } if (e.code === 'ArrowLeft' || e.code === 'ArrowDown') { setRuler(R.ruler - 1); e.preventDefault(); return; } }
      if (d) { typeKey(d[2]); e.preventDefault(); return; }
      if (e.code === 'Backspace') { typeKey('⌫'); e.preventDefault(); return; }
      if ((e.code === 'Enter' || e.code === 'NumpadEnter') && !(e.target && e.target.tagName === 'BUTTON')) { submit(it.input === 'ruler' ? R.ruler : (R.typed === '' ? null : +R.typed)); e.preventDefault(); return; }
    }
    var c = CODE[e.code]; if (c && R.phase === 'drive') { keys[c] = true; e.preventDefault(); }
    if (e.code === 'KeyT') siren();
    if (e.code === 'KeyG' && R.phase === 'drive') { R.assist = !R.assist; var g = $('#bgps'); if (g) g.setAttribute('aria-pressed', R.assist); status((R.assist ? '<b>GPS steer on.</b> Hold gas: the truck follows the route.' : '<b>GPS steer off.</b> You steer.')); }
  });
  addEventListener('keyup', function (e) { var c = CODE[e.code]; if (c) keys[c] = false; });
  addEventListener('blur', function () { for (var k in keys) keys[k] = false; });
  function wirePad() {
    var hold = function (id, k) { var b = $(id); if (!b) return; var on = function (e) { e.preventDefault(); keys[k] = true; b.classList.add('on'); }, off = function () { keys[k] = false; b.classList.remove('on'); };
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off); };
    hold('#bl', 'l'); hold('#br', 'r'); hold('#bg', 'gas'); hold('#bb', 'brake');
    var bs = $('#bs'); if (bs) bs.onclick = siren;
    var g = $('#bgps'); if (g) g.onclick = function () { R.assist = !R.assist; g.setAttribute('aria-pressed', R.assist); };
    if (!touchy()) { $('#pad').classList.add('cr-mouse'); [['#bs', 'T'], ['#bb', '↓'], ['#bg', '↑'], ['#bgps', 'G']].forEach(function (x) { var b = $(x[0]); if (b) b.insertAdjacentHTML('beforeend', '<small>' + x[1] + '</small>'); }); }
  }

  /* the classic mistake for each kind (for the test robot's deliberate misses: he adds where he should multiply, and the like) */
  function trap(it) { var v = { toReal: it.m + it.k, scale2: it.m + (it.b - it.a), rate: it.d - it.t, time: it.d * it.r, table: it.m + (it.a - it.b), tableBack: it.bags + (it.b - it.a), toMap: Math.min(8, it.r - it.k) }[it.kind];
    if (it.kind === 'fastest') { var mx = Math.max.apply(null, it.list.map(function (x) { return x.d; })); v = it.list.map(function (x) { return x.d; }).indexOf(mx); if (v === it.ans) v = (it.ans + 1) % 3; }
    return v === it.ans || v == null || v < 0 ? (it.input === 'pick' ? (it.ans + 1) % 3 : it.ans + 1) : v; }
  /* ================= start ================= */
  window.__city = { begin: begin, title: title, step: function (sec) { var n = Math.ceil(sec / 0.05); for (var i = 0; i < n; i++) step(0.05); },
    state: function () { return R && { phase: R.phase, cur: R.cur && { kind: R.cur.kind, ans: R.cur.ans, trap: trap(R.cur), input: R.cur.input, model: !!R.cur.model, coach: !!R.cur.coach, practice: !!R.cur.practice, shown: !!R.cur.shown, tries: R.cur.tries },
      first: R.first, misses: R.misses, total: R.total, callN: R.callN, odo: R.odo, dest: R.dest && { x: R.dest.x, y: R.dest.y, D: R.dest.D, kind: R.dest.kind, route: R.route }, path: R.path && R.path.map(function (p) { return [p.i * U, p.j * U]; }),
      log: R.log.length, retry: R.retry.length, paused: paused, x: tr.x, y: tr.y, a: tr.a, v: tr.v, charges: tr.charges, siren: tr.siren, veh: tr.veh, vmax: tr.vmax, bags: tr.bags, mission: R.M.id, assist: R.assist, fps: fps.v }; },
    tr: tr, siren: siren, walls: function () { return walls.length; }, get C() { return C; }, U: U, RW: RW };
  title(); requestAnimationFrame(loop);
})();
