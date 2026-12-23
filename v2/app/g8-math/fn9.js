/* v2/app/g8-math/fn9.js: Level 8 Math, functions and sequences (MATH.FUNC.L09.01 on the map; 8.F.A.1, Pre-Algebra ch. 8).
   I can use a function rule: put in x, get out y. Builds on g7-math eq8 (two-step equations).
   Story: Shmuli's tzedakah jars: jar 1 has some coins, and each next jar has the same number more.
   Model (traditional, RULES 18): a rule y = 3x + 2 is worked times first, then add. A table is filled column by column.
   The rule from a table: the step in y for each step of 1 in x is the number times x; then what to add so x = 1 fits.
   A function gives each x just one y. A sequence goes up by the same step: term n = term 1 + (n − 1) × the step.
   Kinds: points on the jar chart (plot), pad, pick by value (which rule fits the table; which list is a function), who.
   Shape (TEACH-PRACTICE-DEEPEN 1b, M8-FIX2 2026-12-23): warm-up, each way shown then done together, a short try of 6, the check; the Sky Bridges follows.
   Mistakes met head-on: adding before times (Who's right?), term n as n steps (the term hint and its why line).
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
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var RULE = function (a, b) { return 'y = ' + a + 'x + ' + b; };
  /* an x / y table; a cell given as '?' shows the red question mark */
  var TAB = function (xs, ys) { var td = 'style="border:2px solid #e3cf9e;padding:4px 14px;text-align:center"', c = function (v) { return '<td ' + td + '>' + (v === '?' ? Q : v) + '</td>'; };
    return '<table style="margin:6px auto;border-collapse:collapse;font-size:24px;background:#fff"><tr><th ' + td + '>x</th>' + xs.map(c).join('') + '</tr><tr><th ' + td + '>y</th>' + ys.map(c).join('') + '</tr></table>'; };
  var pairs = function (L) { return L.map(function (p) { return '(' + p[0] + ', ' + p[1] + ')'; }).join(' '); };
  /* THE JAR CHART (L68-REST 2026-12-22, check S1): a 0-10 grid lies on the table side of the picture, x = the jar, y = its coins.
     He works the rule and puts the point (x, y): the point he places is the answer; every first-try right point is kept as a
     label on the table (KEPT below, FIX-FN9). Rules stay small (y up to 10) so every answer is on the chart. */
  var BOX = [2.5, 7, 48.7, 89];   /* the picture is 1100 x 620: 46.2% wide = 82% high, square cells; the jars on the right stay free */
  var onChart = function (o) { return { kind: 'plot', readout: true, panel: true, box: BOX,   /* M8-FIX2 (REV-M8): a pale board, never grid lines over the boys' faces */
    min: 0, max: 10, pts: o.pts,   /* FIX-FN9 (Dot QA 12-23): a plain point; a coin-stack picture is not the amount it stands for */ path: o.path, at: o.at, say: o.say, show: o.show || '',
    n: '(' + o.at[0] + ', ' + o.at[1] + ')', short: o.short, why: o.why, pay: o.pay }; };
  var small = function () { var a = R(1, 3), b = a === 1 ? R(1, 4) : R(0, 4), x = R(1, Math.floor((10 - b) / a)); return { a: a, b: b, x: x, y: a * x + b }; };
  var MUL = function (a, x) { return a === 1 ? String(x) : a + ' × ' + x; };
  var RUL = function (a, b) { return 'y = ' + (a === 1 ? '' : a) + 'x' + (b ? ' + ' + b : ''); };
  var A = {
    /* rule in: put the point (x, y) (f: show the two steps) */
    out: function (f) { var r = small();
      return onChart({ at: [r.x, r.y], say: 'Jar ' + r.x + '. Put its point on the chart.', show: Bs(RUL(r.a, r.b)) + tell('x = ' + r.x + '.') + (f ? Bs(MUL(r.a, r.x) + (r.b ? ' + ' + r.b : '') + ' = ' + Q) : ''),
        short: 'chart ' + RUL(r.a, r.b) + ' x ' + r.x, pay: '(' + r.x + ', ' + r.y + ')!',
        why: MUL(r.a, r.x) + (r.b ? ' + ' + r.b : '') + ' = ' + r.y + '. Across ' + r.x + ', up ' + r.y + ': <b>(' + r.x + ', ' + r.y + ')</b>.' }); },
    /* the table so far is on the chart: put the next jar's point */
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
  var KEPT = PV.keep(A, function (it) { return it.n; });   /* FIX-FN9: the grower shows the points he placed, not coin stacks (Dot QA 12-23) */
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
  /* M8-FIX2 (TEACH-PRACTICE-DEEPEN 1b): The Sky Bridges follows, so a short try of 6 (4 on the jar chart), then the check */
  var LEVELS = [
    { name: 'Level 1: rule in, number out', n: 2, gen: function (k) { return [A.out, A.back][k](); } },
    { name: 'Level 2: the rule from a table', n: 2, gen: function (k) { return [A.step, I.whichRule][k](); } },
    { name: 'Level 3: sequences', n: 2, gen: function (k) { return [A.term, I.word][k](); } }
  ];
  var checkSet = function () { return [A.out(), A.table(), I.whichRule(), A.term(), A.back(), I.isFn()]; };
  var S = [], box = { stars: 1 };
  /* FIX-FN9 (Dot QA 12-23): the hook is a guess, not a scored question; teach5 shows why jar 20 is 19 gaps after jar 1 and
     answers the guess; then a new jar is his to work (we4, then the practice and the check) */
  var guess = '';
  S.push({ id: 'hook', sec: 'warm', label: 'The jars', run: function (sc) {
    PV.show(sc, STAGE.say('A row of <em>jars</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli fills tzedakah jars.</p><p>Jar 1 has 5 coins.</p><p>Each next jar has 3 more coins.</p><p>How many coins are in jar 20?</p></div></div>');
    PV.next('Make a guess');
  } });
  S.push({ id: 'hook2', sec: 'warm', label: 'Your guess', run: function (sc) {
    var G = ['about 30', 'about 60', 'about 100'];
    PV.show(sc, STAGE.say('Jar 20. <em>Guess</em> first!') + Bs('5, 8, 11, 14, ...') + tell('Just a guess. We will work it out soon.') +
      '<div class="picks">' + G.map(function (g, i) { return '<button class="pk" data-a="' + i + '">' + g + '</button>'; }).join('') + '</div>');
    PV.$$('[data-a]').forEach(function (b) { b.onclick = function () { guess = G[+b.getAttribute('data-a')]; PV.$$('[data-a]').forEach(function (o) { o.removeAttribute('data-a'); o.disabled = true; });
      b.classList.add('pick'); PV.info('Your guess: ' + guess + '. Let\'s find out!'); PV.next(); }; });
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up! Solve. What is n?', show: Bs('3n + 5 = 26'), short: '3n + 5 = 26', why: 'Take 5: 3n = 21. Divide by 3: n = <b>7</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 26, max: 2, say: 'Warm-up! Times first, then add.', show: Bs('4 × 6 + 2 = ' + Q), short: '4 × 6 + 2', why: '4 × 6 = 24. 24 + 2 = <b>26</b>.' }, 'learn', PV.go);
  } });
  /* M8-FIX2 (TEACH-PRACTICE-DEEPEN 1b): each way is shown, then done together at once, on the jar chart where it can be */
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a rule', run: function (sc) {
    G4.worked(sc, 'A rule: <em>put in x, get out y</em>.', [Bs('y = 2x + 3'), Bs('y = 2x + 3') + Bs('x = 4: 2 × 4 = 8'), Bs('y = 2x + 3') + Bs('8 + 3 = 11')],
      ['The rule says: times 2, then add 3.', 'Put in x = 4. Times first: 2 × 4 = 8.', 'Then add 3. Out comes y = 11.'], 'y = 2x + 3 means: 2 times x, then add 3.');
  } });
  S.push({ id: 'teach6', sec: 'learn', label: 'Watch me: jar 3', run: function (sc) {
    PV.playDemo(sc, 'Jar 3. Put its point on the chart.', onChart({ at: [3, 7], say: '', show: Bs('y = 2x + 1') + tell('x = 3.'), short: 'demo jar', pay: '', why: '' }), [
      { line: 'The rule: times 2, then add 1.', wait: 1800 },
      { line: 'Times first: 2 × 3 = 6. Then add 1: 7.', wait: 2000 },
      { line: 'Jar 3 has 7 coins. Across 3, up 7.', sel: '[data-pl="3,7"]' },
      { line: 'The point goes at <b>(3, 7)</b>.', mark: '#plk', wait: 2200 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times first, then add. Then across x, up y.', false]; PV.ask(sc, A.out(1), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Times first, then add.', true];
    PV.ask(sc, { kind: 'who', say: 'y = 2x + 3. Put in x = 5.', show: Bs('y = 2x + 3'),
      opts: [{ name: 'Avrumi', say: 'It is 16. I added first.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'It is 10. Just 2 × 5.', pic: PIC.binyamin }, { name: 'Dovid', say: 'It is 13. 2 × 5, then + 3.', pic: PIC.dovid }], right: 2,
      why: 'Times first: 2 × 5 = 10. Then add 3: <b>13</b>. Avrumi added first. Binyamin forgot the + 3.', pay: 'Dovid is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach7', sec: 'learn', label: 'Learn: back to x', run: function (sc) {
    G4.worked(sc, 'Back to x: <em>undo</em> the rule.', [Bs('y = 2x + 3') + tell('y = 11. Which x?'), Bs('11 − 3 = 8'), Bs('8 ÷ 2 = 4')],
      ['We know y. We want x.', 'Undo the add: take away 3.', 'Undo the times: divide by 2. x = 4.'], 'Undo the add, then undo the times.');
  } });
  S.push({ id: 'weB', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Take away the add. Then divide.', true]; PV.ask(sc, A.back(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: a table', run: function (sc) {
    G4.worked(sc, 'Fill a table <em>one column</em> at a time.', [Bs('y = 3x + 1') + TAB([1, 2, 3], ['?', '?', '?']), Bs('y = 3x + 1') + TAB([1, 2, 3], [4, '?', '?']), Bs('y = 3x + 1') + TAB([1, 2, 3], [4, 7, 10])],
      ['The rule is y = 3x + 1.', 'x = 1: 3 × 1 + 1 = 4.', 'x = 2 gives 7. x = 3 gives 10.'], 'Each x goes into the rule. Its y goes below it.');
  } });
  S.push({ id: 'weT', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put the jar number in the rule.', true]; PV.ask(sc, A.table(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: find the rule', run: function (sc) {
    G4.worked(sc, 'Find the rule: <em>the step</em>, then the add.', [TAB([1, 2, 3], [5, 9, 13]), TAB([1, 2, 3], [5, 9, 13]) + Bs('x: up 1 → y: up 4') + Bs('so 4x'), TAB([1, 2, 3], [5, 9, 13]) + Bs('4 × 1 + 1 = 5: y = 4x + 1')],
      ['Look at the y row: 5, 9, 13.', 'x goes up by 1. Each time, y goes up 4. So 4x.', 'At x = 1, 4 × 1 = 4. Add 1 to get 5.'], 'When x goes up by 1, the step in y is the number times x. Then find the add.');
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Test the rule on two columns.', true]; PV.ask(sc, I.whichRule(), 'learn', PV.go); } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: a function', run: function (sc) {
    G4.worked(sc, 'A function: <em>one y</em> for each x.', [Bs('(1, 4) (2, 6) (3, 8)'), Bs('(1, 4) (2, 6) (1, 8)'), Bs('(1, 5) (2, 5) (3, 5)')],
      ['Every x has one y. This is a function.', 'x = 1 has two y\'s: 4 and 8. Not a function.', 'Same y for each x is fine. Still a function.'], 'In a function, each x has just one y.');
  } });
  S.push({ id: 'weF', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look for an x that comes twice.', true]; PV.ask(sc, I.isFn(), 'learn', PV.go); } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: a sequence', run: function (sc) {
    var J = function (n, v, gap) { return '<span style="display:inline-block;text-align:center;margin:0 2px"><small style="display:block;font-size:13px;color:#7a5a2a">jar ' + n + '</small>' + v + '</span>' + (gap ? '<span style="color:#2e7a3c;font-size:.7em;vertical-align:middle"> +3 </span>' : ''); };
    G4.worked(sc, 'An <em>arithmetic sequence</em>: the same step.', [Bs('5, 8, 11, 14, ...') + tell('+3, +3, +3. Arithmetic!'), Bs('1, 2, 4, 8, ...') + tell('+1, +2, +4. Not arithmetic.'),
      Bs(J(1, 5, 1) + J(2, 8, 1) + J(3, 11, 1) + J(4, 14)) + tell('4 jars: 3 gaps. 20 jars: 19 gaps.'), Bs('5 + 19 × 3 = 62') + (guess ? tell('Your guess was ' + guess + '.') : '')],
      ['Up 3 every time: an arithmetic sequence.', '1, 2, 4, 8 doubles. The step changes.', 'Jar 1 to jar 4: 3 gaps. So jar 20: 19.', 'Jar 20: 5 + 19 × 3 = 62 coins.'],
      'Term n = term 1 + (n − 1) × the step.');
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the steps from term 1: n − 1.', true]; PV.ask(sc, A.term(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Try it', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* no big moment, What went wrong or mixed review: the Sky Bridges does the practice, the mistakes and the mixing (1b) */
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Times first, then add. Steps to term n: n − 1.', pic: PIC.scene, alt: PIC.alt, title: 'Your jars and rules', home: 'Make a rule like y = 2x + 1. Fill a table for x = 1 to 5.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* FIX-FN9: every first-try right point he places is kept as a label on the table (what he made, never coin stacks) */
    grows: { drawn: true },
    draw: function (grew) { var P = KEPT.slice(-9), k = P.length, h = '';
      for (var i = 0; i < k; i++) { var x = 57 + (i % 3) * 9, y = 66 + Math.floor(i / 3) * 10;
        h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="' + PV.keepTag + 'left:' + x + '%;top:' + y + '%;width:8.4%;height:7%;transform:translate(-50%,-50%);border-radius:6px;background:#2e6db0;box-shadow:0 2px 3px rgba(0,0,0,.35)">' + P[i] + '</span>'; }
      return h; } }, game: { game: 'sky-bridges', skill: 'MATH.FUNC.L09.01' }, shufPicks: true, id: 'g8-fn9', skill: 'I can use a function rule: put in x, get out y.', builds: 'Level 7: two-step equations', grower: { label: 'Answers', slots: 21 }, screens: S }); });
})();
