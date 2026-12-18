/* v2/app/g1-math/pv1.js: Level 1 Math, Lesson 10: what a digit is worth (MATH.PV.L02.01; her book 1.2: place value of the underlined digit).
   I can tell what a digit is worth. Builds on Lesson 7 (tens plus ones).
   Story: bedtime; Shmuli and Eli hunt for pages in a book. The underlined digit: in 47 the 4 is worth 40, the 7 is worth 7.
   Big moment: a page hunt: five clues, each names a digit and its worth; he picks the page. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, TR = G1M.trays, BG = G1M.big;
  var PIC = { scene: '/pics/g1-reads-p3.webp', alt: 'Shmuli in pajamas pulls a small well-loved book off a shelf',
    cover: '/pics/g1-reads-p4.webp', coverAlt: 'Shmuli reads aloud in bed while Eli snuggles beside him',
    end: '/pics/g1-reads-p7.webp', endAlt: 'Shmuli and Eli hug each other, laughing, with Abba hugging them both',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var u = function (n, tens) { var s = String(n); return tens ? '<u>' + s[0] + '</u>' + s[1] : s[0] + '<u>' + s[1] + '</u>'; };
  var two = function () { var t = R(1, 9), o = R(1, 9); if (o === t) o = o === 9 ? 1 : o + 1; return [t, o]; };
  var wWhy = function (t, o, tens) { var n = t * 10 + o; return tens ? 'In ' + n + ', the ' + t + ' is in the tens place: ' + t + (t === 1 ? ' ten' : ' tens') + ' = <b>' + t * 10 + '</b>.' : 'In ' + n + ', the ' + o + ' is in the ones place: <b>' + o + '</b>.'; };
  var worth = function (t, o, tens, pic, say) { var n = t * 10 + o;
    return { kind: 'pad', n: tens ? t * 10 : o, max: 2, say: say || 'What is the underlined digit worth?', show: (pic ? TR(t, o) : '') + BG(u(n, tens)), short: 'worth ' + (tens ? t : o) + ' in ' + n, why: wWhy(t, o, tens) }; };
  var I = {
    worthPic: function () { var p = two(); return worth(p[0], p[1], R(0, 1) === 1, true); },
    worth: function () { var p = two(); return worth(p[0], p[1], R(0, 1) === 1, false); },
    place: function () { var p = two(), n = p[0] * 10 + p[1], tens = R(0, 1) === 1;
      var d = tens ? p[0] : p[1], v = tens ? d * 10 : d;
      return G4.shuf({ kind: 'pick', say: 'What is the underlined digit worth?', show: BG(u(n, tens)), opts: [String(v), String(tens ? d : d * 10), String(tens ? (d + 1) * 10 : d + 1)], right: 0, n: String(v), short: 'place in ' + n,
        why: 'The first digit is the tens. The last is the ones. Here the ' + d + ' is ' + (tens ? d + ' tens' : d + ' ones') + ': <b>' + v + '</b>.' }); },
    /* which number has a d worth d tens? (d in the ones place is the choice he mixes up) */
    which: function () { var d = R(2, 9), x = R(1, 9), y = R(1, 9); if (x === d) x = d === 9 ? 1 : d + 1; if (y === d || y === x) y = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function (k) { return k !== d && k !== x; })[0];
      var right = d * 10 + x;
      return G4.shuf({ kind: 'pick', say: 'In which number is the ' + d + ' worth ' + d * 10 + '?', opts: [String(right), String(x * 10 + d), String(y * 10 + d)], right: 0, n: String(right), short: d + ' worth ' + d * 10,
        why: 'The ' + d + ' must be in the tens place: <b>' + right + '</b>. In ' + (x * 10 + d) + ' it is only ' + d + '.' }); },
    /* the same digit in two numbers: where is it worth more? */
    more: function () { var p = two(), a = p[0] * 10 + p[1], b = p[1] * 10 + p[0], y = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function (k) { return k !== p[0] && k !== p[1]; })[R(0, 6)], c = y * 10 + p[0];
      return G4.shuf({ kind: 'pick', say: 'Where is the ' + p[0] + ' worth the most?', opts: [String(a), String(b), String(c)], right: 0, n: String(a), short: p[0] + ' in ' + a + ' or ' + b,
        why: 'In ' + a + ' the ' + p[0] + ' is ' + p[0] + ' tens: ' + p[0] * 10 + '. In ' + b + ' it is ' + p[0] + ' ones. <b>' + a + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: look at the trays', n: 4, gen: function (k) { return [I.worthPic, I.place, I.worthPic, I.worth][k](); } },
    { name: 'Level 2: just the number', n: 4, gen: function (k) { return [I.worth, I.which, I.place, I.worth][k](); } },
    { name: 'Level 3: same digit, new worth', n: 4, gen: function (k) { return [I.more, I.worth, I.which, I.more][k](); } }
  ];
  var checkSet = function () { return [I.place(), I.worthPic(), I.which(), I.worth(), I.more(), I.worth()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The page hunt', run: function (sc) {
    PV.show(sc, STAGE.say('A <em>bedtime</em> page hunt!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli finds his book.</p><p>Eli wants page 47.</p><p>What does the 4 tell us?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The page hunt', run: function (sc) {
    PV.ask(sc, { kind: 'tno', t: 4, o: 7, n: 47, say: 'Page 47. Fill in the tens and ones.', show: TR(4, 7) + BG('47'), short: '47 = 4 tens 7 ones', why: '47 is <b>4 tens 7 ones</b>.', pay: '4 tens 7 ones!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'stretch', n: 63, under: 100, say: 'Warm-up! Make 63 with tens plus ones.', show: BG('63'), short: '63 = 60 + 3', why: '<b>63 = 60 + 3</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 50, max: 3, say: 'Warm-up! How many in 5 trays?', show: TR(5), short: '5 trays', why: '5 tens is <b>50</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the tens digit', run: function (sc) {
    G4.worked(sc, 'What is the <em>underlined</em> digit worth?', [BG(u(47, true)), TR(4, 7) + BG(u(47, true)), TR(4, 0, { lab: 4 }) + BG('4 tens = 40')],
      ['The line is under the 4.', 'The 4 is in the tens place.', '4 tens are worth 40.'], 'In 47, the 4 is worth 40.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the ones digit', run: function (sc) {
    G4.worked(sc, 'Now the line is under the <em>7</em>.', [BG(u(47, false)), TR(4, 7) + BG('7 ones = 7')],
      ['The 7 is in the ones place.', '7 ones are worth just 7.'], 'In 47, the 7 is worth 7.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: same digit, new worth', run: function (sc) {
    G4.worked(sc, 'The <em>place</em> sets the worth.', [BG('44'), BG(u(44, true)), BG(u(44, false))],
      ['44 has two 4s.', 'This 4 is in the tens: 40.', 'This 4 is in the ones: 4.'], 'Same digit, new place, new worth.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is it in the tens place?', false];
    var it = worth(6, 3, true, true); it.pay = '60!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Where is the 8?', true];
    PV.ask(sc, { kind: 'who', say: 'What is the 8 worth in 85? Who\'s right?', show: BG(u(85, true)),
      opts: [{ name: 'Avi', say: '5', pic: PIC.avi }, { name: 'Dovid', say: '8', pic: PIC.dovid }, { name: 'Eli', say: '80', pic: PIC.eli }], right: 2,
      why: 'The 8 is in the tens place: 8 tens = <b>80</b>. Avi read the ones.', pay: 'Eli looked at the place!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The last digit is the ones.', true];
    PV.ask(sc, worth(2, 9, false, false), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Where is the 3 in the tens place?', true];
    PV.ask(sc, { kind: 'pick', say: 'Where is the 3 worth the most?', opts: ['13', '31', '53'], right: 1, n: '31', short: '3 in 13 or 31', why: 'In 31 the 3 is 3 tens: 30. In 13 it is 3. <b>31</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the page hunt: [digit, tens?, pages] (each clue has one right page) */
  var ORD = [[7, true, [74, 47, 17]], [5, false, [52, 25, 50]], [3, true, [13, 38, 83]], [9, false, [91, 19, 90]], [6, true, [6, 26, 62]]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The page hunt', run: function bigRun(sc) {
    var o = ORD[oi], d = o[0], w = o[1] ? d * 10 : d, hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five clues. Find each page.'); window.__big = { ask: true }; STAGE.item();
    var right = oi === ORD.length - 1 ? 62 : o[2].filter(function (p) { return o[1] ? p > 9 && Math.floor(p / 10) === d : p % 10 === d; })[0];
    var it = oi === ORD.length - 1 ? { kind: 'pad', n: 62, max: 2, say: 'Clue 5: 6 tens, 2 ones. Type the page.', show: BG('Page ?'), short: 'clue 5', why: '6 tens and 2 ones: page <b>62</b>.', pay: 'Page 62!' } : G4.shuf({ kind: 'pick', say: 'Clue ' + (oi + 1) + ': the ' + d + ' is worth ' + w + '.', opts: o[2].map(String), right: o[2].indexOf(right), n: String(right), short: 'clue ' + (oi + 1),
      why: 'The ' + d + ' must be in the ' + (o[1] ? 'tens' : 'ones') + ' place' + (o[1] ? '' : ', and only there') + ': page <b>' + right + '</b>.', pay: 'Page ' + right + '!' });
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Clue ' + (oi + 1), slip: 'page ' + right }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', u(56, true) + ' is worth 5 ?'),
      opts: ['It is 5 tens: 50.', 'Nothing. It is right.', 'It is worth 6.'], right: 0, n: '50',
      why: 'The 5 is in the tens place. 5 tens = 50.', pay: 'The place sets the worth!' }, 'learn', function () {
      PV.ask(sc, worth(5, 6, true, true, 'Fix it. What is the 5 worth?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(3, 8), ta = R(1, 7), tb = R(1, 8 - ta);
    G4.mixed(sc, [
      { kind: 'pad', n: 2 * a + 1, max: 2, say: 'Use the double. Then add 1.', show: BG(a + ' + ' + (a + 1) + ' = ?'), short: a + ' + ' + (a + 1), why: a + ' + ' + a + ' = ' + 2 * a + '. One more is <b>' + (2 * a + 1) + '</b>.' },
      { kind: 'pad', n: (ta + tb) * 10, max: 3, say: 'Add the tens.', show: BG(ta * 10 + ' + ' + tb * 10 + ' = ?'), short: ta * 10 + ' + ' + tb * 10, why: ta + ' tens + ' + tb + ' tens = <b>' + (ta + tb) * 10 + '</b>.' },
      G1M.count(R(11, 19), 'How many? Count them.'),
      I.worth()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can tell what a <em>digit is worth</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Your page hunt', home: 'Open a book to page 36. What is the 3 worth?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-pv1', skill: 'I can tell what a digit is worth.', builds: 'Level 1, Lesson 7: tens plus ones', game: { game: 'yard', skill: 'MATH.PV.L02.01' }, grower: { label: 'Pages', slots: 40 }, screens: S }); });
})();
