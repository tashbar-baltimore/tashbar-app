/* v2/app/games/ancient/bank.js: Ancient Expedition's words, straight from the Level 6 Word Study lessons (g6-words ws1-ws7).
   index.html loads the lesson files themselves (window.WSU is caught here), so every word, its root split ("tele + scope") and its
   sentence are the lesson's own. A lesson's handoff names its unit (?skill=WS.G6.U03); that unit's roots lead, earlier units mix in.
   Three kinds of find, each a real move with the skill:
     plates: a sentence with a gap; he walks to the carved root plates and sets them in order to build the word (tele, scope).
     tunnel: three doorways carved with words; he walks through the one whose word holds the root that means what the map says.
     tablet: a broken tablet with a gap; he types the whole word (spelling), the root's meaning given.
   judge* return { ok, slip, why }: the slip names his mistake in at most 10 words. */
(function () {
  var caught = window.__WS || [];
  var U = {}, ROOT = {}, ORDER = [];
  caught.forEach(function (c) {
    var n = +((/g6-ws(\d+)/.exec(c.id || '') || [])[1]); if (!n) return;
    var groups = c.groups.map(function (g) {
      var mean = String(g.bin || '').split(':').slice(1).join(':').trim().replace(/^to /, '');
      ROOT[g.blank] = mean;
      return { root: g.blank, mean: mean, words: g.words.filter(function (w) { return c.say[w] && c.SENT[w]; }).map(function (w) {
        var parts = c.say[w].replace(/\(.*\)/, '').split('+').map(function (x) { return x.trim(); }).filter(Boolean);
        return { w: w, parts: parts, sent: c.SENT[w], root: g.blank, mean: mean, unit: n };
      }).filter(function (x) { return x.parts.join('') === x.w; }) };
    });
    U[n] = { n: n, skill: c.skill, code: 'WS.G6.U0' + n, groups: groups };
    ORDER.push(n);
  });
  ORDER.sort(function (a, b) { return a - b; });
  /* look-alike roots: same meaning, different spelling (the lesson's own pairs) */
  var PARTNER = { vis: 'vid', vid: 'vis', scribe: 'script', script: 'scribe', duct: 'duce', duce: 'duct', vert: 'vers', vers: 'vert' };
  /* roots that mean the same thing (write, see, sound, lead, turn): a doorway or a wrong plate never comes from the same family */
  var SENSE = { graph: 'write', scribe: 'write', script: 'write', scope: 'see', vis: 'see', vid: 'see', phon: 'sound', aud: 'sound', duct: 'lead', duce: 'lead', vert: 'turn', vers: 'turn' };
  function sense(r) { return SENSE[r] || r; }
  function family(r) { var f = sense(r); return Object.keys(ROOT).filter(function (x) { return sense(x) === f; }).concat(Object.keys(SENSE).filter(function (x) { return SENSE[x] === f; })); }

  var rnd = Math.random;
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function unitOf() {
    var n = ORDER[0] || 1;
    try { var q = new URLSearchParams(location.search), m = /^WS\.G6\.U0?(\d+)/.exec(q.get('skill') || ''); if (m && U[+m[1]]) n = +m[1]; else if (U[+q.get('u')]) n = +q.get('u'); } catch (e) {}
    return n;
  }
  /* the word pool: this unit's words lead (2 of 3), earlier units' words come back */
  function pool(n) {
    var mine = [], old = [];
    ORDER.forEach(function (k) { if (k > n) return; U[k].groups.forEach(function (g) { g.words.forEach(function (w) { (k === n ? mine : old).push(w); }); }); });
    return { mine: shuffle(mine), old: shuffle(old) };
  }
  function rootsUpTo(n) { var r = []; ORDER.forEach(function (k) { if (k <= n) U[k].groups.forEach(function (g) { r.push(g); }); }); return r; }

  /* ---------- the three kinds ---------- */
  function plates(w, n) {
    var set = w.parts.slice(), dec = [];
    var p = PARTNER[w.root]; if (p && ROOT[p] && set.indexOf(p) < 0) dec.push({ t: p, k: 'partner' });
    var others = shuffle(rootsUpTo(n).filter(function (g) { return g.root !== w.root && g.root !== p && set.indexOf(g.root) < 0 && sense(g.root) !== sense(w.root); }));
    if (others[0]) dec.push({ t: others[0].root, k: 'root' });
    if (others[1] && dec.length < 2) dec.push({ t: others[1].root, k: 'root' });
    /* a front or end piece from another word of these units */
    var bits = []; rootsUpTo(n).forEach(function (g) { g.words.forEach(function (x) { x.parts.forEach(function (b) { if (b !== x.root && !ROOT[b] && set.indexOf(b) < 0 && b.length > 1) bits.push(b); }); }); });
    if (bits.length) dec.push({ t: pick(bits), k: 'piece' });
    var all = set.map(function (t) { return { t: t, k: 'right' }; }).concat(dec.slice(0, Math.max(6, set.length + 2) - set.length));
    var seen = {}; all = all.filter(function (x) { if (seen[x.t]) return false; seen[x.t] = 1; return true; });
    return { kind: 'plates', w: w.w, parts: w.parts, sent: w.sent, root: w.root, mean: w.mean, unit: w.unit, plates: shuffle(all), ans: w.parts.join(' + '),
      q: w.sent.replace('___', '_____') };
  }
  function tunnel(w, n) {
    var used = {}; used[w.w] = 1;
    var fam = family(w.root);
    var dec = shuffle(rootsUpTo(n).filter(function (g) { return sense(g.root) !== sense(w.root); })).filter(function (g) { return g.words.length; });
    var picks = [];
    for (var i = 0; i < dec.length && picks.length < 2; i++) {
      var cand = shuffle(dec[i].words).filter(function (x) { return !used[x.w] && fam.every(function (r) { return x.w.indexOf(r) < 0; }) && picks.every(function (p) { return sense(p.root) !== sense(x.root); }); })[0];
      if (cand) { picks.push(cand); used[cand.w] = 1; }
    }
    var doors = shuffle([w].concat(picks)).map(function (x) { return { w: x.w, root: x.root, mean: x.mean }; });
    var ans = doors.map(function (d) { return d.w; }).indexOf(w.w);
    return { kind: 'tunnel', w: w.w, root: w.root, mean: w.mean, unit: w.unit, doors: doors, ans: ans, q: 'Go through the door whose word has the root for "' + w.mean + '".' };
  }
  function tablet(w) {
    return { kind: 'tablet', w: w.w, parts: w.parts, sent: w.sent, root: w.root, mean: w.mean, unit: w.unit, ans: w.w, q: w.sent.replace('___', '_____') };
  }

  /* ---------- a dig: 3 chambers x 6 finds; the first find is Watch me, the first of each new kind is Together ---------- */
  var PLAN = [
    ['plates', 'plates', 'plates', 'plates', 'plates', 'plates'],
    ['tunnel', 'plates', 'tunnel', 'plates', 'tunnel', 'tunnel'],
    ['tablet', 'tablet', 'plates', 'tablet', 'tunnel', 'tablet']
  ];
  function deal(n) {
    n = n || unitOf(); var P = pool(n), used = {}, lastW = '';
    var take = function (k) {
      var src = (k % 3 === 2 && P.old.length) ? P.old : P.mine.length ? P.mine : P.old;
      var all = P.mine.concat(P.old), w = src.filter(function (x) { return !used[x.w]; })[0] || all.filter(function (x) { return !used[x.w]; })[0];
      if (!w) { var lo = Math.min.apply(null, all.map(function (x) { return used[x.w]; })); w = shuffle(all.filter(function (x) { return used[x.w] === lo && x.w !== lastW; }))[0] || all[0]; }   /* a small unit: a word comes back only after every word was used, never twice running */
      used[w.w] = (used[w.w] || 0) + 1; lastW = w.w; return w;
    };
    var c = 0;
    var legs = PLAN.map(function (row, li) { return row.map(function (kind, i) {
      var w = take(c++), it = kind === 'plates' ? plates(w, n) : kind === 'tunnel' ? tunnel(w, n) : tablet(w);
      it.leg = li; it.i = i; it.tries = 0;
      if (li === 0 && i === 0) it.model = true;            /* Watch me: the explorer sets the plates himself */
      else if ((li === 0 && i === 1) || (li > 0 && i === 0)) it.together = true;   /* the first of a new kind: Together, unpaid */
      return it; }); });
    return { n: n, unit: U[n], legs: legs };
  }

  /* ---------- judging: one move at a time, his mistake named ---------- */
  function judgePlate(it, at, t) {
    var want = it.parts[at];
    if (t === want) return { ok: true };
    if (PARTNER[want] === t) return { ok: false, slip: 'partner', why: cap(t) + ' means ' + ROOT[t] + ' too, but this word uses ' + want + '.' };
    if (it.parts.indexOf(t) >= 0) return { ok: false, slip: 'order', why: 'Right piece, wrong place. Build it from the front.' };
    if (ROOT[t] && ROOT[want]) return { ok: false, slip: 'root', why: cap(t) + ' means ' + ROOT[t] + '. This word needs ' + want + ' (' + ROOT[want] + ').' };
    if (ROOT[t]) return { ok: false, slip: 'root', why: cap(t) + ' means ' + ROOT[t] + '. Next comes "' + want + '".' };
    return { ok: false, slip: 'piece', why: 'Say it slowly. The next piece is "' + want + '".' };
  }
  function judgeDoor(it, k) {
    if (k === it.ans) return { ok: true };
    var d = it.doors[k];
    return { ok: false, slip: 'door', why: cap(d.root) + ' means ' + d.mean + '. Find the root for "' + it.mean + '".' };
  }
  function judgeTyped(it, v) {
    v = String(v || '').toLowerCase().replace(/[^a-z]/g, '');
    if (v === it.w) return { ok: true };
    if (/ph/.test(it.w) && v === it.w.replace(/ph/g, 'f')) return { ok: false, slip: 'ph', why: 'In Greek roots, ph says /f/. Spell it ph.' };
    var p = PARTNER[it.root]; if (p && v === it.w.replace(it.root, p)) return { ok: false, slip: 'partner', why: cap(p) + ' means ' + ROOT[p] + ' too, but this word uses ' + it.root + '.' };
    if (v.indexOf(it.root) < 0) return { ok: false, slip: 'root', why: 'Keep the root whole: ' + it.root + ' means ' + it.mean + '.' };
    var pos = 0, bad = null;
    for (var i = 0; i < it.parts.length; i++) { var at = v.indexOf(it.parts[i], pos); if (at !== pos) { bad = it.parts[i]; break; } pos += it.parts[i].length; }
    return { ok: false, slip: 'spell', why: 'Close! Check the piece "' + (bad || it.parts[it.parts.length - 1]) + '".' };
  }

  function howTo(it) {
    if (it.kind === 'tunnel') return ['Read each word on the doors.', 'Find the root inside each word.', 'Which root means "' + it.mean + '"? That is ' + it.root + '.', 'Walk through the door with ' + it.w + '.'];
    var s = ['Read the sentence. Which word fits?', 'The root ' + it.root + ' means ' + it.mean + '.', 'Say it in parts: ' + it.parts.join(' + ') + '.'];
    s.push(it.kind === 'plates' ? 'Set the plates in that order, front first.' : 'Type each part in order: ' + it.w + '.');
    return s;
  }
  function watch(it) {
    return ['Read it: "' + it.sent.replace('___', 'blank') + '"', 'The word is ' + it.w + '. Its root ' + it.root + ' means ' + it.mean + '.', 'Its parts: ' + it.parts.join(' + ') + '. Watch me set them, front first.'];
  }
  window.ANCBANK = { SENSE: SENSE, sense: sense, family: family, U: U, ORDER: ORDER, ROOT: ROOT, PARTNER: PARTNER, unitOf: unitOf, deal: deal, plates: plates, tunnel: tunnel, tablet: tablet,
    judgePlate: judgePlate, judgeDoor: judgeDoor, judgeTyped: judgeTyped, howTo: howTo, watch: watch, PLAN: PLAN };
})();
