/* v2/app/g6-math/exp7.js: Level 6 Math, powers and the order of operations (MATH.OPS.L07.03 on the map; 6.EE.A.1, 6.EE.A.2c).
   I can work out powers in the right order. Builds on g5-math ord6 (( ) and [ ], then × and ÷, then + and −).
   Story: the yeshiva's Chanukah sefarim sale (stacks of sefarim, boxes of donuts, rows of chairs), so every power counts something real.
   The expr kind (pv.js) now takes '^': the exponent is a small raised button; he taps it and writes what the power makes.
   Mistakes met head-on: 3⁴ is 3 × 3 × 3 × 3, not 3 × 4; the power goes before × and +; (2 + 3)² is 5², not 2² + 3².
   Big moment: five sale signs: pick the expression that tells it, then work it out. */
(function () {
  var R = PV.rnd, B = G4.big, X = PV.X, T = PV.xtxt, V = PV.xval;
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var RULE = 'The order: ( ) first. Then powers. Then × and ÷, from the left. Then + and −, from the left.';
  var P = function (b, e) { return X('^', b, e); };
  var sup = function (b, e) { return b + '<sup>' + e + '</sup>'; };
  var times = function (b, e) { return Array.from({ length: e }, function () { return b; }).join(' × '); };
  var ex = function (t, say, why) { return { kind: 'expr', t: t, n: V(t), say: say || 'Work it out. Tap what to do first.', short: T(t), why: why || T(t) + ' = <b>' + PV.fmt(V(t)) + '</b>.', whyFirst: RULE }; };
  var I = {
    /* a power is repeated multiplying: which one is 3⁴? (the other two are 3 × 4 and 4³, each right for its own power) */
    rep: function () { var b = R(2, 6), e = R(3, 5); while (e === b || (b === 2 && e === 4)) e = R(3, 5);   /* 2⁴ = 4² = 16: never offer both (MISTAKES 3) */
      return G4.shuf({ kind: 'pick', say: 'Which one is ' + sup(b, e) + '?', show: B(sup(b, e)), opts: [times(b, e)].concat(PV.pick([[b + ' × ' + e, b > e ? times(e, b) : times(b, e + 1)], [b + ' × ' + e, times(b, e - 1)], [b > e ? times(e, b) : times(b, e + 1), times(b, e + 1) === (b > e ? times(e, b) : times(b, e + 1)) ? times(b + 1, e) : times(b, e + 1)]].filter(function (w) { return w[0] !== w[1] && (w[1] !== times(b, e - 1) || b * e !== Math.pow(b, e - 1)); }))), right: 0,   /* slips: b × e, the powers swapped, one factor too few or too many; the right one at random smallest, middle or biggest (MISTAKES 3e) */ n: times(b, e), short: sup(b, e),
        why: 'The small ' + e + ' says how many ' + b + 's to multiply: <b>' + times(b, e) + '</b>. Not ' + b + ' × ' + e + '.' }); },
    /* the value of a power, one factor at a time */
    val: function () { var e = R(2, 4), b = e === 4 ? R(2, 5) : e === 3 ? R(2, 9) : R(3, 12), n = Math.pow(b, e), run = [b], k;
      for (k = 2; k <= e; k++) run.push(Math.pow(b, k));
      return ex(P(b, e), 'What is ' + sup(b, e) + '? Tap the small ' + e + '.', times(b, e) + ': ' + run.join(', ') + '. So ' + sup(b, e) + ' = <b>' + PV.fmt(n) + '</b>.'); },
    /* powers of ten: the exponent counts the zeros (both ways) */
    ten: function () { var e = R(2, 6), n = Math.pow(10, e);
      if (R(0, 1)) return { kind: 'pad', n: n, max: 7, say: 'What is ' + sup(10, e) + '?', show: B(sup(10, e) + ' = <span style="color:#e0452b">?</span>'), short: sup(10, e),
        why: times(10, e) + ' = <b>' + PV.fmt(n) + '</b>. ' + sup(10, e) + ' is 1 and <b>' + e + '</b> zeros.' };
      var f = e === 5 ? 4 : 5;
      return G4.shuf({ kind: 'pick', say: 'Write ' + PV.fmt(n) + ' as a power of 10.', show: B(PV.fmt(n)), opts: [sup(10, e), sup(e, 10), sup(10, f)], right: 0, n: '10^' + e, short: PV.fmt(n),
        why: PV.fmt(n) + ' has <b>' + e + '</b> zeros: ' + sup(10, e) + '. (' + sup(e, 10) + ' is ' + e + ' times itself 10 times.)' }); },
    /* a power inside a line with × and +: the power first */
    ord: function () { var k = R(0, 3), a = R(2, 9), b = R(2, 5), c = R(2, 6), t, why;
      if (k === 0) { t = X('+', a, X('×', P(b, 2), c)); why = 'Power first: ' + sup(b, 2) + ' = ' + b * b + '. Then × ' + c + ' = ' + b * b * c + '. Then + ' + a + ' = <b>' + V(t) + '</b>.'; }
      else if (k === 1) { t = X('×', a, P(b, 2)); why = 'Power first: ' + sup(b, 2) + ' = ' + b * b + '. Then ' + a + ' × ' + b * b + ' = <b>' + V(t) + '</b>. Not (' + a + ' × ' + b + ')<sup>2</sup>.'; }
      else if (k === 2) { b = R(2, 4); a = R(1, b * b * b - 1); t = X('−', P(b, 3), a); why = 'Power first: ' + sup(b, 3) + ' = ' + b * b * b + '. Then − ' + a + ' = <b>' + V(t) + '</b>.'; }
      else { c = R(2, 6); while (c === b) c = R(2, 6); t = X('+', P(b, 2), P(c, 2)); why = sup(b, 2) + ' = ' + b * b + '. ' + sup(c, 2) + ' = ' + c * c + '. Then add: <b>' + V(t) + '</b>.'; }
      return ex(t, null, why); },
    /* ( ) before the power */
    par: function () { var k = R(0, 2), a = R(1, 6), b = R(2, 6), c = R(2, 5), t, why, s = a + b;
      if (k === 0) { t = P(X('+', a, b, 1), 2); why = '( ) first: ' + a + ' + ' + b + ' = ' + s + '. Then ' + sup(s, 2) + ' = <b>' + s * s + '</b>. Not ' + sup(a, 2) + ' + ' + sup(b, 2) + '.'; }
      else if (k === 1) { t = X('×', c, P(X('+', a, b, 1), 2)); why = '( ) first: ' + s + '. Then ' + sup(s, 2) + ' = ' + s * s + '. Then × ' + c + ' = <b>' + V(t) + '</b>.'; }
      else { a = R(5, 9); b = R(1, a - 2); s = a - b; c = R(1, s * s - 1); t = X('−', P(X('−', a, b, 1), 2), c); why = '( ) first: ' + a + ' − ' + b + ' = ' + s + '. Then ' + sup(s, 2) + ' = ' + s * s + '. Then − ' + c + ' = <b>' + V(t) + '</b>.'; }
      return ex(t, null, why); },
    /* which do you do first? each of the three is right somewhere */
    first: function () { var k = R(0, 2), a = R(2, 9), b = R(2, 5), c = R(2, 6), t, right, why;
      if (k === 0) { t = X('+', a, X('×', P(b, 2), c)); right = 'The power'; why = 'No ( ). The power comes before × and +: ' + sup(b, 2) + ' <b>first</b>.'; }
      else if (k === 1) { t = X('×', c, P(X('+', a, b, 1), 2)); right = 'The +'; why = 'The + is inside ( ). ( ) come first: ' + a + ' + ' + b + ' <b>first</b>.'; }
      else { b = R(2, 4); t = X('+', P(X('×', b, c, 1), 2), a); right = 'The ×'; why = 'The × is inside ( ). ( ) come first: ' + b + ' × ' + c + ' <b>first</b>.'; }
      return G4.shuf({ kind: 'pick', say: 'Which do you do first?', show: B(T(t)), opts: [right].concat(['The power', 'The ×', 'The +'].filter(function (o) { return o !== right; })), right: 0, n: right, short: 'first in ' + T(t), why: why }); }
  };
  var LEVELS = [
    { name: 'Level 1: what a power means', n: 6, gen: function (k) { return [I.rep, I.val, I.ten, I.val, I.rep, I.ten][k](); } },
    { name: 'Level 2: powers in the order', n: 6, gen: function (k) { return [I.ord, I.first, I.ord, I.val, I.ord, I.first][k](); } },
    { name: 'Level 3: ( ) and powers', n: 6, gen: function (k) { return [I.par, I.ord, I.par, I.first, I.ten, I.par][k](); } }
  ];
  var checkSet = function () { return [I.rep(), I.val(), I.ten(), I.ord(), I.first(), I.par()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The sefarim sale', run: function (sc) {
    PV.show(sc, STAGE.say('The Chanukah <em>sefarim sale</em> opens tonight!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>3 tables.</p><p>Each table has 3 stacks.</p><p>Each stack has 3 sefarim.</p><p>How many sefarim?</p></div></div>');
    PV.next('Let\'s count');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The sefarim sale', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How many sefarim in all?', show: B('3 × 3 × 3'), opts: ['9', '27', '33'], right: 1, n: '27',
      why: '3 × 3 = 9 stacks. 9 × 3 = <b>27</b> sefarim. Three 3s multiplied: we write it ' + sup(3, 3) + '.', pay: '27 sefarim!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = ex(X('+', 6, X('×', 4, 5)), 'Warm-up! × goes before +.'); it.why = '4 × 5 = 20 first. Then 6 + 20 = <b>26</b>.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = ex(X('×', 2, X('−', 15, X('+', 3, 4, 1), 2)), 'Warm-up! Inside first.'); it.why = '3 + 4 = 7. 15 − 7 = 8. 2 × 8 = <b>16</b>.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a power', run: function (sc) {
    G4.worked(sc, 'A <em>power</em> multiplies a number by itself.', steps([sup(3, 4), '3 × 3 × 3 × 3', '9 × 3 × 3', '27 × 3', '81']),
      ['3 to the 4th power.', 'The big 3 is the base. The small 4 says: four 3s.', '3 × 3 = 9.', '9 × 3 = 27.', '27 × 3 = 81. Not 3 × 4!'], sup(3, 4) + ' = 3 × 3 × 3 × 3 = 81.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: powers of ten', run: function (sc) {
    G4.worked(sc, 'Powers of <em>10</em> count the zeros.', steps([sup(10, 3), '10 × 10 × 10', '1,000']),
      ['10 to the 3rd power.', 'Three 10s multiplied.', '1 and three zeros: 1,000.'], 'The small number counts the zeros: ' + sup(10, 3) + ' = 1,000.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: powers come early', run: function (sc) {
    G4.worked(sc, 'Powers come <em>before</em> × and +.', steps(['2 + ' + sup(3, 2) + ' × 4', '2 + <u>9</u> × 4', '2 + <u>36</u>', '38']),
      ['2 + ' + sup(3, 2) + ' × 4.', 'Power first: ' + sup(3, 2) + ' = 9.', 'Then ×: 9 × 4 = 36.', 'Then +: 2 + 36 = 38.'], 'Order: ( ), powers, × ÷, + −.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: ( ) still first', run: function (sc) {
    G4.worked(sc, '<em>( )</em> still go first.', steps(['(2 + 3)<sup>2</sup>', '<u>5</u><sup>2</sup>', '25']),
      ['(2 + 3) to the 2nd power.', 'Inside first: 2 + 3 = 5.', '5 × 5 = 25. Not ' + sup(2, 2) + ' + ' + sup(3, 2) + '!'], '(2 + 3)<sup>2</sup> = 25.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The small 3 says how many 4s to multiply.', false];
    var it = ex(P(4, 3), 'What is ' + sup(4, 3) + '? Tap the small 3.'); it.why = '4 × 4 = 16. 16 × 4 = <b>64</b>.'; it.pay = '64!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Power first. Then ×.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 2 × ' + sup(3, 2) + '? Who\'s right?', show: B('2 × ' + sup(3, 2)),
      opts: [{ name: 'Avrumi', say: '36', pic: PIC.avrumi }, { name: 'Binyamin', say: '18', pic: PIC.binyamin }, { name: 'Yehuda', say: '12', pic: PIC.yehuda }], right: 1,
      why: 'Power first: ' + sup(3, 2) + ' = 9. Then 2 × 9 = <b>18</b>. Avrumi did 2 × 3 first (6 × 6). Yehuda did 3 × 2 for ' + sup(3, 2) + '.', pay: 'Binyamin did the power first!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Inside the ( ) first.', true];
    var it = ex(P(X('+', 1, 3, 1), 2)); it.why = '1 + 3 = 4. Then ' + sup(4, 2) + ' = <b>16</b>.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the zeros.', true]; PV.ask(sc, I.ten(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five sale signs: the story, its expression, and two wrong ones with the same numbers (pick, then work it out) */
  var SIGN = [
    ['4 shelves. Each shelf has 4 boxes. Each box has 4 sefarim. How many sefarim?', P(4, 3), ['4 × 3', sup(3, 4)]],
    ['10 crates. Each holds 10 bags of 10 dreidels. How many dreidels?', P(10, 3), ['10 × 3', '10 + 10 + 10']],
    ['The chairs stand in a square: 6 rows of 6. There are 2 squares. How many chairs?', X('×', 2, P(6, 2)), ['(2 × 6)<sup>2</sup>', '2 × 6 × 2']],
    ['The raffle board has 3 rows of 3 boxes. Each box costs $4. A pen costs $2. He buys the pen and every box. What does he pay?', X('+', 2, X('×', P(3, 2), 4)), ['(2 + 3)<sup>2</sup> × 4', '2 + 3 × 2 × 4']],
    ['A square table: each side is 2 feet plus 3 feet. What is its area in square feet?', P(X('+', 2, 3, 1), 2), [sup(2, 2) + ' + ' + sup(3, 2), '2 + ' + sup(3, 2)]]
  ], si = 0, sst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Sale signs', run: function bigRun(sc) {
    var o = SIGN[si], v = V(o[1]), story = '<div class="tstory">' + o[0] + '</div>', hd = G4.bigHead(PIC.scene, PIC.alt, 'Five signs for the sefarim sale.'); window.__big = { ask: true }; STAGE.item();
    if (!sst) {
      var pk = G4.shuf({ kind: 'pick', say: 'Sign ' + (si + 1) + ': which one tells it?', show: story, opts: [T(o[1])].concat(o[2]), right: 0, n: T(o[1]), short: 'sign ' + (si + 1),
        why: 'It tells the sign in the right order: <b>' + T(o[1]) + '</b>.' });
      PV.ask(sc, pk, 'learn', function (ok) { if (ok) sst = 1; bigRun(sc); }, hd); return;
    }
    var it = ex(o[1], 'Sign ' + (si + 1) + ': work it out.'); it.show = story; it.pay = PV.fmt(v) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Sign ' + (si + 1), slip: T(o[1]) + ' = ' + PV.fmt(v) }); si++; sst = 0; if (si < SIGN.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '4 × ' + sup(2, 3) + ' = 512 ?'),
      opts: ['He did 4 × 2 first. The power goes first.', 'He did 2 × 3 for ' + sup(2, 3) + '.', 'Nothing. It is right.'], right: 0, n: 'multiplied first',
      why: 'Power first: ' + sup(2, 3) + ' = 8. Then 4 × 8 = 32. He did 4 × 2 = 8, then ' + sup(8, 3) + ' = 512.', pay: 'Power first!' }, 'learn', function () {
      var it = ex(X('×', 4, P(2, 3)), 'Fix it. Work out 4 × ' + sup(2, 3) + '.'); it.why = sup(2, 3) + ' = 8. 4 × 8 = <b>32</b>.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'ldiv', a: 1512, b: 36, n: 42, r: 0, say: 'Divide 1,512 ÷ 36.', short: '1,512 ÷ 36', why: '151 ÷ 36: 4. 151 − 144 = 7. 72 ÷ 36 = 2. <b>42</b>.' },
      { kind: 'mul2', a: 216, b: 34, n: 7344, say: 'Multiply 216 × 34.', short: '216 × 34', why: '216 × 4 = 864. 216 × 30 = 6,480. Add: <b>7,344</b>.' },
      ex(X('×', 3, X('+', 20, X('−', 9, 4, 1), 2)), 'Inside out: ( ), then [ ].', '9 − 4 = 5. 20 + 5 = 25. 3 × 25 = <b>75</b>.'),
      { kind: 'pad', n: 40, max: 5, say: 'What is 2,800 ÷ 70?', show: B('2,800 ÷ 70 = <span style="color:#e0452b">?</span>'), why: '280 ÷ 7 = <b>40</b>.' },
      I.ord()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Order: ( ), powers, × ÷, <em>+ −</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your sale signs', home: 'Find something stacked at home: boxes of boxes. Write it as a power.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-exp7', skill: 'I can work out powers in the right order.', builds: 'The order of operations, with ( ) and [ ]', grower: { label: 'Sefarim stacked', slots: 40 }, screens: S }); });
})();
