/* v2/app/g4-math/pv5d.js: Grade 4 Math, round big numbers to any place (MATH.PV.L05.02; Harcourt Grade 4: compare, order, round).
   I can round big numbers to any place. Builds on g3-math est1 (round to the nearest 10 or 100) and g4-math pv5c (compare big numbers).
   Story: the newspaper writes the siyum's crowd as "about" numbers. Rule: find the place, look one place to the right; 5 or more rounds up, less stays; zeros after.
   Big moment: round three crowd counts for the headline on the number line. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/core-math-pv0502-today.webp', alt: 'Two boys look out from a balcony at a huge crowd filling a stadium for a siyum', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var NM = { 1000: 'thousand', 10000: 'ten thousand', 100000: 'hundred thousand' }, RIGHT = { 1000: 'hundreds', 10000: 'thousands', 100000: 'ten thousands' };
  var rnd = function (v, p) { return Math.round(v / p) * p; };
  var mk = function (p, lo) { for (;;) { var v = R(lo || 10000, 989999); if (v % (p / 10) === 0) continue; var r = rnd(v, p); if (r !== Math.floor(v / p) * p || R(0, 1)) return v; } };
  var I = {
    line: function (p, v) { p = p || PV.pick([1000, 10000]); v = v || mk(p); var lo = Math.floor(v / p) * p, n = rnd(v, p), dgt = String(Math.floor(v / (p / 10)) % 10);
      return { kind: 'round', v: v, lo: lo, st: p / 10, nop: true, n: n, say: 'Round to the nearest ' + NM[p] + '.', short: 'round ' + F(v) + ' to the ' + NM[p],
        why: 'The ' + RIGHT[p] + ' digit is ' + dgt + '. ' + (+dgt >= 5 ? '5 or more: round up' : 'Less than 5: stay') + '. <b>' + F(n) + '</b>.' }; },
    pad: function (p) { p = p || PV.pick([1000, 10000, 100000]); var v = mk(p, p === 100000 ? 100000 : 10000), n = rnd(v, p), dgt = Math.floor(v / (p / 10)) % 10;
      return { kind: 'pad', n: n, max: 7, say: 'Round to the nearest ' + NM[p] + '.', show: B(F(v)), short: 'round ' + F(v) + ' to the ' + NM[p],
        why: 'Look at the ' + RIGHT[p] + ': ' + dgt + '. ' + (dgt >= 5 ? 'Round up' : 'Stay') + ', then zeros: <b>' + F(n) + '</b>.' }; },
    look: function () { var p = PV.pick([1000, 10000, 100000]), v = R(100000, 999999), s = String(v), k = 6 - String(p).length + 1;
      return { kind: 'digits', num: v, right: k, n: s[k], say: 'Tap the digit you look at.', show: '<p style="text-align:center;font-size:24px;margin:0">Round to the nearest <b>' + NM[p] + '</b>.</p>', short: 'look-at digit, ' + F(v) + ' to the ' + NM[p],
        why: 'To round to the ' + NM[p] + ', look one place right: the ' + RIGHT[p] + '. Tap the <b>' + s[k] + '</b>.' }; },
    nine: function () { var p = PV.pick([1000, 10000]), lo = (R(1, 8) * 10 + 9) * p, v = lo + R(5, 9) * p / 10 + R(1, p / 10 - 1), n = rnd(v, p);
      return { kind: 'pad', n: n, max: 7, say: 'Round to the nearest ' + NM[p] + '.', show: B(F(v)), short: 'round ' + F(v) + ' to the ' + NM[p],
        why: 'Round up: ' + F(lo) + ' becomes ' + F(n) + '. The 9 rolls over to the next place.' }; },
    which: function () { var t = R(2, 9) * 10000, cs = []; while (cs.length < 6) { var x = t + R(-9, 9) * 1000 + R(0, 999); if (x % 1000 === 500 || cs.indexOf(x) >= 0) continue; cs.push(x); }
      var find = cs.filter(function (x) { return rnd(x, 10000) === t; }); if (!find.length || find.length === cs.length) return I.which();
      return { kind: 'findall', cards: cs.map(F), find: find.map(F), say: 'Nearest ten thousand. Tap each that rounds to ' + F(t) + '.', short: 'rounds to ' + F(t), why: 'Nearest ten thousand ' + F(t) + ': from ' + F(t - 5000) + ' up to ' + F(t + 4999) + '. <b>' + find.map(F).join(', ') + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: on the number line', n: 4, gen: function (k) { return [function () { return I.line(1000); }, I.look, function () { return I.line(10000); }, function () { return I.pad(1000); }][k](); } },
    { name: 'Level 2: look one place right', n: 4, gen: function (k) { return [I.look, function () { return I.pad(10000); }, function () { return I.line(); }, function () { return I.pad(100000); }][k](); } },
    { name: 'Level 3: across a 9', n: 4, gen: function (k) { return [I.nine, I.which, function () { return I.pad(); }, I.nine][k](); } }
  ];
  var checkSet = function () { return [I.pad(1000), I.look(), I.pad(10000), I.nine(), I.which(), I.pad(100000)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The headline', run: function (sc) {
    PV.show(sc, STAGE.say('The newspaper wants an <em>about</em> number.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The ushers counted 92,718 people.</p><p>The headline says "About 93,000".</p><p>Is that right?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The headline', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Is 92,718 about 93,000?', show: B('92,718'), opts: ['Yes: 718 is past halfway', 'No: it rounds down to 92,000', 'No: it rounds down to 90,000'], right: 0, n: 'yes',
      why: '92,718 is between 92,000 and 93,000. 718 is past 500, halfway. So <b>about 93,000</b>.', pay: 'The headline is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'round', v: 460, lo: 400, st: 10, n: 500, say: 'Warm-up! Round to the nearest hundred.', why: '460 is past 450, halfway. <b>500</b>.', pay: '500!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'sign', a: 405360, b: 450360, n: '<', say: 'Warm-up! Tap the right sign.', pay: '405,360 < 450,360!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: on the line', run: function (sc) {
    G4.worked(sc, 'Round 34,672 to the <em>nearest thousand</em>.', B('34,000 ··· 34,500 ··· 35,000'),
      ['34,672 is between 34,000 and 35,000.', 'Halfway is 34,500.', '34,672 is past halfway.', 'It is nearer 35,000. About 35,000.'], '34,672 rounds to 35,000.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the rule', run: function (sc) {
    G4.worked(sc, 'The rule: <em>look one place right</em>.', B('<span style="text-decoration:underline">2</span><span style="color:#e0452b">6</span>8,415 → nearest hundred thousand'),
      ['Find the place: the hundred thousands, 2.', 'Look one place right: 6.', '5 or more: round up. 2 becomes 3.', 'Every place after it becomes 0: 300,000.'], '268,415 rounds to 300,000.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: across a 9', run: function (sc) {
    G4.worked(sc, 'Rounding up a <em>9</em>.', B('69,800 → nearest thousand'),
      ['The thousands digit is 9. Look right: 8.', 'Round up: 69 thousands become 70 thousands.', 'The 9 rolls over, like 69 + 1 = 70.', '69,800 rounds to 70,000.'], '69,800 rounds to 70,000.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which end is closer? Look at halfway.', false]; var it = I.line(1000, 57381); it.pay = 'About 57,000!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['What does 5 do?', true];
    PV.ask(sc, { kind: 'who', say: 'Round 45,500 to the nearest thousand.', show: B('45,500'),
      opts: [{ name: 'Dovid', say: '46,000. A 5 rounds up.', pic: PIC.dovid }, { name: 'Chaim', say: '45,000. It is right in the middle.', pic: PIC.chaim }, { name: 'Eli', say: '50,000. A 5 rounds up.', pic: PIC.eli }], right: 0,
      why: 'The hundreds digit is 5. 5 or more rounds up: <b>46,000</b>. Eli rounded to the ten thousands.', pay: 'Dovid knows: 5 rounds up!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the place first. Then step one to the right.', true]; PV.ask(sc, I.look(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look one place right. Then zeros.', true]; PV.ask(sc, I.pad(10000), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var HEAD = [[92718, 1000, 'Sunday'], [48350, 10000, 'Monday'], [137612, 10000, 'Tuesday'], [455000, 100000, 'Wednesday'], [99512, 1000, 'Thursday']], hi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Write the headlines', run: function bigRun(sc) {
    var o = HEAD[hi]; window.__big = { ask: true }; STAGE.item();
    var it = I.line(o[1], o[0]); it.say = o[2] + ': ' + F(o[0]) + '. Nearest ' + NM[o[1]] + '.'; it.pay = '"About ' + F(it.n) + '!"';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[2], slip: 'About ' + F(it.n) }); hi++; if (hi < HEAD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Each day of the siyum gets a headline.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid rounded 38,650 to the nearest thousand: 38,700.', show: G4.oopsShow(PIC.dovid, 'Dovid', '38,700 ?'),
      opts: ['He rounded to the hundred. It is 39,000.', 'He should round down to 38,000 instead.', 'He is right. Nothing needs fixing.'], right: 0, n: '39,000',
      why: 'Nearest thousand: look at the hundreds, 6. Round up: 39,000.', pay: 'Find the right place first!' }, 'learn', function () {
      var it = { kind: 'pad', n: 39000, max: 7, say: 'Fix it. Round to the nearest thousand.', show: B('38,650'), why: 'The hundreds digit is 6: round up. <b>39,000</b>.' }; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'rank', nums: [70450, 70045, 74050, 70540], say: 'Tap from <em>smallest</em> to <em>biggest</em>.', why: 'In order: <b>70,045 &lt; 70,450 &lt; 70,540 &lt; 74,050</b>.' },
      { kind: 'pad', n: 860, max: 7, say: 'What is 8,600 ÷ 10?', show: B('8,600 ÷ 10 = <span style="color:#e0452b">?</span>'), why: 'Every digit moves one place right: <b>860</b>.' },
      { kind: 'col', op: '-', a: 7312, b: 2847, n: 4465, say: 'Subtract in columns.', why: '7,312 − 2,847 = <b>4,465</b>.' },
      { kind: 'pad', n: 72, say: 'What is 8 × 9?', show: B('8 × 9 = <span style="color:#e0452b">?</span>'), why: '8 × 9 = <b>72</b>.' },
      I.pad()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Look one place right, then <em>round</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your headlines', home: 'Round the number of pages in a big sefer to the nearest hundred.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-pv5d', skill: 'I can round big numbers to any place.', builds: 'Rounding to 10 or 100, and comparing big numbers', grower: { label: 'Headlines written', slots: 40 }, screens: S }); });
})();
