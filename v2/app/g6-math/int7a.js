/* v2/app/g6-math/int7a.js: Level 6 Math, integers: compare, add and subtract (MATH.NUM.L07.01 on the map; 6.NS.C.5-7, 7.NS.A.1).
   I can compare, add and subtract integers. Builds on g6-math gcf7 and the number lines of Levels 3-5.
   Story: the Chanukah quiz at the sefarim sale: a wrong answer loses points, so a score can drop below zero; and the cold outside.
   Kinds: nline with it.neg (the strip goes below 0; he taps each hop), pad with it.neg (a minus key), pick, who.
   Mistakes met head-on: −8 > −3 "because 8 > 3"; subtracting a minus (4 − (−3) is 4 + 3).
   Big moment: five quiz rounds on the score board, below zero and back. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var p = function (n) { return n < 0 ? '(' + sg(n) + ')' : String(n); };   /* a negative after a sign goes in ( ) */
  var nz = function (a, b) { var v; do { v = R(a, b); } while (!v); return v; };
  var I = {
    /* the greatest or the least of three (each kind of slip is a choice) */
    most: function () { var a = -R(2, 9), b; do { b = -R(1, 9); } while (b === a); var c = R(0, 1) ? R(1, 6) : -R(1, 9); while (c === a || c === b) c = R(-9, 6);
      var ns = [a, b, c], big = R(0, 1), want = big ? Math.max.apply(null, ns) : Math.min.apply(null, ns);
      var opts = [want].concat(ns.filter(function (x) { return x !== want; }));
      return G4.shuf({ kind: 'pick', say: big ? 'Which is the greatest?' : 'Which is the least?', show: B(ns.map(sg).join(', ')), opts: opts.map(sg), right: 0, n: sg(want), short: (big ? 'greatest of ' : 'least of ') + ns.map(sg).join(', '),
        why: 'On the line, ' + (big ? 'the one furthest right is the greatest' : 'the one furthest left is the least') + ': <b>' + sg(want) + '</b>.' }); },
    /* the opposite, or a number and its opposite added */
    opp: function () { var a = nz(-12, 12);
      if (R(0, 1)) return { kind: 'pad', n: -a, max: 2, neg: true, say: 'What is the opposite of ' + sg(a) + '?', show: B('The opposite of ' + sg(a) + ' = ' + Q), short: 'opposite of ' + sg(a),
        why: 'The same distance from 0, on the other side: <b>' + sg(-a) + '</b>.' };
      return { kind: 'pad', n: 0, max: 2, neg: true, say: 'Add a number and its opposite.', show: B(sg(a) + ' + ' + p(-a) + ' = ' + Q), short: sg(a) + ' + ' + p(-a), why: 'Opposites make <b>0</b>.' }; },
    /* add on the line: start, then hop right for + and left for − */
    line: function () { for (;;) { var a = R(-6, 5), b = nz(-6, 6), s = a + b; if (s < -9 || s > 9 || (a >= 0 && s >= 0)) continue;
      return { kind: 'nline', neg: true, from: a, by: b, n: s, say: 'Start at ' + sg(a) + '. Hop ' + (b > 0 ? b + ' right' : -b + ' left') + '.', show: B(sg(a) + ' + ' + p(b) + ' = ' + Q), short: sg(a) + ' + ' + p(b),
        why: sg(a) + ' + ' + p(b) + ' = <b>' + sg(s) + '</b>.' }; } },
    /* add with the keypad */
    add: function () { for (;;) { var a = nz(-15, 12), b = nz(-15, 12), s = a + b; if ((a > 0 && b > 0) || s === 0) continue;
      return { kind: 'pad', n: s, max: 3, neg: true, say: 'Add. Use − for below zero.', show: B(sg(a) + ' + ' + p(b) + ' = ' + Q), short: sg(a) + ' + ' + p(b),
        why: (a < 0 && b < 0 ? 'Both below zero: go further down. ' : 'Different signs: take the smaller away from the bigger. ') + sg(a) + ' + ' + p(b) + ' = <b>' + sg(s) + '</b>.' }; } },
    /* subtract: which addition is the same? */
    same: function () { var a = nz(-9, 9), b = nz(-9, 9);   /* a = 0 would print the third choice the same as the answer */
      return G4.shuf({ kind: 'pick', say: 'Which addition is the same?', show: B(sg(a) + ' − ' + p(b)), opts: [sg(a) + ' + ' + p(-b), sg(a) + ' + ' + p(b), sg(-a) + ' + ' + p(-b)], right: 0, n: sg(a) + ' + ' + p(-b), short: sg(a) + ' − ' + p(b),
        why: 'Subtract = add the opposite. The opposite of ' + sg(b) + ' is ' + sg(-b) + ': <b>' + sg(a) + ' + ' + p(-b) + '</b>.' }); },
    sub: function () { for (;;) { var a = R(-9, 9), b = nz(-9, 9), d = a - b; if (b > 0 && a >= b) continue;
      return { kind: 'pad', n: d, max: 3, neg: true, say: 'Subtract. Add the opposite.', show: B(sg(a) + ' − ' + p(b) + ' = ' + Q), short: sg(a) + ' − ' + p(b),
        why: sg(a) + ' − ' + p(b) + ' = ' + sg(a) + ' + ' + p(-b) + ' = <b>' + sg(d) + '</b>.' }; } }
  };
  var LEVELS = [
    { name: 'Level 1: below zero', n: 6, gen: function (k) { return [I.most, I.opp, I.line, I.most, I.line, I.opp][k](); } },
    { name: 'Level 2: add', n: 6, gen: function (k) { return [I.line, I.add, I.line, I.add, I.most, I.add][k](); } },
    { name: 'Level 3: subtract: add the opposite', n: 6, gen: function (k) { return [I.same, I.sub, I.same, I.sub, I.add, I.sub][k](); } }
  ];
  var checkSet = function () { return [I.most(), I.line(), I.add(), I.same(), I.sub(), I.opp()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The Chanukah quiz', run: function (sc) {
    PV.show(sc, STAGE.say('The Chanukah <em>quiz</em> starts!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>A right answer: +5 points.</p><p>A wrong answer: −5 points.</p><p>Shmuli\'s team starts at 0.</p><p>They miss the first one.</p></div></div>');
    PV.next('What now?');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The Chanukah quiz', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What is their score now?', show: B('0 − 5'), opts: ['0', '5', sg(-5)], right: 2, n: sg(-5),
      why: 'They lost 5 from 0. The score goes below zero: <b>' + sg(-5) + '</b>, "minus 5".', pay: 'Below zero!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 635, max: 4, say: 'Warm-up! Subtract.', show: B('1,000 − 365 = ' + Q), short: '1,000 − 365', why: '1,000 − 300 = 700. 700 − 65 = <b>635</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, say: 'Warm-up! The GCF.', show: B('GCF of 12 and 16 = ' + Q), short: 'GCF 12, 16', why: '12: 1, 2, 3, 4, 6, 12. 16: 1, 2, 4, 8, 16. The biggest in both: <b>4</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: below zero', run: function (sc) {
    G4.worked(sc, 'The line goes on <em>below zero</em>.', steps([sg(-3) + ', ' + sg(-2) + ', ' + sg(-1) + ', 0, 1, 2, 3', sg(-8) + ' is left of ' + sg(-3), sg(-8) + ' < ' + sg(-3)]),
      ['Left of 0: ' + sg(-1) + ', ' + sg(-2) + ', ' + sg(-3) + '.', 'Further left is less.', 'So ' + sg(-8) + ' is less than ' + sg(-3) + '.'], 'Left is less. ' + sg(-8) + ' is colder than ' + sg(-3) + '.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: opposites', run: function (sc) {
    G4.worked(sc, '<em>Opposites</em> are the same distance from 0.', steps(['5 and ' + sg(-5), '5 + ' + p(-5), '0']),
      ['5 is 5 right of 0. ' + sg(-5) + ' is 5 left.', 'Add them: up 5, then down 5.', 'Back at 0.'], 'A number and its opposite make 0.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: add on the line', run: function (sc) {
    G4.worked(sc, 'Add: <em>right</em> for +, <em>left</em> for −.', steps([sg(-3) + ' + 5', 'Start at ' + sg(-3), 'Hop 5 right', '2']),
      [sg(-3) + ' + 5.', 'Start at ' + sg(-3) + '.', sg(-2) + ', ' + sg(-1) + ', 0, 1, 2.', sg(-3) + ' + 5 = 2.'], 'Start at the first number. Hop the second.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: subtract', run: function (sc) {
    G4.worked(sc, 'Subtract: <em>add the opposite</em>.', steps(['3 − 7', '3 + ' + p(-7), sg(-4), '4 − ' + p(-3) + ' = 4 + 3 = 7']),
      ['3 − 7.', 'Add the opposite of 7.', 'Start at 3. Hop 7 left: ' + sg(-4) + '.', 'Take away a minus? Add.'], 'a − b = a + the opposite of b.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hop right: ' + sg(-1) + ', 0, ...', false];
    PV.ask(sc, { kind: 'nline', neg: true, from: -2, by: 5, n: 3, say: 'Start at ' + sg(-2) + '. Hop 5 right.', show: B(sg(-2) + ' + 5 = ' + Q), short: sg(-2) + ' + 5', why: sg(-2) + ' + 5 = <b>3</b>.', pay: '3!' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which is further right?', true];
    PV.ask(sc, { kind: 'who', say: 'Which is greater, ' + sg(-8) + ' or ' + sg(-3) + '? Who\'s right?', show: B(sg(-8) + ' or ' + sg(-3)),
      opts: [{ name: 'Avrumi', say: sg(-8), pic: PIC.avrumi }, { name: 'Binyamin', say: sg(-3), pic: PIC.binyamin }, { name: 'Yehuda', say: 'The same', pic: PIC.yehuda }], right: 1,
      why: sg(-3) + ' is further right, so it is greater. Avrumi looked at 8 and 3 only. ' + sg(-3) + '° is warmer than ' + sg(-8) + '°.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Change − to + the opposite.', true]; PV.ask(sc, I.same(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The − key makes it below zero.', true]; PV.ask(sc, I.add(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five quiz rounds: the score below zero and back (hops on the line, then the keypad) */
  var ROUND = [
    ['Round 1: a wrong answer. Lose 5.', 0, -5],
    ['Round 2: wrong again. Lose 5.', -5, -5],
    ['Round 3: a right answer. Win 5.', -10, 5],
    ['Round 4: the judge takes back a loss of 5.', -5, -5, 'sub'],
    ['Round 5: three right. Win 15.', 0, 15, 'pad']
  ], ri = 0;
  S.push({ id: 'big', sec: 'build', label: 'The score board', run: function bigRun(sc) {
    var o = ROUND[ri], s = o[3] === 'sub' ? o[1] - o[2] : o[1] + o[2], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five quiz rounds. Keep the score.'); window.__big = { ask: true }; STAGE.item();
    var story = '<div class="tstory">Score: <b>' + sg(o[1]) + '</b>. ' + o[0] + '</div>', it;
    if (o[3] === 'sub') it = { kind: 'pad', n: s, max: 3, neg: true, say: 'Take away a loss. What is the score?', show: story + B(sg(o[1]) + ' − ' + p(o[2]) + ' = ' + Q), short: 'round 4', why: 'Taking away a loss of 5 adds 5: ' + sg(o[1]) + ' + 5 = <b>' + sg(s) + '</b>.' };
    else if (o[3] === 'pad') it = { kind: 'pad', n: s, max: 3, neg: true, say: 'What is the final score?', show: story + B(sg(o[1]) + ' + ' + o[2] + ' = ' + Q), short: 'round 5', why: sg(o[1]) + ' + ' + o[2] + ' = <b>' + s + '</b>. Above zero again!' };
    else it = { kind: 'nline', neg: true, from: o[1], by: o[2], n: s, say: 'Hop the score ' + (o[2] > 0 ? 'up ' + o[2] : 'down ' + -o[2]) + '.', show: story, short: 'round ' + (ri + 1), why: sg(o[1]) + ' + ' + p(o[2]) + ' = <b>' + sg(s) + '</b>.' };
    it.pay = 'Score ' + sg(s) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Round ' + (ri + 1), slip: 'score ' + sg(s) }); ri++; if (ri < ROUND.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', sg(-8) + ' > ' + sg(-3) + ', because 8 > 3 ?'),
      opts: ['He compared 8 and 3. ' + sg(-8) + ' is further left.', 'He should add them.', 'Nothing. It is right.'], right: 0, n: 'compared without the minus',
      why: 'On the line ' + sg(-8) + ' is left of ' + sg(-3) + ', so ' + sg(-8) + ' < ' + sg(-3) + '. Colder is less.', pay: 'Left is less!' }, 'learn', function () {
      PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Fix it. Which is the greatest?', show: B(sg(-8) + ', ' + sg(-3) + ', ' + sg(-5)), opts: [sg(-3), sg(-8), sg(-5)], right: 0, n: sg(-3), short: 'greatest', why: 'Furthest right: <b>' + sg(-3) + '</b>.' }), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 18, max: 2, say: 'What is the LCM of 6 and 9?', show: B('LCM of 6 and 9 = ' + Q), short: 'LCM 6, 9', why: 'Count by 9s: 9, 18. 6 goes into 18: <b>18</b>.' },
      { kind: 'mcol', a: 46, b: 8, n: 368, say: 'Multiply in columns.', short: '46 × 8', why: '6 × 8 = 48: write 8, carry 4. 4 × 8 + 4 = 36. <b>368</b>.' },
      { kind: 'expr', t: PV.X('−', PV.X('^', 3, 3), 7), n: 20, say: 'Power first.', short: '3³ − 7', why: '3<sup>3</sup> = 27. 27 − 7 = <b>20</b>.' },
      { kind: 'ldiv', a: 735, b: 21, n: 35, r: 0, say: 'Divide 735 ÷ 21.', short: '735 ÷ 21', why: '73 ÷ 21: 3. 73 − 63 = 10. 105 ÷ 21 = 5. <b>35</b>.' },
      I.add()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Left is less. Subtract: <em>add the opposite</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your score board', home: 'Look at the weather this week. Which day is coldest? How many degrees colder?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-int7a', skill: 'I can compare, add and subtract integers.', builds: 'The GCF and LCM, and the number line', grower: { label: 'Quiz points', slots: 40 }, screens: S }); });
})();
