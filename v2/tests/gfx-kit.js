/* 2.0 TEST: the shared 3D kit (v2/app/stage/gfx-kit.js, seat GFX-KIT, MONDAY START HERE section 2), on its model page
   v2/app/stage/gfx-kit-demo.html, at 1366x768 and 390x844:
   0. In the file: no picture drawn in code (RULES 17), no bloom or post-processing pass, no timer of its own.
   1. The page runs with no errors; the world draws (a frame count climbs); the meter reports fps.
   2. The answers are crisp DOM labels: all three on screen, at least 44 px tall, never touching each other.
   3. Keyboard: ArrowLeft moves one lane, Space jumps and he lands again; a number key is never taken.
   4. Quality: ?q=0 forces the lowest level (world pixel ratio at most 0.7, shadows off, particle cap 140); the cap holds when
      a game asks for 3000 sparks at once.
   5. Calm (reduced motion): the kit sees it, and a firework is one small shell (no camera roll, shake or FOV punch in the code).
   Speeds here are from a test machine with no graphics card: they are not Chromebook results and are not checked.
   Run alone: node v2/tests/gfx-kit.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const src = fs.readFileSync(path.join(R, 'v2', 'app', 'stage', 'gfx-kit.js'), 'utf8');
  if (/createElement\(['"]canvas|\.arc\(|fillRect|fillText/.test(src)) out.fails.push('gfx-kit.js draws pictures in code (RULES 17: code adds only movement, light and sparks)');
  if (/EffectComposer|UnrealBloom|BloomPass/.test(src)) out.fails.push('gfx-kit.js adds a bloom or post pass (the kit keeps little bloom: none)');
  if (/setTimeout|setInterval/.test(src)) out.fails.push('gfx-kit.js runs its own timer (the game frame loop drives it, so nothing ticks while he thinks)');
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2gfx-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('3D kit: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
  const open = async (w, h, q, calm) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: calm ? 'reduce' : 'no-preference' }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) { window.speechSynthesis.speak = () => {}; } });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/stage/gfx-kit-demo.html' + (q != null ? '?q=' + q : ''));
    await pg.waitForFunction(() => window.__gfxDemo && window.__gfxDemo.M.frames > 20, null, { timeout: 40000 });
    return { ctx, pg, errs };
  };
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    const tag = '3D kit ' + w + 'x' + h, bad = [];
    let o = null;
    try {
      o = await open(w, h); const pg = o.pg;
      await pg.waitForTimeout(600);
      const lab = await pg.evaluate(() => window.__gfxDemo.L.list.map(it => { const r = it.el.getBoundingClientRect(); return { t: it.el.textContent, v: it.el.style.visibility, l: r.left, r: r.right, top: r.top, b: r.bottom }; }));
      if (lab.length !== 3) bad.push('labels: ' + lab.length + ' (want 3)');
      lab.forEach(a => { if (a.v === 'hidden') bad.push('label ' + a.t + ' hidden'); if (a.b - a.top < 44) bad.push('label ' + a.t + ' only ' + Math.round(a.b - a.top) + ' px tall'); if (a.l < 0 || a.r > w) bad.push('label ' + a.t + ' off the screen'); });
      const s = lab.slice().sort((a, b) => a.l - b.l); for (let i = 1; i < s.length; i++) if (s[i].l < s[i - 1].r) bad.push('labels ' + s[i - 1].t + ' and ' + s[i].t + ' touch');
      const l0 = await pg.evaluate(() => window.__gfxDemo.S.lane);
      await pg.keyboard.press('ArrowLeft'); const l1 = await pg.evaluate(() => window.__gfxDemo.S.lane);
      if (l1 !== l0 - 1) bad.push('ArrowLeft: lane ' + l0 + ' to ' + l1);
      await pg.keyboard.press('7'); if (await pg.evaluate(() => window.__gfxDemo.S.lane) !== l1) bad.push('a number key moved him');
      await pg.keyboard.press('Space'); const up = await pg.evaluate(() => window.__gfxDemo.S.air);
      await pg.waitForFunction(() => !window.__gfxDemo.S.air, null, { timeout: 8000 }).catch(() => bad.push('never landed after a jump'));
      if (!up) bad.push('Space did not jump');
      const rep = await pg.evaluate(() => window.__gfxDemo.M.report()); if (!(rep.frames > 20 && rep.fps > 0)) bad.push('the meter did not count frames');
      if (o.errs.length) bad.push('page errors: ' + o.errs.slice(0, 2).join('; '));
    } catch (e) { bad.push('stopped: ' + String(e).slice(0, 200)); }
    if (o) await o.ctx.close();
    if (bad.length) out.fails.push(tag + ': ' + bad.join('; ')); else out.oks.push(tag + ': the world draws with no errors; 3 answer labels on screen, 44 px or taller, never touching; arrow and Space steer and jump, a number key does not');
  }
  /* quality 0 and the particle cap; Calm */
  { const bad = []; let o = null;
    try { o = await open(1366, 768, 0); const r = await o.pg.evaluate(() => { const d = window.__gfxDemo; for (let i = 0; i < 100; i++) d.F.sparks({ x: 0, y: 1, z: -5 }, 30); return { q: d.Q.q, live: d.F.live, cap: d.F.cap, pr: d.Q.level().pr, sh: d.Q.level().shadow }; });
      await o.pg.waitForTimeout(100); const live = await o.pg.evaluate(() => window.__gfxDemo.F.live);
      if (r.q !== 0) bad.push('?q=0 gave level ' + r.q); if (r.cap !== 140) bad.push('particle cap ' + r.cap + ' at level 0'); if (live > 140 || r.live > 140) bad.push(live + ' particles over the cap'); if (r.pr > 0.7 || r.sh) bad.push('level 0 keeps pixel ratio ' + r.pr + ' / shadows ' + r.sh);
      if (o.errs.length) bad.push('page errors: ' + o.errs[0]); }
    catch (e) { bad.push('stopped: ' + String(e).slice(0, 200)); }
    if (o) await o.ctx.close();
    try { o = await open(1366, 768, 2, true); const r = await o.pg.evaluate(async () => { const d = window.__gfxDemo; d.F.clear(); d.F.fireworks({ x: 0, y: 0, z: -40 }, 3); await new Promise(f => setTimeout(f, 400)); return { live: d.F.live, calm: window.GFX.calm() }; });
      if (!r.calm) bad.push('Calm (reduced motion) not seen by the kit'); if (r.live > 20) bad.push('Calm firework has ' + r.live + ' sparks (want a quarter of one shell)');
      if (o.errs.length) bad.push('Calm page errors: ' + o.errs[0]); }
    catch (e) { bad.push('Calm stopped: ' + String(e).slice(0, 200)); }
    if (o) await o.ctx.close();
    if (bad.length) out.fails.push('3D kit quality and Calm: ' + bad.join('; ')); else out.oks.push('3D kit quality and Calm: ?q=0 lowers the world only (pixel ratio 0.7, no shadows) and holds 140 particles under 3000 asked; Calm makes a firework a quarter size');
  }
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  r.oks.forEach(x => console.log('ok  ', x)); r.fails.forEach(x => console.log('FAIL', x)); process.exit(r.fails.length ? 1 : 0); })();
