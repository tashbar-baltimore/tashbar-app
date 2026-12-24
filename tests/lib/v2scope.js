/* The 2.0 release candidate's TEST SCOPE (src/V2Boys.js v2bApproved_(b), V2B_TEST_BOYS; COORD 2026-12-24, Meir 00:14 ET: "isolate synthetic/test
   users, gate incomplete lessons ... preserve approved 51 in production"). On the Firebase engine with a stand-in Firestore and MADE-UP people only.
   Checks: with nobody named, every boy gets the approved list only (production as now); a named test account also gets the candidate's ready lessons
   (his day, open, finish, Give Work) and his day says test; a boy who is not named never gets a candidate lesson: not in his day, not by opening or
   finishing it by id, and Give Work refuses to give it to him (and gives nothing in that call). Returns { fails, oks }. */
const path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), R = path.join(ROOT, 'server') + '/';
const { fake } = require(R + 'fakefs.js'), { FsServer } = require(R + 'fsstore.js'), { createRuntime } = require(R + 'runtime.js');
module.exports = async function v2scope() {
  const fails = [], oks = [], f = m => fails.push('2.0 test scope: ' + m), ok = m => oks.push(m);
  const db = fake(0), MAIN = 'SELFTEST_900303';
  const probe = createRuntime({ store: { books: {}, props: {} } }), ev = x => vm.runInContext(x, probe.ctx), H = (s, c) => ev('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')');
  const LADDER = JSON.parse(ev('JSON.stringify(V2_LADDER)'));
  if (!/function v2bIsTest_/.test(ev('String(v2bIsTest_)'))) { f('src/V2Boys.js has no test scope'); return { fails, oks }; }
  const mk = (n, by) => ({ id: 'made-up-pv' + n, title: 'Made-up Lesson ' + n, subject: 'MATH', page: 'g2-math/pv' + n + '.html', rung: '/g2-math/pv' + n + '.html', game: 'yard', gameRung: 'MADE.UP.' + n, approvedBy: by });
  const APPROVED = [mk(3, 'Made-up Approver')], CAND = [mk(1, 'TEST ONLY'), mk(2, 'TEST ONLY')];
  const base = { SCHOOL_STAGING_DATABASE_ID: MAIN, V2B_TEST_APPROVED: JSON.stringify(APPROVED), V2B_TEST_CANDIDATE: JSON.stringify(CAND) };
  const per = n => (/Log/i.test(n) ? 400 : 20);
  let srv = new FsServer(db, { ns: MAIN, props: Object.assign({}, base), preload: true });
  const seed = async (book, tabs) => { await srv.bookRef(book).set({ tabs: Object.keys(tabs) });
    for (const [n, rows] of Object.entries(tabs)) { const p = per(n); await srv.tabRef(book, n).set({ ver: 1, nRows: rows.length, per: p, shift: 0, incFrom: 1, text: {} });
      for (let c = 0; c * p < rows.length; c++) await srv.tabRef(book, n).collection('chunks').doc('c' + c).set({ rows: JSON.stringify(rows.slice(c * p, (c + 1) * p)) }); } };
  await seed(MAIN, {
    MS_Roster: [['student_id', 'name', 'math_range', 'read_range', 'writ_range', 'code_salt', 'code_hash', 'active', 'note']],
    MS_Staff: [['id', 'name', 'salt', 'hash', 'active', 'role'], ['TT1', 'Made-up Teacher', 's1', H('s1', '4321'), true, 'teacher']],
    MS_Parents: [['parent_id', 'name', 'code_salt', 'code_hash', 'sids', 'school_id', 'active', 'email', 'phone', 'created', 'last_in', 'title']],
    MS_Classes: [['id', 'staff_id', 'staff_name', 'name', 'subject', 'sids', 'created', 'active']],
    MS_State: [['student_id', 'state_json', 'updated_at', 'version']] });
  const run = async (fn, ...a) => srv.run(fn, a), res = r => r.result, err = r => r.error || '';
  const tok = async (code, app) => { const r = res(await run('msSignInCode', code, app)); return r && r.ok ? r : null; };
  const first = k => LADDER.find(s => s.key === k).rungs[0].k;
  const form = o => Object.assign({ first: 'Yanky', lastInitial: 'M', grade: 2, code: '3907', levels: { MATH: '/g2-math/pv1.html', WORDS: first('WORDS'), GRAMMAR: first('GRAMMAR'), READING: 'none' } }, o);
  let T = await tok('4321'); if (!T) { f('the made-up teacher could not sign in'); return { fails, oks }; }
  const A = res(await run('v2bSignUp', T.token, form())), B = res(await run('v2bSignUp', T.token, form({ first: 'Dovi', code: '7031' })));
  if (!A || !B) { f('a teacher could not sign up two made-up students'); return { fails, oks }; }
  const day = async K => res(await run('v2bMyDay', K.token)), math = d => (d.subjects || []).find(s => s.key === 'MATH') || {};
  const lessonIds = async () => (res(await run('v2bGiveSetup', T.token)).lessons || []).map(l => l.id).join();

  /* 1. nobody named (production as now): both get the approved list only; Give Work lists the approved lessons only */
  { const KA = await tok('3907', 'v2'), KB = await tok('7031', 'v2'), dA = await day(KA), dB = await day(KB);
    const bad = [];
    if (dA.test || dB.test) bad.push('a day says test');
    if (math(dA).lesson && math(dA).lesson.id !== 'made-up-pv3' || math(dB).lesson && math(dB).lesson.id !== 'made-up-pv3') bad.push('a day has a candidate lesson (' + JSON.stringify(math(dA)) + ')');
    if (!err(await run('v2bOpened', KA.token, 'made-up-pv1'))) bad.push('a candidate lesson opened by id');
    if ((await lessonIds()) !== 'made-up-pv3') bad.push('Give Work lists ' + (await lessonIds()));
    if (!err(await run('v2bGive', T.token, { boys: [A.id], lessons: ['made-up-pv1'], due: '2026-12-24' }))) bad.push('Give Work gave a candidate lesson');
    if (bad.length) f('with nobody named: ' + bad.join('; ')); else ok('with no test account named, both boys get only the approved lesson (Math: ' + (math(dA).lesson || {}).id + '); a candidate lesson cannot be opened or given'); }

  /* 2. name A as a test account (a new server instance reads the setting, as the live function does on a cold start) */
  srv = new FsServer(db, { ns: MAIN, props: Object.assign({}, base, { V2B_TEST_BOYS: ' ' + A.id + ' ,' }), preload: true });
  T = await tok('4321');
  const KA = await tok('3907', 'v2'), KB = await tok('7031', 'v2');
  { const dA = await day(KA), dB = await day(KB), mA = math(dA), mB = math(dB);
    if (!dA.test || !mA.lesson || mA.lesson.id !== 'made-up-pv1') f('the test account gets the candidate lesson at his level, and his day says test (got ' + JSON.stringify({ test: dA.test, math: mA }) + ')');
    else ok('the test account (' + A.id + ') gets the candidate\'s lesson at his level (Math: ' + mA.lesson.id + ') and his day says test');
    if (dB.test || (mB.lesson && mB.lesson.id !== 'made-up-pv3')) f('a boy who is not named gets a candidate lesson or test (got ' + JSON.stringify({ test: dB.test, math: mB }) + ')');
    else ok('a boy who is not named (' + B.id + ') still gets only the approved lesson (Math: ' + (mB.lesson || {}).id + ')'); }
  { const bad = [];
    if (!err(await run('v2bOpened', KB.token, 'made-up-pv1'))) bad.push('he opened a candidate lesson by id');
    if (!err(await run('v2bFinished', KB.token, 'made-up-pv1'))) bad.push('he finished a candidate lesson by id');
    if (err(await run('v2bOpened', KA.token, 'made-up-pv1'))) bad.push('the test account could not open it');
    if (bad.length) f(bad.join('; ')); else ok('only the test account can open a candidate lesson; the other boy is refused when he opens or finishes it by id'); }
  { const ids = await lessonIds(), s = res(await run('v2bGiveSetup', T.token)), c = (s.lessons || []).filter(l => l.test);
    if (ids !== 'made-up-pv3,made-up-pv1,made-up-pv2' || !c.every(l => /^Test only: /.test(l.title))) f('Give Work lists the approved lessons, then the candidate marked "Test only" (got ' + ids + ')');
    else ok('Give Work lists the approved lesson, then the 2 candidate lessons marked "' + c[0].title + '"');
    const r = await run('v2bGive', T.token, { boys: [A.id, B.id], lessons: ['made-up-pv2'], due: '2026-12-24' });
    const given = res(await run('v2bGiven', T.token, {})).list;
    if (!err(r) || given.length) f('Give Work must refuse a candidate lesson for a boy who is not named, and give nothing in that call (got ' + JSON.stringify(r) + ', ' + given.length + ' given)');
    else ok('Give Work refuses a candidate lesson when a boy who is not named is in the list ("' + err(r) + '"), and gives nothing');
    const g = res(await run('v2bGive', T.token, { boys: [A.id], lessons: ['made-up-pv2'], due: '2026-12-24' })), dA = await day(KA);
    if (!g || g.given !== 1 || math(dA).lesson.id !== 'made-up-pv2' || !math(dA).given) f('a teacher gives a candidate lesson to the test account and it comes first (got ' + JSON.stringify(g) + ', ' + JSON.stringify(math(dA)) + ')');
    else { await run('v2bOpened', KA.token, 'made-up-pv2'); const st1 = res(await run('v2bGiven', T.token, {})).list[0].state;
      await run('v2bFinished', KA.token, 'made-up-pv2'); const st2 = res(await run('v2bGiven', T.token, {})).list[0].state;
      if (st1 !== 'started' || st2 !== 'done') f('staff see Started, then Done for the test account (got ' + st1 + ', ' + st2 + ')');
      else ok('given to the test account, it comes first on Math; staff see ' + st1 + ', then ' + st2); } }
  return { fails, oks };
};
