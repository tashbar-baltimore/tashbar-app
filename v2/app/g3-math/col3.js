/* v2/app/g3-math/col3.js: Grade 3 Math, add and subtract 3- and 4-digit numbers in columns (MATH.OPS.L04.14; Harcourt Grade 3 order, sources/math-workbooks.md).
   I can add and subtract big numbers in columns. Builds on g2-math add4 and sub2 (trading on the mat within 1,000) and g3-math pv10k (thousands).
   Story: Friday in the kosher bakery. The written column way (kind `col`): start at the ones, carry or trade, one place at a time; check a take-away by adding.
   Big moment: total three Friday orders on the order board; a wrong column shows what he got. Template: docs/v2-g2-math/LESSON-TEMPLATE.md.
   Scene (S1, seat L23-G3 2026-12-22): the bakery; the order he works in columns is pinned on the wall in the picture; fresh rolls fill the wall shelf. */
(function () {
  var R = PV.rnd, F = PV.fmt;
  var PIC = { scene: '/pics/core-c45-p-bakery.webp', alt: 'Friday morning in a kosher bakery', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var big = function (t) { return '<div class="num" style="text-align:center">' + t + '</div>'; };
  var nz = function (k) { var s = ''; for (var i = 0; i < k; i++) s += R(i ? 1 : 1, 9); return +s; };
  var carries = function (a, b) { var c = 0; while (a || b) { if (a % 10 + b % 10 > 9) c++; a = Math.floor(a / 10); b = Math.floor(b / 10); } return c; };
  var trades = function (a, b) { var c = 0; while (b) { if (a % 10 < b % 10) c++; a = Math.floor(a / 10); b = Math.floor(b / 10); } return c; };
  var addPair = function () { for (;;) { var a = R(1000, 6999), b = R(R(0, 1) ? 100 : 1000, 2999); if (a + b < 10000 && carries(a, b) >= 1 && carries(a, b) <= 2) return [a, b]; } };
  var subPair = function () { for (;;) { var a = R(0, 2) ? nz(4) : R(1, 9) * 1000 + R(1, 9) * 10 + R(1, 9), b = R(R(0, 1) ? 120 : 1000, a - 100); if (trades(a, b) >= 1 && trades(a, b) <= 2) return [a, b]; } };
  /* the order slip pinned on the bakery wall in the scene: the order he is working in columns (S1, L23-G3 2026-12-22) */
  var slip = function (a, op, b) { return '<div class="pv-rboard" style="left:33%;top:1%;width:19%;min-height:0;padding:3px 8px;align-items:flex-end;white-space:nowrap;font:900 clamp(11px,1.6vw,21px)/1.12 system-ui,sans-serif;color:#3a2400;transform:rotate(-2deg)">' +
    '<span style="align-self:center;font-size:.62em;color:#7a5a2a">Friday order</span><span>' + F(a) + '</span><span style="border-bottom:3px solid #3a2400;padding-left:.4em">' + op + ' ' + F(b) + '</span><span style="color:#e0452b">?</span></div>'; };
  var I = {
    add: function (p) { p = p || addPair(); return { kind: 'col', act: true, sceneHtml: slip(p[0], '+', p[1]), op: '+', a: p[0], b: p[1], n: p[0] + p[1], say: 'Add in columns.', short: F(p[0]) + ' + ' + F(p[1]), why: F(p[0]) + ' + ' + F(p[1]) + ' = <b>' + F(p[0] + p[1]) + '</b>.' }; },
    sub: function (p) { p = p || subPair(); return { kind: 'col', act: true, sceneHtml: slip(p[0], '−', p[1]), op: '-', a: p[0], b: p[1], n: p[0] - p[1], say: 'Subtract in columns.', short: F(p[0]) + ' − ' + F(p[1]), why: F(p[0]) + ' − ' + F(p[1]) + ' = <b>' + F(p[0] - p[1]) + '</b>.' }; },
    est: function () { var p = addPair(), r = function (x) { return Math.round(x / 100) * 100; }, e = r(p[0]) + r(p[1]), dd = PV.pick(e > 2000 ? [[1000, -1000], [1000, 2000], [-1000, -2000]] : [[1000, -1000], [1000, 2000]]), o = [e, e + dd[0], e + dd[1]].map(F), sh = [0, 1, 2].sort(function () { return Math.random() - .5; });
      return { kind: 'pick', say: 'About how much? Round to hundreds.', show: big(F(p[0]) + ' + ' + F(p[1])), opts: sh.map(function (i) { return o[i]; }), right: sh.indexOf(0), n: F(e), short: 'about ' + F(p[0]) + ' + ' + F(p[1]),
        why: F(p[0]) + ' is about ' + F(r(p[0])) + '. ' + F(p[1]) + ' is about ' + F(r(p[1])) + '. About <b>' + F(e) + '</b>.' }; },
    back: function () { var p = subPair(), d = p[0] - p[1]; return { kind: 'col', act: true, op: '+', a: d, b: p[1], n: p[0], sceneHtml: slip(p[0], '−', p[1]), say: 'Check ' + F(p[0]) + ' − ' + F(p[1]) + ' = ' + F(d) + '. Add back in columns.',   /* he checks in columns, not in his head (review l23g3-s1-fresh3) */ short: 'check ' + F(d) + ' + ' + F(p[1]),
      why: 'Add back: ' + F(d) + ' + ' + F(p[1]) + ' = <b>' + F(p[0]) + '</b>. It matches, so the take-away was right.' }; },
    /* four kinds: two where the word misleads ('more' takes away, 'left' adds), and the why comes from the story, not one word (MISTAKES 7b) */
    story: function () { var t = R(0, 3), p = t === 0 || t === 3 ? addPair() : subPair(), a = F(p[0]), b = F(p[1]), it;
      if (t === 0) it = { lines: ['The bakery baked <b>' + a + '</b> rolls.', 'Then it baked <b>' + b + '</b> more.', 'How many rolls in all?'], op: '+', n: p[0] + p[1],
        whyOp: 'Two batches go together: add.', why: 'Both batches together: ' + a + ' + ' + b + ' = <b>' + F(p[0] + p[1]) + '</b>.' };
      else if (t === 1) it = { lines: ['The bakery had <b>' + a + '</b> rugelach.', 'It sold <b>' + b + '</b> of them.', 'How many are left?'], op: '-', n: p[0] - p[1],
        whyOp: 'The sold ones are gone: take them away.', why: 'Take away the sold ones: ' + a + ' − ' + b + ' = <b>' + F(p[0] - p[1]) + '</b>.' };
      else if (t === 2) it = { lines: ['The bakery needs <b>' + a + '</b> rolls for a simcha.', 'It has <b>' + b + '</b> so far.', 'How many more does it need?'], op: '-', n: p[0] - p[1],
        whyOp: 'It has some of what it needs. Take away what it has.', why: 'Needs ' + a + ', has ' + b + ': ' + a + ' − ' + b + ' = <b>' + F(p[0] - p[1]) + '</b> more.' };
      else it = { lines: ['The bakery sold <b>' + b + '</b> challos.', 'It had <b>' + a + '</b> left.', 'How many did it have at first?'], op: '+', n: p[0] + p[1],
        whyOp: 'The sold ones and the ones left make what it had: add.', why: 'Sold and left together: ' + b + ' + ' + a + ' = <b>' + F(p[0] + p[1]) + '</b>.' };
      it.kind = 'story'; it.a = t === 3 ? b : a; it.b = t === 3 ? a : b; it.short = it.lines[0].replace(/<\/?b>/g, '') + ' ' + it.lines[1].replace(/<\/?b>/g, ''); return it; }
  };
  var LEVELS = [
    { name: 'Level 1: add in columns', n: 2, gen: function (k) { return [function () { return I.add(); }, function () { return I.add(); }, I.est, function () { return I.add(); }][k](); } },
    { name: 'Level 2: subtract in columns', n: 2, gen: function (k) { return [function () { return I.sub(); }, function () { return I.sub(); }, I.back, function () { return I.sub(); }][k](); } },
    { name: 'Level 3: add or subtract?', n: 2, gen: function (k) { return [I.story, function () { return I.sub(); }, I.story, function () { return I.add(); }][k](); } }
  ];
  var checkSet = function () { return [I.add(), I.sub(), I.est(), I.add(), I.sub(), I.story()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Friday in the bakery', run: function (sc) {
    PV.show(sc, STAGE.say('Friday in the <em>bakery</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>1,248 challos.</p><p>2,375 rolls.</p><p>How many in all?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Friday in the bakery', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'First, about how many?', show: big('1,248 + 2,375'), opts: ['About 2,600', 'About 3,600', 'About 36,000'], right: 1, n: 'about 3,600',
      why: '1,248 is about 1,200. 2,375 is about 2,400. About <b>3,600</b>.', pay: 'A good guess first!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 82, say: 'Warm-up! What is 47 + 35?', show: big('47 + 35'), why: '7 + 5 = 12: trade 10 ones for a ten. 4 + 3 + 1 = 8 tens: <b>82</b>.', pay: '82!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'chart', n: 3060, places: 4, say: 'Warm-up! Write the number.', show: '<div class="order" style="font-size:24px">three thousand sixty</div>', why: '3 thousands, 0 hundreds, 6 tens, 0 ones: <b>3,060</b>.', pay: '3,060!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  var stack = function (a, b, op, c, ans) { var cell = function (x, st) { return '<span class="cc" style="' + (st || '') + '">' + x + '</span>'; }, A = String(a).padStart(4, ' '), B = String(b).padStart(4, ' '), C = (c || '    ').padStart(4, ' '), N = String(ans).padStart(4, ' '), h = '<div class="colwrap"><div class="colgrid" style="--L:5">';
    h += cell('') + C.split('').map(function (x) { return cell(x.trim(), 'font-size:26px;color:#d0533c;height:34px'); }).join('');
    h += cell('') + A.split('').map(function (x) { return cell(x.trim()); }).join('');
    h += cell(op, 'color:#7a5a2e') + B.split('').map(function (x) { return cell(x.trim()); }).join('');
    h += cell('', 'border-top:4px solid #3a2400;border-radius:0') + N.split('').map(function (x) { return cell(x.trim(), 'border-top:4px solid #3a2400;border-radius:0;color:#2e7a3c'); }).join('');
    return h + '</div></div>'; };
  /* TEACH (1b, review l23g3-s1-fresh3): Watch me plays the way on the picture (PV.playDemo), then Together right after */
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: add in columns', run: function (sc) {
    PV.playDemo(sc, 'Add <em>1,248 + 2,375</em>.', I.add([1248, 2375]), [
      { line: 'Ones: 8 + 5 = 13. Write 3, carry 1.', sel: ['[data-k="1"]', '[data-k="3"]', '[data-k="ck"]'] },
      { line: 'Tens: 1 + 4 + 7 = 12. Write 2, carry 1.', sel: ['[data-k="1"]', '[data-k="2"]', '[data-k="ck"]'] },
      { line: 'Hundreds: 1 + 2 + 3 = 6.', sel: ['[data-k="6"]', '[data-k="ck"]'] },
      { line: 'Thousands: 1 + 2 = 3. <b>3,623</b>.', sel: ['[data-k="3"]'], mark: '[data-k="ck"]', wait: 1800 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Ones first. 7 + 5 = 12: type 12.', false]; var it = I.add([2467, 1385]); it.pay = '3,852!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: take away in columns', run: function (sc) {
    PV.playDemo(sc, 'Take away <em>4,352 − 1,738</em>.', I.sub([4352, 1738]), [
      { line: 'Ones: 2 is less than 8. I trade a ten.', sel: '[data-ctr="1"]' },
      { line: '12 − 8 = 4.', sel: ['[data-k="4"]', '[data-k="ck"]'] },
      { line: 'Tens: 4 − 3 = 1.', sel: ['[data-k="1"]', '[data-k="ck"]'] },
      { line: 'Hundreds: 3 is less than 7. I trade a thousand.', sel: '[data-ctr="1"]' },
      { line: '13 − 7 = 6.', sel: ['[data-k="6"]', '[data-k="ck"]'] },
      { line: 'Thousands: 3 − 1 = 2. <b>2,614</b>.', sel: ['[data-k="2"]'], mark: '[data-k="ck"]', wait: 1800 }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Can you take 8 from 3?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 503 − 268? Who\'s right?', show: big('503 − 268'),
      opts: [{ name: 'Dovid', say: '365. I took the small digit from the big one.', pic: PIC.dovid }, { name: 'Chaim', say: '235. I traded when the top was smaller.', pic: PIC.chaim }, { name: 'Eli', say: '245. I traded, but kept the 0.', pic: PIC.eli }], right: 1,
      why: 'The top digit always goes first. 3 is less than 8, so trade: <b>235</b>. Eli forgot the 0 becomes 9.', pay: 'Chaim traded!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Top smaller? Tap Trade first.', true]; var it = I.sub([6421, 2753]); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: check by adding back', run: function (sc) {
    PV.playDemo(sc, 'Check <em>4,352 − 1,738 = 2,614</em>. Add back.', I.add([2614, 1738]), [
      { line: 'The answer + the number taken away.' },
      { line: 'Ones: 4 + 8 = 12.', sel: ['[data-k="1"]', '[data-k="2"]', '[data-k="ck"]'] },
      { line: 'Tens: 1 + 1 + 3 = 5.', sel: ['[data-k="5"]', '[data-k="ck"]'] },
      { line: 'Hundreds: 6 + 7 = 13.', sel: ['[data-k="1"]', '[data-k="3"]', '[data-k="ck"]'] },
      { line: 'Thousands: 1 + 2 + 1 = 4. <b>4,352</b>: the top number. It was right.', sel: ['[data-k="4"]'], mark: '[data-k="ck"]', wait: 1800 }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add the answer to the number taken away.', true]; PV.ask(sc, I.back(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('Column by column, <em>from the ones</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div>' + STAGE.finish(stars) + '</div></div>' +
      (PV.log.product.length ? '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your order board</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' : '') +   /* no big moment in the lean lesson: no empty report (review 4) */
      '');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ lean: true, look: { why: 'Adding and taking away to 10,000 in columns: numbers this big cannot be shown as rolls he counts, so the Friday order slip on the bakery wall is the task and the column he writes, carrying and trading, is the act; the discs model for these numbers was taught in pv10k.' }, game: { game: 'yard', skill: 'MATH.OPS.L04.14' }, shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, grows: { drawn: true },   /* every first-try right answer puts a fresh roll on the wall shelf (drawn below) */
      draw: function (grew) { var k = Math.min(16, STAGE.state ? STAGE.state().filled : 0), h = '';
        for (var i = 0; i < k; i++) { var row = Math.floor(i / 8), x = 57.5 + (i % 8) * 1.8 + row * .9, y = 20 - row * 2.8;
          h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="left:' + x + '%;top:' + y + '%;width:1.7%;height:2.8%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 40% 35%,#f6d08b,#c07a2a);border:1px solid #7a4a12"></span>'; }
        return h; } }, photos: [['/pics/bakery-bread-shelves.webp', 'Bakery shelves full of fresh loaves'], ['/pics/core-c45-p-bakery.webp', 'Friday morning in a kosher bakery']], id: 'g3-col3', skill: 'I can add and subtract big numbers in columns.', builds: 'Adding and taking away to 1,000, and numbers to 10,000', grower: { label: 'Trays baked', slots: 40 }, screens: S }); });
})();
