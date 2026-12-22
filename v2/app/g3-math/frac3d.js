/* v2/app/g3-math/frac3d.js: Grade 3 Math, Unit 4, Lesson 15, from 1.0 MATH.FRAC.L04.05 ("Compare fractions with the same top or bottom").
   I can compare two fractions with the same top or the same bottom. Builds on frac3b (equal fractions) and frac3c (wholes).
   Story: two kugel pans at the Shabbos table, cut into different numbers of pieces. New kind `fcmp` (pv.js): shade each fraction on its pan, then tap <, = or >.
   Big moment: settle three kugel questions; a wrong sign shows the pans side by side. Template: docs/v2-g2-math/LESSON-TEMPLATE.md.
   Scene (S1, seat L23-G3 2026-12-22): the story picture stays; the fraction model he works on sits on a board in it (PV.run board), and each first-try right answer adds a square of kugel. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-frac0405-today.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var NM = { 2: 'halves', 3: 'thirds', 4: 'fourths', 5: 'fifths', 6: 'sixths', 8: 'eighths' }, turn = 0;
  var sg = function (a1, b1, a2, b2) { return a1 * b2 > a2 * b1 ? '>' : a1 * b2 < a2 * b1 ? '<' : '='; };
  var mk = function (a1, b1, a2, b2, o) { var g = sg(a1, b1, a2, b2), it = { kind: 'fcmp', act: !(o && o.bare), a1: a1, b1: b1, a2: a2, b2: b2, n: g, say: o && o.bare ? a1 + '/' + b1 + ' or ' + a2 + '/' + b2 + '? Tap <, = or >.' : 'Which pan has more kugel?', short: a1 + '/' + b1 + ' ' + a2 + '/' + b2 };   /* bare (numbers only): no board on the pans, and the ask names the two numbers (fresh review 2) */
    it.why = g === '=' ? 'They cover the same part of the pan: <b>' + a1 + '/' + b1 + ' = ' + a2 + '/' + b2 + '</b>.' : b1 === b2 ? 'Same size pieces. ' + Math.max(a1, a2) + ' pieces is more: <b>' + a1 + '/' + b1 + ' ' + g + ' ' + a2 + '/' + b2 + '</b>.'
      : 'Both have ' + a1 + (a1 === 1 ? ' piece' : ' pieces') + '. ' + NM[Math.min(b1, b2)].charAt(0).toUpperCase() + NM[Math.min(b1, b2)].slice(1) + ' are bigger: <b>' + a1 + '/' + b1 + ' ' + g + ' ' + a2 + '/' + b2 + '</b>.';
    for (var k in o || {}) it[k] = o[k]; return it; };
  var I = {
    bottom: function (o) { var b = PV.pick([4, 6, 8]), a1 = R(1, b - 1), a2 = R(1, b - 1); while (a2 === a1) a2 = R(1, b - 1); return mk(a1, b, a2, b, o); },
    /* two names for one share (equal fractions from frac3b), never the same fraction twice (MATH-G3-FRAC-FIX) */
    eq: function (o) { var p = PV.pick([[1, 2, 2, 4], [1, 2, 3, 6], [1, 2, 4, 8], [1, 3, 2, 6], [2, 3, 4, 6], [1, 4, 2, 8], [3, 4, 6, 8]]); if (R(0, 1)) p = [p[2], p[3], p[0], p[1]]; return mk(p[0], p[1], p[2], p[3], o); },
    top: function (o) { var a = PV.pick([1, 1, 2, 3]), bs = [2, 3, 4, 6, 8].filter(function (b) { return b > a; }), b1 = PV.pick(bs), b2 = PV.pick(bs); while (b2 === b1) b2 = PV.pick(bs); return mk(a, b1, a, b2, o); }
  };
  var KEPT = PV.keep(I, function (it) { var k = it.kind; return k === 'fline' || k === 'fcut' ? it.a + '/' + it.d : k === 'fbar' ? it.n + '/' + it.d : k === 'trays' ? it.n + '/' + it.b : k === 'fcmp' ? it.a1 + '/' + it.b1 + it.n + it.a2 + '/' + it.b2 : null; });   /* the grower shows the fractions he made (review l23g3-s1-fresh3) */
  var LEVELS = [
    { name: 'Level 1: pieces and parts', n: 2, gen: function (k) { return [function () { return [mk(3, 8, 5, 8), mk(2, 6, 5, 6), mk(3, 4, 1, 4)][turn++ % 3]; }, function () { return I.eq(); }, function () { return mk(1, 3, 1, 6); }, function () { return I.eq(); }][k](); } },
    { name: 'Level 2: same number of pieces', n: 2, gen: function (k) { return [function () { return I.top(); }, function () { return I.bottom(); }, function () { return I.bottom({ pre: true }); }, function () { return I.top({ pre: true }); }][k](); } },
    { name: 'Level 3: no pans', n: 2, gen: function (k) { return [function () { return I.top({ bare: true }); }, function () { return I.bottom({ bare: true }); }, function () { return I.top({ bare: true }); }, function () { return I.bottom({ bare: true }); }][k](); } }
  ];
  var checkSet = function () { return [I.bottom({ pre: true }), I.top({ bare: true }), I.top({ pre: true }), I.bottom(), I.top({ bare: true }), I.eq({ pre: true })].sort(function () { return Math.random() - .5; }); };   /* shuffled: '=' is not always last */
  var pans = function (a1, b1, a2, b2) { return '<div class="fbars"><div class="fbrow"><span class="fbl">' + a1 + '/' + b1 + '</span><div class="fbar mine">' + PV.fbarH(b1, a1) + '</div></div><div class="fbrow"><span class="fbl">' + a2 + '/' + b2 + '</span><div class="fbar mine">' + PV.fbarH(b2, a2) + '</div></div></div>'; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Two kugel pans', run: function (sc) {
    PV.show(sc, STAGE.say('Which piece is <em>bigger</em>?') + '<img src="' + PIC.scene + '" alt="Two boys at a Shabbos table each hold a piece of kugel from two pans cut into different numbers of pieces" style="display:block;max-width:100%;max-height:150px;margin:0 auto 6px;border-radius:12px">' +
      PV.pair([{ text: 'One pan is cut in <b>3</b>.' }, { text: 'One pan is cut in <b>6</b>.' }], 'The pans are the same size. Which piece is bigger?', 'The question'));
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Two kugel pans', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which piece is bigger?', show: pans(1, 3, 1, 6), opts: ['1/3', '1/6', 'The same'], right: 0, n: '1/3',
      why: 'Cut in fewer pieces, each piece is bigger: <b>1/3</b>.', pay: '1/3! Fewer pieces, bigger pieces.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'trays', b: 3, w: 3, n: 6, say: 'Warm-up! Shade 6/3.', why: '6 thirds fill 2 trays: <b>6/3 = 2</b>.', pay: '6/3 = 2!' }; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'sign', a: 58, b: 85, n: '<', say: 'Warm-up! Tap the right sign.' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  /* TEACH (1b, review l23g3-s1-fresh3): Watch me plays the way on the picture's board (PV.playDemo), then Together right after */
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: same bottom', run: function (sc) {
    PV.playDemo(sc, 'Which pan has more kugel?', mk(3, 8, 5, 8), [
      { line: 'Same bottom: the pieces are the same size.' },
      { line: 'I shade 3/8.', sel: ['[data-c1="1"]', '[data-c1="2"]', '[data-c1="3"]'] },
      { line: 'I shade 5/8.', sel: ['[data-c2="1"]', '[data-c2="2"]', '[data-c2="3"]', '[data-c2="4"]', '[data-c2="5"]'] },
      { line: '3 pieces is less than 5. <b>3/8 < 5/8</b>.', mark: '[data-g="<"]', wait: 1800 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Shade both pans. Then look.', false]; var it = mk(2, 6, 5, 6); it.pay = '2/6 < 5/6!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: same top', run: function (sc) {
    PV.playDemo(sc, 'Which pan has more kugel?', mk(1, 3, 1, 6), [
      { line: 'Same top: 1 piece each.' },
      { line: 'I shade 1/3. Then 1/6.', sel: ['[data-c1="1"]', '[data-c2="1"]'] },
      { line: 'A third is a bigger piece. <b>1/3 > 1/6</b>.', mark: '[data-g=">"]', wait: 1800 }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which pan has bigger pieces?', true];
    PV.ask(sc, { kind: 'who', say: '1/3 or 1/6: which is more? Who\'s right?', show: pans(1, 3, 1, 6),
      opts: [{ name: 'Naftali', say: '1/6: 6 is bigger', pic: PIC.naftali }, { name: 'Eli', say: 'The same: both have a 1', pic: PIC.eli }, { name: 'Avi', say: '1/3: bigger pieces', pic: PIC.avi }], right: 2,
      why: 'Cut in 3, each piece is bigger: <b>1/3 > 1/6</b>. Eli looked only at the tops.', pay: 'Avi looked at the pieces!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: same pan', run: function (sc) {
    worked(sc, 'Compare only the <em>same size</em> whole.', pans(2, 4, 2, 6),
      ['Both pans are the same size.', '2/4: two big pieces.', '2/6: two smaller pieces.', '2/4 > 2/6.'], 'Same whole, then compare.');
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same top: the smaller bottom is more.', true]; PV.ask(sc, I.top(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same bottom: count the pieces.', true]; PV.ask(sc, I.bottom({ pre: true }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('Same bottom: count. Same top: <em>size</em>.') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Two boys at a Shabbos table each hold a piece of kugel"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your kugel answers</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> on Shabbos, which is more: 1/4 of the kugel or 1/8?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ lean: true, game: { game: 'bakery', skill: 'MATH.FRAC.L04.05' }, shufPicks: true, board: [3, 74, 97, 99],   /* every fraction model of the lesson sits on a board in the scene (S1) */
    scene: { pic: PIC.scene, alt: 'Two boys with forks look at two kugel pans on the Shabbos table',
    /* every first-try right answer adds a square of kugel (drawn below) */
    grows: { drawn: true },
    draw: function (grew) { var P = KEPT.slice(-8), k = P.length, h = '';
      for (var i = 0; i < k; i++) { var x = 67 + (i % 4) * 8.6, y = 6 + Math.floor(i / 4) * 7; h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="' + PV.keepTag + 'left:' + x + '%;top:' + y + '%;transform:translate(-50%,-50%);width:8.2%;height:5.4%;border-radius:2px;background:linear-gradient(135deg,#f3c76b,#c98a2b);border:1px solid #7a4e0e">' + P[i] + '</span>'; }
      return h; } }, photos: [['/pics/potato-kugel-in-oven.webp', 'A potato kugel in the oven']], id: 'g3-frac3d', skill: 'I can compare two fractions with the same top or the same bottom.', builds: 'Equal fractions, and fractions that are wholes', grower: { label: 'Kugel pieces', slots: 40 }, screens: S }); });
})();
