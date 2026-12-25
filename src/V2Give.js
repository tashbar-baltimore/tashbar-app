/* V2Give.js: GIVE WORK GIVES 2.0 LESSONS TO 2.0 STUDENTS (HoS 2026-12-20, decision 5: "Give Work assigns 2.0 lessons"). Board line LIVE-GIVE
   (docs/v2-all/STATUS.md on claude/v2-all; card docs/v2-all/pieces/LIVE-GIVE-HANDOFF.md). No money here: lessons pay only through src/V2Money.js.
   - Any signed-in staff member gives one or more approved 2.0 lessons (V2_APPROVED, src/V2Ladder.js) to one or more 2.0 students (V2_Boys).
     Nothing else can be given: not a 1.0 lesson, not a lesson that is not approved, not to a 1.0 boy.
   - Each lesson for each student is one row in its own tab V2_Given (who gave it, when, the day it is due). 1.0's assignment tabs are not touched.
   - His day (v2bMyDay, src/V2Boys.js) puts a given lesson first on its subject, before the next lesson on his ladder.
   - Finishing it (v2bFinished) marks it done; his level moves only when it was also his next lesson on the ladder (V2Boys.js rule, unchanged).
   - Staff see every given lesson and where it stands: Given (not opened), Started (opened, not passed: V2_PayState 'L:<page>', V2Money.js),
     Done (finished). Taking a lesson back keeps the row (active false), so the record stays. */
var V2G = {
  TAB: 'V2_Given',
  H: ['id', 'at', 'boy_id', 'lesson_id', 'due', 'by_kind', 'by_id', 'by_name', 'active', 'done_at', 'opened_at'],
  MAX_BOYS: 60, MAX_LESSONS: 12
};
function v2gTab_() {
  var ss = msBook_(), sh = ss.getSheetByName(V2G.TAB);
  if (!sh) { sh = ss.insertSheet(V2G.TAB); sh.getRange(1, 1, 1, V2G.H.length).setValues([V2G.H]).setFontWeight('bold'); sh.setFrozenRows(1); }
  return sh;
}
function v2gRows_() {
  var sh = msBook_().getSheetByName(V2G.TAB), n = sh ? sh.getLastRow() : 0;   /* reading never makes the tab */
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, V2G.H.length).getValues().map(function (r, i) {
    var t = function (v) { return v instanceof Date ? v.getTime() : Number(v) || 0; }, at = t(r[1]), done = t(r[9]), opened = t(r[10]);   /* kept as milliseconds (as V2_Loop) */
    return { row: i + 2, id: String(r[0]), at: at, bid: String(r[2]), lid: String(r[3]), due: String(r[4]).replace(/^d:/, ''), by: { kind: String(r[5]), id: String(r[6]), name: String(r[7]) },
      active: v2bOn_(r[8]), done: done, opened: opened };
  }).filter(function (g) { return g.id && g.bid && g.lid; });
}
function v2gLesson_(id, b) { return v2bApproved_(b).filter(function (a) { return a.id === String(id || ''); })[0] || null; }   /* b: the boy (a test account also gets the candidate, src/V2Boys.js) */
/* the open (given, active, not done) lessons of one student, earliest due first */
function v2gOpenFor_(bid, b) {
  return v2gRows_().filter(function (g) { return g.bid === bid && g.active && !g.done && v2gLesson_(g.lid, b); })
    .sort(function (a, b) { return (a.due || '9999') < (b.due || '9999') ? -1 : (a.due || '9999') > (b.due || '9999') ? 1 : a.at - b.at; });
}
/* where a given lesson stands: done (finished), started (the lesson page opened a sitting on the server), or given */
function v2gState_(g, b, L) {
  if (g.done) return 'done';
  var st = {}; try { st = v2mState_(g.bid, 'L:' + String(L.page || '').replace(/^\/+|\.html$/g, '')); } catch (e) {}
  return st && st.passed ? 'done' : (st && st.first) || g.opened ? 'started' : 'given';   /* opened: his page said he opened it (v2bOpened) */
}

/* ---------- Give Work's 2.0 part: who (2.0 students, by class) and what (the approved 2.0 lessons) ---------- */
function v2bGiveSetup(token) {
  var w = v2bStaff_(token), boys = v2bBoys_(), cls = {};
  boys.forEach(function (b) { (b.classes || []).forEach(function (c) { var o = cls[c.id] || (cls[c.id] = { id: c.id, name: c.name, sids: [] }); o.sids.push(b.id); }); });
  var subj = {}; V2_LADDER.forEach(function (S) { subj[S.key] = S.name; });
  return { by: w.name,
    boys: boys.map(function (b) { return { id: b.id, name: v2bName_(b), grade: b.grade, gradeName: v2bGradeWord_(b.grade) }; }).sort(function (a, b) { return a.name.localeCompare(b.name); }),
    classes: Object.keys(cls).map(function (k) { return cls[k]; }).sort(function (a, b) { return a.name.localeCompare(b.name); }),
    lessons: v2bApproved_().map(function (L) { return { id: L.id, title: String(L.title || L.id), subject: L.subject, subjectName: subj[L.subject] || L.subject, level: v2bLevelWords_(L.subject, L.rung) }; })
      /* the release candidate's lessons, only while a test account exists, marked plainly; they can be given only to the test accounts (v2bGive) */
      .concat(v2bTestIds_().length ? v2bCandidate_().map(function (L) { return { id: L.id, title: 'Test only: ' + String(L.title || L.id), subject: L.subject, subjectName: subj[L.subject] || L.subject, level: v2bLevelWords_(L.subject, L.rung), test: true }; }) : [])
      .filter(function (x) { return !this[x.id] && (this[x.id] = 1); }, {}) };   /* a page on two rungs has two rows with one id (tools/v2-ladder.js, FIX-SLICE-GAPS): list it once */
}
function v2bGive(token, f) {
  var w = v2bStaff_(token); f = f && typeof f === 'object' ? f : {};
  var bids = (Array.isArray(f.boys) ? f.boys : []).map(String), lids = (Array.isArray(f.lessons) ? f.lessons : []).map(String);
  var due = String(f.due || '');
  if (!bids.length) throw new Error('Pick at least one student.');
  if (!lids.length) throw new Error('Pick at least one lesson.');
  if (bids.length > V2G.MAX_BOYS) throw new Error('Up to ' + V2G.MAX_BOYS + ' students at a time.');
  if (lids.length > V2G.MAX_LESSONS) throw new Error('Up to ' + V2G.MAX_LESSONS + ' lessons at a time.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(due)) throw new Error('Pick the day it is due.');
  var Ls = lids.map(function (id) { var L = v2bAnyLesson_(id); if (!L) throw new Error('That lesson is not ready in 2.0 yet.'); return L; });
  return sgLock_(function () {
    var all = {}; v2bBoys_().forEach(function (b) { all[b.id] = b; });
    bids.forEach(function (id) { if (!all[id]) throw new Error('That student is not signed up for 2.0.'); });
    /* a candidate lesson (not approved) goes only to a test account: checked for every boy before anything is written */
    bids.forEach(function (id) { Ls.forEach(function (L) { if (!v2gLesson_(L.id, all[id])) throw new Error(L.title + ' is only for the test accounts.'); }); });
    var open = {}; v2gRows_().forEach(function (g) { if (g.active && !g.done) open[g.bid + '|' + g.lid] = 1; });
    var sh = v2gTab_(), now = gcNow_(), n = 0, already = 0, done = 0;
    bids.forEach(function (bid) {
      Ls.forEach(function (L) {
        if (open[bid + '|' + L.id]) { already++; return; }
        if ((all[bid].done || []).indexOf(L.id) >= 0) { done++; return; }   /* he finished it already: not given twice */
        sh.appendRow(['G' + Utilities.getUuid().replace(/-/g, '').slice(0, 12), now, bid, L.id, 'd:' + due, w.kind, w.id, w.name, true, '', '']);
        open[bid + '|' + L.id] = 1; n++;
      });
    });
    var msg = n === 0 ? 'Nothing new to give.' : n === 1 ? 'Given: 1 lesson.' : 'Given: ' + n + ' lessons.';
    if (already) msg += ' ' + already + (already === 1 ? ' was' : ' were') + ' already given.';
    if (done) msg += ' ' + done + (done === 1 ? ' was' : ' were') + ' already finished.';
    return { ok: true, given: n, already: already, done: done, msg: msg };
  });
}
/* staff: every given lesson that is still on (and the ones done in the last 14 days), newest first, with where it stands */
function v2bGiven(token, f) {
  v2bStaff_(token); f = f && typeof f === 'object' ? f : {};
  var only = f.boy ? String(f.boy) : '', boys = {}; v2bBoys_().forEach(function (b) { boys[b.id] = b; });
  var since = gcNow_() - 14 * 86400000;
  var list = v2gRows_().filter(function (g) { return g.active && boys[g.bid] && (!only || g.bid === only) && (!g.done || g.done >= since); }).map(function (g) {
    var b = boys[g.bid], L = v2gLesson_(g.lid, b);
    return { id: g.id, boy: g.bid, name: v2bName_(b), lesson: g.lid, title: L ? String(L.title || g.lid) : g.lid, due: g.due, by: g.by.name, at: g.at,
      state: L ? v2gState_(g, b, L) : 'gone', doneAt: g.done || 0 };
  }).sort(function (a, b) { return b.at - a.at || a.name.localeCompare(b.name); });
  return { list: list.slice(0, 300) };
}
function v2bUngive(token, ids) {
  var w = v2bStaff_(token); ids = (Array.isArray(ids) ? ids : [ids]).map(String);
  return sgLock_(function () {
    var sh = v2gTab_(), n = 0;
    v2gRows_().forEach(function (g) { if (ids.indexOf(g.id) >= 0 && g.active && !g.done) { sh.getRange(g.row, 9).setValue(false); n++; } });
    return { ok: true, taken: n, msg: n === 1 ? 'Taken back.' : n ? n + ' taken back.' : 'Nothing to take back.', by: w.name };
  });
}
/* called by v2bFinished (src/V2Boys.js) inside its lock: his given copies of this lesson are done */
/* he opened a lesson he was given: Started for staff (once; no credit, no money) */
function v2gOpened_(bid, lid) {
  var sh = null, n = 0, now = gcNow_();
  v2gRows_().forEach(function (g) { if (g.bid === bid && g.lid === lid && g.active && !g.done && !g.opened) { (sh = sh || v2gTab_()).getRange(g.row, 11).setValue(now); n++; } });
  return n;
}
function v2gFinished_(bid, lid) {
  var sh = null, n = 0, now = gcNow_();
  v2gRows_().forEach(function (g) { if (g.bid === bid && g.lid === lid && g.active && !g.done) { (sh = sh || v2gTab_()).getRange(g.row, 10).setValue(now); n++; } });
  return n;
}
