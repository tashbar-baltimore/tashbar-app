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

/* ---------- CHAZARA OVER DAYS (TEACH-PRACTICE-DEEPEN F5; Meir 2026-12-22 10:59 ET: "Chazara lives in games, over days") ----------
   Each skill he passed comes back in its game the next day, then about 3, 7, 14 and 28 days later. The day he passed is the lesson's pass
   in the 2.0 ledger (src/V2Money.js, key '<page>:pass'). How he does moves the schedule:
     - right on a fresh item, first try, no help: the next, longer gap (and further when he was late and still knew it);
     - a miss: the game shows a short model, then a DIFFERENT item with no help. Right there is "learned it again", never mastery:
       the skill comes back the next day. Wrong there too: also a note for his teacher (a game that sends only its whole run: no note, it comes back tomorrow) ("Needs me now").
   A review not played stays due (a skipped day does not lose it). The history is kept per skill on the server (not the device), so the
   next review, on any Chromebook, gets an item he has not seen. Kept in V2_PayState under 'CB'. No money here. */
V2L.GAPS = [1, 3, 7, 14, 28];
V2L.WINDOWS = V2L.GAPS;   /* the old name (14/28 only, 2026-12-21) */
V2L.DUE_MAX = 3;
V2L.SEEN_MAX = 12; V2L.HIST_MAX = 20;
function v2lDays_(a, b) { return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000); }
function v2lAdd_(day, n) { return new Date(Date.parse(day + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10); }
function v2lItem_(s) { s = String(s == null ? '' : s).replace(/\u00d7/g, 'x').replace(/\s+/g, '').slice(0, 16); return /^[A-Za-z0-9.+x-]{1,16}$/.test(s) ? s : ''; }
/* one skill's schedule: stored, or (never reviewed yet) the day after the pass */
function v2lSched_(st, page, passDay) {
  var c = st[page];
  if (!c || c.v !== 2) return { v: 2, step: 0, due: v2lAdd_(passDay, V2L.GAPS[0]), last: passDay, seen: [], hist: [] };
  return c;
}
function v2lPassed_(bid) {   /* page -> {day, lesson} for each lesson he passed that has a game */
  var ap = v2bApproved_(), out = {};
  v2mLedger_(bid).forEach(function (r) {
    var m = /^v2m:[^:]+:(.+):pass$/.exec(r.key); if (!m || !r.day) return;
    var page = m[1], L = ap.filter(function (a) { return String(a.page || '').replace(/\.html$/, '') === page; })[0]; if (!L || !L.game) return;   /* the review is played in its game */
    if (!out[page] || r.day < out[page].day) out[page] = { day: r.day, L: L };
  });
  return out;
}
function v2lDue_(bid) {
  var today = gcDay_(), st = v2mState_(bid, 'CB'), out = [], passed = v2lPassed_(bid);
  Object.keys(passed).forEach(function (page) {
    var L = passed[page].L, c = v2lSched_(st, page, passed[page].day);
    if (!c.due || c.due > today) return;
    out.push({ page: page, title: String(L.title || page), skill: String(L.id), game: String(L.game || ''), rung: String(L.gameRung || ''),
      window: V2L.GAPS[c.step], passed: passed[page].day, due: c.due, late: v2lDays_(c.due, today), days: v2lDays_(passed[page].day, today), seen: (c.seen || []).slice(-V2L.SEEN_MAX) });
  });
  return out.sort(function (a, b) { return a.due < b.due ? -1 : a.due > b.due ? 1 : b.days - a.days; }).slice(0, V2L.DUE_MAX);
}
/* his pages: what comes back today (each with the items he has already had, so the game deals a fresh one) */
function v2Comeback(token, sid) {
  var w = v2mWho_(token, sid); if (w.look) return { ok: true, look: true, due: [] };
  return { ok: true, due: v2lDue_(w.bid) };
}
/* he played a skill that came back. d = { item, first, item2, after } from the game (the first fresh item and whether he got it on his own;
   after a miss, the different item he did with no help). A game that sends only right/wrong (its whole run): first = right. */
function v2ComebackDone(token, sid, page, win, right, d) {
  var w = v2mWho_(token, sid); if (w.look) return { ok: true, look: true };
  page = String(page || '').replace(/^\/+|\.html$/g, ''); win = Number(win); d = d && typeof d === 'object' ? d : {};
  var due = v2lDue_(w.bid).filter(function (x) { return x.page === page && x.window === win; })[0];
  if (!due) return { ok: false, why: 'not due' };
  var first = d.first == null ? !!right : d.first === true, after = first || d.after == null ? null : d.after === true;
  var item = v2lItem_(d.item), item2 = first ? '' : v2lItem_(d.item2), res;
  sgLock_(function () {
    var today = gcDay_(), st = v2mState_(w.bid, 'CB'), c = v2lSched_(st, page, due.passed), late = v2lDays_(c.last, today);
    if (!c.due || c.due > today || V2L.GAPS[c.step] !== win) return;   /* checked again under the lock: two sends at once move it once (review 2026-12-23) */
    var h = { day: today, w: V2L.GAPS[c.step], item: item, first: first, item2: item2, after: after, mastered: first };
    if (first) {   /* mastery: on to a longer gap; if he was late and still knew it, past the gaps he has already outlasted */
      var ni = c.step + 1; while (ni < V2L.GAPS.length && V2L.GAPS[ni] <= late) ni++;
      c.step = Math.min(ni, V2L.GAPS.length); c.due = ni < V2L.GAPS.length ? v2lAdd_(today, V2L.GAPS[ni]) : '';
    } else { c.step = 0; c.due = v2lAdd_(today, V2L.GAPS[0]); }   /* a miss (even if he got the next one after the model): back tomorrow */
    h.next = c.due; c.last = today;
    c.seen = (c.seen || []).concat([item, item2].filter(Boolean)).slice(-V2L.SEEN_MAX);
    c.hist = (c.hist || []).concat([h]).slice(-V2L.HIST_MAX);
    st[page] = c; v2mPutState_(w.bid, 'CB', st); res = h;
  });
  if (!res) return { ok: false, why: 'not due' };
  if (!first && after === false) v2LoopNote(token, sid, page, { kind: 'back', skill: due.skill, what: 'review missed after the model' });
  return { ok: true, mastered: first, next: res.next };
}
/* staff: a boy's reviews, per skill (the next due day and each review: the item, first try, after the model). Lines for his work log. */
function v2lHistory_(bid) {
  var st = v2mState_(bid, 'CB'), passed = v2lPassed_(bid), out = [];
  Object.keys(passed).forEach(function (page) {
    var L = passed[page].L, c = v2lSched_(st, page, passed[page].day), pretty = function (s) { return String(s || '').replace(/x/g, ' \u00d7 '); };
    out.push({ page: page, title: String(L.title || page), passed: passed[page].day, next: c.due || '', kept: !c.due, hist: (c.hist || []).map(function (h) {
      var how = h.first ? 'right on his own' + (h.item ? ' (' + pretty(h.item) + ')' : '') : 'missed' + (h.item ? ' ' + pretty(h.item) : '') + ', saw the model, then ' +
        (h.after === true ? 'right on a new one with no help' : h.after === false ? 'missed a new one too' : 'stopped') + (h.item2 ? ' (' + pretty(h.item2) + ')' : '') + '; not counted as known';
      return { day: h.day, w: h.w, mastered: !!h.mastered, next: h.next || '', why: 'review (day ' + h.w + ') of ' + (L.title || page) + ': ' + how + (h.next ? '; next review ' + h.next : '; kept') };
    }) });
  });
  return out;
}
