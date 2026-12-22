/* v2/app/g0-math/more.js: Level K Math, Lesson 4: more and less, to 20 (MATH.NUM.L01.04; her "10-20+ kg math" book order: larger or smaller).
   I can find the biggest and the smallest number. Builds on Level K, Lesson 2 (after and before: later on the path is bigger).
   Story: the K picnic (number rocks on the blanket and the rock path; was the snack stand). Later on the number path = more. The mistake taught head-on: 12 is more than 9 (a full ten), even though 9 looks big.
   Kinds: compare (3 numbers), pick with frames, who, tenf (+1 / -1 in the big moment). Big moment: five boxes, one more or one less. Shared pieces: g4.js, g1m.js, kworld.js.
   Seat MK-FIX (2026-12-22, S1 scene rule): the lesson lives in the K picnic world (kworld.js, like next and more10). Practice and check
   are acts on the blanket: number rocks lie on it; he taps the biggest or the smallest, or lines them up smallest first (K.order).
   A one-digit rock sits with the teen rocks, so the mistake (9 looks big) is met on the blanket itself.
   TEACH, PRACTICE, DEEPEN 1b: the game half (The Builders' Yard K9: line up loads to 20, smallest first) does the long practice.
   Teach it again, another way (L.reteach): count along the rock path; the number you say later is more. */
(function () {
  var R = G1M.rnd, BG = G1M.big, F = G1M.frames, K = KW, all = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var PIC = { scene: '/pics/g1-snack-p7.webp', alt: 'A crowd of laughing boys pet Hop and share plums and challah at the stand while Abba, Zeidy and Pita laugh along',
    cover: '/pics/g1-snack-p2.webp', coverAlt: 'One boy holds up a big plum and the other holds a warm bun at their snack stand',
    end: '/pics/g1-snack-p6.webp', endAlt: 'Three running boys turn back to the snack stand, where Abba and Zeidy are smiling and Hop sits on the counter',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var PATH = function (from, to, mark) { var h = ''; for (var v = from; v <= to; v++) h += '<span class="hcc' + (mark.indexOf(v) >= 0 ? ' on' : '') + '" style="display:grid;place-items:center">' + v + '</span>';
    return '<div class="hchart" style="max-width:520px;grid-template-columns:repeat(' + (to - from + 1) + ',1fr)">' + h + '</div>'; };
  /* three different numbers from lo..hi */
  var three = function (lo, hi) { var a = []; while (a.length < 3) { var v = R(lo, hi); if (a.indexOf(v) < 0) a.push(v); } return a; };
  var whyB = function (a) { var m = Math.max.apply(null, a); return '<b>' + m + '</b> comes last on the number path. It is the most.'; };
  var whyS = function (a) { var m = Math.min.apply(null, a); return '<b>' + m + '</b> comes first on the number path. It is the least.'; };
  var big3 = function (a) { a = a || three(1, 20); return { kind: 'compare', say: 'Tap the biggest number.', opts: a, right: a.indexOf(Math.max.apply(null, a)), n: String(Math.max.apply(null, a)), short: 'biggest ' + a.join(' '), why: whyB(a) }; };
  var small3 = function (a) { a = a || three(1, 20); return { kind: 'compare', say: 'Tap the smallest number.', opts: a, right: a.indexOf(Math.min.apply(null, a)), n: String(Math.min.apply(null, a)), short: 'smallest ' + a.join(' '), why: whyS(a) }; };
  /* one-digit against teen numbers: 9 looks big, 12 is more */
  var trap = function () { var a = [R(6, 9), R(11, 13), R(2, 5)]; return big3(a.sort(function () { return Math.random() - .5; })); };
  /* which box has the most / the fewest plums? three sets of frames */
  var boxes = function (most) { var a = three(8, 19), t = most ? Math.max.apply(null, a) : Math.min.apply(null, a);
    var opts = a.map(function (v) { return '<div style="zoom:.55">' + F(v) + '</div>'; });
    return { kind: 'pick', keep: true, say: most ? 'Which box has the most plums?' : 'Which box has the fewest plums?', opts: opts, right: a.indexOf(t), n: String(t), short: (most ? 'most box ' : 'fewest box ') + a.join(' '),
      why: 'Count each box: ' + a.join(', ') + '. <b>' + t + '</b> is the ' + (most ? 'most' : 'fewest') + '.' }; };
  var I = { b: function () { return big3(); }, s: function () { return small3(); }, bt: function () { return big3(three(11, 20)); }, st: function () { return small3(three(11, 20)); },
    t: trap, bm: function () { return boxes(true); }, bf: function () { return boxes(false); } };
  /* ROCKS: three number rocks on the blanket; he taps the biggest (most) or the smallest */
  var RQ = 5000, SPOT = [[.2, .42], [.5, .68], [.8, .42]];
  if (!document.getElementById('kwbigcss')) { var cs = document.createElement('style'); cs.id = 'kwbigcss'; cs.textContent = '.kw-pc.kw-rock.kw-big i{font-size:clamp(16px,2.6vw,28px)}'; document.head.appendChild(cs); }
  var rocks = function (a, most) { a = a.slice().sort(function () { return Math.random() - .5; }); var t = most ? Math.max.apply(null, a) : Math.min.apply(null, a);
    var it = { kind: 'kwrock', q: ++RQ, act: true, drawn: 1, n: String(t), say: most ? 'Tap the rock with the biggest number.' : 'Tap the rock with the smallest number.', short: (most ? 'big rock ' : 'small rock ') + a.join(' '), why: most ? whyB(a) : whyS(a) };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + '<div class="runline">Tap a rock.</div>');
      K.draw({ boxes: [K.ONE], pieces: a.map(function (v, i) { return { x: K.ONE.x + SPOT[i][0] * K.ONE.w, y: K.ONE.y + SPOT[i][1] * K.ONE.h, src: '/pics/g1y-stone.webp', tag: v, tap: true, cls: 'kw-rock kw-big', w: 14 }; }) });
      all('[data-kp]').forEach(function (b) { b.onclick = function () { var v = a[+b.dataset.kp]; finish(v === t, v, b, it.why); }; }); };
    it.auto = function (wrong) { var i = a.indexOf(t); if (wrong) i = (i + 1) % a.length; var b = document.querySelector('[data-kp="' + i + '"]'); if (b) b.click(); };
    return it; };
  var trapA = function () { return [R(6, 9), R(11, 13), R(2, 5)].sort(function () { return Math.random() - .5; }); };
  var four = function () { var a = []; while (a.length < 4) { var v = R(1, 20); if (a.indexOf(v) < 0) a.push(v); } if (!a.some(function (v) { return v < 10; })) a[0] = R(5, 9); return a; };
  var J = { rb: function () { return rocks(three(1, 20), true); }, rs: function () { return rocks(three(1, 20), false); }, rbt: function () { return rocks(three(11, 20), true); },
    rst: function () { return rocks(three(11, 20), false); }, rtr: function () { return rocks(trapA(), true); }, ord: function () { return K.order(four(), { say: 'Line up the rocks. Tap the smallest first.' }); } };
  var LEVELS = [
    { name: 'Level 1: the biggest number', n: 2, gen: function (k) { return [J.rtr, J.rbt][k](); } },
    { name: 'Level 2: the smallest number', n: 2, gen: function (k) { return [J.rs, J.rst][k](); } },
    { name: 'Level 3: line them up', n: 2, gen: function (k) { return [J.ord, J.rb][k](); } }
  ];
  var checkSet = function () { return [J.rtr(), J.ord(), J.rst(), I.st(), J.rbt(), J.rs()]; };   /* 5 of 6 on the blanket */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The picnic', run: function (sc) {
    PV.show(sc, STAGE.say('Which number is <em>more</em>?') + '<div class="runline">17 comes later. 17 is more than 13.</div>');
    K.path({ base: 11, hits: [13, 17], duck: 17 }); PV.next('Let\'s look');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The picnic', run: function (sc) {
    var it = rocks([13, 17, 11], true); it.pay = '17 is the most!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 15, max: 2, say: 'Warm-up! What comes right after 14?', show: BG('14, ?'), short: 'after 14', why: 'After 14 comes <b>15</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, max: 2, say: 'Warm-up! What number is missing?', show: BG('11, ?, 13'), short: 'gap 11 13', why: '11, <b>12</b>, 13.' }, 'learn', PV.go); } });
  var p = function (o) { return function () { K.path(o); }; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: later is more', run: function (sc) {
    K.watch(sc, 'Which is <em>more</em>: 16 or 13?', [
      { f: p({ base: 11, hits: [13, 16] }), line: 'Find 13 and 16 on the rocks.' },
      { f: p({ base: 11, hits: [16], duck: 16 }), line: 'We say 16 later. It comes later on the path.' },
      { f: p({ base: 11, hits: [16], duck: 16 }), line: 'Later on the path is <b>more</b>. 16 is more.' }]);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the full ten', run: function (sc) {
    G4.worked(sc, 'Which is more: <em>9</em> or <em>12</em>?', [F(9) + BG('9'), F(12) + BG('12'), BG('12 is more')],
      ['9 does not fill one frame.', '12 fills a frame and 2 more.', '9 looks big, but 12 is more.'], 'A number with a full ten is more than 9.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: three numbers', run: function (sc) {
    G4.worked(sc, 'Find the <em>biggest</em>: 14, 19, 11.', [PATH(11, 19, [11, 14, 19]), PATH(11, 19, [19]) + BG('19'), PATH(11, 19, [11]) + BG('11')],
      ['Find all three on the path.', 'The last one is the biggest: 19.', 'The first one is the smallest: 11.'], 'Biggest: the last on the path. Smallest: the first.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which one do we say last when we count?', false];
    var it = rocks([15, 18, 12], true); it.pay = '18!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Does it have a full ten?', true];
    PV.ask(sc, { kind: 'who', say: '8 or 11: which is more? Who\'s right?', show: '<div class="g1-sum"><div class="g1-hand"><i>8</i>' + F(8) + '</div><b>or</b><div class="g1-hand"><i>11</i>' + F(11) + '</div></div>',
      opts: [{ name: 'Avi', say: '11 is more.', pic: PIC.avi }, { name: 'Eli', say: '8 is more.', pic: PIC.eli }, { name: 'Dovid', say: 'They are the same.', pic: PIC.dovid }], right: 0,
      why: '11 is a full ten and 1 more. 8 is not even a full ten. <b>11</b> is more. Dovid did not count.', pay: 'Avi saw the full ten!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which one do we say first when we count?', true]; PV.ask(sc, rocks([17, 14, 20], false), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which one has no full ten?', true]; PV.ask(sc, small3([13, 9, 17]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five rows of rocks for the picnic path: he lines each row up, smallest first (a one-digit rock in most rows) */
  var ROWS = [[12, 9, 15], [18, 6, 11], [14, 20, 3], [10, 16, 13], [7, 19, 17]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Line up the rocks', run: function bigRun(sc) {
    var row = ROWS[oi]; window.__big = { ask: true }; STAGE.item();
    var it = K.order(row, { say: 'Row ' + (oi + 1) + ' of 5. Line up the rocks. Smallest first.' }); it.pay = 'Row ' + (oi + 1) + ' is in order!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Row ' + (oi + 1), slip: row.slice().sort(function (x, y) { return x - y; }).join(', ') }); oi++; if (oi < ROWS.length) bigRun(sc); else PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli picked the biggest. What went wrong?', show: BG('7, 15, 10') + G4.oopsShow(PIC.eli, 'Eli', '7'),
      opts: ['15 is the biggest.', 'Nothing. It is right.', '10 is the biggest.'], right: 0, n: '15',
      why: '7 does not fill a frame. 15 comes last on the path: <b>15</b>.', pay: '15 is the biggest!' }, 'learn', function () {
      PV.ask(sc, big3([7, 15, 10]), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(11, 19), m = R(11, 18), g = R(11, 18);
    G4.mixed(sc, [
      (function () { var it = G1M.count(n, 'How many?', '10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'); it.cells = 20; return it; })(),
      { kind: 'pad', n: m + 1, max: 2, say: 'What comes right after ' + m + '?', show: BG(m + ', ?'), short: 'after ' + m, why: 'After ' + m + ' comes <b>' + (m + 1) + '</b>.' },
      { kind: 'pad', n: g + 1, max: 2, say: 'What number is missing?', show: BG(g + ', ?, ' + (g + 2)), short: 'gap ' + g, why: g + ', <b>' + (g + 1) + '</b>, ' + (g + 2) + '.' },
      J.rb()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can find the <em>biggest</em> and the <em>smallest</em>!', pic: K.SCENE.pic, alt: K.SCENE.alt, title: 'The picnic', home: 'Which is more: 13 apples or 9 apples?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): count along the rocks; the number you say later is more */
  var reteach = function (sc, back) { var g = K.again(back);
    K.watch(sc, 'Let\'s count to find out.', [
      { f: p({ base: 1, hits: [9], duck: 9 }), line: 'Count: 1, 2, 3 ... 9. The duck stops on 9.' },
      { f: p({ base: 11, hits: [12], duck: 12 }), line: 'Keep counting: 10, 11, 12. We say 12 later.' },
      { f: p({ base: 11, hits: [12], duck: 12 }), line: 'We say 12 later, so <b>12 is more</b> than 9.' }], function () {
      g.we(); PV.nextHint = ['Count from 1. Which one do you say last?', false];
      PV.ask(sc, rocks([9, 12, 6], true), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, game: { game: 'yard', skill: 'MATH.NUM.L01.04' }, photos: [[K.SCENE.pic, K.SCENE.alt]], id: 'g0-more', skill: 'I can find the biggest and the smallest number.', builds: 'Level K, Lesson 2: after and before', grower: { label: 'Rocks', slots: 40 }, hear: true, screens: S }); });
})();
