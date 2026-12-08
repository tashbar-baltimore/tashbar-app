/* SNOWLINE look harness (Games G-E2; master prompt Part 4, gates 2, 4 and 6). Made-up boys only, fake server built from the REAL server's view.
   node tools/screens/snowline.js OUTDIR [grade]
   For 1366x768 and 390x844: the story, the slope map, the first run of every slope (12 scenes) with its gate card, a miss with WHY, How to do it,
   a full run of 20 right gates to the end card, and the race run (chapter test). Then at 1366: the calm version (reduce motion) and a slow
   Chromebook run (CPU 4x slower) with frames per second and the time between gates; a video of one run (OUTDIR/video-*.webm).
   Prints one line per picture and a summary (answers a minute if he takes 4 s to listen and choose; fps). */
const S = require('../../tests/lib/screens.js'), path = require('path'), fs = require('fs'), vm = require('vm');
/* SCALE=1 for pictures only you look at (faster: headless 3D is drawn in software) */
const OUT = process.argv[2] || '/tmp/snowline', GRADE = Number(process.argv[3] || 3);
fs.mkdirSync(OUT, { recursive: true });
function view() {
  const { createRuntime } = require('../../server/runtime.js'), rt = createRuntime({ store: { books: {}, props: {} } });
  return JSON.parse(vm.runInContext('(function(){ var G = GC_GAMES.snow; G.id = "snow"; var v = gcView_(G, { lv: {}, days: {}, boss: {} }, "TEST-GS9", ' + GRADE + ', "2026-12-03"); v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; return JSON.stringify(v); })()', rt.ctx));
}
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean);   /* ONLY=C1,E1: just those slopes' first runs, at 1366, nothing else (a quick look) */
const FIRSTS = ONLY.length ? ONLY.filter(id => /^[A-L][0-9]$/.test(id)) : ['A1', 'B1', 'C1', 'D1', 'E1', 'F1', 'G1', 'H1', 'I1', 'J1', 'K1', 'L1'];   /* ONLY may name any level, e.g. G3 */
/* in the page: a fake server for the game (gcMine / gcPreview / gcStart / gcSave), every run open */
function setup(o) {
  const V0 = o.v, preview = o.p; o.flat = o.flat || o.FLAT; window.TL_LOOK_KEEP3D = !o.slow; window.TL_LOOK_FLAT = !!o.flat;   /* headless 3D is drawn in software (slow): keep 3D for the pictures, except in the slow Chromebook run */
  const V = JSON.parse(JSON.stringify(V0)); if (preview) { V.levels.forEach(l => { l.state = 'open'; }); V.placed = true; V.preview = true; }
  else { V.placed = true; V.levels[0].state = 'placed'; V.cur = V.levels[1].id; }
  const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
    return (...a) => setTimeout(() => {
      if (k === 'gcMine' || k === 'gcPreview') return okf && okf(JSON.parse(JSON.stringify(V)));
      if (k === 'gcStart') return okf && okf({ ok: true, id: 'look' + Math.random().toString(36).slice(2, 8) });
      if (k === 'gcSave') { const R0 = a[3], right = R0.answers.filter(x => x.ok).length; return okf && okf({ ok: true, paid: [{ why: 'right answer', cents: right * 10 }], cents: right * 10, qualified: true, newBest: true, best: 4200, mastered: [], built: R0.lv, cur: V.cur, levels: V.levels, today: V.today, boss: {}, masteredSkills: [] }); }
      return okf && okf(null); }, 20); } });
  window.google.script.run = chain(null, null);
  SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GS9', name: 'Made-up Boy' }); A.st.grade = V.grade || 3; A.view = 'hub';
  try { localStorage.removeItem('tlg-snow-seen-TEST-GS9'); } catch (e) {}
}
(async () => {
  const V0 = view(), lines = [];
  for (const [w, h, nm] of ONLY.length ? (process.env.PHONE ? [[390, 844, 'ph']] : [[1366, 768, 'cb']]) : [[1366, 768, 'cb'], [390, 844, 'ph']]) {
    const { browser, pg, errs } = await S.kidPage({ width: w, height: h, scale: Number(process.env.SCALE || 2), pics: true, video: nm === 'cb' ? OUT : null });
    await pg.route('**/vendor/three/**', r => { const f = path.join(__dirname, '..', '..', 'web', 'vendor', 'three', path.basename(new URL(r.request().url()).pathname)); return fs.existsSync(f) ? r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(f) }) : r.abort(); });   /* the kit's three.js, as the site serves it */
    const shot = async (n) => { await pg.waitForTimeout(450); const f = path.join(OUT, nm + '-' + n + '.png'); await pg.screenshot({ path: f }); lines.push(nm + ' ' + n); };
    const ready = () => pg.waitForFunction(() => TLGAME.state() && TLGAME.state().screen === 'play' && TLGAME.state().round && !TLGAME.state().round.lock, null, { timeout: 8000 });
    const pick = ok => pg.evaluate(ok => { const R = TLGAME.state().round, vs = (R.world || []).map(x => x.v), c = ok ? String(R.item.a) : vs.filter(x => x !== String(R.item.a))[0]; document.querySelector('#tlg [data-tlg="wt"][data-wt="' + vs.indexOf(c) + '"]').click(); }, ok);
    const open = async (preview) => { await pg.evaluate(() => { try { TLGAME.close(); } catch (e) {} }); await pg.waitForTimeout(150); await pg.evaluate(p => TLGAME.open('snow', p ? { from: 'look', preview: 'staff' } : { from: 'look' }), preview); };
    /* 1. the story (a boy's first visit), then his map */
    if (!ONLY.length || ONLY.includes('map')) {
    await pg.evaluate(setup, { FLAT: !!process.env.FLAT, v: V0, p: false });
    await pg.evaluate(V0 => { const V = JSON.parse(JSON.stringify(V0)); V.placed = false; const run = window.google.script.run; window.google.script.run = new Proxy({}, { get(_, k) { const f = run[k]; if (k === 'withSuccessHandler') return okf => ({ withFailureHandler: () => ({ gcMine: () => setTimeout(() => okf(V), 20) }) }); return f; } }); TLGAME.open('snow', { from: 'look' }); window.google.script.run = run; }, V0);
    await pg.waitForSelector('#tlg [data-tlg="go"]'); await shot('01-story');
    await pg.evaluate(setup, { FLAT: !!process.env.FLAT, v: V0, p: false }); await open(false); await pg.waitForSelector('#tlg [data-tlg="play"]'); await shot('02-map');
    }
    /* 2. the first run of every slope: the gate card (12 scenes) */
    await pg.evaluate(setup, { FLAT: !!process.env.FLAT, v: V0, p: true });
    for (const id of FIRSTS) {
      await open(true); await pg.waitForSelector('#tlg [data-tlg="old"]');
      await pg.evaluate(id => document.querySelector('#tlg [data-tlg="old"][data-lv="' + id + '"]').click(), id); await ready(); await pg.waitForTimeout(2600); await shot('10-slope-' + id);
      if (id === 'A1' || id === 'J1') { await pick(false); await shot('11-miss-' + id); await pg.waitForTimeout(2300); }
      if (id === 'B1') { await pg.click('#tlg [data-tlg="how"]'); await shot('12-how-' + id); await pg.click('#tlg [data-tlg="unhow"]'); }
    }
    if (!ONLY.length || ONLY.includes('slow')) {   /* ONLY=slow: the full run, race run, calm and slow Chromebook too */
    /* 3. a full run: 20 right gates to the end card, timing the game's own time between gates */
    await pg.evaluate(setup, { FLAT: !!process.env.FLAT, v: V0, p: false }); await open(false); await pg.waitForSelector('#tlg [data-tlg="play"]'); await pg.click('#tlg [data-tlg="play"]');
    const gaps = []; let n = 0;
    while (n++ < 40) { try { await ready(); } catch (e) { break; } const t = Date.now(); await pick(true); gaps.push(Date.now() - t); if (n === 10) await shot('20-run-middle'); await pg.waitForTimeout(nm === 'cb' ? 900 : 60); }
    await pg.waitForFunction(() => TLGAME.state() && TLGAME.state().screen === 'end', null, { timeout: 8000 }).catch(() => {}); await shot('21-end');
    /* 4. the race run (chapter test) */
    await pg.evaluate(setup, { FLAT: !!process.env.FLAT, v: V0, p: true }); await open(true); await pg.waitForSelector('#tlg [data-tlg="boss"]').catch(() => {});
    if (await pg.$('#tlg [data-tlg="boss"]')) { await pg.click('#tlg [data-tlg="boss"]'); await ready().catch(() => {}); await shot('30-race'); }
    /* 5. at 1366: calm version and a slow Chromebook */
    if (nm === 'cb') {
      await pg.evaluate(() => { try { TLGAME.close(); } catch (e) {} document.body.classList.add('tl-reduce'); }); await pg.evaluate(setup, { FLAT: !!process.env.FLAT, v: V0, p: false }); await open(false);
      await pg.waitForSelector('#tlg [data-tlg="play"]'); await pg.click('#tlg [data-tlg="play"]'); await ready(); await shot('40-calm');
      await pg.evaluate(() => { TLGAME.close(); document.body.classList.remove('tl-reduce'); });
      const cdp = await pg.context().newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      await pg.evaluate(setup, { FLAT: !!process.env.FLAT, v: V0, p: false, slow: true }); await open(false); await pg.waitForSelector('#tlg [data-tlg="play"]'); await pg.click('#tlg [data-tlg="play"]'); await ready();
      await pg.waitForTimeout(7000); lines.push('slow Chromebook: ' + (await pg.evaluate(() => document.querySelectorAll('#tlg canvas').length && !document.querySelector('#tlg canvas').getContext('2d') ? '3D' : 'went to the flat slope')));
      const fps = await pg.evaluate(() => new Promise(res => { let f = 0; const t0 = performance.now(); (function k() { f++; if (performance.now() - t0 < 3000) requestAnimationFrame(k); else res(Math.round(f / 3)); })(); }));
      await shot('41-slow'); lines.push('slow Chromebook (CPU 4x): ' + fps + ' frames a second');
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    }
    const g = gaps.slice(1).sort((a, b) => a - b), med = g.length ? g[Math.floor(g.length / 2)] : 0;
    lines.push(nm + ': the game takes ' + med + ' ms after a tap; with 4 s to listen and choose that is ' + Math.round(60000 / (4000 + med)) + ' answers a minute');
    }
    if (errs.length) lines.push(nm + ' page errors: ' + errs.slice(0, 3).join(' | '));
    await pg.evaluate(() => { try { TLGAME.close(); } catch (e) {} });
    await pg.context().close(); await browser.close();
  }
  lines.forEach(l => console.log(l));
})();
