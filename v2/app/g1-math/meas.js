/* v2/app/g1-math/meas.js: Level 1 Math, Lesson 22: measure with cubes (MATH.MEAS.L02.01 measure with units; the Grade 2 practice-book order: measure length, before inches and feet at Level 2, g2-math/len1).
   I can measure with cubes. Builds on Lesson 3 (count and color to 20) and Lesson 16 (compare numbers).
   Story: Pita's ropes; Pita sits in the mud and Shmuli and Eli need a rope long enough to pull him out.
   Model: a rope with cubes laid under it end to end (units kind: + 1 cube until the end, then write how many).
   The mistake taught head-on: gaps between the cubes (or starting past the end) give the wrong count.
   Big moment: five ropes, he measures each one. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, NAMES = ['A', 'B', 'C'], COL = ['#a0522d', '#2e86c1', '#27ae60'];
  var PIC = { scene: '/pics/g1-pita-p4.webp', alt: 'Shmuli and Eli pull hard on Pita\'s red rope while Pita sits still in the mud',
    cover: '/pics/g1-pita-p3.webp', coverAlt: 'Zeidy stands at the edge of the mud with his hands on his hips while Pita keeps sitting',
    end: '/pics/g1-pita-p7.webp', endAlt: 'Shmuli sits covered in mud in the puddle, smiling, while Pita eats the fig',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* a rope drawn with its cubes (gap: cubes with spaces between, the mistake) */
  var ROPE = function (n, col, lab, cubes, gap) { var h = '';
    for (var k = 0; k < (cubes == null ? n : cubes); k++) h += '<span class="ucube"' + (gap ? ' style="margin-right:3.5%"' : '') + '></span>';
    return '<div class="umeas" style="margin:8px auto">' + (lab ? '<b style="font-size:22px">Rope ' + lab + '</b>' : '') + '<div class="urib" style="width:' + n * 9 + '%;background:' + (col || COL[0]) + '"></div><div class="ucubes">' + h + '</div></div>'; };
  var units = function (n, say, col) { return { kind: 'units', n: n, color: col, say: say || 'Lay cubes under the rope. How long?', short: 'rope ' + n, why: 'Cubes end to end, no gaps: <b>' + n + ' cubes</b> long.' }; };
  /* which rope is the longest? k = the place of the longest (each place is the answer in practice and the check: MISTAKES 47) */
  var longest = function (k, shortest) { var ls = []; while (ls.length < 3) { var v = R(3, 10); if (ls.indexOf(v) < 0) ls.push(v); }
    ls.sort(function (a, b) { return shortest ? a - b : b - a; }); var top = ls.shift(); ls.sort(function () { return Math.random() - .5; }); ls.splice(k, 0, top);
    var w = shortest ? 'shortest' : 'longest', opts = NAMES.map(function (x) { return 'Rope ' + x; });
    return { kind: 'pick', keep: true, say: 'Which rope is the <em>' + w + '</em>?', show: ls.map(function (v, i) { return ROPE(v, COL[i], NAMES[i]); }).join(''), opts: opts, right: k, n: opts[k], short: w + ' ' + ls.join(','),
      why: 'Count the cubes: ' + ls.map(function (v, i) { return NAMES[i] + ' is ' + v; }).join(', ') + '. <b>Rope ' + NAMES[k] + '</b> is the ' + w + '.' }; };
  var diff = function () { var a = R(6, 10), b = R(2, a - 2);
    return { kind: 'pad', n: a - b, max: 2, say: 'How many cubes longer is rope A?', show: ROPE(a, COL[0], 'A') + ROPE(b, COL[1], 'B'), short: a + ' − ' + b + ' cubes',
      why: 'A is ' + a + ' cubes. B is ' + b + '. ' + a + ' − ' + b + ' = <b>' + (a - b) + '</b> cubes longer.' }; };
  var I = { u: function () { return units(R(3, 10)); }, d: diff };
  var LEVELS = [
    { name: 'Level 1: lay the cubes', n: 4, gen: function (k) { return [I.u, I.u, function () { return longest(0); }, I.u][k](); } },
    { name: 'Level 2: compare ropes', n: 4, gen: function (k) { return [function () { return longest(1); }, I.u, function () { return longest(2, true); }, I.d][k](); } },
    { name: 'Level 3: how much longer', n: 4, gen: function (k) { return [I.d, function () { return longest(2); }, I.u, I.d][k](); } }
  ];
  var checkSet = function () { var o = [0, 1, 2].sort(function () { return Math.random() - .5; }); return [longest(o[0]), units(R(3, 10)), I.d(), longest(o[1], true), units(R(3, 10)), longest(o[2])]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Pita\'s rope', run: function (sc) {
    PV.show(sc, STAGE.say('Pita is stuck in the <em>mud</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli and Eli need a rope.</p><p>Is it long enough?</p><p>They measure it with cubes.</p></div></div>' +
      '<div class="hpoint"><span>The point</span>Lay cubes end to end, with no gaps. Count them.</div>');
    PV.next('Let\'s measure');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Pita\'s rope', run: function (sc) {
    var it = units(6, 'Lay cubes under the rope. Start at the left.'); it.pay = '6 cubes long!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'sign', a: 7, b: 9, n: '<', say: 'Warm-up! Tap the right sign.', short: '7 ? 9', why: '7 is less than 9. <b>7 &lt; 9</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3, max: 2, say: 'Warm-up! What is 8 − 5?', show: BG('8 − 5 = ?'), short: '8 − 5', why: '8 take away 5 leaves <b>3</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: end to end', run: function (sc) {
    G4.worked(sc, 'Measure with <em>cubes</em>.', [ROPE(7, COL[0], '', 0), ROPE(7, COL[0], '', 3), ROPE(7, COL[0], '', 7)],
      ['Start at the left end of the rope.', 'Lay the cubes end to end. No gaps.', 'Stop at the end. Count: 7 cubes.'], 'Start at the end, no gaps, no overlaps. Count the cubes.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: compare', run: function (sc) {
    G4.worked(sc, 'Which rope is <em>longer</em>?', [ROPE(8, COL[0], 'A') + ROPE(5, COL[1], 'B'), BG('8 cubes and 5 cubes'), BG('8 − 5 = 3')],
      ['Measure both ropes with cubes.', 'A is 8 cubes. B is 5. A is longer.', 'A is 3 cubes longer than B.'], 'More cubes means longer. Take away to find how much longer.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: gaps', run: function (sc) {
    G4.worked(sc, 'Why <em>no gaps</em>?', [ROPE(8, COL[0], '', 6, true), ROPE(8, COL[0], '', 8)],
      ['With gaps, only 6 cubes fit. That is wrong.', 'With no gaps, 8 cubes fit. The rope is 8 cubes.'], 'Gaps make the count too small. Cubes must touch.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add cubes until the end.', false];
    var it = units(9); it.pay = '9 cubes!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Look at the gaps.', true];
    PV.ask(sc, { kind: 'who', say: 'How long is this rope?', show: ROPE(7, COL[2], '', 5, true),
      opts: [{ name: 'Dovid', say: '5 cubes. I counted them.', pic: PIC.dovid }, { name: 'Eli', say: 'Not 5. The cubes have gaps.', pic: PIC.eli }, { name: 'Avi', say: '7 cubes. I see 7.', pic: PIC.avi }], right: 1,
      why: 'The cubes have gaps, so 5 is too small. With no gaps it is 7 cubes. Avi guessed. Count with no gaps to know.', pay: 'No gaps!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the cubes under each rope.', true]; PV.ask(sc, longest(1), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Take the short one from the long one.', true]; PV.ask(sc, diff(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five ropes for Pita */
  var ORD = [4, 8, 6, 10, 7], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five ropes', run: function bigRun(sc) {
    var n = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five ropes. Measure each one.'); window.__big = { ask: true }; STAGE.item();
    var it = units(n, 'Rope ' + (oi + 1) + ': lay the cubes.', COL[oi % 3]); it.pay = 'Rope ' + (oi + 1) + ' is ' + n + ' cubes!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Rope ' + (oi + 1), slip: n + ' cubes' }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid measured this. What went wrong?', show: ROPE(9, COL[1], '', 6, true) + G4.oopsShow(PIC.dovid, 'Dovid', 'It is 6 cubes.'),
      opts: ['He left gaps between the cubes.', 'Nothing. It is right.', 'He used too many cubes.'], right: 0, n: 'gaps',
      why: 'The cubes have gaps. With no gaps, 9 cubes fit.', pay: 'Cubes must touch!' }, 'learn', function () {
      PV.ask(sc, units(9, 'Fix it. Lay cubes with no gaps.', COL[1]), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(11, 18), b = R(2, 9), d = R(1, 3), n = R(0, 2), p = R(1, 4), cs = [];
    for (var i = 0; i < d; i++) cs.push('d'); for (i = 0; i < n; i++) cs.push('n'); for (i = 0; i < p; i++) cs.push('p');
    var tot = d * 10 + n * 5 + p, x = R(2, 8) * 10 + R(1, 9);
    G4.mixed(sc, [
      { kind: 'count', coins: cs, n: tot, say: 'How much money? Count on.', short: cs.join('') + ' = ' + tot, why: 'Biggest first. <b>' + tot + '¢</b>.' },
      { kind: 'story', say: 'Read it. Add or take away?', lines: ['Eli has ' + a + ' figs.', 'Pita eats ' + b + '.', 'How many are <b>left</b>?'], op: '-', a: a, b: b, n: a - b, whyOp: '"Left" means take away: −.', why: a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' },
      I.u(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: x - 10, max: 2, say: 'What is 10 less than ' + x + '?', show: BG(x + ' − 10 = ?'), short: x + ' − 10', why: 'One row up: the tens go down by 1. <b>' + (x - 10) + '</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can measure with <em>cubes</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Pita\'s rope', home: 'Measure a spoon with paper clips, end to end.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-meas', skill: 'I can measure with cubes.', builds: 'Level 1, Lesson 16: compare numbers', grower: { label: 'Cubes', slots: 40 }, screens: S }); });
})();
