/* v2/app/g2-math/add4.js: Grade 2 Math, add within 1,000 (from 1.0 MATH.OPS Grade 2 add within 1,000; game The Builders' Yard D3, MATH.OPS.L03.02).
   I can add 3-digit numbers. Builds on add1 (add two 2-digit numbers) and pv1 (10 tens make a hundred).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Builders' Yard (D3)
   does the practice. The world of the unit: Reb Avraham's stone yard (yard2.js); within 1,000 the yard and the cart each have 3 bins:
   blocks of 100, stacks of 10, stones.
   Two ways, each a Watch me then a Together:
     one new stack: 245 + 137: 5 + 7 = 12 stones: a new stack: 382.
     a new stack and a new block: 456 + 278: 14 stones (a stack), 13 stacks (a block): 734.
   Deepen: a story. The mistake taught head-on (check): 456 + 278 = 634 (he lost the new block).
   Teach it again another way (L.reteach): hundreds, tens, ones as three short sums.
   Game half: The Builders' Yard (MATH.OPS.L03.02, level D3). */
(function () {
  var R = PV.rnd, Q = '<span style="color:#e0452b">?</span>';
  var SEEN = ['245+137', '326+158', '456+278', '367+485'];
  /* kind 1: a new stack only; 2: a new stack and a new block */
  var pair = function (kind) { for (var t = 0; ; t++) { var a = R(112, 689), b = R(111, 899 - a); if (b < 111 || !(a % 10) || !(b % 10)) continue;
    var o1 = a % 10 + b % 10 >= 10, t1 = Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10 + (o1 ? 1 : 0) >= 10;
    if (o1 && t1 === (kind === 2) && (SEEN.indexOf(a + '+' + b) < 0 || t > 50)) return [a, b]; } };
  var why = function (a, b) { var o = a % 10 + b % 10, c1 = o >= 10 ? 1 : 0, t = Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10 + c1, c2 = t >= 10 ? 1 : 0;
    return 'Stones: ' + o + (c1 ? ' (a new stack)' : '') + '. Stacks: ' + t + (c2 ? ' (a new block)' : '') + '. Blocks: ' + (Math.floor(a / 100) + Math.floor(b / 100) + c2) + '. <b>' + (a + b) + '</b>.'; };
  var add = function (p, o) { o = o || {}; return Y2.add3({ a: p[0], b: p[1], tags: o.tags, say: o.say || p[0] + ' + ' + p[1] + '. Bring the cart in.', short: p[0] + ' + ' + p[1], why: why(p[0], p[1]) }); };
  var NM = ['Reb Avraham', 'Shimon', 'Yehuda', 'Moshe'];
  var I = {
    one: function () { return add(pair(1)); },
    two: function () { return add(pair(2)); },
    story: function () { var p = pair(R(1, 2)), nm = NM[R(0, 3)]; return add(p, { say: nm + ' has ' + p[0] + ' stones. ' + p[1] + ' more come.' }); },
    /* the usual mistake: he lost the new block */
    oops: function () { var p = pair(2), a = p[0], b = p[1], bad = a + b - 100, nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says ' + a + ' + ' + b + ' = ' + bad + '. What went wrong?', show: '<div class="num" style="text-align:center">' + a + ' + ' + b + ' = ' + bad + ' ?</div>',
        opts: ['He lost the block from ' + (Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10 + 1) + ' stacks.', 'He took ' + b + ' away from ' + a + '.', 'He added 100 more than ' + b + '.'], right: 0, n: 'lost the block', short: 'oops ' + a + ' + ' + b,
        keepDraw: function () { Y2.mat({ rows: [[Math.floor(a / 100) + Math.floor(b / 100), Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10 + 1, (a + b) % 10], null], glow: [1] }); },
        why: why(a, b).replace(/<b>(\d+)<\/b>/, '<b>$1</b>, not ' + bad) }; }
  };
  var LEVELS = [
    { name: 'A new stack', n: 2, gen: function () { return I.one(); } },
    { name: 'A new block', n: 2, gen: function () { return I.two(); } },
    { name: 'Stories', n: 2, gen: function (k) { return k ? I.two() : I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.one(), I.two(), I.oops(), I.story(), I.two(), I.one()];
      ks = set.map(function (x) { return x.short.replace('oops ', ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: add 3-digit numbers.') + '<p class="hline">A block has 100 stones.</p>');
    Y2.mat({ rows: [[2, 4, 5], [1, 3, 7]], tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: 10 stacks make a block (pv1) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var h = R(2, 6), t = R(11, 14);
    PV.ask(sc, { kind: 'pad', n: h * 100 + t * 10, max: 3, say: 'Warm-up. ' + h + ' blocks and ' + t + ' stacks.', show: '<div class="num" style="text-align:center">' + h + '00 + ' + t + '0 = ' + Q + '</div>', short: h + ' blocks ' + t + ' stacks',
      keepDraw: function () { Y2.mat({ rows: [[h, t, 0], null], glow: [1] }); }, why: '10 stacks make a block: ' + (h + 1) + ' blocks and ' + (t - 10) + ' stacks: <b>' + (h * 100 + t * 10) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me add <em>245 + 137</em>.', [{ rows: [[2, 4, 5], [1, 3, 7]], tags: true, line: '245 in the yard. 137 on the cart.' },
      { rows: [[2, 4, 12], [1, 3, 0]], glow: [2], line: 'Stones: 5 + 7 = 12. Too many!' }, { rows: [[2, 5, 2], [1, 3, 0]], line: '10 stones make a new stack.' },
      { rows: [[3, 8, 2], [0, 0, 0]], line: 'Stacks: 5 + 3 = 8. Blocks: 2 + 1 = 3.' }, { rows: [[3, 8, 2], [0, 0, 0]], tags: true, line: '<b>382</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = add([326, 158], { tags: true }); PV.nextHint = ['Stones first. 6 + 8 = 14.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me add <em>456 + 278</em>.', [{ rows: [[4, 5, 6], [2, 7, 8]], tags: true, line: '456 in the yard. 278 on the cart.' },
      { rows: [[4, 6, 4], [2, 7, 0]], line: 'Stones: 6 + 8 = 14. A new stack.' }, { rows: [[4, 13, 4], [2, 0, 0]], glow: [1], line: 'Stacks: 6 + 7 = 13. Too many!' },
      { rows: [[5, 3, 4], [2, 0, 0]], line: '10 stacks make a new block.' }, { rows: [[7, 3, 4], [0, 0, 0]], tags: true, line: 'Blocks: 5 + 2 = 7. <b>734</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = add([367, 485], { tags: true }); PV.nextHint = ['A new stack. Then a new block.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can add <em>3-digit</em> numbers!', pic: Y2.END.pic, alt: Y2.END.alt, title: 'The stone yard', home: 'Add 2 big numbers at home. Start with the ones.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, Y2): the bins in the yard; now three short sums: hundreds, tens, ones, then put them together. */
  var reteach = function (sc, back) { var p = pair(1), a = p[0], b = p[1], H = Math.floor(a / 100) * 100 + Math.floor(b / 100) * 100, T = a % 100 - a % 10 + b % 100 - b % 10, O = a % 10 + b % 10;
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: bin by bin!') + '<p class="hline">' + a + ' + ' + b + '. Blocks, then stacks, then stones.</p>');
    PV.next('Show me', function () {
      PV.nextHint = [H + ' + ' + T + ' + ' + O + '.', false];
      PV.ask(sc, { kind: 'pad', n: a + b, max: 3, say: 'Add the 3 parts.', show: '<div class="num" style="text-align:center">' + H + ' + ' + T + ' + ' + O + ' = ' + Q + '</div>', short: 'parts ' + a + ' + ' + b,
        keepDraw: function () { Y2.mat({ rows: [[Math.floor(a / 100), Math.floor(a / 10) % 10, a % 10], [Math.floor(b / 100), Math.floor(b / 10) % 10, b % 10]], tags: true }); },
        why: H + ' + ' + T + ' + ' + O + ' = <b>' + (a + b) + '</b>.' }, 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y2.SCENE, reteach: reteach, grower: { label: 'Stones', slots: 20 }, id: 'g2-add4', game: { game: 'yard', skill: 'MATH.OPS.L03.02' },
    skill: 'I can add 3-digit numbers.', builds: 'add1: add two 2-digit numbers', screens: S }); });
})();
