/* REPORT CARDS (src/ReportCard.js, HoS 2026-12-01) on the real server code (server/runtime.js), MADE-UP boys only.
   Proves: the score is the average of WEEKLY scores (a few strong days at the end cannot lift a whole period); a subject with too little
   data says so instead of a mark; the period is honoured (answers outside it do not count); the basis is reported; a boy can't open it. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');
module.exports = function reportCard() {
  const fails = [], BOOK = 'SELFTEST_RC1', store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store }); const call = (fn, ...a) => rt.call(fn, a);
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e) };
  const TABLES = JSON.parse(vm.runInContext('JSON.stringify(TABLES)', rt.ctx)), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  call('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const roster = bk.tabs.MS_Roster.rows, row = roster[0].map(() => ''); row[0] = 'TESTRC01'; row[1] = 'Made-up Boy R'; row[5] = 'rcs'; row[6] = H('rcs', '7411'); row[7] = true; row[8] = 'grade 4'; roster.push(row);
  bk.tabs.MS_State.rows.push(['TESTRC01', JSON.stringify({ id: 'TESTRC01', skills: {} }), new Date(), 1]);
  vm.runInContext("CacheService.getScriptCache().put('ms_tok_rc-staff', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'RCT',name:'Made-up Rebbe',role:'head'}}), 600)", rt.ctx);
  /* 10 weeks of Math at about 60% (10 answers a week), then a perfect last 3 days with 60 answers; Reading only 1 week */
  const ev = bk.tabs.MS_Evidence.rows, day = 864e5, end = new Date('2026-11-26T15:00:00Z').getTime();
  for (let w = 10; w >= 1; w--) for (let i = 0; i < 10; i++) ev.push([new Date(end - w * 7 * day + i * 3600e3), 'TESTRC01', 'MATH.OPS.L04.02', i < 2 ? 'check' : 'practice', 'q' + i, i < 6 ? 1 : 0, i < 6 ? 1 : 0, 1, 0, 8]);
  for (let i = 0; i < 60; i++) ev.push([new Date(end - (i % 3) * day + i * 60e3), 'TESTRC01', 'MATH.OPS.L04.02', 'practice', 'z' + i, 1, 1, 1, 0, 6]);
  for (let i = 0; i < 8; i++) ev.push([new Date(end - 2 * day + i * 60e3), 'TESTRC01', 'READ.COMP.L05.01', 'practice', 'r' + i, 1, 1, 1, 0, 9]);
  ev.push([new Date('2025-01-05T15:00:00Z'), 'TESTRC01', 'MATH.OPS.L04.02', 'practice', 'old', 1, 1, 1, 0, 5]);   /* outside the period */
  let r = null; try { r = call('rcCard', 'rc-staff', 'TESTRC01', '2026-09-01', '2026-11-30'); } catch (e) { return { fails: ['report card: rcCard failed: ' + e.message] }; }
  const m = (r.subjects || []).find(s => s.k === 'MATH'), rd = (r.subjects || []).find(s => s.k === 'READ');
  if (!m) fails.push('report card: no Math row');
  else {
    const raw = Math.round(100 * (60 + 60) / (100 + 60));   /* 75% if every answer counted the same */
    if (!(m.pct >= 62 && m.pct <= 70)) fails.push('report card: the Math score must be the weekly average (about 64%), not the raw ' + raw + '% the last 3 strong days would give (got ' + m.pct + '%)');
    if (m.mark !== 'Developing') fails.push('report card: about 64% over 10+ weeks is "Developing" (got "' + m.mark + '")');
    if (m.answers !== 160) fails.push('report card: answers outside the period must not count (Math answers ' + m.answers + ', expected 160)');
    if (m.checks !== 20 || m.checkPct !== 100) fails.push('report card: check questions are shown on their own (got ' + m.checks + ' at ' + m.checkPct + '%)');
  }
  if (!rd || rd.mark || !rd.early) fails.push('report card: a subject with one week of work says "not enough data" instead of a mark (got ' + JSON.stringify(rd) + ')');
  if (!r.basis || !/average of his weekly scores/.test(r.basis.rule) || r.basis.answers !== 168) fails.push('report card: the basis must give the rule and the answers it rests on (got ' + JSON.stringify(r.basis).slice(0, 160) + ')');
  if (!r.patterns || r.patterns.activeDays < 10 || r.patterns.firstTryPct == null) fails.push('report card: work patterns missing (' + JSON.stringify(r.patterns) + ')');
  const si = call('msSignInFast', '7411'); if (si && si.token) { let blocked = false; try { call('rcCard', si.token, 'TESTRC01', '', ''); } catch (e) { blocked = true; } if (!blocked) fails.push('report card: a boy must not open a report card'); }
  return { fails };
};
