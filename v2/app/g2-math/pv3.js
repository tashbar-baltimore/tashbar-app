/* v2/app/g2-math/pv3.js: Grade 2 Math, place value: compare two 3-digit numbers (from 1.0 MATH.PV.L03.01; game Cedar Peak P3).
   I can compare two 3-digit numbers with <, = and >. Builds on pv2 (a number is hundreds + tens + ones).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; Cedar Peak (P3) does the practice.
   The world of Grade 2 math: Reb Avraham's stone yard (yard2.js): two numbers in the bins, one above the other (Y2.cmp).
   Two ways, each a Watch me then a Together:
     hundreds: the hundreds bins are not the same: they tell (412 < 538).
     same hundreds: the hundreds are the same, so look at the tens (only then the ones) (463 > 427).
   Deepen: the trap (298 and 301: big digits lose), equal numbers, ones only. The mistake taught head-on (check): he looked at the ones first.
   Teach it again another way (L.reteach): the two numbers on a number line from 0 to 1,000: the one further right is bigger.
   Game half: Cedar Peak (MATH.PV.L03.01, level P3). */
(function () {
  var R = PV.rnd, NW = ['is less than', 'is equal to', 'is more than'];
  var v3 = function (n) { return [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10]; };
  var word = function (a, b) { return a + ' ' + NW[a < b ? 0 : a === b ? 1 : 2] + ' ' + b; };
  var place = function (a, b) { var A = v3(a), B = v3(b); for (var k = 0; k < 3; k++) if (A[k] !== B[k]) return k; return -1; };
  var PL = ['hundreds', 'tens', 'ones'];
  var why = function (a, b) { var k = place(a, b); return (k < 0 ? 'Every bin is the same. ' : k ? 'The hundreds are the same. ' + (k === 2 ? 'The tens too. ' : '') + 'The ' + PL[k] + ' are different. ' : 'The hundreds are different. ') + '<b>' + word(a, b) + '</b>.'; };
  var cmp = function (a, b, o) { o = o || {}; return Y2.cmp({ a: a, b: b, say: o.say || 'Compare ' + a + ' and ' + b + '.', short: 'cmp ' + a + ' ' + b, why: o.why || why(a, b) }); };
  var sw = function (a, b) { return Math.random() < .5 ? [a, b] : [b, a]; };
  var P = {
    diffH: function () { var h = R(1, 7), g = R(h + 1, 9); return sw(h * 100 + R(0, 9) * 10 + R(0, 9), g * 100 + R(0, 9) * 10 + R(0, 9)); },
    sameH: function () { var h = R(1, 9) * 100, t = R(0, 7), u = R(t + 1, 9); return sw(h + t * 10 + R(0, 9), h + u * 10 + R(0, 9)); },
    sameHT: function () { var h = R(1, 9) * 100 + R(0, 9) * 10, o = R(0, 8); return sw(h + o, h + R(o + 1, 9)); },
    trap: function () { var h = R(2, 8); return sw((h - 1) * 100 + R(7, 9) * 10 + R(7, 9), h * 100 + R(0, 2) * 10 + R(0, 2)); },
    short: function () { var a = R(21, 99), b = R(1, 9) * 100 + R(0, 9) * 10 + R(0, 9); return sw(a, b); },
    eq: function () { if (Math.random() < .5) return P.sameHT(); var n = R(1, 9) * 100 + R(0, 9) * 10 + R(0, 9); return [n, n]; }
  };
  var I = {};
  Object.keys(P).forEach(function (k) { I[k] = function () { var p = P[k](); return cmp(p[0], p[1]); }; });
  /* the usual mistake: he looked at the ones (or the biggest digit) first */
  I.oops = function () { var p = P.trap(), a = Math.min(p[0], p[1]), b = Math.max(p[0], p[1]), nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
    return { kind: 'pick', say: nm + ' says ' + a + ' is more than ' + b + '. Why is he wrong?', show: '<div class="num" style="text-align:center">' + a + ' &nbsp; ' + b + '</div>',
      opts: ['He looked at the ' + (v3(a)[1] > v3(b)[1] ? 'tens' : 'ones') + ' first. ' + v3(b)[0] + ' hundreds is more.', 'The hundreds are the same. Look at the tens.', a + ' has more blocks than ' + b + '.'], right: 0, n: 'hundreds first', short: 'oops ' + a + ' ' + b,
      keepDraw: function () { Y2.mat({ rows: [v3(a), v3(b)], labels: [String(a), String(b)], glow: [0] }); }, why: 'Look at the hundreds first. ' + v3(b)[0] + ' hundreds is more than ' + v3(a)[0] + '. <b>' + a + ' is less than ' + b + '</b>.' }; };
  var LEVELS = [
    { name: 'Hundreds first', n: 2, gen: function (k) { return k ? I.short() : I.diffH(); } },
    { name: 'Same hundreds', n: 2, gen: function (k) { return k ? I.sameHT() : I.sameH(); } },
    { name: 'Close numbers', n: 2, gen: function (k) { return k ? I.eq() : I.trap(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.diffH(), I.sameH(), I.oops(), I.trap(), R(0, 1) ? I.short() : I.sameHT(), I.eq()];
      ks = set.map(function (x) { return x.short; }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: which number is more?') + '<p class="hline">412 is less than 538.</p>');
    Y2.mat({ rows: [[4, 1, 2], [5, 3, 8]], labels: ['412', '538'] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var h = R(1, 9), t = R(1, 9), o = R(1, 9), n = h * 100 + t * 10 + o;
    PV.ask(sc, Y2.build({ n: n, say: 'Warm-up. Build ' + h * 100 + ' + ' + t * 10 + ' + ' + o + '.', short: 'wu ' + n, why: h * 100 + ' + ' + t * 10 + ' + ' + o + ' = <b>' + n + '</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me compare <em>412</em> and <em>538</em>.', [{ rows: [[4, 1, 2], [5, 3, 8]], labels: ['412', '538'], line: 'Look at the hundreds first.' },
      { rows: [[4, 1, 2], [5, 3, 8]], glow: [0], labels: ['412', '538'], line: '4 blocks and 5 blocks.' }, { rows: [[4, 1, 2], [5, 3, 8]], glow: [0], labels: ['412', '538'], line: '4 is less than 5.' },
      { rows: [[4, 1, 2], [5, 3, 8]], glow: [0], labels: ['412', '538'], line: '412 <b>is less than</b> 538: 412 &lt; 538.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the hundreds bin. 7 blocks or 2?', false]; PV.ask(sc, cmp(756, 289), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me compare <em>463</em> and <em>427</em>.', [{ rows: [[4, 6, 3], [4, 2, 7]], glow: [0], labels: ['463', '427'], line: '4 blocks and 4 blocks: the same.' },
      { rows: [[4, 6, 3], [4, 2, 7]], glow: [1], labels: ['463', '427'], line: 'So look at the tens: 6 and 2.' }, { rows: [[4, 6, 3], [4, 2, 7]], glow: [1], labels: ['463', '427'], line: '6 tens is more than 2 tens.' },
      { rows: [[4, 6, 3], [4, 2, 7]], glow: [1], labels: ['463', '427'], line: '463 <b>is more than</b> 427: 463 &gt; 427.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The hundreds are the same. Tap the tens.', false]; PV.ask(sc, cmp(315, 352), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me: <em>95</em> and <em>104</em>. Then <em>520</em> and <em>520</em>.', [{ rows: [[0, 9, 5], [1, 0, 4]], glow: [0], labels: ['95', '104'], line: '95 has no blocks. 104 has 1 block.' },
      { rows: [[0, 9, 5], [1, 0, 4]], glow: [0], labels: ['95', '104'], line: '95 <b>is less than</b> 104: 95 &lt; 104.' },
      { rows: [[5, 2, 0], [5, 2, 0]], labels: ['520', '520'], line: '520 and 520: every bin is the same.' }, { rows: [[5, 2, 0], [5, 2, 0]], labels: ['520', '520'], line: '520 <b>is equal to</b> 520: 520 = 520.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look at each bin. Are they all the same?', false]; PV.ask(sc, cmp(347, 347), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can compare <em>numbers</em>!', pic: Y2.END.pic, alt: Y2.END.alt, title: 'The stone yard', home: 'Find two prices at home. Which is more?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, Y2): a number line from 0 to 1,000. Further right is more. */
  var reteach = function (sc, back) { var p = P.diffH(), a = p[0], b = p[1], big = Math.max(a, b);
    var dot = function (n, c) { return '<div style="position:absolute;left:' + (n / 10) + '%;top:-6px;transform:translateX(-50%);text-align:center"><div style="width:16px;height:16px;border-radius:50%;background:' + c + ';margin:auto"></div><div style="font-weight:800;font-size:18px">' + n + '</div></div>'; };
    var line = '<div style="position:relative;margin:26px 20px 40px;height:4px;background:#6b4a2b">' + [0, 500, 1000].map(function (n) { return '<div style="position:absolute;left:' + n / 10 + '%;top:12px;transform:translateX(-50%);font-size:14px;color:#6b4a2b">' + n + '</div>'; }).join('').replace(/top:12px/g, 'top:40px') + dot(a, '#e0452b') + dot(b, '#2b6be0') + '</div>';
    PV.show(sc, STAGE.say('Let\'s <em>learn it again</em>, another way: a number line!') + '<p class="hline">Further right is more.</p>' + line);
    PV.next('Show me', function () { PV.nextHint = ['Which dot is further right?', false];
      PV.ask(sc, { kind: 'pick', say: 'Which is more?', show: line, opts: [String(a), String(b)], right: a === big ? 0 : 1, n: String(big), short: 'line ' + a + ' ' + b, why: big + ' is further right. <b>' + big + ' is more</b>.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y2.SCENE, reteach: reteach, grower: { label: 'Stones', slots: 20 }, id: 'g2-pv3', game: { game: 'cedar-peak', skill: 'MATH.PV.L03.01' },
    skill: 'I can compare two 3-digit numbers.', builds: 'pv2: hundreds + tens + ones', screens: S }); });
})();
