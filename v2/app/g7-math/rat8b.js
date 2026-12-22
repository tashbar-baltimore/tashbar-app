/* v2/app/g7-math/rat8b.js: Level 7 Math, multiply and divide rational numbers (MATH.NUM.L08.03 on the map; 7.NS.A.2, Pre-Algebra ch. 3).
   I can multiply and divide positive and negative decimals and fractions. Builds on g6-math int7b (sign rules), frac7 and dec7.
   Story (scene mode, 2026-12-21, seat L-68): the Yam HaMelach drops about 1.2 m every year. Over its photo, a measuring post stands in
   the sea, marked −3 m to 3 m around today's water level. He hops the water year by year: "in 4 years" goes on with the change; "4 years
   ago" undoes it (minus times minus is plus: the water was higher). He sets the change of one year that makes a total change (divide).
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows). Kinds: hops, share (acts), pick (the sign; fractions), pad (decimals), who.
   Mistake met head-on: −0.5 × (−0.4) = −0.2 (minus times minus kept the minus): years ago the water was higher.
   Two-right test: fraction choices differ in value, never only in form (−6/12 and −1/2 are never both there). */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/dead-sea-salt-shore.webp', alt: 'The Yam HaMelach: still turquoise water with white salt on the rocks, and desert cliffs behind',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var p = function (t) { return t.charAt(0) === '−' ? '(' + t + ')' : t; };
  var T = function (v, k) { return sg(Math.round(v * k) / k); };   /* a decimal with at most log10(k) places */
  var nz = function (a, b) { var v; do { v = R(a, b); } while (!v); return v; };
  var sgn = function () { return R(0, 1) ? 1 : -1; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : Math.abs(a); };
  var F = function (n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(Math.abs(n), d) || 1; n /= g; d /= g; return d === 1 ? sg(n) : (n < 0 ? '−' : '') + Math.abs(n) + '/' + d; };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var frac = function () { for (;;) { var d = R(2, 9), n = R(1, d - 1); if (gcd(n, d) === 1) return [n * sgn(), d]; } };
  /* the right fraction first, then two slips, all with different values; null if they clash */
  var three = function (list) { var vals = [], out = []; list.forEach(function (c) { var v = c[0] / c[1]; if (vals.every(function (w) { return Math.abs(w - v) > 1e-9; })) { vals.push(v); out.push(F(c[0], c[1])); } });
    if (out.length < 3) return null;
    /* MISTAKES 3e: aim the right one at a random place (smallest, middle, biggest) among the three, when the slips allow it */
    var want = R(0, 2), idx = [], i, j; for (i = 1; i < out.length; i++) for (j = i + 1; j < out.length; j++) idx.push([i, j]);
    idx = mix(idx); var rank = function (pr) { return [vals[pr[0]], vals[pr[1]]].filter(function (v) { return v < vals[0]; }).length; };
    var hit = idx.filter(function (pr) { return rank(pr) === want; })[0] || idx[0];
    return [out[0], out[hit[0]], out[hit[1]]]; };
  var SIGN = ['positive', 'negative', 'zero'];
  var I = {
    /* the sign first: positive, negative or zero (a zero factor about 1 time in 5) */
    sign: function () { var a = nz(-95, 95), b = nz(-9, 9), z = !R(0, 4), div = R(0, 1) && !z, sa = div ? sg(a / 10) : (z ? '0' : sg(a / 10)), want;
      var show = div ? sa + ' ÷ ' + p(sg(b / 10)) : sa + ' × ' + p(sg(b / 10));
      want = z ? 2 : (a > 0) === (b > 0) ? 0 : 1;
      return { kind: 'pick', say: 'Is the answer positive, negative or zero?', show: B(show), opts: SIGN.slice(), right: want, n: SIGN[want], short: 'sign of ' + show,
        why: z ? 'Zero times any number is <b>zero</b>.' : (want === 0 ? 'Same signs: <b>positive</b>.' : 'Different signs: <b>negative</b>.') }; },
    /* multiply decimals: tenths times tenths or a whole number */
    mul: function () { for (;;) { var a = nz(-49, 49), whole = R(0, 1), b = whole ? nz(-9, 9) : nz(-9, 9), k = whole ? 10 : 100, v = a * b / k; if (a % 10 === 0 || Math.abs(b) === 1 && whole) continue;
      var sb = whole ? sg(b) : sg(b / 10), show = sg(a / 10) + ' × ' + p(sb);
      return { kind: 'pad', n: Math.round(v * 100) / 100, max: 4, neg: true, dec: true, say: 'Multiply. The sign first.', show: B(show + ' = ' + Q), short: show,
        why: ((a > 0) === (b > 0) ? 'Same signs: plus. ' : 'Different signs: minus. ') + Math.abs(a) + ' × ' + Math.abs(b) + ' = ' + Math.abs(a * b) + (whole ? ', one place' : ', two places') + ': <b>' + T(v, 100) + '</b>.' }; } },
    /* divide decimals: the answer is a whole number or has one place */
    div: function () { for (;;) { var q = nz(-12, 12), b = nz(-9, 9), a = q * b; if (Math.abs(b) === 1 || Math.abs(q) < 2 || a % 10 === 0) continue;   /* a in tenths, b in tenths: a/10 ÷ b/10 = q */
      var show = sg(a / 10) + ' ÷ ' + p(sg(b / 10));
      return { kind: 'pad', n: q, max: 3, neg: true, dec: true, say: 'Divide. The sign first.', show: B(show + ' = ' + Q), short: show,
        why: ((q > 0) ? 'Same signs: plus. ' : 'Different signs: minus. ') + 'Move both points: ' + Math.abs(a) + ' ÷ ' + Math.abs(b) + ' = <b>' + sg(q) + '</b>.' }; } },
    /* multiply fractions with signs (slips: the other sign; divided instead) */
    fmul: function () { for (;;) { var x = frac(), y = frac(), o = three([[x[0] * y[0], x[1] * y[1]], [-x[0] * y[0], x[1] * y[1]], [x[0] * y[1], x[1] * y[0]], [-x[0] * y[1], x[1] * y[0]], [x[0] + y[0], x[1] + y[1]], [x[0] * y[0], x[1] + y[1]]]); if (!o) continue;
      var show = F(x[0], x[1]) + ' × ' + p(F(y[0], y[1]));
      return G4.shuf({ kind: 'pick', say: 'Multiply. The sign first.', show: B(show + ' = ' + Q), opts: o, right: 0, n: o[0], short: show,
        why: ((x[0] > 0) === (y[0] > 0) ? 'Same signs: plus. ' : 'Different signs: minus. ') + 'Tops: ' + Math.abs(x[0] * y[0]) + '. Bottoms: ' + x[1] * y[1] + '. So <b>' + o[0] + '</b>.' }); } },
    /* divide fractions with signs (slips: did not flip; the other sign) */
    fdiv: function () { for (;;) { var x = frac(), y = frac(), o = three([[x[0] * y[1], x[1] * y[0]], [x[0] * y[0], x[1] * y[1]], [-x[0] * y[1], x[1] * y[0]], [-x[0] * y[0], x[1] * y[1]], [x[1] * y[0], x[0] * y[1]]]); if (!o) continue;
      var show = F(x[0], x[1]) + ' ÷ ' + p(F(y[0], y[1]));
      return G4.shuf({ kind: 'pick', say: 'Divide. Flip the second, then multiply.', show: B(show + ' = ' + Q), opts: o, right: 0, n: o[0], short: show,
        why: ((x[0] > 0) === (y[0] > 0) ? 'Same signs: plus. ' : 'Different signs: minus. ') + 'Flip ' + F(Math.abs(y[0]), y[1]) + ' to ' + F(y[1], Math.abs(y[0])) + ' and multiply: <b>' + o[0] + '</b>.' }); } },
    /* a change, again and again: k times a drop */
    story: function () { var k = R(2, 9), d = R(2, 19), cool = R(0, 1), up = !R(0, 2), c = up ? d : -d, v = k * c / 10;
      var txt = cool ? 'The air ' + (up ? 'warms' : 'cools') + ' ' + sg(d / 10) + '° each hour. How much does it change in ' + k + ' hours?'
        : 'The water ' + (up ? 'rises' : 'drops') + ' ' + sg(d / 10) + ' cm each day. How much does it change in ' + k + ' days?';
      return { kind: 'pad', n: Math.round(v * 10) / 10, max: 4, neg: true, dec: true, say: 'Use − for a drop.', show: '<div class="tstory">' + txt + '</div>' + B(k + ' × ' + p(sg(c / 10)) + ' = ' + Q), short: k + ' × ' + p(sg(c / 10)),
        why: (up ? 'A rise is a plus change. ' : 'A drop is a minus change. ') + k + ' × ' + p(sg(c / 10)) + ' = <b>' + T(v, 10) + '</b>.' }; }
  };
  /* ---- the water post (scene mode, 2026-12-21, seat L-68): over the Yam HaMelach photo, a measuring post stands in the sea, marked from
     −3 m to 3 m around today's water level (0). The water changes the same amount each year. He hops the water level year by year:
     "in 4 years" goes on with the change (4 × (−0.3) = −1.2); "4 years ago" undoes it (−4 × (−0.3) = 1.2: the water was higher).
     He shares a total change over the years to find the change of one year (a divide). Fractions and the sign stay picks. ---- */
  var $ = function (s) { return document.querySelector(s); };
  var LO = -30, HI = 30, M = function (t) { return T(t / 10, 10) + ' m'; };
  var Y = function (v) { return 88 - (v - LO) / (HI - LO) * 80; };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  /* o = { lv (water level, tenths), dots: [tenths], marks: [[v, label]], note } */
  var post = function (o) { var h = '<div style="position:absolute;left:24%;top:2%;width:52%;height:96%;border-radius:18px;background:rgba(255,252,245,.9);pointer-events:none"></div>', v;
    h += '<div style="position:absolute;left:26%;width:48%;top:' + Y(o.lv) + '%;height:' + (Y(LO) + 2 - Y(o.lv)) + '%;background:linear-gradient(#5cc6d6,#2a8fa8);opacity:.75;border-radius:0 0 12px 12px;transition:top .35s ease,height .35s ease;pointer-events:none"></div>';
    h += '<div style="position:absolute;left:45.5%;width:3%;top:' + (Y(HI) - 2) + '%;height:' + (Y(LO) - Y(HI) + 4) + '%;background:#8a5a2a;border:2px solid #4a2a0a;border-radius:4px;pointer-events:none"></div>';
    for (v = LO; v <= HI; v += 5) { var big = v % 10 === 0;
      h += '<div style="position:absolute;left:' + (big ? 42 : 43.5) + '%;width:' + (big ? 6.5 : 3.5) + '%;top:' + Y(v) + '%;border-top:' + (v === 0 ? 4 : big ? 3 : 2) + 'px solid ' + (v === 0 ? '#c0392b' : '#2a1a08') + ';pointer-events:none"></div>';
      if (big) h += '<div class="pv-tlab" style="left:37%;top:' + Y(v) + '%">' + T(v / 10, 10) + '</div>'; }
    var near = function (v) { return (o.marks || []).some(function (m) { return Math.abs(m[0] - v) <= 2; }); };   /* rev11: labels never cover each other */
    if (!near(0) && Math.abs(o.lv) > 2) h += '<div class="pv-vlab" style="left:62%;top:' + Y(0) + '%;background:#fde3de">today 0</div>';
    (o.dots || []).forEach(function (d) { h += '<div class="pv-hopdot" style="left:47%;top:' + Y(d) + '%"></div>'; });
    (o.marks || []).forEach(function (m) { h += '<div style="position:absolute;left:42%;width:22%;top:' + Y(m[0]) + '%;border-top:3px dashed #1d5fb0;pointer-events:none"></div><div class="pv-vlab" style="left:68%;top:' + Y(m[0]) + '%">' + m[1] + '</div>'; });
    if (!near(o.lv)) h += '<div class="pv-vlab big" style="left:' + (o.lv === 0 ? 30 : 62) + '%;top:' + Y(o.lv) + '%">water ' + M(o.lv) + '</div>';
    if (o.note) h += '<div class="pv-vlab big" style="left:50%;top:95%">' + o.note + '</div>';
    var el = $('#pvspots'); if (el) el.innerHTML = h; };
  var path = function (e, n) { var ds = []; for (var i = 1; i < n; i++) ds.push(i * e); return ds; };
  /* the act: hop the water year by year. o = { ago, d (tenths a year), y (years) } */
  var hopAct = function (o) { o = o || {}; var ago = o.ago != null ? o.ago : !!R(0, 1), d, y, want;
    for (;;) { d = o.d || (R(0, 3) ? -R(1, 6) : R(1, 6)); y = o.y || R(2, 6); want = ago ? -y * d : y * d; if (Math.abs(want) <= HI && Math.abs(want) >= 3) break; }
    var word = d < 0 ? 'drops ' + T(-d / 10, 10) : 'rises ' + T(d / 10, 10), ex = (ago ? sg(-y) : String(y)) + ' × ' + p(T(d / 10, 10));
    var it = { kind: 'hops', act: true, drawn: 1, d: d, y: y, ago: ago, ans: want, n: T(want / 10, 10), short: ex, pay: M(want) + '!',
      say: ago ? 'The water ' + word + ' m each year. Where was it ' + y + ' years ago?' : 'The water ' + word + ' m each year. Where will it be in ' + y + ' years?',
      show: B(ex + ' = ' + Q) + tell(ago ? 'Hop back one year at a time.' : 'Hop one year at a time.'),
      why: ago ? 'Going back undoes each year: ' + (d < 0 ? 'up ' : 'down ') + T(Math.abs(d) / 10, 10) + ' for each year. ' + ex + ' = <b>' + T(want / 10, 10) + '</b> m. Minus times minus is plus.'
        : y + ' years of ' + p(T(d / 10, 10)) + ': ' + ex + ' = <b>' + T(want / 10, 10) + '</b> m.' };
    it.draw = function (sc, head, finish) { var t = 0, hops = 0, s = Math.abs(d);
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hdn">▼ ' + T(s / 10, 10) + ' m</button><button class="trade" id="hup">▲ ' + T(s / 10, 10) + ' m</button><button class="trade" id="hck">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { var ds = []; for (var i = 1; i < Math.abs(hops); i++) ds.push(i * s * (hops > 0 ? 1 : -1)); post({ lv: t, dots: ds });
        $('#rl').textContent = hops ? Math.abs(hops) + (Math.abs(hops) > 1 ? ' hops ' : ' hop ') + (hops > 0 ? 'up' : 'down') + ': ' + M(t) : 'Today: 0 m'; };
      var mv = function (k) { return function () { var n = t + k * s; if (n < LO || n > HI) return; t = n; hops += k; STAGE.tone([[440 + t * 4, .05, .08, 'sine']]); show(); }; };
      $('#hdn').onclick = mv(-1); $('#hup').onclick = mv(1);
      $('#hck').onclick = function () { finish(t === want, M(t), $('#hck'), t === want ? it.why : 'The water is at ' + M(t) + '. ' + it.why); };
      show(); };
    it.auto = function (wrong) { var k = want / Math.abs(d), n = Math.abs(k) - (wrong ? 1 : 0); for (var i = 0; i < n; i++) $(k > 0 ? '#hup' : '#hdn').click(); $('#hck').click(); };
    return it; };
  /* the act: it changed c in all over y years, the same each year; he sets the change of one year (tenths) */
  var shareAct = function () { var d, y, c; for (;;) { d = R(0, 3) ? -R(1, 6) : R(1, 6); y = R(2, 6); c = d * y; if (Math.abs(c) <= HI && Math.abs(d) >= 1) break; }
    var ex = T(c / 10, 10) + ' ÷ ' + y;
    var it = { kind: 'share', act: true, drawn: 1, c: c, y: y, ans: d, n: T(d / 10, 10), short: ex, pay: M(d) + ' each year!',
      say: 'In ' + y + ' years the water ' + (c < 0 ? 'dropped ' : 'rose ') + T(Math.abs(c) / 10, 10) + ' m. How much each year?',
      show: B(ex + ' = ' + Q) + tell('Set the change for one year. The same each year.'),
      why: ex + ' = <b>' + T(d / 10, 10) + '</b> m each year. ' + (c < 0 ? 'Minus ÷ plus is minus. ' : '') + 'Check: ' + y + ' × ' + p(T(d / 10, 10)) + ' = ' + T(c / 10, 10) + '.' };
    it.draw = function (sc, head, finish) { var e = 0;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="sdn">▼ 0.1</button><button class="trade" id="sup">▲ 0.1</button><button class="trade" id="sck">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { post({ lv: e * y, dots: path(e, y), marks: [[c, (c < 0 ? 'dropped ' : 'rose ') + T(Math.abs(c) / 10, 10) + ' m']] });
        $('#rl').textContent = 'Each year: ' + M(e) + '. In ' + y + ' years: ' + M(e * y); };
      $('#sdn').onclick = function () { if ((e - 1) * y >= LO) { e--; show(); } };
      $('#sup').onclick = function () { if ((e + 1) * y <= HI) { e++; show(); } };
      $('#sck').onclick = function () { finish(e === d, M(e), $('#sck'), e === d ? it.why : y + ' × ' + p(T(e / 10, 10)) + ' = ' + T(e * y / 10, 10) + ', not ' + T(c / 10, 10) + '. ' + it.why); };
      show(); };
    it.auto = function (wrong) { var n = Math.abs(d) - (wrong ? 1 : 0); for (var i = 0; i < n; i++) $(d > 0 ? '#sup' : '#sdn').click(); $('#sck').click(); };
    return it; };
  var LEVELS = [
    { name: 'Level 1: year after year', n: 2, gen: function (k) { return [function () { return hopAct({ ago: false }); }, I.sign][k](); } },
    { name: 'Level 2: back in time, and each year', n: 2, gen: function (k) { return [function () { return hopAct({ ago: true }); }, shareAct][k](); } },
    { name: 'Level 3: fractions too', n: 2, gen: function (k) { return [I.fmul, function () { return hopAct(); }][k](); } }
  ];
  var checkSet = function () { return [hopAct({ ago: false }), hopAct({ ago: true }), shareAct(), I.mul(), hopAct({ ago: true }), I.fdiv()]; };
  var S = [], bx = { stars: 1 };
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var P = function (o) { return function () { post(o); }; };
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: <em>the pattern</em>.', [
      { draw: P({ lv: -6, dots: [-3], note: '2 × (−0.3) = −0.6' }), line: '2 × (−0.3) = −0.6.' },
      { draw: P({ lv: -3, note: '1 × (−0.3) = −0.3' }), line: '1 × (−0.3) = −0.3. Each step goes up 0.3.' },
      { draw: P({ lv: 0, note: '0 × (−0.3) = 0' }), line: '0 × (−0.3) = 0. Up 0.3 again.' },
      { draw: P({ lv: 3, note: '−1 × (−0.3) = 0.3' }), line: 'Keep going: −1 × (−0.3) = 0.3. Minus times minus is plus.' }],
    function () { return hopAct({ ago: true }); }, 'Going back undoes each year.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('The Yam HaMelach is <em>shrinking</em>!') + '<p class="hline">Each year the water drops about 1.2 m.</p>');
    post({ lv: -12, marks: [[0, 'last year']], note: 'A drop is a change of −1.2 m' }); PV.next('Let\'s work it out');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 21, max: 2, neg: true, say: 'Warm-up! Multiply. Watch the signs.', show: B(sg(-7) + ' × (' + sg(-3) + ') = ' + Q), short: sg(-7) + ' × ' + sg(-3), why: 'Minus times minus is plus: <b>21</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, say: 'Warm-up! Multiply.', show: B('6 × 2/3 = ' + Q), short: '6 × 2/3', why: '6 × 2 = 12. 12 ÷ 3 = <b>4</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: year after year', run: function (sc) {
    demo(sc, 'The same drop, <em>again and again</em>.', [
      { draw: P({ lv: 0, note: 'It drops 0.4 m each year' }), line: 'The water drops 0.4 m each year. Today it is at 0.' },
      { draw: P({ lv: -8, dots: [-4], note: '2 years' }), line: 'Hop down 0.4, two times.' },
      { draw: P({ lv: -12, dots: [-4, -8], note: '3 × (−0.4) = −1.2' }), line: 'In 3 years: 3 × (−0.4) = −1.2 m. Plus times minus is minus.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Minus and minus?', false];
    PV.ask(sc, { kind: 'pick', say: 'Is the answer positive, negative or zero?', show: B('−2.5 × (−0.4)'), opts: SIGN.slice(), right: 0, n: 'positive', short: 'sign of −2.5 × −0.4', why: 'Same signs: <b>positive</b>. It is 1.', pay: 'Positive!' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hop down one year at a time.', false]; PV.ask(sc, hopAct({ ago: false }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: years ago', run: function (sc) {
    demo(sc, 'Years <em>ago</em>, the water was higher.', [
      { draw: P({ lv: 0, note: 'It drops 0.4 m each year' }), line: 'It drops 0.4 m each year. Where was it 3 years ago?' },
      { draw: P({ lv: 8, dots: [4], note: 'Go back: up' }), line: 'Going back undoes each drop: hop up.' },
      { draw: P({ lv: 12, dots: [4, 8], note: '−3 × (−0.4) = 1.2' }), line: '3 years ago it was 1.2 m higher. −3 × (−0.4) = 1.2. Minus times minus is plus.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The sign first. Then 1/2 of 4.', true];
    PV.ask(sc, { kind: 'who', say: 'What is −1/2 × (−4)? Who\'s right?', show: B('−1/2 × (−4)'),
      opts: [{ name: 'Avrumi', say: '−2. Two minuses make a minus.', pic: PIC.avrumi }, { name: 'Binyamin', say: '1/8. I shared 1/2 by 4.', pic: PIC.binyamin }, { name: 'Dovid', say: '2. Minus times minus is plus.', pic: PIC.dovid }], right: 2,
      why: 'Same signs: plus. Half of 4 is 2: <b>2</b>. Avrumi kept the minus. Binyamin divided 1/2 by 4.', pay: 'Dovid is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Going back undoes each year.', false]; PV.ask(sc, hopAct({ ago: true }), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: divide', run: function (sc) {
    demo(sc, 'Divide: the change of <em>one year</em>.', [
      { draw: P({ lv: 0, marks: [[-15, 'dropped 1.5 m']], note: '−1.5 m in 3 years' }), line: 'In 3 years the water dropped 1.5 m.' },
      { draw: P({ lv: -9, dots: [-3, -6], marks: [[-15, 'dropped 1.5 m']], note: '−0.3 each year? Too little' }), line: 'Try −0.3 each year: 3 hops get to −0.9. Too little.' },
      { draw: P({ lv: -15, dots: [-5, -10], marks: [[-15, 'dropped 1.5 m']], note: '−1.5 ÷ 3 = −0.5' }), line: '−0.5 each year gets to −1.5. Minus ÷ plus is minus.' }]);
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Try a change. Do the hops land on the mark?', false]; PV.ask(sc, shareAct(), 'learn', PV.go); } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Watch me: fractions', run: function (sc) {
    G4.worked(sc, 'Fractions: sign first, then <em>tops and bottoms</em>.', [B('−2/3 × 3/4'), B('minus × plus = minus'), B('2 × 3 = 6, 3 × 4 = 12'), B('−6/12 = −1/2')],
      ['Minus 2/3 times 3/4.', 'Different signs: minus.', 'Tops times tops. Bottoms times bottoms.', '6/12 is 1/2. So −1/2.'], 'Sign first. Tops times tops, bottoms times bottoms.');
  } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The sign first. Then tops and bottoms.', true]; PV.ask(sc, I.fmul(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Same signs: plus. Different signs: minus.', pic: PIC.scene, alt: PIC.alt, title: 'The water post', home: 'A tank loses 0.5 liters a day. Where was it 4 days ago?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.NUM.L08.03' }, shufPicks: true, id: 'g7-rat8b', skill: 'I can multiply and divide positive and negative decimals and fractions.', builds: 'Sign rules, fractions and decimals', grower: { label: 'Years marked', slots: 24 }, reteach: reteach, screens: S }); });
})();
