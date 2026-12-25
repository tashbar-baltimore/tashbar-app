/* v2/app/games/city/bank.js: CITY RESCUE, the questions (seat ADV-CITY, 2026-12-25; GAMES-2-REBUILD.md adventure #11:
   "City Rescue: ground logistics: emergency vehicles and rescue, distance/time/resources").
   Skill: Grade 6 ratios and rates, the skill of g6-math/ratio7 (MATH.ALG.L07.02; 6.RP.A.1-3): a map scale both ways, the unit rate
   (blocks in 1 minute), the time a trip takes, and a ratio table (sandbags for every so many meters of wall), forward and back.
   Every item is made fresh each run (no list to learn by heart), checked in v2/tests/city.js: the answer is a whole number, every wrong answer a
   boy is likely to give is named (he ADDED where he should times, he forgot to find 1 first, he used the wrong number), every miss line is
   10 words or fewer, every "How to do it" equation is true, and for "which is fastest" the answer is not the one with the most blocks or the
   fewest minutes most of the time (he must find the rate, not guess by size), in every bay position evenly.
   window.CITYBANK = { missions, mission(id), deal(id), judge(it, v), howTo(it), watch(it), kinds } */
(function () {
  'use strict';
  var rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var pl = function (n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); };
  var VEH = ['Ladder truck', 'Rescue van', 'Fire bike', 'Tow truck', 'Pump truck', 'Water tender'];

  /* ---------------- the kinds ---------------- */
  var MAKE = {
    /* A. map to city: 1 cm = k blocks; the call is m cm away on the map */
    toReal: function () { var k, m; do { k = rnd(2, 4); m = rnd(2, 6); } while (m * k > 20 || m + k === m * k || m === k);
      return { kind: 'toReal', input: 'num', k: k, m: m, ans: m * k, unit: 'blocks',
        q: 'On the map the call is ' + m + ' cm away. Scale: 1 cm = ' + pl(k, 'block') + '. How many blocks?',
        say: 'On the map the call is ' + m + ' centimeters away. The scale: 1 centimeter is ' + pl(k, 'block') + '. How many blocks is that?' }; },
    /* A. city to map: the hydrant is r blocks away; set the ruler on the map */
    toMap: function () { var k, m; do { k = rnd(2, 5); m = rnd(2, 6); } while (k * m > 24 || m === k);
      return { kind: 'toMap', input: 'ruler', k: k, m: m, r: k * m, ans: m, unit: 'cm',
        q: 'The hydrant is ' + (k * m) + ' blocks away. Scale: 1 cm = ' + pl(k, 'block') + '. Set the ruler.',
        say: 'The hydrant is ' + (k * m) + ' blocks away. The scale: 1 centimeter is ' + pl(k, 'block') + '. How many centimeters on the map? Set the ruler.' }; },
    /* A. a scale that does not start at 1: a cm = b blocks; the map shows m cm (m = a * n) */
    scale2: function () { var a, b, n; do { a = rnd(2, 3); b = rnd(3, 7); n = rnd(2, 4); } while (b === a || b % a === 0 || b * n > 20 || a * n + (b - a) === b * n || a * n * b === b * n);
      return { kind: 'scale2', input: 'num', a: a, b: b, n: n, m: a * n, ans: b * n, unit: 'blocks',
        q: 'Scale: ' + a + ' cm = ' + b + ' blocks. The tower is ' + (a * n) + ' cm away on the map. How many blocks?',
        say: 'The scale: ' + a + ' centimeters is ' + b + ' blocks. On the map the tower is ' + (a * n) + ' centimeters away. How many blocks is that?' }; },
    /* B. the unit rate of one truck */
    rate: function () { var r, t, v = pick(VEH.slice(0, 4)); do { r = rnd(3, 9); t = rnd(2, 5); } while (r * t > 40 || r === t);
      return { kind: 'rate', input: 'num', r: r, t: t, d: r * t, veh: v, ans: r, unit: 'blocks a minute',
        q: 'The ' + v.toLowerCase() + ' drives ' + (r * t) + ' blocks in ' + t + ' minutes. How many blocks in 1 minute?',
        say: 'The ' + v.toLowerCase() + ' drives ' + (r * t) + ' blocks in ' + t + ' minutes. How many blocks does it drive in 1 minute?' }; },
    /* B. which truck is fastest: three trucks, each "d blocks in t minutes"; the fastest has the biggest unit rate */
    fastest: function () {
      var tries = 0, list, best, hard = Math.random() < 0.75;
      do { tries++;
        var rs = shuffle([3, 4, 5, 6, 7, 8, 9]).slice(0, 3), names = shuffle(VEH.slice()).slice(0, 3);
        list = rs.map(function (r, i) { var t = rnd(2, 5); return { name: names[i], r: r, t: t, d: r * t }; });
        var top = Math.max.apply(null, list.map(function (x) { return x.r; })); best = list.filter(function (x) { return x.r === top; })[0];
        var maxD = Math.max.apply(null, list.map(function (x) { return x.d; })), minT = Math.min.apply(null, list.map(function (x) { return x.t; }));
        var easy = best.d === maxD || best.t === minT, ties = new Set(list.map(function (x) { return x.d; })).size < 3;
        var bad = list.some(function (x) { return x.d > 45; }) || ties || (hard && easy);
      } while (bad && tries < 400);
      return { kind: 'fastest', input: 'pick', list: list, ans: list.indexOf(best), unit: '',
        q: 'Three trucks can go. Which one is the fastest?', say: 'Three trucks can go. Find blocks in 1 minute for each. Which one is the fastest?' }; },
    /* B. how long the trip takes: d blocks at r blocks a minute */
    time: function () { var r, t; do { r = rnd(3, 8); t = rnd(2, 6); } while (r * t > 40 || r === t);
      return { kind: 'time', input: 'num', r: r, t: t, d: r * t, ans: t, unit: 'minutes',
        q: 'The call is ' + (r * t) + ' blocks away. Your truck goes ' + r + ' blocks a minute. How many minutes?',
        say: 'The call is ' + (r * t) + ' blocks away. Your truck goes ' + r + ' blocks each minute. How many minutes will it take?' }; },
    /* C. the ratio table forward: a bags for every b meters; the gap is b * n meters */
    table: function () { var a, b, n; do { a = rnd(2, 5); b = rnd(2, 5); n = rnd(3, 6); } while (a === b || a * n > 30 || b * n > 30 || b * n + (a - b) === a * n || (b * n) * a === a * n);
      return { kind: 'table', input: 'num', a: a, b: b, n: n, m: b * n, ans: a * n, unit: 'sandbags',
        q: 'The wall needs ' + a + ' sandbags for every ' + b + ' m. The gap is ' + (b * n) + ' m. How many sandbags?',
        say: 'The wall needs ' + a + ' sandbags for every ' + b + ' meters. The gap is ' + (b * n) + ' meters. How many sandbags?' }; },
    /* C. the ratio table back: the bags he has left make how many meters? */
    tableBack: function () { var a, b, n; do { a = rnd(2, 5); b = rnd(2, 5); n = rnd(3, 6); } while (a === b || a * n > 30 || b * n > 30 || a * n + (b - a) === b * n || (a * n) * b === b * n);
      return { kind: 'tableBack', input: 'num', a: a, b: b, n: n, bags: a * n, ans: b * n, unit: 'meters',
        q: 'It is ' + a + ' sandbags for every ' + b + ' m. You have ' + (a * n) + ' sandbags. How many meters of wall?',
        say: 'It is ' + a + ' sandbags for every ' + b + ' meters. You have ' + (a * n) + ' sandbags. How many meters of wall can you build?' }; }
  };

  /* ---------------- the missions: each run is a "Watch me", a "Together", then three calls of two questions ---------------- */
  var M = [
    { id: 'A', name: 'Downtown: The Scale Map', grade: 'Grade 6 · map scale', district: 'Downtown', sky: 'day',
      calls: [['toReal', 'toMap'], ['toReal', 'toMap'], ['scale2', 'toMap']], model: 'toReal', together: 'toMap',
      places: ['the bakery', 'the shoe shop', 'the tall tower'], what: ['Smoke at', 'Smoke at', 'A big fire at'] },
    { id: 'B', name: 'The Harbor: Fastest Truck', grade: 'Grade 6 · unit rates', district: 'The Harbor', sky: 'dusk',
      calls: [['rate', 'time'], ['fastest', 'time'], ['fastest', 'time']], model: 'rate', together: 'fastest',
      places: ['the fish market', 'pier 3', 'the lighthouse'], what: ['A stuck crane at', 'A boat in trouble at', 'Storm damage at'] },
    { id: 'C', name: 'River Road: The Flood', grade: 'Grade 6 · ratio tables', district: 'River Road', sky: 'rain',
      calls: [['table', 'tableBack'], ['table', 'tableBack'], ['table', 'tableBack']], model: 'table', together: 'tableBack',
      places: ['the west bank', 'the school bridge', 'the main gate'], what: ['Water over', 'Water over', 'The river is breaking'] },
    { id: 'N', name: 'Night Shift: Every Kind', grade: 'Grade 6 · mixed review', district: 'The whole city', sky: 'night', mixed: true,
      calls: [['toReal', 'toMap'], ['fastest', 'time'], ['table', 'tableBack']], model: null, together: null,
      places: ['the bakery', 'pier 3', 'the main gate'], what: ['Smoke at', 'A boat in trouble at', 'Water over'] }
  ];
  function mission(id) { return M.filter(function (m) { return m.id === id; })[0] || M[0]; }
  function sig(it) { return it.kind + ':' + it.ans + ':' + (it.k || it.r || it.a || '') + ':' + (it.m || it.t || it.b || it.d || '') + (it.list ? it.list.map(function (x) { return x.d + '/' + x.t; }).join(',') : ''); }
  function make(kind, seen) { var it, n = 0; do { it = MAKE[kind](); n++; } while (seen[sig(it)] && n < 60); seen[sig(it)] = 1; return it; }
  function deal(id) {
    var m = mission(id), seen = {};
    var out = { model: m.model ? Object.assign(make(m.model, seen), { model: true }) : null,
      together: m.together ? Object.assign(make(m.together, seen), { coach: true }) : null,
      calls: m.calls.map(function (c, i) { return { place: m.places[i], what: m.what[i], items: c.map(function (k) { return make(k, seen); }) }; }) };
    if (m.mixed) shuffle(out.calls);   /* Night Shift: the three kinds of call come in a new order each run */
    return out;
  }
  /* a fresh item of the same kind, for a miss that comes back at the end (a different example, never the same one) */
  function again(it) { var n = 0, x; do { x = MAKE[it.kind](); n++; } while (sig(x) === sig(it) && n < 40); return x; }

  /* ---------------- judging: the mistake named, in 10 words or fewer ---------------- */
  function judge(it, v) {
    v = Number(v);
    if (v === it.ans) return { ok: true };
    var s = function (slip, why) { return { ok: false, slip: slip, why: why }; };
    switch (it.kind) {
      case 'toReal':
        if (v === it.m + it.k) return s('add', 'You added. Times the cm by the scale.');
        if (v === it.m) return s('cm', 'That is the map. Times it by ' + it.k + '.');
        return s('off', it.m + ' cm, each one ' + it.k + ' blocks. Times them.');
      case 'toMap':
        if (v === it.r - it.k) return s('sub', 'You took away. Divide the blocks by ' + it.k + '.');
        if (v === it.r) return s('cm', 'That is blocks. The map needs centimeters.');
        return s('off', 'How many ' + it.k + 's make ' + it.r + '? Divide.');
      case 'scale2':
        if (v === it.m + (it.b - it.a)) return s('add', 'You added. Find how many sets of ' + it.a + ' cm.');
        if (v === it.m * it.b) return s('skip', 'That is too many. First divide ' + it.m + ' by ' + it.a + '.');
        if (v === it.m) return s('cm', 'That is the map. Change it to blocks.');
        return s('off', it.m + ' cm is ' + it.n + ' sets of ' + it.a + ' cm.');
      case 'rate':
        if (v === it.d - it.t) return s('sub', 'You took away. Divide the blocks by the minutes.');
        if (v === it.d * it.t) return s('times', 'You multiplied. Divide the blocks by the minutes.');
        if (v === it.d + it.t) return s('add', 'You added. Divide the blocks by the minutes.');
        return s('off', it.d + ' blocks shared over ' + it.t + ' minutes. Divide.');
      case 'fastest': {
        var x = it.list[v] || {}, maxD = Math.max.apply(null, it.list.map(function (y) { return y.d; })), minT = Math.min.apply(null, it.list.map(function (y) { return y.t; }));
        if (x.d === maxD) return s('most', 'Most blocks is not fastest. Find blocks in 1 minute.');
        if (x.t === minT) return s('least', 'Fewest minutes is not fastest. Find blocks in 1 minute.');
        return s('slow', 'That one is slower. Divide blocks by minutes.'); }
      case 'time':
        if (v === it.d - it.r) return s('sub', 'You took away. How many ' + it.r + 's make ' + it.d + '?');
        if (v === it.d * it.r) return s('times', 'You multiplied. Divide the blocks by ' + it.r + '.');
        if (v === it.r) return s('rate', 'That is blocks a minute. Find the minutes.');
        return s('off', 'How many ' + it.r + 's make ' + it.d + '? Divide.');
      case 'table':
        if (v === it.m + (it.a - it.b)) return s('add', 'You added. Times both numbers the same.');
        if (v === it.m * it.a) return s('skip', 'Too many. First find sets: ' + it.m + ' ÷ ' + it.b + '.');
        if (v === it.m) return s('same', 'That is meters. The question asks for sandbags.');
        return s('off', it.m + ' m is ' + it.n + ' sets of ' + it.b + ' m.');
      case 'tableBack':
        if (v === it.bags + (it.b - it.a)) return s('add', 'You added. Times both numbers the same.');
        if (v === it.bags * it.b) return s('skip', 'Too many. First find sets: ' + it.bags + ' ÷ ' + it.a + '.');
        if (v === it.bags) return s('same', 'That is sandbags. The question asks for meters.');
        return s('off', it.bags + ' bags is ' + it.n + ' sets of ' + it.a + '.');
    }
    return s('off', 'Not yet. Look at the table again.');
  }

  /* ---------------- How to do it (true equations; the test checks every one) and Watch me ---------------- */
  function howTo(it) {
    switch (it.kind) {
      case 'toReal': return ['1 cm on the map is ' + pl(it.k, 'block') + '.', it.m + ' cm is ' + it.m + ' times as far.', it.m + ' × ' + it.k + ' = ' + it.ans + ' blocks.'];
      case 'toMap': return ['Every ' + it.k + ' blocks is 1 cm on the map.', 'How many ' + it.k + 's make ' + it.r + '?', it.r + ' ÷ ' + it.k + ' = ' + it.ans + ' cm.'];
      case 'scale2': return [it.a + ' cm is ' + it.b + ' blocks.', it.m + ' cm is how many sets of ' + it.a + ' cm? ' + it.m + ' ÷ ' + it.a + ' = ' + it.n + '.', 'Times the blocks the same: ' + it.n + ' × ' + it.b + ' = ' + it.ans + ' blocks.'];
      case 'rate': return [it.d + ' blocks in ' + it.t + ' minutes.', 'Share the blocks out over the minutes.', it.d + ' ÷ ' + it.t + ' = ' + it.ans + ' blocks in 1 minute.'];
      case 'fastest': {
        var best = it.list[it.ans];
        return it.list.map(function (x) { return x.name + ': ' + x.d + ' ÷ ' + x.t + ' = ' + x.r + ' blocks a minute.'; })
          .concat([best.r + ' is the most each minute. The ' + best.name.toLowerCase() + ' is fastest.']); }
      case 'time': return ['The truck goes ' + it.r + ' blocks each minute.', 'How many ' + it.r + 's make ' + it.d + '?', it.d + ' ÷ ' + it.r + ' = ' + it.ans + ' minutes.'];
      case 'table': return [it.a + ' sandbags for every ' + it.b + ' m.', it.m + ' m is how many sets of ' + it.b + ' m? ' + it.m + ' ÷ ' + it.b + ' = ' + it.n + '.', 'Times the bags the same: ' + it.n + ' × ' + it.a + ' = ' + it.ans + ' sandbags.'];
      case 'tableBack': return [it.a + ' sandbags for every ' + it.b + ' m.', it.bags + ' bags is how many sets of ' + it.a + '? ' + it.bags + ' ÷ ' + it.a + ' = ' + it.n + '.', 'Times the meters the same: ' + it.n + ' × ' + it.b + ' = ' + it.ans + ' m.'];
    }
    return [];
  }
  function watch(it) {
    var h = howTo(it);
    switch (it.kind) {
      case 'toReal': return ['The scale says 1 cm is ' + pl(it.k, 'block') + '.'].concat(h.slice(1), ['I type ' + it.ans + '. The GPS drops the pin there.']);
      case 'rate': return ['I want blocks in just 1 minute.'].concat(h.slice(1), ['I type ' + it.ans + '.']);
      case 'table': return ['The table: ' + it.b + ' m, ' + it.a + ' bags. Then ' + (2 * it.b) + ' m, ' + (2 * it.a) + ' bags.'].concat(h.slice(1), ['Never add. Times both the same.']);
    }
    return h;
  }

  window.CITYBANK = { missions: M, mission: mission, deal: deal, again: again, judge: judge, howTo: howTo, watch: watch, kinds: Object.keys(MAKE), make: function (k) { return MAKE[k](); } };
})();
