/* v2/app/g8-math/est9.js: Level 8 Math, estimate a square root between two whole numbers (MATH.NUM.L09.03 on the map; 8.NS.A.2, Pre-Algebra ch. 9).
   I can tell which two whole numbers a square root sits between, and which one it is nearer. Builds on g8-math root9 (square roots).
   Story (scene mode, HoS 2026-12-20): Reb Yehuda tiles square floors in the new hall. A square floor of n tiles has a side of √n tiles.
   The hall's bare floor, seen from above, stays on every screen. He lays the tiles himself: with n tiles he taps a corner to lay the
   biggest square that fits (k × k), so he SEES that k² ≤ n < (k + 1)²: the side √n is between k and k + 1. Then he looks at the tiles
   left over and the tiles still missing for the next square, and taps the square n is nearer to. To a tenth: he taps tenths on a line
   from k to k + 1, and each tap shows that tenth times itself, until he finds the one nearest n.
   Kinds: own acts on the floor (it.draw: 'sqfit' lay the biggest square, 'sqnear' tap the nearer square, 'tenth' the tenth line),
   pad (the whole number below or above), pick (the pair, the nearest tenth), who.
   Two-right test (PROMPT-V6 section 4): n is never a perfect square, so only one square fits; 'nearest' is never a tie (n is a whole
   number, and the halfway point k² + k + ½ is not); the tenth line's nearest tenth is never within 0.05 of a tie (checked from the
   item by docs/v2-all/program/l8-checks/chkl8d.js).
   Mistake met head-on: halving (√50 between 24 and 26). Big moment: five square floors.
   Who's right? turn: Tzvi (root9 Binyamin, real9 Yehuda; rep9 Dovid, pyth9 Avrumi). Oops: Avrumi. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/m2-site-floor-top.webp', alt: 'The bare concrete floor of the new hall seen from above',
    site: '/pics/m2-site-bg.webp', siteAlt: 'A sunny building site beside a brick shul: the first walls of a new hall, bricks, boards and a cement mixer',
    done: '/pics/m2-site-hall-done.webp', doneAlt: 'The new hall finished, with a tiled entrance, and men and boys at the door in the evening light',
    tzvi: '/pics/core-c45-cast-tzvi.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var TILE = '/pics/m2-cut-floor-tile.webp';
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  /* n between k² and (k+1)², never a square itself */
  var nsq = function (lo, hi) { var k = R(lo, hi), n = R(k * k + 1, (k + 1) * (k + 1) - 1); return { n: n, k: k, near: n - k * k < (k + 1) * (k + 1) - n ? k : k + 1 }; };
  var pr = function (a) { return a + ' and ' + (a + 1); };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };

  /* ---- the floor: G × G places in the box [10, 10, 90, 90] of the picture; r × r tiles laid from the top left ---- */
  var floor = function (o) {   /* o = { G, r, ring: show the next square's missing places, tap: places can be tapped, pick: tap the square or the ring, lab } */
    var G = o.G, c = 80 / G, h = '', at = function (i, j, w) { return 'left:' + (10 + j * c) + '%;top:' + (10 + i * c) + '%;width:' + (w || c) + '%;height:' + (w || c) + '%'; };
    h += '<div style="position:absolute;' + at(0, 0, 80) + ';border:2px dashed rgba(255,255,255,.55);border-radius:4px;pointer-events:none"></div>';
    for (var i = 0; i < o.r; i++) for (var j = 0; j < o.r; j++) h += '<img src="' + TILE + '" alt="" style="position:absolute;' + at(i, j) + ';pointer-events:none">';
    if (o.ring) { var put = 0; for (var q = 0; q <= o.r; q++) { [[o.r, q], [q, o.r]].forEach(function (p, z) { if (z && q === o.r) return;
      h += put++ < (o.extra || 0) ? '<img src="' + TILE + '" alt="" style="position:absolute;' + at(p[0], p[1]) + ';pointer-events:none;outline:3px solid #ffd23f;outline-offset:-3px">'   /* a left-over tile, laid toward the next square */
        : '<div style="position:absolute;' + at(p[0], p[1]) + ';box-sizing:border-box;border:3px dashed #ffd23f;background:rgba(255,210,63,.18);pointer-events:none"></div>'; }); } }
    if (o.lab) h += '<div style="position:absolute;left:10%;top:' + (10 + Math.max(o.r + (o.ring ? 1 : 0), 1) * c + 1) + '%;font-weight:900;font-size:clamp(14px,2.2vw,22px);line-height:1.1;color:#fff;text-shadow:0 0 4px #2a1a08,0 0 2px #2a1a08">' + o.lab + '</div>';
    if (o.tap) for (var a = 0; a < G; a++) for (var b = 0; b < G; b++) h += '<button data-sq="' + a + ',' + b + '" aria-label="corner ' + (Math.max(a, b) + 1) + '" style="position:absolute;' + at(a, b) + ';background:transparent;border:0;padding:0;cursor:pointer"></button>';
    if (o.pick) { h += '<button data-pk="small" aria-label="the ' + o.r + ' by ' + o.r + ' square" style="position:absolute;' + at(0, 0, o.r * c) + ';background:transparent;border:0;cursor:pointer;border-radius:6px"></button>';
      h += '<button data-pk="big" aria-label="the ' + (o.r + 1) + ' by ' + (o.r + 1) + ' square" style="position:absolute;' + at(0, o.r) + ';height:' + ((o.r + 1) * c) + '%;background:transparent;border:0;cursor:pointer"></button>' +
        '<button data-pk="big" aria-label="the ' + (o.r + 1) + ' by ' + (o.r + 1) + ' square" style="position:absolute;' + at(o.r, 0) + ';width:' + (o.r * c) + '%;background:transparent;border:0;cursor:pointer"></button>'; }
    var host = $('#pvspots'); if (host) host.innerHTML = h;
  };
  var sizeG = function (k) { return Math.max(6, Math.min(11, k + 2)); };

  /* lay the biggest square: n tiles, tap a corner (r = the bigger of row and column), the floor shows r × r; Check */
  var sqfit = function (o) {
    var it = { kind: 'sqfit', act: true, drawn: 1, tiles: o.n, k: o.k, ans: o.k, say: o.say || 'Lay the biggest square floor you can.', show: tell(o.n + ' tiles. Tap a corner on the floor.') + (o.show || ''),
      short: 'square ' + o.n, n: o.k + ' × ' + o.k, pay: o.pay || ('√' + o.n + ' is between ' + pr(o.k) + '!'), who: o.who,
      why: o.k + ' × ' + o.k + ' = ' + o.k * o.k + ' fits. ' + (o.k + 1) + ' × ' + (o.k + 1) + ' = ' + (o.k + 1) * (o.k + 1) + ' is too many. So √' + o.n + ' is between <b>' + pr(o.k) + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var r = 0, G = sizeG(o.k);
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="sqk">Check</button></div>');
      var line = function () { if (!r) return 'Tap a corner.'; if (quiet) return r + ' × ' + r; var t = r * r; return r + ' × ' + r + ' = ' + t + (t <= o.n ? '. ' + (o.n - t) + ' left over.' : '. You only have ' + o.n + '!'); };
      var draw = function () { floor({ G: G, r: r, tap: true, lab: r ? r + ' × ' + r : '' }); $('#rl').textContent = line(); if ($('#pvsc')) $('#pvsc').classList.add('asking');
        $$('[data-sq]').forEach(function (b) { b.onclick = function () { var p = b.dataset.sq.split(',').map(Number); r = Math.max(p[0], p[1]) + 1; STAGE.tone([[300 + r * 40, .05, .08, 'triangle']]); draw(); }; }); };
      $('#sqk').onclick = function () { if (!r) { PV.info('Tap a corner on the floor first.'); return; } finish(r === o.k, r + ' × ' + r, $('#sqk'), it.why); };
      draw(); };
    it.auto = function (wrong) { var r = wrong ? o.k + 1 : o.k; $('[data-sq="' + (r - 1) + ',' + (r - 1) + '"]').click(); setTimeout(function () { $('#sqk').click(); }, 40); };
    return it;
  };
  /* which square is n nearer? the k × k square is laid, the next square's missing places are marked; he taps one of the two */
  var sqnear = function (o) { var a = o.n - o.k * o.k, b = (o.k + 1) * (o.k + 1) - o.n;
    var it = { kind: 'sqnear', act: true, drawn: 1, tiles: o.n, k: o.k, ans: o.near, say: o.say || 'Which square is ' + o.n + ' nearer?', show: tell(o.n + ' tiles. Tap the nearer square.') + (o.show || ''),
      short: 'nearer ' + o.n, n: 'nearer ' + o.near, pay: '√' + o.n + ' is nearer ' + o.near + '!',
      why: o.n + ' is ' + a + ' more than ' + o.k * o.k + ', and ' + b + ' less than ' + (o.k + 1) * (o.k + 1) + '. Nearer ' + (a < b ? o.k * o.k : (o.k + 1) * (o.k + 1)) + ', so √' + o.n + ' is nearer <b>' + o.near + '</b>.' };
    it.draw = function (sc, head, finish, quiet) {
      PV.show(sc, head + STAGE.say(it.say) + it.show + (quiet ? '' : Bs(o.k * o.k + ' < ' + o.n + ' < ' + (o.k + 1) * (o.k + 1))) + '<div class="runline" id="rl">' + (quiet ? '' : a + (a === 1 ? ' tile' : ' tiles') + ' left over. ' + b + (b === 1 ? ' place' : ' places') + ' still empty.') + '</div>');
      floor({ G: sizeG(o.k), r: o.k, ring: true, extra: a, pick: true, lab: o.k + ' × ' + o.k + ' = ' + o.k * o.k + ' · ' + (o.k + 1) + ' × ' + (o.k + 1) + ' = ' + (o.k + 1) * (o.k + 1) }); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      $$('[data-pk]').forEach(function (b2) { b2.onclick = function () { var v = b2.dataset.pk === 'small' ? o.k : o.k + 1; finish(v === o.near, v, b2, it.why); }; }); };
    it.auto = function (wrong) { var small = (o.near === o.k) !== !!wrong; $('[data-pk="' + (small ? 'small' : 'big') + '"]').click(); };
    return it;
  };
  /* to a tenth: a line from k to k + 1 in tenths; each tap shows that tenth times itself; Check */
  var tenth = function (o) { var t = o.t;
    var it = { kind: 'tenth', act: true, drawn: 1, tiles: o.n, k: o.k, ans: t, say: o.say || 'Find √' + o.n + ' to a tenth.', show: tell('Tap a tenth. Get as near ' + o.n + ' as you can.'),
      short: 'tenth √' + o.n, n: t.toFixed(1), pay: '√' + o.n + ' ≈ ' + t.toFixed(1) + '!',
      why: t.toFixed(1) + ' × ' + t.toFixed(1) + ' = ' + (t * t).toFixed(2) + '. That is the nearest to ' + o.n + ': <b>' + t.toFixed(1) + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var v = null;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="rline" id="tnl"></div><div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="tnk">Check</button></div>');
      var draw = function () { var h = '<div class="rbar"></div>';
        for (var i = 0; i <= 10; i++) { var x = Math.round((o.k + i / 10) * 10) / 10, end = i === 0 || i === 10;
          h += '<button class="rt' + (end ? ' rend' : '') + '" style="left:' + i * 10 + '%" data-tn="' + x + '" aria-label="' + x + '"><i></i><b' + (end ? '' : ' style="font-size:13px"') + '>' + (end ? x : x.toFixed(1).slice(-2)) + '</b></button>'; }
        if (v !== null) h += '<div class="rdot" style="left:' + Math.round((v - o.k) * 100) + '%"><span>' + v.toFixed(1) + '</span></div>';
        $('#tnl').innerHTML = h; floor({ G: sizeG(o.k), r: o.k, lab: '√' + o.n + ': between ' + pr(o.k) });
        $('#rl').innerHTML = v === null ? 'Tap a tenth on the line.' : quiet ? v.toFixed(1) : v.toFixed(1) + ' × ' + v.toFixed(1) + ' = ' + (v * v).toFixed(2) + (v * v > o.n ? ': over ' : ': under ') + o.n + '.';
        $$('[data-tn]').forEach(function (b) { b.onclick = function () { v = +b.dataset.tn; STAGE.tone([[400 + (v - o.k) * 400, .05, .08, 'sine']]); draw(); }; }); };
      $('#tnk').onclick = function () { if (v === null) { PV.info('Tap a tenth on the line first.'); return; } finish(Math.abs(v - t) < 1e-9, v.toFixed(1), $('#tnk'), it.why); };
      draw(); };
    it.auto = function (wrong) { var v = Math.round((t + (wrong ? (t - o.k < 0.5 ? 0.2 : -0.2) : 0)) * 10) / 10; $('[data-tn="' + v + '"]').click(); setTimeout(function () { $('#tnk').click(); }, 40); };
    return it;
  };
  /* a root whose nearest tenth is clear (not within 0.08 of a tie) */
  var tenthN = function () { var o, t; do { o = nsq(2, 9); t = Math.round(Math.sqrt(o.n) * 10) / 10; } while (Math.abs(Math.sqrt(o.n) * 10 % 1 - 0.5) < 0.08 || t === o.k || t === o.k + 1); o.t = t; return o; };
  var I = {
    /* he lays the biggest square of n tiles */
    fit: function () { var o = nsq(3, 9); return sqfit(o); },
    /* he taps the square n is nearer */
    near: function () { var o = nsq(3, 9); return sqnear(o); },
    /* the tenth line */
    tenth: function () { return tenth(tenthN()); },
    /* the whole number below (or above), written */
    low: function () { var o = nsq(2, 13), up = kb(2, 'lo');
      return { kind: 'pad', n: up ? o.k + 1 : o.k, max: 2, say: 'Which whole number goes in the box?', show: Bs(up ? o.k + ' < √' + o.n + ' < ' + Q : Q + ' < √' + o.n + ' < ' + (o.k + 1)), short: '√' + o.n + (up ? ' above' : ' below'),
        why: o.k * o.k + ' < ' + o.n + ' < ' + (o.k + 1) * (o.k + 1) + '. So ' + o.k + ' < √' + o.n + ' < ' + (o.k + 1) + ': <b>' + (up ? o.k + 1 : o.k) + '</b>.' }; },
    /* which two? the right pair, the pair below or above, or the halving slip */
    pair: function () { var o = nsq(3, 13), h = Math.floor(o.n / 2), slips = [pr(o.k - 1), pr(o.k + 1), (h - 1) + ' and ' + (h + 1)].filter(function (s) { return s !== pr(o.k); }).sort(function () { return Math.random() - .5; }).slice(0, 2);
      return G4.shuf({ kind: 'pick', say: 'Which two whole numbers is it between?', show: Bs('√' + o.n), opts: [pr(o.k)].concat(slips), right: 0, n: pr(o.k), short: 'pair √' + o.n,
        why: o.k + ' × ' + o.k + ' = ' + o.k * o.k + ' and ' + (o.k + 1) + ' × ' + (o.k + 1) + ' = ' + (o.k + 1) * (o.k + 1) + '. ' + o.n + ' is between: <b>' + pr(o.k) + '</b>.' }); },
    /* the nearest whole number, written */
    nearPad: function () { var o = nsq(2, 12), a = o.n - o.k * o.k, b = (o.k + 1) * (o.k + 1) - o.n;
      return { kind: 'pad', n: o.near, max: 2, say: 'Which whole number is it nearest?', show: Bs('√' + o.n + ' ≈ ' + Q), short: 'nearest √' + o.n,
        why: o.n + ' is ' + a + ' from ' + o.k * o.k + ' and ' + b + ' from ' + (o.k + 1) * (o.k + 1) + '. Nearer ' + (a < b ? o.k * o.k : (o.k + 1) * (o.k + 1)) + ': <b>' + o.near + '</b>.' }; }
  };
  /* the short try (a game level follows): lay it, then nearer, then the tenth */
  var LEVELS = [
    { name: 'The biggest square', n: 2, gen: function (k) { return [I.fit, I.fit][k](); } },
    { name: 'Which is nearer?', n: 2, gen: function (k) { return [I.near, I.fit][k](); } },
    { name: 'To a tenth', n: 2, gen: function (k) { return [I.tenth, I.near][k](); } }
  ];
  var checkSet = function () { return [I.fit(), I.pair(), I.near(), I.low(), I.tenth(), I.nearPad()]; };
  /* "I do" on the floor: each step { line, r, ring, lab } shows, one after another */
  var demo = function (sc, title, G, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; floor({ G: G, r: 0 });
    var step = function () { if (k >= steps.length) { PV.next('Next', function () { PV.go(); }); return; } var o = steps[k++]; floor({ G: G, r: o.r, ring: o.ring, extra: o.extra, lab: o.lab });
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1700); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Square floors', run: function (sc) {
    PV.show(sc, STAGE.say('Tile <em>square floors</em> with Reb Yehuda!') + '<p class="hline">A room gets a square floor of tiles.</p><p class="hline">50 tiles. How long is a side?</p>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Square floors', run: function (sc) {
    PV.ask(sc, sqfit({ n: 50, k: 7, say: 'Lay the biggest square floor you can.', pay: 'A bit more than 7 a side!' }), 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, max: 2, say: 'Warm-up! What is the square root?', show: Bs('√144 = ' + Q), short: '√144', why: '12 × 12 = 144: <b>12</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 81, max: 2, say: 'Warm-up! What is it?', show: Bs('9² = ' + Q), short: '9²', why: '9 × 9 = <b>81</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: between two', run: function (sc) {
    demo(sc, 'Find the <em>square numbers</em> below and above.', 9, [
      { line: '50 tiles. Lay the biggest square.', r: 0 },
      { line: '7 × 7 = 49 tiles. It fits!', r: 7, lab: '7 × 7 = 49' },
      { line: '8 × 8 needs 64. Too many.', r: 7, ring: true, lab: '8 × 8 = 64' },
      { line: 'So the side √50 is between 7 and 8.', r: 7, ring: true, lab: '7 < √50 < 8' }]);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: which is nearer?', run: function (sc) {
    demo(sc, 'Which square is <em>nearer</em>?', 9, [
      { line: '50 is 1 more than 49.', r: 7, ring: true, extra: 1, lab: '50 − 49 = 1' },
      { line: '50 is 14 less than 64.', r: 7, ring: true, extra: 1, lab: '64 − 50 = 14' },
      { line: '49 is nearer. So √50 is nearer 7.', r: 7, ring: true, extra: 1, lab: '√50 is nearer 7' }]);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: to a tenth', run: function (sc) {
    G4.worked(sc, 'Get closer: try a <em>tenth</em>.', [Bs('√20: between 4 and 5'), Bs('4.5 × 4.5 = 20.25'), Bs('4.4 × 4.4 = 19.36'), Bs('√20 ≈ 4.5')],
      ['16 < 20 < 25.', '4.5 makes 20.25. Just 0.25 over.', '4.4 makes 19.36. 0.64 under: further.', 'So √20 is about 4.5.'], 'Times the tenth by itself to check.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Try a corner. Is it too many?', false]; PV.ask(sc, I.fit(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Times itself, not half.', true];
    PV.ask(sc, { kind: 'who', say: '√30 is between which two? Who\'s right?', show: Bs('√30'),
      opts: [{ name: 'Yehuda', say: '15 and 16. Half of 30 is 15.', pic: PIC.yehuda }, { name: 'Dovid', say: '6 and 7. 6 × 6 = 36 is close.', pic: PIC.dovid }, { name: 'Tzvi', say: '5 and 6. 25 < 30 < 36.', pic: PIC.tzvi }], right: 2,
      why: '5 × 5 = 25 and 6 × 6 = 36: <b>5 and 6</b>. Yehuda halved it. 36 is past 30, so Dovid is too high.', pay: 'Tzvi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Left over, or still empty: which is less?', true]; PV.ask(sc, I.near(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Over or under? Move a tenth.', true]; PV.ask(sc, I.tenth(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five rooms: lay the biggest square, then the nearest whole tile */
  var ROOMS = [[30, 5], [60, 7], [90, 9], [22, 4], [70, 8]], bi = 0, bst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five square floors', run: function bigRun(sc) {
    var o = ROOMS[bi], n = o[0], k = o[1], near = n - k * k < (k + 1) * (k + 1) - n ? k : k + 1, hd = G4.bigHead(PIC.site, PIC.siteAlt, 'Five rooms. Five square floors.'); window.__big = { ask: true }; STAGE.item();
    if (!bst) { PV.ask(sc, sqfit({ n: n, k: k, say: 'Room ' + (bi + 1) + ': lay the biggest square.', who: 'Room ' + (bi + 1) }), 'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, sqnear({ n: n, k: k, near: near, say: 'Room ' + (bi + 1) + ': which square is nearer?' }),
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Room ' + (bi + 1) + ' (' + n + ' tiles)', slip: 'side about ' + near }); bi++; bst = 0; if (bi < ROOMS.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.avrumi, 'Avrumi', '√50 is between 24 and 26 ?'),
      opts: ['He halved 50. Find the squares: 49 and 64.', 'He should double 50 to 100 and use 10.', 'Nothing. 25 is half of 50, so it is right.'], right: 0, n: 'halved',
      why: '25 × 25 = 625, far past 50. A root times itself makes the number.', pay: 'Squares, not halves!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Fix it. Which number goes in the box?', show: Bs(Q + ' < √50 < 8'), short: 'fix', why: '49 < 50: <b>7</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.pair(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 4, max: 2, neg: true, say: 'What is the cube root?', show: Bs('∛64 = ' + Q), short: '∛64', why: '4 × 4 × 4 = 64: <b>4</b>.' },
      G4.shuf({ kind: 'pick', say: 'What kind of number is it?', show: Bs('√36'), opts: ['A whole number', 'Rational, not whole', 'Irrational'], right: 0, n: 'whole', short: '√36 kind', why: '√36 = 6: <b>a whole number</b>.' }),
      { kind: 'pad', n: 3, max: 2, neg: true, say: 'What is the slope?', show: Bs('(1, 2) and (3, 8)'), short: 'slope', why: '(8 − 2) ÷ (3 − 1) = 6 ÷ 2 = <b>3</b>.' },
      { kind: 'pad', n: 5, max: 2, neg: true, say: 'Solve. What is x?', show: Bs('3x + 4 = 19'), short: '3x + 4 = 19', why: '3x = 15. x = <b>5</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Find the <em>square numbers</em> below and above.', pic: PIC.done, alt: PIC.doneAlt, title: 'Your square floors', home: 'Find √40 without a calculator. Check it with one.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, tall: true,
    /* every tile he lays right stacks up along the floor's two sides */
    grows: { pieces: [TILE], size: 6, n: 24, at: (function () { var a = []; for (var i = 0; i < 12; i++) a.push([4.5, 5 + i * 8.2]); for (var j = 0; j < 12; j++) a.push([95.5, 5 + j * 8.2]); return a; })() } },
    game: { game: 'sky-bridges', skill: 'MATH.NUM.L09.03' }, shufPicks: true, id: 'g8-est9', skill: 'I can estimate a square root: between, nearest, to a tenth.', builds: 'Level 8: square roots and cube roots', grower: { label: 'Tiles laid', slots: 24 }, screens: S }); });
})();
