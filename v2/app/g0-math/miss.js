/* v2/app/g0-math/miss.js: Level K Math, Lesson 3: missing numbers to 20 (MATH.NUM.L01.06; her "10-20+ kg math" book order: missing numbers to 20).
   I can find the missing number. Builds on Level K, Lesson 2 (after and before).
   Story: splash! Hop jumps on the ship in the tub and the number cards fall in the water. Look at the number before and after the gap.
   Kinds: pad (with a number row), pick, who. The mistake taught head-on: on a row that counts back, the missing number is one less, not one more.
   Big moment: put back five cards, in order. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd;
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
  var LEVELS = [
    { name: 'Level 1: counting on', n: 3, gen: function (k) { return [I.ku, I.pu, I.pu][k](); } },
    { name: 'Level 2: counting back', n: 3, gen: function (k) { return [I.kd, I.pd, I.pu][k](); } },
    { name: 'Level 3: mixed rows', n: 3, gen: function (k) { return [I.pd, I.ku, I.kd][k](); } }
  ];
  var checkSet = function () { return [I.kd(), I.pu(), I.ku(), I.pd(), I.kd(), I.pu()]; };   /* starts with a row that counts back: the mixed review ends with one that counts on */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Splash!', run: function (sc) {
    PV.show(sc, STAGE.say('Splash! A <em>number</em> card fell in!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Hop jumped on the ship.</p><p>A card is missing.</p><p>Look before and after.</p></div></div>' + '<div class="hpoint"><span>The point</span>' + ROW(12, 1, 5, 2) + '<div class="num" style="text-align:center;font-size:40px">13 is before. 15 is after.</div></div>');
    PV.next('Let\'s find it');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Splash!', run: function (sc) {
    var it = gapPad(12, 1, 2, 'Which number fell in the water?'); it.pay = '14! It goes between 13 and 15.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 17, max: 2, say: 'Warm-up! What comes right after 16?', show: G1M.big('16, ?'), short: 'after 16', why: 'After 16 comes <b>17</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 11, max: 2, say: 'Warm-up! What comes right before 12?', show: G1M.big('?, 12'), short: 'before 12', why: 'Before 12 comes <b>11</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: look both ways', run: function (sc) {
    G4.worked(sc, 'Find the <em>missing</em> number.', [ROW(15, 1, 5, 2), ROW(15, 1, 5, 2) + G1M.big('16, ?, 18'), ROW(15, 1, 5, 2, true)],
      ['A card is missing.', 'Before it: 16. After it: 18.', 'One step on from 16: 17.'], 'Look at the number before the gap. Count on one.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: counting back', run: function (sc) {
    G4.worked(sc, 'This row counts <em>back</em>.', [ROW(19, -1, 5, 3), ROW(19, -1, 5, 3) + G1M.big('17, ?, 15'), ROW(19, -1, 5, 3, true)],
      ['19, 18, 17: the numbers get smaller.', 'Before the gap: 17. After it: 15.', 'One less than 17: 16. Not 18!'], 'Look which way the row goes.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: check it', run: function (sc) {
    G4.worked(sc, '<em>Check</em> your number.', [ROW(11, 1, 5, 3), ROW(11, 1, 5, 3, true), G1M.big('11, 12, 13, 14, 15')],
      ['Before the gap: 13. So 14 goes in.', 'Put 14 in the gap.', 'Say the whole row. It counts on!'], 'Put it in. Say the row. Does it count right?');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['What comes right after 11?', false];
    var it = gapPad(10, 1, 2); it.pay = '12!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Does the row go up or down?', true];
    PV.ask(sc, { kind: 'who', say: 'What is missing? Who\'s right?', show: ROW(20, -1, 5, 2),
      opts: [{ name: 'Dovid', say: 'It is 18.', pic: PIC.dovid }, { name: 'Avi', say: 'It is 21.', pic: PIC.avi }, { name: 'Eli', say: 'It is 20.', pic: PIC.eli }], right: 0,
      why: 'The row counts back: 19, <b>18</b>, 17. 20 is already there. Avi counted up, not back.', pay: 'Dovid saw it go back!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count back one.', true]; PV.ask(sc, gapPick(18, -1, 1), 'learn', PV.go); } });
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
      I.pu()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can find the <em>missing</em> number!', pic: PIC.end, alt: PIC.endAlt, title: 'Splash!', home: 'Say 14, 15, 16. Which one did you skip?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-miss', skill: 'I can find the missing number.', builds: 'Level K, Lesson 2: after and before', grower: { label: 'Cards', slots: 40 }, hear: true, screens: S }); });
})();
