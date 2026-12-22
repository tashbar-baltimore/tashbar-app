/* HIS WRITTEN WORK (one-door item 8, 2026-12-03): the old teacher page (MiddleSchoolPage.html) is deleted; a teacher checks what a boy
   wrote on a lesson's check from his page in the staff portal (PortalBoy.html), through msWritingList and msWritingMark (MiddleSchool.js).
   On the Firebase engine with a stand-in Firestore and MADE-UP boys only. Fails if:
     - a teacher does not see the pieces he handed in (a draft is never shown), or a boy can list them;
     - "Approve" does not approve, or anything but Approve is accepted (the boy's home has no Revise screen, so nothing is sent back unseen);
     - marking a piece changes anything else in his saved work. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { fake } = require(R + 'fakefs.js'), { FsServer } = require(R + 'fsstore.js'), { createRuntime } = require(R + 'runtime.js'), vm = require('vm');
module.exports = async function writtenWork() {
  const fails = [], db = fake(0), MAIN = 'SELFTEST_900011', props = { SCHOOL_STAGING_DATABASE_ID: MAIN };
  const srv = new FsServer(db, { ns: MAIN, props, preload: true });
  const probe = createRuntime({ store: { books: {}, props: {} } }), H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', probe.ctx);
  const seed = async (book, tabs) => { await srv.bookRef(book).set({ tabs: Object.keys(tabs) });
    for (const [n, rows] of Object.entries(tabs)) { await srv.tabRef(book, n).set({ ver: 1, nRows: rows.length, per: 50, shift: 0, incFrom: 1, text: {} });
      for (let c = 0; c * 50 < rows.length; c++) await srv.tabRef(book, n).collection('chunks').doc('c' + c).set({ rows: JSON.stringify(rows.slice(c * 50, (c + 1) * 50).map(r => r.map(v => (v instanceof Date ? { $d: v.getTime() } : v)))), v: 1 }); } };
  const BOY = 'TESTWR101', state = { coins: 7, writing: {
    'WRIT.PARA.L05.06': { text: 'My made-up paragraph about the park, with a topic sentence and three details.', status: 'pending', at: 1700000000000 },
    'WRIT.PARA.L05.07': { text: 'A second made-up piece.', status: 'pending', at: 1700000100000 },
    'WRIT.PARA.L05.08': { text: 'Not handed in yet.', status: 'draft', at: 1700000200000 } } };
  await seed(MAIN, { MS_Roster: [['student_id', 'name', 'math_range', 'read_range', 'writ_range', 'code_salt', 'code_hash', 'active', 'note', 'am', 'pm', 'crew'], [BOY, 'Made-up Boy W', '', '', '', 'bs', H('bs', '2468'), true, '', '', '', '']],
    MS_Staff: [['id', 'name', 'salt', 'hash', 'active', 'role', 'am', 'pm'], ['TW1', 'Made-up Teacher', 'ts', H('ts', '8642'), true, 'teacher', '', '']],
    MS_State: [['student_id', 'state_json', 'updated_at', 'version'], [BOY, JSON.stringify(state), new Date(), 1]] });
  const run = async (fn, ...a) => { const r = await srv.run(fn, a); if (r.error) return { error: r.error }; return r.result; };
  const st = await run('msSignInCode', '8642'), kid = await run('msSignInCode', '2468');
  if (!st || !st.token || st.role !== 'staff') return { fails: ['written work: the made-up teacher could not sign in (' + JSON.stringify(st).slice(0, 120) + ')'] };
  const L = await run('msWritingList', st.token, BOY);
  if (!L || !L.ok || (L.pieces || []).length !== 2) fails.push('written work: a teacher must see the 2 handed-in pieces and never a draft (got ' + JSON.stringify(L).slice(0, 160) + ')');
  if (kid && kid.token) { const k = await run('msWritingList', kid.token, BOY); if (!k || !k.error) fails.push('written work: a boy must not be able to list or mark written work'); }
  const back = await run('msWritingMark', st.token, BOY, 'WRIT.PARA.L05.06', 'sendback');
  const ok = await run('msWritingMark', st.token, BOY, 'WRIT.PARA.L05.07', 'approve');
  const draft = await run('msWritingMark', st.token, BOY, 'WRIT.PARA.L05.08', 'approve');
  if (!back || !back.error) fails.push('written work: only Approve may be accepted (the boy has no Revise screen)');
  if (!ok || !ok.ok || ok.status !== 'approved') fails.push('written work: Approve must approve (' + JSON.stringify(ok).slice(0, 120) + ')');
  if (!draft || !draft.error) fails.push('written work: a draft he never handed in must not be marked');
  const L2 = await run('msWritingList', st.token, BOY), P = {}; ((L2 && L2.pieces) || []).forEach(p => { P[p.id] = p; });
  if (!P['WRIT.PARA.L05.06'] || P['WRIT.PARA.L05.06'].status !== 'pending') fails.push('written work: a piece nobody approved must stay Waiting');
  if (!P['WRIT.PARA.L05.07'] || P['WRIT.PARA.L05.07'].status !== 'approved') fails.push('written work: after Approve the piece must show Approved');
  const row = await run('msStateRowOf_', BOY); let me = null; try { me = JSON.parse(row[0][1]); } catch (e) {}
  if (!me || me.coins !== 7 || !me.writing || me.writing['WRIT.PARA.L05.08'].status !== 'draft') fails.push('written work: marking a piece must not change anything else in his saved work');
  return { fails };
};
