/* v2/app/games/focus-cart/forms.js: THE DOWNHILL RUN's question kinds (seat G-CART, GAME LOOP FIRST, 2026-12-23).
   Every gate is still one times fact of the lesson's level (CARTBANK, the same facts and the same judge), asked four ways so the
   race is never the same card twelve times and he has to really know the fact, not the look of the card:
     fact   7 × 8 = ?            gates: 56 and the real look-alikes (FOCUS.lures: the next fact, 54 for 7 × 8, adding, digits turned)
     miss   7 × ? = 56           gates: the missing number and its neighbours (both sides, so the middle is never the tell)
     make   ? = 56               gates: three facts; the others make a number close to 56 and share no tell-tale factor
     story  7 boxes. 8 cones in each. How many cones?    gates: the product and its look-alikes, as in "fact"
   Right or wrong: "fact" and "story" ask CARTBANK.judge (SKYBANK.judge) itself; "miss" and "make" are checked against the product
   CARTBANK.judge names as right (so the bank stays the only source of the right number).
   The forms grow with him (GREAT-GAMES 6, variety and progression): the first race opens on plain facts, the stories come next,
   then the missing number and "which fact", and at higher pressure the turned-around kinds come more often.
   CARTFORMS.way(it, lv) is the lesson's own way for a fact (g3-math times1-4), for the "How to do it" card and the miss line.
   Load after bank.js. Node can read it (v2/tests/focus-run.js). */
(function (root) {
  var B = root.CARTBANK;
  function shuffle(a, rnd) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor((rnd || Math.random)() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function product(lv, i) { var j = B.judge(lv, i, '\u0000'); return Number(j.right); }
  /* the stories: short sentences (8 words or fewer, Grade 3), a group and how many in each; never 0 or 1 groups (that is not a story) */
  var STORY = [
    ['{a} boxes. {b} cones in each box.', 'How many cones?'],
    ['{a} rows of flags. {b} flags in each row.', 'How many flags?'],
    ['{a} karts. {b} stickers on each kart.', 'How many stickers?'],
    ['{a} laps. {b} pine trees on each lap.', 'How many trees?'],
    ['{a} teams. {b} boys on each team.', 'How many boys?'],
    ['{a} bags. {b} apples in each bag.', 'How many apples?'],
    ['{a} shelves. {b} seforim on each shelf.', 'How many seforim?'],
    ['{a} trays. {b} rolls on each tray.', 'How many rolls?']
  ];
  /* which kinds he may meet: by race (0 = his first race today) and pressure step (0 = warm-up) */
  function kinds(race, step, lv) {
    var w = race === 0 && step === 0 ? { fact: 6, story: 1 } : race === 0 ? { fact: 5, story: 2, miss: 1 } : step < 2 ? { fact: 4, story: 2, miss: 2, make: 1 } : { fact: 3, story: 2, miss: 3, make: 2 };
    var L = LEVELS[lv]; if (L) w[L.kind] = w.fact + 1;   /* YEAR-LONG LEVELS: the level's own gate is there from the first race */
    return w;
  }
  /* YEAR-LONG LEVELS (Meir 2026-12-23 6:40 PM, GAMES-2-REBUILD.md last section; G-CART, session_01RanvkmNQFv2F4bBDimMPvS, 2026-12-24).
     half.js maps g3-math times1-4 to this game; each level keeps the race and adds ONE gate that is the lesson's own way, so knowing the
     way is how he clears it, and starts on its own course (new ground from the first race):
       T1 times 0, 1, 2, 5, 10 (new learner)  skip  Count by 5: 5, 10, 15, ?          wrong gates: one step short, one step too far
       T2 times 3, 4, 6 (growing)            dbl   3 × 7 = 21. 6 × 7 = ?            wrong: forgot to double, one group too many
       T3 times 7, 8, 9 (growing)            near  10 × 8 = 80. 9 × 8 = ?           wrong: took away 1 (not one 8), one group off
       T4 every fact (fluent, older)          more  6 × 7 = 42. 7 × 7 = ?            wrong: added 1 (not one 7), added the other number */
  var LEVELS = {
    T1: { kind: 'skip', course: 0, mission: 'Count by 2s, 5s and 10s to find the answer.' },
    T2: { kind: 'dbl', course: 1, mission: 'Use a fact you know. Double it.' },
    T3: { kind: 'near', course: 2, mission: 'Start from a fact you know: 10, 5 or 4 rows.' },
    T4: { kind: 'more', course: 4, mission: 'Use the fact before. Add one more group.' }
  };
  /* the level's own gate: { kind, card, sub, say, items } or null (no fair one for this fact: the caller asks the plain fact) */
  function levelAsk(lv, i, kind, n, rnd) {
    var it = B.item(lv, i), a = it.a, b = it.b, p = product(lv, i), w = way(it, lv), k = w.k, c = w.cols, kp, card, q, say, bad = [];
    if (a === 0 || b === 0 || a === 1 || b === 1) return null;
    if (kind === 'skip') { if ([2, 5, 10].indexOf(k) < 0 || c < 3) return null;
      var seq = []; for (var j = 1; j < c; j++) seq.push(k * j);
      card = 'Count by ' + k + ': ' + seq.join(', ') + ', ...'; q = 'What comes next?'; say = 'Count by ' + k + '. ' + seq.join(', ') + '. What comes next?';
      bad = [[p - k, 'You counted ' + (c - 1) + ' times. Count ' + c + ' times: ' + p + '.'], [p + k, 'You counted ' + (c + 1) + ' times. Stop at ' + c + ': ' + p + '.'], [p - 2 * k, 'You counted ' + (c - 2) + ' times. Count ' + c + ' times: ' + p + '.'], [p + 2 * k, 'You counted ' + (c + 2) + ' times. Stop at ' + c + ': ' + p + '.']]; }
    else if (kind === 'dbl') { var h = k === 4 ? 2 : k === 6 ? 3 : k === 3 ? 2 : 0; if (!h) return null;
      kp = h * c; card = h + ' × ' + c + ' = ' + kp + '.'; q = k + ' × ' + c + ' = ?'; say = h + ' times ' + c + ' is ' + kp + '. What is ' + k + ' times ' + c + '?';
      bad = k === 3 ? [[kp, 'That is still 2 groups of ' + c + '. Add one more ' + c + ': ' + p + '.'], [kp + 2 * c, 'That is 4 groups of ' + c + '. 3 groups is ' + p + '.'], [c, 'That is 1 group of ' + c + '. 3 groups is ' + p + '.'], [kp + 1, 'Add one more ' + c + ', not 1: ' + p + '.'], [2 * p, 'That doubled 3 groups. 3 groups is ' + p + '.']]
        : [[kp, 'You did not double it yet. ' + kp + ' + ' + kp + ' = ' + p + '.'], [p + c, 'Double ' + kp + ' is ' + kp + ' + ' + kp + ' = ' + p + '.'], [p - c, 'Double ' + kp + ' is ' + kp + ' + ' + kp + ' = ' + p + '.'], [p + kp, 'Double ' + kp + ' is ' + kp + ' + ' + kp + ' = ' + p + '.']]; }
    else if (kind === 'near') { if (k === 9) { kp = 10 * c; card = '10 × ' + c + ' = ' + kp + '.'; q = '9 × ' + c + ' = ?'; bad = [[kp - 1, 'Take away one ' + c + ', not 1: ' + p + '.'], [kp + c, 'That is 11 groups of ' + c + '. 9 is one less than 10: ' + p + '.'], [p - c, 'That is 8 groups of ' + c + '. Take away just one ' + c + ': ' + p + '.'], [kp, 'That is 10 groups of ' + c + '. Take away one ' + c + ': ' + p + '.'], [p - 2 * c, 'That is 7 groups of ' + c + '. Take away just one ' + c + ': ' + p + '.']]; }
      else if (k === 8) { kp = 4 * c; card = '4 × ' + c + ' = ' + kp + '.'; q = '8 × ' + c + ' = ?'; bad = [[kp + 4, 'Double ' + kp + ', do not add 4: ' + p + '.'], [p + c, 'That is 9 groups of ' + c + '. Double ' + kp + ' is ' + p + '.'], [p - c, 'That is 7 groups of ' + c + '. Double ' + kp + ' is ' + p + '.'], [p + 2 * c, 'That is 10 groups of ' + c + '. Double ' + kp + ' is ' + p + '.']]; }
      else if (k === 7) { kp = 5 * c; card = '5 × ' + c + ' = ' + kp + '.'; q = '7 × ' + c + ' = ?'; bad = [[kp + 2, 'Add 2 more ' + c + 's, not 2: ' + p + '.'], [p + c, 'That is 8 groups of ' + c + '. 5 and 2 more is 7: ' + p + '.'], [p - c, 'That is 6 groups of ' + c + '. 5 and 2 more is 7: ' + p + '.'], [2 * kp, 'That is 10 groups of ' + c + '. Add just 2 more ' + c + 's: ' + p + '.']   /* FIX-RUN-DEAL 70f0454fe: a real distinct slip (5 groups doubled), not a second 8 groups, so the right answer can be smallest */]; }
      else return null;
      say = (card + ' ' + q).replace(/×/g, 'times').replace('= ?', 'is what?'); }
    else if (kind === 'more') { var m = Math.max(a, b), o = Math.min(a, b); if (m < 3) return null;
      kp = (m - 1) * o; card = (m - 1) + ' × ' + o + ' = ' + kp + '.'; q = m + ' × ' + o + ' = ?'; say = (m - 1) + ' times ' + o + ' is ' + kp + '. What is ' + m + ' times ' + o + '?';
      bad = [[kp + 1, 'One more group is one more ' + o + ', not 1: ' + p + '.'], [kp + m, 'Add one ' + o + ', not ' + m + ': ' + p + '.'], [kp, 'That is still ' + (m - 1) + ' groups of ' + o + '. Add one ' + o + ': ' + p + '.'], [p + o, 'That is ' + (m + 1) + ' groups of ' + o + '. Add just one ' + o + ': ' + p + '.']]; }
    else return null;
    var seen = {}; seen[p] = 1; n = Math.max(1, Math.min(2, n || 2));
    bad = bad.filter(function (x) { if (x[0] < 1 || seen[x[0]]) return false; seen[x[0]] = 1; return true; });
    /* where the right number sits (smallest, middle, biggest) is chosen first, so its size is never the tell */
    var lo = shuffle(bad.filter(function (x) { return x[0] < p; }), rnd), hi = shuffle(bad.filter(function (x) { return x[0] > p; }), rnd), modes = [];
    if (n === 1) { bad = shuffle(bad, rnd).slice(0, 1); }
    else { if (lo.length && hi.length) modes.push([lo[0], hi[0]]); if (hi.length >= 2) modes.push(hi.slice(0, 2)); if (lo.length >= 2) modes.push(lo.slice(0, 2));
      if (!modes.length) return null; bad = modes[Math.floor(rnd() * modes.length)]; }
    var items = [{ v: String(p), right: true, why: '' }].concat(bad.map(function (x) { return { v: String(x[0]), right: false, why: x[1] }; }));
    return { kind: kind, it: it, p: p, card: card, q: q, sub: q, say: say, items: shuffle(items, rnd) };   /* shown like a story: what he knows, then the question */
  }
  function pickKind(w, last, rnd) {   /* never the same kind 3 times running (unless only facts are open) */
    var ks = Object.keys(w).filter(function (k) { return !(last.length >= 2 && last[last.length - 1] === k && last[last.length - 2] === k && Object.keys(w).length > 1); });
    var tot = ks.reduce(function (s, k) { return s + w[k]; }, 0), r = (rnd || Math.random)() * tot;
    for (var i = 0; i < ks.length; i++) { r -= w[ks[i]]; if (r < 0) return ks[i]; }
    return ks[ks.length - 1];
  }
  /* one gate: { kind, card, sub, say, items: [{ v, right, why }] } with n + 1 items (n look-alikes) */
  function ask(lv, i, kind, n, close, rnd) {
    rnd = rnd || Math.random; n = Math.max(1, Math.min(2, n || 2));
    var it = B.item(lv, i), a = it.a, b = it.b, p = product(lv, i);
    if (kind === 'skip' || kind === 'dbl' || kind === 'near' || kind === 'more') { var lq = levelAsk(lv, i, kind, n, rnd); if (lq) return lq; kind = 'fact'; }
    if ((kind === 'miss' || kind === 'make') && (a === 0 || b === 0)) kind = 'fact';   /* "0 × ? = 0" has many right answers */
    if (kind === 'story' && (a < 2 || b < 2)) kind = 'fact';   /* "1 box" or "0 cones in each" is not a real story */
    if (kind === 'fact' || kind === 'story') {
      /* the place of the right number among the gates (smallest, middle, biggest) is chosen first; up to 10 deals to find it */
      var want = Math.floor(rnd() * (n + 1)), row = null;
      for (var t = 0; t < 10; t++) { var rr = B.row(lv, i, n, close, rnd), vs = rr.map(function (x) { return Number(x.v); }).sort(function (u, w) { return u - w; });
        if (!row) row = rr; if (vs.indexOf(p) === want) { row = rr; break; } }
      var items = row.map(function (x) { return { v: String(x.v), right: !!B.judge(lv, i, x.v).ok, why: x.why || '' }; });
      if (kind === 'fact') return { kind: kind, it: it, p: p, card: a + ' × ' + b + ' = ?', sub: 'Fly through the answer.', say: a + ' times ' + b, items: items };
      var s = STORY[Math.floor(rnd() * STORY.length)], t1 = s[0].replace('{a}', a).replace('{b}', b);
      return { kind: kind, it: it, p: p, card: t1, q: s[1], sub: s[1], say: t1 + ' ' + s[1], items: items };
    }
    if (kind === 'miss') {
      var hideB = rnd() < 0.5, known = hideB ? a : b, gone = hideB ? b : a;
      var pool = [gone - 2, gone - 1, gone + 1, gone + 2].filter(function (x) { return x >= 1 && x <= 10 && x * known !== p; });
      var lo = shuffle(pool.filter(function (x) { return x < gone; }), rnd), hi = shuffle(pool.filter(function (x) { return x > gone; }), rnd), pick = [];
      /* where the right number sits is chosen first (smallest, middle or biggest), so its place among the gates is never the tell */
      var modes = []; if (lo.length && hi.length) modes.push('mid'); if (lo.length >= 2) modes.push('top'); if (hi.length >= 2) modes.push('bottom');
      var mode = n >= 2 && modes.length ? modes[Math.floor(rnd() * modes.length)] : null;
      pick = mode === 'mid' ? [lo[0], hi[0]] : mode === 'top' ? lo.slice(0, 2) : mode === 'bottom' ? hi.slice(0, 2) : shuffle(pool, rnd).slice(0, n);
      var why = function (x) { return known + ' × ' + x + ' = ' + known * x + ', not ' + p + '.'; };
      var its = [{ v: String(gone), right: true, why: '' }].concat(pick.map(function (x) { return { v: String(x), right: false, why: why(x) }; }));
      return { kind: kind, it: it, p: p, card: hideB ? a + ' × ? = ' + p : '? × ' + b + ' = ' + p, sub: 'Which number is missing?', say: (hideB ? a + ' times what' : 'What times ' + b) + ' is ' + p + '?', items: shuffle(its, rnd) };
    }
    /* make: the right fact (sometimes turned around) and facts that make a number near p, none sharing both a factor and a neighbour */
    var near = [], taught = { T1: [2, 5, 10], T2: [2, 3, 4, 5, 6, 10] }[lv];   /* a look-alike uses a table he has been taught */
    for (var x = 2; x <= 10; x++) for (var y = x; y <= 10; y++) { var q = x * y; if (taught && taught.indexOf(x) < 0 && taught.indexOf(y) < 0) continue; if (q === p || Math.abs(q - p) > Math.max(8, p * 0.25)) continue; if ((x === a && y === b) || (x === b && y === a)) continue; near.push([x, y]); }
    near = shuffle(near, rnd);
    var chosen = [];
    for (var k = 0; k < near.length && chosen.length < n; k++) {
      var f = near[k], dup = chosen.some(function (c) { return c[0] * c[1] === f[0] * f[1]; });
      /* no structure tell: a look-alike may share at most one number with the right fact, and the two look-alikes share none */
      var share = [a, b].filter(function (z) { return f.indexOf(z) >= 0; }).length;
      var twin = chosen.some(function (c) { return c.indexOf(f[0]) >= 0 || c.indexOf(f[1]) >= 0; });
      if (!dup && share <= 1 && !twin) chosen.push(f);
    }
    if (chosen.length < n) return ask(lv, i, 'fact', n, close, rnd);   /* no fair look-alike facts (1 × 1): ask the plain fact */
    /* the right fact's product is not always the middle one: re-deal toward a chosen place (up to 10 tries) */
    var wantM = Math.floor(rnd() * (chosen.length + 1));
    for (var tt = 0; tt < 10; tt++) { var ps = chosen.map(function (c) { return c[0] * c[1]; }).concat([p]).sort(function (u, w) { return u - w; }); if (ps.indexOf(p) === wantM) break;
      var alt = []; near = shuffle(near, rnd);
      for (var k2 = 0; k2 < near.length && alt.length < n; k2++) { var f2 = near[k2], d2 = alt.some(function (c) { return c[0] * c[1] === f2[0] * f2[1]; }), s2 = [a, b].filter(function (z) { return f2.indexOf(z) >= 0; }).length, w2 = alt.some(function (c) { return c.indexOf(f2[0]) >= 0 || c.indexOf(f2[1]) >= 0; }); if (!d2 && s2 <= 1 && !w2) alt.push(f2); }
      if (alt.length === chosen.length) chosen = alt; }
    var show = function (f) { return rnd() < 0.5 ? f[0] + ' × ' + f[1] : f[1] + ' × ' + f[0]; };
    var r1 = rnd() < 0.5 ? a + ' × ' + b : b + ' × ' + a;
    var its2 = [{ v: r1, right: true, why: '' }].concat(chosen.map(function (f) { return { v: show(f), right: false, why: show(f) + ' = ' + f[0] * f[1] + ', not ' + p + '.' }; }));
    return { kind: 'make', it: it, p: p, card: '? = ' + p, sub: 'Which fact makes ' + p + '?', say: 'Which fact makes ' + p + '?', items: shuffle(its2, rnd) };
  }
  /* is this gate right? fact/story: the bank's judge; miss/make: against the product the judge names */
  function check(lv, i, q, v) {
    if (q.kind === 'fact' || q.kind === 'story') return !!B.judge(lv, i, v).ok;
    if (LEVEL_KINDS.indexOf(q.kind) >= 0) return Number(v) === product(lv, i);
    var p = product(lv, i);
    if (q.kind === 'miss') { var known = /^\?/.test(q.card) ? q.it.b : q.it.a; return Number(v) * known === p && Number(v) === (/^\?/.test(q.card) ? q.it.a : q.it.b); }
    var m = /^(\d+) × (\d+)$/.exec(String(v)); return !!m && Number(m[1]) * Number(m[2]) === p && [q.it.a, q.it.b].sort().join() === [Number(m[1]), Number(m[2])].sort().join();
  }
  /* THE LESSON'S WAY (g3-math times1-4): 9 = ten rows take away one; 8 = times 4 then double; 7 = 5 rows and 2 more rows; 6 = times 3
     then double; 4 = double and double again; 3 = double and one more; 5 = half of 10; 10 = put a 0 after it; 2 = double; 1 and 0 */
  function way(it, lv) {
    var a = it.a, b = it.b, T = { T1: [10, 5, 2, 1, 0], T2: [6, 4, 3], T3: [9, 8, 7] }[lv] || [9, 8, 7, 6, 4, 3, 5, 2, 10, 1, 0];
    var k = T.filter(function (n) { return n === a || n === b; })[0]; if (k == null) k = Math.min(a, b); if (a === 0 || b === 0) k = 0;
    var c = k === a ? b : a, r = a * b;
    switch (k) {
      case 0: return { k: 0, rows: 0, cols: c, steps: ['Times 0 is always 0.', a + ' × ' + b + ' = 0.'] };
      case 1: return { k: 1, rows: 1, cols: c, steps: ['1 row of ' + c + ' is just ' + c + '.'] };
      case 2: return { k: 2, rows: 2, cols: c, steps: ['Double ' + c + '.', c + ' + ' + c + ' = ' + r + '.'] };
      case 5: return { k: 5, rows: 5, cols: c, steps: ['10 × ' + c + ' = ' + 10 * c + '.', 'Half of ' + 10 * c + ' is ' + r + '.'] };
      case 10: return { k: 10, rows: 10, cols: c, steps: ['Write ' + c + '. Put a 0 after it.', 'That is ' + r + '.'] };
      case 3: return { k: 3, rows: 3, cols: c, split: 2, steps: ['Double ' + c + ' is ' + 2 * c + '.', 'Add one more ' + c + ': ' + r + '.'] };
      case 4: return { k: 4, rows: 4, cols: c, split: 2, steps: ['Double ' + c + ' is ' + 2 * c + '.', 'Double ' + 2 * c + ' is ' + r + '.'] };
      case 6: return { k: 6, rows: 6, cols: c, split: 3, steps: ['3 × ' + c + ' is ' + 3 * c + '.', 'Double ' + 3 * c + ' is ' + r + '.'] };
      case 7: return { k: 7, rows: 7, cols: c, split: 5, steps: ['5 × ' + c + ' is ' + 5 * c + '. 2 × ' + c + ' is ' + 2 * c + '.', 5 * c + ' + ' + 2 * c + ' = ' + r + '.'] };
      case 8: return { k: 8, rows: 8, cols: c, split: 4, steps: ['4 × ' + c + ' is ' + 4 * c + '.', 'Double ' + 4 * c + ' is ' + r + '.'] };
      case 9: return { k: 9, rows: 9, cols: c, steps: ['10 × ' + c + ' is ' + 10 * c + '.', 'Take away one ' + c + ': ' + r + '.'] };
    }
    return { k: a, rows: a, cols: b, steps: [a + ' rows of ' + b + ' is ' + r + '.'] };
  }
  var LEVEL_KINDS = ['skip', 'dbl', 'near', 'more'];
  root.CARTFORMS = { LEVELS: LEVELS, ask: ask, check: check, kinds: kinds, pickKind: pickKind, way: way, product: product, STORY: STORY };
})(typeof window !== 'undefined' ? window : globalThis);
