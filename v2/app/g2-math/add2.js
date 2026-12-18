/* v2/app/g2-math/add2.js: Grade 2 Math, Unit 2 (add and subtract within 100), Lesson 3, from 1.0 MATH.OPS (Grade 2 count up / missing addend).
   I can count up to find how far apart two numbers are. Builds on Unit 2 Lesson 2 (take away with a break) and PV Lesson 4 (10 more).
   Story: Zeidy needs 80 rugelach for the Kiddush. He has 47. How many more? Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-f-l0306-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  /* the hops a boy makes: ones up to the next ten, then tens, then the last ones */
  var plan = function (a, b) { var h = [], p = a, up = Math.min(b, Math.ceil(a / 10) * 10); while (p < up) { h.push(1); p++; } while (p + 10 <= b) { h.push(10); p += 10; } while (p < b) { h.push(1); p++; } return h; };
  var why = function (a, b) { var t = Math.ceil(a / 10) * 10, d = b - a;
    if (t >= b || t === a) return 'Hop tens, then ones: ' + a + ' to ' + b + ' is <b>' + d + '</b>.';
    var e = Math.floor(b / 10) * 10, parts = [t - a].concat(e > t ? [e - t] : []).concat(b > e ? [b - e] : []);
    return a + ' to ' + t + ' is ' + (t - a) + '.' + (e > t ? ' ' + t + ' to ' + e + ' is ' + (e - t) + '.' : '') + (b > e ? ' ' + e + ' to ' + b + ' is ' + (b - e) + '.' : '') + ' ' + parts.join(' + ') + ' = <b>' + d + '</b>.'; };
  var big = function (s) { return '<div class="num" style="text-align:center;font-size:44px">' + s + '</div>'; };
  var pairT = function () { var a = R(21, 68); while (a % 10 === 0) a++; return [a, (Math.floor(a / 10) + R(2, 3)) * 10]; };      /* to a ten: 43 to 70 */
  var pairA = function () { for (;;) { var a = R(18, 59), b = R(a + 15, 96); if (a % 10 && b % 10 && b - a >= 15) return [a, b]; } }; /* any: 36 to 82 */
  var I = {
    hop: function (p, say) { return { kind: 'hop', from: p[0], to: p[1], n: p[1] - p[0], say: say || ('Hop from ' + p[0] + ' to <em>' + p[1] + '</em>.'), short: p[0] + ' → ' + p[1], why: why(p[0], p[1]) }; },
    miss: function (p) { return { kind: 'pad', n: p[1] - p[0], say: 'What number is missing?', show: big(p[0] + ' + <span style="color:#e0452b">?</span> = ' + p[1]), short: p[0] + ' + ? = ' + p[1], why: 'Count up from ' + p[0] + '. ' + why(p[0], p[1]) }; },
    diff: function (p) { return { kind: 'diff', n: p[1] - p[0], places: 2, say: 'Count up to take away.', show: big(p[1] + ' − ' + p[0]), short: p[1] + ' − ' + p[0], why: 'Count up from ' + p[0] + '. ' + why(p[0], p[1]) }; }
  };
  var LEVELS = [
    { name: 'Level 1: hop to a ten', n: 4, gen: function (k) { var p = pairT(); return [I.hop, I.hop, I.miss, I.hop][k](p); } },
    { name: 'Level 2: hop past a ten', n: 4, gen: function (k) { var p = pairA(); return [I.hop, I.miss, I.hop, I.diff][k](p); } },
    { name: 'Level 3: in your head', n: 4, gen: function (k) { var p = k < 2 ? pairT() : pairA(); return k % 2 ? I.diff(p) : I.miss(p); } }
  ];
  var checkSet = function () { return [I.miss(pairT()), I.diff(pairT()), I.hop(pairA()), I.miss(pairA()), I.diff(pairA()), I.miss(pairA())]; };


  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'More for the Kiddush', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy needs <em>80</em> rugelach.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Dovid and Zeidy take a tray out of the oven"><div class="side">' +
      '<p>The Kiddush needs <b>80</b> rugelach.</p><p>Zeidy has <b>47</b>.</p><p>How many more should he bake?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'More for the Kiddush', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Does Zeidy have enough?', show: '<div class="order">Needs 80 · Has 47</div>', opts: ['No, he needs more.', 'Yes, just enough.', 'Yes, he has extra.'], keep: true, right: 0, n: 'needs more', why: '47 is less than 80. He needs more. How many more? Let\'s learn!', pay: 'He needs more!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'jump', n: 67, places: 2, say: 'Warm-up! What is <em>10 more</em> than 57?', show: big('57 + 10'), why: 'One more tray: 5 tens become 6. <b>67</b>.', pay: 'One hop of ten: 67.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, say: 'Warm-up! 36 and <em>what</em> make 40?', show: big('36 + <span style="color:#e0452b">?</span> = 40'), why: '37, 38, 39, 40: 4 hops. <b>4</b>.', pay: '4 more make 40.' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, a, b, steps, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + '<div id="wl"></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var draw = function () { var hs = steps.slice(0, k).reduce(function (x, y) { return x.concat(y); }, []), at = hs.reduce(function (x, y) { return x + y; }, a); PV.$('#wl').innerHTML = PV.hopline(a, b, at, hs); };
    draw();
    var more = function () { k++; draw(); var li = PV.$$('.steps li')[k - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn', run: function (sc) {
    worked(sc, 'Watch me count up from <em>47 to 80</em>.', 47, 80, [[1, 1, 1], [10, 10, 10], []],
      ['Small hops to the next ten: 48, 49, 50. That is 3.', 'Big hops of ten: 60, 70, 80. That is 30.', 'Add the hops: 3 + 30 = <b>33</b>.'], '47 + 33 = 80');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: past a ten', run: function (sc) {
    worked(sc, 'Now <em>38 to 62</em>.', 38, 62, [[1, 1], [10, 10], [1, 1], []],
      ['Hop to 40. That is 2.', 'Hop tens to 60. That is 20.', 'Hop on to 62. That is 2.', '2 + 20 + 2 = <b>24</b>.'], '38 + 24 = 62');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: take away', run: function (sc) {
    worked(sc, 'Count up to do <em>62 − 38</em>.', 38, 62, [[1, 1, 10, 10, 1, 1], []],
      ['62 − 38 asks: how far from 38 to 62?', 'We just hopped it: <b>24</b>. No breaking!'], '62 − 38 = 24');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.ask(sc, I.hop([56, 90], 'Hop to 60 first. Then hop tens.'), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Hop to the next ten first.', true];
    PV.ask(sc, { kind: 'who', say: 'How far from 46 to 70? Who\'s right?', show: big('46 → 70'),
      opts: [{ name: 'Chaim', say: '36', pic: PIC.chaim }, { name: 'Eli', say: '34', pic: PIC.eli }, { name: 'Avi', say: '24', pic: PIC.avi }], right: 2,
      why: 'Chaim did 7 − 4 and 6 − 0. Hop it: 46 to 50 is 4. 50 to 70 is 20. <b>24</b>. Eli hopped 46 to 50 as 4, then 50 to 80.', pay: 'Avi counted up: 24.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hop to a ten. Then hop the rest.', true]; PV.ask(sc, I.hop([29, 65]), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = I.miss([38, 70]); it.say = 'Count up in your head.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five orders that differ: hop to a ten then tens, a hop with ones at both ends, a hop to 100, a short hop that lands on a ten, a long one */
  var ORD = [[54, 90, 'The shul'], [35, 72, 'The Levi simcha'], [68, 100, 'Zeidy\'s shiur'], [47, 60, 'The Kollel'], [29, 85, 'The school']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Bake the rest', run: function bigRun(sc) {
    var o = ORD[oi], it = I.hop([o[0], o[1]], o[2] + ' needs ' + o[1] + '. We have ' + o[0] + '.');
    it.pay = 'Bake ' + (o[1] - o[0]) + ' more!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[2], slip: o[0] + ' + ' + (o[1] - o[0]) + ' = ' + o[1] }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      { head: '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Order ' + (oi + 1) + ' of ' + ORD.length + '</p>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Bake the rest', run: function (sc) {
    PV.ask(sc, { kind: 'sum', n: 73, places: 2, say: 'How many for the first two orders?', show: big('36 + 37'), why: '6 + 7 = 13: trade a tray. 3 + 3 + 1 = 7 tens. <b>73</b>.', pay: '73 more rugelach!' }, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali hopped 47 to 80. He says 30. What went wrong?',
      show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali"><div style="flex:1">' + PV.hopline(47, 80, 80, [10, 10, 10, 1, 1, 1]) + '</div></div>',
      opts: ['He forgot the 3 small hops.', 'He hopped past 80 by mistake.', 'He should add 47 and 80 together.'], right: 0, n: 'forgot the small hops',
      why: 'Count every hop: 10 + 10 + 10 + 1 + 1 + 1 = 33.', pay: 'Count every hop!' }, 'learn', function () {
      var it = I.miss([47, 80]); it.say = 'Fix it. 47 and what make 80?'; it.pay = '33!'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(31, 89), b = R(11, a - 10); while (a % 10 >= b % 10) { a = R(31, 89); b = R(11, a - 10); }
    var p = [R(25, 47), R(15, 49)], c = R(2, 8) * 100 + R(1, 9) * 10 + R(1, 9), q = pairA();
    var items = [
      { kind: 'diff', n: a - b, places: 2, say: 'Take away. Break a tray if you must.', show: big(a + ' − ' + b) },
      { kind: 'sum', n: p[0] + p[1], places: 2, say: 'Add them.', show: big(p[0] + ' + ' + p[1]) },
      { kind: 'jump', n: c + 100, say: 'What is <em>100 more</em> than ' + c + '?', show: big(c + ' + 100'), why: 'One more box: only the hundreds change. <b>' + (c + 100) + '</b>.' },
      I.miss(q)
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
    PV.show(sc, STAGE.say('I can <em>count up</em> to find how far!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Dovid and Zeidy bake together"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your baking orders</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> you read 45 pages. The book has 70. How many are left?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-rugelach-plate.webp','A plate piled with rugelach'],['/pics/g2m-pinwheel-pastries-tray.webp','Rolled pastries on a baking tray'],['/pics/g2m-croissants-baking-tray.webp','Rows of croissants on a baking tray'],['/pics/g2m-cookies-cooling-rack.webp','Cookies cooling on a wire rack']], id: 'g2-add2', skill: 'I can count up to find how far apart two numbers are.', builds: 'Taking away with a break', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
