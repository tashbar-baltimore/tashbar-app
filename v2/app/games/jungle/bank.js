/* v2/app/games/jungle/bank.js: JUNGLE RESCUE's questions (seat G-JUNGLE, 2026-12-24; adventure #2 of GAMES-2-REBUILD.md).
   The jungle valley is a coordinate grid. Every question is a point; his answer is the crossing he flies to (or the radio reply he picks).
   The bank only makes questions and judges answers; the world never judges.
   Ladder (the lessons' own skills, the lessons' own words):
     L1 Flood Rescue  = g4-math/grid5  (MATH.GEO.L05.03): name and plot a point, across first, then up; a walk from a point;
                        the 4th corner of a rectangle (the lesson's own 'corner' kind): the RAFT mission (G-JUNGLE-2, 2026-12-25).
     L2 Supply Run    = g5-math/cgrid6 (MATH.GEO.L06.01): points from a rule (add a / times m); the next camp and a far camp.
     L3 Storm Night   = g6-math/quad7  (MATH.NUM.L07.05): four quadrants; a mirror point across the river (x axis) or the ridge (y axis);
                        the distance between two points on one line, across 0 (add) or not (take away) (the lesson's own 'dist'):
                        the ZIP LINE mission (G-JUNGLE-2): his answer is the cable's length, and the cable shows it (short, sagging, taut).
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
      plan: ['rescue', 'rescue', 'raft', 'flare', 'rescue', 'walk', 'raft', 'flare', 'walk', 'rescue'], check: ['rescue', 'raft', 'flare', 'walk'] },
    { id: 'L2', n: 1, name: 'Supply Run', lesson: 'g5-math/cgrid6', skill: 'MATH.GEO.L06.01', min: 0, max: 10, mood: 'gold',
      teach: 'Use the rule to find up. Then drop.', can: 'I can find the next point from a rule.',
      plan: ['rule', 'rule', 'find', 'rescue', 'rule', 'find', 'far', 'rule', 'far', 'find'], check: ['rule', 'far', 'find', 'rescue'] },
    { id: 'L3', n: 2, name: 'Storm Night', lesson: 'g6-math/quad7', skill: 'MATH.NUM.L07.05', min: -5, max: 5, mood: 'storm',
      teach: 'Minus across is left. Minus up is down.', can: 'I can find points in all four parts of the grid.',
      plan: ['rescue4', 'rescue4', 'flare4', 'zip', 'mirror', 'rescue4', 'mirror', 'zip', 'rescue4', 'mirror'], check: ['rescue4', 'mirror', 'zip', 'flare4'] }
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
    if (kind === 'raft') {   /* the 4th corner of a rectangle (g4-math/grid5 'corner'): three barrels are tied, he drops the last one */
      var x1, x2, y1, y2, C, m;
      do { x1 = ri(R, 1, 6); x2 = x1 + ri(R, 2, 4); y1 = ri(R, 1, 6); y2 = y1 + ri(R, 2, 4);
        C = shuffle(R, [[x1, y1], [x2, y1], [x2, y2], [x1, y2]]); m = C[3]; } while (x2 > 10 || y2 > 10 || m[0] === m[1]);
      var sx = C.slice(0, 3).filter(function (q) { return q[0] === m[0]; })[0], sy = C.slice(0, 3).filter(function (q) { return q[1] === m[1]; })[0];
      return { kind: kind, x: m[0], y: m[1], corners: C.slice(0, 3), sameX: sx, sameY: sy, from: sx,
        ask: 'Three barrels are tied. Drop the 4th barrel to close the raft.',
        say: 'Three barrels are tied. Drop the last barrel at the 4th corner of the raft.' };
    }
    if (kind === 'zip') {   /* the distance between two points on one line (g6-math/quad7 'dist'): the zip line's length */
      var across, p, q, d, c, cross, u, v;
      do { across = R() < 0.5; cross = R() < 0.5; u = ri(R, 1, 5); v = ri(R, 1, 5); c = ri(R, -5, 5);
        if (cross) { var sg = R() < 0.5 ? 1 : -1; p = -sg * u; q = sg * v; d = u + v; }
        else { var s2 = R() < 0.5 ? 1 : -1; p = s2 * Math.min(u, v); q = s2 * Math.max(u, v); d = Math.abs(u - v); }
      } while (!c || (!cross && u === v) || d < 2 || (cross && u === v));
      var A = across ? [p, c] : [c, p], Bq = across ? [q, c] : [c, q], other = cross ? Math.abs(u - v) : u + v;
      /* REV (G-JUNGLE-2 cold review MUST 1): the near miss is d+1 or d-1 at random, and sometimes a far one, so where the right
         cable sits among the three (smallest, middle, largest) tells him nothing: he has to count */
      var near = R() < 0.5 && d > 2 ? d - 1 : d + 1, far = other !== d && other > 0 && other !== near && R() < 0.6 ? other : (other > d ? (d > 3 && d - 2 !== near ? d - 2 : d + 2) : d + 2);
      if (far === near) far = near > d ? d + 2 : d + 3;
      if (!cross && far !== other && d >= 3 && R() < 0.6) { near = d - 1; far = d - 2; }   /* one side of 0: sometimes both wrong cables are shorter */
      var opts = [d, far, near];
      return { kind: kind, x: A[0], y: A[1], A: A, B: Bq, n: d, cross: cross, along: across ? 'across' : 'up', parts: [u, v], from: A,
        keys: shuffle(R, opts.map(function (n) { return 'len:' + n; })), unit: 'steps',
        ask: 'Zip the hikers from ' + P(A[0], A[1]) + ' to ' + P(Bq[0], Bq[1]) + '. How long a cable?',
        say: 'Fly to the hikers. Then pick the cable that reaches the other tree.' };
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
    if (it.kind === 'zip') {   /* ans is 'len:n' (a cable) */
      var k = Number(String(ans).replace('len:', '')), d = it.n, u = it.parts[0], w = it.parts[1];
      if (k === d) return { ok: true };
      var z = { ok: false, slip: k < d ? 'short' : 'long', len: k };
      if (it.cross && k === Math.abs(u - w)) { z.slip = 'addsub'; z.why = 'Two sides of 0: add. ' + u + ' + ' + w + ' = ' + d + '.'; return z; }
      if (!it.cross && k === u + w) { z.slip = 'addsub'; z.why = 'Same side: take away. ' + Math.max(u, w) + ' \u2212 ' + Math.min(u, w) + ' = ' + d + '.'; return z; }
      if (k === d + 1) { z.slip = 'posts'; z.why = 'Count the jumps between buoys, not the buoys.'; return z; }
      z.why = k < d ? 'Too short. Count every step between the trees.' : 'Too long. Count every step between the trees.'; return z;
    }
    var p = String(ans).split(',').map(Number), x = p[0], y = p[1], a = it.x, b = it.y;
    if (x === a && y === b) return { ok: true };
    var v = { ok: false, slip: 'far' };
    if (it.kind === 'raft' && it.corners.some(function (q) { return q[0] === x && q[1] === y; })) { v.slip = 'start'; v.why = 'A barrel is there. Find the empty corner.'; return v; }
    if (x === b && y === a) { v.slip = 'swap'; v.why = 'That is ' + P(x, y) + '. Across ' + neg(a) + ' first, then up ' + neg(b) + '.'; return v; }
    if (it.rule && it.rule.t === 'times' && x === a && y === a + it.rule.a) { v.slip = 'addtimes'; v.why = 'Times ' + it.rule.a + ', not add. ' + it.rule.a + ' \u00d7 ' + a + ' = ' + b + '.'; return v; }
    if (it.kind === 'raft') {
      if (x === a || y === b) { v.slip = x === a ? 'up' : 'across'; v.why = 'Across like ' + P(it.sameX[0], it.sameX[1]) + ', up like ' + P(it.sameY[0], it.sameY[1]) + '.'; return v; }
      v.slip = 'corner'; v.why = 'Empty corner: across like ' + P(it.sameX[0], it.sameX[1]) + ', up like ' + P(it.sameY[0], it.sameY[1]) + '.'; return v;
    }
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
    if (it.kind === 'raft') return ['The barrels: ' + it.corners.map(function (q) { return P(q[0], q[1]); }).join(', ') + '.',
      'Across ' + a + ' like ' + P(it.sameX[0], it.sameX[1]) + '. Up ' + b + ' like ' + P(it.sameY[0], it.sameY[1]) + '.', 'So drop at ' + P(a, b) + '.'];
    if (it.kind === 'zip') { var u = it.parts[0], w = it.parts[1], ax = it.along;
      return [P(it.A[0], it.A[1]) + ' to ' + P(it.B[0], it.B[1]) + ': only ' + ax + ' changes.',
        it.cross ? 'One is ' + u + ' from 0, one is ' + w + ' on the other side. ' + u + ' + ' + w + ' = ' + it.n + '.'
          : 'Both on one side of 0. ' + Math.max(u, w) + ' \u2212 ' + Math.min(u, w) + ' = ' + it.n + '.', 'The cable is ' + it.n + ' steps long.']; }
    return ['Across ' + neg(a) + (a < 0 ? ': left of 0.' : '.'), 'Then up ' + neg(b) + (b < 0 ? ': down, below 0.' : '.'), 'That is ' + P(a, b) + '.'];
  }
  window.JUNGLEBANK = { levels: LEVELS, level: level, make: make, judge: judge, run: run, check: check, steps: steps, flipLine: flipLine, P: P, key: key, rng: rng, nm: nm };
})();
