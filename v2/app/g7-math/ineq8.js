/* v2/app/g7-math/ineq8.js: Level 7 Math, n on both sides; inequalities (MATH.ALG.L08.05 on the map; 8.EE.C.7, 7.EE.B.4b, Pre-Algebra ch. 7).
   I can solve with n on both sides, and solve an inequality. Builds on eq8 (two-step equations: undo the last step first).
   Story (scene mode, 2026-12-21, seat L-68): the class bus trip (city-bus-seats-inside).
   (1) Bags of bus tickets: two boys have the same number of tickets; each bag holds n. He chooses the moves: take a bag from both
       sides, take a ticket from both sides, share into rows, until one bag stands alone in each row; then he counts and types n.
   (2) The answer line across the bus: an inequality has many answers. He tests numbers on the line (each tap shows true or false),
       then sets the dot, open or filled, and turns the arrow toward every answer. Times or divided by a minus: the tests show the flip.
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Kinds: bags2 and stretch (acts), pick (which inequality the line shows; which number fits), pad (bus stories), who.
   Mistake met head-on: −2n < 8, so n < −4 (forgot to flip): his own tests on the line show 0 is an answer.
   Two-right test: the line act is checked by value (the dot, open or filled, the arrow); "which number fits" has exactly one true choice. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/city-bus-seats-inside.webp', alt: 'Seats and yellow poles inside a city bus',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var BAG = '/pics/px-bag.webp', TIX = '/pics/m2-cut-ticket-pile.webp';
  var Bs = function (t) { return B('<span style="font-size:.68em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var p = function (v) { return v < 0 ? '(' + sg(v) + ')' : String(v); };
  var T = function (a, v) { return (a === 1 ? '' : a === -1 ? '−' : sg(a)) + v; };   /* 3n, n, −n */
  var plus = function (b) { return b < 0 ? ' − ' + -b : ' + ' + b; };
  var TEST = { '<': function (x, k) { return x < k; }, '>': function (x, k) { return x > k; }, '≤': function (x, k) { return x <= k; }, '≥': function (x, k) { return x >= k; } };
  var FLIP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
  var $ = function (s) { return document.querySelector(s); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  /* a small number line for the pick questions: open dot for < >, filled for ≤ ≥; the arrow runs to every answer */
  var LINE = function (k, op) { var u = 26, s = '<svg viewBox="-150 -34 300 66" style="width:min(320px,82vw);display:block;margin:6px auto" role="img" aria-label="a number line">';
    s += '<line x1="-142" y1="0" x2="142" y2="0" stroke="#3a2a1a" stroke-width="2.5"/>';
    for (var i = -5; i <= 5; i++) s += '<line x1="' + i * u + '" y1="-7" x2="' + i * u + '" y2="7" stroke="#3a2a1a" stroke-width="2"/>' + (i % 2 === 0 ? '<text x="' + i * u + '" y="26" font-size="14" text-anchor="middle" fill="#3a2a1a"' + (i === 0 ? ' font-weight="700"' : '') + '>' + sg(k + i) + '</text>' : '');
    var right = op === '>' || op === '≥', end = right ? 140 : -140;
    s += '<line x1="0" y1="-14" x2="' + end + '" y2="-14" stroke="#e0452b" stroke-width="6"/><polygon points="' + end + ',-14 ' + (end - (right ? 12 : -12)) + ',-22 ' + (end - (right ? 12 : -12)) + ',-6" fill="#e0452b"/>';
    s += '<circle cx="0" cy="-14" r="8" stroke="#e0452b" stroke-width="3.5" fill="' + (op === '≤' || op === '≥' ? '#e0452b' : '#fff') + '"/>';
    return s + '</svg>'; };
  var I = {
    /* which inequality does the line show? three of the four signs */
    line: function () { var k = R(-6, 8), op = PV.pick(['<', '>', '≤', '≥']), others = ['<', '>', '≤', '≥'].filter(function (o) { return o !== op; }).sort(function () { return Math.random() - .5; }).slice(0, 2);
      var opts = [op].concat(others).map(function (o) { return 'n ' + o + ' ' + sg(k); });
      return G4.shuf({ kind: 'pick', say: 'Which inequality does the line show?', show: LINE(k, op), opts: opts, right: 0, n: opts[0], short: 'line at ' + sg(k),
        why: (op === '≤' || op === '≥' ? 'A filled dot: ' + sg(k) + ' is an answer too. ' : 'An open dot: ' + sg(k) + ' is not an answer. ') + 'The arrow goes ' + (op === '>' || op === '≥' ? 'up' : 'down') + ': <b>' + opts[0] + '</b>.' }); },
    /* which number makes it true? exactly one of three */
    fit: function () { for (;;) { var a = R(1, 4), k = R(-5, 8), b = R(-8, 8), op = PV.pick(['<', '>', '≤', '≥']), c = a * k + b, show = T(a, 'n') + (b ? plus(b) : '') + ' ' + op + ' ' + sg(c);
        var ok = [], no = [];
        for (var x = k - 6; x <= k + 6; x++) (TEST[op](a * x + b, c) ? ok : no).push(x);
        var good = ok[R(0, ok.length - 1)], bad = no.filter(function (x) { return x !== good; }).sort(function () { return Math.random() - .5; }).slice(0, 2);
        if (op === '<' || op === '>') bad[0] = k;   /* the edge is not an answer: one of the wrong choices */
        if (new Set([good].concat(bad)).size < 3) continue;
        var opts = [good].concat(bad);
        if (opts.filter(function (x) { return TEST[op](a * x + b, c); }).length !== 1) continue;   /* the two-right test, by value */
        return G4.shuf({ kind: 'pick', say: 'Which number makes it true?', show: Bs(show), opts: opts.map(function (x) { return 'n = ' + sg(x); }), right: 0, n: 'n = ' + sg(good), short: show,
          why: 'Put ' + sg(good) + ' in: ' + (a === 1 ? '' : a + ' × ') + p(good) + (b ? plus(b) : '') + ' = ' + sg(a * good + b) + '. ' + sg(a * good + b) + ' ' + op + ' ' + sg(c) + ': <b>true</b>.' }); } },
    /* at most / at least on the bus: the whole number at the edge */
    story: function () { if (R(0, 1)) { var S0 = R(30, 52), F = R(5, 20), k = R(3, 6), m = Math.floor((S0 - F) / k);
        return { kind: 'pad', n: m, max: 2, say: 'At most how many families?', show: tell('The bus has ' + S0 + ' seats. ' + F + ' are taken. Each family needs ' + k + ' seats.') + Bs(k + 'n + ' + F + ' ≤ ' + S0), short: 'seats ' + S0,
          why: k + 'n ≤ ' + (S0 - F) + '. n ≤ ' + (Math.round((S0 - F) / k * 100) / 100) + '. Whole families only: at most <b>' + m + '</b>.' }; }
      var G = R(40, 90), H = R(5, 25), s = R(3, 8), w = Math.ceil((G - H) / s);
      return { kind: 'pad', n: w, max: 2, say: 'At least how many weeks?', show: tell('Dovid needs at least $' + G + ' for the trip. He has $' + H + '. He saves $' + s + ' a week.') + Bs(s + 'n + ' + H + ' ≥ ' + G), short: 'save ' + G,
        why: s + 'n ≥ ' + (G - H) + '. n ≥ ' + (Math.round((G - H) / s * 100) / 100) + '. Whole weeks: at least <b>' + w + '</b>.' }; }
  };
  /* ---- (1) the bags of bus tickets (scene mode): two boys have the same number of tickets. Each bag holds n. ---- */
  var ASP = 619 / 1100;
  var pic = function (src, x, y, w, ex2) { return '<img src="' + src + '" alt="" style="position:absolute;left:' + (x - w / 2) + '%;top:' + (y - w / 2 / ASP) + '%;width:' + w + '%;pointer-events:none' + (ex2 || '') + '">'; };
  var bagAt = function (x, y, w) { return pic(BAG, x, y, w, ';filter:drop-shadow(0 4px 5px rgba(60,30,0,.5))') + '<div class="pv-nbox" style="left:' + x + '%;top:' + (y + w / ASP * .12) + '%">n</div>'; };
  /* one side: x0 = its left edge (%); bags and loose tickets; in g rows when g > 1 */
  var side = function (x0, bags, tix, g) { var h = '', i, r, gy = 72 / g;
    if (g > 1) { var bpr = Math.ceil(bags / g), bw = Math.min(8, gy * ASP * .85);
      for (i = 0; i < bags; i++) { r = Math.floor(i / bpr); h += bagAt(x0 + 5 + bw * (i % bpr + .5), 8 + gy * (r + .5), bw); }
      if (!bags) { var cols = Math.ceil(tix / g), tw = Math.min(4.6, 40 / cols, gy * ASP * .9);
        for (i = 0; i < tix; i++) { r = Math.floor(i / cols); h += pic(TIX, x0 + 3 + tw * (i % cols + .5), 8 + gy * (r + .5), tw * .92); } }
      else for (i = 0; i < tix; i++) h += pic(TIX, x0 + 3 + (i % 8) * 5 + 2.5, 64 + Math.floor(i / 8) * 8, 4.4);
      return h; }
    var w = Math.min(8.5, 40 / Math.max(bags, 1));
    for (i = 0; i < bags; i++) h += bagAt(x0 + 3 + w * (i + .5), 20, w);
    for (i = 0; i < tix; i++) h += pic(TIX, x0 + 3 + (i % 8) * 5 + 2.5, 42 + Math.floor(i / 8) * 9, 4.4);
    return h; };
  /* o = { lb, lt, rb, rt, groups, note } */
  var bags = function (o) { var g = o.groups || 1, i;
    var h = '<div style="position:absolute;left:2%;top:3%;width:46%;height:80%;border-radius:16px;background:rgba(255,250,235,.96);pointer-events:none"></div>' +
      '<div style="position:absolute;left:52%;top:3%;width:46%;height:80%;border-radius:16px;background:rgba(255,250,235,.96);pointer-events:none"></div>' +
      '<div class="pv-eqs" style="left:50%;top:43%">=</div>';
    for (i = 1; i < g; i++) h += '<div style="position:absolute;left:3%;width:94%;top:' + (8 + 72 / g * i) + '%;border-top:3px dashed #b5541c;pointer-events:none"></div>';
    h += side(2, o.lb, o.lt, g) + side(52, o.rb, o.rt, g) + '<div class="pv-vlab big" style="left:50%;top:91%">' + o.note + '</div>';
    var el = $('#pvspots'); if (el) el.innerHTML = h; };
  var ex = function (nb, t) { var s = nb ? T(nb, 'n') : ''; if (t) s += (s ? ' + ' : '') + t; return s || '0'; };
  var bagAct = function () { var a, c, n, b, d;
    for (;;) { c = R(1, 3); a = c + R(1, 3); n = R(2, 6); b = R(0, 5); d = (a - c) * n + b; if (d <= 24 && d > b) break; }
    var eq = ex(a, b) + ' = ' + ex(c, d);
    var it = { kind: 'bags2', act: true, drawn: 1, a: a, c: c, b: b, d: d, ans: n, n: 'n = ' + n, say: 'Solve ' + eq + '. Get n alone.', show: tell('Each bag holds n tickets. Both boys have the same.'), short: eq, pay: 'n = ' + n + '!',
      why: 'Take ' + c + (c > 1 ? ' bags' : ' bag') + ' from both: ' + ex(a - c, b) + ' = ' + d + '. ' + (b ? 'Take ' + b + ' from both: ' + ex(a - c, 0) + ' = ' + (d - b) + '. ' : '') + (a - c > 1 ? 'Share into ' + (a - c) + ' rows: ' : '') + 'n = <b>' + n + '</b>.' };
    it.draw = function (sc, head, finish) { var lb = a, lt = b, rb = c, rt = d, g = 1, typed = '';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="ebt"><button class="trade" id="tb">Take a bag from both</button><button class="trade" id="tt">Take a ticket from both</button>' +
        '<button class="trade" id="sm">More rows</button><button class="trade" id="sb">Fewer rows</button><button class="trade" id="sk">Each bag is alone</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var alone = function () { return !rb && !lt && g === lb; };
      var show = function () { var L = ex(lb, lt) + ' = ' + ex(rb, rt);
        bags({ lb: lb, lt: lt, rb: rb, rt: rt, groups: g, note: alone() ? (g > 1 ? 'In each row: n = ?' : 'n = ?') : (g > 1 ? g + ' rows: ' : '') + L });
        $('#rl').textContent = typed ? 'n = ' + typed : alone() ? 'n = ?' : (g > 1 ? g + ' rows. ' : '') + L; };
      $('#tb').onclick = function () { if (!lb || !rb) { PV.info('One side has no bag left.'); return; } lb--; rb--; STAGE.tone([[520, .05, .08, 'sine']]); show(); };
      $('#tt').onclick = function () { if (!lt || !rt) { PV.info('One side has no loose ticket.'); return; } lt--; rt--; STAGE.tone([[440 + rt * 10, .05, .08, 'sine']]); show(); };
      $('#sm').onclick = function () { if (g < 6) { g++; show(); } };
      $('#sb').onclick = function () { if (g > 1) { g--; show(); } };
      $('#sk').onclick = function () {
        if (!alone()) { finish(false, 'not alone', $('#sk'), (rb ? 'Bags are still on both sides. ' : lt ? 'Loose tickets are still with the bags. ' : 'Make one row for each bag. ') + it.why); return; }
        var keys = ''; for (var k = 1; k <= 10; k++) keys += '<button class="trade pv-key" data-ek="' + (k % 10) + '">' + (k % 10) + '</button>';
        STAGE.speak('Each bag is alone. How many is n?');
        $('#ebt').innerHTML = keys + '<button class="trade pv-key" id="ekb">⌫</button><button class="trade" id="ekk">Check</button>';
        document.querySelectorAll('[data-ek]').forEach(function (e) { e.onclick = function () { if (typed.length < 2) { typed += e.dataset.ek; show(); } }; });
        $('#ekb').onclick = function () { typed = typed.slice(0, -1); show(); };
        $('#ekk').onclick = function () { if (!typed) { PV.info('Count one row. Type n.'); return; } var v = +typed;
          finish(v === n, 'n = ' + v, $('#ekk'), v === n ? it.why : v + ' is not it. Count one row. ' + it.why); }; };
      show(); };
    it.auto = function (wrong) { var i; for (i = 0; i < (wrong ? c - 1 : c); i++) $('#tb').click(); for (i = 0; i < b; i++) $('#tt').click(); for (i = 1; i < a - c; i++) $('#sm').click(); $('#sk').click(); if (wrong) return;
      String(n).split('').forEach(function (k) { $('[data-ek="' + k + '"]').click(); }); $('#ekk').click(); };
    return it; };
  /* ---- (2) the answer line across the bus: o = { ineq, lo, x, filled, dir, marks, a, b, c, op, note } ---- */
  var TX = function (i) { return 100 + i * 75; };
  var signOf = function (dir, filled) { return dir > 0 ? (filled ? '≥' : '>') : dir < 0 ? (filled ? '≤' : '<') : '?'; };
  var lineDraw = function (o) { var s = '', i, y = 340, X = o.x == null ? null : TX(o.x - o.lo);
    s += '<rect x="30" y="110" width="1040" height="400" rx="24" fill="rgba(255,250,235,.96)"/>';
    s += '<text x="550" y="185" text-anchor="middle" font-size="54">' + o.ineq + '</text>';
    s += '<line x1="60" y1="' + y + '" x2="1040" y2="' + y + '" stroke="#3a2a1a" stroke-width="5"/>';
    for (i = 0; i <= 12; i++) { var x = TX(i), m = o.marks && o.marks[o.lo + i];
      s += '<line x1="' + x + '" y1="' + (y - 14) + '" x2="' + x + '" y2="' + (y + 14) + '" stroke="#3a2a1a" stroke-width="4"/><text x="' + x + '" y="' + (y + 62) + '" text-anchor="middle" font-size="40" font-weight="700" fill="#3a2a1a">' + sg(o.lo + i) + '</text>';
      if (m != null) s += '<text x="' + x + '" y="' + (y - 52) + '" text-anchor="middle" font-size="40" fill="' + (m ? '#1f8a3a' : '#c0321a') + '">' + (m ? '✓' : '✗') + '</text>';
      if (o.tap) s += '<g data-tk="' + (o.lo + i) + '" style="cursor:pointer;pointer-events:auto"><rect x="' + (x - 34) + '" y="' + (y - 80) + '" width="68" height="160" fill="#fff" fill-opacity="0.01"/></g>'; }
    if (X != null && o.dir) { var end = o.dir > 0 ? 1060 : 40;
      s += '<line x1="' + X + '" y1="' + y + '" x2="' + end + '" y2="' + y + '" stroke="#e0452b" stroke-width="12"/><polygon points="' + (end + o.dir * 14) + ',' + y + ' ' + (end - o.dir * 14) + ',' + (y - 20) + ' ' + (end - o.dir * 14) + ',' + (y + 20) + '" fill="#e0452b"/>'; }
    if (X != null) s += '<circle cx="' + X + '" cy="' + y + '" r="20" stroke="#e0452b" stroke-width="7" fill="' + (o.filled ? '#e0452b' : '#fff') + '"/>';
    s += '<text x="550" y="478" text-anchor="middle" font-size="38">' + (o.note || '') + '</text>';
    var el = $('#pvspots'); if (el) el.innerHTML = '<svg viewBox="0 0 1100 619" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;font-weight:900;font-family:inherit" role="img" aria-label="a number line from ' + sg(o.lo) + ' to ' + sg(o.lo + 12) + '">' + s + '</svg>'; };
  var lineAct = function (neg) { var a, k, b, op, c;
    for (;;) { a = neg ? -R(2, 5) : R(1, 4); k = R(-5, 6); b = R(0, 2) ? R(-9, 9) : 0; op = PV.pick(['<', '>', '≤', '≥']); c = a * k + b; if (a === 1 && !b) continue; if (Math.abs(c) <= 40) break; }
    var sol = a < 0 ? FLIP[op] : op, ineq = T(a, 'n') + (b ? plus(b) : '') + ' ' + op + ' ' + sg(c), ans = 'n ' + sol + ' ' + sg(k), lo = k - R(3, 9);
    var it = { kind: 'stretch', act: true, drawn: 1, a: a, b: b, c: c, op: op, k: k, sol: sol, ans: ans, n: ans, say: 'Solve ' + ineq + '. Show every answer.', show: tell('Solve it. Then test 2 numbers to see if you are right.'), short: ineq, pay: ans + '!',
      why: (b ? (b > 0 ? 'Take ' + b + ' from both: ' : 'Add ' + -b + ' to both: ') + T(a, 'n') + ' ' + op + ' ' + sg(c - b) + '. ' : '') + (a !== 1 ? 'Divide by ' + p(a) + (a < 0 ? '. A minus flips the sign' : '') + ': ' : '') + '<b>' + ans + '</b>. ' +
        (sol === '≤' || sol === '≥' ? 'Filled dot: ' + sg(k) + ' is an answer.' : 'Open dot: ' + sg(k) + ' is not an answer.') };
    it.draw = function (sc, head, finish) { var x = lo + 6 === k ? lo + 3 : lo + 6, filled = false, dir = 0, marks = {}, done = false;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="ld">Dot ◀</button><button class="trade" id="lu">Dot ▶</button><button class="trade" id="lf">Fill the dot</button>' +
        '<button class="trade" id="al">Arrow ◀</button><button class="trade" id="ar">Arrow ▶</button><button class="trade" id="lk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { lineDraw({ ineq: ineq, lo: lo, x: x, filled: filled, dir: dir, marks: marks, tap: !done, note: 'Your answer: n ' + signOf(dir, filled) + ' ' + sg(x) });
        $('#lf').textContent = filled ? 'Empty the dot' : 'Fill the dot';
        document.querySelectorAll('[data-tk]').forEach(function (t) { t.onclick = function () { var v = +t.dataset.tk, val = a * v + b, ok = TEST[op](val, c);
          if (marks[v] == null && Object.keys(marks).length >= 2) { PV.info('You tested 2 numbers. Now set the dot and the arrow.'); return; }
          marks[v] = ok; STAGE.tone([[ok ? 660 : 300, .05, .1, 'sine']]);
          $('#rl').textContent = 'n = ' + sg(v) + ': ' + (a === 1 ? '' : a === -1 ? '−' : a + ' × ') + p(v) + (b ? plus(b) : '') + ' = ' + sg(val) + '. ' + sg(val) + ' ' + op + ' ' + sg(c) + (ok ? ' is true.' : ' is not true.'); show(); }; }); };
      $('#ld').onclick = function () { if (x > lo) { x--; show(); } };
      $('#lu').onclick = function () { if (x < lo + 12) { x++; show(); } };
      $('#lf').onclick = function () { filled = !filled; show(); };
      $('#al').onclick = function () { dir = -1; show(); };
      $('#ar').onclick = function () { dir = 1; show(); };
      $('#lk').onclick = function () { if (!dir) { PV.info('Turn the arrow toward the answers.'); return; }
        var got = 'n ' + signOf(dir, filled) + ' ' + sg(x), ok = got === ans, wantF = sol === '≤' || sol === '≥', wantD = sol === '>' || sol === '≥' ? 1 : -1;
        done = true; show();
        finish(ok, got, $('#lk'), ok ? it.why : (x !== k ? 'The dot goes on ' + sg(k) + '. ' : filled !== wantF ? 'Open for < and >. Filled for ≤ and ≥. ' : a < 0 ? 'You divided by a minus. Flip the sign. ' : 'Test a number on each side. ') + it.why); };
      $('#rl').textContent = 'Solve it. Then test 2 numbers.'; show(); };
    it.auto = function (wrong) { var i, from = lo + 6 === k ? lo + 3 : lo + 6, wantD = sol === '>' || sol === '≥' ? 1 : -1;
      var t = $('[data-tk="' + k + '"]'); if (t) t.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      for (i = from; i < k; i++) $('#lu').click(); for (i = from; i > k; i--) $('#ld').click();
      if (sol === '≤' || sol === '≥') $('#lf').click();
      $((wrong ? -wantD : wantD) > 0 ? '#ar' : '#al').click(); $('#lk').click(); };
    return it; };
  var LEVELS = [
    { name: 'Level 1: bags on both sides', n: 2, gen: function (k) { return [bagAct, function () { return lineAct(false); }][k](); } },
    { name: 'Level 2: the minus flips it', n: 2, gen: function (k) { return [function () { return lineAct(true); }, bagAct][k](); } },
    { name: 'Level 3: bus stories', n: 2, gen: function (k) { return [I.story, function () { return lineAct(R(0, 1) === 1); }][k](); } }
  ];
  var checkSet = function () { return [bagAct(), lineAct(false), lineAct(true), I.fit(), bagAct(), lineAct(true)]; };
  var S = [], bx = { stars: 1 };
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var BD = function (o) { return function () { bags(o); }; };
  var LD = function (o) { return function () { lineDraw(o); }; };
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  /* another way: test the numbers first; the true ones show where the arrow goes */
  var reteach = function (sc, back) { var L = { ineq: '−3n ≥ 6', lo: -8 };
    again(sc, back, 'Another way: <em>test</em> numbers first.', [
      { draw: LD(Object.assign({}, L, { marks: { 0: false } })), line: 'Test 0: −3 × 0 = 0. Is 0 ≥ 6? No.' },
      { draw: LD(Object.assign({}, L, { marks: { 0: false, '-4': true } })), line: 'Test −4: −3 × (−4) = 12. Is 12 ≥ 6? Yes.' },
      { draw: LD(Object.assign({}, L, { marks: { 0: false, '-4': true, '-2': true, '-1': false } })), line: 'Test −2: 6 ≥ 6. Yes. Test −1: 3. No.' },
      { draw: LD(Object.assign({}, L, { marks: { 0: false, '-4': true, '-2': true, '-1': false }, x: -2, filled: true, dir: -1, note: 'n ≤ −2' })), line: 'The answers go down from −2. −2 is in: n ≤ −2.' }],
    function () { return lineAct(true); }, 'Test a number on each side of the dot.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('How many <em>fit</em> on the bus?') + '<p class="hline">40 seats. 12 are taken. Each family needs 4.</p>');
    lineDraw({ ineq: '4n + 12 ≤ 40', lo: 0, note: 'Many numbers can be answers.' }); PV.next('Let\'s find out');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Warm-up! Solve. What is n?', show: B('4n + 6 = 30'), short: '4n + 6 = 30', why: 'Undo + 6: 24. Undo × 4: <b>6</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, say: 'Warm-up! Write it short. How many n?', show: B('7n − 3n = ' + Q + 'n'), short: '7n − 3n', why: '7 − 3 = <b>4</b>. 4n.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: n on both sides', run: function (sc) {
    demo(sc, 'Bags on <em>both</em> sides.', [
      { draw: BD({ lb: 5, lt: 3, rb: 2, rt: 15, note: '5n + 3 = 2n + 15' }), line: 'Each bag holds n tickets. Both boys have the same.' },
      { draw: BD({ lb: 3, lt: 3, rb: 0, rt: 15, note: '3n + 3 = 15' }), line: 'Take 2 bags from both sides. 3n + 3 = 15.' },
      { draw: BD({ lb: 3, lt: 0, rb: 0, rt: 12, note: '3n = 12' }), line: 'Take 3 tickets from both sides. 3n = 12.' },
      { draw: BD({ lb: 3, lt: 0, rb: 0, rt: 12, groups: 3, note: 'In each row: n = 4' }), line: 'Share into 3 rows. n = 4.' },
      { draw: BD({ lb: 5, lt: 3, rb: 2, rt: 15, note: '5 × 4 + 3 = 23. 2 × 4 + 15 = 23.' }), line: 'Check: both sides have 23. True!' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Take bags from both sides until one side has none.', false]; PV.ask(sc, bagAct(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Take n from both sides first.', true];
    PV.ask(sc, { kind: 'who', say: 'Solve 3n + 4 = n + 10. Who\'s right?', show: Bs('3n + 4 = n + 10'),
      opts: [{ name: 'Avrumi', say: 'n = 3. Take n from both sides.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'n = 1.5. I put the n\'s together.', pic: PIC.binyamin }, { name: 'Tzvi', say: 'n = 5. 2n = 10.', pic: PIC.tzvi }], right: 0,
      why: 'Take n away: 2n + 4 = 10. 2n = 6. n = <b>3</b>. Check: 13 = 13. Binyamin added the n\'s. Tzvi lost the 4.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: many answers', run: function (sc) { var L = { ineq: 'n + 3 > 7', lo: -2 };
    demo(sc, 'An <em>inequality</em> has many answers.', [
      { draw: LD(L), line: '> means more than. n + 3 is more than 7.' },
      { draw: LD(Object.assign({}, L, { marks: { 5: true } })), line: 'Test 5: 5 + 3 = 8. 8 > 7. True.' },
      { draw: LD(Object.assign({}, L, { marks: { 5: true, 4: false } })), line: 'Test 4: 4 + 3 = 7. Not more than 7.' },
      { draw: LD(Object.assign({}, L, { marks: { 5: true, 4: false }, x: 4, note: 'n > 4' })), line: 'The dot goes on 4. Open: 4 is not an answer.' },
      { draw: LD(Object.assign({}, L, { marks: { 5: true, 4: false }, x: 4, dir: 1, note: 'n > 4' })), line: 'The arrow shows every answer above 4.' },
      { draw: LD({ ineq: 'n + 3 ≥ 7', lo: -2, marks: { 4: true }, x: 4, filled: true, dir: 1, note: 'n ≥ 4' }), line: 'n + 3 ≥ 7 means 7 or more. 4 + 3 = 7 works. Fill the dot.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Solve it like an equation. Then test a number.', false]; PV.ask(sc, lineAct(false), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: the minus flips it', run: function (sc) { var L = { ineq: '−2n < 6', lo: -7 };
    demo(sc, 'Divide by a minus: <em>flip</em> the sign.', [
      { draw: LD(L), line: 'n is multiplied by −2. Divide both sides by −2: 6 ÷ (−2) = −3.' },
      { draw: LD(Object.assign({}, L, { marks: { 0: true } })), line: 'Test 0: −2 × 0 = 0. 0 < 6. True.' },
      { draw: LD(Object.assign({}, L, { marks: { 0: true, '-5': false } })), line: 'Test −5: −2 × (−5) = 10. Not less than 6.' },
      { draw: LD(Object.assign({}, L, { marks: { 0: true, '-5': false }, x: -3, dir: 1, note: 'n > −3' })), line: 'The answers go up. < turned into >: n > −3.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A minus? Test 0 first.', false]; PV.ask(sc, lineAct(true), 'learn', PV.go); } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Only whole families or whole weeks.', true]; PV.ask(sc, I.story(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Take n from both sides. A minus <em>flips</em> the sign.', pic: PIC.scene, alt: PIC.alt, title: 'Your bus answers', home: 'How many guests fit at your Shabbos table? Write it as an inequality.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.ALG.L08.05' }, shufPicks: true, id: 'g7-ineq8', skill: 'I can solve with n on both sides, and solve an inequality.', builds: 'Two-step equations: undo the last step first', grower: { label: 'Bus answers', slots: 24 }, reteach: reteach, screens: S }); });
})();
