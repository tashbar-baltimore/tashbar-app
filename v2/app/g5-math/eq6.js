/* v2/app/g5-math/eq6.js: Grade 5 Math, letters for unknowns: from a bar model to an equation (MATH.OPS.L06.08 on the map; 5.OA.A.2, 6.EE.B.7 ready).
   I can write an equation with a letter from a bar model, find the letter, and check it. Builds on g5-math expr6 (write and read expressions).
   Story: savings jars: each jar has a number nobody wrote down (n). The bar shows the whole and the parts; he picks the equation,
   finds n from the bar (n a part: the whole take away the part you know; n the whole: add the parts; equal parts: divide) (kind barq, pv.js: tap the sign, then write n), and checks by putting n back.
   Big moment: five savings jars: pick the equation, find n, put n back. Kinds: pick, barq, pad, who. Shared pieces: ../g4-math/g4.js.
   Part two: The Builders' Yard (level to come: "Coming soon"). */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/core-math-alg0501-today.webp', alt: 'A boy drops a coin into the next of a row of jars', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var L = '<b class="blet">n</b>';
  var cell = function (v) { return v === 'n' ? L : typeof v === 'number' ? F(v) : v; };
  var rep = function (v, k) { var a = []; for (var i = 0; i < k; i++) a.push(v); return a; };
  /* a bar to look at (the same look as kind barq): the whole on top, the parts below */
  var bar = function (top, parts) { return '<div class="barq"><div class="bqrow"><div class="bqtop">' + cell(top) + '</div></div><div class="bqrow">' +
    parts.map(function (v) { return '<div class="bqp">' + cell(v) + '</div>'; }).join('') + '</div></div>'; };
  /* one unknown: three shapes. Each has the bar, the right equation, the sign that finds n, two equations that are false for this n, and a story. */
  var SHAPE = {
    add: function () { var n = R(12, 89), a = R(12, 89), w = n + a;
      return { n: n, top: w, parts: ['n', a], eq: 'n + ' + a + ' = ' + w, op: '−', A: w, Bv: a, back: n + ' + ' + a, backV: w, put: function (g) { return [g + ' + ' + a, g + a]; }, goal: w,
        wrong: ['n − ' + a + ' = ' + w, a + ' − n = ' + w],
        story: 'Mendy had some coins in his jar. He put in ' + a + ' more. Now there are ' + w + '.',
        why: 'The whole is ' + w + '. The parts are n and ' + a + ': <b>n + ' + a + ' = ' + w + '</b>.' }; },
    times: function () { var k = R(3, 8), n = R(6, 25), w = k * n;
      return { n: n, top: w, parts: rep('n', k), eq: k + ' × n = ' + w, op: '÷', A: w, Bv: k, back: k + ' × ' + n, backV: w, put: function (g) { return [k + ' × ' + g, k * g]; }, goal: w,
        wrong: ['n + ' + k + ' = ' + w, 'n × ' + w + ' = ' + k],
        story: k + ' boys share ' + w + ' coins. Each gets the same: n coins.',
        why: k + ' equal parts make ' + w + ': <b>' + k + ' × n = ' + w + '</b>.' }; },
    sub: function () { var a = R(12, 60), b = R(12, 60), n = a + b;
      return { n: n, top: 'n', parts: [a, b], eq: 'n − ' + a + ' = ' + b, op: '+', A: a, Bv: b, back: n + ' − ' + a, backV: b, put: function (g) { return [g + ' − ' + a, g - a]; }, goal: b,
        wrong: [a + ' − n = ' + b, 'n + ' + b + ' = ' + a],
        story: 'Shimmy had n coins. He gave ' + a + ' to tzedakah. ' + b + ' were left.',
        why: 'n is the whole. Take away ' + a + ', and ' + b + ' is left: <b>n − ' + a + ' = ' + b + '</b>.' }; },
    /* the known part first, the change unknown: a + n = w */
    add2: function () { var n = R(12, 89), a = R(12, 89), w = n + a;
      return { n: n, top: w, parts: [a, 'n'], eq: a + ' + n = ' + w, op: '−', A: w, Bv: a, back: a + ' + ' + n, backV: w, put: function (g) { return [a + ' + ' + g, a + g]; }, goal: w,
        wrong: ['n − ' + a + ' = ' + w, w + ' + n = ' + a],
        story: 'Moshe had ' + a + ' coins. He got some more. Now he has ' + w + '.',
        why: 'The whole is ' + w + '. The parts are ' + a + ' and n: <b>' + a + ' + n = ' + w + '</b>.' }; },
    /* the whole known, the part taken away unknown: w − n = b */
    sub2: function () { var w = R(60, 150), n = R(12, w - 12), b = w - n;
      return { n: n, top: w, parts: ['n', b], eq: w + ' − n = ' + b, op: '−', A: w, Bv: b, back: w + ' − ' + n, backV: b, put: function (g) { return [w + ' − ' + g, w - g]; }, goal: b,
        wrong: ['n − ' + w + ' = ' + b, b + ' − n = ' + w],
        story: 'Yossi had ' + w + ' coins. He spent some on a sefer. ' + b + ' are left.',
        why: w + ' take away n leaves ' + b + ': <b>' + w + ' − n = ' + b + '</b>.' }; }
  };
  var shape = function (k) { return SHAPE[k || PV.pick(['add', 'add2', 'times', 'sub', 'sub2'])](); };
  var I = {
    /* bar model to equation */
    eqpick: function (k) { var s = shape(k);
      return { kind: 'pick', say: 'Which equation tells the bar?', show: bar(s.top, s.parts), opts: [s.eq].concat(s.wrong), right: 0, n: s.eq, short: 'bar to ' + s.eq, why: s.why }; },
    /* find n: tap the sign that finds it, then write it */
    solve: function (k) { var s = shape(k);
      return { kind: 'barq', top: s.top, parts: s.parts, op: s.op, a: s.A, b: s.Bv, n: s.n, say: 'Find n in ' + s.eq + '.', show: B(s.eq), short: s.eq,
        whyOp: s.op === '−' ? 'Here n is a part. Take the part you know from the whole: ' + s.A + ' − ' + s.Bv + '.' : s.op === '÷' ? 'Share the whole into ' + s.Bv + ' equal parts: ' + s.A + ' ÷ ' + s.Bv + '.' : 'n is the whole: add the parts, ' + s.A + ' + ' + s.Bv + '.',
        why: 'n = ' + s.A + ' ' + s.op + ' ' + s.Bv + ' = <b>' + s.n + '</b>. Check: ' + s.back + ' = ' + s.backV + '.' }; },
    /* put n back: is it right, too big or too small? Yes about a third of the time (MISTAKES 3d; rule 12: 3 choices) */
    chk: function (k) { var s = shape(k), yes = R(0, 2) === 0, d = PV.pick([1, 2, 10]), g = yes ? s.n : (R(0, 1) || s.n - d < 1 ? s.n + d : s.n - d);
      var pb = s.put(g), val = pb[1], lhs = pb[0], goal = s.goal;
      return { kind: 'pick', keep: true, say: 'Is n = ' + g + ' right? Put it back in.', show: B(s.eq) + B('n = ' + g + '?'), opts: ['Yes', 'No: n is too big', 'No: n is too small'], right: yes ? 0 : (g > s.n ? 1 : 2), n: yes ? 'yes' : (g > s.n ? 'too big' : 'too small'), short: 'n = ' + g + ' in ' + s.eq,
        why: lhs + ' = ' + val + (yes ? '. That is ' + goal + ': <b>yes</b>.' : ', not ' + goal + '. n is ' + s.n + ', so ' + g + ' is <b>too ' + (g > s.n ? 'big' : 'small') + '</b>.') }; },
    /* a story to an equation, then find n (it.then) */
    story: function (k) { var s = shape(k);
      var it = { kind: 'pick', say: 'Which equation tells the story?', show: '<div class="tstory">' + s.story + '</div>', opts: [s.eq].concat(s.wrong), right: 0, n: s.eq, short: 'story: ' + s.eq, why: s.why };
      it.then = I.solveOf(s); return it; },
    solveOf: function (s) { return { kind: 'barq', top: s.top, parts: s.parts, op: s.op, a: s.A, b: s.Bv, n: s.n, say: 'Now find n.', show: B(s.eq), short: s.eq,
      why: 'n = ' + s.A + ' ' + s.op + ' ' + s.Bv + ' = <b>' + s.n + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: bar to equation', n: 4, gen: function (k) { return [function () { return I.eqpick('add'); }, function () { return I.solve('add'); }, function () { return I.eqpick('times'); }, function () { return I.solve('times'); }][k](); } },
    { name: 'Level 2: find n and check it', n: 4, gen: function (k) { return [function () { return I.eqpick('sub'); }, I.chk, function () { return I.solve('sub'); }, function () { return I.solve(); }][k](); } },
    { name: 'Level 3: stories', n: 4, gen: function (k) { return [I.story, I.chk, I.story, I.eqpick][k](); } }
  ];
  var checkSet = function () { return [I.eqpick(), I.solve('times'), I.chk(), I.story(), I.solve(), I.eqpick()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Savings jars', run: function (sc) {
    PV.show(sc, STAGE.say('A jar with a <em>secret</em> number.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Mendy had some coins.</p><p>He put in 37 more.</p><p>Now there are 92.</p><p>How many were there first?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Savings jars', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How many coins were in the jar first?', show: bar(92, ['?', 37]), opts: ['129', '55', '65'], right: 1, n: '55',
      why: '92 in all. 37 went in. 92 − 37 = <b>55</b> were there first. Check: 55 + 37 = 92.', pay: '55!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Warm-up! Which expression tells it?', show: B('Twice the sum of 7 and 5.'), opts: ['2 × (7 + 5)', '(2 × 7) + 5', '(2 + 7) × 5'], right: 0, n: '2 × (7 + 5)',
      why: 'Twice the sum: the sum stays in ( ): <b>2 × (7 + 5)</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 14, max: 4, say: 'Warm-up! What is 84 ÷ 6?', show: B('84 ÷ 6 = <span style="color:#e0452b">?</span>'), short: '84 ÷ 6', why: '6 × 14 = 84, so <b>14</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: bar to equation', run: function (sc) {
    G4.worked(sc, 'A letter holds the <em>secret</em> number.', [bar(92, ['?', 37]), bar(92, ['n', 37]), bar(92, ['n', 37]) + B('n + 37 = 92')],
      ['The whole is 92. One part is 37. One part is a secret.', 'Call the secret n.', 'The parts make the whole: n + 37 = 92.'], 'n + 37 = 92 is an equation. Both sides are the same.');
  } });
  /* the bar rule, never a sign rule (MATH-G7: 'opposite sign' breaks on 150 − n = 64) */
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: n is a part', run: function (sc) {
    G4.worked(sc, 'Is n a <em>part</em>? Whole take away the other part.', [bar(92, ['n', 37]) + B('n + 37 = 92'), bar(92, ['n', 37]) + B('n = 92 − 37 = 55'), bar(150, ['n', 64]) + B('150 − n = 64'), bar(150, ['n', 64]) + B('n = 150 − 64 = 86')],
      ['n + 37 = 92. Look at the bar: n is a part.', 'Whole take away the part you know: 92 − 37 = 55.', '150 − n = 64. The bar: n is a part again.', 'Whole take away the part you know: 150 − 64 = 86.'], 'Here n is a part: take the part you know from the whole.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: n is the whole', run: function (sc) {
    G4.worked(sc, 'Is n the <em>whole</em>? Add the parts.', [bar('n', [45, 38]) + B('n − 45 = 38'), bar('n', [45, 38]) + B('n = 45 + 38 = 83'), B('83 − 45 = 38')],
      ['n − 45 = 38. The bar: n is the whole.', 'Add the parts: 45 + 38 = 83.', 'Put it back: 83 − 45 = 38. It checks!'], 'Look at the bar first. Then pick the sign.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: equal parts', run: function (sc) {
    G4.worked(sc, 'Equal parts: <em>times</em> and <em>÷</em>.', [bar(84, rep('?', 6)), bar(84, rep('n', 6)) + B('6 × n = 84'), B('n = 84 ÷ 6 = 14'), B('6 × 14 = 84')],
      ['6 equal parts make 84.', 'Each part is n: 6 × n = 84.', 'Times? Divide to find n: 84 ÷ 6 = 14.', 'Put it back: 6 × 14 = 84.'], '6 × n = 84, so n = 14.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The parts make the whole.', false]; var it = I.eqpick('add'); it.pay = 'You wrote it!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Put each answer back in.', true];
    PV.ask(sc, { kind: 'who', say: 'n + 48 = 75. Who\'s right?', show: B('n + 48 = 75'),
      opts: [{ name: 'Dovid', say: 'n = 123: 75 + 48', pic: PIC.dovid }, { name: 'Chaim', say: 'n = 37: 75 − 48', pic: PIC.chaim }, { name: 'Eli', say: 'n = 27: 75 − 48', pic: PIC.eli }], right: 2,
      why: 'Take away: 75 − 48 = <b>27</b>. Check: 27 + 48 = 75. Dovid added: 123 + 48 is 171, not 75. Chaim forgot to trade a ten.', pay: 'Eli checked it!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Equal parts? Divide.', true]; PV.ask(sc, I.solve('times'), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is n a part, or the whole?', true]; PV.ask(sc, I.solve('sub2'), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five savings jars: pick the equation, find n, put n back. Each jar is a different shape or a twist. */
  var JARS = [
    { story: 'Mendy had some coins. He put in 37. Now there are 92.', top: 92, parts: ['n', 37], eq: 'n + 37 = 92', wrong: ['n − 37 = 92', '37 − n = 92'], op: '−', A: 92, Bv: 37, n: 55, back: '55 + 37', bv: 92 },
    { story: '6 brothers fill one jar each. All the jars hold 84 coins. Each holds the same.', top: 84, parts: rep('n', 6), eq: '6 × n = 84', wrong: ['n + 6 = 84', 'n × 84 = 6'], op: '÷', A: 84, Bv: 6, n: 14, back: '6 × 14', bv: 84 },
    { story: 'Shimmy had n coins. He gave 45 to tzedakah. 38 were left.', top: 'n', parts: [45, 38], eq: 'n − 45 = 38', wrong: ['45 − n = 38', 'n + 38 = 45'], op: '+', A: 45, Bv: 38, n: 83, back: '83 − 45', bv: 38 },
    { story: 'Avi saves the same each week. In 9 weeks he has 216 coins.', top: 216, parts: rep('n', 9), eq: '9 × n = 216', wrong: ['n + 9 = 216', 'n − 9 = 216'], op: '÷', A: 216, Bv: 9, n: 24, back: '9 × 24', bv: 216 },
    { story: 'Yossi had 150 coins. He spent some on a sefer. 64 are left.', top: 150, parts: ['n', 64], eq: '150 − n = 64', wrong: ['n − 150 = 64', '64 − n = 150'], op: '−', A: 150, Bv: 64, n: 86, back: '150 − 86', bv: 64 }
  ], ji = 0, jst = 0;
  /* one picture per jar (art/CATALOG.md) */
  var JPIC = [[PIC.scene, PIC.alt], ['/pics/coin-stacks-and-jar-sprouts.webp', 'Stacks of coins next to a glass jar full of coins'], ['/pics/math-ops-class-pushka.webp', 'A class tzedakah pushka'],
    ['/pics/coin-stacks-with-sprouts.webp', 'Three stacks of coins, each taller than the last'], ['/pics/core-math-pv0401-today.webp', 'A boy looks along a long shelf of seforim']];
  S.push({ id: 'big', sec: 'build', label: 'Savings jars', run: function bigRun(sc) {
    var j = JARS[ji], story = '<div class="tstory">' + j.story + '</div>', hd = G4.bigHead(JPIC[ji][0], JPIC[ji][1], 'Five savings jars.'); window.__big = { ask: true }; STAGE.item();
    if (jst === 0) {
      PV.ask(sc, { kind: 'pick', say: 'Jar ' + (ji + 1) + ': which equation tells it?', show: story + bar(j.top, j.parts), opts: [j.eq].concat(j.wrong), right: 0, n: j.eq, short: 'jar ' + (ji + 1),
        why: 'It tells the jar: <b>' + j.eq + '</b>.' }, 'learn', function (ok) { if (ok) jst = 1; bigRun(sc); }, hd); return;
    }
    if (jst === 1) {
      PV.ask(sc, { kind: 'barq', top: j.top, parts: j.parts, op: j.op, a: j.A, b: j.Bv, n: j.n, say: 'Jar ' + (ji + 1) + ': find n.', show: story + B(j.eq), short: j.eq,
        whyOp: j.op === '−' ? 'Here n is a part. Take the part you know from the whole: ' + j.A + ' − ' + j.Bv + '.' : j.op === '÷' ? 'Share ' + j.A + ' into ' + j.Bv + ' equal parts.' : 'Here n is the whole: add the parts.',
        why: 'n = ' + j.A + ' ' + j.op + ' ' + j.Bv + ' = <b>' + j.n + '</b>.', pay: 'n = ' + j.n + '!' }, 'learn', function (ok) { if (ok) jst = 2; bigRun(sc); }, hd); return;
    }
    var v = j.bv;
    PV.ask(sc, { kind: 'pad', n: v, max: 5, say: 'Put n back. What is ' + j.back + '?', show: story + B(j.back + ' = <span style="color:#e0452b">?</span>'), short: j.back,
      why: j.back + ' = <b>' + v + '</b>. It matches the jar.', pay: 'It checks!' }, 'learn', function (ok) { if (!ok) { bigRun(sc); return; }
      PV.log.product.push({ who: 'Jar ' + (ji + 1), slip: j.eq + ', n = ' + j.n }); ji++; jst = 0; if (ji < JARS.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: '6 × n = 84. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', 'n = 84 − 6 = 78 ?'),
      opts: ['It is times, so divide: 84 ÷ 6.', 'He should add: 84 + 6.', 'Nothing. It is right.'], right: 0, n: 'took away',
      why: 'Put 78 back: 6 × 78 is 468, not 84. Times? Divide: 84 ÷ 6 = 14.', pay: 'Times? Divide!' }, 'learn', function () {
      PV.ask(sc, I.solveOf({ top: 84, parts: rep('n', 6), op: '÷', A: 84, Bv: 6, n: 14, eq: '6 × n = 84' }), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pick', say: 'Which words tell it?', show: B('3 × (40 + 7)'), opts: ['3 times the sum of 40 and 7', 'Add 3 to the product of 40 and 7', '3 times 40, then add 7'], right: 0, n: '3 times the sum of 40 and 7', short: 'read 3 × (40 + 7)', why: 'The ( ) is one sum: <b>3 times the sum of 40 and 7</b>.' },
      { kind: 'expr', t: PV.X('−', 30, PV.X('×', 4, 5)), n: 10, say: 'Work it out. Tap the sign to do first.', short: '30 − 4 × 5', why: '4 × 5 = 20 first. 30 − 20 = <b>10</b>.', whyFirst: 'The order: ( ) first. Then × and ÷. Then + and −.' },
      { kind: 'ldiv', a: 1512, b: 36, n: 42, r: 0, say: 'Divide 1,512 ÷ 36.', short: '1,512 ÷ 36', why: '151 ÷ 36: 4. 151 − 144 = 7. 72 ÷ 36 = 2. <b>42</b>.' },
      I.solve(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'mul2', a: 125, b: 24, n: 3000, say: 'Multiply 125 × 24.', short: '125 × 24', why: '125 × 4 = 500. 125 × 20 = 2,500. Add: <b>3,000</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Now n is no <em>secret</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your savings jars', home: 'Put some coins in a cup. Say how many in all and how many you added. Ask: what is n?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g5-eq6', game: { game: 'yard', skill: 'MATH.OPS.L06.08' }, skill: 'I can write an equation with a letter from a bar model, find the letter, and check it.', builds: 'Writing and reading expressions', grower: { label: 'Coins saved', slots: 40 }, screens: S }); });
})();
