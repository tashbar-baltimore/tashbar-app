/* v2/app/g1-math/shp.js: Level 1 Math, Lesson 23: shape rules (MATH.GEO.L02.01; the Grade 2 practice-book order: plane shapes, sides and corners, before polygons at Level 2, g2-math/geo1).
   I can name a shape by its sides and corners. Builds on Lesson 3 (count and color to 20), and on Level K, sort (g0-math/sort).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (Market Street: the sign-maker) does the practice.
   World (mworld.js): the market square, the same place as the game. Wooden signs at the sign-maker's stall.
   Two ways: count (tap each side or corner of a sign to number it; the count names the shape); make (tap dots on the board to put the corners, then close it).
   The mistake taught head-on: a turned or skinny triangle is still a triangle (Eli says it is not, in the check).
   Teach it again, another way (L.reteach): walk along the edge of the sign; each turn is a corner.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, M = MW;
  var PIC = { end: '/pics/craft-sticks-glued-frame.webp', endAlt: 'Wooden craft sticks glued together into a small square frame' };
  var KEYS = ['tri', 'sq', 'pent', 'hex', 'rect', 'tri2'], NAME = function (k) { return M.SH[k][1]; };
  var pick3 = function () { var ks = [], ns = []; while (ks.length < 3) { var k = KEYS[R(0, 5)], n = M.SH[k][0]; if (ns.indexOf(n) < 0) { ks.push(k); ns.push(n); } }
    return ks.map(function (k) { return [k, R(0, 1) ? 0 : R(1, 5) * 30]; }); };
  var count = function () { return M.countSides(KEYS[R(0, 5)], R(0, 1) ? 'side' : 'corner', { turn: R(0, 4) * 20 }); };
  var find = function () { var l = pick3(), t = R(0, 2), k = l[t][0], n = M.SH[k][0];
    return R(0, 1) ? M.findSign(l, t) : M.findSign(l, t, { say: 'Tap the sign with ' + n + ' corners.' }); };
  var make = function () { return M.make([3, 4, 5, 6][R(0, 3)]); };
  var oops = function () { var l = [['tri2', 140], ['sq', 0], ['hex', 0]].sort(function () { return Math.random() - .5; }), t = l.map(function (s) { return s[0]; }).indexOf('tri2');
    return M.findSign(l, t, { say: 'This triangle is turned. Eli says it is not one. Tap the triangle.', why: 'It has 3 sides and 3 corners. Turned or skinny, it is still a <b>triangle</b>.' }); };
  var LEVELS = [
    { name: 'Count sides and corners', n: 2, gen: count },
    { name: 'Make the sign', n: 2, gen: make },
    { name: 'Find the sign', n: 2, gen: find }
  ];
  var checkSet = function () { return [count(), make(), oops(), find(), count(), make()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>sides</em> and <em>corners</em>!')); M.drawSigns([['tri', 0], ['sq', 0], ['hex', 0]]); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, M.findSign([['sq', 0], ['tri', 0], ['rect', 0]], 1, { say: 'Warm-up. Tap the triangle.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me count', run: function (sc) {
    var st = [{ f: function () { M.drawSigns([['pent', 0]]); }, line: 'I count the sides. Each straight edge is a side.' }], i;
    var sd = function (k) { return function () { M.drawSigns([['pent', 0, [0, 1, 2, 3, 4].slice(0, k)]]); }; }, cn = function (k) { return function () { M.drawSigns([['pent', 0, [0, 1, 2, 3, 4], [0, 1, 2, 3, 4].slice(0, k)]]); }; };
    for (i = 1; i <= 5; i++) st.push({ f: sd(i), line: i + '.', wait: 700 });
    st.push({ f: sd(5), line: 'Now the corners. A corner is where two sides meet.' });
    for (i = 1; i <= 5; i++) st.push({ f: cn(i), line: i + '.', wait: 700 });
    st.push({ f: cn(5), line: '5 sides, 5 corners. It is a <b>pentagon</b>.' });
    M.watch(sc, 'Watch me <em>count</em>.', st);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap each corner once. Count as you tap.', false]; PV.ask(sc, M.countSides('hex', 'corner'), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me make one', run: function (sc) {
    M.watch(sc, 'Watch me <em>make a triangle</em>.', [
      { f: function () { M.drawDots([]); }, line: 'A triangle has 3 corners.' },
      { f: function () { M.drawDots(['1,0']); }, line: 'Corner 1.', wait: 900 },
      { f: function () { M.drawDots(['1,0', '3,2']); }, line: 'Corner 2.', wait: 900 },
      { f: function () { M.drawDots(['1,0', '3,2', '0,2']); }, line: 'Corner 3.', wait: 900 },
      { f: function () { M.drawDots(['1,0', '3,2', '0,2'], true); }, line: 'Back to the first dot. 3 corners: a <b>triangle</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put 4 corners. Then tap the first dot.', false]; PV.ask(sc, M.make(4), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can name shapes by <em>sides</em> and <em>corners</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The sign-maker', home: 'Find a square and a triangle at home.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): walk along the edge; every turn is a corner */
  var reteach = function (sc, back) { var g = M.again(back), sq = function (k) { return function () { M.drawSigns([['sq', 30, [0, 1, 2, 3].slice(0, k), [1, 2, 3, 0].slice(0, k)]]); }; };
    M.watch(sc, 'Let\'s walk along the edge.', [
      { f: sq(0), line: 'I walk along one side. Then I turn.' },
      { f: sq(1), line: 'Side 1. Turn: corner 1.', wait: 1100 }, { f: sq(2), line: 'Side 2. Turn: corner 2.', wait: 1100 },
      { f: sq(3), line: 'Side 3. Turn: corner 3.', wait: 1100 }, { f: sq(4), line: 'Side 4. Turn: corner 4.', wait: 1100 },
      { f: sq(4), line: 'Back home. 4 sides, 4 corners. Turned, it is still a <b>square</b>.' }], function () {
      g.we(); PV.nextHint = ['Walk along the edge. Count each side.', false];
      PV.ask(sc, M.countSides('tri2', 'side', { turn: 60 }), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M.SCENE, reteach: reteach, id: 'g1-shp', game: { game: 'market', skill: 'MATH.GEO.L02.01' }, skill: 'I can name a shape by its sides and corners.', builds: 'Level 1, Lesson 3: count and color to 20', grower: { label: 'Signs', slots: 24 }, screens: S }); });
})();
