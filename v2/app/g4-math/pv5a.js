/* v2/app/g4-math/pv5a.js: Grade 4 Math, read and write numbers to 1,000,000 (MATH.PV.L05.01; Harcourt Grade 4 order: place value to millions).
   I can read and write numbers to a million. Builds on g3-math pv10k (thousands, a 0 holds a place).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-45-PV 2026-12-21): the lesson teaches and checks; its game does the practice.
   The world (fund5.js): the new shul's building fund board, beside the building going up. The money on it is counted with discs,
   one column for each place. What he lays on the board IS the number.
   One move, two ways, each a Watch me then a Together:
     read it: the comma splits it in two groups; read the left group, say "thousand", read the right group (352,416).
     write it from words: put the discs for each word; a place with no discs gets a 0 (two hundred six thousand, forty = 206,040).
   The mistake taught head-on (check): forty thousand, six written 406 (the zeros dropped).
   Teach it again another way (L.reteach): two group cards, the thousands card and the ones card, three boxes each; then he writes one.
   Game half: The Builders' Yard (half.js, until G-SKI has a Grade 4 level). */
(function () {
  var R = PV.rnd, F = PV.fmt, W = PV.wordsL, D = F5.dig;
  var END = { pic: '/pics/core-math-pv0501-today.webp', alt: 'Two boys look up at the fund board beside the new shul being built' };
  var NAMES = ['Shimon', 'Yehuda', 'Avrumi', 'Tzvi', 'Naftali', 'Moishe', 'Ari', 'Binyomin'];
  var SEEN = [352416, 206040, 271438, 40006, 5081];
  /* a number to a million: k digits; z: zeros in the middle (1 or 2); never one the lesson already showed */
  var num = function (k, z) { for (var t = 0; ; t++) { var s = String(R(1, 9)); for (var i = 1; i < k; i++) s += R(1, 9);
      if (z) { var a = s.split(''); a[R(1, k - 1)] = '0'; if (z > 1) a[R(1, k - 1)] = '0'; s = a.join(''); }
      if (SEEN.indexOf(+s) < 0 || t > 40) return +s; } };
  var I = {
    /* lay the discs from the words (the main act) */
    words: function (n) { n = n || num(R(5, 6), R(1, 2)); return F5.make({ n: n, say: 'A gift came in. Put it on the board.', show: '<div class="order" style="font-size:22px;text-align:center">' + W(n) + '</div>', short: W(n) }); },
    /* lay the discs from the digits */
    digits: function (n) { n = n || num(6, R(0, 1)); return F5.make({ n: n, say: 'Put ' + F(n) + ' on the board.', short: 'make ' + F(n) }); },
    /* read the board and write the number */
    write: function () { var n = num(R(5, 6), R(0, 2)); return F5.write({ d: D(n), say: 'How much is on the board? Write it.', short: 'write ' + F(n) }); },
    /* tap the place of the digit worth an amount */
    worth: function () { var n = num(6, R(0, 1)), d = D(n), c; var g = 0; do { c = R(0, 5); } while ((!d[c] || d[c] === 1 && g++ < 40)); var w = d[c] * F5.VAL[c];
      return F5.tap({ rows: [d], ans: c, n: F(w), say: 'Which digit is worth ' + F(w) + '? Tap its place.', short: 'worth ' + F(w) + ' in ' + F(n), cue: 'Tap the top of a column.',
        why: 'In ' + F(n) + ', the ' + d[c] + ' is in the ' + F5.NAME[c] + ': ' + F5.pl(d[c], c) + ' = <b>' + F(w) + '</b>.' }); },
    /* which words match the board */
    read: function () { var n = num(6, 1), th = Math.floor(n / 1000), r = n % 1000, o = [W(n)];
      [W(Math.floor(n / 10000) % 10 === 9 ? n - 10000 : n + 10000), W(th * 100 + r % 100), W(th + r * 1000)].forEach(function (w) { if (o.length < 3 && o.indexOf(w) < 0 && w) o.push(w); });
      return G4.shuf({ kind: 'pick', say: 'Which words match the board?', opts: o, right: 0, n: W(n), short: 'read ' + F(n),
        keepDraw: function () { F5.board({ rows: [D(n)], digits: true }); },
        why: 'Read ' + F(th) + ', say "thousand", then read ' + r + ': <b>' + W(n) + '</b>.' }); },
    /* the usual mistake, on the board: zeros dropped */
    oops: function () { var t = R(2, 9) * 10, o = R(1, 9), n = t * 1000 + o, nm = NAMES[R(0, NAMES.length - 1)];
      return F5.make({ n: n, say: nm + ' wrote ' + W(n) + ' as ' + t + o + '. Put it right on the board.', short: 'oops ' + F(n),
        why: W(n) + ': ' + F5.pl(t / 10, 1) + ', then ' + F5.pl(o, 5) + '. The empty places get 0: <b>' + F(n) + '</b>, not ' + t + o + '.' }); }
  };
  var LEVELS = [
    { name: 'Put it on the board', n: 2, gen: function (k) { return k ? I.digits() : I.words(); } },
    { name: 'Read the board', n: 2, gen: function (k) { return k ? I.worth() : I.write(); } },
    { name: 'Zeros', n: 2, gen: function (k) { return k ? I.read() : I.words(num(6, 2)); } }
  ];
  var checkSet = function () { return [I.words(), I.worth(), I.oops(), I.write(), I.digits(), I.words(num(6, 2))]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: read and write <em>big numbers</em>.') + '<p class="hline">The shul fund counts its money with discs. Each column is a place.</p>');
    F5.board({ rows: [D(352416)], digits: true }); PV.next('Let\'s start');
  } });
  /* warm-up: thousands (Grade 3) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = F5.write({ d: D(5081), say: 'Warm-up. How much is on the board?', short: 'write 5,081', why: '5 thousands, 0 hundreds, 8 tens, 1 one: <b>5,081</b>.' }); it.pay = '5,081!';
    PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me read', run: function (sc) { var d = D(352416);
    F5.demo(sc, 'Watch me read the board.', [
      { rows: [d], glow: [0, 1, 2], line: '3 hundred thousands, 5 ten thousands, 2 thousands.' },
      { rows: [d], digits: true, glow: [0, 1, 2], line: 'This group says 352. Then I say "thousand".' },
      { rows: [d], digits: true, glow: [3, 4, 5], line: 'This group says 416.' },
      { rows: [d], digits: true, line: '352,416: three hundred fifty-two <b>thousand</b>, four hundred sixteen.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['2 discs of 100,000, then 7 discs of 10,000 ...', false];
    var it = I.digits(271438); it.pay = '271,438!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me write', run: function (sc) {
    F5.demo(sc, 'Watch me put <em>two hundred six thousand, forty</em>.', [
      { rows: [[2, 0, 0, 0, 0, 0]], line: '"Two hundred" thousand: 2 discs of 100,000.' },
      { rows: [[2, 0, 6, 0, 0, 0]], line: '"Six thousand": 6 discs of 1,000.' },
      { rows: [[2, 0, 6, 0, 4, 0]], line: '"Forty": 4 discs of 10.' },
      { rows: [[2, 0, 6, 0, 4, 0]], glow: [1, 3, 5], line: 'These places are empty.' },
      { rows: [[2, 0, 6, 0, 4, 0]], digits: true, glow: [1, 3, 5], line: 'Each empty place gets a 0: <b>206,040</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['"Forty thousand" is 4 discs of 10,000. "Six" is 6 discs of 1.', false];
    var it = I.words(40006); it.pay = '40,006!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can read and write <em>big numbers</em>!', pic: END.pic, alt: END.alt, title: 'The fund board', home: 'Find a number over 10,000 on a sign or in a newspaper. Read it aloud.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY: no discs. Two group cards, three boxes each: the thousands card, then the ones card. */
  var reteach = function (sc, back) { var n = num(6, 1), s = String(n), A = s.slice(0, 3), B = s.slice(3);
    var card = function (lab, g, col) { return '<div style="border:3px solid ' + col + ';border-radius:14px;padding:6px 10px;background:#fffdf5;text-align:center"><div style="font:800 15px system-ui;color:' + col + '">' + lab + '</div><div style="display:flex;gap:4px;justify-content:center">' +
      g.split('').map(function (x) { return '<b style="display:inline-block;width:36px;border:2px solid #c9b48e;border-radius:8px;font-size:30px">' + x + '</b>'; }).join('') + '</div></div>'; };
    PV.show(sc, STAGE.say('Let\'s <em>learn it again</em>. Another way: two cards.') + '<div style="display:flex;gap:14px;justify-content:center;align-items:end;flex-wrap:wrap">' + card('thousands', A, '#2c6aad') + '<b style="font-size:40px">,</b>' + card('ones', B, '#2e7a3c') + '</div>' +
      '<p class="hline">Read the blue card. Say "thousand". Read the green card.</p><p class="hline">' + W(+A) + ' <b>thousand</b>, ' + W(+B) + '.</p>');
    PV.next('Your turn', function () { var m = num(6, 2), sm = String(m); PV.nextHint = ['Blue card first: 3 boxes. Then the green card: 3 boxes.', false];
      PV.ask(sc, { kind: 'pad', n: m, max: 7, say: 'Write the number.', show: '<div class="order" style="font-size:22px;text-align:center">' + W(m) + '</div>', short: 'cards ' + F(m),
        why: 'Blue card: ' + sm.slice(0, 3) + '. Green card: ' + sm.slice(3) + '. <b>' + F(m) + '</b>.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: F5.SCENE, reteach: reteach, id: 'g4-pv5a', game: { game: 'yard', skill: 'MATH.PV.L05.01' }, skill: 'I can read and write numbers to a million.', builds: 'Numbers to 10,000',
    grower: { label: 'Gifts counted', slots: 20 }, screens: S }); });
})();
