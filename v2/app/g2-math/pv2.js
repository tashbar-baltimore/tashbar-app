/* v2/app/g2-math/pv2.js: Grade 2 Math, place value: stretch and squeeze (expanded form) (from 1.0 MATH.PV.L03.03; game Cedar Peak P2).
   I can write a number as hundreds + tens + ones, and back. Builds on pv1 (build a number with hundreds, tens and ones).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; Cedar Peak (P2) does the practice.
   The world of Grade 2 math: Reb Avraham's stone yard (yard2.js), the 3 bins (Y2.build).
   Two ways, each a Watch me then a Together:
     squeeze: 300 + 40 + 5: build each part in its bin: 345.
     stretch: 527: each bin is one part: 500 + 20 + 7.
   Deepen: the parts out of order (2 + 400 + 60), and a part missing (500 + 3 = 503). The mistake taught head-on (check): 400 + 60 + 2 written 400602.
   Teach it again another way (L.reteach): a place chart, then the parts.
   Game half: Cedar Peak (MATH.PV.L03.03, level P2). */
(function () {
  var R = PV.rnd, Q = '<span style="color:#e0452b">?</span>';
  var W = [['hundred', 'hundreds'], ['ten', 'tens'], ['one', 'ones']], pl = function (k, p) { return k + ' ' + W[p][k === 1 ? 0 : 1]; };
  var SEEN = [345, 618, 527, 734];
  var num = function (zero) { for (var t = 0; ; t++) { var h = R(1, 9), d = R(1, 9), o = R(1, 9); if (h === d || h === o || d === o) continue; if (zero) d = 0;
    var n = h * 100 + d * 10 + o; if (SEEN.indexOf(n) < 0 || t > 50) return [h, d, o, n]; } };
  var parts = function (p) { return [p[0] * 100, p[1] * 10, p[2]].filter(function (x) { return x; }); };
  var squeeze = function (p, list, o) { o = o || {}; var L = list || parts(p); return Y2.build({ n: p[3], say: 'Build ' + L.join(' + ') + '.', short: 'sq ' + p[3], why: o.why || L.join(' + ') + ' = <b>' + p[3] + '</b>.' }); };
  var stretch = function (p, k) { var P = [p[0] * 100, p[1] * 10, p[2]], sh = P.map(function (x, i) { return i === k ? Q : x; });
    return { kind: 'pad', n: P[k], max: 3, say: 'Stretch ' + p[3] + '. What is the ' + Q + ' part?', show: '<div class="num" style="text-align:center;white-space:nowrap;font-size:min(44px,9vw)">' + p[3] + ' = ' + sh.join(' + ') + '</div>', short: 'st ' + p[3],
      keepDraw: function () { Y2.mat({ rows: [[p[0], p[1], p[2]], null], glow: [k], labels: [String(p[3])] }); }, why: 'The ' + ['hundreds', 'tens', 'ones'][k] + ' bin: <b>' + P[k] + '</b>. ' + p[3] + ' = ' + P.join(' + ') + '.' }; };
  var I = {
    squeeze: function () { return squeeze(num(false)); },
    stretch: function () { return stretch(num(false), R(0, 2)); },
    /* a number with no tens: no tens part (Cedar Peak P2 asks 503 = 500 + 3) */
    stretch0: function () { var p = num(true), P = [p[0] * 100, p[2]], k = R(0, 1), sh = P.map(function (x, i) { return i === k ? Q : x; });
      return { kind: 'pad', n: P[k], max: 3, say: 'Stretch ' + p[3] + '. What is the ' + Q + ' part?', show: '<div class="num" style="text-align:center;white-space:nowrap;font-size:min(44px,9vw)">' + p[3] + ' = ' + sh.join(' + ') + '</div>', short: 'st ' + p[3],
        keepDraw: function () { Y2.mat({ rows: [[p[0], 0, p[2]], null], glow: [k ? 2 : 0], labels: [String(p[3])] }); }, why: 'No stacks, so no tens part. The ' + (k ? 'ones' : 'hundreds') + ' bin: <b>' + P[k] + '</b>. ' + p[3] + ' = ' + P.join(' + ') + '.' }; },
    jumble: function () { var p = num(false), L = parts(p); L = [L[2], L[0], L[1]]; return squeeze(p, L, { why: 'Put each part in its bin. ' + L.join(' + ') + ' = <b>' + p[3] + '</b>.' }); },
    gap: function () { var p = num(true); return squeeze(p, null, { why: p[0] * 100 + ' + ' + p[2] + ': no tens, so a 0. <b>' + p[3] + '</b>.' }); },
    /* the usual mistake: he wrote the parts side by side */
    oops: function () { var p = num(false), P = parts(p), bad = P.join(''), nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: nm + ' squeezed ' + P.join(' + ') + '. He wrote ' + bad + '. What went wrong?', show: '<div class="num" style="text-align:center">' + bad + ' ?</div>',
        opts: ['He wrote ' + P.join(', ') + ' side by side.', 'He added only ' + P[0] + ' + ' + P[2] + '.', 'He swapped the ' + p[1] + ' and the ' + p[2] + '.'], right: 0, n: 'side by side', short: 'oops ' + p[3],
        keepDraw: function () { Y2.mat({ rows: [[p[0], p[1], p[2]], null], labels: [String(p[3])] }); },
        why: 'Each part goes in its bin: ' + P.join(' + ') + ' = <b>' + p[3] + '</b>, not ' + bad + '.' }; }
  };
  var LEVELS = [
    { name: 'Squeeze', n: 2, gen: function () { return I.squeeze(); } },
    { name: 'Stretch', n: 2, gen: function (k) { return k ? I.stretch0() : I.stretch(); } },
    { name: 'Mixed up', n: 2, gen: function (k) { return k ? I.gap() : I.jumble(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.squeeze(), I.stretch(), I.oops(), I.jumble(), I.gap(), I.squeeze()];
      ks = set.map(function (x) { return x.short.replace(/^\D+/, ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: take a number apart, and back.') + '<p class="hline">Stretch: 345 = 300 + 40 + 5. Squeeze: back to 345.</p>');
    Y2.mat({ rows: [[3, 4, 5], null], labels: ['345'] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var p = num(false);
    PV.ask(sc, Y2.build({ n: p[3], say: 'Warm-up. Build ' + p[3] + '.', short: 'wu ' + p[3], why: pl(p[0], 0) + ', ' + pl(p[1], 1) + ', ' + pl(p[2], 2) + ': <b>' + p[3] + '</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me squeeze <em>300 + 40 + 5</em>.', [{ rows: [[3, 0, 0], null], labels: ['the yard'], line: '300: 3 blocks.' }, { rows: [[3, 4, 0], null], labels: ['the yard'], line: '40: 4 stacks.' },
      { rows: [[3, 4, 5], null], labels: ['the yard'], line: '5: 5 stones.' }, { rows: [[3, 4, 5], null], labels: ['345'], line: '300 + 40 + 5 = <b>345</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = squeeze([6, 1, 8, 618]); PV.nextHint = ['600 is 6 blocks. 10 is 1 stack.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me stretch <em>527</em>.', [{ rows: [[5, 2, 7], null], labels: ['527'], line: '527 in the bins.' }, { rows: [[5, 2, 7], null], glow: [0], labels: ['527'], line: '5 blocks: 500.' },
      { rows: [[5, 2, 7], null], glow: [1], labels: ['527'], line: '2 stacks: 20.' }, { rows: [[5, 2, 7], null], glow: [2], labels: ['527'], line: '7 stones: 7.' },
      { rows: [[5, 2, 7], null], labels: ['527'], line: '527 = <b>500 + 20 + 7</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = stretch([7, 3, 4, 734], 1); PV.nextHint = ['3 stacks. Each stack is 10.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can stretch and squeeze <em>numbers</em>!', pic: Y2.END.pic, alt: Y2.END.alt, title: 'The stone yard', home: 'Stretch your house number: hundreds + tens + ones.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, Y2): a place chart: the digit, then what it is worth. */
  var reteach = function (sc, back) { var p = num(false), td = 'style="border:2px solid #c9b48e;padding:6px 14px;text-align:center;font-size:24px;font-weight:800"';
    var chart = '<table style="border-collapse:collapse;margin:8px auto;background:#fffdf5"><tr><th ' + td + '>hundreds</th><th ' + td + '>tens</th><th ' + td + '>ones</th></tr><tr><td ' + td + '>' + p[0] + '</td><td ' + td + '>' + p[1] + '</td><td ' + td + '>' + p[2] + '</td></tr><tr><td ' + td + '>' + p[0] * 100 + '</td><td ' + td + '>' + Q + '</td><td ' + td + '>' + p[2] + '</td></tr></table>';
    PV.show(sc, STAGE.say('Let\'s <em>learn it again</em>. Another way: a chart!') + '<p class="hline">' + pl(p[1], 1) + ' ' + (p[1] === 1 ? 'is' : 'are') + ' worth ' + Q + '.</p>');
    PV.next('Show me', function () { PV.nextHint = [pl(p[1], 1) + ': ' + p[1] + (p[1] === 1 ? ' stack' : ' stacks') + ' of 10.', false];
      PV.ask(sc, { kind: 'pad', n: p[1] * 10, max: 3, say: p[1] === 1 ? 'What is 1 ten worth?' : 'What are ' + p[1] + ' tens worth?', show: chart, short: 'chart ' + p[3], why: pl(p[1], 1) + ' = <b>' + p[1] * 10 + '</b>. ' + p[3] + ' = ' + parts(p).join(' + ') + '.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y2.SCENE, reteach: reteach, grower: { label: 'Stones', slots: 20 }, id: 'g2-pv2', game: { game: 'cedar-peak', skill: 'MATH.PV.L03.03' },
    skill: 'I can write a number as hundreds + tens + ones.', builds: 'pv1: build a number', screens: S }); });
})();
