/* v2/app/g7-math/scale8.js: Level 7 Math, scale drawings and similar figures (MATH.GEO.L08.01 on the map; 7.G.A.1, 7.RP.A.2, Pre-Algebra ch. 6).
   I can use a scale to find real sizes. Builds on prop8 (unit rates and proportions).
   Story: an old map of Baltimore's harbor (Pratt Street, the Basin, Federal Hill Park, the City Dock): 1 cm on the map is 100 m.
   Model: map to real: × the scale; real to map: ÷ the scale; similar shapes: every side × the same number (the scale factor k); the area × k × k.
   Kinds: pad (with the dot), pick then pad (how the area grows, then the new area; big moment: which finds the real distance, then it), who.
   Mistake met head-on: the sides × 3, so the area × 3 (it grows × 9). Big moment: five trips on the map.
   Two-right test (PROMPT-V6 section 4): the area choices are k, k × k and k × k × k, three different numbers for every k ≥ 2;
   the big moment's "× 100", "+ 100" and "÷ 100" give three different numbers for every trip. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/baltimore-map-with-key.webp', alt: 'An old colored map of Baltimore streets around the harbor, with a key at the top',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:' + (t.replace(/<[^>]*>/g, '').length > 20 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };   /* a long line fits at 390 */
  var Q = '<span style="color:#e0452b">?</span>';
  var N = function (v) { return String(Math.round(v * 1000) / 1000); };
  /* two similar rectangles side by side; labels: [small w, small h, big w, big h] (a label may be '?') */
  var RECTS = function (w, h, k, lab) { var u = 16, W = w * u, H = h * u, W2 = w * k * u, H2 = h * k * u, gap = 40, vw = W + gap + W2 + 60, vh = Math.max(H, H2) + 50, f = Math.max(16, vw / 16);
    var r = function (x, ww, hh, lw, lh, col) { var y = vh - 20 - hh; return '<rect x="' + x + '" y="' + y + '" width="' + ww + '" height="' + hh + '" fill="' + col + '" stroke="#3a2a1a" stroke-width="2.5"/>' +
      '<text x="' + (x + ww / 2) + '" y="' + (y - 6) + '" font-size="' + f + '" text-anchor="middle" fill="' + (lw === '?' ? '#e0452b' : '#3a2a1a') + '" font-weight="700">' + lw + '</text>' +
      '<text x="' + (x + ww + 5) + '" y="' + (y + hh / 2 + f / 3) + '" font-size="' + f + '" fill="' + (lh === '?' ? '#e0452b' : '#3a2a1a') + '" font-weight="700">' + lh + '</text>'; };
    return '<svg viewBox="0 0 ' + vw + ' ' + vh + '" style="width:min(340px,84vw);max-height:230px;display:block;margin:4px auto" role="img" aria-label="a small rectangle and a big rectangle of the same shape">' +
      r(4, W, H, lab[0], lab[1], '#fde9b8') + r(4 + W + gap, W2, H2, lab[2], lab[3], '#cfe8d0') + '</svg>'; };
  var KS = [1.5, 2, 2.5, 3, 4];
  /* the area choices: k × k first; the others make it the smallest, the middle or the biggest at random (MISTAKES 3e), never equal to it */
  var sets = function (k) { var K = k * k, t = R(0, 2), o = t === 0 ? [k, K * k] : t === 1 && k > 2 ? [k, 2 * k] : [2 * K, K * k * (k === 2 ? 2 : 1)];
    return [K].concat(o).map(function (v) { return '× ' + v; }); };
  var I = {
    /* map to real: × the scale */
    real: function () { var s = PV.pick([2, 3, 4, 5, 10, 20, 25]), m = R(2, 19) / 2;
      return { kind: 'pad', n: m * s, max: 4, dec: true, say: 'How far is it really?', show: '<div class="tstory">On the map, 1 cm is ' + s + ' km. Two towns are ' + N(m) + ' cm apart.</div>' + Bs(N(m) + ' × ' + s + ' = ' + Q), short: N(m) + ' cm at ' + s,
        why: 'Each cm is ' + s + ' km: ' + N(m) + ' × ' + s + ' = <b>' + N(m * s) + '</b> km.' }; },
    /* real to map: ÷ the scale */
    map: function () { var s = PV.pick([2, 4, 5, 10, 20, 25]), m = R(2, 19) / 2, d = m * s;
      return { kind: 'pad', n: m, max: 3, dec: true, say: 'How far is it on the map?', show: '<div class="tstory">On the map, 1 cm is ' + s + ' km. Two towns are ' + N(d) + ' km apart.</div>' + Bs(N(d) + ' ÷ ' + s + ' = ' + Q), short: N(d) + ' km at ' + s,
        why: 'How many ' + s + ' km in ' + N(d) + ' km? ' + N(d) + ' ÷ ' + s + ' = <b>' + N(m) + '</b> cm.' }; },
    /* the scale factor of two similar rectangles */
    sf: function () { for (;;) { var w = R(2, 5), h = R(2, 5), k = PV.pick(KS); if (w === h || (w * k) % 1 || (h * k) % 1) continue;
        return { kind: 'pad', n: k, max: 2, dec: true, say: 'Same shape. What is the scale factor?', show: RECTS(w, h, k, [w, h, N(w * k), N(h * k)]), short: w + '×' + h + ' to ' + N(w * k) + '×' + N(h * k),
          why: N(w * k) + ' ÷ ' + w + ' = ' + N(k) + '. ' + N(h * k) + ' ÷ ' + h + ' = ' + N(k) + '. Every side × <b>' + N(k) + '</b>.' }; } },
    /* the missing side */
    side: function () { for (;;) { var w = R(2, 6), h = R(2, 6), k = PV.pick(KS); if (w === h || (w * k) % 1 || (h * k) % 1) continue;
        return { kind: 'pad', n: h * k, max: 2, dec: true, say: 'Same shape. What is the missing side?', show: RECTS(w, h, k, [w, h, N(w * k), '?']), short: 'missing side ' + w + ',' + h + ',' + N(w * k),
          why: 'The scale factor: ' + N(w * k) + ' ÷ ' + w + ' = ' + N(k) + '. So ' + h + ' × ' + N(k) + ' = <b>' + N(h * k) + '</b>.' }; } },
    /* how does the area grow? then the new area */
    area: function () { var k = R(2, 5), w = R(1, 4), h = R(1, 4) + (R(0, 1) ? 0 : 1), a = w * h;
      var it = G4.shuf({ kind: 'pick', say: 'Sides × ' + k + '. The area grows by?', show: RECTS(w, h, k, [w, h, w * k, h * k]), opts: sets(k), right: 0, n: '× ' + k * k, short: 'area × ' + k * k,
        why: 'Both sides × ' + k + ', so the area × ' + k + ' × ' + k + ' = <b>× ' + k * k + '</b>.' });
      it.then = { kind: 'pad', n: a * k * k, max: 3, say: 'Now: what is the big area?', show: Bs(w + ' × ' + h + ' = ' + a + '. Big = ' + Q), short: 'big area',
        why: a + ' × ' + k * k + ' = <b>' + a * k * k + '</b>. Check: ' + w * k + ' × ' + h * k + ' = ' + a * k * k + '.' };
      return it; }
  };
  var LEVELS = [
    { name: 'Level 1: the map scale', n: 6, gen: function (k) { return [I.real, I.map, I.real, I.sf, I.map, I.side][k](); } },
    { name: 'Level 2: same shape', n: 6, gen: function (k) { return [I.sf, I.side, I.area, I.real, I.side, I.map][k](); } },
    { name: 'Level 3: all of it', n: 6, gen: function (k) { return [I.area, I.map, I.side, I.sf, I.real, I.area][k](); } }
  ];
  var checkSet = function () { return [I.area(), I.real(), I.sf(), I.map(), I.side(), I.real()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The old map', run: function (sc) {
    PV.show(sc, STAGE.say('A whole city on <em>one page</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>This old map shows the harbor in Baltimore.</p><p>On it, 1 cm is 100 m.</p><p>Pratt Street to Federal Hill Park is 6 cm.</p><p>How far is it really?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The old map', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How far is it really?', show: Bs('1 cm = 100 m. 6 cm = ' + Q), opts: ['106 m', '600 m', '60 m'], right: 1, n: '600 m',
      why: 'Each cm is 100 m: 6 × 100 = <b>600 m</b>.', pay: '600 m!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 15, max: 2, say: 'Warm-up! Solve the proportion.', show: B('3/4 = n/20'), short: '3/4 = n/20', why: '4 × 5 = 20, so 3 × 5 = <b>15</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 17.5, max: 3, dec: true, say: 'Warm-up! Multiply.', show: B('3.5 × 5 = ' + Q), short: '3.5 × 5', why: '3 × 5 = 15. 0.5 × 5 = 2.5. <b>17.5</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return Bs(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: map to real', run: function (sc) {
    G4.worked(sc, 'A <em>scale</em> turns map cm into real size.', steps(['1 cm = 100 m', '3.5 cm on the map', '3.5 × 100', '= 350 m']),
      ['Each cm on the map is 100 m.', 'Two places are 3.5 cm apart.', 'Take 100 m, 3.5 times.', 'They are 350 m apart.'], 'Map to real: times the scale.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: real to map', run: function (sc) {
    G4.worked(sc, 'Real to map: <em>divide</em>.', steps(['1 cm = 5 km', '40 km apart', '40 ÷ 5 = 8', '8 cm on the map']),
      ['A map of the whole land: 1 cm is 5 km.', 'Two towns are 40 km apart.', 'How many 5s in 40? 8.', 'Draw them 8 cm apart.'], 'Real to map: divide by the scale.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: same shape', run: function (sc) {
    G4.worked(sc, 'Same shape: every side × <em>the same</em>.', [RECTS(2, 3, 3, [2, 3, '', '']), RECTS(2, 3, 3, [2, 3, 6, '']), RECTS(2, 3, 3, [2, 3, 6, 9])],
      ['A small 2 by 3 and a big copy.', '2 × 3 = 6. The scale factor is 3.', 'So 3 × 3 = 9. Every side × 3.'], 'Find the scale factor. Use it on every side.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: the area', run: function (sc) {
    G4.worked(sc, 'The area grows by <em>k × k</em>.', [RECTS(2, 3, 3, [2, 3, 6, 9]), RECTS(2, 3, 3, [2, 3, 6, 9]) + Bs('2 × 3 = 6'), RECTS(2, 3, 3, [2, 3, 6, 9]) + Bs('6 × 9 = 54'), RECTS(2, 3, 3, [2, 3, 6, 9]) + Bs('54 = 6 × 9')],
      ['Every side × 3.', 'The small area is 6.', 'The big area is 54.', '54 is 6 × 9. And 9 is 3 × 3.'], 'Sides × k. Area × k × k.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each cm is the scale.', false]; PV.ask(sc, I.real(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Each cm is 4 km.', true];
    PV.ask(sc, { kind: 'who', say: '1 cm is 4 km. 2.5 cm is?', show: Bs('1 cm = 4 km. 2.5 cm = ' + Q),
      opts: [{ name: 'Avrumi', say: '0.625 km. 2.5 ÷ 4.', pic: PIC.avrumi }, { name: 'Binyamin', say: '6.5 km. 2.5 + 4.', pic: PIC.binyamin }, { name: 'Yehuda', say: '10 km. 2.5 × 4.', pic: PIC.yehuda }], right: 2,
      why: '2.5 × 4 = <b>10 km</b>. Binyamin added. Avrumi divided: that is real to map.', pay: 'Yehuda is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Big side ÷ small side.', true]; PV.ask(sc, I.side(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Both sides grow.', true]; PV.ask(sc, I.area(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five trips on the map: 1 cm = 100 m */
  var TRIPS = [['Pratt Street', 'the Basin', 2.5, 0], ['the Basin', 'Federal Hill Park', 4.5, 1], ['Federal Hill Park', 'the City Dock', 7.5, 0], ['the City Dock', 'Lombard Street', 3.5, 1], ['Lombard Street', 'Pratt Street', 1.5, 0]], ti = 0, tst = 0;
  var cap = function (t) { return t[0].toUpperCase() + t.slice(1); };
  /* trips 2 and 4 go the other way: the real length is known, find it on the map */
  S.push({ id: 'big', sec: 'build', label: 'Map trips', run: function bigRun(sc) {
    var o = TRIPS[ti], m = N(o[2]), r = o[2] * 100, back = o[3], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five trips on the old map. 1 cm is 100 m.'); window.__big = { ask: true }; STAGE.item();
    var story = '<div class="tstory">' + cap(o[0]) + ' to ' + o[1] + ': ' + (back ? r + ' m really. How long on the map?' : m + ' cm on the map. How far really?') + '</div>';
    var right = back ? r + ' ÷ 100' : m + ' × 100', opts = back ? [right, r + ' × 100', r + ' − 100'] : [right, m + ' + 100', m + ' ÷ 100'];
    if (!tst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Trip ' + (ti + 1) + ': which one finds it?', show: story, opts: opts, right: 0, n: right, short: 'trip ' + (ti + 1), why: (back ? 'Real to map: divide by the scale. ' : 'Map to real: times the scale. ') + '<b>' + right + '</b>.' }),
      'learn', function (ok) { if (ok) tst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: back ? o[2] : r, max: 3, dec: !!back, say: 'Trip ' + (ti + 1) + (back ? ': how many cm? Use the dot.' : ': how many meters?'), show: story + Bs(right + ' = ' + Q), short: right, pay: (back ? m + ' cm!' : r + ' m!'), why: right + ' = <b>' + (back ? m + '</b> cm.' : r + '</b> m.') },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Trip ' + (ti + 1), slip: cap(o[0]) + ' to ' + o[1] + ': ' + m + ' cm = ' + r + ' m' }); ti++; tst = 0; if (ti < TRIPS.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', 'Sides × 3, so the area × 3 ?'),
      opts: ['Both sides grow. The area × 9.', 'The area grows × 6.', 'The area stays the same.'], right: 0, n: 'area × 9',
      why: 'A 1 by 1 square becomes 3 by 3: 9 squares, not 3.', pay: 'Area × k × k!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 72, max: 2, say: 'Fix it. What is the big area?', show: RECTS(2, 4, 3, [2, 4, 6, 12]), short: 'fix', why: '2 × 4 = 8. 8 × 9 = <b>72</b>. Check: 6 × 12 = 72.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 0.45, max: 3, dec: true, say: 'How much for one? Use the dot.', show: Bs('8 pens for $3.60'), short: '8 for $3.60', why: '$3.60 ÷ 8 = <b>$0.45</b>.' },
      { kind: 'pad', n: 5, max: 2, neg: true, say: 'Solve. What is n?', show: Bs('4n − 3 = n + 12'), short: '4n − 3 = n + 12', why: 'Take n away: 3n − 3 = 12. 3n = 15. n = <b>5</b>.' },
      { kind: 'pad', n: -9, max: 2, neg: true, say: 'It gets colder. What is it now?', show: B('3 − 12 = ' + Q), short: '3 − 12', why: 'Colder is down: <b>−9</b>.' },
      { kind: 'pad', n: 12, max: 2, say: 'Solve the proportion. What is n?', show: B('2/5 = n/30'), short: '2/5 = n/30', why: '5 × 6 = 30, so 2 × 6 = <b>12</b>.' },
      I.side()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Map to real: <em>times</em> the scale. Area: k × k.', pic: PIC.scene, alt: PIC.alt, title: 'Your map trips', home: 'Draw your room with 1 cm for 50 cm. Measure your bed first.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g7-scale8', skill: 'I can use a scale to find real sizes.', builds: 'Unit rates and proportions', grower: { label: 'Map trips', slots: 40 }, screens: S }); });
})();
