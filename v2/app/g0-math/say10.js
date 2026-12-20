/* v2/app/g0-math/say10.js: Level K Math, rung K-M2 (docs/v2-all/K1-MOVE.md): count to 10 from any number, and count back from 10
   (MATH.NUM.L01.06 "Start Anywhere"; 2.0 K Numbers Unit 2 "Counting out loud to 10").
   I can count to 10 from any number. Builds on: K-M1, see how many, 1 to 5 (g0-math/look5).
   Story: Abba's bakery. Hop the bunny hops on the floor tiles; Shmuli counts each hop.
   Kinds: nline (tap each tile Hop lands on: on, or back from 10), pad (what comes next?), pick (the missing number), who.
   The mistake taught head-on: skipping a number, or saying one two times. Big moment: Hop's five hops, each different
   (from a new start, a longer hop, a hop back). Every line he must follow is spoken (a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g1-cake-p1.webp', alt: 'Shmuli and Abba pour flour and eggs into a big mixing bowl, with Hop peeking out of a flour sack',
    cover: '/pics/g1-cake-p4.webp', coverAlt: 'Hop leaps through the air toward the cake as Shmuli and Abba look on, startled',
    end: '/pics/g1-cake-p8.webp', endAlt: 'Zeidy holds up a plate of cake while he, Shmuli and Abba laugh, with Hop sitting in a flour sack',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var seq = function (a, k) { var o = []; for (var i = 0; i < k; i++) o.push(a + i); return o; };
  /* Hop hops on: start on a, k hops; the strip stops at 10 */
  var on = function (a, k, say) { return { kind: 'nline', from: a, by: k, max: 10, say: say || 'Hop is on ' + a + '. Hop ' + k + '. Tap where he lands.', short: 'from ' + a + ', ' + k + ' on',
    why: 'Say the next number for each hop: ' + seq(a + 1, k).join(', ') + '. Hop is on <b>' + (a + k) + '</b>.' }; };
  var back = function (a, k, say) { return { kind: 'nline', from: a, by: -k, max: 10, say: say || 'Hop is on ' + a + '. Hop back ' + k + '. Tap where he lands.', short: 'from ' + a + ', ' + k + ' back',
    why: 'Count back: ' + seq(a - k, k).reverse().join(', ') + '. Hop is on <b>' + (a - k) + '</b>.' }; };
  /* what comes next? (the keypad; no choices, so no 'a further number also comes after': MISTAKES 66) */
  var next = function (a) { return { kind: 'pad', n: a + 1, max: 2, say: 'What comes next?', show: BG(seq(a - 2, 3).join(', ') + ', ?'), short: 'after ' + a, why: 'After ' + a + ' comes <b>' + (a + 1) + '</b>.' }; };
  /* the missing number between two: only one number fits */
  var gap = function (a) { var pool = [a - 1, a + 1, a - 2, a + 2].filter(function (v) { return v >= 0 && v <= 10; }), x = pool.splice(R(0, pool.length - 1), 1)[0], y = pool[R(0, pool.length - 1)], o = [a, x, y];   /* never always the middle number (MISTAKES 3e) */
    return { kind: 'pick', say: 'Which number is missing?', show: BG((a - 1) + ', ?, ' + (a + 1)), opts: o.map(String), right: 0, n: String(a), short: 'between ' + (a - 1) + ' and ' + (a + 1),
      why: 'Count: ' + (a - 1) + ', <b>' + a + '</b>, ' + (a + 1) + '.' }; };
  var I = { o: function () { var a = R(1, 6); return on(a, R(2, Math.min(4, 10 - a))); }, b: function () { return back(10, R(2, 4)); },
    n: function () { return next(R(3, 9)); }, g: function () { return gap(R(2, 9)); } };
  var LEVELS = [
    { name: 'Level 1', n: 3, gen: function (k) { return [I.n, I.o, I.n][k](); } },
    { name: 'Level 2', n: 3, gen: function (k) { return [I.g, I.o, I.b][k](); } },
    { name: 'Level 3', n: 2, gen: function (k) { return [I.b, I.g][k](); } }
  ];
  var checkSet = function () { return [I.n(), I.o(), I.g(), I.b(), I.o(), I.n()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Hop in the bakery', run: function (sc) {
    PV.show(sc, STAGE.say('Hop <em>hops</em>! Shmuli counts each hop.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>' + BG('4, 5, 6') + '</p></div></div>' + '<div class="hpoint"><span>The point</span>' + BG('4, 5, 6, 7') + '</div>');
    PV.next('Let\'s count');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Hop hops', run: function (sc) {
    var it = on(2, 2, 'Hop is on 2. Hop 2. Tap where he lands.'); it.pay = '3, 4! Hop is on 4.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  /* review of K-M1: see how many at a glance (a full frame row) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = G1M.count(4, 'Warm-up! How many? Look fast.', 'One row of 4: <b>4</b>.'); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, next(4), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: start anywhere', run: function (sc) {
    G4.worked(sc, 'Start on <em>5</em>. Count on.', [BG('5'), BG('5, 6'), BG('5, 6, 7')],
      ['Hop is on 5.', 'One hop: 6.', 'Two hops: 7.'], 'Say the next number for each hop.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: count back', run: function (sc) {
    G4.worked(sc, 'Count <em>back</em> from 10.', [BG('10'), BG('10, 9'), BG('10, 9, 8')],
      ['Hop is on 10.', 'Back one: 9.', 'Back one more: 8.'], 'Going back, the numbers get smaller.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: every number', run: function (sc) {
    G4.worked(sc, 'Say <em>every</em> number.', [BG('6, 7, 8'), BG('6, 7, <s style="color:#e0452b">9</s>'), BG('6, 7, 8, 9')],
      ['6, 7, 8.', 'Not 6, 7, 9! 8 was skipped.', 'Every number, one by one.'], 'Never skip a number.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap where each hop lands.', false];
    var it = on(6, 3); it.pay = '7, 8, 9!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Say every number.', true];
    PV.ask(sc, { kind: 'who', say: 'Count on from 3. Who\'s right?', show: BG('3, ?, ?, ?'),
      opts: [{ name: 'Dovid', say: '3, 4, 5, 6.', pic: PIC.dovid }, { name: 'Eli', say: '3, 4, 6, 7.', pic: PIC.eli }, { name: 'Avi', say: '3, 3, 4, 5.', pic: PIC.avi }], right: 0,
      why: '3, 4, 5, 6. Eli skipped 5. Avi said 3 two times.', pay: 'Dovid said every number!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Going back, the numbers get smaller.', true]; PV.ask(sc, back(10, 3), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which number goes between them?', true]; PV.ask(sc, gap(6), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* Hop's five hops: each one different */
  var BIG = [function () { var it = on(1, 3, 'Hop 1: from 1, count 3 hops.'); it.pay = 'Hop is on 4!'; return it; },
    function () { var it = on(5, 4, 'Hop 2: from 5, count 4 hops.'); it.pay = 'Hop is on 9!'; return it; },
    function () { var it = back(10, 2, 'Hop 3: from 10, count back 2.'); it.pay = 'Hop is on 8!'; return it; },
    function () { var it = gap(7); it.say = 'Hop 4: which tile is missing?'; it.pay = '7!'; return it; },
    function () { var it = on(7, 3, 'Hop 5: from 7, hop to 10.'); it.pay = 'Hop made it to 10!'; return it; }], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Hop\'s five hops', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Count Hop\'s five hops.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Hop ' + (bi + 1), slip: String(it.n != null ? it.n : (it.from + it.by)) }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  /* What went wrong? Eli skips a number or says one two times, at random */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var a = R(3, 6), skip = R(0, 1) === 1, said = skip ? [a, a + 1, a + 3] : [a, a + 1, a + 1, a + 2];
    PV.ask(sc, { kind: 'pick', say: 'Eli counted from ' + a + '. What went wrong?', show: G4.oopsShow(PIC.eli, 'Eli', said.join(', ')),
      opts: ['He skipped a number.', 'He said a number two times.', 'Nothing. It is right.'], right: skip ? 0 : 1, n: skip ? 'skipped' : 'twice',
      why: skip ? 'After ' + (a + 1) + ' comes ' + (a + 2) + '. Eli skipped it.' : 'Eli said ' + (a + 1) + ' two times.', pay: skip ? 'He skipped ' + (a + 2) + '!' : 'Two times!' }, 'learn', function () {
      PV.ask(sc, on(a, 3, 'Now you. From ' + a + ', count 3 hops.'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(2, 5);
    G4.mixed(sc, [
      G1M.count(n, 'How many? Look fast.', 'It is <b>' + n + '</b>.'),
      I.g(),
      I.n(),
      I.o()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count <em>to 10</em> from any number!', pic: PIC.end, alt: PIC.endAlt, title: 'Hop\'s hops', home: 'Count to 10 from 4. Then back from 10.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-say10', skill: 'I can count to 10 from any number.', builds: 'Level K, see how many, 1 to 5', grower: { label: 'Hops', slots: 30 }, hear: true, screens: S }); });
})();
