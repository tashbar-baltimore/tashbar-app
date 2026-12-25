/* v2/app/games/river/bank.js: THE RIVER RUN (2.0, seat G-WATER, docs/v2-all/MATH-FINISH-PROMPT.md section 3), the water race.
   Fractions, decimals, percents and integers on the number line. Plan: docs/v2-all/pieces/G-WATER-HANDOFF.md.
   Across the river floats the keeper's marker rope: a number line. Three channels (buoy pairs) sit at their TRUE places on it.
     kind 'spot': the rope's marks show, the channels carry no number. "Steer to 3/4" = find the place on the line.
     kind 'pick': the channels carry boards with numbers, the rope is in mist; "Which is more?" After he steers, the mist lifts and
                  every buoy shows its place (the line shows why).
   The two wrong channels are where the lesson's own usual mistake lands (FOCUS-TRAINING rule 2.2: the look-alikes are the real
   mistakes): efr5 adds the same to top and bottom (1/2 = 2/3), mix5 counts the wholes as pieces (2 3/4 = 5/4), dec5 thinks longer
   is bigger (0.38 > 0.4), afr5 adds the bottoms too (2/5 + 1/5 = 3/10).
   Numbers are exact fractions [top, bottom]; nothing is a float until the world places a buoy.
   API (like Snowline's): RIVERBANK.chapters, .levels, .level(id), .item(lv, i), .judge(lv, i, key) -> { ok, right, slip, why }. */
(function () {
  'use strict';
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function F(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
  function val(f) { return f[0] / f[1]; }
  function eq(a, b) { return a[0] * b[1] === b[0] * a[1]; }
  function add(a, b) { return F(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
  /* how a number is written. form: 'f' a fraction as given (not reduced), 'm' a mixed number, 'd' a decimal with p places */
  function N(n, d, form, p) { return { n: n, d: d, form: form || 'f', p: p || 0 }; }
  /* long division of a/b (a < b): the digits before the repeat, and the digits that repeat */
  function rep(a, b) { var seen = {}, ds = '', r = a % b; while (r && seen[r] == null) { seen[r] = ds.length; r *= 10; ds += Math.floor(r / b); r %= b; } return r ? [ds.slice(0, seen[r]), ds.slice(seen[r])] : [ds, '']; }
  function text(x) {
    if (x.n < 0) return '\u2212' + text(N(-x.n, x.d, x.form, x.p));   /* below zero: the real minus sign */
    if (x.form === 'd') { var v = x.n / x.d, s = v.toFixed(x.p); return s; }
    if (x.form === '$') return '$' + (x.n / x.d).toFixed(2);   /* money with a point */
    if (x.form === 'p') return String(Math.round(x.n / x.d * 100000) / 1000) + '%';   /* a percent */
    if (x.form === 'r') { var q = rep(x.n, x.d); return '0.' + q[0] + q[1].split('').join('\u0305') + '\u0305'; }   /* digits that never stop, with the bar as dec8 writes it: 0.3̅ */
    if (x.form === 'm') { var w = Math.floor(x.n / x.d), r = x.n - w * x.d; return r ? (w ? w + ' ' : '') + r + '/' + x.d : String(w); }
    return x.n + '/' + x.d;
  }
  var key = text;
  function fr(x) { return F(x.n, x.d); }

  /* ---------- the levels ---------- */
  var CH = [
    { id: 'c1', name: 'The Upper River', levels: ['W0', 'W1', 'W2', 'W3', 'W4'] },
    { id: 'c2', name: 'The Middle River', levels: ['W5', 'W6', 'W7'] },
    { id: 'c3', name: 'The Lower River', levels: ['W8', 'W9', 'W10'] },
    { id: 'c4', name: 'The River Mouth', levels: ['W11', 'W12'] },
    { id: 'c5', name: 'The Open Sea', levels: ['W13', 'W14', 'W15', 'W16'] }
  ];
  var LV = [];
  function level(o) { o.n = LV.length; o.items = []; LV.push(o); return o; }
  /* an item: { kind, t, say, line: { lo, hi, tick: [n,d], marks: [N...] labelled }, right: N, wrong: [{ x: N, slip, why }], why } */
  /* an item's two wrong channels come from its candidates (cands), in order: the first two that sit on the rope, apart from the
     others, and (on a 'spot' rope) on a mark exactly when the right one is on a mark, so no channel can be ruled out without the math
     (review 1, ingredient 10). Every candidate has its own why line, written for that choice. */
  /* VALUES-2 (2026-12-23, MONDAY 7 value habits): a pick whose two slips are always one bigger and one smaller (the point one place each
     way) put the right board in the middle every time. alt(i, A, B) gives every other item another real slip, so the right board is
     sometimes the biggest or the smallest; push still takes the first two that fit. */
  function alt(i, A, B) { return i % 2 ? B : A; }
  function onMark(x, line) { var q = (val(fr(x)) - val(line.lo)) / val(line.tick); return Math.abs(q - Math.round(q)) < 1e-9; }
  function push(L, it) {
    if (it.line === 'auto') it.line = fit(it);
    var span = val(it.line.hi) - val(it.line.lo), lo = val(it.line.lo), hi = val(it.line.hi), gap = span * (it.kind === 'pick' ? 0.005 : 0.06), rv = val(fr(it.right));
    if (rv < lo - 1e-9 || rv > hi + 1e-9) return false;
    var rm = onMark(it.right, it.line), took = [it.right], fit2 = [];
    it.wrong = [];
    (it.cands || []).forEach(function (c) {
      if (c.x.n === 0 || c.x.d <= 0 || (c.x.n < 0 && val(it.line.lo) >= 0)) return;   /* never a channel at 0 (0/2 is no answer a student gives); below zero only on a rope that goes there */
      var v = val(fr(c.x)); if (v < lo - 1e-9 || v > hi + 1e-9) return;
      if (it.kind === 'spot' && onMark(c.x, it.line) !== rm) return;
      if (it.kind === 'spot' && (Math.abs(v - hi) < 1e-9 || Math.abs(v - lo) < 1e-9)) return;   /* no wrong channel under the rope's end board */
      for (var j = 0; j < took.length; j++) if (Math.abs(v - val(fr(took[j]))) < gap || key(c.x) === key(took[j])) return;
      took.push(c.x); fit2.push(c);
    });
    /* G-WATER 2026-12-23 (river-pilot-rev1 SHOULD 3, MONDAY teaching gate 7): on a 'spot' rope the channels sit at their real places,
       so the right place was the middle one on up to 79% of a level's ropes (W12), the highest on 74% (W2): "always steer to the
       middle" could pass. Of the real slips that fit (in their order of how often boys make them), take the two that put the right
       place lowest, middle or highest where this level has had it least; a tie keeps the earliest slips. Pick ropes: first two, as before. */
    if (it.kind === 'spot' && fit2.length > 2) {
      var rk = L._rk = L._rk || [0, 0, 0], rv0 = val(fr(it.right)), best = null;
      for (var p1 = 0; p1 < fit2.length; p1++) for (var p2 = p1 + 1; p2 < fit2.length; p2++) {
        var r = (val(fr(fit2[p1].x)) < rv0 ? 1 : 0) + (val(fr(fit2[p2].x)) < rv0 ? 1 : 0), sc = rk[r] * 100 + p1 + p2;
        if (!best || sc < best.sc) best = { sc: sc, a: p1, b: p2, r: r }; }
      it.wrong = [fit2[best.a], fit2[best.b]];
    } else it.wrong = fit2.slice(0, 2);
    delete it.cands;
    if (it.wrong.length !== 2) { if (typeof RIVERDBG !== 'undefined') RIVERDBG(L.id, it); return false; }
    for (var k = 0; k < L.items.length; k++) if (L.items[k].t === it.t && key(L.items[k].right) === key(it.right)) { if (typeof RIVERDBG !== 'undefined') RIVERDBG(L.id, it, 'dup'); return false; }   /* never the same gate twice in a level */
    L.items.push(it);
    if (it.kind === 'spot') { var rv1 = val(fr(it.right)); L._rk = L._rk || [0, 0, 0]; L._rk[it.wrong.filter(function (c) { return val(fr(c.x)) < rv1; }).length]++; }
    return true;
  }
  var NAMES = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve' };
  var PARTS = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['fourth', 'fourths'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'], 10: ['tenth', 'tenths'], 12: ['twelfth', 'twelfths'], 20: ['twentieth', 'twentieths'], 9: ['ninth', 'ninths'] };
  function sayF(n, d) { return (NAMES[n] || n) + ' ' + PARTS[d][n === 1 ? 0 : 1]; }
  function say(x) {
    if (x.n < 0) return 'negative ' + say(N(-x.n, x.d, x.form, x.p));
    if (x.form === '$') { var c = Math.round(x.n / x.d * 100), dl = Math.floor(c / 100), ct = c % 100; return (dl ? dl + (dl === 1 ? ' dollar' : ' dollars') + (ct ? ' and ' : '') : '') + (ct ? ct + (ct === 1 ? ' cent' : ' cents') : ''); }
    if (x.form === 'p') return Math.round(x.n / x.d * 100000) / 1000 + ' percent';
    if (x.form === 'r') { var q = rep(x.n, x.d); return 'zero point ' + (q[0] + q[1]).split('').join(' ') + ', the ' + q[1] + ' goes on and on'; }
    if (x.form === 'd') return text(x).replace(/^0\./, 'zero point ').replace(/\./, ' point ').replace(/(\d)(?=\d)/g, '$1 ');
    if (x.form === 'm') { var w = Math.floor(x.n / x.d), r = x.n - w * x.d; return r ? (w ? (NAMES[w] || w) + ' and ' : '') + sayF(r, x.d) : (NAMES[w] || w); }
    return sayF(x.n, x.d);
  }
  var Z = N(0, 1, 'm'), ONE = N(1, 1, 'm');
  function rope(hiW, d) { var m = []; for (var w = 0; w <= hiW; w++) m.push(N(w, 1, 'm')); return { lo: [0, 1], hi: [hiW, 1], tick: [1, d], marks: m }; }

  /* W1 Equal fractions (g4-math/efr5, MATH.FRAC.L05.01): find the same place by another name; compare with different bottoms.
     Review 1: every wrong channel comes from the number he SEES, and its line is written for that exact choice. */

  /* W0 Tenths and hundredths (g3-math/dec3): read and write tenths and hundredths; money with a point.
     The lesson's mistakes met head-on: 6 tenths written 0.06 (hundredths) or 6 (wholes); 45 cents written $45; 2 dollars 5 cents as $2.50. */
  var W0 = level({ id: 'W0', ch: 'c1', skill: 'g3-math/dec3', lesson: 'g3-math/dec3', name: 'Tenths', short: 'Tenths and hundredths' });
  (function () {
    function d1(v, p) { return N(Math.round(v * 100), 100, 'd', p); }
    var T10 = { lo: [0, 1], hi: [1, 1], tick: [1, 10], marks: [N(0, 1, 'd', 0), N(5, 10, 'd', 1), N(1, 1, 'd', 0)] };
    /* (a) count tenths on the rope from 0 */
    [7, 3, 6, 4, 8, 2, 9, 1].forEach(function (k, i) {
      var o = i % 2 ? 2 : -2;
      push(W0, { kind: 'spot', h: 1, t: 'Steer to ' + k + (k === 1 ? ' tenth.' : ' tenths.'), say: 'Steer to ' + (NAMES[k] || k) + (k === 1 ? ' tenth.' : ' tenths.'), line: T10, right: d1(k / 10, 1), cands: [
        { x: d1((10 - k) / 10, 1), slip: 'end', why: 'Count from 0, not from 1.' },
        { x: d1((k + o) / 10, 1), slip: 'tcount', why: 'That is ' + pl(k + o, 'tenth') + '. Count ' + k + ' from 0.' },
        { x: d1((k - o) / 10, 1), slip: 'tcount', why: 'That is ' + pl(k - o, 'tenth') + '. Count ' + k + ' from 0.' }],
        why: pl(k, 'tenth') + ' = 0.' + k + '.' });
    });
    /* (a2) review 9: hundredths on the rope 0 to 0.1, cut in 10 hundredths */
    [7, 3, 6, 4, 8, 2].forEach(function (k, i) {
      var o = i % 2 ? 2 : -2, H10 = { lo: [0, 1], hi: [1, 10], tick: [1, 100], marks: [N(0, 1, 'd', 0), N(5, 100, 'd', 2), N(10, 100, 'd', 1)] };
      push(W0, { kind: 'spot', h: 2, t: 'Steer to ' + k + ' hundredths.', say: 'Steer to ' + (NAMES[k] || k) + ' hundredths.', line: H10, right: d1(k / 100, 2), cands: [
        { x: d1((10 - k) / 100, 2), slip: 'end', why: 'Count from 0, not from 0.1.' },
        { x: d1((k + o) / 100, 2), slip: 'tcount', why: 'That is ' + (k + o) + ' hundredths. Count ' + k + ' from 0.' },
        { x: d1((k - o) / 100, 2), slip: 'tcount', why: 'That is ' + (k - o) + ' hundredths. Count ' + k + ' from 0.' }],
        why: k + ' hundredths = 0.0' + k + '.' });
    });
    /* (b) write tenths: one place after the point */
    [6, 4, 8, 3, 7, 9].forEach(function (k) {
      push(W0, { kind: 'pick', h: 2, t: 'Steer to ' + k + ' tenths as a decimal.', say: 'Steer to ' + (NAMES[k] || k) + ' tenths as a decimal.', line: 'auto', right: d1(k / 10, 1), cands: [
        { x: d1(k / 100, 2), slip: 'hund', why: 'Tenths: one place after the point.' },
        { x: N(k, 1, 'd', 0), slip: 'whole', why: k + ' tenths is less than 1 whole.' }],
        why: 'Tenths: one place after the point. 0.' + k + '.' });
    });
    /* (c) write hundredths: two places after the point */
    [45, 7, 62, 30, 5, 81].forEach(function (k) {
      var s2 = (k < 10 ? '0.0' : '0.') + k;
      push(W0, { kind: 'pick', h: 2, t: 'Steer to ' + k + ' hundredths as a decimal.', say: 'Steer to ' + k + ' hundredths as a decimal.', line: 'auto', right: d1(k / 100, 2), cands: [
        k % 10 ? { x: d1(k / 10, 1), slip: 'tenth', why: 'Hundredths: two places after the point.' } : { x: d1(k / 1000, 2), slip: 'hund', why: (k / 10) + ' hundredths is 0.0' + (k / 10) + '. You need ' + k + '.' }].concat(
        k > 9 && k % 10 && Math.floor(k / 10) !== k % 10 ? [{ x: d1((k % 10 * 10 + Math.floor(k / 10)) / 100, 2), slip: 'hswap', why: 'That is ' + (k % 10 * 10 + Math.floor(k / 10)) + ' hundredths. You need ' + k + '.' }] : [],
        [{ x: N(k, 1, 'd', 0), slip: 'whole', why: k + ' hundredths is less than 1 whole.' }]),
        why: 'Hundredths: two places after the point. ' + s2 + '.' });
    });
    /* (d) money with a point: dollars, the point, then 2 places of cents */
    [[0, 45], [0, 5], [2, 5], [1, 30], [3, 8], [0, 60], [4, 25], [2, 50]].forEach(function (x) {
      var dl = x[0], ct = x[1], v = dl + ct / 100, m = function (y) { return N(Math.round(y * 100), 100, '$'); };
      /* review 10: only the lesson's own money slips: cents written as tenths, the point in the wrong place, the cents digits swapped */
      var c = [], tw = ct < 10 ? '0' + ct : '' + ct;
      if (ct < 10) c.push({ x: m(dl + ct / 10), slip: 'cents', why: ct + ' cents is 0' + ct + ' after the point.' });
      else if (ct % 10 === 0) c.push({ x: m(dl + ct / 1000), slip: 'cents', why: ct + ' cents is 0.' + ct + ' after the point.' });
      else if (!dl) c.push({ x: m(ct / 10), slip: 'cents', why: ct + ' cents is less than 1 dollar.' });
      else c.push({ x: m(dl + Number(tw[1] + tw[0]) / 100), slip: 'swap', why: ct + ' cents is 0.' + tw + '. Keep the digits in order.' });
      c.push(dl ? { x: m(v * 10), slip: 'dollars', why: 'The point goes after the ' + pl(dl, 'dollar') + '.' } : { x: m(ct), slip: 'dollars', why: ct + ' cents is not ' + ct + ' dollars.' });
      push(W0, { kind: 'pick', h: 3, t: 'Steer to ' + (dl ? dl + (dl === 1 ? ' dollar ' : ' dollars ') : '') + ct + ' cents.', say: 'Steer to ' + say(m(v)) + '.', line: 'auto', right: m(v), cands: c,
        why: dl + ' dollar' + (dl === 1 ? '' : 's') + ', the point, ' + (ct < 10 ? '0' : '') + ct + ' cents: ' + text(m(v)) + '.' });
    });
  })();

  var W1 = level({ id: 'W1', ch: 'c1', skill: 'MATH.FRAC.L05.01', lesson: 'g4-math/efr5', name: 'Equal fractions', short: 'Find equal fractions' });
  /* review 2: the near channels fall on both sides, or both above, or both below, so the right one is not always in the middle */
  function off(a, r) { return r === 0 ? [1, -1, 2, -2] : r === 1 ? [1, 2, -1, -2] : [-1, -2, 1, 2]; }
  (function () {
    var base = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [3, 8], [5, 8]];
    base.forEach(function (b, bi) {
      var a = b[0], d = b[1];
      [2, 3, 4].forEach(function (k) {
        var A = a * k, D = d * k; if (D > 12 || D === 9 || !PARTS[D]) return;   /* review 5: no ninths (efr5 never uses them) */
        var same = A + '/' + D + ' is ' + a + '/' + d + '.';
        /* (a) the rope is cut in d big parts; he steers to A/D: the same place as a/d */
        push(W1, { kind: 'spot', h: 2, t: 'Steer to ' + A + '/' + D + '.', say: 'Steer to ' + sayF(A, D) + '.', line: rope(1, d), right: N(a, d), cands: [
          { x: N(A, d), slip: 'top', why: 'You counted ' + A + ' ' + PARTS[d][1] + '. ' + same },
].concat(off(a, (bi + k) % 3).map(function (o) { return { x: N(a + o, d), slip: 'count', why: same + ' Count ' + a + ' from 0.' }; })),
          why: a + '/' + d + ' = ' + A + '/' + D + ': multiply the top and the bottom by ' + k + '.' });
        /* (b) the rope is cut in D small parts; he steers to a/d */
        push(W1, { kind: 'spot', t: 'Steer to ' + a + '/' + d + '.', say: 'Steer to ' + sayF(a, d) + '.', line: rope(1, D), right: N(A, D), cands: [
          { x: N(a, D), slip: 'small', why: 'These are ' + PARTS[D][1] + '. ' + a + '/' + d + ' is ' + A + '/' + D + '.' },
].concat(off(A, (bi + k + 1) % 3).map(function (o) { return { x: N(A + o, D), slip: 'count', why: a + '/' + d + ' is ' + A + '/' + D + '. Count ' + A + ' from 0.' }; })),
          why: a + '/' + d + ' = ' + A + '/' + D + ': multiply the top and the bottom by ' + k + '.' });
      });
      /* (c) which is equal? boards; the rope shows the truth after */
      var k2 = bi % 2 ? 3 : 2; if (d * k2 > 12 || d * k2 === 9) k2 = 2; if (d * k2 > 12) return;
      push(W1, { kind: 'pick', h: 2, t: 'Steer to the one equal to ' + a + '/' + d + '.', say: 'Steer to the one equal to ' + sayF(a, d) + '.', line: rope(1, d * k2), right: N(a * k2, d * k2), cands: [
        { x: N(a + 1, (d + 1) % 7 && (d + 1) !== 9 ? d + 1 : 0), slip: 'add', why: 'Adding 1 to top and bottom changes the size.' },
        { x: N(a, d * k2), slip: 'bottom', why: 'Only the bottom changed. Multiply the top too.' },
        { x: N(a * k2, d), slip: 'topx', why: 'Only the top changed. Multiply the bottom too.' }],
        why: a + '/' + d + ' = ' + (a * k2) + '/' + (d * k2) + ': the same place on the rope.' });
    });
    /* (d) which is more? different bottoms; the line says why for his own choice (both made into the same bottom) */
    [[[3, 4], [5, 8], [1, 2]], [[5, 6], [2, 3], [7, 12]], [[7, 8], [3, 4], [1, 2]], [[4, 5], [7, 10], [3, 5]], [[5, 8], [1, 2], [3, 8]], [[3, 4], [5, 8], [3, 8]], [[11, 12], [5, 6], [3, 4]], [[9, 10], [4, 5], [1, 2]], [[2, 3], [7, 12], [1, 3]], [[5, 6], [1, 2], [7, 12]]].forEach(function (t) {
      var r = t[0];
      push(W1, { kind: 'pick', h: 3, t: 'Steer to the biggest.', say: 'Steer to the biggest fraction.', line: rope(1, Math.max(r[1], t[1][1], t[2][1])), right: N(r[0], r[1]),
        cands: [t[1], t[2]].map(function (x) { return { x: N(x[0], x[1]), slip: x[1] > r[1] ? 'bigbottom' : 'compare', why: cmp(x, r) }; }),
        why: 'Make the bottoms the same. Then the bigger top is more.' });
    });
  })();
  /* "3/4 is 9/12. 5/6 is 10/12." : both with the same bottom */
  function cmp(x, r) {
    var L = x[1] * r[1] / gcd(x[1], r[1]), X = x[0] * L / x[1], Y = r[0] * L / r[1], xs = x[0] + '/' + x[1], rs = r[0] + '/' + r[1];
    if (x[1] === r[1]) return 'Same bottom: ' + x[0] + ' is less than ' + r[0] + '.';
    if (L === x[1]) return rs + ' is ' + Y + '/' + L + '. That is more than ' + xs + '.';
    if (L === r[1]) return xs + ' is ' + X + '/' + L + '. That is less than ' + rs + '.';
    return xs + ' is ' + X + '/' + L + '. ' + rs + ' is ' + Y + '/' + L + '.'; }

  /* W2 Mixed numbers (g4-math/mix5, MATH.FRAC.L05.03): the rope runs 0 to 3. The lesson's mistake: 2 3/4 = 5/4 (wholes counted as pieces) */
  var W2 = level({ id: 'W2', ch: 'c1', skill: 'MATH.FRAC.L05.03', lesson: 'g4-math/mix5', name: 'Mixed numbers', short: 'Find numbers past 1' });
  (function () {
    function wh(w, d) { return w + ' whole' + (w > 1 ? 's are ' : ' is ') + (w * d) + ' ' + PARTS[d][1] + ', not ' + w + ' ' + PARTS[d][w > 1 ? 1 : 0] + '.'; }
    [2, 3, 4].forEach(function (d) {
      for (var w = 1; w <= 2; w++) for (var a = 1; a < d; a++) {
        var n = w * d + a, mx = w + ' ' + a + '/' + d;
        /* (a) steer to the mixed number */
        push(W2, { kind: 'spot', t: 'Steer to ' + mx + '.', say: 'Steer to ' + say(N(n, d, 'm')) + '.', line: rope(3, d), right: N(n, d, 'm'), cands: [
          { x: N(w + a, d, 'f'), slip: 'pieces', why: wh(w, d) },
          { x: N(n - d, d, 'm'), slip: 'whole', why: 'Count the wholes from 0: ' + w + ', then ' + a + '/' + d + '.' },
          { x: N(n + d, d, 'm'), slip: 'whole', why: 'Count the wholes from 0: ' + w + ', then ' + a + '/' + d + '.' },
          { x: N(w * d + d - a, d, 'm'), slip: 'end', why: 'Start at ' + w + ' and go ' + a + ' ' + PARTS[d][a > 1 ? 1 : 0] + ' to the right.' }],
          why: mx + ': ' + w + ' whole' + (w > 1 ? 's' : '') + ' and ' + a + ' more ' + PARTS[d][a === 1 ? 0 : 1] + '.' });
        /* (b) steer to the improper fraction n/d */
        push(W2, { kind: 'spot', h: 2, t: 'Steer to ' + n + '/' + d + '.', say: 'Steer to ' + sayF(n, d) + '.', line: rope(3, d), right: N(n, d, 'f'), cands: [
          { x: N(a, d, 'f'), slip: 'left', why: n + '/' + d + ' is more than 1. Count all ' + n + ' ' + PARTS[d][1] + '.' },
          { x: N(n - d, d, 'f'), slip: 'whole', why: 'Count every ' + PARTS[d][0] + ' from 0. ' + n + '/' + d + ' = ' + mx + '.' },
          { x: N(n + d, d, 'f'), slip: 'whole', why: 'Count every ' + PARTS[d][0] + ' from 0. ' + n + '/' + d + ' = ' + mx + '.' }],
          why: n + '/' + d + ' = ' + mx + ': every ' + d + ' ' + PARTS[d][1] + ' make a whole.' });
        /* (c) the same as? boards */
        push(W2, { kind: 'pick', h: 2, t: 'Steer to the one equal to ' + mx + '.', say: 'Steer to the one equal to ' + say(N(n, d, 'm')) + '.', line: rope(3, d), right: N(n, d, 'f'), cands: [
          { x: N(w + a, d, 'f'), slip: 'pieces', why: wh(w, d) },
          { x: N(n + d, d, 'f'), slip: 'whole', why: 'That is one whole too many.' },
          { x: N(n - d, d, 'f'), slip: 'whole', why: 'That is one whole too few.' }],
          why: w + ' × ' + d + ' + ' + a + ' = ' + n + ', so ' + n + '/' + d + '.' });
        /* (d) which mixed number is n/d? boards */
        push(W2, { kind: 'pick', h: 3, t: 'Steer to the one equal to ' + n + '/' + d + '.', say: 'Steer to the one equal to ' + sayF(n, d) + '.', line: rope(3, d), right: N(n, d, 'm'), cands: [
          { x: N(n - d, d, 'm'), slip: 'whole', why: 'One whole too few. ' + n + '/' + d + ' makes ' + w + ' whole' + (w > 1 ? 's' : '') + '.' },
          { x: N(n + d, d, 'm'), slip: 'whole', why: 'One whole too many. ' + n + '/' + d + ' makes ' + w + ' whole' + (w > 1 ? 's' : '') + '.' },
          { x: N(w * d + d - a, d, 'm'), slip: 'left', why: 'The part left over is ' + a + '/' + d + '.' }],
          why: 'Every ' + d + ' ' + PARTS[d][1] + ' make 1 whole: ' + mx + '.' });
      }
    });
  })();

  /* W3 Decimals on the line (g4-math/dec5, MATH.FRAC.L05.04; also g3-math/dec3): tenths, hundredths, thousandths; longer is not bigger */
  var W3 = level({ id: 'W3', ch: 'c1', skill: 'MATH.FRAC.L05.04', lesson: 'g4-math/dec5', name: 'Decimals on the line', short: 'Find decimals' });
  (function () {
    function dl(lo, hi, step, lab) { return { lo: [lo, 1000], hi: [hi, 1000], tick: [step, 1000], marks: [lab[0], lab[1]] }; }
    function pl(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
    var R01 = dl(0, 1000, 100, [N(0, 1, 'd', 0), N(1, 1, 'd', 0)]);
    for (var t = 1; t <= 9; t++) {
      /* (a) tenths on the tenths rope (every channel on a mark) */
      push(W3, { kind: 'spot', t: 'Steer to 0.' + t + '.', say: 'Steer to zero point ' + t + '.', line: R01, right: N(t * 100, 1000, 'd', 1), cands: [
        { x: N(t * 100 + 100, 1000, 'd', 1), slip: 'count', why: '0.' + t + ' is ' + pl(t, 'tenth') + '. Count ' + pl(t, 'mark') + ' from 0.' },
        { x: N(t * 100 - 100, 1000, 'd', 1), slip: 'count', why: '0.' + t + ' is ' + pl(t, 'tenth') + '. Count ' + pl(t, 'mark') + ' from 0.' },
        { x: N(1000 - t * 100, 1000, 'd', 1), slip: 'end', why: 'You counted from the 1 end. Start at 0 and count ' + pl(t, 'mark') + '.' }],   /* G-WATER 12-23: a third real slip, so the right place is not always the middle */
        why: '0.' + t + ' is ' + pl(t, 'tenth') + ': ' + t + ' of the 10 marks.' });
      /* (a2) the place of the digit: "7 tenths" is 0.7, never 0.07 (boards) */
      push(W3, { kind: 'pick', t: 'Steer to ' + pl(t, 'tenth') + '.', say: 'Steer to ' + pl(t, 'tenth') + '.', line: R01, right: N(t * 100, 1000, 'd', 1), cands: [
        { x: N(t * 10, 1000, 'd', 2), slip: 'place', why: '0.0' + t + ' is ' + pl(t, 'hundredth') + '. You need 0.' + t + '.' },
        { x: N(t, 1000, 'd', 3), slip: 'place', why: '0.00' + t + ' is ' + pl(t, 'thousandth') + '. You need 0.' + t + '.' }],
        why: pl(t, 'tenth') + ' is 0.' + t + ': the first place after the point.' });
    }
    [[45, 4, 54], [35, 3, 53], [62, 6, 26], [78, 7, 87], [15, 1, 51], [83, 8, 38], [27, 2, 72], [64, 6, 46], [19, 1, 91], [56, 5, 65]].forEach(function (x) {
      var h = x[0] % 10;
      /* (b) hundredths between the tenths marks (every channel between marks) */
      push(W3, { kind: 'spot', h: 2, t: 'Steer to 0.' + x[0] + '.', say: 'Steer to zero point ' + String(x[0]).split('').join(' ') + '.', line: R01, right: N(x[0] * 10, 1000, 'd', 2), cands: [
        { x: N(x[2] * 10, 1000, 'd', 2), slip: 'swap', why: '0.' + x[2] + ' has ' + pl(Math.floor(x[2] / 10), 'tenth') + '. You need ' + pl(x[1], 'tenth') + '.' },
        { x: N(x[0], 1000, 'd', 3), slip: 'place', why: '0.0' + x[0] + ' is ' + x[0] + ' thousandths. You need hundredths.' },
],
        why: '0.' + x[0] + ' is ' + pl(x[1], 'tenth') + ' and ' + pl(h, 'hundredth') + '.' });
      /* (b2) words to the number (boards) */
      push(W3, { kind: 'pick', h: 2, t: 'Steer to ' + pl(x[1], 'tenth') + ' and ' + pl(h, 'hundredth') + '.', say: 'Steer to ' + pl(x[1], 'tenth') + ' and ' + pl(h, 'hundredth') + '.', line: R01, right: N(x[0] * 10, 1000, 'd', 2), cands: [
        { x: N(x[2] * 10, 1000, 'd', 2), slip: 'swap', why: '0.' + x[2] + ' has ' + pl(Math.floor(x[2] / 10), 'tenth') + '. You need ' + pl(x[1], 'tenth') + '.' },
        { x: N(x[1] * 100 + h, 1000, 'd', 3), slip: 'place', why: 'In 0.' + x[1] + '0' + h + ', the ' + h + ' is thousandths.' }],
        why: pl(x[1], 'tenth') + ' and ' + pl(h, 'hundredth') + ' is 0.' + x[0] + '.' });
    });
    /* (c) the rope zoomed in: one tenth cut in hundredths */
    [[3, 7], [4, 2], [6, 4], [2, 8], [5, 3], [7, 6], [1, 9], [8, 2]].forEach(function (x) {
      var lo = x[0] * 100, z = dl(lo, lo + 100, 10, [N(lo, 1000, 'd', 1), N(lo + 100, 1000, 'd', 1)]), w = 'Each small mark is one hundredth. Count ' + x[1] + ' from 0.' + x[0] + '.';
      push(W3, { kind: 'spot', h: 2, t: 'Steer to 0.' + x[0] + x[1] + '.', say: 'Steer to zero point ' + x[0] + ' ' + x[1] + '.', line: z, right: N(lo + x[1] * 10, 1000, 'd', 2), cands: [
        { x: N(lo + x[1] * 10 + 10, 1000, 'd', 2), slip: 'count', why: w },
        { x: N(lo + x[1] * 10 - 10, 1000, 'd', 2), slip: 'count', why: w },
        { x: N(lo + 100 - x[1] * 10, 1000, 'd', 2), slip: 'end', why: 'You counted back from 0.' + (x[0] + 1) + '. ' + w }],   /* G-WATER 12-23: counted from the wrong end */
        why: w });
    });
    /* (d) which is more? longer is not bigger: the line lines his choice up with the right one */
    function pad(s) { var p = s.split('.'); return p[0] + '.' + ((p[1] || '') + '000').slice(0, 3); }
    [['0.4', 400, '0.38', 380, '0.375', 375], ['0.6', 600, '0.55', 550, '0.509', 509], ['0.7', 700, '0.69', 690, '0.065', 65], ['0.5', 500, '0.45', 450, '0.405', 405],
     ['0.3', 300, '0.29', 290, '0.125', 125], ['0.8', 800, '0.79', 790, '0.708', 708], ['0.9', 900, '0.85', 850, '0.099', 99], ['0.25', 250, '0.2', 200, '0.125', 125],
     ['0.62', 620, '0.6', 600, '0.599', 599], ['0.71', 710, '0.7', 700, '0.17', 170]].forEach(function (x) {
      function pls(s) { return (s.split('.')[1] || '').length; }
      push(W3, { kind: 'pick', h: 3, t: 'Steer to the biggest.', say: 'Steer to the biggest number.', line: R01, right: N(x[1], 1000, 'd', pls(x[0])),
        cands: [[x[2], x[3]], [x[4], x[5]]].map(function (c) { return { x: N(c[1], 1000, 'd', pls(c[0])), slip: pls(c[0]) > pls(x[0]) ? 'longer' : 'compare', why: 'Line them up: ' + pad(c[0]) + ' is less than ' + pad(x[0]) + '.' }; }),
        why: 'Line up the points. Look at the tenths first.' });
    });
    /* (e) thousandths (review 3: real look-alikes): the rope from 0.4 to 0.5 in hundredths; 0.457 sits between 0.45 and 0.46.
       The look-alikes: the last two digits swapped (0.475), and one hundredth off (0.467 or 0.447). */
    [[4, 5, 7], [2, 3, 8], [6, 1, 4], [3, 8, 2], [7, 2, 5], [1, 4, 6], [5, 6, 3], [8, 9, 1]].forEach(function (x, xi) {
      var lo = x[0] * 100, z = dl(lo, lo + 100, 10, [N(lo, 1000, 'd', 1), N(lo + 100, 1000, 'd', 1)]), v = lo + x[1] * 10 + x[2], tx = '0.' + x[0] + x[1] + x[2];
      var hs = '0.' + x[0] + x[1], hn = x[1] + 1 < 10 ? '0.' + x[0] + (x[1] + 1) : '0.' + (x[0] + 1);
      push(W3, { kind: 'spot', h: 3, t: 'Steer to ' + tx + '.', say: 'Steer to zero point ' + x[0] + ' ' + x[1] + ' ' + x[2] + '.', line: z, right: N(v, 1000, 'd', 3), cands: [
        { x: N(lo + x[2] * 10 + x[1], 1000, 'd', 3), slip: 'swap', why: tx + ' has ' + pl(x[1], 'hundredth') + ', then ' + pl(x[2], 'thousandth') + '.' }].concat(
        (xi % 2 ? [-10, 10] : [10, -10]).map(function (o) { return { x: N(v + o, 1000, 'd', 3), slip: 'count', why: tx + ' is between ' + hs + ' and ' + hn + '.' }; })),
        why: tx + ' is between ' + hs + ' and ' + hn + '.' });
    });
    /* (f) review 2: one place, two names: 0.5 = 0.50 = 0.500 (a 0 at the end changes nothing) */
    [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (t) {
      push(W3, { kind: 'pick', h: 2, t: 'Steer to the one equal to 0.' + t + '.', say: 'Steer to the one equal to zero point ' + t + '.', line: R01, right: N(t * 100, 1000, 'd', 2), cands: [
        { x: N(t * 10, 1000, 'd', 2), slip: 'place', why: '0.0' + t + ' is ' + pl(t, 'hundredth') + '. 0.' + t + ' is 0.' + t + '0.' },
        { x: N(t, 1000, 'd', 3), slip: 'place', why: '0.00' + t + ' is ' + pl(t, 'thousandth') + '. 0.' + t + ' is 0.' + t + '0.' }],
        why: '0.' + t + ' = 0.' + t + '0: a 0 at the end changes nothing.' });
    });
  })();

  /* W4 Add and take away fractions (g4-math/afr5, MATH.FRAC.L05.02): same bottoms; the bottom never adds (2/5 + 1/5 = 3/10 is the mistake).
     Every other rope is cut in half-size parts, so the "added the bottoms" channel sits on a mark too. */
  var W4 = level({ id: 'W4', ch: 'c1', skill: 'MATH.FRAC.L05.02', lesson: 'g4-math/afr5', name: 'Add fractions', short: 'Add and take away' });
  (function () {
    var flip = 0;
    [3, 4, 5, 6, 8].forEach(function (d) {
      var nAdd = 0, nSub = 0;   /* review 2: no bottom takes over the level */
      for (var a = 1; a < d; a++) for (var b = 1; b < d; b++) {
        var s = a + b, fine = (flip++ % 2 === 0) && 2 * d <= 12, rp = rope(s < d ? 1 : 2, fine ? 2 * d : d);
        if (s <= 2 * d && s !== d && (a * 3 + b) % 4 !== 1 && nAdd < 10) {
          nAdd++; push(W4, { h: s > d ? 2 : 1, kind: 'spot', from: N(a, d, 'f'), t: 'Steer to ' + a + '/' + d + ' + ' + b + '/' + d + '.', say: 'Steer to ' + sayF(a, d) + ' plus ' + sayF(b, d) + '.', line: rp, right: N(s, d, s > d ? 'm' : 'f'), cands: [
            { x: N(s, 2 * d, 'f'), slip: 'bottoms', why: 'Add the tops only. The bottom stays ' + d + '.' },
            { x: N(Math.abs(a - b), d, 'f'), slip: 'take', why: 'That is take away. This one is plus.' },
            { x: N(s + 1, d, 'm'), slip: 'count', why: 'Count again: ' + a + ' + ' + b + ' = ' + s + '.' },
            { x: N(s - 1, d, 'm'), slip: 'count', why: 'Count again: ' + a + ' + ' + b + ' = ' + s + '.' }],
            why: a + ' + ' + b + ' = ' + s + ' ' + PARTS[d][1] + '. The bottom stays ' + d + '.' });
        }
        if (a > b && (a * 7 + b) % 3 !== 2 && nSub < 5) {
          nSub++; push(W4, { h: 2, kind: 'spot', from: N(a, d, 'f'), t: 'Steer to ' + a + '/' + d + ' − ' + b + '/' + d + '.', say: 'Steer to ' + sayF(a, d) + ' take away ' + sayF(b, d) + '.', line: rope(1, fine ? 2 * d : d), right: N(a - b, d, 'f'), cands: [
            { x: N(a + b, d, a + b > d ? 'm' : 'f'), slip: 'plus', why: 'That is plus. This one takes away.' },
            { x: N(a - b, 2 * d, 'f'), slip: 'bottoms', why: 'The bottom stays ' + d + '. Take away the tops only.' },
            { x: N(a - b + 1, d, 'f'), slip: 'count', why: 'Count again: ' + a + ' − ' + b + ' = ' + (a - b) + '.' }],
            why: a + ' − ' + b + ' = ' + (a - b) + ' ' + PARTS[d][a - b === 1 ? 0 : 1] + '.' });
        }
      }
    });
    /* (c) a mixed number plus a fraction: regroup past the whole */
    [[1, 3, 4, 2], [1, 2, 3, 2], [1, 4, 5, 3], [1, 5, 6, 3], [1, 2, 4, 3], [1, 3, 5, 4], [1, 1, 2, 1], [1, 5, 8, 6], [1, 3, 4, 3], [1, 4, 6, 5]].forEach(function (x) {
      var w = x[0], a = x[1], d = x[2], b = x[3], n = w * d + a + b, fine = 2 * d <= 8;
      push(W4, { kind: 'spot', h: 3, from: N(w * d + a, d, 'm'), t: 'Steer to ' + w + ' ' + a + '/' + d + ' + ' + b + '/' + d + '.', say: 'Steer to ' + say(N(w * d + a, d, 'm')) + ' plus ' + sayF(b, d) + '.', line: rope(3, fine ? 2 * d : d), right: N(n, d, 'm'), cands: [
        { x: N(n - d, d, 'm'), slip: 'regroup', why: (a + b) + '/' + d + (a + b === d ? ' is 1 whole.' : ' is past 1 whole.') + ' Add 1 to the wholes.' },
        { x: N(w * 2 * d + a + b, 2 * d, 'm'), slip: 'bottoms', why: 'Add the tops only. The bottom stays ' + d + '.' },
        { x: N(n + 1, d, 'm'), slip: 'count', why: 'Count again: ' + a + ' + ' + b + ' = ' + (a + b) + '.' }],
        why: w + ' ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + w + ' ' + (a + b) + '/' + d + ' = ' + text(N(n, d, 'm')) + '.' });
    });
    /* (d) which is the sum? boards */
    [[2, 1, 5], [3, 4, 8], [1, 2, 6], [2, 3, 8], [4, 3, 10], [1, 1, 4], [2, 2, 5], [5, 2, 8], [3, 2, 6], [4, 4, 10]].forEach(function (x) {
      var a = x[0], b = x[1], d = x[2];
      push(W4, { kind: 'pick', h: 1, t: 'Steer to ' + a + '/' + d + ' + ' + b + '/' + d + '.', say: 'Steer to ' + sayF(a, d) + ' plus ' + sayF(b, d) + '.', line: rope(1, d), right: N(a + b, d), cands: [
        { x: N(a + b, 2 * d), slip: 'bottoms', why: 'Add the tops only. The bottom stays ' + d + '.' },
        { x: N(a + b + 1, d), slip: 'count', why: 'Count again: ' + a + ' + ' + b + ' = ' + (a + b) + '.' },
        { x: N(Math.abs(a - b) || a + b - 1, d), slip: 'take', why: 'That is take away. This one is plus.' }],
        why: a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + '.' });
    });
    /* (e) review 2: take away with a mixed number (afr5): take the parts, keep the wholes */
    [[2, 3, 4, 1], [1, 5, 6, 2], [2, 4, 5, 3], [1, 7, 8, 3], [2, 2, 3, 1], [1, 3, 4, 2], [2, 5, 6, 4], [1, 4, 5, 1], [2, 3, 8, 2], [1, 2, 3, 1]].forEach(function (x) {
      var w = x[0], a = x[1], d = x[2], b = x[3], n = w * d + a - b, fine = 2 * d <= 8, m = w + ' ' + a + '/' + d;
      push(W4, { kind: 'spot', h: 3, t: 'Steer to ' + m + ' − ' + b + '/' + d + '.', say: 'Steer to ' + say(N(w * d + a, d, 'm')) + ' take away ' + sayF(b, d) + '.', line: rope(3, fine ? 2 * d : d), right: N(n, d, 'm'), cands: [
        { x: N(n - d, d, 'm'), slip: 'wholes', why: 'Keep the ' + w + ' whole' + (w > 1 ? 's' : '') + '. Take ' + b + '/' + d + ' from ' + a + '/' + d + '.' },
        { x: N(w * d + a + b, d, 'm'), slip: 'plus', why: 'That is plus. This one takes away.' },
        { x: N(w * 2 * d + a - b, 2 * d, 'm'), slip: 'bottoms', why: 'The bottom stays ' + d + '. Take away the tops only.' },
        { x: N(n + 1, d, 'm'), slip: 'count', why: 'Count again: ' + a + ' − ' + b + ' = ' + (a - b) + '.' }],
        why: m + ' − ' + b + '/' + d + ': ' + a + ' − ' + b + ' = ' + (a - b) + '. Keep the ' + w + ' whole' + (w > 1 ? 's' : '') + '.' });
    });
    /* (f) take away when the top is too small, in afr5's words: change it to a fraction first: 2 1/4 = 9/4; 9/4 − 3/4 = 6/4 = 1 2/4 */
    [[2, 1, 4, 3], [1, 1, 3, 2], [2, 2, 5, 4], [1, 1, 4, 2], [2, 1, 6, 5], [1, 2, 5, 3], [2, 1, 3, 2], [1, 3, 8, 5]].forEach(function (x) {
      var w = x[0], a = x[1], d = x[2], b = x[3], n = w * d + a - b, m = w + ' ' + a + '/' + d;
      push(W4, { kind: 'spot', h: 3, t: 'Steer to ' + m + ' − ' + b + '/' + d + '.', say: 'Steer to ' + say(N(w * d + a, d, 'm')) + ' take away ' + sayF(b, d) + '.', line: rope(3, d), right: N(n, d, 'm'), cands: [
        { x: N(w * d + b - a, d, 'm'), slip: 'flip', why: 'You took ' + a + ' from ' + b + '. Change it to ' + (w * d + a) + '/' + d + ' first.' },
        { x: N(n + d, d, 'm'), slip: 'wholes', why: m + ' is ' + (w * d + a) + '/' + d + '. Take ' + b + '/' + d + ' from that.' },
        { x: N(n - 1, d, 'm'), slip: 'count', why: 'Count again: ' + (w * d + a) + ' − ' + b + ' = ' + n + '.' }],
        why: m + ' = ' + (w * d + a) + '/' + d + '. ' + (w * d + a) + '/' + d + ' − ' + b + '/' + d + ' = ' + n + '/' + d + (n > d ? ' = ' + text(N(n, d, 'm')) : '') + '.' });
    });
  })();

  /* ================= CHAPTER 2: The Middle River (Grade 5: g5-math ufr6, mfr6, dfr6) ================= */
  function wl(hi, step) { var m = []; for (var w = 0; w <= hi; w += step) m.push(N(w, 1, 'm')); return { lo: [0, 1], hi: [hi, 1], tick: [1, 1], marks: m }; }   /* a whole-number rope, labels every 'step' */
  /* review 7: a rope that fits its answer, so small answers are not crowded at 0: 0 to 1/2 when the answer is small */
  function half(v, D) { return v <= 1 / 3 && D % 2 === 0 ? { lo: [0, 1], hi: [1, 2], tick: [1, D], marks: [N(0, 1, 'm'), N(1, 4, 'm'), N(1, 2, 'm')].filter(function (m) { return D % 4 === 0 || m.d !== 4; }) } : rope(1, D); }
  /* review 7: the rope shows the model. Boards at the whole numbers and at the given places (the two fractions he adds; the pieces of the
     second fraction he takes a part of), corks in the shared bottom: he sees 1/2 and 1/3 and finds where the sixths meet */
  function marked(line, fs) { var lo = val(line.lo), hi = val(line.hi), m = line.marks.filter(function (x) { var v = val(fr(x)); return x.n % x.d === 0 || Math.abs(v - lo) < 1e-9 || Math.abs(v - hi) < 1e-9; }), seen = {};
    m.forEach(function (x) { seen[val(fr(x)).toFixed(6)] = 1; });
    fs.forEach(function (x) { var v = val(fr(x)), k = v.toFixed(6); if (v > lo + 1e-9 && v < hi - 1e-9 && !seen[k]) { seen[k] = 1; m.push(N(x.n, x.d, 'f')); } });
    m.sort(function (p, q) { return val(fr(p)) - val(fr(q)); }); return { lo: line.lo, hi: line.hi, tick: line.tick, marks: m }; }
  function lcm(a, b) { return a * b / gcd(a, b); }
  /* W5 Different bottoms (g5-math/ufr6, MATH.FRAC.L06.01): make the bottoms the same, then add or take away the tops.
     The lesson's mistake met head-on: adding the bottoms too (1/2 + 1/3 = 2/5). Others: renaming only one fraction; adding tops without renaming. */
  var W5 = level({ id: 'W5', ch: 'c2', skill: 'MATH.FRAC.L06.01', lesson: 'g5-math/ufr6', name: 'Different bottoms', short: 'Make the bottoms the same' });
  (function () {
    var P2 = [[1, 2, 1, 3], [1, 2, 1, 4], [1, 3, 1, 4], [2, 3, 1, 4], [1, 2, 1, 6], [1, 3, 1, 6], [3, 4, 1, 8], [1, 2, 3, 8], [1, 4, 1, 6], [2, 3, 1, 6],
              [1, 2, 1, 5], [1, 2, 3, 10], [1, 4, 3, 8], [1, 3, 5, 12], [3, 4, 1, 6], [2, 5, 1, 10], [1, 6, 3, 4], [1, 2, 2, 3], [3, 4, 2, 3], [5, 6, 1, 4]];
    P2.forEach(function (x, xi) {
      var a = x[0], b = x[1], c = x[2], d = x[3], L = lcm(b, d); if (L > 12) return;
      var A = a * L / b, C = c * L / d, s = A + C;
      var sum = A + '/' + L + ' + ' + C + '/' + L + ' = ' + s + '/' + L + (s > L ? ' = ' + text(N(s, L, 'm')) : '') + '.';
      var hi = s <= L ? 1 : 2;
      /* (a) add on a rope cut in the shared bottom */
      push(W5, { kind: 'spot', h: s > L ? 3 : 2, t: 'Steer to ' + a + '/' + b + ' + ' + c + '/' + d + '.', say: 'Steer to ' + sayF(a, b) + ' plus ' + sayF(c, d) + '.', line: marked(rope(hi, L), [N(a, b), N(c, d)]), right: N(s, L, s > L ? 'm' : 'f'), cands: [
        { x: N(a + c, b + d), slip: 'bottoms', why: 'Do not add the bottoms. Make them the same.' },
        { x: N(A + c, L, 'm'), slip: 'one', why: c + '/' + d + ' is ' + C + '/' + L + '. Change it too.' },
        { x: N(a + C, L, 'm'), slip: 'one', why: a + '/' + b + ' is ' + A + '/' + L + '. Change it too.' },
        { x: N(a + c, L, 'm'), slip: 'tops', why: 'Make both ' + PARTS[L][1] + ' first: ' + A + '/' + L + ' and ' + C + '/' + L + '.' }].concat(
        (xi % 2 ? [1, -1] : [-1, 1]).map(function (o) { return { x: N(s + o, L, 'm'), slip: 'count', why: 'Count again: ' + A + ' + ' + C + ' = ' + s + '.' }; })),
        why: sum });
      /* (b) the boards: the head-on mistake (bottoms added) next to the right sum */
      push(W5, { kind: 'pick', h: 1, t: 'Steer to the answer: ' + a + '/' + b + ' + ' + c + '/' + d + '.', say: 'Steer to the answer: ' + sayF(a, b) + ' plus ' + sayF(c, d) + '.', line: rope(hi, L), right: N(s, L, s > L ? 'm' : 'f'), cands: [
        { x: N(a + c, b + d), slip: 'bottoms', why: 'Do not add the bottoms. Make them the same.' },
        { x: N(A + c, L, 'm'), slip: 'one', why: c + '/' + d + ' is ' + C + '/' + L + '. Change it too.' },
        { x: N(a + C, L, 'm'), slip: 'one', why: a + '/' + b + ' is ' + A + '/' + L + '. Change it too.' },
        { x: N(a + c, Math.max(b, d)), slip: 'tops', why: 'Make both ' + PARTS[L][1] + ' first: ' + A + '/' + L + ' and ' + C + '/' + L + '.' }],
        why: sum });
      /* (c) take away: the bigger one first */
      var big = A >= C ? [a, b, A] : [c, d, C], sm = A >= C ? [c, d, C] : [a, b, A], df = big[2] - sm[2];
      if (df > 0) push(W5, { kind: 'spot', h: 2, t: 'Steer to ' + big[0] + '/' + big[1] + ' − ' + sm[0] + '/' + sm[1] + '.', say: 'Steer to ' + sayF(big[0], big[1]) + ' take away ' + sayF(sm[0], sm[1]) + '.', line: rope(1, L), right: N(df, L), cands: [
        { x: N(big[2] - sm[0], L), slip: 'one', why: sm[0] + '/' + sm[1] + ' is ' + sm[2] + '/' + L + '. Change it too.' },
        { x: N(big[0] - sm[0], Math.abs(big[1] - sm[1]) || 1), slip: 'bottoms', why: 'Do not take away the bottoms. Make them the same.' },
        { x: N(df + 1, L), slip: df + 1 === big[2] ? 'start' : 'count', why: df + 1 === big[2] ? 'That is ' + big[0] + '/' + big[1] + '. Take ' + sm[0] + '/' + sm[1] + ' away.' : 'Count again: ' + big[2] + ' − ' + sm[2] + ' = ' + df + '.' },
        { x: N(df - 1, L), slip: 'count', why: 'Take away ' + sm[2] + ', not ' + (sm[2] + 1) + ': ' + big[2] + ' − ' + sm[2] + ' = ' + df + '.' }],
        why: big[2] + '/' + L + ' − ' + sm[2] + '/' + L + ' = ' + df + '/' + L + '.' });
    });
    /* (d) a mixed number plus a fraction with another bottom */
    [[1, 1, 2, 1, 3], [1, 1, 4, 1, 2], [2, 1, 3, 1, 6], [1, 2, 3, 1, 4], [2, 1, 2, 3, 8], [1, 1, 6, 2, 3], [1, 3, 4, 1, 8], [2, 1, 4, 1, 3]].forEach(function (x, xi) {
      var w = x[0], a = x[1], b = x[2], c = x[3], d = x[4], L = lcm(b, d), A = a * L / b, C = c * L / d, n = w * L + A + C;
      push(W5, { kind: 'spot', h: 3, t: 'Steer to ' + w + ' ' + a + '/' + b + ' + ' + c + '/' + d + '.', say: 'Steer to ' + say(N(w * b + a, b, 'm')) + ' plus ' + sayF(c, d) + '.', line: rope(3, L), right: N(n, L, 'm'), cands: [
        { x: N(w * L + A + c, L, 'm'), slip: 'one', why: c + '/' + d + ' is ' + C + '/' + L + '. Change it too.' },
        { x: N(w * L + a + C, L, 'm'), slip: 'one', why: a + '/' + b + ' is ' + A + '/' + L + '. Change it too.' },
        { x: N(A + C, L, 'm'), slip: 'whole', why: 'Add the ' + w + ' whole' + (w > 1 ? 's' : '') + ' too.' },
        { x: N(n + (xi % 2 ? 1 : -1), L, 'm'), slip: 'count', why: A + '/' + L + ' + ' + C + '/' + L + ' = ' + (A + C) + '/' + L + '.' }],
        why: A + '/' + L + ' + ' + C + '/' + L + ' = ' + (A + C) + '/' + L + '. Wholes with wholes: ' + text(N(n, L, 'm')) + '.' });
    });
  })();

  /* W6 Multiply fractions (g5-math/mfr6, MATH.FRAC.L06.02): tops times tops, bottoms times bottoms; a whole number is over 1.
     The lesson's mistake met head-on: "times always makes it bigger" (1/2 × 8 = 16). Others: adding instead; multiplying only the tops. */
  var W6 = level({ id: 'W6', ch: 'c2', skill: 'MATH.FRAC.L06.02', lesson: 'g5-math/mfr6', name: 'Multiply fractions', short: 'Tops times tops' });
  (function () {
    [[1, 2, 1, 3], [1, 2, 3, 4], [2, 3, 1, 4], [1, 3, 1, 4], [1, 2, 1, 6], [2, 3, 1, 2], [3, 4, 1, 3], [1, 2, 5, 6], [1, 4, 2, 3], [1, 2, 1, 5], [3, 5, 1, 2], [1, 3, 2, 4]].forEach(function (x, xi) {
      var a = x[0], b = x[1], c = x[2], d = x[3], T = a * c, D = b * d; if (D > 12) return;
      var rule = a + '/' + b + ' × ' + c + '/' + d + ': ' + a + ' × ' + c + ' = ' + T + ', ' + b + ' × ' + d + ' = ' + D + '.';
      /* (a) on a rope cut in b × d parts */
      push(W6, { kind: 'spot', h: 2, t: 'Steer to ' + a + '/' + b + ' × ' + c + '/' + d + '.', say: 'Steer to ' + sayF(a, b) + ' times ' + sayF(c, d) + '.', line: marked(half(T / D, D), [1, 2, 3, 4, 5, 6].filter(function (k) { return k < d; }).map(function (k) { return N(k, d); })), right: N(T, D), cands: [
        { x: N(T, Math.max(b, d)), slip: 'tops', why: 'Bottoms times bottoms too: ' + b + ' × ' + d + ' = ' + D + '.' },
        { x: N(a + c, D), slip: 'add', why: 'Times, not plus: ' + a + ' × ' + c + ' = ' + T + '.' },
        { x: N(a + c, b + d), slip: 'add', why: 'That adds. Multiply: tops times tops.' }].concat(
        (xi % 2 ? [1, -1, 2] : [-1, 1, 2]).map(function (o) { return { x: N(T + o, D), slip: 'count', why: 'Tops times tops: ' + a + ' × ' + c + ' = ' + T + '.' }; })),
        why: rule });
      /* (b) the boards */
      push(W6, { kind: 'pick', h: 1, t: 'Steer to the answer: ' + a + '/' + b + ' × ' + c + '/' + d + '.', say: 'Steer to the answer: ' + sayF(a, b) + ' times ' + sayF(c, d) + '.', line: rope(1, D), right: N(T, D), cands: [
        { x: N(a + c, b + d), slip: 'add', why: 'That adds. Multiply: tops times tops.' },
        { x: N(T, Math.max(b, d)), slip: 'tops', why: 'Bottoms times bottoms too: ' + b + ' × ' + d + ' = ' + D + '.' },
        { x: N(a + c, D), slip: 'add', why: 'Times, not plus: ' + a + ' × ' + c + ' = ' + T + '.' }].sort(function (p, q) { return D >= 10 ? (q.x.d === D) - (p.x.d === D) : 0; }),
        why: rule });
    });
    /* (c) a fraction times a whole number: the whole is over 1; the answer on a rope 0 to 3 */
    [[3, 4, 2], [2, 3, 2], [1, 2, 3], [3, 4, 3], [2, 5, 3], [5, 6, 2], [1, 3, 4], [3, 8, 4], [1, 4, 6], [2, 3, 4]].forEach(function (x, xi) {
      var a = x[0], b = x[1], w = x[2], T = a * w, so = ' So ' + T + '/' + b + (T > b && T % b ? ' = ' + text(N(T, b, 'm')) : T % b ? '' : ' = ' + (T / b)) + '.';
      push(W6, { kind: 'spot', h: 2, t: 'Steer to ' + a + '/' + b + ' × ' + w + '.', say: 'Steer to ' + sayF(a, b) + ' times ' + w + '.', line: rope(3, b), right: N(T, b, 'm'), cands: [
        { x: N(a + w * b, b, 'm'), slip: 'add', why: 'Times, not plus. Multiply the top: ' + a + ' × ' + w + ' = ' + T + '.' + so },
        { x: N(a, b, 'm'), slip: 'bottom', why: 'Multiply the top by ' + w + ': ' + a + ' × ' + w + ' = ' + T + '. The bottom stays ' + b + '.' + so }].concat(
        (xi % 2 ? [1, -1] : [-1, 1]).map(function (o) { return { x: N(T + o, b, 'm'), slip: 'count', why: a + ' × ' + w + ' = ' + T + '.' + so }; })),
        why: 'Multiply the top by ' + w + ': ' + a + ' × ' + w + ' = ' + T + '. The bottom stays ' + b + '.' + so });
    });
    /* (d) the head-on mistake: times a fraction makes it SMALLER (half of 8 is 4, not 16) */
    [[1, 2, 8], [1, 2, 6], [1, 3, 6], [1, 4, 8], [3, 4, 4], [2, 3, 6], [1, 2, 10], [1, 4, 12]].forEach(function (x) {
      var a = x[0], b = x[1], w = x[2], T = a * w / b, big = w * b / a;
      push(W6, { kind: 'pick', h: 3, t: 'Steer to ' + a + '/' + b + ' × ' + w + '.', say: 'Steer to ' + sayF(a, b) + ' times ' + w + '.', line: wl(16, 4), right: N(T, 1, 'm'), cands: [
        { x: big === Math.round(big) ? N(big, 1, 'm') : N(0, 1), slip: 'bigger', why: 'Times less than 1 makes it less than ' + w + '.' },
        { x: N(w * b + a, b, 'm'), slip: 'add', why: 'Times, not plus: ' + a + '/' + b + ' of ' + w + '.' },
        { x: N(w, 1, 'm'), slip: 'same', why: a + '/' + b + ' of ' + w + ' is less than ' + w + '.' }],
        why: a + '/' + b + ' × ' + w + ' = ' + (a * w) + '/' + b + ' = ' + T + '. Less than ' + w + '.' });
    });
  })();

  /* W7 Divide (g5-math/dfr6, MATH.FRAC.L06.03): flip the number you divide by, then multiply. Unit fractions only.
     The lesson's mistake met head-on: 4 ÷ 1/3 = 4/3 (times the fraction instead of flipping it). */
  var W7 = level({ id: 'W7', ch: 'c2', skill: 'MATH.FRAC.L06.03', lesson: 'g5-math/dfr6', name: 'Divide fractions', short: 'Flip, then multiply' });
  (function () {
    /* (a) a unit fraction shared by a whole number: 1/b ÷ w = 1/(b × w), on a rope cut in b × w parts */
    [[2, 2], [2, 3], [3, 2], [2, 4], [4, 2], [3, 3], [2, 5], [5, 2], [3, 4], [4, 3], [2, 6], [6, 2]].forEach(function (x, xi) {
      var b = x[0], w = x[1], D = b * w;
      if (xi % 2 && b > 2) {   /* G-WATER 12-23: two parts shared (2/b ÷ w = 2/D), so "forgot the top" lands below the answer: the right place is not always the lowest */
        push(W7, { kind: 'spot', h: 2, t: 'Steer to 2/' + b + ' ÷ ' + w + '.', say: 'Steer to ' + sayF(2, b) + ' divided by ' + w + '.', line: rope(w <= b ? 1 : 2, D), right: N(2, D), cands: [
          { x: N(1, D), slip: 'top', why: 'Keep the top. 2/' + b + ' × 1/' + w + ' = 2/' + D + '.' },
          { x: N(2 * w, b, 'm'), slip: 'times', why: 'That is times ' + w + '. Flip ' + w + ' to 1/' + w + '.' },
          { x: N(2 * w, D), slip: 'start', why: 'Dividing 2/' + b + ' by ' + w + ' makes it smaller.' },
          { x: N(3, D), slip: 'count', why: '2/' + b + ' × 1/' + w + ' = 2/' + D + '.' }],
          why: '2/' + b + ' ÷ ' + w + ' = 2/' + b + ' × 1/' + w + ' = 2/' + D + '.' });
      } else push(W7, { kind: 'spot', h: 1, t: 'Steer to 1/' + b + ' ÷ ' + w + '.', say: 'Steer to ' + sayF(1, b) + ' divided by ' + w + '.', line: rope(w <= b ? 1 : 2, D), right: N(1, D), cands: [
        { x: N(w, b, 'm'), slip: 'times', why: 'That is times ' + w + '. Flip ' + w + ' to 1/' + w + '.' },
        { x: N(w, D), slip: 'start', why: 'Dividing 1/' + b + ' by ' + w + ' makes it smaller.' },
        { x: N(w + 1, D), slip: 'count', why: '1/' + b + ' × 1/' + w + ' = 1/' + D + '.' }],
        why: '1/' + b + ' ÷ ' + w + ' = 1/' + b + ' × 1/' + w + ' = 1/' + D + '.' });
      /* (b) the boards for the same */
      push(W7, { kind: 'pick', h: 2, t: 'Steer to the answer: 1/' + b + ' ÷ ' + w + '.', say: 'Steer to the answer: ' + sayF(1, b) + ' divided by ' + w + '.', line: rope(D, D), right: N(1, D), cands: [
        { x: N(w, b, 'm'), slip: 'times', why: 'That is times ' + w + '. Flip ' + w + ' to 1/' + w + '.' },
        { x: N(D, 1, 'm'), slip: 'flipfrac', why: 'Flip the ' + w + ', not the 1/' + b + '.' },
        { x: N(1, b, 'm'), slip: 'start', why: 'Dividing 1/' + b + ' by ' + w + ' makes it smaller.' }],
        why: '1/' + b + ' ÷ ' + w + ' = 1/' + b + ' × 1/' + w + ' = 1/' + D + '.' });
    });
    /* (c) a whole number divided by a unit fraction: w ÷ 1/b = w × b (how many 1/b in w), on a rope 0 to 16 */
    [[4, 3], [2, 4], [3, 2], [5, 2], [3, 4], [4, 2], [2, 3], [6, 2], [5, 3], [3, 3], [4, 4], [2, 5], [7, 2], [3, 5]].forEach(function (x, xi) {
      var w = x[0], b = x[1], T = w * b;
      push(W7, { kind: 'pick', h: xi % 2 ? 3 : 2, t: 'Steer to the answer: ' + w + ' ÷ 1/' + b + '.', say: 'Steer to the answer: ' + w + ' divided by ' + sayF(1, b) + '.', line: wl(16, 4), right: N(T, 1, 'm'), cands: [
        { x: N(w, b, 'm'), slip: 'times', why: 'That is times 1/' + b + '. Flip it: ' + w + ' × ' + b + '.' },
        { x: N(b, 1, 'm'), slip: 'one', why: 'Each whole has ' + b + ' ' + PARTS[b][1] + '. ' + w + ' wholes: ' + w + ' × ' + b + '.' },
        { x: N(b, w, 'm'), slip: 'flipfrac', why: 'Flip only 1/' + b + '. Then ' + w + ' × ' + b + '.' }],
        why: w + ' ÷ 1/' + b + ' = ' + w + ' × ' + b + ' = ' + T + '. ' + T + ' ' + PARTS[b][1] + ' fit in ' + w + '.' });
      if (xi % 2 === 0 && T <= 12) push(W7, { kind: 'spot', h: 3, t: 'Steer to ' + w + ' ÷ 1/' + b + '.', say: 'Steer to ' + w + ' divided by ' + sayF(1, b) + '.', line: wl(12, 2), right: N(T, 1, 'm'), cands: [
        { x: N(b, 1, 'm'), slip: 'one', why: 'Each whole has ' + b + ' ' + PARTS[b][1] + '. ' + w + ' wholes: ' + w + ' × ' + b + '.' },
        { x: N(T + w, 1, 'm'), slip: 'count', why: 'How many ' + PARTS[b][1] + ' in ' + w + '? ' + w + ' × ' + b + '.' },
        { x: N(T - w, 1, 'm'), slip: 'count', why: 'How many ' + PARTS[b][1] + ' in ' + w + '? ' + w + ' × ' + b + '.' }],
        why: w + ' ÷ 1/' + b + ' = ' + w + ' × ' + b + ' = ' + T + '.' });
    });
  })();

  /* ================= CHAPTER 3: The Lower River (decimals: g4-math adec5, g5-math mdec6, g6-math dec7) ================= */
  /* a decimal rope in thousandths: lo to hi, a cork every 'step', a board every 'lab' (shown with p places) */
  function dr(lo, hi, step, lab, p) { var m = []; for (var v = lo; v <= hi + 1e-9; v += lab) m.push(N(v, 1000, 'd', p || 0)); return { lo: [lo, 1000], hi: [hi, 1000], tick: [step, 1000], marks: m }; }
  function D(v, p) { return N(Math.round(v * 1000), 1000, 'd', p); }   /* a decimal from its value, shown with p places */
  /* a pick rope (it runs in the mist) just long enough for every board: a point in the wrong place lands far away */
  function fit(it) { var m = val(fr(it.right)); (it.cands || []).forEach(function (c) { m = Math.max(m, val(fr(c.x))); }); var H = [1, 2, 5, 10, 20, 50, 100, 200, 500].filter(function (h) { return h >= m; })[0] || 1000; var L = dr(0, H * 1000, H * 50, H * 500, 0); L.marks = [0, H / 2, H].map(function (v) { return Dn(v); }); return L; }   /* review 8: boards only at 0, the middle and the end, each with the places it needs */
  function pl(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function fx(v, p) { return (v < 0 ? '\u2212' : '') + Math.abs(v).toFixed(p); }   /* review 10: the number as the board shows it, places and all */
  function Dn(v) { v = Math.round(v * 1000) / 1000; return D(v, dp(v)); }   /* shown with just the places it needs */
  function dp(x) { var t = String(x).split('.')[1]; return t ? t.length : 0; }
  /* W8 Add and take away decimals (g4-math/adec5, MATH.OPS.L06.03): line up the points.
     The lesson's mistake met head-on: lining up the right edges (2.5 + 1.25 = 1.50). Others: no carry; taking the small digit from the big one. */
  var W8 = level({ id: 'W8', ch: 'c3', skill: 'MATH.OPS.L06.03', lesson: 'g4-math/adec5', name: 'Add decimals', short: 'Line up the points' });
  (function () {
    /* (a) tenths plus tenths with a carry, on a rope of two wholes cut in tenths */
    [[2.7, 1.5], [1.8, 2.6], [3.4, 1.9], [2.6, 2.6], [1.7, 1.4], [3.5, 0.8], [2.9, 1.3], [1.6, 2.7], [0.9, 2.4], [3.8, 0.7]].forEach(function (x, xi) {
      var a = x[0], b = x[1], s = Math.round((a + b) * 10) / 10, lo = Math.floor(s) - 1, nc = Math.round((s - 1) * 10) / 10, o = xi % 2 ? 0.2 : -0.2;
      push(W8, { kind: 'spot', h: 1, t: 'Steer to ' + a + ' + ' + b + '.', say: 'Steer to ' + say(D(a, 1)) + ' plus ' + say(D(b, 1)) + '.', line: dr(lo * 1000, (lo + 2) * 1000, 100, 1000, 0), right: D(s, 1), cands: [
        { x: D(nc, 1), slip: 'carry', why: 'The tenths make more than 1. Carry 1.' },
        { x: D(Math.round((s + o) * 10) / 10, 1), slip: 'count', why: 'Count the tenths again.' },
        { x: D(Math.round((s - o) * 10) / 10, 1), slip: 'count', why: 'Count the tenths again.' }],
        why: a + ' + ' + b + ' = ' + s + '.' });
    });
    /* (b) the head-on mistake: one place against two; the boards, then the rope 0 to 5 */
    [[2.5, 1.25], [1.4, 2.35], [3.2, 1.45], [0.6, 2.15], [2.3, 1.62], [1.5, 3.25], [0.8, 1.15], [2.1, 2.48]].forEach(function (x) {
      var a = x[0], b = x[1], s = Math.round((a + b) * 100) / 100, edge = Math.round((a / 10 + b) * 100) / 100, z = Math.round((Math.floor(a) + (a % 1) / 10 + b) * 100) / 100;
      push(W8, { kind: 'pick', h: 2, t: 'Steer to ' + a + ' + ' + b + '.', say: 'Steer to ' + say(D(a, 1)) + ' plus ' + say(D(b, 2)) + '.', line: dr(0, 5000, 250, 1000, 0), right: D(s, 2), cands: [
        { x: D(edge, 2), slip: 'edge', why: 'Line up the points, not the ends.' },
        { x: D(z, 2), slip: 'zero', why: a + ' is ' + a.toFixed(2) + '. The 0 goes at the end.' },
        { x: D(s + 1, 2), slip: 'count', why: 'Add the wholes again.' }],
        why: a.toFixed(2) + ' + ' + b + ' = ' + s.toFixed(2) + '. Points in a line.' });
    });
    /* (c) take away with a trade, on the tenths rope */
    [[5.2, 1.7], [4.3, 1.8], [6.1, 2.4], [3.4, 1.6], [5.5, 2.9], [4.2, 0.5], [6.3, 3.7], [3.1, 1.4]].forEach(function (x, xi) {
      var a = x[0], b = x[1], d = Math.round((a - b) * 10) / 10, at = Math.round(a * 10) % 10, bt = Math.round(b * 10) % 10, wrongT = Math.floor(a) - Math.floor(b) + Math.abs(at - bt) / 10, lo = Math.floor(d), o = xi % 2 ? 0.2 : -0.2;
      push(W8, { kind: 'spot', h: 2, t: 'Steer to ' + a + ' − ' + b + '.', say: 'Steer to ' + say(D(a, 1)) + ' take away ' + say(D(b, 1)) + '.', line: dr(Math.max(0, lo) * 1000, (Math.max(0, lo) + 2) * 1000, 100, 1000, 0), right: D(d, 1), cands: [
        { x: D(Math.round(wrongT * 10) / 10, 1), slip: 'flip', why: 'Only ' + at + (at === 1 ? ' tenth' : ' tenths') + '. Trade 1 whole for 10 tenths.' },
        { x: D(Math.round((d + o) * 10) / 10, 1), slip: 'count', why: 'Count the tenths again.' },
        { x: D(Math.round((d - o) * 10) / 10, 1), slip: 'count', why: 'Count the tenths again.' }],
        why: a + ' − ' + b + ' = ' + d + '.' });
    });
    /* (d) take away from a whole number: the whole is 5.0 */
    [[5, 1.3], [4, 2.6], [6, 3.4], [3, 1.8], [7, 2.5], [5, 0.7], [4, 1.25], [6, 2.75]].forEach(function (x) {
      var w = x[0], b = x[1], p = dp(b), d = Math.round((w - b) * 1000) / 1000, keep = Math.round((w - Math.floor(b) + (b % 1)) * 1000) / 1000;   /* review 8: the real slip, 5 − 1.3 = 4.3 (brought the 3 down) */
      push(W8, { kind: 'pick', h: 3, t: 'Steer to ' + w + ' − ' + b + '.', say: 'Steer to ' + w + ' take away ' + say(D(b, p)) + '.', line: dr(0, 8000, 500, 1000, 0), right: D(d, p), cands: [
        { x: D(keep, p), slip: 'whole', why: w + ' is ' + w + '.' + (p === 2 ? '00' : '0') + '. Take from the 0s too.' },
        { x: D(Math.round((w - Math.floor(b) - (b % 1)) * 1000) / 1000 + 1, p), slip: 'count', why: 'Take away the wholes again.' },
        { x: D(Math.round((d - 1) * 1000) / 1000, p), slip: 'count', why: 'Take away the wholes again.' }],
        why: w + '.' + (p === 2 ? '00' : '0') + ' − ' + b + ' = ' + d.toFixed(p) + '.' });
    });
  })();

  /* W9 Multiply and divide decimals (g5-math/mdec6, MATH.FRAC.L06.04): × or ÷ by 10 moves the point; multiply as if no points, then count the digits.
     The lesson's mistake met head-on: counting only one point's digits (1.5 × 0.3 = 4.5). The ropes run long, so a point in the wrong place lands far away. */
  var W9 = level({ id: 'W9', ch: 'c3', skill: 'MATH.FRAC.L06.04', lesson: 'g5-math/mdec6', name: 'Multiply decimals', short: 'Put the point in the right place' });
  (function () {
    /* (a) times 10: the point moves one place */
    [[4.5, 10], [3.2, 10], [2.7, 10], [0.65, 10], [0.32, 10], [1.6, 10], [0.28, 10], [3.9, 10]].forEach(function (x, i) {
      var a = x[0], k = x[1], r = Math.round(a * k * 100) / 100;
      push(W9, { kind: 'pick', h: 1, t: 'Steer to ' + a + ' × ' + k + '.', say: 'Steer to ' + say(Dn(a, dp(a))) + ' times ' + k + '.', line: 'auto', right: Dn(r, dp(r)), cands: (function (w, p, z) { return alt(i, [w, p, z], [w, z, p]); })(
        { x: Dn(Math.round(a / k * 10000) / 10000, dp(a) + (k === 10 ? 1 : 2)), slip: 'way', why: 'Times ' + k + ' makes it bigger. Move the point right.' },
        { x: Dn(Math.round(a * k * k * 100) / 100, 0), slip: 'places', why: 'Times ' + k + ': move the point ' + (k === 10 ? '1 place' : '2 places') + '.' },
        { x: D(a, dp(a) + 1), slip: 'zero', why: 'A 0 at the end changes nothing. Move the point.' }),
        why: a + ' × ' + k + ' = ' + r + '. The point moved ' + (k === 10 ? '1 place' : '2 places') + ' right.' });
    });
    /* (a2) review 9: times 10 on the rope: 0.45 × 10 is 45 tenths, 4.5 */
    [[0.45, 4], [0.25, 2], [0.35, 3], [0.15, 1]].forEach(function (x, i) {
      var a = x[0], r = Math.round(a * 100) / 10, h = Math.round(a * 100), o = i % 2 ? 1 : -1;
      push(W9, { kind: 'spot', h: 2, t: 'Steer to ' + a + ' × 10.', say: 'Steer to ' + say(Dn(a)) + ' times 10.', line: dr(0, 5000, 50, 1000, 0), right: Dn(r), cands: [
        { x: Dn(a), slip: 'way', why: a + ' did not move. Times 10: move the point right.' },
        { x: Dn(r + o), slip: 'tenx', why: 'That is ' + Math.round((r + o) * 10) + ' tenths. ' + a + ' × 10 = ' + h + ' tenths.' }],
        why: a + ' × 10 = ' + h + ' tenths = ' + r + '.' });
    });
    /* (b) a decimal times a whole: multiply, then one place after the point */
    [[1.5, 3], [2.4, 2], [1.2, 4], [3.5, 2], [0.8, 6], [1.6, 3], [2.3, 4], [0.7, 5]].forEach(function (x, xi) {
      var a = x[0], w = x[1], r = Math.round(a * w * 10) / 10, n = Math.round(a * 10) * w;
      push(W9, { kind: 'pick', h: 2, t: 'Steer to the answer: ' + a + ' × ' + w + '.', say: 'Steer to ' + say(Dn(a, 1)) + ' times ' + w + '.', line: 'auto', right: Dn(r, 1), cands: (function (big, small, part) { return alt(xi, [big, small], [small, part, big]); })(
        { x: Dn(n, 0), slip: 'point', why: Math.round(a * 10) + ' × ' + w + ' = ' + n + '. Put the point back: 1 place.' },
        { x: Dn(n / 100, 2), slip: 'point', why: a + ' has 1 place after the point, not 2.' },
        { x: Dn(Math.round((Math.floor(a) * w + a % 1) * 10) / 10, 1), slip: 'part', why: 'Times the ' + Math.round((a % 1) * 10) / 10 + ' too, not only the ' + Math.floor(a) + '.' }),
        why: Math.round(a * 10) + ' × ' + w + ' = ' + n + '. 1 place after the point: ' + fx(r, 1) + (r % 1 ? '' : ' = ' + r) + '.' });
      /* (b2) on the rope cut in tenths: times the whole part only is the slip */
      var lo = Math.max(0, Math.floor(r) - 1), o = xi % 2 ? 0.2 : -0.2;
      push(W9, { kind: 'spot', h: 2, t: 'Steer to ' + a + ' × ' + w + '.', say: 'Steer to ' + say(Dn(a, 1)) + ' times ' + w + '.', line: dr(lo * 1000, (lo + 2) * 1000, 100, 1000, 0), right: Dn(r, 1), cands: [
        { x: Dn(Math.floor(a) * w + (a % 1), 1), slip: 'part', why: 'Times the ' + Math.round((a % 1) * 10) / 10 + ' too.' },
        { x: Dn(Math.round((r + o) * 10) / 10, 1), slip: 'tcount', why: 'That is ' + Math.round((r + o) * 10) + ' tenths. ' + Math.round(a * 10) + ' × ' + w + ' = ' + n + '.' },
        { x: Dn(Math.round((r - o) * 10) / 10, 1), slip: 'tcount', why: 'That is ' + Math.round((r - o) * 10) + ' tenths. ' + Math.round(a * 10) + ' × ' + w + ' = ' + n + '.' }],
        why: a + ' × ' + w + ' = ' + r + '.' });
    });
    /* (b3) review 8: the rope is the model. 0.4 × 3 is 3 jumps of 0.4 on a rope cut in tenths */
    [[0.4, 3], [0.3, 4], [0.6, 2], [0.2, 5], [0.7, 2], [0.5, 3], [0.3, 6], [0.4, 4]].forEach(function (x, i) {
      var a = x[0], w = x[1], k = Math.round(a * 10), r = k * w / 10, jumps = [];
      for (var j = 1; j <= Math.min(w, 3); j++) jumps.push(String(k * j / 10));
      push(W9, { kind: 'spot', h: 1, t: 'Steer to ' + a + ' × ' + w + '.', say: 'Steer to ' + say(Dn(a)) + ' times ' + w + '.', line: { lo: [0, 1], hi: [2, 1], tick: [1, 10], marks: [N(0, 1, 'd', 0), N(1, 1, 'd', 0), N(2, 1, 'd', 0)] }, right: Dn(r), cands: [
        { x: Dn((k + w) / 10), slip: 'add', why: 'That adds ' + pl(w, 'tenth') + '. Make ' + w + ' jumps of ' + a + '.' },
        { x: Dn(k * (w + (i % 2 ? 1 : -1)) / 10), slip: 'jump', why: 'That is ' + (w + (i % 2 ? 1 : -1)) + ((w + (i % 2 ? 1 : -1)) === 1 ? ' jump' : ' jumps') + '. Make ' + w + '.' },
        { x: Dn(k * (w - (i % 2 ? 1 : -1)) / 10), slip: 'jump', why: 'That is ' + (w - (i % 2 ? 1 : -1)) + ((w - (i % 2 ? 1 : -1)) === 1 ? ' jump' : ' jumps') + '. Make ' + w + '.' }],
        why: w + ' jumps of ' + a + ': ' + jumps.join(', ') + (w > 3 ? ' … ' + r : '') + '.' });
    });
    /* (c) the head-on mistake: decimal times decimal: count the places in BOTH */
    [[1.5, 0.3], [2.4, 0.2], [1.2, 0.4], [3.5, 0.2], [0.8, 0.6], [1.6, 0.3], [2.5, 0.5], [0.7, 0.5]].forEach(function (x, i) {
      var a = x[0], b = x[1], n = Math.round(a * 10) * Math.round(b * 10), r = n / 100;
      push(W9, { kind: 'pick', h: 3, t: 'Steer to ' + a + ' × ' + b + '.', say: 'Steer to ' + say(Dn(a, 1)) + ' times ' + say(Dn(b, 1)) + '.', line: 'auto', right: Dn(r, 2), cands: alt(i, [
        { x: D(n / 10, 1), slip: 'count', why: fx(n / 10, 1) + ' has 1 place. You need 2.' },
        { x: D(n / 1000, 3), slip: 'count3', why: fx(n / 1000, 3) + ' has 3 places. You need 2.' }], [
        { x: D(n / 10, 1), slip: 'count', why: fx(n / 10, 1) + ' has 1 place. You need 2.' },
        { x: Dn(n, 0), slip: 'nopoint', why: n + ' has no point. Count 2 places: ' + r.toFixed(2) + '.' }]),
        why: Math.round(a * 10) + ' × ' + Math.round(b * 10) + ' = ' + n + '. 2 places: ' + r.toFixed(2) + (String(r) !== r.toFixed(2) ? ' = ' + r : '') + '.' });
    });
    /* (d) a decimal shared by a whole number: the point stays above */
    [[4.8, 4], [3.6, 3], [6.4, 2], [2.5, 5], [7.2, 6], [4.2, 3], [9.6, 4], [5.5, 5]].forEach(function (x, i) {
      var a = x[0], w = x[1], r = Math.round(a / w * 100) / 100;
      push(W9, { kind: 'pick', h: 2, t: 'Steer to the answer: ' + a + ' ÷ ' + w + '.', say: 'Steer to the answer: ' + say(Dn(a, 1)) + ' divided by ' + w + '.', line: 'auto', right: Dn(r, dp(r)), cands: alt(i, [
        { x: Dn(Math.round(r * 10 * 100) / 100, dp(r) > 1 ? 1 : 0), slip: 'divpoint', why: 'Too big. Point straight up: ' + a + ' ÷ ' + w + ' = ' + r + '.' },
        { x: Dn(Math.round(r / 10 * 1000) / 1000, dp(r) + 1), slip: 'point3', why: 'Too small. Point straight up: ' + a + ' ÷ ' + w + ' = ' + r + '.' }], [
        { x: Dn(Math.round(r * 10 * 100) / 100, dp(r) > 1 ? 1 : 0), slip: 'divpoint', why: 'Too big. Point straight up: ' + a + ' ÷ ' + w + ' = ' + r + '.' },
        { x: Dn(Math.round(r * 100), 0), slip: 'point2', why: 'Way too big: the point moved 2 places. Point straight up: ' + a + ' ÷ ' + w + ' = ' + r + '.' }]),
        why: a + ' ÷ ' + w + ' = ' + r + '.' });
    });
  })();

  /* W9 (e), review 9: share on the rope: 4.8 ÷ 4 is 4 equal jumps that make 4.8 */
  (function () {
    [[4.8, 4], [3.6, 3], [2.4, 2], [3.5, 5], [2.8, 4], [1.8, 3], [3.2, 2], [1.5, 5]].forEach(function (x, i) {
      var a = x[0], w = x[1], q = Math.round(a / w * 10) / 10, k = Math.round(q * 10), oo = [[2, -2], [2, 4], [-2, -4]][i % 3];   /* VALUES-2: 2 and 3 tenths sat too close, so the board always fell back to one each side */
      push(W9, { kind: 'spot', h: 2, t: 'Steer to ' + a + ' ÷ ' + w + '.', say: 'Steer to ' + say(Dn(a)) + ' divided by ' + w + '.', line: { lo: [0, 1], hi: [2, 1], tick: [1, 10], marks: [N(0, 1, 'd', 0), N(1, 1, 'd', 0), N(2, 1, 'd', 0)] }, right: Dn(q), cands: oo.concat([-oo[0]]).map(function (o) {
        var v = (k + o) / 10; return { x: Dn(v), slip: 'share', why: 'That is ' + v + '. ' + w + ' × ' + v + ' = ' + Math.round(w * v * 10) / 10 + ', not ' + a + '.' }; }),
        why: w + ' jumps of ' + q + ' make ' + a + '. So ' + q + '.' });
    });
  })();

  /* W10 Times and share by a decimal (g6-math/dec7, MATH.OPS.L07.02): count the places; to divide by a decimal, move both points.
     The lesson's mistake met head-on: 0.3 × 0.2 = 0.6. */
  var W10 = level({ id: 'W10', ch: 'c3', skill: 'MATH.OPS.L07.02', lesson: 'g6-math/dec7', name: 'Decimals times decimals', short: 'Count the places, move the points' });
  (function () {
    /* (a) the head-on mistake: tenths times tenths are hundredths */
    [[0.3, 0.2], [0.4, 0.2], [0.5, 0.3], [0.2, 0.2], [0.6, 0.4], [0.7, 0.3], [0.8, 0.5], [0.9, 0.2], [0.4, 0.4], [0.6, 0.3]].forEach(function (x, xi) {
      var a = x[0], b = x[1], n = Math.round(a * 10) * Math.round(b * 10), r = n / 100;
      /* review 9: half the ropes carry the plus slip instead of the 3-place one, so not every rope piles three boards by 0 */
      var three = { x: D(n / 1000, 3), slip: 'count3', why: fx(n / 1000, 3) + ' has 3 places. You need 2.' },
        plus = { x: Dn(Math.round((a + b) * 10) / 10, 1), slip: 'add', why: 'Times, not plus: ' + Math.round(a * 10) + ' × ' + Math.round(b * 10) + ' = ' + n + '.' };
      push(W10, { kind: 'pick', h: 1, t: 'Steer to the answer: ' + a + ' × ' + b + '.', say: 'Steer to ' + say(Dn(a, 1)) + ' times ' + say(Dn(b, 1)) + '.', line: 'auto', right: Dn(r, 2), cands: [
        { x: D(n / 10, 1), slip: 'count', why: fx(n / 10, 1) + ' has 1 place. You need 2.' }].concat(xi % 2 ? [plus, three] : [three, plus]),
        why: Math.round(a * 10) + ' × ' + Math.round(b * 10) + ' = ' + n + '. 2 places: ' + r.toFixed(2) + (String(r) !== r.toFixed(2) ? ' = ' + r : '') + '.' });
    });
    /* (a2) review 8: the rope is the model. 0.3 × 0.2 is 3 tenths of 0.2: the rope 0 to 0.2 is cut in 10 parts; he takes 3 */
    [[0.3, 0.2], [0.4, 0.5], [0.6, 0.3], [0.7, 0.2], [0.2, 0.4], [0.8, 0.5], [0.5, 0.6], [0.3, 0.9]].forEach(function (x, i) {
      var a = x[0], b = x[1], k = Math.round(a * 10), B10 = Math.round(b * 100), r = k * B10 / 1000, o = i % 2 ? 1 : -1;
      var line = { lo: [0, 1], hi: [B10, 100], tick: [B10, 1000], marks: [N(0, 1, 'd', 0), Dn(b)] };
      push(W10, { kind: 'spot', h: 2, t: 'Steer to ' + a + ' × ' + b + '.', say: 'Steer to ' + say(Dn(a)) + ' times ' + say(Dn(b)) + '.', line: line, right: Dn(r), cands: [
        { x: Dn((10 - k) * B10 / 1000), slip: 'end', why: 'Count the ' + k + ' parts from 0.' },
        { x: Dn((k + o) * B10 / 1000), slip: 'part', why: 'That is ' + (k + o) + ((k + o) === 1 ? ' part' : ' parts') + '. Take ' + k + '.' },
        { x: Dn((k - o) * B10 / 1000), slip: 'part', why: 'That is ' + (k - o) + ((k - o) === 1 ? ' part' : ' parts') + '. Take ' + k + '.' }],
        why: b + ' cut in 10 parts. ' + k + ' parts is ' + r + '.' });
    });
    /* (b) dividing by a decimal: move both points the same way */
    [[1.2, 0.3], [2.4, 0.6], [1.5, 0.5], [3.6, 0.4], [2.8, 0.7], [4.5, 0.9], [1.6, 0.2], [3.2, 0.8], [2.1, 0.3], [4.2, 0.6]].forEach(function (x, xi) {
      var a = x[0], b = x[1], r = Math.round(a / b);
      push(W10, { kind: 'pick', h: 2, t: 'Steer to ' + a + ' ÷ ' + b + '.', say: 'Steer to ' + say(Dn(a, 1)) + ' divided by ' + say(Dn(b, 1)) + '.', line: 'auto', right: Dn(r, 0), cands: [
        { x: Dn(r / 10, 1), slip: 'point', why: 'Move both points: ' + Math.round(a * 10) + ' ÷ ' + Math.round(b * 10) + ' = ' + r + '.' },
        xi % 2 ? { x: Dn(Math.round(a * b * 100) / 100), slip: 'times', why: 'That is times. ' + a + ' ÷ ' + b + ' is ' + Math.round(a * 10) + ' ÷ ' + Math.round(b * 10) + '.' }
          : { x: Dn(r * 10, 0), slip: 'point', why: 'Move both points the same: ' + Math.round(a * 10) + ' ÷ ' + Math.round(b * 10) + '.' }],
        why: a + ' ÷ ' + b + ' is ' + Math.round(a * 10) + ' ÷ ' + Math.round(b * 10) + ' = ' + r + '.' });
    });
    /* (c) a whole divided by a decimal: how many 0.5s fit (sharing by less than 1 makes it bigger) */
    [[6, 0.5], [3, 0.5], [4, 0.2], [2, 0.5], [5, 0.5], [3, 0.2], [8, 0.5], [2, 0.4], [9, 0.3], [4, 0.5]].forEach(function (x) {
      var w = x[0], b = x[1], r = Math.round(w / b);
      push(W10, { kind: 'pick', h: 3, t: 'Steer to ' + w + ' ÷ ' + b + '.', say: 'Steer to ' + w + ' divided by ' + say(Dn(b, 1)) + '.', line: 'auto', right: Dn(r, 0), cands: [
        { x: Dn(Math.round(w * b * 10) / 10, 1), slip: 'times', why: 'That is times. ' + w + ' ÷ ' + b + ' is ' + (w * 10) + ' ÷ ' + Math.round(b * 10) + '.' },
        { x: Dn(r / 10, 1), slip: 'point', why: 'Move both points: ' + (w * 10) + ' ÷ ' + Math.round(b * 10) + ' = ' + r + '.' }],
        why: w + ' ÷ ' + b + ' is ' + (w * 10) + ' ÷ ' + Math.round(b * 10) + ' = ' + r + '.' });
    });
    /* (c2) review 9: the rope is the model. 3 ÷ 0.5: how many halves are in 3? Count the half jumps to 3: 6 */
    [[3.5, 0.5], [1, 0.5], [2.5, 0.5], [4.5, 0.5]].forEach(function (x, i) {
      var w = x[0], b = x[1], r = Math.round(w / b);
      push(W10, { kind: 'spot', h: 3, t: 'Steer to ' + w + ' ÷ ' + b + '.', say: 'Steer to ' + say(Dn(w)) + ' divided by ' + say(Dn(b)) + '.', line: dr(0, 10000, 500, 2000, 0), right: Dn(r), cands: [
        { x: Dn(w * b), slip: 'times', why: 'That is times. How many halves are in ' + w + '?' },
        { x: Dn(r - 1), slip: 'halves', why: w + ' has ' + r + ' halves, not ' + (r - 1) + '.' }].concat(
        [r + 1, r > 2 ? r - 2 : r + 2, r + 2].map(function (m) { return { x: Dn(m), slip: 'halves', why: w + ' has ' + r + ' halves, not ' + m + '.' }; })),
        why: w + ' has ' + r + ' halves. ' + w + ' ÷ ' + b + ' = ' + r + '.' });
    });
    /* (d) on the tenths rope: tenths times a whole */
    [[0.4, 3], [0.6, 2], [0.3, 3], [0.7, 2], [0.2, 4], [0.9, 2], [0.5, 3], [0.8, 2]].forEach(function (x, xi) {
      var a = x[0], w = x[1], r = Math.round(a * w * 10) / 10;
      push(W10, { kind: 'spot', h: 2, t: 'Steer to ' + a + ' × ' + w + '.', say: 'Steer to ' + say(Dn(a, 1)) + ' times ' + w + '.', line: dr(0, 2000, 100, 1000, 0), right: Dn(r, 1), cands: [
        { x: Dn(Math.round((a + w / 10) * 10) / 10, 1), slip: 'add', why: 'That adds ' + pl(w, 'tenth') + '. ' + Math.round(a * 10) + ' × ' + w + ' = ' + Math.round(a * 10 * w) + ' tenths.' }].concat(
        (xi % 2 ? [0.2, -0.2, 0.3, -0.3] : [-0.2, 0.2, -0.3, 0.3]).map(function (o) { return { x: Dn(Math.round((r + o) * 10) / 10, 1), slip: 'tcount', why: Math.round(a * 10) + ' tenths × ' + w + ' = ' + Math.round(a * 10 * w) + ' tenths.' }; })),
        why: a + ' × ' + w + ' = ' + Math.round(a * 10 * w) + ' tenths = ' + r + '.' });
    });
  })();

  /* ================= CHAPTER 4: The River Mouth (g6-math/fdp7, g7-math/dec8) ================= */
  function pct(v) { return Math.round(v * 100000) / 1000; }
  function P(v) { return N(Math.round(v * 100000), 100000, 'p'); }   /* a percent from its value: P(0.4) is 40% */
  var PROPE = { lo: [0, 1], hi: [1, 1], tick: [1, 20], marks: [0, 2, 4].map(function (k) { return N(k, 4, 'p'); }) };   /* 0% to 100%, a cork every 5% */
  var DROPE = { lo: [0, 1], hi: [1, 1], tick: [1, 20], marks: [0, 2, 4].map(function (k) { return N(k, 4, 'd', k === 2 ? 1 : 0); }) };   /* 0 to 1, a cork every 0.05 */
  /* W11 Fractions, decimals and percents (g6-math/fdp7, MATH.ALG.L07.07): one amount, three ways to write it, all out of 100.
     The lesson's mistakes met head-on: 0.4 is 4% (moved 1 place) or 0.4% (did not move); 3/5 read as 35%; 28% as 2.8. */
  var W11 = level({ id: 'W11', ch: 'c4', skill: 'MATH.ALG.L07.07', lesson: 'g6-math/fdp7', name: 'Percents', short: 'Out of 100' });
  (function () {
    /* (a) a fraction on the percent rope */
    [[1, 2], [3, 5], [1, 4], [2, 5], [3, 4], [4, 5], [1, 5], [7, 10], [3, 10], [9, 10], [3, 20], [9, 20]].forEach(function (f, i) {
      var a = f[0], b = f[1], v = a / b, glue = Number(a + '' + b) / 100, o = i % 2 ? 0.1 : -0.1, k = 100 / b;
      push(W11, { kind: 'spot', h: 1, t: 'Steer to ' + a + '/' + b + '.', say: 'Steer to ' + say(N(a, b)) + ' on the percent rope.', line: PROPE, right: P(v), cands: [
        { x: P(v + [0.1, 0.1, -0.1][i % 3]), slip: 'count', why: 'That is ' + pct(v + [0.1, 0.1, -0.1][i % 3]) + '%. ' + a + '/' + b + ' = ' + (a * k) + '/100.' },
        { x: P(v + [-0.1, 0.2, -0.2][i % 3]), slip: 'count', why: 'That is ' + pct(v + [-0.1, 0.2, -0.2][i % 3]) + '%. ' + a + '/' + b + ' = ' + (a * k) + '/100.' },
        { x: P(v - [0.1, 0.1, -0.1][i % 3]), slip: 'count', why: 'That is ' + pct(v - [0.1, 0.1, -0.1][i % 3]) + '%. ' + a + '/' + b + ' = ' + (a * k) + '/100.' }],
        why: a + '/' + b + ' = ' + (a * k) + '/100 = ' + pct(v) + '%.' });
    });
    /* (a2) review 8: a decimal on the percent rope */
    [0.35, 0.6, 0.45, 0.8, 0.15, 0.7, 0.25, 0.55].forEach(function (x, i) {
      var oo = [[0.1, -0.1], [0.1, 0.2], [-0.1, -0.2]][i % 3];
      push(W11, { kind: 'spot', h: 1, t: 'Steer to ' + x + '.', say: 'Steer to ' + say(Dn(x)) + ' on the percent rope.', line: PROPE, right: P(x), cands: [
        { x: P(x + oo[0]), slip: 'count', why: 'That is ' + pct(x + oo[0]) + '%. ' + x + ' = ' + pct(x) + '%.' },
        { x: P(x + oo[1]), slip: 'count', why: 'That is ' + pct(x + oo[1]) + '%. ' + x + ' = ' + pct(x) + '%.' },
        { x: P(x - oo[0]), slip: 'count', why: 'That is ' + pct(x - oo[0]) + '%. ' + x + ' = ' + pct(x) + '%.' }],
        why: x + ' = ' + Math.round(x * 100) + ' hundredths = ' + pct(x) + '%.' });
    });
    /* (b) a decimal as a percent: move the point 2 places right */
    [0.4, 0.35, 0.07, 0.6, 0.25, 0.9, 0.05, 0.72, 0.3, 0.08].forEach(function (x, i) {
      push(W11, { kind: 'pick', h: 2, t: 'Steer to ' + x + ' as a percent.', say: 'Steer to ' + say(Dn(x)) + ' as a percent.', line: 'auto', right: P(x), cands: alt(i, [
        { x: P(x / 10), slip: 'one', why: 'Move the point 2 places, not 1.' },
        { x: P(x / 100), slip: 'none', why: 'Move the point 2 places right: ' + pct(x) + '%.' }], [
        { x: P(x / 10), slip: 'one', why: 'Move the point 2 places, not 1.' },
        { x: P(x * 10), slip: 'threer', why: 'Move the point 2 places right, not 3.' }]),
        why: x + ' = ' + Math.round(x * 100) + ' hundredths = ' + pct(x) + '%.' });
    });
    /* (c) a percent as a decimal: 2 places left */
    [28, 45, 7, 60, 15, 3, 82, 50].forEach(function (p, i) {
      var x = p / 100;
      push(W11, { kind: 'pick', h: 2, t: 'Steer to ' + p + '% as a decimal.', say: 'Steer to ' + p + ' percent as a decimal.', line: 'auto', right: Dn(x), cands: alt(i, [
        { x: Dn(p / 10), slip: 'oneleft', why: 'Percent means out of 100. Move 2 places left.' },
        { x: Dn(p / 1000), slip: 'three', why: 'Move the point 2 places left, not 3.' }], [
        { x: Dn(p / 10), slip: 'oneleft', why: 'Percent means out of 100. Move 2 places left.' },
        { x: Dn(p), slip: 'stay', why: p + ' is ' + p + ' wholes. Percent means out of 100: move 2 places left.' }]),
        why: p + '% = ' + p + '/100 = ' + x + '.' });
    });
    /* (d) a percent as a fraction, in its smallest numbers */
    [[40, 2, 5], [25, 1, 4], [75, 3, 4], [20, 1, 5], [60, 3, 5], [50, 1, 2], [80, 4, 5], [30, 3, 10]].forEach(function (q) {
      var p = q[0], a = q[1], b = q[2];
      push(W11, { kind: 'pick', h: 3, t: 'Steer to ' + p + '% as a fraction.', say: 'Steer to ' + p + ' percent as a fraction.', line: 'auto', right: N(a, b), cands: [
        { x: N(p, 10), slip: 'ten', why: 'Percent means out of 100, not out of 10.' },
        { x: p % 10 ? N(p, 1000) : N(p / 10, 100), slip: 'one', why: p + '% is ' + p + ' out of 100: ' + p + '/100.' }],
        why: p + '% = ' + p + '/100 = ' + a + '/' + b + '.' });
    });
    /* (e) which is the most? make each a percent */
    [[[3, 10, 'd'], [1, 4, 'f'], [28, 100, 'p']], [[2, 5, 'f'], [35, 100, 'p'], [38, 100, 'd']], [[65, 100, 'p'], [3, 5, 'f'], [62, 100, 'd']],
     [[4, 5, 'f'], [75, 100, 'p'], [78, 100, 'd']], [[45, 100, 'd'], [2, 5, 'f'], [42, 100, 'p']], [[3, 4, 'f'], [7, 10, 'd'], [72, 100, 'p']]].forEach(function (t) {
      var g = t.map(function (z) { return z[2] === 'p' ? P(z[0] / z[1]) : z[2] === 'd' ? Dn(z[0] / z[1]) : N(z[0], z[1]); });
      var r = g[0];
      push(W11, { kind: 'pick', h: 3, t: 'Steer to the biggest.', say: 'Steer to the biggest one.', line: 'auto', right: r, cands: g.slice(1).map(function (c) {
        return { x: c, slip: 'most', why: (c.form === 'p' ? text(c) : text(c) + ' = ' + pct(c.n / c.d) + '%') + '. ' + (r.form === 'p' ? text(r) : text(r) + ' = ' + pct(r.n / r.d) + '%') + ' is more.' }; }),
        why: (r.form === 'p' ? text(r) : text(r) + ' = ' + pct(r.n / r.d) + '%') + '. It is the most.' });
    });
  })();

  /* W12 Decimals that end or repeat (g7-math/dec8, MATH.NUM.L08.04): top ÷ bottom; some decimals never stop.
     The lesson's mistakes met head-on: 1/3 written as 0.3 (or 0.13, a 1 and a 3); 3/5 read as 0.35. */
  var W12 = level({ id: 'W12', ch: 'c4', skill: 'MATH.NUM.L08.04', lesson: 'g7-math/dec8', name: 'Decimals that repeat', short: 'Top divided by bottom' });
  (function () {
    /* review 9: each near miss says what it is: "0.3 is 3/10." */
    function isF(c) { var k = Math.round(c * 100); return (k / 100) + ' is ' + (k % 10 ? k + '/100' : (k / 10) + '/10') + '.'; }
    /* (a) top ÷ bottom on the 0-1 rope */
    [[1, 5], [2, 5], [3, 5], [4, 5], [1, 4], [3, 4], [1, 2], [3, 20], [7, 20], [9, 20]].forEach(function (f, i) {
      var a = f[0], b = f[1], v = a / b, glue = Number(a + '' + b) / 100, o = i % 2 ? 0.1 : -0.1;
      push(W12, { kind: 'spot', h: 1, t: 'Steer to ' + a + '/' + b + '.', say: 'Steer to ' + say(N(a, b)) + '.', line: DROPE, right: Dn(v), cands: [
        { x: Dn(glue), slip: 'glue', why: a + '/' + b + ' is not ' + glue + '. Divide: ' + a + ' ÷ ' + b + '.' },
        { x: Dn(a / 10), slip: 'top', why: a + '/' + b + ' is not ' + pl(a, 'tenth') + '. Divide: ' + a + ' ÷ ' + b + '.' },
        { x: Dn(v + o), slip: 'count', why: isF(v + o) + ' ' + a + ' ÷ ' + b + ' = ' + v + '.' },
        { x: Dn(v - o), slip: 'count', why: isF(v - o) + ' ' + a + ' ÷ ' + b + ' = ' + v + '.' },
        { x: Dn(v + 2 * o), slip: 'count', why: isF(v + 2 * o) + ' ' + a + ' ÷ ' + b + ' = ' + v + '.' },
        { x: Dn(v - 2 * o), slip: 'count', why: isF(v - 2 * o) + ' ' + a + ' ÷ ' + b + ' = ' + v + '.' }],
        why: a + ' ÷ ' + b + ' = ' + v + '.' });
    });
    /* (b) eighths: the digits go on to the thousandths, then stop */
    [[1, 8], [3, 8], [5, 8], [7, 8]].forEach(function (f) {
      var a = f[0], b = f[1], v = a / b;
      push(W12, { kind: 'pick', h: 2, t: 'Steer to ' + a + '/' + b + ' as a decimal.', say: 'Steer to ' + say(N(a, b)) + ' as a decimal.', line: 'auto', right: Dn(v), cands: [
        { x: Dn(Number(a + '' + b) / 100), slip: 'glue', why: 'Divide: ' + a + ' ÷ ' + b + ' = ' + v + '.' },
        { x: Dn(a / 10), slip: 'top', why: a + '/' + b + ' is not ' + a + (a === 1 ? ' tenth' : ' tenths') + '. Divide: ' + a + ' ÷ ' + b + '.' }],
        why: a + ' ÷ ' + b + ' = ' + v + '. It stops.' });
    });
    /* (c) the digits never stop: 1 ÷ 3 = 0.333… */
    [[1, 3], [2, 3], [1, 9], [2, 9], [4, 9], [1, 6], [5, 6], [7, 9]].forEach(function (f) {
      var a = f[0], b = f[1], R = N(a, b, 'r'), cut = Math.floor(a / b * 10) / 10, q = rep(a, b), long = '0.' + q[0] + q[1] + q[1] + q[1] + '…';
      push(W12, { kind: 'pick', h: 2, t: 'Steer to ' + a + '/' + b + ' as a decimal.', say: 'Steer to ' + say(N(a, b)) + ' as a decimal.', line: 'auto', right: R, cands: [
        { x: Dn(cut), slip: 'stop', why: cut + ' is a little less. The digits never stop.' },
        (function () { var g = Number(a + '' + b) / 100, sh = g < a / b && a / b - g < 0.01;   /* 1/6: 0.16 is the digits cut short */
          return sh ? { x: Dn(g), slip: 'stop', why: g + ' is a little less. The digits never stop.' } : { x: Dn(g), slip: 'glue', why: a + ' ÷ ' + b + ' = ' + long + ' = ' + text(R) + '.' }; })(),
        { x: Dn(a / 10), slip: 'top', why: a + '/' + b + ' is not ' + a + (a === 1 ? ' tenth' : ' tenths') + '. Divide.' }],
        why: a + ' ÷ ' + b + ' = ' + long + ' = ' + text(R) + '. It never stops.' });
    });
    /* (c2) review 8: on the rope, 1/3 sits just past 0.3; the rope from lo to lo + 0.3 is cut in thirtieths */
    /* G-WATER pass 4: the rope window moves, so the two tenths on it are both below (1/3), both above (2/3) or one each side (5/6, 1/6): the right place is not always the middle */
    [[1, 3, 1], [2, 3, 6], [5, 6, 7], [1, 6, 0]].forEach(function (x) {
      var a = x[0], b = x[1], lo = x[2], line = { lo: [lo, 10], hi: [lo + 3, 10], tick: [1, 30], marks: [Dn(lo / 10), Dn((lo + 1.5) / 10), Dn((lo + 3) / 10)] };
      if (lo + 3 > 10) return;
      push(W12, { kind: 'spot', h: 2, t: 'Steer to ' + a + '/' + b + '.', say: 'Steer to ' + say(N(a, b)) + '.', line: line, right: N(a, b, 'r'), cands: [(lo + 1) / 10, (lo + 2) / 10].map(function (c) {
        return { x: Dn(c), slip: c < a / b ? 'stop' : 'over', why: c + ' is ' + (c < a / b ? 'less' : 'more') + '. ' + a + ' ÷ ' + b + ' = ' + text(N(a, b, 'r')) + '. It never stops.' }; }),
        why: a + ' ÷ ' + b + ' = ' + text(N(a, b, 'r')) + '. Just past ' + (Math.floor(a / b * 100) / 100) + '.' });
    });
    /* (d) which is the most? a repeating decimal against ones that stop */
    [[[2, 3, 'f'], [6, 10, 'd'], [65, 100, 'd']], [[35, 100, 'd'], [1, 3, 'f'], [3, 10, 'd']], [[5, 6, 'f'], [8, 10, 'd'], [82, 100, 'd']],
     [[7, 10, 'd'], [2, 3, 'f'], [6, 10, 'd']], [[4, 9, 'f'], [4, 10, 'd'], [43, 100, 'd']], [[2, 10, 'd'], [1, 6, 'f'], [15, 100, 'd']]].forEach(function (t) {
      var g = t.map(function (z) { return z[2] === 'd' ? Dn(z[0] / z[1]) : N(z[0], z[1]); });
      function dec(x) { return x.form === 'f' ? text(N(x.n, x.d, 'r')) : text(x); }
      function eqs(x) { return x.form === 'f' ? text(x) + ' = ' + dec(x) : text(x); }
      var r = g[0];
      push(W12, { kind: 'pick', h: 3, t: 'Steer to the greatest.', say: 'Steer to the greatest one.', line: 'auto', right: r, cands: g.slice(1).map(function (c) {
        return { x: c, slip: 'most', why: (c.form === 'f' ? eqs(c) + '. That is' : text(c) + ' is') + ' less than ' + dec(r) + '.' };
      }), why: (r.form === 'f' ? eqs(r) + '. It is' : text(r) + ' is') + ' the greatest.' });
    });
  })();

  /* ================= CHAPTER 5: The Open Sea (below zero: g6-math int7a, int7b; g7-math rat8a, rat8b) ================= */
  /* the sea ropes run below zero: 0 in the middle, negatives to the left */
  function zr(H, t, lab) { var m = []; lab = H; for (var v = -H; v <= H + 1e-9; v += lab) m.push(Z1(v));   /* boards at -H, 0 and H only (review 9: crowded on the phone) */ return { lo: [-H * 1000, 1000], hi: [H * 1000, 1000], tick: [Math.round(t * 1000), 1000], marks: m }; }
  function Z1(v) { v = Math.round(v * 1000) / 1000; return v === Math.round(v) ? N(v, 1, 'm') : Dn(v); }   /* a whole number, or a decimal */
  function sg(v) { return v < 0 ? '(\u2212' + Math.abs(v) + ')' : String(v); }   /* a number after a sign: 4 − (−2) */
  function nm(v) { return v < 0 ? '\u2212' + Math.abs(v) : String(v); }
  function sz(a, b) { return Math.max(Math.abs(a), Math.abs(b)); }
  /* the wrong channels the lessons name for a + b: added the sizes (signs differ), the wrong sign, and same signs that dropped the minus */
  function plusSlips(a, b, s) {
    var c = [];
    if (a * b < 0) {
      var big = Math.abs(a) > Math.abs(b) ? a : b, sizes = Math.round((a < 0 ? -1 : 1) * (Math.abs(a) + Math.abs(b)) * 1000) / 1000;
      c.push({ x: Z1(sizes), slip: 'sizes', why: 'Different signs: take the smaller size away.' });
      if (s) c.push({ x: Z1(-s), slip: 'sign', why: 'The ' + Math.abs(big) + ' is bigger, and it is ' + (big > 0 ? 'plus.' : 'below zero.') });
    } else {
      c.push({ x: Z1(-s), slip: 'sign', why: 'Both are ' + (s < 0 ? 'below zero' : 'plus') + ', so the answer is too.' });
      c.push({ x: Z1(Math.round((Math.abs(a) - Math.abs(b)) * (s < 0 ? -1 : 1) * 1000) / 1000), slip: 'sizes', why: 'Same signs: add the sizes.' });
    }
    return c;
  }
  function rule(a, b, s) { return a * b < 0 ? 'Different signs: ' + sz(a, b) + ' − ' + Math.min(Math.abs(a), Math.abs(b)) + ' = ' + Math.abs(s) + '. ' + nm(a) + ' + ' + sg(b) + ' = ' + nm(s) + '.' : nm(a) + ' + ' + sg(b) + ' = ' + nm(s) + '.'; }

  /* W13 Add and take away below zero (g6-math/int7a, MATH.NUM.L07.01). Head-on: added the sizes; kept the wrong sign; subtract a negative. */
  var W13 = level({ id: 'W13', ch: 'c5', skill: 'MATH.NUM.L07.01', lesson: 'g6-math/int7a', name: 'Below zero', short: 'Add and take away below zero' });
  (function () {
    [[-3, 5], [-6, 2], [4, -7], [-2, -5], [3, -8], [-7, 4], [5, -2], [-4, -3], [-8, 6], [2, -6], [-1, -6], [6, -9]].forEach(function (x, i) {
      var a = x[0], b = x[1], s = a + b, o = i % 2 ? 2 : -2;
      push(W13, { kind: 'spot', h: a * b < 0 ? 2 : 1, t: 'Steer to ' + nm(a) + ' + ' + sg(b) + '.', say: 'Steer to ' + say(Z1(a)) + ' plus ' + say(Z1(b)) + '.', line: zr(10, 1, 5), right: Z1(s),
        cands: plusSlips(a, b, s).concat([{ x: Z1(s + o), slip: 'count', why: 'Start at ' + nm(a) + '. Go ' + Math.abs(b) + (b < 0 ? ' left.' : ' right.') }, { x: Z1(s - o), slip: 'count', why: 'Start at ' + nm(a) + '. Go ' + Math.abs(b) + (b < 0 ? ' left.' : ' right.') }]),
        why: rule(a, b, s) });
    });
    /* take away: add the opposite */
    [[-2, -5], [3, -4], [-6, -2], [4, 7], [-1, -6], [5, -3], [-7, 2], [2, -5], [-3, 4], [1, -7]].forEach(function (x, i) {
      var a = x[0], b = x[1], r = a - b, o = i % 2 ? 2 : -2;
      push(W13, { kind: 'spot', h: b < 0 ? 3 : 2, t: 'Steer to ' + nm(a) + ' − ' + sg(b) + '.', say: 'Steer to ' + say(Z1(a)) + ' take away ' + say(Z1(b)) + '.', line: zr(10, 1, 5), right: Z1(r), cands: [
        { x: Z1(a + b), slip: 'opp', why: 'Take away ' + sg(b) + ' means add ' + nm(-b) + '.' },
        { x: Z1(-r), slip: 'sign', why: nm(a) + ' + ' + sg(-b) + ' = ' + nm(r) + '.' },
        { x: Z1(r + o), slip: 'count', why: 'Add the opposite: ' + nm(a) + ' + ' + sg(-b) + '.' }],
        why: nm(a) + ' − ' + sg(b) + ' = ' + nm(a) + ' + ' + sg(-b) + ' = ' + nm(r) + '.' });
    });
    /* which is the most? below zero, a bigger size is less */
    [[-1, -8, -3], [-2, -9, -5], [0, -6, -4], [-4, -7, -10], [-3, -12, -6], [1, -9, -2]].forEach(function (x) {
      var r = x[0];
      push(W13, { kind: 'pick', h: 2, t: 'Steer to the biggest.', say: 'Steer to the biggest number.', line: zr(20, 2, 10), right: Z1(r), cands: x.slice(1).map(function (v) {
        return { x: Z1(v), slip: 'most', why: 'Below zero, a bigger size is less. ' + nm(v) + ' < ' + nm(r) + '.' }; }),
        why: nm(r) + ' is the farthest to the right.' });
    });
  })();

  /* W14 Times and divide below zero (g6-math/int7b, MATH.NUM.L08.02). Head-on: the sign (different signs: negative; same signs: positive); added. */
  var W14 = level({ id: 'W14', ch: 'c5', skill: 'MATH.NUM.L08.02', lesson: 'g6-math/int7b', name: 'Times below zero', short: 'The sign first' });
  (function () {
    function sign(a, b) { return a * b < 0 ? 'Different signs: negative.' : 'Same signs: positive.'; }
    /* drops on the rope: 3 × (−4) is three drops of 4 */
    [[3, -4], [2, -6], [4, -3], [5, -2], [2, -5], [3, -3], [7, -2], [4, -2]].forEach(function (x, i) {
      var a = x[0], b = x[1], p = a * b, o = (i % 2 ? 1 : -1) * (Math.abs(b) >= 3 ? b : 2 * b);
      push(W14, { kind: 'spot', h: 1, t: 'Steer to ' + a + ' × ' + sg(b) + '.', say: 'Steer to ' + a + ' times ' + say(Z1(b)) + '.', line: zr(20, 1, 10), right: Z1(p), cands: [
        { x: Z1(-p), slip: 'sign', why: a + ' drops of ' + Math.abs(b) + ' go below zero.' },
        { x: Z1(p + o), slip: 'count', why: 'That is ' + nm(p + o) + '. ' + a + ' drops of ' + Math.abs(b) + ' is ' + nm(p) + '.' },
        { x: Z1(p - o), slip: 'count', why: 'That is ' + nm(p - o) + '. ' + a + ' drops of ' + Math.abs(b) + ' is ' + nm(p) + '.' }],
        why: a + ' drops of ' + Math.abs(b) + ': ' + nm(p) + '.' });
    });
    [[-4, 3], [-5, -2], [6, -2], [-3, -3], [-7, 2], [4, -5], [-2, -8], [-6, -1], [-9, -2], [3, -7]].forEach(function (x) {
      var a = x[0], b = x[1], p = a * b;
      push(W14, { kind: 'pick', h: a < 0 && b < 0 ? 3 : 2, t: 'Steer to ' + nm(a) + ' × ' + sg(b) + '.', say: 'Steer to ' + say(Z1(a)) + ' times ' + say(Z1(b)) + '.', line: zr(20, 2, 10), right: Z1(p), cands: [
        { x: Z1(-p), slip: 'sign', why: sign(a, b) + ' ' + Math.abs(a) + ' × ' + Math.abs(b) + ' = ' + Math.abs(p) + '.' },
        { x: Z1(a + b), slip: 'add', why: 'Times, not plus. ' + sign(a, b) }],
        why: sign(a, b) + ' ' + nm(a) + ' × ' + sg(b) + ' = ' + nm(p) + '.' });
    });
    /* review 9: divide on the rope below zero: −12 ÷ 3 is 3 equal jumps from 0 to −12 */
    [[-12, 3], [-15, 3], [-8, 2], [-18, 6], [-16, 4], [-10, 5]].forEach(function (x, i) {
      var a = x[0], b = x[1], q = a / b, o = i % 2 ? 3 : -3;
      push(W14, { kind: 'spot', h: 2, t: 'Steer to ' + nm(a) + ' ÷ ' + b + '.', say: 'Steer to ' + say(Z1(a)) + ' divided by ' + b + '.', line: zr(20, 1, 10), right: Z1(q), cands: [
        { x: Z1(-q), slip: 'sign', why: 'Different signs: negative. ' + Math.abs(a) + ' ÷ ' + b + ' = ' + Math.abs(q) + '.' },
        { x: Z1(q + o), slip: 'count', why: 'That is ' + nm(q + o) + '. ' + b + ' × ' + sg(q) + ' = ' + nm(a) + '.' },
        { x: Z1(q - o), slip: 'count', why: 'That is ' + nm(q - o) + '. ' + b + ' × ' + sg(q) + ' = ' + nm(a) + '.' },
        { x: Z1(q - 6), slip: 'count', why: 'That is ' + nm(q - 6) + '. ' + b + ' × ' + sg(q) + ' = ' + nm(a) + '.' }],
        why: b + ' jumps of ' + nm(q) + ' make ' + nm(a) + '. So ' + nm(q) + '.' });
    });
    [[-12, 3], [-20, -4], [18, -6], [-15, -5], [16, -8], [-16, 2], [10, -5], [-14, -7]].forEach(function (x, i) {
      var a = x[0], b = x[1], q = a / b;
      push(W14, { kind: 'pick', h: 2, t: 'Steer to the answer: ' + nm(a) + ' ÷ ' + sg(b) + '.', say: 'Steer to the answer: ' + say(Z1(a)) + ' divided by ' + say(Z1(b)) + '.', line: zr(20, 2, 10), right: Z1(q), cands: [
        { x: Z1(-q), slip: 'sign', why: sign(a, b) + ' ' + Math.abs(a) + ' ÷ ' + Math.abs(b) + ' = ' + Math.abs(q) + '.' },
        { x: Z1(q + (i % 2 ? 1 : -1) * (q < 0 ? -1 : 1)), slip: 'count', why: 'What times ' + sg(b) + ' is ' + nm(a) + '? ' + nm(q) + '.' }],
        why: nm(q) + ' × ' + sg(b) + ' = ' + nm(a) + '. So ' + nm(a) + ' ÷ ' + sg(b) + ' = ' + nm(q) + '.' });
    });
  })();

  /* W15 Decimals and fractions below zero, plus and take away (g7-math/rat8a, MATH.NUM.L08.01). Head-on: −2.5 + 4 = −6.5 (added the sizes), −1.5 (kept the minus). */
  var W15 = level({ id: 'W15', ch: 'c5', skill: 'MATH.NUM.L08.01', lesson: 'g7-math/rat8a', name: 'Decimals below zero', short: 'Different signs: take away' });
  (function () {
    [[-2.5, 4], [1.5, -4], [-3.5, 1], [-1.5, -2], [2, -4.5], [-0.5, 3], [3.5, -1.5], [-4, 2.5], [-1, -2.5], [4.5, -2]].forEach(function (x, i) {
      var a = x[0], b = x[1], s = Math.round((a + b) * 10) / 10, o = i % 2 ? 1 : -1;
      push(W15, { kind: 'spot', h: a * b < 0 ? 2 : 1, t: 'Steer to ' + nm(a) + ' + ' + sg(b) + '.', say: 'Steer to ' + say(Z1(a)) + ' plus ' + say(Z1(b)) + '.', line: zr(10, 0.5, 10), right: Z1(s),   /* review 10: room for the sizes slip (−2.5 + 4 is not −6.5) */
        cands: plusSlips(a, b, s).concat([{ x: Z1(s + o), slip: 'count', why: 'Start at ' + nm(a) + '. Go ' + Math.abs(b) + (b < 0 ? ' left.' : ' right.') }]),
        why: rule(a, b, s) });
    });
    [[-1.5, -4], [2.5, -1.5], [-3, -0.5], [0.5, 2.5], [-2.5, 1.5], [1.5, -2], [-0.5, -3.5], [3, 4.5]].forEach(function (x) {
      var a = x[0], b = x[1], r = Math.round((a - b) * 10) / 10;
      push(W15, { kind: 'pick', h: 3, t: 'Steer to ' + nm(a) + ' − ' + sg(b) + '.', say: 'Steer to ' + say(Z1(a)) + ' take away ' + say(Z1(b)) + '.', line: zr(10, 1, 5), right: Z1(r), cands: [
        { x: Z1(Math.round((a + b) * 10) / 10), slip: 'opp', why: 'Take away ' + sg(b) + ' means add ' + nm(-b) + '.' },
        { x: Z1(-r), slip: 'sign', why: nm(a) + ' + ' + sg(-b) + ' = ' + nm(r) + '.' }],
        why: nm(a) + ' − ' + sg(b) + ' = ' + nm(a) + ' + ' + sg(-b) + ' = ' + nm(r) + '.' });
    });
    /* fourths below zero, on a rope cut in fourths */
    [[-3, 1], [1, -3], [-2, -3], [3, -5], [-5, 2], [2, -7], [-1, -2], [6, -1]].forEach(function (x, i) {
      var a = x[0], b = x[1], s = a + b, Q = { lo: [-2, 1], hi: [2, 1], tick: [1, 4], marks: [-2, -1, 0, 1, 2].map(function (w) { return N(w, 1, 'm'); }) };
      var sl = plusSlips(a, b, s).map(function (c) { return { x: N(Math.round(val(fr(c.x))), 4), slip: c.slip, why: c.why }; });
      push(W15, { kind: 'spot', h: 2, t: 'Steer to ' + nm(a) + '/4 + ' + (b < 0 ? '(\u2212' + -b + '/4)' : b + '/4') + '.', say: 'Steer to ' + say(N(a, 4)) + ' plus ' + say(N(b, 4)) + '.', line: Q, right: N(s, 4),
        cands: sl.concat([{ x: N(s + (i % 2 ? 1 : -1), 4), slip: 'count', why: 'Count fourths: ' + nm(a) + ' + ' + sg(b) + ' = ' + nm(s) + '.' }]),
        why: 'In fourths: ' + nm(a) + ' + ' + sg(b) + ' = ' + nm(s) + '. So ' + text(N(s, 4)) + q4(s) + '.' });
    });
  })();

  /* review 9: show the answer simplified: −2/4 = −1/2, −4/4 = −1 */
  function q4(s) { return s % 4 === 0 ? ' = ' + nm(s / 4) : s % 2 === 0 ? ' = ' + nm(s / 2) + '/2' : ''; }
  /* W15 (d), review 9: different bottoms below zero: change the half to fourths first (−3/4 + 1/2 = −3/4 + 2/4 = −1/4) */
  (function () {
    var Q = { lo: [-2, 1], hi: [2, 1], tick: [1, 4], marks: [-2, 0, 2].map(function (w) { return N(w, 1, 'm'); }) };
    [[-3, 1], [1, -1], [-1, -1], [3, -1], [-5, 1], [-1, 1]].forEach(function (x, i) {
      var a = x[0], c = x[1], C = 2 * c, s = a + C;
      var cands = plusSlips(a, C, s).map(function (k) { return { x: N(Math.round(val(fr(k.x))), 4), slip: k.slip, why: k.why }; });
      cands.unshift({ x: N(a + c, 4), slip: 'half', why: nm(c) + '/2 is ' + nm(C) + '/4. Change it first.' });
      push(W15, { kind: 'spot', h: 3, t: 'Steer to ' + nm(a) + '/4 + ' + (c < 0 ? '(\u2212' + -c + '/2)' : c + '/2') + '.', say: 'Steer to ' + say(N(a, 4)) + ' plus ' + say(N(c, 2)) + '.', line: Q, right: N(s, 4),
        cands: cands.concat([{ x: N(s + (i % 2 ? 1 : -1), 4), slip: 'count', why: 'That is ' + text(N(s + (i % 2 ? 1 : -1), 4)) + '. Count fourths again.' }]),
        why: nm(c) + '/2 = ' + nm(C) + '/4. ' + nm(a) + ' + ' + sg(C) + ' = ' + nm(s) + (Math.abs(s) === 1 ? ' fourth: ' : ' fourths: ') + text(N(s, 4)) + q4(s) + '.' });
    });
  })();

  /* W16 Times and divide decimals and fractions below zero (g7-math/rat8b, MATH.NUM.L08.03). Head-on: −1/2 × (−4) = −2 (kept the minus); 1/2 ÷ 4 for 1/2 × 4. */
  var W16 = level({ id: 'W16', ch: 'c5', skill: 'MATH.NUM.L08.03', lesson: 'g7-math/rat8b', name: 'Times below zero', short: 'The sign first' });
  (function () {
    function sign(a, b) { return a * b < 0 ? 'Different signs: minus.' : 'Same signs: plus.'; }
    /* review 9: rat8b's head-on mistake, decimal times decimal: −0.5 × (−0.4) is plus 0.2 */
    [[-0.5, -0.4], [0.3, -0.2], [-0.6, 0.5], [-0.2, -0.4], [0.4, -0.5], [-0.3, -0.3], [0.8, -0.5], [-0.7, 0.2]].forEach(function (x) {
      var a = x[0], b = x[1], n = Math.round(a * 10) * Math.round(b * 10), p = n / 100;
      push(W16, { kind: 'pick', h: 2, t: 'Steer to ' + nm(a) + ' × ' + sg(b) + '.', say: 'Steer to ' + say(Z1(a)) + ' times ' + say(Z1(b)) + '.', line: zr(5, 0.5, 5), right: Z1(p), cands: [
        { x: Z1(-p), slip: 'sign', why: sign(a, b) + ' ' + Math.abs(a) + ' × ' + Math.abs(b) + ' = ' + Math.abs(p) + '.' },
        { x: D(n / 10, 1), slip: 'places', why: fx(n / 10, 1) + ' has 1 place. You need 2.' }],
        why: sign(a, b) + ' ' + Math.abs(Math.round(a * 10)) + ' × ' + Math.abs(Math.round(b * 10)) + ' = ' + Math.abs(n) + ', two places: ' + nm(p) + '.' });
    });
    /* decimal divided by a decimal: move both points, then the sign */
    [[-1.2, 0.3], [2.4, -0.6], [-1.5, -0.5], [3.6, -0.4], [-2.8, -0.7], [1.6, -0.2]].forEach(function (x) {
      var a = x[0], b = x[1], q = Math.round(a / b);
      push(W16, { kind: 'pick', h: 3, t: 'Steer to ' + nm(a) + ' ÷ ' + sg(b) + '.', say: 'Steer to ' + say(Z1(a)) + ' divided by ' + say(Z1(b)) + '.', line: zr(10, 1, 10), right: Z1(q), cands: [
        { x: Z1(-q), slip: 'sign', why: sign(a, b) + ' ' + Math.abs(a * 10) + ' ÷ ' + Math.abs(b * 10) + ' = ' + Math.abs(q) + '.' },
        { x: Z1(q / 10), slip: 'point', why: 'Move both points: ' + nm(Math.round(a * 10)) + ' ÷ ' + sg(Math.round(b * 10)) + '.' }],
        why: nm(Math.round(a * 10)) + ' ÷ ' + sg(Math.round(b * 10)) + ' = ' + nm(q) + '.' });
    });
    /* on the rope below zero: a decimal times a whole number is jumps */
    [[-0.5, 3], [-1.5, 2], [-0.5, 5], [-2.5, 2], [-1.5, 3], [-0.5, 7]].forEach(function (x, i) {
      var a = x[0], w = x[1], p = a * w, o = (i % 2 ? 1 : -1) * (Math.abs(a) < 0.6 ? 2 : 1);
      push(W16, { kind: 'spot', h: 1, t: 'Steer to ' + w + ' × ' + sg(a) + '.', say: 'Steer to ' + w + ' times ' + say(Z1(a)) + '.', line: zr(5, 0.5, 5), right: Z1(p), cands: [
        { x: Z1(-p), slip: 'sign', why: w + ' jumps of ' + nm(a) + ' go below zero.' },
        { x: Z1(p + o * Math.abs(a)), slip: 'count', why: 'That is ' + pl(w - o, 'jump') + '. Make ' + w + '.' },
        { x: Z1(p - o * Math.abs(a)), slip: 'count', why: 'That is ' + pl(w + o, 'jump') + '. Make ' + w + '.' }],
        why: w + ' jumps of ' + nm(a) + ' = ' + nm(p) + '.' });
    });
    /* REV-GORGE (2026-12-24): minus times minus on the rope: the same signs make plus, so the place is to the right of zero (the gorge needs
       find-the-place ropes with the answer at the right end too; the ones above all land left of their sign mistake) */
    [[-3, -1.5], [-2, -1.5], [-4, -1], [-2, -2]].forEach(function (x) {
      var w = x[0], a = x[1], p = w * a, W = Math.abs(w), A = Math.abs(a);
      push(W16, { kind: 'spot', h: 2, t: 'Steer to ' + nm(w) + ' × ' + sg(a) + '.', say: 'Steer to ' + say(Z1(w)) + ' times ' + say(Z1(a)) + '.', line: zr(5, 0.5, 5), right: Z1(p), cands: [
        { x: Z1(-p), slip: 'sign', why: 'Same signs: plus. ' + W + ' jumps of ' + nm(A) + ' go above zero.' },
        { x: Z1(p - A), slip: 'count', why: 'That is ' + pl(W - 1, 'jump') + '. Make ' + W + '.' }],
        why: 'Same signs: plus. ' + W + ' jumps of ' + nm(A) + ' = ' + nm(p) + '.' });
    });
    [[-0.5, 4], [-1.5, -2], [2.5, -2], [-0.4, -5], [1.2, -3], [-0.3, -4], [-2, 0.5], [0.6, -5]].forEach(function (x) {
      var a = x[0], b = x[1], p = Math.round(a * b * 100) / 100;
      push(W16, { kind: 'pick', h: 2, t: 'Steer to ' + nm(a) + ' × ' + sg(b) + '.', say: 'Steer to ' + say(Z1(a)) + ' times ' + say(Z1(b)) + '.', line: zr(10, 1, 5), right: Z1(p), cands: [
        { x: Z1(-p), slip: 'sign', why: sign(a, b) + ' ' + Math.abs(a) + ' × ' + Math.abs(b) + ' = ' + Math.abs(p) + '.' },
        { x: Z1(Math.round((a + b) * 10) / 10), slip: 'add', why: 'Times, not plus. ' + sign(a, b) }],
        why: sign(a, b) + ' ' + nm(a) + ' × ' + sg(b) + ' = ' + nm(p) + '.' });
    });
    /* a fraction times a whole number below zero */
    [[-1, 2, -4], [-1, 3, 6], [2, 3, -3], [-3, 4, -8], [-1, 4, 12], [1, 2, -10], [-2, 5, -10], [3, 4, -4]].forEach(function (x) {
      var n = x[0], d = x[1], w = x[2], r = n * w / d, f = (n < 0 ? '(\u2212' + -n : '' + n) + '/' + d + (n < 0 ? ')' : '');
      push(W16, { kind: 'pick', h: 3, t: 'Steer to ' + (n < 0 ? '\u2212' + -n : n) + '/' + d + ' × ' + sg(w) + '.', say: 'Steer to ' + say(N(n, d)) + ' times ' + say(Z1(w)) + '.', line: zr(10, 1, 5), right: Z1(r), cands: [
        { x: Z1(-r), slip: 'sign', why: sign(n, w) + ' ' + Math.abs(n) + '/' + d + ' of ' + Math.abs(w) + ' is ' + Math.abs(r) + '.' },
        { x: N(n * (w < 0 ? -1 : 1), d * Math.abs(w)), slip: 'div', why: 'Times ' + nm(w) + ', not divide by ' + Math.abs(w) + '.' }],
        why: sign(n, w) + ' ' + Math.abs(n) + '/' + d + ' of ' + Math.abs(w) + ' is ' + Math.abs(r) + (r < 0 ? ', so ' + nm(r) : '') + '.' });
    });
    /* divide a fraction below zero: flip the second, then multiply */
    [[-1, 2, 1, 4], [3, 4, -1, 2], [-2, 3, -1, 3], [1, 2, -1, 6], [-3, 5, 1, 5], [-1, 4, -1, 8]].forEach(function (x) {
      var a = x[0], b = x[1], c = x[2], d = x[3], q = F(a * d, b * c), qv = q[0] / q[1];
      var R2 = q[1] === 1 ? Z1(qv) : N(q[0], q[1]);
      function fx(n, dd) { return (n < 0 ? '\u2212' + -n : n) + '/' + dd; }
      push(W16, { kind: 'pick', h: 3, t: 'Steer to ' + fx(a, b) + ' ÷ ' + (c < 0 ? '(' + fx(c, d) + ')' : fx(c, d)) + '.', say: 'Steer to ' + say(N(a, b)) + ' divided by ' + say(N(c, d)) + '.', line: zr(10, 1, 5), right: R2, cands: [
        { x: q[1] === 1 ? Z1(-qv) : N(-q[0], q[1]), slip: 'sign', why: sign(a, c) + ' Then flip and multiply.' },
        { x: N(a * c * (b * d < 0 ? -1 : 1), b * d), slip: 'flip', why: 'Flip ' + fx(Math.abs(c), d) + ' to ' + d + '/' + Math.abs(c) + '. Then multiply.' }],
        why: fx(a, b) + ' × ' + fx(d * (c < 0 ? -1 : 1), Math.abs(c)) + ' = ' + text(R2) + '.' });
    });
  })();
  /* an empty level never ships: the console tells the builder */
  LV.forEach(function (l) { if (l.items.length < 12 && typeof console !== 'undefined') console.warn('RIVERBANK: level ' + l.id + ' has only ' + l.items.length + ' gates'); });

  /* ---------- the gates of one item: lanes left to right on the rope; 'pick' boards shuffled ---------- */
  function shuf(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lvl(id) { for (var i = 0; i < LV.length; i++) if (LV[i].id === id) return LV[i]; return null; }
  function item(lv, i) {
    var L = lvl(lv), s = L && L.items[i]; if (!s) return null;
    var ch = [{ key: key(s.right), v: val(fr(s.right)), label: text(s.right) }].concat(s.wrong.map(function (w) { return { key: key(w.x), v: val(fr(w.x)), label: text(w.x), slip: w.slip }; }));
    var gates = s.kind === 'pick' ? shuf(ch.slice()) : ch.slice().sort(function (a, b) { return a.v - b.v; });
    /* G-WATER pass 4, the three kinds of river (GAMES-2-REBUILD "year-long mastery play"): adding ropes carry a lit start buoy (from);
       on the River Mouth and the Open Sea (c4, c5) a sea fog hides every board but the two ends and 0: he counts the marks himself */
    var lo = val(s.line.lo), hi = val(s.line.hi), full = s.line.marks.map(function (m) { return { v: val(fr(m)), label: text(m) }; });
    var fog = s.kind === 'spot' && (L.ch === 'c4' || L.ch === 'c5'), marks = fog ? full.filter(function (m) { return Math.abs(m.v - lo) < 1e-9 || Math.abs(m.v - hi) < 1e-9 || Math.abs(m.v) < 1e-9; }) : full;
    return { lv: lv, i: i, kind: s.kind, h: s.h || 1, t: s.t, say: s.say, line: { lo: lo, hi: hi, tick: val(s.line.tick), marks: marks, full: full }, fog: fog && marks.length < full.length,
      from: s.from ? { v: val(fr(s.from)), label: text(s.from) } : null, gates: gates, keys: gates.map(function (g) { return g.key; }) };
  }
  function judge(lv, i, k) {
    var L = lvl(lv), s = L && L.items[i]; if (!s) return { ok: false, right: '' };
    var r = key(s.right), w = null; s.wrong.forEach(function (x) { if (key(x.x) === k) w = x; });
    return { ok: k === r, right: r, slip: w ? w.slip : null, why: k === r ? s.why : w ? w.why : s.why, rule: s.why };
  }
  var B = { chapters: CH.map(function (c) { return c; }), levels: LV, level: lvl, item: item, judge: judge, say: say, text: text, _F: F };
  CH.forEach(function (c) { c.lv = c.levels.map(lvl); });
  if (typeof window !== 'undefined') window.RIVERBANK = B;
  if (typeof module !== 'undefined') module.exports = B;
})();
