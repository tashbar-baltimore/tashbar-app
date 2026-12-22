/* v2/app/g8-math/real9.js: Level 8 Math, rational and irrational numbers (MATH.NUM.L09.01 on the map; 8.NS.A.1, Pre-Algebra ch. 9).
   I can tell a rational number from an irrational one. Builds on g8-math root9 (square roots).
   Story: in the beis medrash Shmuli and Eli measure the long table, then the slant across a square tile: √2 m, a number
   that never ends and never repeats.
   Model (traditional, RULES 18): a rational number can be written as a fraction of whole numbers (3/4, −2 = −2/1,
   0.25 = 1/4, 0.333... = 1/3): its decimal ends or repeats. An irrational number cannot: its decimal goes on with no
   pattern (√2 = 1.41421356..., π = 3.14159...). √ of a perfect square is whole (√49 = 7); √ of any other whole number is irrational.
   Kinds: pick by kind (whole number, rational but not whole, irrational), pick by value (which is irrational / rational),
   pad (count, write as a fraction), pick then pad (big moment), who.
   Mistake met head-on: "0.333... goes on forever, so it is irrational" (it repeats: 1/3). Big moment: five lengths in the beis medrash.
   Two-right test (PROMPT-V6 section 4): the three kinds never overlap (whole numbers 0, 1, 2 ...; every other rational;
   irrational), and each number shown fits one; the which-is pick has one of its kind and two of the other kind.
   Every key is checked from the screen by docs/v2-all/program/l8-checks/chkl8b.js.
   Who's right? turn: Yehuda (exp9 Dovid, nonlin9 Avrumi, root9 Binyamin). Oops: Binyamin. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-meas0402-today.webp', alt: 'Two boys stretch a measuring tape along a long table in a beis medrash',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 20 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var Bl = function (t) { return t.length > 14 ? B('<span style="font-size:.5em;white-space:nowrap">' + t + '</span>') : Bs(t); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var KIND = ['A whole number', 'Rational, not whole', 'Irrational'];
  var nsq = function () { var n = R(2, 99); while (Math.sqrt(n) % 1 === 0) n = R(2, 99); return n; };
  /* a number of kind k (0 whole, 1 rational not whole, 2 irrational), as the screen writes it */
  var mk = function (k) { var a = R(2, 9), b;
    if (k === 0) return PV.pick([String(R(0, 30)), '√' + a * a, (a * 4) + '/4', a + '.0']);
    if (k === 1) { b = PV.pick([2, 4, 5]); return PV.pick(['−' + R(1, 20), (a * b + 1) + '/' + b, '0.' + R(1, 9) + '5', '0.' + PV.pick(['333', '666', '1818', '2727', '4545']) + '...', '−' + a + '.5']); }
    return PV.pick(['√' + nsq(), 'π', '√' + nsq(), R(2, 5) + 'π']); };
  var I = {
    /* what kind of number? */
    name: function (t) { var k = t === undefined ? R(0, 2) : t, s = mk(k);
      var w = [(s === '0' ? 'It is zero' : /\./.test(s) ? s + ' = ' + (+s) : 'It is a count') + ': <b>a whole number</b>.', 'It is a fraction of whole numbers, but not whole: <b>rational, not whole</b>.', 'It cannot be a fraction. It never ends or repeats: <b>irrational</b>.'][k];
      if (/^√/.test(s) && k === 0) w = s + ' = ' + Math.sqrt(+s.slice(1)) + ': <b>a whole number</b>.';
      if (/\/4$/.test(s) && k === 0) w = s + ' = ' + (+s.split('/')[0] / 4) + ': <b>a whole number</b>.';
      return G4.shuf({ kind: 'pick', say: 'What kind of number is it?', show: Bs(s), opts: KIND.slice(), right: k, n: KIND[k], short: 'kind ' + s, why: w }); },
    /* which is irrational? */
    irr: function () { var a = R(2, 12), x = '√' + nsq();
      return G4.shuf({ kind: 'pick', say: 'Which is irrational?', show: tell('Two of them are rational.'), opts: [x, '√' + a * a, mk(1)], right: 0, n: x, short: 'irr ' + x,
        why: x.slice(1) + ' is not a perfect square, so <b>' + x + '</b> is irrational. √' + a * a + ' = ' + a + '.' }); },
    /* which is rational? */
    rat: function () { var a = R(2, 12), y = PV.pick(['√' + a * a, mk(1)]), z = '√' + nsq(), q = PV.pick(['π', '√' + nsq()]); while (q === z) q = 'π';
      return G4.shuf({ kind: 'pick', say: 'Which is rational?', show: tell('Two of them are irrational.'), opts: [y, z, q], right: 0, n: y, short: 'rat ' + y,
        why: '<b>' + y + '</b> can be written as a fraction. ' + z + ' and ' + q + ' cannot.' }); },
    /* how many are irrational? */
    count: function () { var ks = [0, 1, 2, 2, R(0, 2)].sort(function () { return Math.random() - 0.5; }).slice(0, 4), L = ks.map(mk);
      var n = ks.filter(function (k) { return k === 2; }).length;
      return { kind: 'pad', n: n, max: 1, say: 'How many are irrational?', show: Bs(L[0] + ',  ' + L[1] + ',') + Bs(L[2] + ',  ' + L[3]), short: 'count ' + L.join(','), why: 'Irrational: ' + (n ? L.filter(function (s, i) { return ks[i] === 2; }).join(', ') : 'none') + '. That is <b>' + n + '</b>.' }; },
    /* a decimal that ends, as a fraction */
    frac: function () { var c = PV.pick([[0.75, 4, 3, 0], [0.25, 4, 1, 0], [0.2, 5, 1, 0], [0.4, 5, 2, 0], [0.6, 5, 3, 0], [0.8, 5, 4, 0], [0.125, 8, 1, 0], [0.375, 8, 3, 0], [1.5, 2, 3, 0], [2.5, 2, 5, 0], [0.5, 2, 1, 1], [0.2, 5, 1, 1], [0.25, 4, 1, 1], [0.125, 8, 1, 1]]);
      if (c[3]) return { kind: 'pad', n: c[1], max: 2, say: 'Write it as a fraction. What is missing?', show: Bs(c[0] + ' = ' + c[2] + '/' + Q), short: c[0] + ' = 1/?', why: c[0] + ' = ' + c[2] + ' ÷ <b>' + c[1] + '</b>.' };
      return { kind: 'pad', n: c[2], max: 2, say: 'Write it as a fraction. What is missing?', show: Bs(c[0] + ' = ' + Q + '/' + c[1]), short: c[0] + ' = ?/' + c[1], why: c[0] + ' × ' + c[1] + ' = <b>' + c[2] + '</b>.' }; }
  };
  /* ---- ON THE TABLE (M678-S1 2026-12-22, check S1). He sorts number cards into piles laid out on the beis medrash table (whole
     number / rational, not whole / irrational; on Level 2 just rational / irrational), and taps every irrational (or every rational)
     number in a row of cards. Each card is one he must think about: √49 is whole, 0.333... repeats so it is rational, √50 is not. ---- */
  var PL3 = [{ x: 17, y: 60, w: 31, h: 36 }, { x: 50, y: 60, w: 31, h: 36 }, { x: 83, y: 60, w: 31, h: 36 }], PL2 = [{ x: 27, y: 60, w: 42, h: 36 }, { x: 73, y: 60, w: 42, h: 36 }];   /* x is the middle of each pile */
  var cardsOf = function (ks) { var out = [], seen = {}; ks.forEach(function (k) { var c, t = 0; do { c = mk(k); } while (seen[c] && ++t < 30); seen[c] = 1; out.push([c, k]); }); return out; };
  var reason = function (c, k) { return k === 2 ? c + ' never ends or repeats' : /^√/.test(c) ? c + ' = ' + Math.sqrt(+c.slice(1)) : /\.\.\.$/.test(c) ? c + ' repeats' : c; };
  I.S3 = function () { var ks = [0, 1, 2, R(0, 2), R(0, 2)].sort(function () { return Math.random() - .5; }), cs = cardsOf(ks);
    return { kind: 'sort', act: true, say: 'Put each number in its pile.', bins: KIND.slice(), places: PL3, cards: cs, n: cs.map(function (c) { return c[1]; }).join(''), short: 'sort ' + cs.map(function (c) { return c[0]; }).join(', '),
      why: KIND.map(function (b, j) { var m = cs.filter(function (c) { return c[1] === j; }); return m.length ? b + ': <b>' + m.map(function (c) { return c[0]; }).join(', ') + '</b>' : ''; }).filter(Boolean).join('. ') + '.' }; };
  I.S2 = function () { var ks = [0, 1, 2, 2, R(0, 2)].sort(function () { return Math.random() - .5; }), cs = cardsOf(ks).map(function (c) { return [c[0], c[1] === 2 ? 1 : 0]; });
    return { kind: 'sort', act: true, say: 'Rational or irrational? Sort them.', bins: ['Rational', 'Irrational'], places: PL2, cards: cs, n: cs.map(function (c) { return c[1]; }).join(''), short: 'sort2 ' + cs.map(function (c) { return c[0]; }).join(', '),
      why: 'Rational (a fraction): <b>' + cs.filter(function (c) { return !c[1]; }).map(function (c) { return c[0]; }).join(', ') + '</b>. Irrational: <b>' + cs.filter(function (c) { return c[1]; }).map(function (c) { return c[0]; }).join(', ') + '</b>.' }; };
  I.F = function (want) { var ni = R(1, 3), ks = []; for (var i = 0; i < 5; i++) ks.push(i < ni ? 2 : R(0, 1)); var cs = cardsOf(ks.sort(function () { return Math.random() - .5; })),
      hit = cs.filter(function (c) { return want === 'irr' ? c[1] === 2 : c[1] !== 2; }).map(function (c) { return c[0]; });
    return { kind: 'findall', cards: cs.map(function (c) { return c[0]; }), find: hit, say: want === 'irr' ? 'Tap every irrational number.' : 'Tap every rational number.', short: (want === 'irr' ? 'irr ' : 'rat ') + cs.map(function (c) { return c[0]; }).join(','),
      why: (want === 'irr' ? 'Irrational: <b>' : 'Rational: <b>') + hit.join(', ') + '</b>. ' + cs.map(function (c) { return reason(c[0], c[1]); }).filter(function (t, i) { return /=|repeats/.test(t); }).join('. ') }; };
  /* kinds from a bag: every three draws hold each kind once, and the order changes (MISTAKES 3d: no slot always the same answer) */
  var bagK = [], kb = function () { if (!bagK.length) bagK = [0, 1, 2].sort(function () { return Math.random() - .5; }); return bagK.pop(); };
  var LEVELS = [
    { name: 'Level 1: fraction or not', n: 6, gen: function (k) { return [I.S3, I.frac, I.S3, function () { return I.name(kb()); }, I.S3, I.frac][k](); } },
    { name: 'Level 2: roots and π', n: 6, gen: function (k) { return [function () { return I.F('irr'); }, I.S2, function () { return I.F('rat'); }, function () { return I.F('irr'); }, I.frac, I.S2][k](); } },
    { name: 'Level 3: sort them all', n: 6, gen: function (k) { return [I.S3, function () { return I.F('irr'); }, I.S3, I.count, function () { return I.F('rat'); }, I.S3][k](); } }
  ];
  var checkSet = function () { return [I.S3(), I.F('irr'), I.F('rat'), I.count(), I.frac(), I.S3()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The tape measure', run: function (sc) {
    PV.show(sc, STAGE.say('A number that <em>never ends</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli and Eli measure in the beis medrash.</p><p>The table is 2.5 m long: 5/2.</p><p>A square tile is 1 m on a side.</p><p>The slant across it is √2 m: 1.41421356...</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The tape measure', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What does √2 do?', show: Bs('√2 = 1.41421356...'), opts: ['It ends after 8 digits', 'It repeats 41 again and again', 'It never ends and never repeats'], right: 2, n: 'never ends, never repeats',
      why: 'The digits of √2 go on with no pattern. It <b>never ends and never repeats</b>.', pay: 'It goes on!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 9, max: 2, say: 'Warm-up! What is the square root?', show: Bs('√81 = ' + Q), short: '√81', why: '9 × 9 = 81. <b>9</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.75, max: 3, dec: true, say: 'Warm-up! As a decimal. Use the point.', show: Bs('3 ÷ 4 = ' + Q), short: '3 ÷ 4', why: '3 ÷ 4 = <b>0.75</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: rational', run: function (sc) {
    G4.worked(sc, 'Rational: <em>a fraction</em> of whole numbers.', [Bs('3/4'), Bs('−2 = −2/1'), Bs('0.5 = 1/2')],
      ['3 over 4: rational.', 'A minus whole number is −2 over 1.', 'A decimal that ends is a fraction too.'], 'Rational: it can be a fraction.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: repeats', run: function (sc) {
    G4.worked(sc, 'A decimal that <em>repeats</em> is rational.', [Bs('1 ÷ 3 = 0.333...'), Bs('0.333... = 1/3'), Bs('0.1818... = 2/11')],
      ['1 ÷ 3 never ends.', 'But the 3 repeats. It is 1/3.', 'A repeating pattern means a fraction.'], 'Ends or repeats: rational.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: irrational', run: function (sc) {
    G4.worked(sc, 'Irrational: it <em>can\'t</em> be a fraction.', [Bs('√2 = 1.41421356...'), Bs('π = 3.14159265...'), Bs('no end, no pattern')],
      ['The slant across a square tile, 1 by 1.', 'π, round a circle. 3.14 is only close.', 'They never end and never repeat.'], 'No end and no pattern: irrational.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: square roots', run: function (sc) {
    G4.worked(sc, '√ of a <em>perfect square</em> is whole.', [Bs('√49 = 7'), Bs('√50 = 7.0710678...'), Bs('√50: irrational')],
      ['49 = 7 × 7. Whole.', '50 is not a perfect square.', 'So √50 is irrational.'], 'Perfect square: whole. Not: irrational.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: three kinds', run: function (sc) {
    G4.worked(sc, 'Three kinds: <em>whole</em>, <em>rational</em>, <em>irrational</em>.', [Bs('0, 1, 2, √9, 12/4'), Bs('−5, 3/4, 0.25, 0.666...'), Bs('√2, √10, π')],
      ['Whole numbers: 0, 1, 2 ... (12/4 = 3).', 'Other rational numbers.', 'Irrational: never a fraction.'], 'Every number fits one kind.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Can it be a fraction?', false]; PV.ask(sc, I.name(1), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Is 50 a perfect square?', true];
    PV.ask(sc, { kind: 'who', say: '√50. Rational or not?', show: Bs('√50'),
      opts: [{ name: 'Tzvi', say: 'Rational. √50 = 25.', pic: PIC.tzvi }, { name: 'Yehuda', say: 'Irrational. 50 is not a perfect square.', pic: PIC.yehuda }, { name: 'Avrumi', say: 'Rational. 50 is a whole number.', pic: PIC.avrumi }], right: 1,
      why: '7 × 7 = 49 and 8 × 8 = 64. No whole number makes 50: <b>irrational</b>.', pay: 'Yehuda is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Perfect square, or not?', true]; PV.ask(sc, I.irr(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times it up to a whole number.', true]; PV.ask(sc, I.frac(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five lengths in the beis medrash: [name, story, right way, two slips, answer] */
  var BIG = [
    ['The tape', '0.75 m. 0.75 = ?/4', '0.75 × 4', ['4 ÷ 0.75', '0.75 + 4'], 3],
    ['The table', '2.5 m. 2.5 = ?/2', '2.5 × 2', ['2 ÷ 2.5', '2.5 + 2'], 5],
    ['The shelf', '0.6 m. 0.6 = 3/?', '3 ÷ 0.6', ['0.6 × 3', '3 − 0.6'], 5],
    ['The bench', '1.75 m. 1.75 = ?/4', '1.75 × 4', ['4 ÷ 1.75', '1.75 + 4'], 7],
    ['The slant', 'A 6 m by 8 m table. The slant is √100 m. How long?', '√100', ['100 ÷ 2', '6 + 8'], 10]
  ], bi = 0, bst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Beis medrash lengths', run: function bigRun(sc) {
    var o = BIG[bi], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five lengths to write.'); window.__big = { ask: true }; STAGE.item();
    var story = tell(o[0] + ': ' + o[1]);
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Step ' + (bi + 1) + ': which one finds it?', show: story, opts: [o[2]].concat(o[3]), right: 0, n: o[2], short: 'length ' + (bi + 1),
      why: 'The right way: <b>' + o[2] + '</b>.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: o[4], max: 2, say: 'Step ' + (bi + 1) + ': work it out.', show: story + Bl(o[2] + ' = ' + Q), short: o[2], pay: o[4] + '!', why: o[2] + ' = <b>' + o[4] + '</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[2] + ' = ' + o[4] }); bi++; bst = 0; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: Bs('0.333...') + G4.oopsShow(PIC.binyamin, 'Binyamin', 'Irrational ?'),
      opts: ['It repeats, so it is a fraction: 1/3. Rational.', 'It is irrational: it never ends.', 'It is a whole number.'], right: 0, n: 'it repeats',
      why: 'Never ending is not enough. A repeating pattern is a fraction.', pay: 'It repeats!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 3, max: 2, say: 'Fix it. What is missing?', show: Bs('0.333... = 1/' + Q), short: 'fix', why: '1 ÷ 3 = 0.333..., so 1/<b>3</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 6, max: 2, say: 'What is the cube root?', show: Bs('∛216 = ' + Q), short: '∛216', why: '6 × 6 × 6 = 216. <b>6</b>.' },
      { kind: 'pad', n: 12, max: 2, neg: true, say: 'What is the missing power?', show: Bs('(2⁴)³ = 2<sup style="color:#e0452b">?</sup>'), short: '(2⁴)³', why: 'A power of a power: 4 × 3 = <b>12</b>.' },
      { kind: 'pad', n: 3, max: 2, neg: true, say: 'Solve. What is x?', show: Bs('5(x − 1) = 2x + 4'), short: '5(x − 1) = 2x + 4', why: '5x − 5 = 2x + 4. 3x = 9. x = <b>3</b>.' },
      { kind: 'pad', n: 15, max: 2, say: 'How long is a side?', show: tell('A square board has area 225 square inches.'), short: 'area 225', why: '√225 = <b>15</b>.' },
      I.name()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'A fraction? <em>Rational</em>. Never? <em>Irrational</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your lengths', home: 'Find √2 on a calculator. Does it end?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, work: true }, photos: [[PIC.scene, PIC.alt]], id: 'g8-real9', skill: 'I can tell a rational number from an irrational one.', builds: 'Level 8: square roots and cube roots', grower: { label: 'Lengths', slots: 40 }, screens: S }); });
})();
