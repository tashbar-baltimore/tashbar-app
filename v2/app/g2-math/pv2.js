/* v2/app/g2-math/pv2.js: Grade 2 Math, Place Value, Lesson 2 (from 1.0 MATH.PV.L03.03, the boy's second place-value lesson).
   I can stretch a number into hundreds + tens + ones, and squeeze it back. Builds on Lesson 1 (build and read to 999).
   Story: Zeidy's packing slips. Each order is written stretched: 400 + 60 + 3. Same order of parts as Lesson 1 (STANDARD.md). */
(function () {
  var R = PV.rnd, P = PV.pick, H = PV.hto;
  var PIC = { scene: '/pics/core-f-l0306-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var noZero = function () { return R(1, 9) * 100 + R(1, 9) * 10 + R(1, 9); };
  var withZero = function () { return P([R(1, 9) * 100 + R(1, 9), R(1, 9) * 100 + R(1, 9) * 10]); };
  var parts = function (n) { var a = H(n); return [a[0] * 100, a[1] * 10, a[2]].filter(function (x) { return x; }); };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var expr = function (a) { return '<div class="num" style="text-align:center;font-size:56px">' + a.join(' + ') + '</div>'; };
  var I = {
    stretch: function (n) { return { kind: 'stretch', n: n, short: 'Stretch ' + n }; },
    squeeze: function (n, mix) { var p = parts(n); if (mix) { var q = shuffle(p); if (q.join() === p.join()) q.reverse(); p = q; }
      return { kind: 'squeeze', n: n, say: mix ? 'Mixed up! Squeeze it into one number.' : 'Squeeze it into one number.', show: expr(p), short: p.join(' + '),
        why: p.map(function (x) { var i = x >= 100 ? 0 : x >= 10 ? 1 : 2, d = x / [100, 10, 1][i]; return x + ' is ' + PV.pl(d, i) + '.'; }).join(' ') + (H(n)[1] ? '' : ' No tens: write 0.') + (H(n)[2] ? '' : ' No ones: write 0.') + ' It is <b>' + n + '</b>.' }; },
    worth: function (n) { var a = H(n), i = R(0, 2), w = a[i] * [100, 10, 1][i];
      if (!a[i] || a.indexOf(a[i]) !== a.lastIndexOf(a[i])) { n = 100 * R(1, 3) + 10 * R(4, 6) + R(7, 9); a = H(n); w = a[i] * [100, 10, 1][i]; }
      return { kind: 'digits', num: n, right: i, say: 'Tap the digit worth <em>' + w + '</em>.', short: 'In ' + n + ', the digit worth ' + w, n: a[i],
        why: w + ' is ' + PV.pl(a[i], i) + '. Tap the <b>' + a[i] + '</b> in the ' + PV.PLACE[i] + '.' }; },
    missing: function (n) { var a = H(n), p = [a[0] * 100, a[1] * 10, a[2]], k = a[1] ? R(0, 2) : P([0, 2]); if (!p[k]) k = 0; var ans = p[k];
      var shown = p.map(function (x, i) { return i === k ? '<span style="color:#e0452b">?</span>' : x; }).filter(function (x, i) { return i === k || p[i]; });
      return { kind: 'pad', n: ans, say: 'What part is missing?', show: '<div class="num" style="font-size:48px">' + shown.join(' + ') + ' = ' + n + '</div>', short: shown.join(' + ').replace(/<[^>]+>/g, '') + ' = ' + n,
        why: 'Look at the ' + PV.PLACE[k] + ' in ' + n + ': ' + a[k] + '. The missing part is <b>' + ans + '</b>.' }; },
    worthPad: function (n) { var a = H(n); while (a[0] === a[1] || a[1] === a[2] || a[0] === a[2] || !a[1] || !a[2]) { n = R(1, 9) * 100 + R(1, 9) * 10 + R(1, 9); a = H(n); } var i = R(0, 2), w = a[i] * [100, 10, 1][i];   /* any place (J2 fresh review) */
      return { kind: 'pad', n: w, say: 'What is the ' + a[i] + ' worth?', show: '<div class="num" style="text-align:center">' + n + '</div>', short: 'The ' + a[i] + ' in ' + n,
        why: 'The ' + a[i] + ' is in the ' + PV.PLACE[i] + '. It is worth <b>' + w + '</b>.' }; },
    tradeSum: function () { var h = R(1, 8), t = R(11, 19), n = h * 100 + t;
      return { kind: 'squeeze', n: n, say: 'Squeeze it. Watch the ones!', show: expr([h * 100, t]), short: h * 100 + ' + ' + t, why: t + ' is 1 ten and ' + (t - 10) + ' ones. So it is <b>' + n + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: stretch and squeeze', n: 4, gen: function (k) { var n = noZero(); return [I.stretch, function (n) { return I.squeeze(n, false); }, I.worth, I.stretch][k % 4](n); } },
    { name: 'Level 2: an empty place', n: 4, gen: function (k) { var n = withZero(); return [function (n) { return I.squeeze(n, false); }, I.missing, I.stretch, I.missing][k % 4](n); } },
    { name: 'Level 3: mixed up and missing', n: 4, gen: function (k) { var n = noZero(); return [function () { return I.squeeze(n, true); }, function () { return I.worthPad(n); }, function () { return I.missing(n); }, function () { return I.squeeze(withZero(), true); }][k % 4](); } }
  ];
  var checkSet = function () { return [I.stretch(noZero()), I.squeeze(noZero(), false), I.squeeze(withZero(), true), I.missing(noZero()), I.worth(noZero()), I.stretch(withZero())]; };

  var S = [];
  /* 1. HOOK: tap each digit to see what it is worth */
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s slips', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy writes a slip for every order.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Dovid and Zeidy take a tray out of the oven"><div class="side">' +
      '<p>Dovid helps Zeidy bake.</p><p>The slip says <b>400 + 60 + 3</b>.</p><p>Is that 463? Let\'s see.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hook2', sec: 'warm', label: 'Zeidy\'s slips', run: function (sc) {
    var seen = {}, a = [4, 6, 3], w = [400, 60, 3];
    PV.show(sc, STAGE.say('Tap each digit of <em>463</em>.') + '<div class="digits">' + a.map(function (d, i) { return '<button class="dg" data-d="' + i + '">' + d + '</button>'; }).join('') + '</div>' +
      '<div class="slipline" id="sv">' + w.map(function (x, i) { return '<span class="sl" id="sv' + i + '" style="display:inline-grid;place-items:center">?</span>'; }).join('<b>+</b>') + '</div><div id="pz"></div>');
    PV.$$('[data-d]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.d; seen[i] = 1; b.classList.add('pick'); var s = PV.$('#sv' + i); s.textContent = w[i]; s.classList.add('full');
      var v = [0, 0, 0]; Object.keys(seen).forEach(function (k) { v[k] = a[k]; }); PV.$('#pz').innerHTML = PV.pieces(v[0], v[1], v[2], 7);
      PV.info('The ' + a[i] + ' is in the ' + PV.PLACE[i] + '. It is worth ' + w[i] + '.');
      if (Object.keys(seen).length === 3) { STAGE.burst(PV.$('#sv')); PV.fb('ok', 'Yes! <b>463 = 400 + 60 + 3</b>. We stretched it!'); PV.next(); } }; });
  } });
  /* 2. REVIEW (Lesson 1) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'build', n: 307, say: 'Warm-up! Pack <em>307</em>.', pay: '3 boxes, no trays, 7 ones.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'read', n: 250, v: [2, 5, 0], say: 'How many rugelach here?', pay: 'No ones: write 0. 250.' }, 'learn', PV.go);
  } });
  /* 3. TEACH (I do): two worked examples with why, then the empty place */
  var worked = function (sc, title, top, notes, fill, end) {
    var step = 0, slots = fill.map(function () { return '?'; });
    PV.show(sc, STAGE.say(title) + top + '<div class="slipline" id="ws"></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var draw = function () { PV.$('#ws').innerHTML = slots.map(function (x) { return '<span class="sl' + (x === '?' ? '' : ' full') + '" style="display:inline-grid;place-items:center">' + x + '</span>'; }).join(fill.sep != null ? fill.sep : '<b>+</b>'); };
    draw();
    var more = function () { if (step < fill.length) slots[step] = fill[step]; step++; draw(); var li = PV.$$('.steps li')[step - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (step < notes.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: stretch', run: function (sc) {
    worked(sc, 'Watch me <em>stretch</em> 528.', '<div class="ask2"><div class="num" style="text-align:center">528</div><div class="picbox" style="min-height:0">' + PV.pieces(5, 2, 8, 7) + '</div></div>',
      ['The 5 is in hundreds. It is worth <b>500</b>.', 'The 2 is in tens. It is worth <b>20</b>.', 'The 8 is in ones. It is worth <b>8</b>.', 'Each digit becomes what it is worth.'], [500, 20, 8], '528 = 500 + 20 + 8.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: squeeze', run: function (sc) {
    var f = ['7', '5', '2']; f.sep = '';
    worked(sc, 'Watch me <em>squeeze</em> it back.', expr([50, 700, 2]),
      ['700 is 7 hundreds. A 7 goes first.', '50 is 5 tens. A 5 in the tens.', '2 ones. A 2 in the ones.', 'Mixed up is fine. Each part has its place: <b>752</b>.'], f, '50 + 700 + 2 = 752.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: an empty place', run: function (sc) {
    var f = ['6', '0', '8']; f.sep = '';
    worked(sc, 'Squeeze <em>600 + 8</em>.', expr([600, 8]),
      ['600 is 6 hundreds. A 6 goes first.', 'No tens part! Write <b>0</b> in tens.', '8 ones. An 8 in the ones.', 'Not 68! The 0 holds the place: <b>608</b>.'], f, '600 + 8 = 608.');
  } });
  /* 4. TOGETHER: hints fade */
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'stretch', n: 245, say: 'Let\'s stretch <em>245</em>. Look at the pieces.', show: '<div class="ask2"><div class="num" style="text-align:center">245</div><div class="picbox" style="min-height:0">' + PV.pieces(2, 4, 5, 7) + '</div></div>', pay: '200 + 40 + 5.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The 5 is worth 50 in the tens place.', true];
    PV.ask(sc, { kind: 'digits', num: 352, right: 1, n: 5, say: 'Tap the digit worth <em>50</em>. Read the labels.', why: '50 is 5 tens. The 5 is in the tens place.', pay: 'The 5 is in the tens: 50.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['400 has no tens. Put a 0 there.', true];
    PV.ask(sc, { kind: 'who', say: 'Squeeze <em>400 + 6</em>. Who\'s right?', show: expr([400, 6]),
      opts: [{ name: 'Chaim', say: '46', pic: PIC.chaim }, { name: 'Avi', say: '4,006', pic: PIC.avi }, { name: 'Eli', say: '406', pic: PIC.eli }], right: 2,
      why: '400 is 4 hundreds. 46 has no hundreds! No tens, so write 0: <b>406</b>. Avi wrote too many zeros.', pay: 'Eli kept the 0 in the tens: 406.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'squeeze', n: 931, say: 'Your turn. Squeeze it.', show: expr([30, 900, 1]), why: '900 is 9 hundreds, 30 is 3 tens, 1 one: <b>931</b>.', pay: '9 hundreds, 3 tens, 1 one.' }, 'learn', PV.go);
  } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* 6. BIG MOMENT: pack from the slips */
  var SLIPS = [{ who: 'Siyum at Rabbi Dayan\'s', n: 325, slip: '5 + 300 + 20' }, { who: 'Tomchei Shabbos', n: 904, slip: '900 + 4' }, { who: 'Shua\'s Sheva Brachos', n: 330, slip: '30 + 300' }, { who: 'The yeshiva', n: 562, slip: '2 + 60 + 500' }, { who: 'Bikur Cholim', n: 413, slip: '400 + 13' }];
  var si = 0;
  S.push({ id: 'big', sec: 'build', label: 'Pack from the slips', run: function bigRun(sc) {
    var o = SLIPS[si]; window.__big = o; STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.zaidy + '" alt="Zeidy">' + STAGE.say('Slip ' + (si + 1) + ' of ' + SLIPS.length + '. Pack what it says.') + '</div>' +
      '<p><span class="slip">' + o.who + ': <b>' + o.slip + '</b></span></p><div id="w"></div>');
    PV.mat(PV.$('#w'), { trade: true, check: 'Send it' }, function (v, el) {
      var val = v[0] * 100 + v[1] * 10 + v[2];
      if (val !== o.n) { STAGE.wrong(el); PV.fb('no', '<span style="display:inline-block;vertical-align:middle">' + PV.pieces(v[0], v[1], v[2], 4) + '</span> The van gets <b>' + val + '</b>. The slip says ' + o.slip + ' = ' + o.n + '. ' + PV.whyMat(o.n, v)); return; }
      if (v[1] > 9 || v[2] > 9) { PV.info('Right amount! Too many pieces. Trade 10 for 1.'); return; }
      STAGE.right(el); PV.log.product.push(o); PV.fb('ok', 'Sent! ' + o.slip + ' = <b>' + o.n + '</b>.'); PV.lock();
      PV.next(si < SLIPS.length - 1 ? 'Next slip' : 'Next', function () { si++; if (si < SLIPS.length) bigRun(sc); else PV.go(); });
    });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Pack from the slips', run: function (sc) {
    PV.ask(sc, { kind: 'stretch', n: 615, say: 'Now you write a slip for this box.', show: '<div class="picbox" style="min-height:0">' + PV.pieces(6, 1, 5, 7) + '</div>', pay: 'Zeidy\'s slip: 600 + 10 + 5.' }, 'learn', function () { PV.log.product.push({ who: 'Your own slip', n: 615, slip: '600 + 10 + 5' }); PV.go(); });
  } });
  /* 7. WHAT WENT WRONG? */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    window.__oops = 1;
    STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.avi + '" alt="Avi">' + STAGE.say('Avi stretched <em>352</em>. Tap the wrong part.') + '</div>' +
      '<div class="slipline" id="nc">' + [300, 5, 2].map(function (x, i) { return '<button class="sl full" data-p="' + i + '">' + x + '</button>'; }).join('<b>+</b>') + '</div>');
    PV.$$('#nc [data-p]').forEach(function (p) { p.onclick = function () {
      if (p.dataset.p !== '1') { STAGE.wrong(p); PV.fb('no', 'That part is right. Check the 5 in 352.'); return; }
      STAGE.right(p); p.style.borderColor = '#c8442f'; PV.fb('ok', 'Yes! The 5 is in the tens. It is worth 50, not 5.');
      PV.$$('#nc [data-p]').forEach(function (q) { q.onclick = null; });
      PV.next('Fix it', function () { PV.ask(sc, { kind: 'stretch', n: 352, say: 'Stretch 352 the right way.', pay: '300 + 50 + 2 = 352.' }, 'learn', PV.go); });
    }; });
  } });
  /* 8. MIXED REVIEW (Lesson 1: zeros and trades; today: squeeze; Grade 1: 10 more) */
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n1 = withZero(), w = R(1, 9) * 100 + R(1, 9), g = R(2, 8) * 10 + R(1, 9), h0 = R(1, 5) * 100;
    var items = [
      { kind: 'read', n: n1, v: H(n1), say: 'How many rugelach? Write the number.' },
      (function () { var t = R(11, 19), o = R(1, 9), n = t * 10 + o;   /* Lesson 1: a trade (REV2 b3: the mixed review reviews more than today) */
        return { kind: 'trade', n: n, say: 'Trade first. Then write the number.', show: '<div class="order">' + t + ' tens and ' + o + ' ones</div>', short: t + ' tens and ' + o + ' ones',
          why: t + ' tens is 1 hundred and ' + PV.pl(t - 10, 1) + '. So it is <b>' + n + '</b>.' }; })(),
      I.squeeze(noZero(), true),
      { kind: 'more10', n: g + 10, places: 2, say: 'What is <em>10 more</em> than ' + g + '?', show: '<div class="num">' + g + ' + 10</div>', why: '10 more: the tens go up by 1. It is <b>' + (g + 10) + '</b>.' },
      { skip: 1, kind: 'count10', n: h0 + 300, say: 'Count by hundreds. What comes next?', show: '<div class="num" style="font-size:44px">' + h0 + ', ' + (h0 + 100) + ', ' + (h0 + 200) + ', ?</div>', why: 'Each jump adds one hundred. Next is <b>' + (h0 + 300) + '</b>.' }
    ];
    items = items.filter(function (x) { return !x.skip; });
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2c6aad">Mixed review · ' + (i + 1) + ' of 4</p>' }); };
    one();
  } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('I can stretch and squeeze <em>numbers</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Dovid and Zeidy bake together"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your packing slips</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.n + '</b>' + o.slip + '</div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> pick a house number. Stretch it for Abba: hundreds + tens + ones.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/g2m-rugelach-plate.webp','A plate piled with rugelach'],['/pics/g2m-pinwheel-pastries-tray.webp','Rolled pastries on a baking tray'],['/pics/g2m-croissants-baking-tray.webp','Rows of croissants on a baking tray'],['/pics/g2m-cookies-cooling-rack.webp','Cookies cooling on a wire rack']], id: 'g2-pv2', skill: 'I can stretch a number and squeeze it back.', builds: 'Building and reading numbers to 999', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
