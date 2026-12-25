/* v2/app/games/bakery/ride.js: THE DELIVERY RUN (seat G-BAKE, MONDAY section 2 "GAME LOOP FIRST": "a real normal racing game, not a quiz with effects").
   BEFORE: the morning ended with the delivery bike riding by on its own for 1.4 s (autopilot). NOW HE RIDES IT.
   Tzvi Hirsch's delivery bike down Glen Avenue before Shabbos. Real continuous input: three lanes he steers between (Up / Down, W / S, tap a
   lane), pedal hard or brake (hold Right / Left, D / A), hop over a plank (Space, swipe up). The street changes as he goes (house fronts,
   a cat that wanders across, a plank in a lane, the sky turning gold toward candle lighting). Ten families wait along the street, one
   in each lane, each holding the label of the order they are waiting for. The box in his basket shows a cake with its dark part.
   THE SKILL IS THE ROUTE: he rides into the lane of the family whose label names the dark part. The other two labels are the real naming
   mistakes (BAKEBANK.rush: the light pieces counted, the whole, the wrong size of piece, top and bottom swapped, the cut lines counted).
   A right first try: the box flies to them and a tailwind every 3 in a row (a real speed and time advantage). A miss: "Not ours!", the
   coaching line for that mistake, a wobble, and the same box rides on to the next families (new places). Two misses on one box: the bike
   stops before the next families and waits ("Take your time"); the race clock stops while it waits. Every 4 answers the pace moves up
   (3-4 right) or down (0-1 right); "Stop at each family" turns the speed pressure off. His best time is the record to beat (a see-through
   bike), the stars are only for first-try right answers (time never stands in for the math).
   Only BAKEBANK.judgeRush says right or wrong. The stage pays (server rates, preview here) only for right answers.
   PICTURES (all from art/, code adds only movement, light and sparks): bake-bike, game-e4-housefront-1/2/3, game-e4-front-post,
   game-e4-front-print, game-e4-sign-bakery, game-tex-cobble, game-e5-family, game-e4-reb-tzvi, bk-tzvi-stand, game-e4-baker,
   kabc-pic-cats-cut, game-e5-crate-front, g4-bake-roll-top, bake-shabbos-street. SOUNDS: game-music-city, game-music-boss, sfx-whoosh-2,
   game-jingle-start, game-sfx-crystal, game-sfx-soft-miss, sfx-streak-3, game-sfx-stone-2, game-jingle-summit. */
(function () {
  'use strict';
  var B = window.BAKEBANK, S = window.STAGE, K = window.GKIT, $ = function (q) { return document.querySelector(q); };
  var GOAL = 10, Q = new URLSearchParams(location.search), FROM = Q.get('from') === 'lesson', TEST = +(window.BK_RIDE_SPEED || 1);
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var IMG = {}; function img(n) { if (!IMG[n]) { IMG[n] = new Image(); IMG[n].src = '/pics/' + n + '.webp'; } return IMG[n]; }
  var HOUSES = ['game-e4-housefront-1', 'game-e4-housefront-2', 'game-e4-front-post', 'game-e4-housefront-3', 'game-e4-front-print'];
  var PEOPLE = ['game-e5-family', 'game-e4-reb-tzvi', 'bk-tzvi-stand', 'game-e4-baker'];
  var CATCH = ['Still warm! Thank you!', 'Just in time for Shabbos!', 'Zeidy will love it!', 'Exactly what we ordered!', 'Fair pieces! Yasher koach!', 'Mmm, honey cake!'];
  var NOPE = ['Not ours!', 'Not our order!', 'That is not what we asked for!'];
  var BUMP = { cat: ['Mrrrow! The cat wins.', 'The cat is not in a hurry!', 'Watch the cat!'], plank: ['Bump! Hop over the plank next time.', 'Oof! A plank!', 'Bumpy!'] };
  var TR = { left: 'counting the light pieces', whole: 'the whole cake', size: 'the wrong size of piece', flip: 'top and bottom swapped', rest: 'the bottom without the dark pieces', lines: 'counting the cut lines', other: 'another number',
    bottom: 'changing only the bottom', top: 'changing only the top', add: 'adding to the top and the bottom', near: 'a miscount', trays: 'counting the trays as the top', one: 'one tray, not all of them', fewer: 'fewer pieces', same: 'the same as your box', bigbottom: 'a bigger bottom (smaller pieces)', posts: 'counting the posts, not the jumps', uneq: 'pieces that are not the same size', count: 'the wrong number of pieces', back: 'counting from the 1 end' };
  /* step 7: what each level asks (BAKEBANK.ride) */
  var ASK = { name: 'Ride into the lane of the family with the label for your box.', equal: 'Ride to the family whose order is the same amount as your box.', wholes: 'Ride to the family whose order is every piece in your trays.', more: 'Ride to the family who ordered more than your box.', fair: 'Ride to the pie that is fair for them: equal pieces, one for each.', line: 'At each block, move along the block to your order and drop the box there.' },
    KIND = { B2: 'fair', B3: 'line', B3B: 'equal', B3C: 'wholes', B3D: 'more' };
  var SHORT = 'Bottom: count all the pieces. Top: count the dark ones. Then tap that family.';
  var HOW = ['Count all the equal pieces: that is the bottom (the name of the piece).', 'Count the dark pieces: that is the top.', 'Ride to the family whose label says it.'];
  var BEST = {}; try { BEST = JSON.parse(localStorage.getItem('bk-ride') || '{}'); } catch (e) {}
  var STOPPREF = false; try { STOPPREF = localStorage.getItem('bk-ride-stop') === '1'; } catch (e) {}
  var G = null, H = null, ENDKD = null;   /* G: the run; H: the page's helpers (game.js) */
  function calm() { return !!(K && K.still && K.still()) || (S.calm && S.calm()); }
  function snd(n, v) { if (K) K.sound(n, v || 0.5); }

  /* ---------- the layout (side view: the houses at the back, the street in 3 lanes, lane 0 is the far one) ---------- */
  function layout() { var c = G.cv, W = c.clientWidth, Hh = c.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, G.q ? 1.5 : 1);
    c.width = Math.round(W * dpr); c.height = Math.round(Hh * dpr); G.cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var ph = W < 700, top = Hh * (ph ? 0.36 : 0.47), bot = Hh * (ph ? 0.74 : 0.96), lh = (bot - top) / 3;
    G.L = { W: W, H: Hh, ph: ph, top: top, bot: bot, lh: lh, bx: W * (ph ? 0.06 : 0.14), hh: Math.min(top * 0.82, lh * 2.6), lane: function (i) { return top + lh * (i + 0.5); } };
    G.L.bw = G.L.lh * (ph ? 1.45 : 1.5) * 800 / 600; G.L.gap = Math.max(W * (ph ? 1.9 : 1.25), 560); }

  /* ---------- a run ---------- */
  function start(lv, helpers) {
    H = helpers || H; var l = B.by[lv]; if (!l) return H.map();
    if (G) stop(); if (ENDKD) { removeEventListener('keydown', ENDKD); ENDKD = null; }
    S.mount({ grower: { label: 'Deliveries', slots: GOAL }, key: 'bakery' }); H.resetFx();
    $('#ui').innerHTML = '<div class="bk-play bk-ride" id="play"><canvas class="bk-rcv" id="rcv" aria-label="Glen Avenue: your bike, three lanes, and the families waiting with their order labels"></canvas>' +
      '<div class="bk-fx" id="fx" aria-hidden="true"></div><div id="rsigns" class="bk-rsigns"></div>' +
      '<div class="bk-top"><div id="hud"></div><div class="bk-tag bk-rtag" id="tag"><span>' + esc(l.name) + '</span> · <b id="rn">0</b>/' + GOAL + ' · <b id="rclock">0.0</b> s <i id="rvs"></i></div></div>' +
      '<div class="bk-rbox" id="rbox"><span>In your basket</span><div class="bk-rbm" id="rmodel"></div></div>' +
      '<p class="bk-hint bk-rhint" id="rhint"></p><div class="bk-rcount" id="rcount" aria-live="polite"></div>' +
      '<div class="bk-rctl"><button class="bk-plain bk-rpz" id="rpause" type="button" aria-label="Pause (P)"><i class="bk-rpzi"></i>Pause</button><button class="bk-gold bk-rdrop" id="rdrop" type="button" style="display:none">Drop it here</button><button class="bk-plain bk-rjump" id="rjump" type="button">Hop</button><button class="bk-plain" id="rstop" type="button" aria-pressed="' + STOPPREF + '">' + (STOPPREF ? 'Ride on its own' : 'Stop at each family') + '</button></div></div>';
    G = { lv: lv, l: l, cv: $('#rcv'), cx: null, q: 1, t: 0, dist: 0, v: 0, lane: 1, y: 1, air: 0, vy: 0, hop: 0, pedal: 0, brake: 0, boost: 0, bump: 0, wob: 0,
      rows: [], haz: [], fly: [], acted: false, paused: false, lineRow: null, lpos: 0, lx: 0, got: 0, firsts: 0, streak: 0, miss: 0, misses: 0, traps: {}, taps: [], pace: 1, adapt: [], r: null, waiting: false, mode: 'count',
      bag: [], splits: [], said: {}, raf: 0, last: 0, keys: {}, stopPref: STOPPREF, fps: [], seed: 0, people: shuf(PEOPLE), catch: shuf(CATCH) };
    G.cx = G.cv.getContext('2d'); layout(); H.hud();
    ['bake-bike', 'game-tex-cobble', 'kabc-pic-cats-cut', 'game-e5-crate-front', 'g4-bake-roll-top', 'game-e4-sign-bakery'].concat(HOUSES, PEOPLE).forEach(img);
    $('#rstop').onclick = function () { G.stopPref = !G.stopPref; try { localStorage.setItem('bk-ride-stop', G.stopPref ? '1' : '0'); } catch (e) {}
      this.textContent = G.stopPref ? 'Ride on its own' : 'Stop at each family'; this.setAttribute('aria-pressed', G.stopPref); this.blur(); };
    $('#rjump').onclick = function () { jump(); this.blur(); };
    $('#rpause').onclick = function () { pause(true); };
    $('#rdrop').onclick = function () { drop(); this.blur(); };
    wire(); newBox(); spawnRow(G.L.gap * 0.95); spawnHaz();
    if (K) K.music.play(l.boss ? 'game-music-boss' : 'game-music-city');
    var first = !(BEST[lv] && BEST[lv].t);
    var ask = l.boss ? 'Read your basket each time: name it, the same amount, whole trays, more, or a spot on the block.' : ASK[KIND[lv] || 'name'];
    hint(first ? ask : 'Beat your best time: ' + secs(BEST[lv].t) + ' s.');
    S.speak(first ? 'The Delivery Run! ' + ask : 'Ride! Beat your best time.');
    countdown(); G.last = 0; G.raf = requestAnimationFrame(loop);
  }
  function stop() { if (!G) return; cancelAnimationFrame(G.raf); if (G.off) G.off(); G = null; }
  function countdown() { var n = 3, el = $('#rcount'), fast = TEST > 1;
    (function show() { if (!G) return; el.textContent = n > 0 ? n : 'GO!'; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); snd(n > 0 ? 'sfx-whoosh-2' : 'game-jingle-start', n > 0 ? 0.3 : 0.6);
      if (n > 0) { n--; setTimeout(show, fast ? 60 : 650); return; } G.mode = 'play'; setTimeout(function () { if (el) el.textContent = ''; }, 500); })(); }

  /* the box in his basket: a fresh cake each time a box goes out (BAKEBANK.rush: the right label and the real look-alikes) */
  function newBox() { var was = G.r && G.r.kind, r = G.r = B.ride ? B.ride(G.lv) : B.rush(G.lv), m = $('#rmodel'), sp = $('#rbox > span'); G.miss = 0; S.item();
    if (sp) sp.textContent = r.kind === 'fair' ? 'Share it fairly' : r.kind === 'line' ? 'Drop it at' : r.kind === 'equal' ? 'Same amount as' : r.kind === 'more' ? 'Ride to MORE than' : 'In your basket';
    if (G.l.boss && was && was !== r.kind) hint(ASK[r.kind || 'name']);   /* the Erev Shabbos rush: say when the kind of box changes */
    if (r.model === 'fair') m.innerHTML = '<b class="bk-rfrac">' + r.d + '</b><b class="bk-rshow">' + esc(r.who) + ' share one pie</b>';
    else if (r.model === 'line') m.innerHTML = '<b class="bk-rfrac">' + esc(r.right) + '</b><b class="bk-rshow">of the block</b>';
    else if (r.model === 'trays') { var t = ''; for (var j = 0; j < r.w; j++) t += H.bar('ridebar' + j, r.d, r.d, false); m.innerHTML = '<div class="bk-trays n' + r.w + '">' + t + '</div><b class="bk-rshow">' + esc(r.show) + '</b>'; }
    else if (r.model === 'pie') { var st = Math.floor(Math.random() * r.d); m.innerHTML = H.pieSvg('ridepie', r.d);
      [].forEach.call(m.querySelectorAll('.bk-pc'), function (p, i) { if ((i - st + r.d) % r.d < r.k) p.classList.add('dark'); }); }
    else m.innerHTML = H.bar('ridebar', r.d, r.k, false) + (r.kind === 'more' ? '<b class="bk-rshow">Your box: ' + esc(r.show) + '</b>' : '');
    var b = $('#rbox'); b.classList.remove('bk-in'); void b.offsetWidth; b.classList.add('bk-in'); }
  /* the right lane: random each row, never the same lane 3 rows running (rev2: a shuffled bag of 3 gave away the last lane of each group) */
  function rightLane() { var h = G.lanesHist || (G.lanesHist = []), l;
    do { l = Math.floor(Math.random() * 3); } while (h.length >= 2 && h[h.length - 1] === l && h[h.length - 2] === l);
    h.push(l); return (G.lastRight = l); }
  function spawnRow(x) { if (G.r && G.r.kind === 'line') { var lr = { x: x, lanes: [], done: false, box: G.r, line: true }; G.rows.push(lr); return lr; }
    var r = G.r, rl = rightLane(), prop = function (t) { var m = /^(\d+)\/(\d+)$/.exec(t); return (!m || +m[1] < +m[2]) === rp; }, rp = !/^(\d+)\/(\d+)$/.test(r.right) || +r.right.split('/')[0] < +r.right.split('/')[1], looks = shuf(r.looks).sort(function (a, b) { return prop(b.t) - prop(a.t); }).slice(0, 2), labels = [], li = 0, row = { x: x, lanes: [], done: false, box: r, shul: G.got === GOAL - 1 };
    for (var i = 0; i < 3; i++) labels.push(i === rl ? r.right : looks[li] ? looks[li++].t : null);   /* rev2: looks with the top smaller than the bottom come first, so 'skip the top-heavy labels' is no shortcut */
    labels.forEach(function (t, i) { var el = null;
      var wrap = null;   /* the slot moves with the street; the label inside it can shake or glow without losing its place */
      if (t != null) { wrap = document.createElement('div'); wrap.className = 'bk-rslot'; el = document.createElement('button'); el.type = 'button'; el.className = 'bk-rsign'; el.dataset.t = t; if (r.kind === 'fair') { el.className += ' pie'; el.innerHTML = pieSign(t); el.setAttribute('aria-label', 'Lane ' + (i + 1) + ': ' + pieSay(t)); }
        else { el.textContent = t; el.setAttribute('aria-label', 'Lane ' + (i + 1) + ': the family waiting for ' + t); }
        el.onclick = function () { steer(i); if (G.waiting) go(); }; wrap.appendChild(el); $('#rsigns').appendChild(wrap); }
      row.lanes.push({ t: t, el: el, wrap: wrap, who: G.people[(G.seed++ + i) % G.people.length] }); });
    G.rows.push(row); return row; }
  function spawnHaz() { var last = G.rows[G.rows.length - 1], prev = G.rows[G.rows.length - 2], x0 = prev ? prev.x : G.dist + G.L.W * 0.2, x1 = last.x;
    if (G.got >= GOAL - 1 && !prev) return;
    var kind = Math.random() < 0.5 ? 'cat' : 'plank', x = x0 + (x1 - x0) * (0.45 + Math.random() * 0.15);
    if (x - G.dist < G.L.W * 0.55) return;   /* never one that pops up right in front of him */
    G.haz.push({ kind: kind, x: x, lane: kind === 'cat' ? (Math.random() < 0.5 ? -0.6 : 2.6) : Math.floor(Math.random() * 3), dir: 0, hit: false }); }

  /* ---------- input: his hands on the bike ---------- */
  function steer(l) { if (!G || G.mode === 'end' || G.paused || G.lineRow) return; G.acted = true; l = Math.max(0, Math.min(2, l)); if (l !== G.lane) { G.lane = l; snd('sfx-whoosh-2', 0.15); } }
  function jump() { if (!G || G.paused || G.lineRow) return; if (G.mode !== 'play' || G.air) { if (G && G.waiting) go(); return; } G.air = 1; G.vy = 2.4; G.hop = 0; snd('sfx-whoosh-2', 0.3); }
  function go() { if (!G || !G.waiting || G.paused || G.lineRow) return; G.acted = true; G.waiting = false; hint(''); }   /* stopFor stays: these families never stop him twice */
  function wire() {
    var kd = function (e) { if (!G) return; var k = e.key, a = document.activeElement; if (a && /INPUT|TEXTAREA/.test(a.tagName)) return;
      if (G.mode === 'end') { if (k === 'Enter' && $('#ragain')) { e.preventDefault(); $('#ragain').click(); } return; }
      if (G.paused) { if (k === 'p' || k === 'P' || k === 'Escape' || k === 'Enter' || k === ' ') { e.preventDefault(); pause(false); } return; }
      if (k === 'p' || k === 'P') { e.preventDefault(); pause(true); return; }
      if (G.lineRow) { var mv = k === 'ArrowRight' || k === 'd' || k === 'D' ? 1 : k === 'ArrowLeft' || k === 'a' || k === 'A' ? -1 : 0;   /* held pedal keys repeat: only a fresh press moves one jump */
        if (mv) { e.preventDefault(); if (!e.repeat) move(G.lpos + mv); } else if (k === 'Enter' || (k === ' ' && !(a && a.tagName === 'BUTTON'))) { e.preventDefault(); drop(); }
        else if (/^Arrow/.test(k)) e.preventDefault(); return; }
      if (k === 'ArrowUp' || k === 'w' || k === 'W') { steer(G.lane - 1); e.preventDefault(); }
      else if (k === 'ArrowDown' || k === 's' || k === 'S') { steer(G.lane + 1); e.preventDefault(); }
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') { G.keys.r = 1; e.preventDefault(); }
      else if (k === 'ArrowLeft' || k === 'a' || k === 'A') { G.keys.l = 1; e.preventDefault(); }
      else if (k === ' ') { if (!(a && a.tagName === 'BUTTON')) { jump(); e.preventDefault(); } }
      else if (k === 'Enter' && G.waiting) { go(); e.preventDefault(); } },
      ku = function (e) { if (!G) return; var k = e.key; if (k === 'ArrowRight' || k === 'd' || k === 'D') G.keys.r = 0; if (k === 'ArrowLeft' || k === 'a' || k === 'A') G.keys.l = 0; };
    var cv = G.cv, sx = 0, sy = 0, on = false,
      pd = function (e) { on = true; sx = e.clientX; sy = e.clientY; },
      pu = function (e) { if (!on || !G || G.paused) return; on = false; var dx = e.clientX - sx, dy = e.clientY - sy, r = cv.getBoundingClientRect(), y = e.clientY - r.top;
        if (G.lineRow) { var g = lineGeo(G.lineRow); move(Math.round((e.clientX - r.left - g.x0) / g.span * G.lineRow.box.d)); return; }
        if (dy < -40 && Math.abs(dy) > Math.abs(dx)) return jump();
        if (Math.abs(dy) > 40) return steer(G.lane + (dy > 0 ? 1 : -1));
        if (y >= G.L.top - G.L.lh * 0.4) { steer(Math.floor((y - G.L.top) / G.L.lh)); if (G.waiting) go(); } };
    addEventListener('keydown', kd); addEventListener('keyup', ku); cv.addEventListener('pointerdown', pd); cv.addEventListener('pointerup', pu); cv.style.touchAction = 'none';
    var rs = function () { if (G) layout(); }; addEventListener('resize', rs);
    var vis = function () { if (document.hidden && G && G.mode !== 'end') pause(true); }; document.addEventListener('visibilitychange', vis);   /* leaving the tab pauses too */
    G.off = function () { removeEventListener('keydown', kd); removeEventListener('keyup', ku); removeEventListener('resize', rs); document.removeEventListener('visibilitychange', vis); };
  }

  /* ---------- every frame ---------- */
  function loop(now) { if (!G || !G.cv.isConnected) return stop(); var dt = G.last ? Math.min(0.05, (now - G.last) / 1000) : 1 / 60; G.last = now;
    if (dt > 0) { G.fps.push(dt); if (G.fps.length > 90) G.fps.shift(); }
    if (!G.paused) { tick(dt * TEST); draw(); } G.raf = requestAnimationFrame(loop); }
  function tick(dt) {
    var L = G.L, play = G.mode === 'play';
    /* the pace: the pressure dial, his pedal or brake, a tailwind, a bump; never moving while the bike waits for him */
    var want = play && !G.waiting ? L.W * (L.ph ? 0.5 : 0.3) * G.pace * (G.keys.r ? 1.4 : G.keys.l ? 0.45 : 1) * (G.boost > 0 ? 1.5 : 1) * (G.bump > 0 ? 0.45 : 1) : 0;
    G.v += (want - G.v) * Math.min(1, dt * (want < G.v ? 5 : 2.2));
    if (G.waiting && G.v < 4) G.v = 0;
    G.dist += G.v * dt; if (play && !G.waiting) G.t += dt;
    G.boost = Math.max(0, G.boost - dt); G.bump = Math.max(0, G.bump - dt); G.wob = Math.max(0, G.wob - dt);
    G.y += (G.lane - G.y) * Math.min(1, dt * 11);
    var lt = G.lineRow && !L.ph ? G.lpos / G.lineRow.box.d * lineGeo(G.lineRow).span : 0; G.lx += (lt - G.lx) * Math.min(1, dt * 9);
    if (G.air) { G.hop += G.vy * dt; G.vy -= 7 * dt; if (G.hop <= 0) { G.hop = 0; G.air = 0; G.vy = 0; } }
    /* the families: stop before them if he asked, or after two misses on this box; else he rides through, and his lane is his answer */
    var row = G.rows.filter(function (r) { return !r.done; })[0];
    /* rev3 MUST 2: a lane counts only when he chose it (steered or tapped since the last families); a boy who does nothing is never
       answered by the lane he happens to sit in: the bike waits for him there, the clock stopped */
    if (row && play && row.line) { if (!G.lineRow && row.x - G.dist <= 0) enterLine(row); }
    else if (row && play) { var gapPx = row.x - G.dist, need = G.stopPref || G.miss >= 2 || !G.acted;
      if (need && !G.waiting && G.stopFor !== row && ((gapPx < Math.min(L.bw * 1.9, L.W * 0.8 - L.bx) && gapPx > L.bw * 0.6) || (!G.acted && gapPx < L.bw * 0.55))) { G.waiting = true; G.stopFor = row; G.v *= 0.3;   /* the families are on the screen (a phone too) */
        hint(G.miss >= 2 ? 'Take your time. ' + (G.r && G.r.how ? G.r.how[1] + ' Then tap that family.' : SHORT) : !G.acted && !G.stopPref ? (G.miss && G.coach ? G.coach + ' Then steer to that family and tap them.' : (G.r && G.r.kind === 'fair' ? 'Which pie is fair for them? Steer to it, then tap it' : 'Which family gets your box? Steer to them, then tap them') + (G.L.ph ? '.' : ' (or press Enter).')) : 'Pick the lane, then tap its family (or press Enter).'); }
      if (!G.waiting && gapPx < L.bw * 0.55 && G.acted) resolve(row); }
    G.haz.forEach(function (h) { if (h.kind === 'cat') { var sx = h.x - G.dist; if (!h.dir && sx < L.W * 0.9) h.dir = h.lane < 1 ? 1 : -1; h.lane += h.dir * dt * 0.55; }
      var d = h.x - G.dist; if (!h.hit && d < L.bw * 0.7 && d > L.bw * 0.15 && Math.abs(h.lane - G.y) < 0.55) { h.hit = true;
        if (G.hop > 0.35) { h.cleared = true; if (!G.said.hop) { G.said.hop = 1; hint('Hop! Nice.'); } snd('game-sfx-crystal', 0.2); }
        else { G.bump = 0.9; G.wob = 0.6; snd('game-sfx-stone-2', 0.35); hint(BUMP[h.kind][Math.floor(Math.random() * 3)] + (G.said.bump ? '' : ' (Space or swipe up to hop.)')); G.said.bump = 1; } } });
    G.haz = G.haz.filter(function (h) { return h.x - G.dist > -L.W * 0.3; });
    G.fly = G.fly.filter(function (f) { f.t += dt; return f.t < f.d; });
    var tc = $('#rclock'); if (tc) tc.textContent = secs(G.t);
  }
  function resolve(row) { row.done = true; G.acted = false; var ln = row.line ? null : row.lanes[G.lane], t = row.line ? G.lpos + '/' + row.box.d : ln.t, el = (ln && ln.el) || $('#rbox'), lg = row.line ? lineGeo(row) : null;
    if (row.line) { G.lineRow = null; G.waiting = false; $('#rdrop').style.display = 'none'; $('.bk-rctl').classList.remove('lining'); row.drop = { pos: G.lpos, ok: t === row.box.right }; }
    var v = B.judgeRush(row.box, t == null ? '' : t); G.taps.push(v.ok ? 1 : 0);
    if (v.ok) { G.got++; var first = !G.miss; if (first) { G.firsts++; G.streak++; } else G.streak = 0;
      S.right(el, { what: 'the right family' }); snd('game-sfx-crystal', 0.55); H.burst(el, 18, false); if (el.classList) el.classList.add('hit');
      if (lg) G.fly.push({ x0: G.L.bx + G.lx + G.L.bw * 0.75, y0: G.L.lane(G.y) - G.L.lh * 0.7, lane: 0, row: { x: G.dist + lg.at(G.lpos) - G.L.bx - G.L.lh * 0.25 }, t: 0, d: 0.45 });
      else { G.fly.push({ x0: G.L.bx + G.L.bw * 0.75, y0: G.L.lane(G.y) - G.L.lh * 0.7, lane: G.lane, row: row, t: 0, d: 0.45 });
        bubble(row, G.lane, G.catch[G.got % G.catch.length]); }
      if (first && G.streak % 3 === 0) { G.boost = 3.2; G.t = Math.max(0, G.t - 1); snd('sfx-streak-3', 0.5); H.burst($('#rbox'), 36, true); hint('Tailwind! ' + G.streak + ' right in a row: 1 second off your time!'); }
      else hint(first ? '' : 'There it is!');
      G.splits.push(G.t); var n = $('#rn'); if (n) n.textContent = G.got; vs();
      if (G.got >= GOAL) return finish();
      newBox(); }
    else { G.miss++; G.misses++; G.streak = 0; G.traps[v.trap] = (G.traps[v.trap] || 0) + 1; S.wrong(el); snd('game-sfx-soft-miss', 0.45); G.wob = 0.8; G.bump = 0.7;
      if (ln && ln.el) ln.el.classList.add('miss');
      if (!row.line) bubble(row, G.lane, t == null ? 'Nobody here! Ride to a family.' : NOPE[G.misses % NOPE.length]);
      G.coach = v.coach || 'Count the dark pieces, then all the pieces.'; hint(G.miss >= 2 ? (row.box.how || HOW).join(' ') : G.coach); }
    H.hud(); adapt();
    spawnRow(Math.max(lg ? row.x + lg.span + G.L.W * 0.25 : row.x, G.dist + G.L.W * 0.6) + G.L.gap / Math.max(0.8, G.pace)); spawnHaz();
    setTimeout(function () { row.lanes.forEach(function (x) { if (x.wrap) x.wrap.remove(); }); }, 900);
  }
  /* the pressure dial (FOCUS-TRAINING): every 4 answers, 3-4 right speeds the street up, 0-1 slows it down; the skill never moves */
  function adapt() { if (G.taps.length % 4) return; var k = G.taps.slice(-4).reduce(function (a, b) { return a + b; }, 0), p0 = G.pace;
    if (k >= 3) G.pace = Math.min(1.6, G.pace * 1.12); else if (k <= 1) G.pace = Math.max(0.65, G.pace * 0.82);
    G.adapt.push([k, +p0.toFixed(2), +G.pace.toFixed(2)]); }
  function bubble(row, lane, line) { if (G.L.ph) return; G.bub = { row: row, lane: lane, line: line, t: 1.6 }; }   /* a phone has no room beside the praise: the words stay in the hint */
  /* step 10, FAIR SHARES (B2, frac1): each lane's sign is a pie, 'e3' cut in 3 equal pieces, 'u3' in 3 pieces that are not the same size.
     Simple drawn models (like the bars), turned a different way each time, so he must look at the pieces, not the picture. */
  var UNEQ = { 2: [[250, 110], [240, 120]], 3: [[200, 100, 60], [190, 115, 55], [210, 90, 60]], 4: [[150, 110, 60, 40], [160, 90, 70, 40], [140, 120, 55, 45]] };   /* clearly not equal at sign size */
  function pieSign(t) { var n = +t.slice(1), eq = t[0] === 'e', a = eq ? Array.apply(null, Array(n)).map(function () { return 360 / n; }) : UNEQ[n][Math.floor(Math.random() * UNEQ[n].length)],
      s = Math.random() * 360, g = '', pt = function (d) { var r = (d - 90) * Math.PI / 180; return (Math.cos(r) * 40).toFixed(1) + ',' + (Math.sin(r) * 40).toFixed(1); };
    a.forEach(function (w, i) { var e = s + w; g += '<path d="M0,0 L' + pt(s) + ' A40,40 0 ' + (w > 180 ? 1 : 0) + ',1 ' + pt(e) + ' Z" fill="' + (i % 2 ? '#e8b464' : '#dea04c') + '"/>'; s = e; });
    return '<svg viewBox="-46 -46 92 92" aria-hidden="true"><circle r="44" fill="#fff6e2"/>' + g + '<g stroke="#5a3410" stroke-width="3" fill="none"><circle r="40"/>' +
      a.reduce(function (acc, w) { acc.s += w; acc.p += '<line x1="0" y1="0" x2="' + pt(acc.s).replace(',', '" y2="') + '"/>'; return acc; }, { s: s, p: '' }).p + '</g></svg>'; }
  function pieSay(t) { return 'a pie in ' + t.slice(1) + ' pieces' + (t[0] === 'e' ? ', all the same size' : ', not the same size'); }
  /* step 9, THE NUMBER LINE BLOCK (B3, frac3a): the block from corner 0 to corner 1 is a number line cut by lamp posts into d equal jumps.
     The bike stops at 0 (clock stopped, no pressure while he counts). He moves it one jump at a time (Right / Left, or tap a post) and
     drops the box (Enter, Space, or Drop it here). Only BAKEBANK.judgeRush says right; a miss is coached by where he dropped it, and the
     same box rides to the next block; after two misses every post shows its jump count. The fraction is never written at the bike. */
  function lineGeo(row) { var L = G.L, s0 = L.ph ? 18 : L.bx + L.bw * 0.78, span = L.W - (L.ph ? 18 : 70) - s0, x0 = s0 + (row.x - G.dist), d = row.box.d;
    return { x0: x0, span: span, y: L.ph ? L.lane(2) + L.lh * 0.3 : L.lane(1) + L.lh * 0.42, at: function (i) { return x0 + span * i / d; } }; }
  function enterLine(row) { G.lineRow = row; G.waiting = true; G.stopFor = row; G.v = 0; G.dist = row.x; G.lpos = 0; G.lane = 1; G.keys = {};
    var b = $('#rdrop'); if (b) b.style.display = ''; var cl = $('.bk-rctl'); if (cl) cl.classList.add('lining');
    hint(G.miss >= 2 ? (row.box.how || HOW).join(' ') : G.miss ? G.coach + (G.L.ph ? ' Tap the post, then Drop it here.' : ' → moves one jump. Enter drops it.') :
      'Drop it at ' + row.box.right + ' of the block. ' + (G.L.ph ? 'Tap the post, then Drop it here.' : '→ moves one jump, ← goes back. Enter drops it.')); }
  function move(p) { if (!G || !G.lineRow || G.paused) return; p = Math.max(0, Math.min(G.lineRow.box.d, p)); if (p !== G.lpos) { G.lpos = p; snd('sfx-whoosh-2', 0.15); } G.acted = true; }
  function drop() { if (!G || !G.lineRow || G.paused) return; if (!G.lpos) { hint('You are at 0. Move along the block first, one jump at a time.'); return; } resolve(G.lineRow); }
  function drawLine(r) { var c = G.cx, L = G.L, g = lineGeo(r), d = r.box.d, ex = g.x0 + g.span; if (ex < -40 || g.x0 > L.W + 40) return;
    var fs = Math.round(L.ph ? 18 : 26), help = r === G.lineRow && G.miss >= 2;
    c.save(); c.lineCap = 'round'; c.strokeStyle = 'rgba(40,22,8,.85)'; c.lineWidth = L.ph ? 6 : 8; c.beginPath(); c.moveTo(g.x0, g.y); c.lineTo(ex, g.y); c.stroke();
    for (var i = 0; i <= d; i++) { var x = g.at(i), post = L.lh * (i === 0 || i === d ? 0.95 : 0.7);
      c.strokeStyle = '#3a2410'; c.lineWidth = L.ph ? 4 : 5; c.beginPath(); c.moveTo(x, g.y + 8); c.lineTo(x, g.y - post); c.stroke();   /* a lamp post at every jump */
      c.fillStyle = '#ffd96a'; c.beginPath(); c.arc(x, g.y - post - 5, L.ph ? 6 : 8, 0, Math.PI * 2); c.fill();
      if (help && i > 0) { c.font = '800 ' + Math.round(fs * 0.75) + 'px Andika, system-ui, sans-serif'; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.95)'; c.strokeText(String(i), x, g.y - post - 18); c.fillStyle = '#2f6b4a'; c.fillText(String(i), x, g.y - post - 18); } }
    c.font = '900 ' + fs + 'px Andika, system-ui, sans-serif'; c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.95)';
    [['0', g.x0], ['1', ex]].forEach(function (p) { c.strokeText(p[0], p[1], g.y + fs + 10); c.fillStyle = '#2a1a08'; c.fillText(p[0], p[1], g.y + fs + 10); });
    if (r === G.lineRow) { var px = g.at(G.lpos); c.fillStyle = 'rgba(255,210,63,.9)'; c.beginPath(); c.moveTo(px, g.y - 6); c.lineTo(px - 12, g.y - 26); c.lineTo(px + 12, g.y - 26); c.closePath(); c.fill(); }
    if (r.drop) { var dx = g.at(r.drop.pos); if (r.drop.ok) fit(G.people[(r.x | 0) % G.people.length], dx - L.lh * 0.35, L.lane(0) + L.lh * 0.45, L.lh * 1.3);
      else { c.strokeStyle = '#e0605a'; c.lineWidth = 5; c.beginPath(); c.arc(dx, g.y, 14, 0, Math.PI * 2); c.stroke(); } }
    c.restore(); }
  /* rev3 MUST 1 (GAMES-2-REBUILD universal features): one Pause. The button, P, or leaving the tab: the street, the bike, the clock and the
     music stop; a cover hides the box and the labels; Keep going / P / Escape / Enter goes on from the same spot. A break never counts. */
  function pause(on) { if (!G || G.mode === 'end' || !G.cv || !!G.paused === !!on) return; G.paused = !!on; G.keys = {};
    var old = $('#play .bk-pause'); if (old) old.remove();
    if (on) { if (K) { K.music.play(null); if (K.hush) K.hush(); }
      var d = document.createElement('div'); d.className = 'bk-pause'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Paused');
      d.innerHTML = '<div><h3>Paused</h3><p>Take a break. Your bike waits right here.</p><button class="bk-gold" id="rgo" type="button">Keep going</button></div>';
      $('#play').appendChild(d); $('#rgo').onclick = function () { pause(false); }; try { $('#rgo').focus({ preventScroll: true }); } catch (e) {} return; }
    G.last = 0; if (K) K.music.play(G.l.boss ? 'game-music-boss' : 'game-music-city'); var b = $('#rpause'); if (b) b.blur(); }
  function hint(t) { var h = $('#rhint'); if (!h) return; h.textContent = t || ''; h.classList.toggle('on', !!t); }
  function secs(t) { return (Math.round(t * 10) / 10).toFixed(1); }
  /* ahead or behind his best at every delivery (his own record, never another boy) */
  function vs() { var b = BEST[G.lv], el = $('#rvs'); if (!el || !b || !b.splits || !b.splits[G.got - 1]) return; var d = G.t - b.splits[G.got - 1];
    el.textContent = (d <= 0 ? 'ahead ' : 'behind ') + secs(Math.abs(d)) + ' s'; el.className = d <= 0 ? 'ahead' : 'behind'; }

  /* ---------- the street ---------- */
  function cover(im, x, y, w, h) { if (!im.naturalWidth) return; var k = Math.max(w / im.naturalWidth, h / im.naturalHeight); G.cx.drawImage(im, x + (w - im.naturalWidth * k) / 2, y + (h - im.naturalHeight * k) / 2, im.naturalWidth * k, im.naturalHeight * k); }
  function fit(n, x, baseY, h) { var im = img(n); if (!im.naturalWidth) return 0; var w = im.naturalWidth * h / im.naturalHeight; G.cx.drawImage(im, x, baseY - h, w, h); return w; }
  function draw() {
    var c = G.cx, L = G.L, W = L.W, prog = Math.min(1, G.got / GOAL);
    /* the sky: afternoon blue to Shabbos gold as the deliveries go out (light only) */
    var sky = c.createLinearGradient(0, 0, 0, L.top), a = prog;
    sky.addColorStop(0, 'rgb(' + Math.round(110 + 120 * a) + ',' + Math.round(170 - 40 * a) + ',' + Math.round(225 - 110 * a) + ')');
    sky.addColorStop(1, 'rgb(' + Math.round(235 + 20 * a) + ',' + Math.round(215 - 30 * a) + ',' + Math.round(170 - 60 * a) + ')');
    c.fillStyle = sky; c.fillRect(0, 0, W, L.top + 2);
    /* the house fronts along the far sidewalk (the street moves with him) */
    var hh = L.hh, hw = hh, off = G.dist * 0.92, k0 = Math.floor(off / hw) - 1;
    for (var k = k0; (k * hw - off) < W + hw; k++) { var x = k * hw - off, n = k < 0 ? -1 : k;
      if (n < 0) continue; cover(img(n === 0 ? 'game-e4-housefront-3' : HOUSES[(n * 3 + (n >> 2)) % HOUSES.length]), x, L.top - hh, hw + 1, hh);
      if (n === 0) fit('game-e4-sign-bakery', x + hw * 0.62, L.top - hh * 0.45, hh * 0.38); }
    c.fillStyle = 'rgba(60,40,25,.28)'; c.fillRect(0, L.top - 6, W, 8);
    /* the cobbled street */
    var t = img('game-tex-cobble');
    if (t.naturalWidth) { if (!G.pat) G.pat = c.createPattern(t, 'repeat'); var ts = L.lh * 1.2 / t.naturalHeight; c.save(); c.beginPath(); c.rect(0, L.top, W, L.H - L.top); c.clip();
      c.translate(-(G.dist % (t.naturalWidth * ts)), L.top); c.scale(ts, ts); c.fillStyle = G.pat; c.fillRect(0, 0, (W / ts) + t.naturalWidth * 2, (L.H - L.top) / ts + 2); c.restore(); }
    else { c.fillStyle = '#9a8a72'; c.fillRect(0, L.top, W, L.H - L.top); }
    c.fillStyle = 'rgba(255,255,255,.18)'; for (var i = 1; i < 3; i++) { var ly = L.top + L.lh * i; for (var dx = -(G.dist % 80); dx < W; dx += 80) c.fillRect(dx, ly - 2, 44, 4); }
    /* his lane glows a little, so he always knows where his box will go */
    c.fillStyle = G.waiting ? 'rgba(255,215,90,.22)' : 'rgba(255,255,255,.08)'; c.fillRect(0, L.top + L.lh * G.y + 3, W, L.lh - 6);
    G.rows.forEach(function (r) { if (r.line) drawLine(r); });
    /* the planks, the cat, the families, the bike: far lane first */
    var items = [];
    G.haz.forEach(function (h) { items.push({ y: h.lane, f: function () { drawHaz(h); } }); });
    G.rows.forEach(function (r) { var sx = L.bx + (r.x - G.dist); if (sx < -L.lh * 2 || sx > W + L.lh * 2) { r.lanes.forEach(function (x) { if (x.wrap) x.wrap.style.visibility = 'hidden'; }); return; }
      r.lanes.forEach(function (ln, i) { items.push({ y: i - 0.01, f: function () { drawWho(r, ln, i, sx); } }); }); });
    items.push({ y: G.y + 0.02, f: drawBike });
    items.sort(function (p, q) { return p.y - q.y; }).forEach(function (it) { it.f(); });
    G.fly.forEach(function (f) { var p = f.t / f.d, sx = L.bx + (f.row.x - G.dist) + L.lh * 0.25, ex = sx, ey = L.lane(f.lane) - L.lh * 0.6,
      x = f.x0 + (ex - f.x0) * p, y = f.y0 + (ey - f.y0) * p - Math.sin(p * Math.PI) * L.lh * 1.1; fit('g4-bake-roll-top', x - L.lh * 0.2, y + L.lh * 0.2, L.lh * 0.4); });
    if (G.bub) { G.bub.t -= 1 / 60; if (G.bub.t <= 0) G.bub = null; }
    var bt = $('#rbub'); if (!bt) { bt = document.createElement('div'); bt.id = 'rbub'; bt.className = 'bk-rbub'; $('#play').appendChild(bt); }
    if (G.bub) { var sx2 = L.bx + (G.bub.row.x - G.dist); bt.textContent = G.bub.line; bt.style.transform = 'translate(' + Math.max(8, Math.min(W - 220, sx2 - 30)) + 'px,' + (L.lane(G.bub.lane) - L.lh * 0.38 - 40) + 'px)'; bt.classList.add('on'); }
    else bt.classList.remove('on');
  }
  function drawBike() { var c = G.cx, L = G.L, s = 0.9 + G.y * 0.06, h = L.lh * (L.ph ? 1.45 : 1.5) * s, w = h * 800 / 600, base = L.lane(G.y) + L.lh * 0.42 - G.hop * L.lh * 0.55,
      wob = G.wob > 0 && !calm() ? Math.sin(G.wob * 40) * 4 : 0, im = img('bake-bike');
    var b = BEST[G.lv]; if (b && b.splits && G.mode === 'play') {   /* his best run, see-through: where he was at this time last best */
      var gi = 0; while (gi < b.splits.length && b.splits[gi] < G.t) gi++; var mine = G.got, dx = (gi - mine) * L.gap * 0.35;
      if (Math.abs(dx) > 8 && im.naturalWidth) { c.globalAlpha = 0.28; c.drawImage(im, Math.max(-w * 0.5, Math.min(L.W - w * 0.5, L.bx + dx)), L.lane(1) + L.lh * 0.42 - h, w, h); c.globalAlpha = 1; } }
    if (!im.naturalWidth) return;
    c.save(); c.translate(L.bx + G.lx + w / 2, base); c.rotate((wob - (G.y - G.lane) * 6) * Math.PI / 180); c.drawImage(im, -w / 2, -h, w, h); c.restore();
    if (G.boost > 0 && !calm()) { c.fillStyle = 'rgba(255,230,140,.55)'; for (var i = 0; i < 5; i++) c.fillRect(L.bx - 20 - i * 26 - (G.dist % 26), base - h * (0.25 + i * 0.12), 22 + i * 4, 3); }
  }
  function drawWho(r, ln, i, sx) { var L = G.L, base = L.lane(i) + L.lh * 0.45, h = L.lh * 1.45, x = sx + L.lh * 0.1;
    if (ln.t != null) fit(r.shul && i === 1 ? 'game-e4-baker' : ln.who, x, base, h);
    if (ln.wrap) { ln.wrap.style.visibility = 'visible'; ln.wrap.style.transform = 'translate(' + Math.round(x - L.lh * 0.2) + 'px,' + Math.round(L.lane(i) - L.lh * 0.38) + 'px)'; } }
  function drawHaz(h) { var L = G.L, sx = L.bx + (h.x - G.dist), y = L.lane(Math.max(0, Math.min(2, h.lane))) + L.lh * 0.42;
    if (h.kind === 'cat') { var im = img('kabc-pic-cats-cut'); if (!im.naturalWidth) return; var s = L.lh * 0.75; G.cx.save(); if (h.dir > 0) { G.cx.translate(sx * 2 + s, 0); G.cx.scale(-1, 1); } G.cx.drawImage(im, 0, 0, im.naturalWidth / 2, im.naturalHeight, sx, y - s, s, s); G.cx.restore(); }
    else fit('game-e5-crate-front', sx, y, L.lh * 0.32); }

  /* ---------- the finish: the last box to the shul, then the card ---------- */
  function finish() { G.mode = 'end'; var g = G, lv = g.lv, b = BEST[lv], nb = !b || !b.t || g.t < b.t, stars = g.firsts >= GOAL ? 3 : g.firsts >= GOAL - 2 ? 2 : 1;
    if (nb) { BEST[lv] = { t: +g.t.toFixed(2), splits: g.splits.map(function (x) { return +x.toFixed(2); }), firsts: g.firsts }; try { localStorage.setItem('bk-ride', JSON.stringify(BEST)); } catch (e) {} }
    var caught = Object.keys(g.traps).sort(function (a, c) { return g.traps[c] - g.traps[a]; });
    window.__bake.rideDone = { t: g.t, firsts: g.firsts, got: g.got, misses: g.misses, traps: g.traps, adapt: g.adapt, best: nb };
    if (K) K.music.play(null); snd('game-jingle-summit', 0.6); H.burst($('#rbox'), 48, true);
    setTimeout(function () { if (G !== g) return; stop();
      $('#ui').innerHTML = '<div class="bk-end" style="background-image:url(/pics/bake-shabbos-street.webp)"><div class="bk-end-in"><h1>' + (g.firsts === GOAL ? 'Every box to the right family!' : 'Every family has its order!') + '</h1>' + S.finish(stars) +
        '<p class="bk-sub">' + g.firsts + ' of ' + GOAL + ' boxes to the right family the first time.</p>' +
        '<p class="bk-sub bk-rec">' + (nb && b && b.t ? '<b>New record!</b> ' : '') + 'Time: <b>' + secs(g.t) + ' s</b>' + (b && b.t && !nb ? ' · your best: ' + secs(b.t) + ' s. Can you beat it?' : '') + '</p>' +
        (caught.length ? '<p class="bk-sub">Watch out for: ' + caught.slice(0, 2).map(function (k) { return esc(TR[k]); }).join(', ') + '.</p>' : '') +
        '<button class="bk-gold" id="ragain">Ride again</button>' + (FROM ? '<button class="bk-plain" id="back">Back to the lesson</button>' : '<button class="bk-plain" id="street">The bakery</button>') + '</div></div>';
      $('#ragain').onclick = function () { start(lv); }; $('#ragain').focus();
      if (FROM) $('#back').onclick = function () { if (K && K.hush) K.hush(); window.parent.postMessage('half-done', location.origin); }; else $('#street').onclick = function () { H.map(); };
      G = { mode: 'end', lv: lv }; ENDKD = function (e) { if (e.key === 'Enter' && $('#ragain') && document.activeElement !== $('#ragain')) { e.preventDefault(); $('#ragain').click(); } }; addEventListener('keydown', ENDKD);
    }, TEST > 1 ? 100 : 1100);
  }

  window.BAKERIDE = { start: start, open: function (lv) { return true; }, best: function (lv) { return BEST[lv] && BEST[lv].t ? secs(BEST[lv].t) : ''; },
    state: function () { if (!G || !G.r) return null; var row = G.rows.filter(function (r) { return !r.done; })[0];
      var lg = G.lineRow ? lineGeo(G.lineRow) : null;
      return { line: lg ? { d: G.lineRow.box.d, k: G.lineRow.box.k, pos: G.lpos, xs: Array.apply(null, Array(G.lineRow.box.d + 1)).map(function (_, i) { return Math.round(lg.at(i)); }), y: Math.round(lg.y) } : null,
        lv: G.lv, mode: G.mode, paused: !!G.paused, acted: !!G.acted, dist: G.dist, got: G.got, firsts: G.firsts, misses: G.misses, lane: G.lane, waiting: G.waiting, pace: G.pace, t: G.t, v: G.v, adapt: G.adapt,
        right: G.r.right, labels: row ? row.lanes.map(function (x) { return x.t; }) : [], gap: row ? row.x - G.dist : null,
        fps: G.fps.length ? Math.round(G.fps.length / G.fps.reduce(function (a, b) { return a + b; }, 0)) : 0 }; },
    steer: function (l) { steer(l); }, jump: jump, go: go, pause: function (on) { pause(on); } };
})();
