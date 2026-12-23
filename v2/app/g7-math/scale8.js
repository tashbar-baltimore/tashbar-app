/* v2/app/g7-math/scale8.js: Level 7 Math, scale drawings and similar figures (MATH.GEO.L08.01 on the map; 7.G.A.1, 7.RP.A.2, Pre-Algebra ch. 6).
   I can use a scale to find real sizes. Builds on prop8 (unit rates and proportions).
   Story (scene mode, 2026-12-21, seat L-68): an old map of Baltimore around the harbor (baltimore-map-with-key) is the lesson.
   (1) A ruler lies on the map from the bus (A) to the shul (B). He reads how many cm on the map, then works out the real distance
       (× the scale) and types it; or the real distance is given and he moves the shul's pin to the right place on the ruler (÷ the scale).
   (2) A building on the map, drawn in squares: he builds a bigger copy, setting its width and its height with − and +, so every side
       is × the same number; then the squares show the area grew × k × k.
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Kinds: ruler and copy (acts), pick then pad (how the area grows, then the new area), pad, who.
   Mistake met head-on: the sides × 3, so the area × 3 (it grows × 9): the copy shows 9 small buildings fit in the big one.
   Two-right test: the acts are checked by value; the area choices are k, k × k and another, three different numbers for every k ≥ 2. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/baltimore-map-with-key.webp', alt: 'An old colored map of Baltimore streets around the harbor, with a key at the top',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:' + (t.replace(/<[^>]*>/g, '').length > 20 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };   /* a long line fits at 390 */
  var Q = '<span style="color:#e0452b">?</span>';
  var N = function (v) { return String(Math.round(v * 1000) / 1000); };
  var $ = function (s) { return document.querySelector(s); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var HALO = 'paint-order:stroke;stroke:#fff;stroke-width:7px;stroke-linejoin:round';
  var VW = 1100, VH = 969, CM = 100;   /* the map picture is 1100 by 969; one map cm is 100 units on it */
  var svgWrap = function (s, lab) { var el = $('#pvspots'); if (el) el.innerHTML = '<svg viewBox="0 0 ' + VW + ' ' + VH + '" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;font-weight:900;font-family:inherit" role="img" aria-label="' + lab + '">' + s + '</svg>'; };
  var RECTS = function (w, h, k, lab) { var u = 16, W = w * u, H = h * u, W2 = w * k * u, H2 = h * k * u, gap = 40, vw = W + gap + W2 + 60, vh = Math.max(H, H2) + 50, f = Math.max(16, vw / 16);
    var r = function (x, ww, hh, lw, lh, col) { var y = vh - 20 - hh; return '<rect x="' + x + '" y="' + y + '" width="' + ww + '" height="' + hh + '" fill="' + col + '" stroke="#3a2a1a" stroke-width="2.5"/>' +
      '<text x="' + (x + ww / 2) + '" y="' + (y - 6) + '" font-size="' + f + '" text-anchor="middle" fill="' + (lw === '?' ? '#e0452b' : '#3a2a1a') + '" font-weight="700">' + lw + '</text>' +
      '<text x="' + (x + ww + 5) + '" y="' + (y + hh / 2 + f / 3) + '" font-size="' + f + '" fill="' + (lh === '?' ? '#e0452b' : '#3a2a1a') + '" font-weight="700">' + lh + '</text>'; };
    return '<svg viewBox="0 0 ' + vw + ' ' + vh + '" style="width:min(340px,84vw);max-height:230px;display:block;margin:4px auto" role="img" aria-label="a small rectangle and a big rectangle of the same shape">' +
      r(4, W, H, lab[0], lab[1], '#fde9b8') + r(4 + W + gap, W2, H2, lab[2], lab[3], '#cfe8d0') + '</svg>'; };
  var KS = [1.5, 2, 2.5, 3, 4];
  var sets = function (k) { var K = k * k, t = R(0, 2), o = t === 0 ? [k, K * k] : t === 1 && k > 2 ? [k, 2 * k] : [2 * K, K * k * (k === 2 ? 2 : 1)];
    return [K].concat(o).map(function (v) { return '× ' + v; }); };
  /* ---- (1) the ruler on the map: o = { x0 (A), y, m (cm to B, or null), len (ruler cm), s (m per cm), note } ---- */
  var ruler = function (o) { var s = '', i, X = function (c) { return o.x0 + c * CM; };
    s += '<rect x="' + (o.x0 - 40) + '" y="' + (o.y - 130) + '" width="' + (o.len * CM + 80) + '" height="250" rx="18" fill="rgba(255,252,240,.92)"/>';
    s += '<text x="' + (o.x0 - 20) + '" y="' + (o.y - 96) + '" font-size="34" fill="#1f4a7a" style="' + HALO + '">Scale: 1 cm = ' + o.s + ' m</text>';
    s += '<rect x="' + o.x0 + '" y="' + (o.y + 14) + '" width="' + o.len * CM + '" height="70" fill="#fff6d8" stroke="#7a4a1a" stroke-width="3"/>';
    for (i = 0; i <= o.len * 2; i++) { var x = X(i / 2), big = i % 2 === 0;
      s += '<line x1="' + x + '" y1="' + (o.y + 14) + '" x2="' + x + '" y2="' + (o.y + (big ? 50 : 36)) + '" stroke="#3a2a1a" stroke-width="' + (big ? 4 : 2) + '"/>' + (big ? '<text x="' + x + '" y="' + (o.y + 78) + '" text-anchor="middle" font-size="26" fill="#3a2a1a">' + i / 2 + '</text>' : ''); }
    s += '<text x="' + (X(o.len) + 6) + '" y="' + (o.y + 78) + '" font-size="22" fill="#3a2a1a">cm</text>';
    var pin = function (c, lab, col) { var x = X(c); return '<line x1="' + x + '" y1="' + (o.y - 40) + '" x2="' + x + '" y2="' + (o.y + 14) + '" stroke="' + col + '" stroke-width="5"/><circle cx="' + x + '" cy="' + (o.y - 46) + '" r="16" fill="' + col + '" stroke="#fff" stroke-width="4"/>' +
      '<text x="' + x + '" y="' + (o.y - 72) + '" text-anchor="middle" font-size="28" fill="' + col + '" style="' + HALO + '">' + lab + '</text>'; };
    s += pin(0, 'Bus', '#1f6fb0');
    if (o.m != null) s += '<line x1="' + X(0) + '" y1="' + (o.y - 46) + '" x2="' + X(o.m) + '" y2="' + (o.y - 46) + '" stroke="#e0452b" stroke-width="5" stroke-dasharray="12 8"/>' + pin(o.m, 'Shul', '#c0321a');
    if (o.note) s += '<text x="' + (o.x0 + o.len * CM / 2) + '" y="' + (o.y + 112) + '" text-anchor="middle" font-size="30" fill="#2a1a08">' + o.note + '</text>';
    svgWrap(s, 'a ruler on the map from the bus to the shul'); };
  var SCALES = [50, 100, 200, 250, 500];
  /* the act. mode 'real': read the ruler, type the real distance; 'map': put the shul's pin at the real distance */
  var rulerAct = function (mode) { var s = PV.pick(SCALES), m = R(2, 14) / 2, len = Math.max(Math.ceil(m) + 1, 5), x0 = R(80, Math.max(80, VW - 60 - len * CM)), y = R(4, 7) * 110, real = m * s;
    if (len * CM + x0 + 40 > VW) { len = Math.ceil(m) + 1; x0 = 80; }
    var it = { kind: 'ruler', act: true, drawn: 1, mode: mode, s: s, m: m, real: real, ans: mode === 'real' ? real : m, n: mode === 'real' ? real + ' m' : N(m) + ' cm',
      say: mode === 'real' ? 'How far is the shul really?' : 'The shul is ' + real + ' m away. Put it on the map.',
      show: tell(mode === 'real' ? 'Read the ruler. Then use the scale.' : 'How many cm on the map? Move the shul there.'),
      short: mode === 'real' ? N(m) + ' cm at ' + s : real + ' m at ' + s, pay: (mode === 'real' ? real + ' m' : N(m) + ' cm') + '!',
      why: mode === 'real' ? 'The ruler: ' + N(m) + ' cm. Each cm is ' + s + ' m: ' + N(m) + ' × ' + s + ' = <b>' + real + ' m</b>.' : 'Real to map: ÷ the scale. ' + real + ' ÷ ' + s + ' = <b>' + N(m) + ' cm</b>.' };
    it.draw = function (sc, head, finish) { var typed = '', b = 1, keys = '';
      for (var d = 1; d <= 10; d++) keys += '<button class="trade pv-key" data-rk="' + (d % 10) + '">' + (d % 10) + '</button>';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns">' + (mode === 'real' ? keys + '<button class="trade pv-key" id="rkb">⌫</button>' :
        '<button class="trade" id="rbl">◀ 0.5 cm</button><button class="trade" id="rbr">0.5 cm ▶</button>') + '<button class="trade" id="rkk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { ruler({ x0: x0, y: y, len: len, s: s, m: mode === 'real' ? m : b });
        $('#rl').textContent = mode === 'real' ? 'Really: ' + (typed || '?') + ' m' : 'The shul is at ' + N(b) + ' cm on the map.'; };
      if (mode === 'real') { document.querySelectorAll('[data-rk]').forEach(function (k) { k.onclick = function () { if (typed.length < 4) { typed += k.dataset.rk; show(); } }; });
        $('#rkb').onclick = function () { typed = typed.slice(0, -1); show(); }; }
      else { $('#rbl').onclick = function () { if (b > 0.5) { b -= 0.5; STAGE.tone([[440 + b * 40, .04, .06, 'sine']]); show(); } };
        $('#rbr').onclick = function () { if (b < len) { b += 0.5; STAGE.tone([[440 + b * 40, .04, .06, 'sine']]); show(); } }; }
      $('#rkk').onclick = function () { if (mode === 'real' && !typed) { PV.info('Type the real distance first.'); return; }
        var v = mode === 'real' ? +typed : b, ok = v === it.ans;
        finish(ok, mode === 'real' ? v + ' m' : N(v) + ' cm', $('#rkk'), ok ? it.why : (mode === 'real' && v === m + s ? 'Adding does not work. Each cm is ' + s + ' m: multiply. ' : mode === 'map' && v === real / 100 && s !== 100 ? 'The scale is ' + s + ' m, not 100 m. ' : '') + it.why); };
      show(); };
    it.auto = function (wrong) { if (mode === 'real') { String(wrong ? real + s : real).split('').forEach(function (k) { $('[data-rk="' + k + '"]').click(); }); }
      else { var to = wrong ? (m + 0.5 <= len ? m + 0.5 : m - 0.5) : m, i; for (i = 1; i < to; i += 0.5) $('#rbr').click(); for (i = 1; i > to; i -= 0.5) $('#rbl').click(); }
      $('#rkk').click(); };
    return it; };
  /* ---- (2) a building on the map, in squares, and his bigger copy ---- */
  var U = 46;
  var copyDraw = function (o) { var s = '<rect x="40" y="300" width="1020" height="640" rx="22" fill="rgba(255,252,240,.94)"/>', i, j;
    var blk = function (x, y, w, h, col, lab) { var t = '<rect x="' + x + '" y="' + y + '" width="' + w * U + '" height="' + h * U + '" fill="' + col + '" stroke="#5a3a1a" stroke-width="4"/>';
      for (i = 1; i < w; i++) t += '<line x1="' + (x + i * U) + '" y1="' + y + '" x2="' + (x + i * U) + '" y2="' + (y + h * U) + '" stroke="#5a3a1a" stroke-opacity=".35" stroke-width="2"/>';
      for (j = 1; j < h; j++) t += '<line x1="' + x + '" y1="' + (y + j * U) + '" x2="' + (x + w * U) + '" y2="' + (y + j * U) + '" stroke="#5a3a1a" stroke-opacity=".35" stroke-width="2"/>';
      return t + '<text x="' + (x + w * U / 2) + '" y="' + (y - 12) + '" text-anchor="middle" font-size="30" fill="#2a1a08" style="' + HALO + '">' + lab + '</text>'; };
    s += blk(80, 400, o.w, o.h, '#f6c7cf', o.w + ' by ' + o.h);
    if (o.W && o.H && o.qH) s += '<rect x="' + (80 + o.w * U + 90) + '" y="400" width="' + o.W * U + '" height="' + o.H * U + '" fill="none" stroke="#5a3a1a" stroke-width="4" stroke-dasharray="14 10"/><text x="' + (80 + o.w * U + 90 + o.W * U / 2) + '" y="388" text-anchor="middle" font-size="30" fill="#2a1a08" style="' + HALO + '">' + o.W + ' by ?</text>';   /* M7-LIFT: the height not known yet */
    else if (o.W && o.H) s += blk(80 + o.w * U + 90, 400, o.W, o.H, '#cfe8d0', o.W + ' by ' + o.H);
    if (o.tiles) for (i = 0; i < o.W / o.w; i++) for (j = 0; j < o.H / o.h; j++) s += '<rect x="' + (80 + o.w * U + 90 + i * o.w * U) + '" y="' + (400 + j * o.h * U) + '" width="' + o.w * U + '" height="' + o.h * U + '" fill="none" stroke="#c0321a" stroke-width="5"/>';
    if (o.note) s += '<text x="550" y="355" text-anchor="middle" font-size="34" fill="#2a1a08">' + o.note + '</text>';
    svgWrap(s, 'a small building and a bigger copy, in squares'); };
  /* the act. 'k': copy × k; 'side': the copy's width is given, find its height */
  var copyAct = function (mode, alone) { var w, h, k;   /* alone: in the check, no hint line (fresh review m7-lift-1) */
    for (;;) { w = R(1, 3); h = R(1, 3); k = PV.pick(mode === 'side' ? [2, 3] : [2, 3, 1.5, 2.5]); if (w === h && mode === 'side') continue; if ((w * k) % 1 || (h * k) % 1 || w * k > 9 || h * k > 9 || w * k + w > 13) continue; break; }
    var W = w * k, H = h * k;
    var it = { kind: 'copy', act: true, drawn: 1, mode: mode, w: w, h: h, k: k, ans: W + ' by ' + H, n: W + ' by ' + H, pay: W + ' by ' + H + '!',
      say: mode === 'side' ? 'The copy is ' + W + ' wide. Make the same shape.' : 'Make a copy, every side × ' + N(k) + '.',
      show: tell(mode === 'side' ? (alone ? 'The small one is ' + w + ' by ' + h + '.' : 'Find the scale factor first: ' + W + ' ÷ ' + w + '.') : 'Set the width. Set the height.'), short: w + ' by ' + h + (mode === 'side' ? ', width ' + W : ' × ' + N(k)),
      why: (mode === 'side' ? W + ' ÷ ' + w + ' = ' + N(k) + '. ' : '') + w + ' × ' + N(k) + ' = ' + W + '. ' + h + ' × ' + N(k) + ' = ' + H + '. <b>' + W + ' by ' + H + '</b>.' };
    it.draw = function (sc, head, finish) { var cw = mode === 'side' ? W : w, ch = h;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns">' + (mode === 'side' ? '' : '<button class="trade" id="cwm">Width −</button><button class="trade" id="cwp">Width +</button>') +
        '<button class="trade" id="chm">Height −</button><button class="trade" id="chp">Height +</button><button class="trade" id="cck">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { copyDraw({ w: w, h: h, W: cw, H: ch }); $('#rl').textContent = 'Your copy: ' + cw + ' by ' + ch; };
      var st = function (f) { return function () { f(); STAGE.tone([[420 + (cw + ch) * 20, .04, .06, 'sine']]); show(); }; };
      if ($('#cwm')) { $('#cwm').onclick = st(function () { if (cw > 1) cw--; }); $('#cwp').onclick = st(function () { if (cw < 9) cw++; }); }
      $('#chm').onclick = st(function () { if (ch > 1) ch--; }); $('#chp').onclick = st(function () { if (ch < 9) ch++; });
      $('#cck').onclick = function () { var ok = cw === W && ch === H;
        if (ok && k % 1 === 0) copyDraw({ w: w, h: h, W: cw, H: ch, tiles: true, note: N(k * k) + ' small ones fit in the copy' });
        finish(ok, cw + ' by ' + ch, $('#cck'), ok ? it.why : (cw - w === ch - h && cw !== W ? 'Adding the same does not keep the shape. Multiply. ' : 'Every side × ' + N(k) + '. ') + it.why); };
      show(); };
    it.auto = function (wrong) { var tw = wrong ? w + (W - w) : W, th = wrong ? h + (W - w) : H, i;   /* the wrong way adds the same to both sides */
      if (wrong && th === H) th = H + 1;
      if (th > 9) th = 9; if (wrong && th === H) th = H - 1;
      if (mode !== 'side') for (i = w; i < tw; i++) $('#cwp').click();
      for (i = h; i < th; i++) $('#chp').click(); for (i = h; i > th; i--) $('#chm').click(); $('#cck').click(); };
    return it; };
  var I = {
    /* map to real: × the scale */
    real: function () { var s = PV.pick([2, 3, 4, 5, 10, 20, 25]), m = R(2, 19) / 2;
      return { kind: 'pad', n: m * s, max: 4, dec: true, say: 'How far is it really?', show: '<div class="tstory">On the map, 1 cm is ' + s + ' km. Two towns are ' + N(m) + ' cm apart.</div>' + Bs(N(m) + ' × ' + s + ' = ' + Q), short: N(m) + ' cm at ' + s,
        why: 'Each cm is ' + s + ' km: ' + N(m) + ' × ' + s + ' = <b>' + N(m * s) + '</b> km.' }; },
    /* real to map: ÷ the scale */
    map: function () { var s = PV.pick([2, 4, 5, 10, 20, 25]), m = R(2, 19) / 2, d = m * s;
      return { kind: 'pad', n: m, max: 3, dec: true, say: 'How far is it on the map?', show: '<div class="tstory">On the map, 1 cm is ' + s + ' km. Two towns are ' + N(d) + ' km apart.</div>' + Bs(N(d) + ' ÷ ' + s + ' = ' + Q), short: N(d) + ' km at ' + s,
        why: 'How many ' + s + ' km in ' + N(d) + ' km? ' + N(d) + ' ÷ ' + s + ' = <b>' + N(m) + '</b> cm.' }; },
    /* the scale factor of two similar rectangles */
    sf: function () { for (;;) { var w = R(2, 5), h = R(2, 5), k = PV.pick(KS); if (w === h || (w * k) % 1 || (h * k) % 1) continue;
        return { kind: 'pad', n: k, max: 2, dec: true, say: 'Same shape. What is the scale factor?', show: RECTS(w, h, k, [w, h, N(w * k), N(h * k)]), short: w + '×' + h + ' to ' + N(w * k) + '×' + N(h * k),
          why: N(w * k) + ' ÷ ' + w + ' = ' + N(k) + '. ' + N(h * k) + ' ÷ ' + h + ' = ' + N(k) + '. Every side × <b>' + N(k) + '</b>.' }; } },
    /* the missing side */
    side: function () { for (;;) { var w = R(2, 6), h = R(2, 6), k = PV.pick(KS); if (w === h || (w * k) % 1 || (h * k) % 1) continue;
        return { kind: 'pad', n: h * k, max: 2, dec: true, say: 'Same shape. What is the missing side?', show: RECTS(w, h, k, [w, h, N(w * k), '?']), short: 'missing side ' + w + ',' + h + ',' + N(w * k),
          why: 'The scale factor: ' + N(w * k) + ' ÷ ' + w + ' = ' + N(k) + '. So ' + h + ' × ' + N(k) + ' = <b>' + N(h * k) + '</b>.' }; } },
    /* how does the area grow? then the new area */
    area: function () { var k = R(2, 5), w = R(1, 4), h = R(1, 4) + (R(0, 1) ? 0 : 1), a = w * h;
      var it = G4.shuf({ kind: 'pick', say: 'Every side × ' + k + '. The area grows × what?', show: RECTS(w, h, k, [w, h, w * k, h * k]), opts: sets(k), right: 0, n: '× ' + k * k, short: 'area × ' + k * k,
        why: 'Both sides × ' + k + ', so the area × ' + k + ' × ' + k + ' = <b>× ' + k * k + '</b>.' });
      it.then = { kind: 'pad', n: a * k * k, max: 3, say: 'Now: what is the big area?', show: tell('Small: ' + w + ' × ' + h + ' = ' + a + '.') + Bs('Big = ' + Q), short: 'big area',   /* one long no-wrap sum pushed the keypad off the screen at 1366 (L68-REST robot) */
        why: a + ' × ' + k * k + ' = <b>' + a * k * k + '</b>. Check: ' + w * k + ' × ' + h * k + ' = ' + a * k * k + '.' };
      return it; }
  };
  var LEVELS = [
    { name: 'Level 1: the map scale', n: 2, gen: function (k) { return [function () { return rulerAct('real'); }, function () { return rulerAct('map'); }][k](); } },
    { name: 'Level 2: same shape', n: 2, gen: function (k) { return [function () { return copyAct('k'); }, I.area][k](); } },
    { name: 'Level 3: all of it', n: 2, gen: function (k) { return [function () { return copyAct('side'); }, function () { return rulerAct(R(0, 1) ? 'real' : 'map'); }][k](); } }
  ];
  var checkSet = function () { return [rulerAct('real'), copyAct('k'), rulerAct('map'), I.area(), copyAct('side', true), rulerAct('real')]; };
  var S = [], bx = { stars: 1 };
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var RU = function (o) { return function () { ruler(Object.assign({ x0: 150, y: 600, len: 6, s: 100 }, o)); }; };
  var CP = function (o) { return function () { copyDraw(o); }; };
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  /* another way: count cm by cm along the ruler */
  var reteach = function (sc, back) { again(sc, back, 'Another way: count <em>cm by cm</em>.', [
      { draw: RU({ s: 200, m: 3 }), line: 'Scale: 1 cm = 200 m. The shul is 3 cm away.' },
      { draw: RU({ s: 200, m: 3, note: '1 cm: 200 m' }), line: 'The first cm is 200 m.' },
      { draw: RU({ s: 200, m: 3, note: '200, 400, 600' }), line: 'Count on: 200, 400, 600.' },
      { draw: RU({ s: 200, m: 3, note: '3 cm = 600 m' }), line: '3 cm is 600 m. That is 3 × 200.' }],
    function () { return rulerAct('real'); }, 'Count the cm. Each one is the scale.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('A whole city on <em>one page</em>!') + '<p class="hline">On this map, 1 cm is 100 m.</p>');
    ruler({ x0: 150, y: 600, len: 6, s: 100, m: 6, note: 'How far is the shul really?' }); PV.next('Let\'s find out');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 15, max: 2, say: 'Warm-up! Solve the proportion.', show: B('3/4 = n/20'), short: '3/4 = n/20', why: '4 × 5 = 20, so 3 × 5 = <b>15</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 17.5, max: 3, dec: true, say: 'Warm-up! Multiply.', show: B('3.5 × 5 = ' + Q), short: '3.5 × 5', why: '3 × 5 = 15. 0.5 × 5 = 2.5. <b>17.5</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: map to real', run: function (sc) {
    demo(sc, 'A <em>scale</em> turns map cm into real size.', [
      { draw: RU({ m: 3.5 }), line: 'The scale: 1 cm on the map is 100 m.' },
      { draw: RU({ m: 3.5, note: 'The ruler: 3.5 cm' }), line: 'Read the ruler: the shul is 3.5 cm away.' },
      { draw: RU({ m: 3.5, note: '3.5 × 100 = 350 m' }), line: 'Each cm is 100 m: 3.5 × 100 = 350 m.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Read the ruler. Then times the scale.', false]; PV.ask(sc, rulerAct('real'), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: real to map', run: function (sc) {
    demo(sc, 'Real to map: <em>divide</em>.', [
      { draw: RU({ s: 200, m: null, note: 'The shul is 800 m away' }), line: 'Scale: 1 cm = 200 m. The shul is 800 m away.' },
      { draw: RU({ s: 200, m: null, note: '800 ÷ 200 = 4' }), line: 'How many 200s in 800? 800 ÷ 200 = 4.' },
      { draw: RU({ s: 200, m: 4, note: '4 cm on the map' }), line: 'Put the shul 4 cm from the bus.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Divide the meters by the scale.', false]; PV.ask(sc, rulerAct('map'), 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Each cm is 4 km.', true];
    PV.ask(sc, { kind: 'who', say: '1 cm is 4 km. 2.5 cm is?', show: Bs('1 cm = 4 km. 2.5 cm = ' + Q),
      opts: [{ name: 'Avrumi', say: '0.625 km. 2.5 ÷ 4.', pic: PIC.avrumi }, { name: 'Binyamin', say: '6.5 km. 2.5 + 4.', pic: PIC.binyamin }, { name: 'Tzvi', say: '10 km. 2.5 × 4.', pic: PIC.tzvi }], right: 2,
      why: '2.5 × 4 = <b>10 km</b>. Binyamin added. Avrumi divided: that is real to map.', pay: 'Tzvi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: same shape', run: function (sc) {
    demo(sc, 'Same shape: every side × <em>the same</em>.', [
      { draw: CP({ w: 2, h: 3, note: 'A building: 2 by 3' }), line: 'A building on the map: 2 by 3.' },
      { draw: CP({ w: 2, h: 3, W: 6, H: 9, note: '2 × 3 = 6. 3 × 3 = 9.' }), line: 'Copy it: every side × 3. Now it is 6 by 9.' },
      { draw: CP({ w: 2, h: 3, W: 6, H: 9, note: 'The scale factor is 3' }), line: 'The 3 is the scale factor.' },
      { draw: CP({ w: 2, h: 3, W: 6, H: 9, tiles: true, note: '9 small ones fit in the copy' }), line: 'The small one fits 3 across and 3 down: 9 times.' },
      { draw: CP({ w: 2, h: 3, W: 6, H: 9, tiles: true, note: 'Small: 6 squares. Copy: 54 = 6 × 9' }), line: 'Sides × 3, so the area × 3 × 3 = × 9.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times the same number on both sides.', false]; PV.ask(sc, copyAct('k'), 'learn', PV.go); } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Both sides grow.', true]; PV.ask(sc, I.area(), 'learn', PV.go); } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Watch me: the missing side', run: function (sc) {
    demo(sc, 'A missing side? Find the <em>scale factor</em> first.', [
      { draw: CP({ w: 2, h: 3, W: 6, H: 9, qH: true, note: 'The copy is 6 wide. How tall?' }), line: 'The copy is 6 wide. The small one is 2 wide.' },
      { draw: CP({ w: 2, h: 3, W: 6, H: 9, qH: true, note: '6 ÷ 2 = 3' }), line: '6 ÷ 2 = 3. The scale factor is 3.' },
      { draw: CP({ w: 2, h: 3, W: 6, H: 9, note: 'Height: 3 × 3 = 9' }), line: 'Use it on the height: 3 × 3 = 9.' }]);
  } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Big width ÷ small width. That is the scale factor.', false]; PV.ask(sc, copyAct('side'), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Map to real: <em>×</em> the scale. Sides × 3? The area × 9.', pic: PIC.scene, alt: PIC.alt, title: 'Your map trips', home: 'Draw your room with 1 cm for 50 cm. Measure your bed first.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true, tall: true }, game: { game: 'sky-bridges', skill: 'MATH.GEO.L08.01' }, shufPicks: true, id: 'g7-scale8', skill: 'I can use a scale to find real sizes.', builds: 'Unit rates and proportions', grower: { label: 'Map trips', slots: 24 }, reteach: reteach, screens: S }); });
})();
