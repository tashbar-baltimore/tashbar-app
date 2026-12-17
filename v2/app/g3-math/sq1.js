/* v2/app/g3-math/sq1.js: Grade 3 Math, square facts (3 × 3, 4 × 4 ...) (MATH.OPS.L04.11; Mrs. Khaver's math books).
   I can multiply a number by itself and use a square fact to find a fact next to it. Builds on g3-math times4 (every fact to 10 × 10) and g3-math times3 (turn it around).
   Story: the chess club makes game boards: the same number of rows and squares in each row. Kinds: `arr` (build the square), `findall` (tap the squares),
   `pad`. Big moment: five boards of different sizes. Part two: The Sky Bridges, level MQ. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/chess-pieces-on-board.webp', alt: 'Chess pieces standing on a chess board', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var A = function (r, c) { return '<div class="partshow">' + PV.toks(0, { r: r, c: c }) + '</div>'; };
  var big = function (t) { return '<div class="num" style="text-align:center">' + t + '</div>'; };
  var shuf = function (a) { return a.sort(function () { return Math.random() - .5; }); };
  var I = {
    build: function (n) { n = n || R(3, 9); return { kind: 'arr', r: n, c: n, max: 10, n: n * n, ansText: n + ' × ' + n, say: 'Build ' + n + ' × ' + n + '.', short: 'build ' + n + ' × ' + n,
      why: n + ' rows of ' + n + ': a square. <b>' + n * n + '</b>.' }; },
    fact: function (n) { n = n || R(2, 10); return { kind: 'pad', n: n * n, say: 'What is ' + n + ' × ' + n + '?', show: big(n + ' × ' + n + ' = <span style="color:#e0452b">?</span>'), short: n + ' × ' + n,
      why: n + ' rows of ' + n + ': <b>' + n * n + '</b>.' }; },
    /* tap every square fact: the decoys are next-door facts with the same first number */
    shape: function () { var a = shuf([3, 4, 5, 6, 7, 8, 9]).slice(0, 3), good = a.map(function (n) { return n + ' × ' + n; }), bad = a.map(function (n) { return n + ' × ' + (n + 1); });
      return { kind: 'findall', cards: shuf(good.concat(bad)), find: good, say: 'Tap every fact that makes a square.', short: 'square facts',
        why: 'A square has the same rows and columns: <b>' + good.join(', ') + '</b>.' }; },
    /* what number times itself? */
    root: function (n) { n = n || R(3, 10); return { kind: 'pad', n: n, say: 'What number times itself is ' + n * n + '?', show: big('? × ? = ' + n * n), short: 'root of ' + n * n,
      why: n + ' × ' + n + ' = ' + n * n + ': <b>' + n + '</b>.' }; },
    /* the next square number */
    next: function () { var s = R(1, 5), a = [s, s + 1, s + 2, s + 3].map(function (x) { return x * x; }), m = (s + 4) * (s + 4);
      return { kind: 'pad', n: m, say: 'Square numbers. What comes next?', show: big(a.join(', ') + ', <span style="color:#e0452b">?</span>'), short: 'square after ' + a[3],
        why: 'These are 1 × 1, 2 × 2 ... Next is ' + (s + 4) + ' × ' + (s + 4) + ' = <b>' + m + '</b>.' }; },
    /* a fact next to a square: one more row */
    near: function (n) { n = n || R(3, 9); var up = R(0, 1), b = up ? n + 1 : n - 1, ans = n * b;
      return { kind: 'pad', n: ans, say: 'Use ' + n + ' × ' + n + '. What is ' + n + ' × ' + b + '?', show: big(n + ' × ' + n + ' = ' + n * n + '<br>' + n + ' × ' + b + ' = <span style="color:#e0452b">?</span>'), short: n + ' × ' + b,
        why: n + ' × ' + b + ' is one ' + n + (up ? ' more' : ' less') + ' than ' + n * n + ': ' + n * n + (up ? ' + ' : ' − ') + n + ' = <b>' + ans + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: build the squares', n: 4, gen: function (k) { return [function () { return I.build(R(3, 6)); }, function () { return I.fact(R(2, 6)); }, I.shape, function () { return I.fact(R(6, 10)); }][k](); } },
    { name: 'Level 2: square numbers', n: 4, gen: function (k) { return [function () { return I.root(); }, I.next, function () { return I.fact(R(6, 10)); }, function () { return I.build(R(6, 9)); }][k](); } },
    { name: 'Level 3: next to a square', n: 4, gen: function (k) { return [function () { return I.near(); }, function () { return I.root(); }, function () { return I.near(); }, function () { return I.fact(); }][k](); } }
  ];
  var checkSet = function () { return [I.fact(R(6, 9)), I.root(), I.shape(), I.near(), I.fact(R(3, 5)), I.next()]; };
  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The chess club', run: function (sc) {
    PV.show(sc, STAGE.say('The chess club makes <em>game boards</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>A chess board is a square.</p><p>It has 8 rows.</p><p>Each row has 8 squares.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The chess club', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'A board has 8 rows of 8. How many squares?', show: A(8, 8), opts: ['64', '16', '56'], right: 0, n: '64',
      why: '8 rows of 8: 8 × 8 = <b>64</b>. 16 is 8 + 8.', pay: '64 squares!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 42, say: 'Warm-up! What is 6 × 7?', show: big('6 × 7 = <span style="color:#e0452b">?</span>'), why: '6 × 7 = <b>42</b>.', pay: '42!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 32, say: 'Warm-up! 4 × 8 is 32. What is 8 × 4?', show: big('8 × 4 = <span style="color:#e0452b">?</span>'), why: 'Turn it around. Same answer: <b>32</b>.', pay: '32!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a square fact', run: function (sc) {
    worked(sc, 'A number times <em>itself</em> makes a square.', A(4, 4), ['4 rows.', '4 in each row.', 'Same rows and columns: a square.', '4 × 4 = 16.'], '4 × 4 = 16, a square.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: square numbers', run: function (sc) {
    worked(sc, 'The <em>square numbers</em> grow fast.', big('1, 4, 9, 16, 25'), ['1 × 1 = 1. 2 × 2 = 4.', '3 × 3 = 9. 4 × 4 = 16.', '5 × 5 = 25.', 'Learn them by heart, up to 10 × 10 = 100.'], 'Square numbers: 1, 4, 9, 16, 25 ...');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: next to a square', run: function (sc) {
    worked(sc, 'A square helps with the <em>next fact</em>.', A(6, 7), ['6 × 7: hard?', 'Start with 6 × 6 = 36.', '6 × 7 has one more 6.', '36 + 6 = 42. So 6 × 7 = 42.'], '6 × 7 = 6 × 6 + 6 = 42.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['5 rows, and 5 in each row.', false]; var it = I.build(5); it.pay = '5 × 5 = 25!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['How many 7s are in 7 × 8?', true];
    PV.ask(sc, { kind: 'who', say: '7 × 7 = 49. What is 7 × 8? Who\'s right?', show: big('7 × 7 = 49<br>7 × 8 = ?'),
      opts: [{ name: 'Avi', say: '49 + 7 = 56', pic: PIC.avi }, { name: 'Chaim', say: '49 + 1 = 50', pic: PIC.chaim }, { name: 'Eli', say: '49 + 8 = 57', pic: PIC.eli }], right: 0,
      why: '7 × 8 is one more 7, not one more 1: 49 + 7 = <b>56</b>. Eli added 8, but one more 7 is 7.', pay: 'Avi added one more 7!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which number, times itself, is 81?', true]; var it = I.root(9); it.pay = '9 × 9 = 81!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same rows and columns.', true]; PV.ask(sc, I.shape(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: five game boards, each a different square */
  var ORD = [[3, 'tic-tac-toe'], [6, 'small checkers'], [4, 'puzzle'], [9, 'number'], [7, 'match']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Game boards', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.build(o[0]); it.say = 'Board ' + (oi + 1) + ': build ' + o[0] + ' × ' + o[0] + '.'; it.pay = o[0] * o[0] + ' squares!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'the ' + o[1] + ' board', slip: o[0] + ' × ' + o[0] + ' = ' + o[0] * o[0] }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="' + PIC.alt + '" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Five boards for the club. Build each square.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Game boards', run: function (sc) {
    var it = I.near(8); it.say = 'Use 8 × 8. How many in 8 × 9?'; it.n = 72; it.show = big('8 × 8 = 64<br>8 × 9 = <span style="color:#e0452b">?</span>'); it.why = '8 × 9 is one more 8: 64 + 8 = <b>72</b>.'; it.pay = '72!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'one more row', slip: '8 × 9 = 72' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 6 × 6 = 12. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">6 × 6 = 12 ?</div></div>',
      opts: ['He added 6 + 6.', 'He counted one row.', 'He used 6 × 7.'], right: 0, n: 'he added',
      why: '6 + 6 = 12. But 6 × 6 is 6 rows of 6: 36.', pay: 'Times, not plus!' }, 'learn', function () {
      var it = I.fact(6); it.say = 'Fix it. What is 6 × 6?'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 8, say: 'What is 56 ÷ 7?', show: big('56 ÷ 7 = <span style="color:#e0452b">?</span>'), why: '7 × 8 = 56: <b>8</b>.' },
      { kind: 'pad', n: 600, say: 'Round 572 to the nearest hundred.', show: big('572'), why: '72 is past halfway: <b>600</b>.' },
      { kind: 'pad', n: 54, say: 'What is 9 × 6?', show: big('9 × 6 = <span style="color:#e0452b">?</span>'), why: '10 × 6 = 60. Take one 6: <b>54</b>.' },
      I.near()   /* today's skill in the mixed review (MISTAKES 7) */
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
    PV.show(sc, STAGE.say('Square facts: a number times <em>itself</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your game boards</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> find a square on a board game. Count its rows.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g3-sq1', skill: 'I can multiply a number by itself, and use it for the fact next to it.', builds: 'Every times fact to 10 × 10, and turning a fact around', grower: { label: 'Squares built', slots: 40 }, screens: S }); });
})();
