/* v2/app/g8-math/ang9.js: Level 8 Math, angle facts and short proofs (MATH.GEO.L09.02 on the map; 8.G.A.2, 8.G.A.5, Pre-Algebra ch. 10).
   I can find angles with parallel lines and triangles, and say why. Builds on g8-math tran9 (slides, flips and turns keep angles).
   Story (scene mode, 2026-12-21): on the building site Reb Yehuda puts up the roof frame of the new hall: two parallel beams and
   a slanted rafter across them, drawn at the real angle. The boy taps the angles on the frame itself (angall: every angle of one
   size; angname: the angle with that name).
   Model (traditional, RULES 18): a straight line is 180°; vertical angles are equal; with parallel lines, corresponding angles and
   alternate interior angles are equal, and same-side interior angles add to 180°; a triangle's angles add to 180°; an outside
   angle equals the two far inside angles. A short proof: each step with its reason. Congruent triangles: the letters match in order.
   Kinds: pad (an angle), pick (the reason; the matching side), who.
   Two-right test (PROMPT-V6 section 4): the reason pick offers three different reasons and only one names the marked pair; the
   matching-side pick offers the three sides of the second triangle; every key is worked from the drawing (lines and label places
   read from the svg) by docs/v2-all/program/l8-checks/chkl8e.js.
   Mistake met head-on: calling same-side interior angles equal. Big moment: five angles on the roof frame.
   Who's right? turn: Tzvi (tran9 Binyamin). Oops: Avrumi. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/m2-site-bg.webp', alt: 'A sunny building site beside a brick shul: the first walls of a new hall, bricks, boards and a cement mixer',
    frame: '/pics/m2-cut-roof-frame.webp', frameAlt: 'A roof frame: two parallel wooden beams with one slanted rafter across both',
    done: '/pics/m2-site-hall-done.webp', doneAlt: 'The new hall finished, with a tiled entrance, and men and boys at the door in the evening light',
    tzvi: '/pics/core-c45-cast-tzvi.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var t = function (x, y, s, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="17" font-weight="700" fill="' + (c || '#2b2b2b') + '">' + s + '</text>'; };
  /* two parallel lines (y 60 and 150) cut by a slanted line. Places: 0 top-left, 1 top-right, 2 bottom-left, 3 bottom-right at
     the top crossing; 4-7 the same at the bottom crossing. The slant leans right, so places 1, 2, 5, 6 are the sharp angle. */
  var XT = 168, XB = 112, OFF = [[-24, -10], [26, -10], [-26, 22], [24, 22]];
  var par = function (labels) { var h = '<line x1="10" y1="60" x2="280" y2="60" stroke="#5a3a1a" stroke-width="3"/><line x1="10" y1="150" x2="280" y2="150" stroke="#5a3a1a" stroke-width="3"/>' +
      '<line x1="80" y1="200" x2="200" y2="10" stroke="#2f6fc0" stroke-width="3"/>' + '<text x="270" y="54" font-size="14" fill="#5a3a1a">▸</text><text x="270" y="144" font-size="14" fill="#5a3a1a">▸</text>';
    labels.forEach(function (l) { var p = l[0], ix = p < 4 ? XT : XB, iy = p < 4 ? 60 : 150, o = OFF[p % 4]; h += t(ix + o[0], iy + o[1], l[1], l[1] === '?' ? '#e0452b' : '#2b2b2b'); });
    return '<div style="text-align:center"><svg width="290" height="210" viewBox="0 0 290 210" style="max-width:76vw;height:auto" role="img" aria-label="two parallel lines cut by a slanted line">' + h + '</svg></div>'; };
  var sharp = function (p) { return [1, 2, 5, 6].indexOf(p) >= 0; };
  /* the pair's name */
  var KIND = function (p, q) { if ((p < 4) === (q < 4)) return (p % 4) + (q % 4) === 3 ? 'v' : 'line'; if (p % 4 === q % 4) return 'c';
    var a = p < 4 ? p : q, b = p < 4 ? q : p; if (a % 4 >= 2 && b % 4 <= 1) return (a % 4 === 2) === (b % 4 === 1) ? 'alt' : 'same'; return 'other'; };
  var NAME = { v: 'Vertical angles are equal.', c: 'Corresponding angles are equal.', alt: 'Alternate inside angles are equal.', same: 'Same-side inside angles add to 180°.', line: 'Angles on a straight line add to 180°.' };
  /* a triangle; ext: the outside angle at C */
  var tri = function (a, b, c, ext) { var h = '<polygon points="30,170 250,170 150,40" fill="#fbe9c6" stroke="#5a3a1a" stroke-width="3"/>' + (ext ? '<line x1="150" y1="40" x2="110" y2="-12" stroke="#5a3a1a" stroke-width="3" stroke-dasharray="6 4"/>' : '') +
      t(62, 160, a, a === '?' ? '#e0452b' : 0) + t(218, 160, b, b === '?' ? '#e0452b' : 0) + (ext ? t(106, 52, c, c === '?' ? '#e0452b' : 0) : t(150, 76, c, c === '?' ? '#e0452b' : 0)) + t(22, 190, 'A') + t(258, 190, 'B') + t(166, 40, 'C');
    return '<div style="text-align:center"><svg width="280" height="200" viewBox="0 -20 280 220" style="max-width:76vw;height:auto" role="img" aria-label="a triangle: angle A ' + a + ', angle B ' + b + (ext ? ', the outside angle at C ' : ', angle C ') + c + '">' + h + '</svg><div style="font-size:14px;opacity:.75">Not to scale.</div></div>'; };
  var deg = function (v) { return v + '°'; };
  /* ---- the roof frame on the yard (scene mode): two beams (parallel) and a rafter across them, all made of the board picture,
     drawn at the real angle. Beams at y 34 % and 64 % (H), x 14..86 % (W); the rafter crosses at angle A (the sharp angle).
     Places as in par(): 0 top-left, 1 top-right, 2 bottom-left, 3 bottom-right at the top crossing; 4-7 the same at the bottom. ---- */
  var BOARD = '/pics/m2-cut-board.webp', ASP = 619 / 1100, Y1 = 24, Y2 = 70, BH = 14;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var cross = function (A) { var dx = (Y2 - Y1) / Math.tan(A * Math.PI / 180) * ASP; return [[50 + dx / 2, Y1], [50 - dx / 2, Y2]]; };
  var placeAt = function (A, p) { var X = cross(A)[p < 4 ? 0 : 1], r = 12, q = p % 4, th = A * Math.PI / 180,
      ang = [(th + Math.PI) / 2, th / 2, th / 2 + Math.PI, (th + Math.PI) / 2 + Math.PI][q];   /* the middle of each angle's opening */
    return [X[0] + Math.cos(ang) * r * ASP, X[1] - Math.sin(ang) * r]; };
  var frame = function (o) {   /* o = { A, marks: { place: text }, tap: true, on: { place: 1 }, gold: place } */
    var A = o.A, X = cross(A), L = (Y2 - Y1) / Math.sin(A * Math.PI / 180) + 30, BS = 'filter:drop-shadow(0 0 1.5px #3a2510) drop-shadow(0 3px 3px rgba(0,0,0,.45));pointer-events:none',
      h = '<div style="position:absolute;left:8%;top:9%;width:84%;height:76%;border-radius:18px;background:rgba(255,250,235,.6);pointer-events:none"></div>';
    [Y1, Y2].forEach(function (y) { h += '<img src="' + BOARD + '" alt="" style="position:absolute;left:12%;top:' + (y - BH / 2) + '%;width:76%;height:' + BH + '%;object-fit:fill;' + BS + '">'; });
    h += '<img src="' + BOARD + '" alt="" style="position:absolute;left:' + (50 - L * ASP / 2) + '%;top:' + ((Y1 + Y2) / 2 - BH / 2) + '%;width:' + L * ASP + '%;height:' + BH + '%;object-fit:fill;transform:rotate(' + (-A) + 'deg);' + BS + '">';
    for (var p = 0; p < 8; p++) { var P = placeAt(A, p), m = o.marks && o.marks[p], gold = o.gold === p, on = o.on && o.on[p];
      if (o.tap && !gold) h += '<button data-ap="' + p + '" aria-label="angle ' + (p + 1) + '" class="pv-ang' + (on ? ' on' : '') + '" style="left:' + P[0] + '%;top:' + P[1] + '%">' + (m || '') + '</button>';
      else if (m || gold) h += '<div class="pv-ang lab' + (gold ? ' gold' : '') + '" style="left:' + P[0] + '%;top:' + P[1] + '%">' + (m || '') + '</div>'; }
    var host = $('#pvspots'); if (host) host.innerHTML = h; };
  var val = function (A, p) { return sharp(p) ? A : 180 - A; };
  /* tap every angle that is b°: the gold one is A° (or 180 − A); b is the same or the other size */
  var allAct = function (o) { var A = o.A, p = o.p, b = o.same ? val(A, p) : 180 - val(A, p), want = [];
    for (var x = 0; x < 8; x++) if (x !== p && val(A, x) === b) want.push(x);
    var it = { kind: 'angall', act: true, drawn: 1, A: A, p: p, b: b, ans: want.join(','), say: o.say || 'Tap every angle that is ' + b + '°.', who: o.who,
      show: tell(o.story || 'The beams are parallel. The gold angle is ' + val(A, p) + '°.'), short: 'all ' + b, n: want.length + ' angles', pay: o.pay || (want.length + ' angles of ' + b + '°!'),
      why: (o.same ? 'Every ' + (sharp(p) ? 'sharp' : 'wide') + ' angle is ' + b + '°' : 'The ' + (sharp(p) ? 'wide' : 'sharp') + ' angles are 180 − ' + val(A, p) + ' = ' + b + '°') + ': <b>' + (o.same ? 3 : 4) + ' more</b>.' };
    it.draw = function (sc, head, finish, quiet) { var on = {};
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="agk">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { var mk = {}; mk[p] = val(A, p) + '°'; for (var k in on) mk[k] = b + '°';
        frame({ A: A, marks: mk, tap: true, on: on, gold: p }); var n = Object.keys(on).length; $('#rl').textContent = n ? n + ' tapped' : 'Tap the angles in the frame.';
        $$('[data-ap]').forEach(function (bt) { bt.onclick = function () { var x = +bt.dataset.ap; if (on[x]) delete on[x]; else on[x] = 1; STAGE.tone([[500 + x * 40, .04, .06, 'sine']]); draw(); }; }); };
      $('#agk').onclick = function () { var got = Object.keys(on).map(Number).sort().join(','); if (!got) { PV.info('Tap an angle first.'); return; } finish(got === it.ans, got, $('#agk'), it.why); };
      draw(); };
    it.auto = function (wrong) { var L = want.slice(); if (wrong) L.pop(); var go = function () { if (L.length) { $('[data-ap="' + L.shift() + '"]').click(); setTimeout(go, 25); } else $('#agk').click(); }; go(); };
    return it; };
  /* tap the angle with that name: corresponding, alternate inside, vertical, same-side inside (one place only) */
  var NM = { c: 'the corresponding angle', alt: 'the alternate inside angle', v: 'the vertical angle', same: 'the same-side inside angle' };
  var nameAct = function (o) { var A = o.A, p = o.p, k = o.k, q = -1; for (var x = 0; x < 8; x++) if (x !== p && KIND(p, x) === k) q = x;
    var it = { kind: 'angname', act: true, drawn: 1, A: A, p: p, k: k, ans: q, say: o.say || 'Tap ' + NM[k] + '.', who: o.who, show: tell(o.story || 'Find it from the gold angle.'), short: 'name ' + k, n: 'place ' + q,
      pay: o.pay || (k === 'same' ? 'They add to 180°!' : 'Equal angles!'), why: NAME[k] + ' ' + (k === 'same' ? 180 - val(A, p) : val(A, p)) + '°: <b>' + (k === 'v' ? 'across the crossing' : k === 'c' ? 'the same place on the other beam' : k === 'alt' ? 'inside, on the other side' : 'inside, on the same side') + '</b>.' };
    it.draw = function (sc, head, finish, quiet) {
      PV.show(sc, head + STAGE.say(it.say) + it.show); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var mk = {}; mk[p] = val(A, p) + '°'; frame({ A: A, marks: mk, tap: true, gold: p });
      $$('[data-ap]').forEach(function (bt) { bt.onclick = function () { var x = +bt.dataset.ap; finish(x === q, x, bt, it.why); }; }); };
    it.auto = function (wrong) { var x = wrong ? (q + 1) % 8 === p ? (q + 2) % 8 : (q + 1) % 8 : q; $('[data-ap="' + x + '"]').click(); };
    return it; };
  var angA = function () { return R(8, 16) * 5; };
  var INSIDE = [2, 3, 4, 5];

  var I = {
    /* on the frame: tap every angle that is the same size as the gold one (same) or the other size */
    all: function () { var A = angA(), p = R(0, 7), same = kb(2, 'al') === 0; return allAct({ A: A, p: p, same: same }); },
    /* on the frame: tap the angle with that name */
    name: function () { var k = ['c', 'alt', 'v', 'same'][kb(4, 'nm')], A = angA(), p = (k === 'alt' || k === 'same') ? INSIDE[R(0, 3)] : R(0, 7); return nameAct({ A: A, p: p, k: k }); },
    /* parallel lines: one angle given, find another */
    par: function () { var a = R(8, 16) * 5, p = R(0, 7), q; do { q = R(0, 7); } while (q === p); var v = function (x) { return sharp(x) ? a : 180 - a; };
      return { kind: 'pad', n: v(q), max: 3, say: 'The lines are parallel. Find the ? angle.', show: par([[p, deg(v(p))], [q, '?']]), short: 'par ' + p + '-' + q,
        why: (v(q) === v(p) ? 'Both are the ' + (sharp(q) ? 'sharp' : 'wide') + ' angle: <b>' + v(q) + '°</b>.' : 'One sharp, one wide: they add to 180. 180 − ' + v(p) + ' = <b>' + v(q) + '°</b>.') }; },
    /* why are they equal? */
    why: function () { var k = ['v', 'c', 'alt'][kb(3, 'wy')], a = R(8, 16) * 5, p, q;
      do { p = R(0, 7); q = R(0, 7); } while (p === q || KIND(p, q) !== k);
      var opts = [NAME[k]].concat(['v', 'c', 'alt', 'same'].filter(function (x) { return x !== k; }).sort(function () { return Math.random() - .5; }).slice(0, 2).map(function (x) { return NAME[x]; }));
      var v = sharp(p) ? a : 180 - a;
      return G4.shuf({ kind: 'pick', say: 'Both are ' + v + '°. Why?', show: par([[p, deg(v)], [q, deg(v)]]), opts: opts, right: 0, n: NAME[k], short: 'why ' + k,
        why: '<b>' + NAME[k] + '</b>' }); },
    /* same-side inside: they add to 180 */
    same: function () { var a = R(8, 16) * 5, s = kb(2, 'ss'), p = s ? 2 : 3, q = s ? 4 : 5, v = sharp(p) ? a : 180 - a;
      return { kind: 'pad', n: 180 - v, max: 3, say: 'Same-side inside angles. Find ?.', show: par([[p, deg(v)], [q, '?']]), short: 'same ' + v,
        why: 'Same-side inside angles add to 180°. 180 − ' + v + ' = <b>' + (180 - v) + '°</b>.' }; },
    /* a triangle's third angle */
    tri: function () { var a, b; do { a = R(6, 18) * 5; b = R(6, 18) * 5; } while (a + b > 150 || a === b);
      return { kind: 'pad', n: 180 - a - b, max: 3, say: 'Find angle C.', show: tri(deg(a), deg(b), '?'), short: 'tri ' + a + ',' + b,
        why: 'A triangle adds to 180°. 180 − ' + a + ' − ' + b + ' = <b>' + (180 - a - b) + '°</b>.' }; },
    /* the outside angle */
    ext: function () { var a, b; do { a = R(6, 16) * 5; b = R(6, 16) * 5; } while (a + b > 150 || a === b);
      return { kind: 'pad', n: a + b, max: 3, say: 'Find the outside angle at C.', show: tri(deg(a), deg(b), '?', true), short: 'ext ' + a + ',' + b,
        why: 'The outside angle equals the two far angles: ' + a + ' + ' + b + ' = <b>' + (a + b) + '°</b>.' }; },
    /* congruent triangles: the matching side */
    part: function () { var S = [['AB', 'DE'], ['BC', 'EF'], ['AC', 'DF']], i = kb(3, 'pt'), n = R(3, 12);
      return G4.shuf({ kind: 'pick', say: 'Which side is also ' + n + ' cm?', show: tell('Triangle ABC ≅ triangle DEF. The letters match in order.') + Bs(S[i][0] + ' = ' + n + ' cm'), opts: [S[i][1], S[(i + 1) % 3][1], S[(i + 2) % 3][1]], right: 0, n: S[i][1], short: 'part ' + S[i][0],
        why: 'A matches D, B matches E, C matches F. So ' + S[i][0] + ' matches <b>' + S[i][1] + '</b>.' }); }
  };
  /* the short try (a game level follows): acts in 5 of 6 */
  var LEVELS = [
    { name: 'Level 1: equal angles', n: 2, gen: function (k) { return [I.all, I.name][k](); } },
    { name: 'Level 2: the frame and a triangle', n: 2, gen: function (k) { return [I.all, I.tri][k](); } },
    { name: 'Level 3: name the angle', n: 2, gen: function (k) { return [I.name, I.all][k](); } }
  ];
  var checkSet = function () { return [I.all(), I.all(), I.tri(), I.name(), I.ext(), I.why()]; };
  /* "I do" on the frame: each step { line, A, marks, gold } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0, sh = function (o) { frame({ A: o.A, marks: o.marks, gold: o.gold }); }; sh(steps[0]);
    var step = function () { if (k >= steps.length) { PV.next('Next', function () { PV.go(); }); return; } var o = steps[k++]; sh(o);
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1800); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The roof frame', run: function (sc) {
    PV.show(sc, STAGE.say('Reb Yehuda builds the <em>roof frame</em>!') + '<p class="hline">Two beams lie parallel.</p><p class="hline">A slanted rafter crosses both.</p><p class="hline">Each cut needs the right angle.</p>');
    frame({ A: 60, marks: { 1: '60°' }, gold: 1 });
    PV.next('Let\'s find the angles');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The roof frame', run: function (sc) {
    PV.ask(sc, nameAct({ A: 60, p: 1, k: 'c', say: 'Tap the angle in the same place below.', story: 'The gold angle is 60°.', pay: 'Same place, same angle!' }), 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 115, max: 3, say: 'Warm-up! Subtract.', show: Bs('180 − 65 = ' + Q), short: '180 − 65', why: '180 − 65 = <b>115</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Warm-up! Flip (2, 3) over the x-axis.', show: Bs('(2, 3)'), opts: ['(2, −3)', '(−2, 3)', '(−2, −3)'], right: 0, n: '(2, −3)', short: 'flip', why: 'Over the x-axis, y changes sign: <b>(2, −3)</b>.' }), 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: one crossing', run: function (sc) {
    demo(sc, 'A <em>straight line</em> is 180°.', [
      { A: 60, marks: { 1: '60°' }, gold: 1, line: 'The rafter crosses the top beam. One angle is 60°.' },
      { A: 60, marks: { 1: '60°', 0: '120°' }, gold: 1, line: 'Side by side on a straight line: 180 − 60 = 120.' },
      { A: 60, marks: { 1: '60°', 0: '120°', 2: '60°' }, gold: 1, line: 'Across from it: vertical angles. They are equal: 60.' },
      { A: 60, marks: { 1: '60°', 0: '120°', 2: '60°', 3: '120°' }, gold: 1, line: 'Side by side: add to 180. Across: equal.' }]);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: parallel lines', run: function (sc) {
    demo(sc, 'Parallel beams: the <em>same place</em>.', [
      { A: 60, marks: { 1: '60°' }, gold: 1, line: 'The rafter crosses both beams at the same slant.' },
      { A: 60, marks: { 1: '60°', 5: '60°' }, gold: 1, line: 'Same place on the other beam: corresponding angles. Equal.' },
      { A: 60, marks: { 1: '60°', 5: '60°', 2: '60°', 6: '60°' }, gold: 1, line: 'So all four sharp angles are 60°.' },
      { A: 60, marks: { 1: '60°', 5: '60°', 2: '60°', 6: '60°', 0: '120°', 3: '120°', 4: '120°', 7: '120°' }, gold: 1, line: 'All four wide angles are 180 − 60 = 120.' }]);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: inside angles', run: function (sc) {
    demo(sc, 'Between the <em>beams</em>.', [
      { A: 60, marks: { 2: '60°' }, gold: 2, line: 'Between the beams: inside angles.' },
      { A: 60, marks: { 2: '60°', 5: '60°' }, gold: 2, line: 'Inside, on the other side of the rafter: alternate inside. Equal.' },
      { A: 60, marks: { 2: '60°', 4: '120°' }, gold: 2, line: 'Inside, on the same side: same-side inside.' },
      { A: 60, marks: { 2: '60°', 4: '120°' }, gold: 2, line: 'They are not equal. They add to 180: 60 + 120.' }]);
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: triangles', run: function (sc) {
    G4.worked(sc, 'A triangle is <em>180°</em>.', [tri('50°', '70°', '?'), Bs('180 − 50 − 70 = 60'), tri('50°', '70°', '?', true), Bs('50 + 70 = 120')],
      ['Two angles are 50° and 70°.', 'All three add to 180: C is 60°.', 'Now the outside angle at C.', 'It equals the two far angles: 120°.'], 'Outside angle: add the two far angles.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: say why', run: function (sc) {
    G4.worked(sc, 'A short <em>proof</em>: a reason for each step.', [par([[1, '60°'], [2, '?'], [6, '?']]), Bs('top: 60° · vertical angles'), Bs('bottom: 60° · corresponding'), Bs('ABC ≅ DEF: AB matches DE')],
      ['We know one angle: 60°.', 'Step 1: across from it, 60°. Reason: vertical angles.', 'Step 2: the same place below, 60°. Reason: corresponding angles.', 'Congruent triangles: the letters match in order.'], 'Every step needs a reason.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Sharp angles are all equal. Wide ones too.', false]; PV.ask(sc, I.all(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Same side inside: add to 180.', true];
    PV.ask(sc, { kind: 'who', say: 'One is 70°. Find ?. Who\'s right?', show: par([[2, '70°'], [4, '?']]),
      opts: [{ name: 'Dovid', say: '70°. Parallel lines make equal angles.', pic: PIC.dovid }, { name: 'Tzvi', say: '110°. Same-side inside: 180 − 70.', pic: PIC.tzvi }, { name: 'Yehuda', say: '20°. 90 − 70.', pic: PIC.yehuda }], right: 1,
      why: 'Between the beams, on the same side: they add to 180. 180 − 70 = <b>110°</b>.', pay: 'Tzvi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['All three add to 180.', true]; PV.ask(sc, I.tri(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Between the beams, on the same side.', true]; PV.ask(sc, nameAct({ A: 55, p: 3, k: 'same' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five cuts on the roof frame */
  var MY = [
    allAct({ A: 55, p: 1, same: true, who: 'Sharp cuts', say: 'Rafter 1: tap every 55° angle.', story: 'The rafter meets the beam at 55°.', pay: 'Four sharp cuts!' }),
    allAct({ A: 55, p: 1, same: false, who: 'Wide cuts', say: 'Rafter 1: tap every 125° angle.', story: '180 − 55 = 125.', pay: 'Four wide cuts!' }),
    G4.shuf({ kind: 'pick', who: 'The reason', say: 'Rafter 2: both are 65°. Why?', show: par([[2, '65°'], [5, '65°']]), opts: [NAME.alt, NAME.v, NAME.same], right: 0, n: 'alternate', short: 'frame 3', why: '<b>' + NAME.alt + '</b>', pay: 'Alternate inside!' }),
    { kind: 'pad', n: 55, max: 3, who: 'Triangle', say: 'A corner brace: find angle C.', show: tri('55°', '70°', '?'), short: 'frame 4', why: '180 − 55 − 70 = <b>55°</b>.', pay: '55°!' },
    { kind: 'pad', n: 125, max: 3, who: 'Outside angle', say: 'Find the outside angle at C.', show: tri('55°', '70°', '?', true), short: 'frame 5', why: '55 + 70 = <b>125°</b>.', pay: '125°!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The roof frame', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.frame, PIC.frameAlt, 'Five cuts on the roof frame.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, MY[mi].draw ? MY[mi] : Object.assign({}, MY[mi]), 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: MY[mi].who, slip: MY[mi].pay.replace('!', '') }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Same-side inside. What went wrong?', show: par([[2, '70°'], [4, '70° ?']]) + G4.oopsShow(PIC.avrumi, 'Avrumi', '70° and 70° ?'),
      opts: ['Same-side inside angles add to 180: 110°.', 'He should double it: 140°.', 'Nothing. Parallel lines make equal angles.'], right: 0, n: 'add to 180',
      why: 'Inside, on the same side: one sharp, one wide. They add to 180.', pay: 'They add to 180!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 110, max: 3, say: 'Fix it. Find ?.', show: par([[2, '70°'], [4, '?']]), short: 'fix', why: '180 − 70 = <b>110°</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.ext(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 13, max: 2, say: 'How long is the long side?', show: Bs('5² + 12² = c²'), short: 'c', why: '25 + 144 = 169. √169 = <b>13</b>.' },
      { kind: 'pad', n: 7, max: 2, say: 'Which whole number goes in the box?', show: Bs(Q + ' < √50 < 8'), short: '√50 below', why: '49 < 50 < 64: <b>7</b>.' },
      { kind: 'pad', n: 5, max: 1, say: 'What number goes on top?', show: Bs('0.555... = ' + Q + '/9'), short: '0.555...', why: 'One digit repeats: over 9. <b>5/9</b>.' },
      { kind: 'pad', n: -4, max: 2, neg: true, say: 'Turn halfway round (0, 0). New x?', show: Bs('(4, 1) → (' + Q + ', −1)'), short: 'half turn', why: 'Both signs change: <b>−4</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Equal, or add to <em>180°</em>? Say why.', pic: PIC.done, alt: PIC.doneAlt, title: 'The roof is on', home: 'Find two parallel lines and a slanted line at home. Name two equal angles.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* every board he earns goes on the pile in the yard */
    grows: { pieces: ['/pics/m2-cut-board.webp'], size: 12, n: 24, at: (function () { var a = []; for (var i = 0; i < 24; i++) a.push([8 + (i % 3) * 13, 96 - Math.floor(i / 3) * 2.2]); return a; })() } },
    game: { game: 'sky-bridges', skill: 'MATH.GEO.L09.02' }, shufPicks: true, id: 'g8-ang9', skill: 'I can find angles with parallel lines and triangles, and say why.', builds: 'Level 8: slide, flip and turn', grower: { label: 'Boards', slots: 24 }, screens: S }); });
})();
