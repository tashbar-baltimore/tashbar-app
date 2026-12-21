/* v2/app/g2-math/num1.js: Level 2 Math, odd and even (MATH.OPS.L03.11, Grade 2 "Odd and even").
   I can tell if a number is odd or even. Builds on fact1 (doubles: 6 + 6) and Level 1 counting by 2s.
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-20): the lesson teaches and checks; The Sky Bridges
   level OE does the practice. The world of the unit (num1, num2, times0, share0): Zeidy's farm stand.
   He puts eggs in Zeidy's tray of two rows. Each egg goes next to a partner, column by column, so he SEES the pairs:
     7 eggs: 3 pairs and 1 egg alone: odd.  8 eggs: 4 pairs, no egg alone: even, and 8 = 4 + 4 (the two rows match).
   Plain words (HoS 2026-12-20): "Does every egg have a partner?"; "odd" and "even" are the words the lesson teaches, shown first on the eggs.
   The mistake taught head-on: he counts the pairs and forgets the egg left alone (15: 7 pairs, so "even").
   Teach it again another way (L.reteach): counters he pairs himself, two at a time (kind pairs).
   Game half: The Sky Bridges OE (games/half.js). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  /* Zeidy's egg tray: 10 columns of 2, filled column by column (top, then bottom), on the stand's table (scene g2-farm-stand-wide (order L23-FARM)) */
  var TRAY = []; for (var c = 0; c < 10; c++) { TRAY.push([19 + c * 6.9, 66]); TRAY.push([19 + c * 6.9, 81]); }
  var EGG = ['/pics/kabc-pic-egg.webp'];
  var BOX = { src: '/pics/kabc-pic-egg.webp', x: 91, y: 73, w: 10, label: 'the egg basket: take one egg', cue: 'Tap the egg. Put it in the tray.' };
  var tray = function (o) { o.kind = 'scene'; o.frame = true; o.pname = 'egg'; o.slots = TRAY; o.pieces = EGG; o.size = 6.2; o.pile = BOX; return o; };
  var OE = function (n) { return n % 2 ? 'odd' : 'even'; };
  var PICK = ['Even: no egg is alone.', 'Odd: one egg is alone.'];
  var oeWhy = function (n) { var p = Math.floor(n / 2); return n % 2 ? p + ' pairs and 1 egg alone. ' + n + ' is <b>odd</b>.' : p + ' pairs. Every egg has a partner. ' + n + ' is <b>even</b>. ' + n + ' = ' + p + ' + ' + p + '.'; };
  /* he puts n eggs, writes how many pairs, then says odd or even */
  var pairUp = function (n, say, qsay) { n = n || R(7, 15);
    var it = tray({ op: '+', a: 0, b: n, n: Math.floor(n / 2), say: say || 'Put ' + n + ' eggs in the tray.', qsay: qsay || n + ' eggs. How many pairs?', short: n + ' eggs', why: oeWhy(n), cue: 'The eggs go in pairs, top and bottom.' });
    it.then = { keepScene: { op: '+', a: 0, b: n, slots: TRAY, pieces: EGG, size: it.size, frame: true, pname: 'egg' }, kind: 'pick', say: n + ' eggs. Odd or even?', opts: PICK.slice(), right: n % 2, n: OE(n), short: n + ' odd or even', why: oeWhy(n) };
    return it; };
  var I = {
    pair: function () { return pairUp(); },
    /* an even number is a double: the two rows match */
    dbl: function () { var p = R(4, 7), n = 2 * p;
      return tray({ op: '+', a: 0, b: n, n: p, say: 'Put ' + n + ' eggs in the tray.', qsay: n + ' = ? + ?. How many in each row?', short: n + ' = ' + p + ' + ' + p, why: 'The two rows match: ' + p + ' and ' + p + '. ' + n + ' = ' + p + ' + ' + p + '. ' + n + ' is <b>even</b>.' }); },
    /* which number is even? the ones tell (numbers past 20, as in the game) */
    ones: function () { var ev = [0, 2, 4, 6, 8][R(0, 4)], od = [1, 3, 5, 7, 9], t = R(2, 9), o1 = od[R(0, 4)], o2;
      do { o2 = od[R(0, 4)]; } while (o2 === o1);
      var e = t * 10 + ev, a = R(2, 9) * 10 + o1, b = R(2, 9) * 10 + o2;
      return { kind: 'pick', say: 'Which number is even?', opts: [String(e), String(a), String(b)], right: 0, n: String(e), short: 'even ' + e, why: 'Look at the ones. ' + e + ' has ' + ev + ' ones: <b>even</b>. ' + a + ' and ' + b + ' have odd ones.' }; },
    story: function () { var n = R(9, 15), nm = ['Shmuli', 'Avi', 'Dovid'][R(0, 2)];
      return pairUp(n, nm + ' brings ' + n + ' eggs. Put them in the tray.', nm + ' has ' + n + ' eggs. How many pairs?'); },
    /* the usual mistake (check): he counts the pairs and forgets the egg left alone */
    oops: function () { var p = R(4, 7), n = 2 * p + 1, nm = ['Eli', 'Chaim', 'Naftali'][R(0, 2)];
      return { keepScene: { op: '+', a: 0, b: n, slots: TRAY, pieces: EGG, size: 6.2, frame: true, pname: 'egg' }, kind: 'pick', say: nm + ' says ' + n + ' is even. He made ' + p + ' pairs. What went wrong?',
        opts: ['1 egg is alone. ' + n + ' is odd.', 'There are only ' + (2 * p) + ' eggs in all.', 'He made ' + (p - 1) + ' pairs, not ' + p + '.'], right: 0, n: '1 egg alone',
        short: 'oops ' + n, why: p + ' pairs make ' + (2 * p) + '. 1 more egg is alone. ' + n + ' is <b>odd</b>.' }; }
  };
  var LEVELS = [
    { name: 'Make pairs', n: 2, gen: function () { return I.pair(); } },
    { name: 'Rows that match', n: 2, gen: function (k) { return k ? I.story() : I.dbl(); } },
    { name: 'Look at the ones', n: 2, gen: function () { return I.ones(); } }
  ];
  var checkSet = function () { return uniq(function () { return [I.pair(), I.dbl(), I.oops(), I.ones(), I.story(), I.pair()]; }); };
  /* no number twice in one check set (fresh review 2026-12-20) */
  var uniq = function (mk) { var set, t = 0, k; do { set = mk(); k = set.map(function (x) { return (String(x.short).match(/\d+/g) || [])[0]; }); t++; } while (t < 60 && k.some(function (x, i) { return k.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>odd</em> and <em>even</em>.') + '<p class="hline">Zeidy puts eggs in pairs. Does every egg get a partner?</p>');
    PV.next('Let\'s start');
  } });
  /* warm-up: a double (fact1, the lesson it builds on) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var d = R(5, 9);
    PV.ask(sc, { kind: 'pad', n: 2 * d, max: 2, say: 'Warm-up. ' + d + ' + ' + d + ' = ?', show: BG(d + ' + ' + d + ' = ?'), short: d + ' + ' + d, why: d + ' and ' + d + ' make <b>' + (2 * d) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me put <em>7</em> eggs.', tray({ a: 0, end: 'Your turn! I will help' }), [
      { line: 'Each egg goes next to a partner.' }, { put: 6, line: '6 eggs: 3 pairs.' },
      { put: 1, line: 'The 7th egg is alone. It has no partner.' }, { line: 'One egg is alone, so 7 is <b>odd</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = pairUp(2 * R(4, 6) + 1); PV.nextHint = ['Look at the last egg. Does it have a partner?', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me put <em>8</em> eggs.', tray({ a: 0, end: 'Your turn! I will help' }), [
      { put: 8, line: '8 eggs: 4 pairs.' }, { line: 'Every egg has a partner. 8 is <b>even</b>.' },
      { line: 'The two rows match: 4 and 4. 8 = 4 + 4.' }, { line: 'Count the pairs by 2s: 2, 4, 6, <b>8</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = pairUp(2 * R(4, 7)); PV.nextHint = ['Do the two rows match?', false]; PV.ask(sc, it, 'learn', PV.go); } });
  /* the ones (The Sky Bridges OE asks about numbers past 20: 37, 52, 41) */
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me look at <em>16</em>.', tray({ a: 0, end: 'Your turn! I will help' }), [
      { put: 16, line: '16 eggs: 8 pairs. 16 is even.' }, { line: 'Look at the ones in 16: 6. 6 is even.' },
      { line: 'So 26, 36 and 46 are even too.' }, { line: 'Look at the ones.' }, { line: '0, 2, 4, 6 or 8 means <b>even</b>.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look at the ones. Is it 0, 2, 4, 6 or 8?', false]; PV.ask(sc, I.ones(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can tell <em>odd</em> and <em>even</em>!', pic: '/pics/hen-in-nest-box-with-eggs.webp', alt: 'A brown hen sitting in a wooden nest box, with eggs in the straw', title: 'Every egg in its place', home: 'Put 11 spoons in pairs. Is 11 odd or even?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the first teaching was the tray that pairs the eggs for him; now he
     pairs the counters himself, two at a time, and sees if one is left. Then back to a new check. */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>.') + '<p class="hline">Tap two. They make a pair.</p>');
    PV.next('Show me', function () { var n = 2 * R(4, 6) + 1;
      PV.nextHint = ['Make pairs. Is one left over?', false];
      PV.ask(sc, { kind: 'pairs', n: n, ansText: OE(n), say: n + ' counters. Tap two at a time to make pairs.', short: 'pair up ' + n, why: oeWhy(n) }, 'learn', function () { var m = 2 * R(4, 7);
        PV.ask(sc, { kind: 'pairs', n: m, ansText: OE(m), say: m + ' counters. Tap two at a time to make pairs.', short: 'pair up ' + m, why: oeWhy(m) }, 'learn', back); });
    });
  };
  var SCENE = { pic: '/pics/g2-farm-stand-wide.webp', alt: 'Zeidy in a green apron and two boys with a basket at a wooden farm stand, an apple tree and pumpkin crates behind, an empty counter in front', work: true };   /* the eggs he puts are what grows (mistakes.js S1: scene.work) */
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, grower: { label: 'Eggs', slots: 20 }, id: 'g2-num1', game: { game: 'sky-bridges', skill: 'MATH.OPS.L03.11', lv: 'OE' }, skill: 'I can tell if a number is odd or even.', builds: 'fact1: doubles', screens: S }); });
})();
