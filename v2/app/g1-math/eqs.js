/* v2/app/g1-math/eqs.js: Level 1 Math, Lesson 19: the equal sign means "the same as" (MATH.OPS.L02.08 balance scale: true or false; the Grade 2 practice-book order: fact families and number sentences, before 2-digit adding).
   I can tell if both sides are the same. Builds on Lesson 16 (compare with >, < and =) and Lesson 14 (find the missing number).
   Story: Zeidy's truck; the sacks on the left side and the right side must be the same, or the truck tips.
   Models: ten frames for each side (G1M.frames), the sign between two sums (sign kind with la/lb labels), counters to fill the light side (tenf miss).
   The mistake taught head-on: reading = as "write the answer here" (4 + 5 = 9 + 3 is not true; 10 = 4 + 6 is true).
   Big moment: five truck loads, he puts sacks on the light side. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, FR = G1M.frames;
  var PIC = { scene: '/pics/g1-pita2-p4.webp', alt: 'Shmuli and Eli look over the side of a blue truck at Hop sitting on a sack, with Pita peeking over the roof',
    cover: '/pics/g1-pita2-p3.webp', coverAlt: 'Shmuli and Eli lean in to look into a brick shed full of tools, where Hop peeks out from a flower pot',
    end: '/pics/g1-pita2-p7.webp', endAlt: 'Shmuli and Eli jump back in surprise as Pita runs off past them with a happy face, and Hop bounds after him',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var SG = function (x, y) { return x > y ? '>' : x < y ? '<' : '='; }, ESC = { '<': '&lt;', '>': '&gt;', '=': '=' };
  /* two sums; a third of the time the same */
  var two = function () { var t = R(5, 10), a = R(1, t - 1), u = R(0, 2) ? (R(0, 1) ? t + 1 : t - 1) : t, c = R(1, Math.min(9, u - 1));
    if (c === a) c = a === 1 ? 2 : a - 1; return [a, t - a, c, u - c]; };
  /* a pair of sums that are the same (eq) or not (ne), so every choice is the answer in practice and in the check (MISTAKES 47) */
  var pair = function (eq) { var q; do { q = two(); } while ((q[0] + q[1] === q[2] + q[3]) !== eq); return q; };
  var sgn = function (q) { q = q || two(); var x = q[0] + q[1], y = q[2] + q[3], g = SG(x, y);
    return { kind: 'sign', a: x, b: y, la: q[0] + ' + ' + q[1], lb: q[2] + ' + ' + q[3], n: g, say: 'Work out each side. Tap the sign.', short: q[0] + ' + ' + q[1] + ' ? ' + q[2] + ' + ' + q[3],
      why: q[0] + ' + ' + q[1] + ' is ' + x + '. ' + q[2] + ' + ' + q[3] + ' is ' + y + '. <b>' + ESC[g] + '</b>.' }; };
  var TF = ['True: both the same.', 'False: left is more.', 'False: right is more.'];   /* even lengths (MISTAKES 7c) */
  var tf = function (q) { q = q || two(); var x = q[0] + q[1], y = q[2] + q[3], k = x === y ? 0 : x > y ? 1 : 2, s = q[0] + ' + ' + q[1] + ' = ' + q[2] + ' + ' + q[3];
    return G4.shuf({ kind: 'pick', say: 'Is it true?', show: BG(s), opts: TF.slice(), right: k, n: TF[k], short: 'true? ' + s,
      why: q[0] + ' + ' + q[1] + ' is ' + x + '. ' + q[2] + ' + ' + q[3] + ' is ' + y + '. <b>' + TF[k] + '</b>' }); };
  /* what number makes it true? a + b = c + ?  (or the total alone on the left) */
  var bal = function (lone) { var t = R(5, 10), a = R(1, t - 1), c = R(1, t - 1), s = lone ? t + ' = ' + c + ' + ?' : a + ' + ' + (t - a) + ' = ' + c + ' + ?';
    return { kind: 'pad', n: t - c, max: 2, say: 'What number makes it true?', show: BG(s), short: s,
      why: (lone ? 'The left side is ' + t + '.' : a + ' + ' + (t - a) + ' is ' + t + '.') + ' ' + c + ' and <b>' + (t - c) + '</b> more make ' + t + '.' }; };
  /* the light side of the truck: put sacks until both sides are the same */
  var load = function (a, b, c, say) { var t = a + b;
    return { kind: 'tenf', op: '+', miss: true, a: c, b: t - c, n: t - c, say: say || 'Put sacks on the right to make ' + t + '.', qsay: 'How many sacks did you put?', cue: a + ' + ' + b + ' = ' + c + ' + ?', short: a + ' + ' + b + ' = ' + c + ' + ?',
      why: 'The left side is ' + a + ' + ' + b + ' = ' + t + '. ' + c + ' and <b>' + (t - c) + '</b> more make ' + t + '.' }; };
  var I = { s: function () { return sgn(); }, t: function () { return tf(); }, tT: function () { return tf(pair(true)); }, tL: function () { var q = pair(false); return tf(q[0] + q[1] > q[2] + q[3] ? q : [q[2], q[3], q[0], q[1]]); }, tR: function () { var q = pair(false); return tf(q[0] + q[1] < q[2] + q[3] ? q : [q[2], q[3], q[0], q[1]]); }, b: function () { return bal(false); }, l: function () { return bal(true); } };
  var LEVELS = [
    { name: 'Level 1: work out each side', n: 4, gen: function (k) { return [I.s, I.t, I.s, I.t][k](); }   /* true, left or right more at random (MISTAKES 3d) */ },
    { name: 'Level 2: make it true', n: 4, gen: function (k) { return [I.b, I.s, I.l, I.b][k](); } },
    { name: 'Level 3: mixed', n: 4, gen: function (k) { return [I.t, I.l, I.s, I.b][k](); } }
  ];
  var checkSet = function () { var tt = [I.tT, I.tL, I.tR].sort(function () { return Math.random() - .5; }); return [tt[0](), I.s(), I.b(), tt[1](), I.l(), tt[2]()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s truck', run: function (sc) {
    PV.show(sc, STAGE.say('Load the <em>truck</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Zeidy\'s truck has two sides.</p><p>Each side gets sacks.</p><p>Not the same? The truck tips!</p></div></div>' +
      '<div class="hpoint"><span>The point</span>The = sign means both sides are the same.</div>');
    PV.next('Let\'s load');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zeidy\'s truck', run: function (sc) {
    var it = load(4, 3, 5, 'Make the right side match the left.'); it.pay = '4 + 3 = 5 + 2. The same!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 9, max: 2, say: 'Warm-up! What is 6 + 3?', show: BG('6 + 3 = ?'), short: '6 + 3', why: '6 and 3 more make <b>9</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'sign', a: 8, b: 6, n: '>', say: 'Warm-up! Tap the right sign.', short: '8 ? 6', why: '8 is more than 6. <b>8 &gt; 6</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the same as', run: function (sc) {
    G4.worked(sc, '= means <em>the same as</em>.', [FR(5, 5) + BG('5 + 5'), FR(10, 0) + BG('10'), BG('5 + 5 = 10') + BG('10 = 5 + 5')],
      ['5 + 5 is 10 sacks.', '10 is 10 sacks too.', 'Both sides are the same. Both ways are true.'], 'The = sign means both sides are the same.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: two sums', run: function (sc) {
    G4.worked(sc, 'Check <em>7 + 3 = 6 + 4</em>.', [BG('7 + 3 = 6 + 4'), FR(7, 3) + BG('7 + 3 is 10'), FR(6, 4) + BG('6 + 4 is 10')],
      ['Work out each side.', 'The left side is 10.', 'The right side is 10. True!'], 'Work out each side. Same? Then it is true.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: not the same', run: function (sc) {
    G4.worked(sc, 'Check <em>8 + 1 = 4 + 4</em>.', [FR(8, 1) + BG('8 + 1 is 9'), FR(4, 4) + BG('4 + 4 is 8'), BG('8 + 1 &gt; 4 + 4')],
      ['The left side is 9.', 'The right side is 8.', 'Not the same. Not true. 9 is more.'], 'Not the same? Use > or <, not =.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find what each side makes. Then compare the two numbers.', false];
    var it = sgn([6, 2, 4, 4]); it.pay = '8 and 8. The same!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['= means the same as.', true];
    PV.ask(sc, { kind: 'who', say: 'Is 10 = 4 + 6 true? Who\'s right?', show: BG('10 = 4 + 6'),
      opts: [{ name: 'Avi', say: 'No. 4 + 6 is 11.', pic: PIC.avi }, { name: 'Dovid', say: 'No. The answer goes last.', pic: PIC.dovid }, { name: 'Eli', say: 'Yes. Both sides are 10.', pic: PIC.eli }], right: 2,
      why: '4 + 6 is 10. Both sides are 10, so it is <b>true</b>. The answer can be on either side. Avi added wrong.', pay: 'Eli is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['5 + 3 is 8. 4 and what make 8?', true];
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, say: 'What number makes it true?', show: BG('5 + 3 = 4 + ?'), short: '5 + 3 = 4 + ?', why: '5 + 3 is 8. 4 and <b>4</b> more make 8.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['2 + 7 is 9. 5 + 5 is 10.', true]; PV.ask(sc, tf([2, 7, 5, 5]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five truck loads: put sacks on the light side */
  var ORD = [[3, 4, 5], [6, 2, 3], [5, 5, 7], [2, 6, 1], [4, 5, 6]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Truck loads', run: function bigRun(sc) {
    var o = ORD[oi], t = o[0] + o[1], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five loads. Make both sides the same.'); window.__big = { ask: true }; STAGE.item();
    var it = load(o[0], o[1], o[2], 'Load ' + (oi + 1) + ': make the right side match.');
    it.pay = o[0] + ' + ' + o[1] + ' = ' + o[2] + ' + ' + (t - o[2]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Load ' + (oi + 1), slip: o[0] + ' + ' + o[1] + ' = ' + o[2] + ' + ' + (t - o[2]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '4 + 5 = 9 + 3'),
      opts: ['The sides are not the same.', 'Nothing. It is right.', 'He should have added 4 and 6.'], right: 0, n: 'not the same',
      why: '4 + 5 is 9. 9 + 3 is 12. 9 and 12 are not the same.', pay: 'Both sides must match!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Fix it. What number makes it true?', show: BG('4 + 5 = ? + 3'), short: '4 + 5 = ? + 3', why: '4 + 5 is 9. <b>6</b> and 3 make 9.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var x = R(2, 8) * 10 + R(1, 9), t = R(2, 4), y = R(t + 1, 9) * 10 + R(1, 9), a = R(4, 9), b = R(2, 9);
    G4.mixed(sc, [
      { kind: 'pad', n: y - t * 10, max: 2, say: 'Take away tens. How many are left?', show: BG(y + ' − ' + t * 10 + ' = ?'), short: y + ' − ' + t * 10, why: 'Take away ' + t + ' tens. The ' + (y % 10) + ' ones stay: <b>' + (y - t * 10) + '</b>.' },
      { kind: 'hchart', mode: 'seq', max: 100, shown: [x], j: 10, need: 1, n: x + 10, line: 'Go one row down.', say: 'Tap 10 more than ' + x + '.', short: '10 more ' + x, why: 'One row down: the tens go up by 1. <b>' + (x + 10) + '</b>.' },
      { kind: 'pad', n: b, max: 2, say: 'What is the missing number?', show: BG(a + ' + ? = ' + (a + b)), short: a + ' + ? = ' + (a + b), why: a + ' and <b>' + b + '</b> more make ' + (a + b) + '.' },
      I.s()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can check if <em>both sides</em> match!', pic: PIC.end, alt: PIC.endAlt, title: 'Zeidy\'s truck', home: 'Is 6 + 4 = 5 + 5 true? Is 7 + 2 = 9 + 1?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-eqs', skill: 'I can check if both sides match.', builds: 'Level 1, Lesson 16: compare with >, < and =', grower: { label: 'Sacks', slots: 40 }, screens: S }); });
})();
