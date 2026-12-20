/* v2/app/g1-math/frev.js: Level 1 Math, the add and take away review (her book 1.4: "subtraction and addition review").
   I can add and take away to 20. Builds on the Level 1 fact lessons: count back (cback), doubles (dbl),
   make a ten (ten), the missing number (miss), story problems (story).
   Story: Shmuli and Eli make a long paper chain for the sukkah. Every fact he solves is a new link.
   Plain words (HoS 2026-12-20): he is never asked to name a method. He does it with a picture: fills the ten frame
   (9 + 4: fill the top row, then the rest), hops on the number line (7 + 2, 12 − 2), puts a double (6 + 6), takes away
   counters, or counts up (13 − 8: start at 8, how many to 13?).
   Kinds: tenf (put or take counters), nline (hop), pad (solve, stories, the missing number), who.
   The mistake taught head-on: in make a ten, the 1 he gives to the 9 comes out of the other number (9 + 5 is 10 + 4, not 10 + 5).
   Big moment: five links of the chain: hop, put a double, fill the ten, hop back, take away. Game half: The Sky Bridges, all the Level 1 fact bridges. */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g1-sukkah-p1.webp', alt: 'Shmuli and Eli hold up a long green and red paper chain at a kitchen table with scissors and paper scraps, while Hop peeks out of a box',
    cover: '/pics/g1-sukkah-p2.webp', coverAlt: 'Shmuli stands on a step stool and hangs the paper chain across the sukkah while Eli holds the other end',
    end: '/pics/g1-sukkah-p7.webp', endAlt: 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah with challah, chicken and salads on the table',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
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
    on: function (f) { var h = []; for (var i = 1; i <= f.b; i++) h.push(f.a + i); return 'Start at ' + f.a + '. Hop ' + f.b + ': ' + h.join(', ') + '. <b>' + f.n + '</b>.'; },
    dbl: function (f) { return f.a === f.b ? f.a + ' and ' + f.a + ' make <b>' + f.n + '</b>.' : f.a + ' + ' + f.a + ' is ' + (2 * f.a) + '. One more: <b>' + f.n + '</b>.'; },
    ten: function (f) { var g = 10 - f.a; return f.a + ' needs ' + g + ' to make 10. ' + f.b + ' is ' + g + ' and ' + (f.b - g) + '. 10 + ' + (f.b - g) + ' = <b>' + f.n + '</b>.'; },
    back: function (f) { var h = []; for (var i = 1; i <= f.b; i++) h.push(f.a - i); return 'Start at ' + f.a + '. Hop back ' + f.b + ': ' + h.join(', ') + '. <b>' + f.n + '</b>.'; },
    think: function (f) { return f.b + ' and ' + f.n + ' make ' + f.a + '. So ' + f.a + ' − ' + f.b + ' = <b>' + f.n + '</b>.'; }
  };
  var solve = function (w, say) { w = w || [].concat(PLUS, MINUS)[R(0, 4)]; var f = fact(w);
    return { kind: 'pad', n: f.n, max: 2, say: say || 'Solve it.', show: BG(txt(f) + ' = ?'), short: txt(f), why: WHY[w](f) }; };
  var hopOn = function () { var f = fact('on'); return { kind: 'nline', from: f.a, by: f.b, max: 20, say: txt(f) + '. Start at ' + f.a + '. Hop ' + f.b + '.', short: txt(f) + ' hop', why: WHY.on(f) }; };
  var hopBack = function () { var f = fact('back'); return { kind: 'nline', from: f.a, by: -f.b, max: 20, say: txt(f) + '. Start at ' + f.a + '. Hop back ' + f.b + '.', short: txt(f) + ' hop', why: WHY.back(f) }; };
  var miss = function () { var f = fact('think'); return { kind: 'pad', n: f.n, max: 2, say: 'What number is missing?', show: BG(f.b + ' + ? = ' + f.a), short: f.b + ' + ? = ' + f.a, why: f.b + ' + ' + f.n + ' = ' + f.a + '. The missing number is <b>' + f.n + '</b>.' }; };
  /* THE PAPER CHAIN (HoS 2026-12-20: the scene is the lesson). The chain hangs across the sukkah. Adding: he taps the strips to put
     links on; the first ten turn gold, so he sees 10 and the rest. Taking away: he taps links off. Then he taps the number the chain
     makes. In the check the links are already on (or off): he only reads the chain. The rings are plain stand-ins until the link
     pictures (order M1-FREV-SCENE) arrive. */
  var chain = function (f, take) {
    var a = f.a, b = f.b, n = f.n;
    /* the usual slip first (kept all b: 10 + b; wrote what he took away: b), then a near miss above or below at random, so the right
       number is not always the middle one (MISTAKES 3e) */
    var slip = take ? b : (a >= 8 ? 10 + b : null), near = [[1, 2], [-1, -2], [1, -1]][R(0, 2)];
    var wr = [slip, n + near[0], n + near[1], n + 3, n - 3].filter(function (x, i, l) { return x != null && x !== n && x >= 0 && l.indexOf(x) === i; });
    var opts = [n, wr[0], wr[1]].sort(function () { return Math.random() - .5; });
    var it = { kind: 'chain', act: true, drawn: 1, n: n, opts: opts, right: opts.indexOf(n), short: a + (take ? ' − ' : ' + ') + b,
      say: take ? a + ' − ' + b + '. Take off ' + b + '.' : a + ' + ' + b + '. Put on ' + b + ' more.', why: take ? a + ' take away ' + b + ' leaves ' + n + '. ' + WHY.think(f) : (a >= 8 ? WHY.ten(f) : a + ' links and ' + b + ' more make <b>' + n + '</b>.') };
    it.draw = function (sc, head, finish, quiet) {
      var cur = quiet ? (take ? a - b : a + b) : a, done = quiet;
      PV.show(sc, head + STAGE.say(it.say));
      var box = document.getElementById('pvact');
      var draw = function () {
        var h = '<div class="chainrow">';
        for (var i = 0; i < cur; i++) h += '<i class="clink r' + (i % 2) + (i < 10 && cur >= 10 && done ? ' ten' : '') + '"' + (take && !done && i >= cur - 1 ? ' data-off="1"' : '') + '></i>';
        h += '</div>';
        if (!done) h += take ? '<p class="chint">Tap the last link to take it off.</p>' : '<button class="trade cpile" data-pile="1">Tap: one more link</button>';
        else h += '<div class="ctags">' + opts.map(function (o, k) { return '<button class="trade ctag" data-tag="' + k + '">' + o + '</button>'; }).join('') + '</div>';
        box.innerHTML = h;
        var pile = box.querySelector('[data-pile]'), off = box.querySelector('[data-off]');
        if (pile) pile.onclick = function () { cur++; STAGE.tone([[520 + 20 * (cur - a), .06]]); if (cur === a + b) done = true; draw(); };
        if (off) off.onclick = function () { cur--; STAGE.tone([[700 - 20 * (a - cur), .06]]); if (cur === a - b) done = true; draw(); };
        [].forEach.call(box.querySelectorAll('[data-tag]'), function (bt) { bt.onclick = function () { var v = opts[+bt.getAttribute('data-tag')]; PV.lock(); finish(v === n, v, bt, it.why); }; });
      };
      draw();
    };
    it.auto = function (wrong) {   /* the test robot: real taps */
      var box = document.getElementById('pvact'), g = 0, el;
      while (g++ < 40 && (el = box.querySelector('[data-pile],[data-off]'))) el.click();
      var k = wrong ? opts.findIndex(function (o) { return o !== n; }) : opts.indexOf(n);
      box.querySelector('[data-tag="' + k + '"]').click();
    };
    return it;
  };
  var chainAdd = function () { return chain(fact(R(0, 1) ? 'ten' : 'on')); };
  var chainTake = function () { return chain(fact('think'), true); };
  /* counters: he fills the ten frame (8 or 9 + more), puts a double, or takes away a lot, then writes how many */
  var tenPut = function () { var f = fact('ten'); return { kind: 'tenf', op: '+', a: f.a, b: f.b, n: f.n, cells: 20, say: txt(f) + '. Put ' + f.b + ' more.', cue: 'Fill the top row first.', short: txt(f), why: WHY.ten(f) }; };
  var dblPut = function () { var f = fact('dbl'); return { kind: 'tenf', op: '+', a: f.a, b: f.b, n: f.n, cells: 20, say: txt(f) + '. Put ' + f.b + ' more.', short: txt(f), why: WHY.dbl(f) }; };
  var takeAway = function () { var f = fact('think'); return { kind: 'tenf', op: '-', a: f.a, b: f.b, n: f.n, cells: 20, say: f.a + ' − ' + f.b + '. Take away ' + f.b + '.', short: f.a + ' − ' + f.b, why: WHY.think(f) }; };
  /* a story: he decides + or − from the words, then solves */
  var story = function () { var put = R(0, 1) === 1, a = R(7, 12), b = R(3, 6);
    return put ? { kind: 'pad', n: a + b, max: 2, say: 'Eli has ' + a + ' links. He makes ' + b + ' more. How many now?', show: BG(a + ' links, ' + b + ' more'), short: 'story ' + a + ' + ' + b, why: 'More links: add. ' + a + ' + ' + b + ' = <b>' + (a + b) + '</b>.' }
      : { kind: 'pad', n: a + 5 - b, max: 2, say: 'Shmuli has ' + (a + 5) + ' links. ' + b + ' rip. How many are left?', show: BG((a + 5) + ' links, ' + b + ' rip'), short: 'story ' + (a + 5) + ' − ' + b, why: 'Some rip: take away. ' + (a + 5) + ' − ' + b + ' = <b>' + (a + 5 - b) + '</b>.' }; };
  var I = { s: function () { return solve(); }, on: hopOn, bk: hopBack, m: miss, tp: tenPut, dp: dblPut, tk: takeAway, st: story, ca: chainAdd, ct: chainTake,
    st10: function () { return solve('ten'); }, sth: function () { return solve('think'); }, sdb: function () { return solve('dbl'); } };
  var LEVELS = [
    { name: 'Level 1: add', n: 4, gen: function (k) { return [I.ca, I.on, I.tp, I.ca][k](); } },
    { name: 'Level 2: take away', n: 4, gen: function (k) { return [I.ct, I.bk, I.tk, I.ct][k](); } },
    { name: 'Level 3: stories', n: 4, gen: function (k) { return [I.st, I.ca, I.st, I.dp][k](); } }
  ];
  var checkSet = function () { return [I.ca(), I.tp(), I.ct(), I.m(), I.st(), I.on()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The paper chain', run: function (sc) {
    PV.show(sc, STAGE.say('Every right answer adds a <em>link</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"></div>');
    PV.next('Let\'s look');
  } });
  /* review of the fact lessons: make a ten, count back */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var it = solve('ten', 'Warm-up! Solve it.'); it.pay = 'A new link!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) { PV.ask(sc, hopBack(), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: 9 + 4', run: function (sc) {
    G4.worked(sc, '<em>9 + 4</em>. Fill the ten first.', [BG('9 + 4'), BG('10 + 3'), BG('13')],
      ['9 needs 1 more to make 10.', 'Take 1 from the 4. 3 are left.', '10 and 3 make 13.'], 'Fill the ten. Then add the rest.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: hop', run: function (sc) {
    G4.worked(sc, 'Adding a little? <em>Hop</em>.', [BG('7 + 2'), BG('12 − 2'), BG('6 + 6')],
      ['7 + 2. Start at 7. Hop: 8, 9.', '12 − 2. Start at 12. Hop back: 11, 10.', '6 + 6. Same two numbers. 12.'], 'Adding 1, 2 or 3? Just hop.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: 13 − 8', run: function (sc) {
    G4.worked(sc, '<em>13 − 8</em>. Count up from 8.', [BG('13 − 8'), BG('8 + ? = 13'), BG('8 + 5 = 13')],
      ['Take away 8. That is a lot.', 'Start at 8. How many to 13?', '5! So 13 − 8 = 5.'], 'Taking away a lot? Count up.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill the top row. Then put the rest.', false]; PV.ask(sc, tenPut(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['8 needs 2 to make 10.', true];
    PV.ask(sc, { kind: 'who', say: '8 + 6. Who\'s right?', show: BG('8 + 6'),
      opts: [{ name: 'Eli', say: '16. 10 and 6.', pic: PIC.eli }, { name: 'Dovid', say: '14. 10 and 4.', pic: PIC.dovid }, { name: 'Avi', say: '13.', pic: PIC.avi }], right: 1,
      why: '8 takes 2 from the 6. 4 are left. 10 + 4 = 14. Eli forgot to take the 2 out.', pay: 'Dovid made a ten!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start at the small number. Count up.', true]; PV.ask(sc, miss(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put them all. Then count all the dots.', true]; PV.ask(sc, dblPut(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var BIG = [function () { var it = hopOn(); it.say = 'Link 1: ' + it.say; it.pay = 'A new link!'; return it; },
    function () { var it = dblPut(); it.say = 'Link 2: ' + it.say; it.pay = 'A new link!'; return it; },
    function () { var it = chainAdd(); it.say = 'Link 3: ' + it.say; it.pay = 'A new link!'; return it; },
    function () { var it = hopBack(); it.say = 'Link 4: ' + it.say; it.pay = 'A new link!'; return it; },
    function () { var it = chainTake(); it.say = 'Link 5: ' + it.say; it.pay = 'The chain is long!'; return it; }], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five links', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Make five links!'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Link ' + (bi + 1), slip: String(it.n) }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  /* What went wrong? make a ten without taking the part out, or the take-away answer is the number taken, at random */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var tn = R(0, 1) === 1, b = R(3, 7), f = fact('think');
    PV.ask(sc, { kind: 'pick', say: tn ? 'Eli says 9 + ' + b + ' = ' + (10 + b) + '. What went wrong?' : 'Eli says ' + f.a + ' − ' + f.b + ' = ' + f.b + '. What went wrong?',
      show: (tn ? BG('9 + ' + b) : BG(f.a + ' − ' + f.b)) + G4.oopsShow(PIC.eli, 'Eli', (tn ? 10 + b : f.b) + '!'),
      opts: tn ? ['He did not take 1 from the ' + b + '.', 'He should take away.', 'Nothing. It is right.'] : ['He wrote the number he took away.', 'He should add.', 'Nothing. It is right.'], right: 0,   /* decoys fit each case (review K1M-E) */ n: tn ? 'kept all' : 'took away',
      why: tn ? '9 takes 1 from the ' + b + '. ' + (b - 1) + ' are left. 10 + ' + (b - 1) + ' = <b>' + (9 + b) + '</b>.' : f.b + ' + ' + f.n + ' = ' + f.a + '. So ' + f.a + ' − ' + f.b + ' = <b>' + f.n + '</b>.',
      pay: tn ? 'Take the 1 out!' : 'Count up to check!' }, 'learn', function () {
      PV.ask(sc, tn ? solve('ten') : solve('think'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var t = R(2, 8), o = R(1, 9);
    G4.mixed(sc, [
      { kind: 'pad', n: t * 10 + o, max: 2, say: 'How many? ' + t + ' tens and ' + o + ' ones.', show: BG(t + ' tens, ' + o + ' ones'), short: t + ' tens ' + o + ' ones', why: t + ' tens is ' + (t * 10) + '. ' + (t * 10) + ' + ' + o + ' = <b>' + (t * 10 + o) + '</b>.' },
      { kind: 'pad', n: t * 10 + 10, max: 3, say: 'What is 10 more than ' + (t * 10) + '?', show: BG(t * 10 + ' + 10 = ?'), short: '10 more ' + t * 10, why: 'One more ten: <b>' + (t * 10 + 10) + '</b>.' },
      I.on(),
      I.s()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can add and take away to <em>20</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The paper chain', home: 'At supper, ask: what is 8 + 5? Show how you got it.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.cover, alt: PIC.coverAlt, pos: 'center 12%', grows: { label: 'Chain links', max: 40 } }, shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-frev', skill: 'I can add and take away to 20.', builds: 'Level 1 adding and taking away', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.06', lv: 'C1,A2,A3,A5,A7,S2' }, grower: { label: 'Chain links', slots: 40 }, screens: S }); });
})();
