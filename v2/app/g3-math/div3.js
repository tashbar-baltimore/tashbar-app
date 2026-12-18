/* v2/app/g3-math/div3.js: Grade 3 Math, divide by 1, 2, 5 and 10 with fact families (MATH.OPS.L04.12; Mrs. Khaver's Book 7).
   I can divide by 1, 2, 5 and 10, and use a fact family to check. Builds on g3-math div2 (a times question backwards) and g3-math times1 (times 0, 1, 2, 5, 10).
   Story: the class pushka is opened and the coins are stacked to count. Kinds: `findall` (every fact in the family), `pad` with act `upto`
   (count up by stacks until the total), `pad`. Big moment: five piles of coins, each stacked a different way. Part two: The Sky Bridges, level D1. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/math-ops-class-pushka.webp', alt: 'A rebbe holds the class tzedakah pushka while boys drop in coins', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var A = function (r, c) { return '<div class="partshow">' + PV.toks(0, { r: r, c: c }) + '</div>'; };
  /* coin stacks (MATH-G5 note): every counter is a penny, and each row starts with the coin it is worth */
  /* a picture over the coin screens (REV3, MATH-G5-FIX: hookb and we1 were words only) */
  var HEAD = function (line) { return { head: '<div class="guide"><img src="' + PIC.scene + '" alt="' + PIC.alt + '" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">' + line + '</p></div>' }; };
  var COIN = { 1: '/pics/g2m-coin-penny.webp', 2: '', 5: '/pics/g2m-coin-nickel.webp', 10: '/pics/g2m-coin-dime.webp' };
  var CA = function (r, c) { var h = PV.toks(0, { r: r, c: c }).split('<span class="tk"></span>').join('<span class="tk" style="background:url(' + COIN[1] + ') center/92% no-repeat #fff8e6"></span>');
    if (COIN[c]) h = h.split('<div class="tkrow">').join('<div class="tkrow"><img src="' + COIN[c] + '" alt="" style="width:40px;height:40px;margin-right:8px;flex:none">');
    return '<div class="partshow">' + h + '</div>'; };
  var big = function (t) { return '<div class="num" style="text-align:center">' + t + '</div>'; };
  var shuf = function (a) { return a.sort(function () { return Math.random() - .5; }); };
  var D = [1, 2, 5, 10];
  var WAY = { 1: 'Divide by 1: the number stays the same.', 2: 'Divide by 2: find half.', 5: 'Divide by 5: count by 5s.', 10: 'Divide by 10: take off the 0.' };
  var I = {
    /* n ÷ d for d = 1, 2, 5 or 10 */
    fact: function (d) { d = d || PV.pick(D); var q = R(2, 10), n = d * q; return { kind: 'pad', n: q, say: 'What is ' + n + ' ÷ ' + d + '?', show: big(n + ' ÷ ' + d + ' = <span style="color:#e0452b">?</span>'), short: n + ' ÷ ' + d,
      why: WAY[d] + ' ' + d + ' × ' + q + ' = ' + n + ', so <b>' + q + '</b>.' }; },
    /* tap every fact in the family; decoys swap a number */
    fam: function (a, b) { a = a || PV.pick([2, 5, 10]); b = b || R(3, 9); while (b === a) b = R(3, 9); var n = a * b,
        good = [a + ' × ' + b + ' = ' + n, b + ' × ' + a + ' = ' + n, n + ' ÷ ' + a + ' = ' + b, n + ' ÷ ' + b + ' = ' + a],
        bad = [n + ' ÷ ' + n + ' = ' + a, a + ' + ' + b + ' = ' + n, b + ' ÷ ' + a + ' = ' + n];
      return { kind: 'findall', cards: shuf(good.concat(bad)), find: good, say: 'Tap the family of ' + a + ', ' + b + ', ' + n + '.', short: 'family ' + a + ',' + b + ',' + n,
        why: 'The family of ' + a + ', ' + b + ' and ' + n + ': <b>' + good.join('; ') + '</b>.' }; },
    /* the missing number in a times fact */
    miss: function () { var d = PV.pick([2, 5, 10]), q = R(2, 10), n = d * q; return { kind: 'pad', n: q, say: 'What number is missing?', show: big('<span style="color:#e0452b">?</span> × ' + d + ' = ' + n), short: '? × ' + d + ' = ' + n,
      why: n + ' ÷ ' + d + ' = ' + q + '. So <b>' + q + '</b> × ' + d + ' = ' + n + '.' }; },
    /* count up by stacks */
    up: function (d, q) { d = d || PV.pick([2, 5, 10]); q = q || R(3, 7); var n = d * q; return { kind: 'pad', act: 'upto', k: d, total: n, n: q, say: n + '¢ in stacks of ' + d + '. How many stacks?', show: CA(Math.min(10, q + 2), d), short: n + ' ÷ ' + d,
      why: d + ' × ' + q + ' = ' + n + '. So ' + n + ' ÷ ' + d + ' = <b>' + q + '</b>.' }; },
  };
  var LEVELS = [
    { name: 'Level 1: divide by 10 and 5', n: 4, gen: function (k) { return [function () { return I.fact(10); }, function () { return I.up(5); }, function () { return I.fact(5); }, I.miss][k](); } },
    { name: 'Level 2: divide by 2 and 1', n: 4, gen: function (k) { return [function () { return I.fact(2); }, function () { return I.fact(1); }, function () { return I.up(2); }, I.miss][k](); } },
    { name: 'Level 3: fact families', n: 4, gen: function (k) { return [function () { return I.fam(); }, function () { return I.fact(); }, I.miss, function () { return I.fam(); }][k](); } }
  ];
  var checkSet = function () { return [I.fact(10), I.fact(5), I.fam(), I.fact(2), I.miss(), I.fact(1)]; };
  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The class pushka', run: function (sc) {
    PV.show(sc, STAGE.say('We open the class <em>pushka</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>It is full of coins.</p><p>We put them in stacks.</p><p>How many stacks?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The class pushka', run: function (sc) {
    var it = I.up(10, 4); it.say = '40¢ in dimes. How many dimes?'; it.pay = '4 dimes!'; PV.ask(sc, it, 'learn', PV.go, HEAD('The class pushka is full of dimes.'));
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 35, say: 'Warm-up! What is 7 × 5?', show: big('7 × 5 = <span style="color:#e0452b">?</span>'), why: '5, 10, 15, 20, 25, 30, 35: <b>35</b>.', pay: '35!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, say: 'Warm-up! 4 × 8 = 32. What is 32 ÷ 8?', show: big('32 ÷ 8 = <span style="color:#e0452b">?</span>'), why: 'Ask it backwards: 8 × 4 = 32. <b>4</b>.', pay: '4!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: by 10 and by 5', run: function (sc) {
    worked(sc, 'Divide by <em>10</em>, then by <em>5</em>.', big('60 ÷ 10 = 6<br>30 ÷ 5 = 6'), ['60¢ in dimes: 6 dimes.', 'Divide by 10: take off the 0.', '30¢ in nickels: count by 5s.', '5, 10, 15, 20, 25, 30: 6 nickels.'], '60 ÷ 10 = 6. 30 ÷ 5 = 6.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: by 2 and by 1', run: function (sc) {
    worked(sc, 'Divide by <em>2</em>, then by <em>1</em>.', big('14 ÷ 2 = 7<br>8 ÷ 1 = 8'), ['14 in stacks of 2: 7 stacks.', 'Half of 14 is 7.', '8 in stacks of 1: 8 stacks.', 'Divide by 1: it stays the same.'], 'By 2: half. By 1: the same.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: a fact family', run: function (sc) {
    worked(sc, 'One <em>fact family</em>, four facts.', big('5 × 7 = 35 &nbsp; 7 × 5 = 35<br>35 ÷ 5 = 7 &nbsp; 35 ÷ 7 = 5'), ['3 numbers: 5, 7 and 35.', 'Two times facts.', 'Two divide facts.', 'Know one, and you know all four.'], 'The family of 5, 7 and 35.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count up by 5s to 45.', false]; var it = I.up(5, 9); it.pay = '9 stacks!'; PV.ask(sc, it, 'learn', PV.go, HEAD('Now the nickels from the pushka.')); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Stacks of 1: how many stacks?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 9 ÷ 1? Who\'s right?', show: big('9 ÷ 1'),
      opts: [{ name: 'Avi', say: '9, one in each stack', pic: PIC.avi }, { name: 'Chaim', say: '1, because of the 1', pic: PIC.chaim }, { name: 'Eli', say: '0, nothing is left', pic: PIC.eli }], right: 0,
      why: '9 in stacks of 1 makes 9 stacks. 9 ÷ 1 = <b>9</b>. Eli mixed it up with take away.', pay: 'Avi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times and divide, with 2, 8 and 16.', true]; PV.ask(sc, I.fam(2, 8), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Take off the 0.', true]; var it = I.fact(10); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: five piles of coins, each stacked a different way (count up by the stack) */
  var ORD = [[10, 7, 'dimes'], [5, 8, 'nickels'], [2, 9, 'pairs'], [5, 6, 'nickels'], [10, 9, 'dimes']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Stack the coins', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.up(o[0], o[1]); it.say = 'Pile ' + (oi + 1) + ': ' + o[0] * o[1] + '¢ in ' + o[2] + '. How many?'; it.pay = o[1] + ' ' + o[2] + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0] * o[1] + '¢ in ' + o[2], slip: o[0] * o[1] + ' ÷ ' + o[0] + ' = ' + o[1] }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="' + PIC.alt + '" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Five piles from the pushka. Stack each one.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Stack the coins', run: function (sc) {
    var it = I.fam(5, 8); it.say = 'Tap the family of 5, 8, 40.';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'the family', slip: '5 × 8 = 40, 40 ÷ 5 = 8' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 50 ÷ 10 = 500. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">50 ÷ 10 = 500 ?</div></div>',
      opts: ['He added a 0. Divide takes one off.', 'He used 5 in place of 10.', 'He forgot to count by 5s.'], right: 0, n: 'added a 0',
      why: 'Times 10 adds a 0. Divide by 10 takes one off: 50 ÷ 10 = 5.', pay: 'Take off the 0!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 5, say: 'Fix it. What is 50 ÷ 10?', show: big('50 ÷ 10 = <span style="color:#e0452b">?</span>'), why: '10 × 5 = 50: <b>5</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 49, say: 'What is 7 × 7?', show: big('7 × 7 = <span style="color:#e0452b">?</span>'), why: '7 rows of 7: <b>49</b>.' },
      { kind: 'pad', n: 300, say: 'Round each to the nearest ten. About how much is 289 + 12?', show: big('289 + 12 ≈ <span style="color:#e0452b">?</span>'), why: '289 is about 290. 290 + 10 = <b>300</b>.' },
      { kind: 'pad', n: 6, say: 'What is 48 ÷ 8?', show: big('48 ÷ 8 = <span style="color:#e0452b">?</span>'), why: '8 × 6 = 48: <b>6</b>.' },
      I.fact(5)   /* today's skill in the mixed review (MISTAKES 7) */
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
    PV.show(sc, STAGE.say('Divide by <em>1, 2, 5 and 10</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your coin stacks</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> stack coins by 5s or 10s. Say the divide fact.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g3-div3', skill: 'I can divide by 1, 2, 5 and 10, and check with a fact family.', builds: 'Dividing with a times fact, and times 0, 1, 2, 5 and 10', grower: { label: 'Coins stacked', slots: 40 }, screens: S }); });
})();
