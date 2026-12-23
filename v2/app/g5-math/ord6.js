/* v2/app/g5-math/ord6.js: Grade 5 Math, the order of operations (MATH.OPS.L06.05 on the map; 5.OA.A.1).
   I can work out an expression in the right order: ( ) and [ ], then × and ÷, then + and −. Builds on g4-math expr5 (the ( ) go first) and g5-math mul6.
   Story: Sukkos shopping at the arba minim market. The expr kind (pv.js): tap the sign to do first, write what it makes; now with no ( ) the × and ÷ go first,
   and [ ] hold a ( ) inside them. Every item names the rule when he taps a sign too soon. Big moment: five shopping lists: pick the expression, then work it out. */
(function () {
  var R = PV.rnd, B = G4.big, X = PV.X, T = PV.xtxt, V = PV.xval;
  var PIC = { scene: '/pics/arba-minim-market.jpg', alt: 'Men choosing an esrog, with lulavim on the table', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  document.head.insertAdjacentHTML('beforeend', '<style>' +
    '.obill{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px 8px;margin:2px 0 10px;padding:8px 10px;background:#fbf3df;border:2px solid #e3cf9e;border-radius:14px}' +
    '.obterm{display:flex;flex-direction:column;align-items:center;padding:4px 8px;border:2px dashed transparent;border-radius:12px;transition:background .3s,border-color .3s}' +
    '.obpics{display:flex;align-items:flex-end;height:66px}.obpics img{height:66px;width:auto;margin-left:-20px}.obpics img:first-child{margin-left:0}' +
    '.obterm.grp .obpics img{height:58px;margin-left:-14px}.obterm.grp.n5 .obpics img,.obterm.grp.n6 .obpics img{margin-left:-24px}' +
    '.obtags{display:flex;gap:3px;margin-top:3px}.obtags span{font:700 14px/1 Andika,system-ui,sans-serif;background:#fff;border:1.5px solid #c9a24a;border-radius:6px;padding:3px 4px;color:#5a4214}' +
    '.obtag{font:800 19px/1 Andika,system-ui,sans-serif;background:#fff;border:2px solid #c9a24a;border-radius:8px;padding:4px 9px;margin-top:3px;color:#5a4214}' +
    '.obterm.lit{border-color:#1d5fa8;background:#e8f0fb}' +
    '.obterm.joined{border:2px solid #2f8f4e;background:#e9f7ee;animation:objoin .5s ease-out}.obterm.joined .obpics img{margin-left:-34px}.obterm.joined .obpics img:first-child{margin-left:0}' +
    '.obterm.joined .obtag{border-color:#2f8f4e;color:#1f6b38}' +
    '.obplus{font:800 30px/1 Andika,system-ui,sans-serif;color:#7a5a20;align-self:center}' +
    '.obon{position:absolute;left:18%;right:2%;bottom:3%;display:flex;justify-content:center;pointer-events:none}.obon .obill{margin:0;background:rgba(251,243,223,.94);box-shadow:0 2px 10px rgba(0,0,0,.3)}' +
    '.obrow{display:flex;gap:14px;align-items:center;margin:0 0 12px}.obrow .tstory{flex:1;margin:0}.obrow .obill{margin:0}' +
    '@media (max-width:700px){.obrow{flex-wrap:wrap}.obrow #obill{flex-basis:100%}}' +
    '.obtotal{flex-basis:100%;text-align:center;font:800 22px/1.2 Andika,system-ui,sans-serif;color:#1f6b38}' +
    '@keyframes objoin{from{transform:scale(.9)}to{transform:none}}' +
    '@media (max-width:600px){.obpics{height:50px}.obpics img{height:50px}.obterm.grp .obpics img{height:46px}.obtags span{font-size:12px;padding:2px 3px}.obtag{font-size:17px}}' +
    '@media (prefers-reduced-motion:reduce){.obterm{animation:none!important;transition:none}}</style>');
  var RULE = 'The order: ( ) and [ ] first. Then × and ÷, from the left. Then + and −, from the left.';
  /* ON THE MARKET SIGN (L68-REST 2026-12-22, check S1): every expression is written on the sign under the market tent in the scene
     (it.on, PV.workOn): he taps the sign to do first there and the line gets shorter on the sign; a first-try right answer puts one
     more coin in the pay pile on the table. */
  var SIGN = [5, 3, 95, 25];
  /* THE MARKET BILL (art order G5-ORD6, Dot's four cut-outs, placed 2026-12-23): a money expression is a bill he can see. An esrog in its box
     for $25 and 3 lulavim at $8 each is 25 + 3 × 8. While the 3 lulavim stand apart, each with its own tag, nothing can be added; when he
     works 3 × 8 first, they move together into ONE group with ONE price ($24), and only then can the + put the esrog with them. That is
     why × goes first: it finds what a group costs. The bill sits in the task card; the expression stays on the market sign. */
  var GOODS = {
    esrog: { pic: '/pics/mkt-esrog-box-cut.webp', one: 'an esrog', many: 'esrogim', alt: 'an esrog in its box', lo: 20, hi: 45 },
    lulav: { pic: '/pics/mkt-lulav-cut.webp', one: 'a lulav', many: 'lulavim', alt: 'a lulav', lo: 10, hi: 15 },
    hadassim: { pic: '/pics/mkt-hadassim-cut.webp', one: 'a bunch of hadassim', many: 'bunches of hadassim', alt: 'a bunch of hadassim', lo: 4, hi: 9 },
    aravos: { pic: '/pics/mkt-aravos-cut.webp', one: 'a bunch of aravos', many: 'bunches of aravos', alt: 'a bunch of aravos', lo: 2, hi: 5 }
  };
  /* a bill: [{ g, n, each }]; n 1 is one thing at its price, n 2+ is a group at a price each (n × each) */
  var billTree = function (b) { var t = null; b.forEach(function (x) { var u = x.n === 1 ? x.each : X('×', x.n, x.each); t = t === null ? u : X('+', t, u); }); return t; };
  var billSay = function (b) { return b.map(function (x) { var G = GOODS[x.g]; return x.n === 1 ? G.one + ' for $' + x.each : x.n + ' ' + G.many + ' at $' + x.each + ' each'; }).map(function (t) { return t.charAt(0).toUpperCase() + t.slice(1) + '.'; }).join(' '); };   /* short sentences: one per thing on the bill */
  /* done: how many of its groups he has worked out (left to right, as the order goes); all: the total is found */
  /* done: a number (the first groups from the left are worked, for the worked example) or, while he works, { j: [term joined?], lit: term } */
  var billPic = function (b, done, all, on) { var gi = 0, st = typeof done === 'object' ? done : null;
    return '<div class="obill' + (all ? ' all' : '') + '" role="img" aria-label="' + billSay(b) + '">' + b.map(function (x, i) { var G = GOODS[x.g], grp = x.n > 1, k = grp ? gi++ : -1, joined = grp && (st ? !!st.j[i] : k < done), lit = grp && (st ? st.lit === i : k === done && on);
      var imgs = ''; for (var j = 0; j < x.n; j++) imgs += '<img src="' + G.pic + '" alt="">';
      var tag = !grp ? '$' + x.each : joined ? '$' + x.n * x.each : '$' + x.each + ' each';
      return (i ? '<span class="obplus">+</span>' : '') + '<div class="obterm' + (grp ? ' grp n' + Math.min(x.n, 6) : '') + (joined ? ' joined' : '') + (lit ? ' lit' : '') + '"><div class="obpics">' + imgs + '</div>' +
        (grp && !joined ? '<div class="obtags">' + Array(x.n + 1).join('<span>$' + x.each + '</span>') + '</div>' : '<div class="obtag">' + tag + '</div>') + '</div>';
    }).join('') + (all ? '<div class="obtotal">$' + V(billTree(b)) + ' in all</div>' : '') + '</div>'; };
  /* the bill follows his work: each time the expression on the sign gets shorter, the next group moves together under one price
     (one watcher for the page; it reads the item being asked, window.__ai, and draws only when what he has done changes) */
  var seen = '';
  /* on a wide screen the bill lies on the market table in the picture (bottom, right of the coin pile), the way the expression is on the
     sign: the work is in the scene (check S1) and the task card keeps its height; on a phone it stays in the card, under the story */
  var place = function () { var bill = document.getElementById('obill'), sc = document.getElementById('pvsc'); if (!bill || !sc || window.innerWidth < 700 || bill.parentNode.id === 'obon') return;
    var on = document.getElementById('obon'); if (!on) { sc.insertAdjacentHTML('beforeend', '<div class="obon" id="obon"></div>'); on = document.getElementById('obon'); } on.appendChild(bill); };
  var billTick = function () { place(); var it = window.__ai, xe = document.getElementById('xe'), host = document.getElementById('obill'); if (!it || !it.bill || !xe || !host) return;
    /* each group is tied to its own × on the sign (fresh review art-pool-ord6-r78: he may work the right-hand × first): a group has joined when
       its own "n × each" is gone from the sign, and it lights when its own × is the one he tapped */
    var b = it.bill, rest = [].map.call(xe.querySelectorAll('[data-xo]'), function (btn) { var ns = btn.parentNode.querySelectorAll(':scope > .xn');
        return btn.textContent.trim() === '×' && ns.length === 2 ? { a: ns[0].textContent.trim(), b: ns[1].textContent.trim(), on: btn.classList.contains('on') } : null; }).filter(Boolean),
      st = { j: [], lit: -1 };
    b.forEach(function (x, i) { if (x.n < 2) return; for (var r = 0; r < rest.length; r++) if (rest[r].a === String(x.n) && rest[r].b === String(x.each)) { if (rest[r].on) st.lit = i; rest.splice(r, 1); return; } st.j[i] = true; });
    var key = b.map(function (x) { return x.n + 'x' + x.each; }).join() + '|' + st.j.join() + '|' + st.lit;
    if (key === seen && host.firstChild) return; seen = key; host.innerHTML = billPic(b, st, false, false); };
  window.addEventListener('DOMContentLoaded', function () { new MutationObserver(billTick).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); });
  var billItem = function (b, say, pay) { var t = billTree(b), it = ex(t, say || 'What does it all cost?', bwhy(b));
    it.show = '<div class="tstory">' + billSay(b) + '</div><div id="obill">' + billPic(b, 0, false, false) + '</div>'; it.bill = b; if (pay) it.pay = pay; return it; };
  var bwhy = function (b) { var parts = b.filter(function (x) { return x.n > 1; }).map(function (x) { return x.n + ' × ' + x.each + ' = ' + x.n * x.each + ' (the ' + GOODS[x.g].many + ')'; });
    return 'First the ' + (parts.length > 1 ? 'groups' : 'group') + ': ' + parts.join('. ') + '. Then add: <b>$' + V(billTree(b)) + '</b>.'; };
  var ex = function (t, say, why) { return { kind: 'expr', act: true, on: SIGN, t: t, n: V(t), say: say || 'Work it out.', short: T(t), why: why || T(t) + ' = <b>' + PV.fmt(V(t)) + '</b>.', whyFirst: RULE }; };
  var I = {
    /* × or ÷ inside a + or − line: it goes first */
    md: function () { var a = R(2, 30), b = R(2, 9), c = R(2, 9), k = R(0, 3), t;
      if (k === 0) t = X('+', a, X('×', b, c)); else if (k === 1) t = X('+', X('×', b, c), a); else if (k === 2) t = X('−', a + b * c, X('×', b, c)); else t = X('+', a, X('÷', b * c, c));
      if (k === 2) t = X('−', b * c + a, X('×', b, c));
      return ex(t, null, (k === 3 ? b * c + ' ÷ ' + c + ' = ' + b : b + ' × ' + c + ' = ' + b * c) + ' first. Then ' + T(t) + ' = <b>' + V(t) + '</b>.'); },
    two: function () { var a = R(2, 9), b = R(2, 9), c = R(2, 9), d = R(2, 9); while (c * d === a * b) d = R(2, 9); var t = X(PV.pick(['+', '−']), X('×', a, b), X('×', c, d)); if (V(t) < 0) t = X('+', t.a, t.b);
      return ex(t, null, a + ' × ' + b + ' = ' + a * b + '. ' + c + ' × ' + d + ' = ' + c * d + '. Then <b>' + V(t) + '</b>.'); },
    /* a market bill: one thing at its price and a group at a price each (the group's × first) */
    bill: function () { var G = PV.pick(['lulav', 'hadassim', 'aravos']), b = [{ g: 'esrog', n: 1, each: R(GOODS.esrog.lo, GOODS.esrog.hi) }, { g: G, n: R(2, G === 'lulav' ? 4 : 6), each: R(GOODS[G].lo, GOODS[G].hi) }];
      if (R(0, 1)) b.reverse(); return billItem(b); },
    /* two groups on one bill: each group's × first, from the left, then the + */
    bill2: function () { var p = PV.pick([['hadassim', 'aravos'], ['lulav', 'hadassim'], ['aravos', 'lulav']]);
      return billItem(p.map(function (g) { return { g: g, n: R(2, g === 'lulav' ? 3 : 5), each: R(GOODS[g].lo, GOODS[g].hi) }; })); },
    /* × and ÷ side by side: from the left */
    ltr: function () { var b = R(2, 6), q = R(2, 9), c = R(2, 5), t = X('×', X('÷', b * q, b), c);
      return ex(t, null, 'From the left: ' + b * q + ' ÷ ' + b + ' = ' + q + '. Then ' + q + ' × ' + c + ' = <b>' + q * c + '</b>.'); },
    par: function () { var a = R(2, 9), b = R(2, 9), c = R(2, 6), d = R(1, Math.min(9, (a + b) * c - 1)), t = X('−', X('×', X('+', a, b, 1), c), d);   /* never below 1: the keypad has no minus (MATH-G6) */
      return ex(t, null, '( ) first: ' + a + ' + ' + b + ' = ' + (a + b) + '. Then × ' + c + ' = ' + (a + b) * c + '. Then − ' + d + ' = <b>' + V(t) + '</b>.'); },
    /* [ ] with a ( ) inside: the inside first */
    brk: function () { for (;;) { var m = R(2, 5), big = R(15, 40), a = R(2, 9), b = R(2, 9); if (big - (a + b) < 1) continue;
      var t = X('×', m, X('−', big, X('+', a, b, 1), 2));
      return ex(t, null, '( ) inside first: ' + a + ' + ' + b + ' = ' + (a + b) + '. Then [ ]: ' + big + ' − ' + (a + b) + ' = ' + (big - a - b) + '. Then × ' + m + ': <b>' + V(t) + '</b>.'); } },
    /* which sign first? (a pick of the three signs) */
    first: function () { var a = R(2, 20), b = R(2, 9), c = R(2, 9), d = R(2, 9), k = R(0, 3), t, right, why;   /* the sign to do first changes (MISTAKES 3e) */
      if (k === 0) { d = R(2, Math.min(9, a + b * c - 1)); t = X('−', X('+', a, X('×', b, c)), d); right = '×'; why = 'No ( ): × goes before + and −. ' + b + ' × ' + c + ' = ' + b * c + ' <b>first</b>.'; }
      else if (k === 1) { d = R(1, Math.min(9, (a + b) * c - 1)); t = X('−', X('×', X('+', a, b, 1), c), d); right = '+'; why = '( ) go first. ' + a + ' + ' + b + ' = ' + (a + b) + ' <b>first</b>.'; }
      else if (k === 2) { b = R(10, 20); c = R(2, b - 1); a = R(2, 9); t = X('+', X('×', a, X('−', b, c, 1)), d); right = '−'; why = '( ) go first. ' + b + ' − ' + c + ' = ' + (b - c) + ' <b>first</b>.'; }
      else { t = X('−', X('+', a, X('÷', b * c, c)), Math.min(d, a)); right = '÷'; why = 'No ( ): ÷ goes before + and −. ' + b * c + ' ÷ ' + c + ' = ' + b + ' <b>first</b>.'; }
      var signs = { 0: ['×', '+', '−'], 1: ['+', '×', '−'], 2: ['−', '×', '+'], 3: ['÷', '+', '−'] }[k].map(function (x) { return x + ' first'; });
      return G4.shuf({ kind: 'pick', say: 'Which do you do first?', show: B(T(t)), opts: signs, right: 0, n: right + ' first', short: 'first in ' + T(t), why: why }); }
  };
  var LEVELS = [
    { name: 'Level 1: × and ÷ first', n: 4, gen: function (k) { return [I.bill, I.first, I.md, I.bill2][k](); } },
    { name: 'Level 2: from the left', n: 4, gen: function (k) { return [I.ltr, I.two, I.par, I.bill2][k](); } },
    { name: 'Level 3: ( ) inside [ ]', n: 4, gen: function (k) { return [I.brk, I.par, I.ltr, I.brk][k](); } }
  ];
  var checkSet = function () { return [I.md(), I.first(), I.two(), I.ltr(), I.par(), I.brk()]; };
  var S = [], box = { stars: 1 }, HB = [{ g: 'lulav', n: 1, each: 18 }, { g: 'esrog', n: 2, each: 45 }];
  S.push({ id: 'hook', sec: 'warm', label: 'Sukkos shopping', run: function (sc) {
    PV.show(sc, STAGE.say('Sukkos is coming. To the <em>market</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Abba buys an $18 lulav.</p><p>He buys 2 esrogim at $45 each.</p>' + billPic(HB, 0, false, false) + '<p>What does it all cost?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Sukkos shopping', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What is 18 + 2 × 45?', show: '<div id="obill">' + billPic(HB, 0, false, false) + '</div>' + B('18 + 2 × 45'), opts: ['$900', '$108', '$65'], right: 1, n: '$108',
      why: 'Two esrogim first: 2 × 45 = 90. Then 18 + 90 = <b>$108</b>. ($900 adds first: 20 × 45.)', pay: '$108!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = ex(X('×', X('+', 4, 3, 1), 6), 'Warm-up! The ( ) go first.'); PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'mul2', a: 45, b: 12, n: 540, say: 'Warm-up! Multiply 45 × 12.', short: '45 × 12', why: '45 × 2 = 90. 45 × 10 = 450. Add: <b>540</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: × and ÷ first', run: function (sc) {
    G4.worked(sc, 'No ( )? <em>× and ÷</em> go first.', [B('18 + 2 × 45') + billPic(HB, 0, false, false), B('18 + <u>2 × 45</u>') + billPic(HB, 0, false, true),
      B('18 + 90') + billPic(HB, 1, false, false), B('108') + billPic(HB, 1, true, false)],
      ['18 + 2 × 45.', 'No ( ). Find the ×: 2 × 45 is the 2 esrogim.', 'The 2 esrogim cost 2 × 45 = 90. Now 18 + 90.', '18 + 90 = 108 in all.'], '× first: it finds what a group costs. 18 + 2 × 45 = 108.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: from the left', run: function (sc) {
    G4.worked(sc, '× and ÷ side by side? <em>From the left</em>.', steps(['24 ÷ 4 × 2', '<u>24 ÷ 4</u> × 2', '6 × 2', '12']),
      ['24 ÷ 4 × 2.', '× and ÷ are a team. Start at the left.', '24 ÷ 4 = 6. Now 6 × 2.', '6 × 2 = 12, not 3.'], '24 ÷ 4 × 2 = 12.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: [ ] and ( )', run: function (sc) {
    G4.worked(sc, '<em>[ ]</em> hold a ( ) inside them.', steps(['3 × [20 − (4 + 6)]', '3 × [20 − <u>10</u>]', '3 × <u>10</u>', '30']),
      ['3 × [20 − (4 + 6)].', 'The inside first: 4 + 6 = 10.', 'Then the [ ]: 20 − 10 = 10.', 'Then 3 × 10 = 30.'], 'Inside out: ( ), then [ ], then the rest.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the × first: the 3 bunches.', false]; var it = billItem([{ g: 'esrog', n: 1, each: 28 }, { g: 'hadassim', n: 3, each: 5 }], null, '$43!'); it.why = 'The 3 bunches first: 3 × 5 = 15. Then 28 + 15 = <b>$43</b>.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['× and ÷: from the left.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 36 ÷ 6 × 3? Who\'s right?', show: B('36 ÷ 6 × 3'),
      opts: [{ name: 'Dovid', say: '18: 36 ÷ 6 = 6, then 6 × 3.', pic: PIC.dovid }, { name: 'Chaim', say: '2: 6 × 3 = 18, then 36 ÷ 18.', pic: PIC.chaim }, { name: 'Eli', say: '6: 36 ÷ 6 = 6.', pic: PIC.eli }], right: 0,
      why: 'From the left: 36 ÷ 6 = 6. Then 6 × 3 = <b>18</b>. Chaim did 6 × 3 first. Eli stopped too soon.', pay: 'Dovid went from the left!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The ( ) inside the [ ] first.', true]; var it = ex(X('×', 2, X('−', 15, X('+', 3, 4, 1), 2))); it.why = '3 + 4 = 7. 15 − 7 = 8. 2 × 8 = <b>16</b>.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Two × parts. Then the −.', true]; PV.ask(sc, I.two(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five shopping lists: the story, its expression, and two wrong expressions with the same numbers (pick, then work it out) */
  var ORD = [
    ['An $18 lulav. 2 esrogim at $45 each.', X('+', 18, X('×', 2, 45)), ['(18 + 2) × 45', '18 × 2 + 45'], HB],
    ['3 bunches of hadassim at $6 each. 2 bunches of aravos at $4 each.', X('+', X('×', 3, 6), X('×', 2, 4)), ['3 × (6 + 2) × 4', '3 + 6 × 2 + 4'], [{ g: 'hadassim', n: 3, each: 6 }, { g: 'aravos', n: 2, each: 4 }]],
    ['2 lulavim cost $35 each. Abba pays with $100. How much change?', X('−', 100, X('×', 2, 35)), ['(100 − 2) × 35', '100 − 2 + 35']],
    ['4 families split $96 of schach. Each also pays $5 for nails. What does each family pay?', X('+', X('÷', 96, 4), 5), ['96 ÷ (4 + 5)', '96 + 4 ÷ 5']],
    ['2 boys each have $30. Each buys an $8 lulav case. Each buys a $4 bag too. How much is left in all?', X('×', 2, X('−', 30, X('+', 8, 4, 1), 2)), ['2 × 30 − 8 + 4', '2 × [30 − 8] + 4']]
  ], oi = 0, ost = 0;
  S.push({ id: 'big', sec: 'build', label: 'Shopping lists', run: function bigRun(sc) {
    var o = ORD[oi], v = V(o[1]), story = o[3] ? '<div class="obrow"><div class="tstory">' + o[0] + '</div><div id="obill">' + billPic(o[3], 0, false, false) + '</div></div>' : '<div class="tstory">' + o[0] + '</div>',   /* no scene here: the story and its bill side by side */ hd = G4.bigHead(PIC.scene, PIC.alt, 'Five Sukkos shopping lists.'); window.__big = { ask: true }; STAGE.item();
    if (!ost) {
      var pk = G4.shuf({ kind: 'pick', say: 'List ' + (oi + 1) + ': which expression tells it?', show: story, opts: [T(o[1])].concat(o[2]), right: 0, n: T(o[1]), short: 'list ' + (oi + 1),
        why: 'It tells the story in the right order: <b>' + T(o[1]) + '</b>.' });
      PV.ask(sc, pk, 'learn', function (ok) { if (ok) ost = 1; bigRun(sc); }, hd); return;
    }
    var it = ex(o[1], 'List ' + (oi + 1) + ': work it out.'); it.show = story; it.pay = '$' + v + '!'; if (o[3]) it.bill = o[3];
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'List ' + (oi + 1), slip: T(o[1]) + ' = $' + v }); oi++; ost = 0; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '20 − 2 × 5 = 90 ?'),
      opts: ['He did 20 − 2 first.', 'He did 2 × 5 first.', 'Nothing. It is right.'], right: 0, n: 'took away first',
      why: '× goes first: 2 × 5 = 10. Then 20 − 10 = 10. He did 20 − 2 = 18, then 18 × 5 = 90.', pay: '× goes first!' }, 'learn', function () {
      var it = ex(X('−', 20, X('×', 2, 5)), 'Fix it. Work out 20 − 2 × 5.'); it.why = '2 × 5 = 10. 20 − 10 = <b>10</b>.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'ldiv', a: 1428, b: 34, n: 42, r: 0, say: 'Divide 1,428 ÷ 34.', short: '1,428 ÷ 34', why: '142 ÷ 34: 4. 142 − 136 = 6. 68 ÷ 34 = 2. <b>42</b>.' },
      { kind: 'mul2', a: 308, b: 27, n: 8316, say: 'Multiply 308 × 27.', short: '308 × 27', why: '308 × 7 = 2,156. 308 × 20 = 6,160. Add: <b>8,316</b>.' },
      { kind: 'pad', n: 7, max: 5, say: 'What is 7,000,000 ÷ 10<sup>6</sup>?', show: B('7,000,000 ÷ 10<sup>6</sup> = <span style="color:#e0452b">?</span>'), why: 'Six places right: <b>7</b>.' },
      { kind: 'pad', n: 30, max: 5, say: 'What is 2,100 ÷ 70?', show: B('2,100 ÷ 70 = <span style="color:#e0452b">?</span>'), why: '210 ÷ 7 = <b>30</b>.' },
      I.md()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Inside first, then × ÷, then <em>+ −</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your Sukkos lists', home: 'Write a shopping list for Shabbos with prices. Make one expression for the total.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: ['/pics/g2m-coin-quarter.webp'], size: 4, n: 12, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return [3 + (i % 4) * 4.4, 96 - Math.floor(i / 4) * 4.6, 0]; }) } },   /* one more coin in the pay pile, bottom left */
    shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g5-ord6', skill: 'I can work out an expression in the right order: ( ) and [ ], then × and ÷, then + and −.', builds: 'Expressions with ( ), and multiplying by 2 digits', grower: { label: 'Items bought', slots: 40 }, screens: S }); });
})();
