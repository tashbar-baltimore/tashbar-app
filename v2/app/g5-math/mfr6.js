/* v2/app/g5-math/mfr6.js: Level 5 Math, multiply fractions (program.json Level 5 "Multiply fractions"; 5.NF.B.4, 5).
   I can multiply fractions: tops times tops, bottoms times bottoms. Builds on g5-math/ufr6 (fractions with different bottoms) and g4-math/efr5 (equal fractions).
   RULES 18: the standard rule is the method. A cut bar is shown once, in teach 1, as the reason that 'of' means times; it is never checked.
   A whole number is the whole over 1. 'Simplest form': divide the top and the bottom by the same number (efr5's equal fractions, backwards).
   Story: pizza for the class siyum (the boys order, cut and share).
   Kinds: pad (the top of a product with its bottom shown; the bottom with its top shown; a whole times a fraction; a fraction of a number;
   a product in simplest form with its bottom shown), pick (the product: the answer, tops and bottoms added, tops times tops over bottoms added;
   more than, less than or the same as the whole number: each of the three is right somewhere: a fraction under 1, equal to 1, over 1), who.
   Two-right test: every pad shows the other half of the answer, so one number is right; every pick decoy is checked by its value (chkl5a.js).
   Mistake met head-on: "times always makes it bigger" (1/2 × 8 = 16). Big moment: five pizza orders for the siyum. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-frac0501-today.webp', alt: 'A boy cuts a pizza into smaller slices while his friend watches, next to another pizza already cut into slices',
    end: '/pics/cheese-pizza-basil.webp', ealt: 'A round pizza with tomato sauce, cheese and green basil leaves',
    shmuli: '/pics/core-f-cast-shmuli.webp', avi: '/pics/core-f-cast-avi.webp', eli: '/pics/core-f-cast-eli.webp' };
  var box = function (s) { return '<div style="text-align:center">' + s + '</div>'; };
  var big = function (h) { return '<div class="num" style="text-align:center;font-size:34px">' + h + '</div>'; };
  var bars = function (rows) { return '<div class="fbars">' + rows.map(function (r) { return '<div class="fbrow"><span class="fbl">' + r[0] + '/' + r[1] + '</span><div class="fbar">' + PV.fbarH(r[1], r[0]) + '</div></div>'; }).join('') + '</div>'; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var top = function (b) { var a; do { a = R(1, b - 1); } while (gcd(a, b) !== 1); return a; };   /* a top in lowest terms */
  var BOT = [2, 3, 4, 5, 6, 8];
  var two = function () { var b = PV.pick(BOT), d = PV.pick(BOT); return [top(b), b, top(d), d]; };
  var I = {
    /* tops times tops: the bottom is shown */
    mulT: function () { var f = two(), a = f[0], b = f[1], c = f[2], d = f[3];
      return { kind: 'pad', n: a * c, max: 2, say: 'Multiply. Tops times tops.', show: big(a + '/' + b + ' × ' + c + '/' + d + ' = ?/' + (b * d)), short: a + '/' + b + ' × ' + c + '/' + d,
        why: 'Tops: ' + a + ' × ' + c + ' = <b>' + (a * c) + '</b>. Bottoms: ' + b + ' × ' + d + ' = ' + (b * d) + '. ' + (a * c) + '/' + (b * d) + '.' }; },
    /* bottoms times bottoms: the top is shown */
    mulB: function () { var f = two(), a = f[0], b = f[1], c = f[2], d = f[3];
      return { kind: 'pad', n: b * d, max: 2, say: 'Multiply. Bottoms times bottoms.', show: big(a + '/' + b + ' × ' + c + '/' + d + ' = ' + (a * c) + '/?'), short: a + '/' + b + ' × ' + c + '/' + d,
        why: 'Bottoms: ' + b + ' × ' + d + ' = <b>' + (b * d) + '</b>. Tops: ' + a + ' × ' + c + ' = ' + (a * c) + '. ' + (a * c) + '/' + (b * d) + '.' }; },
    /* a whole number times a fraction: the whole over 1 */
    whole: function () { var b = PV.pick(BOT), a = top(b), w = R(2, 9);
      return { kind: 'pad', n: w * a, max: 2, say: 'Multiply. The whole number is over 1.', show: big(w + ' × ' + a + '/' + b + ' = ?/' + b), short: w + ' × ' + a + '/' + b,
        why: w + ' = ' + w + '/1. Tops: ' + w + ' × ' + a + ' = ' + (w * a) + '. Bottoms: 1 × ' + b + ' = ' + b + '. <b>' + (w * a) + '/' + b + '</b>.' }; },
    /* a fraction of a number that the bottom goes into */
    of: function () { var b = PV.pick([2, 3, 4, 5, 6, 8]), a = top(b), N = b * R(2, 6);
      return { kind: 'pad', n: N / b * a, max: 2, say: 'What is it? Of means times.', show: big(a + '/' + b + ' of ' + N + ' = ?'), short: a + '/' + b + ' of ' + N, res: String(N / b * a),
        why: N + ' ÷ ' + b + ' = ' + (N / b) + '. ' + (N / b) + ' × ' + a + ' = <b>' + (N / b * a) + '</b>.' }; },
    /* the product picked: the answer; tops and bottoms added; tops times tops over bottoms added (all different values) */
    pick: function () { var f = two(), a = f[0], b = f[1], c = f[2], d = f[3], n = [a * c, b * d], cand = [n, [a + c, b + d], [a * c, b + d], [a * d, b * c], [a * c + 1, b * d]], opts = [];
      cand.forEach(function (x) { if (opts.length < 3 && !opts.some(function (y) { return y[0] * x[1] === x[0] * y[1]; })) opts.push(x); });
      return { kind: 'pick', say: 'Multiply. Which one is right?', show: big(a + '/' + b + ' × ' + c + '/' + d), opts: opts.map(function (x) { return x[0] + '/' + x[1]; }), right: 0, n: n[0] + '/' + n[1], short: 'pick ' + a + '/' + b + ' × ' + c + '/' + d,
        why: 'Tops: ' + a + ' × ' + c + ' = ' + n[0] + '. Bottoms: ' + b + ' × ' + d + ' = ' + n[1] + '. <b>' + n[0] + '/' + n[1] + '</b>.' }; },
    /* more, less or the same: a fraction under 1 makes it less, equal to 1 the same, over 1 more */
    size: function () { var w = R(4, 12), k = R(0, 2), b = PV.pick([2, 3, 4, 5]), a = k === 0 ? top(b) : k === 1 ? b : b + top(b);
      var ans = ['Less than ' + w, 'The same as ' + w, 'More than ' + w][k];
      return { kind: 'pick', say: 'Is it more or less than ' + w + '?', show: big(a + '/' + b + ' × ' + w), opts: ['Less than ' + w, 'More than ' + w, 'The same as ' + w], right: [0, 2, 1][k], n: ans, short: 'size ' + a + '/' + b + ' × ' + w, keep: true,
        why: a + '/' + b + (k === 0 ? ' is less than 1. Times less than 1 makes it <b>less</b>.' : k === 1 ? ' is 1 whole. Times 1 keeps it <b>the same</b>.' : ' is more than 1. Times more than 1 makes it <b>more</b>.') }; },
    /* a product in simplest form: the bottom is shown */
    simp: function () { var P = [[2, 3, 3, 4], [1, 2, 2, 3], [3, 4, 2, 5], [2, 5, 5, 6], [1, 2, 4, 5], [3, 8, 2, 3], [4, 5, 1, 2], [2, 3, 3, 8], [5, 6, 3, 5], [3, 4, 4, 9]], p = PV.pick(P);
      if (R(0, 1)) p = [p[2], p[3], p[0], p[1]];
      var t = p[0] * p[2], u = p[1] * p[3], g = gcd(t, u);
      return { kind: 'pad', n: t / g, max: 2, say: 'Multiply. Then make it simplest.', show: big(p[0] + '/' + p[1] + ' × ' + p[2] + '/' + p[3] + ' = ?/' + (u / g)), short: p[0] + '/' + p[1] + ' × ' + p[2] + '/' + p[3], res: (t / g) + '/' + (u / g),
        why: t + '/' + u + '. Divide the top and the bottom by ' + g + ': <b>' + (t / g) + '/' + (u / g) + '</b>.' }; },
    /* a pizza story, worked from its words */
    story: function (k) { k = k == null ? R(0, 2) : k; var tale, b, a, w, n, L, ex;
      if (k === 0) { b = PV.pick([3, 4, 6, 8]); a = top(b); tale = 'The tray has ' + a + '/' + b + ' of a pizza. Avi eats 1/2 of it.'; n = a; L = 2 * b; ex = '1/2 × ' + a + '/' + b; }
      else if (k === 1) { b = PV.pick([3, 4]); a = top(b); w = R(3, 8); tale = 'Each boy gets ' + a + '/' + b + ' of a pizza. There are ' + w + ' boys.'; n = w * a; L = b; ex = w + ' × ' + a + '/' + b; }
      else { b = PV.pick([2, 3, 4]); a = top(b); w = b * R(2, 5); tale = 'There are ' + w + ' slices. Eli eats ' + a + '/' + b + ' of them.'; n = w / b * a; L = 0; ex = a + '/' + b + ' of ' + w; }
      return { kind: 'pad', n: n, max: 2, say: k === 1 ? 'How much pizza in all?' : k === 0 ? 'How much of a pizza does he eat?' : 'How many slices does he eat?', show: '<div class="tstory">' + tale + '</div>' + big(L ? '?/' + L : '? slices'), short: ex, res: L ? n + '/' + L : n + ' slices',
        why: ex + ' = <b>' + (L ? n + '/' + L : n) + '</b>' + (L ? '' : ' slices') + '.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: tops and bottoms', n: 6, gen: function (k) { return [I.mulT, I.mulB, I.whole, I.mulT, I.pick, I.mulB][k](); } },
    { name: 'Level 2: of, and more or less', n: 6, gen: function (k) { return [I.of, I.size, I.whole, I.pick, I.of, I.size][k](); } },
    { name: 'Level 3: simplest form and stories', n: 6, gen: function (k) { return [I.simp, I.story, I.size, I.simp, I.story, I.pick][k](); } }
  ];
  var checkSet = function () { return [I.mulT(), I.whole(), I.of(), I.pick(), I.size(), I.story()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Pizza for the siyum', run: function (sc) {
    PV.show(sc, STAGE.say('Pizza for the <em>siyum</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>We cut the slices smaller.</p><p>Half of a half is how much?</p><p>Let\'s find out.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Pizza for the siyum', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which is more?', show: bars([[1, 2], [1, 4]]), opts: ['1/2', '1/4', 'They are the same.'], right: 0, n: '1/2', keep: true,
      why: 'Halves are bigger pieces than fourths. <b>1/2</b> is more.', pay: '1/2!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up! Add. Make the bottoms the same.', show: big('1/3 + 1/4 = ?/12'), short: '1/3 + 1/4', why: '1/3 = 4/12. 1/4 = 3/12. 4 + 3 = <b>7</b>. 7/12.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 21, max: 2, say: 'Warm-up! Multiply.', show: big('3 × 7 = ?'), short: '3 × 7', why: '3 × 7 = <b>21</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: of means times', run: function (sc) {
    G4.worked(sc, 'What is <em>1/2 of 1/3</em>?', [bars([[1, 3]]), bars([[1, 3], [1, 6]]), box(big('1/2 × 1/3 = 1/6'))],
      ['Here is 1/3 of a pizza.', 'Cut each third in half. Half of 1/3 is 1/6.', 'Of means times: 1/2 × 1/3 = 1/6.'], '<b>Of</b> means <b>times</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the rule', run: function (sc) {
    G4.worked(sc, 'Multiply <em>2/3 × 4/5</em>.', [box(big('2/3 × 4/5')), box(big('2/3 × 4/5 = 8/?')), box(big('2/3 × 4/5 = 8/15'))],
      ['Two fractions. No need to match the bottoms.', 'Tops times tops: 2 × 4 = 8.', 'Bottoms times bottoms: 3 × 5 = 15. 8/15.'], 'Tops times tops. <b>Bottoms times bottoms.</b>');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: a whole number', run: function (sc) {
    G4.worked(sc, 'Multiply <em>3 × 2/5</em>.', [box(big('3 × 2/5')), box(big('3/1 × 2/5')), box(big('3/1 × 2/5 = 6/5'))],
      ['A whole number times a fraction.', 'Write 3 as 3/1.', 'Tops: 3 × 2 = 6. Bottoms: 1 × 5 = 5. 6/5.'], 'A whole number is <b>over 1</b>.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: simplest form', run: function (sc) {
    G4.worked(sc, 'Multiply <em>2/3 × 3/4</em>.', [box(big('2/3 × 3/4 = 6/12')), box(big('6/12: 6 goes into both')), box(big('6/12 = 1/2'))],
      ['Tops: 2 × 3 = 6. Bottoms: 3 × 4 = 12.', '6 goes into 6 and into 12.', 'Divide both by 6: 1/2.'], 'Divide the top and the bottom <b>by the same number</b>.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Multiply the two top numbers. The bottom is done for you.', true]; PV.ask(sc, I.mulT(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Do we add, or multiply?', true];
    PV.ask(sc, { kind: 'who', say: '2/3 × 4/5 = ? Who\'s right?', show: big('2/3 × 4/5'),
      opts: [{ name: 'Avi', say: '6/8: I added the tops and the bottoms.', pic: PIC.avi }, { name: 'Shmuli', say: '8/15: tops times tops, bottoms times bottoms.', pic: PIC.shmuli }, { name: 'Eli', say: '8/5: I multiplied the tops only.', pic: PIC.eli }], right: 1,
      why: '2 × 4 = 8. 3 × 5 = 15. <b>8/15</b>. Avi added. Eli forgot the bottoms.', pay: 'Shmuli multiplied both!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Write the whole number over 1.', true]; PV.ask(sc, I.whole(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is the fraction less than 1, 1, or more?', true]; PV.ask(sc, I.size(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var ORD = [
    ['Grade 5', function () { return I.story(1); }],
    ['The rebbeim', function () { var it = I.of(); it.say = 'The rebbeim. Of means times.'; return it; }],
    ['Left on the tray', function () { return I.story(0); }],
    ['Slices', function () { return I.story(2); }],
    ['The last box', function () { var it = I.simp(); it.say = 'The last box. Multiply, then make it simplest.'; return it; }]
  ], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Pizza orders', run: function bigRun(sc) {
    var o = ORD[oi], it = o[1](), hd = G4.bigHead(PIC.end, PIC.ealt, 'Five pizza orders for the siyum.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': served!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: it.short + ' = ' + (it.res || it.n) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Avi says 1/2 × 8 = 16. What went wrong?', show: G4.oopsShow(PIC.avi, 'Avi', '1/2 × 8 = 16 ?'),
      opts: ['He did 8 × 2. Half of 8 is 4.', 'He should add 1/2 + 8.', 'Nothing. It is right.'], right: 0, n: 'did 8 × 2',
      why: '1/2 is less than 1, so the answer is less than 8. 1/2 × 8 = 8/2 = 4.', pay: 'Times a half is half!' }, 'learn', function () {
      var it = { kind: 'pad', n: 4, max: 2, say: 'Fix it. What is 1/2 × 8?', show: big('1/2 × 8 = ?'), short: '1/2 × 8', why: '8 ÷ 2 = 4. 4 × 1 = <b>4</b>.' }; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 5, max: 2, say: 'Add. Make the bottoms the same.', show: G4.big('1/2 + 1/3 = ?/6'), short: '1/2 + 1/3', why: '3/6 + 2/6 = <b>5</b>/6.' },
      I.mulT(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 9, max: 2, say: 'Find the missing top.', show: G4.big('3/4 = ?/12'), short: '3/4 = ?/12', why: '4 × 3 = 12, so 3 × 3 = <b>9</b>.' },
      { kind: 'pad', n: 840, max: 3, say: 'Multiply.', show: G4.big('35 × 24'), short: '35 × 24', why: 'Row 1: 35 × 4 = 140. Row 2: 35 × 20 = 700. 140 + 700 = <b>840</b>.' },
      I.of()
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Tops times tops. <em>Bottoms times bottoms.</em>', pic: PIC.end, alt: PIC.ealt, title: 'Your pizza orders', home: 'Fold a paper in half, then in half again. What part is one piece?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g5-mfr6', skill: 'I can multiply fractions: tops times tops, bottoms times bottoms.', builds: 'Adding fractions with different bottoms (Level 5)', grower: { label: 'Slices served', slots: 40 }, screens: S }); });
})();
