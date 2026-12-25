/* 2.0 TEST: Sky Command on the BUILT site (REV-SKY-AV MUST-1, 2026-12-25).
   The build copies a model, sound or picture only when its path is written out in full; Valley Post and Island Relief once made their
   model names in code, so the built site had no airstrip, no island-sea and none of the three earned planes (a boy who earned the Hawk
   flew with no plane on screen). This builds the site as it is published, opens Valley, Relief and the race with every plane, and checks:
   every /models/, /sounds/, /pics/ and sound-preview file the page asks for is there (200); the scene has its airstrip (and Relief its
   island); the plane he flies is loaded, shown and on the screen after he starts, at 1366x768 (keys) and 390x844 (touch).
   Run alone: node v2/tests/sky1-models.js. Returns { fails, oks }. SHOTS=<dir> saves a picture of each run. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2sky1m-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Sky models: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.json': 'application/json' };
  const RUNS = [['valley', 'mail', 1366], ['valley', 'hawk', 1366], ['valley', 'storm', 1366], ['valley', 'gold', 1366], ['relief', 'mail', 1366], ['relief', 'gold', 1366],
    ['index', 'mail', 1366], ['index', 'storm', 1366], ['valley', 'hawk', 390], ['relief', 'hawk', 390], ['index', 'gold', 390]];
  const NEED = { valley: ['pl', 'strip'], relief: ['pl', 'strip', 'isl'], index: ['plane'] }, MEDAL = { mail: null, hawk: 'supply', storm: 'storm', gold: 'master' };
  for (const [page, plane, w] of RUNS) {
    const h = w < 600 ? 844 : 768, touch = w < 600, bad = [], asked = [];
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: touch, isMobile: touch }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript((pl) => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; localStorage.clear();
      localStorage.setItem('sky-command', JSON.stringify({ lvlOpen: 4, best: {}, medals: ['supply', 'storm', 'master'], flights: 1, checks: [], veh: pl })); }, plane);
    await pg.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host !== 'v2.test') return r.abort();
      const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))), art = /\/(models|sounds|pics|snd-preview)\//.test(u.pathname);
      if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) { if (art) asked.push([u.pathname, 200]); return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      if (art) asked.push([u.pathname, 404]); return r.fulfill({ status: 404, body: 'missing' }); });
    try {
      await pg.goto('http://v2.test/lab/sky1/' + page + '.html' + (page === 'index' ? '?level=2' : '?level=2&n=6'));
      await pg.waitForFunction(() => window.__models, null, { timeout: 90000 });
      await pg.waitForTimeout(800); await pg.keyboard.press('Enter'); await pg.waitForTimeout(3500);
      const s = await pg.evaluate(([page]) => { const G = page === 'valley' ? window.__valley : page === 'relief' ? window.__relief : window.__sky, M = G.M, cam = G.camera, p = M.plane || M.pl;
        let on = null; if (M.plane && cam) { const v = M.plane.position.clone(); M.plane.updateMatrixWorld(); M.plane.getWorldPosition(v); v.project(cam); on = { x: +v.x.toFixed(2), y: +v.y.toFixed(2), z: +v.z.toFixed(2) }; }
        let seen = !!(M.plane && M.plane.visible); if (M.plane) M.plane.traverseAncestors((a) => { if (a.visible === false) seen = false; });
        return { models: window.__models, file: M.planeFile, has: !!M.plane, seen, on, meshes: M.plane ? (() => { let n = 0; M.plane.traverse((o) => { if (o.isMesh) n++; }); return n; })() : 0 }; }, [page]);
      const miss = asked.filter((a) => a[1] !== 200).map((a) => a[0]);
      if (miss.length) bad.push('missing on the built site: ' + [...new Set(miss)].join(', '));
      if (!asked.some((a) => /\/models\//.test(a[0]))) bad.push('asked for no models');
      for (const k of NEED[page]) if (!(s.models || []).includes(k)) bad.push('no ' + k + ' model in the scene');
      const want = { mail: 'game-plane-2', hawk: 'game-plane-hawk', storm: 'game-plane-storm', gold: 'game-plane-gold' }[plane];
      if (s.file !== want) bad.push('flies ' + s.file + ', earned ' + want);
      if (!s.has || !s.meshes) bad.push('no plane model'); else if (!s.seen) bad.push('the plane is hidden');
      else if (!s.on || Math.abs(s.on.x) > 1 || Math.abs(s.on.y) > 1 || s.on.z > 1) bad.push('the plane is off the screen ' + JSON.stringify(s.on));
      if (!asked.some((a) => a[0].includes('/models/' + want + '.glb') && a[1] === 200)) bad.push(want + '.glb not loaded from the build');
      if (errs.length) bad.push('page errors: ' + errs.slice(0, 2).join(' | '));
      if (process.env.SHOTS) { fs.mkdirSync(process.env.SHOTS, { recursive: true }); await pg.screenshot({ path: path.join(process.env.SHOTS, page + '-' + plane + '-' + w + '.png') }); }
      const n = new Set(asked.map((a) => a[0])).size;
      if (bad.length) out.fails.push('Sky models ' + page + ' ' + plane + ' ' + w + ': ' + bad.join('; '));
      else out.oks.push('Sky models ' + page + ' ' + plane + ' ' + w + ': ' + n + ' files all 200 on the built site, ' + NEED[page].join('+') + ' in the scene, ' + want + ' shown at ' + JSON.stringify(s.on));
    } catch (e) { out.fails.push('Sky models ' + page + ' ' + plane + ' ' + w + ': ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(process.env.NOBROWSER ? null : b); await b.close(); r.oks.forEach((x) => console.log('ok   ' + x)); r.fails.forEach((x) => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
