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
    return { html: a + ' ' + s + ' ' + b + ' = {in}', say: a + ' ' + WORD[op] + ' ' + b, tag: '' };
  }
  /* the lesson's step for this kind of fact (the "Remember:" line); never the answer */
  function steps(it) {
    var a = it.a, b = it.b, op = it.op, lv = it.lv, lo = Math.min(a, b), hi = Math.max(a, b);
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
      var n = (lv === 'M1' || lv === 'M2' || lv === 'M3' || lv === 'M4' || lv === 'M5' || lv === 'M6' || lv === 'M7' || lv === 'M8' || lv === 'M9') ? { M1: lo, M2: 2, M3: (a === 10 || b === 10) ? 10 : 5, M4: 3, M5: 4, M6: 6, M7: 7, M8: 8, M9: 9 }[lv] : null;
      var other = n == null ? null : (a === n ? b : a), g = a + ' × ' + b + ' is ' + a + ' groups of ' + b + '.';
      if (a === 0 || b === 0) return ['Zero groups is nothing.', g];
      if (a === 1 || b === 1) return ['One group of ' + (a === 1 ? b : a) + ' is just ' + (a === 1 ? b : a) + '.'];
      if (n === 2) return ['Times 2 is a double.', 'Double ' + other + '.'];
      if (n === 10) return ['Times 10 puts a 0 on the end.', other + ' with a 0 on the end.'];
      if (n === 5) return ['Count by 5s, ' + other + ' times.', 'Or: times 10, then half.'];
      if (n === 3) return ['Times 3: a double and one more.', 'Double ' + other + ', then one more ' + other + '.'];
      if (n === 4) return ['Times 4: double, then double again.', 'Double ' + other + '. Double that.'];
      if (n === 6) return ['Times 6: times 3, then double.', '3 × ' + other + ', then double it.'];
      if (n === 7) return ['Times 7: 5 rows and 2 more.', '5 × ' + other + ', plus 2 × ' + other + '.'];
      if (n === 8) return ['Times 8: times 4, then double.', '4 × ' + other + ', then double it.'];
      if (n === 9) return ['Times 9: times 10, less one row.', '10 × ' + other + ', take away one ' + other + '.'];
      return ['Hard fact? Break it apart.', '5 × ' + b + ' first, then ' + (a - 5 > 0 ? (a - 5) + ' × ' + b + ' more.' : 'the rest.'), 'Or turn it around: ' + b + ' × ' + a + '.'];
    }
    if (op === '÷') return ['Divide asks a times question.', a + ' ÷ ' + b + ' asks: ' + b + ' times what is ' + a + '?', 'Count up by ' + b + 's to ' + a + '.'];
    return [''];
  }
  function howTo(it) { var s = steps(it); return { steps: s, example: { '+': 'Example: 6 + 7. Double 6 is 12, one more: 13.', '+?': 'Example: 6 + ? = 10. Count up: 7, 8, 9, 10. That is 4.', '-': 'Example: 12 − 9. Count up from 9: 10, 11, 12. That is 3.', '×': 'Example: 4 × 7. Double 7 is 14. Double 14 is 28.', '÷': 'Example: 24 ÷ 6. Count by 6s: 6, 12, 18, 24. That is 4.' }[it.op] }; }
  /* the fact said whole, from THE JUDGE's answer */
  function fact(it, r) { var a = it.a, b = it.b, op = it.op;
    if (op === '+') return a + ' + ' + b + ' = ' + r; if (op === '+?') return a + ' + ' + r + ' = ' + b; if (op === '-') return a + ' − ' + b + ' = ' + r;
    if (op === '×') return a + ' × ' + b + ' = ' + r; return a + ' ÷ ' + b + ' = ' + r; }
  function missSay(it, r, sent) {
    var a = it.a, b = it.b, op = it.op, v = Number(sent), how = isFinite(v) && sent !== '' ? (v < Number(r) ? 'Your beam was too short. ' : 'Your beam was too long. ') : '';
    if (op === '+') return how + a + ' blue and ' + b + ' gold make ' + r + '.';
    if (op === '+?') return how + a + ' and ' + r + ' make ' + b + '.';
    if (op === '-') return how + b + ' and ' + r + ' make ' + a + '. So ' + a + ' take away ' + b + ' is ' + r + '.';
    if (op === '×') return how + a + ' groups of ' + b + ' make ' + r + '.';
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
    else if (op === '×') { for (var m = 0; m < Math.min(a, 10); m++) rows.push(fill(b, m % 2 ? BLUE : GOLD)); }
    else { for (var q = 0; q < Math.min(R, 10); q++) rows.push(fill(b, q % 2 ? BLUE : GOLD)); }
    if (!rows.length || !rows[0].length) return '<div class="tly-line">' + esc(fact(it, r)) + '</div>';
    return '<div class="tly-pair">' + dots(rows, fact(it, r)) + '</div><div class="tly-line">' + esc(fact(it, r)) + '</div>';
  }
  window.SKYHELP = { esc: esc, show: show, howTo: howTo, steps: steps, missSay: missSay, why: why, fact: fact, BLUE: BLUE, GOLD: GOLD };
})();
