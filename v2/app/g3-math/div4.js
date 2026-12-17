/* v2/app/g3-math/div4.js: Grade 3 Math, divide by 9 (MATH.OPS.L04.13; Mrs. Khaver's Book 7).
   I can divide by 9 using the 9s facts and their patterns. Builds on g3-math times3 (the 9s: 10 groups less one) and g3-math div3 (divide by 1, 2, 5, 10 with fact families).
   Story: the shul gets new benches; each bench seats 9. Kinds: `pad` with act `upto` (count up by 9s), `findall` (the numbers 9 goes into),
   `pad`. Big moment: five groups of guests, each seated on benches of 9. Part two: The Sky Bridges, level D9. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-ops0401-today.webp', alt: 'Two boys point at chumashim standing in neat rows on a long bookshelf', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var A = function (r, c) { return '<div class="partshow">' + PV.toks(0, { r: r, c: c }) + '</div>'; };
  var big = function (t) { return '<div class="num" style="text-align:center">' + t + '</div>'; };
  var shuf = function (a) { return a.sort(function () { return Math.random() - .5; }); };
  var I = {
    fact: function (q) { q = q || R(2, 10); var n = 9 * q; return { kind: 'pad', n: q, say: 'What is ' + n + ' ÷ 9?', show: big(n + ' ÷ 9 = <span style="color:#e0452b">?</span>'), short: n + ' ÷ 9',
      why: '9 × ' + q + ' = ' + n + '. So ' + n + ' ÷ 9 = <b>' + q + '</b>.' }; },
    /* count up by 9s: seforim, 9 on a shelf */
    up: function (q, what) { q = q || R(3, 8); var n = 9 * q; return { kind: 'pad', act: 'upto', k: 9, total: n, n: q, say: n + ' ' + (what || 'seforim') + ', 9 on a shelf. How many shelves?', show: A(Math.min(10, q + 2), 9), short: n + ' ÷ 9',
      why: '9 × ' + q + ' = ' + n + '. So <b>' + q + '</b> shelves.' }; },
    /* the pattern: the tens digit is one less than the answer, and the digits make 9 */
    tens: function (q) { q = q || R(2, 9); var n = 9 * q, t = Math.floor(n / 10), o = n % 10; return { kind: 'pad', n: q, say: n + ' ÷ 9. Tens digit, plus 1?', show: big('<span style="color:#e0452b">' + t + '</span>' + o + ' ÷ 9 = ?'), short: 'tens trick ' + n,
      why: 'The tens digit is ' + t + '. One more is ' + (t + 1) + '. Check: 9 × ' + (t + 1) + ' = ' + n + '. <b>' + q + '</b>.' }; },
    /* which numbers does 9 go into? the digits make 9; decoys are one off */
    which: function () { var q = shuf([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), good = q.map(function (x) { return String(9 * x); }), bad = q.map(function (x) { return String(9 * x + PV.pick([-1, 1, 2])); });
      return { kind: 'findall', cards: shuf(good.concat(bad)), find: good, say: 'Tap every number 9 goes into.', short: 'in the 9s',
        why: 'Add the digits: 9 goes in when they make 9. <b>' + good.join(', ') + '</b>.' }; },
    /* the missing number */
    miss: function () { var q = R(2, 10), n = 9 * q; return { kind: 'pad', n: q, say: 'What number is missing?', show: big('9 × <span style="color:#e0452b">?</span> = ' + n), short: '9 × ? = ' + n,
      why: n + ' ÷ 9 = ' + q + '. <b>' + q + '</b>.' }; },
    /* the family with 9 */
    fam: function (b) { b = b || R(3, 8); var n = 9 * b, good = ['9 × ' + b + ' = ' + n, b + ' × 9 = ' + n, n + ' ÷ 9 = ' + b, n + ' ÷ ' + b + ' = 9'], bad = [n + ' ÷ 9 = ' + (b + 1), '9 + ' + b + ' = ' + n, n + ' ÷ ' + b + ' = 10'];
      return { kind: 'findall', cards: shuf(good.concat(bad)), find: good, say: 'Tap the family of 9, ' + b + ', ' + n + '.', short: 'family 9,' + b,
        why: '<b>' + good.join('; ') + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: count up by 9s', n: 4, gen: function (k) { return [function () { return I.up(R(2, 5)); }, function () { return I.fact(R(2, 5)); }, I.miss, function () { return I.up(R(5, 8)); }][k](); } },
    { name: 'Level 2: the 9s pattern', n: 4, gen: function (k) { return [function () { return I.tens(); }, I.which, function () { return I.fact(R(6, 10)); }, function () { return I.tens(); }][k](); } },
    { name: 'Level 3: fact families', n: 4, gen: function (k) { return [function () { return I.fam(); }, function () { return I.fact(); }, I.which, I.miss][k](); } }
  ];
  var checkSet = function () { return [I.fact(R(2, 5)), I.fact(R(6, 9)), I.which(), I.miss(), I.fam(), I.fact(10)]; };
  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'New shelves', run: function (sc) {
    PV.show(sc, STAGE.say('New <em>shelves</em> for the beis medrash!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Each shelf holds 9 seforim.</p><p>A box of seforim comes.</p><p>How many shelves?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'New shelves', run: function (sc) {
    var it = I.up(3); it.say = '27 seforim, 9 on a shelf. How many shelves?'; it.pay = '3 shelves!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 54, say: 'Warm-up! What is 9 × 6?', show: big('9 × 6 = <span style="color:#e0452b">?</span>'), why: '10 × 6 = 60. Take one 6: <b>54</b>.', pay: '54!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, say: 'Warm-up! What is 40 ÷ 5?', show: big('40 ÷ 5 = <span style="color:#e0452b">?</span>'), why: '5 × 8 = 40: <b>8</b>.', pay: '8!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: ask a 9s question', run: function (sc) {
    worked(sc, 'Divide by 9: ask <em>9 times what?</em>', big('36 ÷ 9 = ?'), ['36 ÷ 9 asks: 9 times what is 36?', '9 × 3 = 27. Too small.', '9 × 4 = 36. Yes!', 'So 36 ÷ 9 = 4.'], '36 ÷ 9 = 4.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the tens digit', run: function (sc) {
    worked(sc, 'A 9s <em>pattern</em>: look at the tens.', big('<span style="color:#e0452b">6</span>3 ÷ 9 = 7'), ['63 has 6 tens.', 'One more than 6 is 7.', 'Check: 9 × 7 = 63.', 'So 63 ÷ 9 = 7.'], 'The tens digit plus 1.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: digits make 9', run: function (sc) {
    worked(sc, 'Does 9 go in? <em>Add the digits</em>.', big('45: 4 + 5 = 9<br>46: 4 + 6 = 10'), ['45: 4 + 5 = 9.', 'The digits make 9: 9 goes in.', '46: 4 + 6 = 10.', 'Not 9: 9 does not go in.'], '9 × 5 = 45. 46 is not in the 9s.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count up by 9s to 45.', false]; var it = I.up(5); it.pay = '5 shelves!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Check with 9 times your answer.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 72 ÷ 9? Who\'s right?', show: big('72 ÷ 9'),
      opts: [{ name: 'Chaim', say: '7, the tens digit', pic: PIC.chaim }, { name: 'Eli', say: '9, the same as 9', pic: PIC.eli }, { name: 'Avi', say: '8, one more than 7', pic: PIC.avi }], right: 2,
      why: '9 × 7 = 63. 9 × 8 = 72. One more than the tens digit: <b>8</b>. 9 × 9 = 81, too much.', pay: 'Avi added the 1!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add the digits of each number.', true]; PV.ask(sc, I.which(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Two times facts, two divide facts.', true]; PV.ask(sc, I.fam(6), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: five boxes of seforim, each a different size, put on shelves of 9 */
  var ORD = [[4, 'chumashim'], [7, 'siddurim'], [2, 'Gemaras'], [9, 'Mishnayos'], [6, 'Tehillim']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Fill the shelves', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.up(o[0], o[1]); it.say = 'Box ' + (oi + 1) + ': ' + 9 * o[0] + ' ' + o[1] + '. How many shelves?'; it.pay = o[0] + ' shelves!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 9 * o[0] + ' ' + o[1], slip: 9 * o[0] + ' ÷ 9 = ' + o[0] }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="' + PIC.alt + '" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Five boxes. 9 seforim on each shelf.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Fill the shelves', run: function (sc) {
    var it = I.which(); it.say = 'Which boxes fill whole shelves? Tap them.';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'whole shelves', slip: 'the digits make 9' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 54 ÷ 9 = 5. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">54 ÷ 9 = 5 ?</div></div>',
      opts: ['He used the tens digit. Add 1.', 'He used 9 × 6 = 54.', 'He used the ones digit.'], right: 0, n: 'add 1',
      why: '9 × 5 = 45, not 54. The tens digit is 5; one more is 6. 9 × 6 = 54.', pay: 'Tens digit plus 1!' }, 'learn', function () {
      var it = I.fact(6); it.say = 'Fix it. What is 54 ÷ 9?'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 7, say: 'What is 70 ÷ 10?', show: big('70 ÷ 10 = <span style="color:#e0452b">?</span>'), why: 'Take off the 0: <b>7</b>.' },
      { kind: 'pad', n: 64, say: 'What is 8 × 8?', show: big('8 × 8 = <span style="color:#e0452b">?</span>'), why: '8 rows of 8: <b>64</b>.' },
      { kind: 'pad', n: 512, say: 'What is 487 + 25?', show: big('487 + 25 = <span style="color:#e0452b">?</span>'), why: '487 + 13 = 500. 12 more: <b>512</b>.' },
      I.fact(R(6, 9))   /* today's skill in the mixed review (MISTAKES 7) */
    ];
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2e7a3c">Mixed review<span class="lvl">' + (i + 1) + ' of ' + items.length + '</span></p>' }); };
    one();
  } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('Divide by <em>9</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your shelves</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> say the 9s up to 90. Then go back down.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g3-div4', skill: 'I can divide by 9 with the 9s facts and their patterns.', builds: 'The 9s facts, and dividing by 1, 2, 5 and 10', grower: { label: 'Shelves filled', slots: 40 }, screens: S }); });
})();
