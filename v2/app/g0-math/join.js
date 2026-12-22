/* v2/app/g0-math/join.js: Level K Math, K-M11 (docs/v2-all/K1-MOVE.md): put two groups together (MATH.OPS.L01.02).
   I can put two groups together. Builds on Level K, Lesson 4 (more and less).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (The Builders' Yard: put together and take away) does the practice.
   World (kworld.js): the picnic in the treehouse village. Two blankets: he touches every one on both (each gets the next number) and
   taps how many in all. Then a story: some on the blanket, more come; he puts them and sees the total.
   Two ways: two groups, count them all; put more on, then count all.
   The mistake taught head-on: count every one once (3 and 2 make 5, not 6; Eli counts the last one of the first group again, in the check).
   Teach it again, another way (L.reteach): the rock path: the duck starts on the first number and hops the second; where it lands is how many.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-tooth-p6.webp', endAlt: 'Eli lifts the lid of the jam jar and peers in while Shmuli gently checks Hop, who lies on a cloth on the table' };
  var both = function () { var a = R(2, 5), b = R(1, 5); return K.count(a + b, { two: [a, b], src: K.DUCK, src2: K.DUCK, say: a + ' ducks here. ' + b + ' ducks there. How many in all? Touch each one.', short: a + ' + ' + b,
    why: 'Count all of them, each one once: ' + a + ' and ' + b + ' make <b>' + (a + b) + '</b>.' }); };
  var put = function () { var a = R(2, 6), b = R(1, Math.min(4, 10 - a)); return K.give(a + b, { start: a, max: 10, src: K.APPLE, say: a + ' apples. Put ' + b + ' more. Then tap Done.', short: a + ' and ' + b + ' more',
    why: a + ' and ' + b + ' more make <b>' + (a + b) + '</b>. Count them all.' }); };
  var oops = function () { var a = R(3, 4), b = 2; return K.count(a + b, { two: [a, b], src: K.STAR, say: a + ' stars and ' + b + ' stars. Eli says ' + (a + b + 1) + '. How many in all?',
    why: 'Eli counted one star two times. Each one gets one number: <b>' + (a + b) + '</b>.' }); };
  var LEVELS = [
    { name: 'Two groups', n: 2, gen: both },
    { name: 'More come', n: 2, gen: put },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? both() : put(); } }
  ];
  var checkSet = function () { return [both(), put(), oops(), put(), both(), put()]; };
  var S = [], box = { stars: 1 };
  var two = function (a, b, src, k) { var sp = K.place('row', a, K.LEFT).concat(K.place('row', b, K.RIGHT));
    return { boxes: [K.LEFT, K.RIGHT], pieces: K.pieces(sp, src).map(function (p, i) { if (i < k) p.tag = i + 1; return p; }) }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: put two groups <em>together</em>!')); K.draw(two(3, 2, K.DUCK, 0)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.more(R(2, 4), R(5, 7), { src: K.DUCK, say: 'Warm-up. Which blanket has more?' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me put together', run: function (sc) {
    var st = [{ o: two(3, 2, K.DUCK, 0), line: '3 ducks here. 2 ducks there.' }];
    for (var i = 1; i <= 5; i++) st.push({ o: two(3, 2, K.DUCK, i), line: i + '.', wait: 900 });
    st.push({ o: two(3, 2, K.DUCK, 5), line: 'All together: 3 and 2 make <b>5</b>.' });
    K.watch(sc, 'Watch me count them <em>all</em>.', st);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Touch every duck on both blankets. Keep counting.', false]; PV.ask(sc, K.count(6, { two: [4, 2], src: K.DUCK, say: '4 ducks here. 2 ducks there. How many in all?' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: more come', run: function (sc) {
    var FR = K.place('frame', 10, K.ONE), bl = function (k, tg) { return { boxes: [K.ONE], pieces: K.pieces(FR.slice(0, k), K.APPLE).map(function (p, i) { if (tg && i >= 4) p.tag = i + 1; return p; }) }; };
    K.watch(sc, '4 apples. <em>Put 3 more</em>.', [
      { o: bl(4), line: '4 apples on the blanket.' }, { o: bl(5, 1), line: 'I put one: 5.', wait: 1000 }, { o: bl(6, 1), line: '6.', wait: 1000 }, { o: bl(7, 1), line: '7.' },
      { o: bl(7, 1), line: '4 and 3 more make <b>7</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say 5. Put one: 6. Put one more: 7.', false]; PV.ask(sc, K.give(7, { start: 5, max: 10, src: K.APPLE, say: '5 apples. Put 2 more. Then tap Done.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can put two groups <em>together</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Put 3 spoons and 2 spoons together. How many?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): the rock path: start on the first number, hop the second; where the duck lands is how many */
  var reteach = function (sc, back) { var g = K.again(back), p = function (d, h) { return function () { K.path({ duck: d, hits: h }); }; };
    K.watch(sc, 'Let\'s use the rocks. 3 and 2.', [
      { f: p(3, []), line: 'The duck starts on 3.' }, { f: p(4, [4]), line: 'Hop: 4.' }, { f: p(5, [4, 5]), line: 'Hop: 5.' },
      { f: p(5, [4, 5]), line: '2 hops. It lands on <b>5</b>. 3 and 2 make 5.' }], function () {
      g.we(); var a = R(3, 6), b = R(2, 3); PV.nextHint = ['Start on ' + a + '. Hop ' + b + '.', false];
      PV.ask(sc, K.hop(a, a + b, { say: a + ' and ' + b + '. The duck is on ' + a + '. Hop ' + b + '.' }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-join', game: { game: 'yard', skill: 'MATH.OPS.L01.02', lv: 'K6' }, skill: 'I can put two groups together.', builds: 'Level K, Lesson 4: more and less', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
