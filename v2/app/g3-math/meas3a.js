/* v2/app/g3-math/meas3a.js: Grade 3 Math, Unit 5, Lesson 17, from 1.0 MATH.MEAS.L04.01 ("Area: count the squares that cover a shape").
   I can find area by counting the squares that cover a shape. Builds on times1-4 (rows of equal size) and Grade 2 arrays (g2-math num2).
   Story: the boys lay square mats on the sukkah floor. New kind `atile` (pv.js): he taps each floor square to lay a mat; no gaps, no overlaps.
   Big moment: cover three sukkah floors; a wrong count says how many he covered. Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-meas0401-today.webp', avi: '/pics/core-f-cast-avi.webp', chaim: '/pics/core-f-cast-chaim.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var turn = 0;
  var rect = function (r, c) { var a = []; for (var i = 0; i < r; i++) for (var j = 0; j < c; j++) a.push(i + ',' + j); return { rows: r, cols: c, cells: a }; };
  var ell = function (r, c, cr, cc) { var a = []; for (var i = 0; i < r; i++) for (var j = 0; j < c; j++) if (!(i < cr && j >= c - cc)) a.push(i + ',' + j); return { rows: r, cols: c, cells: a }; };   /* a rectangle with its top-right corner cut out */
  var grid = function (f, on, skip) { skip = skip || {}; var h = '<div class="agrid" style="grid-template-columns:repeat(' + f.cols + ',' + Math.min(40, Math.floor(220 / f.cols)) + 'px);grid-auto-rows:' + Math.min(40, Math.floor(220 / f.cols)) + 'px;width:max-content">', set = {}; f.cells.forEach(function (k) { set[k] = 1; });
    for (var r = 0; r < f.rows; r++) for (var c = 0; c < f.cols; c++) { var k = r + ',' + c; h += set[k] ? '<span class="ac fl' + (on && !skip[k] ? ' on' : '') + '"></span>' : '<span class="ac out"></span>'; } return h + '</div>'; };
  var I = {
    cover: function (f) { f = f || (R(0, 1) ? rect(R(2, 4), R(3, 6)) : ell(R(3, 4), R(4, 6), R(1, 2), R(1, 3))); var n = f.cells.length;
      return { kind: 'atile', rows: f.rows, cols: f.cols, cells: f.cells, n: n, say: 'Cover the floor. How much area?', short: 'cover ' + f.rows + 'x' + f.cols + '-' + n,
        why: 'Every square covered, no gaps: <b>' + n + ' square units</b>.' }; },
    bigger: function () { var a = rect(R(2, 4), R(3, 5)), b = ell(R(3, 4), R(3, 5), 1, R(1, 2)); while (a.cells.length === b.cells.length) a = rect(R(2, 4), R(3, 5));
      var na = a.cells.length, nb = b.cells.length, right = na > nb ? 0 : na < nb ? 1 : 2;
      return { kind: 'pick', say: 'Which floor has more area?', show: '<div style="display:flex;gap:22px;justify-content:center;flex-wrap:wrap"><div><p style="text-align:center;margin:0;font-weight:800">Floor A</p>' + grid(a, true) + '</div><div><p style="text-align:center;margin:0;font-weight:800">Floor B</p>' + grid(b, true) + '</div></div>',
        opts: ['Floor A', 'Floor B', 'Same area'], keep: true, right: right, n: ['A', 'B', 'same'][right], short: 'bigger ' + na + '/' + nb, why: 'A has ' + na + ' squares. B has ' + nb + '. <b>' + ['Floor A', 'Floor B', 'Same area'][right] + '</b>.' }; },
    gaps: function () { var f = rect(R(2, 3), R(3, 5)), n = f.cells.length, ok = R(0, 1), g = ok ? 0 : R(2, 4), skip = {}, m = n - g, no = (ok ? [n - 1, n + 1] : [n, n + (R(0, 1) ? 1 : -1)]).sort(function (x, y) { return x - y; });
      f.cells.slice().sort(function () { return Math.random() - .5; }).slice(0, g).forEach(function (k) { skip[k] = 1; });
      return { kind: 'pick', say: 'Is ' + m + ' the area of this floor?', show: grid(f, true, skip), opts: ['Yes, it is ' + m].concat(no.map(function (x) { return 'No, it is ' + x; })), right: ok ? 0 : 1 + no.indexOf(n), keep: true, n: ok ? 'yes' : 'no, ' + n, short: 'gaps ' + n + '/' + g,
        why: ok ? 'Every square has a mat: <b>' + n + ' square units</b>.' : 'Area counts every square, gaps too: <b>' + n + '</b>, not ' + m + '.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: lay the mats', n: 4, gen: function (k) { return [function () { return I.cover([rect(2, 3), rect(2, 4), rect(3, 3)][turn++ % 3]); }, function () { return I.cover(rect(3, 4)); }, I.gaps, function () { return I.cover(rect(2, 5)); }][k](); } },
    { name: 'Level 2: odd shapes', n: 4, gen: function (k) { return [function () { return I.cover(ell(3, 4, 1, 2)); }, I.bigger, function () { return I.cover(); }, I.gaps][k](); } },
    { name: 'Level 3: bigger floors', n: 4, gen: function (k) { return [function () { return I.cover(ell(4, 5, 2, 2)); }, I.bigger, function () { return I.cover(rect(4, 5)); }, I.bigger][k](); } }
  ];
  var checkSet = function () { return [I.cover(rect(3, 4)), I.bigger(), I.cover(ell(3, 5, 1, 2)), I.gaps(), I.cover(rect(2, 6)), I.bigger()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The sukkah floor', run: function (sc) {
    PV.show(sc, STAGE.say('The sukkah floor needs <em>mats</em>!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Boys lay square straw mats edge to edge to cover a sukkah floor"><div class="side">' +
      '<p>Each mat is one square.</p><p>How much floor is there?</p><p>How would you find out?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The sukkah floor', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'How do we find how much floor?', show: grid(rect(3, 4), false), opts: ['Count squares inside it', 'Count the four corners', 'Walk all around the edge'], right: 0, n: 'cover',
      why: 'The squares that cover a floor are its <b>area</b>.', pay: 'Count the squares: area!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, say: 'Warm-up! 3 rows of 4. How many?', show: '<div class="num" style="text-align:center">3 × 4 = <span style="color:#e0452b">?</span></div>', why: '3 × 4 = <b>12</b>.', pay: '12!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'fcut', d: 4, a: 1, say: 'Warm-up! Cut it in 4. Shade 1.', why: '4 equal parts, 1 shaded: <b>1/4</b>.', pay: '1/4!' }; PV.ask(sc, it, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: area', run: function (sc) {
    worked(sc, '<em>Area</em> is the squares that cover it.', grid(rect(2, 3), true),
      ['Each mat is 1 square unit.', 'Cover the whole floor.', 'No gaps. No mats on top of mats.', '6 squares: the area is 6.'], 'Area: count the squares that cover.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: count by rows', run: function (sc) {
    worked(sc, 'Count the squares <em>row by row</em>.', grid(rect(3, 4), true),
      ['Each row has 4 squares.', 'There are 3 rows.', '4, 8, 12.', 'The area is 12 square units.'], 'Rows make counting fast.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: odd shapes', run: function (sc) {
    worked(sc, 'Odd shapes: count <em>every</em> square.', grid(ell(3, 4, 1, 2), true),
      ['The corner is cut out.', 'Top row: 2 squares.', 'The bottom rows: 4 and 4.', '2 + 4 + 4 = 10 square units.'], 'Every square inside counts once.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Go row by row.', false]; var it = I.cover(rect(3, 4)); it.pay = '12 square units!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count every square, not the sides.', true];
    PV.ask(sc, { kind: 'who', say: '3 rows of 4 squares. Who\'s right?', show: grid(rect(3, 4), true),
      opts: [{ name: 'Chaim', say: '12: every square', pic: PIC.chaim }, { name: 'Avi', say: '7: 3 + 4', pic: PIC.avi }, { name: 'Eli', say: '14: all the way around', pic: PIC.eli }], right: 0,
      why: 'Area counts every square: <b>12</b>. 3 + 4 only counts two sides. 14 is around the edge, not inside.', pay: 'Chaim counted every square!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count each floor first.', true]; PV.ask(sc, I.bigger(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The corner is not floor.', true]; PV.ask(sc, I.cover(ell(3, 5, 1, 2)), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: cover three sukkah floors */
  var FL = [['The Levy sukkah', rect(4, 5)], ['The Katz sukkah', ell(4, 5, 2, 2)], ['The shul sukkah', rect(3, 6)], ['The Abergel sukkah', rect(5, 5)]], fi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Cover the floors', run: function bigRun(sc) {
    var f = FL[fi]; window.__big = { ask: true }; STAGE.item();
    var it = I.cover(f[1]); it.say = f[0] + '. Lay the mats.'; it.pay = f[0] + ': ' + it.n + ' square units!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: f[0], slip: it.n + ' square units' }); fi++; if (fi < FL.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="Boys lay mats on a sukkah floor" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Four sukkahs need mats. Cover each floor.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Cover the floors', run: function (sc) {
    var it = I.bigger(); it.say = 'Which sukkah needs more mats?'; it.pay = 'Floor ' + it.n + ' needs more!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'More mats', slip: 'Floor ' + it.n }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says this floor is 14. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali" style="width:84px;height:84px;border-radius:50%;object-fit:cover"></div>' + grid(rect(3, 4), false),
      opts: ['He counted around the edge. Count the squares: 12.', 'He forgot one row.', 'The area is 7.'], right: 0, n: 'edge',
      why: '14 is the way around. The squares inside are 12.', pay: 'Area is inside: 12!' }, 'learn', function () {
      var it = I.cover(rect(3, 4)); it.say = 'Fix it. Lay the mats.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'fline', mode: 'place', d: 4, a: 1, say: 'Tap the mark for 1/4.', why: '4 jumps to 1. Count 1: <b>1/4</b>.' },
      { kind: 'pad', n: 48, say: 'What is 6 × 8?', show: '<div class="num" style="text-align:center">6 × 8 = <span style="color:#e0452b">?</span></div>', why: '6 × 8 = <b>48</b>.' },
      { kind: 'pad', n: 5, say: 'What is 45 ÷ 9?', show: '<div class="num" style="text-align:center">45 ÷ 9 = <span style="color:#e0452b">?</span></div>', why: '9 × 5 = 45: <b>5</b>.' },
      { kind: 'pad', n: 400, say: 'Round 372 to the nearest hundred.', show: '<div class="num" style="text-align:center">372 → <span style="color:#e0452b">?</span></div>', why: 'Tens digit 7: round up to <b>400</b>.' },
      I.cover(rect(3, 5))   /* today's skill in the mixed review (MISTAKES 7) */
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
    PV.show(sc, STAGE.say('Area: the squares that <em>cover</em> it!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Boys lay square straw mats edge to edge to cover a sukkah floor"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your sukkah floors</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> cover a book with sticky notes. How many cover it?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/kabc-pic-mat.webp', 'A woven straw mat with a blue border']], id: 'g3-meas3a', skill: 'I can find area by counting the squares that cover a shape.', builds: 'Times facts and arrays: rows of the same', grower: { label: 'Mats laid', slots: 40 }, screens: S }); });
})();
