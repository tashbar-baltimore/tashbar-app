/* v2/app/g6-math/int7a.js: Level 6 Math, integers: compare, add and subtract (MATH.NUM.L07.01 on the map; 6.NS.C.5-7, 7.NS.A.1).
   I can compare, add and subtract integers. Builds on g6-math gcf7 and the number lines of Levels 3-5.
   Story (scene mode, 2026-12-21, seat L-68): a frosty morning; the boys and their rebbe read the thermometer on the wall
   (core-math-num0701-today). On the scene stands a big thermometer, a number line going up from −10° to 10°. He moves the temperature
   up (warmer) and down (colder) with the buttons and watches it go below zero; he taps the coldest or warmest day; he reads how far
   apart two temperatures are. Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Model (traditional): the number line, standing up: up is more, down is less; add a negative: go down; subtract: add the opposite.
   Kinds: cold (act: the coldest or warmest of three days), set (act: he sets the temperature: a story, an addition, a subtraction),
   pad (add with the keypad; how many degrees apart, with the thermometer drawn; subtract), pick (which addition is the same), who.
   Two-right test: the three days are different temperatures; every set has one end temperature on the thermometer.
   Mistake met head-on: −8 > −3 "because 8 > 3"; subtracting a minus (4 − (−3) is 4 + 3). Who's right turn: Binyamin. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/core-math-num0701-today.webp', alt: 'Teenage boys and their rebbe in coats look at an outdoor thermometer on a frosty morning',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var p = function (n) { return n < 0 ? '(' + sg(n) + ')' : String(n); };   /* a negative after a sign goes in ( ) */
  var dg = function (n) { return sg(n) + '°'; };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var nz = function (a, b) { var v; do { v = R(a, b); } while (!v); return v; };
  /* the thermometer on the scene: o = { t (the red level), start (a dashed line), marks: [[v, text]] on the right, lo, hi } */
  var LO = -10, HI = 10;
  var Y = function (v) { return 86 - (v - LO) / (HI - LO) * 76; };
  var thermo = function (o) { var h = '<div style="position:absolute;left:27%;top:3%;width:46%;height:94%;border-radius:18px;background:rgba(255,252,245,.86);pointer-events:none"></div>';
    h += '<div class="pv-tube" style="left:46%;top:' + (Y(HI) - 3) + '%;height:' + (Y(LO) - Y(HI) + 6) + '%"></div><div class="pv-bulb" style="left:44.5%;top:' + (Y(LO) + 1) + '%"></div>';
    if (o.t != null) h += '<div class="pv-red" style="left:47.2%;top:' + Y(o.t) + '%;height:' + (Y(LO) + 3 - Y(o.t)) + '%"></div>';
    for (var v = LO; v <= HI; v++) { var big = v % 5 === 0;
      h += '<div style="position:absolute;left:' + (big ? 41 : 42.5) + '%;width:' + (big ? 4.5 : 3) + '%;top:' + Y(v) + '%;border-top:' + (v === 0 ? 3 : big ? 2 : 1) + 'px solid #2a1a08;pointer-events:none"></div>';
      if (big) h += '<div class="pv-tlab" style="left:36%;top:' + Y(v) + '%">' + dg(v) + '</div>'; }
    if (o.start != null) h += '<div style="position:absolute;left:41%;width:14%;top:' + Y(o.start) + '%;border-top:3px dashed #1d5fb0;pointer-events:none"></div><div class="pv-vlab" style="left:62%;top:' + Y(o.start) + '%">start ' + dg(o.start) + '</div>';
    if (o.t != null && o.t !== o.start) h += '<div class="pv-vlab big" style="left:' + (o.start != null ? 66 : 60) + '%;top:' + Y(o.t) + '%">' + dg(o.t) + '</div>';
    (o.marks || []).forEach(function (m) { h += '<div style="position:absolute;left:41%;width:16%;top:' + Y(m[0]) + '%;border-top:3px solid #c0392b;pointer-events:none"></div><div class="pv-vlab" style="left:63%;top:' + Y(m[0]) + '%">' + m[1] + '</div>'; });
    return h; };
  var draw = function (o) { var el = $('#pvspots'); if (el) el.innerHTML = thermo(o); };
  /* the act: he sets the temperature with the buttons. o = { a (start), want, say, show, why, short } */
  var setAct = function (o) {
    var it = { kind: 'set', act: true, drawn: 1, a: o.a, want: o.want, ans: o.want, n: dg(o.want), say: o.say, show: o.show, short: o.short, why: o.why, pay: dg(o.want) + '!' };
    it.draw = function (sc, head, finish) { var t = o.a;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="td5">▼ 5</button><button class="trade" id="td1">▼ 1</button><button class="trade" id="tu1">▲ 1</button><button class="trade" id="tu5">▲ 5</button><button class="trade" id="tck">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { draw({ t: t, start: o.a }); $('#rl').textContent = 'Now: ' + dg(t); };
      var mv = function (d) { return function () { var n = t + d; if (n < LO || n > HI) return; t = n; STAGE.tone([[440 + t * 12, .05, .08, 'sine']]); show(); }; };
      $('#td5').onclick = mv(-5); $('#td1').onclick = mv(-1); $('#tu1').onclick = mv(1); $('#tu5').onclick = mv(5);
      $('#tck').onclick = function () { finish(t === o.want, dg(t), $('#tck'), t === o.want ? it.why : 'You set ' + dg(t) + '. ' + it.why); };
      show(); };
    it.auto = function (wrong) { var d = o.want - o.a + (wrong ? (o.want < HI ? 1 : -1) : 0), k;
      for (k = 0; k < Math.floor(Math.abs(d) / 5); k++) $(d > 0 ? '#tu5' : '#td5').click();
      for (k = 0; k < Math.abs(d) % 5; k++) $(d > 0 ? '#tu1' : '#td1').click(); $('#tck').click(); };
    return it; };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
  /* the act: the coldest or the warmest of three days */
  var coldAct = function () { var ns = [], d0 = R(0, 2);
    while (ns.length < 3) { var v = ns.length < 2 ? -R(1, 9) : R(-9, 6); if (ns.every(function (x) { return Math.abs(x - v) >= 3; })) ns.push(v); }
    ns = PV.shuf(ns); var warm = R(0, 1), want = warm ? Math.max.apply(null, ns) : Math.min.apply(null, ns), w = ns.indexOf(want), days = DAYS.slice(d0, d0 + 3);
    var it = { kind: 'cold', act: true, drawn: 1, temps: ns, warm: warm, ans: w, n: days[w], say: 'Which day was ' + (warm ? 'warmest' : 'coldest') + '?', show: tell('Think where each one is on the thermometer.'),
      short: (warm ? 'warmest of ' : 'coldest of ') + ns.map(dg).join(', '), pay: days[w] + '!',
      why: (warm ? 'Highest on the thermometer is warmest' : 'Lowest on the thermometer is coldest') + ': <b>' + days[w] + ', ' + dg(want) + '</b>.' };
    it.draw = function (sc, head, finish) {
      PV.show(sc, head + STAGE.say(it.say) + it.show); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var h = thermo({}); ns.forEach(function (v, j) { h += '<button class="pv-grp all" data-dy="' + j + '" style="left:75%;top:' + (12 + j * 27) + '%;width:22%;height:17%;font-size:clamp(9px,1vw,15px)">' + days[j] + '<br>' + dg(v) + '</button>'; });
      var el = $('#pvspots'); if (el) el.innerHTML = h;
      $$('[data-dy]').forEach(function (b) { b.onclick = function () { b.classList.add('on'); draw({ marks: ns.map(function (v, j) { return [v, days[j] + ' ' + dg(v)]; }) });
        finish(+b.dataset.dy === w, days[+b.dataset.dy], b, it.why); }; }); };
    it.auto = function (wrong) { $('[data-dy="' + (wrong ? (w + 1) % 3 : w) + '"]').click(); };
    return it; };
  var I = {
    cold: function () { return coldAct(); },
    /* a story: it warms or it drops; always below zero somewhere */
    move: function () { for (;;) { var a = R(-9, 9), c = nz(-9, 9), s = a + c; if (s < LO || s > HI || (a >= 0 && s >= 0) || Math.abs(c) < 2) continue;
      return setAct({ a: a, want: s, say: 'It is ' + dg(a) + '. It ' + (c > 0 ? 'warms up ' + c : 'drops ' + -c) + '°.', show: tell('Set the new temperature.'), short: dg(a) + (c > 0 ? ' up ' : ' down ') + Math.abs(c),
        why: (c > 0 ? 'Up ' + c : 'Down ' + -c) + ' from ' + dg(a) + ': ' + sg(a) + ' + ' + p(c) + ' = <b>' + dg(s) + '</b>.' }); } },
    /* an addition with a negative: set it on the thermometer */
    addX: function () { for (;;) { var a = R(-8, 8), b = nz(-9, 9), s = a + b; if (s < LO || s > HI || b > 0 && a >= 0) continue;
      return setAct({ a: a, want: s, say: 'Add on the thermometer.', show: B(sg(a) + ' + ' + p(b) + ' = ?'), short: sg(a) + ' + ' + p(b),
        why: 'Start at ' + dg(a) + '. ' + (b > 0 ? 'Plus ' + b + ': up ' + b : 'Plus ' + sg(b) + ': down ' + -b) + '. <b>' + sg(s) + '</b>.' }); } },
    /* a subtraction: add the opposite, then set it */
    subX: function () { for (;;) { var a = R(-8, 8), b = nz(-9, 9), d = a - b; if (d < LO || d > HI || (b > 0 && a >= b)) continue;
      return setAct({ a: a, want: d, say: 'Subtract on the thermometer.', show: B(sg(a) + ' − ' + p(b) + ' = ?'), short: sg(a) + ' − ' + p(b),
        why: sg(a) + ' − ' + p(b) + ' = ' + sg(a) + ' + ' + p(-b) + ': ' + (b > 0 ? 'down ' + b : 'up ' + -b) + '. <b>' + sg(d) + '</b>.' }); } },
    /* add with the keypad */
    add: function () { for (;;) { var a = nz(-15, 12), b = nz(-15, 12), s = a + b; if ((a > 0 && b > 0) || s === 0) continue;
      return { kind: 'pad', n: s, max: 3, neg: true, say: 'Add. Use − for below zero.', show: B(sg(a) + ' + ' + p(b) + ' = ?'), short: sg(a) + ' + ' + p(b),
        why: (a < 0 && b < 0 ? 'Both below zero: ' + -a + ' + ' + -b + ' = ' + -s + ', and it stays below zero. ' : 'Different signs: ' + Math.max(Math.abs(a), Math.abs(b)) + ' − ' + Math.min(Math.abs(a), Math.abs(b)) + ' = ' + Math.abs(s) + '. ' + sg(Math.abs(a) > Math.abs(b) ? a : b) + ' is farther from 0, so the answer is ' + (s < 0 ? 'below zero. ' : 'above zero. ')) + sg(a) + ' + ' + p(b) + ' = <b>' + sg(s) + '</b>.' }; } },
    /* how many degrees apart: night below zero, noon above; the thermometer is drawn */
    gap: function () { var lo = -R(2, 9), hi = R(1, 9), d = hi - lo;
      return { kind: 'pad', n: d, max: 2, say: 'How many degrees warmer at noon?', show: tell('Night: ' + dg(lo) + '. Noon: ' + dg(hi) + '.'), short: dg(lo) + ' to ' + dg(hi),
        sceneHtml: function () { return thermo({ t: hi, marks: [[lo, 'night ' + dg(lo)]] }); },
        why: 'Up ' + -lo + ' to 0, then up ' + hi + ' more. ' + hi + ' − ' + p(lo) + ' = ' + hi + ' + ' + -lo + ' = <b>' + d + '</b>.' }; },
    /* subtract: which addition is the same? */
    same: function () { var a = nz(-9, 9), b = nz(-9, 9);   /* a = 0 would print the third choice the same as the answer */
      return G4.shuf({ kind: 'pick', say: 'Which addition is the same?', show: B(sg(a) + ' − ' + p(b)), opts: [sg(a) + ' + ' + p(-b), sg(a) + ' + ' + p(b), sg(-a) + ' + ' + p(-b)], right: 0, n: sg(a) + ' + ' + p(-b), short: sg(a) + ' − ' + p(b),
        why: 'Subtract = add the opposite. The opposite of ' + sg(b) + ' is ' + sg(-b) + ': <b>' + sg(a) + ' + ' + p(-b) + '</b>.' }); },
    sub: function () { for (;;) { var a = R(-9, 9), b = nz(-9, 9), d = a - b; if (b > 0 && a >= b) continue;
      return { kind: 'pad', n: d, max: 3, neg: true, say: 'Subtract. Add the opposite.', show: B(sg(a) + ' − ' + p(b) + ' = ?'), short: sg(a) + ' − ' + p(b),
        why: sg(a) + ' − ' + p(b) + ' = ' + sg(a) + ' + ' + p(-b) + ' = <b>' + sg(d) + '</b>.' }; } }
  };
  var LEVELS = [
    { name: 'Level 1: below zero', n: 2, gen: function (k) { return [I.cold, I.move][k](); } },
    { name: 'Level 2: add', n: 2, gen: function (k) { return [I.addX, I.add][k](); } },
    { name: 'Level 3: subtract', n: 2, gen: function (k) { return [I.subX, I.gap][k](); } }
  ];
  var checkSet = function () { return [I.cold(), I.move(), I.subX(), I.same(), I.addX(), I.subX()]; };
  var S = [], bx = { stars: 1 };
  /* "Watch me" on the thermometer: each step { line, draw: function } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1800); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  /* teach it again, another way (L.reteach): screen ids teach9, then we9; then back to set C */
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: stop at <em>0</em> on the way.', [
      { draw: function () { draw({ t: -3, start: -3 }); }, line: 'It is ' + dg(-3) + '. It warms up 7°.' },
      { draw: function () { draw({ t: 0, start: -3 }); }, line: 'Up 3 gets to 0°.' },
      { draw: function () { draw({ t: 4, start: -3 }); }, line: '7 − 3 = 4 more. Up 4: 4°.' },
      { draw: function () { draw({ t: 4, start: -3 }); }, line: 'So ' + sg(-3) + ' + 7 = 4.' }],
    I.move, 'Go to 0 first. Then the rest.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Numbers <em>below zero</em>.') + '<p class="hline">A frosty morning. The boys read the thermometer.</p>');
    draw({ t: -4 });
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 635, max: 4, say: 'Warm-up! Subtract.', show: B('1,000 − 365 = ?'), short: '1,000 − 365', why: '1,000 − 300 = 700. 700 − 65 = <b>635</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, say: 'Warm-up! The GCF.', show: B('GCF of 12 and 16 = ?'), short: 'GCF 12, 16', why: '12: 1, 2, 3, 4, 6, 12. 16: 1, 2, 4, 8, 16. The biggest in both: <b>4</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: below zero', run: function (sc) {
    demo(sc, 'Lower is <em>less</em>.', [
      { draw: function () { draw({}); }, line: 'Below 0° come ' + dg(-1) + ', ' + dg(-2) + ', ' + dg(-3) + '.' },
      { draw: function () { draw({ marks: [[-3, 'Monday ' + dg(-3)], [-8, 'Sunday ' + dg(-8)]] }); }, line: dg(-8) + ' is lower than ' + dg(-3) + '.' },
      { draw: function () { draw({ marks: [[-3, 'Monday ' + dg(-3)], [-8, 'Sunday ' + dg(-8)]] }); }, line: 'Lower is colder: ' + sg(-8) + ' < ' + sg(-3) + '.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Lower on the thermometer is colder.', false]; PV.ask(sc, I.cold(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which is higher on the thermometer?', true];
    PV.ask(sc, { kind: 'who', say: 'Which is greater, ' + sg(-8) + ' or ' + sg(-3) + '? Who\'s right?', show: B(sg(-8) + ' or ' + sg(-3)),
      opts: [{ name: 'Avrumi', say: sg(-8) + ', because 8 is more than 3.', pic: PIC.avrumi }, { name: 'Binyamin', say: sg(-3) + '. It is higher.', pic: PIC.binyamin }, { name: 'Dovid', say: 'They are the same.', pic: PIC.dovid }], right: 1,
      why: sg(-3) + ' is higher, so it is greater. Avrumi looked at 8 and 3 only. ' + dg(-3) + ' is warmer than ' + dg(-8) + '.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: add', run: function (sc) {
    demo(sc, 'Plus goes <em>up</em>. Plus a minus goes down.', [
      { draw: function () { draw({ t: -3, start: -3 }); }, line: sg(-3) + ' + 5. Start at ' + dg(-3) + '.' },
      { draw: function () { draw({ t: 2, start: -3 }); }, line: 'Up 5: ' + sg(-3) + ' + 5 = 2.' },
      { draw: function () { draw({ t: 4, start: 4 }); }, line: '4 + ' + p(-6) + '. Start at 4°.' },
      { draw: function () { draw({ t: -2, start: 4 }); }, line: 'Plus ' + sg(-6) + ': down 6. ' + sg(-2) + '.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Warms: go up. Drops: go down.', false]; PV.ask(sc, I.move(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Plus a minus number: go down.', false]; PV.ask(sc, I.addX(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: subtract', run: function (sc) {
    demo(sc, 'Subtract: <em>add the opposite</em>.', [
      { draw: function () { draw({ t: 3, start: 3 }); }, line: '3 − 7 = 3 + ' + p(-7) + '.' },
      { draw: function () { draw({ t: -4, start: 3 }); }, line: 'Down 7: ' + sg(-4) + '.' },
      { draw: function () { draw({ t: 4, start: 4 }); }, line: '4 − ' + p(-3) + ' = 4 + 3.' },
      { draw: function () { draw({ t: 7, start: 4 }); }, line: 'Up 3: 7.' }]);
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Change − to +. Then change the sign of the second number.', true]; PV.ask(sc, I.same(), 'learn', PV.go); } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['First write it as + the opposite.', false]; PV.ask(sc, I.subX(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Lower is less. Subtract: <em>add the opposite</em>!', pic: PIC.scene, alt: PIC.alt, title: 'You read the cold', home: 'Look at the weather this week. Which day is coldest? How many degrees colder?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.NUM.L07.01' }, shufPicks: true, id: 'g6-int7a', skill: 'I can compare, add and subtract integers.', builds: 'The GCF and LCM, and the number line', grower: { label: 'Degrees read', slots: 24 }, reteach: reteach, screens: S }); });
})();
