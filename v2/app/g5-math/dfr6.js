/* v2/app/g5-math/dfr6.js: Level 5 Math, divide with unit fractions (program.json Level 5 "Divide a fraction by a whole number and a whole by a fraction"; 5.NF.B.7).
   I can divide a fraction by a whole number, and a whole number by a fraction. Builds on g5-math/mfr6 (multiply fractions).
   RULES 18: the standard method: flip the number you divide by, then multiply (1/2 ÷ 3 = 1/2 × 1/3; 4 ÷ 1/3 = 4 × 3). Unit fractions only (the Level 5 standard).
   UNIT WORLD (seat L-45-G5FRAC, 2026-12-21): the shul kitchen before the kiddush (g3-kiddush-kitchen-wide); ufr6 grape juice in jugs,
   mfr6 kugel pans and cups, dfr6 sharing the kugel. Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows: The River Run W7).
   THE ACTS. share (1/b ÷ w): 1/b of a pan is left and w boys share it. He cuts the piece across until each plate gets one part (w parts;
     the cuts run across the whole pan), then says what part of the WHOLE pan each boy gets: 1/(b × w).
   pieces (w ÷ 1/b): w pans; each boy gets 1/b of a pan. He sets how many pieces each pan is cut into (b), then counts the pieces: w × b.
   Mistake met head-on: 4 ÷ 1/3 = 4/3 (multiplying by the fraction instead of flipping it), in the check's "Who's right?". */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/g3-kiddush-kitchen-wide.webp', alt: 'A shul kitchen with a big empty wooden counter in front: a man fills an urn, and two boys bring a water pitcher and a bag of pretzels',
    eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var F = function (a, b) { return a + '/' + b; };
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  /* never the same question twice in a row (MISTAKES M3f) */
  var LAST = '', nodup = function (mk) { return function () { var it, k = 0; do { it = mk.apply(null, arguments); k++; } while (it.short === LAST && k < 20); LAST = it.short; return it; }; };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var BACK = '<div style="position:absolute;left:3%;top:14%;width:94%;height:84%;border-radius:18px;background:rgba(255,250,240,.6);pointer-events:none"></div>';
  var note = function (t) { return t ? '<div class="pv-vlab big" style="left:50%;top:9%">' + t + '</div>' : ''; };
  var KUGEL = '#e0a83a', PLATE = ['#3f7fd0', '#2a9d4a', '#c0392b', '#8e44ad', '#d35400', '#16a085'];
  /* ---- one pan, b columns, only the first column has kugel; cut across in w rows (the cuts run across the whole pan); each row of
     the kugel column goes to its plate (colored) when given; w plates under the pan ---- */
  var sharePan = function (b, w, rows, given, msg) { var el = $('#pvspots'); if (!el) return;
    var X = 22, Y = 18, W = 56, H = 52, h = BACK + '<div style="position:absolute;left:' + (X - 1.2) + '%;top:' + (Y - 2) + '%;width:' + (W + 2.4) + '%;height:' + (H + 4) + '%;border-radius:14px;background:#8a8f99;box-shadow:0 6px 0 #5b606a;pointer-events:none"></div>', i, j;
    for (i = 0; i < b; i++) for (j = 0; j < rows; j++)
      h += '<div style="position:absolute;left:' + (X + W * i / b) + '%;top:' + (Y + H * j / rows) + '%;width:' + W / b + '%;height:' + H / rows + '%;box-sizing:border-box;pointer-events:none;border-left:' + (i ? '4px solid #4a3a20' : 'none') +
        ';border-top:' + (j ? '3px dashed #6b4a1a' : 'none') + ';background:' + (i ? '#d9dce2' : given && rows === w ? PLATE[j % 6] : KUGEL) + '"></div>';
    for (j = 0; j < w; j++) { var px = 50 + (j - (w - 1) / 2) * Math.min(13, 80 / w);
      h += '<div style="position:absolute;left:' + (px - 5) + '%;top:79%;width:10%;height:11%;border-radius:50%;background:' + (given && rows === w ? 'radial-gradient(circle,' + PLATE[j % 6] + ' 0 38%,#fff 40%)' : '#fff') + ';border:4px solid ' + PLATE[j % 6] + ';pointer-events:none"></div>'; }
    el.innerHTML = h + note(msg); };
  /* ---- w pans side by side, each cut in `per` pieces ---- */
  var pans = function (w, per, msg) { var el = $('#pvspots'); if (!el) return;
    var gap = 2, pw = Math.min(20, (84 - gap * (w - 1)) / w), x0 = 50 - (pw * w + gap * (w - 1)) / 2, Y = 24, H = 52, h = BACK, i, j;
    for (i = 0; i < w; i++) { var x = x0 + i * (pw + gap);
      h += '<div style="position:absolute;left:' + (x - .6) + '%;top:' + (Y - 2) + '%;width:' + (pw + 1.2) + '%;height:' + (H + 4) + '%;border-radius:10px;background:#8a8f99;box-shadow:0 5px 0 #5b606a;pointer-events:none"></div>';
      for (j = 0; j < per; j++) h += '<div style="position:absolute;left:' + x + '%;top:' + (Y + H * j / per) + '%;width:' + pw + '%;height:' + H / per + '%;box-sizing:border-box;border-top:' + (j ? '3px dashed #6b4a1a' : 'none') + ';background:' + KUGEL + ';pointer-events:none"></div>'; }
    el.innerHTML = h + note(msg); };
  var keys = function () { var s = ''; for (var k = 1; k <= 10; k++) s += '<button class="trade pv-key" data-fk="' + (k % 10) + '">' + (k % 10) + '</button>';
    return s + '<button class="trade pv-key" id="fkb">⌫</button><button class="trade" id="fkk">Check</button>'; };
  /* the keypad phase shared by both acts: he types one number; ok(v) says if it is right */
  var typeIt = function (line, ok, finish) { var typed = '';
    $('#pbt').innerHTML = keys(); var show = function () { $('#rl').innerHTML = line(typed || '?'); }; show();
    $$('[data-fk]').forEach(function (x) { x.onclick = function () { if (typed.length < 2) { typed += x.dataset.fk; show(); } }; });
    $('#fkb').onclick = function () { typed = typed.slice(0, -1); show(); };
    $('#fkk').onclick = function () { if (!typed) { PV.info('Count first. Type how many.'); return; } ok(+typed, $('#fkk')); }; };
  /* THE SHARE ACT: 1/b ÷ w */
  var share = function (story) { var b = R(2, 5), w = R(2, 4), n = b * w;
    var it = { kind: 'share', act: true, drawn: 1, n: F(1, n), short: F(1, b) + ' ÷ ' + w, pay: F(1, n) + ' each!',
      say: story ? 'Each plate gets what part of the pan?' : 'Share ' + F(1, b) + ' of the pan with ' + w + ' boys.',
      show: story ? tell('There is ' + F(1, b) + ' of a pan of kugel left. ' + w + ' boys share it.') : B(F(1, b) + ' ÷ ' + w + ' = ' + Q),
      why: 'Cut the ' + F(1, b) + ' in ' + w + ' parts. The cuts make the whole pan ' + b + ' × ' + w + ' = ' + n + ' pieces. Each boy gets <b>' + F(1, n) + '</b>. ' + F(1, b) + ' ÷ ' + w + ' = ' + F(1, b) + ' × ' + F(1, w) + ' = ' + F(1, n) + '.' };
    it.draw = function (sc, head, finish) { var r = 1;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="pbt"><button class="trade" id="cu">− cut</button><button class="trade" id="cp">Cut across</button><button class="trade" id="gv">Give out</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { sharePan(b, w, r, false, r > 1 ? r + ' parts for ' + w + ' plates' : 'Cut the kugel so each plate gets one part'); $('#rl').innerHTML = r + (r > 1 ? ' parts' : ' part'); };
      $('#cp').onclick = function () { if (r < 8) { r++; STAGE.tone([[300, .04, .06, 'square']]); show(); } };
      $('#cu').onclick = function () { if (r > 1) { r--; show(); } };
      $('#gv').onclick = function () { if (r !== w) { finish(false, r + ' parts', $('#gv'), w + ' boys need ' + w + ' equal parts. ' + it.why); return; }
        sharePan(b, w, w, true, 'Each plate: 1 part. What part of the WHOLE pan?'); STAGE.tone([[523, .08, .1, 'sine'], [784, .1, .12, 'sine']]);
        var h1 = $('.st-cmd h1'); if (h1) h1.innerHTML = 'Each boy gets 1/? of the pan.';
        typeIt(function (t) { return 'Each boy: ' + F(1, t) + ' of the pan'; }, function (v, el) { finish(v === n, F(1, v), el, v === n ? it.why : F(1, v) + ' is not it. Count every piece the cuts make, empty ones too. ' + it.why); }, finish); };
      show(); };
    it.auto = function (wrong) { for (var i = 1; i < (wrong ? w + 1 : w); i++) $('#cp').click(); $('#gv').click(); if (wrong) return;
      String(n).split('').forEach(function (x) { $('[data-fk="' + x + '"]').click(); }); $('#fkk').click(); };
    return it; };
  /* THE PIECES ACT: w ÷ 1/b */
  var pieces = function (story) { var b = R(2, 6), w = R(2, 4), n = w * b;
    var it = { kind: 'pieces', act: true, drawn: 1, n: String(n), short: w + ' ÷ ' + F(1, b), pay: n + ' pieces!',
      say: story ? 'How many boys get kugel?' : 'How many ' + F(1, b) + ' pieces in ' + w + ' pans?',
      show: story ? tell('Abba has ' + w + ' pans of kugel. Each boy gets ' + F(1, b) + ' of a pan.') : B(w + ' ÷ ' + F(1, b) + ' = ' + Q),
      why: 'A ' + F(1, b) + ' piece: cut each pan in ' + b + '. ' + w + ' pans × ' + b + ' = <b>' + n + '</b>. ' + w + ' ÷ ' + F(1, b) + ' = ' + w + ' × ' + b + ' = ' + n + '.' };
    it.draw = function (sc, head, finish) { var per = 1;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="pbt"><button class="trade" id="cu">− piece</button><button class="trade" id="cp">+ piece</button><button class="trade" id="ct">Cut</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { pans(w, per, per > 1 ? 'Each pan in ' + per + ' pieces' : w + ' pans'); $('#rl').innerHTML = 'Each pan: ' + per + (per > 1 ? ' pieces' : ' piece'); };
      $('#cp').onclick = function () { if (per < 8) { per++; STAGE.tone([[360 + per * 20, .04, .06, 'triangle']]); show(); } };
      $('#cu').onclick = function () { if (per > 1) { per--; show(); } };
      $('#ct').onclick = function () { if (per !== b) { finish(false, per + ' pieces a pan', $('#ct'), 'Each piece is ' + F(1, b) + ' of a pan, so each pan has ' + b + ' pieces. ' + it.why); return; }
        STAGE.tone([[523, .08, .1, 'sine'], [784, .1, .12, 'sine']]); var h1 = $('.st-cmd h1'); if (h1) h1.innerHTML = story ? 'How many boys get a piece?' : 'How many pieces in all?';
        typeIt(function (t) { return (story ? 'Boys: ' : 'Pieces: ') + t; }, function (v, el) { finish(v === n, String(v), el, v === n ? it.why : v + ' is not it. ' + it.why); }, finish); };
      show(); };
    it.auto = function (wrong) { for (var i = 1; i < (wrong ? b + 1 : b); i++) $('#cp').click(); $('#ct').click(); if (wrong) return;
      String(n).split('').forEach(function (x) { $('[data-fk="' + x + '"]').click(); }); $('#fkk').click(); };
    return it; };
  share = nodup(share); pieces = nodup(pieces);
  /* flip, then multiply: the times question that is the same */
  var flip = function () { var b = R(2, 6), w = R(2, 5); if (w === b) w = b + 1; var k = R(0, 1);
    return k ? { kind: 'pad', n: w, max: 1, say: 'Flip the ' + w + '. What number is missing?', show: B(F(1, b) + ' ÷ ' + w + ' = ' + F(1, b) + ' × 1/' + Q), short: F(1, b) + ' ÷ ' + w + ' flip',
        sceneHtml: function () { sharePan(b, w, w, true, F(1, b) + ' shared by ' + w + ': 1/' + w + ' of it each'); return $('#pvspots').innerHTML; },
        why: w + ' is ' + w + '/1. Flip it: 1/' + w + '. So ' + F(1, b) + ' × <b>1/' + w + '</b>.' }
      : { kind: 'pad', n: b, max: 1, say: 'Flip the ' + F(1, b) + '. What number is missing?', show: B(w + ' ÷ ' + F(1, b) + ' = ' + w + ' × ' + Q), short: w + ' ÷ ' + F(1, b) + ' flip',
        sceneHtml: function () { pans(w, b, w + ' pans, ' + b + ' pieces in each'); return $('#pvspots').innerHTML; },
        why: 'Flip ' + F(1, b) + ': ' + b + '/1 = ' + b + '. So ' + w + ' × <b>' + b + '</b>.' }; };
  /* the check finds the usual mistake: times the fraction instead of flipping it */
  var who = function () { var b = R(2, 5), w = R(2, 5); if (w === b) w = b + 1;
    return { kind: 'who', say: w + ' ÷ ' + F(1, b) + ' = ? Who\'s right?', show: B(w + ' ÷ ' + F(1, b)), sceneHtml: function () { pans(w, 1, w + ' pans'); return $('#pvspots').innerHTML; },
      opts: [{ name: 'Avi', say: F(w, b) + ': ' + w + ' × ' + F(1, b) + '.', pic: PIC.avi }, { name: 'Naftali', say: (w * b) + ': ' + w + ' pans, ' + b + ' pieces in each.', pic: PIC.naftali }, { name: 'Eli', say: F(1, w * b) + ': 1 over ' + w + ' × ' + b + '.', pic: PIC.eli }], right: 1, n: 'Naftali',
      short: w + ' ÷ ' + F(1, b) + ' who', why: 'How many ' + F(1, b) + ' pieces in ' + w + ' pans? ' + b + ' in each pan: ' + w + ' × ' + b + ' = <b>' + (w * b) + '</b>. Avi did not flip. Eli gave the size of one piece of ' + w + ' pans.', pay: 'Naftali is right!' }; };
  var LEVELS = [
    { name: 'Share and cut', n: 2, gen: function (k) { return [function () { return share(false); }, function () { return pieces(false); }][k](); } },
    { name: 'Stories', n: 2, gen: function (k) { return [function () { return pieces(true); }, function () { return share(true); }][k](); } },
    { name: 'Flip it', n: 2, gen: function (k) { return [flip, function () { return pieces(false); }][k](); } }
  ];
  var checkSet = function () { return [share(false), pieces(false), who(), share(true), pieces(true), flip()]; };
  var S = [], bx = { stars: 1 };
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  /* another way: hops of 1/4 along 3 pans in a row, counted one by one */
  var hops = function (w, b, upto, msg) { var el = $('#pvspots'); if (!el) return; var X = 8, W = 84, Y = 46, n = w * b, h = BACK, i;
    h += '<div style="position:absolute;left:' + X + '%;top:' + Y + '%;width:' + W + '%;height:5%;background:' + KUGEL + ';border:3px solid #4a3a20;border-radius:6px;pointer-events:none"></div>';
    for (i = 0; i <= n; i++) { var x = X + W * i / n, whole = i % b === 0;
      h += '<div style="position:absolute;left:' + x + '%;top:' + (Y - (whole ? 6 : 3)) + '%;height:' + (whole ? 17 : 11) + '%;border-left:' + (whole ? 5 : 3) + 'px solid #4a3a20;pointer-events:none"></div>';
      if (whole) h += '<div class="pv-vlab" style="left:' + x + '%;top:' + (Y + 16) + '%">' + (i / b) + '</div>';
      if (i && i <= upto) h += '<div style="position:absolute;left:' + (x - W / n / 2) + '%;top:' + (Y - 14) + '%;transform:translateX(-50%);font-weight:900;color:#3f7fd0;font-size:clamp(11px,1.6vw,20px);pointer-events:none">' + i + '</div>'; }
    el.innerHTML = h + note(msg); };
  var reteach = function (sc, back) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    var steps = [
      { draw: function () { hops(3, 4, 0, '3 pans in a row'); }, line: '3 ÷ 1/4: how many fourths fit in 3?' },
      { draw: function () { hops(3, 4, 4, '4 fourths in 1 pan'); }, line: 'I count fourths: 1, 2, 3, 4. That is 1 pan.' },
      { draw: function () { hops(3, 4, 12, '12 fourths in 3 pans'); }, line: 'All 3 pans: 12 fourths.' },
      { draw: function () { hops(3, 4, 12, '3 ÷ 1/4 = 3 × 4 = 12'); }, line: 'So 3 ÷ 1/4 = 12. More than 3, because the pieces are small.' }];
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = ['Bottom: pieces in each pan. Count them all.', false]; PV.ask(sc, pieces(false), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, 'Another way: <em>count</em> the small pieces.', steps); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>divide</em> with fractions.') + '<p class="hline">1/2 of the pan is left. 3 boys want some. What part does each get?</p>');
    sharePan(2, 3, 1, false, 'Share it with 3 plates'); PV.next('Let\'s see');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Warm-up! Multiply. Bottoms times bottoms.', show: B('1/2 × 1/3 = 1/?'), short: '1/2 × 1/3', why: '2 × 3 = <b>6</b>. 1/2 × 1/3 = 1/6.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me share', run: function (sc) {
    demo(sc, 'Watch me do <em>1/2 ÷ 3</em>.', [
      { draw: function () { sharePan(2, 3, 1, false, '1/2 of the pan'); }, line: '1/2 of the pan is left. 3 boys share it.' },
      { draw: function () { sharePan(2, 3, 3, false, 'Cut across: 3 parts'); }, line: 'I cut it across into 3 parts.' },
      { draw: function () { sharePan(2, 3, 3, true, 'One part each'); }, line: 'Each plate gets 1 part.' },
      { draw: function () { sharePan(2, 3, 3, true, '1 of 6 pieces: 1/6'); }, line: 'The cuts make the whole pan 6 pieces. Each boy gets 1/6.' },
      { draw: function () { sharePan(2, 3, 3, true, '1/2 ÷ 3 = 1/2 × 1/3 = 1/6'); }, line: 'It is 1/3 of the 1/2: 1/2 × 1/3 = 1/6.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One part per plate. Count every pan piece.', false]; PV.ask(sc, share(false), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me cut pans', run: function (sc) {
    demo(sc, 'Watch me do <em>3 ÷ 1/4</em>.', [
      { draw: function () { pans(3, 1, '3 pans'); }, line: '3 pans. Each boy gets 1/4 of a pan.' },
      { draw: function () { pans(3, 4, 'Each pan in 4 pieces'); }, line: '1/4 of a pan: I cut each pan in 4.' },
      { draw: function () { pans(3, 4, '3 × 4 = 12 pieces'); }, line: '3 pans × 4 pieces = 12 pieces.' },
      { draw: function () { pans(3, 4, '3 ÷ 1/4 = 3 × 4 = 12'); }, line: 'Flip the 1/4: 3 × 4 = 12.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Bottom: pieces in each pan. Count them all.', false]; PV.ask(sc, pieces(false), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me flip', run: function (sc) {
    demo(sc, 'Watch me <em>flip</em>, then multiply.', [
      { draw: function () { sharePan(2, 3, 3, true, '1/2 ÷ 3'); }, line: '1/2 ÷ 3. The 3 is 3/1.' },
      { draw: function () { sharePan(2, 3, 3, true, '1/2 × 1/3 = 1/6'); }, line: 'Flip 3/1 to 1/3. Multiply: 1/2 × 1/3 = 1/6.' },
      { draw: function () { pans(3, 4, '3 ÷ 1/4'); }, line: '3 ÷ 1/4. Flip 1/4 to 4/1, which is 4.' },
      { draw: function () { pans(3, 4, '3 × 4 = 12'); }, line: 'Multiply: 3 × 4 = 12. The same as the pieces.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Flip it: 3 becomes 1/3. 1/4 becomes 4.', true]; PV.ask(sc, flip(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Flip the number you divide by. <em>Then multiply.</em>', pic: PIC.scene, alt: PIC.alt, title: 'Kugel for everyone', home: 'Cut a slice of bread in half. Share one half with 2 people. What part of the slice does each get?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'river', skill: 'MATH.FRAC.L06.03', lv: 'W7' }, shufPicks: true, id: 'g5-dfr6', skill: 'I can do 1/2 ÷ 3 and 3 ÷ 1/2.', builds: 'Multiplying fractions (Level 5)', grower: { label: 'Plates served', slots: 24 }, reteach: reteach, screens: S }); });
})();
