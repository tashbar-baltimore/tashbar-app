/* v2/app/g5-math/expr6.js: Grade 5 Math, write and read expressions (MATH.OPS.L06.07 on the map; 5.OA.A.2).
   I can write words as an expression, and read one without working it out. Builds on g5-math ord6 (the order of operations).
   Story: Friday morning at the bakery: orders come in as words; he writes each one short, with ( ) where the words keep a sum together,
   reads expressions back as words, and tells how two compare without working them out ("3 × (1,250 + 875) is 3 times as big as 1,250 + 875").
   Big moment: five Friday orders: pick the expression, then work it out (order 4: compare to order 1 without working it out, then find it).
   Kinds: pick, expr (pv.js), pad, who. Shared pieces: ../g4-math/g4.js. Part two: The Builders' Yard (level to come: "Coming soon"). */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big, X = PV.X, T = PV.xtxt, V = PV.xval;
  var PIC = { scene: '/pics/core-c45-p-bakery.webp', alt: 'Friday morning in a kosher bakery', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var RULE = 'The order: ( ) first. Then × and ÷, from the left. Then + and −, from the left.';
  var ex = function (t, say, why) { return { kind: 'expr', on: [5, 62, 95, 95], t: t, n: V(t), say: say || 'Work it out. Tap the sign to do first.', short: T(t), why: why || T(t) + ' = <b>' + F(V(t)) + '</b>.', whyFirst: RULE }; };
  var lab = function (w) { return '<span style="font-size:.55em;color:#7a6a55">' + w + ': </span>'; };
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  /* one order in words: [words, expression, why, [decoy expression, its words] x2]. Every decoy uses the same numbers and is never the same text as the right one. */
  var FORMS = [
    function () { var a = R(3, 15), b = R(2, 12); return ['twice the sum of ' + a + ' and ' + b, X('×', 2, X('+', a, b, 1)), 'Twice means 2 ×. The ( ) keep the sum together.',
      [[X('+', X('×', 2, a, 1), b), 'twice ' + a + ', then add ' + b], [X('×', X('+', 2, a, 1), b), 'add 2 and ' + a + ', then times ' + b]]]; },
    function () { var c = R(3, 6), b = R(2, 9), a = b + R(3, 12); return [c + ' times the difference of ' + a + ' and ' + b, X('×', c, X('−', a, b, 1)), 'The difference is ' + a + ' − ' + b + '. The ( ) keep it together.',
      [[X('−', X('×', c, a, 1), b), c + ' times ' + a + ', then take away ' + b], [X('+', c, X('−', a, b, 1)), c + ' more than the difference of ' + a + ' and ' + b]]]; },
    function () { var a = R(3, 15), b = R(2, 12), c = R(2, 6); return ['add ' + a + ' and ' + b + ', then multiply by ' + c, X('×', X('+', a, b, 1), c), 'The adding comes first, so it goes in ( ).',
      [[X('+', a, X('×', b, c, 1)), 'add ' + a + ' to the product of ' + b + ' and ' + c], [X('+', X('×', a, c, 1), b), 'multiply ' + a + ' by ' + c + ', then add ' + b]]]; },
    function () { var a = R(4, 12), b = R(3, 9), c = R(2, Math.min(a, b) - 1); return ['multiply ' + a + ' by ' + b + ', then subtract ' + c, X('−', X('×', a, b, 1), c), 'Multiply first, then take away.',
      [[X('×', a, X('−', b, c, 1)), a + ' times the difference of ' + b + ' and ' + c], [X('×', X('−', a, c, 1), b), 'subtract ' + c + ' from ' + a + ', then multiply by ' + b]]]; },
    function () { var a = R(3, 9), b = R(3, 9), c = R(2, 15); return [c + ' more than the product of ' + a + ' and ' + b, X('+', X('×', a, b, 1), c), 'The product is ' + a + ' × ' + b + '. Then add ' + c + '.',
      [[X('×', a, X('+', b, c, 1)), a + ' times the sum of ' + b + ' and ' + c], [X('×', X('+', c, a, 1), b), 'add ' + c + ' and ' + a + ', then multiply by ' + b]]]; },
    function () { var a = 2 * R(3, 15), b = 2 * R(2, 12); return ['half of the sum of ' + a + ' and ' + b, X('÷', X('+', a, b, 1), 2), 'Half means ÷ 2. The ( ) keep the sum together.',
      [[X('+', a, X('÷', b, 2, 1)), a + ' plus half of ' + b], [X('+', X('÷', a, 2, 1), b), 'half of ' + a + ', plus ' + b]]]; }
  ];
  /* ---- ON THE ORDER SLIP (L68-REST 2026-12-22, check S1): the order slip lies on the bakery table in the scene. Words to an expression:
     he builds it from number, sign and ( ) tiles onto the slip (one extra sign tile is not used); any order that means the same is
     right (2 × (5 + 7) or (5 + 7) × 2). Reading without working it out: the sum is one bakery box; he makes the top from boxes
     (3 times the sum is 3 boxes; 5 more is one box and 5 rolls; half is half a box). A first-try right answer adds a challah. ---- */
  var $1 = function (q) { return document.querySelector(q); }, $$1 = function (q) { return [].slice.call(document.querySelectorAll(q)); };
  /* a screen with no scene (the big moment, the mixed review): the act brings the scene picture into the card and draws on it */
  var inl = function (sc) { if (document.querySelector('#pvspots')) return; var d = document.createElement('div'); d.id = 'pvspots';
    d.style.cssText = 'position:relative;width:min(100%,440px);aspect-ratio:1100/620;margin:6px auto;border-radius:14px;overflow:hidden;background:url(' + PIC.scene + ') center/cover';
    var say = document.querySelector('.st-cmd'); if (say && say.parentNode) say.parentNode.insertBefore(d, say.nextSibling); };
  var BOXP = '/pics/g4-bake-box-top.webp', ROLL = '/pics/g4-bake-roll-top.webp';
  var slip = function (inner) { var el = $1('#pvspots'); if (!el) return; el.innerHTML = '<div style="position:absolute;left:3%;top:60%;width:94%;height:37%;container-type:size;background:rgba(255,252,240,.95);border:2px solid #b5541c;border-radius:12px;box-shadow:0 4px 12px rgba(0,0,0,.4);pointer-events:none">' + inner + '</div>'; };
  var tok = function (t) { return t.match(/\(|\)|\[|\]|[×÷+−]|[\d,]+/g); };
  var val = function (ts) { var js = ts.map(function (t) { return t === '×' ? '*' : t === '÷' ? '/' : t === '−' ? '-' : t === '[' ? '(' : t === ']' ? ')' : t.replace(/,/g, ''); }).join(' ');
    if (!/^[\d\s()+\-*\/]+$/.test(js)) return NaN; try { return Function('return (' + js + ')')(); } catch (e) { return NaN; } };
  /* the slip says the same thing only when its tree is the same (fresh review 2026-12-22): + and × may swap their parts, nothing else; brackets must pair */
  var canon = function (ts) { var i = 0, ops = { '+': 1, '−': 1, '×': 2, '÷': 2 };
    var atom = function () { var t = ts[i++]; if (t === '(' || t === '[') { var e = expr(0), c = ts[i++]; if (c !== (t === '(' ? ')' : ']')) throw 0; return e; }
      if (t == null || !/\d/.test(t)) throw 0; return String(+t.replace(/,/g, '')); };
    var expr = function (mp) { var a = atom(); while (i < ts.length && ops[ts[i]] >= mp) { var o = ts[i++]; a = [o, a, expr(ops[o] + 1)]; } return a; };
    var flat = function (n, o) { return typeof n === 'string' || n[0] !== o ? [n] : flat(n[1], o).concat(flat(n[2], o)); };
    var str = function (n) { if (typeof n === 'string') return n; var o = n[0];
      if (o === '+' || o === '×') return o + '{' + flat(n, o).map(str).sort().join(',') + '}'; return o + '(' + str(n[1]) + ',' + str(n[2]) + ')'; };
    try { var t = expr(1); if (i !== ts.length) return null; return str(t); } catch (e) { return null; } };
  var writeAct = function (f, say) { var right = T(f[1]), want = tok(right), signs = ['+', '−', '×', '÷'].filter(function (x) { return want.indexOf(x) < 0; }), decoy = signs.length ? PV.pick(signs) : '+';
    var tiles = want.concat([decoy]).map(function (t, i) { return { t: t, i: i }; }).sort(function () { return Math.random() - .5; });
    var it = { kind: 'slip', act: true, drawn: 1, n: right, say: say || 'Build it on the order slip.', show: B(cap(f[0]) + '.'), short: f[0], why: f[2] + ' <b>' + right + '</b>.' };
    it.draw = function (sc, head, finish) { var put = [];
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="hopbtns" id="ttb">' + tiles.map(function (x, j) { return '<button class="trade pv-key" data-tt="' + j + '">' + x.t + '</button>'; }).join('') +
        '<button class="trade pv-key" id="ttx" aria-label="erase">⌫</button><button class="trade" id="ttk">Check</button></div>'); if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); inl(sc);
      var draw = function () { var boxes = ''; for (var i = 0; i < want.length; i++) boxes += '<div data-ts="' + i + '" style="flex:1 1 0;min-width:0;display:grid;place-items:center;height:46cqh;border-radius:1.5cqw;border:.6cqw ' + (put[i] != null ? 'solid #b5541c;background:#fff' : 'dashed #c9a06a') + ';font-weight:900;font-size:min(' + Math.min(9, 60 / want.length).toFixed(1) + 'cqw,30cqh);color:#2a1a08;pointer-events:auto;cursor:pointer">' + (put[i] != null ? tiles[put[i]].t : '') + '</div>';
        slip('<div style="position:absolute;left:3cqw;right:3cqw;top:8cqh;text-align:center;font-weight:800;font-size:min(4.4cqw,15cqh);color:#7a4a1c">Order slip</div><div style="position:absolute;left:3cqw;right:3cqw;top:34cqh;display:flex;gap:1cqw">' + boxes + '</div>');
        $$1('[data-tt]').forEach(function (b) { b.disabled = put.indexOf(+b.dataset.tt) >= 0; b.style.opacity = b.disabled ? .3 : 1; });
        $$1('[data-ts]').forEach(function (c) { c.onclick = function () { var i = +c.dataset.ts; if (put[i] == null) return; put.splice(i, 1); draw(); }; }); };
      $$1('[data-tt]').forEach(function (b) { b.onclick = function () { if (put.length >= want.length) { PV.info('The slip is full. Tap a box to take a tile back.'); return; } put.push(+b.dataset.tt); STAGE.tone([[520 + 40 * put.length, .05, .08, 'sine']]); draw(); }; });
      $1('#ttx').onclick = function () { put.pop(); draw(); };
      $1('#ttk').onclick = function () { if (put.length < want.length) { PV.info('Fill every box on the slip.'); return; }
        var ts = put.map(function (j) { return tiles[j].t; }), nums = function (a) { return a.filter(function (x) { return /\d/.test(x); }).sort().join(); };
        var cs = canon(ts), ok = cs !== null && cs === canon(want) && nums(ts) === nums(want) && Math.abs(val(ts) - V(f[1])) < 1e-9, txt = ts.join(' ').replace(/\( /g, '(').replace(/ \)/g, ')');
        finish(ok, txt, $1('#ttk'), ok ? it.why : txt + ' does not tell it. ' + it.why); };
      draw(); };
    it.auto = function (wrong) { var used = [], seq = want.slice(); if (wrong) seq[seq.findIndex(function (x) { return /\d/.test(x); })] = decoy;
      seq.forEach(function (t) { var j = tiles.findIndex(function (x, q) { return x.t === t && used.indexOf(q) < 0; }); used.push(j); $1('[data-tt="' + j + '"]').click(); }); $1('#ttk').click(); };
    return it; };
  /* the top from boxes: f 0-1 k boxes, 2 one box and k rolls, 3 one box less k rolls, 4 half a box */
  var boxAct = function (f, k, top, bare, right) { var goal = f <= 1 ? [k, 0, 0] : f === 2 ? [1, 1, 0] : f === 3 ? [1, -1, 0] : [1, 0, 1];
    var it = { kind: 'boxes', act: true, drawn: 1, n: right, say: 'Do not work it out. Make the top from boxes.', show: '<p class="num" style="text-align:center;font-size:26px;line-height:1.4;margin:4px 0">' + lab('Top') + T(top) + '<br>' + lab('Sum') + bare + ' = one box</p>', short: T(top) + ' and ' + bare };
    var words = function (st) { return st[0] > 1 && !st[1] && !st[2] ? st[0] + ' times the sum' : st[0] === 1 && st[1] > 0 && !st[2] ? k + ' more than the sum' : st[0] === 1 && st[1] < 0 && !st[2] ? k + ' less than the sum' : st[0] === 1 && !st[1] && st[2] ? 'Half the sum' : st[0] === 1 && !st[1] ? 'The sum' : 'not the top'; };
    it.why = (f <= 1 ? 'It is ' + k + ' groups of the same sum' : f === 2 ? 'It is the same sum, plus ' + k : f === 3 ? 'It is the same sum, minus ' + k : 'It is the same sum, cut in 2') + ': <b>' + right.toLowerCase() + '</b>.';
    it.draw = function (sc, head, finish) { var st = [1, 0, 0], kk = f === 4 ? 2 : k;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="hopbtns"><button class="trade" id="tba">Add a box</button><button class="trade" id="tbt">Take a box</button><button class="trade" id="tbr">Add ' + kk + ' rolls</button>' +
        '<button class="trade" id="tbm">Take ' + kk + ' rolls</button><button class="trade" id="tbh">Cut in half</button><button class="trade" id="tbk">Check</button></div>'); if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); inl(sc);
      var draw = function () { var h = '', n = st[0], bw = Math.min(16, 70 / Math.max(n, 1)), i;
        for (i = 0; i < n; i++) h += '<div style="position:absolute;left:' + (4 + bw * i) + 'cqw;top:12cqh;width:' + (bw * .92) + 'cqw;height:62cqh;overflow:hidden"><img src="' + BOXP + '" alt="" style="height:100%;width:auto;' + (st[2] ? 'clip-path:inset(0 50% 0 0);' : '') + 'filter:drop-shadow(0 3px 4px rgba(60,30,0,.55)) saturate(1.6)"></div>' +
          '<div class="pv-vlab" style="left:' + (4 + bw * (i + .46)) + 'cqw;top:82cqh">' + (st[2] ? 'half' : 'sum') + '</div>';
        if (st[1]) for (i = 0; i < Math.min(kk, 9); i++) h += '<img src="' + ROLL + '" alt="" style="position:absolute;left:' + (76 + (i % 3) * 7) + 'cqw;top:' + (10 + Math.floor(i / 3) * 24) + 'cqh;width:6.5cqw;' + (st[1] < 0 ? 'opacity:.35' : '') + '">' + (st[1] < 0 ? '<span style="position:absolute;left:' + (77.5 + (i % 3) * 7) + 'cqw;top:' + (12 + Math.floor(i / 3) * 24) + 'cqh;font-weight:900;font-size:6cqw;color:#c0392b">✕</span>' : '');
        if (st[1]) h += '<div class="pv-vlab" style="left:86cqw;top:86cqh">' + (st[1] > 0 ? '+ ' : '− ') + kk + ' rolls</div>';
        slip(h); };
      $1('#tba').onclick = function () { if (st[0] >= 9) return; st[0]++; STAGE.tone([[440 + 40 * st[0], .05, .08, 'sine']]); draw(); };
      $1('#tbt').onclick = function () { if (st[0] <= 1) { PV.info('One box is the sum.'); return; } st[0]--; draw(); };
      $1('#tbr').onclick = function () { st[1] = st[1] > 0 ? 0 : 1; draw(); };
      $1('#tbm').onclick = function () { st[1] = st[1] < 0 ? 0 : -1; draw(); };
      $1('#tbh').onclick = function () { st[2] = st[2] ? 0 : 1; draw(); };
      $1('#tbk').onclick = function () { var ok = st[0] === goal[0] && st[1] === goal[1] && st[2] === goal[2]; finish(ok, words(st), $1('#tbk'), ok ? it.why : it.why); };
      draw(); };
    it.auto = function (wrong) { var i, nb = wrong ? (goal[0] < 9 ? goal[0] + 1 : goal[0] - 1) : goal[0]; for (i = 1; i < nb; i++) $1('#tba').click();   /* the wrong move is always wrong (9 is the most boxes) */ if (goal[1] > 0) $1('#tbr').click(); if (goal[1] < 0) $1('#tbm').click(); if (goal[2]) $1('#tbh').click(); $1('#tbk').click(); };
    return it; };
  var form = function (k) { var f = FORMS[k == null ? R(0, FORMS.length - 1) : k](); if (T(f[3][0][0]) === T(f[1]) || T(f[3][1][0]) === T(f[1])) return form(k); return f; };
  var I = {
    /* words to an expression */
    write: function (k) { return writeAct(form(k)); },
    /* an expression to words */
    read: function (k) { var f = form(k), right = cap(f[0]);
      return { kind: 'pick', say: 'Which words tell it?', show: B(T(f[1])), opts: [right, cap(f[3][0][1]), cap(f[3][1][1])], right: 0, n: right, short: 'read ' + T(f[1]),
        why: T(f[1]) + ' is <b>' + f[0] + '</b>.' }; },
    /* compare without working it out: one big sum, then ×k, +k, −k or ÷2 */
    cmp: function () { var a = R(1100, 4900), b = R(120, 980), k = R(2, 9), f = R(0, 4), E = X('+', a, b, 1), top, right;
      if (f === 4 && (a + b) % 2) b++;
      if (f === 0) { top = X('×', k, E); right = k + ' times the sum'; }
      else if (f === 1) { top = X('×', E, k); right = k + ' times the sum'; }
      else if (f === 2) { top = X('+', E, k); right = k + ' more than the sum'; }
      else if (f === 3) { top = X('−', E, k); right = k + ' less than the sum'; }
      else { k = 2; top = X('÷', E, 2); right = 'Half the sum'; }
      return boxAct(f, k, top, F(a) + ' + ' + F(b), right); },
    /* which is more? the same sum, times two numbers (or the same number on the other side) */
    cmp2: function () { var a = R(120, 980), b = R(45, 960), k1 = R(2, 9), k2 = R(2, 9), same = R(0, 2) === 0; if (same) k2 = k1; else while (k2 === k1) k2 = R(2, 9);
      var L = X('×', k1, X('+', a, b, 1)), Rt = X('×', X('+', a, b, 1), k2), right = same ? 'Same' : k1 > k2 ? T(L) : T(Rt);
      return { kind: 'pick', say: 'Which is more? Do not work it out.', show: B(T(L) + ' &nbsp; or &nbsp; ' + T(Rt)), opts: [right].concat([T(L), T(Rt), 'Same'].filter(function (x) { return x !== right; })), right: 0, n: right, short: T(L) + ' or ' + T(Rt),
        why: same ? 'Both are ' + k1 + ' groups of the same sum: <b>the same</b>.' : 'The same sum, ' + k1 + ' times and ' + k2 + ' times. ' + Math.max(k1, k2) + ' groups is <b>more</b>.' }; },
  };
  /* wev: the write pick, then the same expression worked out (it.then) */
  I.wev = function (k) { var f = form(k), it = writeAct(f); it.then = ex(f[1], 'Now work out ' + T(f[1]) + '.'); return it; };
  var LEVELS = [
    { name: 'Level 1: words to an expression', n: 4, gen: function (k) { return [I.write, I.read, I.write, I.cmp][k](); } },
    { name: 'Level 2: compare without working it out', n: 4, gen: function (k) { return [I.cmp, I.write, I.cmp2, I.cmp][k](); } },
    { name: 'Level 3: write it and work it out', n: 4, gen: function (k) { return [I.wev, I.cmp2, I.read, I.wev][k](); } }
  ];
  var checkSet = function () { return [I.write(), I.cmp(), I.read(), I.cmp2(), I.wev(), I.cmp()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Friday at the bakery', run: function (sc) {
    PV.show(sc, STAGE.say('Friday at the <em>bakery</em>. Orders come in fast!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The shul wants 4 trays.</p><p>Each tray has 18 rolls and 6 challos.</p><p>How many in all?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Friday at the bakery', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: '4 trays. Each has 18 rolls and 6 challos. How many?', show: B('4 trays of 18 + 6'), opts: ['78', '72', '96'], right: 2, n: '96',
      why: 'One tray: 18 + 6 = 24. Four trays: 4 × 24 = <b>96</b>. We write it 4 × (18 + 6). (78 forgot the challos on 3 trays.)', pay: '96!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = ex(X('+', 5, X('×', 3, 4)), 'Warm-up! No ( ): × goes first.'); it.why = '3 × 4 = 12 first. Then 5 + 12 = <b>17</b>.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = ex(X('×', X('−', 20, 8, 1), 3), 'Warm-up! The ( ) go first.'); it.why = '20 − 8 = 12 first. Then 12 × 3 = <b>36</b>.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: words to signs', run: function (sc) {
    G4.worked(sc, 'Words have <em>signs</em>.', steps(['the sum of 8 and 5', '8 + 5', 'twice the sum of 8 and 5', '2 × (8 + 5)']),
      ['Sum means add. Difference means take away. Product means times.', 'The sum of 8 and 5 is 8 + 5.', 'Twice means 2 times.', 'Twice the sum: put the sum in ( ). 2 × (8 + 5).'], 'The ( ) keep the sum together.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: read it back', run: function (sc) {
    G4.worked(sc, 'Read an expression as <em>words</em>.', steps(['3 × (40 + 7)', '3 × <u>(40 + 7)</u>', '3 times <u>the sum of 40 and 7</u>']),
      ['3 × (40 + 7).', 'Read the ( ) as one thing: the sum of 40 and 7.', 'So it is 3 times the sum of 40 and 7.'], '3 × (40 + 7) is 3 times the sum of 40 and 7.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: compare', run: function (sc) {
    G4.worked(sc, 'Compare <em>without</em> working it out.', steps(['1,250 + 875', '3 × (1,250 + 875)', '3 groups of (1,250 + 875)', '3 times as big']),
      ['Here is a sum. Do not work it out.', 'Now 3 × the same sum.', 'That is 3 groups of the same sum.', 'So it is 3 times as big. No working out!'], '3 × (1,250 + 875) is 3 times as big as 1,250 + 875.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Twice means 2 ×. Keep the sum in ( ).', false];
    var it = I.write(0); it.pay = 'You wrote it!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Look at what is done to the sum.', true];
    PV.ask(sc, { kind: 'who', say: 'Compare the top to the sum. Who\'s right?', show: B(lab('Top') + '4 × (329 + 58)') + B(lab('Sum') + '329 + 58'),
      opts: [{ name: 'Dovid', say: 'It is 4 times as big.', pic: PIC.dovid }, { name: 'Chaim', say: 'It is 4 more.', pic: PIC.chaim }, { name: 'Eli', say: 'It is the same. Same numbers.', pic: PIC.eli }], right: 0,
      why: '4 × the sum is 4 groups of it: <b>4 times as big</b>. 4 more would be (329 + 58) + 4. Eli saw the same numbers, but not the 4 ×.', pay: 'Dovid did not even work it out!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Read the ( ) as one thing.', true]; PV.ask(sc, I.read(2), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is it groups of the sum, or the sum and a bit?', true]; PV.ask(sc, I.cmp(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five Friday orders: the words, the right expression, two wrong ones with the same numbers (pick, then work it out).
     Order 4 is order 1, 5 times over: compare without working it out, then find it from order 1's answer. */
  var ORD = [
    ['The shul: 4 trays. Each has 18 rolls and 6 challos. How many in all?', X('×', 4, X('+', 18, 6, 1)), ['4 × 18 + 6', '(4 + 18) × 6']],
    ['The Levins: 3 dozen rugelach (12 in a dozen) and 10 more. How many?', X('+', X('×', 3, 12, 1), 10), ['3 × (12 + 10)', '(3 + 12) × 10']],
    ['120 cookies go in 8 boxes. Then 2 more go in each box. How many in a box?', X('+', X('÷', 120, 8, 1), 2), ['120 ÷ (8 + 2)', '(120 + 2) ÷ 8']],
    ['The yeshiva: the shul\'s order, 5 times over.', null, null],
    ['50 bags. Abba uses 2 bags for each of 9 orders. How many are left?', X('−', 50, X('×', 2, 9, 1)), ['(50 − 2) × 9', '50 − (2 + 9)']]
  ], oi = 0, ost = 0;
  /* one picture per order (art/CATALOG.md) */
  var OPIC = [['/pics/challah-on-shabbos-tray.webp', 'A big braided challah on a silver tray'], ['/pics/core-math-ops0502-today.webp', 'A grandfather puts rugelach into small boxes'],
    ['/pics/chocolate-chip-cookies.webp', 'A white bowl full of chocolate chip cookies'], [PIC.scene, PIC.alt], ['/pics/bakery-bread-shelves.webp', 'Bakery shelves full of fresh loaves and rolls']];
  S.push({ id: 'big', sec: 'build', label: 'Friday orders', run: function bigRun(sc) {
    var o = ORD[oi], story = '<div class="tstory">' + o[0] + '</div>', hd = G4.bigHead(OPIC[oi][0], OPIC[oi][1], 'Five Friday orders.'); window.__big = { ask: true }; STAGE.item();
    var next = function (slip) { PV.log.product.push({ who: 'Order ' + (oi + 1), slip: slip }); oi++; ost = 0; if (oi < ORD.length) bigRun(sc); else PV.go(); };
    if (!o[1]) {   /* order 4: 5 × [4 × (18 + 6)]: compare first, then find it */
      if (!ost) {
        var pk = { kind: 'pick', say: 'Do not work it out. Compare it to order 1.', show: story + B('5 × [4 × (18 + 6)]'), opts: ['5 times order 1', '5 more than order 1', 'The same as order 1'], right: 0, n: '5 times order 1', short: 'order 4',
          why: 'It is 5 groups of order 1: <b>5 times order 1</b>.' };
        PV.ask(sc, pk, 'learn', function (ok) { if (ok) ost = 1; bigRun(sc); }, hd); return;
      }
      PV.ask(sc, { kind: 'pad', n: 480, max: 5, say: 'Order 1 was 96. So what is order 4?', show: story + B('5 × 96 = <span style="color:#e0452b">?</span>'), short: '5 × 96', why: '5 times order 1: 5 × 96 = <b>480</b>.', pay: '480!' }, 'learn',
        function (ok) { if (!ok) { bigRun(sc); return; } next('5 × [4 × (18 + 6)] = 480'); }, hd); return;
    }
    var v = V(o[1]);
    if (!ost) {
      var pk2 = { kind: 'pick', say: 'Order ' + (oi + 1) + ': which expression tells it?', show: story, opts: [T(o[1])].concat(o[2]), right: 0, n: T(o[1]), short: 'order ' + (oi + 1),
        why: 'It tells the order in the right way: <b>' + T(o[1]) + '</b>.' };
      PV.ask(sc, pk2, 'learn', function (ok) { if (ok) ost = 1; bigRun(sc); }, hd); return;
    }
    var it = ex(o[1], 'Order ' + (oi + 1) + ': work it out.'); it.show = story; it.pay = v + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } next(T(o[1]) + ' = ' + v); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Twice the sum of 6 and 4. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '2 × 6 + 4 = 16 ?'),
      opts: ['The sum needs ( ): 2 × (6 + 4).', 'He should add 2: 2 + 6 + 4.', 'Nothing. It is right.'], right: 0, n: 'no ( )',
      why: 'Twice the sum: the sum stays together. 2 × (6 + 4) = 20. He did 2 × 6 first.', pay: 'Keep the sum in ( )!' }, 'learn', function () {
      var it = ex(X('×', 2, X('+', 6, 4, 1)), 'Fix it. Work out 2 × (6 + 4).'); it.why = '6 + 4 = 10. 2 × 10 = <b>20</b>.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      ex(X('+', X('÷', 36, 4), X('×', 2, 5)), 'Work it out. Tap the sign to do first.'),
      { kind: 'mul2', a: 214, b: 23, n: 4922, say: 'Multiply 214 × 23.', short: '214 × 23', why: '214 × 3 = 642. 214 × 20 = 4,280. Add: <b>4,922</b>.' },
      { kind: 'pad', n: 40, max: 5, say: 'What is 2,800 ÷ 70?', show: B('2,800 ÷ 70 = <span style="color:#e0452b">?</span>'), why: '280 ÷ 7 = <b>40</b>.' },
      I.read(),   /* today's skill in the mixed review (MISTAKES 7) */
      I.cmp2()
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Words in, <em>expression</em> out!', pic: PIC.scene, alt: PIC.alt, title: 'Your Friday orders', home: 'Say an order in words, like "twice the sum of 3 and 4". Have someone write it with ( ). Check it together.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: [ROLL], size: 4, n: 10, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return [70 + (i % 5) * 6, 9 + Math.floor(i / 5) * 8, 0]; }) } },   /* one more roll on the top shelf */
    shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g5-expr6', game: { game: 'yard', skill: 'MATH.OPS.L06.07' }, skill: 'I can write words as an expression, and read one without working it out.', builds: 'The order of operations', grower: { label: 'Orders packed', slots: 40 }, screens: S }); });
})();
