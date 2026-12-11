// Made-up girl + stand-in server for filming the Keser Girls 3.0 preview. Nothing real.
const path = require('path'), fs = require('fs'), cp = require('child_process'), http = require('http');
const ROOT = '/home/user/tashbar-app';
const K = require(path.join(ROOT, 'server', 'keser.js')), { fake } = require(path.join(ROOT, 'server', 'fakefs.js'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3':'audio/mpeg' };
async function start() {
  const out = path.join(__dirname, 'dist');
  cp.execFileSync(process.execPath, [path.join(ROOT, 'keser', 'build.js')], { env: Object.assign({}, process.env, { KESER_OUT: out }), stdio: 'pipe' });
  for (const f of fs.readdirSync(path.join(__dirname,'pages'))) fs.copyFileSync(path.join(__dirname,'pages',f), path.join(out,f));
  const srv = http.createServer((q, r) => { const f = path.join(out, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(out) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
  const url = 'http://127.0.0.1:' + srv.address().port + '/';
  const db = fake(); db.databaseId = 'keser';
  const api = (fn, args) => K.route({ api: 1, keser: fn, args }, '10.0.5.1', () => db, '');
  // other made-up girls so the houses have points
  const others = [['Rina','torah',14200],['Chana','malchus',12900],['Esther','kehuna',13600],['Leah','torah',3100],['Dina','malchus',4400],['Bracha','kehuna',2600]];
  let i = 0; for (const [f, h, g] of others) { const s = (await api('signUp', [{ first: f, last: 'Madeup', grade: '6', code: String(1357 + (i++)*11).slice(0,4), house: h }])).result; Object.assign(db.docs.get('girls/' + s.me.id), { gems: g }); }
  const su = (await api('signUp', [{ first: 'Tova', last: 'Madeup', grade: '6', code: '2468', house: 'torah' }])).result;
  if (!su) throw new Error('signUp failed');
  const gd = db.docs.get('girls/' + su.me.id), fin = {}; for (let j = 0; j < 22; j++) fin['lesson' + j] = 1;
  Object.assign(gd, { ok: 1, gems: 2380, fin, rights: 412, best: 9, goals: 6, chests: 2, days: 8, badges: { first: 1, goal: 1, streak3: 1, busy: 1 } });
  return { url, db, api, su, K, srv, gd };
}
async function context(browser, h, opts) {
  const ctx = await browser.newContext(opts);
  await ctx.addInitScript(() => { window.KESER_API = 'http://keser-api.test/'; });
  await ctx.route('http://keser-api.test/**', async rt => { const res = await h.K.route(JSON.parse(rt.request().postData() || '{}'), '10.0.5.9', () => h.db, ''); await rt.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(res) }); });
  await ctx.route(/fonts\.googleapis|fonts\.gstatic/, rt => rt.continue());
  return ctx;
}
async function signIn(pg, h) { await pg.evaluate(([t, me]) => { sessionStorage.setItem('keser.girl', t); sessionStorage.setItem('keser.me', JSON.stringify(me)); }, [h.su.token, h.su.me]); }
module.exports = { start, context, signIn, ROOT };
