/* The Trail Riders, THE STOPS (G-MOTO depth, 2026-12-25): on the High Trail the ride has two stops that use the level's own skill.
   LOAD THE TRAILER at Zaidy's yard, before the first jump: he loads the sacks himself, one by one, onto the trailer the bike pulls.
   FUEL UP at the hut, half way: he pumps the liters himself into the tank.
   He decides how many. Nothing is picked from a list: he loads or pumps until he thinks it is right, then hitches up or caps the tank.
   What he loaded rides with him: too many and the bike is slow and a sack falls off at the next jump; too few and a family gets none;
   too little fuel and the engine sputters; too much and the bike is heavy.
   Every item here is listed in full (all()) so the test checks every one; the numbers are whole and at most MAX.
   The page never holds the answer: judge() works it out again from the item's own numbers. */
(function () {
  const MAX = 20, CAP = 24;   /* answers are at most 20; the trailer and the pump go to 24, so "full" never gives the answer away */
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  /* one item: the words he reads, what he loads, the right number, the steps in "How to do it" */
  function list(lv, kind) {
    const o = [];
    if (lv === 'H1' && kind === 'load') {   /* ratio: a sacks of flour for every b sacks of sugar */
      for (let a = 2; a <= 5; a++) for (let b = 2; b <= 5; b++) for (let n = 2; n <= 4; n++) if (a !== b && gcd(a, b) === 1 && a * n <= 16 && b * n <= 16)
        o.push({ lv, kind, unit: 'sacks', thing: 'flour', n: [a, b, n], t: 'For every ' + b + ' sacks of sugar, load ' + a + ' sacks of flour. The bakery wants ' + (b * n) + ' sacks of sugar. Load the flour.',
          steps: [b + ' sugar goes with ' + a + ' flour.', (b * n) + ' sugar is ' + b + ' × ' + n + '.', 'So the flour is ' + a + ' × ' + n + ' = ' + (a * n) + '.'] });
    }
    if (lv === 'H1' && kind === 'fuel') {   /* ratio: L liters take the bike d km */
      [2, 3].forEach(L => [5, 7, 9, 10].forEach(d => { for (let m = 2; m <= 5; m++) if (L * m <= 15)
        o.push({ lv, kind, unit: 'liters', n: [L, d, m], t: L + ' liters take the bike ' + d + ' km. The next hut is ' + (d * m) + ' km away. Pump the liters.',
          steps: [d + ' km needs ' + L + ' liters.', (d * m) + ' km is ' + d + ' × ' + m + '.', 'So pump ' + L + ' × ' + m + ' = ' + (L * m) + ' liters.'] }); }));
    }
    if (lv === 'H2' && kind === 'load') {   /* unit rate: f families get s sacks, each the same */
      for (let f = 2; f <= 4; f++) for (let per = 2; per <= 4; per++) for (let F = 3; F <= 5; F++) if (F !== f && per * F <= MAX && per * f <= MAX)
        o.push({ lv, kind, unit: 'sacks', thing: 'potatoes', n: [f, per, F], t: f + ' families get ' + (f * per) + ' sacks of potatoes. Each family gets the same. Load sacks for ' + F + ' families.',
          steps: [(f * per) + ' sacks ÷ ' + f + ' families = ' + per + ' for 1 family.', F + ' families × ' + per + ' = ' + (F * per) + ' sacks.'] });
    }
    if (lv === 'H2' && kind === 'fuel') {   /* unit rate: d km on L liters; the hut is D km away (never a plain multiple of L) */
      [4, 5, 6, 8].forEach(u => [2, 3, 4, 5].forEach(L => { for (let N = 2; N <= 12; N++) if (N !== L && N % L && L % N)
        o.push({ lv, kind, unit: 'liters', n: [u, L, N], t: 'The bike rode ' + (u * L) + ' km on ' + L + ' liters. The next hut is ' + (u * N) + ' km away. Pump the liters.',
          steps: [(u * L) + ' km ÷ ' + L + ' liters = ' + u + ' km for 1 liter.', (u * N) + ' km ÷ ' + u + ' = ' + N + ' liters.'] }); }));
    }
    if (lv === 'H3') {   /* percent of: fill the trailer (sacks) or the tank (liters) to P% */
      const T = kind === 'load' ? [10, 16, 20] : [10, 12, 16, 20];
      T.forEach(t => [10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90].forEach(p => { const a = t * p / 100; if (Number.isInteger(a) && a >= 2)
        o.push({ lv, kind, unit: kind === 'load' ? 'sacks' : 'liters', thing: 'rice', n: [t, p], t: kind === 'load' ? 'The trailer holds ' + t + ' sacks. Fill it ' + p + '% full.' : 'The tank holds ' + t + ' liters. Fill it ' + p + '% full.',
          steps: [p + '% means ' + p + ' out of 100.', p + '% of ' + t + ' = ' + p + ' ÷ 100 × ' + t + '.', 'That is ' + a + '.'] }); }));
    }
    if (lv === 'H4') {   /* percent of change: last time B, this time P% more (or fewer) */
      [4, 8, 10, 12, 16, 20].forEach(b => [10, 20, 25, 50, 75].forEach(p => [1, -1].forEach(s => { const c = b * p / 100, a = b + s * c; if (Number.isInteger(c) && a >= 2 && a <= MAX)
        o.push({ lv, kind, unit: kind === 'load' ? 'crates' : 'liters', thing: 'apples', n: [b, p, s], t: kind === 'load' ? 'Last week the store took ' + b + ' crates of apples. This week it wants ' + p + '% ' + (s > 0 ? 'more' : 'fewer') + '. Load the crates.' : 'The last ride took ' + b + ' liters. This ride is ' + p + '% ' + (s > 0 ? 'longer' : 'shorter') + '. Pump the liters.',
          steps: [p + '% of ' + b + ' = ' + c + '.', (s > 0 ? b + ' + ' + c : b + ' − ' + c) + ' = ' + a + '.'] }); })));
    }
    return o;
  }
  function answer(x) { const n = x.n;
    if (x.lv === 'H1') return x.kind === 'load' ? n[0] * n[2] : n[0] * n[2];
    if (x.lv === 'H2') return x.kind === 'load' ? n[1] * n[2] : n[2];
    if (x.lv === 'H3') return n[0] * n[1] / 100;
    if (x.lv === 'H4') return n[0] + n[2] * n[0] * n[1] / 100;
    return NaN; }
  /* the mistakes a boy really makes here, named from his own number; else simply too many or too few */
  function judge(x, got) {
    const a = answer(x), n = x.n, load = x.kind === 'load', w = x.unit;
    if (got === a) return { ok: true, right: a };
    let slip = (load ? 'load: ' : 'fuel: ') + (got > a ? 'too many' : 'too few'), why = got > a ? 'Too many ' + w + '.' : 'Too few ' + w + '.';
    if (x.lv === 'H1' && load && got === n[1] * n[2] + (n[0] - n[1])) { slip = 'ratio: added'; why = 'You added. A ratio multiplies.'; }
    if (x.lv === 'H1' && load && got === n[1] * n[2]) { slip = 'ratio: same as sugar'; why = 'That is the sugar. Flour is different.'; }
    if (x.lv === 'H2' && load && got === n[0] * n[1]) { slip = 'rate: same families'; why = 'That is for ' + n[0] + ' families, not ' + n[2] + '.'; }
    if (x.lv === 'H2' && !load && got === n[0]) { slip = 'rate: km for 1 liter'; why = n[0] + ' is km for 1 liter. Divide again.'; }
    if (x.lv === 'H3' && got === n[1] && n[1] !== a) { slip = 'percent: used the percent'; why = n[1] + '% of ' + n[0] + ' is not ' + n[1] + '.'; }
    if (x.lv === 'H4' && got === n[0] * n[1] / 100) { slip = 'change: only the change'; why = 'That is only the change. Add it on.'; }
    if (x.lv === 'H4' && got === n[0] - n[2] * n[0] * n[1] / 100 && n[2] !== 0) { slip = 'change: wrong way'; why = n[2] > 0 ? 'More means bigger.' : 'Fewer means smaller.'; }
    return { ok: false, right: a, slip, why, more: got > a };
  }
  const all = (lv, kind) => list(lv, kind);
  /* the item for the page: the words and the unit, never the answer */
  function make(lv, kind, avoid) { const o = list(lv, kind).filter(x => x.t !== avoid); if (!o.length) return null; const x = o[Math.floor(Math.random() * o.length)];
    return { stop: kind, lv, unit: x.unit, thing: x.thing, t: x.t, cap: lv === 'H3' ? x.n[0] : CAP, _x: x }; }   /* H3: the trailer and the tank are full at their stated size (REV-G-MOTO-DEPTH SHOULD-1; every answer is at most 90% of it) */
  const has = (lv) => list(lv, 'load').length > 0 && list(lv, 'fuel').length > 0;
  /* How to do it: before he answers, every step but the last (he works out the last himself); after a miss, every step */
  const steps = (it, all) => all ? it._x.steps : it._x.steps.slice(0, -1).concat(['Now you work out the last step.']);
  window.TRAILSTOPS = { MAX, CAP, has, make, steps, judge: (it, got) => judge(it._x, got), all, answer };
})();
