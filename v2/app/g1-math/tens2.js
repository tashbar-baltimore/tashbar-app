/* v2/app/g1-math/tens2.js: Level 1 Math, Lesson 5: tens and ones (MATH.PV.L02.01; her book 1.2: tens and ones, make ten bars).
   I can show a number with tens and ones. Builds on Lesson 4 (counting by tens).
   Story: Zeidy's figs. A tray holds 10 figs (a ten); loose figs are ones. The work mat with trays and ones (trade 10 ones for a tray).
   Big moment: five fig orders: pack each one with trays and loose figs. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, TR = G1M.trays, BG = G1M.big;
  var PIC = { scene: '/pics/g1-pita-p5.webp', alt: 'Eli holds up a purple fig while Pita the donkey looks up and Zeidy laughs',
    cover: '/pics/g1-pita2-p6.webp', coverAlt: 'Eli reaches up to pick a ripe fig from a tree as Zeidy smiles',
    end: '/pics/g1-pita2-p8.webp', endAlt: 'Zeidy, Shmuli and Eli laugh at Pita, who is happily eating a fig',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var red = function (d) { return '<span style="color:#e0452b">' + d + '</span>'; }, blue = function (d) { return '<span style="color:#2c6aad">' + d + '</span>'; };
  var two = function () { var t = R(1, 9), o = R(1, 9); if (o === t) o = o === 9 ? 1 : o + 1; return [t, o]; };
  var tWhy = function (t, o) { return t + ' tens and ' + o + ' ones make <b>' + (t * 10 + o) + '</b>.'; };
  var build = function (n, say) { return { kind: 'build', n: n, bins: [0, 1, 1], say: say || 'Make <em>' + n + '</em> with trays and figs.', short: 'build ' + n,
    why: n + ' is ' + Math.floor(n / 10) + ' trays and ' + n % 10 + ' figs.' }; };
  var I = {
    read: function () { var p = two(); return { kind: 'pad', n: p[0] * 10 + p[1], max: 2, say: 'How many figs? Tens, then ones.', show: TR(p[0], p[1]), short: p[0] + ' trays ' + p[1], why: 'Count the trays by tens, then the ones. ' + tWhy(p[0], p[1]) }; },
    build: function () { var p = two(); while (p[0] + p[1] > 12) p = two(); return build(p[0] * 10 + p[1]); },   /* at most 12 pieces to pack (audit 2026-12-20: 98 took 17 taps); the other questions keep every digit */
    /* how many tens in n? (the ones digit and n itself are the choices he mixes up) */
    tensIn: function () { var p = two(), n = p[0] * 10 + p[1];
      return G4.shuf({ kind: 'pick', say: 'How many tens are in ' + n + '?', show: BG(String(n)), opts: [String(p[0]), String(p[1]), String(n)], right: 0, n: String(p[0]), short: 'tens in ' + n,
        why: 'The first digit tells the tens: ' + n + ' has <b>' + p[0] + '</b> tens and ' + p[1] + ' ones.' }); },
    /* which number is t tens and o ones? (turned around, and t + o, are the choices) */
    pick: function () { var p = two(), n = p[0] * 10 + p[1], opts = [String(n), String(p[1] * 10 + p[0]), String(p[0] + p[1])];
      return G4.shuf({ kind: 'pick', say: 'Which is ' + p[0] + ' tens and ' + p[1] + ' ones?', opts: opts, right: 0, n: String(n), short: 'pick ' + n,
        why: 'Tens first, then ones: <b>' + n + '</b>.' }); },
    num: function () { var p = two(); return { kind: 'pad', n: p[0] * 10 + p[1], max: 2, say: 'Write the number.', show: BG(p[0] + ' tens and ' + p[1] + ' ones = ?'), short: p[0] + 't ' + p[1] + 'o', why: tWhy(p[0], p[1]) }; },
    /* more than 9 loose figs: 10 of them make another tray */
    trade: function () { var t = R(1, 5), o = R(11, 14); return { kind: 'pad', n: t * 10 + o, max: 2, say: 'How many figs? Make a tray first.', show: TR(t, o), short: t + ' trays ' + o, why: '10 loose figs make one more tray. ' + (t + 1) + ' tens and ' + (o - 10) + ' ones make <b>' + (t * 10 + o) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: read trays and figs', n: 4, gen: function (k) { return [I.read, I.tensIn, I.read, I.read][k](); } },
    { name: 'Level 2: pack the number', n: 4, gen: function (k) { return [I.build, I.pick, I.build, I.tensIn][k](); } },
    { name: 'Level 3: just numbers', n: 4, gen: function (k) { return [I.num, I.pick, I.trade, I.num][k](); } }
  ];
  var checkSet = function () { return [I.build(), I.read(), I.tensIn(), I.pick(), I.num(), I.read()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s figs', run: function (sc) {
    PV.show(sc, STAGE.say('Figs from <em>Zeidy\'s tree</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Eli picks lots of figs.</p><p>Zeidy puts 10 in each tray.</p><p>The rest stay loose.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zeidy\'s figs', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 34, max: 2, say: '3 trays and 4 figs. How many?', show: TR(3, 4), short: '3 trays 4', why: '10, 20, 30, then 31, 32, 33, <b>34</b>.', pay: '34 figs!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 50, max: 3, say: 'Warm-up! Count by tens.', show: TR(5), short: '5 trays', why: '10, 20, 30, 40, <b>50</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 14, max: 2, say: 'Warm-up! How many? Count on from 10.', show: G1M.frames(10, 4), short: '10 and 4', why: '10 and 4 more make <b>14</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: tens, then ones', run: function (sc) {
    G4.worked(sc, 'Count <em>tens</em>, then <em>ones</em>.', [TR(3, 4), TR(3, 4, { lab: 3 }), TR(3, 4, { lab: 3 }) + BG('34')],
      ['Trays first. They are tens.', '10, 20, 30.', 'Then the loose figs: 31, 32, 33, 34.'], 'Count the tens, then the ones.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: what the digits say', run: function (sc) {
    G4.worked(sc, 'Read the <em>digits</em>.', [TR(3, 4) + BG('34'), TR(3, 4) + BG(red(3) + '4'), TR(3, 4) + BG('3' + blue(4))],
      ['34 has two digits.', 'The 3 tells the trays: 3 tens.', 'The 4 tells the loose figs: 4 ones.'], '34 is 3 tens and 4 ones.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: 10 ones make a ten', run: function (sc) {
    G4.worked(sc, '10 ones make a <em>ten</em>.', [TR(2, 12), TR(3, 2) + BG('32')],
      ['12 loose figs! Too many.', 'Put 10 in a new tray. Now 3 tens and 2 ones: 32.'], 'Ten loose figs make one more tray.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['2 trays, then 5 figs.', false];
    var it = build(25, 'Make <em>25</em> with trays and figs.'); it.pay = '2 tens and 5 ones!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Tens come first.', true];
    PV.ask(sc, { kind: 'who', say: 'How many figs? Who\'s right?', show: TR(4, 6),
      opts: [{ name: 'Dovid', say: '64', pic: PIC.dovid }, { name: 'Eli', say: '46', pic: PIC.eli }, { name: 'Avi', say: '10', pic: PIC.avi }], right: 1,
      why: '4 trays are 4 tens. 6 figs are 6 ones: <b>46</b>. Dovid turned it around. Avi added 4 and 6.', pay: 'Eli put the tens first!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tens digit, then ones digit.', true];
    PV.ask(sc, { kind: 'pad', n: 53, max: 2, say: 'Write the number.', show: BG('5 tens and 3 ones = ?'), short: '5t 3o', why: tWhy(5, 3) }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The first digit is the tens.', true];
    PV.ask(sc, { kind: 'pick', say: 'How many tens are in 72?', show: BG(red(7) + blue(2)), opts: ['7', '2', '72'], right: 0, n: '7', short: 'tens in 72', why: '72 is <b>7</b> tens and 2 ones.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five fig orders: he packs each with trays and loose figs. Order 2 starts with 2 trays packed; order 3 starts with 12 loose figs,
     so he trades 10 of them for a tray (teach3); order 4 has no loose figs; order 5 has 1 ten */
  var ORD = [['Bubby wants 23 figs.', 23], ['Zeidy packed 2 trays. The shul wants 41.', 41, [0, 2, 0]], ['Abba has 1 tray, 12 figs. Pack 22.', 22, [0, 1, 12]], ['The school wants 50.', 50], ['Our neighbor wants 18.', 18]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Pack the figs', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five orders. Pack each one.'); window.__big = { ask: true }; STAGE.item();
    var it = build(o[1], 'Order ' + (oi + 1) + ': ' + o[0]); if (o[2]) it.start = o[2]; it.pay = Math.floor(o[1] / 10) + ' tens and ' + o[1] % 10 + ' ones!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Order ' + (oi + 1), slip: o[1] + ' figs' }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid packed 46 figs. What went wrong?', show: TR(6, 4) + G4.oopsShow(PIC.dovid, 'Dovid', '46 ?'),
      opts: ['He switched them.', 'Nothing. It is right.', 'He used too few.'], right: 0, n: 'switched',
      why: '6 trays and 4 figs is 64. 46 needs 4 trays and 6 figs.', pay: 'Tens first!' }, 'learn', function () {
      PV.ask(sc, build(46, 'Fix it. Make <em>46</em>.'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var t = R(3, 9), c = R(11, 19), a = R(2, 6);
    G4.mixed(sc, [
      { kind: 'pad', n: t * 10, max: 3, say: 'How many? Count by tens.', show: TR(t), short: t + ' trays', why: t + ' trays of 10 make <b>' + t * 10 + '</b>.' },
      G1M.count(c, 'How many? Count them.', 'A full frame is 10. Count on: <b>' + c + '</b>.'),
      G1M.add(a, R(1, 10 - a)),
      I.read()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can show <em>tens and ones</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Your fig orders', home: 'Make 23 with spoons: 2 piles of 10 and 3 more.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-tens2', skill: 'I can show a number with tens and ones.', builds: 'Level 1, Lesson 4: counting by tens', game: { game: 'yard', skill: 'MATH.PV.L02.01' }, grower: { label: 'Figs', slots: 40 }, screens: S }); });
})();
