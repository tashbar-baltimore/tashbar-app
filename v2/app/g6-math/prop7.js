/* v2/app/g6-math/prop7.js: Level 6 Math, properties: the same value, a new look (MATH.ALG.L07.05 on the map; 6.EE.A.3, 6.EE.A.4, 6.NS.B.4).
   I can change how a problem looks and keep its value. Builds on g5-math mul6 (multiply by 2 digits) and g6-math exp7 (the order).
   Story (scene mode, 2026-12-21, P8-L68-G6R): the bakery counter (bake-counter-wide, as in ratio7 and pct7). Tzvi and his Abba fill
   the kiddush order with no paper: every total in the head. The rolls (g4-bake-roll-top) sit on trays in rows.
     share the ×  (cut):  a tray a rows by b + c; he taps the gap where it splits into a × b and a × c.
     swap, group  (pair): price tags on the counter; he taps the two that make a round number first (25 and 4, 5 and 2, 125 and 8, or
                          two that add to 100), whatever their order.
     share it back (join): two trays with the same rows, a × b and a × c; he pushes them together and taps how many in a row (b + c).
     split (area kind, pv.js): the number splits by place and he writes each part.
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows: The Sky Bridges, level P7): no big moment, oops or mixed review.
   Kinds: cut (act), pair (act), join (act), area (act), pick (same value, which move), pad (the missing number), who.
   Two-right test: cut: b ≠ c and only the gap after b gives a × b and a × c; pair: the other tag is odd and never 5 or 15 (× pairs)
   and never makes 100 with either tag (+ pairs), so one pair only makes a round number; join: one total in a row.
   Mistake met head-on: 3 × (4 + 5) is not 3 × 4 + 5 (who's right: Binyamin; the cut's wrong-answer line shows the lost part).
   Who's right? turn: Binyamin (ratio7 Avrumi, pct7 Dovid, vol7 Binyamin). */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big, X = PV.X, T = PV.xtxt, V = PV.xval;
  var PIC = { scene: '/pics/bake-counter-wide.webp', alt: 'A warm kosher bakery counter at sunset with shelves of challah and a glass case of rugelach',
    roll: '/pics/g4-bake-roll-top.webp',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp' };
  var ASP = 619 / 1100, Q = '<span style="color:#e0452b">?</span>';
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var host = function (h) { var el = $('#pvspots'); if (el) el.innerHTML = '<div style="position:absolute;left:2%;top:3%;width:96%;height:94%;border-radius:18px;background:rgba(255,250,235,.78);pointer-events:none"></div>' + h; };
  var img = function (src, x, y, w) { return '<img src="' + src + '" alt="" style="position:absolute;left:' + (x - w / 2) + '%;top:' + (y - w / 2 / ASP) + '%;width:' + w + '%;pointer-events:none">'; };
  var lab = function (x, y, t, big) { return '<div class="pv-vlab' + (big ? ' big' : '') + '" style="left:' + x + '%;top:' + y + '%">' + t + '</div>'; };
  var SWAP = 'Swap the order', GROUP = 'Group another way', SHARE = 'Share the ×';
  var ex = function (t, say, why) { return { kind: 'expr', t: t, n: V(t), say: say || 'Work it out. Tap the sign to do first.', short: T(t), why: why || T(t) + ' = <b>' + PV.fmt(V(t)) + '</b>.' }; };

  /* ---- the trays. o = { rows, parts: [b, c], gap (px in %, the space between the parts), tap (gap buttons), cut (the cut after column k),
     cover (the columns after k faded: the empty spots), lab: true (each part labelled) }. The trays fill 6..94% across, 10..80% down. ---- */
  var tray = function (o) { var a = o.rows, cols = o.parts[0] + (o.parts[1] || 0), split = o.parts.length > 1 && o.gap, gp = split ? 5 : 0;
    var cw = Math.min((86 - gp) / cols, 64 * ASP / a), ch = cw / ASP, W = cw * cols + gp, X0 = 50 - W / 2, Y0 = 46 - ch * a / 2, h = '';
    var colX = function (j) { return X0 + cw * j + (split && j >= o.parts[0] ? gp : 0); };
    var box = function (j0, j1, tone) { h += '<div style="position:absolute;left:' + (colX(j0) - .6) + '%;top:' + (Y0 - .8) + '%;width:' + (colX(j1 - 1) + cw - colX(j0) + 1.2) + '%;height:' + (ch * a + 1.6) + '%;background:' + tone + ';border:3px solid #7a4a12;border-radius:10px;box-sizing:border-box;pointer-events:none"></div>'; };
    if (split) { box(0, o.parts[0], '#f3d9a4'); box(o.parts[0], cols, '#e9c98a'); } else box(0, cols, '#f3d9a4');
    for (var j = 0; j < cols; j++) for (var i = 0; i < a; i++) {
      if (o.cover != null && j >= o.cover) h += '<div style="position:absolute;left:' + (colX(j) + cw * .2) + '%;top:' + (Y0 + ch * (i + .2)) + '%;width:' + cw * .6 + '%;height:' + ch * .6 + '%;border:2px dashed #b0703a;border-radius:50%;box-sizing:border-box;pointer-events:none"></div>';
      else h += img(PIC.roll, colX(j) + cw / 2, Y0 + ch * (i + .5), cw * .92); }
    if (o.cut) h += '<div style="position:absolute;left:' + (colX(o.cut) - (split ? gp / 2 : 0) - .25) + '%;top:' + (Y0 - 4) + '%;height:' + (ch * a + 8) + '%;border-left:5px dashed #c62828;pointer-events:none"></div>';
    if (o.tap) for (j = 1; j < cols; j++) h += '<button class="pv-lyr" data-cg="' + j + '" aria-label="cut after ' + j + '" style="left:' + (colX(j) - cw * .45) + '%;top:' + (Y0 + ch * a + 2) + '%;width:' + cw * .9 + '%;min-width:24px;height:11%;min-height:28px">✂</button>';
    if (o.lab) { var k = o.cut || o.parts[0], c2 = cols - k, yL = Y0 + ch * a + 6;
      h += lab((colX(0) + colX(k - 1) + cw) / 2, yL, a + ' × ' + k + ' = ' + a * k, true) + lab((colX(k) + colX(cols - 1) + cw) / 2, yL, a + ' × ' + c2 + ' = ' + a * c2, true); }
    if (o.top) h += lab(50, Y0 - 6, o.top, true);
    host(h); };

  /* the act: cut the tray to match a × (b + c) = a × b + a × c */
  var cutAct = function (o) { o = o || {}; var a = o.a || R(2, 4), b = o.b || R(2, 6), c = o.c; if (!c) do { c = R(2, 6); } while (c === b || b + c > 11);
    var it = { kind: 'cut', act: true, drawn: 1, a: a, b: b, c: c, ans: b, n: a + ' × ' + b + ' + ' + a + ' × ' + c, who: o.who,
      say: o.say || 'Cut it: ' + a + ' × (' + b + ' + ' + c + ').', show: tell('Tap ✂ where the tray splits. Then ' + a + ' × ' + b + ' and ' + a + ' × ' + c + ' are the two parts.'),
      short: 'cut ' + a + ' × (' + b + ' + ' + c + ')', pay: o.pay || a * b + ' + ' + a * c + ' = ' + a * (b + c) + '!',
      why: a + ' rows of ' + b + ', and ' + a + ' rows of ' + c + '. ' + a + ' × ' + b + ' + ' + a + ' × ' + c + ' = ' + a * b + ' + ' + a * c + ' = <b>' + a * (b + c) + '</b>. The ' + a + ' goes with both parts.' };
    it.draw = function (sc, head, finish) {
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      tray({ rows: a, parts: [b + c], tap: true, top: a + ' rows of ' + (b + c) });
      $('#rl').innerHTML = '<b>' + a + ' × (' + b + ' + ' + c + ')</b>';
      $$('[data-cg]').forEach(function (g) { g.onclick = function () { var k = +g.dataset.cg; STAGE.tone([[420 + k * 30, .05, .08, 'sine']]);
        tray({ rows: a, parts: [k, b + c - k], gap: true, cut: k, lab: true });
        finish(k === b || k === c, a + ' × ' + k + ' + ' + a + ' × ' + (b + c - k), g, k === b || k === c ? it.why : 'That cut gives ' + a + ' × ' + k + ' and ' + a + ' × ' + (b + c - k) + '. We need ' + a + ' × ' + b + ' and ' + a + ' × ' + c + '. ' + it.why); }; }); };
    it.auto = function (wrong) { var g = b; if (wrong) for (g = 1; g === b || g === c; g++); $('[data-cg="' + g + '"]').click(); };   /* cutting after c is right too: a × c + a × b */
    return it; };

  /* the act: two price tags that make a round number go first. x: multiply (25 and 4 ...); +: add (two that make 100) */
  var tags = function (vals, on) { var h = '', n = vals.length, w = 20;
    vals.forEach(function (v, i) { var x = 50 + (i - (n - 1) / 2) * (w + 6);
      h += '<button class="pv-grp all' + (on && on.indexOf(i) >= 0 ? ' on' : '') + '" data-tg="' + i + '" aria-label="' + v + '" style="left:' + (x - w / 2) + '%;top:34%;width:' + w + '%;height:22%;font-size:clamp(18px,3vw,34px)">' + v + '</button>'; });
    host(h); };
  var pairAct = function (o) { o = o || {}; var mul = o.mul != null ? o.mul : R(0, 2) > 0, p, m, vals, f, sign = mul ? ' × ' : ' + ';
    if (mul) { var k = R(0, 2); p = [[25, 4], [5, 2], [125, 8]][k]; m = (k === 1 ? [13, 17, 19] : [3, 7, 9])[R(0, 2)]; f = p[0] * p[1]; }   /* m odd, never 5 or 15: no other pair is round (MISTAKES 3) */
    else { var u = [25, 36, 48, 63, 75, 82][R(0, 5)]; p = [u, 100 - u]; do { m = R(11, 39); } while (m % 10 === 0 || (m + p[0]) % 10 === 0 || (m + p[1]) % 10 === 0); f = 100; }
    vals = [p[0], m, p[1]]; var sh = R(0, 2); vals = vals.slice(sh).concat(vals.slice(0, sh));   /* the pair is never always side by side, never always at the ends */
    var total = mul ? f * m : f + m, ix = [vals.indexOf(p[0]), vals.indexOf(p[1])];
    var it = { kind: 'pair', act: true, drawn: 1, vals: vals, mul: mul, ans: p.join(sign), n: p[0] + sign + p[1], short: vals.join(sign), pay: o.pay || f + ' first: ' + PV.fmt(total) + '!',
      say: o.say || 'Work out ' + vals.join(sign) + '. Tap the two to do first.', show: tell('Pick the two that make ' + (mul ? 'a round number' : '100') + '. The order can change.'),
      why: p[0] + sign + p[1] + ' = ' + f + ', a round number. Then ' + f + sign + m + ' = <b>' + PV.fmt(total) + '</b>.' };
    it.draw = function (sc, head, finish) { var got = [];
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { tags(vals, got); $('#rl').innerHTML = got.length ? '<b>' + got.map(function (i) { return vals[i]; }).join(sign) + (got.length < 2 ? sign + '?' : '') + '</b>' : 'Tap two tags.';
        $$('[data-tg]').forEach(function (t) { t.onclick = function () { var i = +t.dataset.tg; if (got.indexOf(i) >= 0) return; got.push(i); STAGE.tone([[440 + got.length * 60, .05, .08, 'sine']]); draw();
          if (got.length === 2) { var ok = got.indexOf(ix[0]) >= 0 && got.indexOf(ix[1]) >= 0, a1 = vals[got[0]], a2 = vals[got[1]], r = mul ? a1 * a2 : a1 + a2;
            finish(ok, a1 + sign + a2, t, ok ? it.why : a1 + sign + a2 + ' = ' + PV.fmt(r) + ', not a round number. ' + it.why); } }; }); };
      draw(); };
    it.auto = function (wrong) { var other = [0, 1, 2].filter(function (i) { return ix.indexOf(i) < 0; })[0]; $('[data-tg="' + ix[0] + '"]').click(); $('[data-tg="' + (wrong ? other : ix[1]) + '"]').click(); };
    return it; };

  /* the act: two trays with the same rows. Push them together; tap how many in a row */
  var joinAct = function (o) { o = o || {}; var a = o.a || R(2, 5), s = o.s || (R(0, 2) ? 10 : 12), b = o.b || R(2, s - 2), c = s - b;   /* up to 5 rows: every roll is drawn */
    var it = { kind: 'join', act: true, drawn: 1, a: a, b: b, c: c, ans: s, n: a + ' × ' + s, short: a + ' × ' + b + ' + ' + a + ' × ' + c, pay: o.pay || a + ' × ' + s + ' = ' + a * s + '!',
      say: o.say || 'Find ' + a + ' × ' + b + ' + ' + a + ' × ' + c + '.', show: tell('Both trays have ' + a + ' rows. Push them together. Tap how many are in a row now.'),
      why: 'Both have ' + a + ' rows. Together: ' + b + ' + ' + c + ' = ' + s + ' in a row. ' + a + ' × ' + s + ' = <b>' + a * s + '</b>.' };
    it.draw = function (sc, head, finish) { var shut = false;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="jn">Push together</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { tray({ rows: a, parts: shut ? [b + c] : [b, c], gap: !shut, top: a + ' rows' });
        var h = $('#pvspots').innerHTML; if (shut) { for (var n = 8; n <= 12; n++) h += '<button class="pv-lyr" data-jn="' + n + '" style="left:' + (22 + (n - 8) * 12) + '%;top:84%;width:9%;height:9%">' + n + '</button>'; $('#pvspots').innerHTML = h; }
        $('#rl').innerHTML = shut ? 'How many in a row? <b>' + a + ' × ' + Q + '</b>' : '<b>' + a + ' × ' + b + ' + ' + a + ' × ' + c + '</b>';
        $$('[data-jn]').forEach(function (t) { t.onclick = function () { var n = +t.dataset.jn; t.classList.add('on'); finish(n === s, n, t, n === s ? it.why : 'Count again: ' + b + ' and ' + c + ' in a row. ' + it.why); }; }); };
      $('#jn').onclick = function () { if (shut) return; shut = true; $('#jn').style.display = 'none'; STAGE.tone([[300, .06, .1, 'sine'], [520, .06, .1, 'sine']]); draw(); };
      draw(); };
    it.auto = function (wrong) { $('#jn').click(); $('[data-jn="' + (wrong ? 11 : s) + '"]').click(); };
    return it; };

  var I = {
    cut: function () { return cutAct(); },
    pair: function () { return pairAct(); },
    join: function () { return joinAct(); },
    /* multiply in your head by splitting (the area model) */
    split: function () { var b = R(3, 9), a = R(2, 9) * 10 + R(1, 9); return { kind: 'area', a: a, b: b, n: a * b, say: 'Split ' + a + '. Work out ' + b + ' × ' + a + '.', short: b + ' × ' + a,
        why: b + ' × ' + Math.floor(a / 10) * 10 + ' = ' + b * Math.floor(a / 10) * 10 + '. ' + b + ' × ' + a % 10 + ' = ' + b * (a % 10) + '. Add: <b>' + a * b + '</b>.' }; },
    /* which one has the same value? (one of the three moves; the two decoys use the same numbers) */
    same: function () { var k = R(0, 2), a = R(3, 9), b = R(2, 9), c = R(2, 9), show, opts, why;
      if (k === 0) { while (a + b * c === a * (b + c)) c = R(2, 9);   /* 3 × (4 + 9) = 3 + 4 × 9 = 39: never a decoy that is also right (MISTAKES 3) */
        show = a + ' × (' + b + ' + ' + c + ')'; opts = [a + ' × ' + b + ' + ' + a + ' × ' + c, a + ' × ' + b + ' + ' + c, a + ' + ' + b + ' × ' + c];
        why = 'Share the ' + a + ' with both: <b>' + opts[0] + '</b>. Both are ' + a * (b + c) + '.'; }
      else if (k === 1) { b = 25; c = 4; a = R(3, 9); show = a + ' × ' + b + ' × ' + c; opts = [b + ' × ' + c + ' × ' + a, b + ' + ' + c + ' + ' + a, b + ' × ' + c + ' + ' + a];
        why = 'Swap the order of the ×: <b>' + opts[0] + '</b>. Both are ' + a * 100 + '.'; }
      else { b = R(11, 19); c = 20 - b; a = R(12, 39); show = '(' + a + ' + ' + b + ') + ' + c; opts = [a + ' + (' + b + ' + ' + c + ')', '(' + a + ' × ' + b + ') + ' + c, a + ' + ' + b + ' × ' + c];
        why = 'Group another way: <b>' + opts[0] + '</b> = ' + a + ' + 20. Both are ' + (a + 20) + '.'; }
      return G4.shuf({ kind: 'pick', say: 'Which one has the same value?', show: B(show), opts: opts, right: 0, n: opts[0], short: show, why: why }); },
    /* name the move (each name is right somewhere) */
    name: function () { var k = R(0, 2), a = R(3, 9), b = R(2, 9), c = R(2, 9), show, right;
      if (k === 0) { while (b === a) b = R(2, 9); show = a + ' × ' + b + ' = ' + b + ' × ' + a; right = SWAP; }
      else if (k === 1) { show = '(' + a + ' × ' + b + ') × ' + c + ' = ' + a + ' × (' + b + ' × ' + c + ')'; right = GROUP; }
      else { show = a + ' × (' + b + ' + ' + c + ') = ' + a + ' × ' + b + ' + ' + a + ' × ' + c; right = SHARE; }
      var why = {}; why[SWAP] = 'The same numbers, in a new order.'; why[GROUP] = 'The same order. Only the ( ) moved.'; why[SHARE] = 'The ' + a + ' multiplies each part.';
      return G4.shuf({ kind: 'pick', say: 'Which move is it?', show: B(show), opts: [right].concat([SWAP, GROUP, SHARE].filter(function (o) { return o !== right; })), right: 0, n: right, short: show, why: '<b>' + right + '</b>. ' + why[right] }); },
    /* the missing number in a share */
    miss: function () { var a = R(3, 9), b = R(2, 9), c = R(2, 9), k = R(0, 1);
      if (k === 0) return { kind: 'pad', n: c, max: 2, say: 'What number is missing?', show: B(a + ' × (' + b + ' + ' + c + ') = ' + a + ' × ' + b + ' + ' + a + ' × ' + Q), short: 'missing in ' + a + ' × (' + b + ' + ' + c + ')',
        why: 'The ' + a + ' multiplies each part: ' + a + ' × ' + b + ' and ' + a + ' × <b>' + c + '</b>.' };
      return { kind: 'pad', n: a, max: 2, say: 'What number is missing?', show: B(a + ' × (' + b + ' + ' + c + ') = ' + Q + ' × ' + b + ' + ' + a + ' × ' + c), short: 'missing in ' + a + ' × (' + b + ' + ' + c + ')',
        why: 'The same ' + a + ' multiplies both parts: <b>' + a + '</b> × ' + b + '.' }; }
  };
  /* the short try (a game follows): acts in 5 of 6 */
  var LEVELS = [
    { name: 'Level 1: share the ×', n: 2, gen: function (k) { return [I.cut, I.name][k](); } },
    { name: 'Level 2: split, pair', n: 2, gen: function (k) { return [I.split, I.pair][k](); } },
    { name: 'Level 3: put it back', n: 2, gen: function (k) { return [I.join, I.cut][k](); } }
  ];
  /* the check: acts in 5 of 6 */
  var checkSet = function () { return [I.cut(), I.split(), I.pair(), I.join(), I.name(), I.cut()]; };   /* only kinds he did before the check (rev1) */
  var S = [], bx = { stars: 1 };
  /* "Watch me" at the counter: each step { line, draw: function } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1800); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  /* teach it again, another way (L.reteach): fill the tray to 10, then take the empty spots away. Screen ids teach9, then we9; then back */
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: <em>fill</em> to 10. Take some away.', [
      { draw: function () { tray({ rows: 4, parts: [9], top: '4 × 9' }); }, line: '4 rows of 9 rolls. 4 × 9 = ?' },
      { draw: function () { tray({ rows: 4, parts: [10], cover: 9, top: '4 × 10 = 40' }); }, line: 'Fill each row to 10: 4 × 10 = 40.' },
      { draw: function () { tray({ rows: 4, parts: [10], cover: 9, top: '40 − 4 = 36' }); }, line: '4 spots are empty. 40 − 4 = 36.' },
      { draw: function () { tray({ rows: 4, parts: [9, 1], gap: true, cut: 9, lab: true }); }, line: 'Or cut it: 4 × 9 is one part of 4 × 10.' }],
    function () { return cutAct({ a: R(2, 4), b: 9, c: 1 }); }, 'Cut off the 1. Each part keeps all the rows.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('No paper at the <em>counter</em>!') + '<p class="hline">Tzvi fills the kiddush order. He adds it up in his head.</p>');
    tray({ rows: 3, parts: [10, 2], gap: true, lab: true, top: '3 rows of 12' });
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'mul2', a: 34, b: 12, n: 408, say: 'Warm-up! Multiply 34 × 12.', short: '34 × 12', why: '34 × 2 = 68. 34 × 10 = 340. Add: <b>408</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = ex(X('+', 3, X('×', X('^', 2, 2), 5)), 'Warm-up! Power, then ×, then +.'); it.why = '2<sup>2</sup> = 4. 4 × 5 = 20. 3 + 20 = <b>23</b>.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: share the ×', run: function (sc) {
    demo(sc, '<em>Share</em> the × with each part.', [
      { draw: function () { tray({ rows: 3, parts: [12], top: '3 × 12' }); }, line: '3 rows of 12 rolls: 3 × 12.' },
      { draw: function () { tray({ rows: 3, parts: [10, 2], gap: true, cut: 10, top: '3 × (10 + 2)' }); }, line: 'Cut after 10. Each part keeps all 3 rows.' },
      { draw: function () { tray({ rows: 3, parts: [10, 2], gap: true, cut: 10, lab: true }); }, line: '3 × 10 = 30. 3 × 2 = 6.' },
      { draw: function () { tray({ rows: 3, parts: [10, 2], gap: true, cut: 10, lab: true, top: '30 + 6 = 36' }); }, line: '30 + 6 = 36. The same rolls, so the same value.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the rolls in one row of the first part.', false]; PV.ask(sc, I.cut(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Both parts keep all the rows.', true];
    PV.ask(sc, { kind: 'who', say: 'Which equals 5 × (8 + 2)? Who\'s right?', show: B('5 × (8 + 2)'),
      opts: [{ name: 'Avrumi', say: '5 × 8 + 2', pic: PIC.avrumi }, { name: 'Binyamin', say: '5 × 8 + 5 × 2', pic: PIC.binyamin }, { name: 'Yehuda', say: '5 + 8 × 2', pic: PIC.yehuda }], right: 1,
      why: 'The 5 multiplies both parts: <b>5 × 8 + 5 × 2</b> = 50. Avrumi gave the 5 to the 8 only (42).', pay: 'Binyamin shared the 5!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Split 23 into 20 and 3.', false];
    PV.ask(sc, { kind: 'area', a: 23, b: 4, n: 92, say: 'Split 23. Work out 4 × 23.', short: '4 × 23', why: '4 × 20 = 80. 4 × 3 = 12. Add: <b>92</b>.', pay: '92!' }, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: swap and group', run: function (sc) {
    demo(sc, '<em>Swap</em> the order. <em>Group</em> another way.', [
      { draw: function () { tags([25, 7, 4]); }, line: '25 × 7 × 4. Hard in that order.' },
      { draw: function () { tags([25, 7, 4], [0, 2]); }, line: 'Swap: 25 × 4 × 7. Group (25 × 4) first.' },
      { draw: function () { tags([25, 7, 4], [0, 2]); }, line: '25 × 4 = 100. 100 × 7 = 700.' },
      { draw: function () { tags([36, 19, 64], [0, 2]); }, line: 'Adding too: 36 + 64 = 100. 100 + 19 = 119.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look for 25 and 4, 5 and 2, 125 and 8, or two that make 100.', false]; PV.ask(sc, I.pair(), 'learn', PV.go); } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Did the numbers move, or the ( )?', true]; PV.ask(sc, I.name(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: put it back', run: function (sc) {
    demo(sc, 'Share it <em>back</em>.', [
      { draw: function () { tray({ rows: 5, parts: [9, 1], gap: true, top: '5 × 9 + 5 × 1' }); }, line: '5 × 9 + 5 × 1. Two trays, both 5 rows.' },
      { draw: function () { tray({ rows: 5, parts: [10], top: '5 × (9 + 1)' }); }, line: 'Push them together: 9 + 1 = 10 in a row.' },
      { draw: function () { tray({ rows: 5, parts: [10], top: '5 × 10 = 50' }); }, line: '5 × 10 = 50.' }]);
  } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Push the trays together. Count one row.', false]; PV.ask(sc, I.join(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Swap, group, <em>share</em>: the value stays!', pic: PIC.scene, alt: PIC.alt, title: 'The kiddush order is ready', home: 'At the store, work out 4 of something in your head. Split the price.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.ALG.L07.05', lv: 'P7' }, shufPicks: true, id: 'g6-prop7', skill: 'I can change how it looks and keep its value.', builds: 'Multiplying by 2 digits, and powers in the order', grower: { label: 'Rolls on trays', slots: 24 }, reteach: reteach, screens: S }); });
})();
