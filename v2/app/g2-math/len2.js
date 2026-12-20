/* v2/app/g2-math/len2.js: Grade 2 Math, Unit 4 (measurement), Lesson 5, from 1.0 MATH.MEAS (Grade 2 "Centimeters; compare lengths").
   I can measure in centimeters and find how much longer. Builds on Lesson 4 (measure in inches with a ruler).
   Story: bookmarks for the first graders' Chumash party. Rulers are drawn as the math model; scenes come from the library. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-meas0402-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var two = function (a, b) { return '<div>' + PV.ruler(0, a, { cm: true, color: '#c0392b' }) + '</div><div>' + PV.ruler(0, b, { cm: true, color: '#2c6aad' }) + '</div>'; };
  var EST = [['a crayon', 9, ['9 cm', '9 inches', '90 cm']], ['an eraser', 5, ['5 cm', '5 inches', '50 cm']], ['a Chumash', 25, ['25 cm', '25 inches', '2 cm']], ['a pencil', 18, ['18 cm', '18 inches', '1 cm']]];
  var I = {
    tap: function (lo, hi) { var n = R(lo, hi); return { kind: 'rmeas', cm: true, start: 0, n: n, ansText: n + ' cm', say: 'Tap the number where it ends.', short: 'a ' + n + ' cm bookmark', why: 'It starts at 0 and ends at ' + n + ': <b>' + n + ' cm</b>.' }; },
    read: function () { var s = R(1, 8), n = R(4, 14); return { kind: 'rmeas', cm: true, start: s, n: n, ansText: n + ' cm', say: 'Not at 0! How many centimeters long?', short: 'from ' + s + ' to ' + (s + n),
      why: 'From ' + s + ' to ' + (s + n) + ': ' + (s + n) + ' − ' + s + ' = <b>' + n + ' cm</b>.' }; },
    cut: function () { var n = R(8, 16); return { kind: 'rcut', cm: true, from: n - R(3, 6), n: n, color: '#3c9a5f', ansText: n + ' cm', say: 'Make a bookmark <em>' + n + ' cm</em> long.', short: 'cut ' + n + ' cm', why: 'Stretch it until it ends at ' + n + '.' }; },
    longer: function () { var b = R(4, 14), a = b + R(2, 9); return { kind: 'pad', n: a - b, say: 'How much longer is red than blue?', show: two(a, b), short: a + ' cm and ' + b + ' cm',
      why: 'Red ' + a + ', blue ' + b + '. ' + a + ' − ' + b + ' = <b>' + (a - b) + ' cm</b>.' }; },
    more: function () { var n = R(3, 8), cm = R(0, 1) === 1, r = cm ? 'smaller' : 'bigger', o = ['bigger', 'smaller', 'the same'].sort(function () { return Math.random() - .5; });   /* both ways, choices shuffled (MISTAKES 3c, 3d) */
      return { kind: 'pick', say: cm ? 'This is ' + n + ' cm. In inches, the number is?' : 'This is ' + n + ' inches. In cm, the number is?', show: PV.ruler(0, n, cm ? { cm: true } : {}), opts: o, right: o.indexOf(r), n: r, short: n + (cm ? ' cm in inches' : ' inches in cm'),
      why: cm ? 'Inches are big. You need <b>fewer</b> of them: the number is smaller.' : 'Centimeters are small. You need <b>more</b> of them.' }; },
    est: function () { var e = PV.pick(EST), o = e[2].slice().sort(function () { return Math.random() - .5; }); return { kind: 'pick', say: 'About how long is ' + e[0] + '?', opts: o, right: o.indexOf(e[2][0]), n: e[2][0], short: e[0],
      why: e[0].charAt(0).toUpperCase() + e[0].slice(1) + ' is about <b>' + e[2][0] + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: measure in cm', n: 4, gen: function (k) { return [function () { return I.tap(4, 12); }, function () { return I.tap(10, 25); }, I.cut, I.est][k](); } },
    { name: 'Level 2: not at 0', n: 4, gen: function (k) { return [I.read, I.more, I.read, I.est][k](); } },
    { name: 'Level 3: how much longer', n: 4, gen: function (k) { return [I.longer, I.read, I.longer, I.cut][k](); } }
  ];
  var checkSet = function () { return [I.tap(6, 25), I.read(), I.longer(), I.est(), I.more(), I.longer()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Bookmarks', run: function (sc) {
    PV.show(sc, STAGE.say('The first graders get their <em>Chumashim</em>!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Two boys stretch a measuring tape along a table in a beis medrash"><div class="side">' +
      '<p>We will make bookmarks.</p><p>Each must fit just right.</p><p>We need a small unit.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Bookmarks', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Look at the rulers. Which unit is smaller?', show: '<div>' + PV.ruler(0, 0, {}) + '</div><div>' + PV.ruler(0, 0, { cm: true }) + '</div>', opts: ['inch (top)', 'centimeter (bottom)', 'They are the same'], keep: true, right: 1, n: 'centimeter',
      why: 'The bottom marks are closer. A <b>centimeter</b> is smaller.', pay: 'Centimeters are small!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'rmeas', start: 0, n: 5, say: 'Warm-up! Tap where the ribbon ends.', why: 'It ends at 5: <b>5 inches</b>.', pay: '5 inches!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, say: 'Warm-up! What is 15 − 8?', show: '<div class="num" style="text-align:center">15 − 8 = <span style="color:#e0452b">?</span></div>', why: '8 + 7 = 15. So <b>7</b>.', pay: '7!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: centimeters', run: function (sc) {
    worked(sc, 'A <em>centimeter</em> is a small unit.', '<div>' + PV.ruler(0, 1, { cm: true }) + '</div>', ['This red piece is 1 cm.', 'About as wide as your littlest finger.', 'We write cm.'], '1 centimeter is small.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: measure in cm', run: function (sc) {
    worked(sc, 'Measure in cm the <em>same way</em>.', '<div>' + PV.ruler(0, 12, { cm: true, color: '#3c9a5f' }) + '</div>', ['Start at 0.', 'Find where it ends: 12.', 'The bookmark is 12 cm.'], 'Start at 0. Read the end.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: not at 0', run: function (sc) {
    worked(sc, 'What if it does <em>not</em> start at 0?', '<div>' + PV.ruler(2, 7, { cm: true, color: '#8e44ad' }) + '</div>', ['This one starts at 2. It ends at 9.', 'Count the spaces: 3, 4, 5 and on to 9.', 'Or end minus start: 9 − 2 = <b>7 cm</b>.'], 'End minus start.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: how much longer', run: function (sc) {
    worked(sc, 'How much <em>longer</em>? Subtract.', two(15, 9), ['Red is 15 cm.', 'Blue is 9 cm.', '15 − 9 = 6. Red is 6 cm longer.'], 'Longer minus shorter.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start at 0. Find the end.', false]; var it = I.tap(7, 7); it.say = 'Measure with me. Where does it end?'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Where does it start?', true];
    PV.ask(sc, { kind: 'who', say: 'How long is it? Who\'s right?', show: PV.ruler(3, 8, { cm: true }),
      opts: [{ name: 'Chaim', say: '11 cm, it ends at 11', pic: PIC.chaim }, { name: 'Avi', say: '8 cm, from 3 to 11', pic: PIC.avi }, { name: 'Eli', say: '14 cm, 11 + 3', pic: PIC.eli }], right: 1,
      why: 'It starts at 3. 11 − 3 = 8 cm. Eli added the start.', pay: 'Avi saw it starts at 3!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find both numbers. Then subtract.', true]; PV.ask(sc, I.longer(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.ask(sc, I.est(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: cut three bookmarks for the Chumash party, then compare two */
  var BK = [[12, 'Bereishis'], [15, 'Shemos'], [9, 'Vayikra'], [20, 'Bamidbar'], [6, 'Devarim']], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Cut the bookmarks', run: function bigRun(sc) {
    var b = BK[bi]; window.__big = { ask: true }; STAGE.item();
    var it = { kind: 'rcut', cm: true, from: 5, n: b[0], color: ['#3c9a5f', '#2c6aad', '#8a5cc2'][bi], ansText: b[0] + ' cm', say: 'A bookmark for ' + b[1] + ': <em>' + b[0] + ' cm</em>.', why: 'Stretch it until it ends at ' + b[0] + '.', pay: 'Just right!' };
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: b[1], slip: b[0] + ' cm' }); bi++; if (bi < BK.length) bigRun(sc); else PV.go(); },
      { head: '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Bookmark ' + (bi + 1) + ' of ' + BK.length + '</p>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Cut the bookmarks', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, say: 'How much longer is Shemos than Vayikra?', show: two(15, 9), why: '15 − 9 = <b>6 cm</b>.', pay: '6 cm longer!' }, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says it is 9 cm. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali"></div>' + PV.ruler(1, 8, { cm: true }),
      opts: ['It does not start at 0.', 'Centimeters are too small.', 'He should count the lines.'], right: 0, n: 'not at 0',
      why: 'It starts at 1. 9 − 1 = 8 cm.', pay: 'Check where it starts!' }, 'learn', function () {
      PV.ask(sc, { kind: 'rmeas', cm: true, start: 1, n: 8, say: 'Fix it. How many centimeters long?', why: 'From 1 to 9: 9 − 1 = <b>8 cm</b>.', pay: '8 cm!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(21, 98);
    var items = [
      { kind: 'pad', act: 'addrows', n: 12, say: 'Add the rows. How many in all?', show: '<div class="partshow">' + PV.toks(0, { r: 3, c: 4 }) + '</div>', why: '4 + 4 + 4 = <b>12</b>.' },
      PV.oeAll(n % 2 ? 'odd' : 'even', n, 11, 99),
      { kind: 'rmeas', start: 0, n: 9, say: 'Tap where the ribbon ends.', why: 'It ends at 9: <b>9 inches</b>.' },
      I.longer()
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
    PV.show(sc, STAGE.say('I can measure in <em>centimeters</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Two boys measure a table in a beis medrash"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your bookmarks</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> measure your Chumash in cm.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-colored-paper-stack.webp','A stack of paper in every color'],['/pics/g2m-green-paper-stack.webp','Sheets of green and yellow paper']], id: 'g2-len2', skill: 'I can measure in centimeters and find how much longer.', builds: 'Measuring in inches with a ruler', grower: { label: 'Bookmark box', slots: 40 }, screens: S }); });
})();
