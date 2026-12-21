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

  var LV = [
    { id: 'R1', name: 'Ribbon Ridge', short: 'inches', lesson: 'g2-math/len1', skill: 'MKT.LEN.L03', items: lenItems('in', 12) },
    { id: 'R2', name: 'Pine Hollow', short: 'centimeters', lesson: 'g2-math/len2', skill: 'MKT.CM.L03', items: lenItems('cm', 22).filter(function (x, i) { return i % 4 !== 3; }).concat(unitItems()) },
    { id: 'R3', name: 'Clock Tower Hill', short: 'time to 5 minutes', lesson: 'g2-math/time1', skill: 'MKT.TIME.L03', items: timeItems() },
    { id: 'R4', name: 'Coin Creek', short: 'count coins', lesson: 'g2-math/money1', skill: 'MKT.MONEY.L03', items: coinItems() },
    { id: 'R5', name: 'Red Canyon', short: 'change from $1', lesson: 'g2-math/money2', skill: 'MKT.CHANGE.L03', items: changeItems() }
  ];
  LV.forEach(function (l, i) { l.n = i; l.items.forEach(function (it) { if (it.kind === 'unit') it.h = 2; }); });

  function level(id) { for (var i = 0; i < LV.length; i++) if (LV[i].id === id) return LV[i]; return null; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var B = window.TRAILBANK = {
    chapters: [{ id: 'c1', name: 'The Lower Trail', levels: ['R1', 'R2', 'R3', 'R4', 'R5'] }],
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
