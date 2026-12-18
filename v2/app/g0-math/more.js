/* v2/app/g0-math/more.js: Level K Math, Lesson 4: more and less, to 20 (MATH.NUM.L01.04; her "10-20+ kg math" book order: larger or smaller).
   I can find the biggest and the smallest number. Builds on Level K, Lesson 2 (after and before: later on the path is bigger).
   Story: the snack stand; boxes of plums. Later on the number path = more. The mistake taught head-on: 12 is more than 9 (a full ten), even though 9 looks big.
   Kinds: compare (3 numbers), pick with frames, who, tenf (+1 / -1 in the big moment). Big moment: five boxes, one more or one less. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, F = G1M.frames;
  var PIC = { scene: '/pics/g1-snack-p7.webp', alt: 'A crowd of laughing boys pet Hop and share plums and challah at the stand while Abba, Zeidy and Pita laugh along',
    cover: '/pics/g1-snack-p2.webp', coverAlt: 'One boy holds up a big plum and the other holds a warm bun at their snack stand',
    end: '/pics/g1-snack-p6.webp', endAlt: 'Three running boys turn back to the snack stand, where Abba and Zeidy are smiling and Hop sits on the counter',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var PATH = function (from, to, mark) { var h = ''; for (var v = from; v <= to; v++) h += '<span class="hcc' + (mark.indexOf(v) >= 0 ? ' on' : '') + '" style="display:grid;place-items:center">' + v + '</span>';
    return '<div class="hchart" style="max-width:520px;grid-template-columns:repeat(' + (to - from + 1) + ',1fr)">' + h + '</div>'; };
  /* three different numbers from lo..hi */
  var three = function (lo, hi) { var a = []; while (a.length < 3) { var v = R(lo, hi); if (a.indexOf(v) < 0) a.push(v); } return a; };
  var whyB = function (a) { var m = Math.max.apply(null, a); return '<b>' + m + '</b> comes last on the number path. It is the most.'; };
  var whyS = function (a) { var m = Math.min.apply(null, a); return '<b>' + m + '</b> comes first on the number path. It is the least.'; };
  var big3 = function (a) { a = a || three(1, 20); return { kind: 'compare', say: 'Tap the biggest number.', opts: a, right: a.indexOf(Math.max.apply(null, a)), n: String(Math.max.apply(null, a)), short: 'biggest ' + a.join(' '), why: whyB(a) }; };
  var small3 = function (a) { a = a || three(1, 20); return { kind: 'compare', say: 'Tap the smallest number.', opts: a, right: a.indexOf(Math.min.apply(null, a)), n: String(Math.min.apply(null, a)), short: 'smallest ' + a.join(' '), why: whyS(a) }; };
  /* one-digit against teen numbers: 9 looks big, 12 is more */
  var trap = function () { var a = [R(6, 9), R(11, 13), R(2, 5)]; return big3(a.sort(function () { return Math.random() - .5; })); };
  /* which box has the most / the fewest plums? three sets of frames */
  var boxes = function (most) { var a = three(8, 19), t = most ? Math.max.apply(null, a) : Math.min.apply(null, a);
    var opts = a.map(function (v) { return '<div style="zoom:.55">' + F(v) + '</div>'; });
    return { kind: 'pick', keep: true, say: most ? 'Which box has the most plums?' : 'Which box has the fewest plums?', opts: opts, right: a.indexOf(t), n: String(t), short: (most ? 'most box ' : 'fewest box ') + a.join(' '),
      why: 'Count each box: ' + a.join(', ') + '. <b>' + t + '</b> is the ' + (most ? 'most' : 'fewest') + '.' }; };
  var I = { b: function () { return big3(); }, s: function () { return small3(); }, bt: function () { return big3(three(11, 20)); }, st: function () { return small3(three(11, 20)); },
    t: trap, bm: function () { return boxes(true); }, bf: function () { return boxes(false); } };
  var LEVELS = [
    { name: 'Level 1: count the boxes', n: 3, gen: function (k) { return [I.bm, I.bf, I.bm][k](); } },
    { name: 'Level 2: the biggest number', n: 3, gen: function (k) { return [I.b, I.t, I.bt][k](); } },
    { name: 'Level 3: the smallest number', n: 3, gen: function (k) { return [I.s, I.st, I.t][k](); } }
  ];
  var checkSet = function () { return [I.bm(), I.bt(), I.s(), I.t(), I.st(), I.bf()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The snack stand', run: function (sc) {
    PV.show(sc, STAGE.say('The snack stand is <em>busy</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Each box has plums.</p><p>Which box has more?</p></div></div>' + '<div class="hpoint"><span>The point</span>' + PATH(12, 18, [13, 17]) + BG('17 is more than 13') + '</div>');
    PV.next('Let\'s look');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The snack stand', run: function (sc) {
    var it = boxes(true); it.pay = 'That box has the most!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 15, max: 2, say: 'Warm-up! What comes right after 14?', show: BG('14, ?'), short: 'after 14', why: 'After 14 comes <b>15</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, max: 2, say: 'Warm-up! What number is missing?', show: BG('11, ?, 13'), short: 'gap 11 13', why: '11, <b>12</b>, 13.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: later is more', run: function (sc) {
    G4.worked(sc, 'Which is <em>more</em>: 16 or 13?', [PATH(11, 18, [13, 16]), PATH(11, 18, [16]) + BG('16'), BG('16 is more')],
      ['Find 13 and 16 on the path.', '16 comes later.', 'Later on the path is more.'], 'Later on the path is more. Earlier is less.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the full ten', run: function (sc) {
    G4.worked(sc, 'Which is more: <em>9</em> or <em>12</em>?', [F(9) + BG('9'), F(12) + BG('12'), BG('12 is more')],
      ['9 does not fill one frame.', '12 fills a frame and 2 more.', '9 looks big, but 12 is more.'], 'A number with a full ten is more than 9.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: three numbers', run: function (sc) {
    G4.worked(sc, 'Find the <em>biggest</em>: 14, 19, 11.', [PATH(11, 19, [11, 14, 19]), PATH(11, 19, [19]) + BG('19'), PATH(11, 19, [11]) + BG('11')],
      ['Find all three on the path.', 'The last one is the biggest: 19.', 'The first one is the smallest: 11.'], 'Biggest: the last on the path. Smallest: the first.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which comes last on the path?', false];
    var it = big3([15, 18, 12]); it.pay = '18!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Does it have a full ten?', true];
    PV.ask(sc, { kind: 'who', say: '8 or 11: which is more? Who\'s right?', show: '<div class="g1-sum"><div class="g1-hand"><i>8</i>' + F(8) + '</div><b>or</b><div class="g1-hand"><i>11</i>' + F(11) + '</div></div>',
      opts: [{ name: 'Avi', say: '11 is more.', pic: PIC.avi }, { name: 'Eli', say: '8 is more.', pic: PIC.eli }, { name: 'Dovid', say: 'They are the same.', pic: PIC.dovid }], right: 0,
      why: '11 is a full ten and 1 more. 8 is not even a full ten. <b>11</b> is more. Dovid did not count.', pay: 'Avi saw the full ten!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which comes first on the path?', true]; PV.ask(sc, small3([17, 14, 20]), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which one has a full ten?', true]; PV.ask(sc, big3([9, 14, 6]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five boxes: one more or one less plum */
  var ORD = [[13, 1], [16, -1], [10, 1], [19, 1], [12, -1]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Fill the boxes', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five boxes for the stand.'); window.__big = { ask: true }; STAGE.item();
    var it = o[1] > 0 ? G1M.add(o[0], 1, 'Box ' + (oi + 1) + ': put 1 more plum. How many?', '1 more than ' + o[0] + ' is <b>' + (o[0] + 1) + '</b>.')
      : G1M.take(o[0], 1, 'Box ' + (oi + 1) + ': take 1 plum. How many?', '1 less than ' + o[0] + ' is <b>' + (o[0] - 1) + '</b>.');
    it.cells = 20; it.pay = (o[0] + o[1]) + (o[1] > 0 ? ' is 1 more!' : ' is 1 less!');
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Box ' + (oi + 1), slip: o[0] + (o[1] > 0 ? ' and 1 more: ' : ' take 1: ') + (o[0] + o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli picked the biggest. What went wrong?', show: BG('7, 15, 10') + G4.oopsShow(PIC.eli, 'Eli', '7'),
      opts: ['15 is the biggest.', 'Nothing. It is right.', '10 is the biggest.'], right: 0, n: '15',
      why: '7 does not fill a frame. 15 comes last on the path: <b>15</b>.', pay: '15 is the biggest!' }, 'learn', function () {
      PV.ask(sc, big3([7, 15, 10]), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(11, 19), m = R(11, 18), g = R(11, 18);
    G4.mixed(sc, [
      (function () { var it = G1M.count(n, 'How many?', '10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'); it.cells = 20; return it; })(),
      { kind: 'pad', n: m + 1, max: 2, say: 'What comes right after ' + m + '?', show: BG(m + ', ?'), short: 'after ' + m, why: 'After ' + m + ' comes <b>' + (m + 1) + '</b>.' },
      { kind: 'pad', n: g + 1, max: 2, say: 'What number is missing?', show: BG(g + ', ?, ' + (g + 2)), short: 'gap ' + g, why: g + ', <b>' + (g + 1) + '</b>, ' + (g + 2) + '.' },
      I.b()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can find the <em>biggest</em> and the <em>smallest</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The snack stand', home: 'Which is more: 13 apples or 9 apples?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-more', skill: 'I can find the biggest and the smallest number.', builds: 'Level K, Lesson 2: after and before', grower: { label: 'Plums', slots: 40 }, hear: true, screens: S }); });
})();
