/* v2/app/g1-math/dbl.js: Level 1 Math, Lesson 9: doubles and doubles + 1 (MATH.OPS.L02.04; her book 1.2: doubles and doubles + 1).
   I can use doubles to add. Builds on Lesson 2 (adding and taking away within 10).
   Story: the little red toy ship in the tub; Eli and Shmuli load the same number of toys. Counters on ten frames (tenf): red = one boy, blue = the other.
   Big moment: load five boats (three doubles, two doubles + 1). Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, FR = G1M.frames, BG = G1M.big, A = G1M.add;
  var PIC = { scene: '/pics/g1-ship-p5.webp', alt: 'Shmuli puts a toy fish and Eli puts a yellow duck on a little red ship in the tub',
    cover: '/pics/g1-ship-p2.webp', coverAlt: 'Shmuli proudly holds up a little red toy sailboat',
    end: '/pics/g1-ship-p8.webp', endAlt: 'Hop sleeps on a towel in the sun while Shmuli and Eli tiptoe away with the ship',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var dWhy = function (a) { return a + ' + ' + a + ' is a double: <b>' + 2 * a + '</b>.'; };
  var nWhy = function (a) { return a + ' + ' + a + ' = ' + 2 * a + '. One more is <b>' + (2 * a + 1) + '</b>.'; };
  var pad = function (a, b, pic, say) { return { kind: 'pad', n: a + b, max: 2, say: say || (a === b ? 'Add the double.' : 'Use the double. Then add 1.'), show: (pic ? FR(a, b) : '') + BG(a + ' + ' + b + ' = ?'), short: a + ' + ' + b, why: a === b ? dWhy(a) : nWhy(a) }; };
  var I = {
    dbl: function () { var a = R(2, 7); var it = A(a, a, 'Put ' + a + ' more. How many?', dWhy(a)); return it; },
    dblPad: function (pic) { var a = R(2, 9); return pad(a, a, pic); },
    near: function (pic) { var a = R(2, 8); return pad(a, a + 1, pic); },
    /* which double helps with a + (a+1)? (only the smaller double is a choice: a+1 doubled and taking 1 away also works, so it is left out) */
    nearPick: function () { var a = R(3, 8);
      return G4.shuf({ kind: 'pick', say: 'Which double helps with ' + a + ' + ' + (a + 1) + '?', show: BG(a + ' + ' + (a + 1)), opts: [a + ' + ' + a, a + ' + 1', (a - 2) + ' + ' + (a - 2)], right: 0, n: a + ' + ' + a, short: 'helps ' + a + ' + ' + (a + 1),
        why: a + ' + ' + (a + 1) + ' is ' + a + ' + ' + a + ' and 1 more. <b>' + a + ' + ' + a + '</b> helps.' }); },
    isDouble: function () { var a = R(3, 8);
      return G4.shuf({ kind: 'pick', say: 'Which one is a double?', opts: [a + ' + ' + a, a + ' + ' + (a + 1), (a - 1) + ' + ' + (a + 1)], right: 0, n: a + ' + ' + a, short: 'double ' + a,
        why: 'A double adds the same number twice: <b>' + a + ' + ' + a + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: doubles', n: 4, gen: function (k) { return [I.dbl, function () { return I.dblPad(true); }, I.dbl, I.isDouble][k](); } },
    { name: 'Level 2: double + 1', n: 4, gen: function (k) { return [function () { return I.near(true); }, function () { return I.dblPad(false); }, function () { return I.near(true); }, I.nearPick][k](); } },
    { name: 'Level 3: just numbers', n: 4, gen: function (k) { return [function () { return I.dblPad(false); }, function () { return I.near(false); }, I.nearPick, function () { return I.near(false); }][k](); } }
  ];
  var checkSet = function () { return [I.isDouble(), I.dblPad(true), I.near(true), I.nearPick(), I.dblPad(false), I.near(false)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The little ship', run: function (sc) {
    PV.show(sc, STAGE.say('Load the <em>little ship</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Eli puts on 3 ducks.</p><p>Shmuli puts on 3 fish.</p><p>The same number!</p></div></div>');
    PV.next('Let\'s load');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The little ship', run: function (sc) {
    var it = A(3, 3, 'Eli has 3. Put Shmuli\'s 3. How many?', dWhy(3)); it.pay = '6 toys!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { PV.ask(sc, A(5, 3, 'Warm-up! Put 3 more. How many?'), 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 9, max: 2, say: 'Warm-up! What is 1 more than 8?', show: BG('8 + 1 = ?'), short: '8 + 1', why: '1 more than 8 is <b>9</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: doubles', run: function (sc) {
    G4.worked(sc, 'A <em>double</em> is the same number twice.', [FR(3, 3) + BG('3 + 3 = 6'), FR(4, 4) + BG('4 + 4 = 8'), FR(5, 5) + BG('5 + 5 = 10')],
      ['3 ducks and 3 fish: 6.', '4 and 4: 8.', '5 and 5: 10. A full frame!'], 'A double adds the same number twice.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: big doubles', run: function (sc) {
    G4.worked(sc, 'Learn the <em>big doubles</em>.', [FR(6, 6) + BG('6 + 6 = 12'), FR(7, 7) + BG('7 + 7 = 14'), BG('8 + 8 = 16, 9 + 9 = 18')],
      ['6 and 6: 12.', '7 and 7: 14.', 'Then 16, then 18.'], 'Doubles: 2, 4, 6, 8, 10, 12, 14, 16, 18.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: double + 1', run: function (sc) {
    G4.worked(sc, 'Use a double for <em>4 + 5</em>.', [FR(4, 5) + BG('4 + 5'), FR(4, 4) + BG('4 + 4 = 8'), FR(4, 5) + BG('8 + 1 = 9')],
      ['4 + 5: the numbers are next to each other.', '5 is 4 and 1 more. So start with 4 + 4 = 8.', 'Then 1 more: 9.'], '4 + 5 is 4 + 4 and 1 more: 9.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put the same number.', false];
    var it = A(4, 4, 'Put 4 more. How many?', dWhy(4)); it.pay = '4 + 4 = 8!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['5 + 5, then 1 more.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 5 + 6? Who\'s right?', show: FR(5, 6) + BG('5 + 6'),
      opts: [{ name: 'Dovid', say: '11', pic: PIC.dovid }, { name: 'Eli', say: '12', pic: PIC.eli }, { name: 'Avi', say: '10', pic: PIC.avi }], right: 0,
      why: '5 + 5 = 10, and 1 more: <b>11</b>. 12 is 6 + 6. 10 is 5 + 5.', pay: 'Dovid used the double!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A big double.', true]; PV.ask(sc, pad(7, 7, true), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['3 + 3, then 1 more.', true]; PV.ask(sc, pad(3, 4, false), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five boats: three doubles and two doubles + 1 */
  var ORD = [[3, 3, 'Boat 1: 3 ducks and 3 fish.'], [5, 5, 'Boat 2: 5 ducks and 5 fish.'], [4, 5, 'Boat 3: 4 ducks and 5 fish.'], [6, 6, 'Boat 4: 6 ducks and 6 fish.'], [7, 8, 'Boat 5: 7 ducks and 8 fish.']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Load the boats', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Load five boats. How many toys on each?'); window.__big = { ask: true }; STAGE.item();
    var it = A(o[0], o[1], o[2] + ' Put the fish.', o[0] === o[1] ? dWhy(o[0]) : nWhy(o[0])); it.pay = o[0] + ' + ' + o[1] + ' = ' + (o[0] + o[1]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Boat ' + (oi + 1), slip: o[0] + ' + ' + o[1] + ' = ' + (o[0] + o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: FR(6, 7) + G4.oopsShow(PIC.dovid, 'Dovid', '6 + 7 = 12 ?'),
      opts: ['He forgot 1 more.', 'Nothing. It is right.', 'He needs 7 + 7.'], right: 0, n: '1 more',
      why: '6 + 6 = 12. But 7 is 6 and 1 more, so 6 + 7 = 13.', pay: 'Double, then 1 more!' }, 'learn', function () {
      PV.ask(sc, pad(6, 7, true, 'Fix it. What is 6 + 7?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var ta = R(1, 7), oa = R(1, 9), tb = R(1, 8 - ta), a = R(4, 9);
    G4.mixed(sc, [
      { kind: 'pad', n: ta * 10 + oa + tb * 10, max: 2, say: 'Add. Tens with tens, ones with ones.', show: BG((ta * 10 + oa) + ' + ' + tb * 10 + ' = ?'), short: (ta * 10 + oa) + ' + ' + tb * 10, why: 'Add the tens. The ones stay: <b>' + (ta * 10 + oa + tb * 10) + '</b>.' },
      G1M.take(a, R(1, a - 1)),
      { kind: 'stretch', n: ta * 10 + oa, under: 100, say: 'Make ' + (ta * 10 + oa) + ' with tens plus ones.', show: BG(String(ta * 10 + oa)), short: 'stretch ' + (ta * 10 + oa), why: '<b>' + (ta * 10 + oa) + ' = ' + ta * 10 + ' + ' + oa + '</b>.' },
      I.near(false)   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can use <em>doubles</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Your boats', home: 'Say the doubles: 1 + 1, 2 + 2 ... up to 9 + 9.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-dbl', skill: 'I can use doubles to add.', builds: 'Level 1, Lesson 2: adding and taking away within 10', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.04' }, grower: { label: 'Toys', slots: 40 }, screens: S }); });
})();
