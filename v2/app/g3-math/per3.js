/* v2/app/g3-math/per3.js: Grade 3 Math, perimeter (program.json Level 3 "Perimeter"; 3.MD.D.8; game MATH.MEAS.L05.02).
   I can find the perimeter: the feet all the way around. Builds on meas3a (area: the mats that cover the floor).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Sky Bridges (level AR)
   does the practice. The world of the unit: the sukkah floor (floor3.js, order L23-SUKKAH): boards go along the edge of the floor.
   Two ways, each a Watch me then a Together:
     board by board: tap each side to lay its board; add the 4 sides (5 + 3 + 5 + 3 = 16).
     long + short, then 2 times: 6 + 4 = 10; 10 + 10 = 20 (an act: he lays one long and one short board, the other two follow).
   Deepen: the missing side (boards 20 feet in all, one side 6: the other side?). The mistake taught head-on (check): he counted the mats (the area).
   The ? side: Watch me 3 by 4 with 14 feet of boards; Together 2 by 5.
   Teach it again another way (L.reteach): lay the boards foot by foot all around, and count each foot.
   Game half: The Sky Bridges (MATH.MEAS.L05.02, level AR). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  var rc = function () { var r, c, t = 0; do { r = R(2, 6); c = R(3, 8); } while ((r === c || r === 3 && c === 5 || r === 2 && c === 6 || r === 4 && c === 6 || r === 4 && c === 7 || r === 3 && c === 4 || r === 2 && c === 5 || r * c === 2 * (r + c) || r * c === 2 * r + c || r * c === r + 2 * c) && ++t < 80); return [r, c]; };   /* never the Watch me / Together; the area never equals 3 sides */
  var per = function (r, c, o) { o = o || {}; var p = 2 * (r + c); return F3.per({ r: r, c: c, say: o.say || r + ' by ' + c + '. Lay the boards.', short: r + ' by ' + c,
    why: c + ' + ' + r + ' + ' + c + ' + ' + r + ' = <b>' + p + '</b> feet.' }); };
  var two = function (r, c, o) { o = o || {}; var p = 2 * (r + c); return F3.per({ mode: 'two', r: r, c: c, say: o.say || r + ' by ' + c + '. Lay one long and one short board.', short: r + ' by ' + c,
    why: c + ' + ' + r + ' = ' + (c + r) + '. ' + (c + r) + ' + ' + (c + r) + ' = <b>' + p + '</b> feet.' }); };
  var I = {
    per: function () { var p = rc(); return per(p[0], p[1]); },
    /* the second way as an act: one long and one short board; the other two follow; he adds it 2 times */
    two: function () { var p = rc(); return two(p[0], p[1]); },
    story: function () { var p = rc(); return per(p[0], p[1], { say: 'A floor ' + p[0] + ' by ' + p[1] + ' feet. Put boards all around.' }); },
    /* the missing side: the boards are laid; one side is ? */
    miss: function () { var p = rc(), r = p[0], c = p[1], P = 2 * (r + c);
      return { kind: 'pad', n: r, max: 2, say: 'Boards: ' + P + ' feet. How long is the ? side?', show: BG(c + ' + ? + ' + c + ' + ? = ' + P), short: 'miss ' + r + ' by ' + c,
        keepDraw: function () { F3.show(r, c, { boards: [1, 1, 1, 1], labels: 'all', q: 'h', grid: false }); },
        why: c + ' + ' + c + ' = ' + 2 * c + '. ' + P + ' − ' + 2 * c + ' = ' + 2 * r + ' for the two ? sides. Each is <b>' + r + '</b>.' }; },
    /* the usual mistake: he counted the mats (the area) */
    oops: function () { var p = rc(), r = p[0], c = p[1], nm = ['Shmuel', 'Yossi', 'Akiva'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says the boards are ' + r * c + ' feet. What went wrong?', show: BG(r + ' by ' + c + ': ' + r * c + ' ?'),
        opts: ['He counted the ' + r * c + ' mats inside.', 'He added 2 sides: ' + c + ' + ' + r + '.', 'He added 3 sides: ' + c + ' + ' + r + ' + ' + c + '.'], right: 0, n: 'the mats', short: 'oops ' + r + ' by ' + c,
        keepDraw: function () { F3.show(r, c, { mats: true, labels: 'all' }); },
        why: 'The boards go around: ' + c + ' + ' + r + ' + ' + c + ' + ' + r + ' = <b>' + 2 * (r + c) + '</b>. ' + r * c + ' is the mats inside.' }; }
  };
  var LEVELS = [
    { name: 'Board by board', n: 2, gen: function (k) { return k ? I.two() : I.per(); } },
    { name: 'The missing side', n: 2, gen: function (k) { return k ? I.per() : I.miss(); } },
    { name: 'Floors', n: 2, gen: function (k) { return k ? I.miss() : I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.per(), I.story(), I.oops(), I.miss(), I.two(), I.story()];
      ks = set.map(function (x) { return x.short.replace(/^(oops|miss) /, ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: boards all around. That is the <em>perimeter</em>.') + '<p class="hline">Add every side.</p>');
    F3.show(3, 5, { mats: true, boards: [1, 1, 0, 0], labels: 'all' }); PV.next('Let\'s start');
  } });
  /* warm-up: the area (meas3a) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var r = 3, c = [4, 5][R(0, 1)];
    PV.ask(sc, { kind: 'pad', n: r * c, max: 2, say: 'Warm-up. How many mats?', short: 'mats ' + r + ' by ' + c, keepDraw: function () { F3.show(r, c, { mats: true, labels: true }); },
      why: r + ' rows of ' + c + ': <b>' + r * c + '</b> mats.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    F3.demo(sc, 'Watch me: boards around <em>3 by 5</em>.', [{ r: 3, c: 5, mats: true, boards: [0, 0, 0, 0], labels: 'all', line: 'Boards go all around the floor.' },
      { r: 3, c: 5, mats: true, boards: [1, 0, 0, 0], labels: 'all', line: 'Top: 5.' }, { r: 3, c: 5, mats: true, boards: [1, 1, 0, 0], labels: 'all', line: '5 + 3 = 8.' },
      { r: 3, c: 5, mats: true, boards: [1, 1, 1, 0], labels: 'all', line: '8 + 5 = 13.' }, { r: 3, c: 5, mats: true, boards: [1, 1, 1, 1], labels: 'all', line: '13 + 3 = <b>16</b> feet.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = per(2, 6); PV.nextHint = ['Tap a side. Then the next side.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    F3.demo(sc, 'Watch me: <em>4 by 6</em>.', [{ r: 4, c: 6, mats: true, boards: [1, 1, 0, 0], labels: 'all', line: 'Long + short: 6 + 4 = 10.' },
      { r: 4, c: 6, mats: true, boards: [1, 1, 1, 1], labels: 'all', line: 'The other two sides are the same: 10.' }, { r: 4, c: 6, mats: true, boards: [1, 1, 1, 1], labels: 'all', line: '10 + 10 = <b>20</b> feet.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) {
    var it = two(4, 7, { say: '4 by 7. Lay one long and one short board.' }); PV.nextHint = ['7 + 4 = 11. Then 11 + 11.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) { var B = [1, 1, 1, 1];
    F3.demo(sc, 'Watch me: boards <em>14 feet</em>. The ? side?', [{ r: 3, c: 4, boards: B, labels: 'all', q: 'h', grid: false, line: 'The boards are 14 feet in all.' },
      { r: 3, c: 4, boards: B, labels: 'all', q: 'h', grid: false, line: 'Top and bottom: 4 + 4 = 8.' }, { r: 3, c: 4, boards: B, labels: 'all', q: 'h', grid: false, line: '14 − 8 = 6 for the two ? sides.' },
      { r: 3, c: 4, boards: B, labels: 'all', grid: false, line: '3 + 3 = 6. Each ? side is <b>3</b> feet.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) {
    PV.nextHint = ['5 + 5 = 10. 14 − 10 = 4. 4 = 2 + 2.', false];
    PV.ask(sc, { kind: 'pad', n: 2, max: 2, say: 'Boards: 14 feet. How long is the ? side?', show: BG('5 + ? + 5 + ? = 14'), short: 'miss 2 by 5',
      keepDraw: function () { F3.show(2, 5, { boards: [1, 1, 1, 1], labels: 'all', q: 'h', grid: false }); }, why: '5 + 5 = 10. 14 − 10 = 4. Each ? side is <b>2</b> feet.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can find the <em>perimeter</em>!', pic: F3.END.pic, alt: F3.END.alt, title: 'The sukkah floor', home: 'Walk around a rug at home. Count the steps on each side.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the boards were laid one by one; now he writes the 4 sides as one adding sentence. */
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): he added whole sides; now he lays the boards foot by foot all the way around and counts each foot. */
  var reteach = function (sc, back) { var r = R(2, 3), c = R(3, 4);
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: foot by foot!') + '<p class="hline">Tap each foot of board. Go all around.</p>');
    PV.next('Show me', function () {
      PV.nextHint = ['Count each foot. Top, side, bottom, side.', false];
      PV.ask(sc, F3.per({ mode: 'feet', r: r, c: c, say: 'Lay the boards foot by foot.', short: 'feet ' + r + ' by ' + c,
        why: c + ' + ' + r + ' + ' + c + ' + ' + r + ' = <b>' + 2 * (r + c) + '</b> feet.' }), 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: F3.SCENE, reteach: reteach, grower: { label: 'Boards', slots: 20 }, id: 'g3-per3', game: { game: 'sky-bridges', skill: 'MATH.MEAS.L05.02' },
    skill: 'I can find the perimeter: the feet all around.', builds: 'meas3a: the area of a floor', screens: S }); });
})();
