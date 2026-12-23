/* v2/app/g7-math/circ8.js: Level 7 Math, the circumference and area of a circle (MATH.GEO.L08.02 on the map; 7.G.B.4, Pre-Algebra ch. 7).
   I can find the circumference and the area of a circle. Builds on g6-math area7 (the area of a circle: 3.14 × r × r).
   Story: Yehuda's bike ride to yeshiva: one turn of the wheel rolls the bike once around the wheel.
   Model (traditional, RULES 18): we use 3.14 for pi. Around (the circumference) = 3.14 × d. Given r, double it first (d = 2 × r).
   Area = 3.14 × r × r; given d, halve it first. Back from the circumference: d = C ÷ 3.14. One method each, practiced until quick.
   Kinds: pad (with the dot), pick by value (which number is the circumference / the area), pick then pad (big moment), who.
   Mistake met head-on: the circumference worked with r in place of d (3.14 × 4 for r = 4). Big moment: five round things.
   Two-right test (PROMPT-V6 section 4): every pick offers three numbers from three different slips; r is 3 or more and d is 6 or more,
   so 3.14 × 2r, 3.14 × r × r and 3.14 × r are never equal (they meet only at r = 2), and 3.14 + 2r never equals 3.14 × r for a whole r;
   the right one is the smallest, the middle or the biggest at random (MISTAKES 3e). Every key is checked from the screen by
   docs/v2-all/program/l7-checks/chkl7c.js. Who's right? turn: Binyamin (pct8 was Avrumi). */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/bicycle-at-rack.webp', alt: 'A bicycle with orange wheels parked at a metal bike rack',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:.68em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var N = function (v) { return String(Math.round(v * 1000) / 1000); };
  var P = function (v) { return N(3.14 * v); };
  /* a circle with its radius (mode 'r') or its diameter (mode 'd') drawn and labelled; mode 'c' labels the way around */
  var CIRC = function (mode, lab) {
    var line = mode === 'r' ? '<line x1="110" y1="95" x2="185" y2="95" stroke="#c0392b" stroke-width="4"/><circle cx="110" cy="95" r="4" fill="#3a2a1a"/><text x="147" y="85" font-size="20" text-anchor="middle" font-weight="700" fill="#c0392b">' + lab + '</text>'
      : mode === 'd' ? '<line x1="35" y1="95" x2="185" y2="95" stroke="#c0392b" stroke-width="4"/><text x="110" y="85" font-size="20" text-anchor="middle" font-weight="700" fill="#c0392b">' + lab + '</text>'
      : '<text x="110" y="100" font-size="20" text-anchor="middle" font-weight="700" fill="#1f6f3a">' + lab + '</text>';
    return '<svg viewBox="0 0 220 190" style="width:min(200px,60vw);max-height:170px;display:block;margin:4px auto" role="img" aria-label="a circle">' +
      '<circle cx="110" cy="95" r="75" fill="#fde9b8" stroke="' + (mode === 'c' ? '#1f6f3a' : '#3a2a1a') + '" stroke-width="' + (mode === 'c' ? 6 : 3) + '"/>' + line + '</svg>'; };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  /* UNROLL (M7-LIFT 2026-12-23, the teaching "why"): the rim of a wheel laid flat on the ground under it. Three diameters (red) fit on it
     and a little piece is left (0.14 of a d): that is where 3.14 comes from. The green rim draws itself once (no motion when Calm). */
  var UNROLL = function (lab) { var D = 64, C = 3.14 * D, x0 = 46, y = 150, cy = y - 3 - D / 2, seg = '', T = '1.8s';
    for (var k = 0; k < 3; k++) seg += '<line x1="' + (x0 + k * D + 2) + '" y1="' + (y + 14) + '" x2="' + (x0 + (k + 1) * D - 2) + '" y2="' + (y + 14) + '" stroke="#c0392b" stroke-width="5"/><text x="' + (x0 + k * D + D / 2) + '" y="' + (y + 38) + '" font-size="18" font-weight="800" text-anchor="middle" fill="#c0392b">d</text>';
    var spin = '<animateTransform attributeName="transform" type="rotate" from="0 ' + x0 + ' ' + cy + '" to="360 ' + x0 + ' ' + cy + '" dur="' + T + '" fill="freeze"/>';
    return '<svg viewBox="0 72 302 160" style="width:min(340px,84vw);max-height:200px;display:block;margin:4px auto" role="img" aria-label="a wheel rolls one turn and lays its edge flat: three diameters and a little more">' +
      '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + C) + '" y2="' + y + '" stroke="#1f6f3a" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="0"><animate attributeName="stroke-dashoffset" from="' + C + '" to="0" dur="' + T + '" fill="freeze"/></line>' +
      '<g><animateTransform attributeName="transform" type="translate" from="0 0" to="' + C + ' 0" dur="' + T + '" fill="freeze"/><g>' + spin +
      '<circle cx="' + x0 + '" cy="' + cy + '" r="' + D / 2 + '" fill="#fde9b8" stroke="#1f6f3a" stroke-width="5"/>' +
      '<line x1="' + (x0 - D / 2 + 3) + '" y1="' + cy + '" x2="' + (x0 + D / 2 - 3) + '" y2="' + cy + '" stroke="#c0392b" stroke-width="4"/></g>' +
      '<text x="' + x0 + '" y="' + (cy - 8) + '" font-size="16" font-weight="800" text-anchor="middle" fill="#c0392b">d</text></g>' +
      '<g opacity="0">' + seg + '<text x="' + (x0 + 3 * D + 5) + '" y="' + (y + 38) + '" font-size="14" font-weight="800" fill="#1f6f3a">+ a bit</text><animate attributeName="opacity" from="0" to="1" begin="' + T + '" dur=".4s" fill="freeze"/></g>' +
      (lab ? '<text x="' + (x0 + C / 2) + '" y="' + (y + 68) + '" font-size="18" font-weight="800" text-anchor="middle" fill="#1f6f3a">' + lab + '</text>' : '') + '</svg>'; };
  /* three values, the right one first; t picks which slips sit beside it, so the right one is smallest, middle or biggest at random */
  var I = {
    /* around from d (f: show the rule with the numbers, Level 1 only) */
    around: function (f) { var d = R(3, 20);
      return { kind: 'pad', n: +P(d), max: 4, dec: true, say: 'Find the circumference.', show: CIRC('d', 'd = ' + d) + tell('d = ' + d + ' cm.') + (f ? Bs('3.14 × ' + d + ' = ' + Q) : ''), short: 'around, d ' + d,
        why: 'C = 3.14 × d: 3.14 × ' + d + ' = <b>' + P(d) + '</b> cm.' }; },
    /* around from r: double first */
    aroundR: function () { var r = R(3, 10);
      return { kind: 'pad', n: +P(2 * r), max: 4, dec: true, say: 'Find the circumference.', show: CIRC('r', 'r = ' + r) + tell('r = ' + r + ' cm.'), short: 'around, r ' + r,
        why: 'd = 2 × ' + r + ' = ' + 2 * r + '. C = 3.14 × ' + 2 * r + ' = <b>' + P(2 * r) + '</b> cm.' }; },
    /* area from r */
    area: function () { var r = R(3, 10);
      return { kind: 'pad', n: +P(r * r), max: 5, dec: true, say: 'What is the area?', show: CIRC('r', 'r = ' + r) + tell('r = ' + r + ' cm.'), short: 'area, r ' + r,
        why: 'Area = 3.14 × r × r: 3.14 × ' + r + ' × ' + r + ' = <b>' + P(r * r) + '</b> square cm.' }; },
    /* area from d: halve first */
    areaD: function () { var r = R(3, 10), d = 2 * r;
      return { kind: 'pad', n: +P(r * r), max: 5, dec: true, say: 'What is the area?', show: CIRC('d', 'd = ' + d) + tell('d = ' + d + ' cm.'), short: 'area, d ' + d,
        why: 'r = ' + d + ' ÷ 2 = ' + r + '. 3.14 × ' + r + ' × ' + r + ' = <b>' + P(r * r) + '</b> square cm.' }; },
    /* back from the way around: d = C ÷ 3.14 */
    back: function () { var d = R(3, 20), c = P(d);
      return { kind: 'pad', n: d, max: 2, say: 'Find the diameter.', show: CIRC('c', 'C = ' + c) + tell('C = ' + c + ' cm.'), short: 'back, C ' + c,
        why: 'd = C ÷ 3.14. Move both points 2 places: ' + N(c * 100) + ' ÷ 314 = <b>' + d + '</b> cm.' }; },
    /* which number is the way around? (r given) */
    whichC: function () { var r = R(3, 9), t = R(0, 2); if (t === 1 && r === 4) t = 0; var right = 3.14 * 2 * r,
        o = t === 0 ? [3.14 * r, 3.14 * r * r] : t === 1 ? [3.14 * 4 * r, 3.14 * r * r] : [3.14 * r, 3.14 + 2 * r];
      return G4.shuf({ kind: 'pick', say: 'Which is the circumference?', show: CIRC('r', 'r = ' + r) + tell('r = ' + r + ' cm.'), opts: [right].concat(o).map(function (v) { return N(v) + ' cm'; }), right: 0, n: N(right) + ' cm', short: 'which around, r ' + r,
        why: 'd = ' + 2 * r + '. 3.14 × ' + 2 * r + ' = <b>' + N(right) + ' cm</b>.' }); },
    /* which number is the area? (d given) */
    whichA: function () { var r = R(3, 9), d = 2 * r, t = R(0, 2), right = 3.14 * r * r,
        o = t === 0 ? [3.14 * d, 3.14 * d * d] : t === 1 ? [3.14 * d, 3.14 * r] : [3.14 * d * d, 3.14 * 2 * r * r];
      return G4.shuf({ kind: 'pick', say: 'Which is the area?', show: CIRC('d', 'd = ' + d) + tell('d = ' + d + ' cm.'), opts: [right].concat(o).map(function (v) { return N(v) + ' square cm'; }), right: 0, n: N(right) + ' square cm', short: 'which area, d ' + d,
        why: 'r = ' + r + '. 3.14 × ' + r + ' × ' + r + ' = <b>' + N(right) + ' square cm</b>.' }); },
    /* the bike: one turn of the wheel goes once around it */
    word: function () { var w = PV.pick([['Yehuda\'s', 60], ['Avrumi\'s', 50], ['Dovid\'s', 40], ['Binyamin\'s', 70]]);
      return { kind: 'pad', n: +P(w[1]), max: 4, dec: true, say: 'One turn goes how far?', show: tell(w[0] + ' bike wheel is ' + w[1] + ' cm across. One turn lays its whole edge on the road.'), short: 'bike ' + w[1],
        why: 'One turn = the circumference: 3.14 × ' + w[1] + ' = <b>' + P(w[1]) + '</b> cm.' }; }
  };
  /* ---- THE WHEEL BOARD ON THE PICTURE (M678-S1 2026-12-22, check S1). Two models he works on, on a board beside the bike (on a phone
     the board covers the picture, so every tap is big enough for a finger):
     MEASURE: a wheel sits on a ruler that does not always start at 0. He taps where the wheel starts and where it ends: that is d.
     Then he works the way around (3.14 × d) or the area (halve d to get r, then 3.14 × r × r).
     ROLL: one turn of the wheel rolls it once around. The ground is marked every half a wheel across; he taps where one turn lands
     (a little past 3 wheels across: that is where 3.14 comes from), then works it out exactly. ---- */
  var $1 = function (q) { return document.querySelector(q); }, $$1 = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var BOARD = [3, 3, 64, 96], boxes = function () { BOARD = window.innerWidth < 700 ? [2, 3, 98, 97] : [3, 3, 64, 96]; };
  var onPic = function (inner) { var el = $1('#pvspots'); if (!el) return false; el.innerHTML = '<div style="position:absolute;left:' + BOARD[0] + '%;top:' + BOARD[1] + '%;width:' + (BOARD[2] - BOARD[0]) + '%;height:' + (BOARD[3] - BOARD[1]) + '%;background:rgba(255,250,240,.95);border:3px solid #7a5a2a;border-radius:8px;box-shadow:0 4px 12px rgba(40,25,5,.45)">' + inner + '</div>'; if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); return true; };
  var tap = function (q) { var e = $1(q); if (e) e.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
  var wheel = function (cx, cy, rr) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + rr + '" fill="#fde9b8" stroke="#e07a1f" stroke-width="7"/><circle cx="' + cx + '" cy="' + cy + '" r="' + Math.max(4, rr * 0.12) + '" fill="#3a2a1a"/>' +
    [0, 1, 2, 3, 4, 5].map(function (k) { var a = k * Math.PI / 3; return '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + rr * Math.cos(a)) + '" y2="' + (cy + rr * Math.sin(a)) + '" stroke="#9a8a70" stroke-width="1.5"/>'; }).join(''); };
  var meas = function (d, what, rad, alone) {   /* alone: in the check, the follow-up shows no formula (fresh review m7-lift-2) */   /* rad: he measures from the middle to the edge (r) instead of edge to edge */
    var s0 = R(0, 3), L = d + 4, X = function (v) { return 20 + (v - s0) * 320 / L; }, a0 = s0 + 2, a1 = a0 + d, r = d / 2;
    var m0 = rad ? a0 + r : a0, it = { kind: 'meas', act: true, drawn: 1, n: rad ? r : d, say: rad ? 'Tap the middle of the wheel. Then its edge.' : 'Tap where the wheel starts and ends.', short: 'measure ' + (rad ? 'r ' + r : 'd ' + d),
      why: rad ? 'The middle is at ' + m0 + ' and the edge at ' + a1 + ': ' + a1 + ' − ' + m0 + ' = <b>' + r + '</b> cm from the middle to the edge.' : 'The wheel goes from ' + a0 + ' to ' + a1 + ' on the ruler: ' + a1 + ' − ' + a0 + ' = <b>' + d + '</b> cm across.' };
    it.then = what === 'C' ? { kind: 'pad', n: +P(d), max: 4, dec: true, say: rad ? 'r = ' + r + ' cm. Find the circumference.' : 'd = ' + d + ' cm. Find the circumference.', show: Bs(rad ? '3.14 × (2 × ' + r + ') = ' + Q : '3.14 × ' + d + ' = ' + Q), short: 'around, d ' + d, why: 'C = 3.14 × d: 3.14 × ' + d + ' = <b>' + P(d) + '</b> cm.' }
      : { kind: 'pad', n: +P(r * r), max: 5, dec: true, say: rad ? 'r = ' + r + ' cm. What is the area?' : 'd = ' + d + ' cm. What is the area?', show: Bs('r = ' + d + ' ÷ 2 = ' + Q), short: 'area, d ' + d, why: 'r = ' + d + ' ÷ 2 = ' + r + '. 3.14 × ' + r + ' × ' + r + ' = <b>' + P(r * r) + '</b> square cm.' };
    if (what !== 'C') it.then.show = Bs('3.14 × r × r = ' + Q);
    if (alone) it.then.show = Bs((rad ? 'r = ' + r : 'd = ' + d) + ' cm');
    var draw = function (t) { var R2 = (X(a1) - X(a0)) / 2, y0 = Math.min(0, 200 - 2 * R2), h = '<svg viewBox="0 ' + y0 + ' 360 ' + (300 - y0) + '" style="width:100%;height:100%" role="img" aria-label="a wheel on a ruler">';   /* the whole wheel always shows */
      h += wheel((X(a0) + X(a1)) / 2, 214 - R2, R2);
      h += '<rect x="14" y="216" width="332" height="56" rx="4" fill="#f2d38a" stroke="#8a6a2a" stroke-width="2"/>';
      for (var v = s0; v <= s0 + L; v++) { var x = X(v), big = v % 5 === 0;
        h += '<line x1="' + x + '" y1="216" x2="' + x + '" y2="' + (big ? 242 : 232) + '" stroke="#3a2a1a" stroke-width="' + (big ? 2.5 : 1.5) + '"/>' + (big || L <= 12 ? '<text x="' + x + '" y="262" font-size="13" font-weight="800" text-anchor="middle" fill="#3a2a1a">' + v + '</text>' : '');
        if (t) h += '<rect data-mr="' + v + '" x="' + (x - 160 / L) + '" y="150" width="' + 320 / L + '" height="122" fill="' + (t.indexOf(v) >= 0 ? 'rgba(224,69,43,.35)' : 'rgba(0,0,0,0)') + '" style="cursor:pointer"/>'; }
      (t || [m0, a1]).forEach(function (v) { h += '<line x1="' + X(v) + '" y1="110" x2="' + X(v) + '" y2="244" stroke="#e0452b" stroke-width="3" stroke-dasharray="6 4" pointer-events="none"/>'; });
      return h + '</svg>'; };
    it.then.sceneHtml = function () { boxes(); return '<div style="position:absolute;left:' + BOARD[0] + '%;top:' + BOARD[1] + '%;width:' + (BOARD[2] - BOARD[0]) + '%;height:' + (BOARD[3] - BOARD[1]) + '%;background:rgba(255,250,240,.95);border:3px solid #7a5a2a;border-radius:8px">' + draw(null) + '</div>'; };
    it.draw = function (sc, head, finish) { var t = []; boxes();
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade brk" id="hun">Start over</button><button class="trade" id="hck">Check</button></div>');
      var shw = function () { onPic(draw(t)); $1('#rl').innerHTML = t.length === 2 ? 'From ' + Math.min(t[0], t[1]) + ' to ' + Math.max(t[0], t[1]) + ': <b>' + Math.abs(t[1] - t[0]) + '</b> cm' : t.length ? 'Now tap where it ends.' : 'The ruler does not start at 0.';
        $$1('[data-mr]').forEach(function (q) { q.onclick = function () { if (t.length === 2) t = []; t.push(+q.dataset.mr); STAGE.tone([[500 + t.length * 80, .05, .08, 'triangle']]); shw(); }; }); };
      $1('#hun').onclick = function () { t = []; shw(); };
      $1('#hck').onclick = function () { if (t.length < 2) { PV.info(rad ? 'Tap the middle and the edge.' : 'Tap both edges of the wheel.'); return; } var a = Math.min(t[0], t[1]), b = Math.max(t[0], t[1]); finish((a === m0 && b === a1) || (rad && a === a0 && b === m0), b - a, $1('#hck'), it.why); };
      shw(); };
    it.auto = function (wrong) { tap('[data-mr="' + m0 + '"]'); tap('[data-mr="' + (wrong ? a1 + 1 : a1) + '"]'); $1('#hck').click(); };
    return it; };
  /* ROLL (M7-LIFT fix, fresh review m7-lift-1.json must 1-2): the wheel touches the ground at 0, so one turn lands at 3.14 × d.
     The ground is marked in cm (S cm a mark, the smallest of 2, 5, 10, 20 that fits the roll), not in half-wheels, so the right mark
     moves with d: he must think "about 3 × d" before he taps. */
  var roll = function (d, tn, alone) {
    tn = tn || 1; var G = 14, c = +N(3.14 * d * tn), S = [2, 5, 10, 20].filter(function (s) { return G * s >= c * 1.08; })[0], gR = Math.floor(c / S), lo = gR * S, hi = (gR + 1) * S;
    var it = { kind: 'roll', act: true, drawn: 1, n: lo + ' to ' + hi, say: tn === 1 ? 'Roll the wheel one turn. Tap where it lands.' : 'Roll the wheel 2 turns. Tap where it lands.', show: tell('The wheel is ' + d + ' cm across.'), short: 'roll ' + tn + ', d ' + d,
      why: 'One turn is a bit more than 3 × ' + d + ' = ' + 3 * d + ' cm.' + (tn > 1 ? ' 2 turns: a bit more than ' + 6 * d + '.' : '') + ' It lands between ' + lo + ' and ' + hi + '.' };
    it.then = { kind: 'pad', n: c, max: 5, dec: true, say: alone ? 'Exactly how far?' : tn > 1 ? 'Exactly how far? 2 turns = 2 × C.' : 'Exactly how far? C = 3.14 × d.', show: alone ? Bs('d = ' + d + ' cm' + (tn > 1 ? ', 2 turns' : '')) : Bs((tn > 1 ? '2 × ' : '') + '3.14 × ' + d + ' = ' + Q), short: 'roll ' + tn + ', d ' + d,
      why: (tn > 1 ? '2 × ' : '') + '3.14 × ' + d + ' = <b>' + N(3.14 * d * tn) + '</b> cm.' };
    var X = function (k) { return 46 + k * 296 / G; }, rr = d / 2 * (X(1) - X(0)) / S;
    var draw = function (g, done) { var h = '<svg viewBox="0 112 360 132" style="width:100%;height:100%" role="img" aria-label="a wheel at 0 and the ground marked every ' + S + ' cm">';
      h += wheel(X(0), 200 - rr, rr) + '<line x1="14" y1="200" x2="348" y2="200" stroke="#3a2a1a" stroke-width="3"/>';
      for (var k = 0; k <= G; k++) h += '<line x1="' + X(k) + '" y1="' + (k % 2 ? 192 : 186) + '" x2="' + X(k) + '" y2="210" stroke="#3a2a1a" stroke-width="' + (k % 2 ? 1.5 : 3) + '"/>' + (k % 2 ? '' : '<text x="' + X(k) + '" y="232" font-size="13" font-weight="800" text-anchor="middle" fill="#3a2a1a">' + k * S + '</text>');
      for (k = 0; k < G; k++) h += '<rect data-rg="' + k + '" x="' + X(k) + '" y="120" width="' + (X(1) - X(0)) + '" height="130" fill="' + (k === g ? 'rgba(242,193,78,.6)' : 'rgba(0,0,0,0)') + '" style="cursor:pointer"/>';
      if (done) h += '<line x1="' + X(c / S) + '" y1="150" x2="' + X(c / S) + '" y2="210" stroke="#e0452b" stroke-width="4"/><text x="' + Math.min(X(c / S), 320) + '" y="142" font-size="14" font-weight="800" text-anchor="middle" fill="#e0452b">' + (tn > 1 ? '2 turns' : 'one turn') + '</text>';
      return h + '</svg>'; };
    it.then.sceneHtml = function () { boxes(); return '<div style="position:absolute;left:' + BOARD[0] + '%;top:' + BOARD[1] + '%;width:' + (BOARD[2] - BOARD[0]) + '%;height:' + (BOARD[3] - BOARD[1]) + '%;background:rgba(255,250,240,.95);border:3px solid #7a5a2a;border-radius:8px">' + draw(gR, true) + '</div>'; };
    it.draw = function (sc, head, finish) { var g = -1; boxes();
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hck">Check</button></div>');
      var shw = function () { onPic(draw(g)); $1('#rl').innerHTML = g < 0 ? 'Each mark is ' + S + ' cm.' : 'Between <b>' + g * S + '</b> and <b>' + (g + 1) * S + '</b> cm';
        $$1('[data-rg]').forEach(function (q) { q.onclick = function () { g = +q.dataset.rg; STAGE.tone([[480 + g * 30, .05, .08, 'triangle']]); shw(); }; }); };
      $1('#hck').onclick = function () { if (g < 0) { PV.info('Tap where it lands.'); return; } finish(g === gR, g * S + ' to ' + (g + 1) * S, $1('#hck'), it.why); };
      shw(); };
    it.auto = function (wrong) { tap('[data-rg="' + (wrong ? gR - 2 : gR) + '"]'); $1('#hck').click(); };
    return it; };
  I.measC = function (alone) { var rad = R(0, 1); return meas(rad ? 2 * R(2, 5) : R(4, 10), 'C', rad, alone); };
  I.measA = function (alone) { return meas(2 * R(2, 5), 'A', R(0, 1), alone); };
  I.roll = function (alone) { return roll(2 * R(2, 9), R(1, 2), alone); };
  var LEVELS = [
    { name: 'Level 1: the circumference', n: 6, gen: function (k) { return [I.roll, I.measC, I.aroundR, I.measC, I.whichC, I.roll][k](); } },
    { name: 'Level 2: the area', n: 6, gen: function (k) { return [I.measA, I.areaD, I.measA, I.whichA, I.measA, I.measC][k](); } },
    { name: 'Level 3: all of it', n: 6, gen: function (k) { return [I.back, I.measA, I.roll, I.word, I.measA, I.measC][k](); } }
  ];
  var checkSet = function () { return [I.measA(true), I.whichC(), I.roll(true), I.measC(true), I.back(), I.measA(true)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The bike ride', run: function (sc) {
    PV.show(sc, STAGE.say('One turn of a <em>wheel</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Yehuda rides his bike to yeshiva.</p><p>One turn of a wheel lays its whole edge on the road.</p><p>His wheel is 60 cm across.</p><p>How far does one turn go?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The bike ride', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'One turn goes about how far?', show: Bs('60 cm across'), opts: ['60 cm', '120 cm', '188.4 cm'], right: 2, n: '188.4 cm',
      why: 'The edge is a bit more than 3 times across: 3.14 × 60 = <b>188.4 cm</b>.', pay: '188.4 cm!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 28.26, max: 4, dec: true, say: 'Warm-up! The area of a circle.', show: CIRC('r', 'r = 3') + Bs('3.14 × 3 × 3 = ' + Q), short: '3.14 × 3 × 3', why: '3 × 3 = 9. 3.14 × 9 = <b>28.26</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up! d = 14 cm. What is r?', show: CIRC('d', 'd = 14') + Bs('r = 14 ÷ 2 = ' + Q), short: 'r from d 14', why: 'The radius is half the diameter: 14 ÷ 2 = <b>7</b> cm.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return Bs(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the circumference', run: function (sc) {
    G4.worked(sc, 'The rule: <em style="white-space:nowrap">C = 3.14 × d</em>', [CIRC('d', 'd = 10'), UNROLL('C: one whole turn'), CIRC('d', 'd = 10') + Bs('C = 3.14 × 10 = 31.4')],
      ['The line across the middle is the diameter, d.', 'Unroll the edge, the circumference. Three diameters fit, and a bit more.', 'So C = 3.14 × 10 = 31.4 cm.'], 'C = 3.14 × d. The 3.14 is called pi.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: from r', run: function (sc) {
    G4.worked(sc, 'Given r? <em>Double it</em> first.', [CIRC('r', 'r = 5'), CIRC('r', 'r = 5') + Bs('d = 2 × 5 = 10'), CIRC('r', 'r = 5') + Bs('3.14 × 10 = 31.4')],
      ['The radius, r, goes from the middle to the edge.', 'Two radii make the diameter: d = 2 × 5 = 10.', 'Now use d: C = 3.14 × 10 = 31.4 cm.'], 'Given r: double it. Then C = 3.14 × d.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the area', run: function (sc) {
    G4.worked(sc, 'Area: <em>3.14 × r × r</em>.', [CIRC('d', 'd = 8'), CIRC('d', 'd = 8') + Bs('r = 8 ÷ 2 = 4'), CIRC('d', 'd = 8') + Bs('3.14 × 4 × 4 = 50.24')],
      ['The area needs r. Here we know d = 8.', 'Halve it first: r = 4.', '3.14 × 4 × 4 = 50.24 square cm.'], 'Area = 3.14 × r × r. Given d, halve it first.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: back to d', run: function (sc) {
    G4.worked(sc, 'Know C? <em>Divide</em> by 3.14.', [CIRC('c', 'C = 47.1'), CIRC('c', 'C = 47.1') + Bs('d = 47.1 ÷ 3.14'), CIRC('c', 'C = 47.1') + Bs('4710 ÷ 314 = 15'), CIRC('c', 'C = 47.1') + Bs('3.14 × 15 = 47.1 ✓')],
      ['The circumference is 47.1 cm.', 'C = 3.14 × d. So d = C ÷ 3.14.', 'Move both points 2 places right: 4710 ÷ 314 = 15.', 'Check: 3.14 × 15 = 47.1. The diameter is 15 cm.'], 'd = C ÷ 3.14.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One turn: a bit more than 3 wheels across.', false]; PV.ask(sc, roll(10), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['C uses d. Here r = 5.', true];
    PV.ask(sc, { kind: 'who', say: 'r = 5 cm. Find the circumference.', show: CIRC('r', 'r = 5'),
      opts: [{ name: 'Avrumi', say: '15.7 cm. 3.14 × 5.', pic: PIC.avrumi }, { name: 'Binyamin', say: '31.4 cm. d is 10, so 3.14 × 10.', pic: PIC.binyamin }, { name: 'Yehuda', say: '78.5 cm. 3.14 × 5 × 5.', pic: PIC.yehuda }], right: 1,
      why: 'd = 10, so C = <b>31.4 cm</b>. Avrumi used r. Yehuda found the area.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Halve d first.', true]; PV.ask(sc, I.areaD(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Divide by 3.14.', true]; PV.ask(sc, I.back(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five round things: [name, what we know, its number, unit, what we find, right way, two slips] */
  var BIG = [
    ['Yehuda\'s bike wheel', 'd', 60, 'cm', 'the circumference', '3.14 × 60', ['3.14 × 30', '3.14 × 60 × 60']],
    ['The round table', 'r', 3, 'feet', 'the area', '3.14 × 3 × 3', ['3.14 × 6', '3.14 × 3']],
    ['The shul clock face', 'd', 40, 'cm', 'the area', '3.14 × 20 × 20', ['3.14 × 40 × 40', '3.14 × 40']],
    ['A round rug', 'C', 9.42, 'm', 'the diameter', '9.42 ÷ 3.14', ['9.42 × 3.14', '9.42 − 3.14']],
    ['Binyamin\'s bike wheel', 'r', 35, 'cm', 'the circumference', '3.14 × 70', ['3.14 × 35', '3.14 × 35 × 35']]
  ], bi = 0, bst = 0;
  var val = function (e) { var m = e.split(' '); var v = +m[0]; for (var k = 1; k < m.length; k += 2) { var x = +m[k + 1]; v = m[k] === '×' ? v * x : m[k] === '÷' ? v / x : v - x; } return Math.round(v * 1000) / 1000; };
  S.push({ id: 'big', sec: 'build', label: 'Round things', run: function bigRun(sc) {
    var o = BIG[bi], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five round things. Use 3.14.'); window.__big = { ask: true }; STAGE.item();
    var story = tell(o[0] + ': ' + o[1] + ' = ' + o[2] + ' ' + o[3] + '. Find ' + o[4] + '.'), v = val(o[5]), sq = o[4] === 'the area' ? 'square ' + o[3] : o[3];
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Step ' + (bi + 1) + ': which one finds it?', show: story, opts: [o[5]].concat(o[6]), right: 0, n: o[5], short: 'round ' + (bi + 1),
      why: (o[4] === 'the area' ? 'Area = 3.14 × r × r' + (o[1] === 'd' ? ', and r = ' + o[2] / 2 : '') : o[1] === 'C' ? 'd = C ÷ 3.14' : 'C = 3.14 × d' + (o[1] === 'r' ? ', and d = ' + o[2] * 2 : '')) + ': <b>' + o[5] + '</b>.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: v, max: 5, dec: true, say: 'Step ' + (bi + 1) + ': work it out.', show: story + Bs(o[5] + ' = ' + Q), short: o[5], pay: N(v) + ' ' + sq + '!', why: o[5] + ' = <b>' + N(v) + '</b> ' + sq + '.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[4] + ': ' + o[5] + ' = ' + N(v) + ' ' + sq }); bi++; bst = 0; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: CIRC('r', 'r = 4') + G4.oopsShow(PIC.dovid, 'Dovid', 'r = 4. C = 3.14 × 4 = 12.56 ?'),
      opts: ['He used r. C uses d = 8.', 'He should add: 3.14 + 4.', 'He should do 3.14 × 4 × 4.'], right: 0, n: 'use d = 8',
      why: 'C uses the diameter: d = 2 × 4 = 8. (3.14 × 4 × 4 is the area.)', pay: 'Use d!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 25.12, max: 4, dec: true, say: 'Fix it. Find the circumference.', show: CIRC('r', 'r = 4'), short: 'fix', why: 'd = 8. 3.14 × 8 = <b>25.12</b> cm.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 350, max: 3, say: 'How far is it really?', show: tell('On the map, 1 cm is 50 m. Two shuls are 7 cm apart.'), short: '7 cm at 50', why: '7 × 50 = <b>350</b> m.' },
      { kind: 'pad', n: 25, max: 2, say: 'A cake went from $40 to $50. Up by what percent?', show: Bs('$40 → $50'), short: '40 to 50', why: 'Up $10. 10 ÷ 40 = 0.25 = <b>25</b>%.' },
      { kind: 'pad', n: 7, max: 2, say: 'Solve. What is n?', show: Bs('3n + 5 = 26'), short: '3n + 5 = 26', why: 'Take 5: 3n = 21. Divide by 3: n = <b>7</b>.' },
      { kind: 'pad', n: 0.6, max: 2, dec: true, say: 'How much for one? Use the dot.', show: Bs('5 pens for $3'), short: '5 for $3', why: '$3 ÷ 5 = <b>$0.60</b>.' },
      I.around()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'C = <em>3.14 × d</em>. Area = 3.14 × r × r.', pic: PIC.scene, alt: PIC.alt, title: 'Your round things', home: 'Measure across a round plate. What is its circumference?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, work: true }, photos: [[PIC.scene, PIC.alt]], id: 'g7-circ8', skill: 'I can find the circumference and the area of a circle.', builds: 'Level 6: the area of a circle', grower: { label: 'Round things', slots: 40 }, screens: S }); });
})();
