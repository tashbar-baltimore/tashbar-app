/* Calendar.js (HoS 2026-12-01: "There's no calendar. Yeah, make a calendar." and "preparing a lesson ... blocking out time,
   putting who's in their class, the subject, how they're preparing the subject, the different ways they can prepare it.
   They can use what's available already").
   ONE tool for both: a staff member blocks out time on his calendar, and each block IS the prepared lesson:
   which of his classes (who is in it), the subject, the lessons (any built lesson or his own), a worksheet or playlist he
   already has, how he will teach it, and his notes. At class time, Start runs the block as a class lesson (Classroom.js
   crStartClass: the boys' screens show only those lessons). The page is in StaffPortal.html (Teachers > Plan > Calendar).
   Sheet SG_Calendar, append-only (the newest row for a block wins; delete = a new row with gone=true), writes under sgLock_.
   Each staff member sees and changes only his own blocks; the Head of School may also see everyone's (all=true).
   Nothing here pays money or changes levels. No "double slash" in this file. */
var CAL = { TAB: 'SG_Calendar', H: ['at', 'block_id', 'by_id', 'by_name', 'json', 'gone'],
  HOW: { whole: 'Teach the whole class', groups: 'Small groups', independent: 'Independent Study', lock: 'Class lesson on every screen', other: 'Other' },
  MAXL: 12 };
function calTab_() { var ss = msBook_(), sh = ss.getSheetByName(CAL.TAB); if (!sh) { sh = ss.insertSheet(CAL.TAB); sh.getRange(1, 1, 1, CAL.H.length).setValues([CAL.H]); sh.setFrozenRows(1); } return sh; }
function calAll_() {
  var sh = msBook_().getSheetByName(CAL.TAB), n = sh ? sh.getLastRow() : 0, out = {};
  if (n < 2) return out;
  sh.getRange(2, 1, n - 1, CAL.H.length).getValues().forEach(function (r) { var id = String(r[1] || ''); if (!id) return;
    if (r[5] === true || String(r[5]).toUpperCase() === 'TRUE') { delete out[id]; return; }
    var j = {}; try { j = JSON.parse(String(r[4] || '{}')); } catch (e) {}
    j.id = id; j.byId = String(r[2] || ''); j.by = String(r[3] || ''); out[id] = j; });
  return out;
}
function calClean_(s, max) { return String(s == null ? '' : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max); }
function calTime_(t) { var m = /^(\d{1,2}):(\d{2})$/.exec(String(t || '')); if (!m) return ''; var h = Number(m[1]), mi = Number(m[2]); return h < 24 && mi < 60 ? (h < 10 ? '0' : '') + h + ':' + m[2] : ''; }
function calMins_(t) { var p = String(t).split(':'); return Number(p[0]) * 60 + Number(p[1]); }

/* my blocks (the Head may ask for everyone's) */
function calList(token, all) {
  var me = crMe_(token), A = calAll_();
  return Object.keys(A).map(function (k) { return A[k]; }).filter(function (b) { return b.byId === me.id || (all && me.head); })
    .sort(function (a, b) { return String(a.date + a.start).localeCompare(String(b.date + b.start)); });
}
/* everything the planner can pick from: my classes, every lesson, my own lessons, worksheets and playlists */
function calSetup(token) {
  var me = crMe_(token), out = { me: me.name, head: me.head, how: CAL.HOW, classes: [], lessons: [], sheets: [], playlists: [] };
  try { out.classes = crMyClasses_(me).map(function (c) { return { id: c.id, name: c.name, subject: c.subject, n: (c.sids || []).length }; }); } catch (e) {}
  try { out.lessons = crCatalog_().map(function (x) { return [x[0], x[1], x[2] || '']; }); } catch (e) {}
  try { crAllLessons_().forEach(function (l) { if (l.staffId === me.id) out.lessons.unshift(['TCH.' + l.id, l.title + ' (my lesson)', l.subject || '']); }); } catch (e) {}
  try { out.sheets = ycSheets(token).map(function (s) { return { id: s.id, name: s.title || s.name || 'Worksheet' }; }); } catch (e) {}
  try { out.playlists = (libPlaylists(token) || []).map(function (p) { return { id: String(p.id || p.name), name: String(p.name || p.title || 'Playlist') }; }); } catch (e) {}
  return out;
}
function calSave(token, b) {
  var me = crMe_(token); b = b || {};
  var id = String(b.id || ''), A = calAll_();
  if (id && A[id] && A[id].byId !== me.id) throw new Error('You can change only your own calendar.');
  var date = /^\d{4}-\d{2}-\d{2}$/.test(String(b.date || '')) ? String(b.date) : '';
  var start = calTime_(b.start), end = calTime_(b.end);
  if (!date) throw new Error('Pick a day.');
  if (!start || !end || calMins_(end) <= calMins_(start)) throw new Error('Pick a start time and a later end time.');
  var cls = null; if (b.classId) { cls = crMyClasses_(me).filter(function (c) { return c.id === String(b.classId); })[0]; if (!cls) throw new Error('Pick one of your classes.'); }
  var lessons = (Array.isArray(b.lessons) ? b.lessons : []).map(function (l) { return { id: calClean_(l && l.id, 60), name: calClean_(l && l.name, 120) }; }).filter(function (l) { return l.id; }).slice(0, CAL.MAXL);
  var j = { title: calClean_(b.title, 80) || (cls ? cls.name : 'Class'), date: date, start: start, end: end,
    weekly: !!b.weekly, until: /^\d{4}-\d{2}-\d{2}$/.test(String(b.until || '')) ? String(b.until) : '',
    classId: cls ? cls.id : '', className: cls ? cls.name : '', subject: calClean_(b.subject, 60) || (cls ? cls.subject || '' : ''),
    lessons: lessons, sheet: b.sheet && b.sheet.id ? { id: calClean_(b.sheet.id, 60), name: calClean_(b.sheet.name, 120) } : null,
    playlist: b.playlist && b.playlist.id ? { id: calClean_(b.playlist.id, 60), name: calClean_(b.playlist.name, 120) } : null,
    how: CAL.HOW[String(b.how)] ? String(b.how) : 'whole', notes: calClean_(b.notes, 2000) };
  if (!id) id = Utilities.getUuid();
  sgLock_(function () { calTab_().appendRow([new Date(), id, me.id, me.name, JSON.stringify(j), false]); });
  j.id = id; j.byId = me.id; j.by = me.name; return j;
}
function calDelete(token, id) {
  var me = crMe_(token), A = calAll_(), b = A[String(id || '')];
  if (!b) return true;
  if (b.byId !== me.id) throw new Error('You can change only your own calendar.');
  sgLock_(function () { calTab_().appendRow([new Date(), b.id, me.id, me.name, '{}', true]); });
  return true;
}
/* Start: run the block as a class lesson now, for its class, its lessons, for its length (Teacher mode limits apply) */
function calStart(token, id) {
  var me = crMe_(token), b = calAll_()[String(id || '')];
  if (!b || b.byId !== me.id) throw new Error('That block is not on your calendar.');
  if (!b.classId) throw new Error('Pick a class for this block first.');
  if (!(b.lessons || []).length) throw new Error('Pick at least one lesson for this block first.');
  var mins = calMins_(b.end) - calMins_(b.start);
  mins = Math.max(TM.MIN, Math.min(TM.MAX, mins));
  return crStartClass(token, b.classId, b.lessons.map(function (l) { return l.id; }), mins);
}

/* ---------- CLASS NOW (HoS 2026-12-01: "quick access to create a class and assign just one thing to the class that they can see
   and block everything else ... who's in it and who's ticked off and what's not accessible then and what the expectations are").
   Teachers > Class now (StaffPortal.html): pick or make a class, pick the one thing, how long and what you expect, Start.
   clsStart runs it as a class lesson (crStartClass: their screens show only that, everything else locked) and keeps the
   teacher's expectation line, which the boys see on their locked screen (TeacherMode.js tmMine, ClassMode.html).
   clsLive: my running classes, each boy done / working / not started. ---------- */
function clsStart(token, classId, skills, minutes, note) {
  var me = crMe_(token), out = crStartClass(token, classId, skills, minutes);
  note = calClean_(note, 140);
  if (note) sgLock_(function () { var list = tmRead_(), hit = null;
    list.forEach(function (x) { if (x.byId === me.id && x.cls === String(classId) && (!hit || x.start > hit.start)) hit = x; });
    if (hit) { hit.note = note; tmWrite_(list); } });
  return out;
}
function clsLive(token) {
  var me = crMe_(token), runs = tmRead_().filter(function (s) { return s.byId === me.id; });
  if (!runs.length) return [];
  var need = {}; runs.forEach(function (s) { s.sids.forEach(function (sid) { need[sid] = 1; }); });
  var ST = sgdStates_(need), names = sgdRoster_();
  return runs.map(function (s) { var skills = s.skills || [s.skill];
    var boys = s.sids.map(function (sid) { var sk = (ST[sid] && ST[sid].skills) || {}, st = 'waiting';
      skills.forEach(function (id) { var x = sk[id]; if (!x) return; var at = Number(x.at) || 0;
        if (x.m) { if (at >= s.start) st = 'done'; else if (st !== 'done') st = 'knew'; } else if (at >= s.start && st === 'waiting') st = 'working'; });
      return { sid: sid, name: names[sid] || sid, st: st }; }).sort(function (a, b) { return a.name.localeCompare(b.name); });
    return { id: s.id, name: s.name, clsName: s.clsName || '', skills: skills, start: s.start, until: s.until, now: Date.now(), note: s.note || '', boys: boys }; });
}
