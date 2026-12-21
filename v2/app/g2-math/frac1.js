/* v2/app/g2-math/frac1.js: Grade 2 Math, Unit 5 (geometry and fractions), Lesson 1, from 1.0 MATH.GEO (Grade 2 "Halves and quarters").
   I can cut a whole into halves, thirds and fourths. Builds on Grade 1 halves and fourths, and Unit 4 (equal units on a ruler).
   Story: fair shares at the Melava Malka. Shapes are drawn as the math model; scenes come from the library. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd, FN = PV.FN;
  var PIC = { scene: '/pics/core-f-l0306-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var SH = function () { return PV.pick(['rect', 'circle']); }, OF = { rect: 'tray of kugel', circle: 'round cake' };
  var I = {
    shade: function (n, shape) { shape = shape || SH(); return { kind: 'shade', shape: shape, n: n, k: 1, ansText: 'one ' + FN[n][0], say: 'Shade <em>one ' + FN[n][0] + '</em>.', short: 'one ' + FN[n][0] + ' of a ' + OF[shape], why: n + ' equal parts: each is one ' + FN[n][0] + '. Shade <b>1 part</b>.' }; },
    name: function (n, shape) { shape = shape || SH(); return { kind: 'pick', say: 'What part is shaded?', show: '<div class="partshow">' + PV.part(shape, n, { shaded: [0] }) + '</div>', opts: ['one half', 'one third', 'one fourth'], right: n - 2, n: 'one ' + FN[n][0], short: '1 of ' + n + ' parts',
      why: n + ' equal parts, 1 shaded: <b>one ' + FN[n][0] + '</b>.' }; },
    equal: function (n) { var shape = SH(), r = R(0, 2), opts = [0, 1, 2].map(function (i) { return [shape, n, i !== r]; }); return { kind: 'equal', opts: opts, right: r, ansText: 'equal parts', say: 'Which is cut into <em>' + FN[n][1] + '</em>?', short: 'fair ' + FN[n][1], why: FN[n][1].charAt(0).toUpperCase() + FN[n][1].slice(1) + ' must be <b>equal</b> parts. Only one is fair.' }; },
    whole: function (n) { return { kind: 'pad', act: 'pieces', n: n, say: 'How many ' + FN[n][1] + ' make the whole?', show: '<div class="partshow">' + PV.part(SH(), n, {}) + '</div>', short: FN[n][1] + ' in a whole', why: n + ' ' + FN[n][1] + ' make one whole: <b>' + n + '</b>.' }; },
    bigger: function () { var a = R(2, 3), b = a + 1, sw = R(0, 1), L = sw ? b : a, Rt = sw ? a : b; return { kind: 'pick', say: 'Which piece is bigger?', show: '<div class="partrow">' + PV.part('circle', L, { shaded: [0] }) + PV.part('circle', Rt, { shaded: [0] }) + '</div>', opts: ['one ' + FN[L][0], 'one ' + FN[Rt][0], 'Same size'], keep: true, right: sw, n: 'one ' + FN[a][0], short: FN[a][0] + ' or ' + FN[b][0],
      why: 'Same cake: fewer parts means bigger pieces. <b>One ' + FN[a][0] + '</b> is bigger.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: halves and fourths', n: 4, gen: function (k) { return [function () { return I.shade(2); }, function () { return I.equal(4); }, function () { return I.shade(4); }, function () { return I.name(R(0, 1) ? 2 : 4); }][k](); } },
    { name: 'Level 2: thirds', n: 4, gen: function (k) { return [function () { return I.shade(3); }, function () { return I.equal(3); }, function () { return I.name(3); }, function () { return I.whole(3); }][k](); } },
    { name: 'Level 3: mixed', n: 4, gen: function (k) { return [function () { return I.shade(R(2, 4), 'rect'); }, I.bigger, function () { return I.whole(R(2, 4)); }, function () { return I.equal(R(2, 4)); }][k](); } }
  ];
  var checkSet = function () { return [I.equal(R(3, 4)), I.shade(R(2, 4)), I.name(R(2, 4)), I.whole(R(2, 4)), I.bigger(), I.shade(R(2, 4), 'rect')]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Fair shares', run: function (sc) {
    PV.show(sc, STAGE.say('Motzei Shabbos! <em>Melava Malka</em> time.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Dovid and Zeidy take a tray out of the oven"><div class="side">' +
      '<p>Zeidy baked treats.</p><p>The boys must share fairly.</p><p>What does fair mean?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Fair shares', run: function (sc) {
    var it = I.equal(2); it.say = 'Two boys share. Which cut is fair?'; it.pay = 'Fair! Two equal parts.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, say: 'Warm-up! 8 rugelach, 2 boys. Each gets?', show: '<div class="num" style="text-align:center">8 = <span style="color:#e0452b">?</span> + <span style="color:#e0452b">?</span></div>', why: '4 + 4 = 8. Each gets <b>4</b>.', pay: 'Fair: 4 each!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'rmeas', start: 0, n: 6, say: 'Warm-up! Tap where the ribbon ends.', why: 'It ends at 6: <b>6 inches</b>.', pay: '6 inches!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, frames, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + '<div class="partrow" id="wp"></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var draw = function () { var f = frames[Math.min(k, frames.length - 1)]; PV.$('#wp').innerHTML = f.map(function (x) { return PV.part(x[0], x[1], { shaded: x[2] || [], unequal: x[3] }); }).join(''); };
    var mark = function () { draw(); var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: fair shares', run: function (sc) {
    worked(sc, 'Fair shares are <em>equal</em> parts.', [[['circle', 1]], [['circle', 2, [], true]], [['circle', 2]], [['circle', 2, [0]]]],
      ['Here is one whole cake.', 'Cut like this? Not fair! One part is bigger.', 'Cut into 2 equal parts. Fair!', 'Each part is <b>one half</b>.'], 'Equal parts are fair shares.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: names', run: function (sc) {
    worked(sc, 'Each share has a <em>name</em>.', [[['rect', 2, [0]], ['rect', 3], ['rect', 4]], [['rect', 2, [0]], ['rect', 3, [0]], ['rect', 4]], [['rect', 2, [0]], ['rect', 3, [0]], ['rect', 4, [0]]]],
      ['2 equal parts: halves.', '3 equal parts: thirds.', '4 equal parts: fourths.'], 'Halves, thirds, fourths.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: more parts, smaller pieces', run: function (sc) {
    worked(sc, 'Same cake, more parts: <em>smaller</em> pieces.', [[['circle', 2, [0]], ['circle', 4]], [['circle', 2, [0]], ['circle', 4, [0]]], [['circle', 2, [0]], ['circle', 4, [0, 1, 2, 3]]]],
      ['One half of a cake.', 'One fourth of the same cake is smaller.', '4 fourths make the whole cake.'], '4 fourths make one whole. So do 2 halves.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the parts: 4. Tap just one.', false]; var it = I.shade(4, 'rect'); it.say = '4 boys share the kugel. Shade one share.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Are both parts the same size?', true];
    PV.ask(sc, { kind: 'who', say: 'Is this cake cut in halves?', show: '<div class="partshow">' + PV.part('circle', 2, { unequal: true }) + '</div>',
      opts: [{ name: 'Avi', say: 'No, not equal', pic: PIC.avi }, { name: 'Chaim', say: 'Yes, 2 parts', pic: PIC.chaim }, { name: 'Eli', say: 'Yes, it is a circle', pic: PIC.eli }], right: 0,
      why: 'Halves must be equal. One part is bigger. Not halves! A circle can be cut in parts that are not equal.', pay: 'Avi checked: not equal.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the equal parts. The name comes from that number.', true]; var it = I.name(3, 'circle'); it.say = 'Count the parts. Then name it.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.ask(sc, I.equal(3), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: pick how to cut for the boys at the table, then shade one boy's share */
  /* five tables: halves, fourths and thirds of a round cake, then thirds and halves of a long one */
  var TABLES = [[2, 'circle', 'Dovid and Avi'], [4, 'rect', 'Four cousins'], [3, 'circle', 'Chaim, Eli and Moshe'], [3, 'rect', 'Three brothers'], [2, 'rect', 'Moshe and Eli']], ti = 0;
  S.push({ id: 'big', sec: 'build', label: 'Cut fairly', run: function bigRun(sc) {
    var t = TABLES[ti]; window.__big = { cut: t[0] }; STAGE.item();
    PV.show(sc, '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Table ' + (ti + 1) + ' of ' + TABLES.length + '</p><div class="guide"><img src="' + PIC.zaidy + '" alt="Zeidy">' + STAGE.say(t[2] + ' share a ' + OF[t[1]] + '. Cut it!') + '</div>' +
      '<div class="partshow">' + PV.part(t[1], 1, {}) + '</div><div class="hopbtns">' + [2, 3, 4].map(function (n) { return '<button class="trade" data-cut="' + n + '">' + n + ' equal parts</button>'; }).join('') + '</div>');
    PV.$$('[data-cut]').forEach(function (b) { b.onclick = function () {
      var n = +b.dataset.cut; if (n !== t[0]) {   /* show what that cut does: a piece left over, or a boy with none */
        var k = Math.min(n, t[0]), sh = []; for (var j = 0; j < k; j++) sh.push(j);
        PV.$('.partshow').innerHTML = PV.part(t[1], n, { shaded: sh });
        STAGE.wrong(b); PV.fb('no', n > t[0] ? n + ' parts, ' + t[0] + ' boys. <b>' + (n - t[0]) + ' part' + (n - t[0] > 1 ? 's are' : ' is') + ' left over!</b> Cut ' + t[0] + ' equal parts.'
          : n + ' parts, ' + t[0] + ' boys. <b>' + (t[0] - n === 1 ? 'One boy gets' : (t[0] - n) + ' boys get') + ' nothing!</b> Cut ' + t[0] + ' equal parts.'); return; }
      var it = I.shade(t[0], t[1]); it.say = 'Now shade <em>one</em> boy\'s share.'; it.why = 'One share of ' + t[0] + ' is <b>one ' + FN[t[0]][0] + '</b>.'; it.pay = 'Each boy gets one ' + FN[t[0]][0] + '!';
      PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: t[2], slip: 'one ' + FN[t[0]][0] + ' each' }); ti++; if (ti < TABLES.length) bigRun(sc); else PV.go(); });
    }; });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Cut fairly', run: function (sc) {
    var it = I.bigger(); it.say = 'Two cakes, two shares. Which share is bigger?'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says these are fourths. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali"><div class="partshow">' + PV.part('rect', 4, { unequal: true }) + '</div></div>',
      opts: ['The parts are not equal.', 'There are only 3 parts.', 'It should be a circle.'], right: 0, n: 'not equal',
      why: '4 parts, but not equal. Fourths must be equal.', pay: 'Fair shares are equal!' }, 'learn', function () {
      var it = I.equal(4); it.say = 'Fix it. Which shows real fourths?'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var h = R(1, 12), m = R(1, 11) * 5; if (m === 30) m = 25;
    var items = [
      { kind: 'tread', h: h, m: m, n: PV.tstr(h, m), why: 'Short hand past the ' + h + '. Long hand on the ' + (m / 5) + ': ' + m + ' minutes. <b>' + PV.tstr(h, m) + '</b>.' },
      { kind: 'rmeas', start: 2, n: 5, say: 'How many inches long?', why: '7 − 2 = <b>5 inches</b>.' },
      { kind: 'count', coins: ['q', 'd', 'd', 'n', 'p'], n: 51, say: 'How much money?', why: '25, 35, 45, 50, 51. <b>51¢</b>.' },
      I.name(R(2, 4))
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
    PV.show(sc, STAGE.say('I can make <em>fair shares</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Dovid and Zeidy bake together"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your fair tables</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> fold a napkin into halves, then fourths.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/braided-challah-sesame.webp','A braided challah','challah'],['/pics/cheese-pizza-basil.webp','A round pizza','pizza'],['/pics/round-chocolate-cake.webp','A round chocolate cake','cake'],['/pics/potato-kugel-in-oven.webp','A pan of potato kugel','kugel'], ['/pics/core-f-l0306-today.webp', 'A boy and Zeidy take a tray from the oven']], id: 'g2-frac1', skill: 'I can cut a whole into halves, thirds and fourths.', builds: 'Halves and fourths (Grade 1)', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
