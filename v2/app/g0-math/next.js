/* v2/app/g0-math/next.js: Level K Math, Lesson 2: what comes next, what comes before, to 20 (MATH.NUM.L01.06; her "10-20+ kg math" book order: what comes next/before).
   I can say the number after and the number before. Builds on Level K, Lesson 1 (numbers 11 to 20).
   Story: the bell path, stones 1 to 20. After = one step on; before = one step back. The mistake taught head-on: after 19 comes 20, not 10.
   Kinds: hchart (seq, j = 1 or -1, a 1-20 path), pad, pick, who. Big moment: five steps to the bell. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g1-ding-p3.webp', alt: 'Shmuli and Eli stand puzzled under the bell, while Pita grazes nearby and Hop hides behind the post',
    cover: '/pics/g1-ding-p2.webp', coverAlt: 'Shmuli and Eli race happily toward the swinging bell on its post',
    end: '/pics/g1-ding-p6.webp', endAlt: 'Shmuli stands with his hands on his hips and Eli thinks, while Hop peeks over the fence',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* a short path to look at: from..to, n blue, mark gold */
  var PATH = function (from, to, n, mark) { var h = ''; for (var v = from; v <= to; v++) h += '<span class="hcc' + (v === n ? ' shown' : v === mark ? ' on' : '') + '" style="display:grid;place-items:center">' + v + '</span>';
    return '<div class="hchart" style="max-width:440px;grid-template-columns:repeat(' + (to - from + 1) + ',1fr)">' + h + '</div>'; };
  /* 'right after' / 'right before' (review g0-math-a-rev4: 14 also comes after 12, so the ask names the very next one) */
  var whyA = function (n) { return 'One step on. Right after ' + n + ' comes <b>' + (n + 1) + '</b>.'; };
  var whyB = function (n) { return 'One step back. Right before ' + n + ' comes <b>' + (n - 1) + '</b>.'; };
  var path = function (n, j, say) { return { kind: 'hchart', mode: 'seq', max: 20, shown: [n], j: j, need: 1, n: n + j, line: j > 0 ? 'One step on.' : 'One step back.',
    say: say || 'Tap the number right ' + (j > 0 ? 'after ' : 'before ') + n + '.', short: (j > 0 ? 'after ' : 'before ') + n, why: j > 0 ? whyA(n) : whyB(n) }; };
  var pad = function (n, j) { return { kind: 'pad', n: n + j, max: 2, say: 'What comes right ' + (j > 0 ? 'after ' : 'before ') + n + '?', show: BG(j > 0 ? n + ', ?' : '?, ' + n), short: (j > 0 ? 'pad after ' : 'pad before ') + n, why: j > 0 ? whyA(n) : whyB(n) }; };
  /* between: the one number in the middle */
  var betw = function (n) { return { kind: 'pad', n: n, max: 2, say: 'What number is in the middle?', show: BG((n - 1) + ', ?, ' + (n + 1)), short: 'between ' + (n - 1) + ' ' + (n + 1), why: (n - 1) + ', <b>' + n + '</b>, ' + (n + 1) + '. One step on from ' + (n - 1) + '.' }; };
  /* which comes right before / right after? the right one, the other way, and two steps on one side or the other
     (so the right one is the middle half the time and the end half the time: MISTAKES 3e) */
  var pick = function (n, j) { var x = Math.random() < 0.5 ? n + 2 * j : n - 2 * j; if (x > 20) x = 2 * n - x;   /* never past the 20 stones (fix4-a-3g note) */
    var o = n - j > 20 ? n + 3 * j : n - j;   /* never a number past the 20 stones as the other-way choice (fix4-a-3g note: 21 for 'right before 20') */
    var opts = [n + j, o, x].map(String);
    return G4.shuf({ kind: 'pick', say: 'Which comes right ' + (j > 0 ? 'after ' : 'before ') + n + '?', show: BG(String(n)), opts: opts, right: 0, n: opts[0], short: (j > 0 ? 'which after ' : 'which before ') + n, why: j > 0 ? whyA(n) : whyB(n) }); };
  /* count on: tap the next 3 */
  var on3 = function (n) { return { kind: 'hchart', mode: 'seq', max: 20, shown: [n], j: 1, need: 3, n: n + 3, line: 'Tap the next 3.', say: 'Start at ' + n + '. Tap the next 3 numbers.', short: 'next 3 from ' + n, why: n + ', <b>' + (n + 1) + ', ' + (n + 2) + ', ' + (n + 3) + '</b>.' }; };
  var I = { a: function () { return path(R(9, 19), 1); }, b: function () { return path(R(11, 20), -1); },
    pa: function () { return pad(R(10, 19), 1); }, pb: function () { return pad(R(11, 20), -1); },
    ka: function () { return pick(R(11, 17), 1); }, kb: function () { return pick(R(13, 19), -1); },
    m: function () { return betw(R(11, 19)); }, c: function () { return on3(R(10, 17)); } };
  var LEVELS = [
    { name: 'Level 1: on the path', n: 3, gen: function (k) { return [I.a, I.b, I.c][k](); } },
    { name: 'Level 2: after and before', n: 3, gen: function (k) { return [I.ka, I.kb, I.b][k](); } },
    { name: 'Level 3: no path', n: 3, gen: function (k) { return [I.pa, I.pb, I.m][k](); } }
  ];
  var checkSet = function () { return [I.ka(), I.b(), I.pa(), I.kb(), I.m(), I.c()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The bell path', run: function (sc) {
    PV.show(sc, STAGE.say('Walk the path to the <em>bell</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The stones go 1 to 20.</p><p>Step on: the next number.</p><p>Step back: the one before.</p></div></div>' + '<div class="hpoint"><span>The point</span>' + PATH(12, 16, 14) + BG('13, 14, 15') + '</div>');
    PV.next('Let\'s walk');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The bell path', run: function (sc) {
    var it = path(11, 1, 'Eli is on 11. Tap the next stone.'); it.pay = '12! One step on.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = G1M.count(15, 'Warm-up! How many?', '10 and 5 more make <b>15</b>.'); it.cells = 20; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Warm-up! What comes right after 7?', show: BG('6, 7, ?'), short: 'after 7', why: 'After 7 comes <b>8</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: after', run: function (sc) {
    G4.worked(sc, 'What comes right <em>after</em> 14?', [PATH(12, 16, 14) + BG('14'), PATH(12, 16, 14, 15) + BG('15'), BG('14, 15')],
      ['Find 14.', 'One step on: 15.', 'Right after 14 comes 15.'], 'Right after: one step on.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: before', run: function (sc) {
    G4.worked(sc, 'What comes right <em>before</em> 17?', [PATH(15, 19, 17) + BG('17'), PATH(15, 19, 17, 16) + BG('16'), BG('16, 17')],
      ['Find 17.', 'One step back: 16.', 'Right before 17 comes 16.'], 'Right before: one step back.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: after 19', run: function (sc) {
    G4.worked(sc, 'What comes right after <em>19</em>?', [PATH(16, 20, 19) + BG('19'), PATH(16, 20, 19, 20) + BG('20'), BG('<s style="color:#e0452b">10</s>')],
      ['Find 19.', 'One step on: 20.', 'Not 10! 20 is two full tens.'], 'Right after 19 comes 20.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One step on.', false];
    var it = path(16, 1); it.pay = '17!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Before is one step back.', true];
    PV.ask(sc, { kind: 'who', say: 'What comes right before 13? Who\'s right?', show: PATH(11, 15, 13),
      opts: [{ name: 'Eli', say: 'It is 14.', pic: PIC.eli }, { name: 'Dovid', say: 'It is 12.', pic: PIC.dovid }, { name: 'Avi', say: 'It is 13.', pic: PIC.avi }], right: 1,
      why: 'One step back from 13 is <b>12</b>. 14 comes after. Avi said 13 again.', pay: 'Dovid stepped back!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One step back.', true]; PV.ask(sc, path(18, -1), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count: 10, 11 ...', true]; PV.ask(sc, betw(11), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five steps to the bell */
  var ORD = [[12, 1, 'Step 1: Shmuli is on 12. Step on!'], [15, -1, 'Step 2: Shmuli is on 15. Step back.'], [16, 1, 'Step 3: Eli is on 16. Step on!'], [18, 1, 'Step 4: 18. Step on!'], [19, 1, 'Step 5: 19. Step on to the bell!']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'To the bell', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five steps to the bell.'); window.__big = { ask: true }; STAGE.item();
    var it = path(o[0], o[1], o[2]); it.pay = (o[0] + o[1]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Step ' + (oi + 1), slip: (o[1] > 0 ? 'after ' : 'before ') + o[0] + ': ' + (o[0] + o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli wrote this. What went wrong?', show: G4.oopsShow(PIC.eli, 'Eli', '18, 19, 10'),
      opts: ['Right after 19 comes 20.', 'Nothing. It is right.', 'Right after 19 comes 18.'], right: 0, n: '20 not 10',
      why: '18, 19, <b>20</b>. 10 is way back.', pay: 'Right after 19 comes 20!' }, 'learn', function () {
      PV.ask(sc, pad(19, 1), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(11, 19), b = R(1, 3), c = R(2, 5);
    G4.mixed(sc, [
      (function () { var it = G1M.count(n, 'How many?', '10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'); it.cells = 20; return it; })(),
      G1M.add(c, b, 'Put ' + b + ' more. How many?'),
      { kind: 'pad', n: 10 + b, max: 2, say: 'What number is it?', show: BG('10 and ' + b), short: '10 and ' + b, why: '10 and ' + b + ' is <b>' + (10 + b) + '</b>.' },
      I.pa()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can say what comes <em>after</em> and <em>before</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The bell path', home: 'Count from 11 to 20 out loud.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-next', skill: 'I can say the number after and before.', builds: 'Level K, Lesson 1: numbers 11 to 20', grower: { label: 'Stones', slots: 40 }, hear: true, screens: S }); });
})();
