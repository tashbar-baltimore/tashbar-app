/* v2/app/g3-math/time3.js: Level 3 Math, time to the minute and how much time passed (program.json Level 3 "Time to the minute, elapsed time"; 3.MD.A.1).
   I can tell time to the minute and find how long something takes. Builds on g2-math/time1 (time to 5 minutes).
   Story: a crow sat on the long hand of the shul tower clock (the Level 3 clock book); Zeidy and the boys set it right to the minute and fix it.
   Model: the clock face (count by 5s, then by 1s), and two clocks, start and end: hop to the hour, then hop to the end.
   Kinds: pad (minutes), pick (3 times, one matches), tset with 1-minute steps (it.fine), who.
   Mistake met head-on: 3:50 to 4:10 worked as 410 - 350 = 60 (an hour is 60 minutes, not 100). Big moment: Zeidy's five jobs in the tower. */
(function () {
  var R = PV.rnd, B = G4.big, T = PV.tstr;
  var PIC = { scene: '/pics/g3-clock-c9.webp', alt: 'Naftali\'s Zeidy and five boys crouch in the clock room and watch a black crow sit on the clock\'s long hand',
    work: '/pics/g3-clock-c10.webp', walt: 'Zeidy files a new brass gear in his workshop full of clocks',
    end: '/pics/g3-clock-c2-left.webp', ealt: 'Zeidy oils the brass gears of the tower clock while four boys watch',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var clk = function (h, m, ring) { return '<div class="partshow" style="max-width:240px;margin:0 auto">' + PV.clock(h, m, { ring: ring }) + '</div>'; };
  var two = function (a, b) { return '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px 28px">' + [['Start', a], ['End', b]].map(function (x) {
    return '<div style="text-align:center"><b style="font-size:22px">' + x[0] + '</b>' + PV.clock(x[1][0], x[1][1]) + '<div class="num" style="font-size:28px">' + T(x[1][0], x[1][1]) + '</div></div>'; }).join('') + '</div>'; };
  var nx = function (h) { return h % 12 + 1; }, pv = function (h) { return h === 1 ? 12 : h - 1; };
  var tm1 = function () { for (;;) { var m = R(6, 58); if (m % 5) return [R(1, 12), m]; } };   /* a time to the minute: never on a 5 */
  var add = function (h, m, d) { var t = m + d; return [t >= 60 ? nx(h) : h, t % 60]; };
  var I = {
    /* how many minutes: count by 5s to the number just passed, then the small marks */
    mins: function () { var t = tm1(), f = Math.floor(t[1] / 5);
      return { kind: 'pad', n: t[1], max: 2, say: 'How many minutes past the hour?', show: clk(t[0], t[1], false), short: 'minutes at ' + T(t[0], t[1]),
        why: 'Long hand just past the ' + f + ': count by 5s to ' + f * 5 + '. Then ' + t[1] % 5 + ' small mark' + (t[1] % 5 > 1 ? 's' : '') + ': <b>' + t[1] + '</b>.' }; },
    /* read it: one choice is off by 5, one has the wrong hour */
    read: function () { var t = tm1(), h = t[0], m = t[1], r = T(h, m), w1 = T(h, m + 5 < 60 ? m + 5 : m - 5), w2 = T(m >= 30 ? nx(h) : pv(h), m);
      return G4.shuf({ kind: 'pick', say: 'What time is it?', show: clk(h, m, false), opts: [r, w1, w2], right: 0, n: r, short: 'read ' + r,
        why: 'Short hand: past the ' + h + '. Long hand: ' + Math.floor(m / 5) * 5 + ' and ' + m % 5 + ' more. <b>' + r + '</b>.' }); },
    /* set it: hours, 5s, then 1s */
    set: function (t, say) { t = t || tm1();
      return { kind: 'tset', fine: true, names: ['Long hand', 'Short hand'], h: t[0], m: t[1], n: T(t[0], t[1]), sh: 12, sm: 0, say: say || ('Set the clock to <em>' + T(t[0], t[1]) + '</em>.'), short: 'set ' + T(t[0], t[1]),
        why: T(t[0], t[1]) + ': short hand past the ' + t[0] + '. Long hand ' + t[1] % 5 + ' marks past ' + Math.floor(t[1] / 5) * 5 + '.' }; },
    /* later: start on the clock, move the long hand forward d minutes (it carries into the next hour) */
    later: function (s, d, say) { s = s || [R(1, 11), R(2, 10) * 5]; d = d || R(12, 50); if ((s[1] + d) % 60 === 0) d++; var e = add(s[0], s[1], d), cross = s[1] + d >= 60;
      return { kind: 'tset', fine: true, names: ['Long hand', 'Short hand'], h: e[0], m: e[1], n: T(e[0], e[1]), sh: s[0], sm: s[1], noRing: true, say: say || ('It starts at ' + T(s[0], s[1]) + '. It takes ' + d + ' minutes. Set the end.'), short: T(s[0], s[1]) + ' + ' + d,
        why: cross ? T(s[0], s[1]) + ' to ' + T(nx(s[0]), 0) + ' is ' + (60 - s[1]) + '. ' + (d - 60 + s[1]) + ' more: <b>' + T(e[0], e[1]) + '</b>.' : 'Count on ' + d + ' from ' + T(s[0], s[1]) + ': <b>' + T(e[0], e[1]) + '</b>.' }; },
    /* how long: two clocks */
    long: function (s, d, say) { s = s || [R(1, 11), R(1, 11) * 5]; d = d || R(12, 55); if ((s[1] + d) % 60 === 0) d++; var e = add(s[0], s[1], d), cross = s[1] + d >= 60;
      return { kind: 'pad', n: d, max: 2, say: say || 'How many minutes from start to end?', show: two(s, e), short: T(s[0], s[1]) + ' to ' + T(e[0], e[1]),
        why: cross ? T(s[0], s[1]) + ' to ' + T(nx(s[0]), 0) + ' is ' + (60 - s[1]) + '. Then ' + e[1] + ' more. ' + (60 - s[1]) + ' + ' + e[1] + ' = <b>' + d + '</b>.' : 'From ' + s[1] + ' to ' + e[1] + ' minutes: <b>' + d + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: read to the minute', n: 6, gen: function (k) { return [I.mins, I.read, I.mins, I.set, I.read, I.mins][k](); } },
    { name: 'Level 2: minutes later', n: 6, gen: function (k) { return [I.set, I.later, I.read, I.later, I.set, I.later][k](); } },
    { name: 'Level 3: how long?', n: 6, gen: function (k) { return [I.long, I.later, I.long, I.read, I.long, I.later][k](); } }
  ];
  var checkSet = function () { return [I.mins(), I.read(), I.set(), I.later(), I.long(), I.long()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The crow', run: function (sc) {
    PV.show(sc, STAGE.say('A crow sat on the <em>long hand</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The shul clock is slow now.</p><p>Zeidy must set it right.</p><p>He needs the exact minute.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The crow', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Zeidy\'s watch. What time is it?', show: clk(4, 37, false), opts: ['4:35', '4:37', '4:40'], right: 1, n: '4:37',
      why: 'The long hand is 2 marks past the 7. 35, then 36, 37. <b>4:37</b>. Let\'s learn it!', pay: '4:37!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 35, max: 2, say: 'Warm-up! Long hand on the 7. How many minutes?', show: clk(2, 35, false), short: 'hand on 7', why: 'Count by 5s, 7 times: <b>35</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'tread', h: 7, m: 20, n: '7:20', say: 'Warm-up! What time is it?', short: '7:20', why: 'Short hand past the 7. Long hand on the 4: 20. <b>7:20</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: to the minute', run: function (sc) {
    G4.worked(sc, 'Read the clock <em>to the minute</em>.', [clk(3, 47, false), clk(3, 47, true), clk(3, 47, true)],
      ['The long hand is past the 9.', 'Count by 5s to the 9: 45.', 'Count the small marks: 46, 47.'], '<b>3:47</b>. Count by 5s, then by 1s.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: minutes later', run: function (sc) {
    G4.worked(sc, 'Start 4:50. <em>25 minutes</em> later?', [clk(4, 50, true), clk(5, 0, true), clk(5, 15, true)],
      ['It starts at 4:50.', '10 minutes fills the hour: 5:00.', '15 are left: 5:15.'], 'Fill up to the hour first. <b>5:15</b>.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: how long?', run: function (sc) {
    G4.worked(sc, 'From 2:40 to 3:15. <em>How long?</em>', [two([2, 40], [3, 15]), two([2, 40], [3, 15]), two([2, 40], [3, 15])],
      ['2:40 to 3:00 is 20 minutes.', '3:00 to 3:15 is 15 more.', '20 + 15 = 35 minutes.'], 'Hop to the hour. Then hop to the end.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: an hour is 60', run: function (sc) {
    G4.worked(sc, 'An hour has <em>60 minutes</em>.', [clk(6, 0, true), clk(6, 30, true), clk(7, 0, true)],
      ['The long hand goes all the way around.', 'Halfway is 30 minutes.', 'All the way is 60 minutes.'], 'One hour = 60 minutes, not 100.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count by 5s to the 4. Then the marks.', false];
    PV.ask(sc, { kind: 'pad', n: 23, max: 2, say: 'How many minutes past the hour?', show: clk(8, 23, true), short: 'minutes at 8:23', why: 'Past the 4: 20. Then 3 marks: <b>23</b>.', pay: '23 minutes!' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Look where the short hand is.', true];
    PV.ask(sc, { kind: 'who', say: 'What time is it? Who\'s right?', show: clk(6, 52, false),
      opts: [{ name: 'Chaim', say: '7:52', pic: PIC.chaim }, { name: 'Avi', say: '6:52', pic: PIC.avi }, { name: 'Naftali', say: '6:10', pic: PIC.naftali }], right: 1,
      why: 'Short hand: near the 7, not there yet. Long hand: 50 and 2. <b>6:52</b>. Chaim read the wrong hour. Naftali read the number, not the minutes.', pay: 'Avi read both hands!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hour first. Then 5s, then 1s.', true];
    PV.ask(sc, I.set([9, 38], 'Set the clock to <em>9:38</em>.'), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hop to the hour first.', true];
    PV.ask(sc, I.long([5, 45], 30), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* Zeidy's five jobs in the tower: two "when is it done?", two "how long?", one "set it to the minute" */
  var JOB = [
    function () { return I.later([9, 15], 40, 'Oil the gears. Start 9:15. It takes 40 minutes. Set the end.'); },
    function () { return I.long([9, 55], 25, 'Fix the long hand: 9:55 to 10:20. How many minutes?'); },
    function () { return I.long([12, 10], 35, 'Lunch: 12:10 to 12:45. How many minutes?'); },
    function () { return I.later([1, 35], 50, 'Paint the clock face. Start 1:35. It takes 50 minutes. Set the end.'); },
    function () { return I.set([4, 48], 'Mincha is at 4:48. Set the tower clock.'); }
  ], ji = 0;
  S.push({ id: 'big', sec: 'build', label: 'Zeidy\'s jobs', run: function bigRun(sc) {
    var it = JOB[ji](), hd = G4.bigHead(PIC.work, PIC.walt, 'Zeidy\'s five jobs in the tower.'); window.__big = { ask: true }; STAGE.item(); it.pay = 'Job ' + (ji + 1) + ' done!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Job ' + (ji + 1), slip: String(it.n) + (it.kind === 'pad' ? ' minutes' : '') }); ji++; if (ji < JOB.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 3:50 to 4:10 is 60 minutes. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '410 − 350 = 60 ?'),
      opts: ['An hour has 60 minutes, not 100.', 'He should add the two times.', 'Nothing. It is right.'], right: 0, n: '60, not 100',
      why: 'Clock minutes stop at 60. Hop to the hour instead.', pay: 'Hop to the hour!' }, 'learn', function () {
      PV.ask(sc, I.long([3, 50], 20, 'Fix it. 3:50 to 4:10. How many minutes?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 56, max: 2, say: 'Multiply.', show: B('7 × 8 = ' + Q), short: '7 × 8', why: '7 × 8 = <b>56</b>.' },
      { kind: 'pad', n: 7, max: 2, say: 'Divide.', show: B('42 ÷ 6 = ' + Q), short: '42 ÷ 6', why: '6 × 7 = 42, so 42 ÷ 6 = <b>7</b>.' },
      { kind: 'pad', n: 350, max: 3, say: 'Round 347 to the nearest ten.', show: B('347 → ' + Q), short: 'round 347', why: '347 is closer to 350 than to 340. <b>350</b>.' },
      { kind: 'pad', n: 24, max: 2, say: 'A rug is 4 rows of 6 squares. How many squares?', show: B('4 rows of 6'), short: '4 rows of 6', why: '4 × 6 = <b>24</b> squares.' },
      I.long()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Count by 5s, then by 1s. <em>Hop to the hour.</em>', pic: PIC.end, alt: PIC.ealt, title: 'Zeidy\'s jobs', home: 'Look at a clock at supper. Say the exact minute.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g3-time3', skill: 'I can tell time to the minute and find how long something takes.', builds: 'Time to 5 minutes (Level 2)', grower: { label: 'Clock gears', slots: 40 }, screens: S }); });
})();
