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
  var LEVELS = [
    { name: 'Level 1: pieces and parts', n: 4, gen: function (k) { return [function () { return [mk(3, 8, 5, 8), mk(2, 6, 5, 6), mk(3, 4, 1, 4)][turn++ % 3]; }, function () { return I.bottom(); }, function () { return mk(1, 3, 1, 6); }, function () { return I.eq(); }][k](); } },
    { name: 'Level 2: same number of pieces', n: 4, gen: function (k) { return [function () { return I.top(); }, function () { return I.top(); }, function () { return I.bottom({ pre: true }); }, function () { return I.top({ pre: true }); }][k](); } },
    { name: 'Level 3: no pans', n: 4, gen: function (k) { return [function () { return I.top({ bare: true }); }, function () { return I.bottom({ bare: true }); }, function () { return I.top({ bare: true }); }, function () { return I.bottom({ bare: true }); }][k](); } }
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
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: same bottom', run: function (sc) {
    worked(sc, 'Same bottom: the pieces are the <em>same size</em>.', pans(3, 8, 5, 8),
      ['Both pans are cut in 8.', 'Every piece is the same size.', '5 pieces are more than 3.', '5/8 > 3/8.'], 'Same bottom: more pieces is more.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: same top', run: function (sc) {
    worked(sc, 'Same top: look at the <em>size</em>.', pans(1, 3, 1, 6),
      ['Both have 1 piece.', 'A pan cut in 3 has big pieces.', 'A pan cut in 6 has small pieces.', '1/3 > 1/6.'], 'Same top: smaller bottom is bigger.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: same pan', run: function (sc) {
    worked(sc, 'Compare only the <em>same size</em> whole.', pans(2, 4, 2, 6),
      ['Both pans are the same size.', '2/4: two big pieces.', '2/6: two smaller pieces.', '2/4 > 2/6.'], 'Same whole, then compare.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Shade both pans. Then look.', false]; var it = mk(2, 6, 5, 6); it.pay = '2/6 < 5/6!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which pan has bigger pieces?', true];
    PV.ask(sc, { kind: 'who', say: '1/3 or 1/6: which is more? Who\'s right?', show: pans(1, 3, 1, 6),
      opts: [{ name: 'Naftali', say: '1/6: 6 is bigger', pic: PIC.naftali }, { name: 'Eli', say: 'The same: both have a 1', pic: PIC.eli }, { name: 'Avi', say: '1/3: bigger pieces', pic: PIC.avi }], right: 2,
      why: 'Cut in 3, each piece is bigger: <b>1/3 > 1/6</b>. Eli looked only at the tops.', pay: 'Avi looked at the pieces!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same top: smaller bottom wins.', true]; PV.ask(sc, I.top(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same bottom: count the pieces.', true]; PV.ask(sc, I.bottom({ pre: true }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: three kugel questions at the table */
  var QS = [['Chaim: 2/3 or Avi: 2/8?', 2, 3, 2, 8], ['Dovid: 3/6 or Eli: 5/6?', 3, 6, 5, 6], ['Abba: 1/2 or Zeidy: 1/4?', 1, 2, 1, 4], ['Moshe: 4/5 or Yossi: 4/6?', 4, 5, 4, 6]], qi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Kugel questions', run: function bigRun(sc) {
    var q = QS[qi]; window.__big = { ask: true }; STAGE.item();
    var it = mk(q[1], q[2], q[3], q[4]); it.say = q[0] + ' Who has more? Tap the sign.'; it.pay = q[1] + '/' + q[2] + ' ' + it.n + ' ' + q[3] + '/' + q[4] + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Question ' + (qi + 1), slip: q[1] + '/' + q[2] + ' ' + it.n + ' ' + q[3] + '/' + q[4] }); qi++; if (qi < QS.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="Two boys hold kugel pieces" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Who gets more kugel? Shade both pans.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Kugel questions', run: function (sc) {
    var it = mk(3, 4, 3, 8, { bare: true }); it.say = 'Last one: 3/4 or 3/8? Tap <, = or >.'; it.pay = '3/4 > 3/8!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'No pans', slip: '3/4 > 3/8' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says 1/8 > 1/4. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">1/8 > 1/4 ?</div></div>',
      opts: ['Eighths are smaller pieces. 1/8 < 1/4.', 'Nothing. 8 is more than 4, so he is right.', 'Nothing. They are the same size.'], right: 0, n: 'smaller',
      why: 'Cut in 8, each piece is smaller. 1/8 < 1/4.', pay: '1/8 < 1/4!' }, 'learn', function () {
      var it = mk(1, 8, 1, 4); it.say = 'Fix it. Shade both pans.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'fbar', a: 3, b: 4, d: 8, n: 6, say: 'Shade the same as 3/4.', why: 'Each fourth is 2 eighths: <b>6/8</b>.' },
      { kind: 'pad', n: 3, say: 'How many wholes is 12/4?', show: '<div class="num" style="text-align:center">12/4 = <span style="color:#e0452b">?</span></div>', why: '12 ÷ 4 = <b>3</b>.' },
      I.top({ bare: true }),
      { kind: 'pad', n: 56, say: 'What is 8 × 7?', show: '<div class="num" style="text-align:center">8 × 7 = <span style="color:#e0452b">?</span></div>', why: '8 × 7 = <b>56</b>.' },
      { kind: 'pad', n: 6, say: 'What is 54 ÷ 9?', show: '<div class="num" style="text-align:center">54 ÷ 9 = <span style="color:#e0452b">?</span></div>', why: '9 × 6 = 54: <b>6</b>.' }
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
    PV.show(sc, STAGE.say('Same bottom: count. Same top: <em>size</em>.') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Two boys at a Shabbos table each hold a piece of kugel"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your kugel answers</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> on Shabbos, which is more: 1/4 of the kugel or 1/8?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, board: [3, 74, 97, 99],   /* every fraction model of the lesson sits on a board in the scene (S1) */
    scene: { pic: PIC.scene, alt: 'Two boys with forks look at two kugel pans on the Shabbos table',
    /* every first-try right answer adds a square of kugel (drawn below) */
    grows: { drawn: true },
    draw: function (grew) { var k = Math.min(18, STAGE.state ? STAGE.state().filled : 0), h = '';
      for (var i = 0; i < k; i++) { var x = 70 + (i % 9) * 2.9, y = 6 + Math.floor(i / 9) * 6; h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="left:' + x + '%;top:' + y + '%;transform:translate(-50%,-50%);width:2.6%;height:4.4%;border-radius:2px;background:linear-gradient(135deg,#f3c76b,#c98a2b);border:1px solid #7a4e0e"></span>'; }
      return h; } }, photos: [['/pics/potato-kugel-in-oven.webp', 'A potato kugel in the oven']], id: 'g3-frac3d', skill: 'I can compare two fractions with the same top or the same bottom.', builds: 'Equal fractions, and fractions that are wholes', grower: { label: 'Kugel pieces', slots: 40 }, screens: S }); });
})();
