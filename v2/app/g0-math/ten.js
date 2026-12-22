/* v2/app/g0-math/ten.js: Level K Math, Lesson 9: the number that makes 10 with another (MATH.OPS.L01.04; the Level K skill map in order).
   I can find the number that makes 10 with another. Builds on Level K, Lesson 7 (two parts).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (The Builders' Yard: make ten) does the practice.
   World (kworld.js): the picnic in the treehouse village. The blanket has 10 places, two rows of 5. Some are full; the empty places show
   how many more make 10. He fills them (each new one says the next number, up to 10). Then a cloth hides the other part of 10.
   Two ways: fill to 10 (put one in each empty place); the part under the cloth (count on from the part you see to 10).
   The mistake taught head-on: count the EMPTY places, not the full ones (Eli says 6 for 6 and how many make 10, in the check).
   Teach it again, another way (L.reteach): the rock path: the duck starts on the number and hops to 10; the hops are how many more.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-reads-p8.webp', endAlt: 'Hop sits up on the bed and looks at Eli, who reads to him from a brown book, while the moon shines in the window' };
  var T = [[K.APPLE, 'apples'], [K.STAR, 'stars'], [K.CUPCAKE, 'cupcakes'], [K.PEAR, 'pears']];
  var fill = function () { var a = R(2, 8), t = T[R(0, 3)]; return K.give(10 - a, { added: true, start: a, empty: true, max: 10, src: t[0], say: a + ' ' + t[1] + '. Fill every empty place. Then tap Done.', short: a + ' and ? make 10',
    why: a + ' and <b>' + (10 - a) + '</b> make 10. There were ' + (10 - a) + ' empty places.' }); };
  var hide = function () { var a = R(2, 8); return K.part(10, a, { src: T[R(0, 3)][0], say: '10 in all. ' + a + ' are here. How many are under the cloth?' }); };
  var oops = function () { return K.part(10, 6, { src: K.APPLE, say: '10 in all. 6 are here. Eli says 6 are under the cloth. How many really?',
    why: 'Eli counted the ones he can see. Count on from 6 to 10: 7, 8, 9, 10. <b>4</b> are under the cloth.' }); };
  var LEVELS = [
    { name: 'Fill to 10', n: 2, gen: fill },
    { name: 'Under the cloth', n: 2, gen: hide },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? fill() : hide(); } }
  ];
  var checkSet = function () { return [fill(), hide(), oops(), fill(), hide(), hide()]; };
  var S = [], box = { stars: 1 }, FR = K.place('frame', 10, K.ONE);
  var fr = function (k, add, src) { var ps = K.pieces(FR.slice(0, k + add), src).map(function (p, i) { if (i >= k) p.tag = i + 1; return p; });
    return { boxes: [K.ONE], pieces: ps.concat(FR.slice(k + add).map(function (q) { return { x: q[0], y: q[1], src: src, cls: 'ghost' }; })) }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: what makes <em>10</em>?')); K.draw(fr(7, 0, K.APPLE)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.part(5, R(1, 4), { src: K.PEAR, say: 'Warm-up. 5 in all. How many are under the cloth?' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me fill to 10', run: function (sc) {
    K.watch(sc, 'Watch me. 7 apples. <em>How many more make 10?</em>', [
      { o: fr(7, 0, K.APPLE), line: '7 apples. 3 places are empty.' }, { o: fr(7, 1, K.APPLE), line: '8.', wait: 900 }, { o: fr(7, 2, K.APPLE), line: '9.', wait: 900 }, { o: fr(7, 3, K.APPLE), line: '10.' },
      { o: fr(7, 3, K.APPLE), line: 'I put 3. 7 and <b>3</b> make 10.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put one in each empty place. Stop at 10.', false]; PV.ask(sc, K.give(4, { added: true, start: 6, empty: true, max: 10, src: K.STAR, say: '6 stars. Fill every empty place. Then tap Done.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me find the hidden part', run: function (sc) {
    var cl = function (tg) { return function () { K.draw({ boxes: [K.LEFT, K.RIGHT], pieces: K.pieces(K.place('frame', 8, K.LEFT), K.CUPCAKE).map(function (p, i) { if (tg) p.tag = i + 1; return p; }) }); K.cover(K.RIGHT); }; };
    K.watch(sc, 'Watch me. <em>10</em> cupcakes in all.', [
      { f: cl(0), line: '8 here. The rest are under the cloth.' }, { f: cl(1), line: 'I say 8. Then 9, 10.' },
      { f: cl(1), line: 'I counted 2 more. <b>2</b> are under the cloth. 8 and 2 make 10.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say 5. Count on to 10.', false]; PV.ask(sc, K.part(10, 5, { src: K.CUPCAKE, say: '10 in all. 5 are here. How many are under the cloth?' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can find what makes <em>10</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Hold up 7 fingers. How many are down? 7 and 3 make 10.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): the rock path: start on the number, hop to 10; the hops are how many more */
  var reteach = function (sc, back) { var g = K.again(back), p = function (d, h) { return function () { K.path({ duck: d, hits: h }); }; };
    K.watch(sc, 'Let\'s use the rocks. 6 and how many make 10?', [
      { f: p(6, []), line: 'The duck starts on 6.' }, { f: p(7, [7]), line: '7. That is 1.' }, { f: p(8, [7, 8]), line: '8. That is 2.' }, { f: p(9, [7, 8, 9]), line: '9. That is 3.' },
      { f: p(10, [7, 8, 9, 10]), line: '10. That is 4.' }, { f: p(10, [7, 8, 9, 10]), line: '4 hops to 10. 6 and <b>4</b> make 10.' }], function () {
      g.we(); var a = R(5, 8); PV.nextHint = ['Start on ' + a + '. Hop to 10. Count the hops.', false];
      PV.ask(sc, K.hop(a, 10, { say: a + ' and how many make 10? The duck is on ' + a + '. Hop to 10.' }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-ten', game: { game: 'yard', skill: 'MATH.OPS.L01.04' }, skill: 'I can find the number that makes 10 with another.', builds: 'Level K, Lesson 7: two parts', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
