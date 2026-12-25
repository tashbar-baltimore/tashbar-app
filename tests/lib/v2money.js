/* THE MONEY FOR 2.0 (src/V2Money.js; HoS 2026-12-20: "We will be using money big time in 2.0 ... It should be a very small amount for games,
   much less amount than for hard work"), on the real server code with MADE-UP people only:
     - only a 2.0 boy (kid2) is paid, into the 2.0 ledger (V2_Money); 1.0's ledger (TL Money) gets nothing;
     - only approved lessons pay; a first-try right in learning or practice pays once per item, ever; 10 in a row pays more; a miss, a second
       try, a too-fast answer and the check's single answers pay nothing; the same answers sent again pay nothing;
     - passing the check pays once per lesson (more on the first set with no miss), only in a sitting long enough to have done the lesson;
     - every 2.0 game pays a little, all games together at most the day cap, and a whole day of games earns far less than one passed lesson;
     - staff and parents only look (nothing paid); a sitting the server did not open, or answers faster than a boy can read, are refused;
     - the 2.0 stage shows the same lesson rates as the server's pay table;
     - a parent sees only his own sons' 2.0 money; staff never (no money on staff screens);
     - 2.0 pages reach these calls through the API route (API_ALLOW).
   Returns { fails, oks }. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), R = path.join(ROOT, 'server') + '/';
const { createRuntime } = require(R + 'runtime.js');

module.exports = function v2money() {
  const fails = [], oks = [], f = m => fails.push('2.0 money: ' + m), ok = m => oks.push(m), BOOK = 'SELFTEST_V2M1';
  const MADE = [1, 2, 3].map(n => ({ id: 'made-up-pv' + n, title: 'Made-up Lesson ' + n, subject: 'MATH', page: 'g2-math/pv' + n + '.html', rung: '/g2-math/pv' + n + '.html', game: 'yard', gameRung: 'MADE.UP.' + n, approvedBy: 'Made-up Approver' }));
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK, V2B_TEST_APPROVED: JSON.stringify(MADE), V2B_TEST_MONEY: 'on' } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  res('msBootstrap');
  const put = (tok, o) => vm.runInContext("CacheService.getScriptCache().put('ms_tok_" + tok + "', " + JSON.stringify(JSON.stringify(o)) + ', 600)', rt.ctx);
  put('v2m-staff', { role: 'staff', sid: null, pid: null, staff: null, who: { id: 'V2MT', name: 'Made-up Rebbe', role: 'head' } });
  const P = ev('V2M.PAY'), CAP = ev('V2M.GAME_DAY_CAP');

  /* the allow list */
  { const allow = ev('API_ALLOW'), miss = ['v2LessonStart', 'v2LessonSave', 'v2GameStart', 'v2GameSave', 'v2Money', 'v2MoneySons'].filter(n => allow.indexOf(n) < 0);
    if (miss.length) f(miss.join(', ') + ' must be on API_ALLOW (2.0 pages call the API route)'); else ok('the six 2.0 money calls are on API_ALLOW'); }
  /* the scale (HoS 2026-12-20): a whole day of games is far less than one passed lesson */
  { const lesson = P.lessonPassed; if (!(CAP * 2 <= lesson)) f('a whole day of games (' + CAP + 'c) must be far less than one passed lesson (' + lesson + 'c)');
    else if (!(P.gameRight * 10 < P.lessonRight)) f('a game answer must pay far less than a lesson answer');
    else ok('the scale: a whole day of games pays at most $' + (CAP / 100).toFixed(2) + '; one passed lesson pays $' + (lesson / 100).toFixed(2) + ' (plus its answers)'); }
  /* the stage shows the server's lesson rates */
  { const st = fs.readFileSync(path.join(ROOT, 'v2/app/stage/stage.js'), 'utf8'), m = /PAY: \{ lesson: \{ right: (\d+), streak: (\d+), passed: (\d+), clean: (\d+) \}, game: \{ right: (\d+), streak: (\d+), best: (\d+) \} \}/.exec(st);
    const want = [P.lessonRight, P.lessonRow, P.lessonPassed, P.lessonClean, P.gameRight, P.gameRow, P.gameBest];
    if (!m || m.slice(1).map(Number).join() !== want.join()) f('stage.js STAGE.PAY must be the server\'s rates (V2M.PAY ' + want + '): ' + (m ? m.slice(1).join(',') : 'not found'));
    else ok('the 2.0 stage shows the server\'s lesson and game rates'); }

  /* a made-up 2.0 boy, signed up by made-up staff */
  const first = vm.runInContext('V2_LADDER', rt.ctx), lv = {}; first.forEach(S => { lv[S.key] = S.key === 'MATH' ? '/g2-math/pv1.html' : 'none'; });
  const up = res('v2bSignUp', 'v2m-staff', { first: 'Made', lastInitial: 'U', grade: 2, code: '7391', levels: lv });
  if (!up || !up.ok) { f('a made-up 2.0 boy could not be signed up: ' + JSON.stringify(up)); return { fails, oks }; }
  const K = res('msSignInCode', '7391', 'v2'); if (!K || K.role !== 'kid2') { f('the made-up 2.0 boy could not sign in: ' + JSON.stringify(K)); return { fails, oks }; }
  const SID = K.sid, L = 'g2-math/pv1';
  vm.runInContext("gcDay_ = function () { return globalThis.__v2mDay || '2026-12-21'; }", rt.ctx);
  rt.ctx.__v2mNow = Date.parse('2026-12-21T15:00:00Z'); vm.runInContext('gcNow_ = function () { return globalThis.__v2mNow; };', rt.ctx);
  const tick = ms => { rt.ctx.__v2mNow += ms; };
  const bal = () => ev("v2mBalance_('" + SID + "')");
  const ans = (from, k, o) => Array.from({ length: k }, (_, i) => Object.assign({ n: from + i, ok: true, first: true, phase: 'practice', ms: 2000 }, o || {}));
  const start = (lesson) => { const r = res('v2LessonStart', K.token, SID, lesson || L); return r && r.id; };

  /* 1. 12 first-try right answers: 12 x lessonRight + lessonRow at the 10th */
  let id = start(); tick(60000);
  let r = res('v2LessonSave', K.token, SID, L, { id, answers: ans(0, 12) });
  const want1 = 12 * P.lessonRight + P.lessonRow;
  if (!r || r.cents !== want1 || bal() !== want1) f('12 first-try right answers pay ' + want1 + 'c (got ' + JSON.stringify(r) + ')');
  else ok('12 first-try right answers pay $' + (want1 / 100).toFixed(2) + ' into his 2.0 jar');
  if (ev("moneyRowsFor_('" + SID + "')").length) f('nothing may go into 1.0\'s ledger (TL Money)'); else ok('1.0\'s ledger gets nothing');
  /* 2. sent again: nothing more */
  tick(30000); r = res('v2LessonSave', K.token, SID, L, { id, answers: ans(0, 12) });
  if (!r || r.cents !== 0 || bal() !== want1) f('the same answers sent again pay nothing (got ' + JSON.stringify(r && r.cents) + ')');
  /* 3. a miss, a second try, a too-fast answer, single check answers: nothing */
  tick(60000);
  r = res('v2LessonSave', K.token, SID, L, { id, answers: [{ n: 12, ok: false, first: true, phase: 'practice', ms: 3000 }, { n: 13, ok: true, first: false, phase: 'practice', ms: 3000 },
    { n: 14, ok: true, first: true, phase: 'practice', ms: 100 }, { n: 15, ok: true, first: true, phase: 'check', ms: 3000 }] });
  if (!r || r.cents !== 0) f('a miss, a second try, a too-fast answer and a check answer pay nothing (got ' + JSON.stringify(r) + ')');
  else ok('a miss, a second try, an answer under 0.4 s and a single check answer pay nothing');
  /* 4. the lesson done again: items already paid pay nothing */
  const id2 = start(); tick(60000);
  r = res('v2LessonSave', K.token, SID, L, { id: id2, answers: ans(0, 12) });
  if (!r || r.cents !== 0) f('the lesson done again pays nothing for items already paid (got ' + JSON.stringify(r && r.cents) + ')');
  else ok('the lesson done again pays nothing for items already paid');
  /* 5. answers faster than a boy can read; a sitting the server did not open */
  const id3 = start(); tick(2000);
  r = res('v2LessonSave', K.token, SID, L, { id: id3, answers: ans(20, 10) });
  if (!r || r.ok !== false || r.why !== 'time') f('10 answers in 2 seconds must be refused (got ' + JSON.stringify(r) + ')');
  r = res('v2LessonSave', K.token, SID, L, { id: 'lmadeupround123', answers: ans(30, 2) });
  if (!r || r.ok !== false || r.why !== 'round') f('a sitting the server did not open must be refused (got ' + JSON.stringify(r) + ')');
  if (!fails.length) ok('answers faster than a boy can read, and a sitting the server did not open, are refused');
  /* 6. passing the check: too soon pays nothing; then once, with the no-miss extra on set A */
  { const L3 = 'g2-math/pv3', a = res('v2LessonStart', K.token, SID, L3).id; tick(20000);
    const soon = res('v2LessonSave', K.token, SID, L3, { id: a, answers: ans(0, 3), check: { set: 'A', right: 6, of: 6 } });
    if (!soon || soon.cents !== 3 * P.lessonRight) f('a pass 20 seconds into a lesson must not pay the pass (got ' + JSON.stringify(soon) + ')');
    /* review finding 1: a reload near the end opens a new sitting; the pass right after still pays (the time is the lesson's, not the sitting's) */
    tick(4 * 60000); const b = res('v2LessonStart', K.token, SID, L3).id; tick(5000);
    const late = res('v2LessonSave', K.token, SID, L3, { id: b, answers: [], check: { set: 'B', right: 6, of: 6 } });
    if (!late || late.cents !== P.lessonPassed) f('a pass right after a reload, in a lesson open 4 minutes, pays (got ' + JSON.stringify(late) + ')');
    else ok('the pass waits for real time in the lesson as a whole: too soon pays nothing; a reload near the end loses nothing'); }
  /* review finding 2: a new sitting with 9 items already paid and 1 new one pays no "10 in a row" */
  { const a = start(); tick(60000); const b1 = bal();
    const rr = res('v2LessonSave', K.token, SID, L, { id: a, answers: ans(0, 9).concat(ans(60, 1)) });
    if (!rr || rr.cents !== P.lessonRight || bal() !== b1 + P.lessonRight) f('items already paid must not count toward 10 in a row (got ' + JSON.stringify(rr) + ')');
    else ok('items already paid do not count toward 10 in a row (no bonus farming by reopening the lesson)'); }
  /* LIVE-STAFF 2026-12-21: a pass the server records moves him up his ladder (the lesson never sends the Royal Road "done").
     He passed pv3 above, which is not his next lesson: he stays on pv1. Passing pv1 (his next) moves him to pv2, with a log line. */
  const mathDay = () => { const d = res('v2bMyDay', K.token); const m = d && d.subjects && d.subjects.find(x => x.key === 'MATH'); return m && m.lesson ? m.lesson.id : JSON.stringify(d); };
  const beforePass = mathDay();
  const id4 = start(); tick(60000);
  const b0 = bal(); r = res('v2LessonSave', K.token, SID, L, { id: id4, answers: [], check: { set: 'A', right: 6, of: 6 } });
  if (!r || r.cents !== P.lessonPassed + P.lessonClean || bal() !== b0 + P.lessonPassed + P.lessonClean) f('passing the check on the first set with no miss pays ' + (P.lessonPassed + P.lessonClean) + 'c (got ' + JSON.stringify(r) + ')');
  else ok('passing the check pays $' + (P.lessonPassed / 100).toFixed(2) + ', and $' + (P.lessonClean / 100).toFixed(2) + ' more with no miss on the first set');
  { const after = mathDay(), card = res('v2bBoy', 'v2m-staff', SID), row = card && card.log && card.log.find(x => x.why === 'finished Made-up Lesson 1');
    if (beforePass !== 'made-up-pv1') f('passing a lesson that is not his next (pv3) must not move him (his next was ' + beforePass + ')');
    else if (after !== 'made-up-pv2') f('passing his next lesson on the server must move him up: next Math lesson should be made-up-pv2 (got ' + after + ')');
    else if (!row) f('the move up after a pass must be in his log for staff (got ' + JSON.stringify(card && card.log) + ')');
    else ok('a pass the server records moves him up his ladder (pv1 -> pv2, in his log); a pass of another lesson does not'); }
  r = res('v2LessonSave', K.token, SID, L, { id: id4, answers: [], check: { set: 'A', right: 6, of: 6 } });
  if (!r || r.cents !== 0) f('the pass pays once per lesson (got ' + JSON.stringify(r) + ')');
  /* a pass on set B, one miss: the pass without the extra; a "pass" with 2 wrong or a 2-question check pays nothing */
  { const L2 = 'g2-math/pv2', a = res('v2LessonStart', K.token, SID, L2).id; tick(4 * 60000);
    const bad1 = res('v2LessonSave', K.token, SID, L2, { id: a, answers: ans(0, 3), check: { set: 'B', right: 4, of: 6 } });
    const bad2 = res('v2LessonSave', K.token, SID, L2, { id: a, answers: [], check: { set: 'A', right: 2, of: 2 } });
    const good = res('v2LessonSave', K.token, SID, L2, { id: a, answers: [], check: { set: 'B', right: 5, of: 6 } });
    if (!bad1 || bad1.cents !== 3 * P.lessonRight || !bad2 || bad2.cents !== 0 || !good || good.cents !== P.lessonPassed) f('only a real pass pays (got ' + JSON.stringify([bad1, bad2, good].map(x => x && x.cents)) + ')');
    else ok('a pass on the second set pays the pass only; 2 wrong, or a 2-question "check", pays nothing'); }
  /* 7. a lesson not approved; staff and a parent look */
  { const no = res('v2LessonStart', K.token, SID, 'g3-math/times1'); if (!no || !no.error) f('a lesson that is not approved must not pay');
    const s = res('v2LessonStart', 'v2m-staff', SID, L); if (!s || !/^look/.test(s.id || '')) f('staff opening a lesson only look (got ' + JSON.stringify(s) + ')');
    const s2 = res('v2LessonSave', 'v2m-staff', SID, L, { id: s && s.id, answers: ans(50, 5) }); if (!s2 || s2.cents !== 0 || !s2.look) f('staff answers pay nothing');
    const other = res('v2LessonStart', K.token, 'V2B9999', L); if (!other || !other.error) f('a boy cannot open a sitting for another boy');
    put('v2m-kid1', { role: 'kid', sid: 'TESTV1', who: {} }); const one = res('v2LessonStart', 'v2m-kid1', 'TESTV1', L); if (!one || !one.error) f('a 1.0 boy is not paid by 2.0');
    if (!fails.length) ok('a lesson not approved, staff looking, another boy\'s id and a 1.0 boy are paid nothing'); }

  /* 8. games: a little each, all games capped per day */
  { rt.ctx.__v2mDay = '2026-12-22'; const g = res('v2GameStart', K.token, SID, 'yard'); tick(60000);
    const s1 = res('v2GameSave', K.token, SID, 'yard', { id: g.id, level: 'P1', answers: ans(0, 12).map(a => ({ n: a.n, ok: true, ms: 1500 })), score: 12 });
    const want = 12 * P.gameRight + P.gameRow;
    if (!s1 || s1.cents !== want) f('12 right in a game pay ' + want + 'c (got ' + JSON.stringify(s1) + ')'); else ok('a game pays a little: 12 right answers = ' + want + ' cents');
    const unk = res('v2GameStart', K.token, SID, 'not-a-game'); if (!unk || !unk.error) f('an unknown game must be refused');
    /* best: the first score sets the bar; a higher one pays once that day */
    const g2 = res('v2GameStart', K.token, SID, 'yard'); tick(60000);
    const s2 = res('v2GameSave', K.token, SID, 'yard', { id: g2.id, level: 'P1', answers: ans(0, 15).map(a => ({ n: a.n, ok: true, ms: 1500 })), score: 15 });
    if (!s2 || !s2.paid.some(p => p.why === 'new best')) f('a new best on a level pays (got ' + JSON.stringify(s2 && s2.paid) + ')');
    const g3 = res('v2GameStart', K.token, SID, 'yard'); tick(60000);
    const s3 = res('v2GameSave', K.token, SID, 'yard', { id: g3.id, level: 'P1', answers: ans(0, 3).map(a => ({ n: a.n, ok: true, ms: 1500 })), score: 99 });
    if (!s3 || s3.paid.some(p => p.why === 'new best')) f('a best bigger than the answers the server saw must not pay');
    /* a whole day of games: never past the cap */
    let total = 0; for (let k = 0; k < 40; k++) { const gg = res('v2GameStart', K.token, SID, k % 2 ? 'snowline' : 'sky-bridges'); tick(120000);
      const ss = res('v2GameSave', K.token, SID, k % 2 ? 'snowline' : 'sky-bridges', { id: gg.id, level: 'L1', answers: ans(0, 60).map(a => ({ n: a.n, ok: true, ms: 1500 })) }); total = ss && ss.today ? ss.today.cents : total; }
    const day = ev("v2mGameToday_('" + SID + "', '2026-12-22')");
    if (day !== CAP || total !== CAP) f('a whole day of games stops at the cap ' + CAP + 'c (got ' + day + ')'); else ok('a whole day of games stops at $' + (CAP / 100).toFixed(2));
    const sg = res('v2GameStart', 'v2m-staff', SID, 'yard'); if (!sg || !/^look/.test(sg.id || '')) f('staff playing a game only look'); }

  /* 9. his jar */
  { const m = res('v2Money', K.token); if (!m || !m.ok || m.balance !== bal() || !m.rows.length || m.gamesToday.cap !== CAP || !m.week || m.week.days.length !== 6 || m.week.days[0].day !== '2026-12-20' || m.week.earned !== m.balance) f('v2Money shows his own jar (got ' + JSON.stringify(m && { balance: m.balance, rows: m.rows && m.rows.length }) + ')');
    else ok('his jar: $' + (m.balance / 100).toFixed(2) + ' in ' + m.rows.length + ' rows, today\'s games ' + m.gamesToday.cents + ' of ' + m.gamesToday.cap + ' cents');
    const s = res('v2Money', 'v2m-staff'); if (!s || !s.look) f('staff asking for a jar only look'); }
  /* 10. a parent sees only his own sons' money; staff never (no money on staff screens) */
  { const P1 = res('v2bSignUp', 'v2m-staff', { first: 'Other', lastInitial: 'B', grade: 3, code: '6158', levels: lv });
    put('v2m-par', { role: 'parent', pid: 'V2MP1', who: {} });
    vm.runInContext("(function () { var ss = msBook_(), sh = ss.getSheetByName('MS_Parents') || ss.insertSheet('MS_Parents'); if (sh.getLastRow() < 1) sh.appendRow(AC.H.MS_Parents); sh.appendRow(['V2MP1', 'Made-up Parent', 'x', 'y', '[]', '', true, '', '', '', '', 'Mr. Made']); })()", rt.ctx);
    const rows = store.books[BOOK].tabs.V2_Boys.rows; rows.forEach(r => { if (r[0] === SID) r[8] = 'V2MP1'; });
    const m = res('v2MoneySons', 'v2m-par'), st = res('v2MoneySons', 'v2m-staff');
    if (!m || !m.sons || m.sons.length !== 1 || m.sons[0].id !== SID || m.sons[0].balance !== bal() || m.sons[0].lessons !== 3) f('a parent sees his own son\'s money only (got ' + JSON.stringify(m) + ')');
    else if (!st || !st.error) f('staff must not see a boy\'s money (no money on staff screens)');
    else ok('a parent sees his own son\'s 2.0 money ($' + (m.sons[0].balance / 100).toFixed(2) + ', ' + m.sons[0].lessons + ' lessons passed); staff never do'); }
  return { fails, oks };
};
