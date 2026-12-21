/* v2/app/g5-math/ufr6.js: Level 5 Math, add and take away fractions with different bottoms (program.json Level 5 "Add and subtract unlike fractions"; 5.NF.A.1, 2).
   I can add and take away fractions with different bottoms by making the bottoms the same. Builds on g4-math/efr5 (equal fractions) and g4-math/afr5 (same bottoms).
   RULES 18: the standard method only: find a bottom both go into (count by each), rename each fraction, add or take away the tops.
   UNIT WORLD (seat L-45-G5FRAC, 2026-12-21): the shul kitchen before the kiddush (g3-kiddush-kitchen-wide, library art); the boys
   work on the big counter. ufr6: grape juice in jugs. mfr6: kugel pans. dfr6: sharing the kugel.
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows: The River Run W5): today, warm-up, watch me + together for each way, a short
   try of 6, the check. No big moment, no mixed review, no "What went wrong?" screen.
   THE ACT (pour): two jugs on the counter, marked in their own parts (1/2 jug and 1/3 jug). He marks the big jug in equal parts (+ and −)
   until the lines of BOTH small jugs land on a mark (green), pours, and counts the marks: 3/6 + 2/6 = 5/6. Marks that do not line up
   stay red, so the wrong bottom shows itself. Any bottom both go into is right (6 or 12 for halves and thirds); the counting is the same.
   Stories: he chooses "Pour together" or "Pour out" from the words.
   Mistake met head-on: adding the bottoms (1/2 + 1/3 = 2/5): in the check's "Who's right?" and in the "another way" reteach. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/g3-kiddush-kitchen-wide.webp', alt: 'A shul kitchen with a big empty wooden counter in front: a man fills an urn, and two boys bring a water pitcher and a bag of pretzels',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', eli: '/pics/core-f-cast-eli.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var F = function (a, b) { return a + '/' + b; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var lcm = function (a, b) { return a * b / gcd(a, b); };
  var top = function (b) { var a; do { a = R(1, b - 1); } while (gcd(a, b) !== 1); return a; };   /* a top in lowest terms */
  var times = function (b, L) { var o = []; for (var k = b; k <= L; k += b) o.push(k); return o.join(', '); };
  var mn = function (w, a, b) { return '<span style="display:inline-flex;align-items:center;gap:4px;vertical-align:middle">' + w + '<span style="display:inline-flex;flex-direction:column;font-size:.62em;line-height:1.05;text-align:center"><span style="border-bottom:3px solid currentColor;padding:0 2px">' + a + '</span><span>' + b + '</span></span></span>'; };
  /* two different bottoms whose smallest common bottom is at most 12 (review l45-g5frac: matches River Run W5) */
  var PAIRS = [[2, 3], [2, 4], [2, 6], [3, 4], [3, 6], [4, 6], [4, 8], [2, 5], [5, 10], [3, 9], [4, 12], [2, 8], [6, 8]];
  var pair = function () { var p = PV.pick(PAIRS); return R(0, 1) ? p : [p[1], p[0]]; };
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  /* never the same question twice in a row (MISTAKES M3f): a maker runs again until its question differs from the last one */
  var LAST = '', nodup = function (mk) { return function () { var it, k = 0; do { it = mk.apply(null, arguments); k++; } while (it.short === LAST && k < 20); LAST = it.short; return it; }; };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var PL = { 2: 'half', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth', 8: 'eighth', 9: 'ninth', 10: 'tenth', 12: 'twelfth' };
  var JUICE = '#7b2d8e', JUICE2 = '#c08ad6', OUT = 'repeating-linear-gradient(45deg,#c08ad6 0 8px,#fff 8px 14px)';
  /* ---- the counter: jugs drawn on the scene (#pvspots). A jug: { x, w, den (its own thick lines), cut (thin marks, the big jug's parts),
     fills: [[parts, of, color]] from the bottom, lab, ok (lines land on marks: true green, false red, null plain) } ---- */
  var jugs = function (list, note, arrow) { var el = $('#pvspots'); if (!el) return;
    var h = '<div style="position:absolute;left:3%;top:14%;width:94%;height:84%;border-radius:18px;background:rgba(255,250,240,.6);pointer-events:none"></div>';
    list.forEach(function (j) { var T = 20, H = 62, i, y = 0;
      h += '<div style="position:absolute;left:' + j.x + '%;top:' + T + '%;width:' + j.w + '%;height:' + H + '%;border:5px solid ' + (j.ok === false ? '#d23a2a' : j.ok ? '#2a9d4a' : '#4b5a6a') + ';border-top:none;border-radius:0 0 20px 20px;background:rgba(255,255,255,.92);overflow:hidden;pointer-events:none">';
      (j.fills || []).forEach(function (f) { var ht = 100 * f[0] / f[1]; h += '<div style="position:absolute;left:0;width:100%;bottom:' + y + '%;height:' + ht + '%;background:' + f[2] + ';transition:height .35s"></div>'; y += ht; });
      if (j.cut > 1) for (i = 1; i < j.cut; i++) h += '<div style="position:absolute;left:0;width:100%;bottom:' + (100 * i / j.cut) + '%;border-top:2px dashed #39424e"></div>';
      if (j.den > 1) for (i = 1; i < j.den; i++) h += '<div style="position:absolute;left:0;width:' + (j.cut ? 100 : 46) + '%;bottom:' + (100 * i / j.den) + '%;border-top:4px solid ' + (j.ok === false ? '#d23a2a' : j.ok ? '#2a9d4a' : '#2d3a4a') + '"></div>';
      h += '</div><div class="pv-vlab big" style="left:' + (j.x + j.w / 2) + '%;top:' + (T + H + 7) + '%">' + j.lab + '</div>'; });
    if (arrow) h += '<div style="position:absolute;left:' + arrow + '%;top:44%;font-size:clamp(26px,4vw,48px);font-weight:900;color:#4b5a6a;pointer-events:none">→</div>';
    if (note) h += '<div class="pv-vlab big" style="left:50%;top:9%">' + note + '</div>';
    el.innerHTML = h; };
  /* the three jugs of one pour: jug A (a/b), jug B (c/d), the big jug cut in n parts; poured: 0 not yet, 1 poured */
  var counter = function (a, b, c, d, n, poured, sub, note) { var fit = function (den) { return n > 1 ? n % den === 0 : null; };
    var big = { x: 64, w: 24, cut: n, lab: n > 1 ? 'Big jug: ' + n + ' parts' : 'Big jug' };
    if (poured) { var A = a * n / b, C = c * n / d; big.fills = sub ? [[A - C, n, JUICE], [C, n, OUT]] : [[A, n, JUICE], [C, n, JUICE2]]; }
    jugs([{ x: 8, w: 18, den: b, cut: n > 1 ? n : 0, ok: fit(b), fills: [[a, b, JUICE]], lab: F(a, b) + ' jug' },
      { x: 33, w: 18, den: d, cut: n > 1 ? n : 0, ok: fit(d), fills: [[c, d, sub ? OUT : JUICE2]], lab: (sub ? 'pour out ' : '') + F(c, d) + ' jug' }, big], note, 54.5); };
  /* mixed numbers: the full jugs stand beside each part jug (review l45-g5frac: "draw the full jugs") */
  var mixJugs = function (w1, a, b1, w2, c, b2, msg) { var L = [], x = 5, add = function (j) { j.x = x; L.push(j); x += j.w + 1.6; }, i;
    for (i = 0; i < w1; i++) add({ w: 7, den: 0, fills: [[1, 1, JUICE]], lab: '1' }); add({ w: 9, den: b1, fills: [[a, b1, JUICE]], lab: F(a, b1) }); x += 4;
    for (i = 0; i < w2; i++) add({ w: 7, den: 0, fills: [[1, 1, JUICE2]], lab: '1' }); add({ w: 9, den: b2, fills: [[c, b2, JUICE2]], lab: F(c, b2) });
    jugs(L, msg); };
  /* THE ACT. op: '+' pour together, '-' pour out, 'story' he chooses from the words */
  var pour = function (op, tale) { var p, b, d, a, c, L, A, C, tries = 0, sub = op === '-';
    if (op === 'story') sub = R(0, 1) === 1;
    do { p = pair(); b = p[0]; d = p[1]; L = lcm(b, d); a = top(b); c = top(d); A = a * L / b; C = c * L / d; tries++; } while (((sub && A <= C) || (!sub && A + C > L)) && tries < 80);
    if ((sub && A <= C) || (!sub && A + C > L)) { b = 4; d = 6; L = 12; a = 3; c = 1; A = 9; C = 2; }
    var n = sub ? A - C : A + C, sign = sub ? ' − ' : ' + ', q = F(a, b) + sign + F(c, d);
    var story = op === 'story' ? (sub ? 'The jug has ' + F(a, b) + ' jug of grape juice. Avi pours out ' + F(c, d) + ' jug for the cups. How much is left?'
      : 'Avi has ' + F(a, b) + ' jug of grape juice. Eli has ' + F(c, d) + ' jug. They pour both into the big jug. How much is in it?') : '';
    var why = 'Count by ' + b + 's: ' + times(b, L) + '. Count by ' + d + 's: ' + times(d, L) + '. ' + L + ' is in both. ' + F(a, b) + ' = ' + F(A, L) + '. ' + F(c, d) + ' = ' + F(C, L) + '. ' + A + sign + C + ' = ' + n + ': <b>' + F(n, L) + '</b>.';
    var it = { kind: 'pour', act: true, drawn: 1, n: F(n, L), short: story ? 'story ' + q : q, pay: F(n, L) + '!', why: why,
      say: story ? (sub ? 'How much is left?' : 'How much in all?') : (sub ? 'Take away ' + q + '.' : 'Add ' + q + '.'),
      show: (story ? tell(story) : B(q + ' = ' + Q)) };
    it.draw = function (sc, head, finish) { var m = 1, ph = 0, typed = '', mode = story ? '' : (sub ? '-' : '+');
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="pbt">' +
        '<button class="trade" id="mm">− part</button><button class="trade" id="mp">+ part</button>' +
        (story ? '<button class="trade" id="pt">Pour together</button><button class="trade" id="po">Pour out</button>' : '<button class="trade" id="pk">' + (sub ? 'Pour out' : 'Pour') + '</button>') + '</div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { var useSub = ph ? mode === '-' : sub && !story;
        counter(a, b, c, d, m, ph, useSub, ph ? 'Count the parts that are ' + (useSub ? 'left' : 'full') : m > 1 ? 'The big jug has ' + m + ' equal parts' : 'Cut the big jug into equal parts');
        $('#rl').innerHTML = ph ? F(typed || '?', m) + ' jug' : (m > 1 ? m + ' parts. ' + (m % b === 0 && m % d === 0 ? 'Both jugs line up!' : 'Not every line lands on a mark.') : 'Tap + part.'); };
      var go = function (pick) { if (m % b || m % d) { var bad = m % b ? b : d;
          finish(false, m + ' parts', $('#pbt'), 'The ' + PL[bad] + ' lines do not land on a mark when the big jug has ' + m + ' parts. ' + why); return; }
        if (story && pick !== (sub ? '-' : '+')) { finish(false, pick === '-' ? 'poured out' : 'poured together', $('#pbt'), sub ? 'Avi pours some OUT. Take away. ' + why : 'Both go INTO the big jug. Add. ' + why); return; }
        mode = pick; ph = 1; STAGE.tone([[523, .08, .1, 'sine'], [659, .08, .1, 'sine'], [784, .1, .12, 'sine']]);
        var keys = ''; for (var k = 1; k <= 10; k++) keys += '<button class="trade pv-key" data-fk="' + (k % 10) + '">' + (k % 10) + '</button>';
        $('#pbt').innerHTML = keys + '<button class="trade pv-key" id="fkb">⌫</button><button class="trade" id="fkk">Check</button>'; show();
        var h1 = $('.st-cmd h1'); if (h1) h1.innerHTML = 'How many parts of ' + m + '?';
        $$('[data-fk]').forEach(function (x) { x.onclick = function () { if (typed.length < 2) { typed += x.dataset.fk; show(); } }; });
        $('#fkb').onclick = function () { typed = typed.slice(0, -1); show(); };
        $('#fkk').onclick = function () { if (!typed) { PV.info('Count the parts first. Type how many.'); return; } var v = +typed, want = n * m / L;
          finish(v === want, F(v, m), $('#fkk'), v === want ? why : F(v, m) + ' is not it. ' + why); }; };
      $('#mp').onclick = function () { if (m < 24) { m++; STAGE.tone([[360 + m * 18, .04, .06, 'triangle']]); show(); } };
      $('#mm').onclick = function () { if (m > 1) { m--; show(); } };
      if (story) { $('#pt').onclick = function () { go('+'); }; $('#po').onclick = function () { go('-'); }; } else $('#pk').onclick = function () { go(sub ? '-' : '+'); };
      show(); };
    it.auto = function (wrong) { var i; for (i = 1; i < (wrong ? L + 1 : L); i++) $('#mp').click();
      if (story) $(sub ? '#po' : '#pt').click(); else $('#pk').click(); if (wrong) return;
      String(n).split('').forEach(function (x) { $('[data-fk="' + x + '"]').click(); }); $('#fkk').click(); };
    return it; };
  /* mixed numbers: wholes with wholes, pieces renamed and added (the pieces stay under 1) */
  var mix = function () { var p, b1, b2, L, a, c, A, C, tries = 0;
    do { p = pair(); b1 = p[0]; b2 = p[1]; L = lcm(b1, b2); a = top(b1); c = top(b2); A = a * L / b1; C = c * L / b2; tries++; } while (A + C >= L && tries < 50);
    if (A + C >= L) { b1 = 2; b2 = 3; L = 6; a = 1; c = 1; A = 3; C = 2; }
    var w1 = R(1, 3), w2 = R(1, 3), W = w1 + w2, n = A + C;
    return { kind: 'pad', n: n, max: 2, say: 'Add the full jugs. Then add the parts.', show: B(mn(w1, a, b1) + ' + ' + mn(w2, c, b2) + ' = ' + mn(W, '?', L)), short: w1 + ' and ' + a + '/' + b1 + ' + ' + w2 + ' and ' + c + '/' + b2 + ' = ' + W + ' and ?/' + L,
      sceneHtml: function () { mixJugs(w1, a, b1, w2, c, b2, w1 + ' full + ' + w2 + ' full = ' + W + ' full jugs'); return $('#pvspots').innerHTML; },
      why: 'Full jugs: ' + w1 + ' + ' + w2 + ' = ' + W + '. Parts: ' + F(A, L) + ' + ' + F(C, L) + ' = ' + F(n, L) + '. <b>' + W + ' and ' + F(n, L) + '</b>.' }; };
  /* the check finds the usual mistake: adding the bottoms */
  var who = function () { var p = PV.pick([[2, 4], [2, 6], [3, 6], [4, 8]]), b = p[0], d = p[1], L = d, A = L / b, n = A + 1;
    return { kind: 'who', say: F(1, b) + ' + ' + F(1, d) + ' = ? Who\'s right?', show: B(F(1, b) + ' + ' + F(1, d)), sceneHtml: function () { counter(1, b, 1, d, 1, 0, false, ''); return $('#pvspots').innerHTML; },
      opts: [{ name: 'Avi', say: F(2, b + d) + ': I added the tops and the bottoms.', pic: PIC.avi }, { name: 'Chaim', say: F(n, L) + ': ' + F(1, b) + ' is ' + F(A, L) + ', and ' + F(A, L) + ' + ' + F(1, d) + ' = ' + F(n, L) + '.', pic: PIC.chaim }, { name: 'Eli', say: F(2, d) + ': 1 + 1 = 2 parts.', pic: PIC.eli }], right: 1, n: 'Chaim',
      short: F(1, b) + ' + ' + F(1, d) + ' who', why: F(1, b) + ' = ' + F(A, L) + '. ' + F(A, L) + ' + ' + F(1, d) + ' = <b>' + F(n, L) + '</b>. Avi added the bottoms. Eli did not change the ' + F(1, b) + '.', pay: 'Chaim made the parts the same!' }; };
  pour = nodup(pour);
  var LEVELS = [
    { name: 'Pour together', n: 2, gen: function (k) { return [function () { return pour('+'); }, function () { return pour('-'); }][k](); } },
    { name: 'Stories', n: 2, gen: function (k) { return [function () { return pour('story'); }, function () { return pour('+'); }][k](); } },
    { name: 'Full jugs too', n: 2, gen: function (k) { return [mix, function () { return pour('story'); }][k](); } }
  ];
  var checkSet = function () { return [pour('+'), pour('-'), pour('story'), who(), mix(), pour('story')]; };
  var S = [], bx = { stars: 1 };
  /* "Watch me" on the counter: each step { line, draw } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  /* another way (reteach): the strips on the counter, the bottoms added shown wrong, then each strip cut again */
  var strips = function (rows, note) { var el = $('#pvspots'); if (!el) return;
    var h = '<div style="position:absolute;left:3%;top:14%;width:94%;height:84%;border-radius:18px;background:rgba(255,250,240,.8);pointer-events:none"></div>';
    rows.forEach(function (r, i) { var y = 24 + i * 22, k;
      h += '<div style="position:absolute;left:22%;top:' + y + '%;width:66%;height:14%;border:4px solid #4b5a6a;border-radius:8px;background:#fff;overflow:hidden;pointer-events:none">';
      for (k = 0; k < r[1]; k++) h += '<div style="position:absolute;top:0;height:100%;left:' + (100 * k / r[1]) + '%;width:' + (100 / r[1]) + '%;box-sizing:border-box;border-left:' + (k ? '3px solid #4b5a6a' : 'none') + ';background:' + (k < r[0] ? (r[2] || JUICE) : 'transparent') + '"></div>';
      h += '</div><div class="pv-vlab big" style="left:13%;top:' + (y + 7) + '%">' + F(r[0], r[1]) + '</div>'; });
    if (note) h += '<div class="pv-vlab big" style="left:50%;top:9%">' + note + '</div>';
    el.innerHTML = h; };
  var reteach = function (sc, back) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    var steps = [
      { draw: function () { strips([[1, 2], [1, 3]], '1/2 and 1/3'); }, line: 'Here are 1/2 and 1/3. The parts are not the same size.' },
      { draw: function () { strips([[1, 2], [1, 3], [2, 5, '#d23a2a']], '2/5? Too small!'); }, line: 'Add the bottoms? 2/5 is less than 1/2. That cannot be right.' },
      { draw: function () { strips([[3, 6], [2, 6]], 'Cut each part again: sixths'); }, line: 'Cut every half in 3. Cut every third in 2. Now all are sixths.' },
      { draw: function () { strips([[3, 6], [2, 6, JUICE2], [5, 6]], '3/6 + 2/6 = 5/6'); }, line: 'Same size parts. 3 + 2 = 5. So 1/2 + 1/3 = 5/6.' }];
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = ['Count by each bottom. Find a number in both.', false]; PV.ask(sc, pour('+'), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, 'Another way: cut the parts <em>smaller</em>.', steps); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: add fractions with <em>different bottoms</em>.') + '<p class="hline">Two jugs of grape juice for the kiddush. One is marked in halves, one in thirds.</p>');
    counter(1, 2, 1, 3, 1, 0, false, 'How much is that together?'); PV.next('Let\'s see');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Warm-up! Find the missing top.', show: B('3/4 = ?/8'), short: '3/4 = ?/8', why: '4 × 2 = 8, so 3 × 2 = <b>6</b>. 3/4 = 6/8.',
      sceneHtml: function () { jugs([{ x: 22, w: 20, den: 4, fills: [[3, 4, JUICE]], lab: '3/4 jug' }, { x: 58, w: 20, den: 4, cut: 8, fills: [[6, 8, JUICE]], lab: '?/8 jug' }], 'The same juice, more marks'); return $('#pvspots').innerHTML; } }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me add', run: function (sc) {
    demo(sc, 'Watch me do <em>1/2 + 1/3</em>.', [
      { draw: function () { counter(1, 2, 1, 3, 1, 0, false, 'Halves and thirds'); }, line: 'Halves and thirds are not the same size. I cannot add them yet.' },
      { draw: function () { counter(1, 2, 1, 3, 4, 0, false, '4 parts: the thirds do not fit'); }, line: '4 parts? The third line does not land on a mark.' },
      { draw: function () { counter(1, 2, 1, 3, 6, 0, false, '6 parts: both fit'); }, line: 'Count by 2s: 2, 4, 6. By 3s: 3, 6. 6 parts fit both.' },
      { draw: function () { counter(1, 2, 1, 3, 6, 1, false, '3 parts + 2 parts'); }, line: 'Pour. 1/2 is 3 parts. 1/3 is 2 parts.' },
      { draw: function () { counter(1, 2, 1, 3, 6, 1, false, '1/2 + 1/3 = 5/6'); }, line: '3 + 2 = 5 parts of 6. So 1/2 + 1/3 = 5/6.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count by each bottom. Find a number in both.', false]; PV.ask(sc, pour('+'), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me take away', run: function (sc) {
    demo(sc, 'Watch me do <em>3/4 − 1/6</em>.', [
      { draw: function () { counter(3, 4, 1, 6, 1, 0, true, 'Fourths and sixths'); }, line: '3/4 jug. I pour out 1/6 jug.' },
      { draw: function () { counter(3, 4, 1, 6, 12, 0, true, '12 parts: both fit'); }, line: 'Count by 4s: 4, 8, 12. By 6s: 6, 12. 12 parts fit both.' },
      { draw: function () { counter(3, 4, 1, 6, 12, 1, true, '9 parts, pour out 2'); }, line: '3/4 is 9 parts. 1/6 is 2 parts. I pour out 2.' },
      { draw: function () { counter(3, 4, 1, 6, 12, 1, true, '3/4 − 1/6 = 7/12'); }, line: '9 − 2 = 7 parts are left. So 3/4 − 1/6 = 7/12.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count by each bottom. Then pour out.', false]; PV.ask(sc, pour('-'), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: full jugs', run: function (sc) {
    demo(sc, 'Watch me add <em>full jugs</em> too.', [
      { draw: function () { mixJugs(1, 1, 2, 2, 1, 3, '1 full jug + 2 full jugs = 3'); }, line: '1 and 1/2 + 2 and 1/3. Add the full jugs first: 1 + 2 = 3.' },
      { draw: function () { counter(1, 2, 1, 3, 6, 1, false, '3/6 + 2/6 = 5/6'); }, line: 'Then the parts: 1/2 + 1/3 = 5/6.' },
      { draw: function () { mixJugs(1, 1, 2, 2, 1, 3, '3 full jugs and 5/6: 3 and 5/6'); }, line: 'In all: 3 and 5/6 jugs.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count by each bottom. The first number in both is the new bottom.', true]; PV.ask(sc, mix(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Make the parts the same. <em>Then add the tops.</em>', pic: PIC.scene, alt: PIC.alt, title: 'The grape juice is ready', home: 'Find a 1/2 cup and a 1/4 cup. How many 1/4 cups fill the 1/2 cup?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'river', skill: 'MATH.FRAC.L06.01', lv: 'W5' }, shufPicks: true, id: 'g5-ufr6', skill: 'I can add and take away fractions with different bottoms.', builds: 'Equal fractions and adding with the same bottom (Level 4)', grower: { label: 'Jugs poured', slots: 24 }, reteach: reteach, screens: S }); });
})();
