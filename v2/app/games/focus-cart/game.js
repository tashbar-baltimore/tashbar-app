/* v2/app/games/focus-cart/game.js: THE FRUIT CART (row C-FOCUS, the first focus-training game; HoS 2026-12-20: "let's do this for sure").
   The game half of the Grade 3 times lessons (g3-math times1-4). Rules: docs/games/FOCUS-TRAINING.md; scorecard docs/v2-all/GREAT-GAMES.md.
   Story: it is Friday. The towns on the road need fruit for Shabbos. The student pulls the farm cart down the road; each fact rolls
   toward the cart as a row of fruit baskets with numbers. Catch the basket with the answer, steer away from the look-alikes (the real
   mistakes: 54 for 7 × 8). Every 10 baskets the cart reaches a town and its stall fills. The sun goes down as the session goes on;
   after about 15 minutes the last town is reached before Shabbos and the game ends by itself.
   TWO JOBS AT ONCE: steering (lanes) and the fact. PRESSURE (FOCUS.pressure): speed, how many look-alikes, how close they look, and
   at the top the fact card fades (keep it in mind). It starts only after 8 of the first 10 are right. THE SKILL NEVER MOVES: the level
   is the lesson's. Missing 3 of 5 at the easiest pressure stops the road and shows "How to do it". The same fact missed twice shows
   the lesson's way for it. Steering and speed can be switched off (Settings, or ?steer=0&speed=0 from a teacher or parent).
   Money: the lesson stage's jar, the server's rates (STAGE.rates), PREVIEW until the server is wired. Right or wrong: only CARTBANK.judge.
   Pictures (from art/): /pics/game-sky-day-1.webp /pics/game-sky-gold-1.webp /pics/game-sky-dusk-1.webp /pics/dash-w3-far-1.webp
   /pics/dash-w3-far-2.webp /pics/game-harbour-backdrop-1.webp /pics/game-harbour-backdrop-2.webp /pics/dash-w5b-far-1.webp
   /pics/dash-w5b-far-2.webp /pics/game-far-goldencity-1.webp /pics/game-far-goldencity-2b.webp /pics/game-tex-trail.webp
   /pics/game-sky-houses.webp /pics/game-sky-lamps.webp /pics/game-cart-boy-sheet-1.webp /pics/game-cart-boy-sheet-2.webp
   /pics/game-cart-boy-sheet-3.webp /pics/game-cart-boy-sheet-4.webp /pics/game-cart-baskets-1.webp /pics/game-cart-baskets-2.webp
   /pics/game-cart-baskets-3.webp /pics/game-cart-load-2.webp /pics/g1-market-square-bg.webp
   /pics/g1-harvest-market-bg.webp /pics/g1-shabbos-street-bg.webp /pics/g1-clock-tower-town-bg.webp /pics/g1-treehouse-village-bg.webp
   /pics/kabc-ari-happy.webp /pics/kabc-eli-happy.webp /pics/kabc-dovid-happy.webp /pics/kabc-tzvi-happy.webp
   Sounds: /sounds/game-music-play.mp3 /sounds/game-sfx-sparkle.mp3 /sounds/game-sfx-stone-2.mp3 /sounds/sfx-whoosh-2.mp3
   /sounds/game-jingle-summit.mp3 /sounds/game-sfx-soft-miss.mp3 */
(function () {
  'use strict';
  var B = window.CARTBANK, F = window.FOCUS, S = window.STAGE, K = window.GKIT, H = window.SKYHELP, SB = window.SKYBANK;
  var Q = new URLSearchParams(location.search), FROM_LESSON = Q.get('from') === 'lesson';
  var ROAD = 10, BASE_T = 6.2;   /* facts per road; seconds a basket takes from the edge to the cart at the easiest pressure */
  /* THE PRESSURE STEPS (lowest first). speed: how fast the baskets come; lures: look-alikes in a row (1 or 2 of 3 lanes); close: how
     close they look (1 far .. 3 the nearest real mistakes); fade: the fact card fades after 2.5 s (keep it in mind) */
  var STEPS = [
    { name: 'easy', speed: 1.0, lures: 1, close: 2, fade: false },
    { name: 'steady', speed: 1.12, lures: 2, close: 2, fade: false },
    { name: 'brisk', speed: 1.25, lures: 2, close: 2, fade: false },
    { name: 'quick', speed: 1.4, lures: 2, close: 3, fade: false },
    { name: 'fast', speed: 1.55, lures: 2, close: 3, fade: false },
    { name: 'faster', speed: 1.7, lures: 2, close: 3, fade: true },
    { name: 'top', speed: 1.85, lures: 2, close: 3, fade: true }
  ];
  /* the places on the road: each road is somewhere new (GREAT-GAMES 7); the towns where the stall fills */
  var PLACES = [
    { far: ['dash-w3-far-1', 'dash-w3-far-2'], farH: 0.42, town: 'g1-market-square-bg', name: 'the green hills' },
    { far: ['game-harbour-backdrop-1', 'game-harbour-backdrop-2'], farH: 0.2, town: 'g1-clock-tower-town-bg', name: 'the sea road' },
    { far: ['dash-w5b-far-1', 'dash-w5b-far-2'], farH: 0.42, town: 'g1-treehouse-village-bg', name: 'the river valley' },
    { far: ['game-far-goldencity-1', 'game-far-goldencity-2b'], farH: 0.26, town: 'g1-shabbos-street-bg', name: 'the city road' }
  ];
  var KIDS = ['kabc-ari-happy', 'kabc-eli-happy', 'kabc-dovid-happy', 'kabc-tzvi-happy'];
  var BOX = {   /* where each thing sits on its sheet (x0, y0, x1, y1), from the art/ files */
    sheet: { 'game-cart-boy-sheet-1': [512, 512], 'game-cart-boy-sheet-2': [512, 512], 'game-cart-boy-sheet-3': [512, 512], 'game-cart-boy-sheet-4': [512, 512],
      'game-cart-baskets-1': [512, 512], 'game-cart-baskets-2': [512, 512], 'game-cart-baskets-3': [512, 512], 'game-cart-load-2': [512, 512], 'game-sky-houses': [1098, 366], 'game-sky-lamps': [1024, 512] },
    /* FOCUS-CART-1: fruit baskets with a blank tag (apples, pears, oranges); the boy pulling the cart, one frame per file, all on one box */
    baskets: [['game-cart-baskets-1', 12, 82, 500, 490], ['game-cart-baskets-2', 12, 82, 500, 490], ['game-cart-baskets-3', 12, 82, 500, 490]],
    full: ['game-cart-load-2', 12, 100, 500, 490],
    walk: [['game-cart-boy-sheet-1', 10, 105, 502, 492], ['game-cart-boy-sheet-2', 10, 105, 502, 492]],
    cheer: ['game-cart-boy-sheet-3', 10, 105, 502, 492], oops: ['game-cart-boy-sheet-4', 10, 105, 502, 492],
    houses: [['game-sky-houses', 19, 47, 347, 349], ['game-sky-houses', 384, 44, 715, 349], ['game-sky-houses', 752, 45, 1078, 349]],
    lamp: ['game-sky-lamps', 193, 21, 320, 489]
  };
  BOX.basket = BOX.baskets[0]; BOX.cart = BOX.walk[0];
  function pic(n) { return '/pics/' + n + '.webp'; }
  var IMG = {};
  function img(n) { if (!IMG[n]) { IMG[n] = new Image(); IMG[n].src = pic(n); } return IMG[n]; }
  ['game-sky-day-1', 'game-sky-gold-1', 'game-sky-dusk-1', 'game-tex-trail', 'game-sky-houses', 'game-sky-lamps'].forEach(img);
  PLACES.forEach(function (p) { p.far.forEach(img); });
  function nb(t) { return String(t).replace(/(\d) × (\d)/g, '$1\u00a0×\u00a0$2'); }   /* "10 × 4" never breaks across lines */
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(s) { return document.querySelector(s); }
  var ui = $('#ui'), road = $('#road'), cv = $('#world'), cx = cv.getContext('2d');

  /* a cut-out from a sheet as a div's background, w wide (height from the box) */
  function sprite(el, box, w) {
    var sh = BOX.sheet[box[0]], bw = box[3] - box[1], bh = box[4] - box[2], k = w / bw;
    el.style.width = w + 'px'; el.style.height = bh * k + 'px';
    el.style.backgroundImage = 'url(' + pic(box[0]) + ')';
    el.style.backgroundSize = sh[0] * k + 'px ' + sh[1] * k + 'px';
    el.style.backgroundPosition = (-box[1] * k) + 'px ' + (-box[2] * k) + 'px';
    return bh * k;
  }

  /* ---------- the level: the lesson's (from ?skill= the handoff gives, or ?lv=) ---------- */
  var LV = (Q.get('skill') && B.bySkill(Q.get('skill'))) || (Q.get('lv') && B.level(Q.get('lv'))) || null;
  var prefs = F.prefs('focus-cart');
  if (Q.get('fresh') === '1') { try { localStorage.removeItem('focus-focus-cart'); } catch (e) {} }
  var session = F.session({ key: 'focus-cart', minutes: 15, ms: Q.get('ms') ? Number(Q.get('ms')) : null });
  var P = null;   /* the pressure dial */
  var G = { mode: 'start', road: 0, inRoad: 0, roadRight: 0, rows: 0, scroll: 0, lane: 1, laneY: 1, stall: 1, rowEl: [], row: null,
    queue: [], last: [], missed: {}, kinds: [], prevMiss: {}, done: 0, skipped: 0, caught: 0, gold: 0, towns: 0, roadStart: 0, freeze: 0, zoom: 0, twist: 'plain', lastRoad: false, friend: null };
  /* the towns he filled: today and every day (things he keeps, GREAT-GAMES 8) */
  var TK = 'focus-cart-towns';
  function loadTowns() { try { return JSON.parse(localStorage.getItem(TK) || '{}') || {}; } catch (e) { return {}; } }
  function saveTowns() { var t = loadTowns(), d = new Date().toDateString(); if (t.day !== d) { t.day = d; t.today = 0; } t.today = (t.today || 0) + 1; t.total = (t.total || 0) + 1; try { localStorage.setItem(TK, JSON.stringify(t)); } catch (e) {} }
  G.dayTowns = function () { var t = loadTowns(); return t.day === new Date().toDateString() ? t.today || 0 : 0; };
  G.allTowns = function () { return loadTowns().total || 0; };

  /* ---------- layout ---------- */
  var L = {};
  function layout() {
    var dpr = Math.min(2, window.devicePixelRatio || 1), W = innerWidth, Hh = innerHeight;
    cv.width = W * dpr; cv.height = Hh * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var top = Hh * (W < 700 ? 0.5 : 0.56), bot = Hh * 0.97, lh = (bot - top) / 3;
    L = { W: W, H: Hh, top: top, bot: bot, lh: lh, phone: W < 700 };
    L.lane = function (i) { return top + (i + 0.5) * lh; };
    L.k = function (i) { return 0.84 + 0.08 * i; };   /* farther lanes a little smaller */
    L.cw = Math.min(W * (L.phone ? 0.3 : 0.2), lh * 2.3);   /* cart width */
    L.bw = Math.min(W * (L.phone ? 0.24 : 0.13), lh * 1.05);   /* basket width: a round basket stays inside its lane, so every number shows */
    L.cartX = W * (L.phone ? 0.02 : 0.05);
    L.catchX = L.cartX + L.cw * 1.45;   /* just in front of the boy, who pulls the cart */
    if (cart.el) placeCart(true);
  }

  /* ---------- the cart and the student ---------- */
  var cart = { el: null, boy: null, load: null, frame: 0 };
  function makeCart() {
    cart.el = document.createElement('div'); cart.el.className = 'fc-spr fc-cart'; road.appendChild(cart.el);
    cart.load = document.createElement('div'); cart.load.className = 'fc-spr'; cart.el.appendChild(cart.load);
    cart.boy = document.createElement('div'); cart.boy.className = 'fc-spr fc-boy'; road.appendChild(cart.boy);
    placeCart(true);
  }
  function placeCart(size) {
    /* one picture of the boy pulling the cart (FOCUS-CART-1); cart.el is a clear box on top of it that holds the baskets he caught */
    var k = L.k(G.laneY), w = L.cw * k * 1.5, bx = BOX.walk[0], h = w * (bx[4] - bx[2]) / (bx[3] - bx[1]);
    if (size || cart.w !== w) { cart.w = w; cart.h = h; cart.el.style.width = w + 'px'; cart.el.style.height = h + 'px'; cart.n = -1; }
    var y = L.top + (G.laneY + 0.5) * L.lh + L.lh * 0.42 - h, x = L.cartX + (G.stall < 1 ? -6 * (1 - G.stall) : 0);
    cart.el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    cart.el.style.zIndex = 17 + Math.round(G.laneY * 10);
    /* the load: every basket caught on this road sits in the cart (something that grows) */
    if (cart.n !== G.inRoadRight) { cart.n = G.inRoadRight; cart.load.innerHTML = '';
      for (var j = 0; j < Math.min(ROAD, G.inRoadRight); j++) { var m = document.createElement('i'); m.className = 'fc-spr'; cart.load.appendChild(m);
        var mw = w * 0.13, mh = sprite(m, BOX.baskets[j % 3], mw); m.style.transform = 'translate(' + (w * (0.03 + (j % 5) * 0.075) + Math.floor(j / 5) * mw * 0.3) + 'px,' + (h * 0.52 - mh * 0.8 - Math.floor(j / 5) * mh * 0.5) + 'px)'; } }
    var pose = G.pose || BOX.walk[Math.abs(Math.floor(G.scroll / 70)) % 2];
    sprite(cart.boy, pose, w);
    cart.boy.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    cart.boy.style.zIndex = 16 + Math.round(G.laneY * 10);
  }
  function steer(to) {
    if (G.mode !== 'play' || !prefs.steer) return;
    to = Math.max(0, Math.min(2, to)); if (to === G.lane) return;
    G.lane = to; K.sound('sfx-whoosh-2', 0.18);
    if (G.row && !G.row.done) G.row.moved = performance.now();
  }

  /* ---------- a row of baskets: one fact ---------- */
  function pickFact() {
    var n = G.rows;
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
    /* the lanes: with one look-alike, one lane stays empty (a random one) */
    var lanes = F.shuffle([0, 1, 2]).slice(0, row.length);
    G.row = { i: i, it: it, t0: performance.now(), x: L.W + 30, done: false, items: row.map(function (o, j) { return { v: o.v, kind: o.kind, why: o.why, k: o.k, lane: lanes[j] }; }) };
    G.rows++; S.item();
    if (G.twist === 'gold' && Math.random() < 0.4) G.row.items[Math.floor(Math.random() * G.row.items.length)].gold = true;   /* a gold tag on any basket, right or wrong: the colour never tells him the answer */
    G.rowEl = G.row.items.map(function (o) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'fc-crate'; b.dataset.v = o.v; b.dataset.lane = o.lane;
      b.setAttribute('aria-label', 'Basket ' + o.v);
      var k = L.k(o.lane), w = L.bw * k, bk = document.createElement('i'); bk.className = 'fc-bk'; b.appendChild(bk);
      var h = sprite(bk, BOX.baskets[(G.rows + o.lane) % 3], w); b.style.width = w + 'px'; b.style.height = h + 'px';
      b.innerHTML += '<span class="fc-tag' + (o.gold ? ' gold' : '') + '">' + esc(o.v) + '</span>';
      b.style.zIndex = 12 + o.lane * 10; o.el = b; o.w = w; o.h = h;
      b.addEventListener('pointerdown', function (e) { e.stopPropagation(); tapCrate(o); });
      b.style.transform = 'translate(' + (L.W + 30) + 'px,' + (L.lane(o.lane) + L.lh * 0.38 - h) + 'px)'; b.dataset.x = L.W + 30;
      road.appendChild(b); return b;
    });
    fact(it, kn);
    S.speak(it.a + ' times ' + it.b);
  }
  function fact(it, kn) {
    var f = $('.fc-fact'); if (!f) return;
    f.className = 'fc-fact'; f.innerHTML = it.a + ' × ' + it.b + ' = ?<small>Catch the answer.</small>';
    clearTimeout(G.fadeT); if (kn && kn.fade) G.fadeT = setTimeout(function () { if (G.row && !G.row.done) f.classList.add('dim'); }, 2500);
  }
  function tapCrate(o) {
    if (G.mode !== 'play' || !G.row || G.row.done) return;
    if (!prefs.steer || !prefs.speed) { G.lane = o.lane; land(o); return; }   /* steering or speed off: the tap catches it */
    if (o.lane === G.lane) G.row.moved = performance.now() - 600;   /* a tap on the basket in his lane: he is sure */
    steer(o.lane);
  }
  /* the row reaches the cart: what is in his lane is what he catches */
  function arrive() {
    var r = G.row; if (!r || r.done) return;
    if (!prefs.steer) { land(null); return; }   /* steering off: only a tap catches */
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
  /* ZOOM AND TRICKS (docs/v2-all/ZOOM-AND-TRICKS.md): a quick right first try makes the cart fly for a moment and the student does a
     trick; never the same trick twice in a row; no money for speed; a miss never gets one */
  var TRICKS = [['fc-t-hop', 'Hop!'], ['fc-t-spin', 'Spin!'], ['fc-t-flip', 'Flip!'], ['fc-t-wiggle', 'Wiggle!'], ['fc-t-jump', 'High jump!']], lastTrick = -1;
  function trick(big) {
    var n; do { n = Math.floor(Math.random() * TRICKS.length); } while (n === lastTrick); lastTrick = n;
    var t = TRICKS[n], el = cart.boy; el.classList.remove.apply(el.classList, TRICKS.map(function (x) { return x[0]; })); void el.offsetWidth; el.classList.add(t[0]);
    var pop = document.createElement('div'); pop.className = 'fc-trick' + (big ? ' big' : ''); pop.textContent = big ? 'Zoom! ' + t[1] : t[1];
    pop.style.left = (L.cartX + cart.w * 1.2) + 'px'; pop.style.top = (L.lane(G.laneY) - L.lh * 1.4) + 'px'; road.appendChild(pop);
    K.sound('sfx-whoosh-2', 0.35); setTimeout(function () { pop.remove(); el.classList.remove(t[0]); }, 1000);
    G.zoom = 1;
  }
  var STREAK = ['3 in a row!', 'On fire!', 'Super cart!', 'Unstoppable!'];
  function land(o) {
    var r = G.row; if (!r || r.done) return; r.done = true; clearTimeout(G.fadeT);
    var right = null; r.items.forEach(function (x) { if (B.judge(LV.id, r.i, x.v).ok) right = x; });
    var ok = !!o && B.judge(LV.id, r.i, o.v).ok, f = $('.fc-fact');
    if (f) { f.classList.remove('dim'); f.classList.add(ok ? 'ok' : 'no'); f.innerHTML = r.it.a + ' × ' + r.it.b + ' = ' + esc(right ? right.v : '') + '<small>' + (ok ? 'Right!' : 'This is the answer.') + '</small>'; }
    F.note(r.it, ok, ok ? null : o);
    var res = P.answer(ok), quick = ok && (r.quick || (!prefs.steer || !prefs.speed) && performance.now() - r.t0 < 3000);
    if (ok) {
      G.inRoadRight++; G.roadRight++; G.caught++; G.skipped += r.items.length - 1; G.kinds.push('ok'); if (G.kinds.length > 5) G.kinds.shift();
      if (G.inRoadRight === ROAD - 3) setTimeout(function () { S.banner('<b>3 more to the town!</b>'); K.music.level(10); }, 350);
      var el = o.el; S.right(el); S.filled = Math.min(ROAD, G.inRoadRight); S.redraw(); K.sound('game-sfx-sparkle', 0.5); K.music.level(S.streak);
      /* the catch: a short freeze, a small kick of the road, the basket flies into the cart */
      G.freeze = 0.12; road.classList.remove('fc-kick'); void road.offsetWidth; road.classList.add('fc-kick');
      var dx = L.cartX + cart.w * 0.4 - parseFloat(el.dataset.x || 0), dy = (L.lane(G.lane) - L.lh * 0.6) - parseFloat(el.dataset.y || 0);
      el.classList.add('hit'); el.style.transform = 'translate(' + (parseFloat(el.dataset.x) + dx) + 'px,' + (parseFloat(el.dataset.y) + dy) + 'px) scale(.3)'; el.style.opacity = 0;
      var n2 = ui.querySelector('.fc-n'); if (n2) n2.textContent = G.inRoadRight;
      if (o.gold) { G.gold++; S.banner('<b>A golden basket!</b>'); K.sound('game-sfx-crystal', 0.6); }
      if (quick) trick(S.streak > 0 && S.streak % 4 === 0); else { G.pose = BOX.cheer; setTimeout(function () { G.pose = null; }, 500); }
      if (S.streak >= 5 && S.streak % 5 === 0 && !K.still()) { document.body.classList.add('fc-push'); setTimeout(function () { document.body.classList.remove('fc-push'); }, 900); }
      if (S.streak >= 3 && S.streak % 3 === 0) setTimeout(function () { S.banner('<b>' + STREAK[(S.streak / 3 - 1) % STREAK.length] + '</b>'); }, 300);
      if (G.friend) G.friend.classList.add('fc-cheer');
      r.items.forEach(function (x) { if (x !== o) { x.el.style.opacity = 0.35; } });
      next(quick ? 420 : 650, res);
    } else {
      /* a miss costs: the cart stops, one basket falls out of it, the streak ends */
      S.wrong(o ? o.el : f); K.sound('game-sfx-stone-2', 0.4); G.stall = 0.05; G.pose = BOX.oops; setTimeout(function () { G.pose = null; }, 900);
      if (G.inRoadRight > 0) { G.inRoadRight--; S.filled = Math.max(0, S.filled - 1); S.redraw(); }
      var nn = ui.querySelector('.fc-n'); if (nn) nn.textContent = G.inRoadRight;
      if (o) o.el.classList.add('bump');
      if (right) right.el.classList.add('fc-right');
      why(r.it, o ? o.why : 'You let ' + right.v + ' go by.', o && o.k != null ? o.k : null);
      G.queue.push({ i: r.i, due: G.rows + 2 });   /* it comes back 2 facts later */
      var k = r.it.a + 'x' + r.it.b; G.missed[k] = (G.missed[k] || 0) + 1;
      /* the same kind of mistake twice in the last 5 answers: name it and teach it */
      G.kinds.push(o ? o.kind : 'pass'); if (G.kinds.length > 5) G.kinds.shift();
      var prev = o && o.kind ? G.prevMiss[o.kind] : null; if (o && o.kind) G.prevMiss[o.kind] = { v: o.v, why: o.why, r: r.it.a * r.it.b };
      var kind = o && o.kind && G.kinds.filter(function (x) { return x === o.kind; }).length >= 2 ? o.kind : null;
      if (res.stuck) { setTimeout(function () { howTo(r.it, true); }, 2300); return; }
      if (G.missed[k] === 2 || kind) { G.kinds = []; var byFact = G.missed[k] === 2; setTimeout(function () { twice(r.it, byFact ? null : kind, o, prev); }, 2300); return; }
      next(2300, res);
    }
  }
  /* the reason for a miss: one plain line and the lesson's picture of the fact, under the fact card (the right basket stays in view) */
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
      if (G.inRoadRight >= ROAD) return town(true);
      if (session.done()) return town(false);
      spawn();
    }, ms);
  }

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
      '<p class="fc-big">' + it.a + ' × ' + it.b + ' = ' + esc(right) + '</p><button class="st-go" type="button">Back on the road</button>';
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

  /* ---------- a town: the stall fills only with baskets caught right (GKIT.payoff), then the next road ---------- */
  function town(full) {
    G.mode = 'town'; session.pause(); clearRow(); K.music.play('game-music-play');
    if (full) { G.towns++; saveTowns(); }
    var stars = G.roadRight >= ROAD + 0 && G.rows - G.roadStart <= ROAD + 1 ? 3 : G.rows - G.roadStart <= ROAD + 4 ? 2 : 1, last = session.done(), pl = PLACES[G.road % PLACES.length];
    var who = F.shuffle(KIDS.slice()).slice(0, L.phone ? 1 : 2).map(function (k, j) { return { pic: k, alt: 'A boy jumps for joy', side: j || L.phone ? 'right' : 'left' }; });   /* the phone: one friend, so the cart has room */
    var line = full ? (last ? 'The last stall is full. Good Shabbos!' : 'The stall is full. On to the next town!') : 'The sun has set. Good Shabbos!';
    K.payoff({ bg: last ? 'g1-shabbos-street-bg' : pl.town, alt: 'A town street in the sun', who: full ? who : [], stars: full ? stars : 0, line: line,
      go: last ? 'Next' : 'Next road',
      onDone: function () { if (last) return end(); G.road++; G.roadRight = 0; G.inRoadRight = 0; G.roadStart = G.rows; S.filled = 0; S.redraw(); top(); G.mode = 'play'; session.go(); roadTwist(); spawn(); } });
    if (full) payCart();
  }
  /* the cart rolls into the town and his baskets go up onto the stall, one by one; under it, today's towns */
  function payCart() {
    var sc = document.querySelector('.gk-payscene'); if (!sc) return;
    var box = document.createElement('div'); box.className = 'fc-paycart'; sc.appendChild(box);
    var w = Math.min(sc.clientWidth * 0.34, 300), c = document.createElement('div'); c.className = 'fc-spr fc-pc'; box.appendChild(c); var ch = sprite(c, BOX.full, w);   /* the cart heaped with fruit */
    for (var j = 0; j < ROAD; j++) { var m = document.createElement('i'); m.className = 'fc-spr fc-pb'; box.appendChild(m);
      var mw = w * 0.2, mh = sprite(m, BOX.baskets[j % 3], mw);
      /* they sit in a stack on the ground by the cart: 4, 3, 2, 1 */
      var tier = j < 4 ? 0 : j < 7 ? 1 : j < 9 ? 2 : 3, col = j - [0, 4, 7, 9][tier];
      m.style.setProperty('--x0', (w * 0.12 + (j % 5) * w * 0.12) + 'px'); m.style.setProperty('--y0', (-ch * 0.05 - Math.floor(j / 5) * mw * 0.3) + 'px');
      m.style.setProperty('--x1', (w * 1.08 + (col + tier / 2) * mw * 0.92) + 'px'); m.style.setProperty('--y1', (ch - mh - tier * mh * 0.78) + 'px');
      m.style.animationDelay = (0.9 + j * 0.18) + 's'; }
    sc.appendChild(townStrip());
  }
  function townStrip() {
    var n = G.dayTowns(), all = Math.max(4, n + (session.done() ? 0 : 1)), d = document.createElement('div'); d.className = 'fc-towns'; d.setAttribute('aria-label', n + ' towns filled today');
    for (var j = 0; j < all; j++) { var b = document.createElement('i'); b.className = 'fc-spr' + (j < n ? ' on' : ''); sprite(b, BOX.baskets[j % 3], 46); d.appendChild(b); }
    return d;
  }
  function end() {
    G.mode = 'end'; K.music.stop(); var rep = F.report();
    ui.innerHTML = '<div class="fc-cover"><div class="fc-panel"><h1>Good Shabbos!</h1><p class="fc-big">You filled <b>' + G.dayTowns() + '</b> ' + (G.dayTowns() === 1 ? 'town' : 'towns') + ' today.</p>' +
      '<p>' + rep.right + ' right baskets. ' + G.skipped + ' wrong ones you did not take.' + (G.gold ? ' ' + G.gold + ' golden.' : '') + '</p>' +
      S.finish(G.dayTowns() >= 4 ? 3 : G.dayTowns() >= 2 ? 2 : G.dayTowns() >= 1 ? 1 : 0) + '<button class="st-go" type="button">' + (FROM_LESSON ? 'Back to the lesson' : 'Done') + '</button></div></div>';
    try { localStorage.setItem('focus-cart-report', JSON.stringify({ day: new Date().toDateString(), level: LV.id, report: rep })); } catch (e) {}
    ui.querySelector('.fc-big').after(townStrip());
    ui.querySelector('.fc-panel > .st-go').onclick = back;
  }
  function back() { K.hush(); if (FROM_LESSON) window.parent.postMessage('half-done', location.origin); else location.href = '/all/'; }

  /* ---------- the screens ---------- */
  function top() {
    ui.innerHTML = '<div class="fc-top">' + S.hud() + '<div class="fc-map" aria-label="The road to Shabbos"><span>Town ' + (G.road + 1) + ' · <b class="fc-n">' + G.inRoadRight + '</b>/' + ROAD + '</span><i><b style="width:' + Math.round(session.part() * 100) + '%"></b></i>' +
      '<button class="fc-small fc-set" type="button">Settings</button></div></div><div class="fc-fact" aria-live="polite"></div>';
    S.wire(); ui.querySelector('.fc-set').onclick = settings;
  }
  function settings() {
    var was = G.mode; if (was === 'play') { G.mode = 'pause'; session.pause(); }
    var p = document.createElement('div'); p.className = 'fc-panel';
    function draw() {
      p.innerHTML = '<h2>Settings</h2>' +
        '<div class="fc-switch"><span>Steering</span><button class="fc-small" data-k="steer" aria-pressed="' + prefs.steer + '">' + (prefs.steer ? 'On' : 'Off') + '</button></div>' +
        '<div class="fc-switch"><span>Speed</span><button class="fc-small" data-k="speed" aria-pressed="' + prefs.speed + '">' + (prefs.speed ? 'On' : 'Off') + '</button></div>' +
        '<p>With these off, the baskets wait for you. Tap the right one.</p><button class="st-go" type="button">Back</button>';
      [].forEach.call(p.querySelectorAll('[data-k]'), function (b) { b.onclick = function () { prefs[b.dataset.k] = !prefs[b.dataset.k]; prefs.save(); draw(); }; });
      p.querySelector('.st-go').onclick = function () { cover.remove(); if (was === 'play') { G.mode = 'play'; session.go(); } };
    }
    var cover = document.createElement('div'); cover.className = 'fc-cover'; cover.appendChild(p); draw(); ui.appendChild(cover);
  }
  function start() {
    if (!LV) return chooser();
    if (session.done()) {
      ui.innerHTML = '<div class="fc-panel"><h1>The Fruit Cart</h1><p>You pulled the cart today. Come back tomorrow!</p><button class="st-go" type="button">' + (FROM_LESSON ? 'Back to the lesson' : 'Done') + '</button></div>';
      ui.querySelector('.st-go').onclick = back; return;
    }
    ui.innerHTML = '<div class="fc-panel"><h1>The Fruit Cart</h1><h2>' + esc(LV.name) + '</h2><p>Catch the basket with the answer.</p>' +
      '<button class="st-go" type="button">Start</button><br><button class="fc-small fc-set" type="button">Settings</button></div>';
    var go = ui.querySelector('.st-go'); go.disabled = true; ready(function () { go.disabled = false; });
    go.onclick = function () { K.music.play('game-music-play'); opening(); };
    ui.querySelector('.fc-set').onclick = settings;
  }
  /* Start waits for the road's pictures (at most 4 s), so the first road is never empty */
  function ready(cb) {
    ['game-cart-boy-sheet-1', 'game-cart-boy-sheet-2', 'game-cart-boy-sheet-3', 'game-cart-boy-sheet-4', 'game-cart-baskets-1', 'game-cart-baskets-2', 'game-cart-baskets-3', 'game-cart-load-2'].forEach(img);
    var t0 = Date.now(), iv = setInterval(function () {
      var all = Object.keys(IMG).every(function (k) { return IMG[k].complete; });
      if (all || Date.now() - t0 > 4000) { clearInterval(iv); cb(); } }, 80);
  }
  function chooser() {
    ui.innerHTML = '<div class="fc-panel"><h1>The Fruit Cart</h1><p>Which times facts?</p><div class="fc-levels">' +
      B.levels.map(function (l) { return '<button type="button" data-lv="' + l.id + '">' + esc(l.name) + '</button>'; }).join('') + '</div></div>';
    [].forEach.call(ui.querySelectorAll('[data-lv]'), function (b) { b.onclick = function () { LV = B.level(b.dataset.lv); start(); }; });
  }
  function opening() {
    var seen = false; try { seen = localStorage.getItem('focus-cart-opened') === new Date().toDateString(); } catch (e) {}
    if (seen || Q.get('skip') === '1') return play();
    ui.innerHTML = '';
    K.opening({ title: 'The Fruit Cart', scenes: [
      { bg: 'g1-market-square-bg', alt: 'A market square with empty stalls', line: 'It is Friday. The towns need fruit for Shabbos.', who: [{ pic: 'kabc-ari-happy', alt: 'A boy', side: 'left' }] },
      { bg: 'g1-harvest-market-bg', alt: 'A farm with crates of fruit and a wooden cart', line: 'Each basket on the road has a number.', who: [{ pic: 'kabc-eli-happy', alt: 'A boy', side: 'right' }] },
      { bg: 'g1-shabbos-street-bg', alt: 'A long street to town', line: 'You pull the cart. Catch the answer. Skip the wrong ones.', who: [{ pic: 'kabc-tzvi-happy', alt: 'A boy', side: 'right' }] }
    ], onDone: function () { try { localStorage.setItem('focus-cart-opened', new Date().toDateString()); } catch (e) {} play(); } });
    /* scene 3: the student who pulls the cart is the one on the road */
    var sc = document.querySelector('.gk-scene[data-i="2"]');
    if (sc) { var box = document.createElement('div'); box.className = 'fc-opcart'; sc.appendChild(box);
      var w = Math.min(sc.clientWidth * (L.phone ? 0.7 : 0.4), 420), c = document.createElement('div'); c.className = 'fc-spr'; box.appendChild(c); var ch = sprite(c, BOX.walk[0], w);
      box.style.width = w + 'px'; box.style.height = ch + 'px'; }
  }
  /* SOMETHING NEW EVERY ROAD (GREAT-GAMES 7): a friend who cheers, golden baskets, lamps that light, and the last road at sunset */
  var TWISTS = ['plain', 'friend', 'gold', 'lamps'];
  function roadTwist() {
    if (G.friend) { G.friend.remove(); G.friend = null; }
    G.twist = TWISTS[G.road % TWISTS.length];
    G.lastRoad = G.road > 0 && session.left() < 160000; if (G.lastRoad) G.twist = 'lamps';
    /* a friend by the road on every road (he turns and cheers on a right catch) */
    { var f = document.createElement('img'); f.className = 'fc-friend'; f.src = pic(KIDS[G.road % KIDS.length]); f.alt = 'A friend cheers by the road';
      road.appendChild(f); G.friend = f; f.addEventListener('animationend', function () { f.classList.remove('fc-cheer'); }); }
    var say = G.lastRoad ? 'The last road! Each right basket lights a lamp.' : { friend: 'A friend waits on this road.', gold: 'Gold baskets! Take one only if it is right.', lamps: 'Each right basket lights a lamp.', plain: '' }[G.twist];
    if (G.road === 0) say = prefs.steer && prefs.speed ? 'Tap a lane to move the cart.' : 'Tap the right basket.';   /* the first road: how to play */
    if (G.lastRoad) K.music.play('game-music-boss');
    if (say) setTimeout(function () { S.banner('<b>' + say + '</b>'); S.speak(say); }, 300);
  }
  function play() {
    P = F.pressure({ steps: STEPS, every: 4, warm: { first: 10, need: 8 } });
    G.inRoad = 0; G.roadRight = 0; G.inRoadRight = 0;
    G.roadStart = G.rows; top(); G.mode = 'play'; session.go(); roadTwist(); spawn();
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
    if (G.mode !== 'play') return; sy = e.clientY;
    if (e.clientY >= L.top - L.lh * 0.3) steer(Math.floor((e.clientY - L.top) / L.lh));
  });
  road.addEventListener('pointerup', function (e) { if (sy == null) return; var d = e.clientY - sy; sy = null; if (Math.abs(d) > 40 && e.clientY < L.top) steer(G.lane + (d > 0 ? 1 : -1)); });

  /* ---------- the world, every frame ---------- */
  function cover(im, x, y, w, h, a) {
    if (!im.complete || !im.naturalWidth) return; var k = Math.max(w / im.naturalWidth, h / im.naturalHeight), iw = im.naturalWidth * k, ih = im.naturalHeight * k;
    cx.globalAlpha = a == null ? 1 : a; cx.drawImage(im, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih); cx.globalAlpha = 1;
  }
  function strip(names, y, h, off) {   /* a far layer of two pictures side by side, repeated */
    var a = img(names[0]), b = img(names[1]); if (!a.naturalWidth || !b.naturalWidth) return;
    var wa = a.naturalWidth * h / a.naturalHeight, wb = b.naturalWidth * h / b.naturalHeight, span = wa + wb, x = -((off % span) + span) % span;
    for (; x < L.W; x += span) { cx.drawImage(a, x, y, wa, h); cx.drawImage(b, x + wa, y, wb, h); }
  }
  var pat = null;
  function draw() {
    var W = L.W, Hh = L.H, part = session ? Math.max(session.part(), G.lastRoad ? 0.9 : 0) : 0, pl = PLACES[G.road % PLACES.length];
    /* the sky: day, then gold, then dusk as Shabbos comes */
    cover(img('game-sky-day-1'), 0, 0, W, L.top + 20);
    if (part > 0.35) cover(img('game-sky-gold-1'), 0, 0, W, L.top + 20, Math.min(1, (part - 0.35) / 0.3));
    if (part > 0.75) cover(img('game-sky-dusk-1'), 0, 0, W, L.top + 20, Math.min(1, (part - 0.75) / 0.25));
    /* far hills, then houses and lamps on the far side of the road */
    var fh = Math.min(Hh * pl.farH, W * 0.45); strip(pl.far, L.top - fh + L.lh * 0.12, fh, G.scroll * 0.06);
    var hs = img('game-sky-houses'), lp = img('game-sky-lamps'), step = 520, off = G.scroll * 0.55;
    for (var k = Math.floor(off / step) - 1; k * step - off < W + step; k++) {
      var x = k * step - off, n = ((k % 6) + 6) % 6;
      if (n === 1 || n === 4) { var hb = BOX.houses[(k >>> 0) % 3], s = L.lh * 1.25 / (hb[4] - hb[2]); if (hs.naturalWidth) cx.drawImage(hs, hb[1], hb[2], hb[3] - hb[1], hb[4] - hb[2], x, L.top - (hb[4] - hb[2]) * s + 6, (hb[3] - hb[1]) * s, (hb[4] - hb[2]) * s); }
      else { var lb = BOX.lamp, s2 = L.lh * 1.15 / (lb[4] - lb[2]), ly = L.top - (lb[4] - lb[2]) * s2 + 8; if (lp.naturalWidth) cx.drawImage(lp, lb[1], lb[2], lb[3] - lb[1], lb[4] - lb[2], x + 200, ly, (lb[3] - lb[1]) * s2, (lb[4] - lb[2]) * s2);
        if (G.twist === 'lamps' && G.inRoadRight > 0) { var gx = x + 200 + (lb[3] - lb[1]) * s2 / 2, gy = ly + 28 * s2 * 4, rr = 18 + 6 * G.inRoadRight, gg = cx.createRadialGradient(gx, gy, 2, gx, gy, rr);   /* light only: the lamps glow as the stall fills */
          gg.addColorStop(0, 'rgba(255,220,120,.85)'); gg.addColorStop(1, 'rgba(255,200,90,0)'); cx.fillStyle = gg; cx.fillRect(gx - rr, gy - rr, rr * 2, rr * 2); } }
    }
    /* the road: the trail picture, moving under the cart */
    var t = img('game-tex-trail');
    if (t.naturalWidth) { if (!pat) pat = cx.createPattern(t, 'repeat');
      var ts = L.lh * 1.6 / t.naturalHeight; cx.save(); cx.beginPath(); cx.rect(0, L.top, W, Hh - L.top); cx.clip();
      cx.translate(-(G.scroll % (t.naturalWidth * ts)), L.top); cx.scale(ts, ts); cx.fillStyle = pat; cx.fillRect(0, 0, (W + t.naturalWidth * ts * 2) / ts, (Hh - L.top) / ts + 2); cx.restore(); }
    /* light only: the edge of the road and the lanes (code draws movement and light, never things) */
    var g = cx.createLinearGradient(0, L.top - 6, 0, L.top + 14); g.addColorStop(0, 'rgba(60,40,10,0)'); g.addColorStop(1, 'rgba(60,40,10,.25)'); cx.fillStyle = g; cx.fillRect(0, L.top - 6, W, 20);
    cx.strokeStyle = 'rgba(255,248,225,.55)'; cx.lineWidth = 3; cx.setLineDash([26, 22]); cx.lineDashOffset = G.scroll;
    for (var i = 1; i < 3; i++) { var y = L.top + i * L.lh; cx.beginPath(); cx.moveTo(0, y); cx.lineTo(W, y); cx.stroke(); }
    cx.setLineDash([]);
    if (G.mode === 'play') { cx.fillStyle = 'rgba(255,240,170,.16)'; cx.fillRect(0, L.top + G.laneY * L.lh, W, L.lh); }   /* his lane, softly lit */
  }
  var last = performance.now();
  function tick(now) {
    var dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
    if (G.mode === 'play' || G.mode === 'start') {
      var kn = P ? P.knobs() : STEPS[0], sp = (L.W - L.catchX) / (BASE_T / (prefs.speed ? kn.speed : 0.85));
      G.stall = Math.min(1, G.stall + dt / 1.2);
      if (G.freeze > 0) { G.freeze -= dt; dt = 0; }
      G.zoom = Math.max(0, G.zoom - dt / 1.1);
      var v = sp * (G.mode === 'play' ? G.stall : 0.35) * (1 + G.zoom * 1.2) * (G.inRoadRight >= ROAD - 3 ? 1.12 : 1);   /* the last 3 before a town come a little quicker */
      if (G.mode === 'play' && G.row && !G.row.done) {
        var stopAt = prefs.speed ? -1e9 : L.catchX + 40;   /* speed off: the baskets wait in front of the cart */
        /* ZOOM: he chose a lane within 2.5 s of the row showing and kept it for 0.6 s: the row rushes to the cart, right or wrong
           (the speed never tells him which basket is right; only the catch is judged, and only a right quick catch plays a trick) */
        var mv = G.row.moved;
        if (prefs.steer && prefs.speed && !G.row.quick && mv && mv - G.row.t0 < 2500 && performance.now() - mv > 600) G.row.quick = true;
        G.row.x = Math.max(stopAt, G.row.x - v * dt * (G.row.quick ? 3.2 : 1));
        if (G.row.x <= L.catchX) arrive();
      }
      G.scroll += (G.mode === 'play' && G.row && !G.row.done && !prefs.speed && G.row.x <= L.catchX + 41 ? 0 : v) * dt;
    }
    G.laneY += (G.lane - G.laneY) * Math.min(1, dt * 14);
    if (G.row) G.row.items.forEach(function (o) {
      if (!o.el || o.el.classList.contains('hit')) return;
      var y = L.lane(o.lane) + L.lh * 0.38 - o.h, x = G.row.x;
      o.el.dataset.x = x; o.el.dataset.y = y; o.el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    });
    if (G.mode === 'play') { var b = ui.querySelector('.fc-map b'); if (b) b.style.width = Math.round(session.part() * 100) + '%'; }
    if (G.friend) { var fh = (parseFloat(cart.boy.style.height) || L.lh * 1.5) * 0.9; G.friend.style.height = fh + 'px'; G.friend.style.left = (L.W * (L.phone ? 0.62 : 0.5)) + 'px'; G.friend.style.top = (L.top - fh + L.lh * 0.4) + 'px';   /* he stands at the edge of the road */ }
    draw(); if (cart.el) placeCart(false);
    requestAnimationFrame(tick);
  }

  /* ---------- go ---------- */
  S.mount({ grower: { label: 'Your cart', slots: ROAD }, key: 'focus-cart', lesson: false });
  G.inRoadRight = 0;
  layout(); makeCart(); addEventListener('resize', layout);
  start(); requestAnimationFrame(tick);
  /* for the tests (v2/tests/focus-cart.js): read-only state and a way to steer */
  window.__fc = { G: G, L: L, prefs: prefs, steps: STEPS, P: function () { return P; }, session: session, steer: function (l) { if (G.row && l === G.lane) G.row.moved = performance.now() - 600; steer(l); },
    row: function () { return G.row ? G.row.items.map(function (o) { return { v: o.v, lane: o.lane, kind: o.kind || '' }; }) : null; },
    fact: function () { return G.row ? { a: G.row.it.a, b: G.row.it.b } : null; } };
})();
