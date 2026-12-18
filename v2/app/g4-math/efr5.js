/* v2/app/g4-math/efr5.js: Level 4 Math, equivalent fractions by multiplying, and comparing fractions with different bottoms
   (program.json Level 4 "Equivalent fractions; compare and order", MATH.FRAC.L05.01; 4.NF.A.1-2).
   I can make equal fractions by multiplying the top and the bottom, and compare fractions with different bottoms.
   Builds on g3-math/frac3b (equal fractions on trays) and frac3d (compare with the same top or bottom).
   Story: the pizza party; Dovid cuts the pizzas into smaller slices, and the boys check that every share stays fair.
   Model: fraction bars (`fbar`): the top bar shows the fraction, his bar is cut smaller, he shades the same amount.
   Kinds: fbar (shade the same), pad (the missing top; the missing bottom), pick (which is NOT equal: two equal ones and the add-1 trap), fcmp bare
   (different bottoms: one bottom a multiple of the other, or one less and one more than half), findall (tap every fraction equal to ...), who.
   Two-right test: every 'not equal' decoy is checked by cross-multiplying; every tap card that is wrong is checked the same way; compare items use
   fcmp's own cross-multiplied sign, and the half items never land on exactly 1/2.
   Mistake met head-on: adding the same number to the top and the bottom (1/2 = 2/3). Big moment: five pizza orders. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-frac0501-today.webp', alt: 'A boy cuts a pizza into smaller slices while his friend watches, next to another pizza already cut into slices',
    end: '/pics/cheese-pizza-basil.webp', ealt: 'A cheese pizza with basil leaves',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', shmuli: '/pics/core-f-cast-shmuli.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var box = function (s) { return '<div style="text-align:center">' + s + '</div>'; };
  var mix = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  var eq = function (a, b, c, d) { return a * d === b * c; };
  var sg = function (it) { it.n = it.a1 * it.b2 > it.a2 * it.b1 ? '>' : it.a1 * it.b2 < it.a2 * it.b1 ? '<' : '='; return it; };   /* the right sign, as fcmp works it out */
  /* bars: rows of [top, bottom] drawn as fraction bars, all the same length */
  var bars = function (rows) { return '<div class="fbars">' + rows.map(function (r) { return '<div class="fbrow"><span class="fbl">' + r[0] + '/' + r[1] + '</span><div class="fbar">' + PV.fbarH(r[1], r[0]) + '</div></div>'; }).join('') + '</div>'; };
  /* [a, b, d]: a/b with d a multiple of b, d at most 12 */
  var PAIRS = [[1, 2, 6], [1, 2, 8], [1, 2, 10], [1, 2, 12], [1, 3, 6], [2, 3, 6], [1, 3, 9], [2, 3, 9], [2, 3, 12], [1, 4, 8], [3, 4, 8], [3, 4, 12], [1, 4, 12], [2, 5, 10], [3, 5, 10], [4, 5, 10], [1, 6, 12], [5, 6, 12]];
  var I = {
    cover: function (p) { p = p || PV.pick(PAIRS); var a = p[0], b = p[1], d = p[2], n = a * d / b;
      return { kind: 'fbar', a: a, b: b, d: d, n: n, say: 'Shade the same as ' + a + '/' + b + '.', short: a + '/' + b + ' = ?/' + d, why: 'Each ' + (b === 2 ? 'half' : 'piece') + ' of ' + b + ' is ' + d / b + ' small pieces. ' + a + ' × ' + d / b + ' = <b>' + n + '/' + d + '</b>.' }; },
    top: function (p) { p = p || PV.pick(PAIRS); var a = p[0], b = p[1], d = p[2], k = d / b, n = a * k;
      return { kind: 'pad', n: n, max: 2, say: 'Find the missing top.', show: G4.big(a + '/' + b + ' = ?/' + d), short: a + '/' + b + ' = ?/' + d, why: b + ' × ' + k + ' = ' + d + '. So ' + a + ' × ' + k + ' = <b>' + n + '</b>. ' + a + '/' + b + ' = ' + n + '/' + d + '.' }; },
    bot: function () { var p = PV.pick(PAIRS), a = p[0], b = p[1], k = p[2] / b, c = a * k, n = b * k;
      return { kind: 'pad', n: n, max: 2, say: 'Find the missing bottom.', show: G4.big(a + '/' + b + ' = ' + c + '/?'), short: a + '/' + b + ' = ' + c + '/?', why: a + ' × ' + k + ' = ' + c + '. So ' + b + ' × ' + k + ' = <b>' + n + '</b>. ' + a + '/' + b + ' = ' + c + '/' + n + '.' }; },
    /* which is NOT equal: two real ones (× k, × m) and the add-1 trap */
    not: function () { var b = PV.pick([2, 3, 4, 5]), a = R(1, b - 1), ks = mix([2, 3, 4]).slice(0, 2), e1 = [a * ks[0], b * ks[0]], e2 = [a * ks[1], b * ks[1]], k = PV.pick([2, 3]),
        /* the trap changes kind (MISTAKES 3d): add the same to both, multiply only the top, or only the bottom; never equal to a/b */
        traps = [[[a + 1, b + 1], 'adds 1 to each'], [[a + 2, b + 2], 'adds 2 to each'], [[a * k, b], 'multiplies only the top'], [[a, b * k], 'multiplies only the bottom']].filter(function (t) { return !eq(t[0][0], t[0][1], a, b); }), T = PV.pick(traps), t = T[0];
      return { kind: 'pick', say: 'Which one is <em>not</em> equal to ' + a + '/' + b + '?', show: G4.big(a + '/' + b), opts: [t.join('/'), e1.join('/'), e2.join('/')], right: 0, n: t.join('/'), short: 'not ' + a + '/' + b,
        why: e1.join('/') + ' and ' + e2.join('/') + ' multiply the top and the bottom by the same number. <b>' + t.join('/') + '</b> ' + T[1] + ': a new size.' }; },
    /* compare: b2 a multiple of b1; the sign comes from fcmp (cross-multiplied) */
    cmp: function () { var b1 = PV.pick([2, 3, 4, 5, 6]), k = R(2, Math.floor(12 / b1)), b2 = b1 * k, a1 = R(1, b1 - 1), a2 = R(1, b2 - 1), s = a1 * k > a2 ? 'more than' : a1 * k < a2 ? 'less than' : 'equal to', sw = R(0, 1);
      var w = a1 + '/' + b1 + ' = ' + a1 * k + '/' + b2 + '. ' + a1 * k + '/' + b2 + ' is ' + s + ' ' + a2 + '/' + b2 + '.';
      return sg(sw ? { kind: 'fcmp', bare: true, a1: a2, b1: b2, a2: a1, b2: b1, say: 'Compare. Tap <, = or >.', short: a2 + '/' + b2 + ' ? ' + a1 + '/' + b1, why: w }
        : { kind: 'fcmp', bare: true, a1: a1, b1: b1, a2: a2, b2: b2, say: 'Compare. Tap <, = or >.', short: a1 + '/' + b1 + ' ? ' + a2 + '/' + b2, why: w }); },
    /* compare with one half: one fraction less than half, one more, bottoms not multiples of each other */
    half: function () { var B = mix([5, 6, 8, 10]).slice(0, 2), lo = function (b) { return R(1, Math.ceil(b / 2) - 1); }, hi = function (b) { return R(Math.floor(b / 2) + 1, b - 1); }, a1 = lo(B[0]), a2 = hi(B[1]), sw = R(0, 1);
      var w = a1 + '/' + B[0] + ' is less than half (half of ' + B[0] + ' is ' + B[0] / 2 + '). ' + a2 + '/' + B[1] + ' is more than half (half of ' + B[1] + ' is ' + B[1] / 2 + ').';
      return sg(sw ? { kind: 'fcmp', bare: true, a1: a2, b1: B[1], a2: a1, b2: B[0], say: 'Compare with one half. Tap <, = or >.', short: 'half ' + a2 + '/' + B[1], why: w }
        : { kind: 'fcmp', bare: true, a1: a1, b1: B[0], a2: a2, b2: B[1], say: 'Compare with one half. Tap <, = or >.', short: 'half ' + a1 + '/' + B[0], why: w }); },
    /* tap every fraction equal to a/b: 3 real ones, 3 traps (add the same, only the bottom grows, top and bottom swapped places) */
    tap: function () { var p = PV.pick([[1, 2], [2, 3], [1, 3], [3, 4], [1, 4], [2, 5]]), a = p[0], b = p[1], ks = mix([2, 3, 4, 5]).slice(0, 3), right = ks.map(function (k) { return [a * k, b * k]; }),
        cands = [[a + 1, b + 1], [a + 2, b + 2], [a, b * 2], [a * 2, b * 3], [a * 3, b * 2]].filter(function (f) { return f[0] < f[1] && !eq(f[0], f[1], a, b) && !right.some(function (r) { return r[0] === f[0] && r[1] === f[1]; }); }).filter(function (f, i, A) { return A.findIndex(function (g) { return g[0] === f[0] && g[1] === f[1]; }) === i; }),
        wrong = mix(cands).slice(0, 3), all = mix(right.concat(wrong)), card = function (f) { return '<span class="num">' + f[0] + '/' + f[1] + '</span>'; };
      return { kind: 'findall', say: 'Tap every fraction equal to <em>' + a + '/' + b + '</em>.', cards: all.map(card), find: all.filter(function (f) { return eq(f[0], f[1], a, b); }).map(card), n: right.map(function (r) { return r.join('/'); }).join(', '), short: 'tap = ' + a + '/' + b,
        why: right.map(function (r) { return r.join('/'); }).join(', ') + ': the top and the bottom are both times the same number.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: shade and find the top', n: 6, gen: function (k) { return [I.cover, I.top, I.cover, I.top, I.not, I.top][k](); } },
    { name: 'Level 2: missing parts', n: 6, gen: function (k) { return [I.bot, I.top, I.tap, I.not, I.bot, I.cover][k](); } },
    { name: 'Level 3: compare', n: 6, gen: function (k) { return [I.cmp, I.half, I.cmp, I.tap, I.half, I.cmp][k](); } }
  ];
  var checkSet = function () { return [I.cover(), I.top(), I.bot(), I.not(), I.cmp(), I.half()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The pizza party', run: function (sc) {
    PV.show(sc, STAGE.say('Dovid cuts the pizza into <em>smaller slices</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>More boys came!</p><p>More slices, same pizza.</p><p>Is every share still fair?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The pizza party', run: function (sc) {
    PV.ask(sc, { kind: 'fbar', a: 1, b: 2, d: 4, n: 2, say: 'Half a pizza. Now it is cut in 4. Shade the same.', why: 'Half is <b>2/4</b>: same pizza, more slices.', pay: '2/4!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'fcmp', bare: true, a1: 3, b1: 8, a2: 5, b2: 8, n: '<', say: 'Warm-up! Same bottom. Tap <, = or >.', short: '3/8 ? 5/8', why: 'Same size pieces: 3 pieces is less than 5. <b>3/8 &lt; 5/8</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'fcmp', bare: true, a1: 1, b1: 3, a2: 1, b2: 6, n: '>', say: 'Warm-up! Same top. Tap <, = or >.', short: '1/3 ? 1/6', why: 'Cut in 3, each piece is bigger than cut in 6. <b>1/3 &gt; 1/6</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: same share, new name', run: function (sc) {
    G4.worked(sc, 'Cut every piece smaller. The <em>share stays the same</em>.', [bars([[1, 2]]), bars([[1, 2], [2, 4]]), bars([[1, 2], [2, 4], [4, 8]])],
      ['One half.', 'Cut each half in 2: 2/4.', 'Cut each half in 4: 4/8.'], '1/2 = 2/4 = 4/8: <b>same share, new name</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: multiply', run: function (sc) {
    G4.worked(sc, 'Find the missing top: <em>2/3 = ?/12</em>.', [bars([[2, 3]]), bars([[2, 3]]), bars([[2, 3], [8, 12]])],
      ['The bottom: 3 × 4 = 12.', 'Each third is cut in 4.', 'The top: 2 × 4 = 8.'], 'Multiply the top and the bottom by the <b>same number</b>.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: compare', run: function (sc) {
    G4.worked(sc, 'Compare <em>3/4</em> and <em>5/8</em>.', [bars([[3, 4], [5, 8]]), bars([[6, 8], [5, 8]]), bars([[6, 8], [5, 8]])],
      ['The bottoms differ. Make them the same.', '3/4 = 6/8.', '6/8 is more than 5/8.'], 'Same bottoms first. So <b>3/4 &gt; 5/8</b>.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: compare with half', run: function (sc) {
    G4.worked(sc, 'Compare <em>3/8</em> and <em>4/6</em>.', [bars([[3, 8], [4, 6]]), bars([[3, 8], [4, 8]]), bars([[3, 6], [4, 6]])],
      ['Think of one half.', 'Half of 8 is 4. 3/8 is less than half.', 'Half of 6 is 3. 4/6 is more than half.'], 'Less than half &lt; more than half. So <b>3/8 &lt; 4/6</b>.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each piece of 3 is cut in 2.', true]; PV.ask(sc, I.cover([2, 3, 6]), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['What times 3 makes 12?', true];
    PV.ask(sc, { kind: 'who', say: '2/3 = ?/12. Who\'s right?', show: G4.big('2/3 = ?/12'),
      opts: [{ name: 'Avi', say: '11', pic: PIC.avi }, { name: 'Shmuli', say: '8', pic: PIC.shmuli }, { name: 'Chaim', say: '2', pic: PIC.chaim }], right: 1,
      why: '3 × 4 = 12, so 2 × 4 = <b>8</b>. Avi added 9 to each. Chaim did not change the top.', pay: 'Shmuli multiplied both!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Make the bottoms the same.', true]; PV.ask(sc, I.cmp(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Multiply? Or add?', true]; PV.ask(sc, I.not(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five pizza orders */
  var ORD = [
    ['Table 1', function () { var it = I.cover([3, 4, 12]); it.say = 'Table 1 had 3/4 of a pizza. Now it is cut in 12. Shade the same.'; return it; }],
    ['Table 2', function () { var it = I.top(); it.say = 'Table 2. Find the missing top.'; return it; }],
    ['Table 3', function () { var it = I.cmp(); while (it.n === '=') it = I.cmp(); it.say = 'Table 3. Which share is bigger? Tap <, = or >.'; return it; }],
    ['Table 4', function () { var it = I.not(); return it; }],
    ['Table 5', function () { var it = I.bot(); it.say = 'Table 5. Find the missing bottom.'; return it; }]
  ], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Pizza orders', run: function bigRun(sc) {
    var o = ORD[oi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five tables. Keep every share fair.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': fair!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 1/2 = 2/3. What went wrong?', show: '<div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div style="min-width:240px">' + bars([[1, 2], [2, 3]]) + '</div></div>',
      opts: ['He added 1 to the top and the bottom. Multiply instead.', 'He should add 2, not 1.', 'Thirds are bigger than halves.'], right: 0, n: 'added instead of multiplied',
      why: 'Look at the bars: 2/3 covers more than 1/2. Adding changes the size. Multiplying keeps it.', pay: 'Multiply both!' }, 'learn', function () {
      var it = I.top([1, 2, 6]); it.say = 'Fix it. 1/2 = ?/6.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pick', say: 'An angle is 35°. What kind is it?', opts: ['Acute', 'Right', 'Obtuse'], right: 0, n: 'acute', short: '35°', why: 'Less than 90°: <b>acute</b>.' },
      { kind: 'pad', n: 2, max: 1, say: 'A parallelogram: how many pairs of parallel sides?', show: G4.big('parallelogram'), short: 'parallelogram pairs', why: 'Top and bottom, left and right: <b>2</b>.' },
      I.top(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 252, max: 3, say: 'Multiply.', show: G4.big('36 × 7 = ?'), short: '36 × 7', why: '30 × 7 = 210. 6 × 7 = 42. In all <b>252</b>.' },
      I.cmp()
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Multiply top and bottom by the <em>same number</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your fair pizza tables', home: 'Cut a sandwich in 2, then in 4. Show someone 1/2 = 2/4.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-efr5', skill: 'I can make equal fractions by multiplying, and compare fractions with different bottoms.', builds: 'Equal fractions and comparing with the same top or bottom (Level 3)', grower: { label: 'Pizza slices', slots: 40 }, screens: S }); });
})();
