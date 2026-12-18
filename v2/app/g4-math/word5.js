/* v2/app/g4-math/word5.js: Grade 4 Math, stories: what the remainder means (MATH.OPS.L05.05; 4.OA.A.3, the 1.0 ladder).
   I can tell what the remainder means in a story. Builds on g4-math div5a (divide with a remainder) and div5b (long division).
   Story: the class trip. Three meanings: one more is needed (vans: round up), only full ones count (full boxes: drop it),
   or the remainder is the answer (how many left). He divides (kind `qr`), then picks what the story asks.
   Big moment: five trip jobs, each divided and then answered. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-ops0505-today.webp', alt: 'A rebbe with a clipboard watches boys climb into vans, two boys waving from the last van', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  /* story makers: kind up (one more is needed), down (only full ones), left (the remainder is the answer) */
  var T = {
    up: [function (a, b) { return [a + ' boys go on the trip. A van holds ' + b + '.', 'How many vans are needed?', 'vans']; },
         function (a, b) { return [a + ' boys eat lunch. A table seats ' + b + '.', 'How many tables are needed?', 'tables']; }],
    down: [function (a, b) { return ['There are ' + a + ' pretzels. A bag holds ' + b + '.', 'How many full bags?', 'full bags']; },
           function (a, b) { return ['Shimon has $' + a + '. A ticket costs $' + b + '.', 'How many tickets can he buy?', 'tickets']; }],
    left: [function (a, b) { return [a + ' water bottles go in packs of ' + b + '.', 'How many are not in a pack?', 'bottles left']; },
           function (a, b) { return [a + ' boys stand in rows of ' + b + '.', 'How many boys are in the short row?', 'boys in the short row']; }]
  };
  var mk = function (kind, a, b, k) { var q = Math.floor(a / b), r = a % b, st = T[kind][k == null ? R(0, 1) : k](a, b), ans = kind === 'up' ? q + 1 : kind === 'down' ? q : r;
    var opts = [q + 1 + ' ' + st[2], q + ' ' + st[2], r + ' ' + st[2]], right = kind === 'up' ? 0 : kind === 'down' ? 1 : 2;
    return { a: a, b: b, q: q, r: r, kind: kind, story: st[0], ask: st[1], ans: ans, opts: opts, right: right,
      why: a + ' ÷ ' + b + ' = ' + q + ' R ' + r + '. ' + (kind === 'up' ? 'The ' + r + ' left still need a place: ' + q + ' + 1 = <b>' + (q + 1) + '</b>.' : kind === 'down' ? 'Only full ones count. The ' + r + ' left are not enough: <b>' + q + '</b>.' : 'The question asks what is left: <b>' + r + '</b>.') }; };
  var draw = function (kind) { var b = R(4, 9), q = R(3, 9), r = R(1, b - 1); while (r === q || r === q + 1) { q = R(3, 9); r = R(1, b - 1); }   /* three different choices */
    return mk(kind || PV.pick(['up', 'down', 'left']), q * b + r, b); };
  var I = {
    /* the meaning: he sees the division done and picks the answer the story asks for */
    mean: function (kind) { var s = draw(kind); return { kind: 'pick', say: s.ask, show: '<div class="tstory">' + s.story + '</div>' + B(s.a + ' ÷ ' + s.b + ' = ' + s.q + ' R ' + s.r), opts: s.opts, right: s.right, n: s.opts[s.right], short: s.story, why: s.why }; },
    /* the whole job: divide, then answer (the answer is typed) */
    solve: function (kind) { var s = draw(kind); return { kind: 'pad', n: s.ans, say: s.ask, show: '<div class="tstory">' + s.story + '</div>', short: s.story, why: s.why }; },
    div: function (kind) { var s = draw(kind); return { kind: 'qr', a: s.a, b: s.b, q: s.q, r: s.r, n: s.q + ' R ' + s.r, say: 'First divide: ' + s.a + ' ÷ ' + s.b + '.', show: '<div class="tstory">' + s.story + ' ' + s.ask + '</div>', short: s.a + ' ÷ ' + s.b,
      why: s.b + ' × ' + s.q + ' = ' + s.q * s.b + '. ' + s.r + ' left: <b>' + s.q + ' R ' + s.r + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: one more, or only full?', n: 4, gen: function (k) { return [function () { return I.mean('up'); }, function () { return I.mean('down'); }, function () { return I.div('up'); }, function () { return I.mean(); }][k](); } },
    { name: 'Level 2: what is left?', n: 4, gen: function (k) { return [function () { return I.mean('left'); }, function () { return I.div(); }, function () { return I.mean(); }, function () { return I.solve('left'); }][k](); } },
    { name: 'Level 3: the whole story', n: 4, gen: function (k) { return [function () { return I.solve('up'); }, function () { return I.solve('down'); }, function () { return I.mean(); }, function () { return I.solve(); }][k](); } }
  ];
  var checkSet = function () { return [I.mean('up'), I.solve('down'), I.mean('left'), I.div(), I.solve('up'), I.mean()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The class trip', run: function (sc) {
    PV.show(sc, STAGE.say('The class <em>trip</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>26 boys go.</p><p>A van holds 6.</p><p>How many vans?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The class trip', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: '26 ÷ 6 = 4 R 2. How many vans?', show: '<div class="tstory">26 boys go. A van holds 6.</div>', opts: ['4 vans', '5 vans', '2 vans'], right: 1, n: '5 vans',
      why: '4 vans hold 24. 2 boys are still waiting: one more van. <b>5 vans</b>.', pay: 'Nobody stays home!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'qr', a: 38, b: 5, q: 7, r: 3, n: '7 R 3', say: 'Warm-up! Divide 38 ÷ 5.', short: '38 ÷ 5', why: '5 × 7 = 35. 3 left: <b>7 R 3</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'ldiv', a: 85, b: 5, n: 17, r: 0, say: 'Warm-up! Divide 85 ÷ 5.', short: '85 ÷ 5', why: '8 ÷ 5 = 1, 3 left. 35 ÷ 5 = 7. <b>17</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: one more', run: function (sc) {
    G4.worked(sc, 'Everyone needs a place? <em>One more</em>.', B('26 ÷ 6 = 4 R 2'),
      ['4 vans hold 24 boys.', '2 boys are left.', 'They need a van too!', 'So 5 vans: one more than 4.'], '5 vans.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: only full ones', run: function (sc) {
    G4.worked(sc, 'Only full ones count? <em>Drop the rest</em>.', B('26 ÷ 6 = 4 R 2'),
      ['26 pretzels, 6 in a bag.', '4 full bags.', 'The 2 left cannot fill a bag.', 'So 4 full bags.'], '4 full bags.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: what is left', run: function (sc) {
    G4.worked(sc, 'Asked what is left? <em>The remainder</em> is the answer.', B('26 ÷ 6 = 4 R 2'),
      ['26 bottles, packs of 6.', '4 packs.', 'How many are not in a pack?', '2. The remainder is the answer.'], '2 bottles.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Will the boys left need a table too?', false];
    var s = mk('up', 34, 8, 1); PV.ask(sc, { kind: 'pick', say: s.ask, show: '<div class="tstory">' + s.story + '</div>' + B('34 ÷ 8 = 4 R 2'), opts: s.opts, right: s.right, n: s.opts[s.right], why: s.why }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Can he buy part of a ticket?', true];
    PV.ask(sc, { kind: 'who', say: 'Shimon has $20. A ticket costs $6. How many?', show: B('20 ÷ 6 = 3 R 2'),
      opts: [{ name: 'Dovid', say: '4 tickets: round up', pic: PIC.dovid }, { name: 'Chaim', say: '2 tickets: $2 is left', pic: PIC.chaim }, { name: 'Eli', say: '3 tickets: $2 is not enough', pic: PIC.eli }], right: 2,
      why: '3 tickets cost $18. The $2 left cannot buy a ticket: <b>3 tickets</b>.', pay: 'Only full tickets!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The question asks who is left.', true];
    var s = mk('left', 45, 7, 1); PV.ask(sc, { kind: 'pad', n: s.ans, say: s.ask, show: '<div class="tstory">' + s.story + '</div>', why: s.why }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Divide, then: does everyone need a seat?', true];
    var s = mk('up', 50, 8, 1); PV.ask(sc, { kind: 'pad', n: s.ans, say: s.ask, show: '<div class="tstory">' + s.story + '</div>', why: s.why }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five trip jobs: each is divided (qr), then answered (pick) */
  var ORD = [mk('up', 52, 8, 0), mk('down', 75, 6, 0), mk('left', 43, 9, 0), mk('up', 61, 7, 1), mk('down', 58, 9, 1)], oi = 0, ost = 0;
  S.push({ id: 'big', sec: 'build', label: 'Trip jobs', run: function bigRun(sc) {
    var s = ORD[oi], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five jobs for the trip. Divide, then answer.'); window.__big = { ask: true }; STAGE.item();
    if (!ost) { PV.ask(sc, { kind: 'qr', a: s.a, b: s.b, q: s.q, r: s.r, n: s.q + ' R ' + s.r, say: 'Job ' + (oi + 1) + ': divide ' + s.a + ' ÷ ' + s.b + '.', show: '<div class="tstory">' + s.story + ' ' + s.ask + '</div>', short: s.a + ' ÷ ' + s.b,
      why: s.b + ' × ' + s.q + ' = ' + s.q * s.b + '. ' + s.r + ' left: <b>' + s.q + ' R ' + s.r + '</b>.' }, 'learn', function (ok) { if (ok) ost = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pick', say: s.ask, show: '<div class="tstory">' + s.story + '</div>' + B(s.a + ' ÷ ' + s.b + ' = ' + s.q + ' R ' + s.r), opts: s.opts, right: s.right, n: s.opts[s.right], short: s.story, why: s.why, pay: s.opts[s.right] + '!' }, 'learn',
      function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Job ' + (oi + 1), slip: s.a + ' ÷ ' + s.b + ' = ' + s.q + ' R ' + s.r + ': ' + s.opts[s.right] }); oi++; ost = 0; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: '<div class="tstory">33 boys, 4 in a car. How many cars?</div>' + G4.oopsShow(PIC.dovid, 'Dovid', '33 ÷ 4 = 8 R 1. So 8 cars.'),
      opts: ['One boy has no car.', 'He should add 33 + 4.', 'Nothing. It is right.'], right: 0, n: 'one boy left out',
      why: '8 cars hold 32 boys. The 1 left needs a car too: 9 cars.', pay: 'Nobody stays home!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 9, say: 'Fix it. How many cars?', show: '<div class="tstory">33 boys, 4 in a car.</div>', why: '33 ÷ 4 = 8 R 1. One more car: <b>9</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'ldiv', a: 714, b: 7, n: 102, r: 0, say: 'Divide 714 ÷ 7. Start on the left.', short: '714 ÷ 7', why: '7 ÷ 7 = 1. 1 ÷ 7: 0. 14 ÷ 7 = 2. <b>102</b>.' },
      { kind: 'mul2', a: 42, b: 15, n: 630, say: 'Multiply 42 × 15.', short: '42 × 15', why: 'Row 1: 42 × 5 = 210. Row 2: 42 × 10 = 420. Add: <b>630</b>.' },
      { kind: 'barq', rows: [['Eli', ['n'], ''], ['Avi', ['n', 'n', 'n'], 27]], op: '÷', a: 27, b: 3, n: 9, say: 'Avi has 27. That is 3 times Eli. Find n.', short: '27 is 3 times n', why: '27 ÷ 3 = <b>9</b>.' },
      { kind: 'pad', n: 600, say: 'What is 4,200 ÷ 7?', show: B('4,200 ÷ 7 = ?'), why: '42 hundreds ÷ 7 = 6 hundreds: <b>600</b>.' },
      I.solve()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Divide, then ask: <em>what does the story need?</em>', pic: PIC.scene, alt: PIC.alt, title: 'Your trip jobs', home: 'Your family needs to carry 17 bags, 3 in each trip. How many trips?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-word5', skill: 'I can tell what the remainder means in a story.', builds: 'Dividing with a remainder, and long division', grower: { label: 'Trip jobs done', slots: 40 }, screens: S }); });
})();
