/* THE GRADE 5-7 READY-LESSON SLICE (COORD 2026-12-25; Meir via Dot 12:01 ET: "prepare separate grade5-7 ready-lesson release slice with
   initial/mid/late rung synthetic tests, exact scope/rollback"). On the real server code (Firebase engine, stand-in Firestore), MADE-UP people only.
   The slice = the candidate's ready lessons (V2_CANDIDATE) on Grade 5, 6 and 7 rungs; nothing else is given (this test's approved list is empty).
   For every ladder (Math, Word study, Grammar, Reading) and grade 5-7 it has, three made-up test boys start at its FIRST, MIDDLE and LAST rung:
     - his day gives him a lesson on that ladder at or after his own rung and in his own grade (never a lower grade, never another subject),
       or, where no ready lesson is left in his grade, an honest "No lesson is ready" (listed: a gap, a fail for the slice);
     - the lesson page is in v2/app and its game (when it names one) is a 2.0 game page;
     - the server takes his work: v2LessonStart opens a sitting for that lesson, v2LessonSave receives an answer (the receipt);
     - finishing it moves him up (v2bFinished): his next day gives the next ready lesson, saved on the server (a fresh sign-in sees it).
   It also reports, per grade ladder, the rungs with no ready lesson (a boy put there is moved past them to the next ready one).
   Run twice: money 'off' (the default, as live: received and saved, paid nothing, start says nopay) and 'on' (test-only money: paid).
   Returns { fails, oks, gaps }. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), R = path.join(ROOT, 'server') + '/', APP = path.join(ROOT, 'v2', 'app');
const { fake } = require(R + 'fakefs.js'), { FsServer } = require(R + 'fsstore.js'), { createRuntime } = require(R + 'runtime.js');

module.exports = async function v2slice57(grades, money) {
  grades = grades || [5, 6, 7]; money = money === 'on' ? 'on' : 'off';   /* off = the default (no money, as live); on = test-only money (V2B_TEST_MONEY) */
  const fails = [], oks = [], gaps = [], f = m => fails.push('2.0 G5-7 slice: ' + m), ok = m => oks.push(m);
  const probe = createRuntime({ store: { books: {}, props: {} } }), ev = x => vm.runInContext(x, probe.ctx), H = (s, c) => ev('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')');
  const LADDER = JSON.parse(ev('JSON.stringify(V2_LADDER)')), CAND = JSON.parse(ev('JSON.stringify(typeof V2_CANDIDATE === "undefined" ? [] : V2_CANDIDATE)'));
  const gOf = {}; LADDER.forEach(S => S.rungs.forEach(r => { gOf[S.key + ' ' + r.k] = r.g; }));
  const SLICE = CAND.filter(L => grades.includes(Number(gOf[L.subject + ' ' + L.rung])));
  if (!SLICE.length) { f('no candidate lesson sits on a Grade ' + grades.join('/') + ' rung'); return { fails, oks, gaps }; }

  /* the plan: per ladder and grade, the first, middle and last rung */
  const plan = [];
  LADDER.forEach(S => grades.forEach(g => {
    const rs = S.rungs.map((r, i) => ({ r, i })).filter(x => Number(x.r.g) === g); if (!rs.length) return;
    const ready = rs.map(x => SLICE.some(L => L.subject === S.key && L.rung === x.r.k));
    const miss = rs.filter((x, j) => !ready[j]).map(x => x.r.k);
    if (miss.length) gaps.push(S.key + ' G' + g + ': ' + miss.length + ' of ' + rs.length + ' rungs with no ready lesson: ' + miss.join(' '));
    [['first', 0], ['middle', Math.floor((rs.length - 1) / 2)], ['last', rs.length - 1]].forEach(([at, j]) => plan.push({ S, g, at, rung: rs[j].r.k, idx: rs[j].i }));
  }));

  const db = fake(0), MAIN = 'SELFTEST_900571', boys = plan.map((p, n) => 'V2B' + String(9000 + n));
  const props = { SCHOOL_STAGING_DATABASE_ID: MAIN, V2B_TEST_APPROVED: '[]', V2B_TEST_GRADES: grades.join(',') }; if (money === 'on') props.V2B_TEST_MONEY = 'on';   /* the real V2_CANDIDATE, cut to the slice by the server's own switch */
  const srv = new FsServer(db, { ns: MAIN, props, preload: true });
  const seed = async (book, tabs) => { await srv.bookRef(book).set({ tabs: Object.keys(tabs) });
    for (const [n, rows] of Object.entries(tabs)) { const p = /Log/i.test(n) ? 400 : 20; await srv.tabRef(book, n).set({ ver: 1, nRows: rows.length, per: p, shift: 0, incFrom: 1, text: {} });
      for (let c = 0; c * p < rows.length; c++) await srv.tabRef(book, n).collection('chunks').doc('c' + c).set({ rows: JSON.stringify(rows.slice(c * p, (c + 1) * p)) }); } };
  await seed(MAIN, {
    MS_Roster: [['student_id', 'name', 'math_range', 'read_range', 'writ_range', 'code_salt', 'code_hash', 'active', 'note']],
    MS_Staff: [['id', 'name', 'salt', 'hash', 'active', 'role'], ['TT1', 'Made-up Teacher', 's1', H('s1', '4321'), true, 'teacher']],
    MS_Parents: [['parent_id', 'name', 'code_salt', 'code_hash', 'sids', 'school_id', 'active', 'email', 'phone', 'created', 'last_in', 'title']],
    MS_Classes: [['id', 'staff_id', 'staff_name', 'name', 'subject', 'sids', 'created', 'active']],
    MS_State: [['student_id', 'state_json', 'updated_at', 'version']] });
  const run = async (fn, ...a) => srv.run(fn, a), res = r => r.result, err = r => r.error || '';
  const T = res(await run('msSignInCode', '4321'));
  if (!T || !T.ok) { f('the made-up teacher could not sign in'); return { fails, oks, gaps }; }

  const gameOk = id => !id || fs.existsSync(path.join(APP, 'games', id, 'index.html')) || fs.existsSync(path.join(APP, id, 'index.html'));
  let n = 0, received = 0, moved = 0, saved = 0;
  for (const p of plan) {
    const code = String(5000 + 37 * n + 11).slice(-4), lv = { MATH: 'none', WORDS: 'none', GRAMMAR: 'none', READING: 'none' }; lv[p.S.key] = p.rung; n++;
    const tag = p.S.key + ' G' + p.g + ' ' + p.at + ' (' + p.rung + ')';
    const up = await run('v2bSignUp', T.token, { first: 'Madeup', lastInitial: String.fromCharCode(65 + (n % 26)), grade: p.g, code, levels: lv });
    if (err(up)) { f(tag + ': sign-up refused: ' + err(up)); continue; }
    const id = (res(up).boy || res(up)).id; props.V2B_TEST_BOYS = (props.V2B_TEST_BOYS ? props.V2B_TEST_BOYS + ',' : '') + id;
    const K = res(await run('msSignInCode', code, 'v2')); if (!K || !K.token) { f(tag + ': the made-up boy could not sign in'); continue; }
    const day = res(await run('v2bMyDay', K.token)), sub = day && day.subjects.find(s => s.key === p.S.key);
    if (!sub || !sub.lesson) { f(tag + ': his day gives no lesson (' + (sub && sub.note) + ')'); continue; }
    const L = SLICE.find(x => x.id === sub.lesson.id), li = L ? p.S.rungs.findIndex(r => r.k === L.rung) : -1;
    if (!L) { f(tag + ': his day gives ' + sub.lesson.id + ', which is not in the slice'); continue; }
    if (li < p.idx || Number(p.S.rungs[li].g) !== p.g) { f(tag + ': his day gives ' + L.id + ', not at or after his rung in Grade ' + p.g); continue; }
    if (!fs.existsSync(path.join(APP, L.page))) f(tag + ': lesson page v2/app/' + L.page + ' is missing');
    if (!gameOk(L.game)) f(tag + ': its game ' + L.game + ' has no 2.0 page');
    if (day.subjects.some(s => s.key !== p.S.key && s.lesson)) f(tag + ': another subject gave a lesson although it is off');
    /* the receipt: the server opens his sitting and takes an answer */
    const st = res(await run('v2LessonStart', K.token, id, L.page)), es = err(await run('v2LessonStart', K.token, id, L.page));
    if (!st || !st.ok || es) f(tag + ': the server did not open his sitting for ' + L.page + ' (' + (es || JSON.stringify(st)) + ')');
    else {
      await new Promise(ok => setTimeout(ok, 1700));
      const sv = await run('v2LessonSave', K.token, id, L.page, { id: st.id, answers: [{ n: 0, ok: true, first: true, phase: 'practice', ms: 1600 }] });
      if (err(sv) || !res(sv).ok) f(tag + ': the server did not take his answer (' + (err(sv) || JSON.stringify(res(sv))) + ')'); else received++;
      const bal = (res(sv) || {}).balance;
      if (money === 'off' && (!st.nopay || bal !== 0)) f(tag + ': money off, but the start did not say nopay or he was paid (' + JSON.stringify({ nopay: st.nopay, balance: bal }) + ')');
      if (money === 'on' && (st.nopay || !(bal > 0))) f(tag + ': test money on, but he was not paid (' + JSON.stringify({ nopay: st.nopay, balance: bal }) + ')');
    }
    /* saved progress: finishing moves him up, and a fresh sign-in sees the next lesson */
    const fin = res(await run('v2bFinished', K.token, L.id));
    if (!fin || !fin.ok || !fin.moved) { f(tag + ': finishing ' + L.id + ' did not move him up (' + JSON.stringify(fin) + ')'); continue; }
    moved++;
    const K2 = res(await run('msSignInCode', code, 'v2')), day2 = res(await run('v2bMyDay', K2.token)), sub2 = day2.subjects.find(s => s.key === p.S.key);
    if (sub2.lesson && sub2.lesson.id === L.id) f(tag + ': after finishing, his next day gives ' + L.id + ' again');
    else if (sub2.lesson) { const n2 = p.S.rungs.findIndex(r => r.k === (SLICE.find(x => x.id === sub2.lesson.id) || {}).rung); if (n2 <= li) f(tag + ': his next lesson ' + sub2.lesson.id + ' is not after ' + L.id); else saved++; }
    else if (p.at === 'last') saved++;   /* the last rung: nothing after it in his grade is right */
    else f(tag + ': after ' + L.id + ' his day gives nothing more in Grade ' + p.g + ' (' + sub2.note + ')');
  }
  /* the switch cuts: a test boy on a Grade 4 Math rung that has a candidate lesson gets nothing (only the slice's grades are given) */
  { const S = LADDER.find(x => x.key === 'MATH'), r4 = S.rungs.find(r => Number(r.g) === 4 && CAND.some(L => L.subject === 'MATH' && L.rung === r.k));
    if (r4) { const lv = { MATH: r4.k, WORDS: 'none', GRAMMAR: 'none', READING: 'none' };
      const up = await run('v2bSignUp', T.token, { first: 'Madeup', lastInitial: 'Z', grade: 4, code: '7193', levels: lv });
      if (err(up)) f('Grade 4 control boy: sign-up refused: ' + err(up));
      else { props.V2B_TEST_BOYS += ',' + (res(up).boy || res(up)).id; const K = res(await run('msSignInCode', '7193', 'v2')), d = res(await run('v2bMyDay', K.token)), m = d.subjects.find(s => s.key === 'MATH');
        if (m.lesson) f('the slice switch did not cut: a Grade 4 test boy on ' + r4.k + ' was given ' + m.lesson.id); else ok('the slice switch cuts: a Grade 4 test boy on ' + r4.k + ' is given nothing'); } } }
  ok('money ' + money + ': Grade ' + grades.join('/') + ' slice: ' + SLICE.length + ' ready lessons; ' + plan.length + ' made-up boys at the first, middle and last rung of every ladder: ' + received + ' receipts, ' + moved + ' moved up, ' + saved + ' saw the next lesson after a fresh sign-in');
  return { fails, oks, gaps };
};

if (require.main === module) module.exports(process.env.SLICE ? process.env.SLICE.split(',').map(Number) : undefined, process.env.MONEY).then(r => {
  console.log(r.oks.map(x => 'ok   ' + x).concat(r.gaps.map(x => 'GAP  ' + x), r.fails.map(x => 'FAIL ' + x)).join('\n') + '\nFAILS ' + r.fails.length); process.exit(r.fails.length ? 1 : 0); });
