/* Midbar Dash: THE LEARNING ENGINE (MIDBAR-DASH prompt, PART 2). Pure logic, no drawing: the game (game.js), the tests
   (tests/lib/midbardash.js) and the proof-sheet tool use the same code.
   - teach before test: a new item is met (see, hear, say, trace) before its first gate, and that gate is errorless (the right lane glows)
   - at most 3 new items per run, only items whose LK.KRI step he has reached
   - each item climbs a ladder as its strength (0-5) grows; spacing: 10 min, 1 day, 3 days, 1 week, 2 weeks, 1 month
   - strength 3 or more only when he was right on two different days; a miss drops it back one or two steps
   - 2 misses on one item: a hint gate (glow), then a calm re-teach, then an easier gate; never 3 misses in a row
   - stars measure knowing: 1 every item met, 2 = 80% at strength 3+, 3 = all strong and one clean run; the next level opens at 2 stars
   - sound-twins never share a listening gate; saved progress stays under 4,000 characters. */
(function (root) {
  'use strict';
  var D = root.MD_DATA || (typeof require === 'function' ? require('./data.js') : null);
  var MIN = 60000, DAY = 86400000, EPOCH = Date.UTC(2026, 0, 1);
  var GAP = [0, 10 * MIN, DAY, 3 * DAY, 7 * DAY, 14 * DAY, 30 * DAY];   /* GAP[s] after reaching strength s; GAP[6] after a right answer at 5 */
  var MAX_SAVE = 4000, NEW_MAX = 3;
  function minOf(ms) { return Math.round((ms - EPOCH) / MIN); }
  function msOf(m) { return EPOCH + m * MIN; }
  function dayOf(ms) { var d = new Date(ms); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - EPOCH) / DAY); }
  /* a seeded random so a run can be replayed in a test */
  function rng(seed) { var s = (seed >>> 0) || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function shuffle(a, R) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------------- progress (saved on his record) ---------------- */
  function fresh() { return { v: 1, it: {}, lv: {}, cur: '', fm: 0, rn: '', pl: 0, n: 0, lt: 0, bs: {}, tr: '', sw: '', wc: '' }; }
  function load(p) { var P = fresh(); if (p && typeof p === 'object' && p.v === 1) { ['it', 'lv'].forEach(function (k) { if (p[k] && typeof p[k] === 'object') P[k] = p[k]; }); ['cur', 'rn'].forEach(function (k) { if (typeof p[k] === 'string') P[k] = p[k]; }); P.fm = p.fm ? 1 : 0; P.pl = p.pl ? 1 : 0; P.n = +p.n || 0;
      /* the fun layer (part 2): light he has collected, his best streak on each level, the trail he runs with */
      P.sw = typeof p.sw === 'string' ? p.sw.replace(/[^W0-9]/g, '').slice(0, 24) : ''; P.wc = typeof p.wc === 'string' ? p.wc.replace(/[^W0-9]/g, '').slice(0, 24) : '';   /* worlds he has been told the story of, worlds he has finished */
      P.lt = Math.max(0, Math.min(99999, +p.lt || 0)); P.tr = typeof p.tr === 'string' ? p.tr.slice(0, 12) : ''; if (p.bs && typeof p.bs === 'object') { P.bs = {}; Object.keys(p.bs).forEach(function (k) { if (D.level(k)) P.bs[k] = Math.max(0, Math.min(999, p.bs[k] | 0)); }); } }
    Object.keys(P.it).forEach(function (k) { if (!D.items[k] || !Array.isArray(P.it[k])) delete P.it[k]; }); return P; }
  function st(P, id) { var a = P.it[id]; return a ? { s: a[0] | 0, due: a[1] | 0, rd: a[2] | 0, miss: a[3] | 0, met: a[4] | 0 } : { s: 0, due: 0, rd: -1, miss: 0, met: 0 }; }
  function put(P, id, x) { P.it[id] = [x.s, x.due, x.rd, x.miss, x.met]; }
  function met(P, id) { return !!st(P, id).met; }
  function strength(P, id) { return st(P, id).s; }
  function meet(P, id, now) { var x = st(P, id); if (!x.met) { x.met = 1; x.due = minOf(now); } put(P, id, x); }
  /* a right answer moves the item forward; strength 3+ needs a right answer on a second day */
  function right(P, id, now) { var x = st(P, id), today = dayOf(now); x.met = 1;
    var s = Math.min(5, x.s + 1); if (s >= 3 && x.rd === today && x.s < 3) s = x.s >= 2 ? 2 : s;
    var gap = x.s >= 5 ? GAP[6] : GAP[s] || GAP[1]; if (s === 2 && x.s === 2) gap = GAP[2];
    x.s = s; x.due = minOf(now + gap); x.rd = today; put(P, id, x); return x.s; }
  function wrong(P, id, now) { var x = st(P, id); x.met = 1; x.s = x.s >= 3 ? x.s - 2 : Math.max(0, x.s - 1); x.due = minOf(now); x.miss = Math.min(99, x.miss + 1); put(P, id, x); return x.s; }
  function due(P, id, now) { var x = st(P, id); return x.met && x.due <= minOf(now); }

  /* ---------------- levels, stars, what is open ---------------- */
  function world(id) { return D.worlds.filter(function (w) { return w.id === id; })[0]; }
  function allLevels() { var out = []; D.worlds.forEach(function (w) { w.levels.forEach(function (l) { out.push(l); }); }); return out; }
  function stars(P, lid) { var lv = D.level(lid); if (!lv) return 0; var it = lv.items, f = P.lv[lid] | 0;
    if (!it.every(function (i) { return met(P, i); })) return 0;
    var strong = it.filter(function (i) { return strength(P, i) >= 3; }).length;
    if (strong === it.length && (f & 2)) return 3; if (strong >= Math.ceil(0.8 * it.length)) return 2; return 1; }
  function placed(P, lid) { return !!((P.lv[lid] | 0) & 1); }
  /* a level is open when it is the first, he was placed there, or the level before reached 2 stars once (flag 4: it stays open) */
  function open(P, lid) { var L = allLevels(), i = L.map(function (l) { return l.id; }).indexOf(lid); if (i < 0) return false; if (i === 0) return true;
    if ((P.lv[lid] | 0) & 5) return true; return stars(P, L[i - 1].id) >= 2; }
  function opened(P) { var L = allLevels(); for (var i = 1; i < L.length; i++) if (!((P.lv[L[i].id] | 0) & 4) && stars(P, L[i - 1].id) >= 2) P.lv[L[i].id] = (P.lv[L[i].id] | 0) | 4; }
  /* the level he plays when he presses Play: the first open level that is not yet at 2 stars */
  function current(P) { var L = allLevels(); opened(P); var todo = function (id) { return open(P, id) && stars(P, id) < 2 && !placed(P, id); };
    if (P.cur && D.level(P.cur) && todo(P.cur)) return P.cur;
    for (var i = 0; i < L.length; i++) { if (todo(L[i].id) && !L[i].review) return L[i].id; }
    for (i = 0; i < L.length; i++) { if (todo(L[i].id)) return L[i].id; } var last = null; L.forEach(function (l) { if (open(P, l.id)) last = l.id; }); return last || L[0].id; }
  function stepIndex(step) { return D.steps.indexOf(step); }
  function levelStepIndex(lid) { var lv = D.level(lid); if (!lv) return -1; if (!lv.review) return stepIndex(lv.step);
    var m = -1; lv.from.forEach(function (f) { m = Math.max(m, stepIndex(D.level(f).step)); }); return m; }
  /* an item may be used (as an answer or a choice) only once its step is reached: never test what was not taught */
  function reachable(lid, id) { var it = D.items[id]; return it && stepIndex(it.step) <= levelStepIndex(lid); }

  /* ---------------- gates ---------------- */
  /* the ladder (PART 2.3): 1 the right one glows, 2 clearly different, 3 close (never twins), 4 the other direction, 5 builder, 6 at speed */
  function ladder(s) { return Math.min(6, s + 1); }
  function kindsFor(item, step, wid) { var w = world(wid) || D.worlds[0], it = D.items[item], k = w.kinds; if (it.kind === 'rule') return ['rule']; if (it.kind === 'phrase') return ['mean']; if (it.kind === 'order') return ['build'];
    /* every gate is real reading (HoS 2026-11-30: "not match the aleph to the aleph"): he hears it and finds it, or sees it and says
       what it is, or builds it. "look" is never a shape-to-same-shape match: he HEARS it and must find it among its look-alikes. */
    if (step <= 2) return ['hear', 'name'];
    if (step === 3) return hasLooks(item) ? ['look', 'hear'] : ['hear', 'name'];
    if (step === 4) return ['name', 'hear'];
    if (step === 5) return (it.kind === 'syl' || (it.kind === 'word' && it.tiles)) && k.indexOf('build') >= 0 ? ['build', 'name'] : (hasLooks(item) ? ['look', 'name'] : ['name', 'hear']);
    return hasLooks(item) ? ['hear', 'look'] : ['hear', 'name']; }
  function hasLooks(id) { return D.looks.some(function (g) { return g.ids.indexOf(id) >= 0; }); }
  function looksOf(id) { var out = []; D.looks.forEach(function (g) { if (g.ids.indexOf(id) >= 0) g.ids.forEach(function (x) { if (x !== id && out.indexOf(x) < 0) out.push(x); }); }); return out; }
  function tellOf(a, b) { var g = D.looks.filter(function (g) { return g.ids.indexOf(a) >= 0 && g.ids.indexOf(b) >= 0; })[0]; return g ? g.tell : ''; }
  function okWith(list, c) { for (var i = 0; i < list.length; i++) if (D.twins(list[i], c)) return false; return true; }
  /* is b clearly different from a? (a different look-alike family; for syllables a different letter AND a different nekuda) */
  function clear(a, b) { var A = D.items[a], B = D.items[b]; if (looksOf(a).indexOf(b) >= 0) return false;
    if (A.kind === 'syl' && B.kind === 'syl') return A.letter !== B.letter && A.nek !== B.nek && looksOf(A.letter).indexOf(B.letter) < 0 && looksOf('n.' + A.nek).indexOf('n.' + B.nek) < 0;
    return true; }
  function close(a, b) { var A = D.items[a], B = D.items[b]; if (looksOf(a).indexOf(b) >= 0) return true;
    if (A.kind === 'syl' && B.kind === 'syl') return A.letter === B.letter || A.nek === B.nek || looksOf(A.letter).indexOf(B.letter) >= 0; return false; }
  /* the pool of choices: the same kind of item, already reachable at this level; met ones first */
  function pool(P, lid, id) { var A = D.items[id], lv = D.level(lid), w = world(lv.world), all = [];
    D.order.forEach(function (x) { var X = D.items[x]; if (x === id || X.kind !== A.kind || !reachable(lid, x)) return; if (A.kind === 'phrase' && !!X.part !== !!A.part) return;   /* a word part (a letter like ם, "them or their") never sits with whole words (אֹתָם, "them"): both would be right */ if (A.kind === 'nek' && (X.id === 'n.shuruk') !== (A.id === 'n.shuruk') && A.id !== 'n.shuruk') { /* Shuruk is a Vav, shown alone */ } all.push(x); });
    /* words and phrases (Worlds 3-6): the other choices come from his own level first, then his own world, so they are as close as can be */
    if (A.kind === 'phrase' || A.kind === 'word') { var sameLv = all.filter(function (x) { return lv.items.indexOf(x) >= 0; }), sameW = all.filter(function (x) { return w.levels.some(function (l) { return l.items.indexOf(x) >= 0; }); });
      all = sameLv.length >= 2 ? sameLv.concat(sameW.filter(function (x) { return sameLv.indexOf(x) < 0; })) : sameW.length >= 2 ? sameW : all; }
    return all.sort(function (x, y) { var lx = lv.items.indexOf(x) >= 0 ? 1 : 0, ly = lv.items.indexOf(y) >= 0 ? 1 : 0; return (ly - lx) * 2 + ((met(P, y) ? 1 : 0) - (met(P, x) ? 1 : 0)); }); }
  function pickChoices(P, lid, id, step, n, kind, R) {
    var base = pool(P, lid, id), out = [id], want;
    if (kind === 'look' && step >= 3) want = looksOf(id).filter(function (x) { return reachable(lid, x); }).concat(base.filter(function (x) { return close(id, x); }));
    else if (step <= 2) want = base.filter(function (x) { return clear(id, x); });
    else want = base.filter(function (x) { return close(id, x); });
    var lvI = D.level(lid).items, A0 = D.items[id], near = A0.kind === 'word' || A0.kind === 'phrase';
    var metFirst = function (l) { var grp = function (L2) { return shuffle(L2.filter(function (x) { return met(P, x); }), R).concat(shuffle(L2.filter(function (x) { return !met(P, x); }), R)); };
      return near ? grp(l.filter(function (x) { return lvI.indexOf(x) >= 0; })).concat(grp(l.filter(function (x) { return lvI.indexOf(x) < 0; }))) : grp(l); };   /* words: his own level's words first */
    var tryAdd = function (l) { l.forEach(function (c) { if (out.length < n && out.indexOf(c) < 0 && okWith(out, c)) out.push(c); }); };
    tryAdd(metFirst(want));
    if (out.length < n) tryAdd(metFirst(base));
    return out; }
  /* build one gate: {item, kind, step, glow, magnet, prompt, choices:[{id, label, he, right}], parts (builder)} */
  function gate(P, lid, id, step, o) { o = o || {}; var R = o.R || Math.random, it = D.items[id], wid = D.level(lid).world, n = o.focus ? 2 : 3;
    var ks = o.kind ? [o.kind] : kindsFor(id, step, wid), kind = ks[0];
    if (o.avoid && ks.length > 1 && ks[0] === o.avoid) kind = ks[1];
    if (it.kind === 'rule') kind = 'rule'; if (it.kind === 'phrase') kind = 'mean'; if (it.kind === 'order') kind = 'build';   /* World 5 */   /* World 4: he reads the lesson's word and runs to the lesson's rule for it */
    if (kind === 'build' && it.kind !== 'syl' && it.kind !== 'order' && !(it.kind === 'word' && it.tiles)) kind = 'name';
    var g = { item: id, kind: kind, step: step, glow: step <= 1 || !!o.hint, magnet: step <= 1 || !!o.hint, phase: o.phase || 'run', world: wid };
    if (kind === 'build' && it.kind === 'syl' && pickChoices(P, lid, 'n.' + it.nek, 2, n, 'hear', R).length < 2) kind = 'name';
    if (kind === 'build' && it.kind === 'word' && wordParts(lid, it, n, R).some(function (r) { return r.length < 2; })) kind = 'name';   /* too few nekudos taught yet to build with */
    g.kind = kind;
    if (kind === 'rule') { var bins = it.bins.map(function (b, i) { return { id: 'b:' + i, label: b, he: '', right: i === it.bin }; });
      if (o.focus && bins.length > 2) bins = [bins[it.bin]].concat(shuffle(bins.filter(function (b) { return !b.right; }), R).slice(0, 1));
      g.choices = shuffle(bins, R); g.prompt = { he: it.he, clip: '', text: '' }; return g; }
    if (kind === 'build' && it.kind === 'order') {   /* siddur order: at each step the next piece, beside pieces that come later (the last piece follows by itself) */
      var tl = it.tiles; g.parts = tl.slice(0, tl.length - 1).map(function (pc, k) { var row = [pc].concat(shuffle(tl.slice(k + 1), R).slice(0, n - 1)); return { choices: shuffle(row, R).map(function (x) { return { id: 'q:' + tl.indexOf(x), he: x, right: x === pc }; }) }; });
      g.prompt = { he: '', clip: '', text: it.name, always: true }; g.choices = g.parts[0].choices; return g; }
    if (kind === 'build' && it.kind === 'word') {   /* World 3: build the word beat by beat, from the pieces its lesson gives (never split by a rule) */
      g.parts = wordParts(lid, it, n, R).map(function (row, k) { return { choices: shuffle(row, R).map(function (pc) { return { id: 'p:' + pc, he: pc, right: pc === it.tiles[k] }; }) }; });
      g.prompt = { he: '', clip: it.clip, text: it.sound }; g.choices = g.parts[0].choices; return g; }
    if (kind === 'build') {
      var lp = pickChoices(P, lid, it.letter, 2, n, 'hear', R), np = pickChoices(P, lid, 'n.' + it.nek, 2, n, 'hear', R).filter(function (x) { return x !== 'n.shuruk' || it.nek === 'shuruk'; });
      g.parts = [{ choices: shuffle(lp, R).map(function (x) { return { id: x, he: D.items[x].he, right: x === it.letter }; }) },
        { choices: shuffle(np, R).map(function (x) { var N = D.items[x], rt = x === 'n.' + it.nek, lh = D.items[it.letter].he;
          /* the piece is exactly what follows the letter in the syllable (so מוֹ is built from מ + וֹ, never מֹ) */
          var piece = rt && it.he.indexOf(lh) === 0 && it.he.length > lh.length ? it.he.slice(lh.length) : (N.id === 'n.shuruk' ? 'וּ' : N.mark);
          if (/^[\u0591-\u05C7]/.test(piece)) piece = '◌' + piece; return { id: x, he: piece, right: rt }; }) }];
      g.prompt = { he: '', clip: it.clip, text: it.sound }; g.choices = g.parts[0].choices; return g; }
    var ch = pickChoices(P, lid, id, step, n, kind, R);
    g.choices = shuffle(ch, R).map(function (x) { var X = D.items[x];
      var label = kind === 'mean' ? X.mean : kind === 'name' ? (X.kind === 'syl' || X.kind === 'word' ? X.sound : X.name) : ''; return { id: x, he: kind === 'name' || kind === 'mean' ? '' : X.he, label: label, right: x === id }; });
    if (kind === 'mean') { g.prompt = { he: it.he, clip: '', text: '' }; return g; }
    g.prompt = kind === 'hear' || kind === 'look' ? { he: '', clip: it.clip, text: it.kind === 'syl' || it.kind === 'word' ? it.sound : it.name } : { he: it.he, clip: '', text: '' };
    return g; }
  /* for a word's Builder gate: each beat's row is the right piece and other pieces from words he may meet at this level (different pieces,
     never one that sounds the same: pieces only from the lessons' own tiles) */
  function wordParts(lid, it, n, R) { var other = []; D.order.forEach(function (x) { var X = D.items[x]; if (x !== it.id && X.kind === 'word' && X.tiles && reachable(lid, x)) X.tiles.forEach(function (pc) { if (other.indexOf(pc) < 0) other.push(pc); }); });
    return it.tiles.map(function (pc) { var row = [pc]; shuffle(other, R).forEach(function (o) { if (row.length < n && row.indexOf(o) < 0 && it.tiles.indexOf(o) < 0 && o.replace(/[\u0591-\u05C7]/g, '') !== pc.replace(/[\u0591-\u05C7]/g, '')) row.push(o); }); return row; }); }
  /* is this gate fair? (one right answer, no sound-twins among choices of a listening gate, no repeats) */
  function fair(g) { var ids = g.parts ? g.parts.reduce(function (a, p) { return a.concat([p.choices.map(function (c) { return c.id; })]); }, []) : [g.choices.map(function (c) { return c.id; })];
    return ids.every(function (l) { if (new Set(l).size !== l.length || l.length < 2) return false;
      for (var i = 0; i < l.length; i++) for (var j = i + 1; j < l.length; j++) { if (D.twins(l[i], l[j])) return false;
        var A = D.items[l[i]], B = D.items[l[j]]; if (A && B && A.kind === 'phrase' && (!!A.part !== !!B.part || A.mean === B.mean)) return false; }   /* a word part never with a whole word; never two of the same meaning */
      return true; }) &&
      (g.parts || [g]).every(function (p) { return p.choices.filter(function (c) { return c.right; }).length === 1; }); }

  /* ---------------- a run (PART 1.6): Meet, Warm-up, the Run, Gold Rush, End; always ends on a win ---------------- */
  function plan(P, lid, now, o) { o = o || {}; var R = o.R || Math.random, lv = D.level(lid), focus = !!o.focus;
    var items = lv.items.filter(function (i) { return reachable(lid, i); });
    var learning = items.filter(function (i) { return met(P, i) && strength(P, i) <= 1; }).length;
    var nNew = Math.max(0, Math.min(NEW_MAX, 5 - learning));
    var unmet = items.filter(function (i) { return !met(P, i); }), byK = {}, kOrd = [];   /* new items take turns by kind (a rule, a word or meaning, a siddur order): a run is never all sorts (fresh review 2026-11-30) */
    unmet.forEach(function (i) { var k = D.items[i].kind; if (!byK[k]) { byK[k] = []; kOrd.push(k); } byK[k].push(i); });
    var fresh = []; for (var rr = 0; fresh.length < Math.min(nNew, unmet.length); rr++) kOrd.forEach(function (k) { if (fresh.length < nNew && byK[k][rr]) fresh.push(byK[k][rr]); });
    var known = []; D.order.forEach(function (i) { if (met(P, i) && reachable(lid, i)) known.push(i); });
    var strong = known.filter(function (i) { return strength(P, i) >= 2; }).sort(function (a, b) { return strength(P, b) - strength(P, a); });
    var warm = shuffle(strong.slice(0, 6), R).slice(0, focus ? 2 : 3);
    var dues = known.filter(function (i) { return due(P, i, now) && warm.indexOf(i) < 0; }).sort(function (a, b) { return st(P, a).due - st(P, b).due; }).slice(0, focus ? 3 : 6);
    var here = items.filter(function (i) { return met(P, i) && dues.indexOf(i) < 0 && warm.indexOf(i) < 0; }).sort(function (a, b) { return strength(P, a) - strength(P, b); });
    var q = [];
    warm.forEach(function (i) { q.push({ item: i, step: Math.min(2, ladder(strength(P, i))), phase: 'warm' }); });
    var main = [], size = focus ? 6 : 10;
    fresh.forEach(function (i) { main.push({ item: i, step: 1, phase: 'run', isNew: 1 }); });
    dues.concat(here).forEach(function (i) { if (main.length < size) main.push({ item: i, step: Math.min(5, ladder(strength(P, i))), phase: 'run' }); });
    fresh.forEach(function (i) { if (main.length < size + 2) main.push({ item: i, step: 2, phase: 'run' }); });
    for (var pad = 0; main.length < (focus ? 5 : 8) && fresh.length && pad < 6; pad++) main.push({ item: fresh[pad % fresh.length], step: 2, phase: 'run' });
    /* spread the new items' second gate away from their first */
    var a = main.filter(function (g) { return g.isNew; }), rest = shuffle(main.filter(function (g) { return !g.isNew && !(g.step === 2 && fresh.indexOf(g.item) >= 0); }), R), seconds = main.filter(function (g) { return !g.isNew && g.step === 2 && fresh.indexOf(g.item) >= 0; });
    var m2 = []; a.forEach(function (g, k) { m2.push(g); if (rest.length) m2.push(rest.shift()); }); m2 = m2.concat(rest); seconds.forEach(function (g, k) { m2.splice(Math.min(m2.length, 3 + k * 3 + a.length), 0, g); });
    q = q.concat(m2);
    /* the end of a run: the Gold Rush (his strongest sounds at speed); on a world's last level, THE GREAT GATE instead: 7 seals, every
       sound of the world mixed, at speed (a miss only means that seal comes again; it always ends with the gate open). Never in Calm run. */
    if (!focus && lv.boss) { var bs = shuffle(known.filter(function (i) { return items.indexOf(i) >= 0; }), R); if (bs.length) for (var b = 0; b < 7; b++) q.push({ item: bs[b % bs.length], step: Math.min(6, Math.max(3, ladder(strength(P, bs[b % bs.length])))), phase: 'boss' }); }
    else if (!focus) { var gold = strong.length ? strong : known.filter(function (i) { return strength(P, i) >= 1; });
      if (gold.length) for (var k = 0; k < 5; k++) q.push({ item: gold[k % gold.length], step: 6, phase: 'gold' }); }
    var last = q[q.length - 1]; if (!last || strength(P, last.item) < 2 && strong.length) q.push({ item: strong[0], step: 2, phase: 'end' });
    if (!q.length && fresh.length === 0 && items.length) q.push({ item: items[0], step: 1, phase: 'run' });
    return { level: lid, meet: fresh, queue: q, focus: focus }; }

  /* ---------------- a live run: what happens on each answer (misses, hints, re-teach) ---------------- */
  function Run(P, lid, now, o) { o = o || {}; this.P = P; this.lid = lid; this.o = o; this.R = o.R || Math.random; this.plan = plan(P, lid, now, o);
    this.q = this.plan.queue.slice(); this.miss = {}; this.missed = {}; this.helped = {}; this.lastKinds = []; this.log = []; this.done = 0; this.clean = true; this.reteach = []; }
  Run.prototype.next = function (now) { if (this.reteach.length) return { reteach: this.reteach.shift() };
    var g, G, avoid = this.lastKinds.length >= 2 && this.lastKinds[0] === this.lastKinds[1] ? this.lastKinds[0] : '';
    /* a gate needs at least 2 choices: an item with nothing yet to stand beside (Kometz, the very first nekuda) is practiced inside its syllables */
    if (avoid && this.q.length > 1) { var self = this, swap = -1; for (var qi = 1; qi < this.q.length && swap < 0; qi++) { var it0 = D.items[this.q[0].item], itq = D.items[this.q[qi].item];
        var k0 = kindsFor(this.q[0].item, this.q[0].step, D.level(this.lid).world), kq = kindsFor(this.q[qi].item, this.q[qi].step, D.level(this.lid).world);
        if (it0 && itq && k0.length === 1 && k0[0] === avoid && !(kq.length === 1 && kq[0] === avoid) && this.q[qi].phase === this.q[0].phase) swap = qi; } if (swap > 0) { var tmp = this.q[0]; this.q[0] = this.q[swap]; this.q[swap] = tmp; } }   /* Worlds 4-5: an item with only one kind of gate waits if another kind can come first */
    do { g = this.q.shift(); if (!g) return null; G = gate(this.P, this.lid, g.item, g.step, { R: this.R, focus: this.plan.focus, phase: g.phase, hint: g.hint, avoid: avoid, kind: g.kind }); }
    while ((G.parts ? G.parts : [G]).some(function (p) { return p.choices.length < 2; }));
    G.isNew = !!g.isNew; G.easy = !!g.easy; G.hint = !!g.hint; this.lastKinds.unshift(G.kind); this.lastKinds.length = 2; this.cur = G; return { gate: G }; };
  /* answer: ok true/false; helped: the glowing lane pulled him in (not right, not a miss). Returns what to show. */
  Run.prototype.answer = function (G, ok, now, helped) { var id = G.item, P = this.P, out = { ok: ok, item: id, card: null, ev: null };
    if (helped) { this.helped[id] = 1; out.helped = true; this.log.push([id, 'help']); return out; }
    if (ok) { right(P, id, now); this.miss[id] = 0; out.ev = { id: id, ok: true, first: !this.missed[id] }; }
    else { wrong(P, id, now); this.clean = false; this.missed[id] = 1; var m = this.miss[id] = (this.miss[id] || 0) + 1; out.card = card(G, id); out.ev = { id: id, ok: false, first: false };
      var room = this.done < (this.plan.focus ? 14 : 24);
      if (m === 1 && room) this.q.splice(Math.min(2, this.q.length), 0, { item: id, step: Math.max(1, G.step), phase: 'run' });
      else if (m >= 2) { /* 2 misses: a hint (the right lane glows) comes next, then a calm re-teach, then an easier, errorless gate */
        this.q = this.q.filter(function (g) { return g.item !== id; }); this.q.unshift({ item: id, step: 1, phase: 'run', hint: 1 }); this.miss[id] = 0; this.hintFor = id; } }
    if (G.hint && this.hintFor === id) { this.reteach.push(id); this.q.splice(Math.min(1, this.q.length), 0, { item: id, step: 1, phase: 'run', easy: 1 }); this.hintFor = null; }
    this.done++; this.log.push([id, ok ? 1 : 0]); return out; };
  Run.prototype.finish = function (now) { var P = this.P, lid = this.lid, x = P.lv[lid] | 0;
    if (this.clean && this.done >= 5) P.lv[lid] = x | 2; P.n++; if (stars(P, lid) >= 2) { var nx = current(P); P.cur = nx; } else P.cur = lid;
    return { stars: stars(P, lid), level: lid }; };
  /* the "How to do it" card (PART 2.5): the item, what to notice (glowing), one line of 12 words or fewer, its sound */
  function card(G, id) { var it = D.items[id], pick = (G.choices || []).filter(function (c) { return !c.right; })[0];
    var tell = G.kind === 'look' && pick ? tellOf(id, pick.id) : ''; return { item: id, he: it.he, line: tell || it.hook, clip: it.clip, spot: D.spot[id] || null }; }

  /* ---------------- placement (2 minutes, adaptive; reads his LK.KRI mastery) ---------------- */
  function startLevel(mastered) { var L = allLevels().filter(function (l) { return !l.review; }), best = -1;
    (mastered || []).forEach(function (s) { best = Math.max(best, stepIndex(s)); });
    if (best < 0) return L[0].id; for (var i = L.length - 1; i >= 0; i--) if (stepIndex(L[i].step) <= best) return L[i].id; return L[0].id; }
  /* a quick search: probe his LK.KRI level first; two right answers pass a level (go on), a miss sends the search halfway back.
     Levels below the first level he cannot do count as known (strength 2, so they come back as reviews and a miss drops them). */
  function Place(P, mastered, o) { o = o || {}; this.P = P; this.R = o.R || Math.random; this.levels = allLevels().filter(function (l) { return !l.review; });
    this.i = Math.max(0, this.levels.map(function (l) { return l.id; }).indexOf(startLevel(mastered))); this.lo = 0; this.hi = this.levels.length; this.jump = 1; this.k = 0; this.asked = 0; this.stop = false; }
  Place.prototype.next = function () { if (this.stop || this.asked >= 14 || this.i >= this.hi || this.i < this.lo) return null; var lv = this.levels[this.i];
    if (this.k === 0) this.pair = shuffle(lv.items, this.R).slice(0, 2); var id = this.pair[this.k % this.pair.length]; this.lv = lv;
    var G = gate(this.P, lv.id, id, 2, { R: this.R, phase: 'place', kind: 'hear' });
    if (G.choices.length < 2) { var self = this, alt = shuffle(lv.items, this.R).filter(function (x) { return gate(self.P, lv.id, x, 2, { R: self.R, kind: 'hear' }).choices.length >= 2; })[0]; if (alt) G = gate(this.P, lv.id, alt, 2, { R: this.R, phase: 'place', kind: 'hear' }); }   /* never a one-choice gate */
    this.cur = G; return { gate: G }; };
  Place.prototype.answer = function (G, ok) { this.asked++;
    if (ok) { this.k++; if (this.k >= 2) { this.lo = this.i + 1; this.jump *= 2; this.i = Math.min(this.hi - 1, this.lo + this.jump - 1); this.k = 0; if (this.lo >= this.hi) this.stop = true; } }
    else { this.hi = this.i; this.k = 0; this.jump = 1; if (this.i <= this.lo) this.stop = true; else this.i = Math.floor((this.lo + this.hi - 1) / 2); }
    return { ok: ok }; };
  Place.prototype.finish = function () { var P = this.P, s = Math.min(this.lo, this.hi);
    for (var j = 0; j < s; j++) { var l = this.levels[j]; P.lv[l.id] = (P.lv[l.id] | 0) | 1;
      l.items.forEach(function (i) { var x = st(P, i); if (x.s < 2) { x.s = 2; x.met = 1; x.rd = -1; x.due = 0; put(P, i, x); } }); }
    allLevels().forEach(function (l) { if (l.review && l.from.every(function (f) { return placed(P, f); })) P.lv[l.id] = (P.lv[l.id] | 0) | 1; });
    if (s < this.levels.length) P.lv[this.levels[s].id] = (P.lv[this.levels[s].id] | 0) | 4;
    P.pl = 1; P.cur = current(P); return { level: P.cur }; };

  /* ---------------- saving (under 4,000 characters; trim the strongest and oldest first, never the struggling) ---------------- */
  function pack(P, max) { max = max || MAX_SAVE; var out = JSON.parse(JSON.stringify(P));
    Object.keys(out.lv || {}).forEach(function (k) { if (!D.level(k) || !out.lv[k]) delete out.lv[k]; });   /* only real levels with something to keep */
    var s = JSON.stringify(out);
    if (s.length <= max) return out;
    var ids = Object.keys(out.it).filter(function (i) { var a = out.it[i]; return a[0] >= 3 && !(a[3] > 0 && a[0] < 4); })
      .sort(function (a, b) { var A = out.it[a], B = out.it[b]; return (B[0] - A[0]) || (A[2] - B[2]); });
    while (s.length > max && ids.length) { delete out.it[ids.shift()]; s = JSON.stringify(out); }
    return out; }

  var LE = { MIN: MIN, DAY: DAY, GAP: GAP, MAX_SAVE: MAX_SAVE, NEW_MAX: NEW_MAX, fresh: fresh, load: load, st: st, met: met, strength: strength, meet: meet, right: right, wrong: wrong, due: due,
    stars: stars, open: open, current: current, allLevels: allLevels, reachable: reachable, ladder: ladder, gate: gate, fair: fair, plan: plan, Run: Run, Place: Place,
    startLevel: startLevel, pack: pack, looksOf: looksOf, tellOf: tellOf, card: card, rng: rng, shuffle: shuffle, dayOf: dayOf, minOf: minOf, msOf: msOf, world: world, kindsFor: kindsFor, levelStepIndex: levelStepIndex, stepIndex: stepIndex };
  root.MD_LEARN = LE;
  if (typeof module !== 'undefined' && module.exports) module.exports = LE;
})(typeof window !== 'undefined' ? window : this);
