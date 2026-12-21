/* v2/app/g7-math/rat8a.js: Level 7 Math, add and subtract rational numbers (MATH.NUM.L08.01 on the map; 7.NS.A.1, Pre-Algebra ch. 3).
   I can add and subtract positive and negative decimals and fractions. Builds on g6-math int7a (add and take away negatives).
   Story: the class trip goes down from Yerushalayim (about 0.8 km above the sea) to the Yam HaMelach (about 0.4 km below it), then up Masada.
   Model: the number line with halves and tenths below zero; the integer rules carry over word for word.
   Kinds: pad with the minus key and the point key, pick (the least or greatest of three; which addition is the same; three fraction answers), who.
   Mistakes met head-on: −2.5 + 4 = −6.5 (added the sizes, kept the minus); 3.5 − (−2) = 1.5 (took away a minus as if it were plus).
   Big moment: five stops of the trip on the height line, each from the one before (the bus down, the climb up, how far apart).
   Two-right test: every pick has three different values (checked by value, never by text), so 1/2 and 2/4 are never two choices. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/dead-sea-salt-shore.webp', alt: 'The Yam HaMelach: still turquoise water with white salt on the rocks, and desert cliffs behind',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var p = function (t) { return t.charAt(0) === '−' ? '(' + t + ')' : t; };   /* a minus number after a sign goes in ( ) */
  var D = function (t) { return sg(t / 10); };   /* tenths as a decimal: 25 -> 2.5, -5 -> −0.5 */
  var nz = function (a, b) { var v; do { v = R(a, b); } while (!v); return v; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : Math.abs(a); };
  var F = function (n, d) { var g = gcd(Math.abs(n), d) || 1; n /= g; d /= g; return d === 1 ? sg(n) : (n < 0 ? '−' : '') + Math.abs(n) + '/' + d; };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* two fractions whose bottoms fit (one divides the other) */
  var PAIRS = [[2, 4], [4, 2], [2, 8], [4, 8], [8, 4], [3, 6], [6, 3], [5, 10], [10, 5], [2, 6], [4, 4], [6, 6], [8, 8], [3, 3]];
  var fr = function (d) { return R(1, d - 1) * (R(0, 1) ? 1 : -1); };
  var I = {
    /* the least or the greatest of three decimals, two of them below zero */
    most: function () { for (;;) { var ns = [-R(1, 40), -R(1, 40), R(0, 1) ? R(1, 30) : -R(1, 40)]; if (new Set(ns).size < 3) continue;
      var big = R(0, 1), want = big ? Math.max.apply(null, ns) : Math.min.apply(null, ns), opts = [want].concat(ns.filter(function (x) { return x !== want; }));
      return G4.shuf({ kind: 'pick', say: big ? 'Which is the greatest?' : 'Which is the least?', show: B(mix(ns).map(D).join(', ')), opts: opts.map(D), right: 0, n: D(want), short: (big ? 'greatest of ' : 'least of ') + ns.map(D).join(', '),
        why: 'On the line, ' + (big ? 'the one furthest right is the greatest' : 'the one furthest left is the least') + ': <b>' + D(want) + '</b>.' }); } },
    /* add decimals: at least one below zero */
    add: function () { for (;;) { var a = nz(-95, 95), b = nz(-95, 95), s = a + b; if ((a > 0 && b > 0) || !s || a % 10 === 0 && b % 10 === 0) continue;
      return { kind: 'pad', n: s / 10, max: 4, neg: true, dec: true, say: 'Add. Use − for below zero.', show: B(D(a) + ' + ' + p(D(b)) + ' = ' + Q), short: D(a) + ' + ' + p(D(b)),
        why: (a < 0 && b < 0 ? 'Both below zero: go further down. ' : 'Different signs: take the smaller size from the bigger. ') + D(a) + ' + ' + p(D(b)) + ' = <b>' + D(s) + '</b>.' }; } },
    /* subtract decimals: add the opposite */
    sub: function () { for (;;) { var a = nz(-95, 95), b = nz(-95, 95), d = a - b; if ((b > 0 && a >= b) || !d || a % 10 === 0 && b % 10 === 0) continue;
      return { kind: 'pad', n: d / 10, max: 4, neg: true, dec: true, say: 'Subtract. Add the opposite.', show: B(D(a) + ' − ' + p(D(b)) + ' = ' + Q), short: D(a) + ' − ' + p(D(b)),
        why: D(a) + ' − ' + p(D(b)) + ' = ' + D(a) + ' + ' + p(D(-b)) + ' = <b>' + D(d) + '</b>.' }; } },
    /* which addition is the same as the subtraction? */
    same: function () { var a = nz(-60, 60), b = nz(-60, 60);
      return G4.shuf({ kind: 'pick', say: 'Which addition is the same?', show: B(D(a) + ' − ' + p(D(b))), opts: [D(a) + ' + ' + p(D(-b)), D(a) + ' + ' + p(D(b)), D(-a) + ' + ' + p(D(-b))], right: 0, n: D(a) + ' + ' + p(D(-b)), short: D(a) + ' − ' + p(D(b)),
        why: 'Subtract = add the opposite. The opposite of ' + D(b) + ' is ' + D(-b) + ': <b>' + D(a) + ' + ' + p(D(-b)) + '</b>.' }); },
    /* how far apart are two heights? the higher minus the lower */
    far: function () { for (;;) { var a = R(1, 60), b = -R(1, 60); if (R(0, 1)) { var t = a; a = b; b = t; }
      var hi = Math.max(a, b), lo = Math.min(a, b);
      return { kind: 'pad', n: (hi - lo) / 10, max: 4, dec: true, neg: true, say: 'How far apart are they?', show: B(D(a) + ' km and ' + D(b) + ' km'), short: 'from ' + D(a) + ' to ' + D(b),
        why: 'The higher minus the lower: ' + D(hi) + ' − ' + p(D(lo)) + ' = ' + D(hi) + ' + ' + D(-lo) + ' = <b>' + D(hi - lo) + '</b> km.' }; } },
    /* add or subtract fractions with signs: three answers with three different values */
    frac: function (minus) { for (;;) { var pr = PAIRS[R(0, PAIRS.length - 1)], d1 = pr[0], d2 = pr[1], n1 = fr(d1), n2 = fr(d2), L = Math.max(d1, d2), s = minus ? -1 : 1;
      var a = n1 * (L / d1), b = n2 * (L / d2), r = a + s * b; if (!r) continue;
      var cand = [[r, L], [-r, L], [n1 + s * n2, d1 + d2], [a - s * b, L]], vals = [], out = [];
      cand.forEach(function (c) { var v = c[0] / c[1]; if (vals.every(function (w) { return Math.abs(w - v) > 1e-9; })) { vals.push(v); out.push(F(c[0], c[1])); } });
      if (out.length < 3 || new Set(out).size < out.length) continue; out = [out[0]].concat(mix(out.slice(1)).slice(0, 2));
      var shw = F(n1, d1) + (minus ? ' − ' : ' + ') + p(F(n2, d2));
      return G4.shuf({ kind: 'pick', say: minus ? 'Subtract. Add the opposite.' : 'Add. Make the bottoms the same.', show: B(shw + ' = ' + Q), opts: out, right: 0, n: out[0], short: shw,
        why: (RegExp('/' + L + '$').test(F(n1, d1)) && RegExp('/' + L + '$').test(F(n2, d2)) ? '' : 'In ' + L + 'ths: ' + sg(a) + '/' + L + (minus ? ' − ' : ' + ') + p(sg(b) + '/' + L) + '. ') + (minus ? 'Add the opposite. ' : '') + 'The tops: ' + sg(a) + ' + ' + p(sg(s * b)) + ' = ' + sg(r) + '. So <b>' + out[0] + '</b>.' }); } }
  };
  var LEVELS = [
    { name: 'Level 1: decimals below zero', n: 6, gen: function (k) { return [I.most, I.add, I.most, I.add, I.far, I.add][k](); } },
    { name: 'Level 2: subtract: add the opposite', n: 6, gen: function (k) { return [I.same, I.sub, I.add, I.sub, I.far, I.sub][k](); } },
    { name: 'Level 3: fractions too', n: 6, gen: function (k) { return [function () { return I.frac(); }, function () { return I.frac(true); }, I.sub, function () { return I.frac(); }, I.far, function () { return I.frac(true); }][k](); } }
  ];
  var checkSet = function () { return [I.most(), I.add(), I.sub(), I.frac(), I.far(), I.frac(true)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Down to the sea', run: function (sc) {
    PV.show(sc, STAGE.say('The bus goes <em>below</em> the sea!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Yerushalayim is about 0.8 km above the sea.</p><p>The bus goes down 1.2 km.</p><p>Now it is at the Yam HaMelach.</p><p>Where is the bus now?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Down to the sea', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Where is the bus now?', show: B('0.8 − 1.2 = ' + Q), opts: ['0.4 km', '2 km', '−0.4 km'], right: 2, n: '−0.4 km',
      why: '0.8 down to 0 uses 0.8 km. 0.4 km more goes below the sea: <b>−0.4 km</b>.', pay: 'Below the sea!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: -3, max: 2, neg: true, say: 'Warm-up! Add. Use − for below zero.', show: B(sg(-8) + ' + 5 = ' + Q), short: sg(-8) + ' + 5', why: 'Different signs: 8 − 5 = 3. The 8 is bigger, and it is below zero: <b>' + sg(-3) + '</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4.15, max: 3, dec: true, say: 'Warm-up! Add. Line up the points.', show: B('2.7 + 1.45 = ' + Q), short: '2.7 + 1.45', why: '2.70 + 1.45 = <b>4.15</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: decimals below zero', run: function (sc) {
    G4.worked(sc, 'Tenths go <em>below zero</em> too.', steps(['−2, −1.5, −1, −0.5, 0, 0.5', '−1.5 is left of −0.5', '−1.5 < −0.5']),
      ['Between −2 and −1 is −1.5.', 'Further left is less.', 'So −1.5 is less than −0.5.'], 'Left is less, with decimals too.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: add', run: function (sc) {
    G4.worked(sc, 'The <em>same rules</em> as whole numbers.', steps(['−2.5 + 4', '4 − 2.5 = 1.5', '−2.5 + 4 = 1.5', '−2.5 + (−1.5) = −4']),
      ['−2.5 plus 4. The signs are different.', 'Take the smaller size from the bigger: 1.5.', 'The 4 is bigger, and it is plus: 1.5.', 'Both below zero: go further down. −4.'], 'Different signs: take away the sizes. Same signs: add them.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: subtract', run: function (sc) {
    G4.worked(sc, 'Subtract: <em>add the opposite</em>.', steps(['1.5 − 3.25', '1.5 + (−3.25)', '−1.75', '3.5 − (−2) = 3.5 + 2 = 5.5']),
      ['1.5 minus 3.25.', 'Add the opposite of 3.25.', '3.25 − 1.5 = 1.75. The minus side is bigger: −1.75.', 'Take away a minus? Add.'], 'a − b = a + the opposite of b.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: fractions', run: function (sc) {
    G4.worked(sc, 'Fractions with signs: <em>same bottoms</em> first.', steps(['−3/4 + 1/2', '−3/4 + 2/4', '−3 + 2 = −1', '−1/4']),
      ['Minus 3/4 plus 1/2.', '1/2 is 2/4. Now the bottoms match.', 'Add the tops with their signs: −1.', 'So it is −1/4.'], 'Make the bottoms the same. Then add the tops with their signs.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Different signs: 3 − 1.5.', false];
    PV.ask(sc, { kind: 'pad', n: 1.5, max: 4, neg: true, dec: true, say: 'Add. Use − for below zero.', show: B('−1.5 + 3 = ' + Q), short: '−1.5 + 3', why: '3 − 1.5 = 1.5. The 3 is bigger, and it is plus: <b>1.5</b>.', pay: '1.5!' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Different signs: take the smaller size away.', true];
    PV.ask(sc, { kind: 'who', say: 'What is −2.5 + 4? Who\'s right?', show: B('−2.5 + 4'),
      opts: [{ name: 'Avrumi', say: '1.5. 4 − 2.5, and the 4 wins.', pic: PIC.avrumi }, { name: 'Binyamin', say: '−6.5. I added the sizes.', pic: PIC.binyamin }, { name: 'Yehuda', say: '−1.5. I kept the minus.', pic: PIC.yehuda }], right: 0,
      why: 'Different signs: 4 − 2.5 = 1.5. The 4 is bigger and plus: <b>1.5</b>. Binyamin added the sizes. Yehuda kept the wrong sign.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Change − to + the opposite.', true]; PV.ask(sc, I.same(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find a number both bottoms multiply up to. Change each fraction to match.', true]; PV.ask(sc, I.frac(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five stops of the trip, each from the one before (heights in km, about) */
  var STOP = [
    ['Yerushalayim is about 0.8 km above the sea. The bus goes down 1.2 km.', '0.8 − 1.2', -0.4, 'Where is the bus now?'],
    ['From the shore at −0.4 km, they climb Masada. They go up 0.45 km.', '−0.4 + 0.45', 0.05, 'How high is the top?'],
    ['The top is at 0.05 km. The shore is at −0.4 km.', '0.05 − (−0.4)', 0.45, 'How far above the shore?'],
    ['A cave is 0.15 km below the top (0.05 km).', '0.05 − 0.15', -0.1, 'Where is the cave?'],
    ['The cave is at −0.1 km. The shore is at −0.4 km.', '−0.1 − (−0.4)', 0.3, 'How far above the shore?']
  ], si = 0;
  S.push({ id: 'big', sec: 'build', label: 'The trip down and up', run: function bigRun(sc) {
    var o = STOP[si], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five stops. Keep track of the height.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, { kind: 'pad', n: o[2], max: 4, neg: true, dec: true, say: 'Stop ' + (si + 1) + ': ' + o[3], show: '<div class="tstory">' + o[0] + '</div>' + B(o[1] + ' = ' + Q), short: 'stop ' + (si + 1),
      why: o[1] + ' = <b>' + sg(o[2]) + '</b> km.', pay: sg(o[2]) + ' km!' }, 'learn', function (ok) { if (!ok) { bigRun(sc); return; }
      PV.log.product.push({ who: 'Stop ' + (si + 1), slip: o[1] + ' = ' + sg(o[2]) + ' km' }); si++; if (si < STOP.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '3.5 − (−2) = 1.5 ?'),
      opts: ['Taking away a minus adds. It is 3.5 + 2.', 'He should multiply 3.5 by 2.', 'He should have got a minus answer.'], right: 0, n: 'took away a minus',
      why: 'Subtract = add the opposite. The opposite of −2 is 2: 3.5 + 2 = 5.5.', pay: 'Add the opposite!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 5.5, max: 4, neg: true, dec: true, say: 'Fix it. What is the answer?', show: B('3.5 − (−2) = ' + Q), short: 'fix', why: '3.5 + 2 = <b>5.5</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: -18, max: 2, neg: true, say: 'Multiply. Watch the signs.', show: B(sg(-6) + ' × 3 = ' + Q), short: sg(-6) + ' × 3', why: 'Minus times plus is minus: <b>' + sg(-18) + '</b>.' },
      { kind: 'pad', n: 12, max: 2, say: 'How many 1/4s fit in 3?', show: B('3 ÷ 1/4 = ' + Q), short: '3 ÷ 1/4', why: 'Each whole holds 4. 3 × 4 = <b>12</b>.' },
      { kind: 'pad', n: 8, max: 2, say: 'Divide. Move both points.', show: B('4.8 ÷ 0.6 = ' + Q), short: '4.8 ÷ 0.6', why: '48 ÷ 6 = <b>8</b>.' },
      { kind: 'pad', n: 10, max: 2, say: 'Power first.', show: B('3<sup>2</sup> + 1 = ' + Q), short: '3 squared + 1', why: '3 × 3 = 9. 9 + 1 = <b>10</b>.' },
      I.add()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'The <em>same rules</em> work for decimals and fractions.', pic: PIC.scene, alt: PIC.alt, title: 'Your trip heights', home: 'Find a cold day\'s temperature and a warm one. How far apart are they?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g7-rat8a', skill: 'I can add and subtract positive and negative decimals and fractions.', builds: 'Adding and taking away negatives', grower: { label: 'Trip stops', slots: 40 }, screens: S }); });
})();
