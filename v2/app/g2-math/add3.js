/* v2/app/g2-math/add3.js: Grade 2 Math, Unit 2 (add and subtract within 100), Lesson 5, from 1.0 MATH.OPS (Grade 2 add up to four 2-digit numbers).
   I can add three numbers by finding a ten first. Builds on Unit 2 Lesson 1 (add with a trade) and Lesson 4 (word problems).
   Story: Zeidy counts the rugelach on three trays for the Kiddush. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-f-l0306-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var big = function (s) { return '<div class="num" style="text-align:center;font-size:44px">' + s + '</div>'; };
  var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* three numbers: two whose ones make 10, one more; the ten pair is never next to each other in the same order twice */
  var trio = function (hard) { for (;;) { var o = R(1, 9), x = R(1, hard ? 3 : 2) * 10 + o, y = R(1, hard ? 3 : 2) * 10 + (10 - o), z = R(hard ? 15 : 11, hard ? 39 : 25);
    if ((x + z) % 10 === 0 || (y + z) % 10 === 0 || z % 10 === 0 || x + y + z > 99) continue; return shuffle([x, y, z]); } };
  var why = function (ns) { var p = [], k = [0, 1, 2]; k.forEach(function (i) { k.forEach(function (j) { if (j > i && (ns[i] + ns[j]) % 10 === 0) p = [i, j]; }); });
    var x = ns[p[0]], y = ns[p[1]], z = ns.filter(function (v, i) { return p.indexOf(i) < 0; })[0];
    return (x % 10) + ' + ' + (y % 10) + ' make a ten. ' + x + ' + ' + y + ' = ' + (x + y) + '. ' + (x + y) + ' + ' + z + ' = <b>' + (x + y + z) + '</b>.'; };
  var I = {
    three: function (ns, say) { return { kind: 'three', nums: ns, n: ns[0] + ns[1] + ns[2], say: say, short: ns.join(' + '), why: why(ns) }; },
    head: function (ns) { return { kind: 'sum', n: ns[0] + ns[1] + ns[2], places: 2, say: 'Add all three.', show: big(ns.join(' + ')), short: ns.join(' + '), why: why(ns) }; },
    story: function (ns) { return { kind: 'sum', n: ns[0] + ns[1] + ns[2], places: 2, say: 'How many on all 3 trays?', short: 'trays ' + ns.join(', '),
      show: '<div class="story"><div><p>Tray 1 has ' + ns[0] + '.</p><p>Tray 2 has ' + ns[1] + '.</p><p>Tray 3 has ' + ns[2] + '.</p></div></div>', why: why(ns) }; }
  };
  var LEVELS = [
    { name: 'Level 1: find the ten', n: 4, gen: function (k) { return I.three(trio(false)); } },
    { name: 'Level 2: bigger numbers', n: 4, gen: function (k) { var t = trio(true); return k === 3 ? I.story(t) : I.three(t); } },
    { name: 'Level 3: in your head', n: 4, gen: function (k) { var t = trio(k > 1); return k % 2 ? I.story(t) : I.head(t); } }
  ];
  var checkSet = function () { return [I.head(trio(false)), I.head(trio(true)), I.story(trio(false)), I.head(trio(true)), I.story(trio(true)), I.head(trio(true))]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Three trays', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy has <em>3 trays</em> of rugelach.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Dovid and Zeidy take a tray out of the oven"><div class="side">' +
      '<p>Tray 1: <b>26</b>. Tray 2: <b>31</b>. Tray 3: <b>14</b>.</p><p>How many in all?</p><p>Here is a trick: find a ten!</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Three trays', run: function (sc) {
    var it = I.three([26, 31, 14], 'Which two make a ten? Tap them.'); it.pay = '6 + 4 made a ten. 71 in all!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Warm-up! Which two make 10?', opts: ['7 and 3', '6 and 5', '8 and 1'], right: 0, n: '7 and 3', why: '7 + 3 = 10. The others make 11 and 9.', pay: '7 + 3 = 10!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'sum', n: 63, places: 2, say: 'Warm-up! Add them.', show: big('38 + 25'), why: '8 + 5 = 13: trade a tray. 3 + 2 + 1 = 6 tens. <b>63</b>.', pay: '63: you traded!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, ns, notes, lit, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + '<div class="cards three" id="wc"></div><div class="num" id="wn" style="text-align:center;min-height:56px"></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var draw = function () { var f = lit[Math.min(k, lit.length - 1)]; PV.$('#wc').innerHTML = ns.map(function (v, i) { return '<div class="card' + (f[0].indexOf(i) >= 0 ? ' pick' : '') + '"><b class="num">' + v + '</b></div>'; }).join(''); PV.$('#wn').innerHTML = f[1]; };
    draw();
    var more = function () { k++; draw(); var li = PV.$$('.steps li')[k - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn', run: function (sc) {
    worked(sc, 'Watch me add <em>26 + 31 + 14</em>.', [26, 31, 14],
      ['Look at the ones: 6, 1, 4.', '6 + 4 make a ten! Add 26 + 14 first.', '26 + 14 = 40. A round number!', '40 + 31 = <b>71</b>.'],
      [[[], ''], [[], '6 · 1 · 4'], [[0, 2], '26 + 14'], [[0, 2], '26 + 14 = 40'], [[0, 1, 2], '40 + 31 = 71']], '26 + 31 + 14 = 71');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: any order', run: function (sc) {
    worked(sc, 'Order does not matter in adding.', [17, 25, 13],
      ['7 + 3 make a ten. They are not side by side.', 'That is fine! Add 17 + 13 first: 30.', '30 + 25 = <b>55</b>.'],
      [[[], ''], [[0, 2], '7 + 3 = 10'], [[0, 2], '17 + 13 = 30'], [[0, 1, 2], '30 + 25 = 55']], 'Any order gives the same total.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: why find the ten?', run: function (sc) {
    worked(sc, 'Why find the ten first?', [24, 35, 16],
      ['In order: 24 + 35 = 59.', '59 + 16 = 75. A trade! Hard.', 'Ten first: 24 + 16 = 40.', '40 + 35 = <b>75</b>. Same total, easy!'],
      [[[], ''], [[0, 1], '24 + 35 = 59'], [[0, 1, 2], '59 + 16 = 75'], [[0, 2], '24 + 16 = 40'], [[0, 1, 2], '40 + 35 = 75']], 'Ten first is easier. The total is the same.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = I.three([18, 24, 12], 'Look at the ones. Which make a ten?'); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Find two that make a ten.', true];
    PV.ask(sc, { kind: 'who', say: '<em>35 + 21 + 15</em>. Who\'s right?', show: big('35 + 21 + 15'),
      opts: [{ name: 'Avi', say: '71', pic: PIC.avi }, { name: 'Chaim', say: '61', pic: PIC.chaim }, { name: 'Eli', say: '70', pic: PIC.eli }], right: 0,
      why: '5 + 5 make a ten. 35 + 15 = 50. 50 + 21 = <b>71</b>. Chaim forgot the ten. Eli added 35 + 15 as 49.', pay: 'Avi found the ten: 71.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look for two that make 10.', true]; PV.ask(sc, I.three(trio(false)), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = I.story(trio(false)); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five tables: the ten in the first and last, the last two, the first and last again with a small total, the first and last of 5s, the first two */
  var TABLES = [[[23, 31, 17], 'Table 1'], [[16, 22, 34], 'Table 2'], [[28, 19, 12], 'Table 3'], [[45, 26, 15], 'Table 4'], [[37, 13, 24], 'Table 5']], ti = 0;
  S.push({ id: 'big', sec: 'build', label: 'Set the tables', run: function bigRun(sc) {
    var t = TABLES[ti], it = I.three(t[0], t[1] + ' gets 3 trays. Find the ten!');
    it.pay = t[1] + ' gets ' + it.n + ' rugelach.';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: t[1], slip: t[0].join(' + ') + ' = ' + it.n }); ti++; if (ti < TABLES.length) bigRun(sc); else PV.go(); },
      { head: '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Table ' + (ti + 1) + ' of ' + TABLES.length + '</p>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Set the tables', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which table got the most?', opts: ['Table 2: 72', 'Table 4: 86', 'Table 5: 74'], right: 1, n: 'Table 4',
      why: '86 is the biggest. 8 tens beats 7 tens.', pay: 'Table 4: 86!' }, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali got 70. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali"><b class="num">27 + 40 + 13 = 70</b></div>',
      opts: ['He lost the ten from 7 + 3.', 'He took away.', 'He added 40 twice.'], right: 0, n: 'lost the ten',
      why: '7 + 3 = 10: that is one more ten. 27 + 13 = 40. 40 + 40 = 80.', pay: 'Never lose the ten!' }, 'learn', function () {
      PV.ask(sc, { kind: 'sum', n: 80, places: 2, say: 'Fix it. What is 27 + 40 + 13?', show: big('27 + 40 + 13'), why: why([27, 40, 13]), pay: '80!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(31, 89), b = R(11, a - 10); while (a % 10 >= b % 10) { a = R(31, 89); b = R(11, a - 10); }
    var lo = R(23, 57); while (lo % 10 === 0) lo++; var hi = (Math.floor(lo / 10) + R(2, 3)) * 10;
    var items = [
      { kind: 'diff', n: a - b, places: 2, say: 'Take away.', show: big(a + ' − ' + b) },
      { kind: 'pad', n: hi - lo, say: 'Count up.', show: big(lo + ' + <span style="color:#e0452b">?</span> = ' + hi), why: 'Hop to the next ten, then by tens: <b>' + (hi - lo) + '</b>.' },
      { kind: 'story', lines: ['Eli has ' + a + ' cups.', 'He gives ' + b + ' away.', 'How many are <b>left</b>?'], op: '-', a: a, b: b, n: a - b, whyOp: 'Some went away: <b>take away</b>.', why: a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' },
      I.head(trio(false))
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
    PV.show(sc, STAGE.say('I can add 3 numbers. <em>Find the ten!</em>') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Dovid and Zeidy bake together"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your Kiddush tables</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> add the ages of 3 people in your family.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-rugelach-plate.webp','A plate piled with rugelach'],['/pics/g2m-pinwheel-pastries-tray.webp','Rolled pastries on a baking tray'],['/pics/g2m-croissants-baking-tray.webp','Rows of croissants on a baking tray'],['/pics/g2m-cookies-cooling-rack.webp','Cookies cooling on a wire rack']], id: 'g2-add3', skill: 'I can add three numbers by finding a ten first.', builds: 'Adding with a trade', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
