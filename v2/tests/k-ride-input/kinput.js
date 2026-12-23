// K ABC ride input check (synthetic): node kinput.js <base-url> <W> <H> <u> <g>
// From each lane: swipe right and left (no pick, one lane), touch cancel, long press (no pick), short tap on a wrong card lane (a miss), keys + Space on the right card.
const { chromium } = require('playwright');
const [base, W, H, U, GM] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5], process.argv[6]];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await br.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: true, isMobile: W < 600 });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  const cdp = await ctx.newCDPSession(pg); const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y })) });
  await pg.goto(`${base}/k-abc/play.html?u=${U}&g=${GM}`); await pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 90000 });
  await pg.click('#play', { force: true });
  const st = () => pg.evaluate(() => { const A = window.__abc, m = A.mendyScreen(), n = A.nextScreen(), w = A.wrongScreen && A.wrongScreen(); return { mx: Math.round(m.x), step: A.step, rounds: A.rounds, misses: A.misses, n: n && { x: Math.round(n.x), y: Math.round(n.y) }, w: w && { x: Math.round(w.x), y: Math.round(w.y) } }; });
  const waitStep = async (s) => { await pg.waitForFunction((s) => window.__abc.step > s && window.__abc.nextScreen(), s, { timeout: 120000 }); await sleep(2600); };
  const key = async (k) => { await pg.keyboard.press(k); await sleep(450); };
  const lanes = async () => { await key('ArrowLeft'); await key('ArrowLeft'); const a = (await st()).mx; await key('ArrowRight'); const b = (await st()).mx; await key('ArrowRight'); const c = (await st()).mx; return [a, b, c]; };
  const laneOf = (L, x) => L.reduce((b, v, j) => (Math.abs(v - x) < Math.abs(L[b] - x) ? j : b), 0);
  const goLane = async (L, k) => { for (let t = 0; t < 3; t++) { const cur = laneOf(L, (await st()).mx); if (cur === k) return; await key(cur < k ? 'ArrowRight' : 'ArrowLeft'); } };
  const res = { size: W + 'x' + H, game: `u${U} ${GM}`, swipes: [], errors: errs };
  await waitStep(0); let s0 = await st();
  const L = await lanes(); res.laneX = L; let s1 = await st(); res.keysSteerNoPick = L[0] < L[1] && L[1] < L[2] && s1.rounds === s0.rounds && s1.misses === s0.misses;
  const yS = Math.round(H * (+process.env.YS || 0.55));
  for (const k of [0, 1, 2]) for (const dir of [1, -1]) {
    await goLane(L, k); const a = await st(); const x0 = Math.round(L[k]), x1 = x0 + dir * Math.round(W * 0.3);
    await touch('touchStart', [[x0, yS]]); for (let i = 1; i <= 6; i++) { await touch('touchMove', [[x0 + (x1 - x0) * i / 6, yS]]); await sleep(16); } await touch('touchEnd', []); await sleep(1600);
    const b = await st(); const want = Math.max(0, Math.min(2, k + dir));
    res.swipes.push({ from: k, dir: dir > 0 ? 'right' : 'left', to: laneOf(L, b.mx), want, picked: b.rounds !== a.rounds || b.misses !== a.misses, ok: laneOf(L, b.mx) === want && b.rounds === a.rounds && b.misses === a.misses });
  }
  // cancel and long press on the right card's lane: never choose
  let a = await st(); const nk = laneOf(L, a.n.x);
  await touch('touchStart', [[a.n.x, yS]]); await sleep(150); await touch('touchCancel', []); await sleep(1500); let b = await st(); res.cancelNoPick = b.rounds === a.rounds && b.misses === a.misses;
  await touch('touchStart', [[a.n.x, yS]]); await sleep(1200); await touch('touchEnd', []); await sleep(1500); b = await st(); res.longPressNoPick = b.rounds === a.rounds && b.misses === a.misses;
  // intentional miss: a short tap in the wrong card's lane
  a = await st(); if (a.w) { const hit = await pg.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e && (e.id || e.tagName); }, [a.w.x, yS]); res.padTapAt = { x: a.w.x, y: yS, el: hit, card: a.w };
    await touch('touchStart', [[a.w.x, yS]]); await sleep(80); await touch('touchEnd', []); await waitStep(a.step).catch(() => {}); b = await st(); res.shortTapPadWrongIsMiss = b.misses === a.misses + 1 && b.rounds === a.rounds; res.padDiag = { before: a, after: b, said: await pg.evaluate(() => (window.__abc.said || []).slice(-4)) }; }
  a = await st(); if (a.w) { await touch('touchStart', [[a.w.x, a.w.y]]); await sleep(80); await touch('touchEnd', []); await waitStep(a.step).catch(() => {}); b = await st(); res.shortTapWrongCardIsMiss = b.misses === a.misses + 1 && b.rounds === a.rounds; }
  // the right card with keys: steer there and press Space
  a = await st(); await goLane(L, laneOf(L, a.n.x)); await key('Space'); await sleep(4000); b = await st(); res.keysRightPick = b.rounds === a.rounds + 1 && b.misses === a.misses;
  // next round: a short tap on the right card itself
  await waitStep(b.step - 1 < a.step ? a.step : b.step - 1).catch(() => {}); a = await st();
  if (a.n) { await touch('touchStart', [[a.n.x, a.n.y]]); await sleep(80); await touch('touchEnd', []); await sleep(4000); b = await st(); res.shortTapCardPick = b.rounds === a.rounds + 1; }
  res.allSwipesOk = res.swipes.every((x) => x.ok);
  console.log(JSON.stringify(res)); await br.close();
})().catch((e) => { console.log('DRIVER ERROR ' + e.message.slice(0, 300)); process.exit(1); });
