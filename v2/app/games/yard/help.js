/* v2/app/games/yard/help.js: the words of The Builders' Yard 2.0: the order card and what is said (show), the choices of the choose kinds,
   the WHY after a miss (the right load drawn place by place), the miss line and "How to do it" (the lesson's own steps).
   1.0's line-edited and reviewed text (src/GameYardUI.html on claude/work-game-G-E5-1), unchanged except that the right answer comes from
   the judge (missSay(it, a), why(it, a)), never worked out here. */
(function () {
  function rnd(n) { return Math.floor(Math.random() * n); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function dig(n) { n = Number(n); return [Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10]; }   /* hundreds mod 10: The Quarry has thousands */
  var PLACE = ['hundreds', 'tens', 'ones'], ONE = ['hundred', 'ten', 'one'], WORTH = [100, 10, 1];
  var PIECE = ['slab', 'beam', 'block'], PIECES = ['slabs', 'beams', 'blocks'];
  var OPS = { K8: 'has', K9: 'order', K1: 'build', K2: 'build', K3: 'hop', K4: 'jump', K6: 'jump', K7: 'jump', K5: 'jump', A1: 'jump', AW: 'has', R4: 'est', D7: 'sum', W3: 'sum', A2: 'build', A3: 'place', A4: 'stretch', A5: 'join', A6: 'jump', A7: 'cmp', A8: 'jump', A9: 'jump', B1: 'build', B2: 'place', B3: 'which', B4: 'has', E1: 'stretch', E2: 'part', E3: 'join', C1: 'cmp', C2: 'order', J1: 'jump', J2: 'jump', J3: 'jump', J4: 'hop', D1: 'jump', D2: 'jump', D3: 'jump', D4: 'jump', D5: 'hop', D6: 'sum', W1: 'sum', W2: 'sum', Q1: 'build', Q2: 'cmp', Q3: 'jump', Q4: 'jump', Q5: 'sum', Q6: 'sum', Q7: 'sum', Q8: 'sum', Q9: 'sum', X1: 'sum', V1: 'div', V2: 'div', V3: 'div', V4: 'sum', M1: 'big', M2: 'big', M3: 'order', M4: 'big', M5: 'big', M6: 'big', N1: 'big', V5: 'div', V6: 'div', X2: 'big', X3: 'big', Z1: 'big', M7: 'big', G1: 'big', U1: 'sum', U2: 'sum', U3: 'sum', U4: 'sum', R1: 'near', R2: 'near', R3: 'est' };
  function opOf(lv) { return OPS[lv] || ''; }
  /* numbers in words, for the voice ("nine hundred eighty-seven") */
  var U1 = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var T1 = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function words(n) { n = Number(n); if (n < 20) return U1[n]; if (n < 100) return T1[Math.floor(n / 10)] + (n % 10 ? '-' + U1[n % 10] : '');
    if (n >= 1000) return words(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? (n >= 10000 ? ', ' : ' ') + words(n % 1000) : '');   /* to 999,999 (pv5a: 'three hundred five thousand, sixty') */   /* The Quarry, to 9,999 */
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
    if (op === 'which') return PLACE.slice().sort(function () { return Math.random() - .5; });   /* never in the digits' order, so the position does not answer it (YARD-PV-J2, MISTAKES 119) */
    if (op === 'has') return [d[2], d[3], d[4]].map(String);
    if (op === 'cmp') return ['<', '>', '='];
    if (op === 'hop') return hopChoices(it);
    if (op === 'stretch') return stretchChoices(d[0]);
    return [];
  }
  /* U4: the line plot (a plain chart), shown in the work panel above the builder */
  function plot(d) { return '<div class="yd-lpw"><div class="yd-lpt">Screws: one ✕ each</div><div class="yd-lp">' + [0, 1, 2, 3, 4].map(function (i) { return '<div class="yd-lpc"><span class="yd-lpx">' + new Array(Number(d[i + 1]) + 1).join('<i>✕</i>') + '</span><b>' + (i + 2) + '/8</b></div>'; }).join('') + '</div></div>'; }
  function lit(n, p) { return String(n).split('').map(function (c, i) { return i === p ? '<mark class="tly-lit">' + c + '</mark>' : c; }).join(''); }
  function placeWords(d, quiet0) { var ps = [0, 1, 2].map(function (i) { return count(d[i], i); }); if (quiet0) ps = ps.filter(function (x, i) { return d[i]; });
    return ps.length > 2 ? ps.slice(0, -1).join(', ') + ' and ' + ps[ps.length - 1] : ps.join(' and '); }
  function show(it) {
    var op = opOf(it.lv), d = it.d, n = Number(d[0]);
    if (op === 'build') {
      if (d[1]) return { html: '<span class="tly-ear" aria-label="Listen to the order">Listen!</span> {in}', say: 'Build ' + words(n) + '.', tag: 'Spoken order', ear: true,
        quiet: 'Build <b>' + n + '</b> {in}' };   /* YARD-R15: with the sound off he cannot listen, so the order is the number, never the number in words */
      return { html: 'Build <b>' + n + '</b> {in}', say: 'Build ' + words(n) + '.', tag: 'Order' };
    }
    if (op === 'place') return { html: placeWords(d, !!d[3]) + ' = {in}', say: 'Load ' + placeWords(d, !!d[3]) + '.', tag: 'Load the wagon', long: true };
    if (op === 'which') return { html: 'In <b>' + lit(n, d[1]) + '</b>, the bright ' + String(n).charAt(d[1]) + ' is in which place?{in}', say: 'In ' + words(n) + ', which place is the ' + String(n).charAt(d[1]) + ' in?', tag: 'Which place?', long: true };
    if (it.lv === 'K8') return { html: 'Find the wagon with <b>' + d[1] + '</b> blocks.{in}', say: 'Find the wagon with ' + words(d[1]) + ' blocks. Count them.', tag: 'Count and find' };
    if (it.lv === 'AW') { var wv = d[1] * (d[0] === 1 ? 10 : 1); return { html: 'Which load has a <b>' + d[1] + '</b> worth <b>' + wv + '</b>?{in}', say: 'Which load has a ' + words(d[1]) + ' worth ' + words(wv) + '?', tag: 'What is it worth?', long: true }; }
    if (op === 'has') return { html: 'Which load has <b>' + d[1] + '</b> in the <b>' + PLACE[d[0]] + '</b>?{in}', say: 'Which load has ' + d[1] + ' in the ' + PLACE[d[0]] + ' place?', tag: 'Find the place', long: true };
    if (op === 'stretch' && it.lv === 'A4') return { html: 'Write <b>' + n + '</b> as tens plus ones.{in}', say: 'Write ' + words(n) + ' as tens plus ones.', tag: 'Tens plus ones', long: true };   /* Level 1 (tens4): his lesson's own words; "stretch" is taught in Level 2 */
    if (op === 'stretch') return { html: 'Stretch <b>' + n + '</b>: write what each pile is worth.{in}', say: 'Stretch ' + words(n) + '. Write what each pile is worth.', tag: 'Stretch it', long: true };
    if (op === 'part') { var ps = String(n).split('').map(function (c, i) { return i === d[1] ? '{in}' : String(Number(c) * WORTH[i]); }).filter(function (x) { return x !== '0'; });
      return { html: '<span class="yd-eq"><b>' + n + '</b> = ' + ps.join(' + ') + '</span>', say: words(n) + ' is ' + ps.map(function (x) { return x === '{in}' ? 'what' : words(x); }).join(' plus ') + '?', tag: 'The missing part', long: true }; }
    if (op === 'join') { var js = [d[0] * 100, d[1] * 10, d[2]].filter(function (x) { return x; }); return { html: '<span class="yd-eq">' + js.join(' + ') + ' = {in}</span>', say: 'Load ' + js.map(words).join(' plus ') + '.', tag: 'Put it together' }; }
    if (op === 'cmp') return { html: 'Which is bigger: <b>' + fmt(d[0]) + '</b> or <b>' + fmt(d[1]) + '</b>? Or the same?{in}', say: 'Which load is bigger, ' + words(d[0]) + ' or ' + words(d[1]) + '? Or are they the same?', tag: 'Compare the loads' };
    if (op === 'near') { var un = Number(d[2]) - Number(d[1]) === 100 ? 'hundred' : 'ten', rp = un === 'ten' ? 'ones' : 'tens';   /* YARD-R: he builds the rounded number; the rule is on the card, so a halfway number has one answer */
      return { html: 'Round <b>' + d[0] + '</b> to the nearest ' + un + '. <span class="yd-eq"><b>' + d[0] + '</b> → {in}</span><small class="yd-rule">' + (un === 'ten' ? 'Ones' : 'Tens') + ' digit 5 or more? Round up.</small>', say: 'Round ' + words(d[0]) + ' to the nearest ' + un + '. Look at the ' + rp + ' digit. 5 or more? Round up. Then load it.', tag: 'Round it', long: true }; }
    if (it.lv === 'R4') { var b4 = Number(d[1]), u4 = Number(d[2]) === 100 ? 'hundred' : 'ten', q4 = d[0] + ' ' + (b4 < 0 ? '−' : '+') + ' ' + Math.abs(b4);
      return { html: 'Dov says <b>' + q4 + ' = ' + d[3] + '</b>. Is he close? <span class="yd-eq">Round to ' + u4 + 's: ≈ {in}</span>', say: 'Dov says ' + words(d[0]) + (b4 < 0 ? ' minus ' : ' plus ') + words(Math.abs(b4)) + ' is ' + words(d[3]) + '. Is he close? Round each to the nearest ' + u4 + '. Load your estimate.', tag: 'Is it about right?', long: true }; }
    if (op === 'est') { var bb = Number(d[1]), eu = Number(d[2]) === 100 ? 'hundred' : 'ten'; return { html: 'Round each to the nearest <b>' + eu + '</b>. <span class="yd-eq"><b>' + d[0] + ' ' + (bb < 0 ? '−' : '+') + ' ' + Math.abs(bb) + '</b> ≈ {in}</span>', say: 'About how much is ' + words(d[0]) + (bb < 0 ? ' minus ' : ' plus ') + words(Math.abs(bb)) + '? Round each to the nearest ' + eu + '. Then load it.', tag: 'Estimate', long: true }; }
    if (op === 'order') return { html: 'Line up the loads, smallest first.{in}', say: 'Tap the loads from smallest to biggest.', tag: 'Line them up', long: true };
    if (op === 'jump') { var k = Number(d[1]); return { html: '<span class="yd-eq"><b>' + fmt(n) + '</b> ' + (k > 0 ? '+' : '−') + ' ' + fmt(Math.abs(k)) + ' = {in}</span>', say: words(n) + (k > 0 ? ' plus ' : ' minus ') + words(Math.abs(k)) + '?', tag: /^(D|Q4)/.test(it.lv) ? (k > 0 ? 'Add' : 'Take away') : Math.abs(k) + (k > 0 ? ' more' : ' less') }; }
    if (it.lv === 'D5') return { html: '<span class="yd-eq"><b>' + d[0] + '</b> + {in} = <b>' + d[1] + '</b></span>', say: words(d[0]) + ' and what make ' + words(d[1]) + '? Count up: put on pieces until the wagon has ' + words(d[1]) + '.', tag: 'Count up', long: true };
    if (it.lv === 'D6' || it.lv === 'D7') return { html: '<span class="yd-eq"><b>' + d.join(' + ') + '</b> = {in}</span>', say: 'Add ' + words(d[0]) + ', ' + words(d[1]) + ' and ' + words(d[2]) + '. Find a ten first.', tag: 'Three numbers', long: true };
    if (/^(X2|X3|Z1|M7|G1|U1|U2|U3|U4)$/.test(it.lv)) return card5(it.lv, d);
    if (it.lv === 'N1') return { html: '<span class="yd-eq"><b>' + fmt(d[0]) + ' × ' + d[1] + '</b> = {in}</span>', say: 'Multiply ' + words(d[0]) + ' times ' + words(d[1]) + '.', tag: 'Two rows', long: true };
    if (/^M[1-6]$/.test(it.lv)) return bigCard(it.lv, d);
    if (it.lv === 'V4') { var s4 = story4(d); return { html: '<span class="yd-story">' + s4.lines.join(' ') + '</span>{in}', say: s4.lines.join(' '), tag: 'Left over story', long: true }; }
    if (it.lv === 'V1') return { html: 'Share <b>' + d[0] + '</b> blocks into <b>' + d[1] + '</b> equal loads. <span class="yd-eq"><b>' + d[0] + ' ÷ ' + d[1] + '</b></span>', say: 'Share ' + words(d[0]) + ' blocks into ' + words(d[1]) + ' equal loads. How many in each load? How many are left over?', tag: 'Share it', long: true };
    if (op === 'div') return { html: '<span class="yd-eq"><b>' + (it.lv === 'V6' ? fmt(d[0]) : d[0]) + ' ÷ ' + d[1] + '</b> = ? R ?</span>', say: 'Divide ' + words(d[0]) + ' by ' + words(d[1]) + '. What is left over?', tag: it.lv === 'V3' || it.lv === 'V6' ? 'Long division' : it.lv === 'V5' ? 'Divide by 2 digits' : 'Divide', long: true };
    if (it.lv === 'X1') return { html: '<span class="yd-eq"><b>' + xtxt(d) + '</b> = {in}</span>', say: xsay(d), tag: d[0] === 6 ? 'Left to right' : d[0] >= 4 ? 'Two ( )' : '( ) first', long: true };
    if (/^Q[789]$/.test(it.lv)) return { html: '<span class="yd-eq"><b>' + fmt(d[0]) + ' × ' + d[1] + '</b> = {in}</span>', say: words(d[0]) + ' times ' + words(d[1]) + '?', tag: 'Multiply', long: true };
    if (it.lv === 'Q5') return { html: '<span class="yd-eq"><b>' + d[0] + ' × ' + d[1] + '</b> = {in}</span>', say: words(d[0]) + ' times ' + words(d[1]) + '? Start at the ones.', tag: 'Multiply', long: true };
    if (it.lv === 'Q6') { var s2 = story2(d); return { html: '<span class="yd-story">' + s2.lines.join(' ') + '</span>{in}', say: s2.lines.join(' '), tag: 'Two-step order', long: true }; }
    if (op === 'sum') { var st = story(d); return { html: '<span class="yd-story">' + st.lines.join(' ') + '</span>{in}', say: st.lines.join(' '), tag: 'Story', long: true }; }
    if (it.lv === 'K3') return { html: '<b>' + d[0] + '</b> and {in} make <b>10</b>.', say: words(d[0]) + ' and what make ten? Put on blocks to make a beam.', tag: 'Make a beam' };
    if (op === 'hop') return { html: 'Turn <b>' + d[0] + '</b> into <b>' + d[1] + '</b>.{in}', say: 'Turn ' + words(d[0]) + ' into ' + words(d[1]) + '. Which piece moves?', tag: 'Which jump?' };
    return { text: String(d.join(' ')), say: '' };
  }
  /* W1, W2 story orders (word1, word2): d = [kind, a, b, who, what]; every line 8 words or fewer; one number answers it */
  var SNAMES = ['Chaim', 'Avi', 'Dovid', 'Eli', 'Naftali', 'Shmuli'], STHINGS = ['bricks', 'boards', 'stones', 'nails', 'tiles'];
  var SWHY = ['More came: add.', 'Some went away: take away.', 'How many more means compare: take away.', 'He has some. Find the rest: take away.'];
  function story(d) { var n = SNAMES[d[3] % 6], m = SNAMES[(d[3] + 1 + d[4] % 5) % 6] /* never the same boy: 1 + d[4] % 5 is 1 to 5 */, t = STHINGS[d[4] % 5], a = d[1], b = d[2], k = d[0];
    var lines = k === 0 ? [n + ' has ' + a + ' ' + t + '.', 'He gets ' + b + ' more.', 'How many in all?']
      : k === 1 ? [n + ' has ' + a + ' ' + t + '.', 'He uses ' + b + ' to build.', 'How many are left?']
      : k === 2 ? [n + ' has ' + a + ' ' + t + '.', m + ' has ' + b + '.', 'How many more does ' + n + ' have?']
      : [n + ' needs ' + a + ' ' + t + '.', 'He has ' + b + '.', 'How many more does he need?'];
    return { lines: lines, why: SWHY[k] }; }
  /* Q6 two-step story orders (word3): d = [kind, x, y, z, who, what]; every line 8 words or fewer */
  function story2(d) { var n = SNAMES[d[4] % 6], t = STHINGS[d[5] % 5], k = d[0], x = d[1], y = d[2], z = d[3];
    if (k === 0) return { lines: [n + ' loads ' + x + ' rows of ' + y + ' ' + t + '.', 'Then he adds ' + z + ' more ' + t + '.', 'How many ' + t + ' in all?'], why: 'Step 1: ' + x + '\u00a0×\u00a0' + y + '\u00a0=\u00a0' + x * y + '. Step 2: ' + x * y + '\u00a0+\u00a0' + z + '\u00a0=' };
    if (k === 1) return { lines: [n + ' gets ' + x + ' boxes of ' + y + ' ' + t + '.', 'He uses ' + z + ' ' + t + '.', 'How many are left?'], why: 'Step 1: ' + x + '\u00a0×\u00a0' + y + '\u00a0=\u00a0' + x * y + '. Step 2: ' + x * y + '\u00a0−\u00a0' + z + '\u00a0=' };
    if (k === 2) return { lines: [n + ' has ' + x + ' ' + t + '.', 'He gets ' + y + ' more.', z + ' wagons each get the same.', 'How many on each wagon?'], why: 'Step 1: ' + x + '\u00a0+\u00a0' + y + '\u00a0=\u00a0' + (x + y) + '. Step 2: ' + (x + y) + '\u00a0÷\u00a0' + z + '\u00a0=' };
    return { lines: [n + ' needs ' + x + ' ' + t + '.', 'He has ' + y + ' piles of ' + z + '.', 'How many more does he need?'], why: 'Step 1: ' + y + '\u00a0×\u00a0' + z + '\u00a0=\u00a0' + y * z + '. Step 2: ' + x + '\u00a0−\u00a0' + y * z + '\u00a0=' }; }
  /* X1 brackets first (expr5): the expression, its words, and the lesson's own why (walk: the part in ( ) first, then the rest) */
  function xtxt(d) { var k = d[0]; return k === 0 ? d[1] + ' − (' + d[2] + ' + ' + d[3] + ')' : k === 1 ? d[1] + ' × (' + d[2] + ' + ' + d[3] + ')' : k === 2 ? '(' + d[1] + ' − ' + d[2] + ') ÷ ' + d[3]
      : k === 3 ? '(' + d[1] + ' + ' + d[2] + ') × ' + d[3] : k === 4 ? '(' + d[1] + ' × ' + d[2] + ') + (' + d[3] + ' × ' + d[4] + ')' : k === 5 ? '(' + d[1] + ' × ' + d[2] + ') − (' + d[3] + ' × ' + d[4] + ')' : d[1] + ' − ' + d[2] + ' + ' + d[3]; }
  function xsay(d) { return d[0] === 6 ? 'No ( ). Go left to right.' : d[0] >= 4 ? 'Two ( ). Do each one first.' : 'Work it out. The ( ) go first.'; }
  function xwhy(d) { var k = d[0], N = '\u00a0';
    if (k === 0) return 'First ' + d[2] + ' + ' + d[3] + ' = ' + (d[2] + d[3]) + '. Then ' + d[1] + ' − ' + (d[2] + d[3]);
    if (k === 1) return 'First ' + d[2] + ' + ' + d[3] + ' = ' + (d[2] + d[3]) + '. Then ' + d[1] + ' × ' + (d[2] + d[3]);
    if (k === 2) return 'First ' + d[1] + ' − ' + d[2] + ' = ' + (d[1] - d[2]) + '. Then ' + (d[1] - d[2]) + ' ÷ ' + d[3];
    if (k === 3) return 'First ' + d[1] + ' + ' + d[2] + ' = ' + (d[1] + d[2]) + '. Then ' + (d[1] + d[2]) + ' × ' + d[3];
    if (k === 4 || k === 5) return d[1] + ' × ' + d[2] + ' = ' + d[1] * d[2] + '. ' + d[3] + ' × ' + d[4] + ' = ' + d[3] * d[4] + '. ' + d[1] * d[2] + (k === 4 ? ' + ' : ' − ') + d[3] * d[4];
    return 'No ( ), so left to right: ' + d[1] + ' − ' + d[2] + ' = ' + (d[1] - d[2]) + ', then + ' + d[3]; }
  /* V4 what the left over means (word5): every line 8 words or fewer */
  function story4(d) { var a = d[1], b = d[2], n = SNAMES[d[3] % 6];
    var L = [[a + ' boys come to help. A wagon holds ' + b + '.', 'How many wagons are needed?'],
      [a + ' stones must go. A cart holds ' + b + '.', 'How many carts are needed?'],
      ['There are ' + a + ' bricks. A box holds ' + b + '.', 'How many full boxes?'],
      [n + ' has $' + a + '. A hammer costs $' + b + '.', 'How many hammers can he buy?'],
      [a + ' tiles go in stacks of ' + b + '.', 'How many are not in a stack?'],
      [a + ' boys stand in rows of ' + b + '.', 'How many boys are in the short row?']][d[0]];
    return { lines: L[0].split(/(?<=\.) /).concat([L[1]]) }; }
  /* RULES 15 (HoS 2026-12-16: "not like a whole written text"): after a miss, ONE short line (10 words or fewer, tests/yard.js play());
     for column work it names the first column he got wrong (it.sent), else the first carry or trade, then the answer. The steps stay in How to do it. */
  var PLC = ['Ones', 'Tens', 'Hundreds', 'Thousands', 'Ten thousands', 'Hundred thousands'];
  function wrongCol(it, a) { var s = String(it.sent == null ? '' : it.sent).replace(/\D/g, ''), r = String(a).replace(/\D/g, ''); if (!s) return -1;
    for (var i = 0; i < r.length; i++) if (s.charAt(s.length - 1 - i) !== r.charAt(r.length - 1 - i)) return i; return r.length; }
  function shortSay(it, a) {
    var lv = it.lv, op = opOf(lv), d = it.d, N = '\u00a0', E = function (x, o, y, z) { return x + N + o + N + y + N + '=' + N + z; };
    if (lv === 'D5') return 'Count up from ' + d[0] + ' to ' + d[1] + ': ' + String(a).replace('+', '') + '.';
    if (lv === 'D6' || lv === 'D7') { var q = [0, 1, 2], pr = null; q.forEach(function (i) { q.forEach(function (j) { if (!pr && j > i && (d[i] + d[j]) % 10 === 0) pr = [i, j]; }); });
      var rest = [0, 1, 2].filter(function (i) { return i !== pr[0] && i !== pr[1]; })[0]; return E(d[pr[0]], '+', d[pr[1]], d[pr[0]] + d[pr[1]]) + '. ' + E(d[pr[0]] + d[pr[1]], '+', d[rest], a) + '.'; }
    if (lv === 'W1' || lv === 'W2' || lv === 'W3') return ['More came: add.', 'Some went away: take away.', 'How many more: take away.', 'Find the rest: take away.'][d[0]] + ' ' + E(d[1], d[0] === 0 ? '+' : '−', d[2], a) + '.';
    if (op === 'est') { var u2 = Number(d[2]), x = Number(d[0]), y = Math.abs(Number(d[1])), R = function (v) { return Math.floor(v / u2) * u2 + (v % u2 >= u2 / 2 ? u2 : 0); };
      return x + ' is about ' + R(x) + '. ' + y + ' is about ' + R(y) + '. ' + E(R(x), Number(d[1]) < 0 ? '−' : '+', R(y), a) + '.'; }
    if (lv === 'Q5' || lv === 'Q8') { var md = String(d[0]).split('').reverse().map(Number), mb = Number(d[1]), c = 0, steps = [], fc = -1;
      for (var k = 0; k < md.length; k++) { var t = md[k] * mb + c; steps.push(md[k] + N + '×' + N + mb + (c ? N + '+' + N + c : '') + N + '=' + N + t); if (fc < 0 && t >= 10 && k < md.length - 1) fc = k; c = Math.floor(t / 10); }
      var wc = wrongCol(it, a); k = wc >= 0 ? Math.min(wc, md.length - 1) : Math.max(0, fc);
      return PLC[k] + ': ' + steps[k] + '. ' + fmt(a) + '.'; }
    if (lv === 'Q9' || lv === 'N1') { var o1 = Number(d[1]) % 10, t1 = d[1] - o1; return 'Row 1: ' + fmt(d[0] * o1) + '. Row 2: ' + fmt(d[0] * t1) + '. Add: ' + fmt(a) + '.'; }   /* the board's own words (fresh review: '× 1: 3,608' was hard to read) */   /* the two rows with what was multiplied (YARD-CS7 note) */
    if (lv === 'Q6') { var k6 = d[0], x6 = d[1], y6 = d[2], z6 = d[3];
      return k6 === 0 ? E(x6, '×', y6, x6 * y6) + ', then +' + N + z6 + N + '=' + N + a + '.' : k6 === 1 ? E(x6, '×', y6, x6 * y6) + ', then −' + N + z6 + N + '=' + N + a + '.'
        : k6 === 2 ? E(x6, '+', y6, x6 + y6) + ', then ÷' + N + z6 + N + '=' + N + a + '.' : E(y6, '×', z6, y6 * z6) + '. ' + E(x6, '−', y6 * z6, a) + '.'; }
    if (lv === 'X1') { var k1 = d[0];
      if (k1 <= 3) { var br = k1 === 0 || k1 === 1 ? d[2] + d[3] : k1 === 2 ? d[1] - d[2] : d[1] + d[2];
        return '( ) first: ' + br + '. ' + (k1 === 0 ? E(d[1], '−', br, a) : k1 === 1 ? E(d[1], '×', br, a) : k1 === 2 ? E(br, '÷', d[3], a) : E(br, '×', d[3], a)) + '.'; }
      if (k1 <= 5) return 'Each ( ) first: ' + E(d[1] * d[2], k1 === 4 ? '+' : '−', d[3] * d[4], a) + '.';
      return E(d[1], '−', d[2], d[1] - d[2]) + ', then +' + N + d[3] + N + '=' + N + a + '.'; }
    if (lv === 'V4') { var a4 = d[1], b4 = d[2], q4 = Math.floor(a4 / b4), r4 = a4 % b4, k4 = Math.floor(d[0] / 2);
      return q4 + ' R ' + r4 + ': ' + (k4 === 0 ? 'the ' + r4 + ' left need' + (r4 === 1 ? 's' : '') + ' one more. ' : k4 === 1 ? 'only full ones count. ' : 'the left over is the answer. ') + a + '.'; }
    if (op === 'div') { var dv = Number(d[0]), db = Number(d[1]), dq = Math.floor(dv / db), dr = dv % db, ans = dq + (dr ? ' R ' + dr : '');
      if (lv === 'V1' || lv === 'V2') return E(db, '×', dq, db * dq) + (dr ? ', ' + dr + ' left: ' + ans + '.' : '. Nothing is left over: ' + dq + '.');
      if (lv === 'V5') { var B5 = Math.round(db / 10) * 10, g5 = Math.min(9, Math.max(1, Math.floor(dv / B5)));
        return g5 !== dq ? E(db, '×', g5, db * g5) + ': too ' + (g5 > dq ? 'big' : 'small') + '. ' + ans + '.' : db + ' is about ' + B5 + ': try ' + dq + '. ' + ans + '.'; }
      if (lv === 'V6' && /\d0\d|\d0$/.test(String(dq)) && dq % 10 !== 0) { var ds = String(dv), cur = 0, st = false;
        for (var i6 = 0; i6 < ds.length; i6++) { cur = cur * 10 + Number(ds[i6]); if (!st && cur < db) continue; if (st && cur < db) return cur + N + '÷' + N + db + ': none, write 0. Answer: ' + ans + '.'; st = true; cur %= db; } }
      return dq + N + '×' + N + db + (dr ? N + '+' + N + dr : '') + N + '=' + N + fmt(dv) + ': ' + ans + '.'; }
    if (/^(X2|X3|Z1|M7|G1|U1|U2|U3|U4)$/.test(lv)) return short5(lv, d, a);
    if (lv === 'M2') { if (d[0] === 0) { var kk = d[3] - d[2]; return ['One place', 'Two places', 'Three places'][kk - 1] + ' left: ' + fmt(a) + ' times as much.'; } return null; }
    if (lv === 'M4') { var p = d[1], nd = Math.floor(d[0] / Math.pow(10, p - 1)) % 10; return 'Look at the ' + PL1[p - 1] + 's digit, ' + nd + ': round ' + (nd >= 5 ? 'up' : 'down') + '. ' + fmt(a) + '.'; }
    if (lv === 'M5' || lv === 'M6') { var x = String(d[0]).split('').reverse().map(Number), y = String(d[1]).split('').reverse().map(Number), out = [], first = -1, c2 = 0, top = x.slice();
      for (var i = 0; i < x.length; i++) {
        if (lv === 'M5') { var su = x[i] + (y[i] || 0) + c2; out.push(x[i] + N + '+' + N + (y[i] || 0) + (c2 ? N + '+' + N + '1' : '') + N + '=' + N + su); if (first < 0 && su >= 10) first = i; c2 = su >= 10 ? 1 : 0; }
        else { var b = y[i] || 0, pre = ''; if (top[i] < b) { var j = i + 1; while (top[j] === 0) j++; pre = j > i + 1 ? 'trade across zeros. ' : 'trade. '; top[j]--; for (var z = i + 1; z < j; z++) top[z] = 9; top[i] += 10; if (first < 0) first = i; }
          out.push(pre + top[i] + N + '−' + N + b + N + '=' + N + (top[i] - b)); } }
      var w = wrongCol(it, a); i = w >= 0 ? Math.min(w, out.length - 1) : Math.max(0, first);
      return PLC[i] + ': ' + out[i] + '. ' + fmt(a) + '.'; }
    return null; }
  function missSay(it, a) {
    var op = opOf(it.lv), d = it.d, sh = shortSay(it, a); if (sh) return sh;
    if (/^M[1-6]$/.test(it.lv)) return bigWhy(it.lv, d, a);
    if (it.lv === 'N1') { var o1 = d[1] % 10, t1 = d[1] - o1, r1 = d[0] * o1, r2 = d[0] * t1;   /* mul6: row 1, row 2, add */
      return 'Row 1: ' + fmt(d[0]) + '\u00a0×\u00a0' + o1 + '\u00a0=\u00a0' + fmt(r1) + '.\nRow 2: ' + fmt(d[0]) + '\u00a0×\u00a0' + t1 + '\u00a0=\u00a0' + fmt(r2) + '.\nAdd: ' + fmt(r1) + '\u00a0+\u00a0' + fmt(r2) + '\u00a0=\u00a0' + fmt(r1 + r2) + '.'; }
    if (it.lv === 'V5') { var b5 = d[1], a5 = d[0], q5 = Math.floor(a5 / b5), r5 = a5 % b5, B5 = Math.round(b5 / 10) * 10, g5 = Math.min(9, Math.max(1, Math.floor(a5 / B5))), w5 = [b5 + ' is about ' + B5 + '. ' + a5 + ' ÷ ' + B5 + ': try ' + g5 + '.'];   /* div6a: guess with tens, then check */
      if (g5 !== q5) w5.push(b5 + '\u00a0×\u00a0' + g5 + '\u00a0=\u00a0' + b5 * g5 + ': too ' + (g5 > q5 ? 'big' : 'small') + '. Try ' + q5 + '.');
      w5.push('Check: ' + b5 + '\u00a0×\u00a0' + q5 + '\u00a0=\u00a0' + b5 * q5 + '. ' + (r5 ? a5 + '\u00a0−\u00a0' + b5 * q5 + '\u00a0=\u00a0' + r5 + ' left: ' + q5 + ' R ' + r5 + '.' : 'Nothing is left over: ' + q5 + '.'));
      return w5.join('\n'); }
    if (it.lv === 'V6') { var b6 = d[1], ds = String(d[0]), q6 = Math.floor(d[0] / b6), r6 = d[0] % b6, cur = 0, st = [], started = false;   /* div6b: one place at a time; a 0 in the answer is written */
      for (var k6 = 0; k6 < ds.length; k6++) { cur = cur * 10 + Number(ds[k6]); if (!started && cur < b6 && k6 < ds.length - 1) continue;
        var x6 = Math.floor(cur / b6); st.push(x6 ? cur + '\u00a0÷\u00a0' + b6 + '\u00a0=\u00a0' + x6 + (cur - x6 * b6 ? ', ' + (cur - x6 * b6) + ' left.' : '.') : cur + '\u00a0÷\u00a0' + b6 + ': none, write 0.'); started = true; cur -= x6 * b6; }
      st.push(fmt(q6) + (r6 ? ' R ' + r6 : '') + '. Check: ' + fmt(q6) + '\u00a0×\u00a0' + b6 + (r6 ? '\u00a0+\u00a0' + r6 : '') + '\u00a0=\u00a0' + fmt(d[0]) + '.');
      return st.join('\n'); }
    if (it.lv === 'V4') { var a4 = d[1], b4 = d[2], q4 = Math.floor(a4 / b4), r4 = a4 % b4, k4 = Math.floor(d[0] / 2);   /* word5's own why */
      return a4 + '\u00a0÷\u00a0' + b4 + '\u00a0=\u00a0' + q4 + ' R ' + r4 + '. ' + (k4 === 0 ? 'The ' + r4 + ' left still ' + (r4 === 1 ? 'needs' : 'need') + ' a place: ' + q4 + '\u00a0+\u00a01\u00a0=\u00a0' + a + '.' : k4 === 1 ? 'Only full ones count. The ' + r4 + ' left ' + (r4 === 1 ? 'is' : 'are') + ' not enough: ' + a + '.' : 'The question asks what is left: ' + a + '.'); }
    if (op === 'div') { var dq = Math.floor(d[0] / d[1]), dr = d[0] % d[1]; if (!dr) a = dq + ', 0 left over';   /* never 'R 0' in words */   /* each lesson's own why: rem3 (k × q, left over), div5a (b × q, take away), div5b (check by multiplying back) */
      if (it.lv === 'V1') return d[1] + '\u00a0×\u00a0' + dq + '\u00a0=\u00a0' + d[1] * dq + '. ' + dr + ' left over. ' + d[0] + '\u00a0÷\u00a0' + d[1] + '\u00a0=\u00a0' + a + '.';
      if (it.lv === 'V2' && !dr) return d[1] + '\u00a0×\u00a0' + dq + '\u00a0=\u00a0' + d[0] + '. Nothing is left over: ' + dq + '.';   /* REV3 CS4: the 0 said once */
      if (it.lv === 'V2') return d[1] + '\u00a0×\u00a0' + dq + '\u00a0=\u00a0' + d[1] * dq + '. ' + d[0] + '\u00a0−\u00a0' + d[1] * dq + '\u00a0=\u00a0' + dr + ' left. ' + a + '.';
      return d[0] + '\u00a0÷\u00a0' + d[1] + '\u00a0=\u00a0' + a + '. Check: ' + dq + '\u00a0×\u00a0' + d[1] + (dr ? '\u00a0+\u00a0' + dr : '') + '\u00a0=\u00a0' + d[0] + '.'; }
    if (it.lv === 'Q7') { var z0 = 0, ua = Number(d[0]), ub = Number(d[1]); while (ua % 10 === 0) { ua /= 10; z0++; } while (ub % 10 === 0) { ub /= 10; z0++; }   /* mul5a: the fact, then the zeros */
      return ua + '\u00a0×\u00a0' + ub + '\u00a0=\u00a0' + ua * ub + '. ' + ua * ub + ' ' + (['tens', 'hundreds', 'thousands', 'ten thousands'][z0 - 1]) + ' = ' + a + '.'; }   /* the lesson's words: 16 tens = 160 (YARD-CS3 review) */
    if (it.lv === 'Q9') { var r1 = Number(d[1]) % 10, r2 = Number(d[1]) - r1;   /* mul5c: row 1, row 2, add */
      return 'Row 1: ' + d[0] + '\u00a0×\u00a0' + r1 + '\u00a0=\u00a0' + d[0] * r1 + '. Row 2: ' + d[0] + '\u00a0×\u00a0' + r2 + '\u00a0=\u00a0' + d[0] * r2 + '. Add: ' + a + '.'; }
    if (it.lv === 'X1') return xwhy(d) + ' = ' + a + '.';
    if (it.lv === 'Q4') { var qa = Number(d[0]), qb = Math.abs(Number(d[1])), pl = ['ones', 'tens', 'hundreds'], hit = [];
      for (var qi = 0; qi < 3; qi++) { var xa = Math.floor(qa / Math.pow(10, qi)) % 10, xb = Math.floor(qb / Math.pow(10, qi)) % 10, cin = 0;
        if (Number(d[1]) > 0) { var lo = qa % Math.pow(10, qi), lb = qb % Math.pow(10, qi); cin = lo + lb >= Math.pow(10, qi) && qi ? 1 : 0; if (xa + xb + cin > 9) hit.push(pl[qi]); }
        else { var la = qa % Math.pow(10, qi), lbb = qb % Math.pow(10, qi); cin = la < lbb && qi ? 1 : 0; if (xa - cin < xb) hit.push(pl[qi]); } }
      var up = { ones: 'ten', tens: 'hundred', hundreds: 'thousand' };   /* the lesson's own words: trade 10 for 1 up, break 1 into 10 down (fresh review: one word, not carry and trade) */
      return (hit.length ? hit.map(function (p) { return Number(d[1]) > 0 ? 'Trade 10 ' + p + ' for 1 ' + up[p] + '.' : 'Break 1 ' + up[p] + ' into 10 ' + p + '.'; }).join(' ') + ' ' : '') + qa + (Number(d[1]) > 0 ? '\u00a0+\u00a0' : '\u00a0−\u00a0') + qb + '\u00a0=\u00a0' + a + '.'; }
    if (op === 'build' || op === 'place' || op === 'join') { var th = Math.floor(Number(a) / 1000), rest = Number(a) % 1000;   /* The Quarry: the thousands first */
      return a + ' is ' + (th ? th + ' thousand' + (th > 1 ? 's' : '') + (rest ? ', ' : '') : '') + (rest || !th ? placeWords(dig(a), true) : '') + '.'; }
    if (op === 'which') return 'The ' + String(d[0]).charAt(d[1]) + ' is in the ' + a + ' place.';
    if (it.lv === 'K8') return 'Count each block once. This wagon has ' + a + '.';
    if (it.lv === 'AW') return 'In ' + a + ', the ' + d[1] + ' is worth ' + d[1] * (d[0] === 1 ? 10 : 1) + '.';
    if (op === 'has') return a + ' has ' + d[1] + ' in the ' + PLACE[d[0]] + '.';
    if (op === 'stretch') return d[0] + ' = ' + a + '.';
    if (op === 'part') return 'The missing part is ' + a + '.';
    if (op === 'cmp') return fmt(d[0]) + (a === '<' ? ' is less than ' : a === '>' ? ' is more than ' : ' is the same as ') + fmt(d[1]) + '.';
    if (op === 'order') return 'Smallest first: ' + a + '.';
    if (op === 'near') { var lo = Number(d[1]), hi = Number(d[2]), v = Number(d[0]), hu = hi - lo === 100, dg = hu ? Math.floor(v / 10) % 10 : v % 10;   /* YARD-R: the same rule as the card */
      return v + ': the ' + (hu ? 'tens' : 'ones') + ' digit is ' + dg + '. Round ' + (dg >= 5 ? 'up' : 'down') + ': ' + a + '.'; }
    if (op === 'est') { var u2 = Number(d[2]), x = Number(d[0]), y = Math.abs(Number(d[1])), rx = Math.floor(x / u2) * u2 + (x % u2 >= u2 / 2 ? u2 : 0), ry = Math.floor(y / u2) * u2 + (y % u2 >= u2 / 2 ? u2 : 0);
      return x + ' is about ' + rx + '. ' + y + ' is about ' + ry + '. ' + rx + (Number(d[1]) < 0 ? '\u00a0−\u00a0' : '\u00a0+\u00a0') + ry + '\u00a0=\u00a0' + a + '.'; }   /* the equation never breaks */
    if (op === 'jump') return d[0] + (d[1] > 0 ? ' plus ' : ' minus ') + Math.abs(d[1]) + ' is ' + a + '.';
    if (it.lv === 'D5') { var f = Number(d[0]), to = Number(d[1]), t = Math.ceil(f / 10) * 10, e = Math.floor(to / 10) * 10, ps = [t - f].concat(e > t ? [e - t] : []).concat(to > e ? [to - e] : []);   /* the lesson's own count-up (g2-math/add2 why) */
      return f + ' to ' + t + ' is ' + (t - f) + '.' + (e > t ? ' ' + t + ' to ' + e + ' is ' + (e - t) + '.' : '') + (to > e ? ' ' + e + ' to ' + to + ' is ' + (to - e) + '.' : '') + ' ' + ps.join('\u00a0+\u00a0') + '\u00a0=\u00a0' + (to - f) + '.'; }
    if (it.lv === 'D6' || it.lv === 'D7') { var q = [0, 1, 2], pr = null; q.forEach(function (i) { q.forEach(function (j) { if (!pr && j > i && (d[i] + d[j]) % 10 === 0) pr = [i, j]; }); });
      var x = d[pr[0]], y = d[pr[1]], z = d[3 - pr[0] - pr[1]];
      return (x % 10) + ' + ' + (y % 10) + ' make a ten. ' + x + '\u00a0+\u00a0' + y + '\u00a0=\u00a0' + (x + y) + '. ' + (x + y) + '\u00a0+\u00a0' + z + '\u00a0=\u00a0' + a + '.'; }
    if (it.lv === 'Q5' || it.lv === 'Q8') { var md = String(d[0]).split('').map(Number), mb = Number(d[1]), mc = 0, mo = [];   /* the lesson's column way (g3-math/mul3 cwhy) */
      for (var mk = md.length - 1; mk >= 0; mk--) { var mt = md[mk] * mb + mc; mo.push(md[mk] + '\u00a0×\u00a0' + mb + (mc ? '\u00a0+\u00a0' + mc : '') + '\u00a0=\u00a0' + mt + (mk ? (mt >= 10 ? ': write ' + mt % 10 + ', carry\u00a0' + Math.floor(mt / 10) + '.' : ': write ' + mt + '.') : '.')); mc = Math.floor(mt / 10); }
      return mo.join('\n') + '\n' + a + '.'; }   /* one step a line (YARD-CS3 review) */
    if (it.lv === 'Q6') return story2(d).why + ' ' + a + '.';
    if (op === 'sum') { var sw = story(d); return sw.why + ' ' + d[1] + (d[0] === 0 ? '\u00a0+\u00a0' : '\u00a0−\u00a0') + d[2] + '\u00a0=\u00a0' + a + '.'; }
    if (it.lv === 'K3') return d[0] + ' and ' + (d[1] - d[0]) + ' make 10.';
    if (op === 'hop') return d[0] + ' into ' + d[1] + ' is ' + a + '.';
    return '';
  }

  /* ---------- How to do it: 2-3 steps for THIS kind, and a worked example on other numbers ---------- */
  var HOW = {   /* every sentence 8 words or fewer (YARD-1 review 2) */
    build: [['Hundreds digit: load that many slabs.', 'Tens digit: that many beams.', 'Ones digit: that many blocks. Send it.'], 'Build 352: 3 slabs, 5 beams, 2 blocks.'],
    place: [['Hundreds first: that many slabs.', 'Then tens: beams. No tens? No beams.', 'Then ones: blocks. Send the load.'], '2 hundreds and 9 ones: 2, 0, 9. That is 209.'],
    which: [['From the right: ones, tens, hundreds.', 'Find the bright digit. Say its place.'], 'In 736, the 3 is in the tens.'],
    has: [['Look at that place in each load.', 'Find the right digit there. Tap it.'], 'Which has 0 tens? 350, 305, 530: 305.'],
    stretch: [['A slab is 100. 3 slabs: type 300.', 'A beam is 10. 4 beams: type 40.', 'Blocks are ones. 5 blocks: type 5.', 'No pieces in a pile? Type 0.'], '628 = 600 + 20 + 8.'],
    part: [['Look at the digit in the missing place.', 'Load what it is worth. 7 tens? 7 beams.', 'A 0 digit is worth 0.'], '573 = 500 + ? + 3. So ? is 70.'],
    join: [['300 means 3 slabs. Hundreds first.', 'Then tens: 40 means 4 beams.', 'Then ones: 8 means 8 blocks. Send it.'], '300 + 40 + 8 = 348. 500 + 6 = 506.'],
    cmp: [['Hundreds first. More slabs is bigger.', 'Same hundreds? Look at the tens. Then ones.', 'Tap the bigger load. Same? Tap The same.'], '418 > 392: 4 hundreds is more than 3 hundreds.'],
    order: [['Fewest slabs first. Tap that load.', 'Same slabs? Look at the beams, then blocks.', 'Keep going to the biggest.'], '527, 275, 572, 257: 257, 275, 527, 572.'],
    jump: [['Which piece moves? Block 1, beam 10, slab 100.', 'More: put one on. Less: take one off.', 'Ten blocks make one beam.', 'One beam breaks into ten blocks.'], '463 + 10 = 473. 295 + 10 = 305.'],
    hop: [['Find the digit that changed.', 'Its place says the piece: block, beam, slab.', 'Bigger? Put one on. Smaller? Take one off.'], '624 into 524: take off one slab. -100.']
  };
  var HOWR = {   /* The Quarry's rounding levels (est1, est2) */
    near: [['Look at the ones digit.', '0 to 4: round down. 5 to 9: round up.', 'Load that number.'], '386: the ones digit is 6. Round up: 390.'],
    near100: [['Look at the tens digit.', '0 to 4: round down. 5 to 9: round up.', 'Load that number.'], '736: the tens digit is 3. Round down: 700.'],
    est: [['Round the first number.', 'Round the second number.', 'Add or take away. Load it.'], '312 + 489: 300 + 500 = 800.']
  };
  var HOWQ = {   /* The Quarry (to 9,999): the cube is a thousand */
    build: [['Thousands digit: that many cubes.', 'Then slabs, beams, blocks.', 'A zero? None of that piece.'], 'Build 3,045: 3 cubes, 0 slabs, 4 beams, 5 blocks.'],
    cmp: [['Thousands first. More cubes is bigger.', 'Same cubes? Look at the slabs.', 'Then beams, then blocks.'], '4,120 > 3,980: 4 thousands is more than 3 thousands.'],
    jump: [['Which piece moves? Cube 1000, slab 100.', 'More: put one on. Less: take one off.', 'Ten slabs make a cube. A cube breaks into ten slabs.'], '2,950 + 100 = 3,050. 6,400 − 1000 = 5,400.']
  };
  /* The Big Numbers, M1-M6 (g4-math pv5a-d, add5, sub5): each card, miss line and How to do it in the lesson's own words */
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  var PL = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands'], PL1 = ['one', 'ten', 'hundred', 'thousand', 'ten thousand', 'hundred thousand'];
  function hl(n, at) { var c = fmt(n).split(''), k = -1; return c.map(function (x) { if (x === ',') return x; k++; return at.indexOf(k) >= 0 ? '<mark class="tly-lit">' + x + '</mark>' : x; }).join(''); }
  function bigCard(lv, d) {
    if (lv === 'M1') return { html: 'Write it in digits: <b>' + words(d[0]) + '</b> {in}', say: 'Write it in digits. ' + cap(words(d[0])) + '.', tag: 'Write the number', long: true };
    if (lv === 'M2') { var c = String(d[1]);
      if (d[0] === 0) return { html: 'In <b>' + hl(d[1], [d[2], d[3]]) + '</b>, the first bright ' + c.charAt(d[2]) + ' is worth how many times the second?{in}', say: 'In ' + words(d[1]) + ', the first bright ' + c.charAt(d[2]) + ' is worth how many times the second?', tag: '10 times the next', long: true };
      if (d[0] === 1) return { html: '10 times as much as <b>' + fmt(d[1]) + '</b> = {in}', say: 'What is ten times as much as ' + words(d[1]) + '?', tag: '10 times as much', long: true };
      return { html: 'In <b>' + hl(d[1], [d[2]]) + '</b>, what is the bright ' + c.charAt(d[2]) + ' worth?{in}', say: 'In ' + words(d[1]) + ', what is the bright ' + c.charAt(d[2]) + ' worth?', tag: 'What is it worth?', long: true }; }
    if (lv === 'M4') return { html: 'Round <b>' + fmt(d[0]) + '</b> to the nearest ' + PL1[d[1]] + '. {in}<small class="yd-rule">Look one place right. 5 or more? Round up.</small>', say: 'Round ' + words(d[0]) + ' to the nearest ' + PL1[d[1]] + '.', tag: 'Round it', long: true };
    var sg = lv === 'M5' ? ' + ' : ' − ';
    return { html: '<span class="yd-eq"><b>' + fmt(d[0]) + sg + fmt(d[1]) + '</b> = {in}</span>', say: (lv === 'M5' ? 'Add in columns, ones first. ' + cap(words(d[0])) + ' plus ' : 'Subtract in columns, ones first. ' + cap(words(d[0])) + ' minus ') + words(d[1]) + '.', tag: lv === 'M5' ? 'Add in columns' : 'Take away in columns', long: true };
  }
  /* X2, X3, Z1, M7, G1 (g5-math expr6, ord6, eq6, pv6a; g6-math gcf7) */
  var SUP = { 2: '²', 3: '³', 4: '⁴', 6: '⁶' }, POW = { 2: '100', 3: '1,000', 4: '10,000', 6: '1,000,000' };
  function bw(n) { var g = [Math.floor(n / 1e9), Math.floor(n / 1e6) % 1000, Math.floor(n / 1e3) % 1000, n % 1000], nm = [' billion', ' million', ' thousand', ''], o = [];
    g.forEach(function (x, i) { if (x) o.push(words(x) + nm[i]); }); return o.join(', '); }
  function xp(d) { var k = d[0];   /* the ord6 expression as shown */
    return k === 0 ? d[1] + ' + ' + d[2] + ' × ' + d[3] : k === 1 ? d[1] + ' ÷ ' + d[2] + ' × ' + d[3] : k === 2 ? d[1] + ' × [' + d[2] + ' + (' + d[3] + ' − ' + d[4] + ')]'
      : k === 3 ? '(' + d[1] + ' + ' + d[2] + ') ÷ ' + d[3] + ' − ' + d[4] : k === 4 ? d[1] + ' − ' + d[2] + ' ÷ ' + d[3] + ' × ' + d[4] : d[1] + ' × ' + d[2] + ' − ' + d[3] + ' × ' + d[4]; }
  var UN = [['foot', 'feet', 'inch', 'inches', 12], ['pound', 'pounds', 'ounce', 'ounces', 16], ['yard', 'yards', 'foot', 'feet', 3], ['gallon', 'gallons', 'quart', 'quarts', 4], ['hour', 'hours', 'minute', 'minutes', 60], ['meter', 'meters', 'centimeter', 'centimeters', 100], ['kilogram', 'kilograms', 'gram', 'grams', 1000]];
  var UTHING = ['A beam is', 'A sack of nails weighs', 'A rope is', 'The water barrel holds', 'The job takes', 'A pipe is', 'A stone weighs'], ULONG = [' long', '', ' long', '', '', ' long', ''];
  function card5(lv, d) { var k = d[0], TW = { 2: 'Twice', 3: 'Three times', 4: 'Four times' };
    if (lv === 'X2') { if (k === 0) return { html: 'Work it out: <b>' + TW[d[3]].toLowerCase() + ' the sum of ' + d[1] + ' and ' + d[2] + '</b> = {in}', say: TW[d[3]] + ' the sum of ' + d[1] + ' and ' + d[2] + '. What is it?', tag: 'Words in, expression out', long: true };
      if (k === 1) return { html: 'Work it out: <b>' + d[3] + ' less than the product of ' + d[1] + ' and ' + d[2] + '</b> = {in}', say: d[3] + ' less than the product of ' + d[1] + ' and ' + d[2] + '. What is it?', tag: 'Words in, expression out', long: true };
      var S = d[1] + d[2], e2 = k === 2 ? d[3] + ' × (' + d[1] + ' + ' + d[2] + ')' : '(' + d[1] + ' + ' + d[2] + ') + ' + d[3];
      return { html: 'Order 1: <span class="yd-eq"><b>' + d[1] + ' + ' + d[2] + ' = ' + S + '</b></span><br>Order 2: <span class="yd-eq"><b>' + e2 + '</b> = {in}</span><small class="yd-rule">Do not work it out again. Compare it to order 1.</small>', say: 'Order 1 was ' + S + '. So what is order 2? Compare it to order 1.', tag: 'Read it, do not work it', long: true }; }
    if (lv === 'U1') { if (k === 0) return { html: 'A crate is <b>' + d[1] + '</b> long, <b>' + d[2] + '</b> wide and <b>' + d[3] + '</b> high. How many cubes fill it?{in}', say: 'A crate is ' + d[1] + ' long, ' + d[2] + ' wide and ' + d[3] + ' high. How many cubes fill it?', tag: 'Volume', long: true };
      if (k === 1) return { html: 'One layer has <b>' + d[1] * d[2] + '</b> cubes. There are <b>' + d[3] + '</b> layers. How many cubes?{in}', say: 'One layer has ' + d[1] * d[2] + ' cubes. There are ' + d[3] + ' layers. How many cubes?', tag: 'Volume', long: true };
      return { html: 'A crate holds <b>' + d[1] * d[2] * d[3] + '</b> cubes. Its bottom is <b>' + d[1] + '</b> by <b>' + d[2] + '</b>. How high is it?{in}', say: 'A crate holds ' + d[1] * d[2] * d[3] + ' cubes. Its bottom is ' + d[1] + ' by ' + d[2] + '. How high is it?', tag: 'Volume back', long: true }; }
    if (lv === 'U2') { var rw = k === 0 ? 'add ' + d[1] : k === 1 ? 'times ' + d[1] : 'take away ' + d[1], f = function (x) { return k === 0 ? x + d[1] : k === 1 ? x * d[1] : x - d[1]; }, xs = k === 2 ? [d[1] + 1, d[1] + 2, d[1] + 3] : [1, 2, 3];
      return { html: 'Rule: <b>' + rw + '</b>. <span class="yd-eq">' + xs.map(function (x) { return '(' + x + ', ' + f(x) + ')'; }).join(' ') + '</span><br>When x is <b>' + d[2] + '</b>, y = {in}', say: 'The rule is ' + rw + '. When x is ' + d[2] + ', what is y?', tag: 'Points from a rule', long: true }; }
    if (lv === 'U4') {
      var mk = (Number(d[6]) + 2) + '/8', q = k === 0 ? ['How many screws are ' + mk + ' inch?', 'How many screws are ' + mk + ' of an inch?'] : k === 1 ? ['Put all the screws end to end. How many eighths?', 'Put all the screws end to end. How many eighths of an inch?'] : k === 2 ? ['Longest take away shortest: how many eighths?', 'The longest screw take away the shortest. How many eighths?'] : ['How many screws are longer than 4/8 inch?', 'How many screws are longer than four eighths of an inch?'];
      return { html: q[0] + '{in}', say: 'Each X is one screw. ' + q[1], tag: 'Line plot', long: true }; }
    if (lv === 'U3') { var U = UN[d[1]];
      return k === 0 ? { html: UTHING[d[1]] + ' <b>' + d[2] + ' ' + U[1] + '</b>' + ULONG[d[1]] + '. How many ' + U[3] + '?{in}<small class="yd-rule">1 ' + U[0] + ' = ' + fmt(U[4]) + ' ' + U[3] + '</small>', say: UTHING[d[1]] + ' ' + d[2] + ' ' + U[1] + ULONG[d[1]] + '. How many ' + U[3] + '?', tag: 'Big to small', long: true }
        : { html: UTHING[d[1]] + ' <b>' + fmt(d[2] * U[4]) + ' ' + U[3] + '</b>' + ULONG[d[1]] + '. How many ' + U[1] + '?{in}<small class="yd-rule">1 ' + U[0] + ' = ' + fmt(U[4]) + ' ' + U[3] + '</small>', say: UTHING[d[1]] + ' ' + d[2] * U[4] + ' ' + U[3] + ULONG[d[1]] + '. How many ' + U[1] + '?', tag: 'Small to big', long: true }; }
    if (lv === 'X3') return { html: '<span class="yd-eq"><b>' + xp(d) + '</b> = {in}</span>', say: 'Work it out in the right order: the ( ) first, then times and divide, then plus and minus.', tag: 'Right order', long: true };
    if (lv === 'Z1') { var eq = k === 0 ? 'n − ' + d[1] + ' = ' + d[2] : k === 1 ? d[1] + ' + n = ' + d[2] : k === 2 ? d[1] + ' × n = ' + d[2] : 'n ÷ ' + d[1] + ' = ' + d[2];
      return { html: 'Find n. <span class="yd-eq"><b>' + eq + '</b></span><br>So n = {in}', say: 'Find n in ' + eq.replace('n', 'n') + '.', tag: 'Find the letter', long: true }; }
    if (lv === 'M7') { if (k === 2) return { html: 'Write it in digits: <b>' + bw(d[1]) + '</b> {in}', say: 'Write it in digits. ' + cap(bw(d[1])) + '.', tag: 'Billions', long: true };
      return { html: '<span class="yd-eq"><b>' + fmt(d[1]) + ' ' + (k === 0 ? '×' : '÷') + ' 10<sup>' + d[2] + '</sup></b> = {in}</span>', say: 'What is ' + bw(d[1]) + (k === 0 ? ' times ' : ' divided by ') + 'ten to the ' + ['', '', 'second', 'third', 'fourth', '', 'sixth'][d[2]] + '?', tag: 'Powers of ten', long: true }; }
    return { html: 'The <b>' + (k === 0 ? 'GCF' : 'LCM') + '</b> of <b>' + d[1] + '</b> and <b>' + d[2] + '</b> = {in}<small class="yd-rule">' + (k === 0 ? 'GCF: the biggest number that goes into both.' : 'LCM: the smallest number both count to.') + '</small>', say: 'What is the ' + (k === 0 ? 'greatest common factor' : 'least common multiple') + ' of ' + d[1] + ' and ' + d[2] + '?', tag: k === 0 ? 'GCF' : 'LCM', long: true };
  }
  function short5(lv, d, a) { var k = d[0], N = '\u00a0', E = function (x, o, y, z) { return x + N + o + N + y + N + '=' + N + z; };
    if (lv === 'U1') { var ly = d[1] * d[2]; return k === 2 ? 'Bottom: ' + ly + ' cubes. ' + E(ly * d[3], '÷', ly, a) + '.' : k === 1 ? E(ly + ' cubes', '×', d[3] + ' layers', a) + '.' : 'Layer ' + E(d[1], '×', d[2], ly) + '. ×' + N + d[3] + ' layers: ' + a + '.'; }
    if (lv === 'U2') return 'Rule: ' + (k === 0 ? 'add ' : k === 1 ? 'times ' : 'take away ') + d[1] + '. ' + E(d[2], k === 0 ? '+' : k === 1 ? '×' : '−', d[1], a) + '.';
    if (lv === 'U4') { var c4 = [1, 2, 3, 4, 5].map(function (i) { return Number(d[i]); }), on4 = [0, 1, 2, 3, 4].filter(function (i) { return c4[i]; });
      return k === 0 ? 'Count the ✕ over ' + (Number(d[6]) + 2) + '/8: ' + a + '.' : k === 1 ? c4.map(function (x, i) { return x ? x + '×' + (i + 2) : ''; }).filter(Boolean).join(' + ') + ' = ' + a + ' eighths.' : k === 2 ? (on4[on4.length - 1] + 2) + '/8 − ' + (on4[0] + 2) + '/8 = ' + a + '/8.' : '5/8 and 6/8 are longer: ' + c4[3] + ' + ' + c4[4] + ' = ' + a + '.'; }
    if (lv === 'U3') { var U = UN[d[1]]; return k === 0 ? 'Big to small: times. ' + E(d[2], '×', fmt(U[4]), fmt(a)) + '.' : 'Small to big: divide. ' + E(fmt(d[2] * U[4]), '÷', fmt(U[4]), a) + '.'; }
    if (lv === 'X2') { var S = d[1] + d[2];
      if (k === 0) return 'The sum first: ' + d[3] + N + '×' + N + '(' + d[1] + N + '+' + N + d[2] + ')' + N + '=' + N + a + '.';
      if (k === 1) return 'Product first: ' + d[1] + N + '×' + N + d[2] + N + '−' + N + d[3] + N + '=' + N + a + '.';
      return k === 2 ? d[3] + ' times order 1: ' + E(d[3], '×', S, fmt(a)) + '.' : d[3] + ' more than order 1: ' + E(S, '+', d[3], a) + '.'; }
    if (lv === 'X3') { if (k === 0) return 'Times first: ' + d[2] * d[3] + '. ' + E(d[1], '+', d[2] * d[3], a) + '.';
      if (k === 1) return 'Left to right: ' + d[1] / d[2] + '. Then ' + E(d[1] / d[2], '×', d[3], a) + '.';
      if (k === 2) { var br = d[2] + d[3] - d[4]; return 'Inside first: ' + br + '. ' + E(d[1], '×', br, a) + '.'; }
      if (k === 3) { var q3 = (d[1] + d[2]) / d[3]; return '( ) first: ' + (d[1] + d[2]) + '÷' + d[3] + N + '=' + N + q3 + '. ' + q3 + '−' + d[4] + N + '=' + N + a + '.'; }   /* YARD-CS8 note 1: the last step too, one short line */
      if (k === 4) { var m4 = d[2] / d[3] * d[4]; return '× ÷ first: ' + m4 + '. ' + E(d[1], '−', m4, a) + '.'; }
      return 'Times first: ' + E(d[1] * d[2], '−', d[3] * d[4], a) + '.'; }
    if (lv === 'Z1') return k === 0 ? 'n is the whole: ' + E(d[1], '+', d[2], a) + '.' : k === 1 ? 'n is a part: ' + E(d[2], '−', d[1], a) + '.' : k === 2 ? d[1] + ' equal parts: ' + E(d[2], '÷', d[1], a) + '.' : 'n is the whole: ' + E(d[1], '×', d[2], a) + '.';
    if (lv === 'M7') { if (k === 2) { var n = d[1]; return 'Groups of three: ' + [Math.floor(n / 1e9), Math.floor(n / 1e6) % 1000, Math.floor(n / 1e3) % 1000, n % 1000].map(function (g, j) { return j ? String(g).padStart(3, '0') : g; }).join('·') + '. ' + fmt(n) + '.'; }
      return (k === 0 ? 'Times ' : 'Divide by ') + POW[d[2]] + ': ' + ['', '', 'two', 'three', 'four', '', 'six'][d[2]] + ' zeros ' + (k === 0 ? 'on' : 'off') + '. ' + fmt(a) + '.'; }
    if (k === 0) return a + ': the biggest that goes into ' + d[1] + ' and ' + d[2] + '.';
    var sk = function (n) { var o = []; for (var x = n; x <= a; x += n) o.push(x); return o.join(', '); }; return sk(d[1]) + '. ' + sk(d[2]) + '. ' + a + ' is the first number in both rows.';   /* plain: the two counts (fresh review 3) */
  }
  function cap(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
  function bigWhy(lv, d, a) {   /* one step a line ('\n'), the lessons' own words */
    if (lv === 'M1') { var t = Math.floor(d[0] / 1000), u = d[0] % 1000, g = [Math.floor(u / 100), Math.floor(u / 10) % 10, u % 10];
      return t + ' thousands, ' + g[0] + ' hundreds, ' + g[1] + ' tens, ' + g[2] + (g[2] === 1 ? ' one' : ' ones') + ': ' + fmt(a) + '.'; }   /* pv5a: '5 thousands, 0 hundreds, 8 tens, 1 one: 5,081.' */
    if (lv === 'M2') { var c = String(d[1]);
      if (d[0] === 0) { var k = d[3] - d[2]; return 'The first ' + c.charAt(d[2]) + ' is ' + ['one place', 'two places', 'three places'][k - 1] + ' left of the second: ' + fmt(a) + ' times as much.'; }
      if (d[0] === 1) return 'One place left: 10 times! ' + fmt(d[1]) + ' becomes ' + fmt(a) + '.';
      return 'The ' + c.charAt(d[2]) + ' is in the ' + PL[c.length - 1 - d[2]] + ': ' + fmt(a) + '.'; }
    if (lv === 'M3') return 'Count the digits first. Smallest first:\n' + String(a).split(', ').map(function (x) { return fmt(x); }).join(', ') + '.';
    if (lv === 'M4') { var p = d[1], nd = Math.floor(d[0] / Math.pow(10, p - 1)) % 10;
      return 'Nearest ' + PL1[p] + ': the ' + PL1[p - 1] + 's digit is ' + nd + '. ' + (nd >= 5 ? 'Round up' : 'Round down') + ': ' + fmt(a) + '.'; }
    var x = String(d[0]).split('').reverse().map(Number), y = String(d[1]).split('').reverse().map(Number), out = [], c2 = 0, i;
    if (lv === 'M5') { for (i = 0; i < Math.max(x.length, y.length); i++) { var su = (x[i] || 0) + (y[i] || 0) + c2;
        out.push(cap(PL[i]) + ': ' + (x[i] || 0) + '\u00a0+\u00a0' + (y[i] || 0) + (c2 ? '\u00a0+\u00a01' : '') + '\u00a0=\u00a0' + su + (su >= 10 && i < Math.max(x.length, y.length) - 1 ? ': write ' + su % 10 + ', carry\u00a01.' : '.')); c2 = su >= 10 ? 1 : 0; }
      return out.join('\n') + '\n' + fmt(d[0]) + '\u00a0+\u00a0' + fmt(d[1]) + '\u00a0=\u00a0' + fmt(a) + '.'; }
    var top = x.slice();   /* M6: the column way with trades; a trade across zeros turns each 0 into 9 (sub5) */
    for (i = 0; i < top.length; i++) { var b = y[i] || 0, pre = '';
      if (top[i] < b) { var j = i + 1; while (top[j] === 0) j++; var zeros = j > i + 1; top[j]--; for (var z = i + 1; z < j; z++) top[z] = 9; top[i] += 10; pre = zeros ? 'trade across the zeros. ' : 'trade. '; }
      if (i >= y.length && !pre && i === top.length - 1 && top[i] === 0) break;
      out.push(cap(PL[i]) + ': ' + pre + top[i] + '\u00a0−\u00a0' + b + '\u00a0=\u00a0' + (top[i] - b) + '.'); }
    return out.join('\n') + '\n' + fmt(d[0]) + '\u00a0−\u00a0' + fmt(d[1]) + '\u00a0=\u00a0' + fmt(a) + '.';
  }
  var HOWS = {   /* D5 count up, D6 three numbers, W1/W2 story orders (her g2-math add2, add3, word1, word2) */
    up: [['Put on blocks up to the next ten.', 'Then put on beams, then blocks.', 'Count what you put on.'], '38 + ? = 81: 2, then 40, then 1. 43.'],
    three: [['Find two ones that make 10.', 'Add those two first.', 'Add the last one. Load it.'], '14 + 22 + 16: 14 + 16 = 30. 30 + 22 = 52.'],
    col: [['Start at the ones.', 'Ten blocks? Trade them for a beam.', 'Too few? Break the next piece.'], '2,468 + 1,355 = 3,823.'],
    mul: [['Start at the ones. Multiply.', 'Write the ones. Carry the tens.', 'Next place: multiply, add the carry.'], '26 × 3: 6 × 3 = 18, carry 1. 2 × 3 + 1 = 7. 78.'],
    U1: [['Count the cubes in one layer: length × width.', 'Times the layers: the height.', 'Back: volume ÷ the bottom = height.'], '4 × 3 = 12 in a layer. 3 layers: 36.'],
    U2: [['Read the rule.', 'Do the rule to x.', 'That is y. Put the point at (x, y).'], 'Rule: times 2. x = 3: y = 6.'],
    U4: [['Each ✕ is one screw.', 'Its length is the number under it.', 'All end to end: add every ✕ as eighths.'], '2 at 3/8 and 1 at 5/8: 3 + 3 + 5 = 11 eighths.'],
    U3: [['Big to small: times.', 'Small to big: divide.', 'Use how many small ones make one big one.'], '2 feet = 2 × 12 = 24 inches.'],
    X2: [['Find the words that tell the order.', '"The sum of" goes in ( ).', 'Same sum, 4 times: 4 times as big.'], 'Twice the sum of 6 and 4: 2 × (6 + 4) = 20.'],
    X3: [['Inside first: ( ), then [ ].', 'Then × and ÷, left to right.', 'Then + and −, left to right.'], '18 + 2 × 45 = 18 + 90 = 108.'],
    Z1: [['Draw the bar: the whole and its parts.', 'Missing whole? Add. Missing part? Take away.', 'Put n back to check.'], 'n − 248 = 365: n = 248 + 365 = 613.'],
    M7: [['Times 10, 100, 1,000: that many zeros on.', 'Divide: that many zeros off.', 'Billions, millions, thousands: three digits each.'], '52 × 1,000 = 52,000.'],
    G1: [['GCF: list the factors of both.', 'Take the biggest they share.', 'LCM: count by the bigger one until the other fits.'], 'GCF of 12 and 18: 6. LCM of 4 and 6: 12.'],
    N1: [['Row 1: times the ones digit.', 'Row 2: times the tens. It ends in 0.', 'Add the two rows.'], '125 × 32: 250 + 3,750 = 4,000.'],
    V5: [['Round the 2-digit number to tens.', 'Guess with the tens.', 'Check: times it back. Too big? Try one less.'], '147 ÷ 23: try 7. 23 × 7 = 161: too big. 6 R 9.'],
    V6: [['Start where it fits.', 'Divide, then bring the next digit down.', 'Too small? Write 0. Check at the end.'], '1,560 ÷ 15 = 104. Check: 104 × 15 = 1,560.'],
    M1: [['Say it in two parts: thousands, then the rest.', 'Write the thousands, then a comma.', 'Then three digits. Write 0 when a place has none.'], 'Forty thousand, six: 40,006.'],
    M2: [['One place left: 10 times as much.', 'Two places left: 100 times.', 'Three places left: 1,000 times.'], 'In 7,070 the first 7 is 100 times the second.'],
    M3: [['Count the digits first.', 'More digits: bigger.', 'Same digits? Look from the left.'], '98,450 < 102,300.'],
    M4: [['Find the place to round to.', 'Look one place right.', '5 or more? Round up. Less? Round down.'], '46,825 to the nearest thousand: 47,000.'],
    M5: [['Line up ones under ones.', 'Add each column from the right.', '10 or more? Write the ones, carry 1.'], '2,648 + 1,375 = 4,023.'],
    M6: [['Line up ones under ones.', 'Take away each column from the right.', 'Too small? Trade from the left. Zeros become 9.'], '6,421 − 2,753 = 3,668.'],
    left: [['Divide. Find the left over.', 'Need a place for all? Add 1.', 'Only full ones? Drop the left over.'], '22 ÷ 10 = 2 R 2. Vans for 22 boys: 3.'],
    share: [['Use the times table of the loads.', 'Find the biggest fact not over.', 'Take it away: that is left over.'], '17 ÷ 2: 2 × 8 = 16. 1 left. 8 R 1.'],
    dva: [['Think of the times fact.', 'Take it away. What is left?', 'Left must be less than you divide by.'], '61 ÷ 2: 2 × 30 = 60. 1 left. 30 R 1.'],
    dvb: [['Start on the left. How many fit?', 'Multiply, take away, bring the next digit down.', 'Check: times it back, add what is left.'], '845 ÷ 2 = 422 R 1.'],
    m10: [['Take the zeros off.', 'Multiply the fact.', 'Put the zeros back on.'], '50 × 80: 5 × 8 = 40. 4000.'],
    m2: [['Row 1: times the ones digit.', 'Row 2: write a 0, times the tens.', 'Add the two rows.'], '23 × 14: 92 + 230 = 322.'],
    expr: [['Do the ( ) first.', 'No ( )? Times first, then + and −.', 'Then left to right.'], '(9 + 6) × 2: 15 × 2 = 30.'],
    two: [['Step 1: find the number the story does not tell.', 'Step 2: use it to answer.', 'Load the answer.'], '3 boxes of 5 nails. He uses 4 nails. 15 − 4 = 11.'],
    story: [['More came, or in all? Add.', 'Left, or how many more? Take away.', 'Load the answer.'], 'Avi has 30 nails. He uses 12. 30 − 12 = 18.']
  };
  var HOWD = {   /* The Stone Yard, adding and subtracting (D1-D4): the pieces trade as real ones do */
    add: [['Put on the slabs, beams and blocks of the second number.', 'Ten blocks? They snap into a beam.', 'Ten beams? They make a slab.'], '47 + 38: 7 beams, 15 blocks, so 1 beam more: 85.'],
    sub: [['Take off the slabs, beams and blocks of the second number.', 'Not enough blocks? Break a beam into ten.', 'Not enough beams? Break a slab.'], '52 − 27: break a beam, then 25 are left.']
  };
  var HOW1 = {   /* Level 1 (The Little Yard, numbers up to 120): beams and blocks first */
    jump: [['One more: put on one block.', 'Ten more: put on one beam.', 'Ten blocks make one beam.'], '19 + 1 = 20. 40 + 10 = 50.'],
    build: [['Tens digit: load that many beams.', 'Ones digit: that many blocks.', 'Then send the load.'], 'Build 47: 4 beams, 7 blocks.'],
    place: [['Tens first: that many beams.', 'Then ones: that many blocks.', 'No ones? No blocks.'], '3 tens and 5 ones is 35.'],
    stretch: [['A beam is 10. 4 beams: type 40.', 'Blocks are ones. 7 blocks: type 7.'], '47 = 40 + 7.'],
    join: [['30 means 3 beams.', '6 means 6 blocks.', 'Then send the load.'], '30 + 6 = 36.'],
    addon: [['Adding tens? Put on beams.', 'Adding ones? Put on blocks.', 'Then send the load.'], '34 + 20 = 54. 34 + 5 = 39.'],
    takt: [['Take away tens? Take off beams.', 'The blocks stay the same.', 'Count what is left.'], '70 − 30 = 40. 56 − 20 = 36.'],
    tenml: [['Ten more? Put on one beam.', 'Ten less? Take off one beam.', 'The blocks stay the same.'], '25 + 10 = 35. 25 − 10 = 15.'],
    cmp: [['Tens first. More beams is bigger.', 'Same beams? Count the blocks.', 'Tap the bigger load. Same? Tap The same.'], '61 > 58: 6 tens is more than 5 tens.']
  };
  var HOW0 = {   /* Level K (The Tiny Yard, numbers to 20): few words, one step at a time */
    build: [['Put on one block for each.', 'Ten blocks? They make one beam.', 'Then send it.'], 'Build 13: 1 beam, 3 blocks.'],
    hop: [['Put on one block at a time.', 'Count on as you put them on.', 'Stop when they make a beam.'], '6 and 4 make 10.'],
    jump: [['Plus: put on blocks.', 'Minus: take blocks off.', 'Count what is on the wagon.'], '5 + 2 = 7. 5 − 2 = 3.'],
    tens: [['Ten more: put on one beam.', 'Count the beams by tens.'], '30 + 10 = 40.']
  };
  function howTo(it) { if (it.lv === 'K9') return { steps: ['Look for the beams. A beam is 10 blocks.', 'A load with a beam is more than a load with no beam.', 'Tap the smallest load first. Then the next one. The biggest is last.'], example: '9 has no beam. 12 has a beam. So 9 is smaller than 12.' };
    if (it.lv === 'K8') return { steps: ['Count the blocks on each wagon.', 'Count each block one time.', 'Tap the wagon with ' + it.d[1] + '.'], example: '1, 2, 3, 4, 5, 6, 7. This wagon has 7.' };
    if (it.lv === 'AW') return { steps: ['A digit in the tens is worth tens: 4 is worth 40.', 'A digit in the ones is worth just that: 4 is worth 4.', 'Tap the load with the digit in that place.'], example: '47: the 4 is worth 40. The 7 is worth 7.' };   /* g1 pv1, her book 1.2 */
    var h = (/^(M[1-7]|N1|V5|V6|X2|X3|Z1|G1|U1|U2|U3|U4)$/.test(it.lv) && HOWS[it.lv]) || (it.lv === 'V4' && HOWS.left) || (it.lv === 'V1' && HOWS.share) || (it.lv === 'V2' && HOWS.dva) || (it.lv === 'V3' && HOWS.dvb) || (it.lv === 'Q7' && HOWS.m10) || (it.lv === 'Q8' && HOWS.mul) || (it.lv === 'Q9' && HOWS.m2) || (it.lv === 'X1' && HOWS.expr) || (it.lv === 'Q4' && HOWS.col) || (it.lv === 'Q5' && HOWS.mul) || (it.lv === 'Q6' && HOWS.two) || (it.lv === 'D5' && HOWS.up) || ((it.lv === 'D6' || it.lv === 'D7') && HOWS.three) || (/^W/.test(it.lv) && HOWS.story) || (it.lv === 'K5' && HOW0.tens) || (/^K/.test(it.lv) && HOW0[opOf(it.lv)]) || (it.lv === 'A6' && HOW1.addon) || (it.lv === 'A8' && HOW1.tenml) || (it.lv === 'A9' && HOW1.takt) || (/^D[13]$/.test(it.lv) && HOWD.add) || (/^D[24]$/.test(it.lv) && HOWD.sub) || (it.lv === 'R2' && HOWR.near100) || (/^R/.test(it.lv) && HOWR[opOf(it.lv)]) || (/^Q/.test(it.lv) && HOWQ[opOf(it.lv)]) || (/^A/.test(it.lv) && HOW1[opOf(it.lv)]) || HOW[opOf(it.lv)] || HOW.build, st = h[0];
    if (it.lv === 'A1' && Math.abs(Number(it.d[1])) === 10) st = [st[1], st[0], st[2]];   /* Remember names the piece this order moves */
    return { steps: st, example: h[1] }; }
  function loadSvg(n, mark) {
    var d = dig(n), x = n < 100 ? 34 : 4, s = '', u = 6, g = 1, i, j, k, th = Math.floor(n / 1000), x0 = x;   /* below 100 the tens label needs room on the left */
    function sq(x0, y0, col) { return '<rect x="' + x0 + '" y="' + y0 + '" width="' + (u - g) + '" height="' + (u - g) + '" fill="' + col + '"/>'; }
    var cols = ['#c8432f', '#2f6ea8', '#f2b632'], edge = ['#7a2416', '#173f66', '#9a6a08']   /* RULES 15: slab red, beam blue, block yellow, as in the yard */, top = 6, H = 10 * u, groups = [];
    for (i = 0; i < th; i++) { var cx0 = x + i * 20, cs = 10 * u - g;   /* The Quarry: a cube of 1000, drawn as a box with its top and side */
      s += '<path d="M' + (cx0 + 8) + ' ' + (top - 6 + 6) + ' l8 -8 h' + cs + ' l-8 8 z" fill="#8fb15a" stroke="#33461a" stroke-width="1.2"/><path d="M' + (cx0 + 8 + cs) + ' ' + top + ' l8 -8 v' + cs + ' l-8 8 z" fill="#557230" stroke="#33461a" stroke-width="1.2"/><rect x="' + (cx0 + 8) + '" y="' + top + '" width="' + cs + '" height="' + cs + '" fill="#6b8f3a" stroke="#33461a" stroke-width="1.2"/>'; }
    var xt = x; if (th) { x += (th - 1) * 20 + 10 * u + 24; }
    for (i = 0; i < d[0]; i++) { var t = ''; for (j = 0; j < 10; j++) for (k = 0; k < 10; k++) t += sq(x + k * u, top + j * u, cols[0]); s += '<g>' + t + '<rect x="' + x + '" y="' + top + '" width="' + (10 * u - g) + '" height="' + (H - g) + '" fill="none" stroke="' + edge[0] + '" stroke-width="1.2"/></g>'; x += 10 * u + 4; }
    groups.push([th ? xt + (th - 1) * 20 + 10 * u + 24 : n < 100 ? 34 : 4, x]); var x1 = x + (d[0] ? 6 : 0); x = x1;
    for (i = 0; i < d[1]; i++) { var b = ''; for (j = 0; j < 10; j++) b += sq(x, top + j * u, cols[1]); s += b + '<rect x="' + x + '" y="' + top + '" width="' + (u - g) + '" height="' + (H - g) + '" fill="none" stroke="' + edge[1] + '" stroke-width="1.2"/>'; x += u + 3; }
    groups.push([x1, x]); var x2 = x + (d[1] ? 6 : 0); x = x2;
    for (i = 0; i < d[2]; i++) { s += sq(x, top + H - u, cols[2]) + '<rect x="' + x + '" y="' + (top + H - u) + '" width="' + (u - g) + '" height="' + (u - g) + '" fill="none" stroke="' + edge[2] + '" stroke-width="1.2"/>'; x += u + 3; }
    groups.push([x2, x]); var w = Math.max(x + 34, 120), lab = '', L = [];
    if (th) L.push([xt + 8 + ((th - 1) * 20 + 10 * u) / 2, th + ' thousand' + (th > 1 ? 's' : ''), false]);
    [0, 1, 2].forEach(function (p) { if (p === 0 && n < 100) return; if (th && !d[p]) return;   /* The Quarry: a zero place has no pile and no label */ var gx = groups[p], cx = d[p] ? (gx[0] + gx[1]) / 2 : gx[0] + 8;
      L.push([cx, d[p] + ' ' + (d[p] === 1 ? ONE[p] : PLACE[p]), mark && mark.indexOf(p) >= 0]); });
    /* YARD-3A: labels never touch: one line when they fit, the next line only for a label that would touch the one before it */
    var ends = [-1e9, -1e9];
    L.forEach(function (l) { var lw = l[1].length * 8.2, left = l[0] - lw / 2, row = left > ends[0] + 8 ? 0 : left > ends[1] + 8 ? 1 : 0;
      if (left <= ends[row] + 8) l[0] = ends[row] + 8 + lw / 2; ends[row] = l[0] + lw / 2; w = Math.max(w, ends[row] + 6);
      lab += '<text x="' + l[0] + '" y="' + (top + H + 15 + row * 18) + '" text-anchor="middle" font-size="15" font-weight="' + (l[2] ? 800 : 600) + '" fill="' + (l[2] ? '#b3460c' : '#3a2a14') + '">' + l[1] + '</text>'; });
    return '<svg class="tly-why" viewBox="0 0 ' + w + ' ' + (top + H + 40) + '" width="' + Math.min(360, w * 1.15) + '" role="img" aria-label="' + esc(n + ': ' + (th ? th + ' thousand' + (th > 1 ? 's' : '') + ', ' : '') + placeWords(d)) + '">' + s + lab + '</svg>';
  }
  function why(it, a) {
    var op = opOf(it.lv), d = it.d;
    if (op === 'cmp') return '<div class="tly-pair">' + loadSvg(d[0]) + '<b>' + esc(a) + '</b>' + loadSvg(d[1]) + '</div>';
    if (op === 'order') return '<div class="tly-line">' + esc(a) + '</div>';
    if (op === 'jump' || op === 'hop') { var from = Number(d[0]), to = op === 'jump' ? Number(a) : Number(d[1]), ch = [0, 1, 2].filter(function (p) { return dig(from)[p] !== dig(to)[p]; });
      return '<div class="tly-pair">' + loadSvg(from) + '<b>→</b>' + loadSvg(to, ch) + '</div>'; }
    if (op === 'div') return loadSvg(Number(d[0]));
    if (op === 'big') return '<div class="tly-line">' + esc(fmt(a)) + '</div>';   /* past 9,999 no blocks are drawn: the number itself */
    if (op === 'which') return loadSvg(d[0], [d[1]]);
    if (op === 'part') return loadSvg(d[0], [d[1]]);
    if (op === 'has') return d[0] === 3 ? loadSvg(Number(a)) : loadSvg(Number(a), [d[0]]);
    if (op === 'near') return '<div class="tly-line">' + d[1] + ' ← ' + d[0] + ' → ' + d[2] + '</div>' + loadSvg(Number(a));
    return loadSvg(op === 'stretch' ? d[0] : Number(a));
  }
  window.YARDHELP = { plot: plot, show: show, missSay: missSay, why: why, howTo: howTo, choices: choices, words: words, dig: dig, esc: esc, shuffle: shuffle, opOf: opOf, loadSvg: loadSvg, PLACE: PLACE, PIECES: PIECES };
})();
