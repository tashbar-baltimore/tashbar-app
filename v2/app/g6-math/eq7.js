/* v2/app/g6-math/eq7.js: Level 6 Math, one-step equations (MATH.ALG.L07.06 on the map; 6.EE.B.5, 6.EE.B.7).
   I can solve a one-step equation. Builds on g6-math expr7 (a closed box with an "n" sticker holds n donuts).
   Story (scene mode, 2026-12-21, seat L-68): the donut table at the Chanukah sefarim sale (lang-use7-rain-hall). Two sides hold the same
   number of donuts: a box, loose donuts or donuts taken out on one side; plain donuts on the other. He does the same to both sides until
   one box stands alone (take 1 from both; put 1 back on both; share both into equal rows). Then bigger numbers on the bar, and below zero.
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Kinds: sides (acts), pick (which move undoes it; which n makes it true), pad (bigger numbers; with the minus key), who.
   Mistake met head-on: n − 6 = 10, so n = 4. Who's right turn: Dovid. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var rep = function (v, k) { return Array.from({ length: k }, function () { return v; }); };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* one equation of each type, with its bar and its undo move */
  var EQ = {
    add: function (n, a) { return { n: n, eq: 'n + ' + a + ' = ' + (n + a), top: n + a, parts: ['n', a], op: '−', A: n + a, Bv: a, move: '− ' + a, slip: n + 2 * a, put: function (g) { return g + ' + ' + a + ' = ' + (g + a); } }; },
    sub: function (n, a) { return { n: n, eq: 'n − ' + a + ' = ' + (n - a), top: 'n', parts: [a, n - a], op: '+', A: n - a, Bv: a, move: '+ ' + a, slip: n - 2 * a, put: function (g) { return g + ' − ' + a + ' = ' + (g - a); } }; },
    mul: function (n, a) { return { n: n, eq: a + 'n = ' + a * n, top: a * n, parts: rep('n', a), op: '÷', A: a * n, Bv: a, move: '÷ ' + a, slip: a * a * n, put: function (g) { return a + ' × ' + g + ' = ' + a * g; } }; },
    div: function (n, a) { return { n: n, eq: 'n ÷ ' + a + ' = ' + n / a, top: 'n', parts: rep(n / a, a), op: '×', A: n / a, Bv: a, move: '× ' + a, slip: n / a / a, put: function (g) { return g + ' ÷ ' + a + ' = ' + g / a; } }; }
  };
  var draw = function (k) { var a, n;
    if (k === 'add') { a = R(3, 19); n = R(4, 40); return EQ.add(n, a); }
    if (k === 'sub') { a = R(3, 19); n = a + R(4, 30); return EQ.sub(n, a); }
    if (k === 'mul') { a = R(2, 6); n = R(3, 12); return EQ.mul(n, a); }
    a = R(2, 5); n = a * R(2, 9); return EQ.div(n, a); };
  var any = function () { return draw(['add', 'sub', 'mul', 'div'][R(0, 3)]); };
  var solve = function (s, say) { return { kind: 'barq', top: s.top, parts: s.parts, op: s.op, a: s.A, b: s.Bv, n: s.n, say: say || 'Solve ' + s.eq + '.', show: B(s.eq), short: s.eq,
    whyOp: 'Undo it: ' + s.move + ' on both sides.', why: s.move + ' on both sides: n = <b>' + s.n + '</b>.' }; };
  /* ---- the two sides (scene mode, 2026-12-21, seat L-68): at the sale's donut table a closed box with an "n" sticker holds n donuts
     (as in expr7). On the left: the boxes, loose donuts, donuts taken out; on the right: as many donuts as the left holds in all.
     He undoes what was done to n on both sides at once, until one box stands alone: then the right side is n. ---- */
  var ASP = 619 / 1100, DONUT = '/pics/kabc-pic-donut.webp', BOX = '/pics/g4-bake-box-top.webp';
  var $ = function (s) { return document.querySelector(s); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var pic = function (src, x, y, w, ex2) { return '<img src="' + src + '" alt="" style="position:absolute;left:' + (x - w / 2) + '%;top:' + (y - w / 2 / ASP) + '%;width:' + w + '%;pointer-events:none' + (ex2 || '') + '">'; };
  /* o = { boxes, loose, out, right, groups, note } */
  var sides = function (o) { var h = '<div style="position:absolute;left:2%;top:3%;width:46%;height:80%;border-radius:16px;background:rgba(255,250,235,.96);pointer-events:none"></div>' +
      '<div style="position:absolute;left:52%;top:3%;width:46%;height:80%;border-radius:16px;background:rgba(255,250,235,.96);pointer-events:none"></div>' +
      '<div class="pv-eqs" style="left:50%;top:43%">=</div>', g = o.groups || 1, i, j;
    /* left: boxes (in g rows), then loose donuts, then the donuts taken out (faded) */
    var per = Math.ceil(o.boxes / g), gy = (g > 1 ? 72 : 50) / g, bw = Math.min(11, 40 / Math.max(per, 1), gy * ASP * .9), bh = bw / ASP;
    for (i = 0; i < o.boxes; i++) { var r = Math.floor(i / per), x = 6 + bw * (i % per + .5), y = 8 + gy * (r + .5);
      h += pic(BOX, x, y, bw, ';filter:drop-shadow(0 4px 5px rgba(60,30,0,.55)) saturate(1.6)') + '<div class="pv-nbox" style="left:' + x + '%;top:' + (y + bh * .15) + '%">n</div>'; }
    for (i = 1; i < g; i++) h += '<div style="position:absolute;left:3%;width:94%;top:' + (8 + gy * i) + '%;border-top:3px dashed #b5541c;pointer-events:none"></div>';
    for (i = 0; i < o.loose; i++) h += pic(DONUT, 6 + (i % 7) * 5.6 + 2.8, 62 + Math.floor(i / 7) * 10, 5);
    for (i = 0; i < (o.out || 0); i++) h += pic(DONUT, 6 + (i % 7) * 5.6 + 2.8, 62 + Math.floor(i / 7) * 10, 5, ';opacity:.25;filter:grayscale(1)');
    if (o.out) h += '<div class="pv-vlab" style="left:25%;top:78%">' + o.out + ' taken out of the box</div>';
    /* right: the donuts, in g equal rows when shared */
    var cols = g > 1 ? Math.ceil(o.right / g) : Math.min(7, Math.ceil(Math.sqrt(o.right * 2))), rows = g > 1 ? g : Math.ceil(o.right / cols), dw = Math.min(5.6, 42 / cols, (g > 1 ? gy : 72 / rows) * ASP * .95);
    for (i = 0; i < o.right; i++) { j = Math.floor(i / cols);
      h += pic(DONUT, 54 + dw * (i % cols + .5), g > 1 ? 8 + gy * (j + .5) : 8 + (dw / ASP) * (j + .5), dw * .92); }
    h += '<div class="pv-vlab big" style="left:50%;top:91%">' + o.note + '</div>';
    var el = $('#pvspots'); if (el) el.innerHTML = h; };
  var leftTxt = function (b, lo, out) { var s = b > 1 ? b + 'n' : 'n'; if (lo) s += ' + ' + lo; if (out) s += ' − ' + out; return s; };
  /* the act. type 'add': n + a = N; 'sub': n − a = N; 'mul': a·n = N */
  var eqAct = function (type) { var a, n, N;
    if (type === 'add') { a = R(2, 6); n = R(2, 9); N = n + a; }
    else if (type === 'sub') { a = R(2, 5); n = a + R(2, 8); N = n - a; }
    else { a = R(2, 4); n = R(2, 5); N = a * n; }
    var eq = type === 'add' ? 'n + ' + a + ' = ' + N : type === 'sub' ? 'n − ' + a + ' = ' + N : a + 'n = ' + N;
    var move = type === 'add' ? 'Take ' + a + ' away from both sides' : type === 'sub' ? 'Put ' + a + ' back on both sides' : 'Share both sides into ' + a + ' equal rows, one box in each';
    var it = { kind: 'sides', act: true, drawn: 1, type: type, a: a, nv: n, N: N, ans: n, n: 'n = ' + n, say: 'Solve ' + eq + '. Get one box alone.', show: tell('Do the same to both sides.'), short: eq, pay: 'n = ' + n + '!',
      why: move + ': n = <b>' + n + '</b>. Check: ' + (type === 'add' ? n + ' + ' + a + ' = ' + N : type === 'sub' ? n + ' − ' + a + ' = ' + N : a + ' × ' + n + ' = ' + N) + '.' };
    /* rev10 (2026-12-21): every move is offered, so he chooses; n stays hidden until the box is alone, then he counts and types it */
    it.draw = function (sc, head, finish) { var lo = type === 'add' ? a : 0, out = type === 'sub' ? a : 0, right = N, g = 1, bxs = type === 'mul' ? a : 1, typed = '';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="ebt"><button class="trade" id="st">Take 1 from both</button><button class="trade" id="sp">Put 1 on both</button>' +
        '<button class="trade" id="sm">More rows</button><button class="trade" id="sb">Fewer rows</button><button class="trade" id="sk">The box is alone</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var alone = function () { return !lo && !out && g === bxs; };
      var show = function () { var L = leftTxt(bxs, lo, out);
        sides({ boxes: bxs, loose: lo, out: out, right: right, groups: g, note: alone() ? (g > 1 ? 'In each row: n = ?' : 'n = ?') : g > 1 ? g + ' rows: ' + L + ' = ' + right : L + ' = ' + right });
        $('#rl').textContent = typed ? 'n = ' + typed : alone() ? 'n = ?' : (g > 1 ? g + ' rows. ' : '') + L + ' = ' + right; };
      $('#st').onclick = function () { if (!right) { PV.info('The right side is empty.'); return; } if (lo) lo--; else out++; right--; STAGE.tone([[440 + right * 10, .05, .08, 'sine']]); show(); };
      $('#sp').onclick = function () { if (out) out--; else lo++; right++; STAGE.tone([[440 + right * 10, .05, .08, 'sine']]); show(); };
      $('#sm').onclick = function () { if (g < 6) { g++; show(); } };
      $('#sb').onclick = function () { if (g > 1) { g--; show(); } };
      $('#sk').onclick = function () {
        if (!alone()) { finish(false, 'not alone', $('#sk'), (lo || out ? 'Loose donuts are still with the box. ' : 'Make one row for each box. ') + it.why); return; }
        var keys = ''; for (var d = 1; d <= 10; d++) keys += '<button class="trade pv-key" data-ek="' + (d % 10) + '">' + (d % 10) + '</button>';
        STAGE.speak('The box is alone. How many is n?');
        $('#ebt').innerHTML = keys + '<button class="trade pv-key" id="ekb">⌫</button><button class="trade" id="ekk">Check</button>';
        document.querySelectorAll('[data-ek]').forEach(function (b) { b.onclick = function () { if (typed.length < 2) { typed += b.dataset.ek; show(); } }; });
        $('#ekb').onclick = function () { typed = typed.slice(0, -1); show(); };
        $('#ekk').onclick = function () { if (!typed) { PV.info('Count the donuts. Type n.'); return; } var v = +typed;
          finish(v === n, 'n = ' + v, $('#ekk'), v === n ? it.why : v + ' is not it. Count one row. ' + it.why); }; };
      show(); };
    it.auto = function (wrong) { var i;
      if (type === 'add') for (i = 0; i < (wrong ? a - 1 : a); i++) $('#st').click();
      else if (type === 'sub') for (i = 0; i < (wrong ? a - 1 : a); i++) $('#sp').click();
      else for (i = 1; i < (wrong ? a - 1 : a); i++) $('#sm').click();
      $('#sk').click(); if (wrong) return;
      String(n).split('').forEach(function (d) { $('[data-ek="' + d + '"]').click(); }); $('#ekk').click(); };
    return it; };
  var I = {
    eqAdd: function () { return eqAct('add'); }, eqSub: function () { return eqAct('sub'); }, eqMul: function () { return eqAct('mul'); },
    /* which move undoes it? the three choices use the same number, and each move is right in some draw */
    undo: function () { var s = any(), b = s.Bv, all = ['− ' + b, '+ ' + b, '÷ ' + b, '× ' + b], others = mix(all.filter(function (m) { return m !== s.move; })).slice(0, 2);
      return G4.shuf({ kind: 'pick', say: 'Which move gets n alone?', show: B(s.eq), opts: [s.move + ' on both sides'].concat(others.map(function (m) { return m + ' on both sides'; })), right: 0, n: s.move, short: 'undo ' + s.eq,
        why: s.eq + ': ' + (s.op === '−' ? 'n has ' + b + ' added. Take it away' : s.op === '+' ? 'n has ' + b + ' taken away. Add it back' : s.op === '÷' ? 'n is times ' + b + '. Divide by ' + b : 'n is divided by ' + b + '. Times ' + b) + ': <b>' + s.move + '</b>.' }); },
    /* solve on the bar, with bigger numbers (no donuts to count) */
    bar: function () { var s = any(); return { kind: 'pad', n: s.n, max: 3, say: 'Solve ' + s.eq + '.', show: B(s.eq), short: s.eq, why: s.move + ' on both sides: n = <b>' + s.n + '</b>. Check: ' + s.put(s.n) + '.' }; },
    /* below zero: solve with the minus key */
    neg: function () { var k = R(0, 1), a = R(3, 9), n, eq;
      if (k) { n = R(1, a - 1); eq = 'n − ' + a + ' = ' + sg(n - a); return { kind: 'pad', n: n, max: 2, neg: true, say: 'Solve. n can be below zero.', show: B(eq), short: eq, why: sg(n - a) + ' + ' + a + ' = <b>' + n + '</b>.' }; }
      n = -R(1, 9); eq = 'n + ' + a + ' = ' + sg(n + a); return { kind: 'pad', n: n, max: 2, neg: true, say: 'Solve. n can be below zero.', show: B(eq), short: eq, why: sg(n + a) + ' − ' + a + ' = <b>' + sg(n) + '</b>.' }; },
    /* put it back: which value makes it true? (the right one, the wrong-move one, and one more) */
    chk: function () { for (;;) { var s = any(), c = [s.n, s.slip, s.n + (R(0, 1) ? 1 : -1) * R(1, 3)];
      if (new Set(c).size < 3 || c.some(function (v) { return v < 0 || v % 1; })) continue;
      return G4.shuf({ kind: 'pick', say: 'Which n makes it true? Put each back.', show: B(s.eq), opts: c.map(function (v) { return 'n = ' + v; }), right: 0, n: 'n = ' + s.n, short: 'check ' + s.eq,
        why: 'Put ' + s.n + ' in: ' + s.put(s.n) + '. <b>True</b>. The others do not make it true.' }); } }
  };
  var LEVELS = [
    { name: 'Level 1: take away from both', n: 2, gen: function (k) { return [I.eqAdd, I.undo][k](); } },
    { name: 'Level 2: put back, share', n: 2, gen: function (k) { return [I.eqMul, I.eqSub][k](); } },
    { name: 'Level 3: bigger numbers, below zero', n: 2, gen: function (k) { return [I.bar, I.neg][k](); } }
  ];
  var checkSet = function () { return [I.eqAdd(), I.eqSub(), I.eqMul(), I.chk(), I.eqAdd(), I.eqMul()]; };
  var S = [], bx = { stars: 1 };
  /* "Watch me" at the donut table: each step { line, draw: function } */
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
  var reteach = function (sc, back) { again(sc, back, 'Another way: <em>guess, then put it back</em>.', [
      { draw: function () { sides({ boxes: 1, loose: 3, right: 10, note: 'n + 3 = 10' }); }, line: 'n + 3 = 10. Is n 13? Put 13 in.' },
      { draw: function () { sides({ boxes: 1, loose: 3, right: 10, note: '13 + 3 = 16. Not 10!' }); }, line: '13 + 3 is 16. Not 10. Too many.' },
      { draw: function () { sides({ boxes: 1, loose: 0, right: 7, note: 'n = 7' }); }, line: 'Take 3 from both sides: n = 7.' },
      { draw: function () { sides({ boxes: 1, loose: 3, right: 10, note: '7 + 3 = 10. True!' }); }, line: 'Put 7 back: 7 + 3 = 10. True!' }],
    I.eqAdd, 'Take the loose donuts off both sides.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Both sides hold the <em>same</em> number.') + '<p class="hline">How many donuts are in the box?</p>');
    sides({ boxes: 1, loose: 3, right: 11, note: 'n + 3 = 11' });
    PV.next('Let\'s find it');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 23, max: 2, say: 'Warm-up! What number is n?', show: B('n + 9 = 32'), short: 'n + 9 = 32', why: '32 − 9 = <b>23</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 22, max: 2, say: 'Warm-up! Put 5 in for n.', show: B('4n + 2, n = 5'), short: '4n + 2', why: '4 × 5 = 20. 20 + 2 = <b>22</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: take away', run: function (sc) {
    demo(sc, 'Do the same to <em>both sides</em>.', [
      { draw: function () { sides({ boxes: 1, loose: 4, right: 11, note: 'n + 4 = 11' }); }, line: 'A box and 4 donuts. The other side has 11.' },
      { draw: function () { sides({ boxes: 1, loose: 2, right: 9, note: 'n + 2 = 9' }); }, line: 'Take 2 from both sides. Still the same.' },
      { draw: function () { sides({ boxes: 1, loose: 0, right: 7, note: 'n = 7' }); }, line: 'Take 2 more from both. The box is alone: n = 7.' },
      { draw: function () { sides({ boxes: 1, loose: 4, right: 11, note: '7 + 4 = 11. True!' }); }, line: 'Check: 7 + 4 = 11.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Take 1 from both sides until the box is alone.', false]; PV.ask(sc, I.eqAdd(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: put back', run: function (sc) {
    demo(sc, 'Taken out? <em>Put them back</em> on both sides.', [
      { draw: function () { sides({ boxes: 1, loose: 0, out: 6, right: 10, note: 'n − 6 = 10' }); }, line: 'A box with 6 taken out. The other side has 10.' },
      { draw: function () { sides({ boxes: 1, loose: 0, out: 0, right: 16, note: 'n = 16' }); }, line: 'Put 6 back on both sides. n = 10 + 6 = 16.' },
      { draw: function () { sides({ boxes: 1, loose: 0, out: 6, right: 10, note: '16 − 6 = 10. True!' }); }, line: 'Check: 16 − 6 = 10. Not 4!' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['6 were taken out. Put them back.', true];
    PV.ask(sc, { kind: 'who', say: 'Solve n − 6 = 10. Who\'s right?', show: B('n − 6 = 10'),
      opts: [{ name: 'Avrumi', say: 'n = 4. 10 − 6 = 4.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'n = 10.', pic: PIC.binyamin }, { name: 'Dovid', say: 'n = 16. Put the 6 back.', pic: PIC.dovid }], right: 2,
      why: '10 + 6 = <b>16</b>. Check: 16 − 6 = 10. Avrumi took 6 away again: 4 − 6 is not 10.', pay: 'Dovid is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put 1 back on both sides until nothing is out.', false]; PV.ask(sc, I.eqSub(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: share', run: function (sc) {
    demo(sc, '3 boxes? Share into <em>3 equal rows</em>.', [
      { draw: function () { sides({ boxes: 3, loose: 0, right: 12, note: '3n = 12' }); }, line: '3 boxes. The other side has 12.' },
      { draw: function () { sides({ boxes: 3, loose: 0, right: 12, groups: 3, note: 'In each row: n = 4' }); }, line: 'Share both sides into 3 rows. One box in each row.' },
      { draw: function () { sides({ boxes: 3, loose: 0, right: 12, groups: 3, note: '12 ÷ 3 = 4. n = 4' }); }, line: 'Each row: one box and 4 donuts. n = 4.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Make as many rows as boxes.', false]; PV.ask(sc, I.eqMul(), 'learn', PV.go); } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Do the opposite: + and −, × and ÷.', true]; PV.ask(sc, I.undo(), 'learn', PV.go); } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same move on both sides. Then check.', true]; PV.ask(sc, I.bar(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Do the same to both sides. Then put it back.', pic: PIC.scene, alt: PIC.alt, title: 'Every box is found', home: 'Hide some coins in a cup. Tell your family the total. Let them find n.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.ALG.L07.06' }, shufPicks: true, id: 'g6-eq7', skill: 'I can solve a one-step equation.', builds: 'Writing and working out expressions', grower: { label: 'Boxes found', slots: 24 }, reteach: reteach, screens: S }); });
})();
