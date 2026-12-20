/* v2/app/g1-math/dbl.js: Level 1 Math, Lesson 9: doubles and doubles + 1 (MATH.OPS.L02.04; her book 1.2: doubles and doubles + 1).
   I can use doubles to add. Builds on Lesson 2 (adding and taking away within 10).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; The Sky Bridges does the practice.
   Story (the unit world, yard.js: the sukkah yard): two pear trays on the grass, Eli's on the left and Shmuli's on the right. Eli's
   tray has some pears; he puts the second number in Shmuli's tray. A double: the two trays match, row for row. A double + 1: one more.
   The mistake taught head-on: 7 + 8 is the double 7 + 7 and ONE MORE (Eli says 7 + 8 = 14 in the check).
   Teach it again, another way (L.reteach): the stepping stones. Stand on the first number, hop the second. */
(function () {
  var R = G1M.rnd, BG = G1M.big, Y = YARD;
  var PIC = { end: '/pics/g1-sukkah-p8.webp', endAlt: 'Eli laughs as a drop of rain splashes on his kippah in the sukkah while Abba, Shmuli and Zeidy laugh' };
  var LT = Y.tray(10, 12, 66, 7.2, 13), RT = Y.tray(10, 52, 66, 7.2, 13), PILE = { src: Y.PEARBASKET, x: 91, y: 86, w: 8, label: 'the pear box: put one pear', cue: 'Tap the pear box to put one.' };
  var UNDER = Y.trayBox(12, 66, 7.2, 13, 'Eli', 6.2) + Y.trayBox(52, 66, 7.2, 13, 'Shmuli', 6.2);
  var W = function (a, b) { return a === b ? a + ' and ' + a + ' make <b>' + (a + b) + '</b>. The trays match.' : a + ' + ' + a + ' = ' + (2 * a) + '. One more: <b>' + (a + b) + '</b>.'; };
  /* Eli's tray has a; he puts b in Shmuli's tray (b = a, or a + 1) */
  var trays = function (a, b, say, qsay, why) { return Y.fruit({ op: '+', a: a, b: b, n: a + b, slots: LT.slice(0, a).concat(RT.slice(0, b)), pieces: [Y.PEAR], size: 6.2, frame: false, pile: PILE, underHtml: UNDER,
    say: say || (a + ' + ' + b + '. Put ' + b + ' pears in Shmuli\'s tray.'), qsay: qsay || (a + ' + ' + b + '. How many pears in all?'),
    cue: b === a ? 'Make his tray match Eli\'s.' : 'Match Eli\'s tray. Then one more.', short: a + ' + ' + b, why: why || W(a, b) }); };
  var dbl = function () { var d = R(4, 9); return trays(d, d); };
  var plus1 = function () { var d = R(4, 8); return trays(d, d + 1); };
  var story = function () { var d = R(4, 8), one = R(0, 1);
    return trays(d, d + one, 'Eli picks ' + d + ' pears. Shmuli picks ' + (d + one) + '. Put Shmuli\'s pears.', 'Eli picks ' + d + '. Shmuli picks ' + (d + one) + '. How many?'); };
  var oops = function () { var d = R(5, 8);
    return trays(d, d + 1, 'Eli says ' + d + ' + ' + (d + 1) + ' = ' + (2 * d) + '. Put the pears.', 'Eli says ' + d + ' + ' + (d + 1) + ' = ' + (2 * d) + '. How many really?',
      d + ' + ' + d + ' = ' + (2 * d) + '. But ' + (d + 1) + ' is one more than ' + d + '. So it is <b>' + (2 * d + 1) + '</b>.'); };
  var LEVELS = [
    { name: 'Doubles', n: 2, gen: dbl },
    { name: 'One more', n: 2, gen: plus1 },
    { name: 'Stories', n: 2, gen: story }
  ];
  var checkSet = function () { var d = R(5, 9); return [dbl(), plus1(), oops(), story(),
    { kind: 'pad', n: 2 * d, max: 2, say: 'Add. Write the answer.', show: BG(d + ' + ' + d + ' = ?'), short: d + ' + ' + d, why: W(d, d) }, plus1()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>doubles</em>. The same and the same!') + '<p class="hline">Eli\'s tray is on the left. Shmuli\'s is on the right.</p>');
    PV.scenePieces(trays(5, 5), { n: 10, gone: {}, tap: '' }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Warm-up. Add. Write the answer.', show: BG('3 + 5 = ?'), short: '3 + 5', why: '3 and 5 more make <b>8</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me do a double', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me do <em>6 + 6</em>.', trays(6, 6), [
      { line: 'Eli has 6 pears.' }, { put: 6, line: 'I put 6 in Shmuli\'s tray. The same!' }, { line: 'The trays match. 6 and 6 make <b>12</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Make Shmuli\'s tray look like Eli\'s.', false]; PV.ask(sc, trays(7, 7), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me do one more', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me do <em>6 + 7</em>.', trays(6, 7), [
      { line: '7 is one more than 6.' }, { put: 6, line: 'I put 6. The trays match: 12.' }, { put: 1, line: 'I put 1 more.' }, { line: '12 and 1 more: <b>13</b>. So 6 + 7 = 13.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['5 + 5 = 10. Then one more.', false]; PV.ask(sc, trays(5, 6), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can use <em>doubles</em> to add!', pic: PIC.end, alt: PIC.endAlt, title: 'The pear trays', home: 'Find doubles at home: 2 shoes, 10 toes!' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): the stepping stones. Stand on the first number, hop the second. */
  var reteach = function (sc, back) { var g = Y.again(back);
    Y.watch(sc, 'Let\'s hop it. <em>5 + 5</em>.', 5, [
      { line: 'Eli is on 5. Hop 5 more.' }, { to: 6, line: '6,' }, { to: 7, line: '7,' }, { to: 8, line: '8,' }, { to: 9, line: '9,' }, { to: 10, line: '10. Five hops.' },
      { line: '5 + 5 = <b>10</b>. So 5 + 6 is one more: 11.' }], function () {
      g.we(); var d = R(4, 6), b = d + R(0, 1); PV.nextHint = ['Do not tap ' + d + '. Tap ' + (d + 1) + ' first.', false];
      PV.ask(sc, Y.hop(d, b, d + ' + ' + b + '. Eli is on ' + d + '. Hop ' + b + '.', null, d + ' + ' + d + ' = ' + (2 * d) + (b > d ? '. One more: <b>' + (d + b) + '</b>.' : '. Eli lands on <b>' + (2 * d) + '</b>.')), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y.SCENE, reteach: reteach, id: 'g1-dbl', skill: 'I can use doubles to add.', builds: 'Level 1, Lesson 2: adding and taking away within 10', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.04' }, grower: { label: 'Pears', slots: 24 }, screens: S }); });
})();
