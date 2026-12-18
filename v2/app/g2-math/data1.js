/* v2/app/g2-math/data1.js: Grade 2 Math, Unit 6 (data), Lesson 1, from 1.0 MATH.STAT (Grade 2 "Picture graphs and bar graphs").
   I can read and make picture graphs and bar graphs. Builds on Unit 2 (add and subtract within 100) to compare.
   Story: the class sticker chart and a vote for the Chol Hamoed trip. Graphs are drawn as the math model; scenes come from the library. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-stat0401-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var SETS = [
    { cats: ['Dovid', 'Chaim', 'Avi', 'Eli'], what: 'stickers', q: function (c) { return 'How many stickers does ' + c + ' have?'; }, who: function (c) { return c; } },
    { cats: ['Potato', 'Lokshen', 'Apple', 'Rice'], what: 'votes', q: function (c) { return 'How many boys chose ' + c + ' kugel?'; }, who: function (c) { return c; } },
    { cats: ['Zoo', 'Farm', 'Park', 'Boats'], what: 'votes', q: function (c) { return 'How many boys voted ' + c + '?'; }, who: function (c) { return c; } },
    { cats: ['Dates', 'Figs', 'Grapes', 'Olives'], what: 'votes', q: function (c) { return 'How many boys chose ' + c + '?'; }, who: function (c) { return c; } }
  ];
  var vals = function (n, lo, hi) { var v = []; while (v.length < n) { var x = R(lo || 1, hi || 9); if (v.indexOf(x) < 0) v.push(x); } return v; };
  var data = function (pic) { var s = pic ? SETS[0] : SETS[R(1, 3)]; return { s: s, v: vals(4, 1, 9), pic: pic }; };
  var graph = function (d) { return '<div class="partshow">' + PV.bars(d.s.cats, d.v, { pic: d.pic }) + '</div>' + (d.pic ? '<p class="key">Each <span class="tok"></span> = 1 sticker</p>' : ''); };
  var big = function (v) { return v.indexOf(Math.max.apply(null, v)); }, small = function (v) { return v.indexOf(Math.min.apply(null, v)); };
  var I = {
    count: function (pic) { var d = data(pic), i = R(0, 3), c = d.s.cats[i]; return { kind: 'pad', act: 'scale', n: d.v[i], say: d.s.q(c), show: graph(d), short: c + ' on the graph',
      why: pic ? 'Count ' + c + '\'s pictures: <b>' + d.v[i] + '</b>.' : 'Top of the bar, look across: <b>' + d.v[i] + '</b>.' }; },
    most: function (pic, few) { var d = data(pic), r = few ? small(d.v) : big(d.v); return { kind: 'pick', say: few ? 'Which has the <em>fewest</em>?' : 'Which has the <em>most</em>?', show: graph(d), opts: d.s.cats, right: r, n: d.s.cats[r], short: few ? 'fewest' : 'most',
      why: (few ? 'Shortest' : 'Tallest') + ': <b>' + d.s.cats[r] + '</b> with ' + d.v[r] + '.' }; },
    more: function () { var d = data(false), i = big(d.v), j = small(d.v); if (R(0, 1)) { j = [0, 1, 2, 3].filter(function (x) { return x !== i && x !== j; })[0]; }
      var a = d.v[i], b = d.v[j]; return { kind: 'pad', act: 'gap', gi: i, vi: a, vj: b, n: a - b, say: 'How many more voted ' + d.s.cats[i] + ' than ' + d.s.cats[j] + '?', show: graph(d), short: 'how many more',
      why: d.s.cats[i] + ' ' + a + ', ' + d.s.cats[j] + ' ' + b + '. ' + a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' }; },
    total: function (all) { var d = data(false), i = R(0, 2), j = R(i + 1, 3), n = all ? d.v.reduce(function (x, y) { return x + y; }, 0) : d.v[i] + d.v[j];
      return { kind: 'pad', n: n, say: all ? 'How many ' + d.s.what + ' in all?' : 'How many votes for ' + d.s.cats[i] + ' and ' + d.s.cats[j] + '?', show: graph(d), short: all ? 'all together' : 'two bars together',
        why: (all ? d.v.join(' + ') : d.v[i] + ' + ' + d.v[j]) + ' = <b>' + n + '</b>.' }; },
    build: function (pic, k) { var s = pic ? SETS[0] : SETS[R(1, 3)], v = vals(4, 1, 8), keep = k ? [0, 1, 2, 3].slice(0, 4 - k) : [];
      return { kind: 'bset', cats: s.cats, vals: v, keep: keep, ansText: s.cats.map(function (c, i) { return c + ' ' + v[i]; }).join(', '), pic: pic, say: k === 1 ? 'Finish the graph. Tap to make the last bar.' : k ? 'Finish the graph. Tap to fill each bar.' : 'Make the graph. Tap to fill each bar.',
        data: '<div class="dchips">' + s.cats.map(function (c, i) { return '<span>' + c + ': <b>' + v[i] + '</b></span>'; }).join('') + '</div>', short: 'make the graph',
        why: 'Each bar stops at its number: ' + s.cats.map(function (c, i) { return c + ' ' + v[i]; }).join(', ') + '.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: picture graphs', n: 4, gen: function (k) { return [function () { return I.count(true); }, function () { return I.most(true); }, function () { return I.count(true); }, function () { return I.build(true, 1); }][k](); } },
    { name: 'Level 2: bar graphs', n: 4, gen: function (k) { return [function () { return I.count(false); }, function () { return I.most(false, true); }, function () { return I.total(false); }, function () { return I.build(false, 2); }][k](); } },
    { name: 'Level 3: compare', n: 4, gen: function (k) { return [I.more, function () { return I.total(true); }, I.more, function () { return I.build(false, 4); }][k](); } }
  ];
  var checkSet = function () { return [I.count(true), I.count(false), I.more(), I.total(false), I.most(false, R(0, 1) === 1), I.build(false, 2)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Our chart', run: function (sc) {
    PV.show(sc, STAGE.say('Look at our <em>sticker chart</em>!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Boys stand by a chart of scroll stickers"><div class="side">' +
      '<p>One sticker for each perek learned.</p><p>Who has the most?</p><p>A graph tells us fast.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Our chart', run: function (sc) {
    var it = I.most(true); it.say = 'Just look. Who has the <em>most</em>?'; it.pay = 'The tallest row wins!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 5, say: 'Warm-up! What is 9 − 4?', show: '<div class="num" style="text-align:center">9 − 4 = <span style="color:#e0452b">?</span></div>', why: '9 − 4 = <b>5</b>.', pay: '5!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, say: 'Warm-up! Count the tally marks.', show: '<div class="partshow">' + PV.tally(12) + '</div>', why: '5, 10, 11, 12. <b>12</b>.', pay: '12 marks!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var more = function () { var li = PV.$$('.steps li')[k]; k++; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  var D1 = { s: SETS[0], v: [3, 5, 2, 6], pic: true }, D2 = { s: SETS[1], v: [8, 6, 4, 3], pic: false };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: picture graphs', run: function (sc) {
    worked(sc, 'A <em>picture graph</em> uses pictures.', graph(D1), ['Each picture is 1 sticker.', 'Count Chaim\'s: 1, 2, 3, 4, 5.', 'Chaim has 5 stickers.'], 'Count the pictures in a row.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: bar graphs', run: function (sc) {
    worked(sc, 'A <em>bar graph</em> uses bars.', graph(D2), ['Go to the top of the Potato bar.', 'Look across to the number.', 'Potato kugel got 8 votes.'], 'Top of the bar, then across.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: compare', run: function (sc) {
    worked(sc, 'Graphs help us <em>compare</em>.', graph(D2), ['Potato has 8. Rice has 3.', 'Take away: 8 − 3 = 5.', '5 more chose Potato.'], 'How many more? Subtract.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the pictures in his row.', false]; var it = I.count(true); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Look across from the top of the bar.', true];
    var d = { s: SETS[1], v: [5, 6, 2, 4], pic: false };
    PV.ask(sc, { kind: 'who', say: 'How many chose Lokshen? Who\'s right?', show: graph(d),
      opts: [{ name: 'Chaim', say: '5, I read the bar', pic: PIC.chaim }, { name: 'Avi', say: '6, I read the bar', pic: PIC.avi }, { name: 'Eli', say: '17, I added the bars', pic: PIC.eli }], right: 1,
      why: 'Chaim read the bar next to it. Go to the top of the Lokshen bar, then across: 6. Eli added every bar, not just one.', pay: 'Avi read the number!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find both numbers. Then subtract.', true]; var it = I.more(); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = I.build(true, 1); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: the class votes on the Chol Hamoed trip; he makes the bar graph from the tally, then reads it */
  var TV = [7, 4, 5, 2], TC = SETS[2].cats;
  S.push({ id: 'big', sec: 'build', label: 'The trip vote', run: function bigRun(sc) {
    window.__big = { ask: true }; STAGE.item();
    var it = { kind: 'bset', cats: TC, vals: TV, keep: [], say: 'The class voted! Make the bar graph.', pay: 'Your graph is done!',
      data: '<table class="dtab">' + TC.map(function (c, i) { return '<tr><td>' + c + '</td><td>' + PV.tally(TV[i]) + '</td></tr>'; }).join('') + '</table>',
      why: 'Count the tally marks. Zoo 7, Farm 4, Park 5, Boats 2.' };
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Our graph', slip: '4 bars' });
      var w = { kind: 'pick', say: 'Which trip won?', show: graph({ s: SETS[2], v: TV }), opts: TC, right: 0, n: 'Zoo', why: 'Tallest bar: <b>Zoo</b> with 7.', pay: 'Chol Hamoed at the zoo!' };
      PV.ask(sc, w, 'learn', function () { PV.log.product.push({ who: 'Winner', slip: 'Zoo' }); PV.go(); });
    }, { head: '<div class="guide"><img src="' + PIC.zaidy + '" alt="Zeidy"><p style="margin:0;font-size:20px">Zeidy will drive. Where to?</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'The trip vote', run: function (sc) {
    PV.ask(sc, { kind: 'pad', act: 'gap', gi: 0, vi: 7, vj: 2, n: 5, say: 'How many more voted Zoo than Boats?', show: graph({ s: SETS[2], v: TV }), why: '7 − 2 = <b>5</b>.', pay: '5 more!' }, 'learn', function () { PV.log.product.push({ who: 'Zoo beat Boats', slip: 'by 5' });
      PV.ask(sc, { kind: 'pad', n: 18, say: 'How many boys voted in all?', show: graph({ s: SETS[2], v: TV }), why: '7 + 4 + 5 + 2 = <b>18</b>.', pay: '18 boys voted!' }, 'learn', function () {
        PV.ask(sc, { kind: 'pad', n: 1, say: 'How many fewer chose Farm than Park?', show: graph({ s: SETS[2], v: TV }), why: 'Park 5, Farm 4. 5 − 4 = <b>1</b>.', pay: 'Just 1 fewer!' }, 'learn', PV.go);
      });
    });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Apple got 4 votes. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali">' + graph({ s: SETS[1], v: [6, 3, 5, 2] }) + '</div>',
      opts: ['The Apple bar is too tall.', 'The bars should touch.', 'Rice needs a picture.'], right: 0, n: 'too tall',
      why: 'The Apple bar stops at 5. It should stop at 4.', pay: 'Each bar stops at its number!' }, 'learn', function () {
      PV.ask(sc, { kind: 'bset', cats: SETS[1].cats, vals: [6, 3, 4, 2], keep: [0, 1, 3], say: 'Fix it. Make the Apple bar 4.', why: 'Tap the 4 in the Apple bar.', pay: 'Fixed!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(21, 48), b = R(12, 39);
    var items = [
      { kind: 'pick', say: 'Count the sides. What shape is it?', show: '<div class="partshow">' + PV.poly(PV.SHP.pent2) + '</div>', opts: ['triangle', 'quadrilateral', 'pentagon', 'hexagon'], right: 2, n: 'pentagon', why: '5 sides: a <b>pentagon</b>.' },
      { kind: 'pick', say: 'What part is shaded?', show: '<div class="partshow">' + PV.part('rect', 4, { shaded: [0] }) + '</div>', opts: ['one half', 'one third', 'one fourth'], right: 2, n: 'one fourth', why: '4 equal parts, 1 shaded: <b>one fourth</b>.' },
      { kind: 'pad', n: a + b, say: 'Add them.', show: '<div class="num" style="text-align:center">' + a + ' + ' + b + ' = <span style="color:#e0452b">?</span></div>', why: PV.whyAdd ? PV.whyAdd(a, b) : a + ' + ' + b + ' = <b>' + (a + b) + '</b>.' },
      I.count(false)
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
    PV.show(sc, STAGE.say('I can read and make <em>graphs</em>!') +
      '<div class="donepic"><div>' + graph({ s: SETS[2], v: TV }) + '</div><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your trip graph</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> ask your family their favorite fruit. Make tally marks.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-sticker-sheets.webp','Sheets of small colored stickers']], id: 'g2-data1', skill: 'I can read and make picture graphs and bar graphs.', builds: 'Adding and taking away to 100', grower: { label: 'Sticker chart', slots: 40 }, screens: S }); });
})();
