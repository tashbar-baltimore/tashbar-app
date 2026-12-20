/* v2/app/g0-math/count10.js: Level K Math, rung K-M3 (docs/v2-all/K1-MOVE.md): count things to 10, one touch each (MATH.NUM.L01.02 "Count the Stars";
   2.0 K Numbers Unit 3 "Counting things").
   I can count things to 10. Builds on: K-M2, count to 10 from any number (g0-math/say10).
   Story: the little red ship. Shmuli and Eli put toys on the ship in the washtub; Eli counts them.
   Kinds: scat (tap each as he counts, then write), tenf (put n), pick (which frame has n), who.
   The mistake taught head-on: the last number you say is how many (not "1, 2, 3, 4, 5, 6!" with no answer, not the first number).
   Big moment: five toy loads for the ship, each a different job. Every line he must follow is spoken (a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, BG = G1M.big, F = G1M.frames;
  var PIC = { scene: '/pics/g1-ship-cover.webp', alt: 'Shmuli and Eli splash their hands in a washtub of water with a little red sailboat, while Hop peeks from a flower pot',
    cover: '/pics/g1-ship-p5.webp', coverAlt: 'Shmuli puts a toy fish and Eli puts a yellow duck on a little red ship in the tub while Hop watches',
    end: '/pics/g1-ship-p8.webp', endAlt: 'Hop sleeps curled up on a striped towel in the sun while Shmuli and Eli tiptoe away with the ship',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* positions in % of the box: a line, or scattered (never touching) */
  var LINE = function (n) { var p = []; for (var i = 0; i < n; i++) p.push([8 + i * (84 / Math.max(n - 1, 1)), 50]); return p; };
  var SCAT = function (n) { var cells = []; for (var i = 0; i < 12; i++) cells.push(i); cells.sort(function () { return Math.random() - .5; });
    return cells.slice(0, n).map(function (c) { return [14 + (c % 4) * 24 + R(-2, 2), 18 + Math.floor(c / 4) * 32 + R(-3, 3)]; }); };
  var cnt = function (shape, n, say) { var sz = shape === 'line' ? Math.min(13, Math.floor(84 / Math.max(n - 1, 1) * 0.8)) : 14;
    return { kind: 'scat', n: n, sz: sz, pos: (shape === 'line' ? LINE : SCAT)(n), say: say || 'How many toys? Tap each one. Then the number.', short: shape + ' ' + n,
      why: 'Touch each one once. The last number you say is how many: <b>' + n + '</b>.' }; };
  var put = function (n, say) { var it = G1M.add(0, n, say || 'Put ' + n + ' toys on the ship.', 'Put one in each box. Say a number for each: <b>' + n + '</b>.'); it.cells = 10; it.qsay = 'How many?'; it.cue = ''; return it; };   /* no '0 + n': adding is not taught yet (MISTAKES 6) */
  /* which frame has n? three frames, never n - 1, n, n + 1 every time (MISTAKES 3e) */
  var pickF = function (n) { var pool = [n - 2, n - 1, n + 1, n + 2].filter(function (v) { return v >= 1 && v <= 10; }), a = pool.splice(R(0, pool.length - 1), 1)[0], b = pool[R(0, pool.length - 1)];
    return { kind: 'pick', say: 'Which one has ' + n + '?', show: BG(String(n)), opts: [n, a, b].map(function (v) { return '<div style="zoom:.6">' + F(v) + '</div>'; }), right: 0, n: String(n), short: 'frame ' + n,
      why: 'Count each one: <b>' + n + '</b>.' }; };
  var I = { l: function () { return cnt('line', R(4, 8)); }, s: function () { return cnt('scat', R(5, 10)); }, p: function () { return put(R(4, 10)); }, f: function () { return pickF(R(5, 10)); } };
  var LEVELS = [
    { name: 'Level 1', n: 3, gen: function (k) { return [I.l, I.p, I.l][k](); } },
    { name: 'Level 2', n: 3, gen: function (k) { return [I.s, I.f, I.p][k](); } },
    { name: 'Level 3', n: 2, gen: function (k) { return [I.s, I.f][k](); } }
  ];
  var checkSet = function () { return [I.l(), I.p(), I.s(), I.f(), I.s(), I.p()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The little red ship', run: function (sc) {
    PV.show(sc, STAGE.say('Toys for the <em>ship</em>! How many?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>' + BG('1, 2, 3 ... 7') + '</p></div></div>' + '<div class="hpoint"><span>The point</span>' + BG('Touch each one. The last number is how many.') + '</div>');
    PV.next('Let\'s count');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Count the toys', run: function (sc) {
    var it = cnt('line', 5, 'How many toys? Tap each one.'); it.pay = '5 toys!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  /* review of K-M1 and K-M2 */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.count(4, 'Warm-up! How many? Look fast.', 'One row of 4: <b>4</b>.'), 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Warm-up! What comes next?', show: BG('5, 6, 7, ?'), short: 'after 7', why: 'After 7 comes <b>8</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: one touch, one number', run: function (sc) {
    G4.worked(sc, 'One touch, <em>one number</em>.', [BG('1'), BG('1, 2'), BG('1, 2, 3')],
      ['Touch the first toy. Say 1.', 'Touch the next. Say 2.', 'Touch each toy once.'], 'Each toy gets one number.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the last number', run: function (sc) {
    G4.worked(sc, 'The <em>last</em> number is how many.', [F(6, 0, { nums: true }), BG('6'), BG('6 toys')],
      ['1, 2, 3, 4, 5, 6.', 'The last number is 6.', 'So there are 6 toys.'], 'Stop at the last toy. That number is how many.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: all over', run: function (sc) {
    G4.worked(sc, 'Toys <em>all over</em>? Still one touch each.', [BG('Tap it.'), BG('It changes color.'), BG('Count only new ones.')],
      ['Tap a toy as you count it.', 'A counted toy turns gray.', 'Count the toys that are not gray.'], 'A gray toy is already counted.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap each one. Say a number.', false];
    var it = cnt('scat', 6); it.pay = '6 toys!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The last number is how many.', true];
    PV.ask(sc, { kind: 'who', say: 'They counted 7 toys. How many are there?', show: F(7, 0, { nums: true }),
      opts: [{ name: 'Avi', say: 'There are 7.', pic: PIC.avi }, { name: 'Dovid', say: 'There is 1.', pic: PIC.dovid }, { name: 'Eli', say: '1, 2, 3, 4, 5, 6, 7.', pic: PIC.eli }], right: 0,
      why: 'The last number is how many: <b>7</b>. Dovid said the first number. Eli only counted again.', pay: 'Avi said the last number!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put one in each box.', true]; PV.ask(sc, put(8), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count each frame.', true]; PV.ask(sc, pickF(9), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five toy loads for the ship: each a different job */
  var BIG = [function () { var it = put(3, 'Load 1: put 3 fish.'); it.pay = '3 fish!'; return it; },
    function () { var it = cnt('scat', 7, 'Load 2: how many ducks?'); it.pay = '7 ducks!'; return it; },
    function () { var it = put(10, 'Load 3: put 10 boats.'); it.pay = '10 boats! The frame is full.'; return it; },
    function () { var it = pickF(6); it.say = 'Load 4: which one has 6?'; it.pay = '6!'; return it; },
    function () { var it = cnt('line', 9, 'Load 5: how many balls?'); it.pay = '9 balls!'; return it; }], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Load the ship', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Load the little red ship.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Load ' + (bi + 1), slip: String(it.n) }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  /* What went wrong? Eli says the first number, or touches one toy two times, at random */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var n = R(5, 8), first = R(0, 1) === 1;
    PV.ask(sc, { kind: 'pick', say: 'Eli says ' + (first ? '1' : n + 1) + '. What went wrong?', show: F(n, 0, { nums: true }) + G4.oopsShow(PIC.eli, 'Eli', first ? '1' : String(n + 1)),
      opts: ['He said the first number.', 'He touched a toy two times.', 'Nothing. It is right.'], right: first ? 0 : 1, n: first ? 'first' : 'twice',
      why: 'There are ' + n + '. ' + (first ? 'The last number is how many, not the first.' : 'Each toy gets one touch.'), pay: first ? 'The last number!' : 'One touch each!' }, 'learn', function () {
      PV.ask(sc, cnt('line', n, 'Now you. How many toys?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(3, 8), k = R(2, Math.min(3, 10 - a));   /* lands on 10 at most: the strip ends at 10 (review K1M-C) */
    G4.mixed(sc, [
      G1M.count(R(2, 5), 'How many? Look fast.'),
      { kind: 'nline', from: a, by: k, max: 10, say: 'Hop is on ' + a + '. Hop ' + k + '. Tap where he lands.', short: 'from ' + a, why: 'Hop is on <b>' + (a + k) + '</b>.' },
      { kind: 'pad', n: a + 1, max: 2, say: 'What comes next?', show: BG((a - 1) + ', ' + a + ', ?'), short: 'after ' + a, why: 'After ' + a + ' comes <b>' + (a + 1) + '</b>.' },
      I.s()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count things <em>to 10</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The little red ship', home: 'Count the spoons on the table. Touch each one.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-count10', skill: 'I can count things to 10.', builds: 'Level K, count to 10 from any number', grower: { label: 'Toys', slots: 30 }, hear: true, screens: S }); });
})();
