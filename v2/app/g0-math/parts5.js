/* v2/app/g0-math/parts5.js: Level K Math (docs/v2-all/K1-MOVE.md): two parts that make 5 (MATH.OPS.L01.03).
   I can tell two parts that make 5. Builds on: K-M7, more, fewer, the same (g0-math/more10).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game that follows (half.js) does the practice.
   World (kworld.js): the picnic in the treehouse village. Two blankets. 5 apples on one; he moves some to the other and sees 5 is
   3 and 2. Then a cloth hides one part: 5 in all, 2 are here, how many are under the cloth?
   Two ways: split 5 (move some, count what stays); find the hidden part (count on from the part you see to 5).
   The mistake taught head-on: saying 5 for the hidden part, the whole and not the part (Eli, in the check).
   Teach it again, another way (L.reteach): all the ways to make 5, one apple moving at a time: 5 and 0, 4 and 1, 3 and 2.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-barn-p7.webp', endAlt: 'Shmuli gently pets a soft baby goat while Eli claps his hands' };
  var src = function () { return [K.APPLE, K.PEAR, K.CUPCAKE, K.DUCK][R(0, 3)]; };
  var split = function () { return K.split(5, R(1, 4), { src: src() }); };
  var hide = function () { return K.part(5, R(1, 4), { src: src() }); };
  var oops = function () { var a = R(2, 3); return K.part(5, a, { src: K.CUPCAKE, say: '5 in all. ' + a + ' are here. Eli says 5 are under the cloth. How many really?',
    why: '5 is all of them, not the part under the cloth. Count on from ' + a + ' to 5. <b>' + (5 - a) + '</b> are under it.' }); };
  var LEVELS = [
    { name: 'Move some', n: 2, gen: split },
    { name: 'Under the cloth', n: 2, gen: hide },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? split() : hide(); } }
  ];
  var checkSet = function () { return [split(), hide(), oops(), split(), hide(), hide()]; };
  var S = [], box = { stars: 1 };
  var two = function (a, src, tg) { var L = K.pieces(K.place('row', a, K.LEFT), src), Rr = K.pieces(K.place('row', 5 - a, K.RIGHT), src);
    if (tg) { L.forEach(function (p, i) { p.tag = i + 1; }); Rr.forEach(function (p, i) { p.tag = a + i + 1; }); } return { boxes: [K.LEFT, K.RIGHT], pieces: L.concat(Rr) }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: two parts that make <em>5</em>!')); K.draw(two(3, K.APPLE)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.look(5, { src: K.APPLE, say: 'Warm-up. How many apples? Look!' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me split 5', run: function (sc) {
    K.watch(sc, 'Watch me make two parts.', [
      { o: two(5, K.APPLE), line: '5 apples on this blanket.' }, { o: two(4, K.APPLE), line: 'I move 1.' }, { o: two(3, K.APPLE), line: 'I move 1 more. Now 2 are over there.' },
      { o: two(3, K.APPLE), line: '3 stay here, 2 are there. 5 is <b>3 and 2</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Move 1 apple. Then count what stays.', false]; PV.ask(sc, K.split(5, 1, { src: K.APPLE }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me find the hidden part', run: function (sc) {
    var cl = function (show) { return function () { K.draw({ boxes: [K.LEFT, K.RIGHT], pieces: K.pieces(K.place('die', 2, K.LEFT), K.PEAR).map(function (p, i) { if (show) p.tag = i + 1; return p; }) });
      K.cover(K.RIGHT); }; };
    K.watch(sc, 'Watch me. <em>5</em> pears in all.', [
      { f: cl(0), line: '2 pears here. The rest are under the cloth.' }, { f: cl(1), line: 'I say 2. Then I count on to 5: 3, 4, 5.' },
      { f: cl(1), line: 'I counted 3 more. <b>3</b> are under the cloth.' }, { o: two(2, K.PEAR), line: 'Look! 2 and 3 make 5.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say 4. Count on to 5.', false]; PV.ask(sc, K.part(5, 4, { src: K.PEAR }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can tell two parts that make <em>5</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Show 5 fingers on two hands: 4 and 1, then 3 and 2.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): every way to make 5, one apple moving at a time */
  var reteach = function (sc, back) { var g = K.again(back), st = [];
    for (var a = 5; a >= 0; a--) st.push({ o: two(a, K.APPLE), line: '5 is ' + a + ' and ' + (5 - a) + '.', wait: 1400 });
    st.push({ o: two(2, K.APPLE), line: 'The two parts always make 5.' });
    K.watch(sc, 'Let\'s move one at a time.', st, function () {
      g.we(); var b = R(2, 3); PV.nextHint = ['Move ' + b + '. Count what stays.', false];
      PV.ask(sc, K.split(5, b, { src: K.APPLE }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-parts5', game: { game: 'k-numbers', skill: 'MATH.OPS.L01.03' }, skill: 'I can tell two parts that make 5.', builds: 'Level K, more, fewer, the same', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
