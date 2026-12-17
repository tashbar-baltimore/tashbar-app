/* v2/app/g7-math/simp8.js: Level 7 Math, the distributive property and like terms (MATH.ALG.L08.03 on the map; 7.EE.A.1, Pre-Algebra ch. 4).
   I can simplify with the sharing rule and like terms. Builds on g6-math prop7 (same value, new look) and expr7 (letters in expressions).
   Story: packing the bags for the class trip: each list is written short.
   Model: a bracket times a number is that many copies of the bracket (3(n + 4) = (n + 4) + (n + 4) + (n + 4)); like terms are the same kind of thing.
   Kinds: pick (three expressions: the right one and two slips), pad (the missing number), who.
   Two-right test: every choice is an expression; the maker checks each one at n = 1, 2, 3 and 7 against the question, and keeps a set only when
   exactly one choice has the same value for every n (so no decoy is just the right one in another order).
   Mistake met head-on: 3(n + 4) = 3n + 4 (shared with n only). Big moment: five packing lists: write each short, then count it for one n. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/dead-sea-salt-shore.webp', alt: 'The Yam HaMelach: still turquoise water with white salt on the rocks, and desert cliffs behind',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  /* an expression k·n + c as text and as a value */
  var term = function (k) { return k === 1 ? 'n' : k === -1 ? '−n' : sg(k) + 'n'; };
  var X = function (k, c) { var t = k ? term(k) : ''; if (!c) return t || '0'; if (!t) return sg(c); return t + (c > 0 ? ' + ' + c : ' − ' + (-c)); };
  var E = function (k, c) { return { t: X(k, c), k: k, c: c }; };
  var NS = [1, 2, 3, 7];
  /* the right one first, then the slips; null when two choices read the same or a slip has the right value */
  var three = function (f, right, slips) { var same = function (e) { return NS.every(function (n) { return e.k * n + e.c === f(n); }); };
    if (!same(right)) throw new Error('simp8: the right choice is not the same as the question');
    /* MISTAKES 7c: most of the time try the slips as long as the right one first, so the longest choice is not the answer by habit */
    if (R(0, 9) < 7) slips = slips.map(function (e) { return [Math.abs(e.t.length - right.t.length) + Math.random(), e]; }).sort(function (x, y) { return x[0] - y[0]; }).map(function (x) { return x[1]; });
    var out = [right]; slips.forEach(function (e) { if (out.length < 3 && !same(e) && out.every(function (o) { return o.t !== e.t; })) out.push(e); });
    return out.length === 3 ? out.map(function (e) { return e.t; }) : null; };
  var inner = function (k, s) { return (k === 1 ? 'n' : k + 'n') + (s > 0 ? ' + ' + s : ' − ' + (-s)); };   /* k·n + s inside a bracket */
  var pp = function (v) { return v < 0 ? '(' + sg(v) + ')' : String(v); };
  var lead = function (a) { return a === -1 ? '−' : sg(a); };
  var I = {
    /* share it out: a(kn + s) */
    share: function (neg) { for (;;) { var a = neg ? -R(2, 6) : R(2, 9), k = R(0, 2) ? 1 : R(2, 4), s = R(1, 9) * (neg || R(0, 2) ? (R(0, 1) ? 1 : -1) : 1);
      var f = function (n) { return a * (k * n + s); }, o = three(f, E(a * k, a * s), [E(a * k, s), E(k, a * s), E(a * k, -a * s), E(a + k, s), E(a * k, a + s), E(a + k, a * s)]);
      if (!o) continue;
      return G4.shuf({ kind: 'pick', say: 'Share it out. Which is the same?', show: B(lead(a) + '(' + inner(k, s) + ')'), opts: o, right: 0, n: o[0], short: lead(a) + '(' + inner(k, s) + ')',
        why: lead(a) + ' times each part: ' + sg(a) + ' × ' + (k === 1 ? 'n' : k + 'n') + ' = ' + term(a * k) + '. ' + sg(a) + ' × ' + pp(s) + ' = ' + sg(a * s) + '. So <b>' + o[0] + '</b>.' }); } },
    /* the missing number: a(n + b) = an + ? */
    miss: function () { var a = R(2, 9), b = R(2, 9);
      return { kind: 'pad', n: a * b, max: 3, neg: true, say: 'Share it out. What is the missing number?', show: B(a + '(n + ' + b + ') = ' + a + 'n + ' + Q), short: a + '(n + ' + b + ')',
        why: a + ' times each part. ' + a + ' × ' + b + ' = <b>' + a * b + '</b>.' }; },
    /* like terms: pn + c + qn, or pn + c − qn */
    like: function (minus, neg) { for (;;) { var p = R(2, 9), q = R(2, 9), c = R(1, 9), sq = minus ? -1 : 1;
      if (neg && p >= q) continue; if (minus && !neg && p <= q) continue;
      var k = p + sq * q, show = p + 'n + ' + c + (minus ? ' − ' : ' + ') + q + 'n', f = function (n) { return k * n + c; };
      var o = three(f, E(k, c), [E(k + c, 0), E(p * q, c), E(p + q, c), E(-k, c), E(k, -c)]); if (!o) continue;
      return G4.shuf({ kind: 'pick', say: 'Put like terms together. Which is the same?', show: B(show), opts: o, right: 0, n: o[0], short: show,
        why: 'The n terms: ' + p + 'n ' + (minus ? '− ' : '+ ') + q + 'n = ' + term(k) + '. The ' + c + ' has no n, so it stays: <b>' + o[0] + '</b>.' }); } },
    /* both: a(n + b) + qn */
    full: function () { for (;;) { var a = R(2, 6), b = R(1, 9) * (R(0, 1) ? 1 : -1), q = R(2, 8), f = function (n) { return a * (n + b) + q * n; };
      var o = three(f, E(a + q, a * b), [E(a + q, b), E(1 + q, a * b), E(a * q, a * b), E(a + q + a * b, 0), E(a + q, a + b)]); if (!o) continue;
      return G4.shuf({ kind: 'pick', say: 'Share first. Then put like terms together.', show: B(a + '(' + inner(1, b) + ') + ' + q + 'n'), opts: o, right: 0, n: o[0], short: a + '(' + inner(1, b) + ') + ' + q + 'n',
        why: 'Share: ' + X(a, a * b) + '. Then ' + a + 'n + ' + q + 'n = ' + (a + q) + 'n. So <b>' + o[0] + '</b>.' }); } }
  };
  var LEVELS = [
    { name: 'Level 1: share it out', n: 6, gen: function (k) { return [function () { return I.share(); }, I.miss, function () { return I.share(); }, I.miss, function () { return I.share(); }, I.miss][k](); } },
    { name: 'Level 2: like terms', n: 6, gen: function (k) { return [function () { return I.like(); }, function () { return I.like(true); }, I.miss, function () { return I.like(); }, function () { return I.share(); }, function () { return I.like(true); }][k](); } },
    { name: 'Level 3: both, and below zero', n: 6, gen: function (k) { return [I.full, function () { return I.share(true); }, I.full, function () { return I.like(true, true); }, I.full, function () { return I.share(true); }][k](); } }
  ];
  var checkSet = function () { return [I.miss(), I.share(), I.like(), I.full(), I.share(true), I.like(true, true)]; };   /* not I.share first: the mixed review ends with it (MISTAKES 3f) */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Packing for the trip', run: function (sc) {
    PV.show(sc, STAGE.say('Pack the bags for the <em>trip</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>There are 3 bags.</p><p>Each bag gets n sandwiches and 4 apples.</p><p>Avrumi writes 3(n + 4).</p><p>How many apples is that?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Packing for the trip', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How many apples in the 3 bags?', show: B('3(n + 4)'), opts: ['4', '12', '7'], right: 1, n: '12',
      why: 'Each bag gets 4 apples. 3 bags: 3 × 4 = <b>12</b>. The 3 multiplies the apples too.', pay: '12 apples!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up! What is the missing number?', show: B('6 × 47 = 6 × 40 + 6 × ' + Q), short: '6 × 47', why: '47 is 40 + 7. Share the 6 with both: <b>7</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 17, max: 2, say: 'Warm-up! Put 4 in for n.', show: B('5n − 3, n = 4'), short: '5n − 3', why: '5 × 4 = 20. 20 − 3 = <b>17</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the sharing rule', run: function (sc) {
    G4.worked(sc, 'A number times a <em>bracket</em>.', steps(['3(n + 4)', '(n + 4) + (n + 4) + (n + 4)', 'n + n + n + 4 + 4 + 4', '3n + 12']),
      ['3 times (n + 4).', 'That is 3 copies of n + 4.', 'Three n\'s and three 4\'s.', '3n + 12. The 3 went to both parts.'], 'Times a bracket: share the number with every part inside.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: like terms', run: function (sc) {
    G4.worked(sc, '<em>Like terms</em> have the same letter.', steps(['3n + 2n', 'n + n + n + n + n', '5n', '5n + 4']),
      ['3n and 2n are like terms.', 'Three n\'s and two more n\'s.', 'Add the numbers: 5n.', '5n and 4 are not alike. 5n + 4 stays.'], 'Add like terms. A number with no n stays apart.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: simplify', run: function (sc) {
    G4.worked(sc, 'Share first. Then <em>join</em> like terms.', steps(['2(n + 3) + 4n', '2n + 6 + 4n', '6n + 6']),
      ['2 times (n + 3), plus 4n.', 'Share the 2: 2n + 6. The 4n stays.', 'Join 2n and 4n: 6n + 6.'], 'Simplify: share, then join like terms.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: a minus outside', run: function (sc) {
    G4.worked(sc, 'Share the <em>minus</em> too.', steps([sg(-2) + '(n − 3)', sg(-2) + ' × n = ' + sg(-2) + 'n', sg(-2) + ' × (' + sg(-3) + ') = 6', sg(-2) + 'n + 6']),
      [sg(-2) + ' times (n − 3).', 'Minus 2 times n is minus 2n.', 'Minus times minus is plus: 6.', 'So it is ' + sg(-2) + 'n + 6.'], 'The sign goes with the number. Share it with every part.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['5 times n, and 5 times 2.', false];
    PV.ask(sc, { kind: 'pad', n: 10, max: 2, neg: true, say: 'Share it out. What is the missing number?', show: B('5(n + 2) = 5n + ' + Q), short: '5(n + 2)', why: '5 × 2 = <b>10</b>.', pay: '10!' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Join only the n terms.', true];
    PV.ask(sc, { kind: 'who', say: 'Simplify 4n + 3 + 2n. Who\'s right?', show: B('4n + 3 + 2n'),
      opts: [{ name: 'Avrumi', say: '9n. I joined them all.', pic: PIC.avrumi }, { name: 'Binyamin', say: '8n + 3. 4 × 2 is 8.', pic: PIC.binyamin }, { name: 'Yehuda', say: '6n + 3. Only n joins n.', pic: PIC.yehuda }], right: 2,
      why: '4n + 2n = 6n. The 3 has no n, so it stays: <b>6n + 3</b>. Avrumi joined the 3 too. Binyamin multiplied 4 × 2.', pay: 'Yehuda joined like terms!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The number outside goes to both parts.', true]; PV.ask(sc, I.share(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Join the n terms. Keep the number.', true]; PV.ask(sc, I.like(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five packing lists: write each short, then count it for one n */
  var LIST = [
    ['There are 4 bags. Each gets n sandwiches and 2 apples.', function (n) { return 4 * (n + 2); }, '4(n + 2)', E(4, 8), [E(4, 2), E(1, 8)], 3],
    ['There are 3 bags. Each gets n drinks and 5 pretzels.', function (n) { return 3 * (n + 5); }, '3(n + 5)', E(3, 15), [E(3, 5), E(1, 15)], 2],
    ['There are 5 bags. Each gets 2n rolls and 1 cake.', function (n) { return 5 * (2 * n + 1); }, '5(2n + 1)', E(10, 5), [E(10, 1), E(7, 5)], 2],
    ['2 bags get n plums and 6 nuts each. A box holds 3n more plums.', function (n) { return 2 * (n + 6) + 3 * n; }, '2(n + 6) + 3n', E(5, 12), [E(5, 6), E(6, 12)], 4],
    ['There are 6 bags of n cookies. Take 2 cookies out of each bag.', function (n) { return 6 * (n - 2); }, '6(n − 2)', E(6, -12), [E(6, -2), E(4, 0)], 5]
  ], li = 0, lst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Packing lists', run: function bigRun(sc) {
    var o = LIST[li], ch = three(o[1], o[3], o[4]), story = '<div class="tstory">' + o[0] + '</div>', hd = G4.bigHead(PIC.scene, PIC.alt, 'Five packing lists. Write each one short.'); window.__big = { ask: true }; STAGE.item();
    if (!lst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'List ' + (li + 1) + ': write it short.', show: story + B(o[2]), opts: ch, right: 0, n: ch[0], short: 'list ' + (li + 1),
      why: 'Share, then join like terms: <b>' + ch[0] + '</b>.' }), 'learn', function (ok) { if (ok) lst = 1; bigRun(sc); }, hd); return; }
    var n = o[5], v = o[1](n);
    PV.ask(sc, { kind: 'pad', n: v, max: 2, neg: true, say: 'List ' + (li + 1) + ': n is ' + n + '. How many things in all?', show: story + B(ch[0] + ', n = ' + n), short: 'list ' + (li + 1) + ' count',
      why: X(o[3].k, 0) + ' = ' + o[3].k * n + '. ' + o[3].k * n + (o[3].c < 0 ? ' − ' + (-o[3].c) : ' + ' + o[3].c) + ' = <b>' + v + '</b>.', pay: v + ' things!' },
    'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'List ' + (li + 1), slip: o[2] + ' = ' + ch[0] }); li++; lst = 0; if (li < LIST.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '3(n + 4) = 3n + 4 ?'),
      opts: ['He gave the 3 to n only. 3 × 4 is 12 too.', 'He should add the 3 and the 4.', 'He should write 3n × 4.'], right: 0, n: 'shared with n only',
      why: 'Put n = 1: 3(1 + 4) = 15, but 3 + 4 = 7. Share the 3 with both parts.', pay: 'Share with every part!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 12, max: 2, neg: true, say: 'Fix it. What is the missing number?', show: B('3(n + 4) = 3n + ' + Q), short: 'fix', why: '3 × 4 = <b>12</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 12, max: 2, neg: true, say: 'Multiply. Watch the signs.', show: B(sg(-3) + ' × (' + sg(-4) + ') = ' + Q), short: sg(-3) + ' × (' + sg(-4) + ')', why: 'Minus times minus is plus: <b>12</b>.' },
      { kind: 'pad', n: 6, max: 2, say: 'What is the GCF?', show: B('GCF of 18 and 24 = ' + Q), short: 'GCF 18, 24', why: '18 = 6 × 3. 24 = 6 × 4. The biggest in both: <b>6</b>.' },
      { kind: 'pad', n: 0.36, max: 3, dec: true, say: 'Multiply. Count the places.', show: B('1.2 × 0.3 = ' + Q), short: '1.2 × 0.3', why: '12 × 3 = 36. Two places: <b>0.36</b>.' },
      { kind: 'pad', n: 8, max: 2, say: 'What is the square root?', show: B('√64 = ' + Q), short: '√64', why: '8 × 8 = 64. <b>8</b>.' },
      I.share()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Share with <em>every part</em>. Join like terms.', pic: PIC.scene, alt: PIC.alt, title: 'Your packing lists', home: 'Pack a bag at home. Write its list short, like 3(n + 2).' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g7-simp8', skill: 'I can simplify with the sharing rule and like terms.', builds: 'Same value, new look (the properties)', grower: { label: 'Bags packed', slots: 40 }, screens: S }); });
})();
