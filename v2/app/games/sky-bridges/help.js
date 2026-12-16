/* v2/app/games/sky-bridges/help.js: THE SKY BRIDGES 2.0, the words and pictures (window.SKYHELP). It never holds a rule for right or wrong:
   the WHY after a miss is drawn from THE JUDGE's answer (SKYBANK.judge), and "How to do it" never says the answer.
   The steps are the lessons' own words: v2/app/g3-math/times1..times4 and div2 (Grade 3), and the Grade 2 fact strategies (doubles,
   near doubles, make 10, add 9 as 10 less 1, think addition to take away). */
(function () {
  var BLUE = '#2a74c8', GOLD = '#f2b433';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var SIGN = { '+': '+', '+?': '+', '-': '−', '×': '×', '÷': '÷' }, WORD = { '+': 'plus', '+?': 'plus', '-': 'take away', '×': 'times', '÷': 'divided by' };
  function show(it) {
    var a = it.a, b = it.b, op = it.op, s = SIGN[op];
    var b1 = function (n, c) { return '<b style="color:' + c + '">' + n + '</b>'; };
    if (op === '+?') return { html: b1(a, BLUE) + ' ' + s + ' {in} = ' + b, say: a + ' plus what makes ' + b + '?', tag: '' };
    if (op === '+') return { html: b1(a, BLUE) + ' ' + s + ' ' + b1(b, GOLD) + ' = {in}', say: a + ' plus ' + b, tag: '' };
    if (op === '-') return { html: a + ' ' + s + ' ' + b1(b, BLUE) + ' = {in}', say: a + ' take away ' + b, tag: '' };   /* the part he knows is blue, as on the beam */
    return { html: a + ' ' + s + ' ' + b + ' = {in}', say: a + ' ' + WORD[op] + ' ' + b, tag: '' };
  }
  /* the lesson's step for this kind of fact (the "Remember:" line); never the answer */
  function steps(it) {
    var a = it.a, b = it.b, op = it.op, lv = it.lv, lo = Math.min(a, b), hi = Math.max(a, b);
    if (lv === 'C1') return op === '+' ? ['Start at ' + a + '.', 'Count on ' + b + '.'] : ['Taking away ' + b + '? Start at ' + a + '.', 'Count back ' + b + '.'];
    if (op === '+') {
      if (lv === 'A2' || a === b) return ['A double: the same number twice.', 'Double ' + a + '.'];
      if (Math.abs(a - b) === 1) return ['Near doubles: double the smaller number.', 'Double ' + lo + ', then 1 more.'];
      if (lo <= 2) return ['Adding ' + lo + '? Start at ' + hi + '.', 'Count on ' + lo + (lo === 1 ? ' more.' : lo === 0 ? ': nothing more.' : ' more.')];
      if (hi === 9) return ['Adding 9? Add 10, then take 1 away.', hi === a ? b + ' + 10, then 1 less.' : a + ' + 10, then 1 less.'];
      if (hi === 8) return ['Adding 8? Add 10, then take 2 away.', (hi === a ? b : a) + ' + 10, then 2 less.'];
      if (a + b > 10) return ['Make a 10 first.', 'Take from ' + lo + ' to fill ' + hi + ' up to 10.', 'Then add what is left.'];
      return ['Start at the bigger number: ' + hi + '.', 'Count on ' + lo + '.'];
    }
    if (op === '+?') return lv === 'A3' ? ['Make 10: what goes with ' + a + '?', 'Count up from ' + a + ' to 10.'] : ['Count up from ' + a + ' to ' + b + '.', 'How many did you count?'];
    if (op === '-') return ['Think addition: ' + b + ' + ? = ' + a + '.', 'Count up from ' + b + ' to ' + a + '.'];
    if (op === '×') {
      if (it.unit === 10) { var t = a % 10 === 0 && a >= 10 ? a : b, sm = t === a ? b : a;   /* times tens: the small fact, then the tens (g3-math/times5) */
        return ['Small fact first: ' + (t === a ? (a / 10) + ' × ' + b : a + ' × ' + (b / 10)) + '.', 'Then put the 0 on the end.']; }
      if (lv === 'MQ') return hi > 5 ? ['A square: ' + a + ' rows of ' + a + '.', 'Break it apart: 5 × ' + a + ', then ' + (a - 5) + ' × ' + a + ' more.'] : ['A square: ' + a + ' rows of ' + a + '.', 'Count by ' + a + 's, ' + a + ' times.'];
      var n = { M1: lo, M2: 2, M3: (a === 10 || b === 10) ? 10 : 5, M4: 4, M5: 3, M6: 6, M7: 7, M8: 8, M9: 9, M11: 11, M12: 12 }[lv];
      if (n == null && (lv === 'MZ') && hi >= 11) n = hi;
      var other = n == null ? null : (a === n ? b : a), g = a + ' × ' + b + ' is ' + a + (a === 1 ? ' group of ' : ' groups of ') + b + '.';
      if (a === 0 || b === 0) return [a === 0 ? 'Zero groups of anything make nothing.' : 'Groups with nothing in them make nothing.', g];
      if (a === 1 || b === 1) return ['Times 1: the number stays the same.', hi > 10 ? 'One group, so nothing more is added.' : g];
      if (n === 2) return ['Times 2 is a double.', 'Double ' + other + '.'];
      if (n === 10) return ['Times 10 puts a 0 on the end.', 'Write ' + other + ', then the 0.'];
      if (n === 5) return ['Count by 5s, ' + other + ' times.', 'Or: times 10, then half.'];
      if (n === 3) return ['Times 3: a double and one more.', 'Double ' + other + ', then one more ' + other + '.'];
      if (n === 4) return ['Times 4: double, then double again.', 'Double ' + other + '. Double that.'];
      if (n === 6) return ['Times 6: times 3, then double.', '3 × ' + other + ', then double it.'];
      if (n === 7) return ['Times 7: 5 rows and 2 more.', '5 × ' + other + ', plus 2 × ' + other + '.'];
      if (n === 8) return ['Times 8: times 4, then double.', '4 × ' + other + ', then double it.'];
      if (n === 11) return ['Times 11: times 10, plus one more group.', '10 × ' + other + ', then add one more ' + other + '.'];
      if (n === 12) return ['Times 12: times 10, plus 2 groups.', '10 × ' + other + ', then add 2 × ' + other + '.'];
      if (n === 9) return ['Times 9: times 10, less one row.', '10 × ' + other + ', take away one ' + other + '.'];
      if (hi > 5) return ['Hard fact? Break it apart.', 'Break ' + hi + ' into 5 and ' + (hi - 5) + ': 5 × ' + lo + ', then ' + (hi - 5) + ' × ' + lo + ' more.', 'Or turn it around: ' + b + ' × ' + a + '.'];
      return ['Turn it around if it helps: ' + b + ' × ' + a + '.', 'Count by ' + hi + 's, ' + lo + ' times.'];
    }
    if (op === '÷') return ['Divide asks a times question.', a + ' ÷ ' + b + ' asks: ' + b + ' times what is ' + a + '?', 'Count up by ' + b + 's to ' + a + '.'];
    return [''];
  }
  /* a worked example of the same kind, never the fact on the card or its turnaround */
  var EX = { '+': [[6, 7, 'Example: 6 + 7. Double 6 is 12, one more: 13.'], [8, 5, 'Example: 8 + 5. 8 + 2 makes 10, 3 more: 13.'], [9, 4, 'Example: 9 + 4. 9 + 1 makes 10, 3 more: 13.']],
    '+?': [[6, 10, 'Example: 6 + ? = 10. Count up: 7, 8, 9, 10. That is 4.'], [8, 15, 'Example: 8 + ? = 15. Count up: 9 to 10 is 2, 10 to 15 is 5. That is 7.'], [3, 9, 'Example: 3 + ? = 9. Count up: 4, 5, 6, 7, 8, 9. That is 6.']],
    '-': [[12, 9, 'Example: 12 − 9. Count up from 9: 10, 11, 12. That is 3.'], [15, 7, 'Example: 15 − 7. Count up from 7: 3 to 10, 5 more to 15. That is 8.'], [17, 8, 'Example: 17 − 8. Count up from 8: 2 to 10, 7 more to 17. That is 9.']],
    '×': [[4, 7, 'Example: 4 × 7. Double 7 is 14. Double 14 is 28.'], [3, 6, 'Example: 3 × 6. Double 6 is 12, one more 6: 18.'], [7, 8, 'Example: 7 × 8. 5 × 8 is 40, 2 × 8 is 16: 56.']],
    '÷': [[24, 6, 'Example: 24 ÷ 6. Count by 6s: 6, 12, 18, 24. That is 4.'], [35, 5, 'Example: 35 ÷ 5. Count by 5s: 5, 10, 15, 20, 25, 30, 35. That is 7.'], [18, 2, 'Example: 18 ÷ 2. Count by 2s to 18: 9 jumps. That is 9.']] };
  var EXT = [[3, 50, 'Example: 3 × 50. 3 × 5 is 15, then the 0: 150.'], [6, 20, 'Example: 6 × 20. 6 × 2 is 12, then the 0: 120.'], [4, 70, 'Example: 4 × 70. 4 × 7 is 28, then the 0: 280.']];
  /* a level's own example, in its own strategy; k is the number every fact of the level shares (it may be on the card too) */
  var EXL = { 'C1+': { k: 0, ex: [[7, 2, 'Example: 7 + 2. Start at 7, count on: 8, 9.'], [8, 3, 'Example: 8 + 3. Start at 8, count on: 9, 10, 11.'], [5, 1, 'Example: 5 + 1. Start at 5, count on: 6.']] },
    'C1-': { k: 0, ex: [[9, 2, 'Example: 9 − 2. Start at 9, count back: 8, 7.'], [11, 3, 'Example: 11 − 3. Start at 11, count back: 10, 9, 8.'], [6, 1, 'Example: 6 − 1. Start at 6, count back: 5.']] },
    MQ: { k: 0, ex: [[6, 6, 'Example: 6 × 6. 5 × 6 is 30, one more 6: 36.'], [3, 3, 'Example: 3 × 3. Count by 3s: 3, 6, 9.'], [8, 8, 'Example: 8 × 8. 5 × 8 is 40, 3 × 8 is 24: 64.']] },
    M4: { k: 4, ex: [[4, 7, 'Example: 4 × 7. Double 7 is 14. Double 14 is 28.'], [4, 6, 'Example: 4 × 6. Double 6 is 12. Double 12 is 24.']] },
    M5: { k: 3, ex: [[3, 6, 'Example: 3 × 6. Double 6 is 12, one more 6: 18.'], [3, 7, 'Example: 3 × 7. Double 7 is 14, one more 7: 21.']] },
    M11: { k: 11, ex: [[3, 11, 'Example: 3 × 11. 10 × 3 is 30, one more 3: 33.'], [7, 11, 'Example: 7 × 11. 10 × 7 is 70, one more 7: 77.']] },
    M12: { k: 12, ex: [[3, 12, 'Example: 3 × 12. 10 × 3 is 30, 2 × 3 is 6: 36.'], [5, 12, 'Example: 5 × 12. 10 × 5 is 50, 2 × 5 is 10: 60.']] },
    D9: { k: 9, ex: [[36, 9, 'Example: 36 ÷ 9. 9 × 4 is 36. That is 4.'], [63, 9, 'Example: 63 ÷ 9. 9 × 7 is 63. That is 7.']] } };
  function howTo(it) { var own = EXL[it.lv === 'C1' ? 'C1' + (it.op === '-' ? '-' : '+') : it.lv];
    if (own) { var o = own.ex.filter(function (x) { return [x[0], x[1]].every(function (n) { return n === own.k || (n !== it.a && n !== it.b); }); })[0];
      if (o) return { steps: steps(it), example: o[2] }; }
    var s = steps(it), L = it.unit === 10 ? EXT : EX[it.op] || [], e = L.filter(function (x) { return [x[0], x[1]].indexOf(it.a) < 0 && [x[0], x[1]].indexOf(it.b) < 0; })[0];   /* shares no number with the card: not the fact, its turnaround or its family */
    return { steps: s, example: e ? e[2] : '' }; }
  /* the fact said whole, from THE JUDGE's answer */
  function fact(it, r) { var a = it.a, b = it.b, op = it.op;
    if (op === '+') return a + ' + ' + b + ' = ' + r; if (op === '+?') return a + ' + ' + r + ' = ' + b; if (op === '-') return a + ' − ' + b + ' = ' + r;
    if (op === '×') return a + ' × ' + b + ' = ' + r; return a + ' ÷ ' + b + ' = ' + r; }
  function missSay(it, r, sent) {
    var a = it.a, b = it.b, op = it.op, v = Number(sent), how = isFinite(v) && sent !== '' ? (v < Number(r) ? 'Your beam was too short. ' : 'Your beam was too long. ') : '';
    if (op === '+') return how + a + ' blue and ' + b + ' gold make ' + r + '.';
    if (op === '+?') return how + a + ' and ' + r + ' make ' + b + '.';
    if (op === '-') return how + b + ' and ' + r + ' make ' + a + '. So ' + a + ' take away ' + b + ' is ' + r + '.';
    if (op === '×' && it.unit === 10) return how + (a % 10 === 0 && a >= 10 ? (a / 10) + ' tens times ' + b : a + ' times ' + (b / 10) + ' tens') + ' is ' + (Number(r) / 10) + ' tens. ' + fact(it, r) + '.';
    if (op === '×') return how + a + (a === 1 ? ' group of ' : ' groups of ') + b + (a === 1 ? ' makes ' : ' make ') + r + '.';
    return how + b + ' times ' + r + ' is ' + a + '. So ' + a + ' divided by ' + b + ' is ' + r + '.';
  }
  /* the picture: dots in the card's colours (first number blue, second gold); groups for times and divide */
  function dots(rows, R) { var w = 0, h = rows.length * 26 + 8, o = ''; rows.forEach(function (row, j) { var x = 8; row.forEach(function (c, i) { if (i && i % 5 === 0) x += 6; o += '<circle cx="' + (x + 10) + '" cy="' + (j * 26 + 17) + '" r="10" fill="' + c + '" stroke="#3a2a14" stroke-width="1.5"/>'; x += 23; }); w = Math.max(w, x + 6); });
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + Math.min(w, 620) + '" role="img" aria-label="' + esc(R) + '">' + o + '</svg>'; }
  function fill(n, c) { var o = []; for (var i = 0; i < n; i++) o.push(c); return o; }
  function why(it, r) {
    var a = it.a, b = it.b, op = it.op, R = Number(r), rows = [], p;
    if (op === '+') { p = fill(a, BLUE).concat(fill(b, GOLD)); for (var i = 0; i < p.length; i += 10) rows.push(p.slice(i, i + 10)); }
    else if (op === '+?') { p = fill(a, BLUE).concat(fill(R, GOLD)); for (var j = 0; j < p.length; j += 10) rows.push(p.slice(j, j + 10)); }
    else if (op === '-') { p = fill(b, BLUE).concat(fill(R, GOLD)); for (var k = 0; k < p.length; k += 10) rows.push(p.slice(k, k + 10)); }
    else if (op === '×' && it.unit === 10) { var ta = a % 10 === 0 && a >= 10, ra = ta ? a / 10 : a, rb = ta ? b : b / 10;   /* times tens: a dot is a ten, the beam's groups */
      for (var u = 0; u < ra; u++) rows.push(fill(rb, u % 2 ? BLUE : GOLD));
      return '<div class="tly-pair">' + dots(rows, fact(it, r)) + '</div><div class="tly-line">Each dot is 10. ' + esc(fact(it, r)) + '</div>'; }
    else if (op === '×') { for (var m = 0; m < Math.min(a, 12); m++) rows.push(fill(b, m % 2 ? BLUE : GOLD)); }
    else { for (var q = 0; q < Math.min(R, 12); q++) rows.push(fill(b, q % 2 ? BLUE : GOLD)); }
    if (!rows.length || !rows[0].length) return '<div class="tly-line">' + esc(fact(it, r)) + '</div>';
    return '<div class="tly-pair">' + dots(rows, fact(it, r)) + '</div><div class="tly-line">' + esc(fact(it, r)) + '</div>';
  }
  window.SKYHELP = { esc: esc, show: show, howTo: howTo, steps: steps, missSay: missSay, why: why, fact: fact, BLUE: BLUE, GOLD: GOLD };
})();
