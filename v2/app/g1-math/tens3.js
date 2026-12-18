/* v2/app/g1-math/tens3.js: Level 1 Math, Lesson 6: fill in the tens and ones (MATH.PV.L02.01; her book 1.2: fill in the tens and ones).
   I can fill in the tens and ones of a number. Builds on Lesson 5 (tens and ones).
   Story: Abba's bakery, rolls on trays of 10. The tno kind: he fills ___ tens ___ ones (pv.js). The hard cases taught: 0 ones (60), 1 ten (15), 0 tens (9).
   Big moment: five order slips: fill in the tens and ones of each. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, TR = G1M.trays, BG = G1M.big;
  var PIC = { scene: '/pics/g1-hop-p6.webp', alt: 'Shmuli lifts the cover of a pan of golden rolls in the bakery',
    cover: '/pics/g1-hop-p5.webp', coverAlt: 'Shmuli and his friend open a box of rugelach while Abba searches his pockets',
    end: '/pics/g1-hop-cover.webp', endAlt: 'Shmuli laughs as he holds up Hop the bunny in the bakery, with trays of challah behind him',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var red = function (d) { return '<span style="color:#e0452b">' + d + '</span>'; }, blue = function (d) { return '<span style="color:#2c6aad">' + d + '</span>'; };
  var tw = function (t, o) { return t + (t === 1 ? ' ten ' : ' tens ') + o + (o === 1 ? ' one' : ' ones'); };
  var why = function (t, o) { var n = t * 10 + o; return n + ' is <b>' + tw(t, o) + '</b>.' + (o === 0 ? ' No loose ones: write 0.' : '') + (t === 0 ? ' No full tray: write 0 tens.' : ''); };
  var tno = function (t, o, pic, say) { return { kind: 'tno', t: t, o: o, n: t * 10 + o, say: say || (pic ? 'Fill in the tens and ones.' : 'Fill in the tens and ones of ' + (t * 10 + o) + '.'),
    show: pic ? TR(t, o) : BG(String(t * 10 + o)), short: (t * 10 + o) + ' = ' + tw(t, o), why: why(t, o) }; };
  var two = function () { var t = R(2, 9), o = R(1, 9); return [t, o]; };
  var I = {
    pic: function () { var p = two(); return tno(p[0], p[1], true); },
    num: function () { var p = two(); return tno(p[0], p[1], false); },
    zero: function () { return tno(R(2, 9), 0, R(0, 1) === 1); },
    teen: function () { return tno(1, R(1, 9), false); },
    /* which digit tells the ones (or the tens)? */
    which: function () { var p = two(), n = p[0] * 10 + p[1], ones = R(0, 1) === 1; if (p[0] === p[1]) p[1] = p[1] === 9 ? 1 : p[1] + 1; n = p[0] * 10 + p[1];
      return G4.shuf({ kind: 'pick', say: 'Which digit tells the ' + (ones ? 'ones' : 'tens') + ' in ' + n + '?', show: BG(String(n)), opts: [String(ones ? p[1] : p[0]), String(ones ? p[0] : p[1]), String(n)], right: 0, n: String(ones ? p[1] : p[0]), short: (ones ? 'ones' : 'tens') + ' in ' + n,
        why: 'The first digit tells the tens, the last tells the ones: ' + n + ' is ' + red(p[0]) + ' tens ' + blue(p[1]) + ' ones. <b>' + (ones ? p[1] : p[0]) + '</b>.' }); },
    back: function () { var p = two(); return { kind: 'pad', n: p[0] * 10 + p[1], max: 2, say: 'Write the number.', show: BG(tw(p[0], p[1]) + ' = ?'), short: tw(p[0], p[1]), why: tw(p[0], p[1]) + ' is <b>' + (p[0] * 10 + p[1]) + '</b>. Tens first, then ones.' }; },
    /* a missing part: 47 = __ tens 7 ones */
    part: function () { var p = two(), n = p[0] * 10 + p[1];
      return { kind: 'pad', n: p[0], max: 1, say: 'How many tens? Fill the gap.', show: BG(n + ' = ? tens ' + p[1] + ' ones'), short: n + ' = ? tens', why: n + ' is <b>' + p[0] + '</b> tens and ' + p[1] + ' ones.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: look at the trays', n: 4, gen: function (k) { return [I.pic, I.pic, I.which, I.zero][k](); } },
    { name: 'Level 2: just the number', n: 4, gen: function (k) { return [I.num, I.which, I.teen, I.num][k](); } },
    { name: 'Level 3: both ways', n: 4, gen: function (k) { return [I.back, I.part, I.num, I.zero][k](); } }
  ];
  var checkSet = function () { return [I.which(), I.pic(), I.num(), I.back(), I.zero(), I.teen()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The roll order', run: function (sc) {
    PV.show(sc, STAGE.say('Rolls at <em>Abba\'s bakery</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The order slip says 47 rolls.</p><p>Abba asks: how many full trays?</p><p>How many loose rolls?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The roll order', run: function (sc) {
    var it = tno(4, 7, true, 'Count the trays and rolls. Fill in.'); it.pay = '4 tens 7 ones!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 35, max: 2, say: 'Warm-up! How many rolls?', show: TR(3, 5), short: '3 trays 5', why: '10, 20, 30, then 31 ... 35: <b>35</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 60, max: 3, say: 'Warm-up! Count by tens.', show: TR(6), short: '6 trays', why: '10, 20, 30, 40, 50, <b>60</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: fill in the parts', run: function (sc) {
    G4.worked(sc, 'Fill in the <em>tens</em> and <em>ones</em>.', [TR(4, 7) + BG('47'), TR(4, 7) + BG(red(4) + '7 = ' + red(4) + ' tens'), TR(4, 7) + BG('4' + blue(7) + ' = 4 tens ' + blue(7) + ' ones')],
      ['47 rolls.', 'The 4 tells the full trays: 4 tens.', 'The 7 tells the loose rolls: 7 ones.'], '47 is 4 tens 7 ones.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: 0 ones', run: function (sc) {
    G4.worked(sc, 'When there are <em>no</em> loose ones.', [TR(6) + BG('60'), TR(6) + BG('60 = 6 tens 0 ones')],
      ['60 rolls: 6 full trays. No loose rolls.', 'Still fill the ones box: write 0.'], '60 is 6 tens 0 ones.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: 1 ten, 0 tens', run: function (sc) {
    G4.worked(sc, 'Small numbers have <em>tens</em> too.', [TR(1, 5) + BG('15 = 1 ten 5 ones'), TR(0, 9) + BG('9 = 0 tens 9 ones')],
      ['15 is one full tray and 5 more.', '9 is not a full tray: 0 tens 9 ones.'], '15 is 1 ten 5 ones. 9 is 0 tens 9 ones.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Trays first, then loose rolls.', false];
    var it = tno(5, 2, true); it.pay = '5 tens 2 ones!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which digit is first?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 30? Who\'s right?', show: TR(3) + BG('30'),
      opts: [{ name: 'Dovid', say: '3 tens 0 ones', pic: PIC.dovid }, { name: 'Avi', say: '30 tens 0 ones', pic: PIC.avi }, { name: 'Eli', say: '0 tens 3 ones', pic: PIC.eli }], right: 0,
      why: '30 is 3 full trays and no loose rolls: <b>3 tens 0 ones</b>. Eli switched them. 30 is 3 tens.', pay: 'Dovid put the tens first!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The first digit is the tens.', true];
    PV.ask(sc, tno(1, 8, false), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tens first, then ones.', true];
    PV.ask(sc, { kind: 'pad', n: 64, max: 2, say: 'Write the number.', show: BG('6 tens 4 ones = ?'), short: '6 tens 4 ones', why: '6 tens 4 ones is <b>64</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five order slips: one with 0 ones, one with 1 ten, one with 0 tens */
  var ORD = [['The Katz family: 36 rolls.', 3, 6], ['The shul: 50 rolls.', 5, 0], ['Zeidy: 14 rolls.', 1, 4], ['The school: 82 rolls.', 8, 2], ['Hop: 9 rolls!', 0, 9]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The order slips', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five order slips. Fill in each one.'); window.__big = { ask: true }; STAGE.item();
    var it = tno(o[1], o[2], true, 'Slip ' + (oi + 1) + ': ' + o[0]); it.pay = tw(o[1], o[2]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Slip ' + (oi + 1), slip: (o[1] * 10 + o[2]) + ' = ' + tw(o[1], o[2]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid filled in 60. What went wrong?', show: TR(6) + G4.oopsShow(PIC.dovid, 'Dovid', '60 = 0 tens 6 ones ?'),
      opts: ['He switched them.', 'Nothing. It is right.', 'He needs 7 tens.'], right: 0, n: 'switched',
      why: '6 full trays are 6 tens. No loose rolls: 0 ones. He switched the boxes.', pay: 'Tens go first!' }, 'learn', function () {
      PV.ask(sc, tno(6, 0, true, 'Fix it. Fill in 60.'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var t = R(3, 9), a = R(2, 6), c = R(11, 19);
    G4.mixed(sc, [
      { kind: 'pad', n: t * 10, max: 3, say: 'How many? Count by tens.', show: TR(t), short: t + ' trays', why: t + ' trays of 10 make <b>' + t * 10 + '</b>.' },
      G1M.count(c, 'How many? Count them.', 'A full frame is 10. Count on: <b>' + c + '</b>.'),
      G1M.take(a + 3, R(1, a + 2)),
      I.num()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can fill in <em>tens and ones</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Your order slips', home: 'Pick a number on a box at home. Say its tens and ones.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-tens3', skill: 'I can fill in the tens and ones of a number.', builds: 'Level 1, Lesson 5: tens and ones', game: { game: 'yard', skill: 'MATH.PV.L02.01' }, grower: { label: 'Rolls', slots: 40 }, screens: S }); });
})();
