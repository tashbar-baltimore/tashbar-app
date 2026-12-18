/* v2/app/g0-math/long.js: Level K Math, Lesson 11: longer and shorter (MATH.MEAS.L01.01 "Longer or shorter"; the Level K skill map in order).
   I can find the longest and the shortest. Builds on Level K, Lesson 4 (more and less).
   Story: Pita's ropes. Line up the ends at the start, then look at the other end. The mistake taught head-on: a rope that starts further on is not longer just because it ends further on.
   Kinds: pick with ropes (longest, shortest, ends not lined up), units (cubes under the rope, how many long), who. Big moment: five ropes, measured in cubes.
   Ropes and cubes are diagrams, like the ten frames (the pictures come from art/). Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd;
  var PIC = { scene: '/pics/g1-pita-p2.webp', alt: 'Pita rolls on her back in the mud with a big grin and mud flying, while Hop peeks from a bucket',
    cover: '/pics/g1-pita-p4.webp', coverAlt: 'Shmuli and Eli pull hard on Pita\'s red rope while Pita sits still in the mud',
    end: '/pics/g1-pita-p7.webp', endAlt: 'Shmuli sits covered in mud in the puddle, smiling, while Pita eats the fig',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var COL = ['#c0392b', '#2e6fb5', '#2e8b57'];
  /* a rope len units long, starting off units in; 1 unit = 9% of the row */
  var ROPE = function (len, off, c) { return '<div style="height:26px;display:flex;align-items:center"><span style="display:block;height:14px;border-radius:7px;background:' + (c || COL[0]) + ';margin-left:' + (off || 0) * 9 + '%;width:' + len * 9 + '%"></span></div>'; };
  var three = function () { var a = []; while (a.length < 3) { var v = R(3, 9); if (a.indexOf(v) < 0) a.push(v); } return a; };
  var pickRope = function (most, lens, offs, say) { lens = lens || three(); offs = offs || [0, 0, 0];
    var t = most ? Math.max.apply(null, lens) : Math.min.apply(null, lens), opts = lens.map(function (l, i) { return '<div style="width:100%;min-width:200px">' + ROPE(l, offs[i], COL[i]) + '</div>'; });
    return { kind: 'pick', keep: true, say: say || (most ? 'Tap the longest rope.' : 'Tap the shortest rope.'), opts: opts, right: lens.indexOf(t), n: String(t), short: (most ? 'longest ' : 'shortest ') + lens.join(' ') + ' / ' + offs.join(''),
      why: (offs.join('') !== '000' ? 'Line up the ends first. ' : 'The ends are lined up. ') + 'The ' + (most ? 'longest' : 'shortest') + ' rope goes ' + (most ? 'furthest' : 'least far') + ' from its start.' }; };
  /* ends not lined up: the longest rope starts at 0; a shorter one starts far in, so its end looks further on */
  var trap = function () { var L = R(6, 7), s = L - R(2, 3), o = L - s + R(1, 2), m = 2;   /* the shifted rope ends 1-2 past the longest */ var lens = [L, s, m], offs = [0, o, 0];
    var p = [0, 1, 2].sort(function () { return Math.random() - .5; });
    return pickRope(true, p.map(function (i) { return lens[i]; }), p.map(function (i) { return offs[i]; })); };
  var cubes = function (n, say) { n = n || R(3, 8); return { kind: 'units', n: n, color: COL[R(0, 2)], say: say || 'Put cubes under the rope. How long?', short: 'rope ' + n, why: 'Cubes end to end, no gaps: <b>' + n + ' cubes</b> long.' }; };
  var I = { l: function () { return pickRope(true); }, s: function () { return pickRope(false); }, t: trap, c: function () { return cubes(); } };
  var LEVELS = [
    { name: 'Level 1: the longest', n: 3, gen: function (k) { return [I.l, I.s, I.l][k](); } },
    { name: 'Level 2: line up the ends', n: 3, gen: function (k) { return [I.t, I.s, I.t][k](); } },
    { name: 'Level 3: count the cubes', n: 3, gen: function (k) { return [I.c, I.c, I.t][k](); } }
  ];
  var checkSet = function () { return [I.l(), I.c(), I.t(), I.s(), I.c(), I.t()]; };
  var S = [], box = { stars: 1 };
  var WHITE = function (h) { return '<div style="background:#fff;border-radius:12px;padding:10px 14px;max-width:460px;margin:0 auto">' + h + '</div>'; };
  S.push({ id: 'hook', sec: 'warm', label: 'Pita\'s ropes', run: function (sc) {
    PV.show(sc, STAGE.say('Pita is stuck in the <em>mud</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>We need a long rope.</p><p>Which rope is longest?</p></div></div>' + '<div class="hpoint"><span>The point</span>' + WHITE(ROPE(8, 0, COL[0]) + ROPE(5, 0, COL[1])) + '<div class="num" style="text-align:center;font-size:36px">Line up the ends. Look at the other end.</div></div>');
    PV.next('Let\'s look');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Pita\'s ropes', run: function (sc) {
    var it = pickRope(true, [4, 9, 6]); it.pay = 'That is the longest rope!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'compare', say: 'Warm-up! Tap the biggest number.', opts: [6, 3, 8], right: 2, n: '8', short: 'biggest 6 3 8', why: '<b>8</b> comes last on the path.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.count(7, 'Warm-up! How many?', 'Count them: <b>7</b>.'), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: longer', run: function (sc) {
    G4.worked(sc, 'Which rope is <em>longer</em>?', [WHITE(ROPE(7, 0, COL[0]) + ROPE(4, 0, COL[1])), WHITE(ROPE(7, 0, COL[0])), WHITE(ROPE(4, 0, COL[1]))],
      ['The ends line up on the left.', 'The red rope goes further: longer.', 'The blue rope stops first: shorter.'], 'Line up the ends. The one that goes further is longer.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: line up the ends', run: function (sc) {
    G4.worked(sc, 'Careful! The ends are <em>not</em> lined up.', [WHITE(ROPE(6, 0, COL[0]) + ROPE(4, 4, COL[1])), WHITE(ROPE(6, 0, COL[0]) + ROPE(4, 0, COL[1])), WHITE(ROPE(6, 0, COL[0]))],
      ['Blue ends further on. Is it longer?', 'Slide blue back to the start.', 'Now we see: red is longer.'], 'Always line up the ends first.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: count cubes', run: function (sc) {
    G4.worked(sc, 'How long? Count <em>cubes</em>.', [WHITE(ROPE(5, 0, COL[2])), WHITE(ROPE(5, 0, COL[2]) + '<div style="display:flex;gap:0">' + '<span style="width:9%;height:22px;background:#f2b84b;border:1px solid #a87a1c;box-sizing:border-box"></span>'.repeat(5) + '</div>'), G1M.big('5 cubes long')],
      ['A rope.', 'Put cubes under it, end to end.', 'Count: 5 cubes long.'], 'Cubes touch. No gaps. Start at the end.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which stops first?', false]; PV.ask(sc, pickRope(false, [8, 3, 6]), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Line up the ends first.', true];
    PV.ask(sc, { kind: 'who', say: 'Which rope is longer? Who\'s right?', show: WHITE(ROPE(6, 0, COL[0]) + ROPE(3, 5, COL[1])),
      opts: [{ name: 'Eli', say: 'Blue is longer.', pic: PIC.eli }, { name: 'Dovid', say: 'They are the same.', pic: PIC.dovid }, { name: 'Avi', say: 'Red is longer.', pic: PIC.avi }], right: 2,
      why: 'Slide blue to the start: it is short. <b>Red</b> is longer. Dovid did not line up the ends.', pay: 'Avi lined up the ends!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add a cube until it matches.', true]; PV.ask(sc, cubes(4), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Line up the ends in your head.', true]; PV.ask(sc, pickRope(true, [5, 7, 3], [3, 0, 0]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five ropes for Pita, measured in cubes */
  var ORD = [3, 6, 8, 5, 9], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Ropes for Pita', run: function bigRun(sc) {
    var n = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Measure five ropes for Pita.'); window.__big = { ask: true }; STAGE.item();
    var it = cubes(n, 'Rope ' + (oi + 1) + ': how many cubes long?'); it.pay = n + ' cubes long!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Rope ' + (oi + 1), slip: n + ' cubes' }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli picked blue as longest. What went wrong?', show: WHITE(ROPE(7, 0, COL[0]) + ROPE(3, 6, COL[1])) + G4.oopsShow(PIC.eli, 'Eli', 'Blue!'),
      opts: ['He did not line up the ends.', 'Nothing. It is right.', 'He counted the cubes.'], right: 0, n: 'ends',
      why: 'Blue starts far in. Line up the ends: <b>red</b> is longer.', pay: 'Line up the ends!' }, 'learn', function () {
      PV.ask(sc, pickRope(true, [7, 3, 5], [0, 6, 0]), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(11, 19), a = R(1, 9), s = R(2, 8) * 10;
    G4.mixed(sc, [
      (function () { var it = G1M.count(n, 'How many?', '10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'); it.cells = 20; return it; })(),
      { kind: 'pad', n: 10 - a, max: 2, say: 'What makes 10?', show: G1M.frames(a) + G1M.big(a + ' and ? make 10'), short: 'friend ' + a, why: a + ' and <b>' + (10 - a) + '</b> make 10.' },
      { kind: 'pad', n: s + 10, max: 3, say: 'Count by tens. What comes next?', show: G1M.big(s + ', ?'), short: 'tens after ' + s, why: 'By tens: ' + s + ', <b>' + (s + 10) + '</b>.' },
      I.l()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can find the <em>longest</em> and the <em>shortest</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Pita\'s ropes', home: 'Find two spoons. Line up the ends. Which is longer?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-long', skill: 'I can find the longest and the shortest.', builds: 'Level K, Lesson 4: more and less', grower: { label: 'Ropes', slots: 40 }, hear: true, screens: S }); });
})();
