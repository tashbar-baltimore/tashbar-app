/* v2/app/g8-math/vol9.js: Level 8 Math, volume of cylinders, cones and spheres (MATH.GEO.L09.04 on the map; 8.G.C.9, Pre-Algebra ch. 11).
   I can find the volume of a cylinder, a cone and a sphere. Builds on g7-math circ8 (circles: area πr²).
   Story (scene mode, 2026-12-21): the water tank for the new hall on the building site. He pours water in and taps the height it
   comes to: so many cubic metres of water over one metre of tank (πr²); a full cone (the hopper) fills a third of its tank; a
   ball of water fills two thirds of a tank as wide and as tall as the ball (that is where ⁴⁄₃ comes from).
   Model (traditional, RULES 18): cylinder V = πr²h (the base circle times the height); cone V = ⅓πr²h (a third of the cylinder
   with the same base and height); sphere V = ⁴⁄₃πr³. Answers in π (45π), and with π ≈ 3.14 (45π ≈ 141.3). Cylinder surface area:
   two circles and the label: 2πr² + 2πrh. A diameter is halved first.
   Kinds: pad (the number before π; a 3.14 answer), pick (which formula), who.
   Two-right test (PROMPT-V6 section 4): the formula pick offers the three formulas, one per shape; every key is worked from the
   drawn shape's labels (aria-label read with the drawn text) by docs/v2-all/program/l8-checks/chkl8e.js.
   Mistake met head-on: using the diameter as the radius. Shape (TEACH-PRACTICE-DEEPEN 1b): a game follows, so no big moment, oops or mixed review.
   Who's right? turn: Yehuda (ang9 Tzvi). */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/m2-site-bg.webp', alt: 'A sunny building site beside a brick shul: the first walls of a new hall, bricks, boards and a cement mixer',
    tank: '/pics/m2-cut-water-tank.webp', tankAlt: 'A round metal water tank on short legs with a tap, and a cone-shaped hopper beside it',
    done: '/pics/m2-site-hall-done.webp', doneAlt: 'The new hall finished, with a water tank behind and a dome on top, and men and boys at the door',
    yehuda: '/pics/core-c45-cast-yehuda.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp', avrumi: '/pics/core-c45-cast-avrumi.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var tx = function (x, y, s) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="17" font-weight="700" fill="#2b2b2b">' + s + '</text>'; };
  var wrap = function (lab, h) { return '<div style="text-align:center"><svg width="230" height="190" viewBox="0 0 230 190" style="max-width:62vw;height:auto" role="img" aria-label="' + lab + '">' + h + '</svg></div>'; };
  /* d: true when the diameter is shown instead of the radius. Plain math models. */
  var cyl = function (r, h, d) { var lab = 'a cylinder: ' + (d ? 'diameter ' + 2 * r : 'radius ' + r) + ', height ' + h;
    return wrap(lab, '<path d="M50 40 L50 150 A65 18 0 0 0 180 150 L180 40" fill="#cfe3f5" stroke="#2f6fc0" stroke-width="3"/><ellipse cx="115" cy="40" rx="65" ry="18" fill="#e4f0fa" stroke="#2f6fc0" stroke-width="3"/>' +
      (d ? '<line x1="50" y1="40" x2="180" y2="40" stroke="#d9473b" stroke-width="2.5" stroke-dasharray="5 3"/>' + tx(115, 34, 'd = ' + 2 * r) : '<line x1="115" y1="40" x2="180" y2="40" stroke="#d9473b" stroke-width="2.5" stroke-dasharray="5 3"/>' + tx(148, 34, 'r = ' + r)) +
      '<line x1="200" y1="40" x2="200" y2="150" stroke="#5a3a1a" stroke-width="2"/>' + tx(214, 100, 'h') + tx(214, 120, h)); };
  var cone = function (r, h, d) { var lab = 'a cone: ' + (d ? 'diameter ' + 2 * r : 'radius ' + r) + ', height ' + h;
    return wrap(lab, '<path d="M115 20 L50 150 A65 18 0 0 0 180 150 Z" fill="#fbe9c6" stroke="#5a3a1a" stroke-width="3"/><ellipse cx="115" cy="150" rx="65" ry="18" fill="none" stroke="#5a3a1a" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<line x1="115" y1="20" x2="115" y2="150" stroke="#2f6fc0" stroke-width="2"/>' + tx(100, 100, h) +
      (d ? '<line x1="50" y1="150" x2="180" y2="150" stroke="#d9473b" stroke-width="2.5"/>' + tx(115, 186, 'd = ' + 2 * r) : '<line x1="115" y1="150" x2="180" y2="150" stroke="#d9473b" stroke-width="2.5"/>' + tx(148, 186, 'r = ' + r))); };
  var sph = function (r, d) { var lab = 'a sphere: ' + (d ? 'diameter ' + 2 * r : 'radius ' + r);
    return wrap(lab, '<circle cx="115" cy="95" r="75" fill="#d7ecd0" stroke="#3a7a2a" stroke-width="3"/><ellipse cx="115" cy="95" rx="75" ry="20" fill="none" stroke="#3a7a2a" stroke-width="2" stroke-dasharray="4 3"/>' +
      (d ? '<line x1="40" y1="95" x2="190" y2="95" stroke="#d9473b" stroke-width="2.5"/>' + tx(115, 88, 'd = ' + 2 * r) : '<line x1="115" y1="95" x2="190" y2="95" stroke="#d9473b" stroke-width="2.5"/>' + tx(152, 88, 'r = ' + r))); };
  var V = function (t) { return Bs(t + ' = ' + Q + 'π'); };
  var FORM = ['πr²h', '⅓πr²h', '⁴⁄₃πr³'];
  /* ---- the water tank on the yard (scene mode, 2026-12-21). The tank picture (m2-cut-water-tank, cropped to the tank) stands on the
     right; its body is cut into 1 m layers. On the left: the hopper (a cone, cropped from the same picture and stretched to the tank's
     width and height: same radius, same height) or a ball of water (a plain math model). He taps the height the water comes to on the
     gauge; the water in the tank rises to his height. One metre of tank holds πr² (the base circle): that is the whole idea. ---- */
  var TANK = '/pics/m2-cut-water-tank.webp', ASP = 619 / 1100;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var TT = 3, TH = 94, TW = TH * ASP * 521 / 565, TL = 99 - TW,   /* the tank box (crop x 31..552, y 229..794 of the 1024 picture) */
    BX0 = TL + .013 * TW, BX1 = TL + .992 * TW, BY0 = TT + .17 * TH, BY1 = TT + .7 * TH;   /* its body */
  var crop = function (L, T, W, H, cx, cy, cw, ch) {   /* a piece of the tank picture in a box */
    return '<div style="position:absolute;left:' + L + '%;top:' + T + '%;width:' + W + '%;height:' + H + '%;overflow:hidden;pointer-events:none">' +
      '<img src="' + TANK + '" alt="" style="position:absolute;max-width:none;left:' + (-cx / cw * 100) + '%;top:' + (-cy / ch * 100) + '%;width:' + (1024 / cw * 100) + '%;height:' + (1024 / ch * 100) + '%"></div>'; };
  var tank = function (o) {   /* o = { n: metres tall, lvl, r: radius label, d: show the diameter, other: 'hopper'|'ball', full, br: ball radius, tr: tank radius } */
    var n = o.n, h = '<div style="position:absolute;left:1%;top:2%;width:98%;height:96%;border-radius:18px;background:rgba(255,250,235,.55);pointer-events:none"></div>';
    h += crop(TL, TT, TW, TH, 31, 229, 521, 565);
    var wh = (o.lvl || 0) / n * (BY1 - BY0);
    h += '<div id="vtw" style="position:absolute;left:' + BX0 + '%;width:' + (BX1 - BX0) + '%;top:' + (BY1 - wh) + '%;height:' + wh + '%;background:rgba(40,130,230,.55);border-top:3px solid #1d5fae;transition:all .5s;pointer-events:none"></div>';
    for (var i = 1; i < n; i++) h += '<div style="position:absolute;left:' + BX0 + '%;width:' + (BX1 - BX0) + '%;top:' + (BY1 - i / n * (BY1 - BY0)) + '%;border-top:2px dashed rgba(255,255,255,.95);pointer-events:none"></div>';
    var mid = (BX0 + BX1) / 2;
    if (o.r) h += '<div style="position:absolute;left:' + (o.d ? BX0 : mid) + '%;width:' + (o.d ? BX1 - BX0 : (BX1 - BX0) / 2) + '%;top:' + (BY0 - 1) + '%;border-top:4px solid #d9473b;pointer-events:none"></div>' +
      '<div class="pv-vlab" style="left:' + (o.d ? mid : (mid + BX1) / 2) + '%;top:' + (BY0 - 7) + '%">' + (o.d ? 'd = ' + 2 * o.r : 'r = ' + o.r) + ' m</div>';
    h += '<div class="pv-vlab" style="left:' + (BX0 - 4) + '%;top:' + ((BY0 + BY1) / 2) + '%">' + n + ' m</div>';
    if (o.other === 'hopper') { var hw = BX1 - BX0, hl = 2 + (TL - 2 - hw) / 2;
      h += crop(hl, BY0 - 2, hw, BY1 - BY0, 640, 415, 352, 285);
      if (o.full !== false) h += '<div style="position:absolute;left:' + hl + '%;top:' + (BY0 - 2) + '%;width:' + hw + '%;height:' + (BY1 - BY0) + '%;background:rgba(40,130,230,.5);clip-path:polygon(5% 7%,95% 7%,50% 100%);pointer-events:none"></div>'; }
    if (o.other === 'ball') { var bw = Math.min((BX1 - BX0) * o.br / o.tr, 60 * ASP), bh = bw / ASP, cx = 2 + (TL - 2) / 2;
      h += '<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;left:' + (cx - bw / 2) + '%;top:' + (BY1 - bh) + '%;width:' + bw + '%;height:' + bh + '%;pointer-events:none" aria-hidden="true"><defs><radialGradient id="vbg" cx="35%" cy="30%"><stop offset="0" stop-color="#d4ecff"/><stop offset="1" stop-color="#2a7fd6"/></radialGradient></defs><circle cx="50" cy="50" r="48" fill="url(#vbg)" stroke="#1d5fae" stroke-width="2"/></svg>' +
        '<div class="pv-vlab" style="left:' + cx + '%;top:' + (BY1 - bh - 6) + '%">ball r = ' + o.br + ' m</div>'; }
    var host = $('#pvspots'); if (host) host.innerHTML = h; };
  /* the act: tap the height the water comes to (the gauge, 1 m a step), then Check */
  var levelAct = function (o) {   /* o = { mode: 'level'|'pour'|'ball', n, tr, d, V, c, br, say, story, who, pay } */
    var key = o.mode === 'level' ? o.V / (o.tr * o.tr) : o.mode === 'pour' ? o.c * o.n / 3 : 4 * o.br * o.br * o.br / 3 / (o.tr * o.tr);
    var it = { kind: 'tanklevel', act: true, drawn: 1, mode: o.mode, N: o.n, tr: o.tr, d: !!o.d, V: o.V, c: o.c, br: o.br, ans: key, n: key + ' m', who: o.who, say: o.say, show: tell(o.story),
      short: o.mode + ' ' + key, pay: o.pay || 'The water is at ' + key + ' m!',
      why: o.mode === 'level' ? (o.d ? 'r = ' + o.tr + '. ' : '') + 'One metre of water: π × ' + o.tr + '² = ' + o.tr * o.tr + 'π. ' + o.V + 'π ÷ ' + o.tr * o.tr + 'π = <b>' + key + ' m</b>.'
        : o.mode === 'pour' ? 'A cone holds a third of its tank. ' + (o.c === 1 ? 'One hopper' : 'Two hoppers') + ': ' + (o.c === 1 ? '' : '2 × ') + '⅓ of ' + o.n + ' m = <b>' + key + ' m</b>.'
        : 'The ball: ⁴⁄₃π × ' + o.br + '³ = ' + 4 * o.br * o.br * o.br / 3 + 'π. One metre of tank: ' + o.tr * o.tr + 'π. ' + 4 * o.br * o.br * o.br / 3 + ' ÷ ' + o.tr * o.tr + ' = <b>' + key + ' m</b>.' };
    var sc0 = { n: o.n, r: o.mode === 'level' ? o.tr : 0, d: o.d, other: o.mode === 'pour' ? 'hopper' : o.mode === 'ball' ? 'ball' : null, br: o.br, tr: o.tr };
    it.draw = function (sc, head, finish, quiet) { var at = 0;
      var g = ''; for (var k = o.n; k >= 1; k--) g += '<button class="pv-gl" data-gl="' + k + '">' + k + ' m</button>';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="pv-gauge" id="vgg">' + g + '</div><div class="hopbtns"><button class="trade" id="vgk">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { tank(Object.assign({ lvl: at }, sc0)); $$('[data-gl]').forEach(function (b) { b.classList.toggle('on', +b.dataset.gl <= at && at > 0); b.classList.toggle('top', +b.dataset.gl === at); }); };
      $$('[data-gl]').forEach(function (b) { b.onclick = function () { at = +b.dataset.gl; STAGE.tone([[380 + at * 40, .05, .08, 'sine']]); draw(); }; });
      $('#vgk').onclick = function () { if (!at) { PV.info('Tap a height first.'); return; } finish(at === key, at, $('#vgk'), it.why); };
      draw(); };
    it.auto = function (wrong) { var x = wrong ? (key < o.n ? key + 1 : key - 1) : key; $('[data-gl="' + x + '"]').click(); $('#vgk').click(); };
    return it; };
  /* the three kinds, with numbers that land on whole metres */
  var lvlI = function (dd) { var tr = R(2, 5), n = R(5, 8), k = R(2, n - 1), d = dd === undefined ? kb(3, 'lvd') === 0 : dd;
    return levelAct({ mode: 'level', n: n, tr: tr, d: d, V: tr * tr * k, say: 'Pour in ' + tr * tr * k + 'π m³. Tap the water height.', story: 'The tank: ' + (d ? 'd = ' + 2 * tr : 'r = ' + tr) + ' m. It is ' + n + ' m tall.' }); };
  var pourI = function () { var n = PV.pick([3, 6, 9]), c = n === 3 ? 1 : kb(2, 'pc') + 1;
    return levelAct({ mode: 'pour', n: n, c: c, say: 'Pour ' + (c === 1 ? 'one full hopper' : 'two full hoppers') + ' in. Tap the height.', story: 'The hopper is a cone. Same radius and same height as the tank: ' + n + ' m.' }); };
  var BALLS = [[3, 3, 6], [3, 3, 7], [3, 6, 3], [3, 6, 4], [6, 6, 9]];
  var ballI = function () { var b = BALLS[kb(BALLS.length, 'bl')];
    return levelAct({ mode: 'ball', br: b[0], tr: b[1], n: b[2], say: 'Pour the ball of water in. Tap the height.', story: 'The ball: r = ' + b[0] + ' m. The tank: r = ' + b[1] + ' m, ' + b[2] + ' m tall.' }); };
  var I = {
    /* cylinder: r²h */
    cyl: function () { var r = R(2, 6), h = R(2, 9), d = kb(3, 'cyd') === 0;
      return { kind: 'pad', n: r * r * h, max: 3, say: 'Find the volume, in π.', show: cyl(r, h, d) + V('V'), short: 'cyl ' + r + ',' + h,
        why: (d ? 'Halve the diameter: r = ' + r + '. ' : '') + 'πr²h = π × ' + r * r + ' × ' + h + ' = <b>' + r * r * h + 'π</b>.' }; },
    /* cone: a third */
    cone: function () { var r, h; do { r = R(2, 6); h = R(2, 9); } while ((r * r * h) % 3); var d = kb(3, 'cnd') === 0;
      return { kind: 'pad', n: r * r * h / 3, max: 3, say: 'Find the volume, in π.', show: cone(r, h, d) + V('V'), short: 'cone ' + r + ',' + h,
        why: (d ? 'Halve the diameter: r = ' + r + '. ' : '') + '⅓ × π × ' + r * r + ' × ' + h + ' = ' + r * r * h + 'π ÷ 3 = <b>' + r * r * h / 3 + 'π</b>.' }; },
    /* sphere: 4/3 r³ */
    sph: function () { var r = PV.pick([3, 6]), d = kb(2, 'spd') === 0;
      return { kind: 'pad', n: 4 * r * r * r / 3, max: 3, say: 'Find the volume, in π.', show: sph(r, d) + V('V'), short: 'sphere ' + r,
        why: (d ? 'Halve the diameter: r = ' + r + '. ' : '') + 'r³ = ' + r * r * r + '. ⁴⁄₃ × ' + r * r * r + ' = <b>' + 4 * r * r * r / 3 + 'π</b>.' }; },
    level: lvlI, pour: pourI, ball: ballI
  };
  /* the short try (a game level follows): acts in 4 of 6 */
  var LEVELS = [
    { name: 'Level 1: the tank', n: 2, gen: function (k) { return [I.level, I.cyl][k](); } },
    { name: 'Level 2: the hopper', n: 2, gen: function (k) { return [I.pour, I.cone][k](); } },
    { name: 'Level 3: the ball', n: 2, gen: function (k) { return [I.ball, I.level][k](); } }
  ];
  var checkSet = function () { return [I.level(false), I.pour(), I.ball(), I.level(true), I.cone(), I.sph()]; };
  /* "I do" on the tank: each step { line, t: tank() options } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; tank(steps[0].t);
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; tank(o.t);
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1800); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  /* teach it again, another way (L.reteach): screen ids teach9, then we9, as PV.reteach names them; then back to set C */
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: one metre at a <em>time</em>.', [
      { t: { n: 4, r: 2 }, line: 'A tank: r = 2 m, 4 m tall.' },
      { t: { n: 4, r: 2, lvl: 1 }, line: '1 m of water: π × 2 × 2 = 4π.' },
      { t: { n: 4, r: 2, lvl: 2 }, line: '2 m: 4π + 4π = 8π.' },
      { t: { n: 4, r: 2, lvl: 4 }, line: '4 m: 4 × 4π = 16π m³.' }],
    function () { return I.level(false); }, 'Find what 1 m holds: π × r × r. Then count the metres.'); };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Find the <em>volume</em> of round shapes.') + '<p class="hline">How much water does the tank hold?</p>');
    tank({ n: 6, r: 3, other: 'hopper' });
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 25, max: 3, say: 'Warm-up! Area of the circle, in π.', show: Bs('r = 5. A = ' + Q + 'π'), short: 'circle', why: 'πr² = π × 25 = <b>25π</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 60, max: 3, say: 'Warm-up! Volume of the box?', show: Bs('3 × 4 × 5 = ' + Q), short: 'box', why: '3 × 4 × 5 = <b>60</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: cylinder', run: function (sc) {
    demo(sc, 'Cylinder: <em>base × height</em>.', [
      { t: { n: 5, r: 3 }, line: 'The tank: r = 3 m, 5 m tall.' },
      { t: { n: 5, r: 3, lvl: 1 }, line: 'One metre of water is a circle 1 m thick: π × 3² = 9π.' },
      { t: { n: 5, r: 3, lvl: 3 }, line: 'Three metres: 3 × 9π = 27π.' },
      { t: { n: 5, r: 3, lvl: 5 }, line: 'Full: 5 × 9π = 45π m³. V = πr²h.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One metre holds π × r². How many metres?', false]; PV.ask(sc, I.level(false), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Is that the radius or the diameter?', true];
    PV.ask(sc, { kind: 'who', say: 'Find the volume. Who\'s right?', show: cyl(2, 5, true),
      opts: [{ name: 'Binyamin', say: '20π. r = 2, so 4 × 5.', pic: PIC.binyamin }, { name: 'Dovid', say: '80π. 16 × 5.', pic: PIC.dovid }, { name: 'Avrumi', say: '10π. 2 × 5.', pic: PIC.avrumi }], right: 0,
      why: 'd = 4, so r = 2. π × 4 × 5 = <b>20π</b>. Dovid squared the diameter. Avrumi did not square.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: cone', run: function (sc) {
    demo(sc, 'Cone: <em>a third</em> of the cylinder.', [
      { t: { n: 3, other: 'hopper' }, line: 'The hopper is a cone. Same radius, same height as the tank.' },
      { t: { n: 3, other: 'hopper', lvl: 1 }, line: 'Pour it in: the water comes to 1 m. A third!' },
      { t: { n: 3, other: 'hopper', lvl: 3 }, line: 'Three hoppers fill the tank.' },
      { t: { n: 3, other: 'hopper', lvl: 3 }, line: 'So a cone is ⅓ of its cylinder: V = ⅓πr²h.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A cone is a third of its tank.', true]; PV.ask(sc, I.pour(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: sphere', run: function (sc) {
    demo(sc, 'Sphere: <em>⁴⁄₃πr³</em>.', [
      { t: { n: 6, other: 'ball', br: 3, tr: 3 }, line: 'A ball of water: r = 3 m. A tank just as wide and tall: r = 3 m, 6 m tall.' },
      { t: { n: 6, other: 'ball', br: 3, tr: 3, lvl: 4 }, line: 'Pour the ball in: 4 m of the 6. Two thirds!' },
      { t: { n: 6, other: 'ball', br: 3, tr: 3, lvl: 4 }, line: 'One metre is 9π, so the ball is 4 × 9π = 36π.' },
      { t: { n: 6, other: 'ball', br: 3, tr: 3, lvl: 4 }, line: 'The rule: ⁴⁄₃πr³ = ⁴⁄₃ × 27π = 36π.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the ball: ⁴⁄₃πr³. Divide by πr²: what 1 m of tank holds.', true]; PV.ask(sc, I.ball(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Cylinder πr²h. Cone: <em>a third</em>. Sphere ⁴⁄₃πr³.', pic: PIC.done, alt: PIC.doneAlt, title: 'The tank is full', home: 'Measure a can at home. Find its volume in π.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* every full tank he earns stands in a row along the yard */
    grows: { pieces: [PIC.tank], size: 9, n: 12, at: (function () { var a = []; for (var i = 0; i < 12; i++) a.push([4 + (i % 6) * 7, 93 - Math.floor(i / 6) * 9]); return a; })() } },
    game: { game: 'sky-bridges', skill: 'MATH.GEO.L09.04' }, shufPicks: true, id: 'g8-vol9', skill: 'I can find the volume of a cylinder, a cone and a sphere.', builds: 'Level 7: circles', grower: { label: 'Tanks', slots: 12 }, reteach: reteach, screens: S }); });
})();
