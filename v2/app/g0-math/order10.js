/* v2/app/g0-math/order10.js: Level K Math, rung K-M6 (docs/v2-all/K1-MOVE.md): numbers in order to 10: just before, and smallest to biggest
   (MATH.NUM.L01.06 "Start Anywhere"; 2.0 K Numbers Unit 6 "The path game").
   I can put numbers to 10 in order. Builds on: K-M5, read and write 6 to 10 (g0-math/num610).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (K Numbers: Path race) does the practice.
   World (kworld.js): the picnic in the treehouse village. The rock path 1 to 10 is counting order. He finds the number just before
   (the duck hops back 1), finds the rock that lost its number, and puts mixed-up number rocks into a line, smallest first.
   Two ways: just before and just after on the path; smallest to biggest (the one you say first goes first).
   The mistake taught head-on: two numbers swapped (Eli's line 3, 5, 4, in the check).
   Teach it again, another way (L.reteach): count from 1 along the path and stop at each number in the pile; the one you reach first goes first.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-pita-cover.webp', endAlt: 'Pita the donkey sits happily in a mud puddle while Zeidy, Shmuli and Eli laugh at the fence' };
  var pickN = function (k, lo, hi) { var r = []; while (r.length < k) { var v = R(lo, hi); if (r.indexOf(v) < 0) r.push(v); } return r; };
  var mixed = function (k) { var r = pickN(k, 1, 10), s = r.slice().sort(function (x, y) { return x - y; }); if (r.join() === s.join()) r.reverse(); return r; };
  var before = function () { var s = R(3, 10); return K.hop(s, s - 1, { say: 'The duck is on ' + s + '. What comes just before? Hop back 1.', why: 'Just before ' + s + ' is <b>' + (s - 1) + '</b>. Count: ' + (s - 1) + ', ' + s + '.' }); };
  var after = function () { var s = R(2, 8); return K.hop(s, s + 1, { say: 'The duck is on ' + s + '. What comes just after? Hop 1.' }); };
  var gap = function () { return K.gap(R(2, 9)); };
  var ord = function () { return K.order(mixed(R(3, 4))); };
  var oops = function () { var a = R(2, 6); return K.order([a, a + 2, a + 1], { say: 'Eli put them ' + a + ', ' + (a + 2) + ', ' + (a + 1) + '. Put them in order.',
    why: 'Eli swapped two. Count: ' + a + ', ' + (a + 1) + ', ' + (a + 2) + '. So <b>' + a + ', ' + (a + 1) + ', ' + (a + 2) + '</b>.' }); };
  var LEVELS = [
    { name: 'Just before', n: 2, gen: function () { return R(0, 1) ? before() : after(); } },
    { name: 'Lost number', n: 2, gen: gap },
    { name: 'In order', n: 2, gen: ord }
  ];
  var checkSet = function () { return [before(), ord(), oops(), gap(), after(), ord()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: put numbers <em>in order</em>!')); K.path({ duck: 1 }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.look(R(6, 9), { shape: 'frame', hi: 10, lo: 5, src: K.STAR, say: 'Warm-up. How many stars? Tap the number.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: just before', run: function (sc) {
    var p = function (d, h) { return function () { K.path({ duck: d, hits: h }); }; };
    K.watch(sc, 'Watch me find <em>just before</em> 7.', [
      { f: p(7, []), line: 'The duck is on 7.' }, { f: p(6, [6]), line: 'One hop back: 6.' },
      { f: p(6, [6]), line: '6 comes just before 7. Count: 6, 7.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count from 1 and stop at 5. Which number came just before 5?', false]; PV.ask(sc, K.hop(5, 4, { say: 'The duck is on 5. What comes just before? Hop back 1.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me put them in order', run: function (sc) {
    var mx = [8, 3, 5], sp = SC3(), line = function (k) { var ps = mx.map(function (v, i) { var at = [3, 5, 8].indexOf(v), put = at < k;
        return { x: put ? 39 + at * 11 : sp[i][0], y: put ? 49 : sp[i][1], src: '/pics/g1y-stone.webp', tag: v, cls: 'kw-rock' + (put ? ' hit' : '') }; });
      return { boxes: [K.ONE], pieces: ps }; };
    K.watch(sc, 'Watch me put <em>8, 3, 5</em> in order.', [
      { o: line(0), line: 'I count 1, 2, 3. I say 3 first.' }, { o: line(1), line: '3 goes first.' }, { o: line(2), line: 'Then 4, 5. 5 is next.' },
      { o: line(3), line: 'Then 6, 7, 8. 8 is last.' }, { o: line(3), line: 'In order: <b>3, 5, 8</b>.' }]);
  } });
  var SC3 = function () { return [[30, 70], [50, 84], [68, 68]]; };
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count 1, 2, 3 ... Tap the one you say first.', false]; PV.ask(sc, K.order([6, 2, 4]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can put numbers <em>in order</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Say the number just before 9. Then just before 6.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): walk the path from 1; each number from the pile is reached in turn, and the first reached goes first */
  var reteach = function (sc, back) { var g = K.again(back), p = function (d, h) { return function () { K.path({ duck: d, hits: h }); }; };
    K.watch(sc, 'Let\'s walk the path from 1. We need 4, 2 and 7.', [
      { f: p(1, []), line: 'Start at 1.' }, { f: p(2, [2]), line: '2! We reach 2 first.' }, { f: p(4, [2, 4]), line: '3, 4! 4 is next.' },
      { f: p(7, [2, 4, 7]), line: '5, 6, 7! 7 is last.' }, { f: p(7, [2, 4, 7]), line: 'In order: <b>2, 4, 7</b>.' }], function () {
      g.we(); PV.nextHint = ['Count from 1. Tap each one when you reach it.', false];
      PV.ask(sc, K.order(mixed(3)), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-order10', game: { game: 'k-numbers', skill: 'MATH.NUM.L01.06' }, skill: 'I can put numbers to 10 in order.', builds: 'Level K, read and write 6 to 10', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
