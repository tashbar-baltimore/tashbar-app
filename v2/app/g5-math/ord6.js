/* v2/app/g5-math/ord6.js: Grade 5 Math, the order of operations (MATH.OPS.L06.05 on the map; 5.OA.A.1).
   I can work out an expression in the right order: ( ) and [ ], then × and ÷, then + and −. Builds on g4-math expr5 (the ( ) go first) and g5-math mul6.
   Story: Sukkos shopping at the arba minim market. The expr kind (pv.js): tap the sign to do first, write what it makes; now with no ( ) the × and ÷ go first,
   and [ ] hold a ( ) inside them. Every item names the rule when he taps a sign too soon. Big moment: five shopping lists: pick the expression, then work it out. */
(function () {
  var R = PV.rnd, B = G4.big, X = PV.X, T = PV.xtxt, V = PV.xval;
  var PIC = { scene: '/pics/arba-minim-market.jpg', alt: 'Men choosing an esrog, with lulavim on the table', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  /* THE MARKET BILL (art order G5-ORD6, placed 2026-12-23): when an expression is a real bill (one item at a price, and a group of the
     same item at a price each), the goods lie on the table under it: the group sits in one dashed tray marked "3 × $6". When he works
     that × first, the tray turns gold and shows its price ("= $18"), one group with one price; then the + adds the rest. */
  var GOODS = {
    esrog: { pic: '/pics/mkt-esrog-box-cut.webp', one: 'an esrog', many: 'esrogim', alt: 'an esrog in its box' },
    lulav: { pic: '/pics/mkt-lulav-cut.webp', one: 'a lulav', many: 'lulavim', alt: 'a lulav' },
    hadas: { pic: '/pics/mkt-hadassim-cut.webp', one: 'a bunch of hadassim', many: 'bunches of hadassim', alt: 'a bunch of hadassim' },
    arava: { pic: '/pics/mkt-aravos-cut.webp', one: 'a bunch of aravos', many: 'bunches of aravos', alt: 'aravos' }
  };
  var BILL_N = 0;
  /* parts: [[path in the tree, good, count, price], ...] in the order of the expression; a count of 1 is one item at its price */
  var bill = function (it, parts) {
    var id = 'mb' + (++BILL_N), img = function (g) { return '<img src="' + GOODS[g].pic + '" alt="' + GOODS[g].alt + '" style="width:clamp(30px,4.2vw,50px);height:clamp(30px,4.2vw,50px);object-fit:contain;margin:-2px">'; };
    var words = parts.map(function (q) { var g = GOODS[q[1]]; return q[2] === 1 ? g.one + ' for $' + q[3] : '<b>' + q[2] + '</b> ' + g.many + ' at $' + q[3] + ' each'; });
    var h = '<div class="tstory" style="margin-bottom:6px">' + words.join(', and ') + '.</div><div id="' + id + '" style="display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:center;align-items:center;margin:2px 0 8px">' +
      parts.map(function (q, i) { var many = q[2] > 1, pics = ''; for (var k = 0; k < q[2]; k++) pics += img(q[1]);
        return (i ? '<b style="font-size:1.6em;color:#555">+</b>' : '') + '<div data-mb="' + q[0] + '"' + (many ? ' data-many="1"' : '') + ' data-tot="' + q[2] * q[3] + '" style="display:flex;flex-direction:column;align-items:center;padding:4px 8px;border-radius:12px;' +
          (many ? 'border:3px dashed #b98b2e;background:#fff8e6' : 'border:3px solid transparent') + ';transition:transform .25s,background .25s">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:center;max-width:' + (many ? 260 : 70) + 'px">' + pics + '</div>' +
          '<span class="mbl" style="font-weight:800;font-size:1.05em">' + (many ? q[2] + ' × $' + q[3] : '$' + q[3]) + '</span></div>'; }).join('') + '</div>';
    it.show = (it.show || '') + h;
    var at = function (t, p) { for (var k = 1; k < p.length; k++) t = t && t[p[k]]; return t; };
    it.onStep = function (xt) { var box = document.getElementById(id); if (!box) return;
      Array.prototype.forEach.call(box.querySelectorAll('[data-mb]'), function (el) { var p = el.dataset.mb; if (!el.dataset.many || el.dataset.done || typeof at(xt, p) !== 'number') return;
        el.dataset.done = 1; el.style.background = '#ffe9a8'; el.style.borderStyle = 'solid'; el.style.borderColor = '#e0a800'; el.style.transform = 'scale(1.08)';
        el.querySelector('.mbl').innerHTML = '= $' + el.dataset.tot; setTimeout(function () { el.style.transform = ''; }, 300); }); };
    return it;
  };
  /* md and two as bills when they are a + of a single item and a group (never − or ÷: those stay plain expressions) */
  var single = function (a) { return a >= 10 ? 'lulav' : 'arava'; };
  var RULE = 'The order: ( ) and [ ] first. Then × and ÷, from the left. Then + and −, from the left.';
  /* ON THE MARKET SIGN (L68-REST 2026-12-22, check S1): every expression is written on the sign under the market tent in the scene
     (it.on, PV.workOn): he taps the sign to do first there and the line gets shorter on the sign; a first-try right answer puts one
     more coin in the pay pile on the table. */
  var SIGN = [5, 3, 95, 25];
  var ex = function (t, say, why) { return { kind: 'expr', act: true, on: SIGN, t: t, n: V(t), say: say || 'Work it out.', short: T(t), why: why || T(t) + ' = <b>' + PV.fmt(V(t)) + '</b>.', whyFirst: RULE }; };
  var I = {
    /* × or ÷ inside a + or − line: it goes first */
    md: function () { var a = R(2, 30), b = R(2, 9), c = R(2, 9), k = R(0, 3), t;
      if (k === 0) t = X('+', a, X('×', b, c)); else if (k === 1) t = X('+', X('×', b, c), a); else if (k === 2) t = X('−', a + b * c, X('×', b, c)); else t = X('+', a, X('÷', b * c, c));
      if (k === 2) t = X('−', b * c + a, X('×', b, c));
      var g = PV.pick(['hadas', 'arava']), it = ex(t, null, (k === 3 ? b * c + ' ÷ ' + c + ' = ' + b : b + ' × ' + c + ' = ' + b * c) + ' first. Then ' + T(t) + ' = <b>' + V(t) + '</b>.');
      if (k === 0) bill(it, [['ra', single(a), 1, a], ['rb', g, b, c]]); else if (k === 1) bill(it, [['ra', g, b, c], ['rb', single(a), 1, a]]);
      return it; },
    two: function () { var a = R(2, 9), b = R(2, 9), c = R(2, 9), d = R(2, 9); while (c * d === a * b) d = R(2, 9); var t = X(PV.pick(['+', '−']), X('×', a, b), X('×', c, d)); if (V(t) < 0) t = X('+', t.a, t.b);
      var it = ex(t, null, a + ' × ' + b + ' = ' + a * b + '. ' + c + ' × ' + d + ' = ' + c * d + '. Then <b>' + V(t) + '</b>.');
      if (t.o === '+') bill(it, [['ra', 'hadas', a, b], ['rb', 'arava', c, d]]);
      return it; },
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
    { name: 'Level 1: × and ÷ first', n: 4, gen: function (k) { return [I.md, I.first, I.md, I.two][k](); } },
    { name: 'Level 2: from the left', n: 4, gen: function (k) { return [I.ltr, I.two, I.par, I.md][k](); } },
    { name: 'Level 3: ( ) inside [ ]', n: 4, gen: function (k) { return [I.brk, I.par, I.ltr, I.brk][k](); } }
  ];
  var checkSet = function () { return [I.md(), I.first(), I.two(), I.ltr(), I.par(), I.brk()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Sukkos shopping', run: function (sc) {
    PV.show(sc, STAGE.say('Sukkos is coming. To the <em>market</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Abba buys an $18 lulav.</p><p>He buys 2 esrogim at $45.</p>' +
      '<div style="display:flex;gap:8px;align-items:center;margin:4px 0"><img src="' + GOODS.lulav.pic + '" alt="a lulav" style="width:56px;height:56px;object-fit:contain"><b style="font-size:1.5em">+</b>' +
      '<span style="border:3px dashed #b98b2e;border-radius:12px;padding:2px 6px;background:#fff8e6;display:inline-flex"><img src="' + GOODS.esrog.pic + '" alt="an esrog in its box" style="width:56px;height:56px;object-fit:contain"><img src="' + GOODS.esrog.pic + '" alt="" style="width:56px;height:56px;object-fit:contain"></span></div>' +
      '<p>What does it all cost?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Sukkos shopping', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What is 18 + 2 × 45?', show: B('18 + 2 × 45'), opts: ['$900', '$108', '$65'], right: 1, n: '$108',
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
    G4.worked(sc, 'No ( )? <em>× and ÷</em> go first.', steps(['18 + 2 × 45', '18 + <u>2 × 45</u>', '18 + 90', '108']),
      ['18 + 2 × 45.', 'No ( ). Find × or ÷: 2 × 45.', '2 × 45 = 90. Now 18 + 90.', '18 + 90 = 108.'], '18 + 2 × 45 = 108.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: from the left', run: function (sc) {
    G4.worked(sc, '× and ÷ side by side? <em>From the left</em>.', steps(['24 ÷ 4 × 2', '<u>24 ÷ 4</u> × 2', '6 × 2', '12']),
      ['24 ÷ 4 × 2.', '× and ÷ are a team. Start at the left.', '24 ÷ 4 = 6. Now 6 × 2.', '6 × 2 = 12, not 3.'], '24 ÷ 4 × 2 = 12.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: [ ] and ( )', run: function (sc) {
    G4.worked(sc, '<em>[ ]</em> hold a ( ) inside them.', steps(['3 × [20 − (4 + 6)]', '3 × [20 − <u>10</u>]', '3 × <u>10</u>', '30']),
      ['3 × [20 − (4 + 6)].', 'The inside first: 4 + 6 = 10.', 'Then the [ ]: 20 − 10 = 10.', 'Then 3 × 10 = 30.'], 'Inside out: ( ), then [ ], then the rest.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the × first.', false]; var it = ex(X('+', 7, X('×', 3, 5))); it.why = '3 × 5 = 15 first. Then 7 + 15 = <b>22</b>.'; it.pay = '$22!'; bill(it, [['ra', 'arava', 1, 7], ['rb', 'hadas', 3, 5]]); PV.ask(sc, it, 'learn', PV.go); } });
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
    ['An $18 lulav and 2 esrogim at $45.', X('+', 18, X('×', 2, 45)), ['(18 + 2) × 45', '18 × 2 + 45'], [['ra', 'lulav', 1, 18], ['rb', 'esrog', 2, 45]]],
    ['3 bunches of hadassim at $6, and 2 of aravos at $4.', X('+', X('×', 3, 6), X('×', 2, 4)), ['3 × (6 + 2) × 4', '3 + 6 × 2 + 4'], [['ra', 'hadas', 3, 6], ['rb', 'arava', 2, 4]]],
    ['Abba pays with $100 for 2 lulavim at $35. How much change?', X('−', 100, X('×', 2, 35)), ['(100 − 2) × 35', '100 − 2 + 35']],
    ['4 families split $96 of schach. Each also pays $5 for nails. What does each family pay?', X('+', X('÷', 96, 4), 5), ['96 ÷ (4 + 5)', '96 + 4 ÷ 5']],
    ['2 boys each have $30. Each buys an $8 lulav case and a $4 bag. How much is left in all?', X('×', 2, X('−', 30, X('+', 8, 4, 1), 2)), ['2 × 30 − 8 + 4', '2 × [30 − 8] + 4']]
  ], oi = 0, ost = 0;
  S.push({ id: 'big', sec: 'build', label: 'Shopping lists', run: function bigRun(sc) {
    var o = ORD[oi], v = V(o[1]), story = '<div class="tstory">' + o[0] + '</div>', hd = G4.bigHead(PIC.scene, PIC.alt, 'Five Sukkos shopping lists.'); window.__big = { ask: true }; STAGE.item();
    if (!ost) {
      var pk = G4.shuf({ kind: 'pick', say: 'List ' + (oi + 1) + ': which expression tells it?', show: story, opts: [T(o[1])].concat(o[2]), right: 0, n: T(o[1]), short: 'list ' + (oi + 1),
        why: 'It tells the story in the right order: <b>' + T(o[1]) + '</b>.' });
      PV.ask(sc, pk, 'learn', function (ok) { if (ok) ost = 1; bigRun(sc); }, hd); return;
    }
    var it = ex(o[1], 'List ' + (oi + 1) + ': work it out.'); it.show = story; it.pay = '$' + v + '!'; if (o[3]) { bill(it, o[3]); it.show = it.show.replace(/<div class="tstory" style="margin-bottom:6px">.*?<\/div>/, ''); }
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
