/* v2/app/g7-math/ineq8.js: Level 7 Math, n on both sides; inequalities (MATH.ALG.L08.05 on the map; 8.EE.C.7, 7.EE.B.4b, Pre-Algebra ch. 7).
   I can solve with n on both sides, and solve an inequality. Builds on eq8 (two-step equations: undo the last step first).
   Story: the bus trip: seats, tickets and saving up, each "at most" or "at least".
   Model: take the smaller n-term from both sides; an inequality is solved like an equation, but times or divided by a minus flips the sign;
   a number line: open dot for < and >, filled dot for ≤ and ≥, the arrow shows every answer.
   Kinds: pick then pad (what is left, then n), pad with the minus key, pick (which inequality the line shows; which is solved right; which number fits), who.
   Mistake met head-on: −2n < 8, so n < −4 (forgot to flip). Big moment: five bus questions: pick the inequality, then the most or the fewest.
   Two-right test (PROMPT-V6 section 4): an inequality has many answers, so "which number makes it true?" is built and checked by value: exactly one of three
   is true (the edge number is one of the false ones when the sign is < or >); the line choices are four different sets; the story answer is the one whole number
   at the edge (the most that fits, or the fewest that is enough). */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/city-bus-seats-inside.webp', alt: 'Seats and yellow poles inside a city bus',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:.68em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var p = function (v) { return v < 0 ? '(' + sg(v) + ')' : String(v); };
  var T = function (a, v) { return (a === 1 ? '' : a === -1 ? '−' : sg(a)) + v; };   /* 3n, n, −n */
  var plus = function (b) { return b < 0 ? ' − ' + -b : ' + ' + b; };
  var TEST = { '<': function (x, k) { return x < k; }, '>': function (x, k) { return x > k; }, '≤': function (x, k) { return x <= k; }, '≥': function (x, k) { return x >= k; } };
  var FLIP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
  /* a number line from k − 5 to k + 5; open dot for < >, filled for ≤ ≥; the arrow runs to every answer */
  var LINE = function (k, op) { var u = 26, x0 = -5 * u, s = '<svg viewBox="-150 -34 300 66" style="width:min(320px,82vw);display:block;margin:6px auto" role="img" aria-label="a number line">';
    s += '<line x1="-142" y1="0" x2="142" y2="0" stroke="#3a2a1a" stroke-width="2.5"/>';
    for (var i = -5; i <= 5; i++) s += '<line x1="' + i * u + '" y1="-7" x2="' + i * u + '" y2="7" stroke="#3a2a1a" stroke-width="2"/>' + (i % 1 === 0 && (i % 2 === 0 || i === 0) ? '<text x="' + i * u + '" y="26" font-size="14" text-anchor="middle" fill="#3a2a1a"' + (i === 0 ? ' font-weight="700"' : '') + '>' + sg(k + i) + '</text>' : '');
    var right = op === '>' || op === '≥', end = right ? 140 : -140;
    s += '<line x1="0" y1="-14" x2="' + end + '" y2="-14" stroke="#e0452b" stroke-width="6"/><polygon points="' + end + ',-14 ' + (end - (right ? 12 : -12)) + ',-22 ' + (end - (right ? 12 : -12)) + ',-6" fill="#e0452b"/>';
    s += '<circle cx="0" cy="-14" r="8" stroke="#e0452b" stroke-width="3.5" fill="' + (op === '≤' || op === '≥' ? '#e0452b' : '#fff') + '"/>';
    return s + '</svg>'; };
  var I = {
    /* take the smaller n-term away: what is left? then finish */
    next: function () { for (;;) { var c = R(1, 4), a = c + R(1, 4), n = R(-4, 9), b = R(-9, 12), d = (a - c) * n + b; if (!b || b === d) continue;
        if (!d) continue;
        var eq = T(a, 'n') + plus(b) + ' = ' + T(c, 'n') + plus(d), left = T(a - c, 'n') + plus(b) + ' = ' + sg(d);
        var it = G4.shuf({ kind: 'pick', say: 'Take ' + T(c, 'n') + ' from both sides. What is left?', show: Bs(eq), opts: [left, T(a + c, 'n') + plus(b) + ' = ' + sg(d), T(a, 'n') + plus(b) + ' = ' + sg(d)], right: 0, n: left, short: 'take ' + T(c, 'n') + ': ' + eq,
          why: T(a, 'n') + ' − ' + T(c, 'n') + ' = ' + T(a - c, 'n') + '. The ' + T(c, 'n') + ' on the right is gone: <b>' + left + '</b>.' });
        it.then = { kind: 'pad', n: n, max: 2, neg: true, say: 'Now finish. What is n?', show: Bs(left), short: left, why: 'Take ' + p(b) + ' away: ' + T(a - c, 'n') + ' = ' + sg(d - b) + '. ' + (a - c > 1 ? 'Divide by ' + (a - c) + ': ' : '') + 'n = <b>' + sg(n) + '</b>.' };
        return it; } },
    /* solve on the keypad */
    both: function () { for (;;) { var c = R(1, 5), a = c + R(1, 5), n = R(-6, 9), b = R(-12, 12), d = (a - c) * n + b; if (!b || !d) continue;
        var eq = T(a, 'n') + plus(b) + ' = ' + T(c, 'n') + plus(d);
        return { kind: 'pad', n: n, max: 2, neg: true, say: 'Solve. What is n?', show: Bs(eq), short: eq,
          why: 'Take ' + T(c, 'n') + ' from both sides: ' + T(a - c, 'n') + plus(b) + ' = ' + sg(d) + '. Then ' + T(a - c, 'n') + ' = ' + sg(d - b) + '. n = <b>' + sg(n) + '</b>.' }; } },
    /* which inequality does the line show? three of the four signs */
    line: function () { var k = R(-6, 8), op = PV.pick(['<', '>', '≤', '≥']), others = ['<', '>', '≤', '≥'].filter(function (o) { return o !== op; }).sort(function () { return Math.random() - .5; }).slice(0, 2);
      var opts = [op].concat(others).map(function (o) { return 'n ' + o + ' ' + sg(k); });
      return G4.shuf({ kind: 'pick', say: 'Which inequality does the line show?', show: LINE(k, op), opts: opts, right: 0, n: opts[0], short: 'line at ' + sg(k),
        why: (op === '≤' || op === '≥' ? 'A filled dot: ' + sg(k) + ' is an answer too. ' : 'An open dot: ' + sg(k) + ' is not an answer. ') + 'The arrow goes ' + (op === '>' || op === '≥' ? 'up' : 'down') + ': <b>' + opts[0] + '</b>.' }); },
    /* solve an inequality: the right one, the sign not flipped (or flipped when it should not be), a wrong number */
    solve: function (neg) { var a = (neg ? -1 : 1) * R(2, 6), k = R(-6, 8), b = R(-9, 9), op = PV.pick(['<', '>', '≤', '≥']), c = a * k + b;
      var sol = a < 0 ? FLIP[op] : op, show = T(a, 'n') + (b ? plus(b) : '') + ' ' + op + ' ' + sg(c), w = b ? (c + b) / a : k + (R(0, 1) ? 1 : -1) * R(1, 3);
      if (w === k || w % 1) w = k + (R(0, 1) ? 2 : -2);
      var opts = ['n ' + sol + ' ' + sg(k), 'n ' + FLIP[sol] + ' ' + sg(k), 'n ' + sol + ' ' + sg(w)];
      return G4.shuf({ kind: 'pick', say: a < 0 ? 'Solve it. Watch the minus.' : 'Solve it. Which is right?', show: Bs(show), opts: opts, right: 0, n: opts[0], short: show,
        why: (b ? 'Take ' + p(b) + ' away: ' + T(a, 'n') + ' ' + op + ' ' + sg(c - b) + '. ' : '') + 'Divide by ' + p(a) + (a < 0 ? ': a minus, so the sign flips' : '') + ': <b>' + opts[0] + '</b>.' }); },
    /* which number makes it true? exactly one of three */
    fit: function () { for (;;) { var a = R(1, 4), k = R(-5, 8), b = R(-8, 8), op = PV.pick(['<', '>', '≤', '≥']), c = a * k + b, show = T(a, 'n') + (b ? plus(b) : '') + ' ' + op + ' ' + sg(c);
        var ok = [], no = [];
        for (var x = k - 6; x <= k + 6; x++) (TEST[op](a * x + b, c) ? ok : no).push(x);
        var good = ok[R(0, ok.length - 1)], bad = no.filter(function (x) { return x !== good; }).sort(function () { return Math.random() - .5; }).slice(0, 2);
        if (op === '<' || op === '>') bad[0] = k;   /* the edge is not an answer: one of the wrong choices */
        if (new Set([good].concat(bad)).size < 3) continue;
        var opts = [good].concat(bad);
        if (opts.filter(function (x) { return TEST[op](a * x + b, c); }).length !== 1) continue;   /* the two-right test, by value */
        return G4.shuf({ kind: 'pick', say: 'Which number makes it true?', show: Bs(show), opts: opts.map(function (x) { return 'n = ' + sg(x); }), right: 0, n: 'n = ' + sg(good), short: show,
          why: 'Put ' + sg(good) + ' in: ' + (a === 1 ? '' : a + ' × ') + p(good) + (b ? plus(b) : '') + ' = ' + sg(a * good + b) + '. ' + sg(a * good + b) + ' ' + op + ' ' + sg(c) + ': <b>true</b>.' }); } },
    /* at most / at least: the whole number at the edge */
    story: function () { if (R(0, 1)) { var S0 = R(30, 52), F = R(5, 20), k = R(3, 6), m = Math.floor((S0 - F) / k);
        return { kind: 'pad', n: m, max: 2, say: 'At most how many families?', show: '<div class="tstory">The bus has ' + S0 + ' seats. ' + F + ' are taken. Each family needs ' + k + ' seats.</div>' + Bs(k + 'n + ' + F + ' ≤ ' + S0), short: 'seats ' + S0,
          why: k + 'n ≤ ' + (S0 - F) + '. n ≤ ' + (Math.round((S0 - F) / k * 100) / 100) + '. A whole family: at most <b>' + m + '</b>.' }; }
      var G = R(40, 90), H = R(5, 25), s = R(3, 8), w = Math.ceil((G - H) / s);
      return { kind: 'pad', n: w, max: 2, say: 'At least how many weeks?', show: '<div class="tstory">Dovid needs at least $' + G + '. He has $' + H + '. He saves $' + s + ' a week.</div>' + Bs(s + 'n + ' + H + ' ≥ ' + G), short: 'save ' + G,
        why: s + 'n ≥ ' + (G - H) + '. n ≥ ' + (Math.round((G - H) / s * 100) / 100) + '. Whole weeks: at least <b>' + w + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: n on both sides', n: 6, gen: function (k) { return [I.next, I.both, I.line, I.next, I.both, I.line][k](); } },
    { name: 'Level 2: inequalities', n: 6, gen: function (k) { return [I.solve, I.fit, I.line, I.story, I.solve, I.fit][k](); } },
    { name: 'Level 3: the minus flips it', n: 6, gen: function (k) { return [function () { return I.solve(true); }, I.both, I.fit, function () { return I.solve(true); }, I.story, I.next][k](); } }
  ];
  var checkSet = function () { return [I.line(), I.both(), I.solve(true), I.fit(), I.story(), I.next()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The bus', run: function (sc) {
    PV.show(sc, STAGE.say('How many <em>fit</em> on the bus?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The bus has 40 seats.</p><p>12 seats are taken.</p><p>Each family needs 4 seats.</p><p>How many families can still get on?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The bus', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'At most how many families?', show: Bs('4n + 12 ≤ 40'), opts: ['7', '13', '10'], right: 0, n: '7',
      why: '40 − 12 = 28 seats left. 28 ÷ 4 = <b>7</b> families. An 8th family would need 32.', pay: '7 families!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Warm-up! Solve. What is n?', show: B('4n + 6 = 30'), short: '4n + 6 = 30', why: 'Undo + 6: 24. Undo × 4: <b>6</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, neg: true, say: 'Warm-up! Write it short. How many n?', show: B('7n − 3n = ' + Q + 'n'), short: '7n − 3n', why: '7 − 3 = <b>4</b>. 4n.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return Bs(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: n on both sides', run: function (sc) {
    G4.worked(sc, 'The n is on <em>both sides</em>.', steps(['5n + 3 = 2n + 15', '5n − 2n + 3 = 15', '3n + 3 = 15', '3n = 12', 'n = 4']),
      ['There is n on each side.', 'Take 2n from both sides.', 'Now n is on one side only.', 'Undo + 3: 3n = 12.', 'Undo × 3: n = 4.'], 'Take the smaller n away from both sides.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: many answers', run: function (sc) {
    G4.worked(sc, 'An <em>inequality</em> has many answers.', [Bs('n + 3 > 7'), Bs('n > 4'), Bs('5 + 3 = 8. 8 > 7') + LINE(4, '>'), Bs('4 + 3 = 7. Not > 7') + LINE(4, '>')],
      ['> means more than.', 'Solve it like an equation: n > 4.', '5 works. So do 6, 7 and every number above 4.', '4 does not work. The dot is open.'], 'Solve it like an equation. The answer is a whole stretch.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: open or filled', run: function (sc) {
    G4.worked(sc, 'The dot is <em>open</em> or <em>filled</em>.', [Bs('n > 2') + LINE(2, '>'), Bs('n ≥ 2') + LINE(2, '≥'), Bs('n < 2') + LINE(2, '<'), Bs('n ≤ 2') + LINE(2, '≤')],
      ['More than 2: an open dot.', 'At least 2: a filled dot. 2 works.', 'Less than 2: the arrow goes down.', 'At most 2: filled, and down.'], 'Open: the number is out. Filled: it is in.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: the minus flips it', run: function (sc) {
    G4.worked(sc, 'Divide by a minus: <em>flip</em> the sign.', steps(['−2n < 6', '−2n ÷ (−2)', 'n > −3', 'n = 0: 0 < 6']),
      ['n is times −2.', 'Divide both sides by −2.', 'A minus flips < to >.', 'Check 0: −2 × 0 = 0. 0 < 6 is true.'], 'Times or divided by a minus: flip the sign.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Take the smaller n away.', false]; PV.ask(sc, I.next(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Take n from both sides first.', true];
    PV.ask(sc, { kind: 'who', say: 'Solve 3n + 4 = n + 10. Who\'s right?', show: Bs('3n + 4 = n + 10'),
      opts: [{ name: 'Avrumi', say: 'n = 3. Take n from both sides.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'n = 1.5. I put the n\'s together.', pic: PIC.binyamin }, { name: 'Yehuda', say: 'n = 5. 2n = 10.', pic: PIC.yehuda }], right: 0,
      why: 'Take n away: 2n + 4 = 10. 2n = 6. n = <b>3</b>. Check: 13 = 13. Binyamin added the n\'s. Yehuda lost the 4.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Open or filled? Up or down?', true]; PV.ask(sc, I.line(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put each one in and check.', true]; PV.ask(sc, I.fit(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five bus questions: pick the inequality, then the most or the fewest */
  var BUS = [
    ['The bus has 40 seats. 12 are taken. Each family needs 4 seats. At most how many families?', '4n + 12 ≤ 40', ['4n + 12 ≥ 40', '12n + 4 ≤ 40'], 7, 'n ≤ 7'],
    ['A ticket costs $6. Dovid has $50. At most how many tickets?', '6n ≤ 50', ['6n ≥ 50', '50n ≤ 6'], 8, 'n ≤ 8.33, so 8'],
    ['Yehuda needs at least $50. He has $14. He saves $5 a week. At least how many weeks?', '5n + 14 ≥ 50', ['5n + 14 ≤ 50', '14n + 5 ≥ 50'], 8, 'n ≥ 7.2, so 8'],
    ['The driver waits for at least 30 riders. 9 are on. 3 get on at each stop. At least how many stops?', '3n + 9 ≥ 30', ['3n + 9 ≤ 30', '9n + 3 ≥ 30'], 7, 'n ≥ 7'],
    ['A bag holds at most 20 kg. It has 5 kg in it. Each bottle is 2 kg. At most how many bottles?', '2n + 5 ≤ 20', ['2n + 5 ≥ 20', '5n + 2 ≤ 20'], 7, 'n ≤ 7.5, so 7']
  ], bi = 0, bst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Bus questions', run: function bigRun(sc) {
    var o = BUS[bi], story = '<div class="tstory">' + o[0] + '</div>', hd = G4.bigHead(PIC.scene, PIC.alt, 'Five bus questions. Answer each one.'); window.__big = { ask: true }; STAGE.item();
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Question ' + (bi + 1) + ': which one tells it?', show: story, opts: [o[1]].concat(o[2]), right: 0, n: o[1], short: 'bus ' + (bi + 1), why: (/at most/.test(o[0]) ? 'At most is ≤' : 'At least is ≥') + ': <b>' + o[1] + '</b>.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: o[3], max: 2, say: 'Question ' + (bi + 1) + ': what is n?', show: story + Bs(o[1]), short: o[1], pay: o[3] + '!', why: o[4] + ': <b>' + o[3] + '</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Question ' + (bi + 1), slip: o[1] + ': ' + o[3] }); bi++; bst = 0; if (bi < BUS.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '−2n < 8, so n < −4 ?'),
      opts: ['He divided by a minus. Flip the sign.', 'He should add 2 first.', 'He should divide 8 by 4.'], right: 0, n: 'no flip',
      why: 'Check 0: −2 × 0 = 0, and 0 < 8. But 0 is not < −4. He forgot to flip.', pay: 'Flip the sign!' }), 'learn', function () {
      PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Fix it. Which is right?', show: Bs('−2n < 8'), opts: ['n > −4', 'n < −4', 'n > 4'], right: 0, n: 'n > −4', short: 'fix', why: 'Divide by −2 and flip: <b>n > −4</b>.' }), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: -10, max: 2, neg: true, say: 'It gets colder. What is it now?', show: B(sg(-6) + ' − 4 = ' + Q), short: '−6 − 4', why: 'Colder is down: <b>−10</b>.' },
      { kind: 'pad', n: 7, max: 2, say: 'Solve. What is n?', show: B('5n − 3 = 32'), short: '5n − 3 = 32', why: '32 + 3 = 35. 35 ÷ 5 = <b>7</b>.' },
      { kind: 'pad', n: 0.6, max: 2, dec: true, neg: true, say: 'Multiply. Watch the signs.', show: B(sg(-1.5) + ' × (' + sg(-0.4) + ') = ' + Q), short: '−1.5 × (−0.4)', why: 'Minus times minus is plus. 15 × 4 = 60: <b>0.6</b>.' },
      { kind: 'pad', n: 15, max: 2, say: 'Write it short. How many n?', show: B('3(5n) = ' + Q + 'n'), short: '3(5n)', why: '3 × 5 = <b>15</b>.' },
      I.both()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Gather the n\'s. A minus <em>flips</em> the sign.', pic: PIC.scene, alt: PIC.alt, title: 'Your bus answers', home: 'How many guests fit at your Shabbos table? Write it as an inequality.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g7-ineq8', skill: 'I can solve with n on both sides, and solve an inequality.', builds: 'Two-step equations: undo the last step first', grower: { label: 'Bus answers', slots: 40 }, screens: S }); });
})();
