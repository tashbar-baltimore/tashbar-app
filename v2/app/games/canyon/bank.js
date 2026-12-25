/* v2/app/games/canyon/bank.js: CANYON WINGS, the mental math (seat ADV-CANYON, 2026-12-24; GAMES-2-REBUILD.md adventure #16,
   Meir 00:51 ET: "Canyon Wings: stunt-plane canyon obstacles and increasing maneuvers powered by mental math").
   Every question is one he works out in his head while the plane flies: three gates ahead, one has the answer.
   The two wrong gates are the two mistakes boys really make on that question (made 10 but kept the whole number, forgot the ten,
   added instead of times, a neighbour fact, lost a zero ...), so a miss names his mistake and shows the head-math way to do it.
   Missions:  K Cadet   (Grades 2-3): make 10 (8 + 5), take away across 10 (14 - 6), doubles and one more (6 + 7)
              A Ace     (Grades 3-4): to the next ten (47 + 8), add and take tens (63 + 30), add 29 as 30 - 1, times facts 2-5 and 10
              S Stunt   (Grades 4-6): times facts 6-9, times tens (7 x 40), sharing (56 / 8), split and times (23 x 4)
   Three legs of 6 gates each (18 questions); the first gate of a mission is shown first (Watch me), then done together (a coach line).
   Words: plain, one short line each; every miss line is 10 words or fewer. Money is never set here. */
(function () {
  'use strict';
  const rnd = (a, b, r) => a + Math.floor(r() * (b - a + 1));
  const pick = (arr, r) => arr[Math.floor(r() * arr.length)];
  const shuffle = (arr, r) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const MINUS = '\u2212', TIMES = '\u00d7', SHARE = '\u00f7';

  const missions = [
    { id: 'K', name: 'Cadet', grade: 'Grades 2-3', cruise: 20, legs: [['ten', 'ten', 'dbl', 'ten', 'take', 'ten'], ['take', 'ten', 'dbl', 'take', 'ten', 'take'], ['ten', 'take', 'dbl', 'take', 'ten', 'dbl']] },
    { id: 'A', name: 'Ace', grade: 'Grades 3-4', cruise: 22, legs: [['next', 'tens', 'next', 'fact5', 'tens', 'next'], ['near', 'fact5', 'next', 'near', 'tens', 'fact5'], ['near', 'next', 'fact5', 'near', 'fact5', 'tens']] },
    { id: 'S', name: 'Stunt Master', grade: 'Grades 4-6', cruise: 24, legs: [['fact9', 'fact9', 'xten', 'fact9', 'share', 'xten'], ['share', 'xten', 'fact9', 'split', 'share', 'fact9'], ['split', 'xten', 'share', 'split', 'fact9', 'split']] }
  ];
  const mission = (id) => missions.find((m) => m.id === id) || missions[0];

  /* one question of a kind: { q, say, ans, wrong: [[value, slip], [value, slip]] } */
  function make(kind, r) {
    let a, b, ans, w;
    switch (kind) {
      case 'ten': do { a = rnd(6, 9, r); b = rnd(11 - a, 9, r); if (a + b < 11) b = 11 - a; } while (Math.abs(a - b) === 1); ans = a + b;   /* 8 + 5: crosses 10 (6 + 7 and the like are the doubles kind's) */
        w = [[10 + b, 'kept'], [ans - 10, 'ten'], [ans + 1, 'count'], [ans - 1, 'count'], [ans + 2, 'off']];
        return { kind, a, b, ans, q: a + ' + ' + b, say: a + ' plus ' + b, wrong: w };
      case 'take': a = rnd(11, 17, r); b = rnd(a - 9, 9, r); if (b <= a - 10) b = a - 9; ans = a - b;   /* 14 - 6: crosses 10 */
        w = [[10 + (b - (a - 10)), 'flip'], [ans - 1, 'count'], [ans + 1, 'count'], [ans - 2, 'off']];
        return { kind, a, b, ans, q: a + ' ' + MINUS + ' ' + b, say: a + ' take away ' + b, wrong: w };
      case 'dbl': { a = rnd(3, 8, r); b = a + 1; ans = a + b;   /* 6 + 7 (or 7 + 6): double 6, one more */
        w = [[a + a, 'dbl'], [b + b, 'dbl2'], [ans + 2, 'off'], [ans - 2, 'off']];
        const sw = r() < 0.5;   /* rev3: both orders, so 4 doubles a flight are not the same few sums */
        return { kind, a, b, ans, q: sw ? b + ' + ' + a : a + ' + ' + b, say: sw ? b + ' plus ' + a : a + ' plus ' + b, wrong: w }; }
      case 'next': { const t = rnd(2, 8, r) * 10; const o = rnd(3, 9, r); a = t + o; b = rnd(11 - o, 9, r); if (o + b < 11) b = 11 - o; ans = a + b;   /* 47 + 8 */
        w = [[ans - 10, 'ten'], [ans + 10, 'ten'], [ans + 1, 'count'], [ans - 1, 'count']];
        return { kind, a, b, ans, q: a + ' + ' + b, say: a + ' plus ' + b, wrong: w }; }
      case 'tens': { const add = r() < 0.5, t = rnd(2, 5, r) * 10;   /* stays under 100 */
        a = (add ? rnd(1, 9 - t / 10, r) : rnd(t / 10 + 1, 9, r)) * 10 + rnd(1, 9, r);
        if (add) { b = t; ans = a + b; w = [[a + t / 10, 'ones'], [a + 10, 'tens'], [ans + 10, 'ten'], [ans + 1, 'count']]; return { kind, a, b, ans, q: a + ' + ' + b, say: a + ' plus ' + b, wrong: w }; }
        b = t; ans = a - b; w = [[a - t / 10, 'ones'], [a - 10, 'tens'], [ans - 10, 'ten'], [ans - 1, 'count']]; return { kind, a, b, ans, q: a + ' ' + MINUS + ' ' + b, say: a + ' take away ' + b, wrong: w }; }
      case 'near': a = rnd(2, 6, r) * 10 + rnd(1, 9, r); b = rnd(1, 4, r) * 10 + 9; if (a + b > 99) a -= 20; ans = a + b;   /* 45 + 29 */
        w = [[ans + 1, 'fix'], [ans - 10, 'ten'], [ans + 10, 'ten'], [ans - 1, 'count']];
        return { kind, a, b, ans, q: a + ' + ' + b, say: a + ' plus ' + b, wrong: w };
      case 'fact5': a = pick([2, 3, 4, 5, 10], r); b = rnd(3, 9, r); if (r() < 0.5) [a, b] = [b, a]; ans = a * b;
        w = [[a + b, 'add'], [ans + Math.min(a, b), 'fact'], [ans - Math.min(a, b), 'fact'], [ans + Math.max(a, b), 'fact']];
        return { kind, a, b, ans, q: a + ' ' + TIMES + ' ' + b, say: a + ' times ' + b, wrong: w };
      case 'fact9': a = rnd(6, 9, r); b = rnd(4, 9, r); if (r() < 0.5) [a, b] = [b, a]; ans = a * b;
        w = [[ans + Math.max(a, b), 'fact'], [ans - Math.max(a, b), 'fact'], [ans + Math.min(a, b), 'fact'], [ans - Math.min(a, b), 'fact'], [ans + 2, 'off'], [ans - 2, 'off']];
        return { kind, a, b, ans, q: a + ' ' + TIMES + ' ' + b, say: a + ' times ' + b, wrong: w };
      case 'xten': a = rnd(3, 9, r); b = rnd(2, 9, r) * 10; ans = a * b;   /* 7 x 40 */
        w = [[a * b / 10, 'zero'], [a * b * 10, 'zero2'], [ans + b, 'fact'], [ans - b, 'fact']];
        return { kind, a, b, ans, q: a + ' ' + TIMES + ' ' + b, say: a + ' times ' + b, wrong: w };
      case 'share': b = rnd(3, 9, r); ans = rnd(3, 9, r); a = ans * b;   /* 56 / 8 */
        w = [[ans - 1, 'share'], [ans + 1, 'share'], [ans + 2, 'share'], [ans - 2, 'share']];   /* the quotient next to it: check by times */
        return { kind, a, b, ans, q: a + ' ' + SHARE + ' ' + b, say: a + ' divided by ' + b, wrong: w };
      case 'split': { const t = rnd(1, 4, r) * 10, o = rnd(2, 8, r); a = t + o; b = rnd(3, 6, r); ans = a * b;   /* 23 x 4 */
        w = [[t * b + o, 'part'], [ans + 10, 'ten'], [ans - 10, 'ten'], [ans + b, 'fact'], [ans - b, 'fact']];
        return { kind, a, b, ans, q: a + ' ' + TIMES + ' ' + b, say: a + ' times ' + b, wrong: w }; }
    }
    throw new Error('kind ' + kind);
  }
  /* gates: three different positive answers. Where the answer sits (smallest, middle, largest) is picked evenly,
     so a boy cannot find it by its size; the wrong rings are real slips, the first-named slip first */
  function gates(it, r) {
    const seen = new Set([it.ans]), up = [], down = [];
    for (const [v, s] of it.wrong) if (v > 0 && v % 1 === 0 && !seen.has(v)) { seen.add(v); (v > it.ans ? up : down).push([v, s]); }
    const want = Math.floor(r() * 3);   /* 0: answer smallest, 1: middle, 2: largest */
    const tries = [want, (want + 1) % 3, (want + 2) % 3]; let w = null;
    for (const p of tries) {
      const nd = p, nu = 2 - p;   /* wrong rings below and above */
      if (down.length >= nd && up.length >= nu) { w = down.slice(0, nd).concat(up.slice(0, nu)); break; }
    }
    if (!w) { w = down.concat(up).slice(0, 2); let k = 1; while (w.length < 2) { const v = it.ans + k; k++; if (!seen.has(v)) { seen.add(v); w.push([v, 'off']); } } }
    const list = shuffle([[it.ans, null], w[0], w[1]], r);
    it.chutes = list.map((x) => x[0]); it.slipOf = {}; list.forEach(([v, s]) => { if (s) it.slipOf[v] = s; });
    return it;
  }

  function deal(id, rr) {
    const r = rr || Math.random, M = mission(id);
    /* rev3: no sum twice in one flight (8 + 9 and 9 + 8 count as the same sum); only a missed one comes back */
    const used = new Set(), key = (it) => /[+\u00d7]/.test(it.q) ? it.q.split(/ [+\u00d7] /).map(Number).sort((x, y) => x - y).join(it.q.includes('+') ? '+' : 'x') : it.q;
    const legs = M.legs.map((kinds, L) => kinds.map((kind, i) => { let it, n = 0; do { it = gates(make(kind, r), r); } while (n++ < 40 && (it.chutes.some((v) => v <= 0) || used.has(key(it)))); used.add(key(it)); it.leg = L; it.n = i; return it; }));
    legs[0][0].model = true; legs[0][1].coach = true;   /* Watch me, then together */
    return { legs };
  }

  /* the miss lines (10 words or fewer) */
  const D = (it, v) => Math.abs(v - it.ans);
  const groupsOf = (it, v) => { for (const d of [it.a, it.b]) { const o = d === it.a ? it.b : it.a; if (v % d === 0 && Math.abs(v / d - o) === 1) return [d, v / d]; } return null; };
  const WHY = {
    kept: (it) => it.a + ' + ' + (10 - it.a) + ' is 10. Then add ' + (it.b - (10 - it.a)) + ', not ' + it.b + '.',
    count: (it, v) => 'That is 1 too ' + (v > it.ans ? 'many' : 'few') + '. Count again.',
    off: (it, v) => 'That is ' + D(it, v) + ' too ' + (v > it.ans ? 'many' : 'few') + '. Do each step again.',
    flip: (it) => 'Take ' + it.b + ' from ' + it.a + ', not ' + (it.a % 10) + ' from ' + it.b + '.',
    dbl: (it) => it.a + ' + ' + it.a + ' = ' + (2 * it.a) + '. Then 1 more.',
    dbl2: (it) => it.b + ' + ' + it.b + ' = ' + (2 * it.b) + '. Take 1 off.',
    ten: (it, v) => 'That is 10 too ' + (v > it.ans ? 'many' : 'few') + '. Check the tens.',
    ones: (it) => (it.q.includes('+') ? 'Add the tens to the tens,' : 'Take the tens from the tens,') + ' not the ones.',
    tens: (it) => 'That moved 1 ten. Move ' + it.b / 10 + ' tens.',
    fix: (it) => 'You added ' + (it.b + 1) + '. Now take 1 away.',
    add: (it) => 'That is ' + it.a + ' + ' + it.b + '. This is times.',
    fact: (it, v) => { const g = groupsOf(it, v); return g ? 'That is ' + g[0] + ' ' + TIMES + ' ' + g[1] + '. You need ' + it.a + ' ' + TIMES + ' ' + it.b + '.' : WHY.off(it, v); },
    near: (it, v) => WHY.off(it, v),
    share: (it, v) => v + ' ' + TIMES + ' ' + it.b + ' = ' + v * it.b + ', not ' + it.a + '.',
    zero: (it) => it.a + ' ' + TIMES + ' ' + it.b / 10 + ' = ' + it.a * it.b / 10 + '. Then put one 0.',
    zero2: (it) => it.a + ' ' + TIMES + ' ' + it.b / 10 + ' = ' + it.a * it.b / 10 + '. Put only one 0.',
    part: (it) => 'Times the ones too: ' + (it.a % 10) + ' ' + TIMES + ' ' + it.b + '.'
  };
  function judge(it, v) {
    v = +v; if (v === it.ans) return { ok: true };
    let slip = it.slipOf && it.slipOf[v] || 'off';
    if (slip === 'count' && Math.abs(v - it.ans) !== 1) slip = 'off';
    return { ok: false, slip, why: (WHY[slip] || WHY.off)(it, v) };
  }
  /* How to do it: the head-math way, short steps */
  function howTo(it) {
    const { a, b, ans } = it;
    switch (it.kind) {
      case 'ten': return [a + ' needs ' + (10 - a) + ' to make 10.', 'Take ' + (10 - a) + ' from the ' + b + '. ' + (b - (10 - a)) + ' is left.', '10 + ' + (b - (10 - a)) + ' = ' + ans + '.'];
      case 'take': return [a + ' ' + MINUS + ' ' + (a - 10) + ' = 10.', 'Take ' + (b - (a - 10)) + ' more from 10.', '10 ' + MINUS + ' ' + (b - (a - 10)) + ' = ' + ans + '.'];
      case 'dbl': return [a + ' + ' + a + ' = ' + (2 * a) + '.', b + ' is 1 more than ' + a + '.', (2 * a) + ' + 1 = ' + ans + '.'];
      case 'next': { const up = 10 - a % 10, nx = a + up; return [a + ' needs ' + up + ' to make ' + nx + '.', b + ' is ' + up + ' and ' + (b - up) + '.', nx + ' + ' + (b - up) + ' = ' + ans + '.']; }
      case 'tens': return it.q.includes('+') ? ['Add the tens: ' + Math.floor(a / 10) + ' tens + ' + b / 10 + ' tens = ' + Math.floor(ans / 10) + ' tens.', 'The ones stay ' + a % 10 + '.', 'So ' + ans + '.']
        : ['Take the tens: ' + Math.floor(a / 10) + ' tens ' + MINUS + ' ' + b / 10 + ' tens = ' + Math.floor(ans / 10) + ' tens.', 'The ones stay ' + a % 10 + '.', 'So ' + ans + '.'];
      case 'near': return [b + ' is ' + (b + 1) + ' take away 1.', a + ' + ' + (b + 1) + ' = ' + (ans + 1) + '.', (ans + 1) + ' ' + MINUS + ' 1 = ' + ans + '.'];
      case 'fact5': { const n = [10, 5, 2].find((x) => x === a || x === b) || Math.min(a, b), g = a * b / n; const run = []; for (let i = 1; i <= g; i++) run.push(n * i);
        return [a + ' ' + TIMES + ' ' + b + ': count by ' + n + ', ' + g + ' times.', run.join(', ') + '.', 'So ' + ans + '.']; }
      case 'fact9': { const big = Math.max(a, b), sm = Math.min(a, b);
        if (big === 9) return [sm + ' ' + TIMES + ' 10 = ' + sm * 10 + '.', 'Take one ' + sm + ' away.', sm * 10 + ' ' + MINUS + ' ' + sm + ' = ' + ans + '.'];
        if (sm % 2 === 0) return [big + ' ' + TIMES + ' ' + sm / 2 + ' = ' + big * sm / 2 + '.', 'Double it.', big * sm / 2 + ' + ' + big * sm / 2 + ' = ' + ans + '.'];
        return [big + ' ' + TIMES + ' ' + (sm - 1) + ' = ' + big * (sm - 1) + '.', 'Add one more ' + big + '.', big * (sm - 1) + ' + ' + big + ' = ' + ans + '.']; }
      case 'xten': return [a + ' ' + TIMES + ' ' + b / 10 + ' = ' + a * b / 10 + '.', b + ' is ' + b / 10 + ' tens, so times 10.', a * b / 10 + ' ' + TIMES + ' 10 = ' + ans + '.'];
      case 'share': return [a + ' ' + SHARE + ' ' + b + ': what times ' + b + ' is ' + a + '?', ans + ' ' + TIMES + ' ' + b + ' = ' + a + '.', 'So ' + ans + '.'];
      case 'split': { const t = a - a % 10, o = a % 10; return [a + ' is ' + t + ' and ' + o + '.', t + ' ' + TIMES + ' ' + b + ' = ' + t * b + '. ' + o + ' ' + TIMES + ' ' + b + ' = ' + o * b + '.', t * b + ' + ' + o * b + ' = ' + ans + '.']; }
    }
    return ['Work it out, then fly through that gate.'];
  }
  /* the "Watch me" line for the first gate: the first step of the head-math way */
  const watch = (it) => howTo(it);

  window.CANYONBANK = { missions, mission, deal, judge, howTo, watch, make, gates, WHY };
})();
