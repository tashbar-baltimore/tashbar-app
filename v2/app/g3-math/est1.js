/* v2/app/g3-math/est1.js: Grade 3 Math, Unit 2, Lesson 8, from 1.0 MATH.PV.L04.01 ("Round to the nearest 10 or 100").
   I can round a number to the nearest ten or hundred. Builds on Grade 2 place value (g2-math num1: numbers on a line) and times5 (tens).
   Story: Rabbi Toledano's class collects cans for families before Yom Tov. New kind `round` (pv.js): he puts the number on the line, then taps the nearer end.
   Scene (S1, seat L23-G3 2026-12-22): the can drive classroom; the line hangs on the wall in the picture, and each first-try right answer puts a can in the big box (drawn cans, scene.draw).
   Big moment: round each class's cans for the report; a wrong end shows how far each end is. Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/read-comp-food-drive.webp', eli: '/pics/core-f-cast-eli.webp', shmuli: '/pics/core-f-cast-shmuli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var BOX = [14, 2, 86, 23];   /* the rounding line hangs on the classroom wall in the scene (pv.js 'round' with box; S1) */
  var near10 = function (v) { return Math.floor(v / 10) * 10 + (v % 10 >= 5 ? 10 : 0); }, near100 = function (v) { return Math.floor(v / 100) * 100 + (v % 100 >= 50 ? 100 : 0); };
  var I = {
    ten: function (v, nop) { v = v || (R(1, 9) * 10 + PV.pick([1, 2, 3, 4, 6, 7, 8, 9])); if (v % 10 === 0) v++;   /* never a number that is already a ten (fresh review l23g3) */ var lo = Math.floor(v / 10) * 10, n = near10(v);
      return { kind: 'round', act: true, box: BOX, v: v, lo: lo, st: 1, n: n, nop: !!nop, say: 'Round ' + v + ' to the nearest ten.', short: v + ' → ten',
        why: v + ' is ' + (v - lo) + ' from ' + lo + ' and ' + (lo + 10 - v) + ' from ' + (lo + 10) + '. <b>' + n + '</b>.' }; },
    half: function (nop) { var v = R(1, 9) * 10 + 5, lo = v - 5; return { kind: 'round', act: true, box: BOX, v: v, lo: lo, st: 1, n: lo + 10, nop: !!nop, say: 'Round ' + v + ' to the nearest ten.', short: v + ' → ten',
      why: v + ' is right at halfway. Halfway rounds up: <b>' + (lo + 10) + '</b>.' }; },
    hund: function (v) { v = v || (R(1, 8) * 100 + R(1, 9) * 10 + R(0, 9)); if (Math.floor(v / 10) % 10 === 5 && v % 10 === 0) v++; var lo = Math.floor(v / 100) * 100, n = near100(v), t = Math.floor(v / 10) % 10;
      return { kind: 'round', act: true, box: BOX, v: v, lo: lo, st: 10, n: n, nop: true, say: 'Round ' + v + ' to the nearest hundred.', short: v + ' → hundred',
        why: 'The tens digit is ' + t + '. ' + (t >= 5 ? '5 or more rounds up' : '0 to 4 rounds down') + ': <b>' + n + '</b>.' }; },
    rounds: function (T) { T = T || PV.pick([30, 50, 70, 80]); var find = PV.pick([[T - 5, T - 3, T + 2, T + 4], [T - 4, T - 2, T + 1, T + 3], [T - 5, T - 1, T + 3, T + 4]]), near = [T - 6, T + 5, T - 8, T + 7];
      var cards = find.concat(near).map(String).sort(function () { return Math.random() - .5; });
      return { kind: 'findall', cards: cards, find: find.map(String), say: 'Tap every number that rounds to ' + T + '.', short: 'rounds to ' + T,
        why: 'From ' + (T - 5) + ' up to ' + (T + 4) + ' rounds to ' + T + ': <b>' + find.join(', ') + '</b>.' }; }
  };
  var KEPT = PV.keep(I, function (it) { return typeof it.n === 'number' && it.kind !== 'pick' ? PV.fmt(it.n) : null; });   /* the grower shows what he made */
  var LEVELS = [   /* F6: a short try of 6 on the can-drive wall; The Builders' Yard does the rest of the practice */
    { name: 'Tens', n: 2, gen: function (k) { return k ? I.half() : I.ten(); } },
    { name: 'Bigger numbers', n: 2, gen: function (k) { return k ? I.ten(R(101, 189)) : I.half(true); } },
    { name: 'Hundreds', n: 2, gen: function () { return I.hund(); } }
  ];
  var checkSet = function () { return [I.ten(), I.hund(), I.half(true), I.ten(R(11, 39), true), I.hund(), I.ten(R(61, 94))]; };   /* fresh review 2: some check items he places the number himself */

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The can drive', run: function (sc) {
    PV.show(sc, STAGE.say('Rabbi Toledano\'s class <em>collects cans</em>!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Boys pack cans and boxes of pasta into cardboard boxes while their rebbe tapes one shut"><div class="side">' +
      '<p>The cans go to families for Yom Tov.</p><p>They have 47 cans.</p><p>About how many is that?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The can drive', run: function (sc) {
    var it = I.ten(47); it.say = 'Is 47 nearer 40 or 50?'; it.pay = '50! Only 3 steps away.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 240, say: 'Warm-up! What is 6 × 40?', show: '<div class="num" style="text-align:center">6 × 40 = <span style="color:#e0452b">?</span></div>', why: '6 × 4 = 24. 24 tens = <b>240</b>.', pay: '240!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Warm-up! What does the 3 in 438 mean?', show: '<div class="num" style="text-align:center">4<span style="color:#e0452b">3</span>8</div>', opts: ['3 ones', '3 tens', '3 hundreds'], right: 1, n: '3 tens',
      why: 'Hundreds, tens, ones: the 3 is <b>3 tens</b>, 30.', pay: '3 tens!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  var line = function (v, lo, st) { return '<div class="num" style="text-align:center">' + lo + ' &nbsp;…&nbsp; <span style="color:#e0452b">' + v + '</span> &nbsp;…&nbsp; ' + (lo + 10 * st) + '</div>'; };
  /* TEACH (1b, review l23g3-s1-fresh3): for each way, Watch me plays it on the can-drive wall (PV.playDemo), then Together right after */
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: the nearer ten', run: function (sc) {
    PV.playDemo(sc, 'Round <em>72</em> to the nearest ten.', I.ten(72), [
      { line: 'I find 72. I tap it.', sel: '[data-rt="72"]' },
      { line: 'Back to 70: 2 steps. Up to 80: 8 steps.' },
      { line: '70 is nearer. 72 rounds to <b>70</b>.', mark: '[data-re="70"]', wait: 1800 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the ticks from the left end.', false]; var it = I.ten(64); it.pay = '60! 4 steps back.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: halfway', run: function (sc) {
    PV.playDemo(sc, 'Round <em>35</em> to the nearest ten.', I.half(), [
      { line: 'I find 35. I tap it.', sel: '[data-rt="35"]' },
      { line: '5 back to 30. 5 up to 40. It is halfway.' },
      { line: 'Halfway rounds up. 35 rounds to <b>40</b>.', mark: '[data-re="40"]', wait: 1800 }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Halfway rounds up.', false]; PV.ask(sc, I.half(), 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Is 25 at halfway?', true];
    PV.ask(sc, { kind: 'who', say: 'Round 25 to the nearest ten. Who\'s right?', show: '<div class="num" style="text-align:center">25</div>',
      opts: [{ name: 'Shmuli', say: '30: halfway rounds up', pic: PIC.shmuli }, { name: 'Eli', say: '20: it starts with 2', pic: PIC.eli }, { name: 'Avi', say: '25: it is already round', pic: PIC.avi }], right: 0,
      why: '25 is right at halfway. Halfway rounds up: <b>30</b>. Eli kept the tens digit. Avi did not round.', pay: 'Shmuli knows halfway!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: hundreds', run: function (sc) {
    PV.playDemo(sc, 'Round <em>238</em> to the nearest hundred.', I.hund(238), [
      { line: '238 is between 200 and 300.' },
      { line: 'The tens digit is 3. 0 to 4 rounds down.' },
      { line: '238 rounds to <b>200</b>.', mark: '[data-re="200"]', wait: 1800 }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look at the tens digit.', true]; PV.ask(sc, I.hund(262), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('You round to tens and <em>hundreds</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Boys pack cans and boxes of pasta into cardboard boxes"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your can report</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> count the cans in your kitchen. About how many, to the nearest ten?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ lean: true, game: { game: 'yard', skill: 'MATH.PV.L04.01' }, shufPicks: true, scene: { pic: PIC.scene, alt: 'Boys pack cans and boxes of pasta into cardboard boxes while their rebbe tapes one shut',
    /* every first-try right answer puts a can in the big box */
    grows: { drawn: true },   /* the cans are drawn by draw() below (no picture pieces) */
    draw: function (grew) { var P = KEPT.slice(-18), k = P.length, h = '', C = ['#c0392b', '#2e7a3c', '#d4a017'];
      for (var i = 0; i < k; i++) { var row = Math.floor(i / 9), x = 37 + (i % 9) * 3.9 + row * 1.9, y = 79 - row * 6;
        h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="' + PV.keepTag + 'left:' + x + '%;top:' + y + '%;width:3.7%;height:7%;transform:translate(-50%,-50%);border-radius:3px/6px;' +
          'background:linear-gradient(90deg,#8d9096,#e8e9ec 40%,#9a9ca1);box-shadow:inset 0 -6px 0 ' + C[i % 3] + ',inset 0 6px 0 ' + C[i % 3] + ',0 2px 3px rgba(0,0,0,.35)">' + P[i] + '</span>'; }
      return h; } }, photos: [['/pics/plain-tin-can.webp', 'A plain metal can standing on a table']], id: 'g3-est1', skill: 'I can round a number to the nearest ten or hundred.', builds: 'Numbers on a number line, and times tens', grower: { label: 'Cans counted', slots: 40 }, screens: S }); });
})();
