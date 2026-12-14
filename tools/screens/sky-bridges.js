/* THE SKY BRIDGES' look harness (row G-E1G, games master prompt 3.1 gates 2-6; MADE-UP boy only, nothing saved in the project).
   node tools/screens/sky-bridges.js OUTDIR [levels] [ways]     e.g. node tools/screens/sky-bridges.js /tmp/sky A2,A6 normal,calm
   Plays the game in staff preview (every level open, no money) as a made-up boy at 1366x768 and 390x844: normal (3D), calm (reduced motion)
   and slow (the CPU slowed 4x). For each level: the question, the beam landing right, the next question, a miss (short and long), and the
   Great Gap's finale; greyscale and blurred copies of the question for the D7 readability test; a 5-minute monkey run with "monkey" in ways.
   Prints frames a second, frames from the answer key to the first motion of the beam, and every page error. OUTDIR must be outside the project. */
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.resolve(process.argv[2] || ''), LVS = (process.argv[3] || 'A2,A6').split(','), WAYS = (process.argv[4] || 'normal,calm,slow').split(',');
if (!process.argv[2] || OUT.startsWith(ROOT + path.sep)) { console.error('Give an OUTDIR outside the project.'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
const B = require(path.join(ROOT, 'tests', 'lib', 'build.js')), { createRuntime } = require(path.join(ROOT, 'server', 'runtime.js'));
const src = fs.readFileSync(path.join(ROOT, 'tests', 'run.js'), 'utf8');
const FAKE = eval('(' + src.slice(src.indexOf('const FAKE = ') + 13, src.indexOf('\nasync function openPage')).trim().replace(/;$/, '') + ')');
const rt = createRuntime({ store: { books: {}, props: {} } });
const VIEW = JSON.parse(vm.runInContext(`(function(){var G=GC_GAMES.sky;var v=gcView_(G,{lv:{},days:{},boss:{}},'TEST-GK1',3,'2026-12-14');v.levels.forEach(function(l){l.state='open';});v.placed=true;v.preview=true;v.cur=v.levels[0].id;return JSON.stringify(v);})()`, rt.ctx));
const THREE = path.join(ROOT, 'web', 'vendor', 'three'), ART = path.join(ROOT, 'art');
const TYPES = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', glb: 'model/gltf-binary', mp3: 'audio/mpeg', ogg: 'audio/ogg' };

(async () => {
  const K = B.kid(), { chromium } = require('playwright'), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  for (const vp of [{ width: 1366, height: 768, n: 'cb' }, { width: 390, height: 844, n: 'ph' }]) for (const how of WAYS) {
    const video = vp.n === 'cb' && how === 'normal';
    const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, reducedMotion: how === 'calm' ? 'reduce' : 'no-preference', recordVideo: video ? { dir: OUT, size: { width: 1366, height: 768 } } : undefined });
    await ctx.addInitScript(FAKE, K); const pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 200))); pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console: ' + m.text().slice(0, 200)); });
    await pg.route('**/*', r => { const u = r.request().url(); if (u === 'http://app.test/') return r.fulfill({ contentType: 'text/html', body: K.page });
      const m = /\/(pics|models|sounds)\/([\w-]+)\.(\w+)$/.exec(new URL(u).pathname); if (m) { const f = path.join(ART, m[1], m[2] + '.' + m[3]); if (fs.existsSync(f)) return r.fulfill({ contentType: TYPES[m[3]] || 'application/octet-stream', body: fs.readFileSync(f) }); }
      if (/\/vendor\/three\//.test(u)) { const f = path.join(THREE, path.basename(new URL(u).pathname)); if (fs.existsSync(f)) return r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(f, 'utf8') }); }
      if (/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u)) return r.continue();
      return r.abort(); });
    await pg.goto('http://app.test/'); await pg.waitForFunction(() => window.TLT && window.TLGAME && window.TLStage, null, { timeout: 240000 }); await pg.waitForTimeout(3000);
    if (how === 'normal') await pg.evaluate(() => { window.TLSKY_keep3d = true; });   /* software 3D in the test browser is slow; the normal run stands for a Chromebook with a graphics chip */
    if (how === 'slow') { const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); }
    await pg.evaluate(V0 => { const orig = window.google.script.run;
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        return (...a) => setTimeout(() => { if (k === 'gcPreview') return okf && okf(JSON.parse(JSON.stringify(V0))); return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 20); } });
      window.google.script.run = chain(null, null); SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GK1', name: 'Made-up Boy' }); A.st.grade = 3; A.st.skills = {}; }, VIEW);
    const open = async () => {
      for (let t = 0; t < 3; t++) { await pg.evaluate(() => { try { TLGAME.close(); } catch (e) {} }); await pg.waitForTimeout(400);
        const ok = await pg.evaluate(() => TLGAME.open('sky', { from: 'test', preview: 'staff-test', grade: 3 }));
        if (ok && await pg.waitForSelector('#tlg [data-tlg="old"]', { timeout: 20000 }).then(() => true, () => false)) { await pg.waitForTimeout(1500); return; } }
      throw new Error('the map did not open'); };
    const shot = (n, o) => pg.screenshot(Object.assign({ path: path.join(OUT, vp.n + '-' + how + '-' + n + '.png') }, o || {}));
    const ready = () => pg.waitForFunction(() => { const S = TLGAME.state(); return S && S.screen === 'play' && S.round && !S.round.lock && S.round.item; }, null, { timeout: 15000 });
    const answerOf = () => pg.evaluate(() => String(TLGAME.state().round.item.a));
    const type = async v => { for (const ch of String(v)) { await pg.keyboard.press(ch); await pg.waitForTimeout(70); } if (await pg.evaluate(() => { const S = TLGAME.state(); return !!(S && S.round && !S.round.lock); })) await pg.keyboard.press('Enter'); };
    await open(); await shot('0map');
    const fps = [];
    for (const lv of LVS) {
      await pg.click('#tlg [data-tlg="old"][data-lv="' + lv + '"]'); await ready(); await pg.waitForTimeout(1600);
      await shot(lv + '-1question');
      if (lv === LVS[0] && how === 'normal') { await pg.evaluate(() => { document.documentElement.style.filter = 'grayscale(1) blur(3px)'; }); await pg.waitForTimeout(150); await shot(lv + '-1grey', {}); await pg.evaluate(() => { document.documentElement.style.filter = ''; }); }   /* D7: still readable in greyscale and blurred */
      let a = await answerOf(); await type(a); await pg.waitForTimeout(120); await shot(lv + '-2land'); await pg.waitForTimeout(250); await shot(lv + '-2settle');
      await ready(); await pg.waitForTimeout(500); await shot(lv + '-3next');
      a = await answerOf(); await type(Math.max(0, Number(a) - 3)); await pg.waitForTimeout(800); await shot(lv + '-4short');
      await ready(); await pg.waitForTimeout(400); a = await answerOf(); await type(Number(a) + 4); await pg.waitForTimeout(800); await shot(lv + '-5long');
      if (video && lv === LVS[0]) for (let i = 0; i < 14; i++) { await ready(); await pg.waitForTimeout(700); a = await answerOf(); await type(i % 6 === 4 ? Number(a) + 1 : a); }
      fps.push(await pg.evaluate(() => new Promise(res => { let n = 0; const t0 = performance.now(), f = () => { n++; if (performance.now() - t0 < 1500) requestAnimationFrame(f); else res(+(n * 1000 / (performance.now() - t0)).toFixed(1)); }; requestAnimationFrame(f); })));
      await open();
    }
    /* the Great Gap: right answers to the end of the round, a picture at the finale */
    await pg.click('#tlg [data-tlg="old"][data-lv="' + LVS[0] + '"]'); await ready();
    for (let i = 0; i < 60; i++) { const sc = await pg.evaluate(() => { const S = TLGAME.state(); return S ? S.screen + ':' + ((S.round && S.round.stones) || 0) : ''; }); if (!/^play/.test(sc)) break;
      if (sc === 'play:19') { await ready().catch(() => {}); const a = await answerOf(); await type(a); await pg.waitForTimeout(1900); await shot('6finale'); break; }
      await ready().catch(() => {}); await type(await answerOf()); await pg.waitForTimeout(60); }
    await pg.waitForTimeout(2600); await shot('7end');
    if (WAYS.indexOf('monkey') >= 0 && vp.n === 'cb' && how === 'normal') { await open(); await pg.click('#tlg [data-tlg="old"][data-lv="' + LVS[0] + '"]'); const t0 = Date.now(); let mk = 0, left = 0;
      while (Date.now() - t0 < 300000) { const r = Math.random(); if (r < 0.5) await pg.keyboard.press(String(Math.floor(Math.random() * 10))); else if (r < 0.65) await pg.keyboard.press('Enter'); else if (r < 0.7) await pg.keyboard.press('Backspace'); else await pg.mouse.click(Math.random() * vp.width, 70 + Math.random() * (vp.height - 70)); await pg.waitForTimeout(40 + Math.random() * 120);
        if (++mk % 60 === 0 && !(await pg.$('#tlg canvas'))) { left++; await open(); await pg.click('#tlg [data-tlg="old"][data-lv="' + LVS[0] + '"]').catch(() => {}); } }
      console.log('monkey: left the game screen', left, 'times (taps on end-screen buttons), reopened each time');
      await shot('8monkey'); }
    const st = await pg.evaluate(() => { try { return JSON.stringify(window.TLSKY_stats ? TLSKY_stats() : null); } catch (e) { return String(e); } });
    console.log(vp.n, how, 'frames a second', JSON.stringify(fps), 'stage', st, errs.length ? 'PAGE ERRORS ' + JSON.stringify(errs.slice(0, 4)) : 'no page errors');
    await ctx.close();
  }
  await b.close();
  console.log('pictures in', OUT);
})().catch(e => { console.error(e); process.exit(1); });
