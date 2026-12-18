/* v2/app/g1-math/add3n.js: Level 1 Math, Lesson 15: add three numbers (MATH.OPS.L02.07; the Grade 2 practice-book order puts "add 3 numbers" right after doubles and make a ten).
   I can add three numbers. Builds on Lesson 13 (make a ten) and Lesson 9 (doubles).
   Story: the snack stand; three baskets of plums. Look for a ten or a double first, then add the third number.
   Counters on ten frames (tenf): the first two make the red, he puts the third. The mistake taught head-on: adding only two of the three.
   Big moment: five snack orders. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, FR = G1M.frames, BG = G1M.big, A = G1M.add;
  var PIC = { scene: '/pics/g1-snack-p2.webp', alt: 'One boy holds up a big plum and the other holds a warm bun at their snack stand',
    cover: '/pics/g1-snack-p7.webp', coverAlt: 'A crowd of laughing boys pet Hop and share plums and challah at the stand',
    end: '/pics/g1-snack-p8.webp', endAlt: 'A crowd of happy boys eat plums and buns at the stand while Hop hugs the one big plum',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var S3 = function (t) { return t[0] + ' + ' + t[1] + ' + ' + t[2]; };
  /* three numbers where two make 10 (the ten pair is shuffled into the row), the third 1-8 */
  var tenTrip = function () { var a = [1, 2, 3, 4, 6, 7, 8, 9][R(0, 7)], c = R(1, 8); while (c === a || c === 10 - a) c = R(1, 8); var t = [a, 10 - a, c], k = R(0, 2); var x = t.splice(2, 1)[0]; t.splice(k, 0, x); return t; };
  /* three numbers where two are a double (2-6), the third 1-6 and not the same */
  var dblTrip = function () { var d = R(2, 6), c = R(1, 6); while (c === d || d + c === 10) c = R(1, 6); var t = [d, d, c], k = R(0, 2); var x = t.splice(2, 1)[0]; t.splice(k, 0, x); return t; };
  var pairOf = function (t) { for (var i = 0; i < 3; i++) for (var j = i + 1; j < 3; j++) if (t[i] + t[j] === 10 || t[i] === t[j]) return [i, j]; return [0, 1]; };
  var why = function (t) { var p = pairOf(t), o = 3 - p[0] - p[1], s = t[p[0]] + t[p[1]];
    return (s === 10 ? t[p[0]] + ' + ' + t[p[1]] + ' make 10.' : t[p[0]] + ' + ' + t[p[1]] + ' is a double: ' + s + '.') + ' ' + s + ' + ' + t[o] + ' = <b>' + (s + t[o]) + '</b>.'; };
  var sum = function (t) { return t[0] + t[1] + t[2]; };
  var pad = function (t, pic, say) { var p = pairOf(t), o = 3 - p[0] - p[1];
    return { kind: 'pad', n: sum(t), max: 2, say: say || 'Find a ten or a double first.', show: (pic ? FR(t[p[0]] + t[p[1]], t[o]) : '') + BG(S3(t) + ' = ?'), short: S3(t), why: why(t) }; };
  /* which two first? the ten pair or the double, and the two other pairs */
  var first = function (t) { var p = pairOf(t), o = 3 - p[0] - p[1], prs = [[p[0], p[1]], [p[0], o], [p[1], o]].map(function (q) { return t[q[0]] + ' + ' + t[q[1]]; });
    if (prs[2] === prs[1]) prs[2] = t[o] + ' + ' + t[o];   /* a double row: the two other pairs read the same, so the third choice is a double that is not there */
    return G4.shuf({ kind: 'pick', say: 'Which two make a ten or a double?', show: BG(S3(t)), opts: prs, right: 0, n: prs[0], short: 'first ' + S3(t), why: why(t) }); };
  var frame = function (t, say) { var p = pairOf(t), o = 3 - p[0] - p[1], s = t[p[0]] + t[p[1]];
    return A(s, t[o], say || t[p[0]] + ' + ' + t[p[1]] + ' = ' + s + '. Put ' + t[o] + ' more.', why(t)); };
  var I = {
    fT: function () { return first(tenTrip()); }, fD: function () { return first(dblTrip()); },
    frT: function () { return frame(tenTrip()); }, frD: function () { return frame(dblTrip()); },
    pT: function (pic) { return pad(tenTrip(), pic); }, pD: function (pic) { return pad(dblTrip(), pic); },
    pAny: function () { return R(0, 1) ? pad(tenTrip(), false) : pad(dblTrip(), false); }
  };
  var LEVELS = [
    { name: 'Level 1: find a ten', n: 4, gen: function (k) { return [I.fT, I.frT, function () { return I.pT(true); }, I.frT][k](); } },
    { name: 'Level 2: find a double', n: 4, gen: function (k) { return [I.fD, I.frD, function () { return I.pD(true); }, I.fT][k](); } },
    { name: 'Level 3: just numbers', n: 4, gen: function (k) { return [I.pAny, I.fD, I.pAny, I.pAny][k](); } }
  ];
  var checkSet = function () { return [I.fT(), I.frD(), I.pT(false), I.fD(), I.pD(true), I.pAny()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Three baskets', run: function (sc) {
    PV.show(sc, STAGE.say('Three <em>baskets</em> of plums!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Basket 1 has 4 plums.</p><p>Basket 2 has 5.</p><p>Basket 3 has 6.</p><p>How many in all?</p></div></div>' + '<div class="hpoint"><span>The point</span>Add two numbers first: find a ten or a double.</div>');
    PV.next('Let\'s add');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Three baskets', run: function (sc) {
    var it = A(10, 5, '4 + 6 = 10. Put 5 more.', '4 + 6 make 10. 10 + 5 = <b>15</b>.'); it.pay = '15 plums!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3, max: 2, say: 'Warm-up! What is the missing number?', show: BG('7 + ? = 10'), short: '7 + ? = 10', why: '7 and <b>3</b> make 10.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, max: 2, say: 'Warm-up! Add the double.', show: BG('6 + 6 = ?'), short: '6 + 6', why: '6 + 6 is a double: <b>12</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: find a ten', run: function (sc) {
    G4.worked(sc, 'Add <em>4 + 5 + 6</em>.', [BG('4 + 5 + 6'), BG('4 + 6 = 10'), FR(10, 5) + BG('10 + 5 = 15')],
      ['Look for two that make 10.', '4 and 6 make 10.', 'Then add the 5: 15.'], 'Find two that make 10. Then add the third.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: find a double', run: function (sc) {
    G4.worked(sc, 'Add <em>3 + 5 + 3</em>.', [BG('3 + 5 + 3'), BG('3 + 3 = 6'), FR(6, 5) + BG('6 + 5 = 11')],
      ['No ten here. Look for a double.', '3 + 3 is a double: 6.', 'Then add the 5: 11.'], 'No ten? Find a double. Then add the third.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: add all three', run: function (sc) {
    G4.worked(sc, 'Add <em>all three</em> numbers.', [BG('2 + 8 + 4'), BG('2 + 8 = 10'), BG('10 + 4 = 14')],
      ['There are three numbers.', '2 + 8 = 10 is not the end.', 'Add the 4 too: 14.'], 'Count the numbers: add all three.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['7 and 3 make 10.', false];
    var it = frame([7, 2, 3]); it.pay = '10 + 2 = 12!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which two make 10?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 5 + 1 + 9? Who\'s right?', show: BG('5 + 1 + 9'),
      opts: [{ name: 'Dovid', say: '1 + 9 = 10. It is 15.', pic: PIC.dovid }, { name: 'Avi', say: '5 + 9 = 14. It is 14.', pic: PIC.avi }, { name: 'Eli', say: '5 + 1 = 6. It is 6.', pic: PIC.eli }], right: 0,
      why: '1 + 9 make 10, and 5 more: <b>15</b>. Eli forgot the 9. Avi forgot the 1.', pay: 'Dovid added all three!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the double.', true]; PV.ask(sc, first([4, 7, 4]), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['8 + 2 = 10 first.', true]; PV.ask(sc, pad([8, 6, 2], true), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five snack orders: three baskets each */
  var ORD = [[3, 4, 7], [5, 5, 6], [2, 9, 8], [6, 3, 6], [1, 7, 9]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Snack orders', run: function bigRun(sc) {
    var t = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five orders. Three baskets each.'); window.__big = { ask: true }; STAGE.item();
    var it = frame(t, 'Order ' + (oi + 1) + ': ' + S3(t) + '. Add the third.'); it.pay = S3(t) + ' = ' + sum(t) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Order ' + (oi + 1), slip: S3(t) + ' = ' + sum(t) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '3 + 7 + 5 = 10 ?'),
      opts: ['He forgot the 5.', 'Nothing. It is right.', 'He forgot the 3.'], right: 0, n: 'forgot 5',
      why: '3 + 7 = 10 is a good start. Then add the 5: 15.', pay: 'Add all three!' }, 'learn', function () {
      PV.ask(sc, pad([3, 7, 5], true, 'Fix it. What is 3 + 7 + 5?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(5, 9), b = R(2, 18 - a), h = R(1, 12), c = R(11, 20), k = R(1, 3);
    G4.mixed(sc, [
      { kind: 'pad', n: b, max: 2, say: 'What is the missing number?', show: BG(a + ' + ? = ' + (a + b)), short: a + ' + ? = ' + (a + b), why: a + ' and <b>' + b + '</b> more make ' + (a + b) + '.' },
      { kind: 'tread', h: h, m: 30, n: PV.tstr(h, 30), mins: [0, 30], say: 'What time is it?', short: 'read ' + PV.tstr(h, 30), why: 'The long hand is on 6. The short hand is just past ' + h + ': <b>' + PV.tstr(h, 30) + '</b>.' },
      { kind: 'nline', from: c, by: -k, max: 20, say: 'Hop back ' + k + ' from ' + c + '.', short: c + ' − ' + k, why: 'Do not say ' + c + '. Count back ' + k + ': <b>' + (c - k) + '</b>.' },
      I.pAny()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can add <em>three numbers</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Snack orders', home: 'Add 4 + 3 + 6 and 5 + 2 + 5.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-add3n', skill: 'I can add three numbers.', builds: 'Level 1, Lesson 13: make a ten to add', grower: { label: 'Plums', slots: 40 }, screens: S }); });
})();
