/* v2/app/g3-math/word3.js: Grade 3 Math, Unit 2, Lesson 10, from 1.0 MATH.OPS.L04.09 ("Two-step stories: find step 1, then use it").
   I can solve a two-step story: find the number the story does not tell, then use it. Builds on div2 (divide) and est2 (is it reasonable?).
   Story: the class plans a siyum. New kind `two` (pv.js): he picks the sign for step 1 and works it out; the answer drops into step 2.
   Scene (S1, seat L23-G3 2026-12-22): the juice stand; the step plan is on a board on the ground of the picture, and each first-try right answer stacks a juice box on the counter.
   Big moment: three siyum jobs planned step by step; a wrong sign or answer shows what step 1 makes. Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-ops0409-today.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp' };
  /* story makers: each sentence 8 words or fewer */
  var T = {
    chairs: function (a, b, c) { a = a || R(3, 6); b = b || R(4, 8); c = c || R(3, 9); return { a: a, op1: '×', b: b, r1: a * b, op2: '+', c: c, n: a * b + c, say: 'How many chairs in all?',
      story: 'Shlomo sets ' + a + ' rows of ' + b + ' chairs. Then he adds ' + c + ' more.', why: a + ' × ' + b + ' = ' + a * b + '. ' + a * b + ' + ' + c + ' = <b>' + (a * b + c) + '</b>.' }; },
    juice: function (a, b, c) { a = a || R(3, 6); b = b || R(4, 6); c = c || R(2, 7); return { a: a, op1: '×', b: b, r1: a * b, op2: '−', c: c, n: a * b - c, say: 'How many are left?',
      story: 'Dovid buys ' + a + ' packs of ' + b + ' juice boxes. He gives ' + c + ' away.', why: a + ' × ' + b + ' = ' + a * b + '. ' + a * b + ' − ' + c + ' = <b>' + (a * b - c) + '</b>.' }; },
    cookies: function () { var a = R(2, 5), b = R(5, 9), c = R(2, 6); return { a: a, op1: '×', b: b, r1: a * b, op2: '−', c: c, n: a * b - c, say: 'How many cookies are left?',
      story: 'Mordechai bakes ' + a + ' trays of ' + b + ' cookies. The boys eat ' + c + '.', why: a + ' × ' + b + ' = ' + a * b + '. ' + a * b + ' − ' + c + ' = <b>' + (a * b - c) + '</b>.' }; },
    shelves: function (k, q, b) { k = k || R(3, 5); q = q || R(4, 8); b = b || R(2, 6); var a = k * q - b; return { a: a, op1: '+', b: b, r1: k * q, op2: '÷', c: k, n: q, say: 'How many go on each shelf?',
      story: 'Hillel has ' + a + ' seforim. He gets ' + b + ' more. He puts the same on ' + k + ' shelves.', why: a + ' + ' + b + ' = ' + k * q + '. ' + k * q + ' ÷ ' + k + ' = <b>' + q + '</b>.' }; },
    stickers: function (k, q, b) { k = k || 4; q = q || R(5, 9); b = b || R(3, 9); var a = k * q - b; return { a: a, op1: '+', b: b, r1: k * q, op2: '÷', c: k, n: q, say: 'How many does each boy get?',
      story: 'Yaakov has ' + a + ' stickers. Zevi gives him ' + b + ' more. ' + k + ' boys share them equally.', why: a + ' + ' + b + ' = ' + k * q + '. ' + k * q + ' ÷ ' + k + ' = <b>' + q + '</b>.' }; },
    pages: function (p, d, w) { d = d || R(3, 6); w = w || R(4, 8); p = p || d * w + R(2, 5) * 5; return { a: w, op1: '×', b: d, r1: w * d, op2: '−', c: p, rev: true, n: p - w * d, say: 'How many pages are left?',
      story: 'Baruch\'s masechta has ' + p + ' pages. He learns ' + w + ' pages a day. He learns for ' + d + ' days.', why: w + ' × ' + d + ' = ' + w * d + ' pages learned. ' + p + ' − ' + w * d + ' = <b>' + (p - w * d) + '</b>.' }; },
    /* "more" here means take away: he cannot pick the sign from one word (MISTAKES 7b) */
    cups: function () { var a = R(3, 5), b = R(4, 6), need = a * b + R(3, 12); return { a: a, op1: '×', b: b, r1: a * b, op2: '−', c: need, rev: true, n: need - a * b, say: 'How many more cups does he need?',
      story: 'Shimon needs ' + need + ' cups. He has ' + a + ' packs of ' + b + ' cups.', why: a + ' × ' + b + ' = ' + a * b + ' cups he has. ' + need + ' − ' + a * b + ' = <b>' + (need - a * b) + '</b>.' }; }
  };
  var KEPT = [];   /* the grower shows what he made: each juice box carries an answer */
  var two = function (m) { var it = m(); it.kind = 'two'; it.act = true; it.onRight = function () { KEPT.push(String(it.n)); }; it.box = [16, 64, 88, 99]; it.short = it.story; return it; };   /* the plan on a board on the ground of the scene (S1) */
  var stepq = function () { var t = PV.pick([T.pages(), T.shelves(), T.juice()]), s1 = t.rev ? t.a + ' × ' + t.b : t.a + ' ' + t.op1 + ' ' + t.b;
    var bad1 = t.rev ? t.c + ' − ' + t.a : t.a + ' ' + (t.op1 === '×' ? '+' : '×') + ' ' + t.b, bad2 = t.rev ? t.c + ' + ' + t.b : t.a + ' − ' + t.b;
    var opts = [s1, bad1, bad2], o = opts.slice().sort(function () { return Math.random() - .5; });
    return { kind: 'pick', say: 'What is step 1?', show: '<div class="tstory">' + t.story + '</div>', opts: o, right: o.indexOf(s1), n: s1, short: 'step1 ' + t.story,
      why: 'Step 1 finds the number the story does not tell: <b>' + s1 + ' = ' + t.r1 + '</b>.' }; };
  var LEVELS = [
    { name: 'Level 1: times, then one more step', n: 2, gen: function (k) { return [function () { return two(T.chairs); }, function () { return two(T.juice); }, function () { return two(T.cookies); }, function () { return two(T.chairs); }][k](); } },
    { name: 'Level 2: add, then share', n: 2, gen: function (k) { return [function () { return two(T.shelves); }, function () { return two(T.stickers); }, stepq, function () { return two(T.shelves); }][k](); } },
    { name: 'Level 3: any two steps', n: 2, gen: function (k) { return [function () { return two(T.pages); }, function () { return two(T.cups); }, function () { return two(T.juice); }, function () { return two(T.stickers); }][k](); } }
  ];
  var checkSet = function () { return [two(T.chairs), two(T.shelves), stepq(), two(T.cups), two(T.pages), two(T.stickers)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Juice for the siyum', run: function (sc) {
    PV.show(sc, STAGE.say('The class plans a <em>siyum</em>!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="A boy buys packs of juice boxes, and then the friends share them on a bench"><div class="side">' +
      '<p>Dovid buys 4 packs of 5 juice boxes.</p><p>He gives 3 away.</p><p>Are more than 15 left?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Juice for the siyum', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'More than 15 left, or fewer?', show: '<div class="num" style="text-align:center">4 packs of 5. Gives 3 away.</div>', opts: ['More than 15', 'Fewer than 15', 'Just 15'], keep: true, right: 0, n: 'more',
      why: '4 × 5 = 20. 20 − 3 = <b>17</b>. More than 15!', pay: '17! More than 15.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 24, say: 'Warm-up! What is 6 × 4?', show: '<div class="num" style="text-align:center">6 × 4 = <span style="color:#e0452b">?</span></div>', why: '6 × 4 = <b>24</b>.', pay: '24!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, say: 'Warm-up! What is 28 ÷ 4?', show: '<div class="num" style="text-align:center">28 ÷ 4 = <span style="color:#e0452b">?</span></div>', why: '4 × 7 = 28: <b>7</b>.', pay: '7!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  /* TEACH (1b, review l23g3-s1-fresh3): Watch me plays the way on the picture (PV.playDemo), then Together right after */
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: two steps', run: function (sc) {
    PV.playDemo(sc, 'How many chairs in all?', two(function () { return T.chairs(3, 4, 5); }), [
      { line: '3 rows of 4: rows the same size. Times.', sel: '[data-op="×"]' },
      { line: '3 × 4 = 12 chairs.', sel: ['[data-k="1"]', '[data-k="2"]', '[data-k="ck"]'] },
      { line: 'He adds 5 more: plus.', sel: '[data-op="+"]' },
      { line: '12 + 5 = <b>17</b> chairs.', sel: ['[data-k="1"]', '[data-k="7"]'], mark: '[data-k="ck"]', wait: 1800 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Rows: times. Adds more: plus.', false]; var it = two(function () { return T.chairs(5, 4, 3); }); it.pay = '23 chairs!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: add, then share', run: function (sc) {
    PV.playDemo(sc, 'How many go on each shelf?', two(function () { return T.shelves(4, 5, 2); }), [
      { line: '18 seforim and 2 more: plus.', sel: '[data-op="+"]' },
      { line: '18 + 2 = 20.', sel: ['[data-k="2"]', '[data-k="0"]', '[data-k="ck"]'] },
      { line: 'The same on 4 shelves: share.', sel: '[data-op="÷"]' },
      { line: '20 ÷ 4 = <b>5</b> on each shelf.', sel: ['[data-k="5"]'], mark: '[data-k="ck"]', wait: 1800 }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Add first. Then share.', true];
    PV.ask(sc, { kind: 'who', say: 'How many on each shelf? Who\'s right?', show: '<div class="tstory">Hillel has 15 seforim. He gets 3 more. He puts the same on 3 shelves.</div>',
      opts: [{ name: 'Avi', say: '5: 15 ÷ 3', pic: PIC.avi }, { name: 'Naftali', say: '6: 15 + 3 = 18, 18 ÷ 3', pic: PIC.naftali }, { name: 'Eli', say: '18: 15 + 3', pic: PIC.eli }], right: 1,
      why: 'Add first: 18. Then 18 ÷ 3 shelves = <b>6</b>. Avi skipped the 3 more. Eli stopped before sharing.', pay: 'Naftali did both steps!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: gives away', run: function (sc) {
    PV.playDemo(sc, 'How many are left?', two(function () { return T.juice(3, 4, 2); }), [
      { line: '3 packs of 4: times.', sel: '[data-op="×"]' },
      { line: '3 × 4 = 12 juice boxes.', sel: ['[data-k="1"]', '[data-k="2"]', '[data-k="ck"]'] },
      { line: 'He gives 2 away: take away.', sel: '[data-op="−"]' },
      { line: '12 − 2 = <b>10</b> left.', sel: ['[data-k="1"]', '[data-k="0"]'], mark: '[data-k="ck"]', wait: 1800 }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Gives away: take away.', true]; PV.ask(sc, two(T.juice), 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['What do you need first?', true]; PV.ask(sc, stepq(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('Step 1 first. Then <em>step 2</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Friends share juice boxes on a bench"><div>' + STAGE.finish(stars) + '</div></div>' +
      (PV.log.product.length ? '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your siyum plan</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' : '') +   /* no big moment in the lean lesson: no empty report (review 4) */
      '');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ lean: true, game: { game: 'yard', skill: 'MATH.OPS.L04.09' }, shufPicks: true, scene: { pic: PIC.scene, alt: 'A boy buys packs of juice boxes, and then the friends share them on a bench',
    grows: { drawn: true },   /* every first-try right answer stacks a juice box on the counter (drawn below) */
    draw: function (grew) { var P = KEPT.slice(-18), k = P.length, h = '';
      for (var i = 0; i < k; i++) { var row = Math.floor(i / 6), x = 2.5 + (i % 6) * 2.6, y = 60 - row * 6.5;
        h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="' + PV.keepTag + 'left:' + x + '%;top:' + y + '%;width:2.3%;height:6%;transform:translate(-50%,-50%);border-radius:2px;' +
          'background:linear-gradient(#f39c12 0 30%,#fff 30% 42%,#f39c12 42%);border:1px solid #a85d00">' + P[i] + '</span>'; }
      return h; } }, photos: [['/pics/g2m-rows-folding-chairs.webp', 'Rows of folding chairs', 'chairs'], ['/pics/g2m-sticker-sheets.webp', 'Sheets of stickers', 'stickers'], ['/pics/core-math-ops0409-today.webp', 'Friends share juice boxes on a bench']], id: 'g3-word3', skill: 'I can solve a two-step story: find the number the story does not tell, then use it.', builds: 'Dividing, and checking if an answer makes sense', grower: { label: 'Siyum jobs', slots: 40 }, screens: S }); });
})();
