const { chromium } = require('playwright');
(async () => { const [W, H, tag, missAt] = [+process.argv[2], +process.argv[3], process.argv[4], +process.argv[5]];
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: W, height: H } }); const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 120)));
  await p.goto('http://localhost:8801/lab/race/index.html?skill=MATH.OPS.L04.04'); await p.waitForFunction(() => window.__race && __race.P, null, { timeout: 30000 }); await p.waitForTimeout(2500);
  /* input response: hold right, how long until he moves sideways */
  const t0 = Date.now(); const off0 = await p.evaluate(() => __race.P.off); await p.keyboard.down('ArrowRight');
  let resp = null; for (let i = 0; i < 40; i++) { const o = await p.evaluate(() => __race.P.off); if (o - off0 > 0.05) { resp = Date.now() - t0; break; } await p.waitForTimeout(15); }
  await p.waitForTimeout(500); await p.keyboard.up('ArrowRight');
  await p.screenshot({ path: process.env.S + `/race-${tag}-1.png` });
  /* the robot: steers to the span it wants (the right one, except gate missAt), jumps rocks; a real hand on the keys */
  const shots = [6, 14, 26, 40, 60, 90]; let k = 0; const start = Date.now(), held = { l: 0, r: 0 };
  while (Date.now() - start < 400000) {
    const st = await p.evaluate((missAt) => { const R = __race, P = R.P, SP = [-3.7, 0, 3.7]; const g = R.G.list.find(x => x.q && !x.done);
      let target = 0; if (g) { const ri = g.q.items.findIndex(x => x.right); let k = ri; if (g.i === missAt) k = (ri + 1) % g.q.items.length; target = SP[k]; }
      const end = document.getElementById('end').style.display === 'flex';
      return { off: P.off, s: P.s, target, end, fps: R.M.fps, place: P.place, gate: g ? g.i : -1 }; }, missAt);
    if (st.end) break;
    const d = st.target - st.off, wantR = d > 0.35, wantL = d < -0.35;
    if (wantR !== !!held.r) { wantR ? await p.keyboard.down('ArrowRight') : await p.keyboard.up('ArrowRight'); held.r = wantR; }
    if (wantL !== !!held.l) { wantL ? await p.keyboard.down('ArrowLeft') : await p.keyboard.up('ArrowLeft'); held.l = wantL; }
    const rock = await p.evaluate(() => { const P = __race.P; return 0; });
    const el = (Date.now() - start) / 1000; if (k < shots.length && el > shots[k]) { await p.screenshot({ path: process.env.S + `/race-${tag}-t${shots[k]}.png` }); k++; }
    if (Math.random() < 0.03) await p.keyboard.press('Space');
    await p.waitForTimeout(60);
  }
  const res = await p.evaluate(() => ({ log: window.__raceLog, fps: __race.M.fps, slow: __race.M.slow, worst: __race.M.worst, gaps: __race.M.gaps, plaque: [...document.querySelectorAll('.rl-plaque')].map(e => e.getBoundingClientRect().height | 0) }));
  await p.screenshot({ path: process.env.S + `/race-${tag}-end.png` });
  console.log(tag, 'inputResponseMs', resp, 'wall s', ((Date.now() - start) / 1000).toFixed(0), JSON.stringify({ right: res.log && res.log.right, firstTry: res.log && res.log.firstTry, place: res.log && res.log.place, time: res.log && res.log.time && res.log.time.toFixed(1), hits: res.log && res.log.hits, fps: res.fps, worst: res.worst }), errs.length ? 'ERR ' + errs.join(' | ') : 'no errors');
  if (res.log) console.log(res.log.log.map(x => `g${x.gate} ${x.fact} chose ${x.chose} lane${x.lane} ${x.ok ? 'right' : 'MISS'}${x.retry ? ' (retry)' : ''}`).join('\n'));
  await b.close(); })();
