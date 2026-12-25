/* v2/app/games/parkour/bank.js: SKYLINE PARKOUR, the integer math (seat ADV-PARKOUR, 2026-12-25; GAMES-2-REBUILD.md adventure #20,
   Meir 00:51 ET: "Skyline Parkour: climb/leap/route across rooftops; spelling, grammar and math select routes and earned special moves").
   Skill: Grade 6, add and take away negative numbers (g6-math/int7a, MATH.NUM.L07.01). The city is a number line standing up:
   street level is 0, roofs are above it (+), the cellars, docks and subway are below it (-). The sign is the move.
   Three jobs a shift, each a different action:
     LIFT  he rides the window-washer lift: start at a, go b, stop on the floor he worked out (a + b, a - b).
     RUN   he runs the rooftops and leaps into the door on the level the call names (three levels, two of them real slips).
     ZIP   he types how far the line drops or climbs (the change: end - start), and his own number flies him.
   Missions:  R Rookie      (numbers to 10, every floor named)
              U Runner      (numbers to 20, a name every 5 floors)
              F Free Runner (numbers to 40, a name every 5 floors on a taller tower; more take-away-a-negative)
   Every wrong value names the real slip (wrong side of 0, added the sizes, two minuses read as one, counted the start floor,
   end and start swapped). Words: one short line each, every miss line 10 words or fewer. Money is never set here. */
(function () {
  'use strict';
  const M_ = '\u2212';
  const N = (v) => (v < 0 ? M_ + Math.abs(v) : String(v));                 /* -3 -> "−3" */
  const P = (v) => (v < 0 ? '(' + N(v) + ')' : String(v));                 /* the second number: 4 + (−7) */
  const SAY = (v) => (v < 0 ? 'negative ' + Math.abs(v) : String(v));
  const rnd = (a, b, r) => a + Math.floor(r() * (b - a + 1));
  const pick = (arr, r) => arr[Math.floor(r() * arr.length)];

  const missions = [
    { id: 'R', name: 'Rookie', grade: 'Numbers to 10', lim: 10, label: 1, lift: [-10, 12], kinds: ['pn', 'np', 'ps', 'pn', 'mn', 'nn', 'np', 'ps', 'ns'] },
    { id: 'U', name: 'Runner', grade: 'Numbers to 20', lim: 20, label: 5, lift: [-20, 20], kinds: ['pn', 'np', 'ps', 'mn', 'nn', 'ns', 'mn', 'np'] },
    { id: 'F', name: 'Free Runner', grade: 'Numbers to 40', lim: 40, label: 5, lift: [-40, 40], kinds: ['mn', 'ns', 'nn', 'pn', 'mn', 'np', 'ps', 'mnn'] }
  ];
  const mission = (id) => missions.find((m) => m.id === id) || missions[0];

  /* one question: { kind, a, b, op, ans, q, say } ; a + b or a - b, where b may be negative */
  function make(kind, lim, r) {
    let a, b, op = '+', t = 0;
    do {
      t++;
      switch (kind) {
        case 'pn': a = rnd(1, lim, r); b = -rnd(1, lim, r); if (r() < 0.75 && -b <= a && a < lim) b = -rnd(a + 1, Math.min(lim, a + lim), r); break;   /* 4 + (−7): mostly crosses 0 */
        case 'np': a = -rnd(1, lim, r); b = rnd(1, lim, r); break;                                                      /* −6 + 9 */
        case 'nn': a = -rnd(1, lim - 1, r); b = -rnd(1, lim - 1, r); break;                                             /* −6 + (−3) */
        case 'ps': op = '-'; a = rnd(0, lim - 1, r); b = rnd(a + 1, lim, r); break;                                     /* 3 − 8 */
        case 'mn': op = '-'; a = rnd(-lim + 1, lim - 1, r); b = -rnd(1, lim - 1, r); break;                             /* 4 − (−3) */
        case 'mnn': op = '-'; a = -rnd(2, lim, r); b = -rnd(1, lim, r); break;                                          /* −9 − (−4) */
        case 'ns': op = '-'; a = -rnd(1, lim - 1, r); b = rnd(1, lim - 1, r); break;                                    /* −6 − 4 */
      }
    } while ((Math.abs(op === '+' ? a + b : a - b) > lim || Math.abs(a) > lim || Math.abs(b) > lim || (op === '+' ? a + b : a - b) === 0 || Math.abs(a) === Math.abs(b)) && t < 200);
    const ans = op === '+' ? a + b : a - b;
    const q = N(a) + ' ' + (op === '+' ? '+' : M_) + ' ' + P(b);
    const say = SAY(a) + (op === '+' ? ' plus ' : ' minus ') + SAY(b);
    return { kind, a, b, op, ans, q, say };
  }
  /* the zip line: from level s to level e; the change is e - s */
  function makeZip(lim, r) {
    let s, e, t = 0;
    do { t++; s = rnd(-lim, lim, r); e = rnd(-lim, lim, r); }
    while ((s === e || Math.abs(e - s) < 3 || Math.abs(e - s) > lim * 1.5 || !(s < 0 || e < 0) || (s > 0) === (e > 0) && r() < 0.6 || s === 0 || e === 0 || Math.abs(s) === Math.abs(e)) && t < 400);
    return { kind: 'chg', s, e, a: e, b: s, op: '-', ans: e - s, q: 'From ' + N(s) + ' to ' + N(e), say: 'from ' + SAY(s) + ' to ' + SAY(e) };
  }

  /* the real slips for this question: [[value, slip], ...] (no value twice, never the answer) */
  function slips(it) {
    const { a, b, op, ans } = it, out = [];
    const add = (v, s) => { if (v !== ans && !out.some((o) => o[0] === v)) out.push([v, s]); };
    if (it.kind === 'chg') {
      const s = it.s, e = it.e;
      add(s - e, ans < 0 ? 'downneg' : 'upplus');   /* 7 to −5 typed 12: the size without its sign (it is also start − end) */
      if ((s > 0) !== (e > 0)) { const c = Math.abs(Math.abs(s) - Math.abs(e)); if (c) { add(Math.sign(ans) * c, 'cross'); add(-Math.sign(ans) * c, 'cross'); } }   /* 7 to −5: found 7 − 5 */
      add(s + e, 'order');   /* −3 to −9 typed −12: added the two numbers */
      add(ans + 1, 'count'); add(ans - 1, 'count');
      return out;
    }
    if (op === '-' && b < 0) add(a + b, 'twominus');                       /* 4 − (−3): took 3 away (named before 'sign' and 'sizes': 0 − (−5) -> −5 and −2 − (−4) -> −6 are this slip) */
    add(-ans, 'sign');
    if (op === '+' && a < 0 && b < 0) add(-Math.abs(a - b), 'both');       /* −6 + (−3): took the sizes apart */
    if (op === '-' && a < 0 && b > 0) add(a + b, 'both');                  /* −6 − 4 went up */
    const mv = op === '+' ? b : -b, sa = Math.abs(a), sm = Math.abs(mv);   /* the move he really makes */
    if (a !== 0 && (a > 0) !== (mv > 0)) { add(Math.sign(a) * (sa + sm), 'sizes'); add(Math.sign(mv) * (sa + sm), 'sizes'); }   /* up and down: added the sizes */
    add(ans + (ans > 0 ? 1 : -1), 'count'); add(ans - (ans > 0 ? 1 : -1), 'count');
    return out;
  }
  /* a stop that is no named slip still gets the move (REV-ADV-PARKOUR SHOULD 3): "From 4, go down 7." */
  const moveHint = (it) => { if (it.kind === 'chg') return 'Change = end − start.'; const mv = it.op === '+' ? it.b : -it.b; return 'From ' + N(it.a) + ', go ' + (mv > 0 ? 'up ' : 'down ') + Math.abs(mv) + '.'; };
  const LINE = {
    sign: (it, v) => N(v) + ' is on the wrong side of 0.',
    sizes: () => 'Up and down cancel. Take the smaller size away.',
    twominus: () => 'Take away a negative: go up. Add the opposite.',
    both: () => 'Both moves go down. Add the sizes.',
    count: () => 'Off by one. Count the moves, not the floors.',
    order: () => 'Change is end minus start.',
    downneg: () => 'Going down is negative. Change = end \u2212 start.',
    upplus: () => 'Going up is positive. Change = end \u2212 start.',
    cross: () => 'Crossing 0: add the part above and below.',
    high: (it, v) => N(v) + ' is too high. ' + moveHint(it),
    low: (it, v) => N(v) + ' is too low. ' + moveHint(it)
  };
  function judge(it, v) {
    v = +v; if (v === it.ans) return { ok: true };
    const s = slips(it).find((o) => o[0] === v), slip = s ? s[1] : (v > it.ans ? 'high' : 'low');
    return { ok: false, slip, why: LINE[slip](it, v) };
  }

  /* "How to do it": the steps on the standing number line (true equations, checked by v2/tests/parkour.js) */
  function howTo(it) {
    const { a, b, op, ans } = it;
    if (it.kind === 'chg') {
      const s = it.s, e = it.e, d = ans < 0 ? 'down' : 'up';
      const st = ['Change = end ' + M_ + ' start.', N(e) + ' ' + M_ + ' ' + P(s) + ' = ' + N(ans)];
      if ((s > 0) !== (e > 0)) st.splice(1, 0, 'From ' + N(s) + ' to 0 is ' + Math.abs(s) + '. From 0 to ' + N(e) + ' is ' + Math.abs(e) + '.', Math.abs(s) + ' + ' + Math.abs(e) + ' = ' + Math.abs(ans) + ' floors ' + d + '.');
      else st.splice(1, 0, Math.abs(ans) + ' floors ' + d + '.');
      return st;
    }
    const mv = op === '+' ? b : -b, d = mv < 0 ? 'down' : 'up';
    const st = ['Start at ' + N(a) + '.'];
    if (op === '-') st.push('Take away ' + N(b) + ': add the opposite. ' + N(a) + ' + ' + P(-b) + '.');
    else st.push('Plus ' + N(b) + ': go ' + d + ' ' + Math.abs(b) + '.');
    if (a !== 0 && (a > 0) !== (mv > 0) && Math.abs(mv) > Math.abs(a)) st.push(d[0].toUpperCase() + d.slice(1) + ' ' + Math.abs(a) + ' to 0. Then ' + (Math.abs(mv) - Math.abs(a)) + ' more: ' + N(ans) + '.');
    else st.push('Go ' + d + ' ' + Math.abs(mv) + ' from ' + N(a) + ': ' + N(ans) + '.');
    st.push(it.q + ' = ' + N(ans));
    return st;
  }

  /* three levels for the rooftop run: the answer and two real slips, the answer lowest, middle or highest about a third each */
  function chutes(it, lim, r) {
    /* every pair of real slips (never two off-by-ones, never three levels in a row), grouped by where the answer lands; a position is
       picked first (lowest, middle, highest equally among those this call can make), then a pair (REV-ADV-PARKOUR-1 MUST 2) */
    const c = slips(it).filter((o) => Math.abs(o[0]) <= lim * 2 && o[0] !== it.ans), by = [[], [], []];
    for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) {
      if (c[i][1] === 'count' && c[j][1] === 'count') continue;
      const all = [it.ans, c[i][0], c[j][0]].sort((p, q) => q - p);
      if (all[0] - all[1] === 1 && all[1] - all[2] === 1) continue;
      by[all.indexOf(it.ans)].push({ all, nc: (c[i][1] === 'count') + (c[j][1] === 'count') });
    }
    const ok = [0, 1, 2].filter((k) => by[k].length);
    if (!ok.length) return [it.ans + 4, it.ans, it.ans - 3];
    /* the middle is the easiest place to make, so when all three places are possible the middle is picked less (measured in v2/tests/parkour.js) */
    const k = ok.length === 3 ? pick([0, 0, 0, 1, 1, 2, 2, 2], r) : pick(ok, r);
    /* the real sign and take-away-a-negative slips come first; an off-by-one door only when nothing else fits (REV-ADV-PARKOUR SHOULD 2) */
    const best = by[k].filter((p) => p.nc === 0);
    return pick(best.length && r() < 0.8 ? best : by[k], r).all;
  }

  /* a shift: 8 lift calls, 8 rooftop doors, 6 zip lines; the first of each job is Watch me, the second is done together */
  function deal(id, seed) {
    const M = mission(id); let s = seed == null ? (Math.random() * 1e9) | 0 : seed;
    const r = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
    const seen = new Set();
    const one = (kind) => { for (let t = 0; t < 80; t++) { const it = kind === 'chg' ? makeZip(M.lim, r) : make(kind, M.lim, r); const k = it.q; if (!seen.has(k)) { seen.add(k); return it; } } return kind === 'chg' ? makeZip(M.lim, r) : make(kind, M.lim, r); };
    const job = (n, kinds, off) => Array.from({ length: n }, (_, i) => { const it = one(kinds[(i + off) % kinds.length]); if (i === 0) it.model = true; if (i === 1) it.coach = true; return it; });
    const lift = job(8, M.kinds, 0), run = job(8, M.kinds, 3).map((it) => Object.assign(it, { doors: chutes(it, M.lim, r) })), zip = job(6, ['chg'], 0);
    return { M, lift, run, zip };
  }

  window.PARKOURBANK = { missions, mission, deal, judge, howTo, slips, chutes, make, makeZip, N, P, SAY, LINE };
})();
