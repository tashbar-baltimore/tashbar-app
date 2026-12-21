/* v2/app/g6-math/prop7.js: Level 6 Math, properties: the same value, a new look (MATH.ALG.L07.05 on the map; 6.EE.A.3, 6.EE.A.4, 6.NS.B.4).
   I can change how a problem looks and keep its value. Builds on g5-math mul6 (multiply by 2 digits) and g6-math exp7 (the order).
   Story: the Chanukah sefarim sale: booth totals done in the head. Three moves: swap the order (commutative), group another way
   (associative), share the × (distributive), and the share run backwards (5 × 9 + 5 × 1 = 5 × 10). The area kind (pv.js) is the model:
   the number splits by place and he writes each part. Mistake met head-on: 3 × (4 + 5) is not 3 × 4 + 5.
   Big moment: five booth totals in the head, each a different split (two parts, three parts, a zero tens, 99). */
(function () {
  var R = PV.rnd, B = G4.big, X = PV.X, T = PV.xtxt, V = PV.xval;
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var SWAP = 'Swap the order', GROUP = 'Group another way', SHARE = 'Share the ×';
  var ex = function (t, say, why) { return { kind: 'expr', t: t, n: V(t), say: say || 'Work it out. Tap the sign to do first.', short: T(t), why: why || T(t) + ' = <b>' + PV.fmt(V(t)) + '</b>.' }; };
  var I = {
    /* which one has the same value? (one of the three moves; the two decoys use the same numbers) */
    same: function () { var k = R(0, 2), a = R(3, 9), b = R(2, 9), c = R(2, 9), show, opts, why;
      if (k === 0) { while (a + b * c === a * (b + c)) c = R(2, 9);   /* 3 × (4 + 9) = 3 + 4 × 9 = 39: never a decoy that is also right (MISTAKES 3) */
        show = a + ' × (' + b + ' + ' + c + ')'; opts = [a + ' × ' + b + ' + ' + a + ' × ' + c, a + ' × ' + b + ' + ' + c, a + ' + ' + b + ' × ' + c];
        why = 'Share the ' + a + ' with both: <b>' + opts[0] + '</b>. Both are ' + a * (b + c) + '.'; }
      else if (k === 1) { b = 25; c = 4; a = R(3, 9); show = a + ' × ' + b + ' × ' + c; opts = [b + ' × ' + c + ' × ' + a, b + ' + ' + c + ' + ' + a, b + ' × ' + c + ' + ' + a];
        why = 'Swap the order of the ×: <b>' + opts[0] + '</b>. Both are ' + a * 100 + '.'; }
      else { b = R(11, 19); c = 20 - b; a = R(12, 39); show = '(' + a + ' + ' + b + ') + ' + c; opts = [a + ' + (' + b + ' + ' + c + ')', '(' + a + ' × ' + b + ') + ' + c, a + ' + ' + b + ' × ' + c];
        why = 'Group another way: <b>' + opts[0] + '</b> = ' + a + ' + 20. Both are ' + (a + 20) + '.'; }
      return G4.shuf({ kind: 'pick', say: 'Which one has the same value?', show: B(show), opts: opts, right: 0, n: opts[0], short: show, why: why }); },
    /* name the move (each name is right somewhere) */
    name: function () { var k = R(0, 2), a = R(3, 9), b = R(2, 9), c = R(2, 9), show, right;
      if (k === 0) { show = a + ' × ' + b + ' = ' + b + ' × ' + a; right = SWAP; while (b === a) b = R(2, 9); show = a + ' × ' + b + ' = ' + b + ' × ' + a; }
      else if (k === 1) { show = '(' + a + ' × ' + b + ') × ' + c + ' = ' + a + ' × (' + b + ' × ' + c + ')'; right = GROUP; }
      else { show = a + ' × (' + b + ' + ' + c + ') = ' + a + ' × ' + b + ' + ' + a + ' × ' + c; right = SHARE; }
      var why = { }; why[SWAP] = 'The same numbers, in a new order.'; why[GROUP] = 'The same order. Only the ( ) moved.'; why[SHARE] = 'The ' + a + ' multiplies each part.';
      return G4.shuf({ kind: 'pick', say: 'Which move is it?', show: B(show), opts: [right].concat([SWAP, GROUP, SHARE].filter(function (o) { return o !== right; })), right: 0, n: right, short: show, why: '<b>' + right + '</b>. ' + why[right] }); },
    /* the missing number in a share */
    miss: function () { var a = R(3, 9), b = R(2, 9), c = R(2, 9), k = R(0, 1);
      if (k === 0) return { kind: 'pad', n: c, max: 2, say: 'What number is missing?', show: B(a + ' × (' + b + ' + ' + c + ') = ' + a + ' × ' + b + ' + ' + a + ' × <span style="color:#e0452b">?</span>'), short: 'missing in ' + a + ' × (' + b + ' + ' + c + ')',
        why: 'The ' + a + ' multiplies each part: ' + a + ' × ' + b + ' and ' + a + ' × <b>' + c + '</b>.' };
      return { kind: 'pad', n: a, max: 2, say: 'What number is missing?', show: B(a + ' × (' + b + ' + ' + c + ') = <span style="color:#e0452b">?</span> × ' + b + ' + ' + a + ' × ' + c), short: 'missing in ' + a + ' × (' + b + ' + ' + c + ')',
        why: 'The same ' + a + ' multiplies both parts: <b>' + a + '</b> × ' + b + '.' }; },
    /* multiply in your head by splitting (the area model) */
    split: function () { var b = R(3, 9), a = R(2, 9) * 10 + R(1, 9); return { kind: 'area', a: a, b: b, n: a * b, say: 'Split ' + a + '. Work out ' + b + ' × ' + a + '.', short: b + ' × ' + a,
        why: b + ' × ' + Math.floor(a / 10) * 10 + ' = ' + b * Math.floor(a / 10) * 10 + '. ' + b + ' × ' + a % 10 + ' = ' + b * (a % 10) + '. Add: <b>' + a * b + '</b>.' }; },
    /* which two first? the pair that makes 10 or 100 */
    friendly: function () { var k = R(0, 2), p = [[25, 4], [5, 2], [125, 8]][k], m = (k === 1 ? [13, 17, 19] : [3, 7, 9])[R(0, 2)], f = p[0] * p[1];   /* m odd, never 5 or 15: no other pair makes a round number (MISTAKES 3) */
      return G4.shuf({ kind: 'pick', say: 'Which two do you multiply first?', show: B(p[0] + ' × ' + m + ' × ' + p[1]), opts: [p[0] + ' × ' + p[1], p[0] + ' × ' + m, m + ' × ' + p[1]], right: 0, n: p[0] + ' × ' + p[1], short: p[0] + ' × ' + m + ' × ' + p[1],
        why: p[0] + ' × ' + p[1] + ' = ' + f + ', an easy number. Then ' + f + ' × ' + m + ' = <b>' + f * m + '</b>.' }); },
    /* the share backwards: one × for both parts */
    back: function () { var a = R(3, 9), b = R(2, 8), c = 10 - b;
      if (R(0, 1)) return { kind: 'pad', n: c, max: 2, say: 'What number is missing?', show: B(a + ' × ' + b + ' + ' + a + ' × ' + c + ' = ' + a + ' × (' + b + ' + <span style="color:#e0452b">?</span>)'), short: 'back to ' + a + ' × (' + b + ' + ' + c + ')',
        why: 'Both parts have × ' + a + '. Put the other numbers in the ( ): ' + b + ' + <b>' + c + '</b>.' };
      return { kind: 'pad', n: a * 10, max: 3, say: 'Take the × out once. Then work it out.', show: B(a + ' × ' + b + ' + ' + a + ' × ' + c + ' = <span style="color:#e0452b">?</span>'), short: a + ' × ' + b + ' + ' + a + ' × ' + c,
        why: a + ' × (' + b + ' + ' + c + ') = ' + a + ' × 10 = <b>' + a * 10 + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: same value, new look', n: 6, gen: function (k) { return [I.same, I.name, I.miss, I.same, I.name, I.miss][k](); } },
    { name: 'Level 2: split to multiply', n: 6, gen: function (k) { return [I.split, I.miss, I.split, I.friendly, I.split, I.back][k](); } },
    { name: 'Level 3: pick your move', n: 6, gen: function (k) { return [I.friendly, I.back, I.name, I.split, I.same, I.back][k](); } }
  ];
  var checkSet = function () { return [I.same(), I.name(), I.miss(), I.split(), I.friendly(), I.back()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Booth totals', run: function (sc) {
    PV.show(sc, STAGE.say('No paper at the <em>booth</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>6 boys each buy a sefer.</p><p>Each sefer costs $47.</p><p>Can you add it up in your head?</p></div></div>');
    PV.next('Let\'s try');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Booth totals', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Which one equals 6 × 47?', show: B('6 × 47'), opts: ['6 × 4 + 7', '6 × 40 + 6 × 7', '6 + 47 + 6'], right: 1, n: '6 × 40 + 6 × 7',
      why: '47 is 40 and 7. 6 × 40 = 240. 6 × 7 = 42. Together: <b>$282</b>.', pay: '$282!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'mul2', a: 34, b: 12, n: 408, say: 'Warm-up! Multiply 34 × 12.', short: '34 × 12', why: '34 × 2 = 68. 34 × 10 = 340. Add: <b>408</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = ex(X('+', 3, X('×', X('^', 2, 2), 5)), 'Warm-up! Power, then ×, then +.'); it.why = '2<sup>2</sup> = 4. 4 × 5 = 20. 3 + 20 = <b>23</b>.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: swap the order', run: function (sc) {
    G4.worked(sc, '<em>Swap the order</em> of + or ×.', steps(['25 + 9 + 75', '25 + 75 + 9', '100 + 9', '109']),
      ['25 + 9 + 75.', 'Swap: 25 and 75 sit side by side.', '25 + 75 = 100.', '100 + 9 = 109. The same value.'], 'Swap the order: the value stays (commutative).');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: group another way', run: function (sc) {
    G4.worked(sc, '<em>Group</em> another way.', steps(['(7 × 25) × 4', '7 × (25 × 4)', '7 × 100', '700']),
      ['(7 × 25) × 4.', 'Move the ( ) to 25 × 4.', '25 × 4 = 100.', '7 × 100 = 700.'], 'Group another way: the value stays (associative).');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: share the ×', run: function (sc) {
    G4.worked(sc, '<em>Share</em> the × with each part.', steps(['6 × 47', '6 × (40 + 7)', '6 × 40 + 6 × 7', '240 + 42', '282']),
      ['6 × 47.', '47 is 40 and 7.', 'The 6 multiplies each part.', '6 × 40 = 240. 6 × 7 = 42.', '240 + 42 = 282.'], 'Share the ×: each part gets it (distributive).');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: share it back', run: function (sc) {
    G4.worked(sc, 'Share it <em>back</em>.', steps(['5 × 9 + 5 × 1', '5 × (9 + 1)', '5 × 10', '50']),
      ['5 × 9 + 5 × 1.', 'Both parts have × 5.', '9 + 1 = 10.', '5 × 10 = 50.'], 'The same × in both parts? Take it out once.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Split 23 into 20 and 3.', false];
    PV.ask(sc, { kind: 'area', a: 23, b: 4, n: 92, say: 'Split 23. Work out 4 × 23.', short: '4 × 23', why: '4 × 20 = 80. 4 × 3 = 12. Add: <b>92</b>.', pay: '92!' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The 5 multiplies both parts.', true];
    PV.ask(sc, { kind: 'who', say: 'Which equals 5 × (8 + 2)? Who\'s right?', show: B('5 × (8 + 2)'),
      opts: [{ name: 'Avrumi', say: '5 × 8 + 2', pic: PIC.avrumi }, { name: 'Binyamin', say: '5 × 8 + 5 × 2', pic: PIC.binyamin }, { name: 'Yehuda', say: '5 + 8 × 2', pic: PIC.yehuda }], right: 1,
      why: 'The 5 multiplies both parts: <b>5 × 8 + 5 × 2</b> = 50. Avrumi gave the 5 to the 8 only (42).', pay: 'Binyamin shared the 5!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Did the numbers move, or the ( )?', true]; PV.ask(sc, I.name(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which part is missing its ×?', true]; PV.ask(sc, I.miss(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five booth totals, each a different split */
  var BOOTH = [
    ['6 boys each buy a $47 sefer.', 47, 6],
    ['3 families each buy a $99 set of sefarim.', 99, 3],
    ['4 shuls each order $125 of donuts.', 125, 4],
    ['8 boys each pay $205 for a trip.', 205, 8],
    ['7 boys each buy a $52 menorah.', 52, 7]
  ], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Booth totals', run: function bigRun(sc) {
    var o = BOOTH[bi], n = o[1] * o[2], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five booth totals. No paper!'); window.__big = { ask: true }; STAGE.item();
    var it = { kind: 'area', a: o[1], b: o[2], n: n, say: 'Booth ' + (bi + 1) + ': split it.', show: '<div class="tstory">' + o[0] + ' What is the total?</div>', short: o[2] + ' × ' + o[1],
      why: 'Split ' + o[1] + ' by place. Multiply each part by ' + o[2] + '. Add: <b>$' + PV.fmt(n) + '</b>.', pay: '$' + PV.fmt(n) + '!' };
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Booth ' + (bi + 1), slip: o[2] + ' × $' + o[1] + ' = $' + PV.fmt(n) }); bi++; if (bi < BOOTH.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '3 × (4 + 5) = 3 × 4 + 5 = 17 ?'),
      opts: ['He gave the 3 to the 4 only.', 'He added 4 + 5 wrong.', 'Nothing. It is right.'], right: 0, n: 'shared with one part',
      why: 'The 3 multiplies both parts: 3 × 4 + 3 × 5 = 12 + 15 = 27. He left out 3 × 5.', pay: 'Share it with both!' }, 'learn', function () {
      var it = ex(X('+', X('×', 3, 4), X('×', 3, 5)), 'Fix it. Work it out.'); it.why = '12 + 15 = <b>27</b>.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'ldiv', a: 936, b: 24, n: 39, r: 0, say: 'Divide 936 ÷ 24.', short: '936 ÷ 24', why: '93 ÷ 24: 3. 93 − 72 = 21. 216 ÷ 24 = 9. <b>39</b>.' },
      ex(X('+', X('^', 2, 3), X('×', 3, 4)), 'Powers first.', '2<sup>3</sup> = 8. 3 × 4 = 12. 8 + 12 = <b>20</b>.'),
      { kind: 'mul2', a: 125, b: 18, n: 2250, say: 'Multiply 125 × 18.', short: '125 × 18', why: '125 × 8 = 1,000. 125 × 10 = 1,250. Add: <b>2,250</b>.' },
      { kind: 'pad', n: 70, max: 5, say: 'What is 4,200 ÷ 60?', show: B('4,200 ÷ 60 = <span style="color:#e0452b">?</span>'), why: '420 ÷ 6 = <b>70</b>.' },
      I.split()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Swap, group, <em>share</em>: the value stays!', pic: PIC.scene, alt: PIC.alt, title: 'Your booth totals', home: 'At the store, work out 4 of something in your head. Split the price.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-prop7', skill: 'I can change how it looks and keep its value.', builds: 'Multiplying by 2 digits, and powers in the order', grower: { label: 'Booth totals', slots: 40 }, screens: S }); });
})();
