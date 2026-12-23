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
  BOYS: 'V2_Boys', LOG: 'V2_LevelLog',
  H: { V2_Boys: ['id', 'first', 'last_initial', 'grade', 'code_salt', 'code_hash', 'levels_json', 'done_json', 'parent_id', 'classes_json', 'created_at', 'created_by', 'active'],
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
/* ---------- his work: what he is working on, what he finished, the games he played (LIVE-PROGRESS, 2026-12-21) ----------
   Staff (and his parent) see "in progress": a lesson he opened and has not finished. Read from what the 2.0 lesson and game already
   report (V2_PayState in src/V2Money.js: when he first opened each lesson, how many answers, passed) plus his finished list here;
   nothing new is written and no money is read. `states` is V2_PayState's rows, read once for a whole list. */
function v2bStates_() { return typeof v2mRows_ === 'function' && typeof V2M === 'object' ? v2mRows_(V2M.STATE) : []; }
function v2bWork_(b, states) {
  var byPage = {}, byId = {}; v2bApproved_().forEach(function (L) { var pg = String(L.page || '').replace(/^\/+|\.html$/g, ''); byPage[pg] = L; byId[L.id] = L; });
  var when = function (v) { var t = v instanceof Date ? v.getTime() : Number(v) || new Date(v).getTime(); return isFinite(t) ? t : 0; };
  var lessons = {}, games = [];
  (states || []).forEach(function (r) {
    if (String(r[0]) !== b.id) return;
    var what = String(r[1]), st = v2bJson_(r[2], {}), last = when(r[3]);
    if (/^L:/.test(what)) {
      var pg = what.slice(2), L = byPage[pg]; if (!L) return;
      lessons[L.id] = { id: L.id, title: L.title || pg, subject: L.subject, page: pg, opened: when(st.first) || last, last: last, answers: Number(st.work) || 0, passed: !!st.passed };
    } else if (/^G:/.test(what)) {
      var g = what.slice(2); games.push({ id: g, name: (typeof V2B_GAMES === 'object' && V2B_GAMES[g]) || g, last: last, levels: Object.keys(st.best || {}).length });
    }
  });
  (b.done || []).forEach(function (id) { var L = byId[id]; if (!L) return; var x = lessons[id] || (lessons[id] = { id: id, title: L.title || id, subject: L.subject, page: String(L.page || '').replace(/^\/+|\.html$/g, ''), opened: 0, last: 0, answers: 0 }); x.passed = true; });
  var all = Object.keys(lessons).map(function (k) { return lessons[k]; }), late = function (a, c) { return (c.last || c.opened) - (a.last || a.opened); };
  return { working: all.filter(function (x) { return !x.passed; }).sort(late), done: all.filter(function (x) { return x.passed; }).sort(late),
    games: games.sort(function (a, c) { return c.last - a.last; }) };
}
function v2bCard_(b, withLog, states) {
  var w = v2bWork_(b, states);
  var o = { id: b.id, working: w.working.map(function (x) { return x.title; })[0] || '', workingCount: w.working.length, doneCount: w.done.length, name: v2bName_(b), grade: b.grade, gradeName: v2bGradeWord_(b.grade), classes: b.classes, by: b.by && b.by.name ? b.by.name + (b.by.kind === 'parent' ? ' (parent)' : '') : '',
    levels: V2_LADDER.map(function (S) { var k = b.levels[S.key] || ''; return { key: S.key, subject: S.name, k: k, words: k ? v2bLevelWords_(S.key, k) : S.name + ': not set' }; }) };
  if (withLog) o.log = v2bRows_(V2B.LOG).filter(function (r) { return String(r[1]) === b.id; }).map(function (r) {
    return { at: new Date(r[0]).getTime(), subject: String(r[2]), from: r[3] ? v2bLevelWords_(String(r[2]), String(r[3])) : '', to: v2bLevelWords_(String(r[2]), String(r[4])), why: String(r[5]), by: String(r[8]), byKind: String(r[6]) };
  }).reverse().slice(0, 60);
  if (withLog) {
    o.work = w;
    /* his work log: each lesson he opened (when), alongside the level changes above, newest first */
    w.working.concat(w.done).forEach(function (x) { if (x.opened) o.log.push({ at: x.opened, subject: x.subject, from: '', to: '', why: 'opened ' + x.title, by: v2bName_(b), byKind: 'kid2' }); });
    /* his reviews over days (src/V2Loop.js, F5): the next one per skill, and each one he played */
    if (typeof v2lHistory_ === 'function' && typeof v2mLedger_ === 'function') {
      o.reviews = v2lHistory_(b.id).map(function (r) { return { title: r.title, next: r.next, kept: r.kept, count: r.hist.length }; });
      v2lHistory_(b.id).forEach(function (r) { r.hist.forEach(function (h) { o.log.push({ at: Date.parse(h.day + 'T12:00:00Z'), subject: 'MATH', from: '', to: '', why: h.why, by: v2bName_(b), byKind: 'kid2' }); }); });
    }
    o.log.sort(function (a, c) { return c.at - a.at; }); o.log = o.log.slice(0, 60);
  }
  return o;
}
function v2bList(token) {
  var w = v2bWho_(token);
  var states = v2bStates_();
  return { kind: w.kind, boys: v2bBoys_().filter(function (b) { return v2bMine_(w, b); }).map(function (b) { return v2bCard_(b, false, states); })
    .sort(function (a, b) { return a.name.localeCompare(b.name); }) };
}
function v2bBoy(token, id) {
  var w = v2bWho_(token), b = v2bBoys_().filter(function (x) { return x.id === String(id || ''); })[0];
  if (!b || !v2bMine_(w, b)) throw new Error('That boy is not on your list.');
  return v2bCard_(b, true, v2bStates_());
}

/* ---------- a teacher changes a level (recorded with who made it) ---------- */
function v2bSetLevel(token, id, key, rung) {
  var w = v2bStaff_(token), S = v2bSubj_(String(key || '')); rung = String(rung || '');
  if (!S) throw new Error('Pick a subject.');
  if (!rung) throw new Error('Pick his new level in ' + S.name + '.');
  if (rung !== V2B.NONE && v2bRungIdx_(S, rung) < 0) throw new Error('That level is not on the ' + S.name + ' ladder.');
  return sgLock_(function () {
    var b = v2bBoys_().filter(function (x) { return x.id === String(id || ''); })[0]; if (!b) throw new Error('That boy is not on the list.');
    var from = b.levels[S.key] || ''; if (from === rung) return { ok: true, same: true, boy: v2bCard_(b, true, v2bStates_()) };
    b.levels[S.key] = rung; v2bTab_(V2B.BOYS).getRange(b.row, 7).setValue(JSON.stringify(b.levels));
    v2bTab_(V2B.LOG).appendRow([new Date(), b.id, S.key, from, rung, 'teacher change', w.kind, w.id, w.name]);
    return { ok: true, boy: v2bCard_(b, true, v2bStates_()) };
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
    return { ok: true, boy: v2bCard_(b, true, v2bStates_()) };
  });
}

/* the approved lessons (src/V2Ladder.js, made from LESSONS.json). The test kit's made-up databases (SELFTEST_...) may set their own made-up list. */
function v2bApproved_() {
  if (/^SELFTEST_/.test(String(TL.sheet))) { var t = PropertiesService.getScriptProperties().getProperty('V2B_TEST_APPROVED'); if (t) return JSON.parse(t); }
  return V2_APPROVED;
}
/* ---------- his day: the next approved lesson at his level on each subject, then its game ---------- */
var V2B_GAMES = { yard: "The Builders' Yard", 'sky-bridges': 'The Sky Bridges', snowline: 'Snowline', 'case-files': 'The Case Files', bakery: 'The Bakery', market: 'Market Street',
  'word-tower': 'The Word Tower', 'switch-yard': 'The Switch Yard', 'midbar-dash': 'Midbar Dash',
  'cedar-peak': 'The Cedar Peak Cup', trail: 'The Trail Riders', 'cable-car': 'The Last Cable Car', 'focus-cart': 'The Downhill Run', river: 'The River Run', flight: 'The Valley Flight',
  harbour: 'The Harbour Pilot', case: 'The Case Files', 'quiz-show': 'Quiz Showdown' };   /* staff see the game's name, never its folder (LIVE-STAFF) */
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
  var b = v2bKid_(token), given = typeof v2gOpenFor_ === 'function' ? v2gOpenFor_(b.id) : [];   /* Give Work (src/V2Give.js): a given lesson comes first on its subject */
  return { name: v2bName_(b), first: b.first, grade: b.grade, subjects: V2_LADDER.map(function (S) {
    var n = v2bNext_(b, S), o = { key: S.key, subject: S.name, level: v2bLevelWords_(S.key, b.levels[S.key] || '') };
    var g = given.filter(function (x) { var L = v2gLesson_(x.lid); return L && L.subject === S.key; })[0];
    if (g) n = { lesson: v2gLesson_(g.lid), given: { by: g.by.name, due: g.due } };
    if (n.lesson) { var L = n.lesson; o.lesson = { id: L.id, title: L.title, page: L.page }; if (n.given) o.given = n.given; if (L.game) o.game = { id: L.game, name: V2B_GAMES[L.game] || L.game, rung: L.gameRung }; }
    else { o.note = n.why; if (n.none) o.off = true; }
    return o;
  }) };
}
/* he finished a lesson (the lesson's Done screen, passed): if it is his next lesson on that subject, he moves up to the rung after it */
function v2bFinished(token, lessonId) {
  var s = msSession_(token); if (s.role !== 'kid2') throw new Error('Please sign in with your code.');
  lessonId = String(lessonId || '');
  var L = v2bApproved_().filter(function (x) { return x.id === lessonId; })[0]; if (!L) throw new Error('That lesson is not in 2.0.');
  return sgLock_(function () { return v2bMoveUp_(v2bKid_(token), L); });
}
/* he finished lesson L: a lesson given in Give Work is now done (src/V2Give.js), and when L is his next lesson on its subject he moves up
   (call inside sgLock_; used by v2bFinished and by the server's own pass record, v2bPassedPage_) */
function v2bMoveUp_(b, L) {
  var S = v2bSubj_(L.subject), n = S ? v2bNext_(b, S) : {};
  var gave = typeof v2gFinished_ === 'function' ? v2gFinished_(b.id, L.id) : 0;   /* a lesson given in Give Work (src/V2Give.js) is now done */
  if (!n.lesson || n.lesson.id !== L.id) {
    if (gave && S) { if (b.done.indexOf(L.id) < 0) { b.done.push(L.id); v2bTab_(V2B.BOYS).getRange(b.row, 8).setValue(JSON.stringify(b.done)); }
      v2bTab_(V2B.LOG).appendRow([new Date(), b.id, S.key, b.levels[S.key] || '', b.levels[S.key] || '', 'finished ' + L.title + ' (given)', 'kid2', b.id, v2bName_(b)]); }
    return { ok: true, moved: false, given: gave > 0 };
  }
  var from = b.levels[S.key], to = n.rung + 1 < S.rungs.length ? S.rungs[n.rung + 1].k : S.rungs[n.rung].k;
  b.done.push(L.id); b.levels[S.key] = to;
  var sh = v2bTab_(V2B.BOYS); sh.getRange(b.row, 7, 1, 2).setValues([[JSON.stringify(b.levels), JSON.stringify(b.done)]]);
  v2bTab_(V2B.LOG).appendRow([new Date(), b.id, S.key, from, to, 'finished ' + L.title, 'kid2', b.id, v2bName_(b)]);
  return { ok: true, moved: true, level: v2bLevelWords_(S.key, to), given: gave > 0 };
}
/* LIVE-STAFF 2026-12-21: the server recorded his pass (src/V2Money.js v2LessonSave: a real check, a sitting long enough), so he moves up
   here too. The lesson engine never sends the Royal Road a {tl2:'done'} (it goes straight on to the game half), so without this a boy who
   passed was given the same lesson again the next day. Call inside sgLock_. */
function v2bPassedPage_(bid, page) {
  var pg = String(page || '').replace(/^\/+|\.html$/g, ''), b = v2bBoys_().filter(function (x) { return x.id === String(bid); })[0];
  var L = v2bApproved_().filter(function (x) { return String(x.page || '').replace(/^\/+|\.html$/g, '') === pg; })[0];
  return b && L ? v2bMoveUp_(b, L) : { ok: true, moved: false };
}
