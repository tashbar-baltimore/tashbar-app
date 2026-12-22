/* v2/app/g7-math/story8.js: Level 7 Math, stories with numbers below zero; points in four quadrants (MATH.NUM.L08.05 on the map; 7.NS.A.1-3, 6.NS.C.6-8, Pre-Algebra ch. 2-3).
   I can solve stories with numbers below zero. Builds on rat8a and rat8b (adding, taking away, multiplying numbers below zero).
   Story (scene mode, 2026-12-21, seat L-68): the painted map of Eretz Yisroel (core-map-eretz-yisroel) is the lesson.
   (1) A height board on the desert side of the map: Har Meron 1,200 m, Yerushalayim 750 m, Be'er Sheva 260 m, the sea 0 m, the Kinneret
       −210 m, the Yam HaMelach −430 m (all "about"). The bus's arrow runs from the start to the end; he types the change with its sign
       (end − start: down is minus) or how far apart they are (bigger − smaller, never below zero), on a keypad with a minus key.
   (2) A grid on the map with Yerushalayim at (0, 0): he drives the bus to a pair (across first, then up or down; the pair is never shown
       as he drives), or builds the pair that names a lit town. Every town sits where it is on the painted map.
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Kinds: height, grid (acts), pad (warmer and colder, owing, a steady change), pick, who.
   Mistake met head-on: −6° and 4° colder, so −2° (he added): the reteach and the Who's right; on the grid, the pair turned round.
   Two-right test: the acts are checked by value; a pair and the pair turned round are different points (x ≠ y). */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/core-map-eretz-yisroel.webp', alt: 'A painted map of Eretz Yisroel from above, with the sea on the left, the Kinneret in the north, the Yarden running south into the Yam HaMelach, and desert hills',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var BUS = '/pics/m2-cut-trip-bus.webp';
  var Bs = function (t) { return B('<span style="font-size:.68em;white-space:nowrap">' + t + '</span>'); };   /* long lines stay on one line at 390 */
  var Q = '<span style="color:#e0452b">?</span>';
  var p = function (v) { return v < 0 ? '(' + sg(v) + ')' : String(v); };
  var D = function (v) { return sg(Math.round(v * 10) / 10); };   /* tenths, with a real minus */
  var M = function (v) { return (v < 0 ? '−' : '') + PV.fmt(Math.abs(v)); };   /* 1,180 */
  var pair = function (x, y) { return '(' + sg(x) + ', ' + sg(y) + ')'; };
  var $ = function (s) { return document.querySelector(s); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var cap = function (t) { return t[0].toUpperCase() + t.slice(1); };
  var QN = function (x, y) { return x > 0 ? (y > 0 ? 'I' : 'IV') : (y > 0 ? 'II' : 'III'); };
  var nz = function () { return (R(0, 1) ? 1 : -1) * R(1, 5); };
  var PLACES = [['Har Meron', 1200], ['Yerushalayim', 750], ['the Kinneret', -210], ['the Yam HaMelach', -430]];
  var HALO = 'paint-order:stroke;stroke:#fff;stroke-width:7px;stroke-linejoin:round';
  var svgWrap = function (s, lab) { var el = $('#pvspots'); if (el) el.innerHTML = '<svg viewBox="0 0 1100 620" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;font-weight:900;font-family:inherit" role="img" aria-label="' + lab + '">' + s + '</svg>'; };
  /* ---- (1) the height board: y for a height in m; the places on it ---- */
  var HTS = [['Har Meron', 1200], ['Yerushalayim', 750], ['Be\'er Sheva', 260], ['the sea', 0], ['the Kinneret', -210], ['the Yam HaMelach', -430]];
  var HY = function (m) { return 560 - (m + 500) / 1800 * 500; };
  var board = function (o) { var s = '<rect x="540" y="20" width="546" height="580" rx="22" fill="rgba(255,250,235,.96)"/>', m;
    s += '<line x1="640" y1="' + HY(-500) + '" x2="640" y2="' + HY(1300) + '" stroke="#3a2a1a" stroke-width="5"/>';
    for (m = -500; m <= 1300; m += 100) s += '<line x1="' + (m % 500 ? 632 : 624) + '" y1="' + HY(m) + '" x2="648" y2="' + HY(m) + '" stroke="#3a2a1a" stroke-width="' + (m % 500 ? 2 : 4) + '"/>' +
      (m % 500 ? '' : '<text x="616" y="' + (HY(m) + 10) + '" text-anchor="end" font-size="28" fill="#3a2a1a">' + M(m) + '</text>');
    s += '<rect x="648" y="' + HY(0) + '" width="430" height="' + (HY(-500) - HY(0)) + '" fill="#4a9fd0" fill-opacity=".18"/>';
    HTS.forEach(function (h, i) { var y = HY(h[1]), on = o.on && o.on.indexOf(i) >= 0;
      s += '<line x1="648" y1="' + y + '" x2="684" y2="' + y + '" stroke="' + (on ? '#e0452b' : '#3a2a1a') + '" stroke-width="4"/><text x="692" y="' + (y + 10) + '" font-size="' + (on ? 31 : 28) + '" fill="' + (on ? '#c0321a' : '#3a2a1a') + '">' + cap(h[0]) + ' ' + M(h[1]) + '</text>'; });
    if (o.from != null && o.to != null) { var y1 = HY(HTS[o.from][1]), y2 = HY(HTS[o.to][1]), d = y2 > y1 ? 1 : -1, x = 666;
      s += '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + (y2 - d * 16) + '" stroke="#e0452b" stroke-width="10"/><polygon points="' + x + ',' + y2 + ' ' + (x - 13) + ',' + (y2 - d * 22) + ' ' + (x + 13) + ',' + (y2 - d * 22) + '" fill="#e0452b"/>';
      if (o.mode === 'far') s += '<line x1="' + (x - 18) + '" y1="' + y1 + '" x2="' + (x - 18) + '" y2="' + y2 + '" stroke="#1f6fb0" stroke-width="4" stroke-dasharray="8 6"/>'; }
    if (o.note) s += '<text x="813" y="590" text-anchor="middle" font-size="30" fill="#3a2a1a">' + o.note + '</text>';
    svgWrap(s, 'a board of heights from −500 m to 1,300 m'); };
  /* the act: from one place to another; mode 'change' (end − start, with its sign) or 'far' (how far apart) */
  var heightAct = function (mode) { var i, j; do { i = R(0, 5); j = R(0, 5); } while (i === j);
    var a = HTS[i][1], b = HTS[j][1], ch = b - a, far = Math.abs(ch), ans = mode === 'far' ? far : ch;
    var it = { kind: 'height', act: true, drawn: 1, mode: mode, from: i, to: j, a: a, b: b, ans: ans, n: M(ans) + ' m',
      say: mode === 'far' ? cap(HTS[i][0]) + ' and ' + HTS[j][0] + '. How far apart?' : 'From ' + HTS[i][0] + ' to ' + HTS[j][0] + '. What is the change?',
      show: tell(mode === 'far' ? 'Bigger − smaller. It is never below zero.' : 'Change = end − start. Down is minus.'), short: (mode === 'far' ? 'apart: ' : 'change: ') + HTS[i][0] + ' to ' + HTS[j][0], pay: M(ans) + ' m!',
      why: mode === 'far' ? 'Bigger − smaller: ' + M(Math.max(a, b)) + ' − ' + p(Math.min(a, b)) + ' = <b>' + M(far) + ' m</b>.'
        : 'End − start: ' + M(b) + ' − ' + p(a) + ' = <b>' + M(ch) + ' m</b>. ' + (ch < 0 ? 'Minus: the bus went down.' : 'Plus: the bus went up.') };
    it.draw = function (sc, head, finish) { var typed = '', neg = false, keys = '';
      for (var d = 1; d <= 10; d++) keys += '<button class="trade pv-key" data-hk="' + (d % 10) + '">' + (d % 10) + '</button>';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns">' + keys + (mode === 'far' ? '' : '<button class="trade pv-key" id="hkm">−</button>') +
        '<button class="trade pv-key" id="hkb">⌫</button><button class="trade" id="hkk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var line = function () { $('#rl').textContent = (mode === 'far' ? 'Apart: ' : 'Change: ') + (typed ? (neg ? '−' : '') + PV.fmt(+typed) : '?') + ' m'; };
      board({ on: [i, j], from: i, to: j, mode: mode, note: mode === 'far' ? 'How far apart? ' + '?' : 'Change: ?' }); line();
      document.querySelectorAll('[data-hk]').forEach(function (k) { k.onclick = function () { if (typed.length < 4) { typed += k.dataset.hk; line(); } }; });
      if ($('#hkm')) $('#hkm').onclick = function () { neg = !neg; line(); };
      $('#hkb').onclick = function () { typed = typed.slice(0, -1); line(); };
      $('#hkk').onclick = function () { if (!typed) { PV.info('Type the number first.'); return; } var v = (neg ? -1 : 1) * +typed;
        board({ on: [i, j], from: i, to: j, mode: mode, note: (mode === 'far' ? 'Apart: ' : 'Change: ') + M(ans) + ' m' });
        finish(v === ans, M(v) + ' m', $('#hkk'), v === ans ? it.why : (mode !== 'far' && v === -ans ? 'Look at the arrow: ' + (ch < 0 ? 'down is minus. ' : 'up is plus. ') : v + ' is not it. ') + it.why); }; };
    it.auto = function (wrong) { var v = wrong ? (mode === 'far' ? far + 100 : -ch) : ans;
      String(Math.abs(v)).split('').forEach(function (k) { $('[data-hk="' + k + '"]').click(); }); if (v < 0) $('#hkm').click(); $('#hkk').click(); };
    return it; };
  /* ---- (2) the grid on the map: Yerushalayim is (0, 0), one square is one step ---- */
  var OX = 526, OY = 338, U = 56;
  var TOWNS = [['Teverya', 1, 4], ['Tzfas', 1, 5], ['the Yarden', 1, 2], ['Haifa', -1, 4], ['Tel Aviv', -2, 2], ['Ashkelon', -3, -1], ['Be\'er Sheva', -1, -2], ['the Yam HaMelach', 1, -1], ['the Arava', 1, -3]];
  var townAt = function (x, y) { for (var i = 0; i < TOWNS.length; i++) if (TOWNS[i][1] === x && TOWNS[i][2] === y) return TOWNS[i][0]; return x === 0 && y === 0 ? 'Yerushalayim' : ''; };
  var grid = function (o) { var s = '', i;
    for (i = -8; i <= 9; i++) s += '<line x1="' + (OX + i * U) + '" y1="20" x2="' + (OX + i * U) + '" y2="618" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>';
    for (i = -5; i <= 5; i++) s += '<line x1="0" y1="' + (OY - i * U) + '" x2="1100" y2="' + (OY - i * U) + '" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>';
    s += '<line x1="0" y1="' + OY + '" x2="1100" y2="' + OY + '" stroke="#2a1a08" stroke-width="5"/><line x1="' + OX + '" y1="0" x2="' + OX + '" y2="620" stroke="#2a1a08" stroke-width="5"/>';
    for (i = -8; i <= 9; i++) if (i) s += '<text x="' + (OX + i * U) + '" y="' + (OY + 30) + '" text-anchor="middle" font-size="24" fill="#2a1a08" style="' + HALO + '">' + sg(i) + '</text>';
    for (i = -5; i <= 5; i++) if (i) s += '<text x="' + (OX - 10) + '" y="' + (OY - i * U + 8) + '" text-anchor="end" font-size="24" fill="#2a1a08" style="' + HALO + '">' + sg(i) + '</text>';
    s += '<circle cx="' + OX + '" cy="' + OY + '" r="9" fill="#2a1a08"/><text x="' + (OX + 12) + '" y="' + (OY - 12) + '" font-size="24" fill="#2a1a08" style="' + HALO + '">Yerushalayim</text>';
    TOWNS.forEach(function (t, k) { var on = o.hi === k, x = OX + t[1] * U, y = OY - t[2] * U;
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + (on ? 13 : 8) + '" fill="' + (on ? '#e0452b' : '#2a1a08') + '" stroke="#fff" stroke-width="3"/>' +
        (o.names === false && !on ? '' : '<text x="' + (x + (t[1] < 0 ? -14 : 14)) + '" y="' + (t[2] < 0 ? y + 34 : y - 12) + '" text-anchor="' + (t[1] < 0 ? 'end' : 'start') + '" font-size="' + (on ? 28 : 22) + '" fill="' + (on ? '#c0321a' : '#2a1a08') + '" style="' + HALO + '">' + cap(t[0]) + '</text>'); });
    if (o.path) s += '<polyline points="' + o.path.map(function (q) { return (OX + q[0] * U) + ',' + (OY - q[1] * U); }).join(' ') + '" fill="none" stroke="#e0452b" stroke-width="8" stroke-dasharray="14 8"/>';
    if (o.bus) { var bx = OX + o.bus[0] * U, by = OY - o.bus[1] * U;   /* a red ring on the point, the bus just above it */
      s += '<circle cx="' + bx + '" cy="' + by + '" r="17" fill="none" stroke="#e0452b" stroke-width="7"/><image href="' + BUS + '" x="' + (bx - 70) + '" y="' + (by - 112) + '" width="140" height="100"/>'; }
    if (o.note) s += '<text x="550" y="606" text-anchor="middle" font-size="28" fill="#2a1a08" style="' + HALO + '">' + o.note + '</text>';
    svgWrap(s, 'a map of Eretz Yisroel with a grid; Yerushalayim is (0, 0)'); };
  /* the act: 'put' drives the bus to a pair; 'name' builds the pair of a lit town */
  var gridAct = function (mode) { var X, Y, ti = -1;
    if (mode === 'name') { ti = R(0, TOWNS.length - 1); X = TOWNS[ti][1]; Y = TOWNS[ti][2]; }
    else do { X = (R(0, 1) ? 1 : -1) * R(1, 6); Y = (R(0, 1) ? 1 : -1) * R(1, 4); } while (X === Y || X === -Y && R(0, 1));
    var town = mode === 'name' ? TOWNS[ti][0] : townAt(X, Y), ans = pair(X, Y);
    var it = { kind: 'grid', act: true, drawn: 1, mode: mode, X: X, Y: Y, ans: ans, n: ans,
      say: mode === 'name' ? 'Which pair names ' + town + '?' : 'Drive the bus to ' + ans + '.', show: tell(mode === 'name' ? 'Build the pair. Across first, then up or down.' : 'Across first. Then up or down.'),
      short: mode === 'name' ? town + ' ' + ans : 'drive to ' + ans, pay: (town ? cap(town) + ': ' : '') + ans + '!',
      why: 'Across first: ' + (X > 0 ? 'right ' : 'left ') + Math.abs(X) + '. Then ' + (Y > 0 ? 'up ' : 'down ') + Math.abs(Y) + '. <b>' + ans + '</b>' + (town ? ' is ' + town : '') + '. Quadrant ' + QN(X, Y) + '.' };
    it.draw = function (sc, head, finish) { var x = 0, y = 0;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="gl">◀ Left</button><button class="trade" id="gr">Right ▶</button>' +
        '<button class="trade" id="gu">▲ Up</button><button class="trade" id="gd">▼ Down</button><button class="trade" id="gk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { if (mode === 'name') { grid({ hi: ti, names: false }); $('#rl').textContent = 'The pair: ' + pair(x, y); }
        else { grid({ bus: [x, y] }); $('#rl').textContent = 'Drive the bus to ' + ans + '.'; } };
      var mv = function (dx, dy) { return function () { if (Math.abs(x + dx) > 8 || Math.abs(y + dy) > 5) return; x += dx; y += dy; STAGE.tone([[480 + 20 * (x + y), .04, .06, 'sine']]); show(); }; };
      $('#gl').onclick = mv(-1, 0); $('#gr').onclick = mv(1, 0); $('#gu').onclick = mv(0, 1); $('#gd').onclick = mv(0, -1);
      $('#gk').onclick = function () { var ok = x === X && y === Y, there = townAt(x, y);
        grid({ hi: ti, bus: mode === 'put' ? [x, y] : null, path: [[0, 0], [X, 0], [X, Y]], note: ok ? (town ? cap(town) + ' is ' + ans : ans) : 'You are at ' + pair(x, y) + (there ? ': ' + there : '') });
        finish(ok, pair(x, y), $('#gk'), ok ? it.why : (x === Y && y === X ? 'The pair is turned round. ' : 'Count the squares from Yerushalayim. ') + it.why); };
      show(); };
    it.auto = function (wrong) { var tx = wrong ? Y : X, ty = wrong ? X : Y, i;
      for (i = 0; i < Math.abs(tx); i++) $(tx > 0 ? '#gr' : '#gl').click(); for (i = 0; i < Math.abs(ty); i++) $(ty > 0 ? '#gu' : '#gd').click(); $('#gk').click(); };
    return it; };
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
        return { kind: 'pad', n: r, max: 2, neg: true, say: 'What does he have now?', show: '<div class="tstory">Tzvi owes $' + o + '. That is −' + o + '. Then he earns $' + e + '.</div>' + B('−' + o + ' + ' + e + ' = ' + Q),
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
    { name: 'Level 1: up and down, the grid', n: 2, gen: function (k) { return [function () { return heightAct('change'); }, function () { return gridAct('put'); }][k](); } },
    { name: 'Level 2: how far apart', n: 2, gen: function (k) { return [function () { return heightAct('far'); }, function () { return gridAct('name'); }][k](); } },
    { name: 'Level 3: all of it', n: 2, gen: function (k) { return [I.dive, function () { return R(0, 1) ? gridAct('name') : heightAct('change'); }][k](); } }
  ];
  var checkSet = function () { return [gridAct('name'), heightAct('change'), gridAct('put'), heightAct('far'), I.temp(true), heightAct('change')]; };
  var S = [], bx = { stars: 1 };
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var HB = function (o) { return function () { board(o); }; };
  var GD = function (o) { return function () { grid(o); }; };
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  /* another way: go to the sea first, then on from the sea */
  var reteach = function (sc, back) { again(sc, back, 'Another way: stop at <em>the sea</em>.', [
      { draw: HB({ on: [1, 4], from: 1, to: 4 }), line: 'From Yerushalayim to the Kinneret.' },
      { draw: HB({ on: [1, 3], from: 1, to: 3, note: 'Down 750' }), line: 'First down to the sea: down 750 m.' },
      { draw: HB({ on: [3, 4], from: 3, to: 4, note: 'Down 750 + 210' }), line: 'Then down 210 m more.' },
      { draw: HB({ on: [1, 4], from: 1, to: 4, note: 'Change: −960 m' }), line: 'Down 960 m in all. Down is minus: −960.' }],
    function () { return heightAct('change'); }, 'Go to the sea first. Then go on.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('From the hills to the <em>lowest</em> sea!') + '<p class="hline">Above the sea is plus. Below is minus.</p>');
    board({ on: [1, 5], from: 1, to: 5, note: 'How far down?' }); PV.next('Let\'s find out');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.8, max: 2, dec: true, neg: true, say: 'Warm-up! Add.', show: B(sg(-0.4) + ' + 1.2 = ' + Q), short: '−0.4 + 1.2', why: '1.2 − 0.4 = <b>0.8</b>. Above zero.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: -11, max: 2, neg: true, say: 'Warm-up! Take away. Watch the sign.', show: B(sg(-4) + ' − 7 = ' + Q), short: '−4 − 7', why: 'Start at −4. Go down 7 more: <b>−11</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: the change', run: function (sc) {
    demo(sc, 'The change is <em>end − start</em>.', [
      { draw: HB({}), line: 'The sea is zero. Above is plus. Below is minus.' },
      { draw: HB({ on: [1, 5], from: 1, to: 5 }), line: 'The bus goes from Yerushalayim to the Yam HaMelach.' },
      { draw: HB({ on: [1, 5], from: 1, to: 5, note: '−430 − 750' }), line: 'End − start: −430 − 750.' },
      { draw: HB({ on: [1, 5], from: 1, to: 5, note: 'Change: −1,180 m' }), line: 'It is −1,180. Minus: the bus went down 1,180 m.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['End − start. Does the arrow go down? Then it is minus.', false]; PV.ask(sc, heightAct('change'), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: how far apart', run: function (sc) {
    demo(sc, 'How far apart? <em>Bigger − smaller</em>.', [
      { draw: HB({ on: [0, 4], from: 4, to: 0, mode: 'far' }), line: 'Har Meron and the Kinneret.' },
      { draw: HB({ on: [0, 4], from: 4, to: 0, mode: 'far', note: '1,200 − (−210)' }), line: 'Bigger take away smaller: 1,200 − (−210).' },
      { draw: HB({ on: [0, 4], from: 4, to: 0, mode: 'far', note: '1,200 + 210 = 1,410' }), line: 'Taking a minus away adds: 1,410 m.' },
      { draw: HB({ on: [0, 4], from: 4, to: 0, mode: 'far', note: 'Apart: 1,410 m' }), line: 'How far apart is never below zero.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Bigger − smaller. Taking a minus away adds.', true];
    PV.ask(sc, { kind: 'who', say: 'From −210 m to 750 m: who\'s right?', show: Bs('−210 m to 750 m'),
      opts: [{ name: 'Avrumi', say: '540 m. 750 − 210.', pic: PIC.avrumi }, { name: 'Binyamin', say: '−960 m. −210 − 750.', pic: PIC.binyamin }, { name: 'Tzvi', say: '960 m. 750 + 210.', pic: PIC.tzvi }], right: 2,
      why: '750 − (−210) = 750 + 210 = <b>960 m</b>. Avrumi took 210 away. Binyamin said minus, but how far is never below zero.', pay: 'Tzvi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Bigger − smaller. Is one below the sea?', false]; PV.ask(sc, heightAct('far'), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: the map grid', run: function (sc) {
    demo(sc, 'On the map: <em>across</em> first.', [
      { draw: GD({ bus: [0, 0] }), line: 'Yerushalayim is (0, 0).' },
      { draw: GD({ bus: [-2, 0], path: [[0, 0], [-2, 0]] }), line: 'Tel Aviv: across first. Left 2 is −2.' },
      { draw: GD({ bus: [-2, 2], path: [[0, 0], [-2, 0], [-2, 2]], note: 'Tel Aviv is (−2, 2)' }), line: 'Then up 2. Tel Aviv is (−2, 2).' },
      { draw: GD({ bus: [-1, -2], path: [[0, 0], [-1, 0], [-1, -2]], note: 'Be\'er Sheva is (−1, −2)' }), line: 'Be\'er Sheva: left 1, down 2. (−1, −2).' },
      { draw: GD({ bus: [1, -1], path: [[0, 0], [1, 0], [1, -1]], note: 'The Yam HaMelach is (1, −1)' }), line: 'The Yam HaMelach: right 1, down 1. (1, −1).' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Across first: the first number. Then up or down.', false]; PV.ask(sc, gridAct('put'), 'learn', PV.go); } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count across from Yerushalayim. Then up or down.', false]; PV.ask(sc, gridAct('name'), 'learn', PV.go); } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Colder is down. Warmer is up.', true]; PV.ask(sc, I.temp(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Up is plus. Down is minus. <em>End − start</em>.', pic: PIC.scene, alt: PIC.alt, title: 'The trip is done', home: 'Find how high your town is. How far is it above the Yam HaMelach?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.NUM.L08.05' }, shufPicks: true, id: 'g7-story8', skill: 'I can solve stories with numbers below zero.', builds: 'Adding and multiplying numbers below zero', grower: { label: 'Trip legs', slots: 24 }, reteach: reteach, screens: S }); });
})();
