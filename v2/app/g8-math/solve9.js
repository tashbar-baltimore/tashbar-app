/* v2/app/g8-math/solve9.js: Level 8 Math, multi-step equations (MATH.ALG.L09.03 on the map; 8.EE.C.7, Pre-Algebra ch. 3).
   I can solve multi-step equations, and spot no answer or every answer. Builds on g7-math ineq8 (n on both sides).
   Story: Friday in the bakery: boxes of challah, each box holds the same number.
   Model (traditional, RULES 18): tidy each side first (share a number into brackets, put like terms together), then
   take the smaller x part from both sides, then undo + and ×. If the x parts are gone and the numbers differ (6 = 5),
   there is no answer; if they match (6 = 6), every number works.
   Kinds: pad (with the minus key), pick by value (the same as the brackets; how many answers), pick then pad (big moment), who.
   Mistake met head-on: sharing into the first part only (2(x + 5) written 2x + 5). Big moment: five bakery orders.
   Two-right test (PROMPT-V6 section 4): the bracket pick offers ax + ab, ax + b and x + ab with a at least 2, so exactly one
   is the same; the how-many pick has one answer, no answer, every number, and the equation fits exactly one (x parts
   differ: one; same x parts and numbers differ: none; both the same: every). Every key is checked from the screen by
   docs/v2-all/program/l8-checks/chkl8b.js. Who's right? turn: Yehuda (fn9 Dovid, slope9 Avrumi, line9 Binyamin). */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/w48-bakery-friday-wide.webp', alt: 'Friday in a kosher bakery: a boy braids a challah while his friends watch',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  /* a long line gets a smaller size so it fits the card at 390 (MISTAKES 108) */
  var Bs = function (t) { return B('<span style="font-size:' + (t.replace(/<[^>]*>/g, '').length > 20 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var Bl = function (t) { return t.length > 14 ? B('<span style="font-size:.5em;white-space:nowrap">' + t + '</span>') : Bs(t); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var sg = function (v) { return v < 0 ? '−' + (-v) : String(v); };
  /* ax + b the way a book writes it: x + 4, 3x − 2, 5x */
  var X = function (a) { return a === 1 ? 'x' : a === -1 ? '−x' : sg(a) + 'x'; };
  var LIN = function (a, b) { return X(a) + (b > 0 ? ' + ' + b : b < 0 ? ' − ' + (-b) : ''); };
  var BR = function (a, b) { return a + '(x ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + ')'; };
  var I = {
    /* like terms on one side */
    like: function () { var a = R(2, 5), c = R(1, 4), b = R(1, 9), x = R(2, 9), d = (a + c) * x + b;
      return { kind: 'pad', n: x, max: 2, neg: true, say: 'Solve. What is x?', show: Bs(X(a) + ' + ' + b + ' + ' + X(c) + ' = ' + d), short: 'like ' + a + ',' + c + ',' + b + '=' + d,
        why: X(a) + ' + ' + X(c) + ' = ' + X(a + c) + '. ' + X(a + c) + ' = ' + d + ' − ' + b + ' = ' + (d - b) + '. x = <b>' + x + '</b>.' }; },
    /* share into brackets */
    brk: function () { var a = R(2, 6), b = R(1, 8) * PV.pick([1, -1]), x = b < 0 ? R(-b + 1, -b + 9) : R(1, 9), c = a * (x + b);
      return { kind: 'pad', n: x, max: 2, neg: true, say: 'Solve. What is x?', show: Bs(BR(a, b) + ' = ' + c), short: BR(a, b) + '=' + c,
        why: 'Share: ' + LIN(a, a * b) + ' = ' + c + '. ' + X(a) + ' = ' + (c - a * b) + '. x = <b>' + x + '</b>.' }; },
    /* x on both sides (neg: the answer is below zero) */
    both: function (neg) { var a = R(3, 7), c = R(1, a - 1), b = R(1, 9), x = neg ? R(-5, -1) : R(2, 9), d = (a - c) * x + b;
      return { kind: 'pad', n: x, max: 2, neg: true, say: 'Solve. What is x?', show: Bs(LIN(a, b) + ' = ' + LIN(c, d)), short: LIN(a, b) + '=' + LIN(c, d),
        why: 'Take ' + X(c) + ' from both: ' + LIN(a - c, b) + ' = ' + sg(d) + '. ' + X(a - c) + ' = ' + sg(d - b) + '. x = <b>' + sg(x) + '</b>.' }; },
    /* brackets and x on both sides */
    brk2: function () { var a = R(3, 6), b = R(1, 6), c = R(1, a - 1), x = R(2, 9), d = a * (x + b) - c * x;
      return { kind: 'pad', n: x, max: 2, neg: true, say: 'Solve. What is x?', show: Bs(BR(a, b) + ' = ' + LIN(c, d)), short: BR(a, b) + '=' + LIN(c, d),
        why: 'Share: ' + LIN(a, a * b) + '. Take ' + X(c) + ': ' + LIN(a - c, a * b) + ' = ' + d + '. ' + X(a - c) + ' = ' + (d - a * b) + '. x = <b>' + x + '</b>.' }; },
    /* which is the same as the brackets? */
    expand: function () { var a = R(2, 6), b = R(1, 9) * PV.pick([1, -1]);
      return G4.shuf({ kind: 'pick', say: 'Which is the same?', show: Bs(BR(a, b)), opts: [LIN(a, a * b), LIN(a, b), LIN(1, a * b)], right: 0, n: LIN(a, a * b), short: 'share ' + BR(a, b),
        why: a + ' times x, and ' + a + ' times ' + sg(b) + ': <b>' + LIN(a, a * b) + '</b>.' }); },
    /* one answer, no answer, or every number */
    count: function (t) { var a = R(2, 5), b = R(1, 6), k = t === undefined ? R(0, 2) : t, c = a, d = a * b, w;
      if (k === 0) { c = a + PV.pick([-1, 1]); d = R(1, 20); w = 'Share: ' + LIN(a, a * b) + ' = ' + LIN(c, d) + '. The x parts are not the same: <b>one answer</b>.'; }
      else if (k === 1) { d = a * b + PV.pick([-3, -2, -1, 1, 2, 3]); w = 'Share: ' + LIN(a, a * b) + ' = ' + LIN(a, d) + '. Take ' + X(a) + ': ' + a * b + ' = ' + sg(d) + '. Never! <b>No answer</b>.'; }
      else w = 'Share: ' + LIN(a, a * b) + '. Both sides are the same: <b>every number works</b>.';
      var o = ['One answer', 'No answer', 'Every number works'];
      return G4.shuf({ kind: 'pick', say: 'How many answers?', show: Bs(BR(a, b) + ' = ' + LIN(c, d)), opts: [o[k]].concat(o.filter(function (s, i) { return i !== k; })), right: 0, n: o[k],
        short: 'how many ' + BR(a, b) + '=' + LIN(c, d), why: w }); },
    /* the boxes of challah */
    story: function () { var m = R(3, 5), k = R(1, m - 1), x = R(3, 12), e = R(1, 9), f = (m - k) * x + e;
      return { kind: 'pad', n: x, max: 2, say: 'How many challos in a box?', show: tell('Shmuli has ' + m + ' boxes and ' + e + ' more challos. Eli has ' + k + (k === 1 ? ' box' : ' boxes') + ' and ' + f + ' more. They have the same. Each box holds the same.'),
        short: 'boxes ' + m + ',' + e + ',' + k + ',' + f, why: LIN(m, e) + ' = ' + LIN(k, f) + '. ' + X(m - k) + ' = ' + (f - e) + '. x = <b>' + x + '</b>.' }; }
  };
  /* kinds from a bag: every three draws hold one, none and every once, in a new order (MISTAKES 3d) */
  var bagK = [], kb = function () { if (!bagK.length) bagK = [0, 1, 2].sort(function () { return Math.random() - .5; }); return bagK.pop(); };
  var LEVELS = [
    { name: 'Level 1: tidy, then solve', n: 6, gen: function (k) { return [I.expand, I.like, I.brk, I.like, I.expand, I.brk][k](); } },
    { name: 'Level 2: x on both sides', n: 6, gen: function (k) { return [I.both, I.brk2, function () { return I.both(1); }, I.story, I.brk2, I.both][k](); } },
    { name: 'Level 3: one, none or every', n: 6, gen: function (k) { return [function () { return I.count(kb()); }, I.brk2, function () { return I.count(kb()); }, I.story, function () { return I.count(kb()); }, function () { return I.both(1); }][k](); } }
  ];
  var checkSet = function () { return [I.like(), I.brk(), I.both(), I.brk2(), I.count(), I.story()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The challah boxes', run: function (sc) {
    PV.show(sc, STAGE.say('Friday in the <em>bakery</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli packs 3 boxes of challah and 4 more.</p><p>Eli packs 1 box and 10 more.</p><p>They have the same number.</p><p>Each box holds the same. How many in a box?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The challah boxes', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How many challos in a box?', show: Bs('3x + 4 = x + 10'), opts: ['3', '7', '14'], right: 0, n: '3',
      why: 'Try 3: 3 × 3 + 4 = 13, and 3 + 10 = 13. The same: <b>3</b>.', pay: '3 in a box!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, neg: true, say: 'Warm-up! Solve. What is n?', show: Bs('4n + 1 = n + 13'), short: '4n + 1 = n + 13', why: 'Take n: 3n + 1 = 13. 3n = 12. n = <b>4</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 24, max: 2, say: 'Warm-up! Share it out.', show: Bs('3 × (5 + 3) = ' + Q), short: '3 × (5 + 3)', why: '3 × 5 = 15. 3 × 3 = 9. 15 + 9 = <b>24</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: like terms', run: function (sc) {
    G4.worked(sc, 'Put the <em>x parts</em> together first.', [Bs('4x + 3 + 2x = 27'), Bs('6x + 3 = 27'), Bs('6x = 24. x = 4')],
      ['There are two x parts on one side.', '4x and 2x make 6x.', 'Take 3, then divide by 6.'], 'Like terms go together first.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: brackets', run: function (sc) {
    G4.worked(sc, 'Brackets? <em>Share</em> the number in.', [Bs('3(x + 4) = 27'), Bs('3x + 12 = 27'), Bs('3x = 15. x = 5')],
      ['3 times the whole bracket.', '3 times x, and 3 times 4.', 'Take 12, then divide by 3.'], 'Share with every part in the brackets.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: x on both sides', run: function (sc) {
    G4.worked(sc, 'x on both sides? <em>Take the smaller</em>.', [Bs('5x + 2 = 2x + 14'), Bs('3x + 2 = 14'), Bs('3x = 12. x = 4')],
      ['Both sides have x.', 'Take 2x from both sides.', 'Take 2, then divide by 3.'], 'Take the smaller x part from both sides.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: no answer', run: function (sc) {
    G4.worked(sc, 'Sometimes there is <em>no answer</em>.', [Bs('2(x + 3) = 2x + 5'), Bs('2x + 6 = 2x + 5'), Bs('6 = 5? Never!')],
      ['Share the 2 first.', 'Take 2x from both sides.', '6 is never 5. No number works.'], 'The x parts go and the numbers differ: no answer.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: every number', run: function (sc) {
    G4.worked(sc, 'Sometimes <em>every number</em> works.', [Bs('2(x + 3) = 2x + 6'), Bs('2x + 6 = 2x + 6'), Bs('6 = 6. Always!')],
      ['Share the 2 first.', 'Both sides are the same.', 'Any x works. Try x = 10: 26 = 26.'], 'Both sides the same: every number works.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Share first. Then take and divide.', false]; PV.ask(sc, I.brk(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Share with every part.', true];
    PV.ask(sc, { kind: 'who', say: '3(x + 2) = 18. What is x?', show: Bs('3(x + 2) = 18'),
      opts: [{ name: 'Avrumi', say: 'It is 6. 18 ÷ 3 = 6.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'It is 12. 18 − 6 = 12.', pic: PIC.binyamin }, { name: 'Yehuda', say: 'It is 4. 3x + 6 = 18, so 3x = 12.', pic: PIC.yehuda }], right: 2,
      why: 'Share: 3x + 6 = 18. Take 6: 3x = 12. Divide by 3: <b>x = 4</b>.', pay: 'Yehuda is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Take the smaller x part from both.', true]; PV.ask(sc, I.both(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Share. Do the x parts go?', true]; PV.ask(sc, I.count(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five bakery orders: [name, story, right way, two slips, answer] */
  var BIG = [
    ['Friday challos', 'Same count: 3x + 4 = x + 10. x?', '(10 − 4) ÷ (3 − 1)', ['(10 + 4) ÷ (3 + 1)', '10 − 4 − 3 − 1'], 3],
    ['The rolls', 'Bags of rolls: 4(x + 2) = 36. x?', '(36 − 8) ÷ 4', ['(36 − 2) ÷ 4', '(36 + 8) ÷ 4'], 7],
    ['The cake boxes', 'Same count: 5x − 3 = 2x + 12. x?', '(12 + 3) ÷ (5 − 2)', ['(12 − 3) ÷ (5 − 2)', '(12 + 3) ÷ (5 + 2)'], 5],
    ['The trays', 'Same count: 6(x − 1) = 2x + 10. x?', '(10 + 6) ÷ (6 − 2)', ['(10 + 1) ÷ (6 − 2)', '(10 − 6) ÷ (6 − 2)'], 4],
    ['The big order', 'In all: 2(x + 5) + 3x = 40. x?', '(40 − 10) ÷ 5', ['(40 − 5) ÷ 5', '(40 − 10) ÷ 2'], 6]
  ], bi = 0, bst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Bakery orders', run: function bigRun(sc) {
    var o = BIG[bi], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five bakery orders.'); window.__big = { ask: true }; STAGE.item();
    var story = tell(o[0] + ': ' + o[1]);
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Step ' + (bi + 1) + ': which one finds it?', show: story, opts: [o[2]].concat(o[3]), right: 0, n: o[2], short: 'order ' + (bi + 1),
      why: 'The right way: <b>' + o[2] + '</b>.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: o[4], max: 2, say: 'Step ' + (bi + 1) + ': work it out.', show: story + Bl(o[2] + ' = ' + Q), short: o[2], pay: 'x = ' + o[4] + '!', why: o[2] + ' = <b>' + o[4] + '</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: 'x = ' + o[4] }); bi++; bst = 0; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: Bs('2(x + 5) = 20') + G4.oopsShow(PIC.binyamin, 'Binyamin', '2x + 5 = 20 ?'),
      opts: ['He shared with x only. 2 × 5 = 10 too.', 'He should add the 5: 2x = 25.', 'He should take 2 first: x + 5 = 18.'], right: 0, n: 'shared with x only',
      why: 'Share with every part: 2x + 10 = 20.', pay: 'Every part!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 5, max: 2, say: 'Fix it. What is x?', show: Bs('2x + 10 = 20'), short: 'fix', why: '2x = 10. x = <b>5</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 26, max: 2, say: 'Put in x = 7. What is y?', show: Bs('y = 4x − 2'), short: 'y = 4x − 2, x 7', why: '4 × 7 = 28. 28 − 2 = <b>26</b>.' },
      { kind: 'pad', n: -3, max: 2, neg: true, say: 'What is the slope?', show: Bs('(1, 9) and (3, 3)'), short: 'slope (1,9)(3,3)', why: '(3 − 9) ÷ (3 − 1) = −6 ÷ 2 = <b>−3</b>.' },
      { kind: 'pad', n: 40, max: 2, say: 'What percent is it?', show: Bs('12 out of 30'), short: '12 of 30', why: '12 ÷ 30 = 0.4 = <b>40</b>%.' },
      { kind: 'pad', n: 15, max: 2, say: 'What is term 6?', show: Bs('5, 7, 9, 11, ...') + tell('Term 1 is 5. Find term 6.'), short: 'term 6', why: '5 + 5 × 2 = <b>15</b>.' },
      I.brk2()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Tidy each side. Then get <em>x</em> alone.', pic: PIC.scene, alt: PIC.alt, title: 'Your bakery orders', home: 'Make up an equation with brackets. Solve it.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g8-solve9', skill: 'I can solve multi-step equations, and spot no answer or every answer.', builds: 'Level 7: n on both sides', grower: { label: 'Challos', slots: 40 }, screens: S }); });
})();
