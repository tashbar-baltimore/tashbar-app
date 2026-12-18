/* v2/app/g3-math/pat1.js: Grade 3 Math, Unit 3, Lesson 11, from 1.0 MATH.ALG.L04.01 ("Find the rule in a number pattern").
   I can find the rule in a number pattern and use it. Builds on Grade 2 skip counting (g2-math num1/num2) and times1-4 (the times facts).
   Story: each Erev Shabbos Eli fills his pushka. New kind `hchart` (pv.js): a number chart; he colors a times pattern to see its stripes, or taps the next numbers by the rule.
   Big moment: finish three pushka lists on the chart; a wrong tap shows the jump. Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/writ-para3-pushka.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp', chaim: '/pics/core-f-cast-chaim.webp' };
  var turn = 0, nextOf = function (a) { return a[turn++ % a.length]; };   /* a retry never shows the same chart twice in a row */
  var list = function (s, j, n) { var a = []; for (var i = 0; i < n; i++) a.push(s + i * j); return a; };
  var I = {
    color: function (k, max) { k = k || PV.pick([2, 5, 10]); max = max || nextOf(k === 2 ? [30, 20, 40] : [50, 40, 30]); var f = []; for (var v = k; v <= max; v += k) f.push(v);
      return { kind: 'hchart', mode: 'color', max: max, find: f, say: 'Color every ' + k + 's number.', short: 'color ' + k + 's',
        why: 'Count by ' + k + 's: <b>' + f.slice(0, 4).join(', ') + ' …</b>' + (k === 5 ? ' They end in 0 or 5.' : k === 10 ? ' They end in 0.' : k === 9 ? ' The digits add to 9.' : ' Every other number.') }; },
    seq: function (s, j, need) { j = j || PV.pick([2, 3, 4, 5, 6]); s = s || R(1, 8); need = need || 2; var sh = list(s, j, 3), last = sh[2] + need * j, max = last > 50 ? 100 : 50;
      return { kind: 'hchart', mode: 'seq', max: max, shown: sh, j: j, need: need, n: last, say: sh.join(', ') + '. Tap the next ' + need + '.', short: 'seq ' + s + '/' + j,
        why: 'The rule is +' + j + ': <b>' + list(sh[2] + j, j, need).join(', ') + '</b>.' }; },
    rule: function () { var j = R(3, 9), s = R(2, 12), a = list(s, j, 4), opts = ['+' + j + ' each time', '+' + (j + 2) + ' each time', '+' + (j - 1) + ' each time'].sort(function () { return Math.random() - .5; });
      return { kind: 'pick', say: 'What is the rule?', show: '<div class="num" style="text-align:center">' + a.join(', ') + '</div>', opts: opts, right: opts.indexOf('+' + j + ' each time'), n: '+' + j, short: 'rule ' + a.join(','),
        why: a[1] + ' − ' + a[0] + ' = ' + j + '. Check: ' + a[2] + ' − ' + a[1] + ' = ' + j + '. <b>+' + j + '</b>.' }; },
    miss: function () { var j = R(3, 9), s = R(2, 15), a = list(s, j, 5), m = R(1, 3), sh = a.map(function (v, i) { return i === m ? '<span style="color:#e0452b">?</span>' : v; });
      return { kind: 'pad', n: a[m], say: 'What number is missing?', show: '<div class="num" style="text-align:center">' + sh.join(', ') + '</div>', short: 'miss ' + a.join(','),
        why: 'The rule is +' + j + '. ' + a[m - 1] + ' + ' + j + ' = <b>' + a[m] + '</b>.' }; },
    nine: function () { var ok = R(0, 1), v = ok ? 9 * R(2, 9) : PV.pick([37, 46, 55, 64, 28, 19, 47, 56]); if (!ok && v % 9 === 0) v++; var t = Math.floor(v / 10), o = v % 10, s = t + o, d = R(0, 1) && s - 1 !== 9 ? s - 1 : (s + 1 === 9 ? s + 2 : s + 1), no = (ok ? [8, 10] : [s, d]).sort(function (x, y) { return x - y; });
      return { kind: 'pick', say: 'Is ' + v + ' in the 9s?', show: '<div class="num" style="text-align:center">' + v + ' &nbsp; → &nbsp; ' + t + ' + ' + o + ' = ?</div>', opts: ['Yes, the digits make 9'].concat(no.map(function (x) { return 'No, the digits make ' + x; })), keep: true, right: ok ? 0 : 1 + no.indexOf(s), n: ok ? 'yes' : 'no, ' + (t + o), short: 'nine ' + v,
        why: t + ' + ' + o + ' = ' + (t + o) + '. ' + (ok ? '<b>Yes</b>, it is in the 9s.' : '<b>No</b>, not in the 9s.') }; }
  };
  var LEVELS = [
    { name: 'Level 1: color the stripes', n: 4, gen: function (k) { return [function () { return I.color(5); }, function () { return I.seq(nextOf([5, 10, 15]), 5); }, function () { return I.color(PV.pick([2, 10])); }, function () { return I.seq(nextOf([10, 20, 30]), 10); }][k](); } },
    { name: 'Level 2: find the rule', n: 4, gen: function (k) { return [function () { return I.seq(); }, I.rule, I.miss, function () { return I.seq(R(1, 6), PV.pick([4, 6])); }][k](); } },
    { name: 'Level 3: the 9s and more', n: 4, gen: function (k) { return [I.nine, function () { return I.seq(R(2, 9), PV.pick([7, 8, 9])); }, I.miss, I.nine][k](); } }
  ];
  var checkSet = function () { return [I.seq(), I.rule(), I.miss(), I.nine(), I.seq(R(2, 9), PV.pick([6, 7, 8])), I.miss()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Eli\'s pushka', run: function (sc) {
    PV.show(sc, STAGE.say('Each Erev Shabbos, Eli fills his <em>pushka</em>.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="A hand drops a coin into a blue tzedakah pushka"><div class="side">' +
      '<p>Week 1: 5 coins.</p><p>Week 2: 10 coins.</p><p>Week 3: 15 coins.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Eli\'s pushka', run: function (sc) {
    var it = I.seq(5, 5, 1); it.say = 'How many coins in week 4? Tap it.'; it.pay = '20! He adds 5 each week.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 35, say: 'Warm-up! What is 7 × 5?', show: '<div class="num" style="text-align:center">7 × 5 = <span style="color:#e0452b">?</span></div>', why: 'Count by 5s seven times: <b>35</b>.', pay: '35!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, (function (it) { it.say = 'Warm-up! ' + it.say; it.pay = 'Odd numbers end in 1, 3, 5, 7, 9!'; return it; })(PV.oeAll('odd', 17, 11, 99)), 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: stripes', run: function (sc) {
    worked(sc, 'Count by 5s. Look at the <em>ends</em>.', '<div class="num" style="text-align:center">5, 10, 15, 20, 25, 30</div>',
      ['Every 5s number ends in 0 or 5.', 'On the chart they make two stripes.', 'The 10s end in 0.', 'They make one stripe.'], '5s end in 0 or 5.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the rule', run: function (sc) {
    worked(sc, 'What changes each time? That is the <em>rule</em>.', '<div class="num" style="text-align:center">8, 14, 20, 26</div>',
      ['14 − 8 = 6.', '20 − 14 = 6.', 'Check one more: 26 − 20 = 6.', 'The rule is +6.'], 'Check the rule on every jump.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the 9s', run: function (sc) {
    worked(sc, 'In the 9s, add the <em>digits</em>.', '<div class="num" style="text-align:center">18 &nbsp; 27 &nbsp; 36</div>',
      ['18: 1 + 8 = 9.', '27: 2 + 7 = 9.', '36: 3 + 6 = 9.', 'It works up to 9 × 9.'], '9s digits add to 9.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['They end in 0.', false]; var it = I.color(10); it.pay = 'One stripe of 10s!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Find the jump first.', true];
    PV.ask(sc, { kind: 'who', say: 'Yosef has 2, 6, 10 coins. Week 4? Who\'s right?', show: '<div class="num" style="text-align:center">2, 6, 10, ?</div>',
      opts: [{ name: 'Chaim', say: '14: the rule is +4', pic: PIC.chaim }, { name: 'Avi', say: '11: one more', pic: PIC.avi }, { name: 'Eli', say: '12: the rule is +2', pic: PIC.eli }], right: 0,
      why: '6 − 2 = 4. 10 − 6 = 4. 10 + 4 = <b>14</b>. Avi added 1. Eli used the wrong step.', pay: 'Chaim used the rule!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Subtract two numbers next to each other.', true]; PV.ask(sc, I.rule(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the jump. Add it.', true]; PV.ask(sc, I.seq(R(1, 5), 3), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: three pushka lists, finished on the chart */
  var LISTS = [['Eli', 5, 5], ['Yosef', 2, 4], ['Shimon', 8, 6], ['Akiva', 9, 3]], li = 0;
  S.push({ id: 'big', sec: 'build', label: 'The pushka lists', run: function bigRun(sc) {
    var L = LISTS[li]; window.__big = { ask: true }; STAGE.item();
    var it = I.seq(L[1], L[2], 2); it.say = L[0] + ': ' + it.shown.join(', ') + '. Tap weeks 4 and 5.'; it.pay = L[0] + '\'s list is done!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: L[0], slip: '+' + L[2] + ': ' + it.shown.concat([it.n - L[2], it.n]).join(', ') }); li++; if (li < LISTS.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="A coin drops into a pushka" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Four pushka lists. Finish each one.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'The pushka lists', run: function (sc) {
    var it = I.color(9, 90); it.say = 'Color the 9s. See the stripe?'; it.pay = 'A slanted stripe of 9s!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'The 9s', slip: 'digits add to 9' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Chaim wrote the 9s. Which one is wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.chaim + '" alt="Chaim" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">9, 18, 27, 37, 45</div></div>',
      opts: ['37: 3 + 7 is not 9', '45: 4 + 5 is not 9', '18: 1 + 8 is not 9'], right: 0, n: '37',
      why: '3 + 7 = 10. 27 + 9 = 36, not 37.', pay: '36, not 37!' }, 'learn', function () {
      var it = I.seq(9, 9, 2); it.say = 'Fix it. 9, 18, 27. Tap the next 2.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'round', v: 74, lo: 70, st: 1, n: 70, nop: true, say: 'Round 74 to the nearest ten.', why: '74 is 4 from 70: <b>70</b>.' },
      { kind: 'pad', n: 180, say: 'What is 6 × 30?', show: '<div class="num" style="text-align:center">6 × 30 = <span style="color:#e0452b">?</span></div>', why: '6 × 3 = 18. 18 tens = <b>180</b>.' },
      { kind: 'pad', n: 7, say: 'What is 63 ÷ 9?', show: '<div class="num" style="text-align:center">63 ÷ 9 = <span style="color:#e0452b">?</span></div>', why: '9 × 7 = 63: <b>7</b>.' },
      { kind: 'pad', n: 700, say: 'About how much is 412 + 296?', show: '<div class="num" style="text-align:center">412 + 296 ≈ <span style="color:#e0452b">?</span></div>', why: '400 + 300 = <b>700</b>.' },
      I.miss()   /* today's skill in the mixed review (MISTAKES 7) */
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
    PV.show(sc, STAGE.say('Find the jump. That is the <em>rule</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="A hand drops a coin into a blue tzedakah pushka"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your pushka lists</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> make a pattern with coins. Can your family find the rule?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/g2m-coin-nickel.webp', 'A real nickel']], id: 'g3-pat1', skill: 'I can find the rule in a number pattern and use it.', builds: 'Skip counting and the times facts', grower: { label: 'Coins in the pushka', slots: 40 }, screens: S }); });
})();
