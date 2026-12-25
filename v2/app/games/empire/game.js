/* v2/app/games/empire/game.js: MARKET EMPIRE (adventure #17), the game half of Level 7 percents (g7-math/pct8, MATH.ALG.L08.02).
   He grows a business on foot through a market town: The Stand (morning), The Shop (noon, a rival across the road), The
   Marketplace (the evening rush, lamps lit). Every job is a real use of percent, done with the lesson's own price bar
   (the whole START amount is 100%; cut it into 2, 4, 5 or 10 equal parts; each part shows its percent):
     price: buy a crate at the wagon, carry it to his stall, add his percent and set the price; shoppers come and buy;
     sale:  a sale day: mark the parts that come off, set the sale price; a crowd rushes in;
     chg:   his book: last week, this week; cut the START bar and read his percent of change (− for down);
     deal:  two wagons, "$A, p% off" and "$B, q% off": he walks to the cheaper one (never found by one number alone).
   Watch me first, Together on each new kind, then 14 alone. A miss names the slip (just the part, added dollars not percent,
   divided by the new amount, the sign) with the lesson's teaching (GKIT.miss / sameTwice → the pct8 lesson); a missed job comes
   back once at the end of the place WITH NEW NUMBERS, unpaid. First-try rights bank a SPRINT; three in a row bring the rush
   (shoppers come faster: the pace follows him). Kept on this device: stars, the stall's awning colour and size, the shop sign.
   Play money in the till is the business's; real pay is STAGE.right / STAGE.wrong only (the server sets every amount). */
(function () {
  var S = window.STAGE, K = window.GKIT, B = window.EMPBANK, EW = window.EMPWORLD;
  var $ = function (q) { return document.querySelector(q); };
  var Q = new URLSearchParams(location.search);
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var PIC = { open1: '/pics/g1-market-square-bg.webp', open2: '/pics/core-c45-p-bakery.webp', open3: '/pics/mkt-street-evening.webp', end: '/pics/mkt-street-evening.webp' };
  var SND = { coin: 'royal-coin-clink', click: 'game-sfx-click', leg: 'sfx-fanfare-1', win: 'sfx-level-2', poof: 'sfx-whoosh-2', drop: 'sfx-drop-1', type: 'sfx-type-1', run: 'sfx-launch', bump: 'sfx-bump-2', bell: 'sfx-bell-1', crate: 'game-sfx-lever' };
  /* (named so v2/build.js copies them: /sounds/royal-coin-clink.mp3 /sounds/game-sfx-click.mp3 /sounds/sfx-fanfare-1.mp3 /sounds/sfx-level-2.mp3 /sounds/sfx-whoosh-2.mp3
     /sounds/sfx-drop-1.mp3 /sounds/sfx-type-1.mp3 /sounds/sfx-launch.mp3 /sounds/sfx-bump-2.mp3 /sounds/sfx-bell-1.mp3 /sounds/game-sfx-lever.mp3
     /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3) */
  var LEGS = [
    { name: 'The Stand', goal: 'Buy at the wagon. Price it right. Sell.', awn: 0 },
    { name: 'The Shop', goal: 'Read your book. Pick the better deal.', awn: 1 },
    { name: 'The Marketplace', goal: 'The evening rush. Every job counts.', awn: 2 }
  ];
  var ui = $('#ui'), cv = $('#world'), W = EW.create(cv), T = EW.T, me = W.me;
  var keys = {}, joy = null, R = null, paused = false, last = 0, auto = null;
  var snd = function (n, v) { K.sound(SND[n] || n, v == null ? 0.6 : v); };
  var say = function (t) { S.speak(t); };
  W.onBump = function () { if (R && R.gt - (R.bumpT || 0) > 0.6) { R.bumpT = R.gt; snd('bump', 0.15); } };
  W.calm = K.still();
  var store = { get: function (k, d) { try { var v = localStorage.getItem('emp-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('emp-' + k, JSON.stringify(v)); } catch (e) {} } };
  var AWN = ['#c0392b', '#2e86c1', '#27ae60', '#d68910', '#8e44ad'];

  /* ---------- the title: his business so far ---------- */
  function title() {
    K.hush(); R = null; paused = false; auto = null; W.chamber(0); W.extraLights = []; W.focus = null; W.camDy = 0; W.zoom = 1;
    var best = store.get('best', 0), kept = store.get('kept', {}), col = store.get('awning', 0);
    ui.innerHTML = '<div class="me-title"><div class="me-tcard">' +
      '<h1>Market Empire</h1><p class="me-tline">Start with one stand. Price it right, read your book, pick good deals. Grow it into a marketplace.</p>' +
      '<div class="me-steps">' + LEGS.map(function (L, i) { var on = kept['p' + i]; return '<div class="me-step' + (on ? ' on' : '') + '"><b>' + esc(L.name) + '</b><span>' + (on ? 'Built' : 'Not yet') + '</span></div>'; }).join('<i>→</i>') + '</div>' +
      '<div class="me-awn" role="radiogroup" aria-label="Your awning"><b>Your awning</b>' + AWN.map(function (c, i) { return '<button class="me-sw' + (i === col ? ' on' : '') + '" data-c="' + i + '" style="background:' + c + '" aria-label="Colour ' + (i + 1) + '" role="radio" aria-checked="' + (i === col) + '"></button>'; }).join('') + '</div>' +
      '<p class="me-log">' + (best ? 'Best: ' + '★★★'.slice(0, best) + '☆☆☆'.slice(0, 3 - best) + (kept.sign ? ' · Your shop has its sign.' : '') : 'Right the first time earns a sprint. Three in a row brings the rush.') + '</p>' +
      '<button class="st-go me-start" id="go">Open the stand</button>' +
      '<p class="me-keys"><span>← ↑ → ↓</span> walk · <span>Space</span> act · <span>T</span> sprint · <span>P</span> pause</p>' +
      '<label class="me-calm"><input type="checkbox" id="calm"' + (K.still() ? ' checked' : '') + '> Calm (no flashing)</label></div></div>';
    ui.querySelectorAll('.me-sw').forEach(function (b) { b.onclick = function () { col = +b.dataset.c; store.set('awning', col); ui.querySelectorAll('.me-sw').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); snd('click', 0.4); }; });
    $('#calm').onchange = function (e) { K.still(e.target.checked); W.calm = e.target.checked; };
    $('#go').onclick = function () { snd('click', 0.4); if (Q.get('skipopen') === '1' || window.__meSeen) begin(); else opening(); };
  }
  function opening() {
    window.__meSeen = true;
    K.opening({ title: 'Market Empire', music: 'game-music-play', scenes: [
      { bg: PIC.open1, line: 'This is the market square. Today you open a stand.', alt: 'A busy market square with stalls and shoppers' },
      { bg: PIC.open2, line: 'You buy from the wagons. You set your own prices.', alt: 'A kosher bakery counter with trays of rolls' },
      { bg: PIC.open3, line: 'Price it right, and your stand grows into a marketplace.', alt: 'A market street in the evening, lamps lit' }], onDone: begin });
  }

  /* ---------- a business day ---------- */
  function begin() {
    var deal = B.deal();
    R = { deal: deal, leg: -1, k: 0, items: [], retry: [], cur: null, find: null, state: 'walk', first: 0, misses: 0, slips: {}, log: [], gt: 0, charges: 0, legFirst: [0, 0, 0], wait: [], target: null, idle: 0, till: 0, streak: 0 };
    R.total = deal.legs.reduce(function (s, l) { return s + l.filter(function (it) { return !it.model && !it.together; }).length; }, 0);
    S.mount({ grower: { label: 'Jobs', slots: R.total }, key: 'empire' });
    ui.innerHTML = '<div class="me-run">' +
      '<div id="hud"></div>' +
      '<div class="me-top"><div class="me-stage" id="stg"></div><button class="me-pause" id="pz" aria-label="Pause">⏸</button></div>' +
      '<div class="me-card" id="card" aria-live="polite"></div>' +
      '<div class="me-coach" id="coach" hidden></div>' +
      '<div class="me-side"><div class="me-till" id="till"></div><div class="me-runs" id="runs" aria-label="Sprints"></div></div>' +
      '<div class="me-panel" id="panel" hidden></div>' +
      '<div class="me-pad" id="pad"><div class="me-joy" id="joy" aria-label="Walk: drag here"><i id="knob"></i></div>' +
      '<div class="me-btns"><button class="me-b me-runb" id="brun">Sprint</button></div></div>' +
      '<button class="st-go me-act" id="act" hidden>Buy</button></div>';
    wirePad(); hud(); $('#pz').onclick = function () { pause(true); }; $('#act').onclick = function () { act(); };
    K.music.play('game-music-play'); K.music.level(0);
    startLeg(0);
  }
  function hud() { var h = $('#hud'); if (!h || !R) return; h.innerHTML = S.hud(); S.wire();
    var tl = $('#till'); if (tl) tl.innerHTML = '<span>Till</span><b>$' + R.till + '</b>';
    var s = $('#runs'); if (s) s.innerHTML = '<b>Sprint</b>' + [0, 1, 2].map(function (i) { return '<i class="' + (i < R.charges ? 'on' : '') + '"></i>'; }).join('') + (me.run > 0 ? '<em>GO!</em>' : '');
    var b = $('#brun'); if (b) b.disabled = !(R.charges > 0) || me.run > 0 || nearFind(); }
  function banner(a, b) { [].forEach.call(document.querySelectorAll('.me-banner'), function (x) { x.remove(); }); var d = document.createElement('div'); d.className = 'me-banner'; d.innerHTML = '<b>' + esc(a) + '</b>' + (b ? '<span>' + esc(b) + '</span>' : ''); ui.appendChild(d); setTimeout(function () { d.remove(); }, 2200); }
  function card(h) { var c = $('#card'); if (c) c.innerHTML = h; }
  function coach(t) { var c = $('#coach'); if (!c) return; c.hidden = !t; if (t) c.innerHTML = t; }
  function actBtn(t) { var a = $('#act'); if (!a) return; a.hidden = !t; if (t && a.textContent !== t) a.textContent = t; }
  function sayBtn(t) { return '<button class="me-say" data-say="' + esc(t) + '" aria-label="Hear it again">🔊</button>'; }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.me-say'); if (b) say(b.dataset.say); });
  function later(s, f) { R.wait.push({ at: R.gt + s, f: f }); }
  function nearFind() { var f = R && R.find; if (!f || f.done) return false; var p = f.goal || f; return Math.hypot(me.x - p.x, me.y - p.y) < T * 4; }

  function startLeg(n) {
    R.leg = n; R.k = 0; R.items = R.deal.legs[n].slice(); R.retry = []; R.find = null; R.target = null;
    W.chamber(n, 300 + n * 11 + Math.floor(Math.random() * 400)); W.extraLights = [];
    /* his stall, near the middle; it grows with each place */
    var c = W.spot(3, 6, 1); R.stall = { t: 'stall', x: c.x, y: c.y, r: 26 + n * 6, solid: true, keep: true, c: AWN[store.get('awning', 0)], lvl: n, goods: 0, mine: true };
    W.objs.push(R.stall); W.rebake();
    if (n > 0) { var rc = W.spot(8, 14, 1); R.rival = { t: 'stall', x: rc.x, y: rc.y, r: 28, solid: true, keep: true, c: '#566573', lvl: 1, rival: true }; W.objs.push(R.rival); W.rebake(); } else R.rival = null;
    if (n === 2) K.music.play('game-music-boss');
    var sg = $('#stg'); if (sg) sg.innerHTML = '<b>Place ' + (n + 1) + ' of 3 · ' + esc(LEGS[n].name) + '</b>';
    banner('Place ' + (n + 1) + ' of 3', LEGS[n].name); coach(LEGS[n].goal);
    later(1.4, next);
  }
  function next() {
    coach(''); R.find = null; R.target = null; R.arrived = false; me.carry = 0; W.objs = W.objs.filter(function (o) { return o.t !== 'wagon' && o.t !== 'desk'; }); closePanel();
    var it = R.k < R.items.length ? R.items[R.k] : R.retry.shift();
    if (!it) return legDone();
    R.cur = it; R.state = 'walk'; R.tq = R.gt;
    S.item(); if (it.model || it.together || it.again) { S.miss = true; S.prevMiss = !!it.again; }   /* Watch me, Together and a job that came back: help and practice, never paid */
    var tag = it.model ? '<i class="me-tag">Watch me</i>' : it.together ? '<i class="me-tag">Together</i>' : it.again ? '<i class="me-tag">Again, new numbers</i>' : '';
    card(tag + '<h2>' + ({ price: 'Price a new crate', sale: 'Sale day', chg: 'Read your book', deal: 'Pick the better deal' })[it.kind] + '</h2><p class="me-q">' + esc(it.q) + sayBtn(it.q) + '</p>');
    if (it.kind === 'price') { var w = W.spot(7, 13, 1); W.objs.push({ t: 'wagon', x: w.x, y: w.y, r: 30, solid: true, keep: true }); W.rebake(); R.find = { kind: 'price', x: w.x, y: w.y, goal: { x: w.x, y: w.y }, step: 'buy' }; R.target = { x: w.x, y: w.y, r: T * 1.6, label: 'the wagon' }; }
    else if (it.kind === 'sale') { R.find = { kind: 'sale', x: R.stall.x, y: R.stall.y, goal: R.stall, step: 'stall' }; R.target = { x: R.stall.x, y: R.stall.y, r: T * 1.6, label: 'your stall' }; }
    else if (it.kind === 'chg') { var d = W.spot(6, 12, 1); W.objs.push({ t: 'desk', x: d.x, y: d.y, r: 16, solid: true, keep: true }); W.rebake(); R.find = { kind: 'chg', x: d.x, y: d.y, goal: d, step: 'desk' }; R.target = { x: d.x, y: d.y, r: T * 1.4, label: 'your book' }; }
    else { var c = W.spot(8, 13, 3); var ws = [-1, 1].map(function (s, k) { var o = { t: 'wagon', x: c.x + s * T * 2.6, y: c.y, r: 30, solid: true, keep: true, deal: k }; W.objs.push(o); return o; }); W.rebake();
      R.find = { kind: 'deal', x: c.x, y: c.y, goal: c, wagons: ws, step: 'pick' }; R.target = { x: c.x, y: c.y + T * 1.5, r: T * 2.6, label: 'the two wagons' }; }
    if (it.model) { R.state = 'model'; var st = B.watch(it);
      st.forEach(function (line, i) { later(0.4 + i * 2.8, function () { coach('<b>Watch me. ' + (i + 1) + ' of ' + st.length + ':</b> ' + esc(line)); say(line); }); });
      later(0.6, function () { auto = { to: R.find.goal, then: 'buy' }; }); }
    else coach(it.together ? '<b>Together:</b> ' + esc(B.howTo(it)[0]) : 'Follow the arrow to <b>' + esc(R.target.label) + '</b>.');
    hud();
  }
  function advance() { if (R.cur && !R.cur.again) R.k++; later(2.2, next); }

  /* ---------- the price bar (the lesson's tool): cut, shade, type ---------- */
  function closePanel() { var p = $('#panel'); if (p) { p.hidden = true; p.innerHTML = ''; } if (R) { R.panelOpen = false; R.panelKey = null; R.panelApi = null; } }
  function openBar(it) {
    [].forEach.call(document.querySelectorAll('.me-banner'), function (x) { x.remove(); });
    R.panelOpen = true; if (R.state !== 'fix' && R.state !== 'model') R.state = 'panel'; actBtn(''); coach('');
    var KS = [1, 2, 4, 5, 10], k = 1, on = {}, typed = '', neg = false, pn = $('#panel'), lvl0 = 1;
    var whole = it.kind === 'price' ? it.W : it.kind === 'sale' ? it.C : it.O;
    var draw = function () {
      var cells = '', i; for (i = 0; i < k; i++) cells += '<button class="me-cell' + (on[i] ? (it.kind === 'sale' ? ' off' : ' on') : '') + '" data-pt="' + i + '" style="width:' + (100 / k) + '%">' + (k > 1 ? (Math.round(1000 / k) / 10) + '%' : '100%') + '</button>';
      var shaded = Object.keys(on).filter(function (x) { return on[x]; }).length * 100 / k;
      /* percent of change: last week's bar is cut into parts; this week's bar sits under it on the same scale, and a rise shows its extra parts, each the size of one part */
      var base = it.kind === 'chg' ? Math.min(62, 98 / Math.max(1, it.N / it.O)) : 100, up = it.kind === 'chg' && it.N > it.O, extra;
      extra = up ? Math.round((it.N - it.O) * it.k / it.O) : 0;
      var overCells = ''; for (i = 0; i < extra; i++) overCells += '<i style="width:' + (100 / extra) + '%"></i>';
      var newBar = it.kind === 'chg' ? '<div class="me-bar2" style="width:' + Math.min(it.N / it.O, 1) * base + '%"><span>this week $' + it.N + '</span></div>' + (up ? '<div class="me-over" style="left:' + base + '%;width:' + ((it.N / it.O - 1) * base) + '%">' + overCells + '</div>' : '') : '';
      var hs = B.howTo(it), lvl = 1 + (k === it.k ? 1 : 0) + (k === it.k && (it.kind === 'chg' || Math.abs(shaded - Math.abs(it.p)) < 0.01) ? 1 : 0) + (typed && lvl0 >= 3 ? 1 : 0); lvl0 = lvl;
      var help = it.together ? '<div class="me-help"><b>Together</b><ol>' + hs.map(function (h, i) { return '<li class="' + (i < lvl ? 'on' : 'off') + '">' + (i < lvl ? esc(h) : '…') + '</li>'; }).join('') + '</ol></div>' : '';
      pn.innerHTML = '<div class="me-ptitle">' + ({ price: 'Your price', sale: 'The sale price', chg: 'Your book' })[it.kind] + '</div><p class="me-pq">' + esc(it.q) + '</p>' + help +
        '<div class="me-barbox"><div class="me-barlabel">' + (it.kind === 'chg' ? 'last week $' + it.O + ' = 100%' : '$' + whole + ' = 100%') + '</div><div class="me-bar" style="width:' + base + '%">' + cells + '</div>' + newBar + '</div>' +
        '<div class="me-cut"><span>Cut into</span>' + KS.slice(1).map(function (x) { return '<button class="me-k' + (x === k ? ' on' : '') + '" data-cut="' + x + '">' + x + '</button>'; }).join('') + (it.kind !== 'chg' ? '<em>' + (it.kind === 'sale' ? 'Off: ' : 'Shaded: ') + Math.round(shaded * 10) / 10 + '%</em>' : '') + '</div>' +
        '<div class="me-keypad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, it.kind === 'chg' ? '−' : '', 0, '⌫'].map(function (x) { return x === '' ? '<span></span>' : '<button class="me-key" data-k="' + x + '">' + x + '</button>'; }).join('') +
        '<div class="me-typed">' + (it.kind === 'chg' ? (neg ? '−' : '') + (typed || '?') + '%' : '$' + (typed || '?')) + '</div>' +
        '<button class="st-go me-done" id="done"' + (typed ? '' : ' disabled') + '>' + (it.kind === 'chg' ? 'Write it down' : 'Set the price') + '</button></div>';
      pn.hidden = false;
      pn.querySelectorAll('[data-pt]').forEach(function (b) { b.onclick = function () { on[b.dataset.pt] = !on[b.dataset.pt]; snd('type', 0.2); draw(); }; });
      pn.querySelectorAll('[data-cut]').forEach(function (b) { b.onclick = function () { cut(+b.dataset.cut); }; });
      pn.querySelectorAll('[data-k]').forEach(function (b) { b.onclick = function () { press(b.dataset.k); }; });
      $('#done').onclick = function () { done(); };
    };
    var cut = function (x) { k = x; on = {}; snd('click', 0.3); draw(); };
    var press = function (x) { if (x === '⌫') typed = typed.slice(0, -1); else if (x === '−') neg = !neg; else if (typed.length < 4) typed = (typed + x).replace(/^0+(?=\d)/, ''); snd('type', 0.25); draw(); };
    var done = function () { if (!typed) return; var v = (neg ? -1 : 1) * +typed;
      if (R.state === 'fix') { if (v !== it.ans) { coach('Use the steps: <b>' + esc(B.howTo(it).slice(-1)[0]) + '</b>'); return; } return finishJob(it, true); }
      if (R.state === 'model') return finishJob(it, true);
      var j = B.judge(it, v); log(it, v, j);
      if (j.ok) return finishJob(it, false);
      consequence(it, v, j); miss(it, j, function () { R.state = 'fix'; R.panelOpen = true; coach('Fix it, then press the gold button.'); draw(); });
    };
    R.panelKey = function (x) { if (/^[0-9]$/.test(x)) press(x); else if (x === 'Backspace') press('⌫'); else if (x === '-' && it.kind === 'chg') press('−'); else if (x === 'Enter') done(); };
    R.panelApi = { cut: cut, press: press, done: done, shade: function (n) { for (var i = 0; i < n; i++) on[i] = true; draw(); }, type: function (v) { typed = ''; neg = v < 0; String(Math.abs(v)).split('').forEach(press); } };
    draw();
    if (it.model) { var kk = it.k, parts = Math.abs(it.p) * kk / 100, partD = it.kind === 'chg' ? Math.abs(it.N - it.O) : it.part;
      later(1.2, function () { if (!R.panelApi) return; cut(kk); coach('<b>Watch me:</b> cut $' + whole + ' into ' + kk + ' parts.'); });
      later(3.4, function () { if (parts && R.panelApi) R.panelApi.shade(parts); coach('<b>Watch me:</b> ' + (it.kind === 'chg' ? 'the change, $' + partD + ', is ' : it.p + '% is ') + parts + (parts === 1 ? ' part' : ' parts') + (it.kind === 'chg' ? ': ' + Math.abs(it.p) + '%.' : ': $' + partD + '.')); });
      later(5.8, function () { if (!R.panelApi) return; R.panelApi.type(it.ans); coach('<b>Watch me:</b> ' + esc(B.howTo(it).slice(-1)[0])); });
      later(8.2, function () { if (R.panelApi) done(); }); }
  }
  /* what the market does with a wrong price: shoppers walk past to the rival, or buy it all and he loses money */
  function consequence(it, v, j) {
    if (it.kind !== 'price' && it.kind !== 'sale') return;
    var low = v < it.ans, target = !low && R.rival ? R.rival : null;
    W.people.slice(0, 6).forEach(function (q) { if (target) { q.tx = target.x + (Math.random() - 0.5) * 40; q.ty = target.y + 30; q.fast = true; } });
    if (low) { banner('Sold out fast...', 'but you lost money at $' + v + '.'); } else banner('Too high!', R.rival ? 'Shoppers go to the shop across the road.' : 'Shoppers walk past.');
  }
  function finishJob(it, practice) {
    closePanel(); R.state = 'open'; var f = R.find; if (f) f.done = true; auto = null; R.target = null;
    if (!practice && !it.model) right(it); else if (!it.model) S.right($('#card'));
    var earn = it.kind === 'price' ? it.part * 3 : it.kind === 'sale' ? it.ans : it.kind === 'chg' ? 5 : 10;
    if (it.kind === 'price' || it.kind === 'sale') {   /* shoppers come and buy: coins fly to his till */
      var n = it.kind === 'sale' ? 8 : 4 + Math.min(4, R.streak);
      W.people.slice(0, n).forEach(function (q, i) { q.buy = true; q.fast = R.streak >= 3; q.tx = R.stall.x + (Math.random() - 0.5) * 50; q.ty = R.stall.y + 34 + Math.random() * 10;
        later(1.2 + i * 0.25, function () { q.coin = true; snd('coin', 0.35); W.fx('gold', R.stall.x, R.stall.y, 6); }); later(2.6 + i * 0.25, function () { q.coin = false; q.buy = null; q.fast = false; q.wait = 0; }); });
      R.stall.goods++;
    }
    if (it.kind === 'chg') { R.stall.lvl = Math.min(3, R.stall.lvl + (it.p > 0 ? 0.25 : 0)); W.fx('gold', f.x, f.y, 20); }
    if (it.kind === 'deal') { W.fx('gold', f.wagons[it.ans].x, f.wagons[it.ans].y, 24); R.stall.goods++; }
    R.till += earn; hud();
    banner(practice ? (it.model ? 'Like that!' : 'You fixed it!') : ({ price: 'Priced right!', sale: 'Sale on!', chg: 'Book done!', deal: 'Good deal!' })[it.kind], B.howTo(it).slice(-1)[0]);
    advance();
  }

  /* ---------- right, wrong, the record ---------- */
  function right(it) {
    if (it.paidOnce) return; it.paidOnce = true;
    S.right($('#card'), { what: ({ price: 'the price', sale: 'the sale', chg: 'the book', deal: 'the deal' })[it.kind] });
    var first = !it.tries && !it.model && !it.together && !it.again;
    if (first) { R.first++; R.legFirst[R.leg]++; R.streak++; if (R.charges < 3) R.charges++; if (R.streak === 3) banner('The rush is on!', 'Shoppers come faster now.'); }
    hud(); K.music.level(S.streak);
  }
  function log(it, v, j) { if (it.logged) return; it.logged = true; R.log.push({ kind: it.kind, leg: it.leg, i: it.i, v: v, ans: it.ans, ok: j.ok, slip: j.slip || '', first: !it.tries, model: !!it.model, together: !!it.together, again: !!it.again, t: Math.round((R.gt - R.tq) * 10) / 10 }); }
  function miss(it, j, onGo) {
    R.misses++; it.tries++; R.streak = 0; R.slips[j.slip] = (R.slips[j.slip] || 0) + 1; var was = R.state; R.state = 'miss'; actBtn('');
    if (!it.model && !it.together) { S.wrong($('#card')); if (it.tries === 1 && !it.again) R.retry.push(B.again(it)); }
    var how = function (h) { var pn = document.createElement('div'); pn.className = 'me-how'; pn.innerHTML = '<b>How to do it</b><ol>' + B.howTo(it).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol><button class="st-go" id="howok">Got it</button>';
      ui.appendChild(pn); say(B.howTo(it).join(' ')); $('#howok').onclick = function () { pn.remove(); h.close(false); }; };
    var go = function () { if (R.state === 'miss') R.state = was === 'panel' ? 'fix' : 'walk'; onGo && onGo(); hud(); };
    if (K.sameTwice(it.kind + ':' + j.slip, { skill: 'MATH.ALG.L08.02', line: j.why, onBack: function () { go(); }, fallback: function (done) { how({ close: function () { done(); } }); } })) return;
    K.miss({ line: j.why, host: $('.me-run'), howTo: how, onGo: go, at: R.panelOpen ? 'top' : undefined });
  }

  /* ---------- a place done: the business grows ---------- */
  function legDone() {
    var n = R.leg; R.state = 'legdone'; actBtn(''); coach(''); R.target = null; R.find = null;
    var kept = store.get('kept', {}); if (R.legFirst[n] >= 3) { kept['p' + n] = true; store.set('kept', kept); }
    banner(LEGS[n].name + ': done!', n < 2 ? 'Your business grows. On to ' + LEGS[n + 1].name + '.' : 'The marketplace is yours.');
    snd('leg', 0.6); W.fx('confetti', me.x, me.y, 60);
    later(3.2, function () { if (n < 2) startLeg(n + 1); else finish(); });
  }
  function finish() {
    R.state = 'done'; K.music.play('game-music-play'); actBtn('');
    var stars = R.first >= Math.ceil(R.total * 0.8) ? 3 : R.first >= Math.ceil(R.total * 0.55) ? 2 : 1, best = store.get('best', 0); if (stars > best) store.set('best', stars);
    var kept = store.get('kept', {}); if (stars === 3) { kept.sign = true; store.set('kept', kept); }
    var fin = S.finish(stars);
    K.payoff({ bg: PIC.end, alt: 'A market street in the evening, lamps lit', line: stars === 3 ? 'The marketplace is yours. All 3 stars!' : 'A good day of business!', stars: stars, go: 'Next',
      onDone: function () {
        ui.innerHTML = '<div class="me-title"><div class="me-tcard me-end"><h1>Day done</h1>' + fin +
          '<p class="me-log">Right the first time: <b>' + R.first + '</b> of ' + R.total + '. ' + (kept.sign ? 'Your shop has its sign.' : 'Get 3 stars to earn the shop sign.') + '</p>' +
          '<button class="st-go" id="back">Back to the lesson</button><button class="me-again" id="again">Play again</button></div></div>';
        $('#back').onclick = function () { K.hush(); window.parent.postMessage('half-done', location.origin); };
        $('#again').onclick = function () { title(); };
        if (!K.fromLesson && window.parent === window) { $('#back').textContent = 'Back to the start'; $('#back').onclick = function () { title(); }; }
      } });
  }

  /* ---------- the action button ---------- */
  function actNow() {
    if (!R || paused || R.panelOpen || /^(miss|model|done|legdone|open)$/.test(R.state)) return '';
    var it = R.cur, f = R.find; if (!it || !f || f.done) return '';
    var near = function (p, d) { return Math.hypot(me.x - p.x, me.y - p.y) < (d || 62); };
    if (f.kind === 'price') { if (f.step === 'buy' && near(f.goal, 70)) return 'Buy the crate'; if (f.step === 'stall' && near(R.stall, 72)) return 'Price it'; }
    if (f.kind === 'sale' && near(R.stall, 72)) return 'Set the sale';
    if (f.kind === 'chg' && near(f.goal, 58)) return 'Open the book';
    return '';
  }
  function act() {
    var a = actNow(), it = R && R.cur, f = R && R.find; if (!a) return;
    me.vx = me.vy = 0;
    if (a === 'Buy the crate') { f.step = 'stall'; me.carry = 1; snd('crate', 0.5); W.fx('dust', me.x, me.y, 8); R.target = { x: R.stall.x, y: R.stall.y, r: T * 1.6, label: 'your stall' }; f.goal = R.stall; R.arrived = false; coach('Carry it to <b>your stall</b>.'); }
    else openBar(it);
  }
  function dealCheck() {
    var f = R.find, it = R.cur; if (!f || f.kind !== 'deal' || f.done || R.state === 'miss') return;
    for (var k = 0; k < 2; k++) { var w = f.wagons[k]; if (Math.hypot(me.x - w.x, me.y - w.y) > 52 || f.shut === k) continue;
      if (k === it.ans) { if (!it.tries && !it.model) log(it, k, { ok: true }); me.carry = 1; return finishJob(it, !!it.tries); }
      if (it.tries || it.model) continue;
      var j = B.judge(it, k); log(it, k, j); f.shut = k; f.hint = it.ans;
      me.x -= (w.x - me.x) * 0.8; me.y += T * 0.6; me.vx = me.vy = 0; snd('poof', 0.4);
      return miss(it, j, function () { coach('The cheaper wagon glows. Walk to it.'); });
    }
  }
  function sprint() { if (!R || R.charges <= 0 || me.run > 0) return; if (nearFind()) { coach('No sprinting here: this is a place to think.'); return; }
    R.charges--; me.run = 2.6; snd('run', 0.45); W.fx('dust', me.x, me.y, 20); hud(); }

  function pause(on) {
    if (!R || R.state === 'done') return; paused = on; K.hush();
    var p = $('#pausecard'); if (p) p.remove();
    if (on) { var d = document.createElement('div'); d.id = 'pausecard'; d.className = 'me-pausecard'; d.innerHTML = '<div><h2>Paused</h2><p>Take your time.</p><button class="st-go" id="resume">Keep going</button><button class="me-again" id="quit">The start</button></div>'; ui.appendChild(d);
      $('#resume').onclick = function () { pause(false); }; $('#quit').onclick = function () { pause(false); title(); }; }
  }

  var CODES = { left: ['ArrowLeft', 'KeyA'], right: ['ArrowRight', 'KeyD'], up: ['ArrowUp', 'KeyW'], down: ['ArrowDown', 'KeyS'], slow: ['ShiftLeft', 'ShiftRight'] };
  addEventListener('keydown', function (e) {
    if (R && R.panelOpen && R.panelKey && !paused && !document.querySelector('.gk-miss,.me-how')) { if (/^[0-9]$/.test(e.key) || e.key === 'Backspace' || e.key === 'Enter' || e.key === '-') { R.panelKey(e.key); e.preventDefault(); return; } }
    if (e.code === 'KeyP' || e.code === 'Escape') { if (R && R.state !== 'done') { pause(!paused); e.preventDefault(); } return; }
    if (paused) return;
    if (e.code === 'Space' || e.code === 'KeyE' || e.code === 'Enter' || e.code === 'NumpadEnter') { if (!document.querySelector('.gk-miss,.me-how,.gk-pay,.gk-open')) { act(); e.preventDefault(); } return; }
    if (e.code === 'KeyT') { sprint(); return; }
    keys[e.code] = true; if (/^Arrow/.test(e.code)) e.preventDefault();
  });
  addEventListener('keyup', function (e) { keys[e.code] = false; });
  addEventListener('blur', function () { for (var k in keys) keys[k] = false; });
  function wirePad() {
    var j = $('#joy'), kn = $('#knob'); if (!j) return;
    var move = function (e) { var r = j.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = e.clientX - cx, dy = e.clientY - cy, m = Math.hypot(dx, dy), lim = r.width / 2 - 14;
      if (m > lim) { dx *= lim / m; dy *= lim / m; } joy = { x: dx / lim, y: dy / lim }; kn.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; };
    j.addEventListener('pointerdown', function (e) { e.preventDefault(); move(e); });
    j.addEventListener('pointermove', function (e) { if (joy) move(e); });
    var end = function () { joy = null; kn.style.transform = ''; }; j.addEventListener('pointerup', end); j.addEventListener('pointercancel', end);
    $('#brun').onclick = sprint;
  }
  function input() {
    var I = {}; Object.keys(CODES).forEach(function (k) { I[k] = CODES[k].some(function (c) { return keys[c]; }); });
    if (joy) { I.jx = joy.x; I.jy = joy.y; }
    if (R && (R.panelOpen || /^(miss|legdone|done)$/.test(R.state))) I.lock = true;
    if (auto && R && R.state === 'model' && !R.panelOpen) {   /* Watch me: he walks and works himself */
      I = {}; if (!auto.path) {   /* walk to a free spot beside the wagon or stall, never into it */
        var o = auto.to, rr = (o.r || 20) + 24, best = null;
        [[0, 1], [0, -1], [1, 0], [-1, 0], [0.7, 0.7], [-0.7, 0.7]].forEach(function (d) { var ax = o.x + d[0] * rr, ay = o.y + d[1] * rr, pth = W.free(Math.floor(ax / T), Math.floor(ay / T)) && W.path(me.x, me.y, ax, ay);
          if (pth && (!best || pth.length < best.length)) { best = pth; best.end = { x: ax, y: ay }; } });
        auto.path = best || [{ x: o.x, y: o.y }]; auto.end = best ? best.end : o; auto.t0 = R.gt; }
      var p = auto.path[0];
      if (p && Math.hypot(auto.to.x - me.x, auto.to.y - me.y) > 56 && Math.hypot(auto.end.x - me.x, auto.end.y - me.y) > 14 && R.gt - auto.t0 < 20) { var dx = p.x - me.x, dy = p.y - me.y, d = Math.hypot(dx, dy); if (d < 12) auto.path.shift(); else { I.jx = dx / d * 0.75; I.jy = dy / d * 0.75; } }
      else if (!auto.wait) { auto.wait = true; me.vx = me.vy = 0; later(0.6, function () { if (!auto) return; var f = R.find;
        if (f.kind === 'price' && f.step === 'buy') { f.step = 'stall'; me.carry = 1; snd('crate', 0.5); f.goal = R.stall; R.target = { x: R.stall.x, y: R.stall.y, r: T * 1.6, label: 'your stall' }; auto = { to: R.stall }; }
        else { auto = null; openBar(R.cur); } }); }
    }
    return I;
  }
  function step(dt) {
    if (!R || paused) { W.update(0, {}); return; }
    R.gt += dt;
    for (var i = R.wait.length - 1; i >= 0; i--) if (R.wait[i].at <= R.gt) { var f = R.wait[i].f; R.wait.splice(i, 1); f(); }
    W.update(dt, input());
    if (R.find && R.find.kind === 'deal') dealCheck();
    var fnd = R.find, g0 = fnd && (fnd.goal || fnd), near = fnd && !fnd.done && Math.hypot(me.x - g0.x, me.y - g0.y) < T * 4.5;
    W.focus = near ? { x: g0.x, y: g0.y } : null; W.camDy = innerWidth < 600 ? 50 : 0; W.zoom = fnd && fnd.kind === 'deal' && near ? (innerWidth < 600 ? 0.72 : 0.92) : 1;
    var a = actNow(); actBtn(a);
    if (me.run <= 0 && $('#runs em')) hud();
    var b = $('#brun'); if (b) b.disabled = !(R.charges > 0) || me.run > 0 || nearFind();
    if (R.target && !R.arrived && Math.hypot(me.x - R.target.x, me.y - R.target.y) < R.target.r + 20) { R.arrived = true; var co = $('#coach'); if (co && /Follow the|Carry it/.test(co.textContent)) coach(''); }
    if (R.state === 'walk' && me.speed < 4 && !a) R.idle += dt; else R.idle = 0;
    if (R.idle > 25 && R.target) { R.idle = 0; coach('Follow the gold arrow to <b>' + esc(R.target.label) + '</b>.'); }
  }

  /* ---------- the game's own drawings ---------- */
  function label(g, x, y, t, bg, fg) { g.font = '800 14px system-ui,sans-serif'; var w = g.measureText(t).width + 16; g.fillStyle = bg || 'rgba(40,28,18,.88)'; g.beginPath(); g.rect(x - w / 2, y - 12, w, 24); g.fill(); g.fillStyle = fg || '#fff6d8'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y + 1); }
  W.drawUnder = function () {};
  W.drawOver = function (g) {
    if (!R) return; var f = R.find, it = R.cur;
    W.objs.forEach(function (o) { if (o.t === 'desk') { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(o.x - 20, o.y - 12, 46, 32); g.fillStyle = '#6e4a2c'; g.fillRect(o.x - 24, o.y - 16, 46, 30); g.fillStyle = '#f4ead2'; g.fillRect(o.x - 18, o.y - 12, 34, 22); g.strokeStyle = '#8a7a5a'; g.lineWidth = 1; for (var l = 0; l < 4; l++) { g.beginPath(); g.moveTo(o.x - 15, o.y - 7 + l * 5); g.lineTo(o.x + 13, o.y - 7 + l * 5); g.stroke(); } } });
    if (R.stall) label(g, R.stall.x, R.stall.y - 44 - R.stall.lvl * 6, store.get('kept', {}).sign ? 'YOUR SHOP ★' : 'YOUR STALL', 'rgba(120,60,10,.9)');
    if (R.rival) label(g, R.rival.x, R.rival.y - 44, 'THE OTHER SHOP', 'rgba(60,70,80,.85)');
    if (f && f.kind === 'deal' && !f.done) f.wagons.forEach(function (w, k) { var x = it.wagons[k], hint = f.hint === k, pulse = 0.5 + 0.5 * Math.sin(W.t * 5);
      label(g, w.x, w.y + 46, f.shut === k ? 'Not this one' : '$' + x.list + ', ' + x.pct + '% off', hint ? 'rgba(230,170,20,' + (0.8 + 0.2 * pulse) + ')' : f.shut === k ? 'rgba(90,90,90,.85)' : 'rgba(40,28,18,.9)', hint ? '#2a1a00' : '#fff6d8'); });
    if (f && f.kind === 'price' && f.step === 'buy' && !f.done) label(g, f.x, f.y - 44, 'Crate: $' + it.W);
    if (me.carry) { g.fillStyle = '#b4702c'; g.fillRect(me.x - 9, me.y - 26, 18, 13); g.strokeStyle = '#6b4219'; g.lineWidth = 2; g.strokeRect(me.x - 9, me.y - 26, 18, 13); }
    if (R.target) { var t = R.target, k = 0.5 + 0.5 * Math.sin(W.t * 4); g.strokeStyle = 'rgba(255,214,70,' + (0.35 + 0.4 * k) + ')'; g.lineWidth = 3; g.setLineDash([10, 8]); g.beginPath(); g.arc(t.x, t.y, t.r * (0.9 + 0.1 * k), 0, 7); g.stroke(); g.setLineDash([]); }
  };
  W.drawScreen = function (g) {
    if (!R || !R.target || paused) return; var t = R.target, p = W.toScreen(t.x, t.y), q = W.toScreen(me.x, me.y);
    var a = Math.atan2(p.y - q.y, p.x - q.x), d = Math.hypot(p.x - q.x, p.y - q.y); if (d < 90) return;
    g.save(); g.translate(q.x + Math.cos(a) * 52, q.y + Math.sin(a) * 52); g.rotate(a); g.fillStyle = '#ffd54a'; g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(16, 0); g.lineTo(-8, -11); g.lineTo(-3, 0); g.lineTo(-8, 11); g.closePath(); g.fill(); g.stroke(); g.restore();
  };
  function frame(t) { var dt = Math.min(0.05, (t - (last || t)) / 1000); last = t; if (!window.__meManual) step(dt); W.extraLights = R && R.find && !R.find.done ? [{ x: (R.find.goal || R.find).x, y: (R.find.goal || R.find).y, r: 200, a: 0.85 }] : []; W.render(); requestAnimationFrame(frame); }

  window.__emp = { W: W, B: B, get R() { return R; }, step: function (s) { var n = Math.round(s / 0.05); for (var i = 0; i < n; i++) step(0.05); },
    state: function () { if (!R) return null; return { leg: R.leg, k: R.k, state: R.state, cur: R.cur, find: R.find, x: me.x, y: me.y, speed: me.speed, run: me.run, act: actNow(), first: R.first, misses: R.misses, charges: R.charges, panel: !!R.panelOpen, log: R.log, paused: paused, target: R.target, total: R.total, stall: R.stall, till: R.till, streak: R.streak }; },
    keys: keys, act: act, sprint: sprint, pause: pause, panel: function () { return R && R.panelApi; }, title: title };
  S.mount({ grower: { label: 'Jobs', slots: 13 }, key: 'empire' });
  title(); requestAnimationFrame(frame);
})();
