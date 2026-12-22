/* v2/app/g0-math/miss.js: Level K Math, Lesson 3: missing numbers to 20 (MATH.NUM.L01.06; her "10-20+ kg math" book order: missing numbers to 20).
   I can find the missing number. Builds on Level K, Lesson 2 (after and before).
   Story: splash! Hop jumps on the ship in the tub and the number cards fall in the water. Look at the number before and after the gap.
   Kinds: pad (with a number row), pick, who. The mistake taught head-on: on a row that counts back, the missing number is one less, not one more.
   Big moment: put back five cards, in order. Shared pieces: g4.js, g1m.js, kworld.js.
   Seat MK-FIX (2026-12-22, S1 scene rule): the lesson lives in the K picnic world (kworld.js, like next and order10). Practice and check
   are acts on the rock path: one rock lost its number, he taps the number that goes there; on some paths the rocks count back
   (K.gap back: biggest on the left), so the mistake (counting on when the row counts back) is met in the scene itself.
   TEACH, PRACTICE, DEEPEN 1b: the game half (K Numbers: Number chart to 20, chart14.html?to=20) does the long practice.
   Teach it again, another way (L.reteach): count the rocks out loud with the duck, then tap the lost number. */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { scene: '/pics/g1-ship-p6.webp', alt: 'Hop jumps onto the tipping ship in the tub while Shmuli and Eli shout with their hands up',
    cover: '/pics/g1-ship-p5.webp', coverAlt: 'Shmuli puts a toy fish and Eli puts a yellow duck on a little red ship in the tub',
    end: '/pics/g1-ship-p8.webp', endAlt: 'Hop sleeps on a towel in the sun while Shmuli and Eli tiptoe away with the ship',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* a row of number cards; gap = index that shows ?, fill = put the number in gold */
  var ROW = function (a, step, len, gap, fill) { var h = '';
    for (var i = 0; i < len; i++) { var v = a + i * step, q = i === gap && !fill;
      h += '<span class="hcc' + (i === gap ? (fill ? ' on' : ' shown') : '') + '" style="display:grid;place-items:center;font-size:26px;min-height:54px">' + (q ? '?' : v) + '</span>'; }
    return '<div class="hchart" style="max-width:460px;grid-template-columns:repeat(' + len + ',1fr)">' + h + '</div>'; };
  var why = function (a, step, gap) { var v = a + gap * step;
    return step > 0 ? 'Count on: ' + (v - 1) + ', <b>' + v + '</b>, ' + (v + 1) + '.' : 'It counts back: ' + (v + 1) + ', <b>' + v + '</b>, ' + (v - 1) + '.'; };
  /* type the missing number; the gap is never the first or last card, so a number sits on each side */
  var gapPad = function (a, step, gap, say) { var v = a + gap * step;
    return { kind: 'pad', n: v, max: 2, say: say || 'What number is missing?', show: ROW(a, step, 5, gap), short: 'gap ' + a + (step > 0 ? 'up' : 'down') + gap, why: why(a, step, gap) }; };
  /* pick: the right one, one more and one less than it would be (on a row that counts back, one more is the slip) */
  var gapPick = function (a, step, gap) { var v = a + gap * step, sl = [[1, -1], [1, 2], [-1, -2]][Math.floor(Math.random() * 3)];   /* slips: the cards on each side, or two on one side, so the right card is not always the middle number (MISTAKES M3e) */
    if (v - 2 < 0) sl = [1, 2];
    var opts = [v, v + sl[0], v + sl[1]].map(String);
    return G4.shuf({ kind: 'pick', say: 'Which card goes in the gap?', show: ROW(a, step, 5, gap), opts: opts, right: 0, n: opts[0], short: 'pick gap ' + a + (step > 0 ? 'up' : 'down') + gap, why: why(a, step, gap) }); };
  var up = function () { return [R(8, 16), 1, R(1, 3)]; }, dn = function () { return [R(15, 20), -1, R(1, 3)]; };
  var I = { pu: function () { var g = up(); return gapPad(g[0], 1, g[2]); }, pd: function () { var g = dn(); return gapPad(g[0], -1, g[2]); },
    ku: function () { var g = up(); return gapPick(g[0], 1, g[2]); }, kd: function () { var g = dn(); return gapPick(g[0], -1, g[2]); } };
  /* acts on the rock path: rocks 1 to 10 or 11 to 20; one lost its number (never the first or last rock, so a number sits on each side) */
  var onV = function () { return R(0, 2) ? R(12, 19) : R(2, 9); }, backV = function () { return R(0, 2) ? R(12, 19) : R(2, 9); };
  var gOn = function () { var v = onV(); return K.gap(v, { say: 'One rock lost its number. Which number goes there?', short: 'path on ' + v }); };
  var gBack = function () { var v = backV(); return K.gap(v, { back: true, say: 'These rocks count back. One lost its number. Which one?', short: 'path back ' + v }); };
  var LEVELS = [
    { name: 'Level 1: counting on', n: 2, gen: function (k) { return [gOn, I.pu][k](); } },
    { name: 'Level 2: counting back', n: 2, gen: function (k) { return [gBack, gBack][k](); } },
    { name: 'Level 3: mixed paths', n: 2, gen: function (k) { return [gOn, gBack][R(0, 1)](); } }
  ];
  var checkSet = function () { return [gBack(), gOn(), I.kd(), gBack(), gOn(), gOn()]; };   /* starts with a path that counts back; 5 of 6 are on the path */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Oh no!', run: function (sc) {
    PV.show(sc, STAGE.say('Oh no! A rock lost its <em>number</em>!') + '<div class="runline">13 is before it. 15 is after it.</div>');
    K.path({ base: 11, hide: 14, duck: 13 }); PV.next('Let\'s find it');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Oh no!', run: function (sc) {
    var it = K.gap(14, { duck: 13, say: 'Which number goes on the lost rock?', short: 'hook 14' }); it.pay = '14! It goes between 13 and 15.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 17, max: 2, say: 'Warm-up! What comes right after 16?', show: G1M.big('16, ?'), short: 'after 16', why: 'After 16 comes <b>17</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 11, max: 2, say: 'Warm-up! What comes right before 12?', show: G1M.big('?, 12'), short: 'before 12', why: 'Before 12 comes <b>11</b>.' }, 'learn', PV.go); } });
  var p = function (o) { return function () { K.path(o); }; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: look both ways', run: function (sc) {
    K.watch(sc, 'Watch me find the <em>missing</em> number.', [
      { f: p({ base: 11, hide: 17 }), line: 'One rock lost its number.' },
      { f: p({ base: 11, hide: 17, duck: 16 }), line: 'Before it: 16. After it: 18.' },
      { f: p({ base: 11, duck: 17, hits: [17] }), line: 'One step on from 16: <b>17</b>.' }]);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: counting back', run: function (sc) {
    K.watch(sc, 'These rocks count <em>back</em>.', [
      { f: p({ base: 11, back: true, hide: 16 }), line: '20, 19, 18, 17: the numbers get smaller.' },
      { f: p({ base: 11, back: true, hide: 16, duck: 17 }), line: 'Before the lost rock: 17. After it: 15.' },
      { f: p({ base: 11, back: true, duck: 16, hits: [16] }), line: 'One less than 17: <b>16</b>. Not 18!' }]);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: check it', run: function (sc) {
    G4.worked(sc, '<em>Check</em> your number.', [ROW(11, 1, 5, 3), ROW(11, 1, 5, 3, true), G1M.big('11, 12, 13, 14, 15')],
      ['Before the gap: 13. So 14 goes in.', 'Put 14 in the gap.', 'Say the whole row. It counts on!'], 'Put it in. Say the row. Does it count right?');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The duck is on 11. What comes right after 11?', false];
    var it = K.gap(12, { duck: 11, say: 'One rock lost its number. Which number goes there?', short: 'we 12' }); it.pay = '12!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Does the row go up or down?', true];
    PV.ask(sc, { kind: 'who', say: 'What is missing? Who\'s right?', show: ROW(20, -1, 5, 2),
      opts: [{ name: 'Dovid', say: 'It is 18.', pic: PIC.dovid }, { name: 'Avi', say: 'It is 21.', pic: PIC.avi }, { name: 'Eli', say: 'It is 20.', pic: PIC.eli }], right: 0,
      why: 'The row counts back: 19, <b>18</b>, 17. 20 is already there. Avi counted up, not back.', pay: 'Dovid saw it go back!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['These rocks count back. Find 18. Say one less.', true]; PV.ask(sc, K.gap(17, { back: true, say: 'These rocks count back. Which number goes on the lost rock?', short: 'we back 17' }), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['What comes right after 14?', true]; PV.ask(sc, gapPad(14, 1, 1), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* put back five cards: 11 to 20 with five gaps, filled one by one */
  var GAPS = [1, 3, 4, 6, 8], gi = 0;
  var BIGROW = function (upto) { var h = '';
    for (var i = 0; i < 10; i++) { var v = 11 + i, k = GAPS.indexOf(i), q = k >= upto;
      h += '<span class="hcc' + (k === upto ? ' shown' : k >= 0 && !q ? ' on' : '') + '" style="display:grid;place-items:center;font-size:22px;min-height:48px">' + (q ? '?' : v) + '</span>'; }
    return '<div class="hchart" style="max-width:360px;grid-template-columns:repeat(5,1fr)">' + h + '</div>'; };
  S.push({ id: 'big', sec: 'build', label: 'Put the cards back', run: function bigRun(sc) {
    var g = GAPS[gi], v = 11 + g, hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Put back five cards.'); window.__big = { ask: true }; STAGE.item();
    var it = { kind: 'pad', n: v, max: 2, say: 'Card ' + (gi + 1) + ': what goes in the blue gap?', show: BIGROW(gi), short: 'big ' + v, why: 'Count on: ' + (v - 1) + ', <b>' + v + '</b>.', pay: v + ' is back!' };
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Card ' + (gi + 1), slip: String(v) }); gi++; if (gi < GAPS.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli filled the gap. What went wrong?', show: ROW(16, -1, 5, 2) + G4.oopsShow(PIC.eli, 'Eli', '15'),
      opts: ['The row counts back. It is 14.', 'Nothing. It is right.', 'It is 16.'], right: 0, n: 'counts back',
      why: '16, 15, <b>14</b>, 13. 15 is already there.', pay: 'It counts back!' }, 'learn', function () {
      PV.ask(sc, gapPad(16, -1, 2, 'Fix it. What number is missing?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(11, 19), b = R(1, 3), c = R(2, 5), m = R(11, 18);
    G4.mixed(sc, [
      (function () { var it = G1M.count(n, 'How many?', '10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'); it.cells = 20; return it; })(),
      G1M.add(c, b, 'Put ' + b + ' more. How many?'),
      { kind: 'pad', n: m + 1, max: 2, say: 'What comes right after ' + m + '?', show: G1M.big(m + ', ?'), short: 'after ' + m, why: 'After ' + m + ' comes <b>' + (m + 1) + '</b>.' },
      gOn()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can find the <em>missing</em> number!', pic: PIC.end, alt: PIC.endAlt, title: 'Splash!', home: 'Say 14, 15, 16. Which one did you skip?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): walk the duck along the rocks and say each number; the lost one is the number you say there */
  var reteach = function (sc, back) { var g = K.again(back);
    K.watch(sc, 'Let\'s walk with the duck.', [
      { f: p({ base: 1, hide: 6, duck: 3 }), line: 'Say each rock: 1, 2, 3.' },
      { f: p({ base: 1, hide: 6, duck: 5, hits: [4, 5] }), line: '4, 5 ... What do we say next?' },
      { f: p({ base: 1, duck: 6, hits: [4, 5, 6] }), line: 'We say 6! So the lost rock is <b>6</b>.' },
      { f: p({ base: 11, hide: 15, duck: 14 }), line: 'Big numbers too: 12, 13, 14, and then <b>15</b>.' }], function () {
      g.we(); PV.nextHint = ['Start at the first rock. Say each number. What do you say at the lost rock?', false];
      PV.ask(sc, K.gap(R(12, 18), { say: 'Say each rock. Which number goes on the lost rock?' }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, game: { game: 'k-numbers', skill: 'MATH.NUM.L01.06' }, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-miss', skill: 'I can find the missing number.', builds: 'Level K, Lesson 2: after and before', grower: { label: 'Rocks', slots: 40 }, hear: true, screens: S }); });
})();
