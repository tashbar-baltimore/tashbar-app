/* v2/app/g1-math/cback.js: Level 1 Math, Lesson 11: count back 1, 2 or 3 (MATH.OPS.L02.03; her book 1.2: counting back 1, 2 or 3).
   I can count back 1, 2 or 3. Builds on Lesson 2 (adding and taking away within 10).
   Story: the bakery floor has numbered tiles and Hop hops back on them. Number line (nline): he taps each tile Hop lands on.
   The mistake taught head-on: do not say the number you start on. Big moment: five hops on Hop's path. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g1-cake-p4.webp', alt: 'Hop leaps through the air toward the cake as Shmuli and Abba look on, startled',
    cover: '/pics/g1-cake-p2.webp', coverAlt: 'Shmuli stirs the batter while Abba slides a cake pan into the oven and Hop sniffs the air from a stool',
    end: '/pics/g1-cake-p8.webp', endAlt: 'Zeidy holds up a piece of the flat cake while he, Shmuli and Abba laugh, with Hop in a flour sack',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* a number line to look at (not to tap): from is gold, hits are the tiles Hop landed on */
  var NL = function (from, by, hits) { var top = Math.max(from, from + by), bot = Math.min(from, from + by), lo = Math.max(0, Math.min(bot - 2, top + 2 - 10)), h = ''; if (lo + 10 > 20) lo = 10;
    for (var v = lo; v < lo + 11; v++) { var i = hits.indexOf(v); h += '<span class="nlb' + (v === from ? ' st' : '') + (i >= 0 ? ' hit' : '') + '"' + (i >= 0 ? ' data-h="' + (i + 1) + '"' : '') + ' style="display:grid;place-items:center">' + v + '</span>'; }
    return '<div class="nl">' + h + '</div>'; };
  var seq = function (a, k) { var s = []; for (var i = 1; i <= k; i++) s.push(a - i); return s; };
  var why = function (a, k) { return 'Start at ' + a + '. Do not say ' + a + '. Say ' + seq(a, k).join(', ') + '. You land on <b>' + (a - k) + '</b>.'; };
  var line = function (a, k, say) { return { kind: 'nline', from: a, by: -k, max: 20, say: say || 'Hop is on ' + a + '. Hop back ' + k + '.', short: a + ' − ' + k, why: why(a, k) }; };
  var pad = function (a, k, pic, say) { return { kind: 'pad', n: a - k, max: 2, say: say || 'Count back. Write the answer.', show: (pic ? NL(a, -k, []) : '') + BG(a + ' − ' + k + ' = ?'), short: a + ' − ' + k, why: why(a, k) }; };
  var I = {
    l10: function () { var a = R(4, 10); return line(a, R(1, 3)); },
    l20: function () { var a = R(11, 20); return line(a, R(1, 3)); },
    p10: function (pic) { var a = R(4, 10); return pad(a, R(1, 3), pic); },
    p20: function (pic) { var a = R(11, 20); return pad(a, R(1, 3), pic); },
    /* what do you say? the right count, the count that says the start, and one short */
    say: function () { var a = R(6, 19), k = R(2, 3);
      return G4.shuf({ kind: 'pick', say: 'Count back ' + k + ' from ' + a + '. You say:', show: BG(a + ' − ' + k), opts: [seq(a, k).join(', '), [a].concat(seq(a, k - 1)).join(', '), seq(a, k - 1).join(', ')], right: 0, n: seq(a, k).join(', '), short: 'say ' + a + ' − ' + k,
        why: 'Do not say ' + a + '. Hop back ' + k + ' times: <b>' + seq(a, k).join(', ') + '</b>.' }); },
    story: function () { var a = R(8, 15), k = R(2, 3);
      return { kind: 'pad', n: a - k, max: 2, say: 'Abba had ' + a + ' rolls. Hop ate ' + k + '. How many now?', show: BG(a + ' − ' + k + ' = ?'), short: 'rolls ' + a + ' − ' + k, why: why(a, k) }; }
  };
  var LEVELS = [
    { name: 'Level 1: hop back to 10', n: 4, gen: function (k) { return [I.l10, function () { return I.p10(true); }, I.l10, I.say][k](); } },
    { name: 'Level 2: hop back to 20', n: 4, gen: function (k) { return [I.l20, function () { return I.p20(true); }, I.say, I.l20][k](); } },
    { name: 'Level 3: just numbers', n: 4, gen: function (k) { return [function () { return I.p10(false); }, function () { return I.p20(false); }, I.story, function () { return I.p20(false); }][k](); } }
  ];
  var checkSet = function () { return [I.say(), I.l10(), I.p20(true), I.l20(), I.p10(false), I.story()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Hop hops back', run: function (sc) {
    PV.show(sc, STAGE.say('Hop can <em>hop back</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Hop loves to hop!</p><p>The bakery floor has number tiles.</p><p>Hop is on 9. He hops back 2.</p></div></div>');
    PV.next('Let\'s hop');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Hop hops back', run: function (sc) {
    var it = line(9, 2, 'Hop is on 9. Hop back 2.'); it.pay = 'He lands on 7!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { PV.ask(sc, G1M.take(7, 2, 'Warm-up! Take away 2. How many left?'), 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up! What is 1 less than 8?', show: BG('8 − 1 = ?'), short: '8 − 1', why: '1 less than 8 is <b>7</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: hop back 1', run: function (sc) {
    G4.worked(sc, 'Hop back <em>1</em>: 1 less.', [NL(8, -1, []) + BG('8'), NL(8, -1, [7]) + BG('7'), NL(8, -1, [7]) + BG('8 − 1 = 7')],
      ['Hop starts on 8.', 'One hop back. He lands on 7.', '8 take away 1 is 7.'], 'Hop back 1 is 1 less.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: do not say the start', run: function (sc) {
    G4.worked(sc, 'Hop back <em>3</em> from 12.', [NL(12, -3, []) + BG('12'), NL(12, -3, [11, 10]) + BG('11, 10'), NL(12, -3, [11, 10, 9]) + BG('12 − 3 = 9')],
      ['Start on 12. Do not say 12!', 'Hop and say: 11, 10.', 'One more hop: 9. Three hops.'], 'Do not say the start. Then say one number for each hop.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: take away by counting back', run: function (sc) {
    G4.worked(sc, 'Count back for <em>10 − 2</em>.', [BG('10 − 2'), NL(10, -2, [9, 8]) + BG('9, 8'), BG('10 − 2 = 8')],
      ['Take away 2? Count back 2.', 'Start on 10. Say 9, 8.', 'So 10 − 2 = 8.'], 'Take away 1, 2 or 3: count back.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One hop back.', false];
    var it = line(7, 1); it.pay = 'One less: 6!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Do not say 9.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 9 − 3? Who\'s right?', show: NL(9, -3, []) + BG('9 − 3'),
      opts: [{ name: 'Dovid', say: '8, 7, 6. It is 6.', pic: PIC.dovid }, { name: 'Eli', say: '9, 8, 7. It is 7.', pic: PIC.eli }, { name: 'Avi', say: '9, 10, 11, 12. It is 12.', pic: PIC.avi }], right: 0,
      why: 'Start on 9 and do not say it. 8, 7, 6: <b>6</b>. Eli said the start. Avi hopped up, not back.', pay: 'Dovid hopped right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say 13, 12, 11.', true]; PV.ask(sc, line(14, 3), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say 10, 9.', true]; PV.ask(sc, pad(11, 2, true), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* Hop's path: five hops back */
  var ORD = [[15, 3], [9, 2], [18, 1], [12, 3], [20, 2]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Hop\'s path', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five hops. Tap where Hop lands.'); window.__big = { ask: true }; STAGE.item();
    var it = line(o[0], o[1], 'Hop ' + (oi + 1) + ': from ' + o[0] + ', back ' + o[1] + '.'); it.pay = o[0] + ' − ' + o[1] + ' = ' + (o[0] - o[1]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Hop ' + (oi + 1), slip: o[0] + ' − ' + o[1] + ' = ' + (o[0] - o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '16 − 2 = 15 ?<br>I said 16, 15.'),
      opts: ['He said the start.', 'Nothing. It is right.', 'He hopped 3.'], right: 0, n: 'start',
      why: 'Do not say 16. Say 15, 14. So 16 − 2 = 14.', pay: 'Do not say the start!' }, 'learn', function () {
      PV.ask(sc, pad(16, 2, true, 'Fix it. What is 16 − 2?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var ta = R(1, 7), oa = R(1, 9), tb = R(1, 8 - ta), d = R(2, 8), t = R(1, 9), o = R(0, 9);
    G4.mixed(sc, [
      { kind: 'pad', n: ta * 10 + oa + tb * 10, max: 2, say: 'Add. Tens with tens, ones with ones.', show: BG((ta * 10 + oa) + ' + ' + tb * 10 + ' = ?'), short: (ta * 10 + oa) + ' + ' + tb * 10, why: 'Add the tens. The ones stay: <b>' + (ta * 10 + oa + tb * 10) + '</b>.' },
      { kind: 'pad', n: 2 * d + 1, max: 2, say: 'Use the double. Then add 1.', show: BG(d + ' + ' + (d + 1) + ' = ?'), short: d + ' + ' + (d + 1), why: d + ' + ' + d + ' = ' + 2 * d + '. One more is <b>' + (2 * d + 1) + '</b>.' },
      { kind: 'tno', t: t, o: o, n: t * 10 + o, say: 'Fill in the tens and ones.', show: BG(String(t * 10 + o)), short: 'tens ones ' + (t * 10 + o), why: (t * 10 + o) + ' is <b>' + t + ' tens ' + o + ' ones</b>.' },
      I.l20()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>count back</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Hop\'s path', home: 'Count back 3 from 10, from 15 and from 20.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-cback', skill: 'I can count back 1, 2 or 3.', builds: 'Level 1, Lesson 2: adding and taking away within 10', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.03' }, grower: { label: 'Hops', slots: 40 }, screens: S }); });
})();
