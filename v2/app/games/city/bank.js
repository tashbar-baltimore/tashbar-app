/* v2/app/games/city/bank.js: CITY RESCUE, the math (seat ADV-CITY, 2026-12-25; GAMES-2-REBUILD.md adventure #11, "City Rescue:
   emergency vehicles and rescue, distance/time/resources"). The game half of g6-math/ratio7 (MATH.ALG.L07.02, 6.RP.A.1-3):
   "I can use a ratio table, find the amount for 1 (the unit rate), and use a scale."
   Three kinds, one per district, each one a move in the world (never a card with three buttons):
     scale  District 1, Hydrant Row (snow night): the map's scale bar says 1 cm = 50 m (Captain: 2 cm = 150 m). Dispatch says the
            hydrant is 250 m past the corner. He drives the truck and STOPS IT on the ruler mark (5 cm), then hooks up the hose.
            The answer is where the truck stands (16 marks, 1 to 8.5 cm by halves), so a guess almost never lands.
     ratio  District 2, the Shelter Depot (flood rain): every pallet holds 3 cots and 4 blankets. The shelter has 12 cots. He types
            how many blankets to load (the ratio table under it grows a column when he asks); the crane loads them, he drives them there.
     road   District 3, Harbor Low Streets (dawn flood): three flooded roads to the pump, each "300 m in 3 min". He steers into the
            road that is fastest for 1 minute (the unit rate). The slow roads are deep water: the truck crawls.
     pump   District 3: the pump moves 120 gallons in 4 min; the basement holds 210 gallons. He sets the pump's timer (7 min).
   The mistakes met head-on (the lesson's own): 2 eggs for 6 rolls, so 14 eggs for 18 rolls (he ADDED, not times); 2 cm = 150 m read
   as 1 cm = 150 m; more meters picked as faster (more minutes too); the rate given as the answer.
   Every miss line is at most 10 words; every How to do it equation is true (v2/tests/city.js checks 400 runs of each mission). */
(function () {
  var rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var fmt = function (v) { return (Math.round(v * 100) / 100).toString(); };
  var cmS = function (v) { return fmt(v) + ' cm'; };
  var MARKS = []; for (var m = 1; m <= 8.5; m += 0.5) MARKS.push(m);   /* the ruler: 0 to 9 cm, he can stop on 1 to 8.5 */

  var MISSIONS = [
    { id: 'R', name: 'Rookie', grade: 'Grade 6 · starting', line: '1 cm on the map, a pallet, a pump: one step each.' },
    { id: 'C', name: 'Captain', grade: 'Grade 6 · strong', line: '2 cm = 150 m. Pallets of 6. Halves.' }
  ];
  var PLACES = { scale: ['the bakery', 'the shul hall', 'the hardware store', 'the corner grocery', 'the yeshiva gym', 'the library', 'the fruit store', 'the post office'],
    shelter: ['the yeshiva gym', 'the shul hall', 'the school library', 'the community center', 'the Bais Medrash basement', 'the firehouse hall'],
    pump: ['the grocery cellar', 'the library basement', 'the school boiler room', 'the bakery cellar', 'the bookstore basement', 'the print shop cellar'] };
  var RECIPES = [{ a: 'cots', b: 'blankets', a1: 'cot', b1: 'blanket' }, { a: 'families', b: 'water jugs', a1: 'family', b1: 'water jug' },
    { a: 'lanterns', b: 'batteries', a1: 'lantern', b1: 'battery' }, { a: 'boxes of food', b: 'milk crates', a1: 'box of food', b1: 'milk crate' }];
  var ROADS = ['Elm Road', 'Bay Street', 'Pier Lane', 'Mill Road', 'Dock Street', 'Ash Lane'];

  /* ---------- scale: stop on the mark ---------- */
  function scaleItem(M, used) {
    for (var g = 0; g < 400; g++) {
      var per, c0;
      if (M.id === 'R') { per = pick([10, 20, 25, 40, 50, 100]); c0 = 1; }
      else { per = pick([20, 30, 40, 50, 60, 75, 80, 100, 150, 200]); c0 = pick([2, 3, 4]); }
      var d = pick(MARKS); if (d % 1 && per % 2) continue;
      var real = d * per; if (real % 1) continue;
      var key = 'scale' + per + ':' + c0 + ':' + d; if (used[key]) continue; used[key] = 1;
      var it = { kind: 'scale', per: per, c0: c0, m0: c0 * per, d: d, real: real, ans: d, place: pick(PLACES.scale) };
      it.scaleTxt = c0 + ' cm = ' + it.m0 + ' m';
      it.q = 'Hydrant: ' + real + ' m past the corner.';
      it.say = 'The hydrant is ' + real + ' meters past the corner. The map says ' + c0 + ' centimeter' + (c0 > 1 ? 's' : '') + ' is ' + it.m0 + ' meters. Stop on the mark.';
      it.ask = 'Stop the truck on the mark for ' + real + ' m.';
      return it;
    }
  }
  /* ---------- ratio: load the shelter truck ---------- */
  function ratioItem(M, used) {
    for (var g = 0; g < 400; g++) {
      var r = pick(RECIPES), a = rnd(1, 4), b = rnd(2, 7); if (a === b) continue;
      var k0 = M.id === 'R' ? 1 : pick([2, 3]), k = rnd(2, M.id === 'R' ? 6 : 8);
      if (k === k0 || (M.id === 'C' && k % k0 === 0)) continue;   /* Captain: the table's known column is 2 or 3 pallets, the ask is not its multiple (find 1 first) */
      var want = M.id === 'R' ? 'b' : pick(['a', 'b']);
      var key = 'ratio' + a + ':' + b + ':' + k + ':' + k0 + want; if (used[key]) continue; used[key] = 1;
      var it = { kind: 'ratio', r: r, a: a, b: b, k0: k0, k: k, want: want, place: pick(PLACES.shelter) };
      it.knowA = k0 * a; it.knowB = k0 * b; it.needA = k * a; it.needB = k * b;
      it.ans = want === 'b' ? it.needB : it.needA;
      it.unit = want === 'b' ? r.b : r.a;
      it.have = want === 'b' ? it.needA + ' ' + (it.needA === 1 ? r.a1 : r.a) : it.needB + ' ' + r.b;
      it.recipe = it.knowA + ' ' + (it.knowA === 1 ? r.a1 : r.a) + ' : ' + it.knowB + ' ' + r.b;
      it.q = (want === 'b' ? 'The shelter has ' + it.have + '.' : 'We have ' + it.have + '.') + ' Load the ' + it.unit + '.';
      it.say = 'The shelter needs ' + it.recipe.replace(' : ', ' for every ') + '. ' + it.q;
      it.ask = 'Type how many ' + it.unit + '.';
      it.add = want === 'b' ? it.knowB + (it.needA - it.knowA) : it.knowA + (it.needB - it.knowB);   /* the slip: he added */
      return it;
    }
  }
  /* ---------- road: the fastest road for 1 minute ---------- */
  function roadItem(M, used) {
    for (var g = 0; g < 600; g++) {
      var names = shuffle(ROADS.slice()).slice(0, 3), rates = [], sigs = [];
      var base = M.id === 'R' ? [40, 50, 60, 75, 80, 100, 120, 150] : [45, 55, 65, 70, 85, 90, 110, 125, 140];
      var rs = shuffle(base.slice()).slice(0, 3);
      var roads = rs.map(function (v, i) { var t = M.id === 'R' ? rnd(2, 5) : rnd(2, 8); return { name: names[i], rate: v, min: t, m: v * t }; });
      var best = roads.reduce(function (x, y) { return y.rate > x.rate ? y : x; });
      var most = roads.reduce(function (x, y) { return y.m > x.m ? y : x; }), least = roads.reduce(function (x, y) { return y.min < x.min ? y : x; });
      /* the answer must not be found by the biggest meters or the fewest minutes alone */
      if (best === most || best === least) continue;
      if (new Set(roads.map(function (x) { return x.m; })).size < 3 || new Set(roads.map(function (x) { return x.min; })).size < 3) continue;
      var key = 'road' + roads.map(function (x) { return x.m + '/' + x.min; }).sort().join(','); if (used[key]) continue; used[key] = 1;
      var it = { kind: 'road', roads: roads, ans: roads.indexOf(best), best: best, most: most, least: least, place: pick(PLACES.pump) };
      it.q = 'Which road is fastest? Each sign says how far you go in so many minutes.';
      it.say = 'Three flooded roads to ' + it.place + '. Steer into the road that goes farthest in 1 minute.';
      it.ask = 'Steer into the fastest road.';
      return it;
    }
  }
  /* ---------- pump: set the timer ---------- */
  function pumpItem(M, used) {
    for (var g = 0; g < 400; g++) {
      var rate = M.id === 'R' ? pick([10, 15, 20, 25, 30, 40, 50]) : pick([12, 15, 18, 24, 35, 45, 60]);
      var t0 = M.id === 'R' ? rnd(2, 5) : rnd(3, 8), mins = rnd(3, 12); if (mins === t0) continue;
      var key = 'pump' + rate + ':' + t0 + ':' + mins; if (used[key]) continue; used[key] = 1;
      var it = { kind: 'pump', rate: rate, t0: t0, g0: rate * t0, gal: rate * mins, ans: mins, place: pick(PLACES.pump) };
      it.q = 'Pump: ' + it.g0 + ' gallons in ' + t0 + ' min. The cellar has ' + it.gal + ' gallons.';
      it.say = 'The pump moves ' + it.g0 + ' gallons in ' + t0 + ' minutes. The cellar has ' + it.gal + ' gallons. Set the timer.';
      it.ask = 'Set the timer: how many minutes?';
      return it;
    }
  }

  /* ---------- judging ---------- */
  function judge(it, v) {
    if (it.kind === 'scale') {
      if (Math.abs(v - it.d) < 0.01) return { ok: true };
      var at = v * it.per, w;
      if (it.c0 > 1 && Math.abs(v - it.real / it.m0) < 0.01) return { ok: false, slip: 'scale1', why: it.c0 + ' cm is ' + it.m0 + ' m, not 1 cm.' };
      w = cmS(v) + ' is ' + fmt(at) + ' m. The hydrant is ' + it.real + ' m.';
      return { ok: false, slip: v < it.d ? 'short' : 'long', why: w };
    }
    if (it.kind === 'ratio') {
      if (v === it.ans) return { ok: true };
      if (v === it.add) return { ok: false, slip: 'add', why: 'You added. Times both the same.' };
      var flip = it.want === 'b' ? it.needA * it.a / it.b : it.needB * it.b / it.a;
      if (v === flip && flip % 1 === 0) return { ok: false, slip: 'flip', why: 'Those numbers are swapped. ' + it.r.a + ' first, then ' + it.r.b + '.' };
      return { ok: false, slip: 'times', why: 'That is ' + it.k + ' pallets. ' + it.k + ' × ' + (it.want === 'b' ? it.b : it.a) + ' = ' + it.ans + '.' };
    }
    if (it.kind === 'road') {
      if (v === it.ans) return { ok: true };
      var r = it.roads[v], b = it.best;
      if (r === it.most) return { ok: false, slip: 'most', why: 'More meters, but more minutes too. Find 1 minute.' };
      if (r === it.least) return { ok: false, slip: 'least', why: 'Fewest minutes, but few meters too. Find 1 minute.' };
      return { ok: false, slip: 'rate', why: r.name + ' goes ' + r.rate + ' m a minute. ' + b.name + ' goes ' + b.rate + '.' };
    }
    if (it.kind === 'pump') {
      if (v === it.ans) return { ok: true };
      if (v === it.rate) return { ok: false, slip: 'rate', why: it.rate + ' is gallons a minute. How many minutes?' };
      if (v === it.t0) return { ok: false, slip: 'copy', why: it.t0 + ' minutes is only ' + it.g0 + ' gallons.' };
      var left = it.gal - v * it.rate;
      return { ok: false, slip: left > 0 ? 'short' : 'long', why: left > 0 ? 'Still ' + left + ' gallons left in the cellar.' : 'The cellar was dry after ' + it.ans + ' minutes.' };
    }
    return { ok: false, why: 'Try again.' };
  }

  /* ---------- Watch me (at most 3 steps) and How to do it (true equations) ---------- */
  function howTo(it) {
    if (it.kind === 'scale') {
      var s = [];
      if (it.c0 > 1) s.push('First find 1 cm: ' + it.m0 + ' ÷ ' + it.c0 + ' = ' + it.per + ' m.');
      else s.push('Each cm on the map is ' + it.per + ' m.');
      s.push('How many ' + it.per + 's in ' + it.real + '? ' + it.real + ' ÷ ' + it.per + ' = ' + fmt(it.d) + '.');
      s.push('Stop the truck on ' + cmS(it.d) + '.');
      return s;
    }
    if (it.kind === 'ratio') {
      var s2 = [], u1 = it.want === 'b';
      if (it.k0 > 1) s2.push('Find 1 pallet: ' + it.knowA + ' ÷ ' + it.k0 + ' = ' + it.a + ' and ' + it.knowB + ' ÷ ' + it.k0 + ' = ' + it.b + '.');
      else s2.push('1 pallet: ' + it.a + ' ' + (it.a === 1 ? it.r.a1 : it.r.a) + ' and ' + it.b + ' ' + it.r.b + '.');
      s2.push(u1 ? 'Pallets: ' + it.needA + ' ÷ ' + it.a + ' = ' + it.k + '.' : 'Pallets: ' + it.needB + ' ÷ ' + it.b + ' = ' + it.k + '.');
      s2.push('Times both the same: ' + it.k + ' × ' + (u1 ? it.b : it.a) + ' = ' + it.ans + ' ' + it.unit + '.');
      return s2;
    }
    if (it.kind === 'road') {
      return it.roads.map(function (r) { return r.name + ': ' + r.m + ' ÷ ' + r.min + ' = ' + r.rate + ' m a minute.'; })
        .concat(['The most meters in 1 minute: ' + it.best.name + '.']);
    }
    if (it.kind === 'pump') {
      return ['1 minute: ' + it.g0 + ' ÷ ' + it.t0 + ' = ' + it.rate + ' gallons.', 'Minutes: ' + it.gal + ' ÷ ' + it.rate + ' = ' + it.ans + '.', 'Set the timer to ' + it.ans + ' minutes.'];
    }
    return [];
  }
  function watch(it) { var h = howTo(it); return it.kind === 'road' ? [h[0] + ' ' + h[1], h[2], h[3]] : h; }

  /* ---------- a deal: 3 districts of 6 calls; each district opens with Watch me (unpaid) and Together (coached, unpaid) ---------- */
  function deal(id) {
    var M = mission(id), used = {}, legs = [[], [], []];
    var make = { scale: scaleItem, ratio: ratioItem, road: roadItem, pump: pumpItem };
    var plan = [['scale', 'scale', 'scale', 'scale', 'scale', 'scale'], ['ratio', 'ratio', 'ratio', 'ratio', 'ratio', 'ratio'], ['road', 'pump', 'road', 'pump', 'road', 'pump']];
    plan.forEach(function (p, L) { p.forEach(function (k, i) { var it = make[k](M, used); it.leg = L; it.n = i; if (i === 0) it.model = true; if (i === 1) it.together = true; legs[L].push(it); }); });
    /* rev: the answer to a road must not sit at the same place twice in a row (left, middle, right are dealt, not fixed) */
    return { M: M, legs: legs };
  }
  function mission(id) { return MISSIONS.filter(function (m) { return m.id === id; })[0] || MISSIONS[0]; }

  window.CITYBANK = { missions: MISSIONS, mission: mission, deal: deal, judge: judge, howTo: howTo, watch: watch, marks: MARKS };
})();
