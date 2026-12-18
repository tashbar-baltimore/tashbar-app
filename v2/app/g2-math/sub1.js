/* v2/app/g2-math/sub1.js: Grade 2 Math, Unit 2 (add and subtract within 100), Lesson 2, from 1.0 MATH.OPS (Grade 2 subtract within 100).
   I can subtract 2-digit numbers, breaking a tray into 10 ones. Builds on Unit 2 Lesson 1 (add with a trade) and PV Lesson 4 (break a box).
   Story: Zeidy gives rugelach to Tomchei Shabbos. How many are left? Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd, H = PV.hto;
  var PIC = { scene: '/pics/core-f-l0306-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var pair = function (brk) { for (;;) { var a = R(31, 98), b = R(11, a - 10); if (((a % 10) < (b % 10)) === brk && a - b >= 10) return [a, b]; } };
  var why = function (a, b) { var ao = a % 10, bo = b % 10, at = Math.floor(a / 10), bt = Math.floor(b / 10), d = a - b;
    if (ao < bo) return ao + ' ones, take ' + bo + '? Not enough! Break a tray: ' + (ao + 10) + ' ones. ' + (ao + 10) + ' − ' + bo + ' = ' + (ao + 10 - bo) + '. Tens: ' + (at - 1) + ' − ' + bt + ' = ' + (at - 1 - bt) + '. <b>' + d + '</b>.';
    return 'Ones: ' + ao + ' − ' + bo + ' = ' + (ao - bo) + '. Tens: ' + at + ' − ' + bt + ' = ' + (at - bt) + '. <b>' + d + '</b>.'; };
  var expr = function (a, b) { return '<div class="num" style="text-align:center">' + a + ' − ' + b + '</div>'; };
  var I = {
    chart: function (p, pics) { var a = p[0], b = p[1]; return { kind: 'diff', n: a - b, places: 2, say: 'Take away. Write what is left.', short: a + ' − ' + b, why: why(a, b),
      show: (pics ? '<div class="picbox" style="min-height:0">' + PV.pieces(0, Math.floor(a / 10), a % 10, 7) + '</div>' : '') + expr(a, b) }; },
    mat: function (p) { var a = p[0], b = p[1]; return { kind: 'build', n: a - b, start: H(a), bins: [0, 0, 0], brk: true, say: 'This is ' + a + '. Take away <em>' + b + '</em>.', short: a + ' − ' + b, why: why(a, b) }; },
    missing: function () { var a = R(4, 9) * 10 + R(1, 9), c = Math.floor(a / 10) * 10 - R(1, 2) * 10, b = a - c;
      return { kind: 'pad', n: b, say: 'What did Zeidy give away?', show: '<div class="num" style="text-align:center">' + a + ' − <span style="color:#e0452b">?</span> = ' + c + '</div>', short: a + ' − ? = ' + c,
        why: 'Take away: ' + a + ' − ' + c + ' = ' + b + '. <b>' + b + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: no break', n: 4, gen: function (k) { var p = pair(false); return [I.mat, function (p) { return I.chart(p, true); }, function (p) { return I.chart(p); }, I.mat][k](p); } },
    { name: 'Level 2: break a tray', n: 4, gen: function (k) { var p = pair(true); return [I.mat, function (p) { return I.chart(p, true); }, I.mat, function (p) { return I.chart(p); }][k](p); } },
    { name: 'Level 3: in your head', n: 4, gen: function (k) { return k % 2 ? I.missing() : I.chart(pair(true)); } }
  ];
  var checkSet = function () { return [I.chart(pair(false)), I.chart(pair(true)), I.chart(pair(true)), I.mat(pair(true)), I.chart(pair(false)), I.missing()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Tomchei Shabbos', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy gives to <em>Tomchei Shabbos</em>.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Dovid and Zeidy take a tray out of the oven"><div class="side">' +
      '<p>Zeidy baked <b>52</b> rugelach.</p><p><b>27</b> go to Tomchei Shabbos.</p><p>How many are left for the shul?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Tomchei Shabbos', run: function (sc) {
    PV.ask(sc, { kind: 'build', n: 25, start: [0, 5, 2], bins: [0, 0, 0], brk: true, counts: true, say: 'Here is 52. Take away 27. Break a tray!', pay: '25 left for the shul.', why: why(52, 27) }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { PV.ask(sc, { kind: 'sum', n: 63, places: 2, say: 'Warm-up! Add them.', show: '<div class="num" style="text-align:center">38 + 25</div>', why: '8 + 5 = 13 ones: trade a tray. 5 + 1 = 6 tens. <b>63</b>.', pay: '63: you traded!' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'jump', n: 37, places: 2, say: 'What is <em>10 less</em> than 47?', show: '<div class="num" style="text-align:center">47 − 10</div>', why: 'One tray less: 4 tens become 3. <b>37</b>.', pay: 'One tray less: 37.' }, 'learn', PV.go);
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
  var pc = function (t, o) { return PV.pieces(0, t, o, 7); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn', run: function (sc) {
    worked(sc, 'Watch me take away <em>46 − 23</em>.', [[pc(4, 6), '46 − 23'], [pc(4, 6), '46'], [pc(4, 3), 'ones: 6 − 3 = 3'], [pc(2, 3), 'tens: 4 − 2 = 2'], [pc(2, 3), '23']],
      ['Start with 46 on the mat.', 'Take 3 ones away. 3 ones left.', 'Take 2 trays away. 2 trays left.', 'What is left: <b>23</b>.'], '46 − 23 = 23');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: break a tray', run: function (sc) {
    worked(sc, 'Watch me take away <em>52 − 27</em>.', [[pc(5, 2), '52 − 27'], [pc(5, 2), '2 ones'], [pc(4, 12), 'break a tray'], [pc(4, 5), '12 − 7 = 5'], [pc(2, 5), '25']],
      ['2 ones. Take 7? Not enough!', 'Break a tray into 10 ones: 12 ones.', 'Take 7 ones: 5 left.', 'Take 2 trays from 4 trays: <b>25</b>.'], '52 − 27 = 25');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: on paper', run: function (sc) {
    var grid = function (rows) { return '<div class="addgrid">' + rows.map(function (r) { return '<span>' + r[0] + '</span><span>' + r[1] + '</span><span>' + r[2] + '</span>'; }).join('') + '</div>'; };
    worked(sc, 'Now on paper: <em>63 − 38</em>.', [[grid([['', '6', '3'], ['−', '3', '8'], ['', '', '']]), '63 − 38'], [grid([['', '6', '3'], ['−', '3', '8'], ['', '', '']]), '63 − 38'], [grid([['', '⁵6̶', '¹3'], ['−', '3', '8'], ['', '', '']]), 'break a ten'], [grid([['', '⁵6̶', '¹3'], ['−', '3', '8'], ['', '', '5']]), '13 − 8 = 5'], [grid([['', '⁵6̶', '¹3'], ['−', '3', '8'], ['', '2', '5']]), '25']],
      ['Ones first: 3 take 8? Not enough.', 'Break a ten: 6 tens become 5. 3 becomes 13.', '13 − 8 = 5. Write 5.', 'Tens: 5 − 3 = 2. <b>25</b>.'], '63 − 38 = 25');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'build', n: 37, start: [0, 7, 4], bins: [0, 0, 0], brk: true, counts: true, hint: true, say: 'This is 74. Take away <em>37</em>. The glow helps.', why: why(74, 37), pay: 'You broke a tray: 37 left.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Can you take 7 from 2?', true];
    PV.ask(sc, { kind: 'who', say: '<em>52 − 27</em>. Who\'s right?', show: expr(52, 27),
      opts: [{ name: 'Chaim', say: '35', pic: PIC.chaim }, { name: 'Eli', say: '24', pic: PIC.eli }, { name: 'Avi', say: '25', pic: PIC.avi }], right: 2,
      why: 'Chaim did 7 − 2. But we take 7 from 2! Break a tray: 12 − 7 = 5. <b>25</b>. Eli broke a tray, but did 11 − 7.', pay: 'Avi broke a tray: 25.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Not enough ones? Break a tray.', true]; var it = I.chart([61, 24], true); it.say = 'Look at the ones first.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.ask(sc, I.chart([85, 49]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five boxes that differ: break a tray, across a 0, break a tray, a small one, no break */
  var GIVE = [[64, 28, 'Mrs. Levi\'s family'], [90, 45, 'The Cohen family'], [73, 36, 'Rabbi Toledano\'s shul'], [52, 17, 'The Abergel family'], [81, 40, 'The Sasson family']], gi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Tomchei Shabbos', run: function bigRun(sc) {
    var o = GIVE[gi], n = o[0] - o[1]; window.__big = { n: n, start: [0, Math.floor(o[0] / 10), o[0] % 10] }; STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.zaidy + '" alt="Zeidy">' + STAGE.say('Box ' + (gi + 1) + ' of ' + GIVE.length + '. Take out the gift.') + '</div>' +
      '<p><span class="slip">' + o[2] + ' gets <b>' + o[1] + '</b> from ' + o[0] + '</span></p><div id="w"></div>');
    PV.mat(PV.$('#w'), { bins: [0, 0, 0], brk: true, trade: true, start: [0, Math.floor(o[0] / 10), o[0] % 10], counts: false, check: 'What is left' }, function (v, el) {
      var val = v[1] * 10 + v[2];
      if (val !== n) { STAGE.wrong(el); PV.fb('no', '<span style="display:inline-block;vertical-align:middle">' + PV.pieces(0, v[1], v[2], 4) + '</span> ' + val + ' left? ' + why(o[0], o[1])); return; }
      if (v[0] > 9 || v[1] > 9 || v[2] > 9) { PV.info('Right amount! Now trade 10 for 1.'); return; }
      STAGE.right(el); PV.log.product.push({ who: o[2], slip: o[0] + ' − ' + o[1] + ' = ' + n }); PV.fb('ok', 'Packed! ' + o[1] + ' for ' + o[2] + '. <b>' + n + '</b> left.'); PV.lock();
      PV.next(gi < GIVE.length - 1 ? 'Next box' : 'Next', function () { gi++; if (gi < GIVE.length) bigRun(sc); else PV.go(); });
    });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Tomchei Shabbos', run: function (sc) {
    PV.ask(sc, { kind: 'sum', n: 73, places: 2, say: 'How many did the first two get?', show: '<div class="num" style="text-align:center;font-size:44px">28 + 45</div>', why: '8 + 5 = 13: trade a tray. 2 + 4 + 1 = 7 tens. <b>73</b>.', pay: '73 rugelach for two families!' }, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says 81 − 46 = 45. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali"><b class="num">81 − 46 = 45</b></div>',
      opts: ['He did 6 − 1, not 1 − 6.', 'He added the two numbers.', 'He forgot to take away the tens.'], right: 0, n: 'flipped the ones',
      why: '1 take 6 is not enough. Break a tray: 11 − 6 = 5, tens 7 − 4 = 3.', pay: 'Never flip! Break a tray.' }, 'learn', function () {
      PV.ask(sc, { kind: 'diff', n: 35, places: 2, say: 'Fix it. What is 81 − 46?', show: expr(81, 46), why: why(81, 46), pay: '35!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var p = [R(25, 47), R(15, 52)];
    var c = R(2, 8) * 100 + R(1, 9) * 10 + R(0, 9), d = R(2, 8) * 100 + R(1, 8) * 10 + R(0, 9);
    var items = [
      { kind: 'sum', n: p[0] + p[1], places: 2, say: 'Add them.', show: '<div class="num" style="text-align:center">' + p[0] + ' + ' + p[1] + '</div>' },
      I.chart(pair(true)),
      { kind: 'jump', n: d - 10, say: 'What is <em>10 less</em> than ' + d + '?', show: '<div class="num" style="text-align:center">' + d + ' − 10</div>', why: 'One tray less: only the tens change. <b>' + (d - 10) + '</b>.' },
      { kind: 'stretch', n: c, say: 'Stretch <em>' + c + '</em>.' }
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
    PV.show(sc, STAGE.say('I can take away with a <em>break</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Dovid and Zeidy bake together"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your Tomchei Shabbos boxes</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> you have 50 cents and spend 35. How much is left?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-rugelach-plate.webp','A plate piled with rugelach'],['/pics/g2m-pinwheel-pastries-tray.webp','Rolled pastries on a baking tray'],['/pics/g2m-croissants-baking-tray.webp','Rows of croissants on a baking tray'],['/pics/g2m-cookies-cooling-rack.webp','Cookies cooling on a wire rack']], id: 'g2-sub1', skill: 'I can take away 2-digit numbers with a break.', builds: 'Adding with a trade', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
