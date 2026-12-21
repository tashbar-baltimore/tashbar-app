/* v2/app/g7-math/eq8.js: Level 7 Math, two-step equations; write equations (MATH.ALG.L08.04 on the map; 7.EE.B.4a, Pre-Algebra ch. 4).
   I can solve a two-step equation. Builds on g6-math eq7 (one-step equations: undo with the opposite).
   Story: the class trip to the Yam HaMelach: entry, water, sandwiches and the bus, each a two-step equation.
   Model: two steps were done to n; undo them in reverse order, the last step first, doing the same to both sides.
   Kinds: pick (which move undoes the last step; which equation tells the story; which n makes it true), pick then pad (it.then), pad with the minus key, who.
   Mistake met head-on: 2n − 6 = 10, so 2n = 4 (took 6 away instead of adding it back). Big moment: five trip costs: pick the equation, then solve it.
   Two-right test (PROMPT-V6 section 4): the ask is "which move undoes the LAST step?", not "which move first?" (÷ 3 first is also a legal move:
   it makes fractions, but it is not wrong); each equation form makes a different move right, so every kind of choice is right somewhere. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/dead-sea-salt-shore.webp', alt: 'The Yam HaMelach: still turquoise water with white salt on the rocks, and desert cliffs behind',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var p = function (v) { return v < 0 ? '(' + sg(v) + ')' : String(v); };
  /* the five shapes. last = the step done to n last; m1 = the move that undoes it; mid = the equation after m1; m2 = the second move;
     other = the move that undoes the FIRST step (a wrong first choice); flip = m1 with the wrong sign; slip = n after m1 done the wrong way */
  var EQ = {
    A: function (a, n, b) { var c = a * n + b; return { n: n, eq: a + 'n + ' + b + ' = ' + sg(c), m1: '− ' + b, mid: a + 'n = ' + sg(c - b), m2: '÷ ' + a, other: '÷ ' + a, flip: '+ ' + b, slip: (c + b) / a,
      put: function (g) { return a + ' × ' + p(g) + ' + ' + b + ' = ' + sg(a * g + b); } }; },
    B: function (a, n, b) { var c = a * n - b; return { n: n, eq: a + 'n − ' + b + ' = ' + sg(c), m1: '+ ' + b, mid: a + 'n = ' + sg(c + b), m2: '÷ ' + a, other: '÷ ' + a, flip: '− ' + b, slip: (c - b) / a,
      put: function (g) { return a + ' × ' + p(g) + ' − ' + b + ' = ' + sg(a * g - b); } }; },
    C: function (a, n, b) { var q = n / a, c = q + b; return { n: n, eq: 'n ÷ ' + a + ' + ' + b + ' = ' + sg(c), m1: '− ' + b, mid: 'n ÷ ' + a + ' = ' + sg(q), m2: '× ' + a, other: '× ' + a, flip: '+ ' + b, slip: (c + b) * a,
      put: function (g) { return p(g) + ' ÷ ' + a + ' + ' + b + ' = ' + sg(g / a + b); } }; },
    D: function (a, n, b) { var c = a * (n + b); return { n: n, eq: a + '(n + ' + b + ') = ' + sg(c), m1: '÷ ' + a, mid: 'n + ' + b + ' = ' + sg(c / a), m2: '− ' + b, other: '− ' + b, flip: '× ' + a, slip: c * a - b,
      put: function (g) { return a + ' × (' + sg(g) + ' + ' + b + ') = ' + sg(a * (g + b)); } }; },
    E: function (a, n, b) { var c = (n - b) / a; return { n: n, eq: '(n − ' + b + ') ÷ ' + a + ' = ' + sg(c), m1: '× ' + a, mid: 'n − ' + b + ' = ' + sg(c * a), m2: '+ ' + b, other: '+ ' + b, flip: '÷ ' + a, slip: c / a + b,
      put: function (g) { return '(' + sg(g) + ' − ' + b + ') ÷ ' + a + ' = ' + sg((g - b) / a); } }; }
  };
  /* draw a shape with whole numbers; neg: n below zero */
  var draw = function (k, neg) { var a = R(2, 9), b = R(1, 15), q, n;
    if (neg) { if (k === 'C') return EQ.C(a, -a * R(1, 6), b);
      if (k === 'E') { for (;;) { a = R(2, 6); b = R(1, 9); n = a * -R(1, 5) + b; if (n < 0) return EQ.E(a, n, b); } }
      return EQ[k](a, -R(1, 9), b); }
    if (k === 'A') return EQ.A(a, R(2, 12), b);
    if (k === 'B') { n = R(2, 12); while (a * n - b < 1) b = R(1, a * n - 1); return EQ.B(a, n, b); }
    if (k === 'C') { a = R(2, 6); q = R(2, 9); return EQ.C(a, a * q, b); }
    if (k === 'D') { a = R(2, 6); b = R(1, 9); return EQ.D(a, R(1, 9), b); }
    a = R(2, 6); b = R(1, 12); q = R(1, 9); return EQ.E(a, a * q + b, b); };
  var pickOf = function (ks) { return ks[R(0, ks.length - 1)]; };
  var whyLast = function (s) { return 'Undo the last step first: <b>' + s.m1 + '</b> on both sides. Then ' + s.m2 + '.'; };
  var solvePad = function (s, say) { return { kind: 'pad', n: s.n, max: 3, neg: true, say: say || 'Solve. What is n?', show: B(s.eq), short: s.eq,
    why: s.m1 + ' on both sides: ' + s.mid + '. ' + s.m2 + ': n = <b>' + sg(s.n) + '</b>.' }; };
  var I = {
    /* which move undoes the last step? then finish on the keypad */
    last: function (ks) { var s = draw(pickOf(ks || ['A', 'B', 'C', 'D', 'E']));
      var it = G4.shuf({ kind: 'pick', say: 'Which move undoes the last step?', show: B(s.eq), opts: [s.m1 + ' on both sides', s.other + ' on both sides', s.flip + ' on both sides'], right: 0, n: s.m1, short: 'last step ' + s.eq, why: whyLast(s) });
      it.then = solvePad(s, 'Now finish. What is n?'); return it; },
    solve: function (ks) { return solvePad(draw(pickOf(ks || ['A', 'B', 'C', 'D', 'E']))); },
    neg: function () { return solvePad(draw(pickOf(['A', 'B', 'C', 'D', 'E']), true), 'Solve. n can be below zero.'); },
    /* which n makes it true? the right one, the wrong-way one and one near it */
    chk: function () { for (;;) { var s = draw(pickOf(['A', 'B', 'C', 'D', 'E'])), c = [s.n, s.slip, s.n + (s.slip < s.n || R(0, 1) ? -1 : 1) * R(1, 3)];   /* MISTAKES 3e: when the slip is smaller, the near one is too, so n is sometimes the biggest */
      if (new Set(c).size < 3 || c.some(function (v) { return v < 0 || v % 1 || v > 999; })) continue;
      return G4.shuf({ kind: 'pick', say: 'Which n makes it true? Put each back.', show: B(s.eq), opts: c.map(function (v) { return 'n = ' + v; }), right: 0, n: 'n = ' + s.n, short: 'check ' + s.eq,
        why: 'Put ' + s.n + ' in: ' + s.put(s.n) + '. <b>True</b>. The others do not make it true.' }); } },
    /* which equation tells the story? four stories, each a different shape; the wrong ones are the shapes of the other stories */
    story: function () { var t = R(0, 3), a, b, n, c, txt, opts;
      for (;;) { a = R(2, 6); b = R(2, 9); if (a !== b) break; }
      if (t === 0) { n = R(2, 8); c = a * n + b; txt = 'The park costs $' + b + ' to get in. Each bottle of water costs $' + a + '. Yehuda pays $' + c + '. n is the number of bottles.';
        opts = [a + 'n + ' + b + ' = ' + c, b + 'n + ' + a + ' = ' + c, a + '(n + ' + b + ') = ' + c]; }
      else if (t === 1) { n = R(3, 9); c = a * (n + b); txt = a + ' boys each buy a sandwich and a $' + b + ' drink. They pay $' + c + ' in all. A sandwich costs n.';
        opts = [a + '(n + ' + b + ') = ' + c, a + 'n + ' + b + ' = ' + c, b + '(n + ' + a + ') = ' + c]; }
      else if (t === 2) { n = R(b + 1, 12); c = a * n - b; txt = 'Binyamin buys ' + a + ' packs of rolls at n dollars each. A coupon takes $' + b + ' off the whole bill. He pays $' + c + '.';
        opts = [a + 'n − ' + b + ' = ' + c, a + 'n + ' + b + ' = ' + c, a + '(n − ' + b + ') = ' + c]; }
      else { n = a * R(10, 25); c = n / a + b; txt = 'The bus costs n dollars. ' + a + ' boys share it equally. Each one also pays $' + b + ' for lunch. Each boy pays $' + c + '.';
        opts = ['n ÷ ' + a + ' + ' + b + ' = ' + c, a + 'n + ' + b + ' = ' + c, 'n ÷ ' + b + ' + ' + a + ' = ' + c]; }
      return G4.shuf({ kind: 'pick', say: 'Which equation tells the story?', show: '<div class="tstory">' + txt + '</div>', opts: opts, right: 0, n: opts[0], short: 'story ' + opts[0],
        why: ['Water: ' + a + ' for each bottle, n bottles: ' + a + 'n. Plus $' + b + ' once', 'Each boy pays n + ' + b + '. ' + a + ' boys: ' + a + '(n + ' + b + ')', a + ' packs: ' + a + 'n. Then $' + b + ' off once', 'Each boy\'s share of the bus: n ÷ ' + a + '. Plus $' + b][t] + ': <b>' + opts[0] + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: undo the last step first', n: 6, gen: function (k) { return [function () { return I.last(['A', 'B', 'C']); }, function () { return I.solve(['A', 'B', 'C']); }, function () { return I.last(['A', 'B', 'C']); }, function () { return I.solve(['A', 'B']); }, I.chk, function () { return I.solve(['A', 'B', 'C']); }][k](); } },
    { name: 'Level 2: brackets and stories', n: 6, gen: function (k) { return [function () { return I.last(['D', 'E']); }, function () { return I.solve(['D', 'E']); }, I.story, function () { return I.last(['A', 'B', 'C', 'D', 'E']); }, I.chk, I.story][k](); } },
    { name: 'Level 3: below zero too', n: 6, gen: function (k) { return [I.neg, I.story, I.neg, I.chk, I.solve, I.neg][k](); } }
  ];
  var checkSet = function () { return [I.last(), I.solve(), I.story(), I.chk(), I.neg(), I.solve(['D', 'E'])]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The big trip', run: function (sc) {
    PV.show(sc, STAGE.say('Our trip to the <em>Yam HaMelach</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The park costs $5 to get in.</p><p>Each bottle of water costs $3.</p><p>Yehuda pays $26 in all.</p><p>How many bottles did he buy?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The big trip', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How many bottles of water?', show: B('3n + 5 = 26'), opts: ['21', '7', '31'], right: 1, n: '7',
      why: 'Take away the $5 to get in: 26 − 5 = 21. Each bottle is $3: 21 ÷ 3 = <b>7</b>.', pay: '7 bottles!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 23, max: 2, say: 'Warm-up! What number is n?', show: B('n − 9 = 14'), short: 'n − 9 = 14', why: 'Undo − 9 with + 9: 14 + 9 = <b>23</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 22, max: 2, say: 'Warm-up! Put 6 in for n.', show: B('3n + 4, n = 6'), short: '3n + 4', why: '3 × 6 = 18. 18 + 4 = <b>22</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the last step first', run: function (sc) {
    G4.worked(sc, 'Two steps were done to <em>n</em>.', steps(['3n + 5 = 26', 'n × 3, then + 5', '3n + 5 − 5 = 26 − 5', '3n = 21', 'n = 7']),
      ['3n + 5 equals 26.', 'First n was times 3. Last, 5 was added.', 'Undo the last step first: take 5 from both sides.', 'Now it is one step: 3n = 21.', 'Divide both sides by 3. n is 7.'], 'Undo the last step first. Then undo the first step.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the opposite move', run: function (sc) {
    G4.worked(sc, 'Undo each step with its <em>opposite</em>.', steps(['2n − 6 = 10', '2n = 16', 'n = 8', 'n ÷ 4 + 2 = 7', 'n ÷ 4 = 5', 'n = 20']),
      ['2n − 6 equals 10.', 'Undo − 6 with + 6: 2n = 16.', 'Undo × 2 with ÷ 2: n = 8.', 'n ÷ 4 + 2 equals 7.', 'Undo + 2 with − 2: n ÷ 4 = 5.', 'Undo ÷ 4 with × 4: n = 20.'], 'The opposite of + is −. The opposite of × is ÷.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: brackets', run: function (sc) {
    G4.worked(sc, 'Brackets <em>change</em> the order.', steps(['3(n + 5) = 36', 'n + 5, then × 3', 'n + 5 = 12', 'n = 7']),
      ['3 times (n + 5) equals 36.', 'First 5 was added. Last, it was times 3.', 'Undo × 3 first: 36 ÷ 3 = 12.', 'Then undo + 5: 12 − 5. n is 7.'], 'In brackets, the step outside was done last. Undo it first.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: write it', run: function (sc) {
    G4.worked(sc, 'Turn the story into an <em>equation</em>.', ['n = the bottles', '3n = the water', '3n + 5 = 26', 'n = 7'].map(function (t) { return '<div class="tstory">The park costs $5. Each bottle costs $3. Yehuda pays $26.</div>' + B(t); }),
      ['Let n be the number of bottles.', 'n bottles at $3 each cost 3n.', 'Add the $5 once: 3n + 5 = 26.', 'Solve it: 7 bottles. Check: 21 + 5 = 26.'], 'Name n. Write what is paid. Make it equal the total.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['What was done to n last?', false];
    var s = EQ.A(4, 6, 3), it = G4.shuf({ kind: 'pick', say: 'Which move undoes the last step?', show: B(s.eq), opts: ['− 3 on both sides', '÷ 4 on both sides', '+ 3 on both sides'], right: 0, n: '− 3', short: 'last step ' + s.eq, why: whyLast(s) });
    it.then = solvePad(s, 'Now finish. What is n?'); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Undo + 6 first. Then ÷ 4.', true];
    PV.ask(sc, { kind: 'who', say: 'Solve 4n + 6 = 30. Who\'s right?', show: B('4n + 6 = 30'),
      opts: [{ name: 'Avrumi', say: 'n = 9. I added the 6.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'n = 6. Undo + 6, then ÷ 4.', pic: PIC.binyamin }, { name: 'Yehuda', say: 'n = 1.5. 30 ÷ 4, then − 6.', pic: PIC.yehuda }], right: 1,
      why: '30 − 6 = 24. 24 ÷ 4 = <b>6</b>. Check: 4 × 6 + 6 = 30. Avrumi added the 6. Yehuda divided only the 30.', pay: 'Binyamin undid + 6 first!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Who pays what? Say it in words first.', true]; PV.ask(sc, I.story(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Swap n for each number. Work it out. Does it match?', true]; PV.ask(sc, I.chk(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five trip costs: pick the equation, then solve it */
  var TRIP = [
    ['The park costs $5 to get in. Each bottle of water costs $3. Yehuda pays $26.', EQ.A(3, 7, 5), ['5n + 3 = 26', '3(n + 5) = 26']],
    ['4 boys each buy a sandwich and a $2 drink. They pay $32 in all. A sandwich costs n.', EQ.D(4, 6, 2), ['4n + 2 = 32', '2(n + 4) = 32']],
    ['Binyamin buys 3 packs of rolls at n dollars each. A coupon takes $4 off the whole bill. He pays $20.', EQ.B(3, 8, 4), ['3n + 4 = 20', '3(n − 4) = 20']],
    ['The bus costs n dollars. 5 boys share it equally. Each one also pays $6 for lunch. Each boy pays $30.', EQ.C(5, 120, 6), ['5n + 6 = 30', 'n ÷ 6 + 5 = 30']],
    ['A locker costs $9. Each towel costs $2. Dovid pays $17.', EQ.A(2, 4, 9), ['9n + 2 = 17', '2(n + 9) = 17']]
  ], ti = 0, tst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Trip costs', run: function bigRun(sc) {
    var o = TRIP[ti], s = o[1], story = '<div class="tstory">' + o[0] + '</div>', hd = G4.bigHead(PIC.scene, PIC.alt, 'Five trip costs. Find each n.'); window.__big = { ask: true }; STAGE.item();
    if (!tst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Cost ' + (ti + 1) + ': which equation tells it?', show: story, opts: [s.eq].concat(o[2]), right: 0, n: s.eq, short: 'cost ' + (ti + 1), why: 'It tells the story: <b>' + s.eq + '</b>.' }),
      'learn', function (ok) { if (ok) tst = 1; bigRun(sc); }, hd); return; }
    var it = solvePad(s, 'Cost ' + (ti + 1) + ': solve it. What is n?'); it.show = story + B(s.eq); it.pay = 'n = ' + s.n + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Cost ' + (ti + 1), slip: s.eq + ', n = ' + s.n }); ti++; tst = 0; if (ti < TRIP.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '2n − 6 = 10, so 2n = 4 ?'),
      opts: ['He took 6 away. Undo − 6 with + 6.', 'He should multiply by 2 first.', 'He should take 10 away from both sides.'], right: 0, n: 'wrong move',
      why: 'Put 2 back: 2 × 2 − 6 is −2, not 10. Undo − 6 with + 6: 2n = 16.', pay: 'Undo with the opposite!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Fix it. What is n?', show: B('2n − 6 = 10'), short: 'fix', why: '10 + 6 = 16. 16 ÷ 2 = <b>8</b>. Check: 16 − 6 = 10.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 5, max: 2, neg: true, say: 'Add. Use − for below zero.', show: B(sg(-7) + ' + 12 = ' + Q), short: sg(-7) + ' + 12', why: '12 − 7 = <b>5</b>. Above zero.' },
      { kind: 'pad', n: 6, max: 2, say: 'Multiply.', show: B('8 × 3/4 = ' + Q), short: '8 × 3/4', why: '8 × 3 = 24. 24 ÷ 4 = <b>6</b>.' },
      { kind: 'pad', n: 16, max: 2, say: 'What is the power?', show: B('2<sup>4</sup> = ' + Q), short: '2 to the 4th', why: '2 × 2 × 2 × 2 = <b>16</b>.' },
      { kind: 'pad', n: 9, max: 2, say: 'Solve. What is n?', show: B('6n = 54'), short: '6n = 54', why: 'Undo × 6 with ÷ 6: 54 ÷ 6 = <b>9</b>.' },
      I.solve()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Undo the <em>last step first</em>. Then put it back.', pic: PIC.scene, alt: PIC.alt, title: 'Your trip costs', home: 'Make a two-step price puzzle for your family. Write its equation.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g7-eq8', skill: 'I can solve a two-step equation.', builds: 'One-step equations: undo with the opposite', grower: { label: 'Trip costs', slots: 40 }, screens: S }); });
})();
