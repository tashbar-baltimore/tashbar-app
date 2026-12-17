/* v2/app/g3-math/div1.js: Grade 3 Math, Unit 1, Lesson 5, from 1.0 MATH.OPS.L04.07 ("Divide: share equally, or make equal groups").
   I can divide by sharing equally or by making equal groups. Builds on times1-4 (rows of the same; every fact to 10 x 10).
   Story: Ezra packs the Lag Ba'omer trip snacks. New kinds in pv.js: `deal` (tap a plate to deal it one cookie; fair = all the same)
   and `group` (tap the pile to fill bags of a set size). Counters are a real cookie photo (chocolate-chip-cookie-one), not drawn.
   Big moment: three different packing jobs (deal, bags, every fair way). Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd, CK = '/pics/chocolate-chip-cookie-one.webp';
  var PIC = { scene: '/pics/core-math-ops0407-today.webp', bench: '/pics/core-math-ops0409-today.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var BOYS = ['Ezra', 'Chaim', 'Avi', 'Dovid', 'Moshe', 'Yosef'];
  var shuf = function (a) { return a.sort(function () { return Math.random() - .5; }); };
  var I = {
    share: function (k, q) { k = k || R(2, 4); q = q || R(2, 5); var n = k * q; return { kind: 'deal', n: n, k: k, ans: q, pic: CK, who: BOYS.slice(0, k), say: 'Share ' + n + ' cookies among ' + k + ' boys.', short: n + ' ÷ ' + k,
      why: n + ' ÷ ' + k + ' = <b>' + q + ' each</b>. Check: ' + k + ' × ' + q + ' = ' + n + '.' }; },
    bags: function (g, b) { g = g || R(2, 5); b = b || R(2, 5); var n = g * b; return { kind: 'group', n: n, g: g, ans: b, pic: CK, say: n + ' cookies, ' + g + ' in a bag. How many bags?', short: n + ' ÷ ' + g,
      why: n + ' ÷ ' + g + ' = <b>' + b + ' bags</b>. Check: ' + b + ' × ' + g + ' = ' + n + '.' }; },
    kind: function () { var g = R(3, 5), b = R(3, 6), n = g * b, sh = R(0, 1),
        st = sh ? n + ' pens, ' + g + ' boys. How many each?' : n + ' pens, ' + g + ' in a box. How many boxes?';
      return { kind: 'pick', say: 'What kind of story is it?', show: '<p class="num" style="text-align:center;font-size:26px">' + st + '</p>', opts: ['Sharing among boys', 'Making groups of the same', 'Putting groups together'], keep: true, right: sh ? 0 : 1, n: sh ? 'sharing' : 'groups', short: 'which divide',
        why: sh ? 'We know the boys. Find each share: <b>sharing</b>.' : 'We know how many in each. Find the boxes: <b>groups</b>.' }; },
    fact: function () { var k = R(2, 9), q = R(2, 9), n = k * q; return { kind: 'pad', n: q, say: 'What is ' + n + ' ÷ ' + k + '?', show: '<div class="num" style="text-align:center">' + n + ' ÷ ' + k + ' = <span style="color:#e0452b">?</span></div>', short: n + ' ÷ ' + k,
      why: 'Share ' + n + ' among ' + k + ': ' + q + ' each. ' + k + ' × ' + q + ' = ' + n + '. <b>' + q + '</b>.' }; },
    fair: function (N) { N = N || PV.pick([12, 18, 24, 36]); var good = [], bad = [];
      for (var k = 2; k <= 9; k++) { if (N % k === 0 && N / k <= 12) good.push(k + ' boys, ' + N / k + ' each'); else bad.push(k + ' boys, ' + (Math.floor(N / k) + 1) + ' each'); }
      var find = shuf(good).slice(0, 3), cards = shuf(find.concat(shuf(bad).slice(0, 3)));
      return { kind: 'findall', cards: cards, find: find, say: 'Tap the fair ways to share ' + N + '.', short: 'fair ways for ' + N, why: 'Boys × each = ' + N + ': <b>' + find.join('; ') + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: share equally', n: 4, gen: function (k) { return [function () { return I.share(); }, I.fact, function () { return I.share(3, R(2, 4)); }, I.kind][k](); } },
    { name: 'Level 2: equal groups', n: 4, gen: function (k) { return [function () { return I.bags(); }, I.kind, function () { return I.bags(R(3, 5), R(2, 4)); }, I.fact][k](); } },
    { name: 'Level 3: both kinds', n: 4, gen: function (k) { return [function () { return I.fair(); }, I.fact, I.kind, I.fact][k](); } }
  ];
  var checkSet = function () { return [I.fact(), I.share(R(2, 3), R(2, 4)), I.fact(), I.bags(R(3, 4), R(2, 3)), I.kind(), I.fact()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Trip snacks', run: function (sc) {
    PV.show(sc, STAGE.say('Share among <em>3</em>, or <em>6</em>?') + '<img src="' + PIC.scene + '" alt="A boy shares a plate of cookies so each friend gets the same pile" style="display:block;max-width:100%;max-height:150px;margin:0 auto 6px;border-radius:12px">' +
      PV.pair([{ text: '18 cookies for <b>3</b> boys' }, { text: '18 cookies for <b>6</b> boys' }], 'Which way gives each boy more?', 'The question'));
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Trip snacks', run: function (sc) {
    var it = I.share(3, 3); it.say = 'Deal 9 cookies to 3 boys.'; it.pay = '3 each. Fair!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 18, say: 'Warm-up! What is 3 × 6?', show: '<div class="num" style="text-align:center">3 × 6 = <span style="color:#e0452b">?</span></div>', why: 'Double 6 is 12, one more 6: <b>18</b>.', pay: '18!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, say: 'Warm-up! 5 × ? = 20', show: '<div class="num" style="text-align:center">5 × <span style="color:#e0452b">?</span> = 20</div>', why: 'Count by 5s to 20: 5, 10, 15, 20. <b>4</b>.', pay: '4!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  var plates = function (k, q) { var c = ''; for (var i = 0; i < q; i++) c += '<span class="tk" style="background:url(' + CK + ') center/90% no-repeat #fff8e6;border:2px solid #e3cf9e"></span>';
    var h = ''; for (var j = 0; j < k; j++) h += '<div class="plate bag"><span class="pname">' + BOYS[j] + '</span><span class="pin">' + c + '</span></div>'; return '<div class="plates">' + h + '</div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: share equally', run: function (sc) {
    worked(sc, '<em>Share</em> equally: deal one at a time.', plates(3, 4), ['12 cookies, 3 boys.', 'Give one to each boy. Again. Again.', 'Each boy gets 4.', '12 ÷ 3 = 4. We say "12 divided by 3".'], '12 ÷ 3 = 4.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: equal groups', run: function (sc) {
    worked(sc, 'Or make <em>equal groups</em>.', plates(4, 3).replace(/Ezra|Chaim|Avi|Dovid/g, function (m) { return 'Bag ' + (['Ezra', 'Chaim', 'Avi', 'Dovid'].indexOf(m) + 1); }),
      ['12 cookies. 3 go in each bag.', 'Fill a bag. Fill another.', 'We fill 4 bags.', '12 ÷ 3 = 4 again!'], 'Both are divide.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: check with times', run: function (sc) {
    worked(sc, 'Check divide with <em>times</em>.', '<div class="num" style="text-align:center">12 ÷ 3 = 4 &nbsp; ↔ &nbsp; 3 × 4 = 12</div>',
      ['Divide undoes times.', '3 boys × 4 each = 12 cookies.', 'If it makes the whole, it is right.'], 'Times checks divide.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One to each boy. Then go around again.', false]; var it = I.share(4, 3); it.pay = '12 ÷ 4 = 3!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Check with times.', true];
    PV.ask(sc, { kind: 'who', say: '15 cookies, 3 boys. Who\'s right?', show: '<div class="num" style="text-align:center">15 ÷ 3</div>',
      opts: [{ name: 'Avi', say: '5 each', pic: PIC.avi }, { name: 'Chaim', say: '3 each', pic: PIC.chaim }, { name: 'Eli', say: '12 each', pic: PIC.eli }], right: 0,
      why: '3 boys × 5 each = 15. <b>5 each</b>. Chaim used the number of boys. Eli took away 3.', pay: 'Avi checked with times!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the pile. Count the full bags.', true]; var it = I.bags(4, 4); it.pay = '16 ÷ 4 = 4 bags!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Do we know the boys, or the bag size?', true]; PV.ask(sc, I.kind(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: three packing jobs for the trip, each a different move; a wrong move shows what it made */
  var JOBS = [function () { var it = I.share(4, 6); it.say = 'Bus 1: deal 24 cookies to 4 boys.'; return it; },
    function () { var it = I.bags(5, 4); it.say = 'Bus 2: 20 cookies, 5 in a bag.'; return it; },
    function () { var it = I.fair(36); it.say = 'Bus 3: tap the fair ways for 36.'; return it; },
    function () { var it = I.share(3, 5); it.say = 'Bus 4: deal 15 cookies to 3 boys.'; return it; }], ji = 0;
  S.push({ id: 'big', sec: 'build', label: 'Pack the buses', run: function bigRun(sc) {
    var it = JOBS[ji](); window.__big = { ask: true }; STAGE.item(); it.pay = 'Bus ' + (ji + 1) + ' is packed!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Bus ' + (ji + 1), slip: ji === 2 ? it.find.length + ' fair ways' : ['24 ÷ 4 = 6 each', '20 ÷ 5 = 4 bags', '', '15 ÷ 3 = 5 each'][ji] }); ji++; if (ji < JOBS.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.bench + '" alt="Friends share juice boxes on a bench" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Four buses. Pack each one fairly.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Pack the buses', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: '18 cookies. 3 boys or 6 boys?', show: '<div class="num" style="text-align:center">18 ÷ 3 = 6 &nbsp;·&nbsp; 18 ÷ 6 = 3</div>', opts: ['3 boys: more for each', '6 boys: more for each', 'The same'], right: 0, n: '3 boys',
      why: 'Fewer boys, bigger shares: <b>6 each</b> with 3 boys.', pay: 'Fewer boys, bigger shares!' }, 'learn', function () { PV.log.product.push({ who: 'Ezra\'s answer', slip: '3 boys: 6 each' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid shared 15 cookies: 6, 5, 4. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">6 · 5 · 4</div></div>',
      opts: ['Not equal. Each gets 5.', 'He needs more cookies.', 'Each gets 15.'], right: 0, n: 'not equal',
      why: 'Sharing means the same for each: 5, 5, 5.', pay: 'Fair means equal!' }, 'learn', function () {
      var it = I.share(3, 5); it.say = 'Fix it. Deal 15 to 3 boys.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 56, say: 'What is 7 × 8?', show: '<div class="num" style="text-align:center">7 × 8 = <span style="color:#e0452b">?</span></div>', why: '5 × 8 = 40, 2 × 8 = 16: <b>56</b>.' },
      { kind: 'pad', n: 81, say: 'What is 9 × 9?', show: '<div class="num" style="text-align:center">9 × 9 = <span style="color:#e0452b">?</span></div>', why: '90 − 9 = <b>81</b>.' },
      I.fact(),
      { kind: 'pad', n: 62, say: 'What is 91 − 29?', show: '<div class="num" style="text-align:center">91 − 29 = <span style="color:#e0452b">?</span></div>', why: 'Count up: 29 + 1 = 30, + 61 = 91. <b>62</b>.' }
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
    PV.show(sc, STAGE.say('Share it out, or make <em>groups</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="A boy shares a plate of cookies so each friend gets the same pile"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your trip snacks</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> share a snack fairly. Say the divide fact.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/g2m-cookies-cooling-rack.webp', 'Cookies cooling on a rack', 'cookies'], ['/pics/soft-pretzels-basket.webp', 'A basket of soft pretzels', 'pretzel'], ['/pics/core-math-ops0407-today.webp', 'A boy shares a plate of cookies']], id: 'g3-div1', skill: 'I can divide by sharing equally or by making equal groups.', builds: 'Every times fact to 10 × 10', grower: { label: 'Snack bags', slots: 40 }, screens: S }); });
})();
