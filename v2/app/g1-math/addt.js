/* v2/app/g1-math/addt.js: Level 1 Math, Lesson 8: add tens and ones (MATH.OPS.L02.10; her book 1.2: adding whole tens and ones, 30 + 6).
   I can add tens and ones. Builds on Lesson 7 (tens plus ones).
   Story: a snow day; the boys play inside with ten bars. Four kinds, in order: 30 + 6, 30 + 20, 34 + 20, 34 + 5 (never a new ten).
   Big moment: keep the score: five adds in a chain (each answer is the next start). Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, TR = G1M.trays, PL = G1M.plus, BG = G1M.big;
  var PIC = { scene: '/pics/g1-snow-p1.webp', alt: 'Snow falls outside a window while Shmuli and Eli press their hands to the glass',
    cover: '/pics/g1-snow-p2.webp', coverAlt: 'Shmuli and Eli leap into deep fresh snow',
    end: '/pics/g1-snow-cover.webp', endAlt: 'Shmuli and Eli stand proudly beside a snowman',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* a + b as a pad item; ta, oa = tens and ones of a; tb, ob = of b. Never a new ten (oa + ob < 10, ta + tb < 10). */
  var add = function (ta, oa, tb, ob, pic, say) { var a = ta * 10 + oa, b = tb * 10 + ob, n = a + b;
    var how = tb && ta ? (oa ? 'Add the tens: ' + ta + ' tens + ' + tb + ' tens = ' + (ta + tb) + ' tens. The ' + oa + ' ones stay. ' : ta + ' tens + ' + tb + ' tens = ' + (ta + tb) + ' tens. ')
      : ob && oa ? 'Add the ones: ' + oa + ' + ' + ob + ' = ' + (oa + ob) + '. The tens stay. ' : a + ' and ' + b + ' more. ';
    return { kind: 'pad', n: n, max: 2, say: say || (pic ? 'Add. Write the number.' : 'Add. Tens with tens, ones with ones.'), show: (pic ? PL(ta, oa, tb, ob) : '') + BG(a + ' + ' + b + ' = ?'), short: a + ' + ' + b, why: how + '<b>' + a + ' + ' + b + ' = ' + n + '</b>.' }; };
  var I = {
    tpo: function (pic) { return add(R(2, 9), 0, 0, R(1, 9), pic); },                                   /* 30 + 6 */
    tt: function (pic) { var a = R(1, 7); return add(a, 0, R(1, 8 - a), 0, pic); },                    /* 30 + 20 */
    tnt: function (pic) { var a = R(1, 7); return add(a, R(1, 9), R(1, 8 - a), 0, pic); },             /* 34 + 20 */
    tno: function (pic) { var o = R(1, 7); return add(R(1, 9), o, 0, R(1, 9 - o), pic); },             /* 34 + 5 */
    /* 34 + 20: which is right? (2 added to the ones, and one ten too many, are the choices) */
    pick: function () { var ta = R(2, 6), oa = R(1, 7), tb = R(1, 8 - ta), a = ta * 10 + oa, n = a + tb * 10, opts = [String(n), String(a + tb), String(Math.random() < 0.5 ? n - 10 : n + 10)];
      return G4.shuf({ kind: 'pick', say: 'What is ' + a + ' + ' + tb * 10 + '?', show: BG(a + ' + ' + tb * 10), opts: opts, right: 0, n: String(n), short: a + ' + ' + tb * 10,
        why: tb * 10 + ' is ' + tb + ' tens. Add them to the tens: ' + ta + ' + ' + tb + ' = ' + (ta + tb) + ' tens. <b>' + n + '</b>.' }); }
  };
  var f = function (k, pic) { return function () { return I[k](pic); }; };
  var LEVELS = [
    { name: 'Level 1: with ten bars', n: 4, gen: function (k) { return [f('tpo', true), f('tt', true), f('tpo', true), f('tt', true)][k](); } },
    { name: 'Level 2: two-digit numbers', n: 4, gen: function (k) { return [f('tnt', true), f('tno', true), I.pick, f('tt', false)][k](); } },
    { name: 'Level 3: just numbers', n: 4, gen: function (k) { return [f('tnt', false), f('tno', false), I.pick, f('tpo', false)][k](); } }
  ];
  var checkSet = function () { return [I.pick(), I.tpo(false), I.tt(false), I.tnt(true), I.tno(false), I.tnt(false)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Snow day', run: function (sc) {
    PV.show(sc, STAGE.say('A <em>snow day</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>It is snowing hard.</p><p>The boys play inside.</p><p>They build with ten bars.</p></div></div>');
    PV.next('Let\'s build');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Snow day', run: function (sc) {
    var it = add(3, 0, 0, 6, true, 'Shmuli has 30. Eli adds 6. How many?'); it.pay = '36!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'stretch', n: 58, under: 100, say: 'Warm-up! Make 58 with tens plus ones.', show: BG('58'), short: '58 = 50 + 8', why: '<b>58 = 50 + 8</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 5, max: 2, say: 'Warm-up! Add.', show: BG('3 + 2 = ?'), short: '3 + 2', why: '3 and 2 more make <b>5</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: tens plus ones', run: function (sc) {
    G4.worked(sc, 'Add <em>tens</em> and <em>ones</em>.', [PL(3, 0, 0, 6) + BG('30 + 6'), TR(3, 6) + BG('30 + 6 = 36')],
      ['3 ten bars and 6 ones.', 'Put them together: 36.'], '30 + 6 = 36.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: tens plus tens', run: function (sc) {
    G4.worked(sc, 'Add <em>tens</em> to tens.', [PL(3, 0, 2, 0) + BG('30 + 20'), TR(5, 0, { lab: 5 }) + BG('3 tens + 2 tens = 5 tens'), TR(5) + BG('30 + 20 = 50')],
      ['3 ten bars and 2 ten bars.', 'Like 3 + 2 = 5. But they are tens.', '5 tens is 50.'], '3 tens + 2 tens = 5 tens. 30 + 20 = 50.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: tens with tens, ones with ones', run: function (sc) {
    G4.worked(sc, '<em>Tens</em> with tens. <em>Ones</em> with ones.', [PL(3, 4, 2, 0) + BG('34 + 20'), TR(5, 4) + BG('34 + 20 = 54'), PL(3, 4, 0, 5) + BG('34 + 5'), TR(3, 9) + BG('34 + 5 = 39')],
      ['34 + 20: 20 is 2 tens.', 'Add the tens: 3 + 2 = 5 tens. 4 ones stay. 54.', '34 + 5: 5 is 5 ones.', 'Add the ones: 4 + 5 = 9. 3 tens stay. 39.'], 'Tens with tens. Ones with ones.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['2 ten bars and 7 ones.', false];
    var it = add(2, 0, 0, 7, true); it.pay = '27!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['They are tens.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 40 + 30? Who\'s right?', show: PL(4, 0, 3, 0) + BG('40 + 30'),
      opts: [{ name: 'Dovid', say: '70', pic: PIC.dovid }, { name: 'Avi', say: 'It is 43.', pic: PIC.avi }, { name: 'Eli', say: '7', pic: PIC.eli }], right: 0,
      why: '4 tens + 3 tens = 7 tens: <b>70</b>. Eli forgot they are tens. Avi read 4 tens, then 3 ones.', pay: 'Dovid added the tens!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add the tens. The ones stay.', true];
    PV.ask(sc, add(4, 3, 3, 0, true), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add the ones. The tens stay.', true];
    PV.ask(sc, add(5, 2, 0, 4, false), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* keep the score: each answer is the next start: 20 + 30, + 4, + 20, + 5, + 20 */
  var ORD = [[2, 0, 3, 0, 'Shmuli makes 20 snowballs. Eli makes 30.'], [5, 0, 0, 4, 'Then 4 more.'], [5, 4, 2, 0, 'Abba helps: 20 more.'], [7, 4, 0, 5, 'Then 5 more.'], [7, 9, 2, 0, 'Zeidy brings 20 more!']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The snowball pile', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Keep count of the snowball pile.'); window.__big = { ask: true }; STAGE.item();
    var a = o[0] * 10 + o[1], b = o[2] * 10 + o[3], it = add(o[0], o[1], o[2], o[3], true, 'Step ' + (oi + 1) + ': ' + o[4]); it.pay = a + b + ' snowballs!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Step ' + (oi + 1), slip: a + ' + ' + b + ' = ' + (a + b) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: PL(3, 4, 2, 0) + G4.oopsShow(PIC.dovid, 'Dovid', '34 + 20 = 36 ?'),
      opts: ['The 2 is 2 tens.', 'Nothing. It is right.', 'He needs 34 + 2.'], right: 0, n: '2 tens',
      why: '20 is 2 tens, not 2 ones. Add it to the tens: 34 + 20 = 54.', pay: 'Tens with tens!' }, 'learn', function () {
      PV.ask(sc, add(3, 4, 2, 0, true, 'Fix it. What is 34 + 20?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var t = R(2, 9), o = R(1, 9), a = R(4, 9);
    G4.mixed(sc, [
      { kind: 'tno', t: t, o: o, n: t * 10 + o, say: 'Fill in the tens and ones of ' + (t * 10 + o) + '.', show: BG(String(t * 10 + o)), short: 'tens and ones ' + (t * 10 + o), why: (t * 10 + o) + ' is <b>' + t + ' tens ' + o + ' ones</b>.' },
      { kind: 'pad', n: 10 * R(3, 9), max: 3, say: 'Count by tens. What comes next?', show: '', short: 'tens' },
      G1M.take(a, R(1, a - 1)),
      I.tnt(false)   /* today's skill in the mixed review (MISTAKES 7) */
    ].map(function (it) { if (it.short === 'tens') { var s = it.n / 10 - 1; it.show = BG((s - 2) * 10 + ', ' + (s - 1) * 10 + ', ' + s * 10 + ', ?'); it.why = 'Count by tens: ' + s * 10 + ', <b>' + it.n + '</b>.'; } return it; }));
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can add <em>tens and ones</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Your snowball pile', home: 'Ask: what is 30 + 20? And 34 + 5?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-addt', skill: 'I can add tens and ones.', builds: 'Level 1, Lesson 7: tens plus ones', game: { game: 'yard', skill: 'MATH.OPS.L02.10' }, grower: { label: 'Snowballs', slots: 40 }, screens: S }); });
})();
