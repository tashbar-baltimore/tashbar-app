/* v2/app/g4-math/adec5.js: Level 4 Math, add and subtract decimals (to hundredths) by lining up the points
   (program.json Level 4 "Add and subtract decimals"; 5.NBT.B.7, money).
   I can add and subtract decimals by lining up the points.
   Builds on g4-math/dec5 (decimals to thousandths: give a number zeros) and column adding and subtracting (Level 3).
   Story: the Chanukah toy store; prices and change, written with a point.
   Model: the work in columns with the points in one line, and an empty place filled with 0 (2.5 is 2.50; 4 is 4.00).
   Kinds: pick (which way is lined up right: points, right edges or left edges), pad with the point key (add, take away, take away from a whole,
   a money story), pad (estimate: round each to the nearest whole first), who.
   Two-right test: every number is whole hundredths (int / 100), the answer is worked from the integers; the three line-up layouts are
   different pictures of one sum and only the points-lined layout keeps each place over its own place; story kinds where the clue word
   would mislead (how much more: take away; had at first: add) say why from the story (MISTAKES 7b); estimates never have a .5.
   Mistake met head-on: lining up the right edges (2.5 + 1.25 = 1.50). Big moment: five sales at the counter. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/ws3-u28-candleshop.webp', alt: 'A candle and toy shop before Chanukah: shelves, snow outside the window, a big table',
    hook: '/pics/core-math-frac0504-today.webp', halt: 'A boy counts a row of dimes beside stacks of pennies at a table in a toy store at Chanukah time',
    end: '/pics/dollar-bills-and-coins.webp', ealt: 'One dollar bills with a few coins on top',
    naftali: '/pics/core-f-cast-naftali.webp', avi: '/pics/core-f-cast-avi.webp', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  /* ON THE SCENE (G4-FIX 2026-12-22, check S1): the work is written in columns on the shop's price sheet on the wall (col with it.dp: the points in one
     line, every place filled with 0); the keys stay beside it. RCPT = [x0, y0, x1, y1] in % of the scene. */
  var RCPT = [33, 7, 71, 66];
  var colOf = function (a, b, op, n, dp, o) { var u = Math.pow(10, 2 - dp); return Object.assign({ kind: 'col', act: true, on: RCPT, dp: dp, a: Math.round(a / u), b: Math.round(b / u), op: op, n: n }, o); };
  var mix = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  /* a number in hundredths (an integer) written with p places after the point (p = 0, 1 or 2) */
  var txt = function (h, p) { var w = Math.floor(h / 100), f = String(h % 100 + 100).slice(1); return w + (p === 0 ? '' : '.' + f.slice(0, p)); };
  var places = function (h) { return h % 100 === 0 ? 0 : h % 10 === 0 ? 1 : 2; };
  var nat = function (h) { return txt(h, places(h)); };       /* as people write it: 2.5, 1.25, 4 */
  var usd = function (h) { return '$' + txt(h, 2); };
  /* the work in columns: mode 'point' (points in one line), 'right' (right edges), 'left' (left edges); a and b as written */
  var stack = function (sa, sb, op, mode, ans) {
    var L = function (s) { return s.split('.')[0].length; }, F = function (s) { return (s.split('.')[1] || '').length; };
    var li = Math.max(L(sa), L(sb)), lf = Math.max(F(sa), F(sb)), wid = Math.max(sa.length, sb.length);
    var put = function (s) { if (mode === 'right') return s.padStart(wid, ' '); if (mode === 'left') return s.padEnd(wid, ' ');
      var i = L(s), f = F(s); return ' '.repeat(li - i) + s + (f ? '' : lf ? ' ' : '') + ' '.repeat(lf - f); };
    var A = put(sa), Bb = put(sb), W = Math.max(A.length, Bb.length);
    var row = function (pre, s, line) { return '<div style="white-space:pre' + (line ? ';border-top:3px solid #3a2510' : '') + '">' + pre + ' ' + s.padEnd(W, ' ') + '</div>'; };
    return '<div style="text-align:center"><div style="display:inline-block;text-align:left;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:1.45em;font-weight:800;line-height:1.25;color:#2a1a08">' +
      row(' ', A) + row(op, Bb) + row(' ', ans || '', true) + '</div></div>'; };
  /* a pair: a with 1 place, b with 2 places, or a whole and a 2-place number */
  var pair = function (sub) { for (;;) { var a = R(11, 89) * 10, b = R(101, 499); if (b % 10 === 0) continue; if (sub && R(0, 1)) a = R(4, 9) * 100 + R(1, 9) * 10;
      if (sub && a <= b) continue; return [a, b]; } };
  var I = {
    /* which way is lined up right */
    /* one number x.y, the other xx.yy, in either order: the three layouts are then three different pictures (same lengths or same
       whole parts would make two of them the same, a second right answer) */
    line: function () { var x = R(11, 99) * 10, y = R(1001, 4999); while (x % 100 === 0) x += 10; while (y % 10 === 0) y++; var p = R(0, 1) ? [x, y] : [y, x], sa = nat(p[0]), sb = nat(p[1]), op = '+';
      var o = [stack(sa, sb, op, 'point'), stack(sa, sb, op, 'right'), stack(sa, sb, op, 'left')];
      return { kind: 'pick', say: 'Which one is lined up right?', show: B(sa + ' + ' + sb), opts: o, right: 0, n: 'points in a line', short: 'line up ' + sa + ' + ' + sb,
        why: 'The points go in one line, so tenths sit over tenths. ' + sa + ' is ' + txt(p[0], 2) + '.' }; },
    /* add: one number with 1 place, one with 2 */
    add: function () { var p = pair(false), s = p[0] + p[1], sa = nat(p[0]), sb = nat(p[1]);
      return colOf(p[0], p[1], '+', s / 100, 2, { say: 'Points in one line. Add from the right.', show: B(sa + ' + ' + sb), short: sa + ' + ' + sb,
        why: sa + ' is ' + txt(p[0], 2) + '. ' + txt(p[0], 2) + ' + ' + sb + ' = <b>' + nat(s) + '</b>.' }); },
    /* take away */
    sub: function () { var p = pair(true), s = p[0] - p[1], sa = nat(p[0]), sb = nat(p[1]);
      return colOf(p[0], p[1], '-', s / 100, 2, { say: 'Points in one line. Take away from the right.', show: B(sa + ' − ' + sb), short: sa + ' − ' + sb,
        why: sa + ' is ' + txt(p[0], 2) + '. ' + txt(p[0], 2) + ' − ' + sb + ' = <b>' + nat(s) + '</b>.' }); },
    /* take away from a whole: 4 − 1.3 */
    whole: function () { var a = R(3, 9) * 100, b; if (R(0, 1)) { b = R(101, a - 1); if (b % 10 === 0) b++; } else { b = R(11, a / 10 - 1) * 10; if (b % 100 === 0) b += 10; }
      var s = a - b, sb = nat(b);
      return colOf(a, b, '-', s / 100, places(b), { say: a / 100 + ' is ' + txt(a, places(b)) + '. Take away.', show: B(a / 100 + ' − ' + sb), short: a / 100 + ' − ' + sb,
        why: a / 100 + ' is ' + txt(a, places(b)) + '. ' + txt(a, places(b)) + ' − ' + sb + ' = <b>' + nat(s) + '</b>.' }); },
    /* a money story; the clue word does not decide (MISTAKES 7b) */
    story: function (k) { k = k || PV.pick(['total', 'change', 'more', 'first']); var a = R(150, 899), b = R(120, 699), s, say, why, w = PV.pick(['dreidel', 'puzzle', 'kite', 'yo-yo', 'game']);
      if (k === 'total') { s = a + b; say = 'A ' + w + ' is ' + usd(a) + '. Paint is ' + usd(b) + '. How much in all?'; why = 'Both together: add. ' + usd(a) + ' + ' + usd(b) + ' = <b>' + usd(s) + '</b>.'; }
      else if (k === 'change') { a = R(10, 20) * 100; b = R(201, a - 101); s = a - b; say = 'He pays ' + usd(a) + ' for a ' + usd(b) + ' ' + w + '. What change?'; why = 'Change is what is left: take away. ' + usd(a) + ' − ' + usd(b) + ' = <b>' + usd(s) + '</b>.'; }
      else if (k === 'more') { if (a <= b) { var t = a; a = b; b = t; } if (a === b) a += 37; s = a - b; say = 'A ' + w + ' is ' + usd(a) + '. A ball is ' + usd(b) + '. How much more is the ' + w + '?'; why = 'Find the gap between them: take away. ' + usd(a) + ' − ' + usd(b) + ' = <b>' + usd(s) + '</b>.'; }
      else { s = a + b; say = 'He spent ' + usd(b) + '. He has ' + usd(a) + ' left. How much at first?'; why = 'What he spent and what is left make what he had: add. ' + usd(b) + ' + ' + usd(a) + ' = <b>' + usd(s) + '</b>.'; }
      var sp = say.lastIndexOf('. ');
      var add = k === 'total' || k === 'first', x = k === 'first' ? b : a, y = k === 'first' ? a : b;   /* the column in the order the why says it */
      return colOf(x, y, add ? '+' : '-', s / 100, 2, { say: say.slice(sp + 2), show: '<div class="tstory">' + say.slice(0, sp + 1) + '</div>', short: 'story ' + k, why: why }); },
    /* estimate: round each to the nearest whole, then add */
    est: function () { var t1 = PV.pick([1, 2, 3, 4, 6, 7, 8, 9]), t2 = PV.pick([1, 2, 3, 4, 6, 7, 8, 9]), a = R(2, 8) * 100 + t1 * 10, b = R(1, 6) * 100 + t2 * 10,
        ra = Math.round(a / 100), rb = Math.round(b / 100);
      return { kind: 'pad', n: ra + rb, max: 2, say: 'Round each to a whole. About how much?', show: B(nat(a) + ' + ' + nat(b)), short: 'about ' + nat(a) + ' + ' + nat(b),
        why: nat(a) + ' is about ' + ra + '. ' + nat(b) + ' is about ' + rb + '. ' + ra + ' + ' + rb + ' = <b>' + (ra + rb) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: line up and add', n: 6, gen: function (k) { return [I.line, I.add, I.est, I.add, I.line, I.add][k](); } },
    { name: 'Level 2: take away', n: 6, gen: function (k) { return [I.sub, I.whole, I.add, I.sub, I.est, I.whole][k](); } },
    { name: 'Level 3: money stories', n: 6, gen: function (k) { return [function () { return I.story('total'); }, function () { return I.story('change'); }, function () { return I.story('more'); }, function () { return I.story('first'); }, I.whole, function () { return I.story(); }][k](); } }
  ];
  var checkSet = function () { return [I.line(), I.add(), I.sub(), I.whole(), I.est(), I.story()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The toy store', run: function (sc) {
    PV.show(sc, STAGE.say('Chanukah at the <em>toy store</em>!') + '<div class="scene"><img src="' + PIC.hook + '" alt="' + PIC.halt + '"><div class="side">' +
      '<p>A dreidel: $2.50.</p><p>Paint: $1.25.</p><p>How much for both?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The toy store', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: '$2.50 + $1.25. Which is right?', opts: ['$3.75', '$1.50', '$3.30'], right: 0, n: '$3.75', short: '2.50 + 1.25',
      why: 'Dollars with dollars, cents with cents: 2 + 1 = 3, 50 + 25 = 75. <b>$3.75</b>.', pay: '$3.75!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Warm-up! Which is the same as 2.5?', show: B('2.5'), opts: ['2.50', '2.05', '0.25'], right: 0, n: '2.50', short: 'same as 2.5', why: 'A 0 at the end changes nothing: <b>2.50</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 846, max: 3, say: 'Warm-up! Add.', show: B('378 + 468 = ' + Q), short: '378 + 468', why: 'Ones 16: write 6, carry 1. Tens 14: write 4, carry 1. Hundreds 8. <b>846</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: line up the points', run: function (sc) {
    G4.worked(sc, 'Add <em>2.5 + 1.25</em>.', [stack('2.5', '1.25', '+', 'point'), stack('2.50', '1.25', '+', 'point'), stack('2.50', '1.25', '+', 'point', '3.75')],
      ['Points in one line.', 'Fill the empty place: 2.50.', 'Add like whole numbers. Bring the point down.'], 'Points in a line: <b>3.75</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: take away', run: function (sc) {
    G4.worked(sc, 'Take away <em>4 − 1.3</em>.', [stack('4', '1.3', '−', 'point'), stack('4.0', '1.3', '−', 'point'), stack('4.0', '1.3', '−', 'point', '2.7')],
      ['The point in 4 is hidden.', 'Write 4 as 4.0.', 'Trade 1 whole for 10 tenths. 10 − 3 = 7.'], 'A whole gets a point and zeros: <b>2.7</b>.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: about how much', run: function (sc) {
    G4.worked(sc, 'Check <em>3.8 + 2.1</em>.', [B('3.8 + 2.1'), B('4 + 2 = 6'), stack('3.8', '2.1', '+', 'point', '5.9')],
      ['Round each to a whole.', '3.8 is about 4. 2.1 is about 2.', 'The answer 5.9 is close to 6.'], 'Close to the estimate: <b>it makes sense</b>.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the points first.', true]; PV.ask(sc, I.line(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Write 2.5 as 2.50.', true];
    PV.ask(sc, { kind: 'who', say: '2.5 + 1.25. Who\'s right?', show: B('2.5 + 1.25'),
      opts: [{ name: 'Avi', say: '1.50. I lined up the ends.', pic: PIC.avi }, { name: 'Naftali', say: '3.75. I lined up the points.', pic: PIC.naftali }, { name: 'Chaim', say: '3.30. I added 5 and 25.', pic: PIC.chaim }], right: 1,
      why: '2.5 is 2.50: 50 hundredths + 25 hundredths = 75. <b>3.75</b>. Avi put the 5 under hundredths. Chaim added 5 tenths to 25 hundredths.', pay: 'Naftali lined up the points!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill the empty place with 0.', true]; PV.ask(sc, I.add(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Give the whole a point and zeros.', true]; PV.ask(sc, I.whole(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five sales at the counter */
  var ORD = [
    ['Sale 1', function () { var it = I.add(); it.say = 'Sale 1. Two prices. Add.'; return it; }],
    ['Sale 2', function () { return I.story('change'); }],
    ['Sale 3', function () { var it = I.est(); return it; }],
    ['Sale 4', function () { return I.story('more'); }],
    ['Sale 5', function () { var it = I.whole(); it.say = 'Sale 5. Take away from the whole.'; return it; }]
  ], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'At the counter', run: function bigRun(sc) {
    var o = ORD[oi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five sales. Get each one right.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': paid!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 6 − 2.4 = 4.4. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '6 − 2.4 = 4.4 ?'),
      opts: ['He brought the 4 down. Write 6 as 6.0 first.', 'He should add, not take away.', 'He lined up the points. That is wrong.'], right: 0, n: 'brought the 4 down',
      why: '6 is 6.0. 0 tenths take away 4 tenths needs a trade: 10 − 4 = 6, and 5 − 2 = 3. <b>3.6</b>.', pay: 'Give the whole a point!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 3.6, max: 2, dec: true, say: 'Fix it. Take away.', show: stack('6.0', '2.4', '−', 'point', Q), short: '6 − 2.4', why: '6.0 − 2.4: trade a whole. <b>3.6</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'sign', a: 0.7, b: 0.65, la: '0.7', lb: '0.65', n: '>', say: 'Compare. Tap <, = or >.', short: '0.7 ? 0.65', why: '0.7 is 0.70: 70 hundredths is more than 65. <b>0.7 &gt; 0.65</b>.' },
      { kind: 'pad', n: 8, max: 2, say: 'Find the missing bottom.', show: B('1/2 = 4/?'), short: '1/2 = 4/?', why: '1 × 4 = 4, so 2 × 4 = <b>8</b>.' },
      I.sub(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pick', say: '4 equal sides, no square corners. What is it?', opts: ['A rhombus', 'A rectangle', 'A trapezoid'], right: 0, n: 'rhombus', short: 'rhombus', why: '4 equal sides with no square corners: <b>a rhombus</b>.' },
      I.add()
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Points in <em>one line</em>. Fill empty places with 0.', pic: PIC.end, alt: PIC.ealt, title: 'Your sales', home: 'Add two prices from a receipt at home.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-adec5', skill: 'I can add and subtract decimals by lining up the points.', builds: 'Decimals to thousandths, and adding in columns', grower: { label: 'Coins on the table', slots: 40 }, screens: S,
    scene: { pic: PIC.scene, alt: PIC.alt, grows: { pieces: ['/pics/m2-cut-coin-stack.webp'], size: 5, n: 14, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (i) { return [22 + (i % 7) * 9, i < 7 ? 76 : 70, 0]; }) } } }); });
})();
