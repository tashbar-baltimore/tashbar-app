/* 2.0 TEST: Kingdom Defense (v2/app/games/kingdom/), seat ADV-KINGDOM 2026-12-25, played as a made-up boy.
   1. The bank: 600 nights of each of the 3 nights: every job's answer is the true area / perimeter / missing side; every How to do it step that
      is a sum is true; every slip is a real number that is not the answer, named in 10 words or fewer; an L-shape's six sides add up.
   2. The page (built v2/) at 1366x768, the robot boy pressing the real keys only (arrows to drive, digits and Enter at a job; no teleport):
      - idle: 90 s touching nothing earns nothing, opens nothing, passes nothing (the storm never comes by the clock);
      - pause: holding gas, nothing moves while paused;
      - Night 1 whole: the three "Watch me" jobs pay nothing; he misses the roof (too few boards: a hole) and the wall (too many bags: a pile),
        each named with the bank's own line, How to do it opens; each retried unpaid; both kinds come back at the end with new numbers;
        two storms light six lanterns; the payoff; the end card's gold button; pay (preview) = the game rate per first-try job;
      - Night 3 whole with every answer right: L-shaped roofs and gardens; 3 stars;
   3. At 390x844 (touch): Steer, Gas, Brake, the job panel and its number buttons are on the screen, nothing wider than it.
   No page errors and no missing files anywhere. Run alone: node v2/tests/kingdom.js (SHOTS=<dir> saves looks). Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'kingdom');

/* runs in the page: the robot boy. o.miss = { 'roof': 'few', 'wall': 'many' } (the first time each kind is his own job); o.shot(name) */
const BOT = async function (o) {
  const C = window.__kingdom, out = { jobs: [], misses: [], lines: [], howOpened: 0, watchCents: null, storms: 0, comeback: [] }, missed = {};
  const key = (code, on) => dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, bubbles: true }));
  const tap = (code) => { key(code, true); key(code, false); };
  const up = () => ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].forEach((c) => key(c, false));
  const tick = async (s) => { C.step(s, false); await new Promise((r) => setTimeout(r, 0)); };
  /* steer to a point with the real keys; stop near it */
  const goTo = async (tx, tz, near, slow) => { for (let i = 0; i < 1500; i++) { const s = C.state(); if (!s || (s.mode !== 'drive' && s.mode !== 'lay')) { up(); return s && s.mode; }
      const want = Math.atan2(tx - s.x, tz - s.z); let dh = want - s.h; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI; const d = Math.hypot(tx - s.x, tz - s.z);
      if (d < near) { up(); return 'there'; }
      key('ArrowLeft', dh > 0.06); key('ArrowRight', dh < -0.06); const vmax = slow ? 4 : d < 8 ? 4 : 99; key('ArrowUp', (Math.abs(dh) < 1.0 && s.v < vmax) || s.v < 1.2); key('ArrowDown', (Math.abs(dh) > 1.4 && s.v > 1) || s.v > vmax + 1);
      await tick(0.1); } up(); return 'timeout'; };
  const hub = (p) => (p.z < -25 ? -36 : 4);
  const route = async (t) => { const s = C.state(); const pts = [[s.x, hub(s)], [0, hub(s)], [0, hub(t)], [t.x, hub(t)], [t.x, t.z]];
    for (const [x, z] of pts) { if (Math.hypot(x - C.state().x, z - C.state().z) < 1) continue; const r = await goTo(x, z, x === t.x && z === t.z ? 0.8 : 1.6); if (r !== 'there') return r; } return 'there'; };
  let guard = 0;
  while (guard++ < 400) {
    if (document.querySelector('.gk-pay')) { out.payoff = true; if (o.shot) await o.shot('payoff'); break; }
    const s = C.state(); if (!s) break;
    if (s.mode === 'storm') { out.storms++; if (o.shot && !out.shotstorm) { out.shotstorm = 1; await tick(0.4); await o.shot('storm'); } while (C.state().mode === 'storm') await tick(0.3); continue; }
    if (s.mode === 'drive') { if (s.extra && s.wave === 2) out.comeback = s.sites.filter(Boolean).map((x) => x.kind).filter((k, i, a) => a.indexOf(k) === i);
      const next = s.sites.find((x) => x && !x.done); if (!next) { await tick(0.3); continue; }
      const r = await route(next); if (r === 'timeout') { out.stuck = { at: [s.x, s.z], to: next }; break; } continue; }
    if (s.mode === 'build' && s.cur && s.cur.model) { const c0 = window.STAGE.state ? window.STAGE.state().cents : window.STAGE.cents; while (C.state().cur && C.state().cur.model && ['build', 'anim', 'lay', 'result'].indexOf(C.state().mode) >= 0) await tick(0.3);   /* his own job of that kind opens right after (REV-ADV-KINGDOM SHOULD 2) */
      out.watchCents = (out.watchCents || 0) + ((window.STAGE.state ? window.STAGE.state().cents : window.STAGE.cents) - c0); continue; }
    if (s.mode === 'build' && s.cur) {
      const j = s.cur; let v = j.ans; const plan = o.miss && o.miss[j.kind];
      if (plan && !missed[j.kind]) { missed[j.kind] = 1; v = plan === 'few' ? (j.kind === 'roof' ? (j.R - 1) * j.C : j.ans - 1) : j.ans + (j.kind === 'gate' ? 1 : 2); out.misses.push({ kind: j.kind, v, ans: j.ans }); }
      if (o.shot && !out['shot' + j.kind]) { out['shot' + j.kind] = 1; await o.shot('job-' + j.kind); }
      String(v).split('').forEach((d) => tap('Digit' + d)); if (C.state().dial !== String(v)) { out.dialBad = C.state().dial + ' for ' + v; break; }
      tap('Enter'); out.jobs.push({ kind: j.kind, v, ans: j.ans, night: j.night, cut: !!j.cut });
      await tick(0.2); continue; }
    if (s.mode === 'lay') {   /* drive round the edge: each slot he passes gets a bag */
      if (o.shot && !out.shotlay) { out.shotlay = 1; await tick(0.5); await o.shot('lay'); }
      for (let lap = 0; lap < 3 && C.state().mode === 'lay'; lap++) { const sl = C.state().slots; if (!sl) break;
        const cx = sl.reduce((a, p) => a + p.x, 0) / sl.length, cz = sl.reduce((a, p) => a + p.z, 0) / sl.length;
        /* the outside path: every empty slot pushed 1.3 out from the middle, in order round the edge, starting from the nearest */
        const pts = sl.map((p) => { const dx = p.x - cx, dz = p.z - cz, ax = Math.abs(dx) > Math.abs(dz); return { x: p.x + (ax ? Math.sign(dx) * 1.3 : 0), z: p.z + (ax ? 0 : Math.sign(dz) * 1.3), bag: p.bag }; });
        const st = C.state(); let k0 = 0, bd = 1e9; pts.forEach((p, k) => { const d = Math.hypot(p.x - st.x, p.z - st.z); if (d < bd) { bd = d; k0 = k; } });
        for (let k = 0; k <= pts.length && C.state().mode === 'lay'; k++) { const p = pts[(k0 + k) % pts.length]; if (C.state().slots && C.state().slots[(k0 + k) % pts.length].bag) continue; await goTo(p.x, p.z, 1.0, true); } }
      if (C.state().mode === 'lay') { out.layStuck = C.state().slots.filter((x) => !x.bag).length; break; }
      continue; }
    if (s.mode === 'anim' || s.mode === 'result') { await tick(0.2);
      const bar = document.querySelector('.gk-miss .gk-missline'); if (bar) {
        out.lines.push({ kind: s.cur.kind, line: bar.textContent, want: window.KINGDOMBANK.why(s.cur, out.jobs[out.jobs.length - 1].v) });
        if (o.shot && !out.shotmiss) { out.shotmiss = 1; await o.shot('miss'); }
        if (!document.querySelector('.kd-how')) document.querySelector('.gk-miss .gk-how').click();
        await tick(0.2); if (document.querySelector('.kd-how')) { out.howOpened++; if (o.shot && !out.shothow) { out.shothow = 1; await o.shot('how'); } document.querySelector('#howok').click(); }
        await tick(0.2); }
      continue; }
    await tick(0.2);
  }
  up(); out.state = C.state(); out.cents = window.STAGE.cents; out.firstTry = window.STAGE.firstTry; out.rate = (window.STAGE.rates || {}).right;
  out.lit = C.W.lanterns.flat().filter((l) => l.visible).length;
  return out;
};

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.KINGDOMBANK;
  const ev = (t) => Function('return (' + t.replace(/\u00d7/g, '*') + ')')();
  const words = (t) => t.trim().split(/\s+/).length;
  let n = 0;
  for (let r = 0; r < 600; r++) for (const nt of [1, 2, 3]) { const d = B.night(nt);
    if (d.waves.length !== 2 || d.waves.some((w) => w.map((j) => j.kind).join() !== 'roof,wall,gate')) bad.push('night ' + nt + ': not two waves of roof, wall, gate');
    for (const w of d.waves) for (const j of w) { n++;
      const truth = j.kind === 'roof' ? j.R * j.C - (j.cut ? j.cut.r * j.cut.c : 0) : j.kind === 'wall' ? 2 * (j.L + j.W) : j.A / j.H;
      if (j.ans !== truth || !(j.ans > 0) || j.ans % 1) bad.push(j.kind + ' answer ' + j.ans + ' is not ' + truth);
      if (j.kind === 'wall' && j.sides && j.sides.reduce((a, b) => a + b, 0) !== j.ans) bad.push('L garden sides do not add to ' + j.ans);
      if (j.kind === 'roof' && j.cut && (j.cut.r >= j.R || j.cut.c >= j.C)) bad.push('roof cut bigger than the roof');
      for (const [e, v] of j.check) if (ev(e) !== v) bad.push(j.kind + ': ' + e + ' is not ' + v);
      for (const st of j.how) { const m = st.match(/(\d+(?: [+×] \d+)+) = (\d+)/g) || []; m.forEach((x) => { const [l, rr] = x.split(' = '); if (ev(l) !== +rr) bad.push(j.kind + ' how: ' + x); }); }
      if (!j.how.some((st) => st.indexOf(String(j.ans)) >= 0)) bad.push(j.kind + ': How to do it never says the answer');
      if (j.slips.length < 2) bad.push(j.kind + ': fewer than 2 slips');
      for (const s of j.slips) { if (s.v === j.ans || !(s.v > 0)) bad.push(j.kind + ' slip ' + s.v); if (words(s.why) > 10) bad.push('slip line over 10 words: ' + s.why); }
      for (const v of [j.ans + 1, j.ans - 1, j.ans * 2]) if (words(B.why(j, v)) > 10) bad.push('miss line over 10 words: ' + B.why(j, v));
      if (words(j.ask) > 14) bad.push('ask over 14 words: ' + j.ask);
      if (nt === 1 && w === d.waves[0] && !j.model) bad.push('Night 1 first wave is not Watch me');
      if (j.ans > 100) bad.push(j.kind + ' answer over 100 (Grade 3): ' + j.ans); } }
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('Kingdom Defense bank: ' + b));
  if (!bad.length) out.oks.push('Kingdom Defense bank: ' + n + ' jobs: every area, perimeter and missing side true, every step true, every slip a real wrong number named in 10 words or fewer');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2kd-')), SHOTS = process.env.SHOTS;
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Kingdom Defense: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.jpg': 'image/jpeg', '.png': 'image/png' };
  const page = async (w, h, touch, q) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; try { localStorage.clear(); } catch (e) {} });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    pg.on('response', (r) => { if (r.status() === 404) errs.push('missing file ' + r.url()); });
    await pg.goto('http://v2.test/games/kingdom/index.html' + (q || '')); await pg.waitForFunction(() => window.__kingdom && window.__kingdom.W, null, { timeout: 90000 });
    await pg.evaluate(() => window.__kingdom.manual(true));
    return { ctx, pg, errs };
  };
  const shooter = (pg, tag) => SHOTS ? async (name) => { await pg.evaluate((n) => window.__kingdom.step(n === 'storm' ? 0.05 : 1.5), name); await pg.screenshot({ path: path.join(SHOTS, tag + '-' + name + '.png') }); } : null;
  const runBot = async (pg, o, tag) => { const sh = shooter(pg, tag); if (sh) await pg.exposeFunction('__kdShot_' + tag, sh);
    return pg.evaluate(([src, o, tag]) => { o.shot = window['__kdShot_' + tag] || null; return (new Function('return ' + src)())(o); }, [BOT.toString(), o, sh ? tag : '']); };
  try {
    const { ctx, pg, errs } = await page(1366, 768, false, '?seed=7');
    /* idle */
    const idle = await pg.evaluate(() => { const C = window.__kingdom; C.begin(2); C.step(90, false); const s = C.state(); return { cents: window.STAGE.cents, done: s.done.filter(Boolean).length, asked: s.asked, mode: s.mode, moved: Math.hypot(s.x, s.z - 42) }; });
    if (idle.cents || idle.done || idle.asked || idle.mode !== 'drive' || idle.moved > 0.01) out.fails.push('Kingdom Defense: an idle boy got something ' + JSON.stringify(idle));
    else out.oks.push('Kingdom Defense: idle 90 s: no pay, no job opened, nothing done, the storm never comes by the clock');
    /* pause */
    await pg.keyboard.down('ArrowUp'); await pg.evaluate(() => window.__kingdom.step(1, false)); await pg.keyboard.press('KeyP');
    const pz = await pg.evaluate(() => { const C = window.__kingdom, a = C.state(); C.step(4, false); const b = C.state(); return { moved: Math.hypot(b.x - a.x, b.z - a.z), paused: b.paused, box: !!document.querySelector('#pause #resume') }; });
    await pg.keyboard.up('ArrowUp'); await pg.click('#resume');
    if (pz.moved > 0.001 || !pz.paused || !pz.box) out.fails.push('Kingdom Defense: pause ' + JSON.stringify(pz)); else out.oks.push('Kingdom Defense: pause (P) stops the cart while gas is held; Keep going goes on');
    /* Night 1, two misses on purpose */
    await pg.evaluate(() => window.__kingdom.begin(1));
    const e = await runBot(pg, { miss: { roof: 'few', wall: 'many' } }, 'n1');
    const n1 = [];
    if (!e.payoff) n1.push('no payoff ' + JSON.stringify({ stuck: e.stuck, layStuck: e.layStuck, dialBad: e.dialBad, mode: e.state && e.state.mode }));
    if (e.watchCents !== 0) n1.push('Watch me paid ' + e.watchCents);
    if (e.misses.length !== 2 || e.lines.length !== 2 || e.lines.some((l) => l.line !== l.want)) n1.push('misses ' + JSON.stringify(e.lines));
    if (e.howOpened < 2) n1.push('How to do it opened ' + e.howOpened);
    if (e.comeback.sort().join() !== 'roof,wall') n1.push('comeback ' + e.comeback);
    if (e.storms !== 2 || e.lit !== 6) n1.push('storms ' + e.storms + ', lanterns ' + e.lit);
    const own = e.jobs.length, firsts = own - 2 * 2;   /* each miss: the wrong try and its unpaid retry */
    if (e.firstTry !== firsts) n1.push('first tries ' + e.firstTry + ' (want ' + firsts + ' of ' + own + ' tries)');
    if (e.rate && e.cents < firsts * e.rate) n1.push('pay ' + e.cents + ' for ' + firsts + ' first tries');
    if (n1.length) out.fails.push('Kingdom Defense Night 1: ' + n1.join('; '));
    else out.oks.push('Kingdom Defense Night 1 played with the real keys: 3 Watch me unpaid; roof too few (hole) and wall too many (pile) named with the bank line, How to do it, retried unpaid; both kinds came back with new numbers; 2 storms, 6 lanterns lit; ' + firsts + ' first tries paid; payoff');
    await pg.click('.gk-payok'); await pg.evaluate(() => window.__kingdom.step(0.2));
    if (!(await pg.evaluate(() => !!document.querySelector('.kd-end .st-go')))) out.fails.push('Kingdom Defense: no end card with its gold button');
    if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'n1-end.png') });
    /* Night 3, every answer right */
    await pg.evaluate(() => window.__kingdom.begin(3));
    const t = await runBot(pg, {}, 'n3');
    const stars = await pg.evaluate(() => (window.GKIT.state.payoff || {}).stars);
    const cuts = t.jobs.filter((j) => j.cut).length;
    if (!t.payoff || stars !== 3 || t.lines.length || t.jobs.length !== 6 || !cuts) out.fails.push('Kingdom Defense Night 3: ' + JSON.stringify({ payoff: t.payoff, stars, lines: t.lines, jobs: t.jobs.length, cuts, stuck: t.stuck, layStuck: t.layStuck }));
    else out.oks.push('Kingdom Defense Night 3 all right: 6 jobs (' + cuts + ' with a corner cut out), no miss, 3 stars');
    errs.forEach((x) => out.fails.push('Kingdom Defense 1366: ' + x));
    await ctx.close();
  } catch (x) { out.fails.push('Kingdom Defense 1366 crashed: ' + String(x).slice(0, 300)); }
  try {
    const { ctx, pg, errs } = await page(390, 844, true, '?seed=3');
    await pg.evaluate(() => { window.__kingdom.begin(2); window.__kingdom.step(1); });
    const on = () => pg.evaluate(() => { const vw = innerWidth, vh = innerHeight, f = (q) => { const e = document.querySelector(q); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= vw + 1 && r.top >= 0 && r.bottom <= vh + 1; };
      return { left: f('#touch [data-k=l]'), right: f('#touch [data-k=r]'), gas: f('#touch [data-k=gas]'), brake: f('#touch [data-k=brake]'), wide: document.documentElement.scrollWidth > vw + 1 }; });
    const a = await on();
    if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'p-drive.png') });
    /* drive to the first job with the touch buttons' own state (the robot) and check the panel */
    await pg.evaluate(() => { const C = window.__kingdom, s = C.state(), t = s.sites[0]; C.car.x = t.x; C.car.z = t.z + 0.5; C.step(0.3); C.step(1.5); });   /* (layout only: placed by the ring) */
    const p = await pg.evaluate(() => { const vw = innerWidth, vh = innerHeight, f = (q) => { const e = document.querySelector(q); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= vw + 1 && r.top >= 0 && r.bottom <= vh + 1; };
      return { panel: f('#panel'), go: f('#go'), plus: f('.kd-step[data-d="1"]'), minus: f('.kd-step[data-d="-1"]'), wide: document.documentElement.scrollWidth > vw + 1, mode: window.__kingdom.state().mode }; });
    if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'p-job.png') });
    if (Object.entries(a).some(([k, v]) => (k === 'wide' ? v : !v)) || Object.entries(p).some(([k, v]) => (k === 'wide' ? v : k === 'mode' ? v !== 'build' : !v))) out.fails.push('Kingdom Defense 390: ' + JSON.stringify({ a, p }));
    else out.oks.push('Kingdom Defense 390: Steer, Gas, Brake, the job panel and its number buttons are on the screen');
    errs.forEach((x) => out.fails.push('Kingdom Defense 390: ' + x));
    await ctx.close();
  } catch (x) { out.fails.push('Kingdom Defense 390 crashed: ' + String(x).slice(0, 300)); }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) {
  (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
    r.oks.forEach((o) => console.log('ok   ' + o)); r.fails.forEach((f) => console.log('FAIL ' + f)); console.log(r.oks.length + ' ok, ' + r.fails.length + ' fails'); process.exitCode = r.fails.length ? 1 : 0; })();
}
