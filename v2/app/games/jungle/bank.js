/* v2/app/games/jungle/bank.js: THE JUNGLE RESCUE math (seat ADV-JUNGLE, 2026-12-24; GAMES-2-REBUILD.md, adventure #2).
   The skill is the flight. Three missions (Trainee, Pilot, Captain), each in three stages that play differently:
     1. FIND   (the flood meadow): the radio gives a point (x, y); he flies the helicopter across, then up, and lowers the hoist there.
     2. SUPPLY (the waterfall gorge): a camp needs equal groups of supplies; he flies through the drop chute with the right amount.
     3. STORM  (the ridge, in wind): a clue starts at a camp's point and moves across and up; he works out the point and holds the hoist
               steady over it while the wind pushes.
   Every item has exactly one right answer (v2/tests/jungle.js checks every point and every chute); every miss line is 10 words or fewer
   and names what slipped (the swap, the add-instead-of-times, a wrong step). Pure data and arithmetic: no DOM, so the test can load it. */
(function () {
  'use strict';
  var GRID = 8;   /* points 0..8 on both axes */
  var MISSIONS = [
    { id: 'T', name: 'Trainee', grade: 'Grades 3-4', readout: true, every: 1, wind: 0, find: 4, supply: 6, storm: 2,
      facts: [2, 5, 10], groups: [2, 9], divide: false, twoStep: false, moves: 'one' },
    { id: 'P', name: 'Pilot', grade: 'Grades 4-5', readout: false, every: 1, wind: 0.35, find: 4, supply: 6, storm: 3,
      facts: [3, 4, 6], groups: [3, 9], divide: true, twoStep: false, moves: 'two' },
    { id: 'C', name: 'Captain', grade: 'Grades 5-6', readout: false, every: 2, wind: 0.7, find: 4, supply: 6, storm: 3,
      facts: [6, 7, 8, 9], groups: [4, 9], divide: true, twoStep: true, moves: 'back' }
  ];
  var CAMPS = ['Camp Aleph', 'Camp Beis', 'Camp Gimmel', 'Camp Daled', 'Camp Hei', 'Camp Vav', 'Camp Zayin'];
  var THINGS = [   /* what a camp needs, said plainly: [one group, the thing, unit] */
    ['boy', 'water bottles'], ['boy', 'granola bars'], ['tent', 'tent pegs'], ['boy', 'rain ponchos'], ['bunk', 'blankets'], ['boy', 'apples'], ['lamp', 'batteries']
  ];
  function rnd(r) { return r ? r() : Math.random(); }
  function pick(a, r) { return a[Math.floor(rnd(r) * a.length)]; }
  function int(lo, hi, r) { return lo + Math.floor(rnd(r) * (hi - lo + 1)); }
  function shuffle(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd(r) * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pt(x, y) { return '(' + x + ', ' + y + ')'; }
  function words(t) { return String(t).trim().split(/\s+/).length; }

  /* ---------- FIND: a point he flies to ---------- */
  function findItems(M, r) {
    var out = [], used = {};
    while (out.length < M.find) {
      var x = int(1, GRID - 1, r), y = int(1, GRID - 1, r);
      if (x === y || used[x + ',' + y] || used[y + ',' + x]) continue;   /* never x = y: the swap must be a real mistake he can make */
      used[x + ',' + y] = 1;
      out.push({ stage: 'find', x: x, y: y, ask: 'The hikers are at ' + pt(x, y) + '.', say: 'The hikers are at ' + x + ', ' + y + '. Across ' + x + ', then up ' + y + '.' });
    }
    /* the first item of the Trainee mission is shown (I do), the second is coached (we do): the rest he does alone */
    if (M.id === 'T') { out[0].model = true; out[1].coach = true; } else out[0].coach = true;
    return out;
  }
  function judgePoint(it, x, y) {
    var tx = it.x, ty = it.y;
    if (x === tx && y === ty) return { ok: true };
    if (x === ty && y === tx) return { ok: false, slip: 'swap', why: 'Swapped! Across ' + tx + ' first, then up ' + ty + '.' };
    if (it.from && x === it.from[0] && y === it.from[1]) return { ok: false, slip: 'start', why: 'That is the camp. Now move ' + it.moveSay + '.' };
    if (it.from && x === it.from[0] + it.dx && y === it.from[1] - it.dy) return { ok: false, slip: 'down', why: 'Up means add. ' + it.from[1] + ' + ' + it.dy + ' = ' + ty + '.' };
    if (x === tx) return { ok: false, slip: 'y', why: 'Across ' + x + ' is right. Up ' + ty + ', not ' + y + '.' };
    if (y === ty) return { ok: false, slip: 'x', why: 'Up ' + y + ' is right. Across ' + tx + ', not ' + x + '.' };
    return { ok: false, slip: 'far', why: 'You are at ' + pt(x, y) + '. Go to ' + pt(tx, ty) + '.' };
  }

  /* ---------- SUPPLY: equal groups, three chutes ---------- */
  function supplyItems(M, r) {
    var out = [], kinds = [], camps = shuffle(CAMPS.slice(), r), things = shuffle(THINGS.slice(), r);
    for (var i = 0; i < M.supply; i++) kinds.push(M.divide && i % 3 === 2 ? 'div' : M.twoStep && i % 3 === 1 ? 'two' : 'mul');
    var seen = {};
    for (var k = 0; k < kinds.length; k++) {
      var f = pick(M.facts, r), g = int(M.groups[0], M.groups[1], r), th = things[k % things.length], camp = camps[k % camps.length], it;
      if (seen[f + 'x' + g] || seen[g + 'x' + f] || g * f === g + f) { k--; continue; } seen[f + 'x' + g] = 1;   /* never 2 x 2: adding gives the same answer */
      var one = th[0], many = one === 'boy' ? 'boys' : one + 's';
      if (kinds[k] === 'mul') {
        it = { stage: 'supply', kind: 'mul', a: g, b: f, ans: g * f, camp: camp,
          ask: camp + ': ' + g + ' ' + many + ', ' + f + ' ' + th[1] + ' each.', q: 'How many ' + th[1] + '?',
          say: camp + ' has ' + g + ' ' + many + '. Each needs ' + f + ' ' + th[1] + '. How many in all?' };
        it.wrong = [g + f, g * (f + 1) === g * f ? g * f + g : g * (f + 1), (g - 1) * f].filter(function (v, j, a) { return v !== it.ans && v > 0 && a.indexOf(v) === j; });
      } else if (kinds[k] === 'div') {
        it = { stage: 'supply', kind: 'div', a: g * f, b: g, ans: f, camp: camp,
          ask: camp + ': ' + g * f + ' ' + th[1] + ', shared by ' + g + ' ' + many + '.', q: 'How many each?',
          say: g * f + ' ' + th[1] + ' are shared fairly by ' + g + ' ' + many + '. How many does each get?' };
        it.wrong = [g * f - g, f + 1, f - 1, g].filter(function (v, j, a) { return v !== it.ans && v > 0 && a.indexOf(v) === j; });
      } else {
        var extra = int(2, 6, r);
        it = { stage: 'supply', kind: 'two', a: g, b: f, c: extra, ans: g * f + extra, camp: camp,
          ask: camp + ': ' + g + ' ' + many + ', ' + f + ' ' + th[1] + ' each, plus ' + extra + ' spare.', q: 'How many ' + th[1] + '?',
          say: g + ' ' + many + ' need ' + f + ' ' + th[1] + ' each, and ' + extra + ' more as spares. How many in all?' };
        it.wrong = [g * f, (g + extra) * f, g + f + extra].filter(function (v, j, a) { return v !== it.ans && v > 0 && a.indexOf(v) === j; });
      }
      it.wrong = it.wrong.slice(0, 2); while (it.wrong.length < 2) it.wrong.push(it.ans + it.wrong.length + 2);
      it.chutes = shuffle([it.ans].concat(it.wrong), r);
      out.push(it);
    }
    out[0].coach = true;   /* the first drop: the chutes wait (the helicopter slows) and the hint names the groups */
    return out;
  }
  function judgeChute(it, v) {
    if (v === it.ans) return { ok: true };
    if (it.kind === 'mul') {
      if (v === it.a + it.b) return { ok: false, slip: 'add', why: 'That adds. ' + it.a + ' groups of ' + it.b + ' is ' + it.ans + '.' };
      return { ok: false, slip: 'fact', why: it.a + ' groups of ' + it.b + ' is ' + it.ans + ', not ' + v + '.' };
    }
    if (it.kind === 'div') return { ok: false, slip: 'share', why: it.a + ' shared by ' + it.b + ' is ' + it.ans + ' each.' };
    if (v === it.a * it.b) return { ok: false, slip: 'spare', why: 'Add the ' + it.c + ' spare: ' + it.a * it.b + ' + ' + it.c + ' = ' + it.ans + '.' };
    return { ok: false, slip: 'two', why: it.a + ' × ' + it.b + ' = ' + it.a * it.b + ', then + ' + it.c + ' = ' + it.ans + '.' };
  }

  /* ---------- STORM: a clue that moves from a camp's point ---------- */
  function stormItems(M, r) {
    var out = [], guard = 0;
    while (out.length < M.storm && guard++ < 500) {
      var fx = int(0, 5, r), fy = int(0, 5, r), dx = 0, dy = 0, back = false;
      if (M.moves === 'one') { if (out.length % 2) dy = int(2, 3, r); else dx = int(2, 3, r); }
      else { dx = int(1, 3, r); dy = int(1, 3, r); if (M.moves === 'back' && out.length === 1) { back = true; fx = int(4, 7, r); } }
      var tx = back ? fx - dx : fx + dx, ty = fy + dy;
      if (tx < 0 || tx > GRID || ty < 0 || ty > GRID || tx === ty) continue;
      var moveSay = (dx ? (back ? dx + ' back' : dx + ' across') : '') + (dx && dy ? ', ' : '') + (dy ? dy + ' up' : '');
      out.push({ stage: 'storm', x: tx, y: ty, from: [fx, fy], dx: back ? -dx : dx, dy: dy, back: back, moveSay: moveSay,
        ask: 'They left the camp at ' + pt(fx, fy) + '. They went ' + moveSay + '.', q: 'Where are they now?',
        say: 'They left the camp at ' + fx + ', ' + fy + '. They went ' + moveSay + '. Where are they now?' });
    }
    out[0].coach = true;
    return out;
  }

  var B = {
    GRID: GRID,
    missions: MISSIONS,
    mission: function (id) { for (var i = 0; i < MISSIONS.length; i++) if (MISSIONS[i].id === id) return MISSIONS[i]; return MISSIONS[0]; },
    /* one run: the three stages' items for a mission (r: an optional random function, for the test) */
    deal: function (id, r) { var M = B.mission(id); return { find: findItems(M, r), supply: supplyItems(M, r), storm: stormItems(M, r) }; },
    judge: function (it, a) {
      if (it.stage === 'supply') return judgeChute(it, +a);
      var p = String(a).split(','); return judgePoint(it, +p[0], +p[1]);
    },
    /* How to do it (the longer help behind the button; the miss bar keeps its one line) */
    howTo: function (it) {
      if (it.stage === 'find') return ['A point is (across, up).', 'Start at (0, 0), the corner by the radio tower.', 'Fly across the bottom to ' + it.x + '.', 'Then fly up (forward) to ' + it.y + '.', 'Lower the hoist there.'];
      if (it.stage === 'storm') return ['Start at the camp: ' + pt(it.from[0], it.from[1]) + '.', (it.dx ? (it.dx < 0 ? 'Back takes away from across: ' + it.from[0] + ' − ' + (-it.dx) + ' = ' + it.x + '.' : 'Across adds to the first number: ' + it.from[0] + ' + ' + it.dx + ' = ' + it.x + '.') : 'Across stays ' + it.x + '.'),
        (it.dy ? 'Up adds to the second number: ' + it.from[1] + ' + ' + it.dy + ' = ' + it.y + '.' : 'Up stays ' + it.y + '.'), 'Fly to ' + pt(it.x, it.y) + ' and hold steady.'];
      if (it.kind === 'mul') return [it.a + ' groups, ' + it.b + ' in each group.', 'Equal groups means times: ' + it.a + ' × ' + it.b + '.', 'Count by ' + it.b + 's ' + it.a + ' times, or use the fact you know.', it.a + ' × ' + it.b + ' = ' + it.ans + '.'];
      if (it.kind === 'div') return [it.a + ' things, ' + it.b + ' equal shares.', 'Ask: ' + it.b + ' times what is ' + it.a + '?', it.b + ' × ' + it.ans + ' = ' + it.a + ', so each gets ' + it.ans + '.'];
      return ['First the groups: ' + it.a + ' × ' + it.b + ' = ' + it.a * it.b + '.', 'Then the spares: ' + it.a * it.b + ' + ' + it.c + ' = ' + it.ans + '.'];
    },
    words: words,
    pt: pt
  };
  window.JUNGLEBANK = B;
})();
