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
   /pics/game-sky-houses.webp /pics/game-sky-lamps.webp /pics/game-sky-cart.webp /pics/game-sky-boy-sheet-1.webp
   /pics/game-sky-boy-sheet-2.webp /pics/dash-props-camp-1.webp /pics/dash-card.webp /pics/g1-market-square-bg.webp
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
    sheet: { 'dash-props-camp-1': [1100, 440], 'game-sky-cart': [1024, 512], 'game-sky-boy-sheet-1': [1024, 512], 'game-sky-boy-sheet-2': [1024, 512], 'game-sky-houses': [1098, 366], 'game-sky-lamps': [1024, 512] },
    basket: ['dash-props-camp-1', 376, 161, 733, 329],
    cart: ['game-sky-cart', 542, 248, 993, 477],
    load: ['game-sky-cart', 30, 201, 482, 477],
    walk: [['game-sky-boy-sheet-1', 256, 94, 512, 488], ['game-sky-boy-sheet-1', 512, 94, 768, 488]],
    cheer: ['game-sky-boy-sheet-2', 0, 94, 256, 488], oops: ['game-sky-boy-sheet-2', 256, 94, 512, 488],
    houses: [['game-sky-houses', 19, 47, 347, 349], ['game-sky-houses', 384, 44, 715, 349], ['game-sky-houses', 752, 45, 1078, 349]],
    lamp: ['game-sky-lamps', 193, 21, 320, 489]
  };
  function pic(n) { return '/pics/' + n + '.webp'; }
  var IMG = {};
  function img(n) { if (!IMG[n]) { IMG[n] = new Image(); IMG[n].src = pic(n); } return IMG[n]; }
  ['game-sky-day-1', 'game-sky-gold-1', 'game-sky-dusk-1', 'game-tex-trail', 'game-sky-houses', 'game-sky-lamps'].forEach(img);
  PLACES.forEach(function (p) { p.far.forEach(img); });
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
    queue: [], last: [], missed: {}, done: 0, skipped: 0, caught: 0 };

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
    L.bw = Math.min(W * (L.phone ? 0.27 : 0.15), lh * 1.75);   /* basket width */
    L.cartX = W * (L.phone ? 0.02 : 0.05);
    L.catchX = L.cartX + L.cw * 1.25;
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
    var k = L.k(G.laneY), w = L.cw * k;
    if (size || cart.w !== w) { cart.h = sprite(cart.el, BOX.cart, w); cart.w = w; }
    var y = L.top + (G.laneY + 0.5) * L.lh + L.lh * 0.38 - cart.h, x = L.cartX + (G.stall < 1 ? -6 * (1 - G.stall) : 0);
    cart.el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    cart.el.style.zIndex = 15 + Math.round(G.laneY * 10);
    /* the load: every basket caught on this road sits in the cart (something that grows) */
    if (cart.n !== G.inRoadRight || size) { cart.n = G.inRoadRight; cart.load.innerHTML = '';
      for (var j = 0; j < Math.min(ROAD, G.inRoadRight); j++) { var m = document.createElement('i'); m.className = 'fc-spr'; cart.load.appendChild(m);
        var mw = w * 0.24, mh = sprite(m, BOX.basket, mw); m.style.transform = 'translate(' + (w * 0.1 + (j % 5) * w * 0.12) + 'px,' + (cart.h * 0.18 - mh * 0.6 - Math.floor(j / 5) * mh * 0.45) + 'px)'; } }
    var pose = G.pose || BOX.walk[Math.abs(Math.floor(G.scroll / 70)) % 2];
    var bh = sprite(cart.boy, pose, w * 0.52);
    cart.boy.style.transform = 'translate(' + (x + w * 0.86) + 'px,' + (y + cart.h - bh + L.lh * 0.04) + 'px)';
    cart.boy.style.zIndex = 16 + Math.round(G.laneY * 10);
  }
  function steer(to) {
    if (G.mode !== 'play' || !prefs.steer) return;
    to = Math.max(0, Math.min(2, to)); if (to === G.lane) return;
    G.lane = to; K.sound('sfx-whoosh-2', 0.18);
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
    G.row = { i: i, it: it, t0: performance.now(), x: L.W + 30, done: false, items: row.map(function (o, j) { return { v: o.v, kind: o.kind, why: o.why, lane: lanes[j] }; }) };
    G.rows++; S.item();
    G.rowEl = G.row.items.map(function (o) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'fc-crate'; b.dataset.v = o.v; b.dataset.lane = o.lane;
      b.setAttribute('aria-label', 'Basket ' + o.v);
      var k = L.k(o.lane), w = L.bw * k, bk = document.createElement('i'); bk.className = 'fc-bk'; b.appendChild(bk);
      var h = sprite(bk, BOX.basket, w); b.style.width = w + 'px'; b.style.height = h + 'px';
      b.innerHTML += '<span class="fc-tag">' + esc(o.v) + '</span>';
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
    steer(o.lane);
  }
  /* the row reaches the cart: what is in his lane is what he catches */
  function arrive() {
    var r = G.row; if (!r || r.done) return;
    if (!prefs.steer) { land(null); return; }   /* steering off: only a tap catches */
    var got = null; r.items.forEach(function (o) { if (o.lane === G.lane) got = o; });
    land(got);
  }
  function land(o) {
    var r = G.row; if (!r || r.done) return; r.done = true; clearTimeout(G.fadeT);
    var right = null; r.items.forEach(function (x) { if (B.judge(LV.id, r.i, x.v).ok) right = x; });
    var ok = !!o && B.judge(LV.id, r.i, o.v).ok, f = $('.fc-fact');
    if (f) { f.classList.remove('dim'); f.classList.add(ok ? 'ok' : 'no'); f.innerHTML = r.it.a + ' × ' + r.it.b + ' = ' + esc(right ? right.v : '') + '<small>' + (ok ? 'Right!' : 'Look again.') + '</small>'; }
    F.note(r.it, ok, ok ? null : o);
    var res = P.answer(ok);
    if (ok) {
      G.inRoadRight++; G.roadRight++; G.caught++; G.skipped += r.items.length - 1;
      var el = o.el; S.right(el); K.sound('game-sfx-sparkle', 0.5); K.music.level(S.streak);
      var dx = L.cartX + cart.w * 0.4 - parseFloat(el.dataset.x || 0), dy = (L.lane(G.lane) - L.lh * 0.6) - parseFloat(el.dataset.y || 0);
      el.classList.add('hit'); el.style.transform = 'translate(' + (parseFloat(el.dataset.x) + dx) + 'px,' + (parseFloat(el.dataset.y) + dy) + 'px) scale(.3)'; el.style.opacity = 0;
      G.pose = BOX.cheer; setTimeout(function () { G.pose = null; }, 500);
      r.items.forEach(function (x) { if (x !== o) { x.el.style.opacity = 0.35; } });
      next(650, res);
    } else {
      S.wrong(o ? o.el : f); K.sound('game-sfx-stone-2', 0.4); G.stall = 0.05; G.pose = BOX.oops; setTimeout(function () { G.pose = null; }, 900);
      if (o) o.el.classList.add('bump');
      if (right) right.el.style.outline = '4px solid #2e9e4f', right.el.style.borderRadius = '18px';
      var line = o ? o.why : right.v + ' went by. Catch it next time.';
      why(o || right, line);
      G.queue.push({ i: r.i, due: G.rows + 2 });   /* it comes back 2 facts later */
      var k = r.it.a + 'x' + r.it.b; G.missed[k] = (G.missed[k] || 0) + 1;
      if (res.stuck) { setTimeout(function () { howTo(r.it, true); }, 1300); return; }
      if (G.missed[k] === 2) { setTimeout(function () { twice(r.it); }, 1300); return; }
      next(1700, res);
    }
  }
  function why(o, line) {
    var w = document.createElement('div'); w.className = 'fc-why'; w.textContent = line;
    var x = Math.max(150, Math.min(L.W - 150, parseFloat(o.el.dataset.x || L.catchX) + o.w / 2)), y = parseFloat(o.el.dataset.y || L.top) - 34;
    w.style.left = x + 'px'; w.style.top = Math.max(L.top - 40, y) + 'px'; w.style.zIndex = 60; road.appendChild(w);
    S.speak(line); setTimeout(function () { w.remove(); }, 1900);
  }
  function clearRow() { G.rowEl.forEach(function (b) { b.remove(); }); G.rowEl = []; G.row = null; }
  function next(ms, res) {
    G.wait = setTimeout(function () {
      clearRow(); G.inRoad++;
      if (G.inRoad >= ROAD) return town();
      if (session.done()) return town();
      spawn();
    }, ms);
  }

  /* ---------- How to do it: the lesson's own way (SKYHELP: the same steps as g3-math times1-4) ---------- */
  /* the lesson's picture: rows of the table number (7 × 6: 7 rows of 6), the first part blue and the rest gold, as the lesson splits it */
  function dots(a, b) {
    if (a > 10 || b > 10 || !a || !b) return '';
    var split = { 3: 2, 4: 2, 6: 3, 7: 5, 8: 4 }[a] || 0, h = '';
    for (var r = 0; r < a; r++) for (var c = 0; c < b; c++) h += '<i class="' + (split && r >= split ? 'g' : '') + '"></i>';
    return '<div class="fc-dots" style="grid-template-columns:repeat(' + b + ',14px)" role="img" aria-label="' + a + ' rows of ' + b + '">' + h + '</div>';
  }
  function howTo(it, stuck) {
    G.mode = 'help'; session.pause(); K.music.level(0);
    var si = SB.item(it.sky, it.si), steps = H.steps(si), T = { T1: [10, 5, 2, 1, 0], T2: [6, 4, 3], T3: [9, 8, 7] }[LV.id] || [9, 8, 7, 6, 5, 4, 3, 2],
      k = T.filter(function (n) { return n === it.a || n === it.b; })[0], rows = k == null ? Math.min(it.a, it.b) : k, cols = rows === it.a ? it.b : it.a;
    var panel = document.createElement('div'); panel.className = 'fc-panel fc-how';
    panel.innerHTML = '<h2>' + (stuck ? 'Slow down. Here is how.' : 'How to do it') + '</h2><p><b>' + it.a + ' × ' + it.b + '</b></p>' +
      '<ol>' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' + dots(rows, cols) +
      '<p><b>' + it.a + ' × ' + it.b + ' = ' + esc(B.judge(LV.id, it.i, '\u0000').right) + '</b></p><button class="st-go" type="button">Back on the road</button>';
    var cover = document.createElement('div'); cover.className = 'fc-cover'; cover.appendChild(panel); ui.appendChild(cover); S.speak(steps.join(' '));
    [].forEach.call(document.querySelectorAll('.fc-why'), function (w) { w.remove(); });
    panel.querySelector('.st-go').onclick = function () { K.hush(); cover.remove(); G.mode = 'play'; session.go(); if (stuck) P.step = 0; next(200); };
  }
  function twice(it) {
    G.mode = 'help'; session.pause();
    K.miss({ host: document.body, line: it.a + ' × ' + it.b + ' slipped twice. See how.', howTo: function (h) { h.close(true); G.mode = 'play'; howTo(it, false); },
      onGo: function () { G.mode = 'play'; session.go(); next(200); } });
  }

  /* ---------- a town: the stall fills (GKIT.payoff), then the next road ---------- */
  function town() {
    G.mode = 'town'; session.pause(); clearRow();
    var stars = G.roadRight >= 9 ? 3 : G.roadRight >= 7 ? 2 : 1, last = session.done(), pl = PLACES[G.road % PLACES.length];
    var who = F.shuffle(KIDS.slice()).slice(0, 2).map(function (k, j) { return { pic: k, alt: 'A boy jumps for joy', side: j ? 'right' : 'left' }; });
    K.payoff({ bg: last ? 'g1-shabbos-street-bg' : pl.town, alt: 'A town street in the sun', who: who, stars: stars,
      line: last ? 'All the towns have fruit. Good Shabbos!' : 'The stall is full. On to the next town!', go: last ? (FROM_LESSON ? 'Back to the lesson' : 'Done') : 'Next road',
      onDone: function () { if (last) return end(); G.road++; G.inRoad = 0; G.roadRight = 0; G.inRoadRight = 0; S.filled = 0; S.redraw(); top(); G.mode = 'play'; session.go(); spawn(); } });
  }
  function end() {
    G.mode = 'end'; K.music.stop(); var rep = F.report();
    ui.innerHTML = '<div class="fc-panel"><h1>Good Shabbos!</h1><p>You caught <b>' + rep.right + '</b> right baskets.</p><p>You skipped <b>' + G.skipped + '</b> wrong ones.</p>' +
      S.finish(rep.right >= 3 * ROAD ? 3 : rep.right >= ROAD ? 2 : 1) + '<button class="st-go" type="button">' + (FROM_LESSON ? 'Back to the lesson' : 'Done') + '</button></div>';
    try { localStorage.setItem('focus-cart-report', JSON.stringify({ day: new Date().toDateString(), level: LV.id, report: rep })); } catch (e) {}
    ui.querySelector('.fc-panel > .st-go').onclick = back;
  }
  function back() { K.hush(); if (FROM_LESSON) window.parent.postMessage('half-done', location.origin); else location.href = '/all/'; }

  /* ---------- the screens ---------- */
  function top() {
    ui.innerHTML = '<div class="fc-top">' + S.hud() + '<div class="fc-map" aria-label="The road to Shabbos"><span>Shabbos</span><i><b style="width:' + Math.round(session.part() * 100) + '%"></b></i>' +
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
        '<p>Off: tap the basket with the answer.</p><button class="st-go" type="button">Back</button>';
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
    ['game-sky-cart', 'game-sky-boy-sheet-1', 'game-sky-boy-sheet-2', 'dash-props-camp-1', 'dash-card'].forEach(img);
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
      { bg: 'g1-shabbos-street-bg', alt: 'A long street to town', line: 'Pull the cart. Catch the answer. Skip the wrong ones.', who: [{ pic: 'kabc-dovid-happy', alt: 'A boy', side: 'left' }, { pic: 'kabc-tzvi-happy', alt: 'A boy', side: 'right' }] }
    ], onDone: function () { try { localStorage.setItem('focus-cart-opened', new Date().toDateString()); } catch (e) {} play(); } });
  }
  function play() {
    P = F.pressure({ steps: STEPS, every: 4, warm: { first: 10, need: 8 } });
    G.inRoad = 0; G.roadRight = 0; G.inRoadRight = 0;
    top(); G.mode = 'play'; session.go(); spawn();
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
    var W = L.W, Hh = L.H, part = session ? session.part() : 0, pl = PLACES[G.road % PLACES.length];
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
      else { var lb = BOX.lamp, s2 = L.lh * 1.15 / (lb[4] - lb[2]); if (lp.naturalWidth) cx.drawImage(lp, lb[1], lb[2], lb[3] - lb[1], lb[4] - lb[2], x + 200, L.top - (lb[4] - lb[2]) * s2 + 8, (lb[3] - lb[1]) * s2, (lb[4] - lb[2]) * s2); }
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
      var v = sp * (G.mode === 'play' ? G.stall : 0.35);
      if (G.mode === 'play' && G.row && !G.row.done) {
        var stopAt = prefs.speed ? -1e9 : L.catchX + 40;   /* speed off: the baskets wait in front of the cart */
        G.row.x = Math.max(stopAt, G.row.x - v * dt);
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
    draw(); if (cart.el) placeCart(false);
    requestAnimationFrame(tick);
  }

  /* ---------- go ---------- */
  S.mount({ grower: { label: 'Your cart', slots: ROAD }, key: 'focus-cart', lesson: false });
  G.inRoadRight = 0;
  layout(); makeCart(); addEventListener('resize', layout);
  start(); requestAnimationFrame(tick);
  /* for the tests (v2/tests/focus-cart.js): read-only state and a way to steer */
  window.__fc = { G: G, L: L, prefs: prefs, steps: STEPS, P: function () { return P; }, session: session, steer: steer,
    row: function () { return G.row ? G.row.items.map(function (o) { return { v: o.v, lane: o.lane, kind: o.kind || '' }; }) : null; },
    fact: function () { return G.row ? { a: G.row.it.a, b: G.row.it.b } : null; } };
})();
