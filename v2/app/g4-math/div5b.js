/* v2/app/g4-math/div5b.js: Grade 4 Math, long division by 1 digit (MATH.OPS.L05.02 on the map; Harcourt practice book order).
   I can divide a big number by 1 digit, one place at a time. Builds on g4-math div5a (divide with a remainder) and mul5b (multiply by 1 digit).
   Story: the yeshiva shares new seforim among its classes. New kind `ldiv` (pv.js): from the left, he writes how many fit, the product shows,
   he writes what is left, the next digit comes down; a place where it does not fit gets a 0. Big moment: five shipments. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, B = G4.big, F = PV.fmt;
  var PIC = { scene: '/pics/core-math-ops0401-today.webp', alt: 'Two boys point at chumashim standing in neat rows on a long bookshelf', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  /* ON THE SHIPPING LIST (G4-FIX 2026-12-22, check S1): every long division is worked on the shipping list that hangs on the shelves in the
     scene (PV.workOn, it.on); a first-try right answer brings one more crate of seforim onto the carpet. */
  var LIST = [56, 6, 97, 60];
  var ld = function (a, b, say) { var q = Math.floor(a / b), r = a % b; return { kind: 'ldiv', act: true, on: LIST, a: a, b: b, n: q, r: r, say: say || 'Divide ' + F(a) + ' ÷ ' + b + '. Start on the left.', short: F(a) + ' ÷ ' + b,
    why: F(a) + ' ÷ ' + b + ' = <b>' + F(q) + (r ? ' R ' + r : '') + '</b>. Check: ' + F(q) + ' × ' + b + (r ? ' + ' + r : '') + ' = ' + F(a) + '.' }; };
  var I = {
    two: function () { var b = R(2, 6), q = R(12, Math.floor(99 / b)); return ld(q * b, b); },
    rem3: function () { var b = R(3, 9), a = R(100, 999); while (a % b === 0) a++; return ld(a, b); },
    /* a 0 in the answer: the middle place does not fit (618 ÷ 3 = 206) */
    zero: function () { var b = R(2, 9), h = R(1, 9), o = R(1, 9), a = (h * 100 + o) * b + R(0, b - 1); if (Math.floor(a / b) % 100 >= 10) a = (h * 100 + o) * b; return ld(a, b); },
    four: function () { var b = R(3, 9), a = R(1000, 9999); return ld(a, b); },
    /* where does the answer start? The first digit fits, or he must use two */
    first: function () { var b = R(4, 9), up = R(0, 1), d1 = up ? R(b, 9) : R(1, b - 1), a = d1 * 100 + R(10, 99), T = 'In the tens: use ' + String(a).slice(0, 2), H = 'In the hundreds: use ' + d1;   /* REV-M4: no false facts in the choices (was "8 is less than 8"); he decides which digits to divide first */
      return { kind: 'pick', say: 'Where does the answer start?', show: B(a + ' ÷ ' + b), opts: [up ? H : T, up ? T : H, R(0, 2) ? 'In the ones: start with the last digit' : 'In the ones'],   /* review l45-g4-p3p4: the right one is sometimes the longest, not never */ right: 0, n: up ? 'hundreds' : 'tens', short: 'start of ' + a + ' ÷ ' + b,
        why: up ? b + ' fits in ' + d1 + ', so the answer <b>starts in the hundreds</b>.' : d1 + ' is less than ' + b + ', so no ' + b + 's fit in the hundreds. Use ' + String(a).slice(0, 2) + ': the answer <b>starts in the tens</b>.' }; },
    /* about how big? */
    est: function () { var b = R(3, 9), q = R(100, 400), a = q * b, e = Math.round(q / 100) * 100 || 100, right = 'About ' + F(e);
      return { kind: 'pick', say: 'About how much is ' + F(a) + ' ÷ ' + b + '?', show: B(F(a) + ' ÷ ' + b), opts: [right, 'About ' + F(e / 10), 'About ' + F(e * 10)], right: 0, n: right, short: 'about ' + F(a) + ' ÷ ' + b,
        why: b + ' × ' + F(e) + ' = ' + F(b * e) + ', close to ' + F(a) + '. So <b>' + right.toLowerCase() + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: 2 digits', n: 4, gen: function (k) { return [I.two, I.two, I.first, I.two][k](); } },
    { name: 'Level 2: 3 digits, with a remainder', n: 4, gen: function (k) { return [I.rem3, I.first, I.rem3, I.est][k](); } },
    { name: 'Level 3: zeros and 4 digits', n: 4, gen: function (k) { return [I.zero, I.four, I.est, I.zero][k](); } }
  ];
  var checkSet = function () { return [I.two(), I.rem3(), I.first(), I.zero(), I.est(), I.four()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'New seforim', run: function (sc) {
    PV.show(sc, STAGE.say('New <em>seforim</em> for the yeshiva!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>A box of 96 chumashim comes.</p><p>4 classes each get the same number.</p><p>How many for each class?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'New seforim', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'About how many for each class?', show: B('96 ÷ 4'), opts: ['About 2', 'About 25', 'About 250'], right: 1, n: 'about 25',
      why: '4 × 25 = 100, close to 96. So <b>about 25</b>.', pay: 'About 25!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'qr', a: 29, b: 4, q: 7, r: 1, n: '7 R 1', say: 'Warm-up! Divide 29 ÷ 4.', short: '29 ÷ 4', why: '4 × 7 = 28. 1 left: <b>7 R 1</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'mcol', a: 24, b: 4, n: 96, say: 'Warm-up! Multiply 24 × 4.', short: '24 × 4', why: '4 × 4 = 16: write 6, carry 1. 2 × 4 + 1 = 9. <b>96</b>.' }, 'learn', PV.go);
  } });
  /* the long division drawn as far as h half-steps (each place: the answer digit, then the take-away and what comes down), the same look as the ldiv kind */
  var ldraw = function (a, b, h) {
    var D = String(a).split('').map(Number), n = D.length, st = [], i = 0, cur = D[0];
    while (cur < b && i < n - 1) { i++; cur = cur * 10 + D[i]; }
    for (;;) { var q = Math.floor(cur / b); st.push({ col: i, q: q, pr: q * b, rm: cur - q * b }); if (i >= n - 1) break; i++; cur = (cur - q * b) * 10 + D[i]; }
    var blank = function () { var r = []; for (var c = 0; c < n; c++) r.push(''); return r; },
      at = function (v, end) { var r = blank(), t = String(v); for (var j = 0; j < t.length; j++) if (end - t.length + 1 + j >= 0) r[end - t.length + 1 + j] = t[j]; return r; },
      row = function (cells, cls, lab) { return '<div class="lrow ' + cls + '"><span class="ll">' + (lab || '') + '</span>' + cells.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>'; };
    var qr = blank(); st.forEach(function (x, k) { if (h > 2 * k) qr[x.col] = x.q; });
    var out = '<div class="ldiv" style="margin:0 auto 6px;width:max-content">' + row(qr, 'lq') + '<div class="lrow ldd"><span class="ll">' + b + '</span>' + D.map(function (d) { return '<span>' + d + '</span>'; }).join('') + '</div>';
    st.forEach(function (x, k) { if (h > 2 * k + 1) { out += row(at(x.pr, x.col), 'lm', '−'); out += row(k < st.length - 1 ? at(x.rm * 10 + D[x.col + 1], x.col + 1) : at(x.rm, x.col), 'lr'); } });
    return out + '</div>';
  };
  var steps = function (a, b, hs) { return hs.map(function (h) { return ldraw(a, b, h); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: one place at a time', run: function (sc) {
    G4.worked(sc, 'One place at a time, <em>from the left</em>.', steps(96, 4, [1, 2, 3, 4]),
      ['Tens: how many 4s fit in 9? 2. Write 2 over the 9.', '2 × 4 = 8. 9 − 8 = 1 left.', 'Bring down the 6: 16. How many 4s in 16? 4.', '4 × 4 = 16. 16 − 16 = 0. So 96 ÷ 4 = 24.'], '96 ÷ 4 = 24 chumashim each.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: when it does not fit', run: function (sc) {
    G4.worked(sc, 'The first digit too small? <em>Use two</em>.', steps(258, 6, [0, 2, 3, 4]),
      ['2 is less than 6. Use 25.', 'How many 6s in 25? 4. 4 × 6 = 24. 25 − 24 = 1.', 'Bring down the 8: 18. 18 ÷ 6 = 3.', '258 ÷ 6 = 43.'], '258 ÷ 6 = 43.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: a 0 in the answer', run: function (sc) {
    G4.worked(sc, 'Nothing fits? <em>Write a 0</em> and go on.', steps(618, 3, [2, 4, 5, 6]),
      ['6 ÷ 3 = 2. Nothing left.', 'Bring down the 1. How many 3s in 1? None: write 0.', 'Bring down the 8: 18. 18 ÷ 3 = 6.', '618 ÷ 3 = 206. Do not skip the 0!'], '618 ÷ 3 = 206.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['How many 3s fit in 8?', false]; var it = ld(84, 3); it.pay = '28!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Check: answer × 4.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 812 ÷ 4? Who\'s right?', show: B('812 ÷ 4'),
      opts: [{ name: 'Dovid', say: '203', pic: PIC.dovid }, { name: 'Chaim', say: '23', pic: PIC.chaim }, { name: 'Eli', say: '230', pic: PIC.eli }], right: 0,
      why: '8 ÷ 4 = 2. 1 ÷ 4: none, write 0. 12 ÷ 4 = 3. <b>203</b>. Check: 203 × 4 = 812. (23 × 4 = 92. 230 × 4 = 920.)', pay: 'Dovid kept the 0 in its place!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['1 is less than 5. Use 13.', true]; PV.ask(sc, ld(137, 5), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['After the 4, how many 7s in 2?', true]; PV.ask(sc, ld(2821, 7), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five shipments: [what, how many, classes] */
  var ORD = [['chumashim', 96, 4], ['siddurim', 258, 6], ['mishnayos', 618, 3], ['gemaras', 745, 5], ['Tehillim books', 1218, 4]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Shipments', run: function bigRun(sc) {
    var o = ORD[oi], q = Math.floor(o[1] / o[2]), r = o[1] % o[2]; window.__big = { ask: true }; STAGE.item();
    var it = ld(o[1], o[2], F(o[1]) + ' ' + o[0] + ', ' + o[2] + ' classes.'); it.pay = q + ' each' + (r ? ', ' + r + ' left' : '') + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: F(o[1]) + ' ÷ ' + o[2] + ' = ' + q + (r ? ' R ' + r : '') }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five boxes of seforim. Share each one.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '927 ÷ 9 = 13 ?'),
      opts: ['He skipped the 0 in the tens.', 'He should not start in the hundreds.', 'Nothing. It is right.'], right: 0, n: 'skipped the 0',
      why: '9 ÷ 9 = 1. 2 ÷ 9: none, so 0. 27 ÷ 9 = 3. 927 ÷ 9 = 103. Check: 13 × 9 = 117.', pay: 'Keep the 0!' }, 'learn', function () {
      var it = ld(927, 9, 'Fix it. Divide 927 ÷ 9.'); PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'qr', a: 53, b: 6, q: 8, r: 5, n: '8 R 5', say: 'Divide 53 ÷ 6. What is left?', short: '53 ÷ 6', why: '6 × 8 = 48. 5 left: <b>8 R 5</b>.' },
      { kind: 'mul2', a: 31, b: 24, n: 744, say: 'Multiply 31 × 24.', short: '31 × 24', why: 'Row 1: 31 × 4 = 124. Row 2: 31 × 20 = 620. Add: <b>744</b>.' },
      { kind: 'pad', n: 800, say: 'What is 5,600 ÷ 7?', show: Q('5,600 ÷ 7 = ?'), why: '56 hundreds ÷ 7 = 8 hundreds: <b>800</b>.' },
      { kind: 'mcol', a: 1209, b: 8, n: 9672, say: 'Multiply in columns. Start at the ones.', short: '1,209 × 8', why: '9 × 8 = 72. 0 × 8 + 7 = 7. 2 × 8 = 16. 1 × 8 + 1 = 9. <b>9,672</b>.' },
      I.rem3()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'One place at a time, <em>from the left</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your shipments', home: 'A family drives 348 miles in 3 days, the same each day. How far each day?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: ['/pics/game-river-cargo-books.webp'], size: 6, n: 14, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (i) { return [49 + (i % 7) * 7.3, i < 7 ? 90 : 79, 0]; }) } },   /* crates of seforim on the carpet */
    shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-div5b', skill: 'I can divide a big number by 1 digit, one place at a time.', builds: 'Dividing with a remainder, and multiplying by 1 digit', grower: { label: 'Seforim shared', slots: 40 }, screens: S }); });
})();
