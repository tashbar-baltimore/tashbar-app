/* v2/app/g2-math/times0.js: Grade 2 Math, equal groups: times 2, 5 and 10 (MATH.OPS.L03.12; her Book 4 starts here).
   I can count equal groups by 2s, 5s and 10s. Builds on g2-math num2 (add equal rows) and g2-math money1 (count nickels and dimes).
   Story: the boys set the Shabbos table for guests: the same on every plate. Kinds: plates of tokens (pad), `addrows` (tap each row to add it),
   `count` (nickels and dimes), `arr` (build the rows). Big moment: five trays for the kiddush, each built as rows. Part two: The Sky Bridges, level E1. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-ops0402-today.webp', alt: 'Four boys at a table with plates that each hold the same number of cookies', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var big = function (t) { return '<div class="num" style="text-align:center">' + t + '</div>'; };
  var rep = function (c, k) { var a = []; for (var i = 0; i < k; i++) a.push(c); return a; };
  /* k plates with g on each (one plate can be off by one, to ask if they are equal) */
  var plates = function (k, g, off) { var h = '<div class="plates">'; for (var i = 0; i < k; i++) h += '<div class="plate bag">' + PV.toks(i === off ? g - 1 : g) + '</div>'; return h + '</div>'; };
  var I = {
    /* how many in all on k plates of g */
    plates: function (k, g) { k = k || R(2, 5); g = g || PV.pick([2, 5, 10]); return { kind: 'pad', n: k * g, say: k + ' plates. ' + g + ' on each. How many?', show: plates(k, g), short: k + ' groups of ' + g,
      why: 'Count by ' + g + 's: ' + rep(0, k).map(function (x, i) { return (i + 1) * g; }).join(', ') + '. <b>' + k * g + '</b>.' }; },
    /* are the groups equal? Yes about half the time (MISTAKES 3d) */
    same: function () { var k = R(3, 4), g = R(3, 5), ok = R(0, 1), off = ok ? -1 : R(0, k - 1);
      return { kind: 'pick', say: 'Are these groups equal?', show: plates(k, g, off), opts: ['Yes: each plate has ' + g, 'Yes: each plate has ' + (g + 1), 'No: one plate has ' + (g - 1)], right: ok ? 0 : 2, keep: true, n: ok ? 'yes' : 'no', short: 'Equal groups?',
        why: ok ? 'Every plate has ' + g + ': <b>equal groups</b>.' : 'One plate has only ' + (g - 1) + ': <b>not equal</b>.' }; },
    /* tap each row to add it: count by the row */
    rows: function (r, c) { r = r || R(3, 5); c = c || PV.pick([2, 5, 10]); return { kind: 'pad', act: 'addrows', n: r * c, say: r + ' rows of ' + c + '. Tap each row.', show: '<div class="partshow">' + PV.toks(0, { r: r, c: c }) + '</div>', short: r + ' rows of ' + c,
      why: 'Count by ' + c + 's: <b>' + r * c + '</b>.' }; },
    nickels: function (k) { k = k || R(3, 8); return { kind: 'count', coins: rep('n', k), n: k * 5, say: k + ' nickels. How much?', short: k + ' nickels', why: 'Count by 5s: <b>' + k * 5 + '¢</b>.' }; },
    dimes: function (k) { k = k || R(3, 9); return { kind: 'count', coins: rep('d', k), n: k * 10, say: k + ' dimes. How much?', short: k + ' dimes', why: 'Count by 10s: <b>' + k * 10 + '¢</b>.' }; },
    /* skip count: what comes next? */
    next: function (g) { g = g || PV.pick([2, 5, 10]); var s = R(1, 4), a = [s * g, (s + 1) * g, (s + 2) * g]; return { kind: 'pad', n: (s + 3) * g, say: 'Count by ' + g + 's. What comes next?', show: big(a.join(', ') + ', <span style="color:#e0452b">?</span>'), short: 'by ' + g + 's from ' + a[0],
      why: 'Add ' + g + ' each time: ' + a[2] + ' + ' + g + ' = <b>' + (s + 3) * g + '</b>.' }; },
    /* which times sentence? */
    write: function () { var k = R(2, 5), g = PV.pick([2, 5, 10]); while (k === g) k = R(2, 5); var opts = [k + ' × ' + g, k + ' + ' + g, g + ' × ' + g];
      return { kind: 'pick', say: 'Which says ' + k + ' groups of ' + g + '?', show: plates(k, g), opts: opts, right: 0, n: k + ' × ' + g, short: 'write ' + k + ' × ' + g,
        why: k + ' groups of ' + g + ' is <b>' + k + ' × ' + g + '</b> = ' + k * g + '. Plus would be only ' + (k + g) + '.' }; },
    build: function (r, c) { r = r || R(2, 5); c = c || PV.pick([2, 5, 10]); return { kind: 'arr', r: r, c: c, max: 10, n: r * c, ansText: r + ' × ' + c, say: 'Build ' + r + ' rows of ' + c + '.', short: 'build ' + r + ' × ' + c,
      why: r + ' rows of ' + c + ': <b>' + r * c + '</b>.' }; },
    fact: function () { var g = PV.pick([2, 5, 10]), k = R(2, 9); return { kind: 'pad', n: k * g, say: 'What is ' + k + ' × ' + g + '?', show: big(k + ' × ' + g + ' = <span style="color:#e0452b">?</span>'), short: k + ' × ' + g,
      why: k + ' groups of ' + g + '. Count by ' + g + 's: <b>' + k * g + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: equal groups', n: 4, gen: function (k) { return [I.same, function () { return I.plates(3, 2); }, I.write, function () { return I.plates(R(2, 4), 5); }][k](); } },
    { name: 'Level 2: count by 2s, 5s and 10s', n: 4, gen: function (k) { return [function () { return I.rows(R(3, 5), 2); }, function () { return I.nickels(); }, function () { return I.next(); }, function () { return I.rows(R(2, 4), 10); }][k](); } },
    { name: 'Level 3: times 2, 5 and 10', n: 4, gen: function (k) { return [function () { return I.build(); }, I.write, function () { return I.dimes(); }, I.fact][k](); } }
  ];
  var checkSet = function () { return [I.plates(), I.write(), I.rows(R(3, 5), 5), I.same(), I.dimes(R(4, 9)), I.fact()]; };
  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Shabbos guests', run: function (sc) {
    PV.show(sc, STAGE.say('Shabbos <em>guests</em> are coming!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>We set the table.</p><p>Every plate gets the same.</p><p>How many in all?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Shabbos guests', run: function (sc) {
    var it = I.plates(4, 2); it.say = '4 plates. 2 rolls on each. How many?'; it.pay = '8 rolls!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = I.dimes(5); it.say = 'Warm-up! 5 dimes. How much?'; it.pay = '50¢!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, say: 'Warm-up! Add the rows.', show: big('4 + 4 + 4 = <span style="color:#e0452b">?</span>'), why: '4, 8, 12: <b>12</b>.', pay: '12!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: equal groups', run: function (sc) {
    worked(sc, '<em>Equal groups</em> have the same.', plates(3, 4), ['3 plates.', '4 on each plate.', 'Every plate is the same.', 'These are equal groups.'], '3 equal groups of 4.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: count by groups', run: function (sc) {
    worked(sc, 'Count by the <em>group</em>.', plates(3, 5), ['Do not count one by one.', 'Count by 5s.', '5, 10, 15.', '3 groups of 5 is 15.'], '5, 10, 15. Fast!');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: write it with ×', run: function (sc) {
    worked(sc, 'Write it with <em>×</em>.', plates(2, 10), ['2 groups of 10.', 'We write 2 × 10.', 'Say: 2 times 10.', '10, 20. So 2 × 10 = 20.'], '2 × 10 = 20.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count by 2s.', false]; var it = I.plates(5, 2); it.pay = '5 × 2 = 10!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Look at each plate.', true];
    PV.ask(sc, { kind: 'who', say: 'Are these groups equal? Who\'s right?', show: plates(3, 4, 2),
      opts: [{ name: 'Avi', say: 'No, one plate has 3', pic: PIC.avi }, { name: 'Chaim', say: 'Yes, there are 3 plates', pic: PIC.chaim }, { name: 'Eli', say: 'Yes, they all have food', pic: PIC.eli }], right: 0,
      why: 'Equal groups have the same on each. One plate has 3: <b>not equal</b>. Food on each is not the same as equal.', pay: 'Avi looked at each plate!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count by 5s as you tap.', true]; var it = I.rows(4, 5); it.pay = '4 × 5 = 20!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count by 10s.', true]; var it = I.dimes(6); it.pay = '60¢!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: five kiddush trays, each a different size of row, built as rows */
  var ORD = [[3, 2, 'muffins', 'muffin'], [2, 5, 'cookies', 'cookie'], [4, 10, 'pretzels', 'pretzel'], [5, 5, 'apples', 'apple'], [3, 10, 'bagels', 'bagel']], oi = 0;
  /* REV3 note: each tray is drawn with the food it names, not plain dots */
  var FOOD = function (o) { if (o) { document.body.classList.add('tok-pic'); PV.tok('/pics/cn-food-' + o[3] + '.webp'); } else document.body.classList.remove('tok-pic'); };
  S.push({ id: 'big', sec: 'build', label: 'Kiddush trays', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item(); FOOD(o);
    var it = I.build(o[0], o[1]); it.say = 'Tray ' + (oi + 1) + ': ' + o[0] + ' rows of ' + o[1] + ' ' + o[2] + '.'; it.pay = o[0] + ' × ' + o[1] + ' = ' + o[0] * o[1] + ' ' + o[2] + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0] * o[1] + ' ' + o[2], slip: o[0] + ' × ' + o[1] }); oi++; if (oi < ORD.length) bigRun(sc); else { FOOD(); PV.go(); } },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="' + PIC.alt + '" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Five trays for the kiddush. Build each one.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Kiddush trays', run: function (sc) {
    var it = I.nickels(7); it.say = '7 boys give 5¢ each. How much?'; it.pay = '35¢ for tzedakah!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'tzedakah', slip: '7 × 5 = 35¢' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 4 × 5 = 9. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">4 × 5 = 9 ?</div></div>',
      opts: ['He added 4 + 5.', 'He counted by 10s.', 'He forgot a plate.'], right: 0, n: 'he added',
      why: '4 × 5 means 4 groups of 5: 5, 10, 15, 20. Not 4 + 5.', pay: 'Times is groups!' }, 'learn', function () {
      var it = I.plates(4, 5); it.say = 'Fix it. 4 groups of 5. How many?'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 75, say: 'What is 40 + 35?', show: big('40 + 35 = <span style="color:#e0452b">?</span>'), why: '4 tens and 3 tens make 7 tens. 75.' },
      { kind: 'count', coins: ['q', 'd', 'd', 'n'], n: 50, say: 'How much money?', why: '25, 35, 45, 50: <b>50¢</b>.' },
      { kind: 'pad', n: 463, say: 'What is 400 + 60 + 3?', show: big('400 + 60 + 3 = <span style="color:#e0452b">?</span>'), why: '4 hundreds, 6 tens, 3 ones: <b>463</b>.' },
      I.write()   /* today's skill in the mixed review (MISTAKES 7) */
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
    PV.show(sc, STAGE.say('Equal groups: count by <em>2s, 5s and 10s</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your kiddush trays</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> put 2 spoons at each place. Count by 2s.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/oatmeal-cookies-on-tray.webp', 'A row of oatmeal cookies on a white tray'], ['/pics/stacks-of-white-plates.webp', 'Tall stacks of plain white plates']], id: 'g2-times0', skill: 'I can count equal groups by 2s, 5s and 10s.', builds: 'Adding equal rows, and counting nickels and dimes', grower: { label: 'Plates set', slots: 40 }, screens: S }); });
})();
