/* v2/app/g6-math/ratio7.js: Level 6 Math, ratios, unit rates and scale (MATH.ALG.L07.02 on the map; 6.RP.A.1-3).
   I can use a ratio table, find the price of 1, and use a scale. Builds on g5-math cgrid6 (a table from a rule) and g6-math dec7 (divide decimals).
   Story (scene mode, 2026-12-21, seat L-68): the bakery counter (bake-counter-wide). Tzvi and his Abba bake rolls for the shul kiddush.
   The recipe: a eggs make b rolls, one bakery box (g4-bake-box-top) of rolls (g4-bake-roll-top) for each batch, the eggs (kabc-pic-egg)
   beside it. He adds boxes one at a time; under the boxes the ratio table grows a column for each box; he taps the cell that answers.
   He builds a ratio by tapping the eggs, the rolls, or all of them, in the order asked. He sets the price tag of one roll from the price
   of a box; he taps the box that costs less for one roll.
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows): today, warm-ups, Watch me then Together for each way, a short try of 6, the check.
   Model (traditional): the ratio table (every column is the first one times the same number); the unit rate is the amount for 1.
   Kinds: write (act), batch (act), price (act), buy (act), pad (a map scale; the Mishkan's courtyard, Shemos 27:18), who.
   Two-right test: the order choices come from taps (a, b and a + b differ, since a ≠ b and both are at least 1); the table has one
   column per box, so one cell only answers; the better buy has exactly one right choice by its build (equal unit prices only for "Same").
   Mistake met head-on: 2 eggs for 6 rolls, so for 18 rolls 2 + 12 = 14 eggs (he added). Who's right turn: Avrumi. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/bake-counter-wide.webp', alt: 'A warm kosher bakery counter at sunset with shelves of challah and a glass case of rugelach',
    box: '/pics/g4-bake-box-top.webp', roll: '/pics/g4-bake-roll-top.webp', egg: '/pics/kabc-pic-egg.webp',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var ASP = 619 / 1100;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var money = function (v) { return '$' + v.toFixed(2); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var host = function (h) { var el = $('#pvspots'); if (el) el.innerHTML = '<div style="position:absolute;left:2%;top:3%;width:96%;height:94%;border-radius:18px;background:rgba(255,250,235,.78);pointer-events:none"></div>' + h; };
  var img = function (src, x, y, w, extra) { return '<img src="' + src + '" alt="" style="position:absolute;left:' + (x - w / 2) + '%;top:' + (y - w / 2 / ASP) + '%;width:' + w + '%;pointer-events:none' + (extra || '') + '">'; };
  /* one bakery box at centre x, top y, width w (in %), holding n rolls (3 across, 2 down, in the box's inside: 21-76% across, 43-90% down) */
  var boxImg = function (x, y, w, n) { var h = w / ASP, s = img(PIC.box, x, y + h / 2, w), cw = w * 0.55 / 3, ch = h * 0.47 / 2;
    for (var i = 0; i < n; i++) { var c = i % 3, r = Math.floor(i / 3); s += img(PIC.roll, x - w / 2 + w * 0.215 + cw * (c + .5), y + h * 0.43 + ch * (r + .5), cw * 1.05); }
    return s; };
  var eggs = function (x, y, n, w) { var s = ''; for (var i = 0; i < n; i++) s += img(PIC.egg, x + (i - (n - 1) / 2) * w * 0.55, y, w, ';filter:drop-shadow(0 0 2px #7a4a12)'); return s; };
  /* the counter: o = { a eggs and b rolls a box, at boxes shown, tap: 0 (eggs row) or 1 (rolls row) or null } */
  var COLS = 5, X0 = 18, CW = 16;
  var bake = function (o) { var h = '', bw = CW * 0.9, i;
    for (i = 0; i < o.at; i++) { var x = X0 + CW * (i + .5); h += boxImg(x, 3, bw, o.b) + eggs(x, 3 + bw / ASP + 6, o.a, CW * 0.42); }
    if (!o.at) h += '<div class="pv-vlab" style="left:57%;top:18%">Tap + box</div>';
    var cell = function (x, y, w, t, cls, data) { var st = 'left:' + (x - w / 2) + '%;top:' + (y - 5.5) + '%;width:' + w + '%;height:11%';
      return data ? '<button class="pv-pcell rt" ' + data + ' style="' + st + '">' + t + '</button>' : '<div class="pv-pcell rt' + (cls ? ' ' + cls : '') + '" style="' + st + '">' + t + '</div>'; };
    var Y = [50, 62, 74], NM = ['boxes', 'eggs', 'rolls'];
    for (var r = 0; r < 3; r++) { h += cell(X0 - 6.5, Y[r], 12.5, NM[r], 'hd');
      for (i = 0; i < COLS; i++) { var x2 = X0 + CW * (i + .5), v = r === 0 ? i + 1 : (r === 1 ? o.a : o.b) * (i + 1);
        if (i >= o.at) { h += cell(x2, Y[r], CW, '', 'hd off'); continue; }
        h += o.tap === r - 1 ? cell(x2, Y[r], CW, v, '', 'data-rc="' + i + '" aria-label="' + v + ' ' + NM[r] + '"') : cell(x2, Y[r], CW, v); } }
    host(h); };
  /* the act: make boxes until the asked amount, then tap the answer in the other row */
  var batchAct = function (o) { o = o || {}; var a = o.a || R(1, 3), b = o.b || R(a + 1, 6);
    var k = o.k || R(2, 5), want = o.want != null ? o.want : R(0, 1);   /* want 0: eggs for so many rolls; 1: rolls from so many eggs */
    var have = want === 0 ? k * b + ' rolls' : k * a + ' eggs', ans = want === 0 ? k * a : k * b;
    var it = { kind: 'batch', act: true, drawn: 1, a: a, b: b, k: k, want: want, ans: ans, n: ans + (want === 0 ? ' eggs' : ' rolls'), who: o.who,
      say: o.say || (want === 0 ? 'We need ' + have + '. How many eggs?' : 'We have ' + have + '. How many rolls?'),
      show: tell(a + (a === 1 ? ' egg makes ' : ' eggs make ') + b + ' rolls: one box.'), short: (want === 0 ? 'eggs for ' : 'rolls from ') + have, pay: o.pay || ans + (want === 0 ? ' eggs!' : ' rolls!'),
      why: k + ' boxes make ' + have + '. ' + k + ' × ' + (want === 0 ? a : b) + ' = <b>' + ans + (want === 0 ? ' eggs' : ' rolls') + '</b>.' };
    it.draw = function (sc, head, finish) { var at = 0;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="bkm">− box</button><button class="trade" id="bkp">+ box</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { bake({ a: a, b: b, at: at, tap: at ? want : null }); $('#rl').textContent = at ? 'Find ' + have + '. Then tap the ' + (want === 0 ? 'eggs' : 'rolls') + ' there.' : 'Tap + box.';
        $$('[data-rc]').forEach(function (c) { c.onclick = function () { var j = +c.dataset.rc, got = (want === 0 ? a : b) * (j + 1), made = (want === 0 ? b : a) * (j + 1);
          finish(j === k - 1, got, c, j === k - 1 ? it.why : (j + 1) + (j ? ' boxes make ' : ' box makes ') + made + (want === 0 ? ' rolls' : ' eggs') + '. We need ' + have + '. ' + it.why); }; }); };
      $('#bkp').onclick = function () { if (at < COLS) { at++; STAGE.tone([[380 + at * 40, .05, .08, 'sine']]); draw(); } };
      $('#bkm').onclick = function () { if (at > 0) { at--; draw(); } };
      draw(); };
    it.auto = function (wrong) { for (var i = 0; i < k; i++) $('#bkp').click(); $('[data-rc="' + (wrong ? k - 2 : k - 1) + '"]').click(); };
    return it; };
  /* write the ratio: tap the eggs, the rolls or all of them, in the order asked */
  var group = function (o) { var h = '', ew = 9, rw = 7.5;
    h += eggs(25, 30, o.a, ew) + '<button class="pv-grp" data-gp="e" aria-label="the eggs" style="left:5%;top:14%;width:40%;height:34%"></button>';
    for (var i = 0; i < o.b; i++) h += img(PIC.roll, 60 + (i % 4) * rw * 1.15 + rw / 2, 22 + Math.floor(i / 4) * rw / ASP * 1.1, rw);
    h += '<button class="pv-grp" data-gp="r" aria-label="the rolls" style="left:55%;top:8%;width:40%;height:46%"></button>';
    h += '<button class="pv-grp all" data-gp="t" style="left:30%;top:62%;width:40%;height:13%">all of them</button>';
    host(h); };
  var ASK = [['eggs', 'rolls'], ['rolls', 'eggs'], ['eggs', 'all of them']];
  var writeAct = function () { var a = R(2, 5), b = R(3, 8); while (b === a) b = R(3, 8); var w = R(0, 2), V = { e: a, r: b, t: a + b }, KEY = { eggs: 'e', rolls: 'r', 'all of them': 't' };
    var p = ASK[w], want = [V[KEY[p[0]]], V[KEY[p[1]]]];
    var it = { kind: 'write', act: true, drawn: 1, a: a, b: b, w: w, ans: want.join(':'), n: want.join(':'), say: 'Ratio of ' + p[0] + ' to ' + p[1] + '?', show: tell('Tap the ' + p[0] + ' first. Then tap ' + (p[1] === 'all of them' ? 'all of them' : 'the ' + p[1]) + '.'),
      short: p[0] + ' to ' + p[1], pay: want.join(':') + '!',
      why: (w === 2 ? 'All of them: ' + a + ' + ' + b + ' = ' + (a + b) + '. ' : '') + p[0].charAt(0).toUpperCase() + p[0].slice(1) + ' first: <b>' + want.join(':') + '</b>.' };
    it.draw = function (sc, head, finish) { var got = [];
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      group({ a: a, b: b }); var line = function () { $('#rl').innerHTML = '<b>' + (got[0] != null ? got[0] : '?') + ' : ' + (got[1] != null ? got[1] : '?') + '</b>'; }; line();
      $$('[data-gp]').forEach(function (g) { g.onclick = function () { if (got.length > 1) return; got.push(V[g.dataset.gp]); g.classList.add('on'); STAGE.tone([[440 + got.length * 60, .05, .08, 'sine']]); line();
        if (got.length === 2) finish(got[0] === want[0] && got[1] === want[1], got.join(':'), g, it.why); }; }); };
    it.auto = function (wrong) { var k1 = KEY[p[0]], k2 = KEY[p[1]]; $('[data-gp="' + (wrong ? k2 : k1) + '"]').click(); $('[data-gp="' + (wrong ? k1 : k2) + '"]').click(); };
    return it; };
  /* the price of one roll: set the tag */
  var priceAct = function () { var n = R(2, 6), u = [0.5, 0.75, 1, 1.25, 1.5, 2][R(0, 5)], P = n * u;
    var it = { kind: 'price', act: true, drawn: 1, nr: n, P: P, ans: u, n: money(u), say: 'A box of ' + n + ' rolls costs ' + money(P) + '. Price of 1?', show: tell('Set the tag on one roll.'),
      short: n + ' rolls for ' + money(P), pay: money(u) + ' a roll!', why: money(P) + ' ÷ ' + n + ' = <b>' + money(u) + '</b> for 1 roll. Check: ' + n + ' × ' + money(u) + ' = ' + money(P) + '.' };
    it.draw = function (sc, head, finish) { var t = 0.25;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="prm">− 25¢</button><button class="trade" id="prp">+ 25¢</button><button class="trade" id="prk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { host(boxImg(28, 12, 30, n) + '<div class="pv-vlab big" style="left:28%;top:86%">' + n + ' rolls: ' + money(P) + '</div>' +
          img(PIC.roll, 72, 42, 18) + '<div class="pv-vlab big" style="left:72%;top:72%">1 roll: ' + money(t) + '</div>');
        $('#rl').textContent = 'One roll: ' + money(t); };
      $('#prp').onclick = function () { if (t < 3) { t += 0.25; draw(); } };
      $('#prm').onclick = function () { if (t > 0.25) { t -= 0.25; draw(); } };
      $('#prk').onclick = function () { finish(Math.abs(t - u) < 1e-9, money(t), $('#prk'), Math.abs(t - u) < 1e-9 ? it.why : n + ' × ' + money(t) + ' = ' + money(n * t) + ', not ' + money(P) + '. ' + it.why); };
      draw(); };
    it.auto = function (wrong) { var steps = Math.round((u - 0.25) / 0.25) + (wrong ? 1 : 0); for (var i = 0; i < steps; i++) $('#prp').click(); $('#prk').click(); };
    return it; };
  /* the better buy: tap the box that costs less for 1 roll, or Same */
  var buyAct = function () { var w = R(0, 2), u1 = [0.5, 0.75, 1, 1.25, 1.5][R(0, 4)], u2 = w === 2 ? u1 : u1 + (w === 0 ? 1 : -1) * 0.25 * R(1, 2), n1, n2;
    if (u2 <= 0) { u2 = u1 + 0.25; w = 0; }
    do { n1 = R(2, 6); n2 = R(2, 6); } while (n1 === n2);
    var A = [n1, n1 * u1], Bx = [n2, n2 * u2], NM = ['Box A', 'Box B', 'Same'];
    var it = { kind: 'buy', act: true, drawn: 1, A: A, B: Bx, ans: w, n: NM[w], say: 'Which costs less for 1 roll?', show: tell('Tap the box. Or tap Same.'), short: 'better buy',
      why: 'Find 1 roll. A: ' + money(A[1]) + ' ÷ ' + n1 + ' = ' + money(u1) + '. B: ' + money(Bx[1]) + ' ÷ ' + n2 + ' = ' + money(u2) + '. <b>' + (w === 2 ? 'The same' : NM[w] + ' costs less') + '</b>.', pay: w === 2 ? 'The same!' : NM[w] + '!' };
    it.draw = function (sc, head, finish) {
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="hopbtns"><button class="trade" data-by="2">Same</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      host(boxImg(27, 10, 26, n1) + '<div class="pv-vlab big" style="left:27%;top:80%">A: ' + n1 + ' rolls, ' + money(A[1]) + '</div><button class="pv-grp" data-by="0" aria-label="box A" style="left:13%;top:8%;width:28%;height:66%"></button>' +
        boxImg(73, 10, 26, n2) + '<div class="pv-vlab big" style="left:73%;top:80%">B: ' + n2 + ' rolls, ' + money(Bx[1]) + '</div><button class="pv-grp" data-by="1" aria-label="box B" style="left:59%;top:8%;width:28%;height:66%"></button>');
      $$('[data-by]').forEach(function (b) { b.onclick = function () { b.classList.add('on'); finish(+b.dataset.by === w, NM[+b.dataset.by], b, it.why); }; }); };
    it.auto = function (wrong) { $('[data-by="' + (wrong ? (w + 1) % 3 : w) + '"]').click(); };
    return it; };
  /* a map: the line between two places, cm marks under it (a plain model) */
  var mapLine = function (cm, k, show) { host(mapHtml(cm, k, show)); };
  var mapHtml = function (cm, k, show, o) { o = o || {}; var h = '', x0 = 14, x1 = 86, d = (x1 - x0) / cm, U = o.unit || 'blocks';
    h += '<div style="position:absolute;left:' + x0 + '%;top:44%;width:' + (x1 - x0) + '%;border-top:5px dashed #5a3308;pointer-events:none"></div>';
    if (!o.hide) for (var i = 0; i <= cm; i++) h += '<div style="position:absolute;left:' + (x0 + d * i) + '%;top:50%;height:6%;border-left:3px solid #5a3308;pointer-events:none"></div>';
    h += '<div class="pv-vlab big" style="left:' + x0 + '%;top:34%">' + (o.a || 'bakery') + '</div><div class="pv-vlab big" style="left:' + x1 + '%;top:34%">' + (o.b || 'shul') + '</div>' +
      '<div class="pv-vlab big" style="left:50%;top:66%">' + (o.hide ? '? cm' : cm + ' cm') + ' on the map</div><div class="pv-vlab big" style="left:50%;top:18%">1 cm = ' + k + ' ' + U + '</div>' +
      (show ? '<div class="pv-vlab big" style="left:50%;top:80%">' + show + '</div>' : '');
    var pad = '<div style="position:absolute;left:2%;top:3%;width:96%;height:94%;border-radius:18px;background:rgba(255,250,235,.78);pointer-events:none"></div>';
    return o.raw ? pad + h : h; };
  var I = {
    write: function () { return writeAct(); },
    batch: function () { return batchAct(); },
    price: function () { return priceAct(); },
    buy: function () { return buyAct(); },
    /* a map scale: real distance, or the map distance */
    scale: function () { var k = [5, 10, 20, 50][R(0, 3)], d = R(2, 9);
      if (R(0, 1)) return { kind: 'pad', n: d * k, max: 3, say: 'How far apart are the towns really?', show: tell('On the map, 1 cm stands for ' + k + ' miles. Two towns are ' + d + ' cm apart on the map.'), short: d + ' cm, 1 cm = ' + k + ' miles',
        sceneHtml: function () { return mapHtml(d, k, '', { a: 'town A', b: 'town B', unit: 'miles', raw: true }); }, why: d + ' × ' + k + ' = <b>' + d * k + '</b> miles.' };
      return { kind: 'pad', n: d, max: 2, say: 'How far apart are they on the map?', show: tell('On the map, 1 cm stands for ' + k + ' miles. Two towns are ' + d * k + ' miles apart.'), short: d * k + ' miles, 1 cm = ' + k + ' miles',
        sceneHtml: function () { return mapHtml(d, k, d * k + ' miles apart', { a: 'town A', b: 'town B', unit: 'miles', hide: true, raw: true }); }, why: d * k + ' ÷ ' + k + ' = <b>' + d + '</b> cm.' }; },
    /* Torah Math: the Mishkan's courtyard is 100 amos long and 50 amos wide (Shemos 27:18) */
    mishkan: function () { var k = [5, 10, 20, 25][R(0, 3)], wide = R(0, 1), v = (wide ? 50 : 100) / k;
      return { kind: 'pad', n: v, max: 3, dec: true, say: 'How ' + (wide ? 'wide' : 'long') + ' is the drawing?', show: tell('The Mishkan\'s courtyard was 100 amos long and 50 amos wide. Draw it with 1 cm for ' + k + ' amos.'), short: 'Mishkan, 1 cm = ' + k + ' amos',
        why: (wide ? 50 : 100) + ' ÷ ' + k + ' = <b>' + v + '</b> cm.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: ratios', n: 2, gen: function (k) { return [I.write, I.batch][k](); } },
    { name: 'Level 2: the price of 1', n: 2, gen: function (k) { return [I.price, I.buy][k](); } },
    { name: 'Level 3: tables and maps', n: 2, gen: function (k) { return [PV.rnd(0, 1) ? I.scale : I.mishkan, I.batch][k](); } }
  ];
  var checkSet = function () { return [I.batch(), I.price(), I.write(), I.buy(), I.scale(), I.batch()]; };
  var S = [], bx = { stars: 1 };
  /* "Watch me" at the counter: each step { line, draw: function } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1800); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  /* teach it again, another way (L.reteach): screen ids teach9, then we9, as PV.reteach names them; then back to set C */
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: find <em>1 egg</em> first.', [
      { draw: function () { bake({ a: 2, b: 6, at: 1, tap: null }); }, line: '2 eggs make 6 rolls.' },
      { draw: function () { bake({ a: 1, b: 3, at: 1, tap: null }); }, line: '1 egg makes 6 ÷ 2 = 3 rolls.' },
      { draw: function () { bake({ a: 1, b: 3, at: 5, tap: null }); }, line: 'We need 15 rolls. 15 ÷ 3 = 5 eggs.' },
      { draw: function () { bake({ a: 1, b: 3, at: 5, tap: null }); }, line: 'Each egg: 3 more rolls. Times, not plus.' }],
    I.batch, 'Count boxes up to what we need. Then read the other row.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('A <em>ratio</em>: eggs to rolls.') + '<p class="hline">Tzvi and his Abba bake rolls for the shul kiddush.</p>');
    bake({ a: 2, b: 6, at: 3, tap: null });
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 15, max: 2, say: 'Warm-up! Rule: times 3. Find y.', show: B('x = 5, y = ?'), short: 'times 3, x = 5', why: '3 × 5 = <b>15</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.6, max: 3, dec: true, say: 'Warm-up! Divide.', show: B('2.4 ÷ 4 = ?'), short: '2.4 ÷ 4', why: '24 ÷ 4 = 6. One place: <b>0.6</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: the ratio table', run: function (sc) {
    demo(sc, 'Times <em>both</em> by the same number.', [
      { draw: function () { bake({ a: 2, b: 6, at: 1, tap: null }); }, line: 'One box: 2 eggs make 6 rolls.' },
      { draw: function () { bake({ a: 2, b: 6, at: 1, tap: null }); }, line: 'Eggs to rolls: 2 to 6. We write 2 : 6.' },
      { draw: function () { bake({ a: 2, b: 6, at: 2, tap: null }); }, line: 'Two boxes: 4 eggs, 12 rolls.' },
      { draw: function () { bake({ a: 2, b: 6, at: 3, tap: null }); }, line: 'Three boxes: 6 eggs, 18 rolls.' },
      { draw: function () { bake({ a: 2, b: 6, at: 3, tap: null }); }, line: 'Each column: the first one times the boxes.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say it in the order asked.', false]; PV.ask(sc, I.write(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add boxes until you have what we need.', false]; PV.ask(sc, I.batch(), 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['How many boxes make 18 rolls?', true];
    PV.ask(sc, { kind: 'who', say: '2 eggs make 6 rolls. Eggs for 18 rolls?', show: tell('2 eggs make 6 rolls.'),
      opts: [{ name: 'Binyamin', say: '18 − 6 = 12 more. 2 + 12 = 14 eggs.', pic: PIC.binyamin }, { name: 'Avrumi', say: '18 is 6 × 3. 2 × 3 = 6 eggs.', pic: PIC.avrumi }, { name: 'Dovid', say: '18 ÷ 2 = 9 eggs.', pic: PIC.dovid }], right: 1,
      why: '18 rolls is 3 boxes. 3 × 2 = <b>6 eggs</b>. Binyamin added. Dovid divided the rolls by the eggs.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: the price of 1', run: function (sc) {
    var shw = function (t) { host(boxImg(28, 12, 30, 6) + '<div class="pv-vlab big" style="left:28%;top:86%">6 rolls: $3.00</div>' + img(PIC.roll, 72, 42, 18) + '<div class="pv-vlab big" style="left:72%;top:72%">1 roll: ' + t + '</div>'); };
    demo(sc, 'Divide to find the price <em>of 1</em>.', [
      { draw: function () { shw('?'); }, line: 'A box of 6 rolls costs $3.00.' },
      { draw: function () { shw('$0.50'); }, line: 'One roll: $3.00 ÷ 6 = $0.50.' },
      { draw: function () { shw('$0.50'); }, line: 'Check: 6 × $0.50 = $3.00.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Share the box price over the rolls: divide.', false]; PV.ask(sc, I.price(), 'learn', PV.go); } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find 1 roll in each box. Then compare.', true]; PV.ask(sc, I.buy(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: a map scale', run: function (sc) {
    demo(sc, 'Map to real: <em>times</em>. Real to map: divide.', [
      { draw: function () { mapLine(4, 3); }, line: 'On this map, 1 cm stands for 3 blocks.' },
      { draw: function () { mapLine(4, 3); }, line: 'The bakery is 4 cm from the shul.' },
      { draw: function () { mapLine(4, 3, '4 × 3 = 12 blocks'); }, line: 'Really: 4 × 3 = 12 blocks.' },
      { draw: function () { mapLine(4, 3, '12 ÷ 3 = 4 cm'); }, line: 'Going back: 12 ÷ 3 = 4 cm.' }]);
  } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Map to real: times. Real to map: divide.', true]; PV.ask(sc, I.scale(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Times <em>both</em> the same. Divide for 1.', pic: PIC.scene, alt: PIC.alt, title: 'The rolls are ready for kiddush', home: 'Find the price of 1 of something at home.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.ALG.L07.02', lv: 'RO' }, shufPicks: true, id: 'g6-ratio7', skill: 'I can use a ratio table, find the price of 1, and use a scale.', builds: 'Level 5: a table from a rule (Patterns on the grid)', grower: { label: 'Rolls baked', slots: 24 }, reteach: reteach, screens: S }); });
})();
