/* v2/app/g1-math/miss.js: Level 1 Math, Lesson 14: find the missing number, 8 + ? = 13 (MATH.OPS.L02.06; the Grade 2 practice-book order puts "missing numbers" and "think addition" right after count back and make a ten).
   I can find the missing number. Builds on Lesson 13 (make a ten to add) and Lesson 11 (count back).
   Story: Zeidy's goats; each pen needs so many, how many more must come in? Counters on ten frames (tenf with miss: he puts counters until the total, then writes how many he put).
   The mistake taught head-on: the answer is the part you put, not the total, and not the two numbers added. Big moment: fill five goat pens. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, FR = G1M.frames, BG = G1M.big;
  var PIC = { scene: '/pics/g1-barn-p6.webp', alt: 'Shmuli and Eli kneel in the hay with wide eyes as Zeidy holds up a lantern beside a mother goat and her new baby',
    cover: '/pics/g1-barn-p4.webp', coverAlt: 'Zeidy winks and points into the open barn full of hay while Shmuli and Eli look nervous',
    end: '/pics/g1-barn-p7.webp', endAlt: 'Shmuli gently pets a soft baby goat while Eli claps his hands',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var two = function () { var a = R(4, 9), b = R(2, Math.min(9, 18 - a)); return [a, b]; };
  var why = function (a, b) { return a + ' and <b>' + b + '</b> more make ' + (a + b) + '. So ' + a + ' + ' + b + ' = ' + (a + b) + '.'; };
  var frame = function (a, b, say) { return { kind: 'tenf', op: '+', miss: true, a: a, b: b, n: b, say: say || 'Put more to make ' + (a + b) + '. How many?', qsay: 'How many more make ' + (a + b) + '?', cue: a + ' + ? = ' + (a + b), short: a + ' + ? = ' + (a + b), why: why(a, b) }; };
  var pad = function (a, b, pic, say) { return { kind: 'pad', n: b, max: 2, say: say || 'What is the missing number?', show: (pic ? FR(a, b) : '') + BG(a + ' + ? = ' + (a + b)), short: a + ' + ? = ' + (a + b), why: why(a, b) }; };
  var I = {
    frame: function () { var p = two(); return frame(p[0], p[1]); },
    padP: function () { var p = two(); return pad(p[0], p[1], true); },
    padN: function () { var p = two(); return pad(p[0], p[1], false); },
    /* take away by thinking addition: 13 − 8 = ? is 8 + ? = 13 */
    think: function () { var p = two(), a = p[0], b = p[1];
      return { kind: 'pad', n: b, max: 2, say: 'Think: ' + a + ' + ? = ' + (a + b) + '.', show: BG((a + b) + ' − ' + a + ' = ?'), short: (a + b) + ' − ' + a, why: a + ' + ' + b + ' = ' + (a + b) + ', so ' + (a + b) + ' − ' + a + ' = <b>' + b + '</b>.' }; },
    /* which number fits? the part, the total, the two numbers added */
    pick: function () { var p = two(), a = p[0], b = p[1], n = a + b;
      return G4.shuf({ kind: 'pick', say: 'Which number goes in the box?', show: BG(a + ' + ? = ' + n), opts: [String(b), String(n), String(a === b ? (b === 9 ? 8 : b + 1) : a)], right: 0, n: String(b), short: 'which ' + a + ' + ? = ' + n, why: why(a, b) }); }
  };
  var LEVELS = [
    { name: 'Level 1: put more', n: 4, gen: function (k) { return [I.frame, I.padP, I.frame, I.pick][k](); } },
    { name: 'Level 2: the missing number', n: 4, gen: function (k) { return [I.padP, I.pick, I.frame, I.padN][k](); } },
    { name: 'Level 3: think addition', n: 4, gen: function (k) { return [I.padN, I.think, I.padN, I.think][k](); } }
  ];
  var checkSet = function () { return [I.pick(), I.frame(), I.padN(), I.think(), I.padP(), I.padN()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s goats', run: function (sc) {
    PV.show(sc, STAGE.say('How many <em>more</em>?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Zeidy\'s pen holds 10 goats.</p><p>7 goats are in.</p><p>How many more can come in?</p></div></div>' + '<div class="hpoint"><span>The point</span>Count on from the part to the whole. That is the missing number.</div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zeidy\'s goats', run: function (sc) {
    var it = frame(7, 3, 'Put more to make 10. How many?'); it.pay = '7 + 3 = 10!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 14, max: 2, say: 'Warm-up! Make a ten. Then add the rest.', show: FR(9, 5) + BG('9 + 5 = ?'), short: '9 + 5', why: '9 + 1 = 10, and 4 more: <b>14</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'nline', from: 11, by: -2, say: 'Warm-up! Hop back 2 from 11.', short: '11 − 2', why: 'Do not say 11. Say 10, 9: <b>9</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the missing part', run: function (sc) {
    G4.worked(sc, 'Find the <em>missing number</em>.', [FR(8, 0) + BG('8 + ? = 13'), FR(8, 5) + BG('8 and 5 more'), BG('8 + 5 = 13')],
      ['8 goats are in. We need 13.', 'Put more until there are 13. We put 5.', 'The missing number is 5.'], 'The missing number is the part you put.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: count on', run: function (sc) {
    G4.worked(sc, 'Count on for <em>9 + ? = 12</em>.', [BG('9 + ? = 12'), BG('10, 11, 12'), BG('9 + 3 = 12')],
      ['Start on 9. Do not say 9.', 'Count on to 12: 10, 11, 12.', 'That is 3 numbers. The missing number is 3.'], 'Count on from the small part to the total.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: think addition', run: function (sc) {
    G4.worked(sc, 'Take away by <em>thinking addition</em>.', [BG('14 − 6 = ?'), BG('6 + ? = 14'), BG('6 + 8 = 14, so 14 − 6 = 8')],
      ['14 − 6: what is left?', 'Think: 6 and what make 14?', '6 + 8 = 14. So 14 − 6 = 8.'], 'To take away, think: what goes with it to make the total?');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put one at a time. Stop at 11.', false];
    var it = frame(6, 5); it.pay = '6 + 5 = 11!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count on from 9 to 15.', true];
    PV.ask(sc, { kind: 'who', say: 'What goes in the box? Who\'s right?', show: BG('9 + ? = 15'),
      opts: [{ name: 'Dovid', say: 'It is 6.', pic: PIC.dovid }, { name: 'Avi', say: 'It is 5.', pic: PIC.avi }, { name: 'Eli', say: 'It is 24.', pic: PIC.eli }], right: 0,
      why: '10, 11, 12, 13, 14, 15: 6 more. 9 + 6 = 15, so <b>6</b>. Eli added 9 and 15. Avi missed a hop.', pay: 'Dovid counted on!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count on: 8, 9, 10, 11.', true]; PV.ask(sc, pad(7, 4, true), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Think: 5 + ? = 12.', true];
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Think: 5 + ? = 12.', show: BG('12 − 5 = ?'), short: '12 − 5', why: '5 + 7 = 12, so 12 − 5 = <b>7</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five goat pens: how many more goats come in? */
  var ORD = [[6, 4, 'Pen 1 has 6 goats. It needs 10.'], [8, 4, 'Pen 2 has 8 goats. It needs 12.'], [9, 6, 'Pen 3 has 9 goats. It needs 15.'], [7, 7, 'Pen 4 has 7 goats. It needs 14.'], [5, 6, 'Pen 5 has 5 goats. It needs 11.']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The goat pens', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Fill five pens. How many more goats?'); window.__big = { ask: true }; STAGE.item();
    var it = frame(o[0], o[1], o[2]); it.pay = o[1] + ' more! ' + o[0] + ' + ' + o[1] + ' = ' + (o[0] + o[1]) + '.';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Pen ' + (oi + 1), slip: o[0] + ' + ' + o[1] + ' = ' + (o[0] + o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '6 + ? = 14<br>? = 20'),
      opts: ['He added 6 and 14.', 'Nothing. It is right.', 'He wrote the total.'], right: 0, n: 'added',
      why: '6 + 14 is 20, but the box needs the part. 6 + 8 = 14, so it is 8.', pay: 'Find the part!' }, 'learn', function () {
      PV.ask(sc, pad(6, 8, true, 'Fix it. What goes in the box?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(6, 9), b = R(11 - a, 9), h = R(1, 12), c = R(11, 20), k = R(1, 3);
    G4.mixed(sc, [
      { kind: 'tread', h: h, m: 0, n: PV.tstr(h, 0), mins: [0, 30], say: 'What time is it?', short: 'read ' + PV.tstr(h, 0), why: 'The long hand is on 12. The short hand is on ' + h + ': <b>' + PV.tstr(h, 0) + '</b>.' },
      { kind: 'pad', n: a + b, max: 2, say: 'Make a ten. Then add the rest.', show: BG(a + ' + ' + b + ' = ?'), short: a + ' + ' + b, why: a + ' needs ' + (10 - a) + ' to make 10. 10 + ' + (b - 10 + a) + ' = <b>' + (a + b) + '</b>.' },
      { kind: 'nline', from: c, by: -k, max: 20, say: 'Hop back ' + k + ' from ' + c + '.', short: c + ' − ' + k, why: 'Do not say ' + c + '. Count back ' + k + ': <b>' + (c - k) + '</b>.' },
      I.padN()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can find the <em>missing number</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The goat pens', home: 'Find 7 + ? = 12 and 9 + ? = 16.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-miss', skill: 'I can find the missing number.', builds: 'Level 1, Lesson 13: make a ten to add', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.06' }, grower: { label: 'Goats', slots: 40 }, screens: S }); });
})();
