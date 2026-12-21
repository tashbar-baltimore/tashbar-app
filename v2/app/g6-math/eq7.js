/* v2/app/g6-math/eq7.js: Level 6 Math, one-step equations (MATH.ALG.L07.06 on the map; 6.EE.B.5, 6.EE.B.7).
   I can solve a one-step equation. Builds on g5-math eq6 (find n with the bar model).
   Story: the sefarim sale's mystery prices: each is an equation he writes, then solves.
   Model: the bar with a letter (barq): he taps the move that undoes the equation, then writes n; the undo move does the same to both sides.
   Kinds: pick (which move undoes it: −, +, ÷, × each right somewhere; which value makes it true), barq, pad with the minus key, who.
   Mistake met head-on: n − 6 = 10, so n = 4. Big moment: five mystery prices: pick the equation, then solve it on the bar. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var rep = function (v, k) { return Array.from({ length: k }, function () { return v; }); };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* one equation of each type, with its bar and its undo move */
  var EQ = {
    add: function (n, a) { return { n: n, eq: 'n + ' + a + ' = ' + (n + a), top: n + a, parts: ['n', a], op: '−', A: n + a, Bv: a, move: '− ' + a, slip: n + 2 * a, put: function (g) { return g + ' + ' + a + ' = ' + (g + a); } }; },
    sub: function (n, a) { return { n: n, eq: 'n − ' + a + ' = ' + (n - a), top: 'n', parts: [a, n - a], op: '+', A: n - a, Bv: a, move: '+ ' + a, slip: n - 2 * a, put: function (g) { return g + ' − ' + a + ' = ' + (g - a); } }; },
    mul: function (n, a) { return { n: n, eq: a + 'n = ' + a * n, top: a * n, parts: rep('n', a), op: '÷', A: a * n, Bv: a, move: '÷ ' + a, slip: a * a * n, put: function (g) { return a + ' × ' + g + ' = ' + a * g; } }; },
    div: function (n, a) { return { n: n, eq: 'n ÷ ' + a + ' = ' + n / a, top: 'n', parts: rep(n / a, a), op: '×', A: n / a, Bv: a, move: '× ' + a, slip: n / a / a, put: function (g) { return g + ' ÷ ' + a + ' = ' + g / a; } }; }
  };
  var draw = function (k) { var a, n;
    if (k === 'add') { a = R(3, 19); n = R(4, 40); return EQ.add(n, a); }
    if (k === 'sub') { a = R(3, 19); n = a + R(4, 30); return EQ.sub(n, a); }
    if (k === 'mul') { a = R(2, 6); n = R(3, 12); return EQ.mul(n, a); }
    a = R(2, 5); n = a * R(2, 9); return EQ.div(n, a); };
  var any = function () { return draw(['add', 'sub', 'mul', 'div'][R(0, 3)]); };
  var solve = function (s, say) { return { kind: 'barq', top: s.top, parts: s.parts, op: s.op, a: s.A, b: s.Bv, n: s.n, say: say || 'Solve ' + s.eq + '.', show: B(s.eq), short: s.eq,
    whyOp: 'Undo it: ' + s.move + ' on both sides.', why: s.move + ' on both sides: n = <b>' + s.n + '</b>.' }; };
  var I = {
    /* which move undoes it? the three choices use the same number, and each move is right in some draw */
    undo: function () { var s = any(), b = s.Bv, all = ['− ' + b, '+ ' + b, '÷ ' + b, '× ' + b], others = mix(all.filter(function (m) { return m !== s.move; })).slice(0, 2);
      return G4.shuf({ kind: 'pick', say: 'Which move gets n alone?', show: B(s.eq), opts: [s.move + ' on both sides'].concat(others.map(function (m) { return m + ' on both sides'; })), right: 0, n: s.move, short: 'undo ' + s.eq,
        why: s.eq + ': ' + (s.op === '−' ? 'n has ' + b + ' added. Take it away' : s.op === '+' ? 'n has ' + b + ' taken away. Add it back' : s.op === '÷' ? 'n is times ' + b + '. Divide by ' + b : 'n is divided by ' + b + '. Times ' + b) + ': <b>' + s.move + '</b>.' }); },
    /* solve on the bar */
    bar: function () { return solve(any()); },
    /* below zero: solve with the minus key */
    neg: function () { var k = R(0, 1), a = R(3, 9), n, eq;
      if (k) { n = R(1, a - 1); eq = 'n − ' + a + ' = ' + sg(n - a); return { kind: 'pad', n: n, max: 2, neg: true, say: 'Solve. n can be below zero.', show: B(eq), short: eq, why: sg(n - a) + ' + ' + a + ' = <b>' + n + '</b>.' }; }
      n = -R(1, 9); eq = 'n + ' + a + ' = ' + sg(n + a); return { kind: 'pad', n: n, max: 2, neg: true, say: 'Solve. n can be below zero.', show: B(eq), short: eq, why: sg(n + a) + ' − ' + a + ' = <b>' + sg(n) + '</b>.' }; },
    /* put it back: which value makes it true? (the right one, the wrong-move one, and one more) */
    chk: function () { for (;;) { var s = any(), c = [s.n, s.slip, s.n + (R(0, 1) ? 1 : -1) * R(1, 3)];
      if (new Set(c).size < 3 || c.some(function (v) { return v < 0 || v % 1; })) continue;
      return G4.shuf({ kind: 'pick', say: 'Which n makes it true? Put each back.', show: B(s.eq), opts: c.map(function (v) { return 'n = ' + v; }), right: 0, n: 'n = ' + s.n, short: 'check ' + s.eq,
        why: 'Put ' + s.n + ' in: ' + s.put(s.n) + '. <b>True</b>. The others do not make it true.' }); } }
  };
  var LEVELS = [
    { name: 'Level 1: the undo move', n: 6, gen: function (k) { return [I.undo, I.bar, I.undo, I.bar, I.chk, I.bar][k](); } },
    { name: 'Level 2: solve and check', n: 6, gen: function (k) { return [I.bar, I.chk, I.bar, I.undo, I.bar, I.chk][k](); } },
    { name: 'Level 3: below zero too', n: 6, gen: function (k) { return [I.neg, I.bar, I.neg, I.chk, I.bar, I.neg][k](); } }
  ];
  var checkSet = function () { return [I.undo(), I.bar(), I.chk(), I.neg(), I.bar(), I.bar()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Mystery prices', run: function (sc) {
    PV.show(sc, STAGE.say('The price tag <em>fell off</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>A sefer and a $3 bag cost $15.</p><p>The sefer\'s tag is gone.</p><p>What does the sefer cost?</p></div></div>');
    PV.next('Let\'s find it');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Mystery prices', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What does the sefer cost?', show: B('n + 3 = 15'), opts: ['$18', '$12', '$5'], right: 1, n: '$12',
      why: 'Take the bag away: 15 − 3 = <b>$12</b>. Check: 12 + 3 = 15.', pay: '$12!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 23, max: 2, say: 'Warm-up! What number is n?', show: B('n + 9 = 32'), short: 'n + 9 = 32', why: '32 − 9 = <b>23</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 22, max: 2, say: 'Warm-up! Put 5 in for n.', show: B('4n + 2, n = 5'), short: '4n + 2', why: '4 × 5 = 20. 20 + 2 = <b>22</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: keep it balanced', run: function (sc) {
    G4.worked(sc, 'An equation is a <em>balance</em>.', steps(['n + 7 = 15', 'n + 7 − 7 = 15 − 7', 'n = 8']),
      ['n plus 7 equals 15.', 'Take 7 from both sides.', 'n is 8. Check: 8 + 7 = 15.'], 'Do the same to both sides.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: undo a take-away', run: function (sc) {
    G4.worked(sc, 'Undo − with <em>+</em>.', steps(['n − 6 = 10', 'n − 6 + 6 = 10 + 6', 'n = 16']),
      ['n minus 6 equals 10.', 'Add 6 to both sides.', 'n is 16. Not 4!'], 'The undo move is the opposite.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: undo times and divide', run: function (sc) {
    G4.worked(sc, 'Undo × with <em>÷</em>. Undo ÷ with ×.', steps(['5n = 40', '5n ÷ 5 = 40 ÷ 5', 'n = 8', 'n ÷ 4 = 9, so n = 36']),
      ['5n equals 40.', 'Divide both sides by 5.', 'n is 8.', 'n ÷ 4 = 9: times 4. n is 36.'], 'Opposite moves: + and −, × and ÷.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: put it back', run: function (sc) {
    G4.worked(sc, 'Put it back to <em>check</em>.', steps(['n − 6 = 10', 'n = 16?', '16 − 6 = 10', 'True!']),
      ['Our answer was 16.', 'Put 16 in for n.', '16 − 6 is 10.', 'It is true. 16 is right.'], 'A right answer makes the equation true.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the move that undoes + 8.', false]; PV.ask(sc, solve(EQ.add(9, 8)), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Undo + 7. Then check.', true];
    PV.ask(sc, { kind: 'who', say: 'Solve n + 7 = 15. Who\'s right?', show: B('n + 7 = 15'),
      opts: [{ name: 'Avrumi', say: 'n = 22', pic: PIC.avrumi }, { name: 'Binyamin', say: 'n = 15', pic: PIC.binyamin }, { name: 'Yehuda', say: 'n = 8', pic: PIC.yehuda }], right: 2,
      why: '15 − 7 = <b>8</b>. Check: 8 + 7 = 15. Avrumi added the 7. Binyamin did nothing to it.', pay: 'Yehuda undid the + 7!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['What undoes it?', true]; PV.ask(sc, I.undo(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Swap n for each number. Work it out. Does it match?', true]; PV.ask(sc, I.chk(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five mystery prices: pick the equation, then solve it on the bar */
  var MY = [
    ['A sefer and a $3 bag cost $15.', EQ.add(12, 3), ['n − 3 = 15', '3n = 15']],
    ['4 boys share a sefer\'s price. Each pays $9.', EQ.div(36, 4), ['4n = 9', 'n − 4 = 9']],
    ['5 sets of Chumash cost $40.', EQ.mul(8, 5), ['n ÷ 5 = 40', 'n + 5 = 40']],
    ['With $6 off, a siddur costs $18.', EQ.sub(24, 6), ['n + 6 = 18', '6n = 18']],
    ['A dreidel and $7 of candles cost $20.', EQ.add(13, 7), ['n − 7 = 20', '7n = 20']]
  ], mi = 0, mst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Mystery prices', run: function bigRun(sc) {
    var o = MY[mi], s = o[1], story = '<div class="tstory">' + o[0] + ' What is n?</div>', hd = G4.bigHead(PIC.scene, PIC.alt, 'Five price tags fell off.'); window.__big = { ask: true }; STAGE.item();
    if (!mst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Tag ' + (mi + 1) + ': which equation tells it?', show: story, opts: [s.eq].concat(o[2]), right: 0, n: s.eq, short: 'tag ' + (mi + 1), why: 'It tells the story: <b>' + s.eq + '</b>.' }),
      'learn', function (ok) { if (ok) mst = 1; bigRun(sc); }, hd); return; }
    var it = solve(s, 'Tag ' + (mi + 1) + ': solve it.'); it.pay = '$' + s.n + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Tag ' + (mi + 1), slip: s.eq + ', n = ' + s.n }); mi++; mst = 0; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', 'n − 6 = 10, so n = 4 ?'),
      opts: ['He took 6 away. Undo − 6 with + 6.', 'He should multiply.', 'Nothing. It is right.'], right: 0, n: 'wrong move',
      why: 'Put 4 back: 4 − 6 is not 10. Add 6 to both sides: 16.', pay: 'Undo with the opposite!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 16, max: 2, say: 'Fix it. What is n?', show: B('n − 6 = 10'), short: 'fix', why: '10 + 6 = <b>16</b>. Check: 16 − 6 = 10.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 0.56, max: 3, dec: true, say: 'Multiply. Count the places.', show: B('0.7 × 0.8 = ' + Q), short: '0.7 × 0.8', why: '7 × 8 = 56. Two places: <b>0.56</b>.' },
      { kind: 'pad', n: 12, max: 2, say: 'How many 1/4s fit in 3?', show: B('3 ÷ 1/4 = ' + Q), short: '3 ÷ 1/4', why: 'Each whole holds 4. 3 × 4 = <b>12</b>.' },
      { kind: 'pad', n: 9, max: 2, say: 'What is the square root?', show: B('√81 = ' + Q), short: '√81', why: '9 × 9 = 81. <b>9</b>.' },
      { kind: 'pad', n: 29, max: 2, say: 'Put 7 in for n.', show: B('4n + 1, n = 7'), short: '4n + 1', why: '4 × 7 = 28. 28 + 1 = <b>29</b>.' },
      I.bar()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Undo with the <em>opposite</em>. Then put it back.', pic: PIC.scene, alt: PIC.alt, title: 'Your mystery prices', home: 'Make a mystery price for your family. Write its equation.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-eq7', skill: 'I can solve a one-step equation.', builds: 'Finding n with the bar model', grower: { label: 'Tags found', slots: 40 }, screens: S }); });
})();
