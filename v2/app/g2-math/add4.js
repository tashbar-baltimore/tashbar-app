/* v2/app/g2-math/add4.js: Grade 2 Math, Unit 3 (add and subtract within 1,000), Lesson 1, from 1.0 MATH.OPS (Grade 2 add within 1,000).
   I can add 3-digit numbers, trading ones and trays. Builds on Unit 2 Lesson 1 (add with a trade) and PV Lesson 1 (trade 10 trays for a box).
   Story: the big Chanukah orders go out in trucks. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd, H = PV.hto;
  var PIC = { scene: '/pics/core-math-ops0502-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', dovid: '/pics/core-f-cast-dovid.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  /* kind 0: no trade, 1: trade ones only, 2: trade ones and trays */
  var pair = function (kind) { for (;;) { var a = R(112, 689), b = R(111, 899 - a); if (b < 111 || a % 10 === 0 || b % 10 === 0) continue;
    var o = (a % 10) + (b % 10) >= 10, t = Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10 + (o ? 1 : 0) >= 10;
    if ((kind === 0 && !o && !t) || (kind === 1 && o && !t) || (kind === 2 && o && t)) return [a, b]; } };
  var why = function (a, b) { var A = H(a), B = H(b), o = A[2] + B[2], c1 = o >= 10 ? 1 : 0, t = A[1] + B[1] + c1, c2 = t >= 10 ? 1 : 0, h = A[0] + B[0] + c2;
    return 'Ones: ' + A[2] + ' + ' + B[2] + ' = ' + o + (c1 ? ': trade a tray' : '') + '. Tens: ' + (c1 ? '1 + ' : '') + A[1] + ' + ' + B[1] + ' = ' + t + (c2 ? ': trade a box' : '') +
      '. Hundreds: ' + (c2 ? '1 + ' : '') + A[0] + ' + ' + B[0] + ' = ' + h + '. <b>' + (a + b) + '</b>.'; };
  var expr = function (a, b) { return '<div class="num" style="text-align:center">' + a + ' + ' + b + '</div>'; };
  var I = {
    chart: function (p, pics) { var a = p[0], b = p[1], A = H(a), B = H(b); return { kind: 'sum', n: a + b, places: 3, say: 'Add them. Write the sum.', short: a + ' + ' + b, why: why(a, b),
      show: pics ? '<div class="picbox" style="min-height:0;gap:10px">' + PV.pieces(A[0], A[1], A[2], 4) + '<b style="font-size:36px">+</b>' + PV.pieces(B[0], B[1], B[2], 4) + '</div>' + expr(a, b) : expr(a, b) }; },
    mat: function (p) { var a = p[0], b = p[1]; return { kind: 'build', n: a + b, start: H(a), bins: [1, 1, 1], say: 'This is ' + a + '. Add <em>' + b + '</em>.', short: a + ' + ' + b, why: why(a, b) }; },
    hund: function () { var a = R(1, 6) * 100 + R(1, 9) * 10 + R(1, 9), k = R(2, 3) * 100; return { kind: 'jump', n: a + k, say: 'Add the hundreds in your head.', show: expr(a, k), short: a + ' + ' + k,
      why: 'Only the hundreds change: ' + Math.floor(a / 100) + ' + ' + (k / 100) + ' = ' + (Math.floor(a / 100) + k / 100) + ' boxes. <b>' + (a + k) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: add, trade ones', n: 4, gen: function (k) { var p = pair(k === 0 ? 0 : 1); return [I.mat, I.mat, function (p) { return I.chart(p, true); }, function (p) { return I.chart(p); }][k](p); } },
    { name: 'Level 2: trade twice', n: 4, gen: function (k) { var p = pair(2); return [I.mat, function (p) { return I.chart(p, true); }, I.mat, function (p) { return I.chart(p); }][k](p); } },
    { name: 'Level 3: on paper', n: 4, gen: function (k) { return k === 1 ? I.hund() : I.chart(pair(k === 3 ? 1 : 2)); } }
  ];
  var checkSet = function () { return [I.chart(pair(1)), I.chart(pair(2)), I.chart(pair(2)), I.mat(pair(1)), I.hund(), I.chart(pair(2))]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Chanukah trucks', run: function (sc) {
    PV.show(sc, STAGE.say('Chanukah orders are <em>huge</em>!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Zeidy packs rugelach into boxes while the boys watch"><div class="side">' +
      '<p>The school wants <b>245</b>.</p><p>The shul wants <b>178</b>.</p><p>One truck takes both. How many?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Chanukah trucks', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which order is bigger?', show: '<div class="order">School: 245 &nbsp; · &nbsp; Shul: 178</div>', opts: ['The school: 245', 'The shul: 178', 'They are the same'], keep: true, right: 0, n: '245', why: '2 boxes is more than 1 box. <b>245</b> is bigger.', pay: 'Now let\'s add them!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'sum', n: 82, places: 2, say: 'Warm-up! Add them.', show: expr(47, 35), why: '7 + 5 = 12: trade a tray. 1 + 4 + 3 = 8 tens. <b>82</b>.', pay: '82: you traded!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'trade', n: 520, places: 3, say: 'Trade first. Then write the number.', show: '<div class="order">4 boxes and 12 trays</div>', why: '12 trays is 1 box and 2 trays. 5 boxes, 2 trays: <b>520</b>.', pay: '12 trays = 1 box and 2 trays.' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, frames, notes, end) {
    var step = 0;
    PV.show(sc, STAGE.say(title) + '<div class="ask2"><div class="picbox" id="wp"></div><div><div class="num" id="wn" style="text-align:center;font-size:44px"></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div></div>');
    var draw = function () { var f = frames[Math.min(step, frames.length - 1)]; PV.$('#wp').innerHTML = f[0]; PV.$('#wn').innerHTML = f[1]; };
    draw();
    var more = function () { step++; draw(); var li = PV.$$('.steps li')[step - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (step < notes.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  var pc = function (h, t, o) { return PV.pieces(h, t, o, 5); };
  var two = function (a, b) { var A = H(a), B = H(b); return pc(A[0], A[1], A[2]) + '<b style="font-size:32px">+</b>' + pc(B[0], B[1], B[2]); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn', run: function (sc) {
    worked(sc, 'Watch me add <em>243 + 125</em>.', [[two(243, 125), '243 + 125'], [two(243, 125), 'ones: 3 + 5 = 8'], [pc(3, 6, 8), 'tens: 4 + 2 = 6'], [pc(3, 6, 8), 'hundreds: 2 + 1 = 3'], [pc(3, 6, 8), '368']],
      ['Ones with ones: 3 + 5 = 8.', 'Trays with trays: 4 + 2 = 6.', 'Boxes with boxes: 2 + 1 = 3.', '3 boxes, 6 trays, 8 ones: <b>368</b>.'], '243 + 125 = 368');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: trade twice', run: function (sc) {
    worked(sc, 'Watch me add <em>278 + 145</em>.', [[two(278, 145), '278 + 145'], [pc(3, 11, 13), '13 ones'], [pc(3, 12, 3), 'trade a tray'], [pc(4, 2, 3), 'trade a box'], [pc(4, 2, 3), '423']],
      ['Put them together: 13 ones. Too many!', 'Trade 10 ones for a tray: 12 trays.', '12 trays! Trade 10 trays for a box.', '4 boxes, 2 trays, 3 ones: <b>423</b>.'], '278 + 145 = 423');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: on paper', run: function (sc) {
    var grid = function (rows) { return '<div class="addgrid g4">' + rows.map(function (r) { return r.map(function (c) { return '<span>' + c + '</span>'; }).join(''); }).join('') + '</div>'; };
    worked(sc, 'Now on paper: <em>365 + 258</em>.', [[grid([['', '3', '6', '5'], ['+', '2', '5', '8'], ['', '', '', '']]), '365 + 258'], [grid([['', '3', '¹6', '5'], ['+', '2', '5', '8'], ['', '', '', '3']]), '5 + 8 = 13'],
      [grid([['', '¹3', '¹6', '5'], ['+', '2', '5', '8'], ['', '', '2', '3']]), '1 + 6 + 5 = 12'], [grid([['', '¹3', '¹6', '5'], ['+', '2', '5', '8'], ['', '6', '2', '3']]), '1 + 3 + 2 = 6'], [grid([['', '¹3', '¹6', '5'], ['+', '2', '5', '8'], ['', '6', '2', '3']]), '623']],
      ['Ones: 5 + 8 = 13 ones. Write the 3. The other 10 ones are a new ten: a little 1 over the tens.', 'Tens: 1 + 6 + 5 = 12 tens. Write the 2. The other 10 tens are a new hundred: a little 1 over the hundreds.', 'Hundreds: 1 + 3 + 2 = 6.', 'The little 1s are the trades: <b>623</b>.'], '365 + 258 = 623');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'build', n: 541, start: [3, 6, 7], bins: [1, 1, 1], counts: true, hint: true, say: 'This is 367. Add <em>174</em>. The glow helps.', why: why(367, 174), pay: 'Two trades: 541.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['14 ones make 1 ten and 4 ones.', true];
    PV.ask(sc, { kind: 'who', say: '<em>456 + 278</em>. Who\'s right?', show: expr(456, 278),
      opts: [{ name: 'Dovid', say: '61214', pic: PIC.dovid }, { name: 'Eli', say: '634', pic: PIC.eli }, { name: 'Avi', say: '734', pic: PIC.avi }], right: 2,
      why: 'Dovid wrote 6, 12, 14 side by side. Trade 14 ones, then 13 trays: <b>734</b>. Eli traded the ones, not the tens.', pay: 'Avi traded twice: 734.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add the ones first.', true]; var it = I.chart([158, 236], true); it.say = 'Ones first. Then trays. Then boxes.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.ask(sc, I.chart([489, 237]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five trucks that differ: a ones trade, two trades, a tray trade only, two trades, and a trade that runs on to 700 */
  var ORD = [[236, 148, 'Cheder Chanukah party'], [245, 178, 'School Chanukah party'], [352, 173, 'Shul kiddush'], [367, 256, 'Shul melava malka'], [189, 511, 'Purim seudah']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Chanukah trucks', run: function bigRun(sc) {
    var o = ORD[oi], n = o[0] + o[1], A = H(o[0]); window.__big = { n: n, start: A }; STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.zaidy + '" alt="Zeidy">' + STAGE.say('Truck ' + (oi + 1) + ' of ' + ORD.length + '. Add the second order.') + '</div>' +
      '<p><span class="slip">' + o[2] + ': <b>' + o[0] + ' + ' + o[1] + '</b></span></p><div id="w"></div>');
    PV.mat(PV.$('#w'), { bins: [1, 1, 1], trade: true, start: A, check: 'Send it' }, function (v, el) {
      var val = v[0] * 100 + v[1] * 10 + v[2];
      if (val !== n) { STAGE.wrong(el); PV.fb('no', '<span style="display:inline-block;vertical-align:middle">' + PV.pieces(v[0], v[1], v[2], 3) + '</span> The truck gets ' + val + ': ' + (val < n ? (n - val) + ' too few' : (val - n) + ' too many') + '! ' + why(o[0], o[1])); return; }
      if (v[0] > 9 || v[1] > 9 || v[2] > 9) { PV.info('Right amount! Now trade 10 for 1.'); return; }
      STAGE.right(el); PV.log.product.push({ who: o[2], slip: o[0] + ' + ' + o[1] + ' = ' + n }); PV.fb('ok', 'Sent! ' + o[0] + ' + ' + o[1] + ' = <b>' + n + '</b>.'); PV.lock();
      PV.next(oi < ORD.length - 1 ? 'Next truck' : 'Next', function () { oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); });
    });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Chanukah trucks', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which truck has the most?', opts: ['245 + 178', '367 + 256', '189 + 511'], right: 2, n: '189 + 511 = 700', why: '423, 623 and 700. The Purim truck has <b>700</b>.', pay: '700: the most!' }, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali got 513. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali"><b class="num">367 + 256 = 513</b></div>',
      opts: ['He forgot the traded 1s.', 'He traded too many.', 'He added the ones wrong.'], right: 0, n: 'forgot the trades',
      why: '7 + 6 = 13: one tray to trade. 1 + 6 + 5 = 12: one box to trade. He left them out.', pay: 'Never lose a trade!' }, 'learn', function () {
      PV.ask(sc, { kind: 'sum', n: 623, places: 3, say: 'Fix it. What is 367 + 256?', show: expr(367, 256), why: why(367, 256), pay: '623!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(31, 89), b = R(11, a - 10); while (a % 10 >= b % 10) { a = R(31, 89); b = R(11, a - 10); }
    var c = R(2, 8) * 100 + R(1, 8) * 10 + R(1, 9), p = pair(2);
    var items = [
      { kind: 'diff', n: a - b, places: 2, say: 'Take away.', show: '<div class="num" style="text-align:center">' + a + ' − ' + b + '</div>', why: 'Break a tray if the ones are too few. <b>' + (a - b) + '</b>.' },
      { kind: 'story', lines: ['Eli has ' + (a + 7) + ' cups.', 'He gives ' + (b - 3) + ' away.', 'How many are <b>left</b>?'], op: '-', a: a + 7, b: b - 3, n: a - b + 10, whyOp: 'Some went away: <b>take away</b>.', why: (a + 7) + ' − ' + (b - 3) + ' = <b>' + (a - b + 10) + '</b>.' },
      { kind: 'sign', a: c, b: c + 100, n: '<', say: 'Tap the right sign.' },
      I.chart(p)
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
    PV.show(sc, STAGE.say('I can add big numbers. <em>Trade twice!</em>') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Zeidy and the boys with the packed orders"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your trucks</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> add the pages of two books you own.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-rugelach-plate.webp','A plate piled with rugelach'],['/pics/g2m-pinwheel-pastries-tray.webp','Rolled pastries on a baking tray'],['/pics/g2m-croissants-baking-tray.webp','Rows of croissants on a baking tray'],['/pics/g2m-cookies-cooling-rack.webp','Cookies cooling on a wire rack']], id: 'g2-add4', skill: 'I can add 3-digit numbers with trades.', builds: 'Adding 2-digit numbers with a trade', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
