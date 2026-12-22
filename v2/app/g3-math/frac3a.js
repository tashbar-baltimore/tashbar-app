/* v2/app/g3-math/frac3a.js: Grade 3 Math, Unit 4, Lesson 12, from 1.0 MATH.FRAC.L04.01 ("Find fractions on a number line").
   I can show a fraction on a number line by counting equal jumps. Builds on frac3e (name a fraction: top and bottom), Grade 2 halves, thirds and fourths (g2-math frac1) and est1 (numbers on a line).
   Story: the bus route from home (0) to the yeshiva (1), with stops at equal jumps. New kind `fline` (pv.js): tap the mark for a fraction, or shade the jumps from 0 to a dot.
   Big moment: three boys' bus stops; a wrong mark names the fraction he tapped. Template: docs/v2-g2-math/LESSON-TEMPLATE.md.
   Scene (S1, seat L23-G3 2026-12-22): the story picture stays; the fraction model he works on sits on a board in it (PV.run board), and each first-try right answer adds a yellow stop sign on the road. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-frac0401-today.webp', shmuli: '/pics/core-f-cast-shmuli.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var HOME = ['Home', 'Yeshiva'];
  var turn = 0;
  var mini = function (d, a) { var h = '<div class="fl" style="height:90px"><div class="flbar"></div>';   /* a drawn line to look at (no buttons) */
    for (var m = 0; m <= d; m++) h += '<span class="flm' + (m === 0 || m === d ? ' end' : '') + '" style="left:' + (m / d * 100) + '%"><i></i>' + (m === 0 || m === d ? '<b>' + (m / d) + '</b>' : '') + '</span>';
    return h + (a ? '<div class="fldot" style="left:' + (a / d * 100) + '%"></div>' : '') + '</div>'; };
  var I = {
    place: function (d, a) { d = d || PV.pick([3, 4, 6, 8]); a = a || R(1, d - 1); return { kind: 'fline', mode: 'place', d: d, a: a, home: HOME, say: 'Tap the mark for ' + a + '/' + d + '.', short: 'place ' + a + '/' + d,
      why: d + ' equal jumps to 1. Count ' + a + ' jumps from 0: <b>' + a + '/' + d + '</b>.' }; },
    /* review 4: after shading, he names the fraction (not by looks alone) */
    name: function (d, a) { var o = [a + '/' + d, a + '/' + (d + 1), d + '/' + a].sort(function () { return Math.random() - .5; });
      return { kind: 'pick', say: 'What fraction did you shade?', opts: o, right: o.indexOf(a + '/' + d), n: a + '/' + d, why: d + ' jumps make 1. ' + a + ' are shaded: <b>' + a + '/' + d + '</b>.' }; },
    shade: function (d, a) { d = d || PV.pick([3, 4, 6, 8]); a = a || R(1, d - 1); return { kind: 'fline', mode: 'shade', d: d, a: a, then: (function () { var t = I.name(d, a); t.onRight = function () { KEPT.push(a + '/' + d); }; return t; })(), noFrac: true, say: 'Shade every jump from 0 to the dot.', short: 'shade ' + a + '/' + d,
      why: d + ' jumps make 1. The dot is ' + a + ' jumps from 0: <b>' + a + '/' + d + '</b>.' }; },
    /* review 4: he shades the jumps from 0 to 1, then says how many (an act, not a plain pick) */
    jumps: function () { var d = PV.pick([3, 4, 5, 6, 8]), opts = [String(d), String(d + 1), String(PV.pick([d - 1, d + 2]))].sort(function () { return Math.random() - .5; });
      return { kind: 'fline', mode: 'shade', d: d, a: d, say: 'Shade every jump from 0 to 1.', short: 'jumps ' + d, act: true, why: (d + 1) + ' marks make <b>' + d + ' jumps</b>. Count the spaces.',
        then: { kind: 'pick', say: 'How many jumps make 1?', opts: opts, right: opts.indexOf(String(d)), n: String(d), why: (d + 1) + ' marks make <b>' + d + ' jumps</b>. Count the spaces.' } }; }
  };
  var KEPT = PV.keep(I, function (it) { var k = it.kind; if (it.then) return null; return k === 'fline' || k === 'fcut' ? it.a + '/' + it.d : k === 'fbar' ? it.n + '/' + it.d : k === 'trays' ? it.n + '/' + it.b : k === 'fcmp' ? it.a1 + '/' + it.b1 + it.n + it.a2 + '/' + it.b2 : null; });   /* the grower shows the fractions he made (review l23g3-s1-fresh3) */
  var LEVELS = [
    { name: 'Level 1: halves and fourths', n: 2, gen: function (k) { return [function () { return I.place(4, 1 + (turn++ % 3)); }, function () { return I.shade(4); }, function () { return I.place(4); }, function () { return I.shade(PV.pick([2, 4])); }][k](); } },
    { name: 'Level 2: count the jumps', n: 2, gen: function (k) { return [function () { return I.shade(3); }, I.jumps, function () { return I.place(6); }, function () { return I.shade(6); }][k](); } },
    { name: 'Level 3: eighths and more', n: 2, gen: function (k) { return [function () { return I.place(8); }, function () { return I.shade(8); }, I.jumps, function () { return I.place(PV.pick([3, 6])); }][k](); } }
  ];
  var checkSet = function () { return [I.place(4), I.shade(6), I.jumps(), I.place(8), I.shade(3), I.place(6)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The bus route', run: function (sc) {
    PV.show(sc, STAGE.say('The bus goes from home to <em>yeshiva</em>.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Two boys at a bus stop point down a long road lined with evenly spaced bus stops"><div class="side">' +
      '<p>Home is 0. Yeshiva is 1.</p><p>The stops are the same distance apart.</p><p>Binyamin stops in the middle.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The bus route', run: function (sc) {
    var it = I.place(2, 1); it.say = 'Tap where Binyamin stops.'; it.pay = '1/2 of the way!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Warm-up! A pie in 4 equal parts. One part is?', show: '<div class="num" style="text-align:center">1 of 4 equal parts</div>', opts: ['1/4', '1/3', '4/1'], right: 0, n: '1/4',
      why: '1 part of 4 equal parts is <b>1/4</b>.', pay: '1/4!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'round', v: 26, lo: 20, st: 1, n: 30, say: 'Warm-up! Round 26 to the nearest ten.', why: '26 is 4 from 30: <b>30</b>.', pay: '30!' }; PV.ask(sc, it, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  /* TEACH (1b, review l23g3-s1-fresh3): for each way, Watch me plays it on the bus-route board (PV.playDemo), then Together right after */
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: jumps on the line', run: function (sc) {
    PV.playDemo(sc, 'The dot is on the route. Shade to it.', I.shade(4, 3), [
      { line: 'Home is 0. Yeshiva is 1. 4 equal jumps.' },
      { line: 'I shade each jump from 0 to the dot.', sel: ['#fl [data-fs="1"]', '#fl [data-fs="2"]', '#fl [data-fs="3"]'] },
      { line: '3 jumps of 4. The dot is at <b>3/4</b>.', wait: 1800 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start at 0. Shade one jump at a time.', false]; var it = I.shade(3, 2); it.pay = '2/3 of the way!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count the spaces between the marks.', true];
    PV.ask(sc, { kind: 'who', say: 'Where is the dot? Who\'s right?', show: mini(3, 2),
      opts: [{ name: 'Avi', say: '2/4: 4 marks', pic: PIC.avi }, { name: 'Eli', say: '3/2: 3 jumps, dot on 2', pic: PIC.eli }, { name: 'Shmuli', say: '2/3: 3 jumps to 1', pic: PIC.shmuli }], right: 2,
      why: 'Avi counted the 4 marks. Count the 3 jumps: <b>2/3</b>. Eli turned it upside down.', pay: 'Shmuli counted jumps!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: find the mark', run: function (sc) {
    PV.playDemo(sc, 'Tap the mark for <em>5/8</em>.', I.place(8, 5), [
      { line: 'The bottom is 8: 8 jumps from 0 to 1.' },
      { line: 'The top is 5: I count 5 jumps from 0.' },
      { line: '1 jump.', mark: '#fl [data-fm="1"]', wait: 700 },
      { line: '2 jumps.', mark: '#fl [data-fm="2"]', wait: 700 },
      { line: '3 jumps.', mark: '#fl [data-fm="3"]', wait: 700 },
      { line: '4 jumps.', mark: '#fl [data-fm="4"]', wait: 700 },
      { line: '5 jumps.', mark: '#fl [data-fm="5"]', wait: 700 },
      { line: 'This mark is <b>5/8</b>.', mark: '#fl [data-fm="5"]', wait: 1800 }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count jumps from 0.', false]; PV.ask(sc, I.place(6), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Marks are one more than jumps.', true]; PV.ask(sc, I.jumps(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('Count the equal <em>jumps</em> from 0 to 1!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Two boys at a bus stop point down a long road lined with evenly spaced bus stops"><div>' + STAGE.finish(stars) + '</div></div>' +
      (PV.log.product.length ? '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your bus stops</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' : '') +   /* no big moment in the lean lesson: no empty report (review 4) */
      '');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ lean: true, game: { game: 'bakery', skill: 'MATH.FRAC.L04.01' }, shufPicks: true, board: [4, 70, 96, 99],   /* every fraction model of the lesson sits on a board in the scene (S1) */
    scene: { pic: PIC.scene, alt: 'A long road with bus stops in a row, and two boys at a bus stop',
    /* every first-try right answer adds a yellow stop sign on the road (drawn below) */
    grows: { drawn: true },
    draw: function (grew) { var P = KEPT.slice(-14), k = P.length, h = '';
      for (var i = 0; i < k; i++) { var x = 5 + i * 6.6, y = 37; h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="' + PV.keepTag + 'left:' + x + '%;top:' + y + '%;transform:translate(-50%,-50%);width:5.4%;aspect-ratio:1;color:#3a2400;text-shadow:none;border-radius:50%;background:#f1c40f;border:2px solid #7a5a00">' + P[i] + '</span>'; }
      return h; } }, photos: [['/pics/city-bus-seats-inside.webp', 'Seats and yellow poles inside a city bus']], id: 'g3-frac3a', skill: 'I can show a fraction on a number line by counting equal jumps.', builds: 'frac3e: name a fraction, and est1: numbers on a line', grower: { label: 'Bus stops', slots: 40 }, screens: S }); });
})();
