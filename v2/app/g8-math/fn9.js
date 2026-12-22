/* v2/app/g8-math/fn9.js: Level 8 Math, functions and sequences (MATH.FUNC.L09.01 on the map; 8.F.A.1, Pre-Algebra ch. 8).
   I can use a function rule: put in x, get out y. Builds on g7-math eq8 (two-step equations).
   Story: Shmuli's tzedakah jars: jar 1 has some coins, and each next jar has the same number more.
   Model (traditional, RULES 18): a rule y = 3x + 2 is worked times first, then add. A table is filled column by column.
   The rule from a table: the step in y for each step of 1 in x is the number times x; then what to add so x = 1 fits.
   A function gives each x just one y. A sequence goes up by the same step: term n = term 1 + (n − 1) × the step.
   Kinds: pad, pick by value (which rule fits the table; which list is a function), pick then pad (big moment), who.
   Mistake met head-on: term 10 worked as 5 + 10 × 3 (one step too many). Big moment: five jars and rules.
   Two-right test (PROMPT-V6 section 4): whichRule's three rules all fit x = 1 (so he must test more than one column) and only the
   right one fits x = 2 (a is 2 or more, b is 1 or more); isFn shows one list where every x has one y and two where an x has two;
   the right one sits first, middle or last at random (G4.shuf). Every key is checked from the screen by
   docs/v2-all/program/l8-checks/chkl8a.js. Who's right? turn: Dovid (geo8 was Yehuda). */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-alg0501-today.webp', alt: 'A boy drops a coin into the next of a row of jars that each hold a little more',
    coins: '/pics/m2-cut-coin-stack.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:.68em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  /* a long sum (the big moment's) gets a smaller font so it fits a phone (MATH-L8-A review, REV4) */
  var Bl = function (t) { return t.length > 14 ? B('<span style="font-size:.5em;white-space:nowrap">' + t + '</span>') : Bs(t); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var RULE = function (a, b) { return 'y = ' + a + 'x + ' + b; };
  /* an x / y table; a cell given as '?' shows the red question mark */
  var TAB = function (xs, ys) { var td = 'style="border:2px solid #e3cf9e;padding:4px 14px;text-align:center"', c = function (v) { return '<td ' + td + '>' + (v === '?' ? Q : v) + '</td>'; };
    return '<table style="margin:6px auto;border-collapse:collapse;font-size:24px;background:#fff"><tr><th ' + td + '>x</th>' + xs.map(c).join('') + '</tr><tr><th ' + td + '>y</th>' + ys.map(c).join('') + '</tr></table>'; };
  var pairs = function (L) { return L.map(function (p) { return '(' + p[0] + ', ' + p[1] + ')'; }).join(' '); };
  /* THE JAR CHART (L68-REST 2026-12-22, check S1): a 0-10 grid lies on the table side of the picture, x = the jar, y = its coins.
     He works the rule and puts the coin stack at (x, y): the stack he places is the answer; every first-try right answer
     sets one more stack on the real shelf. Rules stay small (y up to 10) so every answer is on the chart. */
  var BOX = [2.5, 7, 48.7, 89];   /* the picture is 1100 x 620: 46.2% wide = 82% high, square cells; the jars on the right stay free */
  var onChart = function (o) { return { kind: 'plot', readout: true, box: BOX, min: 0, max: 10, pin: PIC.coins, pinSize: 1.5, pts: o.pts, path: o.path, at: o.at, say: o.say, show: o.show || '',
    n: '(' + o.at[0] + ', ' + o.at[1] + ')', short: o.short, why: o.why, pay: o.pay }; };
  var small = function () { var a = R(1, 3), b = a === 1 ? R(1, 4) : R(0, 4), x = R(1, Math.floor((10 - b) / a)); return { a: a, b: b, x: x, y: a * x + b }; };
  var MUL = function (a, x) { return a === 1 ? String(x) : a + ' × ' + x; };
  var RUL = function (a, b) { return 'y = ' + (a === 1 ? '' : a) + 'x' + (b ? ' + ' + b : ''); };
  var A = {
    /* rule in: put the stack at (x, y) (f: show the two steps) */
    out: function (f) { var r = small();
      return onChart({ at: [r.x, r.y], say: 'Jar ' + r.x + '. Put its coins on the chart.', show: Bs(RUL(r.a, r.b)) + tell('x = ' + r.x + '.') + (f ? Bs(MUL(r.a, r.x) + (r.b ? ' + ' + r.b : '') + ' = ' + Q) : ''),
        short: 'chart ' + RUL(r.a, r.b) + ' x ' + r.x, pay: '(' + r.x + ', ' + r.y + ')!',
        why: MUL(r.a, r.x) + (r.b ? ' + ' + r.b : '') + ' = ' + r.y + '. Across ' + r.x + ', up ' + r.y + ': <b>(' + r.x + ', ' + r.y + ')</b>.' }); },
    /* the table so far is on the chart: put the next jar's stack */
    table: function () { var a = R(1, 2), b = R(0, 3), top = Math.floor((10 - b) / a), x = R(3, Math.min(top, 5)), pts = [];
      for (var i = 1; i < x; i++) pts.push([i, a * i + b, '']);
      return onChart({ pts: pts, at: [x, a * x + b], say: 'Use the rule. Put jar ' + x + '.', show: Bs(RUL(a, b)), short: 'next ' + RUL(a, b) + ' x ' + x, pay: (a * x + b) + ' coins!',
        why: MUL(a, x) + (b ? ' + ' + b : '') + ' = ' + (a * x + b) + ': <b>(' + x + ', ' + (a * x + b) + ')</b>.' }); },
    /* back from y to x: which jar has y coins? */
    back: function () { var r = small(); if (r.x === 1 && r.a === 1) r = small();
      return onChart({ at: [r.x, r.y], say: 'Which jar has ' + r.y + ' coins? Put it.', show: Bs(RUL(r.a, r.b)) + tell('y = ' + r.y + '.'), short: 'back ' + RUL(r.a, r.b) + ' y ' + r.y, pay: 'Jar ' + r.x + '!',
        why: (r.b ? 'Take ' + r.b + ': ' + (r.y - r.b) + '. ' : '') + (r.a > 1 ? 'Divide by ' + r.a + ': ' : '') + 'x = ' + r.x + '. <b>(' + r.x + ', ' + r.y + ')</b>.' }); },
    /* no rule given: two jars are on the chart; find the step and put jar 4 */
    step: function () { var a = R(1, 2), b = R(1, 2), pts = [[1, a + b, ''], [2, 2 * a + b, '']], x = PV.pick([3, 4]);
      return onChart({ pts: pts, path: [[1, a + b], [2, 2 * a + b]], at: [x, a * x + b], say: 'Same step each jar. Put jar ' + x + '.', show: tell('Jar 1: ' + (a + b) + ' coins. Jar 2: ' + (2 * a + b) + '.'),
        short: 'step ' + a + ' ' + b + ' x ' + x, pay: 'Up ' + a + ' each jar!',
        why: 'Up ' + a + ' each jar. Jar ' + x + ': ' + (2 * a + b) + ' + ' + (x - 2) + ' × ' + a + ' = ' + (a * x + b) + '. <b>(' + x + ', ' + (a * x + b) + ')</b>.' }); },
    /* a sequence: terms 1 to k are on the chart; put term t (n − 1 steps from term 1) */
    term: function () { var d = R(1, 2), a = R(1, 2), t = R(4, Math.floor((10 - a) / d) + 1), k = Math.min(3, t - 1), pts = [];
      for (var i = 1; i <= k; i++) pts.push([i, a + (i - 1) * d, '']);
      return onChart({ pts: pts, at: [t, a + (t - 1) * d], say: 'Term ' + t + '. Put it on the chart.', show: Bs(pts.map(function (q) { return q[1]; }).join(', ') + ', ...'), short: 'term ' + t + ' ' + a + '+' + d,
        pay: 'Term ' + t + '!', why: 'Term ' + t + ' is ' + (t - 1) + ' steps after term 1: ' + a + ' + ' + (t - 1) + ' × ' + d + ' = ' + (a + (t - 1) * d) + '. <b>(' + t + ', ' + (a + (t - 1) * d) + ')</b>.' }); }
  };
  var I = {
    /* rule in, number out (f: show the two steps, Level 1 only) */
    out: function (f) { var a = R(2, 9), b = R(1, 9), x = R(2, 12), y = a * x + b;
      return { kind: 'pad', n: y, max: 3, say: 'Put in x. What comes out?', show: Bs(RULE(a, b)) + tell('x = ' + x + '.') + (f ? Bs(a + ' × ' + x + ' + ' + b + ' = ' + Q) : ''), short: 'out, ' + RULE(a, b) + ', x ' + x,
        why: a + ' × ' + x + ' = ' + a * x + '. Then + ' + b + ': y = <b>' + y + '</b>.' }; },
    /* fill the table: one y is missing */
    table: function () { var a = R(2, 9), b = R(1, 9), xs = [1, 2, 3, R(5, 10)], k = R(1, 3), ys = xs.map(function (x, i) { return i === k ? '?' : a * x + b; });
      return { kind: 'pad', n: a * xs[k] + b, max: 3, say: 'Use the rule. Fill the table.', show: Bs(RULE(a, b)) + TAB(xs, ys), short: 'table, ' + RULE(a, b) + ', x ' + xs[k],
        why: a + ' × ' + xs[k] + ' + ' + b + ' = <b>' + (a * xs[k] + b) + '</b>.' }; },
    /* back from y to x: a two-step equation */
    inBack: function () { var a = R(2, 9), b = R(1, 9), x = R(2, 12), y = a * x + b;
      return { kind: 'pad', n: x, max: 2, say: 'What x gives this y?', show: Bs(RULE(a, b)) + tell('y = ' + y + '.'), short: 'back, ' + RULE(a, b) + ', y ' + y,
        why: a + 'x + ' + b + ' = ' + y + '. Take ' + b + ': ' + a + 'x = ' + (y - b) + '. Divide by ' + a + ': x = <b>' + x + '</b>.' }; },
    /* which rule fits the whole table? all three fit x = 1 */
    whichRule: function () { var a = R(2, 6), b = R(1, 9), xs = [1, 2, 3, 4], ys = xs.map(function (x) { return a * x + b; });
      return G4.shuf({ kind: 'pick', say: 'Which rule fits every column?', show: TAB(xs, ys), opts: [RULE(a, b), a === b || b === 1 ? RULE(a + b, 0).replace(' + 0', '') : RULE(b, a).replace(/^y = 1x/, 'y = x'), RULE(1, a + b - 1).replace('1x', 'x')], right: 0,   /* the step and the start swapped: as long as the right one (MISTAKES 7c); fits x = 1 only */ n: RULE(a, b), short: 'which rule, ' + RULE(a, b),
        why: 'y goes up ' + a + ' each step: ' + a + 'x. At x = 1, ' + a + ' + ' + b + ' = ' + (a + b) + ': <b>' + RULE(a, b) + '</b>.' }); },
    /* which list is a function? */
    isFn: function () { var x0 = R(1, 3), xs = [x0, x0 + R(1, 3), x0 + R(4, 6)], ys = xs.map(function () { return R(2, 12); });
      var good = xs.map(function (x, i) { return [x, ys[i]]; }), bad = function () { var a = R(1, 4), b = a + R(1, 3), y1 = R(2, 12), y2 = y1 + R(1, 5); var L = [[a, y1], [b, R(2, 12)], [a, y2]], k = R(0, 2), t = L[k]; L[k] = L[2]; L[2] = t; return L; };   /* the repeated x is not always last */
      var b1 = bad(), b2 = bad(); while (pairs(b2) === pairs(b1)) b2 = bad();
      return G4.shuf({ kind: 'pick', say: 'Which one is a function?', show: tell('In a function, each x has just one y.'), opts: [pairs(good), pairs(b1), pairs(b2)], right: 0, n: pairs(good), short: 'which function',
        why: '<b>' + pairs(good) + '</b>: every x has one y. In the others, one x has two y\'s.' }); },
    /* the next number in a sequence */
    seqNext: function () { var a = R(2, 9), d = R(2, 7), L = [a, a + d, a + 2 * d, a + 3 * d];
      return { kind: 'pad', n: a + 4 * d, max: 2, say: 'What comes next?', show: Bs(L.join(', ') + ', ' + Q), short: 'next, ' + L.join(','),
        why: 'It goes up ' + d + ' each time: ' + L[3] + ' + ' + d + ' = <b>' + (a + 4 * d) + '</b>.' }; },
    /* term n of a sequence */
    seqN: function () { var a = R(2, 9), d = R(2, 7), n = R(10, 30), L = [a, a + d, a + 2 * d, a + 3 * d], v = a + (n - 1) * d;
      return { kind: 'pad', n: v, max: 3, say: 'What is term ' + n + '?', show: Bs(L.join(', ') + ', ...') + tell('Term 1 is ' + a + '. Find term ' + n + '.'), short: 'term ' + n + ', ' + L.join(','),
        why: 'The step is ' + d + '. Term ' + n + ' = ' + a + ' + ' + (n - 1) + ' × ' + d + ' = <b>' + v + '</b>.' }; },
    /* the jars */
    word: function () { var w = PV.pick(['Shmuli', 'Yehuda', 'Dovid', 'Binyamin']), a = R(3, 9), d = R(2, 5), n = R(8, 20), v = a + (n - 1) * d;
      return { kind: 'pad', n: v, max: 3, say: 'How many coins in jar ' + n + '?', show: tell(w + '\'s jar 1 has ' + a + ' coins. Each next jar has ' + d + ' more coins.'), short: 'jars ' + a + ' +' + d + ' n ' + n,
        why: 'Jar ' + n + ' is ' + (n - 1) + ' steps after jar 1: ' + a + ' + ' + (n - 1) + ' × ' + d + ' = <b>' + v + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: rule in, number out', n: 6, gen: function (k) { return [function () { return A.out(1); }, A.out, A.table, I.out, A.table, A.back][k](); } },
    { name: 'Level 2: the rule from a table', n: 6, gen: function (k) { return [A.step, I.isFn, A.table, I.whichRule, A.back, A.step][k](); } },
    { name: 'Level 3: sequences', n: 6, gen: function (k) { return [A.term, I.seqN, A.term, I.word, A.step, A.term][k](); } }
  ];
  var checkSet = function () { return [A.out(), A.table(), I.whichRule(), A.term(), A.back(), I.isFn()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The jars', run: function (sc) {
    PV.show(sc, STAGE.say('A row of <em>jars</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli fills tzedakah jars.</p><p>Jar 1 has 5 coins.</p><p>Each next jar has 3 more coins.</p><p>How many coins are in jar 20?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The jars', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Jar 20 has how many coins?', show: Bs('5, 8, 11, 14, ...'), opts: ['60', '62', '65'], right: 1, n: '62',
      why: 'Jar 20 is 19 steps after jar 1: 5 + 19 × 3 = <b>62</b>.', pay: '62 coins!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up! Solve. What is n?', show: Bs('3n + 5 = 26'), short: '3n + 5 = 26', why: 'Take 5: 3n = 21. Divide by 3: n = <b>7</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 26, max: 2, say: 'Warm-up! Times first, then add.', show: Bs('4 × 6 + 2 = ' + Q), short: '4 × 6 + 2', why: '4 × 6 = 24. 24 + 2 = <b>26</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a rule', run: function (sc) {
    G4.worked(sc, 'A rule: <em>put in x, get out y</em>.', [Bs('y = 2x + 3'), Bs('y = 2x + 3') + Bs('x = 4: 2 × 4 = 8'), Bs('y = 2x + 3') + Bs('8 + 3 = 11')],
      ['The rule says: times 2, then add 3.', 'Put in x = 4. Times first: 2 × 4 = 8.', 'Then add 3. Out comes y = 11.'], 'y = 2x + 3 means: 2 times x, then add 3.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: a table', run: function (sc) {
    G4.worked(sc, 'Fill a table <em>one column</em> at a time.', [Bs('y = 3x + 1') + TAB([1, 2, 3], ['?', '?', '?']), Bs('y = 3x + 1') + TAB([1, 2, 3], [4, '?', '?']), Bs('y = 3x + 1') + TAB([1, 2, 3], [4, 7, 10])],
      ['The rule is y = 3x + 1.', 'x = 1: 3 × 1 + 1 = 4.', 'x = 2 gives 7. x = 3 gives 10.'], 'Each x goes into the rule. Its y goes below it.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: find the rule', run: function (sc) {
    G4.worked(sc, 'Find the rule: <em>the step</em>, then the add.', [TAB([1, 2, 3], [5, 9, 13]), TAB([1, 2, 3], [5, 9, 13]) + Bs('up 4 each step: 4x'), TAB([1, 2, 3], [5, 9, 13]) + Bs('4 × 1 + 1 = 5: y = 4x + 1')],
      ['Look at the y row: 5, 9, 13.', 'y goes up 4 each step, so the rule has 4x.', 'At x = 1, 4 × 1 = 4. Add 1 to get 5.'], 'The step in y is the number times x. Then find the add.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: a function', run: function (sc) {
    G4.worked(sc, 'A function: <em>one y</em> for each x.', [Bs('(1, 4) (2, 6) (3, 8)'), Bs('(1, 4) (2, 6) (1, 8)'), Bs('(1, 5) (2, 5) (3, 5)')],
      ['Every x has one y. This is a function.', 'x = 1 has two y\'s: 4 and 8. Not a function.', 'Same y for each x is fine. Still a function.'], 'In a function, each x has just one y.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: a sequence', run: function (sc) {
    G4.worked(sc, 'A sequence: <em>the same step</em> each time.', [Bs('5, 8, 11, 14, ...'), Bs('5, 8, 11, 14, ...') + Bs('step = 3'), Bs('5 + 9 × 3 = 32')],
      ['Each number is a term. Term 1 is 5.', 'It goes up 3 each time. The step is 3.', 'Term 10 is 9 steps after term 1.'], 'Term n = term 1 + (n − 1) × the step.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times first, then add.', false]; PV.ask(sc, I.out(1), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Times first, then add.', true];
    PV.ask(sc, { kind: 'who', say: 'y = 2x + 3. Put in x = 5.', show: Bs('y = 2x + 3'),
      opts: [{ name: 'Avrumi', say: 'It is 16. I added first.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'It is 10. Just 2 × 5.', pic: PIC.binyamin }, { name: 'Dovid', say: 'It is 13. 2 × 5, then + 3.', pic: PIC.dovid }], right: 2,
      why: 'Times first: 2 × 5 = 10. Then add 3: <b>13</b>. Avrumi added first. Binyamin forgot the + 3.', pay: 'Dovid is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Test the rule on two columns.', true]; PV.ask(sc, I.whichRule(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the steps: n − 1.', true]; PV.ask(sc, I.seqN(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five jars and rules: [name, story, right way, two slips, answer] */
  var BIG = [
    ['Shmuli\'s jars', 'Jar 1 has 5 coins. Each next jar has 3 more. Jar 20?', '5 + 19 × 3', ['5 + 20 × 3', '20 × 3'], 62],
    ['Yehuda\'s pushka', 'Coins = 4 × week + 6. Week 9?', '4 × 9 + 6', ['4 + 9 + 6', '4 × 6 + 9'], 42],
    ['Dovid\'s pushka', 'Coins = 2 × day + 7. Which day has 31 coins?', '(31 − 7) ÷ 2', ['31 ÷ 2 − 7', '(31 + 7) ÷ 2'], 12],
    ['The shul\'s chairs', 'Row 1 has 8 chairs. Each next row has 2 more. Row 15?', '8 + 14 × 2', ['8 + 15 × 2', '15 × 2'], 36],
    ['Binyamin\'s jars', 'Coins = 5 × jar − 3. Jar 12?', '5 × 12 − 3', ['5 × 12 + 3', '(5 − 3) × 12'], 57]
  ], bi = 0, bst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Jars and rules', run: function bigRun(sc) {
    var o = BIG[bi], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five jars and rules.'); window.__big = { ask: true }; STAGE.item();
    var story = tell(o[0] + ': ' + o[1]);
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Step ' + (bi + 1) + ': which one finds it?', show: story, opts: [o[2]].concat(o[3]), right: 0, n: o[2], short: 'jar ' + (bi + 1),
      why: 'The right way: <b>' + o[2] + '</b>.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: o[4], max: 3, say: 'Step ' + (bi + 1) + ': work it out.', show: story + Bl(o[2] + ' = ' + Q), short: o[2], pay: o[4] + '!', why: o[2] + ' = <b>' + o[4] + '</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[2] + ' = ' + o[4] }); bi++; bst = 0; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: Bs('5, 8, 11, 14, ...') + G4.oopsShow(PIC.avrumi, 'Avrumi', 'Term 10 = 5 + 10 × 3 = 35 ?'),
      opts: ['One step too many. Term 10 is 9 steps after term 1.', 'He should add: 5 + 10 + 3.', 'He should do 5 × 10 × 3.'], right: 0, n: 'one step too many',
      why: 'From term 1 to term 10 is 9 steps, not 10. So 5 + 9 × 3.', pay: '9 steps!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 32, max: 2, say: 'Fix it. What is term 10?', show: Bs('5, 8, 11, 14, ...'), short: 'fix', why: '5 + 9 × 3 = <b>32</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 31.4, max: 4, dec: true, say: 'How far around? Use 3.14.', show: tell('d = 10 cm.') + Bs('3.14 × 10 = ' + Q), short: 'around d 10', why: '3.14 × 10 = <b>31.4</b> cm.' },
      { kind: 'pad', n: 60, max: 2, say: 'The volume of the box?', show: Bs('5 × 4 × 3 = ' + Q), short: '5 × 4 × 3', why: '5 × 4 × 3 = <b>60</b>.' },
      { kind: 'pad', n: 25, max: 2, say: 'A cake went from $40 to $50. Up by what percent?', show: Bs('$40 → $50'), short: '40 to 50', why: 'Up $10. 10 ÷ 40 = 0.25 = <b>25</b>%.' },
      { kind: 'pad', n: 6, max: 2, say: 'Solve. What is n?', show: Bs('4n − 9 = 15'), short: '4n − 9 = 15', why: 'Add 9: 4n = 24. Divide by 4: n = <b>6</b>.' },
      A.step()   /* today's skill in the mixed review (MISTAKES 7), on the chart; not A.out, the check's first (MISTAKES 3f) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Times first, then add. Steps to term n: n − 1.', pic: PIC.scene, alt: PIC.alt, title: 'Your jars and rules', home: 'Make a rule like y = 2x + 1. Fill a table for x = 1 to 5.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* every first-try right answer sets one more coin stack on the real shelf, along the jars */
    grows: { pieces: [PIC.coins], size: 4, n: 10, path: [[52, 44], [88, 44], 0] } }, shufPicks: true, id: 'g8-fn9', skill: 'I can use a function rule: put in x, get out y.', builds: 'Level 7: two-step equations', grower: { label: 'Jars', slots: 40 }, screens: S }); });
})();
