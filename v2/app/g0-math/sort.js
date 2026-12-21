/* v2/app/g0-math/sort.js: Level K Math, rung K-M22 (docs/v2-all/K1-MOVE.md): sort things into groups and count each group
   (MATH.STAT.L01.01 "Sort and Count"; K.MD.3; game half K Shapes Clean-up boxes).
   I can sort things and count each group. Builds on: K-M3, count things to 10 (g0-math/count10).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (K Shapes: Clean-up boxes) does the practice.
   World (kworld.js): the picnic in the treehouse village. Mixed things on the grass; each blanket shows its kind. He taps one, then the
   blanket it goes on. When all are sorted he counts one group, or tells which group has more.
   Two ways: sort (one rule: what kind is it?); count each group and compare.
   The mistake taught head-on: one on the wrong blanket (Eli put a pear with the apples, in the check).
   Teach it again, another way (L.reteach): one at a time: pick it up, ask "Is it an apple or a pear?", then put it on that blanket.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/core-w13-groups-today.webp', endAlt: 'A boy sorts cards into two piles while a friend watches' };
  var PAIRS = [[[K.APPLE, 'apples'], [K.PEAR, 'pears']], [[K.DUCK, 'ducks'], [K.FISH, 'fish']], [[K.STAR, 'stars'], [K.CUPCAKE, 'cupcakes']], [[K.NUT, 'nuts'], [K.APPLE, 'apples']]];
  var mixOf = function (a, b) { var m = []; for (var i = 0; i < a; i++) m.push(0); for (var j = 0; j < b; j++) m.push(1);
    for (var k = m.length - 1; k > 0; k--) { var r = R(0, k), t = m[k]; m[k] = m[r]; m[r] = t; } return m; };
  var srt = function () { var a = R(2, 5), b = R(2, 5); while (a + b > 9) b--; return K.sort(PAIRS[R(0, 3)], mixOf(a, b), { ask: R(0, 1) }); };
  var cmp = function () { var pr = PAIRS[R(0, 3)], a = R(2, 8), b = a; while (b === a) b = R(2, 8);
    return K.more(a, b, { src: pr[0][0], src2: pr[1][0], shape: a > 6 ? 'frame' : 'row', say: 'Which group has more?', why: pr[0][1] + ': ' + a + '. ' + pr[1][1] + ': ' + b + '. <b>' + Math.max(a, b) + '</b> is more.' }); };
  var odd = function () { return K.odd(PAIRS[R(0, 3)], R(4, 6), R(3, 5)); };
  var oops = function () { return K.odd(PAIRS[0], 5, 4, { say: 'Eli sorted. He put a pear with the apples. Tap it.', why: 'Apples go with apples. The pear goes on the pear blanket. <b>Tap the pear</b>.' }); };
  var LEVELS = [
    { name: 'Sort them', n: 2, gen: srt },
    { name: 'Which is wrong?', n: 2, gen: odd },
    { name: 'Which has more?', n: 2, gen: cmp }
  ];
  var checkSet = function () { return [srt(), cmp(), oops(), srt(), odd(), cmp()]; };
  var S = [], box = { stars: 1 };
  var sorted = function (a, b, pr, tg) {
    var L = K.place('frame', a, K.LEFT).map(function (q, i) { return { x: q[0], y: q[1] + 4, src: pr[0][0], tag: tg ? i + 1 : 0 }; });
    var Rr = K.place('frame', b, K.RIGHT).map(function (q, i) { return { x: q[0], y: q[1] + 4, src: pr[1][0], tag: tg > 1 ? i + 1 : 0 }; });
    return { boxes: K.named(pr), pieces: L.concat(Rr) }; };
  var grass = function (mix, pr, a, b) { var o = sorted(a, b, pr); var left = mix.slice(a + b);
    o.pieces = o.pieces.concat(left.map(function (k, i) { return { x: 8 + i * 12, y: 45, src: pr[k][0] }; })); return o; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>sort</em> and count!')); K.draw(grass([0, 1, 1, 0, 1, 0, 0], PAIRS[0], 0, 0)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.count(R(5, 8), { src: K.NUT, say: 'Warm-up. Touch each nut. How many?' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me sort', run: function (sc) {
    var pr = PAIRS[0];
    K.watch(sc, 'Watch me <em>sort</em>: apples here, pears there.', [
      { o: grass([0, 1, 0, 1, 1, 0], pr, 0, 0), line: 'Apples and pears are mixed up.' },
      { o: (function () { var o = sorted(1, 0, pr); o.pieces = o.pieces.concat([1, 0, 1, 1, 0].map(function (k, i) { return { x: 20 + i * 12, y: 45, src: pr[k][0] }; })); return o; })(), line: 'An apple. It goes with the apples.' },
      { o: (function () { var o = sorted(1, 1, pr); o.pieces = o.pieces.concat([0, 1, 1, 0].map(function (k, i) { return { x: 32 + i * 12, y: 45, src: pr[k][0] }; })); return o; })(), line: 'A pear. It goes with the pears.' },
      { o: sorted(3, 3, pr), line: 'All sorted. Each one is with its own kind.' }, { o: sorted(3, 3, pr, 1), line: 'Now I count the apples: <b>3</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap one. Is it a duck or a fish? Tap that blanket.', false]; PV.ask(sc, K.sort(PAIRS[1], [0, 1, 1, 0, 0], { ask: 0 }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me count each group', run: function (sc) {
    var pr = PAIRS[2];
    K.watch(sc, 'Watch me count <em>each group</em>.', [
      { o: sorted(6, 4, pr), line: 'Stars here. Cupcakes there.' }, { o: sorted(6, 4, pr, 1), line: 'Stars: 6.' }, { o: sorted(6, 4, pr, 2), line: 'Cupcakes: 4.' },
      { o: sorted(6, 4, pr, 2), line: '6 is more than 4. There are <b>more stars</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count each group. Tap the bigger number.', false];
    PV.ask(sc, K.more(3, 5, { src: K.DUCK, src2: K.FISH, say: 'Which group has more?', why: 'Ducks: 3. Fish: 5. <b>5</b> is more.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>sort</em> and count each group!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Sort the spoons and forks. How many of each?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): one at a time: pick it up, ask what it is, put it on that blanket */
  var reteach = function (sc, back) { var g = K.again(back), pr = PAIRS[0], one = function (a, b, k, rest) { var o = sorted(a, b, pr);
      if (k != null) o.pieces.push({ x: 50, y: 44, src: pr[k][0], cls: 'on' }); return o; };
    K.watch(sc, 'Let\'s take one at a time.', [
      { o: one(0, 0, 0), line: 'I pick one up. Is it an apple or a pear?' }, { o: one(1, 0, 1), line: 'An apple! On the apple blanket. Next one: a pear.' },
      { o: one(1, 1, 0), line: 'On the pear blanket. Next one: an apple.' }, { o: one(2, 1), line: 'Ask each time: apple or pear?' }], function () {
      g.we(); PV.nextHint = ['Tap one. Ask: apple or pear? Tap that blanket.', false];
      PV.ask(sc, K.sort(pr, mixOf(3, 2), { ask: 1 }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-sort', game: { game: 'k-shapes', skill: 'MATH.STAT.L01.01' }, skill: 'I can sort things and count each group.', builds: 'Level K, count things to 10', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
