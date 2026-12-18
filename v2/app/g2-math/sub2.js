/* v2/app/g2-math/sub2.js: Grade 2 Math, Unit 3 (add and subtract within 1,000), Lesson 2, from 1.0 MATH.OPS (Grade 2 subtract within 1,000).
   I can take away 3-digit numbers, breaking a box or a tray. Builds on Unit 2 Lesson 2 (take away with a break) and Unit 3 Lesson 1 (add with trades).
   Story: the bakery's big store of rugelach; orders go out and Zeidy counts what is left. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd, H = PV.hto;
  var PIC = { scene: '/pics/core-math-ops0502-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  /* kind 0: no break, 1: break a tray only, 2: break a box only, 3: across a zero (a has 0 tens, ones too few) */
  var pair = function (kind) { for (;;) {
    var a = kind === 3 ? R(2, 9) * 100 + R(1, 8) : R(312, 989), b = R(111, a - 100); if (b < 111 || b % 10 === 0) continue;
    var A = H(a), B = H(b), bo = A[2] < B[2], bt = A[1] - (bo ? 1 : 0) < B[1];
    if (kind === 3) { if (A[1] === 0 && bo && a - b >= 100) return [a, b]; continue; }
    if (A[1] === 0 || a - b < 100) continue;
    if ((kind === 0 && !bo && !bt) || (kind === 1 && bo && !bt) || (kind === 2 && !bo && bt)) return [a, b]; } };
  var why = function (a, b) { var A = H(a), B = H(b), d = a - b, s = '';
    if (A[1] === 0 && A[2] < B[2]) return A[2] + ' take ' + B[2] + '? No trays to break! Break a box: 10 trays. Break a tray: ' + (A[2] + 10) + ' ones. ' + (A[2] + 10) + ' − ' + B[2] + ' = ' + (A[2] + 10 - B[2]) + '. Tens: 9 − ' + B[1] + ' = ' + (9 - B[1]) + '. Hundreds: ' + (A[0] - 1) + ' − ' + B[0] + ' = ' + (A[0] - 1 - B[0]) + '. <b>' + d + '</b>.';
    var o = A[2], t = A[1], h = A[0];
    if (o < B[2]) { s += o + ' take ' + B[2] + '? Break a tray: ' + (o + 10) + ' − ' + B[2] + ' = ' + (o + 10 - B[2]) + '. '; o += 10; t--; } else s += 'Ones: ' + o + ' − ' + B[2] + ' = ' + (o - B[2]) + '. ';
    if (t < B[1]) { s += t + ' trays take ' + B[1] + '? Break a box: ' + (t + 10) + ' − ' + B[1] + ' = ' + (t + 10 - B[1]) + '. '; t += 10; h--; } else s += 'Tens: ' + t + ' − ' + B[1] + ' = ' + (t - B[1]) + '. ';
    return s + 'Hundreds: ' + h + ' − ' + B[0] + ' = ' + (h - B[0]) + '. <b>' + d + '</b>.'; };
  var expr = function (a, b) { return '<div class="num" style="text-align:center">' + a + ' − ' + b + '</div>'; };
  var I = {
    chart: function (p) { return { kind: 'diff', n: p[0] - p[1], places: 3, say: 'Take away. Write what is left.', short: p[0] + ' − ' + p[1], why: why(p[0], p[1]), show: expr(p[0], p[1]) }; },
    mat: function (p) { return { kind: 'build', n: p[0] - p[1], start: H(p[0]), bins: [0, 0, 0], brk: true, say: 'This is ' + p[0] + '. Take away <em>' + p[1] + '</em>.', short: p[0] + ' − ' + p[1], why: why(p[0], p[1]) }; },
    check: function (p) { var d = p[0] - p[1]; return { kind: 'pad', n: p[0], say: 'What did we start with? Add back.', show: '<div class="num" style="text-align:center"><span style="color:#e0452b">?</span> − ' + p[1] + ' = ' + d + '</div>',
      short: '? − ' + p[1] + ' = ' + d, why: 'Add back: ' + d + ' + ' + p[1] + ' = <b>' + p[0] + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: break a tray', n: 4, gen: function (k) { var p = pair(k === 0 ? 0 : 1); return [I.mat, I.mat, I.chart, I.chart][k](p); } },
    { name: 'Level 2: break a box', n: 4, gen: function (k) { var p = pair(k < 2 ? 2 : 3); return [I.mat, I.chart, I.mat, I.chart][k](p); } },
    { name: 'Level 3: on paper', n: 4, gen: function (k) { var p = pair([1, 2, 3, 3][k]); return k === 1 ? I.check(p) : I.chart(p); } }
  ];
  var checkSet = function () { return [I.chart(pair(1)), I.chart(pair(2)), I.chart(pair(3)), I.mat(pair(1)), I.check(pair(2)), I.chart(pair(3))]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The big store', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy has a <em>big</em> store!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Zeidy packs rugelach into boxes while the boys watch"><div class="side">' +
      '<p>He has <b>427</b> left from Shabbos.</p><p>The yeshiva takes <b>75</b>.</p><p>How many are left?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The big store', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'How many trays are in 427?', show: '<div class="num" style="text-align:center">427 − 75</div>', opts: ['2 trays', '4 trays', '7 trays'], right: 0, n: '2 trays', why: '427 is 4 boxes, 2 trays, 7 ones. Only <b>2</b> trays, but he needs 7. Let\'s learn what to do!', pay: 'Only 2 trays. Let\'s learn!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'diff', n: 25, places: 2, say: 'Warm-up! Take away.', show: expr(52, 27), why: '2 take 7? Break a tray: 12 − 7 = 5. 4 − 2 = 2 tens. <b>25</b>.', pay: 'You broke a tray: 25.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'sum', n: 623, places: 3, say: 'Warm-up! Add them.', show: '<div class="num" style="text-align:center">365 + 258</div>', why: '5 + 8 = 13: trade. 1 + 6 + 5 = 12: trade. 1 + 3 + 2 = 6. <b>623</b>.', pay: 'Two trades: 623.' }, 'learn', PV.go);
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
  var grid = function (rows) { return '<div class="addgrid g4">' + rows.map(function (r) { return r.map(function (c) { return '<span>' + c + '</span>'; }).join(''); }).join('') + '</div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: break a box', run: function (sc) {
    worked(sc, 'Watch me take away <em>427 − 75</em>.', [[pc(4, 2, 7), '427 − 75'], [pc(4, 2, 2), '7 − 5 = 2'], [pc(3, 12, 2), 'break a box'], [pc(3, 5, 2), '12 − 7 = 5'], [pc(3, 5, 2), '352']],
      ['Ones: 7 − 5 = 2.', 'Trays: 2 take 7? Not enough! Break a box: 12 trays.', '12 − 7 = 5 trays.', '3 boxes, 5 trays, 2 ones: <b>352</b>.'], '427 − 75 = 352');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: across a zero', run: function (sc) {
    worked(sc, 'A hard one: <em>403 − 158</em>.', [[pc(4, 0, 3), '403 − 158'], [pc(3, 10, 3), 'break a box'], [pc(3, 9, 13), 'break a tray'], [pc(2, 4, 5), '245'], [pc(2, 4, 5), '245']],
      ['3 take 8? No trays to break! Break a box: 10 trays.', 'Now break a tray: 9 trays, 13 ones.', '13 − 8 = 5. 9 − 5 = 4. 3 − 1 = 2.', 'What is left: <b>245</b>.'], '403 − 158 = 245');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: on paper', run: function (sc) {
    worked(sc, 'On paper, then <em>check</em>: 403 − 158.', [[grid([['', '4', '0', '3'], ['−', '1', '5', '8'], ['', '', '', '']]), '403 − 158'], [grid([['', '³4̶', '⁹0̶', '¹3'], ['−', '1', '5', '8'], ['', '', '', '']]), 'break'],
      [grid([['', '³4̶', '⁹0̶', '¹3'], ['−', '1', '5', '8'], ['', '2', '4', '5']]), '245'], [grid([['', '', '2', '4', '5'].slice(1), ['+', '1', '5', '8'], ['', '4', '0', '3']]), '245 + 158 = 403']],
      ['4 hundreds become 3. 0 tens become 9. 3 becomes 13.', '13 − 8 = 5. 9 − 5 = 4. 3 − 1 = 2: <b>245</b>.', 'Check: add back. 245 + 158 = 403. Yes!'], 'Add back to check.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'build', n: 381, start: [5, 3, 6], bins: [0, 0, 0], brk: true, counts: true, hint: true, say: 'This is 536. Take away <em>155</em>. The glow helps.', why: why(536, 155), pay: 'You broke a box: 381 left.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['0 tens? Break a box first.', true];
    PV.ask(sc, { kind: 'who', say: '<em>302 − 127</em>. Who\'s right?', show: expr(302, 127),
      opts: [{ name: 'Avi', say: '175', pic: PIC.avi }, { name: 'Chaim', say: '225', pic: PIC.chaim }, { name: 'Eli', say: '185', pic: PIC.eli }], right: 0,
      why: 'Chaim flipped: 7 − 2 and 2 − 0. Break a box, then a tray: 12 − 7 = 5, 9 − 2 = 7, 2 − 1 = 1. <b>175</b>. Eli broke a box, but kept 10 tens, not 9.', pay: 'Avi broke across the zero: 175.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Not enough trays? Break a box.', true]; var it = I.chart([645, 281]); it.say = 'Look at the trays. Enough?'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = I.check([645, 281]); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five orders that chain (each starts with what the last one left) and differ: no break, break a tray, across a zero, break a tray, break a box */
  var OUT = [[965, 342, 'The cheder'], [623, 118, 'The yeshiva'], [505, 237, 'Bikur cholim'], [268, 129, 'The shul Kiddush'], [139, 64, 'The Shabbos guests']], gi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The big store', run: function bigRun(sc) {
    var o = OUT[gi], n = o[0] - o[1]; window.__big = { n: n, start: H(o[0]) }; STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.zaidy + '" alt="Zeidy">' + STAGE.say('Order ' + (gi + 1) + ' of ' + OUT.length + '. Take it out.') + '</div>' +
      '<p><span class="slip">' + o[2] + ' takes <b>' + o[1] + '</b> from ' + o[0] + '</span></p><div id="w"></div>');
    PV.mat(PV.$('#w'), { bins: [0, 0, 0], brk: true, trade: true, start: H(o[0]), counts: false, check: 'What is left' }, function (v, el) {
      var val = v[0] * 100 + v[1] * 10 + v[2];
      if (val !== n) { STAGE.wrong(el); PV.fb('no', '<span style="display:inline-block;vertical-align:middle">' + PV.pieces(v[0], v[1], v[2], 3) + '</span> ' + val + ' left? That is ' + (val < n ? (n - val) + ' too few' : (val - n) + ' too many') + '. ' + why(o[0], o[1])); return; }
      if (v[0] > 9 || v[1] > 9 || v[2] > 9) { PV.info('Right amount! Now trade 10 for 1.'); return; }
      STAGE.right(el); PV.log.product.push({ who: o[2], slip: o[0] + ' − ' + o[1] + ' = ' + n }); PV.fb('ok', 'Packed for ' + o[2] + '. <b>' + n + '</b> left.'); PV.lock();
      PV.next(gi < OUT.length - 1 ? 'Next order' : 'Next', function () { gi++; if (gi < OUT.length) bigRun(sc); else PV.go(); });
    });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'The big store', run: function (sc) {
    PV.ask(sc, { kind: 'diff', n: 890, places: 3, say: 'He had 965. Now 75 are left. How many went out?', show: '<div class="num" style="text-align:center;font-size:44px">965 − 75</div>', why: '5 − 5 = 0. 6 take 7? Break a box: 16 − 7 = 9. 9 − 1 = 8. <b>890</b>. Check: 342 + 118 + 237 + 129 + 64 = 890.', pay: '890 rugelach went out!' }, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali got 441. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali"><b class="num">604 − 245 = 441</b></div>',
      opts: ['He flipped: 5 − 4, not 4 − 5.', 'He broke too many boxes.', 'He took away the hundreds wrong.'], right: 0, n: 'flipped',
      why: '4 take 5? No trays! Break a box, then a tray: 14 − 5 = 9, 9 − 4 = 5, 5 − 2 = 3.', pay: 'Never flip! Break across the zeros.' }, 'learn', function () {
      PV.ask(sc, { kind: 'diff', n: 359, places: 3, say: 'Fix it. What is 604 − 245?', show: expr(604, 245), why: '14 − 5 = 9. 9 − 4 = 5. 5 − 2 = 3. <b>359</b>. Check: 359 + 245 = 604.', pay: '359! Add back: 604.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(31, 89), b = R(11, a - 10); while (a % 10 >= b % 10) { a = R(31, 89); b = R(11, a - 10); }
    var c = R(2, 6) * 100 + R(1, 8) * 10 + R(1, 9), e = R(1, 2) * 100 + R(1, 9) * 10 + R(1, 9);
    var items = [
      { kind: 'sum', n: c + e, places: 3, say: 'Add them.', show: '<div class="num" style="text-align:center">' + c + ' + ' + e + '</div>' },
      { kind: 'story', lines: ['Moshe has ' + a + ' plates.', 'Dovid has ' + b + '.', 'How many <b>more</b> does Moshe have?'], op: '-', a: a, b: b, n: a - b, whyOp: '"How many more" compares: <b>take away</b>.', why: a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' },
      { kind: 'jump', n: c - 100, say: 'What is <em>100 less</em> than ' + c + '?', show: '<div class="num" style="text-align:center">' + c + ' − 100</div>', why: 'One box less: only the hundreds change. <b>' + (c - 100) + '</b>.' },
      I.chart(pair(2))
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
    PV.show(sc, STAGE.say('I can take away big numbers!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Zeidy and the boys with the packed orders"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your orders</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> a book has 300 pages. You read 125. How many are left?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-rugelach-plate.webp','A plate piled with rugelach'],['/pics/g2m-pinwheel-pastries-tray.webp','Rolled pastries on a baking tray'],['/pics/g2m-croissants-baking-tray.webp','Rows of croissants on a baking tray'],['/pics/g2m-cookies-cooling-rack.webp','Cookies cooling on a wire rack']], id: 'g2-sub2', skill: 'I can take away 3-digit numbers with breaks.', builds: 'Taking away with a break, and adding 3-digit numbers', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
