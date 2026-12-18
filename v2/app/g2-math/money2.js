/* v2/app/g2-math/money2.js: Grade 2 Math, Unit 4 (measurement), Lesson 2, from 1.0 MATH.MEAS (Grade 2 "I can count coins and make change").
   I can make change from a dollar by counting up. Builds on Unit 4 Lesson 1 (count coins) and Unit 2 Lesson 3 (count up on a number line).
   Story: the boys run the class store for a chesed fund. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd, CV = PV.CV;
  var PIC = { scene: '/pics/core-math-frac0504-today.webp', pushka: '/pics/math-ops-class-pushka.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var big = function (s) { return '<div class="num" style="text-align:center;font-size:44px">' + s + '</div>'; };
  /* the store's goods: real photos from the shared library (Pixabay), so he sees what he sells */
  var ITEMS = [{ n: 'a pretzel', pic: '/pics/soft-pretzels-basket.webp' }, { n: 'a cup of juice', pic: '/pics/t2c-glass-apple-juice.webp' }, { n: 'a pencil', pic: '/pics/pencil-tip-green.webp' },
    { n: 'an eraser', pic: '/pics/m2-pink-eraser.webp' }, { n: 'a cookie', pic: '/pics/chocolate-chip-cookie-one.webp' }, { n: 'a notebook', pic: '/pics/open-lined-notebook.webp' }, { n: 'crayons', pic: '/pics/crayons-in-round-holder.webp' }];
  var IT = function (n) { return ITEMS.filter(function (x) { return x.n === n; })[0]; };
  var tag = function (p, what) { return what ? '<div class="story shop"><img src="' + what.pic + '" alt="' + what.n.replace(/^(a|an) /, '') + '"><div><p>' + what.n.charAt(0).toUpperCase() + what.n.slice(1) + '</p><p class="price"><b>' + p + '¢</b></p></div></div>' : ''; };
  var price = function (easy) { for (;;) { var p = easy ? R(3, 18) * 5 : R(21, 94); if (p % 10 !== 0 || easy) return p; } };
  var why = function (p) { var t = Math.ceil(p / 10) * 10, s = 'Count up from ' + p + '¢.';
    if (t > p) s += ' ' + p + ' to ' + t + ' is ' + (t - p) + '.'; if (t < 100) s += ' ' + t + ' to 100 is ' + (100 - t) + '.';
    return s + ' Change: <b>' + (100 - p) + '¢</b>.'; };
  var I = {
    hop: function (p, what) { return { kind: 'hop', from: p, to: 100, n: 100 - p, say: 'It costs ' + p + '¢. He pays $1. Hop to 100.', show: tag(p, what), short: p + '¢ from $1', why: why(p) }; },
    give: function (p, what) { return { kind: 'pay', n: 100 - p, from: p, say: (what ? 'He buys ' + what.n + ' for ' + p + '¢.' : 'It costs ' + p + '¢.') + ' Give change from $1.', show: tag(p, what), short: 'change ' + p, why: why(p) }; },
    story: function (p, what) { return { kind: 'pad', n: 100 - p, say: 'How much change?', short: p + '¢, paid $1',
      show: '<div class="story"><img src="' + what.pic + '" alt="' + what.n.replace(/^(a|an) /, '') + '"><div><p>' + PV.pick(['Dovid', 'Eli', 'Moshe', 'Yossi', 'Avi']) + ' buys ' + what.n + '.</p><p>It costs <b>' + p + '¢</b>.</p><p>He pays with <b>$1</b>.</p></div></div>', why: why(p) }; }
  };
  var LEVELS = [
    { name: 'Level 1: prices by 5s', n: 4, gen: function (k) { var p = price(true); return [I.hop, I.hop, I.give, I.story][k](p, PV.pick(ITEMS)); } },
    { name: 'Level 2: any price', n: 4, gen: function (k) { var p = price(false); return [I.hop, I.give, I.hop, I.story][k](p, PV.pick(ITEMS)); } },
    { name: 'Level 3: in your head', n: 4, gen: function (k) { var p = price(false), it = [I.story, I.give, I.story, I.story][k](p, PV.pick(ITEMS)); if (it.kind === 'pay') it.noTotal = true; return it; } }
  ];
  var checkSet = function () { return [I.story(price(true), PV.pick(ITEMS)), I.story(price(false), PV.pick(ITEMS)), I.give(price(false)), I.story(price(false), PV.pick(ITEMS)), I.hop(price(false)), I.story(price(false), PV.pick(ITEMS))]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The class store', run: function (sc) {
    PV.show(sc, STAGE.say('Today <em>you</em> run the class store!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="A boy counts a row of dimes beside stacks of pennies"><div class="side">' +
      '<p>A pretzel bag costs <b>65¢</b>.</p><p>Eli pays with <b>$1</b>.</p><p>How much change does he get?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The class store', run: function (sc) {
    var it = I.hop(65); it.say = 'Hop from 65 up to 100.'; it.pay = '35¢ change for Eli!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'count', coins: ['q', 'd', 'd', 'n', 'p'], n: 51, say: 'Warm-up! How much money?', why: '25, 35, 45, 50, 51. <b>51¢</b>.', pay: '51¢!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, say: 'Warm-up! What makes 100?', show: big('96 + <span style="color:#e0452b">?</span> = 100'), why: '97, 98, 99, 100: <b>4</b>.', pay: '4 more make 100.' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, a, steps, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + '<div id="wl"></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var draw = function () { var hs = steps.slice(0, k).reduce(function (x, y) { return x.concat(y); }, []), at = hs.reduce(function (x, y) { return x + y; }, a); PV.$('#wl').innerHTML = PV.hopline(a, 100, at, hs); };
    draw();
    var more = function () { k++; draw(); var li = PV.$$('.steps li')[k - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn', run: function (sc) {
    worked(sc, 'A dollar is <em>100¢</em>. Watch me.', 70, [[], [10, 10, 10], []],
      ['$1 is 100 cents. 4 quarters, or 10 dimes.', 'It costs 70¢. Count up by 10s: 80, 90, 100.', 'That is 30. Change: <b>30¢</b>.'], '70 + 30 = 100. Change: 30¢.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: any price', run: function (sc) {
    worked(sc, 'Now <em>65¢</em>. Count up.', 65, [[1, 1, 1, 1, 1], [10, 10, 10], []],
      ['First get to a round number: 66 ... 70. That is 5.', 'Then by 10s: 80, 90, 100. That is 30.', '5 + 30 = <b>35¢</b> change.'], '65 + 35 = 100. Change: 35¢.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: give the coins', run: function (sc) {
    var cs = ['n', 'd', 'd', 'd'];
    PV.show(sc, STAGE.say('Give change with <em>coins</em>. Count up as you give.') + '<div class="coins">' + cs.map(function (c) { return PV.coin(c, 'tabindex="-1"'); }).join('') + '</div><div class="runline">65 → 70 → 80 → 90 → 100</div>' +
      '<ul class="steps"><li class="on">Say the price: 65.</li><li class="on">A nickel: 70. Dimes: 80, 90, 100.</li><li class="on">The change is 5 + 10 + 10 + 10 = <b>35¢</b>.</li></ul>');
    PV.fb('ok', 'Store workers count up to make change.', false); PV.next();
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = I.hop(48); it.say = 'It costs 48¢. Hop to 50 first.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count up from 35 to 100.', true];
    PV.ask(sc, { kind: 'who', say: 'It costs 35¢. Paid $1. Who\'s right?', show: big('35¢ from $1'),
      opts: [{ name: 'Chaim', say: '60¢', pic: PIC.chaim }, { name: 'Eli', say: '75¢', pic: PIC.eli }, { name: 'Avi', say: '65¢', pic: PIC.avi }], right: 2,
      why: 'Count up: 35 to 40 is 5. 40 to 100 is 60. <b>65¢</b>. Chaim forgot the 5 small steps. Eli counted 35 to 40 as 15.', pay: 'Avi counted up: 65¢.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count up from 80 to 100.', true]; var it = I.give(80, IT('a cup of juice')); it.say = 'Juice is 80¢. Give change from $1.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.ask(sc, I.story(56, IT('a pencil')), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var BUY = [['Shmuli', IT('a cookie'), 45], ['Naftali', IT('a notebook'), 72], ['Chaim', IT('crayons'), 39], ['Eli', IT('a pretzel'), 85], ['Yossi', IT('a cup of juice'), 50]], bi = 0, fund = 0;
  S.push({ id: 'big', sec: 'build', label: 'Store is open', run: function bigRun(sc) {
    var b = BUY[bi], it = I.give(b[2], b[1]); it.say = b[0] + ' buys ' + b[1].n + ': ' + b[2] + '¢. Give change from $1.'; it.pay = 'Change given! ' + b[2] + '¢ goes to the chesed fund.';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } fund += b[2]; PV.log.product.push({ who: b[0], slip: b[1].n + ': ' + b[2] + '¢, change ' + (100 - b[2]) + '¢' }); bi++; if (bi < BUY.length) bigRun(sc); else PV.go(); },
      { head: '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Customer ' + (bi + 1) + ' of ' + BUY.length + '</p>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Store is open', run: function (sc) {
    PV.ask(sc, { kind: 'sum', n: 156, places: 3, say: 'The first three: how much for chesed?', show: big('45¢ + 72¢ + 39¢'), why: '45 + 72 = 117. 117 + 39 = 156. <b>156¢</b> = $1.56.', pay: '156¢: that is $1.56 for chesed!' }, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali gave 25¢ change for 85¢. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali"><div class="coins">' + PV.coin('q', 'tabindex="-1"') + '</div></div>',
      opts: ['Too much. 85 to 100 is 15¢.', 'Too little. He needs to give more.', 'He should give back the whole dollar.'], right: 0, n: 'too much',
      why: 'Count up: 85 to 90 is 5. 90 to 100 is 10. Change is 15¢, not 25¢.', pay: 'Count up before you give!' }, 'learn', function () {
      var it = I.give(85); it.say = 'Fix it. Give change for 85¢.'; it.pay = '15¢: a dime and a nickel.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(31, 89), b = R(11, a - 10); while (a % 10 >= b % 10) { a = R(31, 89); b = R(11, a - 10); }
    var items = [
      { kind: 'count', coins: ['q', 'q', 'd', 'n', 'n', 'p'], n: 71, say: 'How much money?', why: '25, 50, 60, 65, 70, 71. <b>71¢</b>.' },
      { kind: 'diff', n: a - b, places: 2, say: 'Take away.', show: big(a + ' − ' + b), why: PV.whySub(a, b) },
      { kind: 'sum', n: 623, places: 3, say: 'Add them.', show: big('365 + 258'), why: PV.whyAdd(365, 258) },
      I.story(price(false), PV.pick(ITEMS))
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
    PV.show(sc, STAGE.say('I can make <em>change</em>!') +
      '<div class="donepic"><img src="' + PIC.pushka + '" alt="The class tzedakah pushka"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your store sales</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> play store. Make change from a dollar.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/core-math-frac0504-today.webp', 'A boy counts dimes and pennies'], ['/pics/dollar-bills-and-coins.webp', 'Dollar bills with coins on top']], id: 'g2-money2', skill: 'I can make change from a dollar by counting up.', builds: 'Counting coins', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
