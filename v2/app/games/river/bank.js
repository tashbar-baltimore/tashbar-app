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
  function text(x) {
    if (x.form === 'd') { var v = x.n / x.d, s = v.toFixed(x.p); return s; }
    if (x.form === 'm') { var w = Math.floor(x.n / x.d), r = x.n - w * x.d; return r ? (w ? w + ' ' : '') + r + '/' + x.d : String(w); }
    return x.n + '/' + x.d;
  }
  var key = text;
  function fr(x) { return F(x.n, x.d); }

  /* ---------- the levels ---------- */
  var CH = [
    { id: 'c1', name: 'The Upper River', levels: ['W1', 'W2', 'W3', 'W4'] }
  ];
  var LV = [];
  function level(o) { o.n = LV.length; o.items = []; LV.push(o); return o; }
  /* an item: { kind, t, say, line: { lo, hi, tick: [n,d], marks: [N...] labelled }, right: N, wrong: [{ x: N, slip, why }], why } */
  /* an item's two wrong channels come from its candidates (cands), in order: the first two that sit on the rope, apart from the
     others, and (on a 'spot' rope) on a mark exactly when the right one is on a mark, so no channel can be ruled out without the math
     (review 1, ingredient 10). Every candidate has its own why line, written for that choice. */
  function onMark(x, line) { var q = (val(fr(x)) - val(line.lo)) / val(line.tick); return Math.abs(q - Math.round(q)) < 1e-9; }
  function push(L, it) {
    var span = val(it.line.hi) - val(it.line.lo), lo = val(it.line.lo), hi = val(it.line.hi), gap = span * (it.kind === 'pick' ? 0.005 : 0.06), rv = val(fr(it.right));
    if (rv < lo - 1e-9 || rv > hi + 1e-9) return false;
    var rm = onMark(it.right, it.line), took = [it.right];
    it.wrong = [];
    (it.cands || []).forEach(function (c) {
      if (it.wrong.length >= 2 || c.x.n <= 0 || c.x.d <= 0) return;   /* never a channel at 0 (0/2 is no answer a student gives) */
      var v = val(fr(c.x)); if (v < lo - 1e-9 || v > hi + 1e-9) return;
      if (it.kind === 'spot' && onMark(c.x, it.line) !== rm) return;
      for (var j = 0; j < took.length; j++) if (Math.abs(v - val(fr(took[j]))) < gap || key(c.x) === key(took[j])) return;
      took.push(c.x); it.wrong.push(c);
    });
    delete it.cands;
    if (it.wrong.length !== 2) return false;
    for (var k = 0; k < L.items.length; k++) if (L.items[k].t === it.t && key(L.items[k].right) === key(it.right)) return false;   /* never the same gate twice in a level */
    L.items.push(it); return true;
  }
  var NAMES = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve' };
  var PARTS = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['fourth', 'fourths'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'], 10: ['tenth', 'tenths'], 12: ['twelfth', 'twelfths'] };
  function sayF(n, d) { return (NAMES[n] || n) + ' ' + PARTS[d][n === 1 ? 0 : 1]; }
  function say(x) {
    if (x.form === 'd') return text(x).replace(/^0\./, 'zero point ').replace(/\./, ' point ').replace(/(\d)(?=\d)/g, '$1 ');
    if (x.form === 'm') { var w = Math.floor(x.n / x.d), r = x.n - w * x.d; return r ? (w ? (NAMES[w] || w) + ' and ' : '') + sayF(r, x.d) : (NAMES[w] || w); }
    return sayF(x.n, x.d);
  }
  var Z = N(0, 1, 'm'), ONE = N(1, 1, 'm');
  function rope(hiW, d) { var m = []; for (var w = 0; w <= hiW; w++) m.push(N(w, 1, 'm')); return { lo: [0, 1], hi: [hiW, 1], tick: [1, d], marks: m }; }

  /* W1 Equal fractions (g4-math/efr5, MATH.FRAC.L05.01): find the same place by another name; compare with different bottoms.
     Review 1: every wrong channel comes from the number he SEES, and its line is written for that exact choice. */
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
        why: 'Make the bottoms the same. Then the bigger top wins.' });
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
        { x: N(t * 100 - 100, 1000, 'd', 1), slip: 'count', why: '0.' + t + ' is ' + pl(t, 'tenth') + '. Count ' + pl(t, 'mark') + ' from 0.' }],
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
        { x: N(lo + x[1] * 10 - 10, 1000, 'd', 2), slip: 'count', why: w }],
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
          nAdd++; push(W4, { h: s > d ? 2 : 1, kind: 'spot', t: 'Steer to ' + a + '/' + d + ' + ' + b + '/' + d + '.', say: 'Steer to ' + sayF(a, d) + ' plus ' + sayF(b, d) + '.', line: rp, right: N(s, d, s > d ? 'm' : 'f'), cands: [
            { x: N(s, 2 * d, 'f'), slip: 'bottoms', why: 'Add the tops only. The bottom stays ' + d + '.' },
            { x: N(Math.abs(a - b), d, 'f'), slip: 'take', why: 'That is take away. This one is plus.' },
            { x: N(s + 1, d, 'm'), slip: 'count', why: 'Count again: ' + a + ' + ' + b + ' = ' + s + '.' },
            { x: N(s - 1, d, 'm'), slip: 'count', why: 'Count again: ' + a + ' + ' + b + ' = ' + s + '.' }],
            why: a + ' + ' + b + ' = ' + s + ' ' + PARTS[d][1] + '. The bottom stays ' + d + '.' });
        }
        if (a > b && (a * 7 + b) % 3 !== 2 && nSub < 5) {
          nSub++; push(W4, { h: 2, kind: 'spot', t: 'Steer to ' + a + '/' + d + ' − ' + b + '/' + d + '.', say: 'Steer to ' + sayF(a, d) + ' take away ' + sayF(b, d) + '.', line: rope(1, fine ? 2 * d : d), right: N(a - b, d, 'f'), cands: [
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
      push(W4, { kind: 'spot', h: 3, t: 'Steer to ' + w + ' ' + a + '/' + d + ' + ' + b + '/' + d + '.', say: 'Steer to ' + say(N(w * d + a, d, 'm')) + ' plus ' + sayF(b, d) + '.', line: rope(3, fine ? 2 * d : d), right: N(n, d, 'm'), cands: [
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
        why: m + ' − ' + b + '/' + d + ': ' + a + ' − ' + b + ' = ' + (a - b) + ', and keep ' + w + '.' });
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
  /* an empty level never ships: the console tells the builder */
  LV.forEach(function (l) { if (l.items.length < 12 && typeof console !== 'undefined') console.warn('RIVERBANK: level ' + l.id + ' has only ' + l.items.length + ' gates'); });

  /* ---------- the gates of one item: lanes left to right on the rope; 'pick' boards shuffled ---------- */
  function shuf(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lvl(id) { for (var i = 0; i < LV.length; i++) if (LV[i].id === id) return LV[i]; return null; }
  function item(lv, i) {
    var L = lvl(lv), s = L && L.items[i]; if (!s) return null;
    var ch = [{ key: key(s.right), v: val(fr(s.right)), label: text(s.right) }].concat(s.wrong.map(function (w) { return { key: key(w.x), v: val(fr(w.x)), label: text(w.x), slip: w.slip }; }));
    var gates = s.kind === 'pick' ? shuf(ch.slice()) : ch.slice().sort(function (a, b) { return a.v - b.v; });
    return { lv: lv, i: i, kind: s.kind, h: s.h || 1, t: s.t, say: s.say, line: { lo: val(s.line.lo), hi: val(s.line.hi), tick: val(s.line.tick),
      marks: s.line.marks.map(function (m) { return { v: val(fr(m)), label: text(m) }; }) }, gates: gates, keys: gates.map(function (g) { return g.key; }) };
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
