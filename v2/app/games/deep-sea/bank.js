/* v2/app/games/deep-sea/bank.js: the questions of DEEP SEA EXPEDITION (seat ADV-DEEPSEA, 2026-12-25; GAMES-2-REBUILD.md adventure #12:
   "Deep Sea Expedition: Water navigation: submarine caves; decimal/measurement/coordinates unlock discoveries").
   Three dives, each the skill of one 2.0 lesson, taught the lesson's way:
     THE TRENCH (g4-math/dec5, MATH.FRAC.L05.04): read, write and compare decimals to thousandths. "Each place is 10 times smaller.
       Line up the points to compare." "Give 0.4 two zeros: 0.400."  Kinds: write (words -> the depth he sets), deep / shallow (pick a cave).
     THE AIR RUN (g4-math/adec5, MATH.OPS.L06.03): add and subtract decimals by lining up the points. "Points in one line. Add from the
       right." "Give the whole a point and zeros."  Kinds: add, sub (with and without regrouping).
     THE WRECK FIELD (g4-math/grid5, MATH.GEO.L05.x): name and plot points on a grid: across first, then up. "A is (3, 5): across 3, up 5."
       Kinds: plot (drive to the point), name (say the point), steps (from A to B on one line), corner (the 4th corner).
   Every likely mistake is named in 10 words or fewer (judge(it, ans).slip / .why); howTo(it) are the lesson's steps, true for this item.
   window.SEABANK = { dives, dive(id), deal(id), judge, howTo, watch, shown, again, fmt } */
(function () {
  'use strict';
  var rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var r3 = function (x) { return Math.round(x * 1000) / 1000; };
  /* a decimal as he would write it: no trailing zeros unless asked (fmt(2.5,2) -> "2.50") */
  function fmt(x, places) { var s = r3(x).toFixed(3); if (places == null) s = s.replace(/\.?0+$/, ''); else s = r3(x).toFixed(places); return s; }
  var PLACE = ['tenths', 'hundredths', 'thousandths'], ONE = ['tenth', 'hundredth', 'thousandth'];
  var places = function (x) { var s = fmt(x); return s.indexOf('.') < 0 ? 0 : s.length - s.indexOf('.') - 1; };

  /* ---------- dive 1: the trench (dec5) ---------- */
  function write() {
    var w = rnd(1, 9), p = pick([1, 2, 2, 3, 3, 3]), top = Math.pow(10, p), n;
    /* hundredths and thousandths often need a zero (25 thousandths = 0.025): that is the skill */
    do { n = p === 1 ? rnd(1, 9) : p === 2 ? pick([rnd(1, 9), rnd(11, 99)]) : pick([rnd(1, 9), rnd(11, 99), rnd(101, 999)]); } while (n % 10 === 0);
    var v = r3(w + n / top), words = w + ' and ' + n + ' ' + (n === 1 ? ONE[p - 1] : PLACE[p - 1]);
    return { dive: 'trench', input: 'num', kind: 'write', w: w, n: n, p: p, ans: v, words: words,
      q: 'Set the ballast to ' + words + ' km.', say: 'Set the ballast to ' + words + ' kilometres.' };
  }
  function cave(kind) {
    /* three cave floors with the same whole: one tenths, one hundredths, one thousandths. The longest number is often NOT the biggest. */
    var w = rnd(1, 6), list, tries = 0;
    do { var a = rnd(1, 9), b = rnd(1, 99), c = rnd(1, 999); if (b % 10 === 0) b++; if (c % 10 === 0) c++;
      list = [r3(w + a / 10), r3(w + b / 100), r3(w + c / 1000)]; tries++;
      var mx = Math.max.apply(null, list), mn = Math.min.apply(null, list), want = kind === 'deep' ? mx : mn;
      var longIs = list[2] === want, ok = new Set(list).size === 3 && list.every(function (x) { return Math.abs(x - want) >= 0.004 || x === want; });
    } while ((!ok || (longIs && tries < 30 && Math.random() < 0.8)) && tries < 60);
    list = shuffle(list.slice()); var ans = list.indexOf(kind === 'deep' ? Math.max.apply(null, list) : Math.min.apply(null, list));
    return { dive: 'trench', input: 'pick', kind: kind, list: list, ans: ans,
      q: kind === 'deep' ? 'The pearl bed is in the deepest cave. Steer into it.' : 'The sub must rest in the shallowest cave. Steer into it.',
      say: kind === 'deep' ? 'The pearls are in the deepest cave. Which floor is deepest?' : 'Rest in the shallowest cave. Which floor is least deep?' };
  }
  /* ---------- dive 2: the air run (adec5) ---------- */
  var ADD = [['The trip down takes {a} hours. The trip back takes {b} hours.', 'How many hours of air does the dive need?'],
    ['The first cable is {a} km. The second cable is {b} km.', 'How long are both cables together?'],
    ['The sub sank {a} km, then {b} km more.', 'How deep is the sub now?']];
  var SUB = [['The tank holds {a} hours of air. The dive uses {b} hours.', 'How many hours of air are left?'],
    ['The cable is {a} km long. The sub used {b} km of it.', 'How many km of cable are left?'],
    ['The sub is {a} km down. It rises {b} km.', 'How deep is the sub now?']];
  function air(kind, hard) {
    var a, b, t, n = 0;
    do { n++;
      /* one number in tenths, one in hundredths: lining up the points is the whole point */
      var x = r3(rnd(1, 8) + rnd(1, 9) / 10), y = r3(rnd(0, 4) + rnd(1, 99) / 100); if (Math.round(y * 100) % 10 === 0) y = r3(y + 0.01);
      if (kind === 'add') { if (Math.random() < 0.5) { a = x; b = y; } else { a = y; b = x; } }
      else { a = r3(x + rnd(1, 3)); b = y; }
      /* a hard take-away needs regrouping: the hundredths of the top are 0 */
      var reg = kind === 'sub' && Math.round(a * 100) % 10 < Math.round(b * 100) % 10;
    } while (n < 40 && ((kind === 'sub' && (a - b < 0.3)) || (hard && kind === 'sub' && !reg) || (kind === 'add' && r3(a + b) % 1 === 0)));
    t = pick(kind === 'add' ? ADD : SUB);
    var ans = r3(kind === 'add' ? a + b : a - b), fa = fmt(a), fb = fmt(b);
    return { dive: 'air', input: 'num', kind: kind, a: a, b: b, ans: ans, story: t[0].replace('{a}', fa).replace('{b}', fb), q: t[1],
      sum: fa + (kind === 'add' ? ' + ' : ' \u2212 ') + fb, say: t[0].replace('{a}', fa).replace('{b}', fb) + ' ' + t[1] };
  }
  /* ---------- dive 3: the wreck field (grid5), a 10 x 10 sonar grid ---------- */
  var THINGS = ['the old anchor', 'the ship\u2019s bell', 'a treasure chest', 'the lost diving helmet', 'a pearl shell', 'the ship\u2019s wheel', 'a brass compass', 'the wreck\u2019s lantern'];
  function pt(not) { var p, n = 0; do { p = { x: rnd(1, 9), y: rnd(1, 9) }; n++; } while (n < 50 && ((p.x === p.y) || (not || []).some(function (q) { return q.x === p.x && q.y === p.y; }))); return p; }
  function grid(kind) {
    var th = pick(THINGS), p, a, b, c;
    if (kind === 'plot') { p = pt(); return { dive: 'wreck', input: 'drive', kind: kind, ans: p, thing: th, q: 'Sonar found ' + th + ' at (' + p.x + ', ' + p.y + '). Drive there and drop the buoy.', say: th + ' is at ' + p.x + ', ' + p.y + '. Across ' + p.x + ', then up ' + p.y + '.' }; }
    if (kind === 'name') { p = pt(); return { dive: 'wreck', input: 'pair', kind: kind, ans: p, thing: th, q: 'The sonar shows ' + th + '. Name its point.', say: 'Name the point of ' + th + '. Across first, then up.' }; }
    if (kind === 'steps') { a = pt(); var same = Math.random() < 0.5 ? 'x' : 'y', d; do { d = rnd(2, 7) * (Math.random() < 0.5 ? -1 : 1); } while ((same === 'x' ? a.y + d : a.x + d) < 0 || (same === 'x' ? a.y + d : a.x + d) > 10);
      b = same === 'x' ? { x: a.x, y: a.y + d } : { x: a.x + d, y: a.y };
      return { dive: 'wreck', input: 'num', kind: kind, A: a, B: b, line: same === 'x' ? 'up' : 'across', ans: Math.abs(d), q: 'The cable runs from A (' + a.x + ', ' + a.y + ') to B (' + b.x + ', ' + b.y + '). How many steps long is it?', say: 'How many steps from A to B?' }; }
    /* corner: three corners of a rectangle, find the 4th */
    var x1 = rnd(1, 5), x2 = rnd(x1 + 2, 9), y1 = rnd(1, 5), y2 = rnd(y1 + 2, 9), cs = shuffle([{ x: x1, y: y1 }, { x: x2, y: y1 }, { x: x2, y: y2 }, { x: x1, y: y2 }]);
    return { dive: 'wreck', input: 'drive', kind: kind, given: cs.slice(0, 3), ans: cs[3], thing: 'the 4th corner', q: 'The old harbor wall is a rectangle. Three corners are lit. Drive to the 4th corner.', say: 'Drop the buoy at the fourth corner.' };
  }
  /* ---------- dives ---------- */
  var DIVES = [
    { id: 'trench', name: 'The Trench', lesson: 'g4-math/dec5', skill: 'MATH.FRAC.L05.04', goal: 'Write and compare decimals to thousandths. The sub goes to your depth.',
      model: 'write', together: 'deep', plan: ['write', 'deep', 'write', 'shallow', 'write'], make: function (k) { return k === 'write' ? write() : cave(k); } },
    { id: 'air', name: 'The Air Run', lesson: 'g4-math/adec5', skill: 'MATH.OPS.L06.03', goal: 'Line up the points to add and take away. The tank fills to your number.',
      model: 'add', together: 'sub', plan: ['add', 'sub', 'add', 'sub', 'subHard'], make: function (k) { return k === 'subHard' ? air('sub', true) : air(k); } },
    { id: 'wreck', name: 'The Wreck Field', lesson: 'g4-math/grid5', skill: 'MATH.GEO.L05.01', goal: 'Across first, then up. Drive the sub to the point.',
      model: 'plot', together: 'name', plan: ['plot', 'name', 'steps', 'corner', 'plot'], make: function (k) { return grid(k); } }
  ];
  function dive(id) { return DIVES.filter(function (d) { return d.id === id; })[0] || DIVES[0]; }
  function sig(it) { return JSON.stringify([it.kind, it.ans, it.list, it.a, it.b, it.A, it.given]); }
  function make(D, k, seen) { var it, n = 0; do { it = D.make(k); n++; } while (seen[sig(it)] && n < 60); seen[sig(it)] = 1; it.k = k; return it; }
  function deal(id) { var D = dive(id), seen = {}, plan = D.plan.slice(), last = plan.pop(); shuffle(plan); plan.push(last);
    return { model: Object.assign(make(D, D.model, seen), { model: true }), together: Object.assign(make(D, D.together, seen), { coach: true }), items: plan.map(function (k) { return make(D, k, seen); }) }; }
  function again(it) { var D = dive(it.dive), x, n = 0; do { x = D.make(it.k); x.k = it.k; n++; } while (sig(x) === sig(it) && n < 40); return x; }

  /* ---------- judging: the likely mistakes, named ---------- */
  var near = function (a, b) { return Math.abs(a - b) < 0.0005; };
  function judge(it, a) {
    var s = function (slip, why) { return { ok: false, slip: slip, why: why }; };
    if (it.input === 'pick') {
      if (a === it.ans) return { ok: true };
      var longest = it.list.reduce(function (m, x, i) { return places(x) > places(it.list[m]) ? i : m; }, 0);
      var other = it.list.indexOf(it.kind === 'deep' ? Math.min.apply(null, it.list) : Math.max.apply(null, it.list));
      if (a === other) return s('flip', it.kind === 'deep' ? 'Deepest is the biggest number.' : 'Shallowest is the smallest number.');
      if (a === longest) return s('long', 'More digits is not bigger. Give zeros and compare.');
      return s('place', 'Line up the points. Compare tenths, then hundredths.');
    }
    if (it.input === 'drive') {
      if (a && a.x === it.ans.x && a.y === it.ans.y) return { ok: true };
      if (a && a.x === it.ans.y && a.y === it.ans.x) return s('swap', 'Across first, then up.');
      if (a && (Math.abs(a.x - it.ans.x) + Math.abs(a.y - it.ans.y)) === 1) return s('count', 'Count the lines from 0. Off by one.');
      if (it.kind === 'corner') return s('corner', 'The 4th corner lines up with two lit corners.');
      return s('off', 'Across ' + it.ans.x + ', then up ' + it.ans.y + '.');
    }
    if (it.input === 'pair') {
      if (a && a.x === it.ans.x && a.y === it.ans.y) return { ok: true };
      if (a && a.x === it.ans.y && a.y === it.ans.x) return s('swap', 'Across first, then up.');
      if (a && (Math.abs(a.x - it.ans.x) + Math.abs(a.y - it.ans.y)) === 1) return s('count', 'Count the lines from 0. Off by one.');
      return s('off', 'Count across on the bottom first.');
    }
    a = +a; if (!isFinite(a)) return s('off', 'Type a number.');
    if (near(a, it.ans)) return { ok: true };
    if (it.kind === 'write') {
      if (near(a, it.w + it.n / Math.pow(10, String(it.n).length))) return s('zero', it.n + ' ' + PLACE[it.p - 1] + ' needs zeros to reach that place.');
      if (near(a, it.w + it.n)) return s('point', 'The point comes right after the whole number.');
      if (near(a % 1, it.ans % 1)) return s('whole', 'The whole number goes before the point.');
      return s('off', 'Ones, then the point, then the ' + PLACE[it.p - 1] + '.');
    }
    if (it.kind === 'steps') {
      var e = it.line === 'up' ? it.B.y : it.B.x, st = it.line === 'up' ? it.A.y : it.A.x;
      if (a === e) return s('end', 'That is where B is. Count the steps between.');
      if (a === e + st) return s('add', 'Take the smaller from the bigger.');
      if (Math.abs(a - it.ans) === 1) return s('count', 'Count the jumps, not the lines.');
      return s('off', 'Count the steps ' + it.line + ' from A to B.');
    }
    /* add / sub */
    var pa = places(it.a), pb = places(it.b), sh = function (x, d) { return x / Math.pow(10, d); };
    var mis = pa < pb ? (it.kind === 'add' ? sh(it.a, pb - pa) + it.b : sh(it.a, pb - pa) - it.b) : pb < pa ? (it.kind === 'add' ? it.a + sh(it.b, pa - pb) : it.a - sh(it.b, pa - pb)) : null;
    if (mis != null && near(a, r3(mis))) return s('ends', 'Line up the points, not the last digits.');
    if (it.kind === 'sub' && near(a, r3(it.a + it.b))) return s('op', 'Left means take away.');
    if (it.kind === 'add' && near(a, r3(Math.abs(it.a - it.b)))) return s('op', 'In all means add.');
    if (it.kind === 'sub') { /* smaller from bigger in each place: 6.50 - 2.75 -> 4.25 */
      var A = Math.round(it.a * 100), B = Math.round(it.b * 100), out = 0, m = 1;
      while (A > 0 || B > 0) { out += Math.abs(A % 10 - B % 10) * m; A = Math.floor(A / 10); B = Math.floor(B / 10); m *= 10; }
      if (near(a, out / 100)) return s('regroup', 'Top digit too small? Regroup from the left.'); }
    if (near(a * 10, it.ans) || near(a / 10, it.ans) || near(a * 100, it.ans)) return s('point', 'Right digits. Put the point under the points.');
    return s('off', 'Points in one line. Work from the right.');
  }
  /* what is right, shown in the world */
  function shown(it) {
    if (it.kind === 'write') return it.words + ' is ' + fmt(it.ans, it.p) + ' km.';
    if (it.input === 'pick') return (it.kind === 'deep' ? 'Deepest: ' : 'Shallowest: ') + fmt(it.list[it.ans]) + ' km. With zeros: ' + it.list.map(function (x) { return fmt(x, 3); }).join(', ') + '.';
    if (it.kind === 'add' || it.kind === 'sub') return it.sum + ' = ' + fmt(it.ans, Math.max(places(it.a), places(it.b))) + '.';
    if (it.kind === 'steps') return 'From ' + (it.line === 'up' ? it.A.y + ' to ' + it.B.y : it.A.x + ' to ' + it.B.x) + ' is ' + it.ans + ' steps.';
    return '(' + it.ans.x + ', ' + it.ans.y + '): across ' + it.ans.x + ', then up ' + it.ans.y + '.';
  }
  /* the lesson's own steps, made true for this item */
  function howTo(it) {
    if (it.kind === 'write') { var d = String(it.n).length, z = it.p - d;
      return ['Write the whole number: ' + it.w + '. Then the point.', it.n + ' ' + PLACE[it.p - 1] + ' must end in the ' + ONE[it.p - 1] + 's place.',
        z > 0 ? 'So put ' + (z === 1 ? 'a zero' : z + ' zeros') + ' first: .' + '0'.repeat(z) + it.n + '.' : 'Its digits fill the places: .' + it.n + '.', 'So: ' + fmt(it.ans, it.p) + '.']; }
    if (it.input === 'pick') return ['Each place is 10 times smaller.', 'Give them zeros so all have 3 places: ' + it.list.map(function (x) { return fmt(x, 3); }).join(', ') + '.',
      'Now compare like whole numbers.', (it.kind === 'deep' ? 'The biggest is deepest: ' : 'The smallest is shallowest: ') + fmt(it.list[it.ans], 3) + '.'];
    if (it.kind === 'add' || it.kind === 'sub') { var p = Math.max(places(it.a), places(it.b));
      return ['Give each the same places: ' + fmt(it.a, p) + ' and ' + fmt(it.b, p) + '.', 'Points in one line.', (it.kind === 'add' ? 'Add' : 'Take away') + ' from the right' + (it.kind === 'sub' ? '; regroup if the top digit is smaller.' : '.'),
        'Bring the point straight down: ' + fmt(it.a, p) + (it.kind === 'add' ? ' + ' : ' \u2212 ') + fmt(it.b, p) + ' = ' + fmt(it.ans, p) + '.']; }
    if (it.kind === 'steps') { var hi = it.line === 'up' ? Math.max(it.A.y, it.B.y) : Math.max(it.A.x, it.B.x), lo = it.line === 'up' ? Math.min(it.A.y, it.B.y) : Math.min(it.A.x, it.B.x);
      return ['A and B are on one line ' + it.line + '.', 'Look at the number that changes: ' + lo + ' and ' + hi + '.', 'Take the smaller from the bigger: ' + hi + ' \u2212 ' + lo + ' = ' + it.ans + '.']; }
    if (it.kind === 'corner') return ['The 4th corner is straight across from one lit corner, and straight up or down from another.',
      'Take its across number from one and its up number from the other.', 'So: (' + it.ans.x + ', ' + it.ans.y + ').'];
    return ['Start at 0, the corner.', 'Go across the bottom first: ' + it.ans.x + '.', 'Then go up: ' + it.ans.y + '.', 'Across, then up: (' + it.ans.x + ', ' + it.ans.y + ').'];
  }
  function watch(it) { return howTo(it); }
  window.SEABANK = { dives: DIVES, dive: dive, deal: deal, again: again, judge: judge, howTo: howTo, watch: watch, shown: shown, fmt: fmt, places: places };
})();
