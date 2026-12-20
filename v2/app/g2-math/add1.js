/* v2/app/g2-math/add1.js: Grade 2 Math, Unit 2 (add and subtract within 100), Lesson 1, from 1.0 MATH.OPS (Grade 2 add within 100).
   I can add two 2-digit numbers, trading 10 ones for a tray. Builds on Place Value Lessons 1 and 4 (trade; 10 more).
   Story: two orders go in one van. Zeidy adds them. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd, P = PV.pick, H = PV.hto;
  var PIC = { scene: '/pics/core-math-ops0502-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', dovid: '/pics/core-f-cast-dovid.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var pair = function (trade) { for (;;) { var a = R(12, 68), b = R(11, 89 - a); if (b < 11) continue; var t = (a % 10) + (b % 10) >= 10; if (t === trade && a + b <= 99) return [a, b]; } };
  var why = function (a, b) { var o = a % 10 + b % 10, t = Math.floor(a / 10) + Math.floor(b / 10), s = a + b;
    return 'Tens: ' + Math.floor(a / 10) + ' + ' + Math.floor(b / 10) + ' = ' + t + '. Ones: ' + a % 10 + ' + ' + b % 10 + ' = ' + o + '.' + (o >= 10 ? ' Trade 10 ones for a tray.' : '') + ' <b>' + s + '</b>.'; };
  var expr = function (a, b) { return '<div class="num" style="text-align:center">' + a + ' + ' + b + '</div>'; };
  var I = {
    chart: function (p, pics) { var a = p[0], b = p[1]; return { kind: 'sum', n: a + b, places: 2, say: 'Add them. Write the sum.', short: a + ' + ' + b, why: why(a, b),
      show: pics ? '<div class="picbox" style="min-height:0;gap:12px">' + PV.pieces(0, Math.floor(a / 10), a % 10, 7) + '<b style="font-size:40px">+</b>' + PV.pieces(0, Math.floor(b / 10), b % 10, 7) + '</div>' + expr(a, b) : expr(a, b) }; },
    mat: function (p) { var a = p[0], b = p[1]; return { kind: 'build', n: a + b, start: H(a), bins: [0, 1, 1], say: 'This is ' + a + '. Add <em>' + b + '</em>.', short: a + ' + ' + b, why: why(a, b) }; },
    missing: function () { var a = R(2, 7) * 10 + R(1, 9), s = (Math.floor(a / 10) + R(1, 2)) * 10, b = s - a;
      return { kind: 'pad', n: b, say: 'What do you add to make ' + s + '?', show: '<div class="num" style="text-align:center">' + a + ' + <span style="color:#e0452b">?</span> = ' + s + '</div>', short: a + ' + ? = ' + s,
        why: a + ' needs ' + (10 - a % 10) + ' to make the next ten. Then count tens to ' + s + '. <b>' + b + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: no trade', n: 4, gen: function (k) { var p = pair(false); return [I.mat, function (p) { return I.chart(p, true); }, function (p) { return I.chart(p); }, I.mat][k](p); } },
    { name: 'Level 2: trade 10 ones', n: 4, gen: function (k) { var p = pair(true); return [I.mat, function (p) { return I.chart(p, true); }, I.mat, function (p) { return I.chart(p); }][k](p); } },
    { name: 'Level 3: in your head', n: 4, gen: function (k) { return k % 2 ? I.missing() : I.chart(pair(true)); } }
  ];
  var checkSet = function () { return [I.chart(pair(false)), I.chart(pair(true)), I.chart(pair(true)), I.mat(pair(true)), I.chart(pair(false)), I.missing()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'One van', run: function (sc) {
    PV.show(sc, STAGE.say('Two orders. <em>One</em> van.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Zeidy packs rugelach into boxes while the boys watch"><div class="side">' +
      '<p>The shul wants <b>38</b>. The school wants <b>25</b>.</p><p>Both go in one van.</p><p>How many in all?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'One van', run: function (sc) {
    PV.ask(sc, { kind: 'build', n: 63, start: [0, 3, 8], bins: [0, 1, 1], counts: true, say: 'Here is 38. Add 2 trays and 5 ones.', pay: '13 ones! Trade 10 for a tray: 63.', why: why(38, 25) }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'jump', n: 57, places: 2, say: 'Warm-up! What is <em>10 more</em> than 47?', show: '<div class="num" style="text-align:center">47 + 10</div>', why: 'One more tray: 4 tens become 5. <b>57</b>.', pay: 'One more ten: 57.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'trade', n: 52, places: 2, say: 'Trade first. Then write the number.', show: '<div class="order">4 tens and 12 ones</div>', why: '12 ones is 1 ten and 2 ones. 5 tens, 2 ones: <b>52</b>.', pay: '12 ones = 1 ten and 2 ones.' }, 'learn', PV.go);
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
  var two = function (a, b) { return PV.pieces(0, Math.floor(a / 10), a % 10, 7) + '<b style="font-size:36px">+</b>' + PV.pieces(0, Math.floor(b / 10), b % 10, 7); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn', run: function (sc) {
    worked(sc, 'Watch me add <em>24 + 13</em>.', [[two(24, 13), '24 + 13'], [two(24, 13), '24 + 13'], [two(24, 13), '3 tens'], [PV.pieces(0, 3, 7, 7), '3 tens, 7 ones'], [PV.pieces(0, 3, 7, 7), '37']],
      ['Trays with trays. Ones with ones.', 'Tens: 2 + 1 = 3 tens.', 'Ones: 4 + 3 = 7 ones.', '3 tens and 7 ones: <b>37</b>.'], '24 + 13 = 37');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: trade', run: function (sc) {
    worked(sc, 'Watch me add <em>38 + 25</em>.', [[two(38, 25), '38 + 25'], [two(38, 25), '5 tens'], [PV.pieces(0, 5, 13, 7), '50 + 13'], [PV.pieces(0, 5, 13, 7), '13 ones!'], [PV.pieces(0, 6, 3, 7), '63']],
      ['Tens: 3 + 2 = 5 tens.', 'Ones: 8 + 5 = 13 ones.', '13 ones! Too many for one place.', 'Trade 10 ones for a tray: <b>63</b>.'], '38 + 25 = 63');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: on paper', run: function (sc) {
    var grid = function (rows) { return '<div class="addgrid">' + rows.map(function (r) { return '<span>' + r[0] + '</span><span>' + r[1] + '</span><span>' + r[2] + '</span>'; }).join('') + '</div>'; };
    worked(sc, 'Now on paper: <em>47 + 35</em>.', [[grid([['', '4', '7'], ['+', '3', '5'], ['', '', '']]), '47 + 35'], [grid([['', '4', '7'], ['+', '3', '5'], ['', '', '']]), '47 + 35'], [grid([['', '¹4', '7'], ['+', '3', '5'], ['', '', '2']]), '7 + 5 = 12'], [grid([['', '¹4', '7'], ['+', '3', '5'], ['', '8', '2']]), '1 + 4 + 3 = 8'], [grid([['', '¹4', '7'], ['+', '3', '5'], ['', '8', '2']]), '82']],
      ['Line up tens over tens, ones over ones.', 'Ones first: 7 + 5 = 12 ones. That is 1 ten and 2 ones.', 'Write the 2. Write the new ten as a little 1 over the tens.', 'Tens: the little 1, plus 4, plus 3 = 8 tens. <b>82</b>.'], '47 + 35 = 82');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'build', n: 73, start: [0, 4, 6], bins: [0, 1, 1], counts: true, hint: true, say: 'This is 46. Add <em>27</em>. The glow helps.', why: why(46, 27), pay: '13 ones: 10 make a new tray, 3 stay. 7 trays, 3 ones: 73.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['12 ones make 1 ten and 2 ones.', true];
    PV.ask(sc, { kind: 'who', say: '<em>47 + 35</em>. Who\'s right?', show: expr(47, 35),
      opts: [{ name: 'Avi', say: '82', pic: PIC.avi }, { name: 'Dovid', say: '712', pic: PIC.dovid }, { name: 'Eli', say: '72', pic: PIC.eli }], right: 0,
      why: 'Dovid wrote 7 tens and 12 ones side by side. Trade 10 ones for a ten: <b>82</b>. Eli forgot the traded ten.', pay: 'Avi traded the 12 ones: 82.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add the trays. Then add the ones.', true];
    var it = I.chart([29, 14], true); it.say = 'Count the trays, then the ones.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.ask(sc, I.chart([55, 36]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five vans that differ: no trade, a trade, a trade from 17 ones, 10 ones make a tray with 0 left, a trade that brings the trays to 9 */
  var ORD = [[32, 25, 'Bar mitzvah kiddush'], [36, 47, 'Bris and Kiddush'], [58, 19, 'Two classes'], [45, 45, 'Shabbos twins'], [67, 28, 'Siyum party']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'One van', run: function bigRun(sc) {
    var o = ORD[oi], n = o[0] + o[1]; window.__big = { n: n, start: [0, Math.floor(o[0] / 10), o[0] % 10] }; STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.zaidy + '" alt="Zeidy">' + STAGE.say('Van ' + (oi + 1) + ' of ' + ORD.length + '. Add the second order.') + '</div>' +
      '<p><span class="slip">' + o[2] + ': <b>' + o[0] + ' + ' + o[1] + '</b></span></p><div id="w"></div>');
    PV.mat(PV.$('#w'), { bins: [0, 1, 1], trade: true, start: [0, Math.floor(o[0] / 10), o[0] % 10], check: 'Send it' }, function (v, el) {
      var val = v[1] * 10 + v[2];
      if (val !== n) { STAGE.wrong(el); PV.fb('no', '<span style="display:inline-block;vertical-align:middle">' + PV.pieces(0, v[1], v[2], 4) + '</span> The van gets ' + val + ': ' + (val < n ? (n - val) + ' too few' : (val - n) + ' too many') + '! ' + why(o[0], o[1])); return; }
      if (v[0] > 9 || v[1] > 9 || v[2] > 9) { PV.info('Right amount! Now trade 10 for 1.'); return; }
      STAGE.right(el); PV.log.product.push({ who: o[2], slip: o[0] + ' + ' + o[1] + ' = ' + n }); PV.fb('ok', 'Sent! ' + o[0] + ' + ' + o[1] + ' = <b>' + n + '</b>.'); PV.lock();
      PV.next(oi < ORD.length - 1 ? 'Next van' : 'Next', function () { oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); });
    });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'One van', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which van has the most?', opts: ['36 + 47', '58 + 19', '45 + 45', '67 + 28'], right: 3, n: '67 + 28 = 95', why: '83, 77, 90 and 95. The Siyum van has <b>95</b>. (The first van had 57.)', pay: '67 + 28 = 95: the most!' }, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says 48 + 36 = 714. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali"><b class="num">48 + 36 = 714</b></div>',
      opts: ['He did not trade the 14 ones.', 'He forgot to add the 4 and the 3.', 'He should have taken away instead.'], right: 0, n: 'no trade',
      why: '8 + 6 = 14 ones. 14 ones must trade: 1 ten and 4 ones.', pay: '14 ones trade for a ten and 4 ones.' }, 'learn', function () {
      PV.ask(sc, { kind: 'sum', n: 84, places: 2, say: 'Fix it. What is 48 + 36?', show: expr(48, 36), why: why(48, 36), pay: '84!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var b = R(2, 9) * 100 + R(1, 9) * 10 + R(1, 9), c = R(2, 8) * 100 + R(1, 9) * 10 + R(0, 9), d = R(1, 7) * 100 + R(1, 9) * 10 + R(1, 9);
    var items = [
      { kind: 'stretch', n: b, say: 'Stretch <em>' + b + '</em>.' },
      { kind: 'sign', a: c, b: c + 10, n: '<', say: 'Tap the right sign.' },
      { kind: 'jump', n: d + 100, say: 'What is <em>100 more</em> than ' + d + '?', show: '<div class="num" style="text-align:center">' + d + ' + 100</div>', why: 'One more box: only the hundreds change. <b>' + (d + 100) + '</b>.' },
      I.chart(pair(true))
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
    PV.show(sc, STAGE.say('I can add with a <em>trade</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Zeidy and the boys with the packed orders"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your vans</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> add the ages of two people in your family. Did you trade?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-rugelach-plate.webp','A plate piled with rugelach'],['/pics/g2m-pinwheel-pastries-tray.webp','Rolled pastries on a baking tray'],['/pics/g2m-croissants-baking-tray.webp','Rows of croissants on a baking tray'],['/pics/g2m-cookies-cooling-rack.webp','Cookies cooling on a wire rack']], id: 'g2-add1', skill: 'I can add 2-digit numbers with a trade.', builds: 'Trading 10 ones for a ten, and 10 more', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
