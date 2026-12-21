/* v2/app/g2-math/pv1.js: Grade 2 Math, place value: build and read numbers to 999 (from 1.0 MATH.PV.L03.02; game Cedar Peak P1).
   I can build a number with hundreds, tens and ones. Builds on Grade 1 tens and ones (g1-math).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; Cedar Peak (P1) does the practice.
   The world of Grade 2 math: Reb Avraham's stone yard (yard2.js): a block of 100, a stack of 10, a stone; 3 bins (Y2.build).
   Two ways, each a Watch me then a Together:
     build it from its parts: 2 hundreds, 5 tens, 3 ones: 253.
     a zero: 4 hundreds, 7 ones: the tens bin is empty, so the tens digit is 0: 407.
   Deepen: parts said out of order (5 ones, 3 hundreds, 2 tens), and what a digit is worth. The mistake taught head-on (check): 4 hundreds and 7 ones written 47.
   Teach it again another way (L.reteach): a place chart, then write the number.
   Game half: Cedar Peak (MATH.PV.L03.02, level P1). */
(function () {
  var R = PV.rnd, Q = '<span style="color:#e0452b">?</span>';
  var W = [['hundred', 'hundreds'], ['ten', 'tens'], ['one', 'ones']], pl = function (k, p) { return k + ' ' + W[p][k === 1 ? 0 : 1]; };
  var SEEN = [253, 416, 407, 602];
  var num = function (zero) { for (var t = 0; ; t++) { var h = R(1, 9), d = R(1, 9), o = R(1, 9); if (h === d || h === o || d === o) continue; if (zero === 1) d = 0; if (zero === 2) o = 0;
    var n = h * 100 + d * 10 + o; if (SEEN.indexOf(n) < 0 || t > 50) return [h, d, o, n]; } };
  var build = function (p, say, o) { o = o || {}; return Y2.build({ n: p[3], say: say, short: 'build ' + p[3], why: o.why || pl(p[0], 0) + ', ' + pl(p[1], 1) + ', ' + pl(p[2], 2) + ': <b>' + p[3] + '</b>.' }); };
  var I = {
    parts: function () { var p = num(0); return build(p, 'Build ' + pl(p[0], 0) + ', ' + pl(p[1], 1) + ', ' + pl(p[2], 2) + '.'); },
    zero: function () { var p = num(1); return build(p, 'Build ' + pl(p[0], 0) + ' and ' + pl(p[2], 2) + '.', { why: pl(p[0], 0) + ', 0 tens, ' + pl(p[2], 2) + ': <b>' + p[3] + '</b>. The 0 shows no tens.' }); },
    unsaid: function () { var p = num(2); return build(p, 'Build ' + pl(p[0], 0) + ' and ' + pl(p[1], 1) + '.', { why: pl(p[0], 0) + ', ' + pl(p[1], 1) + ', 0 ones: <b>' + p[3] + '</b>.' }); },
    mixed: function () { var p = num(0); return build(p, 'Build ' + pl(p[2], 2) + ', ' + pl(p[0], 0) + ', ' + pl(p[1], 1) + '.', { why: 'Hundreds first: <b>' + p[3] + '</b>.' }); },
    /* what a digit is worth: read it off the bins */
    worth: function () { var p = num(0), k = R(0, 2), d = p[k], v = d * [100, 10, 1][k];
      return { kind: 'pad', n: v, max: 3, say: 'What is the ' + d + ' in ' + p[3] + ' worth?', show: '<div class="num" style="text-align:center">' + p[3] + '</div>', short: 'worth ' + d + ' in ' + p[3],
        keepDraw: function () { Y2.mat({ rows: [[p[0], p[1], p[2]], null], glow: [k], labels: [String(p[3])] }); }, why: 'The ' + d + ' is in the ' + W[k][1] + ' bin: ' + pl(d, k) + ' = <b>' + v + '</b>.' }; },
    /* the usual mistake: 4 hundreds and 7 ones written 47 */
    oops: function () { var p = num(1), bad = p[0] * 10 + p[2], nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: nm + ' built ' + pl(p[0], 0) + ' and ' + pl(p[2], 2) + '. He wrote ' + bad + '. What went wrong?', show: '<div class="num" style="text-align:center">' + bad + ' ?</div>',
        opts: ['He left out the 0 in ' + p[3] + '.', 'He wrote ' + p[2] + ' hundreds and ' + p[0] + ' ones.', 'He added ' + p[0] + ' + ' + p[2] + ' = ' + (p[0] + p[2]) + '.'], right: 0, n: 'the 0', short: 'oops ' + p[3],
        keepDraw: function () { Y2.mat({ rows: [[p[0], 0, p[2]], null], glow: [1], labels: ['the yard'] }); },
        why: 'The tens bin is empty: write 0 there. <b>' + p[3] + '</b>, not ' + bad + '.' }; }
  };
  var LEVELS = [
    { name: 'Build it', n: 2, gen: function () { return I.parts(); } },
    { name: 'A zero', n: 2, gen: function (k) { return k ? I.unsaid() : I.zero(); } },
    { name: 'Mixed up', n: 2, gen: function (k) { return k ? I.worth() : I.mixed(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.parts(), I.zero(), I.oops(), I.mixed(), I.worth(), I.unsaid()];
      ks = set.map(function (x) { return x.short.replace(/^\D+/, '').replace(/^.* in /, ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: build big numbers.') + '<p class="hline">A block is 100. A stack is 10.</p>');
    Y2.mat({ rows: [[3, 4, 6], null], labels: ['346'] }); PV.next('Let\'s start');
  } });
  /* warm-up: tens and ones (Grade 1) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var t = R(2, 9), o = R(1, 9);
    PV.ask(sc, { kind: 'pad', n: t * 10 + o, max: 2, say: 'Warm-up. ' + pl(t, 1) + ' and ' + pl(o, 2) + '?', show: '<div class="num" style="text-align:center">' + Q + '</div>', short: t + ' tens ' + o,
      keepDraw: function () { Y2.mat({ rows: [[0, t, o], null], labels: ['the yard'] }); }, why: pl(t, 1) + ', ' + pl(o, 2) + ': <b>' + (t * 10 + o) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me build <em>253</em>.', [{ rows: [[0, 0, 0], null], labels: ['the yard'], line: '2 hundreds, 5 tens, 3 ones.' }, { rows: [[2, 0, 0], null], labels: ['the yard'], line: '2 blocks: 200.' },
      { rows: [[2, 5, 0], null], labels: ['the yard'], line: '5 stacks: 50.' }, { rows: [[2, 5, 3], null], labels: ['the yard'], line: '3 stones: 3.' },
      { rows: [[2, 5, 3], null], labels: ['253'], line: '2, 5, 3: <b>253</b>.' },
      { rows: [[2, 5, 3], null], glow: [1], labels: ['253'], line: 'The 5 is in the tens bin. It is worth <b>50</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = build([4, 1, 6, 416], 'Build 4 hundreds, 1 ten, 6 ones.'); PV.nextHint = ['Tap + 100 four times.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me build <em>4 hundreds, 7 ones</em>.', [{ rows: [[4, 0, 0], null], labels: ['the yard'], line: '4 blocks: 400.' },
      { rows: [[4, 0, 7], null], labels: ['the yard'], line: '7 stones: 7.' }, { rows: [[4, 0, 7], null], glow: [1], labels: ['the yard'], line: 'No stacks. The tens bin is empty.' },
      { rows: [[4, 0, 7], null], labels: ['407'], line: 'Write 0 for it: <b>407</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = build([6, 0, 2, 602], 'Build 6 hundreds and 2 ones.', { why: '6 hundreds, 0 tens, 2 ones: <b>602</b>.' }); PV.nextHint = ['No tens. Leave that bin empty.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can build <em>big numbers</em>!', pic: Y2.END.pic, alt: Y2.END.alt, title: 'The stone yard', home: 'Say a big number at home. How many hundreds?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, Y2): he built it in the bins; now a place chart: each digit in its place. */
  var reteach = function (sc, back) { var p = num(R(0, 1)), td = 'style="border:2px solid #c9b48e;padding:6px 14px;text-align:center;font-size:26px;font-weight:800"';
    var chart = '<table style="border-collapse:collapse;margin:8px auto;background:#fffdf5"><tr><th ' + td + '>hundreds</th><th ' + td + '>tens</th><th ' + td + '>ones</th></tr><tr><td ' + td + '>' + p[0] + '</td><td ' + td + '>' + p[1] + '</td><td ' + td + '>' + p[2] + '</td></tr></table>';
    PV.show(sc, STAGE.say('Let\'s <em>learn it again</em>, another way: a chart!') + '<p class="hline">Each digit sits in its place.</p>');
    PV.next('Show me', function () { PV.nextHint = ['Read the digits left to right.', false];
      PV.ask(sc, { kind: 'pad', n: p[3], max: 3, say: 'Write the number.', show: chart, short: 'chart ' + p[3], why: p[0] + ' hundreds, ' + p[1] + ' tens, ' + p[2] + ' ones: <b>' + p[3] + '</b>.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y2.SCENE, reteach: reteach, grower: { label: 'Stones', slots: 20 }, id: 'g2-pv1', game: { game: 'cedar-peak', skill: 'MATH.PV.L03.02' },
    skill: 'I can build a number with hundreds, tens and ones.', builds: 'Grade 1: tens and ones', screens: S }); });
})();
