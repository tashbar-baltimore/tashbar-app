/* TWO-WAY PARENT MESSAGES (HoS 2026-12-14: "Two-way parent messages: yes", the 2.0 Families room).
   On the real server code with MADE-UP people only:
   - a parent's message is marked as from a parent in the teacher's inbox (crInbox);
   - the teacher's answer (crReply) goes back to the parent (ppMsgs_), and is NOT sent to the boy as a note;
   - a boy's own message still gets its answer as a note to the boy, as before. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm'), fs = require('fs');
module.exports = function () {
  const fails = [], oks = [], BOOK = 'SELFTEST_PMSG1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store }); const call = (fn, ...a) => rt.call(fn, a);
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks };
  const TABLES = JSON.parse(vm.runInContext('JSON.stringify(TABLES)', rt.ctx)), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  call('msBootstrap');
  const roster = bk.tabs.MS_Roster.rows, row = roster[0].map(() => ''); row[0] = 'TEST-PM01'; row[1] = 'Made-up Boy P'; row[7] = true; row[8] = 'grade 3'; roster.push(row);
  vm.runInContext("CacheService.getScriptCache().put('ms_tok_pm-t1', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'PMT1',name:'Made-up Teacher',role:'teacher'}}), 6000)", rt.ctx);
  const ok = (c, msg) => { (c ? oks : fails).push('two-way parent messages: ' + msg); return c; };
  const ev = s => vm.runInContext(s, rt.ctx);
  try {
    ev("crTab_(CR.MSG).appendRow(['MPAR1', new Date(), 'TEST-PM01', 'Mr. Madeup (parent of Made-up Boy P)', 'PMT1', 'Made-up Teacher', 'How is he doing in math?', '', 'PAR-1'])");
    ev("crTab_(CR.MSG).appendRow(['MBOY1', new Date(), 'TEST-PM01', 'Made-up Boy P', 'PMT1', 'Made-up Teacher', 'Can I do more fractions?', ''])");
    const inbox = call('crInbox', 'pm-t1'), pm = inbox.find(m => m.id === 'MPAR1'), bm = inbox.find(m => m.id === 'MBOY1');
    ok(pm && pm.parent === true, 'the parent message is marked as from a parent');
    ok(bm && bm.parent === false, 'the boy message is not marked as from a parent');
    const notes0 = ev("sgdNotes_().filter(function(n){return n.sid==='TEST-PM01'&&n.kind==='reply';}).length");
    const r1 = call('crReply', 'pm-t1', 'MPAR1', 'He is doing very well.');
    ok(r1 && r1.ok, 'the teacher answers the parent');
    ok(ev("sgdNotes_().filter(function(n){return n.sid==='TEST-PM01'&&n.kind==='reply';}).length") === notes0, 'the answer to a parent is not sent to the boy');
    const mine = JSON.parse(ev("JSON.stringify(ppMsgs_({id:'PAR-1'}))"));
    ok(mine.length === 1 && mine[0].reply && mine[0].reply.text === 'He is doing very well.', 'the parent sees the teacher’s answer under his message');
    ok(JSON.parse(ev("JSON.stringify(ppMsgs_({id:'PAR-2'}))")).length === 0, 'another parent sees none of it');
    call('crReply', 'pm-t1', 'MBOY1', 'Yes, try the next lesson.');
    ok(ev("sgdNotes_().filter(function(n){return n.sid==='TEST-PM01'&&n.kind==='reply';}).length") === notes0 + 1, 'the answer to a boy still goes to the boy');
    ok(/t\.name, text, '', p\.id\]/.test(fs.readFileSync(require('path').join(__dirname, '..', '..', 'src', 'Access.js'), 'utf8')), 'a parent’s new message is saved with his parent id');
  } catch (e) { fails.push('two-way parent messages: crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  return { fails, oks };
};
