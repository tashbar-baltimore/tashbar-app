/* v2/app/g5-math/div6a.js: Grade 5 Math, divide by tens and estimate each answer digit (MATH.OPS.L06.06 on the map; 5.NBT.B.6).
   I can divide by a 2-digit number: round it to tens to guess each digit, then check. Builds on g4-math div5b (long division by 1 digit) and g5-math mul6 (multiply by 2 digits).
   Story: the camp trip; boys ride in vans that each hold the same number. Guess with tens, check with times, fix a guess that is too big or too small.
   Big moment: five trips, each a long division by a 2-digit number (ldiv). Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/core-math-ops0505-today.webp', alt: 'A rebbe with a clipboard watches boys climb into vans, two boys waving from the last van', crowd: '/pics/core-math-num0501-today.webp', crowdAlt: 'Boys set up folding chairs in equal rows in a simcha hall',
    chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  /* ---- LOAD THE VANS (L68-REST 2026-12-22, check S1): the vans wait on the road in the scene. a boys, b in each van: he sets how many
     full vans (his guess from rounding b to tens), then checks. The check shows b × his guess: too many vans (more than a) or too few
     (b more boys still fit); he fixes it once, as the lesson teaches (guess, check, fix). Long division is worked on the road. ---- */
  var ROAD = [24, 40, 60, 98], VAN = '/pics/kabc-pic-van-cut.webp';
  var $1 = function (q) { return document.querySelector(q); };
  /* a screen with no scene (the big moment, the mixed review): the act brings the scene picture into the card and draws on it */
  var inl = function (sc) { if (document.querySelector('#pvspots')) return; var d = document.createElement('div'); d.id = 'pvspots';
    d.style.cssText = 'position:relative;width:min(100%,440px);aspect-ratio:1100/620;margin:6px auto;border-radius:14px;overflow:hidden;background:url(' + PIC.scene + ') center/cover';
    var say = document.querySelector('.st-cmd'); if (say && say.parentNode) say.parentNode.insertBefore(d, say.nextSibling); };
  var drawVans = function (g, b, note, bad) { var el = $1('#pvspots'); if (!el) return; var h = '<div style="position:absolute;left:22%;top:58%;width:76%;height:40%;border-radius:14px;background:rgba(255,250,235,.93);box-shadow:0 3px 10px rgba(0,0,0,.35);pointer-events:none"></div>';
    for (var i = 0; i < 9; i++) { var x = 22 + 76 / 9 * (i + .5);
      h += i < g ? '<img src="' + VAN + '" alt="" style="position:absolute;left:' + (x - 5) + '%;top:57%;width:10%;pointer-events:none;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))' + (bad ? ' grayscale(.6)' : '') + '"><div class="pv-vlab" style="left:' + x + '%;top:82%">' + b + '</div>'
        : '<div style="position:absolute;left:' + (x - 3.6) + '%;top:63%;width:7.2%;height:18%;border:2px dashed #c9b27a;border-radius:10px;pointer-events:none"></div>'; }
    h += '<div class="pv-vlab big" style="left:60%;top:92%">' + note + '</div>'; el.innerHTML = h; };
  /* o: { a, b, start, say, show, short, why } */
  var vanAct = function (o) { var q = Math.floor(o.a / o.b);
    var it = { kind: 'vans', act: true, drawn: 1, n: String(q), say: o.say, show: o.show, short: o.short, why: o.why };
    it.draw = function (sc, head, finish) { var g = o.start || 0, tries = 0, msg = '';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="hopbtns"><button class="trade" id="vna">Add a van</button><button class="trade" id="vnt">Take a van</button><button class="trade" id="vnk">Check</button></div>'); if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); inl(sc);
      var draw = function (bad) { drawVans(g, o.b, msg || (g + (g === 1 ? ' van' : ' vans') + ' of ' + o.b + ' boys'), bad); };
      $1('#vna').onclick = function () { if (g >= 9) { PV.info('That is all the vans.'); return; } g++; msg = ''; STAGE.tone([[440 + 40 * g, .05, .08, 'sine']]); draw(); };
      $1('#vnt').onclick = function () { if (g <= 0) return; g--; msg = ''; STAGE.tone([[440 + 40 * g, .05, .08, 'sine']]); draw(); };
      $1('#vnk').onclick = function () { if (!g) { PV.info('Put some vans first.'); return; }
        if (g === q) { finish(true, String(g), $1('#vnk'), it.why); return; }
        var P = o.b * g; tries++;
        msg = o.b + ' × ' + g + ' = ' + P + (P > o.a ? ': more than ' + o.a + '. Too many vans.' : '. ' + (o.a - P) + ' left: a van fits. Too few.');
        if (tries >= 2) { finish(false, String(g), $1('#vnk'), msg + ' ' + it.why); return; }
        draw(true); PV.info(P > o.a ? 'Too many vans. Fix it.' : 'Too few vans. Fix it.'); };
      draw(); };
    it.auto = function (wrong) { var t = wrong ? (q < 9 ? q + 1 : q - 1) : q, i, g0 = o.start || 0; for (i = g0; i < t; i++) $1('#vna').click(); for (i = g0; i > t; i--) $1('#vnt').click(); $1('#vnk').click(); if (wrong && $1('#vnk')) $1('#vnk').click(); };
    return it; };
  var ld = function (a, b, say) { var q = Math.floor(a / b), r = a % b; return { kind: 'ldiv', act: true, on: ROAD, a: a, b: b, n: q, r: r, say: say || 'Divide ' + F(a) + ' ÷ ' + b + '.', short: F(a) + ' ÷ ' + b,
    why: F(a) + ' ÷ ' + b + ' = <b>' + F(q) + (r ? ' R ' + r : '') + '</b>. Check: ' + b + ' × ' + q + (r ? ' + ' + r : '') + ' = ' + F(a) + '.' }; };
  var b2 = function () { for (;;) { var b = R(12, 89); if (b % 10) return b; } };
  var I = {
    /* divide by tens: 2,400 ÷ 60 */
    tens: function () { var t = R(2, 9), q = R(2, 9), z = R(1, 2), a = t * q * Math.pow(10, z + 1), b = t * 10;
      return { kind: 'pad', n: a / b, max: 5, say: 'What is ' + F(a) + ' ÷ ' + b + '?', show: Q(F(a) + ' ÷ ' + b + ' = ?'), short: F(a) + ' ÷ ' + b,
        why: 'Take a 0 off each: ' + F(a / 10) + ' ÷ ' + t + ' = <b>' + F(a / b) + '</b>. Check: ' + b + ' × ' + F(a / b) + ' = ' + F(a) + '.' }; },
    /* how many b's fit? a 1-digit answer, with a remainder */
    fit: function () { var b = b2(), q = R(2, 9), r = R(0, b - 1), a = b * q + r;
      return vanAct({ a: a, b: b, say: a + ' boys. ' + b + ' in a van. How many full vans?', show: B(a + ' ÷ ' + b), short: b + 's in ' + a,
        why: b + ' × ' + q + ' = ' + b * q + '. ' + b + ' × ' + (q + 1) + ' = ' + b * (q + 1) + ' is more than ' + a + '. So <b>' + q + '</b> full vans.' }); },
    /* the guess was off: too big or too small? */
    off: function () { for (;;) { var b = b2(), q = R(3, 8), r = R(0, b - 1), a = b * q + r, c = R(0, 2), g = c === 0 ? q + 1 : c === 1 ? q - 1 : q;   /* sometimes just right (MATH-G6-FIX) */
      if (g < 1) continue;
      return vanAct({ a: a, b: b, start: g, say: 'Chaim put ' + g + ' vans for ' + a + ' boys. Check it.', show: B(a + ' ÷ ' + b + ': try ' + g), short: g + ' for ' + a + ' ÷ ' + b,
        why: b + ' × ' + q + ' = ' + b * q + '. ' + a + ' − ' + b * q + ' = ' + r + ', less than ' + b + '. <b>' + q + '</b> vans' + (g === q ? ': Chaim was right.' : '.') }); } },
    qr2: function () { var b = b2(), q = R(2, 9), r = R(1, b - 1), a = b * q + r; return { kind: 'qr', a: a, b: b, q: q, r: r, n: q + ' R ' + r, say: 'Divide ' + a + ' ÷ ' + b + '. What is left?', short: a + ' ÷ ' + b,
      why: b + ' × ' + q + ' = ' + b * q + '. ' + r + ' left: <b>' + q + ' R ' + r + '</b>.' }; },
    long: function () { var b = b2(), q = R(2, 9), a = b * q + R(0, b - 1); return ld(a, b); }
  };
  var LEVELS = [
    { name: 'Level 1: divide by tens', n: 4, gen: function (k) { return [I.tens, I.fit, I.tens, I.fit][k](); } },
    { name: 'Level 2: guess and check', n: 4, gen: function (k) { return [I.fit, I.off, I.qr2, I.off][k](); } },
    { name: 'Level 3: long division', n: 4, gen: function (k) { return [I.long, I.qr2, I.off, I.long][k](); } }
  ];
  var checkSet = function () { return [I.tens(), I.fit(), I.qr2(), I.off(), I.long(), I.fit()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The camp trip', run: function (sc) {
    PV.show(sc, STAGE.say('The <em>camp trip</em> leaves at nine!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>147 boys are going.</p><p>Each van holds 23 boys.</p><p>How many full vans?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The camp trip', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: '23 is about 20. About how many vans?', show: B('147 ÷ 23'), opts: ['About 2', 'About 7', 'About 70'], right: 1, n: 'about 7',
      why: '147 is about 140. 140 ÷ 20 = 7. So <b>about 7</b>.', pay: 'About 7!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, ld(276, 4, 'Warm-up! Divide 276 ÷ 4.'), 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 161, max: 5, say: 'Warm-up! What is 23 × 7?', show: Q('23 × 7 = ?'), why: '20 × 7 = 140. 3 × 7 = 21. <b>161</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: divide by tens', run: function (sc) {
    G4.worked(sc, 'Divide by tens: <em>take a 0 off each</em>.', [B('2,400 ÷ 60'), B('240 ÷ 6'), B('240 ÷ 6 = 40'), B('60 × 40 = 2,400')],
      ['2,400 ÷ 60.', 'Take a 0 off each: 240 ÷ 6.', '24 ÷ 6 = 4, so 240 ÷ 6 = 40.', 'Check: 60 × 40 = 2,400.'], '2,400 ÷ 60 = 40.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: guess with tens', run: function (sc) {
    G4.worked(sc, 'Round to tens to <em>guess</em>.', [B('147 ÷ 23'), B('140 ÷ 20 = 7'), B('23 × 7 = 161'), B('23 × 6 = 138<br>147 − 138 = 9')],
      ['147 ÷ 23. Round 23 to 20.', '140 ÷ 20 = 7. Try 7.', '23 × 7 = 161. More than 147: too big.', 'Try 6: 138. 9 left. 6 vans, 9 boys left.'], '147 ÷ 23 = 6 R 9.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: a guess too small', run: function (sc) {
    G4.worked(sc, 'Left over: <em>less</em> than what you divide by.', [B('174 ÷ 29'), B('170 ÷ 30 = 5'), B('29 × 5 = 145<br>174 − 145 = 29'), B('29 × 6 = 174')],
      ['174 ÷ 29. Round 29 to 30.', '170 ÷ 30 is about 5. Try 5.', '29 left. One more 29 fits: too small.', 'Try 6: 29 × 6 = 174. Nothing left.'], '174 ÷ 29 = 6.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Take a 0 off each.', false];
    var it = { kind: 'pad', n: 50, max: 5, say: 'What is 3,500 ÷ 70?', show: Q('3,500 ÷ 70 = ?'), why: '350 ÷ 7 = <b>50</b>. Check: 70 × 50 = 3,500.', pay: '50!' }; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Try 32 × 5. Is it too big?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 158 ÷ 32? Who\'s right?', show: B('158 ÷ 32'),
      opts: [{ name: 'Dovid', say: '5: 30 goes into 150 five times.', pic: PIC.dovid }, { name: 'Chaim', say: '4 R 20: 158 − 128 = 20.', pic: PIC.chaim }, { name: 'Eli', say: '4 R 30: 32 × 4 = 128.', pic: PIC.eli }], right: 2,
      why: '32 × 5 = 160, more than 158: too big. 32 × 4 = 128. 158 − 128 = 30: <b>4 R 30</b>. Chaim took away wrong.', pay: 'Eli checked!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Round 41 to 40. 28 ÷ 4?', true]; PV.ask(sc, ld(287, 41), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Multiply to check. Too many? Too few?', true]; PV.ask(sc, I.off(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five trips: [the trip, boys, a van holds] */
  var ORD = [['To the zoo', 147, 23], ['To the lake', 174, 29], ['To the farm', 258, 32], ['To the museum', 315, 45], ['To the city', 403, 52]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The trips', run: function bigRun(sc) {
    var o = ORD[oi], q = Math.floor(o[1] / o[2]), r = o[1] % o[2]; window.__big = { ask: true }; STAGE.item();
    var it = ld(o[1], o[2], o[0] + ': ' + o[1] + ' boys, ' + o[2] + ' a van.'); it.pay = q + ' full vans' + (r ? ', ' + r + ' boys left' : '') + '!';
    if (oi === ORD.length - 1) it.then = { kind: 'pad', n: q + 1, say: 'Every boy goes. How many vans in all?', show: '<div class="num" style="text-align:center">' + q + ' full vans, ' + r + ' boys left</div>', short: 'vans ' + (q + 1), why: q + ' vans are full. ' + r + ' boys still need a van: <b>' + (q + 1) + '</b>.', pay: (q + 1) + ' vans: everyone goes!' };   /* MATH-G6 upgrade: the left over boys need one more van */
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[1] + ' ÷ ' + o[2] + ' = ' + q + (r ? ' R ' + r : '') }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five trips. Fill the vans.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '174 ÷ 29 = 5 R 29 ?'),
      opts: ['29 left: one more 29 fits.', 'He should round 29 to 20.', 'Nothing. It is right.'], right: 0, n: 'one more fits',
      why: 'The left over must be less than 29. 29 × 6 = 174, so 174 ÷ 29 = 6.', pay: 'Less than 29!' }, 'learn', function () {
      PV.ask(sc, ld(174, 29, 'Fix it. Divide 174 ÷ 29.'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'mul2', a: 214, b: 36, n: 7704, say: 'Multiply 214 × 36.', short: '214 × 36', why: '214 × 6 = 1,284. 214 × 30 = 6,420. Add: <b>7,704</b>.' },
      { kind: 'pad', n: 52000, max: 10, say: 'What is 52 × 10<sup>3</sup>?', show: Q('52 × 10<sup>3</sup> = ?'), why: 'Three places left: <b>52,000</b>.' },
      { kind: 'ldiv', a: 6125, b: 5, n: 1225, r: 0, say: 'Divide 6,125 ÷ 5. Start on the left.', short: '6,125 ÷ 5', why: '6,125 ÷ 5 = <b>1,225</b>.' },
      { kind: 'col', op: '-', a: 50000, b: 18375, n: 31625, say: 'Take away in columns.', short: '50,000 − 18,375', why: 'Trade across the zeros: <b>31,625</b>.' },
      I.fit()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Guess with tens, then <em>check</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your trips', home: '250 boys go to a wedding. Each bus holds 48. How many full buses? How many boys are left?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: [VAN], size: 5, n: 12, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return [4 + (i % 3) * 6, 95 - Math.floor(i / 3) * 7, 0]; }) } },   /* one more van ready to leave, bottom left by the rebbe */
    shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.crowd, PIC.crowdAlt]], id: 'g5-div6a', skill: 'I can divide by a 2-digit number: guess each digit with tens, then check.', builds: 'Long division by 1 digit, and multiplying by 2 digits', grower: { label: 'Boys in vans', slots: 40 }, screens: S }); });
})();
