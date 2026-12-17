/* v2/app/g5-math/pv6a.js: Grade 5 Math, place value to the billions and powers of ten (MATH.PV.L06.01 on the map; 5.NBT.A.1-2).
   I can read and build numbers to the billions, and multiply and divide by powers of ten. Builds on g4-math pv5a (numbers to a million) and pv5b (each place is 10 times the next).
   Story: Avraham Avinu was told to look at the stars and count them; the boys count the biggest numbers they know: the moon, the sun, light, people.
   The place chart groups 10 places by period (billions, millions, thousands, ones; pv.js). Big moment: five sky numbers built from words. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/big-dipper-and-north-star.webp', alt: 'A night sky full of bright stars above rocky mountains', crowd: '/pics/core-math-pv0502-today.webp', crowdAlt: 'Two boys look out from a balcony at a huge crowd filling a stadium for a siyum',
    chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var P = function (k) { return '10<sup>' + k + '</sup>'; };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  /* number words to the billions: each period read like a small number, then its name */
  var words = function (n) { var per = ['', ' thousand', ' million', ' billion'], out = [], i = 0;
    while (n > 0) { var g = n % 1000; if (g) out.unshift(PV.words(g) + per[i]); n = Math.floor(n / 1000); i++; } return out.join(', ') || 'zero'; };
  /* a number with some zero places: digits d at random places, the rest 0 */
  var spread = function (len) { for (;;) { var s = ''; for (var i = 0; i < len; i++) s += i === 0 ? R(1, 9) : (Math.random() < .55 ? 0 : R(1, 9)); if (/0/.test(s.slice(1))) return +s; } };
  var I = {
    build: function (len) { len = len || R(8, 10); var n = spread(len); return { kind: 'words', places: len, n: n, say: 'Build it on the chart.', show: '<p class="num" style="text-align:center;font-size:26px;line-height:1.3">' + words(n) + '</p>', short: 'build ' + F(n),
      why: words(n) + ' is <b>' + F(n) + '</b>. Each period gets three places: an empty place gets 0.' }; },
    /* what is the red digit worth (millions and up) */
    worth: function (len) { len = len || R(9, 10); for (;;) { var s = String(spread(len)), i = R(0, len - 7); if (s[i] === '0') continue;
      var d = +s[i], p = len - 1 - i, v = d * Math.pow(10, p), str = F(+s), map = [], c = 0; for (var q = 0; q < str.length; q++) if (str[q] !== ',') map[c++] = q;
      var shown = str.split('').map(function (ch, k) { return k === map[i] ? '<span style="color:#e0452b">' + ch + '</span>' : ch; }).join('');
      return G4.shuf({ kind: 'pick', say: 'What is the red ' + d + ' worth?', show: B(shown), opts: G4.tens3(v, F), right: 0, n: F(v), short: 'the ' + d + ' in ' + str,
        why: 'The red ' + d + ' is in the ' + PV.PLACES10[10 - len + i] + ' place: <b>' + F(v) + '</b>.' }); } },
    pow: function (k) { k = k || R(2, 9); var n = Math.pow(10, k); return { kind: 'pad', n: n, max: 10, say: 'Write ' + P(k) + ' as a number.', show: Q(P(k) + ' = ?'), short: P(k),
      why: P(k) + ' is ' + k + ' tens multiplied: a 1 and ' + k + ' zeros. <b>' + F(n) + '</b>.' }; },
    zeros: function () { var k = R(3, 9), n = Math.pow(10, k), right = P(k);
      return G4.shuf({ kind: 'pick', say: 'Which is the same as ' + F(n) + '?', show: B(F(n)), opts: G4.near3(k, 2).map(P), right: 0, n: right, short: F(n) + ' as a power',
        why: F(n) + ' has ' + k + ' zeros, so it is <b>' + right + '</b>.' }); },
    mul: function () { var a = PV.pick([R(2, 9), R(12, 99), R(101, 999)]), k = R(2, 6), n = a * Math.pow(10, k); while (n >= 1e10) { k--; n = a * Math.pow(10, k); }
      return { kind: 'pad', n: n, max: 10, say: 'What is ' + F(a) + ' × ' + P(k) + '?', show: Q(F(a) + ' × ' + P(k) + ' = ?'), short: F(a) + ' × ' + P(k),
        why: '× ' + P(k) + ' moves every digit ' + k + ' places left. ' + k + ' zeros fill in: <b>' + F(n) + '</b>.' }; },
    div: function () { var a = PV.pick([R(2, 9), R(12, 99), R(101, 999)]), k = R(2, 6), n = a * Math.pow(10, k);
      return { kind: 'pad', n: a, max: 10, say: 'What is ' + F(n) + ' ÷ ' + P(k) + '?', show: Q(F(n) + ' ÷ ' + P(k) + ' = ?'), short: F(n) + ' ÷ ' + P(k),
        why: '÷ ' + P(k) + ' moves every digit ' + k + ' places right. ' + k + ' zeros drop off: <b>' + F(a) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: periods', n: 4, gen: function (k) { return [function () { return I.build(7); }, function () { return I.worth(9); }, function () { return I.build(8); }, function () { return I.pow(R(2, 4)); }][k](); } },
    { name: 'Level 2: powers of ten', n: 4, gen: function (k) { return [function () { return I.pow(); }, I.zeros, I.mul, I.div][k](); } },
    { name: 'Level 3: to the billions', n: 4, gen: function (k) { return [function () { return I.build(10); }, I.mul, function () { return I.worth(10); }, I.div][k](); } }
  ];
  var checkSet = function () { return [I.build(9), I.worth(), I.pow(), I.mul(), I.div(), I.build(10)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Count the stars', run: function (sc) {
    PV.show(sc, STAGE.say('Can you <em>count the stars</em>?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Avraham Avinu looked up at the stars.</p><p>He was told: count them, if you can!</p><p>Our galaxy has billions.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Count the stars', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Which number is one billion?', show: '', opts: ['1,000,000', '1,000,000,000', '1,000,000,000,000'], right: 1, n: '1,000,000,000',
      why: 'A thousand millions is a billion: a 1 and <b>9 zeros</b>, 1,000,000,000.', pay: 'One billion!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'words', places: 7, n: 4060200, say: 'Warm-up! Build it on the chart.', show: '<p class="num" style="text-align:center;font-size:26px">four million, sixty thousand, two hundred</p>', short: 'build 4,060,200',
      why: 'Four million, sixty thousand, two hundred is <b>4,060,200</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 35000, max: 7, say: 'Warm-up! What is 10 × 3,500?', show: Q('10 × 3,500 = ?'), why: 'Each digit moves one place left: <b>35,000</b>.' }, 'learn', PV.go);
  } });
  var periods = function (n, lit) { var s = F(n).split(','), names = ['billions', 'millions', 'thousands', 'ones'].slice(4 - s.length);
    return '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:6px 0">' + s.map(function (g, i) { return '<div style="text-align:center;padding:6px 10px;border-radius:12px;border:3px solid ' + (lit === i ? '#e0452b' : '#e3cf9e') + ';background:#fff8e6"><div style="font-size:34px;font-weight:800">' + g + '</div><small style="font-weight:800;color:#7a5a2e;text-transform:uppercase">' + names[i] + '</small></div>'; }).join('') + '</div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: periods', run: function (sc) {
    G4.worked(sc, 'Every three places make a <em>period</em>.', [periods(8100000000), periods(8100000000, 0), periods(8100000000, 1), periods(8100000000, 3)],
      ['People on Earth: about 8,100,000,000.', 'Read the left period: 8 billion.', 'Then the next: 100 million.', 'Empty periods are not read. Eight billion, one hundred million.'], '8,100,000,000: eight billion, one hundred million.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: powers of ten', run: function (sc) {
    G4.worked(sc, 'A <em>power of ten</em> counts the tens.', [B(P(3)), B(P(3) + ' = 10 × 10 × 10'), B(P(3) + ' = 1,000'), B(P(6) + ' = 1,000,000')],
      [P(3) + ': the small 3 is the exponent.', 'It means three 10s multiplied.', '10 × 10 × 10 = 1,000: three zeros.', 'So ' + P(6) + ' is a 1 and six zeros.'], 'The exponent tells how many zeros.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: times a power of ten', run: function (sc) {
    G4.worked(sc, '× ' + P(3) + ' moves digits <em>three places left</em>.', [B('35 × ' + P(3)), B('35 × 1,000'), B('35 × 1,000 = 35,000'), B('35,000 ÷ ' + P(3) + ' = 35')],
      ['35 × ' + P(3) + '. What is ' + P(3) + '?', P(3) + ' is 1,000.', 'Each digit moves three places left: 35,000.', 'Divide by ' + P(3) + ': three places right, 35.'], '35 × ' + P(3) + ' = 35,000.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each period gets three places.', false];
    var it = { kind: 'words', places: 9, n: 238900000, say: 'Build it on the chart.', show: '<p class="num" style="text-align:center;font-size:26px">two hundred thirty-eight million, nine hundred thousand</p>', short: 'build 238,900,000',
      why: 'Two hundred thirty-eight million, nine hundred thousand is <b>238,900,000</b>.' }; it.pay = '238,900,000!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The exponent counts the tens.', true];
    PV.ask(sc, { kind: 'who', say: 'What is ' + P(3) + '? Who\'s right?', show: B(P(3)),
      opts: [{ name: 'Dovid', say: '1,000', pic: PIC.dovid }, { name: 'Chaim', say: '30', pic: PIC.chaim }, { name: 'Eli', say: '100', pic: PIC.eli }], right: 0,
      why: P(3) + ' is 10 × 10 × 10 = <b>1,000</b>. Chaim did 10 × 3. Eli stopped at 10 × 10.', pay: 'Dovid is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Four zeros join the 6.', true];
    PV.ask(sc, { kind: 'pad', n: 60000, max: 10, say: 'What is 6 × ' + P(4) + '?', show: Q('6 × ' + P(4) + ' = ?'), short: '6 × ' + P(4), why: P(4) + ' is 10,000. 6 × 10,000 = <b>60,000</b>.', pay: '60,000!' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which period is the red digit in?', true]; PV.ask(sc, I.worth(10), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five sky numbers: [what, the number] (all real, rounded) */
  var ORD = [['Miles light goes in one second', 186000], ['Miles from Earth to the moon', 238900], ['Miles from Earth to the sun', 93000000], ['Seconds in about 32 years', 1000000000], ['People on Earth, about', 8100000000]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Sky numbers', run: function bigRun(sc) {
    var o = ORD[oi], L = String(o[1]).length; window.__big = { ask: true }; STAGE.item();
    var it = { kind: 'words', places: L, n: o[1], say: o[0] + '. Build it.', show: '<p class="num" style="text-align:center;font-size:26px;line-height:1.3">' + words(o[1]) + '</p>', short: 'build ' + F(o[1]), why: words(o[1]) + ' is <b>' + F(o[1]) + '</b>.' }; it.pay = F(o[1]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: F(o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five sky numbers. Build each one.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Four billion, six million. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"></div><div class="num" style="text-align:center;font-size:30px">4,600,000,000 ?</div>',
      opts: ['The 6 is in the wrong place.', 'He needs one more comma.', 'Nothing. It is right.'], right: 0, n: 'wrong place',
      why: '4,600,000,000 is four billion, six hundred million. Six million: 4,006,000,000.', pay: 'Each period has three places!' }, 'learn', function () {
      var it = { kind: 'words', places: 10, n: 4006000000, say: 'Fix it. Build it on the chart.', show: '<p class="num" style="text-align:center;font-size:26px">four billion, six million</p>', short: 'build 4,006,000,000', why: 'Four billion, six million is <b>4,006,000,000</b>.' };
      PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'ldiv', a: 852, b: 4, n: 213, r: 0, say: 'Divide 852 ÷ 4. Start on the left.', short: '852 ÷ 4', why: '8 ÷ 4 = 2. 5 ÷ 4 = 1, 1 left. 12 ÷ 4 = 3. <b>213</b>.' },
      { kind: 'mul2', a: 46, b: 23, n: 1058, say: 'Multiply 46 × 23.', short: '46 × 23', why: 'Row 1: 46 × 3 = 138. Row 2: 46 × 20 = 920. Add: <b>1,058</b>.' },
      { kind: 'pad', n: 480000, max: 7, say: 'What is 600 × 800?', show: Q('600 × 800 = ?'), why: '6 × 8 = 48, then four zeros: <b>480,000</b>.' },
      { kind: 'col', a: 70004, b: 2368, op: '-', n: 67636, say: 'Take away in columns.', short: '70,004 − 2,368', why: 'Trade across the zeros: <b>67,636</b>.' },
      I.mul()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can read numbers to the <em>billions</em>!', pic: PIC.crowd, alt: PIC.crowdAlt, title: 'Your sky numbers', home: 'Ask someone at home how many people live in your city. Write it in periods.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.crowd, PIC.crowdAlt]], id: 'g5-pv6a', skill: 'I can read and build numbers to the billions, and use powers of ten.', builds: 'Numbers to a million, and each place is 10 times the next', grower: { label: 'Stars counted', slots: 40 }, screens: S }); });
})();
