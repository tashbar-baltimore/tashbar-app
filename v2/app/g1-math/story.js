/* v2/app/g1-math/story.js: Level 1 Math, Lesson 20: story problems within 20 (MATH.OPS.L02.09; the Grade 2 practice-book order: word problems with adding and taking away).
   I can solve a story problem. Builds on Lesson 14 (find the missing number) and Lesson 13 (make a ten to add).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (the Builders' Yard: stories to 20, add or take away?) does the practice.
   World (bworld.js): the building yard. The story happens to a pile of blocks: he puts blocks on or takes them off, then says how many.
   Two ways: more came (put on: add) and some went away (take off: take away).
   The mistake taught head-on: "used" and "gave away" mean fewer (Eli adds when the boys used some, in the check).
   Teach it again, another way (L.reteach): act it out slowly; ask "more or fewer now?" before any number.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, B = BW;
  var PIC = { end: '/pics/farmers-market-vegetable-stand.webp', endAlt: 'Fresh garlic, beets, carrots and other vegetables in wooden crates at a farmers market stand' };
  var WHO = ['Dovid', 'Avi', 'Yossi', 'Moshe', 'Eli', 'Shmuli'];
  var who = function () { return WHO[R(0, WHO.length - 1)]; };
  var add = function () { var a = R(5, 12), b = R(2, 20 - a > 8 ? 8 : 20 - a), w = who(); return B.story(w + ' has ' + a + ' blocks. He gets ' + b + ' more. How many now?', a, b); };
  var take = function () { var a = R(8, 18), b = R(2, Math.min(8, a - 2)), w = who(); return B.story(w + ' has ' + a + ' blocks. He uses ' + b + '. How many now?', a, -b); };
  var oops = function () { var a = R(10, 16), b = R(3, 6); return B.story(a + ' blocks. The boys used ' + b + '. Eli says ' + (a + b) + '. How many now?', a, -b,
    { why: 'Used means they are gone: fewer, not more. ' + a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' }); };
  var LEVELS = [
    { name: 'More came', n: 2, gen: add },
    { name: 'Some went away', n: 2, gen: take },
    { name: 'Add or take away?', n: 2, gen: function () { return R(0, 1) ? add() : take(); } }
  ];
  var checkSet = function () { return [add(), take(), oops(), take(), add(), take()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>story problems</em> in the yard!')); B.draw({ loads: [{ t: 0, k: 12, x: 34 }], piles: true }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var a = R(3, 7); PV.ask(sc, B.fill([a + ' + ', 10 - a, ' = 10'], { say: 'Warm-up. What makes 10?', why: a + ' + ' + (10 - a) + ' = <b>10</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: more came', run: function (sc) {
    B.watch(sc, 'Watch me. <em>More came</em>.', [
      { o: { loads: [{ t: 0, k: 9, x: 34 }], piles: true }, line: 'Avi has 9 blocks. He gets 4 more.' },
      { o: { loads: [{ t: 0, k: 13, x: 34, newk: 4 }], piles: true }, line: 'More came: I put on 4.' },
      { o: { board: '9+4=13', loads: [{ t: 0, k: 13, x: 34 }], piles: true }, line: '9 + 4 = <b>13</b> blocks now.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['He gets more. Put blocks on.', false]; PV.ask(sc, B.story('Moshe has 8 blocks. He gets 5 more. How many now?', 8, 5), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: some went away', run: function (sc) {
    B.watch(sc, 'Watch me. <em>Some went away</em>.', [
      { o: { loads: [{ t: 0, k: 15, x: 34 }] }, line: 'Yossi has 15 blocks. He uses 6.' },
      { o: { loads: [{ t: 0, k: 15, x: 34, gone: { k: [14, 13, 12, 11, 10, 9] } }] }, line: 'Used means gone: I take off 6.' },
      { o: { board: '15−6=9', loads: [{ t: 0, k: 9, x: 34 }] }, line: '15 − 6 = <b>9</b> blocks now.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['He uses some. Tap blocks to take them off.', false]; PV.ask(sc, B.story('Dovid has 14 blocks. He uses 5. How many now?', 14, -5), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can solve a <em>story problem</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The yard', home: 'Tell a story with 12 spoons. Add or take away?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): act it out slowly; first ask "more or fewer now?" */
  var reteach = function (sc, back) { var g = B.again(back);
    B.watch(sc, 'Let\'s ask: more or fewer?', [
      { o: { loads: [{ t: 0, k: 11, x: 34 }] }, line: 'Eli has 11 blocks. He gives away 3.' },
      { o: { loads: [{ t: 0, k: 11, x: 34 }] }, line: 'Gives away: will he have more or fewer? Fewer.' },
      { o: { loads: [{ t: 0, k: 11, x: 34, gone: { k: [10, 9, 8] } }] }, line: 'Fewer means take away. Take off 3.' },
      { o: { board: '11−3=8', loads: [{ t: 0, k: 8, x: 34 }] }, line: '<b>8</b> blocks now.' }], function () {
      g.we(); PV.nextHint = ['More or fewer now? Then put on or take off.', false];
      PV.ask(sc, R(0, 1) ? add() : take(), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B.SCENE, reteach: reteach, id: 'g1-story', game: { game: 'yard', skill: 'MATH.OPS.L03.06', lv: 'W3' }, skill: 'I can solve a story problem.', builds: 'Level 1, Lesson 14: find the missing number', grower: { label: 'Blocks', slots: 24 }, screens: S }); });
})();
