/* v2/app/g4-math/pv5c.js: Grade 4 Math, compare and order numbers to 1,000,000 (MATH.PV.L05.04; Harcourt Grade 4: compare, order, round).
   I can compare and order big numbers. Builds on g4-math pv5a (reading big numbers) and pv5b (each place is 10 times the next); g2-math pv3 compared to 1,000.
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-45-PV 2026-12-21): the lesson teaches and checks; its game does the practice.
   The world (fund5.js): the new shul's building fund board. Each class's total goes on the board in its own row.
   One move: start at the left; the first place that is different decides (F5.cmp: he taps that place, then the sign).
   Two ways, each a Watch me then a Together:
     more digits: 102,300 has a disc in the hundred thousands; 98,450 has none there, so 102,300 is more (even though 9 > 1).
     same number of digits: 352,418 and 357,094 are the same until the thousands: 7 > 2.
   Deepen: put three totals in order (rank, with the three rows on the board); tap every total more than a goal.
   The mistake taught head-on (check): "98,450 is more, because 9 is more than 1" (he looked at the first digit, not the first place).
   Teach it again another way (L.reteach): line the numbers up on the right, one under the other; the longer one sticks out on the left.
   Game half: The Builders' Yard (half.js, until G-SKI has a Grade 4 level). */
(function () {
  var R = PV.rnd, F = PV.fmt, D = F5.dig;
  var END = { pic: '/pics/core-math-pv0501-today.webp', alt: 'Two boys look up at the fund board beside the new shul being built' };
  var NAMES = ['Shimon', 'Yehuda', 'Avrumi', 'Tzvi', 'Naftali', 'Moishe', 'Ari', 'Binyomin'];
  var CL = ['4A', '4B', '4C', '5A', '5B', '5C'];
  /* change one digit of n (place 1 to k from the left), so the two numbers are close */
  var near = function (n, k) { var s = String(n).split(''), L = s.length, q = R(1, Math.min(k || 4, L - 1)), d = +s[q], e = R(0, 9); while (e === d) e = R(0, 9); s[q] = String(e); return +s.join(''); };
  var six = function () { return R(100000, 999999); };
  var two = function () { var i = R(0, CL.length - 2); return ['Class ' + CL[i], 'Class ' + CL[i + 1]]; };
  var I = {
    /* same number of digits, close */
    cmp: function (a, b) { a = a || six(); b = b || near(a, 5); return F5.cmp({ a: a, b: b, names: two(), say: 'Which class gave more? Find the place that decides.', short: F(a) + ' ? ' + F(b) }); },
    /* more digits: a big-looking 5-digit number against a 6-digit one */
    len: function () { var a = R(70000, 99999), b = R(100000, 199999); if (R(0, 1)) { var t = a; a = b; b = t; } return F5.cmp({ a: a, b: b, names: two(), say: 'Which class gave more? Find the place that decides.', short: F(a) + ' ? ' + F(b) }); },
    /* order three totals (the rows are on the board) */
    rank: function () { var a = six(), ns = [a]; while (ns.length < 3) { var x = near(a, 3); if (ns.indexOf(x) < 0) ns.push(x); }
      if (R(0, 1)) ns[R(0, 2)] = R(60000, 99999);   /* sometimes one total has fewer digits */
      var nm = ['Class 4A', 'Class 4B', 'Class 4C'];
      return { kind: 'rank', nums: ns, act: true, say: 'Tap the totals from <em>smallest</em> to <em>biggest</em>.', short: 'order ' + ns.map(F).join(', '),
        keepDraw: function () { F5.board({ rows: ns.map(D), names: nm, digits: true }); },
        why: 'Start at the left of each row. Fewer digits is smaller. Then the first place that is different: <b>' + ns.slice().sort(function (x, y) { return x - y; }).map(F).join(' &lt; ') + '</b>.' }; },
    /* tap every total more than a goal */
    more: function () { var t = R(2, 8) * 100000 + R(0, 9) * 10000, cs = []; while (cs.length < 5) { var x = t + R(-60000, 60000); x = Math.max(70000, x); if (cs.indexOf(x) < 0 && x !== t) cs.push(x); }
      var find = cs.filter(function (x) { return x > t; }); if (!find.length || find.length === cs.length) return I.more();
      return { kind: 'findall', cards: cs.map(F), find: find.map(F), say: 'The goal is ' + F(t) + '. Tap every total more than it.', short: 'more than ' + F(t),
        keepDraw: function () { F5.board({ rows: [D(t)], names: ['Goal'], digits: true }); },
        why: 'Compare each total with ' + F(t) + ', from the left. More than the goal: <b>' + find.map(F).join(', ') + '</b>.' }; },
    /* the usual mistake: the first digit, not the first place */
    oops: function () { var sm = R(80000, 99999), bg = R(100000, 149999), nm = NAMES[R(0, NAMES.length - 1)], up = R(0, 1), a = up ? bg : sm, b = up ? sm : bg;
      return F5.cmp({ a: a, b: b, names: two(), say: nm + ' says ' + F(sm) + ' is more: ' + String(sm)[0] + ' beats 1. Check on the board.', short: 'oops ' + F(a) + ' ? ' + F(b),
        why: F(bg) + ' has a disc in the hundred thousands. ' + F(sm) + ' has none there. So <b>' + F(a) + (up ? ' &gt; ' : ' &lt; ') + F(b) + '</b>. Look at the first place, not the first digit.' }); }
  };
  var LEVELS = [
    { name: 'Which is more?', n: 2, gen: function (k) { return k ? I.cmp() : I.len(); } },
    { name: 'In order', n: 2, gen: function (k) { return k ? I.more() : I.rank(); } },
    { name: 'Close totals', n: 2, gen: function (k) { var a = six(); return k ? I.rank() : I.cmp(a, near(a, 5)); } }
  ];
  var checkSet = function () { return [I.cmp(), I.len(), I.rank(), I.oops(), I.cmp(), I.more()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: which number is <em>more</em>?') + '<p class="hline">Each class puts its total on the board.</p>');
    F5.board({ rows: [D(98450), D(102300)], names: ['Class 4A', 'Class 4B'], digits: true }); PV.next('Let\'s start');
  } });
  /* warm-up: compare to 1,000 (Grade 2-3) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'sign', a: 645, b: 654, n: '<', say: 'Warm-up. Tap the right sign.', why: '6 hundreds in both. 4 tens and 5 tens: <b>645 &lt; 654</b>.', pay: '645 < 654!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: more digits', run: function (sc) { var G = ['Class 4A', 'Class 4B'], a = D(98450), b = D(102300);
    F5.demo(sc, 'Watch me compare <em>98,450</em> and <em>102,300</em>.', [
      { rows: [a, b], names: G, digits: true, line: '98,450 starts with a 9. But look at the places.' },
      { rows: [a, b], names: G, digits: true, glow: [0], line: 'Start at the left. 4B has a disc of 100,000. 4A has none.' },
      { rows: [a, b], names: G, digits: true, glow: [0], line: 'That place decides. <b>98,450 &lt; 102,300</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start at the 100,000 column. Is it the same in both rows?', false];
    var it = F5.cmp({ a: 210400, b: 89750, names: ['Class 4C', 'Class 5A'], say: 'Which class gave more? Find the place that decides.' }); it.pay = '210,400 > 89,750!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: same digits', run: function (sc) { var G = ['Class 5B', 'Class 5C'], a = D(352418), b = D(357094);
    F5.demo(sc, 'Watch me compare <em>352,418</em> and <em>357,094</em>.', [
      { rows: [a, b], names: G, digits: true, glow: [0], line: '3 and 3: the same. Go right.' },
      { rows: [a, b], names: G, digits: true, glow: [1], line: '5 and 5: the same. Go right.' },
      { rows: [a, b], names: G, digits: true, glow: [2], line: '2 and 7: different! 7 thousands is more.' },
      { rows: [a, b], names: G, digits: true, glow: [2], line: 'That place decides. <b>352,418 &lt; 357,094</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Both start with 6. Go one place right.', false];
    var it = F5.cmp({ a: 641280, b: 614920, names: ['Class 4A', 'Class 4B'], say: 'Which class gave more? Find the place that decides.' }); it.pay = '641,280 > 614,920!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can compare <em>big numbers</em>!', pic: END.pic, alt: END.alt, title: 'The fund board', home: 'Find two big numbers at home. Which is more? Show the place that decides.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY: no discs. Write them one under the other, lined up on the right. The longer one sticks out on the left. */
  var reteach = function (sc, back) { var a = R(80000, 99999), b = R(100000, 199999), sa = F(a), sb = F(b);
    var col = '<pre style="font:800 34px/1.25 ui-monospace,Menlo,monospace;text-align:right;display:inline-block;margin:8px auto;padding:8px 16px;background:#fffdf5;border:2px solid #c9b48e;border-radius:12px">' +
      ' ' + sa + '\n<span style="color:#e0452b">' + sb[0] + '</span>' + sb.slice(1) + '</pre>';
    PV.show(sc, STAGE.say('Let\'s <em>learn it again</em>. Another way: line them up.') + '<div style="text-align:center">' + col + '</div>' +
      '<p class="hline">Line them up on the right. ' + sb + ' sticks out on the left. It is more.</p>');
    PV.next('Your turn', function () { var c = six(), d = near(c, 4); PV.nextHint = ['Line them up. Go left to right. Find the first place that is different.', false];
      PV.ask(sc, { kind: 'sign', a: c, b: d, n: c > d ? '>' : '<', say: 'Tap the right sign.', short: 'line up ' + F(c) + ' ? ' + F(d), why: F5.whyCmp(c, d) }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: F5.SCENE, reteach: reteach, id: 'g4-pv5c', game: { game: 'yard', skill: 'MATH.PV.L05.04' }, skill: 'I can compare and order big numbers.', builds: 'Reading big numbers, and 10 times',
    grower: { label: 'Totals checked', slots: 20 }, screens: S }); });
})();
