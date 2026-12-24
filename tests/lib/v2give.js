/* GIVE WORK GIVES 2.0 LESSONS (HoS 2026-12-18: "you can open any pull request you want"; docs/world-home/LESSON-PLAYER.md "Waiting on 1.0").
   On the real server code with MADE-UP boys and staff only:
   - libApply assign takes an approved 2.0 lesson as V2.<id> with its title from 2.0's list, and Take it back works;
   - the boy it was given to sees it in sgMyDesk (2.0's My Learning reads it there);
   - a bad V2 id is refused, and a title can carry no markup;
   - 1.0 screens leave V2 picks out (they open only in 2.0). Returns { fails, oks }. */
const P = require('path'), fs = require('fs'), R = P.join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');
module.exports = function () {
  const fails = [], oks = [], BOOK = 'SELFTEST_V2G1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store }); const call = (fn, ...a) => rt.call(fn, a);
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks };
  const TABLES = JSON.parse(vm.runInContext('JSON.stringify(TABLES)', rt.ctx)), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  call('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TEST-VG01', 'Made-up Boy A', '7621', 'grade 2'], ['TEST-VG02', 'Made-up Boy B', '7622', 'grade 2']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'vgsalt' + i; row[6] = H('vgsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  boys.forEach(b => bk.tabs.MS_State.rows.push([b[0], JSON.stringify({ id: b[0], skills: {} }), new Date(), 1]));
  vm.runInContext("CacheService.getScriptCache().put('ms_tok_vg-t1', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'VGT1',name:'Made-up Teacher',role:'teacher'}}), 6000)", rt.ctx);
  const T = 'vg-t1', A = 'TEST-VG01', Bo = 'TEST-VG02';
  const err = f => { try { f(); return ''; } catch (e) { return String(e.message || e); } };
  const ok = (c, msg) => { (c ? oks : fails).push('2.0 lessons in Give Work: ' + msg); return c; };
  try {
    const kid = {}; boys.forEach(b => { const s = call('msSignInFast', b[2]); kid[b[0]] = s && s.ok ? s.token : null; });
    if (!ok(kid[A] && kid[Bo], 'made-up boys sign in')) return { fails, oks };
    const id = 'V2.g2-math-add1';
    const g = call('libApply', T, { action: 'assign', boys: [A], cards: [id], due: '2026-12-21', need: 'core', names: { [id]: 'One Van <b>' } });
    ok(g && g.ok && g.undo && /One Van/.test(g.msg) && !/</.test(g.msg), 'Give Work gives a 2.0 lesson by its title (' + (g && g.msg) + ')');
    const d = call('sgMyDesk', kid[A]), p = d && (d.picks || []).find(x => x.id === id);
    ok(p && p.name === 'One Van', 'the boy it was given to has it in his desk, with its title');
    ok(!((call('sgMyDesk', kid[Bo]) || {}).picks || []).some(x => x.id === id), 'a boy it was not given to does not have it');
    const g2 = call('libApply', T, { action: 'assign', boys: [Bo], cards: ['V2.k-kriyah-u1'] });
    ok(g2 && g2.ok && /k kriyah u1/.test(g2.msg), 'with no title sent, the id is the name');
    ['V2.', 'V2.Bad_ID', 'V2.<x>', 'V2.' + 'a'.repeat(61), 'V3.g2-math-add1'].forEach(bad => ok(/not in the app yet/.test(err(() => call('libApply', T, { action: 'assign', boys: [A], cards: [bad] }))), 'refuses the id ' + bad.slice(0, 12)));
    call('libApply', T, g.undo);
    ok(!((call('sgMyDesk', kid[A]) || {}).picks || []).some(x => x.id === id), 'Take it back takes it out of his desk');
    const sw = fs.readFileSync(P.join(__dirname, '..', '..', 'src', 'ShWork.html'), 'utf8');
    ok(/r\.picks=r\.picks\.filter\(p=>!\/\^V2\\\./.test(sw), '1.0 screens leave 2.0 lessons out of "From my rebbe"');
  } catch (e) { fails.push('2.0 lessons in Give Work crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  return { fails, oks };
};
