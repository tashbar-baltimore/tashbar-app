/* v2/app/g6-math/expr7.js: Level 6 Math, write and evaluate expressions; square roots (MATH.ALG.L07.04 on the map; 6.EE.A.2, 6.EE.A.1).
   I can write an expression and work it out. Builds on g5-math expr6 (write the steps as one expression) and g6-math exp7 (powers).
   Story (scene mode, 2026-12-21, seat L-68): the donut table at the Chanukah sefarim sale (lang-use7-rain-hall). A closed bakery box with an
   "n" sticker holds n donuts: the letter is a number nobody knows yet. He packs what the words say ("4 less than n": a box, 4 taken out;
   "3 times n, and 2 more": 3 boxes, 2 loose); when n is known he opens the boxes and types the total; he sets the rows of a square
   tray (square roots). Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Kinds: pack, open, square (acts), expr (work it out with the number put in), pick (words to an expression; like terms), who.
   Mistake met head-on: "4 less than n" written 4 − n (the picture cannot take a box from 4 donuts). Who's right turn: Binyamin. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big, X = PV.X, T = PV.xtxt, V = PV.xval;
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var RULE = 'The order: ( ) first. Then powers. Then × and ÷. Then + and −.';
  var ex = function (t, say, why) { return { kind: 'expr', t: t, n: V(t), say: say || 'Work it out.', short: T(t), why: why || T(t) + ' = <b>' + PV.fmt(V(t)) + '</b>.', whyFirst: RULE }; };
  var L = ['n', 'k', 'm', 'p'];
  /* ---- the sale hall's donut table (scene mode, 2026-12-21, seat L-68): a closed bakery box with a sticker "n" holds n donuts, nobody
     knows how many yet: the letter. He packs what the words say (boxes, loose donuts, donuts taken out); he opens the boxes when n is
     known and finds the total; he finds the side of a square tray from how many donuts it holds. ---- */
  var ASP = 619 / 1100, DONUT = '/pics/kabc-pic-donut.webp', BOX = '/pics/g4-bake-box-top.webp';
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var panel = '<div style="position:absolute;left:2%;top:3%;width:96%;height:94%;border-radius:18px;background:rgba(255,250,235,.95);pointer-events:none"></div>';
  var put = function (h) { var el = $('#pvspots'); if (el) el.innerHTML = panel + h; };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var pic = function (src, x, y, w, ex2) { return '<img src="' + src + '" alt="" style="position:absolute;left:' + (x - w / 2) + '%;top:' + (y - w / 2 / ASP) + '%;width:' + w + '%;pointer-events:none' + (ex2 || '') + '">'; };
  /* o = { boxes, loose, out (taken out of the first box), n (open: donuts in each box), v (the letter), note } */
  var table = function (o) { var h = '', bw = Math.min(15, 84 / Math.max(o.boxes, 1)), bh = bw / ASP, i, j;
    for (i = 0; i < o.boxes; i++) { var x = 8 + bw * (i + .5), y = 6 + bh / 2;
      h += pic(BOX, x, y, bw, o.n == null ? ';filter:drop-shadow(0 4px 5px rgba(60,30,0,.55)) saturate(1.6)' : '');
      if (o.n == null) h += '<div class="pv-nbox" style="left:' + x + '%;top:' + (y + bh * .15) + '%">' + (o.v || 'n') + '</div>';
      else { var cols = Math.min(3, o.n), rr = Math.ceil(o.n / cols), cw = bw * .55 / cols, ch = bh * .45 / rr;
        for (j = 0; j < o.n; j++) h += pic(DONUT, x - bw * .275 + cw * (j % cols + .5), 6 + bh * .43 + ch * (Math.floor(j / cols) + .5), Math.min(cw, ch * ASP) * 1.05, i === 0 && j >= o.n - (o.out || 0) ? ';opacity:.25' : ''); } }
    for (i = 0; i < o.loose; i++) h += pic(DONUT, 10 + (i % 9) * 9, 60 + Math.floor(i / 9) * 13, 8);
    if (o.out) h += '<div class="pv-vlab big" style="left:' + (8 + bw / 2) + '%;top:' + (8 + bh + 4) + '%">' + o.out + ' taken out</div>';
    if (o.note) h += '<div class="pv-vlab big" style="left:50%;top:88%">' + o.note + '</div>';
    put(h); };
  var txt = function (bx, lo, out, v) { var s = bx ? (bx > 1 ? bx + v : v) : ''; if (lo) s += (s ? ' + ' : '') + lo; if (out) s += (s ? ' − ' : '−') + out; return s || '0'; };
  /* the act: pack what the words say. form 0: "c more than v"; 1: "c less than v"; 2: "a times v"; 3: "a times v, and c more" */
  var packAct = function (form) { form = form != null ? form : R(0, 3); var v = L[R(0, 3)], a = R(2, 5), c = R(1, 6), want, words;
    if (form === 0) { want = [1, c, 0]; words = c + ' more than ' + v; }
    else if (form === 1) { c = R(1, 4); want = [1, 0, c]; words = c + ' less than ' + v; }
    else if (form === 2) { want = [a, 0, 0]; words = a + ' times ' + v; }
    else { want = [a, c, 0]; words = a + ' times ' + v + ', and ' + c + ' more'; }
    var e = txt(want[0], want[1], want[2], v);
    var it = { kind: 'pack', act: true, drawn: 1, form: form, v: v, want: want, ans: want.join(','), n: e, say: 'Pack it: "' + words + '"', show: tell('Each box holds ' + v + ' donuts. Nobody knows ' + v + ' yet.'),
      short: words, pay: e + '!', why: '"' + words + '": ' + (form === 1 ? 'start with the box, then take ' + c + ' out. ' : form === 0 ? 'the box, and ' + c + ' more. ' : form === 2 ? a + ' boxes. ' : a + ' boxes, then ' + c + ' loose. ') + 'It is <b>' + e + '</b>.' };
    it.draw = function (sc, head, finish) { var b = 0, lo = 0, out = 0, hist = [];
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="kb">+ box</button><button class="trade" id="k1">+ 1 donut</button><button class="trade" id="ko">Take 1 out</button><button class="trade" id="ku">Back</button><button class="trade" id="kk">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { table({ boxes: b, loose: lo, out: out, v: v }); $('#rl').textContent = 'You packed: ' + txt(b, lo, out, v); };
      $('#kb').onclick = function () { if (b < 6) { b++; hist.push('b'); STAGE.tone([[440, .05, .08, 'sine']]); show(); } };
      $('#k1').onclick = function () { if (lo < 12) { lo++; hist.push('l'); STAGE.tone([[560, .05, .08, 'sine']]); show(); } };
      $('#ko').onclick = function () { if (!b) { PV.info('Put a box first.'); return; } if (out < 6) { out++; hist.push('o'); STAGE.tone([[330, .05, .08, 'sine']]); show(); } };
      $('#ku').onclick = function () { var x = hist.pop(); if (x === 'b') b--; else if (x === 'l') lo--; else if (x === 'o') out--; show(); };
      $('#kk').onclick = function () { var ok = b === want[0] && lo === want[1] && out === want[2];
        finish(ok, txt(b, lo, out, v), $('#kk'), ok ? it.why : 'You packed ' + txt(b, lo, out, v) + '. ' + it.why); };
      show(); };
    it.auto = function (wrong) { var w = want.slice(); if (wrong) { if (form === 1) w = [1, w[2], 0]; else if (form === 0) w = [w[1], 1, 0]; else w = [w[0] + 1, w[1], 0]; }
      var i; for (i = 0; i < w[0]; i++) $('#kb').click(); for (i = 0; i < w[1]; i++) $('#k1').click(); for (i = 0; i < w[2]; i++) $('#ko').click(); $('#kk').click(); };
    return it; };
  /* the act: open the boxes when n is known, then type the total on a small keypad */
  var openAct = function () { var k = R(0, 2), a = R(2, 5), c = R(1, 5), n = R(2, 6), e, val, o;
    if (k === 0) { e = a + 'n + ' + c; val = a * n + c; o = { boxes: a, loose: c, out: 0 }; }
    else if (k === 1) { c = R(1, n - 1); e = 'n − ' + c; val = n - c; o = { boxes: 1, loose: 0, out: c }; a = 1; }
    else { e = a + 'n'; val = a * n; o = { boxes: a, loose: 0, out: 0 }; c = 0; }
    var it = { kind: 'open', act: true, drawn: 1, k: k, a: a, c: c, nv: n, ans: val, n: String(val), say: 'n = ' + n + '. How many is ' + e + '?', show: tell('Open the boxes. Then type how many.'), short: e + ', n = ' + n, pay: val + ' donuts!',
      why: 'Each box has ' + n + '. ' + (k === 0 ? a + ' × ' + n + ' + ' + c : k === 1 ? n + ' − ' + c : a + ' × ' + n) + ' = <b>' + val + '</b>.' };
    it.draw = function (sc, head, finish) { var typed = '', open = false;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="obt"><button class="trade" id="oo">Open the boxes</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { table(Object.assign({ v: 'n', n: open ? n : null }, o)); $('#rl').innerHTML = e + ' = <b id="oty">' + (typed || '?') + '</b>'; };
      $('#oo').onclick = function () { open = true; STAGE.tone([[520, .05, .1, 'sine']]); show();
        var keys = ''; for (var d = 1; d <= 10; d++) keys += '<button class="trade pv-key" data-ok="' + (d % 10) + '">' + (d % 10) + '</button>';
        $('#obt').innerHTML = keys + '<button class="trade pv-key" id="okb">⌫</button><button class="trade" id="okk">Check</button>';
        $$('[data-ok]').forEach(function (b) { b.onclick = function () { if (typed.length < 3) { typed += b.dataset.ok; show(); } }; });
        $('#okb').onclick = function () { typed = typed.slice(0, -1); show(); };
        $('#okk').onclick = function () { if (!typed) { PV.info('Type how many first.'); return; } finish(+typed === val, typed, $('#okk'), +typed === val ? it.why : typed + ' is not it. ' + it.why); }; };
      show(); };
    it.auto = function (wrong) { $('#oo').click(); String(val + (wrong ? 1 : 0)).split('').forEach(function (d) { $('[data-ok="' + d + '"]').click(); }); $('#okk').click(); };
    return it; };
  /* the act: a square tray holds so many donuts; set how many in a row */
  var squareAct = function () { var s = R(2, 9), N = s * s;
    var it = { kind: 'square', act: true, drawn: 1, N: N, ans: s, n: String(s), say: 'A square tray holds ' + N + ' donuts. How many in a row?', show: tell('Set the rows. Same number across and down.'),
      short: '√' + N, pay: '√' + N + ' = ' + s + '!', why: s + ' × ' + s + ' = ' + N + '. So √' + N + ' = <b>' + s + '</b>.' };
    it.draw = function (sc, head, finish) { var r = 1;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="qm">−</button><button class="trade" id="qp">+</button><button class="trade" id="qk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { var cw = Math.min(70 / r, 72 * ASP / r), x0 = 50 - cw * r / 2, y0 = 44 - cw / ASP * r / 2, h = '<div style="position:absolute;left:' + (x0 - 1) + '%;top:' + (y0 - 2) + '%;width:' + (cw * r + 2) + '%;height:' + (cw / ASP * r + 4) + '%;border:4px solid #7a4a12;border-radius:10px;background:#f6d79a;pointer-events:none"></div>';
        for (var i = 0; i < r; i++) for (var j = 0; j < r; j++) h += pic(DONUT, x0 + cw * (i + .5), y0 + cw / ASP * (j + .5), cw * .9);
        h += '<div class="pv-vlab big" style="left:50%;top:90%">' + r + ' × ' + r + ' = ' + r * r + ' donuts</div>'; put(h); $('#rl').textContent = r + ' in a row'; };
      $('#qp').onclick = function () { if (r < 10) { r++; show(); } }; $('#qm').onclick = function () { if (r > 1) { r--; show(); } };
      $('#qk').onclick = function () { finish(r === s, String(r), $('#qk'), r === s ? it.why : r + ' × ' + r + ' = ' + r * r + ', not ' + N + '. ' + it.why); };
      show(); };
    it.auto = function (wrong) { for (var i = 1; i < s + (wrong ? 1 : 0); i++) $('#qp').click(); $('#qk').click(); };
    return it; };
  var I = {
    pack: function () { return packAct(); },
    open: function () { return openAct(); },
    square: function () { return squareAct(); },
    /* words to an expression: each of +, −, ×, ÷ is the answer in some draw */
    words: function () { var k = R(0, 3), c = R(2, 9), v = L[R(0, 3)], say, right, opts;
      if (k === 0) { say = c + ' more than ' + v; right = v + ' + ' + c; opts = [right, c + v, c + ' − ' + v]; }
      else if (k === 1) { say = c + ' less than ' + v; right = v + ' − ' + c; opts = [right, c + ' − ' + v, v + ' + ' + c]; }
      else if (k === 2) { say = c + ' times ' + v; right = c + v; opts = [right, v + ' + ' + c, v + ' ÷ ' + c]; }
      else { say = v + ' split into ' + c + ' equal parts'; right = v + ' ÷ ' + c; opts = [right, c + ' ÷ ' + v, v + ' − ' + c]; }
      return G4.shuf({ kind: 'pick', say: 'Which expression is it?', show: B('"' + say + '"'), opts: opts, right: 0, n: right, short: say,
        why: '"' + say + '" is <b>' + right + '</b>.' + (k === 1 ? ' Start with ' + v + ', then take ' + c + '.' : k === 2 ? ' ' + c + v + ' means ' + c + ' × ' + v + '.' : '') }); },
    /* evaluate: put the number in for the letter, then work it out */
    ev: function () { var k = R(0, 2), a = R(2, 9), b = R(1, 9), v = R(2, 9), t, txt;
      if (k === 0) { t = X('+', X('×', a, v), b); txt = a + 'n + ' + b; }
      else if (k === 1) { b = R(1, a * v - 1); t = X('−', X('×', a, v), b); txt = a + 'n − ' + b; }
      else { a = R(2, 5); t = X('×', a, X('+', v, b, 1)); txt = a + '(n + ' + b + ')'; }
      var it = ex(t, 'Put ' + v + ' in for n. Work it out.', 'n = ' + v + ': ' + T(t) + ' = <b>' + V(t) + '</b>.'); it.show = B(txt + ' when n = ' + v); it.short = txt + ', n = ' + v; return it; },
    /* square roots: the side of a square */
    root: function () { var s = R(2, 12), k = R(0, 1);
      return { kind: 'pad', n: s, max: 2, say: k ? 'A square has area ' + s * s + '. How long is a side?' : 'What is the square root?', show: B((k ? 'side × side = ' + s * s : '√' + s * s) + ' = ' + Q), short: '√' + s * s,
        why: s + ' × ' + s + ' = ' + s * s + '. So √' + s * s + ' = <b>' + s + '</b>.' }; },
    /* like terms: add or take away the numbers in front */
    like: function () { for (;;) { var k = R(0, 1), v = L[R(0, 3)], a = k ? R(5, 9) : R(2, 9), b = k ? R(2, a - 2) : R(2, 9), n = k ? a - b : a + b,
        d = k ? [a + b, a * b] : [a * b, Math.abs(a - b)];
      if (d[0] === n || d[1] === n || d[0] === d[1] || d[1] < 2) continue;   /* three different numbers, never 1n or 0n */
      return G4.shuf({ kind: 'pick', say: 'Put them together.', show: B(a + v + (k ? ' − ' : ' + ') + b + v), opts: [n + v, d[0] + v, d[1] + v], right: 0, n: n + v, short: a + v + (k ? ' − ' : ' + ') + b + v,
        why: a + ' ' + v + 's ' + (k ? 'take away ' : 'and ') + b + ' ' + v + 's: <b>' + n + v + '</b>.' }); } }
  };
  var LEVELS = [
    { name: 'Level 1: words to letters', n: 2, gen: function (k) { return [function () { return packAct(); }, function () { return packAct(1); }][k](); } },
    { name: 'Level 2: put the number in', n: 2, gen: function (k) { return [I.open, I.ev][k](); } },
    { name: 'Level 3: roots and like terms', n: 2, gen: function (k) { return [I.square, I.like][k](); } }
  ];
  var checkSet = function () { return [I.pack(), I.open(), I.square(), packAct(1), I.open(), I.like()]; };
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
  var reteach = function (sc, back) { again(sc, back, 'Another way: <em>more</em> or <em>less</em> than the box.', [
      { draw: function () { table({ boxes: 1, loose: 0, out: 0, note: 'n' }); }, line: 'One box: n donuts.' },
      { draw: function () { table({ boxes: 1, loose: 2, out: 0, note: '2 more than n: n + 2' }); }, line: '2 more than n: the box and 2 more. n + 2.' },
      { draw: function () { table({ boxes: 1, loose: 0, out: 2, n: 5, note: '2 less than n: n − 2' }); }, line: '2 less than n: the box, then take 2 out. n − 2.' },
      { draw: function () { table({ boxes: 1, loose: 0, out: 2, n: 5, note: 'n − 2, not 2 − n' }); }, line: 'The box comes first. n − 2, not 2 − n.' }],
    I.pack, 'Start with the box. Then add or take out.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('A <em>letter</em> stands for a number.') + '<p class="hline">At the sefarim sale, each closed box holds n donuts.</p>');
    table({ boxes: 3, loose: 2, out: 0, note: '3n + 2' });
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = ex(X('+', 5, X('×', 3, 4)), 'Warm-up! × goes before +.'); it.why = '3 × 4 = 12. 5 + 12 = <b>17</b>.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 36, max: 2, say: 'Warm-up! What is 6 to the 2nd power?', show: B('6<sup>2</sup> = ?'), short: '6²', why: '6 × 6 = <b>36</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: a letter', run: function (sc) {
    demo(sc, 'A closed box: <em>n</em> donuts.', [
      { draw: function () { table({ boxes: 1, loose: 0, out: 0, note: 'n' }); }, line: 'Each box holds n donuts. Nobody knows n yet.' },
      { draw: function () { table({ boxes: 3, loose: 0, out: 0, note: '3n' }); }, line: '3 boxes: 3 × n. We write 3n.' },
      { draw: function () { table({ boxes: 3, loose: 2, out: 0, note: '3n + 2' }); }, line: '3 boxes and 2 more: 3n + 2.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A box for each n. Loose donuts for the plain number.', false]; PV.ask(sc, I.pack(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Less than n: start with the box.', true];
    PV.ask(sc, { kind: 'who', say: 'Write "4 less than n". Who\'s right?', show: B('"4 less than n"'),
      opts: [{ name: 'Avrumi', say: '4 − n. The 4 comes first.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'n − 4. Start with the box. Take 4 out.', pic: PIC.binyamin }, { name: 'Dovid', say: 'n + 4.', pic: PIC.dovid }], right: 1,
      why: 'Start with n, then take 4 away: <b>n − 4</b>. Avrumi took n from 4. Dovid added.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Less than: put the box, then take some out.', false]; PV.ask(sc, packAct(1), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: put the number in', run: function (sc) {
    demo(sc, 'When we know n, <em>open</em> the boxes.', [
      { draw: function () { table({ boxes: 3, loose: 2, out: 0, note: '3n + 2' }); }, line: '3n + 2. Now we know: n = 5.' },
      { draw: function () { table({ boxes: 3, loose: 2, out: 0, n: 5, note: '3 × 5 + 2' }); }, line: 'Open the boxes: 5 in each. 3 × 5 + 2.' },
      { draw: function () { table({ boxes: 3, loose: 2, out: 0, n: 5, note: '15 + 2 = 17' }); }, line: '15 + 2 = 17 donuts.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count each box: n donuts. Then the loose ones.', false]; PV.ask(sc, I.open(), 'learn', PV.go); } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put the number in for n. Then × before +.', true]; PV.ask(sc, I.ev(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: square roots', run: function (sc) {
    var sq = function (r, note) { var cw = Math.min(70 / r, 72 * ASP / r), x0 = 50 - cw * r / 2, y0 = 44 - cw / ASP * r / 2, h = '<div style="position:absolute;left:' + (x0 - 1) + '%;top:' + (y0 - 2) + '%;width:' + (cw * r + 2) + '%;height:' + (cw / ASP * r + 4) + '%;border:4px solid #7a4a12;border-radius:10px;background:#f6d79a;pointer-events:none"></div>';
      for (var i = 0; i < r; i++) for (var j = 0; j < r; j++) h += pic(DONUT, x0 + cw * (i + .5), y0 + cw / ASP * (j + .5), cw * .9);
      put(h + '<div class="pv-vlab big" style="left:50%;top:90%">' + note + '</div>'); };
    demo(sc, 'A square: the same number <em>across and down</em>.', [
      { draw: function () { sq(6, '36 donuts'); }, line: 'A square tray holds 36 donuts.' },
      { draw: function () { sq(6, '6 × 6 = 36'); }, line: '6 across, 6 down: 6 × 6 = 36.' },
      { draw: function () { sq(6, '√36 = 6'); }, line: 'The square root of 36 is 6. We write √36 = 6.' }]);
  } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which number times itself makes it?', false]; PV.ask(sc, I.square(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'A letter stands for a number.', pic: PIC.scene, alt: PIC.alt, title: 'The donut orders are packed', home: 'Make a price rule for a lemonade stand. Work out 3 orders.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.ALG.L07.04' }, shufPicks: true, id: 'g6-expr7', skill: 'I can write an expression and work it out.', builds: 'Writing steps as one expression, and powers', grower: { label: 'Orders packed', slots: 24 }, reteach: reteach, screens: S }); });
})();
