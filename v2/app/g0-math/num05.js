/* v2/app/g0-math/num05.js: Level K Math, rung K-M4 (docs/v2-all/K1-MOVE.md): read and write the numbers 0 to 5 (MATH.NUM.L01.03 "Number Names";
   2.0 K Numbers Unit 4 "Numbers 0 to 5").
   I can read and write 0 to 5. Builds on: K-M3, count things to 10 (g0-math/count10).
   Story: the snack stand. Shmuli and Eli put plums on plates; an empty plate is 0.
   Kinds: pad (write the number), pick (hear a number's name, tap it; which plate has n), tenf (put n), who.
   The mistake taught head-on: a number written the wrong way round, or the wrong number. Big moment: five plates, each a
   different job. The guide says each number's name; the words he hears are never shown as digits (so he must read the digit). */
(function () {
  var R = G1M.rnd, BG = G1M.big, F = G1M.frames;
  var NAME = ['zero', 'one', 'two', 'three', 'four', 'five'];
  var PIC = { scene: '/pics/g1-snack-cover.webp', alt: 'Two smiling boys stand behind a striped snack stand',
    cover: '/pics/g1-snack-p2.webp', coverAlt: 'One boy holds up a big plum and the other holds a warm bun at their snack stand, while Hop peeks out from under the table',
    end: '/pics/g1-snack-p8.webp', endAlt: 'A crowd of happy boys eat plums and buns at the stand while Hop hugs the one big plum',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var plate = function (n) { return '<div style="zoom:.8">' + F(n, 0, { cells: 10 }) + '</div>'; };
  var two = function (n) { var o = [0, 1, 2, 3, 4, 5].filter(function (v) { return v !== n; }); var a = o.splice(R(0, o.length - 1), 1)[0]; return [n, a, o[R(0, o.length - 1)]]; };
  /* write it: the frame shows n, he writes the digit */
  var write = function (n, say) { return { kind: 'pad', n: n, max: 1, say: say || 'How many plums? Write the number.', show: plate(n), short: 'write ' + n,
    why: n === 0 ? 'No plums. Nothing is <b>0</b>.' : 'Count them: <b>' + n + '</b>.' }; };
  /* hear it, tap it: the say line names the number in words */
  var hear = function (n) { var o = two(n);
    return { kind: 'compare', say: 'Tap the number ' + NAME[n] + '.', opts: o, right: 0, n: String(n), short: 'tap ' + n,
      why: NAME[n].charAt(0).toUpperCase() + NAME[n].slice(1) + ' looks like this: <b>' + n + '</b>.' }; };
  /* which plate has n? */
  var pickF = function (n) { var o = two(n);
    return { kind: 'pick', say: 'Which plate has ' + n + '?', show: BG(String(n)), opts: o.map(plate), right: 0, n: String(n), short: 'plate ' + n,
      why: n === 0 ? 'The empty plate is <b>0</b>.' : 'Count the plums: <b>' + n + '</b>.' }; };
  var put = function (n, say) { var it = G1M.add(0, n, say || 'Put ' + n + ' plums.', 'Put one in each box: <b>' + n + '</b>.'); it.cells = 10; it.qsay = 'How many?'; it.cue = ''; return it; };
  var I = { w: function () { return write(R(0, 5)); }, h: function () { return hear(R(0, 5)); }, f: function () { return pickF(R(0, 5)); }, p: function () { return put(R(1, 5)); } };
  var LEVELS = [
    { name: 'Level 1', n: 3, gen: function (k) { return [I.h, I.p, I.h][k](); } },
    { name: 'Level 2', n: 3, gen: function (k) { return [I.w, I.f, I.h][k](); } },
    { name: 'Level 3', n: 2, gen: function (k) { return [I.w, I.f][k](); } }
  ];
  var checkSet = function () { return [I.h(), I.w(), I.f(), I.p(), I.w(), I.h()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The snack stand', run: function (sc) {
    PV.show(sc, STAGE.say('Plums on <em>plates</em>! Each number has a shape.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>' + BG('0 1 2 3 4 5') + '</p></div></div>' + '<div class="hpoint"><span>The point</span>' + BG('3') + '<p style="text-align:center">three</p></div>');
    PV.next('Let\'s read');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Plums', run: function (sc) {
    var it = hear(3); it.pay = 'Yes! That is three.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  /* review of K-M3 and K-M1 */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.count(6, 'Warm-up! How many? Count them.', 'The last number is how many: <b>6</b>.'), 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.count(3, 'Warm-up! How many? Look fast.', 'It is <b>3</b>.'), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: 1, 2, 3', run: function (sc) {
    G4.worked(sc, 'Each number has a <em>shape</em>.', [plate(1) + BG('1'), plate(2) + BG('2'), plate(3) + BG('3')],
      ['One plum. This is 1.', 'Two plums. This is 2.', 'Three plums. This is 3.'], 'Count. Then find the number\'s shape.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: 4 and 5', run: function (sc) {
    G4.worked(sc, 'Now <em>4</em> and <em>5</em>.', [plate(4) + BG('4'), plate(5) + BG('5'), BG('4 5')],
      ['Four plums. This is 4.', 'Five plums. This is 5.', 'Say them: four, five.'], 'Four has a corner. Five has a hat.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: zero', run: function (sc) {
    G4.worked(sc, 'No plums? That is <em>0</em>.', [plate(0), BG('0'), BG('0 1 2 3 4 5')],
      ['The plate is empty.', 'Nothing is zero. This is 0.', 'Zero comes before 1.'], 'An empty plate is 0.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count them. Then write the number.', false];
    var it = write(4); it.pay = '4!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['An empty plate is 0.', true];
    PV.ask(sc, { kind: 'who', say: 'How many plums? Who\'s right?', show: plate(0),
      opts: [{ name: 'Dovid', say: 'It is 0.', pic: PIC.dovid }, { name: 'Avi', say: 'It is 1.', pic: PIC.avi }, { name: 'Eli', say: 'It is 10.', pic: PIC.eli }], right: 0,
      why: 'No plums is <b>0</b>. Avi counted the plate. Eli counted the boxes.', pay: 'Dovid knows zero!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Listen to the number\'s name.', true]; PV.ask(sc, hear(5), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count each plate.', true]; PV.ask(sc, pickF(2), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five plates: each a different job */
  var BIG = [function () { var it = put(2, 'Plate 1: put 2 plums.'); it.pay = '2 plums!'; return it; },
    function () { var it = write(0, 'Plate 2: how many? Write it.'); it.pay = '0! An empty plate.'; return it; },
    function () { var it = pickF(5); it.say = 'Plate 3: which plate has 5?'; it.pay = '5!'; return it; },
    function () { var it = hear(4); it.say = 'Plate 4: tap the number four.'; it.pay = 'Four!'; return it; },
    function () { var it = write(1, 'Plate 5: how many? Write it.'); it.pay = '1 plum!'; return it; }], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five plates', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Fill the five plates.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Plate ' + (bi + 1), slip: String(it.n) }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  /* What went wrong? Eli's number faces the wrong way, or is the wrong number, at random */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var n = [2, 3, 4, 5][R(0, 3)], flip = R(0, 1) === 1, wrongN = n === 5 ? 4 : n + 1;
    var shown = flip ? '<span style="display:inline-block;transform:scaleX(-1)">' + n + '</span>' : String(wrongN);
    PV.ask(sc, { kind: 'pick', say: 'Eli wrote the number. What went wrong?', show: plate(n) + G4.oopsShow(PIC.eli, 'Eli', shown),
      opts: ['It faces the wrong way.', 'It is the wrong number.', 'Nothing. It is right.'], right: flip ? 0 : 1, n: flip ? 'turned' : 'wrong number',
      why: 'There are ' + n + ' plums. ' + (flip ? 'Eli\'s ' + n + ' faces the wrong way.' : 'Eli wrote ' + wrongN + '.'), pay: flip ? 'It faces the wrong way!' : 'The wrong number!' }, 'learn', function () {
      PV.ask(sc, write(n, 'Now you. Write how many.'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(3, 7);
    G4.mixed(sc, [
      G1M.count(R(6, 9), 'How many? Count them.'),
      { kind: 'pad', n: a + 1, max: 2, say: 'What comes next?', show: BG((a - 1) + ', ' + a + ', ?'), short: 'after ' + a, why: 'After ' + a + ' comes <b>' + (a + 1) + '</b>.' },
      G1M.count(R(2, 4), 'How many? Look fast.'),
      I.w()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can read and write <em>0 to 5</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The snack stand', home: 'Find the numbers 0 to 5 at home: a clock, a phone, a door.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-num05', skill: 'I can read and write 0 to 5.', builds: 'Level K, count things to 10', grower: { label: 'Plums', slots: 30 }, hear: true, screens: S }); });
})();
