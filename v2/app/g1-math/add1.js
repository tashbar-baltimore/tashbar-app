/* v2/app/g1-math/add1.js: Level 1 Math, Lesson 1: add with counters (MATH.OPS.L02.01; her book 1.2 opens with one-digit adding with counters).
   I can add two numbers with counters. Builds on Kindergarten counting to 10 (counting and "what comes after").
   Story: Shmuli and Eli's snack stand; plums go in baskets. The tenf kind: red counters are there, he puts the blue ones, he writes how many.
   Big moment: five baskets that differ (small, makes 10, plus 0, past 10, a double). Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, FR = G1M.frames, BG = G1M.big, A = G1M.add;
  var PIC = { scene: '/pics/g1-snack-p2.webp', alt: 'One boy holds up a big plum and the other holds a warm bun at their snack stand',
    end: '/pics/g1-snack-p8.webp', endAlt: 'A crowd of happy boys eat plums and buns at the stand',
    cover: '/pics/g1-snack-cover.webp', coverAlt: 'Two smiling boys behind their snack stand with a bowl of plums',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var small = function () { var a = R(1, 8); return A(a, R(1, 10 - a)); };
  var past = function () { var a = R(3, 9); return A(a, R(11 - a, 9)); };
  var I = {
    small: small, past: past,
    /* the plums are drawn; he writes the sum */
    pic: function (hi) { var a = hi ? R(3, 9) : R(1, 7), b = hi ? R(11 - a, 9) : R(1, 10 - a);
      return { kind: 'pad', n: a + b, max: 2, say: 'How many plums in all?', show: FR(a, b) + BG(a + ' + ' + b + ' = ?'), short: a + ' + ' + b, why: a + ' and ' + b + ' more make <b>' + (a + b) + '</b>.' }; },
    /* just the numbers */
    num: function (hi) { var a = hi ? R(4, 9) : R(1, 6), b = hi ? R(11 - a, 9) : R(1, 10 - a);
      return { kind: 'pad', n: a + b, max: 2, say: 'Add. Write the answer.', show: BG(a + ' + ' + b + ' = ?'), short: a + ' + ' + b, why: a + ' and ' + b + ' more make <b>' + (a + b) + '</b>.' }; },
    /* which sentence matches the plums? (the three choices differ by one plum, so he must count both colors) */
    match: function () { var a = R(2, 7), b = R(2, 7), right = a + ' + ' + b,
        near = [[a, b + 1], [a, b - 1], [a + 1, b], [a - 1, b]].sort(function () { return Math.random() - .5; }).slice(0, 2).map(function (p) { return p[0] + ' + ' + p[1]; });   /* one up or one down, at random: the right one is not always the smallest */
      return G4.shuf({ kind: 'pick', say: 'Which one matches the plums?', show: FR(a, b), opts: [right].concat(near), right: 0, n: right, short: 'match ' + right,
        why: a + ' red and ' + b + ' blue: <b>' + right + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: up to 10', n: 4, gen: function (k) { return [I.small, I.small, function () { return I.pic(false); }, I.small][k](); } },
    { name: 'Level 2: past 10', n: 4, gen: function (k) { return [I.past, I.past, function () { return I.pic(true); }, I.past][k](); } },
    { name: 'Level 3: just numbers', n: 4, gen: function (k) { return [function () { return I.num(false); }, I.match, function () { return I.num(true); }, I.match][k](); } }
  ];
  var checkSet = function () { return [I.past(), I.small(), I.num(false), I.match(), I.pic(true), I.num(true)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The snack stand', run: function (sc) {
    PV.show(sc, STAGE.say('Plums at the <em>stand</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli has 4 plums.</p><p>Eli brings 3 more.</p><p>How many plums now?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The snack stand', run: function (sc) {
    var it = A(4, 3, 'Put 3 more plums. How many?'); it.pay = '7 plums!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.count(6, 'Warm-up! How many plums?', 'Count them: 1, 2, 3, 4, 5, 6. <b>6</b>.'), 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Warm-up! What comes right after 7?', show: BG('6, 7, ?'), why: '6, 7, <b>8</b>. 8 comes after 7.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: put more', run: function (sc) {
    G4.worked(sc, 'Watch me add <em>4 and 3</em>.', [FR(4, 0), FR(4, 3), FR(4, 3, { nums: true }), FR(4, 3, { nums: true }) + BG('7')],
      ['Here are 4 red plums.', 'I put 3 blue plums.', 'I count them all.', '4 and 3 more make 7.'], '4 and 3 more make 7.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: + and =', run: function (sc) {
    G4.worked(sc, 'Write it with <em>+</em> and <em>=</em>.', [FR(4, 3) + BG('4'), FR(4, 3) + BG('4 + 3'), FR(4, 3) + BG('4 + 3 = 7')],
      ['4 red plums: 4.', '+ means plus. Put more.', '= means equals. It makes 7.'], '4 + 3 = 7. Four plus three equals seven.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: past 10', run: function (sc) {
    G4.worked(sc, 'Past 10? <em>Fill the frame</em> first.', [FR(8, 0, { cells: 20 }), FR(8, 2, { cells: 20 }), FR(8, 5), FR(8, 5) + BG('8 + 5 = 13')],
      ['8 red plums. Put 5 more.', '2 blue fill the frame. That is 10.', '3 more: 11, 12, 13.', '8 + 5 = 13.'], 'A full frame is 10. Then count on.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put 2 blue plums. Count them all.', false];
    var it = A(5, 2); it.pay = '7!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Put 2 more. Count them all.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 6 + 2? Who\'s right?', show: FR(6, 2) + BG('6 + 2'),
      opts: [{ name: 'Dovid', say: '7', pic: PIC.dovid }, { name: 'Eli', say: '8', pic: PIC.eli }, { name: 'Avi', say: '62', pic: PIC.avi }], right: 1,
      why: '6 and 2 more: 7, 8. <b>8</b>. Dovid put only 1 more. Avi wrote 6 and 2 side by side.', pay: 'Eli counted them all!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill the frame. Then count on.', true]; PV.ask(sc, A(7, 4), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the red. Then the blue.', true];
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'How many plums in all?', show: FR(3, 5) + BG('3 + 5 = ?'), short: '3 + 5', why: '3 and 5 more make <b>8</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five baskets that differ: a small one, one that makes 10, one with 0 more, one past 10, a double */
  var ORD = [['Zeidy', 5, 3], ['Abba', 6, 4], ['Hop the bunny', 4, 0], ['Shmuli', 9, 6], ['Eli', 7, 7]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Fill the baskets', run: function bigRun(sc) {
    var o = ORD[oi], n = o[1] + o[2]; window.__big = { ask: true }; STAGE.item();
    var it = A(o[1], o[2], o[0] + ': ' + o[1] + ' plums and ' + o[2] + ' more.', o[2] ? null : o[1] + ' and 0 more is still <b>' + o[1] + '</b>.'); it.pay = n + ' plums for ' + o[0] + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[1] + ' + ' + o[2] + ' = ' + n }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.cover, PIC.coverAlt, 'Five baskets. Fill each one.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '5 + 3 = 2 ?'),
      opts: ['He took away.', 'Nothing. It is right.', 'He forgot the 3.'], right: 0, n: 'took away',
      why: '5 take away 3 is 2. But + means put more. 5 and 3 more make 8.', pay: '+ means put more!' }, 'learn', function () {
      PV.ask(sc, A(5, 3, 'Fix it. Put 3 more. How many?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var m = R(0, 1);
    G4.mixed(sc, [
      G1M.count(9, 'How many plums? Count them.', 'Count them: <b>9</b>.'),
      { kind: 'pad', n: 13, max: 2, say: 'What comes right after 12?', show: BG('11, 12, ?'), why: '11, 12, <b>13</b>.' },
      G4.shuf({ kind: 'pick', say: 'Which is the most?', show: '', opts: ['9', '6', String(m ? 4 : 7)], right: 0, n: '9', why: '9 comes after ' + (m ? '6 and 4' : '6 and 7') + '. <b>9</b> is the most.' }),
      I.small()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can add with <em>counters</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Your baskets', home: 'Put 4 spoons, then 3 more. Count them all.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-add1', skill: 'I can add two numbers with counters.', builds: 'Level K: Fill the Frame (counting to 10)', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.01' }, grower: { label: 'Plums', slots: 40 }, screens: S }); });
})();
