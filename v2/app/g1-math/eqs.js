/* v2/app/g1-math/eqs.js: Level 1 Math, Lesson 19: the equal sign means "the same as" (MATH.OPS.L02.08; the Grade 2 practice-book order: fact families and number sentences, before 2-digit adding).
   I can make both sides the same. Builds on Lesson 16 (compare with >, < and =) and Lesson 14 (find the missing number).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (the Sky Bridges: make it true, 4 + 3 = 5 + ?) does the practice.
   World (bworld.js): the building yard. Two planks with blocks: the left side and the right side of the = sign; the sentence is on the chalkboard.
   Two ways: find the missing part (4 + 3 = 5 + ?: put blocks on the right until both sides are the same) and fix it (6 + 3 = 5 + 2 is not true: change the last group).
   The mistake taught head-on: = means "the same as", not "write the answer" (Eli puts 8 for 5 + 3 = 2 + ?, in the check).
   Teach it again, another way (L.reteach): count each side out loud; when the counts match, it is true.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, B = BW;
  var PIC = { end: '/pics/g1-pita2-p7.webp', endAlt: 'Shmuli and Eli jump back in surprise as Pita runs off past them with a happy face, and Hop bounds after him' };
  var abc = function () { var a = R(2, 7), b = R(1, 9 - a), s = a + b, c = R(1, s - 1); return [a, b, c]; };
  var miss = function () { var v = abc(); return B.eq(v[0], v[1], v[2], 0); };
  var fix = function () { var v = abc(), d = v[0] + v[1] - v[2], d0 = d; while (d0 === d) d0 = R(1, 8);
    return B.eq(v[0], v[1], v[2], d0, { board: v[0] + '+' + v[1] + '=' + v[2] + '+' + d0, say: 'This is not true. Fix the last group.',
      why: 'Left: ' + (v[0] + v[1]) + '. Right: ' + v[2] + ' + ' + d0 + ' = ' + (v[2] + d0) + '. Not the same. ' + v[2] + ' + ' + d + ' = ' + (v[0] + v[1]) + ': <b>' + d + '</b>.' }); };
  var oops = function () { var a = R(4, 6), b = R(2, 3), c = R(1, 3), s = a + b; return B.eq(a, b, c, 0, { say: a + ' + ' + b + ' = ' + c + ' + ?. Eli says ' + s + '. Make it true.',
    why: '= means the same as. ' + c + ' + ' + s + ' is ' + (c + s) + ', too much. ' + c + ' + ' + (s - c) + ' = ' + s + ': <b>' + (s - c) + '</b>.' }); };
  var LEVELS = [
    { name: 'The missing part', n: 2, gen: miss },
    { name: 'Fix it', n: 2, gen: fix },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? miss() : fix(); } }
  ];
  var checkSet = function () { return [miss(), fix(), oops(), miss(), fix(), miss()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>=</em> means <em>the same as</em>!')); B.drawEq(4, 3, 5, 2, { board: '4+3=5+2' }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var a = R(21, 49), b = a + R(1, 9); PV.ask(sc, B.sign(a, b, { say: 'Warm-up. Which sign goes between them?' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    B.watch(sc, 'Watch me. <em>4 + 3 = 5 + ?</em>', [
      { f: function () { B.drawEq(4, 3, 5, 0, { board: '4+3=5+?', q: true }); }, line: 'Left side: 4 + 3 = 7.' },
      { f: function () { B.drawEq(4, 3, 5, 0, { board: '4+3=5+?', q: true }); }, line: 'Right side: 5. It needs 7 too.' },
      { f: function () { B.drawEq(4, 3, 5, 1, { board: '4+3=5+?', newk: 1 }); }, line: '6.', wait: 900 },
      { f: function () { B.drawEq(4, 3, 5, 2, { board: '4+3=5+2', newk: 2 }); }, line: '7. Both sides are 7. <b>5 + 2</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the left side first.', false]; PV.ask(sc, B.eq(6, 2, 3, 0), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me fix it', run: function (sc) {
    B.watch(sc, 'Watch me <em>fix it</em>.', [
      { f: function () { B.drawEq(6, 3, 5, 2, { board: '6+3=5+2' }); }, line: 'Left: 9. Right: 5 + 2 = 7. Not the same.' },
      { f: function () { B.drawEq(6, 3, 5, 4, { board: '6+3=5+?', newk: 2 }); }, line: 'Put on 2 more: 5 + 4 = 9.' },
      { f: function () { B.drawEq(6, 3, 5, 4, { board: '6+3=5+4' }); }, line: 'Both sides are 9. Now it is <b>true</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Too many? Tap blocks to take them off.', false];
    PV.ask(sc, B.eq(3, 4, 2, 7, { board: '3+4=2+7', say: 'This is not true. Fix the last group.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can make both sides <em>the same</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The yard', home: 'Make 3 + 5 with spoons. Make it again another way.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): count each side out loud; the counts must match */
  var reteach = function (sc, back) { var g = B.again(back);
    B.watch(sc, 'Let\'s count each side.', [
      { f: function () { B.drawEq(5, 3, 6, 0, { board: '5+3=6+?', q: true }); }, line: 'Count the left: 1, 2, ... 8.' },
      { f: function () { B.drawEq(5, 3, 6, 0, { board: '5+3=6+?', q: true }); }, line: 'Count the right: 1, 2, ... 6. Not 8 yet.' },
      { f: function () { B.drawEq(5, 3, 6, 2, { board: '5+3=6+2', newk: 2 }); }, line: '7, 8. Now both sides count 8. <b>2</b>.' }], function () {
      g.we(); PV.nextHint = ['Count both sides. Make them match.', false];
      PV.ask(sc, miss(), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B.SCENE, reteach: reteach, id: 'g1-eqs', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.08', lv: 'EQ' }, skill: 'I can make both sides the same.', builds: 'Level 1, Lesson 16: compare with >, < and =', grower: { label: 'Blocks', slots: 24 }, screens: S }); });
})();
