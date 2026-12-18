/* v2/app/g1-math/story.js: Level 1 Math, Lesson 20: story problems within 20 (MATH.OPS.L02.09; the Grade 2 practice-book order: word problems with adding and taking away facts).
   I can solve a story problem. Builds on Lesson 14 (find the missing number) and Lesson 13 (make a ten to add).
   Story: the harvest market; Zeidy's stall sells apples, pears and plums.
   Steps every time: read it, find the clue words (in all, left, how many more), pick + or −, solve. Model: ten frames (G1M.frames) in the teach steps.
   The mistake taught head-on: "how many more" is not adding (Eli has 12, Dov has 8: how many more? 4, not 20).
   Big moment: five market orders, each a story to solve. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, FR = G1M.frames;
  var PIC = { scene: '/pics/g1-harvest-market-bg.webp', alt: 'An autumn harvest market in a field: striped stalls with crates of apples and pumpkins, hay bales and a wooden cart',
    cover: '/pics/g1-market-square-bg.webp', coverAlt: 'A sunny stone market square with fruit stalls of apples, oranges and grapes under striped awnings',
    end: '/pics/farmers-market-vegetable-stand.webp', endAlt: 'Fresh garlic, beets, carrots and other vegetables in wooden crates at a farmers market stand',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var FRUIT = ['apples', 'pears', 'plums', 'peaches'], NM = ['Shmuli', 'Eli', 'Dov', 'Avi', 'Yossi', 'Moshe'];
  var f = function () { return FRUIT[R(0, 3)]; }, nm = function () { return NM[R(0, 5)]; };
  /* four kinds of story: put together, take away, how many more, how many came */
  var mk = {
    join: function () { var a = R(5, 9), b = R(3, 9), w = f(), p = nm();
      return { kind: 'story', lines: [p + ' picks ' + a + ' ' + w + '.', 'Then he picks ' + b + ' more.', 'How many ' + w + ' <b>in all</b>?'], op: '+', a: a, b: b, n: a + b, short: a + ' + ' + b,
        whyOp: '"In all" puts them together. That is +.', why: a + ' + ' + b + ' = <b>' + (a + b) + '</b>.' }; },
    take: function () { var a = R(11, 18), b = R(2, 9), w = f(), p = nm();
      return { kind: 'story', lines: [p + ' has ' + a + ' ' + w + '.', 'He sells ' + b + '.', 'How many are <b>left</b>?'], op: '-', a: a, b: b, n: a - b, short: a + ' − ' + b,
        whyOp: 'Some go away. "Left" means take away: −.', why: a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' }; },
    more: function () { var a = R(11, 18), b = R(4, a - 2), w = f(), p = nm(), q = p === 'Dov' ? 'Avi' : 'Dov';
      return { kind: 'story', lines: [p + ' has ' + a + ' ' + w + '.', q + ' has ' + b + '.', 'How many <b>more</b> does ' + p + ' have?'], op: '-', a: a, b: b, n: a - b, short: a + ' − ' + b + ' (more)',
        whyOp: '"How many more" compares. Take the small one away: −.', why: a + ' − ' + b + ' = <b>' + (a - b) + '</b>. ' + p + ' has ' + (a - b) + ' more.' }; },
    came: function () { var b = R(4, 9), a = R(b + 3, 18), w = f();
      return { kind: 'story', lines: ['The crate has ' + b + ' ' + w + '.', 'Zeidy puts in some more.', 'Now it has ' + a + '. How many did he <b>put in</b>?'], op: '-', alt: '+', altEq: b + ' + ? = ' + a, a: a, b: b, n: a - b, short: b + ' + ? = ' + a,
        whyOp: 'We know the whole, ' + a + '. Take away the part we know, or add up from ' + b + '.', why: b + ' + ? = ' + a + '. ' + a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' }; }
  };
  var say = function (it, s) { it.say = s; return it; };
  var I = { j: function () { return say(mk.join(), 'Read it. Add or take away?'); }, t: function () { return say(mk.take(), 'Read it. Add or take away?'); },
    m: function () { return say(mk.more(), 'Find the clue words. Then solve.'); }, c: function () { return say(mk.came(), 'Find the clue words. Then solve.'); } };
  var LEVELS = [
    { name: 'Level 1: in all and left', n: 4, gen: function (k) { return [I.j, I.t, I.t, I.j][k](); } },
    { name: 'Level 2: how many more', n: 4, gen: function (k) { return [I.m, I.j, I.m, I.t][k](); } },
    { name: 'Level 3: how many came', n: 4, gen: function (k) { return [I.c, I.m, I.c, I.j][k](); } }
  ];
  var checkSet = function () { return [I.m(), I.j(), I.c(), I.t(), I.m(), I.c()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Market day', run: function (sc) {
    PV.show(sc, STAGE.say('It is <em>market day</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Zeidy sells fruit at the market.</p><p>People buy. Crates fill up.</p><p>Each one is a story to solve.</p></div></div>' +
      '<div class="hpoint"><span>The point</span>Find the clue words. They tell you + or −.</div>');
    PV.next('Let\'s go');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Market day', run: function (sc) {
    PV.ask(sc, { kind: 'story', say: 'Your first story!', lines: ['Avi has 9 apples.', 'He gets 4 more.', 'How many apples <b>in all</b>?'], op: '+', a: 9, b: 4, n: 13,
      whyOp: '"In all" puts them together: +.', why: '9 + 4 = <b>13</b>.', pay: '13 apples!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 14, max: 2, say: 'Warm-up! Make a ten to add.', show: BG('8 + 6 = ?'), short: '8 + 6', why: '8 + 2 make 10. 10 + 4 = <b>14</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up! What is the missing number?', show: BG('6 + ? = 13'), short: '6 + ? = 13', why: '6 and <b>7</b> more make 13.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: in all', run: function (sc) {
    G4.worked(sc, 'Clue words: <em>in all</em>.', [BG('8 pears. 5 more come.'), FR(8, 5) + BG('In all?'), BG('8 + 5 = 13')],
      ['Read it. Picture the pears.', '"In all" puts them together.', 'Put together: +. 8 + 5 = 13.'], '"In all" and "altogether" mean put together: +.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: left', run: function (sc) {
    G4.worked(sc, 'Clue word: <em>left</em>.', [BG('15 plums. He sells 6.'), FR(15, 0, { x: 6 }) + BG('Left?'), BG('15 − 6 = 9')],
      ['Read it. Picture the plums.', '6 go away. "Left" means what stays.', 'Take away: −. 15 − 6 = 9.'], '"Left" means some went away: −.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: how many more', run: function (sc) {
    G4.worked(sc, 'Clue words: <em>how many more</em>.', [FR(12, 0) + FR(8, 0), FR(12, 0) + FR(8, 0) + BG('4 extra'), BG('12 − 8 = 4')],
      ['Eli has 12. Dov has 8.', 'Match them. Eli has 4 extra.', 'Compare: −. 12 − 8 = 4.'], '"How many more" compares two. Take away: −.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the word "left".', false];
    PV.ask(sc, { kind: 'story', say: 'Read it. Add or take away?', lines: ['Moshe has 14 peaches.', 'He gives 5 away.', 'How many are <b>left</b>?'], op: '-', a: 14, b: 5, n: 9,
      whyOp: 'Some go away. "Left" means take away: −.', why: '14 − 5 = <b>9</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['"How many more" compares.', true];
    PV.ask(sc, { kind: 'who', say: 'How many more does Eli have?', show: BG('Eli 12. Dov 8.') + FR(12, 0) + FR(8, 0),
      opts: [{ name: 'Avi', say: 'It is 8.', pic: PIC.avi }, { name: 'Dovid', say: '12 + 8 = 20.', pic: PIC.dovid }, { name: 'Eli', say: '12 − 8 = 4.', pic: PIC.eli }], right: 2,
      why: 'How many more compares. Match them up: Eli has <b>4</b> extra. Adding makes 20, which nobody has. Avi read the number for Dov.', pay: 'Eli has 4 more!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['We know the whole: 16.', true];
    PV.ask(sc, { kind: 'story', say: 'Find the clue words. Then solve.', lines: ['The crate has 9 pears.', 'Zeidy puts in some more.', 'Now it has 16. How many did he <b>put in</b>?'], op: '-', alt: '+', altEq: '9 + ? = 16', a: 16, b: 9, n: 7,
      whyOp: 'We know the whole, 16. Take away 9, or add up from 9.', why: '9 + ? = 16. 16 − 9 = <b>7</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['"Altogether" means put together.', true];
    PV.ask(sc, { kind: 'story', say: 'Read it. Add or take away?', lines: ['Yossi picks 7 apples.', 'Avi picks 8 apples.', 'How many <b>altogether</b>?'], op: '+', a: 7, b: 8, n: 15,
      whyOp: '"Altogether" puts them together: +.', why: '7 + 8 = <b>15</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five market orders */
  var ORD = [
    [['A lady buys 6 apples.', 'Then she buys 7 pears.', 'How many fruits <b>in all</b>?'], '+', 6, 7],
    [['Zeidy has 17 plums.', 'He sells 8.', 'How many are <b>left</b>?'], '-', 17, 8],
    [['The apple crate has 15.', 'The pear crate has 9.', 'How many <b>more</b> apples?'], '-', 15, 9],
    [['Shmuli fills a bag with 5 peaches.', 'He adds 6 more.', 'How many peaches <b>in all</b>?'], '+', 5, 6],
    [['A bag has 8 pears.', 'Eli puts in some more.', 'Now it has 14. How many did he <b>put in</b>?'], '-', 14, 8]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Market orders', run: function bigRun(sc) {
    var o = ORD[oi], n = o[1] === '+' ? o[2] + o[3] : o[2] - o[3], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five orders. Solve each story.'); window.__big = { ask: true }; STAGE.item();
    var it = { kind: 'story', say: 'Order ' + (oi + 1) + ': find the clue words.', lines: o[0], op: o[1], a: o[2], b: o[3], n: n, alt: oi === 4 ? '+' : null, altEq: o[3] + ' + ? = ' + o[2],
      whyOp: o[1] === '+' ? '"In all" puts them together: +.' : 'Left, more, or put in: −.', why: o[2] + (o[1] === '+' ? ' + ' : ' − ') + o[3] + ' = <b>' + n + '</b>.', pay: o[2] + (o[1] === '+' ? ' + ' : ' − ') + o[3] + ' = ' + n + '!' };
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Order ' + (oi + 1), slip: o[2] + (o[1] === '+' ? ' + ' : ' − ') + o[3] + ' = ' + n }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid solved this. What went wrong?', show: '<p class="tf-cue">Avi has 13 plums. Moshe has 6. How many more does Avi have?</p>' + G4.oopsShow(PIC.dovid, 'Dovid', '13 + 6 = 19'),
      opts: ['"How many more" needs −.', 'Nothing. It is right.', 'He needed 13 + 7.'], right: 0, n: 'needs minus',
      why: '"How many more" compares. 13 − 6 = 7.', pay: 'Compare with −!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Fix it. How many more does Avi have?', show: BG('13 − 6 = ?'), short: '13 − 6', why: '13 − 6 = <b>7</b>. Avi has 7 more.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var t = R(5, 10), c = R(1, t - 1), y = R(3, 9) * 10 + R(1, 9), k = R(1, Math.floor(y / 10) - 1), x = R(2, 8) * 10 + R(1, 9);
    G4.mixed(sc, [
      I.t(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: t - c, max: 2, say: 'What number makes it true?', show: BG(t + ' = ' + c + ' + ?'), short: t + ' = ' + c + ' + ?', why: c + ' and <b>' + (t - c) + '</b> more make ' + t + '.' },
      { kind: 'pad', n: y - k * 10, max: 2, say: 'Take away tens. How many are left?', show: BG(y + ' − ' + k * 10 + ' = ?'), short: y + ' − ' + k * 10, why: 'Take away ' + k + ' tens. The ' + (y % 10) + ' ones stay: <b>' + (y - k * 10) + '</b>.' },
      { kind: 'sign', a: x, b: x + 10, n: '<', say: 'Tap the right sign.', short: x + ' ? ' + (x + 10), why: Math.floor(x / 10) + ' tens is less than ' + Math.floor(x / 10 + 1) + ' tens. <b>' + x + ' &lt; ' + (x + 10) + '</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can solve <em>story problems</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Market day', home: 'Make up a story for 9 + 6 and one for 14 − 5.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-story', skill: 'I can solve a story problem.', builds: 'Level 1, Lesson 14: find the missing number', grower: { label: 'Fruit', slots: 40 }, screens: S }); });
})();
