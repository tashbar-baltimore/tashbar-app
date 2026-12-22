/* v2/app/g4-math/area5.js: Grade 4 Math, the area of a big floor, and a missing side (program.json Level 4 "Area and perimeter",
   MATH.MEAS.L05.02; 4.MD.A.3). I can find the area of a big floor: one row times the rows. Builds on g3-math/meas3a and per3
   (Grade 3: he laid every mat and every board on the sukkah floor).
   TEACH, PRACTICE, DEEPEN (seat L-45-MEAS, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b): the lesson only teaches and checks; The Sky
   Bridges (level AR: rugs, fences, missing sides) does the practice.
   The world: the same sukkah floor as Grade 3 (floor3.js, art L23-SUKKAH: scene, mat, board), now a big sukkah: up to 12 by 9 feet.
   THE ONE MOVE: the floor is too big to lay every mat. Lay ONE row (that is the long side) and ONE side (that is how many rows), then
   multiply: 9 rows of 12 = 9 x 12 = 108 mats. When he types it right, the whole floor fills in: the picture is the multiplication.
   The same move backward: the mats are counted (42) and a row is 7; he lays rows of 7 until 42, so the side is 6 (42 / 7).
   And the choice: mats cover the floor (multiply); boards go around it (long + short, 2 times; per3).
   The mistake taught head-on (in the check): Eli added the two sides (7 + 4 = 11) instead of multiplying.
   Teach it again, another way (L.reteach): lay the rows one at a time with a running count (6, 12, 18, 24) so he sees 4 rows of 6 = 4 x 6. */
(function () {
  var R = PV.rnd;
  var $ = function (q) { return document.querySelector(q); }, $$ = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var MAT = '/pics/g3-sukkah-mat.webp';
  var css = function () { if ($('#a5css')) return; var s = document.createElement('style'); s.id = 'a5css'; s.textContent =
    '.a5-hit{position:absolute;background:none;border:3px dashed #e08a00;border-radius:8px;padding:0;cursor:pointer;animation:a5p 1.3s ease-in-out infinite}' +
    '.a5-hit span{position:absolute;white-space:nowrap;font:900 clamp(10px,1.3vw,16px)/1 system-ui,sans-serif;color:#fff;background:#e08a00;border-radius:8px;padding:3px 7px}' +
    '.a5-n{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;font:900 clamp(11px,1.5vw,20px)/1 system-ui,sans-serif;color:#fff;background:#2e7a3c;border-radius:9px;padding:3px 7px;pointer-events:none}' +
    '@keyframes a5p{50%{border-color:#ffcf5a}}';
    document.head.appendChild(s); };
  /* the floor r rows by c mats. o = { row: top row laid, col: left side laid, all: every mat, q: 'h' (the side is ?), tap: show the hit box } */
  var floor = function (r, c, o) { o = o || {}; css();
    F3.show(r, c, { mats: o.all ? true : 0, labels: 'all', q: o.q });
    if (!o.all) $$('.f3-cell').forEach(function (el) { var k = +el.dataset.f3c, i = Math.floor(k / c), j = k % c;
      if ((o.row && i === 0) || (o.col && j === 0)) { el.classList.add('on'); el.innerHTML = '<img src="' + MAT + '" alt="">'; } });
    var a = $('.f3-cell[data-f3c="0"]'); if (!a) return;
    var x0 = a.offsetLeft, y0 = a.offsetTop, s = a.offsetWidth, h = '';
    if (o.row && !o.all) h += '<span class="a5-n" style="left:' + (x0 + c * s + 8) + 'px;top:' + (y0 + s / 2) + 'px;transform:translateY(-50%)">' + c + ' in a row</span>';
    if (o.col && !o.all) h += '<span class="a5-n" style="left:' + x0 + 'px;top:' + (y0 + r * s + 26) + 'px;transform:translateY(-50%)">' + r + ' rows</span>';
    if (o.tap && !o.row) h += '<button class="a5-hit" data-a5="row" aria-label="lay the top row" style="left:' + (x0 - 3) + 'px;top:' + (y0 - 3) + 'px;width:' + (c * s + 6) + 'px;height:' + (s + 6) + 'px"><span style="left:50%;top:50%;transform:translate(-50%,-50%)">Tap: lay one row</span></button>';
    if (o.tap && o.row && !o.col) h += '<button class="a5-hit" data-a5="col" aria-label="lay the side" style="left:' + (x0 - 3) + 'px;top:' + (y0 + s - 3) + 'px;width:' + (s + 6) + 'px;height:' + ((r - 1) * s + 6) + 'px"><span style="left:' + (s + 10) + 'px;top:50%;transform:translateY(-50%)">Tap: lay mats down</span></button>';
    $('#pvspots').insertAdjacentHTML('beforeend', h); };
  var type = function (v) { String(v).split('').forEach(function (d) { $('#a5p [data-k="' + d + '"]').click(); }); $('#a5p [data-k="ck"]').click(); };

  /* THE ACT: lay one row, lay the side, then how many mats in all. o = { r, c, say, short, why } */
  var edge = function (o) { var r = o.r, c = o.c, n = r * c;
    var it = { kind: 'scene', act: true, drawn: 1, n: n, say: o.say || r + ' by ' + c + ' feet. How many mats?', short: o.short || 'area ' + r + ' by ' + c, why: o.why || r + ' rows of ' + c + '. ' + r + ' × ' + c + ' = <b>' + n + '</b> mats.' };
    it.draw = function (sc, head, finish, quiet) { var st = { row: 0, col: 0 }, padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><p class="hline" id="a5q" style="font-size:24px;font-weight:800" hidden>How many mats cover the floor?</p><div id="a5p" hidden></div>');
      var draw = function () { floor(r, c, { row: st.row, col: st.col, tap: true });
        if (!quiet) $('#rl').innerHTML = !st.row ? 'Lay one row. It is ' + c + ' feet long.' : !st.col ? 'Now lay mats down the side: ' + r + ' feet.' : r + ' rows of ' + c + '. Multiply.';
        $$('[data-a5]').forEach(function (b) { b.onclick = function () { st[b.dataset.a5] = 1; STAGE.tone([[520 + (st.col ? 140 : 0), .05, .09, 'triangle']]); draw(); up(); }; }); };
      var up = function () { if (padOn || !st.row || !st.col) return; padOn = true; $('#a5p').hidden = false; $('#a5q').hidden = false; };
      PV.pad($('#a5p'), function (val, el) { if (val === n) { floor(r, c, { all: true }); STAGE.tone([[660, .06, .1, 'triangle'], [880, .06, .14, 'triangle']]); } finish(val === n, val, el, it.why); }, 3);
      draw(); };
    it.auto = function (wrong) { if ($('[data-a5="row"]')) $('[data-a5="row"]').click(); if ($('[data-a5="col"]')) $('[data-a5="col"]').click(); type(wrong ? n + 1 : n); };
    return it; };
  /* the same move backward: the mats are counted, a row is c: lay rows of c until the total (floor3 'side' mode) */
  var side = function (r, c, o) { o = o || {}; var n = r * c;
    return F3.area({ mode: 'side', r: r, c: c, total: n, say: o.say || n + ' mats. A row is ' + c + '. How many feet is the missing side?', short: 'side ' + n + ' by ' + c,
      why: '? × ' + c + ' = ' + n + '. ' + n + ' ÷ ' + c + ' = <b>' + r + '</b> feet.' }); };
  /* boards around (per3's move: one long and one short board, the other two follow, then 2 times) */
  var around = function (r, c, o) { o = o || {}; var p = 2 * (r + c);
    return F3.per({ mode: 'two', r: r, c: c, area: false, say: o.say || 'Boards go all around ' + r + ' by ' + c + ' feet. How many feet?', short: 'around ' + r + ' by ' + c,
      why: c + ' + ' + r + ' = ' + (c + r) + '. 2 times: <b>' + p + '</b> feet.' }); };
  /* sizes: big enough that laying every mat is slow; area, perimeter and the two sides added are 3 different numbers; never a Watch me or Together floor */
  var lastBig = '', big = function (maxR) { var r, c, t = 0; do { r = R(3, maxR || 9); c = R(5, 12); } while ((c <= r || r * c === 2 * (r + c) || r + 'x' + c === lastBig || (r === 7 && c === 12) || (r === 5 && c === 11) || (r === 4 && c === 9) || (r === 3 && c === 10)) && ++t < 80); lastBig = r + 'x' + c; return [r, c]; };   /* never the same floor twice in a row (the reteach try, then the check) */
  var I = {
    edge: function () { var p = big(); return edge({ r: p[0], c: p[1] }); },
    side: function () { var r, c; do { r = R(3, 8); c = R(4, 9); } while ((r === 6 && c === 7) || (r === 5 && c === 8)); return side(r, c); },
    around: function () { var p = big(); return around(p[0], p[1]); },
    /* which job: mats or boards (the number he needs) */
    job: function () { var p = big(), r = p[0], c = p[1], A = r * c, P = 2 * (r + c), cover = !R(0, 1);
      return { kind: 'pick', say: cover ? 'Mats cover the whole floor. How many mats?' : 'Boards go all around. How many feet?', keepDraw: function () { floor(r, c, {}); },
        opts: cover ? [String(A), String(P), String(r + c)] : [String(P), String(A), String(r + c)], right: 0, n: String(cover ? A : P), short: (cover ? 'cover ' : 'go around ') + r + ' by ' + c,
        why: cover ? 'Cover: multiply. ' + r + ' × ' + c + ' = <b>' + A + '</b> mats.' : 'Around: ' + c + ' + ' + r + ' = ' + (r + c) + ', 2 times = <b>' + P + '</b> feet.' }; },
    /* Eli added the two sides */
    eli: function () { var p = big(7), r = p[0], c = p[1]; return edge({ r: r, c: c, say: 'Eli says ' + r + ' by ' + c + ' is ' + (r + c) + ' mats. Lay it and see.', short: 'eli ' + r + ' by ' + c,
      why: 'Eli added the sides. ' + r + ' rows of ' + c + ': ' + r + ' × ' + c + ' = <b>' + r * c + '</b> mats.' }); }
  };
  var LEVELS = [
    { name: 'Big floors', n: 2, gen: function () { return I.edge(); } },
    { name: 'The ? side', n: 2, gen: function (k) { return k ? I.edge() : I.side(); } },
    { name: 'Mats or boards', n: 2, gen: function (k) { return k ? I.side() : I.around(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.edge(), I.side(), I.eli(), I.job(), I.around(), I.edge()];
      ks = set.map(function (x) { return x.short.replace(/^\D+/, ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };

  /* Watch me on the floor: each step { r, c, row, col, all, f3 (draw with F3.show instead), line } */
  var demo = function (sc, title, steps) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); $('#nav').innerHTML = ''; var k = 0;
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; if (s.f3) F3.show(s.r, s.c, s.f3); else floor(s.r, s.c, s); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, '')); setTimeout(step, 1600); };
    setTimeout(step, 400); };

  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: a <em>big</em> floor. Lay one row and one side. Then multiply.') + '<p class="hline">The mats that cover the floor are its <em>area</em>.</p>');
    floor(6, 10, { row: 1, col: 1 }); PV.next('Let\'s start');
  } });
  /* warm-up: Grade 3 area (meas3a), rows of mats */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var c = PV.pick([4, 5]);
    PV.ask(sc, { kind: 'pad', n: 3 * c, max: 2, say: 'Warm-up. How many mats?', short: 'mats 3 by ' + c, keepDraw: function () { F3.show(3, c, { mats: true, labels: true }); },
      why: '3 rows of ' + c + ': <b>' + 3 * c + '</b> mats.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: a big floor', run: function (sc) {
    demo(sc, 'Watch me: a floor <em>7 by 12</em> feet.', [
      { r: 7, c: 12, line: 'So many mats! I will not lay them all.' },
      { r: 7, c: 12, line: 'One mat is 1 square foot.' },
      { r: 7, c: 12, row: 1, line: 'I lay one row: 12 mats.' },
      { r: 7, c: 12, row: 1, col: 1, line: 'I lay mats down the side: 7 rows.' },
      { r: 7, c: 12, row: 1, col: 1, line: '7 rows of 12. Not 7 + 12. 7 × 12 = 84.' },
      { r: 7, c: 12, all: true, line: 'The area is <b>84</b> square feet.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Lay one row. Lay the side. Then multiply.', false]; PV.ask(sc, edge({ r: 5, c: 11 }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: the ? side', run: function (sc) { var f = function (m, q) { return { mats: m, labels: true, q: q }; };
    demo(sc, 'Watch me: <em>42</em> mats. A row is 7. The ? side?', [
      { r: 2, c: 7, f3: f(0, 'h'), line: '42 mats. Each row has 7.' },
      { r: 2, c: 7, f3: f(2, 'h'), line: '2 rows: 14.' },
      { r: 4, c: 7, f3: f(4, 'h'), line: '4 rows: 28.' },
      { r: 6, c: 7, f3: f(6, 'h'), line: '6 rows: 42. Stop!' },
      { r: 6, c: 7, f3: f(true), line: '? × 7 = 42. 42 ÷ 7 = <b>6</b> feet.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Lay rows of 8. Stop at 40. Count the rows.', false]; PV.ask(sc, side(5, 8), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: mats or boards?', run: function (sc) {
    demo(sc, 'Watch me: <em>mats</em> or <em>boards</em>?', [
      { r: 4, c: 9, all: true, line: 'Mats cover the floor. Multiply: 4 × 9 = 36.' },
      { r: 4, c: 9, f3: { mats: 0, boards: [1, 1, 0, 0], labels: 'all' }, line: 'Boards go around. Long + short: 9 + 4 = 13.' },
      { r: 4, c: 9, f3: { mats: 0, boards: [1, 1, 1, 1], labels: 'all' }, line: '2 times: 13 + 13 = <b>26</b> feet.' },
      { r: 4, c: 9, f3: { mats: 0, boards: [1, 1, 1, 1], labels: 'all' }, line: 'Cover it: multiply. Go around: add.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Boards go around. Long + short, 2 times.', false]; PV.ask(sc, around(3, 10), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'A big floor? <em>One row times the rows.</em>', pic: F3.END.pic, alt: F3.END.alt, title: 'The big sukkah', home: 'Find a tiled floor. Count one row and one side. Multiply.' }, box);

  /* TEACH IT AGAIN, ANOTHER WAY: lay the rows one at a time, with the count at each row: 6, 12, 18, 24. 4 rows of 6 = 4 × 6. Then a fresh try. */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s learn it again: <em>row by row</em>.') + '<p class="hline">Tap each row. Watch the count.</p>');
    PV.next('Show me', function () {
      PV.nextHint = ['Each row adds the same number.', false];
      PV.ask(sc, F3.area({ mode: 'rows', r: 4, c: 6, tags: true, say: '4 rows of 6. Lay each row.', short: 'rows 4 by 6', why: '6, 12, 18, 24. 4 rows of 6 = 4 × 6 = <b>24</b>.' }), 'learn', function () {
        PV.ask(sc, I.edge(), 'learn', function () { back(); }); });
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: F3.SCENE, reteach: reteach, grower: { label: 'Mats', slots: 20 }, id: 'g4-area5',
    game: { game: 'sky-bridges', skill: 'MATH.MEAS.L05.02', lv: 'AA' },
    skill: 'I can find the area of a big floor: one row times the rows.', builds: 'Grade 3: area and perimeter of the sukkah floor', screens: S }); });
})();
