/* v2/app/g2-math/num2.js: Level 2 Math, arrays: rows that are the same (MATH.OPS.L03.04, Grade 2 "Arrays and repeated addition").
   I can find how many in rows that are the same. Builds on num1 (pairs: two rows that match) and fact1 (adding to 20).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-20): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit (num1, num2, times0, share0): Zeidy's farm stand.
   He sets apples on the stand in rows, one row at a time, so every row has the same number:
     3 rows of 4: 4, 8, 12. 4 + 4 + 4 = 12.  Look down: 4 columns of 3. 3 + 3 + 3 + 3 = 12. The same 12 apples.
   Plain words (HoS 2026-12-20): "row" and "column" are the words the lesson teaches, shown first on the apples.
   The mistake taught head-on: he adds the number of rows and the number in a row (3 rows of 4 = 7).
   Teach it again another way (L.reteach): he makes the rows himself on a grid (kind arr), then adds the rows.
   Game half: The Sky Bridges (games/half.js, MATH.OPS.L03.04). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  /* r rows of c on the stand's table, row after row (scene g2-farm-stand-wide (order L23-FARM)) */
  var grid = function (r, c) { var g = [], x0 = 50 - (c - 1) * 4.6; for (var i = 0; i < r; i++) for (var j = 0; j < c; j++) g.push([x0 + j * 9.2, 58 + i * 8]); return g; };
  var APPLE = ['/pics/kabc-pic-apple.webp'];
  var BOX = { src: '/pics/kabc-pic-apple.webp', x: 91, y: 82, w: 10, label: 'the apple barrel: put one row', cue: 'Tap the apple to put a row.' };
  var rows = function (o) { o.kind = 'scene'; o.frame = true; o.pname = 'apple'; o.slots = grid(o.r, o.c); o.pieces = APPLE; o.size = 5; o.pile = BOX; o.step = o.c; o.gname = 'row'; return o; };   /* one tap puts a whole row: he adds the rows (fresh review 2026-12-20) */
  var rc = function () { var r, c; do { r = R(2, 5); c = R(2, 5); } while (r === c || (r === 3 && c === 4)); return [r, c]; };   /* never a square (rows and columns would look the same), never the shown 3 rows of 4 */
  var sum = function (k, t) { var a = []; for (var i = 0; i < t; i++) a.push(k); return a.join(' + '); };
  var rowWhy = function (r, c) { return r + ' rows of ' + c + ': ' + sum(c, r) + ' = <b>' + (r * c) + '</b>.'; };
  /* he puts r rows of c, writes how many, then picks the add that fits the rows */
  var I = {
    build: function (p) { p = p || rc(); var r = p[0], c = p[1];
      var it = rows({ op: '+', a: 0, b: r * c, n: r * c, r: r, c: c, say: 'Put ' + r + ' rows of ' + c + ' apples.', qsay: r + ' rows of ' + c + '. How many apples?', cue: 'Each row gets ' + c + '.', short: r + ' rows of ' + c, why: rowWhy(r, c) });
      return it; },
    /* the add that fits: the rows (c, r times); the wrong ones are the real slips */
    pickAdd: function (p) { p = p || rc(); var r = p[0], c = p[1], it = I.build(p);
      it.then = { keepScene: { op: '+', a: 0, b: r * c, slots: it.slots, pieces: APPLE, size: it.size, frame: true }, kind: 'pick', say: r + ' rows of ' + c + '. Which adding matches the rows?',
        opts: [sum(c, r), sum(r, r), r + ' + ' + c], right: 0, n: sum(c, r), short: 'add for ' + r + ' rows of ' + c, why: 'Each row has ' + c + '. There are ' + r + ' rows: ' + sum(c, r) + '.' };
      return it; },
    /* columns: the same apples, counted down */
    cols: function (p) { p = p || rc(); var r = p[0], c = p[1];
      return rows({ op: '+', a: 0, b: r * c, n: r, r: r, c: c, say: 'Put ' + r + ' rows of ' + c + ' apples.', qsay: 'Look down a column. How many apples in it?', short: 'column of ' + r, quietLine: true, why: 'Each column has ' + r + ' apples. One is from each row. ' + sum(r, c) + ' = ' + (r * c) + '.' }); },
    story: function () { var p = rc(), r = p[0], c = p[1], nm = ['Avi', 'Shmuli', 'Dovid'][R(0, 2)];
      return rows({ op: '+', a: 0, b: r * c, n: r * c, r: r, c: c, say: nm + ' sets ' + r + ' rows. Each row has ' + c + '. Put them.', qsay: nm + ' sets ' + r + ' rows of ' + c + '. How many apples?', short: 'story ' + r + ' x ' + c, why: rowWhy(r, c) }); },
    /* the usual mistake (check): rows + the number in a row */
    oops: function () { var p = rc(), r = p[0], c = p[1], nm = ['Eli', 'Chaim', 'Naftali'][R(0, 2)];
      return { keepScene: { op: '+', a: 0, b: r * c, slots: grid(r, c), pieces: APPLE, size: 5, frame: true }, kind: 'pick', say: nm + ' says ' + r + ' rows of ' + c + ' is ' + (r + c) + '. What went wrong?',
        opts: ['He did ' + r + ' + ' + c + '.', 'He counted one row two times.', 'He counted only one row.'],   /* decoys that can never make r + c (fresh review) */ right: 0, n: r + ' + ' + c,
        short: 'oops ' + r + ' x ' + c, why: 'Add the rows: ' + sum(c, r) + ' = <b>' + (r * c) + '</b>, not ' + r + ' + ' + c + '.' }; }
  };
  var LEVELS = [
    { name: 'Rows', n: 2, gen: function (k) { return k ? I.pickAdd() : I.build(); } },
    { name: 'Columns', n: 2, gen: function () { return I.cols(); } },
    { name: 'Stories', n: 2, gen: function () { return I.story(); } }
  ];
  var uniq = function (mk) { var set, t = 0, k; do { set = mk(); k = set.map(function (x) { return (String(x.short).match(/\d+/g) || []).join(','); }); t++; } while (t < 60 && k.some(function (x, i) { return k.indexOf(x) !== i; })); return set; };
  var checkSet = function () { return uniq(function () { return [I.build(), I.cols(), I.oops(), I.pickAdd(), I.build(), I.story()]; }); };   /* no array twice in a set (fresh review) */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: apples in <em>rows</em>.') + '<p class="hline">Zeidy wants every row the same. How many apples in all?</p>');
    PV.next('Let\'s start');
  } });
  /* warm-up: add the same number again (fact1, num1) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var d = R(3, 5);
    PV.ask(sc, { kind: 'pad', n: 3 * d, max: 2, say: 'Warm-up. ' + d + ' + ' + d + ' + ' + d + ' = ?', show: BG(d + ' + ' + d + ' + ' + d + ' = ?'), short: d + ' + ' + d + ' + ' + d, why: d + ' + ' + d + ' = ' + (2 * d) + '. ' + (2 * d) + ' + ' + d + ' = <b>' + (3 * d) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me put <em>3 rows of 4</em>.', rows({ a: 0, r: 3, c: 4, end: 'Your turn! I will help' }), [
      { put: 4, line: 'Row 1: 4 apples.' }, { put: 4, line: 'Row 2: 4 more. That is 8.' },
      { put: 4, line: 'Row 3: 4 more. That is 12.' }, { line: '4 + 4 + 4 = <b>12</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = I.build(); PV.nextHint = ['Add one row at a time: ' + it.c + ', ' + (2 * it.c) + ' ...', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.sceneDemo(sc, 'Now look <em>down</em>.', rows({ a: 0, r: 3, c: 4, end: 'Your turn! I will help' }), [
      { put: 12, line: 'The same 12 apples.' }, { line: 'Look down. That is a column. It has 3 apples.' },
      { line: 'There are 4 columns: 3 + 3 + 3 + 3.' }, { line: 'That is <b>12</b> too. The same apples!' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = I.cols(); PV.nextHint = ['A column goes down. Count the apples in it.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can find how many in <em>rows</em>!', pic: '/pics/apple-barrels-orchard.webp', alt: 'Wooden barrels full of red apples in an apple orchard', title: 'Zeidy\'s stand is full', home: 'Put spoons in 3 rows of 5. How many spoons?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the first teaching put the apples row by row for him; now he makes the
     rows on a grid himself (tap the last square), then adds the rows. Then back to a new check. */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>.') + '<p class="hline">Make the rows on the grid. Then add the rows.</p>');
    PV.next('Show me', function () { var p = rc(), r = p[0], c = p[1];
      PV.nextHint = ['Go down ' + r + ' rows. Go across ' + c + '. Tap that circle.', false];
      PV.ask(sc, { kind: 'arr', r: r, c: c, ansText: r + ' rows of ' + c, say: 'Make <em>' + r + ' rows of ' + c + '</em>.', short: 'make ' + r + ' rows of ' + c, why: 'Go down ' + r + ' rows. Go across ' + c + '.',
        then: { kind: 'pad', n: r * c, max: 2, say: 'Add the rows. How many?', show: BG(sum(c, r) + ' = ?'), short: sum(c, r), why: rowWhy(r, c) } }, 'learn', back);
    });
  };
  var SCENE = { pic: '/pics/g2-farm-stand-wide.webp', alt: 'Zeidy in a green apron and two boys with a basket at a wooden farm stand, an apple tree and pumpkin crates behind, an empty counter in front', work: true };   /* the apples he puts are what grows (mistakes.js S1: scene.work) */
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, grower: { label: 'Apples', slots: 25 }, id: 'g2-num2', game: { game: 'sky-bridges', skill: 'MATH.OPS.L03.04' }, skill: 'I can find how many in rows that are the same.', builds: 'num1: two rows that match', screens: S }); });
})();
