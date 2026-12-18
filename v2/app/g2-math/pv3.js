/* v2/app/g2-math/pv3.js: Grade 2 Math, Place Value, Lesson 3 (from 1.0 MATH.PV.L03.01, the boy's third place-value lesson).
   I can compare two 3-digit numbers with <, = and >. Builds on Lessons 1-2 (each digit's place and worth).
   Story: Zeidy loads the van, smallest order first. Which order is bigger? Same order of parts as Lesson 1 (STANDARD.md). */
(function () {
  var R = PV.rnd, P = PV.pick, H = PV.hto;
  var PIC = { scene: '/pics/core-math-ops0502-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', dovid: '/pics/core-f-cast-dovid.webp', chaim: '/pics/core-f-cast-chaim.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var sgn = function (a, b) { return a > b ? '>' : a < b ? '<' : '='; };
  var I = {
    sign: function (a, b, pics) { return { kind: 'sign', a: a, b: b, n: sgn(a, b), pics: pics, short: a + ' ? ' + b }; },
    diffH: function () { var a = R(1, 8) * 100 + R(0, 9) * 10 + R(0, 9), b = (H(a)[0] + R(1, 9 - H(a)[0])) * 100 + R(0, 9) * 10 + R(0, 9); return Math.random() < .5 ? [a, b] : [b, a]; },
    sameH: function () { var h = R(1, 9) * 100, t1 = R(0, 8), t2 = R(t1 + 1, 9), a = h + t1 * 10 + R(0, 9), b = h + t2 * 10 + R(0, 9); return Math.random() < .5 ? [a, b] : [b, a]; },
    sameHT: function () { var h = R(1, 9) * 100 + R(0, 9) * 10, o1 = R(0, 8), a = h + o1, b = h + R(o1 + 1, 9); return Math.random() < .5 ? [a, b] : [b, a]; },
    trap: function () { var h = R(2, 8); var a = (h - 1) * 100 + R(7, 9) * 10 + R(7, 9), b = h * 100 + R(0, 2) * 10 + R(0, 2); return Math.random() < .5 ? [a, b] : [b, a]; },   /* big digits lose to a bigger hundreds */
    decide: function (pr) { var a = pr[0], b = pr[1], x = H(a), y = H(b), i = 0; while (i < 2 && x[i] === y[i]) i++;
      return { kind: 'digits', num: a, right: i, n: PV.PLACE[i], say: 'Compare ' + a + ' and ' + b + '. Which place decides? Tap it in ' + a + '.', short: a + ' and ' + b + ': the deciding place',
        why: 'Go left to right. The first place that is not the same is the <b>' + PV.PLACE[i] + '</b>.' }; },
    rank: function () { var h = R(2, 8) * 100, a = [h + R(10, 49), h + R(50, 99), (h / 100 + P([-1, 1])) * 100 + R(0, 99)]; while (a[1] === a[0]) a[1]++; a.sort(function () { return Math.random() - .5; });
      return { kind: 'rank', nums: a, n: a.slice().sort(function (x, y) { return x - y; }).join(' < '), short: 'Order ' + a.join(', ') }; },
    eq: function () { var n = R(1, 9) * 100 + R(1, 9) * 10 + R(1, 9), a = H(n), m = Math.random() < .5 ? n : (a[1] !== a[2] ? a[0] * 100 + a[2] * 10 + a[1] : n - 10);
      var b = H(m), st = [b[0] * 100, b[1] * 10, b[2]].filter(function (x) { return x; }).join(' + '), it = I.sign(n, m); if (Math.random() < .5) it.lb = st; else { it.a = m; it.b = n; it.n = sgn(m, n); it.la = st; }
      it.short = (it.la || it.a) + ' ? ' + (it.lb || it.b); it.why = st + ' is <b>' + m + '</b>. ' + PV.whyCmp(it.a, it.b); return it; },
    make: function (big) { var d = [R(1, 9), big ? R(0, 9) : 0, R(1, 9)]; while (d[0] === d[1] || d[1] === d[2] || d[0] === d[2]) d = [R(1, 9), big ? R(0, 9) : 0, R(1, 9)]; d.sort(function () { return Math.random() - .5; });
      var s = d.slice().sort(function (x, y) { return y - x; }), n = big ? +s.join('') : (function () { var u = d.slice().sort(function (x, y) { return x - y; }); if (u[0] === 0) { u[0] = u[1]; u[1] = 0; } return +u.join(''); })();
      return { kind: 'make', digits: d, n: n, say: 'Make the <em>' + (big ? 'biggest' : 'smallest') + '</em> number you can.', short: (big ? 'Biggest' : 'Smallest') + ' from ' + d.join(', '),
        why: big ? 'Put the biggest digit in the hundreds. Then the next. <b>' + n + '</b>.' : 'Never 0 first. Smallest other digit, then the 0. <b>' + n + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: compare two orders', n: 4, gen: function (k) { var p = I.diffH(); return k === 2 ? I.decide(P([I.diffH, I.sameH])()) : I.sign(p[0], p[1], k === 0); } },
    { name: 'Level 2: closer orders', n: 4, gen: function (k) { var p = I.sameH(); if (k === 2) return I.eq(); return k === 1 ? I.decide(P([I.sameH, I.sameHT, I.diffH])()) : k === 3 ? I.rank() : I.sign(p[0], p[1]); } },
    { name: 'Level 3: look closely', n: 4, gen: function (k) { if (k === 0) { var p = I.sameHT(); return I.sign(p[0], p[1]); } if (k === 1) { var q = I.trap(); return I.sign(q[0], q[1]); } return k === 2 ? I.make(true) : I.make(false); } }
  ];
  var checkSet = function () { var a = I.diffH(), b = I.sameH(), c = I.trap(); return [I.sign(a[0], a[1]), Math.random() < .4 ? I.eq() : I.sign(b[0], b[1]), I.sign(c[0], c[1]), I.decide(P([I.diffH, I.sameH, I.sameHT])()), I.rank(), I.make(Math.random() < .5)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Load the van', run: function (sc) {
    PV.show(sc, STAGE.say('Which order is <em>bigger</em>?') + '<img src="' + PIC.scene + '" alt="Zeidy packs orders into boxes while the boys watch" style="display:block;max-width:100%;max-height:150px;margin:0 auto 6px;border-radius:12px">' +
      PV.pair([{ text: 'Order 1: <b>298</b>' }, { text: 'Order 2: <b>312</b>' }], 'Dovid says 298 is bigger. It has a 9 and an 8! Is he right?', 'The question'));
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hook2', sec: 'warm', label: 'Load the van', run: function (sc) {
    PV.show(sc, STAGE.say('Look at the boxes. Tap the bigger order.') + '<div class="cmp"><button class="card" data-c="0" style="min-width:0">' + PV.pieces(2, 9, 8, 6) + '<b>298</b></button><span></span><button class="card" data-c="1" style="min-width:0">' + PV.pieces(3, 1, 2, 6) + '<b>312</b></button></div>');
    PV.$$('[data-c]').forEach(function (b) { b.onclick = function () {
      if (b.dataset.c === '0') { b.classList.add('nope'); PV.fb('no', 'Count the boxes. 298 has only 2. 312 has 3!'); return; }
      b.classList.add('pick'); STAGE.burst(b); PV.fb('ok', '3 boxes beat 2 boxes. <b>312 is bigger</b>, even with small digits!'); PV.next(); }; });
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'stretch', n: 476, say: 'Warm-up! Stretch <em>476</em>.', pay: '400 + 70 + 6.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'compare', say: 'Warm-up! Tap the <em>biggest</em> one.', opts: [58, 85, 49], right: 1, why: 'Tens first: 8 tens beat 5 tens and 4 tens. 85 is the biggest.', pay: '8 tens beat 5 tens.' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, a, b, notes, end, lit) {
    var step = 0, x = H(a), y = H(b);
    PV.show(sc, STAGE.say(title) + '<div class="ask2"><div id="wc"></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>');
    var draw = function () { var row = function (v) { return '<div class="chart">' + v.map(function (d, i) { return '<div class="pl' + (step > 0 && lit[step - 1] === i ? ' lit' : '') + '"><small>' + PV.PLACE[i] + '</small><b>' + d + '</b></div>'; }).join('') + '</div>'; };
      PV.$('#wc').innerHTML = '<div class="chartwrap">' + row(x) + row(y) + '</div>'; };
    draw();
    var more = function () { step++; draw(); var li = PV.$$('.steps li')[step - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (step < notes.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn', run: function (sc) {
    worked(sc, 'Watch me compare <em>452</em> and <em>437</em>.', 452, 437, ['Line them up. Hundreds: 4 and 4. Same!', 'Tens: 5 and 3. Different! 5 is more.', 'Stop there. The tens decide.', 'So <b>452 is bigger</b>. Here we do not need the ones.'], '452 > 437', [0, 1, 1, -1]);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the signs', run: function (sc) {
    var seen = {}, lines = { '<': '< means less than. 437 < 452.', '=': '= means the same. 452 = 452.', '>': '> means more than. 452 > 437.' };
    PV.show(sc, STAGE.say('The open side faces the <em>bigger</em> number.') + '<div class="cmp"><b class="num">452</b><div class="signs">' + ['<', '=', '>'].map(function (g) { return '<button class="sg" data-g="' + g + '">' + g + '</button>'; }).join('') + '</div><b class="num">437</b></div><p style="text-align:center;font-size:20px">Tap each sign to hear it.</p>');
    PV.$$('[data-g]').forEach(function (b) { b.onclick = function () { seen[b.dataset.g] = 1; b.classList.add('pick'); PV.info(lines[b.dataset.g]); if (Object.keys(seen).length === 3) { PV.fb('ok', 'The open side faces the bigger number: 452 > 437.'); PV.next(); } }; });
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn', run: function (sc) {
    worked(sc, 'Watch me compare <em>605</em> and <em>650</em>.', 605, 650, ['Hundreds: 6 and 6. Same!', 'Tens: 0 and 5. 5 is more.', 'The 0 means no trays at all.', 'So <b>605 &lt; 650</b>.'], '605 < 650', [0, 1, 1, -1]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'sign', a: 341, b: 329, pics: true, n: '>', say: 'Let\'s compare. Count the trays.', pay: 'Same boxes. 4 trays beat 2: 341 > 329.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same hundreds? Look at the tens.', true];
    PV.ask(sc, I.decide([728, 795]), 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Compare the hundreds. Then the tens.', true];
    PV.ask(sc, { kind: 'who', say: 'Which is bigger? <em>Who\'s right?</em>', show: '<div class="num" style="text-align:center">389 &nbsp;or&nbsp; 412</div>',
      opts: [{ name: 'Eli', say: '389. It has big digits.', pic: PIC.eli }, { name: 'Dovid', say: '412', pic: PIC.dovid }, { name: 'Chaim', say: 'The same. Both have 3 digits.', pic: PIC.chaim }], right: 1,
      why: 'Start with the hundreds: 4 beats 3. <b>412</b> is bigger. Eli looked at the big digits.', pay: 'Dovid looked at the hundreds first.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, I.sign(563, 568), 'learn', PV.go);
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'make', digits: [4, 8, 1], n: 841, say: 'Make the <em>biggest</em>. Biggest digit goes first!', why: 'Biggest first: 8, then 4, then 1. <b>841</b>.', pay: '841: biggest digit in the hundreds.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'make', digits: [5, 0, 2], n: 205, say: 'Make the <em>smallest</em>. Never 0 first!', why: '0 first makes 25, not a 3-digit number. Smallest other digit first: 2, then 0, then 5. <b>205</b>.', pay: '205: the 0 goes in the tens.' }, 'learn', PV.go);
  } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* BIG MOMENT: load the van, smallest order first; then the biggest order from Zeidy's digit cards */
  S.push({ id: 'big', sec: 'build', label: 'Load the van', run: function (sc) {
    var nums = [418, 481, 409, 490, 390], sorted = nums.slice().sort(function (x, y) { return x - y; }), got = [];
    window.__big = { rank: sorted }; STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.zaidy + '" alt="Zeidy">' + STAGE.say('Load the van. <em>Smallest</em> order first!') + '</div>' +
      '<div class="cards">' + nums.map(function (n) { return '<button class="card" data-n="' + n + '" style="min-width:150px">' + PV.pieces(H(n)[0], H(n)[1], H(n)[2], 3) + '<b>' + n + '</b></button>'; }).join('') + '</div>' +
      '<div class="slipline" id="van" style="min-height:90px;background:#f6ead1;border-radius:18px;padding:8px"></div>');
    PV.$$('[data-n]').forEach(function (b) { b.onclick = function () {
      var n = +b.dataset.n, want = sorted[got.length];
      if (n !== want) { STAGE.wrong(b); PV.fb('no', n + ' is not the smallest left. Compare the hundreds first, then the tens.'); return; }
      got.push(n); b.disabled = true; b.classList.add('pick'); STAGE.tone([[500 + got.length * 90, .1, .12, 'sine']]);
      PV.$('#van').innerHTML = '' + got.map(function (x) { return '<span class="sl full" style="display:inline-grid;place-items:center;min-width:110px;padding:0 6px">' + x + '</span>'; }).join('');
      if (got.length === nums.length) { STAGE.right(b); PV.log.product.push({ who: 'Van loaded', slip: got.join(' &lt; ') }); PV.fb('ok', 'Loaded! ' + got.join(' &lt; ')); PV.next(); }
      else PV.info('Good! Which is smallest now?');
    }; });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Load the van', run: function (sc) {
    var it = { kind: 'make', digits: [6, 0, 9], n: 960, say: 'Zeidy\'s big order uses 6, 0, 9. Make the <em>biggest</em>.', why: 'Biggest digit first: 9, then 6, then 0. <b>960</b>.', pay: '960: the biggest order.' };
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'Biggest from 6, 0, 9', slip: '960' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    window.__oops = 0;
    STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.naftali + '" alt="Naftali">' + STAGE.say('Naftali wrote <em>506 &lt; 489</em>. Tap where to look first.') + '</div>' +
      '<div class="digits" id="nc">' + '506'.split('').map(function (c, i) { return '<button class="dg" data-p="' + i + '">' + c + '</button>'; }).join('') + '</div><div class="digits lab"><span>hundreds</span><span>tens</span><span>ones</span></div>');
    PV.$$('[data-p]').forEach(function (p) { p.onclick = function () {
      if (p.dataset.p !== '0') { STAGE.wrong(p); PV.fb('no', 'Always start at the left: the hundreds.'); return; }
      STAGE.right(p); p.classList.add('pick'); PV.fb('ok', 'Yes! 5 hundreds beat 4 hundreds. He looked at the 8 and 9.');
      PV.$$('[data-p]').forEach(function (q) { q.onclick = null; });
      PV.next('Fix it', function () { PV.ask(sc, { kind: 'sign', a: 506, b: 489, n: '>', say: 'Tap the right sign for Naftali.', pay: '506 > 489.' }, 'learn', PV.go); });
    }; });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(1, 9) * 100 + R(1, 9), b = R(1, 9) * 100 + R(1, 9) * 10 + R(1, 9), c = R(2, 8) * 100 + R(1, 9) * 10 + R(1, 9);
    var items = [
      { kind: 'read', n: a, v: H(a), say: 'How many rugelach? Write the number.' },
      { kind: 'stretch', n: b, say: 'Stretch <em>' + b + '</em>.' },
      (function () { var p = I.sameH(); return I.sign(p[0], p[1]); })(),
      I.rank()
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
    PV.show(sc, STAGE.say('I can compare numbers to <em>999</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Zeidy and the boys with the packed orders"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your van</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> find two prices or page numbers. Which is bigger? Say it with "more than".</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/g2m-rugelach-plate.webp','A plate piled with rugelach'],['/pics/g2m-pinwheel-pastries-tray.webp','Rolled pastries on a baking tray'],['/pics/g2m-croissants-baking-tray.webp','Rows of croissants on a baking tray'],['/pics/g2m-cookies-cooling-rack.webp','Cookies cooling on a wire rack']], id: 'g2-pv3', skill: 'I can compare numbers with &lt;, = and &gt;.', builds: 'What each digit is worth', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
