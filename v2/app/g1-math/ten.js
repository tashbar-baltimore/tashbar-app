/* v2/app/g1-math/ten.js: Level 1 Math, Lesson 13: make a ten to add (MATH.OPS.L02.05; her book 1.4 review of adding, and the "make a ten" step that comes after doubles).
   I can make a ten to add. Builds on Lesson 9 (doubles and doubles + 1) and Lesson 3 (ten and some more).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; The Sky Bridges does the practice.
   Story (the unit world, yard.js: the sukkah yard): Abba's pumpkin crate holds 10. Some pumpkins are in it (the first number); the
   others wait on the grass (the second number). He moves pumpkins into the crate until it is full, sees how many are left on the
   grass, and writes 10 and the rest. The pumpkins he moves split the second number (8 + 5: 2 go in, 3 are left).
   The mistake taught head-on: after making 10, add only what is left (Eli says 8 + 5 = 15 in the check).
   Teach it again, another way (L.reteach): the stepping stones. Hop to 10 first, then hop the rest. */
(function () {
  var R = G1M.rnd, BG = G1M.big, Y = YARD;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var PIC = { end: '/pics/g1-sukkah-p5.webp', endAlt: 'Shmuli and Eli lean on their hands at the table and look happily out at the rain' };
  var CRATE = Y.tray(10, 12, 64, 7.4, 13), GRASS = Y.row(9, 52, 84, 5), UNDER = Y.trayBox(12, 64, 7.4, 13, 'The crate: 10', 6.4, Y.CRATE);
  var W = function (a, b) { var g = 10 - a; return a + ' needs ' + g + ' to make 10. ' + b + ' is ' + g + ' and ' + (b - g) + '. 10 + ' + (b - g) + ' = <b>' + (a + b) + '</b>.'; };
  /* draw: crate with c pumpkins, w waiting on the grass */
  var yard = function (c, w, tap) { var h = UNDER, i;
    for (i = 0; i < 10; i++) { var p = CRATE[i]; h += i < c ? '<span class="pv-pc" style="left:' + p[0] + '%;top:' + p[1] + '%;width:6.4%"><img src="' + Y.PUMPKIN + '" alt=""></span>' : '<span class="pv-slot" style="left:' + p[0] + '%;top:' + p[1] + '%;width:6.4%"></span>'; }
    for (i = 0; i < w; i++) { var q = GRASS[i]; h += '<button class="pv-pc' + (tap ? ' tap' : '') + '" data-wt="' + i + '" style="left:' + q[0] + '%;top:' + q[1] + '%;width:5%"' + (tap ? '' : ' tabindex="-1"') + ' aria-label="pumpkin on the grass"><img src="' + Y.PUMPKIN + '" alt=""></button>'; }
    if (w) h += '<span class="yd-tag" style="left:' + (GRASS[0][0] + (Math.min(w, 9) - 1) * 2.5) + '%;top:' + (GRASS[0][1] - 11) + '%">on the grass: ' + w + '</span>';
    Y.css(); $('#pvspots').innerHTML = h; };
  /* THE ACT: a in the crate, b on the grass. He taps pumpkins on the grass to move them in; when the crate is full, he writes the total. */
  var make = function (a, b, say, qsay, why) {
    var it = { kind: 'crate', act: true, drawn: 1, a: a, b: b, n: a + b, say: say || (a + ' + ' + b + '. Fill the crate first.'), qsay: qsay || (a + ' + ' + b + '. How many in all?'), short: a + ' + ' + b, why: why || W(a, b) };
    it.draw = function (sc, head, finish, quiet) { var c = a, w = b, padOn = false;
      PV.show(sc, head + STAGE.say((quiet && it.qsay) || it.say) + '<div class="runline" id="rl"></div><div id="tfp" hidden></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var line = function () { return c < 10 ? 'Tap a pumpkin on the grass to put it in.' : '10 in the crate. ' + w + ' left on the grass.'; };
      var draw = function () { yard(c, w, true); $('#rl').textContent = line();
        if (c === 10 || quiet) { if (!padOn) { padOn = true; $('#tfp').hidden = false; } }
        $$('[data-wt]').forEach(function (el) { el.onclick = function () { if (c >= 10) { PV.info('The crate is full. Leave the rest on the grass.'); return; } c++; w--; STAGE.tone([[520 + c * 25, .05, .08, 'triangle']]); draw(); }; }); };
      PV.pad($('#tfp'), function (val, el) { finish(val === a + b, val, el, it.why); }, 2);
      draw(); };
    it.auto = function (wrong) { for (var k = a; k < 10; k++) { var el = $('[data-wt]'); if (el) el.click(); }
      String(wrong ? a + b + 1 : a + b).split('').forEach(function (d) { $('#tfp [data-k="' + d + '"]').click(); }); $('#tfp [data-k="ck"]').click(); };
    return it;
  };
  var nine = function () { return make(9, R(3, 8)); };
  var more = function () { var a = R(7, 8), b = R(11 - a + 1, 9); return make(a, b); };
  var story = function () { var a = R(7, 9), b = R(12 - a, 8);
    return make(a, b, 'The crate has ' + a + '. Abba brings ' + b + ' more. Fill the crate.', 'The crate has ' + a + '. Abba brings ' + b + '. How many?'); };
  var oops = function () { var a = R(7, 8), b = R(4, 6);
    return make(a, b, 'Eli says ' + a + ' + ' + b + ' = ' + (10 + b) + '. Fill the crate.', 'Eli says ' + a + ' + ' + b + ' = ' + (10 + b) + '. How many really?',
      'Eli added all ' + b + ' to 10. Only ' + (a + b - 10) + ' are left after the crate is full. <b>' + (a + b) + '</b>.'); };
  /* "Watch me": moves pumpkins one at a time, a line for each step */
  var watch = function (sc, title, a, b, steps) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var c = a, w = b, k = 0; yard(c, w); $('#nav').innerHTML = '';
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line);
      var mv = s.move || 0, one = function () { if (mv-- > 0) { c++; w--; STAGE.tone([[520 + c * 25, .05, .08, 'triangle']]); yard(c, w); setTimeout(one, 420); } else setTimeout(step, 1100); };
      setTimeout(one, 500); };
    setTimeout(step, 600); };
  var LEVELS = [
    { name: '9 and more', n: 2, gen: nine },
    { name: '8 or 7 and more', n: 2, gen: more },
    { name: 'Stories', n: 2, gen: story }
  ];
  var checkSet = function () { var a = R(5, 8); return [nine(), more(), oops(), story(),
    { kind: 'pad', n: 10 - a, max: 2, say: 'How many more make 10?', show: BG(a + ' + ? = 10'), short: a + ' + ? = 10', why: a + ' and <b>' + (10 - a) + '</b> make 10.' }, more()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>make a ten</em> to add.') + '<p class="hline">Abba\'s crate holds 10 pumpkins.</p>');
    yard(8, 5); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 16, max: 2, say: 'Warm-up. What is 10 + 6?', show: BG('10 + 6 = ?'), short: '10 + 6', why: '10 and 6 more is <b>16</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me make a ten', run: function (sc) {
    watch(sc, 'Watch me do <em>9 + 4</em>.', 9, 4, [
      { line: '9 in the crate. It needs 1 more.' }, { move: 1, line: 'I put 1 in. Now it has 10.' },
      { line: '3 are left on the grass.' }, { line: '10 and 3 make 13. So 9 + 4 = <b>13</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill the crate. Then 10 and the rest.', false]; PV.ask(sc, make(9, 6), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me add the rest', run: function (sc) {
    watch(sc, 'Watch me do <em>7 + 6</em>.', 7, 6, [
      { line: '7 in the crate. It needs 3 more.' }, { move: 3, line: 'I put 3 in. Now it has 10.' },
      { line: 'Only 3 are left. I add only those.' }, { line: '10 and 3 make 13. So 7 + 6 = <b>13</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The crate needs 2. Then count what is left.', false]; PV.ask(sc, make(8, 5), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>make a ten</em> to add!', pic: PIC.end, alt: PIC.endAlt, title: 'The pumpkin crate', home: 'Ask at home: 9 + 5. Make 10 first!' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): the stepping stones. Hop to 10 first, then the rest. */
  var reteach = function (sc, back) { var g = Y.again(back);
    Y.watch(sc, 'Let\'s hop it. <em>8 + 5</em>.', 8, [
      { line: 'Eli is on 8. Hop to 10 first.' }, { to: 9, line: '9,' }, { to: 10, line: '10. That was 2 hops.' },
      { line: '5 is 2 and 3. 3 hops are left.' }, { to: 11, line: '11,' }, { to: 12, line: '12,' }, { to: 13, line: '13.' }, { line: 'So 8 + 5 = <b>13</b>.' }], function () {
      g.we(); var a = R(7, 9), b = R(11 - a, 6); PV.nextHint = ['Hop to 10 first. Then the rest.', false];
      PV.ask(sc, Y.hop(a, b, a + ' + ' + b + '. Eli is on ' + a + '. Hop ' + b + '.', null, W(a, b)), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y.SCENE, reteach: reteach, id: 'g1-ten', skill: 'I can make a ten to add.', builds: 'Level 1, Lesson 9: doubles and doubles + 1', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.05', lv: 'A3,A5' }, grower: { label: 'Pumpkins', slots: 24 }, screens: S }); });
})();
