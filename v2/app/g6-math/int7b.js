/* v2/app/g6-math/int7b.js: Level 6 Math, multiply and divide integers (MATH.NUM.L08.02 on the map; 7.NS.A.2).
   I can multiply and divide integers. Builds on g6-math int7a (add and subtract integers).
   Story: a frosty morning: the boys watch the thermometer fall hour by hour, and look back to how warm it was.
   The sign is seen, not told: a pattern table (3 × −2, 2 × −2, 1 × −2, 0 × −2, −1 × −2) climbs by 2 past zero.
   Kinds: pick (the sign first: positive, negative or zero; each is right somewhere), pad with a minus key, expr with a negative inside, who.
   Mistake met head-on: −3 × −4 = −12. Big moment: five changes on the thermometer, the last one worked out in the expression player. */
(function () {
  var R = PV.rnd, B = G4.big, X = PV.X, sg = PV.signed;
  var PIC = { scene: '/pics/core-math-num0701-today.webp', alt: 'Teenage boys and their rebbe in coats look at an outdoor thermometer on a frosty morning',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var p = function (n) { return n < 0 ? '(' + sg(n) + ')' : String(n); };
  var nz = function (a, b) { var v; do { v = R(a, b); } while (!v); return v; };
  var rule = function (a, b) { return a === 0 || b === 0 ? 'A 0 makes 0.' : (a < 0) === (b < 0) ? 'Same signs: positive.' : 'Different signs: negative.'; };
  var I = {
    /* the sign first (a 0 now and then, so each choice is right somewhere) */
    sign: function () { var k = R(0, 4), a = nz(-9, 9), b = nz(-9, 9), op = R(0, 1) ? '×' : '÷', show, v;
      if (k === 0) { a = 0; op = '×'; }
      if (op === '÷') { var q = b; a = a * q; show = sg(a) + ' ÷ ' + p(q); v = a / q; } else { show = sg(a) + ' × ' + p(b); v = a * b; }
      var right = v === 0 ? 'Zero' : v > 0 ? 'Positive' : 'Negative';
      return G4.shuf({ kind: 'pick', say: 'Is the answer positive, negative or zero?', show: B(show), opts: [right].concat(['Positive', 'Negative', 'Zero'].filter(function (o) { return o !== right; })), right: 0, n: right, short: 'sign of ' + show,
        why: rule(a, op === '÷' ? q : b) + ' ' + show + ' = <b>' + sg(v) + '</b>.' }); },
    mul: function () { for (;;) { var a = nz(-9, 9), b = nz(-9, 9); if (a > 0 && b > 0) continue;
      return { kind: 'pad', n: a * b, max: 3, neg: true, say: 'Multiply. Sign first.', show: B(sg(a) + ' × ' + p(b) + ' = ' + Q), short: sg(a) + ' × ' + p(b), why: rule(a, b) + ' ' + Math.abs(a) + ' × ' + Math.abs(b) + ' = ' + Math.abs(a * b) + '. So <b>' + sg(a * b) + '</b>.' }; } },
    div: function () { for (;;) { var q = nz(-9, 9), b = nz(-9, 9), a = q * b; if (a > 0 && b > 0) continue;
      return { kind: 'pad', n: q, max: 2, neg: true, say: 'Divide. Think: what times ' + p(b) + '?', show: B(sg(a) + ' ÷ ' + p(b) + ' = ' + Q), short: sg(a) + ' ÷ ' + p(b),
        why: p(b) + ' × ' + p(q) + ' = ' + sg(a) + '. So ' + sg(a) + ' ÷ ' + p(b) + ' = <b>' + sg(q) + '</b>.' }; } },
    /* the pattern table: one row missing */
    pattern: function () { var b = -R(2, 5), rows = [3, 2, 1, 0, -1, -2], miss = R(3, 5), t = rows.map(function (a, i) { return '<div>' + sg(a) + ' × ' + p(b) + ' = ' + (i === miss ? Q : sg(a * b)) + '</div>'; }).join('');
      return { kind: 'pad', n: rows[miss] * b, max: 2, neg: true, say: 'Follow the pattern. What is missing?', show: '<div class="tstory" style="font-size:24px;line-height:1.5">' + t + '</div>', short: sg(rows[miss]) + ' × ' + p(b),
        why: 'Each row goes up by ' + (-b) + '. So ' + sg(rows[miss]) + ' × ' + p(b) + ' = <b>' + sg(rows[miss] * b) + '</b>.' }; },
    /* a story: a steady change, several times */
    story: function () { var k = R(0, 2), d = R(2, 5), h = R(2, 6);
      if (k === 0) return { kind: 'pad', n: -d * h, max: 3, neg: true, say: 'What is the change in all?', show: '<div class="tstory">It gets ' + d + '° colder each hour for ' + h + ' hours.</div>' + B(h + ' × ' + p(-d) + ' = ' + Q), short: h + ' × ' + p(-d),
        why: h + ' drops of ' + d + '°: ' + h + ' × ' + p(-d) + ' = <b>' + sg(-d * h) + '°</b>.' };
      if (k === 1) return { kind: 'pad', n: -5 * h, max: 3, neg: true, say: 'What is the change in all?', show: '<div class="tstory">It drops 5° each hour. It drops for ' + h + ' hours.</div>' + B(h + ' × ' + p(-5) + ' = ' + Q), short: h + ' hours of ' + p(-5),
        why: h + ' × ' + p(-5) + ' = <b>' + sg(-5 * h) + '°</b>.' };
      return { kind: 'pad', n: -d, max: 2, neg: true, say: 'What was the change each hour?', show: '<div class="tstory">It got ' + d * h + '° colder in ' + h + ' hours, the same each hour.</div>' + B(sg(-d * h) + ' ÷ ' + h + ' = ' + Q), short: sg(-d * h) + ' ÷ ' + h,
        why: sg(-d * h) + ' ÷ ' + h + ' = <b>' + sg(-d) + '°</b> each hour.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: the sign first', n: 6, gen: function (k) { return [I.sign, I.pattern, I.sign, I.mul, I.pattern, I.sign][k](); } },
    { name: 'Level 2: multiply', n: 6, gen: function (k) { return [I.mul, I.story, I.mul, I.sign, I.mul, I.story][k](); } },
    { name: 'Level 3: divide', n: 6, gen: function (k) { return [I.div, I.sign, I.div, I.story, I.mul, I.div][k](); } }
  ];
  var checkSet = function () { return [I.sign(), I.mul(), I.pattern(), I.div(), I.story(), I.mul()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'It gets colder', run: function (sc) {
    PV.show(sc, STAGE.say('It gets <em>colder</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>It drops 5° each hour.</p><p>It drops for 3 hours.</p><p>How much did it change?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'It gets colder', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What is the change in all?', show: B(sg(-5) + ' + ' + p(-5) + ' + ' + p(-5)), opts: ['15', sg(-15), sg(-8)], right: 1, n: sg(-15),
      why: 'Three drops of 5: ' + sg(-15) + '. That is 3 × ' + p(-5) + ' = <b>' + sg(-15) + '</b>.', pay: sg(-15) + '!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3, max: 2, neg: true, say: 'Warm-up! Add.', show: B(sg(-6) + ' + 9 = ' + Q), short: sg(-6) + ' + 9', why: 'Start at ' + sg(-6) + '. Up 9: <b>3</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: -2, max: 2, neg: true, say: 'Warm-up! Add the opposite.', show: B('5 − 7 = ' + Q), short: '5 − 7', why: '5 + ' + p(-7) + ' = <b>' + sg(-2) + '</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: jumps of a minus', run: function (sc) {
    G4.worked(sc, '3 × ' + p(-4) + ': three <em>jumps down</em>.', steps(['3 × ' + p(-4), sg(-4) + ' + ' + p(-4) + ' + ' + p(-4), sg(-12)]),
      ['3 × ' + p(-4) + '.', 'Three jumps of ' + sg(-4) + '.', 'Down 12: ' + sg(-12) + '.'], 'Positive × negative = negative.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the pattern', run: function (sc) {
    G4.worked(sc, 'Watch the <em>pattern</em>.', steps(['2 × ' + p(-2) + ' = ' + sg(-4), '1 × ' + p(-2) + ' = ' + sg(-2), '0 × ' + p(-2) + ' = 0', sg(-1) + ' × ' + p(-2) + ' = 2', sg(-2) + ' × ' + p(-2) + ' = 4']),
      ['2 × ' + p(-2) + ' = ' + sg(-4) + '.', 'One less: up 2.', 'Up 2 again: 0.', 'Up 2: positive 2!', 'Up 2: 4.'], 'Negative × negative = positive.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the sign rule', run: function (sc) {
    G4.worked(sc, 'Find the <em>sign</em> first.', steps(['Same signs: +', 'Different signs: −', sg(-6) + ' × ' + p(-3) + ' = 18', sg(-6) + ' × 3 = ' + sg(-18)]),
      ['Two pluses or two minuses: positive.', 'One of each: negative.', 'Both negative: +18.', 'One negative: ' + sg(-18) + '.'], 'Sign first. Then multiply.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: divide', run: function (sc) {
    G4.worked(sc, 'Divide: the <em>same</em> sign rule.', steps([sg(-20) + ' ÷ 4', '4 × ? = ' + sg(-20), sg(-5)]),
      [sg(-20) + ' ÷ 4.', 'Think: 4 times what is ' + sg(-20) + '?', '4 × ' + p(-5) + ' = ' + sg(-20) + '. So ' + sg(-5) + '.'], 'Same signs: +. Different: −.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Different signs: negative.', false];
    PV.ask(sc, { kind: 'pad', n: -12, max: 3, neg: true, say: 'Multiply. Sign first.', show: B('4 × ' + p(-3) + ' = ' + Q), short: '4 × ' + p(-3), why: 'Different signs: negative. 4 × 3 = 12. <b>' + sg(-12) + '</b>.', pay: sg(-12) + '!' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Same signs.', true];
    PV.ask(sc, { kind: 'who', say: 'What is ' + sg(-3) + ' × ' + p(-4) + '? Who\'s right?', show: B(sg(-3) + ' × ' + p(-4)),
      opts: [{ name: 'Avrumi', say: sg(-12), pic: PIC.avrumi }, { name: 'Binyamin', say: '12', pic: PIC.binyamin }, { name: 'Yehuda', say: sg(-7), pic: PIC.yehuda }], right: 1,
      why: 'Same signs: positive. 3 × 4 = <b>12</b>. Avrumi kept the minus. Yehuda added.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same or different signs?', true]; PV.ask(sc, I.sign(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Divide the numbers. Same signs: positive. Different signs: negative.', true]; PV.ask(sc, I.div(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five changes on the thermometer */
  var BIG = [
    function () { return { kind: 'pad', n: -20, max: 3, neg: true, say: 'What is the change in all?', show: '<div class="tstory">It drops 5° each hour for 4 hours.</div>' + B('4 × ' + p(-5) + ' = ' + Q), short: '4 hours', why: '4 × ' + p(-5) + ' = <b>' + sg(-20) + '</b>.' }; },
    function () { return { kind: 'pad', n: 10, max: 3, neg: true, say: 'Look back 2 hours. How much warmer was it?', show: '<div class="tstory">It drops 5° each hour. Go back 2 hours.</div>' + B(sg(-2) + ' × ' + p(-5) + ' = ' + Q), short: 'look back', why: 'Same signs: positive. <b>+10</b>: 2 hours ago it was 10° warmer.' }; },
    function () { return { kind: 'pad', n: -4, max: 2, neg: true, say: 'How much did it drop each hour?', show: '<div class="tstory">It dropped 24° in 6 hours, the same each hour.</div>' + B(sg(-24) + ' ÷ 6 = ' + Q), short: '24 in 6', why: '6 × ' + p(-4) + ' = ' + sg(-24) + '. <b>' + sg(-4) + '°</b> each hour.' }; },
    function () { return { kind: 'pad', n: 6, max: 2, neg: true, say: 'How many hours?', show: '<div class="tstory">It dropped 30°. It dropped 5° each hour.</div>' + B(sg(-30) + ' ÷ ' + p(-5) + ' = ' + Q), short: '30 by 5s', why: 'Same signs: positive. <b>6</b> hours.' }; },
    function () { return { kind: 'expr', t: X('+', X('×', 3, -5), X('×', 2, 5)), n: -5, neg: true, say: 'Down 3 hours, then up 2. Work it out.', show: '<div class="tstory">It drops 5° an hour for 3 hours. Then it warms 5° an hour for 2 hours.</div>', short: 'down, then up',
      why: '3 × ' + p(-5) + ' = ' + sg(-15) + '. 2 × 5 = 10. ' + sg(-15) + ' + 10 = <b>' + sg(-5) + '</b>.' }; }
  ], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The thermometer', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Five changes on the thermometer.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi](); it.pay = sg(it.n) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: ['4 hours', 'Look back', 'Each hour', 'How many hours', 'Down, then up'][bi], slip: sg(it.n) }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', sg(-3) + ' × ' + p(-4) + ' = ' + sg(-12) + ' ?'),
      opts: ['Same signs make a positive: 12.', 'He should add them: ' + sg(-7) + '.', 'Nothing. It is right.'], right: 0, n: 'kept the minus',
      why: 'Two negatives: the same signs. The answer is positive: 12.', pay: 'Same signs: plus!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 12, max: 3, neg: true, say: 'Fix it. Multiply.', show: B(sg(-3) + ' × ' + p(-4) + ' = ' + Q), short: 'fix', why: 'Same signs: <b>12</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: -9, max: 2, neg: true, say: 'Subtract. Add the opposite.', show: B(sg(-4) + ' − 5 = ' + Q), short: sg(-4) + ' − 5', why: sg(-4) + ' + ' + p(-5) + ' = <b>' + sg(-9) + '</b>.' },
      { kind: 'pad', n: 6, max: 2, say: 'What is the GCF of 18 and 24?', show: B('GCF of 18 and 24 = ' + Q), short: 'GCF 18, 24', why: '18 = 6 × 3. 24 = 6 × 4. <b>6</b>.' },
      { kind: 'expr', t: X('+', 4, X('×', X('^', 2, 3), 2)), n: 20, say: 'Power, then ×, then +.', short: '4 + 2³ × 2', why: '2<sup>3</sup> = 8. 8 × 2 = 16. 4 + 16 = <b>20</b>.' },
      { kind: 'mcol', a: 73, b: 6, n: 438, say: 'Multiply in columns.', short: '73 × 6', why: '3 × 6 = 18: write 8, carry 1. 7 × 6 + 1 = 43. <b>438</b>.' },
      I.mul()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Same signs: <em>plus</em>. Different: <em>minus</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your thermometer', home: 'Check the outside temperature 3 mornings. Write each change with its sign.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-int7b', skill: 'I can multiply and divide integers.', builds: 'Adding and subtracting integers', grower: { label: 'Degrees', slots: 40 }, screens: S }); });
})();
