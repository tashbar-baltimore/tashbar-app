/* v2/app/g6-math/dec7.js: Level 6 Math, multiply and divide decimals (MATH.OPS.L07.02 on the map; 6.NS.B.3).
   I can multiply and divide decimals. Builds on g5-math pv6a (decimal places) and mul6 (multiply big numbers).
   Story: the Chanukah sefarim sale: donuts at $1.25, oil by the kilogram, the money split three ways.
   Model: count the places: 1.2 × 0.3 is 12 × 3 = 36, then 2 places: 0.36. Divide by a decimal: move both points (4.8 ÷ 0.6 = 48 ÷ 6).
   Kinds: pick (where the point goes, each of the three is right somewhere; estimate first), pad with the point key, who.
   Mistake met head-on: 0.3 × 0.2 = 0.6. Big moment: five price tags at the sale, worked on the keypad. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var D = function (x) { return Math.round(x * 10000) / 10000; };   /* no float dust: 0.1 × 3 is 0.3 */
  var dec = function (whole, places) { return D(whole / Math.pow(10, places)); };   /* 12 and 1 place: 1.2 */
  var plc = function (x) { var s = String(x), i = s.indexOf('.'); return i < 0 ? 0 : s.length - i - 1; };
  var money = function (x) { return '$' + x.toFixed(2); };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* two factors with p and q places whose digits do not end in 0 */
  var pair = function (p, q) { for (;;) { var a = R(p ? 11 : 2, p ? 49 : 9), b = R(q ? 2 : 3, q ? 9 : 9); if (a % 10 && (a * b) % 10) return [a, b]; } };
  var I = {
    /* where the point goes: the digits are given; the three choices are the same digits with 1, 2 or 3 places (each right somewhere) */
    place: function () { var k = R(0, 2), pq = [[1, 1], [1, 0], [2, 1]][k], ab = pair(pq[0], pq[1]), a = dec(ab[0], pq[0]), b = dec(ab[1], pq[1]), p = pq[0] + pq[1], dg = ab[0] * ab[1];
      var opts = [1, 2, 3].map(function (n) { return String(dec(dg, n)); }), right = String(dec(dg, p));
      return { kind: 'pick', say: 'Where does the point go?', show: B(a + ' × ' + b + ' = ' + Q) + '<p class="tstory">' + ab[0] + ' × ' + ab[1] + ' = ' + dg + '</p>', opts: opts, right: opts.indexOf(right), n: right, short: a + ' × ' + b,
        why: a + ' has ' + pq[0] + ' place' + (pq[0] > 1 ? 's' : '') + '. ' + b + ' has ' + pq[1] + '. So ' + p + ' places: <b>' + right + '</b>.' }; },
    /* multiply on the keypad */
    mul: function () { var k = R(0, 1), pq = k ? [1, 1] : [2, 0], ab = pair(pq[0], pq[1]), a = dec(ab[0], pq[0]), b = dec(ab[1], pq[1]), n = dec(ab[0] * ab[1], pq[0] + pq[1]);
      return { kind: 'pad', n: n, max: 4, dec: true, say: 'Multiply. Count the places.', show: B(a + ' × ' + b + ' = ' + Q), short: a + ' × ' + b,
        why: ab[0] + ' × ' + ab[1] + ' = ' + ab[0] * ab[1] + '. ' + (pq[0] + pq[1]) + ' places: <b>' + n + '</b>.' }; },
    /* divide: by a whole number (the point goes straight up) or by a decimal (move both points) */
    div: function () { var k = R(0, 1), q = R(2, 9), c, a, n;
      if (k === 0) { c = R(2, 9); var m = R(11, 39); while (m % 10 === 0) m = R(11, 39); n = dec(m, 1); a = dec(m * c, 1);
        return { kind: 'pad', n: n, max: 3, dec: true, say: 'Divide. The point goes straight up.', show: B(a + ' ÷ ' + c + ' = ' + Q), short: a + ' ÷ ' + c,
          why: m * c + ' ÷ ' + c + ' = ' + m + '. Put the point back: <b>' + n + '</b>.' }; }
      c = dec(R(2, 9), 1); a = D(c * q);
      return { kind: 'pad', n: q, max: 2, dec: true, say: 'Move both points. Then divide.', show: B(a + ' ÷ ' + c + ' = ' + Q), short: a + ' ÷ ' + c,
        why: 'Move both points one place: ' + D(a * 10) + ' ÷ ' + D(c * 10) + ' = <b>' + q + '</b>.' }; },
    /* estimate first: round each, then multiply (the right one is sometimes the smallest, sometimes the middle, sometimes the biggest) */
    est: function () { var x = R(2, 9), y = R(2, 9), sm = R(0, 1), w = sm ? D(x / 10) : x, a = D((x * 10 + (R(0, 1) ? 1 : -1) * R(1, 3)) / (sm ? 100 : 10)), b = D(y + (R(0, 1) ? 1 : -1) * R(1, 3) / 10), e = D(w * y), pos = R(0, 2);
      var opts = [0, 1, 2].map(function (k) { return String(D(e * Math.pow(10, k - pos))); });
      return { kind: 'pick', say: 'About how much? Round first.', show: B(a + ' × ' + b), opts: opts, right: pos, n: String(e), short: 'about ' + a + ' × ' + b,
        why: a + ' is about ' + w + '. ' + b + ' is about ' + y + '. ' + w + ' × ' + y + ' = <b>' + e + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: where the point goes', n: 6, gen: function (k) { return [I.place, I.mul, I.est, I.place, I.mul, I.place][k](); } },
    { name: 'Level 2: multiply decimals', n: 6, gen: function (k) { return [I.mul, I.est, I.mul, I.place, I.mul, I.div][k](); } },
    { name: 'Level 3: divide decimals', n: 6, gen: function (k) { return [I.div, I.mul, I.div, I.est, I.div, I.mul][k](); } }
  ];
  var checkSet = function () { return [I.place(), I.mul(), I.est(), I.div(), I.mul(), I.div()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Donuts at the sale', run: function (sc) {
    PV.show(sc, STAGE.say('Hot <em>donuts</em> at the sefarim sale!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>One donut costs $1.25.</p><p>Avi buys 3 donuts.</p><p>What does he pay?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Donuts at the sale', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What does Avi pay?', show: B('3 × $1.25'), opts: ['$37.50', '$3.75', '$0.38'], right: 1, n: '$3.75',
      why: '125 × 3 = 375. Cents have 2 places: <b>$3.75</b>. About 3 × $1 = $3, so it fits.', pay: '$3.75!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 1302, max: 4, say: 'Warm-up! Multiply.', show: B('42 × 31 = ' + Q), short: '42 × 31', why: '42 × 30 = 1,260. 42 × 1 = 42. Add: <b>1,302</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Warm-up! How many places after the point?', show: B('3.75'), opts: ['2', '1', '3'], right: 0, n: '2', short: 'places in 3.75', why: '3.<b>75</b>: two digits after the point. <b>2</b> places.' }), 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: count the places', run: function (sc) {
    G4.worked(sc, 'Multiply. Then <em>count the places</em>.', steps(['1.2 × 0.3', '12 × 3 = 36', '1 place + 1 place = 2 places', '0.36']),
      ['1.2 times 0.3.', 'Forget the points: 12 × 3 = 36.', '1.2 has 1 place. 0.3 has 1.', 'Two places: 0.36.'], '1.2 × 0.3 = 0.36.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: does it fit?', run: function (sc) {
    G4.worked(sc, '<em>Estimate</em> to check the point.', steps(['4.9 × 2.1', '49 × 21 = 1,029', '2 places: 10.29', 'About 5 × 2 = 10']),
      ['4.9 times 2.1.', '49 × 21 = 1,029.', 'Two places: 10.29.', 'About 5 × 2 = 10. It fits!'], 'An estimate tells you where the point goes.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: divide by a whole', run: function (sc) {
    G4.worked(sc, 'By a whole number: point goes <em>straight up</em>.', steps(['7.2 ÷ 3', '72 ÷ 3 = 24', '2.4']),
      ['7.2 divided by 3.', 'Divide like whole numbers: 24.', 'The point goes straight up: 2.4.'], '7.2 ÷ 3 = 2.4.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: divide by a decimal', run: function (sc) {
    G4.worked(sc, 'Divide by a decimal: <em>move both points</em>.', steps(['4.8 ÷ 0.6', '48 ÷ 6', '8']),
      ['4.8 divided by 0.6.', 'Move both points one place right.', '48 ÷ 6 = 8.'], '4.8 ÷ 0.6 = 48 ÷ 6 = 8.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Multiply 13 × 4. Then count places.', false];
    PV.ask(sc, { kind: 'pad', n: 0.52, max: 3, dec: true, say: 'Multiply 1.3 × 0.4.', show: B('1.3 × 0.4 = ' + Q), short: '1.3 × 0.4', why: '13 × 4 = 52. Two places: <b>0.52</b>.', pay: '0.52!' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count the places in both.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 0.3 × 0.2? Who\'s right?', show: B('0.3 × 0.2'),
      opts: [{ name: 'Avrumi', say: '0.6', pic: PIC.avrumi }, { name: 'Binyamin', say: '6', pic: PIC.binyamin }, { name: 'Yehuda', say: '0.06', pic: PIC.yehuda }], right: 2,
      why: '3 × 2 = 6. Two places: <b>0.06</b>. Avrumi counted 1 place. Binyamin forgot the points.', pay: 'Yehuda counted 2 places!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Divide 96 by 4. Point straight up.', true];
    PV.ask(sc, { kind: 'pad', n: 2.4, max: 3, dec: true, say: 'Divide 9.6 ÷ 4.', show: B('9.6 ÷ 4 = ' + Q), short: '9.6 ÷ 4', why: '96 ÷ 4 = 24. Point straight up: <b>2.4</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Move both points one place.', true]; PV.ask(sc, I.div(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five price tags at the sale */
  var TAG = [
    ['3 donuts at $1.25 each. What do they cost?', '3 × $1.25', 3.75, '125 × 3 = 375. Two places: <b>$3.75</b>.'],
    ['Half a kilogram of oil. Oil is $4.80 a kilogram.', '0.5 × $4.80', 2.4, '$4.80 is 4.8. 5 × 48 = 240. Two places: 2.40. That is <b>$2.40</b>.'],
    ['2.5 kilograms of potatoes at $1.20 a kilogram.', '2.5 × $1.20', 3, '$1.20 is 1.2. 25 × 12 = 300. Two places: 3.00. That is <b>$3</b>.'],
    ['Three boys share $7.50 the same. What does each get?', '$7.50 ÷ 3', 2.5, '750 ÷ 3 = 250. Point straight up: 2.50. That is <b>$2.50</b>.'],
    ['4.5 kilograms of flour. Each bag holds 0.75 kilograms. How many bags?', '4.5 ÷ 0.75', 6, 'Move both points two places: 450 ÷ 75 = <b>6</b>.']
  ], ti = 0;
  S.push({ id: 'big', sec: 'build', label: 'Price tags', run: function bigRun(sc) {
    var o = TAG[ti], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five price tags at the sale.'); window.__big = { ask: true }; STAGE.item();
    var it = { kind: 'pad', n: o[2], max: 4, dec: true, say: 'Tag ' + (ti + 1) + ': work it out.', show: '<div class="tstory">' + o[0] + '</div>' + B(o[1] + ' = ' + Q), short: 'tag ' + (ti + 1), why: o[3], pay: (ti < 4 ? money(o[2]) : o[2] + ' bags') + '!' };
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Tag ' + (ti + 1), slip: o[1] + ' = ' + o[2] }); ti++; if (ti < TAG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '0.4 × 0.2 = 0.8 ?'),
      opts: ['He counted 1 place. There are 2.', 'He should add them.', 'Nothing. It is right.'], right: 0, n: 'one place',
      why: '0.4 has 1 place. 0.2 has 1 place. That makes 2: 0.08.', pay: 'Two places!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 0.08, max: 3, dec: true, say: 'Fix it. Multiply.', show: B('0.4 × 0.2 = ' + Q), short: 'fix', why: '4 × 2 = 8. Two places: <b>0.08</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: -12, max: 2, neg: true, say: 'Multiply. Watch the signs.', show: B(PV.signed(-3) + ' × 4 = ' + Q), short: '−3 × 4', why: 'Different signs: minus. <b>' + PV.signed(-12) + '</b>.' },
      { kind: 'pad', n: 8, max: 2, say: 'What is the GCF of 24 and 32?', show: B('GCF of 24 and 32 = ' + Q), short: 'GCF 24, 32', why: '24 = 8 × 3. 32 = 8 × 4. <b>8</b>.' },
      { kind: 'pad', n: 125, max: 3, say: 'What is 5 to the 3rd power?', show: B('5<sup>3</sup> = ' + Q), short: '5³', why: '5 × 5 × 5 = <b>125</b>.' },
      { kind: 'pad', n: 42, max: 2, say: 'What is 7 × (2 + 4)?', show: B('7 × (2 + 4) = ' + Q), short: '7 × (2 + 4)', why: '7 × 2 + 7 × 4 = 14 + 28 = <b>42</b>.' },
      I.mul()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Count the places. <em>Estimate</em> to check.', pic: PIC.scene, alt: PIC.alt, title: 'Your price tags', home: 'Find a price at home. What do 3 of them cost?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-dec7', skill: 'I can multiply and divide decimals.', builds: 'Decimal places and multiplying big numbers', grower: { label: 'Price tags', slots: 40 }, screens: S }); });
})();
