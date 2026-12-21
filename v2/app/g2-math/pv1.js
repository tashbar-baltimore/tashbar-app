/* v2/app/g2-math/pv1.js: Grade 2 Math, Place Value, Lesson 1 (from 1.0 MATH.PV.L03.02, the boy's first place-value lesson).
   I can build and read numbers to 999 with hundreds, tens and ones. Builds on Grade 1 tens and ones (1.0 MATH.PV.L02.01).
   Story: Zeidy packs rugelach for the shul Kiddush. A box holds 100, a tray holds 10.
   Order (docs/v2-gallery/STANDARD.md): hook, review, teach x3, together x4 (one Who's right?), practice ladder 12 in 3 levels,
   the big moment (pack the Kiddush order), What went wrong?, mixed review x4, check 6 (pass 5) with set B, Done. */
(function () {
  var R = PV.rnd, P = PV.pick, H = PV.hto;
  var PIC = { scene: '/pics/core-math-ops0502-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', dovid: '/pics/core-f-cast-dovid.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', chaim: '/pics/core-f-cast-chaim.webp', eli: '/pics/core-f-cast-eli.webp' };
  var noZero = function () { return R(1, 9) * 100 + R(1, 9) * 10 + R(1, 9); };
  var withZero = function () { return P([R(1, 9) * 100 + R(1, 9), R(1, 9) * 100 + R(1, 9) * 10]); };
  var PLACEW = ['hundreds', 'tens', 'ones'];

  /* item makers (each used by the ladder and the check) */
  var I = {
    /* at most 12 pieces to pack from an empty mat (audit 2026-12-20: 989 took 26 taps, a tapping job, not thinking). Same places
       empty or full as the number it was given; the reading questions keep every digit 1-9. */
    build: function (n) { var a = H(n); while (a[0] + a[1] + a[2] > 12) a = a.map(function (d) { return d ? R(1, 9) : 0; }); n = a[0] * 100 + a[1] * 10 + a[2];
      return { kind: 'build', n: n, say: 'Pack <em>' + n + '</em> rugelach.', short: 'Pack ' + n }; },
    read: function (n) { return { kind: 'read', n: n, v: H(n), say: 'How many rugelach? Write the number.', short: PV.nm(0, H(n)[0]) + ', ' + PV.nm(1, H(n)[1]) + ', ' + PV.nm(2, H(n)[2]) }; },
    words: function (n) { return { kind: 'words', n: n, say: 'Write this number.', show: '<div class="words">' + PV.words(n) + '</div>', short: PV.words(n),
      why: (function () { var a = H(n); return 'Hundreds: ' + a[0] + '. Tens: ' + a[1] + '. Ones: ' + a[2] + '. It is <b>' + n + '</b>.'; })() }; },
    order: function (n) {
      var a = H(n), parts = [0, 1, 2].map(function (i) { return PV.pl(a[i], i); });
      var mix = [parts[2], parts[0], parts[1]]; if (Math.random() < .5) mix = [parts[1], parts[2], parts[0]];
      return { kind: 'order', n: n, say: 'Mixed up! Write the number.', show: '<div class="order">' + mix.join('<br>') + '</div>', short: mix.join(', '),
        why: 'Put each part in its own place: ' + PV.pl(a[0], 0) + ', ' + PV.pl(a[1], 1) + ', ' + PV.pl(a[2], 2) + '. It is <b>' + n + '</b>.' };
    },
    trade: function () {
      if (Math.random() < .5) { var t = R(11, 19), o = R(1, 9), n = t * 10 + o;
        return { kind: 'trade', n: n, say: 'Trade first. Then write the number.', show: '<div class="order">' + t + ' tens and ' + o + ' ones</div>', short: t + ' tens and ' + o + ' ones',
          why: t + ' tens is 1 hundred and ' + PV.pl(t - 10, 1) + '. So it is <b>' + n + '</b>.' }; }
      var h = R(1, 8), o2 = R(11, 19), n2 = h * 100 + o2;
      return { kind: 'trade', n: n2, say: 'Trade first. Then write the number.', show: '<div class="order">' + PV.pl(h, 0) + ' and ' + o2 + ' ones</div>', short: PV.pl(h, 0) + ' and ' + o2 + ' ones',
        why: o2 + ' ones is 1 ten and ' + PV.pl(o2 - 10, 2) + '. So it is <b>' + n2 + '</b>.' };
    }
  };

  var LEVELS = [
    { name: 'Level 1: every place has some', n: 4, gen: function (k) { return [I.build, I.read][k % 2](noZero()); } },
    { name: 'Level 2: an empty place gets 0', n: 4, gen: function (k) { return [I.read, I.build, I.words, I.build][k % 4](withZero()); } },
    { name: 'Level 3: mixed up and trades', n: 4, gen: function (k) { return k % 2 ? I.trade() : I.order(P([noZero(), withZero()])); } }
  ];
  var checkSet = function () { return [I.build(noZero()), I.read(noZero()), I.read(withZero()), I.words(withZero()), I.order(withZero()), I.trade()].map(function (x) { delete x.counts; return x; }); };

  var S = [];
  /* 1. HOOK */
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s Kiddush', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy packs rugelach for the Kiddush.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Zeidy puts rugelach from a tray into small boxes while the boys watch"><div class="side">' +
      '<p>The shul needs <b>hundreds</b> of rugelach!</p><p>Zeidy packs them fast.</p><p>How? Let\'s find out.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hook2', sec: 'warm', label: 'Zeidy\'s Kiddush', run: function (sc) {
    var n = 0;
    var draw = function () {
      var trays = ''; for (var i = n; i < 10; i++) trays += '<button data-t aria-label="tray of 10"><i class="pc-t"></i></button>';
      var box = '<div style="--u:12px;position:relative;width:123px;height:123px;border:3px dashed #8a4f12;border-radius:4px;display:flex;align-items:stretch">';
      for (var j = 0; j < n; j++) box += '<i class="pc-t" style="--u:12px;border-radius:0"></i>';
      box += '</div>';
      $('#w').innerHTML = '<div class="big3" style="align-items:center;gap:40px"><div class="pcs" style="--u:12px"><div class="grp" style="max-width:none;gap:6px">' + trays + '</div></div><div style="text-align:center">' + box + '<p style="font-size:22px;margin:6px 0 0"><b>' + n + '</b> trays in the box</p></div></div>';
      PV.$$('[data-t]').forEach(function (b) { b.onclick = function () { n++; STAGE.tone([[500 + n * 40, .08, .1, 'sine']]); draw(); if (n === 10) { STAGE.burst(PV.$('#w')); PV.fb('ok', '10 trays fill one box. <b>10 tens = 100!</b>'); PV.next(); } }; });
    };
    var $ = PV.$;
    PV.show(sc, STAGE.say('A tray holds <em>10</em>. Tap each tray into the box.') + '<div id="w"></div>');
    draw();
  } });
  /* 2. REVIEW (Grade 1: tens and ones) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'build', n: 34, bins: [0, 1, 1], say: 'Warm-up! Pack <em>34</em> with trays and ones.', pay: '3 tens and 4 ones.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'read', n: 52, v: [0, 5, 2], places: 2, say: 'How many rugelach here?', pay: '5 tens and 2 ones is 52.' }, 'learn', PV.go);
  } });
  /* 3. TEACH (I do) */
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn', run: function (sc) {
    var seen = {}, lines = ['A box holds 100.', 'A tray holds 10.', 'This is one rugelach.'];
    PV.show(sc, STAGE.say('Tap each one to meet it.') + '<div class="big3">' +
      '<button data-m="0"><i class="pc-h" style="--u:13px"></i><b>100</b><small>box · hundred</small></button>' +
      '<button data-m="1"><i class="pc-t" style="--u:13px"></i><b>10</b><small>tray · ten</small></button>' +
      '<button data-m="2"><i class="pc-o" style="--u:13px"></i><b>1</b><small>one</small></button></div>');
    PV.$$('[data-m]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.m; seen[i] = 1; b.classList.add('seen'); PV.info(lines[i]); if (Object.keys(seen).length === 3) { PV.fb('ok', '10 ones make a tray. 10 trays make a box.'); PV.next(); } }; });
  } });
  var worked = function (sc, n, notes, last, head) {
    var a = H(n), step = 0;
    PV.show(sc, STAGE.say(head || 'Watch me write <em>how many</em>.') + '<div class="ask2"><div class="picbox">' + PV.pieces(a[0], a[1], a[2], 9) + '</div><div><div id="w"></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div></div>');
    var w = PV.$('#w'), d = ['', '', ''];
    var draw = function () { w.innerHTML = '<div class="chart">' + PLACEW.map(function (p, i) { return '<div class="pl' + (i === step - 1 && step <= 3 ? ' lit' : '') + '"><small>' + p + '</small><b>' + d[i] + '</b></div>'; }).join('') + '</div>'; };
    draw();
    var more = function () {
      if (step < 3) d[step] = String(a[step]);
      step++; draw(); var li = PV.$$('.steps li')[step - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (step < notes.length) PV.next('Show me', more); else { PV.fb('ok', last, false); PV.next(); }
    };
    PV.next('Show me', more);
  };
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn', run: function (sc) {
    worked(sc, 243, ['2 boxes: write <b>2</b> in hundreds.', '4 trays: write <b>4</b> in tens.', '3 ones: write <b>3</b> in ones.', 'One digit in each place: <b>243</b>.'], 'Two hundred forty-three.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn', run: function (sc) {
    worked(sc, 305, ['3 boxes: write <b>3</b> in hundreds.', 'No trays! Write <b>0</b> in tens.', '5 ones: write <b>5</b> in ones.', 'The 0 holds the place. Without the 0 it says 35, not 305.'], 'Three hundred five: <b>305</b>.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: words', run: function (sc) {
    worked(sc, 406, ['<b>Four hundred</b>: write <b>4</b> in hundreds.', 'No tens word! Write <b>0</b> in tens.', '<b>Six</b>: write <b>6</b> in ones.', 'Four hundred six is <b>406</b>.'], 'Read the words. Write each place.', 'Watch me write <em>four hundred six</em>.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: trade', run: function (sc) {
    var step = 0, st = [[0, 12, 3], [0, 12, 3], [1, 2, 3], [1, 2, 3]];
    var notes = ['12 trays! Too many for one place.', 'Take 10 trays. Trade them for <b>1 box</b>.', 'Now: 1 box, 2 trays, 3 ones.', 'That is <b>123</b>. 10 trays make 1 box.'];
    PV.show(sc, STAGE.say('Watch me <em>trade</em> 10 trays.') + '<div class="ask2"><div class="picbox" id="tp"></div><div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div></div>');
    var draw = function () { var v = st[Math.min(step, 3)]; PV.$('#tp').innerHTML = PV.pieces(v[0], v[1], v[2], 9); };
    draw();
    var more = function () { step++; draw(); var li = PV.$$('.steps li')[step - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); } if (step === 2) STAGE.tone([[700, .08], [940, .12]]);
      if (step < notes.length) PV.next('Show me', more); else { PV.fb('ok', '10 ones make a tray. 10 trays make a box.', false); PV.next(); } };
    PV.next('Show me', more);
  } });
  /* 4. TOGETHER (we do), hints fade: counts + glowing places, then glowing places, then nothing */
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'build', n: 132, counts: true, hint: true, say: 'Let\'s pack <em>132</em>. The glow shows where.', pay: '1 box, 3 trays, 2 ones.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each box is 100. Each tray is 10. Each one is 1.', true];
    PV.ask(sc, { kind: 'read', n: 416, v: [4, 1, 6], say: 'Count the boxes first. Then trays, then ones.', pay: '4 hundreds, 1 ten, 6 ones.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count each kind. Then read the number.', true];
    PV.ask(sc, { kind: 'who', say: 'Zeidy packed this. <em>Who\'s right?</em>', show: '<div class="picbox" style="min-height:0">' + PV.pieces(5, 0, 7, 8) + '</div>',
      opts: [{ name: 'Dovid', say: '57', pic: PIC.dovid }, { name: 'Avi', say: '507', pic: PIC.avi }, { name: 'Eli', say: '570', pic: PIC.eli }], right: 1,
      why: 'Count the boxes: 5 hundreds. 57 is too small. No trays? Write 0: <b>507</b>. Eli put the 0 in the ones.', pay: 'Avi kept the 0 in the tens place: 507.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together: trade', run: function (sc) {
    PV.ask(sc, { kind: 'build', n: 134, start: [0, 13, 4], say: 'Zeidy has 13 trays. Trade, then check.', pay: '13 trays = 1 box and 3 trays: 134.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'build', n: 260, say: 'Your turn. Pack <em>260</em>. Boxes first!', pay: 'No ones. The 0 says so.' }, 'learn', PV.go);
  } });
  /* 5. PRACTICE LADDER (12 in 3 levels) */
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* 6. THE BIG MOMENT: pack the Kiddush order (a wrong pack shows what the shul would get) */
  /* five orders that differ: every place, a 0 in the middle, 16 trays to trade, no hundreds, 13 ones to trade */
  var ORDERS = [{ who: 'Rabbi Weiss\'s shul', n: 214 }, { who: 'The Levi bris', n: 403 }, { who: 'Shua\'s bar mitzvah', n: 160, start: [0, 16, 0] }, { who: 'The Kollel', n: 58 }, { who: 'The school', n: 323, start: [3, 1, 13] }];
  var oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Pack the order', run: function bigRun(sc) {
    var o = ORDERS[oi]; window.__big = o; STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.zaidy + '" alt="Zeidy">' + STAGE.say(oi === 2 ? 'Zeidy has <em>16 trays</em>. Pack them with the fewest pieces.' : oi === 4 ? 'Zeidy has <em>13 ones</em> out. Use the fewest pieces.' : 'Order ' + (oi + 1) + ' of ' + ORDERS.length + '. Pack it!') + '</div>' +
      '<p><span class="slip">' + o.who + ': <b>' + o.n + '</b> rugelach</span></p><div id="w"></div>');
    PV.mat(PV.$('#w'), { trade: true, start: o.start, check: 'Send it' }, function (v, el) {
      var val = v[0] * 100 + v[1] * 10 + v[2];
      if (val !== o.n) { STAGE.wrong(el); PV.fb('no', '<span style="display:inline-block;vertical-align:middle">' + PV.pieces(v[0], v[1], v[2], 4) + '</span> The van gets <b>' + val + '</b>. ' + o.who + ' needs ' + o.n + '! ' + PV.whyMat(o.n, v) + ' Fix it.'); return; }
      if (v[1] > 9 || v[2] > 9) { PV.info('Right amount! Too many pieces. Trade 10 for 1.'); return; }
      STAGE.right(el); PV.log.product.push(o); PV.fb('ok', 'Sent! ' + PV.nm(0, v[0]) + ', ' + PV.nm(1, v[1]) + ', ' + PV.nm(2, v[2]) + '.'); PV.lock();
      PV.next(oi < ORDERS.length - 1 ? 'Next order' : 'Next', function () { oi++; if (oi < ORDERS.length) bigRun(sc); else PV.go(); });
    });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Pack the order', run: function (sc) {
    PV.ask(sc, { kind: 'read', n: 777, v: [7, 7, 7], u: 7, say: 'The first three orders together. How many?', pay: '777 rugelach for the Kiddush. Wow!' }, 'learn', PV.go);
  } });
  /* 7. WHAT WENT WRONG? */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    window.__oops = 1;
    STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.naftali + '" alt="Naftali">' + STAGE.say('Naftali wrote <em>46</em>. <em>What went wrong?</em> Tap it.') + '</div>' +
      '<div class="ask2"><div class="picbox">' + PV.pieces(4, 0, 6, 9) + '</div><div><div class="chart" id="nc">' +
      '<div class="pl" data-p="0"><small>hundreds</small><b></b></div><div class="pl" data-p="1"><small>tens</small><b>4</b></div><div class="pl" data-p="2"><small>ones</small><b>6</b></div></div><div id="w"></div></div></div>');
    PV.$$('#nc .pl').forEach(function (p) { p.onclick = function () {
      if (p.dataset.p === '2') { STAGE.wrong(p); PV.fb('no', 'The 6 ones are right. Look at the boxes and trays.'); return; }
      STAGE.right(p); p.classList.add('bad'); PV.fb('ok', p.dataset.p === '1' ? 'Yes! There are no trays. The 4 boxes are hundreds!' : 'Yes! The hundreds are empty, but there are 4 boxes!');
      PV.$$('#nc .pl').forEach(function (q) { q.onclick = null; });
      PV.next('Fix it', function () { PV.ask(sc, { kind: 'read', n: 406, v: [4, 0, 6], say: 'Write Naftali\'s number the right way.', pay: '406: the 0 holds the tens place.' }, 'learn', PV.go); });
    }; });
  } });
  /* 8. MIXED REVIEW (earlier skills) */
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(2, 8), b = R(1, 9); if (a === b) b = (b % 9) + 1; var big = a * 10 + b, small = b * 10 + a, least = Math.min(a, b) * 11; var s0 = R(2, 8) * 100 + R(1, 5) * 10;
    var n10 = R(2, 8) * 10 + R(1, 9);
    var items = [
      { kind: 'more10', n: n10 + 10, places: 2, say: 'What is <em>10 more</em> than ' + n10 + '?', show: '<div class="num">' + n10 + ' + 10</div>', why: '10 more: the tens go up by 1. It is <b>' + (n10 + 10) + '</b>.' },
      { kind: 'compare', say: 'Tap the <em>biggest</em> number.', opts: [big, small, least].sort(function () { return Math.random() - .5; }), why: 'Look at the tens first. ' + Math.max(big, small) + ' has the most tens.' },
      { kind: 'count10', n: s0 + 30, say: 'Count by tens. What comes next?', show: '<div class="num" style="font-size:44px">' + s0 + ', ' + (s0 + 10) + ', ' + (s0 + 20) + ', ?</div>', why: 'Each jump adds one ten. Next is <b>' + (s0 + 30) + '</b>.' },
      I.build(withZero())
    ];
    items[1].right = items[1].opts.indexOf(Math.max.apply(null, items[1].opts));
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2c6aad">Mixed review · ' + (i + 1) + ' of 4</p>' }); };
    one();
  } });
  /* 9. CHECK (no hints) */
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  /* 10. DONE */
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    var tot = PV.log.product.reduce(function (s, o) { return s + o.n; }, 0);
    PV.show(sc, STAGE.say('I can build and read numbers to <em>999</em>!') + '<div class="donepic"><img src="' + PIC.scene + '" alt="Zeidy and the boys pack the rugelach"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your Kiddush order</b></p><div class="product">' +
      PV.log.product.map(function (o) { var a = H(o.n); return '<div class="slip">' + o.who + '<b>' + o.n + '</b>' + PV.pieces(a[0], a[1], a[2], 4) + '</div>'; }).join('') +
      (tot <= 999 ? '<div class="slip">In all<b>' + tot + '</b>rugelach packed</div>' : '') + '</div>' +   /* never a number past 999 in a lesson to 999 (J2 fresh review) */
      '<div class="home"><b>At home:</b> find a number on a box. Tell Abba its hundreds, tens and ones.</div>');
    window.__pv.done = true;
  } });
  S.forEach(function (s, i) { s.i = i; });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/g2m-rugelach-plate.webp','A plate piled with rugelach'],['/pics/g2m-pinwheel-pastries-tray.webp','Rolled pastries on a baking tray'],['/pics/g2m-croissants-baking-tray.webp','Rows of croissants on a baking tray'],['/pics/g2m-cookies-cooling-rack.webp','Cookies cooling on a wire rack']], id: 'g2-pv1', skill: 'I can build and read numbers to 999.', builds: 'Tens and ones (Grade 1)', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
