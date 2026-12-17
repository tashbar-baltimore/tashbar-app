/* v2/app/g4-math/neg5.js: Level 4 Math, numbers below zero on a thermometer and a number line
   (program.json Level 4 "Negative numbers on a thermometer"; 6.NS.C.5-7 begun, from the Harcourt book's thermometer page).
   I can read and compare temperatures below zero, and find how far apart two temperatures are.
   Builds on g4-math/dec5 (compare: line them up) and the number lines of Level 3; leads to g6-math/int7a.
   Story: a winter week; Shmuli's class keeps a chart of the morning thermometer, and Zeidy tells of a trip up north.
   Model: an upright thermometer drawn to its numbers (a label every 10, a tick every 2, the red line at the temperature); a sideways number line through 0.
   Kinds: pad with the minus key (read it; after a drop or a rise; how many degrees apart), sign (compare: both below zero, one above),
   pick (the coldest of three), who.
   Two-right test: every temperature is a whole number drawn to its own tick; the sign is worked from the two numbers; the 'coldest' choices
   are three different numbers; a drop or rise is said in degrees and the answer worked by adding.
   Mistake met head-on: −8° is warmer than −3° "because 8 is more than 3". Big moment: the class's winter chart, five mornings. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/thermometer.webp', alt: 'An old wall thermometer with numbers on its scale',
    end: '/pics/core-c45-p-snow.webp', ealt: 'A quiet snowy street of rowhouses, a father shovels',
    naftali: '/pics/core-f-cast-naftali.webp', avi: '/pics/core-f-cast-avi.webp', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var mix = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  var sg = function (n) { return n < 0 ? '−' + (-n) : String(n); };
  var dg = function (n) { return sg(n) + '°'; };
  /* the thermometer: −20 to 40, a label every 10, a tick every 2, the red line up to t */
  var therm = function (t) { var lo = -20, hi = 40, H = 300, y = function (v) { return 14 + (hi - v) / (hi - lo) * H; }, h = '<svg viewBox="0 0 150 350" style="width:150px;max-width:40vw;height:auto" role="img" aria-label="a thermometer">';
    h += '<rect x="66" y="6" width="22" height="' + (H + 20) + '" rx="11" fill="#fffdf5" stroke="#3a2510" stroke-width="2.5"/><circle cx="77" cy="' + (H + 34) + '" r="15" fill="#e0452b" stroke="#3a2510" stroke-width="2.5"/>';
    h += '<rect x="71" y="' + y(t) + '" width="12" height="' + (H + 30 - y(t)) + '" fill="#e0452b"/>';
    for (var v = lo; v <= hi; v += 2) { var big = v % 10 === 0; h += '<line x1="' + (big ? 92 : 92) + '" y1="' + y(v) + '" x2="' + (big ? 110 : 101) + '" y2="' + y(v) + '" stroke="#3a2510" stroke-width="' + (big ? 2.5 : 1.3) + '"/>';
      if (big) h += '<text x="114" y="' + (y(v) + 6) + '" font-size="17" font-weight="800" fill="' + (v === 0 ? '#1d5fa8' : '#2a1a08') + '">' + sg(v) + '</text>'; }
    return '<div style="text-align:center">' + h + '</svg></div>'; };
  /* a number line −10 to 10 with dots at the given numbers */
  var line = function (pts) { var x = function (v) { return 20 + (v + 10) * 17; }, h = '<svg viewBox="0 0 380 80" style="width:420px;max-width:92vw;height:auto" role="img" aria-label="a number line from minus 10 to 10">';
    h += '<line x1="10" y1="40" x2="370" y2="40" stroke="#3a2510" stroke-width="2.5"/>';
    for (var v = -10; v <= 10; v++) { h += '<line x1="' + x(v) + '" y1="' + (v % 5 ? 34 : 30) + '" x2="' + x(v) + '" y2="' + (v % 5 ? 46 : 50) + '" stroke="#3a2510" stroke-width="' + (v % 5 ? 1.3 : 2.5) + '"/>';
      if (v % 5 === 0) h += '<text x="' + x(v) + '" y="70" text-anchor="middle" font-size="15" font-weight="800" fill="#2a1a08">' + sg(v) + '</text>'; }
    pts.forEach(function (p) { h += '<circle cx="' + x(p) + '" cy="40" r="7" fill="#e0452b" stroke="#3a2510" stroke-width="1.5"/><text x="' + x(p) + '" y="20" text-anchor="middle" font-size="15" font-weight="800" fill="#e0452b">' + sg(p) + '</text>'; });
    return '<div style="text-align:center">' + h + '</svg></div>'; };
  var even = function (a, b) { return 2 * R(Math.ceil(a / 2), Math.floor(b / 2)); };
  var I = {
    /* read the thermometer (below zero most of the time) */
    read: function () { var t = R(0, 3) ? even(-18, -2) : even(2, 38);
      return { kind: 'pad', n: t, max: 2, neg: true, say: 'What does the thermometer say?', show: therm(t) + B(Q + '°'), short: 'read ' + t,
        why: t < 0 ? 'The red line is ' + (-t) + ' below 0: <b>' + dg(t) + '</b>.' : 'The red line is ' + t + ' above 0: <b>' + dg(t) + '</b>.' }; },
    /* compare: both below zero (the trap), or one above */
    cmp: function (k) { k = k || PV.pick(['both', 'both', 'one']); var a, b;
      if (k === 'both') { a = -R(1, 15); do { b = -R(1, 15); } while (b === a); } else { a = -R(1, 12); b = R(1, 12); }
      if (R(0, 1)) { var t = a; a = b; b = t; }
      var g = a > b ? '>' : '<';
      return { kind: 'sign', a: a, b: b, la: dg(a), lb: dg(b), n: g, say: 'Compare. Tap <, = or >.', short: dg(a) + ' ? ' + dg(b),
        why: 'Up the thermometer is warmer. ' + dg(Math.max(a, b)) + ' is higher. So <b>' + dg(a) + ' ' + (g === '>' ? '&gt;' : '&lt;') + ' ' + dg(b) + '</b>.' }; },
    /* the coldest of three */
    cold: function () { var t = mix([-R(7, 10), -R(1, 4), R(2, 9)])   /* 3 or more apart: labels never touch (MATH-L4-C note 1) */, lo = Math.min.apply(null, t);
      return { kind: 'pick', say: 'Which morning was the coldest?', show: line(t), opts: t.map(dg), right: t.indexOf(lo), n: dg(lo), short: 'coldest of ' + t.map(sg).join(', '),
        why: 'Coldest is lowest, furthest left: <b>' + dg(lo) + '</b>.' }; },
    /* how many degrees apart: across 0 most of the time */
    apart: function () { var a = -R(2, 9), b = R(1, 9), n = b - a;   /* always across 0: the way teach3 shows (MISTAKES 41) */
      return { kind: 'pad', n: n, max: 2, say: 'How many degrees warmer?', show: '<div class="tstory">From ' + dg(a) + ' to ' + dg(b) + '.</div>' + line([a, b]), short: dg(a) + ' to ' + dg(b),
        why: b > 0 ? 'Up to 0 is ' + (-a) + '. Then up to ' + b + ' is ' + b + '. ' + (-a) + ' + ' + b + ' = <b>' + n + '</b>.' : 'Count up from ' + dg(a) + ' to ' + dg(b) + ': <b>' + n + '</b>.' }; },
    /* after a drop or a rise */
    move: function (k) { k = k || PV.pick(['drop', 'rise']); var a, d, n;
      if (k === 'drop') { a = R(1, 8); d = R(a + 1, a + 9); n = a - d; } else { a = -R(3, 12); d = R(1, 15); if (d === -a) d++; n = a + d; }
      return { kind: 'pad', n: n, max: 2, neg: true, say: 'What is it now?', show: '<div class="tstory">It was ' + dg(a) + '. It ' + (k === 'drop' ? 'dropped' : 'rose') + ' ' + d + ' degrees.</div>' + therm(a), short: dg(a) + (k === 'drop' ? ' drop ' : ' rise ') + d,
        why: k === 'drop' ? 'Down ' + a + ' to 0, then down ' + (d - a) + ' more: <b>' + dg(n) + '</b>.' : (n < 0 ? 'Up ' + d + ' from ' + dg(a) + ': still below 0, <b>' + dg(n) + '</b>.' : 'Up ' + (-a) + ' to 0, then up ' + n + ' more: <b>' + dg(n) + '</b>.') }; }
  };
  var LEVELS = [
    { name: 'Level 1: read below zero', n: 6, gen: function (k) { return [I.read, function () { return I.cmp('one'); }, I.read, I.cold, I.read, function () { return I.cmp('both'); }][k](); } },
    { name: 'Level 2: compare', n: 6, gen: function (k) { return [function () { return I.cmp('both'); }, I.cold, function () { return I.cmp(); }, I.read, function () { return I.cmp('both'); }, I.apart][k](); } },
    { name: 'Level 3: how far, and changes', n: 6, gen: function (k) { return [I.apart, function () { return I.move('drop'); }, I.apart, function () { return I.move('rise'); }, function () { return I.cmp('both'); }, function () { return I.move(); }][k](); } }
  ];
  var checkSet = function () { return [I.cmp('both'), I.read(), I.cold(), I.apart(), I.move('drop'), I.move('rise')]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The winter chart', run: function (sc) {
    PV.show(sc, STAGE.say('Monday was cold. <em>Below zero</em> cold!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The red line went under the 0.</p><p>How do we write that?</p><p>And how cold is it?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The winter chart', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'The line is 6 under the 0. What is it?', show: therm(-6), opts: ['−6°', '6°', '−4°'], right: 0, n: '−6°', short: 'read −6',
      why: 'Under 0 gets a minus: <b>−6°</b>, "minus six".', pay: 'Minus 6!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 24, max: 2, say: 'Warm-up! What does the thermometer say?', show: therm(24) + B(Q + '°'), short: 'read 24', why: '20, then 2 ticks of 2: <b>24°</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'sign', a: 0.45, b: 0.5, la: '0.45', lb: '0.5', n: '<', say: 'Warm-up! Compare. Tap <, = or >.', short: '0.45 ? 0.5', why: '0.5 is 0.50. 45 is less than 50. <b>0.45 &lt; 0.5</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: below zero', run: function (sc) {
    G4.worked(sc, 'Under 0 gets a <em>minus</em>.', [therm(10), therm(0), therm(-10)],
      ['10 above 0: 10°.', 'Right at 0: 0°.', '10 under 0: −10°, "minus ten".'], 'Below zero: <b>a minus sign</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: colder', run: function (sc) {
    G4.worked(sc, 'Compare <em>−8°</em> and <em>−3°</em>.', [line([-8, -3]), line([-8, -3]), B('−8° &lt; −3°')],
      ['Both are below 0.', '−8 is further down, further left.', 'Lower is colder.'], 'So <b>−8° &lt; −3°</b>: −8° is colder.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: how far apart', run: function (sc) {
    G4.worked(sc, 'From <em>−4°</em> to <em>6°</em>.', [line([-4, 6]), B('−4 to 0: 4'), B('0 to 6: 6. In all 10.')],
      ['Count in two parts.', 'Up to 0 first: 4.', 'Then up to 6: 6 more.'], 'Across 0: <b>add the two parts</b>.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count down from 0. Each tick is 2.', true]; PV.ask(sc, I.read(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which is lower on the thermometer?', true];
    PV.ask(sc, { kind: 'who', say: '−9° or −2°: which is colder?', show: line([-9, -2]),
      opts: [{ name: 'Avi', say: '−2°. 2 is less than 9.', pic: PIC.avi }, { name: 'Chaim', say: 'The same. Both are below 0.', pic: PIC.chaim }, { name: 'Naftali', say: '−9°. It is further below 0.', pic: PIC.naftali }], right: 2,
      why: '−9° is 9 below 0; −2° is only 2 below. <b>−9° is colder</b>. Avi forgot the minus. Chaim forgot how far below.', pay: 'Naftali looked how far below!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Further left is less.', true]; PV.ask(sc, I.cmp('both'), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Up to 0 first, then on.', true]; PV.ask(sc, I.apart(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the winter chart: five mornings */
  var ORD = [
    ['Monday', function () { var it = I.read(); it.say = 'Monday. Read the thermometer.'; return it; }],
    ['Tuesday', function () { var it = I.move('drop'); return it; }],
    ['Wednesday', function () { var it = I.cmp('both'); it.say = 'Two mornings. Tap <, = or >.'; return it; }],
    ['Thursday', function () { var it = I.apart(); return it; }],
    ['Friday', function () { var it = I.cold(); it.say = 'Three mornings. Which was the coldest?'; return it; }]
  ], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The winter chart', run: function bigRun(sc) {
    var o = ORD[oi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five cold mornings. Fill the chart.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': on the chart!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says −8° is warmer. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '−8° is warmer than −3°, because 8 &gt; 3 ?') + line([-8, -3]),
      opts: ['He forgot the minus. −8° is further below 0.', 'He is right: 8 is more than 3.', 'They are the same: both have a minus.'], right: 0, n: 'forgot the minus',
      why: 'Below 0, a bigger number is further down: colder. −8° &lt; −3°.', pay: 'Lower is colder!' }, 'learn', function () {
      PV.ask(sc, { kind: 'sign', a: -8, b: -3, la: '−8°', lb: '−3°', n: '<', say: 'Fix it. Tap <, = or >.', short: '−8° ? −3°', why: '−8° is lower. <b>−8° &lt; −3°</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 35, max: 2, say: 'Find the area.', show: B('a 7 ft by 5 ft rug'), short: 'area 7 × 5', why: '7 × 5 = <b>35</b> square feet.' },
      { kind: 'pad', n: 3.25, max: 3, dec: true, say: 'Line up the points. Add.', show: B('1.75 + 1.5 = ' + Q), short: '1.75 + 1.5', why: '1.75 + 1.50 = <b>3.25</b>.' },
      I.cmp('both'),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 75, max: 2, say: 'Change it all to minutes.', show: B('1 hr 15 min = ' + Q + ' min'), short: '1 hr 15 min', why: '60 + 15 = <b>75</b>.' },
      I.apart()
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Below 0: a <em>minus</em>. Lower is <em>colder</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your winter chart', home: 'Look at the weather this week. Find the coldest day.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-neg5', skill: 'I can read and compare temperatures below zero, and find how far apart they are.', builds: 'Comparing decimals and number lines', grower: { label: 'Snowflakes', slots: 40 }, screens: S }); });
})();
