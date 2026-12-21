/* v2/app/g7-math/eq8.js: Level 7 Math, two-step equations; write equations (MATH.ALG.L08.04 on the map; 7.EE.B.4a, Pre-Algebra ch. 4).
   I can solve a two-step equation. Builds on g6-math eq7 (one-step equations on the two sides of the donut table).
   Story (scene mode, 2026-12-21, seat L-68): back at the donut table of the sefarim sale (lang-use7-rain-hall): a closed box with an "n"
   sticker holds n donuts. Two steps were done to n (an + b, an − b): he chooses the moves, take 1 from both or put 1 back on both, and
   share both sides into rows, until one box stands alone in each row; sharing while loose ones are left does not work: the last step is
   undone first. Brackets and trip stories stay picks and keypad. Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Kinds: sides2 (act), pick (which move undoes the last step, then the keypad; which equation tells the story), pad, who.
   Mistake met head-on: 2n − 6 = 10, so 2n = 4 (took 6 away instead of putting it back).
   Two-right test: the ask is "which move undoes the LAST step?"; each equation form makes a different move right. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var p = function (v) { return v < 0 ? '(' + sg(v) + ')' : String(v); };
  /* the five shapes. last = the step done to n last; m1 = the move that undoes it; mid = the equation after m1; m2 = the second move;
     other = the move that undoes the FIRST step (a wrong first choice); flip = m1 with the wrong sign; slip = n after m1 done the wrong way */
  var EQ = {
    A: function (a, n, b) { var c = a * n + b; return { n: n, eq: a + 'n + ' + b + ' = ' + sg(c), m1: '− ' + b, mid: a + 'n = ' + sg(c - b), m2: '÷ ' + a, other: '÷ ' + a, flip: '+ ' + b, slip: (c + b) / a,
      put: function (g) { return a + ' × ' + p(g) + ' + ' + b + ' = ' + sg(a * g + b); } }; },
    B: function (a, n, b) { var c = a * n - b; return { n: n, eq: a + 'n − ' + b + ' = ' + sg(c), m1: '+ ' + b, mid: a + 'n = ' + sg(c + b), m2: '÷ ' + a, other: '÷ ' + a, flip: '− ' + b, slip: (c - b) / a,
      put: function (g) { return a + ' × ' + p(g) + ' − ' + b + ' = ' + sg(a * g - b); } }; },
    C: function (a, n, b) { var q = n / a, c = q + b; return { n: n, eq: 'n ÷ ' + a + ' + ' + b + ' = ' + sg(c), m1: '− ' + b, mid: 'n ÷ ' + a + ' = ' + sg(q), m2: '× ' + a, other: '× ' + a, flip: '+ ' + b, slip: (c + b) * a,
      put: function (g) { return p(g) + ' ÷ ' + a + ' + ' + b + ' = ' + sg(g / a + b); } }; },
    D: function (a, n, b) { var c = a * (n + b); return { n: n, eq: a + '(n + ' + b + ') = ' + sg(c), m1: '÷ ' + a, mid: 'n + ' + b + ' = ' + sg(c / a), m2: '− ' + b, other: '− ' + b, flip: '× ' + a, slip: c * a - b,
      put: function (g) { return a + ' × (' + sg(g) + ' + ' + b + ') = ' + sg(a * (g + b)); } }; },
    E: function (a, n, b) { var c = (n - b) / a; return { n: n, eq: '(n − ' + b + ') ÷ ' + a + ' = ' + sg(c), m1: '× ' + a, mid: 'n − ' + b + ' = ' + sg(c * a), m2: '+ ' + b, other: '+ ' + b, flip: '÷ ' + a, slip: c / a + b,
      put: function (g) { return '(' + sg(g) + ' − ' + b + ') ÷ ' + a + ' = ' + sg((g - b) / a); } }; }
  };
  /* draw a shape with whole numbers; neg: n below zero */
  var draw = function (k, neg) { var a = R(2, 9), b = R(1, 15), q, n;
    if (neg) { if (k === 'C') return EQ.C(a, -a * R(1, 6), b);
      if (k === 'E') { for (;;) { a = R(2, 6); b = R(1, 9); n = a * -R(1, 5) + b; if (n < 0) return EQ.E(a, n, b); } }
      return EQ[k](a, -R(1, 9), b); }
    if (k === 'A') return EQ.A(a, R(2, 12), b);
    if (k === 'B') { n = R(2, 12); while (a * n - b < 1) b = R(1, a * n - 1); return EQ.B(a, n, b); }
    if (k === 'C') { a = R(2, 6); q = R(2, 9); return EQ.C(a, a * q, b); }
    if (k === 'D') { a = R(2, 6); b = R(1, 9); return EQ.D(a, R(1, 9), b); }
    a = R(2, 6); b = R(1, 12); q = R(1, 9); return EQ.E(a, a * q + b, b); };
  var pickOf = function (ks) { return ks[R(0, ks.length - 1)]; };
  var whyLast = function (s) { return 'Undo the last step first: <b>' + s.m1 + '</b> on both sides. Then ' + s.m2 + '.'; };
  var solvePad = function (s, say) { return { kind: 'pad', n: s.n, max: 3, neg: true, say: say || 'Solve. What is n?', show: B(s.eq), short: s.eq,
    why: s.m1 + ' on both sides: ' + s.mid + '. ' + s.m2 + ': n = <b>' + sg(s.n) + '</b>.' }; };
  var I = {
    /* which move undoes the last step? then finish on the keypad */
    last: function (ks) { var s = draw(pickOf(ks || ['A', 'B', 'C', 'D', 'E']));
      var it = G4.shuf({ kind: 'pick', say: 'Which move undoes the last step?', show: B(s.eq), opts: [s.m1 + ' on both sides', s.other + ' on both sides', s.flip + ' on both sides'], right: 0, n: s.m1, short: 'last step ' + s.eq, why: whyLast(s) });
      it.then = solvePad(s, 'Now finish. What is n?'); return it; },
    solve: function (ks) { return solvePad(draw(pickOf(ks || ['A', 'B', 'C', 'D', 'E']))); },
    neg: function () { return solvePad(draw(pickOf(['A', 'B', 'C', 'D', 'E']), true), 'Solve. n can be below zero.'); },
    /* which n makes it true? the right one, the wrong-way one and one near it */
    chk: function () { for (;;) { var s = draw(pickOf(['A', 'B', 'C', 'D', 'E'])), c = [s.n, s.slip, s.n + (s.slip < s.n || R(0, 1) ? -1 : 1) * R(1, 3)];   /* MISTAKES 3e: when the slip is smaller, the near one is too, so n is sometimes the biggest */
      if (new Set(c).size < 3 || c.some(function (v) { return v < 0 || v % 1 || v > 999; })) continue;
      return G4.shuf({ kind: 'pick', say: 'Which n makes it true? Put each back.', show: B(s.eq), opts: c.map(function (v) { return 'n = ' + v; }), right: 0, n: 'n = ' + s.n, short: 'check ' + s.eq,
        why: 'Put ' + s.n + ' in: ' + s.put(s.n) + '. <b>True</b>. The others do not make it true.' }); } },
    /* which equation tells the story? four stories, each a different shape; the wrong ones are the shapes of the other stories */
    story: function () { var t = R(0, 3), a, b, n, c, txt, opts;
      for (;;) { a = R(2, 6); b = R(2, 9); if (a !== b) break; }
      if (t === 0) { n = R(2, 8); c = a * n + b; txt = 'The park costs $' + b + ' to get in. Each bottle of water costs $' + a + '. Dovid pays $' + c + '. n is the number of bottles.';
        opts = [a + 'n + ' + b + ' = ' + c, b + 'n + ' + a + ' = ' + c, a + '(n + ' + b + ') = ' + c]; }
      else if (t === 1) { n = R(3, 9); c = a * (n + b); txt = a + ' boys each buy a sandwich and a $' + b + ' drink. They pay $' + c + ' in all. A sandwich costs n.';
        opts = [a + '(n + ' + b + ') = ' + c, a + 'n + ' + b + ' = ' + c, b + '(n + ' + a + ') = ' + c]; }
      else if (t === 2) { n = R(b + 1, 12); c = a * n - b; txt = 'Binyamin buys ' + a + ' packs of rolls at n dollars each. A coupon takes $' + b + ' off the whole bill. He pays $' + c + '.';
        opts = [a + 'n − ' + b + ' = ' + c, a + 'n + ' + b + ' = ' + c, a + '(n − ' + b + ') = ' + c]; }
      else { n = a * R(10, 25); c = n / a + b; txt = 'The bus costs n dollars. ' + a + ' boys share it equally. Each one also pays $' + b + ' for lunch. Each boy pays $' + c + '.';
        opts = ['n ÷ ' + a + ' + ' + b + ' = ' + c, a + 'n + ' + b + ' = ' + c, 'n ÷ ' + b + ' + ' + a + ' = ' + c]; }
      return G4.shuf({ kind: 'pick', say: 'Which equation tells the story?', show: '<div class="tstory">' + txt + '</div>', opts: opts, right: 0, n: opts[0], short: 'story ' + opts[0],
        why: ['Water: ' + a + ' for each bottle, n bottles: ' + a + 'n. Plus $' + b + ' once', 'Each boy pays n + ' + b + '. ' + a + ' boys: ' + a + '(n + ' + b + ')', a + ' packs: ' + a + 'n. Then $' + b + ' off once', 'Each boy\'s share of the bus: n ÷ ' + a + '. Plus $' + b][t] + ': <b>' + opts[0] + '</b>.' }); }
  };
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
  /* the act (eq8, 2026-12-21, seat L-68): two steps were done to n. type 'A': an + b = N; 'B': an − b = N. He chooses the moves: take
     1 from both (or put 1 back on both) and share both sides into rows, until one box stands alone in each row. Sharing first while
     loose donuts are still there leaves rows that are not one box each: the last step is undone first. */
  var twoAct = function (type) { var a, n, b, N;
    for (;;) { a = R(2, 4); n = R(2, 6); b = R(1, 6); N = type === 'A' ? a * n + b : a * n - b; if (N >= 2 && N <= 28) break; }
    var eq = a + 'n ' + (type === 'A' ? '+ ' : '− ') + b + ' = ' + N;
    var it = { kind: 'sides2', act: true, drawn: 1, type: type, a: a, nv: n, b: b, N: N, ans: n, n: 'n = ' + n, say: 'Solve ' + eq + '. Get one box alone.', show: tell('Undo the last step first.'), short: eq, pay: 'n = ' + n + '!',
      why: (type === 'A' ? 'Take ' + b + ' from both: ' + a + 'n = ' + (N - b) : 'Put ' + b + ' back on both: ' + a + 'n = ' + (N + b)) + '. Share into ' + a + ' rows: n = <b>' + n + '</b>. Check: ' + a + ' × ' + n + (type === 'A' ? ' + ' : ' − ') + b + ' = ' + N + '.' };
    /* rev10 lesson (2026-12-21): both moves are offered, so he chooses; n stays hidden until each box is alone in its row, then he counts and types it */
    it.draw = function (sc, head, finish) { var lo = type === 'A' ? b : 0, out = type === 'B' ? b : 0, right = N, g = 1, typed = '';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="ebt"><button class="trade" id="st">Take 1 from both</button><button class="trade" id="sp">Put 1 on both</button>' +
        '<button class="trade" id="sm">More rows</button><button class="trade" id="sb">Fewer rows</button><button class="trade" id="sk">Each box is alone</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var alone = function () { return !lo && !out && g === a; };
      var show = function () { var L = leftTxt(a, lo, out);
        sides({ boxes: a, loose: lo, out: out, right: right, groups: g, note: alone() ? 'In each row: n = ?' : g > 1 ? g + ' rows: ' + L + ' = ' + right : L + ' = ' + right });
        $('#rl').textContent = typed ? 'n = ' + typed : alone() ? 'n = ?' : (g > 1 ? g + ' rows. ' : '') + L + ' = ' + right; };
      $('#st').onclick = function () { if (!right) { PV.info('The right side is empty.'); return; } if (lo) lo--; else out++; right--; STAGE.tone([[440 + right * 10, .05, .08, 'sine']]); show(); };
      $('#sp').onclick = function () { if (out) out--; else lo++; right++; STAGE.tone([[440 + right * 10, .05, .08, 'sine']]); show(); };
      $('#sm').onclick = function () { if (g < 6) { g++; show(); } };
      $('#sb').onclick = function () { if (g > 1) { g--; show(); } };
      $('#sk').onclick = function () {
        if (!alone()) { finish(false, 'not alone', $('#sk'), (lo || out ? 'Undo the ' + (type === 'A' ? '+ ' : '− ') + b + ' first. ' : 'Make one row for each box. ') + it.why); return; }
        var keys = ''; for (var d = 1; d <= 10; d++) keys += '<button class="trade pv-key" data-ek="' + (d % 10) + '">' + (d % 10) + '</button>';
        STAGE.speak('Each box is alone. How many is n?');
        $('#ebt').innerHTML = keys + '<button class="trade pv-key" id="ekb">⌫</button><button class="trade" id="ekk">Check</button>';
        document.querySelectorAll('[data-ek]').forEach(function (k) { k.onclick = function () { if (typed.length < 2) { typed += k.dataset.ek; show(); } }; });
        $('#ekb').onclick = function () { typed = typed.slice(0, -1); show(); };
        $('#ekk').onclick = function () { if (!typed) { PV.info('Count one row. Type n.'); return; } var v = +typed;
          finish(v === n, 'n = ' + v, $('#ekk'), v === n ? it.why : v + ' is not it. Count one row. ' + it.why); }; };
      show(); };
    it.auto = function (wrong) { var i; for (i = 0; i < (wrong ? b - 1 : b); i++) $(type === 'A' ? '#st' : '#sp').click(); for (i = 1; i < a; i++) $('#sm').click(); $('#sk').click(); if (wrong) return;
      String(n).split('').forEach(function (d) { $('[data-ek="' + d + '"]').click(); }); $('#ekk').click(); };
    return it; };
  var LEVELS = [
    { name: 'Level 1: two steps on the table', n: 2, gen: function (k) { return [function () { return twoAct('A'); }, function () { return twoAct('B'); }][k](); } },
    { name: 'Level 2: the last step first', n: 2, gen: function (k) { return [function () { return I.last(); }, function () { return twoAct(R(0, 1) ? 'A' : 'B'); }][k](); } },
    { name: 'Level 3: brackets and stories', n: 2, gen: function (k) { return [I.story, function () { return twoAct('B'); }][k](); } }
  ];
  var checkSet = function () { return [twoAct('A'), twoAct('B'), I.story(), twoAct(R(0, 1) ? 'A' : 'B'), I.solve(['D', 'E']), twoAct('A')]; };
  var S = [], bx = { stars: 1 };
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var SD = function (o) { return function () { sides(o); }; };
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: <em>cover up</em> the boxes.', [
      { draw: SD({ boxes: 2, loose: 3, right: 11, note: '2n + 3 = 11' }), line: '2n + 3 = 11. Cover the 2 boxes with your hand.' },
      { draw: SD({ boxes: 2, loose: 3, right: 11, note: '? + 3 = 11, so ? = 8' }), line: 'Something + 3 = 11. The boxes hold 8 in all.' },
      { draw: SD({ boxes: 2, loose: 0, right: 8, groups: 2, note: '2n = 8, so n = 4' }), line: '2 boxes hold 8. Each box holds 4. n = 4.' }],
    function () { return twoAct('A'); }, 'Take the loose ones off both sides first.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('<em>Two</em> steps were done to n.') + '<p class="hline">Back at the donut table: 3 boxes and 2 more.</p>');
    sides({ boxes: 3, loose: 2, right: 14, note: '3n + 2 = 14' }); PV.next('Let\'s find n');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 23, max: 2, say: 'Warm-up! What number is n?', show: B('n − 9 = 14'), short: 'n − 9 = 14', why: 'Undo − 9 with + 9: 14 + 9 = <b>23</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 22, max: 2, say: 'Warm-up! Put 6 in for n.', show: B('3n + 4, n = 6'), short: '3n + 4', why: '3 × 6 = 18. 18 + 4 = <b>22</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: the last step first', run: function (sc) {
    demo(sc, 'Undo the <em>last</em> step first.', [
      { draw: SD({ boxes: 3, loose: 2, right: 14, note: '3n + 2 = 14' }), line: 'First n was times 3. Last, 2 was added.' },
      { draw: SD({ boxes: 3, loose: 0, right: 12, note: '3n = 12' }), line: 'Undo the last step: take 2 from both sides. 3n = 12.' },
      { draw: SD({ boxes: 3, loose: 0, right: 12, groups: 3, note: 'In each row: n = 4' }), line: 'Then share both sides into 3 rows. n = 4.' },
      { draw: SD({ boxes: 3, loose: 2, right: 14, note: '3 × 4 + 2 = 14. True!' }), line: 'Check: 3 × 4 + 2 = 14.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Take the loose ones off both sides. Then make rows.', false]; PV.ask(sc, twoAct('A'), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Undo + 6 first. Then ÷ 4.', true];
    PV.ask(sc, { kind: 'who', say: 'Solve 4n + 6 = 30. Who\'s right?', show: B('4n + 6 = 30'),
      opts: [{ name: 'Avrumi', say: 'n = 9. I added the 6.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'n = 6. Undo + 6, then ÷ 4.', pic: PIC.binyamin }, { name: 'Dovid', say: 'n = 1.5. 30 ÷ 4, then − 6.', pic: PIC.dovid }], right: 1,
      why: '30 − 6 = 24. 24 ÷ 4 = <b>6</b>. Check: 4 × 6 + 6 = 30. Avrumi added the 6. Dovid divided only the 30.', pay: 'Binyamin undid + 6 first!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: put back', run: function (sc) {
    demo(sc, 'Taken out? <em>Put back</em> first.', [
      { draw: SD({ boxes: 2, loose: 0, out: 3, right: 7, note: '2n − 3 = 7' }), line: '2 boxes, with 3 taken out. The other side has 7.' },
      { draw: SD({ boxes: 2, loose: 0, out: 0, right: 10, note: '2n = 10' }), line: 'Put 3 back on both sides. 2n = 10. Not 4!' },
      { draw: SD({ boxes: 2, loose: 0, right: 10, groups: 2, note: 'In each row: n = 5' }), line: 'Share into 2 rows. n = 5.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put them back on both sides first. Then make rows.', false]; PV.ask(sc, twoAct('B'), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['What was done to n last?', true]; PV.ask(sc, I.last(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: brackets and stories', run: function (sc) {
    G4.worked(sc, 'Brackets <em>change</em> the order.', [B('3(n + 5) = 36'), B('n + 5 = 12'), B('n = 7'), '<div class="tstory">The park costs $5. Each bottle costs $3. Dovid pays $26.</div>' + B('3n + 5 = 26')],
      ['First 5 was added. Last, it was times 3.', 'Undo × 3 first: 36 ÷ 3 = 12.', 'Then undo + 5: 12 − 5. n is 7.', 'A story: n bottles at $3, and $5 once. 3n + 5 = 26.'], 'Undo the step done last, first.');
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['In brackets, the step outside was done last. Undo it first.', true]; PV.ask(sc, I.solve(['D', 'E']), 'learn', PV.go); } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Who pays what? Say it in words first.', true]; PV.ask(sc, I.story(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Undo the last step first. Then the first.', pic: PIC.scene, alt: PIC.alt, title: 'Every box is found', home: 'Think of a number. Times 3, add 4. Let your family find it.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.ALG.L08.04' }, shufPicks: true, id: 'g7-eq8', skill: 'I can solve a two-step equation.', builds: 'One-step equations: undo with the opposite', grower: { label: 'Boxes found', slots: 24 }, reteach: reteach, screens: S }); });
})();
