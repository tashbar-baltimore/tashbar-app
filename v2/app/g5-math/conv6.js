/* v2/app/g5-math/conv6.js: Level 5 Math, change units (big to small: times; small to big: divide) and a line plot of eighths
   (program.json Level 5; 5.MD.A.1, 5.MD.B.2). I can change big units to small and small to big, and use fractions on a line plot.
   Builds on g4-math/unit5 (big to small by times) and g4-math/plot5 (read a line plot).
   Story: building the sukkah with Abba: boards in feet and inches, rope in yards, and a line plot of the screws in eighths of an inch.
   Method (RULES 18): big to small, times by how many small in one big; small to big, divide by it; what does not make a whole big unit is left over.
   On the line plot: each X is one screw; add the lengths of all the X's as eighths; longest take away shortest.
   Kinds: pad (big to small; small to big; a half unit; what is left over; an X count; the total of the X's; longest take away shortest; how many longer than 4/8; a shaah zmanis, a Torah Math word problem: hours to minutes, then ÷ 12),
   pick (times or divide), who.
   Two-right test: every small-to-big number divides with nothing left; a left-over item names the whole units, so one number fits; the
   times-or-divide pick has one right (the other two give a wrong number); on a line plot the longest and the shortest have X's.
   Mistake met head-on: small to big done by times (36 inches = 432 feet). Big moment: the sukkah, five steps. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-c45-p-sukkah.webp', alt: 'A father and son build a sukkah at night',
    end: '/pics/g1-sukkah-p1.webp', ealt: 'Two boys hold up a long green and red paper chain at a kitchen table',
    shmuli: '/pics/core-f-cast-shmuli.webp', chaim: '/pics/core-f-cast-chaim.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var mix = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  var cm = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  /* big unit, small unit, how many small in one big */
  var U = [['feet', 'inches', 12, 'foot'], ['yards', 'feet', 3, 'yard'], ['pounds', 'ounces', 16, 'pound'], ['gallons', 'quarts', 4, 'gallon'], ['meters', 'centimeters', 100, 'meter'], ['kilograms', 'grams', 1000, 'kilogram']];
  var u = function (o) { o = o || {}; var L = U.filter(function (x) { return (!o.even || x[2] % 2 === 0) && (!o.left || x[2] < 100); }); return PV.pick(L); };
  var fact = function (x) { return '1 ' + x[3] + ' = ' + cm(x[2]) + ' ' + x[1]; };
  /* the line plot: eighths of an inch, 1/8 to 6/8, X's stacked */
  var lp = function () { for (;;) { var c = [R(0, 2), R(0, 3), R(1, 4), R(0, 4), R(0, 3), R(0, 2)], n = c.reduce(function (a, b) { return a + b; }, 0);
      var lo = c.findIndex(function (k) { return k > 0; }), hi = 5 - c.slice().reverse().findIndex(function (k) { return k > 0; });
      if (n >= 6 && n <= 12 && hi - lo >= 3) return { c: c, n: n, lo: lo, hi: hi, tot: c.reduce(function (a, k, i) { return a + k * (i + 1); }, 0) }; } };
  var plot = function (d) { var W = 330, x0 = 30, dx = 54, base = 160, h = '<svg viewBox="0 0 ' + (W + 20) + ' 212" style="width:360px;max-width:88vw;height:auto" role="img" aria-label="a line plot of screw lengths">';
    h += '<line x1="10" y1="' + base + '" x2="' + (W + 10) + '" y2="' + base + '" stroke="#3a2510" stroke-width="3"/>';
    d.c.forEach(function (k, i) { var x = x0 + i * dx; h += '<line x1="' + x + '" y1="' + (base - 7) + '" x2="' + x + '" y2="' + (base + 7) + '" stroke="#3a2510" stroke-width="3"/><text x="' + x + '" y="' + (base + 28) + '" text-anchor="middle" font-size="18" font-weight="800" fill="#2a1a08">' + (i + 1) + '/8</text>';
      for (var j = 0; j < k; j++) h += '<text x="' + x + '" y="' + (base - 14 - j * 25) + '" text-anchor="middle" font-size="24" font-weight="900" fill="#2e7d3b">X</text>'; });
    h += '<text x="' + (W / 2 + 10) + '" y="208" text-anchor="middle" font-size="13" fill="#5a4630">screw length (inches)</text>';
    return '<div style="text-align:center">' + h + '</svg></div>'; };
  /* ---- ON THE WORK TABLE (L68-REST 2026-12-22, check S1): a slip lies on the work table of the sukkah scene. Change the units: he taps
     × or ÷ on the slip (more small units, or fewer big ones), then writes the number. The line plot of the screws lies there too: he taps
     the screws the question asks for (each X is one screw). A first-try right answer adds a screw to the box on the table. ---- */
  var $1 = function (q) { return document.querySelector(q); }, $$1 = function (q) { return [].slice.call(document.querySelectorAll(q)); };
  /* a screen with no scene (the big moment, the mixed review): the act brings the scene picture into the card and draws on it */
  var inl = function (sc) { if (document.querySelector('#pvspots')) return; var d = document.createElement('div'); d.id = 'pvspots';
    d.style.cssText = 'position:relative;width:min(100%,440px);aspect-ratio:1100/620;margin:6px auto;border-radius:14px;overflow:hidden;background:url(' + PIC.scene + ') center/cover';
    var say = document.querySelector('.st-cmd'); if (say && say.parentNode) say.parentNode.insertBefore(d, say.nextSibling); };
  var slip = function (inner) { var el = $1('#pvspots'); if (!el) return; el.innerHTML = '<div style="position:absolute;' + (el.clientWidth < 500 ? 'left:1%;top:2%;width:98%;height:96%' : 'left:28%;top:49%;width:70%;height:48%') + ';container-type:size;background:rgba(255,252,240,.95);border:2px solid #8a5a2b;border-radius:12px;box-shadow:0 4px 12px rgba(0,0,0,.4);pointer-events:none">' + inner + '</div>'; };
  /* x: the units; dn: big to small; k: how many (big, or small when !dn); w2: a half (k and a half) */
  var signAct = function (x, dn, k, half, base) { var r = cm(x[2]), want = dn ? '×' : '÷', n = dn ? k * x[2] + (half ? x[2] / 2 : 0) : k;
    var it = Object.assign({ kind: 'units', act: true, drawn: 1, n: n }, base);
    it.draw = function (sc, head, finish) { var top = (dn ? (half ? k + ' 1/2' : k) + ' ' + x[0] : cm(k * x[2]) + ' ' + x[1]) + ' = ' + Q + ' ' + (dn ? x[1] : x[0]);
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<p class="runline" id="cvl">Tap × or ÷ on the slip.</p><div id="w"></div>'); if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); inl(sc);
      var draw = function (chosen) { slip('<div style="position:absolute;left:0;right:0;top:8cqh;text-align:center;font-weight:900;font-size:min(8cqw,22cqh);color:#2a1a08">' + top + '</div>' +
          '<div style="position:absolute;left:0;right:0;top:36cqh;text-align:center;font-weight:800;font-size:min(5cqw,13cqh);color:#7a4a1c">' + fact(x) + '</div>' +
          '<div style="position:absolute;left:0;right:0;top:58cqh;display:flex;gap:6cqw;justify-content:center">' + ['×', '÷'].map(function (o) { return '<button data-cv="' + o + '" style="pointer-events:auto;cursor:pointer;min-width:22cqw;height:32cqh;border-radius:2cqw;border:.6cqw solid #8a5a2b;background:' + (chosen === o ? '#ffe08a' : '#fff') + ';font:inherit;font-weight:900;font-size:min(7cqw,20cqh);color:#2a1a08">' + o + ' ' + r + '</button>'; }).join('') + '</div>');
        $$1('[data-cv]').forEach(function (b) { b.onclick = function () { if (chosen) return;
          if (b.dataset.cv !== want) { finish(false, b.dataset.cv + ' ' + r, b, (dn ? 'Big to small: more of them. × ' + r + '. ' : 'Small to big: fewer of them. ÷ ' + r + '. ') + it.why); return; }
          STAGE.tone([[620, .05, .08, 'sine']]); draw(want); $1('#cvl').textContent = dn ? (half ? k + ' × ' + r + ', and half of ' + r + ' more.' : k + ' × ' + r + ' = ?') : cm(k * x[2]) + ' ÷ ' + r + ' = ?';
          PV.pad($1('#w'), function (val, el) { finish(val === n, val, el, it.why); }, 5); }; }); };
      draw(''); };
    it.auto = function (wrong) { if (wrong) { $1('[data-cv="' + (want === '×' ? '÷' : '×') + '"]').click(); return; } $1('[data-cv="' + want + '"]').click(); String(n).split('').forEach(function (d) { $1('#w [data-k="' + d + '"]').click(); }); $1('#w [data-k="ck"]').click(); };
    return it; };
  /* the line plot on the table: X's he can tap. pick(i) says which columns are asked for; then (opt) a number to write */
  var plotSlip = function (d, marked, note) { var h = '', cw = 84 / 6;
    d.c.forEach(function (k, i) { var x = 8 + cw * (i + .5);
      h += '<div style="position:absolute;left:' + (x - .4) + 'cqw;top:64cqh;width:.8cqw;height:6cqh;background:#3a2510"></div><div style="position:absolute;left:' + (x - 6) + 'cqw;width:12cqw;top:72cqh;text-align:center;font-weight:900;font-size:min(4.6cqw,11cqh);color:#2a1a08">' + (i + 1) + '/8</div>';
      for (var j = 0; j < k; j++) h += '<button data-lx="' + i + ',' + j + '" aria-label="screw ' + (i + 1) + '/8" style="position:absolute;left:' + (x - 5) + 'cqw;top:' + (52 - j * 12.5) + 'cqh;width:10cqw;height:12cqh;padding:0;border:none;border-radius:2cqw;background:' + (marked[i + ',' + j] ? '#ffe08a' : 'transparent') + ';font:inherit;font-weight:900;font-size:min(6cqw,12cqh);line-height:1;color:' + (marked[i + ',' + j] ? '#b5541c' : '#2e7d3b') + ';pointer-events:auto;cursor:pointer">X</button>'; });
    slip('<div style="position:absolute;left:4cqw;right:4cqw;top:64cqh;height:.8cqh;background:#3a2510"></div>' + h + '<div style="position:absolute;left:0;right:0;bottom:2cqh;text-align:center;font-weight:800;font-size:min(3.6cqw,8cqh);color:#5a4630">' + (note || 'screw length (inches)') + '</div>'); };
  /* tap the X's in the columns cols; then, if ask, write a number */
  var tapAct = function (d, cols, base, ask, one) {   /* one: a screw from each column is enough (the longest and the shortest) */ var it = Object.assign({ kind: 'lplot', act: true, drawn: 1 }, base), need = 0; cols.forEach(function (i) { need += d.c[i]; });
    it.draw = function (sc, head, finish) { var mk = {};
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<p class="runline" id="cvl">Tap the screws.</p><div id="w"><div class="hopbtns"><button class="trade" id="lpk">Check</button></div></div>'); if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); inl(sc);
      var draw = function () { plotSlip(d, mk, Object.keys(mk).length ? Object.keys(mk).length + (Object.keys(mk).length === 1 ? ' screw' : ' screws') + ' tapped' : '');
        $$1('[data-lx]').forEach(function (b) { b.onclick = function () { var q = b.dataset.lx; if (mk[q]) delete mk[q]; else mk[q] = 1; STAGE.tone([[560, .04, .06, 'sine']]); draw(); }; }); };
      $1('#lpk').onclick = function () { var ks = Object.keys(mk), inC = ks.every(function (q) { return cols.indexOf(+q.split(',')[0]) >= 0; }), ok = inC && (one ? cols.every(function (i) { return ks.some(function (q) { return +q.split(',')[0] === i; }); }) : ks.length === need);
        if (!ok) { finish(false, ks.length + ' tapped', $1('#lpk'), it.why); return; }
        if (!ask) { finish(true, need, $1('#lpk'), it.why); return; }
        STAGE.tone([[700, .05, .08, 'sine']]); $1('#cvl').textContent = ask[0];
        PV.pad($1('#w'), function (val, el) { finish(val === ask[1], val, el, it.why); }, 3); };
      draw(); };
    it.auto = function (wrong) { var cl = 0; cols.forEach(function (i) { for (var j = 0; j < d.c[i]; j++) { if (wrong && !cl++) continue; $1('[data-lx="' + i + ',' + j + '"]').click(); } });
      if (wrong && need === 0) $1('[data-lx]').click(); $1('#lpk').click();
      if (!wrong && ask) { String(ask[1]).split('').forEach(function (dg) { $1('#w [data-k="' + dg + '"]').click(); }); $1('#w [data-k="ck"]').click(); } };
    return it; };
  var I = {
    /* big to small: times */
    down: function (x) { x = x || u(); var k = R(2, 9);
      return signAct(x, true, k, false, { say: 'Change the units.', short: k + ' ' + x[0], why: fact(x) + '. ' + k + ' × ' + cm(x[2]) + ' = <b>' + cm(k * x[2]) + '</b> ' + x[1] + '.' }); },
    /* small to big: divide */
    up: function (x) { x = x || u(); var k = R(2, 9), n = k * x[2];
      return signAct(x, false, k, false, { say: 'Change the units.', short: n + ' ' + x[1], why: fact(x) + '. ' + cm(n) + ' ÷ ' + cm(x[2]) + ' = <b>' + k + '</b> ' + x[0] + '.' }); },
    /* a half: w 1/2 big = ? small */
    half: function () { var x = u({ even: true }), w = R(1, 5), n = w * x[2] + x[2] / 2;
      return signAct(x, true, w, true, { say: 'Change the big unit to the small one.', short: w + ' 1/2 ' + x[0],
        why: w + ' × ' + cm(x[2]) + ' = ' + cm(w * x[2]) + '. Half of ' + cm(x[2]) + ' is ' + cm(x[2] / 2) + '. Together: <b>' + cm(n) + '</b> ' + x[1] + '.' }); },
    /* what is left over: n small = k big and ? small */
    left: function () { var x = u({ left: true }), k = R(1, 6), s = R(1, x[2] - 1), n = k * x[2] + s;
      return { kind: 'pad', n: s, max: 2, say: 'How many ' + x[1] + ' are left over?', show: B(n + ' ' + x[1] + ' = ' + k + ' ' + x[0] + ' ' + Q + ' ' + x[1]) + '<p style="text-align:center;margin:4px 0 0">' + fact(x) + '</p>', short: n + ' ' + x[1] + ' left',
        why: k + ' × ' + x[2] + ' = ' + k * x[2] + '. ' + n + ' − ' + k * x[2] + ' = <b>' + s + '</b> ' + x[1] + ' left.' }; },
    /* times or divide */
    op: function () { var x = u(), dn = R(0, 1), r = cm(x[2]);
      return { kind: 'pick', say: (dn ? 'Change ' + x[0] + ' to ' + x[1] + '.' : 'Change ' + x[1] + ' to ' + x[0] + '.') + ' What do you do?', show: B(fact(x)),
        opts: dn ? ['× ' + r, '÷ ' + r, '+ ' + r] : ['÷ ' + r, '× ' + r, '− ' + r], right: 0, n: dn ? 'times' : 'divide', short: (dn ? 'down ' : 'up ') + x[0],
        why: dn ? 'Big to small: more of them. <b>× ' + r + '</b>.' : 'Small to big: fewer of them. <b>÷ ' + r + '</b>.' }; },
    /* line plot: how many X's at a length */
    count: function (d) { d = d || lp(); var i; do { i = R(0, 5); } while (!d.c[i] && d.c.some(function (k) { return k; }));
      var k = d.c[i], e = k * (i + 1);   /* fresh review: tapping alone was not enough; he lays them end to end (Grade 5: work with the data) */
      return tapAct(d, [i], { n: e, say: 'Tap every screw that is ' + (i + 1) + '/8 inch.', short: 'at ' + (i + 1) + '/8 end to end',
        why: k + (k === 1 ? ' screw is ' : ' screws are ') + (i + 1) + '/8 inch. ' + k + ' × ' + (i + 1) + ' = <b>' + e + '</b> eighths.' }, ['Lay them end to end. How many eighths long?', e]); },
    /* longest take away shortest */
    diff: function (d) { d = d || lp();
      return tapAct(d, [d.lo, d.hi], { n: d.hi - d.lo, say: 'Tap the longest and the shortest screws.', short: 'diff ' + (d.lo + 1) + '-' + (d.hi + 1),
        why: 'Longest ' + (d.hi + 1) + '/8. Shortest ' + (d.lo + 1) + '/8. ' + (d.hi + 1) + ' − ' + (d.lo + 1) + ' = <b>' + (d.hi - d.lo) + '/8</b> inch.' }, ['How much longer? Write the eighths.', d.hi - d.lo], true); },
    /* the total of every X */
    total: function (d) { d = d || lp(); var parts = d.c.map(function (k, i) { return k ? k + ' × ' + (i + 1) : ''; }).filter(Boolean);
      return { kind: 'pad', n: d.tot, max: 2, say: 'Put all the screws end to end. How long?', show: plot(d) + B(Q + '/8 inch'), short: 'total ' + d.c.join(''),
        why: 'Add the eighths: ' + parts.join(' + ') + ' = <b>' + d.tot + '/8</b> inch.' }; },
    /* Torah Math (canva.md, 2L): a shaah zmanis is 1/12 of the daylight; hours to minutes, then share by 12 */
    zman: function () { var h = R(9, 15);
      return { kind: 'pad', n: h * 5, max: 2, say: 'How many minutes is one shaah zmanis?', show: '<div class="tstory">Today the daylight is ' + h + ' hours. A shaah zmanis is 1/12 of the daylight.</div>' + B('1 hour = 60 minutes'),
        short: 'zman ' + h, why: h + ' hours = ' + h + ' × 60 = ' + h * 60 + ' minutes. ' + h * 60 + ' ÷ 12 = <b>' + h * 5 + '</b> minutes.' }; },
    /* how many are longer than 1/2 inch (4/8) */
    more: function () { var d; do { d = lp(); } while (d.c[4] + d.c[5] === 0); var n = d.c[4] + d.c[5];
      return tapAct(d, [4, 5], { n: n, say: 'Tap every screw longer than 4/8 inch.', short: 'more ' + d.c.join(''),
        why: 'Longer than 4/8: the X\'s over 5/8 and 6/8. ' + d.c[4] + ' + ' + d.c[5] + ' = <b>' + n + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: big and small', n: 6, gen: function (k) { return [I.down, I.op, I.up, I.down, I.count, I.up][k](); } },
    { name: 'Level 2: halves and leftovers', n: 6, gen: function (k) { return [I.half, I.left, I.diff, I.half, I.op, I.down][k](); } },
    { name: 'Level 3: the line plot', n: 6, gen: function (k) { return [I.total, I.up, I.diff, I.more, I.zman, I.count][k](); } }
  ];
  var checkSet = function () { return [I.down(), I.up(), I.half(), I.left(), I.diff(), I.total()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The sukkah', run: function (sc) {
    PV.show(sc, STAGE.say('Abba and I build the <em>sukkah</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The plan says feet.</p><p>The tape says inches.</p><p>We must change units.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The sukkah', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'A wall is 2 feet wide. How many inches?', show: B('1 foot = 12 inches'), opts: ['24 inches', '14 inches', '6 inches'], right: 0, n: '24', short: '2 ft',
      why: '2 × 12 = <b>24</b> inches.', pay: 'Big to small!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 1, say: 'Warm-up! Divide.', show: B('48 ÷ 12 = ' + Q), short: '48 ÷ 12', why: '12 × 4 = 48: <b>4</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 1, say: 'Warm-up! Add the eighths.', show: B('3/8 + 4/8 = ' + Q + '/8'), short: '3/8 + 4/8', why: 'Same bottoms: 3 + 4 = <b>7</b>. 7/8.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: big to small', run: function (sc) {
    G4.worked(sc, 'Big to small: <em>times</em>.', [B('1 foot = 12 inches'), B('3 feet = ' + Q + ' inches'), B('3 × 12 = 36')],
      ['One foot holds 12 inches.', 'Each foot is 12 more inches.', 'So 3 feet = 36 inches.'], 'Small units: <b>more</b> of them. Times.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: small to big', run: function (sc) {
    G4.worked(sc, 'Small to big: <em>divide</em>.', [B('60 inches = ' + Q + ' feet'), B('60 ÷ 12 = 5'), B('62 inches = 5 feet 2 inches')],
      ['How many 12s fit in 60?', '60 ÷ 12 = 5. So 5 feet.', 'Not a whole foot? It is left over.'], 'Big units: <b>fewer</b> of them. Divide.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the line plot', run: function (sc) {
    var d = { c: [0, 1, 2, 3, 1, 0] };
    G4.worked(sc, 'Each X is <em>one screw</em>.', [plot(d), plot(d) + B('5/8 − 2/8 = 3/8'), plot(d) + B('2 + 6 + 12 + 5 = 25')],
      ['Over 3/8 are 2 X\'s: two screws.', 'Longest 5/8. Shortest 2/8. 3/8 apart.', 'Add every X: 2 + 6 + 12 + 5 eighths.'], 'End to end: <b>25/8</b> inch.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Big to small. Times by 3.', true]; PV.ask(sc, I.down(U[1]), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Small to big: times or divide?', true];
    PV.ask(sc, { kind: 'who', say: '48 ounces is how many pounds?', show: B('1 pound = 16 ounces'),
      opts: [{ name: 'Chaim', say: '768 pounds: 48 × 16', pic: PIC.chaim }, { name: 'Shmuli', say: '3 pounds: 48 ÷ 16', pic: PIC.shmuli }, { name: 'Eli', say: '4 pounds: 48 ÷ 12', pic: PIC.eli }], right: 1,
      why: 'Small to big: divide by 16. 48 ÷ 16 = <b>3</b> pounds. Chaim multiplied. Eli used 12: that is inches.', pay: 'Shmuli divided by 16!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['How many whole ones fit? The rest is left.', true]; var it = I.left(); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the X furthest each way.', true]; PV.ask(sc, I.diff(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the sukkah: five steps */
  var D = null;
  var ORD = [
    ['The boards', function () { var it = I.down(U[0]); it.say = 'The boards: feet to inches.'; return it; }],
    ['The rope', function () { var it = I.up(U[1]); it.say = 'The rope: feet to yards.'; return it; }],
    ['The screws', function () { D = lp(); return I.count(D); }],
    ['End to end', function () { return I.total(D); }],
    ['Longest and shortest', function () { return I.diff(D); }]
  ], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The sukkah', run: function bigRun(sc) {
    var o = ORD[oi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five steps. Build the sukkah.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': done!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { if (oi === 2) D = null; bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Avi changed the rope. What went wrong?', show: G4.oopsShow(PIC.avi, 'Avi', '36 inches = 432 feet') + B('1 foot = 12 inches'),
      opts: ['He multiplied. Small to big: divide.', 'He is right: 36 × 12 = 432.', 'He should add 12.'], right: 0, n: 'multiplied',
      why: '432 feet is a giant rope! Inches to feet means fewer: divide.', pay: 'Divide!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 3, max: 1, say: 'Fix it. Fill it in.', show: B('36 inches = ' + Q + ' feet'), short: '36 in', why: '36 ÷ 12 = <b>3</b> feet.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 30, max: 2, say: 'Find the volume in cubes.', show: B('a box 5 long, 3 wide, 2 high'), short: 'volume 5 3 2', why: '5 × 3 × 2 = <b>30</b> cubes.' },
      I.up(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 5, max: 1, say: 'Add. Use 6 for both bottoms.', show: B('1/2 + 1/3 = ' + Q + '/6'), short: '1/2 + 1/3', why: '3/6 + 2/6 = <b>5/6</b>.' },
      { kind: 'pad', n: 9, max: 1, say: 'Rule: add 3. What is y when x is 6?', show: B('x = 6'), short: 'add 3 x 6', why: '6 + 3 = <b>9</b>.' },
      I.total()
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Big to small, <em>times</em>. Small to big, <em>divide</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your sukkah', home: 'Measure a table in inches. Change it to feet.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: ['/pics/kabc-pic-hammer-cut.webp'], size: 3.4, n: 8, at: [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return [3 + (i % 4) * 4, 93 - Math.floor(i / 4) * 6.5, 0]; }) } },   /* one more hammer laid out by the steps, bottom left */
    shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g5-conv6', skill: 'I can change big units to small and small to big, and use fractions on a line plot.', builds: 'Changing big units to small ones, and line plots', grower: { label: 'Boards', slots: 40 }, screens: S }); });
})();
