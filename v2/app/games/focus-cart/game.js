/* v2/app/games/focus-cart/game.js: THE DOWNHILL RUN (row C-FOCUS, the first focus-training game).
   The game half of the Grade 3 times lessons (g3-math times1-4). Rules: docs/games/FOCUS-TRAINING.md; scorecard docs/v2-all/GREAT-GAMES.md.
   Builder 2026-12-21: "this game seems very boring ... it should be exciting" (it was The Fruit Cart): now a downhill kart race.
   A race is 12 gates down the mountain. Each gate row is one fact: three boards with numbers across the three lanes. Drive through the
   board with the answer: a speed boost. A look-alike (the real mistakes: 54 for 7 × 8) makes the kart skid and costs time. The race
   clock runs; his best run races beside him as a see-through kart, and he sees if he is ahead or behind at every gate. Medals by time.
   TWO JOBS AT ONCE: steering (lanes) and the fact. PRESSURE (FOCUS.pressure): speed, how many look-alikes, how close they look, and
   at the top the fact card fades (keep it in mind). It starts only after 8 of the first 10 are right. THE SKILL NEVER MOVES: the level
   is the lesson's. Missing 3 of 5 at the easiest pressure stops the race and shows "How to do it". The same fact (or the same kind of
   mistake) twice shows the lesson's way. Steering and speed can be switched off (Settings, or ?steer=0&speed=0).
   Money: the lesson stage's jar, the server's rates (STAGE.rates), right answers only, never time. Right or wrong: only CARTBANK.judge.
   Pictures (from art/): /pics/game-sky-day-1.webp /pics/game-sky-gold-1.webp /pics/game-sky-dusk-1.webp /pics/game-sky-night-1.webp
   /pics/game-sky-peaks.webp /pics/game-river-pano-day.webp /pics/game-sky-pines.webp /pics/game-sky-rocks.webp /pics/game-sky-eagle-1.webp
   /pics/game-tex-trail.webp /pics/game-race-kart-red.webp /pics/game-race-kart-green.webp /pics/game-race-kart-yellow.webp
   /pics/game-race-kart-blue.webp /pics/game-race-gate.webp /pics/game-race-start.webp /pics/game-race-finish.webp /pics/game-race-trophy.webp
   WAITING FOR ART: order FOCUS-RACE-1 (docs/art-orders/FOCUS-RACE-1.md: the kart, the gates, a ramp, the opening). Until it comes the
   racer is the Fruit Cart boy and the gates are plain cards.
   Sounds: /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3 /sounds/game-sfx-sparkle.mp3 /sounds/game-sfx-stone-2.mp3
   /sounds/sfx-whoosh-2.mp3 /sounds/game-jingle-start.mp3 /sounds/game-jingle-summit.mp3 /sounds/game-sfx-crystal.mp3 */
(function () {
  'use strict';
  var B = window.CARTBANK, F = window.FOCUS, S = window.STAGE, K = window.GKIT;
  var Q = new URLSearchParams(location.search), FROM_LESSON = Q.get('from') === 'lesson';
  var RACE = 12, BASE_T = 4.6, PAR = 2.9;   /* gates in a race; seconds a gate takes from the edge to the kart at the easiest pressure; par seconds a gate */
  var ROAD = RACE;
  var STEPS = [
    { name: 'easy', speed: 1.0, lures: 1, close: 2, fade: false },
    { name: 'steady', speed: 1.12, lures: 2, close: 2, fade: false },
    { name: 'brisk', speed: 1.25, lures: 2, close: 2, fade: false },
    { name: 'quick', speed: 1.4, lures: 2, close: 3, fade: false },
    { name: 'fast', speed: 1.55, lures: 2, close: 3, fade: false },
    { name: 'faster', speed: 1.7, lures: 2, close: 3, fade: true },
    { name: 'top', speed: 1.85, lures: 2, close: 3, fade: true }
  ];
  /* the courses: each race is a new run down the mountain (GREAT-GAMES 7) */
  var COURSES = [
    { name: 'Pine Pass', sky: 'game-sky-day-1', twist: 'plain' },
    { name: 'Eagle Ridge', sky: 'game-sky-day-1', twist: 'eagle' },
    { name: 'Gold Rush', sky: 'game-sky-gold-1', twist: 'gold' },
    { name: 'Sunset Drop', sky: 'game-sky-dusk-1', twist: 'fade' },
    { name: 'Night Run', sky: 'game-sky-night-1', twist: 'night' }
  ];
  var KS = { red: [640, 411], green: [640, 401], yellow: [640, 384], blue: [640, 372], gate: [600, 534], tag: [27, 22, 46, 21] };   /* picture sizes (art/pics) */
  var BOX = {   /* where each thing sits on its sheet (x0, y0, x1, y1), from the art/ files */
    sheet: { 'game-race-kart-red': KS.red, 'game-race-kart-green': KS.green, 'game-race-kart-yellow': KS.yellow, 'game-race-kart-blue': KS.blue, 'game-race-gate': KS.gate,
      'game-sky-pines': [1098, 366], 'game-sky-rocks': [1098, 366], 'game-sky-eagle-1': [1024, 512] },
    /* his kart: one picture; the moves (lean, bounce, spin, jump) are only movement */
    walk: [['game-race-kart-red', 0, 0].concat(KS.red), ['game-race-kart-red', 0, 0].concat(KS.red)],
    board: ['game-race-gate', 0, 0].concat(KS.gate), tag: KS.tag,   /* the gate; the number sits on its blank board (tag: left, top, width, height in %) */
    pines: [['game-sky-pines', 105, 19, 261, 344], ['game-sky-pines', 410, 19, 691, 343], ['game-sky-pines', 833, 121, 998, 343]],
    rocks: [['game-sky-rocks', 19, 180, 347, 344], ['game-sky-rocks', 429, 129, 674, 343], ['game-sky-rocks', 821, 228, 1019, 341]],
    eagle: [['game-sky-eagle-1', 0, 60, 512, 450], ['game-sky-eagle-1', 512, 60, 1024, 450]]
  };
  BOX.cart = BOX.walk[0]; BOX.cheer = BOX.walk[0]; BOX.oops = BOX.walk[0];
  /* THE OTHER RACERS: three karts race him down the mountain. Their speed follows how he races (a little faster after he wins,
     a little slower after he comes last), so every race is close; only right answers make his kart fast. */
  var RIVALS = [{ name: 'Max', pic: 'game-race-kart-green', sz: KS.green, pace: 0.92, lane: 0, ph: 0, grid: 0.55 }, { name: 'Eli', pic: 'game-race-kart-yellow', sz: KS.yellow, pace: 1.0, lane: 2, ph: 2, grid: 0.75 },
    { name: 'Sam', pic: 'game-race-kart-blue', sz: KS.blue, pace: 1.1, lane: 1, ph: 4, grid: 0.95 }];
  var PLACE = ['', '1st', '2nd', '3rd', '4th'];
  /* THE GOAT (G-CART review 1, humor in the world): once a race a goat stands by the road, bleats a cheer as he passes, and a rival answers */
  var GOAT = ['kabc-pic-goat', 0, 0, 512, 512], GOATSAY = ['Baa! Go, go, go!', 'Baa! Nice driving!', 'Baa! Zoom!'],
    GOATQ = ['Did that goat just cheer for you?', 'Hi, goat! Bye, goat!', 'That goat wants a ride!', 'Even the goat is on your side!'];
  /* THE RIVALS TALK (MONDAY section 2, humor): short, warm, never about his mistakes. When he passes one, that rival says something
     funny about himself; when one passes him, a friendly dare. Never the same line twice in a row. */
  var QUIP = {
    Max: { passed: ['Hey! Who put a rocket on your kart?', 'You are so fast!', 'Wait for me!', 'Okay, okay. That was fast.'],
      pass: ['Beep beep! Coming through!', 'See you at the bottom!'], spin: ['Whoa! I am okay!', 'I spun around! I am okay!'] },
    Eli: { passed: ['I let you pass. To be nice.', 'My kart is still waking up.', 'Hey! That was my lane!', 'Too fast! My hat almost flew off!'],
      pass: ['Race you to the finish!', 'Zoom! Here I go!'], spin: ['Oops! Round I go!', 'I meant to do that!'] },
    Sam: { passed: ['My kart is too slow today.', 'Wow! You zoomed by me!', 'My kart needs a nap.', 'Hey, wait up!'],
      pass: ['Here I come!', 'Wheee! Downhill!'], spin: ['Dizzy, dizzy! I am fine!', 'That was a twirl!'] } };
  var lastQuip = '';
  function quip(r, kind) {
    var a = (QUIP[r.name] || {})[kind] || []; if (!a.length) return;
    var t = a[Math.floor(Math.random() * a.length)]; if (t === lastQuip && a.length > 1) t = a[(a.indexOf(t) + 1) % a.length]; lastQuip = t;
    if (!r.say) { r.say = document.createElement('div'); r.say.className = 'fc-say'; road.appendChild(r.say); }
    r.say.textContent = t; r.say.classList.remove('on'); void r.say.offsetWidth; r.say.classList.add('on'); r.sayT = performance.now();
    if (S.sayIdle) S.sayIdle(t);   /* heard too, only when the voice is free (never over a question): a slow reader gets the joke (rev2, sound) */
  }
  function pic(n) { return '/pics/' + n + '.webp'; }
  var IMG = {};
  function img(n) { if (!IMG[n]) { IMG[n] = new Image(); IMG[n].src = pic(n); } return IMG[n]; }
  ['game-sky-day-1', 'game-sky-gold-1', 'game-sky-dusk-1', 'game-sky-night-1', 'game-sky-peaks', 'game-river-pano-day', 'game-sky-pines', 'game-sky-rocks', 'game-sky-eagle-1', 'game-tex-trail'].forEach(img);
  function nb(t) { return String(t).replace(/(\d) × (\d)/g, '$1\u00a0×\u00a0$2'); }   /* "10 × 4" never breaks across lines */
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(s) { return document.querySelector(s); }
  var ui = $('#ui'), road = $('#road'), cv = $('#world'), cx = cv.getContext('2d');
  function sprite(el, box, w) {   /* a cut-out from a sheet as a div's background, w wide (height from the box) */
    var sh = BOX.sheet[box[0]], bw = box[3] - box[1], bh = box[4] - box[2], k = w / bw;
    el.style.width = w + 'px'; el.style.height = bh * k + 'px';
    el.style.backgroundImage = 'url(' + pic(box[0]) + ')';
    el.style.backgroundSize = sh[0] * k + 'px ' + sh[1] * k + 'px';
    el.style.backgroundPosition = (-box[1] * k) + 'px ' + (-box[2] * k) + 'px';
    return bh * k;
  }
  function drawBox(box, x, y, h) { var im = img(box[0]); if (!im.naturalWidth) return 0; var bw = box[3] - box[1], bh = box[4] - box[2], w = bw * h / bh; cx.drawImage(im, box[1], box[2], bw, bh, x, y, w, h); return w; }

  /* ---------- the level: the lesson's (from ?skill= the handoff gives, or ?lv=) ---------- */
  var LV = (Q.get('skill') && B.bySkill(Q.get('skill'))) || (Q.get('lv') && B.level(Q.get('lv'))) || null;
  var prefs = F.prefs('focus-cart');
  if (Q.get('fresh') === '1') { try { localStorage.removeItem('focus-focus-cart'); localStorage.removeItem('focus-race-best'); } catch (e) {} }
  var session = F.session({ key: 'focus-cart', minutes: 15, ms: Q.get('ms') ? Number(Q.get('ms')) : null });
  var P = null;   /* the pressure dial */
  var G = { mode: 'start', race: 0, gates: 0, gateRight: 0, rows: 0, scroll: 0, lane: 1, laneY: 1, stall: 1, rowEl: [], row: null, clock: 0, splits: [],
    boost: 0, skid: 0, queue: [], last: [], missed: {}, kinds: [], prevMiss: {}, skipped: 0, caught: 0, gold: 0, freeze: 0, zoom: 0, medals: [], bestToday: null,
    tilt: 0, air: 0, airV: 0, haz: [], beat: null, slow: 1, parts: [] };
  G.inRoadRight = 0;
  /* his best run for this level: the time at each gate (the see-through kart races it), kept from day to day (GREAT-GAMES 8) */
  function bests() { try { return JSON.parse(localStorage.getItem('focus-race-best') || '{}') || {}; } catch (e) { return {}; } }
  function best() { return LV ? bests()[LV.id] || null : null; }
  function saveBest(run) { var b = bests(); b[LV.id] = run; try { localStorage.setItem('focus-race-best', JSON.stringify(b)); } catch (e) {} }
  function course() { return COURSES[G.race % COURSES.length]; }
  function secs(t) { return (Math.round(t * 10) / 10).toFixed(1); }

  /* ---------- layout ---------- */
  var L = {};
  /* speed on a slow Chromebook: the browser's own drawing is most of each frame, so when frames run slow (over 30 ms on average
     during a race) the world canvas draws at a lower resolution: the screen's sharpness, then 1, then 0.75. Kept for the next race. */
  var QS = [2, 1, 0.75], q = 0; try { q = Math.min(2, +localStorage.getItem('focus-cart-q') || 0); } catch (e) {}
  function sharp() { var dpr = Math.min(QS[q], window.devicePixelRatio || 1); cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0); pat = null; }
  var slow = { ema: 16, n: 0 };
  function watchSpeed(ms) { if (G.mode !== 'play') return; slow.ema = slow.ema * 0.95 + Math.min(ms, 120) * 0.05; slow.n++;
    if (slow.n > 150 && slow.ema > 30 && q < 2) { var was = Math.min(QS[q], window.devicePixelRatio || 1); q++; slow.n = 0; slow.ema = 20; try { localStorage.setItem('focus-cart-q', q); } catch (e) {}
      if (Math.min(QS[q], window.devicePixelRatio || 1) !== was) sharp(); } }
  function layout() {
    var W = innerWidth, Hh = innerHeight; sharp();
    var top = Hh * (W < 700 ? 0.5 : 0.56), bot = Hh * 0.97, lh = (bot - top) / 3;
    L = { W: W, H: Hh, top: top, bot: bot, lh: lh, phone: W < 700 };
    L.lane = function (i) { return top + (i + 0.5) * lh; };
    L.k = function (i) { return 0.84 + 0.08 * i; };   /* farther lanes a little smaller */
    L.cw = Math.min(W * (L.phone ? 0.3 : 0.2), lh * 2.3);
    L.bw = Math.min(W * (L.phone ? 0.36 : 0.16), lh * 1.9);   /* a gate board stays inside its lane, so every number shows */
    L.cartX = W * (L.phone ? 0.02 : 0.05);
    L.catchX = L.cartX + L.cw * 1.45;
    if (cart.el) placeCart(true);
  }

  /* ---------- the kart, and his best run as a see-through kart ---------- */
  var cart = { el: null, boy: null, ghost: null };
  function makeCart() {
    cart.el = document.createElement('div'); cart.el.className = 'fc-spr fc-cart'; road.appendChild(cart.el);
    cart.boy = document.createElement('div'); cart.boy.className = 'fc-spr fc-boy'; road.appendChild(cart.boy);
    makeRivals(); placeCart(true);
  }
  function placeCart(size) {
    var k = L.k(G.laneY), w = L.cw * k * 1.5, bx = BOX.walk[0], h = w * (bx[4] - bx[2]) / (bx[3] - bx[1]);
    if (size || cart.w !== w) { cart.w = w; cart.h = h; cart.el.style.width = w + 'px'; cart.el.style.height = h + 'px'; }
    var y = L.top + (G.laneY + 0.5) * L.lh + L.lh * 0.42 - h, x = L.cartX + (G.stall < 1 ? -10 * (1 - G.stall) : 0) + G.boost * L.W * 0.03;
    cart.x = x; cart.y = y;
    cart.el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    var pose = G.pose || BOX.walk[Math.abs(Math.floor(G.scroll / 50)) % 2];
    sprite(cart.boy, pose, w);
    var bob = G.mode === 'play' && !G.air ? Math.sin(G.clock * 14) * 1.5 : 0, lean = G.air > 0 ? -7 : G.boost > 0 ? -4 * G.boost : 0;
    cart.boy.style.transform = 'translate(' + x + 'px,' + (y + bob - G.air) + 'px)' + (G.skid > 0 && !K.still() ? ' rotate(' + (15 * Math.sin((1.2 - G.skid) * 18) * (G.skid / 1.2)) + 'deg)' : lean ? ' rotate(' + lean + 'deg)' : '');
    cart.boy.style.zIndex = 16 + Math.round(G.laneY * 10);
    placeRivals();
  }
  function rivalK() { try { return (JSON.parse(localStorage.getItem('focus-race-rivals') || '{}') || {})[LV.id] || 1; } catch (e) { return 1; } }
  function setRivalK(k) { try { var o = JSON.parse(localStorage.getItem('focus-race-rivals') || '{}') || {}; o[LV.id] = Math.max(0.7, Math.min(1.5, k)); localStorage.setItem('focus-race-rivals', JSON.stringify(o)); } catch (e) {} }
  function makeRivals() {
    RIVALS.forEach(function (r) { if (r.el) return; r.el = document.createElement('div'); r.el.className = 'fc-spr fc-rival'; r.el.innerHTML = '<b>' + r.name + '</b>'; road.appendChild(r.el); });
  }
  function resetRivals() { var k = rivalK(); RIVALS.forEach(function (r) { r.pos = 0; r.fin = null; r.sec = PAR * r.pace * k; }); G.place = 4; G.placeT = 0; }
  /* banners come one at a time: a short line, then the next; old ones are dropped */
  var BQ = [], bqT = 0;
  function banner(t) { BQ.push({ t: t, at: performance.now() }); if (BQ.length > 2) BQ.splice(0, BQ.length - 2); bannerNext(); }
  function bannerNext() {
    var now = performance.now(); if (now < bqT) { setTimeout(bannerNext, bqT - now + 10); return; }
    while (BQ.length && now - BQ[0].at > 2600) BQ.shift();
    var b = BQ.shift(); if (!b) return; S.banner(b.t); bqT = now + 1650;
  }
  function moveRivals(dt) {
    var me = myPos();
    RIVALS.forEach(function (r) {
      if (r.fin != null) return;
      var d = r.pos - me, v = (1 + 0.14 * Math.sin(G.clock * 0.8 + r.ph)) / r.sec;
      if (d > 1.3) v *= 0.8; else if (d < -1.3) v *= 1.2;   /* never too far away: the race stays close */
      r.pos += v * dt; if (r.pos >= RACE) { r.pos = RACE; r.fin = G.clock; }
    });
    var pl = 1 + RIVALS.filter(function (r) { return r.pos > me; }).length;
    if (G.mode === 'play' && pl !== G.place && G.clock > 1.5) {
      var who = null; RIVALS.forEach(function (r) { var was = r.was == null ? r.pos > me : r.was; if (was !== (r.pos > me)) who = r; });
      if (who && performance.now() - G.placeT > (who === G.lastWho ? 5000 : 1300) && performance.now() - (G.missT || 0) > 2300) { G.placeT = performance.now(); G.lastWho = who;   /* the same rival does not call out back and forth (review 1) */
        if (pl < G.place) { banner('<b>You passed ' + who.name + '!</b>'); K.sound('sfx-whoosh-2', 0.4); quip(who, 'passed'); }
        else { banner(who.name + ' passed you!'); quip(who, 'pass'); } }
      G.place = pl; var pe = ui.querySelector('.fc-place'); if (pe) { pe.textContent = PLACE[pl]; pe.className = 'fc-place p' + pl; void pe.offsetWidth; pe.classList.add('pop'); }
    } else if (G.clock <= 1.5) G.place = pl;
    RIVALS.forEach(function (r) { r.was = r.pos > me; });
  }
  function placeRivals() {
    var me = myPos(), on = G.mode === 'play' || G.mode === 'count' || !!G.finShow;
    RIVALS.forEach(function (r) {
      if (!r.el) return;
      var k = L.k(r.lane) * 0.86, w = L.cw * k * 1.5, h = w * r.sz[1] / r.sz[0], x = L.cartX + (r.pos - me + r.grid * Math.max(0, 1 - G.clock / 4)) * L.W * 0.3;   /* the starting grid: spread out, then racing */
      var show = on && x > -w && x < L.W;
      edgeTag(r, on && !show, x > 0, r.pos - me);
      if (r.say) { var sv = show && performance.now() - r.sayT < 2600; r.say.style.display = sv ? '' : 'none'; if (sv) r.say.style.transform = onScreen(x, L.top + r.lane * L.lh - h * 0.6, 230); }
      r.el.style.display = show ? '' : 'none'; if (!show) return;
      if (r.w !== w) { r.w = w; sprite(r.el, [r.pic, 0, 0].concat(r.sz), w); }
      var y = L.top + r.lane * L.lh + L.lh * 0.15 - h + Math.sin(G.clock * 9 + r.ph) * 1.5;
      r.lx = x + w * 0.95; r.ly = y + h * 0.62;
      r.el.style.transform = 'translate(' + x + 'px,' + y + 'px)' + (r.spin > 0 ? ' rotate(' + Math.round(360 * (1 - r.spin / 1.1)) + 'deg)' : ''); r.el.style.zIndex = 11 + r.lane * 10; var op = G.beat ? '0.45' : ''; if (r.op !== op) { r.op = op; r.el.style.opacity = op; }
    });
  }
  /* a rival out of view still shows: a small tag at the edge of the road, with how far ahead or behind he is (suspense: he sees the race) */
  function edgeTag(r, on, ahead, d) {
    if (!r.tag) { r.tag = document.createElement('div'); r.tag.className = 'fc-edge'; road.appendChild(r.tag); }
    if (r.tagOn !== on) { r.tagOn = on; r.tag.style.display = on ? '' : 'none'; } if (!on) return;
    /* written only when it changes, and measured only then: no layout every frame (speed on a Chromebook) */
    var gates = Math.max(1, Math.round(Math.abs(d))), y = L.top - 34 + r.lane * 30,
      t = ahead ? r.name + ' \u25b6 ' + gates + (gates === 1 ? ' gate' : ' gates') + ' ahead' : '\u25c0 ' + r.name;
    if (r.tagT !== t) { r.tagT = t; r.tag.className = 'fc-edge ' + (ahead ? 'ahead' : 'behind'); r.tag.textContent = t; r.tagW = r.tag.offsetWidth || 150; }
    var q = toRoad(ahead ? L.W - 16 - r.tagW : 10, y), tf = 'translate(' + q.x.toFixed(0) + 'px,' + q.y.toFixed(0) + 'px)'; if (r.tagF !== tf) { r.tagF = tf; r.tag.style.transform = tf; }
  }
  /* where he is: gates passed and how far to the next one; where his best run was at the same time on the clock */
  function myPos() { var f = 0; if (G.row && !G.row.done) f = Math.max(0, Math.min(1, 1 - (G.row.x - L.catchX) / (L.W + 30 - L.catchX))); return G.gates + f; }
  function ghostPos() {
    var b = best(), sp = b ? b.splits : null, t = G.clock;
    if (!sp) return t / PAR;   /* no best yet: a kart at the par time */
    var prev = 0; for (var i = 0; i < sp.length; i++) { if (t < sp[i]) return i + (t - prev) / Math.max(0.1, sp[i] - prev); prev = sp[i]; }
    return sp.length;
  }
  function steer(to) {
    if (G.mode !== 'play' || !prefs.steer) return;
    to = Math.max(0, Math.min(2, to)); if (to === G.lane) return;
    G.lane = to; K.sound('sfx-whoosh-2', 0.18);
    if (G.row && !G.row.done) G.row.moved = performance.now();
  }

  /* ---------- a row of gates: one fact ---------- */
  /* ---------- CHAZARA OVER DAYS (F5, src/V2Loop.js): opened as a review (?back=<gap>&page=<lesson>&seen=<items he had>) ----------
     The first gate is a fresh fact of the lesson's skill (never one he had in an earlier review, on any device). Right: he knows it.
     A miss: the reason and the picture (the short model, as on any miss), then the next gate is a DIFFERENT fresh fact with no help.
     The result goes to the server at once; the race goes on as usual. A coached answer is never sent as known. */
  var CB = Q.get('back') && Q.get('page') ? { win: +Q.get('back'), page: Q.get('page'), seen: (Q.get('seen') || '').split(',').filter(Boolean), state: 0 } : null;
  if (CB) S.cbOpen = CB;   /* the stage's finish sends a half-played review as not known */
  function cbKey(it) { return it.a + 'x' + it.b; }
  function cbPick() {
    var fresh = [], all = [];
    for (var i = 0; i < LV.count; i++) { var it = B.item(LV.id, i); if (it.review) continue; all.push(i); if (CB.seen.indexOf(cbKey(it)) < 0 && CB.item !== cbKey(it)) fresh.push(i); }
    if (!fresh.length) fresh = all.filter(function (i) { return cbKey(B.item(LV.id, i)) !== CB.item; });
    return fresh[Math.floor(Math.random() * fresh.length)];
  }
  function cbSend() {
    CB.state = 2; S.cbSent = true; window.__cb = { item: CB.item, first: CB.first, item2: CB.item2 || '', after: CB.after == null ? null : CB.after };
    if (window.TLS && TLS.comebackDone) TLS.comebackDone(CB.page, CB.win, CB.first, window.__cb);
  }
  function pickFact() {
    var n = G.rows;
    if (CB && CB.state < 2 && !CB.wait) { CB.wait = true; return cbPick(); }
    for (var q = 0; q < G.queue.length; q++) if (G.queue[q].due <= n) return G.queue.splice(q, 1)[0].i;
    var all = [], rev = [];
    for (var i = 0; i < LV.count; i++) { var it = B.item(LV.id, i); (it.review ? rev : all).push(i); }
    var from = rev.length && Math.random() < 0.2 ? rev : all, pick;
    for (var t = 0; t < 12; t++) { pick = from[Math.floor(Math.random() * from.length)]; if (G.last.indexOf(pick) < 0) break; }
    return pick;
  }
  function spawn() {
    var kn = P.knobs(), i = pickFact(), it = B.item(LV.id, i), row = B.row(LV.id, i, kn.lures, kn.close);
    G.last.push(i); if (G.last.length > 4) G.last.shift();
    var isCb = !!(CB && CB.wait && CB.state < 2 && !CB.row); if (isCb) CB.row = true;
    var lanes = F.shuffle([0, 1, 2]).slice(0, row.length);
    G.row = { i: i, it: it, t0: performance.now(), x: L.W + 30, done: false, items: row.map(function (o, j) { return { v: o.v, kind: o.kind, why: o.why, k: o.k, lane: lanes[j] }; }) };
    G.rows++; S.item(); if (isCb) { G.row.cb = true; if (CB.state === 0) banner('<b>Review!</b> From your lesson'); }
    if (G.nitroOn > 0) { G.row.x = L.catchX + (L.W + 30 - L.catchX) * 0.55; G.nitroOn--; G.boost = 1; }
    if (course().twist === 'gold' && Math.random() < 0.4) G.row.items[Math.floor(Math.random() * G.row.items.length)].gold = true;   /* a gold board on any gate, right or wrong: the colour never tells him the answer */
    G.rowEl = G.row.items.map(function (o) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'fc-crate'; b.dataset.v = o.v; b.dataset.lane = o.lane;
      b.setAttribute('aria-label', 'Gate ' + o.v);
      var k = L.k(o.lane), w = L.bw * k, bk = document.createElement('i'); bk.className = 'fc-bk'; b.appendChild(bk);
      var h = sprite(bk, BOX.board, w); b.style.width = w + 'px'; b.style.height = h + 'px';
      var tg = BOX.tag; b.innerHTML += '<span class="fc-tag' + (o.gold ? ' gold' : '') + '" style="left:' + tg[0] + '%;top:' + tg[1] + '%;width:' + tg[2] + '%;height:' + tg[3] + '%;font-size:' + Math.round(h * tg[3] / 100 * 0.92) + 'px">' + esc(o.v) + '</span>';
      b.style.zIndex = 45 + o.lane; o.el = b;   /* a gate is always on top: no kart or bubble ever hides a number */ o.w = w; o.h = h;
      b.addEventListener('pointerdown', function (e) { e.stopPropagation(); tapCrate(o); });
      b.style.transform = 'translate(' + (L.W + 30) + 'px,' + (L.lane(o.lane) + L.lh * 0.38 - h) + 'px)'; b.dataset.x = L.W + 30;
      road.appendChild(b); return b;
    });
    fact(it, kn);
    S.speak(it.a + ' times ' + it.b);
  }
  function fact(it, kn) {
    var f = $('.fc-fact'); if (!f) return;
    f.className = 'fc-fact'; f.innerHTML = it.a + ' × ' + it.b + ' = ?<small>Drive through the answer.</small>';
    clearTimeout(G.fadeT); if ((kn && kn.fade) || course().twist === 'fade' && P.step >= 2) G.fadeT = setTimeout(function () { if (G.row && !G.row.done) f.classList.add('dim'); }, 2500);
  }
  function tapCrate(o) {
    if (G.mode !== 'play' || !G.row || G.row.done) return;
    if (!prefs.steer || !prefs.speed) { G.lane = o.lane; land(o); return; }   /* steering or speed off: the tap picks it */
    if (o.lane === G.lane) G.row.moved = performance.now() - 600;   /* a tap on the gate in his lane: he is sure */
    steer(o.lane);
  }
  function arrive() {   /* the row reaches the kart: the gate in his lane is the one he drives through */
    var r = G.row; if (!r || r.done) return;
    if (!prefs.steer) { land(null); return; }
    var got = null; r.items.forEach(function (o) { if (o.lane === G.lane) got = o; });
    land(got);
  }
  /* THE LESSON'S WAY, in plain words with this fact's own numbers (g3-math times1-4: 9 = ten rows take away one row, 8 = times 4 then
     double, 7 = 5 rows and 2 more rows, 6 = times 3 then double, 4 = double and double again, 3 = double and one more row) */
  function way(it, force) {
    var a = it.a, b = it.b, T = { T1: [10, 5, 2, 1, 0], T2: [6, 4, 3], T3: [9, 8, 7] }[LV.id] || [9, 8, 7, 6, 4, 3, 5, 2, 10, 1, 0];
    var k = force != null && (force === a || force === b) ? force : T.filter(function (n) { return n === a || n === b; })[0]; if (k == null) k = Math.min(a, b); if (a === 0 || b === 0) k = 0;   /* any fact with a 0: the lesson's rule */
    var c = k === a ? b : a, r = a * b;
    switch (k) {
      case 0: return { rows: 0, cols: c, steps: ['Times 0 is always 0.', a + ' × ' + b + ' = 0.'] };
      case 1: return { rows: 1, cols: c, steps: ['1 row of ' + c + ' is just ' + c + '.'] };
      case 2: return { rows: 2, cols: c, steps: ['Double ' + c + '.', c + ' + ' + c + ' = ' + r + '.'] };
      case 5: return { rows: 5, cols: c, steps: ['10 × ' + c + ' = ' + 10 * c + '.', 'Half of ' + 10 * c + ' is ' + r + '.'] };
      case 10: return { rows: 10, cols: c, steps: ['Write ' + c + '. Put a 0 after it.', 'That is ' + r + '.'] };
      case 3: return { rows: 3, cols: c, split: 2, steps: ['Double ' + c + ' is ' + 2 * c + '.', 'Add one more ' + c + ': ' + r + '.'] };
      case 4: return { rows: 4, cols: c, split: 2, steps: ['Double ' + c + ' is ' + 2 * c + '.', 'Double ' + 2 * c + ' is ' + r + '.'] };
      case 6: return { rows: 6, cols: c, split: 3, steps: ['3 × ' + c + ' is ' + 3 * c + '.', 'Double ' + 3 * c + ' is ' + r + '.'] };
      case 7: return { rows: 7, cols: c, split: 5, steps: ['5 × ' + c + ' is ' + 5 * c + '. 2 × ' + c + ' is ' + 2 * c + '.', 5 * c + ' + ' + 2 * c + ' = ' + r + '.'] };
      case 8: return { rows: 8, cols: c, split: 4, steps: ['4 × ' + c + ' is ' + 4 * c + '.', 'Double ' + 4 * c + ' is ' + r + '.'] };
      case 9: return { rows: 9, cols: c, steps: ['10 × ' + c + ' is ' + 10 * c + '.', 'Take away one ' + c + ': ' + r + '.'] };
    }
    return { rows: a, cols: b, steps: [a + ' rows of ' + b + ' is ' + r + '.'] };
  }
  /* the picture: rows of the table number, the first part blue and the rest gold, as the lesson splits it */
  function dots(w, px) {
    if (!w.rows || !w.cols || w.rows > 10 || w.cols > 10) return '';
    var h = ''; px = px || 14;
    for (var r = 0; r < w.rows; r++) for (var c = 0; c < w.cols; c++) h += '<i class="' + (w.split && r >= w.split ? 'g' : '') + '" style="width:' + px + 'px;height:' + px + 'px"></i>';
    return '<div class="fc-dots" style="grid-template-columns:repeat(' + w.cols + ',' + px + 'px)" role="img" aria-label="' + w.rows + ' rows of ' + w.cols + '">' + h + '</div>';
  }
  /* ZOOM AND TRICKS (docs/v2-all/ZOOM-AND-TRICKS.md): a quick right first try makes the kart fly for a moment and he does a trick;
     never the same trick twice in a row; no money for speed; a miss never gets one */
  var TRICKS = [['fc-t-hop', 'Hop!'], ['fc-t-spin', 'Spin!'], ['fc-t-flip', 'Flip!'], ['fc-t-wiggle', 'Wheelie!'], ['fc-t-jump', 'Jump!']], lastTrick = -1;
  function trick(big) {
    var n; do { n = Math.floor(Math.random() * TRICKS.length); } while (n === lastTrick); lastTrick = n;
    var t = TRICKS[n], el = cart.boy; el.classList.remove.apply(el.classList, TRICKS.map(function (x) { return x[0]; })); void el.offsetWidth; el.classList.add(t[0]);
    var pop = document.createElement('div'); pop.className = 'fc-trick' + (big ? ' big' : ''); pop.textContent = big ? 'Turbo! ' + t[1] : t[1];
    pop.style.left = (L.cartX + cart.w * 1.2) + 'px'; pop.style.top = (L.lane(G.laneY) - L.lh * 1.4) + 'px'; road.appendChild(pop);
    K.sound('sfx-whoosh-2', 0.35); setTimeout(function () { pop.remove(); el.classList.remove(t[0]); }, 1000);
    G.zoom = 1;
  }
  var STREAK = ['3 in a row!', 'Hot streak!', 'Turbo!', 'Unstoppable!'];
  function shake(cls) { if (K.still()) return; document.body.classList.remove(cls); void document.body.offsetWidth; document.body.classList.add(cls); setTimeout(function () { document.body.classList.remove(cls); }, 600); }
  /* ahead of or behind his best run at this gate */
  function gap() {}
  function nitro() { var el = ui.querySelector('.fc-nitro'); if (!el) return; var n = G.nitroOn > 0 ? 3 : G.nitro || 0;
    [].forEach.call(el.querySelectorAll('i'), function (c, j) { c.className = j < n ? 'on' : ''; }); el.classList.toggle('full', G.nitroOn > 0); }
  function land(o) {
    var r = G.row; if (!r || r.done) return; r.done = true; clearTimeout(G.fadeT);
    var right = null; r.items.forEach(function (x) { if (B.judge(LV.id, r.i, x.v).ok) right = x; });
    var ok = !!o && B.judge(LV.id, r.i, o.v).ok, f = $('.fc-fact');
    if (f) { f.classList.remove('dim'); f.classList.add(ok ? 'ok' : 'no'); f.innerHTML = r.it.a + ' × ' + r.it.b + ' = ' + esc(right ? right.v : '') + '<small>' + (ok ? 'Right!' : 'This is the answer.') + '</small>'; }
    F.note(r.it, ok, ok ? null : o);
    if (r.cb) {   /* the review gate (see CB above) */
      CB.wait = false; CB.row = false;
      if (CB.state === 0) { CB.item = cbKey(r.it); CB.first = ok; if (ok) cbSend(); else CB.state = 1; }
      else { CB.item2 = cbKey(r.it); CB.after = ok; cbSend(); }
    }
    var res = P.answer(ok), quick = ok && (r.quick || (!prefs.steer || !prefs.speed) && performance.now() - r.t0 < 3000);
    G.gates++; G.splits.push(G.clock); gap();
    var nn = ui.querySelector('.fc-n'); if (nn) nn.textContent = G.gates;
    if (ok) {
      G.gateRight++; G.inRoadRight = G.gateRight; G.caught++; G.skipped += r.items.length - 1; G.kinds.push('ok'); if (G.kinds.length > 5) G.kinds.shift();
      if (G.gates === RACE - 3) setTimeout(function () { banner('<b>3 gates to the finish!</b>'); K.music.level(10); }, 350);
      G.nitro = Math.min(3, (G.nitro || 0) + 1);
      if (G.nitro >= 3) { G.nitro = 0; G.nitroOn = 2; setTimeout(function () { banner('<b>NITRO!</b>'); K.sound('game-sfx-crystal', 0.5); }, 150); }
      nitro();
      var el = o.el; S.right(el); S.filled = Math.min(RACE, G.gateRight); S.redraw(); K.sound('game-sfx-sparkle', 0.5); K.music.level(S.streak);
      /* the boost: a short freeze, the road kicks, the kart shoots ahead, the gate flies past */
      G.freeze = 0.1; G.boost = 1; road.classList.remove('fc-kick'); void road.offsetWidth; road.classList.add('fc-kick'); shake('fc-push');
      el.classList.add('hit'); el.style.transform = 'translate(' + (-L.W * 0.3) + 'px,' + parseFloat(el.dataset.y || 0) + 'px) scale(1.15)'; el.style.opacity = 0;
      if (o.gold) { G.gold++; banner('<b>Gold gate!</b>'); K.sound('game-sfx-crystal', 0.6); }
      if (quick) trick(S.streak > 0 && S.streak % 4 === 0); else { G.pose = BOX.cheer; setTimeout(function () { G.pose = null; }, 500); }
      if (S.streak >= 3 && S.streak % 3 === 0) setTimeout(function () { banner('<b>' + STREAK[(S.streak / 3 - 1) % STREAK.length] + '</b>'); }, 300);
      r.items.forEach(function (x) { if (x !== o) { x.el.style.opacity = 0.35; } });
      next(quick ? 380 : 600, res);
    } else {
      /* a miss costs: the kart skids and slows, the time runs on, the streak ends */
      G.nitro = 0; G.nitroOn = 0; nitro();
      S.wrong(o ? o.el : f); K.sound('game-sfx-stone-2', 0.5); G.stall = 0.05; G.skid = 1.2; G.missT = performance.now(); G.boost = 0; G.pose = BOX.oops; setTimeout(function () { G.pose = null; }, 1000); shake('fc-hit');
      if (o) o.el.classList.add('bump');
      if (right) right.el.classList.add('fc-right');
      why(r.it, o ? o.why : 'You missed ' + right.v + '.', o && o.k != null ? o.k : null);
      G.queue.push({ i: r.i, due: G.rows + 2 });   /* it comes back 2 facts later */
      var k = r.it.a + 'x' + r.it.b; G.missed[k] = (G.missed[k] || 0) + 1;
      G.kinds.push(o ? o.kind : 'pass'); if (G.kinds.length > 5) G.kinds.shift();
      var prev = o && o.kind ? G.prevMiss[o.kind] : null; if (o && o.kind) G.prevMiss[o.kind] = { v: o.v, why: o.why, r: r.it.a * r.it.b };
      var kind = o && o.kind && G.kinds.filter(function (x) { return x === o.kind; }).length >= 2 ? o.kind : null;
      if (res.stuck) { setTimeout(function () { howTo(r.it, true); }, 2300); return; }
      if (G.missed[k] === 2 || kind) { G.kinds = []; var byFact = G.missed[k] === 2; setTimeout(function () { twice(r.it, byFact ? null : kind, o, prev); }, 2300); return; }
      next(2300, res);
    }
  }
  /* the reason for a miss: one plain line and the lesson's picture of the fact, under the fact card (the right gate stays in view) */
  function why(it, line, k) {
    var w = document.createElement('div'); w.className = 'fc-why'; var wy = way(it, k);
    w.innerHTML = '<b>' + nb(esc(line)) + '</b>' + dots(wy, L.phone ? 8 : 10);
    w.style.zIndex = 60; ui.appendChild(w);
    S.speak(line); setTimeout(function () { w.remove(); }, 2200);
  }
  function clearRow() { G.rowEl.forEach(function (b) { b.remove(); }); G.rowEl = []; G.row = null; }
  function next(ms) {
    G.wait = setTimeout(function () {
      clearRow();
      if (G.gates >= RACE) return finish();
      if (G.gates === 7 && G.goatAt !== G.race && (G.race === 0 || Math.random() < 0.5)) { G.goatAt = G.race; G.goat = { x: L.W + 40, said: false }; }
      if (BEATS.indexOf(G.gates) >= 0 && G.beatAt !== G.race + ':' + G.gates && hazardsOn()) { G.beatAt = G.race + ':' + G.gates; return rocks(spawn); }
      spawn();
    }, ms);
  }

  /* ---------- DANGER BETWEEN THE FACTS (MONDAY section 2): rocks roll onto the road after gates 3, 6 and 9. No fact is on the screen
     then, so nothing hides an answer and no clock runs while he thinks: it is only steering. One lane is always open. A rock he hits is a
     harmless tumble in a cloud of dust (a little race time, never money, never a wrong answer); a clean run past them is "Close one!".
     Then the road drops over a crest and the kart takes off. Calm (reduced motion) and steering-off skip the rocks. ---------- */
  var BEATS = [3, 6, 9], ROCKS = [['game-sky-rocks', 429, 129, 674, 343], ['game-sky-rocks', 19, 180, 347, 344], ['game-sky-rocks', 821, 228, 1019, 341]];
  function hazardsOn() { return prefs.steer && prefs.speed && !K.still() && Q.get('rocks') !== '0'; }
  function rocks(done) {
    var open = Math.floor(Math.random() * 3), lanes = [0, 1, 2].filter(function (l) { return l !== open; }), first = !G.rockSeen;
    G.rockSeen = true;
    var bird = course().twist === 'eagle' || (G.race >= 2 && Math.random() < 0.3), f = $('.fc-fact');
    /* ROLLER (G-CART review 1, vary the rock moment): from the 2nd race (and the last rock beat of the 1st), a rock next to the gap rolls into it, so he steers twice */
    var shift = !bird && !K.still() && (G.race >= 1 ? Math.random() < 0.45 : G.gates === BEATS[2]);
    if (f) { f.className = 'fc-fact haz'; f.innerHTML = (bird ? 'Eagle! Low!' : 'Rocks ahead!') + '<small>Steer to the open lane.</small>'; }
    if (first || bird && !G.birdSeen) S.speak((bird ? 'The eagle is flying low!' : 'Rocks!') + ' Steer to the open lane.');
    if (bird) { G.birdSeen = true; K.sound('game-sfx-wind', 0.5); } else { K.sound('game-sfx-stone-3', 0.45); shake('fc-hit'); }
    var sp = L.W - L.catchX;
    G.haz = lanes.map(function (l, j) { var big = j === 0;
      if (bird && j === 0) return { lane: l, x: L.W + 120, drop: 0, kind: 'eagle', r: 0, hit: false, past: false, landed: true };
      return { lane: l, lf: l, x: L.W + 60 + j * sp * 0.18, drop: 1, kind: big ? 0 : 1 + (l % 2), r: 0, hit: false, past: false }; });
    if (shift) { var ro = G.haz.filter(function (h) { return Math.abs(h.lane - open) === 1; }); ro = ro[Math.floor(Math.random() * ro.length)]; if (ro) { ro.to = open; ro.kind = 1 + (ro.lane % 2); } }
    G.beat = { open: open, hits: 0, done: done, t: 0 };
    rivalSpin();
  }
  function goatTick(dt) {
    var g = G.goat; if (g.sc == null) g.sc = G.scroll; g.x -= (G.scroll - g.sc) * 0.85 + L.W * 0.06 * dt; g.sc = G.scroll;   /* walks with the road, a little faster */
    if (!g.said && g.x < Math.min(cart.x + cart.w * 2.4, L.W * 0.72)) { g.said = true; K.sound('sfx-animal-goats', 0.5);
      if (!g.el) { g.el = document.createElement('div'); g.el.className = 'fc-say fc-goat-say'; road.appendChild(g.el); }
      g.el.textContent = GOATSAY[Math.floor(Math.random() * GOATSAY.length)]; g.el.classList.remove('on'); void g.el.offsetWidth; g.el.classList.add('on'); if (S.sayIdle) S.sayIdle(g.el.textContent);
      setTimeout(function () { var near = RIVALS.filter(function (r) { return r.el && r.el.style.display !== 'none'; }); if (!near.length || G.mode !== 'play') return;
        var rv = near[Math.floor(Math.random() * near.length)], t = GOATQ[Math.floor(Math.random() * GOATQ.length)];
        if (!rv.say) { rv.say = document.createElement('div'); rv.say.className = 'fc-say'; road.appendChild(rv.say); }
        rv.say.textContent = t; rv.say.classList.remove('on'); void rv.say.offsetWidth; rv.say.classList.add('on'); rv.sayT = performance.now(); if (S.sayIdle) S.sayIdle(t); }, 900); }
    if (g.el) g.el.style.transform = onScreen(g.x, L.top - L.lh * 1.05, 200);
    if (g.x < -L.lh * 1.5) { if (g.el) g.el.remove(); G.goat = null; }
  }
  function beatTick(dt, v) {
    var b = G.beat; if (!b) return;
    b.t += dt;
    G.haz.forEach(function (h) {
      h.x -= L.W / (h.kind === 'eagle' ? 1.15 : 1.4) * dt * (0.4 + 0.6 * G.stall); h.r += v * dt / 60; h.drop = Math.max(0, h.drop - dt * 2.2);
      var size = L.lh * (h.kind === 'eagle' ? 0.9 : h.kind ? 0.8 : 1.05);
      if (h.to != null && h.x < cart.x + L.W * 0.7) {   /* the roller starts across: its old lane is the way through now */
        if (!h.rolling) { h.rolling = true; banner('<b>It\'s rolling!</b>'); K.sound('game-sfx-stone-2', 0.45); var fe = $('.fc-fact'); if (fe) fe.innerHTML = 'It\'s rolling!<small>Steer again!</small>'; }
        h.lf += (h.to - h.lf) * Math.min(1, dt * 4.5); if (Math.abs(h.to - h.lf) < 0.5) h.lane = h.to; if (Math.abs(h.to - h.lf) < 0.02) { h.lf = h.to; h.to = null; } }
      if (!h.landed && h.drop <= 0) { h.landed = true; puff(h.x + size * 0.6, L.lane(h.lane) + L.lh * 0.3, 10, 'dust', 1.4); }
      if (!h.past && !h.hit && h.x < cart.x + cart.w * 0.85 && h.x + size * 1.2 > cart.x + cart.w * 0.15 && Math.round(G.laneY) === h.lane && G.air < 20) {
        h.hit = true; b.hits++; tumble(h.kind === 'eagle'); }
      if (!h.past && h.x + size * 1.3 < cart.x) { h.past = true; }
    });
    if (G.haz.length && G.haz.every(function (h) { return h.past || h.hit; })) {
      var clean = !b.hits, wasBird = G.haz.some(function (h) { return h.kind === 'eagle'; }); G.haz = []; G.beat = null;
      if (clean) { banner('<b>' + pick(wasBird ? ['Ducked it!', 'The eagle missed you!', 'Nice steering!'] : ['Close one!', 'Nice steering!', 'Missed them all!', 'Smooth driving!']) + '</b>'); K.sound('sfx-whoosh-2', 0.45); G.boost = 1; }
      crest(function () { b.done(); });
    }
  }
  function tumble(bird) {
    if (bird) { K.sound('sfx-boing-2', 0.5); G.stall = 0.5; G.clock += 0.4; moveRivals(0.4); G.skid = 1.2; G.boost = 0; puff(cart.x + cart.w * 0.5, cart.y + cart.h * 0.3, 14, 'dust', 1);
      banner(pick(['Whoosh! The eagle just wanted to say hi.', 'Ha! The eagle flew right over you!'])); return; }
    K.sound('sfx-bump-1', 0.6); G.stall = 0.35; G.clock += 0.6; moveRivals(0.6); G.skid = 1.2; G.boost = 0; shake('fc-hit');
    puff(cart.x + cart.w * 0.5, cart.y + cart.h * 0.8, 26, 'dust', 1.6);
    banner(pick(['Bump! You are okay.', 'Oof! Still rolling!', 'Bumpy! Keep going!']));
  }
  /* the crest: the road drops away and the kart flies for a moment; dust when it lands */
  function crest(then) {
    G.tiltKick = 1; G.airV = K.still() ? 0 : 520; G.air = 1; G.landed = then;
    if (!G.airV) { G.air = 0; G.landed = null; return then(); }
    K.sound('game-sfx-carve', 0.4);
    if (G.gates === BEATS[0] && G.race === 0) setTimeout(function () { banner('<b>Up and over!</b>'); }, 200);
  }
  function airTick(dt) {
    if (!G.air) return;
    G.airV -= 1500 * dt; G.air = Math.max(0, G.air + G.airV * dt);
    if (G.air <= 0) { G.air = 0; K.sound('sfx-thunk', 0.5); puff(cart.x + cart.w * 0.5, cart.y + cart.h * 0.85, 16, 'dust', 1.2); var t = G.landed; G.landed = null; if (t) t(); }
  }
  /* a rival hits the rocks now and then: a funny spin, a little time lost for him (the race stays close) */
  function rivalSpin() {
    var me = myPos(), near = RIVALS.filter(function (r) { return r.fin == null && Math.abs(r.pos - me) < 1.6; });
    if (!near.length || Math.random() < 0.35) return;
    var r = near[Math.floor(Math.random() * near.length)];
    setTimeout(function () { if (G.mode !== 'play') return; r.spin = 1.1; r.pos = Math.max(0, r.pos - 0.35); quip(r, 'spin'); K.sound('sfx-boing-2', 0.35); }, 700);
  }

  /* ---------- light and sparks (code draws only these): dust from the wheels, puffs, fireworks. One pool, capped. ---------- */
  var PMAX = 140;
  function puff(x, y, n, kind, power) {
    if (K.still()) n = Math.min(n, 4);
    for (var i = 0; i < n && G.parts.length < PMAX; i++) {
      var a = kind === 'fire' ? Math.random() * Math.PI * 2 : Math.PI + (Math.random() - 0.5) * 1.6, v = (kind === 'fire' ? 160 + Math.random() * 220 : 60 + Math.random() * 140) * (power || 1);
      G.parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * (kind === 'fire' ? 1 : 0.45) - (kind === 'fire' ? 0 : 30), life: kind === 'fire' ? 1.3 : 0.7 + Math.random() * 0.4, age: 0,
        r: kind === 'fire' ? 4.5 + Math.random() * 3.5 : 6 + Math.random() * 10, kind: kind, hue: kind === 'fire' ? FIRE[Math.floor(Math.random() * FIRE.length)] : null });
    }
  }
  var FIRE = ['255,210,80', '255,120,90', '120,200,255', '170,255,150', '255,150,230'];
  function partsTick(dt) {
    if (G.mode === 'play' && !K.still() && !G.air && cart.x != null && Math.random() < 0.5 + G.boost * 0.5) puff(cart.x + cart.w * 0.12, cart.y + cart.h * 0.9, 1, 'dust', 0.6 + G.boost);
    for (var i = G.parts.length - 1; i >= 0; i--) { var q = G.parts[i]; q.age += dt; if (q.age >= q.life) { G.parts.splice(i, 1); continue; }
      q.x += q.vx * dt - (q.kind === 'dust' ? 120 * dt : 0); q.y += q.vy * dt; q.vy += (q.kind === 'fire' ? 140 : 20) * dt; q.vx *= 0.98; }
  }
  function partsDraw(sky) {
    for (var i = 0; i < G.parts.length; i++) { var q = G.parts[i], k = 1 - q.age / q.life; if ((q.kind === 'fire') !== sky) continue;
      if (q.kind === 'fire') { cx.fillStyle = 'rgba(' + q.hue + ',' + k.toFixed(2) + ')'; cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, 6.283); cx.fill(); }
      else { cx.fillStyle = 'rgba(205,170,120,' + (0.45 * k).toFixed(2) + ')'; cx.beginPath(); cx.arc(q.x, q.y, q.r * (1.6 - k * 0.6), 0, 6.283); cx.fill(); } }
  }
  function fireworks(n) { if (K.still()) return; for (var i = 0; i < n; i++) setTimeout(function () { puff(L.W * (0.25 + Math.random() * 0.5), L.top * (0.3 + Math.random() * 0.4), 34, 'fire', 1.1); K.sound('sfx-zap-3', 0.25); }, i * 330); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  /* ---------- How to do it: the lesson's own way, with this fact's numbers and its picture ---------- */
  /* "Learn it" after the same kind of mistake: one line about that mistake first, then the lesson's way */
  function mistake(it, m, right) {
    var a = it.a, b = it.b, v = m ? Number(m.v) : 0, R = right;
    if (!m) return '';
    if (m.kind === 'swap') return 'The answer is ' + R + ', not ' + v + '. Look at the first digit.';
    if (m.kind === 'add') return a + ' + ' + b + ' is ' + (a + b) + '. But ' + a + ' × ' + b + ' is ' + R + '.';
    if (m.kind === 'next') { var w = way(it, m.k); return w.rows + (w.rows === 1 ? ' row of ' : ' rows of ') + w.cols + ' is ' + R + '. Count the rows.'; }
    if (m.kind === 'mixup') { for (var x = 2; x <= 10; x++) if (v % x === 0 && v / x <= 10 && x !== a && x !== b) return v + ' is ' + x + ' × ' + v / x + '. ' + a + ' × ' + b + ' is ' + R + '.'; }
    if (m.kind === 'way') return 'You took ' + v + '. ' + m.why;
    var d = v - Number(R); if (d) return 'You took ' + v + '. That is ' + Math.abs(d) + (d > 0 ? ' too many.' : ' too few.');
    return '';
  }
  function howTo(it, stuck, m) {
    G.mode = 'help'; session.pause(); K.music.level(0);
    var right = B.judge(LV.id, it.i, '\u0000').right, wy = way(it, m && m.k != null ? m.k : null), first = mistake(it, m, right);
    var panel = document.createElement('div'); panel.className = 'fc-panel fc-how';
    panel.innerHTML = '<h2>' + (stuck ? 'Let\u2019s learn this one.' : 'How to do it') + '</h2>' + (first ? '<p class="fc-first">' + nb(esc(first)) + '</p>' : '') + '<p class="fc-big">' + it.a + ' × ' + it.b + '</p>' + dots(wy, L.phone ? 16 : 20) +
      '<ol>' + wy.steps.map(function (s) { return '<li>' + nb(esc(s)) + '</li>'; }).join('') + '</ol>' +
      '<p class="fc-big">' + it.a + ' × ' + it.b + ' = ' + esc(right) + '</p><button class="st-go" type="button">Back to the race</button>';
    var cover = document.createElement('div'); cover.className = 'fc-cover'; cover.appendChild(panel); ui.appendChild(cover); S.speak((first ? first + ' ' : '') + wy.steps.join(' '));
    [].forEach.call(document.querySelectorAll('.fc-why'), function (w) { w.remove(); });
    panel.querySelector('.st-go').onclick = function () { K.hush(); cover.remove(); G.mode = 'play'; session.go(); if (stuck) P.step = 0; next(200); };
  }
  /* the same fact (or the same kind of mistake) twice: the gold button opens the lesson's way */
  var KIND = { next: 'Again one row too many or too few. Count the rows.', swap: 'You turned the digits around again.', add: 'You added again. This is times.' };
  function again(it, kind, o, prev) {   /* one line, 10 words at most, that names this mistake; "again" only when it really is the same */
    var d = Number(o.v) - it.a * it.b, pd = prev ? Number(prev.v) - prev.r : null;
    if (kind === 'swap' || kind === 'add' || kind === 'next') return KIND[kind];
    if (kind === 'way') { var l = prev && prev.why === o.why ? 'Again: ' + o.why : 'You took ' + o.v + '. ' + o.why; return l.split(' ').length <= 10 ? l : 'You took ' + o.v + '. Learn the steps.'; }
    if (kind === 'mixup' && /^That is \d+ × \d+\.$/.test(o.why)) return 'You took ' + o.v + (prev && prev.v === o.v ? ' again. ' : '. ') + o.why;
    return 'You took ' + Math.abs(d) + (d > 0 ? ' too many' : ' too few') + (pd === d ? ' again.' : '. Count again.');
  }
  function twice(it, kind, o, prev) {
    G.mode = 'help'; session.pause();
    K.miss({ host: document.body, at: 'top', line: kind ? nb(again(it, kind, o, prev)) : 'You missed ' + it.a + ' × ' + it.b + ' again. Learn it now.', go: 'Learn it',
      onGo: function () { howTo(it, false, kind ? o : null); } });
  }

  /* ---------- the finish line: the time, his best, a medal; then the next course ---------- */
  function finish() {
    var T0 = G.clock, close = RIVALS.some(function (r) { return r.fin != null ? T0 - r.fin < 0.7 : r.pos > RACE - 0.35; });
    var won = !RIVALS.some(function (r) { return r.fin != null && r.fin < T0; });
    if (!G.finWait && !K.still() && (close || won)) {   /* PHOTO FINISH / the win: a short moment at the line, then the payoff */
      G.finWait = true; G.finShow = true; G.mode = 'finish'; session.pause(); clearRow();
      var f = $('.fc-fact'); if (f) { f.className = 'fc-fact haz'; f.innerHTML = (close ? 'Photo finish!' : 'You won!') + '<small>' + (close ? (won ? 'You won!' : 'So close!') : 'First to the bottom!') + '</small>'; }
      if (close) { document.body.classList.add('fc-flash'); setTimeout(function () { document.body.classList.remove('fc-flash'); }, 450); }
      if (won) { fireworks(6); K.sound('sfx-fanfare-1', 0.5); }
      setTimeout(function () { finish(); }, won ? 2100 : 1300); return;
    }
    G.finWait = false;
    G.finShow = false; G.mode = 'finish'; session.pause(); clearRow(); K.music.play('game-music-play'); K.sound('game-jingle-summit', 0.6);
    var T = G.clock, b = best(), isBest = !b || T < b.time, par = RACE * PAR;
    if (isBest) saveBest({ time: T, splits: G.splits.slice(), day: new Date().toDateString() });
    var place = 1 + RIVALS.filter(function (r) { return r.fin != null && r.fin < T; }).length, medal = place === 1 ? 3 : place === 2 ? 2 : 1; G.medals.push(medal);
    G.places = (G.places || []).concat([place]); setRivalK(rivalK() * (place === 1 ? 0.95 : place === 4 ? 1.06 : 1));
    if (G.bestToday == null || T < G.bestToday) G.bestToday = T;
    var last = session.done();
    var line = (place === 1 ? 'You won! Your name goes on the Cup! ' : PLACE[place] + ' place. ') + secs(T) + ' seconds.' + (isBest ? ' New best!' : '');   /* the stakes (G-CART review 1, story): a win puts his name on the Mountain Cup */
    K.payoff({ bg: 'game-race-finish', alt: 'A boy in a red kart crosses the finish line', who: [], stars: medal, line: line,
      go: last ? 'Next' : 'Race again',
      onDone: function () { if (last) return end(); G.race++; resetRace(); countdown(); } });
    var sc = document.querySelector('.gk-payscene');
    if (sc) { var m = document.createElement('div'); m.className = 'fc-medal m' + place; m.innerHTML = (place === 1 ? '<img src="' + pic('game-race-trophy') + '" alt="A gold trophy">' : '') + '<b>' + PLACE[place] + '</b>'; sc.appendChild(m); }
  }
  function resetRace() { resetRivals(); if (G.goat && G.goat.el) G.goat.el.remove(); G.goat = null; G.haz = []; G.beat = null; G.air = 0; G.landed = null; G.parts = []; G.finWait = false; G.nitro = 0; G.nitroOn = 0; G.gates = 0; G.gateRight = 0; G.inRoadRight = 0; G.splits = []; G.clock = 0; G.boost = 0; G.skid = 0; S.filled = 0; S.redraw(); top(); }
  function end() {
    G.mode = 'end'; K.music.stop(); var rep = F.report(), n = G.medals.length, gold = G.medals.filter(function (m) { return m === 3; }).length;
    var wins = (G.places || []).filter(function (x) { return x === 1; }).length;
    ui.innerHTML = '<div class="fc-cover"><div class="fc-panel">' + (wins ? '<img class="fc-cup" src="' + pic('game-race-trophy') + '" alt="The Mountain Cup">' : '') + '<h1>' + (wins ? 'Your name is on the Cup!' : 'Great racing!') + '</h1><p class="fc-big">' + n + ' ' + (n === 1 ? 'race' : 'races') + (G.bestToday != null ? ' · best ' + secs(G.bestToday) + ' s' : '') + '</p>' +
      ((G.places || []).filter(function (x) { return x === 1; }).length ? '<p class="fc-big">' + G.places.filter(function (x) { return x === 1; }).length + ' ' + (G.places.filter(function (x) { return x === 1; }).length === 1 ? 'win' : 'wins') + '!</p>' : '') +
      '<p>' + rep.right + ' right gates. ' + G.skipped + ' wrong gates you did not take.' + (gold ? ' ' + gold + ' gold ' + (gold === 1 ? 'medal' : 'medals') + '.' : '') + '</p>' +
      S.finish(Math.max(0, Math.max.apply(null, G.medals.concat([0])))) + '<button class="st-go" type="button">' + (FROM_LESSON ? 'Back to the lesson' : 'Done') + '</button></div></div>';
    try { localStorage.setItem('focus-cart-report', JSON.stringify({ day: new Date().toDateString(), level: LV.id, report: rep })); } catch (e) {}
    ui.querySelector('.fc-panel > .st-go').onclick = back;
  }
  function back() { K.hush(); if (FROM_LESSON) window.parent.postMessage('half-done', location.origin); else location.href = '/all/'; }

  /* ---------- the screens ---------- */
  function top() {
    ui.innerHTML = '<div class="fc-top">' + S.hud() + '<div class="fc-map" aria-label="The race"><span>' + esc(course().name) + ' · Gate <b class="fc-n">' + G.gates + '</b>/' + RACE + '</span>' +
      '<b class="fc-place p' + (G.place || 4) + '">' + PLACE[G.place || 4] + '</b><span class="fc-nitro" aria-label="Nitro"><i></i><i></i><i></i></span><b class="fc-clock">0.0</b><button class="fc-small fc-set" type="button">Settings</button></div></div><div class="fc-fact" aria-live="polite"></div>';
    S.wire(); ui.querySelector('.fc-set').onclick = settings;
  }
  function settings() {
    var was = G.mode; if (was === 'play') { G.mode = 'pause'; session.pause(); }
    var p = document.createElement('div'); p.className = 'fc-panel';
    function draw() {
      p.innerHTML = '<h2>Settings</h2>' +
        '<div class="fc-switch"><span>Steering</span><button class="fc-small" data-k="steer" aria-pressed="' + prefs.steer + '">' + (prefs.steer ? 'On' : 'Off') + '</button></div>' +
        '<div class="fc-switch"><span>Speed</span><button class="fc-small" data-k="speed" aria-pressed="' + prefs.speed + '">' + (prefs.speed ? 'On' : 'Off') + '</button></div>' +
        '<p>With these off, the gates wait for you. Tap the right one.</p><button class="st-go" type="button">Back</button>';
      [].forEach.call(p.querySelectorAll('[data-k]'), function (b) { b.onclick = function () { prefs[b.dataset.k] = !prefs[b.dataset.k]; prefs.save(); draw(); }; });
      p.querySelector('.st-go').onclick = function () { cover.remove(); if (was === 'play') { G.mode = 'play'; session.go(); } };
    }
    var cover = document.createElement('div'); cover.className = 'fc-cover'; cover.appendChild(p); draw(); ui.appendChild(cover);
  }
  function start() {
    if (!LV) return chooser();
    if (session.done()) {
      ui.innerHTML = '<div class="fc-panel"><h1>The Downhill Run</h1><p>You raced today. Come back tomorrow!</p><button class="st-go" type="button">' + (FROM_LESSON ? 'Back to the lesson' : 'Done') + '</button></div>';
      ui.querySelector('.st-go').onclick = back; return;
    }
    var b = best();
    ui.innerHTML = '<div class="fc-panel"><h1>The Downhill Run</h1><h2>' + esc(LV.name) + '</h2><p>Drive through the gate with the answer.</p>' +
      (b ? '<p class="fc-best">Your best: <b>' + secs(b.time) + ' s</b></p>' : '') +
      '<button class="st-go" type="button">Start</button><br><button class="fc-small fc-set" type="button">Settings</button></div>';
    var go = ui.querySelector('.st-go'); go.disabled = true; ready(function () { go.disabled = false; });
    go.onclick = function () { K.music.play('game-music-play'); opening(); };
    ui.querySelector('.fc-set').onclick = settings;
  }
  function ready(cb) {   /* Start waits for the pictures (at most 4 s), so the first race is never empty */
    ['game-race-kart-red', 'game-race-kart-green', 'game-race-kart-yellow', 'game-race-kart-blue', 'game-race-gate', 'game-race-trophy'].forEach(img);
    var t0 = Date.now(), iv = setInterval(function () {
      var all = Object.keys(IMG).every(function (k) { return IMG[k].complete; });
      if (all || Date.now() - t0 > 4000) { clearInterval(iv); cb(); } }, 80);
  }
  function chooser() {
    ui.innerHTML = '<div class="fc-panel"><h1>The Downhill Run</h1><p>Which times facts?</p><div class="fc-levels">' +
      B.levels.map(function (l) { return '<button type="button" data-lv="' + l.id + '">' + esc(l.name) + '</button>'; }).join('') + '</div></div>';
    [].forEach.call(ui.querySelectorAll('[data-lv]'), function (b) { b.onclick = function () { LV = B.level(b.dataset.lv); start(); }; });
  }
  function opening() {
    var seen = false; try { seen = localStorage.getItem('focus-race-opened') === new Date().toDateString(); } catch (e) {}
    if (seen || Q.get('skip') === '1') return play();
    ui.innerHTML = '';
    K.opening({ title: 'The Downhill Run', scenes: [
      { bg: 'game-race-start', alt: 'Four karts at the top of a mountain road', line: 'The Mountain Cup! Four karts race down the mountain.' },
      { bg: 'game-race-start', focus: { x: 14, y: 38, zoom: 1.8 }, alt: 'The red kart at the start', line: 'You drive the red kart. Each gate has a number.' },
      { bg: 'game-race-finish', alt: 'A boy in a red kart crosses the finish line', line: 'Drive through the right answer. Win, and your name goes on the Cup!' }
    ], onDone: function () { try { localStorage.setItem('focus-race-opened', new Date().toDateString()); } catch (e) {} play(); } });
    var sc = document.querySelector('.gk-scene[data-i="1"]');
    if (sc) { var box = document.createElement('div'); box.className = 'fc-opcart'; sc.appendChild(box);
      var w = Math.min(sc.clientWidth * (L.phone ? 0.42 : 0.26), 300), c = document.createElement('div'); c.className = 'fc-spr'; box.appendChild(c); var ch = sprite(c, BOX.board, w);
      box.style.width = w + 'px'; box.style.height = ch + 'px'; c.innerHTML = '<span class="fc-optag">24</span>'; }
  }
  /* 3, 2, 1, GO! then the race */
  function countdown() {
    G.mode = 'count'; var n = 3, el = document.createElement('div'); el.className = 'fc-count'; ui.appendChild(el);
    function show() {
      el.textContent = n > 0 ? n : 'GO!'; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
      K.sound(n > 0 ? 'sfx-whoosh-2' : 'game-jingle-start', n > 0 ? 0.3 : 0.6);
      if (n > 0) { n--; setTimeout(show, Q.get('skip') === '1' ? 120 : 700); return; }
      setTimeout(function () { el.remove(); }, 500);
      G.mode = 'play'; session.go(); twist(); spawn();
    }
    show();
  }
  function twist() {
    var c = course(), say = { plain: '', eagle: 'Eagle Ridge! Watch the sky.', gold: 'Gold gates! Take one only if it is right.', fade: 'Sunset! Keep the fact in your head.', night: 'The night run! Your headlight shows the way.' }[c.twist];
    if (G.race === 0) say = prefs.steer && prefs.speed ? 'Tap a lane to steer. Pass them all!' : 'Tap the right gate.';
    road.classList.toggle('fc-night', c.twist === 'night');   /* the karts dim at night; the gate numbers stay bright */
    if (c.twist === 'night' || session.left() < 160000) K.music.play('game-music-boss');
    if (say) setTimeout(function () { banner('<b>' + say + '</b>'); S.speak(say); }, 300);
  }
  function play() {
    P = F.pressure({ steps: STEPS, every: 4, warm: { first: 10, need: 8 } });
    resetRace(); countdown();
  }

  /* ---------- input: arrows, W and S, a tap on a lane, a swipe ---------- */
  addEventListener('keydown', function (e) {
    if (G.mode !== 'play') return;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { steer(G.lane - 1); e.preventDefault(); }
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { steer(G.lane + 1); e.preventDefault(); }
    if ((e.key === ' ' || e.key === 'Enter') && G.row && !G.row.done && (!prefs.speed)) { var o = null; G.row.items.forEach(function (x) { if (x.lane === G.lane) o = x; }); if (o) land(o); }
  });
  var sy = null;
  road.addEventListener('pointerdown', function (e) {
    if (G.mode !== 'play') return; var p = local(e.clientX, e.clientY); sy = p.y;
    if (p.y >= L.top - L.lh * 0.3) steer(Math.floor((p.y - L.top) / L.lh));
  });
  road.addEventListener('pointerup', function (e) { if (sy == null) return; var p = local(e.clientX, e.clientY), d = p.y - sy; sy = null; if (Math.abs(d) > 40 && p.y < L.top) steer(G.lane + (d > 0 ? 1 : -1)); });
  /* THE HILL: the road and the world tilt down the mountain (more on the steep drops, a kick at each crest); the fact card and the
     buttons on top never tilt. A tap is turned back into road space, so a tap on a lane is that lane. */
  var TZ = 1.1;
  function origin() { return { x: L.cartX + L.cw * 0.6, y: L.lane(1) }; }
  function local(x, y) { var o = origin(), a = -G.tilt * Math.PI / 180, dx = (x - o.x) / TZ, dy = (y - o.y) / TZ;
    return { x: o.x + dx * Math.cos(a) - dy * Math.sin(a), y: o.y + dx * Math.sin(a) + dy * Math.cos(a) }; }
  /* words on the road (tags, bubbles) are placed where they show on the screen, then turned back into road space,
     so the road's tilt and zoom never push them off the edge */
  function toRoad(x, y) { return road.style.transform ? local(x, y) : { x: x, y: y }; }
  function onScreen(x, y, w) { var p = road.style.transform ? scr(x, y) : { x: x, y: y }, q = toRoad(Math.max(8, Math.min(L.W - w, p.x)), p.y);
    return 'translate(' + q.x.toFixed(0) + 'px,' + q.y.toFixed(0) + 'px)'; }
  function tiltTick(dt) {
    var steep = G.mode === 'play' && (G.gates === 4 || G.gates === 5 || G.gates === 10), want = K.still() ? 0 : G.mode === 'play' || G.mode === 'count' ? (steep ? 6.5 : 3.5) * (L.phone ? 0.55 : 1) : 0;
    if (G.tiltKick) { G.tiltKick = Math.max(0, G.tiltKick - dt * 1.4); want -= 6 * Math.sin(G.tiltKick * Math.PI); }
    if (steep && !G.saidSteep && G.mode === 'play') { G.saidSteep = G.race + 1; banner('<b>Steep drop!</b>'); }
    if (!steep && G.saidSteep && G.gates > 5 && G.gates < 10) G.saidSteep = 0;
    var t = G.tilt + (want - G.tilt) * Math.min(1, dt * 3);
    if (Math.abs(t - G.tilt) < 0.005 && G.tiltSet) return; G.tilt = t; G.tiltSet = true;
    var o = origin(), tf = Math.abs(t) < 0.01 ? '' : 'rotate(' + t.toFixed(2) + 'deg) scale(' + TZ + ')', or = o.x.toFixed(0) + 'px ' + o.y.toFixed(0) + 'px';
    road.style.transformOrigin = or; road.style.transform = tf; road.style.transition = tf ? 'none' : '';   /* the tilt is set every frame: a CSS transition on it would restart each frame (slow on a Chromebook) */
  }

  /* ---------- the world, every frame ---------- */
  function cover(im, x, y, w, h, a) {
    if (!im.complete || !im.naturalWidth) return; var k = Math.max(w / im.naturalWidth, h / im.naturalHeight), iw = im.naturalWidth * k, ih = im.naturalHeight * k;
    cx.globalAlpha = a == null ? 1 : a; cx.drawImage(im, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih); cx.globalAlpha = 1;
  }
  function band(name, y, h, off) {   /* one wide picture repeated side by side */
    var a = img(name); if (!a.naturalWidth) return; var w = a.naturalWidth * h / a.naturalHeight, x = -((off % w) + w) % w;
    for (; x < L.W; x += w) cx.drawImage(a, x, y, w, h);
  }
  var pat = null, eagle = { x: -1 };
  /* road space -> screen: the road (and everything on it) slopes down the mountain by G.tilt; the sky and far hills stay level */
  function scr(x, y) { var o = origin(), a = G.tilt * Math.PI / 180, dx = (x - o.x) * TZ, dy = (y - o.y) * TZ;
    return { x: o.x + dx * Math.cos(a) - dy * Math.sin(a), y: o.y + dx * Math.sin(a) + dy * Math.cos(a) }; }
  function trail(x0, y0, w, h) {
    var t = img('game-tex-trail'); if (!t.naturalWidth) return; if (!pat) pat = cx.createPattern(t, 'repeat');
    var ts = L.lh * 1.6 / t.naturalHeight; cx.save(); cx.beginPath(); cx.rect(x0, y0, w, h); cx.clip();
    cx.translate(x0 - (G.scroll % (t.naturalWidth * ts)), L.top); cx.scale(ts, ts); cx.fillStyle = pat;
    cx.fillRect(-t.naturalWidth, (y0 - L.top) / ts - t.naturalHeight, (w + t.naturalWidth * ts * 3) / ts, h / ts + t.naturalHeight * 2); cx.restore();
  }
  function draw() {
    var W = L.W, Hh = L.H, c = course(), spd = 1 + G.boost * 1.5 + G.zoom, o = origin();
    cover(img(c.sky), 0, 0, W, Hh);
    var ph = Math.min(Hh * 0.24, W * 0.3); band('game-sky-peaks', L.top - ph * 1.25, ph, G.scroll * 0.03);
    var hh = Math.min(Hh * 0.2, W * 0.25); band('game-river-pano-day', L.top - hh * 0.85, hh, G.scroll * 0.12);
    /* the eagle flies over Eagle Ridge (and now and then on the other courses) */
    if (c.twist === 'eagle' || G.race % 2) { if (eagle.x < -300) eagle.x = W + 200; eagle.x -= 2.2; if (eagle.x < -300 && c.twist !== 'eagle') eagle.x = W * 4;
      drawBox(BOX.eagle[Math.floor(G.clock * 4) % 2], eagle.x, L.top * 0.18 + Math.sin(G.clock) * 12, Math.min(90, Hh * 0.12)); }
    /* the hillside below the road where the road drops away (the same trail ground, in shade) */
    if (Math.abs(G.tilt) > 0.05) { var lo = Math.min(scr(0, L.top).y, scr(W, L.top).y); trail(0, lo, W, Hh - lo); cx.fillStyle = 'rgba(70,45,20,.35)'; cx.fillRect(0, lo, W, Hh - lo); }
    /* pines and rocks at the far edge of the road rush past (upright, standing on the sloped edge) */
    var step = 230, off = G.scroll * 0.9;
    for (var k = Math.floor(off / step) - 2; k * step - off < W * 1.3 + step; k++) {
      var x = k * step - off, n = ((k * 7) % 5 + 5) % 5, pt = scr(x, L.top + 8);
      if (n < 3) drawBox(BOX.pines[n], pt.x, pt.y - L.lh * (n === 1 ? 1.5 : 1.25), L.lh * (n === 1 ? 1.5 : 1.25));
      else drawBox(BOX.rocks[n - 3], pt.x + 40, pt.y - L.lh * 0.45 - 2, L.lh * 0.45);
    }
    /* THE ROAD, tilted with the hill */
    cx.save(); cx.translate(o.x, o.y); cx.rotate(G.tilt * Math.PI / 180); cx.scale(TZ, TZ); cx.translate(-o.x, -o.y);
    var x0 = -W * 0.6, x1 = W * 1.6;
    trail(x0, L.top, x1 - x0, Hh * 1.5);
    /* light only: the road edge, the lanes, his lane */
    var g = cx.createLinearGradient(0, L.top - 6, 0, L.top + 14); g.addColorStop(0, 'rgba(60,40,10,0)'); g.addColorStop(1, 'rgba(60,40,10,.25)'); cx.fillStyle = g; cx.fillRect(x0, L.top - 6, x1 - x0, 20);
    cx.strokeStyle = 'rgba(255,248,225,.55)'; cx.lineWidth = 3; cx.setLineDash([26, 22]); cx.lineDashOffset = G.scroll;
    for (var i = 1; i < 3; i++) { var y = L.top + i * L.lh; cx.beginPath(); cx.moveTo(x0, y); cx.lineTo(x1, y); cx.stroke(); }
    cx.setLineDash([]);
    if (G.mode === 'play') { cx.fillStyle = 'rgba(255,240,170,.16)'; cx.fillRect(x0, L.top + G.laneY * L.lh, x1 - x0, L.lh); }
    if (G.boost > 0.05 && cart.x != null) { var bx = cart.x + 10, by = cart.y + cart.h * 0.75, rr = 40 + 60 * G.boost, bg = cx.createRadialGradient(bx, by, 2, bx, by, rr);
      bg.addColorStop(0, 'rgba(255,190,60,' + 0.7 * G.boost + ')'); bg.addColorStop(1, 'rgba(255,120,30,0)'); cx.fillStyle = bg; cx.fillRect(bx - rr, by - rr, rr * 2, rr * 2); }
    G.haz.forEach(function (h) {   /* the rocks: the library's boulders, rolling down onto the road (code adds only the roll) */
      if (h.kind === 'eagle') { var eh = L.lh * 0.9; drawBox(BOX.eagle[Math.floor(G.clock * 8 + h.x / 40) % 2], h.x, L.lane(h.lane) - eh * 0.75 + Math.sin(h.x / 50) * 6, eh); return; }
      var size = L.lh * (h.kind ? 0.8 : 1.05), bx = ROCKS[h.kind], im = img(bx[0]); if (!im.naturalWidth) return;
      var hl = h.lf != null ? h.lf : h.lane, w = size * (bx[3] - bx[1]) / (bx[4] - bx[2]), y = L.lane(hl) + L.lh * 0.36 - size - h.drop * L.lh * 1.4;
      cx.fillStyle = 'rgba(40,25,10,.25)'; cx.beginPath(); cx.ellipse(h.x + w / 2, L.lane(hl) + L.lh * 0.36, w * 0.45, 7, 0, 0, 6.283); cx.fill();
      if (h.hit) cx.globalAlpha = 0.5;
      cx.save(); cx.translate(h.x + w / 2, y + size / 2); cx.rotate(h.kind === 0 ? 0 : -h.r); cx.drawImage(im, bx[1], bx[2], bx[3] - bx[1], bx[4] - bx[2], -w / 2, -size / 2, w, size); cx.restore(); cx.globalAlpha = 1;
    });
    if (G.goat) { var gh = L.lh * 0.95; drawBox(GOAT, G.goat.x, L.top + L.lh * 0.12 - gh, gh); }   /* the goat by the road (library picture) */
    partsDraw(false);
    cx.restore();
    partsDraw(true);   /* fireworks: in the sky, level */
    if (!K.still() && spd > 1.2) { cx.strokeStyle = 'rgba(255,255,255,' + Math.min(0.7, (spd - 1) * 0.35) + ')'; cx.lineWidth = 2;
      for (var s = 0; s < 14; s++) { var sx = (((s * 337 - G.scroll * 2.4) % (W + 200)) + W + 200) % (W + 200) - 100, sy2 = 30 + ((s * 97) % (Hh - 60)), len = 60 + spd * 40;
        cx.beginPath(); cx.moveTo(sx, sy2); cx.lineTo(sx + len, sy2); cx.stroke(); } }
    if (c.twist === 'night') { cx.fillStyle = 'rgba(10,16,48,.52)'; cx.fillRect(0, 0, W, Hh); nightLights(W, o); }
  }
  /* THE NIGHT RUN (Midbar-style set piece, light only, RULES 17): his headlight lights the road ahead; the rivals' lamps glow */
  function beam(fx, fy, len, spread, a) {
    var g = cx.createLinearGradient(fx, 0, fx + len, 0); g.addColorStop(0, 'rgba(255,226,150,' + a + ')'); g.addColorStop(1, 'rgba(255,226,150,0)');
    cx.fillStyle = g; cx.beginPath(); cx.moveTo(fx, fy - 5); cx.lineTo(fx + len, fy - spread); cx.lineTo(fx + len, fy + spread * 0.75); cx.lineTo(fx, fy + 5); cx.closePath(); cx.fill();
    var rg = cx.createRadialGradient(fx, fy, 1, fx, fy, 22); rg.addColorStop(0, 'rgba(255,245,210,' + Math.min(1, a * 2.2) + ')'); rg.addColorStop(1, 'rgba(255,230,160,0)'); cx.fillStyle = rg; cx.fillRect(fx - 22, fy - 22, 44, 44);
  }
  function nightLights(W, o) {
    if (cart.x == null || (G.mode !== 'play' && G.mode !== 'count')) return;
    cx.save(); cx.translate(o.x, o.y); cx.rotate(G.tilt * Math.PI / 180); cx.scale(TZ, TZ); cx.translate(-o.x, -o.y);
    cx.globalCompositeOperation = 'lighter';
    var flick = K.still() ? 1 : 0.92 + 0.08 * Math.sin(G.clock * 23);
    beam(cart.x + cart.w * 0.93, cart.y + cart.h * 0.6, W * 0.62, L.lh * 0.8, 0.4 * flick);
    RIVALS.forEach(function (r) { if (r.lx != null && r.el && r.el.style.display !== 'none') beam(r.lx, r.ly, W * 0.2, L.lh * 0.35, 0.22); });
    cx.restore();
  }
  var last = performance.now();
  function tick(now) {
    watchSpeed(now - last); var dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
    if (G.mode === 'play' || G.mode === 'start' || G.mode === 'count') {
      var kn = P ? P.knobs() : STEPS[0], sp = (L.W - L.catchX) / (BASE_T / (prefs.speed ? kn.speed : 0.85));
      G.stall = Math.min(1, G.stall + dt / 1.2);
      if (G.freeze > 0) { G.freeze -= dt; dt = 0; }
      if (G.mode === 'play' && !G.beat && !G.air) { G.clock += dt; moveRivals(dt); }
      G.zoom = Math.max(0, G.zoom - dt / 1.1); G.boost = Math.max(0, G.boost - dt / 1.3); G.skid = Math.max(0, G.skid - dt);
      var v = sp * (G.mode === 'play' ? G.stall : G.mode === 'count' ? 0 : 0.35) * (1 + G.zoom * 1.2) * (G.gates >= RACE - 3 ? 1.12 : 1);
      if (G.mode === 'play' && G.row && !G.row.done) {
        var stopAt = prefs.speed ? -1e9 : L.catchX + 40;
        /* ZOOM: he chose a lane within 2.5 s of the row showing and kept it for 0.6 s: the row rushes to him, right or wrong
           (the speed never tells him which gate is right; only the pass is judged, and only a right quick pass plays a trick) */
        var mv = G.row.moved;
        if (prefs.steer && prefs.speed && !G.row.quick && mv && mv - G.row.t0 < 2500 && performance.now() - mv > 600) G.row.quick = true;
        G.row.x = Math.max(stopAt, G.row.x - v * dt * (G.row.quick ? 3.2 : 1));
        if (G.row.x <= L.catchX) arrive();
      }
      G.scroll += (G.mode === 'play' && G.row && !G.row.done && !prefs.speed && G.row.x <= L.catchX + 41 ? 0 : v * (1 + G.boost * 1.5)) * dt;
    }
    if (G.mode === 'play') beatTick(dt, (L.W - L.catchX) / BASE_T * G.stall);
    if (G.goat && G.mode === 'play') goatTick(dt);
    airTick(dt); partsTick(dt); tiltTick(dt);
    RIVALS.forEach(function (r) { if (r.spin > 0) r.spin = Math.max(0, r.spin - dt); });
    G.laneY += (G.lane - G.laneY) * Math.min(1, dt * 14);
    if (G.row) G.row.items.forEach(function (o) {
      if (!o.el || o.el.classList.contains('hit')) return;
      var y = L.lane(o.lane) + L.lh * 0.38 - o.h, x = G.row.x;
      o.el.dataset.x = x; o.el.dataset.y = y; o.el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    });
    if (G.mode === 'play') { var ck = ui.querySelector('.fc-clock'); if (ck) ck.textContent = secs(G.clock); }
    draw(); if (cart.el) placeCart(false);
    requestAnimationFrame(tick);
  }

  /* ---------- go ---------- */
  S.mount({ grower: { label: 'Gates', slots: RACE }, key: 'focus-cart', lesson: false });
  layout(); makeCart(); addEventListener('resize', layout);
  start(); requestAnimationFrame(tick);
  /* for the tests (v2/tests/focus-cart.js): read-only state and a way to steer */
  window.__fc = { G: G, L: L, prefs: prefs, steps: STEPS, P: function () { return P; }, session: session, steer: function (l) { if (G.row && l === G.lane) G.row.moved = performance.now() - 600; steer(l); },
    row: function () { return G.row ? G.row.items.map(function (o) { return { v: o.v, lane: o.lane, kind: o.kind || '' }; }) : null; },
    fact: function () { return G.row ? { a: G.row.it.a, b: G.row.it.b } : null; } };
})();
