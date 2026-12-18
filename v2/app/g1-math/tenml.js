/* v2/app/g1-math/tenml.js: Level 1 Math, Lesson 17: 10 more and 10 less (MATH.PV.L02.03; the Grade 2 practice-book order: tens and ones, then "10 more, 10 less" on the hundred chart).
   I can find 10 more and 10 less. Builds on Lesson 16 (compare numbers) and Lesson 6 (tens and ones).
   Story: Zeidy's bell race; the path is a hundred chart of stones, a big jump is one row down (10 more) or one row up (10 less).
   Hundred chart (hchart, mode 'seq', j = 10 or -10): he taps where the jump lands. The mistake taught head-on: 10 more is not 1 more (the ones stay, the tens change).
   Big moment: five jumps of the race. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g1-ding-p2.webp', alt: 'Shmuli and Eli race happily toward the swinging bell on its post',
    cover: '/pics/g1-ding-p5.webp', coverAlt: 'Shmuli and Eli run and run toward the swinging bell',
    end: '/pics/g1-ding-p7.webp', endAlt: 'Eli points and laughs as Pita pulls the bell rope with his teeth, making the bell ring',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* three rows of the chart around n, to look at: n blue, the mark gold */
  var CH = function (n, mark) { var top = Math.floor((Math.min(n, mark == null ? n : mark) - 1) / 10) * 10, rows = 3, h = '';
    if (top + rows * 10 > 100) top = 70;
    for (var v = top + 1; v <= top + rows * 10; v++) h += '<span class="hcc' + (v === n ? ' shown' : v === mark ? ' on' : '') + '" style="display:grid;place-items:center">' + v + '</span>';
    return '<div class="hchart" style="max-width:440px">' + h + '</div>'; };
  var whyM = function (n) { return '10 more is one row down. The tens go up by 1, the ones stay: <b>' + (n + 10) + '</b>.'; };
  var whyL = function (n) { return '10 less is one row up. The tens go down by 1, the ones stay: <b>' + (n - 10) + '</b>.'; };
  var chart = function (n, j, say) { return { kind: 'hchart', mode: 'seq', max: 100, shown: [n], j: j, need: 1, n: n + j, line: j > 0 ? 'Go one row down.' : 'Go one row up.', say: say || 'Tap 10 ' + (j > 0 ? 'more' : 'less') + ' than ' + n + '.', short: (j > 0 ? '10 more ' : '10 less ') + n, why: j > 0 ? whyM(n) : whyL(n) }; };
  var pad = function (n, j) { return { kind: 'pad', n: n + j, max: 3, say: 'What is 10 ' + (j > 0 ? 'more' : 'less') + ' than ' + n + '?', show: BG(n + (j > 0 ? ' + 10' : ' − 10') + ' = ?'), short: n + (j > 0 ? ' + 10' : ' − 10'), why: j > 0 ? whyM(n) : whyL(n) }; };
  /* which is 10 more / less? the right one, 1 more / less, and 10 the other way */
  var pick = function (n, j) { var opts = [n + j, n + (j > 0 ? 1 : -1), n - j].map(String);
    return G4.shuf({ kind: 'pick', say: 'Which is 10 ' + (j > 0 ? 'more' : 'less') + ' than ' + n + '?', show: BG(String(n)), opts: opts, right: 0, n: opts[0], short: 'which ' + (j > 0 ? 'more ' : 'less ') + n, why: j > 0 ? whyM(n) : whyL(n) }); };
  var nm = function () { return R(11, 89); };   /* 10 more and 10 less both on the chart */
  var I = {
    cM: function () { return chart(R(1, 89), 10); }, cL: function () { return chart(R(11, 99), -10); },
    pM: function () { return pad(R(1, 89), 10); }, pL: function () { return pad(R(11, 99), -10); },
    kM: function () { return pick(nm(), 10); }, kL: function () { return pick(nm(), -10); }
  };
  var LEVELS = [
    { name: 'Level 1: 10 more on the chart', n: 4, gen: function (k) { return [I.cM, I.cM, I.kM, I.cM][k](); } },
    { name: 'Level 2: 10 less on the chart', n: 4, gen: function (k) { return [I.cL, I.kL, I.cL, I.cM][k](); } },
    { name: 'Level 3: just numbers', n: 4, gen: function (k) { return [I.pM, I.pL, I.kL, I.pM][k](); } }
  ];
  var checkSet = function () { return [I.kM(), I.cM(), I.pL(), I.cL(), I.pM(), I.kL()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The bell race', run: function (sc) {
    PV.show(sc, STAGE.say('Race to Zeidy\'s <em>bell</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The path has 100 number stones.</p><p>A small step: 1 more.</p><p>A big jump: 10 more!</p></div></div>' + '<div class="hpoint"><span>The point</span>10 more changes the tens. The ones stay.</div>');
    PV.next('Let\'s race');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The bell race', run: function (sc) {
    var it = chart(24, 10, 'Eli is on 24. Jump 10 more.'); it.pay = '34! One row down.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'tno', t: 5, o: 3, n: 53, say: 'Warm-up! Fill in the tens and ones.', show: BG('53'), short: 'tens ones 53', why: '53 is <b>5 tens 3 ones</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 70, max: 2, say: 'Warm-up! What is 60 + 10?', show: BG('60 + 10 = ?'), short: '60 + 10', why: '6 tens and 1 more ten: <b>70</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: 10 more', run: function (sc) {
    G4.worked(sc, 'Find <em>10 more</em> than 24.', [CH(24) + BG('24'), CH(24, 34) + BG('34'), CH(24, 34) + BG('24 + 10 = 34')],
      ['Find 24 on the chart.', 'Go one row down: 34.', '2 tens became 3 tens. The 4 ones stay.'], '10 more: one row down. The tens go up by 1.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: 10 less', run: function (sc) {
    G4.worked(sc, 'Find <em>10 less</em> than 57.', [CH(57) + BG('57'), CH(57, 47) + BG('47'), CH(57, 47) + BG('57 − 10 = 47')],
      ['Find 57 on the chart.', 'Go one row up: 47.', '5 tens became 4 tens. The 7 ones stay.'], '10 less: one row up. The tens go down by 1.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: no chart', run: function (sc) {
    G4.worked(sc, 'No chart? Change the <em>tens</em>.', [BG('68 + 10'), BG('6 tens → 7 tens'), BG('68 + 10 = 78')],
      ['10 more than 68.', 'Change only the tens: 6 becomes 7.', 'The 8 stays: 78. Not 69!'], 'Change the tens digit. Keep the ones digit.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One row down.', false];
    var it = chart(41, 10); it.pay = '51!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Change the tens. Keep the 8.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 10 more than 38? Who\'s right?', show: BG('38 + 10'),
      opts: [{ name: 'Dovid', say: 'It is 48.', pic: PIC.dovid }, { name: 'Avi', say: 'It is 28.', pic: PIC.avi }, { name: 'Eli', say: 'It is 39.', pic: PIC.eli }], right: 0,
      why: '3 tens become 4 tens; the 8 stays: <b>48</b>. 39 is just 1 more. 28 is 10 less.', pay: 'Dovid jumped a whole row!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One row up.', true]; PV.ask(sc, chart(65, -10), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['7 tens become 6 tens.', true]; PV.ask(sc, pad(72, -10), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the race: five jumps */
  var ORD = [[13, 10, 'Jump 1: Shmuli is on 13. 10 more!'], [46, 10, 'Jump 2: Eli is on 46. 10 more!'], [82, -10, 'Jump 3: Oops, back! 82, 10 less.'], [59, 10, 'Jump 4: Shmuli is on 59. 10 more!'], [90, 10, 'Jump 5: Eli is on 90. 10 more, the bell!']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The race', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five big jumps to the bell.'); window.__big = { ask: true }; STAGE.item();
    var it = chart(o[0], o[1], o[2]); it.pay = o[0] + (o[1] > 0 ? ' + 10 = ' : ' − 10 = ') + (o[0] + o[1]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Jump ' + (oi + 1), slip: o[0] + (o[1] > 0 ? ' + 10 = ' : ' − 10 = ') + (o[0] + o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '56 + 10 = 57'),
      opts: ['He added 1, not 10.', 'Nothing. It is right.', 'He went 10 less.'], right: 0, n: '1 not 10',
      why: '57 is 1 more. 10 more changes the tens: 66.', pay: 'Change the tens!' }, 'learn', function () {
      PV.ask(sc, chart(56, 10, 'Fix it. Tap 10 more than 56.'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(5, 9), b = R(2, 18 - a), x = R(2, 8) * 10 + R(5, 9), y = (Math.floor(x / 10) + 1) * 10 + R(0, 4), p = R(1, 9), q = 10 - p, r = R(1, 8);
    G4.mixed(sc, [
      (function () { var sw = R(0, 1), l = sw ? y : x, r = sw ? x : y; return { kind: 'sign', a: l, b: r, n: sw ? '>' : '<', say: 'Tap the right sign.', short: l + ' ? ' + r, why: 'Look at the tens first: ' + Math.floor(l / 10) + ' tens and ' + Math.floor(r / 10) + ' tens. <b>' + l + (sw ? ' &gt; ' : ' &lt; ') + r + '</b>.' }; })(),
      { kind: 'pad', n: b, max: 2, say: 'What is the missing number?', show: BG(a + ' + ? = ' + (a + b)), short: a + ' + ? = ' + (a + b), why: a + ' and <b>' + b + '</b> more make ' + (a + b) + '.' },
      { kind: 'pad', n: 10 + r, max: 2, say: 'Find a ten first.', show: BG(p + ' + ' + r + ' + ' + q + ' = ?'), short: p + ' + ' + r + ' + ' + q, why: p + ' + ' + q + ' make 10. 10 + ' + r + ' = <b>' + (10 + r) + '</b>.' },
      I.cM()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can find <em>10 more</em> and <em>10 less</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The bell race', home: 'Say 10 more than 25, 45 and 65.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-tenml', skill: 'I can find 10 more and 10 less.', builds: 'Level 1, Lesson 16: compare numbers', game: { game: 'yard', skill: 'MATH.PV.L02.03' }, grower: { label: 'Jumps', slots: 40 }, screens: S }); });
})();
