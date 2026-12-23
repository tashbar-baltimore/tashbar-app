/* SCHOOL-DAY RUN (LIVE-STAFF + F-LOOP, 2026-12-23): the LIVE-STAFF stand-in school server (../server.js) with two additions for a test that
   crosses days: a clock that can be moved (POST /__clock {days}) and, for the F-LOOP proof only, a seeded lesson pass (POST /__pass).
   Real src/ code on the Firebase engine, a stand-in Firestore, MADE-UP people only. Nothing live is touched.
   Run: node server.js <repo> <built 2.0 site> */
const http = require('http'), fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.argv[2], DIST = process.argv[3], R = path.join(ROOT, 'server') + '/';
let OFF = 0;   /* ms added to the server's clock */
const rtm = require(R + 'runtime.js'), orig = rtm.createRuntime;
rtm.createRuntime = o => { const rt = orig(o); vm.runInContext('(function(off){ gcNow_ = function () { return Date.now() + off; }; gcDay_ = function () { return moneyDay_(new Date(Date.now() + off).toISOString()); }; })(' + OFF + ')', rt.ctx); return rt; };
const { fake } = require(R + 'fakefs.js'), { FsServer } = require(R + 'fsstore.js');
const LOG = [];
/* the approved list: the real one, plus g3-math/times1 with its game The Downhill Run (for the F-LOOP proof: "a boy learns 2 x 5"; times1 is not on LESSONS.json yet) */
const probe = orig({ store: { books: {}, props: {} } }), ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', probe.ctx));
const APPROVED = ev('V2_APPROVED').concat([{ id: 'g3-math-times1', title: 'Times 0, 1, 2, 5 and 10', subject: 'MATH', page: 'g3-math/times1.html', rung: '/g3-math/times1.html', game: 'focus-cart', gameRung: 'MATH.OPS.L04.04', approvedBy: 'Made-up (school-day test only)', approvedAt: '2026-12-23' }]);
(async () => {
  const db = fake(0), MAIN = 'SELFTEST_777001', props = { SCHOOL_STAGING_DATABASE_ID: MAIN, V2B_TEST_APPROVED: JSON.stringify(APPROVED) }, srv = new FsServer(db, { ns: MAIN, props, preload: true });
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', probe.ctx);
  const seed = async (book, tabs) => { await srv.bookRef(book).set({ tabs: Object.keys(tabs) });
    for (const [n, rows] of Object.entries(tabs)) { const p = /Log/i.test(n) ? 400 : 20; await srv.tabRef(book, n).set({ ver: 1, nRows: rows.length, per: p, shift: 0, incFrom: 1, text: {} });
      for (let c = 0; c * p < rows.length; c++) await srv.tabRef(book, n).collection('chunks').doc('c' + c).set({ rows: JSON.stringify(rows.slice(c * p, (c + 1) * p)) }); } };
  await seed(MAIN, {
    MS_Roster: [['student_id', 'name', 'math_range', 'read_range', 'writ_range', 'code_salt', 'code_hash', 'active', 'note']],
    MS_Staff: [['id', 'name', 'salt', 'hash', 'active', 'role'], ['TT1', 'Test Teacher', 's1', H('s1', '4321'), true, 'teacher']],
    MS_Parents: [['parent_id', 'name', 'code_salt', 'code_hash', 'sids', 'school_id', 'active', 'email', 'phone', 'created', 'last_in', 'title']],
    MS_Classes: [['id', 'staff_id', 'staff_name', 'name', 'subject', 'sids', 'created', 'active'], ['C1', 'TT1', 'Test Teacher', 'Test 2A', 'MATH', '[]', '', true]],
    MS_State: [['student_id', 'state_json', 'updated_at', 'version']] });
  const body = q => new Promise(r => { let b = ''; q.on('data', d => b += d); q.on('end', () => r(b)); });
  http.createServer(async (q, s) => {
    if (q.url === '/__clock') { const j = JSON.parse(await body(q) || '{}'); OFF += (j.days || 0) * 86400000 + (j.ms || 0); s.end(JSON.stringify({ off: OFF, now: new Date(Date.now() + OFF).toISOString() })); return; }
    if (q.url === '/__pass') { const j = JSON.parse(await body(q)); const r = await srv.run('v2mPost_', [j.sid, 'lesson', 100, j.page + ':pass', 'seeded pass (school-day test)', j.page, j.day]); s.end(JSON.stringify(r)); return; }
    if (q.url === '/__run') { const j = JSON.parse(await body(q)); const r = await srv.run(j.fn, j.args || []); s.end(JSON.stringify(r)); return; }
    if (q.url.startsWith('/api')) { const b = await body(q);
      s.setHeader('Access-Control-Allow-Origin', '*'); if (q.method !== 'POST') return s.end();
      const j = JSON.parse(b), r = await srv.run(j.fn, j.args || []);
      LOG.push({ at: new Date(Date.now() + OFF).toISOString(), fn: j.fn, ok: !r.error, error: r.error || '', ms: r.ms }); fs.writeFileSync(path.join(process.env.CALLS || __dirname, 'calls.json'), JSON.stringify(LOG, null, 1));
      s.setHeader('Content-Type', 'application/json'); s.end(JSON.stringify(r.error ? { ok: false, error: r.error } : { ok: true, result: r.result })); return; }
    let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(DIST, p);
    if (!f.startsWith(DIST) || !fs.existsSync(f)) { s.statusCode = 404; return s.end('nf'); }
    const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2' };
    s.setHeader('Content-Type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(s);
  }).listen(8787, () => console.log('up'));
})();
