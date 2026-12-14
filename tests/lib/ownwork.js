/* A TEACHER'S OWN LESSONS AND WORKSHEETS, GIVEN LIKE THE SCHOOL'S LESSONS (HoS 2026-12-14, the 2.0 Give Work and Start class rooms).
   On the real server code with MADE-UP boys and staff only:
   - Give Work (libApply assign) takes his own lesson (TCH.*) and his worksheet (SHEET.*), and Take it back works.
   - The boy it was given to can open them (crPickLesson, ycSheetOpen); a boy it was not given to cannot.
   - Start class (crStartClass) takes a worksheet, and the locked boy's list names it (tmMine names). Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');
module.exports = function () {
  const fails = [], oks = [], BOOK = 'SELFTEST_OWN1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store }); const call = (fn, ...a) => rt.call(fn, a);
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks };
  const TABLES = JSON.parse(vm.runInContext('JSON.stringify(TABLES)', rt.ctx)), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  call('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TEST-OW01', 'Made-up Boy A', '7611', 'grade 4'], ['TEST-OW02', 'Made-up Boy B', '7612', 'grade 4']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'owsalt' + i; row[6] = H('owsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  boys.forEach(b => bk.tabs.MS_State.rows.push([b[0], JSON.stringify({ id: b[0], skills: {} }), new Date(), 1]));
  vm.runInContext("CacheService.getScriptCache().put('ms_tok_ow-t1', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'OWT1',name:'Made-up Teacher',role:'teacher'}}), 6000)", rt.ctx);
  vm.runInContext('ycNow_=function(){return ' + Date.UTC(2026, 10, 30, 17, 0) + ';}', rt.ctx);   /* Monday noon: no afternoon schedule */
  const T = 'ow-t1', A = 'TEST-OW01', Bo = 'TEST-OW02';
  const err = f => { try { f(); return ''; } catch (e) { return String(e.message || e); } };
  const ok = (c, msg) => { (c ? oks : fails).push('own lessons and worksheets: ' + msg); return c; };
  try {
    const kid = {}; boys.forEach(b => { const s = call('msSignInFast', b[2]); kid[b[0]] = s && s.ok ? s.token : null; });
    if (!ok(kid[A] && kid[Bo], 'made-up boys sign in')) return { fails, oks };
    const L = call('crSaveLesson', T, { title: 'Made-up review', intro: 'Think.', qs: [{ q: 'Is 7 prime?', right: 'Yes', wrong: ['No'], how: 'Only 1 and 7 go into it.' }] })[0];
    const S = call('ycSheetNew', T, { title: 'Made-up worksheet', kind: 'text', lines: ['Spell: friend', 'Spell: because'] });
    const tch = 'TCH.' + L.id, sht = S.skill;
    const g = call('libApply', T, { action: 'assign', boys: [A], cards: [tch, sht], due: '2026-12-01' });
    ok(g && g.ok && g.undo, 'Give Work gives his own lesson and his worksheet (' + (g && g.msg) + ')');
    const body = call('crPickLesson', kid[A], tch);
    ok(body && body.qs && body.qs.length === 1, 'the boy it was given to opens the lesson with its questions');
    ok(/not on your list/.test(err(() => call('crPickLesson', kid[Bo], tch))), 'a boy it was not given to cannot open the lesson');
    ok(!err(() => call('ycSheetOpen', kid[A], S.id)), 'the boy it was given to opens the worksheet');
    ok(/not open/.test(err(() => call('ycSheetOpen', kid[Bo], S.id))), 'a boy it was not given to cannot open the worksheet');
    call('libApply', T, g.undo);
    ok(/not on your list/.test(err(() => call('crPickLesson', kid[A], tch))), 'after Take it back he cannot open it');
    const C = call('crSaveClass', T, { name: 'Made-up class', subject: 'Math', sids: [A, Bo] })[0];
    const run = call('crStartClass', T, C.id, [sht, tch], 30);
    ok(run && run.some(r => (r.skills || []).indexOf(sht) >= 0), 'Start class takes a worksheet');
    const m = call('tmMine', kid[Bo]);
    ok(m && m.names && m.names[sht] === 'Made-up worksheet', 'the locked boy\'s list names the worksheet');
    ok(!err(() => call('crPickLesson', kid[Bo], tch)), 'a boy in the running class opens the teacher\'s own lesson');
  } catch (e) { fails.push('own lessons and worksheets crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  return { fails, oks };
};
