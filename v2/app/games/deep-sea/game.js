/* v2/app/games/deep-sea/game.js: DEEP SEA EXPEDITION, the play (seat ADV-DEEPSEA, 2026-12-25; GAMES-2-REBUILD.md adventure #12).
   He pilots a small research submarine. Between stations he steers it through a moving cave (arrows or the pad): rock walls bump, pearls
   wait in the dark, fish scatter, the headlight is the only light deep down. At each station the skill moves the sub:
     THE TRENCH (dec5): he writes the depth from words ("6 and 45 thousandths km") and the sub sinks to exactly that depth in the shaft;
       the cave mouth is only at the true depth (a wrong number stops the sub at bare rock, his depth shown). Or he steers into the
       deepest / shallowest of three caves by their floor depths (more digits is a trap: "Give zeros and compare").
     THE AIR RUN (adec5): line up the points; the air tank fills to exactly his number and the needed line shows if it is short or over.
     THE WRECK FIELD (grid5): the sonar view of the sea floor, a 10 x 10 grid; he drives the sub across, then up, and drops the buoy (or
       names a point, or counts the steps of a cable, or finds a rectangle's 4th corner). A right buoy sends the diving robot down for the find.
   Each dive: Watch me, Together (unpaid), 5 stations, then a fresh station of each kind he missed (practice, unpaid). The same mistake twice
   opens How to do it. Three first tries in a row earn a SONAR HINT (up to 2; H): the first steps of the lesson's method, never the answer;
   that station then counts as helped (unpaid). Finds go on the expedition shelf (the title page), best stars per dive.
   Money: STAGE.right / STAGE.wrong only. Test: node v2/tests/deep-sea.js */
(function () {
  'use strict';
  var S = window.STAGE, K = window.GKIT, B = window.SEABANK;
  var $ = function (q) { return document.querySelector(q); };
  var Q = new URLSearchParams(location.search);
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var PIC = { reef: '/pics/coral-reef-with-fish.webp', kelp: '/pics/kelp-forest-underwater.webp', sub: '/pics/ws-w-submarine.webp' };
  var SND = { click: 'game-sfx-click', bubble: 'sfx-bubble', splash: 'sfx-splash-1', bump: 'sfx-bump-2', ok: 'royal-code-right', dive: 'sfx-fanfare-1', big: 'sfx-fanfare-3', bell: 'sfx-bell-1', ping: 'sfx-whoosh', pearl: 'sfx-card-place-1' };
  /* (named so v2/build.js copies them: /sounds/game-sfx-click.mp3 /sounds/sfx-bubble.mp3 /sounds/sfx-splash-1.mp3 /sounds/sfx-bump-2.mp3 /sounds/royal-code-right.mp3
     /sounds/sfx-fanfare-1.mp3 /sounds/sfx-fanfare-3.mp3 /sounds/sfx-bell-1.mp3 /sounds/sfx-whoosh.mp3 /sounds/sfx-card-place-1.mp3 /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3) */
  var snd = function (n, v) { K.sound(SND[n] || n, v == null ? 0.6 : v); };
  var say = function (t) { try { S.speak(t); } catch (e) {} };
  var fmt = B.fmt;
  var cv = $('#world'), g = cv.getContext('2d'), ui = $('#ui');
  var W = 0, H = 0, DPR = 1, lowQ = false;
  var store = { get: function (k, d) { try { var v = localStorage.getItem('sea-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('sea-' + k, JSON.stringify(v)); } catch (e) {} } };
  var R = null, paused = false, timers = [], gt = 0, last = 0, keys = {}, pad = {};
  function later(sec, fn) { timers.push({ t: gt + sec, fn: fn }); }
  function resize() { DPR = Math.min(2, window.devicePixelRatio || 1) * (lowQ ? 0.7 : 1); W = innerWidth; H = innerHeight; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); }
  addEventListener('resize', resize); resize();

  /* ================= the world ================= */
  var SC = 2000;            /* trench shaft: 1 km = 2000 px, so 0.001 km = 2 px, 0.01 = 20 px, 0.1 = 200 px */
  var GAP = 1500;           /* cave length between stations */
  var tun = { c: function (x) { return 420 + 130 * Math.sin(x / 700) + 55 * Math.sin(x / 260 + 1); }, h: function (x) { return 175 + 45 * Math.sin(x / 530 + 2); } };
  var sub = { x: 0, y: 420, vx: 0, vy: 0, face: 1, prop: 0, bump: 0, light: 1 };
  var cam = { x: 0, y: 0 }, fx = { bub: [], snow: [], spark: [], fish: [], pearls: [] }, shaft = null, mouths = null, sonar = null, rov = null;
  function seedWorld() {
    fx.snow = []; for (var i = 0; i < 90; i++) fx.snow.push({ x: Math.random() * 2000, y: Math.random() * 1400, z: 0.3 + Math.random() * 0.7 });
    fx.fish = []; for (var s = 0; s < 5; s++) { var gx = 600 + s * 1700 + Math.random() * 400, gy = tun.c(gx); for (var k = 0; k < 9; k++) fx.fish.push({ x: gx + Math.random() * 90, y: gy + (Math.random() - 0.5) * 90, vx: -30 - Math.random() * 20, vy: 0, hue: s % 2 ? 40 : 190, ph: Math.random() * 6 }); }
  }
  function placePearls(x0, x1) { for (var x = x0 + 300; x < x1 - 200; x += 260 + Math.random() * 200) fx.pearls.push({ x: x, y: tun.c(x) + (Math.random() - 0.5) * tun.h(x) * 1.1, got: false, ph: Math.random() * 6 }); }
  function inside(x, y) { return Math.abs(y - tun.c(x)) < tun.h(x) - 34; }

  /* ================= the title: the expedition board ================= */
  function title() {
    K.hush(); R = null; paused = false; timers.length = 0; document.documentElement.dataset.seaMode = 'title';
    var best = store.get('best', {}) || {}, finds = store.get('finds', []) || [], rec = Q.get('d') || 'all';
    ui.innerHTML = '<div class="ds-title"><div class="ds-tcard"><img class="ds-subpic" src="' + PIC.sub + '" alt="A yellow submarine under the sea"><h1>Deep Sea Expedition</h1>' +
      '<p class="ds-tline">Pilot the research sub. Decimals and the grid take you deeper.</p><div class="ds-dives" role="radiogroup" aria-label="Which dive">' +
      '<button class="ds-dv' + (rec === 'all' ? ' on' : '') + '" data-d="all" role="radio" aria-checked="' + (rec === 'all') + '"><b>The whole expedition</b><span>All three dives</span><em>' + stars(best.all) + '</em></button>' +
      B.dives.map(function (d, i) { return '<button class="ds-dv' + (rec === d.id ? ' on' : '') + '" data-d="' + d.id + '" role="radio" aria-checked="' + (rec === d.id) + '"><b>' + (i + 1) + '. ' + esc(d.name) + '</b><span>' + esc(d.goal.split('.')[0]) + '</span><em>' + stars(best[d.id]) + '</em></button>'; }).join('') +
      '</div><p class="ds-shelf">' + (finds.length ? 'Your finds: ' + finds.slice(-12).map(function (f) { return '<i title="' + esc(f) + '">' + icon(f) + '</i>'; }).join('') + ' <small>(' + finds.length + ')</small>' : 'Every station you solve brings up a find for your shelf.') + '</p>' +
      '<button class="st-go" id="go">Dive!</button><p class="ds-keys"><span>\u2190 \u2191 \u2192 \u2193</span> steer · <span>0-9 .</span> type · <span>Enter</span> answer · <span>Space</span> drop the buoy · <span>P</span> pause</p></div></div>';
    var pick = rec;
    ui.querySelectorAll('.ds-dv').forEach(function (b) { b.onclick = function () { pick = b.dataset.d; ui.querySelectorAll('.ds-dv').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); snd('click', 0.4); }; });
    $('#go').onclick = function () { snd('click', 0.4); if (Q.get('skipopen') === '1' || window.__seaSeen) begin(pick); else opening(pick); };
    sub.x = 0; sub.y = tun.c(0); seedWorld();
  }
  function stars(n) { n = n || 0; return '\u2605'.repeat(n) + '\u2606'.repeat(3 - n); }
  function icon(f) { return /pearl/.test(f) ? '\u26aa' : /anchor/.test(f) ? '\u2693' : /bell/.test(f) ? '\ud83d\udd14' : /chest/.test(f) ? '\ud83e\uddf0' : /helmet/.test(f) ? '\u26d1' : /compass/.test(f) ? '\ud83e\udded' : /lantern/.test(f) ? '\ud83c\udfee' : /wheel/.test(f) ? '\u2638' : '\ud83d\udc1a'; }
  function opening(d) {
    window.__seaSeen = true;
    K.opening({ title: 'Deep Sea Expedition', music: 'game-music-play', scenes: [
      { bg: PIC.kelp, line: 'The research sub is ready. Down we go.', alt: 'Tall kelp growing up through blue-green water, sunlight above' },
      { bg: PIC.reef, line: 'Deep caves, old wrecks, pearl beds. Nobody has seen them.', alt: 'A coral reef with many fish' },
      { bg: PIC.sub, line: 'Your numbers steer the sub. Get them right!', alt: 'A yellow submarine under the sea' }], onDone: function () { begin(d); } });
  }

  /* ================= a run ================= */
  function begin(which) {
    which = which || 'all'; timers.length = 0; paused = false; var pz = $('#pause'); if (pz) pz.remove();
    var order = which === 'all' ? B.dives.map(function (d) { return d.id; }) : [which];
    R = { which: which, order: order, di: -1, first: 0, total: order.length * 5, misses: 0, slips: {}, log: [], hints: 0, streak: 0, helped: 0, t: 0, retry: [], finds: [], pearls: 0, bumps: 0, cur: null, done: null, phase: 'idle' };
    S.mount({ grower: { label: 'Stations', slots: R.total }, key: 'deep-sea-' + which });
    ui.innerHTML = '<div class="ds-run"><div id="hud"></div><div class="ds-top"><div class="ds-stage" id="stg"></div><div class="ds-gauge" id="gauge"></div><button class="ds-hintb" id="hint" aria-label="Sonar hint">\ud83d\udce1<span id="hintn">0</span></button><button class="ds-pause" id="pz" aria-label="Pause">\u23f8</button></div>' +
      '<div class="ds-card" id="card" hidden></div><div class="ds-pad" id="pad" hidden>' + ['up', 'left', 'right', 'down'].map(function (d) { return '<button class="ds-pb ds-' + d + '" data-d="' + d + '" aria-label="' + d + '">' + { up: '\u25b2', left: '\u25c0', right: '\u25b6', down: '\u25bc' }[d] + '</button>'; }).join('') + '<button class="ds-pb ds-drop" id="drop" hidden>Drop buoy</button></div></div>';
    $('#pz').onclick = function () { pause(true); }; $('#hint').onclick = hint;
    ui.querySelectorAll('.ds-pb[data-d]').forEach(function (b) { var d = b.dataset.d;
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); pad[d] = true; if (R && R.phase === 'grid') gridMove(d); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { pad[d] = false; }); }); });
    $('#drop').onclick = function () { dropBuoy(); };
    hud(); K.music.play('game-music-play'); K.music.level(0);
    nextDive();
  }
  function hud() { var h = $('#hud'); if (h) { h.innerHTML = S.hud(); S.wire(); }
    var n = $('#hintn'), b = $('#hint'); if (n && R) n.textContent = R.hints; if (b && R) b.disabled = !R.hints || !R.cur || R.cur.model || R.cur.coach || R.cur.shown || R.cur.helped || R.phase === 'swim';
    var gg = $('#gauge'); if (gg && R) gg.innerHTML = '<span>\u26aa ' + R.pearls + '</span>' + (shaft ? '<span>Depth ' + (R.depth != null ? fmt(R.depth, 3) : '\u2014') + ' km</span>' : ''); }
  function stage(a, b) { var s = $('#stg'); if (s) s.innerHTML = '<b>' + esc(a) + '</b><span>' + esc(b || '') + '</span>'; }
  function banner(a, b) { document.querySelectorAll('.ds-banner').forEach(function (x) { x.remove(); }); var d = document.createElement('div'); d.className = 'ds-banner'; d.innerHTML = '<b>' + esc(a) + '</b>' + (b ? '<span>' + esc(b) + '</span>' : ''); ui.appendChild(d); setTimeout(function () { d.remove(); }, 2300); }
  function nextDive() {
    R.di++; if (R.di >= R.order.length) return finish();
    var dv = B.dive(R.order[R.di]), d = B.deal(dv.id); R.dv = dv; R.deal = d; R.si = 0; R.depth = null;
    document.documentElement.dataset.seaMode = dv.id === 'wreck' ? 'sonar' : 'cave';
    stage('Dive ' + (R.di + 1) + ' of ' + R.order.length + ': ' + dv.name, dv.goal); banner(dv.name, dv.goal); snd('dive', 0.5);
    if (R.di === R.order.length - 1 && R.order.length > 1) K.music.play('game-music-boss');
    shaft = mouths = sonar = rov = null; fx.pearls = []; sub.x = 0; sub.y = tun.c(0); sub.vx = sub.vy = 0; R.stX = 0;
    if (dv.id !== 'wreck') { seedWorld(); placePearls(0, GAP * 9); }
    var steps = [d.model, d.together].concat(d.items);
    var go = function () {
      var it = steps.shift();
      if (!it) { if (R.retry.length) { var rr = R.retry.splice(0); rr.forEach(function (x) { x.practice = true; }); steps = rr; banner('One more of each you missed', 'Practice'); return later(1.2, go); } return diveDone(); }
      station(it, go); };
    later(1.0, go);
  }
  function diveDone() { snd('big', 0.5); banner(R.dv.name + ': done!', R.finds.length + ' finds so far'); K.cheer && K.cheer('mastery', { end: true, big: true, el: $('#stg') }); later(2.2, nextDive); }

  /* ================= a station: swim there, then the skill ================= */
  function station(it, done) {
    R.cur = it; it.tries = it.tries || 0; var fired = false; R.si++;
    R.done = function () { if (fired) return; fired = true; var g2 = $('#gotit'); if (g2) g2.disabled = true; closeCard(); done(); };
    if (R.dv.id === 'wreck') return setupSonar(it);
    /* swim to the next station */
    R.stX = (R.stX || 0) + (R.si === 1 ? 900 : GAP); R.phase = 'swim'; R.idle = 0; if (shaft || mouths) R.rise = true; shaft = mouths = null;
    closeCard(); $('#pad').hidden = !isTouch(); stage(R.dv.name + ': swim to station ' + R.si, 'Steer with the arrows. Grab pearls on the way.'); hud();
  }
  function isTouch() { return matchMedia('(pointer:coarse)').matches || W <= 760; }
  function arrive() {
    var it = R.cur; R.phase = 'ask'; sub.vx *= 0.3; snd('bell', 0.4);
    if (it.kind === 'write') { var top = tun.c(R.stX) + 40; shaft = { x: R.stX + 120, top: top, w: it.w, mouth: top + (it.ans - it.w) * SC, shown: false, open: false }; R.depth = it.w; }
    if (it.input === 'pick') { mouths = { x0: R.stX + 140, list: it.list, chosen: null, open: -1 }; }
    ask(it);
  }
  function ask(it) {
    R.tq = R.t; R.typed = ''; R.pair = { x: '', y: '', f: 'x' };
    if (!it.model && !it.coach) { S.item(); if (it.practice) S.miss = true; }
    var tag = it.model ? '<p class="ds-tag ds-watch">Watch me</p>' : it.coach ? '<p class="ds-tag ds-tog">Together</p>' : it.practice ? '<p class="ds-tag">Practice</p>' : '<p class="ds-tag">Station ' + (R.deal.items.indexOf(it) + 1) + ' of 5</p>';
    var help = it.coach ? '<p class="ds-help">' + esc(B.howTo(it)[0]) + ' Now you try.</p>' : '';   /* the first step only: Together is not a copy */
    var body = '';
    if (it.input === 'num') body = (it.story ? '<p class="ds-story">' + esc(it.story) + '</p>' : '') + '<p class="ds-q">' + esc(it.q) + '</p>' +
      (it.kind === 'write' ? '<div class="ds-pv" id="pv" aria-label="Your depth in places"></div>' : '<div class="ds-ans" id="ans" aria-live="polite">?</div>') + keypad(true);
    else if (it.input === 'pair') body = '<p class="ds-q">' + esc(it.q) + '</p><div class="ds-pair"><label>Across<b id="px" class="on">?</b></label><label>Up<b id="py">?</b></label></div>' + keypad(false, true);
    else if (it.input === 'pick') body = '<p class="ds-q">' + esc(it.q) + '</p><p class="ds-sub">Steer into a cave, or tap its floor:</p><div class="ds-picks">' + it.list.map(function (v, i) { return '<button class="ds-pk" data-i="' + i + '"><small>' + (i + 1) + '</small>floor<b>' + fmt(v) + ' km</b></button>'; }).join('') + '</div>';
    else body = '<p class="ds-q">' + esc(it.q) + '</p><p class="ds-sub">Arrows move one line. Space drops the buoy.</p><button class="st-go" id="dropc">Drop the buoy</button>';
    var c = $('#card'); c.hidden = false;
    c.innerHTML = tag + '<button class="ds-say" aria-label="Hear it again">\ud83d\udd0a</button>' + help + body + '<div class="ds-coach" id="coach" hidden></div><div class="ds-tank" id="tank" hidden></div>';
    c.querySelector('.ds-say').onclick = function () { say(it.say || it.q); };
    c.querySelectorAll('.ds-k').forEach(function (b) { b.onclick = function () { b.blur(); typeKey(b.dataset.k); }; });
    c.querySelectorAll('.ds-pk').forEach(function (b) { b.onclick = function () { b.blur(); pickCave(+b.dataset.i); }; });
    var dc = $('#dropc'); if (dc) dc.onclick = function () { dropBuoy(); };
    c.querySelectorAll('.ds-pair label').forEach(function (l, i) { l.onclick = function () { if (live()) { R.pair.f = i ? 'y' : 'x'; paintTyped(); } }; });
    if (it.model) c.querySelectorAll('button:not(.ds-say)').forEach(function (b) { b.disabled = true; });
    document.documentElement.dataset.seaIn = it.input; $('#pad').hidden = !(isTouch() && (it.input === 'drive' || it.input === 'pick')); $('#drop').hidden = true;   /* the card's own Drop the buoy is the one button */
    paintTyped(); hud(); stage(R.dv.name + ': station ' + R.si, it.q);
    if (it.model) watchMe(it); else say(it.say || it.q);
  }
  function keypad(dot, comma) { return '<div class="ds-keypad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, dot ? '.' : '', 0, '\u232b'].map(function (k) { return k === '' ? '<span></span>' : '<button class="ds-k" data-k="' + k + '">' + k + '</button>'; }).join('') + '<button class="st-go ds-k ds-send" data-k="go">Go</button></div>'; }
  function closeCard() { var c = $('#card'); if (c) { c.hidden = true; c.innerHTML = ''; } }
  function live() { return R && R.cur && !R.cur.model && !R.cur.shown && !paused && !R.howOpen && !document.querySelector('.gk-miss') && (R.phase === 'ask' || R.phase === 'grid'); }
  function coach(t) { var c = $('#coach'); if (!c) return; c.hidden = !t; if (t) c.innerHTML = t; }

  /* ---------- typing ---------- */
  function typeKey(k) {
    if (!live()) return; var it = R.cur;
    if (k === 'go') return submitTyped();
    if (it.input === 'pair') { var f = R.pair.f; if (k === '\u232b') R.pair[f] = R.pair[f].slice(0, -1); else if (k === ',' || k === 'tab') R.pair.f = f === 'x' ? 'y' : 'x'; else if (/\d/.test(k) && R.pair[f].length < 2) { R.pair[f] += k; } snd('click', 0.25); return paintTyped(); }
    if (it.input !== 'num') return;
    if (k === '\u232b') R.typed = R.typed.slice(0, -1);
    else if (k === '.') { if (R.typed.indexOf('.') < 0 && it.kind !== 'steps') R.typed += (R.typed ? '' : '0') + '.'; }
    else if (/\d/.test(k) && R.typed.replace('.', '').length < 6) R.typed += k;
    snd('click', 0.25); paintTyped();
  }
  function paintTyped() {
    var it = R && R.cur; if (!it) return;
    var a = $('#ans'); if (a) a.textContent = R.typed || '?';
    var pv = $('#pv'); if (pv) { var t = R.typed, dot = t.indexOf('.'), w = dot < 0 ? t : t.slice(0, dot), f = dot < 0 ? '' : t.slice(dot + 1);
      pv.innerHTML = '<span class="ds-pvc"><small>ones</small><b>' + (esc(w) || '\u00a0') + '</b></span><span class="ds-pvd">' + (dot < 0 ? '\u00a0' : '.') + '</span>' +
        ['tenths', 'hundredths', 'thousandths'].map(function (n, i) { return '<span class="ds-pvc"><small>' + n + '</small><b>' + (f[i] || '\u00a0') + '</b></span>'; }).join(''); }
    var px = $('#px'), py = $('#py'); if (px) { px.textContent = R.pair.x || '?'; py.textContent = R.pair.y || '?'; px.classList.toggle('on', R.pair.f === 'x'); py.classList.toggle('on', R.pair.f === 'y'); }
  }
  function submitTyped() {
    var it = R.cur;
    if (it.input === 'pair') { if (R.pair.x === '' || R.pair.y === '') { R.pair.f = R.pair.x === '' ? 'x' : 'y'; paintTyped(); return; } return answer({ x: +R.pair.x, y: +R.pair.y }); }
    if (!R.typed || R.typed === '0.') return; answer(+R.typed);
  }

  /* ---------- Watch me ---------- */
  function watchMe(it) {
    var st = B.watch(it), i = 0;
    var show = function () { if (!R || R.cur !== it) return; coach('<b>Watch me. ' + (i + 1) + ' of ' + st.length + ':</b> ' + esc(st[i])); say(st[i]);
      if (i === st.length - 1) { if (it.input === 'num') { R.typed = it.kind === 'write' ? fmt(it.ans, it.p) : fmt(it.ans); paintTyped(); act(it, it.ans, true); }
        else if (it.input === 'pick') act(it, it.ans, true); else { gridGo(it.ans, function () { act(it, it.ans, true); }); } }
      i++; if (i < st.length) later(2.6, show); else later(3.2, function () { if (!R || R.cur !== it) return;
        coach('<b>That is how.</b> Now you do one with me. <button class="st-go" id="gotit">Got it</button>'); var g2 = $('#gotit'); if (g2) g2.onclick = function () { snd('click', 0.4); R.done(); }; }); };
    show();
  }

  /* ---------- answering ---------- */
  function answer(a) {
    if (!live()) return; var it = R.cur, j = B.judge(it, a);
    R.log.push({ dive: it.dive, kind: it.k, ok: !!j.ok, first: !it.tries && !it.coach && !it.practice && !it.helped, coach: !!it.coach, practice: !!it.practice, helped: !!it.helped, slip: j.slip || null, sec: +(R.t - R.tq).toFixed(1) });
    if (j.ok) { right(it); act(it, a, true); } else { act(it, a, false); wrong(it, j); }
  }
  function right(it) {
    var el = $('#card');
    if (it.coach) { S.note && S.note('Together, right!', el, 'right'); snd('sfx-right-3', 0.6); }
    else { S.right(el, { what: R.dv.id === 'wreck' ? 'the find' : 'the station' });
      if (!it.tries && !it.practice && !it.helped) { R.first++; R.streak++; if (R.streak % 3 === 0 && R.hints < 2) { R.hints++; banner('Sonar hint earned!', 'Press H on a hard station.'); snd('ping', 0.5); } } else R.streak = 0; }
    it.shown = true; snd('ok', 0.55); K.music.level(S.streak || 0);
    coach('<b>Yes!</b> ' + esc(B.shown(it)));
    later(it.kind === 'write' ? 3.4 : 2.6, function () { if (R && R.cur === it) R.done(); }); hud();
  }
  function wrong(it, j) {
    it.tries++; R.misses++; R.streak = 0; R.slips[j.slip] = (R.slips[j.slip] || 0) + 1;
    if (!it.coach) S.wrong($('#card')); else snd('game-sfx-soft-miss', 0.5);
    snd('bump', 0.45);
    var hh = K.miss({ line: j.why, host: $('.ds-run') || document.body, howTo: function (x) { howTo(it, x); }, onGo: function () { afterMiss(it); } });
    if (R.slips[j.slip] === 2 && hh) howTo(it, hh);
    hud();
  }
  function afterMiss(it) {
    if (!R || R.cur !== it) return;
    if (!it.coach && !it.practice && R.retry.length < 3 && !R.retry.some(function (x) { return x.k === it.k; })) R.retry.push(B.again(it));
    it.shown = true; R.phase = 'ask';
    if (it.input === 'drive') gridGo(it.ans, function () { act(it, it.ans, true); }); else act(it, it.ans, true);
    if (it.input === 'num') { R.typed = it.kind === 'write' ? fmt(it.ans, it.p) : fmt(it.ans); paintTyped(); }
    if (it.input === 'pair') { R.pair = { x: String(it.ans.x), y: String(it.ans.y), f: 'x' }; paintTyped(); }
    coach('<b>Like this:</b> ' + esc(B.shown(it)) + ' <button class="st-go" id="gotit">Go on</button>');
    var g2 = $('#gotit'); if (g2) g2.onclick = function () { snd('click', 0.4); R.done(); };
  }
  function howTo(it, h) {
    var steps = B.howTo(it), d = document.createElement('div'); d.className = 'ds-how';
    d.innerHTML = '<h2>How to do it</h2><ol>' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol><button class="st-go" id="howok">Got it</button>';
    var bar = document.querySelector('.gk-miss'); if (bar) bar.hidden = true;
    ui.appendChild(d); say(steps.join(' ')); R.howOpen = true;
    d.querySelector('#howok').onclick = function () { d.remove(); R.howOpen = false; if (h && h.close) h.close(false); };
  }
  function hint() {
    if (!R || !R.hints || !live() || R.cur.coach || R.cur.helped) return; var it = R.cur; R.hints--; it.helped = true; R.helped++; S.miss = true; snd('ping', 0.5);
    var st = B.howTo(it).slice(0, -1); coach('\ud83d\udce1 ' + esc(st.slice(0, 2).join(' ')) + ' <small>(This station now counts as helped.)</small>'); hud();
  }

  /* ---------- what the answer does in the world ---------- */
  function act(it, a, ok) {
    if (it.kind === 'write') { shaft.target = shaft.top + Math.max(-0.05, Math.min(1.05, a - it.w)) * SC; if (!ok) { shaft.his = a; shaft.hisY = shaft.target; } shaft.ok = ok; R.depth = a; if (ok) { shaft.open = true; addFind('a pearl bed'); } hud(); return; }
    if (it.input === 'pick') { mouths.chosen = a; mouths.ok = ok; if (ok) { mouths.open = a; addFind('a pearl bed'); } return; }
    if (it.kind === 'add' || it.kind === 'sub') { var t = $('#tank'); if (!t) return; var max = Math.ceil(Math.max(+a, it.ans) + 1);
      t.hidden = false; t.innerHTML = '<div class="ds-tk"><i style="height:' + (100 * Math.min(1, +a / max)).toFixed(1) + '%"></i><b style="bottom:' + (100 * it.ans / max).toFixed(1) + '%"></b></div><p>' + (ok ? 'Filled to ' + fmt(+a) + '. Just right.' : 'You filled ' + fmt(+a) + '. ' + (+a < it.ans ? 'Too little!' : 'Too much!')) + '</p>';
      if (ok) { snd('bubble', 0.5); addFind('a pearl shell'); } return; }
    if (R.dv.id === 'wreck') { if (it.input === 'drive') sonar.buoys.push({ x: a.x, y: a.y, ok: ok }); if (ok && it.kind === 'steps') { addFind('a cable reel'); snd('bubble', 0.5); } else if (ok) { sonar.found = it.ans; rov = { t: 0, x: it.ans.x, y: it.ans.y }; addFind(it.thing || 'a treasure chest'); snd('splash', 0.5); } }
  }
  function addFind(f) { if (!R.cur || R.cur.model) return; R.finds.push(f); var all = store.get('finds', []) || []; all.push(f); store.set('finds', all.slice(-60)); }

  /* ---------- the trench caves: steering in ---------- */
  function pickCave(i) { if (!live() || R.cur.input !== 'pick') return; snd('click', 0.4); answer(i); }

  /* ---------- the wreck field: the sonar grid ---------- */
  function setupSonar(it) {
    R.phase = 'grid'; sonar = { at: { x: 0, y: 0 }, draw: { x: 0, y: 0 }, path: [{ x: 0, y: 0 }], buoys: [], found: null, it: it }; rov = null;
    ask(it);
  }
  function gridMove(d) {
    if (!live() || R.cur.input !== 'drive') return;
    var a = sonar.at, n = { x: a.x + (d === 'right') - (d === 'left'), y: a.y + (d === 'up') - (d === 'down') };
    if (n.x < 0 || n.x > 10 || n.y < 0 || n.y > 10) { snd('bump', 0.3); return; }
    sonar.at = n; sonar.path.push({ x: n.x, y: n.y }); snd('click', 0.2);
  }
  function gridGo(p, then) { sonar.at = { x: p.x, y: 0 }; sonar.path.push({ x: p.x, y: 0 }); later(0.6, function () { sonar.at = { x: p.x, y: p.y }; sonar.path.push({ x: p.x, y: p.y }); later(0.7, then || function () {}); }); }
  function dropBuoy() { if (!live() || !R.cur || R.cur.input !== 'drive') return; snd('splash', 0.4); answer({ x: sonar.at.x, y: sonar.at.y }); }
  function gridTap(px, py) {
    if (!live() || !sonar || R.cur.input !== 'drive') return; var L = sonarLayout(), gx = Math.round((px - L.x0) / L.c), gy = Math.round((L.y0 - py) / L.c);
    if (gx < 0 || gx > 10 || gy < 0 || gy > 10) return; sonar.at = { x: gx, y: gy }; sonar.path.push({ x: gx, y: gy }); snd('click', 0.25);
  }
  cv.addEventListener('pointerdown', function (e) { if (R && R.phase === 'grid') gridTap(e.clientX, e.clientY);
    if (R && R.phase === 'ask' && R.cur && R.cur.input === 'pick' && mouths) { var i = mouthAt(e.clientX + cam.x, e.clientY + cam.y); if (i >= 0) pickCave(i); } });

  /* ================= the world's step ================= */
  function step(dt) {
    if (paused) return; gt += dt; if (R) R.t += dt;
    for (var i = 0; i < timers.length; i++) if (timers[i].t <= gt) { var f = timers[i].fn; timers.splice(i, 1); i--; f(); }
    var ix = (keys.ArrowRight || keys.KeyD || pad.right ? 1 : 0) - (keys.ArrowLeft || keys.KeyA || pad.left ? 1 : 0), iy = (keys.ArrowDown || keys.KeyS || pad.down ? 1 : 0) - (keys.ArrowUp || keys.KeyW || pad.up ? 1 : 0);
    if (R && R.dv && R.dv.id !== 'wreck') {
      var canSteer = R.phase === 'swim' || (R.phase === 'ask' && R.cur && R.cur.input === 'pick' && live());
      if (R.phase === 'swim') { R.idle = (ix || iy) ? 0 : R.idle + dt;
        if (R.idle > 2.5) { ix = 0.6; iy = Math.max(-1, Math.min(1, (tun.c(sub.x + 80) - sub.y) / 60)); }   /* autopilot after a short rest, so he is never stuck */
        else iy += (tun.c(sub.x + 60) - sub.y) / 400; }
      if (R.phase === 'ask' && R.cur && R.cur.input === 'pick' && mouths && canSteer) { iy = iy || 0; }
      if (!canSteer) { ix = 0; iy = 0; }
      sub.vx += ix * 260 * dt; sub.vy += iy * 220 * dt; sub.vx *= Math.pow(0.35, dt); sub.vy *= Math.pow(0.3, dt);
      var sp = 260; sub.vx = Math.max(-sp, Math.min(sp, sub.vx)); sub.vy = Math.max(-sp, Math.min(sp, sub.vy));
      if (ix) sub.face = ix > 0 ? 1 : -1;
      var nx = sub.x + sub.vx * dt, ny = sub.y + sub.vy * dt;
      if (shaft && R.phase !== 'swim') { /* in the shaft the depth is set by his answer */
        var tgt = shaft.target != null ? shaft.target : shaft.top - 20; nx = sub.x + (shaft.x - sub.x) * Math.min(1, dt * 2); ny = sub.y + (tgt - sub.y) * Math.min(1, dt * 2.6); sub.vx = 0; sub.vy = 0;
        R.depth = shaft.w + (sub.y - shaft.top) / SC; if (Math.random() < 0.05) hud(); }
      else if (mouths && R.phase === 'ask') { /* steering into a cave mouth chooses it */
        nx = Math.max(R.stX - 200, Math.min(mouths.x0 + 600, nx));
        var floorY = tun.c(mouths.x0 + 300) + tun.h(mouths.x0 + 300) - 30; if (ny > floorY && mouths.chosen == null) { var m = mouthAt(nx, ny + 40); if (m >= 0) { ny = floorY; pickCave(m); } else { ny = floorY; sub.vy = -60; } }
        if (mouths.chosen != null) { var mx = mouths.x0 + mouths.chosen * 210 + 65; nx = sub.x + (mx - sub.x) * Math.min(1, dt * 2); ny = sub.y + (floorY + 150 - sub.y) * Math.min(1, dt * 1.2); }
        else if (ny < tun.c(nx) - tun.h(nx) + 34) { ny = tun.c(nx) - tun.h(nx) + 34; sub.vy = 30; } }
      else if (R.rise) { nx = sub.x + 40 * dt; ny = sub.y + (tun.c(nx) - sub.y) * Math.min(1, dt * 1.8); sub.vx = sub.vy = 0; if (Math.abs(ny - tun.c(nx)) < 40) R.rise = false; }
      else if (!inside(nx, ny)) { var c = tun.c(nx); ny = c + Math.sign(ny - c) * (tun.h(nx) - 35); sub.vy *= -0.4; sub.vx *= 0.6; if (sub.bump <= 0) { sub.bump = 0.5; R.bumps++; snd('bump', 0.3); spark(nx, ny, 8); } }
      sub.x = nx; sub.y = ny; sub.bump -= dt; sub.prop += (Math.abs(sub.vx) + 40) * dt * 0.1;
      if (R.phase === 'swim' && sub.x >= R.stX) arrive();
      if (R.phase === 'swim' && sub.x < R.stX - GAP - 200) sub.x = R.stX - GAP - 200;
      fx.pearls.forEach(function (p) { if (!p.got && Math.abs(p.x - sub.x) < 36 && Math.abs(p.y - sub.y) < 36) { p.got = true; R.pearls++; snd('pearl', 0.35); spark(p.x, p.y, 10, '#fff6d8'); hud(); } });
      if (Math.random() < dt * (4 + Math.abs(sub.vx) / 40)) fx.bub.push({ x: sub.x - sub.face * 46, y: sub.y + 4, vy: -30 - Math.random() * 30, r: 2 + Math.random() * 3, t: 0 });
    }
    if (R && R.phase === 'grid' && sonar) { var dd = sonar.draw, at = sonar.at; dd.x += (at.x - dd.x) * Math.min(1, dt * 8); dd.y += (at.y - dd.y) * Math.min(1, dt * 8); if (rov) rov.t += dt; }
    fx.bub.forEach(function (b) { b.y += b.vy * dt; b.x += Math.sin((b.t += dt) * 6) * 8 * dt; }); fx.bub = fx.bub.filter(function (b) { return b.t < 2.2; }).slice(-80);
    fx.spark.forEach(function (s) { s.x += s.vx * dt; s.y += s.vy * dt; s.t += dt; }); fx.spark = fx.spark.filter(function (s) { return s.t < 0.7; });
    fx.fish.forEach(function (f) { var dx = f.x - sub.x, dy = f.y - sub.y, d2 = dx * dx + dy * dy; if (d2 < 22000) { f.vx += dx / Math.sqrt(d2 + 1) * 300 * dt; f.vy += dy / Math.sqrt(d2 + 1) * 300 * dt; }
      f.vx += (-35 - f.vx) * dt * 0.8; f.vy += ((tun.c(f.x) - f.y) * 0.4 - f.vy) * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.ph += dt * 9;
      if (f.x < sub.x - 1400) { f.x = sub.x + 900 + Math.random() * 500; f.y = tun.c(f.x) + (Math.random() - 0.5) * 120; } });
    var tx = mouths && R && R.phase === 'ask' && !mouths.chosen && mouths.chosen !== 0 ? mouths.x0 + 290 - (W > 760 ? (W - 400) / 2 : W / 2) : sub.x - W * (W > 760 ? 0.36 : 0.5), ty = sub.y - H * (W > 760 ? 0.5 : 0.38);
    cam.x += (tx - cam.x) * Math.min(1, dt * 3); cam.y += (ty - cam.y) * Math.min(1, dt * 3);
  }
  function spark(x, y, n, col) { for (var i = 0; i < n; i++) fx.spark.push({ x: x, y: y, vx: (Math.random() - 0.5) * 220, vy: (Math.random() - 0.5) * 220, t: 0, c: col || '#d7c49a' }); }
  function mouthAt(x, y) { if (!mouths) return -1; for (var i = 0; i < 3; i++) { var mx = mouths.x0 + i * 210; if (x > mx && x < mx + 130) return i; } return -1; }

  /* ================= drawing ================= */
  function draw() {
    var t = gt; g.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (R && R.phase === 'grid' && sonar) return drawSonar(t);
    var depth = Math.max(0, Math.min(1, (cam.y + H / 2 - 200) / 1600)) * 0.5 + (R && R.dv ? R.di * 0.15 : 0);
    var sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, shade('#1d6f8f', -depth * 0.6)); sky.addColorStop(1, shade('#06243a', -depth * 0.5)); g.fillStyle = sky; g.fillRect(0, 0, W, H);
    /* light rays from far above, swaying */
    if (!lowQ) { g.save(); g.globalCompositeOperation = 'lighter'; for (var r = 0; r < 5; r++) { var rx = ((r * 420 - cam.x * 0.15) % (W + 600) + W + 600) % (W + 600) - 300, sw = Math.sin(t * 0.4 + r) * 60;
      var lg = g.createLinearGradient(0, 0, 0, H); lg.addColorStop(0, 'rgba(160,230,255,' + (0.09 * (1 - depth)).toFixed(3) + ')'); lg.addColorStop(1, 'rgba(160,230,255,0)'); g.fillStyle = lg;
      g.beginPath(); g.moveTo(rx, 0); g.lineTo(rx + 70, 0); g.lineTo(rx + 200 + sw, H); g.lineTo(rx + 60 + sw, H); g.fill(); } g.restore(); }
    /* far rocks (parallax 0.3) and mid rocks (0.6) */
    ridge(0.25, 'rgba(10,40,60,.55)', 300, 90, 0); ridge(0.5, 'rgba(8,30,46,.75)', 380, 120, 3);
    /* marine snow */
    g.fillStyle = 'rgba(220,240,255,.35)'; fx.snow.forEach(function (p) { var sx = ((p.x - cam.x * p.z) % 2000 + 2000) % 2000 * W / 2000 * 1.4, sy = ((p.y + t * 12 * p.z - cam.y * p.z) % 1400 + 1400) % 1400 * H / 1400; g.fillRect(sx, sy, 1.6 * p.z + 0.4, 1.6 * p.z + 0.4); });
    g.save(); g.translate(-cam.x, -cam.y);
    var x0 = cam.x - 40, x1 = cam.x + W + 40;
    /* the cave: rock above and below the tunnel */
    var rock = g.createLinearGradient(0, cam.y, 0, cam.y + H); rock.addColorStop(0, '#2b2a33'); rock.addColorStop(1, '#16151c');
    g.fillStyle = rock; g.beginPath(); g.moveTo(x0, cam.y - 50); for (var x = x0; x <= x1; x += 16) g.lineTo(x, tun.c(x) - tun.h(x) + 6 * Math.sin(x / 37)); g.lineTo(x1, cam.y - 50); g.fill();
    g.beginPath(); g.moveTo(x0, cam.y + H + 2400); for (x = x0; x <= x1; x += 16) { var fy = tun.c(x) + tun.h(x) + 5 * Math.sin(x / 29); if (shaft && x > shaft.x - 90 && x < shaft.x + 90) fy = Math.max(fy, cam.y + H + 2400); if (mouths && mouthAt(x, 0) >= 0) fy += 400; g.lineTo(x, fy); } g.lineTo(x1, cam.y + H + 2400); g.fill();
    /* the rock edge: sand on the floor, kelp swaying */
    g.strokeStyle = '#7d6f55'; g.lineWidth = 4; g.beginPath(); for (x = x0; x <= x1; x += 16) { fy = tun.c(x) + tun.h(x) + 5 * Math.sin(x / 29); if ((shaft && x > shaft.x - 90 && x < shaft.x + 90) || (mouths && mouthAt(x, 0) >= 0)) { g.stroke(); g.beginPath(); continue; } x === x0 ? g.moveTo(x, fy) : g.lineTo(x, fy); } g.stroke();
    for (x = Math.floor(x0 / 90) * 90; x < x1; x += 90) { if ((shaft && Math.abs(x - shaft.x) < 120) || (mouths && mouthAt(x, 0) >= 0)) continue; var by = tun.c(x) + tun.h(x), hh = 50 + 40 * Math.abs(Math.sin(x * 7.3));
      g.strokeStyle = x % 180 ? '#2f6b3c' : '#3f7f3a'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, by); g.quadraticCurveTo(x + Math.sin(t * 1.2 + x) * 18, by - hh * 0.6, x + Math.sin(t * 1.4 + x * 0.5) * 24, by - hh); g.stroke(); }
    /* the trench shaft, its depth marks, and the cave mouth (hidden in the dark until the sub's light reaches it) */
    if (shaft) drawShaft(t);
    if (mouths) drawMouths(t);
    /* pearls */
    fx.pearls.forEach(function (p) { if (p.got || p.x < x0 || p.x > x1) return; var s = 1 + Math.sin(t * 3 + p.ph) * 0.15; g.fillStyle = '#f5ecd6'; g.beginPath(); g.arc(p.x, p.y, 7 * s, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(p.x - 2, p.y - 2, 2.5, 0, 7); g.fill(); });
    /* fish */
    fx.fish.forEach(function (f) { if (f.x < x0 || f.x > x1) return; var d = f.vx < 0 ? -1 : 1; g.fillStyle = 'hsl(' + f.hue + ',70%,55%)'; g.beginPath(); g.ellipse(f.x, f.y, 11, 5, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(f.x - d * 9, f.y); g.lineTo(f.x - d * 18, f.y - 6 + Math.sin(f.ph) * 2); g.lineTo(f.x - d * 18, f.y + 6 + Math.sin(f.ph) * 2); g.fill(); });
    drawSub(t);
    fx.bub.forEach(function (b) { g.strokeStyle = 'rgba(220,245,255,' + (0.7 - b.t * 0.3).toFixed(2) + ')'; g.lineWidth = 1.2; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.stroke(); });
    fx.spark.forEach(function (s) { g.fillStyle = s.c; g.globalAlpha = 1 - s.t / 0.7; g.fillRect(s.x, s.y, 3, 3); }); g.globalAlpha = 1;
    g.restore();
    /* the dark: deeper is darker; the sub's headlight cuts through */
    var dark = Math.min(0.78, 0.25 + depth * 0.9 + (shaft && R.phase !== 'swim' ? 0.2 : 0));
    var sx = sub.x - cam.x, sy = sub.y - cam.y, rg = g.createRadialGradient(sx + sub.face * 120, sy + 10, 40, sx + sub.face * 120, sy + 10, 330);
    rg.addColorStop(0, 'rgba(2,10,20,0)'); rg.addColorStop(1, 'rgba(2,10,20,' + dark.toFixed(2) + ')'); g.fillStyle = rg; g.fillRect(0, 0, W, H);
  }
  function shade(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, gg = (n >> 8) & 255, b = n & 255, f = 1 + k; return 'rgb(' + Math.round(r * f) + ',' + Math.round(gg * f) + ',' + Math.round(b * f) + ')'; }
  function ridge(par, col, base, amp, seed) { g.fillStyle = col; g.beginPath(); g.moveTo(0, H); for (var x = 0; x <= W + 20; x += 20) { var wx = x + cam.x * par; g.lineTo(x, H - base + amp * Math.sin(wx / 210 + seed) + amp * 0.5 * Math.sin(wx / 77 + seed * 2) - (cam.y - 200) * par * 0.2); } g.lineTo(W, H); g.fill(); }
  function drawShaft(t) {
    var s = shaft, x = s.x; g.fillStyle = 'rgba(4,18,30,.85)'; g.fillRect(x - 90, s.top - 40, 180, SC * 1.1 + 80);
    g.strokeStyle = '#3a3a44'; g.lineWidth = 10; g.beginPath(); g.moveTo(x - 90, s.top - 40); g.lineTo(x - 90, s.top + SC * 1.1); g.moveTo(x + 90, s.top - 40); g.lineTo(x + 90, s.top + SC * 1.1); g.stroke();
    /* the depth ruler on the left wall: every 0.1 km labelled, every 0.01 km a tick, thousandths as tiny ticks near the sub */
    g.font = '700 15px Andika, system-ui, sans-serif'; g.textAlign = 'right';
    for (var k = 0; k <= 100; k++) { var y = s.top + k * SC / 100, big = k % 10 === 0; g.strokeStyle = big ? 'rgba(255,230,150,.9)' : 'rgba(200,220,240,.5)'; g.lineWidth = big ? 3 : 1.5;
      g.beginPath(); g.moveTo(x - 88, y); g.lineTo(x - (big ? 60 : 74), y); g.stroke(); if (big) { g.fillStyle = '#ffe69a'; g.fillText(fmt(s.w + k / 100, 1), x - 96, y + 5); } }
    var near = sub.y; for (var m = -20; m <= 20; m++) { var yy = Math.round((near - s.top) / (SC / 1000)) * (SC / 1000) + s.top + m * SC / 1000; g.strokeStyle = 'rgba(200,220,240,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x - 88, yy); g.lineTo(x - 82, yy); g.stroke(); }
    /* the cave mouth at the true depth, on the right wall: drawn only once the answer is in (open) or shown */
    if (s.open || (R.cur && R.cur.shown)) { var my = s.mouth, gl = 0.5 + 0.5 * Math.sin(t * 3);
      g.fillStyle = '#050b12'; g.beginPath(); g.ellipse(x + 92, my, 30, 44, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(120,230,255,' + (0.4 + gl * 0.5).toFixed(2) + ')'; g.lineWidth = 4; g.stroke();
      for (var p = 0; p < 4; p++) { g.fillStyle = '#f5ecd6'; g.beginPath(); g.arc(x + 100 + p * 7, my + 30 - (p % 2) * 5, 4, 0, 7); g.fill(); } }
    if (s.his != null) { g.fillStyle = 'rgba(255,120,90,.95)'; g.textAlign = 'left'; g.fillText('your depth ' + fmt(s.his) + ' km: ' + (s.his - s.w > 1 ? 'below the gauge' : s.his < s.w ? 'above the gauge' : 'bare rock'), x + 100, s.hisY + 5); g.fillRect(x + 60, s.hisY - 1, 34, 3); }
  }
  function drawMouths(t) {
    var m = mouths, fy = tun.c(m.x0 + 300) + tun.h(m.x0 + 300); g.font = '800 18px Andika, system-ui, sans-serif'; g.textAlign = 'center';
    for (var i = 0; i < 3; i++) { var x = m.x0 + i * 210, ch = m.chosen === i;
      var grd = g.createLinearGradient(0, fy, 0, fy + 380); grd.addColorStop(0, '#0a1622'); grd.addColorStop(1, '#03070c'); g.fillStyle = grd; g.fillRect(x, fy - 4, 130, 380);
      g.strokeStyle = ch ? (m.ok ? '#7fe3a0' : '#ff8a6a') : 'rgba(150,210,255,.5)'; g.lineWidth = 4; g.strokeRect(x, fy - 4, 130, 380);
      /* the floor plate: a buoy on a chain over each cave */
      g.fillStyle = 'rgba(10,25,40,.85)'; g.fillRect(x + 2, fy - 70, 126, 42); g.strokeStyle = '#ffd35a'; g.lineWidth = 2; g.strokeRect(x + 2, fy - 70, 126, 42);
      g.fillStyle = '#ffe9a8'; g.fillText((i + 1) + '  ' + fmt(m.list[i]) + ' km', x + 65, fy - 43);
      if (m.open === i) { var gl = 0.5 + 0.5 * Math.sin(t * 4); for (var p = 0; p < 7; p++) { g.fillStyle = 'rgba(255,248,225,' + (0.6 + gl * 0.4).toFixed(2) + ')'; g.beginPath(); g.arc(x + 20 + p * 15, fy + 330 - (p % 2) * 8, 6, 0, 7); g.fill(); } } }
  }
  function drawSub(t) {
    var x = sub.x, y = sub.y + Math.sin(t * 1.8) * 2, f = sub.face, sh = sub.bump > 0 ? Math.sin(t * 60) * 3 : 0;
    g.save(); g.translate(x + sh, y); g.scale(f, 1); g.rotate(Math.max(-0.25, Math.min(0.25, sub.vy / 700)));
    /* the headlight beam */
    var bg = g.createLinearGradient(40, 0, 320, 0); bg.addColorStop(0, 'rgba(255,245,200,.45)'); bg.addColorStop(1, 'rgba(255,245,200,0)'); g.fillStyle = bg; g.beginPath(); g.moveTo(44, -6); g.lineTo(330, -90); g.lineTo(330, 90); g.lineTo(44, 10); g.fill();
    g.fillStyle = '#f2b51d'; g.beginPath(); g.ellipse(0, 0, 54, 24, 0, 0, 7); g.fill(); g.strokeStyle = '#7a5306'; g.lineWidth = 2.5; g.stroke();
    g.fillStyle = '#e0a312'; g.fillRect(-14, -36, 30, 16); g.strokeRect(-14, -36, 30, 16); g.fillStyle = '#555'; g.fillRect(2, -50, 4, 16);
    [[-20, 0], [4, 0], [28, 0]].forEach(function (p) { g.fillStyle = '#123a52'; g.beginPath(); g.arc(p[0], p[1] - 2, 8, 0, 7); g.fill(); g.strokeStyle = '#c9cfd6'; g.lineWidth = 2.5; g.stroke(); g.fillStyle = 'rgba(180,230,255,.6)'; g.beginPath(); g.arc(p[0] - 2, p[1] - 5, 2.5, 0, 7); g.fill(); });
    g.fillStyle = '#ffeaa0'; g.beginPath(); g.arc(50, -2, 5, 0, 7); g.fill();
    g.save(); g.translate(-56, 0); g.fillStyle = '#6b6f76'; var pr = Math.sin(sub.prop) * 14; g.fillRect(-4, -pr, 6, pr * 2 || 1); g.fillRect(-10, -3, 10, 6); g.restore();
    g.restore();
  }
  /* the sonar view of the wreck field: the sea floor from above with a 10 x 10 grid */
  function sonarLayout() { var side = W > 760, drive = R && R.cur && R.cur.input === 'drive', top = side ? 150 : 128, cw = side ? W - 420 : W,
      ch = side ? H - top - 50 : (drive ? H * 0.7 - 130 : H * 0.48) - top - 26, c = Math.floor(Math.min(cw - 70, ch) / 10);
    return { c: c, x0: side ? Math.max(50, (cw - c * 10) / 2 + 20) : (W - c * 10) / 2 + 12, y0: top + c * 10 }; }
  function drawSonar(t) {
    var L = sonarLayout(), c = L.c, x0 = L.x0, y0 = L.y0, s = sonar;
    var bg = g.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, Math.max(W, H)); bg.addColorStop(0, '#3a5b5c'); bg.addColorStop(1, '#0e2328'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    /* sand ripples and rocks of the floor, drifting light caustics */
    g.strokeStyle = 'rgba(230,220,180,.08)'; g.lineWidth = 3; for (var r = 0; r < 26; r++) { g.beginPath(); for (var x = 0; x <= W; x += 30) g.lineTo(x, r * 34 + 10 * Math.sin(x / 90 + r)); g.stroke(); }
    if (!lowQ) { g.save(); g.globalCompositeOperation = 'lighter'; for (var k = 0; k < 8; k++) { var cx = (k * 233 + t * 18) % (W + 200) - 100, cy = (k * 151 + Math.sin(t * 0.5 + k) * 40) % H; g.fillStyle = 'rgba(160,240,230,.05)'; g.beginPath(); g.ellipse(cx, cy, 120, 50, k, 0, 7); g.fill(); } g.restore(); }
    /* the grid, numbers on the bottom (across) and the left (up) */
    g.strokeStyle = 'rgba(120,255,190,.45)'; g.lineWidth = 1.5; g.font = '800 ' + Math.max(13, Math.round(c * 0.36)) + 'px Andika, system-ui, sans-serif';
    for (var i = 0; i <= 10; i++) { g.beginPath(); g.moveTo(x0 + i * c, y0); g.lineTo(x0 + i * c, y0 - 10 * c); g.stroke(); g.beginPath(); g.moveTo(x0, y0 - i * c); g.lineTo(x0 + 10 * c, y0 - i * c); g.stroke();
      g.fillStyle = '#c8ffe0'; g.textAlign = 'center'; g.fillText(i, x0 + i * c, y0 + c * 0.55); g.textAlign = 'right'; g.fillText(i, x0 - c * 0.25, y0 - i * c + 5); }
    g.strokeStyle = 'rgba(160,255,210,.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, y0 - 10 * c); g.lineTo(x0, y0); g.lineTo(x0 + 10 * c, y0); g.stroke();
    /* the sonar sweep */
    var ang = (t * 1.2) % (Math.PI * 2), R0 = c * 10; g.save(); g.beginPath(); g.rect(x0, y0 - R0, R0, R0); g.clip(); var sw = g.createRadialGradient(x0, y0, 0, x0, y0, R0 * 1.42); sw.addColorStop(0, 'rgba(120,255,190,.18)'); sw.addColorStop(1, 'rgba(120,255,190,0)');
    g.fillStyle = sw; g.beginPath(); g.moveTo(x0, y0); g.arc(x0, y0, R0 * 1.42, -ang * 0.25 - 0.3, -ang * 0.25); g.fill(); g.restore();
    var P = function (p) { return { x: x0 + p.x * c, y: y0 - p.y * c }; }, it = s.it;
    /* what the sonar shows: the thing to name, the cable, the lit corners */
    if (it.kind === 'name' || (s.found && it.input !== 'num')) { var q = P(it.kind === 'name' ? it.ans : s.found); glow(q.x, q.y, c, t); thing(q.x, q.y, c * 0.42, it.thing); }
    if (it.kind === 'steps') { var a = P(it.A), b = P(it.B); g.strokeStyle = '#ffcf5a'; g.lineWidth = 4; g.setLineDash([8, 6]); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); g.setLineDash([]);
      [[a, 'A'], [b, 'B']].forEach(function (z) { g.fillStyle = '#ffcf5a'; g.beginPath(); g.arc(z[0].x, z[0].y, c * 0.2, 0, 7); g.fill(); g.fillStyle = '#1a1a1a'; g.textAlign = 'center'; g.fillText(z[1], z[0].x, z[0].y + 5); }); }
    if (it.kind === 'corner') { it.given.forEach(function (p) { var z = P(p); glow(z.x, z.y, c * 0.7, t); g.fillStyle = '#ffcf5a'; g.beginPath(); g.arc(z.x, z.y, c * 0.18, 0, 7); g.fill(); });
      g.strokeStyle = 'rgba(255,207,90,.5)'; g.lineWidth = 2; g.setLineDash([5, 6]); g.beginPath(); var gv = it.given.map(P); g.moveTo(gv[0].x, gv[0].y); gv.forEach(function (z) { g.lineTo(z.x, z.y); }); g.stroke(); g.setLineDash([]); }
    /* his path: across, then up */
    if (it.input === 'drive') { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.beginPath(); s.path.slice(-30).forEach(function (p, i) { var z = P(p); i ? g.lineTo(z.x, z.y) : g.moveTo(z.x, z.y); }); g.stroke(); }
    s.buoys.forEach(function (bu) { var z = P(bu); g.fillStyle = bu.ok ? '#7fe3a0' : '#ff7a5a'; g.beginPath(); g.arc(z.x, z.y - c * 0.1, c * 0.16, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); });
    /* the sub from above, and the robot going down for the find */
    if (it.input === 'drive') { var sp = P(s.draw); g.save(); g.translate(sp.x, sp.y); g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(6, 8, c * 0.5, c * 0.22, 0, 0, 7); g.fill(); g.fillStyle = '#f2b51d'; g.beginPath(); g.ellipse(0, 0, c * 0.5, c * 0.22, 0, 0, 7); g.fill(); g.strokeStyle = '#7a5306'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#e0a312'; g.fillRect(-c * 0.12, -c * 0.1, c * 0.24, c * 0.2); g.restore();
      g.fillStyle = '#fff'; g.font = '800 16px Andika, system-ui, sans-serif'; g.textAlign = 'left'; g.fillText('(' + s.at.x + ', ' + s.at.y + ')', sp.x + c * 0.55, sp.y - c * 0.3); }
    if (rov) { var rz = P(rov), up = Math.min(1, rov.t / 1.5); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(rz.x, rz.y - c * 3); g.lineTo(rz.x, rz.y - c * 3 * (1 - up) - 4); g.stroke(); g.fillStyle = '#d24a3a'; g.fillRect(rz.x - 8, rz.y - c * 3 * (1 - up) - 12, 16, 12); }
  }
  function glow(x, y, r, t) { var gl = g.createRadialGradient(x, y, 2, x, y, r); gl.addColorStop(0, 'rgba(255,230,140,' + (0.45 + 0.2 * Math.sin(t * 4)).toFixed(2) + ')'); gl.addColorStop(1, 'rgba(255,230,140,0)'); g.fillStyle = gl; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  function thing(x, y, r, name) { g.save(); g.translate(x, y); g.fillStyle = '#8b5a2b'; g.strokeStyle = '#ffd35a'; g.lineWidth = 2;
    if (/anchor/.test(name)) { g.strokeStyle = '#9aa4ad'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -r); g.lineTo(0, r); g.moveTo(-r, r * 0.4); g.quadraticCurveTo(0, r * 1.4, r, r * 0.4); g.stroke(); g.beginPath(); g.arc(0, -r, 5, 0, 7); g.stroke(); }
    else if (/bell|lantern|helmet/.test(name)) { g.fillStyle = '#c9a033'; g.beginPath(); g.moveTo(-r * 0.7, r * 0.6); g.quadraticCurveTo(-r * 0.6, -r, 0, -r); g.quadraticCurveTo(r * 0.6, -r, r * 0.7, r * 0.6); g.closePath(); g.fill(); g.stroke(); }
    else if (/wheel|compass/.test(name)) { g.strokeStyle = '#c9a033'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, r * 0.8, 0, 7); g.stroke(); for (var a = 0; a < 8; a++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a * 0.785) * r, Math.sin(a * 0.785) * r); g.stroke(); } }
    else if (/pearl/.test(name)) { g.fillStyle = '#d9cbb0'; g.beginPath(); g.ellipse(0, 0, r, r * 0.6, 0, 0, 7); g.fill(); g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(0, -2, r * 0.3, 0, 7); g.fill(); }
    else { g.fillRect(-r, -r * 0.6, r * 2, r * 1.2); g.strokeRect(-r, -r * 0.6, r * 2, r * 1.2); g.beginPath(); g.moveTo(-r, -r * 0.1); g.lineTo(r, -r * 0.1); g.stroke(); }
    g.restore(); }

  /* ================= the end ================= */
  function finish() {
    R.cur = null; R.phase = 'done'; K.music.play(null);
    var pct = R.first / R.total, st = pct >= 0.85 ? 3 : pct >= 0.6 ? 2 : 1, best = store.get('best', {}) || {};
    if (st > (best[R.which] || 0)) { best[R.which] = st; store.set('best', best); }
    window.__seaEnd = { stars: st, first: R.first, total: R.total, misses: R.misses, helped: R.helped, finds: R.finds.slice(), pearls: R.pearls, log: R.log.slice(), slips: Object.assign({}, R.slips), sec: Math.round(R.t) };
    snd('big', 0.6); closeCard(); $('#pad').hidden = true;
    K.payoff({ bg: PIC.reef, alt: 'A coral reef with many fish', line: R.which === 'all' ? 'Expedition done! ' + R.finds.length + ' finds came up.' : R.dv.name + ' done! ' + R.finds.length + ' finds.', stars: st, go: 'Next', onDone: function () { endCard(st); } });
  }
  function endCard(st) {
    var lesson = Q.get('from') === 'lesson';
    ui.innerHTML = '<div class="ds-title"><div class="ds-tcard"><h1>' + (st === 3 ? 'All 3 stars!' : 'Back on the surface!') + '</h1>' + S.finish(st) +
      '<p class="ds-tline">' + R.first + ' of ' + R.total + ' stations right the first time' + (R.helped ? ' \u00b7 ' + R.helped + ' with a sonar hint' : '') + ' \u00b7 ' + R.pearls + ' pearls</p>' +
      '<p class="ds-shelf">' + R.finds.map(function (f) { return '<i title="' + esc(f) + '">' + icon(f) + '</i>'; }).join('') + '</p>' +
      (lesson ? '<button class="st-go" id="back">Back to the lesson</button><button class="ds-plain" id="again">Dive again</button>' : '<button class="st-go" id="again">Dive again</button><button class="ds-plain" id="home">The expedition board</button>') + '</div></div>';
    $('#again').onclick = function () { begin(R.which); };
    if ($('#home')) $('#home').onclick = title;
    if ($('#back')) $('#back').onclick = function () { K.hush(); window.parent.postMessage('half-done', location.origin); };
  }

  /* ================= pause and keys ================= */
  function pause(on) {
    if (!R || R.phase === 'done' || on === paused) return; paused = on; var p = $('#pause'); if (p) p.remove(); keys = {}; pad = {};
    if (on) { p = document.createElement('div'); p.id = 'pause'; p.className = 'ds-pausebox';
      p.innerHTML = '<div class="ds-tcard"><h1>Paused</h1><p class="ds-tline">The sub waits for you.</p><button class="st-go" id="resume">Keep diving</button>' +
        '<label class="ds-calm"><input type="checkbox" id="calm"' + (K.still() ? ' checked' : '') + '> Calm (less shaking and sparkles)</label><button class="ds-plain" id="quit">The expedition board</button></div>';
      ui.appendChild(p); $('#resume').onclick = function () { pause(false); }; $('#quit').onclick = function () { paused = false; title(); }; $('#calm').onchange = function (e) { K.still(e.target.checked); };
      try { speechSynthesis.cancel(); } catch (e) {} }
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(true); });
  addEventListener('keydown', function (e) {
    if (e.code === 'KeyP' || e.code === 'Escape') { if (R && R.cur && !R.howOpen) { pause(!paused); e.preventDefault(); } return; }
    if (paused || !R) return; var it = R.cur;
    if (/^Arrow|^Key[WASD]$/.test(e.code)) { keys[e.code] = true; if (R.phase === 'grid' && !e.repeat) gridMove({ ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' }[e.code]); e.preventDefault(); return; }
    if (!it || !live()) return;
    if (e.code === 'KeyH') return hint();
    if (it.input === 'pick') { var d = /^(Digit|Numpad)([123])$/.exec(e.code); if (d) { pickCave(+d[2] - 1); e.preventDefault(); } return; }
    if (it.input === 'drive') { if (e.code === 'Space' || e.code === 'Enter' || e.code === 'NumpadEnter') { dropBuoy(); e.preventDefault(); } return; }
    var m = /^(Digit|Numpad)(\d)$/.exec(e.code); if (m) { typeKey(m[2]); e.preventDefault(); return; }
    if (e.code === 'Period' || e.code === 'NumpadDecimal') { typeKey('.'); e.preventDefault(); return; }
    if (e.code === 'Comma' || e.code === 'Tab') { typeKey(it.input === 'pair' ? 'tab' : ''); e.preventDefault(); return; }
    if (e.code === 'Backspace') { typeKey('\u232b'); e.preventDefault(); return; }
    if ((e.code === 'Enter' || e.code === 'NumpadEnter') && !(e.target && e.target.tagName === 'BUTTON')) { if (it.input === 'pair' && R.pair.f === 'x' && R.pair.x !== '' && R.pair.y === '') { R.pair.f = 'y'; paintTyped(); } else typeKey('go'); e.preventDefault(); }
  });
  addEventListener('keyup', function (e) { keys[e.code] = false; });
  addEventListener('blur', function () { keys = {}; pad = {}; });

  function frame(ts) { var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts; if (!window.__seaManual) step(dt);
    var t0 = performance.now(); draw(); var dd = performance.now() - t0; frame.slow = (frame.slow || 0) * 0.95 + (dd > 12 ? 1 : 0) * 0.05; if (!lowQ && frame.slow > 0.6) { lowQ = true; resize(); }
    requestAnimationFrame(frame); }
  window.__sea = { begin: begin, title: title, hint: hint, step: function (sec) { var n = Math.ceil(sec / 0.05); for (var i = 0; i < n; i++) step(0.05); }, sub: sub, layout: function () { return sonarLayout(); },
    state: function () { return R && { dive: R.dv && R.dv.id, di: R.di, phase: R.phase, first: R.first, total: R.total, misses: R.misses, hints: R.hints, helped: R.helped, finds: R.finds.slice(), pearls: R.pearls, bumps: R.bumps, log: R.log.length, paused: paused,
      stX: R.stX, depth: R.depth, shaft: shaft && { top: shaft.top, mouth: shaft.mouth, target: shaft.target, w: shaft.w }, sonarAt: sonar && sonar.at, buoys: sonar && sonar.buoys.slice(), chosen: mouths && mouths.chosen,
      cur: R.cur && { dive: R.cur.dive, input: R.cur.input, kind: R.cur.kind, k: R.cur.k, model: !!R.cur.model, coach: !!R.cur.coach, practice: !!R.cur.practice, shown: !!R.cur.shown, tries: R.cur.tries, helped: !!R.cur.helped,
        ans: R.cur.ans, list: R.cur.list, a: R.cur.a, b: R.cur.b, w: R.cur.w, n: R.cur.n, p: R.cur.p, A: R.cur.A, B: R.cur.B, line: R.cur.line } }; } };
  title(); requestAnimationFrame(frame);
})();
