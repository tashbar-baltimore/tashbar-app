/* v2/app/g5-math/ufr6.js: Level 5 Math, add and take away fractions with different bottoms (program.json Level 5 "Add and subtract unlike fractions"; 5.NF.A.1, 2).
   I can add and take away fractions with different bottoms by making the bottoms the same. Builds on g4-math/efr5 (equal fractions) and g4-math/afr5 (same bottoms).
   RULES 18: the standard method only: find the smallest bottom both go into (list the times of each), rename each fraction, add or take away the tops.
   Story: Abba and the boys make the Shabbos cholent; the recipe is in cups and the cups have different sizes.
   Model: fraction bars cut again until the pieces match (1/2 and 1/3 become 3/6 and 2/6), drawn to scale; the lists of times.
   Kinds: pick (the common bottom: exactly one choice goes into both; the sum: the answer, tops and bottoms added, tops added without renaming),
   pad (the smallest common bottom; rename a/b = ?/L; a sum or difference as ?/L with L on the screen; mixed numbers 'w and ?/L'), who.
   Two-right test: in "Which bottom works for both?" only one choice is a number both bottoms go into (the product is never a decoy: it works, MISTAKES 52);
   every pad shows its bottom, so one top is right; every pick decoy is checked by its value. Stories are worked from their words alone (MISTAKES 5).
   Mistake met head-on: adding the bottoms too (1/2 + 1/3 = 2/5). Big moment: five steps of the cholent. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-frac0503-today.webp', alt: 'A boy scoops flour with a small measuring cup into a big bowl while his friend holds the flour bag',
    cups: '/pics/measuring-cups-metal.webp', calt: 'A set of metal measuring cups on a ring',
    end: '/pics/glass-measuring-cup-lines.webp', ealt: 'A clear glass measuring cup with lines and a spout, part full',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', eli: '/pics/core-f-cast-eli.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var box = function (s) { return '<div style="text-align:center">' + s + '</div>'; };
  var big = function (h) { return '<div class="num" style="text-align:center;font-size:34px">' + h + '</div>'; };
  var mn = function (w, a, b) { return '<span style="display:inline-flex;align-items:center;gap:4px;vertical-align:middle">' + w + '<span style="display:inline-flex;flex-direction:column;font-size:.62em;line-height:1.05;text-align:center"><span style="border-bottom:3px solid currentColor;padding:0 2px">' + a + '</span><span>' + b + '</span></span></span>'; };
  var bars = function (rows) { return '<div class="fbars">' + rows.map(function (r) { return '<div class="fbrow"><span class="fbl">' + r[0] + '/' + r[1] + '</span><div class="fbar">' + PV.fbarH(r[1], r[0]) + '</div></div>'; }).join('') + '</div>'; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var lcm = function (a, b) { return a * b / gcd(a, b); };
  var top = function (b) { var a; do { a = R(1, b - 1); } while (gcd(a, b) !== 1); return a; };   /* a top in lowest terms */
  var times = function (b, L) { var o = []; for (var k = b; k <= L; k += b) o.push(k); return o.join(', '); };
  /* two different bottoms whose smallest common bottom is at most 12 (and one pair of 15) */
  var PAIRS = [[2, 3], [2, 4], [2, 6], [2, 8], [3, 4], [3, 6], [4, 6], [4, 8], [2, 5], [5, 10], [3, 9], [6, 8], [3, 5], [4, 12]];
  var pair = function () { var p = PV.pick(PAIRS); return R(0, 1) ? p : [p[1], p[0]]; };
  var I = {
    /* which bottom works for both: exactly one choice is a number both go into */
    lcd: function () { var p = pair(), a = p[0], b = p[1], L = lcm(a, b), both = function (d) { return d % a === 0 && d % b === 0; },
        cand = [a + b, Math.max(a, b) * 3, Math.max(a, b) + 1, Math.min(a, b) * 5, L + Math.min(a, b), L - 1].filter(function (d, i, A) { return d > 1 && !both(d) && d !== L && A.indexOf(d) === i; });
      var opts = [L, cand[0], cand[1]];
      return { kind: 'pick', say: 'Which number can be the bottom for both?', show: big('1/' + a + ' and 1/' + b), opts: opts.map(String), right: 0, n: String(L), short: 'both ' + a + ' ' + b,
        why: L + ' is in the ' + a + 's: ' + times(a, L) + '. ' + L + ' is in the ' + b + 's: ' + times(b, L) + '. <b>' + L + '</b> works for both.' }; },
    /* the smallest bottom for both, typed */
    lcdPad: function () { var p = pair(), a = p[0], b = p[1], L = lcm(a, b);
      return { kind: 'pad', n: L, max: 2, say: 'What is the smallest bottom for both?', show: big('1/' + a + ' and 1/' + b), short: 'smallest ' + a + ' ' + b,
        why: a + 's: ' + times(a, L) + '. ' + b + 's: ' + times(b, L) + '. The first in both: <b>' + L + '</b>.' }; },
    /* rename one fraction to the common bottom */
    ren: function () { var p = pair(), b = p[0], L = lcm(p[0], p[1]); if (L === b) { b = p[1]; } var a = top(b), k = L / b;
      return { kind: 'pad', n: a * k, max: 2, say: 'Find the missing top.', show: big(a + '/' + b + ' = ?/' + L), short: a + '/' + b + ' = ?/' + L,
        why: b + ' × ' + k + ' = ' + L + '. Do the same to the top: ' + a + ' × ' + k + ' = <b>' + (a * k) + '</b>.' }; },
    /* add or take away: the common bottom is on the screen */
    add: function (sub) { var p, b1, b2, L, a, c, A, C, tries = 0;
      do { p = pair(); b1 = p[0]; b2 = p[1]; L = lcm(b1, b2); a = top(b1); c = top(b2); A = a * L / b1; C = c * L / b2; tries++; } while (sub && A <= C && tries < 80);
      if (sub && A <= C) { b1 = 4; b2 = 6; L = 12; a = 3; c = 1; A = 9; C = 2; }
      var n = sub ? A - C : A + C, op = sub ? ' − ' : ' + ';
      return { kind: 'pad', n: n, max: 2, say: sub ? 'Take away. Make the bottoms the same first.' : 'Add. Make the bottoms the same first.', show: big(a + '/' + b1 + op + c + '/' + b2 + ' = ?/' + L), short: a + '/' + b1 + op + c + '/' + b2 + ' = ?/' + L,
        why: a + '/' + b1 + ' = ' + A + '/' + L + '. ' + c + '/' + b2 + ' = ' + C + '/' + L + '. ' + A + op + C + ' = ' + n + ': <b>' + n + '/' + L + '</b>.' }; },
    sub: function () { return I.add(true); },
    /* the sum picked: the answer; tops and bottoms added; tops added over the common bottom without renaming (values all different) */
    pick: function () { var p = pair(), b1 = p[0], b2 = p[1], L = lcm(b1, b2), a = top(b1), c = top(b2), n = a * L / b1 + c * L / b2,
        cand = [[n, L], [a + c, b1 + b2], [a + c, L], [n + 1, L], [n, b1 + b2]], opts = [];
      cand.forEach(function (x) { if (opts.length < 3 && !opts.some(function (y) { return y[0] * x[1] === x[0] * y[1]; })) opts.push(x); });
      return { kind: 'pick', say: 'Add. Which one is right?', show: big(a + '/' + b1 + ' + ' + c + '/' + b2), opts: opts.map(function (x) { return x[0] + '/' + x[1]; }), right: 0, n: n + '/' + L, short: a + '/' + b1 + ' + ' + c + '/' + b2,
        why: a + '/' + b1 + ' = ' + (a * L / b1) + '/' + L + '. ' + c + '/' + b2 + ' = ' + (c * L / b2) + '/' + L + '. Add the tops: <b>' + n + '/' + L + '</b>.' }; },
    /* a cholent story, worked from its words */
    story: function (kind) { var T = [['barley', 'beans', 2, 3], ['beans', 'rice', 3, 4], ['oil', 'water', 2, 5], ['barley', 'beans', 4, 6], ['rice', 'barley', 2, 8]],
        add = kind == null ? R(0, 1) : kind, t = PV.pick(T), b1 = t[2], b2 = t[3], L = lcm(b1, b2), a, c, A, C, n;
      if (add) { a = top(b1); c = top(b2); }
      else { do { a = top(b1); c = top(b2); } while (a * L / b1 <= c * L / b2); }
      A = a * L / b1; C = c * L / b2; n = add ? A + C : A - C;
      var tale = add ? 'Abba puts in ' + a + '/' + b1 + ' cup of ' + t[0] + '. Then he adds ' + c + '/' + b2 + ' cup of ' + t[1] + '.'
        : 'The cup has ' + a + '/' + b1 + ' cup of ' + t[0] + '. Abba uses ' + c + '/' + b2 + ' cup.';
      return { kind: 'pad', n: n, max: 2, say: add ? 'How much in all?' : 'How much is left?', show: '<div class="tstory">' + tale + '</div>' + big('?/' + L + ' cup'), short: a + '/' + b1 + (add ? ' + ' : ' − ') + c + '/' + b2 + ' = ?/' + L,
        why: a + '/' + b1 + ' = ' + A + '/' + L + '. ' + c + '/' + b2 + ' = ' + C + '/' + L + '. ' + A + (add ? ' + ' : ' − ') + C + ' = ' + n + ': <b>' + n + '/' + L + ' cup</b>.' }; },
    /* mixed numbers: wholes with wholes, pieces renamed and added (the pieces stay under 1) */
    mix: function () { var p, b1, b2, L, a, c, A, C, tries = 0;
      do { p = pair(); b1 = p[0]; b2 = p[1]; L = lcm(b1, b2); a = top(b1); c = top(b2); A = a * L / b1; C = c * L / b2; tries++; } while (A + C >= L && tries < 50);
      if (A + C >= L) { b1 = 2; b2 = 3; L = 6; a = 1; c = 1; A = 3; C = 2; }
      var w1 = R(1, 3), w2 = R(1, 3), W = w1 + w2, n = A + C;
      return { kind: 'pad', n: n, max: 2, say: 'Add the wholes. Then add the pieces.', show: big(mn(w1, a, b1) + ' + ' + mn(w2, c, b2) + ' = ' + mn(W, '?', L)), short: w1 + ' and ' + a + '/' + b1 + ' + ' + w2 + ' and ' + c + '/' + b2 + ' = ' + W + ' and ?/' + L,
        why: 'Wholes: ' + w1 + ' + ' + w2 + ' = ' + W + '. Pieces: ' + A + '/' + L + ' + ' + C + '/' + L + ' = ' + n + '/' + L + '. <b>' + W + ' and ' + n + '/' + L + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: find the bottom', n: 6, gen: function (k) { return [I.lcd, I.ren, I.lcdPad, I.ren, I.lcd, I.add][k](); } },
    { name: 'Level 2: add and take away', n: 6, gen: function (k) { return [I.sub, I.add, I.pick, I.add, I.sub, I.story][k](); } },
    { name: 'Level 3: stories and mixed numbers', n: 6, gen: function (k) { return [I.mix, I.story, I.pick, I.story, I.sub, I.mix][k](); } }
  ];
  var checkSet = function () { return [I.lcd(), I.add(), I.sub(), I.pick(), I.story(), I.mix()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Shabbos cholent', run: function (sc) {
    PV.show(sc, STAGE.say('Making the <em>Shabbos cholent</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The recipe is in cups.</p><p>Our cups are different sizes.</p><p>How do we add them?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Shabbos cholent', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'We need 1/2 cup. We only have a 1/4 cup. How many times do we fill it?', show: bars([[1, 2], [2, 4]]), opts: ['2 times', '1 time', '4 times'], right: 0, n: '2 times',
      why: '1/2 = 2/4. Two 1/4 cups fill 1/2 cup: <b>2 times</b>.', pay: '2 times!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Warm-up! Find the missing top.', show: big('3/4 = ?/8'), short: '3/4 = ?/8', why: '4 × 2 = 8, so 3 × 2 = <b>6</b>. 3/4 = 6/8.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up! Add. The bottom stays.', show: big('3/10 + 4/10 = ?/10'), short: '3/10 + 4/10 = ?/10', why: '3 + 4 = 7 pieces of tenths: <b>7/10</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the same size', run: function (sc) {
    G4.worked(sc, 'Add <em>1/2 + 1/3</em>.', [bars([[1, 2], [1, 3]]), bars([[3, 6], [2, 6]]), bars([[5, 6]])],
      ['Halves and thirds are different sizes. We cannot count them yet.', 'Cut both into sixths. 1/2 = 3/6. 1/3 = 2/6.', 'Now the pieces match: 3 + 2 = 5. 5/6.'], 'Make the pieces the same size. <b>Then add the tops.</b>');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: find the bottom', run: function (sc) {
    G4.worked(sc, 'A bottom for <em>1/4 and 1/6</em>.', [box(big('4: 4, 8, 12')), box(big('4: 4, 8, 12<br>6: 6, 12')), box(big('<b>12</b>'))],
      ['Count by 4s: 4, 8, 12.', 'Count by 6s: 6, 12.', '12 is the first number in both lists.'], 'Count by each bottom. <b>The first number in both lists is the bottom.</b>');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the steps', run: function (sc) {
    G4.worked(sc, 'Take away <em>3/4 − 1/6</em>.', [box(big('3/4 − 1/6')), box(big('9/12 − 1/6')), box(big('9/12 − 2/12')), box(big('9/12 − 2/12 = 7/12'))],
      ['The bottom for 4 and 6 is 12.', '4 × 3 = 12, so 3 × 3 = 9. 3/4 = 9/12.', '6 × 2 = 12, so 1 × 2 = 2. 1/6 = 2/12.', 'Take away the tops: 9 − 2 = 7. 7/12.'], 'Same bottom first. <b>Then add or take away the tops.</b>');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: mixed numbers', run: function (sc) {
    G4.worked(sc, 'Add <em>1 and 1/2 + 2 and 1/3</em>.', [box(big(mn(1, 1, 2) + ' + ' + mn(2, 1, 3))), box(big(mn(1, 3, 6) + ' + ' + mn(2, 2, 6))), box(big('= ' + mn(3, 5, 6)))],
      ['Add the wholes: 1 + 2 = 3.', 'Make the bottoms the same: 3/6 and 2/6.', 'Add the pieces: 5/6. In all: 3 and 5/6.'], 'Wholes with wholes. <b>Pieces with the same bottom.</b>');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count by each bottom. Which number is in both?', true]; PV.ask(sc, I.lcd(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Are the pieces the same size?', true];
    PV.ask(sc, { kind: 'who', say: '1/2 + 1/4 = ? Who\'s right?', show: bars([[1, 2], [1, 4]]),
      opts: [{ name: 'Avi', say: '2/6: I added the tops and the bottoms.', pic: PIC.avi }, { name: 'Chaim', say: '3/4: 1/2 is 2/4, and 2/4 + 1/4 = 3/4.', pic: PIC.chaim }, { name: 'Eli', say: '2/4: 1 + 1 = 2 fourths.', pic: PIC.eli }], right: 1,
      why: '1/2 = 2/4. 2/4 + 1/4 = <b>3/4</b>. Avi added the bottoms. Eli did not change the 1/2.', pay: 'Chaim made the pieces match!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Change both to the bottom you see. Then add.', true]; PV.ask(sc, I.add(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['In all: add. Left: take away.', true]; PV.ask(sc, I.story(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five steps of the cholent */
  var REC = [
    ['Barley and beans', function () { return I.story(1); }],
    ['Water', function () { var it = I.add(); it.say = 'Water. Add. Make the bottoms the same first.'; return it; }],
    ['What is left', function () { return I.story(0); }],
    ['Spices', function () { var it = I.ren(); it.say = 'Spices. Find the missing top.'; return it; }],
    ['Two pots', function () { var it = I.mix(); it.say = 'Two pots. Add the wholes, then the pieces.'; return it; }]
  ], ri = 0;
  S.push({ id: 'big', sec: 'build', label: 'Abba\'s cholent', run: function bigRun(sc) {
    var o = REC[ri], it = o[1](), hd = G4.bigHead(PIC.cups, PIC.calt, 'Five steps of the cholent.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': in the pot!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short).replace('?', String(it.n)) }); ri++; if (ri < REC.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 1/2 + 1/3 = 2/5. What went wrong?', show: '<div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div style="min-width:240px">' + bars([[1, 2], [1, 3]]) + '</div></div>',
      opts: ['He added the bottoms. Make them the same first.', 'He should multiply the tops.', 'Halves and thirds cannot be added.'], right: 0, n: 'added the bottoms',
      why: 'Halves and thirds are different sizes. Make them sixths: 3/6 + 2/6 = 5/6. 2/5 is even less than 1/2!', pay: 'Same bottom first!' }, 'learn', function () {
      var it = { kind: 'pad', n: 5, max: 1, say: 'Fix it. 1/2 + 1/3 = ?/6.', show: big('1/2 + 1/3 = ?/6'), short: '1/2 + 1/3 = ?/6', why: '1/2 = 3/6. 1/3 = 2/6. 3 + 2 = <b>5</b>. 5/6.' }; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 8, max: 2, say: 'Find the missing top.', show: G4.big('2/3 = ?/12'), short: '2/3 = ?/12', why: '3 × 4 = 12, so 2 × 4 = <b>8</b>.' },
      { kind: 'pad', n: 1500, max: 4, say: 'Multiply.', show: G4.big('125 × 12'), short: '125 × 12', why: 'Row 1: 125 × 2 = 250. Row 2: 125 × 10 = 1,250. 250 + 1,250 = <b>1,500</b>.' },
      I.add(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 7, max: 1, say: 'Add. The bottom stays.', show: G4.big('3/8 + 4/8 = ?/8'), short: '3/8 + 4/8 = ?/8', why: '3 + 4 = <b>7</b>. 7/8.' },
      { kind: 'pad', n: 7, max: 2, say: 'Change it to a fraction.', show: G4.big(mn(1, 3, 4) + ' = ?/4'), short: '1 and 3/4 = ?/4', why: '1 × 4 = 4. 4 + 3 = <b>7</b>. 7/4.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Make the bottoms the same. <em>Then add the tops.</em>', pic: PIC.end, alt: PIC.ealt, title: 'Your Shabbos cholent', home: 'Find a 1/2 cup and a 1/4 cup. How many 1/4 cups fill the 1/2 cup?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cups, PIC.calt]], id: 'g5-ufr6', skill: 'I can add and take away fractions with different bottoms.', builds: 'Equal fractions and adding with the same bottom (Level 4)', grower: { label: 'Cups in the pot', slots: 40 }, screens: S }); });
})();
