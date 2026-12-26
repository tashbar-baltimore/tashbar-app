// REV-G-ORBITAL-4 independent driver (3CC). Plays the real page through its own inputs; reads window.__orbital.state() only to know where things are.
const { chromium } = require('playwright'); const fs = require('fs');
const [name, vw, vh, zoom, text, input, mins] = [process.env.N, +process.env.VW, +process.env.VH, +(process.env.Z || 1), +(process.env.T || 1), process.env.IN, +(process.env.MINS || 0)];
const URL = (process.env.URL || 'http://localhost:8896') + '/lab/' + (process.env.DIR || 'orbital-expedition') + '/index.html';
const SH = process.env.SHOTS; const out = { name, fails: [], notes: [], jobs: [], layout: [], trios: [], runs: 0, idle: [] };
const sleep = ms => new Promise(r => setTimeout(r, ms)); const same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1];
const D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]); const mid = tr => { const sc = tr.map(p => tr.reduce((s, q) => s + D(p, q), 0)), m = Math.min(...sc); return sc.filter(v => v === m).length === 1 ? sc.indexOf(m) : -1; };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: Math.round(vw / zoom), height: Math.round(vh / zoom) }, deviceScaleFactor: zoom, hasTouch: input === 'touch', isMobile: input === 'touch' });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  if (text > 1) await pg.addInitScript(t => { document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = ':root{font-size:' + 16 * t + 'px !important}'; document.head.appendChild(s); }); }, text);
  await pg.goto(URL); await pg.waitForFunction(() => window.__orbital);
  const st = () => pg.evaluate(() => window.__orbital.state()); let shot = 0;
  const snap = async tag => { if (SH && shot < 14) await pg.screenshot({ path: `${SH}/${name}-${String(++shot).padStart(2, '0')}-${tag}.png` }); };
  const press = async sel => { if (input === 'touch') await pg.tap(sel); else await pg.click(sel); };
  const layout = async tag => { const L = await pg.evaluate(() => { const H = innerHeight, W = innerWidth, q = s => { const e = document.querySelector(s); if (!e || e.hidden || e.offsetParent === null) return null; const r = e.getBoundingClientRect(); return { t: Math.round(r.top), b: Math.round(r.bottom), l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height) }; };
      const btns = [...document.querySelectorAll('button')].filter(e => e.offsetParent !== null && !e.classList.contains('empty') && !e.closest('[hidden]')).map(e => { const r = e.getBoundingClientRect(); return { t: (e.id || e.textContent.trim()).slice(0, 14), w: Math.round(r.width), h: Math.round(r.height), bot: Math.round(r.bottom), right: Math.round(r.right) }; });
      return { H, W, scroll: document.documentElement.scrollHeight - H, hscroll: document.documentElement.scrollWidth - W, ask: q('#ask'), act: q('#act'), pad: q('#pad'), canvas: q('#scene'), stage: q('#stage'), small: btns.filter(x => Math.min(x.w, x.h) < 44), off: btns.filter(x => x.bot > H || x.right > W), y: scrollY }; });
    L.tag = tag; const inView = r => r && r.t >= 0 && r.b <= L.H; L.allInView = inView(L.ask) && inView(L.act) && inView(L.pad); out.layout.push(L); return L; };
  const markers = () => pg.evaluate(() => { const S = window.__orbital.state(), g = S.geometry, cv = document.querySelector('#scene'), c = cv.getContext('2d'), k = cv.width / g.w;
    const lit = p => { const x = (g.left + p[0] * g.s) * k, y = (g.top + (10 - p[1]) * g.s) * k, a = Math.ceil(g.s * .4 * k), d = c.getImageData(Math.round(x - a), Math.round(y - a), 2 * a, 2 * a).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - 0x9b) < 12 && Math.abs(d[i + 1] - 0xf5) < 12 && Math.abs(d[i + 2] - 0xc8) < 12) n++; return n; };
    const gold = p => { const x = (g.left + p[0] * g.s) * k, y = (g.top + (10 - p[1]) * g.s) * k, a = Math.ceil(g.s * .45 * k), d = c.getImageData(Math.round(x - a), Math.round(y - a), 2 * a, 2 * a).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 240 && d[i + 1] > 200 && d[i + 2] < 140) n++; return n; };
    return { docks: S.dockSpots.map(lit), gold: (S.phase === 'tow' ? S.dockSpots : S.rescueSpots).map(gold) }; });
  // move the ship to p through the real controls; mode 'keys' (held arrows), 'pad' (tap arrows), 'map' (tap/click map)
  const LOG = [];
  async function goTo(p, how) { LOG.push(how + '>' + p);
    let s = await st();
    if (!s.chosen && Math.round(s.ship.x) === p[0] && Math.round(s.ship.y) === p[1]) { const q = [p[0] < 10 ? p[0] + 1 : p[0] - 1, p[1]]; await goTo(q, how); s = await st(); }
    if (how === 'map') { const g = s.geometry, box = await pg.locator('#scene').boundingBox(); const x = box.x + g.left + p[0] * g.s, y = box.y + g.top + (10 - p[1]) * g.s; if (input === 'touch') await pg.touchscreen.tap(x, y); else await pg.mouse.click(x, y); LOG.push('tap ' + Math.round(x) + ',' + Math.round(y) + ' box ' + Math.round(box.y)); }
    else for (const ax of [0, 1]) { for (let n = 0; n < 40; n++) { s = await st(); const c = Math.round(ax ? s.ship.y : s.ship.x), d = p[ax] - c; if (!d) break; const k = ax ? (d > 0 ? 'up' : 'down') : (d > 0 ? 'right' : 'left');
        if (how === 'pad') { await pg.tap(`[data-key="${k}"]`); await sleep(60); }
        else { const key = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' }[k]; await pg.keyboard.down(key); const t0 = Date.now(); await pg.waitForFunction(([ax, v]) => Math.round(window.__orbital.state().ship[ax ? 'y' : 'x']) === v, [ax, p[ax]], { timeout: 8000, polling: 'raf' }).catch(() => {}); await pg.keyboard.up(key); } } }
    await pg.waitForFunction(p => { const s = window.__orbital.state(); return !s.target && Math.abs(s.ship.x - p[0]) < .3 && Math.abs(s.ship.y - p[1]) < .3 && !document.querySelector('#act').disabled; }, p, { timeout: 15000 }).catch(async () => { const z = await st(); out.fails.push('could not reach ' + p + ' by ' + how + ' ' + JSON.stringify({ ship: z.ship, target: z.target, chosen: z.chosen, mode: z.mode, paused: z.paused, pending: z.pending, phase: z.phase, att: z.attempts, stage: z.stage, turn: z.turn, at: z.item && z.item.d.at, spots: z.rescueSpots, docks: z.dockSpots, scrollY: await pg.evaluate(() => scrollY), log: LOG.slice(-6) })); });
  }
  async function act() { if (await pg.$eval('#act', e => e.disabled)) { out.fails.push('act disabled, skipped'); return; } if (input === 'touch' || Math.random() < .3) await press('#act'); else { await pg.locator('#scene').focus(); await pg.keyboard.press('Space'); } await sleep(250); }
  const hows = input === 'touch' ? ['pad', 'map'] : ['keys', 'map', 'keys'];
  const wrongNear = (p, avoid) => { for (const d of [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [2, 0]]) { const q = [p[0] + d[0], p[1] + d[1]]; if (q.every(v => v >= 0 && v <= 10) && !avoid.some(a => same(a, q))) return q; } };
  async function helpPanelCheck(tag, answer) { const o = await pg.evaluate(() => ({ open: !document.querySelector('#overlay').hidden, t: document.querySelector('#dialog').innerText, svg: !!document.querySelector('#dialog svg') })); if (!o.open || !o.svg || !/Watch me first/.test(o.t)) out.fails.push(tag + ': help panel missing or no worked example: ' + o.t.slice(0, 80));
    const ex = (o.t.match(/\((\d+), (\d+)\)/g) || []); if (ex.some(e => e === '(' + answer.join(', ') + ')')) out.fails.push(tag + ': worked example shows the answer ' + answer); return o.t.replace(/\s+/g, ' ').slice(0, 160); }
  const t0 = Date.now(); let lastIdle = 0, j = 0;
  await snap('brief'); await layout('brief'); await press('#launch');
  while (true) {
    const s = await st();
    if (s.mode === 'brief') { await press('#launch'); continue; }
    if (s.mode === 'reward') { const txt = await pg.$eval('#dialog', e => e.innerText); if (s.stage === 2) await snap('reward'); await press('#advance'); await sleep(200); const s2 = await st();
      if (s2.mode === 'debrief') { const dt = await pg.$eval('#dialog', e => e.innerText); const fr = s2.receipts.filter(r => r.firstTry).length; if (!dt.includes(fr + ' right on your first try') || !dt.includes(s2.total + ' jobs done') || s2.total !== 12) out.fails.push('debrief says ' + dt.replace(/\s+/g, ' ').slice(0, 90) + ' but receipts ' + s2.total + '/' + fr);
        out.runs++; await snap('debrief'); await layout('debrief'); if (Date.now() - t0 > mins * 60000) break; await press('#restart'); } continue; }
    if (s.mode !== 'play' || s.pending) { await sleep(100); continue; }
    // one job
    const job = { stage: s.stage, turn: s.turn, item: s.item.i, at: s.item.d.at, from: s.item.d.from }; const plans = ['right', 'right', 'wrong1', 'wrong2', 'helpPath', 'right', 'helpTry', 'right'];
    const plan = plans[(j++ * 3 + out.runs) % plans.length]; job.plan = plan; const before = s.receipts.length, how = hows[j % hows.length]; job.how = how;
    const L = await layout('job s' + s.stage); if (j < 3 || s.stage === 2 && s.turn === 0) await snap('job-s' + s.stage + '-' + plan);
    if (s.stage === 2) out.trios.push({ kind: 'crate', spots: s.rescueSpots, right: 0, mid: mid(s.rescueSpots) });
    if (Date.now() - lastIdle > 100000) { lastIdle = Date.now(); const a = await st(); await sleep(30000); const b2 = await st(); out.idle.push({ at: Math.round((Date.now() - t0) / 1000), ok: a.total === b2.total && a.first === b2.first && a.decisions === b2.decisions && same([Math.round(a.ship.x), Math.round(a.ship.y)], [Math.round(b2.ship.x), Math.round(b2.ship.y)]) }); if (!out.idle.at(-1).ok) out.fails.push('30 s idle changed state'); }
    else await sleep(800 + Math.random() * 1500);   // thinking time
    const answer = s.stage === 1 ? s.item.d.at : s.item.d.at; const avoid = s.stage === 2 ? s.rescueSpots.concat([s.item.d.from]) : [answer];
    const wrong = s.stage === 2 ? s.rescueSpots[1] : wrongNear(answer, avoid);
    if (plan === 'wrong1' || plan === 'wrong2') { for (let k = 0; k < (plan === 'wrong2' ? 2 : 1); k++) { const wr = k ? (s.stage === 2 ? s.rescueSpots[2] : wrongNear(answer, avoid.concat([wrong]))) : wrong; job['wrong' + k] = wr; await goTo(wr, how); const d0 = (await st()).decisions; await act(); const w = await st();
        if (w.receipts.length !== before || w.attempts !== k + 1 || w.decisions !== d0 + 1) out.fails.push(`wrong answer s${s.stage}: receipts ${w.receipts.length}, attempts ${w.attempts}`);
        job['miss' + k] = await pg.$eval('#status', e => e.textContent); if (k === 1) { job.reteach = await helpPanelCheck('2nd miss s' + s.stage, answer); if (s.stage === 2 && j < 40) await snap('reteach'); await press('#guide'); } } }
    if (plan === 'helpPath' || plan === 'helpTry') { await press('#help'); job.help = await helpPanelCheck('Help s' + s.stage, answer); await press(plan === 'helpPath' ? '#reveal' : '#guide'); if (plan === 'helpPath') { await sleep(150); const m = await markers(); job.goldAtAnswer = m.gold[0]; if (!(await st()).revealGuide) out.fails.push('Show my path did not show'); } }
    await goTo(answer, how); await act();
    let a = await st();
    if (s.stage === 2) { if (a.phase !== 'tow') { out.fails.push('capture at the right crate did not catch it'); continue; }
      const m = await markers(); job.dockLit = m.docks; job.dockGold = m.gold; if (m.docks.some(n => n > 0)) out.fails.push('a dock is lit before delivery ' + m.docks);
      if (!a.revealGuide && m.gold.some(n => n > 20)) out.fails.push('gold marker on a dock without help ' + m.gold);
      out.trios.push({ kind: 'dock', spots: a.dockSpots, right: a.dockSpots.findIndex(q => same(q, a.returnDock)), mid: mid(a.dockSpots), forbidden: [s.item.d.from, s.item.d.at] });
      if ([s.item.d.from, s.item.d.at].concat(a.receipts.filter(r => r.delivery).map(r => r.delivery)).some(q => a.dockSpots.some(d => same(d, q)))) out.fails.push('a dock sits on the base, the crate or an earlier delivery');
      if (j % 4 === 1 && !a.helped) { const tw = a.dockSpots.find(q => !same(q, a.returnDock)); const tws = a.dockSpots.filter(q => !same(q, a.returnDock)); for (let k = 0; k < 2; k++) { await goTo(tws[k], how); await act(); const w = await st(); if (w.receipts.length !== before || w.attempts < k + 1) out.fails.push('wrong dock was counted'); job['towMiss' + k] = await pg.$eval('#status', e => e.textContent); if (w.mode === 'help') { job.towReteachAfter = k + 1; job.towReteach = await helpPanelCheck('wrong dock reteach', a.returnDock); await press('#guide'); break; } if (k === 1) { job.towReteach = await helpPanelCheck('2nd wrong dock', a.returnDock); await press('#guide'); } } job.towWrong = 2; }
      if (input !== 'touch' && j % 3 === 0) { await pg.locator('#scene').focus(); await pg.keyboard.press('Escape'); const p = await st(); if (p.mode !== 'pause') out.fails.push('Escape did not pause'); await sleep(2000); const p2 = await st(); if (Math.abs(p2.playTime - p.playTime) > .05) out.fails.push('time ran while paused'); await press('#resume'); }
      await goTo(a.returnDock, how); await act(); a = await st(); }
    const r = a.receipts[a.receipts.length - 1];
    if (a.receipts.length !== before + 1 || !a.pending) { out.fails.push('right answer not accepted s' + s.stage + ' plan ' + plan + ' state ' + JSON.stringify({ n: a.receipts.length, p: a.pending, ph: a.phase, st: a.mode }).slice(0, 120)); await sleep(500); continue; }
    const wantFirst = plan === 'right' && !job.towWrong; if (r.firstTry !== wantFirst) out.fails.push(`false credit: plan ${plan}${job.towWrong ? '+wrong dock' : ''} got firstTry ${r.firstTry}`);
    if (s.stage === 2 && (!same(r.delivery, a.returnDock) || !same(r.decision, s.item.d.at))) out.fails.push('receipt delivery/decision wrong');
    job.first = r.firstTry; out.jobs.push(job);
    await sleep(400); await press('#next');
  }
  const L = out.layout; out.sum = { secs: Math.round((Date.now() - t0) / 1000), runs: out.runs, jobs: out.jobs.length, maxScroll: Math.max(...L.map(x => x.scroll)), hscroll: Math.max(...L.map(x => x.hscroll)), notAllInView: L.filter(x => x.tag.startsWith('job') && !x.allInView).length + '/' + L.filter(x => x.tag.startsWith('job')).length, small: [...new Set(L.flatMap(x => x.small.map(y => y.t + ' ' + y.w + 'x' + y.h)))], off: [...new Set(L.flatMap(x => x.off.map(y => y.t + ' bottom ' + y.bot + '/' + x.H)))].slice(0, 6), errs };
  const jl = L.find(x => x.tag.startsWith('job')); out.sum.jobLayout = jl && { H: jl.H, scroll: jl.scroll, ask: jl.ask, act: jl.act, pad: jl.pad, canvas: jl.canvas };
  if (errs.length) out.fails.push('page errors ' + errs.slice(0, 3));
  fs.writeFileSync(process.env.OUT, JSON.stringify(out, null, 1)); console.log(name, JSON.stringify(out.sum), 'FAILS', out.fails.length, out.fails.slice(0, 8));
  await b.close();
})().catch(e => { console.log(name, 'CRASH', e.stack.slice(0, 600)); fs.writeFileSync(process.env.OUT, JSON.stringify(out)); process.exit(1); });
