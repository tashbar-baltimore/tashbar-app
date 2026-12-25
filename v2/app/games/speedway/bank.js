/* v2/app/games/speedway/bank.js: SPEEDWAY ARENA, the skill sets (seat ADV-SPEEDWAY, 2026-12-25; GAMES-2-REBUILD.md adventure #15).
   Each racer answers HIS OWN set (a teacher may limit the list with ?sets=add20,times,...). Every question is three gates across the
   road; the two wrong gates are look-alikes, each named by the mistake it stands for:
     add20   sums to 20 crossing ten (8 + 7) and doubles: one off (counted wrong), take away instead of add
     sub20   take away crossing ten (14 - 6): one off, add instead of take away, "small from big" in the ones (14 - 6 -> 12)
     times   facts 2 to 10: one group too many or too few (7 x 8 -> 48 or 63), plus instead of times
     divide  facts to 10 x 10 (56 / 8): one off, take away instead of divide, the divisor itself
     spell   Grade 3-4 words with two real-looking misspellings each (ie / ei, silent letters, double letters, tricky parts);
             no misspelling is itself a word.
   window.SPEEDBANK = { sets, set(id), deal(id, n), again(it), judge(it, i), howTo(it), watch(it), shown(it), words } */
(function () {
  'use strict';
  var R = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var MINUS = '\u2212', TIMES = '\u00d7', DIV = '\u00f7';

  /* the three gates: the answer and two look-alikes, each [value, slip] */
  function gates(ans, cands, fmt) {
    var seen = {}; seen[ans] = 1; var pick = [];
    shuffle(cands.slice()).forEach(function (c) { if (pick.length < 2 && c[0] != null && c[0] >= 0 && !seen[c[0]]) { seen[c[0]] = 1; pick.push(c); } });
    var o = shuffle([{ t: ans, ok: true }].concat(pick.map(function (c) { return { t: c[0], slip: c[1] }; })));
    o.forEach(function (x) { x.s = fmt ? fmt(x.t) : String(x.t); }); return o;
  }
  var MATH = {
    add20: function (k) { var a, b;
      if (k === 'double') { a = R(4, 9); b = a; } else { do { a = R(3, 9); b = R(2, 9); } while (a + b <= 10); }
      var ans = a + b; return { a: a, b: b, ans: ans, q: a + ' + ' + b, say: a + ' plus ' + b,
        opts: gates(ans, k === 'double' ? [[ans + 1, 'off'], [ans - 1, 'off'], [a, 'one']] : [[ans + 1, 'off'], [ans - 1, 'off'], [Math.abs(a - b), 'sub'], [ans + 10, 'ten']]) }; },
    sub20: function (k) { var a, b; do { a = R(11, 18); b = R(3, 9); } while (b <= a - 10 || a - b < 2);
      var ans = a - b, flip = 10 + Math.abs((a - 10) - b); return { a: a, b: b, ans: ans, q: a + ' ' + MINUS + ' ' + b, say: a + ' take away ' + b,
        opts: gates(ans, [[flip, 'flip'], [ans + 1, 'off'], [ans - 1, 'off'], [a + b, 'add']]) }; },
    times: function (k) { var a = R(k === 'hard' ? 6 : 2, k === 'hard' ? 9 : 5), b = R(3, 10); if (Math.random() < 0.5) { var t = a; a = b; b = t; }
      var ans = a * b; return { a: a, b: b, ans: ans, q: a + ' ' + TIMES + ' ' + b, say: a + ' times ' + b,
        opts: gates(ans, [[ans + a, 'next'], [ans - a, 'next'], [ans + b, 'next'], [ans - b, 'next'], [a + b, 'add']]) }; },
    divide: function (k) { var a = R(k === 'hard' ? 6 : 2, k === 'hard' ? 9 : 5), b = R(2, 10), c = a * b;
      return { a: a, b: b, c: c, ans: b, q: c + ' ' + DIV + ' ' + a, say: c + ' divided by ' + a,
        opts: gates(b, [[b + 1, 'off'], [b - 1 || null, 'off'], [c - a, 'sub'], [a === b ? null : a, 'swap']]) }; }
  };
  /* spelling: [the word, two misspellings], by kind */
  var WORDS = {
    ie: [['friend', 'freind', 'frend'], ['believe', 'beleive', 'belive'], ['piece', 'peice', 'pece'], ['receive', 'recieve', 'receve'], ['neighbor', 'nieghbor', 'nighbor'], ['field', 'feild', 'feeld'], ['chief', 'cheif', 'cheef'], ['ceiling', 'cieling', 'seeling']],
    silent: [['knife', 'nife', 'knif'], ['listen', 'lisen', 'lissen'], ['island', 'iland', 'ilend'], ['answer', 'anser', 'ansur'], ['through', 'throuh', 'throgh'], ['thought', 'thougt', 'thout'], ['caught', 'caugt', 'caut'], ['knock', 'knok', 'nok']],
    double: [['tomorrow', 'tommorow', 'tomorow'], ['address', 'adress', 'addres'], ['summer', 'sumer', 'summmer'], ['until', 'untill', 'unntil'], ['always', 'allways', 'alwayss'], ['different', 'diferent', 'differrent'], ['happened', 'hapened', 'happenned'], ['beginning', 'begining', 'beggining']],
    tricky: [['because', 'becuase', 'becaus'], ['beautiful', 'beutiful', 'beautifull'], ['people', 'peeple', 'poeple'], ['February', 'Febuary', 'Febrary'], ['library', 'libary', 'liberry'], ['surprise', 'suprise', 'surprize'], ['favorite', 'favrite', 'faverite'], ['enough', 'enuff', 'enogh']]
  };
  var SETS = [
    { id: 'add20', name: 'Add to 20', grade: 'Grades 1-2', kinds: ['cross', 'double', 'cross'], hard: 'cross' },
    { id: 'sub20', name: 'Take away from 20', grade: 'Grades 1-2', kinds: ['cross'], hard: 'cross' },
    { id: 'times', name: 'Times tables', grade: 'Grade 3', kinds: ['easy', 'hard', 'hard'], hard: 'hard' },
    { id: 'divide', name: 'Division facts', grade: 'Grades 3-4', kinds: ['easy', 'hard', 'hard'], hard: 'hard' },
    { id: 'spell', name: 'Spell it right', grade: 'Grades 3-4', kinds: ['ie', 'silent', 'double', 'tricky'], hard: 'tricky' }
  ];
  function set(id) { return SETS.filter(function (s) { return s.id === id; })[0] || SETS[0]; }
  var used = {};
  function make(id, k) {
    var it;
    if (id === 'spell') { var pool = WORDS[k].filter(function (w) { return !used[w[0]]; }); if (!pool.length) { WORDS[k].forEach(function (w) { delete used[w[0]]; }); pool = WORDS[k]; }
      var w = pool[Math.floor(Math.random() * pool.length)]; used[w[0]] = 1;
      it = { word: w[0], ans: 0, q: 'Spell it right:', say: 'Which is the right way to spell ' + w[0] + '?', opts: shuffle([{ t: w[0], ok: true, s: w[0] }, { t: w[1], slip: k, s: w[1] }, { t: w[2], slip: k, s: w[2] }]) }; }
    else it = MATH[id](k);
    it.set = id; it.k = k; it.ans = it.opts.map(function (o) { return !!o.ok; }).indexOf(true); return it;
  }
  /* n gates for one racer: his set's kinds in turn, harder ones toward the end */
  function deal(id, n) { var S = set(id), out = []; for (var i = 0; i < n; i++) out.push(make(id, i >= n - 2 ? S.hard : S.kinds[i % S.kinds.length])); return out; }
  function again(it) { var x, g = 0; do { x = make(it.set, it.k); g++; } while (x.q === it.q && (x.word || '') === (it.word || '') && g < 30); return x; }

  var WHY = {
    off: 'One off. Count it again carefully.', one: 'That is only one of them. Add both.', sub: 'That is take away. This one is plus.', ten: 'Too big by ten. Check the tens.',
    add: { sub20: 'That is plus. This one is take away.', times: 'That is plus. Times means equal groups.' },
    flip: 'Small from big in the ones? No: take away to 10 first.', next: 'One group too many or too few.',
    swap: 'That is the number you divided by.', ie: 'Check the i and the e.', silent: 'This word has a silent letter.', double: 'Check which letter is doubled.', tricky: 'Say it in parts. Spell each part.'
  };
  function judge(it, i) { var o = it.opts[i]; if (!o) return { ok: false, slip: 'none', why: '' }; if (o.ok) return { ok: true };
    var w = WHY[o.slip]; if (w && typeof w === 'object') w = w[it.set] || w.times; if (it.set === 'divide' && o.slip === 'sub') w = 'That is take away. Divide means how many groups.'; return { ok: false, slip: o.slip, why: w }; }
  function howTo(it) {
    var a = it.a, b = it.b;
    if (it.set === 'add20') { if (it.k === 'double') return ['A double is the same number twice: ' + a + ' and ' + a + '.', 'Count on ' + a + ' from ' + a + '.', a + ' + ' + a + ' = ' + it.ans + '.'];
      var big = Math.max(a, b), small = Math.min(a, b); return ['Start with ' + big + '. How many more make 10? ' + (10 - big) + '.', 'Take ' + (10 - big) + ' from ' + small + '. ' + (small - (10 - big)) + ' is left.', '10 and ' + (small - (10 - big)) + ' make ' + it.ans + '.']; }
    if (it.set === 'sub20') { var t = a - 10; return ['First take away ' + t + ' to get to 10: ' + a + ' ' + MINUS + ' ' + t + ' = 10.', 'You still need to take away ' + (b - t) + ' more.', '10 ' + MINUS + ' ' + (b - t) + ' = ' + it.ans + '.']; }
    if (it.set === 'times') return ['Think of ' + a + ' groups of ' + b + '.', 'Use a fact you know: ' + a + ' ' + TIMES + ' ' + (b - 1) + ' = ' + a * (b - 1) + '.', 'Add one more group of ' + a + ': ' + a * (b - 1) + ' + ' + a + ' = ' + it.ans + '.'];
    if (it.set === 'divide') return [it.c + ' ' + DIV + ' ' + a + ' asks: ' + a + ' times what is ' + it.c + '?', 'Count up by ' + a + 's until you reach ' + it.c + '.', a + ' ' + TIMES + ' ' + b + ' = ' + it.c + ', so the answer is ' + b + '.'];
    return ['Say the word slowly: ' + it.word + '.', { ie: 'Listen for the sound. Which comes first, i or e?', silent: 'Some letters are not heard. Do not drop them.', double: 'Which letter is written twice?', tricky: 'Break it into parts and spell each one.' }[it.k], 'Steer into the spelling with every letter right.'];
  }
  function watch(it) { var h = howTo(it); return [h[0], h[1], 'So I steer into the gate with ' + it.opts[it.ans].s + '.']; }
  function shown(it) { return it.set === 'spell' ? 'Right spelling: ' + it.word + '.' : it.q + ' = ' + it.opts[it.ans].s + '.'; }
  window.SPEEDBANK = { sets: SETS, set: set, deal: deal, again: again, judge: judge, howTo: howTo, watch: watch, shown: shown, words: WORDS };
})();
