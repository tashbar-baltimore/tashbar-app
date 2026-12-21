/* V2Boys.js: SIGNING UP A NEW BOY FOR 2.0, ONE BOY AT A TIME (HoS 2026-12-20; card docs/v2-all/pieces/signup.md on claude/v2-all).
   HoS: "we're not doing bulk joining. It's one kid at a time ... there's no automatic sign up. As a boy signs up, that's when he's given
   everything he needs. There's no like default." Who signs him up: "usually it's going to be a teacher or his parent". What is set:
   "his own personal work that he's doing every day ... this level math, this level English." A teacher adds him to a class later.
   - A 2.0 boy is a NEW record (tab V2_Boys). Nothing is copied from 1.0: no name, money, work or code. 1.0's boys stay in 1.0.
   - Any signed-in staff member or parent signs up one boy per call. Every field is given by that person; nothing has a default.
   - His code is stored only as salt + hash (msHash_, as 1.0 stores codes) and is unique across 1.0 boys, staff, parents and 2.0 boys.
   - A parent's sign-up links the boy to that parent, and to no one else. A parent sees only his own sons.
   - His level on each ladder (src/V2Ladder.js) is one rung. Each change, by anyone, is a row in V2_LevelLog with who made it.
   - His day (v2bMyDay): on each subject, the next lesson at his level that is on the approved list (V2_APPROVED, from LESSONS.json),
     then its game. Nothing approved at his level: that subject says so; it never falls back to something else.
   - Money (HoS 2026-12-20, later the same day: money is central in 2.0): a 2.0 boy is paid only by src/V2Money.js, into his own 2.0 ledger;
     GameCore (1.0) still pays only role 'kid'. His card and day here carry no money.
   Sign-in: msSignInCode(code, 'v2') (Kiosk.js) also knows 2.0 boys and gives role 'kid2'. 1.0 (no 'v2') never signs one in. */
var V2B = {
  BOYS: 'V2_Boys', LOG: 'V2_LevelLog', WORK: 'V2_Work', WLOG: 'V2_WorkLog',
  H: { V2_Work: ['id', 'boy_id', 'lesson_id', 'title', 'subject', 'due', 'given_at', 'given_by_kind', 'given_by_id', 'given_by_name', 'opened_at', 'done_at', 'right', 'of', 'active'],
       V2_WorkLog: ['at', 'work_id', 'boy_id', 'lesson_id', 'event', 'by_kind', 'by_id', 'by_name'],
       V2_Boys: ['id', 'first', 'last_initial', 'grade', 'code_salt', 'code_hash', 'levels_json', 'done_json', 'parent_id', 'classes_json', 'created_at', 'created_by', 'active'],
       V2_LevelLog: ['at', 'boy_id', 'subject', 'from', 'to', 'why', 'by_kind', 'by_id', 'by_name'] },
  NONE: 'none'   /* a level chosen on purpose: "not this subject yet" */
};
function v2bTab_(name) {
  var ss = msBook_(), sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.getRange(1, 1, 1, V2B.H[name].length).setValues([V2B.H[name]]).setFontWeight('bold'); sh.setFrozenRows(1); }
  return sh;
}
function v2bRows_(name) { var sh = msBook_().getSheetByName(name), n = sh ? sh.getLastRow() : 0;   /* reading never makes the tab */ return n < 2 ? [] : sh.getRange(2, 1, n - 1, V2B.H[name].length).getValues(); }
function v2bJson_(s, d) { try { var v = JSON.parse(String(s || '')); return v == null ? d : v; } catch (e) { return d; } }
function v2bOn_(v) { return !(v === false || String(v).toUpperCase() === 'FALSE'); }
function v2bBoy_(r, i) {
  return { row: i + 2, id: String(r[0]), first: String(r[1]), li: String(r[2]), grade: Number(r[3]), salt: String(r[4]), hash: String(r[5]),
    levels: v2bJson_(r[6], {}), done: v2bJson_(r[7], []), parent: String(r[8] || ''), classes: v2bJson_(r[9], []), at: r[10], by: v2bJson_(r[11], {}), active: v2bOn_(r[12]) };
}
function v2bBoys_() { return v2bRows_(V2B.BOYS).map(v2bBoy_).filter(function (b) { return b.id && b.active; }); }
function v2bName_(b) { return b.first + ' ' + b.li + '.'; }

/* ---------- the ladders ---------- */
function v2bSubj_(key) { for (var i = 0; i < V2_LADDER.length; i++) if (V2_LADDER[i].key === key) return V2_LADDER[i]; return null; }
function v2bGradeWord_(g) { return g === 0 ? 'Kindergarten' : 'Grade ' + g; }
function v2bRungIdx_(S, k) { for (var i = 0; i < S.rungs.length; i++) if (S.rungs[i].k === k) return i; return -1; }
function v2bLabel_(S, r) { return v2bGradeWord_(r.g) + ' ' + S.name + ': ' + (r.u && r.s.toLowerCase().indexOf(r.u.toLowerCase()) !== 0 ? r.u + ' \u00b7 ' : '') + r.s; }
function v2bLevelWords_(key, k) {
  var S = v2bSubj_(key); if (!S) return '';
  if (k === V2B.NONE) return S.name + ': not this subject yet';
  var i = v2bRungIdx_(S, k); return i < 0 ? S.name + ': a level that is no longer on the ladder (a teacher sets it again)' : v2bLabel_(S, S.rungs[i]);
}
/* every ladder in plain words, for the sign-up form and the teacher's level picker */
function v2bLadders(token) {
  v2bWho_(token);
  return { subjects: V2_LADDER.map(function (S) {
    return { key: S.key, name: S.name, rungs: S.rungs.map(function (r) { return { k: r.k, grade: r.g, unit: r.u || '', skill: r.s, label: v2bLabel_(S, r) }; }) };
  }), grades: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (g) { return { grade: g, name: v2bGradeWord_(g) }; }) };
}

/* ---------- who is asking ---------- */
function v2bWho_(token) {   /* a signed-in staff member or parent: {kind, id, name} */
  var s = msSession_(token);
  if (s.role === 'staff') { var w = s.who || {}; return { kind: 'staff', id: String(w.id || 'staff'), name: String(w.name || 'Staff'), head: w.role === 'head' }; }
  if (s.role === 'parent' && s.pid) {
    var p = acParentRows_().filter(function (x) { return x.id === s.pid && x.active; })[0];
    if (!p) throw new Error('Please sign in again.');
    return { kind: 'parent', id: String(p.id), name: String(p.title || p.name || 'Parent') };
  }
  throw new Error('Please sign in as a staff member or a parent.');
}
function v2bStaff_(token) { var w = v2bWho_(token); if (w.kind !== 'staff') throw new Error('Only a teacher can do that.'); return w; }
function v2bMine_(w, b) { return w.kind === 'staff' || (w.kind === 'parent' && b.parent === w.id); }

/* ---------- codes ---------- */
function v2bMatch_(code) {
  code = String(code || ''); if (!/^\d{4}$/.test(code)) return null;
  var bs = v2bBoys_(); for (var i = 0; i < bs.length; i++) if (bs[i].salt && msHash_(bs[i].salt, code) === bs[i].hash) return bs[i];
  return null;
}
function v2bCodeTaken_(code) { return sgCodeTaken_(code); }   /* sgCodeTaken_ (StaffGrid.js): 1.0 boys, staff, parents, and 2.0 boys */

/* ---------- sign up one boy ----------
   f = {first, lastInitial, grade, code, levels: {MATH: rung, WORDS: rung, GRAMMAR: rung, READING: rung}}; a rung is a key from v2bLadders or 'none'.
   Every field must be given. Returns {ok, id, name} or throws with a plain message naming what is missing. */
function v2bSignUp(token, f) {
  var w = v2bWho_(token); f = f && typeof f === 'object' ? f : {};
  var first = String(f.first == null ? '' : f.first).replace(/\s+/g, ' ').trim(), li = String(f.lastInitial == null ? '' : f.lastInitial).replace(/[\s.]/g, '').toUpperCase();
  var miss = [];
  if (!first) miss.push('his first name');
  if (!li) miss.push('the first letter of his last name');
  if (f.grade === '' || f.grade == null) miss.push('his grade');
  if (f.code === '' || f.code == null) miss.push('his sign-in code');
  var lv = f.levels && typeof f.levels === 'object' ? f.levels : {};
  V2_LADDER.forEach(function (S) { if (!lv[S.key]) miss.push('his level in ' + S.name); });
  if (miss.length) throw new Error('Please fill in ' + miss.join(', ') + '.');
  if (!/^[A-Za-z][A-Za-z' -]{0,23}$/.test(first)) throw new Error('His first name: letters only, up to 24.');
  if (!/^[A-Z]$/.test(li)) throw new Error('The last name: only its first letter.');
  var grade = Number(f.grade); if (!(grade >= 0 && grade <= 8 && Math.floor(grade) === grade)) throw new Error('His grade must be Kindergarten or Grade 1 to 8.');
  var code = String(f.code).replace(/\s/g, '');
  if (!/^\d{4}$/.test(code)) throw new Error('His sign-in code must be 4 digits.');
  if (!sgCodeOk_(code)) throw new Error('That code is too easy to guess (like 1234 or 1111). Pick a different one.');
  var levels = {};
  V2_LADDER.forEach(function (S) { var k = String(lv[S.key]); if (k !== V2B.NONE && v2bRungIdx_(S, k) < 0) throw new Error('His level in ' + S.name + ' is not on the ladder.'); levels[S.key] = k; });
  first = first.charAt(0).toUpperCase() + first.slice(1);
  return sgLock_(function () {
    if (v2bCodeTaken_(code)) throw new Error('That code is already used. Pick a different 4-digit code.');
    var rows = v2bRows_(V2B.BOYS), max = 0;
    rows.forEach(function (r) { var m = /^V2B(\d+)$/.exec(String(r[0])); if (m) max = Math.max(max, Number(m[1])); });
    var id = 'V2B' + ('000' + (max + 1)).slice(-4), salt = Utilities.getUuid(), at = new Date();
    v2bTab_(V2B.BOYS).appendRow([id, first, li, grade, salt, msHash_(salt, code), JSON.stringify(levels), '[]', w.kind === 'parent' ? w.id : '', '[]', at,
      JSON.stringify({ kind: w.kind, id: w.id, name: w.name }), true]);
    var log = v2bTab_(V2B.LOG);
    V2_LADDER.forEach(function (S) { log.appendRow([at, id, S.key, '', levels[S.key], 'sign-up', w.kind, w.id, w.name]); });
    return { ok: true, id: id, name: first + ' ' + li + '.' };
  });
}

/* ---------- the boys a person may see: staff all 2.0 boys, a parent only his own sons ---------- */
function v2bCard_(b, withLog) {
  var o = { id: b.id, name: v2bName_(b), grade: b.grade, gradeName: v2bGradeWord_(b.grade), classes: b.classes, by: b.by && b.by.name ? b.by.name + (b.by.kind === 'parent' ? ' (parent)' : '') : '',
    levels: V2_LADDER.map(function (S) { var k = b.levels[S.key] || ''; return { key: S.key, subject: S.name, k: k, words: k ? v2bLevelWords_(S.key, k) : S.name + ': not set' }; }) };
  if (withLog) o.log = v2bRows_(V2B.LOG).filter(function (r) { return String(r[1]) === b.id; }).map(function (r) {
    return { at: new Date(r[0]).getTime(), subject: String(r[2]), from: r[3] ? v2bLevelWords_(String(r[2]), String(r[3])) : '', to: v2bLevelWords_(String(r[2]), String(r[4])), why: String(r[5]), by: String(r[8]), byKind: String(r[6]) };
  }).reverse().slice(0, 60);
  if (withLog) { var W = v2bWorkOf_([b.id]); o.work = W.map(function (w) { return v2bWorkOut_(w, v2bName_(b)); });
    o.log = o.log.concat(v2bRows_(V2B.WLOG).filter(function (r) { return String(r[2]) === b.id; }).map(function (r) {
      var w = W.filter(function (x) { return x.id === String(r[1]); })[0], L = v2bLesson_(String(r[3]));
      return { at: new Date(r[0]).getTime(), subject: L ? L.subject : '', from: '', to: w ? w.title : L ? L.title : String(r[3]), why: String(r[4]), by: String(r[7]), byKind: String(r[5]), work: true };
    })).sort(function (x, y) { return y.at - x.at; }).slice(0, 80); }
  return o;
}
function v2bList(token) {
  var w = v2bWho_(token);
  return { kind: w.kind, boys: v2bBoys_().filter(function (b) { return v2bMine_(w, b); }).map(function (b) { return v2bCard_(b, false); })
    .sort(function (a, b) { return a.name.localeCompare(b.name); }) };
}
function v2bBoy(token, id) {
  var w = v2bWho_(token), b = v2bBoys_().filter(function (x) { return x.id === String(id || ''); })[0];
  if (!b || !v2bMine_(w, b)) throw new Error('That boy is not on your list.');
  return v2bCard_(b, true);
}

/* ---------- a teacher changes a level (recorded with who made it) ---------- */
function v2bSetLevel(token, id, key, rung) {
  var w = v2bStaff_(token), S = v2bSubj_(String(key || '')); rung = String(rung || '');
  if (!S) throw new Error('Pick a subject.');
  if (!rung) throw new Error('Pick his new level in ' + S.name + '.');
  if (rung !== V2B.NONE && v2bRungIdx_(S, rung) < 0) throw new Error('That level is not on the ' + S.name + ' ladder.');
  return sgLock_(function () {
    var b = v2bBoys_().filter(function (x) { return x.id === String(id || ''); })[0]; if (!b) throw new Error('That boy is not on the list.');
    var from = b.levels[S.key] || ''; if (from === rung) return { ok: true, same: true, boy: v2bCard_(b, true) };
    b.levels[S.key] = rung; v2bTab_(V2B.BOYS).getRange(b.row, 7).setValue(JSON.stringify(b.levels));
    v2bTab_(V2B.LOG).appendRow([new Date(), b.id, S.key, from, rung, 'teacher change', w.kind, w.id, w.name]);
    return { ok: true, boy: v2bCard_(b, true) };
  });
}

/* ---------- a teacher adds him to one of his classes (MS_Classes; the class row itself is not changed, so 1.0 is untouched) ---------- */
function v2bClasses(token) {
  var w = v2bStaff_(token);
  return { classes: crRows_(CR.CLS).filter(function (r) { return r[0] && crOn_(r[7]) && (w.head || String(r[1]) === w.id); })
    .map(function (r) { return { id: String(r[0]), name: String(r[3]), teacher: String(r[2]) }; }) };
}
function v2bAddToClass(token, id, classId) {
  var w = v2bStaff_(token), cls = v2bClasses(token).classes.filter(function (c) { return c.id === String(classId || ''); })[0];
  if (!cls) throw new Error('Pick one of your classes.');
  return sgLock_(function () {
    var b = v2bBoys_().filter(function (x) { return x.id === String(id || ''); })[0]; if (!b) throw new Error('That boy is not on the list.');
    if (!b.classes.some(function (c) { return c.id === cls.id; })) {
      b.classes.push({ id: cls.id, name: cls.name, teacher: cls.teacher, by: w.name, at: sgToday_() });
      v2bTab_(V2B.BOYS).getRange(b.row, 10).setValue(JSON.stringify(b.classes));
    }
    return { ok: true, boy: v2bCard_(b, true) };
  });
}

/* the approved lessons (src/V2Ladder.js, made from LESSONS.json). The test kit's made-up databases (SELFTEST_...) may set their own made-up list. */
function v2bApproved_() {
  if (/^SELFTEST_/.test(String(TL.sheet))) { var t = PropertiesService.getScriptProperties().getProperty('V2B_TEST_APPROVED'); if (t) return JSON.parse(t); }
  return V2_APPROVED;
}
/* ---------- his day: the next approved lesson at his level on each subject, then its game ---------- */
var V2B_GAMES = { yard: "The Builders' Yard", 'sky-bridges': 'The Sky Bridges', snowline: 'Snowline', 'case-files': 'The Case Files', bakery: 'The Bakery', market: 'Market Street',
  'word-tower': 'The Word Tower', 'switch-yard': 'The Switch Yard', 'midbar-dash': 'Midbar Dash' };
function v2bKid_(token) {
  var s = msSession_(token); if (s.role !== 'kid2') throw new Error('Please sign in with your code.');
  var b = v2bBoys_().filter(function (x) { return x.id === String(s.sid); })[0]; if (!b) throw new Error('Please sign in again.');
  return b;
}
/* the next approved lesson on subject S for boy b: from his rung up to the end of his level (the grade of his rung), the first approved one he has not finished */
function v2bNext_(b, S) {
  var k = b.levels[S.key] || '', i = v2bRungIdx_(S, k), done = {};
  (b.done || []).forEach(function (d) { done[d] = 1; });
  if (k === V2B.NONE) return { none: true, why: 'Not part of your work yet.' };
  if (i < 0) return { why: 'Your teacher will set your level.' };
  var g = S.rungs[i].g, AP = v2bApproved_();
  for (var j = i; j < S.rungs.length && S.rungs[j].g === g; j++) {
    for (var a = 0; a < AP.length; a++) { var L = AP[a]; if (L.subject === S.key && L.rung === S.rungs[j].k && !done[L.id]) return { lesson: L, rung: j }; }
  }
  return { why: 'No lesson is ready at your level yet.' };
}
function v2bMyDay(token) {
  var b = v2bKid_(token);
  return { name: v2bName_(b), first: b.first, grade: b.grade, given: v2bGivenOf_(b), subjects: V2_LADDER.map(function (S) {
    var n = v2bNext_(b, S), o = { key: S.key, subject: S.name, level: v2bLevelWords_(S.key, b.levels[S.key] || '') };
    if (n.lesson) { var L = n.lesson; o.lesson = { id: L.id, title: L.title, page: L.page }; if (L.game) o.game = { id: L.game, name: V2B_GAMES[L.game] || L.game, rung: L.gameRung }; }
    else { o.note = n.why; if (n.none) o.off = true; }
    return o;
  }) };
}
/* he finished a lesson (the lesson's Done screen, passed): if it is his next lesson on that subject, he moves up to the rung after it */
function v2bFinished(token, lessonId, right, of) {
  var s = msSession_(token); if (s.role !== 'kid2') throw new Error('Please sign in with your code.');
  lessonId = String(lessonId || '');
  var L = v2bApproved_().filter(function (x) { return x.id === lessonId; })[0]; if (!L) throw new Error('That lesson is not in 2.0.');
  of = Math.floor(Number(of)); of = of > 0 && of <= 500 ? of : ''; right = Math.floor(Number(right)); right = of !== '' && right >= 0 && right <= of ? right : '';
  return sgLock_(function () {
    var b = v2bKid_(token), S = v2bSubj_(L.subject), n = v2bNext_(b, S), at = new Date(), me = { kind: 'kid2', id: b.id, name: v2bName_(b) };
    /* given work for this lesson is done (LIVE1), with his score; logged */
    var open = v2bWorkOf_([b.id]).filter(function (x) { return x.lesson === L.id && !x.done; });
    open.forEach(function (x) { v2bTab_(V2B.WORK).getRange(x.row, 12, 1, 3).setValues([[at, right, of]]); v2bWlog_(at, x, b.id, L.id, 'finished' + (of !== '' ? ' ' + right + ' of ' + of : ''), me); });
    if (!n.lesson || n.lesson.id !== L.id) {
      if (open.length && b.done.indexOf(L.id) < 0) { b.done.push(L.id); v2bTab_(V2B.BOYS).getRange(b.row, 8).setValue(JSON.stringify(b.done)); }   /* done: the ladder will not give it again */
      return { ok: true, moved: false, work: open.length };
    }
    var from = b.levels[S.key], to = n.rung + 1 < S.rungs.length ? S.rungs[n.rung + 1].k : S.rungs[n.rung].k;
    b.done.push(L.id); b.levels[S.key] = to;
    var sh = v2bTab_(V2B.BOYS); sh.getRange(b.row, 7, 1, 2).setValues([[JSON.stringify(b.levels), JSON.stringify(b.done)]]);
    v2bTab_(V2B.LOG).appendRow([at, b.id, S.key, from, to, 'finished ' + L.title, 'kid2', b.id, v2bName_(b)]);
    return { ok: true, moved: true, level: v2bLevelWords_(S.key, to), work: open.length };
  });
}

/* ---------- WORK GIVEN TO A 2.0 STUDENT, AND HOW FAR THEY GOT (LIVE1, 2026-12-21; card docs/v2-all/pieces/LIVE1-HANDOFF.md) ----------
   The ask: "Staff needs one obvious way to add a student, assign work, and see assignments in progress."
   - Give Work (Royal Road, Headquarters) gives one or more approved 2.0 lessons to one or more 2.0 students: a row in V2_Work each.
     Only approved lessons (LESSONS.json via V2Ladder.js); the same open lesson is never given twice to the same student.
   - Their day (v2bMyDay) lists the given lessons first, before the ladder's next lesson.
   - Opening a given lesson marks it started; the lesson's Done (passed) marks it done with the score. Each step is a row in V2_WorkLog
     with who did it and when: given, opened (every open, so a reopen shows), finished, taken back.
   - v2bProgress: staff see every given lesson with Given / Started / Done; a parent sees only their own children's. No money here. */
function v2bLesson_(id) { return v2bApproved_().filter(function (x) { return x.id === id; })[0] || null; }
function v2bWork_() {
  return v2bRows_(V2B.WORK).map(function (r, i) {
    return { row: i + 2, id: String(r[0]), boy: String(r[1]), lesson: String(r[2]), title: String(r[3]), subject: String(r[4]), due: v2bDay_(r[5]),
      at: r[6] ? new Date(r[6]).getTime() : 0, by: { kind: String(r[7]), id: String(r[8]), name: String(r[9]) },
      opened: r[10] ? new Date(r[10]).getTime() : 0, done: r[11] ? new Date(r[11]).getTime() : 0, right: r[12] === '' ? null : Number(r[12]), of: r[13] === '' ? null : Number(r[13]), active: v2bOn_(r[14]) };
  }).filter(function (w) { return w.id && w.active; });
}
function v2bDay_(v) { if (!v) return ''; if (Object.prototype.toString.call(v) === '[object Date]') return Utilities.formatDate(v, 'UTC', 'yyyy-MM-dd'); return String(v).slice(0, 10); }
function v2bWorkOf_(ids) { var m = {}; ids.forEach(function (i) { m[i] = 1; }); return v2bWork_().filter(function (w) { return m[w.boy]; }); }
function v2bWorkOut_(w, boyName) {
  return { id: w.id, boyId: w.boy, boy: boyName || '', lesson: w.lesson, title: w.title, subject: w.subject, due: w.due, givenAt: w.at, givenBy: w.by.name,
    opened: w.opened || null, done: w.done || null, right: w.right, of: w.of, state: w.done ? 'done' : w.opened ? 'started' : 'given' };
}
function v2bWlog_(at, w, boyId, lessonId, event, who) { v2bTab_(V2B.WLOG).appendRow([at, w ? w.id : '', boyId, lessonId, event, who.kind, who.id, who.name]); }
function v2bGive(token, boyIds, lessonIds, due) {
  var w = v2bStaff_(token);
  boyIds = (Array.isArray(boyIds) ? boyIds : [boyIds]).map(String).filter(Boolean); lessonIds = (Array.isArray(lessonIds) ? lessonIds : [lessonIds]).map(String).filter(Boolean);
  if (!boyIds.length) throw new Error('Pick at least one student.');
  if (!lessonIds.length) throw new Error('Pick at least one lesson.');
  if (boyIds.length > 60 || lessonIds.length > 12) throw new Error('That is too much at once. Give fewer lessons or to fewer students.');
  due = String(due || ''); if (due && !/^\d{4}-\d{2}-\d{2}$/.test(due)) throw new Error('Pick a day it is due.');
  var Ls = lessonIds.map(function (id) { var L = v2bLesson_(id); if (!L) throw new Error('That lesson is not approved for 2.0 yet.'); return L; });
  return sgLock_(function () {
    var boys = v2bBoys_(), open = v2bWork_().filter(function (x) { return !x.done; }), rows = v2bRows_(V2B.WORK), max = 0, at = new Date(), given = [], skipped = 0;
    rows.forEach(function (r) { var m = /^V2W(\d+)$/.exec(String(r[0])); if (m) max = Math.max(max, Number(m[1])); });
    boyIds.forEach(function (bid) {
      var b = boys.filter(function (x) { return x.id === bid; })[0]; if (!b) throw new Error('That student is not on the list.');
      Ls.forEach(function (L) {
        if (open.some(function (x) { return x.boy === bid && x.lesson === L.id; })) { skipped++; return; }
        var id = 'V2W' + ('0000' + (++max)).slice(-5), S = v2bSubj_(L.subject);
        v2bTab_(V2B.WORK).appendRow([id, bid, L.id, L.title, S ? S.name : L.subject, due, at, w.kind, w.id, w.name, '', '', '', '', true]);
        v2bWlog_(at, { id: id }, bid, L.id, 'given', w); given.push(id);
      });
    });
    return { ok: true, given: given.length, skipped: skipped, ids: given };
  });
}
function v2bTakeBack(token, workId) {
  var w = v2bStaff_(token);
  return sgLock_(function () {
    var x = v2bWork_().filter(function (r) { return r.id === String(workId || ''); })[0]; if (!x) throw new Error('That work is not on the list.');
    if (x.done) throw new Error('It is already done, so it stays.');
    v2bTab_(V2B.WORK).getRange(x.row, 15).setValue(false); v2bWlog_(new Date(), x, x.boy, x.lesson, 'taken back', w);
    return { ok: true };
  });
}
function v2bProgress(token) {
  var who = v2bWho_(token), boys = v2bBoys_().filter(function (b) { return v2bMine_(who, b); }), name = {};
  boys.forEach(function (b) { name[b.id] = v2bName_(b); });
  var W = v2bWorkOf_(boys.map(function (b) { return b.id; })).map(function (x) { return v2bWorkOut_(x, name[x.boy]); });
  W.sort(function (a, b) { return (a.done ? 1 : 0) - (b.done ? 1 : 0) || (b.done || b.opened || b.givenAt) - (a.done || a.opened || a.givenAt); });
  return { kind: who.kind, work: W.slice(0, 200), counts: { given: W.filter(function (x) { return x.state === 'given'; }).length,
    started: W.filter(function (x) { return x.state === 'started'; }).length, done: W.filter(function (x) { return x.state === 'done'; }).length } };
}
/* the student opened a 2.0 lesson: given work for it is now started; every open is logged (a reopen too) */
function v2bOpened(token, lessonId) {
  var b = v2bKid_(token); lessonId = String(lessonId || ''); if (!v2bLesson_(lessonId)) throw new Error('That lesson is not in 2.0.');
  var me = { kind: 'kid2', id: b.id, name: v2bName_(b) };
  return sgLock_(function () {
    var mine = v2bWorkOf_([b.id]).filter(function (x) { return x.lesson === lessonId; }), open = mine.filter(function (x) { return !x.done; }), at = new Date();
    open.forEach(function (x) { if (!x.opened) v2bTab_(V2B.WORK).getRange(x.row, 11).setValue(at); });
    var x = open[0] || mine[mine.length - 1] || null;
    v2bWlog_(at, x, b.id, lessonId, x && x.done ? 'opened again' : 'opened', me);
    return { ok: true, given: open.length > 0 };
  });
}
/* his given work, newest first, for his day */
function v2bGivenOf_(b) {
  return v2bWorkOf_([b.id]).filter(function (x) { return !x.done; }).map(function (x) {
    var L = v2bLesson_(x.lesson); if (!L) return null;
    var o = { work: x.id, due: x.due, by: x.by.name, lesson: { id: L.id, title: L.title, page: L.page }, subject: x.subject };
    if (L.game) o.game = { id: L.game, name: V2B_GAMES[L.game] || L.game, rung: L.gameRung };
    return o;
  }).filter(Boolean);
}
