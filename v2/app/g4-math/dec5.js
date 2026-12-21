/* v2/app/g4-math/dec5.js: Level 4 Math, decimals to thousandths: read, write, compare
   (program.json Level 4 "Decimals: tenths, hundredths, thousandths", MATH.FRAC.L05.04 and on to thousandths; 4.NF.C.6-7, 5.NBT.A.3).
   I can read, write and compare decimals to thousandths. Builds on g3-math/dec3 (tenths and hundredths, money with a point).
   UNIT WORLD (seat L-45-DEC, 2026-12-21): Zeidy's farm stand (g2-farm-stand-wide, library art); the counter holds his balance.
   dec5 weighs apples in kilograms, adec5 adds and takes away prices, mdec6 multiplies and divides them.
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows: The River Run W3).
   THE ACTS. weigh: a basket of apples on the left pan, its tag says 1.254 kg. He puts weights on the right pan (1 kg, 0.1, 0.01,
     0.001: each 10 times smaller), and the balance levels only when every place matches. Taps on a weight on the pan take it off.
   heavier: two baskets (0.4 kg and 0.38 kg); he taps the heavier one and the balance tips that way.
   Mistake met head-on: 0.38 > 0.4 because 38 > 4 (longer is not bigger), in the heavier act and the check's "Who's right?". */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/g2-farm-stand-wide.webp', alt: 'A wooden farm stand on a sunny autumn morning: a grandfather in a green apron, two boys with a basket, pumpkins and an apple tree',
    basket: '/pics/game-cart-baskets-1.webp', balt: 'A round woven basket heaped with red apples',
    eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var mix = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  var PL = ['tenths', 'hundredths', 'thousandths'];
  var pl = function (dg, p) { return +dg === 1 ? PL[p].slice(0, -1) : PL[p]; };   /* 1 tenth, 2 tenths */
  /* a number as thousandths (an integer): t = 2473 is 2.473; txt(t, places) writes it with that many places after the point */
  var txt = function (t, p) { p = p == null ? 3 : p; var s = String(t % 1000 + 1000).slice(1, 1 + p); return Math.floor(t / 1000) + (p ? '.' + s : ''); };
  var short = function (t) { return t % 10 ? txt(t, 3) : t % 100 ? txt(t, 2) : txt(t, 1); };   /* no zeros at the end */
  var val = function (t) { return t / 1000; };
  /* the place chart: ones . tenths hundredths thousandths; hi = the place (0-3) to light up */
  var chart = function (t, hi) { var d = [Math.floor(t / 1000), Math.floor(t / 100) % 10, Math.floor(t / 10) % 10, t % 10], H = ['ones', 'tenths', 'hundredths', 'thousandths'];
    var th = function (i) { return '<th style="padding:2px 2px;width:' + (i ? 76 : 44) + 'px;font-size:.68em;font-weight:600;color:#5a3a1a">' + H[i] + '</th>'; },
      td = function (i) { return '<td style="padding:2px 8px;font-size:1.5em;font-weight:800;border:2px solid #3a2510;background:' + (i === hi ? '#ffe08a' : '#fffdf5') + '">' + d[i] + '</td>'; };
    return '<div style="text-align:center"><table style="margin:0 auto;border-collapse:collapse;text-align:center"><tr>' + th(0) + '<th></th>' + th(1) + th(2) + th(3) + '</tr><tr>' +
      td(0) + '<td style="font-size:1.6em;font-weight:900;padding:0 2px">.</td>' + td(1) + td(2) + td(3) + '</tr></table></div>'; };
  /* three different digits after the point, none 0, and a different ones digit 0-3 */
  var num = function () { var d = mix([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), o = PV.pick([0, 1, 2, 3].filter(function (x) { return d.indexOf(x) < 0; })); return o * 1000 + d[0] * 100 + d[1] * 10 + d[2]; };   /* four different digits: 'the 3' is one place (chkl4b) */
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var LAST = '', nodup = function (mk) { return function () { var it, k = 0; do { it = mk.apply(null, arguments); k++; } while (it.short === LAST && k < 20); LAST = it.short; return it; }; };
  var BACK = '<div style="position:absolute;left:3%;top:20%;width:94%;height:78%;border-radius:18px;background:rgba(255,250,240,.55);pointer-events:none"></div>';
  var note = function (t) { return t ? '<div class="pv-vlab big" style="left:50%;top:12%">' + t + '</div>' : ''; };
  var SIZES = [[7, 13, '1 kg'], [5.2, 9.5, '0.1'], [3.8, 7, '0.01'], [2.8, 5, '0.001']];   /* each weight: width %, height %, label */
  /* ---- the balance on the counter: left holds a basket (its tag), right holds weights w = [ones, tenths, hundredths, thousandths]
     or a second basket; tilt -1 left down, 0 level, 1 right down ---- */
  var balance = function (o) { var el = $('#pvspots'); if (!el) return; var tl = o.tilt || 0, h = BACK, k, i;
    h += '<div style="position:absolute;left:49%;top:34%;width:2%;height:52%;background:#6b4a1a;border-radius:4px;pointer-events:none"></div>' +
      '<div style="position:absolute;left:40%;top:84%;width:20%;height:5%;background:#6b4a1a;border-radius:8px;pointer-events:none"></div>' +
      '<div style="position:absolute;left:16%;top:33%;width:68%;height:2.5%;background:#4a3a20;border-radius:6px;transform:rotate(' + (tl * 7) + 'deg);transition:transform .5s;pointer-events:none"></div>';
    var pan = function (cx, dy) { return '<div style="position:absolute;left:' + (cx - 14) + '%;top:' + (74 + dy) + '%;width:28%;height:3%;background:#8a8f99;border-radius:0 0 40px 40px;box-shadow:0 4px 0 #5b606a;transition:top .5s;pointer-events:none"></div>' +
      '<div style="position:absolute;left:' + cx + '%;top:' + (35 + dy) + '%;height:39%;border-left:2px solid #5b606a;transition:top .5s;pointer-events:none"></div>'; };
    var dl = tl < 0 ? 6 : tl > 0 ? -6 : 0, dr = -dl;   /* tilt -1: the left pan goes down */
    h += pan(24, dl) + pan(76, dr);
    var bask = function (cx, dy, lab, tap, side) { return '<img src="' + PIC.basket + '" alt="' + PIC.balt + '" ' + (tap ? 'class="g5b" data-s="' + side + '" role="button" ' : '') + 'style="position:absolute;left:' + (cx - 10) + '%;top:' + (50 + dy) + '%;width:20%;' + (tap ? 'cursor:pointer;z-index:3' : 'pointer-events:none') + ';transition:top .5s">' +
      '<div class="pv-vlab big" style="left:' + cx + '%;top:' + (47 + dy) + '%">' + lab + '</div>'; };
    h += bask(24, dl, o.left, o.tap, 0);
    if (o.right != null) h += bask(76, dr, o.right, o.tap, 1);
    else { var x = 64, base = 73.5 + dr;   /* weights stand on the right pan, biggest first */
      for (k = 0; k < 4; k++) for (i = 0; i < (o.w || [0, 0, 0, 0])[k]; i++) { var z = SIZES[k];
        h += '<div class="' + (o.take ? 'g5w' : '') + '" data-p="' + k + '" role="button" aria-label="' + z[2] + ' weight" style="position:absolute;left:' + x + '%;top:' + (base - z[1]) + '%;width:' + z[0] + '%;height:' + z[1] + '%;background:linear-gradient(#9aa3ad,#5b6470);border:2px solid #39414b;border-radius:5px 5px 3px 3px;color:#fff;font-weight:800;font-size:clamp(7px,' + (1.1 - k * .15) + 'vw,14px);display:flex;align-items:center;justify-content:center;transition:top .5s;' + (o.take ? 'cursor:pointer;z-index:3' : 'pointer-events:none') + '">' + z[2].replace(' kg', '') + '</div>';
        x += z[0] * .55; if (x > 84) { x = 64; base -= 6; } } }
    el.innerHTML = h + note(o.msg); };
  var sum = function (w) { return w[0] * 1000 + w[1] * 100 + w[2] * 10 + w[3]; };
  var parts = function (t) { return [Math.floor(t / 1000), Math.floor(t / 100) % 10, Math.floor(t / 10) % 10, t % 10]; };
  var NAMES = ['one', 'tenth', 'hundredth', 'thousandth'];
  var say4 = function (t) { var p = parts(t); return p.map(function (d, i) { return d + ' ' + NAMES[i] + (d === 1 ? '' : 's'); }).join(', '); };
  /* a reading to weigh: small digits, at least three places used, sometimes a 0 inside (1.205) */
  var reading = function () { var p = [R(0, 2), R(1, 5), R(0, 5), R(1, 5)]; if (R(0, 3) === 0) p[2] = 0; if (!p[0] && !p[2]) p[2] = R(1, 4); return sum(p); };
  /* THE WEIGH ACT */
  var weigh = function () { var t = reading();
    var it = { kind: 'weigh', act: true, drawn: 1, n: txt(t), short: 'weigh ' + txt(t), pay: txt(t) + ' kg. Level!',
      say: 'Make the scale level: ' + txt(t) + ' kg.', show: B(txt(t) + ' kg'),
      why: txt(t) + ' is ' + say4(t) + '. Put that many of each weight. <b>' + txt(t) + ' kg</b>.' };
    it.draw = function (sc, head, finish) { var w = [0, 0, 0, 0];
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="pbt">' +
        SIZES.map(function (z, k) { return '<button class="trade" data-add="' + k + '">+ ' + z[2] + (k ? ' kg' : '') + '</button>'; }).join('') + '<button class="trade" id="wg">Weigh</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function (tilt, msg) { balance({ left: txt(t) + ' kg', w: w, take: true, tilt: tilt || 0, msg: msg || 'Tap a weight to take it off' });
        $('#rl').innerHTML = w.map(function (d, k) { return d + ' × ' + SIZES[k][2]; }).join(' · ');
        $$('.g5w').forEach(function (el) { el.onclick = function () { var k = +el.dataset.p; if (w[k]) { w[k]--; show(); } }; }); };
      $$('[data-add]').forEach(function (b) { b.onclick = function () { var k = +b.dataset.add; if (w[k] < 9) { w[k]++; STAGE.tone([[300 + k * 120, .04, .06, 'triangle']]); show(); } else PV.info('9 is the most. 10 of these make the next bigger weight.'); }; });
      $('#wg').onclick = function () { var s = sum(w); show(s === t ? 0 : s < t ? -1 : 1, s === t ? 'Level!' : s < t ? 'Too light' : 'Too heavy');
        finish(s === t, txt(s) + ' kg', $('#wg'), s === t ? it.why : 'Your weights make ' + txt(s) + ' kg. ' + it.why); };
      show(); };
    it.auto = function (wrong) { var p = parts(t); if (wrong) p[3] = p[3] < 9 ? p[3] + 1 : 0;
      p.forEach(function (d, k) { for (var i = 0; i < d; i++) $('[data-add="' + k + '"]').click(); }); $('#wg').click(); };
    return it; };
  /* THE HEAVIER ACT: two baskets, he taps the heavier one */
  var heavier = function (kind) { var a, b, pa, pb;
    kind = kind || PV.pick(['long', 'long', 'long3', 'plain']);
    if (kind === 'long') { var x = R(2, 9), y = R(1, x - 1), z = R(1, 9); a = x * 100; b = y * 100 + z * 10; pa = 1; pb = 2; }
    else if (kind === 'long3') { var x2 = R(1, 9), y2 = R(1, 9), z2 = R(1, 9); a = x2 * 100 + y2 * 10; b = x2 * 100 + (y2 - 1) * 10 + z2; pa = 2; pb = 3; }
    else { var x4 = R(1, 9), y4 = R(0, 9), z4 = R(1, 8); a = x4 * 100 + y4 * 10 + z4; b = a + R(1, 9 - z4); pa = 3; pb = 3; }
    if (R(0, 1)) { var s = a; a = b; b = s; s = pa; pa = pb; pb = s; }
    var la = txt(a, pa), lb = txt(b, pb), big = a > b ? 0 : 1, bl = big ? lb : la;
    var it = { kind: 'heavier', act: true, drawn: 1, n: bl, short: la + ' or ' + lb, pay: bl + ' kg is heavier!',
      say: 'Tap the heavier basket.', show: B(la + ' kg &nbsp; or &nbsp; ' + lb + ' kg'),
      why: 'Give them the same places: ' + txt(a) + ' and ' + txt(b) + '. Compare from the left. <b>' + bl + ' kg</b> is heavier.' };
    it.draw = function (sc, head, finish) {
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl">Line up the points in your head first.</div><div class="hopbtns" id="pbt"></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      balance({ left: la + ' kg', right: lb + ' kg', tap: true, msg: 'Which side goes down?' });
      $$('.g5b').forEach(function (el) { el.onclick = function () { var s = +el.dataset.s;
        balance({ left: la + ' kg', right: lb + ' kg', tilt: big ? 1 : -1, msg: bl + ' kg goes down' });
        finish(s === big, s ? lb : la, $('#rl'), s === big ? it.why : (s ? lb : la) + ' kg is lighter. ' + it.why); }; }); };
    it.auto = function (wrong) { $('[data-s="' + (wrong ? 1 - big : big) + '"]').click(); };
    return it; };
  weigh = nodup(weigh); heavier = nodup(heavier);
  var chartOn = function (t, hi, msg) { var el = $('#pvspots'); if (!el) return; el.innerHTML = BACK + '<div style="position:absolute;left:10%;top:36%;width:80%;font-size:clamp(14px,2.2vw,28px);pointer-events:none">' + chart(t, hi) + '</div>' + note(msg); };
  /* what a digit is worth: a pick on the place chart (kept from the first version) */
  var worth = function () { var t = num(), p = R(0, 2), dg = [Math.floor(t / 100) % 10, Math.floor(t / 10) % 10, t % 10][p];
    return { kind: 'pick', say: 'What is the <em>' + dg + '</em> worth?', show: B(txt(t) + ' kg'), sceneHtml: function () { chartOn(t, p + 1, txt(t) + ' kg'); return $('#pvspots').innerHTML; },
      opts: [dg + ' ' + pl(dg, p), dg + ' ' + pl(dg, (p + 1) % 3), dg + ' ' + pl(dg, (p + 2) % 3)], right: 0, n: dg + ' ' + pl(dg, p), short: dg + ' in ' + txt(t),
      why: 'The ' + dg + ' is ' + ['1', '2', '3'][p] + ' place' + (p ? 's' : '') + ' after the point: <b>' + dg + ' ' + pl(dg, p) + '</b>.' }; };
  var who = function () { var x = R(3, 8), y = R(1, x - 1), z = R(1, 9), a = txt(x * 100, 1), b = '0.' + y + z;
    return { kind: 'who', say: 'Which is heavier: ' + a + ' kg or ' + b + ' kg?', show: B(a + ' &nbsp; ' + b), sceneHtml: function () { balance({ left: a + ' kg', right: b + ' kg', msg: '' }); return $('#pvspots').innerHTML; },
      opts: [{ name: 'Avi', say: b + ': ' + y + z + ' is more than ' + x + '.', pic: PIC.avi }, { name: 'Naftali', say: a + ': ' + a + ' is ' + a + '0, and ' + x + '0 is more than ' + y + z + '.', pic: PIC.naftali }, { name: 'Eli', say: 'They weigh the same.', pic: PIC.eli }], right: 1, n: 'Naftali',
      short: a + ' or ' + b + ' who', why: a + ' = ' + a + '0. ' + x + ' tenths is more than ' + y + ' tenths. <b>' + a + ' kg</b> is heavier. Longer is not bigger.', pay: 'Naftali lined up the points!' }; };
  var LEVELS = [
    { name: 'Weigh the apples', n: 2, gen: function (k) { return [weigh, function () { return heavier(); }][k](); } },
    { name: 'Which is heavier?', n: 2, gen: function (k) { return [function () { return heavier('long'); }, weigh][k](); } },
    { name: 'Read the places', n: 2, gen: function (k) { return [worth, function () { return heavier('long3'); }][k](); } }
  ];
  var checkSet = function () { return [weigh(), heavier('long'), worth(), weigh(), heavier('long3'), who()]; };
  var S = [], bx = { stars: 1 };
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var reteach = function (sc, back) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    var steps = [
      { draw: function () { chartOn(1254, -1, '1.254 kg'); }, line: 'Another way: the place chart. 1.254 kg.' },
      { draw: function () { chartOn(1254, 3, '4 thousandths'); }, line: 'Each box is 10 times smaller than the box before it.' },
      { draw: function () { chartOn(400, 1, '0.4 = 0.400'); }, line: '0.4 kg: give it zeros. 0.400.' },
      { draw: function () { chartOn(380, 1, '0.380: 3 tenths'); }, line: '0.38 kg is 0.380. 4 tenths beat 3 tenths. 0.4 is heavier.' }];
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = ['Give both the same places. Then compare from the left.', false]; PV.ask(sc, heavier('long'), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, 'Another way: the <em>place chart</em>.', steps); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: read and compare <em>decimals</em>.') + '<p class="hline">Zeidy weighs apples in kilograms. His scale shows 3 places after the point.</p>');
    balance({ left: '1.254 kg', w: [1, 2, 5, 4], msg: '1 kg, 2 of 0.1, 5 of 0.01, 4 of 0.001' }); PV.next('Let\'s see');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.34, max: 4, dec: true, say: 'Warm-up! 3 tenths and 4 hundredths. Write it.', show: B('3 tenths, 4 hundredths = ?'), short: '0.34', why: 'Tenths first, then hundredths: <b>0.34</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me weigh', run: function (sc) {
    demo(sc, 'Watch me weigh <em>1.254 kg</em>.', [
      { draw: function () { balance({ left: '1.254 kg', w: [0, 0, 0, 0], tilt: -1, msg: '1.254 kg of apples' }); }, line: 'The basket is 1.254 kg.' },
      { draw: function () { balance({ left: '1.254 kg', w: [1, 0, 0, 0], tilt: -1, msg: '1 one: the 1 kg weight' }); }, line: '1 one: I put the 1 kg weight.' },
      { draw: function () { balance({ left: '1.254 kg', w: [1, 2, 0, 0], tilt: -1, msg: '2 tenths: two 0.1 kg' }); }, line: '2 tenths: two 0.1 kg weights.' },
      { draw: function () { balance({ left: '1.254 kg', w: [1, 2, 5, 0], tilt: -1, msg: '5 hundredths: five 0.01 kg' }); }, line: '5 hundredths: five 0.01 kg weights.' },
      { draw: function () { balance({ left: '1.254 kg', w: [1, 2, 5, 4], tilt: 0, msg: 'Level! 1.254 kg' }); }, line: '4 thousandths: four 0.001 kg. Level!' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Read each place after the point. Put that many of each weight.', false]; PV.ask(sc, weigh(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me compare', run: function (sc) {
    demo(sc, 'Watch me: <em>0.4 kg or 0.38 kg</em>?', [
      { draw: function () { balance({ left: '0.4 kg', right: '0.38 kg', msg: 'Which is heavier?' }); }, line: '0.38 looks bigger. 38 is more than 4. Careful!' },
      { draw: function () { balance({ left: '0.400 kg', right: '0.380 kg', msg: 'Same places: 0.400 and 0.380' }); }, line: 'Give 0.4 two zeros: 0.400.' },
      { draw: function () { balance({ left: '0.400 kg', right: '0.380 kg', tilt: -1, msg: '4 tenths beat 3 tenths' }); }, line: 'Tenths first: 4 is more than 3. 0.4 kg is heavier.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Give both the same places. Then compare from the left.', false]; PV.ask(sc, heavier('long'), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Each place is <em>10 times smaller</em>. Line up the points to compare.', pic: PIC.scene, alt: PIC.alt, title: 'The apples are weighed', home: 'Find a package with a weight like 0.454 kg. Read each place aloud.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'river', skill: 'MATH.FRAC.L05.04', lv: 'W3' }, shufPicks: true, id: 'g4-dec5', skill: 'I can read, write and compare decimals to thousandths.', builds: 'Tenths and hundredths (Level 3)', grower: { label: 'Baskets weighed', slots: 24 }, reteach: reteach, screens: S }); });
})();
