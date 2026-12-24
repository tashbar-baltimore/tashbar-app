/* v2/app/g5-math/mfr6.js: Level 5 Math, multiply fractions (program.json Level 5 "Multiply fractions"; 5.NF.B.4, 5).
   I can multiply fractions: tops times tops, bottoms times bottoms. Builds on g5-math/ufr6 (fractions with different bottoms) and g4-math/efr5 (equal fractions).
   RULES 18: the standard rule is the method; the pan shows why (a part of a part). A whole number is the whole over 1.
   UNIT WORLD (seat L-45-G5FRAC, 2026-12-21): the shul kitchen before the kiddush (g3-kiddush-kitchen-wide); ufr6 grape juice in jugs,
   mfr6 kugel pans and kiddush cups, dfr6 sharing the kugel. Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows: The River Run W6).
   THE ACTS. serve (a part of a part): a pan with a/b of the kugel left (columns). Abba serves c/d of what is left: he cuts across into
     d rows, taps c rows to serve, then counts the pieces of the WHOLE pan (b × d, the bottom) and the pieces served (a × c, the top).
   cups (a fraction of a number): N cups on a tray in b rows; he fills a/b of them (a rows), so a/b × N = (N ÷ b) × a.
   Mistake met head-on: "times always makes it bigger" (1/2 × 8 = 16) in the check's "Who's right?"; and the bottom counted only in the
   part left (1/2 of 3/4 = 3/4?) in the serve act, whose "How to do it" says the whole pan. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/g3-kiddush-kitchen-wide.webp', alt: 'A shul kitchen with a big empty wooden counter in front: a man fills an urn, and two boys bring a water pitcher and a bag of pretzels',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', eli: '/pics/core-f-cast-eli.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var F = function (a, b) { return a + '/' + b; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var top = function (b) { var a; do { a = R(1, b - 1); } while (gcd(a, b) !== 1); return a; };   /* a top in lowest terms */
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  /* never the same question twice in a row (MISTAKES M3f): a maker runs again until its question differs from the last one */
  var LAST = '', nodup = function (mk) { return function () { var it, k = 0; do { it = mk.apply(null, arguments); k++; } while (it.short === LAST && k < 20); LAST = it.short; return it; }; };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var BACK = '<div style="position:absolute;left:3%;top:14%;width:94%;height:84%;border-radius:18px;background:rgba(255,250,240,.6);pointer-events:none"></div>';
  var note = function (t) { return t ? '<div class="pv-vlab big" style="left:50%;top:9%">' + t + '</div>' : ''; };
  var KUGEL = '#e0a83a', SERVED = 'repeating-linear-gradient(45deg,#e0a83a 0 9px,#3f7fd0 9px 15px)';
  var PANPIC = '/pics/bake-kugel-pan.webp', ONPAN = 'transparent', SRVPAN = 'repeating-linear-gradient(45deg,rgba(63,127,208,.12) 0 9px,rgba(63,127,208,.85) 9px 15px)', EMPTY = 'rgba(217,220,226,.94)';   /* the real pan (library, as dfr6): the code adds only the cuts, the empty part and the served rows (ART-PLACE 2026-12-23); the strip keeps its drawn colours */
  /* ---- the pan: b columns (a with kugel), d rows (cut across), the first `srv` rows served; tap: rows can be tapped ---- */
  var pan = function (b, a, d, srv, msg, tap) { var el = $('#pvspots'); if (!el) return;
    var X = 18, Y = 20, W = 64, H = 62, h = BACK + '<div style="position:absolute;left:' + (X - 1.2) + '%;top:' + (Y - 2) + '%;width:' + (W + 2.4) + '%;height:' + (H + 4) + '%;border-radius:14px;background:url(' + PANPIC + ') center/100% 100%;box-shadow:0 6px 10px rgba(0,0,0,.35);pointer-events:none"></div>', i, j;
    for (i = 0; i < b; i++) for (j = 0; j < d; j++) { var k = i < a, s = k && j < srv;
      h += '<div style="position:absolute;left:' + (X + W * i / b) + '%;top:' + (Y + H * j / d) + '%;width:' + W / b + '%;height:' + H / d + '%;box-sizing:border-box;pointer-events:none;' +
        'border-left:' + (i ? '4px solid #4a3a20' : 'none') + ';border-top:' + (j ? '3px dashed #6b4a1a' : 'none') + ';background:' + (s ? SRVPAN : k ? ONPAN : EMPTY) + '"></div>'; }
    if (tap) for (j = 0; j < d; j++) h += '<div class="g5row" data-row="' + j + '" style="position:absolute;left:' + X + '%;top:' + (Y + H * j / d) + '%;width:' + W + '%;height:' + H / d + '%;cursor:pointer;z-index:3" role="button" aria-label="row ' + (j + 1) + '"></div>';
    h += '<div class="pv-vlab big" style="left:50%;top:91%">' + F(a, b) + ' of the pan has kugel</div>';
    el.innerHTML = h + note(msg); };
  /* ---- the cups tray: N cups in b rows, `full` of them filled; tap: cups can be tapped ---- */
  var cups = function (b, N, full, msg, tap) { var el = $('#pvspots'); if (!el) return;
    var k = N / b, X = 14, Y = 22, W = 72, H = 60, cw = W / k, ch = H / b, h = BACK + '<div style="position:absolute;left:' + (X - 2) + '%;top:' + (Y - 3) + '%;width:' + (W + 4) + '%;height:' + (H + 6) + '%;border-radius:14px;background:#b88a4a;box-shadow:0 6px 0 #7a5a2a;pointer-events:none"></div>', i;
    for (i = 0; i < N; i++) { var r = Math.floor(i / k), c = i % k, on = full[i];
      h += '<div class="' + (tap ? 'g5cup' : '') + '" data-cup="' + i + '" style="position:absolute;left:' + (X + cw * c + cw * .18) + '%;top:' + (Y + ch * r + ch * .1) + '%;width:' + cw * .64 + '%;height:' + ch * .8 + '%;box-sizing:border-box;border:3px solid #5a6270;border-top-width:5px;border-radius:4px 4px 14px 14px;background:' +
        (on ? 'linear-gradient(#fff 0 22%,#7b2d8e 22%)' : 'rgba(255,255,255,.9)') + ';' + (tap ? 'cursor:pointer;z-index:3' : 'pointer-events:none') + '" ' + (tap ? 'role="button" aria-label="cup"' : '') + '></div>'; }
    for (i = 1; i < b; i++) h += '<div style="position:absolute;left:' + X + '%;top:' + (Y + ch * i) + '%;width:' + W + '%;border-top:3px dashed #5a3a10;pointer-events:none"></div>';
    el.innerHTML = h + note(msg); };
  var keys = function (id) { var s = ''; for (var k = 1; k <= 10; k++) s += '<button class="trade pv-key" data-fk="' + (k % 10) + '">' + (k % 10) + '</button>';
    return s + '<button class="trade pv-key" id="fkb">⌫</button><button class="trade" id="' + id + '">Check</button>'; };
  /* w small pans, each with a of b columns of kugel (a whole number times a fraction; review l45-g5frac: draw w pans) */
  var smallPans = function (w, b, a, msg) { var el = $('#pvspots'); if (!el) return; var gap = 2, pw = Math.min(18, (86 - gap * (w - 1)) / w), x0 = 50 - (pw * w + gap * (w - 1)) / 2, Y = 30, H = 42, h = BACK, i, k;
    for (k = 0; k < w; k++) { var x = x0 + k * (pw + gap);
      h += '<div style="position:absolute;left:' + (x - .6) + '%;top:' + (Y - 2) + '%;width:' + (pw + 1.2) + '%;height:' + (H + 4) + '%;border-radius:10px;background:url(' + PANPIC + ') center/100% 100%;box-shadow:0 5px 10px rgba(0,0,0,.35);pointer-events:none"></div>';
      for (i = 0; i < b; i++) h += '<div style="position:absolute;left:' + (x + pw * i / b) + '%;top:' + Y + '%;width:' + pw / b + '%;height:' + H + '%;box-sizing:border-box;border-left:' + (i ? '3px solid #4a3a20' : 'none') + ';background:' + (i < a ? ONPAN : EMPTY) + ';pointer-events:none"></div>';
      h += '<div class="pv-vlab" style="left:' + (x + pw / 2) + '%;top:' + (Y + H + 8) + '%">' + F(a, b) + '</div>'; }
    el.innerHTML = h + note(msg); };
  /* THE SERVE ACT: c/d of the a/b that is left */
  var serve = function () { var b, a, d, c;
    do { b = R(2, 5); d = R(2, 4); } while (b * d > 20);
    a = top(b); c = top(d); if (a === 1 && c === 1 && R(0, 1)) a = b - 1;
    var T = a * c, Bt = b * d, q = F(c, d) + ' × ' + F(a, b);
    var it = { kind: 'serve', act: true, drawn: 1, n: F(T, Bt), short: q, pay: F(T, Bt) + ' of the pan!',
      say: 'Serve ' + F(c, d) + ' of the kugel left.', show: B(F(c, d) + ' of ' + F(a, b) + ' = ' + Q),
      why: 'Cut across in ' + d + ' rows. Serve ' + c + ' rows. The whole pan has ' + b + ' × ' + d + ' = ' + Bt + ' pieces. Served: ' + a + ' × ' + c + ' = ' + T + '. <b>' + F(T, Bt) + '</b>. Tops times tops, bottoms times bottoms.' };
    it.draw = function (sc, head, finish) { var d0 = 1, marked = {}, ph = 0, typed = '', bot = 0;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="pbt"><button class="trade" id="cu">− cut</button><button class="trade" id="cp">Cut across</button><button class="trade" id="sv">Serve</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var nm = function () { return Object.keys(marked).length; };
      var show = function () {
        if (!ph) { pan(b, a, d0, 0, d0 > 1 ? d0 + ' rows. Tap the rows to serve.' : 'Cut the kugel across', d0 > 1);
          Object.keys(marked).forEach(function (j) { var el = $('[data-row="' + j + '"]'); if (el) el.style.background = 'rgba(63,127,208,.55)'; });
          $$('.g5row').forEach(function (el) { el.onclick = function () { var j = el.dataset.row; if (marked[j]) delete marked[j]; else marked[j] = 1; STAGE.tone([[520 + nm() * 40, .05, .08, 'triangle']]); show(); }; });
          $('#rl').innerHTML = d0 > 1 ? d0 + ' rows. ' + nm() + ' to serve.' : 'Tap Cut across.'; return; }
        pan(b, a, d, c, ph === 1 ? 'How many pieces in the WHOLE pan?' : 'How many pieces are served?', false);
        $('#rl').innerHTML = ph === 1 ? 'Whole pan: ' + (typed || '?') + ' pieces' : F(typed || '?', bot); };
      $('#cp').onclick = function () { if (d0 < 8) { d0++; marked = {}; STAGE.tone([[300, .04, .06, 'square']]); show(); } };
      $('#cu').onclick = function () { if (d0 > 1) { d0--; marked = {}; show(); } };
      $('#sv').onclick = function () {
        if (d0 !== d || nm() !== c) { finish(false, d0 + ' rows, ' + nm() + ' served', $('#sv'), F(c, d) + ' means ' + d + ' equal rows, serve ' + c + '. ' + it.why); return; }
        ph = 1; STAGE.tone([[523, .08, .1, 'sine'], [784, .1, .12, 'sine']]); $('#pbt').innerHTML = keys('fkk'); show();
        var h1 = $('.st-cmd h1'); if (h1) h1.innerHTML = 'Count the pieces.';
        $$('[data-fk]').forEach(function (x) { x.onclick = function () { if (typed.length < 2) { typed += x.dataset.fk; show(); } }; });
        $('#fkb').onclick = function () { typed = typed.slice(0, -1); show(); };
        $('#fkk').onclick = function () { if (!typed) { PV.info('Count the pieces first. Type how many.'); return; } var v = +typed;
          if (ph === 1) { if (v !== Bt) { finish(false, F('?', v), $('#fkk'), 'Count every piece of the pan, empty ones too: ' + b + ' × ' + d + ' = ' + Bt + '. ' + it.why); return; }
            bot = v; typed = ''; ph = 2; STAGE.tone([[660, .06, .08, 'sine']]); show(); return; }
          finish(v === T, F(v, Bt), $('#fkk'), v === T ? it.why : F(v, Bt) + ' is not it. ' + it.why); }; };
      show(); };
    it.auto = function (wrong) { var i; for (i = 1; i < (wrong ? (d < 8 ? d + 1 : d - 1) : d); i++) $('#cp').click();
      for (i = 0; i < c; i++) $('[data-row="' + i + '"]').click(); $('#sv').click(); if (wrong) return;
      String(Bt).split('').forEach(function (x) { $('[data-fk="' + x + '"]').click(); }); $('#fkk').click();
      String(T).split('').forEach(function (x) { $('[data-fk="' + x + '"]').click(); }); $('#fkk').click(); };
    return it; };
  /* THE CUPS ACT: fill a/b of N cups */
  var fill = function (story) { var b = R(2, 4), k = R(2, 5), N = b * k, a = top(b), n = a * k;
    var it = { kind: 'cups', act: true, drawn: 1, n: String(n), short: F(a, b) + ' × ' + N, pay: n + ' cups!',
      say: story ? 'How many cups get grape juice?' : 'Fill ' + F(a, b) + ' of the ' + N + ' cups.', show: story ? tell('There are ' + N + ' cups for the kiddush. Abba says: fill ' + F(a, b) + ' of them with grape juice.') : B(F(a, b) + ' × ' + N + ' = ' + Q),
      why: N + ' cups in ' + b + ' equal rows: ' + N + ' ÷ ' + b + ' = ' + k + ' in a row. Fill ' + a + ' rows: ' + a + ' × ' + k + ' = <b>' + n + '</b>. ' + F(a, b) + ' × ' + N + ' = ' + F(a * N, b) + ' = ' + n + '.' };
    it.draw = function (sc, head, finish) { var full = {};
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="pbt"><button class="trade" id="fk">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var cnt = function () { return Object.keys(full).length; };
      var show = function () { cups(b, N, full, b + ' rows of ' + k, true); $('#rl').innerHTML = cnt() + ' filled';
        $$('.g5cup').forEach(function (el) { el.onclick = function () { var i = el.dataset.cup; if (full[i]) delete full[i]; else full[i] = 1; STAGE.tone([[440 + cnt() * 25, .04, .07, 'sine']]); show(); }; }); };
      $('#fk').onclick = function () { if (!cnt()) { PV.info('Tap the cups to fill them.'); return; } finish(cnt() === n, cnt() + ' cups', $('#fk'), cnt() === n ? it.why : cnt() + ' is not it. ' + it.why); };
      show(); };
    it.auto = function (wrong) { for (var i = 0; i < (wrong ? n + 1 : n); i++) $('[data-cup="' + i + '"]').click(); $('#fk').click(); };
    return it; };
  /* a whole number times a fraction: the whole over 1 */
  var whole = function () { var b = PV.pick([3, 4, 5, 6, 8]), a = top(b), w = R(2, 6);
    return { kind: 'pad', n: w * a, max: 2, say: w + ' boys each eat ' + F(a, b) + ' of a pan. How much?', show: B(w + ' × ' + F(a, b) + ' = ?/' + b), short: w + ' × ' + F(a, b),
      sceneHtml: function () { smallPans(w, b, a, w + ' boys, ' + F(a, b) + ' of a pan each'); return $('#pvspots').innerHTML; },
      why: w + ' = ' + w + '/1. Tops: ' + w + ' × ' + a + ' = ' + (w * a) + '. Bottoms: 1 × ' + b + ' = ' + b + '. <b>' + F(w * a, b) + '</b>.' }; };
  /* the check finds the usual mistake: times always makes it bigger */
  var who = function () { var b = PV.pick([2, 3, 4]), a = top(b), N = b * R(2, 4), n = N / b * a;
    return { kind: 'who', say: F(a, b) + ' × ' + N + ' = ? Who\'s right?', show: B(F(a, b) + ' × ' + N),
      opts: [{ name: 'Avi', say: (N * a) + ': ' + N + ' × ' + a + '. Times makes it bigger.', pic: PIC.avi }, { name: 'Chaim', say: n + ': ' + N + ' ÷ ' + b + ' = ' + (N / b) + ', then × ' + a + '.', pic: PIC.chaim }, { name: 'Eli', say: F(a, b * N) + ': I put the ' + N + ' on the bottom.', pic: PIC.eli }], right: 1, n: 'Chaim',
      short: F(a, b) + ' × ' + N + ' who', why: F(a, b) + ' of ' + N + ' is less than ' + N + '. ' + N + ' ÷ ' + b + ' = ' + (N / b) + '. × ' + a + ' = <b>' + n + '</b>. A part of something is smaller.', pay: 'Chaim is right!' }; };
  serve = nodup(serve);
  fill = nodup(fill);
  var LEVELS = [
    { name: 'Serve the kugel', n: 2, gen: function (k) { return [serve, function () { return fill(false); }][k](); } },
    { name: 'More pans', n: 2, gen: function (k) { return [serve, whole][k](); } },
    { name: 'Stories', n: 2, gen: function (k) { return [function () { return fill(true); }, serve][k](); } }
  ];
  var checkSet = function () { return [serve(), fill(false), who(), serve(), fill(true), whole()]; };
  var S = [], bx = { stars: 1 };
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  /* another way: one long strip of kugel, each piece cut in half */
  var strip = function (b, a, sub, srv, msg) { var el = $('#pvspots'); if (!el) return; var X = 10, W = 80, Y = 40, H = 22, n = b * sub, h = BACK, i;
    for (i = 0; i < n; i++) { var k = i < a * sub, s = k && (i % sub) < srv;
      h += '<div style="position:absolute;left:' + (X + W * i / n) + '%;top:' + Y + '%;width:' + W / n + '%;height:' + H + '%;box-sizing:border-box;border:2px solid #4a3a20;border-left-width:' + (i % sub ? 2 : 5) + 'px;background:' + (s ? SERVED : k ? KUGEL : '#d9dce2') + '"></div>'; }
    el.innerHTML = h + note(msg); };
  var reteach = function (sc, back) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    var steps = [
      { draw: function () { strip(4, 3, 1, 0, '3/4 of a long pan'); }, line: 'A long pan. 3/4 has kugel.' },
      { draw: function () { strip(4, 3, 2, 0, 'Cut every piece in half'); }, line: 'I want 1/2 of it. Cut every piece in half.' },
      { draw: function () { strip(4, 3, 2, 1, '3 small pieces served'); }, line: 'Serve one half of each piece. That is 3 small pieces.' },
      { draw: function () { strip(4, 3, 2, 1, '3 of 8: 1/2 × 3/4 = 3/8'); }, line: 'The pan has 8 small pieces. 3 of 8. So 1/2 × 3/4 = 3/8.' }];
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = ['Count every piece of the pan, empty ones too.', false]; PV.ask(sc, serve(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, 'Another way: cut the pieces <em>smaller</em>.', steps); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>multiply</em> fractions.') + '<p class="hline">3/4 of the kugel is left. Abba serves half of it. How much of the pan is that?</p>');
    pan(4, 3, 1, 0, 'Half of what is left?', false); PV.next('Let\'s see');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, say: 'Warm-up! What is half of 8?', show: B('8 ÷ 2 = ?'), short: 'half of 8', why: '8 in 2 equal rows: <b>4</b> in each.',
      sceneHtml: function () { cups(2, 8, {}, '8 cups in 2 rows', false); return $('#pvspots').innerHTML; } }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: part of a part', run: function (sc) {
    demo(sc, 'Watch me do <em>1/2 of 3/4</em>.', [
      { draw: function () { pan(4, 3, 1, 0, '3/4 of the pan is left'); }, line: '3/4 of the pan has kugel.' },
      { draw: function () { pan(4, 3, 2, 0, 'Cut across: 2 rows'); }, line: 'Half: I cut across into 2 rows.' },
      { draw: function () { pan(4, 3, 2, 1, 'Serve 1 row'); }, line: 'I serve 1 row. That is 3 pieces.' },
      { draw: function () { pan(4, 3, 2, 1, '3 pieces of 8: 3/8'); }, line: 'The whole pan has 4 × 2 = 8 pieces. 3 of 8.' },
      { draw: function () { pan(4, 3, 2, 1, '1/2 × 3/4 = 3/8'); }, line: 'Tops: 1 × 3 = 3. Bottoms: 2 × 4 = 8. 3/8.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Bottom: how many rows. Top: rows to serve.', false]; PV.ask(sc, serve(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: part of a number', run: function (sc) {
    var f = {}; demo(sc, 'Watch me do <em>2/3 of 12</em> cups.', [
      { draw: function () { cups(3, 12, f, '12 cups'); }, line: '12 cups. I put them in 3 equal rows.' },
      { draw: function () { cups(3, 12, f, '3 rows of 4'); }, line: '12 ÷ 3 = 4 cups in each row.' },
      { draw: function () { for (var i = 0; i < 8; i++) f[i] = 1; cups(3, 12, f, 'Fill 2 rows: 8 cups'); }, line: 'I fill 2 rows: 2 × 4 = 8 cups.' },
      { draw: function () { cups(3, 12, f, '2/3 × 12 = 24/3 = 8'); }, line: 'So 2/3 × 12 = 8. Less than 12.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Bottom: how many rows. Top: rows to fill.', false]; PV.ask(sc, fill(false), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: a whole number', run: function (sc) {
    demo(sc, 'Watch me do <em>3 × 3/4</em>.', [
      { draw: function () { smallPans(3, 4, 3, '3 boys, 3/4 each'); }, line: '3 boys each eat 3/4 of a pan.' },
      { draw: function () { smallPans(3, 4, 3, '3 = 3/1'); }, line: 'A whole number is over 1: 3 = 3/1.' },
      { draw: function () { smallPans(3, 4, 3, '9 fourths: 3/1 × 3/4 = 9/4'); }, line: 'Tops: 3 × 3 = 9. Bottoms: 1 × 4 = 4. 9/4 pans.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Whole number times the top. Same bottom.', true]; PV.ask(sc, whole(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Tops times tops. <em>Bottoms times bottoms.</em>', pic: PIC.scene, alt: PIC.alt, title: 'The kugel is served', home: 'At supper, take 1/2 of 1/2 of a slice of bread. How much of the slice is that?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'river', skill: 'MATH.FRAC.L06.02', lv: 'W6' }, shufPicks: true, id: 'g5-mfr6', skill: 'I can multiply fractions.', builds: 'Fractions with different bottoms (Level 5)', grower: { label: 'Kugel served', slots: 24 }, reteach: reteach, screens: S }); });
})();
