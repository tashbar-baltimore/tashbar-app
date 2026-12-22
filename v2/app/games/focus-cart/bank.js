/* v2/app/games/focus-cart/bank.js: THE FRUIT CART (row C-FOCUS), its levels and its judge.
   The facts are The Sky Bridges' own fact items (v2/app/games/sky-bridges/bank.js, SKYBANK), and SKYBANK.judge is the only rule for
   right or wrong. The look-alikes are the real mistakes (v2/app/stage/focus.js, FOCUS.lures): the next fact in the table, the facts
   students mix up (54 for 7 × 8), the lesson's quick way done wrong, adding instead of times, the digits turned around.
   One level per Grade 3 times lesson (g3-math times1-4); a level never changes inside the game (FOCUS-TRAINING rule 2.3). From the
   second level on, 1 fact in 5 comes from an earlier level (mixed review, GREAT-GAMES 11). Load order: sky bank, focus.js, this file. */
(function () {
  var SB = window.SKYBANK, F = window.FOCUS;
  var NONE = { level: function () { return null; }, item: function () { return null; } };   /* read alone (v2/tests/half.js): the levels only */
  if (!SB) SB = NONE;
  var LV = [
    { id: 'T1', lesson: 'g3-math/times1', skill: 'MATH.OPS.L04.04', name: 'Times 0, 1, 2, 5 and 10', sky: ['M1', 'M2', 'M3'], review: [] },
    { id: 'T2', lesson: 'g3-math/times2', skill: 'MATH.OPS.L04.05', name: 'Times 3, 4 and 6', sky: ['M4', 'M5', 'M6'], review: ['M2', 'M3'], min: 3, max: 9 },
    { id: 'T3', lesson: 'g3-math/times3', skill: 'MATH.OPS.L04.06', name: 'Times 7, 8 and 9', sky: ['M7', 'M8', 'M9'], review: ['M4', 'M5', 'M6'], min: 3, max: 9 },
    { id: 'T4', lesson: 'g3-math/times4', skill: 'MATH.OPS.L04.01', name: 'Every times fact to 10 × 10', sky: ['MX'], review: [] }
  ];
  /* every fact of a level, once: [sky level, item number, review?]; a fact and its turnaround both stay (7 × 8 and 8 × 7) */
  var CACHE = {};
  var TAUGHT = { T1: [0, 1, 2, 5, 10], T2: [0, 1, 2, 3, 4, 5, 6, 10] };   /* the tables taught by this lesson and the ones before it (T3, T4: all) */
  function facts(id) {
    if (CACHE[id]) return CACHE[id];
    var L = null; LV.forEach(function (x) { if (x.id === id) L = x; }); if (!L) return [];
    var seen = {}, out = [];
    function take(list, rev) { list.forEach(function (s) { var c = (SB.level(s) || {}).count || 0;
      for (var i = 0; i < c; i++) { var it = SB.item(s, i); if (!it || it.op !== '×' || Math.min(it.a, it.b) < (L.min || 0) || Math.max(it.a, it.b) > (L.max || 10)) continue;   /* the lesson's numbers: times3 asks 7, 8 and 9 times 3 to 10 (its R(3, 9)), never 1 × 8 */ var k = it.a + 'x' + it.b; if (seen[k]) continue; seen[k] = 1; out.push([s, i, rev ? 1 : 0]); } }); }
    take(L.sky, false); take(L.review, true);
    return (CACHE[id] = out);
  }
  function rightOf(s, i) {   /* THE JUDGE names the right value: the one choice it says yes to */
    var ch = SB.choices(s, i, 4) || [];
    for (var k = 0; k < ch.length; k++) if (SB.judge(s, i, ch[k]).ok) return Number(ch[k]);
    return Number(SB.judge(s, i, '\u0000').right);
  }
  window.CARTBANK = {
    levels: LV.map(function (l) { return { id: l.id, lesson: l.lesson, skill: l.skill, name: l.name, count: facts(l.id).length }; }),
    level: function (id) { var o = null; this.levels.forEach(function (l) { if (l.id === id) o = l; }); return o; },
    bySkill: function (skill) { var o = null; this.levels.forEach(function (l) { if (l.skill === skill) o = l; }); return o; },
    /* the fact the page may show: the two numbers and the sign, never the answer */
    item: function (id, i) { var f = facts(id)[i]; if (!f) return null; var it = SB.item(f[0], f[1]); return { lv: id, i: i, a: it.a, b: it.b, op: '×', review: !!f[2], sky: f[0], si: f[1] }; },
    /* a row of crates: the right value and n look-alikes (n 1-2), as close as the pressure asks; shuffled, so its lane gives nothing away */
    row: function (id, i, n, close, rnd) {
      var f = facts(id)[i]; if (!f) return null; var it = SB.item(f[0], f[1]), r = rightOf(f[0], f[1]);
      /* a "way" reason only for a table this lesson or an earlier one taught (no "Double it" for 6 × 1 in times1) */
      var taught = TAUGHT[id], all = F.lures({ a: it.a, b: it.b, op: '×', right: r }).filter(function (x) { return x.kind !== 'way' || !taught || taught.indexOf(x.k) >= 0; });
      var lures = F.pick(all, n || 2, close || 1, rnd);
      return F.shuffle([{ v: String(r) }].concat(lures.map(function (x) { return { v: String(x.v), kind: x.kind, why: x.why, k: x.k }; })), rnd);
    },
    /* the choices only (for v2/tests and docs/v2-all/program/game-mistakes.js) */
    choices: function (id, i, k) { var r = this.row(id, i, (k || 3) - 1, 2); return r ? r.map(function (x) { return x.v; }) : null; },
    judge: function (id, i, sent) { var f = facts(id)[i]; if (!f) return { ok: false, right: '' }; return SB.judge(f[0], f[1], sent); }
  };
})();
