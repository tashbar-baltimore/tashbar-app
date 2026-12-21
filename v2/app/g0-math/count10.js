/* v2/app/g0-math/count10.js: Level K Math, rung K-M3 (docs/v2-all/K1-MOVE.md): count things to 10, one touch each (MATH.NUM.L01.02 "Count the Stars";
   2.0 K Numbers Unit 3 "Counting things").
   I can count things to 10. Builds on: K-M2, count to 10 from any number (g0-math/say10).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (K Numbers: Give me) does the practice.
   World (kworld.js): the picnic in the treehouse village. Things on the blanket; he touches each one once (it gets its number), then
   taps how many. Then he puts a number of things on the blanket himself.
   Two ways: count what is there (touch each once; the last number is how many); count out a number (put, say, stop).
   The mistake taught head-on: counting one two times (Eli says one more than there are, in the check).
   Teach it again, another way (L.reteach): move them into a straight line first, then count along the line.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-ship-p8.webp', endAlt: 'Hop sleeps curled up on a striped towel in the sun while Shmuli and Eli tiptoe away with the ship' };
  var THINGS = [[K.NUT, 'nuts'], [K.FISH, 'fish'], [K.CUPCAKE, 'cupcakes'], [K.STAR, 'stars'], [K.APPLE, 'apples'], [K.DUCK, 'ducks']];
  var th = function () { return THINGS[R(0, THINGS.length - 1)]; };
  var row = function () { var t = th(), n = R(5, 8); return K.count(n, { src: t[0], shape: 'row', say: 'Touch each one. How many ' + t[1] + '?' }); };
  var mess = function () { var t = th(), n = R(6, 10); return K.count(n, { src: t[0], say: 'They are all mixed up. How many ' + t[1] + '?' }); };
  var give = function () { var t = th(), n = R(6, 10); return K.give(n, { max: 10, src: t[0], say: 'Put ' + n + ' ' + t[1] + ' on the blanket.' }); };
  var oops = function () { var n = R(6, 8); return K.count(n, { src: K.CUPCAKE, say: 'Eli says ' + (n + 1) + '. Touch each one once. How many?',
    why: 'Eli counted one cupcake two times. Touch each one only once: <b>' + n + '</b>.' }); };
  var LEVELS = [
    { name: 'In a line', n: 2, gen: row },
    { name: 'Mixed up', n: 2, gen: mess },
    { name: 'Put them', n: 2, gen: give }
  ];
  var checkSet = function () { return [mess(), give(), oops(), row(), give(), mess()]; };
  var S = [], box = { stars: 1 };
  var one = function (sp, src, k) { return { boxes: [K.ONE], pieces: K.pieces(sp, src).map(function (p, i) { if (i < k) p.tag = i + 1; return p; }) }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: count <em>things</em> to 10!')); K.draw({ boxes: [K.ONE], pieces: K.pieces(K.place('scatter', 8, K.ONE), K.NUT) }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.hop(R(3, 5), 8, { say: 'Warm-up. The duck hops. Count to 8.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me count', run: function (sc) {
    var sp = K.place('scatter', 7, K.ONE), st = [{ o: one(sp, K.NUT, 0), line: 'I touch each nut one time.' }];
    for (var i = 1; i <= 7; i++) st.push({ o: one(sp, K.NUT, i), line: i + '.', wait: 900 });
    st.push({ o: one(sp, K.NUT, 7), line: 'The last number is how many: <b>7</b>.' });
    K.watch(sc, 'Watch me count the <em>nuts</em>.', st);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Touch each one once. Then tap the last number.', false]; PV.ask(sc, K.count(6, { src: K.FISH, say: 'Touch each fish. How many?' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me put 8', run: function (sc) {
    var sp = K.place('frame', 10, K.ONE), st = [{ o: { boxes: [K.ONE] }, line: 'I need 8 stars. I put one and say a number.' }];
    for (var i = 1; i <= 8; i++) st.push({ o: { boxes: [K.ONE], pieces: K.pieces(sp.slice(0, i), K.STAR) }, line: i + '.', wait: 800 });
    st.push({ o: { boxes: [K.ONE], pieces: K.pieces(sp.slice(0, 8), K.STAR) }, line: 'I say 8, so I stop.' });
    K.watch(sc, 'Watch me put <em>8</em>.', st);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say a number each time you put one. Stop at 7.', false]; PV.ask(sc, K.give(7, { max: 10, src: K.APPLE, say: 'Put 7 apples on the blanket.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count <em>things</em> to 10!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Count the spoons on the table. Touch each one.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): move them into one straight line first, then count along the line */
  var reteach = function (sc, back) { var g = K.again(back), mx = K.place('scatter', 7, K.ONE), ln = K.place('row', 7, K.ONE);
    var st = [{ o: one(mx, K.CUPCAKE, 0), line: 'Mixed up is hard to count.' }, { o: one(ln, K.CUPCAKE, 0), line: 'I put them in a line.' }];
    for (var i = 1; i <= 7; i++) st.push({ o: one(ln, K.CUPCAKE, i), line: i + '.', wait: 800 });
    st.push({ o: one(ln, K.CUPCAKE, 7), line: 'Left to right, each one once: <b>7</b>.' });
    K.watch(sc, 'Let\'s put them in a line.', st, function () {
      g.we(); PV.nextHint = ['Start at the left. Touch each one once.', false];
      PV.ask(sc, K.count(R(6, 8), { src: K.CUPCAKE, shape: 'row', say: 'They are in a line. How many cupcakes?' }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-count10', game: { game: 'k-numbers', skill: 'MATH.NUM.L01.02' }, skill: 'I can count things to 10.', builds: 'Level K, count to 10 from any number', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
