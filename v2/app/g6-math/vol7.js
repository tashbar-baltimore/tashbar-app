/* v2/app/g6-math/vol7.js: Level 6 Math, surface area and volume of a box (MATH.GEO.L07.02 on the map; 6.G.A.2, 6.G.A.4, Harcourt ch. 21).
   I can find the surface area and the volume of a box. Builds on g5-math vol6 (volume by cube layers) and g6-math area7 (areas).
   Story (scene mode, 2026-12-21): the prize booth at the Chanukah fair: candy cubes fill the prize boxes in layers (volume), wrapping
   paper covers their six faces (surface area). He taps the layer the candies come up to, and finds the two faces of each size on the
   box opened flat. Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows): no big moment, oops or mixed review.
   Model (traditional, RULES 18): the box drawn with its length, width and height; the net: six faces in three matching pairs
   (top and bottom, front and back, two sides), so surface area = 2 × (l × w + l × h + w × h); volume = l × w × h.
   Kinds: pad (surface area, volume, a half in one side, the missing height, a cube), pick (which do you need: surface area,
   volume, or the length around; which sum finds the surface area), who.
   Torah Math: the Aron, 2½ by 1½ by 1½ amos (Shemos 25:10).
   Two-right test (PROMPT-V6 section 4): l, w and h are always three different numbers, so 'a wrong pair' (w × w for w × h) never
   equals the right sum; each need-story is right for one choice only (paper all over, filling inside, a strip around the top edge).
   Mistake met head-on: surface area found as l × w × h. Big moment: five mishloach manos boxes.
   Who's right? turn: Binyamin (ratio7 Avrumi, fdp7 Binyamin, pct7 Dovid, stat7 Tzvi, area7 Yehuda; prob7 Yehuda, quad7 Avrumi). Oops: Tzvi. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/m2-fair-ground-bg.webp', alt: 'The school yard at dusk set up for the Chanukah fair: three empty booths, string lights and a stage with a menorah',
    gift: '/pics/m2-cut-wrapped-box.webp', giftAlt: 'A small box wrapped in blue and silver paper with a white ribbon', dovid: '/pics/core-c45-cast-dovid.webp',
    binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var fx = function (v) { return +v.toFixed(3); };
  var txt = function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" font-size="15" font-weight="800" text-anchor="' + (a || 'middle') + '" fill="#3a2510">' + s + '</text>'; };
  /* three different whole numbers for l, w, h */
  var dims = function (lo, hi) { var l = R(lo, hi), w, h; do { w = R(lo, hi); } while (w === l); do { h = R(lo, hi); } while (h === l || h === w); return [l, w, h]; };
  var sa = function (l, w, h) { return fx(2 * (l * w + l * h + w * h)); };
  /* the box: front face l by h, the depth w drawn slanting back. Labels: l under the front, h at the left, w on the slant. */
  var box = function (l, w, h, u) { u = u || 'in'; var m = Math.max(l + w * 0.5, 1), k = Math.min(200 / m, 120 / (h + w * 0.4)), X = 40, Y = 160, L = l * k, H = h * k, dx = w * k * 0.5, dy = w * k * 0.4;
    var f = 'stroke="#7a4a12" stroke-width="3" stroke-linejoin="round"';
    return '<div style="text-align:center" data-box="' + l + ',' + w + ',' + h + '"><svg width="300" height="190" viewBox="0 0 300 190" role="img" aria-label="a box ' + l + ' long, ' + w + ' wide, ' + h + ' high">' +
      '<polygon points="' + X + ',' + (Y - H) + ' ' + (X + dx) + ',' + (Y - H - dy) + ' ' + (X + L + dx) + ',' + (Y - H - dy) + ' ' + (X + L) + ',' + (Y - H) + '" fill="#f9e3b4" ' + f + '/>' +
      '<polygon points="' + (X + L) + ',' + Y + ' ' + (X + L) + ',' + (Y - H) + ' ' + (X + L + dx) + ',' + (Y - H - dy) + ' ' + (X + L + dx) + ',' + (Y - dy) + '" fill="#e8b96a" ' + f + '/>' +
      '<rect x="' + X + '" y="' + (Y - H) + '" width="' + L + '" height="' + H + '" fill="#f6d79a" ' + f + '/>' +
      txt(X + L / 2, Y + 20, l + ' ' + u) + txt(X - 6, Y - H / 2 + 5, h + ' ' + u, 'end') + txt(X + L + dx / 2 + 8, Y - dy / 2 + 6, w + ' ' + u, 'start') + '</svg></div>'; };
  /* the net: six faces, matching pairs in the same colour (teach only) */
  var net = function (l, w, h) { var k = 13, C = ['#f6d79a', '#bfe3c0', '#c9dcf5'], X = 10, Y = 8, W = w * k, L = l * k, H = h * k;
    var r = function (x, y, a, b, c, s) { return '<rect x="' + x + '" y="' + y + '" width="' + a + '" height="' + b + '" fill="' + c + '" stroke="#7a4a12" stroke-width="2"/>' + (s ? txt(x + a / 2, y + b / 2 + 5, s) : ''); };
    var tw = 2 * W + 2 * L + 20, th = 2 * W + H + 16;
    return '<div style="text-align:center"><svg width="' + Math.min(320, tw) + '" viewBox="0 0 ' + tw + ' ' + th + '" role="img" aria-label="the six faces of the box laid flat">' +
      r(X + W, Y, L, W, C[0], 'top') + r(X, Y + W, W, H, C[2], 'side') + r(X + W, Y + W, L, H, C[1], 'front') + r(X + W + L, Y + W, W, H, C[2], 'side') + r(X + 2 * W + L, Y + W, L, H, C[1], 'back') + r(X + W, Y + W + H, L, W, C[0], 'bottom') + '</svg></div>'; };
  /* ---- the prize booth at the fair (scene mode, 2026-12-21). Volume: candy cubes (m2-cut-candy-cube) fill a prize box in layers. On
     the left, one layer seen from above (l by w candies); on the right, the box from the front, one row of candies for each layer. He
     taps the layer the candies come up to: so many candies ÷ one layer. Surface area: the box opened flat (its six faces, drawn to
     size); he finds the two faces of each size, one pair at a time; each pair he finds is covered in paper. ---- */
  var CANDY = '/pics/m2-cut-candy-cube.webp', ASP = 619 / 1100;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var panel = '<div style="position:absolute;left:2%;top:3%;width:96%;height:94%;border-radius:18px;background:rgba(255,250,235,.7);pointer-events:none"></div>';
  var candy = function (x, y, w) { return '<img src="' + CANDY + '" alt="" style="position:absolute;left:' + (x - w * .65) + '%;top:' + (y - w * .65 / ASP) + '%;width:' + w * 1.3 + '%;pointer-events:none">'; };
  /* o = { l, w, hmax, at (layers filled), tap } */
  var crate = function (o) { var h = panel, l = o.l, w = o.w, n = o.hmax;
    /* the layer, from above: cell size c (in width %), at left 5..40 */
    var c = Math.min(34 / l, 60 * ASP / w), x0 = 22 - c * l / 2, y0 = 50 - c / ASP * w / 2;
    h += '<div class="pv-vlab" style="left:22%;top:' + (y0 - 6) + '%">One layer, from above</div>';
    h += '<div style="position:absolute;left:' + x0 + '%;top:' + y0 + '%;width:' + c * l + '%;height:' + c / ASP * w + '%;background:#f6d79a;border:3px solid #7a4a12;box-sizing:border-box;pointer-events:none"></div>';
    for (var i = 0; i < l; i++) for (var j = 0; j < w; j++) h += candy(x0 + c * (i + .5), y0 + c / ASP * (j + .5), c * .7);
    /* the box, from the front: l wide, n layers tall, at right 50..95 */
    var d = Math.min(38 / l, 80 * ASP / n), X0 = 72 - d * l / 2, Y1 = 90, Y0 = Y1 - d / ASP * n;
    h += '<div class="pv-vlab" style="left:72%;top:' + (Y0 - 5) + '%">The box, from the front</div>';
    h += '<div style="position:absolute;left:' + X0 + '%;top:' + Y0 + '%;width:' + d * l + '%;height:' + (Y1 - Y0) + '%;background:#f6d79a;border:3px solid #7a4a12;box-sizing:border-box;pointer-events:none"></div>';
    for (var k = 1; k < n; k++) h += '<div style="position:absolute;left:' + X0 + '%;width:' + d * l + '%;top:' + (Y1 - d / ASP * k) + '%;border-top:2px dashed #7a4a12;pointer-events:none"></div>';
    for (k = 0; k < (o.at || 0); k++) for (i = 0; i < l; i++) h += candy(X0 + d * (i + .5), Y1 - d / ASP * (k + .5), d * .7);
    if (o.tap) for (k = 1; k <= n; k++) h += '<button class="pv-lyr' + (k === o.at ? ' on' : '') + '" data-ly="' + k + '" style="left:' + (X0 + d * l + 1) + '%;top:' + (Y1 - d / ASP * k) + '%;height:' + d / ASP + '%">' + k + '</button>';
    else h += '<div class="pv-vlab" style="left:' + (X0 + d * l + 4) + '%;top:' + (Y1 + Y0) / 2 + '%">' + n + ' layers</div>';
    var host = $('#pvspots'); if (host) host.innerHTML = h; };
  /* the act: so many candies fill the box; tap the layer they come up to */
  var layerAct = function (o) { o = o || {}; var l = o.l || R(3, 6), w = o.w || R(2, 4), h = o.h || R(2, 6), n = Math.max(h + 1, Math.min(8, h + R(1, 3))), V = l * w * h;
    var it = { kind: 'layers', act: true, drawn: 1, l: l, w: w, h: h, hmax: n, V: V, ans: h, n: h + ' layers', who: o.who,
      say: o.say || V + ' candies fill the box. How many layers?', show: tell('Count one layer. Then tap the top layer.'), short: 'layers ' + V, pay: o.pay || h + ' layers!',
      why: 'One layer: ' + l + ' × ' + w + ' = ' + l * w + '. ' + V + ' ÷ ' + l * w + ' = <b>' + h + ' layers</b>.' };
    it.draw = function (sc, head, finish, quiet) { var at = 0;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="lyk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { crate({ l: l, w: w, hmax: n, at: at, tap: true }); $('#rl').textContent = at ? at + ' layers: ' + at * l * w + ' candies' : 'Tap a layer number in the box.';
        $$('[data-ly]').forEach(function (b) { b.onclick = function () { at = +b.dataset.ly; STAGE.tone([[360 + at * 40, .05, .08, 'sine']]); draw(); }; }); };
      $('#lyk').onclick = function () { if (!at) { PV.info('Tap a layer first.'); return; } finish(at === h, at, $('#lyk'), it.why); };
      draw(); };
    it.auto = function (wrong) { $('[data-ly="' + (wrong ? (h < n ? h + 1 : h - 1) : h) + '"]').click(); $('#lyk').click(); };
    return it; };
  /* the net: [left side w][front l][right side w][back l] across; top and bottom l by w above and below the front */
  var FACE = function (l, w, h) { return { top: [w, 0, l, w], bottom: [w, w + h, l, w], front: [w, w, l, h], back: [2 * w + l, w, l, h], left: [0, w, w, h], right: [w + l, w, w, h] }; };
  var PAIR = { lw: ['top', 'bottom'], lh: ['front', 'back'], wh: ['left', 'right'] };
  var flat = function (o) { var l = o.l, w = o.w, h = o.h, F = FACE(l, w, h), U = Math.min(82 / (2 * l + 2 * w), 80 * ASP / (2 * w + h)), X0 = 50 - U * (l + w), Y0 = 50 - U / ASP * (2 * w + h) / 2, hh = panel;
    Object.keys(F).forEach(function (k) { var f = F[k], cl = (o.cover && o.cover[k]) || '';
      var st = 'left:' + (X0 + f[0] * U) + '%;top:' + (Y0 + f[1] * U / ASP) + '%;width:' + f[2] * U + '%;height:' + f[3] * U / ASP + '%';
      hh += (o.tap && !cl ? '<button class="pv-face" data-fc="' + k + '" aria-label="the ' + k + ' face" style="' + st + '"></button>' : '<div class="pv-face ' + cl + '" style="' + st + '">' + (o.lab && o.lab[k] ? '<b>' + o.lab[k] + '</b>' : '') + '</div>'); });
    /* the side lengths, on the edges of the front face and the top */
    hh += '<div class="pv-vlab" style="left:' + (X0 + (w + l / 2) * U) + '%;top:' + (Y0 - 4) + '%">' + l + ' in</div>' +
      '<div class="pv-vlab" style="left:' + (X0 + (w + l) * U + 3.5) + '%;top:' + (Y0 + w / 2 * U / ASP) + '%">' + w + ' in</div>' +
      '<div class="pv-vlab" style="left:' + (X0 - 4) + '%;top:' + (Y0 + (w + h / 2) * U / ASP) + '%">' + h + ' in</div>';
    var host = $('#pvspots'); if (host) host.innerHTML = hh; };
  var SIZE = function (l, w, h, p) { return p === 'lw' ? [l, w] : p === 'lh' ? [l, h] : [w, h]; };
  /* the act: wrap the box: find the two faces of each size */
  var wrapAct = function (o) { o = o || {}; var d = o.d || dims(2, 7), l = d[0], w = d[1], h = d[2], order = ['lw', 'lh', 'wh'].sort(function () { return Math.random() - .5; });
    var SA = 2 * (l * w + l * h + w * h);
    var it = { kind: 'wrap', act: true, drawn: 1, l: l, w: w, h: h, order: order.slice(), ans: SA, n: SA + ' square inches', who: o.who, say: o.say || 'Wrap the box. Find the two faces of each size.',
      show: tell('The box is opened flat.'), short: 'wrap ' + l + ',' + w + ',' + h, pay: o.pay || 'All six faces: ' + SA + ' square inches!',
      why: 'Top and bottom: ' + l + ' × ' + w + '. Front and back: ' + l + ' × ' + h + '. Two sides: ' + w + ' × ' + h + '. Each size twice: <b>' + SA + '</b> square inches.' };
    it.draw = function (sc, head, finish, quiet) { var k = 0, cover = {}, got = [], lab = {};
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { var p = order[k];
        flat({ l: l, w: w, h: h, tap: !!p, cover: Object.assign({}, cover, got.length ? (function () { var x = {}; x[got[0]] = 'pick'; return x; })() : {}), lab: lab });
        if (p) { var s = SIZE(l, w, h, p); $('#rl').textContent = 'Tap the two faces that are ' + s[0] + ' in by ' + s[1] + ' in.'; }
        $$('[data-fc]').forEach(function (b) { b.onclick = function () { var f = b.dataset.fc, p2 = order[k], s2 = SIZE(l, w, h, p2);
          if (PAIR[p2].indexOf(f) < 0) { finish(false, f, b, 'That face is not ' + s2[0] + ' by ' + s2[1] + '. The ' + s2[0] + ' by ' + s2[1] + ' faces are the ' + PAIR[p2].join(' and the ') + '.'); return; }
          if (got.indexOf(f) >= 0) return; got.push(f); STAGE.tone([[420 + k * 60, .05, .08, 'sine']]);
          if (got.length === 2) { got.forEach(function (x) { cover[x] = 'c' + k; lab[x] = s2[0] * s2[1]; }); got = []; k++;
            if (k === 3) { draw(); $('#rl').innerHTML = '2 × (' + l * w + ' + ' + l * h + ' + ' + w * h + ') = <b>' + SA + '</b> square inches'; finish(true, SA, b, it.why); return; } }
          draw(); }; }); };
      draw(); };
    it.auto = function (wrong) { var step = 0, go = function () { var p = order[step >> 1]; if (!p) return; if (wrong && step === 2) { var bad = PAIR[order[2]][0]; $('[data-fc="' + bad + '"]').click(); return; }
        $('[data-fc="' + PAIR[p][step & 1] + '"]').click(); step++; if (step < 6) setTimeout(go, 15); }; go(); };
    return it; };
  var NEED = ['The surface area', 'The volume', 'The length around'];
  var STORY = [
    ['Wrap the gift box in paper.', 'Paint every side of the crate.', 'Cover the box with felt, all over.', 'Glue paper on all six faces.'],
    ['Fill the box with sugar cubes.', 'Fill the fish tank with water.', 'Pack the crate full of sand.', 'Fill the box with popcorn.'],
    ['Put a ribbon once around the edge of the lid.', 'Glue a gold strip around the top edge.', 'Put tape around the edge of the lid.', 'Run a string once around the top edge.']
  ];
  var bagK = [], kb = function () { if (!bagK.length) bagK = [0, 1, 2].sort(function () { return Math.random() - .5; }); return bagK.pop(); };
  var I = {
    layers: function () { return layerAct(); },
    wrap: function () { return wrapAct(); },
    /* surface area of a box */
    sa: function () { var d = dims(2, 9), A = sa(d[0], d[1], d[2]);
      return { kind: 'pad', n: A, max: 3, say: 'Surface area in square inches?', show: box(d[0], d[1], d[2]), short: 'SA ' + d.join(' by '),
        why: d[0] + ' × ' + d[1] + ' = ' + d[0] * d[1] + ', ' + d[0] + ' × ' + d[2] + ' = ' + d[0] * d[2] + ', ' + d[1] + ' × ' + d[2] + ' = ' + d[1] * d[2] + '. Each twice: 2 × ' + (d[0] * d[1] + d[0] * d[2] + d[1] * d[2]) + ' = <b>' + A + '</b>.' }; },
    /* volume of a box */
    vol: function () { var d = dims(2, 9), V = d[0] * d[1] * d[2];
      return { kind: 'pad', n: V, max: 3, say: 'Volume in cubic inches?', show: box(d[0], d[1], d[2]), short: 'V ' + d.join(' by '),
        why: d[0] + ' × ' + d[1] + ' × ' + d[2] + ' = <b>' + V + '</b>.' }; },
    /* a half in one side: volume */
    half: function () { var d = dims(2, 8), l = d[0] + 0.5, V = fx(l * d[1] * d[2]);
      return { kind: 'pad', n: V, max: 4, dec: V % 1 !== 0, say: 'Volume in cubic inches?', show: box(l, d[1], d[2]), short: 'V ' + l + ' by ' + d[1] + ' by ' + d[2],
        why: l + ' × ' + d[1] + ' = ' + fx(l * d[1]) + '. ' + fx(l * d[1]) + ' × ' + d[2] + ' = <b>' + V + '</b>.' }; },
    /* the missing height from the volume */
    miss: function () { var d = dims(2, 9), V = d[0] * d[1] * d[2];
      return { kind: 'pad', n: d[2], max: 2, say: 'How high is the box?', show: tell('A box is ' + d[0] + ' in long and ' + d[1] + ' in wide. Its volume is ' + V + ' cubic inches.'), short: 'height from ' + V,
        why: d[0] + ' × ' + d[1] + ' = ' + d[0] * d[1] + '. ' + V + ' ÷ ' + d[0] * d[1] + ' = <b>' + d[2] + '</b> in.' }; },
    /* a cube: six faces the same */
    cube: function () { var s = R(2, 9), w = R(0, 1);
      return w ? { kind: 'pad', n: 6 * s * s, max: 3, say: 'Surface area in square inches?', show: box(s, s, s), short: 'cube SA ' + s, why: 'Six faces, each ' + s + ' × ' + s + ' = ' + s * s + '. 6 × ' + s * s + ' = <b>' + 6 * s * s + '</b>.' }
        : { kind: 'pad', n: s * s * s, max: 3, say: 'Volume in cubic inches?', show: box(s, s, s), short: 'cube V ' + s, why: s + ' × ' + s + ' × ' + s + ' = <b>' + s * s * s + '</b>.' }; },
    /* which do you need? */
    need: function () { var k = kb(), s = PV.pick(STORY[k]);
      return { kind: 'pick', say: 'Which do you need to find?', show: tell(s), opts: NEED.slice(), right: k, n: NEED[k], short: 'need: ' + s,
        why: ['Paper on the outside of every face: <b>the surface area</b>.', 'What fills the inside: <b>the volume</b>.', 'Only the edge, around the top: <b>the length around</b>.'][k] }; },
    /* which sum finds the surface area? */
    which: function () { var d = dims(2, 9), l = d[0], w = d[1], h = d[2];
      return G4.shuf({ kind: 'pick', say: 'Which one finds the surface area?', show: box(l, w, h), opts: ['2 × (' + l + ' × ' + w + ' + ' + l + ' × ' + h + ' + ' + w + ' × ' + h + ')', '2 × (' + l + ' × ' + w + ' + ' + l + ' × ' + h + ' + ' + w + ' × ' + w + ')', l + ' × ' + w + ' × ' + h],
        right: 0, n: 'all three pairs', short: 'which SA ' + d.join(' by '),
        why: 'Three pairs of faces: ' + l + ' by ' + w + ', ' + l + ' by ' + h + ', ' + w + ' by ' + h + '. Each twice: <b>2 × (' + l + ' × ' + w + ' + ' + l + ' × ' + h + ' + ' + w + ' × ' + h + ')</b>.' }); },
    /* Torah Math: the Aron */
    aron: function () { return R(0, 1) ? { kind: 'pad', n: 5.625, max: 4, dec: true, say: 'Volume in cubic amos?', show: tell('The Aron was 2½ amos long, 1½ wide and 1½ high.'), short: 'Aron V', why: '2.5 × 1.5 = 3.75. 3.75 × 1.5 = <b>5.625</b>.' }
      : { kind: 'pad', n: 19.5, max: 3, dec: true, say: 'Surface area in square amos?', show: tell('The Aron was 2½ amos long, 1½ wide and 1½ high.'), short: 'Aron SA', why: '2.5 × 1.5 = 3.75, 2.5 × 1.5 = 3.75, 1.5 × 1.5 = 2.25. 2 × 9.75 = <b>19.5</b>.' }; }
  };
  /* the short try (a game follows): acts in 4 of 6 */
  var LEVELS = [
    { name: 'Level 1: fill it', n: 2, gen: function (k) { return [I.layers, I.need][k](); } },
    { name: 'Level 2: wrap it', n: 2, gen: function (k) { return [I.wrap, I.sa][k](); } },
    { name: 'Level 3: fill or wrap', n: 2, gen: function (k) { return [I.layers, I.wrap][k](); } }
  ];
  var checkSet = function () { return [I.layers(), I.wrap(), I.vol(), I.sa(), I.wrap(), I.layers()]; };
  /* "Watch me" at the booth: each step { line, draw: function } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1800); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  /* teach it again, another way (L.reteach): screen ids teach9, then we9, as PV.reteach names them; then back to set C */
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: <em>add</em> one layer at a time.', [
      { draw: function () { crate({ l: 4, w: 3, hmax: 5, at: 0 }); }, line: 'One layer: 4 × 3 = 12 candies.' },
      { draw: function () { crate({ l: 4, w: 3, hmax: 5, at: 1 }); }, line: '1 layer: 12.' },
      { draw: function () { crate({ l: 4, w: 3, hmax: 5, at: 2 }); }, line: '2 layers: 12 + 12 = 24.' },
      { draw: function () { crate({ l: 4, w: 3, hmax: 5, at: 3 }); }, line: '3 layers: 24 + 12 = 36.' },
      { draw: function () { crate({ l: 4, w: 3, hmax: 5, at: 3 }); }, line: '36 candies fill it: 3 layers.' }],
    I.layers, 'Add one layer at a time until you reach the candies.'); };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Fill a box. <em>Wrap</em> a box.') + '<p class="hline">The prize booth packs boxes with candy cubes.</p>');
    crate({ l: 5, w: 3, hmax: 4, at: 4 });
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 35, max: 2, say: 'Warm-up! Area of a 5 by 7 rectangle?', show: B('5 × 7 = ' + Q), short: '5 × 7', why: '5 × 7 = <b>35</b> square inches.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 60, max: 2, say: 'Warm-up! Cubes in the box?', show: tell('A box holds 3 layers. Each layer is 5 by 4 cubes.'), short: '5 × 4 × 3', why: '5 × 4 = 20 in a layer. 20 × 3 = <b>60</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: volume', run: function (sc) {
    demo(sc, 'Volume: what <em>fills</em> it.', [
      { draw: function () { crate({ l: 5, w: 3, hmax: 5, at: 0 }); }, line: 'A box 5 long, 3 wide. One layer: 5 × 3 = 15 candies.' },
      { draw: function () { crate({ l: 5, w: 3, hmax: 5, at: 1 }); }, line: 'One layer in the box: 15.' },
      { draw: function () { crate({ l: 5, w: 3, hmax: 5, at: 4 }); }, line: 'Four layers: 4 × 15 = 60 candies.' },
      { draw: function () { crate({ l: 5, w: 3, hmax: 5, at: 4 }); }, line: 'Volume = 5 × 3 × 4 = 60 cubic inches.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count one layer: rows × columns. Then divide.', false]; PV.ask(sc, I.layers(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: surface area', run: function (sc) {
    demo(sc, 'Surface area: what <em>covers</em> it.', [
      { draw: function () { flat({ l: 5, w: 3, h: 4 }); }, line: 'Open the box flat: six faces.' },
      { draw: function () { flat({ l: 5, w: 3, h: 4, cover: { top: 'c0', bottom: 'c0' }, lab: { top: 15, bottom: 15 } }); }, line: 'Top and bottom: 5 × 3 = 15 each.' },
      { draw: function () { flat({ l: 5, w: 3, h: 4, cover: { top: 'c0', bottom: 'c0', front: 'c1', back: 'c1' }, lab: { top: 15, bottom: 15, front: 20, back: 20 } }); }, line: 'Front and back: 5 × 4 = 20 each.' },
      { draw: function () { flat({ l: 5, w: 3, h: 4, cover: { top: 'c0', bottom: 'c0', front: 'c1', back: 'c1', left: 'c2', right: 'c2' }, lab: { top: 15, bottom: 15, front: 20, back: 20, left: 12, right: 12 } }); }, line: 'Two sides: 3 × 4 = 12 each. All: 2 × (15 + 20 + 12) = 94.' }]);
  } });
  S.push({ id: 'we4w', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Two faces are the same size: top and bottom, front and back, two sides.', false]; PV.ask(sc, I.wrap(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which faces are the same?', true];
    PV.ask(sc, { kind: 'who', say: 'Surface area of this box? Who\'s right?', show: box(6, 2, 3),
      opts: [{ name: 'Dovid', say: '6 × 2 × 3 = 36. I multiplied the sides.', pic: PIC.dovid }, { name: 'Binyamin', say: '12 + 18 + 6 = 36. Twice: 72. Each face has a twin.', pic: PIC.binyamin }, { name: 'Avrumi', say: '12 + 18 + 6 = 36. I added one of each face.', pic: PIC.avrumi }], right: 1,
      why: '6 × 2 = 12, 6 × 3 = 18, 2 × 3 = 6. Each face has a twin: 2 × 36 = <b>72</b>. Dovid found the volume. Avrumi forgot the twins.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Watch me: fill or wrap?', run: function (sc) {
    G4.worked(sc, 'Outside or <em>inside</em>?', [tell('Wrap it in paper.'), tell('Fill it with treats.'), tell('A ribbon around the lid\'s edge.')],
      ['Paper covers the outside: surface area, square inches.', 'Treats fill the inside: volume, cubic inches.', 'A ribbon goes only around: the length around.'], 'Ask: cover it, fill it, or go around it?');
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Cover it, fill it, or go around?', true]; PV.ask(sc, I.need(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Cover it: <em>surface area</em>. Fill it: <em>volume</em>.', pic: PIC.gift, alt: PIC.giftAlt, title: 'The prizes are packed', home: 'Measure a cereal box. Find its volume and its surface area.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.GEO.L07.02', lv: 'BX' }, shufPicks: true, id: 'g6-vol7', skill: 'I can find the surface area and the volume of a box.', builds: 'Level 5: volume of a box by cube layers', grower: { label: 'Boxes packed', slots: 24 }, reteach: reteach, screens: S }); });
})();
