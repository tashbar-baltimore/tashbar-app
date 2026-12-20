/* v2/app/g1-math/frev.js: Level 1 Math, the add and take away review (her book 1.4: "subtraction and addition review").
   I can pick a fast way to add or take away within 20. Builds on the Level 1 fact lessons: count back (cback), doubles (dbl),
   make a ten (ten), the missing number (miss), story problems (story).
   Story: Shmuli and Eli make a long paper chain for the sukkah. Every fact he solves is a new link.
   The one new idea taught: look at the numbers first, then pick the fast way:
     adding 1, 2 or 3 -> count on; the same or next-door numbers -> use a double; an 8 or a 9 -> make a ten;
     taking away 1, 2 or 3 -> count back; taking away more -> think addition (13 − 8: 8 + ? = 13).
   Kinds: pick (which fast way?), pad (solve), nline (count on, count back), who, pick (fact family).
   The mistake taught head-on: in make a ten, the 1 he gives to the 9 comes out of the other number (9 + 5 is 10 + 4, not 10 + 5).
   Big moment: five links of the chain, five different ways. Game half: The Sky Bridges, all the Level 1 fact bridges. */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g1-sukkah-p1.webp', alt: 'Shmuli and Eli hold up a long green and red paper chain at a kitchen table with scissors and paper scraps, while Hop peeks out of a box',
    cover: '/pics/g1-sukkah-p2.webp', coverAlt: 'Shmuli stands on a step stool and hangs the paper chain across the sukkah while Eli holds the other end',
    end: '/pics/g1-sukkah-p7.webp', endAlt: 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah with challah, chicken and salads on the table',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var WAYS = { on: 'Count on', back: 'Count back', dbl: 'Use a double', ten: 'Make a ten', think: 'Think addition' };
  var PLUS = ['on', 'dbl', 'ten'], MINUS = ['back', 'think'];
  /* one fact of each kind; the numbers are chosen so only one fast way fits */
  var fact = function (w) {
    if (w === 'on') { var a = R(4, 7), b = R(1, 3); if (b >= a - 1) b = 1; if (a + b === 10) b = 2;   /* never 7 + 3: make a ten would fit too (review K1M-E) */
      return { op: '+', a: a, b: b, n: a + b }; }
    if (w === 'dbl') { var d = R(4, 7), nb = d === 7 ? 0 : R(0, 1);   /* never 3 + 3 or 3 + 4: adding 3 is count on too (review K1M-D) */   /* never 7 + 8: an 8 means make a ten */ return { op: '+', a: d, b: d + nb, n: d + d + nb }; }
    if (w === 'ten') { var t = R(0, 1) ? 9 : 8, c = t === 9 ? R(4, 7) : R(4, 6);   /* + 3 would be count on; 8 + 7 a near double */ return { op: '+', a: t, b: c, n: t + c }; }
    if (w === 'back') { var e = R(8, 15), k = R(1, 3); return { op: '−', a: e, b: k, n: e - k }; }
    var g = R(6, 9), h = R(2, 8); if (g + h > 18) h = 18 - g; if (h === g) h = g - 1;   /* never 12 − 6 = 6: in the oops Eli would be right (review K1M-D) */ return { op: '−', a: g + h, b: g, n: h };   /* think addition: take away 6 to 9 */
  };
  var txt = function (f) { return f.a + ' ' + f.op + ' ' + f.b; };
  var WHY = {
    on: function (f) { return 'Add ' + f.b + '? Count on from ' + f.a + ': <b>' + f.n + '</b>.'; },
    dbl: function (f) { return f.a === f.b ? f.a + ' + ' + f.a + ' is a double: <b>' + f.n + '</b>.' : f.a + ' + ' + f.a + ' is ' + (2 * f.a) + '. One more: <b>' + f.n + '</b>.'; },
    ten: function (f) { var g = 10 - f.a; return f.a + ' needs ' + g + ' to make 10. ' + f.b + ' is ' + g + ' and ' + (f.b - g) + '. 10 + ' + (f.b - g) + ' = <b>' + f.n + '</b>.'; },
    back: function (f) { return 'Take ' + f.b + '? Count back from ' + f.a + ': <b>' + f.n + '</b>.'; },
    think: function (f) { return f.b + ' + ? = ' + f.a + '. ' + f.b + ' + ' + f.n + ' = ' + f.a + '. So <b>' + f.n + '</b>.'; }
  };
  /* which fast way? the wrong ways never fit these numbers: one from the other sign, one that does not fit */
  var way = function (w) { w = w || [].concat(PLUS, MINUS)[R(0, 4)]; var f = fact(w), plus = PLUS.indexOf(w) >= 0;
    var same = (plus ? PLUS : MINUS).filter(function (x) { return x !== w; }), other = plus ? MINUS : PLUS;
    /* adding: the other two adding ways (neither fits these numbers), so the sign alone gives nothing away;
       count back: think addition fits too, so the wrong ways are adding ways; think addition: count back (more than 3) and one adding way */
    var wrong = plus ? same.slice() : w === 'think' ? ['back', other[R(0, 2)]] : [other[R(0, 2)], other[R(0, 2)]];
    if (w === 'back') { while (wrong[1] === wrong[0]) wrong[1] = other[R(0, 2)]; }
    return { kind: 'pick', say: 'Look at the numbers. Which fast way?', show: BG(txt(f)), opts: [WAYS[w], WAYS[wrong[0]], WAYS[wrong[1]]], right: 0, n: WAYS[w],
      short: 'way ' + txt(f), why: WAYS[w] + '. ' + WHY[w](f) }; };
  var solve = function (w, say) { w = w || [].concat(PLUS, MINUS)[R(0, 4)]; var f = fact(w);
    return { kind: 'pad', n: f.n, max: 2, say: say || 'Pick a fast way. Solve it.', show: BG(txt(f) + ' = ?'), short: txt(f), why: WHY[w](f) }; };
  var hopOn = function () { var f = fact('on'); return { kind: 'nline', from: f.a, by: f.b, max: 20, say: 'Count on. Start at ' + f.a + '. Hop ' + f.b + '.', short: txt(f) + ' hop', why: WHY.on(f) }; };
  var hopBack = function () { var f = fact('back'); return { kind: 'nline', from: f.a, by: -f.b, max: 20, say: 'Count back. Start at ' + f.a + '. Hop back ' + f.b + '.', short: txt(f) + ' hop', why: WHY.back(f) }; };
  var miss = function () { var f = fact('think'); return { kind: 'pad', n: f.n, max: 2, say: 'What number is missing?', show: BG(f.b + ' + ? = ' + f.a), short: f.b + ' + ? = ' + f.a, why: f.b + ' + ' + f.n + ' = ' + f.a + '. The missing number is <b>' + f.n + '</b>.' }; };
  /* fact family: three numbers, four facts; the wrong ones swap the numbers so they are not true */
  var fam = function () { var a = R(3, 9), b = R(3, 9); if (a === b) b = a === 9 ? 8 : a + 1; var c = a + b;
    var opts = [c + ' − ' + b + ' = ' + a, c + ' − ' + a + ' = ' + a, b + ' − ' + a + ' = ' + c];   /* c − a is b, never a (a and b differ) */
    return { kind: 'pick', say: 'Which fact is in the same family?', show: BG(a + ' + ' + b + ' = ' + c), opts: opts, right: 0, n: opts[0], short: 'family ' + a + ', ' + b + ', ' + c,
      why: a + ', ' + b + ' and ' + c + ' make a family. ' + c + ' − ' + b + ' = <b>' + a + '</b>.' }; };
  /* a story: he decides + or − from the words, then solves */
  var story = function () { var put = R(0, 1) === 1, a = R(7, 12), b = R(3, 6);
    return put ? { kind: 'pad', n: a + b, max: 2, say: 'Eli has ' + a + ' links. He makes ' + b + ' more. How many now?', show: BG(a + ' links, ' + b + ' more'), short: 'story ' + a + ' + ' + b, why: 'More links: add. ' + a + ' + ' + b + ' = <b>' + (a + b) + '</b>.' }
      : { kind: 'pad', n: a + 5 - b, max: 2, say: 'Shmuli has ' + (a + 5) + ' links. ' + b + ' rip. How many are left?', show: BG((a + 5) + ' links, ' + b + ' rip'), short: 'story ' + (a + 5) + ' − ' + b, why: 'Some rip: take away. ' + (a + 5) + ' − ' + b + ' = <b>' + (a + 5 - b) + '</b>.' }; };
  var I = { w: function () { return way(); }, s: function () { return solve(); }, on: hopOn, bk: hopBack, m: miss, f: fam, st: story,
    st10: function () { return solve('ten'); }, sth: function () { return solve('think'); }, sdb: function () { return solve('dbl'); } };
  var LEVELS = [
    { name: 'Level 1: which fast way?', n: 4, gen: function (k) { return [I.w, I.on, I.w, I.bk][k](); } },
    { name: 'Level 2: solve it the fast way', n: 4, gen: function (k) { return [I.st10, I.sdb, I.m, I.sth][k](); } },
    { name: 'Level 3: families and stories', n: 4, gen: function (k) { return [I.f, I.st, I.s, I.st][k](); } }
  ];
  var checkSet = function () { return [I.w(), I.st10(), I.sth(), I.f(), I.st(), I.sdb()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The paper chain', run: function (sc) {
    PV.show(sc, STAGE.say('A long <em>paper chain</em> for the sukkah!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Every fact is a new link.</p><p>Fast ways make it fast.</p></div></div>' + '<div class="hpoint"><span>The point</span>' + BG('Look first. Then pick the way.') + '</div>');
    PV.next('Let\'s look');
  } });
  /* review of the fact lessons: make a ten, count back */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var it = solve('ten', 'Warm-up! Make a ten first.'); it.pay = 'A new link!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) { PV.ask(sc, hopBack(), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: adding', run: function (sc) {
    G4.worked(sc, 'Adding? <em>Look</em> at the numbers.', [BG('6 + 2'), BG('7 + 7'), BG('9 + 4')],
      ['6 + 2: add 2. Count on: 7, 8.', '7 + 7: a double! 14.', '9 + 4: make a ten. 10 + 3 = 13.'], 'Small add: count on. Same numbers: double. A 9 or 8: make a ten.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: taking away', run: function (sc) {
    G4.worked(sc, 'Taking away? <em>How many</em> go?', [BG('12 − 2'), BG('13 − 8'), BG('8 + 5 = 13')],
      ['12 − 2: take 2. Count back: 11, 10.', '13 − 8: 8 is a lot. Think addition.', '8 + 5 = 13. So 13 − 8 = 5.'], 'Take 1, 2 or 3: count back. Take more: think addition.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: check it', run: function (sc) {
    G4.worked(sc, 'Then <em>check</em> with the family.', [BG('5 + 8 = 13'), BG('13 − 8 = 5'), BG('13 − 5 = 8')],
      ['5, 8 and 13 are a family.', 'Take away 8: 5 is left.', 'Take away 5: 8 is left.'], 'One family, four facts.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is there an 8 or a 9?', false]; PV.ask(sc, way('ten'), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['8 needs 2 to make 10.', true];
    PV.ask(sc, { kind: 'who', say: '8 + 6. Who\'s right?', show: BG('8 + 6'),
      opts: [{ name: 'Eli', say: '16. 10 and 6.', pic: PIC.eli }, { name: 'Dovid', say: '14. 10 and 4.', pic: PIC.dovid }, { name: 'Avi', say: '13.', pic: PIC.avi }], right: 1,
      why: '8 takes 2 from the 6. 4 are left. 10 + 4 = 14. Eli forgot to take the 2 out.', pay: 'Dovid made a ten!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Taking away a lot? Think addition.', true]; PV.ask(sc, miss(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same numbers, or next-door numbers?', true]; PV.ask(sc, solve('dbl'), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var BIG = [function () { var it = hopOn(); it.say = 'Link 1: ' + it.say; it.pay = 'Counted on!'; return it; },
    function () { var it = solve('dbl'); it.say = 'Link 2: use a double.'; it.pay = 'A double!'; return it; },
    function () { var it = solve('ten'); it.say = 'Link 3: make a ten.'; it.pay = 'A ten!'; return it; },
    function () { var it = hopBack(); it.say = 'Link 4: ' + it.say; it.pay = 'Counted back!'; return it; },
    function () { var it = solve('think'); it.say = 'Link 5: think addition.'; it.pay = 'The chain is long!'; return it; }], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five links', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Make five links. Five fast ways.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Link ' + (bi + 1), slip: String(it.n) }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  /* What went wrong? make a ten without taking the part out, or the take-away answer is the number taken, at random */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var tn = R(0, 1) === 1, b = R(3, 7), f = fact('think');
    PV.ask(sc, { kind: 'pick', say: tn ? 'Eli says 9 + ' + b + ' = ' + (10 + b) + '. What went wrong?' : 'Eli says ' + f.a + ' − ' + f.b + ' = ' + f.b + '. What went wrong?',
      show: (tn ? BG('9 + ' + b) : BG(f.a + ' − ' + f.b)) + G4.oopsShow(PIC.eli, 'Eli', (tn ? 10 + b : f.b) + '!'),
      opts: tn ? ['He gave 1 to the 9 but kept all ' + b + '.', 'He should count back.', 'Nothing. It is right.'] : ['He wrote down the number he took away.', 'He should add the numbers.', 'Nothing. It is right.'], right: 0,   /* decoys fit each case (review K1M-E) */ n: tn ? 'kept all' : 'took away',
      why: tn ? '9 takes 1 from the ' + b + '. ' + (b - 1) + ' are left. 10 + ' + (b - 1) + ' = <b>' + (9 + b) + '</b>.' : f.b + ' + ' + f.n + ' = ' + f.a + '. So ' + f.a + ' − ' + f.b + ' = <b>' + f.n + '</b>.',
      pay: tn ? 'Take the 1 out!' : 'Think addition!' }, 'learn', function () {
      PV.ask(sc, tn ? solve('ten') : solve('think'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var t = R(2, 8), o = R(1, 9);
    G4.mixed(sc, [
      { kind: 'pad', n: t * 10 + o, max: 2, say: 'How many? ' + t + ' tens and ' + o + ' ones.', show: BG(t + ' tens, ' + o + ' ones'), short: t + ' tens ' + o + ' ones', why: t + ' tens is ' + (t * 10) + '. ' + (t * 10) + ' + ' + o + ' = <b>' + (t * 10 + o) + '</b>.' },
      { kind: 'pad', n: t * 10 + 10, max: 3, say: 'What is 10 more than ' + (t * 10) + '?', show: BG(t * 10 + ' + 10 = ?'), short: '10 more ' + t * 10, why: 'One more ten: <b>' + (t * 10 + 10) + '</b>.' },
      I.on(),
      I.w()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can pick a <em>fast way</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The paper chain', home: 'At supper, ask: what is 8 + 5? Tell the fast way.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-frev', skill: 'I can pick a fast way to add or take away within 20.', builds: 'Level 1 facts: count back, doubles, make a ten, the missing number', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.06', lv: 'C1,A2,A3,A5,A7,S2' }, grower: { label: 'Chain links', slots: 40 }, screens: S }); });
})();
