/* v2/app/g2-math/pv4.js: Grade 2 Math, Place Value, Lesson 4 (from 1.0 MATH.PV.L03.04, the boy's fourth place-value lesson).
   I can find 10 more, 10 less, 100 more and 100 less, even across a hundred. Builds on Lessons 1-3 and Grade 1 "ten more".
   Story: the phone keeps ringing: "10 more, please!" Zeidy changes the order by a tray or a box. Same order of parts as Lesson 1. */
(function () {
  var R = PV.rnd, P = PV.pick, H = PV.hto;
  var PIC = { scene: '/pics/core-f-l0306-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', avi: '/pics/core-f-cast-avi.webp', chaim: '/pics/core-f-cast-chaim.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var WORD = { '10': '10 more', '100': '100 more', '-10': '10 less', '-100': '100 less' };
  var jumpWhy = function (n, d) {
    var m = n + d, a = H(n), b = H(m), pl = Math.abs(d) === 100 ? 0 : 1;
    if (pl === 1 && a[0] !== b[0]) return d > 0 ? '10 trays now! Trade them for a box. <b>' + m + '</b>.' : 'No trays! Break a box. Take one tray. <b>' + m + '</b>.';
    return WORD[d] + ': only the ' + PV.PLACE[pl] + ' change, ' + a[pl] + ' to ' + b[pl] + '. <b>' + m + '</b>.';
  };
  var I = {
    jump: function (n, d) { return { kind: 'jump', n: n + d, say: 'What is <em>' + WORD[d] + '</em> than ' + n + '?', show: '<div class="num" style="text-align:center">' + n + (d > 0 ? ' + ' : ' − ') + Math.abs(d) + '</div>', short: WORD[d] + ' than ' + n, why: jumpWhy(n, d) }; },
    matJump: function (n, d) { return { kind: 'build', n: n + d, start: H(n), brk: true, say: 'This is ' + n + '. Show <em>' + WORD[d] + '</em>.', short: WORD[d] + ' than ' + n, why: jumpWhy(n, d) }; },
    /* "What happened?" (J2 fresh review): he compares place by place and TYPES the jump (1, 10 or 100), so nothing on the screen gives it away and it is never a pick from a list */
    changed: function (ds) { var n = R(2, 7) * 100 + R(1, 8) * 10 + R(1, 8), d0 = P(ds || [10, 100, -10, -100]), d = Math.random() < .2 ? (d0 > 0 ? 1 : -1) : d0, m = n + d, ad = Math.abs(d), pl = ad === 100 ? 0 : ad === 10 ? 1 : 2;   /* 1 in 5 is a jump of 1, so the answer is never only 10 or 100 */
      return { kind: 'pad', n: ad, say: n + ' became ' + m + '. How much ' + (d > 0 ? 'more' : 'less') + '?', show: '<div class="num" style="text-align:center">' + n + ' → ' + m + '</div>', short: n + ' → ' + m,
        why: 'Compare place by place. Only the ' + PV.PLACE[pl] + ' changed, by 1. It is <b>' + ad + ' ' + (d > 0 ? 'more' : 'less') + '</b>.' }; },
    pattern: function () { var st = R(1, 8) * 100 + R(6, 7) * 10 + R(0, 9), s = [st, st + 10, st + 20, st + 30, st + 40], k = R(2, 3);
      return { kind: 'jump', n: s[k], say: 'Count by tens. What is missing?', show: '<div class="num" style="text-align:center;font-size:42px">' + s.map(function (x, i) { return i === k ? '<span style="color:#e0452b">?</span>' : x; }).join(', ') + '</div>', short: s.map(function (x, i) { return i === k ? '?' : x; }).join(', '),
        why: 'Each jump adds a ten. After ' + s[k - 1] + ' comes <b>' + s[k] + '</b>.' }; },
    plain: function (d) { var n = (d < 0 ? R(2, 9) : R(1, 8)) * 100 + R(1, 8) * 10 + R(0, 9); return I.jump(n, d); },
    cross: function (up) { var h = R(2, 8); return up ? I.jump(h * 100 + 90 + R(0, 9), 10) : I.jump(h * 100 + R(0, 9), -10); }
  };
  var LEVELS = [
    { name: 'Level 1: 10 more, 100 more', n: 4, gen: function (k) { return [function () { return I.plain(10); }, function () { var n = R(1, 7) * 100 + R(1, 8) * 10 + R(0, 9); return I.matJump(n, 10); }, function () { return I.plain(100); }, function () { return I.changed([10, 100]); }][k](); } },
    { name: 'Level 2: 10 less, 100 less', n: 4, gen: function (k) { return [function () { return I.plain(-10); }, function () { var n = R(2, 8) * 100 + R(1, 8) * 10 + R(0, 9); return I.matJump(n, -100); }, function () { return I.plain(-100); }, function () { return I.changed([-10, -100]); }][k](); } },
    { name: 'Level 3: across a hundred', n: 4, gen: function (k) { return [function () { return I.cross(true); }, function () { var h = R(2, 8); return I.matJump(h * 100 + R(0, 9), -10); }, function () { return I.cross(false); }, I.pattern][k](); } }
  ];
  var checkSet = function () { return [I.plain(10), I.plain(-100), I.cross(true), I.cross(false), I.changed(), I.pattern()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The phone rings', run: function (sc) {
    PV.show(sc, STAGE.say('Ring, ring! <em>10 more</em>, please!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Dovid and Zeidy take a tray out of the oven"><div class="side">' +
      '<p>Zeidy and Dovid bake for a bris.</p><p>They pack <b>347</b>. Then the phone rings. "10 more, please!"</p><p>Can you change it fast?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hook2', sec: 'warm', label: 'The phone rings', run: function (sc) {
    var n = 347, stage = 0;
    var draw = function () { var a = H(n); PV.$('#w').innerHTML = '<div class="ask2"><div class="picbox">' + PV.pieces(a[0], a[1], a[2], 8) + '</div><div style="text-align:center"><b class="num">' + n + '</b><br>' +
      (stage === 0 ? '<button class="trade" data-a="10" style="font-size:24px">+ 1 tray (10 more)</button>' : stage === 1 ? '<button class="trade" data-a="100" style="font-size:24px">+ 1 box (100 more)</button>' : '') + '</div></div>';
      PV.$$('[data-a]').forEach(function (b) { b.onclick = function () { var d = +b.dataset.a; n += d; stage++; STAGE.tone([[600, .08], [800, .12]]); draw();
        if (stage === 1) PV.info('347 → 357. Only the <b>tens</b> changed! Now the bris wants 100 more.');
        else { STAGE.burst(PV.$('.num')); PV.fb('ok', '357 → 457. Only the <b>hundreds</b> changed!'); PV.next(); } }; }); };
    PV.show(sc, STAGE.say('Add a tray. Watch the number.') + '<div id="w"></div>'); draw();
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'sign', a: 618, b: 681, n: '<', say: 'Warm-up! Tap the right sign.', pay: 'Same hundreds. 1 ten is less than 8 tens.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'jump', n: 64, places: 2, say: 'What is <em>10 more</em> than 54?', show: '<div class="num" style="text-align:center">54 + 10</div>', why: 'One more ten: 5 tens become 6 tens. <b>64</b>.', pay: '5 tens became 6 tens.' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, frames, notes, end) {
    var step = 0;
    PV.show(sc, STAGE.say(title) + '<div class="ask2"><div class="picbox" id="wp"></div><div><div class="num" id="wn" style="text-align:center"></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div></div>');
    var draw = function () { var f = frames[Math.min(step, frames.length - 1)]; PV.$('#wp').innerHTML = PV.pieces(f[0], f[1], f[2], 8); PV.$('#wn').textContent = f[3]; };
    draw();
    var more = function () { step++; draw(); var li = PV.$$('.steps li')[step - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (step < notes.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: 10 more', run: function (sc) {
    worked(sc, 'Watch me find <em>10 more</em> than 236.', [[2, 3, 6, '236'], [2, 3, 6, '236'], [2, 4, 6, '246'], [2, 4, 6, '246']],
      ['10 more means one more tray.', 'Add a tray: 3 tens become 4 tens.', 'Hundreds and ones stay the same.', 'So 10 more than 236 is <b>246</b>.'], '236 + 10 = 246');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: 100 less', run: function (sc) {
    worked(sc, 'Watch me find <em>100 less</em> than 512.', [[5, 1, 2, '512'], [5, 1, 2, '512'], [4, 1, 2, '412'], [4, 1, 2, '412']],
      ['100 less means one box less.', 'Take a box away: 5 hundreds become 4.', 'The tens and ones stay.', 'So 100 less than 512 is <b>412</b>.'], '512 − 100 = 412');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: across a hundred', run: function (sc) {
    worked(sc, 'Watch me find <em>10 more</em> than 395.', [[3, 9, 5, '395'], [3, 9, 5, '395'], [3, 10, 5, '3?5'], [4, 0, 5, '405'], [4, 0, 5, '405']],
      ['395 has 9 trays.', 'Add a tray: 10 trays! Too many.', 'Trade 10 trays for a box.', 'So 10 more than 395 is <b>405</b>.'], '395 + 10 = 405');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: break a box', run: function (sc) {
    worked(sc, 'Watch me find <em>10 less</em> than 403.', [[4, 0, 3, '403'], [4, 0, 3, '403'], [3, 10, 3, '403'], [3, 9, 3, '393'], [3, 9, 3, '393']],
      ['403 has no trays to take!', 'Break a box into 10 trays.', 'Now take one tray away.', 'So 10 less than 403 is <b>393</b>.'], '403 − 10 = 393');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'build', n: 273, start: [2, 6, 3], counts: true, hint: true, brk: true, say: 'This is 263. Show <em>10 more</em>. The glow helps.', pay: 'One more tray: 273.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['10 more changes the tens.', true];
    PV.ask(sc, { kind: 'who', say: '10 more than 195? <em>Who\'s right?</em>', show: '<div class="num" style="text-align:center">195 + 10</div>',
      opts: [{ name: 'Naftali', say: '205', pic: PIC.naftali }, { name: 'Chaim', say: '196', pic: PIC.chaim }, { name: 'Eli', say: '295', pic: PIC.eli }], right: 0,
      why: '196 is only 1 more. 10 trays make a new box: <b>205</b>. Eli added 100.', pay: 'Naftali traded 10 trays for a box: 205.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Only the hundreds digit changes.', true];
    PV.ask(sc, { kind: 'jump', n: 508, say: '<em>100 less</em> than 608? Only the hundreds change.', show: '<div class="num" style="text-align:center">608 − 100</div>', why: 'One box less: 6 hundreds become 5. <b>508</b>.', pay: '6 hundreds became 5: 508.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, I.jump(430, -10), 'learn', PV.go);
  } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* BIG MOMENT: the phone keeps ringing; one order changes 4 times on the mat (two need a trade or a break) */
  var CALLS = [10, 10, -100, -10], ci = 0, cur = 285;
  S.push({ id: 'big', sec: 'build', label: 'The phone rings', run: function bigRun(sc) {
    var d = CALLS[ci], target = cur + d; window.__big = { n: target, start: H(cur) }; STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.zaidy + '" alt="Zeidy">' + STAGE.say('Call ' + (ci + 1) + ' of 4: "<em>' + WORD[d] + '</em>, please!"') + '</div>' +
      '<p><span class="slip">The order is <b>' + cur + '</b>. Change it.</span></p><div id="w"></div>');
    PV.mat(PV.$('#w'), { trade: true, brk: true, start: H(cur), check: 'Send it' }, function (v, el) {
      var val = v[0] * 100 + v[1] * 10 + v[2];
      if (val !== target) { STAGE.wrong(el); PV.fb('no', '<span style="display:inline-block;vertical-align:middle">' + PV.pieces(v[0], v[1], v[2], 4) + '</span> That is ' + val + '. ' + jumpWhy(cur, d)); return; }
      if (v[0] > 9 || v[1] > 9 || v[2] > 9) { PV.info('Right amount! Now trade 10 for 1.'); return; }
      STAGE.right(el); PV.log.product.push({ who: WORD[d], slip: cur + ' → ' + target }); PV.fb('ok', 'Sent! ' + cur + ' → <b>' + target + '</b>.'); PV.lock();
      PV.next(ci < 3 ? 'Next call' : 'Next', function () { cur = target; ci++; if (ci < 4) bigRun(sc); else PV.go(); });
    });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'The phone rings', run: function (sc) {
    PV.ask(sc, { kind: 'jump', n: 195, say: 'All four calls! Write the last order.', show: '<div class="num" style="text-align:center;font-size:40px">285 → 295 → 305 → 205 → ?</div>', why: '10 less than 205: break a box. <b>195</b>.', pay: '195 rugelach. What a morning!' }, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    /* J2 fresh review: no plain pick; he taps the place that broke, as in Lesson 1 */
    window.__oops = 1;
    STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.naftali + '" alt="Naftali">' + STAGE.say('Naftali says 395 + 10 = <em>3105</em>. Tap the place that went wrong.') + '</div>' +
      '<div class="ask2"><div class="picbox">' + PV.pieces(3, 9, 5, 9) + '</div><div><div class="chart" id="nc">' +
      '<div class="pl" data-p="0"><small>hundreds</small><b>3</b></div><div class="pl" data-p="1"><small>tens</small><b>10</b></div><div class="pl" data-p="2"><small>ones</small><b>5</b></div></div><div id="w"></div></div></div>');
    PV.$$('#nc .pl').forEach(function (p) { p.onclick = function () {
      if (p.dataset.p !== '1') { STAGE.wrong(p); PV.fb('no', 'That place is right. Look again.'); return; }
      STAGE.right(p); p.classList.add('bad'); PV.fb('ok', 'Yes! 9 trays + 1 tray = 10 trays. Trade them for a box!');
      PV.$$('#nc .pl').forEach(function (q) { q.onclick = null; });
      PV.next('Fix it', function () { PV.ask(sc, { kind: 'jump', n: 405, say: 'Fix it. What is 395 + 10?', show: '<div class="num" style="text-align:center">395 + 10</div>', why: '10 trays = 1 box. <b>405</b>.', pay: '405!' }, 'learn', PV.go); });
    }; });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(1, 9) * 100 + R(1, 9) * 10, b = R(2, 9) * 100 + R(1, 9) * 10 + R(1, 9), c = R(1, 4) * 100 + R(0, 9) * 10 + R(0, 9), e = c + R(1, 4) * 100;
    var items = [
      I.cross(true),
      { kind: 'stretch', n: b, say: 'Stretch <em>' + b + '</em>.' },
      (Math.random() < .5 ? { kind: 'sign', a: e, b: c, n: '>', say: 'Tap the right sign.' } : { kind: 'sign', a: c, b: e, n: '<', say: 'Tap the right sign.' }),   /* the bigger one is on either side (J2 fresh review, MISTAKES 3d) */
      I.changed()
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
    PV.show(sc, STAGE.say('I can find <em>10 more</em> or <em>100 less</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Dovid and Zeidy bake together"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your phone orders</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> say a number. Abba says 10 more. You say 100 more!</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/g2m-rugelach-plate.webp','A plate piled with rugelach'],['/pics/g2m-pinwheel-pastries-tray.webp','Rolled pastries on a baking tray'],['/pics/g2m-croissants-baking-tray.webp','Rows of croissants on a baking tray'],['/pics/g2m-cookies-cooling-rack.webp','Cookies cooling on a wire rack']], id: 'g2-pv4', skill: 'I can find 10 or 100 more and less.', builds: 'Comparing numbers, and 10 more (Grade 1)', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
