/* KESER GIRLS 3.0 · THE GIRLS' RECORDS (server only, no screens). HoS 2026-11-26; owner M. Heinemann (keser/README.md).
   The girls' records live in their OWN Firestore database, named "keser", in project tashbar-learning-live
   (M. Heinemann 2026-11-26, choice 1). This file is handed that database and nothing else: it never sees the boys'
   database, never loads the boys' server code (runtime.js, fsstore.js, src/), and refuses any database not named "keser".
   The boys' app never reaches this file: functions/index.js sends a request here only when it says {keser: ...},
   before any boys' code runs, and every boys' call keeps its old path.

   WHAT IS KEPT (collections in the "keser" database)
     girls/<id>        first name, grade, class, crown colour, place (everyone starts at the same place: 'start')
     girlcodes/<hash>  her private sign-in code, kept only as a keyed scramble (HMAC), never the code itself
     staff/<id>        a staff member's name and role ('lead' or 'staff')
     staffcodes/<hash> a staff sign-in code, kept the same way, apart from the girls' codes
     sessions/<hash>   who is signed in on a device (girl or staff), until when; the device holds the token, we keep its scramble
     steps/<id>        what she did: one lesson step, right or wrong, when, how long
     throttle/<hash>   wrong sign-in tries per device address, so codes cannot be guessed
     stepcount/<id>    how many steps a girl saved today (a cap, so no one can fill the records)
     sys/pepper        the random key for the scrambles (made on first use; it never leaves the server)
     sys/housepoints   the points teachers added to each house (the House Points app), kept as one total per house
     pointlog/<id>     each time a teacher added points: which house, how many, which teacher, when, and whether it was undone
     pointcount/<id>   how many times a teacher added points today (a cap, so a stuck finger cannot run away)
     tests/<girl>_<t>  a test a teacher gave one girl (TESTS below): when, by whom, and once she finished: her score and each answer

   THE RULES (each one tested in tests/lib/keserserver.js)
     - A girl signs in with her code and from then on the server knows who she is from her session.
       Nothing she sends can name another girl: girl calls take no girl id at all.
     - Staff codes are separate from girls' codes (different collections, different length) and checked here.
       A girl's session is refused on every staff call, and a staff session on every girl call.
     - A girl's code is shown ONCE, when it is made (Add a girl, New code). Lists and cards never carry a code.
       A new code ends the old one and signs her out everywhere.
     - Codes and tokens are never written to a log. Errors never repeat what was sent.
     - Only the calls listed in GIRL and STAFF exist here; any other name (for example a boys' call) is refused.
     - No money. Gems, house points and shop prices (keser/GEMS.md) are set here by the server only; the page never sets an amount.

   CALLS: route(body, ip, getDb, adminKey) with body = { api: 1, keser: '<call>', args: [...] }.
     girl:   signIn(code) · me(token) · saveSteps(token, steps) · signOut(token)
             signUp({first, last, grade, code}) · nameSignIn(first, last, code): M. Heinemann 2026-11-30, "Can the girls create their own sign-in codes?
             ... first name and their last name and what sign-in code ... so they could each choose their own." She makes her own sign-in with a
             4-number code she chooses and starts at once; she signs in with her name AND her code (the code alone opens nothing, so four numbers
             are not enough for a stranger). A new girl shows on the staff page under "New girls" until a teacher OKs her (or removes her).
     staff:  staffSignIn(code) · girls(token) · addGirl(token, profile) · editGirl(token, id, profile)
             newCode(token, id) · girlCard(token, id) · addStaff(token, name) (lead only) · signOut(token)
             okGirl(token, id) · removeGirl(token, id): a new girl who signed up herself is OKed (she stays) or removed (her sign-in stops)
     board:  houses(): the three houses' points only, with no sign-in and no names, for the classroom board (M. Heinemann 2026-11-30)
     gems:   myGems(token): her gems, her house and the three houses' points (keser/GEMS.md, M. Heinemann 2026-11-30: "every 1000 gems should
             get a house point ... gems like I did in the app originally ... finishing a section or getting a streak or doing it well").
             saveSteps pays her gems for NEW steps only (a step sent twice pays once): a right answer 1, a finished lesson 10 (once per lesson),
             3 lessons in one day 10, the treasure chest (that goal on 4 days of one week, Sunday to Friday) 50, a streak of 3 / 5 school days
             in a row 10 / 25. Every 1,000 gems of hers is 1 point for her house. Gems are never shown on staff screens.
             Her house: she taps it when she signs up; staff may change it (editGirl). M. Heinemann 2026-11-30.
     shop:   myRoom(token).room · buyItem(token, id) · placeItem(token, id): her Gem Shop (M. Heinemann 2026-12-02). She spends gems on
             things for her room (prices in SHOP, set here only); spending never lowers her house's points or her level, which count every
             gem she earned. She may put up any thing she owns, free.
     points: the teachers' House Points app (M. Heinemann 2026-12-01: "a teacher can have the app open on her phone ... I can add points
             accordingly ... whenever we add points on the other app, it automatically adds on to the keser Learning app"). Every teacher may add
             points; a house gets +1, +5 or +10 at a time (never another amount: the server sets it). Undo takes back one adding: a teacher her own,
             the lead anyone's. The points she adds go straight into the same house totals the girls' boards show.
             teacherPoints(token) · addPoints(token, house, n) · undoPoints(token, id). The owner set aside "no rewards on staff screens" for
             this app only (house points; a girl's own gems are still never shown to staff).
     tests:  M. Heinemann 2026-12-03: "take that PDF file, put it onto a specific student's account, label it Chumash test, and have it be
             something that she could work through on the actual Chromebook". A teacher gives one girl a test (giveTest) or takes it back
             (takeBackTest); her card shows it with her score and every answer once she finished. She sees only the tests given to her
             (myTests) and hands one in once (saveTest: one answer for every question; her score is counted here). Tests pay no gems.
             giveTest(token, id, test) · takeBackTest(token, id, test) · girlCard(token, id).tests · myTests(token) · saveTest(token, test, answers)
     staff:  staffMe(token) · setupLead(setup word, name): the first lead, once, with a setup word Rabbi Khaver puts in the database
     first:  firstLead(name) with body.key = the server's admin key; works only while there are no staff at all. */
const crypto = require('crypto');

const DB_NAME = 'keser';
const GIRL_CODE_LEN = 6, STAFF_CODE_LEN = 8;
const GIRL_HOURS = 14, STAFF_HOURS = 12;
const TRY_WINDOW_MS = 10 * 60 * 1000, GIRL_TRIES = 60, STAFF_TRIES = 15, DAY_TRIES = 300;
const DAY_STEPS = 5000, SETUP_TRIES = 10;
const OWN_CODE_LEN = 4, SIGNUP_TRIES = 10;   /* a code she chooses herself; sign-ups per device address per ten minutes */
const GRADES = ['K', '1', '2', '3', '4', '5', '6', '7', '8'];
const HOUSES = ['torah', 'malchus', 'kehuna'];   /* Keser Torah, Keser Malchus, Keser Kehuna */
const GEMS = { right: 1, lesson: 10, dailyGoal: 10, chest: 50, streak3: 10, streak5: 25 }, GEMS_PER_POINT = 1000, GOAL_LESSONS = 3, CHEST_DAYS = 4;
const CROWNS = ['gold', 'rose', 'pearl', 'sapphire', 'emerald', 'amethyst', 'ruby'];
const START = 'start';
let pointSeq = 0;   /* orders addings made in the same millisecond */
const POINT_STEPS = [1, 5, 10], POINT_TAPS_A_DAY = 300, POINT_LIST = 20, POINT_LIST_DAYS = 14;   /* the House Points app */
const MAX_STEPS = 60;

class KeserError extends Error {}
const no = m => { throw new KeserError(m); };

/* ---------- small helpers ---------- */
const sha = t => crypto.createHash('sha256').update(String(t)).digest('hex');
const now = () => Date.now();
const clean = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const newId = p => p + crypto.randomBytes(9).toString('base64url');
const newToken = () => crypto.randomBytes(32).toString('base64url');
function newCode(len) { let s = ''; while (s.length < len) { const b = crypto.randomBytes(1)[0]; if (b < 250) s += String(b % 10); } return s; }

function checkDb(db) {
  if (!db || db.databaseId !== DB_NAME) no('The girls\' records may only use the "keser" database.');
  return db;
}
async function pepper(db) {
  const ref = db.collection('sys').doc('pepper');
  return db.runTransaction(async tx => { const d = await tx.get(ref); if (d.exists && d.data().k) return d.data().k;
    const k = crypto.randomBytes(32).toString('hex'); tx.set(ref, { k, made: new Date().toISOString() }); return k; });
}
const codeKey = (pep, kind, code) => crypto.createHmac('sha256', pep).update(kind + ':' + code).digest('hex');

/* ---------- profile ---------- */
function profile(p, base) {
  p = p && typeof p === 'object' ? p : {}; const o = Object.assign({}, base || {});
  if (p.first !== undefined || !base) { const f = clean(p.first, 30); if (!/^[\p{L}][\p{L}\p{M}' .-]*$/u.test(f)) no('Type her first name.'); o.first = f; }
  if (p.last !== undefined) { const l = clean(p.last, 30); if (l && !/^[\p{L}][\p{L}\p{M}' .-]*$/u.test(l)) no('Type her last name.'); o.last = l; }
  if (p.grade !== undefined || !base) { const g = clean(p.grade, 2).toUpperCase(); if (GRADES.indexOf(g) < 0) no('Pick her grade.'); o.grade = g; }
  if (p.cls !== undefined || !base) { o.cls = clean(p.cls, 30); }
  if (p.house !== undefined) { const h = clean(p.house, 12).toLowerCase(); if (h && HOUSES.indexOf(h) < 0) no('Pick a house.'); o.house = h; }
  if (p.crown !== undefined || !base) { const c = clean(p.crown, 12).toLowerCase() || 'gold'; if (CROWNS.indexOf(c) < 0) no('Pick a crown colour.'); o.crown = c; }
  return o;
}
const girlOut = (id, g) => ({ id, first: g.first, last: g.last || '', grade: g.grade, cls: g.cls || '', crown: g.crown || 'gold', house: g.house || '', place: g.place || START, isNew: g.pending === true });   /* never her gems: staff screens show no rewards */
/* her name as it is looked up: case, spaces and accents do not matter ("Tova Made-up", "tova made-up") */
const nameNorm = s => clean(s, 30).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ');
const loginKey = (pep, first, last, code) => codeKey(pep, 'girlname', nameNorm(first) + '|' + nameNorm(last) + '|' + code);

/* ---------- sign-in, sessions, wrong tries ---------- */
/* Wrong tries are counted per device address (an IPv6 address by its /64 block), in the SAME transaction that looks the
   code up: parallel guesses cannot slip past the count, because the transaction reads the count and the code together
   and a wrong guess writes the count before it can be answered. A right code only reads (no lock-out from the school's
   own sign-ins at 8:30). Limits: GIRL_TRIES / STAFF_TRIES per ten minutes and DAY_TRIES per day per address. */
function addrOf(ip) { ip = String(ip || '?'); if (ip.indexOf(':') >= 0 && !/^::ffff:/i.test(ip)) return ip.split(':').slice(0, 4).join(':') + '::/64'; return ip.replace(/^::ffff:/i, ''); }
function over(t, limit) { if (!t) return false; const day = new Date().toISOString().slice(0, 10);
  return (now() - t.since < TRY_WINDOW_MS && t.n >= limit) || (t.day === day && t.dn >= DAY_TRIES); }
function counted(t) { const day = new Date().toISOString().slice(0, 10), fresh = !t || now() - t.since >= TRY_WINDOW_MS;
  return { since: fresh ? now() : t.since, n: fresh ? 1 : t.n + 1, day, dn: t && t.day === day ? t.dn + 1 : 1 }; }
async function signInWith(db, ip, code, kind) {
  const girl = kind === 'girl', len = girl ? GIRL_CODE_LEN : STAFF_CODE_LEN, limit = girl ? GIRL_TRIES : STAFF_TRIES; const pep = await pepper(db);
  const tref = db.collection('throttle').doc(codeKey(pep, 'ip-' + kind, addrOf(ip)));
  code = String(code == null ? '' : code).replace(/\s+/g, '');
  const cref = db.collection(girl ? 'girlcodes' : 'staffcodes').doc(codeKey(pep, kind, new RegExp('^[0-9]{' + len + '}$').test(code) ? code : 'x'));
  const v = await db.runTransaction(async tx => { const t = await tx.get(tref), c = await tx.get(cref); const td = t.exists ? t.data() : null;
    if (over(td, limit)) return { many: true };
    if (!c.exists) { tx.set(tref, counted(td)); return { bad: true }; }
    return { id: c.data().id, key: cref.id }; });
  if (v.many) no('Too many tries. Wait ten minutes and try again.');
  if (v.bad) no('That code did not open. Try again.');
  const who = await db.collection(girl ? 'girls' : 'staff').doc(v.id).get();
  if (!who.exists || who.data().off || who.data().codeKey !== v.key) no('That code did not open. Try again.');   /* a code replaced a moment ago */
  const token = newToken();
  await db.collection('sessions').doc(sha(token)).set({ kind, id: v.id, key: v.key, made: now(), until: now() + (girl ? GIRL_HOURS : STAFF_HOURS) * 3600e3 });
  return { token, who: who.data(), id: v.id };
}
async function session(db, token, kind) {
  if (typeof token !== 'string' || token.length < 30 || token.length > 100) no('Please sign in again.');
  const ref = db.collection('sessions').doc(sha(token)); const d = await ref.get();
  if (!d.exists) no('Please sign in again.');
  const s = d.data(); if (s.until < now()) { await ref.delete(); no('Please sign in again.'); }
  if (s.kind !== kind) no(kind === 'staff' ? 'This is for staff only.' : 'This is for girls only.');
  const m = await db.collection(kind === 'staff' ? 'staff' : 'girls').doc(s.id).get();
  if (!m.exists || m.data().off || m.data().codeKey !== s.key) no('Please sign in again.');   /* a new code ends every session opened with the old one */
  s.role = m.data().role; s.who = m.data(); return s;
}
async function endSessions(db, kind, id) {
  const q = await db.collection('sessions').where('id', '==', id).get(); const dels = [];
  q.forEach(d => { if (d.data().kind === kind) dels.push(db.collection('sessions').doc(d.id).delete()); });
  await Promise.all(dels);
}
/* make a fresh code that no one else has (girls and staff each have their own codes) */
async function giveCode(db, kind, id) {
  const pep = await pepper(db), col = db.collection(kind === 'girl' ? 'girlcodes' : 'staffcodes'), len = kind === 'girl' ? GIRL_CODE_LEN : STAFF_CODE_LEN;
  const owner = db.collection(kind === 'girl' ? 'girls' : 'staff').doc(id);
  for (let i = 0; i < 20; i++) {
    const code = newCode(len), ref = col.doc(codeKey(pep, kind, code));
    const got = await db.runTransaction(async tx => { const [c, o] = [await tx.get(ref), await tx.get(owner)]; if (c.exists) return false;
      const old = o.exists && o.data().codeKey; if (old) tx.delete(col.doc(old));
      tx.set(ref, { id, made: now() }); tx.set(owner, Object.assign({}, o.exists ? o.data() : {}, { codeKey: ref.id })); return true; });
    if (got) return code;
  }
  no('Could not make a new code. Try again.');
}

/* ---------- her own sign-in (M. Heinemann 2026-11-30) ---------- */
async function startSession(db, kind, id, key) {
  const token = newToken();
  await db.collection('sessions').doc(sha(token)).set({ kind, id, key, made: now(), until: now() + (kind === 'girl' ? GIRL_HOURS : STAFF_HOURS) * 3600e3 });
  return token;
}
async function nameSignInWith(db, ip, first, last, code) {
  const pep = await pepper(db), tref = db.collection('throttle').doc(codeKey(pep, 'ip-girl', addrOf(ip)));
  code = String(code == null ? '' : code).replace(/\s+/g, '');
  const ok = new RegExp('^[0-9]{' + OWN_CODE_LEN + '}$').test(code) && nameNorm(first) && nameNorm(last);
  const lref = db.collection('girllogins').doc(ok ? loginKey(pep, first, last, code) : 'x');
  const v = await db.runTransaction(async tx => { const t = await tx.get(tref), l = await tx.get(lref); const td = t.exists ? t.data() : null;
    if (over(td, GIRL_TRIES)) return { many: true };
    if (!l.exists) { tx.set(tref, counted(td)); return { bad: true }; }
    return { id: l.data().id, key: lref.id }; });
  if (v.many) no('Too many tries. Wait ten minutes and try again.');
  if (v.bad) no('That name and code did not open. Try again.');
  const who = await db.collection('girls').doc(v.id).get();
  if (!who.exists || who.data().off || who.data().codeKey !== v.key) no('That name and code did not open. Try again.');
  return { token: await startSession(db, 'girl', v.id, v.key), who: who.data(), id: v.id };
}

/* ---------- what she did ---------- */
function stepIn(x) {
  if (!x || typeof x !== 'object') no('A step was not readable.');
  const lesson = clean(x.lesson, 80), step = clean(x.step, 80), sid = clean(x.sid, 60);
  if (!/^[A-Za-z0-9][A-Za-z0-9._:-]*$/.test(lesson)) no('A step has no lesson.');
  if (!/^[A-Za-z0-9][A-Za-z0-9._:-]*$/.test(sid)) no('A step has no step number.');
  const o = { lesson, step, q: clean(x.q, 200), right: x.right === true, ms: Math.max(0, Math.min(36e5, Math.round(Number(x.ms) || 0))), done: x.done === true };
  if (x.right !== true && x.right !== false && !o.done) no('A step must say right or wrong.');
  o.sid = sid; return o;
}
function summary(rows) {
  const L = {}, Q = {}; let last = 0;
  rows.forEach(r => { last = Math.max(last, r.at || 0); const l = L[r.lesson] || (L[r.lesson] = { lesson: r.lesson, done: false, at: 0, steps: 0, right: 0, wrong: 0 });
    l.at = Math.max(l.at, r.at || 0); if (r.done) l.done = true; else { l.steps++; r.right ? l.right++ : l.wrong++; }
    if (!r.done && r.q) { const k = r.lesson + '\u0001' + r.q, q = Q[k] || (Q[k] = { lesson: r.lesson, q: r.q, wrong: 0, right: 0, at: 0 }); r.right ? q.right++ : q.wrong++; q.at = Math.max(q.at, r.at || 0); } });
  const lessons = Object.values(L).sort((a, b) => b.at - a.at);
  const hard = Object.values(Q).filter(q => q.wrong >= 2 || (q.wrong >= 1 && q.right === 0)).sort((a, b) => b.wrong - a.wrong || b.at - a.at).slice(0, 8);
  return { finished: lessons.filter(l => l.done).map(l => ({ lesson: l.lesson, at: l.at })),
    notDone: lessons.filter(l => !l.done).map(l => ({ lesson: l.lesson, at: l.at, steps: l.steps })),
    hard: hard.map(q => ({ lesson: q.lesson, q: q.q, wrong: q.wrong, right: q.right })), last: last || null };
}

/* ---------- gems (keser/GEMS.md) ---------- */
/* the school's own day (Baltimore), so a lesson at 8 pm counts for that evening */
const schoolDay = t => new Date(t).toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
const dayBefore = d => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() - 1); return x.toISOString().slice(0, 10); };
const dayAfter = d => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + 1); return x.toISOString().slice(0, 10); };
const weekday = d => new Date(d + 'T12:00:00Z').getUTCDay();   /* 0 Sunday ... 6 Shabbos */
const weekOf = d => { let x = d; while (weekday(x) !== 0) x = dayBefore(x); return x; };   /* the Sunday that starts her week */
const lessonKey = l => sha(l).slice(0, 16);
/* what NEW steps earn, and her new day record; g is her girl record (days, fin, chest, gems) */
function payFor(g, fresh, today) {
  const keep = { rights: g.rights || 0, best: g.best || 0, goals: g.goals || 0, chests: g.chests || 0 };
  if (!fresh.length) return Object.assign({ gems: 0, days: g.days || {}, fin: g.fin || {}, chest: g.chest || {}, badges: g.badges || {}, newBadges: [] }, keep);   /* steps sent again pay nothing */
  const days = Object.assign({}, g.days || {}), fin = Object.assign({}, g.fin || {}), chest = Object.assign({}, g.chest || {}); let gems = 0;
  const firstToday = !days[today];
  const d = Object.assign({ n: 0, goal: false }, days[today] || {});
  fresh.forEach(x => { if (x.done) { const k = lessonKey(x.lesson); if (!fin[k]) { fin[k] = 1; gems += GEMS.lesson; d.n++; } } else if (x.right) { gems += GEMS.right; keep.rights++; } });
  if (!d.goal && d.n >= GOAL_LESSONS) { d.goal = true; gems += GEMS.dailyGoal; keep.goals++;
    const wk = weekOf(today); if (!chest[wk]) { let n = 0, x = wk; for (let i = 0; i < 6; i++, x = dayAfter(x)) if ((x === today ? d : days[x] || {}).goal) n++;
      if (n >= CHEST_DAYS) { chest[wk] = 1; gems += GEMS.chest; keep.chests++; } } }
  days[today] = d;
  if (firstToday) { /* school days in a row, today included (Shabbos does not break a streak) */
    const n = streakFrom(days, today);
    if (n === 3) gems += GEMS.streak3; if (n === 5) gems += GEMS.streak5; if (n > keep.best) keep.best = n; }
  /* her badges (the Crown & Trophy Room): each is earned once and pays its gems once */
  const badges = Object.assign({}, g.badges || {}), newBadges = [], st = statsOf(fin, keep);
  BADGES.forEach(b => { if (!badges[b.id] && b.have(st) >= b.need) { badges[b.id] = 1; gems += b.gems; newBadges.push(b.name); } });
  /* keep three weeks of days and chests: enough for streaks and the treasure chest */
  const old = new Date(Date.parse(today + 'T12:00:00Z') - 21 * 864e5).toISOString().slice(0, 10);
  Object.keys(days).forEach(k => { if (k < old) delete days[k]; }); Object.keys(chest).forEach(k => { if (k < old) delete chest[k]; });
  return Object.assign({ gems, days, fin, chest, badges, newBadges }, keep);
}
/* school days in a row ending on day `end` (Shabbos does not break a streak) */
function streakFrom(days, end) { if (!days[end]) return 0; let n = 1, x = dayBefore(end); for (let i = 0; i < 20; i++) { if (weekday(x) === 6) { x = dayBefore(x); continue; } if (!days[x]) break; n++; x = dayBefore(x); } return n; }

/* ---------- THE CROWN & TROPHY ROOM (M. Heinemann 2026-12-01: "not just the gems ... streaks ... badges, and for leveling up ... gems and badges
   and trophies, and ... their own place where they could go and look at all the things that they've earned so far"; "a combo with the crown
   room and the trophy room ... the crown and adding jewels ... trophies and badges in a room"; jewel levels). The server decides all of it.
   Jewel levels by her gems; a badge sets a jewel in her crown and pays 5 / 10 / 20 gems (keser/GEMS.md, "A badge"); trophies for each
   jewel level she reaches and for finishing a whole lab. */
const LEVELS = [['pearl', 'Pearl', 0], ['amethyst', 'Amethyst', 100], ['sapphire', 'Sapphire', 300], ['emerald', 'Emerald', 700], ['ruby', 'Ruby', 1500], ['diamond', 'Diamond', 3000], ['crown', 'Crown', 6000]];
const statsOf = (fin, k) => ({ lessons: Object.keys(fin || {}).length, rights: k.rights || 0, best: k.best || 0, goals: k.goals || 0, chests: k.chests || 0 });
const BADGES = [
  { id: 'first', name: 'First Step', what: 'Finish your first lesson', jewel: 'pearl', gems: 5, need: 1, have: s => s.lessons },
  { id: 'lessons10', name: 'Busy Bee', what: 'Finish 10 lessons', jewel: 'amethyst', gems: 5, need: 10, have: s => s.lessons },
  { id: 'lessons50', name: 'Bookworm', what: 'Finish 50 lessons', jewel: 'sapphire', gems: 10, need: 50, have: s => s.lessons },
  { id: 'lessons100', name: 'Scholar', what: 'Finish 100 lessons', jewel: 'diamond', gems: 20, need: 100, have: s => s.lessons },
  { id: 'right100', name: 'Sharp Eyes', what: 'Get 100 answers right', jewel: 'emerald', gems: 5, need: 100, have: s => s.rights },
  { id: 'right500', name: 'Bright Mind', what: 'Get 500 answers right', jewel: 'topaz', gems: 10, need: 500, have: s => s.rights },
  { id: 'right1000', name: 'Shining Star', what: 'Get 1,000 answers right', jewel: 'ruby', gems: 20, need: 1000, have: s => s.rights },
  { id: 'streak3', name: 'On a Roll', what: 'Learn 3 school days in a row', jewel: 'rose', gems: 5, need: 3, have: s => s.best },
  { id: 'streak5', name: 'Steady', what: 'Learn 5 school days in a row', jewel: 'aqua', gems: 10, need: 5, have: s => s.best },
  { id: 'streak10', name: 'Unstoppable', what: 'Learn 10 school days in a row', jewel: 'garnet', gems: 20, need: 10, have: s => s.best },
  { id: 'goal', name: 'Goal Getter', what: 'Finish 3 lessons in one day', jewel: 'citrine', gems: 5, need: 1, have: s => s.goals },
  { id: 'chest', name: 'Treasure Hunter', what: 'Open a treasure chest (the daily goal on 4 days of one week)', jewel: 'opal', gems: 10, need: 1, have: s => s.chests }
];
const LABS = [{ id: 'rashi', name: 'Rashi Reader', what: 'Finish every Rashi Lab game',
  lessons: ['Rashi-Lookalikes', 'Rashi-Final-letters', 'Rashi-Letter-match', 'Rashi-Memory', 'Rashi-Word-match', 'Rashi-Odd-one-out', 'Rashi-Name-tags'] }];
/* HER GEM SHOP (M. Heinemann 2026-12-02: "a room she decorates but with the crown that adds gems as she levels up. can it be like a store that she
   can buy things with the gems as she gets them but still keeps the calculation for when she hits 1000 gems she gets a house point ... still have
   some trophies in her room but have a place where she can buy things with her gems"). She spends gems on things for her room. Spending never
   lowers her house's points or her level: those count every gem she EARNED (gems); what she spent is kept apart (spent). The server sets every
   price and checks every buy. Price 0 = free: the first one in each spot is what her room starts with; the other free ones (M. Heinemann 2026-12-02: "lets put a free one
   for some of them not all of them") are hers to put up. One thing shows in each spot of her room; she may switch among what she owns. */
const SHOP = [
  ['wall-lilac', 'wall', 'Lilac paint', 0], ['wall-rose', 'wall', 'Rose polka dots', 150], ['wall-mint', 'wall', 'Mint stripes', 150], ['wall-sky', 'wall', 'Starry sky', 250], ['wall-gold', 'wall', 'Royal gold', 450],
  ['window-plain', 'window', 'Plain window', 0], ['window-lace', 'window', 'Lace curtains', 120], ['window-velvet', 'window', 'Velvet curtains', 220],
  ['bed-simple', 'bed', 'Simple bed', 0], ['bed-day', 'bed', 'Daybed with pillows', 350], ['bed-canopy', 'bed', 'Canopy bed', 600],
  ['rug-none', 'rug', 'Wood floor', 0], ['rug-plain', 'rug', 'Little rag rug', 0], ['rug-round', 'rug', 'Round pink rug', 100], ['rug-fringe', 'rug', 'Purple fringe rug', 180], ['rug-heart', 'rug', 'Heart rug', 220],
  ['desk-none', 'desk', 'No desk', 0], ['desk-white', 'desk', 'White desk', 200], ['desk-wood', 'desk', 'Wood desk with books', 280],
  ['chair-none', 'chair', 'No chair', 0], ['chair-wood', 'chair', 'Wooden chair', 0], ['chair-bean', 'chair', 'Beanbag', 120], ['chair-arm', 'chair', 'Reading armchair', 300],
  ['lamp-none', 'lamp', 'No lamp', 0], ['lamp-table', 'lamp', 'Table lamp', 80], ['lamp-fairy', 'lamp', 'Fairy lights', 160], ['lamp-chandelier', 'lamp', 'Chandelier', 420],
  ['shelf-none', 'shelf', 'No shelf', 0], ['shelf-books', 'shelf', 'Bookshelf with seforim', 260], ['shelf-plants', 'shelf', 'Plant shelf', 180],
  ['plant-none', 'plant', 'No plant', 0], ['plant-small', 'plant', 'Little succulent', 0], ['plant-pot', 'plant', 'Potted plant', 60], ['plant-vase', 'plant', 'Vase of flowers', 90], ['plant-tree', 'plant', 'Little lemon tree', 160],
  ['frame-none', 'frame', 'Empty wall', 0], ['frame-rainbow', 'frame', 'Rainbow picture', 0], ['frame-hills', 'frame', 'Picture of hills', 80], ['frame-flowers', 'frame', 'Picture of flowers', 80], ['frame-sea', 'frame', 'Picture of the sea', 120],
  ['extra-none', 'extra', 'Nothing yet', 0], ['extra-bear', 'extra', 'Teddy bear', 100], ['extra-fish', 'extra', 'Goldfish bowl', 150], ['extra-candles', 'extra', 'Shabbos candlesticks', 200]
].map(([id, slot, name, price]) => ({ id, slot, name, price }));
const SHOP_BY = {}; SHOP.forEach(x => { SHOP_BY[x.id] = x; });
const SLOTS = []; SHOP.forEach(x => { if (SLOTS.indexOf(x.slot) < 0) SLOTS.push(x.slot); });
function shopOf(gd) { const owned = {}; SHOP.forEach(x => { if (!x.price || (gd.owned || {})[x.id]) owned[x.id] = 1; });
  const placed = {}; SLOTS.forEach(sl => { const p = (gd.placed || {})[sl]; placed[sl] = p && owned[p] && SHOP_BY[p].slot === sl ? p : SHOP.find(x => x.slot === sl && !x.price).id; });
  return { spend: Math.max(0, (gd.gems || 0) - (gd.spent || 0)), spent: gd.spent || 0, owned: Object.keys(owned), placed, shop: SHOP, slots: SLOTS }; }
const levelOf = gems => { let i = 0; LEVELS.forEach((l, j) => { if (gems >= l[2]) i = j; }); return i; };
/* a girl from before the room: count her right answers once, from her saved steps */
async function countsFor(db, id, gd) {
  if (gd.rights != null) return gd;
  let rights = 0; (await db.collection('steps').where('girl', '==', id).where('right', '==', true).get()).forEach(() => { rights++; });
  let best = 0; Object.keys(gd.days || {}).forEach(d => { best = Math.max(best, streakFrom(gd.days, d)); });
  await db.collection('girls').doc(id).set({ rights, best: Math.max(best, gd.best || 0) }, { merge: true });
  return Object.assign({}, gd, { rights, best: Math.max(best, gd.best || 0) });
}

/* the three houses' points: every 1,000 of a girl's gems is 1 point for her house, plus the points teachers added (House Points app) */
async function housePoints(db) { const houses = { torah: 0, malchus: 0, kehuna: 0 };
  (await db.collection('girls').get()).forEach(d => { const g = d.data(); if (!g.off && houses[g.house] !== undefined) houses[g.house] += Math.floor((g.gems || 0) / GEMS_PER_POINT); });
  const t = (await db.collection('sys').doc('housepoints').get()).data() || {};
  HOUSES.forEach(h => { houses[h] += Math.max(0, Math.floor(Number(t[h]) || 0)); });
  return houses; }
/* the House Points app's list: the latest addings (two weeks), newest first; who added them is shown only to staff */
async function pointList(db, s) {
  const rows = []; (await db.collection('pointlog').where('at', '>=', now() - POINT_LIST_DAYS * 864e5).get()).forEach(d => rows.push(Object.assign({ id: d.id }, d.data())));
  const ord = r => r.ord || r.at * 1000; return rows.sort((a, b) => ord(b) - ord(a)).slice(0, POINT_LIST).map(r => ({ id: r.id, house: r.house, n: r.n, name: r.byName || '', at: r.at, undone: r.undone === true,
    mine: r.by === s.id, canUndo: r.undone !== true && (r.by === s.id || s.role === 'lead') })); }

/* what this teacher gave today (M. Heinemann 2026-12-01: "each teacher sees how many points she has given today"): her own addings
   on this school day that were not undone, in all and per house. Only her own; never another teacher's. */
async function myToday(db, s) {
  const day = schoolDay(now()), out = { total: 0 }; HOUSES.forEach(h => { out[h] = 0; });
  (await db.collection('pointlog').where('at', '>=', now() - 36 * 36e5).get()).forEach(d => { const r = d.data();
    if (r.by === s.id && r.undone !== true && schoolDay(r.at) === day && HOUSES.indexOf(r.house) >= 0) { out[r.house] += r.n; out.total += r.n; } });
  return out; }

/* ---------- tests a teacher gives one girl (the questions and their answers are in keser/app/test/) ---------- */
const TESTS = { 'shelach-13-27-33': { name: 'Chumash Test · Shelach 13:27–33', n: 38 } };
const testOf = t => { const k = typeof t === 'string' ? t : ''; if (!Object.prototype.hasOwnProperty.call(TESTS, k)) no('That test is not in the app.'); return k; };
const testRef = (db, girl, k) => db.collection('tests').doc(girl + '_' + k);
async function testsOut(db, girl, full) { const out = [];
  (await db.collection('tests').where('girl', '==', girl).get()).forEach(d => { const r = d.data(), k = r.test; if (!TESTS[k]) return;
    const o = { id: k, name: TESTS[k].name, given: r.given || 0, done: r.done || 0 };
    if (r.done) { o.score = r.score; o.of = r.of; if (full) o.answers = r.answers || []; }
    out.push(o); });
  return out.sort((a, b) => b.given - a.given); }
function answersIn(list, n) {
  if (!Array.isArray(list) || list.length !== n) no('Answer every question, then hand it in.');
  return list.map(a => { a = a && typeof a === 'object' ? a : {};
    return { part: clean(a.part, 40), q: clean(a.q, 160), a: clean(a.a, 120), right: a.right === true, want: clean(a.want, 120) }; }); }

/* ---------- the calls ---------- */
const GIRL = {
  async signIn(db, ip, code) { const r = await signInWith(db, ip, code, 'girl'); return { token: r.token, me: girlOut(r.id, r.who) }; },
  async signUp(db, ip, p) {
    p = p && typeof p === 'object' ? p : {};
    const g = profile({ first: p.first, last: p.last, grade: p.grade, cls: '', crown: 'gold', house: p.house == null ? '' : p.house });
    if (!g.last) no('Type your last name.');
    /* the sign-up screen asks for her house; a girl who has none yet earns gems, and her points count once a teacher gives her a house */
    const code = String(p.code == null ? '' : p.code).replace(/\s+/g, '');
    if (!new RegExp('^[0-9]{' + OWN_CODE_LEN + '}$').test(code)) no('Choose a code of ' + OWN_CODE_LEN + ' numbers.');
    const pep = await pepper(db), tref = db.collection('throttle').doc(codeKey(pep, 'ip-signup', addrOf(ip))), id = newId('g');
    const lref = db.collection('girllogins').doc(loginKey(pep, g.first, g.last, code)), gref = db.collection('girls').doc(id);
    const v = await db.runTransaction(async tx => { const t = await tx.get(tref), l = await tx.get(lref); const td = t.exists ? t.data() : null;
      if (over(td, SIGNUP_TRIES)) return { many: true };
      tx.set(tref, counted(td));   /* every sign-up counts, so no one can make many girls or try many codes from one device */
      if (l.exists) return { taken: true };
      tx.set(lref, { id, made: now() }); tx.set(gref, Object.assign(g, { place: START, made: now(), by: 'herself', pending: true, codeKey: lref.id })); return { ok: true }; });
    if (v.many) no('Too many tries. Wait ten minutes and try again.');
    if (v.taken) no('Choose a different code.');
    return { token: await startSession(db, 'girl', id, lref.id), me: girlOut(id, g) };
  },
  async nameSignIn(db, ip, first, last, code) { const r = await nameSignInWith(db, ip, first, last, code); return { token: r.token, me: girlOut(r.id, r.who) }; },
  async me(db, ip, token) { const s = await session(db, token, 'girl'); return girlOut(s.id, s.who); },
  async saveSteps(db, ip, token, steps) {
    const s = await session(db, token, 'girl');
    if (!Array.isArray(steps) || !steps.length) return { saved: 0 }; if (steps.length > MAX_STEPS) no('Too many steps at once.');
    const list = steps.map(stepIn), at = now();
    const cref = db.collection('stepcount').doc(s.id + '_' + new Date().toISOString().slice(0, 10));
    const room = await db.runTransaction(async tx => { const c = await tx.get(cref), n = c.exists ? c.data().n : 0; if (n + list.length > DAY_STEPS) return false; tx.set(cref, { n: n + list.length }); return true; });
    if (!room) no('That is a lot of learning for one day. Save again tomorrow.');
    /* the id comes from HER session and the device's step id, so sending the same step again keeps one copy, and pays her gems once */
    await countsFor(db, s.id, (await db.collection('girls').doc(s.id).get()).data() || {});
    const refs = list.map(x => db.collection('steps').doc(sha(s.id + '|' + x.sid).slice(0, 40))), gref = db.collection('girls').doc(s.id);
    const paid = await db.runTransaction(async tx => {
      const [g, ...have] = await tx.getAll(gref, ...refs); const gd = g.exists ? g.data() : {};
      const fresh = list.filter((x, i) => !have[i].exists);
      list.forEach((x, i) => { const o = Object.assign({}, x); delete o.sid; tx.set(refs[i], Object.assign(o, { girl: s.id, at })); });
      const p = payFor(gd, fresh, schoolDay(at)), was = levelOf(gd.gems || 0), now2 = levelOf((gd.gems || 0) + p.gems);
      tx.set(gref, { gems: (gd.gems || 0) + p.gems, days: p.days, fin: p.fin, chest: p.chest, badges: p.badges, rights: p.rights, best: p.best, goals: p.goals, chests: p.chests }, { merge: true });
      return { gems: p.gems, badges: p.newBadges, level: now2 > was ? LEVELS[now2][1] : '' }; });
    return { saved: list.length, gems: paid.gems, badges: paid.badges, level: paid.level };
  },
  async myGems(db, ip, token) {
    const s = await session(db, token, 'girl'); const houses = await housePoints(db);
    const mine = (await db.collection('girls').doc(s.id).get()).data() || {}, gems = mine.gems || 0;
    return { gems, spend: Math.max(0, gems - (mine.spent || 0)), house: mine.house || '', toNext: GEMS_PER_POINT - (gems % GEMS_PER_POINT), perPoint: GEMS_PER_POINT, houses };
  },
  /* HER CROWN & TROPHY ROOM: her level, days in a row, badges (each a jewel in her crown) and trophies, with how close she is to each */
  async myRoom(db, ip, token) {
    const s = await session(db, token, 'girl'); const gd = await countsFor(db, s.id, (await db.collection('girls').doc(s.id).get()).data() || {});
    const gems = gd.gems || 0, li = levelOf(gems), st = statsOf(gd.fin, gd), today = schoolDay(now()), days = gd.days || {}, got = gd.badges || {};
    let streak = streakFrom(days, today); if (!streak) { let y = dayBefore(today); if (weekday(y) === 6) y = dayBefore(y); streak = streakFrom(days, y); }
    const trophies = LEVELS.slice(1).map((l, i) => ({ id: 'level-' + l[0], kind: 'level', jewel: l[0], name: l[1] + ' Trophy', what: 'Reach the ' + l[1] + ' level (' + l[2].toLocaleString('en-US') + ' gems)', earned: li >= i + 1, have: Math.min(gems, l[2]), need: l[2] }))
      .concat(LABS.map(b => { const n = b.lessons.filter(x => (gd.fin || {})[lessonKey(x)]).length; return { id: 'lab-' + b.id, kind: 'lab', name: b.name, what: b.what, earned: n === b.lessons.length, have: n, need: b.lessons.length }; }));
    return { gems, crown: gd.crown || 'gold', first: gd.first || '',
      level: { i: li, id: LEVELS[li][0], name: LEVELS[li][1], at: LEVELS[li][2], next: LEVELS[li + 1] ? { id: LEVELS[li + 1][0], name: LEVELS[li + 1][1], at: LEVELS[li + 1][2] } : null },
      levels: LEVELS.map(l => ({ id: l[0], name: l[1], at: l[2] })),
      streak: { now: streak, best: Math.max(gd.best || 0, streak) }, lessons: st.lessons, rights: st.rights,
      badges: BADGES.map(b => ({ id: b.id, name: b.name, what: b.what, jewel: b.jewel, gems: b.gems, earned: !!got[b.id], have: Math.min(b.have(st), b.need), need: b.need })), trophies,
      room: shopOf(gd) };
  },
  /* her Gem Shop: buy a thing for her room (it goes straight into her room), or put up another thing she already owns */
  async buyItem(db, ip, token, id) {
    const s = await session(db, token, 'girl'), it = SHOP_BY[typeof id === 'string' ? id : ''];
    if (!it) no('That is not in the shop.');
    const ref = db.collection('girls').doc(s.id);
    return db.runTransaction(async tx => { const g = await tx.get(ref), gd = g.exists ? g.data() : {}, owned = Object.assign({}, gd.owned || {});
      if (!it.price || owned[it.id]) no('You already have that.');
      if ((gd.gems || 0) - (gd.spent || 0) < it.price) no('You need ' + (it.price - ((gd.gems || 0) - (gd.spent || 0))).toLocaleString('en-US') + ' more gems for that. Keep learning!');
      owned[it.id] = 1; const placed = Object.assign({}, gd.placed || {}, { [it.slot]: it.id }), spent = (gd.spent || 0) + it.price;
      tx.set(ref, { owned, placed, spent }, { merge: true });
      return Object.assign({ bought: it.name }, shopOf(Object.assign({}, gd, { owned, placed, spent }))); });
  },
  async placeItem(db, ip, token, id) {
    const s = await session(db, token, 'girl'), it = SHOP_BY[typeof id === 'string' ? id : ''];
    if (!it) no('That is not in the shop.');
    const ref = db.collection('girls').doc(s.id), gd = (await ref.get()).data() || {};
    if (it.price && !(gd.owned || {})[it.id]) no('Buy it in the shop first.');
    const placed = Object.assign({}, gd.placed || {}, { [it.slot]: it.id }); await ref.set({ placed }, { merge: true });
    return shopOf(Object.assign({}, gd, { placed }));
  },
  /* her tests (M. Heinemann 2026-12-03): only the ones a teacher gave her; she hands each one in once */
  async myTests(db, ip, token) { const s = await session(db, token, 'girl'); return testsOut(db, s.id, false); },
  async saveTest(db, ip, token, test, answers) {
    const s = await session(db, token, 'girl'), k = testOf(test), list = answersIn(answers, TESTS[k].n), ref = testRef(db, s.id, k);
    return db.runTransaction(async tx => { const d = await tx.get(ref), r = d.exists ? d.data() : null;
      if (!r) no('Your teacher has not given you this test.');
      if (r.done) no('You already handed in this test.');
      const score = list.filter(a => a.right).length;
      tx.set(ref, Object.assign({}, r, { done: now(), score, of: list.length, answers: list })); return { score, of: list.length }; });
  },
  /* THE CLASSROOM BOARD (M. Heinemann 2026-11-30): the three houses' points and nothing else: no names, no gems of any girl, no sign-in */
  async houses(db) { return { houses: await housePoints(db), perPoint: GEMS_PER_POINT }; },
  async signOut(db, ip, token) { if (typeof token === 'string' && token.length >= 30 && token.length <= 100) await db.collection('sessions').doc(sha(token)).delete(); return { out: true }; }
};
const STAFF = {
  async staffSignIn(db, ip, code) { const r = await signInWith(db, ip, code, 'staff'); return { token: r.token, me: { name: r.who.name, role: r.who.role } }; },
  async girls(db, ip, token) { await session(db, token, 'staff'); const q = await db.collection('girls').get(); const out = [];
    q.forEach(d => { const g = d.data(); if (!g.off) out.push(girlOut(d.id, g)); });
    return out.sort((a, b) => (a.cls || '').localeCompare(b.cls || '') || a.first.localeCompare(b.first)); },
  async addGirl(db, ip, token, p) { const s = await session(db, token, 'staff'); const g = profile(p); const id = newId('g');
    await db.collection('girls').doc(id).set(Object.assign(g, { place: START, made: now(), by: s.id }));
    const code = await giveCode(db, 'girl', id); return { girl: girlOut(id, g), code }; },
  async editGirl(db, ip, token, id, p) { await session(db, token, 'staff'); const ref = await girlRef(db, id); const old = (await ref.get()).data();
    const g = profile(p, old); await ref.set({ first: g.first, last: g.last || '', grade: g.grade, cls: g.cls, crown: g.crown, house: g.house || '' }, { merge: true }); return girlOut(ref.id, g); },   /* her name is shown to staff; her sign-in still uses the name she signed up with */   /* only her profile: never her code or place */
  async newCode(db, ip, token, id) { await session(db, token, 'staff'); const ref = await girlRef(db, id);
    const code = await giveCode(db, 'girl', ref.id); await endSessions(db, 'girl', ref.id).catch(() => {}); return { code }; },   /* old sessions already stop (key check); this only tidies */
  async okGirl(db, ip, token, id) { await session(db, token, 'staff'); const ref = await girlRef(db, id);
    await ref.set({ pending: false }, { merge: true }); return girlOut(ref.id, (await ref.get()).data()); },
  async removeGirl(db, ip, token, id) { await session(db, token, 'staff'); const ref = await girlRef(db, id); const g = (await ref.get()).data();
    await ref.set({ off: true, pending: false }, { merge: true });   /* her sign-in stops at once (off), her records stay for the school */
    if (g.codeKey) { await db.collection('girllogins').doc(g.codeKey).delete().catch(() => {}); await db.collection('girlcodes').doc(g.codeKey).delete().catch(() => {}); }
    await endSessions(db, 'girl', ref.id).catch(() => {}); return { removed: true }; },
  async girlCard(db, ip, token, id) { await session(db, token, 'staff'); const ref = await girlRef(db, id); const g = (await ref.get()).data();
    const rows = []; (await db.collection('steps').where('girl', '==', ref.id).get()).forEach(d => rows.push(d.data()));
    return Object.assign({ girl: girlOut(ref.id, g), tests: await testsOut(db, ref.id, true), testList: Object.keys(TESTS).map(k => ({ id: k, name: TESTS[k].name })) }, summary(rows)); },
  /* a test for one girl (M. Heinemann 2026-12-03); giving it again starts it fresh */
  async giveTest(db, ip, token, id, test) { const s = await session(db, token, 'staff'), ref = await girlRef(db, id), k = testOf(test);
    await testRef(db, ref.id, k).set({ girl: ref.id, test: k, given: now(), by: s.id }); return testsOut(db, ref.id, true); },
  async takeBackTest(db, ip, token, id, test) { await session(db, token, 'staff'); const ref = await girlRef(db, id), k = testOf(test);
    await testRef(db, ref.id, k).delete(); return testsOut(db, ref.id, true); },
  async addStaff(db, ip, token, name) { const s = await session(db, token, 'staff'); if (s.role !== 'lead') no('Only the lead can add staff.');
    return makeStaff(db, name, 'staff'); },
  /* THE HOUSE POINTS APP (M. Heinemann 2026-12-01): every teacher; +1, +5 or +10; Undo */
  async teacherPoints(db, ip, token) { const s = await session(db, token, 'staff');
    return { houses: await housePoints(db), list: await pointList(db, s), today: await myToday(db, s), steps: POINT_STEPS, me: { name: s.who.name, role: s.who.role } }; },
  async addPoints(db, ip, token, house, n) { const s = await session(db, token, 'staff');
    house = clean(house, 12).toLowerCase(); if (HOUSES.indexOf(house) < 0) no('Pick a house.');
    n = Number(n); if (POINT_STEPS.indexOf(n) < 0) no('Add 1, 5 or 10 points.');
    const tref = db.collection('sys').doc('housepoints'), cref = db.collection('pointcount').doc(s.id + '_' + schoolDay(now())), id = newId('p'), lref = db.collection('pointlog').doc(id);
    const v = await db.runTransaction(async tx => { const [t, c] = await tx.getAll(tref, cref); const td = t.exists ? t.data() : {}, cn = c.exists ? c.data().n || 0 : 0;
      if (cn >= POINT_TAPS_A_DAY) return { many: true };
      tx.set(cref, { n: cn + 1 }); tx.set(tref, { [house]: Math.max(0, Math.floor(Number(td[house]) || 0)) + n }, { merge: true });
      const at = now(); tx.set(lref, { house, n, by: s.id, byName: s.who.name || '', at, ord: at * 1000 + (pointSeq++ % 1000), undone: false }); return { ok: true }; });
    if (v.many) no('That is a lot of points for one day. Try again tomorrow.');
    return { added: { id, house, n }, houses: await housePoints(db), list: await pointList(db, s), today: await myToday(db, s) }; },
  async undoPoints(db, ip, token, id) { const s = await session(db, token, 'staff');
    id = String(id == null ? '' : id); if (!/^p[A-Za-z0-9_-]{6,20}$/.test(id)) no('Pick one to undo.');
    const tref = db.collection('sys').doc('housepoints'), lref = db.collection('pointlog').doc(id);
    const v = await db.runTransaction(async tx => { const [t, l] = await tx.getAll(tref, lref); if (!l.exists) return { gone: true };
      const e = l.data(); if (e.undone) return { already: true }; if (e.by !== s.id && s.role !== 'lead') return { notYours: true };
      const td = t.exists ? t.data() : {}; tx.set(tref, { [e.house]: Math.max(0, Math.floor(Number(td[e.house]) || 0) - e.n) }, { merge: true });
      tx.set(lref, { undone: true, undoneBy: s.id, undoneAt: now() }, { merge: true }); return { ok: true }; });
    if (v.gone) no('Pick one to undo.'); if (v.already) no('That was already undone.'); if (v.notYours) no('Only the teacher who added it (or the lead) can undo it.');
    return { undone: id, houses: await housePoints(db), list: await pointList(db, s), today: await myToday(db, s) }; },
  async staffMe(db, ip, token) { const s = await session(db, token, 'staff'); return { name: s.who.name, role: s.who.role }; },
  /* THE VERY FIRST STAFF CODE (the lead), with no secret key: Rabbi Khaver types a setup word of his own into the "keser" database
     (collection sys, document setup, field word: at least 8 letters, or field hash: the word's sha256, written by the keser-setup job) in the Google Cloud console. The staff page's "First time" screen
     sends that word and his name; the server makes the lead and her or his code (shown once), then deletes the word. It works only
     once, only while there are no staff, and wrong words count as wrong tries (10 per ten minutes). */
  async setupLead(db, ip, word, name) {
    if (clean(name, 40).length < 2) no('Type your name.');
    const pep = await pepper(db), tref = db.collection('throttle').doc(codeKey(pep, 'ip-setup', addrOf(ip))), sref = db.collection('sys').doc('setup'), mark = db.collection('sys').doc('firstLead');
    word = String(word == null ? '' : word).trim();
    const v = await db.runTransaction(async tx => { const t = await tx.get(tref), st = await tx.get(sref), m = await tx.get(mark); const td = t.exists ? t.data() : null;
      if (over(td, SETUP_TRIES)) return { many: true };
      if (m.exists) return { done: true };
      const real = st.exists ? String(st.data().word || '').trim() : '', realHash = st.exists ? String(st.data().hash || '').toLowerCase() : '';
      if (!real && !/^[0-9a-f]{64}$/.test(realHash)) return { none: true };
      if (real && real.length < 8) return { short: true };
      /* the setup word may be kept as the word itself, or only as its sha256 (hash), so that the word never has to be written anywhere public */
      if (!crypto.timingSafeEqual(Buffer.from(real ? sha(real) : realHash, 'hex'), Buffer.from(sha(word), 'hex'))) { tx.set(tref, counted(td)); return { bad: true }; }
      tx.set(mark, { at: now() }); tx.delete(sref); return { ok: true }; });
    if (v.many) no('Too many tries. Wait ten minutes and try again.');
    if (v.done) no('Staff already exist. Sign in with your staff code.');
    if (v.none) no('The setup word is not in place yet.');
    if (v.short) no('The setup word must be at least 8 letters.');
    if (v.bad) no('That setup word is not right.');
    const any = await db.collection('staff').get(); if (any.size) no('Staff already exist. Sign in with your staff code.');
    return makeStaff(db, name, 'lead');
  },
  signOut: GIRL.signOut
};
async function girlRef(db, id) {
  id = String(id == null ? '' : id); if (!/^g[A-Za-z0-9_-]{6,20}$/.test(id)) no('Pick a girl.');
  const ref = db.collection('girls').doc(id); const d = await ref.get(); if (!d.exists || d.data().off) no('Pick a girl.'); return ref;
}
async function makeStaff(db, name, role) {
  const n = clean(name, 40); if (n.length < 2) no('Type the staff member\'s name.');
  const id = newId('s'); await db.collection('staff').doc(id).set({ name: n, role, made: now() });
  const code = await giveCode(db, 'staff', id); return { staff: { id, name: n, role }, code };
}
async function firstLead(db, key, adminKey, name) {
  if (!adminKey || typeof key !== 'string' || key.length !== adminKey.length || !crypto.timingSafeEqual(Buffer.from(key), Buffer.from(adminKey))) no('Not allowed.');
  if (clean(name, 40).length < 2) no('Type the staff member\'s name.');
  const mark = db.collection('sys').doc('firstLead');
  const first = await db.runTransaction(async tx => { const m = await tx.get(mark); if (m.exists) return false; tx.set(mark, { at: now() }); return true; });
  const any = await db.collection('staff').get(); if (!first || any.size) no('Staff already exist. A lead adds staff from the staff page.');
  return makeStaff(db, name, 'lead');
}

/* The one way in. Always answers { ok, result } or { ok: false, error } with a plain sentence; never echoes what was sent. */
async function route(body, ip, getDb, adminKey) {
  try {
    const fn = String(body && body.keser || ''), args = Array.isArray(body && body.args) ? body.args.slice(0, 4) : [];
    const call = Object.prototype.hasOwnProperty.call(GIRL, fn) ? GIRL[fn] : Object.prototype.hasOwnProperty.call(STAFF, fn) ? STAFF[fn] : null;
    if (!call && fn !== 'firstLead') return { ok: false, error: 'Not allowed.' };
    const db = checkDb(getDb());
    const result = fn === 'firstLead' ? await firstLead(db, body.key, adminKey, args[0]) : await call(db, String(ip || ''), ...args);
    return { ok: true, result };
  } catch (e) {
    if (e instanceof KeserError) return { ok: false, error: e.message };
    if (e && (e.code === 5 || /NOT_FOUND/.test(String(e.message)))) return { ok: false, error: 'The girls\' records are not set up yet.' };
    console.warn('keser: a call failed (' + String(e && e.code || '') + ')');   /* never the message: it could hold what was sent */
    return { ok: false, error: 'Something went wrong. Try again.' };
  }
}

module.exports = { route, DB_NAME, GIRL_CODE_LEN, STAFF_CODE_LEN, OWN_CODE_LEN, HOUSES, GEMS, POINT_STEPS, payFor, CROWNS, GRADES, START, summary, BADGES, LEVELS, SHOP, TESTS };
