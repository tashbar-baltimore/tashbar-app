/* v2/app/g3-math/frac3e.js: Grade 3 Math, Unit 4 opener (taught before frac3a), from 1.0 MATH.FRAC.L04.02 ("A fraction names equal parts of a whole").
   I can name a fraction: the bottom counts the equal parts, the top counts the shaded parts. Builds on Grade 2 halves, thirds and fourths (g2-math frac1).
   Story: Zeidy cuts honey cake for Rosh Hashanah. New kind `fcut` (pv.js): he cuts a strip into equal parts with ◀ ▶, then shades the parts asked for.
   Big moment: cut and serve three honey cakes; a wrong cut says what he made. Template: docs/v2-g2-math/LESSON-TEMPLATE.md.
   Scene (S1, seat L23-G3 2026-12-22): the story picture stays; the fraction model he works on sits on a board in it (PV.run board), and each first-try right answer adds a slice of honey cake on the shelf. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-frac0402-today.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', chaim: '/pics/core-f-cast-chaim.webp', eli: '/pics/core-f-cast-eli.webp' };
  var turn = 0;
  var strip = function (w, a) { return '<div class="fbars" style="width:440px;max-width:86vw;margin:0 auto"><div class="fbrow" style="width:100%"><div class="fbar mine" style="flex:1;width:100%">' + w.map(function (x, i) { return '<span class="fbp' + (i < (a || 0) ? ' on' : '') + '" style="flex:' + x + '"></span>'; }).join('') + '</div></div></div>'; };
  var I = {
    cut: function (d, a) { d = d || PV.pick([3, 4, 6, 8]); a = a || R(1, d - 1); return { kind: 'fcut', d: d, a: a, show: strip([1]), say: 'Show <em>' + a + '/' + d + '</em>: cut, then shade.', short: 'cut ' + a + '/' + d,   /* FIX-FRAC3E-LOOK: Zeidy's whole cake sits on the board in the scene, so his own cake stays big in the card (a phone: 36 px slices, not 17) */
      why: d + ' equal parts: the bottom is ' + d + '. ' + a + ' shaded: the top is ' + a + '. <b>' + a + '/' + d + '</b>.' }; },
    fair: function () { var ok = R(0, 1), n = R(3, 5), w = []; for (var i = 0; i < n; i++) w.push(ok ? 1 : PV.pick([1, 2, 3])); if (!ok && w.every(function (x) { return x === w[0]; })) w[0] = w[0] + 1;
      return { kind: 'pick', say: 'Is this cut into equal parts?', show: strip(w), opts: ['Yes, ' + n + ' equal parts', 'Yes, ' + (n + 1) + ' equal parts', 'No, not equal'], keep: true, right: ok ? 0 : 2, n: ok ? 'yes, ' + n : 'no', short: 'fair ' + w.join(''),
        why: ok ? 'Every piece is the same size: <b>equal parts</b>.' : 'Some pieces are bigger: <b>not equal</b>. Not a fraction yet.' }; },
    name: function () { var d = PV.pick([3, 4, 5, 6, 8]), a = R(1, d - 1), w = []; for (var i = 0; i < d; i++) w.push(1);
      var right = a + '/' + d, opts = [right, d + '/' + a, a + '/' + (d - a)].filter(function (x, i, A) { return A.indexOf(x) === i; }).sort(function () { return Math.random() - .5; });
      var first = { kind: 'pad', n: d, say: 'How many equal parts in all?', show: strip(w, a), short: 'parts ' + d, why: 'Count every part: <b>' + d + '</b>. That is the bottom number.' };
      /* review 4: he counts the top too (no guessing among names): bottom = all the parts, top = the shaded parts */
      first.then = { kind: 'pad', n: a, say: 'How many parts are shaded? That is the top: ?/' + d + '.', show: strip(w, a), short: 'name ' + right,
        why: d + ' equal parts in all, ' + a + ' shaded: <b>' + right + '</b>.' }; return first; }
  };
  /* FIX-FRAC3E-S1 (12-24): the practice and the check act on the cake strip on the scene's board, not a row of choices or a keypad alone.
     fix: Avi's cut (unequal, on the board) is not fair; he cuts the cake fair himself and shades Avi's piece.
     copy: Zeidy's cake (on the board) is cut and shaded; he makes the same on his strip (count the parts, count the shaded), then writes the top. */
  I.fix = function () { var n = PV.pick([3, 4, 5, 6]), w = []; for (var i = 0; i < n; i++) w.push(PV.pick([1, 2, 3])); var lo = Math.min.apply(null, w); if (Math.max.apply(null, w) < 2 * lo) w[R(0, n - 1)] = 2 * lo + 1;
    /* REV-FIX-FRAC3E-S1: the number is not said; he counts Avi's parts on the board (blind: the help line does not name it) */
    var it = I.cut(n, 1); it.show = strip(w); it.blind = true; it.say = 'Avi cut his cake. Not fair! Cut as many parts as Avi. Make them equal. Shade 1 for Avi.'; it.short = 'fix ' + n;
    it.why = 'Avi has ' + n + ' parts. Fair parts are the same size. Avi gets <b>1/' + n + '</b>.'; return it; };
  I.copy = function () { var d = PV.pick([3, 4, 5, 6, 8]), a = R(1, d - 1), w = []; for (var i = 0; i < d; i++) w.push(1);
    var it = I.cut(d, a); it.show = strip(w, a); it.blind = true; it.say = 'Make your cake like Zeidy\'s. Cut and shade it the same.'; it.short = 'copy ' + a + '/' + d;
    it.why = 'Zeidy\'s cake has ' + d + ' equal parts. ' + a + ' are shaded: <b>' + a + '/' + d + '</b>.';
    it.then = { kind: 'pad', n: a, say: 'How many parts are shaded? That is the top: ?/' + d + '.', show: strip(w, a), short: 'name ' + a + '/' + d,
      why: d + ' equal parts in all, ' + a + ' shaded: <b>' + a + '/' + d + '</b>.' }; return it; };
  /* FIX-FRAC3E-LOOK (LOOK-RR19 feel 3: "the same screen with new numbers"): the 6 tries are 6 different jobs on the cake.
     who: three boys name Zeidy's cake; he finds who counted right (the bottom counts all the parts).
     serve: he cuts the cake into equal slices, some boys each eat 1 slice, and he shades the slices they ate. */
  I.who = function () { var d = PV.pick([4, 5, 6, 8]), a = R(1, d - 1); if (a * 2 === d) a = a - 1;   /* a = d - a would make two names the same */ var w = []; for (var i = 0; i < d; i++) w.push(1);
    var right = a + '/' + d, ops = [{ say: right + ': ' + d + ' parts in all' }, { say: (d - a) + '/' + d + ': ' + (d - a) + ' parts not shaded' }, { say: a + '/' + (d - a) + ': ' + a + ' shaded, ' + (d - a) + ' not' }],   /* each says what he counted, like we2; only one counted all the parts for the bottom */
      who = [['Chaim', PIC.chaim], ['Eli', PIC.eli], ['Dovid', PIC.dovid]], o = PV.pick([[0, 1, 2], [1, 2, 0], [2, 0, 1]]);
    var opts = o.map(function (j, i) { return { name: who[i][0], say: ops[j].say, pic: who[i][1] }; }), r = o.indexOf(0);
    return { kind: 'who', say: 'What part of Zeidy\'s cake is shaded? Who\'s right?', show: strip(w, a), opts: opts, right: r, n: right, short: 'who ' + right,
      why: 'The bottom counts <b>all</b> the parts: ' + d + '. The top counts the shaded parts: ' + a + '. <b>' + right + '</b>.', pay: who[r][0] + ' counted right!' }; };
  I.serve = function (d) { var a = R(2, d - 1), it = I.cut(d, a); it.say = 'Cut the cake into ' + d + ' equal slices. ' + a + ' boys each eat 1 slice. Shade the slices they ate.'; it.short = 'serve ' + a + '/' + d;
    it.why = d + ' equal slices: the bottom is ' + d + '. ' + a + ' eaten: the top is ' + a + '. <b>' + a + '/' + d + '</b> of the cake.'; return it; };
  var KEPT = PV.keep(I, function (it) { var k = it.kind; return k === 'fline' || k === 'fcut' ? it.a + '/' + it.d : k === 'fbar' ? it.n + '/' + it.d : k === 'trays' ? it.n + '/' + it.b : k === 'fcmp' ? it.a1 + '/' + it.b1 + it.n + it.a2 + '/' + it.b2 : null; });   /* the grower shows the fractions he made (review l23g3-s1-fresh3) */
  var LEVELS = [   /* F6: a short try of 6; The Bakery does the rest */
    { name: 'Fix the cut', n: 2, gen: function (k) { return k ? I.copy() : I.fix(); } },
    { name: 'Name it', n: 2, gen: function (k) { return k ? I.who() : I.name(); } },
    { name: 'Serve the boys', n: 2, gen: function (k) { return k ? I.serve(8) : I.serve(PV.pick([5, 6])); } }
  ];
  var checkSet = function () { return [I.cut(4), I.copy(), I.fair(), I.name(), I.fix(), I.cut(3)]; };   /* review 6: two items where he names the fraction himself (copy names the top, name both); FIX-FRAC3E-S1: 4 of 6 on the strip, the fair-or-not choice and naming from a picture stay */

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s honey cake', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy cuts <em>honey cake</em> for Rosh Hashanah.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="A grandfather cuts a round honey cake into equal slices while two boys watch"><div class="side">' +
      '<p>Four boys share one cake.</p><p>Avi cut it first.</p><p>Look at his pieces.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zeidy\'s honey cake', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Is Avi\'s cut fair?', show: strip([3, 1, 1, 1]), opts: ['Yes, 4 fair parts', 'No, one part is bigger', 'No, it has 5 parts'], keep: true, right: 1, n: 'not fair',
      why: 'One piece is much bigger. A fraction needs <b>equal parts</b>.', pay: 'Not fair! Fractions need equal parts.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, say: 'Warm-up! 4 equal parts. How many fourths?', show: strip([1, 1, 1, 1]), why: '4 equal parts are <b>4</b> fourths.', pay: '4!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 9, say: 'Warm-up! What is 36 ÷ 4?', show: '<div class="num" style="text-align:center">36 ÷ 4 = <span style="color:#e0452b">?</span></div>', why: '4 × 9 = 36: <b>9</b>.', pay: '9!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  /* TEACH (1b, review l23g3-s1-fresh3): Watch me plays the way on the picture's board (PV.playDemo), then Together right after */
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: cut and shade', run: function (sc) {
    PV.playDemo(sc, 'Cut it in <em>4</em>. Shade 3.', I.cut(4, 3), [
      { line: 'I cut the cake in 4 equal parts.', sel: '[data-cu="1"]', times: 3 },
      { line: 'I shade 3 parts.', sel: ['[data-cs="1"]', '[data-cs="2"]', '[data-cs="3"]'] },
      { line: '3 of 4 equal parts: <b>3/4</b>.', wait: 1800 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap More until there are 6.', false]; var it = I.cut(6, 2); it.pay = '2/6 of the cake!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: bottom and top', run: function (sc) {
    PV.playDemo(sc, 'Cut it in <em>5</em>. Shade 2.', I.cut(5, 2), [
      { line: 'I cut it in 5 equal parts. 5 goes on the bottom.', sel: '[data-cu="1"]', times: 4 },
      { line: 'I shade 2 parts. 2 goes on top.', sel: ['[data-cs="1"]', '[data-cs="2"]'] },
      { line: 'Top: the shaded parts. Bottom: all the parts. <b>2/5</b>.', wait: 1800 }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['What does the bottom count?', true];
    PV.ask(sc, { kind: 'who', say: 'What fraction is shaded? Who\'s right?', show: strip([1, 1, 1, 1, 1], 2),
      opts: [{ name: 'Avi', say: '2/3: 2 shaded, 3 not', pic: PIC.avi }, { name: 'Eli', say: '3/5: 3 parts not shaded', pic: PIC.eli }, { name: 'Chaim', say: '2/5: 5 parts in all', pic: PIC.chaim }], right: 2,
      why: 'The bottom counts <b>all</b> the parts: 5. <b>2/5</b>. Eli counted the parts not shaded.', pay: 'Chaim counted all the parts!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Are all the pieces the same size?', true]; PV.ask(sc, I.fair(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['All 6 parts must be the same size.', true]; PV.ask(sc, I.cut(6), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('The bottom counts all the parts. The <em>top</em> counts the shaded parts.') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Zeidy cuts a round honey cake into equal slices"><div>' + STAGE.finish(stars) + '</div></div>' +
      (PV.log.product.length ? '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your honey cakes</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' : '') +   /* no big moment in the lean lesson: no empty report (review 4) */
      '');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ lean: true, game: { game: 'bakery', skill: 'MATH.FRAC.L04.02' }, shufPicks: true, board: [3, 74, 97, 99],   /* every fraction model of the lesson sits on a board in the scene (S1) */
    scene: { pic: PIC.scene, alt: 'Zeidy cuts a round honey cake while two boys watch',
    /* every first-try right answer adds a slice of honey cake on the shelf (drawn below) */
    grows: { drawn: true },
    draw: function (grew) { var P = KEPT.slice(-18), k = P.length, h = '';
      for (var i = 0; i < k; i++) { var x = 3 + (i % 9) * 3.9, y = 8 + Math.floor(i / 9) * 6; h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="' + PV.keepTag + 'left:' + x + '%;top:' + y + '%;transform:translate(-50%,-50%);width:3.7%;height:5%;border-radius:2px;background:linear-gradient(#c8782a,#8a4a12);border:1px solid #5a2e05">' + P[i] + '</span>'; }
      return h; } }, photos: [['/pics/honey-jars-and-honeycomb.webp', 'Jars of honey and a honeycomb']], id: 'g3-frac3e', skill: 'I can name a fraction: the bottom counts the equal parts, the top counts the shaded parts.', builds: 'Halves, thirds and fourths (Grade 2)', grower: { label: 'Cake slices', slots: 40 }, screens: S }); });
})();
