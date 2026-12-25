/* v2/app/games/harbour/bank.js: THE HARBOUR PILOT (2.0, seat M6), the decimals game. Design: docs/v2-all/pieces/harbour.md.
   One chapter per decimal lesson, in ladder order; every level practises exactly its lesson's skill and numbers (UPGRADE F2):
     c1 The Low Locks      g3-math/dec3  MATH.FRAC.L06.02  tenths, hundredths, money with a point
     c2 The Scale House    g4-math/dec5  MATH.FRAC.L05.04  thousandths; compare and order
     c3 The Cargo Quay     g4-math/adec5 MATH.OPS.L06.03   add and take away decimals (line up the points)
     c4 The Crane Docks    g5-math/mdec6 MATH.FRAC.L06.04  move the point (10, 100, 1000); decimal times and divided by a whole
     c5 The Market Quay    g6-math/dec7  MATH.OPS.L07.02   decimal times decimal; divide by a decimal
     c6 The Snow Locks     g6-math/fdp7  MATH.ALG.L07.07   fraction, decimal, percent
     c7 The Storm Channel  g7-math/dec8  MATH.NUM.L08.04   a fraction as a decimal that ends or repeats
   An item: { lv, i, kind, t, say, ans, w, slip, g }
     kind 'fill': he sets the lock's water to the mark (the gauge g = { max, step }); his answer is where the water stands.
     kind 'read': the water already stands at ans on the gauge; he types what it reads.
     kind 'pad':  he types the number (the lessons' own check form).
     t: the card (plain words, the blank is {in}); say: what the voice reads; w: one plain line of why (shown with the picture on a miss);
     level: where the water stands (a read item) or must stand (a fill item); slip: the usual wrong answer of this item (the same slip twice sends him back to the teaching).
   Numbers are kept in whole thousandths (k) and written with fmt(), so no answer is ever a float rounding (0.1 + 0.2). */
(function () {
  var R = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  /* k thousandths -> '0.375', '1.85', '3', '0.06' (no trailing zeros, a 0 before the point) */
  function fmt(k) { var neg = k < 0; k = Math.abs(Math.round(k)); var w = Math.floor(k / 1000), f = String(k % 1000); while (f.length < 3) f = '0' + f; f = f.replace(/0+$/, '');
    return (neg ? '-' : '') + w + (f ? '.' + f : ''); }
  function money(c) { return Math.floor(c / 100) + '.' + ('0' + c % 100).slice(-2); }   /* cents -> '3.05' (money keeps 2 places) */
  /* a typed answer -> whole thousandths, or NaN ('.5', '0.50', '$3.05', '60%' all read) */
  function toK(s) { s = String(s == null ? '' : s).replace(/[$%\s,]/g, ''); if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
    var neg = s[0] === '-'; if (neg) s = s.slice(1); var p = s.split('.'), f = (p[1] || '') + '000';
    if (/[1-9]/.test(f.slice(3))) return NaN;   /* more exact than thousandths: never one of ours */
    return (neg ? -1 : 1) * (Number(p[0] || '0') * 1000 + Number(f.slice(0, 3))); }
  var G1 = { max: 1000, step: 100 }, G2 = { max: 1000, step: 10 }, G3 = { max: 1000, step: 1 }, GL = { max: 3000, step: 10 }, GP = { max: 1000, step: 10, pct: true };
  var hund = function () { for (;;) { var k = R(11, 98); if (k % 10 && Math.floor(k / 10) !== k % 10) return k; } };   /* two different digits, never a whole tenth */

  var L = [];
  function lv(o) { o.n = L.length; L.push(o); }

  /* ---------- c1 The Low Locks: g3-math/dec3 (tenths, hundredths, money with a point) ---------- */
  var SK1 = 'MATH.FRAC.L06.02';
  lv({ id: 'T1', ch: 'c1', skill: SK1, name: 'Tenths', items: function () {
    var k = R(1, 9), f = pick([0, 1, 2, 3]);   /* f 3: he reads the gauge (G-HARBOUR 12-23: not every lock the same fill) */
    if (f === 3) return ['read', 'What does the gauge read? {in}', 'What does the gauge read?', k * 100, k + ' big mark' + (k === 1 ? '' : 's') + ': ' + k + ' tenths, 0.' + k + '.', null, G1];
    if (f === 0) return ['fill', 'Fill the lock to 0.' + k + '. {in}', 'Fill the lock to zero point ' + k + '.', k * 100, '0.' + k + ' is ' + k + ' tenths: ' + k + ' of the 10 big marks.', null, G1];
    if (f === 1) return ['fill', 'Fill the lock to ' + k + ' tenths. {in}', 'Fill the lock to ' + k + ' tenths.', k * 100, k + ' tenths is 0.' + k + ': ' + k + ' of the 10 big marks.', null, G1];
    return ['fill', 'Fill the lock to ' + k + '/10. {in}', 'Fill the lock to ' + k + ' tenths.', k * 100, k + '/10 = 0.' + k + ': ' + k + ' of the 10 big marks.', null, G1]; } });
  lv({ id: 'T2', ch: 'c1', skill: SK1, name: 'Hundredths', items: function () {
    var k = hund(), f = pick([0, 1, 2, 3, 4]), t = Math.floor(k / 10), o = k % 10, sw = '0.' + o + t;
    if (f === 0) return ['fill', 'Fill the lock to 0.' + k + '. {in}', 'Fill the lock to zero point ' + t + ' ' + o + '.', k * 10, '0.' + k + ' is ' + t + ' tenths and ' + o + ' hundredths.', sw, G2];
    if (f === 1) return ['fill', 'Fill the lock to ' + k + ' hundredths. {in}', 'Fill the lock to ' + k + ' hundredths.', k * 10, k + ' hundredths is 0.' + k + ': ' + t + ' big mark' + (t === 1 ? '' : 's') + ' and ' + o + ' small one' + (o === 1 ? '' : 's') + '.', sw, G2];
    if (f === 2) return ['read', 'What does the gauge read? {in}', 'What does the gauge read?', k * 10, t + ' big mark' + (t === 1 ? '' : 's') + ' and ' + o + ' small mark' + (o === 1 ? '' : 's') + ': 0.' + k + '.', sw, G2];
    if (f === 3) { var j = R(1, 9); return ['pad', '0.' + j + ' = {in} hundredths', 'Zero point ' + j + ' is how many hundredths?', j * 10000, 'Each tenth is 10 hundredths. ' + j + ' tenths = ' + j * 10 + ' hundredths.', String(j)]; }
    var z = R(1, 9); return ['fill', 'Fill the lock to 0.0' + z + '. {in}', 'Fill the lock to zero point zero ' + z + '.', z * 10, '0.0' + z + ' is 0 tenths and ' + z + ' hundredths: ' + z + ' small marks.', '0.' + z, G2]; } });
  lv({ id: 'T3', ch: 'c1', skill: SK1, name: 'Pay with a point', items: function () {
    var f = pick([0, 1, 2]);
    if (f === 0) { var d = R(1, 9), c = R(1, 9); return ['pad', d + ' dollars ' + c + ' cents = ${in}', d + ' dollars and ' + c + ' cents. Write it with a point.', (d * 100 + c) * 10, 'Cents take 2 places: ' + d + ' dollars, point, 0' + c + '.', d + '.' + c]; }
    if (f === 1) { var c2 = R(11, 99); if (c2 % 10 === 0) c2++; return ['pad', c2 + ' cents = ${in}', c2 + ' cents. Write it in dollars, with a point.', c2 * 10, '0 dollars, point, then ' + c2 + ' cents.', String(c2)]; }
    var b = R(1, 12), dm = R(0, 2) ? R(1, 9) : 0, p = R(1, 9), cc = b * 100 + dm * 10 + p;
    return ['pad', b + ' dollar bills, ' + dm + ' dimes, ' + p + ' pennies = ${in}', b + ' dollar bills, ' + dm + ' dimes and ' + p + ' pennies. How many dollars?', cc * 10,
      'Bills are dollars, dimes are tenths, pennies are hundredths: $' + money(cc) + '.', dm ? null : b + '.' + p]; } });   /* no dimes: the trap is $5.7 for $5.07 (the lesson's named mistake) */

  /* ---------- c2 The Scale House: g4-math/dec5 (thousandths; compare and order) ---------- */
  var SK2 = 'MATH.FRAC.L05.04';
  lv({ id: 'K1', ch: 'c2', skill: SK2, name: 'Thousandths', items: function () {
    var f = pick([0, 1, 2]), k = R(101, 989); if (k % 10 === 0) k++;
    var a = Math.floor(k / 100), b = Math.floor(k / 10) % 10, c = k % 10;
    if (f === 0) return ['fill', 'Fill the lock to ' + fmt(k) + '. {in}', 'Fill the lock to zero point ' + fmt(k).slice(2).split('').join(' ') + '.', k, fmt(k) + ' is ' + a + ' tenths, ' + b + ' hundredths and ' + c + ' thousandths.', null, G3];
    if (f === 1) return ['pad', a + ' tenths ' + b + ' hundredths ' + c + ' thousandths = {in}', a + ' tenths, ' + b + ' hundredths and ' + c + ' thousandths. Write the decimal.', k, 'One place for each: tenths, hundredths, thousandths. ' + fmt(k) + '.', String(a) + c];
    var z = R(1, 9), y = R(1, 9); return ['pad', y + ' hundredths ' + z + ' thousandths = {in}', y + ' hundredths and ' + z + ' thousandths. Write the decimal.', y * 10 + z, 'No tenths: write 0 in the tenths place. 0.0' + y + z + '.', '0.' + y + z]; } });
  lv({ id: 'K2', ch: 'c2', skill: SK2, name: 'Higher or lower', items: function () {
    var f = pick([0, 1, 2]);
    if (f === 0) { var t = R(2, 8), h = R(1, 9), big = t * 100, sm = (t - 1) * 100 + R(1, 9) * 10 + h;   /* 0.5 against 0.45: longer is not bigger */
      return ['fill', 'Fill to the higher one: ' + fmt(big) + ' or ' + fmt(sm) + '. {in}', 'Which is higher, ' + fmt(big) + ' or ' + fmt(sm) + '? Fill the lock to it.', big,
        'Look at the tenths first: ' + t + ' tenths is more than ' + (t - 1) + ' tenths. ' + fmt(big) + ' is higher.', fmt(sm), G3]; }
    if (f === 1) { var a = R(2, 8) * 100 + R(1, 9) * 10, b = a + R(1, 9) - 10; var lo = Math.min(a, b), hi = Math.max(a, b);
      return ['fill', 'Fill to the lower one: ' + fmt(lo) + ' or ' + fmt(hi) + '. {in}', 'Which is lower? Fill the lock to it.', lo, 'Same tenths? Look at the hundredths: ' + fmt(lo) + ' is lower.', fmt(hi), G3]; }
    var x = R(2, 7) * 100, ys = [x - R(1, 9) * 10, x, x + R(1, 9)]; ys.sort(function (p, q) { return p - q; });
    var sh = ys.slice().sort(function () { return Math.random() - 0.5; });
    return ['fill', 'Fill to the middle one: ' + sh.map(fmt).join(', ') + '. {in}', 'Put them in order. Fill the lock to the middle one.', ys[1], 'In order: ' + ys.map(fmt).join(', ') + '. The middle one is ' + fmt(ys[1]) + '.', fmt(ys[2]), G3]; } });

  /* ---------- c3 The Cargo Quay: g4-math/adec5 (line up the points; add and take away) ---------- */
  var SK3 = 'MATH.OPS.L06.03';
  lv({ id: 'Q1', ch: 'c3', skill: SK3, name: 'Load the boat', items: function () {
    var a = R(5, 18) * 100 + R(1, 9) * 10, b = R(2, 9) * 100, f = pick([0, 1]);
    if (f === 0) return ['fill', 'The water is at ' + fmt(a) + ' m. Let in ' + fmt(b) + ' m more. {in}', 'The water is at ' + fmt(a) + ' meters. Let in ' + fmt(b) + ' meters more. Fill to the new mark.', a + b,
      'Line up the points: ' + fmt(a) + ' + ' + fmt(b) + ' = ' + fmt(a + b) + '.', fmt(a + b / 10), GL, null, a];
    var c = R(11, 19) * 100 + R(1, 9) * 10, d = R(2, 9) * 100 + R(1, 9) * 10;
    return ['fill', 'The water is at ' + fmt(c) + ' m. Let out ' + fmt(d) + ' m. {in}', 'The water is at ' + fmt(c) + ' meters. Let out ' + fmt(d) + ' meters. Fill to the new mark.', c - d,
      'Line up the points: ' + fmt(c) + ' − ' + fmt(d) + ' = ' + fmt(c - d) + '.', null, GL, null, c]; } });   /* [8]: the water starts where the boat sits */
  lv({ id: 'Q2', ch: 'c3', skill: SK3, name: 'Pay the dock', items: function () {
    var f = pick([0, 1, 2]);
    if (f === 0) { var a = R(105, 895), b = R(105, 495); return ['pad', '$' + money(a) + ' + $' + money(b) + ' = ${in}', money(a) + ' dollars plus ' + money(b) + ' dollars.', (a + b) * 10, 'Line up the points, then add: $' + money(a + b) + '.', null]; }
    if (f === 1) { var w = R(5, 20), p = R(105, w * 100 - 50); return ['pad', '$' + w + ' − $' + money(p) + ' = ${in}', w + ' dollars take away ' + money(p) + '. What is the change?', (w * 100 - p) * 10,
      '$' + w + ' is $' + w + '.00. Line up the points: $' + money(w * 100 - p) + '.', null]; }
    var x = R(2, 9) * 100 + R(1, 9) * 10 + R(1, 9), y = R(1, 9) * 10;
    return ['pad', fmt(x) + ' + ' + fmt(y) + ' = {in}', fmt(x) + ' plus ' + fmt(y) + '.', x + y, fmt(y) + ' is ' + fmt(y) + '0. Line up the points: ' + fmt(x + y) + '.', fmt(x + y / 10)]; } });

  /* ---------- c4 The Crane Docks: g5-math/mdec6 (move the point; decimal times or divided by a whole) ---------- */
  var SK4 = 'MATH.FRAC.L06.04';
  lv({ id: 'C1', ch: 'c4', skill: SK4, name: 'Move the point', items: function () {
    var by = pick([10, 100, 1000]), z = String(by).length - 1, f = pick([0, 1]);
    if (f === 0) { var x = pick([R(12, 99) * 10, R(101, 999)]); if (x % 10 === 0 && x % 100 === 0) x += 10; var ans = x * by;   /* x: 0.12 .. 0.99 or 0.101 .. 0.999 */
      return ['pad', fmt(x) + ' × ' + by + ' = {in}', fmt(x) + ' times ' + by + '.', ans, '× ' + by + ': the point moves ' + z + ' place' + (z > 1 ? 's' : '') + ' right. ' + fmt(ans) + '.', fmt(x * by / 10)]; }
    var q = by === 1000 ? R(1012, 9987) : by === 100 ? R(102, 999) * 10 : nz(11, 99) * 100;   /* the answer, in thousandths: never more exact than thousandths */
    var y = q * by;
    return ['pad', fmt(y) + ' ÷ ' + by + ' = {in}', fmt(y) + ' divided by ' + by + '.', q, '÷ ' + by + ': the point moves ' + z + ' place' + (z > 1 ? 's' : '') + ' left. ' + fmt(q) + '.', fmt(q * 10)]; } });
  var nz = function (a, b) { for (;;) { var x = R(a, b); if (x % 10) return x; } };   /* never a whole number where the lesson needs a decimal */
  var two = function (n) { return (n / 100).toFixed(2) + (n % 10 === 0 ? ', which is ' + fmt(n * 10) : ''); };   /* 2 places: 0.60, which is 0.6 */
  lv({ id: 'C2', ch: 'c4', skill: SK4, name: 'Crates at a price', items: function () {
    var f = pick([0, 1, 2]);
    if (f === 0) { var p = R(105, 495), n = R(3, 9); return ['pad', n + ' crates at $' + money(p) + ' each = ${in}', n + ' crates. Each one costs ' + money(p) + ' dollars. How much in all?', p * n * 10,
      'Times as if no point: ' + p + ' × ' + n + ' = ' + p * n + '. Then 2 places after the point: $' + money(p * n) + '.', String(p * n)]; }
    if (f === 1) { var a = nz(11, 49), b = R(2, 9); return ['pad', fmt(a * 100) + ' × 0.' + b + ' = {in}', fmt(a * 100) + ' times zero point ' + b + '.', a * b * 10,
      a + ' × ' + b + ' = ' + a * b + '. 2 places after the points, so 2 in the answer: ' + two(a * b) + '.', fmt(a * b * 100)]; }
    var w = R(2, 9), qq = nz(12, 99) * 100; return ['pad', fmt(qq * w) + ' ÷ ' + w + ' = {in}', fmt(qq * w) + ' divided by ' + w + '. Share the load.', qq,
      'Divide as usual; the point goes straight up: ' + fmt(qq) + '.', fmt(qq * 10)]; } });

  /* ---------- c5 The Market Quay: g6-math/dec7 (decimal times decimal; divide by a decimal) ---------- */
  var SK5 = 'MATH.OPS.L07.02';
  lv({ id: 'M1', ch: 'c5', skill: SK5, name: 'Count the places', items: function () {
    var f = pick([0, 1]);
    if (f === 0) { var a = R(2, 9), b = R(2, 9); return ['pad', '0.' + a + ' × 0.' + b + ' = {in}', 'Zero point ' + a + ' times zero point ' + b + '.', a * b * 10,
      a + ' × ' + b + ' = ' + a * b + '. 1 place + 1 place = 2 places: ' + two(a * b) + '.', fmt(a * b * 100)]; }
    var c = nz(11, 39), d = R(2, 9); return ['pad', fmt(c * 100) + ' × 0.' + d + ' = {in}', fmt(c * 100) + ' times zero point ' + d + '.', c * d * 10,
      c + ' × ' + d + ' = ' + c * d + '. 1 place + 1 place = 2 places: ' + two(c * d) + '.', fmt(c * d * 100)]; } });
  lv({ id: 'M2', ch: 'c5', skill: SK5, name: 'Share by a decimal', items: function () {
    var f = pick([0, 1]);
    if (f === 0) { var dv = R(2, 9), q = R(2, 12); return ['pad', fmt(dv * q * 100) + ' ÷ 0.' + dv + ' = {in}', fmt(dv * q * 100) + ' divided by zero point ' + dv + '.', q * 1000,
      'Move both points one place: ' + (dv * q) + ' ÷ ' + dv + ' = ' + q + '.', fmt(q * 100)]; }
    var dv2 = nz(12, 25), q2 = R(2, 9); return ['pad', fmt(dv2 * q2 * 100) + ' ÷ ' + fmt(dv2 * 100) + ' = {in}', fmt(dv2 * q2 * 100) + ' divided by ' + fmt(dv2 * 100) + '.', q2 * 1000,
      'Move both points one place: ' + dv2 * q2 + ' ÷ ' + dv2 + ' = ' + q2 + '.', fmt(q2 * 100)]; } });

  /* ---------- c6 The Snow Locks: g6-math/fdp7 (fraction, decimal, percent; the gauge reads in percent) ---------- */
  var SK6 = 'MATH.ALG.L07.07';
  var FR = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 20], [3, 20], [7, 20], [9, 25], [12, 25]];
  lv({ id: 'P1', ch: 'c6', skill: SK6, name: 'Out of 100', items: function () {
    var fr = pick(FR), k = fr[0] * 1000 / fr[1], pc = k / 10, f = pick([0, 1, 2]);
    if (f === 0) return ['fill', 'Fill the lock to ' + fr[0] + '/' + fr[1] + '. {in}', 'Fill the lock to ' + fr[0] + ' out of ' + fr[1] + '.', k, fr[0] + '/' + fr[1] + ' = ' + pc + '/100 = ' + pc + '%.', null, GP];
    if (f === 1) return ['fill', 'Fill the lock to ' + pc + '%. {in}', 'Fill the lock to ' + pc + ' percent.', k, pc + '% means ' + pc + ' out of 100.', null, GP];
    return ['read', 'What percent full? {in}%', 'What percent of the lock is full?', pc * 1000, 'The gauge counts out of 100: ' + pc + '%.', String(pc / 10), GP, k]; } });   /* the water stands at k; he types the percent */
  lv({ id: 'P2', ch: 'c6', skill: SK6, name: 'Back and forth', items: function () {
    var fr = pick(FR), k = fr[0] * 1000 / fr[1], pc = k / 10, f = pick([0, 1, 2]);
    if (f === 0) return ['pad', fmt(k) + ' = {in}%', 'Zero point ' + String(fmt(k)).slice(2).split('').join(' ') + ' is what percent?', pc * 1000, 'Hundredths are percent: ' + fmt(k) + ' = ' + pc + '/100 = ' + pc + '%.', String(pc / 10)];
    if (f === 1) return ['pad', pc + '% = {in}', pc + ' percent as a decimal.', k, pc + '% = ' + pc + '/100 = ' + fmt(k) + '.', fmt(k * 10)];
    return ['pad', fr[0] + '/' + fr[1] + ' = {in}%', fr[0] + ' out of ' + fr[1] + ' is what percent?', pc * 1000, 'Make it out of 100: ' + fr[0] + '/' + fr[1] + ' = ' + pc + '/100 = ' + pc + '%.', String(fr[0])]; } });

  /* ---------- c7 The Storm Channel: g7-math/dec8 (top ÷ bottom; ends or repeats) ---------- */
  var SK7 = 'MATH.NUM.L08.04';
  var EN = [[1, 8], [3, 8], [5, 8], [7, 8], [1, 4], [3, 4], [1, 5], [3, 5], [1, 20], [7, 20], [3, 40], [9, 40]];
  var RP = [[1, 3, 3, null], [2, 3, 6, null], [1, 6, 6, 1], [5, 6, 3, 8], [1, 12, 3, 8], [7, 12, 3, 5], [4, 15, 6, 2], [2, 15, 3, 1]];   /* [top, bottom, the digit that repeats, the first digit (the slip)] */
  lv({ id: 'N1', ch: 'c7', skill: SK7, name: 'Top ÷ bottom', items: function () {
    var fr = pick(EN), k = fr[0] * 1000 / fr[1], f = pick([0, 1]);
    if (f === 0) return ['fill', 'Fill the lock to ' + fr[0] + '/' + fr[1] + '. {in}', 'Fill the lock to ' + fr[0] + ' out of ' + fr[1] + '.', k, fr[0] + '/' + fr[1] + ' is ' + fr[0] + ' ÷ ' + fr[1] + ' = ' + fmt(k) + '.', null, G3];
    return ['pad', fr[0] + '/' + fr[1] + ' = {in}', fr[0] + ' out of ' + fr[1] + ' as a decimal.', k, 'Divide the top by the bottom: ' + fr[0] + ' ÷ ' + fr[1] + ' = ' + fmt(k) + '.', (fr[1] * 1000) % fr[0] ? null : fmt(fr[1] * 1000 / fr[0])]; } });   /* the slip: bottom ÷ top */
  /* long division a ÷ b (a < b): ends or repeats, the digits, and (for one repeating digit) that digit and the remainder that came back */
  function divide(a, b) { var seen = {}, d = '', r = a, i = 0; while (r && !(r in seen) && i < 12) { seen[r] = i; r *= 10; d += Math.floor(r / b); r %= b; i++; }
    if (!r) return { ends: true, str: '0.' + d };
    var st = seen[r], per = d.slice(st); return { ends: false, start: st, per: per, back: r, str: '0.' + d.slice(0, st) + per + per + per.slice(0, 1) + '...' }; }
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var RF = []; [3, 6, 9, 12, 15, 18, 30, 45].forEach(function (b) { for (var a = 1; a < b; a++) if (gcd(a, b) === 1) { var x = divide(a, b); if (!x.ends && x.per.length === 1) RF.push([a, b, x]); } });   /* one repeating digit: 1/3 ... 7/45 */
  lv({ id: 'N2', ch: 'c7', skill: SK7, name: 'Ends or repeats', items: function () {
    var f = pick([0, 0, 1, 2]);
    if (f === 0) { var ends = R(0, 1), fr = ends ? pick(EN) : pick(RF), x = divide(fr[0], fr[1]);   /* the lesson's decision: does it end or repeat? (no hint on the card) */
      return ['pick', 'Does ' + fr[0] + '/' + fr[1] + ' end or repeat? {in}', 'Does ' + fr[0] + ' out of ' + fr[1] + ' end, or repeat?', ends ? 1000 : 2000,
        fr[0] + ' ÷ ' + fr[1] + (x.ends ? ': the remainder gets to 0. It ends: ' + x.str + '.' : ': the remainder ' + x.back + ' comes back. It repeats: ' + x.str), ends ? '2' : '1', null, null, 0, ['It ends', 'It repeats']]; }
    if (f === 1) { var q = pick(RF), y = divide(q[0], q[1]), first = y.str.charAt(2);
      return ['pad', q[0] + ' ÷ ' + q[1] + ' repeats. Which digit repeats? {in}', q[0] + ' divided by ' + q[1] + ' repeats. Which digit repeats?', +y.per * 1000,
        q[0] + ' ÷ ' + q[1] + ' = ' + y.str + ' The remainder ' + y.back + ' comes back, so ' + y.per + ' repeats.', first !== y.per ? first : null]; }
    var e = pick(EN), k = e[0] * 1000 / e[1];
    return ['pad', e[0] + '/' + e[1] + ' = {in}', e[0] + ' out of ' + e[1] + ' as a decimal.', k, 'Divide until the remainder is 0: ' + fmt(k) + '.', null]; } });

  /* ---------- the bank's surface (the game asks only these) ---------- */
  var BY = {}; L.forEach(function (l) { BY[l.id] = l; });
  var CH = { c1: 'The Low Locks', c2: 'The Scale House', c3: 'The Cargo Quay', c4: 'The Crane Docks', c5: 'The Market Quay', c6: 'The Snow Locks', c7: 'The Storm Channel' };
  /* plain English for one: "1 tenth", "1 small mark" (never "1 tenths"); a 1 after a point or a digit is left alone */
  function one(t) { return t == null ? t : String(t).replace(/(^|[^\d.\/])1 (tenth|hundredth|thousandth|big mark|small mark|mark|small one|one|dollar bill|dollar|cent|dime|meter)s\b/g, '$11 $2').replace(/(^|[^\d.\/])1 pennies\b/g, '$11 penny'); }
  /* REV-G-HARBOUR-CANAL MUST-D1: in these levels the answer is the water. A typed 'pad' sum becomes a fill: the lock fills to the
     product, sum or percent on a post that fits it (0-1 in tenths/hundredths/thousandths, else 0-3, 0-50, $0-$20, 0-100%). */
  var WATER = { T3: 1, Q2: 1, C1: 1, C2: 1, M1: 1, M2: 1, P2: 1 };
  function fitG(k, t) {
    var pre = /\$\{in\}/.test(t) ? '$' : '', suf = /\{in\}%/.test(t) ? '%' : '', step = k % 10 ? 1 : k % 100 ? 10 : k % 1000 ? 100 : 1000;
    if (pre && step > 10) step = 10;   /* money moves by the cent */
    if (!pre && !suf && k < 1000) return step === 1 ? G3 : step === 10 ? G2 : G1;
    var max = 0, c = [1, 2, 3, 5, 10, 20, 30, 50, 100, 200, 300, 500, 1000, 2000, 3000, 5000];
    for (var j = 0; j < c.length && !max; j++) if (c[j] * 1000 >= k * 1.12 && c[j] * 1000 > k) max = c[j] * 1000;
    if (suf) max = 100000;
    var m = max / 1000, lab = (m % 3 === 0 ? m / 3 : m % 5 === 0 && m >= 5 && String(m)[0] === '5' ? m / 5 : m % 2 === 0 && String(m)[0] === '2' ? m / 4 : m / 5) * 1000;
    if (suf) lab = 20000;
    return { max: max, step: step, lab: lab, tick: lab / 5, pre: pre, suf: suf };
  }
  function item(id, i) {
    var l = BY[id], d = l.items(), g = d[6] || null;
    if (d[0] === 'pad' && WATER[id] && d[3] > 0) { g = fitG(d[3], d[1]); d[0] = 'fill'; d[6] = g; d[7] = null; }
    d[1] = one(d[1]); d[2] = one(d[2]); d[4] = one(d[4]);
    return { lv: id, i: i, kind: d[0], t: d[1], say: d[2], k: d[3], ans: fmt(d[3]), w: d[4], slip: d[5] == null ? null : String(d[5]), g: g, ch: l.ch,
      level: d[7] != null ? d[7] : d[0] === 'pad' || d[0] === 'pick' ? null : d[3], from: d[8] || 0, opts: d[9] || null };   /* level: where the water stands (fill: where it must stand) */
  }
  /* right or wrong: only here (the stage pays only what the judge says). Money answers may be typed $3.5 or 3.50: the value is judged. */
  function judge(it, typed) { var k = toK(typed); return { right: k === it.k, sentK: k, ans: it.ans }; }
  /* the same mistake: his answer matched the item's own slip (the lesson's named mistake), else 'over'/'under' by how much */
  function mistake(it, typed) { var k = toK(typed); if (isNaN(k)) return 'blank';
    if (it.slip != null && k === toK(it.slip)) return 'slip';
    var d = k - it.k; return (d > 0 ? 'over' : 'under') + (Math.abs(d) >= 100 ? 'T' : Math.abs(d) >= 10 ? 'H' : 'K'); }
  window.HARBANK = { levels: L.map(function (l) { return { id: l.id, n: l.n, ch: l.ch, skill: l.skill, name: l.name }; }), level: function (id) { return BY[id]; },
    chapters: CH, item: item, judge: judge, mistake: mistake, fmt: fmt, toK: toK, money: money };
})();
