// node cp2.js <site> <out> <w> <h> <keys|touch>   CEDAR-PEAK-2 checks with real inputs (keyboard or synthetic touch)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [DIST, out, W, H, MODE] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms)), T = MODE === 'touch';
const CT = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml' };
const res = []; const ok = (name, pass, info) => { res.push({ name, pass: !!pass, info }); console.log((pass ? 'ok   ' : 'FAIL ') + name + ' ' + JSON.stringify(info)); };
(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await br.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1, hasTouch: T, isMobile: T }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(DIST, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: CT[path.extname(f)] || 'application/octet-stream' }); } return r.abort(); });
  const cdp = await ctx.newCDPSession(pg);
  let k = 0; const shot = n => pg.screenshot({ path: path.join(out, String(k++).padStart(2, '0') + '-' + n + '.png') });
  const st = () => pg.evaluate(() => { const P = window.__peak, s = P.state(), x = P.W.stats(), R = s.R || {}; return { armed: s.armed, seq: s.seq, up: P.W.gatesUp(), going: P.W.going(), x: x.x, tx: x.tx, thr: x.thr, sp: x.speed, Tr: x.Tr, clock: P.W.clock(), paused: P.W.isPaused(),
    why: !!document.querySelector('#why') && !document.querySelector('#why').hidden, pz: !!document.querySelector('#pz'), end: !!document.querySelector('.sl-end, .gk-pay'), right: R.right, asked: R.asked, k: R.k, streak: R.streak, turbo: R.turbo || 0, fired: R.fired || 0, skips: R.skips || 0, again: (R.again || []).length, cur: s.cur, lv: s.cur && s.cur.lv, stage: s.stage }; });
  const center = async sel => { const b = await pg.$(sel + ':not([hidden])'); if (!b) return null; const bb = await b.boundingBox(); return bb && [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  const tap = async (x, y) => { if (T) await pg.touchscreen.tap(x, y); else await pg.mouse.click(x, y); };
  const tapSel = async sel => { const c = await center(sel); if (!c) return false; await tap(c[0], c[1]); return true; };
  const touch = (type, x, y, id = 1) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id }] });
  const right = () => pg.evaluate(() => { const P = window.__peak, it = P.state().cur; return P.W.stats().gates.findIndex(w => P.B.judge(it.lv, it.i, w).ok); });
  const waitGates = async (ms = 60000) => { await pg.waitForFunction(() => { const P = window.__peak, s = P.state(); return (s.armed && P.W.gatesUp()) || !document.querySelector('#why') || !document.querySelector('#why').hidden; }, null, { timeout: ms }).catch(() => {}); return st(); };
  const answer = async (lane) => { const s0 = await st(); if (T) { const p = await pg.evaluate(l => { const q = window.__peak.W.screenOf(l); return [q.x, q.y]; }, lane); await tap(p[0], p[1]); await sleep(250); await tapSel('#skigo'); } else await pg.keyboard.press(String(lane + 1));
    await pg.waitForFunction(q => window.__peak.state().seq !== q || (document.querySelector('#why') && !document.querySelector('#why').hidden), s0.seq, { timeout: 30000 }).catch(() => {}); };
  const clearWhy = async () => { for (let i = 0; i < 4; i++) { const s = await st(); if (!s.why) return; await sleep(400); if (!(await tapSel('#gotit'))) await tapSel('#skion'); await sleep(500); } };
  const betweenGates = async () => { await pg.waitForFunction(() => { const P = window.__peak; return !P.W.gatesUp() && P.W.stats().speed > 4 && document.querySelector('#why') && document.querySelector('#why').hidden; }, null, { timeout: 30000 }).catch(() => {}); };

  await pg.goto('http://v2.test/games/cedar-peak/index.html'); await pg.waitForFunction(() => window.__peak && document.querySelector('#go'), null, { timeout: 30000 });
  await pg.evaluate(() => window.__peak.start('P1'));
  for (let i = 0; i < 8; i++) { const b = await pg.$('#skion, .gk-skip, #go'); if (!b) break; await b.click().catch(() => {}); await sleep(600); }
  await betweenGates();
  /* 1. pause between gates: everything stops; exact resume */
  { const vis = await pg.evaluate(() => ({ pz: !!document.querySelector('#pzbtn:not([hidden])'), keys: !!document.querySelector('#cpkeys:not([hidden])'), pedals: !!document.querySelector('#pdup:not([hidden])') }));
    ok('controls shown', vis.pz && (T ? vis.pedals && !vis.keys : vis.keys && !vis.pedals), vis);
    if (T) await tapSel('#pzbtn'); else await pg.keyboard.press('p'); await sleep(300); const a = await st(); await shot('paused');
    if (T) { await touch('touchStart', 40, +H * 0.8); await sleep(400); await touch('touchEnd'); } else { await pg.keyboard.down('ArrowLeft'); await sleep(400); await pg.keyboard.up('ArrowLeft'); await pg.keyboard.press('t'); }
    await sleep(2500); const b = await st();
    ok('pause stops the slope and clock', a.pz && a.paused && b.clock === a.clock && b.Tr === a.Tr && b.seq === a.seq && Math.abs(b.tx - a.tx) < 1e-9 && Math.abs(b.x - a.x) < 1e-9, { clock: [a.clock, b.clock], Tr: [a.Tr, b.Tr], tx: [a.tx, b.tx] });
    if (T) await tapSel('#pzgo'); else await pg.keyboard.press('p'); await sleep(900); const c = await st();
    ok('resume goes on from the same spot', !c.pz && !c.paused && c.clock > b.clock && c.Tr > b.Tr && Math.abs(c.Tr - b.Tr) < 30, { Tr: [b.Tr, c.Tr], clock: [b.clock, c.clock] }); }
  /* 2. faster / slower: after a right gate, the same 1.5 s with no pedal, with Faster held, with Slower held */
  { const pass = async () => { let s = await waitGates(); if (s.why) { await clearWhy(); s = await waitGates(); } await answer(await right()); };
    const run = async (dir) => { await pass(); const key = dir > 0 ? 'ArrowUp' : 'ArrowDown'; let c = null;
      if (dir) { if (T) { c = await center(dir > 0 ? '#pdup' : '#pddn'); await touch('touchStart', c[0], c[1], 7); } else await pg.keyboard.down(key); }
      const s = []; for (let i = 0; i < 6; i++) { await sleep(250); s.push(await st()); }
      if (dir) { if (T) await touch('touchEnd'); else await pg.keyboard.up(key); } await sleep(300); const a = await st();
      const sp = s.map(x => x.sp); return { thr: s.map(x => x.thr), sp: sp.map(v => +v.toFixed(1)), mean: sp.reduce((p, v) => p + v, 0) / sp.length, after: a.thr }; };
    const base = await run(0), up = await run(1), dn = await run(-1);
    ok('faster: held speeds him up, his own control', up.thr.some(t => t > 1.3) && up.mean > base.mean * 1.08 && up.after === 1, { base: base.sp, up: up.sp, thr: up.thr });
    ok('slower: held slows him down', dn.thr.some(t => t < 0.6) && dn.mean < base.mean * 0.9 && dn.after === 1, { base: base.sp, dn: dn.sp, thr: dn.thr }); }
  /* 3. a finger (or a held mouse) steers toward itself, also when it slides; waits are in the slope's own seconds (a slow software-GL screen runs the slope slower) */
  { await waitGates(); await sleep(800); const y = Math.round(+H * 0.88);
    const worldWait = async (sec) => { const c0 = (await st()).clock; for (let i = 0; i < 200; i++) { await sleep(100); if ((await st()).clock - c0 >= sec) return; } };
    const down = async (x, id) => { if (T) await touch('touchStart', x, y, id); else { await pg.mouse.move(x, y); await pg.mouse.down(); } }, move = async (x, id) => { if (T) await touch('touchMove', x, y, id); else await pg.mouse.move(x, y); }, up = async () => { if (T) await touch('touchEnd'); else await pg.mouse.up(); };
    await down(Math.round(+W / 2), 2); await worldWait(2); await up();   /* first: rest under a finger in the middle */
    const a = await st(), me0 = await pg.evaluate(() => window.__peak.W.meScreen().x); await down(Math.max(10, Math.round(me0 - 140)), 3);
    for (let i = 1; i <= 10; i++) { await worldWait(0.12); await move(Math.round(me0 - 140 + 280 * i / 10), 3); } await worldWait(1.2); const b = await st(); await up();
    ok('a slide from his left to his right steers him right (follows the finger)', b.tx > a.tx + 1, { tx: [+a.tx.toFixed(2), +b.tx.toFixed(2)], from: Math.round(me0 - 140), to: Math.round(me0 + 140) });
    const mid = Math.round(+W / 2); await down(mid, 4); await worldWait(2.5); const endMe = await pg.evaluate(() => window.__peak.W.meScreen().x); await up();
    ok('a finger held still: he comes to rest under it', Math.abs(endMe - mid) < 45, { finger: mid, heEnds: Math.round(endMe) }); }
  /* 4. idle 30 s at the gates: no pass, no score, no rank */
  { const s0 = await waitGates(); await sleep(30000); const s1 = await st();
    ok('idle 30 s: nothing passes, nothing scores', s1.seq === s0.seq && s1.right === s0.right && s1.asked === s0.asked && s1.up, { right: [s0.right, s1.right], asked: [s0.asked, s1.asked], sp: +s1.sp.toFixed(2) }); }
  /* 5. pause at the gates: skip = unattempted, comes back later */
  { const s0 = await st(); if (T) await tapSel('#pzbtn'); else await pg.keyboard.press('Escape'); await sleep(300); await shot('pause-gates');
    const hasSkip = !!(await pg.$('#pzskip')); await tapSel('#pzskip'); await sleep(800); const s1 = await st();
    ok('skip: gate gone unanswered, not counted, comes back', hasSkip && !s1.pz && s1.right === s0.right && s1.asked === s0.asked && s1.skips === 1 && s1.again >= s0.again + 1, { asked: [s0.asked, s1.asked], again: [s0.again, s1.again], skips: s1.skips }); }
  /* 6. a wrong answer: why card; no turbo; then 5 right in a row bank a turbo that does NOT fire by itself */
  { let s = await waitGates(); const r = await right(); await answer((r + 1) % 3); await sleep(800); s = await st(); await shot('wrong');
    const whyTxt = await pg.evaluate(() => (document.querySelector('#why') || {}).innerText || ''); ok('wrong: plain why card, streak 0', s.why && s.streak === 0 && /right gate/i.test(whyTxt), { why: whyTxt.replace(/\s+/g, ' ').slice(0, 140) }); await clearWhy();
    let got = 0; const tr = [];
    for (let i = 0; i < 12 && got < 5; i++) { s = await waitGates(); if (s.why) { await clearWhy(); continue; } if (!s.up || s.end) break; const rr = await right(); await answer(rr); await sleep(300); const a = await st(); tr.push([a.streak, a.turbo, a.thr]); if (a.streak > 0) got = a.streak; }
    await sleep(1500); await betweenGates(); const b = await st();
    ok('5 right in a row bank a turbo; nothing fires by itself', b.turbo >= 1 && b.thr === 1 && b.fired === 0, { tr, turbo: b.turbo, thr: b.thr });
    const btn = await pg.evaluate(() => { const t = document.querySelector('#turbo'); return t && !t.hidden && !t.disabled && t.textContent; }); await shot('turbo-ready');
    const sp0 = b.sp; if (T) await tapSel('#turbo'); else await pg.keyboard.press('t'); await sleep(900); const c = await st();
    ok('he fires the turbo: faster, then it ends before gates', !!btn && c.fired === 1 && c.turbo === b.turbo - 1 && (c.thr >= 1.59 || c.up), { btn, thr: c.thr, sp: [+sp0.toFixed(1), +c.sp.toFixed(1)] });
    await waitGates(); await sleep(400); const d = await st(); ok('turbo gone when the gates come up (answer time kept)', d.thr === 1 && d.up, { thr: d.thr }); }
  ok('no page errors', errs.length === 0, errs.slice(0, 3));
  await shot('last');
  fs.writeFileSync(path.join(out, 'result.json'), JSON.stringify({ size: W + 'x' + H, mode: MODE, res, errs }, null, 1));
  console.log('FAILS ' + res.filter(r => !r.pass).length + ' of ' + res.length);
  await br.close();
})();
