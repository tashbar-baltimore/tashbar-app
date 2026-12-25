/* REV-FIX-SLICE-GAPS probe (reviewer's own, not committed): made-up test boys around the second rung of g5-math/div6b. Run from the candidate worktree. */
const fs = require('fs'), path = require('path'), vm = require('vm'), ROOT = process.cwd(), R = path.join(ROOT, 'server') + '/';
const { fake } = require(R + 'fakefs.js'), { FsServer } = require(R + 'fsstore.js'), { createRuntime } = require(R + 'runtime.js');
(async () => {
  const probe = createRuntime({ store: { books: {}, props: {} } }), ev = x => vm.runInContext(x, probe.ctx), H = (s, c) => ev('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')');
  const LADDER = JSON.parse(ev('JSON.stringify(V2_LADDER)')), CAND = JSON.parse(ev('JSON.stringify(V2_CANDIDATE)'));
  const S = LADDER.find(s => s.key === 'MATH'), i2 = S.rungs.findIndex(r => r.k === '/g5-math/div6b.html#2'), i1 = S.rungs.findIndex(r => r.k === '/g5-math/div6b.html');
  console.log('rungs: div6b first at', i1, 'G' + (S.rungs[i1] || {}).g, '; #2 at', i2, 'G' + S.rungs[i2].g);
  const ready = k => CAND.filter(L => L.subject === 'MATH' && L.rung === k).map(L => L.id);
  for (let j = i2 - 3; j <= i2 + 2; j++) console.log('  rung', j, S.rungs[j].k, 'G' + S.rungs[j].g, ready(S.rungs[j].k).join(',') || '(no ready lesson)');
  for (const grades of ['5,6,7', '']) {
    const db = fake(0), MAIN = 'SELFTEST_900572', props = { SCHOOL_STAGING_DATABASE_ID: MAIN, V2B_TEST_APPROVED: '[]', V2B_TEST_GRADES: grades };
    const srv = new FsServer(db, { ns: MAIN, props, preload: true });
    const seed = async (book, tabs) => { await srv.bookRef(book).set({ tabs: Object.keys(tabs) });
      for (const [n, rows] of Object.entries(tabs)) { const p = /Log/i.test(n) ? 400 : 20; await srv.tabRef(book, n).set({ ver: 1, nRows: rows.length, per: p, shift: 0, incFrom: 1, text: {} });
        for (let c = 0; c * p < rows.length; c++) await srv.tabRef(book, n).collection('chunks').doc('c' + c).set({ rows: JSON.stringify(rows.slice(c * p, (c + 1) * p)) }); } };
    await seed(MAIN, { MS_Roster: [['student_id', 'name', 'math_range', 'read_range', 'writ_range', 'code_salt', 'code_hash', 'active', 'note']],
      MS_Staff: [['id', 'name', 'salt', 'hash', 'active', 'role'], ['TT1', 'Made-up Teacher', 's1', H('s1', '4321'), true, 'teacher']],
      MS_Parents: [['parent_id', 'name', 'code_salt', 'code_hash', 'sids', 'school_id', 'active', 'email', 'phone', 'created', 'last_in', 'title']],
      MS_Classes: [['id', 'staff_id', 'staff_name', 'name', 'subject', 'sids', 'created', 'active']], MS_State: [['student_id', 'state_json', 'updated_at', 'version']] });
    const run = async (fn, ...a) => srv.run(fn, a), res = r => r.result, err = r => r.error || '';
    const T = res(await run('msSignInCode', '4321'));
    let code = 6100;
    const boy = async (rungIdx, g) => { code += 7; const lv = { MATH: S.rungs[rungIdx].k, WORDS: 'none', GRAMMAR: 'none', READING: 'none' };
      const up = await run('v2bSignUp', T.token, { first: 'Madeup', lastInitial: 'Q', grade: g, code: String(code), levels: lv }); if (err(up)) throw new Error(err(up));
      props.V2B_TEST_BOYS = (props.V2B_TEST_BOYS ? props.V2B_TEST_BOYS + ',' : '') + (res(up).boy || res(up)).id; return { code: String(code), id: (res(up).boy || res(up)).id }; };
    const walk = async (b, steps) => { const out = []; for (let s = 0; s < steps; s++) { const K = res(await run('msSignInCode', b.code, 'v2')), d = res(await run('v2bMyDay', K.token)), m = d.subjects.find(x => x.key === 'MATH');
        if (!m.lesson) { out.push('none(' + m.note + ')'); break; } const f = res(await run('v2bFinished', K.token, m.lesson.id)); out.push(m.lesson.id + (f.moved ? '>' + f.level : ' NOT MOVED')); } return out; };
    console.log('\nV2B_TEST_GRADES=' + JSON.stringify(grades));
    console.log(' A: G5 boy AT #2 rung:', (await walk(await boy(i2, 5), 2)).join(' | '));
    console.log(' B: G5 boy 2 rungs before #2:', (await walk(await boy(i2 - 2, 5), 4)).join(' | '));
    if (i1 >= 0) console.log(' C: G' + S.rungs[i1].g + ' boy AT the first div6b rung:', (await walk(await boy(i1, Number(S.rungs[i1].g)), 2)).join(' | '));
    if (i1 >= 0 && !grades) { const b = await boy(i1, 4); const w1 = await walk(b, 1); const sl = await run('v2bSetLevel', T.token, b.id, 'MATH', S.rungs[i2 - 1].k);
      console.log(' D: G4 boy passes div6b on its G4 rung (' + w1.join('') + '), teacher sets him to ' + S.rungs[i2 - 1].k + (err(sl) ? ' ERR ' + err(sl) : '') + ':', (await walk(b, 2)).join(' | ')); }
    const G = res(await run('v2bGiveSetup', T.token)); const ids = (G.lessons || []).map(x => x.id); console.log(' Give Work: rows', ids.length, 'unique', new Set(ids).size, 'div6b rows', ids.filter(x => x === 'g5-math-div6b').length);
  }
})().catch(e => { console.log('ERR', e.stack.slice(0, 500)); process.exit(1); });
