/* v2/app/g6-math/dec7.js: Level 6 Math, multiply and divide decimals (MATH.OPS.L07.02 on the map; 6.NS.B.3).
   I can multiply and divide decimals. Builds on g5-math pv6a (decimal places) and mul6 (multiply big numbers).
   Story: the Chanukah sefarim sale: donuts at $1.25, oil by the kilogram, the money split three ways.
   Model: count the places: 1.2 × 0.3 is 12 × 3 = 36, then 2 places: 0.36. Divide by a decimal: move both points (4.8 ÷ 0.6 = 48 ÷ 6).
   Kinds: pick (where the point goes, each of the three is right somewhere; estimate first), pad with the point key, who.
   Mistake met head-on: 0.3 × 0.2 = 0.6. Big moment: five price tags at the sale, worked on the keypad. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var D = function (x) { return Math.round(x * 10000) / 10000; };   /* no float dust: 0.1 × 3 is 0.3 */
  var dec = function (whole, places) { return D(whole / Math.pow(10, places)); };   /* 12 and 1 place: 1.2 */
  var plc = function (x) { var s = String(x), i = s.indexOf('.'); return i < 0 ? 0 : s.length - i - 1; };
  var money = function (x) { return '$' + x.toFixed(2); };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* two factors with p and q places whose digits do not end in 0 */
  var pair = function (p, q) { for (;;) { var a = R(p ? 11 : 2, p ? 49 : 9), b = R(q ? 2 : 3, q ? 9 : 9); if (a % 10 && (a * b) % 10) return [a, b]; } };
  var I = {
    /* where the point goes: the digits are given; the three choices are the same digits with 1, 2 or 3 places (each right somewhere) */
    place: function () { var k = R(0, 2), pq = [[1, 1], [1, 0], [2, 1]][k], ab = pair(pq[0], pq[1]), a = dec(ab[0], pq[0]), b = dec(ab[1], pq[1]), p = pq[0] + pq[1], dg = ab[0] * ab[1];
      var opts = [1, 2, 3].map(function (n) { return String(dec(dg, n)); }), right = String(dec(dg, p));
      return { kind: 'pick', say: 'Where does the point go?', show: B(a + ' × ' + b + ' = ' + Q) + '<p class="tstory">' + ab[0] + ' × ' + ab[1] + ' = ' + dg + '</p>', opts: opts, right: opts.indexOf(right), n: right, short: a + ' × ' + b,
        why: a + ' has ' + pq[0] + ' place' + (pq[0] > 1 ? 's' : '') + '. ' + b + ' has ' + pq[1] + '. So ' + p + ' places: <b>' + right + '</b>.' }; },
    /* multiply on the keypad */
    mul: function () { var k = R(0, 1), pq = k ? [1, 1] : [2, 0], ab = pair(pq[0], pq[1]), a = dec(ab[0], pq[0]), b = dec(ab[1], pq[1]), n = dec(ab[0] * ab[1], pq[0] + pq[1]);
      return { kind: 'pad', n: n, max: 4, dec: true, say: 'Multiply. Count the places.', show: B(a + ' × ' + b + ' = ' + Q), short: a + ' × ' + b,
        why: ab[0] + ' × ' + ab[1] + ' = ' + ab[0] * ab[1] + '. ' + (pq[0] + pq[1]) + ' places: <b>' + n + '</b>.' }; },
    /* divide: by a whole number (the point goes straight up) or by a decimal (move both points) */
    div: function () { var k = R(0, 1), q = R(2, 9), c, a, n;
      if (k === 0) { c = R(2, 9); var m = R(11, 39); while (m % 10 === 0) m = R(11, 39); n = dec(m, 1); a = dec(m * c, 1);
        return { kind: 'pad', n: n, max: 3, dec: true, say: 'Divide. The point goes straight up.', show: B(a + ' ÷ ' + c + ' = ' + Q), short: a + ' ÷ ' + c,
          why: m * c + ' ÷ ' + c + ' = ' + m + '. Put the point back: <b>' + n + '</b>.' }; }
      c = dec(R(2, 9), 1); a = D(c * q);
      return { kind: 'pad', n: q, max: 2, dec: true, say: 'Move both points. Then divide.', show: B(a + ' ÷ ' + c + ' = ' + Q), short: a + ' ÷ ' + c,
        why: 'Move both points one place: ' + D(a * 10) + ' ÷ ' + D(c * 10) + ' = <b>' + q + '</b>.' }; },
    /* estimate first: round each, then multiply (the right one is sometimes the smallest, sometimes the middle, sometimes the biggest) */
    est: function () { var x = R(2, 9), y = R(2, 9), sm = R(0, 1), w = sm ? D(x / 10) : x, a = D((x * 10 + (R(0, 1) ? 1 : -1) * R(1, 3)) / (sm ? 100 : 10)), b = D(y + (R(0, 1) ? 1 : -1) * R(1, 3) / 10), e = D(w * y), pos = R(0, 2);
      var opts = [0, 1, 2].map(function (k) { return String(D(e * Math.pow(10, k - pos))); });
      return { kind: 'pick', say: 'About how much? Round first.', show: B(a + ' × ' + b), opts: opts, right: pos, n: String(e), short: 'about ' + a + ' × ' + b,
        why: a + ' is about ' + w + '. ' + b + ' is about ' + y + '. ' + w + ' × ' + y + ' = <b>' + e + '</b>.' }; }
  };
  /* ---- THE PRICE BOARD ON THE PICTURE (M678-S1 2026-12-22, check S1). Two models he works on, on a board over the hall's windows.
     AREA: one whole is a square of 10 × 10 small squares, so each small square is 0.01. He taps a square to mark a rectangle
     a wide and b tall (0.3 × 0.2 is 3 tenths across, 2 tenths down), sees how many small squares it covers (6), then writes the
     product (0.06: the mistake 0.3 × 0.2 = 0.6 is met in the picture). A first number over 1 uses two wholes side by side.
     HOPS: dividing by a decimal is "how many hops of 0.75 make 4.5": he taps where each hop lands on a number line. ---- */
  var $1 = function (q) { return document.querySelector(q); }, $$1 = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var BIG = function () { return window.innerWidth < 700; };   /* on a phone the board covers the picture, so each square is big enough for a finger */
  var BOARD0 = [40, 3, 97, 70], LINE0 = [3, 58, 97, 90], BOARD, LINE;
  var boxes = function () { BOARD = BIG() ? [2, 3, 98, 97] : BOARD0; LINE = BIG() ? [2, 30, 98, 96] : LINE0; };
  var onPic = function (box, inner) { var el = $1('#pvspots'); if (!el) return false; el.innerHTML = '<div style="position:absolute;left:' + box[0] + '%;top:' + box[1] + '%;width:' + (box[2] - box[0]) + '%;height:' + (box[3] - box[1]) + '%;background:rgba(255,250,240,.94);border:3px solid #7a5a2a;border-radius:8px;box-shadow:0 4px 12px rgba(40,25,5,.45)">' + inner + '</div>'; if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); return true; };
  var area = function (a10, b10, say) {
    var a = D(a10 / 10), b = D(b10 / 10), n = D(a * b), W = a10 > 10 ? 2 : 1, C = a10 > 15 ? 20 : a10 > 10 ? 15 : 10, sq = a10 * b10;   /* 1.5 wholes when the first number is 1.5 or less: bigger squares on a phone */
    var it = { kind: 'dgrid', act: true, drawn: 1, say: say || ('Mark ' + a + ' × ' + b + ' on the board.'), show: B(a + ' × ' + b), short: a + ' × ' + b, n: n,
      why: a + ' across and ' + b + ' down. That is ' + a10 + (a10 === 1 ? ' column' : ' columns') + ' and ' + b10 + (b10 === 1 ? ' row.' : ' rows.'),
      then: { kind: 'pad', n: n, max: 4, dec: true, say: sq + ' small squares. Each is 0.01. So ' + a + ' × ' + b + ' = ?', show: B(a + ' × ' + b + ' = ' + Q), short: a + ' × ' + b,
        why: sq + ' small squares of 0.01 make <b>' + n + '</b>. ' + a10 + ' × ' + b10 + ' = ' + sq + ', and 2 places.' } };
    var grid = function (r, c) { var cw = 20, h = '<svg viewBox="-28 -18 ' + (C * cw + 34) + ' 222" preserveAspectRatio="none" style="width:100%;height:100%" role="img" aria-label="' + W + ' whole' + (W > 1 ? 's' : '') + ' of 100 small squares">';
        for (var y = 0; y < 10; y++) for (var x = 0; x < C; x++) h += '<rect data-dg="' + y + ',' + x + '" x="' + x * cw + '" y="' + y * 20 + '" width="' + cw + '" height="20" fill="' + (y < r && x < c ? '#e8a33a' : '#fffaf0') + '" stroke="#b39a6e" stroke-width=".8" style="cursor:pointer"/>';
        for (var k = 0; k <= C; k++) if (k % 10 === 0 || k === C) h += '<line x1="' + k * cw + '" y1="0" x2="' + k * cw + '" y2="200" stroke="#3a2510" stroke-width="3" pointer-events="none"/>';
        h += '<rect x="0" y="0" width="' + C * cw + '" height="200" fill="none" stroke="#3a2510" stroke-width="3" pointer-events="none"/>';
        for (k = 0; k <= C; k += 5) h += '<text x="' + k * cw + '" y="-5" font-size="11" font-weight="800" text-anchor="middle" fill="#3a2510">' + D(k / 10) + '</text>';
        [0, 5, 10].forEach(function (k) { h += '<text x="-4" y="' + (k * 20 + 4) + '" font-size="11" font-weight="800" text-anchor="end" fill="#3a2510">' + D(k / 10) + '</text>'; });
      return h + '</svg>'; };
    it.then.sceneHtml = function () { boxes(); return '<div style="position:absolute;left:' + BOARD[0] + '%;top:' + BOARD[1] + '%;width:' + (BOARD[2] - BOARD[0]) + '%;height:' + (BOARD[3] - BOARD[1]) + '%;background:rgba(255,250,240,.94);border:3px solid #7a5a2a;border-radius:8px">' + grid(b10, a10) + '</div>'; };
    it.draw = function (sc, head, finish) { var r = 0, c = 0; boxes();
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hck">Check</button></div>');
      var show = function () {
        onPic(BOARD, grid(r, c));
        $1('#rl').innerHTML = r && c ? D(c / 10) + ' across, ' + D(r / 10) + ' down: <b>' + r * c + '</b> small squares' : 'Tap a square to mark across and down.';
        $$1('[data-dg]').forEach(function (q) { q.onclick = function () { var p = q.dataset.dg.split(','); r = +p[0] + 1; c = +p[1] + 1; STAGE.tone([[420 + r * c, .04, .06, 'sine']]); show(); }; }); };
      $1('#hck').onclick = function () { if (!r) { PV.info('Tap a square first.'); return; } finish(r === b10 && c === a10, r * c + ' squares', $1('#hck'), it.why); };
      show(); };
    it.auto = function (wrong) { var y = b10 - 1, x = wrong ? (a10 > 1 ? a10 - 2 : a10) : a10 - 1; $1('[data-dg="' + y + ',' + x + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); $1('#hck').click(); };
    return it; };
  /* hops of a decimal on a number line from 0 to the total; the line is marked in steps of u (0.25 or 0.1) */
  var HOP = [[0.25, 0.25], [0.5, 0.25], [0.75, 0.25], [0.2, 0.1], [0.3, 0.1], [0.4, 0.1]];   /* at most 12 marks on the line, so each tap is wide on a phone */
  var hops = function (s, k, u) {
    var T = D(s * k), M = Math.round(T / u), it = { kind: 'dhop', act: true, drawn: 1, n: k, say: 'How many hops of ' + s + ' make ' + T + '? Tap where each lands.', show: B(T + ' ÷ ' + s + ' = ' + Q), short: T + ' ÷ ' + s,
      why: 'Each hop is ' + s + ': ' + [1, 2, 3].map(function (j) { return D(j * s); }).join(', ') + ' ... ' + T + '. <b>' + k + '</b> hops. ' + T + ' ÷ ' + s + ' = <b>' + k + '</b>.', pay: k + ' hops!' };
    it.draw = function (sc, head, finish) { var land = [0]; boxes();
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade brk" id="hun">Undo</button><button class="trade" id="hck">Check</button></div>');
      var show = function () { var X = function (m) { return 10 + m * 580 / M; }, h = '<svg viewBox="0 0 600 120" preserveAspectRatio="none" style="width:100%;height:100%" role="img" aria-label="a number line from 0 to ' + T + '">';
        h += '<line x1="10" y1="80" x2="590" y2="80" stroke="#3a2510" stroke-width="3"/>';
        for (var m = 0; m <= M; m++) { var v = D(m * u), whole = Math.abs(v - Math.round(v)) < 1e-9, half = !whole && Math.abs(v * 2 - Math.round(v * 2)) < 1e-9;
          h += '<line x1="' + X(m) + '" y1="' + (whole ? 64 : half ? 69 : 72) + '" x2="' + X(m) + '" y2="88" stroke="#3a2510" stroke-width="' + (whole ? 3 : 1.5) + '"/>';
          if (whole || (M <= 24 && half)) h += '<text x="' + X(m) + '" y="108" font-size="' + (whole ? 17 : 13) + '" font-weight="800" text-anchor="middle" fill="#3a2510">' + v + '</text>';
          h += '<rect data-dh="' + m + '" x="' + (X(m) - 290 / M) + '" y="40" width="' + 580 / M + '" height="80" fill="rgba(0,0,0,0)" style="cursor:pointer"/>'; }
        for (var j = 1; j < land.length; j++) { var x0 = X(land[j - 1]), x1 = X(land[j]); h += '<path d="M' + x0 + ' 78 Q' + (x0 + x1) / 2 + ' ' + 18 + ' ' + x1 + ' 78" fill="none" stroke="#e0452b" stroke-width="3" pointer-events="none"/><circle cx="' + x1 + '" cy="80" r="6" fill="#e0452b" pointer-events="none"/>'; }
        onPic(LINE, h + '</svg>');
        $1('#rl').innerHTML = land.length > 1 ? land.slice(1).map(function (m) { return D(m * u); }).join(' → ') + ' &nbsp; <b>' + (land.length - 1) + (land.length === 2 ? ' hop' : ' hops') + '</b>' : 'Tap where the first hop of ' + s + ' lands.';
        $$1('[data-dh]').forEach(function (q) { q.onclick = function () { var m = +q.dataset.dh, last = land[land.length - 1]; if (m <= last) { PV.info('Hop forward, past ' + D(last * u) + '.'); return; } land.push(m); STAGE.tone([[480 + land.length * 40, .05, .08, 'sine']]); show(); }; }); };
      $1('#hun').onclick = function () { if (land.length > 1) land.pop(); show(); };
      $1('#hck').onclick = function () { if (land.length < 2) { PV.info('Tap where the first hop lands.'); return; } var even = land.every(function (m, j) { return !j || Math.abs((m - land[j - 1]) * u - s) < 1e-9; }), end = land[land.length - 1] === M;
        finish(even && end, land.length - 1, $1('#hck'), (even ? '' : 'Every hop is ' + s + '. ') + (end ? '' : 'The last hop lands on ' + T + '. ') + it.why); };
      show(); };
    it.auto = function (wrong) { var st = Math.round(s / u), last = wrong ? k - 1 : k; for (var j = 1; j <= last; j++) $1('[data-dh="' + j * st + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); $1('#hck').click(); };
    return it; };
  var tenth = function () { var v = R(1, 9); return v; };
  var AST = [['A tile is ', ' m by ', ' m. How big is it?'], ['A cloth for the table is ', ' m by ', ' m.'], ['A sign for the sale is ', ' m by ', ' m.']];
  I.area = function () { var a, b; do { a = tenth(); b = tenth(); } while (a * b % 10 === 0 || a === b); var it = area(a, b); if (R(0, 1)) { var t = AST[R(0, 2)]; it.say = 'Mark it on the board.'; it.show = '<div class="tstory">' + t[0] + D(a / 10) + t[1] + D(b / 10) + t[2] + '</div>' + it.show; } return it; };
  I.area2 = function () { var a, b; do { a = R(11, 15); b = R(2, 9); } while (a % 10 === 0 || a * b % 10 === 0); return area(a, b); };
  I.hop = function () { var p = HOP[R(0, HOP.length - 1)], k = R(3, Math.min(6, Math.floor(12 * p[1] / p[0] + 1e-9))); return hops(p[0], k, p[1]); };
  var LEVELS = [
    { name: 'Level 1: tenths times tenths', n: 6, gen: function (k) { return [I.area, I.place, I.area, I.area, I.est, I.area][k](); } },
    { name: 'Level 2: multiply decimals', n: 6, gen: function (k) { return [I.area2, I.area, I.est, I.area2, I.mul, I.area][k](); } },
    { name: 'Level 3: divide decimals', n: 6, gen: function (k) { return [I.hop, I.div, I.hop, I.div, I.hop, I.hop][k](); } }
  ];
  var checkSet = function () { return [I.area(), I.place(), I.hop(), I.area2(), I.div(), I.hop()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Donuts at the sale', run: function (sc) {
    PV.show(sc, STAGE.say('Hot <em>donuts</em> at the sefarim sale!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>One donut costs $1.25.</p><p>Avi buys 3 donuts.</p><p>What does he pay?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Donuts at the sale', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What does Avi pay?', show: B('3 × $1.25'), opts: ['$37.50', '$3.75', '$0.38'], right: 1, n: '$3.75',
      why: '125 × 3 = 375. Cents have 2 places: <b>$3.75</b>. About 3 × $1 = $3, so it fits.', pay: '$3.75!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 1302, max: 4, say: 'Warm-up! Multiply.', show: B('42 × 31 = ' + Q), short: '42 × 31', why: '42 × 30 = 1,260. 42 × 1 = 42. Add: <b>1,302</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Warm-up! How many places after the point?', show: B('3.75'), opts: ['2', '1', '3'], right: 0, n: '2', short: 'places in 3.75', why: '3.<b>75</b>: two digits after the point. <b>2</b> places.' }), 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: count the places', run: function (sc) {
    G4.worked(sc, 'Multiply. Then <em>count the places</em>.', steps(['1.2 × 0.3', '12 × 3 = 36', '1 place + 1 place = 2 places', '0.36']),
      ['1.2 times 0.3.', 'Forget the points: 12 × 3 = 36.', '1.2 has 1 place. 0.3 has 1.', 'Two places: 0.36.'], '1.2 × 0.3 = 0.36.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: does it fit?', run: function (sc) {
    G4.worked(sc, '<em>Estimate</em> to check the point.', steps(['4.9 × 2.1', '49 × 21 = 1,029', '2 places: 10.29', 'About 5 × 2 = 10']),
      ['4.9 times 2.1.', '49 × 21 = 1,029.', 'Two places: 10.29.', 'About 5 × 2 = 10. It fits!'], 'An estimate tells you where the point goes.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: divide by a whole', run: function (sc) {
    G4.worked(sc, 'By a whole number: point goes <em>straight up</em>.', steps(['7.2 ÷ 3', '72 ÷ 3 = 24', '2.4']),
      ['7.2 divided by 3.', 'Divide like whole numbers: 24.', 'The point goes straight up: 2.4.'], '7.2 ÷ 3 = 2.4.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: divide by a decimal', run: function (sc) {
    G4.worked(sc, 'Divide by a decimal: <em>move both points</em>.', steps(['4.8 ÷ 0.6', '48 ÷ 6', '8']),
      ['4.8 divided by 0.6.', 'Move both points one place right.', '48 ÷ 6 = 8.'], '4.8 ÷ 0.6 = 48 ÷ 6 = 8.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['1.3 is 13 tenths across. 0.4 is 4 tenths down.', false];
    PV.ask(sc, area(13, 4, 'Mark 1.3 × 0.4 on the board.'), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count the places in both.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 0.3 × 0.2? Who\'s right?', show: B('0.3 × 0.2'),
      opts: [{ name: 'Avrumi', say: '0.6', pic: PIC.avrumi }, { name: 'Binyamin', say: '6', pic: PIC.binyamin }, { name: 'Yehuda', say: '0.06', pic: PIC.yehuda }], right: 2,
      why: '3 × 2 = 6. Two places: <b>0.06</b>. Avrumi counted 1 place. Binyamin forgot the points.', pay: 'Yehuda counted 2 places!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Divide 96 by 4. Point straight up.', true];
    PV.ask(sc, { kind: 'pad', n: 2.4, max: 3, dec: true, say: 'Divide 9.6 ÷ 4.', show: B('9.6 ÷ 4 = ' + Q), short: '9.6 ÷ 4', why: '96 ÷ 4 = 24. Point straight up: <b>2.4</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Move both points one place.', true]; PV.ask(sc, I.div(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five price tags at the sale */
  var TAG = [
    ['3 donuts at $1.25 each. What do they cost?', '3 × $1.25', 3.75, '125 × 3 = 375. Two places: <b>$3.75</b>.'],
    ['Half a kilogram of oil. Oil is $4.80 a kilogram.', '0.5 × $4.80', 2.4, '$4.80 is 4.8. 5 × 48 = 240. Two places: 2.40. That is <b>$2.40</b>.'],
    ['2.5 kilograms of potatoes at $1.20 a kilogram.', '2.5 × $1.20', 3, '$1.20 is 1.2. 25 × 12 = 300. Two places: 3.00. That is <b>$3</b>.'],
    ['Three boys share $7.50 the same. What does each get?', '$7.50 ÷ 3', 2.5, '750 ÷ 3 = 250. Point straight up: 2.50. That is <b>$2.50</b>.'],
    ['4.5 kilograms of flour. Each bag holds 0.75 kilograms. How many bags?', '4.5 ÷ 0.75', 6, 'Move both points two places: 450 ÷ 75 = <b>6</b>.']
  ], ti = 0;
  S.push({ id: 'big', sec: 'build', label: 'Price tags', run: function bigRun(sc) {
    var o = TAG[ti], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five price tags at the sale.'); window.__big = { ask: true }; STAGE.item();
    var it = { kind: 'pad', n: o[2], max: 4, dec: true, say: 'Tag ' + (ti + 1) + ': work it out.', show: '<div class="tstory">' + o[0] + '</div>' + B(o[1] + ' = ' + Q), short: 'tag ' + (ti + 1), why: o[3], pay: (ti < 4 ? money(o[2]) : o[2] + ' bags') + '!' };
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Tag ' + (ti + 1), slip: o[1] + ' = ' + o[2] }); ti++; if (ti < TAG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '0.4 × 0.2 = 0.8 ?'),
      opts: ['He counted 1 place. There are 2.', 'He should add them.', 'Nothing. It is right.'], right: 0, n: 'one place',
      why: '0.4 has 1 place. 0.2 has 1 place. That makes 2: 0.08.', pay: 'Two places!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 0.08, max: 3, dec: true, say: 'Fix it. Multiply.', show: B('0.4 × 0.2 = ' + Q), short: 'fix', why: '4 × 2 = 8. Two places: <b>0.08</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: -12, max: 2, neg: true, say: 'Multiply. Watch the signs.', show: B(PV.signed(-3) + ' × 4 = ' + Q), short: '−3 × 4', why: 'Different signs: minus. <b>' + PV.signed(-12) + '</b>.' },
      { kind: 'pad', n: 8, max: 2, say: 'What is the GCF of 24 and 32?', show: B('GCF of 24 and 32 = ' + Q), short: 'GCF 24, 32', why: '24 = 8 × 3. 32 = 8 × 4. <b>8</b>.' },
      { kind: 'pad', n: 125, max: 3, say: 'What is 5 to the 3rd power?', show: B('5<sup>3</sup> = ' + Q), short: '5³', why: '5 × 5 × 5 = <b>125</b>.' },
      { kind: 'pad', n: 42, max: 2, say: 'What is 7 × (2 + 4)?', show: B('7 × (2 + 4) = ' + Q), short: '7 × (2 + 4)', why: '7 × 2 + 7 × 4 = 14 + 28 = <b>42</b>.' },
      I.mul()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Count the places. <em>Estimate</em> to check.', pic: PIC.scene, alt: PIC.alt, title: 'Your price tags', home: 'Find a price at home. What do 3 of them cost?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, work: true }, photos: [[PIC.scene, PIC.alt]], id: 'g6-dec7', skill: 'I can multiply and divide decimals.', builds: 'Decimal places and multiplying big numbers', grower: { label: 'Price tags', slots: 40 }, screens: S }); });
})();
