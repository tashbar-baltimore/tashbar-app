/* v2/app/g3-math/time3.js: Grade 3 Math, time to the minute and how much time passed (program.json Level 3; 3.MD.A.1; game MATH.MEAS.L04.07).
   I can tell time to the minute and find how long. Builds on g2-math time1 (time to 5 minutes).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Last Cable Car
   (levels T1, T2, T3) does the practice. The world: Zeidy and the boys set the shul's tower clock (pictures g3-clock-*).
   Two ways, each a Watch me then a Together:
     to the minute: count by 5s to the number just passed, then the small marks (3:47); he sets the hands (kind tset).
     minutes later: hop to the next hour, then the rest (3:50 + 20 = 4:10); he sets the end.
   Deepen: how long between two clocks. The mistake taught head-on (check): 3:50 to 4:10 worked as 410 − 350 = 60.
   Teach it again another way (L.reteach): count the minutes on a still clock, 5s then 1s. */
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
        why: T(t[0], t[1]) + ': short hand past the ' + t[0] + '. Long hand ' + t[1] % 5 + (t[1] % 5 === 1 ? ' mark' : ' marks') + ' past ' + Math.floor(t[1] / 5) * 5 + '.' }; },
    /* later: start on the clock, move the long hand forward d minutes (it carries into the next hour) */
    later: function (s, d, say) { s = s || [R(1, 12), R(1, 58)]; d = d || R(12, 50); if ((s[1] + d) % 60 === 0) d++; var e = add(s[0], s[1], d), cross = s[1] + d >= 60;
      return { kind: 'tset', fine: true, names: ['Long hand', 'Short hand'], h: e[0], m: e[1], n: T(e[0], e[1]), sh: s[0], sm: s[1], noRing: true, say: say || ('The game starts at ' + T(s[0], s[1]) + '. It lasts ' + d + ' minutes. Set the end time.'), short: T(s[0], s[1]) + ' + ' + d,
        why: cross ? T(s[0], s[1]) + ' to ' + T(nx(s[0]), 0) + ' is ' + (60 - s[1]) + '. ' + (d - 60 + s[1]) + ' more: <b>' + T(e[0], e[1]) + '</b>.' : 'Count on ' + d + ' from ' + T(s[0], s[1]) + ': <b>' + T(e[0], e[1]) + '</b>.' }; },
    /* how long: two clocks */
    long: function (s, d, say) { s = s || [R(1, 12), R(1, 58)]; d = d || R(12, 55); if ((s[1] + d) % 60 === 0) d++; var e = add(s[0], s[1], d), cross = s[1] + d >= 60;
      return { kind: 'pad', n: d, max: 2, say: say || 'How many minutes from start to end?', show: two(s, e), short: T(s[0], s[1]) + ' to ' + T(e[0], e[1]),
        why: cross ? T(s[0], s[1]) + ' to ' + T(nx(s[0]), 0) + ' is ' + (60 - s[1]) + '. Then ' + e[1] + ' more. ' + (60 - s[1]) + ' + ' + e[1] + ' = <b>' + d + '</b>.' : 'From ' + s[1] + ' to ' + e[1] + ' minutes: <b>' + d + '</b>.' }; }
  };
  var IS = function (s, d) { return I.later(s, d); };
  /* the usual mistake: 3:50 to 4:10 worked as 410 − 350 = 60 */
  I.oops = function () { var h = R(1, 10), m1 = [35, 45, 50, 55][R(0, 3)], m2 = R(1, 4) * 5, real = 60 - m1 + m2, bad = 100 + m2 - m1, nm = ['Dovid', 'Chaim', 'Avi'][R(0, 2)];
    return { kind: 'pick', say: nm + ' says ' + T(h, m1) + ' to ' + T(nx(h), m2) + ' is ' + bad + ' minutes. What went wrong?', show: two([h, m1], [nx(h), m2]),
      opts: ['He did ' + (nx(h) * 100 + m2) + ' − ' + (h * 100 + m1) + '.', 'He counted from ' + T(h, 0) + '.', 'He counted to ' + T(nx(nx(h)), m2) + '.'], right: 0, n: 'did 100s', short: 'oops ' + T(h, m1),
      why: 'An hour has 60 minutes, not 100. ' + T(h, m1) + ' to ' + T(nx(h), 0) + ' is ' + (60 - m1) + '. ' + (60 - m1) + ' + ' + m2 + ' = <b>' + real + '</b>.' }; };
  var LEVELS = [
    { name: 'To the minute', n: 2, gen: function (k) { return k ? I.read() : I.set(); } },
    { name: 'Minutes later', n: 2, gen: function () { return I.later(); } },
    { name: 'How long?', n: 2, gen: function (k) { return k ? I.later() : I.long(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.set(), I.later(), I.oops(), I.long(), I.set(), I.later()];
      ks = set.map(function (x) { return x.short; }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  /* Watch me on the clock: each step moves the hands and says one short line */
  var demo = function (sc, title, steps) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<div class="ask2"><div id="dck"></div><ol class="demo" id="dmo"></ol></div>'); PV.$('#nav').innerHTML = ''; var k = 0;
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; PV.$('#dck').innerHTML = '<div style="max-width:240px;margin:0 auto">' + PV.clock(s.h, s.m, { ring: s.ring }) + '</div>';
      PV.$('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, '')); setTimeout(step, 1600); };
    setTimeout(step, 400); };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: time to the <em>minute</em>.') + '<p class="hline">Zeidy sets the tower clock.</p>' + clk(4, 47, false)); PV.next('Let\'s start');
  } });
  /* warm-up: time to 5 minutes (g2-math time1) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var h = R(2, 10), m = [25, 35, 40][R(0, 2)];
    PV.ask(sc, { kind: 'pad', n: m, max: 2, say: 'Warm-up. How many minutes past ' + h + '?', show: clk(h, m, false), short: 'warm ' + T(h, m), why: 'Count by 5s to the long hand: <b>' + m + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    demo(sc, 'Watch me read <em>3:47</em>.', [{ h: 3, m: 47, line: 'Short hand: past the 3.' }, { h: 3, m: 47, line: 'Long hand: count by 5s. 5, 10 ... 45.' },
      { h: 3, m: 47, line: 'Then the small marks: 46, 47.' }, { h: 3, m: 47, line: 'It is <b>3:47</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = I.set([7, 23]); PV.nextHint = ['Short hand past 7. Long hand: 20, then 3 marks.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    demo(sc, 'Watch me: <em>3:50</em>, then 20 minutes.', [{ h: 3, m: 50, line: 'Start at 3:50.' }, { h: 4, m: 0, line: '10 minutes to 4:00.' },
      { h: 4, m: 10, line: '10 more: 4:10.' }, { h: 4, m: 10, line: '10 + 10 = 20 minutes. It ends at <b>4:10</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = IS([2, 40], 35); PV.nextHint = ['20 minutes to 3:00. Then 15 more.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) {
    demo(sc, 'Watch me: <em>12:47 to 1:20</em>. How long?', [{ h: 12, m: 47, line: 'Start at 12:47.' }, { h: 1, m: 0, line: '13 minutes to 1:00.' },
      { h: 1, m: 20, line: '20 more to 1:20.' }, { h: 1, m: 20, line: '13 + 20 = <b>33</b> minutes.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { var it = I.long([2, 48], 29); PV.nextHint = ['12 minutes to 3:00. Then 17 more.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can tell time to the <em>minute</em>!', pic: PIC.end, alt: PIC.ealt, title: 'The tower clock', home: 'Read a clock at home to the minute.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): he set the hands; now he counts the minutes on a still clock, 5s then 1s. */
  var reteach = function (sc, back) { var h = R(1, 11), m = R(36, 54), d = 60 - m + R(6, 24), e = add(h, m, d);
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: count!') + '<p class="hline">Count by 5s. Then the small marks.</p>' + clk(3, 47));
    PV.next('Show me', function () { var it = I.mins(); PV.nextHint = ['5, 10, 15 ... then 1, 2.', false];
      PV.ask(sc, it, 'learn', function () {
        PV.nextHint = ['Count from ' + m + ' up to 60.', false];
        PV.ask(sc, { kind: 'pad', n: 60 - m, max: 2, say: T(h, m) + ' to ' + T(nx(h), 0) + '. How many minutes?', show: two([h, m], [nx(h), 0]), short: 'hop ' + T(h, m),
          why: m + ' to 60 is <b>' + (60 - m) + '</b>.' }, 'learn', function () {
          PV.nextHint = [(60 - m) + ' minutes to ' + T(nx(h), 0) + '. Then ' + e[1] + ' more minutes.', false];
          PV.ask(sc, I.long([h, m], d), 'learn', back); });
      }); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, work: true }, reteach: reteach, grower: { label: 'Clock gears', slots: 20 }, id: 'g3-time3',
    game: { game: 'cable-car', skill: 'MATH.MEAS.L04.07' }, skill: 'I can tell time to the minute and find how long.', builds: 'g2 time1: time to 5 minutes', screens: S }); });
})();
