/* v2/app/g1-math/clock.js: Level 1 Math, Lesson 12: tell time to the hour and half hour (MATH.MEAS.L02.02; her book 1.4 "Clocks").
   I can tell time to the hour and half hour. Builds on Lesson 3 (counting to 20: the numbers 1 to 12 around the clock).
   Story: Shmuli's morning, the day his loose tooth comes out. Clock faces are drawn as the math model (PV.clock); scenes come from the library.
   Read the clock (tread, only :00 and :30 to tap), set the clock (tset, the minute hand moves 30 at a time). Big moment: set the five clocks of his day.
   The mistake taught head-on: at half past, the short hand is past the hour, not at the next one. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, T = PV.tstr;
  var PIC = { scene: '/pics/g1-tooth-p2.webp', alt: 'Shmuli bites a slice of toast with jam and a tiny tooth sticks out of the bite while Eli watches',
    cover: '/pics/g1-tooth-p1.webp', coverAlt: 'Shmuli wiggles a loose front tooth with his finger while Eli watches',
    end: '/pics/g1-tooth-p8.webp', endAlt: 'Shmuli grins with a gap in his teeth and holds up the tiny tooth while Eli and Abba laugh',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var CK = function (h, m) { return '<div style="width:170px;margin:0 auto">' + PV.clock(h, m) + '</div>'; };
  var nx = function (h) { return h % 12 + 1; };
  var why = function (h, m) { return m === 0 ? 'The long hand is on 12. The short hand is on ' + h + ': <b>' + T(h, 0) + '</b>.'
    : 'The long hand is on 6: 30 minutes. The short hand is just past ' + h + ': <b>' + T(h, 30) + '</b>.'; };
  var read = function (h, m, say) { return { kind: 'tread', h: h, m: m, n: T(h, m), mins: [0, 30], say: say || 'What time is it?', short: 'read ' + T(h, m), why: why(h, m) }; };
  var set = function (h, m, say) { return { kind: 'tset', h: h, m: m, n: T(h, m), sh: 12, sm: 0, step: 30, noRing: true, names: ['Long hand', 'Short hand'], say: say || 'Set the clock to <em>' + T(h, m) + '</em>.', short: 'set ' + T(h, m), why: why(h, m) }; };
  /* which time does the clock show? the right one, the half/hour swap, and the next hour */
  var pick = function (h, m) { return G4.shuf({ kind: 'pick', say: 'Which time does the clock show?', show: CK(h, m), opts: [T(h, m), T(h, 30 - m), T(nx(h), m)], right: 0, n: T(h, m), short: 'which ' + T(h, m), why: why(h, m) }); };
  var I = {
    rH: function () { return read(R(1, 12), 0); }, sH: function () { return set(R(1, 11), 0); }, pH: function () { return pick(R(1, 12), 0); },
    rHalf: function () { return read(R(1, 12), 30); }, sHalf: function () { return set(R(1, 11), 30); }, pHalf: function () { return pick(R(1, 12), 30); },
    rAny: function () { return read(R(1, 12), R(0, 1) * 30); }, sAny: function () { return set(R(1, 11), R(0, 1) * 30); }
  };
  var LEVELS = [
    { name: 'Level 1: o\'clock', n: 4, gen: function (k) { return [I.rH, I.pH, I.sH, I.rH][k](); } },
    { name: 'Level 2: half past', n: 4, gen: function (k) { return [I.rHalf, I.pHalf, I.sHalf, I.rHalf][k](); } },
    { name: 'Level 3: both', n: 4, gen: function (k) { return [I.rAny, I.sAny, function () { return R(0, 1) ? I.pH() : I.pHalf(); }, I.sAny][k](); } }
  ];
  var checkSet = function () { return [I.pHalf(), I.rH(), I.sHalf(), I.rHalf(), I.pH(), I.sH()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Shmuli\'s morning', run: function (sc) {
    PV.show(sc, STAGE.say('<em>What time</em> is it?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli eats toast at 7 o\'clock.</p><p>Crunch! His tooth comes out.</p><p>The clock says when.</p></div></div>');
    PV.next('Let\'s read clocks');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Shmuli\'s morning', run: function (sc) {
    var it = read(7, 0, 'Toast time! What time is it?'); it.pay = '7:00!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'nline', from: 12, by: -2, say: 'Warm-up! Hop back 2 from 12.', short: '12 − 2', why: 'Do not say 12. Say 11, 10: <b>10</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, max: 2, say: 'Warm-up! What is 1 more than 11?', show: BG('11 + 1 = ?'), short: '11 + 1', why: '1 more than 11 is <b>12</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: o\'clock', run: function (sc) {
    G4.worked(sc, 'Clocks have a <em>short</em> and a <em>long hand</em>.', [CK(3, 0) + BG('3:00'), CK(9, 0) + BG('9:00'), CK(12, 0) + BG('12:00')],
      ['Long hand on 12. Short hand on 3: 3:00.', 'Long hand on 12. Short hand on 9: 9:00.', 'Both hands on 12: 12:00.'], 'Long hand on 12: o\'clock. The short hand tells the hour.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: half past', run: function (sc) {
    G4.worked(sc, 'Half past <em>3</em>.', [CK(3, 0) + BG('3:00'), CK(3, 30) + BG('3:30'), CK(4, 0) + BG('4:00')],
      ['3:00. The long hand goes around.', 'Half way, it is on 6: 3:30.', 'All the way around: 4:00.'], 'Long hand on 6: half past. Say the number the short hand just passed.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: which hour?', run: function (sc) {
    G4.worked(sc, 'Read the <em>short hand</em> at half past.', [CK(8, 30), CK(8, 30) + BG('past 8'), CK(8, 30) + BG('8:30')],
      ['The short hand is between 8 and 9.', 'It just passed 8. It is not at 9 yet.', 'So it is 8:30, not 9:30.'], 'At half past, say the number the short hand just passed.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Long hand on 12.', false];
    var it = read(5, 0); it.pay = '5 o\'clock!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which number did it pass?', true];
    PV.ask(sc, { kind: 'who', say: 'What time is it? Who\'s right?', show: CK(10, 30),
      opts: [{ name: 'Dovid', say: 'It is 10:30.', pic: PIC.dovid }, { name: 'Avi', say: 'It is 6:10.', pic: PIC.avi }, { name: 'Eli', say: 'It is 11:30.', pic: PIC.eli }], right: 0,
      why: 'The short hand just passed 10. It is not at 11 yet: <b>10:30</b>. Avi mixed up the hands.', pay: 'Dovid read it right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Move the short hand to 2.', true]; PV.ask(sc, set(2, 0), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Long hand on 6: half past.', true]; PV.ask(sc, read(6, 30), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* Shmuli's day: five clocks to set */
  var ORD = [[6, 30, 'He wakes up at 6:30.'], [7, 0, 'He eats toast at 7:00.'], [9, 0, 'Cheder starts at 9:00.'], [12, 30, 'Lunch is at 12:30.'], [4, 30, 'He shows Zeidy at 4:30.']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Shmuli\'s day', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Set the five clocks of Shmuli\'s day.'); window.__big = { ask: true }; STAGE.item();
    var it = set(o[0], o[1], o[2] + ' Set it.'); it.pay = T(o[0], o[1]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Clock ' + (oi + 1), slip: T(o[0], o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: CK(6, 30) + G4.oopsShow(PIC.dovid, 'Dovid', 'It is 7:30 ?'),
      opts: ['He read the next number.', 'Nothing. It is right.', 'He mixed up the hands.'], right: 0, n: 'next number',
      why: 'The short hand just passed 6. It is not at 7 yet. It is 6:30.', pay: 'Say the number it passed!' }, 'learn', function () {
      PV.ask(sc, read(6, 30, 'Fix it. What time is it?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(11, 20), k = R(1, 3), d = R(2, 8), t = R(1, 9), o = R(0, 9);
    G4.mixed(sc, [
      { kind: 'pad', n: a - k, max: 2, say: 'Count back. Write the answer.', show: BG(a + ' − ' + k + ' = ?'), short: a + ' − ' + k, why: 'Do not say ' + a + '. Count back ' + k + ': <b>' + (a - k) + '</b>.' },
      { kind: 'pad', n: 2 * d + 1, max: 2, say: 'Use the double. Then add 1.', show: BG(d + ' + ' + (d + 1) + ' = ?'), short: d + ' + ' + (d + 1), why: d + ' + ' + d + ' = ' + 2 * d + '. One more is <b>' + (2 * d + 1) + '</b>.' },
      { kind: 'tno', t: t, o: o, n: t * 10 + o, say: 'Fill in the tens and ones.', show: BG(String(t * 10 + o)), short: 'tens ones ' + (t * 10 + o), why: (t * 10 + o) + ' is <b>' + t + ' tens ' + o + ' ones</b>.' },
      I.rAny()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can tell <em>time</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Shmuli\'s day', home: 'Read a clock at home on the hour and at half past.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-clock', skill: 'I can tell time to the hour and half hour.', builds: 'Level 1, Lesson 3: counting to 20', grower: { label: 'Clocks', slots: 40 }, screens: S }); });
})();
