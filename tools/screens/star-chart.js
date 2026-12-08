/* THE STAR CHART's look harness (Games row G-K2, games master prompt 2.0 gate 6; MADE-UP boy only, nothing saved in the project).
   node tools/screens/star-chart.js OUTDIR [levels]      e.g. node tools/screens/star-chart.js /tmp/stars A1,A2,A3,A4
   Plays the game in staff preview (every level open, no money) as a made-up boy at 1366x768 and 390x844, three ways:
     normal (3D), calm (reduced motion: the flat 2D version) and slow (the CPU slowed 4x, a slow Chromebook);
   for each level: the question, about 100 ms after a right answer (as soon as the answer is in), the next question, and a miss (its why); plus the map and a round's end.
   The normal Chromebook run also records a video of about 30 seconds of play (OUTDIR/video-*.webm).
   OUTDIR must be outside the project (no screenshots in the project). Prints frames a second and any page error. */
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.resolve(process.argv[2] || ''), LVS = (process.argv[3] || 'A1,A2,A3,A4').split(',');
if (!process.argv[2] || OUT.startsWith(ROOT + path.sep)) { console.error('Give an OUTDIR outside the project.'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
const B = require(path.join(ROOT, 'tests', 'lib', 'build.js')), { createRuntime } = require(path.join(ROOT, 'server', 'runtime.js'));
const src = fs.readFileSync(path.join(ROOT, 'tests', 'run.js'), 'utf8');
const FAKE = eval('(' + src.slice(src.indexOf('const FAKE = ') + 13, src.indexOf('\nasync function openPage')).trim().replace(/;$/, '') + ')');
const rt = createRuntime({ store: { books: {}, props: {} } });
const VIEW = JSON.parse(vm.runInContext(`(function(){var G=GC_GAMES.stars;G.id='stars';var v=gcView_(G,{lv:{},days:{},boss:{}},'TEST-GK1',5,'2026-12-03');v.levels.forEach(function(l){l.state='open';});v.placed=true;v.preview=true;v.cur=v.levels[0].id;v.today={cents:0,cap:2500,rounds:0,ms:0};return JSON.stringify(v);})()`, rt.ctx));
const THREE = path.join(ROOT, 'web', 'vendor', 'three');

(async () => {
  const K = B.kid(), { chromium } = require('playwright'), b = await chromium.launch();
  for (const vp of [{ width: 1366, height: 768, n: 'cb' }, { width: 390, height: 844, n: 'ph' }]) for (const how of ['normal', 'calm', 'slow']) {
    const video = vp.n === 'cb' && how === 'normal';
    const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, reducedMotion: how === 'calm' ? 'reduce' : 'no-preference', recordVideo: video ? { dir: OUT, size: { width: 1366, height: 768 } } : undefined });
    await ctx.addInitScript(FAKE, K); const pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    await pg.route('**/*', r => { const u = r.request().url(); if (u === 'http://app.test/') return r.fulfill({ contentType: 'text/html', body: K.page });
      if (/\/pics\/[\w-]+\.webp$/.test(u)) { const f = path.join(__dirname, '..', '..', 'art', 'pics', path.basename(new URL(u).pathname)); if (fs.existsSync(f)) return r.fulfill({ contentType: 'image/webp', body: fs.readFileSync(f) }); }   /* the ordered pictures, from the art library */
      if (/\/vendor\/three\//.test(u)) { const f = path.join(THREE, path.basename(new URL(u).pathname)); if (fs.existsSync(f)) return r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(f, 'utf8') }); }
      if (/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u)) return r.continue();   /* the game's lettering fonts, as on the live site */
      return r.abort(); });
    await pg.goto('http://app.test/'); await pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500 && window.TLGAME, null, { timeout: 240000 }); await pg.waitForTimeout(6000);
    if (how === 'normal') await pg.evaluate(() => { window.TLSTARS_keep3d = true; });   /* the headless browser draws 3D in software (slow); the normal run stands for a real Chromebook with a graphics chip, so it keeps 3D. The slow run tests the move to flat. */
    if (how === 'slow') { const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); }
    await pg.evaluate(V0 => { const orig = window.google.script.run;
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        return (...a) => setTimeout(() => { if (k === 'gcPreview') return okf && okf(JSON.parse(JSON.stringify(V0))); return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 20); } });
      window.google.script.run = chain(null, null); SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GK1', name: 'Made-up Boy' }); A.st.grade = 5; A.st.skills = {}; }, VIEW);
    const open = async () => {
      for (let t = 0; t < 3; t++) { await pg.evaluate(() => { try { TLGAME.close(); } catch (e) {} }); await pg.waitForTimeout(400);
        const ok = await pg.evaluate(() => TLGAME.open('stars', { from: 'test', preview: 'staff-test', grade: 5 }));
        if (ok && await pg.waitForSelector('#tlg [data-tlg="old"]', { timeout: 20000 }).then(() => true, () => false)) { await pg.waitForTimeout(1500); return; } }
      throw new Error('the map did not open'); };
    const shot = n => pg.screenshot({ path: path.join(OUT, vp.n + '-' + how + '-' + n + '.png') });
    /* he plays with his finger: taps a family, then its star (front letters first), or lamps in order, at their places on screen (TLSTARS_peek) */
    const PRE = { and: 1, the: 1, in: 1, to: 1, from: 1 };
    const need = P => { const a = P.a; if (P.kind === 'trace') return a.split('|'); if (P.famOf[a]) return [a]; const w = a.split(' '), pre = []; while (w.length > 1 && PRE[w[0]]) pre.push(w.shift());
      const r = w.join(' '), base = P.famOf[r] ? r : 'a ' + r; return pre.concat([base]); };
    const step = async (right, onFam) => { const P = await pg.evaluate(() => { const S = TLGAME.state(); return S && S.round && !S.round.lock && window.TLSTARS_peek ? TLSTARS_peek() : null; }); if (!P || !P.targets.length) return false;
      let id;
      if (P.kind === 'count') id = right ? P.a : P.targets.map(t => t.id).find(x => x !== P.a);
      else if (P.mode === 'trace' || P.mode === 'lamps') { const n = need(P), nx = n[P.seq.length]; id = right ? nx : (P.targets.map(t => t.id).find(x => x !== nx && P.seq.indexOf(x) < 0 && x !== 'done') || nx); }   /* a wrong tap never repeats a lit lamp (the game refuses repeats) */
      else { const n = need(P), nx = n[P.pre.length]; if (P.mode === 'fam') { const f = P.famOf[nx]; id = right ? f : (P.targets.map(t => t.id).find(x => x !== f) || f); } else id = right ? nx : (P.targets.map(t => t.id).find(x => x !== nx) || nx); }
      const t = P.targets.find(q => q.id === id); if (!t || t.x == null) { await pg.evaluate(v => TLGAME.pick(v), right ? P.a : P.a + ' (not this one)'); return false; }
      await pg.mouse.click(t.x, t.y); await pg.waitForTimeout(60); if (P.mode === 'fam' && onFam) { await pg.waitForTimeout(600); await onFam(); } return true; };
    const locked = () => pg.evaluate(() => { const S = TLGAME.state(); return !!(S && S.round && S.round.lock); });
    const pick = async (right, onFam, onDone) => {   /* onDone: a picture as soon as the answer is in (the core moves on after 260 ms) */ const sel = {}; for (let i = 0; i < 12; i++) { const P = await pg.evaluate(() => { const S = TLGAME.state(); return S && S.round && !S.round.lock && window.TLSTARS_peek ? TLSTARS_peek() : null; }); if (!P) return;
      if (P.kind === 'find') { const ok = P.a ? P.a.split(',') : [], bad = P.targets.map(q => q.id).find(x => x !== 'done' && ok.indexOf(x) < 0 && !sel[x]), nx = right ? ok.find(x => !sel[x]) : (Object.keys(sel).length ? null : bad || ok[0]), id = nx || 'done', t = P.targets.find(q => q.id === id); if (nx) sel[nx] = 1; if (!t || t.x == null) { await pg.evaluate(v => TLGAME.pick(v), right ? P.a : 'x'); return; } await pg.mouse.click(t.x, t.y); if (id === 'done') { if (onDone) { await pg.waitForTimeout(100); await onDone(); } return; } await pg.waitForTimeout(80); continue; }
      if (!await step(right, i === 0 ? onFam : null)) return; if (onDone && await locked()) { await onDone(); return; } await pg.waitForTimeout(80); } };
    const ready = () => pg.waitForFunction(() => { const S = TLGAME.state(); return S && S.screen === 'play' && S.round && !S.round.lock; }, null, { timeout: 15000 });
    await open(); await shot('0map');
    let fps = [];
    for (const lv of LVS) {
      await pg.click('#tlg [data-tlg="old"][data-lv="' + lv + '"]'); await ready(); await pg.waitForTimeout(1800);
      await shot(lv + '-1question'); await pick(true, () => shot(lv + '-1family'), () => shot(lv + '-2right'));
      await ready(); await pg.waitForTimeout(1200); await shot(lv + '-3next');
      await pick(false); await pg.waitForTimeout(900); await shot(lv + '-4miss');
      if (video && lv === LVS[0]) for (let i = 0; i < 12; i++) { await ready(); await pg.waitForTimeout(900); await pick(i % 5 !== 3); }   /* about 30 seconds of play: mostly right, a miss now and then */
      fps.push(await pg.evaluate(() => new Promise(res => { let n = 0; const t0 = performance.now(), f = () => { n++; if (performance.now() - t0 < 1500) requestAnimationFrame(f); else res(+(n * 1000 / (performance.now() - t0)).toFixed(1)); }; requestAnimationFrame(f); })));
      await open();
    }
    /* a round's end: answer until the round ends (right every time) */
    await pg.click('#tlg [data-tlg="old"][data-lv="' + LVS[0] + '"]'); await ready();
    for (let i = 0; i < 120; i++) { const S = await pg.evaluate(() => { const S = TLGAME.state(); return S ? S.screen : ''; }); if (S !== 'play') break; await ready().catch(() => {}); await pick(true); await pg.waitForTimeout(80); }
    await pg.waitForFunction(() => { const S = TLGAME.state(); return S && S.screen !== 'play'; }, null, { timeout: 20000 }).catch(() => console.log(vp.n, how, 'the round did not end'));   /* review 3: the end picture shows the end card */
    await pg.waitForTimeout(1500); await shot('5end');
    console.log(vp.n, how, 'frames a second', JSON.stringify(fps), errs.length ? 'PAGE ERRORS ' + JSON.stringify(errs.slice(0, 3)) : 'no page errors');
    await ctx.close();
  }
  await b.close();
  console.log('pictures in', OUT);
})().catch(e => { console.error(e); process.exit(1); });
