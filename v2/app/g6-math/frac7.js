/* v2/app/g6-math/frac7.js: Level 6 Math, multiply and divide fractions and mixed numbers (MATH.FRAC.L07.01 on the map; 6.NS.A.1, 5.NF.B.4).
   I can multiply and divide fractions. Builds on g3-math frac3a-e (fractions on a line, equal fractions).
   Story (scene mode, 2026-12-21, seat L-68): the latke stand at the Chanukah sefarim sale (lang-use7-rain-hall); fraction models drawn
   in code on the stand's board. A part of a part (×): a tray of dough; he shades the first fraction with columns, marks the second with
   rows, and counts the pieces in both out of all the pieces. How many fit (÷): cups of batter; he scoops the divisor out until the cups
   are empty, and the scoops are the answer (then flip and multiply says the same). Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Kinds: part, fit (acts), pick (mixed number to one fraction; divide by flipping), pad (a whole times a fraction), who.
   Mistake met head-on: 2 1/2 × 2 = 4 1/2 (only the whole doubled), in the cups. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var F = function (a, b) { return a + '/' + b; };
  var bar = function (b, a) { return '<div class="fbars"><div class="fbrow"><span class="fbl">' + F(a, b) + '</span><div class="fbar">' + PV.fbarH(b, a) + '</div></div></div>'; };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* three fraction choices with three different values: the right one first, then the slips */
  var three = function (right, slips) { var v = function (f) { return f[0] / f[1]; }, out = [right];
    slips.forEach(function (f) { if (out.length < 3 && out.every(function (o) { return Math.abs(v(o) - v(f)) > 1e-9; })) out.push(f); });
    return out.length === 3 ? out.map(function (f) { return F(f[0], f[1]); }) : null; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var frac = function () { for (;;) { var b = R(2, 9), a = R(1, b - 1); if (gcd(a, b) === 1) return [a, b]; } };   /* simplest form: never 2/6 */
  var I = {
    /* multiply: tops times tops, bottoms times bottoms (slips: added them; multiplied across) */
    mul: function () { for (;;) { var p = frac(), q = frac(), o = three([p[0] * q[0], p[1] * q[1]], [[p[0] + q[0], p[1] + q[1]], [p[0] * q[1], p[1] * q[0]], [p[0] * q[0], p[1] + q[1]]]); if (!o) continue;
      return { kind: 'pick', say: 'Multiply. Tops, then bottoms.', show: B(F(p[0], p[1]) + ' × ' + F(q[0], q[1]) + ' = ' + Q), opts: mix(o), right: -1, n: o[0], short: F(p[0], p[1]) + ' × ' + F(q[0], q[1]),
        why: p[0] + ' × ' + q[0] + ' = ' + p[0] * q[0] + '. ' + p[1] + ' × ' + q[1] + ' = ' + p[1] * q[1] + '. So <b>' + o[0] + '</b>.' }; } },
    /* a whole number times a fraction that comes out whole (pad) */
    whole: function () { var b = R(2, 8), a = R(1, b - 1), k = R(1, 4), c = b * k;
      return { kind: 'pad', n: a * k, max: 2, say: 'Multiply. It comes out whole.', show: B(c + ' × ' + F(a, b) + ' = ' + Q) + bar(b, a), short: c + ' × ' + F(a, b),
        why: c + ' × ' + a + ' = ' + c * a + '. ' + c * a + ' ÷ ' + b + ' = <b>' + a * k + '</b>.' }; },
    /* a mixed number to a fraction (slips: added the whole to the top; multiplied the whole by the top) */
    imp: function () { for (;;) { var d = R(2, 8), n = R(1, d - 1), w = R(1, 5), o = three([w * d + n, d], [[w + n, d], [w * n + d, d], [w * d, d]]); if (!o) continue;
      return { kind: 'pick', say: 'Write it as one fraction.', show: B(w + ' ' + F(n, d) + ' = ' + Q), opts: mix(o), right: -1, n: o[0], short: w + ' ' + F(n, d),
        why: w + ' wholes are ' + w * d + ' ' + PL[d] + '. Plus ' + n + ': <b>' + o[0] + '</b>.' }; } },
    /* how many fit: a whole number divided by a unit fraction (pad) */
    fit: function () { var c = R(2, 6), d = R(2, 6);
      return { kind: 'pad', n: c * d, max: 2, say: 'How many ' + F(1, d) + 's fit in ' + c + '?', show: B(c + ' ÷ ' + F(1, d) + ' = ' + Q), short: c + ' ÷ ' + F(1, d),
        why: 'Each whole holds ' + d + '. ' + c + ' × ' + d + ' = <b>' + c * d + '</b>.' }; },
    /* divide: flip the second, then multiply (slips: did not flip; flipped the first) */
    div: function () { for (;;) { var p = frac(), q = frac(), o = three([p[0] * q[1], p[1] * q[0]], [[p[0] * q[0], p[1] * q[1]], [p[1] * q[0], p[0] * q[1]]]); if (!o) continue;
      return { kind: 'pick', say: 'Divide. Flip the second, then multiply.', show: B(F(p[0], p[1]) + ' ÷ ' + F(q[0], q[1]) + ' = ' + Q), opts: mix(o), right: -1, n: o[0], short: F(p[0], p[1]) + ' ÷ ' + F(q[0], q[1]),
        why: F(p[0], p[1]) + ' × ' + F(q[1], q[0]) + ' = <b>' + o[0] + '</b>.' }; } }
  };
  var fix = function (it) { if (it.right < 0) it.right = it.opts.indexOf(it.n); return it; };
  Object.keys(I).forEach(function (k) { var g = I[k]; I[k] = function () { return fix(g()); }; });
  /* ---- the latke stand (scene mode, 2026-12-21, seat L-68): fraction models drawn in code on the stand's board.
     part of a part (×): a tray of dough cut in columns and rows; he shades the first fraction with columns, marks the second with rows,
       then counts the pieces in both, out of all the pieces.
     how many fit (÷): cups of batter split in equal parts; he scoops the divisor out again and again until the cups are empty, and
       the scoops are the answer. ---- */
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var lcm = function (a, b) { return a / gcd(a, b) * b; };
  var simp = function (n, d) { var g = gcd(n, d); return [n / g, d / g]; };
  var nice = function (n, d) { var s = simp(n, d); if (s[1] === 1) return String(s[0]); if (s[0] > s[1]) return Math.floor(s[0] / s[1]) + ' ' + F(s[0] % s[1], s[1]); return F(s[0], s[1]); };
  var put = function (h, note) { var el = $('#pvspots'); if (!el) return;
    el.innerHTML = '<div style="position:absolute;left:2%;top:2%;width:96%;height:96%;border-radius:18px;background:rgba(255,250,235,.95);pointer-events:none"></div>' + h +
      (note ? '<div class="pv-vlab big" style="left:50%;top:92%">' + note + '</div>' : ''); };
  /* the tray: b columns, d rows; cols shaded (gold), rows marked (blue) */
  var tray = function (b, d, cols, rows, note) { var W = 62, H = 70, x0 = 50 - W / 2, y0 = 8, h = '<div style="position:absolute;left:' + x0 + '%;top:' + y0 + '%;width:' + W + '%;height:' + H + '%;border:5px solid #7a4a12;border-radius:10px;background:#fff3d6;pointer-events:none"></div>', i, j;
    for (i = 0; i < b; i++) for (j = 0; j < d; j++) { var g = i < cols, bl = j < rows;
      h += '<div style="position:absolute;left:' + (x0 + W * i / b) + '%;top:' + (y0 + H * j / d) + '%;width:' + W / b + '%;height:' + H / d + '%;box-sizing:border-box;border:2px solid #b08a4a;pointer-events:none;background:' +
        (g && bl ? 'repeating-linear-gradient(45deg,#e8a33a 0 10px,#4a7fd0 10px 20px)' : g ? '#f2c066' : bl ? 'rgba(74,127,208,.35)' : 'transparent') + '"></div>'; }
    put(h, note); };
  var partAct = function () { for (;;) { var p = frac(), q = frac(); if (p[1] <= 6 && q[1] <= 6 && p[1] > 1 && q[1] > 1) break; }
    var b = p[1], a = p[0], d = q[1], c = q[0], top = a * c, bot = b * d;
    var it = { kind: 'part', act: true, drawn: 1, p: p, q: q, ans: top, n: F(top, bot), short: F(c, d) + ' × ' + F(a, b), pay: F(top, bot) + '!',
      say: 'Find ' + F(c, d) + ' of ' + F(a, b) + '.', show: B(F(c, d) + ' × ' + F(a, b) + ' = ' + Q) + tell('Shade ' + F(a, b) + ' with columns. Then mark ' + F(c, d) + ' of it with rows.'),
      why: a + ' of ' + b + ' columns, ' + c + ' of ' + d + ' rows: ' + top + ' pieces in both, out of ' + b + ' × ' + d + ' = ' + bot + '. <b>' + F(top, bot) + '</b>. Tops ' + c + ' × ' + a + ', bottoms ' + d + ' × ' + b + '.' };
    it.draw = function (sc, head, finish) { var cols = 0, rows = 0, ph = 0, typed = '';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="pbt"><button class="trade" id="cm">− column</button><button class="trade" id="cp">+ column</button><button class="trade" id="rm">− row</button><button class="trade" id="rp">+ row</button><button class="trade" id="pk">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { tray(b, d, cols, rows, ph ? 'Pieces in both: ' + (typed || '?') + ' of ' + bot : cols + ' of ' + b + ' columns, ' + rows + ' of ' + d + ' rows');
        $('#rl').textContent = ph ? F(typed || '?', bot) : 'Columns ' + F(cols, b) + ', rows ' + F(rows, d); };
      $('#cp').onclick = function () { if (cols < b) { cols++; show(); } }; $('#cm').onclick = function () { if (cols) { cols--; show(); } };
      $('#rp').onclick = function () { if (rows < d) { rows++; show(); } }; $('#rm').onclick = function () { if (rows) { rows--; show(); } };
      $('#pk').onclick = function () { if (cols !== a || rows !== c) { finish(false, F(cols, b) + ' and ' + F(rows, d), $('#pk'), 'Shade ' + F(a, b) + ': ' + a + ' columns. Mark ' + F(c, d) + ': ' + c + ' rows. ' + it.why); return; }
        ph = 1; STAGE.tone([[523, .08, .1, 'sine'], [784, .1, .12, 'sine']]);
        var keys = ''; for (var k = 1; k <= 10; k++) keys += '<button class="trade pv-key" data-fk="' + (k % 10) + '">' + (k % 10) + '</button>';
        $('#pbt').innerHTML = keys + '<button class="trade pv-key" id="fkb">⌫</button><button class="trade" id="fkk">Check</button>'; show();
        $$('[data-fk]').forEach(function (x) { x.onclick = function () { if (typed.length < 2) { typed += x.dataset.fk; show(); } }; });
        $('#fkb').onclick = function () { typed = typed.slice(0, -1); show(); };
        $('#fkk').onclick = function () { if (!typed) { PV.info('Count the striped pieces first.'); return; } var v = +typed; finish(v === top, F(v, bot), $('#fkk'), v === top ? it.why : F(v, bot) + ' is not it. ' + it.why); }; };
      show(); };
    it.auto = function (wrong) { var i; for (i = 0; i < a; i++) $('#cp').click(); for (i = 0; i < (wrong ? (c < d ? c + 1 : c - 1) : c); i++) $('#rp').click(); $('#pk').click(); if (wrong) return;
      String(top).split('').forEach(function (x) { $('[data-fk="' + x + '"]').click(); }); $('#fkk').click(); };
    return it; };
  /* the cups: W wholes split in D parts, the first full filled; scooped parts show which scoop took them */
  var cups = function (W, D, full, k, sc2, note) { var cw = Math.min(80 / W, 26), gap = 2, x0 = 50 - (cw * W + gap * (W - 1)) / 2, h = '', i, j;
    for (i = 0; i < W; i++) { var x = x0 + i * (cw + gap);
      h += '<div style="position:absolute;left:' + x + '%;top:10%;width:' + cw + '%;height:70%;border:5px solid #5a5a6a;border-top:none;border-radius:0 0 22px 22px;background:#fff;pointer-events:none;overflow:hidden">';
      for (j = 0; j < D; j++) { var s = i * D + j, left = s < full, by = s < sc2 * k ? Math.floor(s / k) : -1;
        h += '<div style="position:absolute;left:0;width:100%;bottom:' + (100 * j / D) + '%;height:' + (100 / D) + '%;box-sizing:border-box;border-top:2px dashed #9a9aaa;background:' +
          (by >= 0 ? (by % 2 ? '#fde7c0' : '#fff6e3') : left ? '#f2c066' : 'transparent') + '">' + (by >= 0 && s % k === 0 ? '<span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-weight:900;color:#b5541c;font-size:clamp(9px,1.4vw,16px)">' + (by + 1) + '</span>' : '') + '</div>'; }
      h += '</div>'; }
    put(h, note); };
  var PL = { 2: 'halves', 3: 'thirds', 4: 'fourths', 5: 'fifths', 6: 'sixths', 7: 'sevenths', 8: 'eighths', 10: 'tenths', 12: 'twelfths' };
  var fitAct = function (kind) { var D, k, N, full;
    for (;;) { if (kind === 'unit') { D = [2, 3, 4][R(0, 2)]; k = 1; N = D * R(2, 8 / D | 0); }
      else { D = [3, 4, 6, 8][R(0, 3)]; k = R(2, D - 1); N = R(2, 8); }
      full = N * k; if (gcd(k, D) === 1 && Math.ceil(full / D) <= 4 && N >= 2 && N <= 8) break; }
    var dv = nice(full, D), sv = F(k, D), it = { kind: 'fit', act: true, drawn: 1, D: D, k: k, full: full, ans: N, n: String(N), short: dv + ' ÷ ' + sv, pay: N + ' scoops!',
      say: 'How many ' + sv + 's fit in ' + dv + '?', show: B(dv + ' ÷ ' + sv + ' = ' + Q) + tell('How many scoops empty the cups? Type it.'),
      why: dv + ' is ' + full + ' ' + PL[D] + '. Each scoop takes ' + k + '. ' + full + ' ÷ ' + k + ' = <b>' + N + '</b> scoops. Flip and multiply: ' + F(full, D) + ' × ' + F(D, k) + ' = ' + N + '.' };
    /* rev10 (2026-12-21): he works out the number of scoops first and types it; then the scoops run and show it */
    it.draw = function (sc, head, finish) { var typed = '';
      var keys = ''; for (var d = 1; d <= 10; d++) keys += '<button class="trade pv-key" data-fk2="' + (d % 10) + '">' + (d % 10) + '</button>';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="fbt">' + keys + '<button class="trade pv-key" id="fkb">⌫</button><button class="trade" id="fkk">Scoop and see</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var line = function () { $('#rl').textContent = 'Scoops: ' + (typed || '?'); };
      cups(Math.ceil(full / D), D, full, k, 0, 'Each scoop is ' + sv.replace(/<[^>]+>/g, '') + ' cup'); line();
      document.querySelectorAll('[data-fk2]').forEach(function (b) { b.onclick = function () { if (typed.length < 2) { typed += b.dataset.fk2; line(); } }; });
      $('#fkb').onclick = function () { typed = typed.slice(0, -1); line(); };
      $('#fkk').onclick = function () { if (!typed) { PV.info('How many scoops? Type it first.'); return; } var v = +typed, s = 0;
        finish(v === N, v + ' scoops', $('#fkk'), v === N ? it.why : v + ' is not it. ' + it.why);
        var rl0 = $('#rl'), run = function () { if (s >= N || !document.body.contains(rl0)) return; s++; cups(Math.ceil(full / D), D, full, k, s, s === N ? 'Empty! ' + N + ' scoops' : s + (s === 1 ? ' scoop' : ' scoops'));
          STAGE.tone([[400 + s * 30, .05, .08, 'sine']]); setTimeout(run, 380); };
        run(); }; };
    it.auto = function (wrong) { String(wrong ? N + 1 : N).split('').forEach(function (d) { $('[data-fk2="' + d + '"]').click(); }); $('#fkk').click(); };
    return it; };
  var LEVELS = [
    { name: 'Level 1: a part of a part', n: 2, gen: function (k) { return [partAct, I.whole][k](); } },
    { name: 'Level 2: how many fit', n: 2, gen: function (k) { return [function () { return fitAct('unit'); }, partAct][k](); } },
    { name: 'Level 3: fractions into fractions', n: 2, gen: function (k) { return [function () { return fitAct('frac'); }, I.imp][k](); } }
  ];
  var checkSet = function () { return [partAct(), fitAct('unit'), partAct(), fitAct('frac'), I.imp(), I.div()]; };
  var S = [], bx = { stars: 1 };
  /* "Watch me" at the latke stand: each step { line, draw: function } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: <em>cut</em> it smaller.', [
      { draw: function () { tray(3, 1, 2, 0, '2/3 of the tray'); }, line: '2/3 of the tray has dough.' },
      { draw: function () { tray(3, 2, 2, 0, 'Cut each piece in half: sixths'); }, line: 'Cut every piece in half. Now there are 6 pieces.' },
      { draw: function () { tray(3, 2, 2, 1, 'Half of the dough: 2 of 6'); }, line: 'Half of the dough is 2 small pieces. 2/6.' },
      { draw: function () { tray(3, 2, 2, 1, '1/2 × 2/3 = 2/6'); }, line: 'So 1/2 × 2/3 = 2/6. Tops 1 × 2. Bottoms 2 × 3.' }],
    partAct, 'Columns for the first. Rows for the second.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Half of the <em>dough</em> is left.') + '<p class="hline">The tray was 3/4 full. Half of that is left.</p>');
    tray(4, 2, 3, 1, '1/2 of 3/4'); PV.next('Let\'s see');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Warm-up! Which one equals 1/2?', show: B('1/2 = ' + Q) + bar(2, 1), opts: ['3/6', '2/6', '1/4'], right: 0, n: '3/6', short: '1/2 = 3/6', why: '1 × 3 = 3. 2 × 3 = 6. <b>3/6</b> is the same.' }), 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Warm-up! How many quarters in 2?', show: B('2 = ?/4'), short: 'quarters in 2', why: 'Each whole is 4 quarters. 2 × 4 = <b>8</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: a part of a part', run: function (sc) {
    demo(sc, '1/2 <em>of</em> 3/4: half of the dough.', [
      { draw: function () { tray(4, 2, 3, 0, '3/4: 3 columns of 4'); }, line: 'Shade 3/4 with columns: 3 of 4.' },
      { draw: function () { tray(4, 2, 3, 1, '1/2: 1 row of 2'); }, line: 'Mark 1/2 with rows: 1 of 2.' },
      { draw: function () { tray(4, 2, 3, 1, '3 pieces in both, of 8: 3/8'); }, line: '3 pieces have both. There are 8 pieces in all. 3/8.' },
      { draw: function () { tray(4, 2, 3, 1, '1 × 3 = 3. 2 × 4 = 8.'); }, line: 'Tops: 1 × 3 = 3. Bottoms: 2 × 4 = 8.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Tops times tops. Bottoms times bottoms.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 1/2 × 3/4? Who\'s right?', show: B('1/2 × 3/4') + bar(4, 3),
      opts: [{ name: 'Avrumi', say: '3/8', pic: PIC.avrumi }, { name: 'Binyamin', say: '4/6', pic: PIC.binyamin }, { name: 'Dovid', say: '3/6', pic: PIC.dovid }], right: 0,
      why: '1 × 3 = 3. 2 × 4 = 8. <b>3/8</b>. Binyamin added tops and bottoms. Dovid added the bottoms.', pay: 'Avrumi multiplied!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Columns for the first. Rows for the second. Count the striped ones.', false]; PV.ask(sc, partAct(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: mixed numbers', run: function (sc) {
    demo(sc, 'A <em>mixed number</em> times a whole.', [
      { draw: function () { cups(3, 2, 5, 1, 0, 'One batch: 2 1/2 cups = 5 halves'); }, line: 'One batch: 2 1/2 cups of batter. That is 5 halves.' },
      { draw: function () { cups(5, 2, 9, 1, 0, '4 1/2? One half is missing'); }, line: 'Two batches is not 4 1/2. The half doubles too.' },
      { draw: function () { cups(5, 2, 10, 1, 0, '5/2 × 2 = 10/2 = 5 cups'); }, line: '5 halves × 2 = 10 halves. That is 5 cups.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times the top. Then divide by the bottom.', false];
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, say: 'Multiply 6 × 2/3.', show: B('6 × 2/3 = ' + Q) + bar(3, 2), short: '6 × 2/3', why: '6 × 2 = 12. 12 ÷ 3 = <b>4</b>.', pay: '4!' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Wholes times the bottom, plus the top.', true]; PV.ask(sc, I.imp(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: divide', run: function (sc) {
    demo(sc, 'Divide: how many <em>fit</em>?', [
      { draw: function () { cups(3, 4, 12, 3, 0, '3 cups. A scoop holds 3/4.'); }, line: '3 cups of batter. The scoop holds 3/4 cup.' },
      { draw: function () { cups(3, 4, 12, 3, 2, '2 scoops'); }, line: 'Scoop. Scoop. Each takes 3 quarters.' },
      { draw: function () { cups(3, 4, 12, 3, 4, 'Empty! 4 scoops'); }, line: 'Empty after 4 scoops. 3 ÷ 3/4 = 4.' },
      { draw: function () { cups(3, 4, 12, 3, 4, '3 × 4/3 = 12/3 = 4'); }, line: 'Flip the second and multiply: 3 × 4/3 = 4.' }]);
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['How many scoops fill one cup? Then times the cups.', false]; PV.ask(sc, fitAct('unit'), 'learn', PV.go); } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the parts in all. How many parts does one scoop take?', false]; PV.ask(sc, fitAct('frac'), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Times: a part of a part. Divide: how many fit.', pic: PIC.scene, alt: PIC.alt, title: 'The latke stand is ready', home: 'Take a recipe. Make half of it. Write the new amounts.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.FRAC.L07.01' }, shufPicks: true, id: 'g6-frac7', skill: 'I can multiply and divide fractions.', builds: 'Fractions on a line, equal fractions', grower: { label: 'Batches made', slots: 24 }, reteach: reteach, screens: S }); });
})();
