/* v2/app/g3-math/mul3.js: Grade 3 Math, multiply 2- and 3-digit numbers by 1 digit (MATH.OPS.L04.15; Harcourt Grade 3 order, sources/math-workbooks.md).
   I can multiply a big number by one digit in columns, carrying. Builds on g3-math times5 (times tens) and times4 (every fact to 10 x 10).
   RULES 18 (traditional math, 2026-12-17): the standard column method; the split picture is shown once (teach 1) as the reason, never checked.
   Story: stocking chumashim in the shul library. Scene (S1, seat L23-G3 2026-12-22): the order card he multiplies lies on the library carpet; new chumashim stack beside it. Kind `mcol` (pv.js): from the ones, he writes each column's total, carrying.
   Big moment: five library orders. Template: docs/v2-g2-math/LESSON-TEMPLATE.md; shared pieces: ../g4-math/g4.js. */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/core-math-ops0401-today.webp', alt: 'Two boys point at chumashim standing in neat rows on a long bookshelf', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var two = function () { return R(1, 9) * 10 + R(1, 9); }, three = function () { return R(1, 4) * 100 + R(0, 9) * 10 + R(1, 9); };
  /* the why of a column multiplication: each column from the ones, what is written and carried */
  var cwhy = function (a, b) { var d = String(a).split('').map(Number), c = 0, out = []; for (var k = d.length - 1; k >= 0; k--) { var t = d[k] * b + c;
      out.push(d[k] + ' × ' + b + (c ? ' + ' + c : '') + ' = ' + t + (k ? (t >= 10 ? ': write ' + t % 10 + ', carry ' + Math.floor(t / 10) + '.' : ': write ' + t + '.') : '.')); c = Math.floor(t / 10); }
    return out.join(' ') + ' <b>' + F(a * b) + '</b>.'; };
  /* the order card on the library floor in the scene: the order he multiplies (S1, L23-G3 2026-12-22) */
  var slip = function (a, b) { return '<div class="pv-rboard" style="left:50%;bottom:3%;width:20%;min-height:0;padding:3px 8px;align-items:flex-end;white-space:nowrap;font:900 clamp(11px,1.6vw,21px)/1.12 system-ui,sans-serif;color:#3a2400;transform:rotate(2deg)">' +
    '<span style="align-self:center;font-size:.62em;color:#7a5a2a">New chumashim</span><span>' + F(a) + '</span><span style="border-bottom:3px solid #3a2400;padding-left:.4em">× ' + b + '</span><span style="color:#e0452b">?</span></div>'; };
  var I = {
    col: function (a, b) { a = a || two(); b = b || R(3, 9); return { kind: 'mcol', sceneHtml: slip(a, b), a: a, b: b, n: a * b, say: 'Multiply in columns. Start at the ones.', short: a + ' × ' + b, why: cwhy(a, b) }; },
    col3: function () { return I.col(three(), R(2, 6)); },
    /* both columns carry: ones and tens times b are both 10 or more */
    colC: function () { for (;;) { var a = R(1, 3) * 100 + R(3, 9) * 10 + R(3, 9), b = R(4, 9); if ((a % 10) * b >= 10 && Math.floor(a / 10) % 10 * b + Math.floor((a % 10) * b / 10) >= 10) return I.col(a, b); } },
    part: function () { var b = R(2, 9), t = R(2, 9) * PV.pick([10, 100]); return { kind: 'pad', n: b * t, say: 'What is ' + b + ' × ' + t + '?', show: B(b + ' × ' + t + ' = <span style="color:#e0452b">?</span>'), short: b + ' × ' + t,
      why: b + ' × ' + t / (t >= 100 ? 100 : 10) + ' = ' + b * t / (t >= 100 ? 100 : 10) + ', so ' + b + ' × ' + t + ' = <b>' + F(b * t) + '</b>.' }; },
    /* write and carry: one column's product */
    carry: function () { for (;;) { var x = R(3, 9), y = R(3, 9), t = x * y; if (t < 10 || t % 10 === Math.floor(t / 10)) continue;
      var right = 'Write ' + t % 10 + ', carry ' + Math.floor(t / 10);
      return G4.shuf({ kind: 'pick', say: 'The ones: ' + x + ' × ' + y + ' = ' + t + '. Now what?', show: B(x + ' × ' + y + ' = ' + t), opts: [right, 'Write ' + Math.floor(t / 10) + ', carry ' + t % 10, 'Write ' + t + ', carry 0'], right: 0, n: right, short: 'carry ' + t,
        why: 'Write the ones digit, ' + t % 10 + '. Carry the ' + Math.floor(t / 10) + ' tens to the next column. <b>' + right + '</b>.' }); } }
  };
  var LEVELS = [
    { name: 'Level 1: two-digit numbers', n: 4, gen: function (k) { return [function () { return I.col(); }, I.carry, function () { return I.col(); }, I.part][k](); } },
    { name: 'Level 2: three-digit numbers', n: 4, gen: function (k) { return [I.col3, I.carry, I.col3, function () { return I.col(); }][k](); } },
    { name: 'Level 3: carry twice', n: 4, gen: function (k) { return [I.colC, I.col3, I.carry, I.colC][k](); } }
  ];
  var checkSet = function () { return [I.col(), I.carry(), I.col3(), I.part(), I.colC(), I.col3()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The shul library', run: function (sc) {
    PV.show(sc, STAGE.say('New chumashim for the <em>shul library</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>4 shelves.</p><p>23 chumashim on each shelf.</p><p>How many chumashim?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The shul library', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'About how many chumashim?', show: B('4 × 23'), opts: ['About 8', 'About 80', 'About 800'], right: 1, n: 'about 80',
      why: '23 is about 20. 4 × 20 = <b>80</b>. So about 80.', pay: 'About 80!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 240, say: 'Warm-up! What is 6 × 40?', show: B('6 × 40 = <span style="color:#e0452b">?</span>'), why: '6 × 4 = 24. 24 tens = <b>240</b>.', pay: '240!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 56, say: 'Warm-up! What is 7 × 8?', show: B('7 × 8 = <span style="color:#e0452b">?</span>'), why: '7 × 8 = <b>56</b>.', pay: '56!' }, 'learn', PV.go);
  } });
  var model = function (b, parts, prods) { return '<div class="areaw"><div class="arow"><span class="aside">' + b + '</span>' + parts.map(function (x, k) { return '<div class="abox" style="flex:' + (parts.length - k + 1) + '"><small>' + x + '</small><b>' + prods[k] + '</b></div>'; }).join('') + '</div></div>'; };
  /* the column layout for a teach step: carry digits (red, over their column), a, × b, the answer so far */
  var colv = function (a, b, cr, ans) { var L = function (txt, cls, sg, st) { return '<div class="mrow ' + (cls || '') + '"' + (st ? ' style="' + st + '"' : '') + '><span class="ms">' + (sg || '') + '</span><span class="mn">' + txt + '</span></div>'; };
    return '<div style="text-align:center"><div class="mul2t">' + L(cr || '\u2007', '', '', 'color:#e0452b;min-height:30px;font-size:26px') + L(String(a)) + L(String(b), 'mb', '×') + L(ans || '\u2007', 'mt') + '</div></div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: why it works', run: function (sc) {
    G4.worked(sc, 'Why it works: 23 is <em>20 and 3</em>.', model(4, [20, 3], [80, 12]),
      ['23 is 20 and 3.', '4 × 20 = 80.', '4 × 3 = 12.', '80 + 12 = 92. Columns do this fast.'], '4 × 23 = 92.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: in columns', run: function (sc) {
    G4.worked(sc, 'Multiply in <em>columns</em>. Start at the ones.', [colv(23, 4), colv(23, 4, '1\u2007', '2'), colv(23, 4, '1\u2007', '92')],
      ['Write 23. Write 4 under the ones.', '3 × 4 = 12. Write 2. Carry the 1.', '2 × 4 = 8. Add the carried 1: 9.'], '4 × 23 = 92.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: three digits', run: function (sc) {
    G4.worked(sc, 'Three digits: the <em>same steps</em>.', [colv(214, 3), colv(214, 3, '\u20071\u2007', '2'), colv(214, 3, '\u20071\u2007', '42'), colv(214, 3, '\u20071\u2007', '642')],
      ['214 × 3. Start at the ones.', '4 × 3 = 12. Write 2. Carry 1.', '1 × 3 = 3. Add the 1: 4.', '2 × 3 = 6. 642. Close to 600: it makes sense.'], '3 × 214 = 642.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['4 × 6 = 24. Write 4, carry 2.', false]; var it = I.col(34, 6); it.pay = '204!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Did he add the carried 2?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 24 × 5? Who\'s right?', show: colv(24, 5),
      opts: [{ name: 'Dovid', say: '4 × 5 = 20. 2 × 5 = 10. So 1,020.', pic: PIC.dovid }, { name: 'Eli', say: 'Write 0, carry 2. 2 × 5 = 10. So 100.', pic: PIC.eli }, { name: 'Chaim', say: 'Write 0, carry 2. 10 + 2 = 12. So 120.', pic: PIC.chaim }], right: 2,
      why: '4 × 5 = 20: write 0, carry 2. 2 × 5 = 10, plus 2 = 12. <b>120</b>. Dovid wrote 20 in one column. Eli forgot the carried 2.', pay: 'Chaim carried the 2!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Only one digit fits in a column.', true]; PV.ask(sc, I.carry(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Ones, then tens, then hundreds.', true]; PV.ask(sc, I.col(117, 4), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var ORD = [[34, 7, 'Chumashim'], [126, 4, 'Siddurim'], [45, 8, 'Tehillim'], [208, 3, 'Haggados'], [67, 9, 'Machzorim']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Library orders', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.col(o[0], o[1]); it.say = o[2] + ': ' + o[1] + ' shelves of ' + o[0] + '.'; it.pay = F(o[0] * o[1]) + ' ' + o[2].toLowerCase() + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[2], slip: o[1] + ' × ' + o[0] + ' = ' + F(o[0] * o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five orders for the library shelves.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote 47 × 6 = 242.', show: G4.oopsShow(PIC.dovid, 'Dovid', '47 × 6 = 242 ?') + colv(47, 6, '4\u2007', '242'),
      opts: ['He forgot to add the carried 4.', 'He should add 47 + 6.', 'Nothing. It is right.'], right: 0, n: 'forgot the carry',
      why: '7 × 6 = 42: write 2, carry 4. 4 × 6 = 24, plus 4 = 28. 47 × 6 = 282.', pay: 'Add what you carry!' }, 'learn', function () {
      var it = I.col(47, 6); it.say = 'Fix it. Multiply in columns.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'col', op: '+', a: 2476, b: 3658, n: 6134, say: 'Add in columns.', why: '2,476 + 3,658 = <b>6,134</b>.' },
      { kind: 'chart', n: 6040, places: 4, say: 'Write the number.', show: '<div class="order" style="font-size:24px">six thousand forty</div>', why: '6 thousands, 0 hundreds, 4 tens, 0 ones: <b>6,040</b>.' },
      I.col(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 7, say: 'What is 63 ÷ 9?', show: B('63 ÷ 9 = <span style="color:#e0452b">?</span>'), why: '9 × 7 = 63: <b>7</b>.' },
      { kind: 'pad', n: 700, say: 'Round 652 to the nearest hundred.', show: B('652'), why: '652 is past 650, halfway: <b>700</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Ones first. Write, <em>carry</em>, go on!', pic: PIC.scene, alt: PIC.alt, title: 'Your library orders', home: 'A pack has 24 pencils. How many in 3 packs? Use columns.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, grows: { drawn: true },   /* every first-try right answer stacks a new chumash on the carpet, waiting for its shelf (drawn below) */
      draw: function (grew) { var k = Math.min(18, STAGE.state ? STAGE.state().filled : 0), h = '', C = ['#8e2f2f', '#2f4f8e', '#2f6b45'];
        for (var i = 0; i < k; i++) { var col = Math.floor(i / 9), x = 84 + col * 8, y = 95 - (i % 9) * 2.6;
          h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="left:' + x + '%;top:' + y + '%;width:6.4%;height:2.4%;transform:translate(-50%,-50%);border-radius:2px;background:' + C[i % 3] + ';border:1px solid #2a1a0a;box-shadow:inset 0 -2px 0 #e6c56a"></span>'; }
        return h; } }, photos: [[PIC.scene, PIC.alt]], id: 'g3-mul3', skill: 'I can multiply a big number by one digit in columns, carrying.', builds: 'Times tens, and every fact to 10 × 10', grower: { label: 'Chumashim shelved', slots: 40 }, screens: S }); });
})();
