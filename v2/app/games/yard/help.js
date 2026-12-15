/* v2/app/games/yard/help.js: the words of The Builders' Yard 2.0: the order card and what is said (show), the choices of the choose kinds,
   the WHY after a miss (the right load drawn place by place), the miss line and "How to do it" (the lesson's own steps).
   1.0's line-edited and reviewed text (src/GameYardUI.html on claude/work-game-G-E5-1), unchanged except that the right answer comes from
   the judge (missSay(it, a), why(it, a)), never worked out here. */
(function () {
  function rnd(n) { return Math.floor(Math.random() * n); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function dig(n) { n = Number(n); return [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10]; }
  var PLACE = ['hundreds', 'tens', 'ones'], ONE = ['hundred', 'ten', 'one'], WORTH = [100, 10, 1];
  var PIECE = ['slab', 'beam', 'block'], PIECES = ['slabs', 'beams', 'blocks'];
  var OPS = { B1: 'build', B2: 'place', B3: 'which', B4: 'has', E1: 'stretch', E2: 'part', E3: 'join', C1: 'cmp', C2: 'order', J1: 'jump', J2: 'jump', J3: 'jump', J4: 'hop' };
  function opOf(lv) { return OPS[lv] || ''; }
  /* numbers in words, for the voice ("nine hundred eighty-seven") */
  var U1 = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var T1 = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function words(n) { n = Number(n); if (n < 20) return U1[n]; if (n < 100) return T1[Math.floor(n / 10)] + (n % 10 ? '-' + U1[n % 10] : '');
    return U1[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + words(n % 100) : ''); }
  function count(n, i) { return n + ' ' + (n === 1 ? ONE[i] : PLACE[i]); }
  function parts(n) { var d = dig(n); return d.map(function (x, i) { return x * WORTH[i]; }).filter(function (x) { return x; }); }
  function partsText(n) { return parts(n).join(' + '); }
  function jumpText(k) { return (k > 0 ? '+' : '-') + Math.abs(k); }
  function stretchChoices(n) {
    var d = dig(n), right = partsText(n), o = [right];
    var add = function (list) { var sum = list.reduce(function (t, x) { return t + x; }, 0), s = list.filter(function (x) { return x; }).join(' + '); if (s && sum !== n && o.indexOf(s) < 0) o.push(s); };   /* a wrong choice never adds up to n (455 = 400 + 5 + 50 is right too) */
    add([d[0], d[1], d[2]]);                                  /* the digits alone: 4 + 4 + 5 */
    add([d[0] * 100, d[1], d[2] * 10]);                      /* tens and ones swapped: 400 + 4 + 50 */
    add([d[0] * 10, d[1] * 100, d[2]]);                      /* hundreds and tens swapped: 40 + 400 + 5 */
    add([d[0] * 100, d[1] * 100, d[2]]);                     /* the tens worth hundreds: 400 + 400 + 5 */
    add([d[0] * 1000, d[1] * 10, d[2]]);                     /* one 0 too many: 4000 + 40 + 5 */
    add([d[0] * 100, d[1] * 10, d[2] * 10]);                 /* the ones worth tens: 400 + 40 + 50 */
    add([d[0] * 10, d[1] * 10, d[2]]);                       /* the hundreds worth tens: 40 + 40 + 5 */
    add([d[0] * 100 + 100, d[1] * 10, d[2]]);                /* one hundred too many */
    return shuffle(o.slice(0, 4));
  }
  function hopChoices(it) {
    var k = Number(it.d[1]) - Number(it.d[0]), s = k > 0 ? 1 : -1, m = Math.abs(k), o = [jumpText(k), jumpText(-k)];
    [100, 10, 1].forEach(function (x) { if (x !== m) o.push(jumpText(s * x)); });
    return shuffle(o);
  }
  function choices(it) {
    var op = opOf(it.lv), d = it.d;
    if (op === 'which') return PLACE.slice();
    if (op === 'has') return [d[2], d[3], d[4]].map(String);
    if (op === 'cmp') return ['<', '>', '='];
    if (op === 'hop') return hopChoices(it);
    if (op === 'stretch') return stretchChoices(d[0]);
    return [];
  }
  function lit(n, p) { return String(n).split('').map(function (c, i) { return i === p ? '<mark class="tly-lit">' + c + '</mark>' : c; }).join(''); }
  function placeWords(d, quiet0) { var ps = [0, 1, 2].map(function (i) { return count(d[i], i); }); if (quiet0) ps = ps.filter(function (x, i) { return d[i]; });
    return ps.length > 2 ? ps.slice(0, -1).join(', ') + ' and ' + ps[ps.length - 1] : ps.join(' and '); }
  function show(it) {
    var op = opOf(it.lv), d = it.d, n = Number(d[0]);
    if (op === 'build') {
      if (d[1]) return { html: '<span class="tly-ear" aria-label="Listen to the order">Listen!</span><small class="yd-quiet">' + words(n) + '</small> {in}', say: 'Build ' + words(n) + '.', tag: 'Spoken order: build what you hear' };
      return { html: 'Build <b>' + n + '</b> {in}', say: 'Build ' + words(n) + '.', tag: 'Order' };
    }
    if (op === 'place') return { html: placeWords(d, !!d[3]) + ' = {in}', say: 'Load ' + placeWords(d, !!d[3]) + '.', tag: 'Load the wagon', long: true };
    if (op === 'which') return { html: 'In <b>' + lit(n, d[1]) + '</b>, the bright ' + String(n).charAt(d[1]) + ' is in which place?{in}', say: 'In ' + words(n) + ', which place is the ' + String(n).charAt(d[1]) + ' in?', tag: 'Which place?', long: true };
    if (op === 'has') return { html: 'Which load has <b>' + d[1] + '</b> in the <b>' + PLACE[d[0]] + '</b>?{in}', say: 'Which load has ' + d[1] + ' in the ' + PLACE[d[0]] + ' place?', tag: 'Find the place', long: true };
    if (op === 'stretch') return { html: 'Stretch <b>' + n + '</b> into its parts.{in}', say: 'Stretch ' + words(n) + ' into hundreds, tens and ones.', tag: 'Stretch it', long: true };
    if (op === 'part') { var ps = String(n).split('').map(function (c, i) { return i === d[1] ? '{in}' : String(Number(c) * WORTH[i]); }).filter(function (x) { return x !== '0'; });
      return { html: '<b>' + n + '</b> = ' + ps.join(' + '), say: words(n) + ' is ' + ps.map(function (x) { return x === '{in}' ? 'what' : words(x); }).join(' plus ') + '?', tag: 'The missing part', long: true }; }
    if (op === 'join') { var js = [d[0] * 100, d[1] * 10, d[2]].filter(function (x) { return x; }); return { html: js.join(' + ') + ' = {in}', say: 'Load ' + js.map(words).join(' plus ') + '.', tag: 'Squeeze it back: load it' }; }
    if (op === 'cmp') return { html: 'Which is bigger: <b>' + d[0] + '</b> or <b>' + d[1] + '</b>?{in}', say: 'Which load is bigger, ' + words(d[0]) + ' or ' + words(d[1]) + '? Or are they the same?', tag: 'Compare the loads' };
    if (op === 'order') return { html: 'Line up the loads, smallest first.{in}', say: 'Tap the loads from smallest to biggest.', tag: 'Line them up', long: true };
    if (op === 'jump') { var k = Number(d[1]); return { html: '<b>' + n + '</b> ' + (k > 0 ? '+' : '−') + ' ' + Math.abs(k) + ' = {in}', say: words(n) + (k > 0 ? ' plus ' : ' minus ') + words(Math.abs(k)) + '?', tag: Math.abs(k) + (k > 0 ? ' more' : ' less') }; }
    if (op === 'hop') return { html: 'The lift went from <b>' + d[0] + '</b> to <b>' + d[1] + '</b>. Which jump?{in}', say: 'The lift went from ' + words(d[0]) + ' to ' + words(d[1]) + '. Which jump was it?', tag: 'Which jump?', long: true };
    return { text: String(d.join(' ')), say: '' };
  }
  function missSay(it, a) {
    var op = opOf(it.lv), d = it.d;
    if (op === 'build' || op === 'place' || op === 'join') return a + ' is ' + placeWords(dig(a)) + '.';
    if (op === 'which') return 'The ' + String(d[0]).charAt(d[1]) + ' is in the ' + a + ' place.';
    if (op === 'has') return a + ' has ' + d[1] + ' in the ' + PLACE[d[0]] + '.';
    if (op === 'stretch') return d[0] + ' is ' + a.replace(/\+/g, 'plus') + '.';
    if (op === 'part') return 'The missing part is ' + a + '.';
    if (op === 'cmp') return d[0] + (a === '<' ? ' is less than ' : a === '>' ? ' is more than ' : ' is the same as ') + d[1] + '.';
    if (op === 'order') return 'Smallest first: ' + a + '.';
    if (op === 'jump') return d[0] + (d[1] > 0 ? ' plus ' : ' minus ') + Math.abs(d[1]) + ' is ' + a + '.';
    if (op === 'hop') return 'It was ' + a.replace(/^[+-]/, '') + (a.charAt(0) === '-' ? ' less.' : ' more.');
    return '';
  }

  /* ---------- How to do it: 2-3 steps for THIS kind, and a worked example on other numbers ---------- */
  var HOW = {
    build: [['Find the hundreds digit. Load that many slabs.', 'Then the tens digit: that many beams.', 'Then the ones digit: that many blocks. Send the load.'], 'Build 352: 3 slabs, 5 beams, 2 blocks.'],
    place: [['Hundreds first: load that many slabs.', 'Then the tens: that many beams. No tens? No beams.', 'Then the ones: that many blocks. Send the load.'], '2 hundreds and 9 ones: 2, then 0 tens, then 9. That is 209.'],
    which: [['Count the places from the right: ones, tens, hundreds.', 'Find the bright digit. Say its place.'], 'In 736, the 3 is in the tens place.'],
    has: [['Look at the place it asks for in each load.', 'Find the load with that digit there. Tap it.'], 'Which has 0 tens? 350, 305, 530: 305 has 0 tens.'],
    stretch: [['Each digit is worth something.', 'Hundreds digit: add two 0s. Tens digit: add one 0. Ones: just the digit.', 'A 0 digit adds nothing. Leave it out.'], '628 = 600 + 20 + 8. And 507 = 500 + 7.'],
    part: [['Look at the digit in the missing place.', 'Load what it is worth. 7 tens? Load 7 beams.', 'A 0 digit is worth 0.'], '573 = 500 + ? + 3. The 7 is in the tens, so ? is 70.'],
    join: [['300 means 3 slabs. Load the hundreds first.', 'Then the tens: 40 means 4 beams.', 'Then the ones: 8 means 8 blocks. Send the load.'], '300 + 40 + 8 = 348. And 500 + 6 = 506.'],
    cmp: [['Look at the hundreds first. More slabs wins.', 'Same hundreds? Look at the tens. Then the ones.', 'Tap the bigger load. Same? Tap The same.'], '418 > 392, because 4 hundreds is more than 3 hundreds.'],
    order: [['Find the load with the fewest hundreds. Tap it first.', 'Same hundreds? Look at the tens, then the ones.', 'Keep going to the biggest.'], '527, 275, 572, 257: first 257, then 275, 527, 572.'],
    jump: [['Which piece moves? A block is 1, a beam 10, a slab 100.', 'More: put one on. Less: take one off.', 'Ten blocks make one beam.', 'One beam breaks into ten blocks.'], '463 + 10 = 473. 295 + 10 = 305. 205 − 10 = 195.'],
    hop: [['Find the digit that changed.', 'Its place tells the size: 1, 10 or 100.', 'Bigger number at the end? It was a plus. Smaller? A minus.'], '624 to 524: the hundreds went down. That was -100.']
  };
  function howTo(it) { var h = HOW[opOf(it.lv)] || HOW.build; return { steps: h[0], example: h[1] }; }
  function loadSvg(n, mark) {
    var d = dig(n), x = 4, s = '', u = 6, g = 1, i, j, k;
    function sq(x0, y0, col) { return '<rect x="' + x0 + '" y="' + y0 + '" width="' + (u - g) + '" height="' + (u - g) + '" fill="' + col + '"/>'; }
    var cols = ['#e7c27d', '#efd6a0', '#f4e4bf'], edge = ['#8a5a1e', '#8a5a1e', '#8a5a1e'], top = 6, H = 10 * u, groups = [];
    for (i = 0; i < d[0]; i++) { var t = ''; for (j = 0; j < 10; j++) for (k = 0; k < 10; k++) t += sq(x + k * u, top + j * u, cols[0]); s += '<g>' + t + '<rect x="' + x + '" y="' + top + '" width="' + (10 * u - g) + '" height="' + (H - g) + '" fill="none" stroke="' + edge[0] + '" stroke-width="1.2"/></g>'; x += 10 * u + 4; }
    groups.push([4, x]); var x1 = x + (d[0] ? 6 : 0); x = x1;
    for (i = 0; i < d[1]; i++) { var b = ''; for (j = 0; j < 10; j++) b += sq(x, top + j * u, cols[1]); s += b + '<rect x="' + x + '" y="' + top + '" width="' + (u - g) + '" height="' + (H - g) + '" fill="none" stroke="' + edge[1] + '" stroke-width="1.2"/>'; x += u + 3; }
    groups.push([x1, x]); var x2 = x + (d[1] ? 6 : 0); x = x2;
    for (i = 0; i < d[2]; i++) { s += sq(x, top + H - u, cols[2]) + '<rect x="' + x + '" y="' + (top + H - u) + '" width="' + (u - g) + '" height="' + (u - g) + '" fill="none" stroke="' + edge[2] + '" stroke-width="1.2"/>'; x += u + 3; }
    groups.push([x2, x]); var w = Math.max(x + 34, 120), lab = '';
    [0, 1, 2].forEach(function (p) { var gx = groups[p], cx = d[p] ? (gx[0] + gx[1]) / 2 : gx[0] + 8, on = mark && mark.indexOf(p) >= 0;
      lab += '<text x="' + cx + '" y="' + (top + H + 15 + (p === 1 ? 17 : 0)) + '" text-anchor="middle" font-size="15" font-weight="' + (on ? 800 : 600) + '" fill="' + (on ? '#b3460c' : '#3a2a14') + '">' + d[p] + ' ' + (d[p] === 1 ? ONE[p] : PLACE[p]) + '</text>'; });
    return '<svg class="tly-why" viewBox="0 0 ' + w + ' ' + (top + H + 40) + '" width="' + Math.min(360, w * 1.15) + '" role="img" aria-label="' + esc(n + ': ' + placeWords(d)) + '">' + s + lab + '</svg>';
  }
  function why(it, a) {
    var op = opOf(it.lv), d = it.d;
    if (op === 'cmp') return '<div class="tly-pair">' + loadSvg(d[0]) + '<b>' + esc(a) + '</b>' + loadSvg(d[1]) + '</div>';
    if (op === 'order') return '<div class="tly-line">' + esc(a) + '</div>';
    if (op === 'jump' || op === 'hop') { var from = Number(d[0]), to = op === 'jump' ? Number(a) : Number(d[1]), ch = [0, 1, 2].filter(function (p) { return dig(from)[p] !== dig(to)[p]; });
      return '<div class="tly-pair">' + loadSvg(from) + '<b>→</b>' + loadSvg(to, ch) + '</div>'; }
    if (op === 'which') return loadSvg(d[0], [d[1]]);
    if (op === 'part') return loadSvg(d[0], [d[1]]);
    if (op === 'has') return loadSvg(Number(a), [d[0]]);
    return loadSvg(op === 'stretch' ? d[0] : Number(a));
  }
  window.YARDHELP = { show: show, missSay: missSay, why: why, howTo: howTo, choices: choices, words: words, dig: dig, esc: esc, shuffle: shuffle, opOf: opOf, loadSvg: loadSvg, PLACE: PLACE, PIECES: PIECES };
})();
