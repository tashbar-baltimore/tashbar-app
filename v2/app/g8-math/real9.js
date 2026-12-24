/* v2/app/g8-math/real9.js: Level 8 Math, rational and irrational numbers (MATH.NUM.L09.01 on the map; 8.NS.A.1, Pre-Algebra ch. 9).
   I can tell a rational number from an irrational one. Builds on g8-math root9 (square roots).
   Story: in the beis medrash Shmuli and Eli measure the long table, then the slant across a square tile: √2 m, a number
   that never ends and never repeats.
   Model (traditional, RULES 18): a rational number can be written as a fraction of whole numbers (3/4, −2 = −2/1,
   0.25 = 1/4, 0.333... = 1/3): its decimal ends or repeats. An irrational number cannot: its decimal goes on with no
   pattern (√2 = 1.41421356..., π = 3.14159...). √ of a perfect square is whole (√49 = 7); √ of any other whole number is irrational.
   Kinds: pick by kind (whole number, rational but not whole, irrational), pick by value (which is irrational / rational),
   pad (count, write as a fraction), who, sorting cards into piles on the table.
   Shape (TEACH-PRACTICE-DEEPEN 1b, M8-FIX2 2026-12-23): warm-up, each way shown then done together, a short try of 6, the check; the Sky Bridges follows.
   Mistake met head-on: "0.333... goes on forever, so it is irrational" (it repeats: 1/3), in teach2 and the sort why lines.
   Two-right test (PROMPT-V6 section 4): the three kinds never overlap (whole numbers 0, 1, 2 ...; every other rational;
   irrational), and each number shown fits one; the which-is pick has one of its kind and two of the other kind.
   Every key is checked from the screen by docs/v2-all/program/l8-checks/chkl8b.js.
   Who's right? turn: Yehuda (exp9 Dovid, nonlin9 Avrumi, root9 Binyamin). Oops: Binyamin. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-meas0402-today.webp', alt: 'Two boys stretch a measuring tape along a long table in a beis medrash',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 20 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var KIND = ['A whole number', 'Rational, not whole', 'Irrational'];
  var nsq = function () { var n = R(2, 99); while (Math.sqrt(n) % 1 === 0) n = R(2, 99); return n; };
  /* a number of kind k (0 whole, 1 rational not whole, 2 irrational), as the screen writes it */
  var mk = function (k) { var a = R(2, 9), b;
    if (k === 0) return PV.pick([String(R(0, 30)), '√' + a * a, (a * 4) + '/4', a + '.0']);
    if (k === 1) { b = PV.pick([2, 4, 5]); return PV.pick(['−' + R(1, 20), (a * b + 1) + '/' + b, '0.' + R(1, 9) + '5', '0.' + PV.pick(['333', '666', '1818', '2727', '4545']) + '...', '−' + a + '.5']); }
    return PV.pick(['√' + nsq(), 'π', '√' + nsq(), R(2, 5) + 'π']); };
  var onPiles = function (it) { G4.shuf(it); it.sceneHtml = function () { return pilesOn(it.opts, ['Rational', 'Irrational']); }; return it; };
  var I = {
    /* what kind of number? */
    name: function (t) { var k = t === undefined ? R(0, 2) : t, s = mk(k);
      var w = [(s === '0' ? 'It is zero' : /\./.test(s) ? s + ' = ' + (+s) : 'It is a count') + ': <b>a whole number</b>.', 'It is a fraction of whole numbers, but not whole: <b>rational, not whole</b>.', 'It cannot be a fraction. It never ends or repeats: <b>irrational</b>.'][k];
      if (/^√/.test(s) && k === 0) w = s + ' = ' + Math.sqrt(+s.slice(1)) + ': <b>a whole number</b>.';
      if (/\/4$/.test(s) && k === 0) w = s + ' = ' + (+s.split('/')[0] / 4) + ': <b>a whole number</b>.';
      return G4.shuf({ kind: 'pick', say: 'What kind of number is it?', show: Bs(s), sceneHtml: function () { return pilesOn([s], KIND); }, opts: KIND.slice(), right: k, n: KIND[k], short: 'kind ' + s, why: w }); },
    /* which is irrational? */
    irr: function () { var a = R(2, 12), x = '√' + nsq();
      return onPiles({ kind: 'pick', say: 'Which is irrational?', show: tell('Two of them are rational.'), opts: [x, '√' + a * a, mk(1)], right: 0, n: x, short: 'irr ' + x,
        why: x.slice(1) + ' is not a perfect square, so <b>' + x + '</b> is irrational. √' + a * a + ' = ' + a + '.' }); },
    /* which is rational? */
    rat: function () { var a = R(2, 12), y = PV.pick(['√' + a * a, mk(1)]), z = '√' + nsq(), q = PV.pick(['π', '√' + nsq()]); while (q === z) q = 'π';
      return onPiles({ kind: 'pick', say: 'Which is rational?', show: tell('Two of them are irrational.'), opts: [y, z, q], right: 0, n: y, short: 'rat ' + y,
        why: '<b>' + y + '</b> can be written as a fraction. ' + z + ' and ' + q + ' cannot.' }); },
    /* how many are irrational? */
    count: function () { var ks = [0, 1, 2, 2, R(0, 2)].sort(function () { return Math.random() - 0.5; }).slice(0, 4), L = ks.map(mk);
      var n = ks.filter(function (k) { return k === 2; }).length;
      return { kind: 'pad', n: n, max: 1, sceneHtml: function () { return pilesOn(L, ['Rational', 'Irrational']); }, say: 'How many are irrational?', show: Bs(L[0] + ',  ' + L[1] + ',') + Bs(L[2] + ',  ' + L[3]), short: 'count ' + L.join(','), why: 'Irrational: ' + (n ? L.filter(function (s, i) { return ks[i] === 2; }).join(', ') : 'none') + '. That is <b>' + n + '</b>.' }; },
    /* a decimal that ends, as a fraction */
    frac: function (chk) { var c = PV.pick([[0.75, 4, 3, 0], [0.25, 4, 1, 0], [0.2, 5, 1, 0], [0.4, 5, 2, 0], [0.6, 5, 3, 0], [0.8, 5, 4, 0], [0.125, 8, 1, 0], [0.375, 8, 3, 0], [1.5, 2, 3, 0], [2.5, 2, 5, 0], [0.5, 2, 1, 1], [0.2, 5, 1, 1], [0.25, 4, 1, 1], [0.125, 8, 1, 1]]);
      var tp = function () { return onTable(c[0] > 1 ? TP({ a: 0, b: 3, lab: 1, sub: chk ? 0.1 : 1 / c[1], marks: [{ v: c[0], t: String(c[0]) }], aria: 'the tape in halves; ' + c[0] + ' is marked' })
        : c[3] || chk ? TP({ a: 0, b: 1, lab: 1, sub: 0.1, marks: [{ v: c[0], t: String(c[0]) }], aria: 'one metre in tenths; ' + c[0] + ' is marked' }) : TP({ a: 0, b: 1, lab: 1, cut: [c[1], 0], marks: [{ v: c[0], t: String(c[0]) }], aria: 'one metre cut into ' + c[1] + ' parts; ' + c[0] + ' is marked' })); };
      if (c[3]) return { kind: 'pad', n: c[1], max: 2, sceneHtml: tp, say: 'Write it as a fraction. What is missing?', show: Bs(c[0] + ' = ' + c[2] + '/' + Q), short: c[0] + ' = 1/?', why: c[0] + ' = ' + c[2] + ' ÷ <b>' + c[1] + '</b>.' };
      return { kind: 'pad', n: c[2], max: 2, sceneHtml: tp, say: 'Write it as a fraction. What is missing?', show: Bs(c[0] + ' = ' + Q + '/' + c[1]), short: c[0] + ' = ?/' + c[1], why: c[0] + ' × ' + c[1] + ' = <b>' + c[2] + '</b>.' }; }
  };
  /* ---- THE TAPE ON THE TABLE (FIX-REAL9 2026-12-23, COORD's look 12:21: "put the numbers on the measuring scene"). The
     measuring tape lies on the beis medrash table in the photo, and every model is drawn there: the table ends exactly on the 5/2
     mark; the slant of a 1 m tile, swung down onto the tape, lands at √2, between the marks, however far we zoom in. A rational
     number lands exactly on a mark when the metre is cut into equal parts (3/8 on eighths, 1/3 on thirds); an irrational one never
     does. 49 tiles make a 7 by 7 square; 50 do not. A wheel 1 m across rolled once is π m. The piles lie on the same table. ---- */
  var TP = function (o) {   /* o: a, b (range in m), lab (labelled step), sub (small step), dp (decimals on labels), marks [{v, t, c, low}], tile, wheel, cut ([parts, n shaded]) */
    var X0 = 26, X1 = 374, Y = 126, sc = (X1 - X0) / (o.b - o.a), X = function (v) { return X0 + (v - o.a) * sc; }, h = '', v, e = 1e-9;
    var fx = function (v) { return (o.dp ? v.toFixed(o.dp) : String(Math.round(v))).replace('-', '−'); };
    if (o.tile) { var s1 = sc; h += '<rect x="' + X(0) + '" y="' + (Y - s1) + '" width="' + s1 + '" height="' + s1 + '" fill="#e9d3a8" stroke="#7a5a2a" stroke-width="2"/>' +
      '<line x1="' + X(0) + '" y1="' + Y + '" x2="' + X(1) + '" y2="' + (Y - s1) + '" stroke="#e0452b" stroke-width="3.5"/>' +
      '<text x="' + X(0.5) + '" y="' + (Y - s1 / 2 - 8) + '" font-size="14" font-weight="800" fill="#7a5a2a" text-anchor="middle" transform="rotate(-45 ' + X(0.5) + ' ' + (Y - s1 / 2) + ')">1 m tile</text>';
      if (o.tile > 1) h += '<path d="M' + X(1) + ' ' + (Y - s1) + ' A' + Math.SQRT2 * s1 + ' ' + Math.SQRT2 * s1 + ' 0 0 1 ' + X(Math.SQRT2) + ' ' + Y + '" fill="none" stroke="#e0452b" stroke-width="2.5" stroke-dasharray="6 5"/>'; }
    if (o.wheel) { var r = sc / 2; h += '<circle cx="' + X(0.5) + '" cy="' + (Y - r) + '" r="' + r + '" fill="#fbe7b0" stroke="#7a5a2a" stroke-width="3"/><line x1="' + X(0) + '" y1="' + (Y - r) + '" x2="' + X(1) + '" y2="' + (Y - r) + '" stroke="#7a5a2a" stroke-width="2"/><text x="' + X(0.5) + '" y="' + (Y - r - 6) + '" font-size="13" font-weight="800" fill="#7a5a2a" text-anchor="middle">1 m</text>' +
      (o.wheel > 1 ? '<line x1="' + X(0) + '" y1="' + (Y - 3) + '" x2="' + X(Math.PI) + '" y2="' + (Y - 3) + '" stroke="#e0452b" stroke-width="6" stroke-linecap="round"/>' : ''); }
    h += '<rect x="' + (X0 - 8) + '" y="' + Y + '" width="' + (X1 - X0 + 16) + '" height="20" rx="3" fill="#f2c94c" stroke="#8a6a1a" stroke-width="2"/>';
    if (o.cut) { var w = sc / o.cut[0]; for (var i = 0; i < o.cut[1]; i++) h += '<rect x="' + (X(0) + i * w + 1) + '" y="' + (Y + 2) + '" width="' + (w - 2) + '" height="16" fill="#7fc38a"/>';
      for (i = 0; i <= o.cut[0]; i++) h += '<line x1="' + (X(0) + i * w) + '" y1="' + Y + '" x2="' + (X(0) + i * w) + '" y2="' + (Y + 20) + '" stroke="#2e7a3c" stroke-width="2.5"/>'; }
    if (o.sub) for (v = o.a; v <= o.b + e; v += o.sub) h += '<line x1="' + X(v) + '" y1="' + Y + '" x2="' + X(v) + '" y2="' + (Y + 7) + '" stroke="#5a4210" stroke-width="1"/>';
    for (v = o.a; v <= o.b + e; v += o.lab) h += '<line x1="' + X(v) + '" y1="' + Y + '" x2="' + X(v) + '" y2="' + (Y + 13) + '" stroke="#3a2a1a" stroke-width="2"/><text x="' + X(v) + '" y="' + (Y + 36) + '" font-size="15" font-weight="800" text-anchor="middle" fill="#3a2a1a">' + fx(v) + '</text>';
    (o.marks || []).forEach(function (m) { var x = X(m.v), c = m.c || '#e0452b', y = m.low ? Y - 2 : Y - 4, ty = m.hi ? Y - 52 : Y - 22, anc = x > 300 ? 'end' : x < 90 ? 'start' : 'middle';
      h += '<polygon points="' + x + ',' + y + ' ' + (x - 7) + ',' + (y - 12) + ' ' + (x + 7) + ',' + (y - 12) + '" fill="' + c + '"/>' + (m.hi ? '<line x1="' + x + '" y1="' + (y - 12) + '" x2="' + x + '" y2="' + (ty + 4) + '" stroke="' + c + '" stroke-width="2"/>' : '') +
        '<text x="' + (m.side ? x + 10 : x) + '" y="' + (m.side ? Y - 8 : ty) + '" font-size="17" font-weight="800" text-anchor="' + (m.side ? 'start' : anc) + '" fill="' + c + '" stroke="#fffaf0" stroke-width="4" paint-order="stroke">' + m.t + '</text>'; });
    var tall = o.tile || o.wheel;   /* a tape alone is a short strip: a low panel on the table edge, the boys stay in view */
    return '<svg ' + (tall ? '' : 'data-short="1" ') + 'viewBox="' + (tall ? '0 0 400 170' : '0 66 400 104') + '" style="width:100%;height:100%" role="img" aria-label="' + (o.aria || 'a measuring tape on the table') + '">' + h + '</svg>'; };
  /* a square of n tiles (as many full rows of k as fit, the rest left over) */
  var TILES = function (n) { var k = Math.floor(Math.sqrt(n)), u = 112 / k, h = '', x0 = 140, y0 = 18;
    for (var i = 0; i < n; i++) { var r = Math.floor(i / k), c = i % k, x = x0 + c * u, y = y0 + r * u; if (r >= k) { x = x0 + k * u + 10; y = y0 + (i - k * k) * u; }
      h += '<rect x="' + x + '" y="' + y + '" width="' + (u - 1) + '" height="' + (u - 1) + '" fill="' + (r >= k ? '#e0452b' : (r + c) % 2 ? '#6b4a2a' : '#e8c48a') + '" stroke="#3a2a1a" stroke-width=".6"/>'; }
    var sq = k * k === n;
    return '<svg viewBox="0 0 400 170" style="width:100%;height:100%" role="img" aria-label="' + n + ' tiles">' + h +
      '<text x="' + (x0 - 12) + '" y="' + (y0 + 60) + '" font-size="17" font-weight="800" text-anchor="end" fill="#3a2a1a">' + n + ' tiles</text>' +
      '<text x="' + (x0 + 56) + '" y="' + (y0 + 136) + '" font-size="17" font-weight="800" text-anchor="middle" fill="' + (sq ? '#2e7a3c' : '#e0452b') + '">' + (sq ? k + ' by ' + k + ': side ' + k : k + ' by ' + k + ' = ' + k * k + ', 1 left over') + '</text></svg>'; };
  /* the panel lies on the table in the photo, under the boys */
  var onTable = function (inner) { var sh = /data-short/.test(inner); return '<div style="position:absolute;left:2%;top:' + (sh ? (window.innerWidth < 700 ? 52 : 58) : window.innerWidth < 700 ? 28 : 36) + '%;width:96%;bottom:2%;background:rgba(255,250,240,.9);border:3px solid #7a5a2a;border-radius:10px;box-shadow:0 4px 12px rgba(40,25,5,.4)">' + inner + '</div>'; };
  var paint = function (inner) { var el = document.getElementById('pvspots'); if (el) el.innerHTML = inner ? onTable(inner) : ''; };
  /* the three piles on the table, with the cards still to sort lying above them */
  var pilesOn = function (cards, bins) { var pl = bins.length === 2 ? PL2 : PL3;
    var ph = window.innerWidth < 700;   /* a phone: smaller cards, so five still fit on the table */
    return '<div style="position:absolute;left:2%;right:2%;top:' + (ph ? 34 : 38) + '%;display:flex;flex-wrap:wrap;justify-content:center;gap:' + (ph ? 3 : 6) + 'px">' + cards.map(function (c) { return '<span class="sochip" style="cursor:default;box-shadow:0 3px 10px rgba(0,0,0,.35)' + (ph ? ';font-size:15px;padding:2px 6px' : '') + '">' + c + '</span>'; }).join('') + '</div>' +
      bins.map(function (b, j) { var p = pl[j]; return '<div class="sobin pv-onbin" style="cursor:default;left:' + p.x + '%;top:' + (p.y + 8) + '%;width:' + p.w + '%;min-height:' + (p.h - 14) + '%"><b>' + b + '</b></div>'; }).join(''); };
  /* G4.worked with a model on the table for each step */
  var wk = function (sc, title, body, notes, end, scenes) { G4.worked(sc, title, body, notes, end); if (!scenes.length) return; var last = -1;
    watch(function (on) { on--; if (on !== last && on >= 0) { last = on; paint(scenes[Math.min(on, scenes.length - 1)]); } }, notes.length); };
  /* calls f(number of steps shown) while this teaching screen is up (it may draw a moment after the call); stops when it is gone */
  var watch = function (f, n) { var box = null, t0 = Date.now(), tick = function () { var w = document.getElementById('wkb') || document.querySelector('.steps');
      if (!box) { if (!w) { if (Date.now() - t0 < 3000) setTimeout(tick, 60); return; } box = w; }
      if (!document.body.contains(box)) return; var on = document.querySelectorAll('.steps li.on').length; f(on); if (on < n) setTimeout(tick, 120); };
    tick(); };
  /* ---- ON THE TABLE (M678-S1 2026-12-22, check S1). He sorts number cards into piles laid out on the beis medrash table (whole
     number / rational, not whole / irrational; on Level 2 just rational / irrational), and taps every irrational (or every rational)
     number in a row of cards. Each card is one he must think about: √49 is whole, 0.333... repeats so it is rational, √50 is not. ---- */
  var PL3 = [{ x: 17, y: 60, w: 31, h: 36 }, { x: 50, y: 60, w: 31, h: 36 }, { x: 83, y: 60, w: 31, h: 36 }], PL2 = [{ x: 27, y: 60, w: 42, h: 36 }, { x: 73, y: 60, w: 42, h: 36 }];   /* x is the middle of each pile */
  var cardsOf = function (ks) { var out = [], seen = {}; ks.forEach(function (k) { var c, t = 0; do { c = mk(k); } while (seen[c] && ++t < 30); seen[c] = 1; out.push([c, k]); }); return out; };
  var reason = function (c, k) { return k === 2 ? c + ' never ends or repeats' : /^√/.test(c) ? c + ' = ' + Math.sqrt(+c.slice(1)) : /\.\.\.$/.test(c) ? c + ' repeats' : c; };
  I.S3 = function () { var ks = [0, 1, 2, R(0, 2), R(0, 2)].sort(function () { return Math.random() - .5; }), cs = cardsOf(ks);
    return { kind: 'sort', act: true, say: 'Put each number in its pile.', bins: KIND.slice(), places: PL3, cards: cs, n: cs.map(function (c) { return c[1]; }).join(''), short: 'sort ' + cs.map(function (c) { return c[0]; }).join(', '),
      why: KIND.map(function (b, j) { var m = cs.filter(function (c) { return c[1] === j; }); return m.length ? b + ': <b>' + m.map(function (c) { return c[0]; }).join(', ') + '</b>' : ''; }).filter(Boolean).join('. ') + '.' }; };
  I.S2 = function () { var ks = [0, 1, 2, 2, R(0, 2)].sort(function () { return Math.random() - .5; }), cs = cardsOf(ks).map(function (c) { return [c[0], c[1] === 2 ? 1 : 0]; });
    return { kind: 'sort', act: true, say: 'Rational or irrational? Sort them.', bins: ['Rational', 'Irrational'], places: PL2, cards: cs, n: cs.map(function (c) { return c[1]; }).join(''), short: 'sort2 ' + cs.map(function (c) { return c[0]; }).join(', '),
      why: 'Rational (a fraction): <b>' + cs.filter(function (c) { return !c[1]; }).map(function (c) { return c[0]; }).join(', ') + '</b>. Irrational: <b>' + cs.filter(function (c) { return c[1]; }).map(function (c) { return c[0]; }).join(', ') + '</b>.' }; };
  I.F = function (want) { var ni = R(1, 3), ks = []; for (var i = 0; i < 5; i++) ks.push(i < ni ? 2 : R(0, 1)); var cs = cardsOf(ks.sort(function () { return Math.random() - .5; })),
      hit = cs.filter(function (c) { return want === 'irr' ? c[1] === 2 : c[1] !== 2; }).map(function (c) { return c[0]; });
    return { kind: 'findall', sceneHtml: function () { return pilesOn(cs.map(function (c) { return c[0]; }), ['Rational', 'Irrational']); }, cards: cs.map(function (c) { return c[0]; }), find: hit, say: want === 'irr' ? 'Tap every irrational number.' : 'Tap every rational number.', short: (want === 'irr' ? 'irr ' : 'rat ') + cs.map(function (c) { return c[0]; }).join(','),
      why: (want === 'irr' ? 'Irrational: <b>' : 'Rational: <b>') + hit.join(', ') + '</b>. ' + cs.map(function (c) { return reason(c[0], c[1]); }).filter(function (t, i) { return /=|repeats/.test(t); }).join('. ') }; };
  /* kinds from a bag: every three draws hold each kind once, and the order changes (MISTAKES 3d: no slot always the same answer) */
  var bagK = [], kb = function () { if (!bagK.length) bagK = [0, 1, 2].sort(function () { return Math.random() - .5; }); return bagK.pop(); };
  /* M8-FIX2 (TEACH-PRACTICE-DEEPEN 1b): The Sky Bridges follows, so a short try of 6 (5 on the table), then the check */
  var LEVELS = [
    { name: 'Level 1: fraction or not', n: 2, gen: function (k) { return [I.S3, I.frac][k](); } },
    { name: 'Level 2: roots and π', n: 2, gen: function (k) { return [function () { return I.F('irr'); }, I.S2][k](); } },
    { name: 'Level 3: sort them all', n: 2, gen: function (k) { return [function () { return I.F('rat'); }, I.S3][k](); } }
  ];
  var checkSet = function () { return [I.S3(), I.F('irr'), I.F('rat'), I.count(), I.frac(1), I.S3()]; };   /* the check's tape is in tenths: he finds the parts himself */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The tape measure', run: function (sc) {
    /* FIX-REAL9: the two lengths are measured on the picture: the table ends right on the 5/2 mark; the tile's slant, swung down, lands between marks */
    PV.show(sc, STAGE.say('A number that <em>never ends</em>!') + '<div class="scene"><div style="position:relative"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div id="hk9">' +
      onTable(TP({ a: 0, b: 2.6, lab: 1, sub: 0.1, tile: 1, marks: [{ v: 2.5, t: 'table: 5/2 m', hi: 1 }], aria: 'the tape on the table; the table ends right on 2.5, 5/2 metres; a 1 metre tile lies on it' })) + '</div></div><div class="side">' +
      '<p>Shmuli and Eli measure the table.</p><p>It ends right on a mark: 2.5 m = <b>5/2</b>.</p><p id="hk9b" style="opacity:.25">The slant of a 1 m tile lands <b>between</b> marks: √2 m.</p></div></div>');
    setTimeout(function () { var a = document.getElementById('hk9'), b = document.getElementById('hk9b'); if (!a || !b) return;
      a.innerHTML = onTable(TP({ a: 0, b: 2.6, lab: 1, sub: 0.1, tile: 2, marks: [{ v: 2.5, t: 'table: 5/2 m', c: '#2e7a3c', hi: 1 }, { v: Math.SQRT2, t: '√2 = 1.414...', side: 1 }], aria: 'the slant of the 1 metre tile swung down onto the tape lands between 1.4 and 1.5: √2' })); b.style.opacity = 1; b.style.transition = 'opacity .4s'; STAGE.tone([[520, .06, .1, 'triangle'], [780, .06, .12, 'triangle']]); }, 2200);
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The tape measure', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What does √2 do?', show: Bs('√2 = 1.41421356...'), sceneHtml: function () { return onTable(TP({ a: 1.41, b: 1.42, lab: 0.01, sub: 0.001, dp: 2, marks: [{ v: Math.SQRT2, t: 'Zoom in: √2 is still between marks' }], aria: 'the tape zoomed in from 1.41 to 1.42; √2 falls between two marks' })); }, opts: ['It ends after 8 digits', 'It repeats the 41 over and over, forever', 'It never ends and never repeats'], right: 2, n: 'never ends, never repeats',
      why: 'The digits of √2 go on with no pattern. It <b>never ends and never repeats</b>.', pay: 'It goes on!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 9, max: 2, say: 'Warm-up! What is the square root?', show: Bs('√81 = ' + Q), short: '√81', why: '9 × 9 = 81. <b>9</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.75, max: 3, dec: true, say: 'Warm-up! As a decimal. Use the point.', show: Bs('3 ÷ 4 = ' + Q), short: '3 ÷ 4', why: '3 ÷ 4 = <b>0.75</b>.' }, 'learn', PV.go);
  } });
  /* M8-FIX2 (TEACH-PRACTICE-DEEPEN 1b): each way is shown, then done together at once, on the scene where it can be */
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: rational', run: function (sc) {
    wk(sc, 'Rational: <em>a fraction</em> of whole numbers.', [Bs('3/4'), Bs('−2 = −2/1'), Bs('0.5 = 1/2')],
      ['3 over 4: rational.', '−2 is −2 over 1: rational. A minus number is not whole.', 'A decimal that ends is a fraction too.'], 'Rational: it can be a fraction. Whole numbers are 0, 1, 2, 3 ...',
      [TP({ a: -2, b: 2, lab: 1, sub: 0.25, marks: [{ v: 0.75, t: '3/4' }], aria: 'a tape from −2 to 2 in quarters; 3/4 lands on a mark' }),
       TP({ a: -2, b: 2, lab: 1, sub: 0.25, marks: [{ v: 0.75, t: '3/4', c: '#8a6a1a' }, { v: -2, t: '−2', low: 1 }] }),
       TP({ a: -2, b: 2, lab: 1, sub: 0.25, marks: [{ v: 0.75, t: '3/4', c: '#8a6a1a' }, { v: -2, t: '−2', c: '#8a6a1a', low: 1 }, { v: 0.5, t: '0.5 = 1/2', hi: 1 }] })]);
  } });
  S.push({ id: 'teach7', sec: 'learn', label: 'Learn: a decimal as a fraction', run: function (sc) {
    wk(sc, 'Write a decimal as a <em>fraction</em>.', [Bs('0.375 = ' + Q + '/8'), Bs('0.375 × 8 = 3'), Bs('0.375 = 3/8')],
      ['The bottom is 8. What goes on top?', 'Times the decimal by the bottom: 3.', 'So 0.375 is 3 over 8. Check: 3 ÷ 8 = 0.375.'], 'Top = the decimal × the bottom.',
      [TP({ a: 0, b: 1, lab: 1, cut: [8, 0], marks: [{ v: 0.375, t: '0.375' }], aria: '1 metre of tape cut into 8 parts; 0.375 is marked' }),
       TP({ a: 0, b: 1, lab: 1, cut: [8, 3], marks: [{ v: 0.375, t: '3 parts of 8' }] }),
       TP({ a: 0, b: 1, lab: 1, cut: [8, 3], marks: [{ v: 0.375, t: '0.375 = 3/8' }] })]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times it up to a whole number.', false]; PV.ask(sc, I.frac(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: repeats', run: function (sc) {
    wk(sc, 'A decimal that <em>repeats</em> is rational.', [Bs('1 ÷ 3 = 0.333...'), Bs('0.333... = 1/3'), Bs('0.1818... = 2/11')],
      ['1 ÷ 3 never ends.', 'But the 3 repeats. It is 1/3.', 'A repeating pattern means a fraction.'], 'Ends or repeats: rational.',
      [TP({ a: 0, b: 1, lab: 1, sub: 0.1, marks: [{ v: 1 / 3, t: '0.333...: between 0.3 and 0.4' }], aria: '1 metre in tenths; 0.333 falls between two marks' }),
       TP({ a: 0, b: 1, lab: 1, cut: [3, 1], marks: [{ v: 1 / 3, t: 'Cut in 3: right on 1/3!' }] }),
       TP({ a: 0, b: 1, lab: 1, cut: [11, 2], marks: [{ v: 2 / 11, t: '0.1818... = 2/11' }] })]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Can it be a fraction? Does it repeat?', true]; PV.ask(sc, I.name(1), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: irrational', run: function (sc) {
    wk(sc, 'Irrational: it <em>can\'t</em> be a fraction.', [Bs('√2 = 1.41421356...'), Bs('π = 3.14159265...'), Bs('2π, 3π: no end, no pattern')],
      ['The slant across a square tile, 1 by 1.', 'π, round a circle. 3.14 is only close.', 'They never end and never repeat. 2π and 3π too.'], 'No end and no pattern: irrational.',
      [TP({ a: 0, b: 2.6, lab: 1, sub: 0.1, tile: 2, marks: [{ v: Math.SQRT2, t: '√2 = 1.414...', side: 1 }], aria: 'the slant of a 1 metre tile swung down onto the tape lands at √2' }),
       TP({ a: 0, b: 3.4, lab: 1, sub: 0.1, wheel: 2, marks: [{ v: Math.PI, t: 'π = 3.14159...' }], aria: 'a wheel 1 metre across rolled once goes π metres' }),
       TP({ a: 1.41, b: 1.42, lab: 0.01, sub: 0.001, dp: 3, marks: [{ v: Math.SQRT2, t: 'Zoom in: √2 still falls between marks' }], aria: 'zoomed in from 1.41 to 1.42: √2 falls between two marks' })]);
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: square roots', run: function (sc) {
    wk(sc, '√ of a <em>perfect square</em> is whole.', [Bs('√49 = 7'), Bs('√50 = 7.0710678...'), Bs('√50: irrational')],
      ['49 = 7 × 7. Whole.', '50 is not a perfect square.', 'So √50 is irrational.'], 'Perfect square: whole. Not: irrational.',
      [TILES(49), TILES(50), TP({ a: 7, b: 7.1, lab: 0.1, sub: 0.01, dp: 1, marks: [{ v: Math.sqrt(50), t: '√50 = 7.0710678...' }], aria: 'the tape from 7 to 7.1: √50 falls between the marks' })]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Is 50 a perfect square?', true];
    PV.ask(sc, { kind: 'who', say: '√50. Rational or not?', show: Bs('√50'), sceneHtml: function () { return onTable(TILES(50)); },
      opts: [{ name: 'Tzvi', say: 'Rational. √50 = 25.', pic: PIC.tzvi }, { name: 'Yehuda', say: 'Irrational. 50 is not a perfect square.', pic: PIC.yehuda }, { name: 'Avrumi', say: 'Rational. 50 is a whole number.', pic: PIC.avrumi }], right: 1,
      why: '7 × 7 = 49 and 8 × 8 = 64. No whole number makes 50: <b>irrational</b>.', pay: 'Yehuda is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Perfect square, or not?', true]; PV.ask(sc, I.irr(), 'learn', PV.go); } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: three kinds', run: function (sc) {
    var KS = [['0', '√9', '12/4'], ['−5', '3/4', '0.666...'], ['√2', 'π']], pileK = function (n) { return '<div style="position:absolute;inset:0">' + KIND.map(function (b, j) { var p = PL3[j]; return '<div class="sobin pv-onbin" style="cursor:default;left:' + p.x + '%;top:' + p.y + '%;width:' + p.w + '%;min-height:' + p.h + '%"><b>' + b + '</b><span>' + (j < n ? KS[j].map(function (c) { return '<span class="sochip" style="cursor:default">' + c + '</span>'; }).join('') : '') + '</span></div>'; }).join('') + '</div>'; };
    wk(sc, 'Three kinds: <em>whole</em>, <em>rational</em>, <em>irrational</em>.', [Bs('0, 1, 2, √9, 12/4'), Bs('−5, 3/4, 0.25, 0.666...'), Bs('√2, √10, π')],
      ['Whole numbers: 0, 1, 2 ... (12/4 = 3).', 'Other rational numbers.', 'Irrational: never a fraction.'], 'Every number fits one kind.', []);
    var k5 = -1; watch(function (on) { if (on !== k5) { k5 = on; var el = document.getElementById('pvspots'); if (el) el.innerHTML = pileK(on); } }, 3);
  } });
  S.push({ id: 'teach6', sec: 'learn', label: 'Watch me: the piles', run: function (sc) {
    PV.playDemo(sc, 'Put each number in its pile.', { kind: 'sort', act: true, bins: KIND.slice(), places: PL3, cards: [['√49', 0], ['0.333...', 1], ['√50', 2]], n: '012', short: 'demo sort', why: '' }, [
      { line: '√49: 7 × 7 = 49. So √49 = 7, a whole number.', sel: ['[data-so="0"]', '[data-sb="0"]'], wait: 2000 },
      { line: '0.333... repeats. It is 1/3: rational, not whole.', sel: ['[data-so="1"]', '[data-sb="1"]'], wait: 2000 },
      { line: '50 is not a perfect square. √50 never ends or repeats: irrational.', sel: ['[data-so="2"]', '[data-sb="2"]'], wait: 2200 },
      { line: 'Ask: whole? A fraction? Neither: irrational.', wait: 2200 }]);
  } });
  S.push({ id: 'weS', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Whole? A fraction? Neither is irrational.', true]; PV.ask(sc, I.S3(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Try it', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* no big moment, What went wrong or mixed review: the Sky Bridges does the practice, the mistakes and the mixing (1b) */
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'A fraction? <em>Rational</em>. Never? <em>Irrational</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your lengths', home: 'Find √2 on a calculator. Does it end?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, work: true }, photos: [[PIC.scene, PIC.alt]], game: { game: 'sky-bridges', skill: 'MATH.NUM.L09.01' }, id: 'g8-real9', skill: 'I can tell a rational number from an irrational one.', builds: 'Level 8: square roots and cube roots', grower: { label: 'Lengths', slots: 40 }, screens: S }); });
})();
