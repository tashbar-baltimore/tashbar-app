/* v2/app/g4-math/fact5.js: Grade 4 Math, factors, multiples, prime and composite (MATH.OPS.L05.11; Harcourt practice book order).
   I can find the factor pairs of a number and tell prime from composite. Builds on g4-math fact12 (facts to 12) and div5a (divide with a remainder).
   Story: the boys' choir stands in equal rows. Kinds: `arr` (build the rows), `findall` (every factor pair), `hchart` (color the multiples),
   `sort` (prime or composite). Big moment: five choir sizes, every way to stand in equal rows. Part two: The Sky Bridges, level FP. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir in white shirts sings on a small stage at a school Chanukah concert', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var shuf = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  var pairs = function (n) { var o = []; for (var a = 1; a * a <= n; a++) if (n % a === 0) o.push([a, n / a]); return o; };
  var isPrime = function (n) { return n > 1 && pairs(n).length === 1; };
  var PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], CO = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 42, 44, 45, 46, 48, 49];
  var I = {
    /* every factor pair, as rows: the decoys are near misses that do not divide */
    rows: function (n) { n = n || PV.pick([12, 16, 18, 20, 24, 30, 36, 40, 48]); var lab = function (a, b) { return a + (a === 1 ? ' row of ' : ' rows of ') + b; }, good = pairs(n).map(function (p) { return lab(p[0], p[1]); }), bad = [];
      for (var a = 2; a <= 9 && bad.length < 3; a++) if (n % a) bad.push(lab(a, Math.floor(n / a) + 1));
      return { kind: 'findall', cards: shuf(good.concat(bad)), find: good, say: 'Equal rows for ' + n + ' boys. Tap every way.', short: 'factor pairs of ' + n,
        why: 'Factor pairs of ' + n + ': <b>' + pairs(n).map(function (p) { return p[0] + ' × ' + p[1]; }).join(', ') + '</b>. ' + bad.map(function (b) { return b.split(' rows of ')[0]; }).join(', ') + ' do not go into ' + n + ' evenly.' }; },
    /* build one way */
    build: function (n) { var ps = pairs(n || PV.pick([12, 18, 20, 24])).filter(function (p) { return p[0] > 1 && p[0] <= 9 && p[1] <= 10; }), p = PV.pick(ps.length ? ps : [[3, 4]]);
      return { kind: 'arr', r: p[0], c: p[1], max: 10, n: p[0] * p[1], ansText: p[0] + ' × ' + p[1], say: 'Build ' + p[0] + ' rows of ' + p[1] + '.', short: 'build ' + p[0] + ' × ' + p[1], why: p[0] + ' rows of ' + p[1] + ' = <b>' + p[0] * p[1] + '</b>. So ' + p[0] + ' and ' + p[1] + ' are factors of ' + p[0] * p[1] + '.' }; },
    /* multiples on the chart */
    mult: function (k) { k = k || R(3, 9); var f = []; for (var v = k; v <= 50; v += k) f.push(v); return { kind: 'hchart', mode: 'color', max: 50, find: f, say: 'Color every multiple of ' + k + '.', short: 'multiples of ' + k, why: 'Multiples of ' + k + ': count by ' + k + 's. <b>' + f.join(', ') + '</b>.' }; },
    /* prime or composite */
    sort: function () { var p = shuf(PR).slice(0, 3), c = shuf(CO).slice(0, 3), cards = shuf(p.map(function (x) { return [String(x), 0]; }).concat(c.map(function (x) { return [String(x), 1]; })));
      return { kind: 'sort', bins: ['Prime: only 1 × itself', 'Composite: more factors'], cards: cards, say: 'Sort: prime or composite?', short: 'prime or composite',
        why: 'Prime: <b>' + p.join(', ') + '</b> (only 1 and itself). Composite: <b>' + c.map(function (x) { var q = pairs(x)[1]; return x + ' = ' + q[0] + ' × ' + q[1]; }).join(', ') + '</b>.' }; },
    /* is it a factor? */
    isf: function () { var n = PV.pick([24, 36, 42, 48, 54, 56, 60, 72]), k = R(3, 9), yes = n % k === 0, right = yes ? 'Yes: ' + n + ' ÷ ' + k + ' = ' + n / k : 'No: ' + n + ' ÷ ' + k + ' leaves ' + n % k;
      return { kind: 'pick', say: 'Is ' + k + ' a factor of ' + n + '?', show: B(n + ' ÷ ' + k), opts: [right, yes ? 'No: ' + k + ' is too small' : 'Yes: ' + k + ' is less than ' + n, yes ? 'No: ' + n + ' is even' : 'Yes: both are numbers'], right: 0, n: yes ? 'yes' : 'no', short: k + ' factor of ' + n + '?',
        why: 'A factor divides with nothing left. <b>' + right + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: factor pairs', n: 4, gen: function (k) { return [function () { return I.build(); }, function () { return I.rows(PV.pick([12, 16, 18])); }, I.isf, function () { return I.rows(PV.pick([20, 24, 30])); }][k](); } },
    { name: 'Level 2: multiples', n: 4, gen: function (k) { return [function () { return I.mult(); }, I.isf, function () { return I.mult(); }, function () { return I.rows(); }][k](); } },
    { name: 'Level 3: prime or composite', n: 4, gen: function (k) { return [I.sort, function () { return I.rows(PV.pick([36, 40, 48])); }, I.sort, I.isf][k](); } }
  ];
  var checkSet = function () { return [I.rows(), I.isf(), I.mult(), I.sort(), I.rows(), I.isf()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The choir', run: function (sc) {
    PV.show(sc, STAGE.say('The boys\' <em>choir</em> lines up!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>24 boys sing.</p><p>Every row has the same number.</p><p>How many ways can they stand?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The choir', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Can 24 boys stand in 5 equal rows?', show: B('24 ÷ 5'), opts: ['Yes: 5 rows of 5', 'No: 4 are left over', 'Yes: 5 rows of 4'], right: 1, n: 'no',
      why: '5 × 4 = 20 and 5 × 5 = 25. 24 ÷ 5 = 4 R 4: <b>no</b>. 5 is not a factor of 24.', pay: '5 does not fit!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, say: 'Warm-up! What is 84 ÷ 12?', show: B('84 ÷ 12 = ?'), why: '12 × 7 = 84: <b>7</b>.', pay: '7!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'qr', a: 30, b: 4, q: 7, r: 2, n: '7 R 2', say: 'Warm-up! Divide 30 ÷ 4.', short: '30 ÷ 4', why: '4 × 7 = 28. 2 left: <b>7 R 2</b>.' }, 'learn', PV.go);
  } });
  var list = function (rows) { return '<div class="num" style="text-align:center;line-height:1.5">' + rows.join('<br>') + '</div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: factor pairs', run: function (sc) {
    G4.worked(sc, 'Equal rows make <em>factor pairs</em>.', list(['1 × 24 &nbsp; 2 × 12', '3 × 8 &nbsp; 4 × 6']),
      ['1 row of 24. 2 rows of 12.', '3 rows of 8. 4 rows of 6.', '5? 24 ÷ 5 leaves 4. Not a factor.', 'After 4 × 6 the pairs turn around. Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.'], '24 has 4 factor pairs.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: multiples', run: function (sc) {
    G4.worked(sc, '<em>Multiples</em>: count by the number.', list(['6, 12, 18, 24, 30, ...']),
      ['Multiples of 6: 6 × 1, 6 × 2, 6 × 3, ...', 'Count by 6s: 6, 12, 18, 24.', '24 is a multiple of 6.', 'So 6 is a factor of 24. Two ways to say it!'], '24 is a multiple of 6.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: prime or composite', run: function (sc) {
    G4.worked(sc, 'Only one way? <em>Prime</em>.', list(['7 = 1 × 7', '9 = 1 × 9 = 3 × 3']),
      ['7 boys: only 1 row of 7.', 'One factor pair: 7 is prime.', '9 boys: 1 row of 9, or 3 rows of 3.', 'More than one pair: 9 is composite. (1 is neither.)'], '7 is prime. 9 is composite.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Try 1, 2, 3, 4 and 6 rows.', false]; var it = I.rows(18); it.pay = 'Every way for 18!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Look for a second factor pair.', true];
    PV.ask(sc, { kind: 'who', say: 'Is 21 prime? Who\'s right?', show: B('21'),
      opts: [{ name: 'Dovid', say: 'Yes: 21 is odd', pic: PIC.dovid }, { name: 'Chaim', say: 'No: 21 = 3 × 7', pic: PIC.chaim }, { name: 'Eli', say: 'Yes: 2 and 5 do not go into 21', pic: PIC.eli }], right: 1,
      why: '21 = 1 × 21 and 3 × 7. Two pairs: <b>composite</b>. Odd does not mean prime, and 3 goes into 21.', pay: 'Chaim found 3 × 7!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count by 4s.', true]; PV.ask(sc, I.mult(4), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Prime: only 1 × itself.', true]; PV.ask(sc, I.sort(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var ORD = [16, 30, 36, 23, 48], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Choir rows', run: function bigRun(sc) {
    var n = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.rows(n); it.say = n + ' boys. Tap every way.'; it.pay = isPrime(n) ? n + ' is prime: one way only!' : pairs(n).length + ' ways for ' + n + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: n + ' boys', slip: pairs(n).map(function (p) { return p[0] + ' × ' + p[1]; }).join(', ') + (isPrime(n) ? ' (prime)' : '') }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five choirs. Find every way to stand in equal rows.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', 'Factors of 20: 2, 4, 5, 10'),
      opts: ['He left out 1 and 20.', 'He should add 3.', 'Nothing. It is right.'], right: 0, n: 'left out 1 and 20',
      why: '1 × 20 is a pair too. Factors of 20: 1, 2, 4, 5, 10, 20.', pay: '1 and the number itself!' }, 'learn', function () {
      var it = I.rows(20); it.say = 'Fix it. Tap every way for 20.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'ldiv', a: 456, b: 6, n: 76, r: 0, say: 'Divide 456 ÷ 6. Start on the left.', short: '456 ÷ 6', why: '45 ÷ 6 = 7, 3 left. 36 ÷ 6 = 6. <b>76</b>.' },
      { kind: 'pick', say: 'How many vans are needed?', show: '<div class="tstory">29 boys go. A van holds 6.</div>' + B('29 ÷ 6 = 4 R 5'), opts: ['5 vans', '4 vans', '6 vans'], right: 0, n: '5 vans', why: '4 vans hold 24. 5 boys need one more: <b>5 vans</b>.' },
      { kind: 'mul2', a: 26, b: 17, n: 442, say: 'Multiply 26 × 17.', short: '26 × 17', why: 'Row 1: 26 × 7 = 182. Row 2: 26 × 10 = 260. Add: <b>442</b>.' },
      { kind: 'pad', n: 132, say: 'What is 12 × 11?', show: B('12 × 11 = ?'), why: '12 × 10 = 120. 12 × 1 = 12. <b>132</b>.' },
      I.rows(PV.pick([12, 20, 28]))   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Every way in equal rows: <em>factor pairs</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your choir rows', home: 'Find every way to put 12 cups in equal rows on the table.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-fact5', skill: 'I can find the factor pairs of a number and tell prime from composite.', builds: 'Facts to 12, and dividing with a remainder', grower: { label: 'Boys in rows', slots: 40 }, screens: S }); });
})();
