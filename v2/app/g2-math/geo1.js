/* v2/app/g2-math/geo1.js: Grade 2 Math, Unit 5 (geometry and fractions), Lesson 2, from 1.0 MATH.GEO (Grade 2 "Shapes by sides and corners").
   I can name shapes by counting sides and corners. Builds on Lesson 1 (fair shares of shapes).
   Story: paper decorations for the sukkah. Shapes are drawn as the math model; scenes come from the library. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd, SHP = PV.SHP, SN = PV.SN;
  var PIC = { scene: '/pics/core-math-geo0501-today.webp', make: '/pics/g1-sukkah-p1.webp', zaidy: '/pics/core-f-cast-zaidy.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var BY = { 3: ['tri', 'tri2', 'tri3'], 4: ['sq', 'rect', 'trap', 'kite'], 5: ['pent', 'pent2'], 6: ['hex', 'hex2'] };
  var ANS = { 3: [[0, 0], [3, 0], [1, 2]], 4: [[0, 0], [3, 0], [3, 2], [0, 2]], 5: [[1, 0], [4, 0], [5, 2], [2, 3], [0, 2]], 6: [[1, 0], [3, 0], [4, 1], [3, 3], [1, 3], [0, 1]] };
  var key = function (n) { return PV.pick(BY[n]); }, NAMES = ['triangle', 'quadrilateral', 'pentagon', 'hexagon'];
  var I = {
    sides: function (n) { var k = key(n); return { kind: 'trace', what: 'side', pts: SHP[k], n: n + ' sides', say: 'Tap each <em>side</em> to count it.', short: 'sides of a ' + SN[n], why: 'It has <b>' + n + ' sides</b>. Tap each side once.' }; },
    corners: function (n) { var k = key(n); return { kind: 'trace', what: 'corner', pts: SHP[k], n: n + ' corners', say: 'Tap each <em>corner</em> to count it.', short: 'corners of a ' + SN[n], why: 'It has <b>' + n + ' corners</b>. Tap each corner once.' }; },
    name: function (n) { return { kind: 'pick', say: 'Count the sides. What shape is it?', show: '<div class="partshow">' + PV.poly(SHP[key(n)]) + '</div>', opts: NAMES, right: n - 3, n: SN[n], short: 'name a ' + n + '-sided shape',
      why: n + ' sides: a <b>' + SN[n] + '</b>.' }; },
    which: function (n) { var o = [3, 4, 5, 6].filter(function (x) { return x !== n; }); o = [n, PV.pick(o)]; o.push([3, 4, 5, 6].filter(function (x) { return o.indexOf(x) < 0; })[R(0, 1)]);
      o.sort(function () { return Math.random() - .5; }); return { kind: 'shapes', opts: o.map(key), right: o.indexOf(n), ansText: SN[n], say: 'Which is a <em>' + SN[n] + '</em>?', short: 'find the ' + SN[n], why: 'A ' + SN[n] + ' has <b>' + n + ' sides</b>. Count them.' }; },
    match: function (n) { return { kind: 'pad', n: n, say: 'A shape has ' + n + ' sides. How many corners?', show: '<div class="partshow">' + PV.poly(SHP[key(n)]) + '</div>', short: n + ' sides, ? corners', why: 'Sides and corners match: <b>' + n + ' corners</b>.' }; },
    dots: function (n) { return { kind: 'dots', n: n, ans: ANS[n], ansText: n + ' corners', say: 'Make a shape with <em>' + n + ' corners</em>.', short: 'make ' + n + ' corners', why: 'Tap exactly <b>' + n + ' dots</b>, not in a line.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: count sides', n: 4, gen: function (k) { return [function () { return I.sides(3); }, function () { return I.sides(4); }, function () { return I.name(R(3, 4)); }, function () { return I.sides(5); }][k](); } },
    { name: 'Level 2: count corners', n: 4, gen: function (k) { return [function () { return I.corners(R(4, 6)); }, function () { return I.match(R(4, 6)); }, function () { return I.which(R(3, 6)); }, function () { return I.name(R(5, 6)); }][k](); } },
    { name: 'Level 3: make and name', n: 4, gen: function (k) { return [function () { return I.dots(R(4, 5)); }, function () { return I.which(R(4, 6)); }, function () { return I.sides(6); }, function () { return I.corners(R(3, 6)); }][k](); } }
  ];
  var checkSet = function () { return [I.sides(R(4, 6)), I.name(R(3, 6)), I.which(R(3, 6)), I.match(R(3, 6)), I.dots(R(3, 6)), I.corners(R(3, 6))]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Sukkah shapes', run: function (sc) {
    PV.show(sc, STAGE.say('The sukkah is up! Time to <em>decorate</em>.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Two boys hold a carpenter square on a sukkah wall"><div class="side">' +
      '<p>We will cut paper shapes.</p><p>Each shape has a name.</p><p>How do we know its name?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Sukkah shapes', run: function (sc) {
    var it = I.which(3); it.say = 'You know this one! Which is a <em>triangle</em>?'; it.pay = 'Three sides: a triangle!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'shade', shape: 'rect', n: 4, k: 1, say: 'Warm-up! Shade <em>one fourth</em>.', why: '4 equal parts. Shade <b>1 part</b>.', pay: 'One fourth!' }; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Warm-up! Is this cut in halves?', show: '<div class="partshow">' + PV.part('rect', 2, { unequal: true }) + '</div>', opts: ['Yes, two equal halves', 'No, the parts are not equal', 'No, it has 3 parts'], keep: true, right: 1, n: 'No', why: 'Halves are equal. These are not.', pay: 'Halves must be equal!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, k, what, notes, end) {
    var m = [];
    PV.show(sc, STAGE.say(title) + '<div class="partshow" id="wp"></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var draw = function () { PV.$('#wp').innerHTML = PV.poly(SHP[k], { tap: what, marked: m }); };
    draw(); var i = 0, n = SHP[k].length;
    var more = function () { if (m.length < n) m.push(m.length); else i = notes.length; draw();
      var li = PV.$$('.steps li')[Math.min(m.length, notes.length) - 1]; PV.$$('.steps li').forEach(function (x, j) { if (j < m.length) x.classList.add('on'); });
      if (li) STAGE.speak(li.innerHTML);
      if (m.length < n) PV.next('Show me', more); else { PV.$$('.steps li').forEach(function (x) { x.classList.add('on'); }); var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: sides', run: function (sc) {
    worked(sc, 'A <em>side</em> is a straight edge.', 'pent', 'side', ['Start at the top. Side 1.', 'Go around. Side 2.', 'Side 3.', 'Side 4.', 'Back to the start: 5 sides.'], '5 sides: a pentagon.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: corners', run: function (sc) {
    worked(sc, 'A <em>corner</em> is where two sides meet.', 'trap', 'corner', ['Corner 1.', 'Corner 2.', 'Corner 3.', '4 corners. 4 sides too!'], 'Sides and corners always match.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: names', run: function (sc) {
    PV.show(sc, STAGE.say('Count the sides. Then say the <em>name</em>.') + '<div class="partrow">' + [3, 4, 5, 6].map(function (n) { return '<div class="card" style="text-align:center">' + PV.poly(SHP[BY[n][0]]) + '<p style="margin:2px 0;font-size:20px"><b>' + n + '</b> ' + SN[n] + '</p></div>'; }).join('') + '</div>' +
      '<p style="font-size:22px;text-align:center">Any shape with 4 sides is a <b>quadrilateral</b>.</p><p style="font-size:22px;text-align:center">Squares and rectangles are quadrilaterals too.</p>');
    PV.next();
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start at the top. Tap each side once.', false]; var it = I.sides(4); it.say = 'Count with me. Tap each <em>side</em>.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count the sides first.', true];
    PV.ask(sc, { kind: 'who', say: 'Is this a hexagon? Who\'s right?', show: '<div class="partshow">' + PV.poly(SHP.hex2) + '</div>',
      opts: [{ name: 'Chaim', say: 'No, it has a dent', pic: PIC.chaim }, { name: 'Eli', say: 'No, it has 5 sides', pic: PIC.eli }, { name: 'Avi', say: 'Yes, it has 6 sides', pic: PIC.avi }], right: 2,
      why: 'Count: 6 sides. Any 6-sided shape is a hexagon. Eli missed a side.', pay: 'Avi counted the sides!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A corner is where two sides meet.', true]; var it = I.corners(5); it.say = 'Now tap each <em>corner</em>.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = I.dots(3); it.say = 'Tap 3 dots. Make a triangle!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: cut four paper shapes for the sukkah on the dot grid */
  var ORD = [4, 5, 6, 3], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Make the decorations', run: function bigRun(sc) {
    var n = ORD[oi]; window.__big = { dots: true }; STAGE.item();
    var it = I.dots(n); it.say = 'Decoration ' + (oi + 1) + ' of 4: a <em>' + SN[n] + '</em>.'; it.why = 'A ' + SN[n] + ' needs <b>' + n + ' corners</b>. Not in a line.'; it.pay = 'A ' + SN[n] + ' for the sukkah!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: n + ' sides', slip: SN[n] }); oi++; if (oi < 4) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.zaidy + '" alt="Zeidy"><p style="margin:0;font-size:20px">Zeidy holds the paper. You draw.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Make the decorations', run: function (sc) {
    var it = I.match(6); it.say = 'A hexagon has 6 sides. How many corners?'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali counted 5 sides here. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali"><div class="partshow">' + PV.poly(SHP.sq, { tap: 'side', marked: [0, 1, 2, 3] }).replace('</svg>', '<circle cx="74" cy="12" r="8" fill="#e0452b"/><text x="74" y="16" font-size="11" font-weight="800" fill="#fff" text-anchor="middle">5</text></svg>') + '</div></div>',
      opts: ['He counted one side twice.', 'A square has 5 sides.', 'He counted the corners.'], right: 0, n: 'twice',
      why: 'A square has 4 sides. He counted one again.', pay: 'Count each side once!' }, 'learn', function () {
      var it = I.sides(4); it.say = 'Fix it. Count each side <em>once</em>.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var h = R(1, 12), m = R(1, 11) * 5;
    var items = [
      { kind: 'pick', say: 'What part is shaded?', show: '<div class="partshow">' + PV.part('circle', 3, { shaded: [0] }) + '</div>', opts: ['one half', 'one third', 'one fourth'], right: 1, n: 'one third', why: '3 equal parts, 1 shaded: <b>one third</b>.' },
      { kind: 'tread', h: h, m: m, n: PV.tstr(h, m), why: 'Short hand past the ' + h + '. Long hand on the ' + (m / 5) + ': ' + m + ' minutes. <b>' + PV.tstr(h, m) + '</b>.' },
      { kind: 'rmeas', start: 0, n: 8, say: 'Tap where the ribbon ends.', why: 'It ends at 8: <b>8 inches</b>.' },
      I.name(R(3, 6))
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
    PV.show(sc, STAGE.say('I can name shapes by <em>sides and corners</em>!') +
      '<div class="donepic"><img src="' + PIC.make + '" alt="Two boys make paper decorations at the table"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your sukkah decorations</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> find a shape with 4 sides. Count its corners.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-paper-chain.webp','A chain of rolled colored paper'],['/pics/g2m-paper-garland.webp','A rainbow paper garland'],['/pics/sukkah-canvas.jpg','A sukkah']], id: 'g2-geo1', skill: 'I can name shapes by counting sides and corners.', builds: 'Cutting shapes into equal parts', grower: { label: 'Sukkah chain', slots: 40 }, screens: S }); });
})();
