/* v2/app/games/jungle/bank.js: JUNGLE RESCUE's questions (seat G-JUNGLE, 2026-12-24; adventure #2 of GAMES-2-REBUILD.md).
   The jungle valley is a coordinate grid. Every question is a point; his answer is the crossing he flies to (or the radio reply he picks).
   The bank only makes questions and judges answers; the world never judges.
   Ladder (the lessons' own skills, the lessons' own words):
     L1 Flood Rescue  = g4-math/grid5  (MATH.GEO.L05.03): name and plot a point, across first, then up; a walk from a point.
     L2 Supply Run    = g5-math/cgrid6 (MATH.GEO.L06.01): points from a rule (add a / times m); the next camp and a far camp.
     L3 Storm Night   = g6-math/quad7  (MATH.NUM.L07.05): four quadrants; a mirror point across the river (x axis) or the ridge (y axis).
   Every slip the lessons meet head-on is named: 'swap' (up first), 'addtimes' (times done as add), 'sign' (a minus lost), 'axis' (mirrored
   over the wrong line). Every miss line is 10 words or fewer (the game kit's limit). One right answer per item (v2/tests/jungle.js tries every crossing). */
(function () {
  'use strict';
  function rng(seed) { var t = (seed >>> 0) || 1; return function () { t += 0x6D2B79F5; var r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
  var ri = function (R, a, b) { return a + Math.floor(R() * (b - a + 1)); };
  var shuffle = function (R, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var neg = function (n) { return n < 0 ? '\u2212' + (-n) : String(n); };   /* a real minus sign */
  var P = function (x, y) { return '(' + neg(x) + ', ' + neg(y) + ')'; };
  var key = function (x, y) { return x + ',' + y; };

  var LEVELS = [
    { id: 'L1', n: 0, name: 'Flood Rescue', lesson: 'g4-math/grid5', skill: 'MATH.GEO.L05.03', min: 0, max: 10, mood: 'day',
      teach: 'Across first, then up.', can: 'I can find a point: across first, then up.',
      plan: ['rescue', 'rescue', 'rescue', 'flare', 'rescue', 'walk', 'rescue', 'flare', 'walk', 'rescue'], check: ['rescue', 'flare', 'walk', 'rescue'] },
    { id: 'L2', n: 1, name: 'Supply Run', lesson: 'g5-math/cgrid6', skill: 'MATH.GEO.L06.01', min: 0, max: 10, mood: 'gold',
      teach: 'Use the rule to find up. Then drop.', can: 'I can find the next point from a rule.',
      plan: ['rule', 'rule', 'find', 'rescue', 'rule', 'find', 'far', 'rule', 'far', 'find'], check: ['rule', 'far', 'find', 'rescue'] },
    { id: 'L3', n: 2, name: 'Storm Night', lesson: 'g6-math/quad7', skill: 'MATH.NUM.L07.05', min: -5, max: 5, mood: 'storm',
      teach: 'Minus across is left. Minus up is down.', can: 'I can find points in all four parts of the grid.',
      plan: ['rescue4', 'rescue4', 'flare4', 'rescue4', 'mirror', 'rescue4', 'mirror', 'flare4', 'rescue4', 'mirror'], check: ['rescue4', 'mirror', 'flare4', 'rescue4'] }
  ];
  var level = function (id) { return LEVELS.filter(function (l) { return l.id === id; })[0]; };

  /* ---------- making one question ---------- */
  function make(kind, R, L) {
    var a, b, it;
    if (kind === 'rescue' || kind === 'flare') {
      do { a = ri(R, 1, 9); b = ri(R, 1, 9); } while (a === b);
      it = { kind: kind, x: a, y: b, ask: kind === 'rescue' ? 'Lift the family at ' + P(a, b) + '.' : 'A flare! Fly over it. Then radio its point.',
        say: kind === 'rescue' ? 'Lift the family at ' + a + ' ' + b + '.' : 'A flare went up. Fly over it, then radio its point.' };
      if (kind === 'flare') { var off = R() < 0.5 ? [a + (a < 9 ? 1 : -1), b] : [a, b + (b < 9 ? 1 : -1)];
        it.keys = shuffle(R, [key(a, b), key(b, a), key(off[0], off[1])]); }
      return it;
    }
    if (kind === 'walk') {
      var sx, sy, dx, dy;
      do { sx = ri(R, 0, 6); sy = ri(R, 0, 6); dx = ri(R, 1, 4); dy = ri(R, 1, 4); a = sx + dx; b = sy + dy; } while (a === b || a > 10 || b > 10 || dx === dy);
      return { kind: kind, x: a, y: b, from: [sx, sy], dx: dx, dy: dy,
        ask: 'The family left ' + P(sx, sy) + '. They walked ' + dx + ' across, then ' + dy + ' up. Lift them there.',
        say: 'They walked ' + dx + ' across, then ' + dy + ' up.' };
    }
    if (kind === 'rule' || kind === 'far' || kind === 'find') {
      var r, x0, xs, x, tries = 0;
      do { tries++;
        r = R() < 0.5 ? { t: 'add', a: ri(R, 1, 5) } : { t: 'times', a: ri(R, 2, 3) };
        var top = r.t === 'add' ? 10 - r.a : Math.floor(10 / r.a);
        x0 = ri(R, 0, Math.max(0, top - (kind === 'far' ? 4 : kind === 'find' ? 3 : 2)));
        xs = kind === 'find' ? [x0, x0 + 1, x0 + 2] : [x0, x0 + 1];
        x = kind === 'far' ? x0 + ri(R, 3, Math.min(4, top - x0)) : kind === 'find' ? x0 + 3 : x0 + 2;
        a = x; b = f(r, x);
      } while ((a === b || b > 10 || x > top || x - x0 < 2 || x0 + xs.length > top + 1 || (r.t === 'times' && f({ t: 'add', a: r.a }, x) === b) || (kind === 'find' && r.t === 'times' && x0 === 0)) && tries < 200);
      return { kind: kind, x: a, y: b, rule: r, shown: xs.map(function (q) { return [q, f(r, q)]; }),
        ask: kind === 'find' ? 'Find the camps\u2019 rule. Then drop at across ' + a + '.' : 'Camps follow the rule: ' + nm(r) + '. Drop at across ' + a + '.',
        say: kind === 'find' ? 'Look at the camps. Find their rule. Drop at across ' + a + '.' : 'The rule is ' + nm(r) + '. Drop the crate at across ' + a + '.', hidden: kind === 'find' };
    }
    if (kind === 'rescue4' || kind === 'flare4') {
      do { a = ri(R, -5, 5); b = ri(R, -5, 5); } while (!a || !b || (a > 0 && b > 0) || Math.abs(a) === Math.abs(b));
      it = { kind: kind, x: a, y: b, ask: kind === 'rescue4' ? 'Hikers need help at ' + P(a, b) + '.' : 'A flare in the storm! Fly over it. Then radio its point.',
        say: kind === 'rescue4' ? 'Hikers at ' + spoken(a) + ', ' + spoken(b) + '.' : 'A flare went up. Fly over it, then radio its point.' };
      if (kind === 'flare4') it.keys = shuffle(R, [key(a, b), key(-a, b), key(a, -b)]);
      return it;
    }
    if (kind === 'mirror') {
      do { a = ri(R, -5, 5); b = ri(R, -5, 5); } while (!a || !b || Math.abs(a) === Math.abs(b));
      var over = R() < 0.5 ? 'river' : 'ridge';
      return { kind: kind, from: [a, b], over: over, x: over === 'river' ? a : -a, y: over === 'river' ? -b : b,
        ask: 'Their friends wait at the mirror point across the ' + over + '. Start: ' + P(a, b) + '.',
        say: 'Fly to the mirror point across the ' + over + '.' };
    }
    throw new Error('jungle bank: no kind ' + kind);
  }
  function f(r, x) { return r.t === 'add' ? x + r.a : r.a * x; }
  function nm(r) { return r.t === 'add' ? 'up = across + ' + r.a : 'up = ' + r.a + ' \u00d7 across'; }
  /* the mirror move in his numbers, never 'flip up' (REV-G-JUNGLE-2 MUST 2): 'Over the river: across stays 3, up 2 becomes −2.' */
  function flipLine(it) {
    var f = it.from;
    return it.over === 'river' ? 'Over the river: across stays ' + neg(f[0]) + ', up ' + neg(f[1]) + ' becomes ' + neg(-f[1]) + '.'
      : 'Over the ridge: up stays ' + neg(f[1]) + ', across ' + neg(f[0]) + ' becomes ' + neg(-f[0]) + '.';
  }
  function spoken(n) { return n < 0 ? 'minus ' + (-n) : String(n); }

  /* ---------- judging: ans is 'x,y' (a crossing or a radio reply) ---------- */
  function judge(it, ans) {
    var p = String(ans).split(',').map(Number), x = p[0], y = p[1], a = it.x, b = it.y;
    if (x === a && y === b) return { ok: true };
    var v = { ok: false, slip: 'far' };
    if (x === b && y === a) { v.slip = 'swap'; v.why = 'That is ' + P(x, y) + '. Across ' + neg(a) + ' first, then up ' + neg(b) + '.'; return v; }
    if (it.rule && it.rule.t === 'times' && x === a && y === a + it.rule.a) { v.slip = 'addtimes'; v.why = 'Times ' + it.rule.a + ', not add. ' + it.rule.a + ' \u00d7 ' + a + ' = ' + b + '.'; return v; }
    if (it.kind === 'mirror') {
      var wx = -a, wy = -b;   /* flipped over the other line: both signs change from the target (reviewer REV 12-24 MUST 1) */
      if (x === wx && y === wy) { v.slip = 'axis'; v.why = flipLine(it); return v; }
      if (x === it.from[0] && y === it.from[1]) { v.slip = 'start'; v.why = 'That is the start. Fly over the ' + it.over + '.'; return v; }
    }
    if ((x === -a && x !== a && y === b) || (y === -b && y !== b && x === a) || (x === -a && y === -b)) {
      v.slip = 'sign';
      v.why = x !== a ? (a < 0 ? neg(a) + ' across is left of 0.' : neg(a) + ' across is right of 0.') : (b < 0 ? neg(b) + ' up means down, below 0.' : neg(b) + ' up is above 0.');
      return v; }
    if (it.kind === 'walk' && x === it.dx && y === it.dy) { v.slip = 'nostart'; v.why = 'Start at ' + P(it.from[0], it.from[1]) + ', then walk.'; return v; }
    var you = it.keys ? 'That point is' : 'You went';
    if (x !== a && y === b) { v.slip = 'across'; v.why = 'Across is ' + neg(a) + '. ' + you + ' across ' + neg(x) + '.'; return v; }
    if (x === a && y !== b) { v.slip = 'up'; v.why = 'Up is ' + neg(b) + '. ' + you + ' up ' + neg(y) + '.'; return v; }
    v.why = 'Across ' + neg(a) + ' first, then up ' + neg(b) + '.'; return v;
  }

  /* a run: the level's plan, no point twice; a check: fresh points not in the run */
  function run(id, seed, plan) {
    var L = level(id), R = rng(seed || (Date.now() & 0xffffff)), seen = {}, out = [];
    var mi = 0;   /* mirror points take turns: river, ridge, river (both are shown before the check) */
    (plan || L.plan).forEach(function (k) { var it, n = 0; do { it = make(k, R, L); n++; } while ((seen[key(it.x, it.y)] || (k === 'mirror' && it.over !== (mi % 2 ? 'ridge' : 'river'))) && n < 80); if (k === 'mirror') mi++; seen[key(it.x, it.y)] = 1; it.lv = id; out.push(it); });
    return out;
  }
  function check(id, seed, avoid) {
    var L = level(id), R = rng((seed || 7) * 31 + 5), seen = {}, out = [];
    (avoid || []).forEach(function (it) { seen[key(it.x, it.y)] = 1; });
    L.check.forEach(function (k) { var it, n = 0; do { it = make(k, R, L); n++; } while (seen[key(it.x, it.y)] && n < 80); seen[key(it.x, it.y)] = 1; it.lv = id; it.check = true; out.push(it); });
    return out;
  }
  /* the worked move for the model (I do) and the coached step (we do): one line each, plain words */
  function steps(it) {
    var a = it.x, b = it.y;
    if (it.kind === 'walk') return ['Start at ' + P(it.from[0], it.from[1]) + '.', it.dx + ' across makes ' + a + '. ' + it.dy + ' up makes ' + b + '.', 'So fly to ' + P(a, b) + '.'];
    if (it.rule && it.hidden) return ['The camps: ' + it.shown.map(function (p) { return P(p[0], p[1]); }).join(', ') + '.', 'The rule is ' + nm(it.rule) + '.', it.rule.t === 'add' ? a + ' + ' + it.rule.a + ' = ' + b + '. Drop at ' + P(a, b) + '.' : it.rule.a + ' \u00d7 ' + a + ' = ' + b + '. Drop at ' + P(a, b) + '.'];
    if (it.rule) return ['Across is ' + a + '.', it.rule.t === 'add' ? a + ' + ' + it.rule.a + ' = ' + b + '. So up is ' + b + '.' : it.rule.a + ' \u00d7 ' + a + ' = ' + b + '. So up is ' + b + '.', 'Drop at ' + P(a, b) + '.'];
    if (it.kind === 'mirror') return ['Start at ' + P(it.from[0], it.from[1]) + '.', flipLine(it), 'So fly to ' + P(a, b) + '.'];
    return ['Across ' + neg(a) + (a < 0 ? ': left of 0.' : '.'), 'Then up ' + neg(b) + (b < 0 ? ': down, below 0.' : '.'), 'That is ' + P(a, b) + '.'];
  }
  window.JUNGLEBANK = { levels: LEVELS, level: level, make: make, judge: judge, run: run, check: check, steps: steps, flipLine: flipLine, P: P, key: key, rng: rng, nm: nm };
})();
