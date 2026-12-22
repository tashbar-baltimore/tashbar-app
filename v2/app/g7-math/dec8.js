/* v2/app/g7-math/dec8.js: Level 7 Math, fractions as decimals that end or repeat (MATH.NUM.L08.04 on the map; 7.NS.A.2d, Pre-Algebra ch. 3).
   I can write a fraction as a decimal that ends or repeats. Builds on g6-math dec7 (dividing decimals).
   Story: sharing on the class trip: 3 boys share 1 bag of dates, 8 boys share 5 pitas: each share is a fraction, then a decimal.
   Model: a fraction is top ÷ bottom; in the long division a remainder that comes back makes the digits repeat forever; the bar marks them.
   Kinds: pad with the point key (a decimal that ends; the digit that repeats), pick (ends after 1 place / ends after 2 places or more / repeats:
   each right in about a third of draws; which decimal with the bar; the greatest or least of a fraction and two decimals), who.
   Two-right test: "ends or repeats" has no "whole number" choice (a whole number also ends); every decimal choice is checked by its value,
   so 0.(6) and 0.(66) are never both there; 0.33 and 1/3 are different numbers, and the item says so.
   Mistake met head-on: 1/3 = 0.3 (stopped too soon). Big moment: five shares on the trip, each written as a decimal. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/dead-sea-salt-shore.webp', alt: 'The Yam HaMelach: still turquoise water with white salt on the rocks, and desert cliffs behind',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* long division of a by b (a < b): the digits that do not repeat and the ones that do */
  var rep = function (a, b) { var rem = a % b, ds = [], seen = {};
    while (rem && seen[rem] == null && ds.length < 20) { seen[rem] = ds.length; rem *= 10; ds.push(Math.floor(rem / b)); rem %= b; }
    if (!rem) return { n: ds.join(''), r: '' };
    return { n: ds.slice(0, seen[rem]).join(''), r: ds.slice(seen[rem]).join('') }; };
  var OV = function (t) { return '<span style="display:inline-block;border-top:3px solid currentColor;line-height:0.95;padding-top:1px">' + t + '</span>'; };
  var show = function (d) { return '0.' + d.n + (d.r ? OV(d.r) : ''); };   /* 0.1 with a bar over 6 */
  var val = function (d) { var n = d.n.length, v = d.n ? +d.n / Math.pow(10, n) : 0; if (d.r) v += +d.r / ((Math.pow(10, d.r.length) - 1) * Math.pow(10, n)); return v; };
  var coprime = function (b) { var a; do { a = R(1, b - 1); } while (gcd(a, b) !== 1); return a; };
  var ENDS1 = [2, 5, 10], ENDS2 = [4, 8, 20, 25, 40, 50], REPS = [3, 6, 7, 9, 11, 12, 15];
  var KIND = ['It ends after 1 place.', 'It ends after 2 places or more.', 'It repeats forever.'];
  /* three decimal choices with three different values: the right one first */
  var three = function (right, slips) { var out = [right]; slips.forEach(function (d) { if (out.length < 3 && d && out.every(function (o) { return Math.abs(val(o) - val(d)) > 1e-12 && show(o) !== show(d); })) out.push(d); });
    return out.length === 3 ? out.map(show) : null; };
  var I = {
    /* ends after 1 place, after 2 or more, or repeats? sometimes not in simplest form (3/6 is 1/2: it ends) */
    ends: function () { var c = R(0, 2), b = [ENDS1, ENDS2, REPS][c][R(0, [ENDS1, ENDS2, REPS][c].length - 1)], a = coprime(b), k = R(0, 3) ? 1 : R(2, 3), A = a * k, Bb = b * k, d = rep(a, b);
      var whyB = (k > 1 ? A + '/' + Bb + ' is ' + a + '/' + b + ' in simplest form. ' : '') + a + ' ÷ ' + b + ' = ' + show(d) + (d.r ? '...' : '') + '. ';
      return { kind: 'pick', say: 'Divide the top by the bottom. What happens?', show: B(A + '/' + Bb), opts: KIND.slice(), right: c, n: KIND[c], short: 'ends or repeats ' + A + '/' + Bb,
        why: whyB + (c === 2 ? 'The bottom ' + b + ' has a factor that is not 2 or 5: it <b>repeats</b>.' : 'The bottom ' + b + ' has only 2s and 5s: it <b>ends</b>.') }; },
    /* write it as a decimal that ends (pad with the point key) */
    dec: function () { var b = [4, 5, 8, 20, 25][R(0, 4)], a = coprime(b), w = R(0, 3) ? 0 : 1, d = rep(a, b), v = w + val(d);
      return { kind: 'pad', n: Math.round(v * 1000) / 1000, max: 4, dec: true, say: 'Write it as a decimal.', show: B((w ? w * b + a : a) + '/' + b + ' = ' + Q), short: (w ? w * b + a : a) + '/' + b,
        why: (w ? w * b + a : a) + ' ÷ ' + b + ' = <b>' + (w ? '1' : '0') + '.' + d.n + '</b>.' }; },
    /* which digit repeats? (one digit repeats: thirds, sixths, ninths, twelfths, fifteenths) */
    digit: function () { for (;;) { var b = [3, 6, 9, 12, 15][R(0, 4)], a = coprime(b), d = rep(a, b); if (d.r.length !== 1) continue;
      return { kind: 'pad', n: +d.r, max: 1, say: 'Which digit repeats forever?', show: B(a + '/' + b + ' = ' + a + ' ÷ ' + b), short: 'repeats in ' + a + '/' + b,
        why: a + ' ÷ ' + b + ' = 0.' + d.n + d.r + d.r + d.r + '... The remainder comes back each time, so <b>' + d.r + '</b> repeats: ' + show(d) + '.' }; } },
    /* which decimal is it, with the bar? (slips: stopped too soon; bar on too many digits; the fraction next to it) */
    bar: function () { for (;;) { var b = REPS[R(0, REPS.length - 1)], a = coprime(b), d = rep(a, b);
      var slips = mix([{ n: d.n + d.r, r: '' }, d.n ? { n: '', r: d.n + d.r } : null, a + 1 < b ? rep(a + 1, b) : null, a > 1 ? rep(a - 1, b) : null, { n: d.n, r: d.r + d.r.charAt(0) }]);
      var o = three(d, slips); if (!o) continue;
      return G4.shuf({ kind: 'pick', say: 'Which decimal is it?', show: B(a + '/' + b), opts: o, right: 0, n: o[0], short: a + '/' + b + ' with the bar',
        why: a + ' ÷ ' + b + ' = 0.' + d.n + d.r + d.r + '... The bar goes over the digits that repeat: <b>' + o[0] + '</b>.' }); } },
    /* the greatest or the least of a fraction and two decimals near it */
    most: function () { for (;;) { var b = [3, 6, 9, 11, 12][R(0, 4)], a = coprime(b), v = a / b, d1 = Math.floor(v * 10) / 10, d2 = Math.round(v * 100) / 100;
      if (v < 0.1 || d1 === d2 || Math.abs(d2 - v) < 1e-9) continue;
      var it = [[a + '/' + b, v], [String(d1), d1], [String(d2), d2]], big = R(0, 1), w = it.slice().sort(function (x, y) { return big ? y[1] - x[1] : x[1] - y[1]; })[0];
      var opts = [w[0]].concat(it.filter(function (x) { return x !== w; }).map(function (x) { return x[0]; }));
      return G4.shuf({ kind: 'pick', say: big ? 'Which is the greatest?' : 'Which is the least?', show: B(mix(it).map(function (x) { return x[0]; }).join(', ')), opts: opts, right: 0, n: w[0], short: (big ? 'greatest ' : 'least ') + a + '/' + b,
        why: a + '/' + b + ' = ' + show(rep(a, b)) + ' = ' + v.toFixed(4).replace(/0+$/, '') + '... Compare place by place: <b>' + w[0] + '</b> is the ' + (big ? 'greatest' : 'least') + '.' }); } }
  };
  /* ---- THE TRIP BOARD ON THE PICTURE (M678-S1 2026-12-22, check S1). Two models he works on, on a board over the cliffs (on a phone
     the board covers the picture, so every button is big enough for a finger):
     LONG DIVISION: a/b as top ÷ bottom. Each step he taps the next digit (how many b in 10 × the remainder); the board writes the
     remainder. A remainder of 0: the decimal ends. A remainder that came back: the digits repeat forever (then he picks the bar).
     ZOOM: a number line from 0.3 to 0.4 in hundredths; he taps the gap where 1/3 lands. That is how 1/3 compares with 0.33 and 0.3. ---- */
  var $1 = function (q) { return document.querySelector(q); }, $$1 = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var BOARD = [40, 3, 97, 72], boxes = function () { BOARD = window.innerWidth < 700 ? [2, 3, 98, 97] : [40, 3, 97, 72]; };
  var onPic = function (inner) { var el = $1('#pvspots'); if (!el) return false; el.innerHTML = '<div style="position:absolute;left:' + BOARD[0] + '%;top:' + BOARD[1] + '%;width:' + (BOARD[2] - BOARD[0]) + '%;height:' + (BOARD[3] - BOARD[1]) + '%;background:rgba(255,250,240,.95);border:3px solid #7a5a2a;border-radius:8px;box-shadow:0 4px 12px rgba(40,25,5,.45)">' + inner + '</div>'; if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); return true; };
  var tap = function (q) { var e = $1(q); if (e) e.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
  var LB = [3, 6, 9, 11, 12, 15, 4, 8, 20, 25, 40];
  var dsteps = function (a, b) { var r = a, out = [], seen = {}; seen[r] = 0;   /* each step: [10r, digit, new remainder, index of the earlier same remainder or -1] */
    while (out.length < 8) { var t = r * 10, d = Math.floor(t / b), nr = t % b, back = nr && seen[nr] != null ? seen[nr] : -1; out.push([t, d, nr, back]); if (!nr || back >= 0) break; seen[nr] = out.length; r = nr; } return out; };
  var ldec = function (a, b, say) {
    var st = dsteps(a, b), d = rep(a, b), ends = !d.r;
    var it = { kind: 'ldec', act: true, drawn: 1, n: show(d), say: say || ('Divide ' + a + ' ÷ ' + b + '. Tap each digit.'), show: B(a + '/' + b + ' = ' + a + ' ÷ ' + b), short: a + ' ÷ ' + b,
      why: st.map(function (x) { return x[0] + ' ÷ ' + b + ' = ' + x[1] + ', ' + x[2] + ' left'; }).join('. ') + '. ' + (ends ? 'It ends: <b>0.' + d.n + '</b>.' : 'A remainder came back, so it repeats: <b>' + show(d) + '</b>.'), pay: ends ? '0.' + d.n + '!' : 'It repeats!' };
    if (!ends) { var o = three(d, mix([{ n: d.n + d.r, r: '' }, d.n ? { n: '', r: d.n + d.r } : null, { n: d.n, r: d.r + d.r.charAt(0) }, a + 1 < b ? rep(a + 1, b) : null, a > 1 ? rep(a - 1, b) : null, { n: d.n + d.r + d.r, r: '' }]));
      if (o) it.then = G4.shuf({ kind: 'pick', say: 'Which decimal is it? Use the bar.', show: B(a + '/' + b), opts: o, right: 0, n: o[0], short: a + '/' + b + ' with the bar',
        why: 'The digits from the remainder that came back repeat: <b>' + o[0] + '</b>.' }); }
    var board = function (k) { var h = '<svg viewBox="0 8 360 ' + (84 + st.length * 40) + '" style="width:100%;height:100%" role="img" aria-label="long division of ' + a + ' by ' + b + '">';   /* only as tall as its rows, so the words are big on a phone */
      var q = '0.' + st.slice(0, k).map(function (x) { return x[1]; }).join('');
      h += '<text x="20" y="40" font-size="26" font-weight="800" fill="#3a2510">' + a + ' ÷ ' + b + ' = ' + q + (k && k === st.length && !ends ? '...' : '') + '</text>';
      h += '<text x="20" y="72" font-size="15" font-weight="700" fill="#7a5a2a">left over: <tspan fill="#2c6aad" font-weight="800">' + a + '</tspan></text>';
      for (var i = 0; i < k; i++) { var x = st[i], y = 108 + i * 40, came = x[3] >= 0;
        h += '<text x="20" y="' + y + '" font-size="20" font-weight="800" fill="#3a2510">' + x[0] + ' ÷ ' + b + ' = ' + x[1] + '</text><text x="200" y="' + y + '" font-size="17" font-weight="700" fill="#7a5a2a">left:</text>' +
          '<circle cx="262" cy="' + (y - 7) + '" r="16" fill="' + (came ? '#e0452b' : x[2] ? '#2c6aad' : '#2e7a3c') + '"/><text x="262" y="' + (y - 1) + '" font-size="16" font-weight="800" text-anchor="middle" fill="#fff">' + x[2] + '</text>' +
          (came ? '<text x="284" y="' + y + '" font-size="14" font-weight="800" fill="#e0452b">again!</text>' : !x[2] ? '<text x="284" y="' + y + '" font-size="14" font-weight="800" fill="#2e7a3c">ends</text>' : ''); }
      return h + '</svg>'; };
    if (it.then) it.then.sceneHtml = function () { boxes(); return '<div style="position:absolute;left:' + BOARD[0] + '%;top:' + BOARD[1] + '%;width:' + (BOARD[2] - BOARD[0]) + '%;height:' + (BOARD[3] - BOARD[1]) + '%;background:rgba(255,250,240,.95);border:3px solid #7a5a2a;border-radius:8px">' + board(st.length) + '</div>'; };
    it.draw = function (sc, head, finish) { var k = 0; boxes();
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (g) { return '<button class="trade" data-ld="' + g + '" style="min-width:52px">' + g + '</button>'; }).join('') + '</div>');
      var shw = function () { onPic(board(k)); var r = k ? st[k - 1][2] : a; $1('#rl').innerHTML = 'Bring down a 0: <b>' + r * 10 + ' ÷ ' + b + '</b>. Tap the digit.'; };
      $$1('[data-ld]').forEach(function (btn) { btn.onclick = function () { var g = +btn.dataset.ld, x = st[k];
        if (g !== x[1]) { finish(false, g, btn, x[0] + ' ÷ ' + b + ' = <b>' + x[1] + '</b>: ' + x[1] + ' × ' + b + ' = ' + x[1] * b + ', ' + x[2] + ' left. ' + it.why); return; }
        k++; STAGE.tone([[480 + k * 60, .05, .1, 'triangle']]); onPic(board(k));
        if (k === st.length) { $1('#rl').innerHTML = ends ? 'Nothing left over. It ends.' : 'The remainder ' + st[k - 1][2] + ' came back. It repeats.'; finish(true, show(d), btn, it.why); } else shw(); }; });
      shw(); };
    it.auto = function (wrong) { for (var i = 0; i < st.length; i++) { if (wrong && i === st.length - 1) { tap('[data-ld="' + (st[i][1] + 1) % 10 + '"]'); return; } tap('[data-ld="' + st[i][1] + '"]'); } };
    return it; };
  var zoom = function (a, b) {
    var v = a / b, lo = Math.floor(v * 10) / 10, g = Math.floor((v - lo) * 100 + 1e-9), d = rep(a, b);
    var it = { kind: 'zoom', act: true, drawn: 1, n: g, say: 'Where is ' + a + '/' + b + '? Tap its gap.', show: B(a + '/' + b + ' = ' + show(d)), short: 'zoom ' + a + '/' + b,
      why: show(d) + ' = ' + v.toFixed(4) + '... It is past ' + (lo + g / 100).toFixed(2) + ' and before ' + (lo + (g + 1) / 100).toFixed(2) + '.', pay: 'Right between!' };
    it.draw = function (sc, head, finish) { var t = -1; boxes();
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hck">Check</button></div>');
      var shw = function () { var X = function (i) { return 20 + i * 32; }, h = '<svg viewBox="0 36 360 206" style="width:100%;height:100%" role="img" aria-label="a number line from ' + lo.toFixed(1) + ' to ' + (lo + 0.1).toFixed(1) + ' in hundredths">';
        h += '<text x="180" y="60" font-size="17" font-weight="800" text-anchor="middle" fill="#3a2510">' + lo.toFixed(1) + ' to ' + (lo + 0.1).toFixed(1) + ', in hundredths</text>';
        for (var i = 0; i < 10; i++) h += '<rect data-zg="' + i + '" x="' + X(i) + '" y="110" width="32" height="90" fill="' + (i === t ? 'rgba(242,193,78,.75)' : 'rgba(0,0,0,0)') + '" style="cursor:pointer"/>';
        h += '<line x1="20" y1="160" x2="340" y2="160" stroke="#3a2510" stroke-width="3" pointer-events="none"/>';
        for (i = 0; i <= 10; i++) h += '<line x1="' + X(i) + '" y1="' + (i % 10 ? 146 : 136) + '" x2="' + X(i) + '" y2="174" stroke="#3a2510" stroke-width="' + (i % 10 ? 2 : 3.5) + '" pointer-events="none"/><text x="' + X(i) + '" y="' + (i % 2 ? 230 : 198) + '" font-size="15" font-weight="800" text-anchor="middle" fill="#3a2510" pointer-events="none">' + (lo + i / 100).toFixed(2) + '</text>';
        onPic(h + '</svg>'); $1('#rl').innerHTML = t < 0 ? 'Tap the gap between two marks.' : 'Between <b>' + (lo + t / 100).toFixed(2) + '</b> and <b>' + (lo + (t + 1) / 100).toFixed(2) + '</b>';
        $$1('[data-zg]').forEach(function (q) { q.onclick = function () { t = +q.dataset.zg; STAGE.tone([[500 + t * 20, .05, .08, 'triangle']]); shw(); }; }); };
      $1('#hck').onclick = function () { if (t < 0) { PV.info('Tap a gap first.'); return; } finish(t === g, t, $1('#hck'), it.why); };
      shw(); };
    it.auto = function (wrong) { tap('[data-zg="' + (wrong ? (g + 1) % 10 : g) + '"]'); $1('#hck').click(); };
    return it; };
  I.ldec = function () { var b = LB[R(0, LB.length - 1)]; return ldec(coprime(b), b); };
  I.ldecR = function () { var b = LB[R(0, 5)]; return ldec(coprime(b), b); };
  I.zoom = function () { for (;;) { var b = [3, 6, 7, 9, 11, 12, 15][R(0, 6)], a = coprime(b), v = a / b; if (Math.abs(v * 100 - Math.round(v * 100)) < 0.05) continue; return zoom(a, b); } };
  var LEVELS = [
    { name: 'Level 1: top ÷ bottom', n: 6, gen: function (k) { return [I.ldec, I.ends, I.ldec, I.dec, I.ldec, I.ends][k](); } },
    { name: 'Level 2: repeats and the bar', n: 6, gen: function (k) { return [I.ldecR, I.bar, I.ldecR, I.digit, I.zoom, I.zoom][k](); } },
    { name: 'Level 3: compare them', n: 6, gen: function (k) { return [I.zoom, I.bar, I.ldec, I.zoom, I.ldecR, I.zoom][k](); } }
  ];
  var checkSet = function () { return [I.ends(), I.ldecR(), I.zoom(), I.ldec(), I.zoom(), I.bar()]; };   /* not I.dec first: the mixed review ends with it (MISTAKES 3f) */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Sharing on the trip', run: function (sc) {
    PV.show(sc, STAGE.say('Share the dates <em>fairly</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>3 boys share 1 kg of dates.</p><p>Each gets 1/3 kg.</p><p>The scale shows decimals.</p><p>What will it show for 1/3?</p></div></div>');
    PV.next('Let\'s divide');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Sharing on the trip', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What is 1 ÷ 3?', show: B('1 ÷ 3 = ' + Q), opts: ['0.3', '0.333...', '0.33'], right: 1, n: '0.333...',
      why: '0.3 × 3 is only 0.9. Each time, 1 is left over, so the 3s <b>never stop</b>.', pay: 'The 3s go on!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3, max: 2, say: 'Warm-up! Divide. Move both points.', show: B('1.5 ÷ 0.5 = ' + Q), short: '1.5 ÷ 0.5', why: '15 ÷ 5 = <b>3</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 75, max: 3, say: 'Warm-up! What is the missing number?', show: B('3/4 = ' + Q + '/100'), short: '3/4 = ?/100', why: '4 × 25 = 100, so 3 × 25 = <b>75</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a fraction is a divide', run: function (sc) {
    G4.worked(sc, 'A fraction is <em>top ÷ bottom</em>.', steps(['3/4', '3 ÷ 4', '3.00 ÷ 4', '0.75']),
      ['3/4 means 3 ÷ 4.', '4 does not fit in 3. Write 3.00.', '30 ÷ 4 = 7, 2 left. 20 ÷ 4 = 5.', 'It ends: 0.75.'], 'Top ÷ bottom gives the decimal.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: some never end', run: function (sc) {
    G4.worked(sc, 'Some decimals <em>never end</em>.', steps(['1 ÷ 3', '10 ÷ 3 = 3, 1 left', '10 ÷ 3 = 3, 1 left', '0.333...']),
      ['1 ÷ 3. Write 1.000.', '10 ÷ 3 is 3, and 1 is left.', 'The same 1 is left again!', 'So the 3s go on forever.'], 'When a remainder comes back, the digits repeat forever.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the bar', run: function (sc) {
    G4.worked(sc, 'A <em>bar</em> shows what repeats.', steps(['0.333... = 0.' + OV('3'), '1/6 = 0.1666...', '0.1' + OV('6'), '2/11 = 0.' + OV('18')]),
      ['The bar over 3 means 3, 3, 3 forever.', '1/6 is 0.1, then 6s forever.', 'The bar goes over the 6 only.', 'Two digits can repeat: 18, 18, 18.'], 'The bar goes over only the digits that repeat.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: ends or repeats?', run: function (sc) {
    G4.worked(sc, 'Look at the <em>bottom</em>.', steps(['3/12 = 1/4', '4 = 2 × 2', '1/6', '6 = 2 × 3']),
      ['First write it in simplest form: 1/4.', 'Only 2s: 1/4 ends. It is 0.25.', '1/6 is in simplest form.', '6 has a 3: 1/6 repeats.'], 'In simplest form: a bottom with only 2s and 5s ends. Any other factor repeats.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['How many 8s fit in 30?', false];
    PV.ask(sc, ldec(3, 8, 'Divide 3 ÷ 8. Tap each digit.'), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Does a remainder come back?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 1/3 as a decimal? Who\'s right?', show: B('1/3'),
      opts: [{ name: 'Avrumi', say: '0.' + OV('3') + '. The 3s never stop.', pic: PIC.avrumi }, { name: 'Binyamin', say: '0.3. 1 ÷ 3 is 0.3.', pic: PIC.binyamin }, { name: 'Yehuda', say: '0.13. A 1 and a 3.', pic: PIC.yehuda }], right: 0,
      why: '1 ÷ 3 = 0.333... forever: <b>0.' + OV('3') + '</b>. Binyamin stopped too soon: 0.3 is 3/10. Yehuda wrote the 1 and the 3 as digits.', pay: 'Avrumi drew the bar!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Simplest form first. Then look at the bottom.', true]; PV.ask(sc, I.ends(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Watch for a remainder that comes back.', true]; PV.ask(sc, ldec(1, 6, 'Divide 1 ÷ 6. Tap each digit.'), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five shares on the trip */
  var SH = [
    ['4 boys share 3 liters of water. Each gets 3/4 liter.', 3, 4],
    ['3 boys share 1 kg of dates. Each gets 1/3 kg.', 1, 3],
    ['8 boys share 5 pitas. Each gets 5/8 of a pita.', 5, 8],
    ['6 boys share 5 kg of oranges. Each gets 5/6 kg.', 5, 6],
    ['9 boys share 2 bottles of juice. Each gets 2/9 of a bottle.', 2, 9]
  ], hi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Fair shares', run: function bigRun(sc) {
    var o = SH[hi], d = rep(o[1], o[2]), story = '<div class="tstory">' + o[0] + '</div>', hd = G4.bigHead(PIC.scene, PIC.alt, 'Five shares. Write each one as a decimal.'), it; window.__big = { ask: true }; STAGE.item();
    if (!d.r) it = { kind: 'pad', n: val(d), max: 4, dec: true, say: 'Share ' + (hi + 1) + ': write it as a decimal.', show: story + B(o[1] + '/' + o[2] + ' = ' + Q), short: 'share ' + (hi + 1), why: o[1] + ' ÷ ' + o[2] + ' = <b>0.' + d.n + '</b>. It ends.' };
    else { var ch = three(d, [{ n: d.n + d.r, r: '' }, { n: d.n + d.r + d.r, r: '' }, o[1] + 1 < o[2] ? rep(o[1] + 1, o[2]) : rep(o[1] - 1, o[2])]);
      it = G4.shuf({ kind: 'pick', say: 'Share ' + (hi + 1) + ': which decimal is it?', show: story + B(o[1] + '/' + o[2]), opts: ch, right: 0, n: ch[0], short: 'share ' + (hi + 1), why: o[1] + ' ÷ ' + o[2] + ' = 0.' + d.n + d.r + d.r + '...: <b>' + ch[0] + '</b>. It repeats.' }); }
    it.pay = 'Fair share!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Share ' + (hi + 1), slip: o[1] + '/' + o[2] + ' = ' + show(d) }); hi++; if (hi < SH.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '1/3 = 0.3 ?'),
      opts: ['He stopped too soon. The 3s go on forever.', 'He should divide 3 by 1.', 'It should be 0.31.'], right: 0, n: 'stopped too soon',
      why: '0.3 is 3/10, a little less than 1/3. 1 ÷ 3 leaves 1 every time, so it is 0.333...', pay: 'The 3s go on!' }), 'learn', function () {
      PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Fix it. Which decimal is 1/3?', show: B('1/3'), opts: ['0.' + OV('3'), '0.3', '0.33'], right: 0, n: '0.(3)', short: 'fix', why: 'The 3s go on: <b>0.' + OV('3') + '</b>. 0.33 stops too.' }), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: -2, max: 2, neg: true, say: 'Multiply. The sign first.', show: B('−0.5 × 4 = ' + Q), short: '−0.5 × 4', why: 'Different signs: minus. 0.5 × 4 = 2: <b>' + sg(-2) + '</b>.' },
      { kind: 'pad', n: -0.7, max: 2, neg: true, dec: true, say: 'Add. Use − for below zero.', show: B('−1.2 + 0.5 = ' + Q), short: '−1.2 + 0.5', why: '1.2 − 0.5 = 0.7, and the minus is bigger: <b>−0.7</b>.' },
      { kind: 'pad', n: 3, max: 2, say: 'How many 1/4s fit in 3/4?', show: B('3/4 ÷ 1/4 = ' + Q), short: '3/4 ÷ 1/4', why: '3 quarters hold 3 quarters: <b>3</b>.' },
      { kind: 'pad', n: 8, max: 2, say: 'Divide. Move both points.', show: B('2.4 ÷ 0.3 = ' + Q), short: '2.4 ÷ 0.3', why: '24 ÷ 3 = <b>8</b>.' },
      I.dec()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Top ÷ bottom. It <em>ends or repeats</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your fair shares', home: 'Share 2 cups of juice with 3 people. Write each share as a decimal.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, work: true }, photos: [[PIC.scene, PIC.alt]], id: 'g7-dec8', skill: 'I can write a fraction as a decimal that ends or repeats.', builds: 'Dividing decimals', grower: { label: 'Fair shares', slots: 40 }, screens: S }); });
})();
