/* v2/app/g6-math/fdp7.js: Level 6 Math, fractions, decimals and percents (MATH.ALG.L07.07 on the map; 6.RP.A.3c).
   I can change a fraction to a decimal and a percent. Builds on g6-math ratio7 (a ratio as a part of a whole) and g4-math dec5 (hundredths).
   Story: Purim, matanos l'evyonim: each boy gives a part of his money; who gave the biggest part?
   Model: the hundred grid (percent means out of 100); a fraction becomes hundredths (times the same top and bottom), then a decimal and a percent.
   Kinds: pad (a percent from the grid, a fraction or a decimal; a decimal from a percent, with the point; the missing top or bottom),
   pick (the one equal to a decimal; the biggest or the smallest of three), who.
   Torah Math: maaser is 1/10; Chazal say to give at most a fifth (chomesh) to tzedakah, Kesubos 50a (pad: the percent, or the decimal).
   Two-right test (PROMPT-V6 section 4): the "equal to" choices are d × 100 %, d × 10 % and d × 1000 % (three different values, one equal);
   the biggest/smallest choices are three different values (one fraction, one decimal, one percent), so only one is biggest or smallest;
   each kind is right in some draw. A missing top or bottom has the other one given, so the answer is one number.
   Mistake met head-on: 0.5 = 5% (he did not move the point two places). Big moment: five boys' matanos, five steps. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/coin-stacks-and-jar-sprouts.webp', alt: 'Stacks of coins next to a glass jar full of coins',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var dstr = function (p) { return String(+(p / 100).toFixed(4)); };   /* 35 -> '0.35', 40 -> '0.4', 7 -> '0.07' */
  /* the hundred grid: p of 100 squares shaded */
  var grid = function (p) { var h = '<svg width="200" height="200" viewBox="0 0 200 200" role="img" aria-label="a grid of 100 squares, ' + p + ' shaded">';
    for (var i = 0; i < 100; i++) h += '<rect x="' + (i % 10) * 20 + '" y="' + Math.floor(i / 10) * 20 + '" width="20" height="20" fill="' + (i < p ? '#e8a33a' : '#fffaf0') + '" stroke="#7a5a2a" stroke-width="1"/>';
    return '<div style="text-align:center">' + h + '</div>'; };
  /* fractions whose bottom goes into 100 */
  var FR = function () { for (;;) { var b = [2, 4, 5, 10, 20, 25, 50][R(0, 6)], a = R(1, b - 1); if (gcd(a, b) === 1) return { a: a, b: b, p: a * 100 / b }; } };
  var I = {
    /* the grid: what percent, or what decimal, is shaded? */
    grid: function () { var p = R(3, 97), dec = R(0, 2) === 0;
      return dec ? { kind: 'pad', n: p / 100, max: 3, dec: true, say: 'What decimal is shaded?', show: grid(p), short: p + ' of 100 as a decimal', why: p + ' of 100 is ' + p + ' hundredths: <b>' + dstr(p) + '</b>.' }
        : { kind: 'pad', n: p, max: 2, say: 'What percent is shaded?', show: grid(p), short: p + ' of 100', why: p + ' of 100 squares: <b>' + p + '%</b>.' }; },
    /* a fraction to a percent */
    f2p: function () { var f = FR(), k = 100 / f.b;
      return { kind: 'pad', n: f.p, max: 2, say: 'Change it to a percent.', show: B(f.a + '/' + f.b + ' = ' + Q + '%'), short: f.a + '/' + f.b + ' to %',
        why: 'Times ' + k + ' on top and bottom: ' + f.a + '/' + f.b + ' = ' + f.p + '/100 = <b>' + f.p + '%</b>.' }; },
    /* a decimal to a percent */
    d2p: function () { var p = [R(11, 99), R(1, 9) * 10, R(1, 9)][R(0, 2)];
      return { kind: 'pad', n: p, max: 2, say: 'Change it to a percent.', show: B(dstr(p) + ' = ' + Q + '%'), short: dstr(p) + ' to %',
        why: 'Move the point 2 places right: ' + dstr(p) + ' = <b>' + p + '%</b>.' }; },
    /* a percent to a decimal */
    p2d: function () { var p = [R(11, 99), R(1, 9) * 10, R(1, 9)][R(0, 2)];
      return { kind: 'pad', n: p / 100, max: 3, dec: true, say: 'Change it to a decimal.', show: B(p + '% = ' + Q), short: p + '% to decimal',
        why: 'Move the point 2 places left: ' + p + '% = <b>' + dstr(p) + '</b>.' }; },
    /* a percent to a fraction in simplest form: the top or the bottom is given */
    p2f: function () { var f; do { f = FR(); } while (f.b === 100); var top = R(0, 1);
      return { kind: 'pad', n: top ? f.a : f.b, max: 2, say: top ? 'Fill in the top.' : 'Fill in the bottom.', show: B(f.p + '% = ' + (top ? Q + '/' + f.b : f.a + '/' + Q)), short: f.p + '% as a fraction',
        why: f.p + '% = ' + f.p + '/100. Divide top and bottom by ' + 100 / f.b + ': <b>' + f.a + '/' + f.b + '</b>.' }; },
    /* which is equal to this decimal? */
    trap: function () { var k = R(1, 2), d = R(1, 9) / Math.pow(10, k), p = d * 100;
      var opts = [+p.toFixed(3) + '%', +(p / 10).toFixed(4) + '%', +(p * 10).toFixed(2) + '%'];
      return G4.shuf({ kind: 'pick', say: 'Which percent is equal?', show: B(String(+d.toFixed(4))), opts: opts, right: 0, n: opts[0], short: d + ' as %',
        why: 'Times 100: move the point 2 places right. ' + (+d.toFixed(4)) + ' = <b>' + opts[0] + '</b>.' }); },
    /* the biggest or the smallest of a fraction, a decimal and a percent */
    order: function () { for (;;) { var f = FR(), dp = R(5, 95), pp = R(5, 95), v = [f.p, dp, pp];
      if (new Set(v).size < 3 || Math.min(Math.abs(v[0] - v[1]), Math.abs(v[0] - v[2]), Math.abs(v[1] - v[2])) < 3) continue;
      var big = R(0, 1), want = big ? Math.max.apply(null, v) : Math.min.apply(null, v), right = v.indexOf(want), opts = [f.a + '/' + f.b, dstr(dp), pp + '%'];
      return G4.shuf({ kind: 'pick', say: big ? 'Which is the biggest?' : 'Which is the smallest?', show: B(opts.join(' &nbsp; ')), opts: opts, right: right, n: opts[right], short: (big ? 'biggest' : 'smallest'),
        why: 'Make each a percent: ' + opts[0] + ' = ' + f.p + '%, ' + opts[1] + ' = ' + dp + '%, ' + pp + '%. <b>' + opts[right] + '</b>.' }); } },
    /* Torah Math: maaser is 1/10; at most 1/5 to tzedakah (Kesubos 50a) */
    maaser: function () { var c = R(0, 1), nm = c ? 'chomesh' : 'maaser', f = c ? '1/5' : '1/10', p = c ? 20 : 10, dec = R(0, 1);
      return { kind: 'pad', n: dec ? p / 100 : p, max: 3, dec: dec, say: dec ? 'Write it as a decimal.' : 'Write it as a percent.', show: '<div class="tstory">' + (c ? 'Chazal say: give at most 1/5 of your money to tzedakah.' : 'Maaser is 1/10 of the money you earn.') + '</div>', short: nm,
        why: f + ' = ' + p + '/100 = ' + (dec ? '<b>' + dstr(p) + '</b>.' : '<b>' + p + '%</b>.') }; }
  };
  /* ---- THE HUNDRED ON THE PICTURE (L68-REST 2026-12-22, check S1). A hundred grid lies on the picture: 100 coins, one square each.
     One tap fills every square up to the one he taps, row by row (tap it again to take one back), then Check. To shade 3/4 or 0.35
     he must first make it hundredths: 75 is 7 full rows and 5 more. The squares he shades are what grows (scene.work). ---- */
  var GB = [2, 3, 63.5, 94];   /* the picture is 1100 x 743: 61.5% wide = 91% high, square cells (fresh review: bigger squares at 390) */
  var $1 = function (q) { return document.querySelector(q); };
  var hund = function (o) {
    var it = { kind: 'h100', act: true, drawn: 1, ans: o.p, n: o.p + ' of 100', say: o.say, show: o.show || '', short: o.short, pay: o.pay || o.p + ' of 100!', why: o.why };
    it.draw = function (sc, head, finish) { var k = 0;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hck">Check</button></div>'); if ($1('#pvsc')) $1('#pvsc').classList.add('asking');
      var show = function () { var c = 20, h = '<svg viewBox="-2 -2 204 204" preserveAspectRatio="none" style="width:100%;height:100%" role="img" aria-label="a grid of 100 squares, ' + k + ' shaded">';
        for (var i = 0; i < 100; i++) h += '<rect data-hq="' + (i + 1) + '" x="' + (i % 10) * c + '" y="' + Math.floor(i / 10) * c + '" width="' + c + '" height="' + c + '" fill="' + (i < k ? '#e8a33a' : o.part && Math.floor(i / o.part) % 2 ? 'rgba(214,232,250,.95)' : 'rgba(255,250,240,.93)') + '" stroke="#7a5a2a" stroke-width="' + ((i % 10) === 9 ? 1 : 1) + '" style="cursor:pointer"/>';
        for (var r = 1; r < 10; r++) h += '<line x1="0" y1="' + r * c + '" x2="200" y2="' + r * c + '" stroke="#7a5a2a" stroke-width="' + (r === 5 ? 2.2 : 1) + '" pointer-events="none"/>';
        var el = $1('#pvspots'); if (el) el.innerHTML = '<div style="position:absolute;left:' + GB[0] + '%;top:' + GB[1] + '%;width:' + (GB[2] - GB[0]) + '%;height:' + (GB[3] - GB[1]) + '%;box-shadow:0 4px 12px rgba(40,25,5,.45)">' + h + '</svg></div>';
        var np = o.part ? Math.floor(k / o.part) : 0, ex = o.part ? k % o.part : k; $1('#rl').textContent = !o.part ? k + ' of 100' : np ? np + (np === 1 ? ' part' : ' parts') + (ex ? ' and ' + ex + (ex === 1 ? ' more square' : ' more squares') : '') : ex + (ex === 1 ? ' square' : ' squares');
        document.querySelectorAll('[data-hq]').forEach(function (q) { q.onclick = function () { var v = +q.dataset.hq; k = v === k ? v - 1 : v; STAGE.tone([[420 + k * 4, .04, .06, 'sine']]); show(); }; }); };
      $1('#hck').onclick = function () { if (!k) { PV.info('Tap a square to fill up to it.'); return; } finish(k === o.p, k + ' of 100', $1('#hck'), it.why); };
      show(); };
    it.auto = function (wrong) { var t = wrong ? (o.p >= 99 ? o.p - 1 : o.p + 1) : o.p; $1('[data-hq="' + t + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); $1('#hck').click(); };
    return it; };
  var rows = function (p) { var r = Math.floor(p / 10), e = p % 10; return r ? r + (r === 1 ? ' row' : ' rows') + (e ? ' and ' + e + ' more' : '') : e + ' squares'; };
  var A = {
    /* a fraction: make it hundredths, then shade it */
    f2p: function (plain) { var f = FR(), k = 100 / f.b, cut = !plain && f.b <= 10, w = PV.pick(['Shimi', 'Avi', 'Moshe', 'Dovid']);
      return hund({ p: f.p, part: cut ? k : 0, say: 'Shade ' + f.a + '/' + f.b + ' of the grid.', show: '<div class="tstory">' + w + ' gives ' + f.a + '/' + f.b + ' of his 100 coins. One square is one coin.' + (cut ? ' The colors show ' + f.b + ' equal parts.' : '') + '</div>', short: 'shade ' + f.a + '/' + f.b,
        why: 'Times ' + k + ' on top and bottom: ' + f.a + '/' + f.b + ' = ' + f.p + '/100. Shade ' + rows(f.p) + ': <b>' + f.p + '%</b>.' }); },
    /* a decimal: hundredths, then shade it (0.5 is 50, not 5) */
    d2p: function () { var p = [R(11, 99), R(1, 9) * 10, R(1, 9)][R(0, 2)];
      return hund({ p: p, say: 'Shade ' + dstr(p) + ' of the grid.', short: 'shade ' + dstr(p),
        why: dstr(p) + ' = ' + p + ' hundredths. Shade ' + rows(p) + ': <b>' + p + '%</b>.' }); },
    /* compare: shade the biggest (or smallest) of a fraction, a decimal and a percent */
    order: function () { for (;;) { var f = FR(), dp = R(5, 95), pp = R(5, 95), v = [f.p, dp, pp];
      if (new Set(v).size < 3 || Math.min(Math.abs(v[0] - v[1]), Math.abs(v[0] - v[2]), Math.abs(v[1] - v[2])) < 3) continue;
      var big = R(0, 1), want = big ? Math.max.apply(null, v) : Math.min.apply(null, v), opts = [f.a + '/' + f.b, dstr(dp), pp + '%'], right = v.indexOf(want);
      return hund({ p: want, say: big ? 'Shade the biggest part.' : 'Shade the smallest part.', show: B(opts.join(' &nbsp; ')), short: (big ? 'biggest ' : 'smallest ') + opts.join(' '),
        why: 'Make each one hundredths: ' + opts[0] + ' = ' + f.p + ', ' + opts[1] + ' = ' + dp + ', ' + pp + '% = ' + pp + '. ' + (big ? 'Biggest' : 'Smallest') + ': ' + opts[right] + ', <b>' + want + ' of 100</b>.' }); } },
    /* Torah Math: maaser 1/10, chomesh 1/5 (Kesubos 50a), of 100 coins */
    maaser: function () { var c = R(0, 1), f = c ? '1/5' : '1/10', p = c ? 20 : 10;
      return hund({ p: p, say: c ? 'Shade the most he may give.' : 'Shade the maaser.', show: '<div class="tstory">' + (c ? 'He has 100 coins. Chazal say: give at most 1/5 to tzedakah.' : 'He earned 100 coins. Maaser is 1/10.') + '</div>', short: c ? 'chomesh' : 'maaser',
        why: f + ' = ' + p + '/100. Shade ' + rows(p) + ': <b>' + p + ' coins</b>.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: out of 100', n: 6, gen: function (k) { return [A.f2p, A.d2p, A.f2p, I.grid, A.d2p, I.trap][k](); } },
    { name: 'Level 2: back and forth', n: 6, gen: function (k) { return [I.p2d, A.d2p, I.p2f, A.f2p, A.order, A.d2p][k](); } },
    { name: 'Level 3: compare them', n: 6, gen: function (k) { return [A.order, A.maaser, I.p2f, A.order, A.f2p, A.maaser][k](); } }
  ];
  var checkSet = function () { return [A.f2p(1), A.d2p(), I.p2d(), I.p2f(), A.order(), I.grid()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Matanos l\'evyonim', run: function (sc) {
    PV.show(sc, STAGE.say('Who gave the <em>biggest part</em>?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Purim! Each boy gives matanos l\'evyonim.</p><p>Shimi gave 1/4 of his money. Avi gave 0.3 of his. Moshe gave 28%.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Matanos l\'evyonim', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Who gave the biggest part?', show: B('1/4 &nbsp; 0.3 &nbsp; 28%'), opts: ['Shimi: 1/4', 'Avi: 0.3', 'Moshe: 28%'], right: 1, n: 'Avi',
      why: 'As percents: 1/4 = 25%, 0.3 = 30%, 28%. <b>Avi</b> gave the biggest part.', pay: 'Avi: 30%!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 75, max: 2, say: 'Warm-up! Fill in the top.', show: B('3/4 = ' + Q + '/100'), short: '3/4 = ?/100', why: '4 × 25 = 100. 3 × 25 = <b>75</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.07, max: 3, dec: true, say: 'Warm-up! Write 7 hundredths.', show: B('7/100 = ' + Q), short: '7/100', why: 'Hundredths are 2 places: <b>0.07</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: out of 100', run: function (sc) {
    G4.worked(sc, 'Percent means <em>out of 100</em>.', [grid(35), B('35 of 100'), B('35/100 = 0.35'), B('0.35 = 35%')],
      ['35 squares are shaded.', '35 out of 100.', 'As a decimal: 0.35.', 'As a percent: 35%.'], 'Three ways to write one amount.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: a fraction to a percent', run: function (sc) {
    G4.worked(sc, 'Make the bottom <em>100</em>.', steps(['3/4', '3/4 = 75/100', '75/100 = 0.75', '0.75 = 75%']),
      ['Start with 3/4.', 'Times 25 on top and bottom.', 'That is 75 hundredths.', '75 out of 100 is 75%.'], 'Bottom 100, then read it.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: move the point', run: function (sc) {
    G4.worked(sc, 'Decimal to percent: point 2 places <em>right</em>.', steps(['0.5 = 0.50', '0.50 = 50%', 'Not 5%!', '8% = 0.08']),
      ['0.5 is 50 hundredths.', 'So 0.5 is 50%.', '5% is only 0.05.', 'Going back: 2 places left.'], 'Two places every time.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times 20 on top and bottom.', false];
    PV.ask(sc, { kind: 'pad', n: 60, max: 2, say: 'Change it to a percent.', show: B('3/5 = ' + Q + '%'), short: '3/5 to %', why: '3/5 = 60/100 = <b>60%</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Move the point 2 places.', true];
    PV.ask(sc, { kind: 'who', say: 'Write 0.4 as a percent. Who\'s right?', show: B('0.4 = ?%'),
      opts: [{ name: 'Tzvi', say: '0.4 is 4%', pic: PIC.tzvi }, { name: 'Avrumi', say: '0.4 is 0.4%', pic: PIC.avrumi }, { name: 'Binyamin', say: '0.4 = 0.40, so 40%', pic: PIC.binyamin }], right: 2,
      why: '0.4 = 0.40 = 40 hundredths = <b>40%</b>. Tzvi moved the point 1 place. Avrumi did not move it.', pay: 'Binyamin moved it 2 places!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Make each one a percent.', true]; PV.ask(sc, I.order(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Over 100, then make it smaller.', true]; PV.ask(sc, I.p2f(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five boys' matanos l'evyonim */
  var MY = [
    { kind: 'pad', n: 25, max: 2, say: 'Step 1: Shimi gave 1/4. What percent?', show: B('1/4 = ' + Q + '%'), short: 'Shimi', why: '1/4 = 25/100 = <b>25%</b>.', pay: '25%!' },
    { kind: 'pad', n: 30, max: 2, say: 'Step 2: Avi gave 0.3. What percent?', show: B('0.3 = ' + Q + '%'), short: 'Avi', why: '0.3 = 0.30 = <b>30%</b>.', pay: '30%!' },
    { kind: 'pad', n: 0.28, max: 3, dec: true, say: 'Step 3: Moshe gave 28%. As a decimal?', show: B('28% = ' + Q), short: 'Moshe', why: '2 places left: <b>0.28</b>.', pay: '0.28!' },
    { kind: 'pad', n: 2, max: 2, say: 'Step 4: Yossi gave 40%. Find the top.', show: B('40% = ' + Q + '/5'), short: 'Yossi', why: '40/100: divide by 20. <b>2/5</b>.', pay: '2/5!' },
    { kind: 'pick', say: 'Step 5: who gave the biggest part?', show: B('1/4 &nbsp; 0.3 &nbsp; 28% &nbsp; 2/5'), opts: ['Avi: 0.3', 'Yossi: 2/5', 'Moshe: 28%'], right: 1, n: 'Yossi', short: 'biggest',
      why: '25%, 30%, 28% and 40%. <b>Yossi</b>: 2/5 = 40%.', pay: 'Yossi!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Matanos l\'evyonim', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Five boys gave matanos.'); window.__big = { ask: true }; STAGE.item();
    var it = Object.assign({}, MY[mi]); if (it.kind === 'pick') it = G4.shuf(it);
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Step ' + (mi + 1), slip: String(MY[mi].n) }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '0.5 = 5% ?'),
      opts: ['He moved the point 1 place. Move it 2.', 'He should divide by 100.', 'Nothing. It is right.'], right: 0, n: 'one place',
      why: '0.5 = 0.50. Two places right: 50%.', pay: 'Two places!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 50, max: 2, say: 'Fix it. What percent?', show: B('0.5 = ' + Q + '%'), short: 'fix', why: '0.5 = 0.50 = <b>50%</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 1.25, max: 4, dec: true, say: 'What does 1 cost?', show: B('4 cans for $5.00'), short: '4 for $5', why: '$5.00 ÷ 4 = <b>$1.25</b>.' },
      { kind: 'pad', n: 7, max: 2, say: 'Solve. What is n?', show: B('6n = 42'), short: '6n = 42', why: '42 ÷ 6 = <b>7</b>.' },
      { kind: 'pad', n: 0.12, max: 3, dec: true, say: 'Multiply. Count the places.', show: B('0.3 × 0.4 = ' + Q), short: '0.3 × 0.4', why: '3 × 4 = 12. Two places: <b>0.12</b>.' },
      { kind: 'pad', n: 4, max: 2, say: 'How many 1/2s fit in 2?', show: B('2 ÷ 1/2 = ' + Q), short: '2 ÷ 1/2', why: 'Each whole holds 2. 2 × 2 = <b>4</b>.' },
      A.d2p()   /* today's skill in the mixed review (MISTAKES 7), on the grid; not f2p, the check's first (MISTAKES 3f) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Bottom 100. Point <em>two</em> places.', pic: PIC.scene, alt: PIC.alt, title: 'Your matanos', home: 'Find a percent on a label at home.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, work: true }, id: 'g6-fdp7', skill: 'I can change a fraction to a decimal and a percent.', builds: 'Level 6: ratios and rates', grower: { label: 'Coins given', slots: 40 }, screens: S }); });
})();
