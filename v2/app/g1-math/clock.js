/* v2/app/g1-math/clock.js: Level 1 Math, Lesson 12: tell time to the hour and half hour (MATH.MEAS.L02.02; her book 1.4 "Clocks").
   I can tell time to the hour and half hour. Builds on Lesson 3 (counting to 20: the numbers 1 to 12 around the clock).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (Market Street: set the tower clock) does the practice.
   World (mworld.js): the market square, the same place as the game. The tower clock, big in the middle of the square.
   Two ways: read it (tap the hour the short hand shows, then :00 or :30); set it (tap a number for the long hand, then for the short hand).
   The mistake taught head-on: at half past, the short hand is past the hour, not at the next one (Eli reads 4:30 as 5:30, in the check).
   Teach it again, another way (L.reteach): the long hand walks from 12 to 6 while the short hand moves halfway to the next number.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, M = MW;
  var PIC = { end: '/pics/g1-tooth-p8.webp', endAlt: 'Shmuli grins with a gap in his teeth and holds up the tiny tooth while Eli and Abba laugh' };
  var hm = function (half) { return [R(1, 12), half == null ? (R(0, 1) ? 30 : 0) : half ? 30 : 0]; };
  var read = function (half) { var t = hm(half); return M.clockRead(t[0], t[1]); };
  var set = function (half) { var t = hm(half); return M.clockSet(t[0], t[1]); };
  var oops = function () { var h = R(2, 10); return M.clockRead(h, 30, { say: 'Eli says ' + (h + 1) + ':30. What time is it really?',
    why: 'The short hand is past ' + h + ', not yet ' + (h + 1) + '. It is still the ' + h + ' hour: <b>' + h + ':30</b>.' }); };
  var LEVELS = [
    { name: 'Read the clock', n: 2, gen: function () { return read(); } },
    { name: 'Set the clock', n: 2, gen: function () { return set(); } },
    { name: 'Half past', n: 2, gen: function () { return R(0, 1) ? read(true) : set(true); } }
  ];
  var checkSet = function () { return [read(false), set(true), oops(), read(true), set(false), set(true)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: tell time on the <em>tower clock</em>!')); M.drawClock(3, 0); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var n = R(2, 11); PV.ask(sc, M.clockNum(n + 1, 'Warm-up. Tap the number after ' + n + '.'), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me read', run: function (sc) {
    M.watch(sc, 'Watch me <em>read the clock</em>.', [
      { f: function () { M.drawClock(3, 0); }, line: 'The short hand shows the hour: 3.' },
      { f: function () { M.drawClock(3, 0, { on: [12] }); }, line: 'The long hand is on 12. That is :00. <b>3:00</b>.' },
      { f: function () { M.drawClock(3, 30, { on: [6] }); }, line: 'Now the long hand is on 6. That is :30.' },
      { f: function () { M.drawClock(3, 30, { on: [3, 4] }); }, line: 'The short hand is past 3, not yet 4. <b>3:30</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Short hand first. It is past which number?', false]; PV.ask(sc, M.clockRead(8, 30), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me set', run: function (sc) {
    M.watch(sc, 'Watch me <em>set 7:00</em>.', [
      { f: function () { M.drawClock(null, null); }, line: ':00 means the long hand goes on 12.' },
      { f: function () { M.drawClock(null, 0, { on: [12] }); }, line: 'Long hand on 12.' },
      { f: function () { M.drawClock(7, 0, { on: [7] }); }, line: 'Short hand on 7. <b>7:00</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = [':30: the long hand goes on 6.', false]; PV.ask(sc, M.clockSet(5, 30), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can read and set the <em>clock</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The tower clock', home: 'Read a clock at home at :00 and :30.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): the long hand walks halfway round; the short hand goes halfway to the next number */
  var reteach = function (sc, back) { var g = M.again(back), st = [{ f: function () { M.drawClock(2, 0); }, line: 'It is 2:00. Watch both hands move.' }];
    [10, 20, 30].forEach(function (m) { st.push({ f: function () { M.drawClock(2, m); }, line: 'The long hand moves on.', wait: 1100 }); });
    st.push({ f: function () { M.drawClock(2, 30, { on: [2, 3] }); }, line: 'Halfway round. The short hand is halfway from 2 to 3.' });
    st.push({ f: function () { M.drawClock(2, 30, { on: [2] }); }, line: 'It is not 3 yet. <b>2:30</b>.' });
    M.watch(sc, 'Let\'s watch the hands move.', st, function () {
      g.we(); PV.nextHint = ['Which number did the short hand pass?', false];
      PV.ask(sc, M.clockRead(R(3, 9), 30), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M.SCENE, reteach: reteach, id: 'g1-clock', game: { game: 'market', skill: 'MATH.MEAS.L02.02' }, skill: 'I can tell time to the hour and half hour.', builds: 'Level 1, Lesson 3: counting to 20', grower: { label: 'Bells', slots: 24 }, screens: S }); });
})();
