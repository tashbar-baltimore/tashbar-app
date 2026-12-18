/* v2/app/g2-math/time1.js: Grade 2 Math, Unit 4 (measurement), Lesson 3, from 1.0 MATH.MEAS (Grade 2 "I can tell time to 5 minutes").
   I can tell time to 5 minutes. Builds on counting by 5s (Unit 4 Lesson 1, nickels) and telling time to the hour and half hour (Grade 1).
   Story: Naftali's Zeidy, the watchmaker, lets the boys fix and set his clocks. Clock faces are drawn as the math model; scenes come from the library.
   Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd, T = PV.tstr;
  var PIC = { scene: '/pics/g3-clock-c10.webp', tower: '/pics/g3-clock-c2.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var big = function (s) { return '<div class="num" style="text-align:center;font-size:44px">' + s + '</div>'; };
  var tm = function () { for (;;) { var h = R(1, 12), m = R(0, 11) * 5; if (m !== 0 && m !== 30) return [h, m]; } };
  var why = function (h, m) { return 'Short hand: past the ' + h + '. Long hand on the ' + (m / 5 || 12) + ': count by 5s to ' + m + '. <b>' + T(h, m) + '</b>.'; };
  var I = {
    read: function (t, ring) { return { kind: 'tread', h: t[0], m: t[1], n: T(t[0], t[1]), ring: ring, short: T(t[0], t[1]), why: why(t[0], t[1]) }; },
    set: function (t, say) { return { kind: 'tset', h: t[0], m: t[1], n: T(t[0], t[1]), sh: 12, sm: 0, say: say || ('Set the clock to <em>' + T(t[0], t[1]) + '</em>.'), short: 'set ' + T(t[0], t[1]), why: '<span style="display:inline-block;width:96px;vertical-align:middle;margin-right:8px">' + PV.clock(t[0], t[1]) + '</span>This is ' + T(t[0], t[1]) + '. Minute hand on the ' + (t[1] / 5 || 12) + ' for ' + t[1] + ' minutes. The hour hand moves past the ' + t[0] + ' by itself.' }; },
    five: function () { var k = R(1, 11); return { kind: 'pad', act: 'clock5', n: k * 5, say: 'How many minutes past?', show: PV.clock(3, k * 5), short: 'hand on ' + k, why: 'The long hand is on the ' + k + '. Count by 5s, ' + k + ' times: <b>' + (k * 5) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: count by 5s', n: 4, gen: function (k) { return k < 2 ? I.five() : I.read(tm(), true); } },
    { name: 'Level 2: read the clock', n: 4, gen: function (k) { return I.read(tm(), k < 1); } },
    { name: 'Level 3: set the clock', n: 4, gen: function (k) { return k % 2 ? I.read(tm(), false) : I.set(tm()); } }
  ];
  var checkSet = function () { return [I.five(), I.read(tm(), false), I.set(tm()), I.read(tm(), false), I.five(), I.read(tm(), false)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s clocks', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy\'s shop is <em>full</em> of clocks!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Zeidy\'s watchmaker workshop full of clocks, with five boys at the workbench"><div class="side">' +
      '<p>Naftali\'s Zeidy fixes clocks.</p><p>Today the boys help.</p><p>Can you read his clocks?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zeidy\'s clocks', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which hand tells the hour?', show: '<div class="guide" style="justify-content:center"><div style="width:180px">' + PV.clock(4, 15) + '</div></div>', opts: ['The short hand', 'The long hand', 'Both hands together'], keep: true, right: 0, n: 'short',
      why: 'The short hand tells the hour. It is just past the <b>4</b>. The long hand tells the minutes. Let\'s learn to read it!', pay: 'Short hand: the hour!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 35, say: 'Warm-up! Count by 5s.', show: big('5, 10, 15, 20, 25, 30, <span style="color:#e0452b">?</span>'), why: '5 more than 30 is <b>35</b>.', pay: '35!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = I.read([7, 30], false); it.say = 'Warm-up! What time is it?'; it.why = 'Long hand on the 6: half past. <b>7:30</b>.'; it.pay = 'Half past 7!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  var worked = function (sc, title, frames, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + '<div class="ask2"><div id="wc"></div><div><div class="tdig" id="wd"></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div></div>');
    var draw = function () { var f = frames[Math.min(k, frames.length - 1)]; PV.$('#wc').innerHTML = PV.clock(f[0], f[1], { ring: f[2] }); PV.$('#wd').innerHTML = f[3] || ''; };
    draw();
    var more = function () { k++; draw(); var li = PV.$$('.steps li')[k - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: two hands', run: function (sc) {
    worked(sc, 'A clock has <em>two hands</em>.', [[2, 0, false, ''], [2, 0, false, '2:__'], [2, 0, false, '2:00'], [2, 0, false, '2:00']],
      ['The short orange hand shows the hour.', 'The long blue hand shows the minutes.', 'Long hand on the 12: zero minutes. <b>2:00</b>.'], 'Short hand: hour. Long hand: minutes.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: count by 5s', run: function (sc) {
    worked(sc, 'Each number is <em>5 minutes</em>.', [[2, 0, true, ''], [2, 5, true, '2:05'], [2, 10, true, '2:10'], [2, 20, true, '2:20'], [2, 20, true, '2:20']],
      ['From 12 to the 1 is 5 minutes.', 'To the 2 is 10 minutes.', 'On the 4? Count: 5, 10, 15, 20.', 'Long hand on the 4: 20 minutes. <b>2:20</b>.'], 'Count by 5s to read the minutes.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the hour hand moves', run: function (sc) {
    worked(sc, 'Watch the <em>short hand</em> move.', [[3, 0, true, ''], [3, 0, true, '3:00'], [3, 40, true, '3:40'], [3, 55, true, '3:55']],
      ['At 3:00 it points right at the 3.', 'At 3:40 it is past the 3, near the 4.', 'It is not 4 yet! Still the 3 hour: <b>3:55</b>.'], 'The hour is the number it just passed.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = I.read([9, 25], true); it.say = 'Use the blue numbers to help.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Has the short hand reached 3 yet?', true];
    PV.ask(sc, { kind: 'who', say: 'What time is it? Who\'s right?', show: PV.clock(2, 50),
      opts: [{ name: 'Chaim', say: '3:50', pic: PIC.chaim }, { name: 'Avi', say: '2:50', pic: PIC.avi }, { name: 'Eli', say: '2:10', pic: PIC.eli }], right: 1,
      why: 'The short hand is close to 3. It is not there yet. <b>2:50</b>. Eli read the number 10, not 50 minutes.', pay: 'Avi read the hour right: 2:50.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Long hand first. Count by 5s.', true]; var it = I.set([6, 35]); it.say = 'Set Zeidy\'s clock to <em>6:35</em>.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = I.read([11, 10], false); it.say = 'No helper numbers now. Count by 5s.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five clocks that differ: just past the hour, past the half, just before the hour, near the next number, and one on the other side */
  var DAY = [[8, 5, 'Shacharis'], [1, 40, 'Mincha'], [3, 55, 'The bus'], [12, 50, 'Lunch'], [6, 25, 'Maariv']], di = 0;
  S.push({ id: 'big', sec: 'build', label: 'Fix the clocks', run: function bigRun(sc) {
    var d = DAY[di], it = I.set([d[0], d[1]], d[2] + ' is at <em>' + T(d[0], d[1]) + '</em>. Set the clock.'); it.noRing = di >= 2; it.pay = 'Fixed! ' + d[2] + ': ' + T(d[0], d[1]) + '.';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: d[2], slip: T(d[0], d[1]) }); di++; if (di < DAY.length) bigRun(sc); else PV.go(); },
      { head: '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Clock ' + (di + 1) + ' of ' + DAY.length + '</p>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Fix the clocks', run: function (sc) {
    var it = I.read([1, 40], false); it.say = 'Check the Mincha clock. What time?'; it.pay = '1:40: the clock works!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says 3:04. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali">' + PV.clock(3, 20) + '</div>',
      opts: ['Long hand on 4 means 20 minutes.', 'The short hand says the hour is 4.', 'He read the clock hands upside down.'], right: 0, n: '4 means 20',
      why: 'On the 4, count by 5s: 5, 10, 15, 20. It is 3:20.', pay: 'Count by 5s for the long hand!' }, 'learn', function () {
      var it = I.read([3, 20], false); it.say = 'Fix it. What time is it?'; it.pay = '3:20!'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(31, 89), b = R(11, a - 10); while (a % 10 >= b % 10) { a = R(31, 89); b = R(11, a - 10); }
    var p = R(21, 94); while (p % 10 === 0) p++;
    var items = [
      { kind: 'count', coins: ['q', 'd', 'n', 'n', 'p', 'p'], n: 47, say: 'How much money?', why: '25, 35, 40, 45, 46, 47. <b>47¢</b>.' },
      { kind: 'pad', n: 100 - p, say: 'It costs ' + p + '¢. Change from $1?', show: big(p + '¢ → $1'), why: 'Count up from ' + p + ' to 100: <b>' + (100 - p) + '¢</b>.' },
      { kind: 'diff', n: a - b, places: 2, say: 'Take away.', show: big(a + ' − ' + b), why: PV.whySub(a, b) },
      I.read(tm(), false)
    ];
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2c6aad">Mixed review · ' + (i + 1) + ' of 4</p>' }); };
    one();
  } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('I can tell time to <em>5 minutes</em>!') +
      '<div class="donepic"><img src="' + PIC.tower + '" alt="Zeidy oils the gears in the shul clock tower while the boys watch"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>The clocks you fixed</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> read a clock at supper. Tell your family the time.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/t2c-brass-clockwork-inside.webp','Brass wheels inside an old clock'],['/pics/t2c-clock-winding-key.webp','A small brass clock key']], id: 'g2-time1', skill: 'I can tell time to 5 minutes.', builds: 'Counting by 5s, and time to the hour and half hour', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
