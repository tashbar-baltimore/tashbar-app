/* v2/app/g1-math/graph.js: Level 1 Math, Lesson 25: picture graphs (MATH.STAT.L02.01; the Grade 2 practice-book order: picture graphs, before bar graphs and surveys at Level 2, g2-math/data1).
   I can read and make a picture graph. Builds on Lesson 16 (compare numbers) and Lesson 20 (story problems: how many more).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (Market Street: what we sold) does the practice.
   World (mworld.js): the market square, the same place as the game. A picture graph of what the fruit stall sold, one picture for each.
   Two ways: make it (tap the boxes in a column, one picture for each one sold) and read it (count a column; find the most; how many more).
   The mistake taught head-on: "how many more" is the extra pictures, not the top of the tall column (Eli says the top, in the check).
   Teach it again, another way (L.reteach): match the two columns picture by picture; the ones with no partner are the extra.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, M = MW;
  var PIC = { end: '/pics/g1-snack-p5.webp', endAlt: 'Three boys look up at the snack stand where Abba, Zeidy, Pita and Hop smile over baskets of plums and challah' };
  var set = function () { var v = M.gdata(); return M.gset(v, R(0, 2)); };
  var read = function () { var v = M.gdata(); return M.gread(v, R(0, 2)); };
  var most = function () { return M.gmost(M.gdata(), R(0, 1) === 1); };
  var more = function () { var v = M.gdata(), a = v.indexOf(Math.max.apply(null, v)), b = (a + R(1, 2)) % 3; return M.gmore(v, a, b); };
  var oops = function () { var hi = R(7, 9), lo = R(2, 4), v = [hi, lo, R(5, 6)].sort(function () { return Math.random() - .5; }), a = v.indexOf(hi), b = v.indexOf(lo), ex = [];
    for (var k = lo + 1; k <= hi; k++) ex.push(k);
    return M.gmore(v, a, b, { say: 'Eli says ' + hi + '. Is he right? How many more ' + M.FR[a][1] + ' than ' + M.FR[b][1] + '?', why: hi + ' is the top, not the extra. Past ' + lo + ', count ' + ex.join(', ') + ': <b>' + (hi - lo) + ' more</b>.' }); };
  var LEVELS = [
    { name: 'Make the graph', n: 2, gen: set },
    { name: 'Read the graph', n: 2, gen: function () { return R(0, 1) ? read() : most(); } },
    { name: 'How many more?', n: 2, gen: more }
  ];
  var checkSet = function () { return [set(), read(), oops(), most(), more(), set()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: a <em>picture graph</em> of what we sold!')); M.drawGraph([4, 7, 2]); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, M.diff(8, 5, { say: 'Warm-up. How many cubes longer is the top ribbon?' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me make it', run: function (sc) {
    var st = [{ f: function () { M.drawGraph([5, 3, 6], { set: 1, h: 0 }); }, line: 'We sold 3 pears. One picture for each pear.' }];
    [1, 2, 3].forEach(function (k) { st.push({ f: function () { M.drawGraph([5, 3, 6], { set: 1, h: k, nums: { 1: k } }); }, line: 'From the bottom: ' + k + '.', wait: 900 }); });
    st.push({ f: function () { M.drawGraph([5, 3, 6]); }, line: 'Now the graph shows <b>3 pears</b>.' });
    M.watch(sc, 'Watch me <em>make the graph</em>.', st);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start at the bottom box. One for each.', false]; PV.ask(sc, M.gset([6, 2, 4], 0), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me read it', run: function (sc) {
    var v = [7, 4, 5];
    M.watch(sc, 'Watch me <em>read the graph</em>.', [
      { f: function () { M.drawGraph(v, { nums: { 0: 7 } }); }, line: 'Count the apples: 7.' },
      { f: function () { M.drawGraph(v, { nums: { 1: 4 } }); }, line: 'Count the pears: 4.' },
      { f: function () { M.drawGraph(v, { line: 4, mark: { 0: 4 } }); }, line: 'How many more apples? Look past 4. 3 extra.' },
      { f: function () { M.drawGraph(v, { line: 4, mark: { 0: 4 } }); }, line: '<b>3 more</b> apples than pears.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count only the extra ones on top.', false]; PV.ask(sc, M.gmore([3, 8, 5], 1, 2), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can read and make a <em>picture graph</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'What we sold', home: 'Make a picture graph of the shoes at home.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): match the columns picture by picture; the ones with no partner are the extra */
  var reteach = function (sc, back) { var g = M.again(back), v = [6, 2, 4];
    M.watch(sc, 'Let\'s match them up.', [
      { f: function () { M.drawGraph(v); }, line: 'How many more apples than bananas?' },
      { f: function () { M.drawGraph(v, { line: 4 }); }, line: 'Each banana has an apple next to it, up to 4.' },
      { f: function () { M.drawGraph(v, { line: 4, mark: { 0: 4 } }); }, line: 'These apples have no partner: 1, 2.' },
      { f: function () { M.drawGraph(v, { line: 4, mark: { 0: 4 } }); }, line: '<b>2 more</b> apples.' }], function () {
      g.we(); PV.nextHint = ['Match them. Count the ones with no partner.', false];
      PV.ask(sc, M.gmore([3, 7, 5], 1, 0), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M.SCENE, reteach: reteach, id: 'g1-graph', game: { game: 'market', skill: 'MATH.STAT.L02.01' }, skill: 'I can read and make a picture graph.', builds: 'Level 1, Lesson 20: story problems', grower: { label: 'Fruit', slots: 24 }, screens: S }); });
})();
