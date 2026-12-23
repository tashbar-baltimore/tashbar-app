/* v2/app/g3-math/frac3c.js: Grade 3 Math, Unit 4, Lesson 14, from 1.0 MATH.FRAC.L04.04 ("Spot whole numbers dressed as fractions").
   I can see when a fraction is a whole number: 4/4 = 1, 8/4 = 2. Builds on frac3b (equal fractions) and frac3a (the number line).
   Story: the baker's Erev Shabbos challah orders. New kind `trays` (pv.js): he shades pieces across challah trays; the line `fline` now runs past 1 (it.wn).
   Big moment: fill three challah orders; a wrong shade says how many pieces he shaded. Template: docs/v2-g2-math/LESSON-TEMPLATE.md.
   Scene (S1, seat L23-G3 2026-12-22): the story picture stays; the fraction model he works on sits on a board in it (PV.run board), and each first-try right answer adds a small roll on the shelf. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-frac0404-today.webp', naftali: '/pics/core-f-cast-naftali.webp', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var NM = { 2: 'halves', 3: 'thirds', 4: 'fourths', 5: 'fifths', 6: 'sixths', 8: 'eighths' }, turn = 0;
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
  var KEPT = PV.keep(I, function (it) { var k = it.kind; return k === 'fline' || k === 'fcut' ? it.a + '/' + it.d : k === 'fbar' ? it.n + '/' + it.d : k === 'trays' ? it.n + '/' + it.b : k === 'fcmp' ? it.a1 + '/' + it.b1 + it.n + it.a2 + '/' + it.b2 : null; });   /* the grower shows the fractions he made (review l23g3-s1-fresh3) */
  var LEVELS = [   /* F6: a short try of 6; The Bakery does the rest */
    { name: 'Fill the trays', n: 2, gen: function (k) { return k ? I.tray(PV.pick([3, 6]), 2) :   /* review 5: 8/4 was on too many screens */ I.tray([4, 3, 2][turn++ % 3], 1); } },
    { name: 'On the line', n: 2, gen: function (k) { return k ? I.tray(PV.pick([2, 6]), R(2, 3)) : I.line(); } },
    { name: 'Count the wholes', n: 2, gen: function (k) { return k ? I.wholes() : I.line(PV.pick([2, 3])); } }
  ];
  var checkSet = function () { return [I.tray(PV.pick([3, 5, 6]), 2), I.wholes(), I.line(3, 2), I.one(), I.name(), I.line()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Challah orders', run: function (sc) {
    PV.show(sc, STAGE.say('Erev Shabbos <em>challah orders</em>!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="A boy lifts the cloth off a braided challah that is cut into pieces and pushed back together"><div class="side">' +
      '<p>The baker cuts each challah in 4.</p><p>Shmuel wants 8 pieces. That is 8/4.</p><p>How many challahs is that?</p></div></div>');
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
  /* TEACH (1b, review l23g3-s1-fresh3): Watch me plays the way on the picture's board (PV.playDemo), then Together right after */
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: one whole', run: function (sc) {
    PV.playDemo(sc, 'Shade <em>4/4</em>.', I.tray(4, 1), [
      { line: 'The tray is cut in 4.' },
      { line: 'I shade all 4 pieces.', sel: ['[data-tr="1"]', '[data-tr="2"]', '[data-tr="3"]', '[data-tr="4"]'] },
      { line: 'All the pieces: <b>4/4 = 1</b> whole.', wait: 1800 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill one tray. Then the next.', false]; var it = I.tray(4, 2); it.pay = '8/4 = 2 challahs!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: more than 1', run: function (sc) {
    PV.playDemo(sc, 'Shade <em>6/3</em>.', I.tray(3, 2), [
      { line: 'Each tray is cut in 3.' },
      { line: 'I shade 6 pieces.', sel: ['[data-tr="1"]', '[data-tr="2"]', '[data-tr="3"]', '[data-tr="4"]', '[data-tr="5"]', '[data-tr="6"]'] },
      { line: '6 thirds fill 2 trays: <b>6/3 = 2</b>.', wait: 1800 }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['How many thirds make 1?', true];
    PV.ask(sc, { kind: 'who', say: 'Is 6/3 more than 1? Who\'s right?', show: '<div class="num" style="text-align:center">6/3</div>',
      opts: [{ name: 'Chaim', say: 'Yes: 6/3 = 2', pic: PIC.chaim }, { name: 'Naftali', say: 'No: a fraction is less than 1', pic: PIC.naftali }, { name: 'Eli', say: 'No: 6/3 = 1/2', pic: PIC.eli }], right: 0,
      why: '3 thirds make 1. 6 thirds make <b>2</b>. Eli put the 6 on the bottom.', pay: 'Chaim is right: 6/3 = 2!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: on the line', run: function (sc) {
    PV.playDemo(sc, 'Where is <em>6/3</em> on the line?', { kind: 'fline', mode: 'place', d: 3, wn: 3, a: 6, say: 'Tap 6/3 on the line.' }, [
      { line: '3 jumps of 1/3 reach 1. 3/3 = 1.', mark: '#fl [data-fm="3"]' },
      { line: '6 jumps reach 2. <b>6/3 = 2</b>.', mark: '#fl [data-fm="6"]', wait: 1800 }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the jumps to each whole.', true]; PV.ask(sc, I.line(2, 2), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is the top number the same as the bottom number?', true]; PV.ask(sc, I.one(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('8/4 is 2 whole <em>challahs</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="A boy lifts the cloth off a braided challah cut into pieces"><div>' + STAGE.finish(stars) + '</div></div>' +
      (PV.log.product.length ? '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your challah orders</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' : '') +   /* no big moment in the lean lesson: no empty report (review 4) */
      '');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ lean: true, game: { game: 'bakery', skill: 'MATH.FRAC.L04.04' }, shufPicks: true, board: [3, 74, 97, 99],   /* every fraction model of the lesson sits on a board in the scene (S1) */
    scene: { pic: PIC.scene, alt: 'A boy lifts a cloth off a braided challah while his friend peeks',
    /* every first-try right answer adds a small roll on the shelf (drawn below) */
    grows: { drawn: true },
    draw: function (grew) { var P = KEPT.slice(-18), k = P.length, h = '';
      for (var i = 0; i < k; i++) { var x = 66 + (i % 6) * 5.4, y = 6 + Math.floor(i / 6) * 6.5   /* review 7: on the bookshelf, top right, not over the boy */; h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="' + PV.keepTag + 'left:' + x + '%;top:' + y + '%;transform:translate(-50%,-50%);width:4.8%;height:5%;border-radius:50%;background:radial-gradient(circle at 40% 35%,#f6c36b,#b5651d);border:1px solid #6b3a0e">' + P[i] + '</span>'; }
      return h; } }, photos: [['/pics/braided-challah-sesame.webp', 'A braided challah with sesame seeds']], id: 'g3-frac3c', skill: 'I can see when a fraction is a whole number.', builds: 'Equal fractions', grower: { label: 'Challahs', slots: 40 }, screens: S }); });
})();
