/* v2/app/g1-math/tens1.js: Level 1 Math, Lesson 4: count by tens to 100 (MATH.NUM.L02.01 counting; her book 1.2: count by tens).
   I can count by tens to 100. Builds on Lesson 3 (counting to 20).
   Story: Abba's bakery. A tray holds 10 cookies, so trays count 10, 20, 30 ... (the trays of the work mat, ones bin off).
   Big moment: five shul orders: pack each one with trays. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, TR = G1M.trays, BG = G1M.big;
  var PIC = { scene: '/pics/g1-cake-p1.webp', alt: 'Shmuli and Abba pour flour and eggs into a big mixing bowl in the bakery',
    cover: '/pics/g1-cake-p2.webp', coverAlt: 'Shmuli stirs the batter while Abba slides a pan into the brick oven',
    end: '/pics/g1-cake-cover.webp', endAlt: 'Shmuli proudly holds up a frosted cake in the bakery beside Abba',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var NAMES = ['', 'ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety', 'one hundred'];
  var tWhy = function (t) { return 'Count by tens: ' + (t > 5 ? '10, 20 ... ' + (t - 1) * 10 + ', ' : Array.apply(null, Array(t - 1)).map(function (x, i) { return (i + 1) * 10; }).join(', ') + (t > 1 ? ', ' : '')) + '<b>' + t * 10 + '</b>.'; };
  var build = function (t, say) { return { kind: 'build', n: t * 10, bins: [0, 1, 0], trade: false, say: say || 'Put trays to make <em>' + t * 10 + '</em>.', short: 'build ' + t * 10, why: t * 10 + ' is ' + t + ' trays of 10. ' + tWhy(t) }; };
  var I = {
    trays: function () { var t = R(2, 9); return { kind: 'pad', n: t * 10, max: 3, say: 'How many cookies? Count by tens.', show: TR(t), short: t + ' trays', why: tWhy(t) }; },
    build: function () { return build(R(2, 9)); },
    next: function () { var s = R(1, 7), n = s + 2;
      return { kind: 'pad', n: (n + 1) * 10, max: 3, say: 'What comes next?', show: BG(s * 10 + ', ' + (s + 1) * 10 + ', ' + n * 10 + ', ?'), short: 'next ' + (n + 1) * 10, why: 'Count by tens: ' + n * 10 + ', <b>' + (n + 1) * 10 + '</b>.' }; },
    gap: function () { var s = R(1, 8);
      return { kind: 'pad', n: (s + 1) * 10, max: 3, say: 'Which number is missing?', show: BG(s * 10 + ', ?, ' + (s + 2) * 10), short: 'gap ' + (s + 1) * 10, why: s * 10 + ', <b>' + (s + 1) * 10 + '</b>, ' + (s + 2) * 10 + '. Count by tens.' }; },
    /* which number is t tens? (t ones and ten-and-t are the choices he mixes up) */
    pick: function () { var t = R(2, 9), opts = [String(t * 10), String(t), String(10 + t)];
      return G4.shuf({ kind: 'pick', say: 'Which number is ' + t + ' tens?', show: TR(t), opts: opts, right: 0, n: String(t * 10), short: 'pick ' + t * 10,
        why: t + ' trays of 10 make <b>' + t * 10 + '</b> (' + NAMES[t] + '). ' + t + ' is just ' + t + ' cookies.' }); },
    tens: function () { var t = R(2, 9); return { kind: 'pad', n: t * 10, max: 3, say: 'Write the number.', show: BG(t + ' tens = ?'), short: t + ' tens', why: t + ' tens is <b>' + t * 10 + '</b>. ' + tWhy(t) }; }
  };
  var LEVELS = [
    { name: 'Level 1: count the trays', n: 4, gen: function (k) { return [I.trays, I.next, I.trays, I.gap][k](); } },
    { name: 'Level 2: make the number', n: 4, gen: function (k) { return [I.build, I.pick, I.build, I.trays][k](); } },
    { name: 'Level 3: just numbers', n: 4, gen: function (k) { return [I.tens, I.gap, I.pick, I.tens][k](); } }
  ];
  var checkSet = function () { return [I.build(), I.trays(), I.next(), I.pick(), I.tens(), I.gap()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Abba\'s bakery', run: function (sc) {
    PV.show(sc, STAGE.say('Cookies at <em>Abba\'s bakery</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>One tray holds 10 cookies.</p><p>Here are 3 trays.</p><p>How many cookies?</p></div></div>');
    PV.next('Let\'s count');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Abba\'s bakery', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 30, max: 3, say: '3 trays of 10. How many cookies?', show: TR(3), short: '3 trays', why: 'Count by tens: 10, 20, <b>30</b>.', pay: '30 cookies!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { PV.ask(sc, G1M.count(20, 'Warm-up! How many? Count them.', 'Two full frames: 10 and 10 make <b>20</b>.'), 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 16, max: 2, say: 'Warm-up! What comes right after 15?', show: BG('14, 15, ?'), short: 'after 15', why: '14, 15, <b>16</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: count by tens', run: function (sc) {
    G4.worked(sc, 'Watch me count <em>by tens</em>.', [TR(3), TR(3, 0, { lab: 1 }), TR(3, 0, { lab: 2 }), TR(3, 0, { lab: 3 }) + BG('30')],
      ['Each tray has 10. No need to count each one.', 'One tray: 10.', 'Two trays: 20.', 'Three trays: 30.'], 'One tray is 10. Count 10, 20, 30.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: tens names', run: function (sc) {
    G4.worked(sc, 'Say the <em>tens</em>.', [TR(5, 0, { lab: 5 }), TR(5, 0, { lab: 5 }) + BG('5 tens = 50'), TR(7, 0, { lab: 7 }) + BG('7 tens = 70')],
      ['10, 20, 30, 40, 50.', '5 trays: fifty.', '7 trays: seventy.'], '5 tens is 50. 7 tens is 70.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: up to 100', run: function (sc) {
    G4.worked(sc, 'Count to <em>100</em>.', [TR(9, 0, { lab: 9 }), TR(10, 0, { lab: 10 }) + BG('100')],
      ['60, 70, 80, 90.', 'After 90 comes 100. Ten tens!'], 'Ten trays of 10 make 100.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the tray bin. Count by tens.', false];
    var it = build(4, 'Abba needs <em>40</em>. Put trays.'); it.pay = '4 trays make 40!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Each tray is 10.', true];
    PV.ask(sc, { kind: 'who', say: 'How many cookies? Who\'s right?', show: TR(7),
      opts: [{ name: 'Avi', say: '17', pic: PIC.avi }, { name: 'Dovid', say: '7', pic: PIC.dovid }, { name: 'Eli', say: '70', pic: PIC.eli }], right: 2,
      why: '7 trays of 10: <b>70</b>. Dovid counted trays, not cookies. Avi added 10 and 7.', pay: 'Eli counted by tens!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count by tens.', true];
    PV.ask(sc, { kind: 'pad', n: 60, max: 3, say: 'What comes next?', show: BG('30, 40, 50, ?'), short: 'next 60', why: '30, 40, 50, <b>60</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Ten tens.', true];
    PV.ask(sc, { kind: 'pad', n: 100, max: 3, say: 'How many cookies?', show: TR(10), short: '10 trays', why: '10, 20 ... 90, <b>100</b>. Ten tens make 100.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five shul orders: he packs each one with trays (order 4 starts with 3 trays packed) */
  var ORD = [['The shul needs 30.', 3], ['The school needs 70.', 7], ['Zeidy needs 50.', 5], ['Abba packed 3 trays. The kiddush needs 90.', 9, 3], ['Our class needs 20.', 2]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Pack the orders', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five orders. Pack each one.'); window.__big = { ask: true }; STAGE.item();
    var it = build(o[1], 'Order ' + (oi + 1) + ': ' + o[0]); it.pay = o[1] + ' trays!';
    if (o[2]) { it.start = [0, o[2], 0]; it.pay = o[2] + ' and ' + (o[1] - o[2]) + ' more: ' + o[1] + ' trays!'; }   /* one order is half packed: he adds the rest */
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Order ' + (oi + 1), slip: o[1] * 10 + ' cookies' }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid counted 6 trays. What went wrong?', show: TR(6) + G4.oopsShow(PIC.dovid, 'Dovid', '10, 20, 30, 40, 50, 70 ?'),
      opts: ['He skipped 60.', 'Nothing. It is right.', 'He counted by ones.'], right: 0, n: 'skipped',
      why: 'After 50 comes 60. 6 trays make 60, not 70.', pay: '50, then 60!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 60, max: 3, say: 'Fix it. How many cookies?', show: TR(6), short: '6 trays', why: tWhy(6) }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(2, 6), t = R(4, 9), c = R(11, 19);
    G4.mixed(sc, [
      G1M.count(c, 'How many? Count them.', 'A full frame is 10. Count on: <b>' + c + '</b>.'),
      G1M.add(a, R(1, 10 - a)),
      G1M.take(t, R(1, t - 1)),
      I.trays()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count <em>by tens</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Your orders', home: 'Count 10, 20, 30 ... all the way to 100.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-tens1', skill: 'I can count by tens to 100.', builds: 'Level 1, Lesson 3: counting to 20', game: { game: 'yard', skill: 'MATH.NUM.L02.01' }, grower: { label: 'Cookies', slots: 40 }, screens: S }); });
})();
