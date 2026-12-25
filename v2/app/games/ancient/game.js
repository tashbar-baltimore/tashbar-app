/* v2/app/games/ancient/game.js: ANCIENT EXPEDITION (adventure #18), the game half of Level 6 Word Study, Greek and Latin roots.
   He leads a dig, on foot, through three chambers of an old valley. Every way forward is a word he builds or reads by its roots:
     The Valley of Pillars (midday): a sealed door and a sentence with a gap; he walks onto the carved root plates and sets them
       in order (tele, scope), and the door opens only for the right word.
     The Dark Tunnels (torch light): an old wall with three doorways, each carved with a word; the map names a meaning; he walks
       through the doorway whose word holds that root. A wrong doorway caves in.
     The Tablet Hall (a sandstorm outside): a broken tablet with a gap; he types the whole word and the pieces fly back together.
   Watch me (the explorer sets the first word himself), Together on the first of each kind, then 14 alone. A miss names the slip
   (look-alike roots vis/vid, scribe/script; wrong order; ph for /f/) and shows the lesson's teaching (GKIT.miss / sameTwice);
   the find comes back once at the end of the chamber, unpaid. Right the first time banks a RUN (up to 3), used when he chooses,
   never near a find. Kept on this device: stars per unit, the museum (one restored treasure per chamber he does well in),
   the lantern (a bigger light in the tunnels), the brush and the gold hat band.
   Controls: arrows / WASD walk, Shift slow walk, Space / E / Enter act, T run, P / Esc pause; touch: the stick, Act, Run.
   Money: STAGE.right / STAGE.wrong only; the server sets every amount. */
(function () {
  var S = window.STAGE, K = window.GKIT, B = window.ANCBANK, AW = window.ANCWORLD;
  var $ = function (q) { return document.querySelector(q); };
  var Q = new URLSearchParams(location.search);
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var PIC = { open1: '/pics/dash-open-w4-1.webp', open2: '/pics/carved-stone-three-scripts.webp', open3: '/pics/big-rock-in-desert-sand.webp', end: '/pics/cyrus-cylinder.webp' };
  var SND = { stone: 'game-sfx-stone-1', stone2: 'game-sfx-stone-2', grind: 'game-sfx-stone-3', step: 'game-sfx-step', door: 'royal-door-open', click: 'game-sfx-click', leg: 'sfx-fanfare-1',
    win: 'sfx-level-2', poof: 'sfx-whoosh-2', drop: 'sfx-drop-1', type: 'sfx-type-1', run: 'sfx-launch', cave: 'sfx-thunder-1', rise: 'game-sfx-rise', bump: 'sfx-bump-2' };
  /* (named so v2/build.js copies them: /sounds/game-sfx-stone-1.mp3 /sounds/game-sfx-stone-2.mp3 /sounds/game-sfx-stone-3.mp3 /sounds/game-sfx-step.mp3
     /sounds/royal-door-open.mp3 /sounds/game-sfx-click.mp3 /sounds/sfx-fanfare-1.mp3 /sounds/sfx-level-2.mp3 /sounds/sfx-whoosh-2.mp3 /sounds/sfx-drop-1.mp3
     /sounds/sfx-type-1.mp3 /sounds/sfx-launch.mp3 /sounds/sfx-thunder-1.mp3 /sounds/game-sfx-rise.mp3 /sounds/sfx-bump-2.mp3 /sounds/game-sfx-wind.mp3
     /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3) */
  var LEGS = [
    { name: 'The Valley of Pillars', goal: 'Build the word on the plates. Open the door.', loop: 'game-sfx-wind', treasure: 'the bronze lamp' },
    { name: 'The Dark Tunnels', goal: 'Read the doorways. Find the root.', loop: '', treasure: 'the clay jar' },
    { name: 'The Tablet Hall', goal: 'Spell the word. Mend the tablet.', loop: 'game-sfx-wind', treasure: 'the stone tablet' }
  ];
  var ui = $('#ui'), cv = $('#world'), W = AW.create(cv), T = AW.T, me = W.me;
  var keys = {}, touch = {}, joy = null, R = null, paused = false, last = 0, auto = null;
  var snd = function (n, v) { K.sound(SND[n] || n, v == null ? 0.6 : v); };
  var say = function (t) { S.speak(t); };
  var loops = {};
  function setLoop(n, v) { if (!n) return; var a = loops[n] || (loops[n] = new Audio('/sounds/' + n + '.mp3')); a.loop = true; var want = S.mute || paused ? 0 : v; a.volume = clamp(a.volume + (want - a.volume) * 0.08, 0, 1);
    if (want > 0.01 && a.paused) { var p = a.play(); if (p && p.catch) p.catch(function () {}); } else if (want <= 0.01 && a.volume < 0.02 && !a.paused) a.pause(); }
  W.onBump = function () { if (!R || R.gt - (R.bumpT || 0) > 0.5) { if (R) R.bumpT = R.gt; snd('bump', 0.2); } };
  W.calm = K.still();

  var store = { get: function (k, d) { try { var v = localStorage.getItem('anc-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('anc-' + k, JSON.stringify(v)); } catch (e) {} } };
  var FIXED = /^WS\.G6\./.test(Q.get('skill') || '');   /* opened by a lesson: its unit, no choosing */

  /* ---------- the title: the expedition map (one site per unit) and the museum ---------- */
  function title() {
    K.hush(); R = null; paused = false; auto = null; W.chamber(0); W.extraLights = []; W.focus = null; W.camDy = 0; W.zoom = 1;
    var best = store.get('best', {}), museum = store.get('museum', {}), gear = store.get('gear', {}), pick = B.unitOf();
    var sites = B.ORDER.map(function (n) { var u = B.U[n], roots = u.groups.map(function (g) { return g.root; }).join(' · '), st = best[n] || 0;
      return '<button class="ae-site' + (n === pick ? ' on' : '') + '" data-u="' + n + '"' + (FIXED && n !== pick ? ' disabled' : '') + ' role="radio" aria-checked="' + (n === pick) + '"><b>Site ' + n + '</b><span>' + esc(roots) + '</span><em>' + '★★★'.slice(0, st) + '☆☆☆'.slice(0, 3 - st) + '</em></button>'; }).join('');
    var found = []; B.ORDER.forEach(function (n) { [0, 1, 2].forEach(function (c) { if (museum[n + '-' + c]) found.push({ n: n, c: c }); }); });
    ui.innerHTML = '<div class="ae-title"><div class="ae-tcard">' +
      '<h1>Ancient Expedition</h1><p class="ae-tline">Old words are carved in this valley. Their roots open every door.</p>' +
      '<div class="ae-sites" role="radiogroup" aria-label="Dig site">' + sites + '</div>' +
      '<div class="ae-museum" aria-label="Your museum"><b>Your museum</b>' + (found.length ? found.map(function (f) { return '<i title="Site ' + f.n + ': ' + esc(LEGS[f.c].treasure) + '">' + ['🪔', '🏺', '📜'][f.c] + '</i>'; }).join('') : '<span>Empty. Do well in a chamber to bring its treasure home.</span>') + '</div>' +
      '<p class="ae-log">' + (gear.lantern || gear.brush ? 'Your kit: ' + ['the lantern', 'the brush', 'the gold hat band'].filter(function (x, i) { return [gear.lantern, gear.brush, gear.gold][i]; }).join(', ') + '.' : 'Right the first time earns a run. Do well in the valley to earn the lantern.') + '</p>' +
      '<button class="st-go ae-start" id="go">Start the dig</button>' +
      '<p class="ae-keys"><span>← ↑ → ↓</span> walk · <span>Space</span> act · <span>T</span> run · <span>P</span> pause</p>' +
      '<label class="ae-calm"><input type="checkbox" id="calm"' + (K.still() ? ' checked' : '') + '> Calm (no sandstorm or flashing)</label></div></div>';
    ui.querySelectorAll('.ae-site').forEach(function (b) { b.onclick = function () { pick = +b.dataset.u; ui.querySelectorAll('.ae-site').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); snd('click', 0.4); }; });
    $('#calm').onchange = function (e) { K.still(e.target.checked); W.calm = e.target.checked; };
    $('#go').onclick = function () { snd('click', 0.4); if (Q.get('skipopen') === '1' || window.__aeSeen) begin(pick); else opening(pick); };
  }
  function opening(n) {
    window.__aeSeen = true;
    K.opening({ title: 'Ancient Expedition', music: 'game-music-play', scenes: [
      { bg: PIC.open1, line: 'Far away, past the dunes, is an old valley.', alt: 'Tall wind-carved sand dunes in late afternoon light' },
      { bg: PIC.open2, line: 'Long ago, people carved words in its stones.', alt: 'A big dark stone covered with rows of carved signs' },
      { bg: PIC.open3, line: 'You lead the dig. The roots of words are your key.', alt: 'A huge rock standing alone in the desert sand' }], onDone: function () { begin(n); } });
  }

  /* ---------- a dig ---------- */
  function begin(n) {
    var deal = B.deal(n);
    R = { n: deal.n, deal: deal, leg: -1, k: 0, items: [], retry: [], cur: null, find: null, state: 'walk', first: 0, alone: 0, misses: 0, slips: {}, log: [], gt: 0, charges: 0, legFirst: [0, 0, 0], wait: [], target: null, idle: 0 };
    R.total = deal.legs.reduce(function (s, l) { return s + l.filter(function (it) { return !it.model && !it.together; }).length; }, 0);
    S.mount({ grower: { label: 'Finds', slots: R.total }, key: 'ancient-' + R.n });
    var gear = store.get('gear', {}); me.lantern = !!gear.lantern;
    ui.innerHTML = '<div class="ae-run">' +
      '<div id="hud"></div>' +
      '<div class="ae-top"><div class="ae-stage" id="stg"></div><button class="ae-pause" id="pz" aria-label="Pause">⏸</button></div>' +
      '<div class="ae-card" id="card" aria-live="polite"></div>' +
      '<div class="ae-word" id="word" hidden></div>' +
      '<div class="ae-coach" id="coach" hidden></div>' +
      '<div class="ae-side"><div class="ae-runs" id="runs" aria-label="Runs"></div></div>' +
      '<div class="ae-panel" id="panel" hidden></div>' +
      '<div class="ae-pad" id="pad"><div class="ae-joy" id="joy" aria-label="Walk: drag here"><i id="knob"></i></div>' +
      '<div class="ae-btns"><button class="ae-b ae-runb" id="brun">Run</button></div></div>' +
      '<button class="st-go ae-act" id="act" hidden>Set</button></div>';
    wirePad(); hud(); $('#pz').onclick = function () { pause(true); }; $('#act').onclick = function () { act(); };
    K.music.play('game-music-play'); K.music.level(0);
    startLeg(0);
  }
  function hud() { var h = $('#hud'); if (!h || !R) return; h.innerHTML = S.hud(); S.wire();
    var s = $('#runs'); if (s) s.innerHTML = '<b>Run</b>' + [0, 1, 2].map(function (i) { return '<i class="' + (i < R.charges ? 'on' : '') + '"></i>'; }).join('') + (me.run > 0 ? '<em>GO!</em>' : '');
    var b = $('#brun'); if (b) b.disabled = !(R.charges > 0) || me.run > 0 || nearFind(); }
  function banner(a, b) { [].forEach.call(document.querySelectorAll('.ae-banner'), function (x) { x.remove(); }); var d = document.createElement('div'); d.className = 'ae-banner'; d.innerHTML = '<b>' + esc(a) + '</b>' + (b ? '<span>' + esc(b) + '</span>' : ''); ui.appendChild(d); setTimeout(function () { d.remove(); }, 2200); }
  function card(h) { var c = $('#card'); if (c) c.innerHTML = h; }
  function coach(t) { var c = $('#coach'); if (!c) return; c.hidden = !t; if (t) c.innerHTML = t; }
  function actBtn(t) { var a = $('#act'); if (!a) return; a.hidden = !t; if (t && a.textContent !== t) a.textContent = t; }
  function sayBtn(t) { return '<button class="ae-say" data-say="' + esc(t) + '" aria-label="Hear it again">🔊</button>'; }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.ae-say'); if (b) say(b.dataset.say); });
  function later(s, f) { R.wait.push({ at: R.gt + s, f: f }); }
  function nearFind() { var f = R && R.find; return !!(f && !f.done && Math.hypot(me.x - f.x, me.y - f.y) < T * 5); }

  function startLeg(n) {
    R.leg = n; R.k = 0; R.items = R.deal.legs[n].slice(); R.retry = []; R.find = null; R.target = null;
    W.chamber(n, 1000 + R.n * 31 + n * 7 + Math.floor(Math.random() * 500)); W.wind = n === 2 ? 1 : 0; W.extraLights = [];
    if (n === 2) K.music.play('game-music-boss');
    var sg = $('#stg'); if (sg) sg.innerHTML = '<b>Chamber ' + (n + 1) + ' of 3 · ' + esc(LEGS[n].name) + '</b><span>Site ' + R.n + ': ' + esc(B.U[R.n].groups.map(function (g) { return g.root; }).join(', ')) + '</span>';
    banner('Chamber ' + (n + 1) + ' of 3', LEGS[n].name); coach(LEGS[n].goal);
    later(1.4, next);
  }
  function next() {
    coach(''); R.find = null; R.target = null; R.arrived = false; $('#word').hidden = true;
    var it = R.k < R.items.length ? R.items[R.k] : R.retry.shift();
    if (!it) return legDone();
    R.cur = it; it.tries = it.tries || 0; R.state = 'walk'; R.tq = R.gt;
    S.item(); if (it.model || it.together || it.again) { S.miss = true; S.prevMiss = !!it.again; }   /* Watch me, Together and a find that came back: help and practice, never paid */
    var tag = it.model ? '<i class="ae-tag">Watch me</i>' : it.together ? '<i class="ae-tag">Together</i>' : it.again ? '<i class="ae-tag">Again</i>' : '';
    if (it.kind === 'plates') setupPlates(it, tag); else if (it.kind === 'tunnel') setupTunnel(it, tag); else setupTablet(it, tag);
    hud();
  }
  function advance() { if (R.cur && !R.cur.again) R.k++; later(1.6, next); }

  /* ---------- 1. the plates: build the word, front first ---------- */
  function setupPlates(it, tag) {
    var c = W.spot(it.model ? 4 : 8, it.model ? 7 : 16, 2), n = it.plates.length;
    var f = R.find = { kind: 'plates', x: c.x, y: c.y, at: 0, built: [], plates: it.plates.map(function (p, i) { var a = -Math.PI / 2 + i / n * Math.PI * 2; return { t: p.t, k: p.k, x: c.x + Math.cos(a) * T * 1.75, y: c.y + Math.sin(a) * T * 1.75, glow: 0 }; }) };
    W.objs.push({ t: 'seal', x: c.x, y: c.y, r: 20, solid: true, keep: true, find: f });
    R.target = { x: c.x, y: c.y, r: T * 2.4, label: 'the sealed door' };
    card(tag + '<h2>Open the sealed door.</h2><p class="ae-q">' + esc(it.q) + sayBtn(it.sent.replace('___', 'blank')) + '</p><p class="ae-sub">Stand on each plate, front of the word first, and press <b>Set</b>.</p>');
    drawWord(it);
    if (it.model) { R.state = 'model'; var st = B.watch(it);
      st.forEach(function (line, i) { later(0.4 + i * 2.6, function () { coach('<b>Watch me. ' + (i + 1) + ' of ' + st.length + ':</b> ' + esc(line)); say(line); }); });
      later(0.6 + st.length * 2.6, function () { auto = { plates: it.parts.map(function (p) { return f.plates.filter(function (q) { return q.t === p; })[0]; }) }; autoNext(); }); }
    else coach(it.together ? '<b>Together:</b> read the sentence. Which word fits? Walk to its first piece.' : 'Follow the arrow to <b>the sealed door</b>.');
  }
  function drawWord(it) { var f = R.find, w = $('#word'); if (!w || !f || f.kind !== 'plates') return; w.hidden = false;
    w.innerHTML = it.parts.map(function (p, i) { return '<span class="' + (i < f.at ? 'on' : '') + '">' + (i < f.at ? esc(p) : '·'.repeat(Math.max(2, p.length))) + '</span>'; }).join('<i>+</i>'); }
  function onPlate() { var f = R.find; if (!f || f.kind !== 'plates' || f.done) return null; for (var i = 0; i < f.plates.length; i++) { var p = f.plates[i]; if (Math.hypot(me.x - p.x, me.y - p.y) < 26) return p; } return null; }
  function setPlate(p) {
    var it = R.cur, f = R.find; if (!p || f.done) return;
    var j = B.judgePlate(it, f.at, p.t);
    if (!j.ok) {
      if (it.tries || it.model) { coach('Look for the glowing plate: <b>' + esc(it.parts[f.at]) + '</b>.'); snd('bump', 0.3); return; }
      log(it, p.t, j); p.glow = -1; snd('stone2', 0.5); W.fx('dust', p.x, p.y, 10);
      return miss(it, j, function () { guide(); coach('Set <b>' + esc(it.parts[f.at]) + '</b> next. It glows.'); });
    }
    f.at++; f.built.push(p.t); p.glow = 1; snd('stone', 0.55); W.fx('gold', p.x, p.y, 10); drawWord(it); guide();
    if (f.at === it.parts.length) {
      f.done = true; if (!it.tries && !it.model) log(it, it.parts.join('+'), { ok: true });
      snd('door', 0.6); W.fx('gold', f.x, f.y, 40); W.fx('dust', f.x, f.y, 20); R.state = 'open';
      var o = W.objs.filter(function (q) { return q.find === f; })[0]; if (o) { o.open = 0.01; o.solid = false; }
      if (!it.model && !it.tries) right(it); else if (!it.model) S.right($('#card'));
      banner(it.model ? 'The door opens!' : it.tries ? 'You fixed it!' : 'The door opens!', it.parts.join(' + ') + ' = ' + it.w);
      coach(''); auto = null; R.target = null; advance();
    }
  }
  function guide() { var f = R.find, it = R.cur; if (!f || f.kind !== 'plates') return; f.plates.forEach(function (p) { if (p.glow !== 1 && p.glow !== -1) p.glow = 0; p.hint = (it.tries || it.together || it.model) && p.t === it.parts[f.at]; }); }

  /* ---------- 2. the tunnels: the doorway whose word holds the root ---------- */
  function setupTunnel(it, tag) {
    /* an old wall right across the chamber, with three doorways: he cannot walk round it; his side must reach the doorways */
    var c, ci, cj, f, side, NXX = AW.NX;
    for (var tries = 0; tries < 14; tries++) {
      c = W.spot(it.together ? 6 : 9, it.together ? 10 : 16, 3); ci = Math.floor(c.x / T); cj = Math.floor(c.y / T); side = me.y < c.y ? -1 : 1;
      f = { kind: 'tunnel', x: c.x, y: c.y, row: cj, doors: [-3, 0, 3].map(function (d, k) { return { i: ci + d, j: cj, x: (ci + d + 0.5) * T, y: (cj + 0.5) * T, w: it.doors[k].w, k: k, state: '' }; }), cells: [] };
      for (var i = 1; i < NXX - 1; i++) { if (i === ci - 3 || i === ci || i === ci + 3) continue; if (!W.solidTile(i, cj)) { W.grid[cj * NXX + i] = 1; f.cells.push(i); } }
      f.doors.forEach(function (d) { W.grid[cj * NXX + d.i] = 1; });   /* doorways shut for the check: his side alone must reach them */
      var dist = W.reach(me.x, me.y), ok = f.doors.every(function (d) { return dist[d.i + ',' + (cj + side)] != null; });
      f.doors.forEach(function (d) { W.grid[cj * NXX + d.i] = W.ch === 1 ? 3 : W.ch === 2 ? 2 : 0; });
      if (ok && Math.abs(me.y - c.y) > T * 1.5) break;
      f.cells.forEach(function (i) { W.grid[cj * NXX + i] = W.ch === 1 ? 3 : W.ch === 2 ? 2 : 0; });
    }
    R.find = f;
    W.rebake();
    f.side = side;
    R.target = { x: c.x, y: c.y + side * T * 1.5, r: T * 2.2, label: 'the old wall' };
    card(tag + '<h2>Find the way through.</h2><p class="ae-q">' + esc(it.q) + sayBtn(it.q) + '</p><p class="ae-sub">Walk through one doorway.</p>');
    coach(it.together ? '<b>Together:</b> find the root in each word. Which one means "' + esc(it.mean) + '"?' : 'Follow the arrow to <b>the old wall</b>.');
  }
  function tunnelCheck() {
    var f = R.find, it = R.cur; if (!f || f.kind !== 'tunnel' || f.done || R.state === 'miss') return;
    var mi = Math.floor(me.x / T), mj = Math.floor(me.y / T);
    if (mj !== f.row) return;
    var d = f.doors.filter(function (x) { return x.i === mi && x.state !== 'shut'; })[0]; if (!d) return;
    if (d.k === it.ans) {
      f.done = true; d.state = 'open'; snd('grind', 0.6); W.fx('gold', d.x, d.y, 30);
      if (!it.tries) { log(it, d.k, { ok: true }); right(it); } else S.right($('#card'));
      f.cells.forEach(function (i) { W.grid[f.row * AW.NX + i] = W.ch === 1 ? 3 : W.ch === 2 ? 2 : 0; }); W.rebake(); f.sunk = 1;
      banner(it.tries ? 'You fixed it!' : 'The wall opens!', it.w + ': ' + it.root + ' means ' + it.mean + '.'); coach(''); R.target = null; advance();
      return;
    }
    if (it.tries) return;
    var j = B.judgeDoor(it, d.k); log(it, d.k, j);
    d.state = 'shut'; W.grid[f.row * AW.NX + d.i] = 1; W.rebake();
    me.y = (f.row + 0.5) * T + f.side * T * 1.2; me.vx = me.vy = 0; W.cam.shake = 0.4;
    snd('cave', 0.5); W.fx('rock', d.x, d.y, 18); W.fx('dust', d.x, d.y, 24);
    miss(it, j, function () { f.hint = it.ans; f.doors.forEach(function (x) { if (x.k !== it.ans && x.state !== 'shut') { x.state = 'shut'; W.grid[f.row * AW.NX + x.i] = 1; } }); W.rebake(); coach('The way is the glowing doorway: <b>' + esc(it.w) + '</b>.'); });
  }

  /* ---------- 3. the tablet: spell the whole word ---------- */
  function setupTablet(it, tag) {
    var c = W.spot(it.together ? 5 : 8, it.together ? 9 : 15, 1);
    var f = R.find = { kind: 'tablet', x: c.x, y: c.y, mend: 0 };
    W.objs.push({ t: 'plinth', x: c.x, y: c.y, r: 18, solid: true, keep: true, find: f });
    R.target = { x: c.x, y: c.y, r: T * 1.6, label: 'the broken tablet' };
    card(tag + '<h2>Mend the broken tablet.</h2><p class="ae-q">' + esc(it.q) + sayBtn(it.sent.replace('___', 'blank')) + '</p><p class="ae-sub">Walk to it and press <b>Read</b>.</p>');
    coach(it.together ? '<b>Together:</b> walk to the tablet. The root on it is <b>' + esc(it.root) + '</b>: ' + esc(it.mean) + '.' : 'Follow the arrow to <b>the broken tablet</b>.');
  }
  var TOUCH = matchMedia('(pointer:coarse)').matches || innerWidth < 700;
  function openTablet(it) {
    R.panelOpen = true; R.state = R.state === 'fix' ? 'fix' : 'panel'; actBtn(''); coach('');
    var typed = '', pn = $('#panel');
    var draw = function () {
      pn.innerHTML = '<div class="ae-ptitle">The broken tablet</div><p class="ae-pq">' + esc(it.sent).replace('___', '<b class="ae-gap">' + (esc(typed) || '&nbsp;?&nbsp;') + '</b>') + '</p>' +
        '<p class="ae-hint">The root on the stone: <b>' + esc(it.root) + '</b> means ' + esc(it.mean) + '.' + (it.together || R.state === 'fix' ? ' Parts: <b>' + esc(it.parts.join(' + ')) + '</b>' : '') + '</p>' +
        (TOUCH ? '<div class="ae-keys2">' + 'qwertyuiopasdfghjklzxcvbnm'.split('').map(function (k) { return '<button class="ae-k" data-k="' + k + '">' + k + '</button>'; }).join('') + '<button class="ae-k ae-del" data-k="⌫">⌫</button></div>'
          : '<p class="ae-typing">Type the word, then press Enter.</p>') +
        '<button class="st-go ae-carve" id="carve"' + (typed ? '' : ' disabled') + '>Carve it</button>';
      pn.hidden = false;
      pn.querySelectorAll('.ae-k').forEach(function (b) { b.onclick = function () { press(b.dataset.k); }; });
      $('#carve').onclick = function () { carve(); };
    };
    var press = function (k) { if (k === '⌫') typed = typed.slice(0, -1); else if (typed.length < 16) typed += k; snd('type', 0.25); draw(); };
    var carve = function () { if (!typed) return; var v = typed.toLowerCase();
      if (R.state === 'fix') { if (v !== it.w) { coach('Use the parts: <b>' + esc(it.parts.join(' + ')) + '</b>'); typed = ''; draw(); return; } return mended(it, true); }
      var j = B.judgeTyped(it, v); log(it, v, j);
      if (j.ok) return mended(it, false);
      draw(); miss(it, j, function () { R.state = 'fix'; R.panelOpen = true; coach('Type it again, then Carve it.'); draw(); });
    };
    R.panelKey = function (k) { if (/^[a-z]$/i.test(k)) press(k.toLowerCase()); else if (k === 'Backspace') press('⌫'); else if (k === 'Enter') carve(); };
    R.panelApi = { press: press, carve: carve, type: function (s) { s.split('').forEach(press); } };
    draw();
  }
  function mended(it, practice) {
    var pn = $('#panel'); pn.hidden = true; R.panelOpen = false; R.panelKey = null; R.state = 'open'; var f = R.find; f.done = true; f.mend = 0.01;
    if (!practice) right(it); else S.right($('#card'));
    snd('rise', 0.5); later(0.7, function () { snd('stone', 0.6); W.fx('gold', f.x, f.y, 36); });
    banner(practice ? 'You fixed it!' : 'The tablet is whole!', it.parts.join(' + ') + ' = ' + it.w); R.target = null; advance();
  }

  /* ---------- right, wrong, the record ---------- */
  function right(it) {
    if (it.paidOnce) return; it.paidOnce = true;
    S.right($('#card'), { what: it.kind === 'plates' ? 'the door' : it.kind === 'tunnel' ? 'the way' : 'the tablet' });
    var first = !it.tries && !it.model && !it.together && !it.again;
    if (first) { R.first++; R.legFirst[R.leg]++; if (R.charges < 3) R.charges++; }
    if (!it.model && !it.together && !it.again) R.alone++;
    hud(); K.music.level(S.streak);
  }
  function log(it, v, j) { if (it.logged) return; it.logged = true; R.log.push({ kind: it.kind, w: it.w, v: v, ok: j.ok, slip: j.slip || '', first: !it.tries, model: !!it.model, together: !!it.together, again: !!it.again, t: Math.round((R.gt - R.tq) * 10) / 10 }); }
  function miss(it, j, onGo) {
    R.misses++; it.tries++; R.slips[j.slip] = (R.slips[j.slip] || 0) + 1; var was = R.state; R.state = 'miss'; actBtn('');
    if (!it.model && !it.together) { S.wrong($('#card')); if (it.tries === 1 && !it.again) R.retry.push(Object.assign({}, it, { tries: 0, again: true, logged: false, paidOnce: false })); }
    var how = function (h) { var pn = document.createElement('div'); pn.className = 'ae-how'; pn.innerHTML = '<b>How to do it</b><ol>' + B.howTo(it).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol><button class="st-go" id="howok">Got it</button>';
      ui.appendChild(pn); say(B.howTo(it).join(' ')); $('#howok').onclick = function () { pn.remove(); h.close(false); }; };
    var go = function () { if (R.state === 'miss') R.state = was === 'panel' ? 'fix' : 'walk'; onGo && onGo(); hud(); };
    if (K.sameTwice(it.kind + ':' + j.slip, { skill: 'WS.G6.U0' + R.n, line: j.why, onBack: function () { go(); }, fallback: function (done) { how({ close: function () { done(); } }); } })) return;
    K.miss({ line: j.why, host: $('.ae-run'), howTo: how, onGo: go, at: R.panelOpen ? 'top' : undefined });
  }

  /* ---------- a chamber done: its treasure goes home ---------- */
  function legDone() {
    var n = R.leg; R.state = 'legdone'; actBtn(''); coach(''); R.target = null; R.find = null;
    var museum = store.get('museum', {}), gear = store.get('gear', {}), got = R.legFirst[n] >= 3;
    if (got) { museum[R.n + '-' + n] = true; store.set('museum', museum); }
    if (n === 0 && R.legFirst[0] >= 3 && !gear.lantern) { gear.lantern = true; me.lantern = true; store.set('gear', gear); banner('You earned the lantern!', 'It lights more of the tunnels.'); }
    else banner(LEGS[n].name + ': done!', got ? 'You found ' + LEGS[n].treasure + ' for your museum.' : 'On to the next chamber.');
    snd('leg', 0.6); W.fx('confetti', me.x, me.y, 60);
    later(3.2, function () { if (n < 2) startLeg(n + 1); else finish(); });
  }
  function finish() {
    R.state = 'done'; K.music.play('game-music-play'); actBtn(''); W.wind = 0;
    var stars = R.first >= 11 ? 3 : R.first >= 8 ? 2 : 1, best = store.get('best', {}); if (stars > (best[R.n] || 0)) { best[R.n] = stars; store.set('best', best); }
    var gear = store.get('gear', {}); gear.brush = true; var threes = Object.keys(best).filter(function (k) { return best[k] === 3; }).length; if (threes >= 3) gear.gold = true; store.set('gear', gear);
    var fin = S.finish(stars);
    K.payoff({ bg: PIC.end, alt: 'An old clay barrel covered in rows of carved writing', line: stars === 3 ? 'You read the old stones. All 3 stars!' : 'The dig is done. Well read!', stars: stars, go: 'Next',
      onDone: function () {
        ui.innerHTML = '<div class="ae-title"><div class="ae-tcard ae-end"><h1>Dig done</h1>' + fin +
          '<p class="ae-log">Right the first time: <b>' + R.first + '</b> of ' + R.total + '. ' + (gear.gold ? 'Your hat has the gold band.' : 'You earned the brush for your kit.') + '</p>' +
          '<button class="st-go" id="back">Back to the lesson</button><button class="ae-again" id="again">Dig again</button></div></div>';
        $('#back').onclick = function () { K.hush(); window.parent.postMessage('half-done', location.origin); };
        $('#again').onclick = function () { title(); };
        if (!K.fromLesson && window.parent === window) { $('#back').textContent = 'Back to the map'; $('#back').onclick = function () { title(); }; }
      } });
  }

  /* ---------- the action button: one word for what he can do here ---------- */
  function actNow() {
    if (!R || paused || R.panelOpen || /^(miss|model|done|legdone|open)$/.test(R.state)) return '';
    var it = R.cur, f = R.find; if (!it || !f || f.done) return '';
    if (f.kind === 'plates' && onPlate()) return 'Set ' + onPlate().t;
    if (f.kind === 'tablet' && Math.hypot(me.x - f.x, me.y - f.y) < 62) return 'Read';
    return '';
  }
  function act() {
    var a = actNow(); if (!a) return;
    if (/^Set /.test(a)) setPlate(onPlate());
    else if (a === 'Read') { me.vx = me.vy = 0; openTablet(R.cur); }
  }
  function run() { if (!R || R.charges <= 0 || me.run > 0) return; if (nearFind()) { coach('No running here: this is a place to think.'); return; }
    R.charges--; me.run = 2.6; snd('run', 0.45); W.fx('dust', me.x, me.y, 20); hud(); }

  /* ---------- Watch me: the explorer walks to each plate himself ---------- */
  function autoNext() { if (!auto || !R || !R.find) return; var p = auto.plates[0]; if (!p) { auto = null; return; } auto.p = p; auto.path = W.path(me.x, me.y, p.x, p.y) || [{ x: p.x, y: p.y }]; }

  /* ---------- pause ---------- */
  function pause(on) {
    if (!R || R.state === 'done') return; paused = on; K.hush();
    var p = $('#pausecard'); if (p) p.remove();
    if (on) { var d = document.createElement('div'); d.id = 'pausecard'; d.className = 'ae-pausecard'; d.innerHTML = '<div><h2>Paused</h2><p>Take your time.</p><button class="st-go" id="resume">Keep digging</button><button class="ae-again" id="quit">The map</button></div>'; ui.appendChild(d);
      $('#resume').onclick = function () { pause(false); }; $('#quit').onclick = function () { pause(false); title(); }; }
  }

  /* ---------- input ---------- */
  var CODES = { left: ['ArrowLeft', 'KeyA'], right: ['ArrowRight', 'KeyD'], up: ['ArrowUp', 'KeyW'], down: ['ArrowDown', 'KeyS'], slow: ['ShiftLeft', 'ShiftRight'] };
  addEventListener('keydown', function (e) {
    if (R && R.panelOpen && R.panelKey && !paused && !document.querySelector('.gk-miss,.ae-how')) { if (/^[a-z]$/i.test(e.key) || e.key === 'Backspace' || e.key === 'Enter') { R.panelKey(e.key); e.preventDefault(); return; } }
    if (e.code === 'KeyP' || e.code === 'Escape') { if (R && R.state !== 'done') { pause(!paused); e.preventDefault(); } return; }
    if (paused) return;
    if (e.code === 'Space' || e.code === 'KeyE' || e.code === 'Enter' || e.code === 'NumpadEnter') { if (!document.querySelector('.gk-miss,.ae-how,.gk-pay,.gk-open')) { act(); e.preventDefault(); } return; }
    if (e.code === 'KeyT') { run(); return; }
    keys[e.code] = true; if (/^Arrow/.test(e.code)) e.preventDefault();
  });
  addEventListener('keyup', function (e) { keys[e.code] = false; });
  addEventListener('blur', function () { for (var k in keys) keys[k] = false; });
  function wirePad() {
    var j = $('#joy'), kn = $('#knob'); if (!j) return;
    var move = function (e) { var r = j.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = e.clientX - cx, dy = e.clientY - cy, m = Math.hypot(dx, dy), lim = r.width / 2 - 14;
      if (m > lim) { dx *= lim / m; dy *= lim / m; } joy = { x: dx / lim, y: dy / lim }; kn.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; };
    j.addEventListener('pointerdown', function (e) { e.preventDefault(); j.setPointerCapture && j.setPointerCapture(e.pointerId); move(e); });
    j.addEventListener('pointermove', function (e) { if (joy) move(e); });
    var end = function () { joy = null; kn.style.transform = ''; }; j.addEventListener('pointerup', end); j.addEventListener('pointercancel', end);
    $('#brun').onclick = run;
  }
  function input() {
    var I = {}; Object.keys(CODES).forEach(function (k) { I[k] = CODES[k].some(function (c) { return keys[c]; }); });
    if (joy) { I.jx = joy.x; I.jy = joy.y; }
    if (R && (R.panelOpen || /^(miss|legdone|done)$/.test(R.state))) I.lock = true;
    if (auto && R && R.state === 'model') {
      I = {}; var p = auto.path && auto.path[0];
      if (p) { var dx = p.x - me.x, dy = p.y - me.y, d = Math.hypot(dx, dy); if (d < 10) auto.path.shift(); else { I.jx = dx / d * (d < 30 ? 0.5 : 0.75); I.jy = dy / d * (d < 30 ? 0.5 : 0.75); } }
      else if (auto.p && !auto.wait) { auto.wait = true; me.vx = me.vy = 0; later(0.5, function () { if (!auto) return; var q = auto.plates.shift(); auto.wait = false; setPlate(q); if (auto) autoNext(); }); }
    }
    return I;
  }

  /* ---------- the frame ---------- */
  function step(dt) {
    if (!R || paused) { W.update(0, {}); return; }
    R.gt += dt;
    for (var i = R.wait.length - 1; i >= 0; i--) if (R.wait[i].at <= R.gt) { var f = R.wait[i].f; R.wait.splice(i, 1); f(); }
    var I = input(); W.update(dt, I);
    if (R.find && R.find.kind === 'tunnel') tunnelCheck();
    var fnd = R.find, near = fnd && !fnd.done && Math.hypot(me.x - fnd.x, me.y - fnd.y) < T * (fnd.kind === 'tunnel' ? 7 : 4.5);
    W.focus = near ? { x: fnd.x, y: fnd.y } : null; W.camDy = innerWidth < 600 ? 50 : 0;
    W.zoom = R.find && R.find.kind === 'tunnel' && !R.find.done && Math.hypot(me.x - R.find.x, me.y - R.find.y) < T * 7 ? (innerWidth < 600 ? 0.72 : 0.9) : 1;   /* pull back at the old wall: all three doorway words in view */
    var a = actNow(); actBtn(a);
    if (me.run <= 0 && $('#runs em')) hud();
    var b = $('#brun'); if (b) b.disabled = !(R.charges > 0) || me.run > 0 || nearFind();
    if (R.state === 'walk' && me.speed < 4 && !a) R.idle += dt; else R.idle = 0;
    if (R.target && !R.arrived && Math.hypot(me.x - R.target.x, me.y - R.target.y) < R.target.r + 20) { R.arrived = true; var co = $('#coach'); if (co && /Follow the/.test(co.textContent)) coach(''); }
    if (R.idle > 25 && R.target) { R.idle = 0; coach('Follow the gold arrow to <b>' + esc(R.target.label) + '</b>.'); }
    var objs = W.objs; for (var k = 0; k < objs.length; k++) { var o = objs[k]; if (o.open != null && o.open < 1) o.open = Math.min(1, o.open + dt * 0.8); }
    if (R.find && R.find.mend > 0 && R.find.mend < 1) R.find.mend = Math.min(1, R.find.mend + dt * 1.2);
    setLoop('game-sfx-wind', W.calm ? 0 : R.leg === 2 ? 0.22 : R.leg === 0 ? 0.08 : 0);
  }

  /* ---------- the game's own drawings on the dig ---------- */
  function stoneText(g, x, y, t, size, col) { g.font = '900 ' + size + 'px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillText(t, x + 1, y + 2); g.fillStyle = col || '#3a2410'; g.fillText(t, x, y); }
  W.drawUnder = function (g) {
    if (!R || !R.find) return; var f = R.find, it = R.cur;
    if (f.kind === 'plates') f.plates.forEach(function (p) {
      var pulse = 0.5 + 0.5 * Math.sin(W.t * 5), on = me && Math.hypot(me.x - p.x, me.y - p.y) < 26;
      g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.arc(p.x + 3, p.y + 4, 27, 0, 7); g.fill();
      var gr = g.createRadialGradient(p.x - 8, p.y - 8, 3, p.x, p.y, 26); gr.addColorStop(0, p.glow === 1 ? '#fff2b0' : '#e9d3a5'); gr.addColorStop(1, p.glow === 1 ? '#e0b030' : p.glow === -1 ? '#9c8060' : '#bf9d6a'); g.fillStyle = gr; g.beginPath(); g.arc(p.x, p.y, 25, 0, 7); g.fill();
      g.strokeStyle = p.hint ? 'rgba(255,214,70,' + (0.5 + 0.5 * pulse) + ')' : on ? '#fff' : 'rgba(90,60,25,.6)'; g.lineWidth = p.hint || on ? 4 : 2; g.beginPath(); g.arc(p.x, p.y, p.hint ? 29 + pulse * 3 : 25, 0, 7); g.stroke();
      stoneText(g, p.x, p.y + 1, p.t, p.t.length > 5 ? 13 : 16, p.glow === -1 ? '#6b5a48' : '#3a2410'); });
    if (f.kind === 'tunnel') f.doors.forEach(function (d) {
      var x = d.x, y = d.y, hint = f.hint === d.k, pulse = 0.5 + 0.5 * Math.sin(W.t * 5);
      if (d.state === 'shut') { g.fillStyle = '#5a3d27'; for (var r = 0; r < 6; r++) { g.beginPath(); g.arc(x - 14 + (r % 3) * 14, y - 8 + Math.floor(r / 3) * 16, 10, 0, 7); g.fill(); } return; }
      g.fillStyle = d.state === 'open' ? 'rgba(255,214,90,.35)' : 'rgba(20,12,6,.55)'; g.fillRect(x - T / 2 + 4, y - T / 2, T - 8, T);
      g.fillStyle = '#b58b5c'; g.fillRect(x - T / 2 - 6, y - T / 2 - 4, 10, T + 8); g.fillRect(x + T / 2 - 4, y - T / 2 - 4, 10, T + 8);
      var lx = x, ly = y + f.side * T * 0.95, wv = Math.max(76, d.w.length * 9.5 + 18);
      g.fillStyle = hint ? 'rgba(255,214,70,' + (0.75 + 0.25 * pulse) + ')' : '#d9bf8f'; g.strokeStyle = '#6d4c2c'; g.lineWidth = 2; g.beginPath(); g.rect(lx - wv / 2, ly - 13, wv, 26); g.fill(); g.stroke();
      stoneText(g, lx, ly + 1, d.w, 14); });
  };
  W.drawOver = function (g) {
    if (!R) return;
    W.objs.forEach(function (o) {
      if (o.t === 'seal') { var x = o.x, y = o.y, op = o.open || 0;
        g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.arc(x + 5, y + 7, 24, 0, 7); g.fill();
        g.fillStyle = '#8a6a44'; g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill();
        g.save(); g.translate(x, y); g.rotate(op * 2.2); g.globalAlpha = 1 - op * 0.85;
        g.fillStyle = '#c9a777'; g.beginPath(); g.arc(0, 0, 20, 0, 7); g.fill(); g.strokeStyle = '#5c3f22'; g.lineWidth = 2; for (var a = 0; a < 6.28; a += 1.05) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 18, Math.sin(a) * 18); g.stroke(); }
        g.restore(); g.globalAlpha = 1; if (op > 0) { g.fillStyle = 'rgba(255,220,120,' + op * 0.6 + ')'; g.beginPath(); g.arc(x, y, 12 + op * 10, 0, 7); g.fill(); } }
      if (o.t === 'plinth') { var px = o.x, py = o.y, m = o.find.mend || 0;
        g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(px - 20, py - 14, 46, 36); g.fillStyle = '#a7835a'; g.fillRect(px - 24, py - 18, 48, 36); g.fillStyle = '#c9a777'; g.fillRect(px - 20, py - 14, 40, 28);
        var gap = (1 - m) * 7; g.fillStyle = '#7d6247'; g.fillRect(px - 17 - gap, py - 11 - gap * 0.4, 16, 22); g.fillRect(px + 1 + gap, py - 11 + gap * 0.3, 16, 22);
        g.strokeStyle = 'rgba(40,25,10,.6)'; g.lineWidth = 1; for (var l = 0; l < 4; l++) { g.beginPath(); g.moveTo(px - 14 - gap, py - 6 + l * 5); g.lineTo(px - 4 - gap, py - 6 + l * 5); g.moveTo(px + 4 + gap, py - 6 + l * 5); g.lineTo(px + 14 + gap, py - 6 + l * 5); g.stroke(); }
        if (m >= 1) { g.strokeStyle = 'rgba(255,214,70,.8)'; g.lineWidth = 3; g.strokeRect(px - 19, py - 13, 38, 26); } }
    });
    if (R.target) { var t = R.target, k = 0.5 + 0.5 * Math.sin(W.t * 4); g.strokeStyle = 'rgba(255,214,70,' + (0.35 + 0.4 * k) + ')'; g.lineWidth = 3; g.setLineDash([10, 8]); g.beginPath(); g.arc(t.x, t.y, t.r * (0.9 + 0.1 * k), 0, 7); g.stroke(); g.setLineDash([]); }
  };
  W.drawScreen = function (g) {
    if (!R || !R.target || paused) return; var t = R.target, p = W.toScreen(t.x, t.y), q = W.toScreen(me.x, me.y);
    var a = Math.atan2(p.y - q.y, p.x - q.x), d = Math.hypot(p.x - q.x, p.y - q.y); if (d < 90) return;
    var ax = q.x + Math.cos(a) * 52, ay = q.y + Math.sin(a) * 52;
    g.save(); g.translate(ax, ay); g.rotate(a); g.fillStyle = '#ffd54a'; g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(16, 0); g.lineTo(-8, -11); g.lineTo(-3, 0); g.lineTo(-8, 11); g.closePath(); g.fill(); g.stroke(); g.restore();
  };
  function lightsNow() { var L = []; if (!R || !R.find) return L; var f = R.find;
    if (f.kind === 'tunnel') f.doors.forEach(function (d) { L.push({ x: d.x, y: d.y + f.side * T * 0.9, r: 120, a: 0.9 }); });
    else L.push({ x: f.x, y: f.y, r: 190, a: 0.9 });
    return L; }
  function frame(t) {
    var dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
    if (!window.__aeManual) step(dt);
    W.extraLights = lightsNow(); W.render();
    requestAnimationFrame(frame);
  }

  /* ---------- for the tests (v2/tests/ancient.js) ---------- */
  window.__anc = { W: W, B: B, get R() { return R; }, step: function (s) { var n = Math.round(s / 0.05); for (var i = 0; i < n; i++) step(0.05); },
    state: function () { if (!R) return null; return { leg: R.leg, k: R.k, state: R.state, cur: R.cur, find: R.find, x: me.x, y: me.y, speed: me.speed, run: me.run, act: actNow(), first: R.first, misses: R.misses, charges: R.charges, panel: !!R.panelOpen, log: R.log, paused: paused, target: R.target, total: R.total, n: R.n }; },
    keys: keys, act: act, run: run, pause: pause, panel: function () { return R && R.panelApi; }, title: title };
  S.mount({ grower: { label: 'Finds', slots: 14 }, key: 'ancient' });
  title(); requestAnimationFrame(frame);
})();
