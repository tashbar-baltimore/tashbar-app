/* v2/app/g8-math/pyth9.js: Level 8 Math, the Pythagorean rule (MATH.GEO.L09.03 on the map; 8.G.B.7-8, Pre-Algebra ch. 9).
   I can find a missing side of a right triangle. Builds on g8-math root9 and est9 (square roots, and estimating them).
   Story (scene mode, HoS 2026-12-20): Reb Yehuda builds a brick wall in the yard of the new hall and leans his ladder on it. The
   ladder is the long side; the ground from the foot to the wall and the wall up to the top are the legs. He reads the tape: how
   long the ladder is, how high it reaches, how far out the foot stands; each tap moves the ladder in the picture. A sukkah corner
   (rope across marks at 3 and 4 ft) is a second story.
   Model (traditional, RULES 18): a² + b² = c². The long side (the hypotenuse) is across from the square corner. Find the long side:
   square the legs, add, take the square root (6² + 8² = 100, √100 = 10). Find a leg: square the long side, take away the leg's
   square, take the root (13² − 5² = 144, √144 = 12). Distance on a grid: run and rise are the legs.
   Kinds: ladder (it.draw: tap the tape for the long side, the height or the foot), pad (a square sum, a leg, the sukkah rope,
   a distance), pick (which is a right triangle, between which two), who.
   Two-right test (PROMPT-V6 section 4): the right-triangle pick shows one real triple and two with the long side 1 or 2 off (never
   a triple); the pair pick's sum of squares is never a perfect square; every key is worked from the drawn triangle or the
   words on the screen by docs/v2-all/program/l8-checks/chkl8d.js.
   Mistake met head-on: adding the legs (3 + 4 = 7). Shape (TEACH-PRACTICE-DEEPEN 1b): a game follows, so no big moment, oops or mixed review.
   Who's right? turn: Avrumi (est9 Tzvi, rep9 Dovid). */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/m2-site-bg.webp', alt: 'A sunny building site beside a brick shul: the first walls of a new hall, bricks, boards and a cement mixer',
    corner: '/pics/core-math-geo0501-today.webp', cornerAlt: 'Two boys hold a big metal carpenter square against the corner of a sukkah wall',
    done: '/pics/m2-site-hall-done.webp', doneAlt: 'The new hall finished, with a tiled entrance, and men and boys at the door in the evening light',
    avrumi: '/pics/core-c45-cast-avrumi.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var T = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29]];
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var trip = function (id) { var t = T[kb(T.length, id)]; return kb(2, id + 'f') ? [t[1], t[0], t[2]] : t.slice(); };
  /* a right triangle: legs a (across the bottom) and b (up), long side c. Unknown side shows '?'. Plain math model. */
  var tri = function (A, Bb, aria) { var s = 130 / Math.max(A, Bb), w = A * s, h = Bb * s, x0 = 30, y0 = 18 + h, lab = function (v) { return v === '?' ? '?' : String(v); };
    return '<svg width="' + (w + 90) + '" height="' + (h + 48) + '" viewBox="0 0 ' + (w + 90) + ' ' + (h + 48) + '" role="img" aria-label="a right triangle: legs ' + lab(aria[0]) + ' and ' + lab(aria[1]) + ', long side ' + lab(aria[2]) + '" style="display:block;margin:4px auto">' +
      '<polygon points="' + x0 + ',' + y0 + ' ' + (x0 + w) + ',' + y0 + ' ' + x0 + ',' + (y0 - h) + '" fill="#fbe9c6" stroke="#5a3a1a" stroke-width="3"/>' +
      '<polyline points="' + x0 + ',' + (y0 - 14) + ' ' + (x0 + 14) + ',' + (y0 - 14) + ' ' + (x0 + 14) + ',' + y0 + '" fill="none" stroke="#5a3a1a" stroke-width="2"/>' +
      '<text x="' + (x0 + w / 2) + '" y="' + (y0 + 26) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + (aria[0] === '?' ? '#e0452b' : '#2b2b2b') + '">' + lab(aria[0]) + '</text>' +
      '<text x="' + (x0 - 8) + '" y="' + (y0 - h / 2 + 8) + '" text-anchor="end" font-size="22" font-weight="700" fill="' + (aria[1] === '?' ? '#e0452b' : '#2b2b2b') + '">' + lab(aria[1]) + '</text>' +
      '<text x="' + (x0 + w / 2 + 14) + '" y="' + (y0 - h / 2 - 6) + '" font-size="22" font-weight="700" fill="' + (aria[2] === '?' ? '#e0452b' : '#2b2b2b') + '">' + lab(aria[2]) + '</text></svg>'; };
  var draw = function (t, miss) { var v = t.slice(); v[miss] = '?'; return tri(t[0], t[1], v); };
  /* ---- the yard (scene mode): a brick wall Reb Yehuda builds, and his ladder against it. Wall face at x 80 %W, ground at y 93 %H.
     U = %H per foot for this ladder (72 / (longest + 1)); the scene is 1100 × 619, so 1 %H = 619 / 1100 %W. ---- */
  var LADDER = '/pics/m2-cut-ladder.webp', BRICK = '/pics/m2-cut-brick.webp', ASP = 619 / 1100, XW = 80, YG = 93;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var yard = function (o) {   /* o = { a, b, c (feet; null = not shown), U, lab: [a, b, c] labels ('?' or a number or ''), ladder: true } */
    var h = '', U = o.U, lab = function (x, y, t, al) { return t === '' || t === null || t === undefined ? '' : '<div style="position:absolute;left:' + x + '%;top:' + y + '%;transform:translate(' + (al || '-50%') + ',-50%);font-weight:900;font-size:clamp(13px,2vw,21px);color:' + (t === '?' ? '#ffd23f' : '#fff') + ';text-shadow:0 0 4px #2a1a08,0 0 3px #2a1a08;white-space:nowrap">' + t + (typeof t === 'number' ? ' ft' : '') + '</div>'; };
    for (var r = 0; r < 16; r++) for (var q = 0; q < 2; q++) h += '<img src="' + BRICK + '" alt="" style="position:absolute;left:' + (XW - 0.4 + q * 5.6) + '%;top:' + (YG - (r + 1) * 4.9 - 2.2) + '%;width:5.6%;pointer-events:none">';
    if (o.a != null) { var xf = XW - o.a * U * ASP; h += '<div style="position:absolute;left:' + xf + '%;top:' + YG + '%;width:' + (XW - xf) + '%;border-top:4px dashed #ffd23f"></div>' + lab((xf + XW) / 2, YG + 3.5, o.lab[0]); }
    if (o.b != null) { var yt = YG - o.b * U; h += '<div style="position:absolute;left:' + (XW - 0.6) + '%;top:' + yt + '%;height:' + (YG - yt) + '%;border-left:4px dashed #ffd23f"></div>' + lab(XW + 11.8, (yt + YG) / 2, o.lab[1], '0%'); }   /* LOOK-M8: the height label right of the brick wall: on the left a steep ladder covered it (12 ft read 2 ft) */
    if (o.ladder && o.a != null && o.b != null) {   /* the picture's ladder runs corner to corner of its box at 24.7° from upright, 1059 px long */
      var len = Math.sqrt(o.a * o.a + o.b * o.b) * U, ang = Math.atan2(o.a, o.b) * 180 / Math.PI, s = len / 1059, cx = XW - o.a * U * ASP / 2, cy = YG - o.b * U / 2;
      h += '<img src="' + LADDER + '" alt="a ladder" style="position:absolute;left:' + cx + '%;top:' + cy + '%;height:' + 1024 * s + '%;width:' + 512 * s * ASP + '%;transform:translate(-50%,-50%) rotate(' + (ang - 24.7) + 'deg);pointer-events:none">' +
        lab(cx - 3, cy - 4, o.lab[2], '-100%'); }
    var host = $('#pvspots'); if (host) host.innerHTML = h; };
  /* the ladder act: mode 'long' (foot a, top b: tap the tape at the ladder's length), 'top' (foot a, ladder c: tap how high it
     reaches), 'foot' (top b, ladder c: tap how far out the foot is). The tape is a row of numbers; each tap moves the ladder. */
  var ladderAct = function (o) { var t = o.t, mode = o.mode, ans = mode === 'long' ? t[2] : mode === 'top' ? t[1] : t[0], N = mode === 'long' ? t[0] + t[1] - 1 : t[2] - 1, U = 72 / (t[2] + 1);
    var story = o.story || (mode === 'long' ? 'The foot is ' + t[0] + ' ft out. The top is ' + t[1] + ' ft up.' : mode === 'top' ? 'A ' + t[2] + ' ft ladder. Its foot is ' + t[0] + ' ft out.' : 'A ' + t[2] + ' ft ladder. Its top is ' + t[1] + ' ft up.');
    var it = { kind: 'ladder', act: true, drawn: 1, mode: mode, t: t.slice(), ans: ans, who: o.who, say: o.say || (mode === 'long' ? 'How long is the ladder?' : mode === 'top' ? 'How high does it reach?' : 'How far out is the foot?'),
      show: tell(story), short: mode + ' ' + t.join(','), n: ans + ' ft', pay: o.pay || (ans + ' ft!'),
      why: mode === 'long' ? t[0] + '² + ' + t[1] + '² = ' + t[0] * t[0] + ' + ' + t[1] * t[1] + ' = ' + t[2] * t[2] + '. √' + t[2] * t[2] + ' = <b>' + t[2] + '</b> ft.'
        : t[2] + '² − ' + (mode === 'top' ? t[0] : t[1]) + '² = ' + t[2] * t[2] + ' − ' + Math.pow(mode === 'top' ? t[0] : t[1], 2) + ' = ' + ans * ans + '. √' + ans * ans + ' = <b>' + ans + '</b> ft.' };
    it.draw = function (sc, head, finish, quiet) { var v = null;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<p class="tf-cue">Tap the tape.</p><div class="pv-tape" id="tp"></div><div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="lk">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { var h = '';
        for (var i = 1; i <= N; i++) h += '<button class="pv-tp' + (i === v ? ' on' : '') + '" data-tp="' + i + '" aria-label="' + i + ' feet">' + i + '</button>';
        $('#tp').innerHTML = h;
        var a = mode === 'foot' ? v : t[0], b = mode === 'top' ? v : t[1];
        yard({ U: U, a: a, b: b, ladder: v !== null || mode === 'long', lab: [mode === 'foot' ? (v || '?') : t[0], mode === 'top' ? (v || '?') : t[1], mode === 'long' ? (v || '?') : t[2]] });
        var c2 = mode === 'long' ? (v === null ? null : v * v) : t[2] * t[2], s2 = (a || 0) * (a || 0) + (b || 0) * (b || 0);
        $('#rl').innerHTML = v === null ? '' : quiet ? v + ' ft' : v + ' ft. Work a² + b² = c². Then Check.';   /* M8-FIX2 (REV-M8): the sums are not shown on every tap, so he works it, not guesses until it matches (the why shows them) */
        $$('[data-tp]').forEach(function (b2) { b2.onclick = function () { v = +b2.dataset.tp; STAGE.tone([[300 + v * 25, .05, .08, 'triangle']]); draw(); }; }); };
      $('#lk').onclick = function () { if (v === null) { PV.info('Tap a number on the tape first.'); return; } finish(v === ans, v + ' ft', $('#lk'), (v === ans ? '' : (mode === 'long' && v === t[0] + t[1] - 1 ? 'Close to the two legs added: too long. ' : '')) + it.why); };
      draw(); };
    it.auto = function (wrong) { var v = wrong ? (ans > 1 ? ans - 1 : ans + 1) : ans; $('[data-tp="' + v + '"]').click(); setTimeout(function () { $('#lk').click(); }, 30); };
    return it; };
  /* ladder triples: the long side at most 17, so the tape fits */
  var LT = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [4, 3, 5], [8, 6, 10], [12, 5, 13], [12, 9, 15]];
  var lastL = {}, ltrip = function (id, P) { P = P || LT; var t; do { t = P[R(0, P.length - 1)]; } while (t === lastL[id]); lastL[id] = t; return t; };
  /* LOOK-M8 (2026-12-23): the check never uses a ladder he was shown worked (3-4-5, 6-8-10, 5-12-13) */
  var CT = [[8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15]];

  var I = {
    /* a² + b² */
    sq: function () { var t = trip('sq');
      return { kind: 'pad', n: t[2] * t[2], max: 3, say: 'Square each leg. Add them.', show: Bs(t[0] + '² + ' + t[1] + '² = ' + Q), short: t[0] + '² + ' + t[1] + '²',
        why: t[0] * t[0] + ' + ' + t[1] * t[1] + ' = <b>' + t[2] * t[2] + '</b>.' }; },
    /* the long side */
    hyp: function () { var t = trip('hy');
      return { kind: 'pad', n: t[2], max: 2, say: 'How long is the long side?', show: draw(t, 2), short: 'legs ' + t[0] + ', ' + t[1],
        why: t[0] + '² + ' + t[1] + '² = ' + t[0] * t[0] + ' + ' + t[1] * t[1] + ' = ' + t[2] * t[2] + '. √' + t[2] * t[2] + ' = <b>' + t[2] + '</b>.' }; },
    /* a leg */
    leg: function () { var t = trip('lg'), m = kb(2, 'lgm');
      return { kind: 'pad', n: t[m], max: 2, say: 'How long is the missing leg?', show: draw(t, m), short: 'leg of ' + t[2],
        why: t[2] + '² − ' + t[1 - m] + '² = ' + t[2] * t[2] + ' − ' + t[1 - m] * t[1 - m] + ' = ' + t[m] * t[m] + '. √' + t[m] * t[m] + ' = <b>' + t[m] + '</b>.' }; },
    /* which is a right triangle? */
    right: function () { var t = trip('rt'), o = PV.pick([[1, -1], [1, 2], [-1, -2], [2, -1]]), f = function (c) { return t[0] + ', ' + t[1] + ', ' + c; };
      return G4.shuf({ kind: 'pick', say: 'Which sides make a right triangle?', show: tell('Check: a² + b² = c².'), opts: [f(t[2]), f(t[2] + o[0]), f(t[2] + o[1])], right: 0, n: f(t[2]), short: 'right ' + t.join(','),
        why: t[0] * t[0] + ' + ' + t[1] * t[1] + ' = ' + t[2] * t[2] + ' = ' + t[2] + '². <b>' + f(t[2]) + '</b>.' }); },
    /* the sukkah corner: marks on two walls, the rope across */
    corner: function () { var k = R(1, 4), a = 3 * k, b = 4 * k, sw = kb(2, 'cn');
      return { kind: 'pad', n: 5 * k, max: 2, say: 'How long must the rope be?', show: tell('Mark ' + (sw ? b : a) + ' ft on one wall and ' + (sw ? a : b) + ' ft on the other. The rope goes from mark to mark.'), short: 'corner ' + a + '-' + b,
        why: a * a + ' + ' + b * b + ' = ' + 25 * k * k + '. √' + 25 * k * k + ' = <b>' + 5 * k + '</b> ft.' }; },
    /* distance between two grid points */
    dist: function () { var t = T[kb(6, 'ds')], x = R(0, 5), y = R(0, 5), sw = kb(2, 'dsw'), dx = sw ? t[1] : t[0], dy = sw ? t[0] : t[1];
      return { kind: 'pad', n: t[2], max: 2, say: 'How far apart are the points?', show: Bs('(' + x + ', ' + y + ') and (' + (x + dx) + ', ' + (y + dy) + ')'), short: 'dist ' + t[2],
        why: 'Across ' + dx + ', up ' + dy + '. ' + dx * dx + ' + ' + dy * dy + ' = ' + t[2] * t[2] + '. √' + t[2] * t[2] + ' = <b>' + t[2] + '</b>.' }; },
    /* legs that give no whole number: between which two? (est9) */
    est: function () { var a, b, s, k; do { a = R(1, 7); b = R(2, 8); s = a * a + b * b; k = Math.floor(Math.sqrt(s)); } while (k * k === s || a === b);
      var pr = function (u) { return u + ' and ' + (u + 1); };
      return G4.shuf({ kind: 'pick', say: 'The long side is between which two?', show: tri(a, b, [a, b, '?']), opts: [pr(k), pr(k + 1), a + b > k + 1 ? pr(a + b) : pr(k - 1)], right: 0, n: pr(k), short: 'est ' + a + ',' + b,
        why: a * a + ' + ' + b * b + ' = ' + s + '. ' + k * k + ' < ' + s + ' < ' + (k + 1) * (k + 1) + ': <b>' + pr(k) + '</b>.' }); }
  };
  I.long = function () { return ladderAct({ t: ltrip('lo'), mode: 'long' }); };
  I.top = function () { return ladderAct({ t: ltrip('tp'), mode: 'top' }); };
  I.foot = function () { return ladderAct({ t: ltrip('ft'), mode: 'foot' }); };
  var C = function (mode) { return function () { return ladderAct({ t: ltrip('c' + mode, CT), mode: mode }); }; };
  /* the short try (a game level follows): the ladder's length, then a missing leg, then a mix */
  var LEVELS = [
    { name: 'The long side', n: 2, gen: function (k) { return [I.long, I.right][k](); } },
    { name: 'A missing leg', n: 2, gen: function (k) { return [I.top, I.foot][k](); } },
    { name: 'All three', n: 2, gen: function (k) { return [I.long, I.est][k](); } }
  ];
  var checkSet = function () { return [C('long')(), C('top')(), I.right(), C('foot')(), I.est(), C('long')()]; };   /* LOOK-M8: fresh ladders; one 'between which two' in place of a second top */
  var demo = function (sc, title, steps) {   /* "I do" on the yard: each step { line, t, lab } */
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0, sh = function (o) { yard({ U: 72 / (o.t[2] + 1), a: o.t[0], b: o.t[1], ladder: true, lab: o.lab }); }; sh(steps[0]);
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; sh(o);
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1800); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  /* teach it again, another way (L.reteach): screen ids teach9, then we9, as PV.reteach names them; then back to set C */
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: <em>try</em> a length.', [
      { line: 'Foot 6 ft out. Top 8 ft up. 36 + 64 = 100.', t: [6, 8, 10], lab: [6, 8, '?'] },
      { line: 'Try 9: 9² = 81. Too short.', t: [6, 8, 10], lab: [6, 8, '9?'] },
      { line: 'Try 11: 11² = 121. Too long.', t: [6, 8, 10], lab: [6, 8, '11?'] },
      { line: 'Try 10: 10² = 100. It fits. The ladder is 10 ft.', t: [6, 8, 10], lab: [6, 8, 10] }],
    I.long, 'Square each leg and add. Which number squared gives that?'); };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Find the sides of a <em>right triangle</em>.') + '<p class="hline">A ladder leans on the wall. How long is it?</p>');
    yard({ U: 12, a: 3, b: 4, ladder: true, lab: [3, 4, '?'] });
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 49, max: 2, say: 'Warm-up! What is it?', show: Bs('7² = ' + Q), short: '7²', why: '7 × 7 = <b>49</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 13, max: 2, say: 'Warm-up! What is the square root?', show: Bs('√169 = ' + Q), short: '√169', why: '13 × 13 = 169: <b>13</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: the sides and the rule', run: function (sc) {
    G4.worked(sc, 'The rule: <em>a² + b² = c²</em>.', [tri(3, 4, [3, 4, 5]), Bs('3² + 4² = 5²'), Bs('9 + 16 = 25')],
      ['The legs meet at the right angle, the square corner. The long side across is the hypotenuse.', 'Leg squared plus leg squared: 3² + 4² = 5².', 'It works: 9 + 16 = 25.'], 'The Pythagorean theorem: leg² + leg² = hypotenuse².');
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Square each one. Does a² + b² = c²?', true]; PV.ask(sc, I.right(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: the long side', run: function (sc) {
    demo(sc, 'Find the <em>hypotenuse</em>, the long side.', [
      { line: 'Foot 6 ft out. Top 8 ft up.', t: [6, 8, 10], lab: [6, 8, '?'] },
      { line: 'Square each leg: 36 and 64.', t: [6, 8, 10], lab: ['6² = 36', '8² = 64', '?'] },
      { line: 'Add them: 36 + 64 = 100.', t: [6, 8, 10], lab: [6, 8, '?² = 100'] },
      { line: 'Square root: √100 = 10. The ladder is 10 ft.', t: [6, 8, 10], lab: [6, 8, 10] }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Square each leg, then add.', false]; PV.ask(sc, I.long(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Square, add, then square root.', true];
    PV.ask(sc, { kind: 'who', say: 'Legs 6 and 8. Long side? Who\'s right?', show: tri(6, 8, [6, 8, '?']),
      opts: [{ name: 'Avrumi', say: '10. 36 + 64 = 100. √100 = 10.', pic: PIC.avrumi }, { name: 'Tzvi', say: '14. 6 + 8 = 14.', pic: PIC.tzvi }, { name: 'Dovid', say: '100. 36 + 64 = 100.', pic: PIC.dovid }], right: 0,
      why: '6² + 8² = 100, and √100 = <b>10</b>. Tzvi added the legs. Dovid forgot the square root.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Watch me: a missing leg', run: function (sc) {
    demo(sc, 'Find a <em>leg</em>: take away.', [
      { line: 'A 13 ft ladder. Foot 5 ft out.', t: [5, 12, 13], lab: [5, '?', 13] },
      { line: 'Square both: 169 and 25.', t: [5, 12, 13], lab: ['5² = 25', '?', '13² = 169'] },
      { line: 'Take away: 169 − 25 = 144.', t: [5, 12, 13], lab: [5, '?² = 144', 13] },
      { line: 'Square root: √144 = 12. It reaches 12 ft.', t: [5, 12, 13], lab: [5, 12, 13] }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Long side squared, take away a leg squared.', true]; PV.ask(sc, I.top(), 'learn', PV.go); } });
  /* M8-FIX2 rev3: "between which two?" is shown before Level 3 asks it */
  S.push({ id: 'teach5', sec: 'learn', label: 'Watch me: not a whole number', run: function (sc) {
    demo(sc, 'No whole number? Find the <em>two</em> around it.', [
      { line: 'Foot 5 ft out. Up 3 ft.', t: [5, 3, 6], lab: [5, 3, '?'] },
      { line: 'Square and add: 25 + 9 = 34.', t: [5, 3, 6], lab: ['5² = 25', '3² = 9', '?² = 34'] },
      { line: '5 × 5 = 25. 6 × 6 = 36.', t: [5, 3, 6], lab: [5, 3, '?² = 34'] },
      { line: '34 is between them. So 5 and 6.', t: [5, 3, 6], lab: [5, 3, '5–6'] }]);
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the squares just below and just above.', true]; PV.ask(sc, I.est(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: '<em>a² + b² = c²</em>. Square, add, square root.', pic: PIC.done, alt: PIC.doneAlt, title: 'The wall is up', home: 'Check a corner at home with a tape: 3 ft, 4 ft, 5 ft.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* every brick he earns goes on a new pile in the yard */
    grows: { pieces: [BRICK], size: 6, n: 24, at: (function () { var a = []; for (var i = 0; i < 24; i++) a.push([34 + (i % 8) * 4.6, 95 - Math.floor(i / 8) * 4]); return a; })() } },
    game: { game: 'sky-bridges', skill: 'MATH.GEO.L09.03' }, shufPicks: true, id: 'g8-pyth9', skill: 'I can find a missing side of a right triangle.', builds: 'Level 8: estimate a square root', grower: { label: 'Bricks', slots: 24 }, reteach: reteach, screens: S }); });
})();
