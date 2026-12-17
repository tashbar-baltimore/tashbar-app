/* v2/app/g4-math/afr5.js: Level 4 Math, add and take away fractions and mixed numbers with the same bottom
   (program.json Level 4 "Add and subtract fractions and mixed numbers", MATH.FRAC.L05.02; 4.NF.B.3a, c, d).
   I can add and take away fractions with the same bottom, and mixed numbers. Builds on g4-math/mix5 (mixed numbers and fractions) and efr5.
   Story: baking for Shabbos with Zeidy; the recipe is in cups, and the boys measure with a 1/4 cup, a 1/3 cup and a 1/8 cup.
   Model: fraction bars (same size pieces: count them) and trays for sums past 1. The bottom names the size of a piece, so it stays.
   Kinds: pad (the top of a sum or a difference; break a fraction into two parts; take away from a mixed number by changing it to a fraction first),
   pick (the sum: the answer, the bottoms added, the tops taken away; mixed numbers: the answer, the bottoms added, one whole off), trays (shade a sum), who.
   Every story is worked from its words alone (MISTAKES 5): 'in all' adds, 'left' takes away, and the numbers on the screen are the numbers in the story.
   Two-right test: every pick decoy is checked by its value and never equals the answer; sums that pass 1 are asked as a fraction (?/b), never both ways.
   Mistake met head-on: adding the bottoms too (2/5 + 1/5 = 3/10). Big moment: five steps of Zeidy's recipe. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-frac0503-today.webp', alt: 'A boy scoops flour with a small measuring cup into a big bowl while his friend holds the flour bag',
    end: '/pics/core-f-l0306-today.webp', ealt: 'A boy and his grandfather take a tray of cupcakes from the oven, with two challahs on the table',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', eli: '/pics/core-f-cast-eli.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var box = function (s) { return '<div style="text-align:center">' + s + '</div>'; };
  var mn = function (w, a, b) { return '<span style="display:inline-flex;align-items:center;gap:4px;vertical-align:middle">' + (w ? w : '') + (a ? '<span style="display:inline-flex;flex-direction:column;font-size:.62em;line-height:1.05;text-align:center"><span style="border-bottom:3px solid currentColor;padding:0 2px">' + a + '</span><span>' + b + '</span></span>' : '') + '</span>'; };
  var mt = function (w, a, b) { return w + ' and ' + a + '/' + b; };
  var big = function (h) { return '<div class="num" style="text-align:center;font-size:34px">' + h + '</div>'; };
  var bars = function (rows) { return '<div class="fbars">' + rows.map(function (r) { return '<div class="fbrow"><span class="fbl">' + r[0] + '/' + r[1] + '</span><div class="fbar">' + PV.fbarH(r[1], r[0]) + '</div></div>'; }).join('') + '</div>'; };
  var BOT = [4, 5, 6, 8, 10, 12];
  var val = function (x) { return x[0] + x[1] / x[2]; };
  var I = {
    add: function () { var b = PV.pick(BOT), a = R(1, b - 2), c = R(1, b - 1 - a), n = a + c;
      return { kind: 'pad', n: n, max: 2, say: 'Add. The pieces are the same size.', show: big(a + '/' + b + ' + ' + c + '/' + b + ' = ?/' + b), short: a + '/' + b + ' + ' + c + '/' + b,
        why: a + ' pieces and ' + c + ' more: ' + n + ' pieces. The bottom stays: <b>' + n + '/' + b + '</b>.' }; },
    sub: function () { var b = PV.pick(BOT), a = R(2, b - 1), c = R(1, a - 1), n = a - c;
      return { kind: 'pad', n: n, max: 2, say: 'Take away. The bottom stays.', show: big(a + '/' + b + ' − ' + c + '/' + b + ' = ?/' + b), short: a + '/' + b + ' − ' + c + '/' + b,
        why: a + ' pieces, take away ' + c + ': ' + n + ' pieces. <b>' + n + '/' + b + '</b>.' }; },
    /* the sum, picked: the answer, the bottoms added too, the tops taken away (all different values) */
    pick: function () { var b = PV.pick([5, 6, 8, 10]), a = R(2, b - 2), c = R(1, b - 1 - a); if (c === a) c = a > 1 ? a - 1 : a + 1; if (a + c >= b) c = 1;
      var n = a + c, opts = [[n, b], [n, 2 * b], [Math.abs(a - c), b]].filter(function (x, i, A) { return x[0] >= 1 && A.findIndex(function (y) { return y[0] * x[1] === x[0] * y[1]; }) === i; });
      if (opts.length < 3) opts.push([n + 1, b]);
      return { kind: 'pick', say: 'Add. Which one is right?', show: big(a + '/' + b + ' + ' + c + '/' + b), opts: opts.map(function (x) { return x[0] + '/' + x[1]; }), right: 0, n: n + '/' + b, short: 'pick ' + a + '/' + b + ' + ' + c + '/' + b,
        why: 'Add the tops: ' + a + ' + ' + c + ' = ' + n + '. The pieces stay the same size: <b>' + n + '/' + b + '</b>.' }; },
    /* a sum past 1, shaded on trays */
    shade: function () { var b = PV.pick([3, 4, 6]), a = R(2, b - 1), c = R(b - a + 1, b - 1), n = a + c;   /* past 1 whole, never exactly 1 */
      return { kind: 'trays', b: b, w: 2, n: n, say: 'Shade ' + a + '/' + b + ' + ' + c + '/' + b + '.', show: big(a + '/' + b + ' + ' + c + '/' + b), short: 'shade ' + a + '/' + b + ' + ' + c + '/' + b,
        why: a + ' + ' + c + ' = ' + n + ' pieces: <b>' + n + '/' + b + '</b>. That is ' + mt(1, n - b, b) + '.' }; },
    /* break a fraction into two parts */
    split: function () { var b = PV.pick(BOT), a = R(3, b - 1), c = R(1, a - 1), n = a - c;
      return { kind: 'pad', n: n, max: 2, say: 'Break it into two parts.', show: big(a + '/' + b + ' = ' + c + '/' + b + ' + ?/' + b), short: a + '/' + b + ' = ' + c + '/' + b + ' + ?',
        why: c + ' + ' + n + ' = ' + a + ', so <b>' + n + '/' + b + '</b>.' }; },
    /* mixed numbers: add wholes, add pieces (no regroup); pick the answer, the bottoms added, a whole off */
    mixAdd: function () { var b = PV.pick([3, 4, 5, 6, 8]), a = R(1, b - 2), c = R(1, b - 1 - a), w1 = R(1, 3), w2 = R(1, 3), W = w1 + w2, n = a + c,
        cand = [[W, n, b], [W, n, 2 * b], [W + 1, n, b], [W - 1, n, b]], opts = [];
      cand.forEach(function (x) { if (opts.length < 3 && x[0] >= 1 && !opts.some(function (y) { return Math.abs(val(y) - val(x)) < 1e-9; })) opts.push(x); });
      return { kind: 'pick', say: 'Add the mixed numbers.', show: big(mn(w1, a, b) + ' + ' + mn(w2, c, b)), opts: opts.map(function (x) { return mn(x[0], x[1], x[2]); }), right: 0, n: mt(W, n, b), short: mt(w1, a, b) + ' + ' + mt(w2, c, b),
        why: 'Wholes: ' + w1 + ' + ' + w2 + ' = ' + W + '. Pieces: ' + a + '/' + b + ' + ' + c + '/' + b + ' = ' + n + '/' + b + '. <b>' + mt(W, n, b) + '</b>.' }; },
    /* take away from a mixed number when the top is too small: change it to a fraction first */
    regroup: function () { var b = PV.pick([3, 4, 5, 6, 8]), w = R(1, 2), a = R(1, b - 2), c = R(a + 1, b - 1), N = w * b + a, n = N - c;
      return { kind: 'pad', n: n, max: 2, say: 'Change it to a fraction first. Then take away.', show: big(mn(w, a, b) + ' − ' + c + '/' + b + ' = ?/' + b), short: mt(w, a, b) + ' − ' + c + '/' + b,
        why: mt(w, a, b) + ' = ' + N + '/' + b + '. ' + N + ' − ' + c + ' = ' + n + '. <b>' + n + '/' + b + '</b>.' }; },
    /* a cup story, worked from its words */
    story: function (what) { var T = { sugar: 8, oil: 4, water: 3, honey: 8 }, w = what || PV.pick(Object.keys(T)), t = [w, T[w]], b = t[1], add = R(0, 1), a = add ? R(1, b - 2) : R(2, b - 1), c = add ? R(1, b - 1 - a) : R(1, a - 1), n = add ? a + c : a - c;   /* in all stays under 1 cup */
      return { kind: 'pad', n: n, max: 2, say: add ? PV.pick(['Avi pours ' + a + '/' + b + ' cup of ' + t[0] + '. Then ' + c + '/' + b + ' cup more. How much in all?', 'The bowl has ' + a + '/' + b + ' cup of ' + t[0] + '. Avi adds ' + c + '/' + b + ' cup. How much now?'])
          : PV.pick(['The cup has ' + a + '/' + b + ' cup of ' + t[0] + '. Avi uses ' + c + '/' + b + ' cup. How much is left?', 'The cup has ' + a + '/' + b + ' cup of ' + t[0] + '. Avi pours out ' + c + '/' + b + ' cup. How much now?']),
        show: big('?/' + b + ' cup'), short: (add ? a + '/' + b + ' + ' + c + '/' + b : a + '/' + b + ' − ' + c + '/' + b) + ' cup',
        why: (add ? a + ' + ' + c : a + ' − ' + c) + ' = ' + n + ' pieces: <b>' + n + '/' + b + ' cup</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: add and take away', n: 6, gen: function (k) { return [I.add, I.sub, I.pick, I.add, I.split, I.sub][k](); } },
    { name: 'Level 2: past 1, and stories', n: 6, gen: function (k) { return [I.shade, I.story, I.add, I.pick, I.story, I.split][k](); } },
    { name: 'Level 3: mixed numbers', n: 6, gen: function (k) { return [I.mixAdd, I.regroup, I.story, I.mixAdd, I.sub, I.regroup][k](); } }
  ];
  var checkSet = function () { return [I.add(), I.sub(), I.pick(), I.story(), I.mixAdd(), I.regroup()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Baking with Zeidy', run: function (sc) {
    PV.show(sc, STAGE.say('Baking for Shabbos with <em>Zeidy</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The recipe is in cups.</p><p>We only have small cups.</p><p>We must add them up!</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Baking with Zeidy', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'One 1/4 cup, then one more. How much flour?', show: bars([[1, 4], [1, 4]]), opts: ['2/4 cup', '2/8 cup', '1/8 cup'], right: 0, n: '2/4 cup',
      why: 'Two pieces of 1/4: <b>2/4 cup</b>. Not 2/8: the pieces did not get smaller!', pay: '2/4!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 11, max: 2, say: 'Warm-up! Change it to a fraction.', show: big(mn(2, 3, 4) + ' = ?/4'), short: '2 and 3/4', why: '2 × 4 = 8. 8 + 3 = <b>11</b>. 11/4.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'fcmp', bare: true, a1: 1, b1: 2, a2: 3, b2: 8, n: '>', say: 'Warm-up! Compare. Tap <, = or >.', short: '1/2 ? 3/8', why: '1/2 = 4/8, and 4/8 is more than 3/8. <b>1/2 &gt; 3/8</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: add', run: function (sc) {
    G4.worked(sc, 'Add <em>2/8 + 3/8</em>.', [bars([[2, 8], [3, 8]]), bars([[2, 8], [3, 8]]), bars([[5, 8]])],
      ['Both are eighths: same size pieces.', 'Count the pieces: 2 + 3 = 5.', 'Still eighths: 5/8.'], 'Add the tops. <b>The bottom stays.</b>');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: take away', run: function (sc) {
    G4.worked(sc, 'Take away <em>7/10 − 3/10</em>.', [bars([[7, 10]]), bars([[7, 10]]), bars([[4, 10]])],
      ['7 pieces of tenths.', 'Take away 3 pieces: 7 − 3 = 4.', 'The pieces are still tenths: 4/10.'], 'Take away the tops. <b>The bottom stays.</b>');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: mixed numbers', run: function (sc) {
    G4.worked(sc, 'Add <em>1 and 2/5 + 2 and 1/5</em>.', [box(big(mn(1, 2, 5) + ' + ' + mn(2, 1, 5))), box(big(mn(1, 2, 5) + ' + ' + mn(2, 1, 5))), box(big('= ' + mn(3, 3, 5)))],
      ['Add the wholes: 1 + 2 = 3.', 'Add the pieces: 2/5 + 1/5 = 3/5.', 'Put them together: 3 and 3/5.'], 'Wholes with wholes. <b>Pieces with pieces.</b>');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: not enough pieces', run: function (sc) {
    G4.worked(sc, 'Take away <em>2 and 1/4 − 3/4</em>.', [box(big(mn(2, 1, 4) + ' − 3/4')), box(big('9/4 − 3/4')), box(big('9/4 − 3/4 = 6/4'))],
      ['1/4 is less than 3/4. Not enough pieces!', 'Change 2 and 1/4 to fourths: 9/4.', 'Now take away: 9 − 3 = 6. 6/4.'], 'Not enough pieces? <b>Change it to a fraction first.</b>');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the pieces. The bottom stays.', true]; PV.ask(sc, I.add(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Do the pieces change size?', true];
    PV.ask(sc, { kind: 'who', say: '3/8 + 2/8 = ? Who\'s right?', show: bars([[3, 8], [2, 8]]),
      opts: [{ name: 'Avi', say: '5/16', pic: PIC.avi }, { name: 'Chaim', say: '5/8', pic: PIC.chaim }, { name: 'Eli', say: '1/8', pic: PIC.eli }], right: 1,
      why: '3 eighths and 2 more eighths: <b>5/8</b>. Avi added the bottoms too. Eli took away.', pay: 'Chaim kept the eighths!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Does the cup get more or less?', true]; PV.ask(sc, I.story(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Wholes with wholes, pieces with pieces.', true]; PV.ask(sc, I.mixAdd(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five steps of the recipe */
  var REC = [
    ['Flour', function () { var it = { kind: 'pad', n: 3, max: 1, say: 'Flour: 1/4 cup, three times. How much?', show: big('1/4 + 1/4 + 1/4 = ?/4 cup'), short: 'flour 3/4', why: '1 + 1 + 1 = 3 pieces: <b>3/4 cup</b>.' }; return it; }],
    ['Sugar', function () { return I.story('sugar'); }],
    ['Oil', function () { var it = I.sub(); it.say = 'Oil. Take away. The bottom stays.'; return it; }],
    ['Two batches', function () { var it = I.mixAdd(); it.say = 'Two batches. Add the mixed numbers.'; return it; }],
    ['Raisins', function () { var it = I.regroup(); it.say = 'Raisins. Change it to a fraction. Then take away.'; return it; }]
  ], ri = 0;
  S.push({ id: 'big', sec: 'build', label: 'Zeidy\'s recipe', run: function bigRun(sc) {
    var o = REC[ri], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five steps of the recipe.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': in the bowl!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short) }); ri++; if (ri < REC.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 2/5 + 1/5 = 3/10. What went wrong?', show: '<div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div style="min-width:240px">' + bars([[2, 5], [1, 5]]) + '</div></div>',
      opts: ['He added the bottoms. The pieces stay fifths.', 'He should multiply the tops.', 'Fifths cannot be added.'], right: 0, n: 'added the bottoms',
      why: 'Fifths plus fifths are still fifths. 2 + 1 = 3, so 3/5. 3/10 is even less than 2/5!', pay: 'The bottom stays!' }, 'learn', function () {
      var it = { kind: 'pad', n: 3, max: 1, say: 'Fix it. 2/5 + 1/5 = ?/5.', show: big('2/5 + 1/5 = ?/5'), short: '2/5 + 1/5', why: '2 + 1 = 3: <b>3/5</b>.' }; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 2, max: 1, say: 'How many whole trays does 9/4 fill?', show: big('9/4'), short: 'wholes in 9/4', why: '4 × 2 = 8, and 1 is left: <b>2</b> whole trays.' },
      { kind: 'pick', say: 'What kind of triangle has 3 equal sides?', opts: ['Equilateral', 'Scalene', 'Obtuse'], right: 0, n: 'equilateral', short: '3 equal sides', why: 'All 3 sides equal: <b>equilateral</b>.' },
      I.add(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 9, max: 2, say: 'Find the missing top.', show: G4.big('3/4 = ?/12'), short: '3/4 = ?/12', why: '4 × 3 = 12, so 3 × 3 = <b>9</b>.' },
      I.regroup()
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Add or take away the tops. <em>The bottom stays.</em>', pic: PIC.end, alt: PIC.ealt, title: 'Your Shabbos baking', home: 'Use a 1/4 cup at home. How many make 1 cup?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-afr5', skill: 'I can add and take away fractions with the same bottom, and mixed numbers.', builds: 'Mixed numbers and fractions (Level 4, mixed numbers)', grower: { label: 'Cups of flour', slots: 40 }, screens: S }); });
})();
