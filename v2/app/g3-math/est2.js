/* v2/app/g3-math/est2.js: Grade 3 Math, Unit 2, Lesson 9, from 1.0 MATH.OPS.L04.03 ("Estimate first: is the answer about right?").
   I can estimate a sum or difference and tell if an answer makes sense. Builds on est1 (round to the nearest 10 and 100).
   Story: Rabbi Toledano's case file of tzedakah slips. He rounds each number on the line, builds the estimate on the place-value mat, and finds the slips to count again.
   Scene (S1, seat L23-G3 2026-12-22): the class tzedakah box (fresh review l23g3: the marble picture did not match the story); the rounding line lies on the table in the picture; he builds estimates on the mat and finds slips to count again; each first-try right answer puts a coin on the bookshelf.
   Big moment: build the estimate for three slips; a wrong build shows what he built. Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd;
  /* review 4: the mat's flats stacked past 768 px at 1366; smaller pieces on this page only, so Watch me and Your turn stay in sight */
  document.head.insertAdjacentHTML('beforeend', '<style>.col .grp{--u:5px}.fagrid .facard{font-size:22px;padding:12px 12px}.cols{min-height:170px}.bin{min-height:0;padding:4px 8px}.bin small{display:none}.num{font-size:46px}.cards.who .card b{font-size:26px;line-height:1.2}.cards.who .card img{width:110px;height:110px}</style>');   /* review 8: the mat fits at 768 with Check in view; the hundred and ten pieces keep only their number (no box, tray) */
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
      if (est > 0 && est <= 900 && (op === '+' || (rb > 0 && 2 * (a - b) >= est && (!h || est >= 200)))) break;   /* review 9: a take-away answer is never under half its estimate (280 − 232 = 48 next to 100 does not look close) */ } while (++g < 80);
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
      say: txt(s) + '. Round ' + v + ' to the nearest ' + s.unit + '.', short: 'round ' + v, why: v + ' rounds to <b>' + s.ra + '</b>.' }; },
    reas: function () { var s = slip(1), off = R(0, 1), ans = off ? far(s) : s.exact;
      /* review 5: he builds the estimate first, then says if the answer is close to it */
      var pk = { kind: 'pick', say: 'Sam got ' + big(ans) + '. Is it close to your estimate?', show: '<div class="num" style="text-align:center">' + txt(s) + ' = ' + big(ans) + '</div>',
        opts: ['Close: it makes sense', 'Too big: count again', 'Too small: count again'], keep: true, right: !off ? 0 : (ans > s.est ? 1 : 2), n: !off ? 'close' : (ans > s.est ? 'too big' : 'too small'), short: 'reas ' + txt(s),
        why: 'Estimate: ' + s.ra + ' ' + s.op + ' ' + s.rb + ' = ' + s.est + '. ' + big(ans) + ' is ' + (off ? 'hundreds ' + (ans > s.est ? 'more' : 'less') + ': <b>too ' + (ans > s.est ? 'big' : 'small') + '</b>. Count again.' : 'within 100 of it: <b>close, it makes sense</b>.') };
      return { kind: 'build', act: true, n: s.est, est: true, bins: [1, 1, 0], then: pk, say: 'Sam wrote ' + txt(s) + ' = ' + big(ans) + '. First build your estimate.', short: 'reas ' + txt(s),
        show: '<div class="num" style="text-align:center;font-size:20px;color:#7a5a2a">Round each to the nearest hundred.</div>', why: why(s) }; },
    again: function () { var cards = [], find = [];
      for (var i = 0; i < 6; i++) { var s = slip(1, i % 2 ? '−' : '+'), off = i % 3 === 0 || i === 4, ans = off ? far(s) : s.exact, c = txt(s) + ' = ' + big(ans);
        cards.push(c); if (off) find.push(c); }
      return { kind: 'findall', cards: cards.sort(function () { return Math.random() - .5; }), find: find, say: 'Which answers are too far from the estimate? Tap them.', short: 'count again',
        why: 'Estimate each one. Far from the estimate: <b>count again</b>.' }; }
  };
  var KEPT = PV.keep(I, function (it) { return typeof it.n === 'number' && it.kind !== 'pick' ? PV.fmt(it.n) : null; });   /* the grower shows what he made */
  var LEVELS = [
    { name: 'Level 1: round, then build', n: 2, gen: function (k) { return [function () { return I.one(); }, function () { return I.build(slip(0, '+')); }, function () { return I.one(slip(1)); }, function () { return I.build(slip(1, '+')); }][k](); } },
    { name: 'Level 2: take away, too', n: 2, gen: function (k) { return [function () { return I.build(slip(1, '−')); }, function () { return I.build(slip(1, '+')); }, function () { return I.build(slip(0, '−')); }, function () { return I.pad(); }][k](); } },
    { name: 'Level 3: does it make sense?', n: 2, gen: function (k) { return [I.reas, I.again, function () { return I.build(slip(1, '−')); }, I.reas][k](); } }
  ];
  var checkSet = function () { return [I.build(slip(1, '+')), I.reas(), I.build(slip(0, '+')), I.build(slip(1, '−')), I.one(), I.pad(slip(0, '−'))]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'A quick guess', run: function (sc) {
    PV.show(sc, STAGE.say('Sam added <em>296 + 412</em>.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Rabbi Toledano holds the class tzedakah box while boys drop in coins"><div class="side">' +
      '<p>He got 1,008.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'A quick guess', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Sam got 1,008. Is it about right?', show: '<div class="num" style="text-align:center">296 + 412 = 1,008 ?</div>', opts: ['Too big', 'About right', 'Too small'], right: 0, n: 'too big',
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
  /* TEACH (1b, review l23g3-s1-fresh3): Watch me plays the way on the picture (PV.playDemo), then Together right after */
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: estimate', run: function (sc) {
    PV.playDemo(sc, 'Estimate <em>47 + 38</em>.', I.build({ a: 47, b: 38, op: '+', ra: 50, rb: 40, est: 90, exact: 85, unit: 'ten' }), [
      { line: '47 rounds to 50. I put 5 tens.', sel: '[data-add="1"]', times: 5 },
      { line: '38 rounds to 40. I put 4 more tens.', sel: '[data-add="1"]', times: 4 },
      { line: '9 tens. 47 + 38 is about <b>90</b>.', wait: 1800 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Round each one. Then build both.', false];
    var it = I.build({ a: 286, b: 413, op: '+', ra: 300, rb: 400, est: 700, unit: 'hundred' }); it.pay = 'About 700!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Round 47 first.', true];
    PV.ask(sc, { kind: 'who', say: 'Estimate 47 + 38. Who\'s right?', show: '<div class="num" style="text-align:center">47 + 38</div>',
      opts: [{ name: 'Avi', say: '90: 50 + 40', pic: PIC.avi }, { name: 'Naftali', say: '80: 40 + 40', pic: PIC.naftali }, { name: 'Eli', say: '100: 50 + 50', pic: PIC.eli }], right: 0,
      why: '47 rounds up to 50. 50 + 40 = <b>90</b>. Naftali rounded 47 down. Eli rounded 38 to 50.', pay: 'Avi rounded 47 up!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: take away', run: function (sc) {
    PV.playDemo(sc, 'Estimate <em>538 − 207</em>.', I.build({ a: 538, b: 207, op: '−', ra: 500, rb: 200, est: 300, exact: 331, unit: 'hundred' }), [
      { line: '538 rounds to 500. I put 5 hundreds.', sel: '[data-add="0"]', times: 5 },
      { line: '207 rounds to 200. I take 2 hundreds away.', sel: '[data-rm="0"]', times: 2 },
      { line: '538 − 207 is about <b>300</b>.', wait: 1800 }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Round each to the nearest hundred.', true]; PV.ask(sc, I.build(slip(1, '−')), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: is it close?', run: function (sc) {
    PV.playDemo(sc, 'Sam got <em>312 + 489 = 801</em>. Close?', I.build({ a: 312, b: 489, op: '+', ra: 300, rb: 500, est: 800, exact: 801, unit: 'hundred' }), [
      { line: '312 is about 300.', sel: '[data-add="0"]', times: 3 },
      { line: '489 is about 500.', sel: '[data-add="0"]', times: 5 },
      { line: 'About 800. 801 is less than 100 away: <b>close</b>. It makes sense.', wait: 2200 },
      { line: 'If Sam got 1,301, that is about 500 away: <b>too far</b>. Count again.', wait: 2400 }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Estimate first. Is it close?', true]; PV.ask(sc, I.reas(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('Round first. Then check if the answer <em>makes sense</em>.') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Rabbi Toledano holds the class tzedakah box while boys drop in coins"><div>' + STAGE.finish(stars) + '</div></div>' +
      (PV.log.product.length ? '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your case file</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' : '') +   /* no big moment in the lean lesson: no empty report (review 4) */
      '');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ lean: true, game: { game: 'yard', skill: 'MATH.OPS.L04.03' }, shufPicks: true, scene: { pic: PIC.scene, alt: 'Rabbi Toledano holds the class tzedakah box while boys drop in coins',
    grows: { drawn: true },   /* every right answer pins a slip with his answer along the top of the bookshelf (drawn below) */
    draw: function (grew) { var P = KEPT.slice(-20), k = P.length, h = '', C = ['#2c6aad', '#c0392b', '#2e7a3c', '#d4a017', '#7d3c98'];
      for (var i = 0; i < k; i++) { var row = Math.floor(i / 7), x = 30 + (i % 7) * 5.1 + row * 1.2, y = 4 + row * 5.5;   /* review 7: slips apart, so each number reads */
        h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="' + PV.keepTag + 'left:' + x + '%;top:' + y + '%;width:4.6%;height:4.6%;transform:translate(-50%,-50%) rotate(' + (i % 2 ? 3 : -3) + 'deg);border-radius:2px;color:#3a2400;text-shadow:none;' +
          'background:#fff8e0;border:1px solid #a8864a;box-shadow:0 1px 2px rgba(0,0,0,.3)">' + P[i] + '</span>'; }
      return h; } }, photos: [['/pics/dollar-bills-and-coins.webp', 'Dollar bills and coins']], id: 'g3-est2', skill: 'I can estimate a sum or difference and check if an answer makes sense.', builds: 'Rounding to the nearest 10 and 100', grower: { label: 'My estimates', slots: 40 }, screens: S }); });
})();
