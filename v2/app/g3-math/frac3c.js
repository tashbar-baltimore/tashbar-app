/* v2/app/g3-math/frac3c.js: Grade 3 Math, Unit 4, Lesson 14, from 1.0 MATH.FRAC.L04.04 ("Spot whole numbers dressed as fractions").
   I can see when a fraction is a whole number: 4/4 = 1, 8/4 = 2. Builds on frac3b (equal fractions) and frac3a (the number line).
   Story: the baker's Erev Shabbos challah orders. New kind `trays` (pv.js): he shades pieces across challah trays; the line `fline` now runs past 1 (it.wn).
   Big moment: fill three challah orders; a wrong shade says how many pieces he shaded. Template: docs/v2-g2-math/LESSON-TEMPLATE.md.
   Scene (S1, seat L23-G3 2026-12-22): the story picture stays; the fraction model he works on sits on a board in it (PV.run board), and each first-try right answer adds a small roll on the shelf. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-frac0404-today.webp', naftali: '/pics/core-f-cast-naftali.webp', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var NM = { 2: 'halves', 3: 'thirds', 4: 'fourths', 6: 'sixths', 8: 'eighths' }, turn = 0;
  var shown = function (w, b, full) { var h = '<div class="fbars">'; for (var i = 0; i < w; i++) h += '<div class="fbrow"><span class="fbl">' + (i + 1) + '</span><div class="fbar mine">' + PV.fbarH(b, i < full ? b : 0) + '</div></div>'; return h + '</div>'; };
  var I = {
    tray: function (b, k) { b = b || PV.pick([2, 3, 4, 6]); k = k || R(1, 3); var n = b * k; return { kind: 'trays', b: b, w: k + 1, n: n, say: 'Shade ' + n + '/' + b + '.', short: 'tray ' + n + '/' + b,
      why: n + ' ' + NM[b] + ' fill ' + k + (k === 1 ? ' tray' : ' trays') + ': <b>' + n + '/' + b + ' = ' + k + '</b>.' }; },
    line: function (b, k, off) { var auto = k == null; b = b || PV.pick([2, 3, 4]); k = k || R(1, 3); off = off != null ? off : (auto && R(0, 2) === 0 ? (k > 1 ? -1 : 1) : 0);   /* a fixed (b, k) stays whole */ var a = b * k + off;   /* now and then not a whole, so he counts the jumps (fresh review l23g3) */
      if (off) return { kind: 'fline', mode: 'place', d: b, wn: 3, a: a, say: 'Tap ' + a + '/' + b + ' on the line.', short: 'line ' + a + '/' + b, why: b + ' jumps make 1. Count ' + a + ' jumps from 0: <b>' + a + '/' + b + '</b>, just ' + (off > 0 ? 'past ' : 'before ') + k + '.' };
      return { kind: 'fline', mode: 'place', d: b, wn: 3, a: b * k, say: 'Tap ' + b * k + '/' + b + ' on the line.', short: 'line ' + b * k + '/' + b,
      why: b + ' jumps make 1. ' + b * k + ' jumps reach <b>' + k + '</b>.' }; },
    wholes: function () { var b = PV.pick([2, 3, 4, 5, 6, 8]), k = R(1, 4); return { kind: 'pad', n: k, say: 'How many wholes is ' + b * k + '/' + b + '?', show: '<div class="num" style="text-align:center">' + b * k + '/' + b + ' = <span style="color:#e0452b">?</span></div>', short: 'wholes ' + b * k + '/' + b,
      why: b + ' ' + (NM[b] || 'pieces') + ' make 1. ' + b * k + ' ÷ ' + b + ' = <b>' + k + '</b>.' }; },
    name: function () { var b = PV.pick([2, 3, 4, 6]), k = R(2, 4); return { kind: 'pad', n: b * k, say: k + ' = ?/' + b, show: '<div class="num" style="text-align:center">' + k + ' = <span style="color:#e0452b">?</span>/' + b + '</div>', short: 'name ' + k + '/' + b,
      why: 'Each whole is ' + b + '/' + b + '. ' + k + ' × ' + b + ' = <b>' + b * k + '</b>.' }; },
    one: function () { var b = PV.pick([3, 4, 5, 6, 8]), ok = R(0, 1), t = ok ? b : b + PV.pick([-1, 1]);
      var first = { kind: 'trays', b: b, w: 2, n: t, say: 'Shade ' + t + '/' + b + '.', short: 'shade ' + t + '/' + b, why: 'Each tray is cut in ' + b + '. Shade <b>' + t + '</b> pieces.' };
      first.then = { kind: 'pick', say: 'Is ' + t + '/' + b + ' one whole?', show: '<div class="num" style="text-align:center">' + t + '/' + b + '</div>', opts: ['Yes, one whole', 'No, more than one whole', 'No, less than one whole'], keep: true, right: ok ? 0 : (t > b ? 1 : 2), n: ok ? 'yes' : (t > b ? 'more' : 'less'), short: 'one ' + t + '/' + b,
        why: 'One whole is ' + b + '/' + b + '. ' + (ok ? '<b>Yes</b>.' : t + '/' + b + ' is <b>' + (t < b ? 'less' : 'more') + '</b>.') }; return first; }
  };
  var LEVELS = [
    { name: 'Level 1: fill the trays', n: 4, gen: function (k) { return [function () { return I.tray([4, 3, 2][turn++ % 3], 1); }, function () { return I.tray(4, 2); }, I.one, function () { return I.tray(3, 2); }][k](); } },
    { name: 'Level 2: on the line', n: 4, gen: function (k) { return [function () { return I.line(); }, function () { return I.tray(PV.pick([2, 6]), R(2, 3)); }, I.one, function () { return I.line(PV.pick([2, 3])); }][k](); } },
    { name: 'Level 3: in your head', n: 4, gen: function (k) { return [I.wholes, I.name, I.one, I.wholes][k](); } }
  ];
  var checkSet = function () { return [I.tray(4, 2), I.wholes(), I.line(3, 2), I.one(), I.name(), I.wholes()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Challah orders', run: function (sc) {
    PV.show(sc, STAGE.say('Erev Shabbos <em>challah orders</em>!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="A boy lifts the cloth off a braided challah that is cut into pieces and pushed back together"><div class="side">' +
      '<p>The baker cuts each challah in 4.</p><p>An order says: 8/4 challah.</p><p>How much is that?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Challah orders', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'How much challah is 8/4?', show: shown(3, 4, 0), opts: ['Less than 1', '1 whole', '2 wholes'], right: 2, n: '2 wholes',
      why: '4 fourths make 1. 8 fourths make <b>2 wholes</b>.', pay: '2 whole challahs!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'fbar', a: 1, b: 2, d: 4, n: 2, say: 'Warm-up! Shade the same as 1/2.', why: 'Each half is 2 fourths: <b>2/4</b>.', pay: '2/4!' }; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, say: 'Warm-up! What is 12 ÷ 3?', show: '<div class="num" style="text-align:center">12 ÷ 3 = <span style="color:#e0452b">?</span></div>', why: '3 × 4 = 12: <b>4</b>.', pay: '4!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: all the pieces', run: function (sc) {
    worked(sc, 'All the pieces make <em>1 whole</em>.', shown(1, 4, 1),
      ['The challah is cut in 4.', 'All 4 pieces are here.', 'That is 4/4.', '4/4 = 1 whole challah.'], 'Top and bottom the same: 1 whole.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: more than 1', run: function (sc) {
    worked(sc, 'More pieces fill <em>more trays</em>.', shown(2, 4, 2),
      ['4 fourths fill the first tray.', '4 more fill the second.', '8 fourths in all: 8/4.', '8 ÷ 4 = 2. 8/4 = 2.'], '8/4 = 2 wholes.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: on the line', run: function (sc) {
    worked(sc, 'Wholes sit on the <em>number line</em>, too.', '<div class="num" style="text-align:center">0 &nbsp; 3/3 &nbsp; 6/3 &nbsp; 9/3</div>',
      ['3 jumps of 1/3 reach 1.', '6 jumps reach 2. 6/3 = 2.', '9 jumps reach 3. 9/3 = 3.', 'And 3/1 = 3: three whole pieces.'], 'Wholes have many names.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill one tray. Then the next.', false]; var it = I.tray(4, 2); it.pay = '8/4 = 2 challahs!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['How many thirds make 1?', true];
    PV.ask(sc, { kind: 'who', say: 'Is 6/3 more than 1? Who\'s right?', show: '<div class="num" style="text-align:center">6/3</div>',
      opts: [{ name: 'Chaim', say: 'Yes: 6/3 = 2', pic: PIC.chaim }, { name: 'Naftali', say: 'No: a fraction is less than 1', pic: PIC.naftali }, { name: 'Eli', say: 'No: 6/3 = 1/2', pic: PIC.eli }], right: 0,
      why: '3 thirds make 1. 6 thirds make <b>2</b>. Eli turned it upside down.', pay: 'Chaim is right: 6/3 = 2!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the jumps to each whole.', true]; PV.ask(sc, I.line(2, 2), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Top and bottom the same?', true]; PV.ask(sc, I.one(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: fill three challah orders */
  var ORD = [['Order 1', 4, 2], ['Order 2', 3, 3], ['Order 3', 6, 2], ['Order 4', 8, 1]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Fill the orders', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.tray(o[1], o[2]); it.say = o[0] + ': ' + it.n + '/' + o[1] + ' challah. Shade it.'; it.pay = it.n + '/' + o[1] + ' = ' + o[2] + (o[2] === 1 ? ' challah!' : ' challahs!');
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: it.n + '/' + o[1] + ' = ' + o[2] + ' challahs' }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="A cut challah under a cloth" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Each order is written as a fraction. Fill it.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Fill the orders', run: function (sc) {
    var it = I.line(2, 3); it.say = 'The last order: 6/2. Tap it.'; it.pay = '6/2 = 3 challahs!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'Order 5', slip: '6/2 = 3 challahs' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 4/4 is 4 challahs. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">4/4 = 4 ?</div></div>',
      opts: ['4/4 is 4 pieces of one challah: 1.', '4/4 is 0.', '4/4 is 8.'], right: 0, n: '1 whole',
      why: '4 fourths make one challah. 4/4 = 1.', pay: '4/4 = 1!' }, 'learn', function () {
      var it = I.tray(4, 1); it.say = 'Fix it. Shade 4/4.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'fbar', a: 2, b: 3, d: 6, n: 4, say: 'Shade the same as 2/3.', why: 'Each third is 2 sixths: <b>4/6</b>.' },
      { kind: 'pad', n: 42, say: 'What is 7 × 6?', show: '<div class="num" style="text-align:center">7 × 6 = <span style="color:#e0452b">?</span></div>', why: '7 × 6 = <b>42</b>.' },
      I.tray(4, 2),
      { kind: 'pad', n: 150, say: 'What is 5 × 30?', show: '<div class="num" style="text-align:center">5 × 30 = <span style="color:#e0452b">?</span></div>', why: '5 × 3 = 15. 15 tens = <b>150</b>.' }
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
    PV.show(sc, STAGE.say('8/4 is 2 whole <em>challahs</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="A boy lifts the cloth off a braided challah cut into pieces"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your challah orders</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> on Shabbos, count the challah pieces. How many make one challah?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, board: [3, 74, 97, 99],   /* every fraction model of the lesson sits on a board in the scene (S1) */
    scene: { pic: PIC.scene, alt: 'A boy lifts a cloth off a braided challah while his friend peeks',
    /* every first-try right answer adds a small roll on the shelf (drawn below) */
    grows: { drawn: true },
    draw: function (grew) { var k = Math.min(18, STAGE.state ? STAGE.state().filled : 0), h = '';
      for (var i = 0; i < k; i++) { var x = 60 + (i % 9) * 2.6, y = 52 - Math.floor(i / 9) * 5; h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="left:' + x + '%;top:' + y + '%;transform:translate(-50%,-50%);width:2.4%;height:3.6%;border-radius:50%;background:radial-gradient(circle at 40% 35%,#f6c36b,#b5651d);border:1px solid #6b3a0e"></span>'; }
      return h; } }, photos: [['/pics/braided-challah-sesame.webp', 'A braided challah with sesame seeds']], id: 'g3-frac3c', skill: 'I can see when a fraction is a whole number.', builds: 'Equal fractions', grower: { label: 'Challahs', slots: 40 }, screens: S }); });
})();
