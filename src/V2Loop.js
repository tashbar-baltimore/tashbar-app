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

/* ---------- chazara: spaced review in his games (TEACH-PRACTICE-DEEPEN F5; HoS 2026-12-22 10:59 ET: "Chazara lives in games, over days")
   The F5 comeback (2 and 4 weeks) extended to the next day and later days: a skill comes back 1, 3, 7, 14 and 28 days after he learned it,
   moved by mastery and by his own past schedule:
     - the day he passed the lesson (the 2.0 ledger, src/V2Money.js, key '<page>:pass') starts it: due the next day;
     - right on his own: the next step, counted from the day he really played (late play moves the whole schedule later);
     - right but helped (a send-back, "learn it again", happened in that run): not mastery; it comes back the next day at the same step;
     - missed: one step back, due the next day, and a note for his teacher ("Needs me now");
     - a review he skipped stays due (oldest first) until he plays it; after the 28-day step it is mastered and stops.
   At most V2L.DUE_MAX skills a day, the most overdue first, so a day's chazara stays short and mixed. History per skill is kept in
   V2_PayState under 'CB2' (no money here); a skill with the old 'CB' 14/28 record carries on from it. Staff and his parent see it on his card (v2bBoy, src/V2Boys.js). */
V2L.STEPS = [1, 3, 7, 14, 28];
V2L.DUE_MAX = 3;
V2L.HIST = 12;   /* plays kept per skill */
function v2lDays_(a, b) { return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000); }
function v2lAdd_(day, n) { return new Date(Date.parse(day + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10); }
/* every skill he passed with a game: {page, L, passed} */
function v2lPassed_(bid) {
  var ap = v2bApproved_(), out = [];
  v2mLedger_(bid).forEach(function (r) {
    var m = /^v2m:[^:]+:(.+):pass$/.exec(r.key); if (!m || !r.day) return;
    var page = m[1], L = ap.filter(function (a) { return String(a.page || '').replace(/^\/+|\.html$/g, '') === page; })[0]; if (!L || !L.game) return;   /* chazara is played in its game */
    out.push({ page: page, L: L, passed: r.day });
  });
  return out;
}
/* one skill's schedule: {s: step index (5 = mastered), next: day due, h: [{d, w, r: 'right'|'helped'|'miss', late}]} */
function v2lSched_(p, old2, old1) {
  if (old2 && old2.s != null) return old2;
  var o = { s: 0, next: v2lAdd_(p.passed, 1), h: [], from: p.passed };
  var c = old1 || {};   /* the old 14/28 record */
  if (c[28]) { o.s = V2L.STEPS.length; o.next = ''; } else if (c[14]) { o.s = 4; o.next = v2lAdd_(c[14].day || p.passed, 28); }
  return o;
}
function v2lAll_(bid) {
  var st2 = v2mState_(bid, 'CB2'), st1 = v2mState_(bid, 'CB'), out = [];
  v2lPassed_(bid).forEach(function (p) { out.push({ p: p, c: v2lSched_(p, st2[p.page], st1[p.page]) }); });
  return { list: out, st: st2 };
}
function v2lDue_(bid) {
  var today = gcDay_(), out = [];
  v2lAll_(bid).list.forEach(function (x) {
    var c = x.c, L = x.p.L; if (!c.next || c.s >= V2L.STEPS.length || c.next > today) return;
    out.push({ page: x.p.page, title: String(L.title || x.p.page), skill: String(L.id), game: String(L.game || ''), rung: String(L.gameRung || ''),
      window: V2L.STEPS[c.s], step: c.s + 1, steps: V2L.STEPS.length, passed: x.p.passed, due: c.next, late: v2lDays_(c.next, today), days: v2lDays_(x.p.passed, today) });
  });
  return out.sort(function (a, b) { return b.late - a.late || b.days - a.days; }).slice(0, V2L.DUE_MAX);
}
/* his pages: what comes back today */
function v2Comeback(token, sid) {
  var w = v2mWho_(token, sid); if (w.look) return { ok: true, look: true, due: [] };
  return { ok: true, due: v2lDue_(w.bid) };
}
/* he played a skill that came back. right: he passed the run; helped: a send-back ("learn it again") happened in it (never mastery) */
function v2ComebackDone(token, sid, page, win, right, helped) {
  var w = v2mWho_(token, sid); if (w.look) return { ok: true, look: true };
  page = String(page || '').replace(/^\/+|\.html$/g, ''); win = Number(win);
  var due = v2lDue_(w.bid).filter(function (x) { return x.page === page && x.window === win; })[0];
  if (!due) return { ok: false, why: 'not due' };
  var how = !right ? 'miss' : helped ? 'helped' : 'right', today = gcDay_(), res = null;
  sgLock_(function () {
    var all = v2lAll_(w.bid), x = all.list.filter(function (y) { return y.p.page === page; })[0]; if (!x) return;
    var c = x.c, st = all.st;
    c.h = (c.h || []).concat([{ d: today, w: V2L.STEPS[c.s], r: how, late: v2lDays_(c.next, today) }]).slice(-V2L.HIST);
    if (how === 'right') { c.s++; c.next = c.s >= V2L.STEPS.length ? '' : v2lAdd_(today, V2L.STEPS[c.s]); }
    else { if (how === 'miss') c.s = Math.max(0, c.s - 1); c.next = v2lAdd_(today, 1); }
    st[page] = c; v2mPutState_(w.bid, 'CB2', st); res = c;
  });
  if (how === 'miss') v2LoopNote(token, sid, page, { kind: 'back', skill: due.skill, what: 'missed in review day ' + win });
  return { ok: true, how: how, next: res ? res.next : '', mastered: !!(res && res.s >= V2L.STEPS.length) };
}
/* his chazara, skill by skill (schedule and every review), for his card in Boys' Levels (v2bCard_) */
function v2lChazara_(bid) {
  var today = gcDay_();
  return v2lAll_(bid).list.map(function (x) {
    var c = x.c;
    return { title: String(x.p.L.title || x.p.page), page: x.p.page, learned: x.p.passed, step: Math.min(c.s, V2L.STEPS.length), done: Math.min(c.s, V2L.STEPS.length), steps: V2L.STEPS.length,
      mastered: c.s >= V2L.STEPS.length, next: c.next || '', due: !!(c.next && c.next <= today), late: c.next && c.next < today ? v2lDays_(c.next, today) : 0,
      history: (c.h || []).map(function (h) { return { day: h.d, after: h.w, how: h.r, late: h.late || 0 }; }) };
  }).sort(function (a, b) { return (b.due ? 1 : 0) - (a.due ? 1 : 0) || (a.next || '9').localeCompare(b.next || '9'); });
}
