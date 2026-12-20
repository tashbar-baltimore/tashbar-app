/* v2/app/g2-math/share0.js: Grade 2 Math, equal shares: sharing is dividing (MATH.OPS.L03.13).
   I can share equally so every friend gets the same. Builds on g2-math times0 (equal groups) and g2-math num2 (add equal rows).
   Story: Yossi shares his birthday treats with his friends in class. Kinds: `deal` (tap a plate to give it one; fair when all are the same),
   fair-or-not picks drawn Yes or No, `pad`. Big moment: five shares, each a different number of friends. Part two: The Sky Bridges, level H1. */
(function () {
  var R = PV.rnd, CK = '/pics/chocolate-chip-cookie-one.webp';
  var PIC = { scene: '/pics/core-math-ops0407-today.webp', alt: 'A boy shares a plate of cookies so each friend gets the same pile', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var BOYS = ['Yossi', 'Chaim', 'Avi', 'Dovid', 'Moshe'];
  var big = function (t) { return '<div class="num" style="text-align:center">' + t + '</div>'; };
  var plates = function (a) { return '<div class="plates">' + a.map(function (g) { return '<div class="plate bag">' + PV.toks(g) + '</div>'; }).join('') + '</div>'; };
  var I = {
    /* deal them out: tap a plate to give it one */
    deal: function (k, q) { k = k || R(2, 4); q = q || R(2, 5); var n = k * q; return { kind: 'deal', n: n, k: k, ans: q, pic: CK, who: BOYS.slice(0, k), say: 'Share ' + n + ' cookies with ' + k + ' boys.', short: n + ' for ' + k,
      why: 'Each boy gets <b>' + q + '</b>. Check: ' + k + ' groups of ' + q + ' = ' + n + '.' }; },
    /* is it fair? Yes about half the time (MISTAKES 3d) */
    fair: function () { var k = R(3, 4), q = R(2, 5), ok = R(0, 1), a = []; for (var i = 0; i < k; i++) a.push(q); if (!ok) { var j = R(0, k - 2); a[j]++; a[j + 1]--; }
      return { kind: 'pick', say: 'Is this a fair share?', show: plates(a), opts: ['Yes: each plate has ' + q, 'Yes: each plate has ' + (q + 1), 'No: one plate has ' + (q + 1) + ' cookies'],   /* the no choice is not shorter than the yes ones (MISTAKES 7c) */ right: ok ? 0 : 2, keep: true, n: ok ? 'fair' : 'not fair', short: 'fair? ' + a.join(','),
        why: ok ? 'Every plate has ' + q + ': <b>fair</b>.' : 'The plates have ' + a.join(', ') + ': <b>not fair</b>. Fair is ' + q + ' each.' }; },
    /* how many each? */
    each: function (k, q) { k = k || R(2, 5); q = q || R(2, 5); var n = k * q; return { kind: 'pad', n: q, say: n + ' cookies. ' + k + ' boys. How many each?', show: big(n + ' shared by ' + k + ' = <span style="color:#e0452b">?</span> each'), short: n + ' by ' + k,
      why: 'Give one at a time until they are gone. Each gets <b>' + q + '</b>. ' + k + ' × ' + q + ' = ' + n + '.' }; },
    /* can it be shared fairly? Yes about half the time */
    can: function () { var k = R(2, 3), q = R(2, 5), ok = R(0, 1), n = k * q + (ok ? 0 : R(1, k - 1)), left = n % k, no = (ok ? [1, 2] : [left, left > 1 && R(0, 1) ? left - 1 : left + 1]).sort(function (x, y) { return x - y; });
      return { kind: 'pick', say: 'Can ' + k + ' boys share ' + n + ' fairly?', show: PV.toks(n) + big(n + ' cookies, ' + k + ' boys'), opts: ['Yes: none left over'].concat(no.map(function (x) { return 'No: ' + x + (x === 1 ? ' is' : ' are') + ' left over'; })), right: ok ? 0 : 1 + no.indexOf(left), keep: true, n: ok ? 'yes' : 'no', short: 'can ' + n + '/' + k,
        why: ok ? n + ' makes ' + k + ' groups of ' + q + ': <b>yes</b>.' : k + ' groups of ' + q + ' is ' + k * q + '. <b>' + left + ' is left over</b>.' }; },
    /* back to times: how many were there? */
    total: function () { var k = R(2, 5), q = PV.pick([2, 5, 10]); return { kind: 'pad', n: k * q, say: k + ' boys got ' + q + ' each. How many in all?', show: plates(rep(q, k)), short: k + ' got ' + q,
      why: k + ' groups of ' + q + ': <b>' + k * q + '</b>.' }; }
  };
  function rep(v, k) { var a = []; for (var i = 0; i < k; i++) a.push(v); return a; }
  var LEVELS = [
    { name: 'Level 1: deal them out', n: 4, gen: function (k) { return [function () { return I.deal(2, R(2, 4)); }, I.fair, function () { return I.deal(3, R(2, 4)); }, function () { return I.each(2); }][k](); } },
    { name: 'Level 2: fair shares', n: 4, gen: function (k) { return [function () { return I.each(); }, I.can, function () { return I.deal(4, R(2, 3)); }, I.fair][k](); } },
    { name: 'Level 3: share and check', n: 4, gen: function (k) { return [function () { return I.each(R(3, 5)); }, I.total, I.can, function () { return I.deal(); }][k](); } }
  ];
  var checkSet = function () { return [I.each(), I.fair(), I.deal(), I.can(), I.total(), I.each()]; };
  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Birthday treats', run: function (sc) {
    PV.show(sc, STAGE.say('Yossi brings <em>treats</em> to class!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>He has 12 cookies.</p><p>He shares with his friends.</p><p>Each friend gets the same.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Birthday treats', run: function (sc) {
    var it = I.deal(3, 4); it.say = 'Share 12 cookies with 3 boys.'; it.pay = '4 each. Fair!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = I.total(); it.say = 'Warm-up! How many in all?'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 15, say: 'Warm-up! Count by 5s.', show: big('5, 10, <span style="color:#e0452b">?</span>'), why: '10 + 5 = <b>15</b>.', pay: '15!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: deal them out', run: function (sc) {
    worked(sc, 'Share by <em>dealing</em> one at a time.', plates([2, 2, 2]), ['6 cookies. 3 boys.', 'One for you, one for you, one for you.', 'Again: one more each.', 'All gone. 2 each.'], '6 shared by 3 is 2 each.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: fair means the same', run: function (sc) {
    worked(sc, '<em>Fair</em> means every plate is the same.', plates([3, 3, 2]), ['Look at each plate.', '3, 3 and 2.', 'One plate has less.', 'Not fair! Fair is the same on each.'], 'Fair: the same on every plate.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: check with groups', run: function (sc) {
    worked(sc, 'Check a share with <em>groups</em>.', plates([4, 4, 4]), ['12 shared by 3 boys.', 'Each boy gets 4.', 'Check: 3 groups of 4.', '4, 8, 12. It works!'], '12 shared by 3 is 4 each.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: left over', run: function (sc) {
    worked(sc, 'Sometimes one is <em>left over</em>.', plates([3, 3]) + '<div style="text-align:center;margin-top:6px">' + PV.toks(1) + ' <b>left over</b></div>', ['7 cookies. 2 boys.', 'Deal them: 3 each.', 'One cookie is left.', 'So 7 is not fair for 2 boys.'], '7 shared by 2: 3 each, 1 left over.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One for each boy, again and again.', false]; var it = I.deal(2, 4); it.pay = '4 each!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Look at each plate.', true];
    PV.ask(sc, { kind: 'who', say: 'Is this fair? Who\'s right?', show: plates([4, 3, 5]),
      opts: [{ name: 'Avi', say: 'No, the plates are not the same', pic: PIC.avi }, { name: 'Chaim', say: 'Yes, everyone got some', pic: PIC.chaim }, { name: 'Eli', say: 'Yes, there are 3 plates', pic: PIC.eli }], right: 0,
      why: '4, 3 and 5 are not the same: <b>not fair</b>. Fair is 4 each. 3 plates is not 3 the same.', pay: 'Avi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Think: 3 groups of what make 15?', true]; var it = I.each(3, 5); it.pay = '5 each!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Deal them out. Is any left?', true]; PV.ask(sc, I.can(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: five shares for five tables, each a different number of boys */
  var ORD = [[2, 5, 'pretzels', '/pics/cn-food-pretzel.webp'], [3, 3, 'cookies', CK], [4, 2, 'muffins', '/pics/cn-food-muffin.webp'], [5, 2, 'apples', '/pics/cn-food-apple.webp'], [3, 5, 'bagels', '/pics/cn-food-bagel.webp']], oi = 0;  /* each table deals its own treat (MATH-G5 note) */
  S.push({ id: 'big', sec: 'build', label: 'Share the treats', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.deal(o[0], o[1]); it.pic = o[3]; it.say = 'Table ' + (oi + 1) + ': share ' + o[0] * o[1] + ' ' + o[2] + '.'; it.pay = o[1] + ' ' + o[2] + ' each!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0] * o[1] + ' ' + o[2] + ', ' + o[0] + ' boys', slip: o[1] + ' each' }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="' + PIC.alt + '" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Five tables. Share fairly at each one.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Share the treats', run: function (sc) {
    var it = I.each(2, 10); it.say = '20 stickers. 2 boys. How many each?'; it.pay = '10 each!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: '20 stickers, 2 boys', slip: '10 each' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid shared 9 cookies. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"></div>' + plates([4, 3, 2]),
      opts: ['The plates are not the same.', 'He needs to bake more cookies.', 'Nothing. It is fair.'], right: 0, n: 'not the same',
      why: '4, 3 and 2 are not the same. Fair is 3 each.', pay: 'Fair means the same!' }, 'learn', function () {
      var it = I.deal(3, 3); it.say = 'Fix it. Share 9 cookies with 3 boys.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 30, say: 'What is 3 × 10?', show: big('3 × 10 = <span style="color:#e0452b">?</span>'), why: '10, 20, 30: <b>30</b>.' },
      { kind: 'pad', n: 58, say: 'What is 73 − 15?', show: big('73 − 15 = <span style="color:#e0452b">?</span>'), why: '73 − 10 = 63. 63 − 5 = <b>58</b>.' },
      { kind: 'count', coins: ['d', 'd', 'n', 'n', 'p'], n: 31, say: 'How much money?', why: '10, 20, 25, 30, 31: <b>31¢</b>.' },
      I.can()   /* today's skill in the mixed review (MISTAKES 7); not each(), which the check opens with (MISTAKES 3f) */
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
    PV.show(sc, STAGE.say('Fair shares: the <em>same</em> for each!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your fair shares</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> share a snack fairly with your brothers.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/chocolate-chip-cookies.webp', 'A white bowl full of chocolate chip cookies'], ['/pics/oatmeal-cookies-on-tray.webp', 'A row of oatmeal cookies on a white tray']], id: 'g2-share0', skill: 'I can share equally so every friend gets the same.', builds: 'Equal groups, and adding equal rows', grower: { label: 'Cookies shared', slots: 40 }, screens: S }); });
})();
