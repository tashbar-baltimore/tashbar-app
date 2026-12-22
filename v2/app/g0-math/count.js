/* v2/app/g0-math/count.js: Level K Math, K-M15 (docs/v2-all/K1-MOVE.md): count things in any shape, each one once (MATH.NUM.L01.02).
   I can count things in any shape, each one once. Builds on Level K, Lesson 1 (numbers 11 to 20) and count things to 10 (g0-math/count10).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (The Builders' Yard: count the blocks) does the practice.
   World (kworld.js): the picnic in the treehouse village. Things on the blanket in a line, all mixed up, or in a circle. He touches each
   one (it gets its number), then taps how many.
   Two ways: mixed up (go across, row by row, touch each once); a circle (start at one, go around, stop before the one you started on).
   The mistake taught head-on: in a circle, counting the first one again (Eli says one more, in the check).
   Teach it again, another way (L.reteach): move each one off the blanket as you count it, so nothing is counted twice.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-snack-p7.webp', endAlt: 'A crowd of laughing boys pet Hop and share plums and challah at the stand while Abba, Zeidy and Pita laugh along' };
  var T = [[K.APPLE, 'apples'], [K.NUT, 'nuts'], [K.STAR, 'stars'], [K.CUPCAKE, 'cupcakes'], [K.FISH, 'fish']];
  var t = function () { return T[R(0, T.length - 1)]; };
  var mess = function () { var k = t(), n = R(6, 10); return K.count(n, { src: k[0], say: 'They are mixed up. How many ' + k[1] + '?' }); };
  var ring = function () { var k = t(), n = R(5, 9); return K.count(n, { src: k[0], shape: 'ring', say: 'They are in a circle. How many ' + k[1] + '?',
    why: 'Start at one. Go around. Stop before the first one. There are <b>' + n + '</b>.' }); };
  var oops = function () { var n = R(6, 8); return K.count(n, { src: K.STAR, shape: 'ring', say: 'Eli says ' + (n + 1) + '. Count the circle. How many?',
    why: 'Eli counted the first star again. Stop before the one you started on: <b>' + n + '</b>.' }); };
  var LEVELS = [
    { name: 'Mixed up', n: 2, gen: mess },
    { name: 'In a circle', n: 2, gen: ring },
    { name: 'Any shape', n: 2, gen: function () { return R(0, 1) ? mess() : ring(); } }
  ];
  var checkSet = function () { return [mess(), ring(), oops(), mess(), ring(), mess()]; };
  var S = [], box = { stars: 1 };
  var tg = function (shape, n, src, k, extra) { return { boxes: [K.ONE], pieces: K.pieces(K.place(shape, n, K.ONE), src).map(function (p, i) { if (i < k) p.tag = i + 1; if (extra && i === 0) p.tag = '1, ' + extra; return p; }) }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: count <em>any shape</em>!')); K.draw(tg('ring', 8, K.STAR, 0)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.count(R(5, 7), { src: K.DUCK, shape: 'row', say: 'Warm-up. Touch each duck. How many?' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me count mixed up', run: function (sc) {
    var st = [{ o: tg('scatter', 7, K.NUT, 0), line: 'Mixed up. I touch each one and give it a number.' }];
    for (var i = 1; i <= 7; i++) st.push({ o: tg('scatter', 7, K.NUT, i), line: i + '.', wait: 800 });
    st.push({ o: tg('scatter', 7, K.NUT, 7), line: 'Each one has a number. <b>7</b>.' });
    K.watch(sc, 'Watch me count when they are <em>mixed up</em>.', st);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Touch each one once. Each gets a number.', false]; PV.ask(sc, K.count(8, { src: K.APPLE, say: 'They are mixed up. How many apples?' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me count a circle', run: function (sc) {
    var st = [{ o: tg('ring', 6, K.STAR, 0), line: 'A circle has no end. I pick a star to start.' }];
    for (var i = 1; i <= 6; i++) st.push({ o: tg('ring', 6, K.STAR, i), line: i + '.', wait: 800 });
    st.push({ o: tg('ring', 6, K.STAR, 6), line: 'The next one is my first star. I stop. <b>6</b>.' });
    K.watch(sc, 'Watch me count a <em>circle</em>.', st);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start at one. Go around. Stop before the first one.', false]; PV.ask(sc, K.count(7, { src: K.CUPCAKE, shape: 'ring', say: 'They are in a circle. How many cupcakes?' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count <em>any shape</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Count the plates around the table.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): move each one to the other blanket as you count it; nothing is counted twice */
  var reteach = function (sc, back) { var g = K.again(back), n = 6, L = K.place('ring', n, K.LEFT), Rr = K.place('row', n, K.RIGHT);
    var mv = function (k) { var ps = []; for (var i = k; i < n; i++) ps.push({ x: L[i][0], y: L[i][1], src: K.STAR });
      for (var j = 0; j < k; j++) ps.push({ x: Rr[j][0], y: Rr[j][1], src: K.STAR, tag: j + 1 }); return { boxes: [K.LEFT, K.RIGHT], pieces: ps }; };
    var st = [{ o: mv(0), line: 'I move each star as I count it.' }];
    for (var i = 1; i <= n; i++) st.push({ o: mv(i), line: i + '.', wait: 900 });
    st.push({ o: mv(n), line: 'None left to count. <b>6</b>.' });
    K.watch(sc, 'Let\'s move them as we count.', st, function () {
      g.we(); PV.nextHint = ['Touch each one once. Stop before the first one.', false];
      var n2 = R(5, 8); PV.ask(sc, K.count(n2, { src: K.STAR, move: true, say: 'Move each star as you count. How many?', why: 'Each star moved once: 1 to ' + n2 + '. <b>' + n2 + '</b>.' }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-count', game: { game: 'yard', skill: 'MATH.NUM.L01.02', lv: 'K1,K8,K2' }, skill: 'I can count things in any shape, each one once.', builds: 'Level K, Lesson 1: numbers 11 to 20', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
