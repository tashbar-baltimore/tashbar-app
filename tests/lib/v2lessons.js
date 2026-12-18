/* THE MONEY FOR 2.0 LESSONS (src/V2Lessons.js; HoS 2026-12-18 first 2.0 launch set) and the 2.0 game calls, on the real server code with
   made-up boys only:
     - only the first launch lessons pay; a first-try right answer in learning or practice pays 10 cents, every 10 in a row $1 more;
       a miss, a hint (not first try), the check and an answer under 0.4 s pay nothing; a miss ends the row;
     - an item pays once: the same sitting saved again, or the lesson done again, pays nothing more for it; at most 40 paid items a lesson;
     - the $25 day cap is shared with the games; a round the server did not open, or answers faster than a boy can read, are refused;
     - a Grade 1 boy is refused (his path is the K-1 games); staff on his page change nothing;
     - 2.0 pages call through the API route, so gcMine, gcStart, gcSave, v2LessonStart and v2LessonSave are on API_ALLOW.
   Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');

function server() {
  const fails = [], oks = [], f = m => fails.push('2.0 lesson money (server): ' + m), BOOK = 'SELFTEST_V2L1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  res('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TESTV2L1', 'Made-up Boy A', '7611', 'grade 2'], ['TESTV2L2', 'Made-up Boy B', '7612', 'grade 1']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'v2lsalt' + i; row[6] = H('v2lsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  vm.runInContext("CacheService.getScriptCache().put('ms_tok_v2l-staff', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'V2T',name:'Made-up Rebbe',role:'head'}}), 600)", rt.ctx);
  const A = res('msSignInFast', '7611'), B = res('msSignInFast', '7612');
  if (!A || !A.token || !B || !B.token) return { fails: fails.concat('2.0 lesson money (server): the made-up boys could not sign in'), oks };
  const SID = 'TESTV2L1', L = 'g2-math/pv1';
  vm.runInContext("gcDay_ = function () { return '2026-12-20'; }", rt.ctx);
  rt.ctx.__v2lNow = Date.parse('2026-12-20T15:00:00Z'); vm.runInContext('gcNow_ = function () { return globalThis.__v2lNow; };', rt.ctx);
  const tick = ms => { rt.ctx.__v2lNow += ms; };
  const cents = () => ev("moneyRowsFor_('" + SID + "')").filter(r => /^gc:/.test(r.key)).reduce((a, r) => a + r.cents, 0);
  const ans = (from, k, o) => Array.from({ length: k }, (_, i) => Object.assign({ n: from + i, ok: true, first: true, phase: 'practice', ms: 2000 }, o || {}));
  const start = (tk, lesson) => { const r = res('v2LessonStart', tk || A.token, SID, lesson || L); return r && r.id; };

  /* the allow list: 2.0 pages reach these only through the API route */
  const allow = ev('API_ALLOW');
  ['gcMine', 'gcStart', 'gcSave', 'v2LessonStart', 'v2LessonSave'].forEach(n => { if (allow.indexOf(n) < 0) f(n + ' must be on API_ALLOW (2.0 calls the API route)'); });
  if (JSON.stringify(ev('Object.keys(V2L.LESSONS).sort()')) !== JSON.stringify(['g2-math/pv1', 'g2-math/pv2', 'g2-math/pv3', 'g2-math/pv4'])) f('only the first launch set pays (HoS 2026-12-18)');

  /* 1. 12 first-try right answers: 12 x 10c + $1 at the 10th = $2.20 */
  let id = start(); tick(60000);
  let r = res('v2LessonSave', A.token, SID, L, { id, answers: ans(0, 12) });
  if (!r || r.cents !== 220 || cents() !== 220) f('12 first-try right answers pay $2.20 (got ' + JSON.stringify(r && (r.cents != null ? r.cents : r)) + ')');
  /* 2. the same sitting saved again pays nothing more */
  tick(30000); r = res('v2LessonSave', A.token, SID, L, { id, answers: ans(0, 12) });
  if (!r || r.cents !== 0 || cents() !== 220) f('the same answers sent again pay nothing (got ' + JSON.stringify(r && r.cents) + ')');
  /* 3. a miss, a second try, the check, a too-fast answer: nothing; the miss ends the row */
  tick(60000);
  const mixed = [{ n: 12, ok: false, first: true, phase: 'practice', ms: 3000 }, { n: 13, ok: true, first: false, phase: 'practice', ms: 3000 },
    { n: 14, ok: true, first: true, phase: 'check', ms: 3000 }, { n: 15, ok: true, first: true, phase: 'learn', ms: 200 }];
  r = res('v2LessonSave', A.token, SID, L, { id, answers: mixed });
  if (!r || r.cents !== 0) f('a miss, a second try, the check and a too-fast answer pay nothing (got ' + JSON.stringify(r && r.cents) + ')');
  tick(60000); r = res('v2LessonSave', A.token, SID, L, { id, answers: ans(16, 8) });
  if (!r || r.cents !== 80) f('after a miss the row starts again: 8 more right pay 80c with no $1 (got ' + JSON.stringify(r && r.cents) + ')');
  /* 4. the lesson done again: items already paid pay nothing */
  const id2 = start(); tick(60000); const before = cents();
  r = res('v2LessonSave', A.token, SID, L, { id: id2, answers: ans(0, 12) });
  if (!r || r.cents !== 0 || cents() !== before) f('the lesson done again pays nothing for items already paid (got ' + JSON.stringify(r && r.cents) + ')');
  /* 5. at most 40 paid items in a lesson */
  const id3 = start(null, 'g2-math/pv2'); tick(10 * 60000);
  r = res('v2LessonSave', A.token, SID, 'g2-math/pv2', { id: id3, answers: ans(0, 60, { ms: 3000 }) });
  if (!r || r.paid.filter(p => p.cents === 10).length !== 40) f('at most 40 paid answers a lesson (got ' + JSON.stringify(r && r.paid && r.paid.length) + ')');
  /* 6. refusals: a made-up round, answers faster than real time, a lesson not on the list, a Grade 1 boy, another boy's lesson */
  const made = res('v2LessonSave', A.token, SID, L, { id: 'madeup1234', answers: ans(30, 2) }); if (!made || made.ok !== false) f('a round the server did not open is refused');
  const id4 = start(null, 'g2-math/pv3'); tick(5000);
  const fast = res('v2LessonSave', A.token, SID, 'g2-math/pv3', { id: id4, answers: ans(0, 10, { ms: 400 }) }); if (!fast || fast.ok !== false || fast.why !== 'time') f('answers faster than a boy can read are refused (got ' + JSON.stringify(fast).slice(0, 100) + ')');
  const id5 = start(null, 'g2-math/pv4'); tick(5000);
  const long = res('v2LessonSave', A.token, SID, 'g2-math/pv4', { id: id5, answers: ans(0, 2, { ms: 60000 }) }); if (!long || long.ok !== false || long.why !== 'time') f('more time than really passed is refused');
  const notListed = res('v2LessonStart', A.token, SID, 'g2-math/add1'); if (!notListed || !notListed.error) f('a lesson not authorized for 2.0 does not pay');
  const k1 = res('v2LessonStart', B.token, 'TESTV2L2', L); if (!k1 || k1.ok !== false || k1.why !== 'k1') f('a Grade 1 boy is refused');
  const other = res('v2LessonStart', A.token, 'TESTV2L2', L); if (!other || !other.error) f('a boy may not start another boy\'s lesson');
  /* 7. staff on his page: nothing saved or paid */
  const sid0 = start(); tick(60000); const b7 = cents();
  const look = res('v2LessonSave', 'v2l-staff', SID, L, { id: sid0, answers: ans(40, 5) }); if (!look || !look.look || cents() !== b7) f('a staff member on his page changes nothing');
  /* 8. the day cap is shared with the games: at $24.95 a 10-cent answer pays 5c */
  const day = '2026-12-20', pre = 'gc:' + SID + ':' + day + ':';
  vm.runInContext("moneyPost_({ sid: '" + SID + "', type: 'earn', cents: " + (2495 - cents()) + ", key: '" + pre + "sky:test:cap', reason: 'test fill' })", rt.ctx);
  const id6 = start(null, 'g2-math/pv3'); tick(60000);
  r = res('v2LessonSave', A.token, SID, 'g2-math/pv3', { id: id6, answers: ans(0, 3) });
  if (!r || r.cents !== 5 || cents() !== 2500) f('the $25 day cap is shared with the games (got ' + JSON.stringify(r && r.cents) + ', day total ' + cents() + ')');
  if (!fails.length) oks.push('2.0 lesson money: only the launch lessons pay; 10c a first-try right, $1 per 10 in a row; once per item; caps, time and refusals hold; the 2.0 calls are on the API route');
  return { fails, oks };
}
module.exports = { server };
