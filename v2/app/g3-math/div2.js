/* v2/app/g3-math/div2.js: Grade 3 Math, Unit 1, Lesson 6, from 1.0 MATH.OPS.L04.02 ("Divide by asking a times question backwards").
   I can divide by asking a times question backwards. Builds on div1 (share, equal groups) and times4 (every fact to 10 x 10).
   Story: Akiva gets ready for the Seder. New act `upto` (pv.js): count up by rows of k until the total; the number of rows is the answer.
   Big moment: set three Seder tables by counting up, then prove 32 ÷ 8 = 4 with every fact that shows it. Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/seder-plate-simanim.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var A = function (r, c) { return '<div class="partshow">' + PV.toks(0, { r: r, c: c }) + '</div>'; };
  var shuf = function (a) { return a.sort(function () { return Math.random() - .5; }); };
  var I = {
    up: function (k, q, what) { k = k || R(3, 9); q = q || R(3, 7); var n = k * q; return { kind: 'pad', act: 'upto', k: k, total: n, n: q, say: n + ' ' + (what || 'cups') + ', ' + k + ' at each table. How many tables?', show: A(Math.min(10, q + 2), k), short: n + ' ÷ ' + k,
      why: k + ' × ' + q + ' = ' + n + '. So ' + n + ' ÷ ' + k + ' = <b>' + q + '</b>.' }; },
    torn: function () { var k = R(3, 9), q = R(3, 9), n = k * q; return { kind: 'pad', n: q, say: 'The label is torn. What is missing?', show: '<div class="num" style="text-align:center">' + k + ' × <span style="color:#e0452b">▢</span> = ' + n + '</div>', short: k + ' × ? = ' + n,
      why: k + ' times what makes ' + n + '? <b>' + q + '</b>.' }; },
    fact: function () { var k = R(3, 9), q = R(3, 9), n = k * q; return { kind: 'pad', n: q, say: 'What is ' + n + ' ÷ ' + k + '?', show: '<div class="num" style="text-align:center">' + n + ' ÷ ' + k + ' = <span style="color:#e0452b">?</span><br><span style="font-size:20px;color:#7a5a2a">Think: ' + k + ' × ? = ' + n + '</span></div>', short: n + ' ÷ ' + k,
      why: k + ' × ' + q + ' = ' + n + '. <b>' + q + '</b>.' }; },
    bare: function () { var k = R(3, 9), q = R(3, 9), n = k * q; return { kind: 'pad', n: q, say: 'What is ' + n + ' ÷ ' + k + '?', show: '<div class="num" style="text-align:center">' + n + ' ÷ ' + k + ' = <span style="color:#e0452b">?</span></div>', short: n + ' ÷ ' + k, why: k + ' × ' + q + ' = ' + n + '. <b>' + q + '</b>.' }; },
    inside: function () { var k = R(3, 9), q = R(3, 9), n = k * q, right = k + ' × ' + q + ' = ' + n, o = shuf([right, k + ' × ' + (q + 1) + ' = ' + n, (k + 1) + ' × ' + q + ' = ' + n]);
      return { kind: 'pick', say: n + ' ÷ ' + k + '. Which times fact is inside?', show: '<div class="num" style="text-align:center">' + n + ' ÷ ' + k + '</div>', opts: o, right: o.indexOf(right), n: right, short: 'fact in ' + n + ' ÷ ' + k, why: right + '. So ' + n + ' ÷ ' + k + ' = <b>' + q + '</b>.' }; },
    prove: function (k, q) { var n = k * q, find = k === q ? [k + ' × ' + q + ' = ' + n] : [k + ' × ' + q + ' = ' + n, q + ' × ' + k + ' = ' + n], add = [];   /* k = q: the turned fact is the same card, so it is shown once */ for (var i = 0; i < q; i++) add.push(k); find.push(add.join(' + ') + ' = ' + n);
      var cards = shuf(find.concat([k + ' + ' + q + ' = ' + (k + q), n + ' − ' + k + ' = ' + (n - k), k + ' × ' + (q - 1) + ' = ' + k * (q - 1)]));
      if (cards.some(function (c, i) { return cards.indexOf(c) !== i; })) throw new Error('div2 prove(): two cards the same');   /* maker check */
      return { kind: 'findall', cards: cards, find: find, say: 'Which facts prove ' + n + ' ÷ ' + k + ' = ' + q + '?', short: 'prove ' + n + ' ÷ ' + k, why: q + ' groups of ' + k + ' make ' + n + ': <b>' + find.join('; ') + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: count up', n: 4, gen: function (k) { return [function () { return I.up(); }, I.torn, function () { return I.up(); }, I.inside][k](); } },
    { name: 'Level 2: think times', n: 4, gen: function (k) { return [I.fact, I.torn, I.inside, I.fact][k](); } },
    { name: 'Level 3: divide fast', n: 4, gen: function (k) { return [I.bare, function () { return I.prove(R(3, 6), R(3, 4)); }, I.bare, I.bare][k](); } }
  ];
  var checkSet = function () { return [I.bare(), I.torn(), I.bare(), I.inside(), I.bare(), I.torn()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Ready for the Seder', run: function (sc) {
    PV.show(sc, STAGE.say('Getting ready for the <em>Seder</em>!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="A Seder plate with its foods for the Pesach Seder"><div class="side">' +
      '<p>Akiva\'s Haggados box has a torn label.</p><p>It says 6 × ▢ = 24.</p><p>What is missing?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Ready for the Seder', run: function (sc) {
    var it = I.up(6, 4, 'Haggados'); it.say = 'Count up by 6s to 24.'; it.pay = '4 rows! 6 × 4 = 24.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 42, say: 'Warm-up! What is 6 × 7?', show: '<div class="num" style="text-align:center">6 × 7 = <span style="color:#e0452b">?</span></div>', why: '5 × 7 = 35, plus 7: <b>42</b>.', pay: '42!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'deal', n: 12, k: 3, ans: 4, pic: '/pics/chocolate-chip-cookie-one.webp', who: ['Ezra', 'Chaim', 'Avi'], say: 'Warm-up! Share 12 among 3.', why: '12 ÷ 3 = <b>4 each</b>.' };
    it.pay = '4 each!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: times backwards', run: function (sc) {
    worked(sc, 'Divide asks a <em>times</em> question.', A(4, 6), ['24 Haggados. 6 at each table.', '24 ÷ 6 asks: 6 times what is 24?', 'Count up: 6, 12, 18, 24.', '4 rows. So 24 ÷ 6 = 4.'], '24 ÷ 6 = 4.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: forward and back', run: function (sc) {
    worked(sc, 'Times goes <em>forward</em>. Divide goes <em>back</em>.', '<div class="num" style="text-align:center">7 × 3 = 21 &nbsp; → &nbsp; 21 ÷ 3 = 7</div>',
      ['7 × 3 = 21.', 'Go back: 21 ÷ 3.', '3 times what is 21? 7.', 'So 21 ÷ 3 = 7.'], 'Same three numbers.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: a fact inside', run: function (sc) {
    worked(sc, 'Every divide has a <em>times fact</em> inside.', '<div class="num" style="text-align:center">36 ÷ 4 = ?</div>',
      ['Read it: 36 divided by 4.', 'Ask: 4 times what is 36?', '4 × 9 = 36.', 'So 36 ÷ 4 = 9.'], '36 ÷ 4 = 9.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Stop when you reach 35.', false]; var it = I.up(5, 7, 'matzah crackers'); it.say = '35 crackers, 5 on a plate. How many plates?'; it.pay = '7 plates!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which times fact has 6 and 24?', true];
    PV.ask(sc, { kind: 'who', say: '24 ÷ 6 = ? Who\'s right?', show: '<div class="num" style="text-align:center">24 ÷ 6</div>',
      opts: [{ name: 'Naftali', say: '18, because 24 − 6', pic: PIC.naftali }, { name: 'Eli', say: '3, because 6 × 3 = 18', pic: PIC.eli }, { name: 'Avi', say: '4, because 6 × 4 = 24', pic: PIC.avi }], right: 2,
      why: 'Divide asks 6 times what: <b>4</b>. Eli: 6 × 3 makes 18, not 24.', pay: 'Avi asked a times question!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count up by the first number.', true]; var it = I.torn(); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the fact with both numbers.', true]; PV.ask(sc, I.inside(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: set the Seder tables by counting up (3 orders), a wrong count shows what it made; then prove one with facts */
  var TB = [[9, 4, 'spoons'], [6, 5, 'cups'], [8, 3, 'Haggados'], [7, 4, 'pillows']], ti = 0;
  S.push({ id: 'big', sec: 'build', label: 'Set the Seder tables', run: function bigRun(sc) {
    var t = TB[ti]; window.__big = { ask: true }; STAGE.item();
    var it = I.up(t[0], t[1], t[2]); it.pay = t[1] + ' tables get ' + t[2] + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: t[0] * t[1] + ' ' + t[2], slip: t[0] * t[1] + ' ÷ ' + t[0] + ' = ' + t[1] }); ti++; if (ti < TB.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="A Seder plate with its foods" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Set each Seder table the same.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Set the Seder tables', run: function (sc) {
    var it = I.prove(8, 4); it.say = 'Prove 32 eggs fill 4 bowls of 8.'; it.pay = 'Proved!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: '32 eggs', slip: '4 bowls of 8' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says 36 ÷ 9 = 27. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">36 − 9 = 27 ?</div></div>',
      opts: ['He took away. Ask 9 × ? = 36.', 'He should add 9.', '36 ÷ 9 is 9.'], right: 0, n: 'ask a times question',
      why: '9 × 4 = 36. So 36 ÷ 9 = 4.', pay: 'Divide asks times!' }, 'learn', function () {
      var it = I.up(9, 4, 'spoons'); it.say = 'Fix it. Count up by 9s to 36.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 72, say: 'What is 8 × 9?', show: '<div class="num" style="text-align:center">8 × 9 = <span style="color:#e0452b">?</span></div>', why: '80 − 8 = <b>72</b>.' },
      { kind: 'group', n: 15, g: 5, ans: 3, pic: '/pics/chocolate-chip-cookie-one.webp', say: '15 cookies, 5 in a bag.', why: '15 ÷ 5 = <b>3 bags</b>.' },
      I.bare(),
      { kind: 'pad', n: 500, say: 'What is 250 + 250?', show: '<div class="num" style="text-align:center">250 + 250 = <span style="color:#e0452b">?</span></div>', why: '200 + 200 = 400, 50 + 50 = 100: <b>500</b>.' }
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
    PV.show(sc, STAGE.say('Divide: <em>times what</em> makes it?') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="A Seder plate with its foods for the Pesach Seder"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your Seder tables</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> ask a grown-up a divide fact. Answer with times.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/g2m-cookies-cooling-rack.webp', 'Cookies cooling on a rack', 'cookies'], ['/pics/seder-plate-simanim.webp', 'A Seder plate']], id: 'g3-div2', skill: 'I can divide by asking a times question backwards.', builds: 'Dividing by sharing, and the times facts', grower: { label: 'Seder places', slots: 40 }, screens: S }); });
})();
