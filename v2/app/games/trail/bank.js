/* v2/app/games/trail/bank.js: THE TRAIL RIDERS item bank (2.0, seat G-MOTO: docs/v2-all/MATH-FINISH-PROMPT.md section 3, plan in
   docs/v2-all/pieces/G-MOTO-HANDOFF.md). Before every jump the student works out one problem; three ramp boards each carry an answer.
   The board he rides IS his answer. One board is right; the other two are the real mistakes students make in that lesson, each with a key
   (slip), a short miss line (at most 10 words) and a worked rule line. A smaller answer lands the bike short in the sand pit, a bigger
   one overshoots into the bushes: value v against the right value r (a board with no number lands short).
   One level per lesson it takes over (F2: the lesson's own skill and numbers), climbing h 1 (plain) to 3 (hardest).
   Items are made once from a fixed seed, so the judge, the kit (docs/v2-all/program/game-mistakes.js) and the tests see the same item i.
   TRAILBANK.item(lv, i) gives a copy with the boards shuffled (no place to learn); TRAILBANK.judge(lv, i, key) decides. */
(function () {
  'use strict';
  var seed = 20261221;
  function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
  function R(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  var CV = { q: 25, d: 10, n: 5, p: 1 }, CN = { q: ['quarter', 'quarters'], d: ['dime', 'dimes'], n: ['nickel', 'nickels'], p: ['penny', 'pennies'] };
  function fewest(n) { var o = []; ['q', 'd', 'n', 'p'].forEach(function (c) { while (n >= CV[c]) { o.push(c); n -= CV[c]; } }); return o; }
  function coinWords(cs) { var c = {}; cs.forEach(function (x) { c[x] = (c[x] || 0) + 1; });
    return ['q', 'd', 'n', 'p'].filter(function (x) { return c[x]; }).map(function (x) { return c[x] + ' ' + CN[x][c[x] > 1 ? 1 : 0]; }).join(' + '); }
  function T(h, m) { return h + ':' + (m < 10 ? '0' : '') + m; }
  function hr(h) { return ((h - 1 + 12) % 12) + 1; }

  /* each item: { kind, h, t (the card), say, pic, right: {key, v}, wrong: [{key, v, slip, why}], rule, eq: {good, bad} (the flag job) } */
  function item(kind, h, t, say, pic, rk, rv, wrongs, rule, eq) {
    return { kind: kind, h: h, t: t, say: say, pic: pic, right: { key: rk, v: rv }, wrong: wrongs, rule: rule, eq: eq || null };
  }
  function W(key, v, slip, why) { return { key: key, v: v, slip: slip, why: why }; }
  function sig(it) { return JSON.stringify([it.kind, it.t, it.pic, it.right.key]); }
  function keep(out, it) { distinct(it); if (it.wrong.length !== 2) return false; out.seen = out.seen || {}; var k = sig(it); if (out.seen[k]) return false; out.seen[k] = 1; out.push(it); return true; }
  function distinct(it) { var seen = {}; seen[it.right.key] = 1; it.wrong = it.wrong.filter(function (w) { if (seen[w.key]) return false; seen[w.key] = 1; return true; }); return it; }

  /* ---------- R1 (g2-math/len1) and R2 (g2-math/len2): length on a ruler ---------- */
  /* the ruler shown ends a little past the ribbon (2 to 4 more), so the numbers are big enough on a phone; never past the real ruler */
  function shown(max, end) { return Math.min(max, end + R(2, 4)); }
  function lenItems(u, RM) {   /* u: 'in' or 'cm'; RM: the ruler's last number */
    var U = u === 'in' ? 'inches' : 'cm', out = [], k, n, s, a, b, it;
    var z0 = out.length; for (k = 0; out.length - z0 < 9 && k < 2000; k++) {   /* the ribbon starts at 0 */
      n = R(3, RM - 1); var max = shown(RM, n);
      var zw = [W((n + 1) + ' ' + U, n + 1, 'lines', 'Count the spaces between lines, not the lines.'), W((n - 1) + ' ' + U, n - 1, 'early', 'Read the number right where the ribbon ends.')];
      if (Math.abs(max - n - n) > 1 && max - n !== n + 1 && max - n !== n - 1) zw.push(W((max - n) + ' ' + U, max - n, 'empty', 'Measure the ribbon, not the empty part.'));
      zw.sort(function () { return rnd() - 0.5; });
      it = item('zero', 1, 'How long is the ribbon?', 'How long is the ribbon? Count the ' + U + '.', { ruler: { start: 0, len: n, u: u, max: max } },
        n + ' ' + U, n, zw.slice(0, 2),
        'It starts at 0 and ends at ' + n + '. ' + n + ' ' + U + '.', { good: 'from 0 to ' + n, bad: 'from 0 to ' + (n + 1) });
      keep(out, it);
    }
    var o0 = out.length; for (k = 0; out.length - o0 < 26 && k < 2000; k++) {   /* the ribbon does not start at 0 */
      s = R(1, 4); n = R(2, Math.min(9, RM - s - 1)); var max = shown(RM, s + n);
      it = item('off', 2, 'How long is the ribbon?', 'How long is the ribbon? Look where it starts.', { ruler: { start: s, len: n, u: u, max: max } },
        n + ' ' + U, n, [W((s + n) + ' ' + U, s + n, 'end', 'Starts at ' + s + ', not 0: ' + (s + n) + ' − ' + s + ' = ' + n + '.'),
          rnd() < 0.5 || n - 1 === s ? W((n + 1) + ' ' + U, n + 1, 'lines', 'Count the spaces between lines, not the lines.') : W((n - 1) + ' ' + U, n - 1, 'early', 'Read the number right where the ribbon ends.')],
        'It starts at ' + s + ' and ends at ' + (s + n) + '. ' + (s + n) + ' − ' + s + ' = ' + n + ' ' + U + '.', { good: 'from ' + s + ' to ' + (s + n), bad: 'from ' + s + ' to ' + (s + n + 1) });
      keep(out, it);
    }
    var c0 = out.length; for (k = 0; out.length - c0 < 22 && k < 2000; k++) {   /* how much longer */
      a = R(5, RM - 1); b = R(2, a - 2); var max = shown(RM, a);
      it = item('cmp', 3, 'How much longer is red than blue?', 'How much longer is the red ribbon than the blue one?', { ruler: { start: 0, len: a, u: u, max: max, len2: b } },
        (a - b) + ' ' + U, a - b, [rnd() < 0.5 ? W(a + ' ' + U, a, 'one', 'That is how long red is. Take away blue.') : W(b + ' ' + U, b, 'blue', "That is blue's length. Take it away from red."),
          W((a + b) + ' ' + U, a + b, 'add', 'How much longer means take away, not add.')],
        'Red is ' + a + '. Blue is ' + b + '. ' + a + ' − ' + b + ' = ' + (a - b) + ' ' + U + ' longer.', { good: a + ' − ' + b, bad: a + ' + ' + b });
      keep(out, it);
    }
    return out;
  }
  function unitItems() {   /* g2-math/len2: the same thing in inches and in cm (cm are smaller, so there are more of them) */
    var out = [], k, n, inch;
    for (k = 0; out.length < 16 && k < 2000; k++) {
      n = R(3, 12); inch = rnd() < 0.5;
      var more = 'more than ' + n, less = 'less than ' + n, same = 'the same, ' + n;
      keep(out, item('unit', 2, inch ? 'The stick is ' + n + ' inches long. Measured in cm, the number is ...' : 'The stick is ' + n + ' cm long. Measured in inches, the number is ...',
        inch ? 'The stick is ' + n + ' inches. Measure it in centimeters. Is the number more or less?' : 'The stick is ' + n + ' centimeters. Measure it in inches. Is the number more or less?',
        { units: { n: n, from: inch ? 'in' : 'cm' } }, inch ? more : less, NaN,
        [W(inch ? less : more, NaN, inch ? 'unitless' : 'unitmore', inch ? 'A cm is smaller, so you need more cm.' : 'An inch is bigger, so you need fewer inches.'),
          W(same, NaN, 'unitsame', 'Different size units give a different number.')],
        inch ? 'A cm is smaller than an inch. Smaller units: more of them. More than ' + n + '.' : 'An inch is bigger than a cm. Bigger units: fewer of them. Less than ' + n + '.'));
    }
    return out;
  }

  /* ---------- R3 (g2-math/time1): tell time to 5 minutes ---------- */
  function timeItems() {
    var out = [], k, h, m, ws, it, tier;
    for (k = 0; out.length < 60 && k < 4000; k++) {
      tier = out.length < 20 ? 1 : out.length < 40 ? 2 : 3;
      h = tier === 1 ? R(1, 11) : R(1, 12);
      m = tier === 1 ? pick([5, 10, 15, 20, 25]) : tier === 2 ? pick([30, 35, 40, 45]) : pick([40, 45, 50, 55]);
      var num = W(T(h, m / 5), h * 60 + m / 5, 'num', 'The long hand on ' + (m / 5) + ' means ' + m + ' minutes.');
      var swapH = m / 5, swap = h <= 11 ? W(T(swapH, h * 5), swapH * 60 + h * 5, 'swap', 'Short hand: the hour. Long hand: the minutes.') : null;
      var nx = W(T(hr(h + 1), m), (h + 1) * 60 + m, 'next', 'The short hand has not reached ' + hr(h + 1) + ' yet.');
      ws = tier === 1 ? [num, swap] : tier === 2 ? [nx, rnd() < 0.5 ? num : (swap || num)] : [nx, swap || num];
      it = item('clock', tier, 'What time does the clock show?', 'What time does the trail clock show?', { clock: { h: h, m: m } }, T(h, m), h * 60 + m, ws,
        'The short hand is past ' + h + '. The long hand on ' + (m / 5) + ' is ' + m + ' minutes. ' + T(h, m) + '.',
        { good: m + ' minutes after ' + h, bad: tier === 1 ? (m / 5) + ' minutes after ' + h : m + ' minutes after ' + hr(h + 1) });
      if (swap && swap.key === it.right.key) it.wrong = tier === 1 ? [] : [num, nx];
      keep(out, it);
    }
    return out;
  }

  /* ---------- R4 (g2-math/money1): count coins ---------- */
  function coinItems() {
    var out = [], k, cs, tot, tier, q, d, n, p, it;
    for (k = 0; out.length < 60 && k < 4000; k++) {
      tier = out.length < 20 ? 1 : out.length < 40 ? 2 : 3;
      for (;;) {
        q = tier === 1 ? 0 : tier === 2 ? R(1, 2) : R(1, 3); d = R(tier === 1 ? 1 : 0, 4); n = R(0, 3); p = R(0, 4);
        cs = [].concat(Array(q).fill('q'), Array(d).fill('d'), Array(n).fill('n'), Array(p).fill('p'));
        tot = q * 25 + d * 10 + n * 5 + p;
        if (tot > 99 || cs.length < 3 || (tier === 1 && cs.length > 6) || (tier === 3 && cs.length < 6)) continue;
        if (d === n) continue;   /* a dime-nickel mix-up must change the total */
        break;
      }
      var cnt = W(cs.length + '¢', cs.length, 'count', 'Count the cents, not the coins.');
      var sw = W((q * 25 + d * 5 + n * 10 + p) + '¢', q * 25 + d * 5 + n * 10 + p, 'dimenickel', 'A dime is 10¢. A nickel is 5¢.');
      var tens = n + p > 0 && d + n + p > 1 ? W((q * 25 + (d + n + p) * 10) + '¢', q * 25 + (d + n + p) * 10, 'tens', 'Count on by each coin: 10, 5 or 1.') : null;
      var big = cs[0], drop = W((tot - CV[big]) + '¢', tot - CV[big], 'drop', 'Count every coin. One was left out.');
      it = item('coins', tier, 'How much money is in the box?', 'How much money is here? Start with the biggest coins.', { coins: cs }, tot + '¢', tot,
        [sw, tens].filter(function (x) { return x; }).concat(rnd() < 0.5 ? [cnt, drop] : [drop, cnt]).sort(function () { return rnd() - 0.5; }).slice(0, 2),
        'Start with the biggest: ' + countUp(cs) + '. ' + tot + '¢.', null);
      var alt = fewest(tot), same = alt.join('') !== cs.join('');
      if (same) it.eq = { good: coinWords(alt), bad: coinWords(fewest(tot + 10 <= 99 ? tot + 10 : tot - 10)) };
      keep(out, it);
    }
    return out;
  }
  function countUp(cs) { var t = 0; return cs.map(function (c) { t += CV[c]; return t; }).join(', '); }

  /* ---------- R5 (g2-math/money2): change from a dollar, by counting up ---------- */
  function changeItems() {
    var out = [], k, p, c, tier, it, ws;
    var TG = [8, 17, 40]; for (k = 0; out.length < 40 && k < 4000; k++) {
      tier = out.length < TG[0] ? 1 : out.length < TG[1] ? 2 : 3;
      do { p = tier === 1 ? R(1, 9) * 10 : tier === 2 ? R(1, 9) * 10 + 5 : R(21, 98); } while (p === 50 || (tier === 3 && p % 5 === 0));
      c = 100 - p;
      var price = W(p + '¢', p, 'price', 'That is the price. Count up to $1.');
      var ten = W((c + 10) + '¢', c + 10, 'ten', 'You counted one ten too many.');
      var nick = p % 10 ? W((10 - p % 10) + '¢', 10 - p % 10, 'stop', 'Keep counting up, all the way to $1.') : null;
      ws = tier === 1 ? [price, ten] : [ten, nick && rnd() < 0.6 ? nick : price];
      it = item('change', tier, 'It costs ' + p + '¢. You pay $1. What is your change?', 'It costs ' + p + ' cents. You pay with one dollar. How much change do you get back?',
        { buy: { p: p } }, c + '¢', c, ws, 'Count up from ' + p + ': ' + upTo(p) + '. ' + c + '¢ change.',
        { good: coinWords(fewest(c)), bad: coinWords(fewest(c + 10)) });
            keep(out, it);
    }
    return out;
  }
  function upTo(p) { var s = [], x = p; if (x % 5) { x = Math.ceil(x / 5) * 5; s.push(x); } if (x % 10) { x += 5; s.push(x); } while (x < 100) { x += 10; s.push(x); } return s.join(', '); }

  /* ---------- CHAPTER 2, THE HIGH TRAIL (G-MOTO upgrade, MONDAY section 2: "for older boys, ratio / rate / percent or distance / speed
     choices that are real math"). The same move: three ramps, the board he rides is his answer, and each wrong board is the mistake
     the lesson meets head-on (ratio7: he added; prop8: $4.20 for 6, so $8.20 for 10; pct7: 25% off $60 is $35; pct8: he divided by
     the new price). Numbers are kept whole or to cents; every right answer is exact. ---------- */
  function $c(c) { return '$' + (c / 100).toFixed(2); }   /* cents to $x.xx */
  function $d(d) { return '$' + d; }
  function ratioItems() {   /* H1 (g6-math/ratio7): the ratio table, the price of 1, the map scale */
    var out = [], k, a, m, kk, b, n, u, p, c, sc;
    for (k = 0; out.length < 14 && k < 3000; k++) {   /* the table: a crates hold b boxes; how many boxes in n crates */
      a = R(2, 5); m = R(2, 5); b = a * m; kk = R(2, 6); n = a * kk;
      var add = b + (n - a);
      keep(out, item('table', 1, a + ' crates hold ' + b + ' boxes. How many boxes in ' + n + ' crates?', a + ' crates hold ' + b + ' boxes. How many boxes fit in ' + n + ' crates?',
        { table: { rows: [['crates', a, n], ['boxes', b, '?']] } }, (b * kk) + ' boxes', b * kk,
        [W(add + ' boxes', add, 'radd', 'You added. In a ratio table, multiply both rows.'), W(kk + ' boxes', kk, 'rtimes', kk + ' is how many times. Multiply the boxes too.')],
        a + ' crates × ' + kk + ' = ' + n + ' crates. So ' + b + ' boxes × ' + kk + ' = ' + (b * kk) + ' boxes.', { good: b + ' × ' + kk, bad: b + ' + ' + (n - a) }));
    }
    for (k = 0; out.length < 28 && k < 3000; k++) {   /* the price of 1 */
      n = R(3, 8); u = R(2, 9); p = n * u; if (p - n === u || p - n <= 0) continue;
      keep(out, item('unit', 2, n + ' tire patches cost $' + p + '. What does 1 cost?', n + ' tire patches cost ' + p + ' dollars. What does one patch cost?',
        { table: { rows: [['patches', n, 1], ['dollars', p, '?']] } }, $d(u), u,
        [W($d(p * n), p * n, 'utimes', 'Share the price by how many. Do not multiply.'), W($d(p - n), p - n, 'uminus', 'Share it: divide the price, do not take away.')],
        '$' + p + ' ÷ ' + n + ' = $' + u + ' for 1.', { good: p + ' ÷ ' + n, bad: p + ' − ' + n }));
    }
    for (k = 0; out.length < 42 && k < 3000; k++) {   /* the map scale */
      sc = R(2, 9); c = R(3, 12); if (sc + c === sc * c) continue;
      keep(out, item('scale', 3, 'On the trail map, 1 cm is ' + sc + ' km. The trail is ' + c + ' cm. How long is it?', 'On the trail map, one centimeter stands for ' + sc + ' kilometers. The trail is ' + c + ' centimeters on the map. How long is it really?',
        { scale: { cm: c, km: sc } }, (sc * c) + ' km', sc * c,
        [W((sc + c) + ' km', sc + c, 'sadd', 'Each cm is ' + sc + ' km. Multiply, do not add.'), W(c + ' km', c, 'sone', c + ' is the map. Each cm stands for ' + sc + ' km.')],
        c + ' cm × ' + sc + ' km = ' + (sc * c) + ' km.', { good: c + ' × ' + sc, bad: c + ' + ' + sc }));
    }
    return out;
  }
  function rateItems() {   /* H2 (g7-math/prop8): the unit rate (miles in 1 hour, also from half an hour), a proportion with cents */
    var out = [], k, h, v, d, u, n1, n2, t1, h2;
    for (k = 0; out.length < 12 && k < 3000; k++) {   /* miles in 1 hour */
      h = R(2, 5); v = R(4, 15); d = h * v; if (d - h === v || d * h === v) continue;
      keep(out, item('speed', 1, 'The bike rides ' + d + ' miles in ' + h + ' hours. How many miles in 1 hour?', 'The bike rides ' + d + ' miles in ' + h + ' hours. How many miles does it go in one hour?',
        { table: { rows: [['hours', h, 1], ['miles', d, '?']] } }, v + ' miles', v,
        [W((d * h) + ' miles', d * h, 'utimes', 'For 1 hour, divide by the hours. Do not multiply.'), W((d - h) + ' miles', d - h, 'uminus', 'Divide the miles by the hours, do not take away.')],
        d + ' miles ÷ ' + h + ' hours = ' + v + ' miles in 1 hour.', { good: d + ' ÷ ' + h, bad: d + ' − ' + h }));
    }
    for (k = 0; out.length < 20 && k < 3000; k++) {   /* from half an hour */
      d = R(3, 12);
      keep(out, item('half', 2, 'The bike rides ' + d + ' miles in 0.5 hour. How many miles in 1 hour?', 'The bike rides ' + d + ' miles in half an hour, zero point five hours. How many miles in one hour?',
        { table: { rows: [['hours', '0.5', 1], ['miles', d, '?']] } }, (2 * d) + ' miles', 2 * d,
        [W((d / 2) + ' miles', d / 2, 'half', 'Divide by 0.5. That doubles it.'), W((d + 0.5) + ' miles', d + 0.5, 'padd', 'Divide the miles by 0.5. Do not add.')],
        d + ' ÷ 0.5 = ' + (2 * d) + '. Half an hour twice is 1 hour.', { good: d + ' × 2', bad: d + ' + 0.5' }));
    }
    for (k = 0; out.length < 34 && k < 3000; k++) {   /* a proportion with cents: the mistake met head-on */
      u = R(3, 9) * 10 + pick([0, 5]); n1 = R(3, 8); n2 = R(n1 + 2, n1 + 6); t1 = n1 * u;
      var addc = t1 + (n2 - n1) * 100;
      if (addc === n2 * u) continue;
      keep(out, item('prop', 2, n1 + ' water bottles cost ' + $c(t1) + '. How much do ' + n2 + ' cost?', n1 + ' water bottles cost ' + $c(t1) + '. How much do ' + n2 + ' bottles cost?',
        { table: { rows: [['bottles', n1, 1, n2], ['price', $c(t1), $c(u), '?']] } }, $c(n2 * u), n2 * u / 100,
        [W($c(addc), addc / 100, 'padd', 'You added. Find the price of 1, then multiply.'), W($c(u), u / 100, 'punit', 'That is the price of 1. Now times ' + n2 + '.')],
        $c(t1) + ' ÷ ' + n1 + ' = ' + $c(u) + ' for 1. ' + $c(u) + ' × ' + n2 + ' = ' + $c(n2 * u) + '.', { good: $c(u) + ' × ' + n2, bad: $c(t1) + ' + $' + (n2 - n1) }));
    }
    for (k = 0; out.length < 46 && k < 3000; k++) {   /* how far at that speed */
      h = R(2, 4); v = R(5, 15); h2 = R(h + 1, h + 4); d = h * v; if (d + (h2 - h) === v * h2) continue;
      keep(out, item('far', 3, 'The bike rides ' + d + ' miles in ' + h + ' hours. At that speed, how far in ' + h2 + ' hours?', 'The bike rides ' + d + ' miles in ' + h + ' hours. At the same speed, how far does it go in ' + h2 + ' hours?',
        { table: { rows: [['hours', h, 1, h2], ['miles', d, '', '?']] } }, (v * h2) + ' miles', v * h2,
        [W((d + h2 - h) + ' miles', d + h2 - h, 'padd', 'More hours: multiply by the speed. Do not add.'), W(v + ' miles', v, 'punit', 'That is 1 hour. Now times ' + h2 + ' hours.')],
        d + ' ÷ ' + h + ' = ' + v + ' miles an hour. ' + v + ' × ' + h2 + ' = ' + (v * h2) + ' miles.', { good: v + ' × ' + h2, bad: d + ' + ' + (h2 - h) }));
    }
    return out;
  }
  var PCT = [[10, 10], [20, 5], [25, 4], [50, 2], [75, 4], [30, 10], [40, 5], [60, 5]];   /* percent, the parts of the bar */
  function pctItems() {   /* H3 (g6-math/pct7): a percent of a number, a sale price, a total with tax */
    var out = [], k, pc, w, part, t, x;
    for (k = 0; out.length < 14 && k < 3000; k++) {   /* percent of */
      pc = pick(PCT); w = R(2, 12) * (pc[1] === 10 ? 10 : 20); part = w * pc[0] / 100; if (part % 1 || w - pc[0] <= 0 || w - pc[0] === part || w - part === part) continue;
      keep(out, item('pof', 1, pc[0] + '% of the ' + w + ' boxes go up the hill. How many boxes is that?', pc[0] + ' percent of the ' + w + ' boxes go up the hill. How many boxes is that?',
        { bar: { parts: pc[1], whole: w + ' boxes', pc: pc[0] } }, part + ' boxes', part,
        [W((w - pc[0]) + ' boxes', w - pc[0], 'pdollar', pc[0] + '% is not ' + pc[0] + '. It is ' + pc[0] + ' of each 100.'), W((w - part) + ' boxes', w - part, 'pleft', 'That is the rest. Find the ' + pc[0] + '% part.')],
        pc[0] + '% = ' + (pc[0] / 100) + '. ' + (pc[0] / 100) + ' × ' + w + ' = ' + part + ' boxes.', { good: (pc[0] / 100) + ' × ' + w, bad: w + ' − ' + pc[0] }));
    }
    for (k = 0; out.length < 30 && k < 3000; k++) {   /* a sale */
      pc = pick(PCT.slice(0, 5)); w = R(2, 12) * (pc[1] === 10 ? 10 : 20); part = w * pc[0] / 100; if (part % 1 || w - pc[0] <= 0 || w - pc[0] === w - part || part === w - part) continue;
      keep(out, item('off', 2, 'A helmet costs $' + w + '. It is ' + pc[0] + '% off. What is the sale price?', 'A helmet costs ' + w + ' dollars. It is ' + pc[0] + ' percent off. What is the sale price?',
        { bar: { parts: pc[1], whole: '$' + w, pc: pc[0], off: 1 } }, $d(w - part), w - part,
        [W($d(w - pc[0]), w - pc[0], 'pdollar', pc[0] + '% off is not $' + pc[0] + ' off. Find ' + pc[0] + '% first.'), W($d(part), part, 'ppart', 'That is the part taken off. Take it away.')],
        pc[0] + '% of $' + w + ' = $' + part + '. $' + w + ' − $' + part + ' = $' + (w - part) + '.', { good: w + ' − ' + part, bad: w + ' − ' + pc[0] }));
    }
    for (k = 0; out.length < 44 && k < 3000; k++) {   /* a total with 6% tax (Maryland, as in the lesson) */
      w = R(2, 15) * 5; t = w * 6; x = w * 100 + t;
      keep(out, item('tax', 3, 'Gloves cost $' + w + '. The tax is 6%. What is the total?', 'Gloves cost ' + w + ' dollars. The tax is 6 percent. What do you pay in all?',
        { bar: { parts: 10, whole: '$' + w, pc: 6, tax: 1 } }, $c(x), x / 100,
        [W($c(w * 100 + 600), w + 6, 'tdollar', '6% is not $6. Find 6% of the price.'), W($c(t), t / 100, 'tpart', 'That is only the tax. Add it on.')],
        '6% = 0.06. 0.06 × $' + w + ' = ' + $c(t) + '. $' + w + ' + ' + $c(t) + ' = ' + $c(x) + '.', { good: w + ' + ' + (t / 100).toFixed(2), bad: w + ' + 6' }));
    }
    return out;
  }
  function sgn(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + '%'; }
  function changeItems2() {   /* H4 (g7-math/pct8): the percent of change, cut on the START number */
    var out = [], k, a, b, up, d, pc, pn;
    var PC = [10, 20, 25, 40, 50, 75, 30, 60];
    for (k = 0; out.length < 40 && k < 6000; k++) {
      up = out.length < 16 ? true : out.length < 28 ? rnd() < 0.5 : false;
      var p0 = pick(PC); a = R(2, 20) * 5; d = (up ? 1 : -1) * a * p0 / 100; b = a + d; if (d % 1 || b <= 0) continue;
      pc = up ? p0 : -p0; pn = Math.round(d * 100 / b);   /* the mistake's answer, to the nearest whole percent */
      if ( Math.abs(pn) === Math.abs(pc) || Math.abs(d) === Math.abs(pc) || Math.abs(d) === Math.abs(pn)) continue;
      var tier = up && out.length < 16 ? 1 : up ? 2 : 3, wr = [W(sgn(pn), pn, 'cnew', 'Divide the change by the START, not the new.')];
      wr.push(tier === 3 && rnd() < 0.5 ? W(sgn(-pc), -pc, 'csign', 'It went down, so the change is minus.') : W(sgn(d), d, 'cdiff', Math.abs(d) + ' is the change. Divide it by the start.'));
      var what = rnd() < 0.5 ? ['The ride took ' + a + ' minutes. Now it takes ' + b + '.', 'minutes'] : ['A trail pass cost $' + a + '. Now it costs $' + b + '.', 'dollars'];
      keep(out, item('chg', tier, what[0] + ' What is the percent of change?', what[0] + ' What is the percent of change? Up is plus, down is minus.',
        { cbar: { a: a, b: b } }, sgn(pc), pc, wr,
        (d < 0 ? 'Down ' : 'Up ') + Math.abs(d) + ' from ' + a + '. ' + Math.abs(d) + ' ÷ ' + a + ' = ' + (Math.abs(pc) / 100) + ' = ' + Math.abs(pc) + '%. So ' + sgn(pc) + '.', { good: (d < 0 ? 'down ' : 'up ') + Math.abs(d) + ' of ' + a, bad: (d < 0 ? 'down ' : 'up ') + Math.abs(d) + ' of ' + b }));   /* REV-G-MOTO-DEPTH SHOULD-3: the flag carries the sign ('down 35 of 70' is −50%), the look-alike cuts on the new number */
    }
    return out;
  }

  var LV = [
    { id: 'R1', name: 'Ribbon Ridge', short: 'inches', lesson: 'g2-math/len1', skill: 'MKT.LEN.L03', items: lenItems('in', 12) },
    { id: 'R2', name: 'Pine Hollow', short: 'centimeters', lesson: 'g2-math/len2', skill: 'MKT.CM.L03', items: lenItems('cm', 22).filter(function (x, i) { return i % 4 !== 3; }).concat(unitItems()) },
    { id: 'R3', name: 'Clock Tower Hill', short: 'time to 5 minutes', lesson: 'g2-math/time1', skill: 'MKT.TIME.L03', items: timeItems() },
    { id: 'R4', name: 'Coin Creek', short: 'count coins', lesson: 'g2-math/money1', skill: 'MKT.MONEY.L03', items: coinItems() },
    { id: 'R5', name: 'Red Canyon', short: 'change from $1', lesson: 'g2-math/money2', skill: 'MKT.CHANGE.L03', items: changeItems() },
    /* chapter 2, The High Trail (Grades 6-7): these lessons send their game half to The Sky Bridges (half.js); here they are the replay */
    { id: 'H1', name: 'Ratio Ridge', short: 'ratio tables, price of 1, map scale', lesson: 'g6-math/ratio7', skill: 'MATH.ALG.L07.02', items: ratioItems() },
    { id: 'H2', name: 'Speed Switchbacks', short: 'unit rates and proportions', lesson: 'g7-math/prop8', skill: 'MATH.ALG.L08.01', items: rateItems() },
    { id: 'H3', name: 'Percent Pass', short: 'percent of, sales and tax', lesson: 'g6-math/pct7', skill: 'MATH.ALG.L07.03', items: pctItems() },
    { id: 'H4', name: 'The Summit', short: 'percent of change', lesson: 'g7-math/pct8', skill: 'MATH.ALG.L08.02', items: changeItems2() }
  ];
  LV.forEach(function (l, i) { l.n = i; l.items.forEach(function (it) { if (it.kind === 'unit') it.h = 2; }); });

  function level(id) { for (var i = 0; i < LV.length; i++) if (LV[i].id === id) return LV[i]; return null; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var B = window.TRAILBANK = {
    chapters: [{ id: 'c1', name: 'The Lower Trail', who: 'Grade 2', levels: ['R1', 'R2', 'R3', 'R4', 'R5'] }, { id: 'c2', name: 'The High Trail', who: 'Grades 6 and 7', levels: ['H1', 'H2', 'H3', 'H4'] }],
    levels: LV, level: level,
    item: function (lv, i) { var L = level(lv); if (!L || !L.items[i]) return null; var x = L.items[i];
      var boards = shuffle([x.right].concat(x.wrong).map(function (b) { return { key: b.key }; }));
      return { lv: lv, i: i, kind: x.kind, h: x.h, t: x.t, say: x.say, pic: x.pic, boards: boards, keys: boards.map(function (b) { return b.key; }), eq: x.eq }; },
    /* THE JUDGE: ok, the right key, and for a miss: which mistake, its line, which way the bike goes (short / over), the worked rule */
    judge: function (lv, i, key) { var L = level(lv), x = L && L.items[i]; if (!x) return { ok: false, right: '' };
      if (key === x.right.key) return { ok: true, right: x.right.key, land: 'ok', rule: x.rule };
      var w = null; x.wrong.forEach(function (b) { if (b.key === key) w = b; });
      var land = w && !isNaN(w.v) && !isNaN(x.right.v) && w.v > x.right.v ? 'over' : 'short';
      return { ok: false, right: x.right.key, slip: w ? w.slip : 'other', why: w ? w.why : 'Look again at the picture.', land: land, rule: x.rule }; },
    _all: function () { return LV; }
  };
})();
