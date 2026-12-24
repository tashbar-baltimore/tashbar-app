/* v2/app/g6-math/int7b.js: Level 6 Math, multiply and divide integers (MATH.NUM.L08.02 on the map; 7.NS.A.2).
   I can multiply and divide integers. Builds on g6-math int7a (add and subtract integers).
   Story (scene mode, 2026-12-21, seat L-68): the same frosty morning as int7a (core-math-num0701-today), the thermometer now from −30°
   to 30°. It drops the same each hour: he hops the temperature one hour at a time (3 hours of −4°: 3 × (−4)). He goes back in time
   (it has been dropping 3° each hour: 4 hours ago it was 12° warmer: (−4) × (−3) = 12). He finds the change of one hour from the
   change of many (divide). Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Model (traditional): repeated hops on the number line, standing up; going back in time undoes the drops; the pattern table.
   Kinds: hops (act: so many hours later or ago), share (act: the change each hour), pad (multiply, divide, the pattern), pick (the sign), who.
   Two-right test: every hop and share item has one end on the thermometer; the sign pick has 0 now and then, so each choice is right somewhere.
   Mistake met head-on: −3 × −4 = −12. Who's right turn: Binyamin. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/core-math-num0701-today.webp', alt: 'Teenage boys and their rebbe in coats look at an outdoor thermometer on a frosty morning',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var p = function (n) { return n < 0 ? '(' + sg(n) + ')' : String(n); };
  var dg = function (n) { return sg(n) + '°'; };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var nz = function (a, b) { var v; do { v = R(a, b); } while (!v); return v; };
  var rule = function (a, b) { return a === 0 || b === 0 ? 'A 0 makes 0.' : (a < 0) === (b < 0) ? 'Same signs: positive.' : 'Different signs: negative.'; };
  /* the thermometer, −30° to 30°: o = { t, start, dots: [values hopped through], marks: [[v, text]] } */
  var LO = -30, HI = 30;
  var Y = function (v) { return 86 - (v - LO) / (HI - LO) * 76; };
  var thermo = function (o) { var h = '<div style="position:absolute;left:27%;top:3%;width:46%;height:94%;border-radius:18px;background:rgba(255,252,245,.86);pointer-events:none"></div>';
    h += '<div class="pv-tube" style="left:46%;top:' + (Y(HI) - 3) + '%;height:' + (Y(LO) - Y(HI) + 6) + '%"></div><div class="pv-bulb" style="left:44.5%;top:' + (Y(LO) + 1) + '%"></div>';
    if (o.t != null) h += '<div class="pv-red" style="left:47.2%;top:' + Y(o.t) + '%;height:' + (Y(LO) + 3 - Y(o.t)) + '%"></div>';
    for (var v = LO; v <= HI; v += 5) { var big = v % 10 === 0;
      h += '<div style="position:absolute;left:' + (big ? 41 : 42.5) + '%;width:' + (big ? 4.5 : 3) + '%;top:' + Y(v) + '%;border-top:' + (v === 0 ? 3 : big ? 2 : 1) + 'px solid #2a1a08;pointer-events:none"></div>';
      if (big) h += '<div class="pv-tlab" style="left:36%;top:' + Y(v) + '%">' + dg(v) + '</div>'; }
    (o.dots || []).forEach(function (v) { h += '<div class="pv-hopdot" style="left:55%;top:' + Y(v) + '%"></div>'; });
    if (o.start != null) h += '<div style="position:absolute;left:41%;width:14%;top:' + Y(o.start) + '%;border-top:3px dashed #1d5fb0;pointer-events:none"></div><div class="pv-vlab" style="left:63%;top:' + Y(o.start) + '%">now ' + dg(o.start) + '</div>';
    if (o.t != null && o.t !== o.start) h += '<div class="pv-vlab big" style="left:' + (o.start != null ? 66 : 60) + '%;top:' + Y(o.t) + '%">' + dg(o.t) + '</div>';
    (o.marks || []).forEach(function (m) { h += '<div class="pv-vlab" style="left:84%;top:' + Y(m[0]) + '%">' + m[1] + '</div>'; });
    var el = $('#pvspots'); if (el) el.innerHTML = h; };
  var path = function (d, n) { var a = []; for (var i = 1; i < n; i++) a.push(d * i); return a; };
  /* the act: the temperature changes d each hour; he hops it h hours later (ago: false) or back h hours (ago: true), from 0° */
  var hopsAct = function (o) { o = o || {}; var ago = !!o.ago, d = o.d || (R(0, 3) ? -R(2, 5) : R(2, 5)), h = o.h || R(2, 6), want = ago ? -h * d : h * d;
    var word = d < 0 ? 'drops ' + -d : 'rises ' + d;
    var it = { kind: 'hops', act: true, drawn: 1, d: d, h: h, ago: ago, ans: want, want: want, n: dg(want),
      say: ago ? 'It ' + word + '° each hour. It is 0° now. What was it ' + h + ' hours ago?' : 'It is 0°. It ' + word + '° each hour. What is it in ' + h + ' hours?',
      show: tell(ago ? 'Hop back one hour at a time.' : 'Hop one hour at a time.'), short: (ago ? h + ' h ago, ' : h + ' h later, ') + p(d) + ' an hour', pay: dg(want) + '!',
      why: ago ? 'Going back undoes the change: ' + (d < 0 ? 'up ' + -d : 'down ' + d) + ' for each hour. ' + p(-h) + ' × ' + p(d) + ' = <b>' + dg(want) + '</b>.'
        : h + ' hours of ' + p(d) + ': ' + h + ' × ' + p(d) + ' = <b>' + dg(want) + '</b>.' };
    it.draw = function (sc, head, finish) { var t = 0, hops = 0, s = Math.abs(d);
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hdn">▼ ' + s + '°</button><button class="trade" id="hup">▲ ' + s + '°</button><button class="trade" id="hck">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { var ds = []; for (var i = 1; i < Math.abs(hops); i++) ds.push(i * s * (hops > 0 ? 1 : -1)); thermo({ t: t, start: 0, dots: ds });
        $('#rl').textContent = hops ? Math.abs(hops) + (Math.abs(hops) > 1 ? ' hops ' : ' hop ') + (hops > 0 ? 'up' : 'down') + ': ' + dg(t) : 'Now: 0°'; };
      var mv = function (k) { return function () { var n = t + k * s; if (n < LO || n > HI) return; t = n; hops += k; STAGE.tone([[440 + t * 6, .05, .08, 'sine']]); show(); }; };
      $('#hdn').onclick = mv(-1); $('#hup').onclick = mv(1);
      $('#hck').onclick = function () { finish(t === want, dg(t), $('#hck'), t === want ? it.why : 'You hopped to ' + dg(t) + '. ' + it.why); };
      show(); };
    it.auto = function (wrong) { var k = want / Math.abs(d), n = Math.abs(k) - (wrong ? 1 : 0); for (var i = 0; i < n; i++) $(k > 0 ? '#hup' : '#hdn').click(); $('#hck').click(); };
    return it; };
  /* the act: it changed c in all over h hours, the same each hour; he sets the change of one hour */
  var shareAct = function () { var d = R(0, 3) ? -R(2, 5) : R(2, 5), h = R(2, 6), c = d * h;
    var it = { kind: 'share', act: true, drawn: 1, c: c, h: h, ans: d, want: d, n: dg(d), say: 'It got ' + Math.abs(c) + '° ' + (c < 0 ? 'colder' : 'warmer') + ' in ' + h + ' hours. The same each hour. How much each hour?',
      show: tell('Set the change for one hour.'), short: sg(c) + ' ÷ ' + h, pay: dg(d) + ' each hour!',
      why: sg(c) + ' ÷ ' + h + ' = <b>' + dg(d) + '</b> each hour. Check: ' + h + ' × ' + p(d) + ' = ' + sg(c) + '.' };
    it.draw = function (sc, head, finish) { var e = 0;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="sdn">▼ 1</button><button class="trade" id="sup">▲ 1</button><button class="trade" id="sck">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { thermo({ t: e * h, start: 0, dots: path(e, h), marks: [[c, (c < 0 ? 'colder' : 'warmer') + ' by ' + Math.abs(c) + '°']] });
        $('#rl').textContent = 'Each hour: ' + dg(e) + '. In ' + h + ' hours: ' + dg(e * h); };
      $('#sdn').onclick = function () { if ((e - 1) * h >= LO) { e--; show(); } };
      $('#sup').onclick = function () { if ((e + 1) * h <= HI) { e++; show(); } };
      $('#sck').onclick = function () { finish(e === d, dg(e), $('#sck'), e === d ? it.why : h + ' × ' + p(e) + ' = ' + sg(e * h) + ', not ' + sg(c) + '. ' + it.why); };
      show(); };
    it.auto = function (wrong) { var n = Math.abs(d) - (wrong ? 1 : 0); for (var i = 0; i < n; i++) $(d > 0 ? '#sup' : '#sdn').click(); $('#sck').click(); };
    return it; };
  var I = {
    later: function () { return hopsAct({ ago: false }); },
    ago: function () { return hopsAct({ ago: true }); },
    share: function () { return shareAct(); },
    /* the sign first (a 0 now and then, so each choice is right somewhere) */
    sign: function () { var k = R(0, 4), a = nz(-9, 9), b = nz(-9, 9), op = R(0, 1) ? '×' : '÷', show, v, q;
      if (k === 0) { a = 0; op = '×'; }
      if (op === '÷') { q = b; a = a * q; show = sg(a) + ' ÷ ' + p(q); v = a / q; } else { show = sg(a) + ' × ' + p(b); v = a * b; }
      var right = v === 0 ? 'Zero' : v > 0 ? 'Positive' : 'Negative';
      return G4.shuf({ kind: 'pick', say: 'Is the answer positive, negative or zero?', show: B(show), opts: [right].concat(['Positive', 'Negative', 'Zero'].filter(function (o) { return o !== right; })), right: 0, n: right, short: 'sign of ' + show,
        why: rule(a, op === '÷' ? q : b) + ' ' + show + ' = <b>' + sg(v) + '</b>.' }); },
    mul: function () { for (;;) { var a = nz(-9, 9), b = nz(-9, 9); if (a > 0 && b > 0) continue;
      return { kind: 'pad', n: a * b, max: 3, neg: true, say: 'Multiply. Sign first.', show: B(sg(a) + ' × ' + p(b) + ' = ?'), short: sg(a) + ' × ' + p(b), why: rule(a, b) + ' ' + Math.abs(a) + ' × ' + Math.abs(b) + ' = ' + Math.abs(a * b) + '. So <b>' + sg(a * b) + '</b>.' }; } },
    div: function () { for (;;) { var q = nz(-9, 9), b = nz(-9, 9), a = q * b; if (a > 0 && b > 0) continue;
      return { kind: 'pad', n: q, max: 2, neg: true, say: 'Divide. Think: what times ' + p(b) + '?', show: B(sg(a) + ' ÷ ' + p(b) + ' = ?'), short: sg(a) + ' ÷ ' + p(b),
        why: p(b) + ' × ' + p(q) + ' = ' + sg(a) + '. So ' + sg(a) + ' ÷ ' + p(b) + ' = <b>' + sg(q) + '</b>.' }; } },
    /* the pattern table: one row missing */
    pattern: function () { var b = -R(2, 5), rows = [3, 2, 1, 0, -1, -2], miss = R(3, 5), t = rows.map(function (a, i) { return '<div>' + sg(a) + ' × ' + p(b) + ' = ' + (i === miss ? '?' : sg(a * b)) + '</div>'; }).join('');
      return { kind: 'pad', n: rows[miss] * b, max: 2, neg: true, say: 'Follow the pattern. What is missing?', show: '<div class="tstory" style="font-size:24px;line-height:1.5">' + t + '</div>', short: sg(rows[miss]) + ' × ' + p(b),
        why: 'Each row goes up by ' + (-b) + '. So ' + sg(rows[miss]) + ' × ' + p(b) + ' = <b>' + sg(rows[miss] * b) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: hours later', n: 2, gen: function (k) { return [I.later, I.pattern][k](); } },
    { name: 'Level 2: hours ago', n: 2, gen: function (k) { return [I.ago, I.mul][k](); } },
    { name: 'Level 3: divide', n: 2, gen: function (k) { return [I.share, I.div][k](); } }
  ];
  var checkSet = function () { return [I.later(), I.ago(), I.share(), I.mul(), I.ago(), I.share()]; };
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
  var reteach = function (sc, back) { again(sc, back, 'Another way: follow the <em>pattern</em>.', [
      { draw: function () { thermo({ t: -6, marks: [[-6, '2 × ' + p(-3)]] }); }, line: '2 × ' + p(-3) + ' = ' + sg(-6) + '.' },
      { draw: function () { thermo({ t: -3, marks: [[-3, '1 × ' + p(-3)]] }); }, line: '1 × ' + p(-3) + ' = ' + sg(-3) + '. Up 3.' },
      { draw: function () { thermo({ t: 0, marks: [[0, '0 × ' + p(-3)]] }); }, line: '0 × ' + p(-3) + ' = 0. Up 3.' },
      { draw: function () { thermo({ t: 3, marks: [[3, sg(-1) + ' × ' + p(-3)]] }); }, line: sg(-1) + ' × ' + p(-3) + ' = 3. Up 3 again.' },
      { draw: function () { thermo({ t: 6, marks: [[6, sg(-2) + ' × ' + p(-3)]] }); }, line: sg(-2) + ' × ' + p(-3) + ' = 6. Minus times minus: plus.' }],
    I.ago, 'Going back undoes each drop: go up.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Multiply and divide numbers <em>below zero</em>.') + '<p class="hline">It keeps getting colder, hour by hour.</p>');
    thermo({ t: -15, start: 0, dots: [-5, -10] });
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3, max: 2, neg: true, say: 'Warm-up! Add.', show: B(sg(-6) + ' + 9 = ?'), short: sg(-6) + ' + 9', why: 'Start at ' + sg(-6) + '. Up 9: <b>3</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: -2, max: 2, neg: true, say: 'Warm-up! Add the opposite.', show: B('5 − 7 = ?'), short: '5 − 7', why: '5 + ' + p(-7) + ' = <b>' + sg(-2) + '</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: hours later', run: function (sc) {
    demo(sc, 'Times a minus: hops <em>down</em>.', [
      { draw: function () { thermo({ t: 0, start: 0 }); }, line: 'It is 0°. It drops 4° each hour.' },
      { draw: function () { thermo({ t: -4, start: 0 }); }, line: 'One hour: ' + dg(-4) + '.' },
      { draw: function () { thermo({ t: -12, start: 0, dots: [-4, -8] }); }, line: 'Three hours: three hops down.' },
      { draw: function () { thermo({ t: -12, start: 0, dots: [-4, -8] }); }, line: '3 × ' + p(-4) + ' = ' + sg(-12) + '.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Drops: hop down, once for each hour.', false]; PV.ask(sc, I.later(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: hours ago', run: function (sc) {
    demo(sc, 'Back in time: <em>undo</em> the drops.', [
      { draw: function () { thermo({ t: 0, start: 0 }); }, line: 'It drops 3° each hour. It is 0° now.' },
      { draw: function () { thermo({ t: 3, start: 0 }); }, line: 'One hour ago it was 3° warmer: 3°.' },
      { draw: function () { thermo({ t: 12, start: 0, dots: [3, 6, 9] }); }, line: 'Four hours ago: up 3 four times. 12°.' },
      { draw: function () { thermo({ t: 12, start: 0, dots: [3, 6, 9] }); }, line: sg(-4) + ' × ' + p(-3) + ' = 12. Minus times minus: plus.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Back in time: do the opposite of the change.', false]; PV.ask(sc, I.ago(), 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Same signs.', true];
    PV.ask(sc, { kind: 'who', say: 'What is ' + sg(-3) + ' × ' + p(-4) + '? Who\'s right?', show: B(sg(-3) + ' × ' + p(-4)),
      opts: [{ name: 'Avrumi', say: sg(-12) + '. A minus stays a minus.', pic: PIC.avrumi }, { name: 'Binyamin', say: '12. Same signs: plus.', pic: PIC.binyamin }, { name: 'Dovid', say: sg(-7) + '. I added them.', pic: PIC.dovid }], right: 1,
      why: 'Same signs: positive. 3 × 4 = <b>12</b>. Avrumi kept the minus. Dovid added.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same signs: plus. Different signs: minus.', true]; PV.ask(sc, I.sign(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: divide', run: function (sc) {
    demo(sc, 'Divide: the change of <em>one hour</em>.', [
      { draw: function () { thermo({ t: -20, start: 0, marks: [[-20, 'colder by 20°']] }); }, line: 'It got 20° colder in 4 hours.' },
      { draw: function () { thermo({ t: -20, start: 0, dots: [-5, -10, -15] }); }, line: 'Four equal hops down.' },
      { draw: function () { thermo({ t: -20, start: 0, dots: [-5, -10, -15] }); }, line: sg(-20) + ' ÷ 4 = ' + sg(-5) + ' each hour.' }]);
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Colder: the change is a minus. Divide by the hours.', false]; PV.ask(sc, I.share(), 'learn', PV.go); } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Divide the numbers. Then the sign.', true]; PV.ask(sc, I.div(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Same signs: <em>plus</em>. Different: <em>minus</em>.', pic: PIC.scene, alt: PIC.alt, title: 'You followed the cold', home: 'Check the outside temperature 3 mornings. Write each change with its sign.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.NUM.L08.02' }, shufPicks: true, id: 'g6-int7b', skill: 'I can multiply and divide integers.', builds: 'Adding and subtracting integers', grower: { label: 'Degrees read', slots: 24 }, reteach: reteach, screens: S }); });
})();
