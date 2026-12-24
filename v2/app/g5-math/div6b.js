/* v2/app/g5-math/div6b.js: Grade 5 Math, long division by a 2-digit number (MATH.OPS.L06.02 on the map; 5.NBT.B.6).
   I can do long division by a 2-digit number, one place at a time. Builds on g5-math div6a (guess each digit with tens) and g4-math div5b (long division by 1 digit).
   Story: before Purim, Zeidy's bakery packs boxes of the same size. The long division (ldiv) goes place by place from the left; each digit is a guess
   with tens, checked by times. Big moment: five bakery orders. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/core-math-ops0502-today.webp', alt: 'A grandfather puts rugelach from a tray into small boxes for his grandsons', plate: '/pics/g2m-rugelach-plate.webp', plateAlt: 'A plate of rugelach',
    chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  /* ON THE ORDER SHEET (G4-FIX 2026-12-22, check S1): every long division is worked on Zeidy's order sheet on the big table in the scene
     (PV.workOn, it.on); a first-try right answer adds one more packed box along the front of the table. */
  var SHEET = [26, 57, 76, 88];
  var ld = function (a, b, say) { var q = Math.floor(a / b), r = a % b; return { kind: 'ldiv', act: true, on: SHEET, a: a, b: b, n: q, r: r, say: say || 'Divide ' + F(a) + ' ÷ ' + b + '.', short: F(a) + ' ÷ ' + b,
    why: F(a) + ' ÷ ' + b + ' = <b>' + F(q) + (r ? ' R ' + r : '') + '</b>. Check: ' + b + ' × ' + F(q) + (r ? ' + ' + r : '') + ' = ' + F(a) + '.' }; };
  var b2 = function () { for (;;) { var b = R(12, 79); if (b % 10) return b; } };
  var I = {
    two: function () { var b = b2(), q = R(12, Math.min(99, Math.floor(999 / b))), a = b * q + R(0, b - 1); return ld(a, b); },
    four: function () { var b = b2(), q = R(Math.ceil(1000 / b), Math.floor(9999 / b)), a = Math.min(9999, b * q + R(0, b - 1)); return ld(a, b); },
    /* a 0 in the answer: the middle place does not fit */
    zero: function () { for (;;) { var b = R(11, 39), h = R(1, 9), o = R(1, 9), q = h * 100 + o, a = q * b + R(0, b - 1); if (a <= 9999 && b % 10) return ld(a, b); } },
    /* where does the answer start? */
    first: function () { for (;;) { var b = b2(), a = R(1000, 9999), s = String(a), two = +s.slice(0, 2), up = two >= b, big = String(Math.floor(a / b)).length;
      var Hn = 'Over the hundreds: ' + b + ' fits in ' + two, Tn = 'Over the tens: ' + b + ' fits in ' + s.slice(0, 3);
      if (!up && +s.slice(0, 3) < b) continue;
      return G4.shuf({ kind: 'pick', say: 'Where does the first digit go?', show: B(F(a) + ' ÷ ' + b), opts: [up ? Hn : Tn, up ? Tn : Hn, 'Over the ones: ' + b + ' fits in ' + s], right: 0, n: up ? 'hundreds' : 'tens', short: 'start of ' + F(a) + ' ÷ ' + b,
        why: up ? b + ' fits in ' + two + ', so the answer starts over the hundreds: ' + big + ' digits.' : two + ' is less than ' + b + '. Use ' + s.slice(0, 3) + ': the answer starts over the tens, <b>' + big + ' digits</b>.' }); } },
    /* is it right? check with times: Yes, too big or too small (rule 12: 3 choices) */
    chk: function () { var b = b2(), q = R(21, 98), a = b * q, ok = R(0, 2) === 0, say = ok ? q : q + PV.pick([1, -1, 10, -10]);
      return { kind: 'pick', keep: true, say: 'Is ' + F(a) + ' ÷ ' + b + ' = ' + say + '?', show: B(b + ' × ' + say + ' = ?'), opts: ['Yes', 'No: too big', 'No: too small'], right: ok ? 0 : (say > q ? 1 : 2), n: ok ? 'yes' : (say > q ? 'too big' : 'too small'), short: 'check ' + F(a) + ' ÷ ' + b,
        why: b + ' × ' + say + ' = ' + F(b * say) + (ok ? '. That is ' + F(a) + ': <b>yes</b>.' : (say > q ? ', more than ' : ', less than ') + F(a) + '. ' + say + ' is <b>too ' + (say > q ? 'big' : 'small') + '</b>. It is ' + q + '.') }; }
  };
  var LEVELS = [
    { name: 'Level 1: 2-digit answers', n: 4, gen: function (k) { return [I.two, I.chk, I.two, I.first][k](); } },
    { name: 'Level 2: 4-digit numbers', n: 4, gen: function (k) { return [I.four, I.first, I.two, I.four][k](); } },
    { name: 'Level 3: a 0 in the answer', n: 4, gen: function (k) { return [I.zero, I.chk, I.four, I.zero][k](); } }
  ];
  var checkSet = function () { return [I.two(), I.first(), I.four(), I.zero(), I.chk(), I.two()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s bakery', run: function (sc) {
    PV.show(sc, STAGE.say('Purim is coming. <em>Zeidy</em> is baking!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>He baked 864 rugelach.</p><p>A box holds 24.</p><p>How many boxes can he fill?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zeidy\'s bakery', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'About how many boxes?', show: B('864 ÷ 24'), opts: ['About 4', 'About 40', 'About 400'], right: 1, n: 'about 40',
      why: '24 is about 20. 800 ÷ 20 = 40. So <b>about 40</b>.', pay: 'About 40!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { PV.ask(sc, ld(147, 23, 'Warm-up! Divide 147 ÷ 23.'), 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'mul2', a: 36, b: 24, n: 864, say: 'Warm-up! Multiply 36 × 24.', short: '36 × 24', why: '36 × 4 = 144. 36 × 20 = 720. Add: <b>864</b>.' }, 'learn', PV.go);
  } });
  /* the long division drawn as far as h half-steps (the same look as the ldiv kind) */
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
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: place by place', run: function (sc) {
    G4.worked(sc, 'Guess, times, take away, <em>bring down</em>.', steps(864, 24, [0, 1, 2, 4]),
      ['8 is less than 24. Use 86.', '86 is about 80. 24 is about 20. 80 ÷ 20 = 4. 24 × 4 = 96: too big. Try 3.', '24 × 3 = 72. 86 − 72 = 14. Bring down the 4: 144.', '144 ÷ 24: try 6. 24 × 6 = 144. Nothing left.'], '864 ÷ 24 = 36 boxes.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: a 0 in the answer', run: function (sc) {
    G4.worked(sc, 'It does not fit? <em>Write a 0</em> and go on.', steps(2460, 12, [1, 2, 4, 6]),
      ['24 ÷ 12 = 2. Write 2 over the 4.', '24 − 24 = 0. Bring down the 6.', '6 is less than 12: write 0. Bring down the 0.', '60 ÷ 12 = 5. So 2,460 ÷ 12 = 205.'], '2,460 ÷ 12 = 205.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: check it', run: function (sc) {
    G4.worked(sc, '<em>Check</em> with times.', [B('2,460 ÷ 12 = 205'), B('205 × 12'), B('2,050 + 410'), B('= 2,460')],
      ['Our answer: 205.', 'Check: 205 × 12.', '205 × 10 = 2,050. 205 × 2 = 410.', '2,050 + 410 = 2,460. It checks!'], 'Times the answer: you get back the number.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['9 is less than 32. Use 92.', false]; var it = ld(928, 32); it.pay = '29!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Check: answer × 15.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 1,560 ÷ 15? Who\'s right?', show: B('1,560 ÷ 15'),
      opts: [{ name: 'Dovid', say: '104: 6 is too small, so write 0.', pic: PIC.dovid }, { name: 'Chaim', say: '14: 15 into 15, then into 60.', pic: PIC.chaim }, { name: 'Eli', say: '140: 1, then 4, then a 0.', pic: PIC.eli }], right: 0,
      why: '15 ÷ 15 = 1. 6 ÷ 15: none, write 0. 60 ÷ 15 = 4. <b>104</b>. Check: 104 × 15 = 1,560. The 0 goes where 6 was too small.', pay: 'Dovid kept the 0!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['How many 18s fit in 135?', true]; PV.ask(sc, ld(1350, 18), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Multiply to check.', true]; PV.ask(sc, I.chk(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five orders: [what, how many baked, a box holds] */
  var ORD = [['Rugelach', 864, 24], ['Mandelbroit', 1350, 18], ['Hamantaschen', 2460, 12], ['Babka slices', 1785, 35], ['Cookies', 3000, 48]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Pack the orders', run: function bigRun(sc) {
    var o = ORD[oi], q = Math.floor(o[1] / o[2]), r = o[1] % o[2]; window.__big = { ask: true }; STAGE.item();
    var it = ld(o[1], o[2], o[0] + ': ' + F(o[1]) + ', ' + o[2] + ' a box.'); it.pay = q + ' boxes' + (r ? ', ' + r + ' left for Zeidy' : '') + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: F(o[1]) + ' ÷ ' + o[2] + ' = ' + q + (r ? ' R ' + r : '') }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five orders for Purim. Box them up.' + (oi ? '<br>' + new Array(oi + 1).join('<span style="display:inline-block;width:26px;height:20px;margin:4px 3px 0 0;background:#c08a4a;border:2px solid #6b4520;border-radius:3px;box-shadow:inset 0 -6px 0 #a5713a" title="a packed order"></span>') + ' <b>' + oi + ' packed</b>' : '')));   /* review upgrade: the packed boxes stack up */
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '1,000 ÷ 25 = 4 ?'),
      opts: ['He stopped before the last digit.', 'He should round 25 up to 30 first.', 'Nothing. It is right.'], right: 0, n: 'stopped early',
      why: '100 ÷ 25 = 4, with the 0 still to bring down. 0 ÷ 25 = 0. 1,000 ÷ 25 = 40. Check: 25 × 40 = 1,000.', pay: 'Every digit gets a place!' }, 'learn', function () {
      PV.ask(sc, ld(1000, 25, 'Fix it. Divide 1,000 ÷ 25.'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 60, max: 5, say: 'What is 4,200 ÷ 70?', show: Q('4,200 ÷ 70 = ?'), why: '420 ÷ 7 = <b>60</b>.' },
      { kind: 'mul2', a: 507, b: 43, n: 21801, say: 'Multiply 507 × 43.', short: '507 × 43', why: '507 × 3 = 1,521. 507 × 40 = 20,280. Add: <b>21,801</b>.' },
      { kind: 'words', places: 9, n: 305020000, say: 'Build it on the chart.', show: '<p class="num" style="text-align:center;font-size:26px">three hundred five million, twenty thousand</p>', short: 'build 305,020,000', why: 'Three hundred five million, twenty thousand is <b>305,020,000</b>.' },
      { kind: 'qr', a: 95, b: 13, q: 7, r: 4, n: '7 R 4', say: 'Divide 95 ÷ 13. What is left?', short: '95 ÷ 13', why: '13 × 7 = 91. 4 left: <b>7 R 4</b>.' },
      I.four()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Guess, times, take away, <em>bring down</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your Purim orders', home: 'A family drives 1,512 miles in 14 days. How far each day, the same each day?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: ['/pics/m2-cut-wrapped-box.webp'], size: 4.5, n: 13, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (i) { return [27 + i * 4.1, 94, 0]; }) } },   /* packed boxes along the front of the table */
    shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.plate, PIC.plateAlt]], id: 'g5-div6b', skill: 'I can do long division by a 2-digit number, one place at a time.', builds: 'Guessing each digit with tens, and long division by 1 digit', grower: { label: 'Boxes packed', slots: 40 }, screens: S }); });
})();
