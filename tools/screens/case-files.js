/* THE CASE FILES look harness (Games row G-E4, docs/games/designs/G-E4.md): a made-up boy opens a level in the staff preview (every
   level open, the server faked from the REAL server's view of a new boy, as tests/lib/gamecase.js does) and answers it right, with
   pictures as he walks down that chapter's street. No money, no real boys. Pictures go to OUT (default: a folder in the system temp
   folder), never into the project (master prompt: no screenshots stored in the project).
   Run: LV=S1 node tools/screens/case-files.js              (1366x768; LV = any level id, default M1)
        W=390 H=844 LV=S1 node tools/screens/case-files.js (phone)
        FLAT=1 LV=S1 node tools/screens/case-files.js      (reduce motion: the flat street)
        AT=0,6,12,18 sets the answers after which a picture is taken.
        FPS=1 also counts frames a second for 6 s with the CPU slowed 4 times (as the kit check, B7). */
const path = require('path'), fs = require('fs'), ROOT = path.join(__dirname, '..', '..'), vm = require('vm');
const OUT = process.env.OUT || path.join(require('os').tmpdir(), 'case-files-shots'); fs.mkdirSync(OUT, { recursive: true });
const src = fs.readFileSync(ROOT + '/tests/run.js', 'utf8');
const FAKE = eval('(' + /const FAKE = (\(\{ tools, parts \}\) => \{[\s\S]*?\n\});/.exec(src)[1] + ')');
const B = require(ROOT + '/tests/lib/build.js'), { chromium } = require('playwright'), { createRuntime } = require(ROOT + '/server/runtime.js');
const LV = process.env.LV || 'M1', W = +(process.env.W || 1366), H = +(process.env.H || 768), FLAT = !!process.env.FLAT;
const AT = (process.env.AT || '0,6,12,18').split(',').map(Number), tag = LV + '-' + W + 'x' + H + (FLAT ? '-flat' : '');
const view = (() => { const rt = createRuntime({ store: { books: {}, props: {} } });
  return JSON.parse(vm.runInContext('(function(){ var G = GC_GAMES["case"]; G.id = "case"; var v = gcView_(G, { lv: {}, days: {}, boss: {} }, "TEST-GF9", 5, "2026-12-03"); v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; return JSON.stringify(v); })()', rt.ctx)); })();
view.levels.forEach(l => { l.state = 'open'; }); view.placed = true; view.preview = true; view.cur = LV;
(async () => {
  const K = B.kid(), browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, reducedMotion: FLAT ? 'reduce' : 'no-preference' }); await ctx.addInitScript(FAKE, K);
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.route('**/*', r => { const u = r.request().url(); if (u === 'http://app.test/') return r.fulfill({ contentType: 'text/html', body: K.page });
    const m = /^http:\/\/app\.test\/(.+)$/.exec(u.split('?')[0]);
    if (m) for (const base of [ROOT + '/web/public', ROOT + '/web', ROOT, ROOT + '/art']) { const f = path.join(base, decodeURIComponent(m[1])); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); }
    return r.abort(); });
  await pg.goto('http://app.test/');
  await pg.waitForFunction(() => window.TLGAME && window.TLGAME.has && TLGAME.has('case'), null, { timeout: 180000 }); await pg.waitForTimeout(2000);
  const shot = async n => pg.screenshot({ path: OUT + '/' + tag + '-' + n + '.png' });
  const res = await pg.evaluate(async ([P, LV]) => {
    const sleep = ms => new Promise(x => setTimeout(x, ms)), Q = s => document.querySelector(s), tap = s => { const b = Q('#tlg ' + s); if (b) b.click(); return !!b; };
    const waitFor = async (fn, ms) => { const t = Date.now(); while (Date.now() - t < (ms || 6000)) { if (fn()) return true; await sleep(40); } return false; };
    SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GF9', name: 'Made-up Boy' }); A.st.grade = 5; A.st.skills = {}; A.view = 'hub';
    window.google.script.run = new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => ({ withFailureHandler: () => ({ gcPreview: () => setTimeout(() => f(JSON.parse(JSON.stringify(P))), 20) }) }); return () => window.google.script.run; } });
    TLGAME.open('case', { from: 'look', preview: 'staff' }); await waitFor(() => Q('#tlg [data-tlg="old"][data-lv="' + LV + '"]'));
    tap('[data-tlg="old"][data-lv="' + LV + '"]'); const ok = await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'play');
    await waitFor(() => Q('#tlg canvas'), 8000); return ok;
  }, [view, LV]);
  if (!res) { console.log('level ' + LV + ' did not play'); await browser.close(); return; }
  /* answer right, one at a time; a picture after each count in AT */
  const answer = () => pg.evaluate(async () => {
    const sleep = ms => new Promise(x => setTimeout(x, ms)), Q = s => document.querySelector(s), tap = s => { const b = Q('#tlg ' + s); if (b) b.click(); return !!b; };
    const t = Date.now(); while (Date.now() - t < 6000 && !(TLGAME.state() && TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play')) await sleep(40);
    const R = TLGAME.state() && TLGAME.state().round; if (!R) return false; const a = String(R.item.a);
    if (R.input === 'spot') return tap('[data-tlg="s"][data-s="' + a + '"]');
    if (R.input === 'multi') { a.split(',').forEach(i => tap('[data-tlg="m"][data-m="' + i + '"]')); return tap('[data-tlg="m"][data-m="ok"]'); }
    if (R.input === 'blocks') { for (const ch of a.split('')) tap('[data-tlg="b"][data-b="' + R.blocks.indexOf(ch) + '"]'); return tap('[data-tlg="b"][data-b="ok"]'); }
    if (R.input === 'order') { String(R.item.d[2]).split('|').forEach(x => tap('[data-tlg="o"][data-o="' + R.order.indexOf(x) + '"]')); return true; }
    if (R.input === 'choices') return tap('[data-tlg="c"][data-c="' + R.choices.indexOf(a) + '"]');
    return false; });
  if (process.env.FPS) { const cdp = await ctx.newCDPSession(pg); await pg.waitForTimeout(3000); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const f = await pg.evaluate(() => new Promise(done => { let n = 0; const t0 = performance.now(); (function tick() { n++; if (performance.now() - t0 < 6000) requestAnimationFrame(tick); else done(+(n * 1000 / (performance.now() - t0)).toFixed(1)); })(); }));
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); console.log('frames a second (CPU slowed 4x): ' + f); }
  let n = 0;
  for (const k of AT) { while (n < k) { if (!(await answer())) break; n++; await pg.waitForTimeout(250); } await pg.waitForTimeout(1600); await shot(String(n).padStart(2, '0')); }
  console.log(JSON.stringify({ pictures: OUT, level: LV, answered: n, pageErrors: errs }));
  await browser.close();
})();
