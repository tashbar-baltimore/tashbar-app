/* v2/app/g3-math/unit3.js: Level 3 Math, change units of length, capacity and weight (program.json Level 3 "Length, capacity, weight: change units"; 3.MD.A.2, 4.MD.A.1 customary).
   I can change big units to small units, and small units to big. Builds on g3-math/times4 (every fact to 10 x 10) and time3 (1 hour = 60 minutes).
   Story: the boys get the shul kitchen ready for the Shabbos kiddush: hot water by the gallon, pretzels by the pound, cloths by the yard.
   Model: the units table (1, 2, 3 ... big units over the small units they hold): each step adds one more group, so big to small is times.
   Facts: 1 foot = 12 inches, 1 yard = 3 feet, 1 gallon = 4 quarts, 1 quart = 2 pints, 1 pound = 16 ounces.
   Kinds: pad (fill the table, change it), pick (which fact; compare with <, =, >), who.
   Mistake met head-on: 3 feet = 30 inches (a foot is 12 inches, not 10). Big moment: the kiddush list, five amounts changed. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-meas0405-today.webp', alt: 'In a shul kitchen a boy fills a hot-water urn and another weighs a bag of pretzels on a scale',
    end: '/pics/core-math-meas0404-today.webp', ealt: 'A boy kneads challah dough in a kitchen under a wall clock while his grandfather smiles',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  /* [big one, big many, small one, small many, how many small in one big, the most big units asked] */
  var F = [['foot', 'feet', 'inch', 'inches', 12, 6], ['yard', 'yards', 'foot', 'feet', 3, 9], ['gallon', 'gallons', 'quart', 'quarts', 4, 9], ['quart', 'quarts', 'pint', 'pints', 2, 9], ['pound', 'pounds', 'ounce', 'ounces', 16, 5]];
  var pl = function (k, f, big) { return k + ' ' + (big ? (k === 1 ? f[0] : f[1]) : (k === 1 ? f[2] : f[3])); };
  var fact = function (f) { return '1 ' + f[0] + ' = ' + f[4] + ' ' + f[3]; };
  /* the units table: n columns; hide: the column whose small number is asked (-1: none); hi: the column lit */
  var tab = function (f, n, hide, hi) { var td = 'style="border:2px solid #c9b48e;padding:6px clamp(4px,1.6vw,14px);text-align:center;min-width:clamp(30px,8vw,44px)"', h = '<table style="border-collapse:collapse;margin:8px auto;font-size:clamp(17px,4.6vw,26px);font-weight:800;color:#3a2510;background:#fffdf5">';
    h += '<tr><th ' + td + '>' + f[1] + '</th>'; for (var i = 1; i <= n; i++) h += '<td ' + td.replace('style="', 'style="' + (i === hi ? 'background:#fde7b0;' : '')) + '>' + i + '</td>'; h += '</tr>';
    h += '<tr><th ' + td + '>' + f[3] + '</th>'; for (i = 1; i <= n; i++) h += '<td ' + td.replace('style="', 'style="' + (i === hi ? 'background:#fde7b0;' : '')) + '>' + (i === hide ? Q : i * f[4]) + '</td>'; return h + '</tr></table>'; };
  var I = {
    /* fill the table: one small number is missing */
    table: function () { var f = PV.pick(F), n = f[4] >= 12 ? 4 : 5, k = R(2, n);
      return { kind: 'pad', n: k * f[4], max: 3, say: 'Fill in the table.', show: tab(f, n, k, k), short: k + ' ' + f[1] + ' in the table',
        why: 'Each ' + f[0] + ' adds ' + f[4] + ' more. ' + k + ' × ' + f[4] + ' = <b>' + k * f[4] + '</b>.' }; },
    /* big to small: multiply */
    down: function (f, k) { f = f || PV.pick(F); k = k || R(2, f[5]);
      return { kind: 'pad', n: k * f[4], max: 3, say: 'Change to ' + f[3] + '.', show: B(pl(k, f, true) + ' = ' + Q + ' ' + f[3]), short: pl(k, f, true) + ' to ' + f[3],
        why: fact(f) + '. ' + k + ' × ' + f[4] + ' = <b>' + k * f[4] + '</b> ' + f[3] + '.' }; },
    /* small to big: divide */
    up: function (f, k) { f = f || PV.pick(F); k = k || R(2, f[5]);
      return { kind: 'pad', n: k, max: 2, say: 'Change to ' + f[1] + '.', show: B(pl(k * f[4], f, false) + ' = ' + Q + ' ' + f[1]), short: pl(k * f[4], f, false) + ' to ' + f[1],
        why: fact(f) + '. ' + k * f[4] + ' ÷ ' + f[4] + ' = <b>' + k + '</b> ' + f[1] + '.' }; },
    /* which fact: the other facts' numbers are the wrong choices */
    know: function () { var f = PV.pick(F), o = [f[4]]; F.forEach(function (g) { if (o.indexOf(g[4]) < 0 && o.length < 3 && R(0, 1)) o.push(g[4]); }); F.forEach(function (g) { if (o.indexOf(g[4]) < 0 && o.length < 3) o.push(g[4]); });
      return { kind: 'pick', say: 'How many ' + f[3] + ' are in 1 ' + f[0] + '?', show: B('1 ' + f[0] + ' = ' + Q + ' ' + f[3]), opts: o.map(String), right: 0, n: String(f[4]), short: f[3] + ' in a ' + f[0],
        why: '<b>' + fact(f) + '</b>.' }; },
    /* compare: change the big one first */
    cmp: function () { var f = PV.pick(F), k = R(2, Math.min(5, f[5])), w = R(0, 2), d = R(1, Math.max(1, f[4] - 1)), s = k * f[4] + [d, 0, -d][w], sg = ['<', '=', '>'][w], sh = ['&lt;', '=', '&gt;'][w];
      return { kind: 'pick', keep: true, say: 'Change first. Then compare.', show: B(pl(k, f, true) + ' ' + Q + ' ' + pl(s, f, false)), opts: ['<', '=', '>'], right: w, n: sg, short: pl(k, f, true) + ' vs ' + pl(s, f, false),
        why: pl(k, f, true) + ' = ' + k * f[4] + ' ' + f[3] + '. ' + k * f[4] + ' ' + sh + ' ' + s + ': <b>' + sh + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: the units table', n: 6, gen: function (k) { return [I.table, I.know, I.table, I.down, I.know, I.table][k](); } },
    { name: 'Level 2: big to small', n: 6, gen: function (k) { return [I.down, I.table, I.down, I.cmp, I.down, I.know][k](); } },
    { name: 'Level 3: small to big', n: 6, gen: function (k) { return [I.up, I.down, I.cmp, I.up, I.down, I.up][k](); } }
  ];
  var checkSet = function () { return [I.table(), I.know(), I.down(), I.cmp(), I.up(), I.down()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The kiddush kitchen', run: function (sc) {
    PV.show(sc, STAGE.say('The shul <em>kiddush</em> needs the boys!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The list says 2 gallons of water.</p><p>The jug holds 1 quart.</p><p>How many jugs?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The kiddush kitchen', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: '1 gallon = 4 quarts. How many quarts in 2 gallons?', show: B('2 gallons = ' + Q + ' quarts'), opts: ['2 quarts', '6 quarts', '8 quarts'], right: 2, n: '8',
      why: 'Each gallon is 4 quarts. 4 + 4 = <b>8 quarts</b>: 8 jugs. Let\'s learn it!', pay: '8 jugs!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 48, max: 2, say: 'Warm-up! Multiply.', show: B('4 × 12 = ' + Q), short: '4 × 12', why: '4 × 10 = 40. 4 × 2 = 8. <b>48</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 120, max: 3, say: 'Warm-up! 1 hour = 60 minutes. How many minutes in 2 hours?', show: B('2 hours = ' + Q + ' minutes'), short: '2 hours', why: '60 + 60 = <b>120</b> minutes.' }, 'learn', PV.go);
  } });
  var FT = F[0], GA = F[2], YD = F[1];
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the units table', run: function (sc) {
    G4.worked(sc, 'A big unit holds <em>many small ones</em>.', [tab(FT, 4, -1, 1), tab(FT, 4, -1, 2), tab(FT, 4, -1, 3)],
      ['1 foot is 12 inches.', '2 feet: 12 more. 24 inches.', '3 feet: 36 inches.'], 'Each foot adds <b>12 inches</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: big to small', run: function (sc) {
    G4.worked(sc, 'Big to small: <em>multiply</em>.', [B('3 gallons = ' + Q + ' quarts'), B('1 gallon = 4 quarts'), B('3 × 4 = 12 quarts')],
      ['Change 3 gallons to quarts.', 'Each gallon is 4 quarts.', '3 groups of 4: 12.'], '3 gallons = <b>12 quarts</b>.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: small to big', run: function (sc) {
    G4.worked(sc, 'Small to big: <em>divide</em>.', [B('12 feet = ' + Q + ' yards'), B('1 yard = 3 feet'), B('12 ÷ 3 = 4 yards')],
      ['Change 12 feet to yards.', 'Every 3 feet make 1 yard.', 'How many 3s in 12? 4.'], '12 feet = <b>4 yards</b>.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: change, then compare', run: function (sc) {
    G4.worked(sc, 'Change first. <em>Then compare.</em>', [B('2 feet ' + Q + ' 20 inches'), B('24 inches ' + Q + ' 20 inches'), B('24 inches &gt; 20 inches')],
      ['Feet and inches? Change the feet.', '2 feet = 24 inches.', '24 is more than 20.'], '2 feet <b>&gt;</b> 20 inches.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each gallon adds 4 quarts.', false];
    PV.ask(sc, { kind: 'pad', n: 16, max: 2, say: 'Fill in the table.', show: tab(GA, 5, 4, 4), short: '4 gallons in the table', why: '4 × 4 = <b>16</b> quarts.', pay: '16 quarts!' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['1 yard is 3 feet.', true];
    PV.ask(sc, { kind: 'who', say: '2 yards is how many feet? Who\'s right?', show: B('2 yards = ' + Q + ' feet'),
      opts: [{ name: 'Avi', say: '6 feet', pic: PIC.avi }, { name: 'Chaim', say: '24 feet', pic: PIC.chaim }, { name: 'Naftali', say: '5 feet', pic: PIC.naftali }], right: 0,
      why: '1 yard = 3 feet. 2 × 3 = <b>6 feet</b>. Chaim used the inches fact. Naftali added 3.', pay: 'Avi used 3 feet a yard!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['1 pound is 16 ounces.', true]; PV.ask(sc, I.down(F[4], 3), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Small to big: divide.', true]; PV.ask(sc, I.up(F[3], 5), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the kiddush list: four big to small, one small to big */
  var LIST = [
    ['Hot water: 2 gallons. How many quart jugs?', F[2], 2, 'down', 'Water'],
    ['Pretzels: 3 pounds. How many ounces?', F[4], 3, 'down', 'Pretzels'],
    ['The table cloth is 4 yards. How many feet?', F[1], 4, 'down', 'Cloth'],
    ['Grape juice: 6 pints. How many quarts?', F[3], 3, 'up', 'Grape juice'],
    ['The urn cord is 4 feet. How many inches?', F[0], 4, 'down', 'Cord']
  ], li = 0;
  S.push({ id: 'big', sec: 'build', label: 'The kiddush list', run: function bigRun(sc) {
    var o = LIST[li], it = I[o[3]](o[1], o[2]), hd = G4.bigHead(PIC.scene, PIC.alt, 'The kiddush list: five things to change.'); window.__big = { ask: true }; STAGE.item();
    it.say = o[0]; var unit = o[3] === 'down' ? o[1][3] : o[1][1]; it.pay = o[4] + ': ' + it.n + ' ' + unit + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[4], slip: it.n + ' ' + unit }); li++; if (li < LIST.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 3 feet is 30 inches. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '3 feet = 30 inches ?'),
      opts: ['A foot is 12 inches, not 10.', 'He should divide by 3.', 'Nothing. It is right.'], right: 0, n: '12, not 10',
      why: 'A ruler is 1 foot: 12 inches. So each foot adds 12.', pay: '12 inches a foot!' }, 'learn', function () {
      var it = I.down(F[0], 3); it.say = 'Fix it. Change 3 feet to inches.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 22, max: 2, say: 'A garden is 8 feet by 3 feet. How much string goes around?', show: B('8 + 3 + 8 + 3 = ' + Q), short: 'around 8 by 3', why: '8 + 3 + 8 + 3 = <b>22 feet</b>.' },
      { kind: 'pad', n: 25, max: 2, say: 'Mincha 4:50 to 5:15. How many minutes?', show: B('4:50 → 5:15'), short: '4:50 to 5:15', why: '4:50 to 5:00 is 10. Then 15 more: <b>25</b>.' },
      { kind: 'pad', n: 8, max: 2, say: 'Divide.', show: B('72 ÷ 9 = ' + Q), short: '72 ÷ 9', why: '9 × 8 = 72, so 72 ÷ 9 = <b>8</b>.' },
      { kind: 'pad', n: 600, max: 3, say: 'Round 628 to the nearest hundred.', show: B('628 → ' + Q), short: 'round 628', why: '628 is closer to 600 than to 700. <b>600</b>.' },
      I.down()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Big to small: <em>multiply</em>. Small to big: <em>divide</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your kiddush list', home: 'Find a gallon jug at home. How many quarts?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g3-unit3', skill: 'I can change big units to small units, and small to big.', builds: 'Every times fact to 10 × 10, and 1 hour = 60 minutes', grower: { label: 'Kiddush cups', slots: 40 }, screens: S }); });
})();
