/* v2/app/g3-math/times5.js: Grade 3 Math, Unit 1, Lesson 7, from 1.0 MATH.OPS.L04.08 ("Times tens: small fact, then the tens").
   I can multiply by tens: the small fact, then the tens. Builds on times4 (every fact to 10 x 10) and Grade 2 place value (g2-math pv1: boxes of 100, trays of 10).
   Story: Rabbi Sasson's school supply room. On the place-value mat (kind `build`, boxes and trays only) he lays out 6 groups of 3 trays and trades 10 trays for a box.
   Big moment: pack three supply orders on the mat; a wrong pack shows what he packed. Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-ops0408-today.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var shuf = function (a) { return a.sort(function () { return Math.random() - .5; }); };
  var I = {
    mat: function (k, t) { k = k || R(2, 6); t = t || R(2, 5); var n = k * t * 10; return { kind: 'build', n: n, bins: [1, 1, 0], say: k + ' × ' + t * 10 + ': ' + k + ' groups of ' + t + ' trays.', short: k + ' × ' + t * 10,
      why: k + ' × ' + t + ' = ' + k * t + ', so ' + k * t + ' tens = <b>' + n + '</b>.' }; },
    small: function () { var k = R(2, 9), t = R(2, 9), n = k * t * 10, tf = R(0, 1); return { kind: 'pad', n: n, say: 'What is ' + (tf ? t * 10 + ' × ' + k : k + ' × ' + t * 10) + '?',
      show: '<div class="num" style="text-align:center">' + (tf ? t * 10 + ' × ' + k : k + ' × ' + t * 10) + ' = <span style="color:#e0452b">?</span><br><span style="font-size:20px;color:#7a5a2a">Small fact: ' + t + ' × ' + k + '</span></div>', short: k + ' × ' + t * 10,
      why: t + ' × ' + k + ' = ' + k * t + '. ' + k * t + ' tens = <b>' + n + '</b>.' }; },
    bare: function () { var k = R(2, 9), t = R(2, 9), n = k * t * 10; return { kind: 'pad', n: n, say: 'What is ' + k + ' × ' + t * 10 + '?', show: '<div class="num" style="text-align:center">' + k + ' × ' + t * 10 + ' = <span style="color:#e0452b">?</span></div>', short: k + ' × ' + t * 10,
      why: k + ' × ' + t + ' = ' + k * t + '. So ' + k * t + ' tens: <b>' + n + '</b>.' }; },
    same: function () { var a = R(2, 6), b = R(2, 6); while (b === a) b = R(2, 6); var diff = R(0, 1), c = diff ? b + 1 : b, L = a + ' × ' + c * 10, Rr = c + ' × ' + a * 10, x = a * c * 10, y = c * a * 10;
      if (diff) { Rr = b + ' × ' + a * 10; y = b * a * 10; }
      if (R(0, 1)) { var tL = L; L = Rr; Rr = tL; var tx = x; x = y; y = tx; }
      var right = x === y ? 2 : x > y ? 0 : 1;
      return { kind: 'pick', say: 'Which is more?', show: '<div class="num" style="text-align:center">' + L + ' &nbsp; or &nbsp; ' + Rr + '</div>', opts: [L + ' is more', Rr + ' is more', 'Both the same'], right: right, n: ['left', 'right', 'same'][right], short: L + ' vs ' + Rr,
        why: L + ' = ' + x + '. ' + Rr + ' = ' + y + '. <b>' + (right === 2 ? 'The same' : right === 0 ? L : Rr) + '</b>.' }; },
    makes: function (N) { N = N || PV.pick([120, 180, 240]); var t = N / 10, find = [];
      for (var a = 2; a <= 9; a++) if (t % a === 0 && t / a <= 9 && t / a >= 2) find.push(a + ' × ' + t / a * 10);
      find = shuf(find).slice(0, 3); var near = [];
      for (var g = 0; near.length < 3 && g < 60; g++) { var x = R(2, 9), y = R(2, 9), s = x + ' × ' + y * 10; if (x * y * 10 !== N && near.indexOf(s) < 0 && find.indexOf(s) < 0) near.push(s); }
      return { kind: 'findall', cards: shuf(find.concat(near)), find: find, say: 'Tap every one that makes ' + N + '.', short: 'makes ' + N, why: N + ' is ' + t + ' tens: <b>' + find.join(', ') + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: on the mat', n: 4, gen: function (k) { return [function () { return I.mat(); }, I.small, function () { return I.mat(R(3, 5), R(3, 4)); }, I.small][k](); } },
    { name: 'Level 2: small fact, then tens', n: 4, gen: function (k) { return [I.small, I.same, I.bare, I.small][k](); } },
    { name: 'Level 3: tens in your head', n: 4, gen: function (k) { return [function () { return I.makes(); }, I.bare, I.same, I.bare][k](); } }
  ];
  var checkSet = function () { var seen = {}, one = function (f) { for (var g = 0; g < 40; g++) { var it = f(); if (!seen[it.short]) { seen[it.short] = 1; return it; } } return it; };
    return [one(I.bare), one(I.bare), one(I.same), one(I.bare), I.makes(PV.pick([120, 240])), one(I.bare)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The supply room', run: function (sc) {
    PV.show(sc, STAGE.say('Which is <em>more</em>?') + '<img src="' + PIC.scene + '" alt="Boys stack boxes of pencils onto a cart in a school supply room" style="display:block;max-width:100%;max-height:150px;margin:0 auto 6px;border-radius:12px">' +
      PV.pair([{ text: '<b>3 × 40</b> pencils' }, { text: '<b>4 × 30</b> pencils' }], 'Pencils come in trays of 10. Which is more?', 'The question'));
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The supply room', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: '3 × 40 or 4 × 30?', show: '<div class="num" style="text-align:center">3 × 40 &nbsp; or &nbsp; 4 × 30</div>', opts: ['3 × 40 is more', '4 × 30 is more', 'Both the same'], right: 2, n: 'the same',
      why: 'Both are 12 tens: <b>120</b>.', pay: 'The same! 12 tens.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 28, say: 'Warm-up! What is 7 × 4?', show: '<div class="num" style="text-align:center">7 × 4 = <span style="color:#e0452b">?</span></div>', why: 'Double 7 is 14, double again: <b>28</b>.', pay: '28!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'build', n: 230, bins: [1, 1, 0], say: 'Warm-up! Pack 23 trays.', why: '23 tens: 2 boxes and 3 trays = <b>230</b>.', pay: '230!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: groups of tens', run: function (sc) {
    worked(sc, '6 × 30: 6 groups of <em>3 tens</em>.', '<div class="num" style="text-align:center">30 = 3 tens</div>',
      ['Each group is 3 trays of 10.', '6 groups: 6 × 3 = 18 trays.', '18 tens. Trade 10 trays for a box.', '1 box and 8 trays: 180.'], '6 × 30 = 180.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the small fact', run: function (sc) {
    worked(sc, 'Do the <em>small fact</em>, then the tens.', '<div class="num" style="text-align:center">70 × 4</div>',
      ['70 is 7 tens.', 'Small fact: 7 × 4 = 28.', 'So 28 tens.', '28 tens = 280.'], '70 × 4 = 280.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: when the fact ends in 0', run: function (sc) {
    worked(sc, 'Careful when the fact <em>ends in 0</em>.', '<div class="num" style="text-align:center">6 × 50</div>',
      ['Small fact: 6 × 5 = 30.', '30 tens.', '30 tens = 300.', 'Not 3,000! Count the tens once.'], '6 × 50 = 300.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put out 4 trays, 4 times. Then trade.', false]; var it = I.mat(4, 4); it.pay = '16 tens = 160!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Do the small fact first.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 8 × 50? Who\'s right?', show: '<div class="num" style="text-align:center">8 × 50</div>',
      opts: [{ name: 'Dovid', say: '4,000, because 8 × 5 = 40', pic: PIC.dovid }, { name: 'Eli', say: '40: 8 × 5', pic: PIC.eli }, { name: 'Chaim', say: '400: 40 tens', pic: PIC.chaim }], right: 2,
      why: '8 × 5 = 40. 40 tens = <b>400</b>. Eli left out the tens.', pay: 'Chaim counted the tens once!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The small fact is under it.', true]; PV.ask(sc, I.small(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the tens on each side.', true]; PV.ask(sc, I.same(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: pack three supply orders on the mat; a wrong pack shows what he packed */
  var ORD = [[6, 5, 'pencils'], [4, 7, 'erasers'], [9, 4, 'crayons'], [7, 3, 'notebooks']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Pack the orders', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.mat(o[0], o[1]); it.say = 'Order ' + (oi + 1) + ': ' + o[0] + ' cartons of ' + o[1] * 10 + ' ' + o[2] + '.'; it.pay = o[0] * o[1] * 10 + ' ' + o[2] + ' packed!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[2], slip: o[0] + ' × ' + o[1] * 10 + ' = ' + o[0] * o[1] * 10 }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="Boys stack boxes of pencils onto a cart" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Four orders for the classrooms. Pack each one.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Pack the orders', run: function (sc) {
    var it = I.makes(240); it.say = 'Every way to fill an order of 240.'; it.pay = 'All the ways to 240!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'order of 240', slip: it.find.join(', ') }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote 6 × 50 = 3,000. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">6 × 50 = 3,000 ?</div></div>',
      opts: ['6 × 5 tens is 30 tens: 300.', 'He should have added 6 + 50.', 'He forgot to carry the 3 over.'], right: 0, n: '30 tens',
      why: 'The 0 in 30 is part of the small fact. 30 tens = 300.', pay: 'Count the tens once!' }, 'learn', function () {
      var it = I.mat(6, 5); it.say = 'Fix it. Pack 6 × 50 on the mat.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 8, say: 'What is 56 ÷ 7?', show: '<div class="num" style="text-align:center">56 ÷ 7 = <span style="color:#e0452b">?</span></div>', why: '7 × 8 = 56: <b>8</b>.' },
      { kind: 'pad', n: 54, say: 'What is 6 × 9?', show: '<div class="num" style="text-align:center">6 × 9 = <span style="color:#e0452b">?</span></div>', why: '60 − 6 = <b>54</b>.' },
      I.small(),
      { kind: 'pad', n: 452, say: 'What is 300 + 150 + 2?', show: '<div class="num" style="text-align:center">300 + 150 + 2 = <span style="color:#e0452b">?</span></div>', why: '450 + 2 = <b>452</b>.' }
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
    PV.show(sc, STAGE.say('Small fact, then the <em>tens</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Boys stack boxes of pencils onto a cart in a school supply room"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your supply orders</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> find a pack of 10 at home. How many in 4 packs?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/pencil-tip-green.webp', 'A sharpened green pencil', 'pencil'], ['/pics/crayons-in-round-holder.webp', 'Crayons in a round holder', 'crayon'], ['/pics/core-math-ops0408-today.webp', 'Boys stack boxes of pencils on a cart']], id: 'g3-times5', skill: 'I can multiply by tens: the small fact, then the tens.', builds: 'Every times fact to 10 × 10, and hundreds, tens and ones', grower: { label: 'Cartons packed', slots: 40 }, screens: S }); });
})();
