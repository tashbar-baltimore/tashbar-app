/* Signing up a new 2.0 boy, one at a time (src/V2Boys.js; HoS 2026-12-20). On the Firebase engine with a stand-in Firestore and MADE-UP people only:
   made-up staff, parents and boys, made-up codes. Checks: every field required, no code twice (1.0 boys, staff, parents, 2.0 boys), a parent signs up
   and sees only his own son, a level change is recorded with who made it, his day gives the right next approved lesson per subject (never one that is
   not approved, never a fallback), a finished lesson moves him up, a teacher adds him to his own class, 1.0 never signs a 2.0 boy in, no money.
   Returns { fails, oks }. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), R = path.join(ROOT, 'server') + '/';
const { fake } = require(R + 'fakefs.js'), { FsServer } = require(R + 'fsstore.js'), { createRuntime } = require(R + 'runtime.js');
module.exports = async function v2signup() {
  const fails = [], oks = [], f = m => fails.push('2.0 sign-up: ' + m), ok = m => oks.push(m);
  const db = fake(0), MAIN = 'SELFTEST_900301', props = { SCHOOL_STAGING_DATABASE_ID: MAIN }, srv = new FsServer(db, { ns: MAIN, props, preload: true });
  const probe = createRuntime({ store: { books: {}, props: {} } }), ev = x => vm.runInContext(x, probe.ctx), H = (s, c) => ev('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')');
  const LADDER = JSON.parse(ev('JSON.stringify(V2_LADDER)')), APPROVED = JSON.parse(ev('JSON.stringify(V2_APPROVED)'));

  /* the ladder file: the server gives only lessons on LESSONS.json (none while that file is not here), each with a 2.0 approver; every rung key once */
  { const names = JSON.parse(fs.readFileSync(path.join(ROOT, 'v2/APPROVERS.json'), 'utf8')).approvers.map(a => a.name);
    const lj = path.join(ROOT, 'v2/app/lessons/LESSONS.json'), L = fs.existsSync(lj) ? JSON.parse(fs.readFileSync(lj, 'utf8')).lessons : [];
    APPROVED.forEach(a => { if (!names.includes(a.approvedBy)) f('V2Ladder.js lesson ' + a.id + ' has no 2.0 approver (' + a.approvedBy + ')');
      if (!L.some(x => x.id === a.id && x.page === a.page && x.approvedBy === a.approvedBy)) f('V2Ladder.js gives ' + a.id + ', which is not on v2/app/lessons/LESSONS.json (run node tools/v2-ladder.js with this branch\'s LESSONS.json)');
      const S = LADDER.find(s => s.key === a.subject); if (!S || !S.rungs.some(r => r.k === a.rung)) f('V2Ladder.js lesson ' + a.id + ' sits on no rung'); });
    LADDER.forEach(S => { const seen = {}; S.rungs.forEach(r => { if (seen[r.k]) f(S.name + ' ladder has the rung ' + r.k + ' twice'); seen[r.k] = 1; }); });
    if (['MATH', 'WORDS', 'GRAMMAR', 'READING'].join() !== LADDER.map(s => s.key).join()) f('the four ladders are Math, Word study, Grammar, Reading (got ' + LADDER.map(s => s.key) + ')');
    ok('ladder file: ' + LADDER.map(s => s.name + ' ' + s.rungs.length).join(', ') + '; the server gives ' + APPROVED.length + ' approved lessons, each on LESSONS.json with an approver'); }
  /* this test's own made-up approved list (four lessons on the Grade 2 Math rungs), so the day can be checked whatever is approved today */
  const MADE = [1, 2, 3, 4].map(n => ({ id: 'made-up-pv' + n, title: 'Made-up Lesson ' + n, subject: 'MATH', page: 'g2-math/pv' + n + '.html', rung: '/g2-math/pv' + n + '.html', game: 'yard', gameRung: 'MADE.UP.' + n, approvedBy: 'Made-up Approver', approvedAt: '2026-12-20' }));
  props.V2B_TEST_APPROVED = JSON.stringify(MADE);
  if (!LADDER[0].rungs.some(r => r.k === MADE[0].rung)) f('the Math ladder has no Grade 2 Place Value rung for the made-up lessons');

  const per = n => (/Log/i.test(n) ? 400 : 20);
  const seed = async (book, tabs) => { await srv.bookRef(book).set({ tabs: Object.keys(tabs) });
    for (const [n, rows] of Object.entries(tabs)) { const p = per(n); await srv.tabRef(book, n).set({ ver: 1, nRows: rows.length, per: p, shift: 0, incFrom: 1, text: {} });
      for (let c = 0; c * p < rows.length; c++) await srv.tabRef(book, n).collection('chunks').doc('c' + c).set({ rows: JSON.stringify(rows.slice(c * p, (c + 1) * p)) }); } };
  await seed(MAIN, {
    MS_Roster: [['student_id', 'name', 'math_range', 'read_range', 'writ_range', 'code_salt', 'code_hash', 'active', 'note'], ['TESTV1', 'Made-up Oneboy', 'A', 'A', 'A', 'r1', H('r1', '2468'), true, 'made-up 1.0 boy']],
    MS_Staff: [['id', 'name', 'salt', 'hash', 'active', 'role'], ['TT1', 'Made-up Teacher', 's1', H('s1', '4321'), true, 'teacher'], ['TT2', 'Other Teacher', 's2', H('s2', '4932'), true, 'teacher']],
    MS_Parents: [['parent_id', 'name', 'code_salt', 'code_hash', 'sids', 'school_id', 'active', 'email', 'phone', 'created', 'last_in', 'title'],
      ['TP1', 'Made-up Parent One', 'p1', H('p1', '5813'), '[]', '', true, '', '', '', '', 'Mr. One'], ['TP2', 'Made-up Parent Two', 'p2', H('p2', '6724'), '[]', '', true, '', '', '', '', 'Mr. Two']],
    MS_Classes: [['id', 'staff_id', 'staff_name', 'name', 'subject', 'sids', 'created', 'active'], ['C1', 'TT1', 'Made-up Teacher', 'Made-up 2A', 'MATH', '["TESTV1"]', '', true], ['C2', 'TT2', 'Other Teacher', 'Made-up 3B', 'MATH', '[]', '', true]],
    MS_State: [['student_id', 'state_json', 'updated_at', 'version']] });
  const run = async (fn, ...a) => srv.run(fn, a), res = r => r.result, err = r => r.error || '';
  const tok = async (code, app) => { const r = res(await run('msSignInCode', code, app)); return r && r.ok ? r : null; };
  const T = await tok('4321'), T2 = await tok('4932'), P1 = await tok('5813'), P2 = await tok('6724');
  if (!T || !T2 || !P1 || !P2) { f('made-up staff and parents could not sign in'); return { fails, oks }; }

  const lad = await run('v2bLadders', T.token);
  if (err(lad) || !res(lad).subjects.every(s => s.rungs.every(r => /^(Kindergarten|Grade \d) /.test(r.label)))) f('ladders in plain words: ' + (err(lad) || 'a rung label is not "Grade N Subject: ..."'));
  else { const m = res(lad).subjects[0].rungs.find(r => r.k === '/g3-math/times1.html'); if (m && m.label !== 'Grade 3 Math: Times and Divide \u00b7 Times 0, 1, 2, 5 and 10') f('Grade 3 Math label: ' + m.label); ok('ladders in plain words, e.g. "' + (m ? m.label : res(lad).subjects[0].rungs[0].label) + '"'); }
  const first = k => LADDER.find(s => s.key === k).rungs[0].k;
  const PV1 = '/g2-math/pv1.html', levels = { MATH: PV1, WORDS: first('WORDS'), GRAMMAR: first('GRAMMAR'), READING: 'none' };
  const form = o => Object.assign({ first: 'Yanky', lastInitial: 'm', grade: 2, code: '3907', levels: Object.assign({}, levels) }, o);

  /* every field required, no defaults */
  { const cases = [['first', ''], ['lastInitial', ''], ['grade', ''], ['code', '']], bad = [];
    for (const [k, v] of cases) { const r = await run('v2bSignUp', T.token, form({ [k]: v })); if (!err(r)) bad.push(k); }
    for (const s of ['MATH', 'WORDS', 'GRAMMAR', 'READING']) { const lv = Object.assign({}, levels); delete lv[s]; const r = await run('v2bSignUp', T.token, form({ levels: lv })); if (!/level in/.test(err(r))) bad.push('level ' + s); }
    const none = await run('v2bSignUp', T.token, {}); if (!/first name.*grade.*code.*Math.*Word study.*Grammar.*Reading/.test(err(none))) f('an empty form names every missing field (got "' + err(none) + '")');
    const off = await run('v2bSignUp', T.token, form({ levels: Object.assign({}, levels, { MATH: '/g9-math/nope.html' }) })); if (!err(off)) bad.push('a level not on the ladder');
    const g9 = await run('v2bSignUp', T.token, form({ grade: 9 })); if (!err(g9)) bad.push('grade 9');
    if (bad.length) f('signed up with a field missing or wrong: ' + bad.join(', ')); else ok('every field is required (name, last initial, grade, code, each of the 4 levels); an empty form names them all'); }
  /* codes: 4 digits, not too easy, not used by a 1.0 boy, staff, a parent or a 2.0 boy */
  { const bad = [];
    for (const c of ['123', '1234', '1111', '2468', '4321', '5813']) { const r = await run('v2bSignUp', T.token, form({ code: c })); if (!err(r)) bad.push(c); }
    if (bad.length) f('accepted a code it must refuse: ' + bad.join(', ')); else ok('codes: 4 digits, not too easy, not one a 1.0 boy, staff member or parent uses'); }
  const A = await run('v2bSignUp', T.token, form());
  if (err(A) || !res(A).ok) { f('a teacher could not sign up a made-up boy: ' + err(A)); return { fails, oks }; }
  const aid = res(A).id; if (res(A).name !== 'Yanky M.') f('his name is first name and last initial (got ' + res(A).name + ')');
  { const again = await run('v2bSignUp', P1.token, form({ first: 'Shmuli' })); if (!/already used/.test(err(again))) f('the same code twice must be refused (got ' + (err(again) || 'accepted') + ')'); else ok('no code twice: a 2.0 boy\'s code is refused for the next boy'); }
  { const taken = res(await run('sgCodeTaken_', '3907')); if (taken !== true) f('1.0 must see a 2.0 boy\'s code as taken (sgCodeTaken_)'); }
  /* stored only salted and hashed */
  { const rows = JSON.stringify(await srv.tabRef(MAIN, 'V2_Boys').collection('chunks').doc('c0').get().then(d => d.data())); if (/3907/.test(rows)) f('his code is stored in the clear'); else ok('his code is stored only as salt + hash'); }

  /* a parent signs up only his own son */
  const B = await run('v2bSignUp', P1.token, form({ first: 'Shmuli', lastInitial: 'K', grade: 3, code: '8150', parent: 'TP2', parentId: 'TP2' }));
  if (err(B)) f('a parent could not sign up his son: ' + err(B));
  else { const bid = res(B).id;
    const l1 = res(await run('v2bList', P1.token)), l2 = res(await run('v2bList', P2.token)), lt = res(await run('v2bList', T.token));
    if (!l1 || l1.boys.map(b => b.id).join() !== bid) f('parent one sees only his own son (got ' + JSON.stringify(l1 && l1.boys.map(b => b.name)) + ')');
    if (!l2 || l2.boys.length) f('parent two sees no one else\'s son');
    if (!lt || lt.boys.length !== 2) f('staff see every 2.0 boy');
    const peek = await run('v2bBoy', P2.token, bid), peekA = await run('v2bBoy', P1.token, aid);
    if (!err(peek) || !err(peekA)) f('a parent opened a boy who is not his');
    const set = await run('v2bSetLevel', P1.token, bid, 'MATH', PV1); if (!err(set)) f('a parent must not change a level (teachers do)');
    if (!fails.length) ok('a parent\'s sign-up links the boy to him only (a parent id in the form is ignored); he sees only his son; another parent sees nothing'); }
  const kid = await run('v2bSignUp', (await tok('3907', 'v2')) ? (await tok('3907', 'v2')).token : 'x', form({ first: 'Self', code: '9152' }));
  if (!err(kid)) f('a boy must not sign up a boy (no sign-up by himself)');

  /* sign-in: 2.0 only */
  { const one = await tok('3907'), two = await tok('3907', 'v2');
    if (one) f('1.0 sign-in must not let a 2.0 boy in');
    if (!two || two.role !== 'kid2' || two.sid !== aid || two.name !== 'Yanky M.') f('2.0 sign-in: the new boy gets in as a 2.0 boy (got ' + JSON.stringify(two) + ')');
    else ok('the new boy signs in on 2.0 only (role kid2); 1.0 does not let him in'); }
  const K = await tok('3907', 'v2');

  /* a level change is recorded with who made it */
  { const r = await run('v2bSetLevel', T.token, aid, 'WORDS', LADDER[1].rungs[3].k);
    const card = res(await run('v2bBoy', T.token, aid)), row = card && card.log.find(x => x.why === 'teacher change');
    if (err(r) || !row || row.by !== 'Made-up Teacher' || row.subject !== 'WORDS') f('a teacher\'s level change is recorded with his name (got ' + (err(r) || JSON.stringify(row)) + ')');
    else if (card.log.filter(x => x.why === 'sign-up').length !== 4 || !card.log.every(x => x.by)) f('each sign-up level is recorded with who set it');
    else ok('a level change is recorded: subject, from, to, who ("' + row.to + '", by ' + row.by + ')');
    const kidSet = await run('v2bSetLevel', K.token, aid, 'MATH', PV1); if (!err(kidSet)) f('a boy must not change his own level'); }

  /* his day */
  const day = async () => res(await run('v2bMyDay', K.token));
  { const d = await day(), m = d && d.subjects.find(s => s.key === 'MATH'), r = d && d.subjects.find(s => s.key === 'READING'), w = d && d.subjects.find(s => s.key === 'WORDS');
    if (!m || !m.lesson || m.lesson.id !== 'made-up-pv1' || !m.game || m.game.id !== 'yard') f('his Math day: Place Value 1, then The Builders\' Yard (got ' + JSON.stringify(m) + ')');
    else ok('his day: Math gives the next approved lesson at his level (' + m.lesson.title + '), then its game (' + m.game.name + ')');
    if (!w || w.lesson || w.note !== 'No lesson is ready at your level yet.') f('no approved lesson at his level: the subject says so plainly (got ' + JSON.stringify(w) + ')');
    if (!r || r.lesson || !r.off) f('a subject set to "not yet" gives nothing');
    const ids = MADE.map(a => a.id); if (d.subjects.some(s => s.lesson && !ids.includes(s.lesson.id))) f('his day gave a lesson that is not approved');
    if (/balance|money|cents|\$/i.test(JSON.stringify(d))) f('his day carries money'); }
  /* a boy on a rung past the approved ones gets nothing, never a fallback */
  { await run('v2bSetLevel', T.token, aid, 'MATH', '/g2-math/add1.html'); const m = (await day()).subjects.find(s => s.key === 'MATH');
    if (m.lesson || !/not|No lesson/.test(m.note || '')) f('past the approved lessons: "' + (m.lesson ? m.lesson.title : m.note) + '" (it must say no lesson is ready, not fall back)');
    else ok('past the approved lessons, Math says "' + m.note + '" and never falls back');
    await run('v2bSetLevel', T.token, aid, 'MATH', PV1); }
  /* a finished lesson moves him up */
  { const wrong = res(await run('v2bFinished', K.token, 'made-up-pv3')); if (!wrong || wrong.moved) f('finishing a lesson that is not his next must not move him');
    const bad = await run('v2bFinished', K.token, 'g3-math-times1-not-approved'); if (!err(bad)) f('finishing a lesson that is not approved must be refused');
    const fin = res(await run('v2bFinished', K.token, 'made-up-pv1')), m = (await day()).subjects.find(s => s.key === 'MATH');
    const card = res(await run('v2bBoy', T.token, aid)), row = card.log.find(x => /^finished/.test(x.why));
    if (!fin || !fin.moved || !m.lesson || m.lesson.id !== 'made-up-pv2' || !row) f('after Place Value 1 he moves up to Place Value 2 (got ' + JSON.stringify({ fin, m, row }) + ')');
    else ok('a finished lesson moves him up: next is ' + m.lesson.title + ' (' + fin.level + '), and the move is recorded'); }
  /* STAFF2: a teacher gives a 2.0 student a lesson; it comes first in the student's day; opening it marks it started, Done marks it done; staff see each step */
  { const g = await run('v2bGive', T.token, aid, 'made-up-pv3'), gr = res(g);
    if (err(g) || !gr || !gr.boy || !gr.boy.work || gr.boy.work[0].state !== 'given' || gr.boy.work[0].by !== 'Made-up Teacher') f('a teacher gives one approved lesson, recorded with who (got ' + (err(g) || JSON.stringify(gr && gr.boy && gr.boy.work)) + ')');
    const again = res(await run('v2bGive', T.token, aid, 'made-up-pv3')); if (!again || !again.same || again.boy.work.length !== 1) f('giving the same open lesson twice must not make a second piece');
    if (!err(await run('v2bGive', T.token, aid, 'g3-math-times1-not-approved'))) f('giving a lesson that is not approved must be refused');
    if (!err(await run('v2bGive', P1.token, aid, 'made-up-pv3'))) f('a parent must not give work');
    if (!err(await run('v2bGive', K.token, aid, 'made-up-pv3'))) f('a student must not give work');
    const d = await day(); if (!d.given || d.given.length !== 1 || d.given[0].lesson.id !== 'made-up-pv3' || d.given[0].lesson.page !== 'g2-math/pv3.html') f('given work comes first in the student\'s day (got ' + JSON.stringify(d.given) + ')');
    const list = res(await run('v2bList', T.token)), row = list.boys.find(b => b.id === aid); if (!row || row.open !== 1 || row.started !== 0) f('the list shows open work (got ' + JSON.stringify(row) + ')');
    const st = res(await run('v2bStarted', K.token, 'made-up-pv3')); let c = res(await run('v2bBoy', T.token, aid));
    if (!st || st.started !== 1 || c.work[0].state !== 'started' || !c.work[0].startedAt) f('opening it marks it started (got ' + JSON.stringify(c.work) + ')');
    if (res(await run('v2bStarted', K.token, 'made-up-pv3')).started !== 0) f('opening it again does not start it twice');
    if (!err(await run('v2bStarted', T.token, 'made-up-pv3'))) f('only the student marks work started');
    const fin = res(await run('v2bFinished', K.token, 'made-up-pv3')); c = res(await run('v2bBoy', T.token, aid));
    if (!fin || fin.given !== 1 || c.work[0].state !== 'done' || !c.work[0].doneAt || c.open !== 0) f('Done marks given work done, even when it is not the ladder\'s next lesson (got ' + JSON.stringify({ fin, w: c.work }) + ')');
    if ((await day()).given.length) f('finished work leaves the student\'s day');
    if (!err(await run('v2bTakeBack', T.token, aid, c.work[0].id))) f('finished work cannot be taken back');
    const g2 = res(await run('v2bGive', T.token, aid, 'made-up-pv4')), wid = g2.boy.work[0].id, tb = await run('v2bTakeBack', T.token, aid, wid);
    if (err(tb) || res(tb).boy.work.some(x => x.id === wid) || (await day()).given.length) f('a teacher takes back unfinished work (got ' + (err(tb) || JSON.stringify(res(tb).boy.work)) + ')');
    const wr = res(await run('v2bRows_', 'V2_Work')); if (!wr || wr.length !== 2 || String(wr[1][11]).toUpperCase() !== 'FALSE' || wr[1][12] !== 'Made-up Teacher') f('the work record keeps every piece, a taken-back one marked with who (got ' + JSON.stringify(wr) + ')');
    if (/balance|cents|money/i.test(JSON.stringify(c.work))) f('work on the card carries money');
    if (!fails.length) ok('staff give a 2.0 student one approved lesson; it is first in the student\'s day; open = started, Done = done, each with its time; staff see it on the card and the list; take back unfinished work; parents and students cannot give'); }
  /* a teacher adds him to a class later */
  { const cls = res(await run('v2bClasses', T.token)); if (!cls || cls.classes.map(c => c.id).join() !== 'C1') f('a teacher sees only his own classes (got ' + JSON.stringify(cls) + ')');
    const other = await run('v2bAddToClass', T.token, aid, 'C2'); if (!err(other)) f('a teacher must not add a boy to another teacher\'s class');
    const add = await run('v2bAddToClass', T.token, aid, 'C1'), card = res(add) && res(add).boy;
    if (err(add) || !card || card.classes.map(c => c.id).join() !== 'C1') f('a teacher adds him to his class: ' + (err(add) || JSON.stringify(card && card.classes)));
    const pc = await run('v2bAddToClass', P1.token, aid, 'C1'); if (!err(pc)) f('a parent must not add a boy to a class');
    const c1 = res(await run('crRows_', 'MS_Classes')); if (!c1 || String(c1[0][5]) !== '["TESTV1"]') f('the 1.0 class row must not change (got ' + JSON.stringify(c1 && c1[0]) + ')');
    if (!fails.length) ok('a teacher adds him to one of his own classes; another teacher\'s class and parents are refused; 1.0\'s class row is unchanged'); }
  /* no money */
  { const g = res(await run('gcStart', K.token, aid, 'yard')); if (g && g.ok && !/^look/.test(g.id || '')) f('a 2.0 boy\'s game round must pay nothing (got ' + JSON.stringify(g) + ')');
    const card = res(await run('v2bBoy', T.token, aid)); if (/balance|cents|money/i.test(JSON.stringify(card))) f('his card carries money');
    else ok('no money: his game rounds are look-only and nothing on his card is money'); }
  return { fails, oks };
};
