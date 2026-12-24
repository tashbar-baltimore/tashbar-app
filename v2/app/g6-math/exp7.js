/* v2/app/g6-math/exp7.js: Level 6 Math, powers and the order of operations (MATH.OPS.L07.03 on the map; 6.EE.A.1, 6.EE.A.2c).
   I can work out powers in the right order. Builds on g5-math ord6 (( ) and [ ], then × and ÷, then + and −).
   Story (scene mode, 2026-12-21, seat L-68): the Chanukah sefarim sale hall (lang-use7-rain-hall) sells candy and donuts too. He builds a
   power from candy cubes: one row of b, then "× b" makes b copies of what is there, so the small number counts the copies. He packs a
   sale sign's order with bakery boxes and loose donuts: a + b × c is b boxes of c and a loose (not a + b boxes); (a + b) × c is a + b boxes.
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Kinds: power (act), order (act), expr (the expression player: he taps what to do first), pad (powers of ten), pick (what first), who.
   Mistakes met head-on: 3⁴ is 3 × 3 × 3 × 3, not 3 × 4; the power and × go before +; (2 + 3)² is 5². Who's right turn: Binyamin. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big, X = PV.X, T = PV.xtxt, V = PV.xval;
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var RULE = 'The order: ( ) first. Then powers. Then × and ÷, from the left. Then + and −, from the left.';
  var P = function (b, e) { return X('^', b, e); };
  var SU = function (s) { var d = '⁰¹²³⁴⁵⁶⁷⁸⁹'; return String(s).replace(/<sup>(\d+)<\/sup>|\^(\d+)/g, function (_, a, b) { return (a || b).split('').map(function (c) { return d[c]; }).join(''); }); };   /* recap labels: 2⁴, never 2^4 */
  var sup = function (b, e) { return b + '<sup>' + e + '</sup>'; };
  var times = function (b, e) { return Array.from({ length: e }, function () { return b; }).join(' × '); };
  var ex = function (t, say, why) { return { kind: 'expr', t: t, n: V(t), say: say || 'Work it out. Tap what to do first.', short: SU(T(t)), why: why || T(t) + ' = <b>' + PV.fmt(V(t)) + '</b>.', whyFirst: RULE }; };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  /* ---- the sale hall (scene mode, 2026-12-21, seat L-68): candy cubes (m2-cut-candy-cube) build a power; donuts (kabc-pic-donut)
     and bakery boxes (g4-bake-box-top) build an order, so the order of the work is what he packs. ---- */
  var ASP = 619 / 1100, CUBE = '/pics/m2-cut-candy-cube.webp', DONUT = '/pics/kabc-pic-donut.webp', BOX = '/pics/g4-bake-box-top.webp';
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var panel = '<div style="position:absolute;left:2%;top:3%;width:96%;height:94%;border-radius:18px;background:rgba(255,250,235,.82);pointer-events:none"></div>';
  var put = function (h) { var el = $('#pvspots'); if (el) el.innerHTML = panel + h; };
  var cube = function (x, y, w) { return '<img src="' + CUBE + '" alt="" style="position:absolute;left:' + (x - w * .65) + '%;top:' + (y - w * .65 / ASP) + '%;width:' + w * 1.3 + '%;pointer-events:none">'; };
  var pic = function (src, x, y, w) { return '<img src="' + src + '" alt="" style="position:absolute;left:' + (x - w / 2) + '%;top:' + (y - w / 2 / ASP) + '%;width:' + w + '%;pointer-events:none">'; };
  /* b to the power k in cubes: k 1 a row of b; k 2 a square b by b; k 3 b squares in a row; k 4 b rows of b squares */
  var power = function (b, k, note) { var sq = k <= 2 ? [1, 1] : k === 3 ? [b, 1] : [b, b], rows = k === 1 ? 1 : b;
    var gap = 0.35, cw = Math.min(88 / (sq[0] * (b + gap)), 62 * ASP / (sq[1] * (rows + gap))), h = '';
    var W = sq[0] * (b + gap) * cw, H = sq[1] * (rows + gap) * cw / ASP, x0 = 50 - W / 2, y0 = 44 - H / 2;
    for (var sx = 0; sx < sq[0]; sx++) for (var sy = 0; sy < sq[1]; sy++) for (var i = 0; i < b; i++) for (var j = 0; j < rows; j++)
      h += cube(x0 + (sx * (b + gap) + i + .5) * cw, y0 + (sy * (rows + gap) + j + .5) * cw / ASP, cw * .8);
    h += '<div class="pv-vlab big" style="left:50%;top:86%">' + (note || Array.from({ length: k }, function () { return b; }).join(' × ') + ' = ' + Math.pow(b, k)) + '</div>';
    put(h); };
  /* the act: build b to the e from one row: each "× b" makes b copies of what is there */
  var POW = [[2, 2], [2, 3], [2, 4], [3, 2], [3, 3], [3, 4], [4, 2], [4, 3], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2]];
  var powAct = function () { var pr = PV.pick(POW), b = pr[0], e = pr[1], n = Math.pow(b, e);
    var it = { kind: 'power', act: true, drawn: 1, b: b, e: e, ans: e, n: String(n), say: 'Build ' + sup(b, e) + ' with candy cubes.', show: tell('Start with one row of ' + b + '. Tap × ' + b + ' to make ' + b + ' of what you have.'),
      short: 'build ' + SU(b + '^' + e), pay: sup(b, e) + ' = ' + n + '!', why: 'The small ' + e + ' says: ' + e + ' ' + b + 's multiplied. ' + times(b, e) + ' = <b>' + n + '</b>.' };
    it.draw = function (sc, head, finish) { var k = 1;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="pwb">Back</button><button class="trade" id="pwx">× ' + b + '</button><button class="trade" id="pwk">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { power(b, k); $('#rl').innerHTML = k + (k > 1 ? ' ' + b + 's multiplied' : ' row of ' + b); };
      $('#pwx').onclick = function () { if (k < 4 && Math.pow(b, k + 1) <= 81) { k++; STAGE.tone([[420 + k * 60, .05, .08, 'sine']]); show(); } else PV.info('That is too many cubes for the table.'); };
      $('#pwb').onclick = function () { if (k > 1) { k--; show(); } };
      $('#pwk').onclick = function () { finish(k === e, sup(b, k), $('#pwk'), k === e ? it.why : 'You built ' + sup(b, k) + ' = ' + Math.pow(b, k) + '. ' + it.why); };
      show(); };
    it.auto = function (wrong) { var t = wrong ? (e > 2 ? e - 1 : Math.pow(b, 3) <= 81 ? 3 : 1) : e; for (var i = 1; i < t; i++) $('#pwx').click(); $('#pwk').click(); };
    return it; };
  /* the order on the counter: loose donuts and boxes of c (or of c × c); o = { loose, boxes, c, sq } */
  var order = function (o) { var h = '', n = o.sq ? o.c * o.c : o.c, cols = o.sq ? o.c : Math.min(3, n), bw = Math.min(15, 84 / Math.max(o.boxes, 1)), i;
    for (i = 0; i < o.boxes; i++) { var x = 8 + bw * (i + .5), bh = bw / ASP;
      h += pic(BOX, x, 6 + bh / 2, bw);
      var rr = Math.ceil(n / cols), cw = bw * 0.55 / cols, ch = bh * 0.45 / rr;
      for (var j = 0; j < n; j++) h += pic(DONUT, x - bw * .275 + cw * (j % cols + .5), 6 + bh * .43 + ch * (Math.floor(j / cols) + .5), Math.min(cw, ch * ASP) * 1.05); }
    for (i = 0; i < o.loose; i++) h += pic(DONUT, 10 + (i % 9) * 9, 62 + Math.floor(i / 9) * 13, 8);
    h += '<div class="pv-vlab big" style="left:50%;top:88%">' + (o.note || (o.boxes ? o.boxes + (o.boxes > 1 ? ' boxes' : ' box') + ' of ' + (o.sq ? o.c + ' × ' + o.c : o.c) : 'no boxes') + ', ' + o.loose + ' loose') + '</div>';
    put(h); };
  /* the act: pack the order the sign says: a + b × c, b × c + a, a + b × c², or (a + b) × c */
  var orderAct = function (form) { form = form != null ? form : R(0, 2); var a, b, c, sq = false, t, want;
    if (form === 3) { a = R(1, 3); b = R(1, 3); c = R(2, 6); t = X('×', X('+', a, b, 1), c); want = [0, a + b]; }
    else { a = R(1, 7); b = R(2, 4); c = form === 2 ? R(2, 3) : R(2, 6); sq = form === 2;
      t = form === 0 ? X('+', a, X('×', b, c)) : form === 1 ? X('+', X('×', b, c), a) : X('+', a, X('×', b, P(c, 2))); want = [a, b]; }
    var unit = sq ? c + ' × ' + c : String(c), n = V(t);
    var it = { kind: 'order', act: true, drawn: 1, form: form, a: a, b: b, c: c, sq: sq, ans: want.join(','), n: String(n), say: 'Pack this order: ' + T(t), show: tell('A box holds ' + unit + ' donuts.'),
      short: 'pack ' + SU(T(t)), pay: n + ' donuts!',
      why: form === 3 ? '( ) first: ' + a + ' + ' + b + ' = ' + (a + b) + ' boxes of ' + c + '. ' + (a + b) + ' × ' + c + ' = <b>' + n + '</b>.'
        : (sq ? 'Power first: ' + c + '<sup>2</sup> = ' + c * c + ' in a box. ' : '') + 'The × goes first: ' + b + ' boxes of ' + unit + '. Then + ' + a + ' loose donuts. <b>' + n + '</b> donuts.' };
    it.draw = function (sc, head, finish) { var lo = 0, bx = 0, hist = [];
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="ob">+ box</button><button class="trade" id="o1">+ 1 donut</button><button class="trade" id="ou">Back</button><button class="trade" id="ok2">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { order({ loose: lo, boxes: bx, c: c, sq: sq }); $('#rl').textContent = 'Donuts: ' + (bx * (sq ? c * c : c) + lo); };
      $('#ob').onclick = function () { if (bx < 6) { bx++; hist.push('b'); STAGE.tone([[440, .05, .08, 'sine']]); show(); } };
      $('#o1').onclick = function () { if (lo < 18) { lo++; hist.push('l'); STAGE.tone([[560, .05, .08, 'sine']]); show(); } };
      $('#ou').onclick = function () { var x = hist.pop(); if (x === 'b') bx--; else if (x === 'l') lo--; show(); };
      $('#ok2').onclick = function () { var ok = lo === want[0] && bx === want[1];
        finish(ok, bx + ' boxes, ' + lo + ' loose', $('#ok2'), ok ? it.why : 'You packed ' + bx + (bx === 1 ? ' box' : ' boxes') + ' and ' + lo + ' loose. ' + it.why); };
      show(); };
    it.auto = function (wrong) { var B2 = want[1], L = want[0]; if (wrong) { if (form === 3) { B2 = b; L = a; } else { B2 = a + b; L = 0; } }
      for (var i = 0; i < B2; i++) $('#ob').click(); for (i = 0; i < L; i++) $('#o1').click(); $('#ok2').click(); };
    return it; };
  var I = {
    pow: function () { return powAct(); },
    order: function () { return orderAct(); },
    orderPar: function () { return orderAct(3); },
    /* a power is repeated multiplying: which one is 3⁴? (the other two are 3 × 4 and 4³, each right for its own power) */
    rep: function () { var b = R(2, 6), e = R(3, 5); while (e === b || (b === 2 && e === 4)) e = R(3, 5);   /* 2⁴ = 4² = 16: never offer both (MISTAKES 3) */
      return G4.shuf({ kind: 'pick', say: 'Which one is ' + sup(b, e) + '?', show: B(sup(b, e)), opts: [times(b, e)].concat(PV.pick([[b + ' × ' + e, b > e ? times(e, b) : times(b, e + 1)], [b + ' × ' + e, times(b, e - 1)], [b > e ? times(e, b) : times(b, e + 1), times(b, e + 1) === (b > e ? times(e, b) : times(b, e + 1)) ? times(b + 1, e) : times(b, e + 1)]].filter(function (w) { return w[0] !== w[1] && (w[1] !== times(b, e - 1) || b * e !== Math.pow(b, e - 1)); }))), right: 0,   /* slips: b × e, the powers swapped, one factor too few or too many; the right one at random smallest, middle or biggest (MISTAKES 3e) */ n: times(b, e), short: SU(sup(b, e)),
        why: 'The small ' + e + ' says how many ' + b + 's to multiply: <b>' + times(b, e) + '</b>. Not ' + b + ' × ' + e + '.' }); },
    /* the value of a power, one factor at a time */
    val: function () { var e = R(2, 4), b = e === 4 ? R(2, 5) : e === 3 ? R(2, 9) : R(3, 12), n = Math.pow(b, e), run = [b], k;
      for (k = 2; k <= e; k++) run.push(Math.pow(b, k));
      return ex(P(b, e), 'What is ' + sup(b, e) + '? Tap the small ' + e + '.', times(b, e) + ': ' + run.join(', ') + '. So ' + sup(b, e) + ' = <b>' + PV.fmt(n) + '</b>.'); },
    /* powers of ten: the exponent counts the zeros (both ways) */
    ten: function () { var e = R(2, 6), n = Math.pow(10, e);
      if (R(0, 1)) return { kind: 'pad', n: n, max: 7, say: 'What is ' + sup(10, e) + '?', show: B(sup(10, e) + ' = <span style="color:#e0452b">?</span>'), short: SU(sup(10, e)),
        why: times(10, e) + ' = <b>' + PV.fmt(n) + '</b>. ' + sup(10, e) + ' is 1 and <b>' + e + '</b> zeros.' };
      var f = e === 5 ? 4 : 5;
      return G4.shuf({ kind: 'pick', say: 'Write ' + PV.fmt(n) + ' as a power of 10.', show: B(PV.fmt(n)), opts: [sup(10, e), sup(e, 10), sup(10, f)], right: 0, n: SU('10^' + e), short: PV.fmt(n),
        why: PV.fmt(n) + ' has <b>' + e + '</b> zeros: ' + sup(10, e) + '. (' + sup(e, 10) + ' is ' + e + ' times itself 10 times.)' }); },
    /* a power inside a line with × and +: the power first */
    ord: function () { var k = R(0, 3), a = R(2, 9), b = R(2, 5), c = R(2, 6), t, why;
      if (k === 0) { t = X('+', a, X('×', P(b, 2), c)); why = 'Power first: ' + sup(b, 2) + ' = ' + b * b + '. Then × ' + c + ' = ' + b * b * c + '. Then + ' + a + ' = <b>' + V(t) + '</b>.'; }
      else if (k === 1) { t = X('×', a, P(b, 2)); why = 'Power first: ' + sup(b, 2) + ' = ' + b * b + '. Then ' + a + ' × ' + b * b + ' = <b>' + V(t) + '</b>. Not (' + a + ' × ' + b + ')<sup>2</sup>.'; }
      else if (k === 2) { b = R(2, 4); a = R(1, b * b * b - 1); t = X('−', P(b, 3), a); why = 'Power first: ' + sup(b, 3) + ' = ' + b * b * b + '. Then − ' + a + ' = <b>' + V(t) + '</b>.'; }
      else { c = R(2, 6); while (c === b) c = R(2, 6); t = X('+', P(b, 2), P(c, 2)); why = sup(b, 2) + ' = ' + b * b + '. ' + sup(c, 2) + ' = ' + c * c + '. Then add: <b>' + V(t) + '</b>.'; }
      return ex(t, null, why); },
    /* ( ) before the power */
    par: function () { var k = R(0, 2), a = R(1, 6), b = R(2, 6), c = R(2, 5), t, why, s = a + b;
      if (k === 0) { t = P(X('+', a, b, 1), 2); why = '( ) first: ' + a + ' + ' + b + ' = ' + s + '. Then ' + sup(s, 2) + ' = <b>' + s * s + '</b>. Not ' + sup(a, 2) + ' + ' + sup(b, 2) + '.'; }
      else if (k === 1) { t = X('×', c, P(X('+', a, b, 1), 2)); why = '( ) first: ' + s + '. Then ' + sup(s, 2) + ' = ' + s * s + '. Then × ' + c + ' = <b>' + V(t) + '</b>.'; }
      else { a = R(5, 9); b = R(1, a - 2); s = a - b; c = R(1, s * s - 1); t = X('−', P(X('−', a, b, 1), 2), c); why = '( ) first: ' + a + ' − ' + b + ' = ' + s + '. Then ' + sup(s, 2) + ' = ' + s * s + '. Then − ' + c + ' = <b>' + V(t) + '</b>.'; }
      return ex(t, null, why); },
    /* which do you do first? each of the three is right somewhere */
    first: function () { var k = R(0, 2), a = R(2, 9), b = R(2, 5), c = R(2, 6), t, right, why;
      if (k === 0) { t = X('+', a, X('×', P(b, 2), c)); right = 'The power'; why = 'No ( ). The power comes before × and +: ' + sup(b, 2) + ' <b>first</b>.'; }
      else if (k === 1) { t = X('×', c, P(X('+', a, b, 1), 2)); right = 'The +'; why = 'The + is inside ( ). ( ) come first: ' + a + ' + ' + b + ' <b>first</b>.'; }
      else { b = R(2, 4); t = X('+', P(X('×', b, c, 1), 2), a); right = 'The ×'; why = 'The × is inside ( ). ( ) come first: ' + b + ' × ' + c + ' <b>first</b>.'; }
      return G4.shuf({ kind: 'pick', say: 'Which do you do first?', show: B(T(t)), opts: [right].concat(['The power', 'The ×', 'The +'].filter(function (o) { return o !== right; })), right: 0, n: right, short: 'first in ' + SU(T(t)), why: why }); }
  };
  var LEVELS = [
    { name: 'Level 1: what a power means', n: 2, gen: function (k) { return [I.pow, I.ten][k](); } },
    { name: 'Level 2: powers in the order', n: 2, gen: function (k) { return [I.order, I.ord][k](); } },
    { name: 'Level 3: ( ) first', n: 2, gen: function (k) { return [I.orderPar, I.par][k](); } }
  ];
  var checkSet = function () { return [I.pow(), I.order(), I.orderPar(), I.pow(), I.ord(), I.order()]; };
  var S = [], bx = { stars: 1 };
  /* "Watch me" in the hall: each step { line, draw: function } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1800); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  /* teach it again, another way (L.reteach): screen ids teach9, then we9; then back to set C */
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: write out <em>each</em> 2.', [
      { draw: function () { power(2, 1, '2<sup>1</sup> = 2'); }, line: 'One 2: 2.' },
      { draw: function () { power(2, 2, '2<sup>2</sup> = 2 × 2 = 4'); }, line: 'Two 2s: 2 × 2 = 4.' },
      { draw: function () { power(2, 3, '2<sup>3</sup> = 2 × 2 × 2 = 8'); }, line: 'Three 2s: 4 × 2 = 8.' },
      { draw: function () { power(2, 4, '2<sup>4</sup> = 2 × 2 × 2 × 2 = 16'); }, line: 'Four 2s: 8 × 2 = 16. Not 2 × 4.' }],
    I.pow, 'Count the small number: that many copies.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('<em>Powers</em>, and what to do first.') + '<p class="hline">The Chanukah sefarim sale sells candy and donuts too.</p>');
    power(3, 3);
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = ex(X('+', 6, X('×', 4, 5)), 'Warm-up! × goes before +.'); it.why = '4 × 5 = 20 first. Then 6 + 20 = <b>26</b>.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = ex(X('×', 2, X('−', 15, X('+', 3, 4, 1), 2)), 'Warm-up! Inside first.'); it.why = '3 + 4 = 7. 15 − 7 = 8. 2 × 8 = <b>16</b>.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: a power', run: function (sc) {
    demo(sc, 'The small number: <em>how many</em> to multiply.', [
      { draw: function () { power(3, 1); }, line: sup(3, 1) + ': one row of 3.' },
      { draw: function () { power(3, 2); }, line: sup(3, 2) + ': 3 rows of 3. 3 × 3 = 9.' },
      { draw: function () { power(3, 3); }, line: sup(3, 3) + ': 3 of those. 9 × 3 = 27.' },
      { draw: function () { power(3, 4); }, line: sup(3, 4) + ': 3 of those again. 27 × 3 = 81. Not 3 × 4!' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The small number says how many to multiply.', false]; PV.ask(sc, I.pow(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Power first. Then ×.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 2 × ' + sup(3, 2) + '? Who\'s right?', show: B('2 × ' + sup(3, 2)),
      opts: [{ name: 'Avrumi', say: '36. I did 2 × 3 first.', pic: PIC.avrumi }, { name: 'Binyamin', say: '18. Power first: 9. Then 2 × 9.', pic: PIC.binyamin }, { name: 'Dovid', say: '12. ' + sup(3, 2) + ' is 6.', pic: PIC.dovid }], right: 1,
      why: 'Power first: ' + sup(3, 2) + ' = 9. Then 2 × 9 = <b>18</b>. Avrumi did 2 × 3 first. Dovid did 3 × 2 for ' + sup(3, 2) + '.', pay: 'Binyamin did the power first!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: × before +', run: function (sc) {
    demo(sc, '× and powers go <em>before</em> +.', [
      { draw: function () { order({ loose: 0, boxes: 0, c: 4, note: 'The sign: 2 + 3 × 4' }); }, line: 'The sign says 2 + 3 × 4.' },
      { draw: function () { order({ loose: 0, boxes: 3, c: 4 }); }, line: '3 × 4 goes first: 3 boxes of 4.' },
      { draw: function () { order({ loose: 2, boxes: 3, c: 4 }); }, line: 'Then + 2: two loose donuts.' },
      { draw: function () { order({ loose: 2, boxes: 3, c: 4, note: '2 + 3 × 4 = 14' }); }, line: '12 + 2 = 14. Not 5 boxes!' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['× first: that many boxes. Then the loose ones.', false]; PV.ask(sc, I.order(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['( ), then powers, then ×, then +.', true]; PV.ask(sc, I.first(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: ( ) first', run: function (sc) {
    demo(sc, '<em>( )</em> go first of all.', [
      { draw: function () { order({ loose: 0, boxes: 0, c: 4, note: 'The sign: (2 + 3) × 4' }); }, line: 'The sign says (2 + 3) × 4.' },
      { draw: function () { order({ loose: 0, boxes: 5, c: 4 }); }, line: '( ) first: 2 + 3 = 5 boxes.' },
      { draw: function () { order({ loose: 0, boxes: 5, c: 4, note: '(2 + 3) × 4 = 20' }); }, line: '5 boxes of 4: 20.' }]);
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add inside the ( ) first: that many boxes.', false]; PV.ask(sc, I.orderPar(), 'learn', PV.go); } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Inside the ( ) first.', true]; PV.ask(sc, I.par(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Order: ( ), powers, × ÷, <em>+ −</em>!', pic: PIC.scene, alt: PIC.alt, title: 'The orders are packed', home: 'Find something stacked at home: boxes of boxes. Write it as a power.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.OPS.L07.03' }, shufPicks: true, id: 'g6-exp7', skill: 'I can work out powers in the right order.', builds: 'The order of operations, with ( ) and [ ]', grower: { label: 'Orders packed', slots: 24 }, reteach: reteach, screens: S }); });
})();
