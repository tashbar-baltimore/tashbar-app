/* v2/app/g5-math/vol6.js: Level 5 Math, volume of a box (program.json Level 5 "Volume of prisms"; 5.MD.C.3-5).
   I can find the volume of a box: length × width × height. Builds on g4-math/area5 (area = length × width).
   RULES 18: the standard rule (V = length × width × height) is the method; the cubes and layers are the picture of why, shown in teach.
   Model: a box of unit cubes drawn to its numbers (an even-sided drawing, every cube line shown), with its sizes written under it.
   Story: packing blocks into crates for the yeshiva's new building (the boys fill each crate to the top).
   Kinds: pad (cubes in one layer; the volume; a missing height from the volume; two boxes joined), pick (the volume: the product, the sum of the sides,
   one layer; which crate holds more: A, B or the same, each right somewhere (MISTAKES 47)), who.
   Two-right test: every pick worked by value from the sizes on the screen (chkl5a.js). Mistake met head-on: adding the three sides (5 + 2 + 3 = 10).
   Big moment: five crates. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/g1-building-yard-bg.webp', alt: 'A sunny building yard: a chalkboard, stacks of bricks and blocks, a digger and a wooden house frame',
    end: '/pics/coloured-wooden-cubes.webp', ealt: 'Many coloured wooden cubes',
    naftali: '/pics/core-f-cast-naftali.webp', avi: '/pics/core-f-cast-avi.webp', eli: '/pics/core-f-cast-eli.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var box = function (s) { return '<div style="text-align:center">' + s + '</div>'; };
  var big = function (h) { return '<div class="num" style="text-align:center;font-size:34px">' + h + '</div>'; };
  /* a box of L × W × H unit cubes, drawn on an even-sided grid: the top, the right front and the left front faces, every cube line */
  var iso = function (L, W, H, w) { w = w || 260; var u = Math.min(30, w / ((L + W) * 0.866 + 1)), cx = 0.866 * u, cy = 0.5 * u, ox = W * cx + 4, oy = H * u + 4,
      P = function (i, j, k) { return [(ox + (i - j) * cx).toFixed(1), (oy + (i + j) * cy - k * u).toFixed(1)]; },
      poly = function (pts, fill) { return '<polygon points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="' + fill + '" stroke="#5a3d1e" stroke-width="1.6"/>'; },
      line = function (a, b) { return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#5a3d1e" stroke-width="1" opacity=".75"/>'; }, g = [], i, j, k;
    g.push(poly([P(0, 0, H), P(L, 0, H), P(L, W, H), P(0, W, H)], '#f6c96b'));   /* top */
    g.push(poly([P(0, W, 0), P(L, W, 0), P(L, W, H), P(0, W, H)], '#e59a3d'));   /* front, along the length */
    g.push(poly([P(L, 0, 0), P(L, W, 0), P(L, W, H), P(L, 0, H)], '#c97a2c'));   /* front, along the width */
    for (i = 1; i < L; i++) { g.push(line(P(i, 0, H), P(i, W, H))); g.push(line(P(i, W, 0), P(i, W, H))); }
    for (j = 1; j < W; j++) { g.push(line(P(0, j, H), P(L, j, H))); g.push(line(P(L, j, 0), P(L, j, H))); }
    for (k = 1; k < H; k++) { g.push(line(P(0, W, k), P(L, W, k))); g.push(line(P(L, 0, k), P(L, W, k))); }
    var vw = ((L + W) * cx + 8).toFixed(0), vh = ((L + W) * cy + H * u + 8).toFixed(0);
    return '<svg viewBox="0 0 ' + vw + ' ' + vh + '" width="' + vw + '" style="max-width:100%;height:auto;display:block;margin:0 auto" role="img" aria-label="A box of ' + L + ' by ' + W + ' by ' + H + ' cubes">' + g.join('') + '</svg>'; };
  /* ---- THE CRATE ON THE BUILDING YARD (L68-REST 2026-12-22, check S1): an empty crate (its outline, cube by cube) stands on the open
     ground of the yard in the scene; as he works, it fills: one layer when he finds a layer, all of it when he finds the volume. For a
     missing height he stacks layers himself until the crate holds the cubes he is told (the count is never shown). Two crates for two
     boxes. The filling crate is what grows (scene.work). ---- */
  var $1 = function (q) { return document.querySelector(q); };
  /* a screen with no scene (the big moment, the mixed review): the act brings the scene picture into the card and draws on it */
  var inl = function (sc) { if (document.querySelector('#pvspots')) return; var d = document.createElement('div'); d.id = 'pvspots';
    d.style.cssText = 'position:relative;width:min(100%,440px);aspect-ratio:1100/550;margin:6px auto;border-radius:14px;overflow:hidden;background:url(' + PIC.scene + ') center/cover';
    var say = document.querySelector('.st-cmd'); if (say && say.parentNode) say.parentNode.insertBefore(d, say.nextSibling); };
  var isoFill = function (L, W, H, k) { var u = 30, cx = 0.866 * u, cy = 0.5 * u, ox = W * cx + 4, oy = H * u + 4,
      P = function (i, j, z) { return [(ox + (i - j) * cx).toFixed(1), (oy + (i + j) * cy - z * u).toFixed(1)]; },
      poly = function (pts, fill, dash) { return '<polygon points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="' + fill + '" stroke="#5a3d1e" stroke-width="1.6"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; },
      line = function (a, b, dash) { return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#5a3d1e" stroke-width="1" opacity="' + (dash ? .45 : .75) + '"' + (dash ? ' stroke-dasharray="3 4"' : '') + '/>'; }, g = [], i, j, z;
    /* the empty crate: its back walls and floor, see-through */
    g.push(poly([P(0, 0, 0), P(L, 0, 0), P(L, W, 0), P(0, W, 0)], 'rgba(255,248,230,.55)', 1));
    g.push(poly([P(0, 0, 0), P(L, 0, 0), P(L, 0, H), P(0, 0, H)], 'rgba(255,248,230,.35)', 1));
    g.push(poly([P(0, 0, 0), P(0, W, 0), P(0, W, H), P(0, 0, H)], 'rgba(255,248,230,.35)', 1));
    for (i = 1; i < L; i++) g.push(line(P(i, 0, 0), P(i, W, 0), 1)); for (j = 1; j < W; j++) g.push(line(P(0, j, 0), P(L, j, 0), 1));
    if (k > 0) { g.push(poly([P(0, 0, k), P(L, 0, k), P(L, W, k), P(0, W, k)], '#f6c96b')); g.push(poly([P(0, W, 0), P(L, W, 0), P(L, W, k), P(0, W, k)], '#e59a3d')); g.push(poly([P(L, 0, 0), P(L, W, 0), P(L, W, k), P(L, 0, k)], '#c97a2c'));
      for (i = 1; i < L; i++) { g.push(line(P(i, 0, k), P(i, W, k))); g.push(line(P(i, W, 0), P(i, W, k))); }
      for (j = 1; j < W; j++) { g.push(line(P(0, j, k), P(L, j, k))); g.push(line(P(L, j, 0), P(L, j, k))); }
      for (z = 1; z < k; z++) { g.push(line(P(0, W, z), P(L, W, z))); g.push(line(P(L, 0, z), P(L, W, z))); } }
    /* the front edges of the empty part, dashed */
    if (k < H) { g.push(line(P(0, W, k), P(0, W, H), 1)); g.push(line(P(L, W, k), P(L, W, H), 1)); g.push(line(P(L, 0, k), P(L, 0, H), 1));
      g.push(poly([P(0, 0, H), P(L, 0, H), P(L, W, H), P(0, W, H)], 'none', 1)); }
    var vw = ((L + W) * cx + 8).toFixed(0), vh = ((L + W) * cy + H * u + 8).toFixed(0);
    return '<svg viewBox="0 0 ' + vw + ' ' + vh + '" preserveAspectRatio="xMidYMax meet" style="width:100%;height:100%;display:block;filter:drop-shadow(0 4px 4px rgba(60,30,0,.35))" role="img" aria-label="A crate ' + L + ' by ' + W + ' by ' + H + ', ' + k + ' layers filled">' + g.join('') + '</svg>'; };
  var drawCrates = function (bs, fill, noH) { var el = $1('#pvspots'); if (!el) return; var two = bs.length > 1, h = '';
    bs.forEach(function (b, i) { var x0 = two ? (i ? 53 : 19) : 30, w = two ? 28 : 40;
      h += '<div style="position:absolute;left:' + x0 + '%;top:34%;width:' + w + '%;height:52%;pointer-events:none">' + isoFill(b[0], b[1], b[2], fill[i]) + '</div>' +
        '<div class="pv-vlab big" style="left:' + (x0 + w / 2) + '%;top:92%">' + (two ? (i ? 'B: ' : 'A: ') : '') + b[0] + ' long, ' + b[1] + ' wide' + (noH || o1 ? '' : ', ' + b[2] + ' high') + '</div>'; });
    el.innerHTML = h; };
  var o1 = false;
  /* o: { boxes, start (layers shown first), steps: [[line, n, fill after]], stack: { V } (he stacks the layers of box 0 to V cubes), say, show, short, why, res } */
  var crateAct = function (o) {
    var it = { kind: 'crate', act: true, drawn: 1, n: o.stack ? o.boxes[0][2] : o.steps[o.steps.length - 1][1], say: o.say, show: o.show, short: o.short, why: o.why, res: o.res };
    it.draw = function (sc, head, finish) { var fill = (o.start || o.boxes.map(function () { return 0; })).slice(), st = 0; o1 = !!o.floor;
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<p class="runline" id="crl"></p><div id="w"></div>'); if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); inl(sc);
      var disp = o.stack ? [[o.boxes[0][0], o.boxes[0][1], o.boxes[0][2] + 2]] : o.boxes;   /* a missing height: the crate drawn taller, so its outline does not tell the height */
      var next = function () { drawCrates(disp, fill, !!o.stack);
        if (st < o.steps.length) { var stp = o.steps[st]; $1('#crl').innerHTML = stp[0];
          PV.pad($1('#w'), function (val, el) { if (val !== stp[1]) { finish(false, val, el, it.why); return; } fill = stp[2].slice(); st++; STAGE.tone([[620 + 60 * st, .06, .1, 'sine']]);
            if (st >= o.steps.length && !o.stack) { drawCrates(disp, fill); finish(true, val, el, it.why); return; } next(); }, 4); return; }
        /* stack the layers */
        var b = o.boxes[0]; $1('#crl').innerHTML = 'Stack layers until the crate holds ' + o.stack.V + ' cubes.';
        $1('#w').innerHTML = '<div class="hopbtns"><button class="trade" id="cra">Add a layer</button><button class="trade" id="crt">Take a layer</button><button class="trade" id="crk">Check</button></div>';
        var big2 = function () { var bb = [b[0], b[1], Math.max(b[2] + 2, fill[0])]; drawCrates([bb], fill, true); };
        $1('#cra').onclick = function () { if (fill[0] >= 9) return; fill[0]++; STAGE.tone([[440 + 40 * fill[0], .05, .08, 'sine']]); big2(); };
        $1('#crt').onclick = function () { if (fill[0] <= 1) return; fill[0]--; big2(); };
        $1('#crk').onclick = function () { finish(fill[0] === b[2], fill[0] + ' high', $1('#crk'), fill[0] === b[2] ? it.why : fill[0] + ' layers: ' + b[0] * b[1] * fill[0] + ' cubes. ' + it.why); };
        big2(); };
      next(); };
    it.auto = function (wrong) { var type = function (n) { String(n).split('').forEach(function (d) { $1('#w [data-k="' + d + '"]').click(); }); $1('#w [data-k="ck"]').click(); };
      for (var i = 0; i < o.steps.length; i++) { type(o.steps[i][1] + (wrong && i === 0 && !o.stack ? 1 : 0)); if (wrong && !o.stack) return; }
      if (o.stack) { var t = o.boxes[0][2] + (wrong ? 1 : 0); for (var k = (o.start || [1])[0]; k < t; k++) $1('#cra').click(); $1('#crk').click(); } };
    return it; };
  var cap = function (L, W, H) { return '<p class="tcap" style="text-align:center;font-size:22px;margin:6px 0 0"><b>' + L + ' long, ' + W + ' wide' + (H ? ', ' + H + ' high' : '') + '</b></p>'; };
  var dims = function () { return [R(2, 6), R(2, 5), R(2, 5)]; };
  var I = {
    /* cubes in one layer */
    layer: function () { var L = R(2, 7), W = R(2, 5);
      return crateAct({ boxes: [[L, W, 1]], floor: true, steps: [['How many cubes fill the floor?', L * W, [1]]], say: 'Fill the floor of the crate.', short: 'layer ' + L + ' × ' + W, res: String(L * W),
        why: L + ' long and ' + W + ' wide: ' + L + ' × ' + W + ' = <b>' + (L * W) + '</b> cubes.' }); },
    /* the volume */
    vol: function (plain) { var d = dims(), L = d[0], W = d[1], H = d[2];
      return crateAct({ boxes: [[L, W, H]], steps: plain ? [['How many cubes fill the crate?', L * W * H, [H]]] : [['One layer: ' + L + ' × ' + W + ' = ?', L * W, [1]], [H + ' layers: ' + (L * W) + ' × ' + H + ' = ?', L * W * H, [H]]],
        say: 'Fill the crate.', short: L + ' × ' + W + ' × ' + H, res: (L * W * H) + ' cubes',
        why: 'One layer: ' + L + ' × ' + W + ' = ' + (L * W) + '. ' + H + ' layers: ' + (L * W) + ' × ' + H + ' = <b>' + (L * W * H) + '</b>.' }); },
    /* the volume picked: the product; the sides added; one layer */
    pick: function () { var d = dims(), L = d[0], W = d[1], H = d[2], V = L * W * H, opts = [];
      [V, L + W + H, L * W, V + L * W, V - L * W].forEach(function (x) { if (opts.length < 3 && x > 0 && opts.indexOf(x) < 0) opts.push(x); });
      return { kind: 'pick', say: 'How many cubes fill it?', show: iso(L, W, H) + cap(L, W, H), opts: opts.map(String), right: 0, n: String(V), short: 'pick ' + L + ' × ' + W + ' × ' + H,
        why: L + ' × ' + W + ' × ' + H + ' = <b>' + V + '</b>. Not ' + (L + W + H) + ': do not add the sides.' }; },
    /* a missing height */
    miss: function () { var d = dims(), L = d[0], W = d[1], H = d[2], V = L * W * H;
      return crateAct({ boxes: [[L, W, H]], start: [1], steps: [['One layer: ' + L + ' × ' + W + ' = ?', L * W, [1]]], stack: { V: V }, say: 'The crate holds ' + V + ' cubes. How high is it?', show: big(L + ' × ' + W + ' × ? = ' + V), short: L + ' × ' + W + ' × ? = ' + V, res: H + ' high',
        why: 'One layer: ' + L + ' × ' + W + ' = ' + (L * W) + '. ' + V + ' ÷ ' + (L * W) + ' = <b>' + H + '</b> layers high.' }); },
    /* which crate holds more: A, B or the same (each right somewhere) */
    cmp: function () { var k = R(0, 2), a = dims(), b;
      if (k === 2) { var S2 = [[[4, 3, 2], [6, 2, 2]], [[6, 2, 3], [4, 3, 3]], [[5, 4, 2], [5, 2, 4]], [[3, 4, 4], [6, 4, 2]], [[2, 6, 3], [4, 3, 3]], [[6, 5, 2], [5, 4, 3]]], s = PV.pick(S2); a = s[0]; b = s[1]; if (R(0, 1)) { a = s[1]; b = s[0]; } }
      else { do { b = dims(); } while (b[0] * b[1] * b[2] === a[0] * a[1] * a[2]); }
      var va = a[0] * a[1] * a[2], vb = b[0] * b[1] * b[2], right = va === vb ? 2 : va > vb ? 0 : 1;
      return { kind: 'pick', say: 'Which crate holds more cubes?', keep: true,
        show: '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:nowrap"><div><p style="text-align:center;margin:0;font-weight:800">Crate A</p>' + iso(a[0], a[1], a[2], 120) + cap(a[0], a[1], a[2]) + '</div><div><p style="text-align:center;margin:0;font-weight:800">Crate B</p>' + iso(b[0], b[1], b[2], 120) + cap(b[0], b[1], b[2]) + '</div></div>',
        opts: ['Crate A', 'Crate B', 'They hold the same'], right: right, n: ['Crate A', 'Crate B', 'the same'][right], short: 'cmp ' + a.join('×') + ' ' + b.join('×'),
        why: 'A: ' + a.join(' × ') + ' = ' + va + '. B: ' + b.join(' × ') + ' = ' + vb + '. <b>' + (right === 2 ? 'The same' : right === 0 ? 'Crate A' : 'Crate B') + '</b>.' }; },
    /* two boxes joined */
    join: function () { var a = [R(2, 5), R(2, 4), R(2, 4)], b = [R(2, 4), R(2, 4), R(1, 3)], va = a[0] * a[1] * a[2], vb = b[0] * b[1] * b[2];
      return crateAct({ boxes: [a, b], steps: [['Crate A: ' + a.join(' × ') + ' = ?', va, [a[2], 0]], ['Crate B: ' + b.join(' × ') + ' = ?', vb, [a[2], b[2]]], ['Both: ' + va + ' + ' + vb + ' = ?', va + vb, [a[2], b[2]]]],
        say: 'Two crates. How many cubes in both?', short: a.join(' × ') + ' + ' + b.join(' × '), res: (va + vb) + ' cubes',
        why: a.join(' × ') + ' = ' + va + '. ' + b.join(' × ') + ' = ' + vb + '. ' + va + ' + ' + vb + ' = <b>' + (va + vb) + '</b>.' }); },
    /* a crate story, worked from its words */
    story: function () { var d = dims(), L = d[0], W = d[1], H = d[2], tale = 'A crate is ' + L + ' blocks long, ' + W + ' wide and ' + H + ' high. Dovid fills it to the top.';
      return crateAct({ boxes: [[L, W, H]], steps: [['How many blocks does he use?', L * W * H, [H]]], say: 'How many blocks does he use?', show: '<div class="tstory">' + tale + '</div>', short: L + ' × ' + W + ' × ' + H, res: (L * W * H) + ' blocks',
        why: L + ' × ' + W + ' = ' + (L * W) + ' in a layer. ' + (L * W) + ' × ' + H + ' = <b>' + (L * W * H) + '</b> blocks.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: layers', n: 6, gen: function (k) { return [I.layer, I.vol, I.layer, I.pick, I.vol, I.layer][k](); } },
    { name: 'Level 2: length × width × height', n: 6, gen: function (k) { return [I.vol, I.pick, I.miss, I.vol, I.cmp, I.story][k](); } },
    { name: 'Level 3: missing sides and two boxes', n: 6, gen: function (k) { return [I.miss, I.join, I.cmp, I.story, I.join, I.miss][k](); } }
  ];
  var checkSet = function () { return [I.layer(), I.vol(1), I.pick(), I.miss(), I.cmp(), I.join()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Packing crates', run: function (sc) {
    PV.show(sc, STAGE.say('Packing for the <em>new yeshiva building</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>We fill crates with blocks.</p><p>How many fit in each one?</p><p>Do we count them all?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Packing crates', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, max: 2, say: 'How many squares cover the floor?', show: iso(4, 3, 1) + cap(4, 3), short: 'layer 4 × 3', why: '4 rows of 3: 4 × 3 = <b>12</b>. Area is length × width.', pay: '12!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 35, max: 2, say: 'Warm-up! What is the area of the rug?', show: big('7 ft by 5 ft'), short: '7 × 5', why: '7 × 5 = <b>35</b> square feet.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 60, max: 2, say: 'Warm-up! Multiply.', show: big('4 × 3 × 5 = ?'), short: '4 × 3 × 5', why: '4 × 3 = 12. 12 × 5 = <b>60</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: one layer', run: function (sc) {
    G4.worked(sc, 'One layer of <em>cubes</em>.', [iso(4, 3, 1) + cap(4, 3), iso(4, 3, 1) + cap(4, 3), iso(4, 3, 1) + cap(4, 3) + big('4 × 3 = 12')],
      ['The bottom layer is 4 long and 3 wide.', 'It is like area: rows times columns.', '4 × 3 = 12 cubes in one layer.'], 'One layer: <b>length × width</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: stack the layers', run: function (sc) {
    G4.worked(sc, 'Stack the <em>layers</em>.', [iso(4, 3, 1) + cap(4, 3, 1), iso(4, 3, 2) + cap(4, 3, 2), iso(4, 3, 3) + cap(4, 3, 3) + big('12 × 3 = 36')],
      ['1 layer: 12 cubes.', '2 layers: 12 + 12 = 24.', '3 layers: 12 × 3 = 36 cubes.'], 'Cubes in a layer <b>× the number of layers</b>.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the rule', run: function (sc) {
    G4.worked(sc, 'Fill a <em>5 by 3 by 2</em> box.', [iso(5, 3, 2) + cap(5, 3, 2), iso(5, 3, 2) + cap(5, 3, 2) + big('5 × 3 = 15'), iso(5, 3, 2) + cap(5, 3, 2) + big('15 × 2 = 30')],
      ['Volume is how many cubes fill it.', 'Length × width: 5 × 3 = 15.', 'Times the height: 15 × 2 = 30 cubes.'], 'Volume = <b>length × width × height</b>.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: a missing side', run: function (sc) {
    G4.worked(sc, 'A box holds <em>60</em>. How high?', [iso(5, 3, 1) + cap(5, 3) + big('5 × 3 × ? = 60'), iso(5, 3, 1) + cap(5, 3) + big('15 × ? = 60'), iso(5, 3, 4) + cap(5, 3, 4) + big('60 ÷ 15 = 4')],
      ['It is 5 long and 3 wide.', 'One layer: 5 × 3 = 15.', '60 ÷ 15 = 4. It is 4 layers high.'], 'Volume ÷ one layer = <b>the height</b>.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Length × width.', true]; PV.ask(sc, I.layer(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['How many in a layer? How many layers?', true];
    PV.ask(sc, { kind: 'who', say: 'How many cubes fill it? Who\'s right?', show: iso(4, 2, 3) + cap(4, 2, 3),
      opts: [{ name: 'Avi', say: '9: 4 + 2 + 3.', pic: PIC.avi }, { name: 'Eli', say: '8: 4 × 2. That is the top.', pic: PIC.eli }, { name: 'Naftali', say: '24: 8 in a layer, 3 layers.', pic: PIC.naftali }], right: 2,
      why: '4 × 2 = 8 in a layer. 3 layers: 8 × 3 = <b>24</b>. Avi added the sides. Eli counted one layer.', pay: 'Naftali stacked the layers!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Length × width × height.', true]; PV.ask(sc, I.vol(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find one layer. Then divide.', true]; PV.ask(sc, I.miss(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var CR = [
    ['Crate 1', function () { return I.story(); }],
    ['Crate 2', function () { var it = I.vol(); it.say = 'Crate 2. How many cubes fill it?'; return it; }],
    ['Crate 3', function () { var it = I.miss(); return it; }],
    ['Crates 4 and 5', function () { var it = I.join(); it.say = 'Crates 4 and 5. How many cubes in both?'; return it; }],
    ['The last crate', function () { var it = I.story(); return it; }]
  ], ci = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five crates', run: function bigRun(sc) {
    var o = CR[ci], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five crates for the new building.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': packed!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: it.short + ' = ' + (it.res || it.n) }); ci++; if (ci < CR.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says this box holds 10 cubes. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '5 + 2 + 3 = 10 ?') + iso(5, 2, 3, 200) + cap(5, 2, 3),
      opts: ['He added. Multiply: 5 × 2 × 3.', 'He should count only the top.', 'Nothing. It is right.'], right: 0, n: 'added the sides',
      why: 'One layer alone has 5 × 2 = 10 cubes, and there are 3 layers. 5 × 2 × 3 = 30.', pay: 'Multiply the sides!' }, 'learn', function () {
      var it = { kind: 'pad', n: 30, max: 2, say: 'Fix it. How many cubes fill it?', show: iso(5, 2, 3) + cap(5, 2, 3), short: '5 × 2 × 3', why: '5 × 2 = 10. 10 × 3 = <b>30</b>.' }; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 7.2, max: 3, dec: true, say: 'Multiply. Then count the digits after the point.', show: G4.big('2.4 × 3 = ?'), short: '2.4 × 3', why: '24 × 3 = 72. One digit after the point: <b>7.2</b>.' },
      { kind: 'pad', n: 12, max: 2, say: 'How many fourths are in 3?', show: G4.big('3 ÷ 1/4 = ?'), short: '3 ÷ 1/4', why: 'Each whole has 4 fourths. 3 × 4 = <b>12</b> fourths.' },
      I.vol(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 54, max: 2, say: 'What is the area?', show: G4.big('9 ft by 6 ft'), short: '9 × 6', why: '9 × 6 = <b>54</b> square feet.' },
      { kind: 'pad', n: 5, max: 2, say: 'Add. Make the bottoms the same.', show: G4.big('1/3 + 1/2 = ?/6'), short: '1/3 + 1/2', why: '2/6 + 3/6 = <b>5</b>/6.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Volume = <em>length × width × height</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your five crates', home: 'Find a box at home. Guess how many small blocks would fill it.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g5-vol6', skill: 'I can find the volume of a box: length × width × height.', builds: 'Area of a rectangle: length × width (Level 4)', grower: { label: 'Crates packed', slots: 40 }, screens: S }); });
})();
