/* v2/app/games/kingdom/bank.js: KINGDOM DEFENSE, the math (seat ADV-KINGDOM, 2026-12-25; GAMES-2-REBUILD.md adventure #19:
   "Construction/strategy: defend community from storms/floods and fantastical obstacles by calculating repairs; no weapon-specific features").
   Grade 3 area and perimeter (g3-math/meas3a "I can find the area: rows times mats in a row", g3-math/per3 perimeter). One foot = one square of the
   village grid. Three repair jobs, each a different move:
     ROOF  (area)       the shed has no roof. He loads the boards (one board = 1 square foot), then lays them row by row. Too few: a hole. Too many: a pile.
     WALL  (perimeter)  the garden needs sandbags all the way round (one bag = 1 foot of edge). He loads the bags, then drives the cart round the edge.
     GATE  (a missing side) the floodgate takes a wall of square boards, so many high. He stretches the plank to the width, and the boards stack on it.
   Three nights, harder each night (Night 1 small and with the squares marked on the edges; Night 2 bigger, only two sides marked; Night 3 L-shapes
   and bigger numbers). Each night has two waves of three jobs (one of each); the storm tests the three jobs after each wave.
   Every job: its answer, the slips a boy really makes (each named in 10 words or fewer), the How to do it steps (each step true, checked by
   v2/tests/kingdom.js). Nothing here pays: the game calls STAGE.right / STAGE.wrong and the server sets every amount. */
(function () {
  'use strict';
  var rnd = Math.random;
  function seed(s) { var x = (s >>> 0) || 1; rnd = function () { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; }; }
  function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }

  var NIGHTS = [
    { id: 1, name: 'Night 1 · Grey Clouds', goal: 'Fix three places before the rain.', rain: 0.35 },
    { id: 2, name: 'Night 2 · The Wind', goal: 'Only two sides are marked now. Opposite sides match.', rain: 0.65 },
    { id: 3, name: 'Night 3 · The Big Storm', goal: 'Some shapes have a corner cut out. Split them.', rain: 1 }
  ];

  /* ---------- ROOF: area ---------- */
  function roof(night, model) {
    var R, C, cut = null;
    if (night === 1) { R = ri(2, 4); C = ri(3, 5); if (R === C) C++; }
    else if (night === 2) { R = ri(3, 7); C = ri(4, 9); if (R === C) C = C < 9 ? C + 1 : C - 1; }
    else { R = ri(4, 7); C = ri(5, 9); cut = { r: ri(1, R - 2), c: ri(2, C - 2) }; }   /* the corner cut out of the top right */
    var ans = R * C - (cut ? cut.r * cut.c : 0), j = { kind: 'roof', night: night, R: R, C: C, cut: cut, ans: ans, model: !!model, marks: night === 1 };
    if (!cut) {
      j.ask = 'The roof is ' + R + ' rows. Each row is ' + C + ' boards. How many boards?';
      j.say = R + ' rows of ' + C + ' boards. How many boards do you load?';
      j.how = ['Each row has ' + C + ' boards.', 'There are ' + R + ' rows.', R + ' × ' + C + ' = ' + ans + '.', 'Load ' + ans + ' boards.'];
      j.slips = [{ v: R + C, why: 'You added. ' + R + ' rows of ' + C + ' is times.' },
        { v: 2 * R + 2 * C, why: 'That is the edge. The roof is inside.' },
        { v: (R - 1) * C, why: 'One row short. Count all ' + R + ' rows.' },
        { v: (R + 1) * C, why: 'One row too many. There are ' + R + ' rows.' }];
      j.check = [[R + ' × ' + C, ans]];
    } else {
      var A = R * C, B = cut.r * cut.c, top = R - cut.r;   /* split: the bottom box (all C wide, R - r rows) and the left box (C - c wide, r rows) */
      var bot = top * C, left = cut.r * (C - cut.c);
      j.ask = 'A corner is cut out. Split the roof into two boxes.';
      j.say = 'Split the roof into two boxes. Add the two areas.';
      j.how = ['Bottom box: ' + top + ' rows of ' + C + '. ' + top + ' × ' + C + ' = ' + bot + '.', 'Top box: ' + cut.r + ' rows of ' + (C - cut.c) + '. ' + cut.r + ' × ' + (C - cut.c) + ' = ' + left + '.',
        bot + ' + ' + left + ' = ' + ans + '.', 'Load ' + ans + ' boards.'];
      j.slips = [{ v: A, why: 'That fills the cut-out corner too. Split it.' },
        { v: bot, why: 'That is one box. Add the other box.' },
        { v: left, why: 'That is one box. Add the other box.' },
        { v: A + B, why: 'Take the corner away, do not add it.' }];
      j.check = [[top + ' × ' + C, bot], [cut.r + ' × ' + (C - cut.c), left], [bot + ' + ' + left, ans]];
    }
    return j;
  }

  /* ---------- WALL: perimeter ---------- */
  function wall(night, model) {
    var L, W, shape = null, j;
    if (night === 1) { L = ri(3, 6); W = ri(2, 4); if (L === W) L++; }
    else if (night === 2) { L = ri(5, 9); W = ri(3, 7); if (L === W) L++; }
    else { L = ri(6, 9); W = ri(4, 7); if (L === W) L++; if (rnd() < 0.5) shape = { r: ri(1, W - 2), c: ri(2, L - 3) }; }   /* an L-shaped garden: a corner cut out */
    var ans = 2 * L + 2 * W;   /* an L cut out of a rectangle keeps the same perimeter (each cut edge moves inward, same length) */
    j = { kind: 'wall', night: night, L: L, W: W, cut: shape, ans: ans, model: !!model, marks: night === 1 };
    if (!shape) {
      j.labels = night === 2 || night === 3 ? 'two' : 'all';
      j.ask = night === 1 ? 'Sandbags all the way round. One bag for each foot.' : 'Only two sides are marked. Opposite sides match.';
      j.say = 'One bag for each foot of the edge. How many bags?';
      j.how = j.labels === 'all' ? ['Go round the edge: ' + L + ' + ' + W + ' + ' + L + ' + ' + W + '.', L + ' + ' + W + ' = ' + (L + W) + '.', (L + W) + ' + ' + (L + W) + ' = ' + ans + '.', 'Load ' + ans + ' bags.']
        : ['The side across is also ' + L + '. The other is ' + W + '.', L + ' + ' + W + ' + ' + L + ' + ' + W + '.', (L + W) + ' + ' + (L + W) + ' = ' + ans + '.', 'Load ' + ans + ' bags.'];
      j.slips = [{ v: L * W, why: 'That is the inside. Bags go round the edge.' },
        { v: L + W, why: 'Only two sides. The bags go all four.' },
        { v: 2 * L + W, why: 'You missed one side. Count all four.' },
        { v: L + 2 * W, why: 'You missed one side. Count all four.' }];
      j.check = [[L + ' + ' + W, L + W], [(L + W) + ' + ' + (L + W), ans]];
    } else {
      var s = [L, W - shape.r, shape.c, shape.r, L - shape.c, W];   /* the six sides, going round: bottom, right (low part), step in, step up, top, left */
      j.sides = s; j.labels = 'six';
      j.ask = 'A corner is cut out. Add all six sides.';
      j.say = 'Go all the way round. Add all six sides.';
      var a1 = s[0] + s[1], a2 = a1 + s[2], a3 = a2 + s[3], a4 = a3 + s[4];
      j.how = ['Six sides: ' + s.join(' + ') + '.', s[0] + ' + ' + s[1] + ' = ' + a1 + '. ' + a1 + ' + ' + s[2] + ' = ' + a2 + '.', a2 + ' + ' + s[3] + ' = ' + a3 + '. ' + a3 + ' + ' + s[4] + ' = ' + a4 + '.',
        a4 + ' + ' + s[5] + ' = ' + ans + '. Load ' + ans + ' bags.'];
      j.slips = [{ v: L * W - shape.r * shape.c, why: 'That is the inside. Bags go round the edge.' },
        { v: ans - s[2] - s[3], why: 'You missed the two short sides by the corner.' },
        { v: ans - s[5], why: 'You missed one side. Count all six.' },
        { v: L + W, why: 'Only two sides. Go all the way round.' }];
      j.check = [[s[0] + ' + ' + s[1], a1], [a1 + ' + ' + s[2], a2], [a2 + ' + ' + s[3], a3], [a3 + ' + ' + s[4], a4], [a4 + ' + ' + s[5], ans]];
    }
    return j;
  }

  /* ---------- GATE: the missing side ---------- */
  function gate(night, model) {
    var H, Wd;
    if (night === 1) { H = ri(2, 4); Wd = ri(2, 5); }
    else if (night === 2) { H = ri(3, 6); Wd = ri(3, 8); }
    else { H = ri(4, 9); Wd = ri(4, 9); }
    if (H === Wd) Wd = Wd < 8 ? Wd + 1 : Wd - 1;
    var A = H * Wd, j = { kind: 'gate', night: night, H: H, A: A, ans: Wd, model: !!model };
    j.ask = A + ' boards fill the gate. They stack ' + H + ' high. How wide?';
    j.say = A + ' square boards, ' + H + ' rows high. How wide is the gate?';
    j.how = ['The boards make ' + H + ' rows.', 'What times ' + H + ' makes ' + A + '?', H + ' × ' + Wd + ' = ' + A + '.', 'Stretch the plank to ' + Wd + ' feet.'];
    j.slips = [{ v: A - H, why: 'You took away. Think: ' + H + ' times what is ' + A + '?' },
      { v: Wd + 1, why: H + ' rows of ' + (Wd + 1) + ' is ' + H * (Wd + 1) + '. Too many.' },
      { v: Wd - 1, why: H + ' rows of ' + (Wd - 1) + ' is ' + H * (Wd - 1) + '. Too few.' },
      { v: H, why: 'That is how high. You need how wide.' }];
    j.check = [[H + ' × ' + Wd, A]];
    return j;
  }

  var MAKE = { roof: roof, wall: wall, gate: gate };
  /* one night: two waves of three jobs (roof, wall, gate in a shuffled order of sites); on Night 1 the first job of each kind is "Watch me" */
  function night(n, s) {
    if (s != null) seed(s);
    var waves = [], seen = {};
    for (var w = 0; w < 2; w++) {
      var jobs = ['roof', 'wall', 'gate'].map(function (k) {
        var j, tries = 0; do { j = MAKE[k](n, n === 1 && w === 0); tries++; } while (tries < 40 && seen[k + ':' + j.ans + ':' + (j.R || j.L || j.H)]);
        seen[k + ':' + j.ans + ':' + (j.R || j.L || j.H)] = 1; return j; });
      jobs.forEach(function (j) { j.slips = j.slips.filter(function (s, i, a) { return s.v > 0 && s.v !== j.ans && a.findIndex(function (t) { return t.v === s.v; }) === i; }); });
      waves.push(jobs);
    }
    return { night: NIGHTS[n - 1], waves: waves };
  }
  /* what slipped: his number against the job's named slips; else a plain line with the true sum */
  function why(j, v) {
    for (var i = 0; i < j.slips.length; i++) if (j.slips[i].v === v) return j.slips[i].why;
    if (j.kind === 'roof') return j.cut ? 'Not ' + v + '. Split the roof into two boxes.' : 'Not ' + v + '. ' + j.R + ' rows of ' + j.C + ' boards.';
    if (j.kind === 'wall') return 'Not ' + v + '. Add every side of the edge.';
    return 'Not ' + v + '. ' + j.H + ' times what makes ' + j.A + '?';
  }
  window.KINGDOMBANK = { NIGHTS: NIGHTS, night: night, why: why, make: MAKE, seed: seed };
})();
