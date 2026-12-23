/* local stand-in of the school server for the LIVE-STAFF run: real src/ code on the Firebase engine, a stand-in Firestore, MADE-UP people only */
const http = require('http'), fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.argv[2], DIST = process.argv[3], R = path.join(ROOT, 'server') + '/';
/* a made-up school clock for the period run (LIVE-STAFF 2026-12-23): POST /__clock {days, mins} moves the server's day and time forward
   (the next day, a skipped day, a 40-minute period). Only this local stand-in has it; the real server never does. */
const RT = require(R + 'runtime.js'), mkRuntime = RT.createRuntime; let OFF = 0;
RT.createRuntime = o => { const rt = mkRuntime(o); if (OFF) vm.runInContext('(function(off){var D=Date;function F(){var a=[].slice.call(arguments);return a.length?new (Function.prototype.bind.apply(D,[null].concat(a)))():new D(D.now()+off);}F.prototype=D.prototype;F.now=function(){return D.now()+off;};F.UTC=D.UTC;F.parse=D.parse;Date=F;})(' + OFF + ')', rt.ctx); return rt; };
const { fake } = require(R + 'fakefs.js'), { FsServer } = require(R + 'fsstore.js'), { createRuntime } = RT;
const LOG = [];
(async () => {
  const db = fake(0), MAIN = 'SELFTEST_777001', props = { SCHOOL_STAGING_DATABASE_ID: MAIN }, srv = new FsServer(db, { ns: MAIN, props, preload: true });
  const probe = createRuntime({ store: { books: {}, props: {} } }), H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', probe.ctx);
  const seed = async (book, tabs) => { await srv.bookRef(book).set({ tabs: Object.keys(tabs) });
    for (const [n, rows] of Object.entries(tabs)) { const p = /Log/i.test(n) ? 400 : 20; await srv.tabRef(book, n).set({ ver: 1, nRows: rows.length, per: p, shift: 0, incFrom: 1, text: {} });
      for (let c = 0; c * p < rows.length; c++) await srv.tabRef(book, n).collection('chunks').doc('c' + c).set({ rows: JSON.stringify(rows.slice(c * p, (c + 1) * p)) }); } };
  await seed(MAIN, {
    MS_Roster: [['student_id', 'name', 'math_range', 'read_range', 'writ_range', 'code_salt', 'code_hash', 'active', 'note']],
    MS_Staff: [['id', 'name', 'salt', 'hash', 'active', 'role'], ['TT1', 'Test Teacher', 's1', H('s1', '4321'), true, 'teacher']],
    MS_Parents: [['parent_id', 'name', 'code_salt', 'code_hash', 'sids', 'school_id', 'active', 'email', 'phone', 'created', 'last_in', 'title']],
    MS_Classes: [['id', 'staff_id', 'staff_name', 'name', 'subject', 'sids', 'created', 'active'], ['C1', 'TT1', 'Test Teacher', 'Test 2A', 'MATH', '[]', '', true]],
    MS_State: [['student_id', 'state_json', 'updated_at', 'version']] });
  http.createServer((q, s) => {
    if (q.url.startsWith('/__clock')) { let b = ''; q.on('data', d => b += d); q.on('end', () => { const j = JSON.parse(b || '{}'); OFF += ((+j.days || 0) * 1440 + (+j.mins || 0)) * 60000; s.end(JSON.stringify({ now: new Date(Date.now() + OFF).toISOString() })); }); return; }
    if (q.url.startsWith('/api')) { let b = ''; q.on('data', d => b += d); q.on('end', async () => {
      s.setHeader('Access-Control-Allow-Origin', '*'); if (q.method !== 'POST') return s.end();
      const j = JSON.parse(b), r = await srv.run(j.fn, j.args || []);
      LOG.push({ fn: j.fn, ok: !r.error, error: r.error || '' }); fs.writeFileSync(path.join(__dirname, 'calls.json'), JSON.stringify(LOG, null, 1));
      s.setHeader('Content-Type', 'application/json'); s.end(JSON.stringify(r.error ? { ok: false, error: r.error } : { ok: true, result: r.result })); }); return; }
    let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(DIST, p);
    if (!f.startsWith(DIST) || !fs.existsSync(f)) { s.statusCode = 404; return s.end('nf'); }
    const ext = path.extname(f), T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary' };
    s.setHeader('Content-Type', T[ext] || 'application/octet-stream'); fs.createReadStream(f).pipe(s);
  }).listen(8787, () => console.log('up'));
})();
