/* v2/app/g7-math/geo8.js: Level 7 Math, the volume of prisms and cylinders (MATH.GEO.L08.03 on the map; 7.G.B.6, 8.G.C.9, Pre-Algebra ch. 7).
   I can find the volume of a prism and a cylinder. Builds on circ8 (the area of a circle) and g6-math vol7 (the volume of a box).
   Why this and not flat areas: Level 6 already teaches the triangle, trapezoid and circle (area7) and the box (vol7), so Level 7 goes on
   to the one rule that holds for every prism and cylinder: volume = the area of the base × the height (2L2's choice, HANDOFF).
   Story: water for the town: the water tower on the hill (a cylinder), the trough (a triangle prism), barrels and tanks.
   Model (traditional, RULES 18): first the base, then × the height. Cylinder: 3.14 × r × r × h (given d, halve it first).
   Triangle prism: b × height ÷ 2, then × the length. Back: h = volume ÷ the base. One method, practiced until quick.
   Kinds: pad (with the dot), pick by value (which number is the volume), pick then pad (big moment), who.
   Mistake met head-on: a triangle prism worked as b × height × length, with no ÷ 2. Big moment: five water holders.
   Two-right test (PROMPT-V6 section 4): in the cylinder pick r is 3 or more, so 3.14 × r × r × h never equals 3.14 × d × h (they meet
   only at r = 2); in the prism pick the length and the triangle's height differ, so b × L ÷ 2 never equals b × t ÷ 2; three slips,
   three different numbers, the right one smallest, middle or biggest at random (MISTAKES 3e). The big moment's barrel has r = 3, not 2,
   so 3.14 × d × h is not also right. Every key is checked from the screen by docs/v2-all/program/l7-checks/chkl7c.js.
   Who's right? turn: Yehuda (circ8 was Binyamin). */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-c45-p-tower.webp', alt: 'A stone water tower on a hill, cut open to show the pipe inside',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:.68em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var N = function (v) { return String(Math.round(v * 1000) / 1000); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  /* STACK (M7-LIFT 2026-12-23, teach 1): a 5 by 4 box built in layers of 1 cube high. k layers drawn; the top one shows its 20 squares.
     cyl: the same idea for a cylinder (the base is a circle; layers of 1 cm). Each layer is labelled with what it holds. */
  var STACK = function (k, cyl) { var u = 26, w = 5, dpt = 4, ox = 0.55 * u, oy = 0.42 * u, x0 = 40, yb = 200, h = '', i, j, c = ['#f6d58e', '#f2c46b'];
    var svg = '<svg viewBox="24 56 290 154" style="width:min(300px,84vw);max-height:160px;display:block;margin:4px auto" role="img" aria-label="' + (cyl ? 'a cylinder in ' + k + ' layers' : 'a box, ' + k + (k === 1 ? ' layer' : ' layers') + ' of 20 cubes') + '">';
    if (cyl) { var cx = 150, rx = 70, ry = 18, lh = 34;
      for (i = 0; i < k; i++) { var y = yb - i * lh;
        h += '<path d="M' + (cx - rx) + ' ' + (y - lh) + ' L' + (cx - rx) + ' ' + y + ' A' + rx + ' ' + ry + ' 0 0 0 ' + (cx + rx) + ' ' + y + ' L' + (cx + rx) + ' ' + (y - lh) + '" fill="' + (i % 2 ? '#7cb7e4' : '#5aa0d8') + '" stroke="#3a2a1a" stroke-width="2"/>' +
          '<text x="' + cx + '" y="' + (y - lh / 2 + 14) + '" font-size="17" font-weight="800" text-anchor="middle" fill="#fff">1 base</text>'; }
      return svg + h + '<ellipse cx="' + cx + '" cy="' + (yb - k * lh) + '" rx="' + rx + '" ry="' + ry + '" fill="#cfe3f3" stroke="#3a2a1a" stroke-width="2"/><text x="' + (cx + rx + 6) + '" y="' + (yb - k * lh + 6) + '" font-size="17" font-weight="800" fill="#c0392b">circle</text></svg>'; }
    for (i = 0; i < k; i++) { var yy = yb - i * u, col = c[i % 2];
      h += '<rect x="' + x0 + '" y="' + (yy - u) + '" width="' + w * u + '" height="' + u + '" fill="' + col + '" stroke="#3a2a1a" stroke-width="2"/>' +
        '<polygon points="' + (x0 + w * u) + ',' + (yy - u) + ' ' + (x0 + w * u + dpt * ox) + ',' + (yy - u - dpt * oy) + ' ' + (x0 + w * u + dpt * ox) + ',' + (yy - dpt * oy) + ' ' + (x0 + w * u) + ',' + yy + '" fill="#d9a94e" stroke="#3a2a1a" stroke-width="2"/>';
      for (j = 1; j < w; j++) h += '<line x1="' + (x0 + j * u) + '" y1="' + (yy - u) + '" x2="' + (x0 + j * u) + '" y2="' + yy + '" stroke="#3a2a1a" stroke-width="1"/>';
      h += '<text x="' + (x0 + w * u + dpt * ox + 8) + '" y="' + (yy - u / 2 - 2) + '" font-size="19" font-weight="800" fill="#c0392b">20</text>'; }
    var yt = yb - k * u, top = '<polygon points="' + x0 + ',' + yt + ' ' + (x0 + w * u) + ',' + yt + ' ' + (x0 + w * u + dpt * ox) + ',' + (yt - dpt * oy) + ' ' + (x0 + dpt * ox) + ',' + (yt - dpt * oy) + '" fill="#fde9b8" stroke="#3a2a1a" stroke-width="2"/>';
    for (j = 1; j < w; j++) top += '<line x1="' + (x0 + j * u) + '" y1="' + yt + '" x2="' + (x0 + j * u + dpt * ox) + '" y2="' + (yt - dpt * oy) + '" stroke="#3a2a1a" stroke-width="1"/>';
    for (j = 1; j < dpt; j++) top += '<line x1="' + (x0 + j * ox) + '" y1="' + (yt - j * oy) + '" x2="' + (x0 + w * u + j * ox) + '" y2="' + (yt - j * oy) + '" stroke="#3a2a1a" stroke-width="1"/>';
    return svg + h + top + '</svg>'; };
  var TX = function (x, y, t) { return '<text x="' + x + '" y="' + y + '" font-size="18" text-anchor="middle" font-weight="700" fill="#c0392b">' + t + '</text>'; };
  /* a cylinder with its radius (or diameter) on the top and its height on the side */
  var CYL = function (lr, lh, dia) {
    return '<svg viewBox="0 0 240 230" style="width:min(210px,60vw);max-height:190px;display:block;margin:4px auto" role="img" aria-label="a cylinder">' +
      '<path d="M40 45 L40 180 A70 18 0 0 0 180 180 L180 45" fill="#cfe3f3" stroke="#3a2a1a" stroke-width="3"/>' +
      '<ellipse cx="110" cy="45" rx="70" ry="18" fill="#e6f1fa" stroke="#3a2a1a" stroke-width="3"/>' +
      (dia ? '<line x1="40" y1="45" x2="180" y2="45" stroke="#c0392b" stroke-width="4"/>' + TX(110, 36, lr)
        : '<line x1="110" y1="45" x2="180" y2="45" stroke="#c0392b" stroke-width="4"/><circle cx="110" cy="45" r="4" fill="#3a2a1a"/>' + TX(146, 36, lr)) +
      '<line x1="200" y1="45" x2="200" y2="180" stroke="#c0392b" stroke-width="3" stroke-dasharray="6 4"/>' + TX(222, 118, lh) + '</svg>'; };
  /* a triangle prism: the triangle in front (base and height marked), the length going back */
  var PRISM = function (lb, lt, ll) {
    return '<svg viewBox="0 0 260 230" style="width:min(290px,72vw);max-height:230px;display:block;margin:4px auto" role="img" aria-label="a triangle prism">' +
      '<polygon points="90,110 190,60 240,140 140,190" fill="#ecd29a" stroke="#3a2a1a" stroke-width="2.5"/>' +
      '<polygon points="40,190 140,190 90,110" fill="#fde9b8" stroke="#3a2a1a" stroke-width="3"/>' +
      '<line x1="90" y1="110" x2="90" y2="190" stroke="#c0392b" stroke-width="3" stroke-dasharray="6 4"/>' + TX(70, 160, lt) +
      TX(90, 214, lb) + TX(218, 182, ll) + '</svg>'; };
  var cylShow = function (r, h, dia) { return CYL(dia ? 'd = ' + 2 * r : 'r = ' + r, 'h = ' + h, dia) + tell((dia ? 'd = ' + 2 * r : 'r = ' + r) + ' cm. h = ' + h + ' cm.'); };
  var V = function (r, h) { return +N(3.14 * r * r * h); };
  /* a triangle with b × t even, and t ≠ L (so b × L ÷ 2 is never also the base) */
  var triDims = function () { for (;;) { var b = R(2, 8), t = R(2, 8), L = R(3, 12); if ((b * t) % 2 || t === L) continue; return [b, t, L]; } };
  var prismShow = function (b, t, L) { return PRISM(b + ' wide', t, 'length ' + L) + tell('The triangle: ' + b + ' cm wide, ' + t + ' cm high. The prism is ' + L + ' cm long.'); };
  var I = {
    /* cylinder from r (f: show the rule with the numbers, Level 1 only) */
    cyl: function (f) { var r = R(2, 6), h = R(2, 10);
      return { kind: 'pad', n: V(r, h), max: 6, dec: true, say: 'What is the volume?', show: cylShow(r, h) + (f ? Bs('3.14 × ' + r + ' × ' + r + ' × ' + h + ' = ' + Q) : ''), short: 'cylinder r ' + r + ' h ' + h,
        why: 'Base: 3.14 × ' + r + ' × ' + r + ' = ' + N(3.14 * r * r) + '. × ' + h + ' = <b>' + N(V(r, h)) + '</b> cubic cm.' }; },
    /* cylinder from d: halve first */
    cylD: function () { var r = R(2, 6), h = R(2, 10);
      return { kind: 'pad', n: V(r, h), max: 6, dec: true, say: 'What is the volume?', show: cylShow(r, h, 1), short: 'cylinder d ' + 2 * r + ' h ' + h,
        why: 'r = ' + 2 * r + ' ÷ 2 = ' + r + '. Base: 3.14 × ' + r + ' × ' + r + ' = ' + N(3.14 * r * r) + '. × ' + h + ' = <b>' + N(V(r, h)) + '</b> cubic cm.' }; },
    /* triangle prism */
    tri: function () { var d = triDims(), b = d[0], t = d[1], L = d[2], v = b * t / 2 * L;
      return { kind: 'pad', n: v, max: 4, say: 'What is the volume?', show: prismShow(b, t, L), short: 'prism ' + d.join(','),
        why: 'Base: ' + b + ' × ' + t + ' ÷ 2 = ' + b * t / 2 + '. × ' + L + ' = <b>' + v + '</b> cubic cm.' }; },
    /* back: h from the volume and r */
    back: function () { var r = R(2, 5), h = R(2, 10);
      return { kind: 'pad', n: h, max: 2, say: 'How tall is it?', show: CYL('r = ' + r, 'h = ?') + tell('r = ' + r + ' cm. Volume = ' + N(V(r, h)) + ' cubic cm.'), short: 'back r ' + r,
        why: 'Base: 3.14 × ' + r + ' × ' + r + ' = ' + N(3.14 * r * r) + '. h = volume ÷ base.<br>Check: ' + N(3.14 * r * r) + ' × <b>' + h + '</b> = ' + N(V(r, h)) + '. h = ' + h + ' cm.' }; },
    /* which number is the cylinder's volume? */
    whichV: function () { var r = R(3, 6), h = R(2, 9), t = R(0, 2), right = 3.14 * r * r * h,
        o = t === 0 ? [3.14 * 2 * r * h, 3.14 * 4 * r * r * h] : t === 1 ? [3.14 * 2 * r * h, 3.14 * r * h] : [3.14 * 4 * r * r * h, 3.14 * 2 * r * r * h];
      return G4.shuf({ kind: 'pick', say: 'Which is the volume?', show: cylShow(r, h), opts: [right].concat(o).map(function (v) { return N(v) + ' cubic cm'; }), right: 0, n: N(right) + ' cubic cm', short: 'which cyl ' + r + ',' + h,
        why: '3.14 × ' + r + ' × ' + r + ' × ' + h + ' = <b>' + N(right) + ' cubic cm</b>.' }); },
    /* which number is the prism's volume? */
    whichT: function () { var d = triDims(), b = d[0], t = d[1], L = d[2], right = b * t / 2 * L, k = R(0, 2),
        o = k === 0 ? [b * t * L, b * t / 2] : k === 1 ? [b * t * L, 2 * b * t * L] : [b * t / 2, b * L / 2];
      if (new Set([right].concat(o)).size < 3) o = [b * t * L, b * t / 2];
      return G4.shuf({ kind: 'pick', say: 'Which is the volume?', show: prismShow(b, t, L), opts: [right].concat(o).map(function (v) { return N(v) + ' cubic cm'; }), right: 0, n: right + ' cubic cm', short: 'which prism ' + d.join(','),
        why: b + ' × ' + t + ' ÷ 2 = ' + b * t / 2 + '. × ' + L + ' = <b>' + right + ' cubic cm</b>.' }); },
    /* the water tower */
    word: function () { var r = R(2, 5), h = R(6, 12);
      return { kind: 'pad', n: V(r, h), max: 6, dec: true, say: 'How much water can it hold?', show: CYL('r = ' + r, 'h = ' + h) + tell('The water tower is a cylinder. r = ' + r + ' m. It is ' + h + ' m tall.'), short: 'tower ' + r + ',' + h,
        why: 'Base: 3.14 × ' + r + ' × ' + r + ' = ' + N(3.14 * r * r) + '. × ' + h + ' = <b>' + N(V(r, h)) + '</b> cubic m.' }; }
  };
  /* ---- THE TANK BOARD ON THE PICTURE (M678-S1 2026-12-22, check S1). Two models he works on, on a board beside the tower (on a phone
     the board covers the picture, so every tap is big enough for a finger):
     THE BASE: volume = the base × the height, so first he taps the base: the face that is the same all the way through (the triangle
     of a prism lying on its side, not the rectangle it lies on; the circle of a cylinder). Then he works the volume.
     LAYERS: back from the volume: each layer 1 cm high holds one base. He fills the tank a layer at a time until it holds the volume;
     the number of layers is h. ---- */
  var $1 = function (q) { return document.querySelector(q); }, $$1 = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var BOARD = [3, 3, 60, 96], boxes = function () { BOARD = window.innerWidth < 700 ? [2, 3, 98, 97] : [3, 3, 60, 96]; };
  var frame = function (inner) { return '<div style="position:absolute;left:' + BOARD[0] + '%;top:' + BOARD[1] + '%;width:' + (BOARD[2] - BOARD[0]) + '%;height:' + (BOARD[3] - BOARD[1]) + '%;background:rgba(255,250,240,.95);border:3px solid #7a5a2a;border-radius:8px;box-shadow:0 4px 12px rgba(40,25,5,.45)">' + inner + '</div>'; };
  var onPic = function (inner) { var el = $1('#pvspots'); if (!el) return false; el.innerHTML = frame(inner); if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); return true; };
  var tap = function (q) { var e = $1(q); if (e) e.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
  var face = function (k, on, pts, fill) { return '<polygon data-fc="' + k + '" points="' + pts + '" fill="' + (on ? '#f2c14e' : fill) + '" stroke="#3a2a1a" stroke-width="3" style="cursor:pointer"/>'; };
  /* the shapes with faces he can tap: 0 is always the base */
  var cylFaces = function (on, lr, lh, dia) { var top = 'M60 70 A100 26 0 0 1 260 70 A100 26 0 0 1 60 70 Z';
    return '<path data-fc="1" d="M60 70 L60 230 A100 26 0 0 0 260 230 L260 70 A100 26 0 0 1 60 70 Z" fill="' + (on === 1 ? '#f2c14e' : '#cfe3f3') + '" stroke="#3a2a1a" stroke-width="3" style="cursor:pointer"/>' +
      '<path data-fc="0" d="' + top + '" fill="' + (on === 0 ? '#f2c14e' : '#e6f1fa') + '" stroke="#3a2a1a" stroke-width="3" style="cursor:pointer"/>' +
      (dia ? '<line x1="60" y1="70" x2="260" y2="70" stroke="#c0392b" stroke-width="4" pointer-events="none"/>' + TX(160, 58, lr) : '<line x1="160" y1="70" x2="260" y2="70" stroke="#c0392b" stroke-width="4" pointer-events="none"/>' + TX(210, 58, lr)) +
      '<line x1="282" y1="70" x2="282" y2="230" stroke="#c0392b" stroke-width="3" stroke-dasharray="6 4"/>' + TX(318, 156, lh); };
  var triFaces = function (on, b, t, L) {
    return face(2, on === 2, '20,250 95,135 215,65 140,180', '#d9bf86') + face(1, on === 1, '95,135 215,65 290,180 170,250', '#ecd29a') + face(0, on === 0, '20,250 170,250 95,135', '#fde9b8') +
      '<line x1="95" y1="135" x2="95" y2="250" stroke="#c0392b" stroke-width="3" stroke-dasharray="6 4" pointer-events="none"/>' + TX(76, 205, t) + TX(95, 278, b + ' wide') + TX(262, 240, 'length ' + L); };
  var base = function (shape, d) {   /* d: [r, h] for a cylinder (shape 'c' or 'cd' given d), [b, t, L] for a prism */
    var cyl = shape !== 't', item = cyl ? I.cylFor(d[0], d[1], shape === 'cd') : I.triFor(d[0], d[1], d[2]);
    var it = { kind: 'base', act: true, drawn: 1, n: (cyl ? 'the circle, r ' + d[0] : 'the triangle, ' + d[0] + ' by ' + d[1]), say: 'Tap the base. It is the same all the way through.', short: 'base ' + item.short,
      why: cyl ? 'Every slice is the same <b>circle</b>. So the circle is the base.' : 'Every slice is the same <b>triangle</b>. So the triangle is the base, even lying down.' };
    it.then = { kind: 'pad', n: item.n, max: item.max, dec: item.dec, say: 'Now find the volume.', show: item.tellOnly, short: item.short, why: item.why };
    var draw = function (on) { return '<svg viewBox="0 0 360 300" style="width:100%;height:100%" role="img" aria-label="' + (cyl ? 'a cylinder' : 'a triangle prism lying on its side') + '">' + (cyl ? cylFaces(on, shape === 'cd' ? 'd = ' + 2 * d[0] : 'r = ' + d[0], 'h = ' + d[1], shape === 'cd') : triFaces(on, d[0], d[1], d[2])) + '</svg>'; };
    it.then.sceneHtml = function () { boxes(); return frame(draw(0)); };
    it.draw = function (sc, head, finish) { var on = -1; boxes();
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hck">Check</button></div>');
      var shw = function () { onPic(draw(on)); $1('#rl').innerHTML = on < 0 ? 'Tap a face.' : 'You picked a face.';
        $$1('[data-fc]').forEach(function (q) { q.onclick = function () { on = +q.dataset.fc; STAGE.tone([[520 + on * 60, .05, .08, 'triangle']]); shw(); }; }); };
      $1('#hck').onclick = function () { if (on < 0) { PV.info('Tap a face first.'); return; } finish(on === 0, on === 0 ? it.n : 'face ' + on, $1('#hck'), it.why); };
      shw(); };
    it.auto = function (wrong) { tap('[data-fc="' + (wrong ? 1 : 0) + '"]'); $1('#hck').click(); };
    return it; };
  var layers = function (r, h, alone) {   /* alone: in the check, he works out one layer himself (fresh review m7-lift-3) */
    var A = +N(3.14 * r * r), vol = V(r, h), top = Math.max(h + 2, 8);
    var it = { kind: 'layers', act: true, drawn: 1, n: h, say: 'Fill the tank. Stop at the volume.', show: tell('r = ' + r + ' cm. Volume = ' + N(vol) + ' cubic cm.' + (alone ? '' : '<br>1 layer: 3.14 × ' + r + ' × ' + r + ' = ' + A + '.')), short: 'layers r ' + r + ' v ' + N(vol),
      why: 'One layer holds ' + A + '. ' + N(vol) + ' ÷ ' + A + ' = <b>' + h + '</b> layers. So h = ' + h + ' cm.', pay: 'h = ' + h + ' cm!' };
    it.draw = function (sc, head, finish) { var k = 0; boxes();
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hadd">Add a layer</button><button class="trade brk" id="hun">Undo</button><button class="trade" id="hck">Check</button></div>');
      var shw = function () { var lh = 220 / top, hh = '<svg viewBox="0 0 360 300" style="width:100%;height:100%" role="img" aria-label="a tank, ' + k + ' layers of water">';
        hh += '<rect x="90" y="' + (260 - top * lh) + '" width="180" height="' + top * lh + '" fill="#f6efe2" stroke="#3a2a1a" stroke-width="3"/>';
        for (var i = 0; i < k; i++) hh += '<rect x="92" y="' + (258 - (i + 1) * lh) + '" width="176" height="' + (lh - 2) + '" fill="' + (i % 2 ? '#5aa0d8' : '#7cb7e4') + '"/>';
        for (i = 0; i <= top; i++) hh += '<line x1="272" y1="' + (260 - i * lh) + '" x2="' + (i % 5 ? 282 : 290) + '" y2="' + (260 - i * lh) + '" stroke="#3a2a1a" stroke-width="2"/>' + (i % 2 ? '' : '<text x="300" y="' + (265 - i * lh) + '" font-size="13" font-weight="800" fill="#3a2a1a">' + i + '</text>');
        onPic(hh + '<text x="180" y="290" font-size="15" font-weight="800" text-anchor="middle" fill="#3a2a1a">' + (alone ? 'Each layer is 1 cm high' : '1 layer = ' + A + ' cubic cm') + '</text></svg>');
        $1('#rl').innerHTML = k ? '<b>' + k + '</b>' + (k === 1 ? ' layer' : ' layers') : 'How many layers make ' + N(vol) + '?'; };   /* no running total: he works out how many layers (fresh review) */
      $1('#hadd').onclick = function () { if (k >= top) { PV.info('The tank is full.'); return; } k++; STAGE.tone([[420 + k * 40, .05, .1, 'sine']]); shw(); };
      $1('#hun').onclick = function () { if (k) k--; shw(); };
      $1('#hck').onclick = function () { if (!k) { PV.info('Add a layer first.'); return; } finish(k === h, k + ' layers', $1('#hck'), (k !== h ? k + ' layers hold ' + N(A * k) + '. ' : '') + it.why); };
      shw(); };
    it.auto = function (wrong) { for (var i = 0; i < (wrong ? h - 1 : h); i++) tap('#hadd'); $1('#hck').click(); };
    return it; };
  I.cylFor = function (r, h, dia) { var x = I.cyl(); x.n = V(r, h); x.short = 'cylinder ' + (dia ? 'd ' + 2 * r : 'r ' + r) + ' h ' + h; x.tellOnly = tell((dia ? 'd = ' + 2 * r : 'r = ' + r) + ' cm. h = ' + h + ' cm.');
    x.why = (dia ? 'r = ' + 2 * r + ' ÷ 2 = ' + r + '. ' : '') + 'Base: 3.14 × ' + r + ' × ' + r + ' = ' + N(3.14 * r * r) + '. × ' + h + ' = <b>' + N(V(r, h)) + '</b> cubic cm.'; return x; };
  I.triFor = function (b, t, L) { var v = b * t / 2 * L; return { n: v, max: 4, short: 'prism ' + [b, t, L].join(','), tellOnly: tell('The triangle: ' + b + ' cm wide, ' + t + ' cm high. The prism is ' + L + ' cm long.'),
    why: 'Base: ' + b + ' × ' + t + ' ÷ 2 = ' + b * t / 2 + '. × ' + L + ' = <b>' + v + '</b> cubic cm.' }; };
  /* WHICH HOLDS MORE (fresh review: the base tap alone is a look-and-tap): two tanks on the board; he works out both volumes and taps
     the one that holds more. Half the time the taller one holds less (r counts twice). */
  var more = function (prism) {
    var A, Bv, a, b; for (;;) { if (prism) { a = triDims(); b = triDims(); A = a[0] * a[1] / 2 * a[2]; Bv = b[0] * b[1] / 2 * b[2]; }
      else { a = [R(2, 6), R(2, 10)]; b = [R(2, 6), R(2, 10)]; A = V(a[0], a[1]); Bv = V(b[0], b[1]); }
      if (Math.abs(A - Bv) / Math.max(A, Bv) < 0.12) continue; var tallA = prism ? a[2] > b[2] : a[1] > b[1]; if ((A > Bv) === tallA && R(0, 2)) continue; break; }
    var big = A > Bv ? 0 : 1, nm = ['the left one', 'the right one'];
    var lab = function (x) { return prism ? 'triangle ' + x[0] + ' wide, ' + x[1] + ' high, length ' + x[2] : 'radius ' + x[0] + ', height ' + x[1]; };
    var it = { kind: 'more', act: true, drawn: 1, n: nm[big] + ' (' + N(Math.max(A, Bv)) + ')', say: 'Which tank holds more? Tap it.', short: 'more ' + lab(a) + ' / ' + lab(b),
      show: tell('Left: ' + lab(a) + ' cm.<br>Right: ' + lab(b) + ' cm.'),
      why: 'Left: ' + (prism ? a[0] + ' × ' + a[1] + ' ÷ 2 × ' + a[2] : '3.14 × ' + a[0] + ' × ' + a[0] + ' × ' + a[1]) + ' = ' + N(A) + '. Right: ' + (prism ? b[0] + ' × ' + b[1] + ' ÷ 2 × ' + b[2] : '3.14 × ' + b[0] + ' × ' + b[0] + ' × ' + b[1]) + ' = ' + N(Bv) + '. <b>' + nm[big].charAt(0).toUpperCase() + nm[big].slice(1) + '</b> holds more.', pay: 'Yes, that one holds more!' };
    it.then = { kind: 'pad', n: Math.max(A, Bv), max: 6, dec: true, say: 'How much does the bigger one hold?', show: tell(lab(big ? b : a) + ' cm.'), short: 'more v ' + N(Math.max(A, Bv)), why: it.why };   /* the board does the work: he finds the volume (fresh review 2) */
    var tank = function (x, cx, on, kk) { var g = '<g data-mo="' + kk + '" style="cursor:pointer">';
      var k = 12, lb = function (X, Y, t) { return '<text x="' + X + '" y="' + Y + '" font-size="18" font-weight="800" text-anchor="middle" fill="#c0392b" pointer-events="none">' + t + '</text>'; };   /* one scale for both tanks: what looks bigger is bigger (fresh review 2) */
      if (prism) { var w = x[0] * k, ht = x[1] * k, dx = x[2] * k * 0.5, dy = x[2] * k * 0.3, y = 255, x0 = cx - (w + dx) / 2,
          L0 = [x0, y], R0 = [x0 + w, y], T0 = [x0 + w / 2, y - ht], R1 = [R0[0] + dx, y - dy], T1 = [T0[0] + dx, T0[1] - dy], P = function (q) { return q.join(','); };
        g += '<polygon points="' + [R0, R1, T1, T0].map(P).join(' ') + '" fill="' + (on ? '#f2c14e' : '#ecd29a') + '" stroke="#3a2a1a" stroke-width="2.5"/><polygon points="' + [L0, R0, T0].map(P).join(' ') + '" fill="' + (on ? '#f7d77a' : '#fde9b8') + '" stroke="#3a2a1a" stroke-width="2.5"/>' +
          lb(cx, y + 17, x[0] + ' wide') + lb(x0 + w / 2, y - ht / 3, x[1]) + lb(cx, y + 37, 'length ' + x[2]); }
      else { var rw = x[0] * k, hh = x[1] * k, yb = 250, ry = rw * 0.25; g += '<path d="M' + (cx - rw) + ' ' + (yb - hh) + ' L' + (cx - rw) + ' ' + yb + ' A' + rw + ' ' + ry + ' 0 0 0 ' + (cx + rw) + ' ' + yb + ' L' + (cx + rw) + ' ' + (yb - hh) + ' Z" fill="' + (on ? '#f2c14e' : '#cfe3f3') + '" stroke="#3a2a1a" stroke-width="2.5"/><ellipse cx="' + cx + '" cy="' + (yb - hh) + '" rx="' + rw + '" ry="' + ry + '" fill="' + (on ? '#f7d77a' : '#e6f1fa') + '" stroke="#3a2a1a" stroke-width="2.5"/>' +
        '<line x1="' + cx + '" y1="' + (yb - hh) + '" x2="' + (cx + rw) + '" y2="' + (yb - hh) + '" stroke="#c0392b" stroke-width="2.5" pointer-events="none"/>' + lb(cx + rw / 2, yb - hh - ry - 5, 'r ' + x[0]) + lb(cx, yb - hh / 2 + 5, 'h ' + x[1]); }
      return g + '<rect x="' + (cx - 85) + '" y="20" width="170" height="270" fill="rgba(0,0,0,0)"/></g>'; };
    it.draw = function (sc, head, finish) { var on = -1; boxes();
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hck">Check</button></div>');
      var shw = function () { onPic('<svg viewBox="0 0 360 300" style="width:100%;height:100%" role="img" aria-label="two tanks">' + tank(a, 90, on === 0, 0) + tank(b, 270, on === 1, 1) + '<text x="90" y="34" font-size="17" font-weight="800" text-anchor="middle" fill="#3a2a1a">Left</text><text x="270" y="34" font-size="17" font-weight="800" text-anchor="middle" fill="#3a2a1a">Right</text></svg>');
        $1('#rl').innerHTML = on < 0 ? 'Work out both. Then tap one.' : 'You picked ' + nm[on] + '.';
        $$1('[data-mo]').forEach(function (q) { q.onclick = function () { on = +q.dataset.mo; STAGE.tone([[520 + on * 80, .05, .08, 'triangle']]); shw(); }; }); };
      $1('#hck').onclick = function () { if (on < 0) { PV.info('Tap a tank first.'); return; } finish(on === big, nm[on], $1('#hck'), it.why); };
      shw(); };
    it.then.sceneHtml = function () { boxes(); return frame('<svg viewBox="0 0 360 300" style="width:100%;height:100%" role="img" aria-label="two tanks">' + tank(a, 90, big === 0, 0) + tank(b, 270, big === 1, 1) + '</svg>'); };
    it.auto = function (wrong) { tap('[data-mo="' + (wrong ? 1 - big : big) + '"]'); $1('#hck').click(); };
    return it; };
  I.more = function () { return more(false); };
  I.moreT = function () { return more(true); };
  I.bc = function () { return base('c', [R(2, 6), R(2, 10)]); };
  I.bcD = function () { return base('cd', [R(2, 6), R(2, 10)]); };
  I.bt = function () { return base('t', triDims()); };
  I.lay = function (alone) { return layers(R(2, 5), R(2, 9), alone); };
  var LEVELS = [
    { name: 'Level 1: cylinders', n: 6, gen: function (k) { return [I.more, I.cyl, I.lay, I.bcD, I.whichV, I.more][k](); } },
    { name: 'Level 2: triangle prisms', n: 6, gen: function (k) { return [I.bt, I.tri, I.moreT, I.lay, I.whichT, I.moreT][k](); } },
    { name: 'Level 3: all of it', n: 6, gen: function (k) { return [I.lay, I.more, I.back, I.bt, I.moreT, I.lay][k](); } }
  ];
  var checkSet = function () { return [I.more(), I.whichV(), I.lay(true), I.tri(), I.moreT(), I.cylD()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The water tower', run: function (sc) {
    PV.show(sc, STAGE.say('How much <em>water</em> fits?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The town gets its water from this tower.</p><p>Inside is a big round tank: a cylinder.</p><p>How much water does it hold?</p><p>Today you find out.</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The water tower', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'A box tank holds how many cubes?', show: Bs('5 by 4, and 3 tall'), opts: ['12', '60', '20'], right: 1, n: '60',
      why: 'One layer: 5 × 4 = 20 cubes. 3 layers: 20 × 3 = <b>60</b>.', pay: '60 cubes!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 50.24, max: 4, dec: true, say: 'Warm-up! The area of a circle.', show: Bs('r = 4: 3.14 × 4 × 4 = ' + Q), short: '3.14 × 4 × 4', why: '4 × 4 = 16. 3.14 × 16 = <b>50.24</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 120, max: 3, say: 'Warm-up! The volume of a box.', show: Bs('4 × 5 × 6 = ' + Q), short: '4 × 5 × 6', why: '4 × 5 = 20. 20 × 6 = <b>120</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: base × height', run: function (sc) {
    G4.worked(sc, 'Volume: the <em>base</em> × the height.', [STACK(1) + Bs('base: 5 × 4 = 20'), STACK(3) + Bs('20 × 3 = 60'), STACK(3, true) + Bs('volume = base × h')],
      ['The bottom layer is the base: 5 × 4 = 20 cubes.', 'Stack 3 layers. Each holds 20: 20 × 3 = 60.', 'A cylinder stacks the same way. Its base is a circle.'], 'Volume = the area of the base × the height.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: a cylinder', run: function (sc) {
    var c = CYL('r = 2', 'h = 5');
    G4.worked(sc, 'A cylinder: the base is a <em>circle</em>.', [c, c + Bs('3.14 × 2 × 2 = 12.56'), c + Bs('12.56 × 5 = 62.8')],
      ['A can is a cylinder. Its base is a circle.', 'The base: 3.14 × r × r = 12.56.', 'Times the height: 62.8 cubic cm.'], 'Cylinder: 3.14 × r × r × h.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: a triangle prism', run: function (sc) {
    var p = PRISM('4 wide', 3, 'length 10');
    G4.worked(sc, 'A triangle prism: <em>÷ 2</em> for the base.', [p, p + Bs('4 × 3 ÷ 2 = 6'), p + Bs('6 × 10 = 60')],
      ['The end is a triangle: 4 wide, 3 high.', 'Its area is the base: 4 × 3 ÷ 2 = 6.', 'Lying down, the length is its height: 6 × 10 = 60.'], 'Triangle prism: wide × high ÷ 2 × length.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: back to h', run: function (sc) {
    var c = CYL('r = 2', 'h = ?');
    G4.worked(sc, 'Know the volume? <em>Divide</em> by the base.', [c + Bs('volume = 37.68'), c + Bs('3.14 × 2 × 2 = 12.56'), c + Bs('37.68 ÷ 12.56'), c + Bs('3768 ÷ 1256 = 3'), c + Bs('12.56 × 3 = 37.68 ✓')],
      ['The volume is 37.68. r = 2. How tall?', 'First the base: 12.56.', 'h = volume ÷ base.', 'Move both points 2 places: 3768 ÷ 1256 = 3.', 'Check: 12.56 × 3 = 37.68. h = 3 cm.'], 'h = the volume ÷ the base.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['First the base, then × h.', false]; PV.ask(sc, I.cyl(1), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The base uses r two times.', true];
    PV.ask(sc, { kind: 'who', say: 'r = 3 cm, h = 10 cm. The volume?', show: CYL('r = 3', 'h = 10'),
      opts: [{ name: 'Avrumi', say: '94.2. 3.14 × 3 × 10.', pic: PIC.avrumi }, { name: 'Binyamin', say: '188.4. 3.14 × 6 × 10.', pic: PIC.binyamin }, { name: 'Yehuda', say: '282.6. 3.14 × 3 × 3 × 10.', pic: PIC.yehuda }], right: 2,
      why: 'Base: 3.14 × 3 × 3 = 28.26. × 10 = <b>282.6</b>.<br>Avrumi used r once. Binyamin used d.', pay: 'Yehuda is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Slice it like a loaf. What shape is each slice?', true]; PV.ask(sc, base('t', [6, 4, 10]), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each layer holds one base.', true]; PV.ask(sc, layers(3, 5), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five water holders: [name, what we know, the unit, what we find, right way, two slips] */
  var BIG = [
    ['The water tower', 'r = 5 m, h = 12 m', 'm', 'the volume', '3.14 × 5 × 5 × 12', ['3.14 × 10 × 12', '3.14 × 5 × 12']],
    ['The horse trough', 'its end a triangle 4 feet wide, 2 feet high. It is 10 feet long', 'feet', 'the volume', '4 × 2 ÷ 2 × 10', ['4 × 2 × 10', '4 × 2 ÷ 2']],
    ['The rain barrel', 'd = 6 feet, h = 4 feet', 'feet', 'the volume', '3.14 × 3 × 3 × 4', ['3.14 × 6 × 6 × 4', '3.14 × 6 × 4']],
    ['The round tank', 'r = 10 cm, volume = 1570 cubic cm', 'cm', 'the height', '1570 ÷ 314', ['1570 × 314', '1570 − 314']],
    ['The water tank', 'a box: 5 m by 4 m, 3 m tall', 'm', 'the volume', '5 × 4 × 3', ['5 + 4 + 3', '5 × 4 × 3 ÷ 2']]
  ], bi = 0, bst = 0;
  var val = function (e) { var m = e.split(' '), v = +m[0]; for (var k = 1; k < m.length; k += 2) { var x = +m[k + 1]; v = m[k] === '×' ? v * x : m[k] === '÷' ? v / x : m[k] === '+' ? v + x : v - x; } return Math.round(v * 1000) / 1000; };
  var WHY = ['The base: 3.14 × 5 × 5. Then × 12', 'The base is a triangle: 4 × 2 ÷ 2. Then × 10', 'r = 6 ÷ 2 = 3. The base: 3.14 × 3 × 3. Then × 4', 'The base: 3.14 × 10 × 10 = 314. h = volume ÷ base', 'A box: length × width × height'];
  S.push({ id: 'big', sec: 'build', label: 'Water holders', run: function bigRun(sc) {
    var o = BIG[bi], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five water holders for the town.'); window.__big = { ask: true }; STAGE.item();
    var story = tell(o[0] + ': ' + o[1] + '. Find ' + o[3] + '.'), v = val(o[4]), un = o[3] === 'the volume' ? 'cubic ' + o[2] : o[2];
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Step ' + (bi + 1) + ': which one finds it?', show: story, opts: [o[4]].concat(o[5]), right: 0, n: o[4], short: 'holder ' + (bi + 1), why: WHY[bi] + ': <b>' + o[4] + '</b>.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: v, max: 5, dec: true, say: 'Step ' + (bi + 1) + ': work it out.', show: story + Bs(o[4] + ' = ' + Q), short: o[4], pay: N(v) + ' ' + un + '!', why: o[4] + ' = <b>' + N(v) + '</b> ' + un + '.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[3] + ': ' + o[4] + ' = ' + N(v) + ' ' + un }); bi++; bst = 0; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: PRISM('4 wide', 3, 'length 10') + G4.oopsShow(PIC.avrumi, 'Avrumi', 'Volume = 4 × 3 × 10 = 120 ?'),
      opts: ['The end is a triangle. He forgot ÷ 2.', 'He should add: 4 + 3 + 10.', 'He should use 3.14.'], right: 0, n: 'forgot ÷ 2',
      why: 'A triangle is half of a rectangle: 4 × 3 ÷ 2 = 6. Then × 10.', pay: 'Half!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 60, max: 3, say: 'Fix it. What is the volume?', show: PRISM('4 wide', 3, 'length 10'), short: 'fix', why: '4 × 3 ÷ 2 = 6. 6 × 10 = <b>60</b> cubic cm.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 21.98, max: 4, dec: true, say: 'd = 7 cm. Find the circumference.', show: Bs('3.14 × 7 = ' + Q), short: 'around d 7', why: '3.14 × 7 = <b>21.98</b> cm.' },
      { kind: 'pad', n: 30, max: 2, say: 'A $20 book now costs $26. Up by what percent?', show: Bs('$20 → $26'), short: '20 to 26', why: 'Up $6. 6 ÷ 20 = 0.3 = <b>30</b>%.' },
      { kind: 'pad', n: 4, max: 2, say: 'Solve. What is n?', show: Bs('5n − 6 = 14'), short: '5n − 6 = 14', why: 'Add 6: 5n = 20. Divide by 5: n = <b>4</b>.' },
      { kind: 'pad', n: 240, max: 3, say: 'How far is it really?', show: tell('On the map, 1 cm is 40 km. Two towns are 6 cm apart.'), short: '6 cm at 40', why: '6 × 40 = <b>240</b> km.' },
      I.cyl()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Volume: the <em>base</em> × the height.', pic: PIC.scene, alt: PIC.alt, title: 'Your water holders', home: 'Find a can at home. Measure across and up. Work out its volume.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, work: true }, photos: [[PIC.scene, PIC.alt]], id: 'g7-geo8', skill: 'I can find the volume of a prism and a cylinder.', builds: 'Level 7: the circumference and area of a circle', grower: { label: 'Water holders', slots: 40 }, screens: S }); });
})();
