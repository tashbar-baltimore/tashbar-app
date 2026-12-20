/* v2/app/g1-math/ten.js: Level 1 Math, Lesson 13: make a ten to add (MATH.OPS.L02.05; her book 1.4 review of adding, and the "make a ten" step that comes after doubles).
   I can make a ten to add. Builds on Lesson 9 (doubles and doubles + 1) and Lesson 3 (ten and some more).
   Story: Abba's bakery packs rolls in boxes of 10; fill the box first, then count the rest. Counters on ten frames (tenf): red = in the box, blue = the new rolls.
   The mistake taught head-on: after making 10, add only what is left. Big moment: fill five bakery orders. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, FR = G1M.frames, BG = G1M.big, A = G1M.add;
  var PIC = { scene: '/pics/g1-cake-p1.webp', alt: 'Shmuli and Abba pour flour and eggs into a big mixing bowl in the bakery, with Hop peeking out of a flour sack',
    cover: '/pics/g1-cake-p7.webp', coverAlt: 'Zeidy opens the bakery door with his arms wide and a big smile as Shmuli and Abba look on',
    end: '/pics/g1-cake-p3.webp', endAlt: 'Shmuli rests his chin on his hands and imagines Zeidy smiling, as he looks at a tall frosted cake',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* a + b with a 6-9 and a sum of 11-18: make 10, then the rest */
  var two = function () { var a = R(6, 9), b = R(11 - a, Math.min(9, 18 - a)); return [a, b]; };
  var why = function (a, b) { var g = 10 - a; return a + ' needs ' + g + ' to make 10. ' + b + ' is ' + g + ' and ' + (b - g) + '. 10 + ' + (b - g) + ' = <b>' + (a + b) + '</b>.'; };
  var pad = function (a, b, pic, say) { return { kind: 'pad', n: a + b, max: 2, say: say || 'Make a ten. Then add the rest.', show: (pic ? FR(a, b) : '') + BG(a + ' + ' + b + ' = ?'), short: a + ' + ' + b, why: why(a, b) }; };
  var wr = function (a, b, r) { var m = R(0, 2), w = m === 1 ? ['10 + ' + b, '10 + ' + (r + 1)] : m === 2 ? [a + ' + ' + r, '10 + ' + (r - 1)] : null;
    if (!w || (m === 1 && b === r + 1) || (m === 2 && (a === 9 || r === 1))) w =   /* never '10 + 0' */ ['10 + ' + b, a + ' + ' + r];   /* same value twice: back to the slip pair */
    return w; };
  var I = {
    frame: function () { var p = two(); return A(p[0], p[1], 'Put ' + p[1] + ' more. Fill the box first.', why(p[0], p[1])); },
    need: function (pic) { var a = R(4, 9); return { kind: 'pad', n: 10 - a, max: 2, say: 'How many more make 10?', show: (pic ? FR(a, 0, { cells: 10 }) : '') + BG(a + ' + ? = 10'), short: a + ' + ? = 10', why: a + ' and <b>' + (10 - a) + '</b> make 10.' }; },
    padP: function () { var p = two(); return pad(p[0], p[1], true); },
    padN: function () { var p = two(); return pad(p[0], p[1], false); },
    /* which one is the same? 10 + the rest, 10 + all of b (the mistake), a + the rest */
    same: function () { var p = two(), a = p[0], b = p[1], r = b - (10 - a);
      return G4.shuf({ kind: 'pick', say: a + ' + ' + b + ' is the same as:', show: BG(a + ' + ' + b), opts: ['10 + ' + r].concat(wr(a, b, r)), right: 0, n: '10 + ' + r, short: 'same ' + a + ' + ' + b, why: why(a, b) }); }
  };
  var LEVELS = [
    { name: 'Level 1: fill the box', n: 4, gen: function (k) { return [function () { return I.need(true); }, I.frame, I.padP, I.frame][k](); } },
    { name: 'Level 2: 10 and the rest', n: 4, gen: function (k) { return [I.same, I.padP, function () { return I.need(false); }, I.same][k](); } },
    { name: 'Level 3: just numbers', n: 4, gen: function (k) { return [I.padN, I.same, I.padN, I.padN][k](); } }
  ];
  var checkSet = function () { return [I.same(), I.need(false), I.frame(), I.padN(), I.padP(), I.padN()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The roll boxes', run: function (sc) {
    PV.show(sc, STAGE.say('Fill the <em>box</em> first!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Abba packs rolls in boxes of 10.</p><p>The box has 9 rolls.</p><p>4 more come out of the oven.</p></div></div>');
    PV.next('Let\'s pack');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The roll boxes', run: function (sc) {
    var it = A(9, 4, 'Put 4 more. Fill the box first.', why(9, 4)); it.pay = 'A full box and 3: 13!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 16, max: 2, say: 'Warm-up! What is 10 + 6?', show: BG('10 + 6 = ?'), short: '10 + 6', why: '10 and 6 more is <b>16</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3, max: 2, say: 'Warm-up! How many more make 10?', show: FR(7, 0, { cells: 10 }) + BG('7 + ? = 10'), short: '7 + ? = 10', why: '7 and <b>3</b> make 10.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: fill the box', run: function (sc) {
    G4.worked(sc, 'Add <em>9 + 4</em> by making 10.', [FR(9, 0) + BG('9 + 4'), FR(9, 1) + BG('9 + 1 = 10'), FR(9, 4) + BG('10 + 3 = 13')],
      ['9 rolls. The box needs 1 more.', 'Put 1 in. Now the box is full: 10.', '4 was 1 and 3. 10 + 3 = 13.'], '9 + 4 is 10 + 3: 13.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: split the second number', run: function (sc) {
    G4.worked(sc, 'Add <em>8 + 5</em> by making 10.', [FR(8, 0) + BG('8 needs 2'), BG('5 = 2 + 3'), FR(8, 5) + BG('10 + 3 = 13')],
      ['8 needs 2 to make 10.', 'Split 5 into 2 and 3.', '8 + 2 = 10. Then 10 + 3 = 13.'], 'Fill the box with the first number. Add the rest to 10.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: add only the rest', run: function (sc) {
    G4.worked(sc, 'Only add <em>the rest</em>.', [BG('7 + 6'), BG('7 + 3 = 10'), BG('10 + 3 = 13')],
      ['7 needs 3. 6 is 3 and 3.', 'The first 3 made the 10.', 'Add the other 3: 13. Not 10 + 6!'], 'After the 10, add only what is left.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill the box. Then count on.', false];
    var it = A(8, 4, 'Put 4 more. Fill the box first.', why(8, 4)); it.pay = '10 and 2: 12!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['9 needs 1. What is left of 6?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 9 + 6? Who\'s right?', show: FR(9, 6) + BG('9 + 6'),
      opts: [{ name: 'Dovid', say: '10 + 5. It is 15.', pic: PIC.dovid }, { name: 'Eli', say: '10 + 6. It is 16.', pic: PIC.eli }, { name: 'Avi', say: '10 + 4. It is 14.', pic: PIC.avi }], right: 0,
      why: '9 takes 1 from the 6 to make 10. 5 is left: <b>15</b>. Eli added all 6 again. Avi took 2 from the 6.', pay: 'Dovid made a ten!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['7 needs 3.', true]; PV.ask(sc, pad(7, 5, true), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['8 needs 2.', true];
    PV.ask(sc, G4.shuf({ kind: 'pick', say: '8 + 7 is the same as:', show: BG('8 + 7'), opts: ['10 + 5', '10 + 7', '8 + 5'], right: 0, n: '10 + 5', short: 'same 8 + 7', why: why(8, 7) }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five bakery orders: fill the box, then the rest */
  var ORD = [[9, 3, 'Order 1: 9 rolls, then 3 more.'], [8, 6, 'Order 2: 8 rolls, then 6 more.'], [7, 4, 'Order 3: 7 rolls, then 4 more.'], [9, 8, 'Order 4: 9 rolls, then 8 more.'], [6, 7, 'Order 5: 6 rolls, then 7 more.']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Zeidy\'s order', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Zeidy wants five orders. Fill each box.'); window.__big = { ask: true }; STAGE.item();
    var it = A(o[0], o[1], o[2], why(o[0], o[1])); it.pay = o[0] + ' + ' + o[1] + ' = ' + (o[0] + o[1]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Order ' + (oi + 1), slip: o[0] + ' + ' + o[1] + ' = ' + (o[0] + o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '8 + 4 = 10 + 4 = 14 ?'),
      opts: ['He added all 4 again.', 'Nothing. It is right.', 'He should take away.'], right: 0, n: 'all 4 again',
      why: '8 took 2 of the 4 to make 10. Only 2 are left: 10 + 2 = 12.', pay: 'Add only the rest!' }, 'learn', function () {
      PV.ask(sc, pad(8, 4, true, 'Fix it. What is 8 + 4?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(11, 20), k = R(1, 3), d = R(2, 8), h = R(1, 11);
    G4.mixed(sc, [
      { kind: 'tread', h: h, m: 30, n: PV.tstr(h, 30), mins: [0, 30], say: 'What time is it?', short: 'read ' + PV.tstr(h, 30), why: 'The long hand is on 6. The short hand is just past ' + h + ': <b>' + PV.tstr(h, 30) + '</b>.' },
      { kind: 'nline', from: a, by: -k, max: 20, say: 'Hop back ' + k + ' from ' + a + '.', short: a + ' − ' + k, why: 'Do not say ' + a + '. Count back ' + k + ': <b>' + (a - k) + '</b>.' },
      { kind: 'pad', n: 2 * d, max: 2, say: 'Add the double.', show: BG(d + ' + ' + d + ' = ?'), short: d + ' + ' + d, why: d + ' + ' + d + ' is a double: <b>' + 2 * d + '</b>.' },
      I.padN()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>make a ten</em> to add!', pic: PIC.end, alt: PIC.endAlt, title: 'Zeidy\'s orders', home: 'Add 9 + 5 and 8 + 6 by making a ten.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-ten', skill: 'I can make a ten to add.', builds: 'Level 1, Lesson 9: doubles and doubles + 1', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.05' }, grower: { label: 'Rolls', slots: 40 }, screens: S }); });
})();
