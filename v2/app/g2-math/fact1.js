/* v2/app/g2-math/fact1.js: Level 2 Math, add facts to 20: pick the fast way (MATH.OPS.L03.03, the Grade 2 gap row "Facts: count on, doubles, make a ten").
   I can pick a fast way to add facts to 20. Builds on Level 1: doubles and doubles + 1 (g1-math/dbl), count on (g1-math/cback) and make a ten (g1-math/ten).
   Level 1 taught each way on its own; here he CHOOSES the way and uses it, so he gets fast and sure. One right way per item:
   count on = one number is 1, 2 or 3 (the other 5 to 7, never a sum of 10); double = the same number; double + 1 = next-door numbers; make a ten = 8 or 9 with 4 to 7.
   Story: the crew builds a craft-stick bridge and counts sticks for each part. Game half: The Sky Bridges C1, A2, A4, A3, A1, A5, A6 (games/half.js). */
(function () {
  var R = PV.rnd, FR = G1M.frames, BG = G1M.big;
  var PIC = { scene: '/pics/g4-bridge-cover.webp', alt: 'The boys and the grown-ups lean around a long craft-stick bridge across two tables',
    chaim: '/pics/core-f-cast-chaim.webp', eli: '/pics/core-f-cast-eli.webp', naftali: '/pics/core-f-cast-naftali.webp' };
  var BPIC = [['/pics/g4-bridge-c1.webp', 'Mr. Halpern holds up craft sticks while the boys lean forward'],
    ['/pics/g4-bridge-c2.webp', 'The boys look at a big book of bridges in the library'],
    ['/pics/g4-bridge-c3.webp', 'The boys look up at a long stone bridge with tall arches'],
    ['/pics/g4-bridge-c8b.webp', 'Two craft-stick bridge pieces rest between stacks of books'],
    ['/pics/g4-bridge-c9.webp', 'The crew tests their craft-stick bridge with a bucket of sand']];
  var WAYS = ['Count on', 'Double', 'Double + 1', 'Make a ten'], K = { on: 0, dbl: 1, near: 2, ten: 3 };
  /* a fact of one kind, in either order */
  var fact = function (k) { var a, b;
    if (k === 'on') { do { a = R(5, 7); b = R(1, 3); } while (a + b === 10); }   /* never 8 or 9 (make a ten is as fast) and never a ten fact */
    else if (k === 'dbl') { a = R(4, 7); b = a; }   /* never 3 + 3 (3 is small: count on) or 8 + 8, 9 + 9 (close to 10: make a ten), MISTAKES 52 */
    else if (k === 'near') { a = [4, 5, 6][R(0, 2)]; b = a + 1; }   /* never 7 + 8 or 8 + 9: both are also make a ten (8 or 9 is close to 10), MISTAKES 52 */
    else { a = R(8, 9); b = R(4, a === 9 ? 7 : 6); }
    return R(0, 1) ? [a, b] : [b, a]; };
  var kinds = ['on', 'dbl', 'near', 'ten'], any = function () { return kinds[R(0, 3)]; };
  var why = function (p, k) { var a = Math.max(p[0], p[1]), b = Math.min(p[0], p[1]), s = a + b;
    if (k === 'on') { var c = []; for (var i = 1; i <= b; i++) c.push(a + i); return 'Start at the bigger number, ' + a + '. Count on ' + b + ': ' + c.join(', ') + '. <b>' + s + '</b>.'; }
    if (k === 'dbl') return 'A double: ' + a + ' + ' + a + ' = <b>' + s + '</b>.';
    if (k === 'near') return 'Next-door numbers. ' + b + ' + ' + b + ' = ' + (2 * b) + '. One more: <b>' + s + '</b>.';
    return a + ' needs ' + (10 - a) + ' to make 10. ' + b + ' is ' + (10 - a) + ' and ' + (b - 10 + a) + '. 10 + ' + (b - 10 + a) + ' = <b>' + s + '</b>.'; };
  var wayWhy = function (p, k) { var a = Math.max(p[0], p[1]), b = Math.min(p[0], p[1]);
    return (k === 'on' ? b + ' is small: <b>count on</b>.' : k === 'dbl' ? 'Same numbers: <b>a double</b>.' : k === 'near' ? b + ' and ' + a + ' are next-door numbers: <b>double + 1</b>.' : a + ' is close to 10: <b>make a ten</b>.'); };
  /* make a ten, the wrong ones: 10 + all of b (the slip) and a + the rest; or one more or one less than the rest (MISTAKES 3e) */
  var wr = function (a, b, r) { var m = R(0, 2), w = m === 1 ? ['10 + ' + b, '10 + ' + (r + 1)] : m === 2 ? [a + ' + ' + r, '10 + ' + (r - 1)] : null;
    if (!w || (m === 1 && b === r + 1) || (m === 2 && (a === 9 || r === 1))) w =   /* never '10 + 0' */ ['10 + ' + b, a + ' + ' + r];
    return w; };
  var I = {
    sum: function (k, p) { k = k || any(); p = p || fact(k); return { kind: 'pad', n: p[0] + p[1], max: 2, say: 'Add. Use a fast way.', show: BG(p[0] + ' + ' + p[1] + ' = ?'), short: p[0] + ' + ' + p[1], why: why(p, k) }; },
    /* name the way, then answer (it.then) */
    way: function (k, p) { k = k || any(); p = p || fact(k); var it = { kind: 'pick', keep: true, say: 'Which way is fastest?', show: BG(p[0] + ' + ' + p[1]), opts: WAYS.slice(), right: K[k], n: WAYS[K[k]], short: 'way ' + p[0] + ' + ' + p[1], why: wayWhy(p, k) };
      it.then = { kind: 'pad', n: p[0] + p[1], max: 2, say: 'Now add it.', show: BG(p[0] + ' + ' + p[1] + ' = ?'), short: p[0] + ' + ' + p[1], why: why(p, k) }; return it; },
    /* count on: start at the bigger number */
    start: function () { var p = fact('on'), a = Math.max(p[0], p[1]), b = Math.min(p[0], p[1]);
      return { kind: 'pick', say: 'Count on. Where do you start?', show: BG(b + ' + ' + a), opts: ['Start at ' + a, 'Start at ' + b, 'Count all from 1'], right: 0, n: 'start at ' + a, short: 'start ' + b + ' + ' + a, why: 'Start at the bigger number. Count on just ' + b + ': <b>' + a + '</b>.' }; },
    /* double + 1: which is the same? */
    near: function () { var p = fact('near'), b = Math.min(p[0], p[1]), a = b + 1;
      return { kind: 'pick', say: p[0] + ' + ' + p[1] + ' is the same as:', show: BG(p[0] + ' + ' + p[1]), opts: [b + ' + ' + b + ' + 1', a + ' + ' + a + ' + 1', b + ' + ' + b + ' + ' + a], right: 0, n: b + ' + ' + b + ' + 1', short: 'near ' + p[0] + ' + ' + p[1], why: why(p, 'near') }; },
    /* make a ten: which is the same? (10 + all of b is the mistake) */
    ten: function () { var p = fact('ten'), a = Math.max(p[0], p[1]), b = Math.min(p[0], p[1]), r = b - (10 - a);
      return { kind: 'pick', say: p[0] + ' + ' + p[1] + ' is the same as:', show: BG(p[0] + ' + ' + p[1]), opts: ['10 + ' + r].concat(wr(a, b, r)), right: 0, n: '10 + ' + r, short: 'ten ' + p[0] + ' + ' + p[1], why: why(p, 'ten') }; },
    /* make a ten on the frames (Level 1's tenf: fill the frame first) */
    frame: function () { var p = fact('ten'), a = Math.max(p[0], p[1]), b = Math.min(p[0], p[1]); return G1M.add(a, b, 'Put ' + b + ' more. Fill the ten first.', why(p, 'ten')); }
  };
  var LEVELS = [
    { name: 'Level 1: name the way', n: 6, gen: function (k) { return [function () { return I.way(); }, function () { return I.sum('dbl'); }, function () { return I.way(); }, I.start, function () { return I.way(); }, function () { return I.sum('near'); }][k](); }   /* the way at random (MISTAKES 3d) */ },
    { name: 'Level 2: split it', n: 6, gen: function (k) { return [I.ten, function () { return I.way(); }, I.near, I.frame, function () { return I.way(); }, function () { return I.sum('ten'); }][k](); } },
    { name: 'Level 3: fast facts', n: 6, gen: function (k) { return k % 3 === 1 ? I.way() : I.sum(); } }
  ];
  var checkSet = function () { var ks = ['on', 'dbl', 'near', 'ten'].sort(function () { return Math.random() - .5; }); return [I.way(ks[0]), I.sum('near'), I.ten(), I.way(ks[1]), I.sum('on'), I.way(ks[2])]; };   /* three different ways, at random (MISTAKES 3d, 47) */   /* every way is the answer in practice and check (MISTAKES 47) */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The stick bridge', run: function (sc) {
    PV.show(sc, STAGE.say('The crew builds a <em>bridge</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Each part needs sticks.</p><p>The boys add the sticks fast.</p><p>Not by counting from 1!</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The stick bridge', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: '9 sticks and 3 more. How do you count?', show: BG('9 + 3'),
      opts: ['Start at 9: 10, 11, 12', 'Start at 3: 4, 5, 6 ... 12', 'Count all from 1 to 12'], right: 0, n: 'start at 9',
      why: 'Start at 9. Count on just 3: 10, 11, <b>12</b>.', pay: 'Start big. Count on a little!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 14, max: 2, say: 'Warm-up! A double: 7 + 7.', show: BG('7 + 7 = ?'), short: '7 + 7', why: '7 + 7 = <b>14</b>.', pay: 'Doubles are fast!' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'nline', from: 8, by: 3, max: 20, say: 'Warm-up! Hop on 3 from 8.', short: '8 + 3', why: 'Do not say 8. Say 9, 10, 11: <b>11</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: count on', run: function (sc) {
    G4.worked(sc, 'Watch me do <em>3 + 9</em>.', BG('3 + 9'), ['3 is small. I will count on.', 'Start at the bigger number: 9.', 'Count on 3: 10, 11, 12.', '3 + 9 = <b>12</b>.'], '3 + 9 = 12');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: doubles', run: function (sc) {
    G4.worked(sc, 'Now <em>6 + 7</em>.', BG('6 + 7'), ['6 and 7 are next-door numbers.', 'I know the double: 6 + 6 = 12.', '7 is 1 more than 6.', 'So 12 and 1 more: <b>13</b>.'], '6 + 7 = 6 + 6 + 1 = 13');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: make a ten', run: function (sc) {
    G4.worked(sc, 'Now <em>8 + 5</em>.', [FR(8, 0, { cells: 20 }) + BG('8 + 5'), FR(8, 2, { cells: 20 }) + BG('8 + 2 = 10'), FR(8, 5) + BG('10 + 3')],
      ['8 is close to 10. It needs 2.', 'Take 2 from the 5. The ten is full.', '3 are left. 10 + 3 = <b>13</b>.'], '8 + 5 = 10 + 3 = 13');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: pick the way', run: function (sc) {
    G4.worked(sc, 'Look first. Then <em>pick</em> the way.', BG(['9 + 2', '6 + 6', '5 + 6', '9 + 5'].map(function (x) { return '<span style="white-space:nowrap;margin:0 10px">' + x + '</span>'; }).join(' ')),
      ['9 + 2: 2 is small. <b>Count on</b>.', '6 + 6: same numbers. <b>Double</b>.', '5 + 6: next-door numbers. <b>Double + 1</b>.', '9 + 5: 9 is close to 10. <b>Make a ten</b>.'], 'Look, pick, then add.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is one number small? Same? Next door? Close to 10?', true]; PV.ask(sc, I.way('near', [6, 7]), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which one counts fewer hops?', true];
    PV.ask(sc, { kind: 'who', say: '4 + 9. Who has the faster way?', show: BG('4 + 9'),
      opts: [{ name: 'Eli', say: 'Start at 9. Count on 4.', pic: PIC.eli }, { name: 'Chaim', say: 'Start at 4. Count on 9.', pic: PIC.chaim }, { name: 'Naftali', say: 'Count all 13 from 1.', pic: PIC.naftali }], right: 0,
      why: 'Both get 13. Chaim makes 9 hops. Eli makes only 4. Start at the <b>bigger</b> number. Naftali counts 13 hops.', pay: 'Eli started big!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill the ten first. Then the rest.', true]; PV.ask(sc, G1M.add(9, 6, 'Put 6 more. Fill the ten first.', why([9, 6], 'ten')), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.ask(sc, I.ten(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five planks, five ways: each fact he names the way for, then adds */
  var PL = [[[2, 7], 'on'], [[6, 6], 'dbl'], [[5, 6], 'near'], [[9, 6], 'ten'], [[5, 8], 'ten']], pi = 0, pst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Build the bridge', run: function bigRun(sc) {
    var pl = PL[pi], p = pl[0], k = pl[1], hd = G4.bigHead(BPIC[pi][0], BPIC[pi][1], 'Plank ' + (pi + 1) + ' of 5.'); window.__big = { ask: true }; STAGE.item();
    if (pst === 0) {
      PV.ask(sc, { kind: 'pick', keep: true, say: 'Plank ' + (pi + 1) + ': which way is fastest?', show: BG(p[0] + ' + ' + p[1] + ' sticks'), opts: WAYS.slice(), right: K[k], n: WAYS[K[k]], short: 'plank ' + (pi + 1),
        why: wayWhy(p, k) }, 'learn', function (ok) { if (ok) pst = 1; bigRun(sc); }, hd); return;
    }
    PV.ask(sc, { kind: 'pad', n: p[0] + p[1], max: 2, say: 'Plank ' + (pi + 1) + ': how many sticks?', show: BG(p[0] + ' + ' + p[1] + ' = ?'), short: p[0] + ' + ' + p[1], why: why(p, k), pay: 'Plank ' + (pi + 1) + ' is on!' }, 'learn', function (ok) {
      if (!ok) { bigRun(sc); return; }
      PV.log.product.push({ who: 'Plank ' + (pi + 1) + ': ' + WAYS[K[k]], slip: p[0] + ' + ' + p[1] + ' = ' + (p[0] + p[1]) }); pi++; pst = 0; if (pi < PL.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says 8 + 5 = 15. What went wrong?', show: G4.oopsShow(PIC.naftali, 'Naftali', '8 + 5 = 10 + 5 = 15'),
      opts: ['He used 2 to make 10, then added all 5.', 'He should start at 5 and count on 8.', '8 + 5 is a double, so it is 16.'], right: 0, n: 'added all 5',
      why: '2 of the 5 went into the ten. Only 3 are left: 10 + 3 = 13.', pay: 'Add only what is left!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 13, max: 2, say: 'Fix it. What is 8 + 5?', show: FR(8, 5) + BG('8 + 5 = ?'), short: '8 + 5', why: why([8, 5], 'ten'), pay: '13!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(21, 45), b = R(11, 39), c = R(2, 8) * 10 + R(1, 9);
    G4.mixed(sc, [
      { kind: 'sum', n: a + b, places: 2, say: 'Add them.', show: BG(a + ' + ' + b), why: a + ' + ' + b + ' = <b>' + (a + b) + '</b>.' },
      { kind: 'jump', n: c + 10, places: 2, say: 'What is <em>10 more</em> than ' + c + '?', show: BG(c + ' + 10'), why: 'One more ten: <b>' + (c + 10) + '</b>.' },
      I.way(),
      I.sum('near')
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can pick a <em>fast way</em> to add!', pic: PIC.scene, alt: PIC.alt, title: 'Your bridge planks', home: 'Roll two dice. Say the fast way, then the sum.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]].concat(BPIC), id: 'g2-fact1', game: { game: 'sky-bridges', skill: 'MATH.OPS.L03.03', lv: 'C1,A2,A4,A3,A1,A5,A6' }, skill: 'I can pick a fast way to add facts to 20.', builds: 'Level 1: doubles, count on, make a ten', grower: { label: 'Bridge planks', slots: 40 }, screens: S }); });
})();
