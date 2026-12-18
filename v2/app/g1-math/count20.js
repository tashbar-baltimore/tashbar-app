/* v2/app/g1-math/count20.js: Level 1 Math, Lesson 3: count to 20 (MATH.NUM.L02.01 counting; her book 1.2: count and color to 20).
   I can count to 20. Builds on Level K: Ten and Some More.
   Story: Shmuli and Eli make a paper chain for the sukkah. Two ten frames: a full frame is 10, then count on.
   Big moment: five chains: count the links of each, then hang them from shortest to longest. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, FR = G1M.frames, BG = G1M.big, A = G1M.add;
  var PIC = { scene: '/pics/g1-sukkah-p1.webp', alt: 'Shmuli and Eli hold up a long green and red paper chain at a kitchen table',
    cover: '/pics/g1-sukkah-p2.webp', coverAlt: 'Shmuli hangs the paper chain across the sukkah while Eli holds the other end',
    end: '/pics/g1-sukkah-p7.webp', endAlt: 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var teenWhy = function (n) { return n === 20 ? 'Two full frames: 10 and 10 make <b>20</b>.' : 'A full frame is 10. Count on: 10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'; };
  var I = {
    cnt: function () { var n = R(11, 20); return G1M.count(n, 'How many links? Count them.', teenWhy(n)); },
    /* 10 and some more: he counts on from the full frame */
    teen: function () { var b = R(1, 9); return { kind: 'pad', n: 10 + b, max: 2, say: 'How many? Count on from 10.', show: FR(10, b), short: '10 and ' + b, why: teenWhy(10 + b) }; },
    put: function () { var b = R(2, 9); var it = A(10, b, 'Put ' + b + ' more. How many?', teenWhy(10 + b)); it.cue = '10 and ' + b + ' more'; return it; },
    next: function (after) { var x = R(11, 19); if (after == null) after = R(0, 1) === 1; if (!after) x = R(12, 20);
      return { kind: 'pad', n: after ? x + 1 : x - 1, max: 2, say: after ? 'What comes right after ' + x + '?' : 'What comes right before ' + x + '?', show: BG(after ? x + ', ?' : '?, ' + x), short: (after ? 'after ' : 'before ') + x,
        why: after ? x + ', <b>' + (x + 1) + '</b>. Count up one.' : '<b>' + (x - 1) + '</b>, ' + x + '. Count back one.' }; },
    /* which number is 10 and b? (the turned-around number is one choice) */
    pick: function () { var b = R(2, 9), n = 10 + b, opts = [String(n), String(b) + '1', String(R(0, 1) ? n + 1 : n - 1)];
      return G4.shuf({ kind: 'pick', say: 'Which number is 10 and ' + b + '?', show: FR(10, b), opts: opts, right: 0, n: String(n), short: 'pick ' + n,
        why: '10 and ' + b + ' make <b>' + n + '</b>: a 1 for the ten, then ' + b + '.' }); },
    rank: function () { var ns = []; while (ns.length < 4) { var x = R(11, 20); if (ns.indexOf(x) < 0) ns.push(x); }
      return { kind: 'rank', nums: ns, say: 'Tap from <em>smallest</em> to <em>biggest</em>.', short: 'order ' + ns.join(', '),
        why: 'Count up from 11. In order: <b>' + ns.slice().sort(function (x, y) { return x - y; }).join(' &lt; ') + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: count past 10', n: 4, gen: function (k) { return [I.cnt, I.teen, I.cnt, I.teen][k](); } },
    { name: 'Level 2: 10 and more', n: 4, gen: function (k) { return [I.put, I.pick, I.put, function () { return I.next(true); }][k](); } },
    { name: 'Level 3: just numbers', n: 4, gen: function (k) { return [function () { return I.next(false); }, I.rank, I.pick, function () { return I.next(); }][k](); } }
  ];
  var checkSet = function () { return [I.put(), I.cnt(), I.next(true), I.pick(), I.rank(), I.teen()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The paper chain', run: function (sc) {
    PV.show(sc, STAGE.say('A <em>paper chain</em> for the sukkah!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli and Eli make links.</p><p>Is it long enough?</p><p>Let\'s count the links.</p></div></div>');
    PV.next('Let\'s count');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The paper chain', run: function (sc) {
    var it = G1M.count(13, 'Tap each link as you count.', teenWhy(13)); it.pay = '13 links!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { PV.ask(sc, G1M.count(7, 'Warm-up! How many? Count them.'), 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 10, max: 2, say: 'Warm-up! What comes right after 9?', show: BG('8, 9, ?'), short: 'after 9', why: '8, 9, <b>10</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: past 10', run: function (sc) {
    G4.worked(sc, 'Watch me count <em>past 10</em>.', [FR(10, 3), FR(10, 0, { cells: 20, nums: true }), FR(10, 3, { nums: true }), FR(10, 3, { nums: true }) + BG('13')],
      ['13 links. Where do I start?', 'A full frame is 10. I know it.', 'Then I count on: 11, 12, 13.', '10 and 3 more make 13.'], 'A full frame is 10. Then count on.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: 10 and some more', run: function (sc) {
    G4.worked(sc, 'Read <em>13</em>.', [FR(10, 3) + BG('13'), FR(10, 3) + BG('<span style="color:#e0452b">1</span>3'), FR(10, 3) + BG('1<span style="color:#2f6fb5">3</span>')],
      ['13 has two digits.', 'The 1 is the full ten.', 'The 3 is 3 more.'], '13 is 10 and 3. Not 31!');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: up to 20', run: function (sc) {
    G4.worked(sc, 'Count up to <em>20</em>.', [BG('11, 12, 13, 14, 15'), BG('16, 17, 18, 19, 20'), FR(10, 10) + BG('20')],
      ['Each number is one more.', 'Keep going to 20.', 'Two full frames make 20.'], 'Two full frames make 20.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill the next frame, one by one.', false];
    var it = A(10, 4, 'Put 4 more links. How many?', teenWhy(14)); it.cue = '10 and 4 more'; it.pay = '14!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Do not forget the full frame.', true];
    PV.ask(sc, { kind: 'who', say: 'How many links? Who\'s right?', show: FR(10, 6),
      opts: [{ name: 'Eli', say: '16', pic: PIC.eli }, { name: 'Avi', say: '15', pic: PIC.avi }, { name: 'Dovid', say: '6', pic: PIC.dovid }], right: 0,
      why: 'A full frame is 10, and 6 more: <b>16</b>. Dovid counted only the blue. Avi missed one.', pay: 'Eli counted them all!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count up one.', true];
    PV.ask(sc, { kind: 'pad', n: 18, max: 2, say: 'What comes right after 17?', show: BG('16, 17, ?'), short: 'after 17', why: '16, 17, <b>18</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Two full frames.', true];
    PV.ask(sc, G1M.count(20, 'The chain is done! How many links?', teenWhy(20)), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five chains with different counts (11 to 20); after counting all five he hangs them from shortest to longest */
  var CH = []; while (CH.length < 5) { var c = R(11, 20); if (CH.indexOf(c) < 0) CH.push(c); }
  var ci = 0;
  S.push({ id: 'big', sec: 'build', label: 'Hang the chains', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Count five chains. Then hang them.'); window.__big = { ask: true }; STAGE.item();
    if (ci < CH.length) {
      var n = CH[ci], it = G1M.count(n, 'Chain ' + (ci + 1) + ': how many links?', teenWhy(n)); it.pay = n + ' links!';
      PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Chain ' + (ci + 1), slip: n + ' links' }); ci++; bigRun(sc); }, hd); return;
    }
    PV.ask(sc, { kind: 'rank', nums: CH.slice(), say: 'Hang them. Tap from <em>shortest</em> to <em>longest</em>.', short: 'hang ' + CH.join(', '),
      why: 'Fewer links is shorter. In order: <b>' + CH.slice().sort(function (x, y) { return x - y; }).join(' &lt; ') + '</b>.', pay: 'The sukkah looks great!' }, 'learn', function (ok) { if (ok) PV.go(); else bigRun(sc); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid counted 10 and 4. What went wrong?', show: FR(10, 4) + G4.oopsShow(PIC.dovid, 'Dovid', '41 ?'),
      opts: ['He turned it around.', 'Nothing. It is right.', 'He counted 5 more.'], right: 0, n: 'turned',
      why: '10 and 4 is 14: the 1 for the ten comes first. 41 is much more.', pay: 'The ten comes first!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 14, max: 2, say: 'Fix it. Write 10 and 4.', show: FR(10, 4), short: '10 and 4', why: teenWhy(14) }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(2, 6), t = R(4, 9);
    G4.mixed(sc, [
      A(a, R(1, 10 - a)),
      G1M.take(t, R(1, t - 1)),
      { kind: 'pad', n: 9, max: 2, say: 'What comes right before 10?', show: BG('?, 10'), why: '<b>9</b>, 10. 9 comes before 10.' },
      I.cnt()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count to <em>20</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Your chains', home: 'Count 20 spoons. Make a full 10 first.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-count20', skill: 'I can count to 20.', builds: 'Level K: Ten and Some More', game: { game: 'yard', skill: 'MATH.NUM.L02.01' }, grower: { label: 'Chain links', slots: 40 }, screens: S }); });
})();
