/* Tashbar Learning 2.0: the loop's teacher side (TEACH-PRACTICE-DEEPEN F7). No money here.
   A 2.0 boy's page tells the server when
     - a game sends him back to the teaching (the same mistake twice: GKIT.sendBack, kind 'back'), or
     - a lesson's check is still not passed after the teaching again (PV, set C: kind 'stuck').
   His teacher sees today's ones under "Needs me now" (v2Now: staff only; the same row shape as 1.0's sgNow).
   Own tab, apart from 1.0: V2_Loop. */
var V2L = {
  TAB: 'V2_Loop',
  H: ['id', 'at', 'boy_id', 'kind', 'page', 'skill', 'what', 'day'],
  KINDS: { back: 1, stuck: 1 },
  DAY_MAX: 40   /* notes one boy can leave in a day (a page that goes wrong cannot fill the sheet) */
};

function v2lTab_() {
  var ss = msBook_(), sh = ss.getSheetByName(V2L.TAB);
  if (!sh) { sh = ss.insertSheet(V2L.TAB); sh.getRange(1, 1, 1, V2L.H.length).setValues([V2L.H]).setFontWeight('bold'); sh.setFrozenRows(1); }
  return sh;
}
function v2lRows_() {
  var sh = msBook_().getSheetByName(V2L.TAB), n = sh ? sh.getLastRow() : 0; if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, V2L.H.length).getValues().map(function (r) {
    return { id: String(r[0]), at: Number(r[1]) || 0, bid: String(r[2]), kind: String(r[3]), page: String(r[4]), skill: String(r[5]), what: String(r[6]), day: String(r[7]).replace(/^d:/, '') };   /* the day is kept as 'd:yyyy-MM-dd' so the sheet does not turn it into a date */
  });
}
function v2lClean_(s, re) { s = String(s == null ? '' : s).slice(0, 60); return re.test(s) ? s : ''; }

/* a 2.0 boy's page: v2LoopNote(token, sid, page, {kind, skill, what}) */
function v2LoopNote(token, sid, page, ev) {
  var w = v2mWho_(token, sid); if (w.look) return { ok: true, look: true };   /* staff or a parent looking: nothing kept */
  ev = ev || {}; var kind = String(ev.kind || ''); if (!V2L.KINDS[kind]) throw new Error('Not allowed.');
  page = v2lClean_(String(page || '').replace(/^\/+|\.html$|\/$/g, ''), /^(games\/)?[a-z0-9-]+(\/[a-z0-9-]+)?$/);
  if (!page) throw new Error('Not allowed.');
  var skill = v2lClean_(ev.skill, /^[A-Za-z0-9._-]{2,60}$/), what = v2lClean_(ev.what, /^[A-Za-z0-9 ._'-]{1,60}$/);
  if (kind === 'stuck') { var L = null; try { L = v2mLesson_(page); } catch (e) {} if (!L) throw new Error('Not allowed.'); skill = L.id; }   /* a lesson's own skill, from the server's list */
  return sgLock_(function () {
    var day = gcDay_(), now = gcNow_();
    var mine = v2lRows_().filter(function (r) { return r.bid === w.bid && r.day === day; });
    if (mine.length >= V2L.DAY_MAX) return { ok: true, full: true };
    if (mine.some(function (r) { return r.kind === kind && r.page === page && r.skill === skill && r.what === what && now - r.at < 60000; })) return { ok: true, again: true };   /* the same note twice in a minute (a resend) */
    v2lTab_().appendRow(['L' + Utilities.getUuid().replace(/-/g, '').slice(0, 12), now, w.bid, kind, page, skill, what, 'd:' + day]);
    return { ok: true };
  });
}

/* his teacher: today's send-backs and stuck checks, one row per boy and skill */
function v2Now(token) {
  v2bStaff_(token);
  var day = gcDay_(), boys = {}, ap = v2bApproved_(); v2bBoys_().forEach(function (b) { boys[b.id] = b; });
  var title = function (k) { var L = ap.filter(function (a) { return a.id === k || a.gameRung === k; })[0]; return L ? String(L.title || '') : ''; };
  var by = {};
  v2lRows_().filter(function (r) { return r.day === day && boys[r.bid]; }).forEach(function (r) {
    var k = r.bid + '|' + r.skill, o = by[k] || (by[k] = { sid: r.bid, name: v2bName_(boys[r.bid]), kind: 'checkin', skill: r.skill, title: title(r.skill), n: 0, at: 0, v2: true });
    o.n++; if (r.kind === 'stuck') o.kind = 'stuck'; if (r.at > o.at) o.at = r.at;
  });
  var list = Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return (a.kind === 'stuck' ? 0 : 1) - (b.kind === 'stuck' ? 0 : 1) || b.at - a.at; });
  return { at: gcNow_(), list: list };
}
