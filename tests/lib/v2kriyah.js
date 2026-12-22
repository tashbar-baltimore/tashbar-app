/* KRIYAH KINGDOM's record for a 2.0 boy (src/V2Kriyah.js; docs/kriah/INTO-2.0.md section 4, step 5), on the real server code with MADE-UP
   people only: a 2.0 boy (kid2) reads his own record (none the first time, with his first name and grade), saves it and reads it back the
   same; a second boy never sees the first one's record; a save over the size cap or not a record is refused and changes nothing; staff
   and a parent only look (nothing saved); no money is paid (V2_Money untouched); 2.0 pages reach it through the API route (API_ALLOW).
   Returns { fails, oks }. */
const path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), R = path.join(ROOT, 'server') + '/';
const { createRuntime } = require(R + 'runtime.js');

module.exports = function v2kriyah() {
  const fails = [], oks = [], f = m => fails.push('2.0 Kriyah record: ' + m), ok = m => oks.push(m), BOOK = 'SELFTEST_V2K1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  res('msBootstrap');
  const put = (tok, o) => vm.runInContext("CacheService.getScriptCache().put('ms_tok_" + tok + "', " + JSON.stringify(JSON.stringify(o)) + ', 600)', rt.ctx);
  put('v2k-staff', { role: 'staff', sid: null, pid: null, staff: null, who: { id: 'V2KT', name: 'Made-up Rebbe', role: 'head' } });
  put('v2k-parent', { role: 'parent', sid: null, pid: 'P-made-up', staff: null, who: { id: 'P-made-up', name: 'Made-up Parent', role: 'parent' } });

  if (ev('API_ALLOW').indexOf('v2kriyahState') < 0) f('v2kriyahState must be on API_ALLOW (the 2.0 page calls the API route)'); else ok('v2kriyahState is on API_ALLOW');

  const lv = {}; vm.runInContext('V2_LADDER', rt.ctx).forEach(S => { lv[S.key] = 'none'; });
  const boy = (first, grade, code) => { const up = res('v2bSignUp', 'v2k-staff', { first, lastInitial: 'K', grade, code, levels: lv });
    if (!up || !up.ok) { f('a made-up 2.0 boy could not be signed up: ' + JSON.stringify(up)); return null; }
    const K = res('msSignInCode', code, 'v2'); if (!K || K.role !== 'kid2') { f('the made-up 2.0 boy could not sign in: ' + JSON.stringify(K)); return null; } return K; };
  const A = boy('Madeup', 0, '6152'), B = boy('Otherboy', 1, '6153'); if (!A || !B) return { fails, oks };
  const money0 = JSON.stringify(ev("(msBook_().getSheetByName('V2_Money') ? msBook_().getSheetByName('V2_Money').getLastRow() : 0)"));

  let r = res('v2kriyahState', A.token);
  if (!r.ok || r.state !== null || !r.boy || r.boy.id !== A.sid || r.boy.name !== 'Madeup' || r.boy.grade !== 'K') f('first open: ' + JSON.stringify(r));
  else ok('first open: no record yet, with his first name and grade K');
  const S = { course: { at: 3 }, items: { 'L:א': { g: 4, y: 1, r: 0, h: '1,1800,,20444,read;0,3100,,20445,read' } }, withToday: { day: 20444, who: 'My rebbe' }, grade: 'K', sys: { r: { _j: '[[1,2]]' } } };
  r = res('v2kriyahState', A.token, S);
  if (!r.ok || !r.saved) f('save: ' + JSON.stringify(r));
  else { const back = res('v2kriyahState', A.token); if (JSON.stringify(back.state) !== JSON.stringify(S)) f('read back differs: ' + JSON.stringify(back.state)); else ok('his record saves and comes back exactly as sent'); }
  S.course.at = 4; res('v2kriyahState', A.token, S);
  { const n = ev("msBook_().getSheetByName('V2_Kriyah').getLastRow()"), back = res('v2kriyahState', A.token);
    if (n !== 2 || back.state.course.at !== 4) f('a second save must replace his one row (rows ' + n + ', at ' + back.state.course.at + ')'); else ok('a second save replaces his one row'); }
  r = res('v2kriyahState', B.token);
  if (!r.ok || r.state !== null || r.boy.grade !== '1') f('another boy must never see the first boy\'s record: ' + JSON.stringify(r)); else ok('another boy (grade 1) sees only his own (none yet)');
  r = res('v2kriyahState', A.token, { big: 'x'.repeat(50000) });
  if (!r.error) f('a record over the size cap must be refused'); else if (res('v2kriyahState', A.token).state.course.at !== 4) f('a refused save changed his record'); else ok('a record over the cap is refused and nothing changes');
  if (!res('v2kriyahState', A.token, [1, 2]).error) f('a list is not a record: refused'); else ok('a list instead of a record is refused');
  for (const t of ['v2k-staff', 'v2k-parent']) { r = res('v2kriyahState', t, S); if (!r.ok || !r.look || r.saved) f(t + ' must only look: ' + JSON.stringify(r)); }
  if (!fails.length) ok('staff and a parent only look: nothing is saved');
  if (!res('v2kriyahState', 'no-such-token').error) f('no sign-in: refused'); else ok('no sign-in: refused');
  if (JSON.stringify(ev("(msBook_().getSheetByName('V2_Money') ? msBook_().getSheetByName('V2_Money').getLastRow() : 0)")) !== money0) f('saving a Kriyah record must pay nothing'); else ok('no money is paid by saving a record');
  return { fails, oks };
};
