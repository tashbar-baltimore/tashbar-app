/* REV-G-CART-9 cold driver (independent). A whole Downhill race with real input.
   1366 'keys': Space held = gas, digits typed for a gate, B held to stop at the depot, + / - / Enter to load, J held at the ditch.
   390 'touch': CDP multi-touch: finger 0 holds Gas, finger 1 taps the answer lane / Brake / Add / Done / holds Jump.
   The oracle only says which answer is right; the jump is let go when the number the boy SEES (#tkN) shows the product.
   MISS: 'gate' = every 4th gate wrong; 'tasks' = first load one row too many, jump one step short; 'none'. */
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require('playwright');
const DIST = path.join(__dirname, process.env.DIST || 'dist3'), OUT = path.join(__dirname, 'shots'); fs.mkdirSync(OUT, { recursive: true });
const [lv, w, h, mode, MISS, SHOTS] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5], process.argv[6] || 'none', process.argv[7] === 'shots'];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(DIST, decodeURIComponent(q.url.split('?')[0])); if (f.startsWith(DIST) && fs.existsSync(f) && fs.statSync(f).isFile()) { r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); } else { r.writeHead(404); r.end(); } }).listen(0);
  const base = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ph = mode === 'touch';
  const ctx = await b.newContext(ph ? { viewport: { width: w, height: h }, hasTouch: true, isMobile: true } : { viewport: { width: w, height: h } });
  await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message));
  const cdp = ph ? await ctx.newCDPSession(pg) : null;
  const ev = (f, a) => pg.evaluate(f, a);
  const center = (sel) => ev((s) => { const e = document.querySelector(s); if (!e || !e.offsetParent && getComputedStyle(e).position !== 'fixed') return null; const r = e.getBoundingClientRect(); return r.width ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }, sel);
  let gasPt = null;
  const touch = async (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(p => ({ x: p.x, y: p.y, id: p.id })) });
  const gasOn = async () => { if (ph) { const g = await center('#gas'); if (!g) return; gasPt = { ...g, id: 0 }; await touch('touchStart', [gasPt]); } else await pg.keyboard.down('Space'); };
  const gasOff = async () => { if (ph) { if (gasPt) { await touch('touchEnd', [gasPt]); gasPt = null; } } else await pg.keyboard.up('Space'); };
  const tap1 = async (pt) => { const p = { ...pt, id: 1 }, others = gasPt ? [gasPt] : []; await touch('touchStart', others.concat([p])); await sleep(60); await touch('touchEnd', [p]); };
  const hold1 = async (pt, on) => { const p = { ...pt, id: 1 }, others = gasPt ? [gasPt] : []; await touch(on ? 'touchStart' : 'touchEnd', on ? others.concat([p]) : [p]); };
  const t0 = Date.now();
  await pg.goto(base + '/games/focus-cart/index.html?lv=' + lv + '&fresh=1');
  await pg.waitForSelector('#go', { timeout: 30000 }); if (SHOTS) await pg.screenshot({ path: path.join(OUT, `cart-${w}-title.png`) });
  if (ph) await pg.tap('#go'); else await pg.click('#go');
  await pg.waitForFunction(() => window.__run && window.__run.R && window.__run.G.started, null, { timeout: 60000 });
  const log = { lv, w, mode, MISS, gates: [], tasks: [], lines: [], errs };
  await gasOn();
  let gateN = 0, lastGate = null, shot = 0, depotMissDone = false, jumpMissDone = false;
  while (Date.now() - t0 < 9 * 60000) {
    const s = await ev(() => { const W = window.__run, T = W.tasks && W.tasks.cur, cd = document.getElementById('card');
      const up = Object.entries((W.tasks && W.tasks.t) || {}).find(([k, t]) => t && t.state !== 'done' && t.kind === 'sled' && W.R && W.R.P.s > t.z0 - 40 && W.R.P.s < t.z1);
      return { end: !!window.__runEnd || !!document.querySelector('.st-end, #end:not(.hide)'), open: W.G.open, gate: cd && cd.dataset.gate, card: cd && cd.textContent, lanes: [...document.getElementById('lanes').children].map(e => e.style.display === 'none' ? null : e.textContent),
        task: T && { kind: T.kind, state: T.state, p: T.p, size: T.size, groups: T.groups, n: T.n, i: T.i }, depot: up ? { i: +up[0], z0: up[1].z0, s: W.R.P.s } : null, paused: document.getElementById('paused').className === 'on' }; });
    if (s.end) break;
    const back = await ev(() => { const b = [...document.querySelectorAll('button')].find(b => /Back to the race/.test(b.textContent) && b.offsetParent); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, t: (b.closest('div') || b).parentElement.innerText.replace(/\s+/g, ' ').slice(0, 120) }; });
    if (back) { log.lines.push('HOWTO ' + back.t); if (SHOTS) await pg.screenshot({ path: path.join(OUT, `cart-${w}-howto.png`) }); if (ph) await tap1(back); else await pg.mouse.click(back.x, back.y); await sleep(400); continue; }
    if (s.paused) { log.lines.push('PAUSED?'); if (ph) await pg.tap('#goon'); else await pg.click('#goon'); continue; }
    if (s.depot && !s.task && !ph) { await gasOff(); await pg.keyboard.down('KeyB'); await pg.waitForFunction(() => window.__run.tasks.cur, null, { timeout: 8000 }).catch(() => log.lines.push('B did not stop him at the depot')); await pg.keyboard.up('KeyB'); continue; }
    if (s.depot && !s.task && ph) { await gasOff(); const bp = await center('#brake'); if (bp) { await hold1(bp, true); await pg.waitForFunction(() => window.__run.tasks.cur, null, { timeout: 8000 }).catch(() => log.lines.push('Brake did not stop him at the depot')); await hold1(bp, false); } continue; }
    if (s.task && s.task.kind === 'sled' && s.task.state === 'load') {
      if (SHOTS) await pg.screenshot({ path: path.join(OUT, `cart-${w}-depot.png`) });
      const tA = Date.now(); let rows = s.task.groups + (MISS === 'tasks' && !depotMissDone ? 1 : 0);
      for (let k = 0; k < rows; k++) { if (ph) await tap1(await center('#tkAdd')); else await pg.keyboard.press('NumpadAdd'); await sleep(150); }
      if (ph) await tap1(await center('#tkGo')); else await pg.keyboard.press('Enter'); await sleep(500);
      const why = await ev(() => (document.getElementById('tkWhy') || {}).textContent || '');
      log.tasks.push({ kind: 'sled', card: 'Load ' + s.task.p + ', rows of ' + s.task.size, rows, ok: rows === s.task.groups, why, ms: Date.now() - tA });
      if (rows !== s.task.groups) { depotMissDone = true; if (SHOTS) await pg.screenshot({ path: path.join(OUT, `cart-${w}-depot-miss.png`) }); if (ph) await tap1(await center('#tkOff')); else await pg.keyboard.press('NumpadSubtract'); await sleep(150); if (ph) await tap1(await center('#tkGo')); else await pg.keyboard.press('Enter'); await sleep(500); }
      await pg.waitForFunction(() => !window.__run.tasks.cur, null, { timeout: 8000 }).catch(() => log.lines.push('depot did not close'));
      await gasOn(); continue; }
    if (s.task && s.task.kind === 'jump' && s.task.state !== 'done') {
      await gasOff(); if (SHOTS) await pg.screenshot({ path: path.join(OUT, `cart-${w}-ditch.png`) });
      const want = s.task.p - (MISS === 'tasks' && !jumpMissDone ? s.task.size : 0), tA = Date.now(); const seen = [];
      const jb = ph ? await center('#tkJump') : null; if (ph) await hold1(jb, true); else await pg.keyboard.down('KeyJ');
      while (Date.now() - tA < 20000) { const n = await ev(() => +((document.getElementById('tkN') || {}).textContent || -1)); if (seen[seen.length - 1] !== n) seen.push(n); if (n >= want) break; await sleep(25); }
      if (ph) await hold1(jb, false); else await pg.keyboard.up('KeyJ');
      if (want !== s.task.p) jumpMissDone = true;
      await sleep(900); const card = await ev(() => document.getElementById('card').textContent);
      log.tasks.push({ kind: 'jump', fact: s.task.groups + 'x' + s.task.size, want, seen: seen.join(','), card, ms: Date.now() - tA });
      if (SHOTS) await pg.screenshot({ path: path.join(OUT, `cart-${w}-ditch-after.png`) });
      await gasOn(); continue; }
    if (s.open && s.gate !== lastGate) {
      lastGate = s.gate; gateN++;
      const q = await ev((g) => { const c = window.__run.G.cur[g]; return c && c.q && { kind: c.q.kind, items: c.q.items.map(x => ({ v: x.v, right: x.right })) }; }, +s.gate);
      if (!q) continue;
      const wrong = MISS === 'gate' && gateN % 4 === 0; let k = q.items.findIndex(x => x.right); if (wrong) k = q.items.findIndex(x => !x.right);
      const tA = Date.now();
      if (ph) { const p = await ev((k) => { const e = document.getElementById('lanes').children[k]; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, k); await tap1(p); }
      else { const v = String(q.items[k].v); if (/^\d+$/.test(v)) { for (const ch of v) await pg.keyboard.press('Digit' + ch); } else { /* arrows toward lane k */ const dir = k < 1 ? 'ArrowLeft' : k > 1 ? 'ArrowRight' : null; if (dir) { await pg.keyboard.down(dir); await sleep(500); await pg.keyboard.up(dir); } } }
      const res = await pg.waitForFunction((g) => { const L = window.__run.G.log; const e = [...L].reverse().find(x => x.gate === g); return e ? e.ok : (document.getElementById('card').dataset.gate !== String(g) ? 'gone' : undefined); }, +s.gate, { timeout: 20000 }).then(r => r.jsonValue()).catch(() => 'none');
      log.gates.push({ n: gateN, gate: +s.gate, kind: q.kind, vals: q.items.map(x => x.v).join('/'), rightLane: q.items.findIndex(x => x.right), lane: k, wrong, ok: res, ms: Date.now() - tA, card: (s.card || '').slice(0, 40) });
      if (SHOTS && shot < 2) { shot++; await pg.screenshot({ path: path.join(OUT, `cart-${w}-gate${shot}.png`) }); }
      continue; }
    await sleep(80);
  }
  await gasOff();
  log.end = await ev(() => ({ run: window.__runEnd || null, text: ((document.querySelector('.st-end') || document.querySelector('#end') || document.body).innerText || '').replace(/\s+/g, ' ').slice(0, 500) }));
  log.fps = await ev(() => new Promise(res => { let f = 0, t = performance.now(); (function L() { f++; if (performance.now() - t < 2000) requestAnimationFrame(L); else res(f / 2); })(); }));
  await pg.screenshot({ path: path.join(OUT, `cart-${w}-${mode}-${MISS}-end.png`) });
  log.mins = ((Date.now() - t0) / 60000).toFixed(1); log.wide = await ev(() => document.documentElement.scrollWidth > innerWidth);
  fs.writeFileSync(path.join(OUT, `cart-${w}-${mode}-${MISS}.json`), JSON.stringify(log, null, 1));
  console.log(JSON.stringify({ w, mode, MISS, gates: log.gates.length, right: log.gates.filter(g => g.ok === true).length, tasks: log.tasks, end: log.end.run, errs: errs.slice(0, 3), fps: log.fps, mins: log.mins, wide: log.wide, lines: log.lines.slice(0, 5) }));
  await b.close(); srv.close();
})();
