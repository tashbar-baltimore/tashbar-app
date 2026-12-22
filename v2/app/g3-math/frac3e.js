/* v2/app/g3-math/frac3e.js: Grade 3 Math, Unit 4 opener (taught before frac3a), from 1.0 MATH.FRAC.L04.02 ("A fraction names equal parts of a whole").
   I can name a fraction: the bottom counts the equal parts, the top counts the parts we mean. Builds on Grade 2 halves, thirds and fourths (g2-math frac1).
   Story: Zeidy cuts honey cake for Rosh Hashanah. New kind `fcut` (pv.js): he cuts a strip into equal parts with ◀ ▶, then shades the parts asked for.
   Big moment: cut and serve three honey cakes; a wrong cut says what he made. Template: docs/v2-g2-math/LESSON-TEMPLATE.md.
   Scene (S1, seat L23-G3 2026-12-22): the story picture stays; the fraction model he works on sits on a board in it (PV.run board), and each first-try right answer adds a slice of honey cake on the shelf. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-frac0402-today.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', chaim: '/pics/core-f-cast-chaim.webp', eli: '/pics/core-f-cast-eli.webp' };
  var turn = 0;
  var strip = function (w, a) { return '<div class="fbars"><div class="fbrow"><div class="fbar mine">' + w.map(function (x, i) { return '<span class="fbp' + (i < (a || 0) ? ' on' : '') + '" style="flex:' + x + '"></span>'; }).join('') + '</div></div></div>'; };
  var I = {
    cut: function (d, a) { d = d || PV.pick([3, 4, 6, 8]); a = a || R(1, d - 1); return { kind: 'fcut', d: d, a: a, say: 'Cut it in ' + d + '. Shade ' + a + '.', short: 'cut ' + a + '/' + d,
      why: d + ' equal parts: the bottom is ' + d + '. ' + a + ' shaded: the top is ' + a + '. <b>' + a + '/' + d + '</b>.' }; },
    fair: function () { var ok = R(0, 1), n = R(3, 5), w = []; for (var i = 0; i < n; i++) w.push(ok ? 1 : PV.pick([1, 2, 3])); if (!ok && w.every(function (x) { return x === w[0]; })) w[0] = w[0] + 1;
      return { kind: 'pick', say: 'Is this cut into equal parts?', show: strip(w), opts: ['Yes, ' + n + ' equal parts', 'Yes, ' + (n + 1) + ' equal parts', 'No, not equal'], keep: true, right: ok ? 0 : 2, n: ok ? 'yes, ' + n : 'no', short: 'fair ' + w.join(''),
        why: ok ? 'Every piece is the same size: <b>equal parts</b>.' : 'Some pieces are bigger: <b>not equal</b>. Not a fraction yet.' }; },
    name: function () { var d = PV.pick([3, 4, 5, 6, 8]), a = R(1, d - 1), w = []; for (var i = 0; i < d; i++) w.push(1);
      var right = a + '/' + d, opts = [right, d + '/' + a, a + '/' + (d - a)].filter(function (x, i, A) { return A.indexOf(x) === i; }).sort(function () { return Math.random() - .5; });
      var first = { kind: 'pad', n: d, say: 'How many equal parts in all?', show: strip(w, a), short: 'parts ' + d, why: 'Count every part: <b>' + d + '</b>. That is the bottom number.' };
      first.then = { kind: 'pick', say: 'What fraction is shaded?', show: strip(w, a), opts: opts, right: opts.indexOf(right), n: right, short: 'name ' + right,
        why: d + ' equal parts in all, ' + a + ' shaded: <b>' + right + '</b>.' }; return first; }
  };
  var LEVELS = [
    { name: 'Level 1: cut it fair', n: 4, gen: function (k) { return [function () { return I.cut([4, 3, 6][turn++ % 3], 1); }, I.fair, function () { return I.cut(4); }, I.name][k](); } },
    { name: 'Level 2: top and bottom', n: 4, gen: function (k) { return [function () { return I.cut(); }, I.name, function () { return I.cut(5); }, function () { return I.cut(); }][k](); } },
    { name: 'Level 3: more parts', n: 4, gen: function (k) { return [function () { return I.cut(8); }, I.name, function () { return I.cut(PV.pick([5, 6])); }, function () { return I.cut(PV.pick([3, 4])); }][k](); } }
  ];
  var checkSet = function () { return [I.cut(4), I.name(), I.fair(), I.cut(6), I.cut(8), I.cut(3)]; };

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
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: equal parts', run: function (sc) {
    worked(sc, 'First cut the whole in <em>equal parts</em>.', strip([1, 1, 1, 1]),
      ['One whole cake.', 'Cut in 4 pieces.', 'Every piece is the same size.', 'Now each piece is 1/4.'], 'Equal parts first.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the bottom', run: function (sc) {
    worked(sc, 'The <em>bottom</em> counts all the parts.', strip([1, 1, 1, 1], 1),
      ['Count every part: 4.', 'The 4 goes on the bottom.', 'One part is shaded.', 'That is 1/4.'], 'Bottom: all the equal parts.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the top', run: function (sc) {
    worked(sc, 'The <em>top</em> counts the parts we mean.', strip([1, 1, 1, 1], 3),
      ['Dovi ate 3 pieces.', 'The 3 goes on top.', 'Still 4 parts in all.', 'Dovi ate 3/4.'], 'Top: the parts we mean.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap More until there are 4.', false]; var it = I.cut(4, 3); it.pay = '3/4 of the cake!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['What does the bottom count?', true];
    PV.ask(sc, { kind: 'who', say: 'What fraction is shaded? Who\'s right?', show: strip([1, 1, 1, 1, 1], 2),
      opts: [{ name: 'Avi', say: '2/3: 2 shaded, 3 not', pic: PIC.avi }, { name: 'Eli', say: '3/5: 3 parts not shaded', pic: PIC.eli }, { name: 'Chaim', say: '2/5: 5 parts in all', pic: PIC.chaim }], right: 2,
      why: 'The bottom counts <b>all</b> the parts: 5. <b>2/5</b>. Eli counted the parts not shaded.', pay: 'Chaim counted all the parts!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Are all the pieces the same size?', true]; PV.ask(sc, I.fair(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['All 6 parts must be the same size.', true]; PV.ask(sc, I.cut(6), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: cut and serve three honey cakes */
  var CAKES = [['The Levy table', 4, 3], ['The Katz table', 6, 5], ['The Stern table', 8, 3], ['The Cohen table', 3, 2], ['The Gold table', 5, 4]], ci = 0;
  S.push({ id: 'big', sec: 'build', label: 'Serve the cakes', run: function bigRun(sc) {
    var c = CAKES[ci]; window.__big = { ask: true }; STAGE.item();
    var it = I.cut(c[1], c[2]); it.say = c[0] + ': cut in ' + c[1] + '. Serve ' + c[2] + '.'; it.pay = c[2] + '/' + c[1] + ' served!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: c[0], slip: c[2] + '/' + c[1] + ' served' }); ci++; if (ci < CAKES.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="Zeidy cuts honey cake" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Five tables want honey cake. Cut fair, then serve.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Serve the cakes', run: function (sc) {
    /* review fix (l23g3-s1-fresh): first count the parts of Zeidy's cake, then name the shaded part left on his plate */
    var it = I.name(); it.say = 'Zeidy\'s cake. How many equal parts in all?'; it.then.say = 'The shaded part is left on Zeidy\'s plate. What fraction is it?'; it.then.pay = 'Right: ' + it.then.n + '!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'Zeidy\'s plate', slip: it.then.n }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says this is 1/3. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"></div>' + strip([2, 1, 1], 1),
      opts: ['The parts are not equal.', 'The top and bottom should swap: 3/1.', 'Nothing is wrong.'], right: 0, n: 'not equal',
      why: 'The big piece is twice as big. Thirds need 3 equal parts.', pay: 'Equal parts first!' }, 'learn', function () {
      var it = I.cut(3, 1); it.say = 'Fix it. Cut in 3. Shade 1.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 63, say: 'What is 7 × 9?', show: '<div class="num" style="text-align:center">7 × 9 = <span style="color:#e0452b">?</span></div>', why: '70 − 7 = <b>63</b>.' },
      { kind: 'pad', n: 240, say: 'What is 4 × 60?', show: '<div class="num" style="text-align:center">4 × 60 = <span style="color:#e0452b">?</span></div>', why: '4 × 6 = 24. 24 tens = <b>240</b>.' },
      I.name(),
      { kind: 'pad', n: 8, say: 'What is 56 ÷ 7?', show: '<div class="num" style="text-align:center">56 ÷ 7 = <span style="color:#e0452b">?</span></div>', why: '7 × 8 = 56: <b>8</b>.' }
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
    PV.show(sc, STAGE.say('The bottom counts all the parts. The <em>top</em> counts the parts we mean.') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Zeidy cuts a round honey cake into equal slices"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your honey cakes</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> fold a napkin into 4 equal parts. Color 1/4.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, board: [3, 74, 97, 99],   /* every fraction model of the lesson sits on a board in the scene (S1) */
    scene: { pic: PIC.scene, alt: 'Zeidy cuts a round honey cake while two boys watch',
    /* every first-try right answer adds a slice of honey cake on the shelf (drawn below) */
    grows: { drawn: true },
    draw: function (grew) { var k = Math.min(18, STAGE.state ? STAGE.state().filled : 0), h = '';
      for (var i = 0; i < k; i++) { var x = 3 + (i % 9) * 2.6, y = 8 + Math.floor(i / 9) * 6; h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="left:' + x + '%;top:' + y + '%;transform:translate(-50%,-50%);width:2.4%;height:5%;border-radius:2px;background:linear-gradient(#c8782a,#8a4a12);border:1px solid #5a2e05"></span>'; }
      return h; } }, photos: [['/pics/honey-jars-and-honeycomb.webp', 'Jars of honey and a honeycomb']], id: 'g3-frac3e', skill: 'I can name a fraction: the bottom counts the equal parts, the top counts the parts we mean.', builds: 'Halves, thirds and fourths (Grade 2)', grower: { label: 'Cake slices', slots: 40 }, screens: S }); });
})();
