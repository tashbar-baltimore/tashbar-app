/* v2/app/g3-math/est2.js: Grade 3 Math, Unit 2, Lesson 9, from 1.0 MATH.OPS.L04.03 ("Estimate first: is the answer about right?").
   I can estimate a sum or difference and tell if an answer is reasonable. Builds on est1 (round to the nearest 10 and 100).
   Story: Rabbi Toledano's case file of tzedakah slips. He rounds each number on the line, builds the estimate on the place-value mat, and finds the slips to count again.
   Scene (S1, seat L23-G3 2026-12-22): the class tzedakah box (fresh review l23g3: the marble picture did not match the story); the rounding line lies on the table in the picture; he builds estimates on the mat and finds slips to count again; each first-try right answer puts a coin on the bookshelf.
   Big moment: build the estimate for three slips; a wrong build shows what he built. Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/math-ops-class-pushka.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var r10 = function (v) { return Math.floor(v / 10) * 10 + (v % 10 >= 5 ? 10 : 0); }, r100 = function (v) { return Math.floor(v / 100) * 100 + (v % 100 >= 50 ? 100 : 0); };
  var big = function (v) { return v >= 1000 ? Math.floor(v / 1000) + ',' + String(v % 1000).padStart(3, '0') : String(v); };
  /* a slip: hundreds (h) or tens; sums stay under 1,000 so the mat can hold them */
  /* a wrong slip is 300 or more from the estimate; a right one is always within 100 (each number moves at most 50 when rounded) */
  var far = function (s) { var d = PV.pick([300, 400]) + R(1, 9) * 10, sg = s.est - d > 0 && R(0, 1) ? -1 : 1; return s.est + sg * d; };
  var slip = function (h, op) {
    op = op || PV.pick(['+', '−']); var rd = h ? r100 : r10, a, b, g = 0;
    do { if (h) { a = R(120, 680); b = R(110, 480); } else { a = R(21, 89); b = R(12, 79); }
      if (op === '−' && b > a) { var t = a; a = b; b = t; }
      if (h ? a % 100 === 50 || b % 100 === 50 : a % 10 === 5 || b % 10 === 5) continue;
      var ra = rd(a), rb = rd(b), est = op === '+' ? ra + rb : ra - rb;
      if (est > 0 && est <= 900 && (op === '+' || rb > 0)) break; } while (++g < 80);
    return { a: a, b: b, op: op, ra: ra, rb: rb, est: est, exact: op === '+' ? a + b : a - b, h: !!h, unit: h ? 'hundred' : 'ten' };
  };
  var txt = function (s) { return s.a + ' ' + s.op + ' ' + s.b; };
  var why = function (s) { return s.a + ' → ' + s.ra + '. ' + s.b + ' → ' + s.rb + '. ' + s.ra + ' ' + s.op + ' ' + s.rb + ' = <b>' + s.est + '</b>.'; };
  var I = {
    build: function (s) { s = s || slip(R(0, 1)); return { kind: 'build', n: s.est, est: true, bins: [1, 1, 0], say: 'Round to the nearest ' + s.unit + '. Estimate ' + txt(s) + '. Build it.', short: 'est ' + txt(s),
      show: '<div class="num" style="text-align:center;font-size:20px;color:#7a5a2a">Round each to the nearest ' + s.unit + '.</div>', why: why(s) }; },
    pad: function (s) { s = s || slip(1); return { kind: 'pad', n: s.est, say: 'Round to the nearest ' + s.unit + '. About how much is ' + txt(s) + '?', short: 'about ' + txt(s),
      show: '<div class="num" style="text-align:center">' + txt(s) + ' ≈ <span style="color:#e0452b">?</span></div>', why: why(s) }; },
    one: function (s) { s = s || slip(1); var v = s.a, lo = Math.floor(v / 100) * 100; return { kind: 'round', act: true, box: [19, 72, 77, 99], v: v, lo: s.h ? lo : Math.floor(v / 10) * 10, st: s.h ? 10 : 1, n: s.ra, nop: true,
      say: 'Slip: ' + txt(s) + '. Round ' + v + ' to the nearest ' + s.unit + '.', short: 'round ' + v, why: v + ' rounds to <b>' + s.ra + '</b>.' }; },
    reas: function () { var s = slip(1), off = R(0, 1), ans = off ? far(s) : s.exact;
      return { kind: 'pick', say: 'A slip says ' + txt(s) + ' = ' + big(ans) + '. Reasonable?', show: '<div class="num" style="text-align:center">' + txt(s) + ' = ' + big(ans) + '</div>',
        opts: ['Reasonable: it is close', 'Not reasonable: too big', 'Not reasonable: too small'], keep: true, right: !off ? 0 : (ans > s.est ? 1 : 2), n: !off ? 'reasonable' : (ans > s.est ? 'too big' : 'too small'), short: 'reas ' + txt(s),
        why: 'Estimate: ' + s.ra + ' ' + s.op + ' ' + s.rb + ' = ' + s.est + '. ' + big(ans) + ' is ' + (off ? 'hundreds ' + (ans > s.est ? 'more' : 'less') + ': <b>too ' + (ans > s.est ? 'big' : 'small') + '</b>. Count again.' : 'within 100: <b>reasonable</b>.') }; },
    again: function () { var cards = [], find = [];
      for (var i = 0; i < 6; i++) { var s = slip(1, i % 2 ? '−' : '+'), off = i % 3 === 0 || i === 4, ans = off ? far(s) : s.exact, c = txt(s) + ' = ' + big(ans);
        cards.push(c); if (off) find.push(c); }
      return { kind: 'findall', cards: cards.sort(function () { return Math.random() - .5; }), find: find, say: 'Which slips must be counted again?', short: 'count again',
        why: 'Estimate each one. Far from the estimate: <b>count again</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: round, then build', n: 4, gen: function (k) { return [function () { return I.one(); }, function () { return I.build(slip(0, '+')); }, function () { return I.one(slip(1)); }, function () { return I.build(slip(1, '+')); }][k](); } },
    { name: 'Level 2: take away, too', n: 4, gen: function (k) { return [function () { return I.build(slip(1, '−')); }, function () { return I.build(slip(1, '+')); }, function () { return I.build(slip(0, '−')); }, function () { return I.pad(); }][k](); } },
    { name: 'Level 3: is it reasonable?', n: 4, gen: function (k) { return [I.reas, I.again, function () { return I.build(slip(1, '−')); }, I.reas][k](); } }
  ];
  var checkSet = function () { return [I.build(slip(1, '+')), I.reas(), I.build(slip(0, '+')), I.build(slip(1, '−')), I.one(), I.pad(slip(0, '−'))]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'A quick guess', run: function (sc) {
    PV.show(sc, STAGE.say('Dovid added <em>296 + 412</em>.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Rabbi Toledano holds the class tzedakah box while boys drop in coins"><div class="side">' +
      '<p>He got 1,008.</p><p>296 is about 300.</p><p>412 is about 400.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'A quick guess', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Is 1,008 about right?', show: '<div class="num" style="text-align:center">296 + 412 = 1,008 ?</div>', opts: ['Too big', 'About right', 'Too small'], right: 0, n: 'too big',
      why: '300 + 400 = 700. 1,008 is <b>too big</b>.', pay: 'Too big! About 700.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'round', v: 67, lo: 60, st: 1, n: 70, nop: true, say: 'Warm-up! Round 67 to the nearest ten.', why: '67 is 3 from 70: <b>70</b>.', pay: '70!' }; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 800, say: 'Warm-up! What is 300 + 500?', show: '<div class="num" style="text-align:center">300 + 500 = <span style="color:#e0452b">?</span></div>', why: '3 hundreds + 5 hundreds = <b>800</b>.', pay: '800!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: estimate', run: function (sc) {
    worked(sc, '<em>Estimate</em>: round each, then add.', '<div class="num" style="text-align:center">47 + 38</div>',
      ['47 rounds to 50.', '38 rounds to 40.', '50 + 40 = 90.', 'The answer is about 90.'], '47 + 38 is about 90.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: take away', run: function (sc) {
    worked(sc, 'Take away works the <em>same way</em>.', '<div class="num" style="text-align:center">538 − 207</div>',
      ['538 rounds to 500.', '207 rounds to 200.', '500 − 200 = 300.', 'The answer is about 300.'], '538 − 207 is about 300.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: reasonable', run: function (sc) {
    worked(sc, 'Is it <em>reasonable</em>?', '<div class="num" style="text-align:center">312 + 489 = 801 ?</div>',
      ['312 is about 300.', '489 is about 500.', 'Estimate: 800.', '801 is close. Reasonable!'], 'Hundreds away from the estimate? Count again.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Round each one. Then build both.', false];
    var it = I.build({ a: 312, b: 489, op: '+', ra: 300, rb: 500, est: 800, unit: 'hundred' }); it.pay = 'About 800!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Round 47 first.', true];
    PV.ask(sc, { kind: 'who', say: 'Estimate 47 + 38. Who\'s right?', show: '<div class="num" style="text-align:center">47 + 38</div>',
      opts: [{ name: 'Avi', say: '90: 50 + 40', pic: PIC.avi }, { name: 'Naftali', say: '80: 40 + 40', pic: PIC.naftali }, { name: 'Eli', say: '100: 50 + 50', pic: PIC.eli }], right: 0,
      why: '47 rounds up to 50. 50 + 40 = <b>90</b>. Naftali rounded 47 down. Eli rounded 38 to 50.', pay: 'Avi rounded 47 up!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Estimate first. Is it close?', true]; PV.ask(sc, I.reas(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Round each to the nearest hundred.', true]; PV.ask(sc, I.build(slip(1, '−')), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: Rabbi Toledano's case file; build the estimate for each slip on the mat */
  var CASE = [{ a: 296, b: 412, op: '+', ra: 300, rb: 400, est: 700, unit: 'hundred' }, { a: 675, b: 219, op: '+', ra: 700, rb: 200, est: 900, unit: 'hundred' }, { a: 538, b: 207, op: '−', ra: 500, rb: 200, est: 300, unit: 'hundred' }, { a: 452, b: 386, op: '−', ra: 500, rb: 400, est: 100, unit: 'hundred' }], ci = 0;
  S.push({ id: 'big', sec: 'build', label: 'The case file', run: function bigRun(sc) {
    var s = CASE[ci]; window.__big = { ask: true }; STAGE.item();
    var it = I.build(s); it.say = 'Slip ' + (ci + 1) + ': ' + txt(s) + '. Round to the nearest ' + s.unit + '. Build it.'; it.pay = 'About ' + s.est + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Slip ' + (ci + 1), slip: txt(s) + ' ≈ ' + s.est }); ci++; if (ci < CASE.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="The class tzedakah box" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Rabbi Toledano\'s tzedakah slips. Estimate each one.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'The case file', run: function (sc) {
    var it = I.again(); it.pay = 'Caught them all!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'Count again', slip: it.find.length + ' slips' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Chaim estimated 538 − 207 as 400. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.chaim + '" alt="Chaim" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">538 − 207 ≈ 400 ?</div></div>',
      opts: ['538 rounds to 500, not 600.', 'He should add, not take away.', '207 rounds to 300, not 200.'], right: 0, n: '500',
      why: 'The tens digit of 538 is 3: round down to 500. 500 − 200 = 300.', pay: 'Round down to 500!' }, 'learn', function () {
      var it = I.build({ a: 538, b: 207, op: '−', ra: 500, rb: 200, est: 300, unit: 'hundred' }); it.say = 'Fix it. Round to the nearest hundred. Build it.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'round', v: 342, lo: 300, st: 10, n: 300, nop: true, say: 'Round 342 to the nearest hundred.', why: 'Tens digit 4: round down to <b>300</b>.' },
      { kind: 'pad', n: 240, say: 'What is 8 × 30?', show: '<div class="num" style="text-align:center">8 × 30 = <span style="color:#e0452b">?</span></div>', why: '8 × 3 = 24. 24 tens = <b>240</b>.' },
      { kind: 'pad', n: 7, say: 'What is 42 ÷ 6?', show: '<div class="num" style="text-align:center">42 ÷ 6 = <span style="color:#e0452b">?</span></div>', why: '6 × 7 = 42: <b>7</b>.' },
      { kind: 'pad', n: 54, say: 'What is 9 × 6?', show: '<div class="num" style="text-align:center">9 × 6 = <span style="color:#e0452b">?</span></div>', why: '60 − 6 = <b>54</b>.' },
      I.pad()   /* today's skill in the mixed review (MISTAKES 7) */
    ];
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2e7a3c">Mixed review<span class="lvl">' + (i + 1) + ' of ' + items.length + '</span></p>' }); };
    one();
  } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('1,008? Too big! An <em>estimate</em> catches it.') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Rabbi Toledano holds the class tzedakah box while boys drop in coins"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your case file</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> at the store, estimate two prices. About how much together?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: 'Rabbi Toledano holds the class tzedakah box while boys drop in coins',
    grows: { drawn: true },   /* every first-try right answer puts a coin on the top of the bookshelf (drawn below) */
    draw: function (grew) { var k = Math.min(20, STAGE.state ? STAGE.state().filled : 0), h = '', C = ['#2c6aad', '#c0392b', '#2e7a3c', '#d4a017', '#7d3c98'];
      for (var i = 0; i < k; i++) { var row = Math.floor(i / 10), x = 31 + (i % 10) * 1.9 + row * .95, y = 4 + row * 2.6;
        h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="left:' + x + '%;top:' + y + '%;width:1.8%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;' +
          'background:radial-gradient(circle at 35% 30%,#fff 0 10%,#c9ccd1 30%,#8d9096 90%);border:1px solid #5d6066"></span>'; }
      return h; } }, photos: [['/pics/dollar-bills-and-coins.webp', 'Dollar bills and coins']], id: 'g3-est2', skill: 'I can estimate a sum or difference and check if it is reasonable.', builds: 'Rounding to the nearest 10 and 100', grower: { label: 'Slips checked', slots: 40 }, screens: S }); });
})();
