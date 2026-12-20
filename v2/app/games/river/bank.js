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
  function push(L, it) {
    /* every channel on the rope, never two too close (6% of the rope), never off the rope */
    var span = val(it.line.hi) - val(it.line.lo), all = [it.right].concat(it.wrong.map(function (w) { return w.x; }));
    for (var i = 0; i < all.length; i++) {
      var v = val(fr(all[i])); if (v < val(it.line.lo) - 1e-9 || v > val(it.line.hi) + 1e-9) return false;
      for (var j = 0; j < i; j++) if (Math.abs(v - val(fr(all[j]))) < span * (it.kind === 'pick' ? 0.005 : 0.06) || key(all[i]) === key(all[j])) return false;
    }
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

  /* W1 Equal fractions (g4-math/efr5, MATH.FRAC.L05.01): find the same place by another name; compare with different bottoms */
  var W1 = level({ id: 'W1', ch: 'c1', skill: 'MATH.FRAC.L05.01', lesson: 'g4-math/efr5', name: 'Equal fractions', short: 'Same place, new name' });
  (function () {
    var base = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6]];
    base.forEach(function (b, bi) {
      var a = b[0], d = b[1];
      [2, 3].forEach(function (k) {
        if (d * k > 12 || !PARTS[d * k]) return;
        /* (a) the rope is cut in d parts; he steers to a*k/(d*k): the same place as a/d */
        push(W1, { kind: 'spot', t: 'Steer to ' + (a * k) + '/' + (d * k) + '.', say: 'Steer to ' + sayF(a * k, d * k) + '.',
          line: rope(1, d), right: N(a, d), wrong: [
            { x: N(a + k, d + k), slip: 'add', why: 'You added ' + k + ' to top and bottom. Times both instead.' },
            { x: N(d - a, d), slip: 'end', why: 'Count from 0, on the left.' }].filter(function (w, i, all) { return w.x.n !== a || w.x.d !== d; }),
          why: (a * k) + '/' + (d * k) + ' is ' + a + '/' + d + ': top and bottom both ÷ ' + k + '.' });
        /* (b) the rope is cut in d*k small parts; he steers to a/d */
        push(W1, { kind: 'spot', t: 'Steer to ' + a + '/' + d + '.', say: 'Steer to ' + sayF(a, d) + '.',
          line: rope(1, d * k), right: N(a * k, d * k), wrong: [
            { x: N(a, d * k), slip: 'small', why: 'These are ' + PARTS[d * k][1] + ', not ' + PARTS[d][1] + '. ' + a + '/' + d + ' = ' + (a * k) + '/' + (d * k) + '.' },
            { x: N(a + k, d + k), slip: 'add', why: 'Adding the same to top and bottom changes the size.' }],
          why: a + '/' + d + ' = ' + (a * k) + '/' + (d * k) + ': times top and bottom by ' + k + '.' });
      });
      /* (c) which is equal? boards, rope in mist */
      var k2 = bi % 2 ? 3 : 2; if (d * k2 > 12) k2 = 2; if (d * k2 > 12) return;
      push(W1, { kind: 'pick', t: 'Steer to the one equal to ' + a + '/' + d + '.', say: 'Steer to the one equal to ' + sayF(a, d) + '.',
        line: rope(1, d * k2), right: N(a * k2, d * k2), wrong: [
          { x: N(a + 1, d + 1), slip: 'add', why: 'Adding 1 to top and bottom changes the size.' },
          { x: N(a, d * k2), slip: 'bottom', why: 'Only the bottom changed. Times the top too.' }],
        why: a + '/' + d + ' = ' + (a * k2) + '/' + (d * k2) + ': the same place on the rope.' });
    });
    /* (d) compare: which is more? different bottoms; the biggest bottom is not the biggest fraction */
    [[[2, 3], [3, 5], [5, 8]], [[3, 4], [2, 3], [4, 6]], [[4, 5], [3, 4], [5, 8]], [[5, 6], [3, 4], [7, 10]], [[2, 3], [5, 8], [7, 12]], [[3, 5], [1, 2], [4, 10]], [[7, 8], [5, 6], [3, 4]], [[5, 8], [1, 2], [5, 12]]].forEach(function (t) {
      var r = t[0];
      push(W1, { kind: 'pick', t: 'Steer to the biggest.', say: 'Steer to the biggest fraction.', line: rope(1, 12 % t[1][1] === 0 && 12 % t[2][1] === 0 && 12 % r[1] === 0 ? 12 : 1),
        right: N(r[0], r[1]), wrong: [
          { x: N(t[1][0], t[1][1]), slip: t[1][1] > r[1] ? 'bigbottom' : 'near', why: 'A bigger bottom means smaller pieces.' },
          { x: N(t[2][0], t[2][1]), slip: t[2][1] > r[1] ? 'bigbottom' : 'near', why: 'A bigger bottom means smaller pieces.' }],
        why: 'Make the bottoms the same, then the bigger top wins.' });
    });
  })();

  /* W2 Mixed numbers (g4-math/mix5, MATH.FRAC.L05.03): the rope runs 0 to 3 */
  var W2 = level({ id: 'W2', ch: 'c1', skill: 'MATH.FRAC.L05.03', lesson: 'g4-math/mix5', name: 'Mixed numbers', short: 'Past one' });
  (function () {
    [2, 3, 4].forEach(function (d) {
      for (var w = 1; w <= 2; w++) for (var a = 1; a < d; a++) {
        var n = w * d + a;
        /* (a) steer to the mixed number: the wholes counted as pieces lands at (w+a)/d */
        push(W2, { kind: 'spot', t: 'Steer to ' + w + ' ' + a + '/' + d + '.', say: 'Steer to ' + say(N(n, d, 'm')) + '.',
          line: rope(3, d), right: N(n, d, 'm'), wrong: [
            { x: N(w + a, d, 'f'), slip: 'pieces', why: 'Each whole is ' + d + '/' + d + ', not 1/' + d + '.' },
            { x: N(n + d, d, 'm'), slip: 'whole', why: 'Count the wholes from 0: ' + w + ' whole' + (w > 1 ? 's' : '') + ', then ' + a + '/' + d + '.' }],
          why: w + ' ' + a + '/' + d + ': ' + w + ' whole' + (w > 1 ? 's' : '') + ' and ' + a + ' more ' + PARTS[d][a === 1 ? 0 : 1] + '.' });
        /* (b) steer to the improper fraction n/d */
        push(W2, { kind: 'spot', t: 'Steer to ' + n + '/' + d + '.', say: 'Steer to ' + sayF(n, d) + '.',
          line: rope(3, d), right: N(n, d, 'f'), wrong: [
            { x: N(a, d, 'f'), slip: 'left', why: n + '/' + d + ' is more than 1. Count all ' + n + ' parts.' },
            { x: N(n - d, d, 'f'), slip: 'whole', why: 'Count every ' + PARTS[d][0] + ' from 0, past each whole.' }],
          why: n + '/' + d + ' = ' + w + ' ' + a + '/' + d + ': every ' + d + ' ' + PARTS[d][1] + ' make a whole.' });
        /* (c) the same as? boards */
        if (n - d > 0) push(W2, { kind: 'pick', t: 'Steer to the one equal to ' + w + ' ' + a + '/' + d + '.', say: 'Steer to the one equal to ' + say(N(n, d, 'm')) + '.',
          line: rope(3, d), right: N(n, d, 'f'), wrong: [
            { x: N(w + a, d, 'f'), slip: 'pieces', why: 'Each whole is ' + d + '/' + d + ', so it is ' + n + '/' + d + '.' },
            { x: N(n + d, d, 'f'), slip: 'whole', why: 'That is one whole too many.' }].filter(function (x) { return x.x.n <= 3 * d; }),
          why: w + ' × ' + d + ' + ' + a + ' = ' + n + ', so ' + n + '/' + d + '.' });
      }
    });
  })();

  /* W3 Decimals on the line (g4-math/dec5, MATH.FRAC.L05.04; also g3-math/dec3): tenths, hundredths, thousandths; longer is not bigger */
  var W3 = level({ id: 'W3', ch: 'c1', skill: 'MATH.FRAC.L05.04', lesson: 'g4-math/dec5', name: 'Decimals on the line', short: 'Tenths and hundredths' });
  (function () {
    function dl(lo, hi, step, lab) { var m = [lab[0], lab[1]]; return { lo: [lo, 1000], hi: [hi, 1000], tick: [step, 1000], marks: m }; }
    var R01 = dl(0, 1000, 100, [N(0, 1, 'd', 0), N(1, 1, 'd', 0)]);
    for (var t = 1; t <= 9; t++) {
      /* (a) tenths: 0.t, the look-alike 0.0t (0.5: the end is the same place, so its look-alike is 0.05 and 0.55) */
      push(W3, { kind: 'spot', t: 'Steer to 0.' + t + '.', say: 'Steer to zero point ' + t + '.', line: R01, right: N(t * 100, 1000, 'd', 1), wrong: [
        { x: N(t * 10, 1000, 'd', 2), slip: 'place', why: '0.0' + t + ' is ' + t + ' hundredths. 0.' + t + ' is ' + t + ' tenths.' },
        { x: N(1000 - t * 100, 1000, 'd', 1), slip: 'end', why: 'Count from 0, on the left.' }], why: '0.' + t + ' is ' + t + ' tenths: ' + t + ' of the 10 marks.' });
    }
    [[45, 4, 54], [35, 3, 53], [62, 6, 26], [78, 7, 87], [15, 1, 51], [83, 8, 38], [27, 2, 72], [64, 6, 46]].forEach(function (x) {
      /* (b) hundredths between the tenths marks */
      push(W3, { kind: 'spot', t: 'Steer to 0.' + x[0] + '.', say: 'Steer to zero point ' + String(x[0]).split('').join(' ') + '.', line: R01, right: N(x[0] * 10, 1000, 'd', 2), wrong: [
        { x: N(x[0], 1000, 'd', 3), slip: 'place', why: '0.0' + x[0] + ' is ' + x[0] + ' thousandths. 0.' + x[0] + ' is ' + x[0] + ' hundredths.' },
        { x: N(x[2] * 10, 1000, 'd', 2), slip: 'swap', why: 'The first digit after the point is tenths: ' + x[1] + ' tenths.' }], why: '0.' + x[0] + ' is ' + x[1] + ' tenths and ' + (x[0] % 10) + ' hundredths.' });
    });
    /* (c) the rope zoomed in: 0.3 to 0.4 in hundredths; thousandths look-alikes */
    [[3, 7], [4, 2], [6, 5], [2, 8], [5, 3], [7, 6]].forEach(function (x) {
      var lo = x[0] * 100, z = dl(lo, lo + 100, 10, [N(lo, 1000, 'd', 1), N(lo + 100, 1000, 'd', 1)]);
      push(W3, { kind: 'spot', t: 'Steer to 0.' + x[0] + x[1] + '.', say: 'Steer to zero point ' + x[0] + ' ' + x[1] + '.', line: z, right: N(lo + x[1] * 10, 1000, 'd', 2), wrong: [
        { x: N(lo + x[1], 1000, 'd', 3), slip: 'place', why: '0.' + x[0] + '0' + x[1] + ' has ' + x[1] + ' thousandths. You need ' + x[1] + ' hundredths.' },
        { x: N(lo + 100 - x[1] * 10, 1000, 'd', 2), slip: 'end', why: 'Count from 0.' + x[0] + ', on the left.' }], why: 'Each small mark is one hundredth. Count ' + x[1] + ' from 0.' + x[0] + '.' });
    });
    /* (d) which is more? longer is not bigger */
    [['0.4', 400, '0.38', 380, '0.375', 375], ['0.6', 600, '0.55', 550, '0.509', 509], ['0.7', 700, '0.69', 690, '0.065', 65], ['0.5', 500, '0.45', 450, '0.405', 405],
     ['0.3', 300, '0.29', 290, '0.125', 125], ['0.8', 800, '0.79', 790, '0.708', 708], ['0.9', 900, '0.85', 850, '0.099', 99], ['0.25', 250, '0.2', 200, '0.125', 125]].forEach(function (x) {
      function pl(s) { return (s.split('.')[1] || '').length; }
      push(W3, { kind: 'pick', t: 'Steer to the biggest.', say: 'Steer to the biggest number.', line: R01, right: N(x[1], 1000, 'd', pl(x[0])), wrong: [
        { x: N(x[3], 1000, 'd', pl(x[2])), slip: 'longer', why: 'More digits is not more. Look at the tenths first.' },
        { x: N(x[5], 1000, 'd', pl(x[4])), slip: 'longer', why: 'More digits is not more. Look at the tenths first.' }], why: 'Line up the points. The tenths decide first.' });
    });
  })();

  /* W4 Add and take away fractions (g4-math/afr5, MATH.FRAC.L05.02): same bottoms; the bottom never adds */
  var W4 = level({ id: 'W4', ch: 'c1', skill: 'MATH.FRAC.L05.02', lesson: 'g4-math/afr5', name: 'Add fractions', short: 'Add on the river' });
  (function () {
    [4, 5, 6, 8].forEach(function (d) {
      for (var a = 1; a < d; a++) for (var b = 1; b < d; b++) {
        if ((a + b) % 2 && d === 8 && a > 3) continue;
        var s = a + b;
        if (s <= 2 * d && s !== d && (a + b * 3) % 3 !== 1) {
          /* (a) a/d + b/d: the slip adds the bottoms too */
          push(W4, { kind: 'spot', t: 'Steer to ' + a + '/' + d + ' + ' + b + '/' + d + '.', say: 'Steer to ' + sayF(a, d) + ' plus ' + sayF(b, d) + '.',
            line: rope(2, d), right: N(s, d, s > d ? 'm' : 'f'), wrong: [
              { x: N(s, 2 * d, 'f'), slip: 'bottoms', why: 'Add the tops only. The bottom stays ' + d + '.' },
              { x: N(Math.abs(a - b) || s + 1, d, 'f'), slip: a !== b ? 'take' : 'count', why: a !== b ? 'That is take away. This one is plus.' : 'Count the jumps again.' }],
            why: a + ' + ' + b + ' = ' + s + ' ' + PARTS[d][1] + '. The bottom stays ' + d + '.' });
        }
        if (a > b && (a * 7 + b) % 2 === 0) {
          /* (b) a/d - b/d: the slip adds instead, or takes the bottoms too (0) */
          push(W4, { kind: 'spot', t: 'Steer to ' + a + '/' + d + ' − ' + b + '/' + d + '.', say: 'Steer to ' + sayF(a, d) + ' take away ' + sayF(b, d) + '.',
            line: rope(2, d), right: N(a - b, d, 'f'), wrong: [
              { x: N(a + b, d, a + b > d ? 'm' : 'f'), slip: 'plus', why: 'That is plus. This one takes away.' },
              { x: N(a - b, 2 * d, 'f'), slip: 'bottoms', why: 'The bottom stays ' + d + '. Take away the tops only.' }],
            why: a + ' − ' + b + ' = ' + (a - b) + ' ' + PARTS[d][a - b === 1 ? 0 : 1] + '.' });
        }
      }
    });
    /* (c) a mixed number plus a fraction: regroup past the whole */
    [[1, 3, 4, 2], [1, 2, 3, 2], [1, 4, 5, 3], [1, 5, 6, 3], [1, 2, 4, 3], [1, 3, 5, 4], [1, 1, 2, 1], [1, 5, 8, 6]].forEach(function (x) {
      var w = x[0], a = x[1], d = x[2], b = x[3], n = w * d + a + b;
      push(W4, { kind: 'spot', t: 'Steer to ' + w + ' ' + a + '/' + d + ' + ' + b + '/' + d + '.', say: 'Steer to ' + say(N(w * d + a, d, 'm')) + ' plus ' + sayF(b, d) + '.',
        line: rope(3, d), right: N(n, d, 'm'), wrong: [
          { x: N(w * 2 * d + a + b, 2 * d, 'm'), slip: 'bottoms', why: 'Add the tops only. The bottom stays ' + d + '.' },
          { x: N(n - d, d, 'm'), slip: 'regroup', why: (a + b) + '/' + d + (a + b === d ? ' is 1 whole.' : ' is past 1 whole.') + ' Add 1 to the wholes.' }],
        why: a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' = ' + (a + b === d ? '1' : '1 ' + (a + b - d) + '/' + d) + '.' });
    });
    /* (d) which is the sum? boards */
    [[2, 1, 5], [3, 4, 8], [1, 2, 6], [2, 3, 8], [4, 3, 10], [1, 1, 4]].forEach(function (x) {
      var a = x[0], b = x[1], d = x[2];
      push(W4, { kind: 'pick', t: 'Steer to ' + a + '/' + d + ' + ' + b + '/' + d + '.', say: 'Steer to ' + sayF(a, d) + ' plus ' + sayF(b, d) + '.',
        line: rope(1, d), right: N(a + b, d), wrong: [
          { x: N(a + b, 2 * d), slip: 'bottoms', why: 'Add the tops only. The bottom stays ' + d + '.' },
          { x: N(a + b + 1, d), slip: 'count', why: 'Count again: ' + a + ' + ' + b + ' = ' + (a + b) + '.' }],
        why: a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + '.' });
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
    return { lv: lv, i: i, kind: s.kind, t: s.t, say: s.say, line: { lo: val(s.line.lo), hi: val(s.line.hi), tick: val(s.line.tick),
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
