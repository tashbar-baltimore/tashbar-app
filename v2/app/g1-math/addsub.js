/* v2/app/g1-math/addsub.js: Level 1 Math, Lesson 2: add and take away within 10 (MATH.OPS.L02.02; her book 1.2: adding and taking away mixed).
   I can add or take away within 10. Builds on Lesson 1 (adding with counters).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; The Sky Bridges does the practice.
   Story (the unit world, yard.js: the sukkah yard): pumpkins go by the sukkah, ten places on the grass. In the sign act he can BOTH put
   pumpkins (tap the pumpkin pile) and take them away (tap a pumpkin), so the sign decides what he does: he shows the answer with pumpkins.
   The mistake taught head-on: read the sign first (Eli did 7 − 2 = 9: he added).
   Teach it again, another way (L.reteach): the stepping stones. + hops on, − hops back. */
(function () {
  var R = G1M.rnd, BG = G1M.big, Y = YARD;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var PIC = { end: '/pics/g1-sukkah-p7.webp', endAlt: 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah with challah, chicken and salads on the table' };
  var SL = Y.tray(10, 22, 66, 9.4, 15), PILE = { src: Y.PUMPKINS, x: 88, y: 86, w: 10, label: 'the pumpkin pile: put one pumpkin' };
  var UNDER = Y.trayBox(22, 66, 9.4, 15, '', 8);
  var W = function (a, b, add) { return add ? a + ' and ' + b + ' more make <b>' + (a + b) + '</b>.' : a + ' take away ' + b + ' leaves <b>' + (a - b) + '</b>.'; };
  /* the engine's put or take (one way only), for the watch-me and together screens */
  var one = function (a, b, add, say) { return Y.fruit({ op: add ? '+' : '-', a: a, b: b, n: add ? a + b : a - b, slots: SL, pieces: [Y.PUMPKIN], size: 8, pile: PILE, underHtml: UNDER,
    say: say || (a + (add ? ' + ' : ' − ') + b + '. ' + (add ? 'Put ' : 'Take away ') + b + '.'), qsay: a + (add ? ' + ' : ' − ') + b + '. How many now?', short: a + (add ? ' + ' : ' − ') + b, why: W(a, b, add) }); };
  /* THE SIGN ACT: a pumpkins there; he may put (tap the pile) or take away (tap a pumpkin); Check when the pumpkins show the answer */
  var sign = function (a, b, add, say, why) { var ans = add ? a + b : a - b;
    var it = { kind: 'pumps', act: true, drawn: 1, a: a, b: b, n: ans, say: say || ('Show ' + a + (add ? ' + ' : ' − ') + b + ' with pumpkins.'), short: a + (add ? ' + ' : ' − ') + b, why: why || ((add ? '+ means put more. ' : '− means take away. ') + W(a, b, add)) };
    it.draw = function (sc, head, finish, quiet) { var n = a;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="pmk">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { var h = UNDER;
        for (var i = 0; i < SL.length; i++) { var p = SL[i]; h += i < n ? '<button class="pv-pc tap" data-pm="' + i + '" style="left:' + p[0] + '%;top:' + p[1] + '%;width:8%" aria-label="pumpkin ' + (i + 1) + '"><img src="' + Y.PUMPKIN + '" alt=""></button>' : '<span class="pv-slot" style="left:' + p[0] + '%;top:' + p[1] + '%;width:8%"></span>'; }
        h += '<button class="pv-pile" id="pmpile" style="left:' + PILE.x + '%;top:' + PILE.y + '%;width:' + PILE.w + '%;cursor:pointer" aria-label="' + PILE.label + '"><img src="' + PILE.src + '" alt=""></button>';
        $('#pvspots').innerHTML = h; $('#rl').textContent = 'Tap the pile to put. Tap one to take.';
        $('#pmpile').onclick = function () { if (n >= 10) { PV.info('All 10 places are full.'); return; } n++; STAGE.tone([[520 + n * 25, .05, .08, 'triangle']]); draw(); };
        $$('[data-pm]').forEach(function (b) { b.onclick = function () { n--; STAGE.tone([[700 - n * 30, .05, .08, 'triangle']]); draw(); }; }); };
      $('#pmk').onclick = function () { if (n === a) { PV.info('Read the sign. Then put or take.'); return; } finish(n === ans, n, $('#pmk'), it.why); };
      draw(); };
    it.auto = function (wrong) { var up = add !== !!wrong, m = b;
      if (wrong && !add && a >= 10) { up = false; m = b > 1 ? b - 1 : b + 1; }   /* FIX-G1-ADDSUB-CHECK: 10 − b on a full board: putting changes nothing ('All 10 places are full', then 'Read the sign'), so the robot's miss takes one too few (or too many) instead */
      for (var k = 0; k < m; k++) { var el = up ? $('#pmpile') : $('[data-pm]'); if (el) el.click(); } $('#pmk').click(); };
    return it;
  };
  var pair = function (add) { var a, b; if (add) { a = R(1, 7); b = R(1, 9 - a); } else { a = R(4, 10); b = R(1, a - 1); } return [a, b]; };
  var mix = function () { var add = R(0, 1) === 1, p = pair(add); return sign(p[0], p[1], add); };
  var take = function () { var p = pair(false); return one(p[0], p[1], false); };
  var story = function () { var add = R(0, 1) === 1, p = pair(add), a = p[0], b = p[1];
    return sign(a, b, add, add ? 'Abba has ' + a + ' pumpkins. He brings ' + b + ' more. Show it.' : 'Abba has ' + a + ' pumpkins. ' + b + ' roll away. Show it.',
      (add ? 'He brings more: put. ' : 'They roll away: take away. ') + W(a, b, add)); };
  var oops = function () { var a = R(6, 9), b = R(2, 3);
    return sign(a, b, false, 'Eli says ' + a + ' − ' + b + ' = ' + (a + b) + '. Show ' + a + ' − ' + b + '.', 'Eli added. − means take away. ' + W(a, b, false)); };
  var LEVELS = [
    { name: 'Take away', n: 2, gen: take },
    { name: 'Read the sign', n: 2, gen: mix },
    { name: 'Stories', n: 2, gen: story }
  ];
  var checkSet = function () { var p = pair(false); return [mix(), take(), oops(), story(),
    { kind: 'pad', n: p[0] - p[1], max: 2, say: 'Read the sign. Write the answer.', show: BG(p[0] + ' − ' + p[1] + ' = ?'), short: p[0] + ' − ' + p[1], why: W(p[0], p[1], false) }, mix()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>add</em> or <em>take away</em>.') + '<p class="hline">Pumpkins go by the sukkah. Ten places on the grass.</p>');
    PV.scenePieces(one(6, 0, true), { n: 6, gone: {}, tap: '' }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Warm-up. Add. Write the answer.', show: BG('2 + 6 = ?'), short: '2 + 6', why: '2 and 6 more make <b>8</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me take away', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me do <em>9 − 4</em>.', one(9, 4, false), [
      { line: '9 pumpkins. − means take away.' }, { take: 4, line: 'I take away 4.' }, { line: '5 are left. So 9 − 4 = <b>5</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap 3 pumpkins. Count what is left.', false]; PV.ask(sc, one(8, 3, false), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me read the sign', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me do <em>6 + 3</em>.', one(6, 3, true), [
      { line: 'First I read the sign. It is +.' }, { line: '+ means put more.' }, { put: 3, line: 'I put 3 pumpkins.' }, { line: '6 + 3 = <b>9</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The sign is −. Tap pumpkins to take them.', false]; PV.ask(sc, sign(7, 2, false), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>add</em> and <em>take away</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The pumpkins', home: 'Ask at home: 6 + 2? 6 − 2? Read the sign!' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): the stepping stones. + hops on, − hops back. */
  var reteach = function (sc, back) { var g = Y.again(back);
    Y.watch(sc, 'Let\'s hop it. <em>7 − 3</em>.', 7, [
      { line: 'The sign is −. Hop back.' }, { line: 'Eli is on 7.' }, { to: 6, line: 'Hop: 6.' }, { to: 5, line: 'Hop: 5.' }, { to: 4, line: 'Hop: 4.' },
      { line: '+ would hop on. − hops back. 7 − 3 = <b>4</b>.' }], function () {
      g.we(); var add = R(0, 1) === 1, a = add ? R(3, 6) : R(6, 10), b = R(2, 3); PV.nextHint = [add ? 'Plus: hop on.' : 'Minus: hop back.', false];
      PV.ask(sc, Y.hop(a, add ? b : -b), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y.SCENE, reteach: reteach, id: 'g1-addsub', skill: 'I can add or take away within 10.', builds: 'Level 1, Lesson 1: adding with counters', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.02', lv: 'S1,C1' }, grower: { label: 'Pumpkins', slots: 24 }, screens: S }); });
})();
