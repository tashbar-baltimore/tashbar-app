/* v2/app/g3-math/frac3b.js: Grade 3 Math, Unit 4, Lesson 13, from 1.0 MATH.FRAC.L04.03 ("Equal fractions cover the same amount").
   I can find equal fractions: the same share with a new name. Builds on frac3a (fractions on a number line).
   Story: pizza trays at the Chanukah party. New kind `fbar` (pv.js): the top tray shows a fraction; his tray is cut in more pieces; he shades until it covers the same.
   Big moment: make five shares fair; a wrong shade says how much he covered. Template: docs/v2-g2-math/LESSON-TEMPLATE.md.
   Scene (S1, seat L23-G3 2026-12-22): the story picture stays; the fraction model he works on sits on a board in it (PV.run board), and each first-try right answer adds a slice of pizza on the shelf. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-frac0403-today.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp', shmuli: '/pics/core-f-cast-shmuli.webp' };
  var PAIRS = [[1, 2, 4], [1, 2, 6], [1, 2, 8], [1, 3, 6], [2, 3, 6], [1, 4, 8], [3, 4, 8], [2, 4, 8], [1, 2, 10], [2, 5, 10]];
  var turn = 0, NM = { 2: 'half', 3: 'third', 4: 'fourth', 5: 'fifth' };
  var bars = function (d1, a1, d2, a2) { return '<div class="fbars"><div class="fbrow"><span class="fbl">' + a1 + '/' + d1 + '</span><div class="fbar">' + PV.fbarH(d1, a1) + '</div></div>' +
    '<div class="fbrow"><span class="fbl">' + a2 + '/' + d2 + '</span><div class="fbar mine">' + PV.fbarH(d2, a2) + '</div></div></div>'; };
  var I = {
    cover: function (p) { p = p || PV.pick(PAIRS); var a = p[0], b = p[1], d = p[2], n = a * d / b; return { kind: 'fbar', a: a, b: b, d: d, n: n, say: 'Shade the same as ' + a + '/' + b + '.', short: 'cover ' + p.join('/'),
      why: 'Each ' + NM[b] + ' is cut in ' + d / b + '. ' + a + ' × ' + d / b + ' = ' + n + ': <b>' + a + '/' + b + ' = ' + n + '/' + d + '</b>.' }; },
    name: function (p) { p = p || PV.pick(PAIRS); var a = p[0], b = p[1], d = p[2], n = a * d / b, t = d / b; return { kind: 'pad', n: n, say: a + '/' + b + ' = ?/' + d, short: 'name ' + p.join('/'),
      show: '<div class="num" style="text-align:center">' + a + '/' + b + ' = <span style="color:#e0452b">?</span>/' + d + '</div>', why: b + ' × ' + t + ' = ' + d + ', so ' + a + ' × ' + t + ' = <b>' + n + '</b>.' }; },
    same: function () { var p = PV.pick(PAIRS), a = p[0], b = p[1], d = p[2], ok = R(0, 1), n = ok ? a * d / b : a * d / b + PV.pick([-1, 1]); if (n < 1) { n = a * d / b; ok = 1; }
      var first = I.cover(p); first.say = 'Shade ' + a + '/' + b + ' in ' + d + ' pieces.';
      first.then = { kind: 'pick', say: 'Are ' + a + '/' + b + ' and ' + n + '/' + d + ' the same share?', show: '<div class="num" style="text-align:center">' + a + '/' + b + ' &nbsp; and &nbsp; ' + n + '/' + d + '</div>',
        opts: ['Yes, the same', 'No, ' + n + '/' + d + ' is more', 'No, ' + n + '/' + d + ' is less'], keep: true, right: ok ? 0 : (n * b > a * d ? 1 : 2), n: ok ? 'yes' : (n * b > a * d ? 'more' : 'less'), short: 'same ' + a + b + n + d,
        why: a + '/' + b + ' = ' + a * d / b + '/' + d + '. ' + (ok ? '<b>Yes</b>, the same.' : '<b>No</b>, ' + n + '/' + d + ' is ' + (n * b > a * d ? 'more' : 'less') + '.') }; return first; }
  };
  var LEVELS = [
    { name: 'Level 1: one piece', n: 4, gen: function (k) { return [function () { return I.cover([[1, 2, 4], [1, 2, 6], [1, 2, 8]][turn++ % 3]); }, function () { return I.cover([1, 3, 6]); }, function () { return I.cover([1, 4, 8]); }, function () { return I.cover([1, 2, 10]); }][k](); } },
    { name: 'Level 2: more than one piece', n: 4, gen: function (k) { return [function () { return I.cover(PV.pick([[2, 3, 6], [3, 4, 8], [2, 5, 10]])); }, I.same, function () { return I.name(); }, function () { return I.cover(); }][k](); } },
    { name: 'Level 3: times top and bottom', n: 4, gen: function (k) { return [function () { return I.name(); }, function () { return I.cover(); }, function () { return I.name(); }, I.same][k](); } }
  ];
  var checkSet = function () { return [I.cover([1, 2, 4]), I.name([1, 3, 6]), I.same(), I.cover([3, 4, 8]), I.name([2, 3, 6]), I.cover([1, 2, 6])]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Pizza for Chanukah', run: function (sc) {
    PV.show(sc, STAGE.say('Two <em>pizza shares</em>.') + '<img src="' + PIC.scene + '" alt="Two boys hold up pizza pieces to compare them, with one pizza cut in halves and one cut in quarters" style="display:block;max-width:100%;max-height:150px;margin:0 auto 6px;border-radius:12px">' +
      PV.pair([{ text: 'Nachman takes <b>1/2</b>.' }, { text: 'Dovid takes <b>2/4</b>.' }], 'The trays are the same size. Did Nachman get more?', 'The question'));
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Pizza for Chanukah', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Did Nachman get more?', show: bars(2, 1, 4, 2), opts: ['Nachman got more', 'The same', 'Dovid got more'], right: 1, n: 'the same',
      why: '2/4 covers just as much as 1/2: <b>the same</b>.', pay: 'The same! 2/4 = 1/2.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'fline', mode: 'place', d: 4, a: 3, say: 'Warm-up! Tap the mark for 3/4.', why: '4 jumps to 1. Count 3: <b>3/4</b>.', pay: '3/4!' }; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, say: 'Warm-up! What is 4 × 3?', show: '<div class="num" style="text-align:center">4 × 3 = <span style="color:#e0452b">?</span></div>', why: '4 × 3 = <b>12</b>.', pay: '12!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the same share', run: function (sc) {
    worked(sc, '1/2 and 2/4 cover the <em>same</em>.', bars(2, 1, 4, 2),
      ['The top tray: 1 of 2 pieces.', 'The bottom tray: 2 of 4 pieces.', 'They cover the same part.', '1/2 = 2/4.'], 'Same share, new name.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: cut every piece', run: function (sc) {
    worked(sc, 'Cut each piece in <em>3</em>.', bars(2, 1, 6, 3),
      ['1/2: each half is cut in 3.', 'Now 6 pieces. 3 are shaded.', 'Bottom × 3: 2 × 3 = 6.', 'Top × 3: 1 × 3 = 3. Not plus!'], '1/2 = 3/6.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: equivalent', run: function (sc) {
    worked(sc, 'Same share, new name: <em>equivalent</em>.', bars(3, 2, 6, 4),
      ['2/3 on top.', 'Cut each third in 2.', '2 × 2 = 4. 3 × 2 = 6.', '2/3 = 4/6. Equivalent!'], 'Times top and bottom by the same.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Shade until the two trays line up.', false]; var it = I.cover([1, 2, 4]); it.pay = '2/4 = 1/2!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Cut means times, not plus.', true];
    PV.ask(sc, { kind: 'who', say: 'Cut each half of 1/2 in 3. Who\'s right?', show: bars(2, 1, 6, 0),
      opts: [{ name: 'Avi', say: '4/5: add 3 to each', pic: PIC.avi }, { name: 'Shmuli', say: '3/6: times 3', pic: PIC.shmuli }, { name: 'Eli', say: '1/6: one piece of 6', pic: PIC.eli }], right: 1,
      why: 'Each half becomes 3 pieces: <b>3/6</b>. Cutting is times. Avi added. Eli counted only one piece.', pay: 'Shmuli multiplied!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times the bottom. Then the top.', true]; PV.ask(sc, I.same(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each third is 2 pieces.', true]; PV.ask(sc, I.cover([2, 3, 6]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: make five shares fair (five trays, each cut a different way) */
  var FAIR = [['Yossi', [1, 2, 8]], ['Meir', [2, 3, 6]], ['Ari', [3, 4, 8]], ['Dov', [2, 5, 10]], ['Shimon', [1, 4, 8]]], fi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Fair shares', run: function bigRun(sc) {
    var f = FAIR[fi]; window.__big = { ask: true }; STAGE.item();
    var it = I.cover(f[1]); it.say = f[0] + '\'s tray. Make it ' + f[1][0] + '/' + f[1][1] + '.'; it.pay = f[0] + ': ' + it.n + '/' + it.d + '. Fair!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: f[0], slip: f[1][0] + '/' + f[1][1] + ' = ' + it.n + '/' + it.d }); fi++; if (fi < FAIR.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="Two boys compare pizza pieces" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Each tray is cut differently. Give each boy a fair share.</p></div>' });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Shmuli says 1/2 = 2/3. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.shmuli + '" alt="Shmuli" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">1/2 = 2/3 ?</div></div>',
      opts: ['He added 1. Cut means times: 2/4.', '2/3 is the same as 1/2.', 'He should take away 1.'], right: 0, n: 'times',
      why: '1 + 1 and 2 + 1 is plus. Times both by 2: 2/4.', pay: 'Times, not plus!' }, 'learn', function () {
      var it = I.cover([1, 2, 6]); it.say = 'Fix it. Shade the same as 1/2.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      I.cover([3, 4, 8]),
      { kind: 'pad', n: 54, say: 'What is 9 × 6?', show: '<div class="num" style="text-align:center">9 × 6 = <span style="color:#e0452b">?</span></div>', why: '60 − 6 = <b>54</b>.' },
      { kind: 'pad', n: 9, say: 'What is 72 ÷ 8?', show: '<div class="num" style="text-align:center">72 ÷ 8 = <span style="color:#e0452b">?</span></div>', why: '8 × 9 = 72: <b>9</b>.' },
      { kind: 'pad', n: 600, say: 'About how much is 389 + 214?', show: '<div class="num" style="text-align:center">389 + 214 ≈ <span style="color:#e0452b">?</span></div>', why: '400 + 200 = <b>600</b>.' }
    ];
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2e7a3c">Mixed review<span class="lvl">' + (i + 1) + ' of ' + items.length + '</span></p>' }); };
    one();
  } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('Same share, new name: <em>equivalent</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Two boys hold up pizza pieces to compare them"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your fair shares</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> fold a paper in half, then again. How many fourths make 1/2?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, board: [3, 74, 97, 99],   /* every fraction model of the lesson sits on a board in the scene (S1) */
    scene: { pic: PIC.scene, alt: 'Two boys hold up slices of pizza over two pizzas on the table',
    /* every first-try right answer adds a slice of pizza on the shelf (drawn below) */
    grows: { drawn: true },
    draw: function (grew) { var k = Math.min(18, STAGE.state ? STAGE.state().filled : 0), h = '';
      for (var i = 0; i < k; i++) { var x = 3 + (i % 9) * 2.6, y = 8 + Math.floor(i / 9) * 6; h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="left:' + x + '%;top:' + y + '%;transform:translate(-50%,-50%);width:2.4%;aspect-ratio:1;clip-path:polygon(50% 100%,0 0,100% 0);background:linear-gradient(#c0392b 0 18%,#f5c542 18%)"></span>'; }
      return h; } }, photos: [['/pics/cheese-pizza-basil.webp', 'A cheese pizza with basil']], id: 'g3-frac3b', skill: 'I can find equal fractions: the same share with a new name.', builds: 'Fractions on a number line', grower: { label: 'Fair shares', slots: 40 }, screens: S }); });
})();
