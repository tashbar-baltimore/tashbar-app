/* v2/app/g2-math/num2.js: Grade 2 Math, Unit 7 (odd/even and arrays), Lesson 2, from 1.0 MATH.NUM (Grade 2 "Arrays and repeated addition").
   I can find the total in an array by adding equal rows. Builds on Lesson 1 (equal pairs) and Unit 2 (adding within 100).
   Story: setting up shtenders in rows in the beis medrash. Counters are drawn as the math model; scenes come from the library. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-ops0406-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var rep = function (c, r) { return Array.apply(null, Array(r)).map(function () { return c; }).join(' + '); };
  var A = function (r, c) { return '<div class="partshow">' + PV.toks(0, { r: r, c: c }) + '</div>'; };
  var rc = function (lo, hi) { var r = R(lo, hi), c = R(2, 5); if (r === c) c = c === 5 ? 4 : c + 1; return [r, c]; };
  var I = {
    rows: function () { var p = rc(2, 5); return { kind: 'pad', act: 'rows', n: p[0], say: 'How many <em>rows</em>? Rows go across.', show: A(p[0], p[1]), short: 'rows in ' + p[0] + ' by ' + p[1], why: 'Count the rows going across: <b>' + p[0] + '</b>.' }; },
    each: function () { var p = rc(2, 5); return { kind: 'pad', act: 'onerow', n: p[1], say: 'How many in <em>each row</em>?', show: A(p[0], p[1]), short: 'in each row', why: 'Count one row: <b>' + p[1] + '</b>.' }; },
    total: function (lo, hi) { var p = rc(lo || 2, hi || 4), n = p[0] * p[1]; return { kind: 'pad', act: 'addrows', n: n, say: 'Add the rows. How many in all?', show: A(p[0], p[1]), short: p[0] + ' rows of ' + p[1],
      why: rep(p[1], p[0]) + ' = <b>' + n + '</b>.' }; },
    match: function () { var p = rc(2, 5), r = p[0], c = p[1], right = rep(c, r), M = [[r + 1, r - 1], [r + 1, r + 2], [r - 1, r - 2]].filter(function (m) { return m[0] >= 2 && m[1] >= 2; }), m = M[R(0, M.length - 1)], opts = [right, rep(c, m[0]), rep(c, m[1])];   /* one row too many or too few, both ways, so the right one is not always the middle (MISTAKES 3e) */
      opts = opts.sort(function () { return Math.random() - .5; }); return { kind: 'pick', say: 'Which adding matches the rows?', show: A(r, c), opts: opts, right: opts.indexOf(right), n: right, short: r + ' rows of ' + c,
      why: r + ' rows of ' + c + ': <b>' + right + '</b>.' }; },
    build: function (lo) { var p = rc(lo || 2, 5); return { kind: 'arr', r: p[0], c: p[1], ansText: p[0] + ' rows of ' + p[1], say: 'Make <em>' + p[0] + ' rows of ' + p[1] + '</em>.', short: 'make ' + p[0] + ' rows of ' + p[1],
      why: 'Go down ' + p[0] + ' rows. Go across ' + p[1] + '. Tap that circle.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: rows', n: 4, gen: function (k) { return [I.rows, I.each, function () { return I.total(2, 3); }, I.rows][k](); } },
    { name: 'Level 2: add the rows', n: 4, gen: function (k) { return [I.match, function () { return I.build(2); }, function () { return I.total(3, 4); }, function () { return I.build(3); }][k](); } },
    { name: 'Level 3: bigger arrays', n: 4, gen: function (k) { return [function () { return I.build(3); }, function () { return I.total(4, 5); }, I.match, function () { return I.total(4, 5); }][k](); } }
  ];
  var checkSet = function () { return [I.rows(), I.build(2), I.build(3), I.total(3, 5), I.each(), I.total(2, 5)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Rows of shtenders', run: function (sc) {
    PV.show(sc, STAGE.say('Look at the <em>rows</em> of shtenders!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Boys look down long rows of shtenders in a beis medrash"><div class="side">' +
      '<p>Each row has the same number.</p><p>How many in all?</p><p>Do we count one by one?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Rows of shtenders', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Just look. Which has more counters?', show: '<div class="partrow">' + PV.toks(0, { r: 3, c: 3 }) + '<span style="width:30px"></span>' + PV.toks(0, { r: 2, c: 3 }) + '</div>', opts: ['the left one', 'the right one', 'They are the same'], keep: true, right: 0, n: 'the left one',
      why: 'Same rows of 3. The left one has one more row.', pay: 'One more row means more!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 15, say: 'Warm-up! What is 5 + 5 + 5?', show: '<div class="num" style="text-align:center">5 + 5 + 5 = <span style="color:#e0452b">?</span></div>', why: '5, 10, <b>15</b>.', pay: '15!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, (function (it) { it.say = 'Warm-up! ' + it.say; it.pay = 'Even numbers end in 0, 2, 4, 6, 8!'; return it; })(PV.oeAll('even', 12, 11, 99)), 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: rows', run: function (sc) {
    worked(sc, 'An <em>array</em> has equal rows.', A(3, 4), ['Rows go across.', 'Count the rows: 3.', 'Each row has 4.'], '3 rows of 4.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: add the rows', run: function (sc) {
    worked(sc, 'Add the rows to find <em>all</em>.', A(3, 4), ['Row 1: 4.', 'Row 2: 4 more. 4 + 4 = 8.', 'Row 3: 4 more. 8 + 4 = 12.'], '4 + 4 + 4 = 12.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: write it', run: function (sc) {
    worked(sc, 'Write it as <em>adding</em>.', A(2, 5), ['2 rows of 5.', 'Write 5 for each row.', '5 + 5 = 10.'], 'One number for each row.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Go down 2 rows. Then across 4.', false]; var it = I.build(2); it.r = 2; it.c = 4; it.ansText = '2 rows of 4'; it.say = 'Make <em>2 rows of 4</em> with me.'; it.why = 'Go down 2 rows. Go across 4. Tap that circle.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Add one number for each row.', true];
    PV.ask(sc, { kind: 'who', say: 'How many in all? Who\'s right?', show: A(2, 5),
      opts: [{ name: 'Avi', say: '2 + 5 = 7', pic: PIC.avi }, { name: 'Eli', say: '5 + 2 = 7', pic: PIC.eli }, { name: 'Chaim', say: '5 + 5 = 10', pic: PIC.chaim }], right: 2,
      why: 'Add the rows: 5 + 5. Not 2 + 5. Eli added the same 2 numbers.', pay: 'Chaim added the rows!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the rows. Write that many numbers.', true]; PV.ask(sc, I.match(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.ask(sc, I.total(2, 3), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: set up shtenders for three shiurim, then count them by adding rows */
  var ORD = [[3, 4, 'Mishnayos shiur'], [5, 2, 'Chumash shiur'], [4, 4, 'Gemara shiur'], [3, 3, 'Halacha shiur'], [2, 5, 'Navi shiur']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Set up the shtenders', run: function bigRun(sc) {
    var o = ORD[oi], r = o[0], c = o[1], n = r * c; window.__big = { ask: true }; STAGE.item();
    var it = { kind: 'arr', r: r, c: c, ansText: r + ' rows of ' + c, say: o[2] + ': set up <em>' + r + ' rows of ' + c + '</em>.', why: 'Go down ' + r + ' rows. Go across ' + c + '. Tap that circle.', pay: 'Set up!' };
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; }
      PV.ask(sc, { kind: 'pad', act: 'addrows', n: n, say: 'How many shtenders? Add the rows.', show: A(r, c), why: rep(c, r) + ' = <b>' + n + '</b>.', pay: n + ' shtenders!' }, 'learn', function () {
        PV.log.product.push({ who: o[2], slip: r + ' rows of ' + c + ' = ' + n }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); });
    }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Shiur ' + (oi + 1) + ' of ' + ORD.length + '</p>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Set up the shtenders', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Of these three, which needs the most?', show: '<div class="partrow">' + ORD.slice(0, 3).map(function (o) { return '<div style="text-align:center">' + PV.toks(0, { r: o[0], c: o[1] }) + '<p style="margin:2px 0;font-weight:800">' + o[2].split(' ')[0] + '</p></div>'; }).join('<span style="width:20px"></span>') + '</div>', opts: ORD.slice(0, 3).map(function (o) { return o[2]; }), right: 2, n: 'Gemara shiur',
      why: '12, 10 and 16. The Gemara shiur has <b>16</b>.', pay: 'The Gemara shiur!' }, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali got 9. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali">' + A(4, 3) + '</div><p style="text-align:center;font-size:28px;font-weight:800;margin:4px 0">3 + 3 + 3 = 9</p>',
      opts: ['He missed a row.', 'He should add 4 + 3.', 'The rows are not equal.'], right: 0, n: 'missed a row',
      why: 'There are 4 rows, not 3. Add 3 four times.', pay: 'Count every row!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', act: 'addrows', n: 12, say: 'Fix it. Add all 4 rows.', show: A(4, 3), why: '3 + 3 + 3 + 3 = <b>12</b>.', pay: '12!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(21, 98);
    var items = [
      PV.oeAll(n % 2 ? 'odd' : 'even', n, 11, 99),
      { kind: 'pad', act: 'scale', n: 7, say: 'How many boys voted Zoo?', show: '<div class="partshow">' + PV.bars(['Zoo', 'Farm', 'Park', 'Boats'], [7, 4, 5, 2]) + '</div>', why: 'Top of the Zoo bar: <b>7</b>.' },
      { kind: 'pick', say: 'What part is shaded?', show: '<div class="partshow">' + PV.part('circle', 2, { shaded: [0] }) + '</div>', opts: ['one half', 'one third', 'one fourth'], right: 0, n: 'one half', why: '2 equal parts, 1 shaded: <b>one half</b>.' },
      I.total(2, 4)
    ];
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2c6aad">Mixed review · ' + (i + 1) + ' of 4</p>' }); };
    one();
  } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('I can add the rows of an <em>array</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Rows of shtenders in a beis medrash"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your beis medrash</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> find rows in an egg box. Add the rows.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-rows-folding-chairs.webp','Long rows of folding chairs in a hall'],['/pics/g2m-classroom-desk-rows.webp','Rows of desks and chairs in a classroom']], id: 'g2-num2', skill: 'I can find the total in an array by adding equal rows.', builds: 'Odd and even numbers', grower: { label: 'Shtender rows', slots: 40 }, screens: S }); });
})();
