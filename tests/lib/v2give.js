/* Give Work gives 2.0 lessons to 2.0 students (src/V2Give.js; HoS 2026-12-20 decision 5; board line LIVE-GIVE). On the Firebase engine with a
   stand-in Firestore and MADE-UP people only. Checks: only staff give; only approved 2.0 lessons, only to 2.0 students; the given lesson comes first
   in his day on its subject; staff see it Given, then Started (he opened it), then Done (he finished it); the same lesson is not given twice;
   taking it back takes it off his day; a finish that was not his ladder's next lesson is recorded and does not move his level; no money.
   Returns { fails, oks }. */
const path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), R = path.join(ROOT, 'server') + '/';
const { fake } = require(R + 'fakefs.js'), { FsServer } = require(R + 'fsstore.js'), { createRuntime } = require(R + 'runtime.js');
module.exports = async function v2give() {
  const fails = [], oks = [], f = m => fails.push('2.0 Give Work: ' + m), ok = m => oks.push(m);
  const db = fake(0), MAIN = 'SELFTEST_900302', props = { SCHOOL_STAGING_DATABASE_ID: MAIN }, srv = new FsServer(db, { ns: MAIN, props, preload: true });
  const probe = createRuntime({ store: { books: {}, props: {} } }), ev = x => vm.runInContext(x, probe.ctx), H = (s, c) => ev('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')');
  const LADDER = JSON.parse(ev('JSON.stringify(V2_LADDER)'));
  const MADE = [1, 2, 3, 4].map(n => ({ id: 'made-up-pv' + n, title: 'Made-up Lesson ' + n, subject: 'MATH', page: 'g2-math/pv' + n + '.html', rung: '/g2-math/pv' + n + '.html', game: 'yard', gameRung: 'MADE.UP.' + n, approvedBy: 'Made-up Approver' }));
  props.V2B_TEST_APPROVED = JSON.stringify(MADE);
  const per = n => (/Log/i.test(n) ? 400 : 20);
  const seed = async (book, tabs) => { await srv.bookRef(book).set({ tabs: Object.keys(tabs) });
    for (const [n, rows] of Object.entries(tabs)) { const p = per(n); await srv.tabRef(book, n).set({ ver: 1, nRows: rows.length, per: p, shift: 0, incFrom: 1, text: {} });
      for (let c = 0; c * p < rows.length; c++) await srv.tabRef(book, n).collection('chunks').doc('c' + c).set({ rows: JSON.stringify(rows.slice(c * p, (c + 1) * p)) }); } };
  await seed(MAIN, {
    MS_Roster: [['student_id', 'name', 'math_range', 'read_range', 'writ_range', 'code_salt', 'code_hash', 'active', 'note'], ['TESTV1', 'Made-up Oneboy', 'A', 'A', 'A', 'r1', H('r1', '2468'), true, 'made-up 1.0 boy']],
    MS_Staff: [['id', 'name', 'salt', 'hash', 'active', 'role'], ['TT1', 'Made-up Teacher', 's1', H('s1', '4321'), true, 'teacher']],
    MS_Parents: [['parent_id', 'name', 'code_salt', 'code_hash', 'sids', 'school_id', 'active', 'email', 'phone', 'created', 'last_in', 'title'], ['TP1', 'Made-up Parent One', 'p1', H('p1', '5813'), '[]', '', true, '', '', '', '', 'Mr. One']],
    MS_Classes: [['id', 'staff_id', 'staff_name', 'name', 'subject', 'sids', 'created', 'active'], ['C1', 'TT1', 'Made-up Teacher', 'Made-up 2A', 'MATH', '[]', '', true]],
    MS_State: [['student_id', 'state_json', 'updated_at', 'version']] });
  const run = async (fn, ...a) => srv.run(fn, a), res = r => r.result, err = r => r.error || '';
  const tok = async (code, app) => { const r = res(await run('msSignInCode', code, app)); return r && r.ok ? r : null; };
  const T = await tok('4321'), P1 = await tok('5813');
  if (!T || !P1) { f('made-up staff and parent could not sign in'); return { fails, oks }; }
  const first = k => LADDER.find(s => s.key === k).rungs[0].k;
  const form = o => Object.assign({ first: 'Yanky', lastInitial: 'M', grade: 2, code: '3907', levels: { MATH: '/g2-math/pv1.html', WORDS: first('WORDS'), GRAMMAR: first('GRAMMAR'), READING: 'none' } }, o);
  const A = res(await run('v2bSignUp', T.token, form())), B = res(await run('v2bSignUp', T.token, form({ first: 'Dovi', code: '7031' })));
  if (!A || !B) { f('a teacher could not sign up two made-up students'); return { fails, oks }; }
  await run('v2bAddToClass', T.token, A.id, 'C1'); await run('v2bAddToClass', T.token, B.id, 'C1');
  const K = await tok('3907', 'v2'); if (!K) { f('the made-up student could not sign in on 2.0'); return { fails, oks }; }
  const today = '2026-12-22', math = async () => (res(await run('v2bMyDay', K.token)).subjects || []).find(s => s.key === 'MATH');
  const given = async (o) => res(await run('v2bGiven', T.token, o || {})).list;

  /* who and what: 2.0 students by class, the approved 2.0 lessons */
  { const s = res(await run('v2bGiveSetup', T.token));
    if (!s || s.boys.length !== 2 || !s.classes.some(c => c.id === 'C1' && c.sids.length === 2) || s.lessons.map(l => l.id).join() !== MADE.map(l => l.id).join()) f('Give Work lists the 2.0 students, their class and the approved lessons (got ' + JSON.stringify(s) + ')');
    else if (s.boys.some(b => b.id === 'TESTV1')) f('a 1.0 boy is listed in the 2.0 Give Work');
    else ok('Give Work lists the 2.0 students (' + s.boys.map(b => b.name).join(', ') + '), their class, and only the ' + s.lessons.length + ' approved 2.0 lessons');
    if (!err(await run('v2bGiveSetup', P1.token)) || !err(await run('v2bGiveSetup', K.token))) f('a parent or a student must not open Give Work'); }
  /* refused: not staff, not approved, not a 2.0 student, no due day */
  { const bad = [];
    if (!err(await run('v2bGive', P1.token, { boys: [A.id], lessons: ['made-up-pv3'], due: today }))) bad.push('a parent gave work');
    if (!err(await run('v2bGive', K.token, { boys: [A.id], lessons: ['made-up-pv3'], due: today }))) bad.push('a student gave work');
    if (!err(await run('v2bGive', T.token, { boys: [A.id], lessons: ['g3-math-times1-not-approved'], due: today }))) bad.push('a lesson that is not approved');
    if (!err(await run('v2bGive', T.token, { boys: ['TESTV1'], lessons: ['made-up-pv3'], due: today }))) bad.push('to a 1.0 boy');
    if (!err(await run('v2bGive', T.token, { boys: [A.id], lessons: ['made-up-pv3'] }))) bad.push('no due day');
    if (bad.length) f('accepted: ' + bad.join(', ')); else ok('refused: a parent or student giving, a lesson not approved, a 1.0 boy, no due day'); }
  /* give: his day shows it first on Math (before his ladder's next, Lesson 1) */
  { const g = res(await run('v2bGive', T.token, { boys: [A.id, B.id], lessons: ['made-up-pv3'], due: today }));
    const m = await math();
    if (!g || g.given !== 2) f('a teacher gives one lesson to two students (got ' + JSON.stringify(g) + ')');
    else if (!m || !m.lesson || m.lesson.id !== 'made-up-pv3' || !m.given || m.given.by !== 'Made-up Teacher' || m.given.due !== today) f('the given lesson comes first in his Math day (got ' + JSON.stringify(m) + ')');
    else ok('a teacher gives Made-up Lesson 3 to two students; his Math day shows it first ("' + g.msg + '", from ' + m.given.by + ', due ' + m.given.due + ')');
    const again = res(await run('v2bGive', T.token, { boys: [A.id], lessons: ['made-up-pv3'], due: today }));
    if (!again || again.given !== 0 || again.already !== 1) f('the same lesson is not given twice (got ' + JSON.stringify(again) + ')'); }
  /* staff see it: Given, then Started, then Done */
  { const st = async () => ((await given({ boy: A.id })).find(x => x.lesson === 'made-up-pv3') || {}).state;
    const s1 = await st();
    const open = res(await run('v2LessonStart', K.token, A.id, 'g2-math/pv3'));
    const s2 = await st();
    const fin = res(await run('v2bFinished', K.token, 'made-up-pv3'));
    const s3 = await st(), m = await math(), card = res(await run('v2bBoy', T.token, A.id));
    const row = card && card.log.find(x => /\(given\)$/.test(x.why));
    if (s1 !== 'given' || !open || s2 !== 'started' || s3 !== 'done') f('staff see Given, Started, Done (got ' + [s1, s2, s3].join(', ') + ')');
    else ok('staff see the lesson move: ' + [s1, s2, s3].join(' -> ') + ' (opened on the server, then finished)');
    if (!fin || fin.moved || !fin.given) f('finishing a given lesson that is not his ladder\'s next is recorded and does not move his level (got ' + JSON.stringify(fin) + ')');
    else if (!m || !m.lesson || m.lesson.id !== 'made-up-pv1' || m.given) f('after it, his Math day goes back to his ladder (got ' + JSON.stringify(m) + ')');
    else if (!row) f('his log records the given lesson he finished');
    else ok('finished: his level stays (it was not his ladder\'s next), his day goes back to ' + m.lesson.title + ', his log says "' + row.why + '"');
    const back = res(await run('v2bGive', T.token, { boys: [A.id], lessons: ['made-up-pv3'], due: today }));
    if (!back || back.given !== 0 || back.done !== 1) f('a lesson he finished is not given again (got ' + JSON.stringify(back) + ')'); }
  /* reopen: a fresh sign-in sees the same list */
  { const T2 = await tok('4321'), l = res(await run('v2bGiven', T2.token, {})).list;
    const a = l.find(x => x.boy === A.id), b = l.find(x => x.boy === B.id);
    if (!a || a.state !== 'done' || !b || b.state !== 'given') f('reopened, staff see each student\'s state (got ' + JSON.stringify(l) + ')');
    else ok('reopened (a new sign-in): ' + a.name + ' Done, ' + b.name + ' Given'); }
  /* take back */
  { const id = (await given({ boy: B.id }))[0].id, tb = res(await run('v2bUngive', T.token, [id]));
    const KB = await tok('7031', 'v2'), mb = (res(await run('v2bMyDay', KB.token)).subjects || []).find(s => s.key === 'MATH');
    if (!tb || tb.taken !== 1 || (await given({ boy: B.id })).length || !mb || mb.given) f('taking it back takes it off his day and the list (got ' + JSON.stringify({ tb, mb }) + ')');
    else ok('taken back: off ' + B.name + '\'s day and off the list'); }
  /* the ladder's next lesson, given: finishing it moves him up as before */
  { await run('v2bGive', T.token, { boys: [A.id], lessons: ['made-up-pv1'], due: today });
    const fin = res(await run('v2bFinished', K.token, 'made-up-pv1')), m = await math();
    if (!fin || !fin.moved || !fin.given || !m.lesson || m.lesson.id !== 'made-up-pv2') f('a given lesson that is also his next moves him up (got ' + JSON.stringify({ fin, m }) + ')');
    else ok('a given lesson that is also his ladder\'s next moves him up as before (next: ' + m.lesson.title + ')'); }
  /* no money on any of it */
  { const l = await given(); if (/cents|balance|money|\$/i.test(JSON.stringify(l))) f('the given list carries money'); else ok('no money in Give Work'); }
  return { fails, oks };
};
