/* v2/app/games/astro/bank.js: the questions of ASTRO MISSION (seat ADV-ASTRO, 2026-12-25; GAMES-2-REBUILD.md adventure #8:
   "Astro Mission: Flight/adventure: asteroid avoidance, satellite repair, planets; math and problem-solving").
   The skill of g8-math/exp9 (MATH.ALG.L09.02): "I can use the power rules, and write big and small numbers with powers of 10."
   The lesson's own words: "Times adds powers. ÷ takes away." "It is 5 × 10⁴. Four places." "It is 5 × 10⁻⁴. Small, so minus."
   Space in the game is a ladder of rings, 10⁻⁶ ... 10¹² km out; a power he works out IS the ring the warp drive jumps to.
     MISSION 1 THE ASTEROID BELT (power rules): mul (10ᵃ × 10ᵇ), div (10ᵃ ÷ 10ᵇ), pow ((10ᵖ)^q), zero (any number to the power 0).
     MISSION 2 THE SATELLITE RELAY (scientific notation): big (384,000 = 3.84 × 10^?), small (0.00052 = 5.2 × 10^?), out (write 2.5 × 10³ out).
     MISSION 3 THE PLANET RUN (working with them): times ((3 × 10⁴)(2 × 10⁵) = 6 × 10^?), howMany (how many times as far), far (the farthest
       of three, steered into; the biggest front number is often NOT the farthest).
   window.ASTROBANK = { missions, mission(id), deal(id), judge, howTo, watch, shown, again, sup, sci, num } */
(function () {
  'use strict';
  var rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var SUPS = { '-': '\u207b', 0: '\u2070', 1: '\u00b9', 2: '\u00b2', 3: '\u00b3', 4: '\u2074', 5: '\u2075', 6: '\u2076', 7: '\u2077', 8: '\u2078', 9: '\u2079' };
  function sup(n) { return String(n).split('').map(function (c) { return SUPS[c]; }).join(''); }
  function pw(b, n) { return b + sup(n); }
  function sci(c, k) { return c + ' \u00d7 10' + sup(k); }
  /* a number written out with commas (big) or a point (small): num(384000) -> "384,000", num(0.00052) -> "0.00052" */
  function num(x) { if (Math.abs(x) >= 1) return Math.round(x).toLocaleString('en-US'); var s = x.toFixed(12).replace(/0+$/, ''); return s; }
  var r9 = function (x) { return +(+x).toPrecision(9); };
  var COEF2 = [1.2, 1.5, 2.4, 2.5, 3.6, 3.84, 4.5, 5.2, 6.4, 7.5, 8.1, 9.3, 2.25, 1.75, 6.05];
  var ROCK = ['the ice rock', 'the iron rock', 'the comet camp', 'the crystal rock', 'the mining base', 'the old probe'];
  var SAT = ['the weather satellite', 'the radio satellite', 'the telescope', 'the moon relay', 'the map satellite'];
  var SMALL = ['a bolt', 'a wire', 'a sensor chip', 'a lens', 'a gear tooth'];

  /* ---------- mission 1: power rules ---------- */
  function rule(kind) {
    var a, b, p, q, ans, show, t = pick(ROCK);
    if (kind === 'mul') { do { a = rnd(2, 7); b = rnd(2, 6); } while (a + b > 12 || a * b === a + b); ans = a + b; show = pw(10, a) + ' \u00d7 ' + pw(10, b); }
    else if (kind === 'div') { do { a = rnd(5, 12); b = rnd(2, 7); } while (a - b < 1 || a === b || a + b === a - b); ans = a - b; show = pw(10, a) + ' \u00f7 ' + pw(10, b); }
    else if (kind === 'divNeg') { a = rnd(2, 5); do { b = rnd(a + 1, 9); } while (b - a > 6); ans = a - b; show = pw(10, a) + ' \u00f7 ' + pw(10, b); }
    else if (kind === 'pow') { do { p = rnd(2, 4); q = rnd(2, 3); } while (p * q > 12 || p * q === p + q); a = p; b = q; ans = p * q; show = '(' + pw(10, p) + ')' + sup(q); }
    else { a = rnd(2, 9) * (Math.random() < 0.5 ? 1 : 10) + rnd(1, 9); b = rnd(2, 9); ans = b; show = pw(a, 0) + ' \u00d7 ' + pw(10, b); }
    return { m: 'belt', input: 'pow', kind: kind, a: a, b: b, ans: ans, show: show, place: t,
      q: 'Jump to ' + t + '. Its ring: ' + show + ' = 10 to what power?',
      say: 'Jump to ' + t + '. What is the power of 10?' };
  }
  /* ---------- mission 2: scientific notation ---------- */
  function relay(kind) {
    var c = pick(COEF2), k, x, t;
    if (kind === 'big') { k = rnd(3, 9); x = r9(c * Math.pow(10, k)); t = pick(SAT);
      return { m: 'relay', input: 'pow', kind: kind, c: c, ans: k, x: x, place: t, q: t.charAt(0).toUpperCase() + t.slice(1) + ' is ' + num(x) + ' km away. ' + num(x) + ' = ' + c + ' \u00d7 10 to what power?', say: 'Write ' + num(x) + ' in scientific notation. What is the power of 10?' }; }
    if (kind === 'small') { k = -rnd(2, 6); x = r9(c * Math.pow(10, k)); t = pick(SMALL);
      return { m: 'relay', input: 'pow', kind: kind, c: c, ans: k, x: x, place: t, q: 'The repair needs ' + t + ' ' + num(x) + ' m wide. ' + num(x) + ' = ' + c + ' \u00d7 10 to what power?', say: 'Small, so minus. What is the power of 10?' }; }
    /* out: write it out (big or small) */
    var small = Math.random() < 0.4; c = pick([1.5, 2.5, 3.2, 4.8, 6.5, 7.2, 2.25, 3.75]); k = small ? -rnd(1, 4) : rnd(2, 6); x = r9(c * Math.pow(10, k)); t = small ? pick(SMALL) : pick(SAT);
    return { m: 'relay', input: 'num', kind: 'out', c: c, e: k, ans: x, place: t, q: small ? 'Cut ' + t + ' ' + sci(c, k) + ' m wide. Write the number out.' : 'Set the relay beam to ' + sci(c, k) + ' km. Write the number out.', say: 'Write ' + c + ' times 10 to the ' + k + ' out. Move the point.' };
  }
  /* ---------- mission 3: working with them ---------- */
  var PLANET = ['Mars', 'Jupiter', 'Saturn', 'the red dwarf', 'the ice giant', 'the comet', 'the blue planet', 'the ringed planet'];
  function run(kind) {
    if (kind === 'times') { var a, b, p, q; do { a = rnd(2, 4); b = rnd(2, 4); } while (a * b > 9); p = rnd(2, 6); q = rnd(2, 6);
      return { m: 'run', input: 'pow', kind: kind, a: a, b: b, p: p, r: q, ans: p + q, place: pick(PLANET), q: 'Fuel: (' + sci(a, p) + ') \u00d7 (' + sci(b, q) + ') = ' + (a * b) + ' \u00d7 10 to what power?', say: 'Multiply the front numbers. Then add the powers.' }; }
    if (kind === 'howMany') { var bb = pick([2, 3, 4]), m = pick([2, 3]), aa = bb * m, ss = rnd(2, 6), d = rnd(1, 3), pp = ss + d, P = pick(PLANET);
      return { m: 'run', input: 'num', kind: kind, a: aa, b: bb, p: pp, s: ss, ans: m * Math.pow(10, d), place: P, q: P.charAt(0).toUpperCase() + P.slice(1) + ' is ' + sci(aa, pp) + ' km away. The moon base is ' + sci(bb, ss) + ' km away. How many times as far is ' + P + '?', say: 'How many times as far? Divide the fronts, take away the powers.' }; }
    /* far: three planets; the one with the biggest front number usually has a smaller power */
    var ks = shuffle([rnd(5, 6), rnd(7, 8), rnd(9, 10)]), cs = ks.map(function () { return pick([1.2, 1.5, 2.3, 3.1, 4.2, 5.8, 6.7, 7.4, 8.6, 9.1]); }), names = shuffle(PLANET.slice()).slice(0, 3), mx = ks.indexOf(Math.max.apply(null, ks));
    var big = cs.indexOf(Math.max.apply(null, cs)); if (big === mx && Math.random() < 0.85) { var o = (mx + 1) % 3; var tmp = cs[o]; cs[o] = 9.6; cs[mx] = Math.min(tmp, 3.3); }
    var list = ks.map(function (k, i) { return { c: cs[i], k: k, name: names[i] }; });
    return { m: 'run', input: 'pick', kind: 'far', list: list, ans: mx, q: 'Fly to the farthest planet. Steer into its gate.', say: 'Which planet is farthest? Look at the powers first.' };
  }
  /* ---------- missions ---------- */
  var MISSIONS = [
    { id: 'belt', name: 'The Asteroid Belt', goal: 'Times adds powers. \u00f7 takes away. The answer is the ring you jump to.', model: 'mul', together: 'div', plan: ['mul', 'div', 'pow', 'zero', 'divNeg'], make: rule },
    { id: 'relay', name: 'The Satellite Relay', goal: 'Big numbers, plus powers. Small numbers, minus. Fix the relay.', model: 'big', together: 'small', plan: ['big', 'out', 'small', 'big', 'out'], make: relay },
    { id: 'run', name: 'The Planet Run', goal: 'Multiply, compare, and fly to the far planets.', model: 'times', together: 'far', plan: ['times', 'howMany', 'far', 'times', 'howMany'], make: run }
  ];
  function mission(id) { return MISSIONS.filter(function (m) { return m.id === id; })[0] || MISSIONS[0]; }
  function sig(it) { return JSON.stringify([it.kind, it.ans, it.a, it.b, it.c, it.p, it.r, it.e, it.list && it.list.map(function (x) { return x.c + 'e' + x.k; })]); }
  function make(M, k, seen) { var it, n = 0; do { it = M.make(k); n++; } while (seen[sig(it)] && n < 60); seen[sig(it)] = 1; it.k = k; return it; }
  function deal(id) { var M = mission(id), seen = {}, plan = M.plan.slice(), last = plan.pop(); shuffle(plan); plan.push(last);
    return { model: Object.assign(make(M, M.model, seen), { model: true }), together: Object.assign(make(M, M.together, seen), { coach: true }), items: plan.map(function (k) { return make(M, k, seen); }) }; }
  function again(it) { var M = mission(it.m), x, n = 0; do { x = M.make(it.k); x.k = it.k; n++; } while (sig(x) === sig(it) && n < 40); return x; }

  /* ---------- judging ---------- */
  var near = function (a, b) { return Math.abs(a - b) <= Math.abs(b) * 1e-9 + 1e-12; };
  function judge(it, a) {
    var s = function (slip, why) { return { ok: false, slip: slip, why: why }; };
    if (it.input === 'pick') { if (a === it.ans) return { ok: true }; var big = it.list.reduce(function (m, x, i) { return x.c > it.list[m].c ? i : m; }, 0);
      if (a === big) return s('front', 'Look at the powers first. Bigger power, farther.'); return s('power', 'The biggest power of 10 is farthest.'); }
    a = +a; if (!isFinite(a)) return s('off', 'Type a number.');
    if (it.input === 'pow') {
      if (a === it.ans) return { ok: true };
      if (it.kind === 'mul' && a === it.a * it.b) return s('times', 'Times adds the powers.');
      if (it.kind === 'times' && a === it.p * it.r) return s('times', 'Times adds the powers.');
      if ((it.kind === 'div' || it.kind === 'divNeg') && a === it.a + it.b) return s('add', '\u00f7 takes the powers away.');
      if ((it.kind === 'div' || it.kind === 'divNeg') && a === -it.ans) return s('sign', 'Take the second power from the first.');
      if (it.kind === 'pow' && a === it.a + it.b) return s('add', 'A power of a power: multiply them.');
      if (it.kind === 'zero' && (a === 0 || a === it.b - 1)) return s('zero', 'Any number to the power 0 is 1, not 0.');
      if (it.kind === 'zero' && a === it.b + 1) return s('one', 'It is 1 \u00d7 10' + sup(it.b) + '. Nothing to add.');
      if (it.kind === 'small' && a === -it.ans) return s('sign', 'Small, so minus.');
      if (it.kind === 'big' && a === -it.ans) return s('sign', 'Big, so plus.');
      if ((it.kind === 'big' || it.kind === 'small') && Math.abs(a - it.ans) === 1) return s('count', 'Count the places the point moves.');
      if (it.kind === 'big' && a === String(Math.round(it.x)).length) return s('count', 'Count places the point moves, not digits.');
      return s('off', it.kind === 'big' || it.kind === 'small' ? 'Move the point after the first digit. Count.' : 'Work out the powers again.');
    }
    if (near(a, it.ans)) return { ok: true };
    if (it.kind === 'out') {
      if (near(a, r9(it.c * Math.pow(10, -it.e)))) return s('sign', it.e < 0 ? 'Minus power: the point moves left.' : 'Plus power: the point moves right.');
      if (near(a, r9(it.c * Math.pow(10, it.e + 1))) || near(a, r9(it.c * Math.pow(10, it.e - 1)))) return s('count', 'Move the point exactly ' + Math.abs(it.e) + (Math.abs(it.e) === 1 ? ' place.' : ' places.'));
      var digits = String(it.c).replace('.', ''); if (it.e > 0 && near(a, +(digits + '0'.repeat(it.e)))) return s('zeros', 'Move the point. Do not just add zeros.');
      return s('off', 'Move the point ' + Math.abs(it.e) + (Math.abs(it.e) === 1 ? ' place ' : ' places ') + (it.e < 0 ? 'left.' : 'right.'));
    }
    if (it.kind === 'howMany') {
      if (near(a, it.a / it.b)) return s('power', 'Divide the fronts, then the powers of 10.');
      if (near(a, (it.a / it.b) * Math.pow(10, it.p + it.s))) return s('add', '\u00f7 takes the powers away.');
      if (near(a, it.p - it.s) || near(a, Math.pow(10, it.p - it.s))) return s('front', 'Divide the front numbers too.');
      return s('off', 'Fronts: ' + it.a + ' \u00f7 ' + it.b + '. Powers: take away.');
    }
    return s('off', 'Try again.');
  }
  function shown(it) {
    if (it.kind === 'mul') return it.show + ' = 10' + sup(it.ans) + ': ' + it.a + ' + ' + it.b + ' = ' + it.ans + '.';
    if (it.kind === 'div' || it.kind === 'divNeg') return it.show + ' = 10' + sup(it.ans) + ': ' + it.a + ' \u2212 ' + it.b + ' = ' + it.ans + '.';
    if (it.kind === 'pow') return it.show + ' = 10' + sup(it.ans) + ': ' + it.a + ' \u00d7 ' + it.b + ' = ' + it.ans + '.';
    if (it.kind === 'zero') return it.a + sup(0) + ' = 1, so ' + it.show + ' = 1 \u00d7 10' + sup(it.b) + ' = 10' + sup(it.b) + '.';
    if (it.kind === 'big' || it.kind === 'small') return num(it.x) + ' = ' + sci(it.c, it.ans) + '.';
    if (it.kind === 'out') return sci(it.c, it.e) + ' = ' + num(it.ans) + '.';
    if (it.kind === 'times') return '(' + sci(it.a, it.p) + ') \u00d7 (' + sci(it.b, it.r) + ') = ' + sci(it.a * it.b, it.ans) + '.';
    if (it.kind === 'howMany') return it.a + ' \u00f7 ' + it.b + ' = ' + it.a / it.b + '; 10' + sup(it.p) + ' \u00f7 10' + sup(it.s) + ' = 10' + sup(it.p - it.s) + '. So ' + num(it.ans) + ' times.';
    var f = it.list[it.ans]; return f.name + ': ' + sci(f.c, f.k) + ' km, the biggest power.';
  }
  function howTo(it) {
    if (it.kind === 'mul') return ['Times adds powers.', 'Add: ' + it.a + ' + ' + it.b + ' = ' + it.ans + '.', 'So ' + it.show + ' = 10' + sup(it.ans) + '.'];
    if (it.kind === 'div' || it.kind === 'divNeg') return ['\u00f7 takes away powers.', 'Take away: ' + it.a + ' \u2212 ' + it.b + ' = ' + it.ans + '.', 'So ' + it.show + ' = 10' + sup(it.ans) + '.'];
    if (it.kind === 'pow') return ['A power of a power: multiply.', 'Multiply: ' + it.a + ' \u00d7 ' + it.b + ' = ' + it.ans + '.', 'So ' + it.show + ' = 10' + sup(it.ans) + '.'];
    if (it.kind === 'zero') return ['Any number to the power 0 is 1: ' + it.a + sup(0) + ' = 1.', 'So ' + it.show + ' = 1 \u00d7 10' + sup(it.b) + '.', '1 times anything is itself: 10' + sup(it.b) + '. Power: ' + it.b + '.'];
    if (it.kind === 'big') return ['Big number, so the power is plus.', 'Put the point after the first digit: ' + it.c + '.', 'Count the places the point moved: ' + it.ans + '.', 'So ' + num(it.x) + ' = ' + sci(it.c, it.ans) + '.'];
    if (it.kind === 'small') return ['Small number, so the power is minus.', 'Put the point after the first digit that is not 0: ' + it.c + '.', 'Count the places the point moved: ' + (-it.ans) + '.', 'So ' + num(it.x) + ' = ' + sci(it.c, it.ans) + '.'];
    if (it.kind === 'out') return [it.e > 0 ? 'Plus power: move the point right.' : 'Minus power: move the point left.', 'Move it ' + Math.abs(it.e) + (Math.abs(it.e) === 1 ? ' place.' : ' places.') + ' Fill empty places with 0.', 'So ' + sci(it.c, it.e) + ' = ' + num(it.ans) + '.'];
    if (it.kind === 'times') return ['Multiply the front numbers: ' + it.a + ' \u00d7 ' + it.b + ' = ' + it.a * it.b + '.', 'Times adds powers: ' + it.p + ' + ' + it.r + ' = ' + it.ans + '.', 'So the answer is ' + sci(it.a * it.b, it.ans) + '.'];
    if (it.kind === 'howMany') return ['Divide the front numbers: ' + it.a + ' \u00f7 ' + it.b + ' = ' + it.a / it.b + '.', '\u00f7 takes away powers: ' + it.p + ' \u2212 ' + it.s + ' = ' + (it.p - it.s) + '.', it.a / it.b + ' \u00d7 10' + sup(it.p - it.s) + ' = ' + num(it.ans) + '.'];
    return ['Look at the powers of 10 first. Bigger power, farther.', 'Only if two powers are the same, look at the front numbers.', 'The biggest power is 10' + sup(it.list[it.ans].k) + ': ' + it.list[it.ans].name + '.'];
  }
  function watch(it) { return howTo(it); }
  window.ASTROBANK = { missions: MISSIONS, mission: mission, deal: deal, again: again, judge: judge, howTo: howTo, watch: watch, shown: shown, sup: sup, sci: sci, num: num };
})();
