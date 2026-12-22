/* GameGapMap.js: THE TEACHER'S GAP MAP (Games Sprint row G-GAPMAP, HoS 2026-12-02; docs/GAME-PLAN.md section 4.5,
   design docs/games/designs/G-GAPMAP.md). "On the staff side, each boy's bridges (mastered, working, stuck) and the class's three most-missed
   facts, so Teacher Time can teach what the games found."
   READ ONLY. Staff only (sgStaff_ + crMe_, his own staff code): a teacher sees only his own classes, the Head of School every class; Access.js
   scope (msRoster_) still limits which boys anyone sees. A boy's token is refused. TEST- boys are left out (as in sgClasses).
   NO MONEY: nothing here reads or returns cents, balances or pay (CLAUDE.md: no T$ on staff screens).
   Reads: the game core's tab MS_Games (src/GameCore.js: one row per boy + game, st.lv[level] = { s, best, q, miss }, st.days[day] = { r, ms, f })
   and the evidence tab (phase 'game' rows: [date, sid, skill, 'game', '<game> <level> <item json>', ok, ...]).
   STUCK (defined once, here): a level he has not yet built (state 'working'), on which he gave GM.STUCK_N+ answers in the last GM.STUCK_DAYS
   days, spread over GM.STUCK_ON+ different days, and still had no strong round (a strong round builds the level the same day). Two days of
   real practice and the game alone has not moved him: that is where a teacher helps. Why: under 90% right = "he gets many wrong"; 90%+ right
   = "right, but not fast yet".
   Call: gcGapMap(token, classId) -> see docs/games/CORE-API.md "The teacher's gap map". Shown by src/PortalGapMap.html (Teachers › Track
   progress › Games gap map). */
/* EVIDENCE is read from the newest row backwards, GM.CHUNK rows at a time, until a row older than the 14-day window (rows are appended in
   time order); at most GM.EV_MAX rows in all. If that is not enough the reply says partial:true and from which day it counted (review
   2026-12-03: a fixed cap silently cut the counts on a busy school). */
var GM = { WEEK: 7, STUCK_DAYS: 14, STUCK_N: 24, STUCK_ON: 2, TOP: 3, CHUNK: 20000, EV_MAX: 400000, MAX_BOYS: 60 };

function gmItemText_(G, lv, d) {   /* an item in the teacher's words: the game's own show(lvId, d) if it has one; else "7 × 8" from the level's op */
  try { if (typeof G.show === 'function') { var s = G.show(lv.id, d); if (s) return String(s); } } catch (e) {}
  if (Array.isArray(d) && d.length === 2 && lv && lv.op) {
    if (lv.op === '+?') return d[0] + ' + ? = ' + d[1];
    var op = { '+': '+', '-': '−', '×': '×', '÷': '÷' }[lv.op];
    if (op) return d[0] + ' ' + op + ' ' + d[1];
  }
  return Array.isArray(d) ? d.join(', ') : String(d);
}
function gmLevel_(G, id) { for (var i = 0; i < G.levels.length; i++) if (G.levels[i].id === id) return G.levels[i]; return null; }
function gmChapter_(G, lv) { var c = (G.chapters || []).filter(function (x) { return lv && x.id === lv.ch; })[0]; return c ? c.name : ''; }
function gmTime_(v) { var t = v instanceof Date ? v.getTime() : new Date(v).getTime(); return isNaN(t) ? 0 : t; }
function gmDayOf_(t) { return Utilities.formatDate(new Date(t), 'America/New_York', 'yyyy-MM-dd'); }

/* the classes this staff member may look at: his own; the Head of School, every class (his own first) */
function gmClasses_(token) {
  var s = sgStaff_(token), me = crMe_(token), head = sgIsHead_(s);
  var ros = {}; msRoster_().forEach(function (r) { if (r.id && !/^TEST-/.test(r.id)) ros[r.id] = r.name; });
  var list = crRows_(CR.CLS).map(crClassRow_).filter(function (c) { return c.active && (head || c.staffId === me.id); }).map(function (c) {
    return { id: c.id, name: c.name, staff: c.staff, mine: c.staffId === me.id, sids: c.sids.filter(function (x) { return ros[x]; }) };
  }).sort(function (a, b) { return (b.mine - a.mine) || a.staff.localeCompare(b.staff) || a.name.localeCompare(b.name); });
  return { list: list, names: ros };
}

function gcGapMap(token, classId) {
  var C = gmClasses_(token), classes = C.list;
  var pick = classes.filter(function (c) { return c.id === String(classId || ''); })[0] || classes[0] || null;
  var out = { ok: true, classes: classes.map(function (c) { return { id: c.id, name: c.name, staff: c.staff, mine: c.mine, boys: c.sids.length }; }),
    cls: null, boys: [], missed: [], week: GM.WEEK, rule: { answers: GM.STUCK_N, days: GM.STUCK_ON, within: GM.STUCK_DAYS } };
  if (!pick) return out;
  var sids = pick.sids.slice(0, GM.MAX_BOYS), inCls = {}; sids.forEach(function (x) { inCls[x] = 1; });
  out.cls = { id: pick.id, name: pick.name, staff: pick.staff, mine: pick.mine };
  if (pick.sids.length > sids.length) out.cut = { shown: sids.length, of: pick.sids.length };

  /* the week (today and the 6 days before it, New York calendar days, for answers, misses AND minutes) and the stuck window (today and
     the 13 days before it), by the game core's own clock */
  var today = gcDay_(), weekDays = {}, stuckFrom = moneyShift_(today, -(GM.STUCK_DAYS - 1));
  for (var k = 0; k < GM.WEEK; k++) weekDays[moneyShift_(today, -k)] = 1;

  /* evidence (phase 'game') of these boys: per boy + game this week; per level the last 14 days; per item this week */
  var per = {}, lvAns = {}, items = {};
  var es = msTab_('evidence'), end = es.getLastRow(), readN = 0, oldest = '', reached = end < 2;
  while (!reached && end >= 2 && readN < GM.EV_MAX) {
    var start = Math.max(2, end - Math.min(GM.CHUNK, GM.EV_MAX - readN) + 1), rows = es.getRange(start, 1, end - start + 1, 6).getValues();
    readN += rows.length; end = start - 1;
    var first = gmTime_(rows[0][0]); if (first) { var fd = gmDayOf_(first); if (fd < stuckFrom) reached = true; else oldest = fd; }
    if (end < 2) reached = true;
    rows.forEach(function (r) {
      if (String(r[3]) !== 'game') return;
      var sid = String(r[1] || ''); if (!inCls[sid]) return;
      var t = gmTime_(r[0]); if (!t) return; var day = gmDayOf_(t); if (day < stuckFrom) return;
      var m = /^(\S+) (\S+) (.*)$/.exec(String(r[4] || '')); if (!m || !GC_GAMES[m[1]]) return;
      var game = m[1], lvId = m[2], ok = Number(r[5]) === 1;
      var L = lvAns[sid + '|' + game + '|' + lvId] = lvAns[sid + '|' + game + '|' + lvId] || { n: 0, ok: 0, days: {} };
      L.n++; if (ok) L.ok++; L.days[day] = 1;
      if (!weekDays[day]) return;
      var P = per[sid + '|' + game] = per[sid + '|' + game] || { n: 0, ok: 0 }; P.n++; if (ok) P.ok++;
      var ik = game + '|' + lvId + '|' + m[3], I = items[ik] = items[ik] || { game: game, lv: lvId, raw: m[3], n: 0, miss: 0, boys: {} };
      I.n++; if (!ok) { I.miss++; I.boys[sid] = 1; }
    });
  }
  if (!reached) { out.partial = true; out.since = oldest; }   /* more rows than GM.EV_MAX inside the window: counted from this day only */

  /* each boy's game state */
  var states = {}, sh = gcTab_(), gn = sh.getLastRow();
  if (gn >= 2) sh.getRange(2, 1, gn - 1, 3).getValues().forEach(function (r) {
    var sid = String(r[0] || ''), game = String(r[1] || ''); if (!inCls[sid] || !GC_GAMES[game]) return;
    var st = null; try { st = JSON.parse(r[2] || '{}'); } catch (e) { st = null; }
    if (st) { st.lv = st.lv || {}; st.days = st.days || {}; (states[sid] = states[sid] || {})[game] = st; }
  });

  out.boys = sids.map(function (sid) {
    var mine = states[sid] || {};
    var games = Object.keys(mine).sort().map(function (game) {
      var G = GC_GAMES[game], st = mine[game], cur = gcCur_(G, st), curLv = gmLevel_(G, cur);
      var g = { game: game, name: G.name, cur: cur, curName: curLv ? curLv.name : '', chapter: gmChapter_(G, curLv),
        mastered: 0, placed: 0, built: 0, working: 0, stuck: [], answers: 0, right: 0, minutes: 0, started: !!st.placed || Object.keys(st.lv).length > 0 };
      G.levels.forEach(function (lv) {
        var x = st.lv[lv.id] || {}, s0 = x.s || (lv.id === cur && g.started ? 'working' : '');   /* his current level counts as working, as on his own map */
        if (!s0) return;
        if (s0 === 'mastered') g.mastered++;
        else if (s0 === 'placed') g.placed++;
        else if (s0 === 'built') g.built++;
        else {
          var L = lvAns[sid + '|' + game + '|' + lv.id];
          if (L && L.n >= GM.STUCK_N && Object.keys(L.days).length >= GM.STUCK_ON) {
            var pct = Math.round(100 * L.ok / L.n);
            g.stuck.push({ lv: lv.id, name: lv.name, answers: L.n, days: Object.keys(L.days).length, pct: pct, why: pct < 90 ? 'many wrong' : 'right, but not fast yet' });
          } else g.working++;
        }
      });
      var P = per[sid + '|' + game] || { n: 0, ok: 0 }; g.answers = P.n; g.right = P.ok;
      var ms = 0; Object.keys(st.days).forEach(function (d) { if (weekDays[d]) ms += Number(st.days[d].ms) || 0; });
      g.minutes = Math.round(ms / 60000); g.ms = ms;
      return g;
    });
    var a = 0, mn = 0; games.forEach(function (g) { a += g.answers; mn += g.ms; delete g.ms; });
    return { id: sid, name: C.names[sid] || sid, games: games, answers: a, minutes: Math.round(mn / 60000) };
  }).sort(function (x, y) {   /* boys who are stuck somewhere first, then by name */
    var sx = x.games.some(function (g) { return g.stuck.length; }) ? 0 : 1, sy = y.games.some(function (g) { return g.stuck.length; }) ? 0 : 1;
    return sx - sy || x.name.localeCompare(y.name);
  });

  /* the three items the class missed most this week: by how many BOYS missed it, then by misses (the core asks a missed fact again until he
     gets it, so one boy alone could fill every card) */
  out.missed = Object.keys(items).map(function (k) { return items[k]; }).filter(function (I) { return I.miss > 0; })
    .sort(function (a, b) { return Object.keys(b.boys).length - Object.keys(a.boys).length || b.miss - a.miss || a.n - b.n; })
    .slice(0, GM.TOP).map(function (I) {
      var G = GC_GAMES[I.game], lv = gmLevel_(G, I.lv), d = null; try { d = JSON.parse(I.raw); } catch (e) { d = I.raw; }
      return { game: I.game, gameName: G.name, lv: I.lv, lvName: lv ? lv.name : I.lv, text: lv ? gmItemText_(G, lv, d) : String(I.raw), misses: I.miss, tries: I.n, boys: Object.keys(I.boys).length, who: Object.keys(I.boys).map(function (x) { return C.names[x] || x; }).sort() };   /* who: only boys of this class */
    });
  return out;
}
