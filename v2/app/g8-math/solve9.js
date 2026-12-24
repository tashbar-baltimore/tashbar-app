/* v2/app/g8-math/solve9.js: Level 8 Math, multi-step equations (MATH.ALG.L09.03 on the map; 8.EE.C.7, Pre-Algebra ch. 3).
   I can solve multi-step equations, and spot no answer or every answer. Builds on g7-math ineq8 (n on both sides).
   Story: Friday in the bakery: boxes of challah, each box holds the same number.
   Model (traditional, RULES 18): tidy each side first (share a number into brackets, put like terms together), then
   take the smaller x part from both sides, then undo + and ×. If the x parts are gone and the numbers differ (6 = 5),
   there is no answer; if they match (6 = 6), every number works.
   Kinds: pad (with the minus key), pick by value (the same as the brackets; how many answers), who, the counter (boxes and rolls).
   Shape (TEACH-PRACTICE-DEEPEN 1b, M8-FIX2 2026-12-23): warm-up, each way shown then done together, a short try of 6, the check; the Sky Bridges follows.
   Mistake met head-on: sharing into the first part only (2(x + 5) written 2x + 5), in Who's right? and the expand pick.
   Two-right test (PROMPT-V6 section 4): the bracket pick offers ax + ab, ax + b and x + ab with a at least 2, so exactly one
   is the same; the how-many pick has one answer, no answer, every number, and the equation fits exactly one (x parts
   differ: one; same x parts and numbers differ: none; both the same: every). Every key is checked from the screen by
   docs/v2-all/program/l8-checks/chkl8b.js. Who's right? turn: Yehuda (fn9 Dovid, slope9 Avrumi, line9 Binyamin). */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/w48-bakery-friday-wide.webp', alt: 'Friday in a kosher bakery: a boy braids a challah while his friends watch',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  /* a long line gets a smaller size so it fits the card at 390 (MISTAKES 108) */
  var Bs = function (t) { return B('<span style="font-size:' + (t.replace(/<[^>]*>/g, '').length > 20 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var sg = function (v) { return v < 0 ? '−' + (-v) : String(v); };
  /* ax + b the way a book writes it: x + 4, 3x − 2, 5x */
  var X = function (a) { return a === 1 ? 'x' : a === -1 ? '−x' : sg(a) + 'x'; };
  var LIN = function (a, b) { return X(a) + (b > 0 ? ' + ' + b : b < 0 ? ' − ' + (-b) : ''); };
  var BR = function (a, b) { return a + '(x ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + ')'; };
  var I = {
    /* like terms on one side */
    like: function () { var a = R(2, 5), c = R(1, 4), b = R(1, 9), x = R(2, 9), d = (a + c) * x + b;
      return { kind: 'pad', n: x, max: 2, neg: true, say: 'Solve. What is x?', show: Bs(X(a) + ' + ' + b + ' + ' + X(c) + ' = ' + d), short: 'like ' + a + ',' + c + ',' + b + '=' + d,
        why: X(a) + ' + ' + X(c) + ' = ' + X(a + c) + '. ' + X(a + c) + ' = ' + d + ' − ' + b + ' = ' + (d - b) + '. x = <b>' + x + '</b>.' }; },
    /* share into brackets */
    brk: function () { var a = R(2, 6), b = R(1, 8) * PV.pick([1, -1]), x = b < 0 ? R(-b + 1, -b + 9) : R(1, 9), c = a * (x + b);
      var Lb = { lb: a, lr: a * b, rb2: 0, rr: c };
      return { kind: 'pad', n: x, max: 2, neg: true, sceneHtml: okCt(Lb) ? CT(Lb, BR(a, b) + ' = ' + c + ': ' + a + ' boxes, ' + a * b + ' rolls') : null, say: 'Solve. What is x?', show: Bs(BR(a, b) + ' = ' + c), short: BR(a, b) + '=' + c,
        why: 'Share: ' + LIN(a, a * b) + ' = ' + c + '. ' + X(a) + ' = ' + (c - a * b) + '. x = <b>' + x + '</b>.' }; },
    /* x on both sides (neg: the answer is below zero) */
    both: function (neg) { var a = R(3, 7), c = R(1, a - 1), b = R(1, 9), x = neg ? R(-5, -1) : R(2, 9), d = (a - c) * x + b;
      return { kind: 'pad', n: x, max: 2, neg: true, say: 'Solve. What is x?', show: Bs(LIN(a, b) + ' = ' + LIN(c, d)), short: LIN(a, b) + '=' + LIN(c, d),
        why: 'Take ' + X(c) + ' from both: ' + LIN(a - c, b) + ' = ' + sg(d) + '. ' + X(a - c) + ' = ' + sg(d - b) + '. x = <b>' + sg(x) + '</b>.' }; },
    /* brackets and x on both sides */
    brk2: function () { var a = R(3, 6), b = R(1, 6), c = R(1, a - 1), x = R(2, 9), d = a * (x + b) - c * x;
      return { kind: 'pad', n: x, max: 2, neg: true, say: 'Solve. What is x?', show: Bs(BR(a, b) + ' = ' + LIN(c, d)), short: BR(a, b) + '=' + LIN(c, d),
        why: 'Share: ' + LIN(a, a * b) + '. Take ' + X(c) + ': ' + LIN(a - c, a * b) + ' = ' + d + '. ' + X(a - c) + ' = ' + (d - a * b) + '. x = <b>' + x + '</b>.' }; },
    /* which is the same as the brackets? */
    expand: function () { var a = R(2, 6), b = R(1, 9) * PV.pick([1, -1]);
      return G4.shuf({ kind: 'pick', say: 'Which is the same?', show: Bs(BR(a, b)), opts: [LIN(a, a * b), LIN(a, b), LIN(1, a * b)], right: 0, n: LIN(a, a * b), short: 'share ' + BR(a, b),
        why: a + ' times x, and ' + a + ' times ' + sg(b) + ': <b>' + LIN(a, a * b) + '</b>.' }); },
    /* one answer, no answer, or every number */
    count: function (t) { var a = R(2, 5), b = R(1, 6), k = t === undefined ? R(0, 2) : t, c = a, d = a * b, w;
      if (k === 0) { c = a + PV.pick([-1, 1]); d = R(1, 20); w = 'Share: ' + LIN(a, a * b) + ' = ' + LIN(c, d) + '. The x parts are not the same: <b>one answer</b>.'; }
      else if (k === 1) { d = a * b + PV.pick([-3, -2, -1, 1, 2, 3]); w = 'Share: ' + LIN(a, a * b) + ' = ' + LIN(a, d) + '. Take ' + X(a) + ': ' + a * b + ' = ' + sg(d) + '. Never! <b>No answer</b>.'; }
      else w = 'Share: ' + LIN(a, a * b) + '. Both sides are the same: <b>every number works</b>.';
      var o = ['One answer', 'No answer', 'Every number works'], Lc = { lb: a, lr: a * b, rb2: c, rr: d };
      return G4.shuf({ kind: 'pick', sceneHtml: okCt(Lc) ? CT(Lc, BR(a, b) + ' = ' + LIN(c, d)) : null, say: 'How many answers?', show: Bs(BR(a, b) + ' = ' + LIN(c, d)), opts: [o[k]].concat(o.filter(function (s, i) { return i !== k; })), right: 0, n: o[k],
        short: 'how many ' + BR(a, b) + '=' + LIN(c, d), why: w }); },
    /* the boxes of challah */
    story: function () { var m = R(3, 5), k = R(1, m - 1), x = R(3, 12), e = R(1, 9), f = (m - k) * x + e;
      return { kind: 'pad', n: x, max: 2, say: 'How many challos in a box?', show: tell('Shmuli has ' + m + ' boxes and ' + e + (e === 1 ? ' more challah. ' : ' more challos. ') + 'Eli has ' + k + (k === 1 ? ' box' : ' boxes') + ' and ' + f + ' more. They have the same. Each box holds the same.'),
        short: 'boxes ' + m + ',' + e + ',' + k + ',' + f, why: LIN(m, e) + ' = ' + LIN(k, f) + '. ' + X(m - k) + ' = ' + (f - e) + '. x = <b>' + x + '</b>.' }; }
  };
  /* ---- BOTH SIDES ON THE COUNTER (L68-REST 2026-12-22, check S1; the two-sides act of g7-math eq8, now with x on both sides).
     A closed bakery box with an "x" sticker holds x rolls. Left and right hold the same number of rolls in all. He chooses the moves:
     take a box from both sides, take a roll from both, then share into rows, until each row has one box on the left: one row on
     the right is x. The smaller x part goes first, exactly as on paper; the numbers stay positive and small enough to see. ---- */
  var ASP = 450 / 800, ROLL = '/pics/g4-bake-roll-top.webp', BOXP = '/pics/g4-bake-box-top.webp';
  var $1 = function (q) { return document.querySelector(q); };
  var img = function (src, x, y, w, ex) { return '<img src="' + src + '" alt="" style="position:absolute;left:' + (x - w / 2) + '%;top:' + (y - w / 2 / ASP) + '%;width:' + w + '%;pointer-events:none' + (ex || '') + '">'; };
  var bx = function (x, y, w) { return img(BOXP, x, y, w, ';filter:drop-shadow(0 4px 5px rgba(60,30,0,.55)) saturate(1.6)') + '<div class="pv-nbox" style="left:' + x + '%;top:' + (y + w / ASP * .34) + '%;font-size:clamp(10px,1.4vw,17px);background:rgba(255,248,230,.88)">x</div>'; };   /* M8-FIX2 (REV-M8): a small x tag on the front of the box, so the box itself shows */
  /* one side: its boxes on top (in g rows when it is the box side), its rolls below (in g rows when it is the roll side) */
  var side = function (x0, nb, nr, g, rowsOn) { var h = '', i, W = 44, per, bw, rw, cols, rows, gy = 70 / g;
    if (rowsOn === 'b' && g > 1) { per = Math.ceil(nb / g); bw = Math.min(9, W / Math.max(per, 1), gy * ASP * .8);
      for (i = 0; i < nb; i++) h += bx(x0 + 3 + bw * (i % per + .5), 8 + gy * (Math.floor(i / per) + .5), bw); }
    else { bw = Math.min(9, W / Math.max(nb, 1)); for (i = 0; i < nb; i++) h += bx(x0 + 3 + bw * (i + .5), 14, bw); }
    if (rowsOn === 'r' && g > 1) { cols = Math.ceil(nr / g); rw = Math.min(5, W / Math.max(cols, 1), gy * ASP * .9);
      for (i = 0; i < nr; i++) h += img(ROLL, x0 + 3 + rw * (i % cols + .5), 8 + gy * (Math.floor(i / cols) + .5), rw * .92); }
    else { cols = 8; rw = Math.min(5, W / cols); var top = nb ? 30 : 10;
      for (i = 0; i < nr; i++) h += img(ROLL, x0 + 3 + rw * (i % cols + .5), top + (rw / ASP) * (Math.floor(i / cols) + .5), rw * .92); }
    return h; };
  var html2 = function (L, note, g) { var h = '<div style="position:absolute;left:2%;top:3%;width:46%;height:80%;border-radius:16px;background:rgba(255,250,235,.96);pointer-events:none"></div>' +
      '<div style="position:absolute;left:52%;top:3%;width:46%;height:80%;border-radius:16px;background:rgba(255,250,235,.96);pointer-events:none"></div><div class="pv-eqs" style="left:50%;top:43%">=</div>';
    var rowsNow = g > 1 && !L.rb2 && !L.lr;   /* rows only make sense once the boxes are on one side and the rolls on the other */
    h += side(2, L.lb, L.lr, g, rowsNow ? 'b' : '') + side(52, L.rb2, L.rr, g, rowsNow ? 'r' : '');
    if (rowsNow) for (var i = 1; i < g; i++) h += '<div style="position:absolute;left:3%;width:94%;top:' + (8 + 70 / g * i) + '%;border-top:3px dashed #b5541c;pointer-events:none"></div>';
    h += '<div class="pv-vlab big" style="left:50%;top:91%">' + note + '</div>';
    return h; };
  var draw2 = function (L, note, g) { var el = $1('#pvspots'); if (el) el.innerHTML = html2(L, note, g); };
  /* FIX-M8-SCENE 2026-12-23 (LOOK-M8 15:05: "the photo sits unchanged beside the equation on all screens except the 3 counter
     screens"): every teaching step and every bracket / how-many question is laid out on the counter too. L = { lb, lr, rb2, rr }. */
  var CT = function (L, note, g) { return function () { return html2(L, note, g || 1); }; };
  var okCt = function (L) { return L.lb >= 0 && L.lr >= 0 && L.rb2 >= 0 && L.rr >= 0 && L.lr <= 32 && L.rr <= 32; };   /* only what fits and can be seen */
  var watch = function (f, n) { var box = null, t0 = Date.now(), tick = function () { var w = document.getElementById('wkb') || document.querySelector('.steps');
      if (!box) { if (!w) { if (Date.now() - t0 < 3000) setTimeout(tick, 60); return; } box = w; }
      if (!document.body.contains(box)) return; var on = document.querySelectorAll('.steps li.on').length; f(on); if (on < n) setTimeout(tick, 120); };
    tick(); };
  /* G4.worked with the counter for each step: st = [[L, note, rows], ...] */
  var wk = function (sc, title, body, notes, end, st) { G4.worked(sc, title, body, notes, end); var last = -1;
    watch(function (on) { on--; if (on !== last && on >= 0) { last = on; var o = st[Math.min(on, st.length - 1)]; draw2(o[0], o[1], o[2] || 1); } }, notes.length); };
  var eqTxt = function (L) { return (L.lb ? LIN(L.lb, L.lr) : String(L.lr)) + ' = ' + (L.rb2 ? LIN(L.rb2, L.rr) : String(L.rr)); };
  /* the act: a boxes and b rolls = c boxes and d rolls (a > c, d > b, (a − c)x = d − b). o: { a, b, c, d, x, eq, say, show, short, why } */
  var sidesAct = function (o) {
    var it = { kind: 'sides2', act: true, drawn: 1, ans: o.x, n: 'x = ' + o.x, say: o.say, show: o.show, short: o.short, pay: 'x = ' + o.x + '!', why: o.why };
    it.draw = function (sc, head, finish, quiet) { var L = { lb: o.a, lr: o.b, rb2: o.c, rr: o.d }, g = 1, typed = '', took = [0, 0], moved = false;
      /* LOOK-M8 (2026-12-23): in the check (quiet) the hint goes and the line starts as the equation he was given; he does the tidying */
      PV.show(sc, head + STAGE.say(it.say) + (quiet && o.hint ? '' : it.show) + '<div class="runline" id="rl"></div><div class="hopbtns" id="ebt"><button class="trade" id="sxb">Take a box from both</button><button class="trade" id="sxr">Take a roll from both</button>' +
        '<button class="trade" id="sxm">More rows</button><button class="trade" id="sxf">Fewer rows</button><button class="trade" id="sxk">Each box is alone</button></div>'); if ($1('#pvsc')) $1('#pvsc').classList.add('asking');
      var alone = function () { return !L.rb2 && !L.lr && g === L.lb; };
      var show = function () { var e = quiet && !moved && o.eq ? o.eq : eqTxt(L);
        draw2(L, alone() ? 'In each row: x = ?' : g > 1 ? g + ' rows: ' + e : e, g);
        $1('#rl').textContent = typed ? 'x = ' + typed : alone() ? 'x = ?' : (took[0] || took[1] ? 'Taken from both: ' + took[0] + (took[0] === 1 ? ' box' : ' boxes') + ', ' + took[1] + (took[1] === 1 ? ' roll. ' : ' rolls. ') : '') + e; };
      $1('#sxb').onclick = function () { if (!L.lb || !L.rb2) { PV.info('One side has no box left.'); return; } L.lb--; L.rb2--; took[0]++; moved = true; STAGE.tone([[400 + L.lb * 40, .05, .08, 'sine']]); show(); };
      $1('#sxr').onclick = function () { if (!L.lr || !L.rr) { PV.info('One side has no roll left.'); return; } L.lr--; L.rr--; took[1]++; moved = true; STAGE.tone([[440 + L.rr * 10, .05, .08, 'sine']]); show(); };
      $1('#sxm').onclick = function () { if (g < 6) { g++; moved = true; show(); } };
      $1('#sxf').onclick = function () { if (g > 1) { g--; show(); } };
      $1('#sxk').onclick = function () {
        if (!alone()) { PV.info(L.rb2 ? 'Not yet. There are boxes on the right. Take a box from both.' : L.lr ? 'Not yet. There are rolls on the left. Take a roll from both.' : 'Not yet. Make one row for each box.'); return; }   /* fresh review: an early tap is a nudge, not a wrong answer */
        var keys = ''; for (var d = 1; d <= 10; d++) keys += '<button class="trade pv-key" data-ek="' + (d % 10) + '">' + (d % 10) + '</button>';
        STAGE.speak('Each box is alone. How many is x?');
        $1('#ebt').innerHTML = keys + '<button class="trade pv-key" id="ekb">⌫</button><button class="trade" id="ekk">Check</button>';
        document.querySelectorAll('[data-ek]').forEach(function (k) { k.onclick = function () { if (typed.length < 2) { typed += k.dataset.ek; show(); } }; });
        $1('#ekb').onclick = function () { typed = typed.slice(0, -1); show(); };
        $1('#ekk').onclick = function () { if (!typed) { PV.info('Count one row. Type x.'); return; } var v = +typed;
          finish(v === o.x, 'x = ' + v, $1('#ekk'), v === o.x ? it.why : v + ' is not it. Count one row. ' + it.why); }; };
      show(); };
    it.auto = function (wrong) { var i; for (i = 0; i < o.c; i++) $1('#sxb').click(); for (i = 0; i < o.b; i++) $1('#sxr').click();
      for (i = 1; i < o.a - o.c; i++) $1('#sxm').click(); $1('#sxk').click();
      if (wrong) { $1('[data-ek="' + ((o.x + 1) % 10) + '"]').click(); $1('#ekk').click(); return; }
      String(o.x).split('').forEach(function (d) { $1('[data-ek="' + d + '"]').click(); }); $1('#ekk').click(); };
    return it; };
  var A = {
    /* x on both sides */
    both: function () { var a, c, x, b, d; for (;;) { a = R(2, 5); c = R(1, a - 1); x = R(2, 6); b = R(0, 6); d = (a - c) * x + b; if (d <= 24) break; }
      var eq = LIN(a, b) + ' = ' + LIN(c, d);
      return sidesAct({ a: a, b: b, c: c, d: d, x: x, eq: eq, hint: true, say: 'Solve ' + eq + '. Get each box alone.', show: tell('Take the smaller x part first.'), short: 'counter ' + eq,
        why: 'Take ' + X(c) + ' from both: ' + LIN(a - c, b) + ' = ' + d + '. ' + (b ? 'Take ' + b + ': ' + X(a - c) + ' = ' + (d - b) + '. ' : '') + (a - c > 1 ? 'Share into ' + (a - c) + ' rows: ' : '') + 'x = <b>' + x + '</b>.' }); },
    /* like terms on one side: the boxes go together */
    like: function () { var a, c, x, b, d; for (;;) { a = R(1, 3); c = R(1, 3); x = R(2, 6); b = R(1, 6); d = (a + c) * x + b; if (d <= 26) break; }
      var eq = X(a) + ' + ' + b + ' + ' + X(c) + ' = ' + d;
      return sidesAct({ a: a + c, b: b, c: 0, d: d, x: x, eq: eq, hint: true, say: 'Solve ' + eq + '.', show: tell(X(a) + ' and ' + X(c) + ' are ' + (a + c) + ' boxes together.'), short: 'counter like ' + eq,
        why: X(a) + ' + ' + X(c) + ' = ' + X(a + c) + '. Take ' + b + ' from both: ' + X(a + c) + ' = ' + (d - b) + '. Share into ' + (a + c) + ' rows: x = <b>' + x + '</b>.' }); },
    /* brackets, then x on both sides: the sharing is shown, then he works the counter */
    brk2: function () { var a, b, c, x, d; for (;;) { a = R(2, 4); b = R(1, 3); c = R(1, a - 1); x = R(2, 6); d = a * (x + b) - c * x; if (d <= 26) break; }
      var eq = BR(a, b) + ' = ' + LIN(c, d);
      return sidesAct({ a: a, b: a * b, c: c, d: d, x: x, eq: eq, hint: true, say: 'Solve ' + eq + '.', show: tell('Share first: ' + BR(a, b) + ' is ' + a + ' boxes and ' + a * b + ' rolls.'), short: 'counter ' + eq,
        why: 'Share: ' + LIN(a, a * b) + '. Take ' + X(c) + ' from both: ' + LIN(a - c, a * b) + ' = ' + d + '. Take ' + a * b + ': ' + X(a - c) + ' = ' + (d - a * b) + '. x = <b>' + x + '</b>.' }); },
    /* the boxes of challah rolls */
    story: function () { var m, k, x, e, f; for (;;) { m = R(3, 5); k = R(1, m - 1); x = R(2, 6); e = R(1, 6); f = (m - k) * x + e; if (f <= 24) break; }
      return sidesAct({ a: m, b: e, c: k, d: f, x: x, say: 'How many rolls in a box?', show: tell('Shmuli: ' + m + ' boxes and ' + e + ' rolls. Eli: ' + k + (k === 1 ? ' box' : ' boxes') + ' and ' + f + ' rolls. The same in all.'),
        short: 'counter boxes ' + m + ',' + e + ',' + k + ',' + f, why: LIN(m, e) + ' = ' + LIN(k, f) + '. Take ' + X(k) + ' from both, then ' + e + ': ' + X(m - k) + ' = ' + (f - e) + '. x = <b>' + x + '</b>.' }); }
  };
  /* kinds from a bag: every three draws hold one, none and every once, in a new order (MISTAKES 3d) */
  var bagK = [], kb = function () { if (!bagK.length) bagK = [0, 1, 2].sort(function () { return Math.random() - .5; }); return bagK.pop(); };
  /* M8-FIX2 (TEACH-PRACTICE-DEEPEN 1b): The Sky Bridges follows, so a short try of 6 (3 on the counter), then the check */
  var LEVELS = [
    { name: 'Level 1: tidy, then solve', n: 2, gen: function (k) { return [A.like, I.brk][k](); } },
    { name: 'Level 2: x on both sides', n: 2, gen: function (k) { return [A.both, A.brk2][k](); } },
    { name: 'Level 3: one, none or every', n: 2, gen: function (k) { return [function () { return I.count(kb()); }, A.story][k](); } }
  ];
  var checkSet = function () { return [A.like(), I.brk(), A.both(), A.brk2(), I.count(), A.story()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The challah boxes', run: function (sc) {
    PV.show(sc, STAGE.say('Friday in the <em>bakery</em>!') + '<div class="scene"><div style="position:relative"><img src="' + PIC.scene + '" alt="' + PIC.alt + '">' + html2({ lb: 3, lr: 4, rb2: 1, rr: 10 }, 'Shmuli = Eli', 1) + '</div><div class="side">' +
      '<p>Shmuli packs 3 boxes of challah and 4 more.</p><p>Eli packs 1 box and 10 more.</p><p>They have the same number.</p><p>Each box holds the same. How many in a box?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The challah boxes', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, sceneHtml: CT({ lb: 3, lr: 4, rb2: 1, rr: 10 }, '3x + 4 = x + 10'), say: 'How many challos in a box?', show: Bs('3x + 4 = x + 10'), opts: ['3', '7', '14'], right: 0, n: '3',
      why: 'Try 3: 3 × 3 + 4 = 13, and 3 + 10 = 13. The same: <b>3</b>.', pay: '3 in a box!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, neg: true, say: 'Warm-up! Solve. What is n?', show: Bs('4n + 1 = n + 13'), short: '4n + 1 = n + 13', why: 'Take n: 3n + 1 = 13. 3n = 12. n = <b>4</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 24, max: 2, say: 'Warm-up! Share it out.', show: Bs('3 × (5 + 3) = ' + Q), short: '3 × (5 + 3)', why: '3 × 5 = 15. 3 × 3 = 9. 15 + 9 = <b>24</b>.' }, 'learn', PV.go);
  } });
  /* M8-FIX2 (TEACH-PRACTICE-DEEPEN 1b): each way is shown, then done together at once, on the scene where it can be */
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: like terms', run: function (sc) {
    wk(sc, 'Put the <em>x parts</em> together first.', [Bs('4x + 3 + 2x = 15'), Bs('6x + 3 = 15'), Bs('6x = 12. x = 2')],
      ['There are two x parts on one side.', '4x and 2x make 6x.', 'Take 3, then divide by 6.'], 'Like terms go together first.',
      [[{ lb: 6, lr: 3, rb2: 0, rr: 15 }, '4 boxes + 3 rolls + 2 boxes = 15 rolls'], [{ lb: 6, lr: 3, rb2: 0, rr: 15 }, '6x + 3 = 15'], [{ lb: 6, lr: 0, rb2: 0, rr: 12 }, 'In each row: x = 2', 6]]);
  } });
  S.push({ id: 'weL', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put the x parts together. Then take, then divide.', false]; PV.ask(sc, A.like(), 'learn', PV.go); } });   /* FIX-M8-SCENE: on the counter */
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: brackets', run: function (sc) {
    wk(sc, 'Brackets? <em>Share</em> the number in.', [Bs('3(x + 4) = 27'), Bs('3x + 12 = 27'), Bs('3x = 15. x = 5')],
      ['3 times the whole bracket.', '3 times x, and 3 times 4.', 'Take 12, then divide by 3.'], 'Share with every part in the brackets.',
      [[{ lb: 3, lr: 12, rb2: 0, rr: 27 }, '3 × (1 box + 4 rolls) = 27 rolls'], [{ lb: 3, lr: 12, rb2: 0, rr: 27 }, '3x + 12 = 27'], [{ lb: 3, lr: 0, rb2: 0, rr: 15 }, 'In each row: x = 5', 3]]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Share with every part.', true];
    PV.ask(sc, { kind: 'who', say: '3(x + 2) = 18. What is x?', show: Bs('3(x + 2) = 18'), sceneHtml: CT({ lb: 3, lr: 6, rb2: 0, rr: 18 }, '3(x + 2) = 18'),
      opts: [{ name: 'Avrumi', say: 'It is 6. 18 ÷ 3 = 6.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'It is 12. 18 − 6 = 12.', pic: PIC.binyamin }, { name: 'Yehuda', say: 'It is 4. 3x + 6 = 18, so 3x = 12.', pic: PIC.yehuda }], right: 2,
      why: 'Share: 3x + 6 = 18. Take 6: 3x = 12. Divide by 3: <b>x = 4</b>.', pay: 'Yehuda is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Share first. Then take and divide.', true]; PV.ask(sc, I.brk(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: x on both sides', run: function (sc) {
    wk(sc, 'x on both sides? <em>Take the smaller</em>.', [Bs('5x + 2 = 2x + 14'), Bs('3x + 2 = 14'), Bs('3x = 12. x = 4')],
      ['Both sides have x.', 'Take 2x from both sides.', 'Take 2, then divide by 3.'], 'Take the smaller x part from both sides.',
      [[{ lb: 5, lr: 2, rb2: 2, rr: 14 }, '5x + 2 = 2x + 14'], [{ lb: 3, lr: 2, rb2: 0, rr: 14 }, '3x + 2 = 14'], [{ lb: 3, lr: 0, rb2: 0, rr: 12 }, 'In each row: x = 4', 3]]);
  } });
  S.push({ id: 'teach6', sec: 'learn', label: 'Learn: the counter', run: function (sc) {
    var st = [[{ lb: 3, lr: 2, rb2: 1, rr: 8 }, 1, '3x + 2 = x + 8', 'A box with x holds x rolls. Both sides hold the same.'],
      [{ lb: 2, lr: 2, rb2: 0, rr: 8 }, 1, '2x + 2 = 8', 'Take a box from both sides: 2x + 2 = 8.'],
      [{ lb: 2, lr: 0, rb2: 0, rr: 6 }, 1, '2x = 6', 'Take 2 rolls from both sides: 2x = 6.'],
      [{ lb: 2, lr: 0, rb2: 0, rr: 6 }, 2, 'In each row: x = 3', 'Make 2 rows, one box in each. One row has 3 rolls: x = 3.']], k = 0;
    PV.show(sc, STAGE.say('Solve it on the <em>counter</em>.') + '<ol class="demo" id="dmo"></ol>');
    draw2(st[0][0], st[0][2], 1);
    var step = function () { if (k >= st.length) { PV.next('Next', function () { PV.go(); }); return; } var o = st[k++]; draw2(o[0], o[2], o[1]);
      $1('#dmo').insertAdjacentHTML('beforeend', '<li>' + o[3] + '</li>'); STAGE.speak(o[3]); setTimeout(step, 1800); };
    PV.next('Show me', function () { $1('#nav').innerHTML = ''; step(); });
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together: the counter', run: function (sc) { PV.nextHint = ['Boxes from both first. Then rolls. Then one row for each box.', true]; PV.ask(sc, A.both(), 'learn', PV.go); } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: no answer', run: function (sc) {
    wk(sc, 'Sometimes there is <em>no answer</em>.', [Bs('2(x + 3) = 2x + 5'), Bs('2x + 6 = 2x + 5'), Bs('6 = 5? Never!')],
      ['Share the 2 first.', 'Take 2x from both sides.', '6 is never 5. No number works.'], 'The x parts go and the numbers differ: no answer.',
      [[{ lb: 2, lr: 6, rb2: 2, rr: 5 }, '2x + 6 = 2x + 5'], [{ lb: 0, lr: 6, rb2: 0, rr: 5 }, '6 rolls = 5 rolls? Never!']]);
  } });
  S.push({ id: 'weN', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Share. Take the x parts away. Is it true?', true]; PV.ask(sc, I.count(1), 'learn', PV.go); } });   /* M8-FIX2 rev1: a Together between no answer and every number */
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: every number', run: function (sc) {
    wk(sc, 'Sometimes <em>every number</em> works.', [Bs('2(x + 3) = 2x + 6'), Bs('2x + 6 = 2x + 6'), Bs('6 = 6. Always!')],
      ['Share the 2 first.', 'Both sides are the same.', 'Any x works. Try x = 10: 26 = 26.'], 'Both sides the same: every number works.',
      [[{ lb: 2, lr: 6, rb2: 2, rr: 6 }, '2x + 6 = 2x + 6'], [{ lb: 2, lr: 6, rb2: 2, rr: 6 }, 'The two sides match'], [{ lb: 0, lr: 6, rb2: 0, rr: 6 }, '6 rolls = 6 rolls. Always!']]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Share. Do the x parts go?', true]; PV.ask(sc, I.count(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Try it', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* no big moment, What went wrong or mixed review: the Sky Bridges does the practice, the mistakes and the mixing (1b) */
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Tidy each side. Then get <em>x</em> alone.', pic: PIC.scene, alt: PIC.alt, title: 'Your bakery orders', home: 'Make up an equation with brackets. Solve it.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.ALG.L09.03' }, shufPicks: true, id: 'g8-solve9', skill: 'I can solve multi-step equations, and spot no answer or every answer.', builds: 'Level 7: n on both sides', grower: { label: 'Challos', slots: 40 }, screens: S }); });
})();
