/* v2/app/g8-math/data9.js: Level 8 Math, box plots and spread (MATH.STAT.L09.01 on the map; 6.SP.4-5 / 7.SP.3-4, Pre-Algebra ch. 12).
   I can make a box plot and tell which data is more spread out. Builds on g6-math stat7 (mean, median, mode).
   Story (scene mode, 2026-12-21): on the building site, boys stack bricks for the new hall's wall. Each stack is a number; he sorts the
   stacks and taps the middle one (the median), then stands them on the long board at their numbers and taps Q1 and Q3, and the box
   plot draws above them. Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows): no big moment, oops or mixed review.
   Model (traditional, RULES 18): sort the data; the median is the middle; the lower quartile Q1 is the median of the lower half and
   Q3 of the upper half (the middle number left out); the box plot shows min, Q1, median, Q3, max; range = max − min; the
   interquartile range IQR = Q3 − Q1 is the spread of the middle half; a bigger IQR is more spread out.
   Counting and probability were met in g6-math prob7; two-way tables come next in table9.
   Kinds: pad (median, quartile, range, IQR), pick (which plot fits the data; which bed is more spread out), who.
   Two-right test (PROMPT-V6 section 4): data have 7 or 11 different values, so every quartile is one of them; plots to choose from
   differ in at least one of the five numbers; compared IQRs differ by 2 or more; every key is worked from the list or the drawn
   plot (aria-label checked against the drawn lines) by docs/v2-all/program/l8-checks/chkl8e.js.
   Mistake met head-on: taking the middle number without sorting.
   Who's right? turn: Avrumi (vol9 Yehuda). Oops: Tzvi. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/m2-site-bg.webp', alt: 'A sunny building site beside a brick shul: the first walls of a new hall, bricks, boards and a cement mixer',
    done: '/pics/m2-site-hall-done.webp', doneAlt: 'The new hall finished, with a tiled entrance, and men and boys at the door in the evening light',
    binyamin: '/pics/core-c45-cast-binyamin.webp',
    avrumi: '/pics/core-c45-cast-avrumi.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', dovid: '/pics/core-c45-cast-dovid.webp', yehuda: '/pics/core-c45-cast-yehuda.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var Ls = function (t) { return B('<span style="font-size:' + (t.length > 24 ? '.5' : '.62') + 'em;white-space:normal;display:inline-block;max-width:92%">' + t + '</span>'); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var shuf = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  /* n different heights 4..30, sorted, and their five numbers */
  var data = function (n) { var s = []; while (s.length < n) { var v = R(4, 30); if (s.indexOf(v) < 0) s.push(v); } s.sort(function (a, b) { return a - b; }); return s; };
  var five = function (s) { var n = s.length, h = (n - 1) / 2, lo = s.slice(0, h), hi = s.slice(h + 1); return [s[0], lo[(lo.length - 1) / 2], s[h], hi[(hi.length - 1) / 2], s[n - 1]]; };
  var list = function (s) { return s.join(', '); };
  /* a box plot on 0-30 cm. f = [min, Q1, median, Q3, max]. Plain math model. */
  var X = function (v) { return 20 + v * 260 / 30; };
  var plot = function (f, name, small, qs) { var y = 26, h = '';
    h += '<line x1="' + X(f[0]) + '" y1="' + y + '" x2="' + X(f[1]) + '" y2="' + y + '" stroke="#2b2b2b" stroke-width="2.5" data-w="lo"/><line x1="' + X(f[3]) + '" y1="' + y + '" x2="' + X(f[4]) + '" y2="' + y + '" stroke="#2b2b2b" stroke-width="2.5" data-w="hi"/>' +
      '<line x1="' + X(f[0]) + '" y1="' + (y - 9) + '" x2="' + X(f[0]) + '" y2="' + (y + 9) + '" stroke="#2b2b2b" stroke-width="2.5" data-f="0"/><line x1="' + X(f[4]) + '" y1="' + (y - 9) + '" x2="' + X(f[4]) + '" y2="' + (y + 9) + '" stroke="#2b2b2b" stroke-width="2.5" data-f="4"/>' +
      '<rect x="' + X(f[1]) + '" y="' + (y - 15) + '" width="' + (X(f[3]) - X(f[1])) + '" height="30" fill="#cfe3f5" stroke="#2f6fc0" stroke-width="2.5" data-f="13"/>' +
      '<line x1="' + X(f[2]) + '" y1="' + (y - 15) + '" x2="' + X(f[2]) + '" y2="' + (y + 15) + '" stroke="#d9473b" stroke-width="3.5" data-f="2"/>';
    if (qs) h += [1, 3].map(function (i) { return '<text x="' + X(f[i]) + '" y="9" text-anchor="middle" font-size="12" font-weight="800" fill="#2f6fc0">' + f[i] + '</text>'; }).join('');   /* M8-FIX2: Q1 and Q3 numbered when he works the IQR (the scale is marked in 5s) */
    var ax = '<line x1="20" y1="56" x2="280" y2="56" stroke="#5a3a1a" stroke-width="2"/>';
    for (var v = 0; v <= 30; v += 1) ax += '<line x1="' + X(v) + '" y1="' + (v % 5 ? 53 : 50) + '" x2="' + X(v) + '" y2="56" stroke="#5a3a1a" stroke-width="' + (v % 5 ? 1 : 2) + '"/>' + (v % 5 ? '' : '<text x="' + X(v) + '" y="72" text-anchor="middle" font-size="12" fill="#5a3a1a">' + v + '</text>');
    return '<div style="text-align:center">' + (name ? '<div style="font-weight:700;margin-top:2px">' + name + '</div>' : '') + '<svg width="300" height="78" viewBox="0 0 300 78" style="max-width:82vw;max-height:max(54px,calc(100vh - 712px));height:auto" role="img" aria-label="a box plot: min ' + f[0] + ', Q1 ' + f[1] + ', median ' + f[2] + ', Q3 ' + f[3] + ', max ' + f[4] + '">' + h + ax + '</svg></div>'; };
  var NM = { 0: 'smallest', 1: 'Q1', 2: 'median', 3: 'Q3', 4: 'biggest' };
  /* ---- brick stacks on the yard (scene mode, 2026-12-21). Seven boys each stack bricks for the hall wall; a stack's height is its
     number (1..12 bricks). Sort: the stacks stand in a row in the order they were made; he taps them short to tall and each one moves
     to the next place on the left, so the row ends up sorted, then he taps the middle stack (the median). Box: the stacks stand on the
     long board at their own number (the board is the number line, 0..13); he taps the Q1 stack, then the Q3 stack, and the box plot
     draws above them: the box over the middle half, the red median line, whiskers to the smallest and the biggest. ---- */
  var BRICK = '/pics/m2-cut-brick.webp', BOARD = '/pics/m2-cut-board.webp', ASP = 619 / 1100, BW = 5.4, STEP = 3.5, BASE = 82, BY = 20;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var VX = function (v) { return 8 + v * 84 / 13; }, SX = function (i, n) { return 50 + (i - (n - 1) / 2) * Math.min(12, 84 / n); };
  /* o = { stacks: [[value, x, mark]], tap: true, axis: true, box: { f: five numbers, upto: 0..3 } } ; mark: '', 'gold', 'blue', 'dim' */
  var yard = function (o) { var h = '<div style="position:absolute;left:2%;top:3%;width:96%;height:94%;border-radius:18px;background:rgba(255,250,235,.62);pointer-events:none"></div>';
    h += '<img src="' + BOARD + '" alt="" style="position:absolute;left:4%;top:' + (BASE - 3.5) + '%;width:92%;height:14%;object-fit:fill;filter:drop-shadow(0 2px 2px rgba(0,0,0,.4));pointer-events:none">';
    if (o.axis) for (var v = 0; v <= 13; v++) h += '<div class="pv-dax" style="left:' + VX(v) + '%;top:' + (BASE + 9) + '%">' + v + '</div>';
    var bh = BW / ASP;   /* the brick picture's box height, in % of the scene's height */
    o.stacks.forEach(function (s, i) { var v = s[0], x = s[1];
      for (var b = 0; b < v; b++) h += '<img src="' + BRICK + '" alt="" style="position:absolute;left:' + (x - BW / 2) + '%;top:' + (BASE - bh * .78 - b * STEP) + '%;width:' + BW + '%;pointer-events:none' + (s[2] === 'dim' ? ';opacity:.45' : '') + '">';
      var top = BASE - bh * .78 - (v - 1) * STEP - 6;
      h += '<div class="pv-dlab' + (s[2] ? ' ' + s[2] : '') + '" style="left:' + x + '%;top:' + top + '%">' + v + '</div>';
      if (o.tap) h += '<button class="pv-dst" data-st="' + i + '" aria-label="the stack of ' + v + '" style="left:' + (x - BW / 2 - .6) + '%;top:' + (top - 3) + '%;width:' + (BW + 1.2) + '%;height:' + (BASE + 3 - top) + '%"></button>'; });
    if (o.box) { var f = o.box.f, u = o.box.upto, Y = BY;
      if (u >= 1) h += '<div class="pv-dbx" style="left:' + VX(f[1]) + '%;top:' + (Y - 5) + '%;height:10%;width:0;border-left:4px solid #2f6fc0"></div>';
      if (u >= 2) h += '<div class="pv-dbx" style="left:' + VX(f[1]) + '%;top:' + (Y - 5) + '%;height:10%;width:' + (VX(f[3]) - VX(f[1])) + '%;background:rgba(120,180,240,.45);border:4px solid #2f6fc0"></div>';
      if (u >= 3) h += '<div class="pv-dbx" style="left:' + VX(f[0]) + '%;top:' + Y + '%;width:' + (VX(f[1]) - VX(f[0])) + '%;border-top:3px solid #2b2b2b"></div><div class="pv-dbx" style="left:' + VX(f[3]) + '%;top:' + Y + '%;width:' + (VX(f[4]) - VX(f[3])) + '%;border-top:3px solid #2b2b2b"></div>' +
        '<div class="pv-dbx" style="left:' + VX(f[0]) + '%;top:' + (Y - 3) + '%;height:6%;border-left:3px solid #2b2b2b"></div><div class="pv-dbx" style="left:' + VX(f[4]) + '%;top:' + (Y - 3) + '%;height:6%;border-left:3px solid #2b2b2b"></div>';
      if (o.box.med !== false) h += '<div class="pv-dbx" style="left:' + VX(f[2]) + '%;top:' + (Y - 5) + '%;height:10%;border-left:5px solid #d9473b"></div>'; }
    var host = $('#pvspots'); if (host) host.innerHTML = h; };
  var onAxis = function (s, mk) { return s.map(function (v) { return [v, VX(v), (mk && mk[v]) || '']; }); };
  var dvals = function () { var s = []; while (s.length < 7) { var v = R(1, 12); if (s.indexOf(v) < 0) s.push(v); } return s; };   /* 7 different stacks, in the order made */
  /* the act: sort the stacks short to tall, then tap the middle one */
  var sortAct = function (o) { o = o || {}; var made = o.vals || dvals(), sorted = made.slice().sort(function (a, b) { return a - b; }), med = sorted[3];
    var it = { kind: 'stackmed', act: true, drawn: 1, made: made.slice(), ans: med, n: String(med), who: o.who, say: o.say || 'Find the median stack.',
      show: tell(o.story || 'Seven boys stacked bricks: ' + made.join(', ') + '.'), short: 'median ' + med, pay: o.pay || 'The median is ' + med + '!',
      why: 'Sorted: ' + sorted.join(', ') + '. The middle one, the 4th: <b>' + med + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var row = made.slice(), k = 0;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { yard({ tap: true, stacks: row.map(function (v, i) { return [v, SX(i, 7), i < k ? (k === 7 && i === 3 ? '' : 'blue') : '']; }) });
        $('#rl').textContent = k < 7 ? 'Tap the stacks from short to tall.' : 'Now tap the middle stack.';
        $$('[data-st]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.st, v = row[i];
          if (k < 7) { if (i < k) return; var lo = Math.min.apply(null, row.slice(k)); if (v !== lo) { PV.info('A shorter stack is still there.'); return; }
            row.splice(i, 1); row.splice(k, 0, v); k++; STAGE.tone([[300 + k * 50, .05, .08, 'sine']]); draw(); return; }
          finish(v === med, v, b, it.why); }; }); };
      draw(); };
    it.auto = function (wrong) { var go = function () { var b = $$('[data-st]'), row = b.map(function (x) { return +x.getAttribute('aria-label').replace(/\D+/g, ''); });
        var rl = $('#rl').textContent; if (/short to tall/.test(rl)) { var lab = $$('.pv-dlab.blue').length, rest = row.slice(lab), lo = Math.min.apply(null, rest); b[lab + rest.indexOf(lo)].click(); go(); }   /* M8-FIX2: no timers, so the robot's 120 ms wait always sees it finished (a slow machine stalled it) */
        else b[wrong ? 2 : 3].click(); }; go(); };
    return it; };
  /* the act: the stacks stand at their number on the board; tap Q1, then Q3: the box plot draws */
  var boxAct = function (o) { o = o || {}; var s = (o.vals || dvals()).slice().sort(function (a, b) { return a - b; }), f = five(s);
    var it = { kind: 'stackbox', act: true, drawn: 1, vals: s.slice(), ans: f[1] + ',' + f[3], n: 'Q1 ' + f[1] + ', Q3 ' + f[3], who: o.who, say: o.say || 'Build the box: tap Q1, then Q3.',
      show: tell(o.story || 'The median stack is ' + f[2] + '. It is red.'), short: 'box ' + f[1] + '-' + f[3], pay: o.pay || 'Box from ' + f[1] + ' to ' + f[3] + '!',
      why: 'Lower half: ' + s.slice(0, 3).join(', ') + '. Its middle: Q1 = ' + f[1] + '. Upper half: ' + s.slice(4).join(', ') + '. Its middle: <b>Q3 = ' + f[3] + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var got = [];
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { var mk = {}; mk[f[2]] = 'red'; got.forEach(function (v) { mk[v] = 'blue'; });
        var fb = f.slice(); if (got.length) fb[1] = got[0]; if (got.length > 1) { fb[3] = got[1]; if (fb[3] < fb[1]) { var t = fb[1]; fb[1] = fb[3]; fb[3] = t; } }   /* the box he chose */
        yard({ axis: true, tap: got.length < 2, stacks: onAxis(s, mk), box: { f: fb, upto: got.length === 2 ? 3 : got.length ? 1 : 0, med: true } });
        $('#rl').textContent = got.length ? 'Now tap Q3: the middle of the upper half.' : 'Tap Q1: the middle of the lower half.';
        $$('[data-st]').forEach(function (b) { b.onclick = function () { var v = s[+b.dataset.st]; if (v === f[2]) { PV.info('That is the median. Look at one half.'); return; }
          got.push(v); STAGE.tone([[420, .05, .08, 'sine']]);
          if (got.length === 2) { draw(); finish(got[0] === f[1] && got[1] === f[3], got.join(','), b, it.why); } else draw(); }; }); };
      draw(); };
    it.auto = function (wrong) { var b = $$('[data-st]'); b[s.indexOf(f[1])].click(); setTimeout(function () { $$('[data-st]')[wrong ? s.indexOf(f[4]) : s.indexOf(f[3])].click(); }, 15); };
    return it; };
  var I = {
    sort: function () { return sortAct(); },
    box: function () { return boxAct(); },
    /* the median, unsorted */
    med: function () { var s = data(kb(2, 'md') ? 7 : 11), f = five(s);
      return { kind: 'pad', n: f[2], max: 2, say: 'Find the median.', show: tell('Bricks each boy laid:') + Ls(list(shuf(s))), short: 'median',
        why: 'Sort: ' + list(s) + '. The middle one: <b>' + f[2] + '</b>.' }; },
    /* a quartile */
    q: function () { var s = data(7), f = five(s), up = kb(2, 'qq');
      return { kind: 'pad', n: up ? f[3] : f[1], max: 2, say: up ? 'Find Q3, the upper quartile.' : 'Find Q1, the lower quartile.', show: tell('Bricks each boy laid, sorted:') + Ls(list(s)), short: up ? 'Q3' : 'Q1',
        why: 'The median is ' + f[2] + '. The ' + (up ? 'upper' : 'lower') + ' half: ' + list(up ? s.slice(4) : s.slice(0, 3)) + '. Its middle: <b>' + (up ? f[3] : f[1]) + '</b>.' }; },
    /* IQR from a list */
    iqr: function () { var s = data(7), f = five(s);
      return { kind: 'pad', n: f[3] - f[1], max: 2, say: 'Find the IQR: Q3 − Q1.', show: tell('Bricks each boy laid, sorted:') + Ls(list(s)), short: 'IQR',
        why: 'Q1 = ' + f[1] + ', Q3 = ' + f[3] + '. ' + f[3] + ' − ' + f[1] + ' = <b>' + (f[3] - f[1]) + '</b>.' }; },
    /* read a plot */
    read: function () { var f = five(data(7)), k = [2, 1, 3][kb(3, 'rd')];
      return { kind: 'pad', n: f[k], max: 2, say: 'Read the plot. What is ' + (k === 2 ? 'the median' : NM[k]) + '?', show: plot(f), short: 'read ' + NM[k],
        why: (k === 2 ? 'The red line in the box' : k === 1 ? 'The left side of the box' : 'The right side of the box') + ': <b>' + f[k] + '</b>.' }; },
    /* range from a plot */
    range: function () { var f = five(data(7));
      return { kind: 'pad', n: f[4] - f[0], max: 2, say: 'Find the range: biggest − smallest.', show: plot(f), short: 'range',
        why: 'The whiskers end at ' + f[0] + ' and ' + f[4] + '. ' + f[4] + ' − ' + f[0] + ' = <b>' + (f[4] - f[0]) + '</b>.' }; },
    /* which plot fits the data? */
    which: function () { var s = data(7), f = five(s), w1 = f.slice(), w2 = f.slice(); w1[2] = s[2]; w2[1] = s[2]; w2[3] = s[4];
      var P3 = [f, w1, w2], o = shuf([0, 1, 2]), L = ['Plot A', 'Plot B', 'Plot C'];
      return { kind: 'pick', keep: true, say: 'Which plot fits the data?', show: tell('Bricks each boy laid: ' + list(s) + '.') + o.map(function (i, j) { return plot(P3[i], L[j]); }).join(''), opts: L, right: o.indexOf(0), n: L[o.indexOf(0)], short: 'which plot',
        why: 'Min ' + f[0] + ', Q1 ' + f[1] + ', median ' + f[2] + ', Q3 ' + f[3] + ', max ' + f[4] + ': <b>' + L[o.indexOf(0)] + '</b>.' }; },
    /* which bed is more spread out? */
    cmp: function () { var a, b; do { a = five(data(7)); b = five(data(7)); } while (Math.abs((a[3] - a[1]) - (b[3] - b[1])) < 2);
      var A = a[3] - a[1], Bq = b[3] - b[1], L = ['Team A', 'Team B', 'The same'];
      var pk = { kind: 'pick', keep: true, say: 'Which team is more spread out?', show: plot(a, 'Team A', true, true) + plot(b, 'Team B', true, true), opts: L, right: A > Bq ? 0 : 1, n: A > Bq ? 'Team A' : 'Team B', short: 'cmp',
        why: 'IQR of Team A: ' + a[3] + ' − ' + a[1] + ' = ' + A + '. IQR of Team B: ' + b[3] + ' − ' + b[1] + ' = ' + Bq + '. The bigger IQR: <b>' + (A > Bq ? 'Team A' : 'Team B') + '</b>.' };
      /* M8-FIX2 (REV-M8): he works each team's IQR first (Q3 − Q1), then chooses; the box width alone no longer does it for him */
      return { kind: 'pad', n: A, max: 2, say: 'Team A: what is its IQR?', show: plot(a, 'Team A', true, true) + plot(b, 'Team B', true, true), short: 'cmp iqr A', why: 'Q3 − Q1: ' + a[3] + ' − ' + a[1] + ' = <b>' + A + '</b>.',
        then: { kind: 'pad', n: Bq, max: 2, say: 'Team B: what is its IQR?', show: plot(a, 'Team A', true, true) + plot(b, 'Team B', true, true), short: 'cmp iqr B', why: 'Q3 − Q1: ' + b[3] + ' − ' + b[1] + ' = <b>' + Bq + '</b>.', then: pk } }; }
  };
  /* the short try (a game follows): acts in 4 of 6 */
  var LEVELS = [
    { name: 'Level 1: the median', n: 2, gen: function (k) { return [I.sort, I.box][k](); } },
    { name: 'Level 2: the box', n: 2, gen: function (k) { return [I.box, I.read][k](); } },
    { name: 'Level 3: the spread', n: 2, gen: function (k) { return [I.cmp, I.box][k](); } }
  ];
  var checkSet = function () { return [I.sort(), I.box(), I.box(), I.iqr(), I.cmp(), I.sort()]; };
  /* "Watch me" on the yard: each step { line, y: yard() options } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; yard(steps[0].y);
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; yard(o.y);
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1800); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  /* teach it again, another way (L.reteach): screen ids teach9, then we9, as PV.reteach names them; then back to set C */
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var cross = function (out, mid) { return WS.map(function (v, i) { return [v, SX(i, 7), i === mid ? 'red' : out.indexOf(i) >= 0 ? 'blue' : '']; }); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: take one from <em>each end</em>.', [
      { y: { stacks: cross([], -1) }, line: 'Short to tall: 2, 4, 6, 7, 9, 10, 12.' },
      { y: { stacks: cross([0, 6], -1) }, line: 'Take off the shortest and the tallest: 2 and 12.' },
      { y: { stacks: cross([0, 6, 1, 5, 2, 4], -1) }, line: 'Again: 4 and 10. Again: 6 and 9.' },
      { y: { stacks: cross([0, 6, 1, 5, 2, 4], 3) }, line: 'One is left: 7. That is the median.' }],
    I.sort, 'Sort them. Then take one from each end.'); };
  var S = [], bx = { stars: 1 };
  var WALL = [9, 4, 12, 6, 2, 10, 7], WS = [2, 4, 6, 7, 9, 10, 12], WF = five(WS);
  var row = function (r, k) { return r.map(function (v, i) { return [v, SX(i, 7), i < k ? 'blue' : '']; }); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Show how the <em>stacks</em> spread out.') + '<p class="hline">Seven boys stack bricks for the new hall.</p>');
    yard({ stacks: row(WALL, 0) });
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up! What is the median?', show: Bs('4, 9, 7'), short: 'median 4 9 7', why: 'Sort: 4, 7, 9. The middle: <b>7</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: the median', run: function (sc) {
    demo(sc, '<em>Sort</em> first, then the middle.', [
      { y: { stacks: row(WALL, 0) }, line: 'The stacks, in the order the boys made them.' },
      { y: { stacks: row([2, 9, 4, 12, 6, 10, 7], 1) }, line: 'The shortest goes first: 2.' },
      { y: { stacks: row(WS, 7) }, line: 'Short to tall: 2, 4, 6, 7, 9, 10, 12.' },
      { y: { stacks: row(WS, 7).map(function (x, i) { return i === 3 ? [x[0], x[1], 'red'] : x; }) }, line: '7 stacks: the 4th is the middle. The median is 7.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the shortest one left each time.', false]; PV.ask(sc, I.sort(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: the box', run: function (sc) {
    var mk = {}; mk[7] = 'red';
    demo(sc, 'The <em>box</em>: the middle half.', [
      { y: { axis: true, stacks: onAxis(WS, mk), box: { f: WF, upto: 0 } }, line: 'Each stack stands at its number on the board. The median, 7, is red.' },
      { y: { axis: true, stacks: onAxis(WS, { 7: 'red', 4: 'blue' }), box: { f: WF, upto: 1 } }, line: 'The lower half: 2, 4, 6. Its middle is Q1 = 4.' },
      { y: { axis: true, stacks: onAxis(WS, { 7: 'red', 4: 'blue', 10: 'blue' }), box: { f: WF, upto: 2 } }, line: 'The upper half: 9, 10, 12. Its middle is Q3 = 10.' },
      { y: { axis: true, stacks: onAxis(WS, { 7: 'red', 4: 'blue', 10: 'blue' }), box: { f: WF, upto: 3 } }, line: 'Lines out to the smallest, 2, and the biggest, 12. That is a box plot.' }]);
  } });
  S.push({ id: 'we2b', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Q1: the middle of the three below the red stack.', false]; PV.ask(sc, I.box(), 'learn', PV.go); } });
  /* M8-FIX2 rev3: reading a value off the plot is done together before Level 2 asks it */
  S.push({ id: 'we2r', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the line. Count the ticks from the nearest number.', true]; PV.ask(sc, I.read(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: the spread', run: function (sc) {
    var A = [3, 5, 6, 7, 8, 9, 11], Bt = [1, 2, 4, 7, 10, 12, 13], FA = five(A), FB = five(Bt);
    demo(sc, 'How <em>spread out</em>?', [
      { y: { axis: true, stacks: onAxis(WS, { 7: 'red' }), box: { f: WF, upto: 3 } }, line: 'The box is the middle half: from 4 to 10.' },
      { y: { axis: true, stacks: onAxis(WS, { 7: 'red' }), box: { f: WF, upto: 3 } }, line: 'IQR = Q3 − Q1 = 10 − 4 = 6. Range = 12 − 2 = 10.' },
      { y: { axis: true, stacks: onAxis(A, { 7: 'red' }), box: { f: FA, upto: 3 } }, line: 'Team A: a narrow box, 5 to 9. IQR 4.' },
      { y: { axis: true, stacks: onAxis(Bt, { 7: 'red' }), box: { f: FB, upto: 3 } }, line: 'Team B: a wide box, 2 to 12. IQR 10. Team B is more spread out.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The middle half: Q3 − Q1.', true];
    PV.ask(sc, { kind: 'who', say: 'Find the IQR. Who\'s right?', show: Ls('3, 5, 6, 8, 9, 12, 30'),
      opts: [{ name: 'Dovid', say: '27. 30 − 3.', pic: PIC.dovid }, { name: 'Binyamin', say: '8. The middle number.', pic: PIC.binyamin }, { name: 'Avrumi', say: '7. Q3 12 − Q1 5.', pic: PIC.avrumi }], right: 2,
      why: 'Q1 = 5, Q3 = 12: <b>7</b>. Dovid found the range. Binyamin found the median.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Measure each box from its left edge to its right edge.', true]; PV.ask(sc, I.cmp(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Sort, find the middle. The box is the <em>middle half</em>.', pic: PIC.done, alt: PIC.doneAlt, title: 'The wall is up', home: 'Ask five friends how many brothers they have. Find the median.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.STAT.L09.01' }, shufPicks: true, id: 'g8-data9', skill: 'I can make a box plot and tell which data is more spread out.', builds: 'Level 6: mean, median and mode', grower: { label: 'Stacks', slots: 24 }, reteach: reteach, screens: S }); });
})();
