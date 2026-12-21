/* v2/app/g2-math/pv4.js: Grade 2 Math, place value: 10 more, 10 less, 100 more, 100 less (from 1.0 MATH.PV.L03.04; game Cedar Peak P4).
   I can find 10 more, 10 less, 100 more and 100 less. Builds on pv1 (build a number in the bins).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; Cedar Peak (P4) does the practice.
   The world of Grade 2 math: Reb Avraham's stone yard (yard2.js): the number is in the bins; he adds or takes a stack or a block (Y2.build with a start).
   Two ways, each a Watch me then a Together:
     10: one stack more or less: only the tens change (436 + 10 = 446).
     100: one block more or less: only the hundreds change (436 + 100 = 536).
   Deepen: across a hundred (395 + 10 = 405: 10 stacks make a block), 10 less from 0 tens (507 - 10 = 497). The mistake taught head-on (check): he changed the ones.
   Teach it again another way (L.reteach): count by 10s on a hundred chart row: the tens digit goes up one.
   Game half: Cedar Peak (MATH.PV.L03.04, level P4). */
(function () {
  var R = PV.rnd, v3 = function (n) { return [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10]; };
  var SEEN = [436, 395, 507, 268];
  var pick = function (f) { for (var t = 0; ; t++) { var n = f(); if (SEEN.indexOf(n) < 0 || t > 40) return n; } };
  var NM = { '10': 'stack', '100': 'block' };
  var move = function (n, d, o) { o = o || {}; var m = n + d, u = Math.abs(d), up = d > 0;
    return Y2.build({ start: v3(n), n: m, say: (up ? u + ' more' : u + ' less') + ' than ' + n + '.' + (o.tell ? ' ' + (up ? 'Put' : 'Take') + ' 1 ' + NM[u] + (up ? ' in.' : ' out.') : ''), short: n + (up ? '+' : '-') + u,
      why: o.why || n + (up ? ' + ' : ' − ') + u + ' = <b>' + m + '</b>. Only the ' + (u === 10 ? 'tens' : 'hundreds') + ' change.' }); };
  var I = {
    ten: function () { var n = pick(function () { return R(1, 8) * 100 + R(1, 8) * 10 + R(0, 9); }); return move(n, R(0, 1) ? 10 : -10); },
    hund: function () { var n = pick(function () { return R(2, 8) * 100 + R(0, 9) * 10 + R(0, 9); }); return move(n, R(0, 1) ? 100 : -100); },
    across: function () { var n = pick(function () { return R(1, 8) * 100 + 90 + R(0, 9); }); return move(n, 10, { why: n + ' + 10: 10 stacks make a block. <b>' + (n + 10) + '</b>.' }); },
    acrossDown: function () { var n = pick(function () { return R(2, 9) * 100 + R(0, 9); }); return move(n, -10, { why: n + ' − 10: no stacks, so open a block. <b>' + (n - 10) + '</b>.' }); },
    /* the usual mistake: he changed the ones, not the tens */
    oops: function () { var n = pick(function () { return R(1, 8) * 100 + R(1, 8) * 10 + R(0, 8); }), nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)], bad = n + 1;
      return { kind: 'pick', say: '10 more than ' + n + '. ' + nm + ' says ' + bad + '. What went wrong?', show: '<div class="num" style="text-align:center">' + n + ' + 10 = ' + bad + ' ?</div>',
        opts: ['He put in 1 stone, not 1 stack of 10. ' + n + ' + 1 = ' + bad + '.', 'He put in 1 block: ' + (n + 100) + '.', 'He took 1 stone out: ' + (n - 1) + '.'], right: 0, n: 'one stone', short: 'oops ' + n,
        keepDraw: function () { Y2.mat({ rows: [v3(n), null], labels: [String(n)], glow: [1] }); }, why: '10 more is 1 more stack. ' + n + ' + 10 = <b>' + (n + 10) + '</b>, not ' + bad + '.' }; }
  };
  var LEVELS = [
    { name: 'A stack', n: 2, gen: function () { return I.ten(); } },
    { name: 'A block', n: 2, gen: function () { return I.hund(); } },
    { name: 'Open or make a block', n: 2, gen: function (k) { return k ? I.acrossDown() : I.across(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.ten(), I.hund(), I.oops(), I.across(), I.ten(), I.acrossDown()];
      ks = set.map(function (x) { return x.short.replace(/\D.*$/, '').replace(/^oops /, ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: 10 more or less. 100 more or less.') + '<p class="hline">436. Put 1 stack in: 446.</p>');
    Y2.mat({ rows: [[4, 4, 6], null], labels: ['446'], glow: [1] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var n = pick(function () { return R(1, 9) * 100 + R(1, 9) * 10 + R(1, 9); });
    PV.ask(sc, Y2.build({ n: n, say: 'Warm-up. Build ' + n + '.', short: 'wu ' + n, why: v3(n).join(', ') + ': <b>' + n + '</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me: <em>10 more</em> than 436.', [{ rows: [[4, 3, 6], null], labels: ['436'], line: '436: 4 blocks, 3 stacks, 6 stones.' },
      { rows: [[4, 4, 6], null], glow: [1], labels: ['446'], line: '10 more: put 1 stack in.' }, { rows: [[4, 4, 6], null], glow: [1], labels: ['446'], line: 'Only the tens change: <b>446</b>.' },
      { rows: [[4, 2, 6], null], glow: [1], labels: ['426'], line: '10 less: take 1 stack out. <b>426</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A stack is 10. 6 stacks become 5.', false]; PV.ask(sc, move(268, -10, { tell: true }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me: <em>100 more</em> than 436.', [{ rows: [[4, 3, 6], null], labels: ['436'], line: '436 in the bins.' },
      { rows: [[5, 3, 6], null], glow: [0], labels: ['536'], line: '100 more: put 1 block in.' }, { rows: [[5, 3, 6], null], glow: [0], labels: ['536'], line: 'Only the hundreds change: <b>536</b>.' },
      { rows: [[3, 9, 5], null], glow: [1], labels: ['395'], line: '395 and 10 more?' }, { rows: [[4, 0, 5], null], glow: [0, 1], labels: ['405'], line: '10 stacks make a block: <b>405</b>.' },
      { rows: [[6, 0, 3], null], glow: [1], labels: ['603'], line: '603 and 10 less? No stacks.' }, { rows: [[5, 10, 3], null], glow: [0, 1], labels: ['603'], line: 'Open a block: 10 stacks.' },
      { rows: [[5, 9, 3], null], glow: [1], labels: ['593'], line: 'Take 1 stack out: <b>593</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A block is 100. 5 blocks become 4.', false]; PV.ask(sc, move(507, -100, { tell: true }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can find <em>10 more and 100 more</em>!', pic: Y2.END.pic, alt: Y2.END.alt, title: 'The stone yard', home: 'Count by 10s from your house number.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, Y2): count by 10s along a row; the tens digit goes up by one each hop. */
  var reteach = function (sc, back) { var h = R(1, 8) * 100, o = R(1, 9), t = R(1, 6), row = [0, 1, 2, 3].map(function (i) { return h + (t + i) * 10 + o; });
    var show = '<div class="num" style="text-align:center;white-space:nowrap;font-size:min(36px,8vw)">' + row.slice(0, 3).join(' → ') + ' → <span style="color:#e0452b">?</span></div>';
    PV.show(sc, STAGE.say('Let\'s <em>learn it again</em>, another way: hop by 10!') + show + '<p class="hline">Each hop: the tens go up 1.</p>');
    PV.next('Show me', function () { PV.nextHint = ['The tens go up 1. The ones stay.', false];
      PV.ask(sc, { kind: 'pad', n: row[3], max: 3, say: 'Hop 10 more. What comes next?', show: show, short: 'hop ' + row[2], why: row[2] + ' + 10 = <b>' + row[3] + '</b>. Only the tens change.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y2.SCENE, reteach: reteach, grower: { label: 'Stones', slots: 20 }, id: 'g2-pv4', game: { game: 'cedar-peak', skill: 'MATH.PV.L03.04' },
    skill: 'I can find 10 more, 10 less, 100 more and 100 less.', builds: 'pv1: build a number', screens: S }); });
})();
