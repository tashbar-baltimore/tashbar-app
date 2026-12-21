/* v2/app/g2-math/time1.js: Grade 2 Math, time to 5 minutes (from 1.0 MATH.MEAS Grade 2 "I can tell time to 5 minutes"; game Market Street m2-clock, MKT.TIME.L03).
   I can tell and set the time to 5 minutes. Builds on money1 (count by 5s) and Grade 1 time to the hour and half hour (g1-math/clock).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; Market Street (the tower clock: 5 minutes) does the practice.
   The world of the unit: Market Street (mkt2.js). The act is on the clock itself (the engine's tset: move the long hand by 5 minutes, the short
   hand by an hour), under the street scene: the clock is the math, so it is drawn big in the card.
   Two ways, each a Watch me then a Together:
     the long hand: count by 5s from the 12 (on the 5 is 25 minutes).
     the short hand: the hour it has passed (near the 8 but not on it: still 7).
   Deepen: past the half hour; read a clock. The mistakes taught head-on (check): he read the number the long hand is on as the minutes.
   Teach it again another way (L.reteach): count by 5s around the clock, one number at a time.
   Game half: Market Street (MKT.TIME.L03, level m2-clock). */
(function () {
  var R = PV.rnd, T = PV.tstr;
  var SEEN = ['4:25', '7:50', '2:35', '9:45'];
  var time = function (lo, hi) { for (var t = 0; ; t++) { var h = R(1, 12), m = R(lo, hi) * 5; if (SEEN.indexOf(T(h, m)) < 0 || t > 40) return [h, m]; } };
  var why = function (h, m) { return 'Short hand: past ' + h + '. Long hand on ' + m / 5 + ': count by 5s, ' + m + '. <b>' + T(h, m) + '</b>.'; };
  var set = function (t, o) { o = o || {}; return { kind: 'tset', names: ['Long hand', 'Short hand'], h: t[0], m: t[1], n: T(t[0], t[1]), sh: 12, sm: 0, say: o.say || 'Set the clock to <em>' + T(t[0], t[1]) + '</em>.', short: 'set ' + T(t[0], t[1]), why: why(t[0], t[1]) }; };
  var I = {
    early: function () { return set(time(1, 5)); },
    late: function () { return set(time(7, 11)); },
    read: function () { var t = time(1, 11); return { kind: 'tread', h: t[0], m: t[1], n: T(t[0], t[1]), say: 'What time is it?', short: 'read ' + T(t[0], t[1]), why: why(t[0], t[1]) }; },
    /* the usual mistake: the number the long hand is on, read as the minutes */
    oops: function () { var t = time(2, 9), h = t[0], m = t[1], bad = T(h, m / 5), nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says it is ' + bad + '. What went wrong?', show: '<div style="max-width:260px;margin:auto">' + PV.clock(h, m) + '</div>',
        opts: ['The long hand on ' + m / 5 + ' is ' + m + ' minutes. ' + T(h, m) + '.', 'The short hand is the minutes. ' + T(m / 5, h * 5 % 60) + '.', 'He has to say the next hour. ' + T(h % 12 + 1, m / 5) + '.'], right: 0, n: 'count by 5s', short: 'oops ' + T(h, m),
        why: 'Count by 5s to the long hand: ' + m + ' minutes. <b>' + T(h, m) + '</b>, not ' + bad + '.' }; }
  };
  var LEVELS = [
    { name: 'Count by 5s', n: 2, gen: function () { return I.early(); } },
    { name: 'Past the half hour', n: 2, gen: function () { return I.late(); } },
    { name: 'Read and set', n: 2, gen: function (k) { return k ? I.late() : I.read(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.early(), I.late(), I.oops(), I.read(), I.late(), I.early()];
      ks = set.map(function (x) { return x.short.replace(/^\D+/, ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var C = function (h, m) { return '<div style="max-width:250px;margin:auto">' + PV.clock(h, m) + '</div>'; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: tell the time to 5 minutes.') + C(4, 25) + '<p class="hline">It is 4:25.</p>'); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(3, 7) * 5;
    PV.ask(sc, { kind: 'pad', n: a + 15, max: 2, say: 'Warm-up. Count by 5s.', show: '<div class="num" style="text-align:center">' + a + ', ' + (a + 5) + ', ' + (a + 10) + ', <span style="color:#e0452b">?</span></div>', short: 'wu',
      why: a + ', ' + (a + 5) + ', ' + (a + 10) + ', <b>' + (a + 15) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    M2.demo(sc, 'Watch me read <em>the long hand</em>.', [{ html: C(4, 25), line: 'The short hand is on 4.' },
      { html: C(4, 25), line: 'The long hand is on 5.' }, { html: C(4, 25), line: 'Count by 5s: 5, 10, 15, 20, 25.' }, { html: C(4, 25), line: 'It is <b>4:25</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['35 minutes: the long hand on 7.', false]; PV.ask(sc, set([2, 35]), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    M2.demo(sc, 'Watch me read <em>the short hand</em>.', [{ html: C(7, 50), line: 'The short hand is near 8.' },
      { html: C(7, 50), line: 'It is not on 8 yet. It is past 7.' }, { html: C(7, 50), line: 'The long hand is on 10: 50 minutes.' }, { html: C(7, 50), line: 'It is <b>7:50</b>, not 8:50.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The short hand goes past 9, near 10.', false]; PV.ask(sc, set([9, 45]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can tell time to <em>5 minutes</em>!', pic: M2.END.pic, alt: M2.END.alt, title: 'Market Street', home: 'Read a clock at home. Count by 5s.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, M2): count by 5s around the clock, one number at a time. */
  var reteach = function (sc, back) { var t = time(2, 10), h = t[0], m = t[1], k = m / 5, run = []; for (var i = 1; i <= k; i++) run.push(i + ': ' + i * 5);
    var sh = C(h, m) + '<p class="hline">' + run.join(', ') + '</p>';
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: count by 5s!') + C(h, m) + '<p class="hline">1 is 5 minutes. 2 is 10.</p>');
    PV.next('Show me', function () { PV.nextHint = ['Count by 5s to ' + k + '.', false];
      PV.ask(sc, { kind: 'pad', n: m, max: 2, say: 'The long hand is on ' + k + '. How many minutes?', show: sh.replace(run[run.length - 1], k + ': ?'), short: 'by5 ' + m, why: 'Count by 5s to ' + k + ': <b>' + m + '</b> minutes.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M2.SCENE, reteach: reteach, grower: { label: 'Clocks', slots: 20 }, id: 'g2-time1', game: { game: 'market', skill: 'MKT.TIME.L03' },
    skill: 'I can tell and set the time to 5 minutes.', builds: 'money1: count by 5s; Grade 1 clocks', screens: S }); });
})();
