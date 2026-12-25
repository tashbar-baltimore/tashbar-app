/* v2/tests/check-fresh.js: THE CHECK OPENS ON SOMETHING NEW (FIX-FRAC3B-PHONE 2026-12-25; v2/app/stage/pv.js PV.check).
   A lesson whose check set is fixed (g3-math/frac3b always opens with "Shade the same as 1/4." in 8 pieces) drew the same set every time, so
   when practice ended on that very question the check opened with it straight back: he had just been shown its answer (candidate run 6,
   'no new question at check'). On the real frac3b page, with the question just asked set to that one:
   1. a fixed set that opens with it starts with another question of the same set, all six still asked, never two the same in a row;
   2. a set that does not open with it keeps its order (nothing else changes).
   Run alone: node v2/tests/check-fresh.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2cf-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('check fresh: the 2.0 site did not build: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.json': 'application/json', '.svg': 'image/svg+xml' };
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }), errs = [];
  try {
    await ctx.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('http://v2.test/g3-math/frac3b.html'); await pg.waitForFunction(() => window.PV && window.PV.check, null, { timeout: 30000 });
    /* the six questions in frac3b's own order (its checkSet), made the way the lesson makes them */
    const run = (opensWithLast) => pg.evaluate((o) => new Promise(res => {
      const cover = (a, b, d) => ({ kind: 'fbar', a, b, d, n: a * d / b, say: 'Shade the same as ' + a + '/' + b + '.', short: 'cover ' + [a, b, d].join('/') });
      const name = (a, b, d) => ({ kind: 'fname', a, b, d, say: 'Name the same share: ' + a + '/' + b + ' in ' + d + '.', short: 'name ' + [a, b, d].join('/') });
      const set = () => [cover(1, 4, 8), name(1, 3, 6), cover(2, 5, 10), cover(3, 4, 8), name(2, 3, 6), cover(1, 2, 6)];
      window.__ai = o ? cover(1, 4, 8) : cover(1, 2, 4);   /* the question asked just before the check */
      const asked = []; PV.ask = (sc, it, k, cb) => { asked.push(it.short); if (asked.length < 20) setTimeout(() => cb(true, it, it.n), 0); };
      PV.check({ id: 'check', sec: 'check', label: 'On your own' }, set, () => {});
      setTimeout(() => res(asked.slice(0, 6)), 400); }), opensWithLast);
    const a = await run(true), b = await run(false), all = ['cover 1/4/8', 'name 1/3/6', 'cover 2/5/10', 'cover 3/4/8', 'name 2/3/6', 'cover 1/2/6'];
    const f = [];
    if (a.length !== 6) f.push('a fixed set asked ' + a.length + ' questions, not 6');
    else { if (a[0] === 'cover 1/4/8') f.push('the check opened with the question just asked (' + a.join(', ') + ')');
      if ([...a].sort().join() !== [...all].sort().join()) f.push('the set lost or gained a question (' + a.join(', ') + ')');
      if (a.some((x, i) => i && x === a[i - 1])) f.push('two the same in a row (' + a.join(', ') + ')'); }
    if (b.join() !== all.join()) f.push('a set that does not open with the last question changed its order (' + b.join(', ') + ')');
    if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
    f.length ? out.fails.push('Check opens fresh: ' + f.join('; ')) : out.oks.push('Check opens fresh: after practice ends on "1/4 in 8", frac3b\'s fixed check starts with ' + a[0] + ' (all 6 asked, none twice in a row); a set that opens with something new keeps its order');
  } catch (e) { out.fails.push('Check opens fresh: ' + String(e.message || e).slice(0, 300)); }
  await ctx.close(); fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b);
  r.oks.forEach(x => console.log('ok   ', x)); r.fails.forEach(x => console.log('FAIL ', x)); await b.close(); process.exit(r.fails.length ? 1 : 0); })();
