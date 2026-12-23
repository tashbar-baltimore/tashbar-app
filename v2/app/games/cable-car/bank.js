/* v2/app/games/cable-car/bank.js: THE LAST CABLE CAR, the levels and THE JUDGE (board row C-MEAS, the measurement game).
   One stop of the bunk's trip per level, in skill order. Each level makes its jobs fresh (make(id, k): job k of a stop), and only
   judge(job, answer) says right or wrong; it also names the mistake (slip) so the game can show why, and send him back to the
   teaching when the same slip comes twice.
   Skills and lessons (games/half.js):
     T1 T2 T3  g3-math/time3 (MATH.MEAS.L04.07): time to the minute, minutes later, how long. The lesson's own numbers: a time to the
               minute is never on a 5; minutes later and how long are 12 to 55 minutes and often cross the hour.
     U1 U2     g3-math/unit3 (MATH.MEAS.L05.01, its lesson code; lv U1,U2): big to small (times), small to big (divide), compare.
               Facts: 1 ft = 12 in, 1 yd = 3 ft, 1 gal = 4 qt, 1 qt = 2 pt, 1 lb = 16 oz.
     U3 U4 U5  g4-math/unit5 (MATH.MEAS.L05.01; lv U3,U4,U5): metric and time units, two-part amounts (multiply, then add), compare.
               Facts: 1 m = 100 cm, 1 km = 1,000 m, 1 kg = 1,000 g, 1 L = 1,000 mL, 1 hr = 60 min, 1 min = 60 sec.
     FN        the last cable car: every time job and every Level 3 unit job, mixed (open after the fair).
   Every answer is worked one way to make the job and checked another way in v2/tests/cable-car.js. */
(function () {
  var R = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var fmt = function (n) { return n >= 1000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : String(n); };
  var T = function (h, m) { return h + ':' + (m < 10 ? '0' : '') + m; };
  var nx = function (h) { return h % 12 + 1; };
  var add = function (h, m, d) { var t = m + d; return [t >= 60 ? nx(h) : h, t % 60]; };
  /* an hour from h0 to h1 on the clock face (12 to 2 means 12, 1 or 2) */
  var HR = function (h0, h1) { h0 = h0 || 1; h1 = h1 || 12; if (h0 <= h1) return R(h0, h1); var a = []; for (var h = h0; h <= 12; h++) a.push(h); for (h = 1; h <= h1; h++) a.push(h); return pick(a); };
  var tm1 = function (h0, h1) { for (;;) { var m = R(6, 58); if (m % 5) return [HR(h0, h1), m]; } };   /* to the minute: never on a 5 */

  /* ---------- the units: [big, bigs, small, smalls, how many small in one big, most big units, short big, short small] ---------- */
  var U = { ft: ['foot', 'feet', 'inch', 'inches', 12, 6, 'ft', 'in'], yd: ['yard', 'yards', 'foot', 'feet', 3, 9, 'yd', 'ft'],
    gal: ['gallon', 'gallons', 'quart', 'quarts', 4, 9, 'gal', 'qt'], qt: ['quart', 'quarts', 'pint', 'pints', 2, 9, 'qt', 'pt'],
    lb: ['pound', 'pounds', 'ounce', 'ounces', 16, 5, 'lb', 'oz'],
    m: ['meter', 'meters', 'centimeter', 'centimeters', 100, 9, 'm', 'cm'], km: ['kilometer', 'kilometers', 'meter', 'meters', 1000, 6, 'km', 'm'],
    kg: ['kilogram', 'kilograms', 'gram', 'grams', 1000, 6, 'kg', 'g'], L: ['liter', 'liters', 'milliliter', 'milliliters', 1000, 6, 'L', 'mL'],
    hr: ['hour', 'hours', 'minute', 'minutes', 60, 5, 'hr', 'min'], min: ['minute', 'minutes', 'second', 'seconds', 60, 5, 'min', 'sec'] };
  var L3 = ['ft', 'yd', 'gal', 'qt', 'lb'], MET = ['m', 'km', 'kg', 'L', 'hr', 'min'];
  var nm = function (u, n, small) { var x = U[u]; return fmt(n) + ' ' + (small ? (n === 1 ? x[2] : x[3]) : (n === 1 ? x[0] : x[1])); };
  var fact = function (u) { var x = U[u]; if (!x) return ''; return '1 ' + x[0] + ' = ' + fmt(x[4]) + ' ' + x[3]; };
  /* what each unit job is about on the trip (the thing he measures), so the job is a real job, not a bare sum */
  var WHAT = { ft: ['board', 'The bench board is', 'long'], yd: ['rope', 'The rope is', 'long'], gal: ['juice', 'The pitchers hold', 'of juice'],
    qt: ['milk', 'The jug holds', 'of milk'], lb: ['apples', 'The bag holds', 'of apples'], m: ['path', 'The path is', 'long'],
    km: ['boat', 'The boat ride is', ''], kg: ['sand', 'The sand on the scale is', ''], L: ['water', 'The bottle holds', 'of water'],
    hr: ['boat', 'The boat ride is', ''], min: ['row', 'The race is', ''] };
  var full = function (u, k, r) { return nm(u, k) + ' ' + nm(u, r, true); };
  var line = function (u, amt) { var w = WHAT[u]; return w[1] + ' ' + amt + (w[2] ? ' ' + w[2] : '') + '.'; };

  /* ---------- the jobs ---------- */
  var J = {
    /* read the watch to the minute: he types the time */
    read: function (h0, h1) { var t = tm1(h0 || 1, h1 || 12);
      return { kind: 'read', h: t[0], m: t[1], ask: 'What time is it?', say: 'Look at the watch. What time is it?', show: { clock: [t[0], t[1]] }, ans: T(t[0], t[1]) }; },
    /* set the watch: he turns the hands */
    set: function (h0, h1, why) { var t = tm1(h0 || 1, h1 || 12), s = [t[0] === 12 ? 11 : t[0] + 1, R(0, 11) * 5];
      return { kind: 'set', h: t[0], m: t[1], sh: s[0], sm: s[1], ask: 'Set the watch to ' + T(t[0], t[1]) + '.', say: (why || 'The cable car comes at') + ' ' + T(t[0], t[1]) + '. Set the watch.', ans: T(t[0], t[1]) }; },
    /* minutes later: the watch starts at the start; he winds it on to the end */
    later: function (what, h0, h1) { var s = [HR(h0 || 1, h1 || 11), R(1, 11) * 5], d = R(12, 50); if (Math.random() < 0.7) d = Math.max(d, 61 - s[1]); if (d > 55) d = 55;
      if ((s[1] + d) % 60 === 0) d += d >= 55 ? -1 : 1; var e = add(s[0], s[1], d);   /* rev4: never past the lesson's 55 */
      return { kind: 'later', h: e[0], m: e[1], sh: s[0], sm: s[1], d: d, ask: 'Start ' + T(s[0], s[1]) + '. ' + d + ' minutes. Set the end.', say: (what || 'We start at') + ' ' + T(s[0], s[1]) + '. It takes ' + d + ' minutes. Turn the hands to the end time.', ans: T(e[0], e[1]) }; },
    /* the finale: the car doors open before the last car leaves at 6:45 (rev2 must-fix: never 6:46 to 6:58) */
    /* how long: two watches; he types the minutes */
    long: function (what, h0, h1) { var s = [HR(h0 || 1, h1 || 11), R(1, 11) * 5 + (Math.random() < 0.4 ? R(1, 4) : 0)], d = R(12, 55); if (Math.random() < 0.7) d = Math.max(d, Math.min(55, 61 - s[1]));
      if ((s[1] + d) % 60 === 0) d += d >= 55 ? -1 : 1; var e = add(s[0], s[1], d);   /* rev4: never past the lesson's 55 */
      return { kind: 'long', sh: s[0], sm: s[1], h: e[0], m: e[1], n: d, ask: T(s[0], s[1]) + ' to ' + T(e[0], e[1]) + '. How many minutes?', say: (what || 'The walk starts at') + ' ' + T(s[0], s[1]) + '. ' + ({ 'We line up at': 'The car comes at', 'The canoe ride starts at': 'The canoes come back at', 'The swim starts at': 'The swim ends at', 'Fishing starts at': 'Fishing ends at' }[what] || 'It ends at') + ' ' + T(e[0], e[1]) + '. How many minutes?',   /* rev2 words: says where it ends */
        show: { two: [[s[0], s[1]], [e[0], e[1]]] }, ans: String(d), unit: 'minutes' }; },
    /* big to small: times */
    down: function (u, k) { u = u || pick(L3); var x = U[u]; k = k || R(2, x[5]); var n = k * x[4];
      return { kind: 'down', u: u, k: k, n: n, ask: nm(u, k) + ' = ? ' + x[3] + '.', say: line(u, nm(u, k)) + ' How many ' + x[3] + '?', show: { units: [u, k, 0] }, ans: String(n), unit: x[3] }; },
    /* small to big: divide (the number is always a whole number of big units) */
    up: function (u) { u = u || pick(L3); var x = U[u], k = R(2, x[5]), n = k * x[4];
      return { kind: 'up', u: u, k: k, n: k, small: n, ask: nm(u, n, true) + ' = ? ' + x[1] + '.', say: line(u, nm(u, n, true)) + ' How many ' + x[1] + '?', show: { units: [u, k, 0, true] }, ans: String(k), unit: x[1] }; },
    /* two parts: multiply, then add */
    two: function (u) { u = u || pick(['ft', 'yd', 'lb', 'hr', 'min', 'm']); var x = U[u], k = R(1, Math.min(x[5], 5)), r = R(1, x[4] - 1); if (x[4] === 100) r = R(5, 95); if (x[4] === 60) r = R(1, 11) * 5;
      var n = k * x[4] + r, amt = fmt(k) + ' ' + x[6] + ' ' + fmt(r) + ' ' + x[7];
      return { kind: 'two', u: u, k: k, r: r, n: n, ask: amt + ' = ? ' + x[3] + '.', say: line(u, full(u, k, r)) + ' How many ' + x[3] + '?', show: { units: [u, k, r] }, ans: String(n), unit: x[3] }; },
    /* compare: two amounts in different units of the same kind; he taps <, = or > */
    cmp: function (us, parts) { var u = pick(us || L3), x = U[u], k = R(2, Math.min(x[5], 6)), r = parts ? (x[4] === 60 ? R(1, 11) * 5 : R(1, x[4] - 1)) : 0, a = k * x[4] + r, way = R(0, 2), b;
      if (way === 1) b = a; else { var off = Math.max(1, Math.round(x[4] * (Math.random() < 0.5 ? 0.25 : 0.5))); b = way === 0 ? a + off : a - off; }
      /* the trap: the small number is bigger than the big one, but the big unit holds more (3 ft and 30 in) when that is true */
      var left = parts ? fmt(k) + ' ' + x[6] + ' ' + fmt(r) + ' ' + x[7] : nm(u, k), right = nm(u, b, true), spoken = parts ? full(u, k, r) : left, sign = a < b ? '<' : a > b ? '>' : '=';
      return { kind: 'cmp', u: u, a: a, b: b, ask: left + ' ? ' + right, say: 'Compare ' + spoken + ' and ' + right + '. Tap <, = or >.', show: { cmp: [left, right] }, ans: sign, opts: ['<', '=', '>'], left: left, right: right }; }
  };
  /* the scene line before the job, by stop (plain words: what the bunk is doing) */
  /* rev2 story: each stop's times fit its time of day (the Peak 8-11, the Treehouses 9-12, the Lake 12-2, the finale before 6:45) */
  /* rev3: every finale time is before the 6:45 last car (the end of a later or how-long job, the time on a read or set watch) */
  /* the finale's windows (minutes after 5:00): [end from, end to, start from, start to]; a job starts after the one before ends, so the evening runs in order */
  var FWIN = [[17, 29, 0, 15], [30, 39], null, [52, 69, 40, 45], null, [82, 94, 70, 75], null, [95, 104]];
  var inWin = function (f, w) { for (;;) { var e = f(); if (!w) return e; var t = (e.h % 12) * 60 + e.m - 300, t0 = e.sh == null ? 0 : (e.sh % 12) * 60 + e.sm - 300;
    if (t >= w[0] && t <= w[1] && (w[2] == null || (t0 >= w[2] && t0 <= w[3]))) return e; } };
  var LV = [
    { id: 'T1', name: 'The Peak', does: 'Read and set the watch to the minute', place: 'peak', skill: 'MATH.MEAS.L04.07', lesson: 'g3-math/time3',
      make: function (k) { return [J.read(8, 11), J.set(8, 11, 'The next car comes at'), J.read(8, 11), J.read(8, 11), J.set(8, 11), J.read(8, 11)][k % 6]; } },
    { id: 'T2', name: 'The Treehouses', does: 'Minutes later: turn the hands on', place: 'trees', skill: 'MATH.MEAS.L04.07', lesson: 'g3-math/time3',
      make: function (k) { return [J.later('We start the bridges at', 9, 11), J.later('Lunch starts at', 11, 12), J.read(10, 12), J.later('The climb starts at', 9, 11), J.later(null, 9, 11), J.set(10, 12)][k % 6]; } },
    { id: 'T3', name: 'The Lake', does: 'How long? Count on from the start to the end', place: 'lake', skill: 'MATH.MEAS.L04.07', lesson: 'g3-math/time3',
      make: function (k) { return [J.long('The canoe ride starts at', 12, 2), J.long('The swim starts at', 12, 2), J.later('The boat leaves at', 1, 2), J.long('Fishing starts at', 1, 2), J.long(null, 12, 2), J.read(12, 2)][k % 6]; } },
    { id: 'U1', name: 'The Farm', does: 'Big units to small: multiply', place: 'farm', skill: 'MATH.MEAS.L05.01', lesson: 'g3-math/unit3',
      make: function (k) { return [J.down('lb'), J.down('gal'), J.down('yd'), J.cmp(['ft', 'lb', 'gal']), J.down('qt'), J.down()][k % 6]; } },   /* rev4: a compare (big to small first) breaks the run */
    { id: 'U2', name: 'The Fair', does: 'Small units to big: divide. Compare.', place: 'fair', skill: 'MATH.MEAS.L05.01', lesson: 'g3-math/unit3',
      make: function (k) { return [J.up('ft'), J.cmp(), J.up('gal'), J.down(), J.cmp(), J.up()][k % 6]; } },
    { id: 'U3', name: 'The Beach', does: 'Change units: multiply, then add', place: 'beach', skill: 'MATH.MEAS.L05.01', lesson: 'g4-math/unit5',
      make: function (k) { return [J.down('m'), J.two('ft'), J.down('kg'), J.two('hr'), J.down(pick(['L', 'km', 'min'])), J.two('lb')][k % 6]; } },
    { id: 'U4', name: 'The Lighthouse', does: 'Two parts: multiply, then add', place: 'light', skill: 'MATH.MEAS.L05.01', lesson: 'g4-math/unit5',
      make: function (k) { return [J.two('ft'), J.two('hr'), J.two('lb'), J.down(pick(MET)), J.two('m'), J.two('min')][k % 6]; } },
    { id: 'U5', name: 'The Dock', does: 'Compare: change to the small unit first', place: 'dock', skill: 'MATH.MEAS.L05.01', lesson: 'g4-math/unit5',
      make: function (k) { return [J.cmp(['ft', 'lb', 'hr', 'm'], true), J.cmp(['m', 'kg', 'L', 'km']), J.two(), J.cmp(['ft', 'yd', 'min'], true), J.cmp(MET), J.cmp(['hr', 'lb', 'm'], true)][k % 6]; } },
    { id: 'FN', name: 'The Last Cable Car', does: 'Everything, before the last car home', place: 'dusk', skill: 'MATH.MEAS.L04.07', also: [], lesson: 'g3-math/time3', boss: true,
      /* G-CABLE 12-22: the evening runs in order (snack, watch, walk, line up, doors), each time later than the one before, all before 6:45 */
      make: function (k) { var w = FWIN[k % 8]; return inWin(function () { return [J.later('The last snack starts at', 5, 5), J.read(5, 5), J.down(), J.later('The walk to the car starts at', 5, 5), J.up(), J.long('We line up at', 6, 6), J.cmp(), J.set(6, 6, 'The car doors open at')][k % 8]; }, w); } }
  ];
  LV.forEach(function (l, n) { l.n = n; l.jobs = l.boss ? 8 : 6; });

  /* ---------- THE JUDGE: right or wrong, and the slip ---------- */
  var mins = function (h, m) { return (h % 12) * 60 + m; };
  function judge(e, a) {
    var right = e.ans, ok = false, slip = 'other';
    if (e.kind === 'set' || e.kind === 'later') {   /* a = { h, m } from the watch */
      a = a || {}; ok = a.h === e.h && a.m === e.m;
      if (!ok) { var dm = a.m - e.m;
        if (a.m === e.m) slip = e.kind === 'later' && e.sm + e.d >= 60 ? 'past' : 'hour';   /* the right minutes, the short hand on the wrong hour (later: he did not wind past 12) */
        else if (Math.abs(dm) % 5 === 0 && Math.abs(dm) <= 15) slip = 'five';     /* off by a 5 or a few */
        else if (Math.abs(dm) <= 4) slip = 'ones';                                /* counted the small marks wrong */
        else slip = 'count'; }
    } else if (e.kind === 'read') {
      var s = String(a == null ? '' : a).replace(/[^0-9]/g, ''), h = +s.slice(0, -2), m = +s.slice(-2); ok = s.length >= 3 && h === e.h && m === e.m;
      if (!ok) { if (m === e.m) slip = 'hour'; else if (h === e.h && Math.abs(m - e.m) <= 4) slip = 'ones'; else if (h === e.h && m === Math.floor(e.m / 5)) slip = 'number'; else if (h === e.h && Math.abs(m - e.m) % 5 === 0) slip = 'five'; else slip = 'count'; }
    } else if (e.kind === 'cmp') {
      ok = a === e.ans; if (!ok) slip = 'cmp';
    } else {   /* a number */
      var v = +String(a == null ? '' : a).replace(/[^0-9]/g, ''), want = +e.ans; ok = v === want && String(a).replace(/[^0-9]/g, '') !== '';
      if (!ok) {
        if (e.kind === 'long') { var dd = (e.h * 100 + e.m) - (e.sh * 100 + e.sm); if (e.h < e.sh) dd += 1200; slip = v === dd ? 'hundred' : v === 60 - e.sm && e.sm + e.n >= 60 ? 'half' : Math.abs(v - want) % 5 === 0 && Math.abs(v - want) <= 15 ? 'five' : 'count'; }
        else if (e.kind === 'down') { var x = U[e.u]; slip = v === e.k * 10 && x[4] !== 10 ? 'ten' : v === e.k + x[4] ? 'plus' : v === e.k ? 'same' : 'fact'; }
        else if (e.kind === 'up') { var y = U[e.u]; slip = v === e.small * y[4] ? 'times' : v === e.small ? 'same' : 'fact'; }
        else if (e.kind === 'two') { var z = U[e.u]; slip = String(v) === String(e.k) + String(e.r) ? 'side' : v === e.k * z[4] ? 'part' : v === e.k * 10 + e.r ? 'ten' : 'fact'; }
      }
    }
    return { ok: ok, right: right, slip: ok ? '' : slip, why: ok ? '' : why(e, slip) };
  }
  /* one plain line: what was wrong (at most 10 words), and the steps (the How to do it card) */
  function why(e, slip) {
    var x = U[e.u] || [], W = {
      hour: 'Look at the short hand. It shows the hour.', number: 'Past the ' + Math.floor(e.m / 5) + ' is ' + Math.floor(e.m / 5) * 5 + '. Then count the small marks.', past: 'Past the 12, it is the next hour.', five: 'Count by 5s, then the small marks.', ones: 'Count the small marks, one by one.',
      hundred: 'An hour has 60 minutes, not 100.', half: 'Add the minutes after the hour too.',
      count: e.kind === 'read' || e.kind === 'set' ? 'Short hand: the hour. Long hand: the minutes.' : (e.kind === 'later' ? e.sm + e.d : e.sm + e.n) >= 60 ? 'Count to the next hour. Then count to the end.' : 'Count on from the start to the end.',   /* rev2: only a job that crosses the hour hears 'next hour' */   /* read and set: no 'how long' line (C-MEAS 2026-12-21) */
      ten: '1 ' + x[0] + ' is ' + fmt(x[4]) + ' ' + x[3] + ', not 10.', plus: 'Big to small: multiply, do not add.', same: 'You wrote the same number. Change it to ' + x[3] + '.',
      fact: fact(e.u) + '.', times: 'Small to big: divide.', side: 'Multiply by ' + fmt(x[4]) + ', then add.', part: 'Add the ' + fmt(e.r) + ' ' + x[3] + ' too.',
      cmp: 'Change both to ' + x[3] + ' first.', other: 'Read the job again. Check each number.' };
    return W[slip] || W.other;
  }
  function steps(e) {
    var x = U[e.u] || [];
    if (e.kind === 'read' || e.kind === 'set') return ['Short hand: just past the ' + e.h + '.', 'Long hand: count by 5s to ' + Math.floor(e.m / 5) * 5 + '.', 'Then ' + (e.m % 5) + ' small mark' + (e.m % 5 === 1 ? '' : 's') + ': ' + T(e.h, e.m) + '.'];
    if (e.kind === 'later') { var up = 60 - e.sm; return e.sm + e.d >= 60 ? ['Start ' + T(e.sh, e.sm) + '.', up + ' minutes fills the hour: ' + T(nx(e.sh), 0) + '.', (e.d - up) + ' more: ' + T(e.h, e.m) + '.'] : ['Start ' + T(e.sh, e.sm) + '.', 'Count on ' + e.d + ' minutes.', 'The end: ' + T(e.h, e.m) + '.']; }
    if (e.kind === 'long') { var u2 = 60 - e.sm; return e.sm + e.n >= 60 ? [T(e.sh, e.sm) + ' to ' + T(nx(e.sh), 0) + ' is ' + u2 + '.', T(nx(e.sh), 0) + ' to ' + T(e.h, e.m) + ' is ' + e.m + '.', u2 + ' + ' + e.m + ' = ' + e.n + ' minutes.'] : ['From ' + e.sm + ' to ' + e.m + ' minutes.', e.m + ' − ' + e.sm + ' = ' + e.n + '.', e.n + ' minutes.']; }
    if (e.kind === 'down') return [fact(e.u) + '.', e.k + ' ' + x[1] + ': ' + e.k + ' × ' + fmt(x[4]) + '.', '= ' + fmt(e.n) + ' ' + x[3] + '.'];
    if (e.kind === 'up') return [fact(e.u) + '.', fmt(e.small) + ' ÷ ' + fmt(x[4]) + '.', '= ' + e.k + ' ' + (e.k === 1 ? x[0] : x[1]) + '.'];
    if (e.kind === 'two') return [fact(e.u) + '.', e.k + ' × ' + fmt(x[4]) + ' = ' + fmt(e.k * x[4]) + '.', fmt(e.k * x[4]) + ' + ' + fmt(e.r) + ' = ' + fmt(e.n) + ' ' + x[3] + '.'];
    if (e.kind === 'cmp') return [fact(e.u) + '.', e.left + ' = ' + nm(e.u, e.a, true) + '.', fmt(e.a) + ' ' + e.ans + ' ' + fmt(e.b) + '.'];
    return [];
  }
  /* ---------- THE SKY LINE (seat G-CABLE, MONDAY "GAME LOOP FIRST"): the three cables at a switch tower ----------
     On the ride the job's answer is a cable: he steers the car onto it. choices(e) gives the right answer and two NEAR MISSES, each the
     answer a real slip makes (the slips judge() names: the hour hand read wrong, off by 5, the small marks miscounted, 100 minutes in an
     hour, times 10, adding the big and the small, the same number, the two numbers written side by side ...). Only judge() says which is
     right (the test re-judges every one). A plaque reads like the answer he would write: "8:37", "45 min", "36 in", "<". */
  var unit = function (e) { var x = U[e.u] || []; return e.kind === 'up' ? x[6] : x[7]; };
  function wrongs(e) {
    var w = [], add2 = function (v) { w.push(v); }, ok = function (h, m) { return h >= 1 && h <= 12 && m >= 0 && m <= 59; };
    if (e.kind === 'read' || e.kind === 'set' || e.kind === 'later') {
      var h = e.h, m = e.m, prev = h === 1 ? 12 : h - 1;
      if (e.kind === 'later' && e.sm + e.d >= 60) add2([e.sh, m]);              /* past the 12 he kept the start hour */
      add2([m >= 30 ? nx(h) : prev, m]);                                          /* the short hand read as the nearer number */
      add2([h, m + (m % 5 >= 3 || m > 54 ? -5 : 5)]);                             /* off by a 5 */
      add2([h, m + (m % 5 === 1 ? -2 : m % 5 === 4 ? 2 : (Math.random() < 0.5 ? 1 : -1) * (1 + (m % 2)))]);   /* the small marks */
      if (e.kind === 'read' && Math.floor(m / 5) >= 1) add2([h, Math.floor(m / 5)]);                         /* the number the long hand is past */
      if (e.kind === 'later') add2([e.sh + Math.floor((e.sm + e.d) / 100), (e.sm + e.d) % 100]);            /* 100 minutes in an hour */
      return w.filter(function (a) { return ok(a[0], a[1]); }).map(function (a) { return T(a[0], a[1]); });
    }
    if (e.kind === 'long') { var raw = (e.h * 100 + e.m) - (e.sh * 100 + e.sm); if (e.h < e.sh) raw += 1200;
      add2(raw); if (e.sm + e.n >= 60) { add2(60 - e.sm); add2(e.m); } add2(e.n + 5); add2(e.n - 5); add2(e.n + 10);
      return w.filter(function (v) { return v > 0 && v < 200; }).map(String); }
    if (e.kind === 'down') { var x = U[e.u]; add2(e.k * 10); add2(e.k + x[4]); add2((e.k + 1) * x[4]); add2((e.k - 1) * x[4]); add2(e.k);
      return w.filter(function (v) { return v > 0; }).map(String); }
    if (e.kind === 'up') { var y = U[e.u]; add2(e.k + 1); add2(e.k - 1); add2(e.small - y[4]); add2(Math.round(e.small / 10)); add2(e.k * 2);
      return w.filter(function (v) { return v > 0 && v < 1000; }).map(String); }
    if (e.kind === 'two') { var z = U[e.u]; add2(+(String(e.k) + String(e.r))); add2(e.k * z[4]); add2(e.k * 10 + e.r); add2(e.n + z[4]); add2((e.k + e.r) * 1);
      return w.filter(function (v) { return v > 0; }).map(String); }
    return [];
  }
  /* more near numbers on both sides (a slip of one unit, a 5, a 10), so the right answer can be the smallest, the middle or the largest */
  function extras(e) {
    if (e.kind === 'read' || e.kind === 'set' || e.kind === 'later') { var h = e.h, m = e.m, a = [[h, m + 5], [h, m - 5], [h, m + 10], [h, m - 10], [h, m + 1], [h, m - 1], [nx(h), m], [h === 1 ? 12 : h - 1, m], [nx(h), m + 5], [nx(h), m - 5], [h === 1 ? 12 : h - 1, m + 5], [h === 1 ? 12 : h - 1, m - 5]];
      return a.filter(function (x) { return x[1] >= 0 && x[1] <= 59; }).map(function (x) { return T(x[0], x[1]); }); }
    var n = +e.ans, x = U[e.u] || [], st = e.kind === 'long' ? [5, 10, 1, 15] : e.kind === 'up' ? [1, 2, 3] : [x[4] || 1, 10, 1, 2 * (x[4] || 1), 5];
    var out = []; st.forEach(function (d) { out.push(String(n + d)); if (n - d > 0) out.push(String(n - d)); }); return out;
  }
  var num = function (v) { v = String(v); return v.indexOf(':') > 0 ? (+v.split(':')[0] % 12) * 60 + +v.split(':')[1] : +v; };
  /* rev6: three times where each wrong one changes only the hour or only the minutes give the right one away (it shares its hour with
     one plaque and its minutes with the other). So for watch jobs the pair of wrong times is chosen by its pattern: which plaques share
     an hour or minutes with which. There are five patterns: none or all share; one pair shares, with or without the right one; two pairs
     share, through the right one or not. One of the five is picked at even odds, then the right one's size place (a third each), so no
     rule about sharing (the one that shares most, least, the middle one, the pair that matches) finds the right one much over a third. */
  function clock(right, pool, rv) {
    var hm = function (v) { return String(v).split(':'); };
    var sh = function (a, b) { a = hm(a); b = hm(b); return a[0] === b[0] || a[1] === b[1] ? 1 : 0; };
    var by = {};
    for (var i = 0; i < pool.length; i++) for (var j = i + 1; j < pool.length; j++) {
      var t = [right, pool[i], pool[j]], r = t.filter(function (v) { return num(v) < rv; }).length;
      var x = sh(t[0], t[1]), z = sh(t[0], t[2]), y = sh(t[1], t[2]), n = x + y + z;
      var k = n === 0 || n === 3 ? 'even' : n === 1 ? (y ? 'apart' : 'pair') : (x && z ? 'hub' : 'low');
      ((by[k] = by[k] || {})[r] = by[k][r] || []).push(t); }
    var ks = Object.keys(by); if (!ks.length) return null;
    var c = by[ks[Math.floor(Math.random() * ks.length)]], rs = Object.keys(c), list = c[rs[Math.floor(Math.random() * rs.length)]];
    return list[Math.floor(Math.random() * list.length)].slice();
  }
  function choices(e) {
    if (e.kind === 'cmp') return { vals: ['<', '=', '>'], show: ['<', '=', '>'], fixed: true };   /* a number-line order: never scrambled */
    var right = e.ans, rv = num(right), seen = {}; seen[right] = 1;
    var pool = wrongs(e).concat(extras(e)).filter(function (v) { if (seen[v] || +v === 0 || v === '' || judge(e, val(e, v)).ok) return false; seen[v] = 1; return true; });
    var lo = pool.filter(function (v) { return num(v) < rv; }), hi = pool.filter(function (v) { return num(v) > rv; });
    /* where the right answer sits among the three by size: smallest, middle or largest, a third each (when both sides have numbers) */
    var want = [[0, 2], [1, 1], [2, 0]].filter(function (c) { return lo.length >= c[0] && hi.length >= c[1]; });
    var c = want[Math.floor(Math.random() * want.length)] || [Math.min(2, lo.length), 2 - Math.min(2, lo.length)];
    /* each side: its slips come first in the pool (the commonest mistakes); the second pick is the next slip or a near number */
    var take = function (a, k) { var r = []; for (var i = 0; i < a.length && r.length < k; i++) if (r.length === 0 ? i === 0 || Math.random() < 0.5 : Math.random() < 0.7 || a.length - i <= k - r.length) r.push(a[i]); return r; };
    var out = /^(read|set|later)$/.test(e.kind) ? clock(right, pool, rv) : null;
    if (!out) { out = [right].concat(take(lo, c[0]), take(hi, c[1]));
      for (var i = 0; out.length < 3 && i < pool.length; i++) if (out.indexOf(pool[i]) < 0) out.push(pool[i]); }
    var u = /^(down|up|two)$/.test(e.kind) ? ' ' + unit(e) : e.kind === 'long' ? ' min' : '';
    return { vals: out, show: out.map(function (v) { return (/^\d+$/.test(v) ? fmt(+v) : v) + u; }) };
  }
  /* deal(e): the three cables left to right. The right answer's place is random (about a third each), so nothing in the order can be
     worked out from the jobs before (a bag of three could: after two, the third is known); it is never 4 times running in one place.
     The near misses fill the other two in either order. < = > keep their number-line order. */
  var LAST = [];
  function deal(e) { var ch = choices(e); if (ch.fixed) return ch;
    var at = Math.floor(Math.random() * 3); if (LAST.length >= 3 && LAST[0] === at && LAST[1] === at && LAST[2] === at) at = (at + 1 + Math.floor(Math.random() * 2)) % 3;
    LAST.unshift(at); LAST.length = Math.min(LAST.length, 3);
    var w = Math.random() < 0.5 ? [1, 2] : [2, 1], order = [], k = 0; for (var p = 0; p < 3; p++) order.push(p === at ? 0 : w[k++]);
    return { vals: order.map(function (i) { return ch.vals[i]; }), show: order.map(function (i) { return ch.show[i]; }), at: at }; }
  /* what a cable's answer means to the judge (a watch job gets the hands, a number job the number) */
  function val(e, v) { if (e.kind === 'set' || e.kind === 'later') { var p = String(v).split(':'); return { h: +p[0], m: +p[1] }; } return v; }

  window.CABLEBANK = {
    choices: choices, val: val, deal: deal,
    levels: LV, U: U, T: T, fmt: fmt, add: add,
    level: function (id) { for (var i = 0; i < LV.length; i++) if (LV[i].id === id) return LV[i]; return null; },
    /* the first level a lesson code opens (half.js ?skill=), or its named levels (?lv=T1,T2,T3) */
    rung: function (code) { return LV.filter(function (l) { return l.skill === code || (l.also || []).indexOf(code) >= 0; }).filter(function (l) { return !l.boss; }); },
    make: function (id, k) { var l = this.level(id); if (!l) return null; var e = l.make(k || 0); e.lv = id; e.k0 = k || 0; return e; },
    judge: judge, steps: steps, mins: mins,
    /* G-CABLE 12-22: a compare job's first step is the lesson's own move, "change it to the small unit first" (unit3 and unit5):
       the left amount as a down job (3 feet = ? inches) or a two-part job (5 m 24 cm = ? cm), judged and explained by judge() above */
    conv: function (e) { if (!e || e.kind !== 'cmp') return null; var x = U[e.u], k = Math.floor(e.a / x[4]), r = e.a % x[4];
      var j = r ? J.two(e.u) : J.down(e.u, k); if (r) { j.k = k; j.r = r; j.n = e.a; j.ans = String(e.a); } j.lv = e.lv; j.conv = true;
      j.say = 'First change ' + (r ? full(e.u, k, r) : nm(e.u, k)) + ' to ' + x[3] + '.'; j.show = { units: [e.u, k, r] };   /* rev4: said in full words */ j.ask = (r ? e.left : nm(e.u, k)) + ' = ? ' + x[3] + '.'; return j; }
  };
})();
