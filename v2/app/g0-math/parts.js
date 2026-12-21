/* v2/app/g0-math/parts.js: Level K Math, Lesson 7: break a number into two parts (MATH.OPS.L01.03 "Break it apart"; the Level K skill map in order).
   I can break a number into two parts. Builds on Level K, Lesson 6 (take away) and Lesson 5 (put together), and on two parts that make 5 (g0-math/parts5).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (K Numbers: Shake and Spill to Ten) does the practice.
   World (kworld.js): the picnic in the treehouse village. 6 to 10 things on one blanket; he moves some to the other blanket and counts
   what stays (8 is 5 and 3). Then a cloth hides one part: 8 in all, 6 are here, how many are under the cloth?
   Two ways: break it (move some, count what stays); find the hidden part (count on from the part you see to the whole).
   The mistake taught head-on: a part is never bigger than the whole (Eli says 9 are under the cloth when there are 7 in all, in the check).
   Teach it again, another way (L.reteach): the duck on the rock path: start on the part you see and hop to the whole; the hops are the hidden part.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-pita2-p5.webp', endAlt: 'Shmuli comforts Eli on a hay bale, with Pita beside them and Hop in a wheelbarrow' };
  var src = function () { return [K.APPLE, K.STAR, K.NUT, K.DUCK][R(0, 3)]; };
  var split = function () { var n = R(6, 10), b = R(2, n - 2); return K.split(n, b, { src: src(), say: n + ' on this blanket. Move ' + b + ' to the other blanket.' }); };
  var hide = function () { var n = R(6, 10); return K.part(n, R(2, n - 1), { src: src() }); };
  var oops = function () { return K.part(7, 5, { src: K.APPLE, say: '7 in all. 5 are here. Eli says 9 are under the cloth. How many really?',
    why: 'A part is never more than all of them. Start at 5. Count on to 7: 6, 7. <b>2</b> are under the cloth.' }); };
  var LEVELS = [
    { name: 'Break it', n: 2, gen: split },
    { name: 'Under the cloth', n: 2, gen: hide },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? split() : hide(); } }
  ];
  var checkSet = function () { return [split(), hide(), oops(), hide(), split(), hide()]; };
  var S = [], box = { stars: 1 };
  var two = function (n, a, s) { return { boxes: [K.LEFT, K.RIGHT], pieces: K.pieces(K.place('frame', a, K.LEFT), s).concat(K.pieces(K.place('frame', n - a, K.RIGHT), s)) }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: break a number into <em>two parts</em>!')); K.draw(two(8, 5, K.STAR)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.part(5, R(2, 3), { src: K.PEAR, say: 'Warm-up. 5 in all. How many are under the cloth?' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me break 8', run: function (sc) {
    K.watch(sc, 'Watch me break <em>8</em>.', [
      { o: two(8, 8, K.STAR), line: '8 stars on this blanket.' }, { o: two(8, 6, K.STAR), line: 'I move 2.' }, { o: two(8, 5, K.STAR), line: 'I move 1 more. 3 are over there.' },
      { o: two(8, 5, K.STAR), line: '5 stay here. 8 is <b>5 and 3</b>.' }, { o: two(8, 4, K.STAR), line: '8 can be 4 and 4 too. Both parts make 8.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Move 3. Then count what stays.', false]; PV.ask(sc, K.split(7, 3, { src: K.APPLE, say: '7 on this blanket. Move 3 to the other blanket.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me find the hidden part', run: function (sc) {
    var cl = function (tg) { return function () { K.draw({ boxes: [K.LEFT, K.RIGHT], pieces: K.pieces(K.place('frame', 6, K.LEFT), K.NUT).map(function (p, i) { if (tg) p.tag = i + 1; return p; }) }); K.cover(K.RIGHT); }; };
    K.watch(sc, 'Watch me. <em>9</em> nuts in all.', [
      { f: cl(0), line: '6 nuts here. The rest are under the cloth.' }, { f: cl(1), line: 'I say 6. Then I count on to 9: 7, 8, 9.' },
      { f: cl(1), line: 'I counted 3 more. <b>3</b> are under the cloth.' }, { o: two(9, 6, K.NUT), line: 'Look! 6 and 3 make 9.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say 7. Count on to 10.', false]; PV.ask(sc, K.part(10, 7, { src: K.NUT }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can break a number into <em>two parts</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Put 8 spoons in two piles. How many in each?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): the rock path: start on the part you see, hop to all of them; the hops are the hidden part */
  var reteach = function (sc, back) { var g = K.again(back), p = function (d, h) { return function () { K.path({ duck: d, hits: h }); }; };
    K.watch(sc, 'Let\'s use the rocks. 8 in all. 5 are here.', [
      { f: p(5, []), line: 'The duck starts on 5, the part we see.' }, { f: p(6, [6]), line: 'Hop: 6. That is 1.' }, { f: p(7, [6, 7]), line: 'Hop: 7. That is 2.' },
      { f: p(8, [6, 7, 8]), line: 'Hop: 8. That is 3.' }, { f: p(8, [6, 7, 8]), line: '3 hops. <b>3</b> were hidden. 5 and 3 make 8.' }], function () {
      g.we(); var a = R(4, 6), n = a + R(2, 3); PV.nextHint = ['Say ' + a + '. Count on to ' + n + '. Count how many more.', false];
      PV.ask(sc, K.part(n, a, { src: K.DUCK }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-parts', game: { game: 'k-numbers', skill: 'MATH.OPS.L01.03' }, skill: 'I can break a number into two parts.', builds: 'Level K, Lesson 6: take away', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
