/* v2/app/g7-math/rat8b.js: Level 7 Math, multiply and divide rational numbers (MATH.NUM.L08.03 on the map; 7.NS.A.2, Pre-Algebra ch. 3).
   I can multiply and divide positive and negative decimals and fractions. Builds on g6-math int7b (sign rules), frac7 and dec7.
   Story: the Yam HaMelach drops about 1.2 m every year; the night cools hour by hour; the bus goes down: each a change times or divided.
   Model: the sign first (same signs: plus; different signs: minus; a zero factor: zero), then the size as in Level 6.
   Kinds: pick (the sign: positive, negative or zero, each right in some draws; three fraction answers with three different values), pad with the minus and point keys, who.
   Mistake met head-on: −0.5 × (−0.4) = −0.2 (minus times minus kept the minus). Big moment: five changes on the trip, each a times or a divide.
   Two-right test: fraction choices differ in value, never only in form (−6/12 and −1/2 are never both there). */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/dead-sea-salt-shore.webp', alt: 'The Yam HaMelach: still turquoise water with white salt on the rocks, and desert cliffs behind',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var p = function (t) { return t.charAt(0) === '−' ? '(' + t + ')' : t; };
  var T = function (v, k) { return sg(Math.round(v * k) / k); };   /* a decimal with at most log10(k) places */
  var nz = function (a, b) { var v; do { v = R(a, b); } while (!v); return v; };
  var sgn = function () { return R(0, 1) ? 1 : -1; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : Math.abs(a); };
  var F = function (n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(Math.abs(n), d) || 1; n /= g; d /= g; return d === 1 ? sg(n) : (n < 0 ? '−' : '') + Math.abs(n) + '/' + d; };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var frac = function () { for (;;) { var d = R(2, 9), n = R(1, d - 1); if (gcd(n, d) === 1) return [n * sgn(), d]; } };
  /* the right fraction first, then two slips, all with different values; null if they clash */
  var three = function (list) { var vals = [], out = []; list.forEach(function (c) { var v = c[0] / c[1]; if (vals.every(function (w) { return Math.abs(w - v) > 1e-9; })) { vals.push(v); out.push(F(c[0], c[1])); } });
    if (out.length < 3) return null;
    /* MISTAKES 3e: aim the right one at a random place (smallest, middle, biggest) among the three, when the slips allow it */
    var want = R(0, 2), idx = [], i, j; for (i = 1; i < out.length; i++) for (j = i + 1; j < out.length; j++) idx.push([i, j]);
    idx = mix(idx); var rank = function (pr) { return [vals[pr[0]], vals[pr[1]]].filter(function (v) { return v < vals[0]; }).length; };
    var hit = idx.filter(function (pr) { return rank(pr) === want; })[0] || idx[0];
    return [out[0], out[hit[0]], out[hit[1]]]; };
  var SIGN = ['positive', 'negative', 'zero'];
  var I = {
    /* the sign first: positive, negative or zero (a zero factor about 1 time in 5) */
    sign: function () { var a = nz(-95, 95), b = nz(-9, 9), z = !R(0, 4), div = R(0, 1) && !z, sa = div ? sg(a / 10) : (z ? '0' : sg(a / 10)), want;
      var show = div ? sa + ' ÷ ' + p(sg(b / 10)) : sa + ' × ' + p(sg(b / 10));
      want = z ? 2 : (a > 0) === (b > 0) ? 0 : 1;
      return { kind: 'pick', say: 'Is the answer positive, negative or zero?', show: B(show), opts: SIGN.slice(), right: want, n: SIGN[want], short: 'sign of ' + show,
        why: z ? 'Zero times any number is <b>zero</b>.' : (want === 0 ? 'Same signs: <b>positive</b>.' : 'Different signs: <b>negative</b>.') }; },
    /* multiply decimals: tenths times tenths or a whole number */
    mul: function () { for (;;) { var a = nz(-49, 49), whole = R(0, 1), b = whole ? nz(-9, 9) : nz(-9, 9), k = whole ? 10 : 100, v = a * b / k; if (a % 10 === 0 || Math.abs(b) === 1 && whole) continue;
      var sb = whole ? sg(b) : sg(b / 10), show = sg(a / 10) + ' × ' + p(sb);
      return { kind: 'pad', n: Math.round(v * 100) / 100, max: 4, neg: true, dec: true, say: 'Multiply. The sign first.', show: B(show + ' = ' + Q), short: show,
        why: ((a > 0) === (b > 0) ? 'Same signs: plus. ' : 'Different signs: minus. ') + Math.abs(a) + ' × ' + Math.abs(b) + ' = ' + Math.abs(a * b) + (whole ? ', one place' : ', two places') + ': <b>' + T(v, 100) + '</b>.' }; } },
    /* divide decimals: the answer is a whole number or has one place */
    div: function () { for (;;) { var q = nz(-12, 12), b = nz(-9, 9), a = q * b; if (Math.abs(b) === 1 || Math.abs(q) < 2 || a % 10 === 0) continue;   /* a in tenths, b in tenths: a/10 ÷ b/10 = q */
      var show = sg(a / 10) + ' ÷ ' + p(sg(b / 10));
      return { kind: 'pad', n: q, max: 3, neg: true, dec: true, say: 'Divide. The sign first.', show: B(show + ' = ' + Q), short: show,
        why: ((q > 0) ? 'Same signs: plus. ' : 'Different signs: minus. ') + 'Move both points: ' + Math.abs(a) + ' ÷ ' + Math.abs(b) + ' = <b>' + sg(q) + '</b>.' }; } },
    /* multiply fractions with signs (slips: the other sign; divided instead) */
    fmul: function () { for (;;) { var x = frac(), y = frac(), o = three([[x[0] * y[0], x[1] * y[1]], [-x[0] * y[0], x[1] * y[1]], [x[0] * y[1], x[1] * y[0]], [-x[0] * y[1], x[1] * y[0]], [x[0] + y[0], x[1] + y[1]], [x[0] * y[0], x[1] + y[1]]]); if (!o) continue;
      var show = F(x[0], x[1]) + ' × ' + p(F(y[0], y[1]));
      return G4.shuf({ kind: 'pick', say: 'Multiply. The sign first.', show: B(show + ' = ' + Q), opts: o, right: 0, n: o[0], short: show,
        why: ((x[0] > 0) === (y[0] > 0) ? 'Same signs: plus. ' : 'Different signs: minus. ') + 'Tops: ' + Math.abs(x[0] * y[0]) + '. Bottoms: ' + x[1] * y[1] + '. So <b>' + o[0] + '</b>.' }); } },
    /* divide fractions with signs (slips: did not flip; the other sign) */
    fdiv: function () { for (;;) { var x = frac(), y = frac(), o = three([[x[0] * y[1], x[1] * y[0]], [x[0] * y[0], x[1] * y[1]], [-x[0] * y[1], x[1] * y[0]], [-x[0] * y[0], x[1] * y[1]], [x[1] * y[0], x[0] * y[1]]]); if (!o) continue;
      var show = F(x[0], x[1]) + ' ÷ ' + p(F(y[0], y[1]));
      return G4.shuf({ kind: 'pick', say: 'Divide. Flip the second, then multiply.', show: B(show + ' = ' + Q), opts: o, right: 0, n: o[0], short: show,
        why: ((x[0] > 0) === (y[0] > 0) ? 'Same signs: plus. ' : 'Different signs: minus. ') + 'Flip ' + F(Math.abs(y[0]), y[1]) + ' to ' + F(y[1], Math.abs(y[0])) + ' and multiply: <b>' + o[0] + '</b>.' }); } },
    /* a change, again and again: k times a drop */
    story: function () { var k = R(2, 9), d = R(2, 19), cool = R(0, 1), up = !R(0, 2), c = up ? d : -d, v = k * c / 10;
      var txt = cool ? 'The air ' + (up ? 'warms' : 'cools') + ' ' + sg(d / 10) + '° each hour. How much does it change in ' + k + ' hours?'
        : 'The water ' + (up ? 'rises' : 'drops') + ' ' + sg(d / 10) + ' cm each day. How much does it change in ' + k + ' days?';
      return { kind: 'pad', n: Math.round(v * 10) / 10, max: 4, neg: true, dec: true, say: 'Use − for a drop.', show: '<div class="tstory">' + txt + '</div>' + B(k + ' × ' + p(sg(c / 10)) + ' = ' + Q), short: k + ' × ' + p(sg(c / 10)),
        why: (up ? 'A rise is a plus change. ' : 'A drop is a minus change. ') + k + ' × ' + p(sg(c / 10)) + ' = <b>' + T(v, 10) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: the sign first', n: 6, gen: function (k) { return [I.sign, I.mul, I.sign, I.mul, I.story, I.mul][k](); } },
    { name: 'Level 2: divide decimals', n: 6, gen: function (k) { return [I.div, I.sign, I.div, I.mul, I.story, I.div][k](); } },
    { name: 'Level 3: fractions', n: 6, gen: function (k) { return [I.fmul, I.fdiv, I.sign, I.fmul, I.div, I.fdiv][k](); } }
  ];
  var checkSet = function () { return [I.sign(), I.mul(), I.div(), I.fmul(), I.story(), I.fdiv()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The sea is shrinking', run: function (sc) {
    PV.show(sc, STAGE.say('The Yam HaMelach is <em>shrinking</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Each year the water drops about 1.2 m.</p><p>A drop is a change of −1.2 m.</p><p>What is the change in 5 years?</p></div></div>');
    PV.next('Let\'s work it out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The sea is shrinking', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What is the change in 5 years?', show: B('5 × (−1.2) = ' + Q), opts: ['6 m', '−6 m', '−0.6 m'], right: 1, n: '−6 m',
      why: '5 drops of 1.2 m: 5 × 1.2 = 6. It went down, so the change is <b>−6 m</b>.', pay: '−6 m!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 21, max: 2, neg: true, say: 'Warm-up! Multiply. Watch the signs.', show: B(sg(-7) + ' × (' + sg(-3) + ') = ' + Q), short: sg(-7) + ' × ' + sg(-3), why: 'Minus times minus is plus: <b>21</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, say: 'Warm-up! Multiply.', show: B('6 × 2/3 = ' + Q), short: '6 × 2/3', why: '6 × 2 = 12. 12 ÷ 3 = <b>4</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the sign first', run: function (sc) {
    G4.worked(sc, 'Find the <em>sign</em> first.', steps(['3 × (−0.5)', 'plus × minus = minus', '−1.5', '−0.5 × (−4) = 2']),
      ['3 times minus 0.5.', 'Different signs: the answer is minus.', '3 × 0.5 = 1.5. So −1.5.', 'Same signs: plus. 0.5 × 4 = 2.'], 'Same signs: plus. Different signs: minus.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: decimals', run: function (sc) {
    G4.worked(sc, 'Sign first. Then <em>count the places</em>.', steps(['−1.2 × 0.3', 'minus × plus = minus', '12 × 3 = 36', '−0.36']),
      ['Minus 1.2 times 0.3.', 'Different signs: minus.', '12 × 3 = 36. There are two places.', 'So −0.36.'], 'The sign and the size are two jobs. Do the sign first.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: fractions', run: function (sc) {
    G4.worked(sc, 'Fractions: sign first, then <em>tops and bottoms</em>.', steps(['−2/3 × 3/4', 'minus × plus = minus', '2 × 3 = 6, 3 × 4 = 12', '−6/12 = −1/2']),
      ['Minus 2/3 times 3/4.', 'Different signs: minus.', 'Tops times tops. Bottoms times bottoms.', '6/12 is 1/2. So −1/2.'], 'Sign first. Tops times tops, bottoms times bottoms.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: divide', run: function (sc) {
    G4.worked(sc, 'Divide: the <em>same sign rule</em>.', steps(['−3/4 ÷ 1/2', 'minus ÷ plus = minus', '3/4 × 2/1 = 6/4', '−6/4 = −3/2', '−4.8 ÷ 0.6 = −8']),
      ['Minus 3/4 divided by 1/2.', 'Different signs: minus.', 'Flip the second and multiply: 6/4.', '6/4 is 3/2. So −3/2.', 'Decimals too: 48 ÷ 6 = 8, and minus.'], 'Divide uses the same sign rule as times.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Minus and minus?', false];
    PV.ask(sc, { kind: 'pick', say: 'Is the answer positive, negative or zero?', show: B('−2.5 × (−0.4)'), opts: SIGN.slice(), right: 0, n: 'positive', short: 'sign of −2.5 × −0.4', why: 'Same signs: <b>positive</b>. It is 1.', pay: 'Positive!' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The sign first. Then 1/2 of 4.', true];
    PV.ask(sc, { kind: 'who', say: 'What is −1/2 × (−4)? Who\'s right?', show: B('−1/2 × (−4)'),
      opts: [{ name: 'Avrumi', say: '−2. Two minuses make a minus.', pic: PIC.avrumi }, { name: 'Binyamin', say: '1/8. I shared 1/2 by 4.', pic: PIC.binyamin }, { name: 'Yehuda', say: '2. Minus times minus is plus.', pic: PIC.yehuda }], right: 2,
      why: 'Same signs: plus. Half of 4 is 2: <b>2</b>. Avrumi kept the minus. Binyamin divided 1/2 by 4.', pay: 'Yehuda is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The sign first. Then count the places.', true]; PV.ask(sc, I.mul(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The sign first. Then tops and bottoms.', true]; PV.ask(sc, I.fmul(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five changes on the trip, each a times or a divide */
  var CH = [
    ['The water drops about 1.2 m each year. What is the change in 5 years?', '5 × (−1.2)', -6],
    ['It dropped 3.6 m in 3 years, the same each year. What is the change each year?', '−3.6 ÷ 3', -1.2],
    ['At night the air cools 1.5° each hour. What is the change in 4 hours?', '4 × (−1.5)', -6],
    ['Each boy\'s bottle loses 1/4 liter each hour. What is the change in 6 hours?', '6 × (−0.25)', -1.5],
    ['The bus goes down 1.2 km in 0.5 hours. What is the change each hour?', '−1.2 ÷ 0.5', -2.4]
  ], ci = 0;
  S.push({ id: 'big', sec: 'build', label: 'Changes on the trip', run: function bigRun(sc) {
    var o = CH[ci], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five changes. A drop is below zero.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, { kind: 'pad', n: o[2], max: 4, neg: true, dec: true, say: 'Change ' + (ci + 1) + ': what is it?', show: '<div class="tstory">' + o[0] + '</div>' + B(o[1] + ' = ' + Q), short: 'change ' + (ci + 1),
      why: o[1] + ' = <b>' + sg(o[2]) + '</b>. A drop is minus.', pay: sg(o[2]) + '!' }, 'learn', function (ok) { if (!ok) { bigRun(sc); return; }
      PV.log.product.push({ who: 'Change ' + (ci + 1), slip: o[1] + ' = ' + sg(o[2]) }); ci++; if (ci < CH.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '−0.5 × (−0.4) = −0.2 ?'),
      opts: ['Minus times minus is plus. It is 0.2.', 'He should add them: −0.9.', 'The point is wrong. It is −2.'], right: 0, n: 'kept the minus',
      why: 'Same signs give plus. 5 × 4 = 20, two places: 0.2.', pay: 'Same signs: plus!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 0.2, max: 3, neg: true, dec: true, say: 'Fix it. What is the answer?', show: B('−0.5 × (−0.4) = ' + Q), short: 'fix', why: 'Plus, and two places: <b>0.2</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 2.5, max: 3, neg: true, dec: true, say: 'Add. Use − for below zero.', show: B('−1.5 + 4 = ' + Q), short: '−1.5 + 4', why: '4 − 1.5 = <b>2.5</b>.' },
      { kind: 'pad', n: -4, max: 2, neg: true, say: 'Solve. n can be below zero.', show: B('n + 7 = 3'), short: 'n + 7 = 3', why: '3 − 7 = <b>' + sg(-4) + '</b>.' },
      { kind: 'pad', n: 12, max: 2, say: 'What is the LCM of 4 and 6?', show: B('LCM of 4 and 6 = ' + Q), short: 'LCM 4, 6', why: 'Count by 6s: 6, 12. 4 goes into 12: <b>12</b>.' },
      { kind: 'pad', n: 7, max: 2, say: 'What is the square root?', show: B('√49 = ' + Q), short: '√49', why: '7 × 7 = 49. <b>7</b>.' },
      I.mul()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'The <em>sign first</em>. Then the size.', pic: PIC.scene, alt: PIC.alt, title: 'Your trip changes', home: 'A candle gets 0.5 cm shorter each hour. What is the change in 3 hours?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g7-rat8b', skill: 'I can multiply and divide positive and negative decimals and fractions.', builds: 'Times and divide with negatives', grower: { label: 'Changes found', slots: 40 }, screens: S }); });
})();
