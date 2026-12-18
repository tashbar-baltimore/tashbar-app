/* v2/app/g2-math/num1.js: Grade 2 Math, Unit 7 (odd/even and arrays), Lesson 1, from 1.0 MATH.NUM (Grade 2 "Odd and even").
   I can tell if a number is odd or even. Builds on Unit 2 (doubles in add within 20) and Unit 1 (the ones place).
   Story: pairs of socks, then learning partners in the beis medrash. Counters are drawn as the math model; scenes come from the library. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-ops0404-today.webp', bm: '/pics/core-math-ops0406-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var OE = function (n) { return n % 2 ? 'odd' : 'even'; };
  var I = {
    pairs: function (lo, hi) { var n = R(lo, hi); return { kind: 'pairs', n: n, ansText: OE(n), say: 'Tap two at a time to make <em>pairs</em>.', short: 'pair up ' + n,
      why: n % 2 ? n + ' makes ' + Math.floor(n / 2) + ' pairs and 1 left: <b>odd</b>.' : n + ' makes ' + n / 2 + ' pairs, none left: <b>even</b>.' }; },
    look: function (lo, hi) { var n = R(lo, hi), o = PV.oe(n); return { kind: 'pick', say: 'Odd or even? Count the pairs.', show: '<div class="partshow">' + PV.toks(n, { rows: 2 }) + '</div>', opts: o.opts, right: o.right, keep: true, n: o.n, short: n + ' in two rows',
      why: n % 2 ? 'One has no partner: <b>odd</b>.' : 'Every one has a partner: <b>even</b>.' }; },
    digit: function () { return PV.oeAll(R(0, 1) ? 'odd' : 'even', R(11, 99), 11, 99); },
    double: function () { var h = R(2, 9), n = h * 2; return { kind: 'pad', act: 'onerow', n: h, say: 'Two equal rows make ' + n + '. Each row?', show: '<div class="partshow">' + PV.toks(n, { rows: 2 }) + '</div>', short: n + ' as a double',
      why: 'Two equal rows of ' + h + '. ' + h + ' + ' + h + ' = ' + n + '. <b>' + h + '</b>.' }; },
    skip: function () { var s = R(1, 6) * 2, seq = [s, s + 2, s + 4]; return { kind: 'pad', n: s + 6, say: 'Count by 2s. What comes next?', show: '<div class="num" style="text-align:center">' + seq.join(', ') + ', <span style="color:#e0452b">?</span></div>', short: 'count by 2s from ' + s,
      why: 'Add 2 each time: ' + (s + 4) + ' + 2 = <b>' + (s + 6) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: make pairs', n: 4, gen: function (k) { return [function () { return I.pairs(4, 7); }, function () { return I.pairs(6, 9); }, function () { return I.look(4, 10); }, function () { return I.pairs(8, 11); }][k](); } },
    { name: 'Level 2: doubles', n: 4, gen: function (k) { return [I.double, function () { return I.look(9, 16); }, function () { return I.pairs(11, 15); }, I.skip][k](); } },
    { name: 'Level 3: look at the ones', n: 4, gen: function (k) { return [I.digit, I.skip, I.double, I.digit][k](); } }
  ];
  var checkSet = function () { return [I.pairs(9, 15), I.look(10, 18), I.digit(), I.double(), I.skip(), I.digit()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Pairs of socks', run: function (sc) {
    PV.show(sc, STAGE.say('Laundry day! Every sock needs a <em>partner</em>.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="A small boy holds up his hands beside pairs of socks"><div class="side">' +
      '<p>Socks come in pairs.</p><p>Sometimes one is left over.</p><p>Can you tell before you look?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Pairs of socks', run: function (sc) {
    var it = I.pairs(6, 6); it.say = 'Pair up the socks!'; it.pay = 'Every sock has a partner!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 14, say: 'Warm-up! What is 7 + 7?', show: '<div class="num" style="text-align:center">7 + 7 = <span style="color:#e0452b">?</span></div>', why: 'A double: 7 + 7 = <b>14</b>.', pay: '14!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, say: 'Warm-up! How many ones in 58?', show: '<div class="num" style="text-align:center">5<span style="color:#e0452b">8</span></div>', why: '58 is 5 tens and <b>8</b> ones.', pay: '8 ones!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: even', run: function (sc) {
    worked(sc, '<em>Even</em>: everyone has a partner.', '<div class="partshow">' + PV.toks(8, { rows: 2 }) + '</div>', ['8 socks. Put them in pairs.', '4 pairs. None left over.', '8 is even.'], 'Even: no one left over.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: odd', run: function (sc) {
    worked(sc, '<em>Odd</em>: one is left over.', '<div class="partshow">' + PV.toks(7, { rows: 2 }) + '</div>', ['7 socks. Put them in pairs.', '3 pairs. One sock is alone.', '7 is odd.'], 'Odd: one left over.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the ones digit', run: function (sc) {
    worked(sc, 'Big numbers? Look at the <em>ones</em>.', '<div class="num" style="text-align:center">3<span style="color:#e0452b">6</span> &nbsp; 4<span style="color:#e0452b">7</span></div>',
      ['Even ones: 0, 2, 4, 6, 8.', 'Odd ones: 1, 3, 5, 7, 9.', '36 ends in 6. 36 is even.', '47 ends in 7. 47 is odd.'], 'The ones digit tells you.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap two. Then tap two more.', false]; var it = I.pairs(9, 9); it.say = 'Pair them with me. Odd or even?'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Look at the ones digit.', true];
    PV.ask(sc, { kind: 'who', say: 'Is 10 odd or even? Who\'s right?', show: '<div class="num" style="text-align:center">1<span style="color:#e0452b">0</span></div>',
      opts: [{ name: 'Avi', say: 'Even, look at the 0', pic: PIC.avi }, { name: 'Chaim', say: 'Odd, because 1 is odd', pic: PIC.chaim }, { name: 'Eli', say: 'Not odd or even: 2 digits', pic: PIC.eli }], right: 0,
      why: 'Look at the ones, not the tens. 0 is even. Every number is odd or even.', pay: 'Avi looked at the ones!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count one row.', true]; PV.ask(sc, I.double(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.ask(sc, I.digit(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: pair the boys at three tables into learning partners */
  var TB = [12, 9, 14, 7, 16], ti = 0;
  S.push({ id: 'big', sec: 'build', label: 'Learning partners', run: function bigRun(sc) {
    PV.tok(PIC.avi);   /* in the beis medrash the counters are boys, not socks */
    var n = TB[ti]; window.__big = { ask: true }; STAGE.item();
    var it = { kind: 'pairs', n: n, ansText: OE(n), say: 'Table ' + (ti + 1) + ': ' + n + ' boys. Make partners!', pay: n % 2 ? 'One boy learns with the Rebbi.' : 'Everyone has a partner!',
      why: n % 2 ? Math.floor(n / 2) + ' pairs and 1 left: <b>odd</b>.' : n / 2 + ' pairs, none left: <b>even</b>.' };
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: n + ' boys', slip: OE(n) }); ti++; if (ti < TB.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.bm + '" alt="Rows of shtenders in a beis medrash" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0;font-size:20px">Learning time in the beis medrash.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Learning partners', run: function (sc) {
    PV.tok(PIC.avi);
    var o10 = PV.oe(10); PV.ask(sc, { kind: 'pick', say: 'Now 10 boys. Odd or even?', show: '<div class="partshow">' + PV.toks(10, { rows: 2 }) + '</div>', opts: o10.opts, right: o10.right, keep: true, n: o10.n, why: '5 pairs: 5 + 5 = 10. Everyone has a partner: <b>even</b>.', pay: '10 is even!' }, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.tok();
    PV.ask(sc, { kind: 'pick', say: 'Naftali says 7 is even. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali"><div class="partshow">' + PV.toks(7, { rows: 2 }) + '</div></div>',
      opts: ['One is left over, so it is odd.', 'He needs more pairs.', '7 is a double.'], right: 0, n: 'one left over',
      why: '3 pairs and 1 alone. That makes 7 odd.', pay: 'One left over means odd!' }, 'learn', function () {
      var it = I.pairs(7, 7); it.say = 'Fix it. Pair the 7.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var TV = [6, 3, 8, 5];
    var items = [
      { kind: 'pad', act: 'gap', gi: 2, vi: TV[2], vj: TV[1], n: 5, say: 'How many more Apple than Lokshen?', show: '<div class="partshow">' + PV.bars(['Potato', 'Lokshen', 'Apple', 'Rice'], TV) + '</div>', why: 'Apple 8, Lokshen 3. 8 − 3 = <b>5</b>.' },
      { kind: 'pick', say: 'Count the sides. What shape is it?', show: '<div class="partshow">' + PV.poly(PV.SHP.hex) + '</div>', opts: ['triangle', 'quadrilateral', 'pentagon', 'hexagon'], right: 3, n: 'hexagon', why: '6 sides: a <b>hexagon</b>.' },
      { kind: 'count', coins: ['q', 'q', 'd', 'n'], n: 65, say: 'How much money?', why: '25, 50, 60, 65. <b>65¢</b>.' },
      I.digit()
    ];
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2c6aad">Mixed review · ' + (i + 1) + ' of 4</p>' }); };
    one();
  } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('I can tell <em>odd</em> from <em>even</em>!') +
      '<div class="donepic"><img src="' + PIC.bm + '" alt="Rows of shtenders in a beis medrash"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your learning partners</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> pair the socks. Odd or even?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ token: '/pics/g2m-sock-cutout.webp', photos: [['/pics/g2m-three-socks.webp','Three socks: gray, navy and blue'],['/pics/g2m-striped-socks.webp','A pair of striped wool socks']], id: 'g2-num1', skill: 'I can tell if a number is odd or even.', builds: 'Doubles, and the ones place', grower: { label: 'Sock pairs', slots: 40 }, screens: S }); });
})();
