/* v2/app/g6-math/vol7.js: Level 6 Math, surface area and volume of a box (MATH.GEO.L07.02 on the map; 6.G.A.2, 6.G.A.4, Harcourt ch. 21).
   I can find the surface area and the volume of a box. Builds on g5-math vol6 (volume by cube layers) and g6-math area7 (areas).
   Story: mishloach manos boxes: wrapping paper covers the outside (surface area), the treats fill the inside (volume).
   Model (traditional, RULES 18): the box drawn with its length, width and height; the net: six faces in three matching pairs
   (top and bottom, front and back, two sides), so surface area = 2 × (l × w + l × h + w × h); volume = l × w × h.
   Kinds: pad (surface area, volume, a half in one side, the missing height, a cube), pick (which do you need: surface area,
   volume, or the length around; which sum finds the surface area), who.
   Torah Math: the Aron, 2½ by 1½ by 1½ amos (Shemos 25:10).
   Two-right test (PROMPT-V6 section 4): l, w and h are always three different numbers, so 'a wrong pair' (w × w for w × h) never
   equals the right sum; each need-story is right for one choice only (paper all over, filling inside, a strip around the top edge).
   Mistake met head-on: surface area found as l × w × h. Big moment: five mishloach manos boxes.
   Who's right? turn: Binyamin (ratio7 Avrumi, fdp7 Binyamin, pct7 Dovid, stat7 Tzvi, area7 Yehuda; prob7 Yehuda, quad7 Avrumi). Oops: Tzvi. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/brown-cardboard-box.webp', alt: 'A stack of boxes with lids',
    gift: '/pics/g2m-gift-box-ribbon.webp',
    binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var fx = function (v) { return +v.toFixed(3); };
  var txt = function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" font-size="15" font-weight="800" text-anchor="' + (a || 'middle') + '" fill="#3a2510">' + s + '</text>'; };
  /* three different whole numbers for l, w, h */
  var dims = function (lo, hi) { var l = R(lo, hi), w, h; do { w = R(lo, hi); } while (w === l); do { h = R(lo, hi); } while (h === l || h === w); return [l, w, h]; };
  var sa = function (l, w, h) { return fx(2 * (l * w + l * h + w * h)); };
  /* the box: front face l by h, the depth w drawn slanting back. Labels: l under the front, h at the left, w on the slant. */
  var box = function (l, w, h, u) { u = u || 'in'; var m = Math.max(l + w * 0.5, 1), k = Math.min(200 / m, 120 / (h + w * 0.4)), X = 40, Y = 160, L = l * k, H = h * k, dx = w * k * 0.5, dy = w * k * 0.4;
    var f = 'stroke="#7a4a12" stroke-width="3" stroke-linejoin="round"';
    return '<div style="text-align:center" data-box="' + l + ',' + w + ',' + h + '"><svg width="300" height="190" viewBox="0 0 300 190" role="img" aria-label="a box ' + l + ' long, ' + w + ' wide, ' + h + ' high">' +
      '<polygon points="' + X + ',' + (Y - H) + ' ' + (X + dx) + ',' + (Y - H - dy) + ' ' + (X + L + dx) + ',' + (Y - H - dy) + ' ' + (X + L) + ',' + (Y - H) + '" fill="#f9e3b4" ' + f + '/>' +
      '<polygon points="' + (X + L) + ',' + Y + ' ' + (X + L) + ',' + (Y - H) + ' ' + (X + L + dx) + ',' + (Y - H - dy) + ' ' + (X + L + dx) + ',' + (Y - dy) + '" fill="#e8b96a" ' + f + '/>' +
      '<rect x="' + X + '" y="' + (Y - H) + '" width="' + L + '" height="' + H + '" fill="#f6d79a" ' + f + '/>' +
      txt(X + L / 2, Y + 20, l + ' ' + u) + txt(X - 6, Y - H / 2 + 5, h + ' ' + u, 'end') + txt(X + L + dx / 2 + 8, Y - dy / 2 + 6, w + ' ' + u, 'start') + '</svg></div>'; };
  /* the net: six faces, matching pairs in the same colour (teach only) */
  var net = function (l, w, h) { var k = 13, C = ['#f6d79a', '#bfe3c0', '#c9dcf5'], X = 10, Y = 8, W = w * k, L = l * k, H = h * k;
    var r = function (x, y, a, b, c, s) { return '<rect x="' + x + '" y="' + y + '" width="' + a + '" height="' + b + '" fill="' + c + '" stroke="#7a4a12" stroke-width="2"/>' + (s ? txt(x + a / 2, y + b / 2 + 5, s) : ''); };
    var tw = 2 * W + 2 * L + 20, th = 2 * W + H + 16;
    return '<div style="text-align:center"><svg width="' + Math.min(320, tw) + '" viewBox="0 0 ' + tw + ' ' + th + '" role="img" aria-label="the six faces of the box laid flat">' +
      r(X + W, Y, L, W, C[0], 'top') + r(X, Y + W, W, H, C[2], 'side') + r(X + W, Y + W, L, H, C[1], 'front') + r(X + W + L, Y + W, W, H, C[2], 'side') + r(X + 2 * W + L, Y + W, L, H, C[1], 'back') + r(X + W, Y + W + H, L, W, C[0], 'bottom') + '</svg></div>'; };
  var NEED = ['The surface area', 'The volume', 'The length around'];
  var STORY = [
    ['Wrap the gift box in paper.', 'Paint every side of the crate.', 'Cover the box with felt, all over.', 'Glue paper on all six faces.'],
    ['Fill the box with sugar cubes.', 'Fill the fish tank with water.', 'Pack the crate full of sand.', 'Fill the box with popcorn.'],
    ['Put a ribbon once around the edge of the lid.', 'Glue a gold strip around the top edge.', 'Put tape around the edge of the lid.', 'Run a string once around the top edge.']
  ];
  var bagK = [], kb = function () { if (!bagK.length) bagK = [0, 1, 2].sort(function () { return Math.random() - .5; }); return bagK.pop(); };
  var I = {
    /* surface area of a box */
    sa: function () { var d = dims(2, 9), A = sa(d[0], d[1], d[2]);
      return { kind: 'pad', n: A, max: 3, say: 'Surface area in square inches?', show: box(d[0], d[1], d[2]), short: 'SA ' + d.join(' by '),
        why: d[0] + ' × ' + d[1] + ' = ' + d[0] * d[1] + ', ' + d[0] + ' × ' + d[2] + ' = ' + d[0] * d[2] + ', ' + d[1] + ' × ' + d[2] + ' = ' + d[1] * d[2] + '. Each twice: 2 × ' + (d[0] * d[1] + d[0] * d[2] + d[1] * d[2]) + ' = <b>' + A + '</b>.' }; },
    /* volume of a box */
    vol: function () { var d = dims(2, 9), V = d[0] * d[1] * d[2];
      return { kind: 'pad', n: V, max: 3, say: 'Volume in cubic inches?', show: box(d[0], d[1], d[2]), short: 'V ' + d.join(' by '),
        why: d[0] + ' × ' + d[1] + ' × ' + d[2] + ' = <b>' + V + '</b>.' }; },
    /* a half in one side: volume */
    half: function () { var d = dims(2, 8), l = d[0] + 0.5, V = fx(l * d[1] * d[2]);
      return { kind: 'pad', n: V, max: 4, dec: V % 1 !== 0, say: 'Volume in cubic inches?', show: box(l, d[1], d[2]), short: 'V ' + l + ' by ' + d[1] + ' by ' + d[2],
        why: l + ' × ' + d[1] + ' = ' + fx(l * d[1]) + '. ' + fx(l * d[1]) + ' × ' + d[2] + ' = <b>' + V + '</b>.' }; },
    /* the missing height from the volume */
    miss: function () { var d = dims(2, 9), V = d[0] * d[1] * d[2];
      return { kind: 'pad', n: d[2], max: 2, say: 'How high is the box?', show: tell('A box is ' + d[0] + ' in long and ' + d[1] + ' in wide. Its volume is ' + V + ' cubic inches.'), short: 'height from ' + V,
        why: d[0] + ' × ' + d[1] + ' = ' + d[0] * d[1] + '. ' + V + ' ÷ ' + d[0] * d[1] + ' = <b>' + d[2] + '</b> in.' }; },
    /* a cube: six faces the same */
    cube: function () { var s = R(2, 9), w = R(0, 1);
      return w ? { kind: 'pad', n: 6 * s * s, max: 3, say: 'Surface area in square inches?', show: box(s, s, s), short: 'cube SA ' + s, why: 'Six faces, each ' + s + ' × ' + s + ' = ' + s * s + '. 6 × ' + s * s + ' = <b>' + 6 * s * s + '</b>.' }
        : { kind: 'pad', n: s * s * s, max: 3, say: 'Volume in cubic inches?', show: box(s, s, s), short: 'cube V ' + s, why: s + ' × ' + s + ' × ' + s + ' = <b>' + s * s * s + '</b>.' }; },
    /* which do you need? */
    need: function () { var k = kb(), s = PV.pick(STORY[k]);
      return { kind: 'pick', say: 'Which do you need to find?', show: tell(s), opts: NEED.slice(), right: k, n: NEED[k], short: 'need: ' + s,
        why: ['Paper on the outside of every face: <b>the surface area</b>.', 'What fills the inside: <b>the volume</b>.', 'Only the edge, around the top: <b>the length around</b>.'][k] }; },
    /* which sum finds the surface area? */
    which: function () { var d = dims(2, 9), l = d[0], w = d[1], h = d[2];
      return G4.shuf({ kind: 'pick', say: 'Which one finds the surface area?', show: box(l, w, h), opts: ['2 × (' + l + ' × ' + w + ' + ' + l + ' × ' + h + ' + ' + w + ' × ' + h + ')', '2 × (' + l + ' × ' + w + ' + ' + l + ' × ' + h + ' + ' + w + ' × ' + w + ')', l + ' × ' + w + ' × ' + h],
        right: 0, n: 'all three pairs', short: 'which SA ' + d.join(' by '),
        why: 'Three pairs of faces: ' + l + ' by ' + w + ', ' + l + ' by ' + h + ', ' + w + ' by ' + h + '. Each twice: <b>2 × (' + l + ' × ' + w + ' + ' + l + ' × ' + h + ' + ' + w + ' × ' + h + ')</b>.' }); },
    /* Torah Math: the Aron */
    aron: function () { return R(0, 1) ? { kind: 'pad', n: 5.625, max: 4, dec: true, say: 'Volume in cubic amos?', show: tell('The Aron was 2½ amos long, 1½ wide and 1½ high.'), short: 'Aron V', why: '2.5 × 1.5 = 3.75. 3.75 × 1.5 = <b>5.625</b>.' }
      : { kind: 'pad', n: 19.5, max: 3, dec: true, say: 'Surface area in square amos?', show: tell('The Aron was 2½ amos long, 1½ wide and 1½ high.'), short: 'Aron SA', why: '2.5 × 1.5 = 3.75, 2.5 × 1.5 = 3.75, 1.5 × 1.5 = 2.25. 2 × 9.75 = <b>19.5</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: inside or outside?', n: 6, gen: function (k) { return [I.vol, I.need, I.sa, I.which, I.vol, I.need][k](); } },
    { name: 'Level 2: surface area', n: 6, gen: function (k) { return [I.sa, I.cube, I.need, I.sa, I.which, I.vol][k](); } },
    { name: 'Level 3: halves and missing sides', n: 6, gen: function (k) { return [I.half, I.miss, I.aron, I.sa, I.half, I.miss][k](); } }
  ];
  var checkSet = function () { return [I.vol(), I.sa(), I.need(), I.half(), I.miss(), I.cube()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Mishloach manos', run: function (sc) {
    PV.show(sc, STAGE.say('Mishloach manos <em>boxes</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>We pack boxes for mishloach manos.</p><p>Paper goes on the outside.</p><p>Treats fill the inside.</p><p>How much of each?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Mishloach manos', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How many 1-inch cubes fill it?', show: box(4, 3, 2), opts: ['9', '24', '52'], right: 1, n: '24',
      why: '4 × 3 = 12 in one layer. 2 layers: <b>24</b>.', pay: '24 cubes!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 35, max: 2, say: 'Warm-up! Area of a 5 by 7 rectangle?', show: B('5 × 7 = ' + Q), short: '5 × 7', why: '5 × 7 = <b>35</b> square inches.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 60, max: 2, say: 'Warm-up! Cubes in the box?', show: tell('A box holds 3 layers. Each layer is 5 by 4 cubes.'), short: '5 × 4 × 3', why: '5 × 4 = 20 in a layer. 20 × 3 = <b>60</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: volume', run: function (sc) {
    G4.worked(sc, 'Volume: what <em>fills</em> it.', [box(5, 3, 4), B('5 × 3 = 15 in a layer'), B('15 × 4 = 60')],
      ['Length 5, width 3, height 4.', 'One layer on the bottom: 15 cubes.', '4 layers: 60 cubic inches.'], 'Volume = length × width × height.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the six faces', run: function (sc) {
    G4.worked(sc, 'Open the box <em>flat</em>.', [box(5, 3, 4), net(5, 3, 4), net(5, 3, 4)],
      ['A box has six faces.', 'Lay them flat: top and bottom, front and back, two sides.', 'They come in three matching pairs.'], 'Six faces, three pairs.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: surface area', run: function (sc) {
    G4.worked(sc, 'Surface area: what <em>covers</em> it.', [net(5, 3, 4), B('5 × 3 = 15 · 5 × 4 = 20 · 3 × 4 = 12'), B('15 + 20 + 12 = 47'), B('2 × 47 = 94')],
      ['Top, front and side: one of each pair.', 'Their areas: 15, 20 and 12.', 'Add them: 47.', 'Each pair has two faces: 94 square inches.'], 'Surface area = 2 × (l × w + l × h + w × h).');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: which one?', run: function (sc) {
    G4.worked(sc, 'Outside or <em>inside</em>?', [tell('Wrap it in paper.'), tell('Fill it with treats.'), tell('A ribbon around the lid\'s edge.')],
      ['Paper covers the outside: surface area, square inches.', 'Treats fill the inside: volume, cubic inches.', 'A ribbon goes only around: the length around.'], 'Ask: cover it, fill it, or go around it?');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Length × width × height.', false];
    PV.ask(sc, { kind: 'pad', n: 84, max: 3, say: 'Volume in cubic inches?', show: box(7, 2, 6), short: 'V 7 by 2 by 6', why: '7 × 2 = 14. 14 × 6 = <b>84</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which faces are the same?', true];
    PV.ask(sc, { kind: 'who', say: 'Surface area of this box? Who\'s right?', show: box(6, 2, 3),
      opts: [{ name: 'Yehuda', say: '6 × 2 × 3 = 36. I multiplied the sides.', pic: PIC.yehuda }, { name: 'Binyamin', say: '12 + 18 + 6 = 36. Twice: 72. Each face has a twin.', pic: PIC.binyamin }, { name: 'Avrumi', say: '12 + 18 + 6 = 36. I added one of each face.', pic: PIC.avrumi }], right: 1,
      why: '6 × 2 = 12, 6 × 3 = 18, 2 × 3 = 6. Each face has a twin: 2 × 36 = <b>72</b>. Yehuda found the volume. Avrumi forgot the twins.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Cover it, fill it, or go around?', true]; PV.ask(sc, I.need(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Three pairs, each twice.', true]; PV.ask(sc, I.sa(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five mishloach manos boxes */
  var MY = [
    { kind: 'pad', n: 94, max: 3, say: 'Box 1: paper to wrap it?', show: box(5, 3, 4), short: 'box 1 paper', who: 'Box 1 paper', why: '2 × (15 + 20 + 12) = <b>94</b> square inches.', pay: '94!' },
    { kind: 'pad', n: 60, max: 3, say: 'Box 1: treats to fill it?', show: box(5, 3, 4), short: 'box 1 treats', who: 'Box 1 treats', why: '5 × 3 × 4 = <b>60</b> cubic inches.', pay: '60!' },
    { kind: 'pad', n: 150, max: 3, say: 'Box 2, a cube: paper to wrap it?', show: box(5, 5, 5), short: 'box 2 paper', who: 'Box 2 paper', why: 'Six faces of 25: <b>150</b> square inches.', pay: '150!' },
    { kind: 'pad', n: 45, max: 3, dec: false, say: 'Box 3: treats to fill it?', show: box(4.5, 2, 5), short: 'box 3 treats', who: 'Box 3 treats', why: '4.5 × 2 = 9. 9 × 5 = <b>45</b> cubic inches.', pay: '45!' },
    { kind: 'pad', n: 3, max: 2, say: 'Box 4 holds 72 cubic inches. How high?', show: tell('Box 4 is 6 in long and 4 in wide.'), short: 'box 4 height', who: 'Box 4 height', why: '6 × 4 = 24. 72 ÷ 24 = <b>3</b> in.', pay: '3 inches!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five boxes', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.gift, 'A wrapped box tied with a ribbon', 'Pack and wrap the boxes.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, Object.assign({}, MY[mi]), 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: MY[mi].who, slip: String(MY[mi].n) }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Paper to wrap it. What went wrong?', show: box(2, 3, 4) + G4.oopsShow(PIC.tzvi, 'Tzvi', '2 × 3 × 4 = 24 ?'),
      opts: ['He found the volume. Add the six faces.', 'He must add the sides: 2 + 3 + 4 = 9.', 'Nothing. 24 square inches is the right answer.'], right: 0, n: 'volume, not surface area',
      why: '2 × 3 × 4 is what fills it. Paper covers six faces.', pay: 'Cover means faces!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 52, max: 2, say: 'Fix it. Surface area?', show: box(2, 3, 4), short: 'fix', why: '6 + 8 + 12 = 26. 2 × 26 = <b>52</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.vol(),   /* today's skill in the mixed review (MISTAKES 7), first here: the check also opens with vol (MISTAKES 3f) */
      { kind: 'pad', n: 24, max: 2, say: 'Area of the triangle in square inches?', show: tell('A triangle has a base of 8 in and a height of 6 in.'), short: 'triangle 8, 6', why: '8 × 6 ÷ 2 = <b>24</b>.' },
      { kind: 'pad', n: 8, max: 2, say: 'What is the mean?', show: tell('Pages read: 6, 9, 7, 10, 8.'), short: 'mean', why: '6 + 9 + 7 + 10 + 8 = 40. 40 ÷ 5 = <b>8</b>.' },
      { kind: 'pad', n: 12, max: 2, say: 'Find 20% of 60.', show: B('20% of 60 = ' + Q), short: '20% of 60', why: '10% is 6. 20% is <b>12</b>.' },
      { kind: 'pad', n: 15, max: 2, say: 'Fill in the ratio.', show: B('2 : 3 = 10 : ' + Q), short: '2:3 = 10:?', why: '2 × 5 = 10, so 3 × 5 = <b>15</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Cover it: <em>surface area</em>. Fill it: <em>volume</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your mishloach manos boxes', home: 'Measure a cereal box. Find its volume and its surface area.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-vol7', skill: 'I can find the surface area and the volume of a box.', builds: 'Level 5: volume of a box by cube layers', grower: { label: 'Boxes packed', slots: 40 }, screens: S }); });
})();
