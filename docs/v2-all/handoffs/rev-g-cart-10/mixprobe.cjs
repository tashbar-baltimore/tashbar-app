// laptop: mouse on the task's own buttons, then the Enter key (what the Jump button's 'Enter' label invites)
const { chromium } = require('playwright'); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const out = {};
  const p = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage(); p.on('pageerror', (e) => console.log('ERR', String(e)));
  await p.goto('http://localhost:8474/games/focus-cart/index.html?lv=T3&skip=1&fresh=1&nomoney=0&sled=2&jump=6'); await p.waitForSelector('#go'); await p.click('#go');
  await p.waitForFunction(() => window.__run.R && window.__run.G.started, null, { timeout: 30000 }); await p.keyboard.down('ArrowUp');
  const t0 = Date.now(); let did = {};
  while (Date.now() - t0 < 240000 && !(did.sled && did.jump)) { const s = await p.evaluate(() => { const W = window.__run, tk = W.tasks; const g = W.R.G.list.find((x) => x.q && !x.done); return { task: tk.cur ? { kind: tk.cur.kind, state: tk.cur.state, p: tk.cur.p, groups: tk.cur.groups, n: tk.cur.n } : null, depot: Object.values(tk.t || {}).some((t) => t.kind === 'sled' && t.state === 'ahead'), open: W.G.open, gi: g && g.i, k: g ? g.q.items.findIndex((x) => x.right) : -1 }; });
    if (s.task && s.task.kind === 'sled' && s.task.state === 'load' && !did.sled) { await p.keyboard.up('KeyB'); for (let i = 0; i < s.task.groups; i++) { await p.click('#tkAdd'); await sleep(150); } const a = await p.evaluate(() => window.__run.tasks.cur.n); await p.keyboard.press('Enter'); await sleep(800);
      const c = await p.evaluate(() => ({ n: window.__run.tasks.cur ? window.__run.tasks.cur.n : null, state: window.__run.tasks.cur ? window.__run.tasks.cur.state : 'closed', why: (document.getElementById('tkWhy') || {}).innerText, last: window.__run.G.log.slice(-1)[0] })); out.sled = { want: s.task.groups, rowsBeforeEnter: a, afterEnter: c }; did.sled = 1;
      if (c.state === 'load') { while ((await p.evaluate(() => window.__run.tasks.cur.n)) > s.task.groups) await p.click('#tkOff'); await p.click('#tkGo'); } await sleep(1500); continue; }
    if (s.task && s.task.kind === 'jump' && s.task.state === 'aim' && !did.jump) { for (const ch of String(s.task.p)) await p.click(`#task .tk-pad button[data-d="${ch}"]`); await p.keyboard.press('Enter'); await sleep(600);
      const c = await p.evaluate(() => ({ state: window.__run.tasks.cur ? window.__run.tasks.cur.state : 'closed/air', shown: (document.getElementById('tkN') || {}).textContent, last: window.__run.G.log.slice(-1)[0] })); out.jump = { want: s.task.p, afterEnter: c }; did.jump = 1;
      if (c.state === 'aim') { for (let i = 0; i < 4; i++) await p.keyboard.press('Backspace'); for (const ch of String(s.task.p)) await p.keyboard.press('Digit' + ch); await p.click('#tkJump'); } await sleep(1500); continue; }
    if (s.task) { await sleep(200); continue; }
    if (s.depot) await p.keyboard.down('KeyB');
    if (s.open && s.k >= 0 && did.g !== s.gi) { did.g = s.gi; try { await p.click(`#lanes span[data-k="${s.k}"]`, { timeout: 2000 }); } catch (e) {} }
    await sleep(150); }
  console.log(JSON.stringify(out)); await b.close(); })();
