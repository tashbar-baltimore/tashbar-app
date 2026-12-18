/* v2/app/g0-math/take.js: Level K Math, Lesson 6: take away within 10 (MATH.OPS.L01.02 "Put together, take away"; after her 10-20 book order, the Level K skill map in order).
   I can take away and find how many are left. Builds on Level K, Lesson 5 (put together).
   Story: the snowman's plum nose; Hop eats plums. Take away = cross some out, count the ones left. − means take away.
   Kinds: tenf '-' (he taps the ones to take away, then writes how many left), pad (8 − 3), pick, who. The mistake taught head-on: the answer is how many are LEFT, not how many were taken.
   Big moment: Hop eats plums five times. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, F = G1M.frames;
  var PIC = { scene: '/pics/g1-snow-p7.webp', alt: 'Shmuli and Eli in coats stare in shock at the snowman, whose nose is gone; paw prints are all around',
    cover: '/pics/g1-snow-p5.webp', coverAlt: 'Shmuli on tiptoe presses a round purple plum onto the snowman\'s face as a nose while Eli laughs',
    end: '/pics/g1-snow-p8.webp', endAlt: 'Hop the bunny perches on the snowman\'s face like a nose while Shmuli and Eli laugh and point',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var why = function (a, b) { return a + ' take away ' + b + ' leaves <b>' + (a - b) + '</b>.'; };
  var take = function (a, b, say) { if (!a) { a = R(4, 10); b = R(1, a - 1); } return G1M.take(a, b, say || 'Take away ' + b + '. How many are left?', why(a, b)); };
  var minus = function (a, b) { if (!a) { a = R(3, 10); b = R(1, a - 1); } return { kind: 'pad', n: a - b, max: 2, say: 'How many are left?', show: F(a, 0, { x: b }) + BG(a + ' − ' + b), short: a + ' − ' + b, why: why(a, b) }; };
  /* which number sentence? the right one, the + one, and the one with the taken part as the answer */
  var sent = function (a, b) { if (!a) { a = R(5, 9); b = R(2, a - 2); } var opts = [a + ' − ' + b + ' = ' + (a - b), a + ' + ' + b + ' = ' + (a + b), a + ' − ' + b + ' = ' + b];   /* the slip: what was taken as the answer */
    if (a - b === b) opts[2] = a + ' − ' + b + ' = ' + (a - b + 1);
    return G4.shuf({ kind: 'pick', say: 'Which one matches the plums?', show: F(a, 0, { x: b }), opts: opts, right: 0, n: opts[0], short: 'sentence ' + a + ' ' + b, why: a + ' plums, ' + b + ' taken away: <b>' + opts[0] + '</b>.' }); };
  var I = { t: function () { return take(); }, m: function () { return minus(); }, s: function () { return sent(); } };
  var LEVELS = [
    { name: 'Level 1: take them away', n: 3, gen: function (k) { return [I.t, I.t, I.m][k](); } },
    { name: 'Level 2: the − sign', n: 3, gen: function (k) { return [I.m, I.s, I.t][k](); } },
    { name: 'Level 3: use the − sign', n: 3, gen: function (k) { return [I.s, I.m, I.m][k](); } }
  ];
  var checkSet = function () { return [I.s(), I.t(), I.m(), I.t(), I.s(), I.m()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The snowman\'s nose', run: function (sc) {
    PV.show(sc, STAGE.say('Where did the <em>plum</em> go?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Look! Paw prints!</p><p>Hop ate the plum.</p><p>Hop takes plums away.</p></div></div>' + '<div class="hpoint"><span>The point</span>' + F(5, 0, { x: 2 }) + BG('5 take away 2 is 3') + '</div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The snowman\'s nose', run: function (sc) {
    var it = take(6, 1, 'Hop ate 1. Tap it. How many left?'); it.pay = '5 left! 6 take away 1.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.add(4, 3, 'Warm-up! Put 3 more. How many?', '4 and 3 make <b>7</b>.'), 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Warm-up! What comes right before 9?', show: BG('?, 9'), short: 'before 9', why: 'Before 9 comes <b>8</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: take away', run: function (sc) {
    G4.worked(sc, 'Hop takes <em>away</em> 3 plums.', [F(7) + BG('7'), F(7, 0, { x: 3 }) + BG('7 take away 3'), F(7, 0, { x: 3 }) + BG('4 left')],
      ['Shmuli has 7 plums.', 'Hop eats 3. Cross them out.', 'Count the ones left: 4.'], 'Take away: cross out. Count what is left.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the − sign', run: function (sc) {
    G4.worked(sc, 'We write <em>−</em> for take away.', [F(9, 0, { x: 4 }) + BG('9 take away 4'), BG('9 − 4'), BG('9 − 4 = 5')],
      ['9 take away 4.', '− means take away.', '5 are left: 9 − 4 = 5.'], '− means take away.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: how many left?', run: function (sc) {
    G4.worked(sc, 'The answer is how many are <em>left</em>.', [F(8, 0, { x: 3 }), BG('<s style="color:#e0452b">3</s>'), BG('8 − 3 = 5')],
      ['8 plums. Hop ate 3.', 'Not 3! 3 is what he ate.', 'Count the ones left: 5.'], 'Count the ones that are still there.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap 2 to take them away.', false];
    var it = take(5, 2); it.pay = '3 left!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Take away makes it less.', true];
    PV.ask(sc, { kind: 'who', say: '7 − 2. How many left? Who\'s right?', show: F(7, 0, { x: 2 }),
      opts: [{ name: 'Avi', say: '4 are left.', pic: PIC.avi }, { name: 'Dovid', say: '5 are left.', pic: PIC.dovid }, { name: 'Eli', say: '9 are left.', pic: PIC.eli }], right: 1,
      why: 'Take away makes it less: 7 − 2 = <b>5</b>. 9 is 7 and 2 more. Avi took away one too many.', pay: 'Dovid took them away!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the ones not crossed out.', true]; PV.ask(sc, minus(10, 4), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look for the − sign.', true]; PV.ask(sc, sent(8, 3), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* Hop eats plums five times */
  var ORD = [[9, 2], [7, 4], [10, 5], [6, 3], [8, 7]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Hop eats plums', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five times Hop eats plums.'); window.__big = { ask: true }; STAGE.item();
    var it = take(o[0], o[1], 'Hop eats ' + o[1] + '. How many left?'); it.pay = o[0] + ' − ' + o[1] + ' = ' + (o[0] - o[1]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Time ' + (oi + 1), slip: o[0] + ' − ' + o[1] + ' = ' + (o[0] - o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli wrote this. What went wrong?', show: F(9, 0, { x: 2 }) + G4.oopsShow(PIC.eli, 'Eli', '9 − 2 = 2'),
      opts: ['He wrote how many Hop ate.', 'Nothing. It is right.', 'He added.'], right: 0, n: 'wrote taken',
      why: '2 is what Hop ate. 7 are left: 9 − 2 = <b>7</b>.', pay: 'Count what is left!' }, 'learn', function () {
      PV.ask(sc, minus(9, 2), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(11, 19), a = R(2, 5), b = R(1, 4), m = R(11, 18);
    G4.mixed(sc, [
      (function () { var it = G1M.count(n, 'How many?', '10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'); it.cells = 20; return it; })(),
      G1M.add(a, b, 'Put ' + b + ' more. How many in all?'),
      { kind: 'pad', n: m + 1, max: 2, say: 'What number is missing?', show: BG(m + ', ?, ' + (m + 2)), short: 'gap ' + m, why: m + ', <b>' + (m + 1) + '</b>, ' + (m + 2) + '.' },
      I.t()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>take away</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The snowman\'s nose', home: 'Hold up 6 fingers. Put 2 down. How many?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-take', skill: 'I can take away.', builds: 'Level K, Lesson 5: put together', grower: { label: 'Plums', slots: 40 }, hear: true, screens: S }); });
})();
