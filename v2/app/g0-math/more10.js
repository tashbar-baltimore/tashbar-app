/* v2/app/g0-math/more10.js: Level K Math, rung K-M7 (docs/v2-all/K1-MOVE.md): more, fewer, the same, one more and one less, to 10
   (MATH.NUM.L01.04 "Which Is More?"; 2.0 K Numbers Unit 7 "More, less, the same").
   I can tell which has more, fewer or the same. Builds on: K-M6, numbers in order to 10 (g0-math/order10).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (K Numbers: More or less) does the practice.
   World (kworld.js): the picnic in the treehouse village. Two blankets; he taps the one with more (or fewer), or "The same".
   Then one blanket: he puts one more, or takes one away, and sees the number go up or down by one.
   Two ways: count both (the number you say later is more); one more and one less (put one, take one).
   The mistake taught head-on: a long, spread-out row looks like more (Eli picks it, in the check). Count; do not go by how long it is.
   Teach it again, another way (L.reteach): match them up, one under one; the blanket with some left over has more.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-hop-cover.webp', endAlt: 'Shmuli laughs as he holds up Hop the bunny in the bakery, with trays of challah behind them' };
  var two = function () { var a = R(2, 9), b = a; while (b === a) b = R(2, 9); return [a, b]; };
  var more = function () { var p = two(); return K.more(p[0], p[1], { same: true, src: K.DUCK }); };
  var fewer = function () { var p = two(); return K.more(p[0], p[1], { same: true, fewer: true, src: K.FISH }); };
  var same = function () { var a = R(4, 8); return K.more(a, a, { same: true, src: K.PEAR, shape: 'pack', why: 'Count both: ' + a + ' and ' + a + '. They are <b>the same</b>.' }); };
  var up = function () { var a = R(3, 8); return K.give(a + 1, { start: a, max: 10, src: K.APPLE, say: 'There are ' + a + ' apples. Put one more. Then tap Done.', short: a + ' one more',
    why: 'One more than ' + a + ' is the next number: <b>' + (a + 1) + '</b>.' }); };
  var down = function () { var a = R(3, 9); return K.give(a - 1, { start: a, max: 10, src: K.APPLE, say: 'There are ' + a + ' apples. Take one away. Tap an apple. Then tap Done.', short: a + ' one less',
    why: 'One less than ' + a + ' is the number just before: <b>' + (a - 1) + '</b>.' }); };
  var oops = function () { var a = R(3, 5), b = a + R(2, 3); return K.more(a, b, { same: true, src: K.STAR, shape: 'row', shape2: 'pack', say: 'Eli says this long row has more. Which blanket has more?',
    why: 'The long row has only ' + a + '. The other has ' + b + '. Count. Do not go by how long it is: <b>' + b + '</b> is more.' }); };
  var LEVELS = [
    { name: 'More or fewer', n: 2, gen: function () { return R(0, 1) ? more() : fewer(); } },
    { name: 'The same?', n: 2, gen: function () { return R(0, 1) ? same() : more(); } },
    { name: 'One more, one less', n: 2, gen: function () { return R(0, 1) ? up() : down(); } }
  ];
  var checkSet = function () { return [more(), up(), oops(), same(), down(), fewer()]; };
  var S = [], box = { stars: 1 };
  var blk = function (a, b, src, ta, tb) { var tag = function (t) { return function (p, i) { if (t) p.tag = i + 1; return p; }; };
    return { boxes: [K.LEFT, K.RIGHT], pieces: K.pieces(K.place('pack', a, K.LEFT), src).map(tag(ta)).concat(K.pieces(K.place('row', b, K.RIGHT), src).map(tag(tb))) }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: which has <em>more</em>?')); K.draw(blk(6, 4, K.DUCK)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var s = R(4, 8); PV.ask(sc, K.hop(s, s + 1, { say: 'Warm-up. The duck is on ' + s + '. What comes next? Hop 1.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me find more', run: function (sc) {
    K.watch(sc, 'Watch me. Which blanket has <em>more</em>?', [
      { o: blk(6, 4, K.DUCK), line: 'I count each blanket.' }, { o: blk(6, 4, K.DUCK, 1), line: 'This one has 6.' }, { o: blk(6, 4, K.DUCK, 1, 1), line: 'This one has 4.' },
      { o: blk(6, 4, K.DUCK, 1, 1), line: '6 comes after 4 when I count. So 6 is <b>more</b>. 4 is <b>fewer</b>.' },
      { o: blk(5, 5, K.PEAR, 1, 1), line: '5 and 5: <b>the same</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count each blanket. Which number comes later?', false]; PV.ask(sc, K.more(7, 5, { same: true, src: K.DUCK, shape: 'pack' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: one more, one less', run: function (sc) {
    var sp = K.place('frame', 10, K.ONE), ap = function (k) { return { boxes: [K.ONE], pieces: K.pieces(sp.slice(0, k), K.APPLE) }; };
    K.watch(sc, 'Watch me put <em>one more</em>.', [
      { o: ap(5), line: '5 apples.' }, { o: ap(6), line: 'One more: 6. The next number.' },
      { o: ap(5), line: 'Take one away: 5 again.' }, { o: ap(4), line: 'One less: 4. The number just before.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the apple box one time.', false]; PV.ask(sc, K.give(7, { start: 6, max: 10, src: K.APPLE, say: 'There are 6 apples. Put one more. Then tap Done.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can tell which has <em>more</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Put out 4 spoons and 6 forks. Which has more?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): match them up, one under one; the row with some left over has more */
  var reteach = function (sc, back) { var g = K.again(back);
    var mx = { boxes: [K.LEFT, K.RIGHT], pieces: K.pieces(K.place('row', 4, K.LEFT), K.STAR).concat(K.pieces(K.place('pack', 6, K.RIGHT), K.STAR)) };
    var pr = function (hl) { return { boxes: [K.ONE], pieces: K.pieces(K.place('pair', 4, K.ONE), K.STAR).concat(K.pieces(K.place('pair2', 6, K.ONE), K.STAR).map(function (p, i) { if (hl && i >= 4) p.tag = '+'; return p; })) }; };
    K.watch(sc, 'Let\'s match them up.', [
      { o: mx, line: 'Which has more? The long row looks big.' }, { o: pr(0), line: 'Put each star under one star.' },
      { o: pr(1), line: 'These 2 have no partner.' }, { o: pr(1), line: 'The row with some left over has <b>more</b>.' }], function () {
      g.we(); PV.nextHint = ['Count each blanket. Do not go by how long it is.', false];
      PV.ask(sc, oops(), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-more10', game: { game: 'k-numbers', skill: 'MATH.NUM.L01.04' }, skill: 'I can tell which has more, fewer or the same.', builds: 'Level K, numbers in order to 10', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
