/* v2/app/games/speedway/game.js: SPEEDWAY ARENA, the play (seat ADV-SPEEDWAY, 2026-12-25; GAMES-2-REBUILD.md adventure #15:
   "Speedway Arena: Ground/flight racing multiplayer mode: math/spelling powers mastery-earned boosts; private teacher-approved lesson
   choice, fair competition.").
   A hover-craft race down a mountain road drawn in depth (a projected road with curves and hills, the library's race panoramas behind,
   trees, rocks and flags along it). Every question is three gates across the road, the answer and two look-alikes on their boards;
   he steers (one lane at a time) into the gate he chooses. A right gate gives a boost; a wrong one gives none (no other penalty), and
   its own short line. So the only way ahead is right answers.
     ONE RACER: his set, Watch me and Together gates on the warm-up road, a rolling start, 10 race gates (the pace adjusts every 3:
       closer gates after 3 right, more room after a slip), then a cool-down lap of the kinds he missed (practice, unpaid). He races
       the ghost of his own best. Paid by the stage like every game: STAGE.right / STAGE.wrong only.
     TWO RACERS ON ONE CHROMEBOOK: split screen; each picks his own set (a teacher may limit the list: ?sets=times,spell), steers with
       his own keys (A D / the arrows) or his own buttons, and sees only his own gates. Same road, same gate places, same speed: fair.
       A friendly race: no money (the stage pays the boy who is signed in, and a race for two is not his alone).
   The same slip twice shows How to do it on his side (the race does not stop for it). Pause: P or Esc. Test: node v2/tests/speedway.js */
(function () {
  'use strict';
  var S = window.STAGE, K = window.GKIT, B = window.SPEEDBANK;
  var $ = function (q) { return document.querySelector(q); };
  var Q = new URLSearchParams(location.search);
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var PIC = { gate: '/pics/game-race-gate.webp', arch: '/pics/game-race-finish-arch.webp', trophy: '/pics/game-race-trophy.webp',
    peak: '/pics/game-race-pano-peak.webp', meadow: '/pics/game-race-pano-meadow.webp', canyon: '/pics/game-race-pano-canyon.webp', coast: '/pics/game-race-pano-coast.webp',
    hvRed: '/pics/game-hover-red-back.webp', hvLeft: '/pics/game-hover-red-left.webp', hvRight: '/pics/game-hover-red-right.webp', hvBoost: '/pics/game-hover-red-boost.webp', hvBlue: '/pics/game-hover-blue-back.webp' };
  var SND = { click: 'game-sfx-click', lane: 'sfx-whoosh-2', boost: 'sfx-whoosh', ok: 'royal-code-right', miss: 'game-sfx-soft-miss', bell: 'sfx-bell-2', go: 'sfx-fanfare-1', big: 'sfx-fanfare-3' };
  /* (named so v2/build.js copies them: /sounds/game-sfx-click.mp3 /sounds/sfx-whoosh-2.mp3 /sounds/sfx-whoosh.mp3 /sounds/royal-code-right.mp3 /sounds/game-sfx-soft-miss.mp3
     /sounds/sfx-bell-2.mp3 /sounds/sfx-fanfare-1.mp3 /sounds/sfx-fanfare-3.mp3 /sounds/game-music-boss.mp3) */
  var snd = function (n, v) { K.sound(SND[n] || n, v == null ? 0.6 : v); };
  var say = function (t) { try { S.speak(t); } catch (e) {} };
  var cv = $('#world'), g = cv.getContext('2d'), ui = $('#ui');
  var W = 0, H = 0, DPR = 1, lowQ = false;
  var store = { get: function (k, d) { try { var v = localStorage.getItem('speedway-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('speedway-' + k, JSON.stringify(v)); } catch (e) {} } };
  var img = {}; Object.keys(PIC).forEach(function (k) { var im = new Image(); im.onload = function () { /* the sky above the picture takes the picture's own top colour, so there is no seam */
    try { var c = document.createElement('canvas'); c.width = 32; c.height = 2; var cx = c.getContext('2d'); cx.drawImage(im, 0, 0, im.naturalWidth, 4, 0, 0, 32, 2); var d = cx.getImageData(0, 0, 32, 1).data, r = 0, gg = 0, b = 0; for (var i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; } im._top = 'rgb(' + Math.round(r / 32) + ',' + Math.round(gg / 32) + ',' + Math.round(b / 32) + ')'; } catch (e) {} };
    im.src = PIC[k]; img[k] = im; });
  function phone() { return W <= 760; }
  function isTouch() { return matchMedia('(pointer:coarse)').matches || W <= 760; }
  function resize() { DPR = Math.min(2, window.devicePixelRatio || 1) * (lowQ ? 0.7 : 1); W = innerWidth; H = innerHeight; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); layout(); }
  addEventListener('resize', function () { resize(); });

  /* ================= the road: segments with curve and height ================= */
  var SEG = 200, RW = 2000, CAMH = 1000, DEPTH = 1 / Math.tan(50 * Math.PI / 180), DRAW = 140, LANES = [-0.66, 0, 0.66];
  var track = [], theme = 'peak', THEMES = {
    peak: { sky: ['#6fa8dc', '#cfe6f7'], grass: ['#5c9a3c', '#558f37'], rumble: ['#c0392b', '#f2f2f2'], road: ['#7b7b7b', '#757575'], prop: 'pine', fog: '#cfe6f7' },
    meadow: { sky: ['#e9b26a', '#f6dca8'], grass: ['#7aa64a', '#71993f'], rumble: ['#c0392b', '#f2f2f2'], road: ['#857a6a', '#7e7364'], prop: 'oak', fog: '#f6dca8' },
    canyon: { sky: ['#e08a4e', '#f5c99a'], grass: ['#c27a48', '#b87043'], rumble: ['#7d3a2a', '#e8d2b0'], road: ['#8a6e58', '#836852'], prop: 'rock', fog: '#f5c99a' },
    coast: { sky: ['#4f9fd8', '#bfe3f5'], grass: ['#6aa14a', '#629645'], rumble: ['#2d6fd1', '#f2f2f2'], road: ['#7b7b7b', '#757575'], prop: 'flag', fog: '#bfe3f5' } };
  var ease = function (a, b, t) { return a + (b - a) * ((-Math.cos(t * Math.PI) / 2) + 0.5); };
  function addRoad(enter, hold, leave, curve, dy) {
    var y0 = track.length ? track[track.length - 1].y2 : 0, y1 = y0 + dy * SEG, n = enter + hold + leave;
    for (var i = 0; i < n; i++) { var c = i < enter ? ease(0, curve, i / enter) : i < enter + hold ? curve : ease(curve, 0, (i - enter - hold) / leave);
      var ya = ease(y0, y1, i / n), yb = ease(y0, y1, (i + 1) / n), k = track.length; track.push({ i: k, curve: c, y1: ya, y2: yb, props: [] }); } }
  function build() {
    track = []; var r = function (a, b) { return a + Math.random() * (b - a); };
    addRoad(10, 40, 10, 0, 0);
    while (track.length < 3200) { var pick = Math.floor(Math.random() * 5);
      if (pick === 0) addRoad(30, 50, 30, 0, r(-20, 20));
      else if (pick === 1) addRoad(30, 60, 30, r(2, 4.5) * (Math.random() < 0.5 ? 1 : -1), r(-30, 30));
      else if (pick === 2) { addRoad(20, 30, 20, 3, 0); addRoad(20, 30, 20, -3, r(-15, 15)); }
      else if (pick === 3) addRoad(40, 40, 40, 0, r(30, 60) * (Math.random() < 0.5 ? 1 : -1));
      else addRoad(25, 40, 25, r(-2, 2), r(-10, 10)); }
    var T = THEMES[theme];
    track.forEach(function (s, i) { if (i % 9 === 0) s.props.push({ k: T.prop, x: (Math.random() < 0.5 ? -1 : 1) * r(1.35, 2.6), s: r(0.8, 1.3) }); if (i % 23 === 5) s.props.push({ k: 'flag', x: Math.random() < 0.5 ? -1.25 : 1.25, s: 1 }); });
  }
  var segAt = function (z) { return track[Math.max(0, Math.min(track.length - 1, Math.floor(z / SEG)))]; };

  /* ================= racers ================= */
  var R = null, paused = false, timers = [], gt = 0, last = 0, keys = {};
  function later(sec, fn) { timers.push({ t: gt + sec, fn: fn }); }
  var CRUISE = 2700, WARM = 2000, BOOST = 1.5, GATES = 10;
  function racer(id, set, color) { return { id: id, set: set, color: color, z: 0, v: 0, x: LANES[1], lane: 1, boost: 0, wob: 0, gi: -1, gates: [], cur: null, right: 0, first: 0, misses: 0, slips: {}, log: [], start: null, fin: null, note: null, how: null, retry: [], streak: 0, hints: 0, helped: 0, trail: [], ghost: null }; }
  /* the gates of one racer: Watch me, Together (before the start line), the race, then (one racer) the cool-down practice */
  function plan(P, gap) {
    var items = B.deal(P.set, GATES), wm = B.deal(P.set, 1)[0], tg = B.deal(P.set, 1)[0]; wm.model = true; tg.coach = true;
    P.gates = [{ z: 75 * SEG, it: wm }, { z: 75 * SEG + gap * SEG, it: tg }];
    R.startZ = 75 * SEG + gap * SEG + 45 * SEG;
    items.forEach(function (it, i) { P.gates.push({ z: R.startZ + (i + 1) * gap * SEG, it: it, race: true }); });
    R.finZ = R.startZ + (GATES + 1) * gap * SEG; P.gi = 0; P.cur = P.gates[0];
  }

  /* ================= title: one racer or two, and each one's set ================= */
  var allowed = (Q.get('sets') || '').split(',').filter(function (x) { return B.sets.some(function (s) { return s.id === x; }); });
  var SETS = allowed.length ? B.sets.filter(function (s) { return allowed.indexOf(s.id) >= 0; }) : B.sets;
  function title() {
    K.hush(); R = null; paused = false; timers.length = 0; layout();
    var best = store.get('best', {}) || {}, mode = phone() ? 'solo' : (Q.get('two') === '1' ? 'duo' : 'solo'), pick = [SETS[0].id, SETS[Math.min(1, SETS.length - 1)].id];
    var setList = function (p) { return '<div class="sw-sets" role="radiogroup" aria-label="Racer ' + (p + 1) + ' skill">' + SETS.map(function (s) { return '<button class="sw-set' + (pick[p] === s.id ? ' on' : '') + '" data-p="' + p + '" data-s="' + s.id + '" role="radio" aria-checked="' + (pick[p] === s.id) + '"><b>' + esc(s.name) + '</b><span>' + esc(s.grade) + (best[s.id] ? ' \u00b7 best ' + best[s.id].toFixed(1) + ' s' : '') + '</span></button>'; }).join('') + '</div>'; };
    var paint = function () {
      ui.innerHTML = '<div class="sw-title"><div class="sw-tcard"><h1>Speedway Arena</h1><p class="sw-tline">Three gates, one right answer. Steer into it for a boost. Only right answers make you faster.</p>' +
        (phone() ? '' : '<div class="sw-modes" role="radiogroup" aria-label="How many racers"><button class="sw-mode' + (mode === 'solo' ? ' on' : '') + '" data-m="solo" role="radio" aria-checked="' + (mode === 'solo') + '"><b>One racer</b><span>Race your own best</span></button><button class="sw-mode' + (mode === 'duo' ? ' on' : '') + '" data-m="duo" role="radio" aria-checked="' + (mode === 'duo') + '"><b>Two racers</b><span>One Chromebook, a friendly race</span></button></div>') +
        '<div class="sw-cols' + (mode === 'duo' ? ' two' : '') + '"><div><p class="sw-who"><i class="sw-dot red"></i>' + (mode === 'duo' ? 'Red racer: <b>A D</b> to steer' : 'Your skill') + '</p>' + setList(0) + '</div>' +
        (mode === 'duo' ? '<div><p class="sw-who"><i class="sw-dot blue"></i>Blue racer: <b>\u2190 \u2192</b> to steer</p>' + setList(1) + '</div>' : '') + '</div>' +
        '<button class="st-go" id="go">Race</button><p class="sw-keys">' + (mode === 'duo' ? 'Red: A D steer, W keeps the lane. Blue: \u2190 \u2192 steer, \u2191 keeps the lane. Same road, same speed. No money in a race for two.' : '<span>\u2190 \u2192</span> steer into your answer · <span>\u2191</span> keep your lane · <span>H</span> hint · <span>P</span> pause') + '</p></div></div>';
      ui.querySelectorAll('.sw-mode').forEach(function (b) { b.onclick = function () { mode = b.dataset.m; snd('click', 0.4); paint(); }; });
      ui.querySelectorAll('.sw-set').forEach(function (b) { b.onclick = function () { pick[+b.dataset.p] = b.dataset.s; snd('click', 0.4); paint(); }; });
      $('#go').onclick = function () { snd('click', 0.4); var go = function () { begin(mode, pick.slice()); }; if (Q.get('skipopen') === '1' || window.__speedSeen) go(); else opening(go); };
    };
    paint(); theme = 'peak'; build();
  }
  function opening(go) {
    window.__speedSeen = true;
    var me = { pic: PIC.hvRed, alt: 'The racer from behind in his red and white hover craft', side: 'center', h: 46 };
    K.opening({ title: 'Speedway Arena', music: 'game-music-boss', scenes: [
      { bg: PIC.peak, line: 'The race road runs over the snowy mountains.', alt: 'Snowy mountain peaks over green fields', who: [me] },
      { bg: PIC.canyon, line: 'Three gates cross the road. One answer is right.', alt: 'Red canyon cliffs under a blue sky', who: [{ pic: PIC.hvLeft, alt: 'The racer banking left in his hover craft', side: 'center', h: 46 }] },
      { bg: PIC.coast, line: 'Fly through the right gate for a boost. Ready?', alt: 'Green cliffs and a waterfall over the sea', who: [{ pic: PIC.hvBoost, alt: 'The racer at full boost, gold jets behind his hover craft', side: 'center', h: 46 }] }], onDone: go });
  }

  /* ================= a race ================= */
  function begin(mode, sets) {
    timers.length = 0; paused = false; var pz = $('#pause'); if (pz) pz.remove();
    theme = ['peak', 'meadow', 'canyon', 'coast'][Math.floor(Math.random() * 4)]; build();
    R = { mode: mode, t: 0, raceT: 0, phase: 'warm', gap: mode === 'duo' ? 100 : 95, racers: [], done: false, startZ: 0, finZ: 0, gapLog: [] };
    R.racers.push(racer(0, sets[0], 'red')); if (mode === 'duo') R.racers.push(racer(1, sets[1] || sets[0], 'blue'));
    R.racers.forEach(function (P, i) { plan(P, R.gap); P.x = mode === 'duo' ? LANES[i ? 2 : 0] : LANES[1]; P.lane = mode === 'duo' ? (i ? 2 : 0) : 1; });
    if (mode === 'duo') { var g0 = R.racers[0].gates, g1 = R.racers[1].gates; g1.forEach(function (gg, i) { gg.z = g0[i].z; }); }
    if (mode === 'solo') { S.mount({ grower: { label: 'Gates', slots: GATES }, key: 'speedway-' + sets[0] }); var gh = store.get('ghost-' + sets[0], null); if (gh && gh.length) R.racers[0].ghost = gh; }
    ui.innerHTML = '<div class="sw-run' + (mode === 'duo' ? ' duo' : '') + '">' + (mode === 'solo' ? '<div id="hud"></div>' : '') + '<button class="sw-pause" id="pz" aria-label="Pause">\u23f8</button>' +
      R.racers.map(function (P) { return '<div class="sw-view" id="v' + P.id + '"><div class="sw-card" id="c' + P.id + '"></div><div class="sw-info" id="i' + P.id + '"></div><div class="sw-note" id="n' + P.id + '" hidden></div>' +
        '<div class="sw-pad"><button class="sw-pb" data-p="' + P.id + '" data-d="-1" aria-label="steer left">\u25c0</button><button class="sw-pb" data-p="' + P.id + '" data-d="1" aria-label="steer right">\u25b6</button></div></div>'; }).join('') + '</div>';
    $('#pz').onclick = function () { pause(true); };
    ui.querySelectorAll('.sw-pb').forEach(function (b) { b.addEventListener('pointerdown', function (e) { e.preventDefault(); steer(R.racers[+b.dataset.p], +b.dataset.d); }); });
    if (mode === 'solo') { var h = $('#hud'); h.innerHTML = S.hud(); S.wire(); }
    K.music.play('game-music-boss'); K.music.level(0); layout();
    R.racers.forEach(function (P) { show(P); });
  }
  var views = [];
  function layout() { var n = R ? R.racers.length : 1; views = []; for (var i = 0; i < n; i++) views.push({ x: i * W / n, y: 0, w: W / n, h: H }); }
  function steer(P, d) { if (!P || paused || !P.cur || P.cur.it.model) return; P.chose = true; var l = Math.max(0, Math.min(2, P.lane + d)); if (l !== P.lane) { P.lane = l; snd('lane', 0.25); } paintCard(P); }
  /* a board tapped on the card (or 1 2 3, or Up / W to keep his lane): that is his choice too */
  function pickLane(P, l) { if (!P || paused || !P.cur || P.cur.it.model) return; P.chose = true; if (l !== P.lane) { P.lane = l; snd('lane', 0.25); } paintCard(P); }

  /* the card on his side: what the next gate asks, and its three boards in lane order */
  function show(P) {
    var gg = P.cur; if (!gg) return paintCard(P); var it = gg.it; P.tq = R.t; P.hinted = false; P.chose = false;
    if (gg.race && R.mode === 'solo' && !it.practice) S.item(); if (it.practice && R.mode === 'solo') { S.item(); S.miss = true; }
    paintCard(P); if (R.mode === 'solo') say(it.say || it.q);
    if (it.model) { var st = B.watch(it), k = 0; var nx = function () { if (!R || P.cur !== gg) return; coachLine(P, '<b>Watch me. ' + (k + 1) + ' of 3:</b> ' + esc(st[k])); if (R.mode === 'solo') say(st[k]); if (k === 2) P.lane = it.ans; k++; if (k < 3) later(2.2, nx); }; nx(); }
    else if (it.coach) coachLine(P, '<span class="sw-tog">Together</span> ' + esc(B.howTo(it)[0]) + ' Now you steer.');
  }
  function paintCard(P) {
    var c = $('#c' + P.id); if (!c) return; var gg = P.cur;
    if (!gg) { c.innerHTML = P.fin != null ? '<p class="sw-tag">Finished</p><p class="sw-q">' + fmtT(P.fin) + '</p>' : ''; return; }
    var it = gg.it, n = P.gates.filter(function (x) { return x.race; }).indexOf(gg);
    var tag = it.model ? 'Watch me' : it.coach ? 'Together' : it.practice ? 'Practice' : 'Gate ' + (n + 1) + ' of ' + GATES;
    c.innerHTML = '<p class="sw-tag' + (it.model ? ' w' : it.coach ? ' t' : '') + '">' + tag + '</p><p class="sw-q">' + esc(it.q) + (it.set === 'spell' ? '' : ' = ?') + '</p>' +
      (it.set === 'spell' ? '<p class="sw-say">Which spelling is right? <button class="sw-hear" aria-label="Hear the word">\ud83d\udd0a</button></p>' : '') +
      '<div class="sw-lanes' + (P.chose || it.model ? ' picked' : '') + '">' + it.opts.map(function (o, i) { return '<span data-l="' + i + '" class="' + (P.lane === i ? 'on' : '') + '">' + esc(o.s) + '</span>'; }).join('') + '</div><div class="sw-coach" id="k' + P.id + '"></div>';
    var hb = c.querySelector('.sw-hear'); if (hb) hb.onclick = function () { say(it.word); }; c.querySelectorAll('.sw-lanes span').forEach(function (sp) { sp.onclick = function () { pickLane(P, +sp.dataset.l); }; });
    if (P.coach) coachLine(P, P.coach);
  }
  function coachLine(P, h) { P.coach = h; var k = $('#k' + P.id); if (k) { k.innerHTML = h || ''; k.hidden = !h; } }
  function note(P, h, kind) { var n = $('#n' + P.id); if (!n) return; n.className = 'sw-note ' + (kind || ''); n.innerHTML = h; n.hidden = false; clearTimeout(n._t); n._t = setTimeout(function () { n.hidden = true; }, kind === 'how' ? 6000 : 2400); }

  /* he passes a gate: the lane he is in IS his answer */
  function pass(P, gg) {
    var it = gg.it, i = P.lane;
    /* he never chose: no answer. Nothing is paid and nothing is guessed for him; the gate comes back on the cool-down lap */
    if (!it.model && !P.chose) { P.log.push({ set: it.set, k: it.k, ok: false, first: false, race: !!gg.race, model: false, coach: !!it.coach, practice: !!it.practice, helped: !!P.hinted, slip: 'none', none: true, sec: +(R.t - P.tq).toFixed(1) });
      P.streak = 0; P.wob = 0.6; P.none = (P.none || 0) + 1; snd('miss', 0.3); if (gg.race && R.mode === 'solo') { S.miss = true; S.wrong($('#c' + P.id)); }
      if (gg.race && P.retry.length < 3 && !P.retry.some(function (x) { return x.k === it.k; })) { var a0 = B.again(it); a0.practice = true; P.retry.push(a0); }
      note(P, '<b>Steer into a gate to answer.</b> ' + esc(B.shown(it)), 'miss'); P.gi++; P.cur = P.gates[P.gi] || null; P.coach = null; show(P); return; }
    var j = B.judge(it, i), first = !it.tries && !it.model && !it.coach && !it.practice && !P.hinted;
    P.log.push({ set: it.set, k: it.k, ok: !!j.ok, first: first && !!j.ok, race: !!gg.race, model: !!it.model, coach: !!it.coach, practice: !!it.practice, helped: !!P.hinted, slip: j.slip || null, sec: +(R.t - P.tq).toFixed(1) });
    var card = $('#c' + P.id);
    if (j.ok) { P.boost = 2.2; snd('boost', 0.45); snd('ok', 0.4);
      if (gg.race) { P.right++; if (first) { P.first++; P.streak++; if (R.mode === 'solo') { S.right(card, { what: 'the gate' }); if (P.streak % 3 === 0 && P.hints < 2) { P.hints++; note(P, '<b>Hint earned!</b> Press H on a hard gate.', 'good'); } } } else { P.streak = 0; if (R.mode === 'solo') S.right(card, { what: 'the gate' }); } }
      else if (it.coach && R.mode === 'solo') S.note && S.note('Together, right!', card, 'right');
      if (!gg.race || !first) note(P, '<b>Yes!</b> ' + esc(B.shown(it)), 'good'); else note(P, '<b>Boost!</b> ' + esc(B.shown(it)), 'good');
    } else {
      it.tries = (it.tries || 0) + 1; P.misses += gg.race ? 1 : 0; P.streak = 0; P.slips[j.slip] = (P.slips[j.slip] || 0) + 1; P.wob = 0.6; snd('miss', 0.5);
      if (gg.race && R.mode === 'solo') S.wrong(card);
      if (gg.race && P.retry.length < 3 && !P.retry.some(function (x) { return x.k === it.k; })) { var a = B.again(it); a.practice = true; P.retry.push(a); }
      if (P.slips[j.slip] === 2) { note(P, '<b>How to do it</b><ol>' + B.howTo(it).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>', 'how'); P.howShown = (P.howShown || 0) + 1; }
      else note(P, esc(j.why) + ' <b>' + esc(B.shown(it)) + '</b>', 'miss');
    }
    P.gi++; P.cur = P.gates[P.gi] || null; P.coach = null; show(P);
  }
  function hint() { var P = R && R.mode === 'solo' && R.racers[0]; if (!P || !P.hints || !P.cur || !P.cur.race || P.hinted || paused) return; P.hints--; P.hinted = true; P.helped++; S.miss = true; snd('lane', 0.4);
    coachLine(P, '\ud83d\udca1 ' + esc(B.howTo(P.cur.it)[0]) + ' <small>(This gate now counts as helped.)</small>'); }

  /* ================= the step ================= */
  function step(dt) {
    if (paused || !R) return; gt += dt; R.t += dt;
    for (var i = 0; i < timers.length; i++) if (timers[i].t <= gt) { var f = timers[i].fn; timers.splice(i, 1); i--; f(); }
    R.racers.forEach(function (P) {
      if (P.fin != null && P.z > R.endZ(P)) { P.v *= Math.pow(0.3, dt); }
      else { var tv = (P.z < R.startZ ? WARM : CRUISE) * (P.boost > 0 ? BOOST : 1) * (P.wob > 0 ? 0.92 : 1); P.v += (tv - P.v) * Math.min(1, dt * (P.boost > 0 ? 3 : 1.2)); }
      P.boost -= dt; P.wob -= dt;
      var z0 = P.z; P.z += P.v * dt; P.x += (LANES[P.lane] - P.x) * Math.min(1, dt * 8);
      if (z0 < R.startZ && P.z >= R.startZ) { P.start = R.t; if (P.id === 0) { snd('go', 0.5); document.querySelectorAll('.sw-note').forEach(function (x) { x.hidden = true; }); banner('Go!'); } }
      if (P.cur && P.z >= P.cur.z) pass(P, P.cur);
      if (P.fin == null && P.z >= R.finZ) { P.fin = R.t - P.start; snd('big', 0.5); finishOne(P); }
      if (P.start != null && P.fin == null && Math.floor(R.t * 4) !== Math.floor((R.t - dt) * 4)) P.trail.push(Math.round(P.z - R.startZ));
      var gh = P.ghost; if (gh && P.start != null) P.ghostZ = R.startZ + (gh[Math.min(gh.length - 1, Math.floor((R.t - P.start) * 4))] || 0);
    });
    /* the pace adjusts every 3 race gates (one racer only: two racers keep the same gates) */
    if (R.mode === 'solo') { var P0 = R.racers[0], rg = P0.log.filter(function (x) { return x.race; }); if (rg.length && rg.length % 3 === 0 && R.paced !== rg.length) { R.paced = rg.length; var ok3 = rg.slice(-3).filter(function (x) { return x.ok && !x.helped; }).length;
      var ng = ok3 === 3 ? Math.max(70, R.gap - 10) : ok3 <= 1 ? Math.min(130, R.gap + 15) : R.gap; if (ng !== R.gap) { var d = ng - R.gap; R.gap = ng; P0.gates.forEach(function (gg) { if (gg.race && gg.z > P0.z + 30 * SEG) gg.z += d * SEG * (P0.gates.filter(function (x) { return x.race && x.z <= gg.z && x.z > P0.z + 30 * SEG; }).length); }); R.finZ = P0.gates[P0.gates.length - 1].z + R.gap * SEG; }
      R.gapLog.push(R.gap); } }
    if (Math.random() < dt * 3) info();
  }
  function info() { if (!R) return; R.racers.forEach(function (P) { var el = $('#i' + P.id); if (!el) return; var tm = P.start != null ? (P.fin != null ? P.fin : R.t - P.start) : 0, place = '';
    if (R.mode === 'duo') { var o = R.racers[1 - P.id]; place = (P.fin != null && (o.fin == null || P.fin <= o.fin)) || (P.fin == null && o.fin == null && P.z >= o.z) ? '1st' : '2nd'; }
    var togo = Math.max(0, Math.round((R.finZ - P.z) / SEG / 10)) * 10;
    el.innerHTML = '<span>\u23f1 ' + fmtT(tm) + '</span>' + (place ? '<span>' + place + '</span>' : '') + '<span>\u2705 ' + P.right + '/' + GATES + '</span>' + (P.z < R.startZ ? '<span>Warm-up</span>' : '<span>' + togo + ' m to go</span>') + (R.mode === 'solo' && P.hints ? '<span>\ud83d\udca1 ' + P.hints + '</span>' : ''); }); }
  function fmtT(t) { return (t || 0).toFixed(1) + ' s'; }
  function banner(a, b) { document.querySelectorAll('.sw-banner').forEach(function (x) { x.remove(); }); var d = document.createElement('div'); d.className = 'sw-banner'; d.innerHTML = '<b>' + esc(a) + '</b>' + (b ? '<span>' + esc(b) + '</span>' : ''); ui.appendChild(d); setTimeout(function () { d.remove(); }, 1600); }

  /* ================= the end ================= */
  function finishOne(P) {
    if (R.mode === 'solo') { var set = P.set, best = store.get('best', {}) || {}; P.newBest = !best[set] || P.fin < best[set]; if (P.newBest) { best[set] = P.fin; store.set('best', best); store.set('ghost-' + set, P.trail); }
      /* the cool-down lap: a fresh gate of each kind he missed (practice, unpaid) */
      if (P.retry.length) { var z = R.finZ; P.retry.forEach(function (it, i) { P.gates.push({ z: z + (i + 1) * 70 * SEG, it: it }); }); P.cur = P.gates[P.gi] || null; banner('Cool-down lap', 'One more of each you missed'); show(P); R.endZ = function () { return P.gates[P.gates.length - 1].z + 10 * SEG; }; later(0.2, function wait() { if (P.cur) return later(0.4, wait); endRace(); }); }
      else { R.endZ = function () { return R.finZ; }; later(1.5, endRace); }
    } else { R.endZ = function () { return R.finZ; }; banner(P.color === 'red' ? 'Red finishes!' : 'Blue finishes!'); P.cur = null; paintCard(P);
      if (R.racers.every(function (x) { return x.fin != null; })) later(1.5, endRace); else if (!R.cap) { R.cap = true; later(25, function () { if (!R.done) endRace(); }); } }
  }
  function endRace() {
    if (!R || R.done) return; R.done = true; K.music.play(null);
    var P = R.racers[0], pct = P.first / GATES, st = pct >= 0.85 ? 3 : pct >= 0.6 ? 2 : 1;
    window.__speedEnd = { mode: R.mode, racers: R.racers.map(function (x) { return { set: x.set, fin: x.fin, right: x.right, first: x.first, misses: x.misses, helped: x.helped, slips: Object.assign({}, x.slips), log: x.log.slice(), newBest: !!x.newBest }; }), gaps: R.gapLog.slice(), stars: st };
    if (R.mode === 'solo') K.payoff({ bg: PIC[theme], alt: 'The race road at the finish', who: [{ pic: PIC.hvBoost, alt: 'The racer in his hover craft, jets glowing', side: 'center', h: 46 }], line: (P.newBest ? 'A new best: ' : 'Finished: ') + fmtT(P.fin) + '. ' + P.first + ' of ' + GATES + ' gates right.', stars: st, go: 'Next', onDone: function () { endCard(st); } });
    else endCard(0);
  }
  function endCard(st) {
    var lesson = Q.get('from') === 'lesson', P = R.racers[0];
    var line = function (x) { return '<p class="sw-tline"><i class="sw-dot ' + x.color + '"></i>' + (x.fin != null ? fmtT(x.fin) : 'still racing') + ' \u00b7 ' + x.right + ' of ' + GATES + ' gates right' + (Object.keys(x.slips).length ? ' \u00b7 practise: ' + esc(Object.keys(x.slips).map(slipName).join(', ')) : '') + '</p>'; };
    var win = R.mode === 'duo' ? (function () { var a = R.racers[0], b = R.racers[1]; if (a.fin == null && b.fin == null) return 'A tie!'; if (b.fin == null || (a.fin != null && a.fin < b.fin)) return 'Red wins!'; if (a.fin == null || b.fin < a.fin) return 'Blue wins!'; return 'A tie!'; })() : null;
    ui.innerHTML = '<div class="sw-title"><div class="sw-tcard"><img class="sw-trophy" src="' + PIC.trophy + '" alt="A gold trophy cup"><h1>' + (win || (P.newBest ? 'New best!' : 'Finished!')) + '</h1>' + (R.mode === 'solo' ? S.finish(st) : '') + R.racers.map(line).join('') +
      (R.mode === 'duo' ? '<p class="sw-keys">Both racers answered their own gates. Every boost was a right answer.</p>' : '') +
      (lesson ? '<button class="st-go" id="back">Back to the lesson</button><button class="sw-plain" id="again">Race again</button>' : '<button class="st-go" id="again">Race again</button><button class="sw-plain" id="home">Change racers</button>') + '</div></div>';
    $('#again').onclick = function () { begin(R.mode, R.racers.map(function (x) { return x.set; })); };
    if ($('#home')) $('#home').onclick = title;
    if ($('#back')) $('#back').onclick = function () { K.hush(); window.parent.postMessage('half-done', location.origin); };
  }
  function slipName(s) { return { off: 'counting carefully', one: 'doubles', sub: 'plus or take away', ten: 'the tens', add: 'plus or take away', flip: 'take away to 10 first', next: 'the right number of groups', swap: 'what to divide by', ie: 'i and e', silent: 'silent letters', double: 'double letters', tricky: 'tricky words' }[s] || s; }

  /* ================= drawing: one view per racer ================= */
  function draw() {
    g.setTransform(DPR, 0, 0, DPR, 0, 0); g.fillStyle = '#222'; g.fillRect(0, 0, W, H);
    if (!R) { drawView({ x: 0, y: 0, w: W, h: H }, { z: (gt * 1500) % ((track.length - DRAW - 2) * SEG), x: 0, color: 'red', v: 1500, boost: 0 }, null, true); return; }
    views.forEach(function (vw, i) { drawView(vw, R.racers[i], R.racers[1 - i] || null, false); });
    if (views.length === 2) { g.fillStyle = '#111'; g.fillRect(W / 2 - 2, 0, 4, H); }
  }
  function project(p, camX, camY, camZ, vw) { var cz = p.z - camZ; if (cz <= 1) cz = 1; var sc = DEPTH / cz; return { x: Math.round(vw.x + vw.w / 2 + sc * (p.x - camX) * vw.w / 2), y: Math.round(vw.y + vw.h / 2 - sc * (p.y - camY) * vw.h / 2), w: Math.round(sc * RW * vw.w / 2), sc: sc }; }
  function drawView(vw, P, O, idle) {
    var T = THEMES[theme], t = gt; g.save(); g.beginPath(); g.rect(vw.x, vw.y, vw.w, vw.h); g.clip();
    var hz = vw.y + vw.h * 0.5;
    var sk = g.createLinearGradient(0, vw.y, 0, hz); sk.addColorStop(0, T.sky[0]); sk.addColorStop(1, T.sky[1]); g.fillStyle = sk; g.fillRect(vw.x, vw.y, vw.w, vw.h);
    var base = segAt(P.z), camZ = P.z - DEPTH * CAMH * 0.9, camY = CAMH + (base.y1 + (base.y2 - base.y1) * ((P.z % SEG) / SEG)), camX = P.x * RW;
    /* the panorama: it slides with the curves */
    P.sky = (P.sky || 0) + (base.curve * (P.v || 0) / 9000); var im = img[theme]; if (im && im.complete && im.naturalWidth) { var ph = vw.h * 0.42, pw = ph * im.naturalWidth / im.naturalHeight, off = ((P.sky * 40) % (pw * 2) + pw * 2) % (pw * 2), py = hz - ph * 0.85;
      if (im._top) { g.fillStyle = im._top; g.fillRect(vw.x, vw.y, vw.w, py - vw.y + 2); }
      for (var x = vw.x - off; x < vw.x + vw.w; x += pw * 2) { g.drawImage(im, x, py, pw, ph); g.save(); g.translate(x + pw * 2, py); g.scale(-1, 1); g.drawImage(im, 0, 0, pw, ph); g.restore(); } }
    /* the road, near to far, clipped by hills */
    var maxy = vw.y + vw.h, dx = -(base.curve * ((P.z % SEG) / SEG)), xx = 0, list = [], s0 = base.i;
    for (var n = 0; n < DRAW; n++) { var seg = track[s0 + n]; if (!seg) break;
      var p1 = project({ x: xx, y: seg.y1, z: seg.i * SEG }, camX, camY, camZ, vw), p2 = project({ x: xx + dx, y: seg.y2, z: (seg.i + 1) * SEG }, camX, camY, camZ, vw);
      xx += dx; dx += seg.curve; seg._p1 = p1; seg._p2 = p2; seg._clip = maxy;
      if (seg.i * SEG - camZ <= DEPTH || p2.y >= maxy || p2.y >= p1.y) { list.push(seg); continue; }
      var alt = Math.floor(seg.i / 3) % 2, fogA = Math.min(1, n / DRAW) * 0.85;
      g.fillStyle = T.grass[alt]; g.fillRect(vw.x, p2.y, vw.w, p1.y - p2.y + 1);
      quad(p1.x, p1.y, p1.w * 1.12, p2.x, p2.y, p2.w * 1.12, T.rumble[alt]); quad(p1.x, p1.y, p1.w, p2.x, p2.y, p2.w, T.road[alt]);
      if (alt) { quad(p1.x - p1.w * 0.33, p1.y, p1.w * 0.02, p2.x - p2.w * 0.33, p2.y, p2.w * 0.02, '#eee'); quad(p1.x + p1.w * 0.33, p1.y, p1.w * 0.02, p2.x + p2.w * 0.33, p2.y, p2.w * 0.02, '#eee'); }
      if (fogA > 0.05) { g.globalAlpha = fogA * fogA; g.fillStyle = T.fog; g.fillRect(vw.x, p2.y, vw.w, p1.y - p2.y + 1); g.globalAlpha = 1; }
      maxy = p2.y; list.push(seg); }
    /* the start line, the finish arch, the gates, the props, the other kart, the ghost: far to near */
    for (var k = list.length - 1; k >= 0; k--) { var sg = list[k], q = sg._p1; if (sg.i * SEG - camZ <= DEPTH * 1.2) continue;
      sg.props.forEach(function (pr) { prop(pr, q.x + q.sc * pr.x * RW * vw.w / 2, q.y, q.sc * vw.w / 2, sg._clip); });
      if (!idle && R && Math.floor(R.startZ / SEG) === sg.i) stripe(q, '#fff');
      if (!idle && R && Math.floor(R.finZ / SEG) === sg.i) { var ai = img.arch; if (ai.complete && ai.naturalWidth) { var aw = q.w * 2.7, ah = aw * ai.naturalHeight / ai.naturalWidth; if (q.y - ah < sg._clip) g.drawImage(ai, q.x - aw / 2, q.y - ah * 0.98, aw, ah); } }
      if (!idle) P.gates.forEach(function (gg, gi) { if (gi < P.gi || Math.floor(gg.z / SEG) !== sg.i) return; gate(gg, q, vw, P, gi === P.gi); });
      if (O && O.z > P.z && Math.floor(O.z / SEG) === sg.i) kart(q.x + q.sc * (O.x * RW - 0) * vw.w / 2 - 0, q.y, q.sc * vw.w / 2 * 520, O.color, O.boost > 0, 1);
      if (P.ghostZ && P.ghostZ > P.z + 200 && Math.floor(P.ghostZ / SEG) === sg.i) kart(q.x, q.y, q.sc * vw.w / 2 * 520, 'ghost', false, 0.4); }
    /* his own kart, from behind */
    var kw = Math.min(vw.w * 0.17, 150), bob = Math.sin(t * 20) * (P.v > 100 ? 1 : 0) + (P.wob > 0 ? Math.sin(t * 40) * 3 : 0);
    kart(vw.x + vw.w / 2, vw.y + vw.h - (isTouch() ? 100 : 30) + bob, kw, P.color, P.boost > 0, 1, true, LANES[P.lane] - P.x);
    if (P.boost > 0) { g.strokeStyle = 'rgba(255,255,255,' + (0.25 * Math.min(1, P.boost)).toFixed(2) + ')'; g.lineWidth = 2; for (var s = 0; s < 14; s++) { var ang = s / 14 * 6.283 + t, r1 = vw.w * 0.25, r2 = vw.w * 0.7; g.beginPath(); g.moveTo(vw.x + vw.w / 2 + Math.cos(ang) * r1, hz + Math.sin(ang) * r1 * 0.6); g.lineTo(vw.x + vw.w / 2 + Math.cos(ang) * r2, hz + Math.sin(ang) * r2 * 0.6); g.stroke(); } }
    g.restore();
  }
  function quad(x1, y1, w1, x2, y2, w2, c) { g.fillStyle = c; g.beginPath(); g.moveTo(x1 - w1, y1 + 1); g.lineTo(x2 - w2, y2 - 1); g.lineTo(x2 + w2, y2 - 1); g.lineTo(x1 + w1, y1 + 1); g.closePath(); g.fill(); }
  function stripe(q, c) { var w = q.w, n = 12; for (var i = 0; i < n; i++) { g.fillStyle = i % 2 ? '#222' : c; g.fillRect(q.x - w + i * 2 * w / n, q.y - Math.max(2, q.sc * 4000), 2 * w / n, Math.max(2, q.sc * 4000)); } }
  /* three gates across the road, each board carrying one answer; the board of his lane glows on the gate he is coming to */
  function gate(gg, q, vw, P, next) {
    var gi = img.gate; if (!gi.complete || !gi.naturalWidth) return; var it = gg.it, gw = q.w * 0.62, gh = gw * gi.naturalHeight / gi.naturalWidth;
    if (gh < 6) return;
    for (var l = 0; l < 3; l++) { var cx = q.x + LANES[l] * q.w, top = q.y - gh * 0.97;
      g.drawImage(gi, cx - gw / 2, top, gw, gh);
      var fs = Math.max(6, gw * 0.15 * (it.set === 'spell' ? Math.min(1, 7 / Math.max(5, it.opts[l].s.length)) : 1)); if (fs > 7) { g.fillStyle = '#3a2410'; g.font = '900 ' + Math.round(fs) + 'px Andika, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(it.opts[l].s, cx, top + gh * 0.33); g.textBaseline = 'alphabetic'; }
      if (next && P.lane === l) { g.strokeStyle = 'rgba(255,230,90,.9)'; g.lineWidth = Math.max(2, gw * 0.03); g.strokeRect(cx - gw * 0.24, top + gh * 0.22, gw * 0.48, gh * 0.22); } }
  }
  function prop(pr, x, y, sc, clip) { var s = sc * pr.s; if (s < 0.02) return; var h;
    if (pr.k === 'pine') { h = 2400 * s; if (y - h > clip) return; g.fillStyle = '#5a3d22'; g.fillRect(x - 60 * s, y - 500 * s, 120 * s, 500 * s); g.fillStyle = '#2f6a3a'; for (var i = 0; i < 3; i++) { g.beginPath(); g.moveTo(x - (700 - i * 160) * s, y - (400 + i * 600) * s); g.lineTo(x, y - (1200 + i * 600) * s); g.lineTo(x + (700 - i * 160) * s, y - (400 + i * 600) * s); g.fill(); } if (theme === 'peak') { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x - 150 * s, y - 2100 * s); g.lineTo(x, y - 2400 * s); g.lineTo(x + 150 * s, y - 2100 * s); g.fill(); } }
    else if (pr.k === 'oak') { g.fillStyle = '#5a3d22'; g.fillRect(x - 70 * s, y - 900 * s, 140 * s, 900 * s); g.fillStyle = '#4f8a3a'; [[0, -1500, 700], [-450, -1150, 480], [450, -1150, 480]].forEach(function (c) { g.beginPath(); g.arc(x + c[0] * s, y + c[1] * s, c[2] * s, 0, 7); g.fill(); }); }
    else if (pr.k === 'rock') { g.fillStyle = '#a5583a'; g.beginPath(); g.moveTo(x - 600 * s, y); g.lineTo(x - 450 * s, y - 1500 * s); g.lineTo(x + 300 * s, y - 1700 * s); g.lineTo(x + 600 * s, y); g.fill(); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(x, y - 1650 * s, 300 * s, 1650 * s); }
    else { g.fillStyle = '#ddd'; g.fillRect(x - 20 * s, y - 1600 * s, 40 * s, 1600 * s); g.fillStyle = (Math.floor(x) % 2) ? '#c0392b' : '#2d6fd1'; g.beginPath(); g.moveTo(x + 20 * s, y - 1600 * s); g.lineTo(x + 520 * s + Math.sin(gt * 4) * 30 * s, y - 1450 * s); g.lineTo(x + 20 * s, y - 1300 * s); g.fill(); } }
  /* a hover racer seen from behind (library cut-outs): his own banks left and right as he changes lane and shows its jets on a boost;
     the rival (blue) and his ghost use the plain view. It floats: a bob, a glow and a shadow on the road under it. */
  function kart(x, y, w, color, boost, alpha, own, tilt) {
    if (w < 4) return; var key = color === 'blue' ? 'hvBlue' : own && boost ? 'hvBoost' : own && tilt > 0.08 ? 'hvRight' : own && tilt < -0.08 ? 'hvLeft' : 'hvRed', im = img[key];
    if (!im || !im.complete || !im.naturalWidth) im = img.hvRed; if (!im || !im.complete || !im.naturalWidth) return;
    var h = w * im.naturalHeight / im.naturalWidth, lift = w * (0.07 + Math.sin(gt * 5 + x * 0.01) * 0.015);
    g.save(); g.globalAlpha = alpha;
    g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(x, y, w * 0.42, w * 0.06, 0, 0, 7); g.fill();
    var gl = g.createRadialGradient(x, y - lift * 0.4, 0, x, y - lift * 0.4, w * 0.45); gl.addColorStop(0, boost ? 'rgba(255,210,90,.45)' : 'rgba(90,220,255,.35)'); gl.addColorStop(1, 'rgba(90,220,255,0)'); g.fillStyle = gl; g.fillRect(x - w * 0.5, y - lift - w * 0.2, w, w * 0.4);
    if (color === 'ghost') { g.globalAlpha = alpha * 0.8; g.filter = 'grayscale(0.6) brightness(1.25)'; }
    g.drawImage(im, x - w / 2, y - lift - h, w, h); g.filter = 'none';
    g.restore();
  }

  /* ================= pause and keys ================= */
  function pause(on) {
    if (!R || R.done || on === paused) return; paused = on; var p = $('#pause'); if (p) p.remove(); keys = {};
    if (on) { p = document.createElement('div'); p.id = 'pause'; p.className = 'sw-pausebox';
      p.innerHTML = '<div class="sw-tcard"><h1>Paused</h1><p class="sw-tline">The racers wait.</p><button class="st-go" id="resume">Race on</button>' +
        '<label class="sw-calm"><input type="checkbox" id="calm"' + (K.still() ? ' checked' : '') + '> Calm (less shaking and sparkles)</label><button class="sw-plain" id="quit">Change racers</button></div>';
      ui.appendChild(p); $('#resume').onclick = function () { pause(false); }; $('#quit').onclick = function () { paused = false; title(); }; $('#calm').onchange = function (e) { K.still(e.target.checked); };
      try { speechSynthesis.cancel(); } catch (e) {} }
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(true); });
  addEventListener('keydown', function (e) {
    if (e.code === 'KeyP' || e.code === 'Escape') { if (R && !R.done) { pause(!paused); e.preventDefault(); } return; }
    if (paused || !R || R.done || e.repeat) return;
    var duo = R.mode === 'duo', P0 = R.racers[0], P1 = R.racers[1];
    if (e.code === 'KeyA') { steer(P0, -1); e.preventDefault(); } else if (e.code === 'KeyD') { steer(P0, 1); e.preventDefault(); }
    else if (e.code === 'ArrowLeft') { steer(duo ? P1 : P0, -1); e.preventDefault(); } else if (e.code === 'ArrowRight') { steer(duo ? P1 : P0, 1); e.preventDefault(); }
    else if (e.code === 'KeyH' && !duo) hint();
    else if (e.code === 'KeyW') { pickLane(P0, P0.lane); e.preventDefault(); } else if (e.code === 'ArrowUp') { var Pu = duo ? P1 : P0; pickLane(Pu, Pu.lane); e.preventDefault(); }
    else if (!duo && /^Digit[123]$/.test(e.code)) pickLane(P0, +e.code.slice(5) - 1);
  });
  function frame(ts) { var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts; if (!window.__speedManual) { if (R) step(dt); else gt += dt; }
    var t0 = performance.now(); draw(); var dd = performance.now() - t0; frame.slow = (frame.slow || 0) * 0.95 + (dd > 12 ? 1 : 0) * 0.05; if (!lowQ && frame.slow > 0.6) { lowQ = true; resize(); }
    requestAnimationFrame(frame); }
  window.__speed = { begin: begin, title: title, hint: hint, steer: function (i, d) { steer(R && R.racers[i], d); }, step: function (sec) { var n = Math.ceil(sec / 0.05); for (var i = 0; i < n; i++) step(0.05); },
    state: function () { return R && { mode: R.mode, t: R.t, gap: R.gap, startZ: R.startZ, finZ: R.finZ, done: R.done, paused: paused, gaps: R.gapLog.slice(),
      racers: R.racers.map(function (P) { return { chose: !!P.chose, none: P.none || 0, set: P.set, z: P.z, v: P.v, lane: P.lane, x: P.x, boost: P.boost, gi: P.gi, right: P.right, first: P.first, misses: P.misses, hints: P.hints, helped: P.helped, start: P.start, fin: P.fin, slips: Object.assign({}, P.slips), log: P.log.length, ghost: !!P.ghost, ghostZ: P.ghostZ || 0,
        cur: P.cur && { z: P.cur.z, race: !!P.cur.race, model: !!P.cur.it.model, coach: !!P.cur.it.coach, practice: !!P.cur.it.practice, ans: P.cur.it.ans, k: P.cur.it.k, set: P.cur.it.set, q: P.cur.it.q, opts: P.cur.it.opts.map(function (o) { return o.s; }) } }; }) }; } };
  resize(); title(); requestAnimationFrame(frame);
})();
