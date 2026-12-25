/* REV-ADV-MARKET-EMPIRE cold driver (independent). A whole market day with real input.
   keys: arrow keys held along a walkable route (W.path = what the boy sees on the map), Space to act, digits / '-' / Enter in the price bar,
         mouse on the miss and How to do it buttons. touch (390): CDP touch on the joystick (#joy) and taps on #act, the keypad, cut, Done.
   The oracle (it.ans) only says the right number / wagon; MISS=k makes every k-th fresh job a planned wrong (typed or walked). */
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require('playwright');
const DIST = path.join(__dirname, 'dist4'), OUT = path.join(__dirname, 'shots'); fs.mkdirSync(OUT, { recursive: true });
const [w, h, mode, MISS, SHOTS] = [+process.argv[2], +process.argv[3], process.argv[4], +(process.argv[5] || 0), process.argv[6] === 'shots'];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(DIST, decodeURIComponent(q.url.split('?')[0])); if (f.startsWith(DIST) && fs.existsSync(f) && fs.statSync(f).isFile()) { r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); } else { r.writeHead(404); r.end(); } }).listen(0);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }), ph = mode === 'touch';
  const ctx = await b.newContext(ph ? { viewport: { width: w, height: h }, hasTouch: true, isMobile: true } : { viewport: { width: w, height: h } });
  await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message));
  const cdp = ph ? await ctx.newCDPSession(pg) : null;
  const ev = (f, a) => pg.evaluate(f, a);
  const tapAt = async (p) => { if (ph) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: p.x, y: p.y, id: 1 }] }); await sleep(50); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [{ x: p.x, y: p.y, id: 1 }] }); } else await pg.mouse.click(p.x, p.y); };
  const tapSel = async (sel, txt) => { const p = await ev(([s, t]) => { const e = [...document.querySelectorAll(s)].find(e => e.offsetParent && (!t || e.textContent.trim() === t)); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, in: r.bottom <= innerHeight && r.right <= innerWidth && r.top >= 0 }; }, [sel, txt]); if (p) { if (!p.in) log.lines.push('OFF SCREEN ' + sel + ' ' + (txt || '')); await tapAt(p); } return p; };
  const t0 = Date.now();
  await pg.goto('http://127.0.0.1:' + srv.address().port + '/games/empire/index.html?skill=MATH.ALG.L08.02');
  await pg.waitForFunction(() => window.__emp, null, { timeout: 60000 });
  const log = { w, h, mode, MISS, jobs: [], lines: [], errs };
  if (SHOTS) await pg.screenshot({ path: path.join(OUT, `emp-${w}x${h}-title.png`) });
  /* the title and opening: press the gold buttons the boy sees until the market runs */
  for (let k = 0; k < 12; k++) { const st = await ev(() => window.__emp.state()); if (st && st.state && st.state !== 'open') break; const g = await tapSel('button.st-go'); if (!g) await pg.keyboard.press('Enter'); await sleep(900); }
  let joyOn = null, held = {}, fresh = 0, lastKey = null, stuck = { t: Date.now(), x: 0, y: 0 }, shotN = 0, tJob = Date.now();
  const keyset = async (want) => { for (const k of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']) { const on = !!want[k]; if (!!held[k] !== on) { held[k] = on; on ? await pg.keyboard.down(k) : await pg.keyboard.up(k); } } };
  const joy = async (dx, dy) => { const j = await ev(() => { const r = document.getElementById('joy').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, R: r.width / 2 - 14 }; });
    if (dx == null) { if (joyOn) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [joyOn] }); joyOn = null; } return; }
    const p = { x: j.x + dx * j.R, y: j.y + dy * j.R, id: 0 }; if (!joyOn) await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [p] }); else await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [p] }); joyOn = p; };
  const stop = async () => { if (ph) await joy(null); else await keyset({}); };
  let plan = null;
  while (Date.now() - t0 < (+process.env.MAXMIN || 14) * 60000) {
    const s = await ev(() => { const E = window.__emp, st = E.state(); if (!st) return null; const it = st.cur, f = st.find;
      return { state: st.state, leg: st.leg, k: st.k, x: st.x, y: st.y, act: st.act, panel: st.panel, first: st.first, misses: st.misses,
        it: it && { kind: it.kind, ans: it.ans, q: it.q, model: !!it.model, together: !!it.together, again: !!it.again, tries: it.tries || 0 },
        f: f && { kind: f.kind, step: f.step, done: f.done, goal: f.goal && { x: f.goal.x, y: f.goal.y }, wagons: f.wagons && f.wagons.map(w => ({ x: w.x, y: w.y })), shut: f.shut },
        stall: st.stall && { x: st.stall.x, y: st.stall.y }, miss: !!document.querySelector('.gk-miss'), how: !!document.querySelector('.me-how'), pay: !!document.querySelector('.gk-pay'),
        end: !!document.querySelector('.st-end, .me-end') || st.state === 'done' }; });
    if (!s) { await sleep(300); continue; }
    if (s.end) break;
    if (s.miss || s.how || s.pay) { await stop(); const t = await ev(() => ((document.querySelector('.gk-miss') || document.querySelector('.me-how') || document.querySelector('.gk-pay')) || {}).innerText || '');
      log.lines.push((s.miss ? 'MISS: ' : s.how ? 'HOW: ' : 'PAY: ') + t.replace(/\s+/g, ' ').slice(0, 220));
      if (SHOTS && shotN < 6) { shotN++; await pg.screenshot({ path: path.join(OUT, `emp-${w}x${h}-card${shotN}.png`) }); }
      const ok = await tapSel('.gk-miss button.st-go, .me-how button.st-go, .gk-pay button.st-go') || await tapSel('.gk-miss button, .me-how button, .gk-pay button'); if (!ok) await pg.keyboard.press('Enter'); await sleep(500); continue; }
    if (s.state === 'model') { await stop(); await sleep(300); continue; }
    if (s.panel) { await stop();
      if (!plan || plan.q !== s.it.q || plan.state !== s.state) {
        const wrong = s.state !== 'fix' && MISS && !s.it.again && !s.it.together && (++fresh % MISS === 0);
        const v = s.state === 'fix' || !wrong ? s.it.ans : (s.it.ans + (s.it.kind === 'chg' ? -s.it.ans * 2 || 5 : Math.max(1, Math.round(Math.abs(s.it.ans) * 0.1))));
        plan = { q: s.it.q, state: s.state };
        if (SHOTS && shotN < 6 && s.state !== 'fix') { shotN++; await pg.screenshot({ path: path.join(OUT, `emp-${w}x${h}-panel${shotN}.png`) }); }
        const typed = String(Math.abs(v)), tA = Date.now();
        if (ph) { /* the price bar's own tools first: cut and shade, as the boy would, then the keypad */
          await tapSel('.me-cut button', String(10)); await sleep(150); for (let z = 0; z < 4; z++) await tapSel('.me-key', '⌫');
          for (const ch of typed) { await tapSel('.me-key', ch); await sleep(120); } if (v < 0) await tapSel('.me-key', '−'); await sleep(150); await tapSel('#done'); }
        else { for (let z = 0; z < 4; z++) await pg.keyboard.press('Backspace'); for (const ch of typed) await pg.keyboard.press('Digit' + ch); if (v < 0) await pg.keyboard.press('Minus'); await pg.keyboard.press('Enter'); }
        await sleep(700); log.jobs.push({ kind: s.it.kind, q: (s.it.q || '').slice(0, 90), ans: s.it.ans, typed: v, wrong: v !== s.it.ans, fix: s.state === 'fix', ms: Date.now() - tJob, leg: s.leg });
        tJob = Date.now(); }
      else await sleep(250);
      continue; }
    if (s.act) { await stop(); if (ph) await tapSel('#act'); else await pg.keyboard.press('Space'); await sleep(350); continue; }
    if (!s.f || s.f.done) { await stop(); await sleep(250); continue; }
    /* where he walks */
    let goal = s.f.goal;
    if (s.f.kind === 'price' && s.f.step === 'stall' || s.f.kind === 'sale') goal = s.stall;
    if (s.f.kind === 'deal') { const fk = 'deal' + s.it.q; if (!plan || plan.q !== fk) { const wrong = MISS && !s.it.again && !s.it.model && (++fresh % MISS === 0); plan = { q: fk, pick: wrong && s.f.shut == null ? 1 - s.it.ans : s.it.ans }; log.jobs.push({ kind: 'deal', q: (s.it.q || '').slice(0, 90), ans: s.it.ans, typed: plan.pick, wrong: plan.pick !== s.it.ans, ms: Date.now() - tJob }); tJob = Date.now(); }
      const pk = s.f.shut === plan.pick ? s.it.ans : plan.pick; goal = s.f.wagons[pk]; }
    if (!goal) { await sleep(250); continue; }
    const route = await ev(([x0, y0, x1, y1, r]) => { const W = window.__emp.W, T = W.T || 48; let best = W.path(x0, y0, x1, y1); const rr = (r || 20) + 24; [[0, 1], [0, -1], [1, 0], [-1, 0], [0.7, 0.7], [-0.7, 0.7]].forEach(d => { const ax = x1 + d[0] * rr, ay = y1 + d[1] * rr; const p = W.free(Math.floor(ax / T), Math.floor(ay / T)) && W.path(x0, y0, ax, ay); if (p && (!best || p.length < best.length)) best = p; }); return best && best.slice(0, 3); }, [s.x, s.y, goal.x, goal.y, goal.r]);
    const tgt = route && route.length > 1 ? route[1] : goal; let dx = tgt.x - s.x, dy = tgt.y - s.y; const d = Math.hypot(dx, dy) || 1;
    if (Date.now() - stuck.t > 2500) { if (Math.hypot(s.x - stuck.x, s.y - stuck.y) < 6) { if (!log.stuckShot) { log.stuckShot = 1; await pg.screenshot({ path: path.join(OUT, `emp-${w}x${h}-stuck.png`) }); log.free = await ev(([x, y, gx, gy]) => { const W = window.__emp.W, T = W.T || 40; const out = []; for (let j = -1; j <= 4; j++) { let r = ''; for (let i = -2; i <= 2; i++) r += W.free(Math.floor(x / T) + i, Math.floor(y / T) + j) ? '.' : '#'; out.push(r); } return { T, me: [Math.floor(x / T), Math.floor(y / T)], goal: [Math.floor(gx / T), Math.floor(gy / T)], grid: out }; }, [s.x, s.y, goal.x, goal.y]); }
      log.lines.push('stuck near ' + Math.round(s.x) + ',' + Math.round(s.y) + ' goal ' + Math.round(goal.x) + ',' + Math.round(goal.y) + ' d ' + Math.round(Math.hypot(goal.x - s.x, goal.y - s.y)) + ' route ' + (route ? route.length + ' next ' + Math.round(tgt.x) + ',' + Math.round(tgt.y) : 'null') + ' ' + s.f.kind + '/' + s.f.step + ' act=' + s.act); [dx, dy] = [-dy, dx]; } stuck = { t: Date.now(), x: s.x, y: s.y }; }
    if (ph) await joy(dx / d, dy / d); else await keyset({ ArrowRight: dx > 4, ArrowLeft: dx < -4, ArrowDown: dy > 4, ArrowUp: dy < -4 });
    await sleep(90);
  }
  await stop();
  log.end = await ev(() => (document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 600));
  log.fps = await ev(() => new Promise(res => { let f = 0, t = performance.now(); (function L() { f++; if (performance.now() - t < 2000) requestAnimationFrame(L); else res(f / 2); })(); }));
  log.state = await ev(() => { const s = window.__emp.state(); return s && { first: s.first, misses: s.misses, total: s.total, logN: s.log.length, log: s.log.map(x => x.kind + ':' + (x.ok ? 'ok' : (x.slip || 'x'))).join(' ') }; });
  await pg.screenshot({ path: path.join(OUT, `emp-${w}x${h}-${mode}-end.png`) });
  log.mins = ((Date.now() - t0) / 60000).toFixed(1); log.wide = await ev(() => document.documentElement.scrollWidth > innerWidth);
  fs.writeFileSync(path.join(OUT, `emp-${w}x${h}-${mode}-${MISS}.json`), JSON.stringify(log, null, 1));
  console.log(JSON.stringify({ w, h, mode, jobs: log.jobs.length, wrong: log.jobs.filter(j => j.wrong).length, state: log.state, errs: errs.slice(0, 3), fps: log.fps, mins: log.mins, wide: log.wide, lines: log.lines.filter(l => !/^stuck/.test(l)).slice(0, 12), stuck: log.lines.filter(l => /^stuck/.test(l)).length, free: log.free, stuckEx: log.lines.filter(l => /^stuck/.test(l)).slice(0, 4), end: log.end.slice(0, 300) }));
  await b.close(); srv.close();
})();
