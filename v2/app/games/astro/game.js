/* v2/app/games/astro/game.js: ASTRO MISSION, the play (seat ADV-ASTRO, 2026-12-25; GAMES-2-REBUILD.md adventure #8).
   Space is drawn as it really works with powers of 10: a map of rings round the star, each ring 10 times as far as the one inside it
   (10⁻⁶ km at the middle out to 10¹² km). He flies the ship (arrows / WASD or the pad, with drift, drifting asteroids that knock the
   shield, star crystals to collect) to each beacon; there the skill moves the ship:
     a POWER he works out (10³ × 10⁴, 10⁸ ÷ 10⁵, (10³)², a⁰ × 10⁵, 384,000 = 3.84 × 10^?, 0.00052 = 5.2 × 10^?, (3 × 10⁴)(2 × 10⁵)) IS the
       ring the warp drive jumps to; the outpost, satellite or planet is only on the true ring (a wrong power lands at an empty ring, its
       label showing his power);
     a number he WRITES OUT (2.25 × 10² km) sets the relay beam's length on the ring map, and it reaches the satellite only if it is right;
     HOW MANY TIMES AS FAR: his number stretches the scanner out from the moon base (on this map multiplying is moving out: × 100 is two
       rings), and it reaches the planet only if it is right;
     THE FARTHEST PLANET: three gates show the planets' distances; he steers through one and the ship warps to that planet's ring.
   Each mission: Watch me, Together (unpaid), 5 beacons, then a fresh beacon of each kind he missed (practice, unpaid). The same mistake
   twice opens How to do it. Three first tries earn a SCANNER HINT (up to 2; H): the first steps of the lesson's method, never the answer;
   that beacon then counts as helped (unpaid). Patches for each place reached go in the logbook (title page); best stars per mission.
   Money: STAGE.right / STAGE.wrong only. Test: node v2/tests/astro.js */
(function () {
  'use strict';
  var S = window.STAGE, K = window.GKIT, B = window.ASTROBANK;
  var $ = function (q) { return document.querySelector(q); };
  var Q = new URLSearchParams(location.search);
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var PIC = { moon: '/pics/earth-and-moon-in-space.webp', earth: '/pics/earth-from-space.webp', walk: '/pics/astronaut-on-the-moon.webp' };
  var SND = { click: 'game-sfx-click', warp: 'sfx-whoosh-2', bump: 'sfx-bump-2', ok: 'royal-code-right', go: 'sfx-fanfare-1', big: 'sfx-fanfare-3', bell: 'sfx-bell-1', ping: 'sfx-whoosh', gem: 'sfx-card-place-1' };
  /* (named so v2/build.js copies them: /sounds/game-sfx-click.mp3 /sounds/sfx-whoosh-2.mp3 /sounds/sfx-bump-2.mp3 /sounds/royal-code-right.mp3 /sounds/sfx-fanfare-1.mp3
     /sounds/sfx-fanfare-3.mp3 /sounds/sfx-bell-1.mp3 /sounds/sfx-whoosh.mp3 /sounds/sfx-card-place-1.mp3 /sounds/game-music-city.mp3 /sounds/game-music-boss.mp3) */
  var snd = function (n, v) { K.sound(SND[n] || n, v == null ? 0.6 : v); };
  var say = function (t) { try { S.speak(t); } catch (e) {} };
  var sup = B.sup, sci = B.sci, num = B.num;
  var cv = $('#world'), g = cv.getContext('2d'), ui = $('#ui');
  var W = 0, H = 0, DPR = 1, lowQ = false;
  var store = { get: function (k, d) { try { var v = localStorage.getItem('astro-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('astro-' + k, JSON.stringify(v)); } catch (e) {} } };
  var R = null, paused = false, timers = [], gt = 0, last = 0, keys = {}, pad = {};
  function later(sec, fn) { timers.push({ t: gt + sec, fn: fn }); }
  function resize() { DPR = Math.min(2, window.devicePixelRatio || 1) * (lowQ ? 0.7 : 1); W = innerWidth; H = innerHeight; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); }
  addEventListener('resize', resize); resize();

  /* ================= the ring map ================= */
  var R0 = 260, DR = 150, LO = -6, HI = 12;            /* ring of 10ⁿ km has radius R0 + (n - LO) * DR px; between rings is "times 10" */
  var ringR = function (n) { return R0 + (n - LO) * DR; };
  var ringOf = function (r) { return (r - R0) / DR + LO; };
  var ship = { x: 0, y: -ringR(3), vx: 0, vy: 0, a: -Math.PI / 2, shield: 0, flame: 0, warp: null };
  var cam = { x: 0, y: 0 }, fx = { stars: [], rocks: [], gems: [], spark: [], trail: [] }, beacon = null, target = null, beam = null, gates = null, neb = null;
  function seed() {
    fx.stars = []; for (var i = 0; i < 240; i++) fx.stars.push({ x: Math.random() * 3000 - 1500, y: Math.random() * 3000 - 1500, z: 0.15 + Math.random() * 0.6, tw: Math.random() * 6 });
    fx.rocks = []; for (var k = 0; k < 70; k++) { var n = LO + 2 + Math.random() * (HI - LO - 2), ang = Math.random() * 6.283, r = ringR(n) + (Math.random() - 0.5) * 60, pts = [];
      for (var p = 0; p < 9; p++) pts.push(0.7 + Math.random() * 0.5); fx.rocks.push({ r: r, ang: ang, w: (0.012 + Math.random() * 0.02) * (Math.random() < 0.5 ? 1 : -1) * 60 / r, s: 10 + Math.random() * 22, pts: pts, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 1.5 }); }
    neb = document.createElement('canvas'); neb.width = 512; neb.height = 512; var c = neb.getContext('2d');
    [['rgba(90,60,160,.55)', 160, 170, 210], ['rgba(30,110,160,.45)', 360, 300, 230], ['rgba(160,60,110,.35)', 260, 420, 160]].forEach(function (b) { var gr = c.createRadialGradient(b[1], b[2], 0, b[1], b[2], b[3]); gr.addColorStop(0, b[0]); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, 512, 512); });
  }
  function placeGems(n0, n1) { fx.gems = []; for (var i = 0; i < 26; i++) { var n = n0 + Math.random() * (n1 - n0), a = Math.random() * 6.283; fx.gems.push({ x: Math.cos(a) * ringR(n), y: Math.sin(a) * ringR(n), got: false, ph: Math.random() * 6 }); } }
  var shipRing = function () { return ringOf(Math.hypot(ship.x, ship.y)); };

  /* ================= title: the mission board ================= */
  function title() {
    K.hush(); R = null; paused = false; timers.length = 0;
    var best = store.get('best', {}) || {}, log = store.get('log', []) || [], rec = Q.get('m') || 'all';
    ui.innerHTML = '<div class="as-title"><div class="as-tcard"><h1>Astro Mission</h1><p class="as-tline">Every ring is 10 times farther out. The power you work out is where the warp drive takes you.</p>' +
      '<div class="as-ms" role="radiogroup" aria-label="Which mission"><button class="as-m' + (rec === 'all' ? ' on' : '') + '" data-m="all" role="radio" aria-checked="' + (rec === 'all') + '"><b>The whole mission</b><span>All three</span><em>' + stars(best.all) + '</em></button>' +
      B.missions.map(function (m, i) { return '<button class="as-m' + (rec === m.id ? ' on' : '') + '" data-m="' + m.id + '" role="radio" aria-checked="' + (rec === m.id) + '"><b>' + (i + 1) + '. ' + esc(m.name) + '</b><span>' + esc(m.goal.split('.')[0]) + '</span><em>' + stars(best[m.id]) + '</em></button>'; }).join('') +
      '</div><p class="as-log">' + (log.length ? 'Logbook: <b>' + log.length + '</b> places reached. Last: ' + esc(log.slice(-3).join(', ')) : 'Every place you reach goes in your logbook.') + '</p>' +
      '<button class="st-go" id="go">Launch</button><p class="as-keys"><span>\u2190 \u2191 \u2192 \u2193</span> fly · <span>0-9 . \u2212</span> type · <span>Enter</span> answer · <span>1 2 3</span> gates · <span>P</span> pause</p></div></div>';
    var pick = rec;
    ui.querySelectorAll('.as-m').forEach(function (b) { b.onclick = function () { pick = b.dataset.m; ui.querySelectorAll('.as-m').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); snd('click', 0.4); }; });
    $('#go').onclick = function () { snd('click', 0.4); if (Q.get('skipopen') === '1' || window.__astroSeen) begin(pick); else opening(pick); };
    seed(); ship.x = 0; ship.y = -ringR(3);
  }
  function stars(n) { n = n || 0; return '\u2605'.repeat(n) + '\u2606'.repeat(3 - n); }
  function opening(m) {
    window.__astroSeen = true;
    K.opening({ title: 'Astro Mission', music: 'game-music-city', scenes: [
      { bg: PIC.earth, line: 'Home is behind you. The ship is fuelled and ready.', alt: 'Planet Earth seen from space' },
      { bg: PIC.moon, line: 'Out here, every step is 10 times bigger.', alt: 'The earth and the moon far away in black space' },
      { bg: PIC.walk, line: 'Work out the power. The warp drive does the rest.', alt: 'An astronaut in a white space suit on the Moon' }], onDone: function () { begin(m); } });
  }

  /* ================= a run ================= */
  function begin(which) {
    which = which || 'all'; timers.length = 0; paused = false; var pz = $('#pause'); if (pz) pz.remove();
    var order = which === 'all' ? B.missions.map(function (m) { return m.id; }) : [which];
    R = { which: which, order: order, mi: -1, first: 0, total: order.length * 5, misses: 0, slips: {}, log: [], hints: 0, streak: 0, helped: 0, t: 0, retry: [], places: [], gems: 0, hits: 0, cur: null, done: null, phase: 'idle' };
    S.mount({ grower: { label: 'Beacons', slots: R.total }, key: 'astro-' + which });
    ui.innerHTML = '<div class="as-run"><div id="hud"></div><div class="as-top"><div class="as-stage" id="stg"></div><div class="as-gauge" id="gauge"></div><button class="as-hintb" id="hint" aria-label="Scanner hint">\ud83d\udce1<span id="hintn">0</span></button><button class="as-pause" id="pz" aria-label="Pause">\u23f8</button></div>' +
      '<div class="as-card" id="card" hidden></div><div class="as-pad" id="pad" hidden>' + ['up', 'left', 'right', 'down'].map(function (d) { return '<button class="as-pb as-' + d + '" data-d="' + d + '" aria-label="' + d + '">' + { up: '\u25b2', left: '\u25c0', right: '\u25b6', down: '\u25bc' }[d] + '</button>'; }).join('') + '</div></div>';
    $('#pz').onclick = function () { pause(true); }; $('#hint').onclick = hint;
    ui.querySelectorAll('.as-pb').forEach(function (b) { var d = b.dataset.d;
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); pad[d] = true; });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { pad[d] = false; }); }); });
    hud(); K.music.play('game-music-city'); K.music.level(0);
    nextMission();
  }
  function hud() { var h = $('#hud'); if (h) { h.innerHTML = S.hud(); S.wire(); }
    var n = $('#hintn'), b = $('#hint'); if (n && R) n.textContent = R.hints; if (b && R) b.disabled = !R.hints || !R.cur || R.cur.model || R.cur.coach || R.cur.shown || R.cur.helped || R.phase !== 'ask';
    var gg = $('#gauge'); if (gg && R) { var rr = shipRing(); gg.innerHTML = '<span>\u2728 ' + R.gems + '</span><span>Ring 10' + sup(Math.round(rr)) + ' km</span>'; } }
  function stage(a, b) { var s = $('#stg'); if (s) s.innerHTML = '<b>' + esc(a) + '</b><span>' + esc(b || '') + '</span>'; }
  function banner(a, b) { document.querySelectorAll('.as-banner').forEach(function (x) { x.remove(); }); var d = document.createElement('div'); d.className = 'as-banner'; d.innerHTML = '<b>' + esc(a) + '</b>' + (b ? '<span>' + esc(b) + '</span>' : ''); ui.appendChild(d); setTimeout(function () { d.remove(); }, 2300); }
  function nextMission() {
    R.mi++; if (R.mi >= R.order.length) return finish();
    var m = B.mission(R.order[R.mi]), d = B.deal(m.id); R.ms = m; R.deal = d; R.si = 0;
    stage('Mission ' + (R.mi + 1) + ' of ' + R.order.length + ': ' + m.name, m.goal); banner(m.name, m.goal); snd('go', 0.5);
    if (R.mi === R.order.length - 1 && R.order.length > 1) K.music.play('game-music-boss');
    beacon = target = beam = gates = null; placeGems(-3, 11);
    var steps = [d.model, d.together].concat(d.items);
    var go = function () {
      var it = steps.shift();
      if (!it) { if (R.retry.length) { var rr = R.retry.splice(0); rr.forEach(function (x) { x.practice = true; }); steps = rr; banner('One more of each you missed', 'Practice'); return later(1.2, go); } return missionDone(); }
      station(it, go); };
    later(1.0, go);
  }
  function missionDone() { snd('big', 0.5); banner(R.ms.name + ': done!', R.places.length + ' places in the logbook'); K.cheer && K.cheer('mastery', { end: true, big: true, el: $('#stg') }); later(2.2, nextMission); }

  /* ================= a beacon: fly there, then the skill ================= */
  function station(it, done) {
    R.cur = it; it.tries = it.tries || 0; var fired = false; R.si++;
    R.done = function () { if (fired) return; fired = true; var g2 = $('#gotit'); if (g2) g2.disabled = true; closeCard(); done(); };
    target = beam = gates = null; R.his = null; R.focus = null;
    /* the next beacon: a short flight round the current ring, through the rocks */
    var ang = Math.atan2(ship.y, ship.x) + (0.55 + Math.random() * 0.35) * (Math.random() < 0.5 ? 1 : -1), rr = Math.max(ringR(0), Math.min(ringR(7), Math.hypot(ship.x, ship.y) + (Math.random() - 0.5) * 200));
    beacon = { x: Math.cos(ang) * rr, y: Math.sin(ang) * rr, ang: ang };
    R.phase = 'fly'; R.idle = 0; closeCard(); $('#pad').hidden = !isTouch(); stage(R.ms.name + ': fly to beacon ' + R.si, 'Steer round the rocks. Grab the star crystals.'); hud();
  }
  function isTouch() { return matchMedia('(pointer:coarse)').matches || W <= 760; }
  function arrive() {
    var it = R.cur; R.phase = 'ask'; ship.vx *= 0.2; ship.vy *= 0.2; snd('bell', 0.4); beacon.lit = true;
    var ang = beacon.ang;
    if (it.input === 'pow') target = { n: it.ans, ang: ang, kind: it.m === 'belt' ? 'base' : it.m === 'relay' ? (it.kind === 'small' ? 'lab' : 'sat') : 'planet', name: it.place || 'the planet', seen: false };
    if (it.kind === 'out') target = { n: Math.log10(it.ans), ang: ang, kind: it.e < 0 ? 'lab' : 'sat', name: it.place, seen: false };
    if (it.kind === 'howMany') target = { n: it.p + Math.log10(it.a), ang: ang, kind: 'planet', name: it.place, seen: false, from: it.s + Math.log10(it.b) };
    if (it.input === 'pick') gates = { list: it.list, ang: ang, base: Math.hypot(ship.x, ship.y), chosen: null };
    ask(it);
  }
  function ask(it) {
    R.tq = R.t; R.typed = '';
    if (!it.model && !it.coach) { S.item(); if (it.practice) S.miss = true; }
    var tag = it.model ? '<p class="as-tag as-watch">Watch me</p>' : it.coach ? '<p class="as-tag as-tog">Together</p>' : it.practice ? '<p class="as-tag">Practice</p>' : '<p class="as-tag">Beacon ' + (R.deal.items.indexOf(it) + 1) + ' of 5</p>';
    var help = it.coach ? '<p class="as-help">' + esc(B.howTo(it)[0]) + ' Now you try.</p>' : '';   /* the rule only: Together is not a copy */
    var body;
    if (it.input === 'pick') body = '<p class="as-q">' + esc(it.q) + '</p><div class="as-picks">' + it.list.map(function (p, i) { return '<button class="as-pk" data-i="' + i + '"><small>' + (i + 1) + '</small>' + esc(p.name) + '<b>' + esc(sci(p.c, p.k)) + ' km</b></button>'; }).join('') + '</div>';
    else body = '<p class="as-q">' + esc(it.q) + '</p><div class="as-ans" id="ans" aria-live="polite">' + (it.input === 'pow' ? '10<sup>?</sup>' : '?') + '</div>' + keypad(it.input === 'pow');
    var c = $('#card'); c.hidden = false;
    c.innerHTML = tag + '<button class="as-say" aria-label="Hear it again">\ud83d\udd0a</button>' + help + body + '<div class="as-coach" id="coach" hidden></div>';
    c.querySelector('.as-say').onclick = function () { say(it.say || it.q); };
    c.querySelectorAll('.as-k').forEach(function (b) { b.onclick = function () { b.blur(); typeKey(b.dataset.k); }; });
    c.querySelectorAll('.as-pk').forEach(function (b) { b.onclick = function () { b.blur(); pickGate(+b.dataset.i); }; });
    if (it.model) c.querySelectorAll('button:not(.as-say)').forEach(function (b) { b.disabled = true; });
    $('#pad').hidden = !(isTouch() && it.input === 'pick');
    paintTyped(); hud(); stage(R.ms.name + ': beacon ' + R.si, it.place ? 'Signal from ' + it.place + ': work out where it is.' : it.q);
    if (it.model) watchMe(it); else say(it.say || it.q);
  }
  function keypad(neg) { return '<div class="as-keypad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, neg ? '\u2212' : '.', 0, '\u232b'].map(function (k) { return '<button class="as-k" data-k="' + k + '">' + k + '</button>'; }).join('') + '<button class="st-go as-k as-send" data-k="go">Go</button></div>'; }
  function closeCard() { var c = $('#card'); if (c) { c.hidden = true; c.innerHTML = ''; } }
  function live() { return R && R.cur && !R.cur.model && !R.cur.shown && !paused && !R.howOpen && !document.querySelector('.gk-miss') && R.phase === 'ask' && !ship.warp; }
  function coach(t) { var c = $('#coach'); if (!c) return; c.hidden = !t; if (t) c.innerHTML = t; }
  function typeKey(k) {
    if (!live()) return; var it = R.cur;
    if (k === 'go') { if (!R.typed || R.typed === '\u2212' || R.typed === '0.') return; return answer(+R.typed.replace('\u2212', '-')); }
    if (k === '\u232b') R.typed = R.typed.slice(0, -1);
    else if (k === '\u2212') { if (it.input === 'pow') R.typed = R.typed[0] === '\u2212' ? R.typed.slice(1) : '\u2212' + R.typed; }
    else if (k === '.') { if (it.input === 'num' && R.typed.indexOf('.') < 0) R.typed += (R.typed ? '' : '0') + '.'; }
    else if (/\d/.test(k) && R.typed.replace(/[.\u2212]/g, '').length < (it.input === 'pow' ? 2 : 13)) R.typed += k;
    snd('click', 0.25); paintTyped();
  }
  function paintTyped() { var a = $('#ans'), it = R && R.cur; if (!a || !it) return;
    if (it.input === 'pow') a.innerHTML = '10<sup>' + (esc(R.typed) || '?') + '</sup>';
    else { var t = R.typed, n = t.replace('\u2212', '-'), pretty = t && t.indexOf('.') < 0 && +n >= 1000 ? (+n).toLocaleString('en-US') : t; a.textContent = pretty || '?'; } }

  function watchMe(it) {
    var st = B.watch(it), i = 0;
    var show = function () { if (!R || R.cur !== it) return; coach('<b>Watch me. ' + (i + 1) + ' of ' + st.length + ':</b> ' + esc(st[i])); say(st[i]);
      if (i === st.length - 1) { if (it.input !== 'pick') { R.typed = it.input === 'pow' ? String(it.ans).replace('-', '\u2212') : String(it.ans); paintTyped(); } act(it, it.ans, true); }
      i++; if (i < st.length) later(2.6, show); else later(3.4, function () { if (!R || R.cur !== it) return;
        coach('<b>That is how.</b> Now you do one with me. <button class="st-go" id="gotit">Got it</button>'); var g2 = $('#gotit'); if (g2) g2.onclick = function () { snd('click', 0.4); R.done(); }; }); };
    show();
  }
  function answer(a) {
    if (!live()) return; var it = R.cur, j = B.judge(it, a);
    R.log.push({ m: it.m, kind: it.k, ok: !!j.ok, first: !it.tries && !it.coach && !it.practice && !it.helped, coach: !!it.coach, practice: !!it.practice, helped: !!it.helped, slip: j.slip || null, sec: +(R.t - R.tq).toFixed(1) });
    act(it, a, !!j.ok); if (j.ok) right(it); else wrong(it, j);
  }
  function right(it) {
    var el = $('#card');
    if (it.coach) { S.note && S.note('Together, right!', el, 'right'); snd('sfx-right-3', 0.6); }
    else { S.right(el, { what: 'the jump' });
      if (!it.tries && !it.practice && !it.helped) { R.first++; R.streak++; if (R.streak % 3 === 0 && R.hints < 2) { R.hints++; banner('Scanner hint earned!', 'Press H on a hard beacon.'); snd('ping', 0.5); } } else R.streak = 0; }
    it.shown = true; snd('ok', 0.55); K.music.level(S.streak || 0); coach('<b>Yes!</b> ' + esc(B.shown(it)));
    later(3.4, function () { if (R && R.cur === it) R.done(); }); hud();
  }
  function wrong(it, j) {
    it.tries++; R.misses++; R.streak = 0; R.slips[j.slip] = (R.slips[j.slip] || 0) + 1;
    if (!it.coach) S.wrong($('#card')); else snd('game-sfx-soft-miss', 0.5);
    var hh = K.miss({ line: j.why, host: $('.as-run') || document.body, howTo: function (x) { howTo(it, x); }, onGo: function () { afterMiss(it); } });
    if (R.slips[j.slip] === 2 && hh) howTo(it, hh);
    hud();
  }
  function afterMiss(it) {
    if (!R || R.cur !== it) return;
    if (!it.coach && !it.practice && R.retry.length < 3 && !R.retry.some(function (x) { return x.k === it.k; })) R.retry.push(B.again(it));
    it.shown = true; act(it, it.ans, true);
    if (it.input !== 'pick') { R.typed = it.input === 'pow' ? String(it.ans).replace('-', '\u2212') : String(it.ans); paintTyped(); }
    coach('<b>Like this:</b> ' + esc(B.shown(it)) + ' <button class="st-go" id="gotit">Go on</button>');
    var g2 = $('#gotit'); if (g2) g2.onclick = function () { snd('click', 0.4); R.done(); };
  }
  function howTo(it, h) {
    var steps = B.howTo(it), d = document.createElement('div'); d.className = 'as-how';
    d.innerHTML = '<h2>How to do it</h2><ol>' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol><button class="st-go" id="howok">Got it</button>';
    var bar = document.querySelector('.gk-miss'); if (bar) bar.hidden = true;
    ui.appendChild(d); say(steps.join(' ')); R.howOpen = true;
    d.querySelector('#howok').onclick = function () { d.remove(); R.howOpen = false; if (h && h.close) h.close(false); };
  }
  function hint() {
    if (!R || !R.hints || !live() || R.cur.coach || R.cur.helped) return; var it = R.cur; R.hints--; it.helped = true; R.helped++; S.miss = true; snd('ping', 0.5);
    coach('\ud83d\udce1 ' + esc(B.howTo(it)[0]) + ' <small>(This beacon now counts as helped.)</small>'); hud();
  }

  /* ---------- what the answer does in space ---------- */
  function act(it, a, ok) {
    if (it.input === 'pow') { warpTo(Math.max(LO, Math.min(HI, a)), target.ang, ok); R.his = ok ? null : a; if (ok) reach(target.name); return; }
    if (it.kind === 'out') { beam = { from: shipRing(), to: a > 0 ? Math.max(LO, Math.min(HI, Math.log10(a))) : LO, ang: target.ang, t: 0, ok: ok, his: a }; if (ok) { target.seen = true; reach(target.name); } return; }
    if (it.kind === 'howMany') { beam = { from: target.from, to: a > 0 ? Math.max(LO, Math.min(HI, target.from + Math.log10(a))) : target.from, ang: target.ang, t: 0, ok: ok, his: a, scan: true }; if (ok) { target.seen = true; reach(target.name); } return; }
    if (it.input === 'pick') { gates.chosen = a; var p = it.list[a]; target = { n: p.k + Math.log10(p.c), ang: gates.ang, kind: 'planet', name: p.name, seen: true }; warpTo(target.n, gates.ang, ok); if (ok) reach(p.name); }
  }
  function warpTo(n, ang, ok) {
    var r = ringR(n); ship.warp = { x0: ship.x, y0: ship.y, x1: Math.cos(ang) * r, y1: Math.sin(ang) * r - (ok ? 0 : 0), t: 0, n: n, ok: ok }; snd('warp', 0.5);
    if (target && ok) target.seen = true;
  }
  function reach(name) { if (!R.cur || R.cur.model) return; R.places.push(name); var lg = store.get('log', []) || []; lg.push(name); store.set('log', lg.slice(-80)); }
  function pickGate(i) { if (!live() || R.cur.input !== 'pick') return; snd('click', 0.4); answer(i); }
  function gatePos(i) { var g0 = gates, base = g0.base, a = g0.ang + (i - 1) * 0.16; return { x: Math.cos(a) * (base + 170), y: Math.sin(a) * (base + 170) }; }

  /* ================= the step ================= */
  function step(dt) {
    if (paused) return; gt += dt; if (R) R.t += dt;
    for (var i = 0; i < timers.length; i++) if (timers[i].t <= gt) { var f = timers[i].fn; timers.splice(i, 1); i--; f(); }
    var ix = (keys.ArrowRight || keys.KeyD || pad.right ? 1 : 0) - (keys.ArrowLeft || keys.KeyA || pad.left ? 1 : 0), iy = (keys.ArrowDown || keys.KeyS || pad.down ? 1 : 0) - (keys.ArrowUp || keys.KeyW || pad.up ? 1 : 0);
    if (ship.warp) { var w = ship.warp; w.t += dt / 1.3; var e = w.t < 1 ? (1 - Math.cos(Math.PI * Math.min(1, w.t))) / 2 : 1;
      ship.x = w.x0 + (w.x1 - w.x0) * e; ship.y = w.y0 + (w.y1 - w.y0) * e; ship.vx = ship.vy = 0; ship.a = Math.atan2(w.y1 - w.y0, w.x1 - w.x0);
      if (w.t >= 1) { ship.warp = null; snd(w.ok ? 'ok' : 'bump', 0.4); hud(); } }
    else if (R && (R.phase === 'fly' || (R.phase === 'ask' && R.cur && R.cur.input === 'pick' && live()))) {
      if (R.phase === 'fly') { R.idle = (ix || iy) ? 0 : R.idle + dt;
        if (R.idle > 2.5 && beacon) { var dx = beacon.x - ship.x, dy = beacon.y - ship.y, d = Math.hypot(dx, dy) || 1; ix = dx / d * 0.7; iy = dy / d * 0.7; } }   /* autopilot after a rest */
      ship.vx += ix * 300 * dt; ship.vy += iy * 300 * dt; ship.vx *= Math.pow(0.5, dt); ship.vy *= Math.pow(0.5, dt);
      var sp = Math.hypot(ship.vx, ship.vy), mx = 340; if (sp > mx) { ship.vx *= mx / sp; ship.vy *= mx / sp; }
      if (ix || iy) { var ta = Math.atan2(iy, ix), da = Math.atan2(Math.sin(ta - ship.a), Math.cos(ta - ship.a)); ship.a += da * Math.min(1, dt * 8); ship.flame = 1; } else ship.flame *= Math.pow(0.05, dt);
      ship.x += ship.vx * dt; ship.y += ship.vy * dt;
      var rr = Math.hypot(ship.x, ship.y), lim = ringR(HI) + 60; if (rr > lim) { ship.x *= lim / rr; ship.y *= lim / rr; }
      if (R.phase === 'fly' && beacon && Math.hypot(beacon.x - ship.x, beacon.y - ship.y) < 50) arrive();
      if (R.phase === 'ask' && gates && gates.chosen == null) for (var gi = 0; gi < 3; gi++) { var gp = gatePos(gi); if (Math.hypot(gp.x - ship.x, gp.y - ship.y) < 38) { pickGate(gi); break; } }
      if (Math.random() < dt * 30 * ship.flame) fx.trail.push({ x: ship.x - Math.cos(ship.a) * 22, y: ship.y - Math.sin(ship.a) * 22, vx: -Math.cos(ship.a) * 120 + (Math.random() - 0.5) * 40, vy: -Math.sin(ship.a) * 120 + (Math.random() - 0.5) * 40, t: 0 });
    }
    /* rocks drift round their rings; a rock that touches the ship knocks the shield */
    fx.rocks.forEach(function (k) { k.ang += k.w * dt; k.rot += k.vr * dt; k.x = Math.cos(k.ang) * k.r; k.y = Math.sin(k.ang) * k.r;
      if (R && R.phase === 'fly' && !ship.warp && ship.shield <= 0 && Math.hypot(k.x - ship.x, k.y - ship.y) < k.s + 14) { ship.shield = 0.8; R.hits++; var dx2 = ship.x - k.x, dy2 = ship.y - k.y, dd = Math.hypot(dx2, dy2) || 1; ship.vx += dx2 / dd * 200; ship.vy += dy2 / dd * 200; snd('bump', 0.3); spark(ship.x, ship.y, 10, '#9fd8ff'); } });
    ship.shield -= dt;
    if (R) fx.gems.forEach(function (gm) { if (!gm.got && Math.hypot(gm.x - ship.x, gm.y - ship.y) < 30) { gm.got = true; R.gems++; snd('gem', 0.35); spark(gm.x, gm.y, 10, '#fff3a8'); hud(); } });
    if (beam) beam.t = Math.min(1, beam.t + dt / 1.2);
    fx.trail.forEach(function (p) { p.x += p.vx * dt; p.y += p.vy * dt; p.t += dt; }); fx.trail = fx.trail.filter(function (p) { return p.t < 0.6; }).slice(-120);
    fx.spark.forEach(function (s) { s.x += s.vx * dt; s.y += s.vy * dt; s.t += dt; }); fx.spark = fx.spark.filter(function (s) { return s.t < 0.7; });
    var fp = ship; if (beam && target) { var br = ringR(beam.from + (beam.to - beam.from) * beam.t); fp = { x: Math.cos(beam.ang) * (br + ringR(beam.from)) / 2, y: Math.sin(beam.ang) * (br + ringR(beam.from)) / 2 }; }
    var side = W > 760, tx = fp.x - (side ? (W - 400) / 2 : W / 2), ty = fp.y - (side ? H * 0.55 : H * 0.32);
    cam.x += (tx - cam.x) * Math.min(1, dt * (ship.warp ? 6 : 3)); cam.y += (ty - cam.y) * Math.min(1, dt * (ship.warp ? 6 : 3));
    if (R && Math.random() < dt * 2) hud();
  }
  function spark(x, y, n, col) { for (var i = 0; i < n; i++) fx.spark.push({ x: x, y: y, vx: (Math.random() - 0.5) * 240, vy: (Math.random() - 0.5) * 240, t: 0, c: col }); }

  /* ================= drawing ================= */
  function draw() {
    var t = gt; g.setTransform(DPR, 0, 0, DPR, 0, 0);
    var bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#050816'); bg.addColorStop(1, '#0b0a22'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    if (neb) { g.globalAlpha = 0.9; var nx = -((cam.x * 0.08) % 1024) - 512, ny = -((cam.y * 0.08) % 1024) - 512; for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) g.drawImage(neb, nx + a * 1024, ny + b * 1024, 1024, 1024); g.globalAlpha = 1; }
    /* stars in three depths, twinkling; streaks while warping */
    var wv = ship.warp ? Math.sin(Math.PI * Math.min(1, ship.warp.t)) : 0;
    fx.stars.forEach(function (s) { var sx = ((s.x - cam.x * s.z) % W + W) % W, sy = ((s.y - cam.y * s.z) % H + H) % H, b = 0.5 + 0.5 * Math.sin(t * 2 + s.tw);
      if (wv > 0.05) { g.strokeStyle = 'rgba(220,230,255,' + (0.5 * s.z).toFixed(2) + ')'; g.lineWidth = s.z * 2; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx - Math.cos(ship.a) * wv * 80 * s.z, sy - Math.sin(ship.a) * wv * 80 * s.z); g.stroke(); }
      else { g.fillStyle = 'rgba(230,235,255,' + (0.35 + 0.5 * b * s.z).toFixed(2) + ')'; g.fillRect(sx, sy, 1 + s.z * 1.8, 1 + s.z * 1.8); } });
    g.save(); g.translate(-cam.x, -cam.y);
    /* the star at the middle */
    var sg = g.createRadialGradient(0, 0, 10, 0, 0, 240); sg.addColorStop(0, 'rgba(255,240,190,1)'); sg.addColorStop(0.2, 'rgba(255,200,90,.8)'); sg.addColorStop(1, 'rgba(255,140,40,0)'); g.fillStyle = sg; g.beginPath(); g.arc(0, 0, 240, 0, 7); g.fill();
    /* the rings, each labelled where the ship can see it */
    var sa = Math.atan2(ship.y, ship.x); g.font = '800 16px Andika, system-ui, sans-serif'; g.textAlign = 'center';
    for (var n = LO; n <= HI; n++) { var r = ringR(n); g.strokeStyle = n % 3 === 0 ? 'rgba(140,190,255,.38)' : 'rgba(140,190,255,.18)'; g.lineWidth = n % 3 === 0 ? 2 : 1.2; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
      for (var lk = -1; lk <= 1; lk++) { var la = sa + lk * 0.5 + 0.12, lx = Math.cos(la) * r, ly = Math.sin(la) * r; if (lx < cam.x - 40 || lx > cam.x + W + 40 || ly < cam.y - 40 || ly > cam.y + H + 40) continue; g.fillStyle = 'rgba(170,210,255,.85)'; g.fillText('10' + sup(n) + ' km', lx, ly - 6); } }
    /* rocks */
    fx.rocks.forEach(function (k) { if (k.x < cam.x - 60 || k.x > cam.x + W + 60 || k.y < cam.y - 60 || k.y > cam.y + H + 60) return; g.save(); g.translate(k.x, k.y); g.rotate(k.rot);
      g.fillStyle = '#5a5560'; g.beginPath(); k.pts.forEach(function (p, i) { var a2 = i / k.pts.length * 6.283; g[i ? 'lineTo' : 'moveTo'](Math.cos(a2) * k.s * p, Math.sin(a2) * k.s * p); }); g.closePath(); g.fill();
      g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(-k.s * 0.25, -k.s * 0.25, k.s * 0.3, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.arc(k.s * 0.2, k.s * 0.15, k.s * 0.22, 0, 7); g.fill(); g.restore(); });
    fx.gems.forEach(function (gm) { if (gm.got) return; var s2 = 6 + Math.sin(t * 4 + gm.ph) * 1.5; g.fillStyle = '#fff3a8'; g.beginPath(); g.moveTo(gm.x, gm.y - s2); g.lineTo(gm.x + s2 * 0.6, gm.y); g.lineTo(gm.x, gm.y + s2); g.lineTo(gm.x - s2 * 0.6, gm.y); g.closePath(); g.fill(); });
    if (beacon && R && R.phase === 'fly') { var bp = 0.5 + 0.5 * Math.sin(t * 5); g.strokeStyle = 'rgba(120,255,200,' + (0.4 + bp * 0.5).toFixed(2) + ')'; g.lineWidth = 3; g.beginPath(); g.arc(beacon.x, beacon.y, 26 + bp * 8, 0, 7); g.stroke(); g.fillStyle = '#78ffc8'; g.beginPath(); g.arc(beacon.x, beacon.y, 7, 0, 7); g.fill(); }
    if (beacon && R && R.phase === 'fly') arrow(beacon.x, beacon.y);
    if (target) drawTarget(t);
    if (beam) drawBeam();
    if (gates && R && R.phase === 'ask') drawGates(t);
    /* where his wrong jump landed */
    if (!ship.warp && R && R.his != null) { g.fillStyle = '#ff8a6a'; g.font = '800 17px Andika, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('10' + sup(R.his) + ' km: nothing here', ship.x, ship.y - 40); }
    fx.trail.forEach(function (p) { g.fillStyle = 'rgba(255,' + Math.round(160 + 90 * (1 - p.t / 0.6)) + ',80,' + (0.8 - p.t).toFixed(2) + ')'; g.beginPath(); g.arc(p.x, p.y, 4 * (1 - p.t / 0.6) + 1, 0, 7); g.fill(); });
    drawShip(t);
    fx.spark.forEach(function (s) { g.fillStyle = s.c; g.globalAlpha = 1 - s.t / 0.7; g.fillRect(s.x, s.y, 3, 3); }); g.globalAlpha = 1;
    g.restore();
  }
  function arrow(x, y) { var sx = x - cam.x, sy = y - cam.y; if (sx > 30 && sx < W - 30 && sy > 120 && sy < H - 30) return; var cx = ship.x - cam.x, cy = ship.y - cam.y, a = Math.atan2(sy - cy, sx - cx);
    g.save(); g.translate(ship.x + Math.cos(a) * 70, ship.y + Math.sin(a) * 70); g.rotate(a); g.fillStyle = 'rgba(120,255,200,.8)'; g.beginPath(); g.moveTo(14, 0); g.lineTo(-6, -9); g.lineTo(-6, 9); g.fill(); g.restore(); }
  function drawShip(t) {
    var sh = ship.shield > 0 ? Math.sin(t * 50) * 2 : 0; g.save(); g.translate(ship.x + sh, ship.y); g.rotate(ship.a);
    if (ship.shield > 0) { g.strokeStyle = 'rgba(120,200,255,' + (ship.shield).toFixed(2) + ')'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 30, 0, 7); g.stroke(); }
    g.fillStyle = '#d7dde6'; g.beginPath(); g.moveTo(26, 0); g.quadraticCurveTo(6, -12, -18, -10); g.lineTo(-14, 0); g.lineTo(-18, 10); g.quadraticCurveTo(6, 12, 26, 0); g.fill(); g.strokeStyle = '#7d8794'; g.lineWidth = 1.5; g.stroke();
    g.fillStyle = '#c0392b'; g.beginPath(); g.moveTo(-6, -9); g.lineTo(-20, -20); g.lineTo(-16, -8); g.fill(); g.beginPath(); g.moveTo(-6, 9); g.lineTo(-20, 20); g.lineTo(-16, 8); g.fill();
    g.fillStyle = '#58c7ff'; g.beginPath(); g.ellipse(8, 0, 7, 4.5, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(10, -1.5, 2.5, 1.5, 0, 0, 7); g.fill();
    if (ship.flame > 0.05 || ship.warp) { var fl = (ship.warp ? 1.6 : ship.flame) * (14 + Math.random() * 8); var fg = g.createLinearGradient(-16, 0, -16 - fl, 0); fg.addColorStop(0, 'rgba(255,240,180,.95)'); fg.addColorStop(1, 'rgba(255,90,30,0)'); g.fillStyle = fg; g.beginPath(); g.moveTo(-15, -5); g.lineTo(-16 - fl, 0); g.lineTo(-15, 5); g.fill(); }
    g.restore();
  }
  function drawTarget(t) {
    var tg = target, r = ringR(tg.n), x = Math.cos(tg.ang) * r, y = Math.sin(tg.ang) * r;
    if (!tg.seen) { /* a faint signal: it is somewhere along this line, on some ring */ g.strokeStyle = 'rgba(120,255,200,.12)'; g.lineWidth = 2; g.setLineDash([6, 10]); g.beginPath(); g.moveTo(Math.cos(tg.ang) * ringR(LO), Math.sin(tg.ang) * ringR(LO)); g.lineTo(Math.cos(tg.ang) * ringR(HI), Math.sin(tg.ang) * ringR(HI)); g.stroke(); g.setLineDash([]); return; }
    g.save(); g.translate(x, y); var pl = 0.5 + 0.5 * Math.sin(t * 3);
    var glw = g.createRadialGradient(0, 0, 4, 0, 0, 70); glw.addColorStop(0, 'rgba(255,240,170,' + (0.35 + pl * 0.2).toFixed(2) + ')'); glw.addColorStop(1, 'rgba(255,240,170,0)'); g.fillStyle = glw; g.beginPath(); g.arc(0, 0, 70, 0, 7); g.fill();
    if (tg.kind === 'planet') { var pg2 = g.createRadialGradient(-10, -10, 4, 0, 0, 34); pg2.addColorStop(0, '#f6c28b'); pg2.addColorStop(0.7, '#b5562e'); pg2.addColorStop(1, '#4a1d10'); g.fillStyle = pg2; g.beginPath(); g.arc(0, 0, 32, 0, 7); g.fill();
      g.strokeStyle = 'rgba(230,210,170,.7)'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 52, 12, -0.3, 0, 7); g.stroke(); }
    else if (tg.kind === 'sat' || tg.kind === 'lab') { g.rotate(t * 0.3); g.fillStyle = '#c9ced6'; g.fillRect(-8, -8, 16, 16); g.fillStyle = '#2d6fd1'; g.fillRect(-36, -6, 24, 12); g.fillRect(12, -6, 24, 12); g.strokeStyle = '#9fb5d8'; g.lineWidth = 1; for (var i = 0; i < 3; i++) { g.strokeRect(-36 + i * 8, -6, 8, 12); g.strokeRect(12 + i * 8, -6, 8, 12); } }
    else { g.fillStyle = '#6b6470'; g.beginPath(); for (var k = 0; k < 10; k++) { var a = k / 10 * 6.283, rr2 = 26 * (0.8 + 0.25 * Math.sin(k * 2.1)); g[k ? 'lineTo' : 'moveTo'](Math.cos(a) * rr2, Math.sin(a) * rr2); } g.closePath(); g.fill(); g.fillStyle = '#e8e2c8'; g.fillRect(-10, -24, 20, 12); g.fillStyle = '#ffd35a'; g.fillRect(-2, -34, 4, 10); }
    g.restore(); g.font = '800 16px Andika, system-ui, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#fff3c4'; g.fillText(tg.name, x, y + 56);
  }
  function drawBeam() {
    var b = beam, r0 = ringR(b.from), r1 = ringR(b.from + (b.to - b.from) * b.t), c = Math.cos(b.ang), s = Math.sin(b.ang);
    g.strokeStyle = b.scan ? 'rgba(255,210,120,.9)' : 'rgba(120,230,255,.9)'; g.lineWidth = 5; g.beginPath(); g.moveTo(c * r0, s * r0); g.lineTo(c * r1, s * r1); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(c * r1, s * r1, 7, 0, 7); g.fill();
    if (b.scan) { g.fillStyle = '#ffd78a'; g.font = '800 15px Andika, system-ui, sans-serif'; g.textAlign = 'left'; g.fillText('moon base', c * r0 + 12, s * r0 - 10); }
    if (b.t >= 1 && !b.ok) { g.fillStyle = '#ff8a6a'; g.font = '800 16px Andika, system-ui, sans-serif'; g.textAlign = 'left'; g.fillText((b.scan ? '\u00d7 ' : '') + num(b.his) + (b.scan ? ': empty space' : ' km: empty space'), c * r1 + 12, s * r1 + 5); }
  }
  function drawGates(t) {
    g.font = '800 15px Andika, system-ui, sans-serif'; g.textAlign = 'center';
    for (var i = 0; i < 3; i++) { var p = gatePos(i), ch = gates.chosen === i, pl = 0.5 + 0.5 * Math.sin(t * 3 + i);
      g.strokeStyle = ch ? '#7fe3a0' : 'rgba(255,215,110,' + (0.5 + pl * 0.4).toFixed(2) + ')'; g.lineWidth = 5; g.beginPath(); g.arc(p.x, p.y, 34, 0, 7); g.stroke();
      g.fillStyle = 'rgba(10,15,40,.8)'; g.fillRect(p.x - 70, p.y + 40, 140, 40); g.fillStyle = '#ffe9a8'; g.fillText((i + 1) + '. ' + gates.list[i].name, p.x, p.y + 56); g.fillText(sci(gates.list[i].c, gates.list[i].k) + ' km', p.x, p.y + 74); }
  }

  /* ================= the end ================= */
  function finish() {
    R.cur = null; R.phase = 'done'; K.music.play(null); closeCard(); $('#pad').hidden = true;
    var pct = R.first / R.total, st = pct >= 0.85 ? 3 : pct >= 0.6 ? 2 : 1, best = store.get('best', {}) || {};
    if (st > (best[R.which] || 0)) { best[R.which] = st; store.set('best', best); }
    window.__astroEnd = { stars: st, first: R.first, total: R.total, misses: R.misses, helped: R.helped, places: R.places.slice(), gems: R.gems, log: R.log.slice(), slips: Object.assign({}, R.slips), sec: Math.round(R.t) };
    snd('big', 0.6);
    K.payoff({ bg: PIC.earth, alt: 'Planet Earth seen from space', line: R.which === 'all' ? 'Mission done! ' + R.places.length + ' places in your logbook.' : R.ms.name + ' done! Back home.', stars: st, go: 'Next', onDone: function () { endCard(st); } });
  }
  function endCard(st) {
    var lesson = Q.get('from') === 'lesson';
    ui.innerHTML = '<div class="as-title"><div class="as-tcard"><h1>' + (st === 3 ? 'All 3 stars!' : 'Safe home!') + '</h1>' + S.finish(st) +
      '<p class="as-tline">' + R.first + ' of ' + R.total + ' beacons right the first time' + (R.helped ? ' \u00b7 ' + R.helped + ' with a scanner hint' : '') + ' \u00b7 ' + R.gems + ' star crystals</p>' +
      '<p class="as-log">Reached: ' + esc(R.places.join(', ')) + '</p>' +
      (lesson ? '<button class="st-go" id="back">Back to the lesson</button><button class="as-plain" id="again">Fly again</button>' : '<button class="st-go" id="again">Fly again</button><button class="as-plain" id="home">The mission board</button>') + '</div></div>';
    $('#again').onclick = function () { begin(R.which); };
    if ($('#home')) $('#home').onclick = title;
    if ($('#back')) $('#back').onclick = function () { K.hush(); window.parent.postMessage('half-done', location.origin); };
  }

  /* ================= pause and keys ================= */
  function pause(on) {
    if (!R || R.phase === 'done' || on === paused) return; paused = on; var p = $('#pause'); if (p) p.remove(); keys = {}; pad = {};
    if (on) { p = document.createElement('div'); p.id = 'pause'; p.className = 'as-pausebox';
      p.innerHTML = '<div class="as-tcard"><h1>Paused</h1><p class="as-tline">The ship holds still.</p><button class="st-go" id="resume">Keep flying</button>' +
        '<label class="as-calm"><input type="checkbox" id="calm"' + (K.still() ? ' checked' : '') + '> Calm (less shaking and sparkles)</label><button class="as-plain" id="quit">The mission board</button></div>';
      ui.appendChild(p); $('#resume').onclick = function () { pause(false); }; $('#quit').onclick = function () { paused = false; title(); }; $('#calm').onchange = function (e) { K.still(e.target.checked); };
      try { speechSynthesis.cancel(); } catch (e) {} }
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(true); });
  addEventListener('keydown', function (e) {
    if (e.code === 'KeyP' || e.code === 'Escape') { if (R && R.cur && !R.howOpen) { pause(!paused); e.preventDefault(); } return; }
    if (paused || !R) return; var it = R.cur;
    if (/^Arrow|^Key[WASD]$/.test(e.code)) { keys[e.code] = true; e.preventDefault(); return; }
    if (!it || !live()) return;
    if (e.code === 'KeyH') return hint();
    if (it.input === 'pick') { var d = /^(Digit|Numpad)([123])$/.exec(e.code); if (d) { pickGate(+d[2] - 1); e.preventDefault(); } return; }
    var m = /^(Digit|Numpad)(\d)$/.exec(e.code); if (m) { typeKey(m[2]); e.preventDefault(); return; }
    if (e.code === 'Minus' || e.code === 'NumpadSubtract') { typeKey('\u2212'); e.preventDefault(); return; }
    if (e.code === 'Period' || e.code === 'NumpadDecimal') { typeKey('.'); e.preventDefault(); return; }
    if (e.code === 'Backspace') { typeKey('\u232b'); e.preventDefault(); return; }
    if ((e.code === 'Enter' || e.code === 'NumpadEnter') && !(e.target && e.target.tagName === 'BUTTON')) { typeKey('go'); e.preventDefault(); }
  });
  addEventListener('keyup', function (e) { keys[e.code] = false; });
  addEventListener('blur', function () { keys = {}; pad = {}; });
  function frame(ts) { var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts; if (!window.__astroManual) step(dt);
    var t0 = performance.now(); draw(); var dd = performance.now() - t0; frame.slow = (frame.slow || 0) * 0.95 + (dd > 12 ? 1 : 0) * 0.05; if (!lowQ && frame.slow > 0.6) { lowQ = true; resize(); }
    requestAnimationFrame(frame); }
  window.__astro = { begin: begin, title: title, hint: hint, step: function (sec) { var n = Math.ceil(sec / 0.05); for (var i = 0; i < n; i++) step(0.05); }, ship: ship, ringOf: ringOf, gatePos: function (i) { return gates && gatePos(i); },
    state: function () { return R && { m: R.ms && R.ms.id, mi: R.mi, phase: R.phase, first: R.first, total: R.total, misses: R.misses, hints: R.hints, helped: R.helped, places: R.places.slice(), gems: R.gems, hits: R.hits, log: R.log.length, paused: paused,
      ring: shipRing(), warping: !!ship.warp, beacon: beacon && { x: beacon.x, y: beacon.y }, target: target && { n: target.n, seen: target.seen, from: target.from }, beam: beam && { to: beam.to, t: beam.t, ok: beam.ok }, chosen: gates && gates.chosen,
      cur: R.cur && { m: R.cur.m, input: R.cur.input, kind: R.cur.kind, k: R.cur.k, model: !!R.cur.model, coach: !!R.cur.coach, practice: !!R.cur.practice, shown: !!R.cur.shown, tries: R.cur.tries, helped: !!R.cur.helped,
        ans: R.cur.ans, a: R.cur.a, b: R.cur.b, c: R.cur.c, e: R.cur.e, p: R.cur.p, r: R.cur.r, s: R.cur.s, list: R.cur.list } }; } };
  title(); requestAnimationFrame(frame);
})();
