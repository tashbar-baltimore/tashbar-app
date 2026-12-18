/* v2/app/g1-math/tens4.js: Level 1 Math, Lesson 7: tens plus ones, 47 = 40 + 7 (MATH.PV.L02.01; her book 1.2: two-digit numbers in expanded form).
   I can write a number as tens plus ones. Builds on Lesson 6 (fill in the tens and ones).
   Story: Zeidy's garden; carrots in trays of 10. The stretch kind with it.under 100 (no hundreds tiles): he makes the slip 40 + 7 from worth tiles.
   Big moment: five garden signs: write each number as tens plus ones (one teen number). Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, TR = G1M.trays, BG = G1M.big;
  var PIC = { scene: '/pics/g1-ding-p4.webp', alt: 'Eli asks Zeidy a question while Zeidy waters the vegetables in the garden',
    cover: '/pics/g1-ding-p1.webp', coverAlt: 'Zeidy hangs a big brass bell on a wooden frame while Shmuli and Eli clap',
    end: '/pics/g1-ding-p8.webp', endAlt: 'Abba, Zeidy, Shmuli and Eli laugh at the table with challah, apples and carrots',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var red = function (d) { return '<span style="color:#e0452b">' + d + '</span>'; };
  var two = function () { var t = R(2, 9), o = R(1, 9); if (o === t) o = o === 9 ? 1 : o + 1; return [t, o]; };
  var ex = function (t, o) { return t * 10 + ' + ' + o; };
  var str = function (t, o, pic, say) { var n = t * 10 + o;
    return { kind: 'stretch', n: n, under: 100, say: say || 'Make ' + n + ' with tens plus ones.', show: (pic ? TR(t, o) : '') + BG(String(n)), short: n + ' = ' + ex(t, o),
      why: 'The ' + t + ' is ' + t + ' tens: ' + t * 10 + '. The ' + o + ' is ' + o + ' ones. <b>' + n + ' = ' + ex(t, o) + '</b>.' }; };
  var I = {
    strPic: function () { var p = two(); return str(p[0], p[1], true); },
    str: function () { var p = two(); return str(p[0], p[1], false); },
    fwd: function () { var p = two(); return { kind: 'pad', n: p[0] * 10 + p[1], max: 2, say: 'Put them together. Write the number.', show: BG(ex(p[0], p[1]) + ' = ?'), short: ex(p[0], p[1]), why: p[0] * 10 + ' and ' + p[1] + ' more make <b>' + (p[0] * 10 + p[1]) + '</b>.' }; },
    /* one part is missing: 47 = 40 + ? or 47 = ? + 7 */
    part: function (tens) { var p = two(), n = p[0] * 10 + p[1]; if (tens == null) tens = R(0, 1) === 1;
      return { kind: 'pad', n: tens ? p[0] * 10 : p[1], max: 2, say: 'Which number is missing?', show: BG(n + ' = ' + (tens ? '? + ' + p[1] : p[0] * 10 + ' + ?')), short: n + ' = ' + (tens ? '? + ' + p[1] : p[0] * 10 + ' + ?'),
        why: n + ' is ' + p[0] + ' tens and ' + p[1] + ' ones: <b>' + ex(p[0], p[1]) + '</b>.' }; },
    /* which one is n? (digits added, and the digits switched, are the choices he mixes up) */
    pick: function () { var p = two(), n = p[0] * 10 + p[1];
      return G4.shuf({ kind: 'pick', say: 'Which one makes ' + n + '?', show: BG(String(n)), opts: [ex(p[0], p[1]), p[0] + ' + ' + p[1], ex(p[1], p[0])], right: 0, n: ex(p[0], p[1]), short: 'pick ' + n,
        why: 'The ' + p[0] + ' is worth ' + p[0] * 10 + ': <b>' + n + ' = ' + ex(p[0], p[1]) + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: look at the trays', n: 4, gen: function (k) { return [I.strPic, I.fwd, I.strPic, I.pick][k](); } },
    { name: 'Level 2: just the number', n: 4, gen: function (k) { return [I.str, function () { return I.part(false); }, I.pick, I.fwd][k](); } },
    { name: 'Level 3: find the missing part', n: 4, gen: function (k) { return [function () { return I.part(true); }, I.str, function () { return I.part(); }, I.pick][k](); } }
  ];
  var checkSet = function () { return [I.pick(), I.strPic(), I.fwd(), I.part(false), I.str(), I.part(true)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s garden', run: function (sc) {
    PV.show(sc, STAGE.say('Carrots from <em>Zeidy\'s garden</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Zeidy picks 47 carrots.</p><p>He puts 10 in each tray.</p><p>Let\'s write a sign for them.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zeidy\'s garden', run: function (sc) {
    PV.ask(sc, { kind: 'tno', t: 4, o: 7, n: 47, say: 'Fill in the tens and ones.', show: TR(4, 7), short: '47 = 4 tens 7 ones', why: '4 trays and 7 loose: <b>4 tens 7 ones</b>.', pay: '4 tens 7 ones!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 40, max: 3, say: 'Warm-up! How many carrots in 4 trays?', show: TR(4), short: '4 trays', why: '10, 20, 30, <b>40</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 9, max: 2, say: 'Warm-up! Add.', show: BG('4 + 5 = ?'), short: '4 + 5', why: '4 and 5 more make <b>9</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: what the 4 is worth', run: function (sc) {
    G4.worked(sc, 'What is the <em>4</em> worth?', [TR(4, 7) + BG(red(4) + '7'), TR(4, 0, { lab: 4 }) + BG(red(4) + ' tens = 40'), TR(4, 7) + BG('7 ones = 7')],
      ['In 47, the 4 tells the trays.', '4 trays are 40 carrots, not 4.', 'The 7 is just 7 loose carrots.'], 'In 47, the 4 is worth 40.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: tens plus ones', run: function (sc) {
    G4.worked(sc, 'Write it as <em>tens plus ones</em>.', [TR(4, 7) + BG('47 = 40 + 7'), BG('40 + 7 = 47')],
      ['47 is 40 and 7 more: 40 + 7.', 'Put them back together: 47.'], '47 = 40 + 7.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: a teen number', run: function (sc) {
    G4.worked(sc, 'Teen numbers work the <em>same way</em>.', [TR(1, 6) + BG('16'), TR(1, 6) + BG('16 = 10 + 6')],
      ['16: one tray and 6 loose.', 'One tray is 10. So 16 = 10 + 6.'], '16 = 10 + 6.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the tens part, then the ones part.', false];
    var it = str(2, 5, true); it.pay = '25 = 20 + 5!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['What is the 3 worth?', true];
    PV.ask(sc, { kind: 'who', say: 'What makes 36? Who\'s right?', show: TR(3, 6) + BG('36'),
      opts: [{ name: 'Avi', say: '3 + 60', pic: PIC.avi }, { name: 'Dovid', say: '3 + 6', pic: PIC.dovid }, { name: 'Eli', say: '30 + 6', pic: PIC.eli }], right: 2,
      why: 'The 3 is 3 tens: 30. <b>36 = 30 + 6</b>. 3 + 6 is only 9. Avi mixed up the places.', pay: 'Eli knew the 3 is worth 30!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['50 and 2 more.', true];
    PV.ask(sc, { kind: 'pad', n: 52, max: 2, say: 'Put them together. Write the number.', show: BG('50 + 2 = ?'), short: '50 + 2', why: '50 and 2 more make <b>52</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['What is left after 60?', true];
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Which number is missing?', show: BG('68 = 60 + ?'), short: '68 = 60 + ?', why: '68 is 6 tens and 8 ones: <b>60 + 8</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five garden signs (one teen number) */
  var ORD = [['Carrots: 23', 2, 3], ['Apples: 58', 5, 8], ['Plums: 71', 7, 1], ['Figs: 16', 1, 6], ['Tomatoes: 94', 9, 4]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The garden signs', run: function bigRun(sc) {
    var o = ORD[oi], n = o[1] * 10 + o[2], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five signs. Write each one as tens plus ones.'); window.__big = { ask: true }; STAGE.item();
    var it = str(o[1], o[2], true, 'Sign ' + (oi + 1) + ': ' + o[0] + '. Make the slip.'); it.pay = n + ' = ' + ex(o[1], o[2]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Sign ' + (oi + 1), slip: o[0] + ' = ' + ex(o[1], o[2]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: TR(4, 7) + G4.oopsShow(PIC.dovid, 'Dovid', '47 = 4 + 7 ?'),
      opts: ['The 4 is worth 40.', 'Nothing. It is right.', 'He needs 7 + 4.'], right: 0, n: 'worth 40',
      why: '4 + 7 is only 11. The 4 is 4 tens: 47 = 40 + 7.', pay: 'The 4 is worth 40!' }, 'learn', function () {
      PV.ask(sc, str(4, 7, true, 'Fix it. Make 47 with tens plus ones.'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var p = two(), t = R(3, 9), a = R(4, 9);
    G4.mixed(sc, [
      { kind: 'tno', t: p[0], o: p[1], n: p[0] * 10 + p[1], say: 'Fill in the tens and ones of ' + (p[0] * 10 + p[1]) + '.', show: BG(String(p[0] * 10 + p[1])), short: 'tens and ones ' + (p[0] * 10 + p[1]), why: (p[0] * 10 + p[1]) + ' is <b>' + p[0] + ' tens ' + p[1] + ' ones</b>.' },
      { kind: 'pad', n: t * 10, max: 3, say: 'How many? Count by tens.', show: TR(t), short: t + ' trays', why: t + ' trays of 10 make <b>' + t * 10 + '</b>.' },
      G1M.take(a, R(1, a - 1)),
      I.fwd()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can write <em>tens plus ones</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Your garden signs', home: 'Pick a number. Say it as tens plus ones: 35 = 30 + 5.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-tens4', skill: 'I can write a number as tens plus ones.', builds: 'Level 1, Lesson 6: fill in the tens and ones', game: { game: 'yard', skill: 'MATH.PV.L02.01' }, grower: { label: 'Carrots', slots: 40 }, screens: S }); });
})();
