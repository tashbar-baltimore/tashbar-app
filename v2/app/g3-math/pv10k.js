/* v2/app/g3-math/pv10k.js: Grade 3 Math, place value to 10,000 (MATH.PV.L04.02; Harcourt Grade 3 order, sources/math-workbooks.md).
   I can read and write numbers to 10,000. Builds on g2-math pv1 (hundreds, tens and ones) and pv2 (expanded form).
   Story: the seforim warehouse. Place-value discs (Singapore) replace the Grade 2 boxes: 10 hundreds trade for 1 thousand.
   Big moment: stock three shelves from the truck's slips, trading 10 hundreds for a thousand. Template: docs/v2-g2-math/LESSON-TEMPLATE.md.
   Scene (S1, seat L23-G3 2026-12-22): the seforim library; the truck's slip leans on the table in the picture and he builds it with discs (words, parts, or 1X hundreds to trade); new seforim stack beside the stool. */
(function () {
  var R = PV.rnd, F = PV.fmt;
  var PIC = { scene: '/pics/core-math-pv0401-today.webp', alt: 'A boy on a step stool looks along a very long shelf of seforim', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var num = function (z) { var n = R(1, 9) * 1000 + R(0, 9) * 100 + R(0, 9) * 10 + R(0, 9); if (z) { var a = String(n).split(''); a[R(1, 3)] = '0'; n = +a.join(''); } return n; };
  var parts = function (n) { var a = String(n).split('').map(Number), v = [1000, 100, 10, 1]; return a.map(function (d, i) { return d * v[i]; }).filter(function (x) { return x; }); };
  var PL = ['thousands', 'hundreds', 'tens', 'ones'];
  var big = function (t) { return '<div class="num" style="text-align:center">' + t + '</div>'; };
  /* the truck's slip, leaning on the table in the scene: the number he builds (S1, L23-G3 2026-12-22) */
  var tslip = function (html) { return '<div class="pv-rboard" style="left:1%;top:50%;width:19%;min-height:0;padding:3px 6px;white-space:normal;text-align:center;font:900 clamp(10px,1.35vw,18px)/1.15 system-ui,sans-serif;color:#3a2400;transform:rotate(-3deg)">' +
    '<span style="font-size:.7em;color:#7a5a2a">Truck slip</span><span>' + html + '</span></div>'; };
  var I = {
    discs: function (n) { n = n || num(R(0, 1)); return { kind: 'discs', n: n, places: 4, say: 'Make ' + F(n) + ' with discs.', short: 'make ' + F(n), why: F(n) + ' is <b>' + String(n).split('').map(function (d, i) { return d + ' ' + PL[i]; }).join(', ') + '</b>.' }; },
    words: function (n) { n = n || num(1); return { kind: 'chart', n: n, places: 4, say: 'Write the number.', show: '<div class="order" style="font-size:24px">' + PV.wordsL(n) + '</div>', short: PV.wordsL(n), why: PV.wordsL(n) + ' = <b>' + F(n) + '</b>. A 0 holds an empty place.' }; },
    stretch: function () { var n = num(R(0, 1)), p = parts(n); return { kind: 'pad', n: n, say: 'Put it together. What number?', show: big(p.map(F).join(' + ')), short: p.join(' + '), why: p.join(' + ') + ' = <b>' + F(n) + '</b>.' }; },
    worth: function () { var n = num(), s = String(n), k = R(0, 2); while (s[k] === '0') k = (k + 1) % 3; var w = +s[k] * [1000, 100, 10][k];
      return { kind: 'digits', num: n, right: k, n: w, say: 'Tap the digit worth ' + F(w) + '.', short: 'worth ' + F(w) + ' in ' + F(n), why: 'In ' + F(n) + ', the ' + s[k] + ' is in the ' + PL[k] + ': <b>' + F(w) + '</b>.' }; },
    value: function () { var n = num(), s = String(n), k = R(0, 2); while (s[k] === '0') k = (k + 1) % 3; var d = s[k], w = +d * [1000, 100, 10][k], pl = [1, 10, 100, 1000, 10000].filter(function (v) { return v !== [1000, 100, 10][k]; }).sort(function () { return Math.random() - .5; }), o = [w, +d * pl[0], +d * pl[1]].map(F);   /* two wrong places, from either side */
      return { kind: 'pick', say: 'What is the ' + d + ' worth?', show: big(s.split('').map(function (c, i) { return (i === s.length - 3 ? ',' : '') + (i === k ? '<span style="color:#e0452b">' + c + '</span>' : c); }).join('')), opts: o, right: 0, n: F(w), short: 'the ' + d + ' in ' + F(n), why: 'The ' + d + ' is in the ' + PL[k] + ' place: <b>' + F(w) + '</b>.' }; },
    /* acts with the discs (S1): read the words or the parts, or the truck's count, and build it */
    wordsD: function (n) { n = n || num(1); return { kind: 'discs', n: n, places: 4, sceneHtml: tslip(PV.wordsL(n)), say: 'Read the slip. Make the number with discs.', show: '<div class="order" style="font-size:22px">' + PV.wordsL(n) + '</div>', short: 'discs ' + PV.wordsL(n), why: PV.wordsL(n) + ' = <b>' + F(n) + '</b>.' }; },
    stretchD: function () { var n = num(R(0, 1)), p = parts(n); return { kind: 'discs', n: n, places: 4, sceneHtml: tslip(p.map(F).join(' + ')), say: 'Build this number with discs.', show: big(p.map(F).join(' + ')), short: 'discs ' + p.join(' + '), why: p.join(' + ') + ' = <b>' + F(n) + '</b>.' }; },
    tradeD: function () { var h = R(11, 19), t = R(1, 9), n = h * 100 + t * 10; return { kind: 'discs', n: n, places: 4, start: [0, h, t, 0], sceneHtml: tslip(h + ' hundreds, ' + t + (t === 1 ? ' ten' : ' tens')), say: 'Too many hundreds! Make each place 9 or less.', short: 'trade ' + h + ' hundreds', why: '10 hundreds = 1 thousand. ' + h + ' hundreds and ' + t + ' tens = <b>' + F(n) + '</b>.' }; },
    trade: function () { var h = R(11, 19), t = R(0, 9), n = h * 100 + t * 10; return { kind: 'pad', n: n, say: 'Trade, then write the number.', show: '<div class="order" style="font-size:24px">' + h + ' hundreds and ' + t + ' tens</div>', short: h + ' hundreds ' + t + ' tens', why: '10 hundreds = 1 thousand. ' + h + ' hundreds = 1 thousand ' + (h - 10) + ' hundreds: <b>' + F(n) + '</b>.' }; }
  };
  var KEPT = PV.keep(I, function (it) { return typeof it.n === 'number' && it.kind !== 'pick' ? PV.fmt(it.n) : null; });   /* the grower shows what he made */
  var shuf = function (it) { var o = it.opts.map(function (x, i) { return [x, i]; }).sort(function () { return Math.random() - .5; }); it.right = o.map(function (x) { return x[1]; }).indexOf(it.right); it.opts = o.map(function (x) { return x[0]; }); return it; };
  var val = function () { return shuf(I.value()); };
  var LEVELS = [
    { name: 'Level 1: build it', n: 2, gen: function (k) { return [function () { return I.discs(); }, I.worth, function () { return I.discs(num(1)); }, I.stretchD][k](); } },
    { name: 'Level 2: write it', n: 2, gen: function (k) { return [function () { return I.wordsD(); }, I.stretchD, val, function () { return I.words(); }][k](); } },
    { name: 'Level 3: trade and read', n: 2, gen: function (k) { return [I.tradeD, val, function () { return I.wordsD(); }, I.tradeD][k](); } }
  ];
  var checkSet = function () { return [I.words(), I.discs(num(1)), I.stretchD(), val(), I.tradeD(), I.wordsD()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The seforim warehouse', run: function (sc) {
    PV.show(sc, STAGE.say('Are they the <em>same</em>?') + '<img src="' + PIC.scene + '" alt="' + PIC.alt + '" style="display:block;max-width:100%;max-height:150px;margin:0 auto 6px;border-radius:12px">' +
      PV.pair([{ text: 'Shelf A: <b>2,400</b> seforim' }, { text: 'Shelf B: <b>2,040</b> seforim' }], 'Both have a 2 and a 4. Are they the same?', 'The question'));
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The seforim warehouse', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: '2,400 and 2,040. Same or not?', show: big('2,400 &nbsp; and &nbsp; 2,040'), opts: ['No: the 4 moved', 'Yes: same digits', 'Yes: both have a 0'], right: 0, n: 'not the same',
      why: 'In 2,400 the 4 is 4 hundreds. In 2,040 it is 4 tens.', pay: 'Where a digit sits tells its worth!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 607, say: 'Warm-up! What number is this?', show: big('6 hundreds, 0 tens, 7 ones'), why: '6 hundreds and 7 ones: <b>607</b>. The 0 holds the tens.', pay: '607!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 352, say: 'Warm-up! Put it together.', show: big('300 + 50 + 2'), why: '300 + 50 + 2 = <b>352</b>.', pay: '352!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  var dl = function (cls, n, lab) { var s = ''; for (var i = 0; i < n; i++) s += '<i class="disc ' + cls + '" style="display:inline-grid;margin:2px">' + lab + '</i>'; return s; };
  /* TEACH (1b, review l23g3-s1-fresh3): Watch me plays the way on the picture (PV.playDemo), then Together right after */
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: a new place', run: function (sc) {
    PV.playDemo(sc, '10 hundreds make <em>1 thousand</em>.', I.discs(1000), [
      { line: 'I put ten 100 discs.', sel: '[data-da="1"]', times: 10 },
      { line: '10 hundreds: I trade them.', sel: '[data-dt="1"]' },
      { line: 'One 1,000 disc. A new place, left of the hundreds.', wait: 1800 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Two 1,000 discs, four 100 discs, five 1 discs.', false]; var it = I.discs(2405); it.pay = '2,405 on the mat!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: read it', run: function (sc) {
    PV.playDemo(sc, 'Make <em>4,062</em>.', I.discs(4062), [
      { line: '4 thousands.', sel: '[data-da="0"]', times: 4 },
      { line: '0 hundreds: no discs. The 0 holds the place.' },
      { line: '6 tens.', sel: '[data-da="2"]', times: 6 },
      { line: '2 ones.', sel: '[data-da="3"]', times: 2 },
      { line: '<b>4,062</b>: four thousand sixty-two.', wait: 1800 }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Empty place? Write 0.', true]; PV.ask(sc, I.words(7009), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which place is the 5 in?', true];
    PV.ask(sc, { kind: 'who', say: 'How do we read 3,050? Who\'s right?', show: big('3,050'),
      opts: [{ name: 'Dovid', say: 'Three thousand five hundred', pic: PIC.dovid }, { name: 'Eli', say: 'Thirty fifty', pic: PIC.eli }, { name: 'Chaim', say: 'Three thousand fifty', pic: PIC.chaim }], right: 2,
      why: 'The 5 is in the tens: 50. <b>Three thousand fifty</b>. Eli lost the thousands.', pay: 'Chaim read each place!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: what each digit is worth', run: function (sc) {
    PV.playDemo(sc, 'What is each digit in <em>5,308</em> worth?', I.discs(5308), [
      { line: 'The 5 is in the thousands: 5,000.', sel: '[data-da="0"]', times: 5 },
      { line: 'The 3 is in the hundreds: 300.', sel: '[data-da="1"]', times: 3 },
      { line: '0 tens: no discs.' },
      { line: 'The 8 is 8 ones.', sel: '[data-da="3"]', times: 8 },
      { line: '<b>5,308 = 5,000 + 300 + 8</b>.', wait: 1800 }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say each place out loud first.', true]; PV.ask(sc, I.worth(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('You can read <em>thousands</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div>' + STAGE.finish(stars) + '</div></div>' +
      (PV.log.product.length ? '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your shelves</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' : '') +   /* no big moment in the lean lesson: no empty report (review 4) */
      '');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ lean: true, game: { game: 'yard', skill: 'MATH.PV.L04.02' }, shufPicks: true, scene: { pic: '/pics/core-math-pv0401-today.webp', alt: 'A boy on a step stool looks up at a very long shelf of seforim', grows: { drawn: true },   /* every first-try right answer adds a sefer to the stacks beside the stool (drawn below) */
      draw: function (grew) { var P = KEPT.slice(-20), k = P.length, h = '', C = ['#8e2f2f', '#2f4f8e', '#2f6b45', '#7a5a2a'];
        for (var i = 0; i < k; i++) { var col = Math.floor(i / 10), x = 47 + col * 7, y = 97 - (i % 10) * 2.6;
          h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="' + PV.keepTag + 'left:' + x + '%;top:' + y + '%;width:5.6%;height:2.4%;transform:translate(-50%,-50%);border-radius:2px;background:' + C[i % 4] + ';border:1px solid #2a1a0a;box-shadow:inset 0 -2px 0 #e6c56a">' + P[i] + '</span>'; }
        return h; } }, photos: [['/pics/core-math-pv0401-today.webp', 'A very long shelf of seforim'], ['/pics/core-gm-world-gemara.webp', 'A tall stack of seforim']], id: 'g3-pv10k', skill: 'I can read and write numbers to 10,000.', builds: 'Hundreds, tens and ones, and stretching a number', grower: { label: 'Seforim shelved', slots: 40 }, screens: S }); });
})();
