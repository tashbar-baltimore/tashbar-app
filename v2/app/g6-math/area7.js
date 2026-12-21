/* v2/app/g6-math/area7.js: Level 6 Math, area of parallelograms, triangles, trapezoids and circles (MATH.GEO.L07.01 on the map; 6.G.A.1, 7.G.B.4).
   I can find the area of a parallelogram, a triangle, a trapezoid and a circle. Builds on g4-math area5 (area of a rectangle: length × width).
   Story (scene mode, 2026-12-21, seat L-68): woodshop: the boys cut pieces for a shtender. A wood piece lies on the board (over the
   tool chest photo) with its lengths marked, the slant side too. He taps the lengths he needs; then the piece is cut and moved before
   his eyes (the parallelogram's corner slides over into a rectangle; a second triangle or trapezoid turns over beside the first, half of
   the whole) and he types the area. Circles and a missing height stay typed. Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Kinds: cut (act), pad (circle, missing height, Torah Math), who. Torah Math: the Aron's base (2½ by 1½ amos, Shemos 25:10), the
   Shulchan's top (2 by 1 amos, Shemos 25:23), the round Yam of Shlomo (10 amos across, Melachim I 7:23).
   Two-right test: the slant side is always labelled, is never the height, and is never needed; every area is a whole number.
   Mistake met head-on: base × slant side (Binyamin in Who's right; the wrong tap is answered with the dashed height). */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/carpenter-tool-chest.webp', alt: 'A wooden tool chest with a saw, a wood plane and a hammer on top',
    dovid: '/pics/core-c45-cast-dovid.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', avrumi: '/pics/core-c45-cast-avrumi.webp' };
  var r2 = function (v) { return Math.round(v * 100) / 100; };
  var TR = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [9, 12, 15], [12, 9, 15]];   /* offset, height, slant: whole numbers */
  var txt = function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" font-size="15" font-weight="800" text-anchor="' + (a || 'middle') + '" fill="#3a2510">' + s + '</text>'; };
  var dash = function (x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#e0452b" stroke-width="2.5" stroke-dasharray="6 4"/>'; };
  var wrap = function (lab, h) { return '<div style="text-align:center" data-shape="' + lab + '"><svg width="300" height="176" viewBox="0 0 300 176" role="img" aria-label="' + lab + '">' + h + '</svg></div>'; };
  var fill = 'fill="#f6d79a" stroke="#7a4a12" stroke-width="3"';
  /* a parallelogram: base b, height h, slant s (offset o) */
  var para = function (b, o, h, s) { var k = Math.min(230 / (b + o), 120 / h), X = 30, Y = 140, P = [[X, Y], [X + b * k, Y], [X + (b + o) * k, Y - h * k], [X + o * k, Y - h * k]];
    return wrap('parallelogram: base ' + b + ', height ' + h + ', slant side ' + s, '<polygon points="' + P.map(function (p) { return p.join(','); }).join(' ') + '" ' + fill + '/>' + dash(P[3][0], P[3][1], P[3][0], Y) +
      txt((P[0][0] + P[1][0]) / 2, Y + 22, b + ' in') + txt(P[3][0] + 6, (Y + P[3][1]) / 2 + 5, h + ' in', 'start') + txt((P[1][0] + P[2][0]) / 2 + 10, (P[1][1] + P[2][1]) / 2, s + ' in', 'start')); };
  /* a triangle: base b, height h, apex over the point at offset o from the left; one slant side labelled */
  var tri = function (b, o, h, s) { var k = Math.min(230 / Math.max(b, o), 120 / h), X = 30, Y = 140, A = [X + o * k, Y - h * k];
    return wrap('triangle: base ' + b + ', height ' + h + ', slant side ' + s, '<polygon points="' + X + ',' + Y + ' ' + (X + b * k) + ',' + Y + ' ' + A.join(',') + '" ' + fill + '/>' + dash(A[0], A[1], A[0], Y) +
      txt(X + b * k / 2, Y + 22, b + ' in') + txt(A[0] + 6, (Y + A[1]) / 2 + 18, h + ' in', 'start') + txt((X + A[0]) / 2 - 8, (Y + A[1]) / 2, s + ' in', 'end')); };
  /* a trapezoid: bottom b, top a, height h (left side straight up) */
  var trap = function (a, b, h) { var k = Math.min(230 / b, 110 / h), X = 30, Y = 140;
    return wrap('trapezoid: top ' + a + ', bottom ' + b + ', height ' + h, '<polygon points="' + X + ',' + Y + ' ' + (X + b * k) + ',' + Y + ' ' + (X + a * k) + ',' + (Y - h * k) + ' ' + X + ',' + (Y - h * k) + '" ' + fill + '/>' +
      dash(X + 8, Y - h * k, X + 8, Y) + txt(X + b * k / 2, Y + 22, b + ' in') + txt(X + a * k / 2, Y - h * k - 8, a + ' in') + txt(X + 14, Y - h * k / 2 + 5, h + ' in', 'start')); };
  /* a circle with its radius or its diameter drawn */
  var circ = function (v, dia) { var c = 'cx="150" cy="86" r="70"';
    return wrap('circle: ' + (dia ? 'diameter ' : 'radius ') + v, '<circle ' + c + ' ' + fill + '/>' + dash(dia ? 80 : 150, 86, 220, 86) + '<circle cx="150" cy="86" r="4" fill="#3a2510"/>' + txt(dia ? 150 : 185, 78, v + ' in')); };
  /* ---- the woodshop board (scene mode, 2026-12-21, seat L-68): a wood piece lies on the board with its lengths marked. He taps the
     lengths he needs (the slant side is there too: it is never the height); then the piece is cut and moved before his eyes (a
     parallelogram's corner slides over into a rectangle; a second triangle or trapezoid turns over beside the first) and he types
     the area. Plain math shapes are drawn in code; the scene is the tool chest photo. ---- */
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var W = 1100, H = 619, WOOD = 'fill="#f6d79a" stroke="#7a4a12" stroke-width="5" stroke-linejoin="round"', COPY = 'fill="#e2a24c" stroke="#7a4a12" stroke-width="5" stroke-dasharray="14 8" stroke-linejoin="round"';
  var pts = function (P) { return P.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); };
  var ln = function (a, b, ex2) { return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" ' + (ex2 || 'stroke="#e0452b" stroke-width="5" stroke-dasharray="14 9"') + '/>'; };
  /* a length tag he can tap */
  var tag = function (key, x, y, t, on) { var w = 26 * t.length + 34;
    return '<g class="pv-len' + (on ? ' on' : '') + '" data-len="' + key + '" style="cursor:pointer;pointer-events:auto"><rect x="' + (x - w / 2) + '" y="' + (y - 30) + '" width="' + w + '" height="56" rx="14"/><text x="' + x + '" y="' + (y + 12) + '" text-anchor="middle">' + t + '</text></g>'; };
  var board = function (svg, note) { var el = $('#pvspots'); if (!el) return;
    el.innerHTML = '<div style="position:absolute;left:2%;top:2%;width:96%;height:96%;border-radius:18px;background:rgba(255,250,235,.88);pointer-events:none"></div>' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;font-weight:900;font-size:40px;font-family:inherit" role="img" aria-label="' + (note || 'a wood piece') + '">' + svg + '</svg>' +
      (note ? '<div class="pv-vlab big" style="left:50%;top:92%">' + note + '</div>' : ''); };
  /* the shapes: s = { type, b, o, h, s, a } in inches; st = 0 (as cut), 1 (moved / turned over); sel = tapped tags */
  var shape = function (g, st, sel) { var o = '', X = 90, Y = 470, k, P, sl = sel || {};
    if (g.type === 'para') { k = Math.min(900 / (g.b + g.o), 360 / g.h, 70); P = [[X, Y], [X + g.b * k, Y], [X + (g.b + g.o) * k, Y - g.h * k], [X + g.o * k, Y - g.h * k]];
      var cut = [P[0], [P[3][0], Y], P[3]];
      o += '<polygon points="' + pts([[P[3][0], Y], P[1], P[2], P[3]]) + '" ' + WOOD + '/>';
      o += '<polygon points="' + pts(cut) + '" ' + WOOD + ' id="pvcut" data-dx="' + (st ? g.b * k : 0) + '" style="transition:transform 1.4s ease"/>';
      o += ln(P[3], [P[3][0], Y]);
      if (st) o += ln([P[3][0], Y + 30], [P[2][0], Y + 30], 'stroke="#2a7a2a" stroke-width="5"');
      o += tag('base', X + g.b * k / 2, Y + 62, g.b + ' in', sl.base) + tag('height', P[3][0] + 70, Y - g.h * k / 2, g.h + ' in', sl.height) +
        tag('slant', (P[1][0] + P[2][0]) / 2 + 90, (P[1][1] + P[2][1]) / 2, g.s + ' in', sl.slant);
      return o; }
    if (g.type === 'tri') { k = Math.min(440 / g.b, 360 / g.h, 70); var A = [X + g.o * k, Y - g.h * k];
      if (st) o += '<polygon points="' + pts([[X + g.b * k, Y], [A[0] + g.b * k, A[1]], A]) + '" ' + COPY + '/>';
      o += '<polygon points="' + pts([[X, Y], [X + g.b * k, Y], A]) + '" ' + WOOD + '/>' + ln(A, [A[0], Y]);
      o += tag('base', X + g.b * k / 2, Y + 62, g.b + ' in', sl.base) + tag('height', A[0] + 70, Y - g.h * k / 2 + 40, g.h + ' in', sl.height) +
        tag('slant', (X + A[0]) / 2 - 80, (Y + A[1]) / 2, g.s + ' in', sl.slant);
      return o; }
    /* trapezoid: bottom b, top a (a < b), height h; the left side is straight up, the right side slants */
    k = Math.min(900 / (g.a + g.b), 360 / g.h, 70);
    if (st) o += '<polygon points="' + pts([[X + g.b * k, Y], [X + (g.a + g.b) * k, Y], [X + (g.a + g.b) * k, Y - g.h * k], [X + g.a * k, Y - g.h * k]]) + '" ' + COPY + '/>';
    o += '<polygon points="' + pts([[X, Y], [X + g.b * k, Y], [X + g.a * k, Y - g.h * k], [X, Y - g.h * k]]) + '" ' + WOOD + '/>' + ln([X + 14, Y - g.h * k], [X + 14, Y]);
    o += tag('bottom', X + g.b * k / 2, Y + 62, g.b + ' in', sl.bottom) + tag('top', X + g.a * k / 2, Y - g.h * k - 44, g.a + ' in', sl.top) +
      tag('height', X + 84, Y - g.h * k / 2, g.h + ' in', sl.height) + tag('slant', (X + g.b * k + X + g.a * k) / 2 + 80, Y - g.h * k / 2 + (st ? 70 : 0), g.s + ' in', sl.slant);
    return o; };
  var NEED = { para: ['base', 'height'], tri: ['base', 'height'], trap: ['top', 'bottom', 'height'] };
  var area = function (g) { return g.type === 'para' ? g.b * g.h : g.type === 'tri' ? g.b * g.h / 2 : (g.a + g.b) * g.h / 2; };
  var NAME = { para: 'parallelogram', tri: 'triangle', trap: 'trapezoid' };
  var mk = function (type) { var t, g;
    for (;;) { t = TR[R(0, TR.length - 1)];
      if (type === 'para') g = { type: type, o: t[0], h: t[1], s: t[2], b: R(Math.max(4, t[0] + 1), 13) };
      else if (type === 'tri') g = { type: type, o: t[0], h: t[1], s: t[2], b: t[0] + R(2, 8) };
      else { var a = R(2, 8); g = { type: type, a: a, b: a + t[0], h: t[1], s: t[2] }; }
      var labs = type === 'trap' ? [g.a, g.b, g.h, g.s] : [g.b, g.h, g.s];
      if (area(g) % 1 === 0 && area(g) <= 200 && new Set(labs).size === labs.length) return g; } };
  var cutAct = function (type, g0) { var g = g0 || mk(type), A = area(g), need = NEED[type];
    var how = type === 'para' ? g.b + ' × ' + g.h + ' = ' + A : type === 'tri' ? g.b + ' × ' + g.h + ' = ' + g.b * g.h + '. Half: ' + A : '(' + g.a + ' + ' + g.b + ') × ' + g.h + ' = ' + (g.a + g.b) * g.h + '. Half: ' + A;
    var it = { kind: 'cut', act: true, drawn: 1, g: g, ans: A, n: A + ' square inches', short: NAME[type] + ' ' + (type === 'trap' ? g.a + ', ' + g.b : g.b) + ', ' + g.h, pay: A + ' square inches!',
      say: 'Find the area of the ' + NAME[type] + '.', show: tell('Tap the lengths you need. Then tap Use them.'),
      why: (type === 'para' ? 'Move the corner over: a rectangle, ' + g.b + ' by ' + g.h + '. ' : type === 'tri' ? 'Two of them make a parallelogram. Take half. ' : 'Two of them make a parallelogram ' + (g.a + g.b) + ' long. Take half. ') + how + '. The slant side (' + g.s + ' in) is not the height.' };
    it.draw = function (sc, head, finish) { var sel = {}, st = 0, typed = '';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="cbt"><button class="trade" id="cu">Use them</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var line = function () { $('#rl').textContent = st ? 'Area: ' + (typed || '?') + ' square inches' : Object.keys(sel).filter(function (k) { return sel[k]; }).map(function (k) { return g[{ base: 'b', bottom: 'b', top: 'a', height: 'h', slant: 's' }[k]] + ' in'; }).join(', ') || 'Tap the lengths.'; };
      var paint = function () { board(shape(g, st, sel), st ? (type === 'para' ? 'A rectangle: ' + g.b + ' by ' + g.h : type === 'tri' ? 'Two triangles: ' + g.b + ' × ' + g.h + '. One is half.' : 'Two pieces: ' + (g.a + g.b) + ' × ' + g.h + '. One is half.') : null);
        if (st && $('#pvcut')) setTimeout(function () { var c = $('#pvcut'); if (c) c.style.transform = 'translateX(' + c.dataset.dx + 'px)'; }, 60);
        if (!st) $$('[data-len]').forEach(function (t) { t.onclick = function () { sel[t.dataset.len] = !sel[t.dataset.len]; STAGE.tone([[520, .04, .08, 'sine']]); paint(); line(); }; }); };
      $('#cu').onclick = function () { var got = Object.keys(sel).filter(function (k) { return sel[k]; }).sort(), want = need.slice().sort();
        if (!got.length) { PV.info('Tap the lengths first.'); return; }
        if (got.join() !== want.join()) { finish(false, got.join(' and '), $('#cu'), (sel.slant ? 'The slant side is not the height. The height goes straight up (the dashed line). ' : 'You need the ' + want.join(', the ') + '. ') + it.why); return; }
        st = 1; sel = {}; paint(); STAGE.tone([[523, .08, .1, 'sine'], [784, .1, .12, 'sine']]);
        var keys = ''; for (var d = 1; d <= 10; d++) keys += '<button class="trade pv-key" data-ak="' + (d % 10) + '">' + (d % 10) + '</button>';
        $('#cbt').innerHTML = keys + '<button class="trade pv-key" id="akb">⌫</button><button class="trade" id="akk">Check</button>'; line();
        $$('[data-ak]').forEach(function (b) { b.onclick = function () { if (typed.length < 3) { typed += b.dataset.ak; line(); } }; });
        $('#akb').onclick = function () { typed = typed.slice(0, -1); line(); };
        $('#akk').onclick = function () { if (!typed) { PV.info('Type the area first.'); return; } var v = +typed;
          finish(v === A, v + ' square inches', $('#akk'), v === A ? it.why : v + ' is not it. ' + it.why); }; };
      paint(); line(); };
    it.auto = function (wrong) { var tap = function (k) { var t = $('[data-len="' + k + '"]'); if (t) t.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
      if (wrong) { tap(type === 'trap' ? 'bottom' : 'base'); tap('slant'); $('#cu').click(); return; }
      need.forEach(tap); $('#cu').click(); String(A).split('').forEach(function (d) { $('[data-ak="' + d + '"]').click(); }); $('#akk').click(); };
    return it; };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var I = {
    para: function () { return cutAct('para'); }, tri: function () { return cutAct('tri'); }, trap: function () { return cutAct('trap'); },
    circle: function () { var r = R(1, 10), dia = R(0, 1), A = r2(3.14 * r * r);
      return { kind: 'pad', n: A, max: 5, dec: true, say: 'Area in square inches? Use 3.14.', show: circ(dia ? 2 * r : r, dia), short: (dia ? 'diameter ' + 2 * r : 'radius ' + r),
        why: (dia ? 'Radius is half: ' + r + '. ' : '') + '3.14 × ' + r + ' × ' + r + ' = <b>' + A + '</b>.' }; },
    /* a missing height from the area */
    missing: function () { var b = R(3, 12), h = R(2, 12), tri = R(0, 1), A = tri ? b * h / 2 : b * h; if (A % 1) return I.missing();
      return { kind: 'pad', n: h, max: 2, say: 'What is the height?', show: '<div class="tstory">A ' + (tri ? 'triangle' : 'parallelogram') + ' has a base of ' + b + ' in. Its area is ' + A + ' square inches.</div>', short: 'missing height',
        why: tri ? A + ' × 2 = ' + 2 * A + '. ' + 2 * A + ' ÷ ' + b + ' = <b>' + h + '</b>.' : A + ' ÷ ' + b + ' = <b>' + h + '</b>.' }; },
    /* Torah Math: the Aron, the Shulchan, the Yam of Shlomo */
    aron: function () { var c = R(0, 2);
      if (c === 0) return { kind: 'pad', n: 3.75, max: 3, dec: true, say: 'What is the area of its base?', show: '<div class="tstory">The Aron was 2½ amos long and 1½ amos wide.</div>', short: 'Aron', why: '2.5 × 1.5 = <b>3.75</b> square amos.' };
      if (c === 1) return { kind: 'pad', n: 2, max: 2, say: 'What is the area of its top?', show: '<div class="tstory">The Shulchan was 2 amos long and 1 amah wide.</div>', short: 'Shulchan', why: '2 × 1 = <b>2</b> square amos.' };
      return { kind: 'pad', n: 78.5, max: 3, dec: true, say: 'Area of its top? Use 3.14.', show: '<div class="tstory">Shlomo\'s Yam was round, 10 amos across.</div>', short: 'Yam', why: 'Radius is half: 5. 3.14 × 5 × 5 = <b>78.5</b> square amos.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: cut and move', n: 2, gen: function (k) { return [I.para, I.tri][k](); } },
    { name: 'Level 2: trapezoids and circles', n: 2, gen: function (k) { return [I.trap, I.circle][k](); } },
    { name: 'Level 3: the other way round', n: 2, gen: function (k) { return [I.tri, I.missing][k](); } }
  ];
  var checkSet = function () { return [I.para(), I.tri(), I.trap(), I.circle(), I.para(), I.missing()]; };
  var S = [], bx = { stars: 1 };
  /* "Watch me" on the woodshop board: each step { line, draw: function } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var at = function (g, st, sel, note) { return function () { board(shape(g, st, sel), note); if (st && $('#pvcut')) setTimeout(function () { var c = $('#pvcut'); if (c) c.style.transform = 'translateX(' + c.dataset.dx + 'px)'; }, 60); }; };
  /* teach it again, another way (L.reteach): screen ids teach9, then we9; then back to set C */
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var RP = { type: 'para', b: 5, o: 3, h: 4, s: 5 };
  var reteach = function (sc, back) { again(sc, back, 'Another way: count the <em>square inches</em>.', [
      { draw: function () { var k = 70, X = 90, Y = 470, o = '';
          for (var i = 0; i <= 8; i++) o += ln([X + i * k, Y], [X + i * k, Y - 4 * k], 'stroke="#c9b48a" stroke-width="2"');
          for (var j = 0; j <= 4; j++) o += ln([X, Y - j * k], [X + 8 * k, Y - j * k], 'stroke="#c9b48a" stroke-width="2"');
          board(o + shape(RP, 0, { base: 1, height: 1 }), 'Each square is 1 square inch.'); }, line: 'Put the piece on a grid of square inches.' },
      { draw: at(RP, 1, { base: 1, height: 1 }, '5 squares in a row, 4 rows'), line: 'Move the corner over. Now count: 5 in a row, 4 rows.' },
      { draw: at(RP, 1, { base: 1, height: 1 }, '5 × 4 = 20 square inches'), line: '5 × 4 = 20. The slant side, 5, made no row.' }],
    I.para, 'Use the base and the dashed height. Not the slant.'); };
  var P1 = { type: 'para', b: 6, o: 3, h: 4, s: 5 }, T1 = { type: 'tri', b: 12, o: 6, h: 8, s: 10 }, Z1 = { type: 'trap', a: 3, b: 6, h: 4, s: 5 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('How much <em>wood</em> is in this piece?') + '<p class="hline">We cut pieces for a shtender.</p>');
    board(shape(P1, 0, {}), 'A parallelogram');
    PV.next('Let\'s find it');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 56, max: 2, say: 'Warm-up! Area of a 7 by 8 rectangle?', show: B('7 × 8 = <span style="color:#e0452b">?</span>'), short: '7 × 8', why: '7 × 8 = <b>56</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3.75, max: 3, dec: true, say: 'Warm-up! Multiply.', show: B('2.5 × 1.5 = <span style="color:#e0452b">?</span>'), short: '2.5 × 1.5', why: '25 × 15 = 375. Two places: <b>3.75</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: the parallelogram', run: function (sc) {
    demo(sc, 'Move the corner to make a <em>rectangle</em>.', [
      { draw: at(P1, 0, {}), line: 'Bottom 6. Slant side 5. Height 4: the dashed line, straight up.' },
      { draw: at(P1, 1, { base: 1, height: 1 }, 'A rectangle: 6 by 4'), line: 'Cut off the corner. Move it to the other end.' },
      { draw: at(P1, 1, { base: 1, height: 1 }, '6 × 4 = 24 square inches'), line: 'Now it is a rectangle. 6 × 4 = 24. The slant is not used.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the bottom and the dashed height.', false]; PV.ask(sc, I.para(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: the triangle', run: function (sc) {
    demo(sc, 'A triangle is <em>half</em> of a parallelogram.', [
      { draw: at(T1, 0, {}), line: 'Bottom 12. Height 8.' },
      { draw: at(T1, 1, { base: 1, height: 1 }, 'Two triangles: 12 × 8 = 96'), line: 'Turn a second one over. Together: a parallelogram, 12 × 8 = 96.' },
      { draw: at(T1, 1, { base: 1, height: 1 }, 'One triangle: 96 ÷ 2 = 48'), line: 'One triangle is half: 48 square inches.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['A triangle is half.', true];
    PV.ask(sc, { kind: 'who', say: 'Area of this triangle? Who\'s right?', show: tri(12, 8, 6, 10),
      opts: [{ name: 'Dovid', say: '12 × 6 = 72', pic: PIC.dovid }, { name: 'Avrumi', say: '12 × 6 ÷ 2 = 36', pic: PIC.avrumi }, { name: 'Binyamin', say: '12 × 10 ÷ 2 = 60', pic: PIC.binyamin }], right: 1,
      why: 'Base × height ÷ 2: 12 × 6 ÷ 2 = <b>36</b>. Dovid forgot the half. Binyamin used the slant side.', pay: 'Avrumi took half!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Bottom and height. Then take half.', false]; PV.ask(sc, I.tri(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: the trapezoid', run: function (sc) {
    demo(sc, 'A trapezoid: two of them make a <em>parallelogram</em>.', [
      { draw: at(Z1, 0, {}), line: 'Top 3. Bottom 6. Height 4.' },
      { draw: at(Z1, 1, { top: 1, bottom: 1, height: 1 }, '3 + 6 = 9 long'), line: 'Turn a second one over. The long piece is 3 + 6 = 9.' },
      { draw: at(Z1, 1, { top: 1, bottom: 1, height: 1 }, '9 × 4 = 36. Half: 18'), line: '9 × 4 = 36. One trapezoid is half: 18.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Top, bottom and height. Add top and bottom. Then take half.', false]; PV.ask(sc, I.trap(), 'learn', PV.go); } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Watch me: the circle', run: function (sc) {
    var c = function (v, dia, note) { return function () { board('<circle cx="550" cy="265" r="200" ' + WOOD + '/><circle cx="550" cy="265" r="9" fill="#3a2510"/>' +
      ln([dia ? 350 : 550, 265], [750, 265]) + '<text x="' + (dia ? 550 : 650) + '" y="240" text-anchor="middle" fill="#2a1a08">' + v + ' in</text>', note); }; };
    demo(sc, 'A circle: 3.14 × <em>radius</em> × radius.', [
      { draw: c(3, false, 'radius 3'), line: 'The radius goes from the middle to the edge: 3.' },
      { draw: c(3, false, '3.14 × 3 × 3 = 28.26'), line: '3 × 3 = 9. 3.14 × 9 = 28.26 square inches.' },
      { draw: c(6, true, 'across 6, so radius 3'), line: 'Across is 6? Then the radius is half: 3.' }]);
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the radius first. Then 3.14 × radius × radius.', true]; PV.ask(sc, I.circle(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Base × <em>height</em>, straight up.', pic: PIC.scene, alt: PIC.alt, title: 'The shtender pieces are cut', home: 'Find a triangle at home. Measure it. Find its area.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.GEO.L07.01', lv: 'AZ' }, shufPicks: true, id: 'g6-area7', skill: 'I can find the area of a parallelogram, a triangle, a trapezoid and a circle.', builds: 'Level 4: area of a rectangle', grower: { label: 'Pieces cut', slots: 24 }, reteach: reteach, screens: S }); });
})();
