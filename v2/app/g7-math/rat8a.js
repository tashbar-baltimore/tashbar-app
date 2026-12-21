/* v2/app/g7-math/rat8a.js: Level 7 Math, add and subtract rational numbers (MATH.NUM.L08.01 on the map; 7.NS.A.1, Pre-Algebra ch. 3).
   I can add and subtract positive and negative decimals and fractions. Builds on g6-math int7a (add and take away negatives).
   Story (scene mode, 2026-12-21, seat L-68): the class trip goes down from Yerushalayim (about 0.8 km above the sea) to the Yam HaMelach
   (about 0.4 km below it), then up Masada. Over the Yam HaMelach photo, a tall height line from −1.0 to 1.0 km with sea level marked; he
   drives the trip bus (m2-cut-trip-bus) by tenths to work out a sum or a difference (+ a minus number: down; − a minus number: up), and
   climbs from the lower place to the higher one to find how far apart. Fractions with signs stay picks. Lesson shape 1b (a game follows).
   Kinds: trip, far (acts), pick (least or greatest; which addition is the same; three fraction answers), who.
   Mistakes met head-on: −2.5 + 4 = −6.5 (added the sizes); 3.5 − (−2) = 1.5 (took away a minus as if it were plus).
   Two-right test: every pick has three different values (checked by value, never by text). */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/dead-sea-salt-shore.webp', alt: 'The Yam HaMelach: still turquoise water with white salt on the rocks, and desert cliffs behind',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var p = function (t) { return t.charAt(0) === '−' ? '(' + t + ')' : t; };   /* a minus number after a sign goes in ( ) */
  var PL = { 2: 'halves', 3: 'thirds', 4: 'fourths', 5: 'fifths', 6: 'sixths', 7: 'sevenths', 8: 'eighths', 9: 'ninths', 10: 'tenths', 12: 'twelfths', 15: 'fifteenths', 20: 'twentieths', 24: 'twenty-fourths' };
  var D = function (t) { return sg(t / 10); };   /* tenths as a decimal: 25 -> 2.5, -5 -> −0.5 */
  var nz = function (a, b) { var v; do { v = R(a, b); } while (!v); return v; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : Math.abs(a); };
  var F = function (n, d) { var g = gcd(Math.abs(n), d) || 1; n /= g; d /= g; return d === 1 ? sg(n) : (n < 0 ? '−' : '') + Math.abs(n) + '/' + d; };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* two fractions whose bottoms fit (one divides the other) */
  var PAIRS = [[2, 4], [4, 2], [2, 8], [4, 8], [8, 4], [3, 6], [6, 3], [5, 10], [10, 5], [2, 6], [4, 4], [6, 6], [8, 8], [3, 3]];
  var fr = function (d) { return R(1, d - 1) * (R(0, 1) ? 1 : -1); };
  var I = {
    /* the least or the greatest of three decimals, two of them below zero */
    most: function () { for (;;) { var ns = [-R(1, 40), -R(1, 40), R(0, 1) ? R(1, 30) : -R(1, 40)]; if (new Set(ns).size < 3) continue;
      var big = R(0, 1), want = big ? Math.max.apply(null, ns) : Math.min.apply(null, ns), opts = [want].concat(ns.filter(function (x) { return x !== want; }));
      return G4.shuf({ kind: 'pick', say: big ? 'Which is the greatest?' : 'Which is the least?', show: B(mix(ns).map(D).join(', ')), opts: opts.map(D), right: 0, n: D(want), short: (big ? 'greatest of ' : 'least of ') + ns.map(D).join(', '),
        why: 'On the line, ' + (big ? 'the one furthest right is the greatest' : 'the one furthest left is the least') + ': <b>' + D(want) + '</b>.' }); } },
    /* add decimals: at least one below zero */
    add: function () { for (;;) { var a = nz(-95, 95), b = nz(-95, 95), s = a + b; if ((a > 0 && b > 0) || !s || a % 10 === 0 && b % 10 === 0) continue;
      return { kind: 'pad', n: s / 10, max: 4, neg: true, dec: true, say: 'Add. Use − for below zero.', show: B(D(a) + ' + ' + p(D(b)) + ' = ' + Q), short: D(a) + ' + ' + p(D(b)),
        why: (a < 0 && b < 0 ? 'Both below zero: go further down. ' : 'Different signs: take the smaller size from the bigger. ') + D(a) + ' + ' + p(D(b)) + ' = <b>' + D(s) + '</b>.' }; } },
    /* subtract decimals: add the opposite */
    sub: function () { for (;;) { var a = nz(-95, 95), b = nz(-95, 95), d = a - b; if ((b > 0 && a >= b) || !d || a % 10 === 0 && b % 10 === 0) continue;
      return { kind: 'pad', n: d / 10, max: 4, neg: true, dec: true, say: 'Subtract. Add the opposite.', show: B(D(a) + ' − ' + p(D(b)) + ' = ' + Q), short: D(a) + ' − ' + p(D(b)),
        why: D(a) + ' − ' + p(D(b)) + ' = ' + D(a) + ' + ' + p(D(-b)) + ' = <b>' + D(d) + '</b>.' }; } },
    /* which addition is the same as the subtraction? */
    same: function () { var a = nz(-60, 60), b = nz(-60, 60);
      return G4.shuf({ kind: 'pick', say: 'Which addition is the same?', show: B(D(a) + ' − ' + p(D(b))), opts: [D(a) + ' + ' + p(D(-b)), D(a) + ' + ' + p(D(b)), D(-a) + ' + ' + p(D(-b))], right: 0, n: D(a) + ' + ' + p(D(-b)), short: D(a) + ' − ' + p(D(b)),
        why: 'Subtract = add the opposite. The opposite of ' + D(b) + ' is ' + D(-b) + ': <b>' + D(a) + ' + ' + p(D(-b)) + '</b>.' }); },
    /* how far apart are two heights? the higher minus the lower */
    far: function () { for (;;) { var a = R(1, 60), b = -R(1, 60); if (R(0, 1)) { var t = a; a = b; b = t; }
      var hi = Math.max(a, b), lo = Math.min(a, b);
      return { kind: 'pad', n: (hi - lo) / 10, max: 4, dec: true, neg: true, say: 'How far apart are they?', show: B(D(a) + ' km and ' + D(b) + ' km'), short: 'from ' + D(a) + ' to ' + D(b),
        why: 'The higher minus the lower: ' + D(hi) + ' − ' + p(D(lo)) + ' = ' + D(hi) + ' + ' + D(-lo) + ' = <b>' + D(hi - lo) + '</b> km.' }; } },
    /* add or subtract fractions with signs: three answers with three different values */
    frac: function (minus) { for (;;) { var pr = PAIRS[R(0, PAIRS.length - 1)], d1 = pr[0], d2 = pr[1], n1 = fr(d1), n2 = fr(d2), L = Math.max(d1, d2), s = minus ? -1 : 1;
      var a = n1 * (L / d1), b = n2 * (L / d2), r = a + s * b; if (!r) continue;
      var cand = [[r, L], [-r, L], [n1 + s * n2, d1 + d2], [a - s * b, L]], vals = [], out = [];
      cand.forEach(function (c) { var v = c[0] / c[1]; if (vals.every(function (w) { return Math.abs(w - v) > 1e-9; })) { vals.push(v); out.push(F(c[0], c[1])); } });
      if (out.length < 3 || new Set(out).size < out.length) continue; out = [out[0]].concat(mix(out.slice(1)).slice(0, 2));
      var shw = F(n1, d1) + (minus ? ' − ' : ' + ') + p(F(n2, d2));
      return G4.shuf({ kind: 'pick', say: minus ? 'Subtract. Add the opposite.' : 'Add. Make the bottoms the same.', show: B(shw + ' = ' + Q), opts: out, right: 0, n: out[0], short: shw,
        why: (RegExp('/' + L + '$').test(F(n1, d1)) && RegExp('/' + L + '$').test(F(n2, d2)) ? '' : 'In ' + PL[L] + ': ' + sg(a) + '/' + L + (minus ? ' − ' : ' + ') + p(sg(b) + '/' + L) + '. ') + (minus ? 'Add the opposite. ' : '') + 'The tops: ' + sg(a) + ' + ' + p(sg(s * b)) + ' = ' + sg(r) + '. So <b>' + out[0] + '</b>.' }); } }
  };
  /* ---- the height line (scene mode, 2026-12-21, seat L-68): over the Yam HaMelach photo, a tall line of heights from −1.0 km to 1.0 km,
     with sea level (0) marked. The class trip bus (m2-cut-trip-bus) stands at a height; he drives it up and down by tenths to work out a
     sum or a difference (+ a minus number goes down; − a minus number goes up), and he climbs from the lower place to the higher one to
     find how far apart they are. ---- */
  var $ = function (s) { return document.querySelector(s); };
  var BUS = '/pics/m2-cut-trip-bus.webp', LO = -10, HI = 10;
  var Y = function (v) { return 86 - (v - LO) / (HI - LO) * 78; };
  var km = function (t) { return D(t) + ' km'; };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  /* o = { at (bus, tenths), start, marks: [[v, label]], note } */
  var line = function (o) { var h = '<div style="position:absolute;left:22%;top:2%;width:56%;height:96%;border-radius:18px;background:rgba(255,252,245,.9);pointer-events:none"></div>', v;
    h += '<div style="position:absolute;left:24%;width:52%;top:' + Y(0) + '%;height:' + (Y(LO) - Y(0)) + '%;background:rgba(64,170,190,.25);pointer-events:none"></div>';
    h += '<div style="position:absolute;left:39.6%;width:.8%;top:' + Y(HI) + '%;height:' + (Y(LO) - Y(HI)) + '%;background:#2a1a08;border-radius:4px;pointer-events:none"></div>';
    for (v = LO; v <= HI; v++) { var big = v % 5 === 0;
      h += '<div style="position:absolute;left:' + (big ? 37 : 38.4) + '%;width:' + (big ? 6 : 3.2) + '%;top:' + Y(v) + '%;border-top:' + (v === 0 ? 4 : big ? 2 : 1) + 'px solid ' + (v === 0 ? '#1d5fb0' : '#2a1a08') + ';pointer-events:none"></div>';
      if (big) h += '<div class="pv-tlab" style="left:31%;top:' + Y(v) + '%">' + D(v) + '</div>'; }
    h += '<div class="pv-vlab" style="left:30%;top:' + (Y(0) + 4) + '%;background:#dff2f7">sea level</div>';
    if (o.start != null) h += '<div style="position:absolute;left:38%;width:12%;top:' + Y(o.start) + '%;border-top:3px dashed #1d5fb0;pointer-events:none"></div><div class="pv-vlab" style="left:56%;top:' + Y(o.start) + '%">start ' + km(o.start) + '</div>';
    (o.marks || []).forEach(function (m) { h += '<div style="position:absolute;left:38%;width:14%;top:' + Y(m[0]) + '%;border-top:3px solid #c0392b;pointer-events:none"></div><div class="pv-vlab" style="left:62%;top:' + Y(m[0]) + '%">' + m[1] + '</div>'; });
    if (o.at != null) h += '<img src="' + BUS + '" alt="" style="position:absolute;left:41.5%;width:9%;top:' + (Y(o.at) - 7) + '%;pointer-events:none;transition:top .35s ease">' +
      ((o.marks || []).some(function (m) { return Math.abs(m[0] - o.at) <= 1; }) || o.start != null && o.start !== o.at && Math.abs(o.start - o.at) <= 1 ? '' :   /* rev11: never cover a place's label */
      '<div class="pv-vlab big" style="left:' + (o.start != null && o.start !== o.at ? 68 : 58) + '%;top:' + Y(o.at) + '%">' + km(o.at) + '</div>');
    if (o.note) h += '<div class="pv-vlab big" style="left:50%;top:95%">' + o.note + '</div>';
    var el = $('#pvspots'); if (el) el.innerHTML = h; };
  /* the act: drive the bus. type 'add' (a + b, b below zero or a below zero), 'sub' (a − b, b may be below zero) */
  var tripAct = function (type) { var a, b, w;
    for (;;) { a = nz(-9, 9); b = nz(-9, 9); w = type === 'sub' ? a - b : a + b;
      if (w < LO || w > HI || !w) continue; if (type === 'add' && a > 0 && b > 0) continue; if (type === 'sub' && b > 0 && R(0, 2)) continue; break; }
    var ex = D(a) + (type === 'sub' ? ' − ' : ' + ') + p(D(b)), move = type === 'sub' ? -b : b;
    var it = { kind: 'trip', act: true, drawn: 1, a: a, b: b, type: type, ans: w, n: D(w), short: ex, pay: D(w) + ' km!',
      say: 'Find ' + ex + '. Drive the bus.', show: B(ex + ' = ' + Q) + tell('Start at ' + km(a) + '.'),
      why: (type === 'sub' ? 'Take away ' + p(D(b)) + ' is add ' + p(D(-b)) + ': ' : '') + (move < 0 ? 'go down ' : 'go up ') + D(Math.abs(move)) + ' from ' + D(a) + '. ' + ex + ' = <b>' + D(w) + '</b>.' };
    it.draw = function (sc, head, finish) { var t = a;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="d5">▼ 0.5</button><button class="trade" id="d1">▼ 0.1</button><button class="trade" id="u1">▲ 0.1</button><button class="trade" id="u5">▲ 0.5</button><button class="trade" id="tk">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { line({ at: t, start: a }); var d = t - a; $('#rl').textContent = d ? (d < 0 ? 'Down ' : 'Up ') + D(Math.abs(d)) + ' km' : 'At the start'; };
      var go = function (d) { if (t + d < LO || t + d > HI) { PV.info('The line ends there.'); return; } t += d; STAGE.tone([[480 + t * 12, .05, .08, 'sine']]); show(); };
      $('#d5').onclick = function () { go(-5); }; $('#d1').onclick = function () { go(-1); }; $('#u1').onclick = function () { go(1); }; $('#u5').onclick = function () { go(5); };
      $('#tk').onclick = function () { finish(t === w, km(t), $('#tk'), t === w ? it.why : 'The bus is at ' + km(t) + '. ' + it.why); };
      show(); };
    it.auto = function (wrong) { var d = w - a + (wrong ? (w < HI ? 1 : -1) : 0), k; for (k = 0; k < Math.abs(d); k++) $(d > 0 ? '#u1' : '#d1').click(); $('#tk').click(); };
    return it; };
  /* the act: how far apart? climb from the lower place to the higher one */
  var PLACES = [['Yerushalayim', 8], ['Yam HaMelach', -4], ['Ein Gedi', -3], ['the top of Masada', 1], ['Arad', 6], ['Chevron', 9], ['the Kinneret', -2], ['Be\'er Sheva', 3]];
  var farAct = function () { var pr; for (;;) { pr = mix(PLACES).slice(0, 2); if (pr[0][1] * pr[1][1] < 0 || R(0, 3) === 0 && pr[0][1] !== pr[1][1]) break; }
    var hi = pr[0][1] > pr[1][1] ? pr[0] : pr[1], lo = hi === pr[0] ? pr[1] : pr[0], d = hi[1] - lo[1];
    var it = { kind: 'far', act: true, drawn: 1, hi: hi, lo: lo, ans: d, n: D(d), short: lo[0] + ' to ' + hi[0], pay: D(d) + ' km!',
      say: 'From ' + lo[0] + ' to ' + hi[0] + '. How far up?', show: tell('Work it out. Type how far. Then the bus climbs.'),
      why: 'The higher minus the lower: ' + D(hi[1]) + ' − ' + p(D(lo[1])) + ' = ' + D(hi[1]) + ' + ' + p(D(-lo[1])) + ' = <b>' + D(d) + '</b> km.' };
    /* rev11: he types how far first; then the bus climbs and shows it */
    it.draw = function (sc, head, finish) { var t = lo[1], mk = [[hi[1], hi[0] + ' ' + km(hi[1])], [lo[1], lo[0] + ' ' + km(lo[1])]], typed = '', keys = '';
      for (var q = 1; q <= 10; q++) keys += '<button class="trade pv-key" data-fk="' + (q % 10) + '">' + (q % 10) + '</button>';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns">' + keys + '<button class="trade pv-key" id="fkd">.</button><button class="trade pv-key" id="fkb">⌫</button><button class="trade" id="tk">Climb and see</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { line({ at: t, marks: mk }); $('#rl').textContent = 'How far up: ' + (typed || '?') + ' km'; };
      document.querySelectorAll('[data-fk]').forEach(function (k) { k.onclick = function () { if (typed.length < 4) { typed += k.dataset.fk; show(); } }; });
      $('#fkd').onclick = function () { if (typed.indexOf('.') < 0) { typed += typed ? '.' : '0.'; show(); } };
      $('#fkb').onclick = function () { typed = typed.slice(0, -1); show(); };
      $('#tk').onclick = function () { if (!typed) { PV.info('How far up? Type it first.'); return; } var v = Math.round(+typed * 10), ok = v === d;
        finish(ok, typed + ' km', $('#tk'), ok ? it.why : typed + ' km is not it. ' + it.why);
        var rl0 = $('#rl'), climb = function () { if (!document.body.contains(rl0)) return; if (t >= hi[1]) { $('#rl').textContent = 'Climbed ' + D(d) + ' km'; return; } t++; line({ at: t, marks: mk }); $('#rl').textContent = 'Climbed ' + D(t - lo[1]) + ' km'; setTimeout(climb, 180); };
        climb(); };
      show(); };
    it.auto = function (wrong) { String(D(wrong ? d + 1 : d)).split('').forEach(function (ch) { if (ch === '.') $('#fkd').click(); else $('[data-fk="' + ch + '"]').click(); }); $('#tk').click(); };
    return it; };
  var LEVELS = [
    { name: 'Level 1: add below zero', n: 2, gen: function (k) { return [function () { return tripAct('add'); }, I.most][k](); } },
    { name: 'Level 2: subtract: add the opposite', n: 2, gen: function (k) { return [function () { return tripAct('sub'); }, farAct][k](); } },
    { name: 'Level 3: fractions too', n: 2, gen: function (k) { return [function () { return I.frac(); }, function () { return tripAct(R(0, 1) ? 'add' : 'sub'); }][k](); } }
  ];
  var checkSet = function () { return [tripAct('add'), tripAct('sub'), farAct(), tripAct('sub'), I.frac(true), I.same()]; };
  var S = [], bx = { stars: 1 };
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var L = function (o) { return function () { line(o); }; };
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: <em>to zero</em>, then the rest.', [
      { draw: L({ at: 3, start: 3, note: '0.3 + (−0.8)' }), line: 'Start at 0.3. Go down 0.8.' },
      { draw: L({ at: 0, start: 3, note: 'Down 0.3 to sea level' }), line: 'Down 0.3 gets to sea level, 0.' },
      { draw: L({ at: -5, start: 3, note: 'Down 0.5 more: −0.5' }), line: '0.8 − 0.3 = 0.5 is left. Down 0.5 more: −0.5.' }],
    function () { return tripAct('add'); }, 'Go to 0 first. Then the rest.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('The bus goes <em>below</em> the sea!') + '<p class="hline">From Yerushalayim, 0.8 km up, to the Yam HaMelach.</p>');
    line({ at: 8, marks: [[8, 'Yerushalayim 0.8 km'], [-4, 'Yam HaMelach −0.4 km']] }); PV.next('Let\'s drive');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: -3, max: 2, neg: true, say: 'Warm-up! Add. Use − for below zero.', show: B(sg(-8) + ' + 5 = ' + Q), short: sg(-8) + ' + 5', why: 'Different signs: 8 − 5 = 3. The 8 is bigger, and it is below zero: <b>' + sg(-3) + '</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4.15, max: 3, dec: true, say: 'Warm-up! Add. Line up the points.', show: B('2.7 + 1.45 = ' + Q), short: '2.7 + 1.45', why: '2.70 + 1.45 = <b>4.15</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: add', run: function (sc) {
    demo(sc, 'Plus a minus number: go <em>down</em>.', [
      { draw: L({ at: 8, start: 8, note: '0.8 + (−1.2)' }), line: 'Start at Yerushalayim, 0.8 km.' },
      { draw: L({ at: 0, start: 8, note: 'Down 0.8 to sea level' }), line: '+ (−1.2) means go down 1.2. Down 0.8 to sea level.' },
      { draw: L({ at: -4, start: 8, note: '0.8 + (−1.2) = −0.4' }), line: 'Down 0.4 more: −0.4 km. Below the sea.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Plus a plus number: go up. Plus a minus number: go down.', false]; PV.ask(sc, tripAct('add'), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Different signs: take the smaller size away.', true];
    PV.ask(sc, { kind: 'who', say: 'What is −2.5 + 4? Who\'s right?', show: B('−2.5 + 4'),
      opts: [{ name: 'Avrumi', say: '1.5. 4 − 2.5. The 4 is bigger.', pic: PIC.avrumi }, { name: 'Binyamin', say: '−6.5. I added the sizes.', pic: PIC.binyamin }, { name: 'Dovid', say: '−1.5. I kept the minus.', pic: PIC.dovid }], right: 0,
      why: 'Different signs: 4 − 2.5 = 1.5. The 4 is bigger and plus: <b>1.5</b>. Binyamin added the sizes. Dovid kept the wrong sign.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: subtract', run: function (sc) {
    demo(sc, 'Take away a minus: go <em>up</em>.', [
      { draw: L({ at: -4, start: -4, note: '−0.4 − (−0.5)' }), line: 'Start at the Yam HaMelach, −0.4 km.' },
      { draw: L({ at: -4, start: -4, note: '− (−0.5) = + 0.5' }), line: 'Take away −0.5 is the same as add 0.5.' },
      { draw: L({ at: 1, start: -4, note: '−0.4 + 0.5 = 0.1' }), line: 'Go up 0.5: 0.1 km. The top of Masada.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Minus a plus: down. Minus a minus: up.', false]; PV.ask(sc, tripAct('sub'), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Change − to +. Then change the sign of the second number.', true]; PV.ask(sc, I.same(), 'learn', PV.go); } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Climb from the low place to the high place.', false]; PV.ask(sc, farAct(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: fractions', run: function (sc) {
    G4.worked(sc, 'Fractions with signs: <em>same bottoms</em> first.', [B('−3/4 + 1/2'), B('−3/4 + 2/4'), B('−3 + 2 = −1'), B('−1/4')],
      ['Minus 3/4 plus 1/2.', '1/2 is 2/4. Now the bottoms match.', 'Add the tops with their signs: −1.', 'So it is −1/4.'], 'Make the bottoms the same. Then add the tops with their signs.');
  } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Make the bottoms the same. Then add the tops with their signs.', true]; PV.ask(sc, I.frac(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Plus a minus: down. Minus a minus: up.', pic: PIC.scene, alt: PIC.alt, title: 'The trip is done', home: 'Find a place below sea level on a map. How far below?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.NUM.L08.01' }, shufPicks: true, id: 'g7-rat8a', skill: 'I can add and subtract positive and negative decimals and fractions.', builds: 'Adding and taking away negatives', grower: { label: 'Stops reached', slots: 24 }, reteach: reteach, screens: S }); });
})();
