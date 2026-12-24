/* The Trail Riders: THE FORK (G-MOTO year-long levels, 2026-12-24, GAMES-2-REBUILD "Year-long mastery play").
   After some right jumps the trail splits at a signpost. Two signs, one skill question that COMPARES two things from the level's own skill:
     R3 Clock Tower Hill  which time is earlier          (the bell gate opens first)
     R4 Coin Creek        which pile is more money        (the toll bridge takes the bigger pile)
     R5 Red Canyon        which buy gives more change     (more change left for the next family)
     H1 Ratio Ridge       which is the better buy         (the lower price for 1)
     H2 Speed Switchbacks which rider is faster           (the faster rider's trail is the shortcut)
     H3 Percent Pass      which is more                   (percent of a number)
     H4 The Summit        which went up by more percent   (percent of change)
   R1 and R2 have no fork: R1 teaches the basic ride, R2 adds the rocks. The right sign is a shortcut (a free turbo burst); the other is the
   long way round with one short line why. No money, never counts toward mastery: a second job on a skill the lesson already taught.
   window.TRAILFORK.make(lv) -> { ask, say, signs: [a, b], right: 0|1, why } or null. Every value is worked out here from whole numbers. */
(function () {
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function two(a, b, ra, rb, ask, say, why) { const flip = Math.random() < 0.5; return { ask, say, signs: flip ? [b, a] : [a, b], right: (ra ? 0 : 1) ^ (flip ? 1 : 0), why }; }
  function hm(h, m) { return h + ':' + (m < 10 ? '0' : '') + m; }
  const COIN = { q: [25, 'quarter', 'quarters'], d: [10, 'dime', 'dimes'], n: [5, 'nickel', 'nickels'] };
  function cents(c) { return c >= 100 ? '$' + Math.floor(c / 100) + '.' + String(c % 100).padStart(2, '0') : c + '¢'; }
  const MAKE = {
    R3() { let h1, m1, h2, m2; do { h1 = 1 + rnd(11); m1 = 5 * rnd(12); h2 = Math.random() < 0.5 ? h1 : h1 + 1; m2 = 5 * rnd(12); } while (h1 * 60 + m1 === h2 * 60 + m2 || h2 > 12);
      const a = hm(h1, m1), b = hm(h2, m2), aFirst = h1 * 60 + m1 < h2 * 60 + m2, e = aFirst ? a : b, l = aFirst ? b : a;
      return two(a, b, aFirst, !aFirst, 'Which time is earlier?', 'Which time is earlier?', e + ' comes before ' + l + '.'); },
    R4() { let k1, k2, n1, n2, v1, v2; do { k1 = pick(['q', 'd', 'n']); k2 = pick(['q', 'd', 'n']); n1 = 2 + rnd(4); n2 = 2 + rnd(4); v1 = COIN[k1][0] * n1; v2 = COIN[k2][0] * n2; } while (k1 === k2 || v1 === v2);
      const a = n1 + ' ' + COIN[k1][2], b = n2 + ' ' + COIN[k2][2], big = v1 > v2;
      return two(a, b, big, !big, 'Which pile is more money?', 'Which pile is more money?', a + ' is ' + cents(v1) + '. ' + b + ' is ' + cents(v2) + '.'); },
    R5() { let p1, p2; do { p1 = 5 * (3 + rnd(17)); p2 = 5 * (3 + rnd(17)); } while (p1 === p2);
      const a = 'buy for ' + p1 + '¢', b = 'buy for ' + p2 + '¢', more = p1 < p2;   /* the cheaper buy leaves more change from $1 */
      return two(a, b, more, !more, 'Pay with $1. Which gives more change?', 'Pay with one dollar. Which gives more change?', '$1 − ' + p1 + '¢ = ' + (100 - p1) + '¢. $1 − ' + p2 + '¢ = ' + (100 - p2) + '¢.'); },
    H1() { let n1, n2, u1, u2; do { n1 = 2 + rnd(5); n2 = 2 + rnd(5); u1 = 1 + rnd(9); u2 = 1 + rnd(9); } while (u1 === u2 || n1 === n2);
      const a = n1 + ' for $' + n1 * u1, b = n2 + ' for $' + n2 * u2, better = u1 < u2;
      return two(a, b, better, !better, 'Which is the better buy?', 'Which is the better buy?', a + ' is $' + u1 + ' each. ' + b + ' is $' + u2 + ' each.'); },
    H2() { let s1, s2, h1, h2; do { s1 = 5 * (2 + rnd(11)); s2 = 5 * (2 + rnd(11)); h1 = 1 + rnd(4); h2 = 1 + rnd(4); } while (s1 === s2 || h1 === h2);
      const a = s1 * h1 + ' miles in ' + h1 + (h1 > 1 ? ' hours' : ' hour'), b = s2 * h2 + ' miles in ' + h2 + (h2 > 1 ? ' hours' : ' hour'), fast = s1 > s2;
      return two(a, b, fast, !fast, 'Which rider is faster?', 'Which rider is faster?', s1 * h1 + ' ÷ ' + h1 + ' = ' + s1 + ' miles an hour. ' + s2 * h2 + ' ÷ ' + h2 + ' = ' + s2 + ' miles an hour.'); },
    H3() { const P = [[10, 10], [20, 5], [25, 4], [50, 2]]; let p1, p2, b1, b2, v1, v2;
      do { p1 = pick(P); p2 = pick(P); b1 = p1[1] * (2 + rnd(9)) * (p1[0] === 10 ? 1 : 2); b2 = p2[1] * (2 + rnd(9)) * (p2[0] === 10 ? 1 : 2); v1 = b1 * p1[0] / 100; v2 = b2 * p2[0] / 100; }
      while (p1 === p2 || v1 === v2 || v1 % 1 || v2 % 1);
      const a = p1[0] + '% of ' + b1, b = p2[0] + '% of ' + b2, more = v1 > v2;
      return two(a, b, more, !more, 'Which is more?', 'Which is more?', a + ' = ' + v1 + '. ' + b + ' = ' + v2 + '.'); },
    H4() { const P = [10, 20, 25, 50]; let s1, s2, q1, q2;
      do { q1 = pick(P); q2 = pick(P); s1 = (100 / q1) * (1 + rnd(6)) * (q1 === 10 ? 1 : 2); s2 = (100 / q2) * (1 + rnd(6)) * (q2 === 10 ? 1 : 2); } while (q1 === q2 || s1 === s2);
      const e1 = s1 + s1 * q1 / 100, e2 = s2 + s2 * q2 / 100, a = s1 + ' → ' + e1, b = s2 + ' → ' + e2, more = q1 > q2;
      return two(a, b, more, !more, 'Which went up by more percent?', 'Which went up by more percent?', a + ' is up ' + q1 + '%. ' + b + ' is up ' + q2 + '%.'); }
  };
  window.TRAILFORK = { levels: Object.keys(MAKE), make(lv) { return MAKE[lv] ? MAKE[lv]() : null; } };
})();
