/* v2/app/g6-math/expr7.js: Level 6 Math, write and evaluate expressions; square roots (MATH.ALG.L07.04 on the map; 6.EE.A.2, 6.EE.A.1).
   I can write an expression and work it out. Builds on g5-math expr6 (write the steps as one expression) and g6-math exp7 (powers).
   Story: the sefarim sale's booth: a price rule with a letter in it, worked out for each order.
   Model: a letter stands for a number: "5 more than n" is n + 5; put the number in and work it out in the expression player.
   Kinds: pick (words to an expression: +, −, ×, ÷ each right somewhere), expr with the number put in, pad (square roots), who.
   Mistake met head-on: "4 less than n" written 4 − n. Big moment: five orders worked out with the booth's price rule 12n + 3. */
(function () {
  var R = PV.rnd, B = G4.big, X = PV.X, T = PV.xtxt, V = PV.xval;
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var RULE = 'The order: ( ) first. Then powers. Then × and ÷. Then + and −.';
  var ex = function (t, say, why) { return { kind: 'expr', t: t, n: V(t), say: say || 'Work it out.', short: T(t), why: why || T(t) + ' = <b>' + PV.fmt(V(t)) + '</b>.', whyFirst: RULE }; };
  var L = ['n', 'k', 'm', 'p'];
  var I = {
    /* words to an expression: each of +, −, ×, ÷ is the answer in some draw */
    words: function () { var k = R(0, 3), c = R(2, 9), v = L[R(0, 3)], say, right, opts;
      if (k === 0) { say = c + ' more than ' + v; right = v + ' + ' + c; opts = [right, c + v, c + ' − ' + v]; }
      else if (k === 1) { say = c + ' less than ' + v; right = v + ' − ' + c; opts = [right, c + ' − ' + v, v + ' + ' + c]; }
      else if (k === 2) { say = c + ' times ' + v; right = c + v; opts = [right, v + ' + ' + c, v + ' ÷ ' + c]; }
      else { say = v + ' split into ' + c + ' equal parts'; right = v + ' ÷ ' + c; opts = [right, c + ' ÷ ' + v, v + ' − ' + c]; }
      return G4.shuf({ kind: 'pick', say: 'Which expression is it?', show: B('"' + say + '"'), opts: opts, right: 0, n: right, short: say,
        why: '"' + say + '" is <b>' + right + '</b>.' + (k === 1 ? ' Start with ' + v + ', then take ' + c + '.' : k === 2 ? ' ' + c + v + ' means ' + c + ' × ' + v + '.' : '') }); },
    /* evaluate: put the number in for the letter, then work it out */
    ev: function () { var k = R(0, 2), a = R(2, 9), b = R(1, 9), v = R(2, 9), t, txt;
      if (k === 0) { t = X('+', X('×', a, v), b); txt = a + 'n + ' + b; }
      else if (k === 1) { b = R(1, a * v - 1); t = X('−', X('×', a, v), b); txt = a + 'n − ' + b; }
      else { a = R(2, 5); t = X('×', a, X('+', v, b, 1)); txt = a + '(n + ' + b + ')'; }
      var it = ex(t, 'Put ' + v + ' in for n. Work it out.', 'n = ' + v + ': ' + T(t) + ' = <b>' + V(t) + '</b>.'); it.show = B(txt + ' when n = ' + v); it.short = txt + ', n = ' + v; return it; },
    /* square roots: the side of a square */
    root: function () { var s = R(2, 12), k = R(0, 1);
      return { kind: 'pad', n: s, max: 2, say: k ? 'A square has area ' + s * s + '. How long is a side?' : 'What is the square root?', show: B((k ? 'side × side = ' + s * s : '√' + s * s) + ' = ' + Q), short: '√' + s * s,
        why: s + ' × ' + s + ' = ' + s * s + '. So √' + s * s + ' = <b>' + s + '</b>.' }; },
    /* like terms: add or take away the numbers in front */
    like: function () { for (;;) { var k = R(0, 1), v = L[R(0, 3)], a = k ? R(5, 9) : R(2, 9), b = k ? R(2, a - 2) : R(2, 9), n = k ? a - b : a + b,
        d = k ? [a + b, a * b] : [a * b, Math.abs(a - b)];
      if (d[0] === n || d[1] === n || d[0] === d[1] || d[1] < 2) continue;   /* three different numbers, never 1n or 0n */
      return G4.shuf({ kind: 'pick', say: 'Put them together.', show: B(a + v + (k ? ' − ' : ' + ') + b + v), opts: [n + v, d[0] + v, d[1] + v], right: 0, n: n + v, short: a + v + (k ? ' − ' : ' + ') + b + v,
        why: a + ' ' + v + 's ' + (k ? 'take away ' : 'and ') + b + ' ' + v + 's: <b>' + n + v + '</b>.' }); } }
  };
  var LEVELS = [
    { name: 'Level 1: words to an expression', n: 6, gen: function (k) { return [I.words, I.ev, I.words, I.root, I.words, I.ev][k](); } },
    { name: 'Level 2: work it out', n: 6, gen: function (k) { return [I.ev, I.root, I.ev, I.words, I.like, I.ev][k](); } },
    { name: 'Level 3: roots and like terms', n: 6, gen: function (k) { return [I.root, I.like, I.ev, I.like, I.words, I.root][k](); } }
  ];
  var checkSet = function () { return [I.words(), I.ev(), I.root(), I.like(), I.words(), I.ev()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The booth\'s price rule', run: function (sc) {
    PV.show(sc, STAGE.say('The booth needs a <em>price rule</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Each sefer costs $12.</p><p>A bag costs $3.</p><p>Every order gets one bag.</p><p>What does 2 sefarim cost?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The booth\'s price rule', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What do 2 sefarim cost, with a bag?', show: B('12 × 2 + 3'), opts: ['$30', '$27', '$17'], right: 1, n: '$27',
      why: '12 × 2 = 24. Plus the bag: <b>$27</b>. For n sefarim the rule is 12n + 3.', pay: '$27!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = ex(X('+', 5, X('×', 3, 4)), 'Warm-up! × goes before +.'); it.why = '3 × 4 = 12. 5 + 12 = <b>17</b>.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 36, max: 2, say: 'Warm-up! What is 6 to the 2nd power?', show: B('6<sup>2</sup> = ' + Q), short: '6²', why: '6 × 6 = <b>36</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a letter for a number', run: function (sc) {
    G4.worked(sc, 'A <em>letter</em> stands for a number.', steps(['"5 more than n"', 'n + 5', '"4 less than n"', 'n − 4']),
      ['5 more than n.', 'Start with n. Add 5.', '4 less than n.', 'Start after "than": n. Take 4. Not 4 − n!'], 'Less than: start with what comes after "than".');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: 3n means 3 × n', run: function (sc) {
    G4.worked(sc, 'A number next to a letter <em>multiplies</em>.', steps(['3n', '3 × n', 'n = 4: 3 × 4 = 12']),
      ['3n.', 'It means 3 times n.', 'When n is 4, 3n is 12.'], '3n = 3 × n.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: put the number in', run: function (sc) {
    G4.worked(sc, 'Put the number in. Then <em>work it out</em>.', steps(['12n + 3, n = 2', '12 × 2 + 3', '24 + 3', '27']),
      ['12n plus 3, when n is 2.', 'Put 2 in for n.', '× first: 24.', 'Then + 3: 27.'], 'Put the number in. Then the order of operations.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: square roots', run: function (sc) {
    G4.worked(sc, 'A <em>square root</em> finds the side.', steps(['√49', '? × ? = 49', '7 × 7 = 49', '√49 = 7']),
      ['The square root of 49.', 'Which number times itself is 49?', '7 times 7 is 49.', 'So the root is 7.'], 'A square with area 49 has sides of 7.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start with n.', false];
    PV.ask(sc, { kind: 'pick', say: 'Which expression is it?', show: B('"6 more than n"'), opts: ['6n', 'n + 6', '6 − n'], right: 1, n: 'n + 6', short: '6 more than n', why: 'Start with n. Add 6: <b>n + 6</b>.', pay: 'n + 6!' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Less than: start with n.', true];
    PV.ask(sc, { kind: 'who', say: 'Write "4 less than n". Who\'s right?', show: B('"4 less than n"'),
      opts: [{ name: 'Avrumi', say: '4 − n', pic: PIC.avrumi }, { name: 'Binyamin', say: 'n − 4', pic: PIC.binyamin }, { name: 'Yehuda', say: '4n', pic: PIC.yehuda }], right: 1,
      why: 'Start with n. Take 4 away: <b>n − 4</b>. Avrumi turned it around. Yehuda multiplied.', pay: 'Binyamin started with n!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put the number in first.', true]; PV.ask(sc, I.ev(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which number times itself?', true]; PV.ask(sc, I.root(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five orders: the price rule 12n + 3 */
  var ORD = [['Avi buys 1 sefer.', 1], ['Dov buys 3 sefarim.', 3], ['Moshe buys 5 sefarim.', 5], ['Eli buys 4 sefarim.', 4], ['The rebbe buys 8 sefarim.', 8]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Orders at the booth', run: function bigRun(sc) {
    var o = ORD[oi], t = X('+', X('×', 12, o[1]), 3), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five orders. The rule: 12n + 3.'); window.__big = { ask: true }; STAGE.item();
    var it = ex(t, 'Order ' + (oi + 1) + ': put ' + o[1] + ' in for n.', '12 × ' + o[1] + ' + 3 = <b>$' + V(t) + '</b>.'); it.show = '<div class="tstory">' + o[0] + ' One bag.</div>' + B('12n + 3, n = ' + o[1]); it.pay = '$' + V(t) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Order ' + (oi + 1), slip: '$' + V(t) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '"7 less than n" = 7 − n ?'),
      opts: ['He started with 7. Start with n.', 'He should multiply.', 'Nothing. It is right.'], right: 0, n: 'turned around',
      why: '7 less than n: start with n, take 7. That is n − 7.', pay: 'Start with n!' }, 'learn', function () {
      PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Fix it. Which one is "7 less than n"?', show: B('"7 less than n"'), opts: ['n − 7', '7 − n', 'n + 7'], right: 0, n: 'n − 7', short: 'fix', why: 'Start with n. Take 7: <b>n − 7</b>.' }), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 2.4, max: 3, dec: true, say: 'Divide. The point goes straight up.', show: B('9.6 ÷ 4 = ' + Q), short: '9.6 ÷ 4', why: '96 ÷ 4 = 24. Point straight up: <b>2.4</b>.' },
      { kind: 'pad', n: 6, max: 2, say: 'Multiply.', show: B('8 × 3/4 = ' + Q), short: '8 × 3/4', why: '8 × 3 = 24. 24 ÷ 4 = <b>6</b>.' },
      { kind: 'pad', n: 10, max: 2, neg: true, say: 'Multiply. Watch the signs.', show: B(PV.signed(-2) + ' × ' + '(' + PV.signed(-5) + ') = ' + Q), short: '−2 × −5', why: 'Same signs: plus. <b>10</b>.' },
      { kind: 'pad', n: 12, max: 2, say: 'What is the GCF of 36 and 48?', show: B('GCF of 36 and 48 = ' + Q), short: 'GCF 36, 48', why: '36 = 12 × 3. 48 = 12 × 4. <b>12</b>.' },
      I.ev()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Less than: start after <em>than</em>. Then put the number in.', pic: PIC.scene, alt: PIC.alt, title: 'Your price rule', home: 'Make a price rule for a lemonade stand. Work out 3 orders.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-expr7', skill: 'I can write an expression and work it out.', builds: 'Writing steps as one expression, and powers', grower: { label: 'Orders filled', slots: 40 }, screens: S }); });
})();
