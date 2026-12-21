/* v2/app/g2-math/geo1.js: Grade 2 Math, shapes by sides and corners (from 1.0 MATH.GEO Grade 2; game Market Street m2-shapes, MKT.GEO.L03).
   I can name shapes by sides and corners. Builds on Grade 1 shapes (triangle, square, rectangle).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; Market Street (the sign-maker) does the practice.
   The world of the unit: Market Street (mkt2.js), the sign-maker. Each shape is a wooden sign cut from the wood board picture (mkt-sign-wood),
   big on the scene (in the card on a phone). He acts on the sign:
     count the sides: tap each side, it gets a number (M2.scount);
     count the corners: tap each corner (sides and corners are the same number);
     name it: 3 triangle, 4 quadrilateral (a square, a rectangle and an uneven one too), 5 pentagon, 6 hexagon; make a sign with + 1 corner (M2.smake); find the sign (M2.sfind).
   The mistake taught head-on (check): an uneven sign with 4 sides is still a quadrilateral.
   Teach it again another way (L.reteach): lay the sides out as sticks and count them.
   Game half: Market Street (MKT.GEO.L03, level m2-shapes). Old version (sukkah decorations, mixed review) replaced 2026-12-21. */
(function () {
  var R = PV.rnd, SH = M2.SH, KS = ['tri', 'sq', 'rect', 'quad', 'pent', 'hex'];
  var any = function () { return M2.shp(KS[R(0, 5)]); };
  var I = {
    sides: function () { var s = any(); return M2.scount({ shape: s, what: 'side', short: 'sides ' + s.k + s.pts[0][0] }); },
    corners: function () { var s = any(); return M2.scount({ shape: s, what: 'corner', short: 'corners ' + s.k + s.pts[0][0] }); },
    name: function () { var s = any(); return M2.scount({ shape: s, what: 'side', name: true, short: 'name ' + s.k + s.pts[0][0] }); },
    namec: function () { var s = any(); return M2.scount({ shape: s, what: 'corner', name: true, short: 'namec ' + s.k + s.pts[0][0] }); },
    find: function (w) { var n = R(3, 6); return M2.sfind({ n: n, what: w, short: 'find ' + n + w }); },
    make: function () { var n = R(4, 6); return M2.smake({ n: n, short: 'make ' + n }); },
    /* the usual mistake: an uneven sign with 4 sides is not called a quadrilateral */
    oops: function () { var v = R(0, 2), k = ['quad', 'rect', 'sq'][v], s = M2.shp(k), nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)], what = ['', 'It is a rectangle', 'It is a square'][v];
      var right = v ? '4 sides. A ' + (v === 1 ? 'rectangle' : 'square') + ' is a quadrilateral too.' : 'It has 4 sides. It is a quadrilateral.';
      return { kind: 'pick', say: (v ? nm + ': "' + what + '. Not a quadrilateral."' : nm + ': "Not a quadrilateral."') + ' What went wrong?', keepDraw: function () { M2.signs({ signs: [{ pts: s.pts, sides: [0, 1, 2, 3] }] }); },
        opts: [right, 'Count again: 5 sides. It is a pentagon.', 'Its sides are not the same. It has no name.'], right: 0, n: k, short: 'oops ' + k + s.pts[0][0],
        why: '4 sides: a <b>quadrilateral</b>' + (v ? '. A ' + (v === 1 ? 'rectangle' : 'square') + ' is one too.' : ', even when the sides are not the same.') }; }
  };
  var LEVELS = [
    { name: 'Sides', n: 2, gen: function (k) { return k ? I.find('side') : I.sides(); } },
    { name: 'Corners', n: 2, gen: function (k) { return k ? I.find('corner') : I.corners(); } },
    { name: 'Name it', n: 2, gen: function (k) { return k ? I.make() : I.name(); } }
  ];
  var prev1 = null;   /* a new check never starts with the question the last one started with */
  var checkSet = function () { var set, t = 0, ks; do { set = [I.sides(), I.namec(), I.oops(), I.find('side'), I.make(), I.name()];
      ks = set.map(function (x) { return x.short; }); } while (++t < 60 && (ks.some(function (x, i) { return ks.indexOf(x) !== i; }) || set[0].short === prev1)); prev1 = set[0].short; return set; };
  var S = [], box = { stars: 1 }, PEN = M2.shp('pent');
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: name shapes by sides and corners.') + '<p class="hline">The sign-maker cuts signs in shapes.</p>'); M2.signs({ signs: [M2.shp('tri'), M2.shp('rect'), M2.shp('hex')] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var q = M2.shp('sq');
    PV.ask(sc, { kind: 'pad', n: 4, max: 1, say: 'Warm-up. A square. How many corners?', short: 'wu', keepDraw: function () { M2.signs({ signs: [{ pts: q.pts }] }); }, why: 'A square has <b>4</b> corners.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) { var p = PEN.pts;
    M2.demo(sc, 'Watch me count <em>sides</em>.', [{ signs: { signs: [{ pts: p }] }, line: 'A side is a straight edge.' }, { signs: { signs: [{ pts: p, sides: [0, 1] }] }, line: 'Tap each side: 1, 2.' },
      { signs: { signs: [{ pts: p, sides: [0, 1, 2, 3, 4] }] }, line: 'Then 3, 4, 5. That is all.' }, { signs: { signs: [{ pts: p, sides: [0, 1, 2, 3, 4] }] }, line: 'It has <b>5 sides</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap each side once. Count them.', false];
    PV.ask(sc, M2.scount({ shape: M2.shp('hex'), what: 'side', short: 'we1', why: '<b>6 sides</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) { var p = PEN.pts;
    M2.demo(sc, 'Watch me count <em>corners</em>.', [{ signs: { signs: [{ pts: p }] }, line: 'A corner is where two sides meet.' }, { signs: { signs: [{ pts: p, corners: [0, 1, 2] }] }, line: 'Tap each corner: 1, 2, 3.' },
      { signs: { signs: [{ pts: p, corners: [0, 1, 2, 3, 4] }] }, line: '4, 5. It has <b>5 corners</b>.' }, { signs: { signs: [{ pts: p, corners: [0, 1, 2, 3, 4], sides: [0, 1, 2, 3, 4] }] }, line: '5 sides, 5 corners. They match.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap where two sides meet.', false];
    PV.ask(sc, M2.scount({ shape: M2.shp('quad'), what: 'corner', short: 'we2', why: '<b>4 corners</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) {
    M2.demo(sc, 'Watch me <em>name</em> them.', [{ signs: { signs: [M2.shp('tri')] }, line: '3 sides: a <b>triangle</b>.' },
      { signs: { signs: [M2.shp('sq'), M2.shp('rect'), M2.shp('quad')] }, line: '4 sides: a <b>quadrilateral</b>. All three!' },
      { signs: { signs: [M2.shp('pent')] }, line: '5 sides: a <b>pentagon</b>.' }, { signs: { signs: [M2.shp('hex')] }, line: '6 sides: a <b>hexagon</b>.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A pentagon has 5 corners.', false];
    PV.ask(sc, M2.smake({ n: 5, short: 'we3' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can name shapes by <em>sides and corners</em>!', pic: M2.END.pic, alt: M2.END.alt, title: 'Market Street', home: 'Find a shape at home. Count its sides.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, M2): lay the sides out as sticks and count them. */
  var reteach = function (sc, back) { var s = any();
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: sticks!') + '<p class="hline">Each side is one stick.</p>'); M2.signs({ signs: [{ pts: s.pts, sides: s.pts.map(function (p, i) { return i; }) }] });
    PV.next('Show me', function () { PV.nextHint = ['Count the sticks.', false];
      PV.ask(sc, { kind: 'pad', n: s.n, max: 1, say: 'How many sticks? That many sides.', short: 'sticks ' + s.k, keepDraw: function () { M2.signs({ signs: [{ pts: s.pts }], sticks: true }); },
        why: '<b>' + s.n + '</b> sticks: ' + s.n + ' sides, a ' + SH[s.n] + '.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M2.SCENE, reteach: reteach, grower: { label: 'Signs', slots: 20 }, id: 'g2-geo1', game: { game: 'market', skill: 'MKT.GEO.L03' },
    skill: 'I can name shapes by sides and corners.', builds: 'Grade 1 shapes: triangle, square, rectangle', screens: S }); });
})();
