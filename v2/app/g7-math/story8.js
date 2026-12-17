/* v2/app/g7-math/story8.js: Level 7 Math, stories with numbers below zero; points in four quadrants (MATH.NUM.L08.05 on the map; 7.NS.A.1-3, 6.NS.C.6-8, Pre-Algebra ch. 2-3).
   I can solve stories with numbers below zero. Builds on rat8a and rat8b (adding, taking away, multiplying numbers below zero).
   Story: heights in Eretz Yisroel (all "about"): Har Meron 1,200 m, Yerushalayim 750 m, the sea 0 m, the Kinneret −210 m, the Yam HaMelach −430 m.
   Model: change = end − start (up is plus, down is minus); how far apart = bigger − smaller, never below zero; a grid: across first, then up or down.
   Kinds: pad with the minus key, pick (which pair names the point; which quadrant), pick then pad (big moment), who.
   Mistake met head-on: −6° and 4° colder, so −2° (he added). Big moment: five legs of a trip: pick the change, then work it out.
   Two-right test (PROMPT-V6 section 4): a point's pair, the pair turned round and one sign flipped are three different points (x ≠ y, no zeros);
   a quadrant pick never puts the point on an axis; every big-moment choice has a different value. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/core-map-eretz-yisroel.webp', alt: 'A painted map of Eretz Yisroel from above, with the sea on the left, the Kinneret in the north, the Yarden running south into the Yam HaMelach, and desert hills',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:.68em;white-space:nowrap">' + t + '</span>'); };   /* long lines stay on one line at 390 */
  var Q = '<span style="color:#e0452b">?</span>';
  var p = function (v) { return v < 0 ? '(' + sg(v) + ')' : String(v); };
  var D = function (v) { return sg(Math.round(v * 10) / 10); };   /* tenths, with a real minus */
  var M = function (v) { return (v < 0 ? '−' : '') + PV.fmt(Math.abs(v)); };   /* 1,180 */
  var pair = function (x, y) { return '(' + sg(x) + ', ' + sg(y) + ')'; };
  /* a grid from −5 to 5, 20 units a square; pts: [x, y, letter] */
  var GRID = function (pts) { var u = 20, s = '<svg viewBox="-125 -125 250 250" style="width:min(250px,64vw);display:block;margin:0 auto" role="img" aria-label="a grid with ' + pts.length + ' point' + (pts.length > 1 ? 's' : '') + '">';
    for (var i = -5; i <= 5; i++) if (i) s += '<line x1="' + i * u + '" y1="-110" x2="' + i * u + '" y2="110" stroke="#e3d6b8"/><line x1="-110" y1="' + i * u + '" x2="110" y2="' + i * u + '" stroke="#e3d6b8"/>';
    s += '<line x1="-118" y1="0" x2="118" y2="0" stroke="#3a2a1a" stroke-width="2.5"/><line x1="0" y1="-118" x2="0" y2="118" stroke="#3a2a1a" stroke-width="2.5"/>';
    [-5, 5].forEach(function (v) { s += '<text x="' + v * u + '" y="17" font-size="13" text-anchor="middle" fill="#6b5a44">' + sg(v) + '</text><text x="-6" y="' + (-v * u + 5) + '" font-size="13" text-anchor="end" fill="#6b5a44">' + sg(v) + '</text>'; });
    pts.forEach(function (q) { s += '<circle cx="' + q[0] * u + '" cy="' + -q[1] * u + '" r="7" fill="#e0452b"/><text x="' + (q[0] * u + 10) + '" y="' + (-q[1] * u - 9) + '" font-size="18" font-weight="700" fill="#e0452b">' + q[2] + '</text>'; });
    return s + '</svg>'; };
  var cap = function (t) { return t[0].toUpperCase() + t.slice(1); };
  var QN = function (x, y) { return x > 0 ? (y > 0 ? 'I' : 'IV') : (y > 0 ? 'II' : 'III'); };
  var nz = function () { return (R(0, 1) ? 1 : -1) * R(1, 5); };
  var PLACES = [['Har Meron', 1200], ['Yerushalayim', 750], ['the Kinneret', -210], ['the Yam HaMelach', -430]];
  var I = {
    /* how far apart are two heights? bigger minus smaller */
    far: function () { var a = R(1, 120) * 10, b = -R(1, 45) * 10; if (R(0, 1)) { var t = a; a = b; b = t; }
      if (R(0, 2) === 0) { var two = PV.pick([[0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]); a = PLACES[two[0]][1]; b = PLACES[two[1]][1];
        return { kind: 'pad', n: a - b, max: 4, say: 'How far apart are they?', show: '<div class="tstory">' + cap(PLACES[two[0]][0]) + ' is ' + M(a) + ' m. ' + cap(PLACES[two[1]][0]) + ' is ' + M(b) + ' m.</div>' + Bs(M(a) + ' and ' + M(b)), short: PLACES[two[0]][0] + ' to ' + PLACES[two[1]][0],
          why: 'Bigger − smaller: ' + M(a) + ' − ' + p(b) + ' = <b>' + M(a - b) + '</b> m.' }; }
      var hi = Math.max(a, b), lo = Math.min(a, b);
      return { kind: 'pad', n: hi - lo, max: 4, say: 'How far apart are they?', show: Bs(M(a) + ' m and ' + M(b) + ' m'), short: M(a) + ' and ' + M(b),
        why: 'Bigger − smaller: ' + M(hi) + ' − ' + p(lo) + ' = ' + M(hi) + ' + ' + M(-lo) + ' = <b>' + M(hi - lo) + '</b> m.' }; },
    /* the temperature starts and changes; tenths sometimes */
    temp: function (dec) { for (;;) { var t = dec ? R(-80, 60) / 10 : R(-12, 8), c = dec ? R(5, 90) / 10 : R(3, 15), up = R(0, 1), e = Math.round((t + (up ? c : -c)) * 10) / 10;
        if (!e || e === t) continue;
        return { kind: 'pad', n: e, max: dec ? 3 : 2, dec: !!dec, neg: true, say: up ? 'It gets warmer. What is it now?' : 'It gets colder. What is it now?',
          show: '<div class="tstory">At night it is ' + D(t) + '°. By ' + (up ? 'noon it is ' + D(c) + '° warmer' : 'morning it is ' + D(c) + '° colder') + '.</div>' + B(D(t) + (up ? ' + ' : ' − ') + D(c) + ' = ' + Q),
          short: D(t) + (up ? ' + ' : ' − ') + D(c), why: (up ? 'Warmer is up: ' : 'Colder is down: ') + D(t) + (up ? ' + ' : ' − ') + D(c) + ' = <b>' + D(e) + '°</b>.' }; } },
    /* owing is below zero */
    owe: function () { for (;;) { var o = R(3, 20), e = R(2, 25), r = e - o; if (!r) continue;
        return { kind: 'pad', n: r, max: 2, neg: true, say: 'What does he have now?', show: '<div class="tstory">Yehuda owes $' + o + '. That is −' + o + '. Then he earns $' + e + '.</div>' + B('−' + o + ' + ' + e + ' = ' + Q),
          short: 'owes ' + o + ', earns ' + e, why: '−' + o + ' + ' + e + ' = <b>' + sg(r) + '</b>. ' + (r < 0 ? 'He still owes $' + -r + '.' : 'He has $' + r + '.') }; } },
    /* a steady change for some time: rate × time */
    dive: function () { var r = PV.pick([0.2, 0.3, 0.4, 0.5, 1.5, 2.5]), k = R(3, 8), down = R(0, 3) > 0, v = Math.round(r * k * (down ? -1 : 1) * 10) / 10;
      var txt = down ? 'A diver goes down ' + r + ' m each minute.' : 'The water rises ' + r + ' m each day.';
      return { kind: 'pad', n: v, max: 3, dec: true, neg: true, say: down ? 'What is the change? Down is −.' : 'What is the change? Up is +.', show: '<div class="tstory">' + txt + ' ' + (down ? 'He goes for ' + k + ' minutes.' : 'It rises for ' + k + ' days.') + '</div>' + B(k + ' × ' + p(down ? -r : r) + ' = ' + Q),
        short: k + ' × ' + p(down ? -r : r), why: k + ' × ' + p(down ? -r : r) + ' = <b>' + D(v) + '</b> m.' }; },
    /* which pair names the point? the pair, the pair turned round, one sign flipped */
    pt: function () { var x, y; do { x = nz(); y = nz(); } while (x === y);
      var f = R(0, 1) ? [-x, y] : [x, -y];
      return G4.shuf({ kind: 'pick', say: 'Which pair names point A?', show: GRID([[x, y, 'A']]), opts: [pair(x, y), pair(y, x), pair(f[0], f[1])], right: 0, n: pair(x, y), short: 'point ' + pair(x, y),
        why: 'Across first: ' + sg(x) + '. Then up or down: ' + sg(y) + '. <b>' + pair(x, y) + '</b>.' }); },
    /* which quadrant? never on an axis */
    quad: function () { var x = nz(), y = nz(), q = QN(x, y), all = ['I', 'II', 'III', 'IV'];
      var opts = [q].concat(all.filter(function (z) { return z !== q; }).sort(function () { return Math.random() - .5; }).slice(0, 2));
      return G4.shuf({ kind: 'pick', say: 'Which quadrant is point B in?', show: GRID([[x, y, 'B']]), opts: opts.map(function (z) { return 'Quadrant ' + z; }), right: 0, n: 'Quadrant ' + q, short: 'quadrant of ' + pair(x, y),
        why: 'B is ' + pair(x, y) + ': ' + (x > 0 ? 'right' : 'left') + ' and ' + (y > 0 ? 'up' : 'down') + '. That is <b>Quadrant ' + q + '</b>.' }); },
    /* two points on one line: how far apart? */
    dist: function () { var c = nz(), a, b; do { a = nz(); b = nz(); } while (a === b);
      var up = R(0, 1), P = up ? [c, a] : [a, c], P2 = up ? [c, b] : [b, c], d = Math.abs(a - b);
      return { kind: 'pad', n: d, max: 2, say: 'How far apart are C and D?', show: GRID([[P[0], P[1], 'C'], [P2[0], P2[1], 'D']]) + Bs(pair(P[0], P[1]) + ' and ' + pair(P2[0], P2[1])), short: pair(P[0], P[1]) + ' to ' + pair(P2[0], P2[1]),
        why: 'Same ' + (up ? 'across' : 'up-down') + ' number. ' + Math.max(a, b) + ' − ' + p(Math.min(a, b)) + ' = <b>' + d + '</b> squares.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: up, down and the grid', n: 6, gen: function (k) { return [I.pt, I.temp, I.quad, I.far, I.pt, I.owe][k](); } },
    { name: 'Level 2: how far, how much', n: 6, gen: function (k) { return [I.dist, I.dive, I.quad, I.far, I.dist, function () { return I.temp(true); }][k](); } },
    { name: 'Level 3: all of it', n: 6, gen: function (k) { return [I.dive, I.owe, I.dist, function () { return I.temp(true); }, I.pt, I.far][k](); } }
  ];
  var checkSet = function () { return [I.pt(), I.far(), I.quad(), I.dist(), I.temp(true), I.dive()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Up and down', run: function (sc) {
    PV.show(sc, STAGE.say('From the hills to the <em>lowest</em> sea!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Yerushalayim is about 750 m up.</p><p>The Yam HaMelach is about 430 m down.</p><p>The bus drives from one to the other.</p><p>How far down does it go?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Up and down', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How far down does the bus go?', show: Bs('750 m to −430 m'), opts: ['320 m', '1,180 m', '430 m'], right: 1, n: '1,180 m',
      why: '750 m down to the sea, then 430 m more: 750 + 430 = <b>1,180 m</b>.', pay: '1,180 m down!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.8, max: 2, dec: true, neg: true, say: 'Warm-up! Add.', show: B(sg(-0.4) + ' + 1.2 = ' + Q), short: '−0.4 + 1.2', why: '1.2 − 0.4 = <b>0.8</b>. Above zero.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: -7.5, max: 3, dec: true, neg: true, say: 'Warm-up! Multiply. Watch the sign.', show: B(sg(-3) + ' × 2.5 = ' + Q), short: '−3 × 2.5', why: '3 × 2.5 = 7.5. Minus times plus is minus: <b>−7.5</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: up and down', run: function (sc) {
    G4.worked(sc, 'Up is <em>plus</em>. Down is <em>minus</em>.', steps(['The sea: 0 m', 'Yerushalayim: 750 m', 'The Kinneret: −210 m', 'The Yam HaMelach: −430 m']),
      ['The sea is zero.', 'Yerushalayim is 750 m above the sea.', 'The Kinneret is 210 m below the sea.', 'The Yam HaMelach is even lower.'], 'Above the sea is plus. Below the sea is minus.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the change', run: function (sc) {
    G4.worked(sc, 'The change is <em>end − start</em>.', steps(['750 m to −430 m', '−430 − 750', '= −1,180', 'Down 1,180 m']),
      ['The bus starts at 750 m. It ends at −430 m.', 'End take away start.', 'It is −1,180.', 'Minus means it went down 1,180 m.'], 'Change = end − start. Minus means down.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: how far apart', run: function (sc) {
    G4.worked(sc, 'How far apart? <em>Bigger − smaller</em>.', steps(['750 and −210', '750 − (−210)', '750 + 210', '= 960 m']),
      ['Yerushalayim and the Kinneret.', 'Bigger take away smaller.', 'Taking a minus away adds.', 'They are 960 m apart.'], 'How far apart is never below zero.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: four quadrants', run: function (sc) {
    G4.worked(sc, 'The grid has four <em>quadrants</em>.', [GRID([[3, 2, 'A']]), GRID([[3, 2, 'A'], [-3, 2, 'B']]), GRID([[3, 2, 'A'], [-3, 2, 'B'], [-3, -2, 'C']]), GRID([[3, 2, 'A'], [-3, 2, 'B'], [-3, -2, 'C'], [3, -2, 'D']])],
      ['A is (3, 2): across 3, up 2. Quadrant I.', 'B is (−3, 2): left 3, up 2. Quadrant II.', 'C is (−3, −2): left 3, down 2. Quadrant III.', 'D is (3, −2): right 3, down 2. Quadrant IV.'], 'Across first. Then up or down.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Across first. Then up or down.', false];
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Which pair names point A?', show: GRID([[-4, 3, 'A']]), opts: ['(−4, 3)', '(3, −4)', '(4, 3)'], right: 0, n: '(−4, 3)', short: 'point (−4, 3)',
      why: 'Across first: left 4 is −4. Then up 3. <b>(−4, 3)</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Bigger − smaller. Taking a minus away adds.', true];
    PV.ask(sc, { kind: 'who', say: 'From −210 m to 750 m: who\'s right?', show: Bs('−210 m to 750 m'),
      opts: [{ name: 'Avrumi', say: '540 m. 750 − 210.', pic: PIC.avrumi }, { name: 'Binyamin', say: '−960 m. −210 − 750.', pic: PIC.binyamin }, { name: 'Yehuda', say: '960 m. 750 + 210.', pic: PIC.yehuda }], right: 2,
      why: '750 − (−210) = 750 + 210 = <b>960 m</b>. Avrumi took 210 away. Binyamin said minus, but how far is never below zero.', pay: 'Yehuda is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Colder is down. Warmer is up.', true]; PV.ask(sc, I.temp(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the squares between them.', true]; PV.ask(sc, I.dist(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five legs of a trip: pick the change (end − start), then work it out */
  var LEGS = [
    ['Yerushalayim', 750, 'the Yam HaMelach', -430, ['750 − (−430)', '−430 + 750']],
    ['the Yam HaMelach', -430, 'the Kinneret', -210, ['−430 − (−210)', '−210 + (−430)']],
    ['the Kinneret', -210, 'Har Meron', 1200, ['−210 − 1,200', '1,200 − 210']],
    ['Har Meron', 1200, 'Yerushalayim', 750, ['1,200 − 750', '750 + 1,200']],
    ['Yerushalayim', 750, 'the Kinneret', -210, ['750 − (−210)', '−210 + 750']]
  ], li = 0, lst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Trip legs', run: function bigRun(sc) {
    var o = LEGS[li], ch = o[3] - o[1], right = M(o[3]) + ' − ' + (o[1] < 0 ? '(' + M(o[1]) + ')' : M(o[1])), story = '<div class="tstory">From ' + o[0] + ' (' + M(o[1]) + ' m) to ' + o[2] + ' (' + M(o[3]) + ' m).</div>';
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Five legs of the trip. Find each change.'); window.__big = { ask: true }; STAGE.item();
    if (!lst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Leg ' + (li + 1) + ': which shows the change?', show: story, opts: [right].concat(o[4]), right: 0, n: right, short: 'leg ' + (li + 1), why: 'End − start: <b>' + right + '</b>.' }),
      'learn', function (ok) { if (ok) lst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: ch, max: 4, neg: true, say: 'Leg ' + (li + 1) + ': what is the change?', show: story + Bs(right + ' = ' + Q), short: right, pay: (ch < 0 ? 'Down ' : 'Up ') + M(Math.abs(ch)) + ' m!',
      why: right + ' = <b>' + M(ch) + '</b>. ' + (ch < 0 ? 'Down' : 'Up') + ' ' + M(Math.abs(ch)) + ' m.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Leg ' + (li + 1), slip: cap(o[0]) + ' to ' + o[2] + ': ' + M(ch) + ' m' }); li++; lst = 0; if (li < LEGS.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '−6°, then 4° colder: −2° ?'),
      opts: ['Colder goes down. He went up.', 'He should start at 4°.', 'He should take 6 away from 4.'], right: 0, n: 'went up',
      why: '−6 + 4 = −2 is warmer. Colder is down: −6 − 4.', pay: 'Colder goes down!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: -10, max: 2, neg: true, say: 'Fix it. What is it now?', show: B(sg(-6) + ' − 4 = ' + Q), short: 'fix', why: '−6 − 4 = <b>−10°</b>. Colder than −6.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 5, max: 2, neg: true, say: 'Solve. What is n?', show: B('3n + 4 = 19'), short: '3n + 4 = 19', why: '19 − 4 = 15. 15 ÷ 3 = <b>5</b>.' },
      { kind: 'pad', n: 12, max: 2, say: 'Share it out. What is the missing number?', show: B('4(n + 3) = 4n + ' + Q), short: '4(n + 3)', why: '4 × 3 = <b>12</b>.' },
      { kind: 'pad', n: 0.375, max: 4, dec: true, say: 'Write it as a decimal.', show: B('3/8 = ' + Q), short: '3/8', why: '3 ÷ 8 = <b>0.375</b>. It ends.' },
      { kind: 'pad', n: 24, max: 2, neg: true, say: 'Divide. Watch the signs.', show: B(sg(-12) + ' ÷ (' + sg(-0.5) + ') = ' + Q), short: '−12 ÷ (−0.5)', why: 'Minus ÷ minus is plus. 12 ÷ 0.5 = <b>24</b>.' },
      I.temp()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Up is plus. Down is minus. <em>End − start</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your trip legs', home: 'Find how high your town is. How far is it above the Yam HaMelach?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g7-story8', skill: 'I can solve stories with numbers below zero.', builds: 'Adding and multiplying numbers below zero', grower: { label: 'Trip legs', slots: 40 }, screens: S }); });
})();
