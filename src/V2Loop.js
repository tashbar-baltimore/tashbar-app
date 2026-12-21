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
  if (kind === 'back' && skill && !v2bApproved_().some(function (a) { return a.id === skill || a.gameRung === skill; })) skill = '';   /* only a skill on the server's own list */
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

/* ---------- the comeback (TEACH-PRACTICE-DEEPEN F5): each skill comes back 2 and 4 weeks after he passed its lesson ----------
   The day he passed is the lesson's pass in the 2.0 ledger (src/V2Money.js, key '<page>:pass'). A window is done once he has played it
   (right or not); a miss is also a note for his teacher ("Needs me now"). Kept in V2_PayState under 'CB'. No money here. */
V2L.WINDOWS = [14, 28];
V2L.DUE_MAX = 3;
function v2lDays_(a, b) { return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000); }
function v2lDue_(bid) {
  var today = gcDay_(), done = v2mState_(bid, 'CB'), ap = v2bApproved_(), out = [];
  v2mLedger_(bid).forEach(function (r) {
    var m = /^v2m:[^:]+:(.+):pass$/.exec(r.key); if (!m || !r.day) return;
    var page = m[1], L = ap.filter(function (a) { return String(a.page || '').replace(/\.html$/, '') === page; })[0]; if (!L || !L.game) return;   /* the comeback is played in its game */
    var d = v2lDays_(r.day, today), mine = done[page] || {};
    var w = V2L.WINDOWS.filter(function (x) { return d >= x && !mine[x]; }).pop();   /* the latest window past and not yet played (it covers an earlier one) */
    if (w != null) out.push({ page: page, title: String(L.title || page), skill: String(L.id), game: String(L.game || ''), rung: String(L.gameRung || ''), window: w, passed: r.day, days: d });
  });
  return out.sort(function (a, b) { return b.days - a.days; }).slice(0, V2L.DUE_MAX);
}
/* his pages: what comes back today */
function v2Comeback(token, sid) {
  var w = v2mWho_(token, sid); if (w.look) return { ok: true, look: true, due: [] };
  return { ok: true, due: v2lDue_(w.bid) };
}
/* he played a skill that came back: the window is done; a miss tells his teacher */
function v2ComebackDone(token, sid, page, win, right) {
  var w = v2mWho_(token, sid); if (w.look) return { ok: true, look: true };
  page = String(page || '').replace(/^\/+|\.html$/g, ''); win = Number(win);
  var due = v2lDue_(w.bid).filter(function (x) { return x.page === page && x.window === win; })[0];
  if (!due) return { ok: false, why: 'not due' };
  sgLock_(function () {
    var st = v2mState_(w.bid, 'CB'); st[page] = st[page] || {};
    V2L.WINDOWS.forEach(function (x) { if (x <= win) st[page][x] = st[page][x] || { day: gcDay_(), ok: x === win ? !!right : null }; });   /* a later window covers an earlier one he missed */
    v2mPutState_(w.bid, 'CB', st);
  });
  if (!right) v2LoopNote(token, sid, page, { kind: 'back', skill: due.skill, what: 'came back ' + win + ' days' });
  return { ok: true };
}
