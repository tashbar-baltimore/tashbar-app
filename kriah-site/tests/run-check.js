// ROYAL RUN (Lane C, royal/run/): the moving world for A's reading mission, checked with a made-up reader at 1366x768 and 390x844.
// It moves only for a grown-up's verified read; flight taps, other events and waiting move nothing; fast reads are each shown at once;
// it records and awards nothing (the page keeps its own list only to compare). Emulation only: no hardware, no voice, nothing saved or sent.
// Run: node kriah-site/tests/run-check.js [art pics folder] [screenshot folder]
const {chromium} = require('playwright'), path = require('path'), http = require('http'), fs = require('fs');
const PUB = process.env.PUB || path.join(__dirname, '..', 'public'), PICS = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', 'art', 'pics')), SHOTS = process.argv[3];
const T = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.webp':'image/webp'};
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u.startsWith('/art/') ? path.join(PICS, u.slice(5)) : path.join(PUB, u);
  if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type':T[path.extname(f)] || 'text/plain'}); fs.createReadStream(f).pipe(r); });
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if(!c) fails++; };
(async () => { await new Promise(r => srv.listen(0, r)); const base = 'http://localhost:' + srv.address().port + '/royal/run/index.html'; const b = await chromium.launch();
  for(const vp of [{width:1366, height:768}, {width:390, height:844}]) for(const land of ['fortress', 'tower2']) {
    const tag = vp.width + ' ' + land, p = await b.newPage({viewport:vp}), errs = [], bad = []; p.on('pageerror', e => errs.push(e.message)); p.on('response', r => { if(r.status() >= 400) bad.push(r.url().split('/').pop()); });
    await p.goto(base + '?land=' + land + '&goal=8'); await p.waitForFunction(() => window.__run); await p.waitForTimeout(900);
    const imgs = await p.evaluate(() => [...document.querySelectorAll('.rr img')].map(i => i.complete && i.naturalWidth > 0));
    ok(imgs.length === 11 && imgs.every(Boolean) && !bad.length, `${tag}: pictures from the library: ${imgs.filter(Boolean).length} of ${imgs.length} (8 plates, door frame and leaves)${bad.length ? ' missing ' + bad.join(',') : ''}`);
    const S = () => p.evaluate(() => ({...__run.stats(), pos:__run.state.pos, shown:__run.state.shown}));
    await p.waitForTimeout(4000); let s = await S(); ok(s.steps === 0 && s.pos === 0 && s.filled === 0, `${tag}: 4 s with nothing: nothing moves (steps ${s.steps}, filled ${s.filled})`);
    /* events that are not a grown-up's verified read: a flight tap, an unverified read, a missing verifier, a key of his (Space) */
    const ign = await p.evaluate(() => [{mode:'recognize', verifiedBy:'none', result:'right'}, {mode:'read', verifiedBy:'none', result:'right'}, {mode:'read', result:'right'}, {mode:'read', verifiedBy:'adult', result:'maybe'}, null].map(e => __run.advance(e)));
    await p.keyboard.press('Space'); await p.keyboard.press('ArrowRight'); await p.mouse.click(vp.width / 2, vp.height / 3);
    s = await S(); ok(ign.every(x => x === false) && s.pos === 0 && s.filled === 0 && s.ignored === 5, `${tag}: a flight tap, unverified reads, his keys and a tap on the world move nothing (${s.ignored} ignored, filled ${s.filled})`);
    /* a fluent reader: 5 rights 150 ms apart, each shown at once, the world never goes back */
    await p.evaluate(() => { window.__trace = []; const f = () => { __trace.push(__run.state.shown); if(__trace.length < 400) requestAnimationFrame(f); }; requestAnimationFrame(f); });
    for(let i = 0; i < 5; i++){ await p.keyboard.press('r'); await p.waitForTimeout(150); }
    const t5 = Date.now(); await p.waitForFunction(() => Math.abs(__run.state.shown - 5) < .02, null, {timeout:3000}); const lag = Date.now() - t5 + 150;
    const back = await p.evaluate(() => __trace.some((x, i) => i && x < __trace[i - 1] - 1e-6)); s = await S();
    ok(s.steps === 5 && s.rights === 5 && s.filled === 5 && !back && lag < 700, `${tag}: 5 quick rights (150 ms apart): 5 steps, 5 gold plates, the world reaches them ${lag} ms after the last and never goes back`);
    if(SHOTS) await p.screenshot({path:path.join(SHOTS, `run-${vp.width}-${land}-5.png`)});
    const n0 = s; await p.keyboard.press('n'); await p.waitForTimeout(400); s = await S();
    ok(s.notyet === 1 && s.filled === n0.filled && s.pos === n0.pos, `${tag}: Not yet: nothing added, the world stops and sways (filled ${s.filled}, at ${s.pos})`);
    await p.evaluate(() => __run.advance({mode:'read', verifiedBy:'adult', result:'right', aidUsed:true})); s = await S();
    const half = await p.evaluate(() => document.querySelectorAll('.rr-row i.half').length);
    ok(s.aided === 1 && s.pos === 5.5 && half === 1, `${tag}: right with help: half a step and a half-gold plate (at ${s.pos})`);
    const lay = await p.evaluate(() => { const R = e => e.getBoundingClientRect(), pl = [...document.querySelectorAll('.rr-row i')].map(R), h = R(document.querySelector('.rr'));
      const over = pl.some((a, i) => pl.some((c, j) => j > i && Math.min(a.right, c.right) - Math.max(a.left, c.left) > 1 && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 1));
      return {in:pl.every(a => a.left >= h.left - 1 && a.right <= h.right + 1 && a.bottom <= h.bottom + 1), over, w:Math.round(pl[0].width), text:document.querySelector('.rr').innerText.trim()}; });
    ok(lay.in && !lay.over && lay.w >= 30 && !lay.text, `${tag}: the plates are on screen, apart, ${lay.w} px wide; no words or letters drawn by the run`);
    for(let i = 0; i < 2; i++){ await p.keyboard.press('r'); await p.waitForTimeout(120); } await p.waitForTimeout(1400); s = await S();
    const open = await p.evaluate(() => ({open:document.querySelector('.rr').classList.contains('rr-open'), goal:window.__goal || null, door:(() => { const r = document.querySelector('.rr-door').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; })()}));
    const after = await p.evaluate(() => __run.advance({mode:'read', verifiedBy:'adult', result:'right'}));
    ok(s.done && open.open && open.goal && open.door && after === false, `${tag}: the 8th plate opens the land's door (on screen) and tells A once; reads after it move nothing`);
    if(SHOTS) await p.screenshot({path:path.join(SHOTS, `run-${vp.width}-${land}-door.png`)});
    const rec = await p.evaluate(() => ({ls:Object.keys(localStorage).length, ss:Object.keys(sessionStorage).length}));
    ok(!rec.ls && !rec.ss && !errs.length, `${tag}: the run saves nothing (storage ${rec.ls}/${rec.ss}) and has no page errors ${errs.slice(0, 2).join(' / ')}`);
    await p.close(); }
  { const p = await b.newPage({viewport:{width:390, height:844}, reducedMotion:'reduce'}); await p.goto(base + '?goal=4'); await p.waitForFunction(() => window.__run); await p.waitForTimeout(500);
    await p.keyboard.press('r'); await p.waitForTimeout(250); const s = await p.evaluate(() => ({calm:document.querySelector('.rr').classList.contains('rr-calm'), shown:__run.state.shown}));
    ok(s.calm && Math.abs(s.shown - 1) < .05, `reduced motion: calm, the step is shown at once (${s.shown.toFixed(2)}), no sparks or sway`); await p.close(); }
  await b.close(); srv.close(); console.log(fails ? fails + ' FAIL' : 'all ok'); process.exit(fails ? 1 : 0); })();
