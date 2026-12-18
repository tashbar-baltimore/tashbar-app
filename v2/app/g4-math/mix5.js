/* v2/app/g4-math/mix5.js: Level 4 Math, mixed numbers: change between a mixed number and a fraction bigger than 1, and find it on the line
   (program.json Level 4 "Mixed numbers", MATH.FRAC.L05.03; 4.NF.B.3b-c).
   I can change a mixed number to a fraction and a fraction to a mixed number. Builds on g3-math/frac3c (4/4 = 1, 8/4 = 2: wholes as fractions) and g4-math/efr5.
   Story: Friday morning at the bakery; the challah trays are cut in pieces, and every order says how many trays.
   Model: challah trays cut in equal pieces (`trays`): a full tray is 1 whole, the last tray is part full; the number line past 1 (`fline`, wn).
   A mixed number is shown with a small stacked fraction (2 and 3/4), never '2 3/4' on one line, which reads like 23/4; the voice says 'and'.
   Kinds: trays (shade a mixed number), pad (the fraction's top; how many whole trays), pick (the mixed number: the answer, the remainder as the whole,
   and one whole off), fline (tap the mixed number on a line past 1), findall (tap every one equal to ...), who.
   Two-right test: every pick decoy and every wrong tap card is checked by its value (top × bottom); a decoy never equals the answer.
   Mistake met head-on: 2 and 3/4 = 5/4 (the 2 wholes counted as 2 pieces). Big moment: five bakery orders. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-c45-p-bakery.webp', alt: 'Friday morning in a kosher bakery',
    end: '/pics/challah-on-shabbos-tray.webp', ealt: 'A big braided challah with sesame seeds on a silver challah tray',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', eli: '/pics/core-f-cast-eli.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var box = function (s) { return '<div style="text-align:center">' + s + '</div>'; };
  var mix = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  /* a mixed number, with its fraction small and stacked; mt: the same in words for the voice */
  var mn = function (w, a, b) { return '<span style="display:inline-flex;align-items:center;gap:4px;vertical-align:middle">' + (w ? w : '') + (a ? '<span style="display:inline-flex;flex-direction:column;font-size:.62em;line-height:1.05;text-align:center"><span style="border-bottom:3px solid currentColor;padding:0 2px">' + a + '</span><span>' + b + '</span></span>' : '') + '</span>'; };
  var mt = function (w, a, b) { return w + ' and ' + a + '/' + b; };
  var big = function (h) { return '<div class="num" style="text-align:center;font-size:44px">' + h + '</div>'; };
  /* trays drawn still (for teaching): w + 1 trays of b pieces, n shaded */
  var trayPic = function (b, n, t) { t = t || Math.ceil(n / b); var h = '<div class="fbars">';
    for (var i = 0; i < t; i++) { var k = Math.max(0, Math.min(b, n - i * b)); h += '<div class="fbrow"><span class="fbl">' + (i + 1) + '</span><div class="fbar">' + PV.fbarH(b, k) + '</div></div>'; }
    return h + '</div>'; };
  var one = function () { var b = PV.pick([2, 3, 4, 6, 8]), w = R(1, 3), a = R(1, b - 1); return [w, a, b]; };
  var I = {
    shade: function (m) { m = m || one(); if (m[2] > 6) m[2] = PV.pick([3, 4, 6]), m[1] = R(1, m[2] - 1); var w = m[0], a = m[1], b = m[2], n = w * b + a;
      return { kind: 'trays', b: b, w: w + 1, n: n, say: 'Shade ' + mt(w, a, b) + ' trays.', show: big(mn(w, a, b)), short: 'shade ' + mt(w, a, b),
        why: w + ' full tray' + (w > 1 ? 's' : '') + ' and ' + a + ' more piece' + (a > 1 ? 's' : '') + ': <b>' + n + '/' + b + '</b>.' }; },
    toImp: function (m) { m = m || one(); var w = m[0], a = m[1], b = m[2], n = w * b + a;
      return { kind: 'pad', n: n, max: 2, say: 'Change it to a fraction. Find the top.', show: big(mn(w, a, b) + ' = ?/' + b), short: mt(w, a, b) + ' = ?/' + b,
        why: w + ' whole' + (w > 1 ? 's' : '') + ' = ' + w + ' × ' + b + ' = ' + w * b + ' pieces. Plus ' + a + ': <b>' + n + '/' + b + '</b>.' }; },
    whole: function (m) { m = m || one(); var w = m[0], a = m[1], b = m[2], n = w * b + a;
      return { kind: 'pad', n: w, max: 1, say: 'How many whole trays does it fill?', show: big(n + '/' + b), short: 'wholes in ' + n + '/' + b,
        why: 'Each tray holds ' + b + '. ' + b + ' × ' + w + ' = ' + w * b + ', and ' + a + ' are left: <b>' + w + '</b> whole tray' + (w > 1 ? 's' : '') + '.' }; },
    /* the mixed number: right, the remainder and the wholes swapped, one whole more or less; all different values */
    toMix: function (m) { m = m || one(); var w = m[0], a = m[1], b = m[2], n = w * b + a, val = function (x) { return x[0] * x[2] + x[1]; },
        c = [[a, w, b], [w + 1, a, b], [w - 1, a, b], [w, b - a, b], [w + 2, a, b]].filter(function (x) { return x[0] >= 1 && x[1] >= 1 && x[1] < b && val(x) !== n; }), d = [];
      mix(c).forEach(function (x) { if (d.length < 2 && !d.some(function (y) { return val(y) === val(x); })) d.push(x); });
      return { kind: 'pick', say: 'Change ' + n + '/' + b + ' to a mixed number.', show: big(n + '/' + b), opts: [mn(w, a, b)].concat(d.map(function (x) { return mn(x[0], x[1], x[2]); })), right: 0, n: mt(w, a, b), short: n + '/' + b,
        why: 'How many ' + b + 's in ' + n + '? ' + w + ', with ' + a + ' left: <b>' + mt(w, a, b) + '</b>.' }; },
    line: function () { var b = PV.pick([2, 3, 4]), wn = b === 4 ? 2 : 3, w = R(1, wn - 1), a = R(1, b - 1), n = w * b + a;
      return { kind: 'fline', mode: 'place', d: b, wn: wn, a: n, say: 'Tap ' + mt(w, a, b) + ' on the line.', show: big(mn(w, a, b)), short: 'line ' + mt(w, a, b),
        why: 'Go to ' + w + ', then ' + a + ' more jump' + (a > 1 ? 's' : '') + ' of 1/' + b + ': <b>' + n + '/' + b + '</b>.' }; },
    /* tap every one equal to w and a/b: its fraction, the same in smaller pieces, and the mixed number with an equal fraction; traps by value */
    tap: function () { var b = PV.pick([2, 3, 4]), w = R(1, 2), a = R(1, b - 1), n = w * b + a, V = n / b,
        right = [[0, n, b], [0, 2 * n, 2 * b], [w, 2 * a, 2 * b]],
        traps = [[0, w + a, b], [0, n + 1, b], [w + 1, a, b], [0, n, 2 * b], [a, w, b], [w, a, b + 1]].filter(function (x) { return x[1] >= 1 && Math.abs(x[0] + x[1] / x[2] - V) > 1e-9 && !(x[0] >= 1 && x[1] >= x[2]); }),
        all = mix(right.concat(mix(traps).slice(0, 3))), card = function (x) { return '<span class="num">' + (x[0] ? mn(x[0], x[1], x[2]) : x[1] + '/' + x[2]) + '</span>'; },
        ok = function (x) { return Math.abs(x[0] + x[1] / x[2] - V) < 1e-9; };
      return { kind: 'findall', say: 'Tap every one equal to ' + mt(w, a, b) + '.', show: big(mn(w, a, b)), cards: all.map(card), find: all.filter(ok).map(card), n: n + '/' + b, short: 'tap = ' + mt(w, a, b),
        why: mt(w, a, b) + ' = ' + n + '/' + b + ' = ' + 2 * n + '/' + 2 * b + ' = ' + mt(w, 2 * a, 2 * b) + '.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: trays and wholes', n: 6, gen: function (k) { return [I.shade, I.whole, I.toImp, I.shade, I.whole, I.toImp][k](); } },
    { name: 'Level 2: change it', n: 6, gen: function (k) { return [I.toMix, I.toImp, I.line, I.toMix, I.toImp, I.line][k](); } },
    { name: 'Level 3: same amount, new name', n: 6, gen: function (k) { return [I.tap, I.toMix, I.toImp, I.line, I.tap, I.toMix][k](); } }
  ];
  var checkSet = function () { return [I.shade(), I.toImp(), I.whole(), I.toMix(), I.line(), I.toImp()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The bakery', run: function (sc) {
    PV.show(sc, STAGE.say('Friday morning at the <em>bakery</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Challah comes on trays.</p><p>Each tray is cut in 4.</p><p>Orders are not always whole trays!</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The bakery', run: function (sc) {
    PV.ask(sc, { kind: 'trays', b: 4, w: 2, n: 6, say: 'Shade 6/4 trays. Each tray has 4 pieces.', short: 'shade 6/4', why: 'One full tray and 2 more pieces. <b>6/4</b> is more than 1 tray!', pay: '6/4!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 2, max: 1, say: 'Warm-up! 8/4 is how many wholes?', show: big('8/4 = ?'), short: '8/4', why: 'Each whole is 4/4. 8 pieces make <b>2</b> wholes.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Warm-up! Find the missing top.', show: big('3/4 = ?/8'), short: '3/4 = ?/8', why: '4 × 2 = 8, so 3 × 2 = <b>6</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: more than 1', run: function (sc) {
    G4.worked(sc, 'Some fractions are <em>more than 1</em>.', [trayPic(4, 7), trayPic(4, 7), box(big('7/4 = ' + mn(1, 3, 4)))],
      ['7 pieces. Each tray holds 4.', 'That is 1 full tray and 3 more.', '1 and 3/4 is a mixed number.'], 'A whole number and a fraction: a <b>mixed number</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: to a fraction', run: function (sc) {
    G4.worked(sc, 'Change <em>2 and 3/4</em> to a fraction.', [box(big(mn(2, 3, 4))), trayPic(4, 11), box(big(mn(2, 3, 4) + ' = 11/4'))],
      ['2 wholes = 2 × 4 = 8 pieces.', 'Plus 3 more pieces.', '8 + 3 = 11. So 11/4.'], 'Wholes times the bottom, <b>plus the top</b>.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: to a mixed number', run: function (sc) {
    G4.worked(sc, 'Change <em>11/4</em> to a mixed number.', [box(big('11/4')), trayPic(4, 11), box(big('11/4 = ' + mn(2, 3, 4)))],
      ['How many 4s fit in 11?', '2 full trays use 8. 3 are left.', '2 wholes and 3/4.'], 'Fill whole trays. The left over is the <b>fraction</b>.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill whole trays first.', true]; PV.ask(sc, I.shade([1, 2, 3]), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['How many 4s fit in 11?', true];
    PV.ask(sc, { kind: 'who', say: 'Change 11/4 to a mixed number. Who\'s right?', show: big('11/4'),
      opts: [{ name: 'Avi', say: mn(2, 3, 4), pic: PIC.avi }, { name: 'Eli', say: mn(3, 2, 4), pic: PIC.eli }, { name: 'Chaim', say: mn(1, 1, 4), pic: PIC.chaim }], right: 0,
      why: '4 × 2 = 8, and 3 are left: <b>2 and 3/4</b>. Eli swapped the 2 and the 3. Chaim took only 1 whole and 1 piece.', pay: 'Avi filled 2 whole trays!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Wholes times the bottom, plus the top.', true]; PV.ask(sc, I.toImp([3, 1, 2]), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Go to the whole number first.', true]; PV.ask(sc, I.line(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five bakery orders */
  var ORD = [
    ['The Katz order', function () { var it = I.shade([2, 1, 3]); it.say = 'The Katz family wants 2 and 1/3 trays. Shade it.'; return it; }],
    ['The Levi order', function () { var it = I.toImp(); it.say = 'The Levi order. Write it as a fraction.'; return it; }],
    ['Kiddush order', function () { var it = I.whole(); it.say = 'The shul kiddush. How many full trays?'; return it; }],
    ['The Stern order', function () { var it = I.toMix(); it.say = 'The Stern order. Which mixed number is it?'; return it; }],
    ['Last order', function () { var it = I.line(); it.say = 'The delivery stop. ' + it.say; return it; }]
  ], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Bakery orders', run: function bigRun(sc) {
    var o = ORD[oi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five orders for Friday.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': ready!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 2 and 3/4 is 5/4. What went wrong?', show: '<div style="display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover">' + big(mn(2, 3, 4) + ' = 5/4 ?') + '</div>',
      opts: ['He counted 2 whole trays as 2 pieces.', 'He should take away 2, not add it.', 'A mixed number cannot be a fraction.'], right: 0, n: 'wholes as pieces',
      why: '2 whole trays are 8 pieces, not 2. 8 + 3 = 11, so 11/4.', pay: '2 wholes = 8/4!' }, 'learn', function () {
      var it = I.toImp([2, 3, 4]); it.say = 'Fix it. Find the top.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 12, max: 2, say: 'Find the missing top.', show: G4.big('2/3 = ?/18'), short: '2/3 = ?/18', why: '3 × 6 = 18, so 2 × 6 = <b>12</b>.' },
      { kind: 'pad', n: 1, max: 1, say: 'A kite: how many lines of symmetry?', show: G4.big('a kite'), short: 'kite symmetry', why: 'Fold it from the top point to the bottom point: <b>1</b>.' },
      I.toImp(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 125, max: 3, say: 'Two angles side by side: 80° and 45°. The whole?', show: G4.big('80° + 45° = ?'), short: '80 + 45', why: '80 + 45 = <b>125°</b>.' },
      I.toMix()
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Fill whole trays. The left over is the <em>fraction</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your bakery orders', home: 'Cut 2 slices of bread in halves. How many halves? Say it two ways.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-mix5', skill: 'I can change a mixed number to a fraction and a fraction to a mixed number.', builds: 'Wholes as fractions, like 8/4 = 2 (Level 3), and equal fractions', grower: { label: 'Challah trays', slots: 40 }, screens: S }); });
})();
