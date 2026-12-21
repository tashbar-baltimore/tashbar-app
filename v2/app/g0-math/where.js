/* v2/app/g0-math/where.js: Level K Math: say where something is: above, below, beside, between (MATH.GEO.L01.02; the Level K skill map in order).
   I can say where something is. Builds on Level K, Lesson 2 (after and before: the order of things in a row).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (Market Street: put the pear above, below, beside or between) does the practice.
   World (g1-math/mworld.js): the market square, the same place as the game. A shelf at the fruit stall, 3 shelves of 3 boxes. He puts a
   fruit in the right box (above the apple, beside the milk ...), and he taps the thing that is in a place.
   Two ways: above and below (up and down, one shelf); beside and between (the same shelf, next to; in the middle of two).
   The mistake taught head-on: beside is on the same shelf, not above (Eli puts it on the shelf over it, in the check).
   Teach it again, another way (L.reteach): start at the thing and move one box: up is above, down is below, left or right is beside.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, M = MW;
  var PIC = { end: '/pics/g1-tooth-p6.webp', endAlt: 'Eli lifts the lid of the jam jar and peers in while Shmuli gently checks Hop, who lies on a cloth on the table' };
  var T = [[M.APPLE, 'apple'], [M.PEAR, 'pear'], [M.MILK, 'milk'], [M.GIFT, 'gift'], [M.BANANA, 'banana'], [M.PUMPKIN, 'pumpkin']];
  var two = function () { var a = R(0, 5), b = a; while (b === a) b = R(0, 5); return [T[a], T[b]]; };
  var ref = function (t, c, r) { return { c: c, r: r, src: t[0], name: t[1] }; };
  var upDown = function () { var p = two(), above = R(0, 1); return M.put(p[0], above ? 'above' : 'below', [ref(p[1], R(0, 2), above ? R(1, 2) : R(0, 1))]); };
  var side = function () { var p = two(); return M.put(p[0], 'beside', [ref(p[1], R(0, 2), R(0, 2))]); };
  var betw = function () { var p = two(), q = T.filter(function (t) { return t !== p[0] && t !== p[1]; })[R(0, 3)], r = R(0, 2);
    return M.put(p[0], 'between', [ref(p[1], 0, r), ref(q, 2, r)]); };
  var find = function () { var rel = ['above', 'below', 'beside'][R(0, 2)], p = two(), c = 1, r = 1;
    var others = T.filter(function (t) { return t !== p[1]; }), spots = [[1, 0], [1, 2], [0, 1], [2, 1]];
    if (rel === 'beside') spots = [[0, 1], [1, 0], [1, 2]]; /* one thing beside it, the rest above and below */
    var items = spots.map(function (s, i) { return { c: s[0], r: s[1], src: others[i][0], name: others[i][1] }; });
    return M.find(rel, [ref(p[1], c, r)], items); };
  var oops = function () { var p = [T[1], T[0]]; return M.put(p[0], 'beside', [ref(p[1], 1, 1)], { say: 'Put the pear beside the apple. Eli put it on the shelf above. Where does it go?', more: [ref(T[1], 1, 0)], marks: [{ c: 1, r: 0, cls: 'bad' }],
    why: 'Above is the shelf over it. Beside is on the <b>same shelf</b>, left or right.' }); };
  var LEVELS = [
    { name: 'Above, below', n: 2, gen: upDown },
    { name: 'Beside, between', n: 2, gen: function () { return R(0, 1) ? side() : betw(); } },
    { name: 'Find it', n: 2, gen: find }
  ];
  var checkSet = function () { return [upDown(), side(), oops(), betw(), find(), upDown()]; };
  var S = [], box = { stars: 1 };
  var A = ref(T[0], 1, 1);
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>where</em> is it?')); M.shelf([A, ref(T[1], 1, 0), ref(T[2], 0, 1)]); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var s = R(3, 8); PV.ask(sc, KW.hop(s, s + 1, { say: 'Warm-up. The duck is on ' + s + '. What comes after? Hop 1.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: above and below', run: function (sc) {
    M.watch(sc, 'Watch me. <em>Above</em> and <em>below</em>.', [
      { s: [[A]], line: 'The apple is in the middle.' }, { s: [[A, ref(T[1], 1, 0)], { marks: [{ c: 1, r: 0, cls: 'on' }] }], line: 'The pear is on the shelf over it. The pear is <b>above</b> the apple.' },
      { s: [[A, ref(T[1], 1, 0), ref(T[2], 1, 2)], { marks: [{ c: 1, r: 2, cls: 'on' }] }], line: 'The milk is on the shelf under it. The milk is <b>below</b> the apple.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Above is the box over it.', false]; PV.ask(sc, M.put(T[1], 'above', [ref(T[0], 2, 2)]), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: beside and between', run: function (sc) {
    M.watch(sc, 'Watch me. <em>Beside</em> and <em>between</em>.', [
      { s: [[A, ref(T[3], 2, 1)], { marks: [{ c: 2, r: 1, cls: 'on' }] }], line: 'The gift is next to the apple, on the same shelf. It is <b>beside</b> the apple.' },
      { s: [[ref(T[4], 0, 0), ref(T[5], 2, 0)]], line: 'A banana and a pumpkin, with a box in the middle.' },
      { s: [[ref(T[4], 0, 0), ref(T[1], 1, 0), ref(T[5], 2, 0)], { marks: [{ c: 1, r: 0, cls: 'on' }] }], line: 'The pear goes in the middle. It is <b>between</b> them.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Beside is on the same shelf, next to it.', false]; PV.ask(sc, M.put(T[2], 'beside', [ref(T[3], 1, 2)]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can say <em>where</em> it is!', pic: PIC.end, alt: PIC.endAlt, title: 'The market', home: 'Put a cup above, below and beside a plate.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): start at the thing and move one box: up is above, down is below, left or right is beside */
  var reteach = function (sc, back) { var g = M.again(back), mk = function (c, r) { return [[A], { marks: [{ c: 1, r: 1, cls: 'on' }, { c: c, r: r, cls: 'bad' }] }]; };
    M.watch(sc, 'Start at the apple. Move one box.', [
      { s: [[A], { marks: [{ c: 1, r: 1, cls: 'on' }] }], line: 'Start at the apple.' }, { s: mk(1, 0), line: 'One box up: <b>above</b>.' }, { s: mk(1, 2), line: 'One box down: <b>below</b>.' },
      { s: mk(0, 1), line: 'One box this way: <b>beside</b>.' }, { s: mk(2, 1), line: 'One box that way: <b>beside</b> too.' }], function () {
      g.we(); PV.nextHint = ['Start at it. Beside is left or right, the same shelf.', false];
      PV.ask(sc, side(), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M.SCENE, reteach: reteach, id: 'g0-where', game: { game: 'market', skill: 'MATH.GEO.L01.02' }, skill: 'I can say where something is.', builds: 'Level K, Lesson 2: after and before', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
