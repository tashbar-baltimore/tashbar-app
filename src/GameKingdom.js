/* GameKingdom.js: MY KINGDOM, the map that ties every practice game together (Games Sprint row G-META, HoS 2026-12-02;
   docs/games/designs/G-META.md). HoS: "the game builds on itself ... different goals ... a meaningful game ... that they want to come back to."
   A winter storm dimmed the Mountain Kingdom. Each game is the home of one region (one floating island around the great mountain). Every level
   he truly MASTERS in a game (the server's rule in GameCore.js: 90% at speed on two different days) lights one lantern on that island; a whole
   chapter mastered raises its landmark. Placed or built alone only wakes it (colour, scaffolding), never lights it. Never paid in money.
   This file only READS each game's saved state (tab MS_Games, GameCore.js) and keeps one small row per boy (game '_kingdom') with what he saw
   last time, so the page can play the moment a piece comes alive. Staff looking at a boy change nothing. Kindergarten and Grade 1: refused.
   A new game joins by adding its GC_GAMES id to its region's games list below (one line); a region with no live game stays in mist, unnamed. */
var GK_REGIONS = [
  { id: 'bridges', name: 'The Sky Bridges', games: ['sky'], row: 'G-CORE' },
  { id: 'words', name: 'The Word Tower', games: ['tower'], row: 'G-E1W' },
  { id: 'yard', name: 'The Builders’ Yard', games: [], row: 'G-E5' },
  { id: 'maps', name: 'The Map Tower', games: [], row: 'G-E6' },
  { id: 'market', name: 'The Sorting Market', games: [], row: 'G-E3' },
  { id: 'hall', name: 'The Fix-It Hall', games: [], row: 'G-E4' },
  { id: 'garden', name: 'The Sky Garden', games: [], row: 'G-E7' },
  { id: 'study', name: 'The Study Hall', games: [], row: 'G-K1, G-K2' },
  { id: 'echo', name: 'The Echo Valley', games: [], row: 'G-E2' },
  { id: 'harbour', name: 'The Harbour', games: ['harbour'], row: 'G-E1X' }
];
var GK = { KEY: '_kingdom', FRESH: 6 };

/* the parts of one game: its chapters (or the whole game as one part), each with its levels' states */
function gkParts_(G, st) {
  var chs = (G.chapters && G.chapters.length) ? G.chapters : [{ id: '', name: G.name }];
  return chs.map(function (c) {
    var ls = G.levels.filter(function (l) { return !c.id || l.ch === c.id; });
    var lit = 0, any = false, levels = ls.map(function (l) { var x = st.lv[l.id] || {}, s = x.s || 'new'; if (s === 'mastered') lit++; if (s === 'mastered' || s === 'built' || s === 'placed') any = true; return { id: l.id, name: l.name, s: s }; });
    if (st.boss && c.id && st.boss[c.id]) any = true;
    return { id: G.id + ':' + (c.id || 'all'), name: c.name, state: ls.length && lit === ls.length ? 'alive' : any ? 'waking' : 'asleep', lit: lit, of: ls.length, levels: levels };
  });
}
/* his day streak across all games: school days in a row (Shabbos skipped) with at least one round, ending today or the school day before */
function gkStreak_(days, day) {
  var d = days[day] ? day : moneyPrevSchoolDay_(day), n = 0;
  while (days[d] && n < 60) { n++; d = moneyPrevSchoolDay_(d); }
  return n;
}
function gkView_(sid) {
  var day = gcDay_(), regions = [], days = {}, light = { lit: 0, of: 0 }, next = null, nextAt = '', today = 0;
  var sh = gcTab_(), n = sh.getLastRow(), ids = n >= 2 ? sh.getRange(2, 1, n - 1, 2).getValues() : [], upd = {};
  ids.forEach(function (r, i) { if (String(r[0]) === sid) upd[String(r[1])] = String(sh.getRange(i + 2, 4).getValue() || ''); });   /* only his own rows' times (review 2026-12-02: never read every boy's saved state) */
  GK_REGIONS.forEach(function (R) {
    var live = R.games.filter(function (g) { return GC_GAMES[g]; });
    if (!live.length) { regions.push({ id: R.id, live: false }); return; }
    var out = { id: R.id, name: R.name, live: true, games: [], parts: [], lit: 0, of: 0 };
    live.forEach(function (gid) {
      var G = GC_GAMES[gid]; G.id = gid;
      var st = gcState_(sid, gid), cur = gcCur_(G, st), lv = cur ? G.levels[gcIdx_(G, cur)] : null, step = gkStep_(G, st, cur);
      Object.keys(st.days).forEach(function (k) { if ((st.days[k].r || 0) > 0) days[k] = 1; });
      today += (st.days[day] && st.days[day].r) || 0;
      out.games.push({ id: gid, name: G.name, cur: cur, curName: lv ? lv.name : '', placed: !!st.placed });
      gkParts_(G, st).forEach(function (p) { out.parts.push(p); out.lit += p.lit; out.of += p.of; });
      /* his next step: the game he played last that still has a level to build (or the first live game) */
      if (step && (!next || (upd[gid] || '') > nextAt)) { nextAt = upd[gid] || ''; next = { game: gid, region: R.id, name: G.name, part: step.part, hint: step.hint, text: G.name }; }
    });
    light.lit += out.lit; light.of += out.of;
    regions.push(out);
  });
  /* the Summit Lamp shines with the WHOLE Kingdom: every region counts, a sleeping one as dark, so it never dims when a new game opens */
  light.glow = regions.reduce(function (a, R) { return a + (R.live && R.of ? R.lit / R.of : 0); }, 0) / Math.max(1, GK_REGIONS.length);
  return { ok: true, day: day, regions: regions, light: light, streak: gkStreak_(days, day), today: { rounds: today }, next: next };
}

/* his next step in one game, in plain words: the level he builds now; or, when every level is built or placed but not all mastered (a strong
   boy who placed out), the chapter test that lights a placed chapter, or one more strong day on a built level. null when all is mastered. */
function gkStep_(G, st, cur) {
  var chs = G.chapters || [], chName = function (c) { for (var i = 0; i < chs.length; i++) if (chs[i].id === c) return chs[i].name; return ''; };
  var part = function (l) { return G.id + ':' + (l.ch || 'all'); };
  if (cur) { var lv = G.levels[gcIdx_(G, cur)]; return { part: part(lv), level: cur, hint: st.placed ? 'Next: ' + lv.name + (chName(lv.ch) ? ' in ' + chName(lv.ch) : '') + '.' : 'Start with a quick check that finds your level.' }; }
  for (var i = 0; i < G.levels.length; i++) {
    var l = G.levels[i], x = st.lv[l.id] || {}; if (x.s === 'mastered') continue;
    if (x.s === 'placed' && l.ch && !(st.boss || {})[l.ch]) return { part: part(l), level: l.id, hint: 'Win the ' + chName(l.ch).replace(/^The /, '') + ' test to light its lanterns.' };
    return { part: part(l), level: l.id, hint: 'One more strong day on ' + l.name + ' lights its lantern.' };
  }
  return null;
}

/* what came alive since he last looked: a level newly mastered (a lantern) or a chapter newly alive (its landmark) */
function gkFresh_(view, seen) {
  var fresh = [];
  view.regions.forEach(function (R) {
    (R.parts || []).forEach(function (p) {
      var was = seen[p.id] || {};
      if (p.state === 'alive' && was.state !== 'alive') fresh.push({ region: R.id, part: p.id, what: 'landmark', name: p.name });
      p.levels.forEach(function (l) { if (l.s === 'mastered' && (was.m || []).indexOf(l.id) < 0) fresh.push({ region: R.id, part: p.id, what: 'lantern', name: l.name }); });
    });
  });
  fresh.sort(function (a, b) { return (a.what === 'landmark' ? 0 : 1) - (b.what === 'landmark' ? 0 : 1); });
  return fresh.slice(0, GK.FRESH);
}
function gkSeenOf_(view) {
  var s = {};
  view.regions.forEach(function (R) { (R.parts || []).forEach(function (p) { s[p.id] = { state: p.state, m: p.levels.filter(function (l) { return l.s === 'mastered'; }).map(function (l) { return l.id; }) }; }); });
  return s;
}

/* ---------- the call from the page ---------- */
function gcKingdom(token, sid) {
  var sess = gcAuth_(token, sid); sid = String(sid);
  if (gcYoung_(sid)) return { ok: false, why: 'k1' };
  var view = gkView_(sid), mine = gcState_(sid, GK.KEY), seen = mine.seen || null;
  view.first = !seen;
  view.fresh = seen ? gkFresh_(view, seen) : [];
  if (sess.role === 'kid') {
    var now = gkSeenOf_(view);
    if (JSON.stringify(now) !== JSON.stringify(seen)) {
      var lock = LockService.getScriptLock(); lock.waitLock(20000);
      try { var m2 = gcState_(sid, GK.KEY); m2.seen = now; gcPutState_(sid, GK.KEY, m2); } finally { lock.releaseLock(); }
    }
  }
  view.regions.forEach(function (R) { (R.parts || []).forEach(function (p) { p.levels = p.levels.map(function (l) { return { id: l.id, name: l.name, s: l.s }; }); }); });
  return view;
}
