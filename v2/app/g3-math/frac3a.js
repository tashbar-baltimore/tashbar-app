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
    shade: function (d, a) { d = d || PV.pick([3, 4, 6, 8]); a = a || R(1, d - 1); return { kind: 'fline', mode: 'shade', d: d, a: a, say: 'What fraction is the dot? Shade every jump from 0 to it.', short: 'shade ' + a + '/' + d,
      why: d + ' jumps make 1. The dot is ' + a + ' jumps from 0: <b>' + a + '/' + d + '</b>.' }; },
    jumps: function () { var d = PV.pick([3, 4, 5, 6, 8]), opts = [String(d), String(d + 1), String(PV.pick([d - 1, d + 2]))].sort(function () { return Math.random() - .5; });
      return { kind: 'pick', say: 'This line has ' + (d + 1) + ' marks. How many jumps?', show: mini(d, 0), opts: opts, right: opts.indexOf(String(d)), n: String(d), short: 'jumps ' + d,
        why: (d + 1) + ' marks make <b>' + d + ' jumps</b>. Count the spaces.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: halves and fourths', n: 4, gen: function (k) { return [function () { return I.place(4, 1 + (turn++ % 3)); }, function () { return I.shade(4); }, function () { return I.place(4); }, function () { return I.shade(PV.pick([2, 4])); }][k](); } },
    { name: 'Level 2: count the jumps', n: 4, gen: function (k) { return [function () { return I.shade(3); }, I.jumps, function () { return I.place(6); }, function () { return I.shade(6); }][k](); } },
    { name: 'Level 3: eighths and more', n: 4, gen: function (k) { return [function () { return I.place(8); }, function () { return I.shade(8); }, I.jumps, function () { return I.place(PV.pick([3, 6])); }][k](); } }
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
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a number line', run: function (sc) {
    worked(sc, 'The route is a <em>number line</em>.', mini(4, 0),
      ['Home is 0. Yeshiva is 1.', 'The line has 4 equal jumps.', 'Each jump is 1/4 of the way.', 'Two jumps make 2/4.'], 'Each equal jump is one part.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: jumps, not marks', run: function (sc) {
    worked(sc, 'Count the <em>jumps</em>, not the marks.', mini(3, 2),
      ['This line has 4 marks.', 'But only 3 jumps from 0 to 1.', 'The dot is 2 jumps from 0.', 'The dot is at 2/3.'], 'Jumps make the bottom number.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: top and bottom', run: function (sc) {
    worked(sc, 'Two numbers name the <em>spot</em>.', mini(8, 5),
      ['Bottom: jumps from 0 to 1. 8.', 'Top: jumps from 0 to the dot. 5.', 'The dot is at 5/8.', 'Read it: five eighths.'], 'Bottom: jumps to 1. Top: jumps to the dot.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start at 0. Shade one jump at a time.', false]; var it = I.shade(4, 3); it.pay = '3/4 of the way!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count the spaces between the marks.', true];
    PV.ask(sc, { kind: 'who', say: 'Where is the dot? Who\'s right?', show: mini(3, 2),
      opts: [{ name: 'Avi', say: '2/4: 4 marks', pic: PIC.avi }, { name: 'Eli', say: '3/2: 3 jumps, dot on 2', pic: PIC.eli }, { name: 'Shmuli', say: '2/3: 3 jumps to 1', pic: PIC.shmuli }], right: 2,
      why: 'Avi counted the 4 marks. Count the 3 jumps: <b>2/3</b>. Eli turned it upside down.', pay: 'Shmuli counted jumps!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Marks are one more than jumps.', true]; PV.ask(sc, I.jumps(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count jumps from 0.', true]; PV.ask(sc, I.place(6), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: three boys' bus stops on the route */
  var STOPS = [['Dovi', 6, 2, 'place'], ['Eli', 6, 5, 'place'], ['Ari', 8, 5, 'shade'], ['Shmuel', 4, 3, 'shade']], si = 0;
  S.push({ id: 'big', sec: 'build', label: 'The bus stops', run: function bigRun(sc) {
    var st = STOPS[si]; window.__big = { ask: true }; STAGE.item();
    var it = st[3] === 'place' ? I.place(st[1], st[2]) : I.shade(st[1], st[2]);
    it.say = st[3] === 'place' ? st[0] + ' gets off at ' + st[2] + '/' + st[1] + '. Tap it.' : st[0] + ' gets off at the dot. What fraction?'; it.pay = st[0] + ': ' + st[2] + '/' + st[1] + ' of the way!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: st[0], slip: st[2] + '/' + st[1] + ' of the way' }); si++; if (si < STOPS.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="A road with evenly spaced bus stops" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Four boys ride the bus. Find each stop.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'The bus stops', run: function (sc) {
    var it = I.place(3, 2); it.say = 'Tzvi gets off at 2/3. Tap it.'; it.pay = 'Tzvi: 2/3 of the way!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'Tzvi', slip: '2/3 of the way' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote 4/7 for this dot. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"></div>' + mini(6, 4),
      opts: ['He counted 7 marks. There are 6 jumps.', 'The dot is at 7/4.', 'He should count from 1.'], right: 0, n: '6 jumps',
      why: 'Count the 6 jumps, not the 7 marks: 4/6.', pay: 'Jumps, not marks!' }, 'learn', function () {
      var it = I.shade(6, 4); it.say = 'Fix it. Shade the jumps to the dot.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 320, say: 'What is 8 × 40?', show: '<div class="num" style="text-align:center">8 × 40 = <span style="color:#e0452b">?</span></div>', why: '8 × 4 = 32. 32 tens = <b>320</b>.' },
      { kind: 'pad', n: 8, say: 'What is 48 ÷ 6?', show: '<div class="num" style="text-align:center">48 ÷ 6 = <span style="color:#e0452b">?</span></div>', why: '6 × 8 = 48: <b>8</b>.' },
      I.place(8, 5),
      { kind: 'pad', n: 27, say: 'What number is missing?', show: '<div class="num" style="text-align:center">12, 17, 22, <span style="color:#e0452b">?</span>, 32</div>', why: 'The rule is +5: <b>27</b>.' }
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
    PV.show(sc, STAGE.say('Count the equal <em>jumps</em> from 0 to 1!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Two boys at a bus stop point down a long road lined with evenly spaced bus stops"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your bus stops</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> walk across a room in 4 equal steps. Say each fourth.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, board: [4, 70, 96, 99],   /* every fraction model of the lesson sits on a board in the scene (S1) */
    scene: { pic: PIC.scene, alt: 'A long road with bus stops in a row, and two boys at a bus stop',
    /* every first-try right answer adds a yellow stop sign on the road (drawn below) */
    grows: { drawn: true },
    draw: function (grew) { var k = Math.min(18, STAGE.state ? STAGE.state().filled : 0), h = '';
      for (var i = 0; i < k; i++) { var x = 4 + i * 5.3, y = 37; h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="left:' + x + '%;top:' + y + '%;transform:translate(-50%,-50%);width:2.2%;aspect-ratio:1;border-radius:50%;background:#f1c40f;border:2px solid #7a5a00"></span>'; }
      return h; } }, photos: [['/pics/city-bus-seats-inside.webp', 'Seats and yellow poles inside a city bus']], id: 'g3-frac3a', skill: 'I can show a fraction on a number line by counting equal jumps.', builds: 'frac3e: name a fraction, and est1: numbers on a line', grower: { label: 'Bus stops', slots: 40 }, screens: S }); });
})();
