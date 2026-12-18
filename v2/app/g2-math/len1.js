/* v2/app/g2-math/len1.js: Grade 2 Math, Unit 4 (measurement), Lesson 4, from 1.0 MATH.MEAS (Grade 2 measure length).
   I can measure length in inches with a ruler. Builds on Unit 2 Lesson 3 (count up on a number line: a ruler is a number line).
   Story: ribbons for Zeidy's Tomchei Shabbos gift boxes. The ruler and ribbons are drawn as the math model; scenes come from the library.
   Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-ops0502-today.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', zaidy: '/pics/core-f-cast-zaidy.webp', eli: '/pics/core-f-cast-eli.webp' };
  var big = function (s) { return '<div class="num" style="text-align:center;font-size:44px">' + s + '</div>'; };
  var I = {
    zero: function (n) { return { kind: 'rmeas', start: 0, n: n, short: '0-' + n, why: 'It starts at 0 and ends at ' + n + '. <b>' + n + ' inches</b>.' }; },
    off: function () { var s = R(1, 4), n = R(2, 11 - s); return { kind: 'rmeas', start: s, n: n, short: s + '-' + (s + n), why: 'It starts at ' + s + ', not 0. From ' + s + ' to ' + (s + n) + ': ' + (s + n) + ' − ' + s + ' = <b>' + n + ' inches</b>.' }; },
    cut: function (n) { return { kind: 'rcut', n: n, from: 1, say: 'Cut a ribbon <em>' + n + ' inches</em> long.', short: 'cut ' + n, why: 'Stretch it from 0 to ' + n + ' on the ruler.' }; },
    cmp: function () { var a = R(6, 11), b = R(2, a - 2); return { kind: 'pad', act: 'longer', a: a, b: b, n: a - b, say: 'How much longer is red?', short: a + ' vs ' + b,
      show: PV.ruler(0, a, {}) + PV.ruler(0, b, { color: '#2c6aad' }), why: 'Red is ' + a + '. Blue is ' + b + '. ' + a + ' − ' + b + ' = <b>' + (a - b) + ' inches</b> longer.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: start at 0', n: 4, gen: function (k) { return k === 3 ? I.cut(R(3, 11)) : I.zero(R(2, 11)); } },
    { name: 'Level 2: not at 0', n: 4, gen: function (k) { return k === 2 ? I.cut(R(3, 11)) : I.off(); } },
    { name: 'Level 3: compare', n: 4, gen: function (k) { return k % 2 ? I.cmp() : I.off(); } }
  ];
  var checkSet = function () { return [I.zero(R(2, 11)), I.off(), I.off(), I.cut(R(3, 11)), I.cmp(), I.off()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Gift ribbons', run: function (sc) {
    PV.show(sc, STAGE.say('Every gift box needs a <em>ribbon</em>.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Zeidy packs rugelach into boxes while the boys watch"><div class="side">' +
      '<p>Zeidy ties a ribbon on each box.</p><p>Too short won\'t tie. Too long is a waste.</p><p>How long is this ribbon?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Gift ribbons', run: function (sc) {
    var it = I.zero(6); it.say = 'Where does the ribbon end? Tap it.'; it.pay = '6 inches long!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 5, say: 'Warm-up! How far from 3 to 8?', show: PV.hopline(3, 8, 8, [1, 1, 1, 1, 1]), why: '4, 5, 6, 7, 8: <b>5</b> hops.', pay: '5 hops!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, say: 'Warm-up! Take away.', show: big('9 − 5'), why: '9 − 5 = <b>4</b>.', pay: '4!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, frames, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + '<div id="wr"></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var draw = function () { var f = frames[Math.min(k, frames.length - 1)]; PV.$('#wr').innerHTML = PV.ruler(f[0], f[1], {}); };
    draw();
    var more = function () { k++; draw(); var li = PV.$$('.steps li')[k - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: start at 0', run: function (sc) {
    worked(sc, 'Watch me <em>measure</em>.', [[0, 0], [0, 4], [0, 4], [0, 4]],
      ['Line the ribbon up with the 0.', 'Look where the ribbon ends.', 'It ends at 4. It is <b>4 inches</b> long.'], 'Start at 0. Read where it ends.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: what is an inch', run: function (sc) {
    worked(sc, 'Each space is <em>one inch</em>.', [[0, 1], [0, 2], [0, 3], [0, 3]],
      ['From 0 to 1 is one inch.', 'From 1 to 2 is one more inch.', 'Count the spaces, not the lines: <b>3 inches</b>.'], 'An inch is one space on the ruler.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: not at 0', run: function (sc) {
    worked(sc, 'What if it does <em>not</em> start at 0?', [[2, 5], [2, 5], [2, 5]],
      ['This ribbon starts at 2 and ends at 7.', 'Count the spaces: 3, 4, 5, 6, 7. Or 7 − 2 = <b>5 inches</b>.'], 'End minus start.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = I.zero(9); it.say = 'Start at 0. Tap where it ends.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Where does it start?', true];
    PV.ask(sc, { kind: 'who', say: 'How long is it? Who\'s right?', show: PV.ruler(1, 5, {}),
      opts: [{ name: 'Avi', say: '5 inches', pic: PIC.avi }, { name: 'Chaim', say: '6 inches', pic: PIC.chaim }, { name: 'Eli', say: '4 inches', pic: PIC.eli }], right: 0,
      why: 'It ends at 6, but starts at 1. 6 − 1 = <b>5 inches</b>. Chaim read the end. Eli took 1 away twice.', pay: 'Avi counted from the start: 5.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Subtract the start from the end.', true]; var it = I.off(); it.say = 'Where does it start? Where does it end?'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.ask(sc, I.cut(8), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five boxes; a wrong cut shows what happens: too short will not tie, too long leaves a tail */
  var BOX = [[7, 'The small box'], [10, 'The big box'], [4, 'The tiny box'], [9, 'The sefer box'], [12, 'The long box']], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Ribbon cutting', run: function bigRun(sc) {
    var b = BOX[bi], it = I.cut(b[0]); it.say = b[1] + ' needs <em>' + b[0] + ' inches</em>. Cut it.'; it.pay = 'Tied! ' + b[0] + ' inches.'; it.color = ['#c0392b', '#2c6aad', '#2e7a3c', '#8e44ad', '#d35400'][bi];
    it.why = function (L) { return L < b[0] ? 'Too short! ' + L + ' inches will not tie. It needs ' + (b[0] - L) + ' more. Stretch it from 0 to ' + b[0] + '.' : 'Too long! ' + L + ' inches leaves a tail of ' + (L - b[0]) + '. Stretch it from 0 to ' + b[0] + '.'; };
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: b[1], slip: b[0] + ' inches' }); bi++; if (bi < BOX.length) bigRun(sc); else PV.go(); },
      { head: '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Box ' + (bi + 1) + ' of ' + BOX.length + '</p>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Ribbon cutting', run: function (sc) {
    PV.ask(sc, { kind: 'sum', n: 21, places: 2, say: 'The first 3 ribbons: how much in all?', show: big('7 + 10 + 4'), why: '7 + 10 = 17. 17 + 4 = <b>21 inches</b>.', pay: '21 inches of ribbon!' }, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says it is 8 inches. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali"><div style="flex:1">' + PV.ruler(1, 7, {}) + '</div></div>',
      opts: ['It starts at 1, not 0.', 'He counted all the little lines.', 'The ruler itself is too short.'], right: 0, n: 'starts at 1',
      why: 'It ends at 8 but starts at 1. 8 − 1 = 7 inches.', pay: 'Always look at the start!' }, 'learn', function () {
      PV.ask(sc, { kind: 'rmeas', start: 1, n: 7, say: 'Fix it. How many inches long?', why: '8 − 1 = <b>7 inches</b>.', pay: '7 inches!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var p = R(21, 94); while (p % 10 === 0) p++; var h = R(1, 12), m = R(1, 11) * 5; if (m === 30) m = 35;
    var items = [
      { kind: 'tread', h: h, m: m, why: 'Short hand past the ' + h + '. Long hand on the ' + (m / 5) + ': ' + m + ' minutes. <b>' + PV.tstr(h, m) + '</b>.' },
      { kind: 'pad', n: 100 - p, say: 'It costs ' + p + '¢. Change from $1?', show: big(p + '¢ → $1'), why: 'Count up from ' + p + ' to 100: <b>' + (100 - p) + '¢</b>.' },
      { kind: 'count', coins: ['q', 'q', 'd', 'n', 'p'], n: 66, say: 'How much money?', why: '25, 50, 60, 65, 66. <b>66¢</b>.' },
      I.off()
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
    PV.show(sc, STAGE.say('I can measure in <em>inches</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Zeidy and the boys with the packed boxes"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your ribbons</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> measure a spoon and a fork. Which is longer?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-gift-box-ribbon.webp','A box tied with a ribbon'],['/pics/m2-red-satin-ribbon.webp','A long red satin ribbon']], id: 'g2-len1', skill: 'I can measure length in inches with a ruler.', builds: 'Counting up on a number line', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
