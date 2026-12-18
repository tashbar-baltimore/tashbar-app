/* v2/app/g4-math/cmp5.js: Grade 4 Math, times as many: compare with the bar model (MATH.OPS.L05.04; 4.OA.A.1-2, the 1.0 ladder).
   I can use a bar model to solve "times as many". Builds on g4-math expr5 (expressions) and fact12 (facts to 12).
   Story: kugel for a sheva brachos. Kind `barq` with rows: each box is the same size, so "3 times as many" is 3 boxes.
   Big moment: five kugel orders, each a bar model he reads, picks the sign for and works out. Part two: The Sky Bridges, level TA. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-ops0504-today.webp', alt: 'Boys compare one kugel pan on one side with a row of kugel pans on the other', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  var NM = [['Eli', 'Avi'], ['Shloimy', 'Mendy'], ['Yossi', 'Baruch'], ['Dovi', 'Akiva'], ['Zevi', 'Hillel']];
  var rep = function (v, k) { var a = []; for (var i = 0; i < k; i++) a.push(v); return a; };
  var I = {
    /* find the bigger amount: k boxes of v */
    big: function (k, v, nm) { k = k || R(2, 6); v = v || R(3, 12); nm = nm || PV.pick(NM);
      return { kind: 'barq', rows: [[nm[0], [v], ''], [nm[1], rep(v, k), 'n']], op: '×', a: k, b: v, n: k * v, say: nm[1] + ' has ' + k + ' times as many as ' + nm[0] + '. Find n.', short: k + ' times as many as ' + v,
        why: k + ' same boxes of ' + v + ': n = ' + k + ' × ' + v + ' = <b>' + k * v + '</b>.' }; },
    /* find the smaller amount: the big one is k boxes, all n */
    small: function (k, v, nm) { k = k || R(2, 6); v = v || R(3, 12); nm = nm || PV.pick(NM);
      return { kind: 'barq', rows: [[nm[0], ['n'], ''], [nm[1], rep('n', k), k * v]], op: '÷', a: k * v, b: k, n: v, say: nm[1] + ' has ' + k * v + '. That is ' + k + ' times as many as ' + nm[0] + '. Find n.', short: k * v + ' is ' + k + ' times n',
        why: k * v + ' is ' + k + ' same boxes. One box: ' + k * v + ' ÷ ' + k + ' = <b>' + v + '</b>.' }; },
    /* how many times as many? */
    times: function () { var k = R(2, 9), v = R(3, 9), nm = PV.pick(NM);
      return { kind: 'pad', n: k, say: nm[1] + ' has ' + k * v + '. ' + nm[0] + ' has ' + v + '. How many times as many?', show: Q(k * v + ' = ? × ' + v), short: k * v + ' is ? times ' + v,
        why: 'How many ' + v + 's make ' + k * v + '? ' + k * v + ' ÷ ' + v + ' = <b>' + k + '</b>. So ' + k + ' times as many.' }; },
    /* times as many, or more than? Every choice uses the same two numbers */
    which: function () { var k = R(3, 6), v = R(7, 12), nm = PV.pick(NM), more = R(0, 1), right = more ? v + ' + ' + k + ' = ' + (v + k) : k + ' × ' + v + ' = ' + k * v;
      return G4.shuf({ kind: 'pick', say: 'Which finds what ' + nm[1] + ' has?', show: '<div class="tstory">' + nm[0] + ' has ' + v + '. ' + nm[1] + ' has ' + (more ? k + ' more than ' + nm[0] : k + ' times as many as ' + nm[0]) + '.</div>',
        opts: [right, more ? k + ' × ' + v + ' = ' + k * v : v + ' + ' + k + ' = ' + (v + k), v + ' − ' + k + ' = ' + (v - k)], right: 0, n: right, short: more ? k + ' more than ' + v : k + ' times as many as ' + v,
        why: (more ? k + ' more: add ' + k + '. ' : k + ' times as many: ' + k + ' same boxes of ' + v + '. ') + '<b>' + right + '</b>.' }); },
    /* say it as an equation */
    eq: function () { var k = R(3, 9), v = R(3, 9), right = k * v + ' = ' + k + ' × ' + v;
      return G4.shuf({ kind: 'pick', say: 'Which says it?', show: '<div class="tstory">' + k * v + ' is ' + k + ' times as many as ' + v + '.</div>', opts: [right, k * v + ' = ' + k + ' + ' + v, v + ' = ' + k + ' × ' + k * v], right: 0, n: right, short: 'equation ' + right,
        why: k + ' times as many as ' + v + ' is ' + k + ' × ' + v + ': <b>' + right + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: find the bigger one', n: 4, gen: function (k) { return [function () { return I.big(); }, I.eq, function () { return I.big(); }, I.which][k](); } },
    { name: 'Level 2: find the smaller one', n: 4, gen: function (k) { return [function () { return I.small(); }, function () { return I.big(); }, function () { return I.small(); }, I.which][k](); } },
    { name: 'Level 3: how many times?', n: 4, gen: function (k) { return [I.times, function () { return I.small(); }, I.times, I.eq][k](); } }
  ];
  var checkSet = function () { return [I.big(), I.small(), I.which(), I.times(), I.eq(), I.small()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Kugel for the simcha', run: function (sc) {
    PV.show(sc, STAGE.say('Kugel for the <em>sheva brachos</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The Cohens bake 2 kugels.</p><p>The caterer bakes 4 times as many.</p><p>How many is that?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Kugel for the simcha', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: '4 times as many as 2. Which is it?', show: '<div class="tstory">The Cohens bake 2 kugels. The caterer bakes 4 times as many.</div>', opts: ['2 and 4 more: 6 kugels', '4 groups of 2: 8 kugels', '4 less 2: 2 kugels'], right: 1, n: '8 kugels',
      why: '4 times as many as 2 is 4 groups of 2: 4 × 2 = <b>8 kugels</b>.', pay: '8 kugels!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'expr', t: PV.X('−', 30, PV.X('×', 3, 6, 1)), n: 12, say: 'Warm-up! Work it out.', short: '30 − (3 × 6)', why: 'First 3 × 6 = 18. Then 30 − 18 = <b>12</b>.' }; it.pay = '12!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 9, say: 'Warm-up! What is 72 ÷ 8?', show: Q('72 ÷ 8 = ?'), why: '8 × 9 = 72: <b>9</b>.', pay: '9!' }, 'learn', PV.go);
  } });
  var bars = function (rows) { return '<div class="barq bqcmp">' + rows.map(function (r) { return '<div class="bqrow"><span class="bqn">' + r[0] + '</span><div class="bqbx">' + r[1].map(function (v) { var h = String(v).charAt(0) === '+'; return '<div class="bqp' + (h ? ' half' : '') + '">' + (v === 'n' ? '<b class="blet">n</b>' : h ? String(v).slice(1) : v) + '</div>'; }).join('') + '</div><span class="bqt">' + (r[2] !== '' ? '= ' + (r[2] === 'n' ? '<b class="blet">n</b>' : r[2]) : '') + '</span></div>'; }).join('') + '</div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: times as many', run: function (sc) {
    G4.worked(sc, '<em>Times as many</em> means same-size boxes.', bars([['Eli', [6], ''], ['Avi', [6, 6, 6], 'n']]),
      ['Eli has 6. That is one box.', 'Avi has 3 times as many: 3 boxes of 6.', 'The letter n stands for what we need: Avi\'s number.', 'n = 3 × 6 = 18. Avi has 18.'], 'n = 3 × 6 = 18.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: find one box', run: function (sc) {
    G4.worked(sc, 'Know the big bar? <em>Divide</em> to find one box.', bars([['Yossi', ['n'], ''], ['Baruch', ['n', 'n', 'n', 'n'], 20]]),
      ['Baruch has 20. That is 4 same boxes.', 'Each box is n.', 'n = 20 ÷ 4 = 5.', 'Yossi has 5. Check: 4 × 5 = 20.'], 'n = 20 ÷ 4 = 5.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: times or more?', run: function (sc) {
    G4.worked(sc, '<em>3 times as many</em> is not <em>3 more</em>.', bars([['Eli', [6], ''], ['3 more', [6, '+3'], 9], ['3 times', [6, 6, 6], 18]]),
      ['Eli has 6.', '3 more than 6: add. 6 + 3 = 9.', '3 times as many as 6: 3 boxes. 3 × 6 = 18.', 'Read the words. Then pick the sign.'], 'Times as many: ×. More than: +.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['5 same boxes of 7. Which sign?', false]; var it = I.big(5, 7, ['Shloimy', 'Mendy']); it.pay = '35!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Times as many: how many boxes?', true];
    PV.ask(sc, { kind: 'who', say: 'Zevi has 5. Hillel has 4 times as many. Who\'s right?', show: B('4 times as many as 5'),
      opts: [{ name: 'Dovid', say: '4 × 5 = 20: four 5s', pic: PIC.dovid }, { name: 'Chaim', say: '5 + 4 = 9', pic: PIC.chaim }, { name: 'Eli', say: '4 + 4 + 4 + 4 = 16', pic: PIC.eli }], right: 0,
      why: '4 times as many is 4 boxes of 5: 4 × 5 = <b>20</b>. 5 + 4 is "4 more". Eli made groups of 4, not of 5.', pay: 'Dovid made 4 boxes!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['24 in 3 same boxes. One box is?', true]; PV.ask(sc, I.small(3, 8, ['Zevi', 'Hillel']), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['How many 6s make 42?', true];
    PV.ask(sc, { kind: 'pad', n: 7, say: 'Akiva has 42. Dovi has 6. How many times as many?', show: Q('42 = ? × 6'), why: '42 ÷ 6 = <b>7</b>. 7 times as many.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five kugel orders: [who bakes less, who bakes more, k, one box, find the big (1) or the small (0)] */
  var ORD = [['The Cohens', 'The caterer', 4, 3, 1], ['Bubby', 'The shul', 6, 4, 1], ['Mrs. Katz', 'The caterer', 3, 8, 0], ['The Levys', 'The hall', 5, 6, 0], ['Zeidy', 'The yeshiva', 9, 4, 1]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Kugel orders', run: function bigRun(sc) {
    var o = ORD[oi], nm = [o[0], o[1]]; window.__big = { ask: true }; STAGE.item();
    var it = o[4] ? I.big(o[2], o[3], nm) : I.small(o[2], o[3], nm);
    it.say = 'Order ' + (oi + 1) + ': find n.'; it.show = '<div class="tstory">' + (o[4] ? o[0] + (/^The .*s$/.test(o[0]) ? ' bake ' : ' bakes ') + o[3] + ' kugels. ' + o[1] + ' bakes ' + o[2] + ' times as many.' : o[1] + ' bakes ' + o[2] * o[3] + ' kugels. That is ' + o[2] + ' times as many as ' + o[0].replace(/^The /, 'the ') + '.') + '</div>'; it.pay = (o[4] ? o[2] * o[3] : o[3]) + ' kugels!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0] + ' and ' + o[1], slip: o[2] * o[3] + ' = ' + o[2] + ' × ' + o[3] }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five kugel orders. Read each bar.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '8 times as many as 4 = 12 ?'),
      opts: ['He did 8 × 4.', 'Nothing. It is right.', 'He added 8 more.'], right: 2, n: 'added',
      why: '8 + 4 = 12 is "8 more". 8 times as many is 8 boxes of 4: 8 × 4 = 32.', pay: '8 boxes of 4!' }, 'learn', function () {
      var it = I.big(8, 4, ['Eli', 'Avi']); it.say = 'Fix it. Avi has 8 times as many as Eli. Find n.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'expr', t: PV.X('×', PV.X('+', 4, 5, 1), 6), n: 54, say: 'Work it out. Tap the sign to do first.', short: '(4 + 5) × 6', why: 'First 4 + 5 = 9. Then 9 × 6 = <b>54</b>.' },
      { kind: 'pad', n: 144, say: 'What is 12 × 12?', show: Q('12 × 12 = ?'), why: '12 × 10 = 120. 12 × 2 = 24. <b>120 + 24 = 144</b>.' },
      { kind: 'col', op: '+', a: 48275, b: 36518, n: 84793, max: 6, say: 'Add in columns.', why: '48,275 + 36,518 = <b>84,793</b>.' },
      { kind: 'pad', n: 600000, max: 6, say: 'Round 563,909 to the nearest hundred thousand.', show: B('563,909'), why: '563,909 is past 550,000, halfway: <b>600,000</b>.' },
      I.big()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Times as many: <em>same-size boxes</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your kugel orders', home: 'Find something at home that is 2 times as long as your hand.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], ['/pics/core-math-ops0502-today.webp', 'A grandfather puts rugelach from a tray into small boxes for his grandsons']], id: 'g4-cmp5', skill: 'I can use a bar model to solve "times as many".', builds: 'Expressions with ( ), and facts to 12', grower: { label: 'Kugels baked', slots: 40 }, screens: S }); });
})();
