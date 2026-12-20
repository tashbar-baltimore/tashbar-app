/* v2/app/g0-math/kreview.js: Level K Math, rung K-M23 (docs/v2-all/K1-MOVE.md): everything this year
   (the Level K review; game half K Numbers Graduation, /k-numbers/grad-mixed.html).
   I can use all my Level K math. Builds on: K-M22, sort then count (g0-math/sort), and every rung before it.
   Story: the end-of-year fair at the farm. Each booth is one thing he learned: count, numbers in order, more, parts of 5, teen numbers.
   The one new idea taught: first ask "What kind of job is this?" (count it, put it in order, compare it, find the part), then do it.
   Kinds: tenf (count; put the rest), nline (hop on), pad (before, after, 10 and some more), compare (the most), pick (which job is it?), who.
   The mistake taught head-on: a teen number is 10 and some more, so 13 is not 3. Big moment: five booths.
   Every line he must follow is spoken (a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g1-barn-cover.webp', alt: 'Shmuli, Eli, Abba and Zeidy peek over a fence at a red barn with a long table',
    cover: '/pics/g1-barn-p3.webp', coverAlt: 'Shmuli, Eli and Abba laugh and eat corn at a table on the farm',
    end: '/pics/g1-barn-p7.webp', endAlt: 'Shmuli gently pets a soft baby goat while Eli claps his hands',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var shuf = function (a) { return a.sort(function () { return Math.random() - .5; }); };
  var dots = function (n, c) { var h = ''; for (var i = 0; i < n; i++) h += '<i style="display:inline-block;width:24px;height:24px;border-radius:50%;margin:3px;background:' + (c || '#d8433a') + '"></i>'; return h; };
  /* the booths: each a job he learned this year */
  var count = function () { return G1M.count(R(4, 10), 'How many? Count them.'); };
  var rest = function () { var a = R(1, 4); var it = G1M.add(a, 5 - a, '5 in all. ' + a + (a === 1 ? ' is' : ' are') + ' in. Put the rest.', a + ' and <b>' + (5 - a) + '</b> make 5.');
    it.n = 5 - a; it.cue = ''; it.qsay = 'How many more make 5?'; it.miss = false; it.short = 'rest 5 ' + a; return it; };
  var hop = function () { var a = R(2, 7), k = R(1, 3); return { kind: 'nline', from: a, by: k, max: 10, say: 'Hop is on ' + a + '. Hop ' + k + '. Where does he land?', n: a + k, short: a + ' hop ' + k, why: 'Count on: <b>' + (a + k) + '</b>.' }; };
  var after = function () { var a = R(2, 9), back = R(0, 1) === 1;
    return back ? { kind: 'pad', n: a - 1, max: 2, say: 'What comes just before ' + a + '?', show: BG('?, ' + a), short: 'before ' + a, why: 'Count back one: <b>' + (a - 1) + '</b>.' }
      : { kind: 'pad', n: a + 1, max: 2, say: 'What comes just after ' + a + '?', show: BG(a + ', ?'), short: 'after ' + a, why: 'Count on one: <b>' + (a + 1) + '</b>.' }; };
  var most = function () { var v = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort(function (x, y) { return y - x; });
    return { kind: 'compare', say: 'Which number is the biggest?', opts: v, right: 0, n: String(v[0]), short: 'most of ' + v.join(', '), why: 'Count up. <b>' + v[0] + '</b> comes last, so it is the biggest.' }; };
  var teen = function () { var k = R(1, 9); return { kind: 'pad', n: 10 + k, max: 2, say: '10 and ' + k + ' more. How many?', show: '<div style="text-align:center">' + dots(10, '#1f6feb') + '<br>' + dots(k) + '</div>', short: '10 and ' + k, why: '10 and ' + k + ' is <b>' + (10 + k) + '</b>.' }; };
  /* which job is it? he names the kind of question before he does it */
  var JOBS = [['How many apples?', 'Count them.'], ['Which number is the biggest?', 'Compare them.'], ['What comes just after 6?', 'Count on one.']];
  var kind = function (j) { j = j == null ? R(0, 2) : j; var o = [JOBS[j][1]].concat(JOBS.filter(function (x, i) { return i !== j; }).map(function (x) { return x[1]; }));
    return { kind: 'pick', say: 'Listen. ' + JOBS[j][0] + ' What is the job?', show: BG(JOBS[j][0]), opts: o, right: 0, n: JOBS[j][1], short: 'job ' + j, why: '"' + JOBS[j][0] + '" Job: <b>' + JOBS[j][1] + '</b>' }; };
  var I = { c: count, r: rest, h: hop, a: after, m: most, t: teen, k: function () { return kind(); } };
  var LEVELS = [
    { name: 'Level 1', n: 3, gen: function (k) { return [I.c, I.a, I.r][k](); } },
    { name: 'Level 2', n: 3, gen: function (k) { return [I.h, I.m, I.k][k](); } },
    { name: 'Level 3', n: 2, gen: function (k) { return [I.t, I.r][k](); } }
  ];
  var checkSet = function () { return [I.c(), I.t(), I.a(), I.r(), I.m(), I.h()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The fair', run: function (sc) {
    PV.show(sc, STAGE.say('The end-of-year <em>fair</em>! Five booths.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>' + BG('Count. Order. More. Parts. Teens.') + '</p></div></div>' + '<div class="hpoint"><span>The point</span>' + BG('First find the job.') + '</div>');
    PV.next('Let\'s look');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'First booth', run: function (sc) {
    var it = G1M.count(7, 'How many apples? Count them.', 'Count each one once: <b>7</b>.'); it.pay = '7!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  /* review of K-M22 and K-M8 */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3, max: 1, say: 'Warm-up! How many in the red box?', show: '<div style="text-align:center;background:#f6e6c8;border:3px solid #e03a33;border-radius:12px;padding:8px;display:inline-block">' + dots(3) + '</div>', short: 'red box 3', why: 'Count the red box: <b>3</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) { PV.ask(sc, rest(), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: what is the job?', run: function (sc) {
    G4.worked(sc, 'First ask: <em>what is the job?</em>', [BG('How many?'), BG('Which is the biggest?'), BG('What comes after?')],
      ['How many? Count them.', 'Which is the biggest? Compare them.', 'What comes after? Count on one.'], 'The words tell the job.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: teen numbers', run: function (sc) {
    G4.worked(sc, 'A teen is <em>10 and some more</em>.', [dots(10, '#1f6feb'), dots(3), BG('10 and 3 is 13')],
      ['Ten blue dots.', 'Three more red dots.', '10 and 3 is 13.'], '13 is not 3. It has a 10 in it.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: check it', run: function (sc) {
    G4.worked(sc, 'Then <em>check</em> your answer.', [dots(4) + dots(1, '#ffc814'), BG('4 and 1 make 5'), BG('Count all: 5. Yes!')],
      ['4 red and 1 yellow.', '4 and 1 make 5.', 'Count them all to check.'], 'Count again to be sure.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Listen for the job.', false]; PV.ask(sc, kind(1), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['10 and 4 more.', true];
    PV.ask(sc, { kind: 'who', say: 'How many dots? Who\'s right?', show: '<div style="text-align:center">' + dots(10, '#1f6feb') + '<br>' + dots(4) + '</div>',
      opts: [{ name: 'Eli', say: '4.', pic: PIC.eli }, { name: 'Dovid', say: '14. 10 and 4.', pic: PIC.dovid }, { name: 'Avi', say: '10.', pic: PIC.avi }], right: 1,
      why: '10 and 4 is 14. Eli counted only the red. Avi counted only the blue.', pay: 'Dovid saw the 10!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count on from where he stands.', true]; PV.ask(sc, hop(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count all the dots.', true]; PV.ask(sc, teen(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var BIG = [function () { var it = count(); it.say = 'Booth 1: count them.'; it.pay = 'Counted!'; return it; },
    function () { var it = after(); it.say = 'Booth 2: ' + it.say; it.pay = 'In order!'; return it; },
    function () { var it = most(); it.say = 'Booth 3: which is the biggest?'; it.pay = 'The biggest!'; return it; },
    function () { var it = rest(); it.say = 'Booth 4: put the rest to 5.'; it.pay = '5!'; return it; },
    function () { var it = teen(); it.say = 'Booth 5: ' + it.say; it.pay = 'A teen number!'; return it; }], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five booths', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Visit all five booths.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Booth ' + (bi + 1), slip: String(it.n) }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  /* What went wrong? Eli reads a teen number as its ones, or counts one part only, at random */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var tn = R(0, 1) === 1, k = R(2, 8), a = R(1, 3);
    PV.ask(sc, { kind: 'pick', say: tn ? 'Eli says ' + k + '. What went wrong?' : 'Eli says ' + a + ' in all. What went wrong?',
      show: (tn ? '<div style="text-align:center">' + dots(10, '#1f6feb') + '<br>' + dots(k) + '</div>' : '<div style="text-align:center">' + dots(a) + dots(5 - a, '#ffc814') + '</div>') + G4.oopsShow(PIC.eli, 'Eli', (tn ? k : a) + '!'),
      opts: [tn ? 'He left out the ten.' : 'He counted only red.', 'He counted one dot two times.', 'Nothing. It is right.'], right: 0,   /* one right choice in each case (review K1M-C: in the teen case 'only red' was right too) */ n: tn ? 'left out 10' : 'one part',
      why: tn ? '10 and ' + k + ' is <b>' + (10 + k) + '</b>.' : a + ' and ' + (5 - a) + ' make <b>5</b>.', pay: tn ? 'Do not forget the 10!' : 'Count both parts!' }, 'learn', function () {
      PV.ask(sc, teen(), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'rank', nums: shuf([2, 5, 8]), sep: '<b>,</b>', say: 'Tap from <em>smallest</em> to <em>biggest</em>.', short: 'order', why: 'Count up: <b>2, 5, 8</b>.' },
      { kind: 'compare', say: 'Tap the number nine.', opts: [9].concat(shuf([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 2)), right: 0, n: '9', short: 'tap 9', why: 'Nine looks like this: <b>9</b>.' },
      I.h(),
      I.k()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can use all my <em>Level K</em> math!', pic: PIC.end, alt: PIC.endAlt, title: 'The fair', home: 'Count the plates on the Shabbos table. Then count the cups.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-kreview', skill: 'I can use all my Level K math.', builds: 'Level K, sort and count', grower: { label: 'Prizes', slots: 30 }, hear: true, screens: S }); });
})();
