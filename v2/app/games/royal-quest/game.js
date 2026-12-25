/* v2/app/games/royal-quest/game.js: ROYAL QUEST, the play (seat ADV-ROYAL-QUEST, 2026-12-25; GAMES-2-REBUILD.md adventure #10:
   "Royal Quest: Adventure exploration: castle and kingdoms; reading comprehension unlocks discoveries, quest choices.").
   He is the king's young messenger (Shmuli from the library, 8 walking frames), walking a side-scrolling kingdom (parallax: far hills
   from the library panoramas, the forest or the river, the road, the grass in front; morning at the gate, midday on the road, sunset at
   the mill). He walks (arrows / A D or the pad), jumps stacks of crates and puddles (Up / W / Space), and collects the king's seals. At
   each stop a scroll is read, and the reading IS the move:
     THE GATE OF PROOF: each sentence is a numbered sandstone gateway before the castle (its claim is carved on the castle's plate); he
       walks through the one that PROVES it (Up, or tap the sentence). It turns gold and the castle door swings open; a look-alike (true,
       but it does not show it) sinks and is crossed out. Through the door he comes out on the castle's far side.
     THE ROAD OF REASONS: the wooden fort's three doors are three roads; he walks through the one the clue points to. A wrong door is
       locked: he tries it, steps back, it is barred, and its own line sends him back to the clue.
     THE MILL OF STEPS: four boxes of steps; he loads the wagon in TIME order (before / after texts name the steps out of order: the
       step named first in the words is the look-alike). The full wagon rolls to the mill on its turning wheels.
   Every picture is from the library (art/CATALOG.md); the mill house and its wheel are still drawn here (ordered: ROYAL-QUEST-ART-1).
   Each realm: Watch me, Together (unpaid), 5 stops, then a fresh story of each kind he missed (practice, unpaid). A wrong choice is
   crossed out and he tries again (unpaid); two wrong on one stop shows the answer. The same slip twice opens How to do it. Three first
   tries earn a LANTERN HINT (up to 2; H): the first step of the lesson's method, never the answer; that stop then counts as helped.
   Money: STAGE.right / STAGE.wrong only. Test: node v2/tests/royal-quest.js */
(function () {
  'use strict';
  var S = window.STAGE, K = window.GKIT, B = window.ROYALBANK;
  var $ = function (q) { return document.querySelector(q); };
  var Q = new URLSearchParams(location.search);
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var PIC = { meadow: '/pics/game-race-pano-meadow.webp', forest: '/pics/game-race-pano-forest.webp', hills: '/pics/game-river-pano-day.webp',
    castle: '/pics/core-gm-castle.webp', path: '/pics/autumn-forest-path-red-leaves.webp', mill: '/pics/game-river-timber-yard.webp', home: '/pics/bake-shabbos-street.webp' };
  var SND = { click: 'game-sfx-click', step: 'royal-step-gravel-1', step2: 'royal-step-gravel-2', gate: 'game-sfx-gate', splash: 'game-sfx-water', seal: 'royal-coin-ting',
    ok: 'royal-code-right', page: 'game-sfx-page', bump: 'sfx-bump-1', box: 'sfx-box-open', stone: 'game-sfx-stone-2', rise: 'game-sfx-rise', go: 'sfx-fanfare-1', big: 'sfx-fanfare-3', bell: 'sfx-bell-2' };
  /* (named so v2/build.js copies them: /sounds/game-sfx-click.mp3 /sounds/royal-step-gravel-1.mp3 /sounds/royal-step-gravel-2.mp3 /sounds/game-sfx-gate.mp3
     /sounds/game-sfx-water.mp3 /sounds/royal-coin-ting.mp3 /sounds/royal-code-right.mp3 /sounds/game-sfx-page.mp3 /sounds/sfx-bump-1.mp3 /sounds/sfx-box-open.mp3
     /sounds/game-sfx-stone-2.mp3 /sounds/game-sfx-rise.mp3 /sounds/sfx-fanfare-1.mp3 /sounds/sfx-fanfare-3.mp3 /sounds/sfx-bell-2.mp3 /sounds/game-music-kingdom.mp3
     /sounds/game-music-boss.mp3 /sounds/game-sfx-soft-miss.mp3 /sounds/sfx-right-3.mp3) */
  var snd = function (n, v) { K.sound(SND[n] || n, v == null ? 0.6 : v); };
  var say = function (t) { try { S.speak(t); } catch (e) {} };
  var cv = $('#world'), g = cv.getContext('2d'), ui = $('#ui');
  var W = 0, H = 0, DPR = 1, lowQ = false, GY = 0, VW = 0;
  var store = { get: function (k, d) { try { var v = localStorage.getItem('royal-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('royal-' + k, JSON.stringify(v)); } catch (e) {} } };
  var R = null, paused = false, timers = [], gt = 0, last = 0, keys = {}, pad = {};
  function later(sec, fn) { timers.push({ t: gt + sec, fn: fn }); }
  function phone() { return W <= 760; }
  function resize() { DPR = Math.min(2, window.devicePixelRatio || 1) * (lowQ ? 0.7 : 1); W = innerWidth; H = innerHeight; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    GY = gyWant(); VW = phone() ? W : W - 410; }
  /* on a phone the card covers the bottom at a stop: the road rises above it, and drops back down while he walks */
  function gyWant() { return phone() ? Math.round(H * (R && R.phase === 'ask' ? 0.4 : 0.64)) : Math.round(H * 0.8); }
  addEventListener('resize', resize); resize();
  /* the library's pictures for the world: the messenger's walk (8 frames on two sheets), the sandstone gateways, the castle and the fort
     (each a left and a right half, joined once into one picture so a door can swing), the wagon, its wheel, the crates */
  var SP = { walk1: '/pics/kk-walk-a-side-1.webp', walk2: '/pics/kk-walk-a-side-2.webp', arch: '/pics/dash-gate.webp', archGold: '/pics/dash-gate-gold.webp',
    castleL: '/pics/dash-great-gate-1-1.webp', castleR: '/pics/dash-great-gate-1-2.webp', fortL: '/pics/dash-great-gate-3-1.webp', fortR: '/pics/dash-great-gate-3-2.webp',
    wagon: '/pics/game-e5-wagon-side.webp', wheel: '/pics/game-wheel-wagon.webp', box: '/pics/g1y-apple-box.webp', jars: '/pics/game-e3-crates.webp' }, spr = {}, comb = {};
  var ok = function (im) { return im && (im.tagName === 'CANVAS' || (im.complete && im.naturalWidth)); };
  Object.keys(SP).forEach(function (k) { var im = new Image(); im.onload = function () { join('castle'); join('fort'); }; im.src = SP[k]; spr[k] = im; });
  function join(k) { if (comb[k] || !ok(spr[k + 'L']) || !ok(spr[k + 'R'])) return; var c = document.createElement('canvas'); c.width = 1024; c.height = 512; var x = c.getContext('2d');
    x.drawImage(spr[k + 'L'], 0, 0, 512, 512); x.drawImage(spr[k + 'R'], 512, 0, 512, 512); comb[k] = c; }
  /* a picture drawn at one size again and again is scaled once (a Chromebook redraws 60 times a second) */
  var cache = {};
  function pre(key, im, sx, sy, sw, sh, dw, dh) { var k = key + '|' + Math.round(dw) + '|' + DPR; var c = cache[k]; if (!c) { if (Object.keys(cache).length > 40) cache = {};
      c = cache[k] = document.createElement('canvas'); c.width = Math.max(1, Math.round(dw * DPR)); c.height = Math.max(1, Math.round(dh * DPR)); var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, sx, sy, sw, sh, 0, 0, c.width, c.height); }
    return c; }
  function blit(key, im, sx, sy, sw, sh, dx, dy, dw, dh) { g.drawImage(pre(key, im, sx, sy, sw, sh, dw, dh), dx, dy, dw, dh); }
  /* where things are in the joined pictures (1024 x 512): its ground line, its doors [x0, x1, top, bottom], the castle's stone plate */
  var GEO = { castle: { ground: 478, doors: [[270, 398, 258, 478], [448, 578, 258, 478], [628, 752, 258, 478]], plate: [285, 742, 152, 212], h: 462 },
    fort: { ground: 400, doors: [[280, 388, 248, 400], [440, 580, 238, 400], [632, 740, 248, 400]], h: 392 } };
  var CROP = { meadow: 0.38, forest: 0.3, hills: 0 }, img = {};   /* the panoramas' own skies are left out: our sky meets the hills */
  Object.keys(PIC).forEach(function (k) { if (k === 'meadow' || k === 'forest' || k === 'hills') { var im = new Image(); im.onload = function () { try { var c = document.createElement('canvas'); c.width = 32; c.height = 4; var x = c.getContext('2d'); x.drawImage(im, 0, Math.round(im.naturalHeight * CROP[k]), im.naturalWidth, 2, 0, 0, 32, 1); var d = x.getImageData(0, 0, 32, 1).data, r = 0, gg = 0, b = 0;
    for (var i = 0; i < 32; i++) { r += d[i * 4]; gg += d[i * 4 + 1]; b += d[i * 4 + 2]; } im.top = [r / 32, gg / 32, b / 32].map(Math.round); } catch (e) {} }; im.src = PIC[k]; img[k] = im; } });   /* its top row's colour: the sky above it is painted to meet it */

  /* ================= the kingdom: three realms, each its own place and time of day ================= */
  var LOOK = {
    gate: { sky: ['#7fb6e6', '#d8ecf7'], sun: [0.78, 0.18, '#fff6c8'], pano: 'meadow', ground: ['#a89a84', '#8c7d66'], grass: '#6fa64a', tint: null },
    road: { sky: ['#5a9fd8', '#cfe7f5'], sun: [0.5, 0.1, '#fffbe0'], pano: 'forest', ground: ['#9b7a4e', '#7d5f3a'], grass: '#4f8a3a', tint: null },
    mill: { sky: ['#e8885a', '#f7d39a'], sun: [0.25, 0.42, '#ffd080'], pano: 'hills', ground: ['#8a7350', '#6d5a3c'], grass: '#5e7f36', tint: 'rgba(255,140,60,.12)' }
  };
  var me = { x: 0, h: 0, vh: 0, vx: 0, face: 1, ph: 0, carry: null, lift: 0, splash: 0, into: 0 };
  var cam = { x: 0 }, fx = { clouds: [], seals: [], obs: [], spark: [], tufts: [], trees: [] }, st = null, goal = null, wheel = 0;
  function seed() {
    fx.clouds = []; for (var i = 0; i < 9; i++) fx.clouds.push({ x: Math.random() * 3000, y: 0.06 + Math.random() * 0.22, s: 0.6 + Math.random() * 0.8 });
    fx.tufts = []; for (var k = 0; k < 60; k++) fx.tufts.push({ x: k * 140 + Math.random() * 100, s: 0.6 + Math.random() * 0.7 });
    fx.trees = []; for (var t = 0; t < 40; t++) fx.trees.push({ x: t * 230 + Math.random() * 120, s: 0.7 + Math.random() * 0.6, kind: Math.random() < 0.5 ? 'pine' : 'oak' });
  }

  /* ================= title: the quest map ================= */
  function title() {
    K.hush(); R = null; paused = false; timers.length = 0;
    var best = store.get('best', {}) || {}, seals = store.get('seals', 0) || 0, log = store.get('log', []) || [], rec = Q.get('m') || 'all';
    ui.innerHTML = '<div class="rq-title"><div class="rq-tcard"><h1>Royal Quest</h1><p class="rq-tline">You carry the king\u2019s scrolls. Read them well: what you read opens the gate, picks the road and loads the cart.</p>' +
      '<div class="rq-ms" role="radiogroup" aria-label="Which realm"><button class="rq-m' + (rec === 'all' ? ' on' : '') + '" data-m="all" role="radio" aria-checked="' + (rec === 'all') + '"><b>The whole quest</b><span>All three realms</span><em>' + stars(best.all) + '</em></button>' +
      B.realms.map(function (m, i) { return '<button class="rq-m' + (rec === m.id ? ' on' : '') + '" data-m="' + m.id + '" role="radio" aria-checked="' + (rec === m.id) + '"><b>' + (i + 1) + '. ' + esc(m.name) + '</b><span>' + esc(m.goal) + '</span><em>' + stars(best[m.id]) + '</em></button>'; }).join('') +
      '</div><p class="rq-log">' + (seals ? 'The king\u2019s seals: <b>' + seals + '</b>' + (log.length ? ' \u00b7 scrolls carried: <b>' + log.length + '</b>' : '') : 'Collect the king\u2019s seals on the road.') + '</p>' +
      '<button class="st-go" id="go">Set out</button><p class="rq-keys"><span>\u2190 \u2192</span> walk · <span>\u2191</span> or <span>Space</span> jump and choose · <span>1 2 3 4</span> choose · <span>P</span> pause</p></div></div>';
    var pick = rec;
    ui.querySelectorAll('.rq-m').forEach(function (b) { b.onclick = function () { pick = b.dataset.m; ui.querySelectorAll('.rq-m').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); snd('click', 0.4); }; });
    $('#go').onclick = function () { snd('click', 0.4); if (Q.get('skipopen') === '1' || window.__royalSeen) begin(pick); else opening(pick); };
    seed(); me.x = 0; me.h = 0; R0look = 'gate'; st = null; fx.obs = []; fx.seals = [];
  }
  var R0look = 'gate';
  function stars(n) { n = n || 0; return '\u2605'.repeat(n) + '\u2606'.repeat(3 - n); }
  function opening(m) {
    window.__royalSeen = true;
    K.opening({ title: 'Royal Quest', music: 'game-music-kingdom', scenes: [
      { bg: PIC.castle, line: 'The king needs a messenger who reads with care.', alt: 'A storybook castle with round towers and flags on a green hill' },
      { bg: PIC.path, line: 'The roads are long. The scrolls tell you the way.', alt: 'A path through a forest of red and orange autumn trees' },
      { bg: PIC.mill, line: 'Read every word. Then show what you read.', alt: 'A timber yard and sawmill on a river bank among pine hills' }], onDone: function () { begin(m); } });
  }

  /* ================= a run ================= */
  function begin(which) {
    which = which || 'all'; timers.length = 0; paused = false; var pz = $('#pause'); if (pz) pz.remove();
    var order = which === 'all' ? B.realms.map(function (m) { return m.id; }) : [which];
    R = { which: which, order: order, mi: -1, first: 0, total: order.length * 5, misses: 0, slips: {}, log: [], hints: 0, streak: 0, helped: 0, t: 0, retry: [], scrolls: [], seals: 0, splashes: 0, cur: null, done: null, phase: 'idle', busy: false };
    S.mount({ grower: { label: 'Scrolls', slots: R.total }, key: 'royal-' + which });
    ui.innerHTML = '<div class="rq-run"><div id="hud"></div><div class="rq-top"><div class="rq-stage" id="stg"></div><div class="rq-gauge" id="gauge"></div><button class="rq-hintb" id="hint" aria-label="Lantern hint">\ud83c\udfee<span id="hintn">0</span></button><button class="rq-pause" id="pz" aria-label="Pause">\u23f8</button></div>' +
      '<div class="rq-card" id="card" hidden></div><div class="rq-pad" id="pad" hidden>' + ['left', 'up', 'right'].map(function (d) { return '<button class="rq-pb rq-' + d + '" data-d="' + d + '" aria-label="' + { left: 'walk left', up: 'jump or choose', right: 'walk right' }[d] + '">' + { up: '\u2b06', left: '\u25c0', right: '\u25b6' }[d] + '</button>'; }).join('') + '</div></div>';
    $('#pz').onclick = function () { pause(true); }; $('#hint').onclick = hint;
    ui.querySelectorAll('.rq-pb').forEach(function (b) { var d = b.dataset.d;
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); pad[d] = true; if (d === 'up') upKey(); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { pad[d] = false; }); }); });
    hud(); K.music.play('game-music-kingdom'); K.music.level(0);
    nextRealm();
  }
  function hud() { var h = $('#hud'); if (h) { h.innerHTML = S.hud(); S.wire(); }
    var n = $('#hintn'), b = $('#hint'); if (n && R) n.textContent = R.hints; if (b && R) b.disabled = !R.hints || !R.cur || R.cur.model || R.cur.coach || R.cur.shown || R.cur.helped || R.phase !== 'ask';
    var gg = $('#gauge'); if (gg && R) gg.innerHTML = '<span>\ud83d\udcdc ' + R.scrolls.length + '</span><span>\ud83d\udd34 ' + R.seals + '</span>'; }
  function stage(a, b) { var s = $('#stg'); if (s) s.innerHTML = '<b>' + esc(a) + '</b><span>' + esc(b || '') + '</span>'; }
  function banner(a, b) { document.querySelectorAll('.rq-banner').forEach(function (x) { x.remove(); }); var d = document.createElement('div'); d.className = 'rq-banner'; d.innerHTML = '<b>' + esc(a) + '</b>' + (b ? '<span>' + esc(b) + '</span>' : ''); ui.appendChild(d); setTimeout(function () { d.remove(); }, 2300); }
  function nextRealm() {
    R.mi++; if (R.mi >= R.order.length) return finish();
    var m = B.realm(R.order[R.mi]), d = B.deal(m.id); R.ms = m; R.deal = d; R.si = 0; R0look = m.id;
    stage('Realm ' + (R.mi + 1) + ' of ' + R.order.length + ': ' + m.name, m.goal); banner(m.name, m.goal); snd('go', 0.5);
    if (R.mi === R.order.length - 1 && R.order.length > 1) K.music.play('game-music-boss');
    st = null; goal = null; me.carry = null;
    var steps = [d.model, d.together].concat(d.items);
    var go = function () {
      var it = steps.shift();
      if (!it) { if (R.retry.length) { var rr = R.retry.splice(0); rr.forEach(function (x) { x.practice = true; }); steps = rr; banner('One more of each you missed', 'Practice'); return later(1.2, go); } return realmDone(); }
      stop(it, go); };
    later(1.0, go);
  }
  function realmDone() { snd('big', 0.5); banner(R.ms.name + ': done!', R.scrolls.length + ' scrolls carried'); K.cheer && K.cheer('mastery', { end: true, big: true, el: $('#stg') }); later(2.2, nextRealm); }

  /* ================= a stop: walk the road there, then read ================= */
  function stop(it, done) {
    R.cur = it; it.tries = it.tries || 0; var fired = false; R.si++;
    R.done = function () { if (fired) return; fired = true; var g2 = $('#gotit'); if (g2) g2.disabled = true; closeCard(); done(); };
    R.busy = false; goal = null; me.carry = null; me.walkOn = null; me.into = 0; R.prev = st && st.it && st.it.m === it.m ? st : null;
    /* through the castle gate he comes out on its far side */
    if (R.prev && R.prev.m === 'gate' && R.prev.raise != null) { var cg0 = castleAt(R.prev), out = cg0.L + 1000 * cg0.sc + 30; if (me.x < out) { cam.x += out - me.x; me.x = out; } }
    /* the road to the next stop: fences to jump, puddles, the king's seals (some up high) */
    var x0 = me.x + 60, len = R.si === 1 ? 520 : 820; fx.obs = []; fx.seals = [];
    var nObs = R.si === 1 ? 1 : 2; for (var i = 0; i < nObs; i++) fx.obs.push({ x: x0 + 220 + i * (len - 320) / Math.max(1, nObs - 1 || 1) + Math.random() * 60, kind: i === 0 || Math.random() < 0.4 ? 'fence' : 'puddle' });   /* every road has a fence to jump */
    for (var k = 0; k < 6; k++) fx.seals.push({ x: x0 + 120 + k * (len - 200) / 5, h: k % 3 === 1 ? 105 : 28, got: false, ph: Math.random() * 6 });
    var sx = x0 + len, n = it.m === 'gate' ? 4 : it.m === 'road' ? 3 : 4, gap = it.m === 'mill' ? Math.min(170, (VW - 200) / 4) : Math.min(it.m === 'road' ? 230 : 180, (VW - 80) / (n + 0.4));
    st = { it: it, m: it.m, x: sx, n: n, gap: gap, pos: [], gateUp: 0, wrong: {}, right: null, cartX: sx + 30, cartLoad: [], roll: 0, fly: null, bramble: null };
    if (it.m === 'road') { st.fsc = (phone() ? 200 : Math.min(330, H * 0.43)) / GEO.fort.h; gap = st.gap = 176 * st.fsc; }   /* the fort's three doors are the three roads */
    for (var j = 0; j < n; j++) st.pos.push(sx + (it.m === 'mill' ? 110 + gap * 0.5 : gap * 0.5) + j * gap);
    st.end = st.pos[n - 1] + gap * 0.9;
    R.phase = 'walk'; R.idle = 0; closeCard(); $('#pad').hidden = !isTouch();
    stage(R.ms.name + ': ' + tagText(it), 'Walk on. Jump the crates. Collect the seals.'); hud();
  }
  function isTouch() { return matchMedia('(pointer:coarse)').matches || W <= 760; }
  function arrive() { R.phase = 'ask'; me.vx = 0; snd('bell', 0.4); if (phone()) $('#pad').hidden = true; ask(R.cur); }   /* on a phone a tapped choice walks him there */
  function ask(it) {
    var oc = document.querySelector('.st-cheer'); if (oc) oc.remove();   /* a cheer from the stop before never sits on this one */
    R.tq = R.t;
    if (!it.model && !it.coach) { S.item(); if (it.practice) S.miss = true; }
    var tag = it.model ? '<p class="rq-tag rq-watch">Watch me</p>' : it.coach ? '<p class="rq-tag rq-tog">Together</p>' : it.practice ? '<p class="rq-tag">Practice</p>' : '<p class="rq-tag">Scroll ' + (R.deal.items.indexOf(it) + 1) + ' of 5</p>';
    var help = it.coach ? '<p class="rq-help">' + esc(B.howTo(it)[0]) + ' Now you try.</p>' : '';   /* the first step only: Together is not a copy */
    var body;
    if (it.m === 'gate') body = '<p class="rq-q">' + esc(it.q) + '</p><div class="rq-scroll">' + it.s.map(function (t, i) { return '<button class="rq-sent" data-i="' + i + '"><b>' + (i + 1) + '</b><span>' + esc(t) + '</span></button>'; }).join('') + '</div>';
    else if (it.m === 'road') body = '<div class="rq-scroll">' + it.s.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join(' ') + '</div><p class="rq-q">' + esc(it.q) + '</p><div class="rq-picks">' +
      it.opts.map(function (o, i) { return '<button class="rq-pk" data-i="' + i + '"><small>' + (i + 1) + '</small>' + esc(o.t) + '</button>'; }).join('') + '</div>';
    else body = '<div class="rq-scroll">' + it.s.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join(' ') + '</div><p class="rq-q">' + esc(it.q) + '</p><div class="rq-picks">' +
      it.crates.map(function (c, i) { return '<button class="rq-pk" data-i="' + i + '"><small>' + c.L + '</small>' + esc(c.t) + '</button>'; }).join('') + '</div><div class="rq-cart" id="cart">' + [0, 1, 2, 3].map(function (i) { return '<span>' + (i + 1) + '</span>'; }).join('') + '</div>';
    var c = $('#card'); c.hidden = false;
    c.innerHTML = tag + '<button class="rq-say" aria-label="Hear the question">\ud83d\udd0a</button>' + help + body + '<div class="rq-coach" id="coach" hidden></div>';
    c.querySelector('.rq-say').onclick = function () { say(it.say); };
    c.querySelectorAll('.rq-sent,.rq-pk').forEach(function (b) { b.onclick = function () { b.blur(); walkTo(+b.dataset.i); }; });
    if (it.model) c.querySelectorAll('button:not(.rq-say)').forEach(function (b) { b.disabled = true; });
    hud(); stage(R.ms.name + ': ' + tagText(it), it.m === 'gate' ? 'Walk through the gateway that proves it.' : it.m === 'road' ? 'Walk through the door of the right road.' : 'Load the boxes in time order.');
    if (it.model) watchMe(it); else say(it.say);
  }
  function closeCard() { var c = $('#card'); if (c) { c.hidden = true; c.innerHTML = ''; } }
  function live() { return R && R.cur && !R.cur.model && !R.cur.shown && !paused && !R.howOpen && !document.querySelector('.gk-miss') && R.phase === 'ask' && !R.busy; }
  function coach(t) { var c = $('#coach'); if (!c) return; c.hidden = !t; if (t) c.innerHTML = t; }
  function near() { if (!st) return -1; for (var i = 0; i < st.n; i++) if (Math.abs(me.x - st.pos[i]) < Math.min(50, st.gap / 2.2)) return i; return -1; }

  /* he chooses by walking: a tap or a number walks him there, Up at a station chooses it */
  function walkTo(i) { if (!live() || !st || i < 0 || i >= st.n || st.wrong[i] || (st.m === 'mill' && R.cur.crates[i].done)) return; snd('click', 0.3); goal = { x: st.pos[i], i: i }; }
  function upKey() {
    if (!R || paused) return;
    if (R.phase === 'ask' && live()) { var i = near(); if (i >= 0 && !st.wrong[i] && !(st.m === 'mill' && R.cur.crates[i].done)) return choose(i); }
    if (me.h <= 0.01 && (R.phase === 'walk' || R.phase === 'ask')) { me.vh = 640; snd('step2', 0.25); }
  }
  function choose(i) {
    if (!live()) return; goal = null; var it = R.cur;
    var a = it.m === 'mill' ? it.crates[i].r : i, j = B.judge(it, a);
    R.log.push({ m: it.m, kind: it.k, id: it.id, ok: !!j.ok, first: !it.tries && !it.coach && !it.practice && !it.helped, coach: !!it.coach, practice: !!it.practice, helped: !!it.helped, slip: j.slip || null, sec: +(R.t - R.tq).toFixed(1) });
    if (it.m === 'mill') { if (j.ok) return load(it, i); return wrong(it, j, i); }
    if (j.ok) { act(it, i, true); right(it); } else wrong(it, j, i);
  }
  function mark(i, cls) { var b = document.querySelector('#card [data-i="' + i + '"]'); if (b) { b.classList.add(cls); if (cls === 'no') b.disabled = true; } }
  function tagText(it) { return it.model ? 'Watch me' : it.coach ? 'Together' : it.practice ? 'Practice' : 'Scroll ' + (R.deal.items.indexOf(it) + 1) + ' of 5'; }
  function right(it) {
    var el = $('#card');
    if (it.coach) { S.note && S.note('Together, right!', el, 'right'); snd('sfx-right-3', 0.6); }
    else { S.right(el, { what: it.m === 'gate' ? 'the proof' : it.m === 'road' ? 'the road' : 'the order' });
      if (!it.tries && !it.practice && !it.helped) { R.first++; R.streak++; if (R.streak % 3 === 0 && R.hints < 2) { R.hints++; banner('Lantern hint earned!', 'Press H on a hard scroll.'); snd('rise', 0.5); } } else R.streak = 0; }
    it.shown = true; snd('ok', 0.55); K.music.level(S.streak || 0); coach('<b>Yes!</b> ' + esc(B.shown(it)));
    if (!it.model) carried(it);
    if (it.m === 'gate') { var t0 = gt, wait = function () { if (!R || R.cur !== it) return; if (me.into >= 1 || gt - t0 > 8) R.done(); else later(0.2, wait); }; later(2, wait); }   /* a gate ends once he is through its door */
    else later(it.m === 'mill' ? 4.2 : 3.6, function () { if (R && R.cur === it) R.done(); }); hud();
  }
  function wrong(it, j, i) {
    it.tries++; R.misses++; R.streak = 0; R.slips[j.slip] = (R.slips[j.slip] || 0) + 1;
    if (!it.coach) S.wrong($('#card')); else snd('game-sfx-soft-miss', 0.5);
    if (it.m !== 'mill') { st.wrong[i] = gt; mark(i, 'no'); if (it.m === 'road') { st.bramble = { i: i, t: 0 }; R.busy = true; later(1.4, function () { R.busy = false; }); } else snd('stone', 0.4); }
    else { st.wobble = { i: i, t: gt }; snd('bump', 0.4); }
    var hh = K.miss({ line: j.why, host: $('.rq-run') || document.body, howTo: function (x) { howTo(it, x); }, onGo: function () { afterMiss(it); } });
    if (R.slips[j.slip] === 2 && hh) howTo(it, hh);
    hud();
  }
  function afterMiss(it) {
    if (!R || R.cur !== it) return;
    if (!it.coach && !it.practice && R.retry.length < 3 && !R.retry.some(function (x) { return x.k === it.k; })) R.retry.push(B.again(it, R.deal.used));
    if (it.tries < 2) { coach('Read it again, then choose.'); return; }   /* one more try; a second miss shows the answer */
    it.shown = true;
    if (it.m === 'mill') { autoLoad(it, function () { showAns(it); }); return; }
    act(it, it.ans, true); mark(it.ans, 'yes'); showAns(it);
  }
  function showAns(it) { coach('<b>Like this:</b> ' + esc(B.shown(it)) + ' <button class="st-go" id="gotit">Go on</button>');
    var g2 = $('#gotit'); if (g2) g2.onclick = function () { snd('click', 0.4); R.done(); }; }
  function howTo(it, h) {
    var steps = B.howTo(it), d = document.createElement('div'); d.className = 'rq-how';
    d.innerHTML = '<h2>How to do it</h2><ol>' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol><button class="st-go" id="howok">Got it</button>';
    var bar = document.querySelector('.gk-miss'); if (bar) bar.hidden = true;
    ui.appendChild(d); say(steps.join(' ')); R.howOpen = true;
    d.querySelector('#howok').onclick = function () { d.remove(); R.howOpen = false; if (h && h.close) h.close(false); };
  }
  function hint() {
    if (!R || !R.hints || !live() || R.cur.coach || R.cur.helped) return; var it = R.cur; R.hints--; it.helped = true; R.helped++; S.miss = true; snd('rise', 0.5);
    coach('\ud83c\udfee ' + esc(B.howTo(it)[0]) + ' <small>(This scroll now counts as helped.)</small>'); hud();
  }
  function watchMe(it) {
    var sts = B.watch(it), i = 0;
    var show = function () { if (!R || R.cur !== it) return; coach('<b>Watch me. ' + (i + 1) + ' of ' + sts.length + ':</b> ' + esc(sts[i])); say(sts[i]);
      if (i === sts.length - 1) { if (it.m === 'mill') autoLoad(it, function () {}); else { goal = { x: st.pos[it.ans], i: it.ans, auto: true }; } }
      i++; if (i < sts.length) later(2.8, show); else later(it.m === 'mill' ? 5.2 : 3.6, function () { if (!R || R.cur !== it) return;
        coach('<b>That is how.</b> Now you do one with me. <button class="st-go" id="gotit">Got it</button>'); var g2 = $('#gotit'); if (g2) g2.onclick = function () { snd('click', 0.4); R.done(); }; }); };
    show();
  }
  function carried(it) { R.scrolls.push(it.id); var lg = store.get('log', []) || []; lg.push(it.id); store.set('log', lg.slice(-80)); }

  /* ---------- what the reading does in the world ---------- */
  function act(it, i, ok) {
    if (!ok) return;
    if (it.m === 'gate') { st.right = i; st.raise = gt; var s0 = st; later(0.6, function () { snd('gate', 0.55); }); later(1.2, function () { if (st === s0) me.walkOn = s0.through = castleAt(s0).door; }); }
    if (it.m === 'road') { st.right = i; st.openT = gt + 0.5; goal = { x: st.pos[i], i: i, through: true }; }
  }
  /* the mill: the crate flies onto the cart; the fourth one rolls the cart to the mill */
  function load(it, i) {
    var c = it.crates[i]; c.done = true; it.placed++; mark(i, 'yes'); snd('box', 0.45);
    st.cartLoad.push(i); st.fly = { i: i, t: 0 }; me.lift = 1;
    var slot = document.querySelectorAll('#cart span')[it.placed - 1]; if (slot) { slot.textContent = it.placed + '. ' + c.t; slot.classList.add('on'); }
    if (it.placed === 4) { st.roll = gt + 0.8; later(0.8, function () { snd('rise', 0.4); }); if (!it.model && !it.shown) right(it); else if (it.shown && !it.model) {} }
  }
  function autoLoad(it, then) {
    var order = it.crates.map(function (c, i) { return { r: c.r, i: i }; }).filter(function (x) { return !it.crates[x.i].done; }).sort(function (a, b) { return a.r - b.r; });
    R.busy = true; var k = 0;
    var nx = function () { if (!R || R.cur !== it) return; if (k >= order.length) { R.busy = false; return then(); } var x = order[k++]; goal = { x: st.pos[x.i], i: x.i, auto: true, loadAfter: true }; later(1.3, nx); };
    nx();
  }

  /* ================= the step ================= */
  function step(dt) {
    if (paused) return; gt += dt; if (R) R.t += dt;
    GY += (gyWant() - GY) * Math.min(1, dt * 4);
    for (var i = 0; i < timers.length; i++) if (timers[i].t <= gt) { var f = timers[i].fn; timers.splice(i, 1); i--; f(); }
    var ix = (keys.ArrowRight || keys.KeyD || pad.right ? 1 : 0) - (keys.ArrowLeft || keys.KeyA || pad.left ? 1 : 0);
    var canWalk = R && (R.phase === 'walk' || (R.phase === 'ask' && (live() || goal)));
    if (goal) { var dx = goal.x - me.x; ix = Math.abs(dx) < 6 ? 0 : dx > 0 ? 1 : -1;
      if (!ix) { var gl = goal; goal = null; me.vx = 0;
        if (gl.through) { R.busy = true; me.into = 0.001; }
        else if (gl.loadAfter) { var it = R.cur; load(it, gl.i); }
        else if (gl.auto && R.cur && R.cur.m === 'gate') { act(R.cur, gl.i, true); mark(gl.i, 'yes'); }
        else if (gl.auto && R.cur && R.cur.m === 'road') { act(R.cur, gl.i, true); }
        else choose(gl.i); } }
    else if (me.walkOn != null) { ix = me.x < me.walkOn ? 1 : 0; if (!ix) { me.walkOn = null; if (st && st.m === 'gate' && st.raise != null && !me.into) me.into = 0.001; } }
    else if (R && R.phase === 'walk') { R.idle = (ix || keys.Space || keys.ArrowUp) ? 0 : R.idle + dt; if (R.idle > 2.5) ix = 1; }   /* the road walks him on after a rest */
    if (!canWalk && !goal && me.walkOn == null) ix = 0;
    var spd = goal && goal.auto ? 260 : 250 * (me.splash > 0 ? 0.45 : 1);
    me.vx += (ix * spd - me.vx) * Math.min(1, dt * 10); if (ix) me.face = ix;
    var nx = me.x + me.vx * dt;
    /* fences block until he jumps them; puddles splash and slow him */
    if (R && R.phase === 'walk') fx.obs.forEach(function (o) {
      if (o.kind === 'fence' && me.h < 46 && me.x <= o.x - 40 && nx > o.x - 40) { nx = o.x - 40; me.vx = 0; if (R.idle > 2.4) me.vh = 640; }
      if (o.kind === 'puddle' && me.h < 2 && Math.abs(nx - o.x) < 34 && !o.hit) { o.hit = true; me.splash = 0.6; R.splashes++; snd('splash', 0.35); spark(o.x, 4, 10, '#9fd3ff'); } });
    if (R && R.phase === 'walk' && R.idle > 2.5) fx.obs.forEach(function (o) { if (o.kind === 'puddle' && me.h < 1 && o.x - me.x > 30 && o.x - me.x < 70) me.vh = 640; });
    if (R && R.phase === 'ask' && st) nx = Math.max(st.x - 60, Math.min(me.walkOn != null ? me.walkOn : (st.through || st.end), nx));
    me.x = nx; me.splash -= dt;
    me.vh -= 1700 * dt; me.h += me.vh * dt; if (me.h <= 0) { me.h = 0; me.vh = 0; }
    if (Math.abs(me.vx) > 20 && me.h === 0) { var p0 = me.ph; me.ph += dt * Math.abs(me.vx) / 26; if (Math.floor(p0 / Math.PI) !== Math.floor(me.ph / Math.PI) && Math.random() < 0.5) snd(Math.random() < 0.5 ? 'step' : 'step2', 0.12); }
    me.lift = Math.max(0, me.lift - dt * 1.5);
    if (me.into > 0 && me.into < 1) { me.into = Math.min(1, me.into + dt / 1.1); me.ph += dt * 8; }
    if (st && st.bramble) { var bt = st.bramble.t; me.into = bt < 0.5 ? bt : bt < 0.9 ? 0.5 : Math.max(0, 0.5 - (bt - 0.9)); if (bt < 0.5 || bt > 0.9) me.ph += dt * 8; }
    if (R && R.phase === 'walk' && st && me.x >= st.x - 30) arrive();
    if (R) fx.seals.forEach(function (s) { if (!s.got && Math.abs(s.x - me.x) < 26 && Math.abs((s.h) - (me.h + 30)) < 40) { s.got = true; R.seals++; snd('seal', 0.35); spark(s.x, s.h, 10, '#ffd35a'); hud(); } });
    if (st) { if (st.fly) { st.fly.t += dt / 0.7; if (st.fly.t >= 1) st.fly = null; } if (st.bramble) { st.bramble.t += dt; if (st.bramble.t > 1.4) { st.bramble = null; me.into = 0; } } }
    wheel += dt * (st && st.roll && gt > st.roll ? 3 : 0.8);
    fx.spark.forEach(function (s) { s.x += s.vx * dt; s.h += s.vh * dt; s.vh -= 400 * dt; s.t += dt; }); fx.spark = fx.spark.filter(function (s) { return s.t < 0.8; });
    fx.clouds.forEach(function (c) { c.x += dt * 8; });
    /* the camera: ahead of him on the road; at a stop, the whole stop in view */
    var tx = me.x - VW * 0.3; if (R && R.phase === 'ask' && st) tx = (st.x - 40 + st.end) / 2 - VW / 2;
    if (st && st.m === 'mill' && st.roll && gt > st.roll) tx = st.end + 40 - VW / 2;
    if (me.walkOn != null) tx = me.x - VW * 0.4;
    cam.x += (tx - cam.x) * Math.min(1, dt * 3);
    if (R && Math.random() < dt * 2) hud();
  }
  function spark(x, h, n, col) { for (var i = 0; i < n; i++) fx.spark.push({ x: x, h: h, vx: (Math.random() - 0.5) * 220, vh: 80 + Math.random() * 200, t: 0, c: col }); }

  /* ================= drawing ================= */
  function draw() {
    var t = gt, L = LOOK[R0look] || LOOK.gate; g.setTransform(DPR, 0, 0, DPR, 0, 0);
    var pim = img[L.pano], ph0 = (phone() ? GY * 0.62 : GY * 0.5) * (1 - (CROP[L.pano] || 0)), py0 = GY - ph0 * 0.92, sk = g.createLinearGradient(0, 0, 0, GY); sk.addColorStop(0, L.sky[0]);
    if (pim && pim.top && L.pano !== 'hills') { sk.addColorStop(Math.max(0.05, py0 / GY), 'rgb(' + pim.top.join(',') + ')'); } else sk.addColorStop(1, L.sky[1]); g.fillStyle = sk; g.fillRect(0, 0, W, GY + 2);
    var sx0 = L.sun[0] * W, sy0 = L.sun[1] * GY + 30, sg = g.createRadialGradient(sx0, sy0, 4, sx0, sy0, 90); sg.addColorStop(0, L.sun[2]); sg.addColorStop(0.3, 'rgba(255,240,190,.5)'); sg.addColorStop(1, 'rgba(255,240,190,0)'); g.fillStyle = sg; g.beginPath(); g.arc(sx0, sy0, 90, 0, 7); g.fill();
    fx.clouds.forEach(function (c) { var x = ((c.x - cam.x * 0.05) % (W + 400) + W + 400) % (W + 400) - 200, y = c.y * GY; g.fillStyle = 'rgba(255,255,255,.75)'; [[0, 0, 40], [34, 6, 30], [-32, 8, 28], [10, 14, 34]].forEach(function (p) { g.beginPath(); g.ellipse(x + p[0] * c.s, y + p[1] * c.s, p[2] * c.s * 1.3, p[2] * c.s * 0.7, 0, 0, 7); g.fill(); }); });
    /* far: the library panorama, mirror-tiled, slow */
    var im = img[L.pano]; if (im && im.complete && im.naturalWidth) { var cr = CROP[L.pano] || 0, sh = im.naturalHeight * (1 - cr), ph = (phone() ? GY * 0.62 : GY * 0.5) * (1 - cr), pw = ph * im.naturalWidth / sh, py = GY - ph * 0.92, off = ((cam.x * 0.12) % (pw * 2) + pw * 2) % (pw * 2);
      var sy = im.naturalHeight * cr; for (var x = -off; x < W; x += pw * 2) { g.drawImage(im, 0, sy, im.naturalWidth, sh, x, py, pw, ph); g.save(); g.translate(x + pw * 2, py); g.scale(-1, 1); g.drawImage(im, 0, sy, im.naturalWidth, sh, 0, 0, pw, ph); g.restore(); }
      if (L.pano !== 'hills') { var sc = im.top ? im.top.join(',') : skyAt(L, py), fade = g.createLinearGradient(0, py, 0, py + ph * 0.3); fade.addColorStop(0, 'rgba(' + sc + ',1)'); fade.addColorStop(1, 'rgba(' + sc + ',0)'); g.fillStyle = fade; g.fillRect(0, py - 1, W, ph * 0.3); } }
    /* middle: the realm's own place */
    if (R0look === 'road') drawTrees(t); else if (R0look !== 'gate') drawRiver(t);
    /* the road */
    var gr = g.createLinearGradient(0, GY, 0, H); gr.addColorStop(0, L.ground[0]); gr.addColorStop(1, L.ground[1]); g.fillStyle = gr; g.fillRect(0, GY, W, H - GY);
    g.fillStyle = L.grass; g.fillRect(0, GY - 3, W, 7);
    g.fillStyle = 'rgba(0,0,0,.08)'; var cs = R0look === 'gate' ? 46 : 80, co = ((cam.x % cs) + cs) % cs; for (var cx = -co; cx < W; cx += cs) for (var r = 0; r < 3; r++) { var yy = GY + 12 + r * 18; if (yy > H) break; g.fillRect(cx + (r % 2) * cs / 2, yy, cs - 8, 3); }
    g.save(); g.translate(-cam.x, 0);
    if (R && R.prev && R.prev !== st) drawStop(t, R.prev);
    if (st) drawStop(t, st);
    fx.obs.forEach(function (o) { if (R && R.phase !== 'walk') return; if (o.kind === 'fence') { if (ok(spr.jars)) blit('jars', spr.jars, 58, 20, 983, 697, o.x - 36, GY - 50, 72, 51); }
      else { g.fillStyle = 'rgba(90,150,200,.75)'; g.beginPath(); g.ellipse(o.x, GY + 6, 36, 7, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(o.x - 14 + Math.sin(t * 2) * 4, GY + 4, 12, 2); } });
    fx.seals.forEach(function (s) { if (s.got) return; var y = GY - s.h - Math.sin(t * 3 + s.ph) * 4; g.fillStyle = '#c0392b'; g.beginPath(); g.arc(s.x, y, 11, 0, 7); g.fill(); g.fillStyle = '#e8574a'; g.beginPath(); g.arc(s.x - 3, y - 3, 4, 0, 7); g.fill(); g.strokeStyle = '#8e2016'; g.lineWidth = 2; g.beginPath(); g.arc(s.x, y, 6, 0, 7); g.stroke(); });
    drawMe(t);
    fx.spark.forEach(function (s) { g.globalAlpha = 1 - s.t / 0.8; g.fillStyle = s.c; g.fillRect(s.x, GY - s.h, 3, 3); }); g.globalAlpha = 1;
    g.restore();
    /* near: grass in front, faster than the road */
    fx.tufts.forEach(function (tf) { var x = ((tf.x - cam.x * 1.25) % 8400 + 8400) % 8400 - 100; if (x > W + 60) return; var by = phone() ? GY + 46 : H; if (by > H) by = H;
      g.fillStyle = 'rgba(40,70,30,.75)'; for (var b = 0; b < 5; b++) { g.beginPath(); g.moveTo(x + b * 8, by); g.quadraticCurveTo(x + b * 8 + 6, by - 30 * tf.s, x + b * 8 + 10 + Math.sin(t * 2 + b) * 3, by - 38 * tf.s); g.lineTo(x + b * 8 + 6, by); g.fill(); } });
    if (L.tint) { g.fillStyle = L.tint; g.fillRect(0, 0, W, H); }
  }
  /* the sky's own colour at height y (so the panorama's top melts into it with no seam) */
  function skyAt(L, y) { var t = Math.max(0, Math.min(1, y / GY)), a = L.sky[0], b = L.sky[1], h = function (c, i) { return parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); };
    return [0, 1, 2].map(function (i) { return Math.round(h(a, i) + (h(b, i) - h(a, i)) * t); }).join(','); }
  function drawTrees(t) {
    var p = 0.55, off = cam.x * p, span = 40 * 230;
    fx.trees.forEach(function (tr) { var x = ((tr.x - off) % span + span) % span - 120; if (x > W + 120) return; var s = tr.s * (phone() ? 0.8 : 1), y = GY - 2;
      g.fillStyle = '#5a3d22'; g.fillRect(x - 6 * s, y - 60 * s, 12 * s, 60 * s);
      if (tr.kind === 'pine') { g.fillStyle = '#2f6a3a'; for (var k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x - (46 - k * 10) * s, y - (40 + k * 40) * s); g.lineTo(x, y - (110 + k * 40) * s); g.lineTo(x + (46 - k * 10) * s, y - (40 + k * 40) * s); g.fill(); } }
      else { g.fillStyle = '#3f7d34'; [[0, -110, 50], [-34, -84, 36], [34, -84, 36], [0, -72, 40]].forEach(function (c) { g.beginPath(); g.arc(x + c[0] * s + Math.sin(t + tr.x) * 1.5, y + c[1] * s, c[2] * s, 0, 7); g.fill(); }); g.fillStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.arc(x - 12 * s, y - 124 * s, 18 * s, 0, 7); g.fill(); } });
  }
  function drawRiver(t) {
    var top = GY - 34; g.fillStyle = '#3d7fa8'; g.fillRect(0, top, W, 30); g.fillStyle = 'rgba(255,220,160,.5)';
    for (var i = 0; i < 26; i++) { var x = ((i * 97 - cam.x * 0.7 + t * 30) % (W + 100) + W + 100) % (W + 100) - 50; g.fillRect(x, top + 6 + (i % 4) * 6, 22, 2); }
    g.fillStyle = '#4c6e2e'; for (var r = 0; r < 30; r++) { var rx = ((r * 131 - cam.x * 0.7) % (W + 60) + W + 60) % (W + 60) - 30; g.fillRect(rx, top - 14, 3, 16); g.fillRect(rx + 5, top - 10, 3, 12); }
  }
  /* the stop: the four sandstone gateways before the castle, the fort's three doors, or the crates, the wagon and the mill */
  function drawStop(t, s) {
    var it = s.it, old = s !== st; if (!it || (old && s.m !== 'gate')) return;
    if (s.m === 'gate') {
      var cg = castleAt(s), C = comb.castle, T = GY - GEO.castle.ground * cg.sc;
      if (C && cg.L < cam.x + W && cg.L + 1024 * cg.sc > cam.x) { blit('castle', C, 0, 0, 1024, 512, cg.L, T, 1024 * cg.sc, 512 * cg.sc);
        var up = s.raise != null ? Math.max(0, Math.min(1, (gt - s.raise - 0.5) / 1.2)) : 0; if (up > 0) doorOpen(C, GEO.castle.doors[1], cg.L, T, cg.sc, up);
        var pl = GEO.castle.plate; if (!old && it.c) plate(it.c, cg.L + (pl[0] + pl[1]) / 2 * cg.sc, T + (pl[2] + pl[3]) / 2 * cg.sc, (pl[1] - pl[0]) * cg.sc * 0.9, (pl[3] - pl[2]) * cg.sc); }
      for (var i = 0; i < (old ? 0 : s.n); i++) { var x = s.pos[i], fall = s.wrong[i] != null ? Math.min(1, (gt - s.wrong[i]) / 0.6) : 0, lit = s.right === i, aw = Math.min(phone() ? 92 : 126, s.gap * 0.74), ah = aw * 957 / 1006, im = lit ? spr.archGold : spr.arch;
        if (!ok(im)) continue;
        if (lit) { g.fillStyle = 'rgba(255,225,120,.35)'; g.beginPath(); g.ellipse(x, GY - ah * 0.5, aw * 0.75 + Math.sin(t * 5) * 6, ah * 0.7, 0, 0, 7); g.fill(); }
        g.save(); g.translate(x, GY + fall * ah * 0.18); g.globalAlpha = 1 - fall * 0.5; if (fall) g.filter = 'grayscale(0.8) brightness(0.8)';
        blit(lit ? 'archG' : 'arch', im, 9, 58, 1006, 957, -aw / 2, -ah, aw, ah); g.filter = 'none';
        var nf = Math.max(14, ah * 0.15); if (nf > ah * 0.16) { g.fillStyle = 'rgba(255,246,220,.95)'; g.beginPath(); g.arc(0, -ah + ah * 0.15, nf * 0.72, 0, 7); g.fill(); }
        g.fillStyle = lit ? '#7a4a08' : '#6a3a10'; g.font = '900 ' + Math.round(nf) + 'px Andika, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), 0, -ah + ah * 0.15 + 1); g.textBaseline = 'alphabetic';
        if (fall) { g.strokeStyle = '#b8322a'; g.lineWidth = 5; g.beginPath(); g.moveTo(-aw * 0.22, -ah * 0.95); g.lineTo(aw * 0.22, -ah * 0.62); g.moveTo(aw * 0.22, -ah * 0.95); g.lineTo(-aw * 0.22, -ah * 0.62); g.stroke(); }
        g.restore(); }
    } else if (s.m === 'road') {
      var F = comb.fort, sc = s.fsc || 0.5, L = s.pos[0] - 334 * sc, T2 = GY - GEO.fort.ground * sc;
      if (F && L < cam.x + W && L + 1024 * sc > cam.x) { blit('fort', F, 0, 0, 1024, 512, L, T2, 1024 * sc, 512 * sc);
        for (var a = 0; a < s.n; a++) { var d = GEO.fort.doors[a], crossed = s.wrong[a] != null, okd = s.right === a;
          if (okd && s.openT) { var o = Math.max(0, Math.min(1, (gt - s.openT) / 0.7)); if (o > 0) doorOpen(F, d, L, T2, sc, o); }
          else if (crossed) doorShut(L, T2, sc, d, gt - s.wrong[a] < 0.5 ? Math.sin((gt - s.wrong[a]) * 50) * 3 : 0);
          var nx = L + (d[0] + d[1]) / 2 * sc, ny = T2 + d[2] * sc - 16; g.fillStyle = crossed ? '#9a8a7a' : okd ? '#f3c94a' : '#f3e2b8'; g.beginPath(); g.arc(nx, ny, 15, 0, 7); g.fill(); g.strokeStyle = '#6a4418'; g.lineWidth = 3; g.stroke();
          g.fillStyle = '#3a2a10'; g.font = '900 19px Andika, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(a + 1), nx, ny + 1); g.textBaseline = 'alphabetic'; } }
      if (s.bramble) { var bb = s.bramble, k = bb.t < 0.5 ? bb.t / 0.5 : bb.t < 0.9 ? 1 : 1 - (bb.t - 0.9) / 0.5; g.fillStyle = 'rgba(120,40,30,' + (0.9 * k).toFixed(2) + ')'; g.font = '800 18px Andika, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('Locked! A dead end.', s.pos[bb.i], T2 - 6); }
    } else {
      /* the mill at the far end, its wheel turning faster once the cart arrives */
      var mx = s.end + 120, rl = s.roll && gt > s.roll ? Math.min(1, (gt - s.roll) / 1.6) : 0;
      g.fillStyle = '#c9b48a'; g.fillRect(mx, GY - 170, 150, 170); g.fillStyle = '#7d3a2a'; g.beginPath(); g.moveTo(mx - 14, GY - 170); g.lineTo(mx + 75, GY - 240); g.lineTo(mx + 164, GY - 170); g.fill(); g.fillStyle = '#3a2a18'; g.fillRect(mx + 56, GY - 70, 38, 70);
      g.save(); g.translate(mx - 30, GY - 70); g.rotate(wheel); g.strokeStyle = '#6a4a28'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 62, 0, 7); g.stroke(); for (var sp = 0; sp < 8; sp++) { g.rotate(Math.PI / 4); g.fillStyle = '#8a6a3a'; g.fillRect(-4, -66, 8, 30); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -60); g.stroke(); } g.restore();
      /* the wagon from the library on two turning wheels */
      var cx = s.cartX + rl * (mx - 40 - s.cartX), wsc = (phone() ? 130 : 200) / 994, wr = phone() ? 24 : 36, axY = GY - wr, bedTop = axY - 220 * wsc;
      if (ok(spr.wagon)) blit('wagon', spr.wagon, 53, 190, 994, 320, cx - 620 * wsc, axY - 280 * wsc, 994 * wsc, 320 * wsc);
      [-223, 227].forEach(function (dx) { if (!ok(spr.wheel)) return; g.save(); g.translate(cx + dx * wsc, axY); g.rotate(rl * 12); blit('wheel', spr.wheel, 0, 0, 512, 512, -wr, -wr, wr * 2, wr * 2); g.restore(); });
      s.cartLoad.forEach(function (ci, n) { if (s.fly && s.fly.i === ci) return; crate(cx + (n - 1.5) * 34 * wsc / 0.2, bedTop - 30 * wsc / 0.2, 30 * wsc / 0.2, it.crates[ci].L, true); });
      for (var c = 0; c < s.n; c++) { var cr = it.crates[c]; if (cr.done) continue; var wob = s.wobble && s.wobble.i === c && gt - s.wobble.t < 0.6 ? Math.sin((gt - s.wobble.t) * 40) * 4 : 0; var cs2 = Math.min(phone() ? 46 : 64, s.gap * 0.8); crate(s.pos[c] + wob, GY - cs2, cs2, cr.L, false); }
      if (s.fly) { var f = s.fly, from = s.pos[f.i], to = s.cartX + (s.cartLoad.length - 1 - 1.5) * 34 * wsc / 0.2, u = f.t, fx2 = from + (to - from) * u, cs3 = Math.min(phone() ? 46 : 64, s.gap * 0.8), fy = (GY - cs3) * (1 - u) + (bedTop - 30 * wsc / 0.2) * u - Math.sin(u * Math.PI) * 120; crate(fx2, fy, cs3 - u * (cs3 - 30 * wsc / 0.2), it.crates[f.i].L, false); }
    }
  }
  /* the claim, carved on the castle's stone plate: one line, or two when it is long */
  function plate(txt, x, y, w, h) { var fs = Math.min(22, h * 0.42); g.fillStyle = '#5a3414'; g.textAlign = 'center'; g.textBaseline = 'middle';
    var fit = function (t2, f) { g.font = '800 ' + Math.round(f) + 'px Andika, system-ui, sans-serif'; return g.measureText(t2).width <= w; };
    if (fs < 10) return; var f1 = fs; while (f1 > 11 && !fit(txt, f1)) f1--; if (fit(txt, f1)) { g.fillText(txt, x, y); }
    else { var ws = txt.split(' '), half = Math.ceil(ws.length / 2), a1 = ws.slice(0, half).join(' '), a2 = ws.slice(half).join(' '), f2 = Math.min(fs, h * 0.36); while (f2 > 9 && !(fit(a1, f2) && fit(a2, f2))) f2--; g.fillText(a1, x, y - f2 * 0.55); g.fillText(a2, x, y + f2 * 0.6); }
    g.textBaseline = 'alphabetic'; }
  /* a crate from the library (its wide plank front) with its letter on a round tag; y is the top of an s x s spot, its bottom on the ground */
  function crate(x, y, s, L, small) { var w = s * 1.15, h = w * 475 / 481; if (ok(spr.box)) blit('box', spr.box, 15, 18, 481, 475, x - w / 2, y + s - h, w, h);
    g.fillStyle = '#fff6dc'; g.beginPath(); g.arc(x, y + s - h * 0.3, Math.max(7, h * 0.2), 0, 7); g.fill(); g.strokeStyle = '#6a4418'; g.lineWidth = 2; g.stroke();
    g.fillStyle = '#3a2a10'; g.font = '900 ' + Math.round(Math.max(10, h * 0.27)) + 'px Andika, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(L, x, y + s - h * 0.3 + 1); g.textBaseline = 'alphabetic'; }
  /* the messenger: Shmuli from the library (kippah, tzitzis, a bag for the scrolls), 8 walking frames; he stands still at a stop,
     a mid-step frame in the air, and he goes in through a door (smaller, fainter) */
  function drawMe(t) {
    var dp = me.into || 0; if (dp >= 1) return;
    var moving = Math.abs(me.vx) > 20 || (dp > 0 && dp < 1), f = me.h > 0 ? 2 : moving ? Math.floor(((me.ph * 8 / 6.283) % 8 + 8) % 8) : 0, sh = f < 4 ? spr.walk1 : spr.walk2;
    if (!ok(sh)) return; var tall = phone() ? 84 : 104, sc = tall / 420 * (1 - dp * 0.5), y = GY - me.h - dp * 30;
    g.save(); g.globalAlpha = 1 - dp * 0.85;
    g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(me.x, GY + 2, Math.max(8, 26 - me.h / 8) * (1 - dp * 0.5), 5, 0, 0, 7); g.fill();
    g.translate(me.x, y); g.scale(me.face < 0 ? -1 : 1, 1); g.drawImage(sh, (f % 4) * 256, 0, 256, 512, -128 * sc, -498 * sc, 256 * sc, 512 * sc);
    g.restore();
  }
  /* a door of a joined gate picture, swinging open (o 0..1): the two leaves fold to their hinges and the warm courtyard shows */
  function doorOpen(C, d, L, T, sc, o) {
    var x0 = L + d[0] * sc, x1 = L + d[1] * sc, y0 = T + d[2] * sc, y1 = T + d[3] * sc, w = x1 - x0, r = w / 2, lw = r * (1 - o * 0.82);
    g.save(); g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0 + r); g.arc(x0 + r, y0 + r, r, Math.PI, 0); g.lineTo(x1, y1); g.closePath(); g.clip();
    var gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, '#3a2410'); gr.addColorStop(0.55, '#c89a52'); gr.addColorStop(1, '#f3dc9a'); g.fillStyle = gr; g.fillRect(x0, y0, w, y1 - y0);
    var hw = (d[1] - d[0]) / 2; g.drawImage(C, d[0], d[2], hw, d[3] - d[2], x0, y0, lw, y1 - y0); g.drawImage(C, d[0] + hw, d[2], hw, d[3] - d[2], x1 - lw, y0, lw, y1 - y0);
    g.fillStyle = 'rgba(0,0,0,' + (0.25 * o).toFixed(2) + ')'; g.fillRect(x0, y0, lw, y1 - y0); g.fillRect(x1 - lw, y0, lw, y1 - y0);
    g.restore();
  }
  /* a shut door that will not open: dark, a bar across, and it shakes when he tries it */
  function doorShut(L, T, sc, d, shake) {
    var x0 = L + d[0] * sc + shake, x1 = L + d[1] * sc + shake, y0 = T + d[2] * sc, y1 = T + d[3] * sc, w = x1 - x0, r = w / 2;
    g.save(); g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0 + r); g.arc(x0 + r, y0 + r, r, Math.PI, 0); g.lineTo(x1, y1); g.closePath(); g.clip();
    g.fillStyle = 'rgba(30,20,10,.45)'; g.fillRect(x0, y0, w, y1 - y0); g.restore();
    g.save(); g.translate((x0 + x1) / 2, y0 + (y1 - y0) * 0.55); g.rotate(-0.12); g.fillStyle = '#4a3a2a'; g.fillRect(-w * 0.62, -7, w * 1.24, 14); g.fillStyle = '#7a6a5a'; g.fillRect(-w * 0.62, -7, w * 1.24, 3); g.restore();
  }
  /* the castle: its middle door is the way in, beyond the four gateways */
  function castleAt(s) { var sc = (phone() ? 230 : Math.min(360, H * 0.47)) / GEO.castle.h, door = s.end + (phone() ? 150 : 230); return { sc: sc, door: door, L: door - 513 * sc }; }

  /* ================= the end ================= */  /* ================= the end ================= */
  function finish() {
    R.cur = null; R.phase = 'done'; K.music.play(null); closeCard(); $('#pad').hidden = true;
    var pct = R.first / R.total, sts = pct >= 0.85 ? 3 : pct >= 0.6 ? 2 : 1, best = store.get('best', {}) || {};
    if (sts > (best[R.which] || 0)) { best[R.which] = sts; store.set('best', best); }
    store.set('seals', (store.get('seals', 0) || 0) + R.seals);
    window.__royalEnd = { stars: sts, first: R.first, total: R.total, misses: R.misses, helped: R.helped, scrolls: R.scrolls.slice(), seals: R.seals, log: R.log.slice(), slips: Object.assign({}, R.slips), sec: Math.round(R.t) };
    snd('big', 0.6);
    K.payoff({ bg: PIC.home, alt: 'A street at sunset, men and boys in kippahs walking home with bakery boxes and challah', line: R.which === 'all' ? 'Quest done! ' + R.scrolls.length + ' scrolls carried. Home for Shabbos.' : R.ms.name + ' done! Home for Shabbos.', stars: sts, go: 'Next', onDone: function () { endCard(sts); } });
  }
  function endCard(sts) {
    var lesson = Q.get('from') === 'lesson';
    ui.innerHTML = '<div class="rq-title"><div class="rq-tcard"><h1>' + (sts === 3 ? 'All 3 stars!' : 'Well read!') + '</h1>' + S.finish(sts) +
      '<p class="rq-tline">' + R.first + ' of ' + R.total + ' scrolls right the first time' + (R.helped ? ' \u00b7 ' + R.helped + ' with a lantern hint' : '') + ' \u00b7 ' + R.seals + ' of the king\u2019s seals</p>' +
      (lesson ? '<button class="st-go" id="back">Back to the lesson</button><button class="rq-plain" id="again">Read again</button>' : '<button class="st-go" id="again">Read again</button><button class="rq-plain" id="home">The quest map</button>') + '</div></div>';
    $('#again').onclick = function () { begin(R.which); };
    if ($('#home')) $('#home').onclick = title;
    if ($('#back')) $('#back').onclick = function () { K.hush(); window.parent.postMessage('half-done', location.origin); };
  }

  /* ================= pause and keys ================= */
  function pause(on) {
    if (!R || R.phase === 'done' || on === paused) return; paused = on; var p = $('#pause'); if (p) p.remove(); keys = {}; pad = {};
    if (on) { p = document.createElement('div'); p.id = 'pause'; p.className = 'rq-pausebox';
      p.innerHTML = '<div class="rq-tcard"><h1>Paused</h1><p class="rq-tline">The messenger rests.</p><button class="st-go" id="resume">Keep going</button>' +
        '<label class="rq-calm"><input type="checkbox" id="calm"' + (K.still() ? ' checked' : '') + '> Calm (less shaking and sparkles)</label><button class="rq-plain" id="quit">The quest map</button></div>';
      ui.appendChild(p); $('#resume').onclick = function () { pause(false); }; $('#quit').onclick = function () { paused = false; title(); }; $('#calm').onchange = function (e) { K.still(e.target.checked); };
      try { speechSynthesis.cancel(); } catch (e) {} }
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(true); });
  addEventListener('keydown', function (e) {
    if (e.code === 'KeyP' || e.code === 'Escape') { if (R && R.cur && !R.howOpen) { pause(!paused); e.preventDefault(); } return; }
    if (paused || !R) return;
    if (e.target && e.target.tagName === 'BUTTON' && (e.code === 'Enter' || e.code === 'Space')) return;
    if (/^Arrow(Left|Right)$|^Key[AD]$/.test(e.code)) { keys[e.code] = true; e.preventDefault(); return; }
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space' || e.code === 'Enter' || e.code === 'NumpadEnter') { if (!e.repeat) upKey(); keys[e.code] = true; e.preventDefault(); return; }
    if (!R.cur || !live()) return;
    if (e.code === 'KeyH') return hint();
    var d = /^(Digit|Numpad)([1-4])$/.exec(e.code); if (d) { walkTo(+d[2] - 1); e.preventDefault(); }
  });
  addEventListener('keyup', function (e) { keys[e.code] = false; });
  addEventListener('blur', function () { keys = {}; pad = {}; });
  function frame(ts) { var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts; if (!window.__royalManual) step(dt);
    var t0 = performance.now(); draw(); var dd = performance.now() - t0; frame.slow = (frame.slow || 0) * 0.95 + (dd > 12 ? 1 : 0) * 0.05; if (!lowQ && frame.slow > 0.6) { lowQ = true; resize(); }
    requestAnimationFrame(frame); }
  window.__royal = { begin: begin, title: title, hint: hint, up: upKey, walkTo: walkTo, step: function (sec) { var n = Math.ceil(sec / 0.05); for (var i = 0; i < n; i++) step(0.05); }, me: me,
    state: function () { return R && { m: R.ms && R.ms.id, mi: R.mi, si: R.si, phase: R.phase, first: R.first, total: R.total, misses: R.misses, hints: R.hints, helped: R.helped, scrolls: R.scrolls.slice(), seals: R.seals, splashes: R.splashes, log: R.log.length, paused: paused, busy: R.busy,
      x: me.x, h: me.h, st: st && { x: st.x, pos: st.pos.slice(), end: st.end, right: st.right, wrong: Object.keys(st.wrong).map(Number), load: st.cartLoad.slice(), raise: st.raise != null }, obs: fx.obs.map(function (o) { return { x: o.x, kind: o.kind }; }), goal: goal && goal.i,
      cur: R.cur && { m: R.cur.m, k: R.cur.k, id: R.cur.id, model: !!R.cur.model, coach: !!R.cur.coach, practice: !!R.cur.practice, shown: !!R.cur.shown, tries: R.cur.tries, helped: !!R.cur.helped, ans: R.cur.ans, placed: R.cur.placed,
        crates: R.cur.crates && R.cur.crates.map(function (c) { return { r: c.r, done: !!c.done }; }), opts: R.cur.opts && R.cur.opts.length } }; } };
  title(); requestAnimationFrame(frame);
})();
