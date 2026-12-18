/* v2/app/g3-math/times3.js: Grade 3 Math, Unit 1, Lesson 3, from 1.0 MATH.OPS.L04.06 ("Times 7, 8 and 9 with quick ways").
   I can multiply by 7, 8 and 9 with quick ways. Builds on times1 (times 5 and 10) and times2 (doubles, split).
   Story: Chaim sets up shtenders for the Sunday shiur in the beis medrash. 9s = 10 rows, less one row (act `minus`);
   8s = times 4, then double (act `split`); 7s = 5 rows and 2 more rows (act `split`). Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/ner-israel-beis-medrash.webp', rows: '/pics/core-math-ops0406-today.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var A = function (r, c) { return '<div class="partshow">' + PV.toks(0, { r: r, c: c }) + '</div>'; };
  var I = {
    nine: function (c) { c = c || R(3, 9); return { kind: 'pad', act: 'minus', n: 9 * c, say: '9 × ' + c + '. Ten rows, take one away.', show: A(10, c), short: '9 × ' + c,
      why: '10 × ' + c + ' is ' + 10 * c + '. Less one ' + c + ': <b>' + 9 * c + '</b>.' }; },
    eight: function (c) { c = c || R(3, 9); return { kind: 'pad', act: 'split', top: 4, n: 8 * c, say: '8 × ' + c + '. Times 4, then double.', show: A(8, c), short: '8 × ' + c,
      why: '4 × ' + c + ' is ' + 4 * c + '. Double it: <b>' + 8 * c + '</b>.' }; },
    seven: function (c) { c = c || R(3, 9); return { kind: 'pad', act: 'split', top: 5, n: 7 * c, say: '7 × ' + c + '. 5 rows, then 2 more.', show: A(7, c), short: '7 × ' + c,
      why: '5 × ' + c + ' is ' + 5 * c + '. 2 × ' + c + ' is ' + 2 * c + '. Together: <b>' + 7 * c + '</b>.' }; },
    fact: function (a, b) { var n = a * b, k = [7, 8, 9].indexOf(a) >= 0 ? a : b, o = k === a ? b : a;
      return { kind: 'pad', n: n, say: 'What is ' + a + ' × ' + b + '?', show: '<div class="num" style="text-align:center">' + a + ' × ' + b + ' = <span style="color:#e0452b">?</span></div>', short: a + ' × ' + b,
        why: k === 9 ? '10 × ' + o + ' is ' + 10 * o + ', less ' + o + ': <b>' + n + '</b>.' : k === 8 ? '4 × ' + o + ' is ' + 4 * o + ', doubled: <b>' + n + '</b>.' : '5 × ' + o + ' is ' + 5 * o + ', plus 2 × ' + o + ' is ' + 2 * o + ': <b>' + n + '</b>.' }; },
    way: function () { var c = R(3, 9), k = PV.pick([7, 8, 9]), slip = PV.pick([10, -10]),
        w = k === 9 ? ['10 × ' + c + ' = ' + 10 * c + ', take away ' + c, 9 * c, '10 × ' + c + ' = ' + 10 * c + ', take away 10', 10 * c - 10]
          : k === 8 ? ['4 × ' + c + ' = ' + 4 * c + ', then double', 8 * c, '4 × ' + c + ' = ' + 4 * c + ', plus 4', 4 * c + 4]
          : ['5 × ' + c + ' = ' + 5 * c + ', plus 2 × ' + c, 7 * c, '5 × ' + c + ' = ' + 5 * c + ', plus 2', 5 * c + 2],
        right = w[0] + ' = ' + w[1], o = [right, w[2] + ' = ' + w[3], w[0] + ' = ' + (w[1] + slip)].sort(function () { return Math.random() - .5; });
      /* every choice shows its work: one has a wrong way, one a wrong sum, so he checks both (MATH-G3-FIX note: no plain pick) */
      return { kind: 'pick', say: k + ' × ' + c + '. Which has no mistake?', show: A(k, c), opts: o, right: o.indexOf(right), n: right, short: 'a way for ' + k + ' × ' + c, why: right + '. So ' + k + ' × ' + c + ' = <b>' + k * c + '</b>.' }; },
    build: function (r, c) { return { kind: 'arr', r: r, c: c, max: 10, n: r * c, ansText: r + ' × ' + c, say: 'Build ' + r + ' × ' + c + '.', short: 'build ' + r + ' × ' + c, why: r + ' rows of ' + c + ': <b>' + r * c + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: times 9', n: 4, gen: function (k) { return [function () { return I.nine(); }, function () { return I.fact(9, R(3, 9)); }, function () { return I.nine(); }, function () { return I.fact(R(3, 9), 9); }][k](); } },
    { name: 'Level 2: times 8 and 7', n: 4, gen: function (k) { return [function () { return I.eight(); }, function () { return I.seven(); }, function () { return I.fact(8, R(3, 9)); }, function () { return I.fact(R(3, 9), 7); }][k](); } },
    { name: 'Level 3: pick the quick way', n: 4, gen: function (k) { return [I.way, function () { return I.fact(PV.pick([7, 8, 9]), R(4, 9)); }, I.way, function () { return I.fact(PV.pick([7, 8, 9]), R(6, 9)); }][k](); } }
  ];
  var checkSet = function () { return [I.fact(9, R(4, 9)), I.fact(R(4, 9), 8), I.fact(7, R(4, 9)), I.way(), I.fact(8, R(6, 9)), I.fact(R(6, 9), 9)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The Sunday shiur', run: function (sc) {
    PV.show(sc, STAGE.say('Sunday <em>shiur</em> in the beis medrash!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Bochurim learning Gemara in a beis medrash"><div class="side">' +
      '<p>Chaim sets up 9 rows of 6 shtenders.</p><p>He has 50.</p><p>Is that enough?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The Sunday shiur', run: function (sc) {
    var it = I.nine(6); it.say = 'Ten rows of 6. Take one away.'; it.pay = '54! 50 is not enough.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 70, say: 'Warm-up! What is 10 × 7?', show: '<div class="num" style="text-align:center">10 × 7 = <span style="color:#e0452b">?</span></div>', why: 'Times 10 puts a 0 on the end: <b>70</b>.', pay: '70!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'pad', act: 'split', top: 2, n: 24, say: 'Warm-up! 4 × 6. Double, double again.', show: A(4, 6), why: 'Double 6 is 12. Double 12: <b>24</b>.' };
    it.pay = '24!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: times 9', run: function (sc) {
    worked(sc, 'Times <em>9</em>: times 10, less one row.', A(10, 4), ['10 rows of 4. 10 × 4 = 40.', 'We need 9 rows. One too many.', 'Take away one row of 4.', '40 − 4 = 36. So 9 × 4 = 36.'], '9 × 4 = 36.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: times 8', run: function (sc) {
    worked(sc, 'Times <em>8</em>: times 4, then double.', A(8, 6), ['8 rows of 6.', 'The top half: 4 × 6 = 24.', 'The bottom half is the same.', '24 + 24 = 48. So 8 × 6 = 48.'], '8 × 6 = 48.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: times 7', run: function (sc) {
    worked(sc, 'Times <em>7</em>: 5 rows and 2 more.', A(7, 3), ['7 rows of 3 benches.', '5 rows first: 5 × 3 = 15.', '2 more rows: 2 × 3 = 6.', '15 + 6 = 21. So 7 × 3 = 21.'], '7 × 3 = 21.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the last row.', false]; var it = I.nine(7); it.pay = '9 × 7 = 63!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['How many rows do you take away?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 9 × 8? Who\'s right?', show: '<div class="num" style="text-align:center">9 × 8</div>',
      opts: [{ name: 'Dovid', say: '80 − 9 = 71', pic: PIC.dovid }, { name: 'Avi', say: '80 − 8 = 72', pic: PIC.avi }, { name: 'Eli', say: '90 − 8 = 82', pic: PIC.eli }], right: 1,
      why: 'Take away one row of 8, not 9. <b>72</b>. Eli started from 10 × 9.', pay: 'Avi took away one row of 8!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the blue half first.', true]; var it = I.eight(5); it.pay = '8 × 5 = 40!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = I.seven(6); it.pay = '7 × 6 = 42!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: set up the shtenders for three shiurim (build each as an array); a wrong setup shows how many it holds */
  var SH = [[9, 6, 'Gemara shiur'], [8, 4, 'Mishnayos shiur'], [7, 5, 'Chumash shiur'], [8, 7, 'Navi shiur']], si = 0;
  S.push({ id: 'big', sec: 'build', label: 'Set up the shtenders', run: function bigRun(sc) {
    var t = SH[si]; window.__big = { ask: true }; STAGE.item();
    var it = (t[0] === 9 ? I.nine : t[0] === 8 ? I.eight : I.seven)(t[1]); it.say = t[2] + ': ' + t[0] + ' rows of ' + t[1] + '. Quick way!'; it.pay = t[0] + ' × ' + t[1] + ' = ' + t[0] * t[1] + ' shtenders!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: t[2], slip: t[0] + ' × ' + t[1] + ' = ' + t[0] * t[1] }); si++; if (si < SH.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.rows + '" alt="Boys look down long rows of wooden shtenders in a beis medrash" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Four shiurim today. Set up each room.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Set up the shtenders', run: function (sc) {
    var it = I.nine(9); it.say = '9 rows of 9 seforim. How many?'; it.pay = '81 seforim on the shelf!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'seforim', slip: '9 × 9 = 81' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 9 × 6 = 51. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">60 − 9 = 51 ?</div></div>',
      opts: ['He took away 9. Take away one 6.', 'He started from 10 × 9 instead.', 'He put 9 and 6 side by side.'], right: 0, n: 'take away one 6',
      why: 'One row is 6, not 9. 60 − 6 = 54.', pay: 'Take away one row!' }, 'learn', function () {
      var it = I.nine(6); it.say = 'Fix it. 9 × 6: take one row away.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 24, say: 'What is 6 × 4?', show: '<div class="num" style="text-align:center">6 × 4 = <span style="color:#e0452b">?</span></div>', why: '3 × 4 is 12, doubled: <b>24</b>.' },
      { kind: 'pad', n: 0, say: 'What is 0 × 9?', show: '<div class="num" style="text-align:center">0 × 9 = <span style="color:#e0452b">?</span></div>', why: 'Zero groups: <b>0</b>.' },
      I.seven(4),
      { kind: 'pad', n: 245, say: 'What is 400 − 155?', show: '<div class="num" style="text-align:center">400 − 155 = <span style="color:#e0452b">?</span></div>', why: 'Count up: 155 + 45 = 200, + 200 = 400. 45 + 200 = <b>245</b>.' }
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
    PV.show(sc, STAGE.say('Times <em>7, 8 and 9</em>!') +
      '<div class="donepic"><img src="' + PIC.rows + '" alt="Boys look down long rows of wooden shtenders in a beis medrash"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your shiurim</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> show your family 9 × 6 as 10 rows of 6, less one row.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/g2m-rows-folding-chairs.webp', 'Rows of folding chairs'], ['/pics/g2m-classroom-desk-rows.webp', 'Rows of desks in a classroom']], id: 'g3-times3', skill: 'I can multiply by 7, 8 and 9 with quick ways.', builds: 'Times 2, 5 and 10, and doubles', grower: { label: 'Shtenders set', slots: 40 }, screens: S }); });
})();
