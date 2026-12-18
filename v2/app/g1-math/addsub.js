/* v2/app/g1-math/addsub.js: Level 1 Math, Lesson 2: add and take away within 10 (MATH.OPS.L02.02; her book 1.2: adding and taking away mixed).
   I can add or take away within 10. Builds on Lesson 1 (adding with counters).
   Story: a day at Zeidy's farm. The tenf kind: '-' he taps the counters to take away; in the mix he reads the sign first.
   Big moment: five farm stories: pick + or −, then do it (one makes 10, one leaves 0). Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, FR = G1M.frames, BG = G1M.big, A = G1M.add, T = G1M.take;
  var PIC = { scene: '/pics/g1-barn-p3.webp', alt: 'Shmuli, Eli and Abba laugh and eat corn on the cob at a table',
    cover: '/pics/g1-barn-cover.webp', coverAlt: 'Shmuli, Eli, Abba and Zeidy peek over a fence at a red barn and a long table',
    end: '/pics/g1-barn-p8.webp', endAlt: 'Shmuli, Eli and Zeidy laugh together in the barn beside the mother goat',
    dovid: '/pics/core-f-cast-dovid.webp', shmuli: '/pics/core-f-cast-shmuli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var take = function () { var a = R(3, 10); return T(a, R(1, a - 1)); };
  /* the sign decides: he must read it (the line does not say put or take) */
  var mix = function () { var a = R(2, 9), add = R(0, 1), b = add ? R(1, 10 - a) : R(1, a), it = add ? A(a, b) : T(a, b);
    it.say = 'Look at the sign. Then tap.'; return it; };
  var STORY = { add: [['Zeidy has ', ' eggs. He finds ', ' more.'], ['Eli picks ', ' apples. Then he picks ', '.'], ['Abba brings ', ' rolls. Shmuli brings ', '.']],
    take: [['Eli has ', ' ears of corn. He eats ', '.'], ['Zeidy has ', ' eggs. He gives away ', '.'], ['There are ', ' apples. Hop takes ', '.']] };
  var I = {
    take: take, mix: mix,
    picTake: function () { var a = R(4, 10), b = R(1, a - 1);
      return { kind: 'pad', n: a - b, max: 2, say: 'How many are left?', show: FR(a, 0, { x: b }) + BG(a + ' − ' + b + ' = ?'), short: a + ' − ' + b, why: a + ' take away ' + b + ' leaves <b>' + (a - b) + '</b>.' }; },
    num: function (add) { var a = R(3, 9), b = add ? R(1, 10 - a) : R(1, a);
      return { kind: 'pad', n: add ? a + b : a - b, max: 2, say: 'Look at the sign. Write the answer.', show: BG(a + (add ? ' + ' : ' − ') + b + ' = ?'), short: a + (add ? ' + ' : ' − ') + b,
        why: add ? a + ' and ' + b + ' more make <b>' + (a + b) + '</b>.' : a + ' take away ' + b + ' leaves <b>' + (a - b) + '</b>.' }; },
    /* a story: which sentence tells it? (half add, half take away) */
    story: function () { var add = R(0, 1), s = (add ? STORY.add : STORY.take)[R(0, 2)], a = R(3, 8), b = R(1, add ? 10 - a : a - 1), right = a + (add ? ' + ' : ' − ') + b, wrong = a + (add ? ' − ' : ' + ') + b, off = (a + 1) + (add ? ' + ' : ' − ') + b;
      return G4.shuf({ kind: 'pick', say: 'Which one tells the story?', show: '<p class="tf-cue">' + s[0] + a + s[1] + b + s[2] + '</p>', opts: [right, wrong, off], right: 0, n: right, short: 'story ' + right,
        why: (add ? 'More come. That is + : ' : 'Some go away. That is − : ') + '<b>' + right + '</b>. The story starts with ' + a + '.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: take away', n: 4, gen: function (k) { return [I.take, I.take, I.picTake, I.take][k](); } },
    { name: 'Level 2: + or −?', n: 4, gen: function (k) { return [I.mix, I.mix, I.story, I.mix][k](); } },
    { name: 'Level 3: just numbers', n: 4, gen: function (k) { return [function () { return I.num(false); }, I.story, function () { return I.num(true); }, function () { return I.num(R(0, 1) === 1); }][k](); } }
  ];
  var checkSet = function () { return [I.mix(), I.take(), I.num(false), I.story(), I.num(true), I.picTake()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s farm', run: function (sc) {
    PV.show(sc, STAGE.say('A day at <em>Zeidy\'s farm</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>There are 8 ears of corn.</p><p>The boys eat 3.</p><p>How many are left?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zeidy\'s farm', run: function (sc) {
    var it = T(8, 3, 'The boys eat 3. Tap 3 ears.'); it.pay = '5 are left!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { PV.ask(sc, A(5, 4, 'Warm-up! Put 4 more. How many?'), 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Warm-up! Add. Write the answer.', show: BG('2 + 6 = ?'), short: '2 + 6', why: '2 and 6 more make <b>8</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: take away', run: function (sc) {
    G4.worked(sc, 'Watch me <em>take away</em>.', [FR(8, 0), FR(8, 0, { x: 3 }), FR(8, 0, { x: 3, nums: true }), FR(8, 0, { x: 3, nums: true }) + BG('5')],
      ['8 ears of corn on the table.', 'The boys eat 3. I cross them out.', 'I count the ones left.', '8 take away 3 leaves 5.'], '8 take away 3 leaves 5.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the − sign', run: function (sc) {
    G4.worked(sc, 'Write it with <em>−</em>.', [FR(8, 0, { x: 3 }) + BG('8'), FR(8, 0, { x: 3 }) + BG('8 − 3'), FR(8, 0, { x: 3 }) + BG('8 − 3 = 5')],
      ['8 ears of corn: 8.', '− means minus. Take away.', '= means equals. 5 are left.'], '8 − 3 = 5. Eight minus three equals five.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: read the sign', run: function (sc) {
    G4.worked(sc, 'Look at the <em>sign</em> first.', [BG('6 ? 2'), FR(6, 2) + BG('6 + 2 = 8'), FR(6, 0, { x: 2 }) + BG('6 − 2 = 4')],
      ['Same 6 and 2. Which sign?', '+ means put more: 8.', '− means take away: 4.'], 'The sign tells you: put more or take away.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap 2 to take them away.', false]; var it = T(7, 2); it.pay = '5!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Look at the sign.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 9 − 4? Who\'s right?', show: FR(9, 0, { x: 4 }) + BG('9 − 4'),
      opts: [{ name: 'Avi', say: '4', pic: PIC.avi }, { name: 'Dovid', say: '13', pic: PIC.dovid }, { name: 'Shmuli', say: '5', pic: PIC.shmuli }], right: 2,
      why: '− means take away. 9 take away 4 leaves <b>5</b>. Dovid added. Avi did not take away. He just read the 4.', pay: 'Shmuli read the sign!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the ones not crossed out.', true];
    PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'How many are left?', show: FR(10, 0, { x: 4 }) + BG('10 − 4 = ?'), short: '10 − 4', why: '10 take away 4 leaves <b>6</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Take them all away.', true];
    PV.ask(sc, T(5, 5, 'Hop eats all 5. How many left?', '5 take away 5 leaves <b>0</b>. None are left.'), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five farm stories: [story, a, b, add?]; one makes 10, one leaves 0 */
  var ORD = [['The hens lay 6 eggs. Then 3 more.', 6, 3, 1], ['9 ears of corn. The goats eat 4.', 9, 4, 0], ['Eli has 5 apples. He picks 5 more.', 5, 5, 1], ['7 carrots. Hop eats all 7.', 7, 7, 0], ['10 eggs. Abba takes 2 for a cake.', 10, 2, 0]], oi = 0, ost = 0;
  S.push({ id: 'big', sec: 'build', label: 'Farm day', run: function bigRun(sc) {
    var o = ORD[oi], add = !!o[3], ex = o[1] + (add ? ' + ' : ' − ') + o[2], n = add ? o[1] + o[2] : o[1] - o[2], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five farm stories. Do each one.');
    var story = '<p class="tf-cue">' + o[0] + '</p>'; window.__big = { ask: true }; STAGE.item();
    if (!ost) {
      var pk = G4.shuf({ kind: 'pick', say: 'Story ' + (oi + 1) + ': which one tells it?', show: story, opts: [ex, o[1] + (add ? ' − ' : ' + ') + o[2], (o[1] + 1) + (add ? ' + ' : ' − ') + o[2]], right: 0, n: ex, short: 'story ' + (oi + 1),
        why: (add ? 'More come: + . ' : 'Some go away: − . ') + 'The story starts with ' + o[1] + ': <b>' + ex + '</b>.' });
      PV.ask(sc, pk, 'learn', function (ok) { if (ok) ost = 1; bigRun(sc); }, hd); return;
    }
    var it = add ? A(o[1], o[2], 'Story ' + (oi + 1) + ': put ' + o[2] + ' more.') : T(o[1], o[2], 'Story ' + (oi + 1) + ': take away ' + o[2] + '.', o[2] === o[1] ? o[1] + ' take away ' + o[2] + ' leaves <b>0</b>.' : null);
    it.show = story; it.pay = ex + ' = ' + n + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Story ' + (oi + 1), slip: ex + ' = ' + n }); oi++; ost = 0; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '7 − 2 = 9 ?'),
      opts: ['He added.', 'Nothing. It is right.', 'He took away 3.'], right: 0, n: 'added',
      why: '7 + 2 is 9. But − means take away. 7 − 2 = 5.', pay: '− means take away!' }, 'learn', function () {
      PV.ask(sc, T(7, 2, 'Fix it. Take away 2. How many left?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(2, 6);
    G4.mixed(sc, [
      A(a, R(1, 10 - a)),
      { kind: 'pad', n: 8, max: 2, say: 'What comes before 9?', show: BG('?, 9, 10'), why: '<b>8</b>, 9, 10. 8 comes before 9.' },
      G1M.count(10, 'How many eggs? Count them.', 'Count them: <b>10</b>. A full frame is 10.'),
      I.take()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can add and <em>take away</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Your farm day', home: 'Put 6 spoons. Take away 2. How many are left?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-addsub', skill: 'I can add or take away within 10.', builds: 'Level 1, Lesson 1: adding with counters', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.02' }, grower: { label: 'Farm jobs', slots: 40 }, screens: S }); });
})();
